var Rt = Object.defineProperty;
var Ht = (e, t, r) => t in e ? Rt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Ue = (e, t, r) => Ht(e, typeof t != "symbol" ? t + "" : t, r);
import { createStore as $t } from "solid-js/store";
import { delegateEvents as qe, template as D, addEventListener as be, insert as x, createComponent as C, effect as W, className as kt, setAttribute as he, memo as pt, use as He, render as qt, mergeProps as Nt } from "solid-js/web";
import { createSignal as xe, Show as K, For as pe, createEffect as ce, createMemo as Re, onMount as _t, untrack as jt, onCleanup as Ye, Switch as st, Match as se } from "solid-js";
function ye(e, t, r) {
  try {
    const n = localStorage.getItem(`${e}.${t}.${r}`);
    return n !== null ? JSON.parse(n) : null;
  } catch {
    return null;
  }
}
function Ee(e, t, r, n) {
  try {
    localStorage.setItem(`${e}.${t}.${r}`, JSON.stringify(n));
  } catch {
  }
}
function Vt(e) {
  try {
    const t = [];
    for (let r = 0; r < localStorage.length; r++) {
      const n = localStorage.key(r);
      n && n.startsWith(`${e}.`) && t.push(n);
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
function Bt(e) {
  const { keyPrefix: t, defaults: r = {} } = e, n = {
    mode: r.mode ?? De.mode,
    palettePin: r.palettePin ?? De.palettePin,
    globalShortcut: r.globalShortcut ?? De.globalShortcut,
    modeSwapShortcut: r.modeSwapShortcut ?? De.modeSwapShortcut,
    rememberLastMode: r.rememberLastMode ?? De.rememberLastMode,
    theme: r.theme ?? De.theme
  }, d = ye(t, "meta", "mode");
  (d === "palette" || d === "dir") && (n.mode = d);
  const o = ye(t, "meta", "palettePin");
  (o === "top" || o === "middle" || o === "bottom") && (n.palettePin = o);
  const h = ye(t, "meta", "globalShortcut");
  h && (n.globalShortcut = h);
  const l = ye(t, "meta", "modeSwapShortcut");
  l && (n.modeSwapShortcut = l);
  const u = ye(t, "meta", "rememberLastMode");
  typeof u == "boolean" && (n.rememberLastMode = u);
  const E = ye(t, "meta", "theme");
  return (E === "light" || E === "dark" || E === "system") && (n.theme = E), n;
}
function Ot() {
  return {
    x: Math.round(window.innerWidth * 0.375),
    y: Math.round(window.innerHeight * 0.375),
    width: Math.round(window.innerWidth * 0.25),
    height: Math.round(window.innerHeight * 0.25)
  };
}
function Kt(e) {
  return {
    visible: !1,
    mode: e.mode,
    window: Ot(),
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
function Ut(e) {
  return $t(Kt(e));
}
function Gt(e, t) {
  e("meta", (r) => ({ ...r, ...t }));
}
const Wt = {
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
  const r = t.split("+"), n = r[r.length - 1], d = r.includes("Ctrl"), o = r.includes("Shift"), h = r.includes("Alt"), l = r.includes("Meta");
  if (e.ctrlKey !== d || e.shiftKey !== o || e.altKey !== h || e.metaKey !== l)
    return !1;
  if (n.length === 1 && /[a-z0-9]/i.test(n))
    return e.key.toLowerCase() === n.toLowerCase();
  const u = Wt[n];
  return u ? e.code === u : e.key === n;
}
class Xt {
  constructor() {
    Ue(this, "entries", /* @__PURE__ */ new Map());
    Ue(this, "shadowHost", null);
    Ue(this, "globalHandler");
    Ue(this, "scopedHandler");
    this.globalHandler = (t) => {
      for (const r of this.entries.values())
        r.scope === "global" && ft(t, r.shortcut) && r.handler(t);
    }, this.scopedHandler = (t) => {
      var d;
      if (!(!this.shadowHost || !(document.activeElement === this.shadowHost || ((d = this.shadowHost.shadowRoot) == null ? void 0 : d.activeElement) != null)))
        for (const o of this.entries.values())
          o.scope === "scoped" && ft(t, o.shortcut) && o.handler(t);
    }, document.addEventListener("keydown", this.globalHandler, { capture: !0 }), document.addEventListener("keydown", this.scopedHandler, { capture: !0 });
  }
  setShadowHost(t) {
    this.shadowHost = t;
  }
  registerGlobal(t, r, n) {
    this.entries.set(r, { shortcut: t, handler: n, scope: "global" });
  }
  registerScoped(t, r, n) {
    this.entries.set(r, { shortcut: t, handler: n, scope: "scoped" });
  }
  updateShortcut(t, r) {
    const n = this.entries.get(t);
    n && (n.shortcut = r);
  }
  unregister(t) {
    this.entries.delete(t);
  }
  destroy() {
    document.removeEventListener("keydown", this.globalHandler, { capture: !0 }), document.removeEventListener("keydown", this.scopedHandler, { capture: !0 }), this.entries.clear();
  }
}
const St = (e, t) => e > t ? 1 : e < t ? -1 : 0, it = 1 / 0, lt = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ht = "eexxaacctt", Yt = new RegExp("\\p{P}", "gu"), Ft = "A-Z", Zt = "a-z", Jt = ["en", { numeric: !0, sensitivity: "base" }], ze = (e, t, r) => e.replace(Ft, t).replace(Zt, r), vt = {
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
  interIns: it,
  // allowance between chars in terms
  intraChars: "[a-z\\d']",
  // internally case-insensitive
  intraIns: null,
  intraContr: "'[a-z]{1,2}\\b",
  // multi-insert or single-error mode
  intraMode: 0,
  // single-error bounds for errors within terms, default requires exact first char
  intraSlice: [1, it],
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
  sort: (e, t, r, n = St) => {
    let {
      idx: d,
      chars: o,
      terms: h,
      interLft2: l,
      interLft1: u,
      //	interRgt2,
      //	interRgt1,
      start: E,
      intraIns: m,
      interIns: p,
      cases: s
    } = e;
    return d.map((b, f) => f).sort((b, f) => (
      // most contig chars matched
      o[f] - o[b] || // least char intra-fuzz (most contiguous)
      m[b] - m[f] || // most prefix bounds, boosted by full term matches
      h[f] + l[f] + 0.5 * u[f] - (h[b] + l[b] + 0.5 * u[b]) || // highest density of match (least span)
      //	span[ia] - span[ib] ||
      // highest density of match (least term inter-fuzz)
      p[b] - p[f] || // earliest start of match
      E[b] - E[f] || // case match
      s[f] - s[b] || // alphabetic
      n(t[d[b]], t[d[f]])
    ));
  }
}, ot = (e, t) => t == 0 ? "" : t == 1 ? e + "??" : t == it ? e + "*?" : e + `{0,${t}}?`, gt = "(?:\\b|_)";
function Je(e) {
  e = Object.assign({}, vt, e);
  let {
    unicode: t,
    interLft: r,
    interRgt: n,
    intraMode: d,
    intraSlice: o,
    intraIns: h,
    intraSub: l,
    intraTrn: u,
    intraDel: E,
    intraContr: m,
    intraSplit: p,
    interSplit: s,
    intraBound: b,
    interBound: f,
    intraChars: $,
    toUpper: L,
    toLower: T,
    compare: B
  } = e;
  h ?? (h = d), l ?? (l = d), u ?? (u = d), E ?? (E = d), B ?? (B = typeof Intl > "u" ? St : new Intl.Collator(...Jt).compare);
  let S = e.letters ?? e.alpha;
  if (S != null) {
    let M = L(S), N = T(S);
    s = ze(s, M, N), p = ze(p, M, N), f = ze(f, M, N), b = ze(b, M, N), $ = ze($, M, N), m = ze(m, M, N);
  }
  let w = t ? "u" : "";
  const j = '".+?"', Y = new RegExp(j, "gi" + w), q = new RegExp(`(?:\\s+|^)-(?:${$}+|${j})`, "gi" + w);
  let { intraRules: J } = e;
  J == null && (J = (M) => {
    let N = vt.intraSlice, O = 0, G = 0, z = 0, H = 0;
    if (/[^\d]/.test(M)) {
      let V = M.length;
      V <= 4 ? V >= 3 && (z = Math.min(u, 1), V == 4 && (O = Math.min(h, 1))) : (N = o, O = h, G = l, z = u, H = E);
    }
    return {
      intraSlice: N,
      intraIns: O,
      intraSub: G,
      intraTrn: z,
      intraDel: H
    };
  });
  let ue = !!p, de = new RegExp(p, "g" + w), Ne = new RegExp(s, "g" + w), We = new RegExp("^" + s + "|" + s + "$", "g" + w), Qe = new RegExp(m, "gi" + w);
  const ve = (M, N = !1) => {
    let O = [];
    M = M.replace(Y, (z) => (O.push(z), ht)), M = M.replace(We, ""), N || (M = T(M)), ue && (M = M.replace(de, (z) => z[0] + " " + z[1]));
    let G = 0;
    return M.split(Ne).filter((z) => z != "").map((z) => z === ht ? O[G++] : z);
  }, Ce = /[^\d]+|\d+/g, Te = (M, N = 0, O = !1) => {
    let G = ve(M);
    if (G.length == 0)
      return [];
    let z = Array(G.length).fill("");
    G = G.map((g, a) => g.replace(Qe, (v) => (z[a] = v, "")));
    let H;
    if (d == 1)
      H = G.map((g, a) => {
        if (g[0] === '"')
          return lt(g.slice(1, -1));
        let v = "";
        for (let k of g.matchAll(Ce)) {
          let y = k[0], {
            intraSlice: P,
            intraIns: _,
            intraSub: A,
            intraTrn: I,
            intraDel: R
          } = J(y);
          if (_ + A + I + R == 0)
            v += y + z[a];
          else {
            let [Q, U] = P, te = y.slice(0, Q), ae = y.slice(U), re = y.slice(Q, U);
            _ == 1 && te.length == 1 && te != re[0] && (te += "(?!" + te + ")");
            let Pe = re.length, ge = [y];
            if (A)
              for (let X = 0; X < Pe; X++)
                ge.push(te + re.slice(0, X) + $ + re.slice(X + 1) + ae);
            if (I)
              for (let X = 0; X < Pe - 1; X++)
                re[X] != re[X + 1] && ge.push(te + re.slice(0, X) + re[X + 1] + re[X] + re.slice(X + 2) + ae);
            if (R)
              for (let X = 0; X < Pe; X++)
                ge.push(te + re.slice(0, X + 1) + "?" + re.slice(X + 1) + ae);
            if (_) {
              let X = ot($, 1);
              for (let we = 0; we < Pe; we++)
                ge.push(te + re.slice(0, we) + X + re.slice(we) + ae);
            }
            v += "(?:" + ge.join("|") + ")" + z[a];
          }
        }
        return v;
      });
    else {
      let g = ot($, h);
      N == 2 && h > 0 && (g = ")(" + g + ")("), H = G.map((a, v) => a[0] === '"' ? lt(a.slice(1, -1)) : a.split("").map((k, y, P) => (h == 1 && y == 0 && P.length > 1 && k != P[y + 1] && (k += "(?!" + k + ")"), k)).join(g) + z[v]);
    }
    let V = r == 2 ? gt : "", i = n == 2 ? gt : "", c = i + ot(e.interChars, e.interIns) + V;
    return N > 0 ? O ? H = V + "(" + H.join(")" + i + "|" + V + "(") + ")" + i : (H = "(" + H.join(")(" + c + ")(") + ")", H = "(.??" + V + ")" + H + "(" + i + ".*)") : (H = H.join(c), H = V + H + i), [new RegExp(H, "i" + w), G, z];
  }, Ie = (M, N, O) => {
    let [G] = Te(N);
    if (G == null)
      return null;
    let z = [];
    if (O != null)
      for (let H = 0; H < O.length; H++) {
        let V = O[H];
        G.test(M[V]) && z.push(V);
      }
    else
      for (let H = 0; H < M.length; H++)
        G.test(M[H]) && z.push(H);
    return z;
  };
  let je = !!b, Ve = new RegExp(f, w), Le = new RegExp(b, w);
  const Be = (M, N, O) => {
    let [G, z, H] = Te(O, 1), V = ve(O, !0), [i] = Te(O, 2), c = z.length, g = Array(c), a = Array(c);
    for (let A = 0; A < c; A++) {
      let I = z[A], R = V[A], Q = I[0] == '"' ? I.slice(1, -1) : I + H[A], U = R[0] == '"' ? R.slice(1, -1) : R + H[A];
      g[A] = Q, a[A] = U;
    }
    let v = M.length, k = Array(v).fill(0), y = {
      // idx in haystack
      idx: Array(v),
      // start of match
      start: k.slice(),
      // length of match
      //	span: field.slice(),
      // contiguous chars matched
      chars: k.slice(),
      // case matched in term (via term.includes(match))
      cases: k.slice(),
      // contiguous (no fuzz) and bounded terms (intra=0, lft2/1, rgt2/1)
      // excludes terms that are contiguous but have < 2 bounds (substrings)
      terms: k.slice(),
      // cumulative length of unmatched chars (fuzz) within span
      interIns: k.slice(),
      // between terms
      intraIns: k.slice(),
      // within terms
      // interLft/interRgt counters
      interLft2: k.slice(),
      interRgt2: k.slice(),
      interLft1: k.slice(),
      interRgt1: k.slice(),
      ranges: Array(v)
    }, P = r == 1 || n == 1, _ = 0;
    for (let A = 0; A < M.length; A++) {
      let I = N[M[A]], R = I.match(G), Q = R.index + R[1].length, U = Q, te = !1, ae = 0, re = 0, Pe = 0, ge = 0, X = 0, we = 0, at = 0, ct = 0, ut = 0, $e = [];
      for (let F = 0, ee = 2; F < c; F++, ee += 2) {
        let me = T(R[ee]), le = g[F], rt = a[F], oe = le.length, ie = me.length, ne = me == le;
        if (R[ee] == rt && at++, !ne && R[ee + 1].length >= oe) {
          let Z = T(R[ee + 1]).indexOf(le);
          Z > -1 && ($e.push(U, ie, Z, oe), U += Oe(R, ee, Z, oe), me = le, ie = oe, ne = !0, F == 0 && (Q = U));
        }
        if (P || ne) {
          let Z = U - 1, fe = U + ie, ke = !1, Ke = !1;
          if (Z == -1 || Ve.test(I[Z]))
            ne && ae++, ke = !0;
          else {
            if (r == 2) {
              te = !0;
              break;
            }
            if (je && Le.test(I[Z] + I[Z + 1]))
              ne && re++, ke = !0;
            else if (r == 1) {
              let Xe = R[ee + 1], Ae = U + ie;
              if (Xe.length >= oe) {
                let _e = 0, Me = !1, zt = new RegExp(le, "ig" + w), dt;
                for (; dt = zt.exec(Xe); ) {
                  _e = dt.index;
                  let yt = Ae + _e, nt = yt - 1;
                  if (nt == -1 || Ve.test(I[nt])) {
                    ae++, Me = !0;
                    break;
                  } else if (Le.test(I[nt] + I[yt])) {
                    re++, Me = !0;
                    break;
                  }
                }
                Me && (ke = !0, $e.push(U, ie, _e, oe), U += Oe(R, ee, _e, oe), me = le, ie = oe, ne = !0, F == 0 && (Q = U));
              }
              if (!ke) {
                te = !0;
                break;
              }
            }
          }
          if (fe == I.length || Ve.test(I[fe]))
            ne && Pe++, Ke = !0;
          else {
            if (n == 2) {
              te = !0;
              break;
            }
            if (je && Le.test(I[fe - 1] + I[fe]))
              ne && ge++, Ke = !0;
            else if (n == 1) {
              te = !0;
              break;
            }
          }
          ne && (X += oe, ke && Ke && we++);
        }
        if (ie > oe && (ut += ie - oe), F > 0 && (ct += R[ee - 1].length), !e.intraFilt(le, me, U)) {
          te = !0;
          break;
        }
        F < c - 1 && (U += ie + R[ee + 1].length);
      }
      if (!te) {
        y.idx[_] = M[A], y.interLft2[_] = ae, y.interLft1[_] = re, y.interRgt2[_] = Pe, y.interRgt1[_] = ge, y.chars[_] = X, y.terms[_] = we, y.cases[_] = at, y.interIns[_] = ct, y.intraIns[_] = ut, y.start[_] = Q;
        let F = I.match(i), ee = F.index + F[1].length, me = $e.length, le = me > 0 ? 0 : 1 / 0, rt = me - 4;
        for (let Z = 2; Z < F.length; ) {
          let fe = F[Z].length;
          if (le <= rt && $e[le] == ee) {
            let ke = $e[le + 1], Ke = $e[le + 2], Xe = $e[le + 3], Ae = Z, _e = "";
            for (let Me = 0; Me < ke; Ae++)
              _e += F[Ae], Me += F[Ae].length;
            F.splice(Z, Ae - Z, _e), ee += Oe(F, Z, Ke, Xe), le += 4;
          } else
            ee += fe, Z++;
        }
        ee = F.index + F[1].length;
        let oe = y.ranges[_] = [], ie = ee, ne = ee;
        for (let Z = 2; Z < F.length; Z++) {
          let fe = F[Z].length;
          ee += fe, Z % 2 == 0 ? ne = ee : fe > 0 && (oe.push(ie, ne), ie = ne = ee);
        }
        ne > ie && oe.push(ie, ne), _++;
      }
    }
    if (_ < M.length)
      for (let A in y)
        y[A] = y[A].slice(0, _);
    return y;
  }, Oe = (M, N, O, G) => {
    let z = M[N] + M[N + 1].slice(0, O);
    return M[N - 1] += z, M[N] = M[N + 1].slice(O, O + G), M[N + 1] = M[N + 1].slice(O + G), z.length;
  }, et = 5, tt = (M, N, O, G = 1e3, z) => {
    O = O ? O === !0 ? et : O : 0;
    let H = null, V = null, i = [];
    N = N.replace(q, (y) => {
      let P = y.trim().slice(1);
      return P = P[0] === '"' ? lt(P.slice(1, -1)) : P.replace(Yt, ""), P != "" && i.push(P), "";
    });
    let c = ve(N), g;
    if (i.length > 0) {
      if (g = new RegExp(i.join("|"), "i" + w), c.length == 0) {
        let y = [];
        for (let P = 0; P < M.length; P++)
          g.test(M[P]) || y.push(P);
        return [y, null, null];
      }
    } else if (c.length == 0)
      return [null, null, null];
    if (O > 0) {
      let y = ve(N);
      if (y.length > 1) {
        let P = y.slice().sort((A, I) => I.length - A.length);
        for (let A = 0; A < P.length; A++) {
          if ((z == null ? void 0 : z.length) == 0)
            return [[], null, null];
          z = Ie(M, P[A], z);
        }
        if (y.length > O)
          return [z, null, null];
        H = Et(y).map((A) => A.join(" ")), V = [];
        let _ = /* @__PURE__ */ new Set();
        for (let A = 0; A < H.length; A++)
          if (_.size < z.length) {
            let I = z.filter((Q) => !_.has(Q)), R = Ie(M, H[A], I);
            for (let Q = 0; Q < R.length; Q++)
              _.add(R[Q]);
            V.push(R);
          } else
            V.push([]);
      }
    }
    H == null && (H = [N], V = [(z == null ? void 0 : z.length) > 0 ? z : Ie(M, N)]);
    let a = null, v = null;
    if (i.length > 0 && (V = V.map((y) => y.filter((P) => !g.test(M[P])))), V.reduce((y, P) => y + P.length, 0) <= G) {
      a = {}, v = [];
      for (let y = 0; y < V.length; y++) {
        let P = V[y];
        if (P == null || P.length == 0)
          continue;
        let _ = H[y], A = Be(P, M, _), I = e.sort(A, M, _, B);
        if (y > 0)
          for (let R = 0; R < I.length; R++)
            I[R] += v.length;
        for (let R in A)
          a[R] = (a[R] ?? []).concat(A[R]);
        v = v.concat(I);
      }
    }
    return [
      [].concat(...V),
      a,
      v
    ];
  };
  return {
    search: (...M) => tt(...M),
    split: ve,
    filter: Ie,
    info: Be,
    sort: e.sort
  };
}
const Qt = (() => {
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
  for (let o in e)
    e[o].split("").forEach((h) => {
      r += h, t[h] = o;
    });
  let n = new RegExp(`[${r}]`, "g"), d = (o) => t[o];
  return (o) => {
    if (typeof o == "string")
      return o.replace(n, d);
    let h = Array(o.length);
    for (let l = 0; l < o.length; l++)
      h[l] = o[l].replace(n, d);
    return h;
  };
})();
function Et(e) {
  e = e.slice();
  let t = e.length, r = [e.slice()], n = new Array(t).fill(0), d = 1, o, h;
  for (; d < t; )
    n[d] < d ? (o = d % 2 && n[d], h = e[d], e[d] = e[o], e[o] = h, ++n[d], d = 1, r.push(e.slice())) : (n[d] = 0, ++d);
  return r;
}
const er = (e, t) => t ? `<mark>${e}</mark>` : e, tr = (e, t) => e + t;
function rr(e, t, r = er, n = "", d = tr) {
  n = d(n, r(e.substring(0, t[0]), !1)) ?? n;
  for (let o = 0; o < t.length; o += 2) {
    let h = t[o], l = t[o + 1];
    n = d(n, r(e.substring(h, l), !0)) ?? n, o < t.length - 3 && (n = d(n, r(e.substring(t[o + 1], t[o + 2]), !1)) ?? n);
  }
  return n = d(n, r(e.substring(t[t.length - 1]), !1)) ?? n, n;
}
Je.latinize = Qt;
Je.permute = (e) => Et([...Array(e.length).keys()]).sort((r, n) => {
  for (let d = 0; d < r.length; d++)
    if (r[d] != n[d])
      return r[d] - n[d];
  return 0;
}).map((r) => r.map((n) => e[n]));
Je.highlight = rr;
const nr = new Je({ intraMode: 1 });
function Fe(e, t, r, n, d) {
  for (const [o, h] of Object.entries(e))
    if (h.type === "directory" && h.children && !h.load)
      Fe(
        h.children,
        [...t, o],
        [...r, h.label],
        n,
        d
      );
    else if (h.type === "directory" && h.load && h.children)
      Fe(
        h.children,
        [...t, o],
        [...r, h.label],
        n,
        d
      );
    else {
      const l = "label" in h ? h.label : o, u = r.length > 0 ? `${r.join(" > ")} > ${l}` : l;
      n.push(u), d.push({
        item: h,
        key: o,
        path: [...t, o],
        pathLabels: [...r],
        score: 0,
        ranges: []
      });
    }
}
function lr(e) {
  const t = [], r = [];
  return Fe(e, [], [], t, r), { haystack: t, items: r };
}
function or(e, t) {
  if (!t.trim()) return [];
  const [r, n, d] = nr.search(e.haystack, t);
  return !r || !n || !d ? [] : d.map((o) => {
    const h = r[o], l = e.items[h], u = n.ranges[o], E = [];
    for (let m = 0; m < u.length; m += 2)
      E.push([u[m], u[m + 1]]);
    return {
      ...l,
      score: n.idx[o],
      ranges: E
    };
  });
}
function mt(e, t, r, n) {
  const d = (l) => l.length > r.length && r.every((u, E) => l[E] === u), o = [], h = [];
  return e.items.forEach((l, u) => {
    d(l.path) || (h.push(l), o.push(e.haystack[u]));
  }), Fe(t, r, n, o, h), { haystack: o, items: h };
}
function ir(e, t, r) {
  function n(d, o, h, l) {
    return {
      type: "input",
      label: d,
      inputType: o,
      options: l == null ? void 0 : l.options,
      storageKey: `${e}.meta.${h}`,
      onChange: (u) => {
        Ee(e, "meta", h, u), l != null && l.onChange && l.onChange(u), Gt(t, { [h]: u });
      }
    };
  }
  return {
    type: "directory",
    label: "Settings",
    children: {
      theme: n("Theme", "select", "theme", {
        options: ["system", "light", "dark"]
      }),
      mode: n("Default Mode", "select", "mode", {
        options: ["palette", "dir"]
      }),
      "palette-pin": n("Palette Pin", "select", "palettePin", {
        options: ["top", "middle", "bottom"]
      }),
      "remember-mode": n("Remember Last Mode", "checkbox", "rememberLastMode"),
      "global-key": n("Global Shortcut", "text", "globalShortcut", {
        onChange: (d) => {
          r.updateShortcut("global-toggle", d);
        }
      }),
      "swap-key": n("Mode Swap Shortcut", "text", "modeSwapShortcut", {
        onChange: (d) => {
          r.updateShortcut("mode-swap", d);
        }
      })
    }
  };
}
const [Ge, vn] = xe(!1);
var sr = /* @__PURE__ */ D("<div class=result-path>"), ar = /* @__PURE__ */ D("<div role=option><span class=result-label>"), cr = /* @__PURE__ */ D("<mark class=result-highlight>"), ur = /* @__PURE__ */ D("<span>");
function dr(e, t) {
  const r = [];
  let n = 0;
  for (const [d, o] of t)
    d > n && r.push({
      text: e.slice(n, d),
      highlighted: !1
    }), r.push({
      text: e.slice(d, o),
      highlighted: !0
    }), n = o;
  return n < e.length && r.push({
    text: e.slice(n),
    highlighted: !1
  }), r;
}
function yr(e) {
  const t = () => e.result.item, r = () => "label" in t() ? t().label : "", n = () => e.result.pathLabels.length > 0 ? e.result.pathLabels.join(" › ") : null, d = () => e.result.ranges.length > 0 ? dr(r(), e.result.ranges) : [{
    text: r(),
    highlighted: !1
  }];
  return (() => {
    var o = ar(), h = o.firstChild;
    return be(o, "click", e.onActivate, !0), o.style.setProperty("padding", "8px 14px"), o.style.setProperty("cursor", "pointer"), x(o, C(K, {
      get when() {
        return n();
      },
      get children() {
        var l = sr();
        return l.style.setProperty("font-size", "11px"), l.style.setProperty("color", "var(--rove-text-dim)"), l.style.setProperty("margin-bottom", "2px"), x(l, n), l;
      }
    }), h), x(h, C(pe, {
      get each() {
        return d();
      },
      children: (l) => l.highlighted ? (() => {
        var u = cr();
        return u.style.setProperty("background", "var(--rove-accent)"), u.style.setProperty("color", "var(--rove-bg)"), u.style.setProperty("border-radius", "2px"), u.style.setProperty("padding", "0 1px"), x(u, () => l.text), u;
      })() : (() => {
        var u = ur();
        return x(u, () => l.text), u;
      })()
    })), W((l) => {
      var u = `palette-result${e.selected ? " palette-result--selected" : ""}`, E = e.selected, m = e.selected ? "var(--rove-selected)" : "transparent";
      return u !== l.e && kt(o, l.e = u), E !== l.t && he(o, "aria-selected", l.t = E), m !== l.a && ((l.a = m) != null ? o.style.setProperty("background", m) : o.style.removeProperty("background")), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), o;
  })();
}
qe(["click"]);
var pr = /* @__PURE__ */ D("<div>P[<!>] vis=<!> eph="), fr = /* @__PURE__ */ D("<div>DEBUG: palette mounted [<!>] pin="), hr = /* @__PURE__ */ D("<div><span>Select: </span><span>Esc to cancel"), vr = /* @__PURE__ */ D("<div>No options match"), xt = /* @__PURE__ */ D("<div id=palette-results role=listbox>"), gr = /* @__PURE__ */ D('<div class=palette-container role=combobox aria-haspopup=listbox><div class=palette-input-row><input type=text class=palette-input aria-autocomplete=list aria-controls=palette-results><button class=palette-mode-btn aria-label="Switch to directory view"title="Switch to directory view">☰</button></div><div role=status aria-live=polite aria-atomic=true>'), mr = /* @__PURE__ */ D("<div role=option>");
function xr(e) {
  let t, r;
  const [n, d] = xe(null);
  ce(() => {
    p() || d(null);
  }), ce(() => {
    p() && e.state.palette.overlay === null && (t == null || t.focus());
  }), ce(() => {
    if (n()) return;
    const s = e.state.palette.query, b = s ? or(e.getIndex(), s) : [];
    e.set("palette", (f) => ({
      ...f,
      results: b,
      selectedIndex: 0
    }));
  });
  const o = Re(() => {
    const s = n();
    if (!s) return [];
    const b = e.state.palette.query.toLowerCase();
    return b ? s.options.filter(({
      key: f,
      item: $
    }) => ("label" in $ ? $.label : f).toLowerCase().includes(b)) : s.options;
  });
  function h(s) {
    const b = s.target.value;
    e.set("palette", "query", b), d((f) => f ? {
      ...f,
      selectedIndex: 0
    } : null);
  }
  function l(s) {
    const b = n();
    if (b) {
      const L = o();
      if (s.key === "ArrowDown")
        s.preventDefault(), d((T) => T ? {
          ...T,
          selectedIndex: Math.min(T.selectedIndex + 1, L.length - 1)
        } : null);
      else if (s.key === "ArrowUp")
        s.preventDefault(), d((T) => T ? {
          ...T,
          selectedIndex: Math.max(T.selectedIndex - 1, 0)
        } : null);
      else if (s.key === "Enter") {
        s.preventDefault();
        const T = L[b.selectedIndex];
        T && u(T);
      } else s.key === "Escape" && (s.preventDefault(), d(null), e.set("palette", "query", ""));
      return;
    }
    const {
      results: f,
      selectedIndex: $
    } = e.state.palette;
    if (s.key === "ArrowDown")
      s.preventDefault(), e.set("palette", "selectedIndex", Math.min($ + 1, f.length - 1));
    else if (s.key === "ArrowUp")
      s.preventDefault(), e.set("palette", "selectedIndex", Math.max($ - 1, 0));
    else if (s.key === "Enter") {
      s.preventDefault();
      const L = f[$];
      L && E(L);
    } else s.key === "Escape" && (s.preventDefault(), e.state.palette.query ? e.set("palette", "query", "") : e.set("visible", !1));
  }
  function u(s) {
    var f;
    const b = n();
    (f = b == null ? void 0 : b.onSelect) == null || f.call(b, s.key, s.item), d(null), e.set("palette", ($) => ({
      ...$,
      query: "",
      results: [],
      selectedIndex: 0
    }));
  }
  function E(s) {
    const b = s.item;
    if (b.type === "action")
      b.action(), e.set("palette", (f) => ({
        ...f,
        query: "",
        results: [],
        selectedIndex: 0
      })), requestAnimationFrame(() => {
        e.state.palette.overlay === null && (t == null || t.focus());
      });
    else if (b.type === "input") {
      const f = ye(e.keyPrefix, "input", s.path.join(".")), $ = f !== null ? {
        ...b,
        defaultValue: f
      } : b;
      e.set("palette", (L) => ({
        ...L,
        query: "",
        results: [],
        selectedIndex: 0,
        overlay: {
          type: "input",
          item: $,
          nodeKey: s.key,
          nodePath: s.path
        }
      }));
    } else if (b.type === "directory" && b.load) {
      const f = b;
      if (f.children && f.cache !== !1) {
        const $ = mt(e.getIndex(), f.children, s.path, s.pathLabels);
        e.setIndex($);
        const L = Object.entries(f.children).map(([T, B]) => ({
          item: B,
          key: T,
          path: [...s.path, T],
          pathLabels: [...s.pathLabels, f.label],
          score: 0,
          ranges: []
        }));
        e.set("palette", (T) => ({
          ...T,
          query: "",
          results: L,
          selectedIndex: 0
        })), requestAnimationFrame(() => {
          e.state.palette.overlay === null && (t == null || t.focus());
        });
      } else {
        const $ = f.load;
        let L = !1;
        e.set("palette", "overlay", {
          type: "loading",
          label: f.label,
          cancel: () => {
            L = !0;
          }
        }), $().then((T) => {
          if (L) return;
          f.cache !== !1 && (f.children = T), e.set("palette", "overlay", null);
          const B = mt(e.getIndex(), T, s.path, s.pathLabels);
          e.setIndex(B);
          const S = Object.entries(T).map(([w, j]) => ({
            item: j,
            key: w,
            path: [...s.path, w],
            pathLabels: [...s.pathLabels, f.label],
            score: 0,
            ranges: []
          }));
          e.set("palette", (w) => ({
            ...w,
            query: "",
            results: S,
            selectedIndex: 0
          })), requestAnimationFrame(() => {
            e.state.palette.overlay === null && (t == null || t.focus());
          });
        }).catch((T) => {
          e.set("palette", "overlay", {
            type: "error",
            message: T instanceof Error ? T.message : "Load failed."
          });
        });
      }
    } else if (b.type === "select") {
      const f = b, $ = (L) => {
        const T = L.map((B) => ({
          key: B,
          item: {
            type: "action",
            label: B,
            action: () => {
              f.onSelect(B);
            }
          }
        }));
        d({
          options: T,
          label: f.label,
          selectedIndex: 0
        }), e.set("palette", (B) => ({
          ...B,
          query: "",
          results: [],
          selectedIndex: 0
        }));
      };
      if (f.options)
        $(f.options);
      else if (f.load) {
        let L = !1;
        e.set("palette", "overlay", {
          type: "loading",
          label: f.label,
          cancel: () => {
            L = !0;
          }
        }), f.load().then((T) => {
          L || (e.set("palette", "overlay", null), $(T));
        }).catch((T) => {
          e.set("palette", "overlay", {
            type: "error",
            message: T instanceof Error ? T.message : "Load failed."
          });
        });
      }
    }
  }
  const m = () => e.state.meta.palettePin, p = Re(() => e.state.visible && e.state.mode === "palette");
  return ce(() => {
    Ge() && console.log(`[Rove:Palette:${e.keyPrefix}] visible=${p()}`);
  }), [C(K, {
    get when() {
      return Ge();
    },
    get children() {
      var s = pr(), b = s.firstChild, f = b.nextSibling, $ = f.nextSibling, L = $.nextSibling;
      return L.nextSibling, s.style.setProperty("position", "fixed"), s.style.setProperty("top", "8px"), s.style.setProperty("color", "#fff"), s.style.setProperty("font-size", "10px"), s.style.setProperty("font-family", "monospace"), s.style.setProperty("padding", "3px 10px"), s.style.setProperty("border-radius", "20px"), s.style.setProperty("z-index", "99999999"), s.style.setProperty("pointer-events", "none"), s.style.setProperty("line-height", "1.6"), x(s, () => e.keyPrefix, f), x(s, () => String(p()), L), x(s, (() => {
        var T = pt(() => !!n());
        return () => T() ? n().label : "none";
      })(), null), W((T) => {
        var B = e.keyPrefix.length <= 4 ? "8px" : "auto", S = e.keyPrefix.length <= 4 ? "auto" : "8px", w = p() ? "#00c853" : "#c62828";
        return B !== T.e && ((T.e = B) != null ? s.style.setProperty("left", B) : s.style.removeProperty("left")), S !== T.t && ((T.t = S) != null ? s.style.setProperty("right", S) : s.style.removeProperty("right")), w !== T.a && ((T.a = w) != null ? s.style.setProperty("background", w) : s.style.removeProperty("background")), T;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), s;
    }
  }), C(K, {
    get when() {
      return p();
    },
    get children() {
      var s = gr(), b = s.firstChild, f = b.firstChild, $ = f.nextSibling, L = b.nextSibling;
      s.style.setProperty("position", "fixed"), s.style.setProperty("left", "50%"), s.style.setProperty("width", "50vw"), s.style.setProperty("max-width", "700px"), s.style.setProperty("min-width", "300px"), s.style.setProperty("z-index", "var(--rove-z-index)"), s.style.setProperty("background", "var(--rove-bg)"), s.style.setProperty("border", "1px solid var(--rove-border)"), s.style.setProperty("border-radius", "var(--rove-border-radius)"), s.style.setProperty("box-shadow", "var(--rove-shadow)"), he(s, "aria-expanded", !0), x(s, C(K, {
        get when() {
          return Ge();
        },
        get children() {
          var S = fr(), w = S.firstChild, j = w.nextSibling;
          return j.nextSibling, S.style.setProperty("background", "red"), S.style.setProperty("color", "white"), S.style.setProperty("font-size", "10px"), S.style.setProperty("padding", "2px 6px"), S.style.setProperty("font-family", "monospace"), x(S, () => e.keyPrefix, j), x(S, m, null), S;
        }
      }), b), x(s, C(K, {
        get when() {
          return n() !== null;
        },
        get children() {
          var S = hr(), w = S.firstChild;
          w.firstChild;
          var j = w.nextSibling;
          return S.style.setProperty("padding", "6px 14px"), S.style.setProperty("font-size", "11px"), S.style.setProperty("color", "var(--rove-accent)"), S.style.setProperty("background", "var(--rove-selected)"), S.style.setProperty("display", "flex"), S.style.setProperty("align-items", "center"), S.style.setProperty("gap", "6px"), w.style.setProperty("font-weight", "600"), x(w, () => n().label, null), j.style.setProperty("color", "var(--rove-text-dim)"), j.style.setProperty("margin-left", "auto"), S;
        }
      }), b), b.style.setProperty("display", "flex"), b.style.setProperty("align-items", "center"), f.$$keydown = l, f.$$input = h;
      var T = t;
      typeof T == "function" ? He(T, f) : t = f, f.style.setProperty("flex", "1"), f.style.setProperty("padding", "10px 14px"), f.style.setProperty("border", "none"), f.style.setProperty("background", "transparent"), f.style.setProperty("color", "var(--rove-text)"), f.style.setProperty("font-size", "16px"), f.style.setProperty("outline", "none"), f.style.setProperty("min-width", "0"), $.$$click = () => e.set("mode", "dir"), $.style.setProperty("background", "none"), $.style.setProperty("border", "none"), $.style.setProperty("border-left", "1px solid var(--rove-border)"), $.style.setProperty("cursor", "pointer"), $.style.setProperty("color", "var(--rove-text-dim)"), $.style.setProperty("padding", "0 14px"), $.style.setProperty("font-size", "15px"), $.style.setProperty("line-height", "1"), $.style.setProperty("align-self", "stretch"), $.style.setProperty("display", "flex"), $.style.setProperty("align-items", "center");
      var B = r;
      return typeof B == "function" ? He(B, L) : r = L, L.style.setProperty("position", "absolute"), L.style.setProperty("width", "1px"), L.style.setProperty("height", "1px"), L.style.setProperty("overflow", "hidden"), L.style.setProperty("clip", "rect(0,0,0,0)"), L.style.setProperty("white-space", "nowrap"), x(L, (() => {
        var S = pt(() => !!n());
        return () => S() ? `${o().length} options` : e.state.palette.results.length > 0 ? `${e.state.palette.results.length} results` : e.state.palette.query ? "No results" : "";
      })()), x(s, C(K, {
        get when() {
          return n() !== null;
        },
        get children() {
          var S = xt();
          return S.style.setProperty("max-height", "50vh"), S.style.setProperty("overflow-y", "auto"), S.style.setProperty("border-top", "1px solid var(--rove-border)"), x(S, C(pe, {
            get each() {
              return o();
            },
            children: (w, j) => {
              const Y = () => {
                var q;
                return j() === (((q = n()) == null ? void 0 : q.selectedIndex) ?? -1);
              };
              return (() => {
                var q = mr();
                return q.addEventListener("mouseleave", (J) => {
                  J.currentTarget.style.background = Y() ? "var(--rove-selected)" : "";
                }), q.addEventListener("mouseenter", (J) => {
                  Y() || (J.currentTarget.style.background = "var(--rove-hover)");
                }), q.$$click = () => u(w), q.style.setProperty("display", "flex"), q.style.setProperty("align-items", "center"), q.style.setProperty("padding", "8px 14px"), q.style.setProperty("cursor", "pointer"), q.style.setProperty("color", "var(--rove-text)"), q.style.setProperty("font-size", "14px"), x(q, () => "label" in w.item ? w.item.label : w.key), W((J) => {
                  var ue = Y(), de = Y() ? "var(--rove-selected)" : "transparent";
                  return ue !== J.e && he(q, "aria-selected", J.e = ue), de !== J.t && ((J.t = de) != null ? q.style.setProperty("background", de) : q.style.removeProperty("background")), J;
                }, {
                  e: void 0,
                  t: void 0
                }), q;
              })();
            }
          }), null), x(S, C(K, {
            get when() {
              return o().length === 0;
            },
            get children() {
              var w = vr();
              return w.style.setProperty("padding", "8px 14px"), w.style.setProperty("color", "var(--rove-text-dim)"), w.style.setProperty("font-size", "13px"), w;
            }
          }), null), S;
        }
      }), null), x(s, C(K, {
        get when() {
          return n() === null;
        },
        get children() {
          var S = xt();
          return S.style.setProperty("max-height", "50vh"), S.style.setProperty("overflow-y", "auto"), x(S, C(pe, {
            get each() {
              return e.state.palette.results;
            },
            children: (w, j) => C(yr, {
              result: w,
              get selected() {
                return j() === e.state.palette.selectedIndex;
              },
              onActivate: () => E(w)
            })
          })), W((w) => (w = e.state.palette.results.length > 0 ? "1px solid var(--rove-border)" : "none") != null ? S.style.setProperty("border-top", w) : S.style.removeProperty("border-top")), S;
        }
      }), null), W((S) => {
        var w = m() === "top" ? "0" : m() === "middle" ? "50%" : "auto", j = m() === "bottom" ? "0" : "auto", Y = m() === "middle" ? "translate(-50%, -50%)" : "translateX(-50%)", q = n() ? "Filter…" : "Search…";
        return w !== S.e && ((S.e = w) != null ? s.style.setProperty("top", w) : s.style.removeProperty("top")), j !== S.t && ((S.t = j) != null ? s.style.setProperty("bottom", j) : s.style.removeProperty("bottom")), Y !== S.a && ((S.a = Y) != null ? s.style.setProperty("transform", Y) : s.style.removeProperty("transform")), q !== S.o && he(f, "placeholder", S.o = q), S;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), W(() => f.value = e.state.palette.query), s;
    }
  })];
}
qe(["input", "keydown", "click"]);
var br = /* @__PURE__ */ D("<span>Select"), Pr = /* @__PURE__ */ D('<div class=titlebar role=toolbar><button class=titlebar-btn aria-label="Go back">←</button><span class=titlebar-title><span></span></span><button class=titlebar-btn aria-label="Switch to palette view"title="Switch to palette view">⌕</button><button class=titlebar-btn aria-label="Reset window position"title="Reset position">□</button><button class=titlebar-btn aria-label=Close>×');
function wr(e) {
  return (() => {
    var t = Pr(), r = t.firstChild, n = r.nextSibling, d = n.firstChild, o = n.nextSibling, h = o.nextSibling, l = h.nextSibling;
    return be(t, "mousedown", e.onDragStart, !0), t.style.setProperty("display", "flex"), t.style.setProperty("align-items", "center"), t.style.setProperty("padding", "6px 8px"), t.style.setProperty("background", "var(--rove-surface)"), t.style.setProperty("border-bottom", "1px solid var(--rove-border)"), t.style.setProperty("cursor", "move"), t.style.setProperty("user-select", "none"), t.style.setProperty("gap", "6px"), r.$$mousedown = (u) => u.stopPropagation(), r.$$click = (u) => {
      u.stopPropagation(), e.onBack();
    }, r.style.setProperty("background", "none"), r.style.setProperty("border", "none"), r.style.setProperty("font-size", "14px"), r.style.setProperty("padding", "2px 6px"), n.style.setProperty("flex", "1"), n.style.setProperty("display", "flex"), n.style.setProperty("align-items", "center"), n.style.setProperty("justify-content", "center"), n.style.setProperty("gap", "6px"), n.style.setProperty("overflow", "hidden"), n.style.setProperty("font-weight", "500"), n.style.setProperty("font-size", "13px"), n.style.setProperty("color", "var(--rove-text)"), x(n, C(K, {
      get when() {
        return e.ephemeral;
      },
      get children() {
        var u = br();
        return u.style.setProperty("font-size", "10px"), u.style.setProperty("font-weight", "600"), u.style.setProperty("color", "var(--rove-accent)"), u.style.setProperty("background", "var(--rove-selected)"), u.style.setProperty("padding", "1px 6px"), u.style.setProperty("border-radius", "10px"), u.style.setProperty("white-space", "nowrap"), u.style.setProperty("flex-shrink", "0"), u;
      }
    }), d), d.style.setProperty("overflow", "hidden"), d.style.setProperty("text-overflow", "ellipsis"), d.style.setProperty("white-space", "nowrap"), x(d, () => e.title), o.$$mousedown = (u) => u.stopPropagation(), o.$$click = (u) => {
      u.stopPropagation(), e.onModeSwap();
    }, o.style.setProperty("background", "none"), o.style.setProperty("border", "none"), o.style.setProperty("cursor", "pointer"), o.style.setProperty("color", "var(--rove-text-dim)"), o.style.setProperty("font-size", "14px"), o.style.setProperty("padding", "2px 6px"), h.$$mousedown = (u) => u.stopPropagation(), h.$$click = (u) => {
      u.stopPropagation(), e.onReset();
    }, h.style.setProperty("background", "none"), h.style.setProperty("border", "none"), h.style.setProperty("cursor", "pointer"), h.style.setProperty("color", "var(--rove-text-dim)"), h.style.setProperty("font-size", "12px"), h.style.setProperty("padding", "2px 6px"), l.$$mousedown = (u) => u.stopPropagation(), l.$$click = (u) => {
      u.stopPropagation(), e.onClose();
    }, l.style.setProperty("background", "none"), l.style.setProperty("border", "none"), l.style.setProperty("cursor", "pointer"), l.style.setProperty("color", "var(--rove-text-dim)"), l.style.setProperty("font-size", "16px"), l.style.setProperty("padding", "2px 6px"), W((u) => {
      var E = !e.canGoBack, m = e.canGoBack ? "pointer" : "default", p = e.canGoBack ? "var(--rove-text)" : "var(--rove-text-dim)";
      return E !== u.e && (r.disabled = u.e = E), m !== u.t && ((u.t = m) != null ? r.style.setProperty("cursor", m) : r.style.removeProperty("cursor")), p !== u.a && ((u.a = p) != null ? r.style.setProperty("color", p) : r.style.removeProperty("color")), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), t;
  })();
}
qe(["mousedown", "click"]);
var $r = /* @__PURE__ */ D('<nav class=breadcrumbs aria-label="Directory path">'), kr = /* @__PURE__ */ D("<span>/"), _r = /* @__PURE__ */ D("<button>"), Sr = /* @__PURE__ */ D("<span>…");
function Er(e) {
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
    }] : r.map((n, d) => ({
      label: n,
      index: d - 1
    }));
  };
  return (() => {
    var r = $r();
    return r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("gap", "2px"), r.style.setProperty("padding", "4px 8px"), r.style.setProperty("font-size", "11px"), r.style.setProperty("color", "var(--rove-text-dim)"), r.style.setProperty("border-bottom", "1px solid var(--rove-border)"), r.style.setProperty("flex-wrap", "wrap"), x(r, C(pe, {
      get each() {
        return t();
      },
      children: (n, d) => [C(K, {
        get when() {
          return d() > 0;
        },
        get children() {
          var o = kr();
          return o.style.setProperty("color", "var(--rove-text-dim)"), o;
        }
      }), C(K, {
        get when() {
          return n.index !== -2;
        },
        get fallback() {
          return (() => {
            var o = Sr();
            return o.style.setProperty("color", "var(--rove-text-dim)"), o;
          })();
        },
        get children() {
          var o = _r();
          return o.$$click = () => e.onNavigateTo(n.index), o.style.setProperty("background", "none"), o.style.setProperty("border", "none"), o.style.setProperty("cursor", "pointer"), o.style.setProperty("color", "var(--rove-accent)"), o.style.setProperty("font-size", "inherit"), o.style.setProperty("padding", "0 2px"), o.style.setProperty("text-decoration", "underline"), x(o, () => n.label), o;
        }
      })]
    })), r;
  })();
}
qe(["click"]);
var Cr = /* @__PURE__ */ D("<div role=listbox class=dirview-items>"), Tr = /* @__PURE__ */ D("<div>/"), Ir = /* @__PURE__ */ D('<div class=dirview-container role=navigation aria-label="Directory navigator"tabindex=0><div class=dirview-resize>'), Lr = /* @__PURE__ */ D("<textarea class=dirview-inline-field>"), Ar = /* @__PURE__ */ D("<input type=text class=dirview-inline-field>"), Mr = /* @__PURE__ */ D("<div class=dirview-inline><label class=dirview-inline-label></label><span class=dirview-inline-hint>"), Dr = /* @__PURE__ */ D("<div role=listbox>"), zr = /* @__PURE__ */ D("<div class=dirview-multiselect-footer> selected · Enter to save · Esc to cancel"), Rr = /* @__PURE__ */ D("<div role=option><span>.</span><span></span><span>"), Hr = /* @__PURE__ */ D('<div role=option aria-label="Previous page"><span>.</span><span>← Previous page'), qr = /* @__PURE__ */ D('<div role=option aria-label="Next page"><span>.</span><span>Next page →'), Nr = /* @__PURE__ */ D("<span>"), jr = /* @__PURE__ */ D("<span>✓"), Vr = /* @__PURE__ */ D("<span>→"), Br = /* @__PURE__ */ D("<div class=dirview-item role=option><span>.</span><span>");
const Se = 9, bt = 200, Pt = 150;
function Or(e) {
  let t, r, n = !1, d = !1, o = 0, h = 0;
  const [l, u] = xe(null), [E, m] = xe(null), [p, s] = xe(""), [b, f] = xe(null), [$, L] = xe(0);
  ce(() => {
    if (!E()) {
      r = void 0;
      return;
    }
    requestAnimationFrame(() => {
      var a;
      const c = r;
      if (!c) return;
      c.focus();
      const g = c.value.length;
      (a = c.setSelectionRange) == null || a.call(c, g, g);
    });
  });
  const T = () => e.state.nav.history, B = () => T()[T().length - 1], S = () => {
    var i;
    return ((i = B()) == null ? void 0 : i.node) ?? {};
  }, w = () => T().slice(1).map((i) => i.key), j = () => T().slice(1).map((i) => i.label), Y = () => T().length > 1 || E() !== null || b() !== null, q = () => {
    var i, c, g;
    return ((i = E()) == null ? void 0 : i.item.label) ?? ((c = b()) == null ? void 0 : c.item.label) ?? ((g = B()) == null ? void 0 : g.label) ?? "Root";
  };
  function J(i) {
    return Math.max(1, Math.ceil(Object.keys(i).length / Se));
  }
  function ue(i, c, g, a) {
    const v = {
      key: i,
      label: g,
      node: c,
      reload: a
    };
    e.set("nav", (k) => ({
      ...k,
      history: [...k.history, v],
      page: 1,
      totalPages: J(c)
    }));
  }
  function de() {
    const i = B();
    i != null && i.reload && i.reload().then((c) => {
      if (B() !== i) return;
      const g = {
        ...i,
        node: c
      };
      e.set("nav", (a) => ({
        ...a,
        history: [...a.history.slice(0, -1), g],
        page: Math.min(a.page, J(c)),
        totalPages: J(c)
      }));
    }).catch(() => {
    });
  }
  function Ne(i) {
    const c = T().slice(0, i.returnHistoryLength), g = c[c.length - 1];
    e.set("nav", (a) => ({
      ...a,
      history: c,
      page: 1,
      totalPages: J((g == null ? void 0 : g.node) ?? {})
    })), u(null), t == null || t.focus(), de();
  }
  function We() {
    if (E()) {
      m(null), t == null || t.focus();
      return;
    }
    if (b()) {
      f(null), t == null || t.focus();
      return;
    }
    const i = T();
    if (i.length <= 1) return;
    const c = l();
    if (c && i.length <= c.returnHistoryLength + 1) {
      Ne(c);
      return;
    }
    const g = i.slice(0, -1), a = g[g.length - 1];
    e.set("nav", (v) => ({
      ...v,
      history: g,
      page: 1,
      totalPages: J((a == null ? void 0 : a.node) ?? {})
    })), de();
  }
  function Qe(i) {
    if (E()) {
      m(null);
      return;
    }
    if (b()) {
      f(null);
      return;
    }
    const c = T(), g = i === -1 ? [c[0]] : c.slice(0, i + 2), a = g[g.length - 1];
    e.set("nav", (k) => ({
      ...k,
      history: g,
      page: 1,
      totalPages: J((a == null ? void 0 : a.node) ?? {})
    }));
    const v = l();
    v && g.length <= v.returnHistoryLength && u(null), de();
  }
  _t(() => {
    const i = ye(e.keyPrefix, "window", "state");
    i && e.set("window", i);
  }), ce(() => {
    if (!V()) return;
    const i = t;
    i && (i.addEventListener("keydown", M), Ye(() => i.removeEventListener("keydown", M)));
  }), ce(() => Ee(e.keyPrefix, "window", "state", e.state.window));
  const ve = Re(() => Object.entries(S()).map(([i, c]) => ({
    key: i,
    item: c
  }))), Ce = Re(() => {
    const i = ve().length;
    return i <= Se ? 1 : 1 + Math.ceil((i - (Se - 1)) / (Se - 2));
  }), Te = Re(() => {
    const i = ve(), c = Ce(), g = e.state.nav.page;
    if (c === 1)
      return i.map((_) => ({
        kind: "item",
        key: _.key,
        item: _.item
      }));
    const a = g > 1, v = g < c, k = Se - (a ? 1 : 0) - (v ? 1 : 0), y = g === 1 ? 0 : Se - 1 + (g - 2) * (Se - 2), P = [];
    a && P.push({
      kind: "prev"
    });
    for (const _ of i.slice(y, y + k))
      P.push({
        kind: "item",
        key: _.key,
        item: _.item
      });
    return v && P.push({
      kind: "next"
    }), P;
  });
  ce(() => {
    const i = Ce();
    e.state.nav.totalPages !== i && e.set("nav", "totalPages", i);
  });
  function Ie(i, c) {
    $();
    const g = ye(e.keyPrefix, "input", [...w(), i].join(".")), a = g !== null ? g : c.defaultValue;
    return a == null ? "" : c.inputType === "checkbox" ? typeof a == "boolean" ? a ? "✓" : "○" : "" : c.inputType === "select-multiple" ? Array.isArray(a) && a.length > 0 ? `${a.join(", ")}` : "" : typeof a == "string" ? a : "";
  }
  function je() {
    var g, a;
    const i = E();
    if (!i) return;
    const c = p();
    Ee(e.keyPrefix, "input", i.nodePath.join("."), c), (a = (g = i.item).onChange) == null || a.call(g, c), m(null), L((v) => v + 1), t == null || t.focus();
  }
  function Ve() {
    var c, g;
    const i = b();
    i && (Ee(e.keyPrefix, "input", i.nodePath.join("."), i.selected), (g = (c = i.item).onChange) == null || g.call(c, i.selected), f(null), L((a) => a + 1), t == null || t.focus());
  }
  function Le(i) {
    const c = b();
    if (!c) return;
    const g = c.item.options ?? [];
    if (i >= g.length) return;
    const a = g[i], v = c.selected.includes(a) ? c.selected.filter((k) => k !== a) : [...c.selected, a];
    f({
      ...c,
      selected: v
    });
  }
  function Be(i) {
    var v, k;
    const {
      key: c,
      item: g
    } = i, a = l();
    if (g.type === "directory")
      g.children && (g.cache !== !1 || !g.load) ? ue(c, g.children, g.label) : g.load && et(c, g.label, g);
    else if (g.type === "action") {
      const y = g.action();
      a ? ((v = a.onSelect) == null || v.call(a, c, g), Ne(a)) : (k = B()) != null && k.reload && Promise.resolve(y).finally(de);
    } else g.type === "input" ? Oe(c, g) : g.type === "select" && tt(c, g);
  }
  function Oe(i, c) {
    var v;
    const g = [...w(), i], a = ye(e.keyPrefix, "input", g.join("."));
    if (c.inputType === "checkbox") {
      const y = !(a !== null ? a : c.defaultValue ?? !1);
      Ee(e.keyPrefix, "input", g.join("."), y), (v = c.onChange) == null || v.call(c, y), L((P) => P + 1);
    } else if (c.inputType === "text" || c.inputType === "textarea") {
      const k = a !== null ? a : c.defaultValue ?? "";
      s(k), m({
        key: i,
        nodePath: g,
        item: c
      });
    } else if (c.inputType === "select") {
      const k = a !== null ? a : c.defaultValue ?? "", y = c.options ?? [], P = {};
      for (const A of y) {
        const I = A;
        P[I] = {
          type: "action",
          label: I,
          action: () => {
            var R;
            Ee(e.keyPrefix, "input", g.join("."), I), (R = c.onChange) == null || R.call(c, I), L((Q) => Q + 1);
          }
        };
      }
      const _ = T().length;
      ue(i, P, c.label), u({
        returnHistoryLength: _,
        selectedKey: k
      });
    } else if (c.inputType === "select-multiple") {
      const k = a !== null && Array.isArray(a) ? a : Array.isArray(c.defaultValue) ? c.defaultValue : [];
      f({
        key: i,
        nodePath: g,
        item: c,
        selected: [...k]
      });
    }
  }
  function et(i, c, g) {
    let a = !1;
    e.set("palette", "overlay", {
      type: "loading",
      label: c,
      cancel: () => {
        a = !0;
      }
    }), g.load().then((v) => {
      a || (g.cache !== !1 && (g.children = v), e.set("palette", "overlay", null), ue(i, v, c, g.cache === !1 ? () => g.load() : void 0));
    }).catch((v) => {
      e.set("palette", "overlay", {
        type: "error",
        message: v instanceof Error ? v.message : "Load failed."
      });
    });
  }
  function tt(i, c) {
    const g = (a) => {
      const v = {};
      for (const k of a)
        v[k] = {
          type: "action",
          label: k,
          action: () => {
            c.onSelect(k);
          }
        };
      return v;
    };
    if (c.options) {
      const a = T().length;
      ue(i, g(c.options), c.label), u({
        returnHistoryLength: a
      });
    } else if (c.load) {
      let a = !1;
      e.set("palette", "overlay", {
        type: "loading",
        label: c.label,
        cancel: () => {
          a = !0;
        }
      }), c.load().then((v) => {
        if (a) return;
        e.set("palette", "overlay", null);
        const k = T().length;
        ue(i, g(v), c.label), u({
          returnHistoryLength: k
        });
      }).catch((v) => {
        e.set("palette", "overlay", {
          type: "error",
          message: v instanceof Error ? v.message : "Load failed."
        });
      });
    }
  }
  function M(i) {
    if (e.state.mode !== "dir" || !e.state.visible) return;
    const c = i.target;
    if (c.tagName === "INPUT" || c.tagName === "TEXTAREA") {
      i.key === "Escape" && (i.preventDefault(), m(null), t == null || t.focus());
      return;
    }
    if (b()) {
      if (i.key === "Enter") {
        i.preventDefault(), Ve();
        return;
      }
      if (i.key === "Escape") {
        i.preventDefault(), f(null), t == null || t.focus();
        return;
      }
      const v = i.code.match(/^(?:Digit|Numpad)([1-9])$/), k = v ? parseInt(v[1]) : NaN;
      isNaN(k) || (i.preventDefault(), Le(k - 1));
      return;
    }
    if (i.key === "Escape") {
      i.preventDefault();
      const v = l();
      v ? Ne(v) : e.set("visible", !1);
      return;
    }
    if (i.key === "Backspace") {
      i.preventDefault(), We();
      return;
    }
    const g = i.code.match(/^(?:Digit|Numpad)([1-9])$/), a = g ? parseInt(g[1]) : NaN;
    if (!isNaN(a)) {
      i.preventDefault();
      const v = Te()[a - 1];
      if (!v) return;
      v.kind === "prev" ? e.set("nav", "page", e.state.nav.page - 1) : v.kind === "next" ? e.set("nav", "page", e.state.nav.page + 1) : Be(v);
    }
  }
  function N(i) {
    if (!t) return;
    n = !0;
    const c = t.getBoundingClientRect();
    o = i.clientX - c.left, h = i.clientY - c.top;
    const g = (v) => {
      n && e.set("window", (k) => ({
        ...k,
        x: Math.max(-k.width + 50, Math.min(v.clientX - o, window.innerWidth - 50)),
        y: Math.max(0, Math.min(v.clientY - h, window.innerHeight - 50))
      }));
    }, a = () => {
      n = !1, document.removeEventListener("mousemove", g), document.removeEventListener("mouseup", a);
    };
    document.addEventListener("mousemove", g), document.addEventListener("mouseup", a);
  }
  function O(i) {
    i.preventDefault(), i.stopPropagation(), d = !0;
    const c = i.clientX, g = i.clientY, a = e.state.window.width, v = e.state.window.height, k = (P) => {
      d && e.set("window", (_) => ({
        ..._,
        width: Math.max(bt, a + (P.clientX - c)),
        height: Math.max(Pt, v + (P.clientY - g))
      }));
    }, y = () => {
      d = !1, document.removeEventListener("mousemove", k), document.removeEventListener("mouseup", y);
    };
    document.addEventListener("mousemove", k), document.addEventListener("mouseup", y);
  }
  function G() {
    e.set("window", {
      x: Math.round(window.innerWidth * 0.375),
      y: Math.round(window.innerHeight * 0.375),
      width: Math.round(window.innerWidth * 0.25),
      height: Math.round(window.innerHeight * 0.25)
    });
  }
  const z = 8;
  function H() {
    const i = window.innerWidth, c = window.innerHeight, g = e.state.window, a = Math.max(bt, Math.min(g.width, i - z * 2)), v = Math.max(Pt, Math.min(g.height, c - z * 2)), k = Math.max(0, Math.min(g.x, i - a)), y = Math.max(0, Math.min(g.y, c - v));
    (k !== g.x || y !== g.y || a !== g.width || v !== g.height) && e.set("window", {
      x: k,
      y,
      width: a,
      height: v
    });
  }
  const V = Re(() => e.state.visible && e.state.mode === "dir");
  return ce(() => {
    if (!V()) return;
    jt(H);
    const i = () => H();
    window.addEventListener("resize", i), Ye(() => window.removeEventListener("resize", i));
  }), ce(() => {
    V() && e.state.palette.overlay === null && !E() && (t == null || t.focus());
  }), ce(() => {
    Ge() && console.log(`[Rove:DirView:${e.keyPrefix}] visible=${V()}`);
  }), C(K, {
    get when() {
      return V();
    },
    get children() {
      var i = Ir(), c = i.firstChild, g = t;
      return typeof g == "function" ? He(g, i) : t = i, i.style.setProperty("position", "fixed"), i.style.setProperty("z-index", "var(--rove-z-index)"), i.style.setProperty("background", "var(--rove-bg)"), i.style.setProperty("border", "1px solid var(--rove-border)"), i.style.setProperty("border-radius", "var(--rove-border-radius)"), i.style.setProperty("box-shadow", "var(--rove-shadow)"), i.style.setProperty("display", "flex"), i.style.setProperty("flex-direction", "column"), i.style.setProperty("overflow", "hidden"), i.style.setProperty("min-width", "200px"), i.style.setProperty("min-height", "150px"), x(i, C(wr, {
        get title() {
          return q();
        },
        get canGoBack() {
          return Y();
        },
        get ephemeral() {
          return l() !== null;
        },
        onBack: We,
        onModeSwap: () => e.set("mode", "palette"),
        onClose: () => e.set("visible", !1),
        onReset: G,
        onDragStart: N
      }), c), x(i, C(Er, {
        get pathLabels() {
          return j();
        },
        onNavigateTo: Qe
      }), c), x(i, C(st, {
        get children() {
          return [C(se, {
            get when() {
              return E();
            },
            children: (a) => (() => {
              var v = Mr(), k = v.firstChild, y = k.nextSibling;
              return x(k, () => a().item.label), x(v, C(K, {
                get when() {
                  return a().item.inputType === "textarea";
                },
                get children() {
                  var P = Lr();
                  return P.$$keydown = (_) => {
                    _.key === "Enter" && (_.ctrlKey || _.metaKey) && (_.preventDefault(), je());
                  }, P.$$input = (_) => s(_.currentTarget.value), He((_) => {
                    r = _;
                  }, P), W(() => P.value = p()), P;
                }
              }), y), x(v, C(K, {
                get when() {
                  return a().item.inputType === "text";
                },
                get children() {
                  var P = Ar();
                  return P.$$keydown = (_) => {
                    _.key === "Enter" && (_.preventDefault(), je());
                  }, P.$$input = (_) => s(_.currentTarget.value), He((_) => {
                    r = _;
                  }, P), W(() => P.value = p()), P;
                }
              }), y), x(y, () => a().item.inputType === "textarea" ? "Ctrl+Enter to save · Esc to cancel" : "Enter to save · Esc to cancel"), v;
            })()
          }), C(se, {
            get when() {
              return b();
            },
            children: (a) => [(() => {
              var v = Dr();
              return v.style.setProperty("flex", "1"), v.style.setProperty("overflow-y", "auto"), v.style.setProperty("padding", "4px 0"), x(v, C(pe, {
                get each() {
                  return a().item.options ?? [];
                },
                children: (k, y) => {
                  const P = () => a().selected.includes(k);
                  return (() => {
                    var _ = Rr(), A = _.firstChild, I = A.firstChild, R = A.nextSibling, Q = R.nextSibling;
                    return _.addEventListener("mouseleave", (U) => U.currentTarget.style.background = ""), _.addEventListener("mouseenter", (U) => U.currentTarget.style.background = "var(--rove-hover)"), _.$$click = () => Le(y()), _.style.setProperty("display", "flex"), _.style.setProperty("align-items", "center"), _.style.setProperty("gap", "8px"), _.style.setProperty("padding", "6px 12px"), _.style.setProperty("cursor", "pointer"), _.style.setProperty("color", "var(--rove-text)"), A.style.setProperty("color", "var(--rove-text-dim)"), A.style.setProperty("font-size", "11px"), A.style.setProperty("min-width", "14px"), x(A, () => y() + 1, I), R.style.setProperty("min-width", "14px"), R.style.setProperty("font-size", "13px"), x(R, () => P() ? "☑" : "☐"), Q.style.setProperty("flex", "1"), x(Q, k), W((U) => {
                      var te = P(), ae = P() ? "var(--rove-accent)" : "var(--rove-text-dim)";
                      return te !== U.e && he(_, "aria-selected", U.e = te), ae !== U.t && ((U.t = ae) != null ? R.style.setProperty("color", ae) : R.style.removeProperty("color")), U;
                    }, {
                      e: void 0,
                      t: void 0
                    }), _;
                  })();
                }
              })), v;
            })(), (() => {
              var v = zr(), k = v.firstChild;
              return x(v, () => a().selected.length, k), v;
            })()]
          }), C(se, {
            when: !0,
            get children() {
              return [(() => {
                var a = Cr();
                return a.style.setProperty("flex", "1"), a.style.setProperty("overflow-y", "auto"), a.style.setProperty("padding", "4px 0"), x(a, C(pe, {
                  get each() {
                    return Te();
                  },
                  children: (v, k) => v.kind === "prev" ? (() => {
                    var y = Hr(), P = y.firstChild, _ = P.firstChild;
                    return y.addEventListener("mouseleave", (A) => A.currentTarget.style.background = ""), y.addEventListener("mouseenter", (A) => A.currentTarget.style.background = "var(--rove-hover)"), y.$$click = () => e.set("nav", "page", e.state.nav.page - 1), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "8px"), y.style.setProperty("padding", "6px 12px"), y.style.setProperty("cursor", "pointer"), y.style.setProperty("color", "var(--rove-text-dim)"), y.style.setProperty("font-size", "12px"), P.style.setProperty("font-size", "11px"), P.style.setProperty("min-width", "14px"), x(P, () => k() + 1, _), y;
                  })() : v.kind === "next" ? (() => {
                    var y = qr(), P = y.firstChild, _ = P.firstChild;
                    return y.addEventListener("mouseleave", (A) => A.currentTarget.style.background = ""), y.addEventListener("mouseenter", (A) => A.currentTarget.style.background = "var(--rove-hover)"), y.$$click = () => e.set("nav", "page", e.state.nav.page + 1), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "8px"), y.style.setProperty("padding", "6px 12px"), y.style.setProperty("cursor", "pointer"), y.style.setProperty("color", "var(--rove-text-dim)"), y.style.setProperty("font-size", "12px"), P.style.setProperty("font-size", "11px"), P.style.setProperty("min-width", "14px"), x(P, () => k() + 1, _), y;
                  })() : (() => {
                    var y = Br(), P = y.firstChild, _ = P.firstChild, A = P.nextSibling;
                    return y.addEventListener("mouseleave", (I) => I.currentTarget.style.background = ""), y.addEventListener("mouseenter", (I) => I.currentTarget.style.background = "var(--rove-hover)"), y.$$click = () => Be(v), he(y, "aria-selected", !1), y.style.setProperty("display", "flex"), y.style.setProperty("align-items", "center"), y.style.setProperty("gap", "8px"), y.style.setProperty("padding", "6px 12px"), y.style.setProperty("cursor", "pointer"), y.style.setProperty("color", "var(--rove-text)"), P.style.setProperty("color", "var(--rove-text-dim)"), P.style.setProperty("font-size", "11px"), P.style.setProperty("min-width", "14px"), x(P, () => k() + 1, _), A.style.setProperty("flex", "1"), x(A, () => "label" in v.item ? v.item.label : v.key), x(y, C(K, {
                      get when() {
                        return v.item.type === "input";
                      },
                      get children() {
                        var I = Nr();
                        return I.style.setProperty("font-size", "11px"), I.style.setProperty("color", "var(--rove-text-dim)"), I.style.setProperty("max-width", "80px"), I.style.setProperty("overflow", "hidden"), I.style.setProperty("text-overflow", "ellipsis"), I.style.setProperty("white-space", "nowrap"), x(I, () => Ie(v.key, v.item)), I;
                      }
                    }), null), x(y, C(K, {
                      get when() {
                        var I;
                        return ((I = l()) == null ? void 0 : I.selectedKey) === v.key;
                      },
                      get children() {
                        var I = jr();
                        return I.style.setProperty("color", "var(--rove-accent)"), I.style.setProperty("font-size", "13px"), I;
                      }
                    }), null), x(y, C(K, {
                      get when() {
                        return v.item.type === "directory" || v.item.type === "select" || v.item.type === "input" && v.item.inputType === "select" || v.item.type === "input" && v.item.inputType === "select-multiple";
                      },
                      get children() {
                        var I = Vr();
                        return I.style.setProperty("color", "var(--rove-text-dim)"), I;
                      }
                    }), null), y;
                  })()
                })), a;
              })(), C(K, {
                get when() {
                  return Ce() > 1;
                },
                get children() {
                  var a = Tr(), v = a.firstChild;
                  return a.style.setProperty("padding", "4px 12px"), a.style.setProperty("font-size", "11px"), a.style.setProperty("color", "var(--rove-text-dim)"), a.style.setProperty("border-top", "1px solid var(--rove-border)"), a.style.setProperty("text-align", "center"), x(a, () => e.state.nav.page, v), x(a, Ce, null), a;
                }
              })];
            }
          })];
        }
      }), c), c.$$mousedown = O, c.style.setProperty("position", "absolute"), c.style.setProperty("bottom", "0"), c.style.setProperty("right", "0"), c.style.setProperty("width", "12px"), c.style.setProperty("height", "12px"), c.style.setProperty("cursor", "se-resize"), c.style.setProperty("background", "var(--rove-text-dim)"), c.style.setProperty("clip-path", "polygon(100% 0, 100% 100%, 0 100%)"), c.style.setProperty("opacity", "0.4"), W((a) => {
        var v = `${e.state.window.x}px`, k = `${e.state.window.y}px`, y = `${e.state.window.width}px`, P = `${e.state.window.height}px`;
        return v !== a.e && ((a.e = v) != null ? i.style.setProperty("left", v) : i.style.removeProperty("left")), k !== a.t && ((a.t = k) != null ? i.style.setProperty("top", k) : i.style.removeProperty("top")), y !== a.a && ((a.a = y) != null ? i.style.setProperty("width", y) : i.style.removeProperty("width")), P !== a.o && ((a.o = P) != null ? i.style.setProperty("height", P) : i.style.removeProperty("height")), a;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), i;
    }
  });
}
qe(["mousedown", "input", "keydown", "click"]);
var Kr = /* @__PURE__ */ D("<div class=modal-loading><span>Loading <!>…</span><button>Dismiss"), Ur = /* @__PURE__ */ D("<div class=modal-error><p></p><button>Close"), Gr = /* @__PURE__ */ D("<div class=modal-backdrop><div class=modal-sheet role=dialog aria-modal=true>"), Ct = /* @__PURE__ */ D("<input type=text class=modal-input-field>"), Tt = /* @__PURE__ */ D('<textarea class="modal-input-field modal-textarea">'), It = /* @__PURE__ */ D("<input type=checkbox class=modal-input-checkbox>"), Lt = /* @__PURE__ */ D("<select class=modal-input-field>"), At = /* @__PURE__ */ D("<select multiple class=modal-input-field>"), Wr = /* @__PURE__ */ D('<div class=modal-input><label class=modal-label></label><div class=modal-actions><button class="modal-btn modal-btn--primary">Accept <kbd>Ctrl+Enter</kbd></button><button class=modal-btn>Cancel <kbd>Esc'), Ze = /* @__PURE__ */ D("<option>"), Mt = /* @__PURE__ */ D("<div class=modal-title>"), Xr = /* @__PURE__ */ D('<div class=modal-input><div class=modal-actions><button class="modal-btn modal-btn--primary">Accept <kbd>Ctrl+Enter</kbd></button><button class=modal-btn>Cancel <kbd>Esc'), Yr = /* @__PURE__ */ D("<div class=modal-field><label class=modal-label>"), Fr = /* @__PURE__ */ D("<div class=modal-input><p class=modal-message></p><div class=modal-actions><button class=modal-btn>Cancel <kbd>Esc"), Zr = /* @__PURE__ */ D("<kbd>"), Jr = /* @__PURE__ */ D("<button> ");
function wt(e) {
  return Array.from(e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((t) => !t.hasAttribute("disabled"));
}
function Qr(e) {
  let t, r = null;
  _t(() => {
    r = document.activeElement;
    const o = wt(t);
    o[0] && o[0].focus();
  }), Ye(() => {
    r instanceof HTMLElement && r.focus();
  });
  function n(o) {
    var m;
    if (o.key !== "Tab") return;
    const h = wt(t);
    if (h.length === 0) return;
    const l = h[0], u = h[h.length - 1], E = (m = t.ownerDocument) == null ? void 0 : m.activeElement;
    o.shiftKey && E === l ? (o.preventDefault(), u.focus()) : !o.shiftKey && E === u && (o.preventDefault(), l.focus());
  }
  function d(o) {
    n(o), o.key === "Escape" && (o.preventDefault(), e.onCancel());
  }
  return (() => {
    var o = Gr(), h = o.firstChild;
    be(o, "click", e.onCancel, !0), o.style.setProperty("position", "fixed"), o.style.setProperty("inset", "0"), o.style.setProperty("background", "rgba(0,0,0,0.45)"), o.style.setProperty("z-index", "1000000"), o.style.setProperty("display", "flex"), o.style.setProperty("align-items", "center"), o.style.setProperty("justify-content", "center"), h.$$click = (u) => u.stopPropagation(), h.$$keydown = d;
    var l = t;
    return typeof l == "function" ? He(l, h) : t = h, h.style.setProperty("background", "var(--rove-bg)"), h.style.setProperty("border", "1px solid var(--rove-border)"), h.style.setProperty("border-radius", "var(--rove-border-radius)"), h.style.setProperty("box-shadow", "var(--rove-shadow)"), h.style.setProperty("width", "90%"), h.style.setProperty("max-width", "460px"), h.style.setProperty("padding", "20px 24px"), h.style.setProperty("max-height", "80vh"), h.style.setProperty("overflow-y", "auto"), x(h, C(st, {
      get children() {
        return [C(se, {
          get when() {
            return e.overlay.type === "input";
          },
          get children() {
            return C(en, {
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
        }), C(se, {
          get when() {
            return e.overlay.type === "form";
          },
          get children() {
            return C(nn, {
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
        }), C(se, {
          get when() {
            return e.overlay.type === "choice";
          },
          get children() {
            return C(ln, {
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
        }), C(se, {
          get when() {
            return e.overlay.type === "loading";
          },
          get children() {
            var u = Kr(), E = u.firstChild, m = E.firstChild, p = m.nextSibling;
            p.nextSibling;
            var s = E.nextSibling;
            return x(E, () => e.overlay.label, p), be(s, "click", e.onCancel, !0), u;
          }
        }), C(se, {
          get when() {
            return e.overlay.type === "error";
          },
          get children() {
            var u = Ur(), E = u.firstChild, m = E.nextSibling;
            return x(E, () => e.overlay.message), be(m, "click", e.onCancel, !0), u;
          }
        })];
      }
    })), o;
  })();
}
function en(e) {
  const t = () => {
    const o = e.item.defaultValue;
    return o !== void 0 ? o : e.item.inputType === "checkbox" ? !1 : e.item.inputType === "select-multiple" ? [] : "";
  }, [r, n] = xe(t()), d = e.item.inputType;
  return (() => {
    var o = Wr(), h = o.firstChild, l = h.nextSibling, u = l.firstChild, E = u.nextSibling;
    return x(h, () => e.item.label), x(o, C(K, {
      when: d === "text",
      get children() {
        var m = Ct();
        return m.$$keydown = (p) => {
          p.key === "Enter" && (p.ctrlKey || p.metaKey) ? (p.preventDefault(), e.onAccept(r())) : p.key === "Escape" && (p.preventDefault(), e.onCancel());
        }, m.addEventListener("focus", (p) => {
          const s = p.currentTarget.value.length;
          p.currentTarget.setSelectionRange(s, s);
        }), m.$$input = (p) => n(p.currentTarget.value), W(() => m.value = r()), m;
      }
    }), l), x(o, C(K, {
      when: d === "textarea",
      get children() {
        var m = Tt();
        return m.$$keydown = (p) => {
          p.key === "Enter" && (p.ctrlKey || p.metaKey) ? (p.preventDefault(), e.onAccept(r())) : p.key === "Escape" && (p.preventDefault(), e.onCancel());
        }, m.addEventListener("focus", (p) => {
          const s = p.currentTarget.value.length;
          p.currentTarget.setSelectionRange(s, s);
        }), m.$$input = (p) => n(p.currentTarget.value), x(m, () => r()), m;
      }
    }), l), x(o, C(K, {
      when: d === "checkbox",
      get children() {
        var m = It();
        return m.$$keydown = (p) => {
          p.key === "Enter" && (p.ctrlKey || p.metaKey) && (p.preventDefault(), e.onAccept(r()));
        }, m.addEventListener("change", (p) => n(p.currentTarget.checked)), W(() => m.checked = r()), m;
      }
    }), l), x(o, C(K, {
      when: d === "select",
      get children() {
        var m = Lt();
        return m.$$keydown = (p) => {
          p.key === "Enter" && (p.ctrlKey || p.metaKey) && (p.preventDefault(), e.onAccept(r()));
        }, m.addEventListener("change", (p) => n(p.currentTarget.value)), x(m, () => {
          var p;
          return (p = e.item.options) == null ? void 0 : p.map((s) => (() => {
            var b = Ze();
            return b.value = s, x(b, s), b;
          })());
        }), W(() => m.value = r()), m;
      }
    }), l), x(o, C(K, {
      when: d === "select-multiple",
      get children() {
        var m = At();
        return m.addEventListener("change", (p) => {
          const s = Array.from(p.currentTarget.selectedOptions).map((b) => b.value);
          n(s);
        }), m.$$keydown = (p) => {
          p.key === "Enter" && (p.ctrlKey || p.metaKey) && (p.preventDefault(), e.onAccept(r()));
        }, x(m, () => {
          var p;
          return (p = e.item.options) == null ? void 0 : p.map((s) => (() => {
            var b = Ze();
            return b.value = s, x(b, s), b;
          })());
        }), m;
      }
    }), l), u.$$click = () => e.onAccept(r()), be(E, "click", e.onCancel, !0), o;
  })();
}
function tn(e) {
  var t;
  return e.defaultValue !== void 0 ? e.defaultValue : e.inputType === "checkbox" ? !1 : e.inputType === "select-multiple" ? [] : e.inputType === "select" ? ((t = e.options) == null ? void 0 : t[0]) ?? "" : "";
}
function rn(e) {
  return typeof e == "boolean" ? !1 : Array.isArray(e) ? e.length === 0 : e.trim() === "";
}
function nn(e) {
  const t = {};
  for (const l of e.overlay.fields) t[l.key] = tn(l);
  const [r, n] = $t(t), d = () => e.overlay.fields.filter((l) => l.required && rn(r[l.key])).map((l) => l.label);
  function o() {
    if (d().length > 0) return;
    const l = {};
    for (const u of e.overlay.fields) {
      const E = r[u.key];
      l[u.key] = Array.isArray(E) ? [...E] : E;
    }
    e.overlay.resolve(l), e.onDone();
  }
  function h(l, u) {
    l.key === "Enter" && (l.ctrlKey || l.metaKey || u) && (l.preventDefault(), o());
  }
  return (() => {
    var l = Xr(), u = l.firstChild, E = u.firstChild, m = E.nextSibling;
    return x(l, C(K, {
      get when() {
        return e.overlay.title;
      },
      get children() {
        var p = Mt();
        return x(p, () => e.overlay.title), p;
      }
    }), u), x(l, C(pe, {
      get each() {
        return e.overlay.fields;
      },
      children: (p) => (() => {
        var s = Yr(), b = s.firstChild;
        return x(b, () => p.label, null), x(b, C(K, {
          get when() {
            return p.required;
          },
          children: " *"
        }), null), x(s, C(st, {
          get children() {
            return [C(se, {
              get when() {
                return p.inputType === "text";
              },
              get children() {
                var f = Ct();
                return f.$$keydown = ($) => h($, !0), f.$$input = ($) => n(p.key, $.currentTarget.value), W(() => he(f, "placeholder", p.placeholder ?? "")), W(() => f.value = r[p.key]), f;
              }
            }), C(se, {
              get when() {
                return p.inputType === "textarea";
              },
              get children() {
                var f = Tt();
                return f.$$keydown = ($) => h($, !1), f.$$input = ($) => n(p.key, $.currentTarget.value), W(() => he(f, "placeholder", p.placeholder ?? "")), W(() => f.value = r[p.key]), f;
              }
            }), C(se, {
              get when() {
                return p.inputType === "checkbox";
              },
              get children() {
                var f = It();
                return f.$$keydown = ($) => h($, !1), f.addEventListener("change", ($) => n(p.key, $.currentTarget.checked)), W(() => f.checked = r[p.key]), f;
              }
            }), C(se, {
              get when() {
                return p.inputType === "select";
              },
              get children() {
                var f = Lt();
                return f.$$keydown = ($) => h($, !1), f.addEventListener("change", ($) => n(p.key, $.currentTarget.value)), x(f, C(pe, {
                  get each() {
                    return p.options ?? [];
                  },
                  children: ($) => (() => {
                    var L = Ze();
                    return L.value = $, x(L, $), L;
                  })()
                })), W(() => f.value = r[p.key]), f;
              }
            }), C(se, {
              get when() {
                return p.inputType === "select-multiple";
              },
              get children() {
                var f = At();
                return f.$$keydown = ($) => h($, !1), f.addEventListener("change", ($) => n(p.key, Array.from($.currentTarget.selectedOptions).map((L) => L.value))), x(f, C(pe, {
                  get each() {
                    return p.options ?? [];
                  },
                  children: ($) => (() => {
                    var L = Ze();
                    return L.value = $, x(L, $), W(() => L.selected = r[p.key].includes($)), L;
                  })()
                })), f;
              }
            })];
          }
        }), null), s;
      })()
    }), u), E.$$click = o, be(m, "click", e.onCancel, !0), W((p) => {
      var s = d().length > 0, b = d().length > 0 ? `Required: ${d().join(", ")}` : "";
      return s !== p.e && (E.disabled = p.e = s), b !== p.t && he(E, "title", p.t = b), p;
    }, {
      e: void 0,
      t: void 0
    }), l;
  })();
}
function ln(e) {
  function t(n) {
    e.overlay.resolve(n), e.onDone();
  }
  function r(n) {
    const d = Number.parseInt(n.key, 10);
    !Number.isNaN(d) && d >= 1 && d <= e.overlay.choices.length && (n.preventDefault(), t(e.overlay.choices[d - 1]));
  }
  return (() => {
    var n = Fr(), d = n.firstChild, o = d.nextSibling, h = o.firstChild;
    return n.$$keydown = r, x(n, C(K, {
      get when() {
        return e.overlay.title;
      },
      get children() {
        var l = Mt();
        return x(l, () => e.overlay.title), l;
      }
    }), d), x(d, () => e.overlay.message), x(o, C(pe, {
      get each() {
        return e.overlay.choices;
      },
      children: (l, u) => (() => {
        var E = Jr(), m = E.firstChild;
        return E.$$click = () => t(l), x(E, l, m), x(E, C(K, {
          get when() {
            return e.overlay.choices.length > 1;
          },
          get children() {
            var p = Zr();
            return x(p, () => u() + 1), p;
          }
        }), null), W(() => kt(E, u() === 0 ? "modal-btn modal-btn--primary" : "modal-btn")), E;
      })()
    }), h), be(h, "click", e.onCancel, !0), n;
  })();
}
qe(["click", "keydown", "input"]);
var on = /* @__PURE__ */ D("<div><div>[<!>] visible=<!> mode=</div><div>theme=<!> navDepth=</div><div>palettePin=<!> overlay=");
const sn = `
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
function an(e) {
  const t = document.createElement("div");
  t.setAttribute("id", `rove-host-${e.keyPrefix}`), document.body.appendChild(t);
  const r = t.attachShadow({
    mode: "open"
  }), n = document.createElement("style");
  n.textContent = sn, r.appendChild(n);
  const d = document.createElement("div");
  d.className = "rove-root", r.appendChild(d), t.tabIndex = -1, e.registry.setShadowHost(t);
  const o = window.matchMedia("(prefers-color-scheme: dark)"), h = e.state.meta.theme;
  t.setAttribute("data-theme", h === "system" ? o.matches ? "dark" : "light" : h);
  const l = qt(() => C(cn, Nt(e, {
    shadowHost: t
  })), d);
  return {
    host: t,
    dispose: l
  };
}
function cn(e) {
  const t = window.matchMedia("(prefers-color-scheme: dark)");
  function r() {
    const l = e.state.meta.theme;
    l === "system" ? e.shadowHost.setAttribute("data-theme", t.matches ? "dark" : "light") : e.shadowHost.setAttribute("data-theme", l);
  }
  ce(r);
  const n = () => {
    e.state.meta.theme === "system" && r();
  };
  t.addEventListener("change", n), Ye(() => t.removeEventListener("change", n));
  function d(l) {
    const u = e.state.palette.overlay;
    (u == null ? void 0 : u.type) === "input" && (Ee(e.keyPrefix, "input", u.nodePath.join("."), l), u.item.onChange && u.item.onChange(l), e.set("palette", "overlay", null));
  }
  function o() {
    const l = e.state.palette.overlay;
    ((l == null ? void 0 : l.type) === "form" || (l == null ? void 0 : l.type) === "choice") && l.resolve(null), e.set("palette", "overlay", null);
  }
  function h() {
    e.set("palette", "overlay", null);
  }
  return [C(xr, {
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
  }), C(Or, {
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
  }), C(K, {
    get when() {
      return e.state.palette.overlay !== null;
    },
    get children() {
      return C(Qr, {
        get overlay() {
          return e.state.palette.overlay;
        },
        get keyPrefix() {
          return e.keyPrefix;
        },
        onAccept: d,
        onCancel: o,
        onClose: h
      });
    }
  }), C(K, {
    get when() {
      return Ge();
    },
    get children() {
      var l = on(), u = l.firstChild, E = u.firstChild, m = E.nextSibling, p = m.nextSibling, s = p.nextSibling;
      s.nextSibling;
      var b = u.nextSibling, f = b.firstChild, $ = f.nextSibling;
      $.nextSibling;
      var L = b.nextSibling, T = L.firstChild, B = T.nextSibling;
      return B.nextSibling, l.style.setProperty("position", "fixed"), l.style.setProperty("bottom", "4px"), l.style.setProperty("background", "#000"), l.style.setProperty("color", "#0f0"), l.style.setProperty("font-size", "10px"), l.style.setProperty("font-family", "monospace"), l.style.setProperty("padding", "3px 8px"), l.style.setProperty("z-index", "99999999"), l.style.setProperty("pointer-events", "none"), l.style.setProperty("border-radius", "3px"), l.style.setProperty("border", "1px solid #0f0"), l.style.setProperty("line-height", "1.8"), l.style.setProperty("opacity", "0.95"), x(u, () => e.keyPrefix, m), x(u, () => String(e.state.visible), s), x(u, () => e.state.mode, null), x(b, () => e.state.meta.theme, $), x(b, () => e.state.nav.history.length - 1, null), x(L, () => e.state.meta.palettePin, B), x(L, () => {
        var S;
        return String(((S = e.state.palette.overlay) == null ? void 0 : S.type) ?? "null");
      }, null), W((S) => {
        var w = e.keyPrefix.length <= 4 ? "4px" : "auto", j = e.keyPrefix.length <= 4 ? "auto" : "4px";
        return w !== S.e && ((S.e = w) != null ? l.style.setProperty("left", w) : l.style.removeProperty("left")), j !== S.t && ((S.t = j) != null ? l.style.setProperty("right", j) : l.style.removeProperty("right")), S;
      }, {
        e: void 0,
        t: void 0
      }), l;
    }
  })];
}
function un(e, t) {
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
    t.children && Dt(t.children);
  }
}
function Dt(e) {
  if ("meta" in e)
    throw new Error("Rove: 'meta' is a reserved node key.");
  for (const [t, r] of Object.entries(e))
    un(t, r);
}
function dn(e) {
  if (!e.keyPrefix)
    throw new Error("Rove: 'keyPrefix' is required.");
  Dt(e.tree);
  const t = Bt(e), [r, n] = Ut(t), d = new Xt(), o = ir(e.keyPrefix, n, d), h = { ...e.tree, meta: o };
  let l = lr(h);
  function u() {
    return l;
  }
  function E(w) {
    l = w;
  }
  n("nav", {
    history: [{ key: "", label: "Root", node: h }],
    page: 1,
    totalPages: Math.max(1, Math.ceil(Object.keys(h).length / 9))
  });
  const { host: m, dispose: p } = an({
    state: r,
    set: n,
    registry: d,
    keyPrefix: e.keyPrefix,
    onDestroy: S,
    getIndex: u,
    setIndex: E,
    rootTree: h
  });
  d.registerGlobal(t.globalShortcut, "global-toggle", (w) => {
    var j, Y;
    w.preventDefault(), r.mode === "palette" ? n("visible", !r.visible) : r.visible ? document.activeElement !== m && ((j = m.shadowRoot) == null ? void 0 : j.activeElement) == null ? (((Y = m.shadowRoot) == null ? void 0 : Y.querySelector(
      'input:not([type="hidden"]), textarea, [tabindex="0"]'
    )) ?? m).focus() : n("visible", !1) : (n("visible", !0), requestAnimationFrame(() => {
      var q;
      ((q = m.shadowRoot) == null ? void 0 : q.activeElement) == null && m.focus();
    }));
  });
  const s = (w) => {
    r.mode !== "palette" || !r.visible || w.composedPath().includes(m) || n("visible", !1);
  };
  document.addEventListener("focusin", s, !0), document.addEventListener("mousedown", s, !0), d.registerScoped(t.modeSwapShortcut, "mode-swap", (w) => {
    w.preventDefault();
    const j = r.mode === "palette" ? "dir" : "palette";
    n("mode", j);
  });
  function b() {
    n("visible", !0), requestAnimationFrame(() => {
      var w;
      ((w = m.shadowRoot) == null ? void 0 : w.activeElement) == null && m.focus();
    });
  }
  function f() {
    console.log(`[Rove:${e.keyPrefix}] hide() called — setting visible=false`), n("visible", !1);
  }
  function $() {
    r.visible ? f() : b();
  }
  function L() {
    const w = r.palette.overlay;
    ((w == null ? void 0 : w.type) === "form" || (w == null ? void 0 : w.type) === "choice") && w.resolve(null);
  }
  function T(w, j) {
    var Y;
    for (const q of w)
      if ((q.inputType === "select" || q.inputType === "select-multiple") && !((Y = q.options) != null && Y.length))
        return Promise.reject(new Error(`Rove: prompt field '${q.key}' requires non-empty 'options'.`));
    return L(), new Promise((q) => {
      n("palette", "overlay", { type: "form", title: j == null ? void 0 : j.title, fields: w, resolve: q });
    });
  }
  function B(w, j = ["OK"], Y) {
    return L(), new Promise((q) => {
      n("palette", "overlay", { type: "choice", title: Y == null ? void 0 : Y.title, message: w, choices: j, resolve: q });
    });
  }
  function S() {
    L(), d.destroy(), document.removeEventListener("focusin", s, !0), document.removeEventListener("mousedown", s, !0), p(), m.remove(), Vt(e.keyPrefix);
  }
  return window[`__rove_state_${e.keyPrefix}`] = r, window[`__rove_set_${e.keyPrefix}`] = n, window[`__rove_host_${e.keyPrefix}`] = m, { show: b, hide: f, toggle: $, destroy: S, prompt: T, confirm: B };
}
typeof window < "u" && typeof __USERSCRIPT_BUILD__ < "u" && __USERSCRIPT_BUILD__ && (window.__ROVE__ = { init: dn });
export {
  dn as init
};
