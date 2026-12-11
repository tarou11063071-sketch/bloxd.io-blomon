// 04_core_utils.js — 数値ユーティリティ・性格補正・種族値計算
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function J(e) {
  return Math.trunc(e);
}
function te(e, t) {
  const n = J(t * 4096);
  return J((J(e * n) + 2048 - 1) / 4096);
}
const Sn = {
    さみしがり: ["atk", "def"],
    いじっぱり: ["atk", "spa"],
    やんちゃ: ["atk", "spd"],
    ゆうかん: ["atk", "spe"],
    ずぶとい: ["def", "atk"],
    わんぱく: ["def", "spa"],
    のうてんき: ["def", "spd"],
    のんき: ["def", "spe"],
    ひかえめ: ["spa", "atk"],
    おっとり: ["spa", "def"],
    うっかりや: ["spa", "spd"],
    れいせい: ["spa", "spe"],
    おだやか: ["spd", "atk"],
    おとなしい: ["spd", "def"],
    しんちょう: ["spd", "spa"],
    なまいき: ["spd", "spe"],
    おくびょう: ["spe", "atk"],
    せっかち: ["spe", "def"],
    ようき: ["spe", "spa"],
    むじゃき: ["spe", "spd"],
    がんばりや: null,
    すなお: null,
    てれや: null,
    きまぐれ: null,
    まじめ: null,
  },
  rt = Object.keys(Sn),
  go = 66,
  yo = 32,
  it = ["hp", "atk", "def", "spa", "spd", "spe"];
function Kn(e, t, n) {
  const o = (n && n.sp && n.sp[t]) || 0,
    s = J(((2 * e.base[t] + 31) * 50) / 100);
  if (t === "hp") return s + 60 + o;
  let a = s + 5 + o;
  const r = Sn[n && n.nature];
  return (r && (r[0] === t && (a = J(a * 1.1)), r[1] === t && (a = J(a * 0.9))), a);
}
function os(e) {
  const t = j[e],
    n = {};
  for (const o of it) n[o] = Math.min(yo, Math.round((t.ev[o] || 0) / 8));
  return { sp: n, nature: t.nature.name, ability: t.se[0], moves: t.moves.slice() };
}
function _i(e) {
  let t = 0;
  for (const n of it) t += e.sp[n] || 0;
  return t;
}
function Jt(e) {
  return e >= 0 ? (2 + e) / 2 : 2 / (2 - e);
}
function $l(e) {
  return ((e = Math.max(-6, Math.min(6, e))), e >= 0 ? (3 + e) / 3 : 3 / (3 - e));
}
function Ol(e) {
  return !!(e.j && e.j.length);
}
const Tl = k("393a3e3f3m"),
  Ei = k("0l0m5m0s0u0w3l");
for (const e in F) ((F[e].id = e), F[e].anim || (F[e].anim = e));
