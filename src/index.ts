import type {
  ComponentInstance,
  ConsumerConfig,
  DirectoryItem,
  DirectoryNode,
  PromptField,
  PromptOptions,
  PromptValues,
} from './types';
import { resolveConfig } from './store/config';
import { createAppStore } from './store/app-state';
import { ShortcutRegistry } from './shortcuts/registry';
import { buildIndex } from './search/fuzzy';
import { buildMetaTree } from './meta/meta-tree';
import { mountRoot } from './components/Root';
import { clear } from './storage/persist';

// ─── Validation ────────────────────────────────────────────────────────────

function validateNode(key: string, item: DirectoryItem): void {
  const validTypes = ['directory', 'action', 'input', 'select'];
  if (!validTypes.includes(item.type)) {
    throw new Error(`Rove: Invalid node type '${item.type}' on node '${key}'.`);
  }

  if (item.type === 'select') {
    if (!item.options && !item.load) {
      throw new Error(`Rove: SelectItem '${key}' requires either 'options' or 'load'.`);
    }
  }

  if (item.type === 'input') {
    if (
      (item.inputType === 'select' || item.inputType === 'select-multiple') &&
      (!item.options || item.options.length === 0)
    ) {
      throw new Error(
        `Rove: InputItem '${key}' with inputType '${item.inputType}' requires a non-empty 'options' array.`,
      );
    }

    if (item.defaultValue !== undefined) {
      if (item.inputType === 'checkbox' && typeof item.defaultValue !== 'boolean') {
        throw new Error(
          `Rove: InputItem '${key}' defaultValue type does not match inputType '${item.inputType}'.`,
        );
      }
      if (item.inputType === 'select-multiple' && !Array.isArray(item.defaultValue)) {
        throw new Error(
          `Rove: InputItem '${key}' defaultValue type does not match inputType '${item.inputType}'.`,
        );
      }
      if (
        (item.inputType === 'text' || item.inputType === 'textarea' || item.inputType === 'select') &&
        typeof item.defaultValue !== 'string'
      ) {
        throw new Error(
          `Rove: InputItem '${key}' defaultValue type does not match inputType '${item.inputType}'.`,
        );
      }
    }
  }

  if (item.type === 'directory') {
    if (!item.children && !item.load) {
      throw new Error(`Rove: DirectoryNodeItem '${key}' requires either 'children' or 'load'.`);
    }
    if (item.children) validateTree(item.children);
  }
}

function validateTree(tree: DirectoryNode): void {
  if ('meta' in tree) {
    throw new Error(`Rove: 'meta' is a reserved node key.`);
  }
  for (const [key, item] of Object.entries(tree)) {
    validateNode(key, item);
  }
}

// ─── init() ────────────────────────────────────────────────────────────────

