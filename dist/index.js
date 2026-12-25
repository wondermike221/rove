var Rt = Object.defineProperty;
var Ht = (e, t, r) => t in e ? Rt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Ve = (e, t, r) => Ht(e, typeof t != "symbol" ? t + "" : t, r);
import { createStore as $t } from "solid-js/store";
import { delegateEvents as He, template as M, addEventListener as be, insert as b, createComponent as C, effect as W, className as kt, setAttribute as he, memo as pt, use as Re, render as qt, mergeProps as Nt } from "solid-js/web";
import { createSignal as xe, Show as O, For as ye, createEffect as ae, createMemo as ze, onMount as _t, untrack as jt, onCleanup as Fe, Switch as st, Match as se } from "solid-js";
function de(e, t, r) {
  try {
    const n = localStorage.getItem(`${e}.${t}.${r}`);
    return n !== null ? JSON.parse(n) : null;
  } catch {
    return null;
  }
}
function Ce(e, t, r, n) {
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
const Me = {
  mode: "palette",
  palettePin: "top",
  globalShortcut: "Ctrl+`",
  modeSwapShortcut: "Ctrl+Shift+`",
  rememberLastMode: !1,
  theme: "system"
};
function Bt(e) {
  const { keyPrefix: t, defaults: r = {} } = e, n = {
    mode: r.mode ?? Me.mode,
    palettePin: r.palettePin ?? Me.palettePin,
    globalShortcut: r.globalShortcut ?? Me.globalShortcut,
    modeSwapShortcut: r.modeSwapShortcut ?? Me.modeSwapShortcut,
    rememberLastMode: r.rememberLastMode ?? Me.rememberLastMode,
    theme: r.theme ?? Me.theme
  }, u = de(t, "meta", "mode");
  (u === "palette" || u === "dir") && (n.mode = u);
  const i = de(t, "meta", "palettePin");
  (i === "top" || i === "middle" || i === "bottom") && (n.palettePin = i);
  const f = de(t, "meta", "globalShortcut");
  f && (n.globalShortcut = f);
  const l = de(t, "meta", "modeSwapShortcut");
  l && (n.modeSwapShortcut = l);
  const c = de(t, "meta", "rememberLastMode");
  typeof c == "boolean" && (n.rememberLastMode = c);
  const S = de(t, "meta", "theme");
  return (S === "light" || S === "dark" || S === "system") && (n.theme = S), n;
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
  const r = t.split("+"), n = r[r.length - 1], u = r.includes("Ctrl"), i = r.includes("Shift"), f = r.includes("Alt"), l = r.includes("Meta");
  if (e.ctrlKey !== u || e.shiftKey !== i || e.altKey !== f || e.metaKey !== l)
    return !1;
  if (n.length === 1 && /[a-z0-9]/i.test(n))
    return e.key.toLowerCase() === n.toLowerCase();
  const c = Wt[n];
  return c ? e.code === c : e.key === n;
}
class Xt {
  constructor() {
    Ve(this, "entries", /* @__PURE__ */ new Map());
    Ve(this, "shadowHost", null);
    Ve(this, "globalHandler");
    Ve(this, "scopedHandler");
    this.globalHandler = (t) => {
      for (const r of this.entries.values())
        r.scope === "global" && ft(t, r.shortcut) && r.handler(t);
    }, this.scopedHandler = (t) => {
      var u;
      if (!(!this.shadowHost || !(document.activeElement === this.shadowHost || ((u = this.shadowHost.shadowRoot) == null ? void 0 : u.activeElement) != null)))
        for (const i of this.entries.values())
          i.scope === "scoped" && ft(t, i.shortcut) && i.handler(t);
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
const St = (e, t) => e > t ? 1 : e < t ? -1 : 0, it = 1 / 0, lt = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ht = "eexxaacctt", Yt = new RegExp("\\p{P}", "gu"), Ft = "A-Z", Zt = "a-z", Jt = ["en", { numeric: !0, sensitivity: "base" }], De = (e, t, r) => e.replace(Ft, t).replace(Zt, r), vt = {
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
      idx: u,
      chars: i,
      terms: f,
      interLft2: l,
      interLft1: c,
      //	interRgt2,
      //	interRgt1,
      start: S,
      intraIns: m,
      interIns: y,
      cases: s
    } = e;
    return u.map((P, p) => p).sort((P, p) => (
      // most contig chars matched
      i[p] - i[P] || // least char intra-fuzz (most contiguous)
      m[P] - m[p] || // most prefix bounds, boosted by full term matches
      f[p] + l[p] + 0.5 * c[p] - (f[P] + l[P] + 0.5 * c[P]) || // highest density of match (least span)
      //	span[ia] - span[ib] ||
      // highest density of match (least term inter-fuzz)
      y[P] - y[p] || // earliest start of match
      S[P] - S[p] || // case match
      s[p] - s[P] || // alphabetic
      n(t[u[P]], t[u[p]])
    ));
  }
}, ot = (e, t) => t == 0 ? "" : t == 1 ? e + "??" : t == it ? e + "*?" : e + `{0,${t}}?`, gt = "(?:\\b|_)";
function Qe(e) {
  e = Object.assign({}, vt, e);
  let {
    unicode: t,
    interLft: r,
    interRgt: n,
    intraMode: u,
    intraSlice: i,
    intraIns: f,
    intraSub: l,
    intraTrn: c,
    intraDel: S,
    intraContr: m,
    intraSplit: y,
    interSplit: s,
    intraBound: P,
    interBound: p,
    intraChars: k,
    toUpper: L,
    toLower: I,
    compare: K
  } = e;
  f ?? (f = u), l ?? (l = u), c ?? (c = u), S ?? (S = u), K ?? (K = typeof Intl > "u" ? St : new Intl.Collator(...Jt).compare);
  let _ = e.letters ?? e.alpha;
  if (_ != null) {
    let A = L(_), N = I(_);
    s = De(s, A, N), y = De(y, A, N), p = De(p, A, N), P = De(P, A, N), k = De(k, A, N), m = De(m, A, N);
  }
  let w = t ? "u" : "";
  const j = '".+?"', Y = new RegExp(j, "gi" + w), H = new RegExp(`(?:\\s+|^)-(?:${k}+|${j})`, "gi" + w);
  let { intraRules: te } = e;
  te == null && (te = (A) => {
    let N = vt.intraSlice, B = 0, U = 0, z = 0, R = 0;
    if (/[^\d]/.test(A)) {
      let o = A.length;
      o <= 4 ? o >= 3 && (z = Math.min(c, 1), o == 4 && (B = Math.min(f, 1))) : (N = i, B = f, U = l, z = c, R = S);
    }
    return {
      intraSlice: N,
      intraIns: B,
      intraSub: U,
      intraTrn: z,
      intraDel: R
    };
  });
  let ce = !!y, pe = new RegExp(y, "g" + w), Oe = new RegExp(s, "g" + w), et = new RegExp("^" + s + "|" + s + "$", "g" + w), Ke = new RegExp(m, "gi" + w);
  const ue = (A, N = !1) => {
    let B = [];
    A = A.replace(Y, (z) => (B.push(z), ht)), A = A.replace(et, ""), N || (A = I(A)), ce && (A = A.replace(pe, (z) => z[0] + " " + z[1]));
    let U = 0;
    return A.split(Oe).filter((z) => z != "").map((z) => z === ht ? B[U++] : z);
  }, Ue = /[^\d]+|\d+/g, qe = (A, N = 0, B = !1) => {
    let U = ue(A);
    if (U.length == 0)
      return [];
    let z = Array(U.length).fill("");
    U = U.map((a, h) => a.replace(Ke, (T) => (z[h] = T, "")));
    let R;
    if (u == 1)
      R = U.map((a, h) => {
        if (a[0] === '"')
          return lt(a.slice(1, -1));
        let T = "";
        for (let x of a.matchAll(Ue)) {
          let g = x[0], {
            intraSlice: $,
            intraIns: D,
            intraSub: E,
            intraTrn: q,
            intraDel: V
          } = te(g);
          if (D + E + q + V == 0)
            T += g + z[h];
          else {
            let [G, Q] = $, ee = g.slice(0, G), ve = g.slice(Q), re = g.slice(G, Q);
            D == 1 && ee.length == 1 && ee != re[0] && (ee += "(?!" + ee + ")");
            let we = re.length, ge = [g];
            if (E)
              for (let X = 0; X < we; X++)
                ge.push(ee + re.slice(0, X) + k + re.slice(X + 1) + ve);
            if (q)
              for (let X = 0; X < we - 1; X++)
                re[X] != re[X + 1] && ge.push(ee + re.slice(0, X) + re[X + 1] + re[X] + re.slice(X + 2) + ve);
            if (V)
              for (let X = 0; X < we; X++)
                ge.push(ee + re.slice(0, X + 1) + "?" + re.slice(X + 1) + ve);
            if (D) {
              let X = ot(k, 1);
              for (let $e = 0; $e < we; $e++)
                ge.push(ee + re.slice(0, $e) + X + re.slice($e) + ve);
            }
            T += "(?:" + ge.join("|") + ")" + z[h];
          }
        }
        return T;
      });
    else {
      let a = ot(k, f);
      N == 2 && f > 0 && (a = ")(" + a + ")("), R = U.map((h, T) => h[0] === '"' ? lt(h.slice(1, -1)) : h.split("").map((x, g, $) => (f == 1 && g == 0 && $.length > 1 && x != $[g + 1] && (x += "(?!" + x + ")"), x)).join(a) + z[T]);
    }
    let o = r == 2 ? gt : "", d = n == 2 ? gt : "", v = d + ot(e.interChars, e.interIns) + o;
    return N > 0 ? B ? R = o + "(" + R.join(")" + d + "|" + o + "(") + ")" + d : (R = "(" + R.join(")(" + v + ")(") + ")", R = "(.??" + o + ")" + R + "(" + d + ".*)") : (R = R.join(v), R = o + R + d), [new RegExp(R, "i" + w), U, z];
  }, Pe = (A, N, B) => {
    let [U] = qe(N);
    if (U == null)
      return null;
    let z = [];
    if (B != null)
      for (let R = 0; R < B.length; R++) {
        let o = B[R];
        U.test(A[o]) && z.push(o);
      }
    else
      for (let R = 0; R < A.length; R++)
        U.test(A[R]) && z.push(R);
    return z;
  };
  let Ge = !!P, Te = new RegExp(p, w), Ie = new RegExp(P, w);
  const We = (A, N, B) => {
    let [U, z, R] = qe(B, 1), o = ue(B, !0), [d] = qe(B, 2), v = z.length, a = Array(v), h = Array(v);
    for (let E = 0; E < v; E++) {
      let q = z[E], V = o[E], G = q[0] == '"' ? q.slice(1, -1) : q + R[E], Q = V[0] == '"' ? V.slice(1, -1) : V + R[E];
      a[E] = G, h[E] = Q;
    }
    let T = A.length, x = Array(T).fill(0), g = {
      // idx in haystack
      idx: Array(T),
      // start of match
      start: x.slice(),
      // length of match
      //	span: field.slice(),
      // contiguous chars matched
      chars: x.slice(),
      // case matched in term (via term.includes(match))
      cases: x.slice(),
      // contiguous (no fuzz) and bounded terms (intra=0, lft2/1, rgt2/1)
      // excludes terms that are contiguous but have < 2 bounds (substrings)
      terms: x.slice(),
      // cumulative length of unmatched chars (fuzz) within span
      interIns: x.slice(),
      // between terms
      intraIns: x.slice(),
      // within terms
      // interLft/interRgt counters
      interLft2: x.slice(),
      interRgt2: x.slice(),
      interLft1: x.slice(),
      interRgt1: x.slice(),
      ranges: Array(T)
    }, $ = r == 1 || n == 1, D = 0;
    for (let E = 0; E < A.length; E++) {
      let q = N[A[E]], V = q.match(U), G = V.index + V[1].length, Q = G, ee = !1, ve = 0, re = 0, we = 0, ge = 0, X = 0, $e = 0, at = 0, ct = 0, ut = 0, ke = [];
      for (let F = 0, J = 2; F < v; F++, J += 2) {
        let me = I(V[J]), le = a[F], rt = h[F], oe = le.length, ie = me.length, ne = me == le;
        if (V[J] == rt && at++, !ne && V[J + 1].length >= oe) {
          let Z = I(V[J + 1]).indexOf(le);
          Z > -1 && (ke.push(Q, ie, Z, oe), Q += Ne(V, J, Z, oe), me = le, ie = oe, ne = !0, F == 0 && (G = Q));
        }
        if ($ || ne) {
          let Z = Q - 1, fe = Q + ie, _e = !1, je = !1;
          if (Z == -1 || Te.test(q[Z]))
            ne && ve++, _e = !0;
          else {
            if (r == 2) {
              ee = !0;
              break;
            }
            if (Ge && Ie.test(q[Z] + q[Z + 1]))
              ne && re++, _e = !0;
            else if (r == 1) {
              let Ye = V[J + 1], Le = Q + ie;
              if (Ye.length >= oe) {
                let Se = 0, Ae = !1, zt = new RegExp(le, "ig" + w), dt;
                for (; dt = zt.exec(Ye); ) {
                  Se = dt.index;
                  let yt = Le + Se, nt = yt - 1;
                  if (nt == -1 || Te.test(q[nt])) {
                    ve++, Ae = !0;
                    break;
                  } else if (Ie.test(q[nt] + q[yt])) {
                    re++, Ae = !0;
                    break;
                  }
                }
                Ae && (_e = !0, ke.push(Q, ie, Se, oe), Q += Ne(V, J, Se, oe), me = le, ie = oe, ne = !0, F == 0 && (G = Q));
              }
              if (!_e) {
                ee = !0;
                break;
              }
            }
          }
          if (fe == q.length || Te.test(q[fe]))
            ne && we++, je = !0;
          else {
            if (n == 2) {
              ee = !0;
              break;
            }
            if (Ge && Ie.test(q[fe - 1] + q[fe]))
              ne && ge++, je = !0;
            else if (n == 1) {
              ee = !0;
              break;
            }
          }
          ne && (X += oe, _e && je && $e++);
        }
        if (ie > oe && (ut += ie - oe), F > 0 && (ct += V[J - 1].length), !e.intraFilt(le, me, Q)) {
          ee = !0;
          break;
        }
        F < v - 1 && (Q += ie + V[J + 1].length);
      }
      if (!ee) {
        g.idx[D] = A[E], g.interLft2[D] = ve, g.interLft1[D] = re, g.interRgt2[D] = we, g.interRgt1[D] = ge, g.chars[D] = X, g.terms[D] = $e, g.cases[D] = at, g.interIns[D] = ct, g.intraIns[D] = ut, g.start[D] = G;
        let F = q.match(d), J = F.index + F[1].length, me = ke.length, le = me > 0 ? 0 : 1 / 0, rt = me - 4;
        for (let Z = 2; Z < F.length; ) {
          let fe = F[Z].length;
          if (le <= rt && ke[le] == J) {
            let _e = ke[le + 1], je = ke[le + 2], Ye = ke[le + 3], Le = Z, Se = "";
            for (let Ae = 0; Ae < _e; Le++)
              Se += F[Le], Ae += F[Le].length;
            F.splice(Z, Le - Z, Se), J += Ne(F, Z, je, Ye), le += 4;
          } else
            J += fe, Z++;
        }
        J = F.index + F[1].length;
        let oe = g.ranges[D] = [], ie = J, ne = J;
        for (let Z = 2; Z < F.length; Z++) {
          let fe = F[Z].length;
          J += fe, Z % 2 == 0 ? ne = J : fe > 0 && (oe.push(ie, ne), ie = ne = J);
        }
        ne > ie && oe.push(ie, ne), D++;
      }
    }
    if (D < A.length)
      for (let E in g)
        g[E] = g[E].slice(0, D);
    return g;
  }, Ne = (A, N, B, U) => {
    let z = A[N] + A[N + 1].slice(0, B);
    return A[N - 1] += z, A[N] = A[N + 1].slice(B, B + U), A[N + 1] = A[N + 1].slice(B + U), z.length;
  }, tt = 5, Xe = (A, N, B, U = 1e3, z) => {
    B = B ? B === !0 ? tt : B : 0;
    let R = null, o = null, d = [];
    N = N.replace(H, (g) => {
      let $ = g.trim().slice(1);
      return $ = $[0] === '"' ? lt($.slice(1, -1)) : $.replace(Yt, ""), $ != "" && d.push($), "";
    });
    let v = ue(N), a;
    if (d.length > 0) {
      if (a = new RegExp(d.join("|"), "i" + w), v.length == 0) {
        let g = [];
        for (let $ = 0; $ < A.length; $++)
          a.test(A[$]) || g.push($);
        return [g, null, null];
      }
    } else if (v.length == 0)
      return [null, null, null];
    if (B > 0) {
      let g = ue(N);
      if (g.length > 1) {
        let $ = g.slice().sort((E, q) => q.length - E.length);
        for (let E = 0; E < $.length; E++) {
          if ((z == null ? void 0 : z.length) == 0)
            return [[], null, null];
          z = Pe(A, $[E], z);
        }
        if (g.length > B)
          return [z, null, null];
        R = Et(g).map((E) => E.join(" ")), o = [];
        let D = /* @__PURE__ */ new Set();
        for (let E = 0; E < R.length; E++)
          if (D.size < z.length) {
            let q = z.filter((G) => !D.has(G)), V = Pe(A, R[E], q);
            for (let G = 0; G < V.length; G++)
              D.add(V[G]);
            o.push(V);
          } else
            o.push([]);
      }
    }
    R == null && (R = [N], o = [(z == null ? void 0 : z.length) > 0 ? z : Pe(A, N)]);
    let h = null, T = null;
    if (d.length > 0 && (o = o.map((g) => g.filter(($) => !a.test(A[$])))), o.reduce((g, $) => g + $.length, 0) <= U) {
      h = {}, T = [];
      for (let g = 0; g < o.length; g++) {
        let $ = o[g];
        if ($ == null || $.length == 0)
          continue;
        let D = R[g], E = We($, A, D), q = e.sort(E, A, D, K);
        if (g > 0)
          for (let V = 0; V < q.length; V++)
            q[V] += T.length;
        for (let V in E)
          h[V] = (h[V] ?? []).concat(E[V]);
        T = T.concat(q);
      }
    }
    return [
      [].concat(...o),
      h,
      T
    ];
  };
  return {
    search: (...A) => Xe(...A),
    split: ue,
    filter: Pe,
    info: We,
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
  for (let i in e)
    e[i].split("").forEach((f) => {
      r += f, t[f] = i;
    });
  let n = new RegExp(`[${r}]`, "g"), u = (i) => t[i];
  return (i) => {
    if (typeof i == "string")
      return i.replace(n, u);
    let f = Array(i.length);
    for (let l = 0; l < i.length; l++)
      f[l] = i[l].replace(n, u);
    return f;
  };
})();
function Et(e) {
  e = e.slice();
  let t = e.length, r = [e.slice()], n = new Array(t).fill(0), u = 1, i, f;
  for (; u < t; )
    n[u] < u ? (i = u % 2 && n[u], f = e[u], e[u] = e[i], e[i] = f, ++n[u], u = 1, r.push(e.slice())) : (n[u] = 0, ++u);
  return r;
}
const er = (e, t) => t ? `<mark>${e}</mark>` : e, tr = (e, t) => e + t;
function rr(e, t, r = er, n = "", u = tr) {
  n = u(n, r(e.substring(0, t[0]), !1)) ?? n;
  for (let i = 0; i < t.length; i += 2) {
    let f = t[i], l = t[i + 1];
    n = u(n, r(e.substring(f, l), !0)) ?? n, i < t.length - 3 && (n = u(n, r(e.substring(t[i + 1], t[i + 2]), !1)) ?? n);
  }
  return n = u(n, r(e.substring(t[t.length - 1]), !1)) ?? n, n;
}
Qe.latinize = Qt;
Qe.permute = (e) => Et([...Array(e.length).keys()]).sort((r, n) => {
  for (let u = 0; u < r.length; u++)
    if (r[u] != n[u])
      return r[u] - n[u];
  return 0;
}).map((r) => r.map((n) => e[n]));
Qe.highlight = rr;
const nr = new Qe({ intraMode: 1 });
function Ze(e, t, r, n, u) {
  for (const [i, f] of Object.entries(e))
    if (f.type === "directory" && f.children && !f.load)
      Ze(
        f.children,
        [...t, i],
        [...r, f.label],
        n,
        u
      );
    else if (f.type === "directory" && f.load && f.children)
      Ze(
        f.children,
        [...t, i],
        [...r, f.label],
        n,
        u
      );
    else {
      const l = "label" in f ? f.label : i, c = r.length > 0 ? `${r.join(" > ")} > ${l}` : l;
      n.push(c), u.push({
        item: f,
        key: i,
        path: [...t, i],
        pathLabels: [...r],
        score: 0,
        ranges: []
      });
    }
}
function lr(e) {
  const t = [], r = [];
  return Ze(e, [], [], t, r), { haystack: t, items: r };
}
function or(e, t) {
  if (!t.trim()) return [];
  const [r, n, u] = nr.search(e.haystack, t);
  return !r || !n || !u ? [] : u.map((i) => {
    const f = r[i], l = e.items[f], c = n.ranges[i], S = [];
    for (let m = 0; m < c.length; m += 2)
      S.push([c[m], c[m + 1]]);
    return {
      ...l,
      score: n.idx[i],
      ranges: S
    };
  });
}
function mt(e, t, r, n) {
  const u = (l) => l.length > r.length && r.every((c, S) => l[S] === c), i = [], f = [];
  return e.items.forEach((l, c) => {
    u(l.path) || (f.push(l), i.push(e.haystack[c]));
  }), Ze(t, r, n, i, f), { haystack: i, items: f };
}
function ir(e, t, r) {
  function n(u, i, f, l) {
    return {
      type: "input",
      label: u,
      inputType: i,
      options: l == null ? void 0 : l.options,
      storageKey: `${e}.meta.${f}`,
      onChange: (c) => {
        Ce(e, "meta", f, c), l != null && l.onChange && l.onChange(c), Gt(t, { [f]: c });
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
        onChange: (u) => {
          r.updateShortcut("global-toggle", u);
        }
      }),
      "swap-key": n("Mode Swap Shortcut", "text", "modeSwapShortcut", {
        onChange: (u) => {
          r.updateShortcut("mode-swap", u);
        }
      })
    }
  };
}
const [Be, vn] = xe(!1);
var sr = /* @__PURE__ */ M("<div class=result-path>"), ar = /* @__PURE__ */ M("<div role=option><span class=result-label>"), cr = /* @__PURE__ */ M("<mark class=result-highlight>"), ur = /* @__PURE__ */ M("<span>");
function dr(e, t) {
  const r = [];
  let n = 0;
  for (const [u, i] of t)
    u > n && r.push({
      text: e.slice(n, u),
      highlighted: !1
    }), r.push({
      text: e.slice(u, i),
      highlighted: !0
    }), n = i;
  return n < e.length && r.push({
    text: e.slice(n),
    highlighted: !1
  }), r;
}
function yr(e) {
  const t = () => e.result.item, r = () => "label" in t() ? t().label : "", n = () => e.result.pathLabels.length > 0 ? e.result.pathLabels.join(" › ") : null, u = () => e.result.ranges.length > 0 ? dr(r(), e.result.ranges) : [{
    text: r(),
    highlighted: !1
  }];
  return (() => {
    var i = ar(), f = i.firstChild;
    return be(i, "click", e.onActivate, !0), i.style.setProperty("padding", "8px 14px"), i.style.setProperty("cursor", "pointer"), b(i, C(O, {
      get when() {
        return n();
      },
      get children() {
        var l = sr();
        return l.style.setProperty("font-size", "11px"), l.style.setProperty("color", "var(--rove-text-dim)"), l.style.setProperty("margin-bottom", "2px"), b(l, n), l;
      }
    }), f), b(f, C(ye, {
      get each() {
        return u();
      },
      children: (l) => l.highlighted ? (() => {
        var c = cr();
        return c.style.setProperty("background", "var(--rove-accent)"), c.style.setProperty("color", "var(--rove-bg)"), c.style.setProperty("border-radius", "2px"), c.style.setProperty("padding", "0 1px"), b(c, () => l.text), c;
      })() : (() => {
        var c = ur();
        return b(c, () => l.text), c;
      })()
    })), W((l) => {
      var c = `palette-result${e.selected ? " palette-result--selected" : ""}`, S = e.selected, m = e.selected ? "var(--rove-selected)" : "transparent";
      return c !== l.e && kt(i, l.e = c), S !== l.t && he(i, "aria-selected", l.t = S), m !== l.a && ((l.a = m) != null ? i.style.setProperty("background", m) : i.style.removeProperty("background")), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), i;
  })();
}
He(["click"]);
var pr = /* @__PURE__ */ M("<div>P[<!>] vis=<!> eph="), fr = /* @__PURE__ */ M("<div>DEBUG: palette mounted [<!>] pin="), hr = /* @__PURE__ */ M("<div><span>Select: </span><span>Esc to cancel"), vr = /* @__PURE__ */ M("<div>No options match"), xt = /* @__PURE__ */ M("<div id=palette-results role=listbox>"), gr = /* @__PURE__ */ M('<div class=palette-container role=combobox aria-haspopup=listbox><div class=palette-input-row><input type=text class=palette-input aria-autocomplete=list aria-controls=palette-results><button class=palette-mode-btn aria-label="Switch to directory view"title="Switch to directory view">☰</button></div><div role=status aria-live=polite aria-atomic=true>'), mr = /* @__PURE__ */ M("<div role=option>");
function xr(e) {
  let t, r;
  const [n, u] = xe(null);
  ae(() => {
    y() || u(null);
  }), ae(() => {
    y() && e.state.palette.overlay === null && (t == null || t.focus());
  }), ae(() => {
    if (n()) return;
    const s = e.state.palette.query, P = s ? or(e.getIndex(), s) : [];
    e.set("palette", (p) => ({
      ...p,
      results: P,
      selectedIndex: 0
    }));
  });
  const i = ze(() => {
    const s = n();
    if (!s) return [];
    const P = e.state.palette.query.toLowerCase();
    return P ? s.options.filter(({
      key: p,
      item: k
    }) => ("label" in k ? k.label : p).toLowerCase().includes(P)) : s.options;
  });
  function f(s) {
    const P = s.target.value;
    e.set("palette", "query", P), u((p) => p ? {
      ...p,
      selectedIndex: 0
    } : null);
  }
  function l(s) {
    const P = n();
    if (P) {
      const L = i();
      if (s.key === "ArrowDown")
        s.preventDefault(), u((I) => I ? {
          ...I,
          selectedIndex: Math.min(I.selectedIndex + 1, L.length - 1)
        } : null);
      else if (s.key === "ArrowUp")
        s.preventDefault(), u((I) => I ? {
          ...I,
          selectedIndex: Math.max(I.selectedIndex - 1, 0)
        } : null);
      else if (s.key === "Enter") {
        s.preventDefault();
        const I = L[P.selectedIndex];
        I && c(I);
      } else s.key === "Escape" && (s.preventDefault(), u(null), e.set("palette", "query", ""));
      return;
    }
    const {
      results: p,
      selectedIndex: k
    } = e.state.palette;
    if (s.key === "ArrowDown")
      s.preventDefault(), e.set("palette", "selectedIndex", Math.min(k + 1, p.length - 1));
    else if (s.key === "ArrowUp")
      s.preventDefault(), e.set("palette", "selectedIndex", Math.max(k - 1, 0));
    else if (s.key === "Enter") {
      s.preventDefault();
      const L = p[k];
      L && S(L);
    } else s.key === "Escape" && (s.preventDefault(), e.state.palette.query ? e.set("palette", "query", "") : e.set("visible", !1));
  }
  function c(s) {
    var p;
    const P = n();
    (p = P == null ? void 0 : P.onSelect) == null || p.call(P, s.key, s.item), u(null), e.set("palette", (k) => ({
      ...k,
      query: "",
      results: [],
      selectedIndex: 0
    }));
  }
  function S(s) {
    const P = s.item;
    if (P.type === "action")
      P.action(), e.set("palette", (p) => ({
        ...p,
        query: "",
        results: [],
        selectedIndex: 0
      })), requestAnimationFrame(() => {
        e.state.palette.overlay === null && (t == null || t.focus());
      });
    else if (P.type === "input") {
      const p = de(e.keyPrefix, "input", s.path.join(".")), k = p !== null ? {
        ...P,
        defaultValue: p
      } : P;
      e.set("palette", (L) => ({
        ...L,
        query: "",
        results: [],
        selectedIndex: 0,
        overlay: {
          type: "input",
          item: k,
          nodeKey: s.key,
          nodePath: s.path
        }
      }));
    } else if (P.type === "directory" && P.load) {
      const p = P;
      if (p.children && p.cache !== !1) {
        const k = mt(e.getIndex(), p.children, s.path, s.pathLabels);
        e.setIndex(k);
        const L = Object.entries(p.children).map(([I, K]) => ({
          item: K,
          key: I,
          path: [...s.path, I],
          pathLabels: [...s.pathLabels, p.label],
          score: 0,
          ranges: []
        }));
        e.set("palette", (I) => ({
          ...I,
          query: "",
          results: L,
          selectedIndex: 0
        })), requestAnimationFrame(() => {
          e.state.palette.overlay === null && (t == null || t.focus());
        });
      } else {
        const k = p.load;
        let L = !1;
        e.set("palette", "overlay", {
          type: "loading",
          label: p.label,
          cancel: () => {
            L = !0;
          }
        }), k().then((I) => {
          if (L) return;
          p.cache !== !1 && (p.children = I), e.set("palette", "overlay", null);
          const K = mt(e.getIndex(), I, s.path, s.pathLabels);
          e.setIndex(K);
          const _ = Object.entries(I).map(([w, j]) => ({
            item: j,
            key: w,
            path: [...s.path, w],
            pathLabels: [...s.pathLabels, p.label],
            score: 0,
            ranges: []
          }));
          e.set("palette", (w) => ({
            ...w,
            query: "",
            results: _,
            selectedIndex: 0
          })), requestAnimationFrame(() => {
            e.state.palette.overlay === null && (t == null || t.focus());
          });
        }).catch((I) => {
          e.set("palette", "overlay", {
            type: "error",
            message: I instanceof Error ? I.message : "Load failed."
          });
        });
      }
    } else if (P.type === "select") {
      const p = P, k = (L) => {
        const I = L.map((K) => ({
          key: K,
          item: {
            type: "action",
            label: K,
            action: () => {
              p.onSelect(K);
            }
          }
        }));
        u({
          options: I,
          label: p.label,
          selectedIndex: 0
        }), e.set("palette", (K) => ({
          ...K,
          query: "",
          results: [],
          selectedIndex: 0
        }));
      };
      if (p.options)
        k(p.options);
      else if (p.load) {
        let L = !1;
        e.set("palette", "overlay", {
          type: "loading",
          label: p.label,
          cancel: () => {
            L = !0;
          }
        }), p.load().then((I) => {
          L || (e.set("palette", "overlay", null), k(I));
        }).catch((I) => {
          e.set("palette", "overlay", {
            type: "error",
            message: I instanceof Error ? I.message : "Load failed."
          });
        });
      }
    }
  }
  const m = () => e.state.meta.palettePin, y = ze(() => e.state.visible && e.state.mode === "palette");
  return ae(() => {
    Be() && console.log(`[Rove:Palette:${e.keyPrefix}] visible=${y()}`);
  }), [C(O, {
    get when() {
      return Be();
    },
    get children() {
      var s = pr(), P = s.firstChild, p = P.nextSibling, k = p.nextSibling, L = k.nextSibling;
      return L.nextSibling, s.style.setProperty("position", "fixed"), s.style.setProperty("top", "8px"), s.style.setProperty("color", "#fff"), s.style.setProperty("font-size", "10px"), s.style.setProperty("font-family", "monospace"), s.style.setProperty("padding", "3px 10px"), s.style.setProperty("border-radius", "20px"), s.style.setProperty("z-index", "99999999"), s.style.setProperty("pointer-events", "none"), s.style.setProperty("line-height", "1.6"), b(s, () => e.keyPrefix, p), b(s, () => String(y()), L), b(s, (() => {
        var I = pt(() => !!n());
        return () => I() ? n().label : "none";
      })(), null), W((I) => {
        var K = e.keyPrefix.length <= 4 ? "8px" : "auto", _ = e.keyPrefix.length <= 4 ? "auto" : "8px", w = y() ? "#00c853" : "#c62828";
        return K !== I.e && ((I.e = K) != null ? s.style.setProperty("left", K) : s.style.removeProperty("left")), _ !== I.t && ((I.t = _) != null ? s.style.setProperty("right", _) : s.style.removeProperty("right")), w !== I.a && ((I.a = w) != null ? s.style.setProperty("background", w) : s.style.removeProperty("background")), I;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), s;
    }
  }), C(O, {
    get when() {
      return y();
    },
    get children() {
      var s = gr(), P = s.firstChild, p = P.firstChild, k = p.nextSibling, L = P.nextSibling;
      s.style.setProperty("position", "fixed"), s.style.setProperty("left", "50%"), s.style.setProperty("width", "50vw"), s.style.setProperty("max-width", "700px"), s.style.setProperty("min-width", "300px"), s.style.setProperty("z-index", "var(--rove-z-index)"), s.style.setProperty("background", "var(--rove-bg)"), s.style.setProperty("border", "1px solid var(--rove-border)"), s.style.setProperty("border-radius", "var(--rove-border-radius)"), s.style.setProperty("box-shadow", "var(--rove-shadow)"), he(s, "aria-expanded", !0), b(s, C(O, {
        get when() {
          return Be();
        },
        get children() {
          var _ = fr(), w = _.firstChild, j = w.nextSibling;
          return j.nextSibling, _.style.setProperty("background", "red"), _.style.setProperty("color", "white"), _.style.setProperty("font-size", "10px"), _.style.setProperty("padding", "2px 6px"), _.style.setProperty("font-family", "monospace"), b(_, () => e.keyPrefix, j), b(_, m, null), _;
        }
      }), P), b(s, C(O, {
        get when() {
          return n() !== null;
        },
        get children() {
          var _ = hr(), w = _.firstChild;
          w.firstChild;
          var j = w.nextSibling;
          return _.style.setProperty("padding", "6px 14px"), _.style.setProperty("font-size", "11px"), _.style.setProperty("color", "var(--rove-accent)"), _.style.setProperty("background", "var(--rove-selected)"), _.style.setProperty("display", "flex"), _.style.setProperty("align-items", "center"), _.style.setProperty("gap", "6px"), w.style.setProperty("font-weight", "600"), b(w, () => n().label, null), j.style.setProperty("color", "var(--rove-text-dim)"), j.style.setProperty("margin-left", "auto"), _;
        }
      }), P), P.style.setProperty("display", "flex"), P.style.setProperty("align-items", "center"), p.$$keydown = l, p.$$input = f;
      var I = t;
      typeof I == "function" ? Re(I, p) : t = p, p.style.setProperty("flex", "1"), p.style.setProperty("padding", "10px 14px"), p.style.setProperty("border", "none"), p.style.setProperty("background", "transparent"), p.style.setProperty("color", "var(--rove-text)"), p.style.setProperty("font-size", "16px"), p.style.setProperty("outline", "none"), p.style.setProperty("min-width", "0"), k.$$click = () => e.set("mode", "dir"), k.style.setProperty("background", "none"), k.style.setProperty("border", "none"), k.style.setProperty("border-left", "1px solid var(--rove-border)"), k.style.setProperty("cursor", "pointer"), k.style.setProperty("color", "var(--rove-text-dim)"), k.style.setProperty("padding", "0 14px"), k.style.setProperty("font-size", "15px"), k.style.setProperty("line-height", "1"), k.style.setProperty("align-self", "stretch"), k.style.setProperty("display", "flex"), k.style.setProperty("align-items", "center");
      var K = r;
      return typeof K == "function" ? Re(K, L) : r = L, L.style.setProperty("position", "absolute"), L.style.setProperty("width", "1px"), L.style.setProperty("height", "1px"), L.style.setProperty("overflow", "hidden"), L.style.setProperty("clip", "rect(0,0,0,0)"), L.style.setProperty("white-space", "nowrap"), b(L, (() => {
        var _ = pt(() => !!n());
        return () => _() ? `${i().length} options` : e.state.palette.results.length > 0 ? `${e.state.palette.results.length} results` : e.state.palette.query ? "No results" : "";
      })()), b(s, C(O, {
        get when() {
          return n() !== null;
        },
        get children() {
          var _ = xt();
          return _.style.setProperty("max-height", "50vh"), _.style.setProperty("overflow-y", "auto"), _.style.setProperty("border-top", "1px solid var(--rove-border)"), b(_, C(ye, {
            get each() {
              return i();
            },
            children: (w, j) => {
              const Y = () => {
                var H;
                return j() === (((H = n()) == null ? void 0 : H.selectedIndex) ?? -1);
              };
              return (() => {
                var H = mr();
                return H.addEventListener("mouseleave", (te) => {
                  te.currentTarget.style.background = Y() ? "var(--rove-selected)" : "";
                }), H.addEventListener("mouseenter", (te) => {
                  Y() || (te.currentTarget.style.background = "var(--rove-hover)");
                }), H.$$click = () => c(w), H.style.setProperty("display", "flex"), H.style.setProperty("align-items", "center"), H.style.setProperty("padding", "8px 14px"), H.style.setProperty("cursor", "pointer"), H.style.setProperty("color", "var(--rove-text)"), H.style.setProperty("font-size", "14px"), b(H, () => "label" in w.item ? w.item.label : w.key), W((te) => {
                  var ce = Y(), pe = Y() ? "var(--rove-selected)" : "transparent";
                  return ce !== te.e && he(H, "aria-selected", te.e = ce), pe !== te.t && ((te.t = pe) != null ? H.style.setProperty("background", pe) : H.style.removeProperty("background")), te;
                }, {
                  e: void 0,
                  t: void 0
                }), H;
              })();
            }
          }), null), b(_, C(O, {
            get when() {
              return i().length === 0;
            },
            get children() {
              var w = vr();
              return w.style.setProperty("padding", "8px 14px"), w.style.setProperty("color", "var(--rove-text-dim)"), w.style.setProperty("font-size", "13px"), w;
            }
          }), null), _;
        }
      }), null), b(s, C(O, {
        get when() {
          return n() === null;
        },
        get children() {
          var _ = xt();
          return _.style.setProperty("max-height", "50vh"), _.style.setProperty("overflow-y", "auto"), b(_, C(ye, {
            get each() {
              return e.state.palette.results;
            },
            children: (w, j) => C(yr, {
              result: w,
              get selected() {
                return j() === e.state.palette.selectedIndex;
              },
              onActivate: () => S(w)
            })
          })), W((w) => (w = e.state.palette.results.length > 0 ? "1px solid var(--rove-border)" : "none") != null ? _.style.setProperty("border-top", w) : _.style.removeProperty("border-top")), _;
        }
      }), null), W((_) => {
        var w = m() === "top" ? "0" : m() === "middle" ? "50%" : "auto", j = m() === "bottom" ? "0" : "auto", Y = m() === "middle" ? "translate(-50%, -50%)" : "translateX(-50%)", H = n() ? "Filter…" : "Search…";
        return w !== _.e && ((_.e = w) != null ? s.style.setProperty("top", w) : s.style.removeProperty("top")), j !== _.t && ((_.t = j) != null ? s.style.setProperty("bottom", j) : s.style.removeProperty("bottom")), Y !== _.a && ((_.a = Y) != null ? s.style.setProperty("transform", Y) : s.style.removeProperty("transform")), H !== _.o && he(p, "placeholder", _.o = H), _;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), W(() => p.value = e.state.palette.query), s;
    }
  })];
}
He(["input", "keydown", "click"]);
var br = /* @__PURE__ */ M("<span>Select"), Pr = /* @__PURE__ */ M('<div class=titlebar role=toolbar><button class=titlebar-btn aria-label="Go back">←</button><span class=titlebar-title><span></span></span><button class=titlebar-btn aria-label="Switch to palette view"title="Switch to palette view">⌕</button><button class=titlebar-btn aria-label="Reset window position"title="Reset position">□</button><button class=titlebar-btn aria-label=Close>×');
function wr(e) {
  return (() => {
    var t = Pr(), r = t.firstChild, n = r.nextSibling, u = n.firstChild, i = n.nextSibling, f = i.nextSibling, l = f.nextSibling;
    return be(t, "mousedown", e.onDragStart, !0), t.style.setProperty("display", "flex"), t.style.setProperty("align-items", "center"), t.style.setProperty("padding", "6px 8px"), t.style.setProperty("background", "var(--rove-surface)"), t.style.setProperty("border-bottom", "1px solid var(--rove-border)"), t.style.setProperty("cursor", "move"), t.style.setProperty("user-select", "none"), t.style.setProperty("gap", "6px"), r.$$mousedown = (c) => c.stopPropagation(), r.$$click = (c) => {
      c.stopPropagation(), e.onBack();
    }, r.style.setProperty("background", "none"), r.style.setProperty("border", "none"), r.style.setProperty("font-size", "14px"), r.style.setProperty("padding", "2px 6px"), n.style.setProperty("flex", "1"), n.style.setProperty("display", "flex"), n.style.setProperty("align-items", "center"), n.style.setProperty("justify-content", "center"), n.style.setProperty("gap", "6px"), n.style.setProperty("overflow", "hidden"), n.style.setProperty("font-weight", "500"), n.style.setProperty("font-size", "13px"), n.style.setProperty("color", "var(--rove-text)"), b(n, C(O, {
      get when() {
        return e.ephemeral;
      },
      get children() {
        var c = br();
        return c.style.setProperty("font-size", "10px"), c.style.setProperty("font-weight", "600"), c.style.setProperty("color", "var(--rove-accent)"), c.style.setProperty("background", "var(--rove-selected)"), c.style.setProperty("padding", "1px 6px"), c.style.setProperty("border-radius", "10px"), c.style.setProperty("white-space", "nowrap"), c.style.setProperty("flex-shrink", "0"), c;
      }
    }), u), u.style.setProperty("overflow", "hidden"), u.style.setProperty("text-overflow", "ellipsis"), u.style.setProperty("white-space", "nowrap"), b(u, () => e.title), i.$$mousedown = (c) => c.stopPropagation(), i.$$click = (c) => {
      c.stopPropagation(), e.onModeSwap();
    }, i.style.setProperty("background", "none"), i.style.setProperty("border", "none"), i.style.setProperty("cursor", "pointer"), i.style.setProperty("color", "var(--rove-text-dim)"), i.style.setProperty("font-size", "14px"), i.style.setProperty("padding", "2px 6px"), f.$$mousedown = (c) => c.stopPropagation(), f.$$click = (c) => {
      c.stopPropagation(), e.onReset();
    }, f.style.setProperty("background", "none"), f.style.setProperty("border", "none"), f.style.setProperty("cursor", "pointer"), f.style.setProperty("color", "var(--rove-text-dim)"), f.style.setProperty("font-size", "12px"), f.style.setProperty("padding", "2px 6px"), l.$$mousedown = (c) => c.stopPropagation(), l.$$click = (c) => {
      c.stopPropagation(), e.onClose();
    }, l.style.setProperty("background", "none"), l.style.setProperty("border", "none"), l.style.setProperty("cursor", "pointer"), l.style.setProperty("color", "var(--rove-text-dim)"), l.style.setProperty("font-size", "16px"), l.style.setProperty("padding", "2px 6px"), W((c) => {
      var S = !e.canGoBack, m = e.canGoBack ? "pointer" : "default", y = e.canGoBack ? "var(--rove-text)" : "var(--rove-text-dim)";
      return S !== c.e && (r.disabled = c.e = S), m !== c.t && ((c.t = m) != null ? r.style.setProperty("cursor", m) : r.style.removeProperty("cursor")), y !== c.a && ((c.a = y) != null ? r.style.setProperty("color", y) : r.style.removeProperty("color")), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), t;
  })();
}
He(["mousedown", "click"]);
var $r = /* @__PURE__ */ M('<nav class=breadcrumbs aria-label="Directory path">'), kr = /* @__PURE__ */ M("<span>/"), _r = /* @__PURE__ */ M("<button>"), Sr = /* @__PURE__ */ M("<span>…");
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
    }] : r.map((n, u) => ({
      label: n,
      index: u - 1
    }));
  };
  return (() => {
    var r = $r();
    return r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("gap", "2px"), r.style.setProperty("padding", "4px 8px"), r.style.setProperty("font-size", "11px"), r.style.setProperty("color", "var(--rove-text-dim)"), r.style.setProperty("border-bottom", "1px solid var(--rove-border)"), r.style.setProperty("flex-wrap", "wrap"), b(r, C(ye, {
      get each() {
        return t();
      },
      children: (n, u) => [C(O, {
        get when() {
          return u() > 0;
        },
        get children() {
          var i = kr();
          return i.style.setProperty("color", "var(--rove-text-dim)"), i;
        }
      }), C(O, {
        get when() {
          return n.index !== -2;
        },
        get fallback() {
          return (() => {
            var i = Sr();
            return i.style.setProperty("color", "var(--rove-text-dim)"), i;
          })();
        },
        get children() {
          var i = _r();
          return i.$$click = () => e.onNavigateTo(n.index), i.style.setProperty("background", "none"), i.style.setProperty("border", "none"), i.style.setProperty("cursor", "pointer"), i.style.setProperty("color", "var(--rove-accent)"), i.style.setProperty("font-size", "inherit"), i.style.setProperty("padding", "0 2px"), i.style.setProperty("text-decoration", "underline"), b(i, () => n.label), i;
        }
      })]
    })), r;
  })();
}
He(["click"]);
var Cr = /* @__PURE__ */ M("<div role=listbox class=dirview-items>"), Tr = /* @__PURE__ */ M("<div>/"), Ir = /* @__PURE__ */ M('<div class=dirview-container role=navigation aria-label="Directory navigator"tabindex=0><div class=dirview-resize>'), Lr = /* @__PURE__ */ M("<textarea class=dirview-inline-field>"), Ar = /* @__PURE__ */ M("<input type=text class=dirview-inline-field>"), Mr = /* @__PURE__ */ M("<div class=dirview-inline><label class=dirview-inline-label></label><span class=dirview-inline-hint>"), Dr = /* @__PURE__ */ M("<div role=listbox>"), zr = /* @__PURE__ */ M("<div class=dirview-multiselect-footer> selected · Enter to save · Esc to cancel"), Rr = /* @__PURE__ */ M("<div role=option><span>.</span><span></span><span>"), Hr = /* @__PURE__ */ M('<div role=option aria-label="Previous page"><span>.</span><span>← Previous page'), qr = /* @__PURE__ */ M('<div role=option aria-label="Next page"><span>.</span><span>Next page →'), Nr = /* @__PURE__ */ M("<span>"), jr = /* @__PURE__ */ M("<span>✓"), Vr = /* @__PURE__ */ M("<span>→"), Br = /* @__PURE__ */ M("<div class=dirview-item role=option><span>.</span><span>");
const Ee = 9, bt = 200, Pt = 150;
function Or(e) {
  let t, r, n = !1, u = !1, i = 0, f = 0;
  const [l, c] = xe(null), [S, m] = xe(null), [y, s] = xe(""), [P, p] = xe(null), [k, L] = xe(0);
  ae(() => {
    if (!S()) {
      r = void 0;
      return;
    }
    requestAnimationFrame(() => {
      var a;
      const d = r;
      if (!d) return;
      d.focus();
      const v = d.value.length;
      (a = d.setSelectionRange) == null || a.call(d, v, v);
    });
  });
  const I = () => e.state.nav.history, K = () => I()[I().length - 1], _ = () => {
    var o;
    return ((o = K()) == null ? void 0 : o.node) ?? {};
  }, w = () => I().slice(1).map((o) => o.key), j = () => I().slice(1).map((o) => o.label), Y = () => I().length > 1 || S() !== null || P() !== null, H = () => {
    var o, d, v;
    return ((o = S()) == null ? void 0 : o.item.label) ?? ((d = P()) == null ? void 0 : d.item.label) ?? ((v = K()) == null ? void 0 : v.label) ?? "Root";
  };
  function te(o) {
    return Math.max(1, Math.ceil(Object.keys(o).length / Ee));
  }
  function ce(o, d, v) {
    const a = {
      key: o,
      label: v,
      node: d
    };
    e.set("nav", (h) => ({
      ...h,
      history: [...h.history, a],
      page: 1,
      totalPages: te(d)
    }));
  }
  function pe(o) {
    const d = I().slice(0, o.returnHistoryLength), v = d[d.length - 1];
    e.set("nav", (a) => ({
      ...a,
      history: d,
      page: 1,
      totalPages: te((v == null ? void 0 : v.node) ?? {})
    })), c(null), t == null || t.focus();
  }
  function Oe() {
    if (S()) {
      m(null), t == null || t.focus();
      return;
    }
    if (P()) {
      p(null), t == null || t.focus();
      return;
    }
    const o = I();
    if (o.length <= 1) return;
    const d = l();
    if (d && o.length <= d.returnHistoryLength + 1) {
      pe(d);
      return;
    }
    const v = o.slice(0, -1), a = v[v.length - 1];
    e.set("nav", (h) => ({
      ...h,
      history: v,
      page: 1,
      totalPages: te((a == null ? void 0 : a.node) ?? {})
    }));
  }
  function et(o) {
    if (S()) {
      m(null);
      return;
    }
    if (P()) {
      p(null);
      return;
    }
    const d = I(), v = o === -1 ? [d[0]] : d.slice(0, o + 2), a = v[v.length - 1];
    e.set("nav", (T) => ({
      ...T,
      history: v,
      page: 1,
      totalPages: te((a == null ? void 0 : a.node) ?? {})
    }));
    const h = l();
    h && v.length <= h.returnHistoryLength && c(null);
  }
  _t(() => {
    const o = de(e.keyPrefix, "window", "state");
    o && e.set("window", o);
  }), ae(() => {
    if (!R()) return;
    const o = t;
    o && (o.addEventListener("keydown", Xe), Fe(() => o.removeEventListener("keydown", Xe)));
  }), ae(() => Ce(e.keyPrefix, "window", "state", e.state.window));
  const Ke = ze(() => Object.entries(_()).map(([o, d]) => ({
    key: o,
    item: d
  }))), ue = ze(() => {
    const o = Ke().length;
    return o <= Ee ? 1 : 1 + Math.ceil((o - (Ee - 1)) / (Ee - 2));
  }), Ue = ze(() => {
    const o = Ke(), d = ue(), v = e.state.nav.page;
    if (d === 1)
      return o.map(($) => ({
        kind: "item",
        key: $.key,
        item: $.item
      }));
    const a = v > 1, h = v < d, T = Ee - (a ? 1 : 0) - (h ? 1 : 0), x = v === 1 ? 0 : Ee - 1 + (v - 2) * (Ee - 2), g = [];
    a && g.push({
      kind: "prev"
    });
    for (const $ of o.slice(x, x + T))
      g.push({
        kind: "item",
        key: $.key,
        item: $.item
      });
    return h && g.push({
      kind: "next"
    }), g;
  });
  ae(() => {
    const o = ue();
    e.state.nav.totalPages !== o && e.set("nav", "totalPages", o);
  });
  function qe(o, d) {
    k();
    const v = de(e.keyPrefix, "input", [...w(), o].join(".")), a = v !== null ? v : d.defaultValue;
    return a == null ? "" : d.inputType === "checkbox" ? typeof a == "boolean" ? a ? "✓" : "○" : "" : d.inputType === "select-multiple" ? Array.isArray(a) && a.length > 0 ? `${a.join(", ")}` : "" : typeof a == "string" ? a : "";
  }
  function Pe() {
    var v, a;
    const o = S();
    if (!o) return;
    const d = y();
    Ce(e.keyPrefix, "input", o.nodePath.join("."), d), (a = (v = o.item).onChange) == null || a.call(v, d), m(null), L((h) => h + 1), t == null || t.focus();
  }
  function Ge() {
    var d, v;
    const o = P();
    o && (Ce(e.keyPrefix, "input", o.nodePath.join("."), o.selected), (v = (d = o.item).onChange) == null || v.call(d, o.selected), p(null), L((a) => a + 1), t == null || t.focus());
  }
  function Te(o) {
    const d = P();
    if (!d) return;
    const v = d.item.options ?? [];
    if (o >= v.length) return;
    const a = v[o], h = d.selected.includes(a) ? d.selected.filter((T) => T !== a) : [...d.selected, a];
    p({
      ...d,
      selected: h
    });
  }
  function Ie(o) {
    var h;
    const {
      key: d,
      item: v
    } = o, a = l();
    v.type === "directory" ? v.children && (v.cache !== !1 || !v.load) ? ce(d, v.children, v.label) : v.load && Ne(d, v.label, v) : v.type === "action" ? (v.action(), a && ((h = a.onSelect) == null || h.call(a, d, v), pe(a))) : v.type === "input" ? We(d, v) : v.type === "select" && tt(d, v);
  }
  function We(o, d) {
    var h;
    const v = [...w(), o], a = de(e.keyPrefix, "input", v.join("."));
    if (d.inputType === "checkbox") {
      const x = !(a !== null ? a : d.defaultValue ?? !1);
      Ce(e.keyPrefix, "input", v.join("."), x), (h = d.onChange) == null || h.call(d, x), L((g) => g + 1);
    } else if (d.inputType === "text" || d.inputType === "textarea") {
      const T = a !== null ? a : d.defaultValue ?? "";
      s(T), m({
        key: o,
        nodePath: v,
        item: d
      });
    } else if (d.inputType === "select") {
      const T = a !== null ? a : d.defaultValue ?? "", x = d.options ?? [], g = {};
      for (const D of x) {
        const E = D;
        g[E] = {
          type: "action",
          label: E,
          action: () => {
            var q;
            Ce(e.keyPrefix, "input", v.join("."), E), (q = d.onChange) == null || q.call(d, E), L((V) => V + 1);
          }
        };
      }
      const $ = I().length;
      ce(o, g, d.label), c({
        returnHistoryLength: $,
        selectedKey: T
      });
    } else if (d.inputType === "select-multiple") {
      const T = a !== null && Array.isArray(a) ? a : Array.isArray(d.defaultValue) ? d.defaultValue : [];
      p({
        key: o,
        nodePath: v,
        item: d,
        selected: [...T]
      });
    }
  }
  function Ne(o, d, v) {
    let a = !1;
    e.set("palette", "overlay", {
      type: "loading",
      label: d,
      cancel: () => {
        a = !0;
      }
    }), v.load().then((h) => {
      a || (v.cache !== !1 && (v.children = h), e.set("palette", "overlay", null), ce(o, h, d));
    }).catch((h) => {
      e.set("palette", "overlay", {
        type: "error",
        message: h instanceof Error ? h.message : "Load failed."
      });
    });
  }
  function tt(o, d) {
    const v = (a) => {
      const h = {};
      for (const T of a)
        h[T] = {
          type: "action",
          label: T,
          action: () => {
            d.onSelect(T);
          }
        };
      return h;
    };
    if (d.options) {
      const a = I().length;
      ce(o, v(d.options), d.label), c({
        returnHistoryLength: a
      });
    } else if (d.load) {
      let a = !1;
      e.set("palette", "overlay", {
        type: "loading",
        label: d.label,
        cancel: () => {
          a = !0;
        }
      }), d.load().then((h) => {
        if (a) return;
        e.set("palette", "overlay", null);
        const T = I().length;
        ce(o, v(h), d.label), c({
          returnHistoryLength: T
        });
      }).catch((h) => {
        e.set("palette", "overlay", {
          type: "error",
          message: h instanceof Error ? h.message : "Load failed."
        });
      });
    }
  }
  function Xe(o) {
    if (e.state.mode !== "dir" || !e.state.visible) return;
    const d = o.target;
    if (d.tagName === "INPUT" || d.tagName === "TEXTAREA") {
      o.key === "Escape" && (o.preventDefault(), m(null), t == null || t.focus());
      return;
    }
    if (P()) {
      if (o.key === "Enter") {
        o.preventDefault(), Ge();
        return;
      }
      if (o.key === "Escape") {
        o.preventDefault(), p(null), t == null || t.focus();
        return;
      }
      const h = o.code.match(/^(?:Digit|Numpad)([1-9])$/), T = h ? parseInt(h[1]) : NaN;
      isNaN(T) || (o.preventDefault(), Te(T - 1));
      return;
    }
    if (o.key === "Escape") {
      o.preventDefault();
      const h = l();
      h ? pe(h) : e.set("visible", !1);
      return;
    }
    if (o.key === "Backspace") {
      o.preventDefault(), Oe();
      return;
    }
    const v = o.code.match(/^(?:Digit|Numpad)([1-9])$/), a = v ? parseInt(v[1]) : NaN;
    if (!isNaN(a)) {
      o.preventDefault();
      const h = Ue()[a - 1];
      if (!h) return;
      h.kind === "prev" ? e.set("nav", "page", e.state.nav.page - 1) : h.kind === "next" ? e.set("nav", "page", e.state.nav.page + 1) : Ie(h);
    }
  }
  function A(o) {
    if (!t) return;
    n = !0;
    const d = t.getBoundingClientRect();
    i = o.clientX - d.left, f = o.clientY - d.top;
    const v = (h) => {
      n && e.set("window", (T) => ({
        ...T,
        x: Math.max(-T.width + 50, Math.min(h.clientX - i, window.innerWidth - 50)),
        y: Math.max(0, Math.min(h.clientY - f, window.innerHeight - 50))
      }));
    }, a = () => {
      n = !1, document.removeEventListener("mousemove", v), document.removeEventListener("mouseup", a);
    };
    document.addEventListener("mousemove", v), document.addEventListener("mouseup", a);
  }
  function N(o) {
    o.preventDefault(), o.stopPropagation(), u = !0;
    const d = o.clientX, v = o.clientY, a = e.state.window.width, h = e.state.window.height, T = (g) => {
      u && e.set("window", ($) => ({
        ...$,
        width: Math.max(bt, a + (g.clientX - d)),
        height: Math.max(Pt, h + (g.clientY - v))
      }));
    }, x = () => {
      u = !1, document.removeEventListener("mousemove", T), document.removeEventListener("mouseup", x);
    };
    document.addEventListener("mousemove", T), document.addEventListener("mouseup", x);
  }
  function B() {
    e.set("window", {
      x: Math.round(window.innerWidth * 0.375),
      y: Math.round(window.innerHeight * 0.375),
      width: Math.round(window.innerWidth * 0.25),
      height: Math.round(window.innerHeight * 0.25)
    });
  }
  const U = 8;
  function z() {
    const o = window.innerWidth, d = window.innerHeight, v = e.state.window, a = Math.max(bt, Math.min(v.width, o - U * 2)), h = Math.max(Pt, Math.min(v.height, d - U * 2)), T = Math.max(0, Math.min(v.x, o - a)), x = Math.max(0, Math.min(v.y, d - h));
    (T !== v.x || x !== v.y || a !== v.width || h !== v.height) && e.set("window", {
      x: T,
      y: x,
      width: a,
      height: h
    });
  }
  const R = ze(() => e.state.visible && e.state.mode === "dir");
  return ae(() => {
    if (!R()) return;
    jt(z);
    const o = () => z();
    window.addEventListener("resize", o), Fe(() => window.removeEventListener("resize", o));
  }), ae(() => {
    R() && e.state.palette.overlay === null && !S() && (t == null || t.focus());
  }), ae(() => {
    Be() && console.log(`[Rove:DirView:${e.keyPrefix}] visible=${R()}`);
  }), C(O, {
    get when() {
      return R();
    },
    get children() {
      var o = Ir(), d = o.firstChild, v = t;
      return typeof v == "function" ? Re(v, o) : t = o, o.style.setProperty("position", "fixed"), o.style.setProperty("z-index", "var(--rove-z-index)"), o.style.setProperty("background", "var(--rove-bg)"), o.style.setProperty("border", "1px solid var(--rove-border)"), o.style.setProperty("border-radius", "var(--rove-border-radius)"), o.style.setProperty("box-shadow", "var(--rove-shadow)"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "column"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("min-width", "200px"), o.style.setProperty("min-height", "150px"), b(o, C(wr, {
        get title() {
          return H();
        },
        get canGoBack() {
          return Y();
        },
        get ephemeral() {
          return l() !== null;
        },
        onBack: Oe,
        onModeSwap: () => e.set("mode", "palette"),
        onClose: () => e.set("visible", !1),
        onReset: B,
        onDragStart: A
      }), d), b(o, C(Er, {
        get pathLabels() {
          return j();
        },
        onNavigateTo: et
      }), d), b(o, C(st, {
        get children() {
          return [C(se, {
            get when() {
              return S();
            },
            children: (a) => (() => {
              var h = Mr(), T = h.firstChild, x = T.nextSibling;
              return b(T, () => a().item.label), b(h, C(O, {
                get when() {
                  return a().item.inputType === "textarea";
                },
                get children() {
                  var g = Lr();
                  return g.$$keydown = ($) => {
                    $.key === "Enter" && ($.ctrlKey || $.metaKey) && ($.preventDefault(), Pe());
                  }, g.$$input = ($) => s($.currentTarget.value), Re(($) => {
                    r = $;
                  }, g), W(() => g.value = y()), g;
                }
              }), x), b(h, C(O, {
                get when() {
                  return a().item.inputType === "text";
                },
                get children() {
                  var g = Ar();
                  return g.$$keydown = ($) => {
                    $.key === "Enter" && ($.preventDefault(), Pe());
                  }, g.$$input = ($) => s($.currentTarget.value), Re(($) => {
                    r = $;
                  }, g), W(() => g.value = y()), g;
                }
              }), x), b(x, () => a().item.inputType === "textarea" ? "Ctrl+Enter to save · Esc to cancel" : "Enter to save · Esc to cancel"), h;
            })()
          }), C(se, {
            get when() {
              return P();
            },
            children: (a) => [(() => {
              var h = Dr();
              return h.style.setProperty("flex", "1"), h.style.setProperty("overflow-y", "auto"), h.style.setProperty("padding", "4px 0"), b(h, C(ye, {
                get each() {
                  return a().item.options ?? [];
                },
                children: (T, x) => {
                  const g = () => a().selected.includes(T);
                  return (() => {
                    var $ = Rr(), D = $.firstChild, E = D.firstChild, q = D.nextSibling, V = q.nextSibling;
                    return $.addEventListener("mouseleave", (G) => G.currentTarget.style.background = ""), $.addEventListener("mouseenter", (G) => G.currentTarget.style.background = "var(--rove-hover)"), $.$$click = () => Te(x()), $.style.setProperty("display", "flex"), $.style.setProperty("align-items", "center"), $.style.setProperty("gap", "8px"), $.style.setProperty("padding", "6px 12px"), $.style.setProperty("cursor", "pointer"), $.style.setProperty("color", "var(--rove-text)"), D.style.setProperty("color", "var(--rove-text-dim)"), D.style.setProperty("font-size", "11px"), D.style.setProperty("min-width", "14px"), b(D, () => x() + 1, E), q.style.setProperty("min-width", "14px"), q.style.setProperty("font-size", "13px"), b(q, () => g() ? "☑" : "☐"), V.style.setProperty("flex", "1"), b(V, T), W((G) => {
                      var Q = g(), ee = g() ? "var(--rove-accent)" : "var(--rove-text-dim)";
                      return Q !== G.e && he($, "aria-selected", G.e = Q), ee !== G.t && ((G.t = ee) != null ? q.style.setProperty("color", ee) : q.style.removeProperty("color")), G;
                    }, {
                      e: void 0,
                      t: void 0
                    }), $;
                  })();
                }
              })), h;
            })(), (() => {
              var h = zr(), T = h.firstChild;
              return b(h, () => a().selected.length, T), h;
            })()]
          }), C(se, {
            when: !0,
            get children() {
              return [(() => {
                var a = Cr();
                return a.style.setProperty("flex", "1"), a.style.setProperty("overflow-y", "auto"), a.style.setProperty("padding", "4px 0"), b(a, C(ye, {
                  get each() {
                    return Ue();
                  },
                  children: (h, T) => h.kind === "prev" ? (() => {
                    var x = Hr(), g = x.firstChild, $ = g.firstChild;
                    return x.addEventListener("mouseleave", (D) => D.currentTarget.style.background = ""), x.addEventListener("mouseenter", (D) => D.currentTarget.style.background = "var(--rove-hover)"), x.$$click = () => e.set("nav", "page", e.state.nav.page - 1), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), x.style.setProperty("gap", "8px"), x.style.setProperty("padding", "6px 12px"), x.style.setProperty("cursor", "pointer"), x.style.setProperty("color", "var(--rove-text-dim)"), x.style.setProperty("font-size", "12px"), g.style.setProperty("font-size", "11px"), g.style.setProperty("min-width", "14px"), b(g, () => T() + 1, $), x;
                  })() : h.kind === "next" ? (() => {
                    var x = qr(), g = x.firstChild, $ = g.firstChild;
                    return x.addEventListener("mouseleave", (D) => D.currentTarget.style.background = ""), x.addEventListener("mouseenter", (D) => D.currentTarget.style.background = "var(--rove-hover)"), x.$$click = () => e.set("nav", "page", e.state.nav.page + 1), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), x.style.setProperty("gap", "8px"), x.style.setProperty("padding", "6px 12px"), x.style.setProperty("cursor", "pointer"), x.style.setProperty("color", "var(--rove-text-dim)"), x.style.setProperty("font-size", "12px"), g.style.setProperty("font-size", "11px"), g.style.setProperty("min-width", "14px"), b(g, () => T() + 1, $), x;
                  })() : (() => {
                    var x = Br(), g = x.firstChild, $ = g.firstChild, D = g.nextSibling;
                    return x.addEventListener("mouseleave", (E) => E.currentTarget.style.background = ""), x.addEventListener("mouseenter", (E) => E.currentTarget.style.background = "var(--rove-hover)"), x.$$click = () => Ie(h), he(x, "aria-selected", !1), x.style.setProperty("display", "flex"), x.style.setProperty("align-items", "center"), x.style.setProperty("gap", "8px"), x.style.setProperty("padding", "6px 12px"), x.style.setProperty("cursor", "pointer"), x.style.setProperty("color", "var(--rove-text)"), g.style.setProperty("color", "var(--rove-text-dim)"), g.style.setProperty("font-size", "11px"), g.style.setProperty("min-width", "14px"), b(g, () => T() + 1, $), D.style.setProperty("flex", "1"), b(D, () => "label" in h.item ? h.item.label : h.key), b(x, C(O, {
                      get when() {
                        return h.item.type === "input";
                      },
                      get children() {
                        var E = Nr();
                        return E.style.setProperty("font-size", "11px"), E.style.setProperty("color", "var(--rove-text-dim)"), E.style.setProperty("max-width", "80px"), E.style.setProperty("overflow", "hidden"), E.style.setProperty("text-overflow", "ellipsis"), E.style.setProperty("white-space", "nowrap"), b(E, () => qe(h.key, h.item)), E;
                      }
                    }), null), b(x, C(O, {
                      get when() {
                        var E;
                        return ((E = l()) == null ? void 0 : E.selectedKey) === h.key;
                      },
                      get children() {
                        var E = jr();
                        return E.style.setProperty("color", "var(--rove-accent)"), E.style.setProperty("font-size", "13px"), E;
                      }
                    }), null), b(x, C(O, {
                      get when() {
                        return h.item.type === "directory" || h.item.type === "select" || h.item.type === "input" && h.item.inputType === "select" || h.item.type === "input" && h.item.inputType === "select-multiple";
                      },
                      get children() {
                        var E = Vr();
                        return E.style.setProperty("color", "var(--rove-text-dim)"), E;
                      }
                    }), null), x;
                  })()
                })), a;
              })(), C(O, {
                get when() {
                  return ue() > 1;
                },
                get children() {
                  var a = Tr(), h = a.firstChild;
                  return a.style.setProperty("padding", "4px 12px"), a.style.setProperty("font-size", "11px"), a.style.setProperty("color", "var(--rove-text-dim)"), a.style.setProperty("border-top", "1px solid var(--rove-border)"), a.style.setProperty("text-align", "center"), b(a, () => e.state.nav.page, h), b(a, ue, null), a;
                }
              })];
            }
          })];
        }
      }), d), d.$$mousedown = N, d.style.setProperty("position", "absolute"), d.style.setProperty("bottom", "0"), d.style.setProperty("right", "0"), d.style.setProperty("width", "12px"), d.style.setProperty("height", "12px"), d.style.setProperty("cursor", "se-resize"), d.style.setProperty("background", "var(--rove-text-dim)"), d.style.setProperty("clip-path", "polygon(100% 0, 100% 100%, 0 100%)"), d.style.setProperty("opacity", "0.4"), W((a) => {
        var h = `${e.state.window.x}px`, T = `${e.state.window.y}px`, x = `${e.state.window.width}px`, g = `${e.state.window.height}px`;
        return h !== a.e && ((a.e = h) != null ? o.style.setProperty("left", h) : o.style.removeProperty("left")), T !== a.t && ((a.t = T) != null ? o.style.setProperty("top", T) : o.style.removeProperty("top")), x !== a.a && ((a.a = x) != null ? o.style.setProperty("width", x) : o.style.removeProperty("width")), g !== a.o && ((a.o = g) != null ? o.style.setProperty("height", g) : o.style.removeProperty("height")), a;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0
      }), o;
    }
  });
}
He(["mousedown", "input", "keydown", "click"]);
var Kr = /* @__PURE__ */ M("<div class=modal-loading><span>Loading <!>…</span><button>Dismiss"), Ur = /* @__PURE__ */ M("<div class=modal-error><p></p><button>Close"), Gr = /* @__PURE__ */ M("<div class=modal-backdrop><div class=modal-sheet role=dialog aria-modal=true>"), Ct = /* @__PURE__ */ M("<input type=text class=modal-input-field>"), Tt = /* @__PURE__ */ M('<textarea class="modal-input-field modal-textarea">'), It = /* @__PURE__ */ M("<input type=checkbox class=modal-input-checkbox>"), Lt = /* @__PURE__ */ M("<select class=modal-input-field>"), At = /* @__PURE__ */ M("<select multiple class=modal-input-field>"), Wr = /* @__PURE__ */ M('<div class=modal-input><label class=modal-label></label><div class=modal-actions><button class="modal-btn modal-btn--primary">Accept <kbd>Ctrl+Enter</kbd></button><button class=modal-btn>Cancel <kbd>Esc'), Je = /* @__PURE__ */ M("<option>"), Mt = /* @__PURE__ */ M("<div class=modal-title>"), Xr = /* @__PURE__ */ M('<div class=modal-input><div class=modal-actions><button class="modal-btn modal-btn--primary">Accept <kbd>Ctrl+Enter</kbd></button><button class=modal-btn>Cancel <kbd>Esc'), Yr = /* @__PURE__ */ M("<div class=modal-field><label class=modal-label>"), Fr = /* @__PURE__ */ M("<div class=modal-input><p class=modal-message></p><div class=modal-actions><button class=modal-btn>Cancel <kbd>Esc"), Zr = /* @__PURE__ */ M("<kbd>"), Jr = /* @__PURE__ */ M("<button> ");
function wt(e) {
  return Array.from(e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter((t) => !t.hasAttribute("disabled"));
}
function Qr(e) {
  let t, r = null;
  _t(() => {
    r = document.activeElement;
    const i = wt(t);
    i[0] && i[0].focus();
  }), Fe(() => {
    r instanceof HTMLElement && r.focus();
  });
  function n(i) {
    var m;
    if (i.key !== "Tab") return;
    const f = wt(t);
    if (f.length === 0) return;
    const l = f[0], c = f[f.length - 1], S = (m = t.ownerDocument) == null ? void 0 : m.activeElement;
    i.shiftKey && S === l ? (i.preventDefault(), c.focus()) : !i.shiftKey && S === c && (i.preventDefault(), l.focus());
  }
  function u(i) {
    n(i), i.key === "Escape" && (i.preventDefault(), e.onCancel());
  }
  return (() => {
    var i = Gr(), f = i.firstChild;
    be(i, "click", e.onCancel, !0), i.style.setProperty("position", "fixed"), i.style.setProperty("inset", "0"), i.style.setProperty("background", "rgba(0,0,0,0.45)"), i.style.setProperty("z-index", "1000000"), i.style.setProperty("display", "flex"), i.style.setProperty("align-items", "center"), i.style.setProperty("justify-content", "center"), f.$$click = (c) => c.stopPropagation(), f.$$keydown = u;
    var l = t;
    return typeof l == "function" ? Re(l, f) : t = f, f.style.setProperty("background", "var(--rove-bg)"), f.style.setProperty("border", "1px solid var(--rove-border)"), f.style.setProperty("border-radius", "var(--rove-border-radius)"), f.style.setProperty("box-shadow", "var(--rove-shadow)"), f.style.setProperty("width", "90%"), f.style.setProperty("max-width", "460px"), f.style.setProperty("padding", "20px 24px"), f.style.setProperty("max-height", "80vh"), f.style.setProperty("overflow-y", "auto"), b(f, C(st, {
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
            var c = Kr(), S = c.firstChild, m = S.firstChild, y = m.nextSibling;
            y.nextSibling;
            var s = S.nextSibling;
            return b(S, () => e.overlay.label, y), be(s, "click", e.onCancel, !0), c;
          }
        }), C(se, {
          get when() {
            return e.overlay.type === "error";
          },
          get children() {
            var c = Ur(), S = c.firstChild, m = S.nextSibling;
            return b(S, () => e.overlay.message), be(m, "click", e.onCancel, !0), c;
          }
        })];
      }
    })), i;
  })();
}
function en(e) {
  const t = () => {
    const i = e.item.defaultValue;
    return i !== void 0 ? i : e.item.inputType === "checkbox" ? !1 : e.item.inputType === "select-multiple" ? [] : "";
  }, [r, n] = xe(t()), u = e.item.inputType;
  return (() => {
    var i = Wr(), f = i.firstChild, l = f.nextSibling, c = l.firstChild, S = c.nextSibling;
    return b(f, () => e.item.label), b(i, C(O, {
      when: u === "text",
      get children() {
        var m = Ct();
        return m.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) ? (y.preventDefault(), e.onAccept(r())) : y.key === "Escape" && (y.preventDefault(), e.onCancel());
        }, m.addEventListener("focus", (y) => {
          const s = y.currentTarget.value.length;
          y.currentTarget.setSelectionRange(s, s);
        }), m.$$input = (y) => n(y.currentTarget.value), W(() => m.value = r()), m;
      }
    }), l), b(i, C(O, {
      when: u === "textarea",
      get children() {
        var m = Tt();
        return m.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) ? (y.preventDefault(), e.onAccept(r())) : y.key === "Escape" && (y.preventDefault(), e.onCancel());
        }, m.addEventListener("focus", (y) => {
          const s = y.currentTarget.value.length;
          y.currentTarget.setSelectionRange(s, s);
        }), m.$$input = (y) => n(y.currentTarget.value), b(m, () => r()), m;
      }
    }), l), b(i, C(O, {
      when: u === "checkbox",
      get children() {
        var m = It();
        return m.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), e.onAccept(r()));
        }, m.addEventListener("change", (y) => n(y.currentTarget.checked)), W(() => m.checked = r()), m;
      }
    }), l), b(i, C(O, {
      when: u === "select",
      get children() {
        var m = Lt();
        return m.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), e.onAccept(r()));
        }, m.addEventListener("change", (y) => n(y.currentTarget.value)), b(m, () => {
          var y;
          return (y = e.item.options) == null ? void 0 : y.map((s) => (() => {
            var P = Je();
            return P.value = s, b(P, s), P;
          })());
        }), W(() => m.value = r()), m;
      }
    }), l), b(i, C(O, {
      when: u === "select-multiple",
      get children() {
        var m = At();
        return m.addEventListener("change", (y) => {
          const s = Array.from(y.currentTarget.selectedOptions).map((P) => P.value);
          n(s);
        }), m.$$keydown = (y) => {
          y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), e.onAccept(r()));
        }, b(m, () => {
          var y;
          return (y = e.item.options) == null ? void 0 : y.map((s) => (() => {
            var P = Je();
            return P.value = s, b(P, s), P;
          })());
        }), m;
      }
    }), l), c.$$click = () => e.onAccept(r()), be(S, "click", e.onCancel, !0), i;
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
  const [r, n] = $t(t), u = () => e.overlay.fields.filter((l) => l.required && rn(r[l.key])).map((l) => l.label);
  function i() {
    if (u().length > 0) return;
    const l = {};
    for (const c of e.overlay.fields) {
      const S = r[c.key];
      l[c.key] = Array.isArray(S) ? [...S] : S;
    }
    e.overlay.resolve(l), e.onDone();
  }
  function f(l, c) {
    l.key === "Enter" && (l.ctrlKey || l.metaKey || c) && (l.preventDefault(), i());
  }
  return (() => {
    var l = Xr(), c = l.firstChild, S = c.firstChild, m = S.nextSibling;
    return b(l, C(O, {
      get when() {
        return e.overlay.title;
      },
      get children() {
        var y = Mt();
        return b(y, () => e.overlay.title), y;
      }
    }), c), b(l, C(ye, {
      get each() {
        return e.overlay.fields;
      },
      children: (y) => (() => {
        var s = Yr(), P = s.firstChild;
        return b(P, () => y.label, null), b(P, C(O, {
          get when() {
            return y.required;
          },
          children: " *"
        }), null), b(s, C(st, {
          get children() {
            return [C(se, {
              get when() {
                return y.inputType === "text";
              },
              get children() {
                var p = Ct();
                return p.$$keydown = (k) => f(k, !0), p.$$input = (k) => n(y.key, k.currentTarget.value), W(() => he(p, "placeholder", y.placeholder ?? "")), W(() => p.value = r[y.key]), p;
              }
            }), C(se, {
              get when() {
                return y.inputType === "textarea";
              },
              get children() {
                var p = Tt();
                return p.$$keydown = (k) => f(k, !1), p.$$input = (k) => n(y.key, k.currentTarget.value), W(() => he(p, "placeholder", y.placeholder ?? "")), W(() => p.value = r[y.key]), p;
              }
            }), C(se, {
              get when() {
                return y.inputType === "checkbox";
              },
              get children() {
                var p = It();
                return p.$$keydown = (k) => f(k, !1), p.addEventListener("change", (k) => n(y.key, k.currentTarget.checked)), W(() => p.checked = r[y.key]), p;
              }
            }), C(se, {
              get when() {
                return y.inputType === "select";
              },
              get children() {
                var p = Lt();
                return p.$$keydown = (k) => f(k, !1), p.addEventListener("change", (k) => n(y.key, k.currentTarget.value)), b(p, C(ye, {
                  get each() {
                    return y.options ?? [];
                  },
                  children: (k) => (() => {
                    var L = Je();
                    return L.value = k, b(L, k), L;
                  })()
                })), W(() => p.value = r[y.key]), p;
              }
            }), C(se, {
              get when() {
                return y.inputType === "select-multiple";
              },
              get children() {
                var p = At();
                return p.$$keydown = (k) => f(k, !1), p.addEventListener("change", (k) => n(y.key, Array.from(k.currentTarget.selectedOptions).map((L) => L.value))), b(p, C(ye, {
                  get each() {
                    return y.options ?? [];
                  },
                  children: (k) => (() => {
                    var L = Je();
                    return L.value = k, b(L, k), W(() => L.selected = r[y.key].includes(k)), L;
                  })()
                })), p;
              }
            })];
          }
        }), null), s;
      })()
    }), c), S.$$click = i, be(m, "click", e.onCancel, !0), W((y) => {
      var s = u().length > 0, P = u().length > 0 ? `Required: ${u().join(", ")}` : "";
      return s !== y.e && (S.disabled = y.e = s), P !== y.t && he(S, "title", y.t = P), y;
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
    const u = Number.parseInt(n.key, 10);
    !Number.isNaN(u) && u >= 1 && u <= e.overlay.choices.length && (n.preventDefault(), t(e.overlay.choices[u - 1]));
  }
  return (() => {
    var n = Fr(), u = n.firstChild, i = u.nextSibling, f = i.firstChild;
    return n.$$keydown = r, b(n, C(O, {
      get when() {
        return e.overlay.title;
      },
      get children() {
        var l = Mt();
        return b(l, () => e.overlay.title), l;
      }
    }), u), b(u, () => e.overlay.message), b(i, C(ye, {
      get each() {
        return e.overlay.choices;
      },
      children: (l, c) => (() => {
        var S = Jr(), m = S.firstChild;
        return S.$$click = () => t(l), b(S, l, m), b(S, C(O, {
          get when() {
            return e.overlay.choices.length > 1;
          },
          get children() {
            var y = Zr();
            return b(y, () => c() + 1), y;
          }
        }), null), W(() => kt(S, c() === 0 ? "modal-btn modal-btn--primary" : "modal-btn")), S;
      })()
    }), f), be(f, "click", e.onCancel, !0), n;
  })();
}
He(["click", "keydown", "input"]);
var on = /* @__PURE__ */ M("<div><div>[<!>] visible=<!> mode=</div><div>theme=<!> navDepth=</div><div>palettePin=<!> overlay=");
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
  const u = document.createElement("div");
  u.className = "rove-root", r.appendChild(u), t.tabIndex = -1, e.registry.setShadowHost(t);
  const i = window.matchMedia("(prefers-color-scheme: dark)"), f = e.state.meta.theme;
  t.setAttribute("data-theme", f === "system" ? i.matches ? "dark" : "light" : f);
  const l = qt(() => C(cn, Nt(e, {
    shadowHost: t
  })), u);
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
  ae(r);
  const n = () => {
    e.state.meta.theme === "system" && r();
  };
  t.addEventListener("change", n), Fe(() => t.removeEventListener("change", n));
  function u(l) {
    const c = e.state.palette.overlay;
    (c == null ? void 0 : c.type) === "input" && (Ce(e.keyPrefix, "input", c.nodePath.join("."), l), c.item.onChange && c.item.onChange(l), e.set("palette", "overlay", null));
  }
  function i() {
    const l = e.state.palette.overlay;
    ((l == null ? void 0 : l.type) === "form" || (l == null ? void 0 : l.type) === "choice") && l.resolve(null), e.set("palette", "overlay", null);
  }
  function f() {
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
  }), C(O, {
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
        onAccept: u,
        onCancel: i,
        onClose: f
      });
    }
  }), C(O, {
    get when() {
      return Be();
    },
    get children() {
      var l = on(), c = l.firstChild, S = c.firstChild, m = S.nextSibling, y = m.nextSibling, s = y.nextSibling;
      s.nextSibling;
      var P = c.nextSibling, p = P.firstChild, k = p.nextSibling;
      k.nextSibling;
      var L = P.nextSibling, I = L.firstChild, K = I.nextSibling;
      return K.nextSibling, l.style.setProperty("position", "fixed"), l.style.setProperty("bottom", "4px"), l.style.setProperty("background", "#000"), l.style.setProperty("color", "#0f0"), l.style.setProperty("font-size", "10px"), l.style.setProperty("font-family", "monospace"), l.style.setProperty("padding", "3px 8px"), l.style.setProperty("z-index", "99999999"), l.style.setProperty("pointer-events", "none"), l.style.setProperty("border-radius", "3px"), l.style.setProperty("border", "1px solid #0f0"), l.style.setProperty("line-height", "1.8"), l.style.setProperty("opacity", "0.95"), b(c, () => e.keyPrefix, m), b(c, () => String(e.state.visible), s), b(c, () => e.state.mode, null), b(P, () => e.state.meta.theme, k), b(P, () => e.state.nav.history.length - 1, null), b(L, () => e.state.meta.palettePin, K), b(L, () => {
        var _;
        return String(((_ = e.state.palette.overlay) == null ? void 0 : _.type) ?? "null");
      }, null), W((_) => {
        var w = e.keyPrefix.length <= 4 ? "4px" : "auto", j = e.keyPrefix.length <= 4 ? "auto" : "4px";
        return w !== _.e && ((_.e = w) != null ? l.style.setProperty("left", w) : l.style.removeProperty("left")), j !== _.t && ((_.t = j) != null ? l.style.setProperty("right", j) : l.style.removeProperty("right")), _;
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
  const t = Bt(e), [r, n] = Ut(t), u = new Xt(), i = ir(e.keyPrefix, n, u), f = { ...e.tree, meta: i };
  let l = lr(f);
  function c() {
    return l;
  }
  function S(w) {
    l = w;
  }
  n("nav", {
    history: [{ key: "", label: "Root", node: f }],
    page: 1,
    totalPages: Math.max(1, Math.ceil(Object.keys(f).length / 9))
  });
  const { host: m, dispose: y } = an({
    state: r,
    set: n,
    registry: u,
    keyPrefix: e.keyPrefix,
    onDestroy: _,
    getIndex: c,
    setIndex: S,
    rootTree: f
  });
  u.registerGlobal(t.globalShortcut, "global-toggle", (w) => {
    var j, Y;
    w.preventDefault(), r.mode === "palette" ? n("visible", !r.visible) : r.visible ? document.activeElement !== m && ((j = m.shadowRoot) == null ? void 0 : j.activeElement) == null ? (((Y = m.shadowRoot) == null ? void 0 : Y.querySelector(
      'input:not([type="hidden"]), textarea, [tabindex="0"]'
    )) ?? m).focus() : n("visible", !1) : (n("visible", !0), requestAnimationFrame(() => {
      var H;
      ((H = m.shadowRoot) == null ? void 0 : H.activeElement) == null && m.focus();
    }));
  });
  const s = (w) => {
    r.mode !== "palette" || !r.visible || w.composedPath().includes(m) || n("visible", !1);
  };
  document.addEventListener("focusin", s, !0), document.addEventListener("mousedown", s, !0), u.registerScoped(t.modeSwapShortcut, "mode-swap", (w) => {
    w.preventDefault();
    const j = r.mode === "palette" ? "dir" : "palette";
    n("mode", j);
  });
  function P() {
    n("visible", !0), requestAnimationFrame(() => {
      var w;
      ((w = m.shadowRoot) == null ? void 0 : w.activeElement) == null && m.focus();
    });
  }
  function p() {
    console.log(`[Rove:${e.keyPrefix}] hide() called — setting visible=false`), n("visible", !1);
  }
  function k() {
    r.visible ? p() : P();
  }
  function L() {
    const w = r.palette.overlay;
    ((w == null ? void 0 : w.type) === "form" || (w == null ? void 0 : w.type) === "choice") && w.resolve(null);
  }
  function I(w, j) {
    var Y;
    for (const H of w)
      if ((H.inputType === "select" || H.inputType === "select-multiple") && !((Y = H.options) != null && Y.length))
        return Promise.reject(new Error(`Rove: prompt field '${H.key}' requires non-empty 'options'.`));
    return L(), new Promise((H) => {
      n("palette", "overlay", { type: "form", title: j == null ? void 0 : j.title, fields: w, resolve: H });
    });
  }
  function K(w, j = ["OK"], Y) {
    return L(), new Promise((H) => {
      n("palette", "overlay", { type: "choice", title: Y == null ? void 0 : Y.title, message: w, choices: j, resolve: H });
    });
  }
  function _() {
    L(), u.destroy(), document.removeEventListener("focusin", s, !0), document.removeEventListener("mousedown", s, !0), y(), m.remove(), Vt(e.keyPrefix);
  }
  return window[`__rove_state_${e.keyPrefix}`] = r, window[`__rove_set_${e.keyPrefix}`] = n, window[`__rove_host_${e.keyPrefix}`] = m, { show: P, hide: p, toggle: k, destroy: _, prompt: I, confirm: K };
}
typeof window < "u" && typeof __USERSCRIPT_BUILD__ < "u" && __USERSCRIPT_BUILD__ && (window.__ROVE__ = { init: dn });
export {
  dn as init
};
