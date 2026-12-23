import { createSignal, onCleanup, onMount, Show, Switch, Match, For } from 'solid-js';
import { createStore } from 'solid-js/store';
import type { InputItem, OverlayState, PromptField, PromptValue, PromptValues } from '../types';

type FormOverlay = Extract<OverlayState, { type: 'form' }>;
type ChoiceOverlay = Extract<OverlayState, { type: 'choice' }>;


interface ModalSheetProps {
  overlay: OverlayState;
  keyPrefix: string;
  onAccept: (value: string | boolean | string[]) => void;
  onCancel: () => void;
  /** Clears the overlay without resolving (used after form/choice resolve themselves). */
  onClose: () => void;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute('disabled'));
}

export default function ModalSheet(props: ModalSheetProps) {
  let containerRef: HTMLDivElement | undefined;
  let triggerElement: Element | null = null;

  onMount(() => {
    triggerElement = document.activeElement;
    const focusable = getFocusableElements(containerRef!);
    if (focusable[0]) focusable[0].focus();
  });

  onCleanup(() => {
    if (triggerElement instanceof HTMLElement) triggerElement.focus();
  });

  function trapFocus(e: KeyboardEvent) {
    if (e.key !== 'Tab') return;
    const focusable = getFocusableElements(containerRef!);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = containerRef!.ownerDocument?.activeElement;

    if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function handleKeyDown(e: KeyboardEvent) {
    trapFocus(e);
    if (e.key === 'Escape') {
      e.preventDefault();
      props.onCancel();
    }
  }

  return (
    <div
      class="modal-backdrop"
      style={{
        position: 'fixed',
        inset: '0',
        background: 'rgba(0,0,0,0.45)',
        'z-index': '1000000',
        display: 'flex',
        'align-items': 'center',
        'justify-content': 'center',
      }}
      onClick={props.onCancel}
    >
    <div
      class="modal-sheet"
      role="dialog"
      aria-modal="true"
      ref={containerRef}
      onKeyDown={handleKeyDown}
      onClick={(e) => e.stopPropagation()}
      style={{
        background: 'var(--rove-bg)',
        border: '1px solid var(--rove-border)',
        'border-radius': 'var(--rove-border-radius)',
        'box-shadow': 'var(--rove-shadow)',
        width: '90%',
        'max-width': '460px',
        padding: '20px 24px',
        'max-height': '80vh',
        'overflow-y': 'auto',
      }}
    >
      <Switch>
        <Match when={props.overlay.type === 'input'}>
          <InputForm
            item={(props.overlay as { type: 'input'; item: InputItem; nodeKey: string; nodePath: string[] }).item}
            onAccept={props.onAccept}
            onCancel={props.onCancel}
          />
        </Match>
        <Match when={props.overlay.type === 'form'}>
          <PromptForm
            overlay={props.overlay as FormOverlay}
            onDone={props.onClose}
            onCancel={props.onCancel}
          />
        </Match>
        <Match when={props.overlay.type === 'choice'}>
          <ChoicePicker
            overlay={props.overlay as ChoiceOverlay}
            onDone={props.onClose}
            onCancel={props.onCancel}
          />
        </Match>
        <Match when={props.overlay.type === 'loading'}>
          <div class="modal-loading">
            <span>Loading {(props.overlay as { type: 'loading'; label: string; cancel: () => void }).label}…</span>
            <button onClick={props.onCancel}>Dismiss</button>
          </div>
        </Match>
        <Match when={props.overlay.type === 'error'}>
          <div class="modal-error">
            <p>{(props.overlay as { type: 'error'; message: string }).message}</p>
            <button onClick={props.onCancel}>Close</button>
          </div>
        </Match>
      </Switch>
    </div>
    </div>
  );
}

interface InputFormProps {
  item: InputItem;
  onAccept: (value: string | boolean | string[]) => void;
  onCancel: () => void;
}

function InputForm(props: InputFormProps) {
  const defaultVal = () => {
    const dv = props.item.defaultValue;
    if (dv !== undefined) return dv;
    if (props.item.inputType === 'checkbox') return false;
    if (props.item.inputType === 'select-multiple') return [] as string[];
    return '';
  };

  const [value, setValue] = createSignal<string | boolean | string[]>(defaultVal());

  const it = props.item.inputType;

  return (
    <div class="modal-input">
      <label class="modal-label">{props.item.label}</label>

      <Show when={it === 'text'}>
        <input
          type="text"
          class="modal-input-field"
          value={value() as string}
          onInput={(e) => setValue(e.currentTarget.value)}
          onFocus={(e) => {
            const len = e.currentTarget.value.length;
            e.currentTarget.setSelectionRange(len, len);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              props.onAccept(value());
            } else if (e.key === 'Escape') {
              e.preventDefault();
              props.onCancel();
            }
          }}
        />
      </Show>

      <Show when={it === 'textarea'}>
        <textarea
          class="modal-input-field modal-textarea"
          onInput={(e) => setValue(e.currentTarget.value)}
          onFocus={(e) => {
            const len = e.currentTarget.value.length;
            e.currentTarget.setSelectionRange(len, len);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              props.onAccept(value());
            } else if (e.key === 'Escape') {
              e.preventDefault();
              props.onCancel();
            }
          }}
        >
          {value() as string}
        </textarea>
      </Show>

      <Show when={it === 'checkbox'}>
        <input
          type="checkbox"
          class="modal-input-checkbox"
          checked={value() as boolean}
          onChange={(e) => setValue(e.currentTarget.checked)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              props.onAccept(value());
            }
          }}
        />
      </Show>

      <Show when={it === 'select'}>
        <select
          class="modal-input-field"
          value={value() as string}
          onChange={(e) => setValue(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              props.onAccept(value());
            }
          }}
        >
          {props.item.options?.map((opt) => (
            <option value={opt}>{opt}</option>
          ))}
        </select>
      </Show>

      <Show when={it === 'select-multiple'}>
        <select
          multiple
          class="modal-input-field"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              props.onAccept(value());
            }
          }}
          onChange={(e) => {
            const selected = Array.from(e.currentTarget.selectedOptions).map((o) => o.value);
            setValue(selected);
          }}
        >
          {props.item.options?.map((opt) => (
            <option value={opt}>{opt}</option>
          ))}
        </select>
      </Show>

      <div class="modal-actions">
        <button class="modal-btn modal-btn--primary" onClick={() => props.onAccept(value())}>
          Accept <kbd>Ctrl+Enter</kbd>
        </button>
        <button class="modal-btn" onClick={props.onCancel}>
          Cancel <kbd>Esc</kbd>
        </button>
      </div>
    </div>
  );
}

