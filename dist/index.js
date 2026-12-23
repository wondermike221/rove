var Mt = Object.defineProperty;
var zt = (e, t, r) => t in e ? Mt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Be = (e, t, r) => zt(e, typeof t != "symbol" ? t + "" : t, r);
import { createStore as Pt } from "solid-js/store";
import { delegateEvents as He, template as M, addEventListener as be, insert as m, createComponent as E, effect as G, className as wt, setAttribute as he, memo as pt, use as Re, render as Rt, mergeProps as Ht } from "solid-js/web";
import { createSignal as xe, Show as K, For as ye, createEffect as ae, createMemo as ze, onMount as $t, Switch as st, Match as ie, onCleanup as it } from "solid-js";
function de(e, t, r) {
  try {
    const l = localStorage.getItem(`${e}.${t}.${r}`);
    return l !== null ? JSON.parse(l) : null;
  } catch {
    return null;
  }
}
function Ce(e, t, r, l) {
  try {
    localStorage.setItem(`${e}.${t}.${r}`, JSON.stringify(l));
  } catch {
  }
}
function qt(e) {
  try {
    const t = [];
    for (let r = 0; r < localStorage.length; r++) {
      const l = localStorage.key(r);
      l && l.startsWith(`${e}.`) && t.push(l);
    }
    t.forEach((r) => localStorage.removeItem(r));
  } catch {
  }
}
const De = {
  mode: "palette",
  palettePin: "top",
  globalShortcut: "Ctrl+`",
  modeSwapShortcut: "Ctrl+Shift+`",
  rememberLastMode: !1,
  theme: "system"
};
function Nt(e) {
  const { keyPrefix: t, defaults: r = {} } = e, l = {
    mode: r.mode ?? De.mode,
    palettePin: r.palettePin ?? De.palettePin,
    globalShortcut: r.globalShortcut ?? De.globalShortcut,
    modeSwapShortcut: r.modeSwapShortcut ?? De.modeSwapShortcut,
    rememberLastMode: r.rememberLastMode ?? De.rememberLastMode,
    theme: r.theme ?? De.theme
  }, u = de(t, "meta", "mode");
  (u === "palette" || u === "dir") && (l.mode = u);
  const s = de(t, "meta", "palettePin");
  (s === "top" || s === "middle" || s === "bottom") && (l.palettePin = s);
  const f = de(t, "meta", "globalShortcut");
  f && (l.globalShortcut = f);
  const o = de(t, "meta", "modeSwapShortcut");
  o && (l.modeSwapShortcut = o);
  const c = de(t, "meta", "rememberLastMode");
  typeof c == "boolean" && (l.rememberLastMode = c);
  const S = de(t, "meta", "theme");
  return (S === "light" || S === "dark" || S === "system") && (l.theme = S), l;
}
function jt() {
  return {
    x: Math.round(window.innerWidth * 0.375),
    y: Math.round(window.innerHeight * 0.375),
    width: Math.round(window.innerWidth * 0.25),
    height: Math.round(window.innerHeight * 0.25)
  };
}
function Bt(e) {
  return {
    visible: !1,
    mode: e.mode,
    window: jt(),
    palette: {
      query: "",
      results: [],
      selectedIndex: 0,
      overlay: null
    },
    nav: {
      history: [],
      page: 1,
      totalPages: 1
    },
    meta: e
  };
}
function Vt(e) {
  return Pt(Bt(e));
}
function Kt(e, t) {
  e("meta", (r) => ({ ...r, ...t }));
}
const Ot = {
  "`": "Backquote",
  "\\": "Backslash",
  "[": "BracketLeft",
  "]": "BracketRight",
  ";": "Semicolon",
  "'": "Quote",
  ",": "Comma",
  ".": "Period",
  "/": "Slash",
  "-": "Minus",
  "=": "Equal",
  " ": "Space"
};
function ft(e, t) {
  const r = t.split("+"), l = r[r.length - 1], u = r.includes("Ctrl"), s = r.includes("Shift"), f = r.includes("Alt"), o = r.includes("Meta");
  if (e.ctrlKey !== u || e.shiftKey !== s || e.altKey !== f || e.metaKey !== o)
    return !1;
  if (l.length === 1 && /[a-z0-9]/i.test(l))
    return e.key.toLowerCase() === l.toLowerCase();
  const c = Ot[l];
  return c ? e.code === c : e.key === l;
}
class Ut {
  constructor() {
    Be(this, "entries", /* @__PURE__ */ new Map());
    Be(this, "shadowHost", null);
    Be(this, "globalHandler");
    Be(this, "scopedHandler");
    this.globalHandler = (t) => {
      for (const r of this.entries.values())
        r.scope === "global" && ft(t, r.shortcut) && r.handler(t);
    }, this.scopedHandler = (t) => {
      var u;
      if (!(!this.shadowHost || !(document.activeElement === this.shadowHost || ((u = this.shadowHost.shadowRoot) == null ? void 0 : u.activeElement) != null)))
        for (const s of this.entries.values())
          s.scope === "scoped" && ft(t, s.shortcut) && s.handler(t);
    }, document.addEventListener("keydown", this.globalHandler, { capture: !0 }), document.addEventListener("keydown", this.scopedHandler, { capture: !0 });
  }
  setShadowHost(t) {
    this.shadowHost = t;
  }
  registerGlobal(t, r, l) {
    this.entries.set(r, { shortcut: t, handler: l, scope: "global" });
  }
  registerScoped(t, r, l) {
    this.entries.set(r, { shortcut: t, handler: l, scope: "scoped" });
  }
  updateShortcut(t, r) {
    const l = this.entries.get(t);
    l && (l.shortcut = r);
  }
  unregister(t) {
    this.entries.delete(t);
  }
  destroy() {
    document.removeEventListener("keydown", this.globalHandler, { capture: !0 }), document.removeEventListener("keydown", this.scopedHandler, { capture: !0 }), this.entries.clear();
  }
}
const kt = (e, t) => e > t ? 1 : e < t ? -1 : 0, ot = 1 / 0, lt = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ht = "eexxaacctt", Gt = new RegExp("\\p{P}", "gu"), Wt = "A-Z", Xt = "a-z", Yt = ["en", { numeric: !0, sensitivity: "base" }], Me = (e, t, r) => e.replace(Wt, t).replace(Xt, r), vt = {
  // whether regexps use a /u unicode flag
  unicode: !1,
  alpha: null,
  // term segmentation & punct/whitespace merging
  interSplit: "[^A-Za-z\\d']+",
  intraSplit: "[a-z][A-Z]",
  // inter bounds that will be used to increase lft2/rgt2 info counters
  interBound: "[^A-Za-z\\d]",
  // intra bounds that will be used to increase lft1/rgt1 info counters
  intraBound: "[A-Za-z]\\d|\\d[A-Za-z]|[a-z][A-Z]",
  // inter-bounds mode
  // 2 = strict (will only match 'man' on whitepace and punct boundaries: Mega Man, Mega_Man, mega.man)
  // 1 = loose  (plus allowance for alpha-num and case-change boundaries: MegaMan, 0007man)
  // 0 = any    (will match 'man' as any substring: megamaniac)
  interLft: 0,
  interRgt: 0,
  // allowance between terms
  interChars: ".",
  interIns: ot,
  // allowance between chars in terms
  intraChars: "[a-z\\d']",
  // internally case-insensitive
  intraIns: null,
  intraContr: "'[a-z]{1,2}\\b",
  // multi-insert or single-error mode
  intraMode: 0,
  // single-error bounds for errors within terms, default requires exact first char
  intraSlice: [1, ot],
  // single-error tolerance toggles
  intraSub: null,
  intraTrn: null,
  intraDel: null,
  // can post-filter matches that are too far apart in distance or length
  // (since intraIns is between each char, it can accum to nonsense matches)
  intraFilt: (e, t, r) => !0,
  // should this also accept WIP info?
  toUpper: (e) => e.toLocaleUpperCase(),
  toLower: (e) => e.toLocaleLowerCase(),
  compare: null,
  // final sorting fn
  sort: (e, t, r, l = kt) => {
    let {
      idx: u,
      chars: s,
      terms: f,
      interLft2: o,
      interLft1: c,
      //	interRgt2,
      //	interRgt1,
      start: S,
      intraIns: g,
      interIns: y,
      cases: a
    } = e;
    return u.map((x, p) => p).sort((x, p) => (
      // most contig chars matched
      s[p] - s[x] || // least char intra-fuzz (most contiguous)
      g[x] - g[p] || // most prefix bounds, boosted by full term matches
      f[p] + o[p] + 0.5 * c[p] - (f[x] + o[x] + 0.5 * c[x]) || // highest density of match (least span)
      //	span[ia] - span[ib] ||
      // highest density of match (least term inter-fuzz)
      y[x] - y[p] || // earliest start of match
      S[x] - S[p] || // case match
      a[p] - a[x] || // alphabetic
      l(t[u[x]], t[u[p]])
    ));
  }
}, nt = (e, t) => t == 0 ? "" : t == 1 ? e + "??" : t == ot ? e + "*?" : e + `{0,${t}}?`, gt = "(?:\\b|_)";
function Je(e) {
  e = Object.assign({}, vt, e);
  let {
    unicode: t,
    interLft: r,
    interRgt: l,
    intraMode: u,
    intraSlice: s,
    intraIns: f,
    intraSub: o,
    intraTrn: c,
    intraDel: S,
    intraContr: g,
    intraSplit: y,
    interSplit: a,
    intraBound: x,
    interBound: p,
    intraChars: w,
    toUpper: A,
    toLower: C,
    compare: U
  } = e;
  f ?? (f = u), o ?? (o = u), c ?? (c = u), S ?? (S = u), U ?? (U = typeof Intl > "u" ? kt : new Intl.Collator(...Yt).compare);
  let $ = e.letters ?? e.alpha;
  if ($ != null) {
    let D = A($), q = C($);
    a = Me(a, D, q), y = Me(y, D, q), p = Me(p, D, q), x = Me(x, D, q), w = Me(w, D, q), g = Me(g, D, q);
  }
  let P = t ? "u" : "";
  const j = '".+?"', X = new RegExp(j, "gi" + P), R = new RegExp(`(?:\\s+|^)-(?:${w}+|${j})`, "gi" + P);
  let { intraRules: Q } = e;
  Q == null && (Q = (D) => {
    let q = vt.intraSlice, V = 0, O = 0, n = 0, i = 0;
    if (/[^\d]/.test(D)) {
      let h = D.length;
      h <= 4 ? h >= 3 && (n = Math.min(c, 1), h == 4 && (V = Math.min(f, 1))) : (q = s, V = f, O = o, n = c, i = S);
    }
    return {
      intraSlice: q,
      intraIns: V,
      intraSub: O,
      intraTrn: n,
      intraDel: i
    };
  });
  let ce = !!y, pe = new RegExp(y, "g" + P), Ke = new RegExp(a, "g" + P), Qe = new RegExp("^" + a + "|" + a + "$", "g" + P), Oe = new RegExp(g, "gi" + P);
  const ue = (D, q = !1) => {
    let V = [];
    D = D.replace(X, (n) => (V.push(n), ht)), D = D.replace(Qe, ""), q || (D = C(D)), ce && (D = D.replace(pe, (n) => n[0] + " " + n[1]));
    let O = 0;
    return D.split(Ke).filter((n) => n != "").map((n) => n === ht ? V[O++] : n);
  }, Ue = /[^\d]+|\d+/g, qe = (D, q = 0, V = !1) => {
    let O = ue(D);
    if (O.length == 0)
      return [];
    let n = Array(O.length).fill("");
    O = O.map((I, b) => I.replace(Oe, (k) => (n[b] = k, "")));
    let i;
    if (u == 1)
      i = O.map((I, b) => {
        if (I[0] === '"')
          return lt(I.slice(1, -1));
        let k = "";
        for (let T of I.matchAll(Ue)) {
          let _ = T[0], {
            intraSlice: L,
            intraIns: N,
            intraSub: z,
            intraTrn: H,
            intraDel: B
          } = Q(_);
          if (N + z + H + B == 0)
            k += _ + n[b];
          else {
            let [J, te] = L, re = _.slice(0, J), ve = _.slice(te), ee = _.slice(J, te);
            N == 1 && re.length == 1 && re != ee[0] && (re += "(?!" + re + ")");
            let we = ee.length, ge = [_];
            if (z)
              for (let W = 0; W < we; W++)
                ge.push(re + ee.slice(0, W) + w + ee.slice(W + 1) + ve);
            if (H)
              for (let W = 0; W < we - 1; W++)
                ee[W] != ee[W + 1] && ge.push(re + ee.slice(0, W) + ee[W + 1] + ee[W] + ee.slice(W + 2) + ve);
            if (B)
              for (let W = 0; W < we; W++)
                ge.push(re + ee.slice(0, W + 1) + "?" + ee.slice(W + 1) + ve);
            if (N) {
              let W = nt(w, 1);
              for (let $e = 0; $e < we; $e++)
                ge.push(re + ee.slice(0, $e) + W + ee.slice($e) + ve);
            }
            k += "(?:" + ge.join("|") + ")" + n[b];
          }
        }
        return k;
      });
    else {
      let I = nt(w, f);
      q == 2 && f > 0 && (I = ")(" + I + ")("), i = O.map((b, k) => b[0] === '"' ? lt(b.slice(1, -1)) : b.split("").map((T, _, L) => (f == 1 && _ == 0 && L.length > 1 && T != L[_ + 1] && (T += "(?!" + T + ")"), T)).join(I) + n[k]);
    }
    let h = r == 2 ? gt : "", d = l == 2 ? gt : "", v = d + nt(e.interChars, e.interIns) + h;
    return q > 0 ? V ? i = h + "(" + i.join(")" + d + "|" + h + "(") + ")" + d : (i = "(" + i.join(")(" + v + ")(") + ")", i = "(.??" + h + ")" + i + "(" + d + ".*)") : (i = i.join(v), i = h + i + d), [new RegExp(i, "i" + P), O, n];
  }, Pe = (D, q, V) => {
    let [O] = qe(q);
    if (O == null)
      return null;
    let n = [];
    if (V != null)
      for (let i = 0; i < V.length; i++) {
        let h = V[i];
        O.test(D[h]) && n.push(h);
      }
    else
      for (let i = 0; i < D.length; i++)
        O.test(D[i]) && n.push(i);
    return n;
  };
  let Ge = !!x, Te = new RegExp(p, P), Ie = new RegExp(x, P);
  const We = (D, q, V) => {
    let [O, n, i] = qe(V, 1), h = ue(V, !0), [d] = qe(V, 2), v = n.length, I = Array(v), b = Array(v);
    for (let z = 0; z < v; z++) {
      let H = n[z], B = h[z], J = H[0] == '"' ? H.slice(1, -1) : H + i[z], te = B[0] == '"' ? B.slice(1, -1) : B + i[z];
      I[z] = J, b[z] = te;
    }
    let k = D.length, T = Array(k).fill(0), _ = {
      // idx in haystack
      idx: Array(k),
      // start of match
      start: T.slice(),
      // length of match
      //	span: field.slice(),
      // contiguous chars matched
      chars: T.slice(),
      // case matched in term (via term.includes(match))
      cases: T.slice(),
      // contiguous (no fuzz) and bounded terms (intra=0, lft2/1, rgt2/1)
      // excludes terms that are contiguous but have < 2 bounds (substrings)
      terms: T.slice(),
      // cumulative length of unmatched chars (fuzz) within span
      interIns: T.slice(),
      // between terms
      intraIns: T.slice(),
      // within terms
      // interLft/interRgt counters
      interLft2: T.slice(),
      interRgt2: T.slice(),
      interLft1: T.slice(),
      interRgt1: T.slice(),
      ranges: Array(k)
    }, L = r == 1 || l == 1, N = 0;
    for (let z = 0; z < D.length; z++) {
      let H = q[D[z]], B = H.match(O), J = B.index + B[1].length, te = J, re = !1, ve = 0, ee = 0, we = 0, ge = 0, W = 0, $e = 0, at = 0, ct = 0, ut = 0, ke = [];
      for (let Y = 0, Z = 2; Y < v; Y++, Z += 2) {
        let me = C(B[Z]), ne = I[Y], tt = b[Y], oe = ne.length, se = me.length, le = me == ne;
        if (B[Z] == tt && at++, !le && B[Z + 1].length >= oe) {
          let F = C(B[Z + 1]).indexOf(ne);
          F > -1 && (ke.push(te, se, F, oe), te += Ne(B, Z, F, oe), me = ne, se = oe, le = !0, Y == 0 && (J = te));
        }
        if (L || le) {
          let F = te - 1, fe = te + se, _e = !1, je = !1;
          if (F == -1 || Te.test(H[F]))
            le && ve++, _e = !0;
          else {
            if (r == 2) {
              re = !0;
              break;
            }
            if (Ge && Ie.test(H[F] + H[F + 1]))
              le && ee++, _e = !0;
            else if (r == 1) {
              let Ye = B[Z + 1], Le = te + se;
              if (Ye.length >= oe) {
                let Se = 0, Ae = !1, Dt = new RegExp(ne, "ig" + P), dt;
                for (; dt = Dt.exec(Ye); ) {
                  Se = dt.index;
                  let yt = Le + Se, rt = yt - 1;
                  if (rt == -1 || Te.test(H[rt])) {
                    ve++, Ae = !0;
                    break;
                  } else if (Ie.test(H[rt] + H[yt])) {
                    ee++, Ae = !0;
                    break;
                  }
                }
                Ae && (_e = !0, ke.push(te, se, Se, oe), te += Ne(B, Z, Se, oe), me = ne, se = oe, le = !0, Y == 0 && (J = te));
              }
              if (!_e) {
                re = !0;
                break;
              }
            }
          }
          if (fe == H.length || Te.test(H[fe]))
            le && we++, je = !0;
          else {
            if (l == 2) {
              re = !0;
              break;
            }
            if (Ge && Ie.test(H[fe - 1] + H[fe]))
              le && ge++, je = !0;
            else if (l == 1) {
              re = !0;
              break;
            }
          }
          le && (W += oe, _e && je && $e++);
        }
        if (se > oe && (ut += se - oe), Y > 0 && (ct += B[Z - 1].length), !e.intraFilt(ne, me, te)) {
          re = !0;
          break;
        }
        Y < v - 1 && (te += se + B[Z + 1].length);
      }
      if (!re) {
        _.idx[N] = D[z], _.interLft2[N] = ve, _.interLft1[N] = ee, _.interRgt2[N] = we, _.interRgt1[N] = ge, _.chars[N] = W, _.terms[N] = $e, _.cases[N] = at, _.interIns[N] = ct, _.intraIns[N] = ut, _.start[N] = J;
        let Y = H.match(d), Z = Y.index + Y[1].length, me = ke.length, ne = me > 0 ? 0 : 1 / 0, tt = me - 4;
        for (let F = 2; F < Y.length; ) {
          let fe = Y[F].length;
          if (ne <= tt && ke[ne] == Z) {
            let _e = ke[ne + 1], je = ke[ne + 2], Ye = ke[ne + 3], Le = F, Se = "";
            for (let Ae = 0; Ae < _e; Le++)
              Se += Y[Le], Ae += Y[Le].length;
            Y.splice(F, Le - F, Se), Z += Ne(Y, F, je, Ye), ne += 4;
          } else
            Z += fe, F++;
        }
        Z = Y.index + Y[1].length;
        let oe = _.ranges[N] = [], se = Z, le = Z;
        for (let F = 2; F < Y.length; F++) {
          let fe = Y[F].length;
          Z += fe, F % 2 == 0 ? le = Z : fe > 0 && (oe.push(se, le), se = le = Z);
        }
        le > se && oe.push(se, le), N++;
      }
    }
    if (N < D.length)
      for (let z in _)
        _[z] = _[z].slice(0, N);
    return _;
  }, Ne = (D, q, V, O) => {
    let n = D[q] + D[q + 1].slice(0, V);
    return D[q - 1] += n, D[q] = D[q + 1].slice(V, V + O), D[q + 1] = D[q + 1].slice(V + O), n.length;
  }, et = 5, Xe = (D, q, V, O = 1e3, n) => {
    V = V ? V === !0 ? et : V : 0;
    let i = null, h = null, d = [];
    q = q.replace(R, (_) => {
      let L = _.trim().slice(1);
      return L = L[0] === '"' ? lt(L.slice(1, -1)) : L.replace(Gt, ""), L != "" && d.push(L), "";
    });
    let v = ue(q), I;
    if (d.length > 0) {
      if (I = new RegExp(d.join("|"), "i" + P), v.length == 0) {
        let _ = [];
        for (let L = 0; L < D.length; L++)
          I.test(D[L]) || _.push(L);
        return [_, null, null];
      }
    } else if (v.length == 0)
      return [null, null, null];
    if (V > 0) {
      let _ = ue(q);
      if (_.length > 1) {
        let L = _.slice().sort((z, H) => H.length - z.length);
        for (let z = 0; z < L.length; z++) {
          if ((n == null ? void 0 : n.length) == 0)
            return [[], null, null];
          n = Pe(D, L[z], n);
        }
        if (_.length > V)
          return [n, null, null];
        i = _t(_).map((z) => z.join(" ")), h = [];
        let N = /* @__PURE__ */ new Set();
        for (let z = 0; z < i.length; z++)
          if (N.size < n.length) {
            let H = n.filter((J) => !N.has(J)), B = Pe(D, i[z], H);
            for (let J = 0; J < B.length; J++)
              N.add(B[J]);
            h.push(B);
          } else
            h.push([]);
      }
    }
    i == null && (i = [q], h = [(n == null ? void 0 : n.length) > 0 ? n : Pe(D, q)]);
    let b = null, k = null;
    if (d.length > 0 && (h = h.map((_) => _.filter((L) => !I.test(D[L])))), h.reduce((_, L) => _ + L.length, 0) <= O) {
      b = {}, k = [];
      for (let _ = 0; _ < h.length; _++) {
        let L = h[_];
        if (L == null || L.length == 0)
          continue;
        let N = i[_], z = We(L, D, N), H = e.sort(z, D, N, U);
        if (_ > 0)
          for (let B = 0; B < H.length; B++)
            H[B] += k.length;
        for (let B in z)
          b[B] = (b[B] ?? []).concat(z[B]);
        k = k.concat(H);
      }
    }
    return [
      [].concat(...h),
      b,
      k
    ];
  };
  return {
    search: (...D) => Xe(...D),
    split: ue,
    filter: Pe,
    info: We,
    sort: e.sort
  };
}
const Ft = (() => {
  let e = {
    A: "ÁÀÃÂÄĄĂÅ",
    a: "áàãâäąăå",
    E: "ÉÈÊËĖĚ",
    e: "éèêëęě",
    I: "ÍÌÎÏĮİ",
    i: "íìîïįı",
    O: "ÓÒÔÕÖ",
    o: "óòôõö",
    U: "ÚÙÛÜŪŲŮŰ",
    u: "úùûüūųůű",
    C: "ÇČĆ",
    c: "çčć",
    D: "Ď",
    d: "ď",
    G: "Ğ",
    g: "ğ",
    L: "Ł",
    l: "ł",
    N: "ÑŃŇ",
    n: "ñńň",
    S: "ŠŚȘŞ",
    s: "šśșş",
    T: "ŢȚŤ",
    t: "ţțť",
    Y: "Ý",
    y: "ý",
    Z: "ŻŹŽ",
    z: "żźž"
  }, t = {}, r = "";
  for (let s in e)
    e[s].split("").forEach((f) => {
      r += f, t[f] = s;
    });
  let l = new RegExp(`[${r}]`, "g"), u = (s) => t[s];
  return (s) => {
    if (typeof s == "string")
      return s.replace(l, u);
    let f = Array(s.length);
    for (let o = 0; o < s.length; o++)
      f[o] = s[o].replace(l, u);
    return f;
  };
})();
function _t(e) {
  e = e.slice();
  let t = e.length, r = [e.slice()], l = new Array(t).fill(0), u = 1, s, f;
  for (; u < t; )
    l[u] < u ? (s = u % 2 && l[u], f = e[u], e[u] = e[s], e[s] = f, ++l[u], u = 1, r.push(e.slice())) : (l[u] = 0, ++u);
  return r;
}
const Zt = (e, t) => t ? `<mark>${e}</mark>` : e, Jt = (e, t) => e + t;
function Qt(e, t, r = Zt, l = "", u = Jt) {
  l = u(l, r(e.substring(0, t[0]), !1)) ?? l;
  for (let s = 0; s < t.length; s += 2) {
    let f = t[s], o = t[s + 1];
    l = u(l, r(e.substring(f, o), !0)) ?? l, s < t.length - 3 && (l = u(l, r(e.substring(t[s + 1], t[s + 2]), !1)) ?? l);
  }
  return l = u(l, r(e.substring(t[t.length - 1]), !1)) ?? l, l;
}
Je.latinize = Ft;
Je.permute = (e) => _t([...Array(e.length).keys()]).sort((r, l) => {
  for (let u = 0; u < r.length; u++)
    if (r[u] != l[u])
      return r[u] - l[u];
  return 0;
}).map((r) => r.map((l) => e[l]));
Je.highlight = Qt;
const er = new Je({ intraMode: 1 });
function Fe(e, t, r, l, u) {
  for (const [s, f] of Object.entries(e))
    if (f.type === "directory" && f.children && !f.load)
      Fe(
        f.children,
        [...t, s],
        [...r, f.label],
        l,
        u
      );
    else if (f.type === "directory" && f.load && f.children)
      Fe(
        f.children,
        [...t, s],
        [...r, f.label],
        l,
        u
      );
    else {
      const o = "label" in f ? f.label : s, c = r.length > 0 ? `${r.join(" > ")} > ${o}` : o;
      l.push(c), u.push({
        item: f,
        key: s,
        path: [...t, s],
        pathLabels: [...r],
        score: 0,
        ranges: []
      });
    }
}
function tr(e) {
  const t = [], r = [];
  return Fe(e, [], [], t, r), { haystack: t, items: r };
}
function rr(e, t) {
  if (!t.trim()) return [];
  const [r, l, u] = er.search(e.haystack, t);
  return !r || !l || !u ? [] : u.map((s) => {
    const f = r[s], o = e.items[f], c = l.ranges[s], S = [];
    for (let g = 0; g < c.length; g += 2)
      S.push([c[g], c[g + 1]]);
    return {
      ...o,
      score: l.idx[s],
      ranges: S
    };
  });
}
function mt(e, t, r, l) {
  const u = (o) => o.length > r.length && r.every((c, S) => o[S] === c), s = [], f = [];
  return e.items.forEach((o, c) => {
    u(o.path) || (f.push(o), s.push(e.haystack[c]));
  }), Fe(t, r, l, s, f), { haystack: s, items: f };
}
function lr(e, t, r) {
  function l(u, s, f, o) {
    return {
      type: "input",
      label: u,
      inputType: s,
      options: o == null ? void 0 : o.options,
      storageKey: `${e}.meta.${f}`,
      onChange: (c) => {
        Ce(e, "meta", f, c), o != null && o.onChange && o.onChange(c), Kt(t, { [f]: c });
      }
    };
  }
  return {
    type: "directory",
    label: "Settings",
    children: {
      theme: l("Theme", "select", "theme", {
        options: ["system", "light", "dark"]
      }),
      mode: l("Default Mode", "select", "mode", {
        options: ["palette", "dir"]
      }),
      "palette-pin": l("Palette Pin", "select", "palettePin", {
        options: ["top", "middle", "bottom"]
      }),
      "remember-mode": l("Remember Last Mode", "checkbox", "rememberLastMode"),
      "global-key": l("Global Shortcut", "text", "globalShortcut", {
        onChange: (u) => {
          r.updateShortcut("global-toggle", u);
        }
      }),
      "swap-key": l("Mode Swap Shortcut", "text", "modeSwapShortcut", {
        onChange: (u) => {
          r.updateShortcut("mode-swap", u);
        }
      })
    }
  };
}
const [Ve, fl] = xe(!1);
var nr = /* @__PURE__ */ M("<div class=result-path>"), or = /* @__PURE__ */ M("<div role=option><span class=result-label>"), sr = /* @__PURE__ */ M("<mark class=result-highlight>"), ir = /* @__PURE__ */ M("<span>");
function ar(e, t) {
  const r = [];
  let l = 0;
  for (const [u, s] of t)
    u > l && r.push({
      text: e.slice(l, u),
      highlighted: !1
    }), r.push({
      text: e.slice(u, s),
      highlighted: !0
    }), l = s;
  return l < e.length && r.push({
    text: e.slice(l),
    highlighted: !1
  }), r;
}
function cr(e) {
  const t = () => e.result.item, r = () => "label" in t() ? t().label : "", l = () => e.result.pathLabels.length > 0 ? e.result.pathLabels.join(" › ") : null, u = () => e.result.ranges.length > 0 ? ar(r(), e.result.ranges) : [{
    text: r(),
    highlighted: !1
  }];
  return (() => {
    var s = or(), f = s.firstChild;
    return be(s, "click", e.onActivate, !0), s.style.setProperty("padding", "8px 14px"), s.style.setProperty("cursor", "pointer"), m(s, E(K, {
      get when() {
        return l();
      },
      get children() {
        var o = nr();
        return o.style.setProperty("font-size", "11px"), o.style.setProperty("color", "var(--rove-text-dim)"), o.style.setProperty("margin-bottom", "2px"), m(o, l), o;
      }
    }), f), m(f, E(ye, {
      get each() {
        return u();
      },
      children: (o) => o.highlighted ? (() => {
        var c = sr();
        return c.style.setProperty("background", "var(--rove-accent)"), c.style.setProperty("color", "var(--rove-bg)"), c.style.setProperty("border-radius", "2px"), c.style.setProperty("padding", "0 1px"), m(c, () => o.text), c;
      })() : (() => {
        var c = ir();
        return m(c, () => o.text), c;
      })()
    })), G((o) => {
      var c = `palette-result${e.selected ? " palette-result--selected" : ""}`, S = e.selected, g = e.selected ? "var(--rove-selected)" : "transparent";
      return c !== o.e && wt(s, o.e = c), S !== o.t && he(s, "aria-selected", o.t = S), g !== o.a && ((o.a = g) != null ? s.style.setProperty("background", g) : s.style.removeProperty("background")), o;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}
He(["click"]);
var ur = /* @__PURE__ */ M("<div>P[<!>] vis=<!> eph="), dr = /* @__PURE__ */ M("<div>DEBUG: palette mounted [<!>] pin="), yr = /* @__PURE__ */ M("<div><span>Select: </span><span>Esc to cancel"), pr = /* @__PURE__ */ M("<div>No options match"), xt = /* @__PURE__ */ M("<div id=palette-results role=listbox>"), fr = /* @__PURE__ */ M('<div class=palette-container role=combobox aria-haspopup=listbox><div class=palette-input-row><input type=text class=palette-input aria-autocomplete=list aria-controls=palette-results><button class=palette-mode-btn aria-label="Switch to directory view"title="Switch to directory view">☰</button></div><div role=status aria-live=polite aria-atomic=true>'), hr = /* @__PURE__ */ M("<div role=option>");
function vr(e) {
  let t, r;
  const [l, u] = xe(null);
  ae(() => {
    y() || u(null);
  }), ae(() => {
    y() && e.state.palette.overlay === null && (t == null || t.focus());
  }), ae(() => {
    if (l()) return;
    const a = e.state.palette.query, x = a ? rr(e.getIndex(), a) : [];
    e.set("palette", (p) => ({
      ...p,
      results: x,
      selectedIndex: 0
    }));
  });
  const s = ze(() => {
    const a = l();
    if (!a) return [];
    const x = e.state.palette.query.toLowerCase();
    return x ? a.options.filter(({
      key: p,
      item: w
    }) => ("label" in w ? w.label : p).toLowerCase().includes(x)) : a.options;
  });
  function f(a) {
    const x = a.target.value;
    e.set("palette", "query", x), u((p) => p ? {
      ...p,
      selectedIndex: 0
    } : null);
  }
  function o(a) {
    const x = l();
    if (x) {
      const A = s();
      if (a.key === "ArrowDown")
        a.preventDefault(), u((C) => C ? {
          ...C,
          selectedIndex: Math.min(C.selectedIndex + 1, A.length - 1)
        } : null);
      else if (a.key === "ArrowUp")
        a.preventDefault(), u((C) => C ? {
          ...C,
          selectedIndex: Math.max(C.selectedIndex - 1, 0)
        } : null);
      else if (a.key === "Enter") {
        a.preventDefault();
        const C = A[x.selectedIndex];
        C && c(C);
      } else a.key === "Escape" && (a.preventDefault(), u(null), e.set("palette", "query", ""));
      return;
    }
    const {
      results: p,
      selectedIndex: w
    } = e.state.palette;
    if (a.key === "ArrowDown")
      a.preventDefault(), e.set("palette", "selectedIndex", Math.min(w + 1, p.length - 1));
    else if (a.key === "ArrowUp")
      a.preventDefault(), e.set("palette", "selectedIndex", Math.max(w - 1, 0));
    else if (a.key === "Enter") {
      a.preventDefault();
      const A = p[w];
      A && S(A);
    } else a.key === "Escape" && (a.preventDefault(), e.state.palette.query ? e.set("palette", "query", "") : e.set("visible", !1));
  }
  function c(a) {
    var p;
    const x = l();
    (p = x == null ? void 0 : x.onSelect) == null || p.call(x, a.key, a.item), u(null), e.set("palette", (w) => ({
      ...w,
      query: "",
      results: [],
      selectedIndex: 0
    }));
  }
  function S(a) {
    const x = a.item;
    if (x.type === "action")
      x.action(), e.set("palette", (p) => ({
        ...p,
        query: "",
        results: [],
        selectedIndex: 0
      })), requestAnimationFrame(() => {
        e.state.palette.overlay === null && (t == null || t.focus());
      });
    else if (x.type === "input") {
      const p = de(e.keyPrefix, "input", a.path.join(".")), w = p !== null ? {
        ...x,
        defaultValue: p
      } : x;
      e.set("palette", (A) => ({
        ...A,
        query: "",
        results: [],
        selectedIndex: 0,
        overlay: {
          type: "input",
          item: w,
          nodeKey: a.key,
          nodePath: a.path
        }
      }));
    } else if (x.type === "directory" && x.load) {
      const p = x;
      if (p.children && p.cache !== !1) {
        const w = mt(e.getIndex(), p.children, a.path, a.pathLabels);
        e.setIndex(w);
        const A = Object.entries(p.children).map(([C, U]) => ({
          item: U,
          key: C,
          path: [...a.path, C],
          pathLabels: [...a.pathLabels, p.label],
          score: 0,
          ranges: []
        }));
        e.set("palette", (C) => ({
          ...C,
          query: "",
          results: A,
          selectedIndex: 0
        })), requestAnimationFrame(() => {
          e.state.palette.overlay === null && (t == null || t.focus());
        });
      } else {
        const w = p.load;
        let A = !1;
        e.set("palette", "overlay", {
          type: "loading",
          label: p.label,
          cancel: () => {
            A = !0;
          }
        }), w().then((C) => {
          if (A) return;
          p.cache !== !1 && (p.children = C), e.set("palette", "overlay", null);
          const U = mt(e.getIndex(), C, a.path, a.pathLabels);
          e.setIndex(U);
          const $ = Object.entries(C).map(([P, j]) => ({
            item: j,
            key: P,
            path: [...a.path, P],
            pathLabels: [...a.pathLabels, p.label],
            score: 0,
            ranges: []
          }));
          e.set("palette", (P) => ({
            ...P,
            query: "",
            results: $,
            selectedIndex: 0
          })), requestAnimationFrame(() => {
            e.state.palette.overlay === null && (t == null || t.focus());
          });
        }).catch((C) => {
          e.set("palette", "overlay", {
            type: "error",
            message: C instanceof Error ? C.message : "Load failed."
          });
        });
      }
    } else if (x.type === "select") {
      const p = x, w = (A) => {
        const C = A.map((U) => ({
          key: U,
          item: {
            type: "action",
            label: U,
            action: () => {
              p.onSelect(U);
            }
          }
        }));
        u({
          options: C,
          label: p.label,
          selectedIndex: 0
        }), e.set("palette", (U) => ({
          ...U,
          query: "",
          results: [],
          selectedIndex: 0
        }));
      };
      if (p.options)
        w(p.options);
      else if (p.load) {
        let A = !1;
        e.set("palette", "overlay", {
          type: "loading",
          label: p.label,
          cancel: () => {
            A = !0;
          }
        }), p.load().then((C) => {
          A || (e.set("palette", "overlay", null), w(C));
        }).catch((C) => {
          e.set("palette", "overlay", {
            type: "error",
            message: C instanceof Error ? C.message : "Load failed."
          });
        });
      }
    }
  }
  const g = () => e.state.meta.palettePin, y = ze(() => e.state.visible && e.state.mode === "palette");
  return ae(() => {
    Ve() && console.log(`[Rove:Palette:${e.keyPrefix}] visible=${y()}`);
  }), [E(K, {
    get when() {
      return Ve();
    },
    get children() {
      var a = ur(), x = a.firstChild, p = x.nextSibling, w = p.nextSibling, A = w.nextSibling;
      return A.nextSibling, a.style.setProperty("position", "fixed"), a.style.setProperty("top", "8px"), a.style.setProperty("color", "#fff"), a.style.setProperty("font-size", "10px"), a.style.setProperty("font-family", "monospace"), a.style.setProperty("padding", "3px 10px"), a.style.setProperty("border-radius", "20px"), a.style.setProperty("z-index", "99999999"), a.style.setProperty("pointer-events", "none"), a.style.setProperty("line-height", "1.6"), m(a, () => e.keyPrefix, p), m(a, () => String(y()), A), m(a, (() => {
        var C = pt(() => !!l());
        return () => C() ? l().label : "none";
      })(), null), G((C) => {
        var U = e.keyPrefix.length <= 4 ? "8px" : "auto", $ = e.keyPrefix.length <= 4 ? "auto" : "8px", P = y() ? "#00c853" : "#c62828";
        return U !== C.e && ((C.e = U) != null ? a.style.setProperty("left", U) : a.style.removeProperty("left")), $ !== C.t && ((C.t = $) != null ? a.style.setProperty("right", $) : a.style.removeProperty("right")), P !== C.a && ((C.a = P) != null ? a.style.setProperty("background", P) : a.style.removeProperty("background")), C;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), a;
    }
  }), E(K, {
    get when() {
      return y();
    },
    get children() {
      var a = fr(), x = a.firstChild, p = x.firstChild, w = p.nextSibling, A = x.nextSibling;
      a.style.setProperty("position", "fixed"), a.style.setProperty("left", "50%"), a.style.setProperty("width", "50vw"), a.style.setProperty("max-width", "700px"), a.style.setProperty("min-width", "300px"), a.style.setProperty("z-index", "var(--rove-z-index)"), a.style.setProperty("background", "var(--rove-bg)"), a.style.setProperty("border", "1px solid var(--rove-border)"), a.style.setProperty("border-radius", "var(--rove-border-radius)"), a.style.setProperty("box-shadow", "var(--rove-shadow)"), he(a, "aria-expanded", !0), m(a, E(K, {
        get when() {
          return Ve();
        },
        get children() {
          var $ = dr(), P = $.firstChild, j = P.nextSibling;
          return j.nextSibling, $.style.setProperty("background", "red"), $.style.setProperty("color", "white"), $.style.setProperty("font-size", "10px"), $.style.setProperty("padding", "2px 6px"), $.style.setProperty("font-family", "monospace"), m($, () => e.keyPrefix, j), m($, g, null), $;
        }
      }), x), m(a, E(K, {
        get when() {
          return l() !== null;
        },
        get children() {
          var $ = yr(), P = $.firstChild;
          P.firstChild;
          var j = P.nextSibling;
          return $.style.setProperty("padding", "6px 14px"), $.style.setProperty("font-size", "11px"), $.style.setProperty("color", "var(--rove-accent)"), $.style.setProperty("background", "var(--rove-selected)"), $.style.setProperty("display", "flex"), $.style.setProperty("align-items", "center"), $.style.setProperty("gap", "6px"), P.style.setProperty("font-weight", "600"), m(P, () => l().label, null), j.style.setProperty("color", "var(--rove-text-dim)"), j.style.setProperty("margin-left", "auto"), $;
        }
      }), x), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), p.$$keydown = o, p.$$input = f;
      var C = t;
      typeof C == "function" ? Re(C, p) : t = p, p.style.setProperty("flex", "1"), p.style.setProperty("padding", "10px 14px"), p.style.setProperty("border", "none"), p.style.setProperty("background", "transparent"), p.style.setProperty("color", "var(--rove-text)"), p.style.setProperty("font-size", "16px"), p.style.setProperty("outline", "none"), p.style.setProperty("min-width", "0"), w.$$click = () => e.set("mode", "dir"), w.style.setProperty("background", "none"), w.style.setProperty("border", "none"), w.style.setProperty("border-left", "1px solid var(--rove-border)"), w.style.setProperty("cursor", "pointer"), w.style.setProperty("color", "var(--rove-text-dim)"), w.style.setProperty("padding", "0 14px"), w.style.setProperty("font-size", "15px"), w.style.setProperty("line-height", "1"), w.style.setProperty("align-self", "stretch"), w.style.setProperty("display", "flex"), w.style.setProperty("align-items", "center");
      var U = r;
      return typeof U == "function" ? Re(U, A) : r = A, A.style.setProperty("position", "absolute"), A.style.setProperty("width", "1px"), A.style.setProperty("height", "1px"), A.style.setProperty("overflow", "hidden"), A.style.setProperty("clip", "rect(0,0,0,0)"), A.style.setProperty("white-space", "nowrap"), m(A, (() => {
        var $ = pt(() => !!l());
        return () => $() ? `${s().length} options` : e.state.palette.results.length > 0 ? `${e.state.palette.results.length} results` : e.state.palette.query ? "No results" : "";
      })()), m(a, E(K, {
        get when() {
          return l() !== null;
        },
        get children() {
          var $ = xt();
          return $.style.setProperty("max-height", "50vh"), $.style.setProperty("overflow-y", "auto"), $.style.setProperty("border-top", "1px solid var(--rove-border)"), m($, E(ye, {
            get each() {
              return s();
            },
            children: (P, j) => {
              const X = () => {
                var R;
                return j() === (((R = l()) == null ? void 0 : R.selectedIndex) ?? -1);
              };
              return (() => {
                var R = hr();
                return R.addEventListener("mouseleave", (Q) => {
                  Q.currentTarget.style.background = X() ? "var(--rove-selected)" : "";
                }), R.addEventListener("mouseenter", (Q) => {
                  X() || (Q.currentTarget.style.background = "var(--rove-hover)");
                }), R.$$click = () => c(P), R.style.setProperty("display", "flex"), R.style.setProperty("align-items", "center"), R.style.setProperty("padding", "8px 14px"), R.style.setProperty("cursor", "pointer"), R.style.setProperty("color", "var(--rove-text)"), R.style.setProperty("font-size", "14px"), m(R, () => "label" in P.item ? P.item.label : P.key), G((Q) => {
                  var ce = X(), pe = X() ? "var(--rove-selected)" : "transparent";
                  return ce !== Q.e && he(R, "aria-selected", Q.e = ce), pe !== Q.t && ((Q.t = pe) != null ? R.style.setProperty("background", pe) : R.style.removeProperty("background")), Q;
                }, {
                  e: void 0,
                  t: void 0
                }), R;
              })();
            }
          }), null), m($, E(K, {
            get when() {
              return s().length === 0;
            },
            get children() {
              var P = pr();
              return P.style.setProperty("padding", "8px 14px"), P.style.setProperty("color", "var(--rove-text-dim)"), P.style.setProperty("font-size", "13px"), P;
            }
          }), null), $;
        }
      }), null), m(a, E(K, {
        get when() {
          return l() === null;
        },
        get children() {
          var $ = xt();
          return $.style.setProperty("max-height", "50vh"), $.style.setProperty("overflow-y", "auto"), m($, E(ye, {
            get each() {
              return e.state.palette.results;
            },
            children: (P, j) => E(cr, {
              result: P,
              get selected() {
                return j() === e.state.palette.selectedIndex;
              },
              onActivate: () => S(P)
            })
          })), G((P) => (P = e.state.palette.results.length > 0 ? "1px solid var(--rove-border)" : "none") != null ? $.style.setProperty("border-top", P) : $.style.removeProperty("border-top")), $;
        }
      }), null), G(($) => {
        var P = g() === "top" ? "0" : g() === "middle" ? "50%" : "auto", j = g() === "bottom" ? "0" : "auto", X = g() === "middle" ? "translate(-50%, -50%)" : "translateX(-50%)", R = l() ? "Filter…" : "Search…";
        return P !== $.e && (($.e = P) != null ? a.style.setProperty("top", P) : a.style.removeProperty("top")), j !== $.t && (($.t = j) != null ? a.style.setProperty("bottom", j) : a.style.removeProperty("bottom")), X !== $.a && (($.a = X) != null ? a.style.setProperty("transform", X) : a.style.removeProperty("transform")), R !== $.o && he(p, "placeholder", $.o = R), $;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), G(() => p.value = e.state.palette.query), a;
    }
  })];
}
He(["input", "keydown", "click"]);
var gr = /* @__PURE__ */ M("<span>Select"), mr = /* @__PURE__ */ M('<div class=titlebar role=toolbar><button class=titlebar-btn aria-label="Go back">←</button><span class=titlebar-title><span></span></span><button class=titlebar-btn aria-label="Switch to palette view"title="Switch to palette view">⌕</button><button class=titlebar-btn aria-label="Reset window position"title="Reset position">□</button><button class=titlebar-btn aria-label=Close>×');
function xr(e) {
  return (() => {
    var t = mr(), r = t.firstChild, l = r.nextSibling, u = l.firstChild, s = l.nextSibling, f = s.nextSibling, o = f.nextSibling;
    return be(t, "mousedown", e.onDragStart, !0), t.style.setProperty("display", "flex"), t.style.setProperty("align-items", "center"), t.style.setProperty("padding", "6px 8px"), t.style.setProperty("background", "var(--rove-surface)"), t.style.setProperty("border-bottom", "1px solid var(--rove-border)"), t.style.setProperty("cursor", "move"), t.style.setProperty("user-select", "none"), t.style.setProperty("gap", "6px"), r.$$mousedown = (c) => c.stopPropagation(), r.$$click = (c) => {
      c.stopPropagation(), e.onBack();
    }, r.style.setProperty("background", "none"), r.style.setProperty("border", "none"), r.style.setProperty("font-size", "14px"), r.style.setProperty("padding", "2px 6px"), l.style.setProperty("flex", "1"), l.style.setProperty("display", "flex"), l.style.setProperty("align-items", "center"), l.style.setProperty("justify-content", "center"), l.style.setProperty("gap", "6px"), l.style.setProperty("overflow", "hidden"), l.style.setProperty("font-weight", "500"), l.style.setProperty("font-size", "13px"), l.style.setProperty("color", "var(--rove-text)"), m(l, E(K, {
      get when() {
        return e.ephemeral;
      },
      get children() {
        var c = gr();
        return c.style.setProperty("font-size", "10px"), c.style.setProperty("font-weight", "600"), c.style.setProperty("color", "var(--rove-accent)"), c.style.setProperty("background", "var(--rove-selected)"), c.style.setProperty("padding", "1px 6px"), c.style.setProperty("border-radius", "10px"), c.style.setProperty("white-space", "nowrap"), c.style.setProperty("flex-shrink", "0"), c;
      }
    }), u), u.style.setProperty("overflow", "hidden"), u.style.setProperty("text-overflow", "ellipsis"), u.style.setProperty("white-space", "nowrap"), m(u, () => e.title), s.$$mousedown = (c) => c.stopPropagation(), s.$$click = (c) => {
      c.stopPropagation(), e.onModeSwap();
    }, s.style.setProperty("background", "none"), s.style.setProperty("border", "none"), s.style.setProperty("cursor", "pointer"), s.style.setProperty("color", "var(--rove-text-dim)"), s.style.setProperty("font-size", "14px"), s.style.setProperty("padding", "2px 6px"), f.$$mousedown = (c) => c.stopPropagation(), f.$$click = (c) => {
      c.stopPropagation(), e.onReset();
    }, f.style.setProperty("background", "none"), f.style.setProperty("border", "none"), f.style.setProperty("cursor", "pointer"), f.style.setProperty("color", "var(--rove-text-dim)"), f.style.setProperty("font-size", "12px"), f.style.setProperty("padding", "2px 6px"), o.$$mousedown = (c) => c.stopPropagation(), o.$$click = (c) => {
      c.stopPropagation(), e.onClose();
    }, o.style.setProperty("background", "none"), o.style.setProperty("border", "none"), o.style.setProperty("cursor", "pointer"), o.style.setProperty("color", "var(--rove-text-dim)"), o.style.setProperty("font-size", "16px"), o.style.setProperty("padding", "2px 6px"), G((c) => {
      var S = !e.canGoBack, g = e.canGoBack ? "pointer" : "default", y = e.canGoBack ? "var(--rove-text)" : "var(--rove-text-dim)";
      return S !== c.e && (r.disabled = c.e = S), g !== c.t && ((c.t = g) != null ? r.style.setProperty("cursor", g) : r.style.removeProperty("cursor")), y !== c.a && ((c.a = y) != null ? r.style.setProperty("color", y) : r.style.removeProperty("color")), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), t;
  })();
}
He(["mousedown", "click"]);
var br = /* @__PURE__ */ M('<nav class=breadcrumbs aria-label="Directory path">'), Pr = /* @__PURE__ */ M("<span>/"), wr = /* @__PURE__ */ M("<button>"), $r = /* @__PURE__ */ M("<span>…");
function kr(e) {
  const t = () => {
    const r = ["🏠", ...e.pathLabels];
    return r.length > 3 ? [{
      label: "🏠",
      index: -1
    }, {
      label: "…",
      index: -2
    }, {
      label: r[r.length - 2],
      index: e.pathLabels.length - 2
    }, {
      label: r[r.length - 1],
      index: e.pathLabels.length - 1
    }] : r.map((l, u) => ({
      label: l,
      index: u - 1
    }));
  };
  return (() => {
    var r = br();
    return r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("gap", "2px"), r.style.setProperty("padding", "4px 8px"), r.style.setProperty("font-size", "11px"), r.style.setProperty("color", "var(--rove-text-dim)"), r.style.setProperty("border-bottom", "1px solid var(--rove-border)"), r.style.setProperty("flex-wrap", "wrap"), m(r, E(ye, {
      get each() {
        return t();
      },
      children: (l, u) => [E(K, {
        get when() {
          return u() > 0;
        },
        get children() {
          var s = Pr();
          return s.style.setProperty("color", "var(--rove-text-dim)"), s;
        }
      }), E(K, {
        get when() {
          return l.index !== -2;
        },
        get fallback() {
          return (() => {
            var s = $r();
            return s.style.setProperty("color", "var(--rove-text-dim)"), s;
          })();
        },
        get children() {
          var s = wr();
          return s.$$click = () => e.onNavigateTo(l.index), s.style.setProperty("background", "none"), s.style.setProperty("border", "none"), s.style.setProperty("cursor", "pointer"), s.style.setProperty("color", "var(--rove-accent)"), s.style.setProperty("font-size", "inherit"), s.style.setProperty("padding", "0 2px"), s.style.setProperty("text-decoration", "underline"), m(s, () => l.label), s;
        }
      })]
    })), r;
  })();
}
He(["click"]);
var _r = /* @__PURE__ */ M("<div role=listbox class=dirview-items>"), Sr = /* @__PURE__ */ M("<div>/"), Er = /* @__PURE__ */ M('<div class=dirview-container role=navigation aria-label="Directory navigator"tabindex=0><div class=dirview-resize>'), Cr = /* @__PURE__ */ M("<textarea class=dirview-inline-field>"), Tr = /* @__PURE__ */ M("<input type=text class=dirview-inline-field>"), Ir = /* @__PURE__ */ M("<div class=dirview-inline><label class=dirview-inline-label></label><span class=dirview-inline-hint>"), Lr = /* @__PURE__ */ M("<div role=listbox>"), Ar = /* @__PURE__ */ M("<div class=dirview-multiselect-footer> selected · Enter to save · Esc to cancel"), Dr = /* @__PURE__ */ M("<div role=option><span>.</span><span></span><span>"), Mr = /* @__PURE__ */ M('<div role=option aria-label="Previous page"><span>.</span><span>← Previous page'), zr = /* @__PURE__ */ M('<div role=option aria-label="Next page"><span>.</span><span>Next page →'), Rr = /* @__PURE__ */ M("<span>"), Hr = /* @__PURE__ */ M("<span>✓"), qr = /* @__PURE__ */ M("<span>→"), Nr = /* @__PURE__ */ M("<div class=dirview-item role=option><span>.</span><span>");
const Ee = 9, jr = 200, Br = 150;
function Vr(e) {
  let t, r, l = !1, u = !1, s = 0, f = 0;
  const [o, c] = xe(null), [S, g] = xe(null), [y, a] = xe(""), [x, p] = xe(null), [w, A] = xe(0);
  ae(() => {
    if (!S()) {
      r = void 0;
      return;
    }
    requestAnimationFrame(() => {
      var d;
      const i = r;
      if (!i) return;
      i.focus();
      const h = i.value.length;
      (d = i.setSelectionRange) == null || d.call(i, h, h);
    });
  });
  const C = () => e.state.nav.history, U = () => C()[C().length - 1], $ = () => {
    var n;
    return ((n = U()) == null ? void 0 : n.node) ?? {};
  }, P = () => C().slice(1).map((n) => n.key), j = () => C().slice(1).map((n) => n.label), X = () => C().length > 1 || S() !== null || x() !== null, R = () => {
    var n, i, h;
    return ((n = S()) == null ? void 0 : n.item.label) ?? ((i = x()) == null ? void 0 : i.item.label) ?? ((h = U()) == null ? void 0 : h.label) ?? "Root";
  };
  function Q(n) {
    return Math.max(1, Math.ceil(Object.keys(n).length / Ee));
  }
  function ce(n, i, h) {
    const d = {
      key: n,
      label: h,
      node: i
    };
    e.set("nav", (v) => ({
      ...v,
      history: [...v.history, d],
      page: 1,
      totalPages: Q(i)
    }));
  }
  function pe(n) {
    const i = C().slice(0, n.returnHistoryLength), h = i[i.length - 1];
    e.set("nav", (d) => ({
      ...d,
      history: i,
      page: 1,
      totalPages: Q((h == null ? void 0 : h.node) ?? {})
    })), c(null), t == null || t.focus();
  }
  function Ke() {
    if (S()) {
      g(null), t == null || t.focus();
      return;
    }
    if (x()) {
      p(null), t == null || t.focus();
      return;
    }
    const n = C();
    if (n.length <= 1) return;
    const i = o();
    if (i && n.length <= i.returnHistoryLength + 1) {
      pe(i);
      return;
    }
    const h = n.slice(0, -1), d = h[h.length - 1];
    e.set("nav", (v) => ({
      ...v,
      history: h,
      page: 1,
      totalPages: Q((d == null ? void 0 : d.node) ?? {})
    }));
  }
  function Qe(n) {
    if (S()) {
      g(null);
      return;
    }
    if (x()) {
      p(null);
      return;
    }
    const i = C(), h = n === -1 ? [i[0]] : i.slice(0, n + 2), d = h[h.length - 1];
    e.set("nav", (I) => ({
      ...I,
      history: h,
      page: 1,
      totalPages: Q((d == null ? void 0 : d.node) ?? {})
    }));
    const v = o();
    v && h.length <= v.returnHistoryLength && c(null);
  }
  $t(() => {
    const n = de(e.keyPrefix, "window", "state");
    n && e.set("window", n);
  }), ae(() => {
    if (!O()) return;
    const n = t;
    n && (n.addEventListener("keydown", Xe), it(() => n.removeEventListener("keydown", Xe)));
  }), ae(() => Ce(e.keyPrefix, "window", "state", e.state.window));
  const Oe = ze(() => Object.entries($()).map(([n, i]) => ({
    key: n,
    item: i
  }))), ue = ze(() => {
    const n = Oe().length;
    return n <= Ee ? 1 : 1 + Math.ceil((n - (Ee - 1)) / (Ee - 2));
  }), Ue = ze(() => {
    const n = Oe(), i = ue(), h = e.state.nav.page;
    if (i === 1)
      return n.map((T) => ({
        kind: "item",
        key: T.key,
        item: T.item
      }));
    const d = h > 1, v = h < i, I = Ee - (d ? 1 : 0) - (v ? 1 : 0), b = h === 1 ? 0 : Ee - 1 + (h - 2) * (Ee - 2), k = [];
    d && k.push({
      kind: "prev"
    });
    for (const T of n.slice(b, b + I))
      k.push({
        kind: "item",
        key: T.key,
        item: T.item
      });
    return v && k.push({
      kind: "next"
    }), k;
  });
  ae(() => {
    const n = ue();
    e.state.nav.totalPages !== n && e.set("nav", "totalPages", n);
  });
  function qe(n, i) {
    w();
    const h = de(e.keyPrefix, "input", [...P(), n].join(".")), d = h !== null ? h : i.defaultValue;
    return d == null ? "" : i.inputType === "checkbox" ? typeof d == "boolean" ? d ? "✓" : "○" : "" : i.inputType === "select-multiple" ? Array.isArray(d) && d.length > 0 ? `${d.join(", ")}` : "" : typeof d == "string" ? d : "";
  }
  function Pe() {
    var h, d;
    const n = S();
    if (!n) return;
    const i = y();
    Ce(e.keyPrefix, "input", n.nodePath.join("."), i), (d = (h = n.item).onChange) == null || d.call(h, i), g(null), A((v) => v + 1), t == null || t.focus();
  }
  function Ge() {
    var i, h;
    const n = x();
    n && (Ce(e.keyPrefix, "input", n.nodePath.join("."), n.selected), (h = (i = n.item).onChange) == null || h.call(i, n.selected), p(null), A((d) => d + 1), t == null || t.focus());
  }
  function Te(n) {
    const i = x();
    if (!i) return;
    const h = i.item.options ?? [];
    if (n >= h.length) return;
    const d = h[n], v = i.selected.includes(d) ? i.selected.filter((I) => I !== d) : [...i.selected, d];
    p({
      ...i,
      selected: v
    });
  }
  function Ie(n) {
    var v;
    const {
      key: i,
      item: h
    } = n, d = o();
    h.type === "directory" ? h.children && (h.cache !== !1 || !h.load) ? ce(i, h.children, h.label) : h.load && Ne(i, h.label, h) : h.type === "action" ? (h.action(), d && ((v = d.onSelect) == null || v.call(d, i, h), pe(d))) : h.type === "input" ? We(i, h) : h.type === "select" && et(i, h);
  }
  function We(n, i) {
    var v;
    const h = [...P(), n], d = de(e.keyPrefix, "input", h.join("."));
    if (i.inputType === "checkbox") {
      const b = !(d !== null ? d : i.defaultValue ?? !1);
      Ce(e.keyPrefix, "input", h.join("."), b), (v = i.onChange) == null || v.call(i, b), A((k) => k + 1);
    } else if (i.inputType === "text" || i.inputType === "textarea") {
      const I = d !== null ? d : i.defaultValue ?? "";
      a(I), g({
        key: n,
        nodePath: h,
        item: i
      });
    } else if (i.inputType === "select") {
      const I = d !== null ? d : i.defaultValue ?? "", b = i.options ?? [], k = {};
      for (const _ of b) {
        const L = _;
        k[L] = {
          type: "action",
          label: L,
          action: () => {
            var N;
            Ce(e.keyPrefix, "input", h.join("."), L), (N = i.onChange) == null || N.call(i, L), A((z) => z + 1);
          }
        };
      }
      const T = C().length;
      ce(n, k, i.label), c({
        returnHistoryLength: T,
        selectedKey: I
      });
    } else if (i.inputType === "select-multiple") {
      const I = d !== null && Array.isArray(d) ? d : Array.isArray(i.defaultValue) ? i.defaultValue : [];
      p({
        key: n,
        nodePath: h,
        item: i,
        selected: [...I]
      });
    }
  }
  function Ne(n, i, h) {
    let d = !1;
    e.set("palette", "overlay", {
      type: "loading",
      label: i,
      cancel: () => {
        d = !0;
      }
    }), h.load().then((v) => {
      d || (h.cache !== !1 && (h.children = v), e.set("palette", "overlay", null), ce(n, v, i));
    }).catch((v) => {
      e.set("palette", "overlay", {
        type: "error",
        message: v instanceof Error ? v.message : "Load failed."
      });
    });
  }
  function et(n, i) {
    const h = (d) => {
      const v = {};
      for (const I of d)
        v[I] = {
          type: "action",
          label: I,
          action: () => {
            i.onSelect(I);
          }
        };
      return v;
    };
    if (i.options) {
      const d = C().length;
      ce(n, h(i.options), i.label), c({
        returnHistoryLength: d
      });
    } else if (i.load) {
      let d = !1;
      e.set("palette", "overlay", {
        type: "loading",
        label: i.label,
        cancel: () => {
          d = !0;
        }
      }), i.load().then((v) => {
        if (d) return;
        e.set("palette", "overlay", null);
        const I = C().length;
        ce(n, h(v), i.label), c({
          returnHistoryLength: I
        });
      }).catch((v) => {
        e.set("palette", "overlay", {
          type: "error",
          message: v instanceof Error ? v.message : "Load failed."
        });
      });
    }
  }
  function Xe(n) {
    if (e.state.mode !== "dir" || !e.state.visible) return;
    const i = n.target;
    if (i.tagName === "INPUT" || i.tagName === "TEXTAREA") {
      n.key === "Escape" && (n.preventDefault(), g(null), t == null || t.focus());
      return;
    }
    if (x()) {
      if (n.key === "Enter") {
        n.preventDefault(), Ge();
        return;
      }
      if (n.key === "Escape") {
        n.preventDefault(), p(null), t == null || t.focus();
        return;
      }
      const v = n.code.match(/^(?:Digit|Numpad)([1-9])$/), I = v ? parseInt(v[1]) : NaN;
      isNaN(I) || (n.preventDefault(), Te(I - 1));
      return;
    }
    if (n.key === "Escape") {
      n.preventDefault();
      const v = o();
      v ? pe(v) : e.set("visible", !1);
      return;
    }
    if (n.key === "Backspace") {
      n.preventDefault(), Ke();
      return;
    }
    const h = n.code.match(/^(?:Digit|Numpad)([1-9])$/), d = h ? parseInt(h[1]) : NaN;
    if (!isNaN(d)) {
      n.preventDefault();
      const v = Ue()[d - 1];
      if (!v) return;
      v.kind === "prev" ? e.set("nav", "page", e.state.nav.page - 1) : v.kind === "next" ? e.set("nav", "page", e.state.nav.page + 1) : Ie(v);
    }
  }
  function D(n) {
    if (!t) return;
    l = !0;
    const i = t.getBoundingClientRect();
    s = n.clientX - i.left, f = n.clientY - i.top;
    const h = (v) => {
      l && e.set("window", (I) => ({
        ...I,
        x: Math.max(-I.width + 50, Math.min(v.clientX - s, window.innerWidth - 50)),
        y: Math.max(0, Math.min(v.clientY - f, window.innerHeight - 50))
      }));
    }, d = () => {
      l = !1, document.removeEventListener("mousemove", h), document.removeEventListener("mouseup", d);
    };
    document.addEventListener("mousemove", h), document.addEventListener("mouseup", d);
  }
  function q(n) {
    n.preventDefault(), n.stopPropagation(), u = !0;
    const i = n.clientX, h = n.clientY, d = e.state.window.width, v = e.state.window.height, I = (k) => {
      u && e.set("window", (T) => ({
        ...T,
        width: Math.max(jr, d + (k.clientX - i)),
        height: Math.max(Br, v + (k.clientY - h))
      }));
    }, b = () => {
      u = !1, document.removeEventListener("mousemove", I), document.removeEventListener("mouseup", b);
    };
    document.addEventListener("mousemove", I), document.addEventListener("mouseup", b);
  }
  function V() {
    e.set("window", {
      x: Math.round(window.innerWidth * 0.375),
      y: Math.round(window.innerHeight * 0.375),
      width: Math.round(window.innerWidth * 0.25),
      height: Math.round(window.innerHeight * 0.25)
    });
  }
  const O = ze(() => e.state.visible && e.state.mode === "dir");
  return ae(() => {
    O() && e.state.palette.overlay === null && !S() && (t == null || t.focus());
  }), ae(() => {
    Ve() && console.log(`[Rove:DirView:${e.keyPrefix}] visible=${O()}`);
  }), E(K, {
    get when() {
      return O();
    },
    get children() {
      var n = Er(), i = n.firstChild, h = t;
      return typeof h == "function" ? Re(h, n) : t = n, n.style.setProperty("position", "fixed"), n.style.setProperty("z-index", "var(--rove-z-index)"), n.style.setProperty("background", "var(--rove-bg)"), n.style.setProperty("border", "1px solid var(--rove-border)"), n.style.setProperty("border-radius", "var(--rove-border-radius)"), n.style.setProperty("box-shadow", "var(--rove-shadow)"), n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("overflow", "hidden"), n.style.setProperty("min-width", "200px"), n.style.setProperty("min-height", "150px"), m(n, E(xr, {
        get title() {
          return R();
        },
        get canGoBack() {
          return X();
        },
        get ephemeral() {
          return o() !== null;
        },
        onBack: Ke,
        onModeSwap: () => e.set("mode", "palette"),
        onClose: () => e.set("visible", !1),
        onReset: V,
        onDragStart: D
      }), i), m(n, E(kr, {
        get pathLabels() {
          return j();
        },
        onNavigateTo: Qe
      }), i), m(n, E(st, {
        get children() {
          return [E(ie, {
            get when() {
              return S();
            },
            children: (d) => (() => {
              var v = Ir(), I = v.firstChild, b = I.nextSibling;
              return m(I, () => d().item.label), m(v, E(K, {
                get when() {
                  return d().item.inputType === "textarea";
                },
                get children() {
                  var k = Cr();
                  return k.$$keydown = (T) => {
                    T.key === "Enter" && (T.ctrlKey || T.metaKey) && (T.preventDefault(), Pe());
                  }, k.$$input = (T) => a(T.currentTarget.value), Re((T) => {
                    r = T;
                  }, k), G(() => k.value = y()), k;
                }
              }), b), m(v, E(K, {
                get when() {
                  return d().item.inputType === "text";
                },
                get children() {
                  var k = Tr();
                  return k.$$keydown = (T) => {
                    T.key === "Enter" && (T.preventDefault(), Pe());
                  }, k.$$input = (T) => a(T.currentTarget.value), Re((T) => {
                    r = T;
                  }, k), G(() => k.value = y()), k;
                }
              }), b), m(b, () => d().item.inputType === "textarea" ? "Ctrl+Enter to save · Esc to cancel" : "Enter to save · Esc to cancel"), v;
            })()
          }), E(ie, {
            get when() {
              return x();
            },
            children: (d) => [(() => {
              var v = Lr();
              return v.style.setProperty("flex", "1"), v.style.setProperty("overflow-y", "auto"), v.style.setProperty("padding", "4px 0"), m(v, E(ye, {
                get each() {
                  return d().item.options ?? [];
                },
                children: (I, b) => {
                  const k = () => d().selected.includes(I);
                  return (() => {
                    var T = Dr(), _ = T.firstChild, L = _.firstChild, N = _.nextSibling, z = N.nextSibling;
                    return T.addEventListener("mouseleave", (H) => H.currentTarget.style.background = ""), T.addEventListener("mouseenter", (H) => H.currentTarget.style.background = "var(--rove-hover)"), T.$$click = () => Te(b()), T.style.setProperty("display", "flex"), T.style.setProperty("align-items", "center"), T.style.setProperty("gap", "8px"), T.style.setProperty("padding", "6px 12px"), T.style.setProperty("cursor", "pointer"), T.style.setProperty("color", "var(--rove-text)"), _.style.setProperty("color", "var(--rove-text-dim)"), _.style.setProperty("font-size", "11px"), _.style.setProperty("min-width", "14px"), m(_, () => b() + 1, L), N.style.setProperty("min-width", "14px"), N.style.setProperty("font-size", "13px"), m(N, () => k() ? "☑" : "☐"), z.style.setProperty("flex", "1"), m(z, I), G((H) => {
                      var B = k(), J = k() ? "var(--rove-accent)" : "var(--rove-text-dim)";
                      return B !== H.e && he(T, "aria-selected", H.e = B), J !== H.t && ((H.t = J) != null ? N.style.setProperty("color", J) : N.style.removeProperty("color")), H;
                    }, {
                      e: void 0,
                      t: void 0
                    }), T;
                  })();
                }
              })), v;
            })(), (() => {
              var v = Ar(), I = v.firstChild;
              return m(v, () => d().selected.length, I), v;
            })()]
          }), E(ie, {
            when: !0,
            get children() {
              return [(() => {
                var d = _r();
                return d.style.setProperty("flex", "1"), d.style.setProperty("overflow-y", "auto"), d.style.setProperty("padding", "4px 0"), m(d, E(ye, {
                  get each() {
                    return Ue();
                  },
                  children: (v, I) => v.kind === "prev" ? (() => {
                    var b = Mr(), k = b.firstChild, T = k.firstChild;
                    return b.addEventListener("mouseleave", (_) => _.currentTarget.style.background = ""), b.addEventListener("mouseenter", (_) => _.currentTarget.style.background = "var(--rove-hover)"), b.$$click = () => e.set("nav", "page", e.state.nav.page - 1), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), b.style.setProperty("gap", "8px"), b.style.setProperty("padding", "6px 12px"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("color", "var(--rove-text-dim)"), b.style.setProperty("font-size", "12px"), k.style.setProperty("font-size", "11px"), k.style.setProperty("min-width", "14px"), m(k, () => I() + 1, T), b;
                  })() : v.kind === "next" ? (() => {
                    var b = zr(), k = b.firstChild, T = k.firstChild;
                    return b.addEventListener("mouseleave", (_) => _.currentTarget.style.background = ""), b.addEventListener("mouseenter", (_) => _.currentTarget.style.background = "var(--rove-hover)"), b.$$click = () => e.set("nav", "page", e.state.nav.page + 1), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), b.style.setProperty("gap", "8px"), b.style.setProperty("padding", "6px 12px"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("color", "var(--rove-text-dim)"), b.style.setProperty("font-size", "12px"), k.style.setProperty("font-size", "11px"), k.style.setProperty("min-width", "14px"), m(k, () => I() + 1, T), b;
                  })() : (() => {
                    var b = Nr(), k = b.firstChild, T = k.firstChild, _ = k.nextSibling;
                    return b.addEventListener("mouseleave", (L) => L.currentTarget.style.background = ""), b.addEventListener("mouseenter", (L) => L.currentTarget.style.background = "var(--rove-hover)"), b.$$click = () => Ie(v), he(b, "aria-selected", !1), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), b.style.setProperty("gap", "8px"), b.style.setProperty("padding", "6px 12px"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("color", "var(--rove-text)"), k.style.setProperty("color", "var(--rove-text-dim)"), k.style.setProperty("font-size", "11px"), k.style.setProperty("min-width", "14px"), m(k, () => I() + 1, T), _.style.setProperty("flex", "1"), m(_, () => "label" in v.item ? v.item.label : v.key), m(b, E(K, {
                      get when() {
                        return v.item.type === "input";
                      },
                      get children() {
                        var L = Rr();
                        return L.style.setProperty("font-size", "11px"), L.style.setProperty("color", "var(--rove-text-dim)"), L.style.setProperty("max-width", "80px"), L.style.setProperty("overflow", "hidden"), L.style.setProperty("text-overflow", "ellipsis"), L.style.setProperty("white-space", "nowrap"), m(L, () => qe(v.key, v.item)), L;
                      }
                    }), null), m(b, E(K, {
                      get when() {
                        var L;
                        return ((L = o()) == null ? void 0 : L.selectedKey) === v.key;
                      },
                      get children() {
                        var L = Hr();
                        return L.style.setProperty("color", "var(--rove-accent)"), L.style.setProperty("font-size", "13px"), L;
                      }
                    }), null), m(b, E(K, {
                      get when() {
                        return v.item.type === "directory" || v.item.type === "select" || v.item.type === "input" && v.item.inputType === "select" || v.item.type === "input" && v.item.inputType === "select-multiple";
                      },
                      get children() {
                        var L = qr();
                        return L.style.setProperty("color", "var(--rove-text-dim)"), L;
                      }
                    }), null), b;
                  })()
                })), d;
              })(), E(K, {
                get when() {
                  return ue() > 1;
                },
                get children() {
                  var d = Sr(), v = d.firstChild;
                  return d.style.setProperty("padding", "4px 12px"), d.style.setProperty("font-size", "11px"), d.style.setProperty("color", "var(--rove-text-dim)"), d.style.setProperty("border-top", "1px solid var(--rove-border)"), d.style.setProperty("text-align", "center"), m(d, () => e.state.nav.page, v), m(d, ue, null), d;
                }
              })];
            }
          })];
        }
      }), i), i.$$mousedown = q, i.style.setProperty("position", "absolute"), i.style.setProperty("bottom", "0"), i.style.setProperty("right", "0"), i.style.setProperty("width", "12px"), i.style.setProperty("height", "12px"), i.style.setProperty("cursor", "se-resize"), i.style.setProperty("background", "var(--rove-text-dim)"), i.style.setProperty("clip-path", "polygon(100% 0, 100% 100%, 0 100%)"), i.style.setProperty("opacity", "0.4"), G((d) => {
        var v = `${e.state.window.x}px`, I = `${e.state.window.y}px`, b = `${e.state.window.width}px`, k = `${e.state.window.height}px`;
        return v !== d.e && ((d.e = v) != null ? n.style.setProperty("left", v) : n.style.removeProperty("left")), I !== d.t && ((d.t = I) != null ? n.style.setProperty("top", I) : n.style.removeProperty("top")), b !== d.a && ((d.a = b) != null ? n.style.setProperty("width", b) : n.style.removeProperty("width")), k !== d.o && ((d.o = k) != null ? n.style.setProperty("height", k) : n.style.removeProperty("height")), d;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), n;
    }
  });
}
He(["mousedown", "input", "keydown", "click"]);
var Kr = /* @__PURE__ */ M("<div class=modal-loading><span>Loading <!>…</span><button>Dismiss"), Or = /* @__PURE__ */ M("<div class=modal-error><p></p><button>Close"), Ur = /* @__PURE__ */ M("<div class=modal-backdrop><div class=modal-sheet role=dialog aria-modal=true>"), St = /* @__PURE__ */ M("<input type=text class=modal-input-field>"), Et = /* @__PURE__ */ M('<textarea class="modal-input-field modal-textarea">'), Ct = /* @__PURE__ */ M("<input type=checkbox class=modal-input-checkbox>"), Tt = /* @__PURE__ */ M("<select class=modal-input-field>"), It = /* @__PURE__ */ M("<select multiple class=modal-input-field>"), Gr = /* @__PURE__ */ M('<div class=modal-input><label class=modal-label></label><div class=modal-actions><button class="modal-btn modal-btn--primary">Accept <kbd>Ctrl+Enter</kbd></button><button class=modal-btn>Cancel <kbd>Esc'), Ze = /* @__PURE__ */ M("<option>"), Lt = /* @__PURE__ */ M("<div class=modal-title>"), Wr = /* @__PURE__ */ M('<div class=modal-input><div class=modal-actions><button class="modal-btn modal-btn--primary">Accept <kbd>Ctrl+Enter</kbd></button><button class=modal-btn>Cancel <kbd>Esc'), Xr = /* @__PURE__ */ M("<div class=modal-field><label class=modal-label>"), Yr = /* @__PURE__ */ M("<div class=modal-input><p class=modal-message></p><div class=modal-actions><button class=modal-btn>Cancel <kbd>Esc"), Fr = /* @__PURE__ */ M("<kbd>"), Zr = /* @__PURE__ */ M("<button> ");
function bt(e) {
  return Array.from(e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((t) => !t.hasAttribute("disabled"));
}
function Jr(e) {
  let t, r = null;
  $t(() => {
    r = document.activeElement;
    const s = bt(t);
    s[0] && s[0].focus();
  }), it(() => {
    r instanceof HTMLElement && r.focus();
  });
  function l(s) {
    var g;
    if (s.key !== "Tab") return;
    const f = bt(t);
    if (f.length === 0) return;
    const o = f[0], c = f[f.length - 1], S = (g = t.ownerDocument) == null ? void 0 : g.activeElement;
    s.shiftKey && S === o ? (s.preventDefault(), c.focus()) : !s.shiftKey && S === c && (s.preventDefault(), o.focus());
  }
  function u(s) {
    l(s), s.key === "Escape" && (s.preventDefault(), e.onCancel());
  }
  return (() => {
    var s = Ur(), f = s.firstChild;
    be(s, "click", e.onCancel, !0), s.style.setProperty("position", "fixed"), s.style.setProperty("inset", "0"), s.style.setProperty("background", "rgba(0,0,0,0.45)"), s.style.setProperty("z-index", "1000000"), s.style.setProperty("display", "flex"), s.style.setProperty("align-items", "center"), s.style.setProperty("justify-content", "center"), f.$$click = (c) => c.stopPropagation(), f.$$keydown = u;
    var o = t;
    return typeof o == "function" ? Re(o, f) : t = f, f.style.setProperty("background", "var(--rove-bg)"), f.style.setProperty("border", "1px solid var(--rove-border)"), f.style.setProperty("border-radius", "var(--rove-border-radius)"), f.style.setProperty("box-shadow", "var(--rove-shadow)"), f.style.setProperty("width", "90%"), f.style.setProperty("max-width", "460px"), f.style.setProperty("padding", "20px 24px"), f.style.setProperty("max-height", "80vh"), f.style.setProperty("overflow-y", "auto"), m(f, E(st, {
      get children() {
        return [E(ie, {
          get when() {
            return e.overlay.type === "input";
          },
          get children() {
            return E(Qr, {
              get item() {
                return e.overlay.item;
              },
              get onAccept() {
                return e.onAccept;
              },
              get onCancel() {
                return e.onCancel;
              }
            });
          }
        }), E(ie, {
          get when() {
            return e.overlay.type === "form";
          },
          get children() {
            return E(rl, {
              get overlay() {
                return e.overlay;
              },
              get onDone() {
                return e.onClose;
              },
              get onCancel() {
                return e.onCancel;
              }
            });
          }
        }), E(ie, {
          get when() {
            return e.overlay.type === "choice";
          },
          get children() {
            return E(ll, {
              get overlay() {
                return e.overlay;
              },
              get onDone() {
                return e.onClose;
              },
              get onCancel() {
                return e.onCancel;
              }
            });
          }
        }), E(ie, {
          get when() {
            return e.overlay.type === "loading";
          },
          get children() {
            var c = Kr(), S = c.firstChild, g = S.firstChild, y = g.nextSibling;
            y.nextSibling;
            var a = S.nextSibling;
            return m(S, () => e.overlay.label, y), be(a, "click", e.onCancel, !0), c;
          }
        }), E(ie, {
          get when() {
            return e.overlay.type === "error";
          },
          get children() {
            var c = Or(), S = c.firstChild, g = S.nextSibling;
            return m(S, () => e.overlay.message), be(g, "click", e.onCancel, !0), c;
          }
        })];
      }
    })), s;
  })();
}
function Qr(e) {
  const t = () => {
    const s = e.item.defaultValue;
    return s !== void 0 ? s : e.item.inputType === "checkbox" ? !1 : e.item.inputType === "select-multiple" ? [] : "";
  }, [r, l] = xe(t()), u = e.item.inputType;
  return (() => {
    var s = Gr(), f = s.firstChild, o = f.nextSibling, c = o.firstChild, S = c.nextSibling;
    return m(f, () => e.item.label), m(s, E(K, {
      when: u === "text",
      get children() {
        var g = St();
        return g.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) ? (y.preventDefault(), e.onAccept(r())) : y.key === "Escape" && (y.preventDefault(), e.onCancel());
        }, g.addEventListener("focus", (y) => {
          const a = y.currentTarget.value.length;
          y.currentTarget.setSelectionRange(a, a);
        }), g.$$input = (y) => l(y.currentTarget.value), G(() => g.value = r()), g;
      }
    }), o), m(s, E(K, {
      when: u === "textarea",
      get children() {
        var g = Et();
        return g.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) ? (y.preventDefault(), e.onAccept(r())) : y.key === "Escape" && (y.preventDefault(), e.onCancel());
        }, g.addEventListener("focus", (y) => {
          const a = y.currentTarget.value.length;
          y.currentTarget.setSelectionRange(a, a);
        }), g.$$input = (y) => l(y.currentTarget.value), m(g, () => r()), g;
      }
    }), o), m(s, E(K, {
      when: u === "checkbox",
      get children() {
        var g = Ct();
        return g.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), e.onAccept(r()));
        }, g.addEventListener("change", (y) => l(y.currentTarget.checked)), G(() => g.checked = r()), g;
      }
    }), o), m(s, E(K, {
      when: u === "select",
      get children() {
        var g = Tt();
        return g.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), e.onAccept(r()));
        }, g.addEventListener("change", (y) => l(y.currentTarget.value)), m(g, () => {
          var y;
          return (y = e.item.options) == null ? void 0 : y.map((a) => (() => {
            var x = Ze();
            return x.value = a, m(x, a), x;
          })());
        }), G(() => g.value = r()), g;
      }
    }), o), m(s, E(K, {
      when: u === "select-multiple",
      get children() {
        var g = It();
        return g.addEventListener("change", (y) => {
          const a = Array.from(y.currentTarget.selectedOptions).map((x) => x.value);
          l(a);
        }), g.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), e.onAccept(r()));
        }, m(g, () => {
          var y;
          return (y = e.item.options) == null ? void 0 : y.map((a) => (() => {
            var x = Ze();
            return x.value = a, m(x, a), x;
          })());
        }), g;
      }
    }), o), c.$$click = () => e.onAccept(r()), be(S, "click", e.onCancel, !0), s;
  })();
}
function el(e) {
  var t;
  return e.defaultValue !== void 0 ? e.defaultValue : e.inputType === "checkbox" ? !1 : e.inputType === "select-multiple" ? [] : e.inputType === "select" ? ((t = e.options) == null ? void 0 : t[0]) ?? "" : "";
}
function tl(e) {
  return typeof e == "boolean" ? !1 : Array.isArray(e) ? e.length === 0 : e.trim() === "";
}
function rl(e) {
  const t = {};
  for (const o of e.overlay.fields) t[o.key] = el(o);
  const [r, l] = Pt(t), u = () => e.overlay.fields.filter((o) => o.required && tl(r[o.key])).map((o) => o.label);
  function s() {
    if (u().length > 0) return;
    const o = {};
    for (const c of e.overlay.fields) {
      const S = r[c.key];
      o[c.key] = Array.isArray(S) ? [...S] : S;
    }
    e.overlay.resolve(o), e.onDone();
  }
  function f(o, c) {
    o.key === "Enter" && (o.ctrlKey || o.metaKey || c) && (o.preventDefault(), s());
  }
  return (() => {
    var o = Wr(), c = o.firstChild, S = c.firstChild, g = S.nextSibling;
    return m(o, E(K, {
      get when() {
        return e.overlay.title;
      },
      get children() {
        var y = Lt();
        return m(y, () => e.overlay.title), y;
      }
    }), c), m(o, E(ye, {
      get each() {
        return e.overlay.fields;
      },
      children: (y) => (() => {
        var a = Xr(), x = a.firstChild;
        return m(x, () => y.label, null), m(x, E(K, {
          get when() {
            return y.required;
          },
          children: " *"
        }), null), m(a, E(st, {
          get children() {
            return [E(ie, {
              get when() {
                return y.inputType === "text";
              },
              get children() {
                var p = St();
                return p.$$keydown = (w) => f(w, !0), p.$$input = (w) => l(y.key, w.currentTarget.value), G(() => he(p, "placeholder", y.placeholder ?? "")), G(() => p.value = r[y.key]), p;
              }
            }), E(ie, {
              get when() {
                return y.inputType === "textarea";
              },
              get children() {
                var p = Et();
                return p.$$keydown = (w) => f(w, !1), p.$$input = (w) => l(y.key, w.currentTarget.value), G(() => he(p, "placeholder", y.placeholder ?? "")), G(() => p.value = r[y.key]), p;
              }
            }), E(ie, {
              get when() {
                return y.inputType === "checkbox";
              },
              get children() {
                var p = Ct();
                return p.$$keydown = (w) => f(w, !1), p.addEventListener("change", (w) => l(y.key, w.currentTarget.checked)), G(() => p.checked = r[y.key]), p;
              }
            }), E(ie, {
              get when() {
                return y.inputType === "select";
              },
              get children() {
                var p = Tt();
                return p.$$keydown = (w) => f(w, !1), p.addEventListener("change", (w) => l(y.key, w.currentTarget.value)), m(p, E(ye, {
                  get each() {
                    return y.options ?? [];
                  },
                  children: (w) => (() => {
                    var A = Ze();
                    return A.value = w, m(A, w), A;
                  })()
                })), G(() => p.value = r[y.key]), p;
              }
            }), E(ie, {
              get when() {
                return y.inputType === "select-multiple";
              },
              get children() {
                var p = It();
                return p.$$keydown = (w) => f(w, !1), p.addEventListener("change", (w) => l(y.key, Array.from(w.currentTarget.selectedOptions).map((A) => A.value))), m(p, E(ye, {
                  get each() {
                    return y.options ?? [];
                  },
                  children: (w) => (() => {
                    var A = Ze();
                    return A.value = w, m(A, w), G(() => A.selected = r[y.key].includes(w)), A;
                  })()
                })), p;
              }
            })];
          }
        }), null), a;
      })()
    }), c), S.$$click = s, be(g, "click", e.onCancel, !0), G((y) => {
      var a = u().length > 0, x = u().length > 0 ? `Required: ${u().join(", ")}` : "";
      return a !== y.e && (S.disabled = y.e = a), x !== y.t && he(S, "title", y.t = x), y;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
function ll(e) {
  function t(l) {
    e.overlay.resolve(l), e.onDone();
  }
  function r(l) {
    const u = Number.parseInt(l.key, 10);
    !Number.isNaN(u) && u >= 1 && u <= e.overlay.choices.length && (l.preventDefault(), t(e.overlay.choices[u - 1]));
  }
  return (() => {
    var l = Yr(), u = l.firstChild, s = u.nextSibling, f = s.firstChild;
    return l.$$keydown = r, m(l, E(K, {
      get when() {
        return e.overlay.title;
      },
      get children() {
        var o = Lt();
        return m(o, () => e.overlay.title), o;
      }
    }), u), m(u, () => e.overlay.message), m(s, E(ye, {
      get each() {
        return e.overlay.choices;
      },
      children: (o, c) => (() => {
        var S = Zr(), g = S.firstChild;
        return S.$$click = () => t(o), m(S, o, g), m(S, E(K, {
          get when() {
            return e.overlay.choices.length > 1;
          },
          get children() {
            var y = Fr();
            return m(y, () => c() + 1), y;
          }
        }), null), G(() => wt(S, c() === 0 ? "modal-btn modal-btn--primary" : "modal-btn")), S;
      })()
    }), f), be(f, "click", e.onCancel, !0), l;
  })();
}
He(["click", "keydown", "input"]);
var nl = /* @__PURE__ */ M("<div><div>[<!>] visible=<!> mode=</div><div>theme=<!> navDepth=</div><div>palettePin=<!> overlay=");
const ol = `
:host {
  --rove-font-family: system-ui, sans-serif;
  --rove-border-radius: 6px;
  --rove-z-index: 999999;
  /* Light theme defaults — overridden by data-theme attribute */
  --rove-bg: #ffffff;
  --rove-surface: #f5f5f5;
  --rove-border: #ddd;
  --rove-text: #1a1a1a;
  --rove-text-dim: #666;
  --rove-accent: #1565c0;
  --rove-hover: #f0f0f0;
  --rove-selected: #e3f2fd;
  --rove-input-bg: #fafafa;
  --rove-shadow: 0 8px 32px rgba(0,0,0,0.15);
}

:host([data-theme="dark"]) {
  --rove-bg: #1e1e1e;
  --rove-surface: #2d2d2d;
  --rove-border: #444;
  --rove-text: #e0e0e0;
  --rove-text-dim: #999;
  --rove-accent: #4fc3f7;
  --rove-hover: #3a3a3a;
  --rove-selected: #0d47a1;
  --rove-input-bg: #252525;
  --rove-shadow: 0 8px 32px rgba(0,0,0,0.6);
}

:host([data-theme="light"]) {
  --rove-bg: #ffffff;
  --rove-surface: #f5f5f5;
  --rove-border: #ddd;
  --rove-text: #1a1a1a;
  --rove-text-dim: #666;
  --rove-accent: #1565c0;
  --rove-hover: #f0f0f0;
  --rove-selected: #e3f2fd;
  --rove-input-bg: #fafafa;
  --rove-shadow: 0 8px 32px rgba(0,0,0,0.15);
}

*, *::before, *::after { box-sizing: border-box; }

.rove-root {
  font-family: var(--rove-font-family);
  font-size: 14px;
  color: var(--rove-text);
}

/* DirView focus ring */
.dirview-container:focus {
  outline: 2px solid var(--rove-accent);
  outline-offset: -2px;
}

/* DirView inline text/textarea input */
.dirview-inline {
  flex: 1; display: flex; flex-direction: column; padding: 12px; gap: 8px; overflow: hidden;
}
.dirview-inline-label {
  font-size: 11px; font-weight: 600; color: var(--rove-text-dim);
  text-transform: uppercase; letter-spacing: 0.06em;
}
.dirview-inline-field {
  width: 100%; padding: 8px 10px; box-sizing: border-box;
  border: 1px solid var(--rove-border); border-radius: calc(var(--rove-border-radius) - 2px);
  background: var(--rove-input-bg); color: var(--rove-text);
  font-size: 14px; font-family: var(--rove-font-family); outline: none; resize: vertical;
}
.dirview-inline-field:focus { border-color: var(--rove-accent); }
.dirview-inline-hint { font-size: 11px; color: var(--rove-text-dim); }
.dirview-multiselect-footer {
  padding: 4px 12px; font-size: 11px; color: var(--rove-text-dim);
  border-top: 1px solid var(--rove-border); text-align: center;
}

/* Modal sheet */
.modal-input { display: flex; flex-direction: column; gap: 6px; }
.modal-label { font-size: 12px; font-weight: 600; color: var(--rove-text-dim); }
.modal-input-field {
  width: 100%; padding: 8px 10px; box-sizing: border-box;
  border: 1px solid var(--rove-border); border-radius: calc(var(--rove-border-radius) - 2px);
  background: var(--rove-input-bg); color: var(--rove-text);
  font-size: 14px; font-family: var(--rove-font-family); outline: none;
}
.modal-input-field:focus { border-color: var(--rove-accent); }
.modal-textarea { min-height: 80px; resize: vertical; }
.modal-input-checkbox { width: 16px; height: 16px; cursor: pointer; accent-color: var(--rove-accent); }
.modal-actions { display: flex; gap: 8px; margin-top: 16px; justify-content: flex-end; }
.modal-btn {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 14px; border: 1px solid var(--rove-border);
  border-radius: calc(var(--rove-border-radius) - 2px);
  background: var(--rove-surface); color: var(--rove-text);
  font-size: 13px; font-family: var(--rove-font-family); cursor: pointer;
}
.modal-btn--primary { background: var(--rove-accent); color: #fff; border-color: var(--rove-accent); }
.modal-btn kbd {
  font-size: 10px; opacity: 0.7; background: rgba(0,0,0,0.15);
  padding: 1px 4px; border-radius: 3px; font-family: monospace;
}
.modal-title { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.modal-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 8px; }
.modal-message { margin: 0 0 4px; white-space: pre-wrap; line-height: 1.4; }
.modal-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.modal-loading, .modal-error {
  display: flex; flex-direction: column; align-items: center;
  gap: 12px; padding: 8px 0; color: var(--rove-text);
}
`;
function sl(e) {
  const t = document.createElement("div");
  t.setAttribute("id", `rove-host-${e.keyPrefix}`), document.body.appendChild(t);
  const r = t.attachShadow({
    mode: "open"
  }), l = document.createElement("style");
  l.textContent = ol, r.appendChild(l);
  const u = document.createElement("div");
  u.className = "rove-root", r.appendChild(u), t.tabIndex = -1, e.registry.setShadowHost(t);
  const s = window.matchMedia("(prefers-color-scheme: dark)"), f = e.state.meta.theme;
  t.setAttribute("data-theme", f === "system" ? s.matches ? "dark" : "light" : f);
  const o = Rt(() => E(il, Ht(e, {
    shadowHost: t
  })), u);
  return {
    host: t,
    dispose: o
  };
}
function il(e) {
  const t = window.matchMedia("(prefers-color-scheme: dark)");
  function r() {
    const o = e.state.meta.theme;
    o === "system" ? e.shadowHost.setAttribute("data-theme", t.matches ? "dark" : "light") : e.shadowHost.setAttribute("data-theme", o);
  }
  ae(r);
  const l = () => {
    e.state.meta.theme === "system" && r();
  };
  t.addEventListener("change", l), it(() => t.removeEventListener("change", l));
  function u(o) {
    const c = e.state.palette.overlay;
    (c == null ? void 0 : c.type) === "input" && (Ce(e.keyPrefix, "input", c.nodePath.join("."), o), c.item.onChange && c.item.onChange(o), e.set("palette", "overlay", null));
  }
  function s() {
    const o = e.state.palette.overlay;
    ((o == null ? void 0 : o.type) === "form" || (o == null ? void 0 : o.type) === "choice") && o.resolve(null), e.set("palette", "overlay", null);
  }
  function f() {
    e.set("palette", "overlay", null);
  }
  return [E(vr, {
    get state() {
      return e.state;
    },
    get set() {
      return e.set;
    },
    get keyPrefix() {
      return e.keyPrefix;
    },
    get getIndex() {
      return e.getIndex;
    },
    get setIndex() {
      return e.setIndex;
    }
  }), E(Vr, {
    get state() {
      return e.state;
    },
    get set() {
      return e.set;
    },
    get keyPrefix() {
      return e.keyPrefix;
    },
    get rootTree() {
      return e.rootTree;
    }
  }), E(K, {
    get when() {
      return e.state.palette.overlay !== null;
    },
    get children() {
      return E(Jr, {
        get overlay() {
          return e.state.palette.overlay;
        },
        get keyPrefix() {
          return e.keyPrefix;
        },
        onAccept: u,
        onCancel: s,
        onClose: f
      });
    }
  }), E(K, {
    get when() {
      return Ve();
    },
    get children() {
      var o = nl(), c = o.firstChild, S = c.firstChild, g = S.nextSibling, y = g.nextSibling, a = y.nextSibling;
      a.nextSibling;
      var x = c.nextSibling, p = x.firstChild, w = p.nextSibling;
      w.nextSibling;
      var A = x.nextSibling, C = A.firstChild, U = C.nextSibling;
      return U.nextSibling, o.style.setProperty("position", "fixed"), o.style.setProperty("bottom", "4px"), o.style.setProperty("background", "#000"), o.style.setProperty("color", "#0f0"), o.style.setProperty("font-size", "10px"), o.style.setProperty("font-family", "monospace"), o.style.setProperty("padding", "3px 8px"), o.style.setProperty("z-index", "99999999"), o.style.setProperty("pointer-events", "none"), o.style.setProperty("border-radius", "3px"), o.style.setProperty("border", "1px solid #0f0"), o.style.setProperty("line-height", "1.8"), o.style.setProperty("opacity", "0.95"), m(c, () => e.keyPrefix, g), m(c, () => String(e.state.visible), a), m(c, () => e.state.mode, null), m(x, () => e.state.meta.theme, w), m(x, () => e.state.nav.history.length - 1, null), m(A, () => e.state.meta.palettePin, U), m(A, () => {
        var $;
        return String((($ = e.state.palette.overlay) == null ? void 0 : $.type) ?? "null");
      }, null), G(($) => {
        var P = e.keyPrefix.length <= 4 ? "4px" : "auto", j = e.keyPrefix.length <= 4 ? "auto" : "4px";
        return P !== $.e && (($.e = P) != null ? o.style.setProperty("left", P) : o.style.removeProperty("left")), j !== $.t && (($.t = j) != null ? o.style.setProperty("right", j) : o.style.removeProperty("right")), $;
      }, {
        e: void 0,
        t: void 0
      }), o;
    }
  })];
}
function al(e, t) {
  if (!["directory", "action", "input", "select"].includes(t.type))
    throw new Error(`Rove: Invalid node type '${t.type}' on node '${e}'.`);
  if (t.type === "select" && !t.options && !t.load)
    throw new Error(`Rove: SelectItem '${e}' requires either 'options' or 'load'.`);
  if (t.type === "input") {
    if ((t.inputType === "select" || t.inputType === "select-multiple") && (!t.options || t.options.length === 0))
      throw new Error(
        `Rove: InputItem '${e}' with inputType '${t.inputType}' requires a non-empty 'options' array.`
      );
    if (t.defaultValue !== void 0) {
      if (t.inputType === "checkbox" && typeof t.defaultValue != "boolean")
        throw new Error(
          `Rove: InputItem '${e}' defaultValue type does not match inputType '${t.inputType}'.`
        );
      if (t.inputType === "select-multiple" && !Array.isArray(t.defaultValue))
        throw new Error(
          `Rove: InputItem '${e}' defaultValue type does not match inputType '${t.inputType}'.`
        );
      if ((t.inputType === "text" || t.inputType === "textarea" || t.inputType === "select") && typeof t.defaultValue != "string")
        throw new Error(
          `Rove: InputItem '${e}' defaultValue type does not match inputType '${t.inputType}'.`
        );
    }
  }
  if (t.type === "directory") {
    if (!t.children && !t.load)
      throw new Error(`Rove: DirectoryNodeItem '${e}' requires either 'children' or 'load'.`);
    t.children && At(t.children);
  }
}
function At(e) {
  if ("meta" in e)
    throw new Error("Rove: 'meta' is a reserved node key.");
  for (const [t, r] of Object.entries(e))
    al(t, r);
}
function cl(e) {
  if (!e.keyPrefix)
    throw new Error("Rove: 'keyPrefix' is required.");
  At(e.tree);
  const t = Nt(e), [r, l] = Vt(t), u = new Ut(), s = lr(e.keyPrefix, l, u), f = { ...e.tree, meta: s };
  let o = tr(f);
  function c() {
    return o;
  }
  function S(P) {
    o = P;
  }
  l("nav", {
    history: [{ key: "", label: "Root", node: f }],
    page: 1,
    totalPages: Math.max(1, Math.ceil(Object.keys(f).length / 9))
  });
  const { host: g, dispose: y } = sl({
    state: r,
    set: l,
    registry: u,
    keyPrefix: e.keyPrefix,
    onDestroy: $,
    getIndex: c,
    setIndex: S,
    rootTree: f
  });
  u.registerGlobal(t.globalShortcut, "global-toggle", (P) => {
    var j, X;
    P.preventDefault(), r.mode === "palette" ? l("visible", !r.visible) : r.visible ? document.activeElement !== g && ((j = g.shadowRoot) == null ? void 0 : j.activeElement) == null ? (((X = g.shadowRoot) == null ? void 0 : X.querySelector(
      'input:not([type="hidden"]), textarea, [tabindex="0"]'
    )) ?? g).focus() : l("visible", !1) : (l("visible", !0), requestAnimationFrame(() => {
      var R;
      ((R = g.shadowRoot) == null ? void 0 : R.activeElement) == null && g.focus();
    }));
  });
  const a = (P) => {
    r.mode !== "palette" || !r.visible || P.composedPath().includes(g) || l("visible", !1);
  };
  document.addEventListener("focusin", a, !0), document.addEventListener("mousedown", a, !0), u.registerScoped(t.modeSwapShortcut, "mode-swap", (P) => {
    P.preventDefault();
    const j = r.mode === "palette" ? "dir" : "palette";
    l("mode", j);
  });
  function x() {
    l("visible", !0), requestAnimationFrame(() => {
      var P;
      ((P = g.shadowRoot) == null ? void 0 : P.activeElement) == null && g.focus();
    });
  }
  function p() {
    console.log(`[Rove:${e.keyPrefix}] hide() called — setting visible=false`), l("visible", !1);
  }
  function w() {
    r.visible ? p() : x();
  }
  function A() {
    const P = r.palette.overlay;
    ((P == null ? void 0 : P.type) === "form" || (P == null ? void 0 : P.type) === "choice") && P.resolve(null);
  }
  function C(P, j) {
    var X;
    for (const R of P)
      if ((R.inputType === "select" || R.inputType === "select-multiple") && !((X = R.options) != null && X.length))
        return Promise.reject(new Error(`Rove: prompt field '${R.key}' requires non-empty 'options'.`));
    return A(), new Promise((R) => {
      l("palette", "overlay", { type: "form", title: j == null ? void 0 : j.title, fields: P, resolve: R });
    });
  }
  function U(P, j = ["OK"], X) {
    return A(), new Promise((R) => {
      l("palette", "overlay", { type: "choice", title: X == null ? void 0 : X.title, message: P, choices: j, resolve: R });
    });
  }
  function $() {
    A(), u.destroy(), document.removeEventListener("focusin", a, !0), document.removeEventListener("mousedown", a, !0), y(), g.remove(), qt(e.keyPrefix);
  }
  return window[`__rove_state_${e.keyPrefix}`] = r, window[`__rove_set_${e.keyPrefix}`] = l, window[`__rove_host_${e.keyPrefix}`] = g, { show: x, hide: p, toggle: w, destroy: $, prompt: C, confirm: U };
}
typeof window < "u" && typeof __USERSCRIPT_BUILD__ < "u" && __USERSCRIPT_BUILD__ && (window.__ROVE__ = { init: cl });
export {
  cl as init
};