export function init(config: ConsumerConfig): ComponentInstance {
  if (!config.keyPrefix) {
    throw new Error(`Rove: 'keyPrefix' is required.`);
  }

  validateTree(config.tree);

  const meta = resolveConfig(config);
  const [state, set] = createAppStore(meta);
  const registry = new ShortcutRegistry();

  // Build full tree with injected meta node
  const metaNode = buildMetaTree(config.keyPrefix, set, registry);
  const fullTree: DirectoryNode = { ...config.tree, meta: metaNode };

  let searchIndex = buildIndex(fullTree);

  // Expose search index setter for virtual node resolution
  function getIndex() { return searchIndex; }
  function setIndex(idx: typeof searchIndex) { searchIndex = idx; }

  // Initialize nav before mount so first render has correct root node
  set('nav', {
    history: [{ key: '', label: 'Root', node: fullTree }],
    page: 1,
    totalPages: Math.max(1, Math.ceil(Object.keys(fullTree).length / 9)),
  });

  const { host, dispose } = mountRoot({
    state,
    set,
    registry,
    keyPrefix: config.keyPrefix,
    onDestroy: destroy,
    getIndex,
    setIndex,
    rootTree: fullTree,
  });

  // Global shortcut: palette = simple show/hide; dirnav = 3-state show→focus→hide
  registry.registerGlobal(meta.globalShortcut, 'global-toggle', (e) => {
    e.preventDefault();
    if (state.mode === 'palette') {
      set('visible', !state.visible);
    } else {
      if (!state.visible) {
        set('visible', true);
        requestAnimationFrame(() => {
          if (host.shadowRoot?.activeElement == null) host.focus();
        });
      } else if (document.activeElement !== host && host.shadowRoot?.activeElement == null) {
        const inner = host.shadowRoot?.querySelector<HTMLElement>(
          'input:not([type="hidden"]), textarea, [tabindex="0"]',
        );
        (inner ?? host).focus();
      } else {
        set('visible', false);
      }
    }
  });

  // Palette auto-hides when focus/click moves outside the host
  const paletteBlurHandler = (e: FocusEvent | MouseEvent) => {
    if (state.mode !== 'palette' || !state.visible) return;
    if (!e.composedPath().includes(host)) {
      set('visible', false);
    }
  };
  document.addEventListener('focusin', paletteBlurHandler, true);
  document.addEventListener('mousedown', paletteBlurHandler, true);

  // Mode-swap focus-scoped shortcut
  registry.registerScoped(meta.modeSwapShortcut, 'mode-swap', (e) => {
    e.preventDefault();
    const next = state.mode === 'palette' ? 'dir' : 'palette';
    set('mode', next);
  });

  function show(): void {
    set('visible', true);
    // Component effects run synchronously and focus the inner input/container.
    // rAF fires after, only focusing the host if nothing inside grabbed focus.
    requestAnimationFrame(() => {
      if (host.shadowRoot?.activeElement == null) host.focus();
    });
  }

  function hide(): void {
    console.log(`[Rove:${config.keyPrefix}] hide() called — setting visible=false`);
    set('visible', false);
  }

  function toggle(): void {
    if (state.visible) hide(); else show();
  }

  // Any pending imperative prompt is cancelled (resolved null) when a new one opens.
  function cancelPendingPrompt(): void {
    const overlay = state.palette.overlay;
    if (overlay?.type === 'form' || overlay?.type === 'choice') overlay.resolve(null);
  }

  function prompt(fields: PromptField[], options?: PromptOptions): Promise<PromptValues | null> {
    for (const f of fields) {
      if ((f.inputType === 'select' || f.inputType === 'select-multiple') && !f.options?.length) {
        return Promise.reject(new Error(`Rove: prompt field '${f.key}' requires non-empty 'options'.`));
      }
    }
    cancelPendingPrompt();
    return new Promise((resolve) => {
      set('palette', 'overlay', { type: 'form', title: options?.title, fields, resolve });
    });
  }

  function confirm(message: string, choices: string[] = ['OK'], options?: PromptOptions): Promise<string | null> {
    cancelPendingPrompt();
    return new Promise((resolve) => {
      set('palette', 'overlay', { type: 'choice', title: options?.title, message, choices, resolve });
    });
  }

  function destroy(): void {
    cancelPendingPrompt();
    registry.destroy();
    document.removeEventListener('focusin', paletteBlurHandler, true);
    document.removeEventListener('mousedown', paletteBlurHandler, true);
    dispose();
    host.remove();
    clear(config.keyPrefix);
  }

  // Expose internal state for debugging — accessible as window.__rove_state_{prefix}
  (window as unknown as Record<string, unknown>)[`__rove_state_${config.keyPrefix}`] = state;
  (window as unknown as Record<string, unknown>)[`__rove_set_${config.keyPrefix}`] = set;
  (window as unknown as Record<string, unknown>)[`__rove_host_${config.keyPrefix}`] = host;

  return { show, hide, toggle, destroy, prompt, confirm };
}

// ─── Public re-exports ─────────────────────────────────────────────────────

export type {
  ComponentInstance,
  ConsumerConfig,
  ConsumerDefaults,
  DirectoryItem,
  DirectoryNode,
  DirectoryNodeItem,
  ActionItem,
  InputItem,
  InputType,
  SelectItem,
  PromptField,
  PromptOptions,
  PromptValue,
  PromptValues,
} from './types';

// ─── Userscript global ─────────────────────────────────────────────────────

declare const __USERSCRIPT_BUILD__: boolean;
if (typeof window !== 'undefined' && typeof __USERSCRIPT_BUILD__ !== 'undefined' && __USERSCRIPT_BUILD__) {
  (window as unknown as Record<string, unknown>)['__ROVE__'] = { init };
}