// ─── Imperative prompt() form ──────────────────────────────────────────────

function initialFieldValue(field: PromptField): PromptValue {
  if (field.defaultValue !== undefined) return field.defaultValue;
  if (field.inputType === 'checkbox') return false;
  if (field.inputType === 'select-multiple') return [];
  if (field.inputType === 'select') return field.options?.[0] ?? '';
  return '';
}

function isEmpty(value: PromptValue): boolean {
  if (typeof value === 'boolean') return false;
  if (Array.isArray(value)) return value.length === 0;
  return value.trim() === '';
}

interface PromptFormProps {
  overlay: FormOverlay;
  onDone: () => void;
  onCancel: () => void;
}

function PromptForm(props: PromptFormProps) {
  const initial: PromptValues = {};
  for (const f of props.overlay.fields) initial[f.key] = initialFieldValue(f);
  const [values, setValues] = createStore<PromptValues>(initial);

  const missing = () =>
    props.overlay.fields.filter((f) => f.required && isEmpty(values[f.key])).map((f) => f.label);

  function submit() {
    if (missing().length > 0) return;
    const out: PromptValues = {};
    for (const f of props.overlay.fields) {
      const v = values[f.key];
      out[f.key] = Array.isArray(v) ? [...v] : v;
    }
    props.overlay.resolve(out);
    props.onDone();
  }

  function onKey(e: KeyboardEvent, singleLine: boolean) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || singleLine)) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <div class="modal-input">
      <Show when={props.overlay.title}>
        <div class="modal-title">{props.overlay.title}</div>
      </Show>
      <For each={props.overlay.fields}>
        {(field) => (
          <div class="modal-field">
            <label class="modal-label">
              {field.label}
              <Show when={field.required}> *</Show>
            </label>
            <Switch>
              <Match when={field.inputType === 'text'}>
                <input
                  type="text"
                  class="modal-input-field"
                  placeholder={field.placeholder ?? ''}
                  value={values[field.key] as string}
                  onInput={(e) => setValues(field.key, e.currentTarget.value)}
                  onKeyDown={(e) => onKey(e, true)}
                />
              </Match>
              <Match when={field.inputType === 'textarea'}>
                <textarea
                  class="modal-input-field modal-textarea"
                  placeholder={field.placeholder ?? ''}
                  value={values[field.key] as string}
                  onInput={(e) => setValues(field.key, e.currentTarget.value)}
                  onKeyDown={(e) => onKey(e, false)}
                />
              </Match>
              <Match when={field.inputType === 'checkbox'}>
                <input
                  type="checkbox"
                  class="modal-input-checkbox"
                  checked={values[field.key] as boolean}
                  onChange={(e) => setValues(field.key, e.currentTarget.checked)}
                  onKeyDown={(e) => onKey(e, false)}
                />
              </Match>
              <Match when={field.inputType === 'select'}>
                <select
                  class="modal-input-field"
                  value={values[field.key] as string}
                  onChange={(e) => setValues(field.key, e.currentTarget.value)}
                  onKeyDown={(e) => onKey(e, false)}
                >
                  <For each={field.options ?? []}>{(opt) => <option value={opt}>{opt}</option>}</For>
                </select>
              </Match>
              <Match when={field.inputType === 'select-multiple'}>
                <select
                  multiple
                  class="modal-input-field"
                  onChange={(e) =>
                    setValues(field.key, Array.from(e.currentTarget.selectedOptions).map((o) => o.value))
                  }
                  onKeyDown={(e) => onKey(e, false)}
                >
                  <For each={field.options ?? []}>
                    {(opt) => (
                      <option value={opt} selected={(values[field.key] as string[]).includes(opt)}>
                        {opt}
                      </option>
                    )}
                  </For>
                </select>
              </Match>
            </Switch>
          </div>
        )}
      </For>
      <div class="modal-actions">
        <button
          class="modal-btn modal-btn--primary"
          disabled={missing().length > 0}
          title={missing().length > 0 ? `Required: ${missing().join(', ')}` : ''}
          onClick={submit}
        >
          Accept <kbd>Ctrl+Enter</kbd>
        </button>
        <button class="modal-btn" onClick={props.onCancel}>
          Cancel <kbd>Esc</kbd>
        </button>
      </div>
    </div>
  );
}

