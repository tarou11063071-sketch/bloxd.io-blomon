// 16_i18n.js — 日本語→英語の翻訳辞書 ja ほか
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

const Mc = 1400;
function Fa(e, t, n) {
  try {
    return (api.setPlayerDbValue(e, t, n), !0);
  } catch (o) {
    return (p(() => api.log("Bromon save error (" + t + "): " + o)), !1);
  }
}
function ze(e) {
  const t = Ft[e];
  if (!t) return;
  p(() => achCheck(e));
  const n = Xu(t),
    o = n.o,
    s = [];
  n.o = {};
  let a = n.o,
    r = Mc - pn(JSON.stringify(n)) - 8;
  for (const c of Object.keys(o)) {
    const f = pn(JSON.stringify(c) + ":" + JSON.stringify(o[c])) + 1;
    (f > r && (a === n.o || Object.keys(a).length > 0) && ((a = {}), s.push(a), (r = Mc - 2)),
      (a[c] = o[c]),
      (r -= f));
  }
  s.length && (n.n = s.length);
  let i = !0;
  s.forEach((c, f) => {
    i = Fa(e, "bromon_profile_" + (f + 1), JSON.stringify(c)) && i;
  });
  for (let c = s.length + 1; c <= (t._parts || 0); c++) Fa(e, "bromon_profile_" + c, "");
  ((i = Fa(e, "bromon_profile", JSON.stringify(n)) && i),
    (t._parts = s.length),
    !i &&
      !t._saveWarned &&
      ((t._saveWarned = !0),
      ke(
        e,
        "データの ほぞんに しっぱいしました。ふぐあい ほうこくで しらせてください。",
        "#f87171",
      )));
}
Object.assign(ja, I18N_EXTRA);
const No = new Map(),
  ei = [],
  Rs = /[぀-ヿ一-鿿！-～]/;
let ti = null;
(function () {
  const e = [];
  for (const t in ja) {
    const n = ja[t];
    if (/\{\d\}/.test(t)) {
      const o = t.replace(/\{\d\}/g, "").replace(/[\s（）()：:、・／\/＝=［］\[\]！!？?.,]/g, "");
      if (!o) continue;
      const s = t.split(/(\{\d\})/),
        a = [],
        r = s
          .map((i) => {
            const c = /^\{(\d)\}$/.exec(i);
            return c ? (a.push(+c[1]), "([\\s\\S]*?)") : i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          })
          .join("");
      ei.push({
        re: new RegExp("^" + r + "$"),
        en: n,
        ee: a,
        w: o.length,
        raw: t.replace(/\{\d\}/g, "").length,
      });
    } else {
      No.set(t, n);
      const o = t.trim();
      (o && o.length >= 2 && o.length <= 14 && !/\s/.test(o) && Rs.test(o) && e.push(o),
        o !== t && !No.has(o) && No.set(o, n.trim()));
    }
  }
  (ei.sort((t, n) => n.w - t.w || n.raw - t.raw),
    e.sort((t, n) => n.length - t.length),
    e.length &&
      (ti = new RegExp(e.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g")));
})();
const Na = new Map();
function Go(e, t) {
  if (!Rs.test(e)) return e;
  const n = No.get(e);
  if (n !== void 0) return n;
  const o = /^\s*/.exec(e)[0],
    s = /\s*$/.exec(e)[0],
    a = e.slice(o.length, e.length - s.length);
  if (a !== e) {
    const r = No.get(a);
    if (r !== void 0) return o + r + s;
  }
  if (t < 6) {
    const r = (f) => {
      for (const u of ei) {
        if (u.w > 2 !== f) continue;
        const h = u.re.exec(e);
        if (h)
          return u.en.replace(/\{(\d)\}/g, (m, y) => {
            const d = u.ee.indexOf(+y);
            return d >= 0 ? Go(h[d + 1], t + 1) : "";
          });
      }
      return null;
    };
    let i = r(!0);
    if (i !== null) return i;
    if (
      e.indexOf(`
`) >= 0
    )
      return e
        .split(
          `
`,
        )
        .map((f) => Go(f, t + 1)).join(`
`);
    if (e.indexOf("、") > 0)
      return e
        .split("、")
        .map((f) => Go(f, t + 1))
        .join(", ");
    const c = e.indexOf("＝");
    if (c > 0) return Go(e.slice(0, c), t + 1) + " = " + Go(e.slice(c + 1), t + 1);
    if (((i = r(!1)), i !== null)) return i;
  }
  return ti ? e.replace(ti, (r) => No.get(r)) : e;
}
function Ga(e) {
  if (typeof e != "string" || !Rs.test(e)) return e;
  const t = Na.get(e);
  if (t !== void 0) return t;
  let n = Go(e, 0);
  return (
    (n = n
      .replace(/、/g, ", ")
      .replace(/。/g, ". ")
      .replace(/！/g, "!")
      .replace(/？/g, "?")
      .replace(/：/g, ": ")
      .replace(/（/g, " (")
      .replace(/）/g, ")")
      .replace(/＝/g, " = ")
      .replace(/・/g, ", ")
      .replace(/ 対 /g, " vs ")),
    (n = n.replace(/(^|\n)(\s*)([a-z])/g, (o, s, a, r) => s + a + r.toUpperCase())),
    Na.size > 5e3 && Na.clear(),
    Na.set(e, n),
    n
  );
}
function zs(e) {
  const t = e && Ft[e];
  return t && t.lang === "ja" ? "ja" : "en";
}