// ─── Imperative confirm() choice picker ────────────────────────────────────

interface ChoicePickerProps {
  overlay: ChoiceOverlay;
  onDone: () => void;
  onCancel: () => void;
}

function ChoicePicker(props: ChoicePickerProps) {
  function choose(choice: string) {
    props.overlay.resolve(choice);
    props.onDone();
  }

  function onKey(e: KeyboardEvent) {
    const n = Number.parseInt(e.key, 10);
    if (!Number.isNaN(n) && n >= 1 && n <= props.overlay.choices.length) {
      e.preventDefault();
      choose(props.overlay.choices[n - 1]);
    }
  }

  return (
    <div class="modal-input" onKeyDown={onKey}>
      <Show when={props.overlay.title}>
        <div class="modal-title">{props.overlay.title}</div>
      </Show>
      <p class="modal-message">{props.overlay.message}</p>
      <div class="modal-actions">
        <For each={props.overlay.choices}>
          {(choice, i) => (
            <button
              class={i() === 0 ? 'modal-btn modal-btn--primary' : 'modal-btn'}
              onClick={() => choose(choice)}
            >
              {choice} <Show when={props.overlay.choices.length > 1}><kbd>{i() + 1}</kbd></Show>
            </button>
          )}
        </For>
        <button class="modal-btn" onClick={props.onCancel}>
          Cancel <kbd>Esc</kbd>
        </button>
      </div>
    </div>
  );
}
