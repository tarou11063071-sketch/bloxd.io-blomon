// 05_damage_calc.js — ダメージ計算
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function Vs(e, t, n, o, s, a) {
  if (e.ability === "moldbreaker" && t.ability) return evoMB(e, t, n, o, s, a);
  n = on(e, n);
  const r = ms(e);
  if (n.fixedDamage) return He(n.type, t.G) === 0 ? 0 : n.fixedDamage;
  let i = n.$;
  if ((n.brine && t.hp * 2 <= t.F && (i *= 2), n.boostPower)) {
    let fe = 0;
    for (const at in e.ie) e.ie[at] > 0 && (fe += e.ie[at]);
    i = 20 + 20 * fe;
  }
  (n.gyro && (i = Math.min(150, Math.floor((25 * nt(t)) / Math.max(1, nt(e))) + 1)),
    n.defUpDouble && t.ie.def > 0 && (i *= 2),
    n.hpScale && (i = Math.max(1, Math.floor((i * e.hp) / Math.max(1, e.F)))));
  const c = (fe, at) => {
    a && a.se.push({ mon: fe, key: at });
  };
  if (
    (e.ability === "reckless" && n.qe && ((i = te(i, 1.2)), c(e, "reckless")),
    e.ability === "sheerforce" && Ol(n) && ((i = te(i, 1.3)), c(e, "sheerforce")),
    e.ability === "souryoku" &&
      n.type === "grass" &&
      e.hp <= J(e.F / 3) &&
      ((i = te(i, 1.3)), c(e, "souryoku")),
    n.knockOff && he(t) && (i = te(i, 1.5)),
    n.hexDouble && t.status && (i *= 2),
    n.statusDouble && e.status && (i *= 2),
    n.allyDownDouble && e._allyDown && (i *= 2),
    n.nn && e._afterFoe && (i *= 2),
    e.ability === "technician" && i <= 60 && (i = te(i, 1.5)),
    e.ability === "ironfist" && n.punch && (i = te(i, 1.2)),
    e.ability === "spectralfrost" && (n.type === "ice" || n.type === "ghost") && (i = te(i, 1.2)),
    e.ability === "toughclaws" && n.E && (i = te(i, 1.3)),
    e.ability === "hardhoof" && Tl.indexOf(n.id) >= 0 && ((i = te(i, 1.2)), c(e, "hardhoof")),
    e.ability === "tsukenerau" && e._streak && ((i = te(i, 1.3)), c(e, "tsukenerau")),
    e.ability === "antler" && Ei.indexOf(n.id) >= 0 && ((i = te(i, 1.3)), c(e, "antler")),
    e.ability === "lastone" && e._lastOne && ((i = te(i, 1.2)), c(e, "lastone")),
    e.ability === "sandforce" &&
      r === "sand" &&
      (n.type === "rock" || n.type === "steel") &&
      ((i = te(i, 1.3)), c(e, "sandforce")),
    e.ability === "harmony" && n.type === "grass" && ((i = te(i, 1.2)), c(e, "harmony")),
    e.ability === "blaze" &&
      n.type === "fire" &&
      e.hp <= J(e.F / 3) &&
      ((i = te(i, 1.5)), c(e, "blaze")),
    e.ability === "sharphorn" && Ei.indexOf(n.id) >= 0 && ((i = te(i, 1.2)), c(e, "sharphorn")),
    e.ability === "hunterseye" && e._first && ((i = te(i, 1.3)), c(e, "hunterseye")),
    e.ability === "soulresonance")
  ) {
    const fe = dr(e);
    fe > 0 && ((i = te(i, 1 + 0.3 * fe)), c(e, "soulresonance"));
  }
  e.ability === "moonguard" && r === "moon" && ((i = te(i, 1.33)), c(e, "moonguard"));
  i = dPw(e, evoPw(e, t, n, i));
  const f = he(e),
    u = he(t);
  (f && ne[f].boostType === n.type && (i = te(i, 1.2)),
    f === "muscle" && n.g === "physical" && (i = te(i, 1.1)),
    f === "wise" && n.g === "special" && (i = te(i, 1.1)),
    f === "expert" && He(n.type, t.G) > 1 && (i = te(i, 1.2)));
  const h = n.g === "physical",
    m = n.useFoeAtk ? t : e;
  let y = h ? m.ie.atk : e.ie.spa,
    d = h || n.hitsDef ? t.ie.def : t.ie.spd;
  ((n.fn || (n.igUp && d > 0)) && (d = 0),
    e.ability === "unaware" && (d = 0),
    t.ability === "unaware" && (y = 0),
    o && (y < 0 && (y = 0), d > 0 && (d = 0)));
  let w = J((h ? m.Ie.atk : e.Ie.spa) * Jt(y));
  n.useDefAtk && (w = J(e.Ie.def * Jt(o && e.ie.def < 0 ? 0 : e.ie.def)));
  w = evoAtk(e, t, n, w, h, r);
  let x = J(t.Ie[h || n.hitsDef ? "def" : "spd"] * Jt(d));
  t.ability === "wool" && h && (x = te(x, 1.5));
  const C = 50;
  t.ability === "thickfat" &&
    (n.type === "fire" || n.type === "ice") &&
    ((w = te(w, 0.5)), c(t, "thickfat"));
  const v = e.ability === "guts" && e.status && h;
  (v && (w = te(w, 1.5)),
    e.ability === "hustle" && h && (w = te(w, 1.5)),
    ((f === "band" && h) || (f === "specs" && !h && !n.useDefAtk)) && (w = te(w, 1.5)),
    u === "vest" && !(h || n.hitsDef) && (x = te(x, 1.5)),
    // 本家どおり: すなあらし中のいわタイプはとくぼう1.5倍、ゆき中のこおりタイプはぼうぎょ1.5倍
    ms(t) === "sand" && t.G.indexOf("rock") >= 0 && !(h || n.hitsDef) && (x = te(x, 1.5)),
    ms(t) === "snow" && t.G.indexOf("ice") >= 0 && (h || n.hitsDef) && (x = te(x, 1.5)),
    e.flashFire && n.type === "fire" && (w = te(w, 1.5)),
    e.ability === "hungry" && h && e.hp <= J(e.F / 2) && ((w = te(w, 1.2)), c(e, "hungry")),
    e.ability === "solarpower" && !h && r === "sun" && ((w = te(w, 1.3)), c(e, "solarpower")),
    Cl && (n.Pe || 0) > 0 && e.G.indexOf("normal") >= 0 && (i = te(i, 1.2)));
  let P = J(J((J((2 * C) / 5 + 2) * i * w) / x) / 50) + 2;
  e._spm && (P = te(P, 0.75)); // ダブル: 2体いじょうに あたる 全体技
  (r && Rt[r].boost === n.type && (P = te(P, Rt[r].mul)),
    o && (P = J(P * (e.ability === "sniper" ? 2.25 : 1.5))));
  const _ = s === void 0 ? 85 + Math.floor(Math.random() * 16) : s;
  ((P = J(J(P * _) / 100)),
    n.type !== "none" &&
      e.G.indexOf(n.type) >= 0 &&
      (P = te(P, e.ability === "adaptability" ? 2 : 1.5)));
  const K = He(n.type, t.G);
  if (K >= 1) P = P * K;
  else if (K > 0) {
    let fe = K;
    for (; fe < 1;) ((P = J(P / 2)), (fe *= 2));
  }
  P = evoFin(e, t, n, P, h, r, K);
  (h && e.status === "brn" && !v && !n.statusDouble && (P = te(P, 0.5)),
    t.ability === "heatproof" && n.type === "fire" && ((P = te(P, 0.5)), c(t, "heatproof")),
    t.ability ===
      "u\
ndead" &&
      t.hp <= J(t.F / 4) &&
      ((P = te(P, 0.75)), c(t, "undead")),
    t.ability === "spiritfur" && h && (P = te(P, 0.75)),
    Ul.indexOf(t.ability) >= 0 && t.hp >= t.F && ((P = te(P, 0.75)), c(t, t.ability)),
    t.ability === "wool" && n.type === "fire" && ((P = te(P, 2)), c(t, "wool")),
    t.ability === "fluffy" && (n.E && (P = te(P, 0.5)), n.type === "fire" && (P = te(P, 2))));
  const le = t.bt && t.bt.field && t.bt.field[t.q];
  return (
    le &&
      !o &&
      ((h && (le.reflect > 0 || le.veil > 0)) || (!h && (le.light > 0 || le.veil > 0))) &&
      (P = te(P, t.bt.A ? 2732 / 4096 : 0.5)),
    t.bt && t.bt.A && dGuard(t) && (P = te(P, 0.75)),
    f === "lifeorb" && (P = te(P, 1.3)),
    P < 1 && (P = 1),
    P
  );
}
function Js(e, t, n) {
  return e + (t - e) * n;
}
function Z(e, t, n) {
  return [Js(e[0], t[0], n), Js(e[1], t[1], n), Js(e[2], t[2], n)];
}
function g(e, t) {
  return [e[0] + t[0], e[1] + t[1], e[2] + t[2]];
}
function D(e, t) {
  return [e[0] * t, e[1] * t, e[2] * t];
}
function ss(e) {
  return e < 0 ? 0 : e > 1 ? 1 : e;
}
function Fi(e) {
  return ((e = ss(e)), e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2);
}
function wt(e) {
  return ((e = ss(e)), 1 - (1 - e) * (1 - e));
}
function $t(e) {
  return ((e = ss(e)), e * e);
}
function L(e, t, n) {
  return ss((e - t) / (n - t));
}
function Be(e, t) {
  const n = t[0] - e[0],
    o = t[2] - e[2],
    s = Math.sqrt(n * n + o * o) || 1;
  return [n / s, 0, o / s];
}
function ct(e) {
  return [e[2], 0, -e[0]];
}
function p(e) {
  try {
    return e();
  } catch (_) {
    return;
  }
}
const l = {
  O: [255, 255, 255, 1],
  ye: [255, 255, 255, 0],
  de: [255, 230, 80, 1],
  et: [255, 140, 0, 0],
  te: [255, 70, 60, 1],
  gt: [200, 30, 30, 0],
  je: [90, 150, 255, 1],
  Lt: [40, 80, 200, 0],
  ice: [170, 240, 255, 1],
  lt: [120, 200, 255, 0],
  Qe: [90, 210, 70, 1],
  Pt: [40, 140, 40, 0],
  be: [170, 255, 90, 1],
  an: [100, 220, 60, 0],
  qt: [60, 170, 50, 1],
  Oe: [140, 100, 60, 1],
  $t: [100, 70, 40, 0],
  ft: [160, 160, 160, 0.9],
  Ot: [110, 110, 110, 0],
  Ae: [225, 230, 245, 1],
  _t: [170, 180, 210, 0],
  Ue: [110, 255, 220, 0.9],
  bn: [60, 200, 255, 0],
  we: [255, 210, 60, 1],
  $e: [255, 160, 200, 1],
  fire: [255, 130, 30, 1],
  Et: [200, 40, 0, 0],
  Ze: [255, 210, 80, 1],
  le: [170, 90, 240, 1],
  tt: [90, 30, 160, 0],
  We: [120, 170, 255, 1],
  dark: [45, 30, 60, 1],
  ut: [20, 10, 30, 0],
  Ne: [70, 60, 80, 0.9],
  Ke: [150, 140, 130, 1],
  Wt: [100, 95, 90, 0],
};
function ji(e) {
  const t = e.X,
    n = e.Tt === void 0 ? 0.2 : e.Tt,
    o = typeof n == "number" ? [n, n, n] : n,
    s = e.c0 || l.O,
    a = e.c1 || [s[0], s[1], s[2], 0],
    r = e.wt || 0.6,
    i = e.size || 0.2,
    c = e.$ === void 0 ? 1 : e.$;
  p(() =>
    api.playParticleEffect({
      dir1: e.d1 || [-1, -1, -1],
      dir2: e.d2 || [1, 1, 1],
      pos1: [t[0] - o[0], t[1] - o[1], t[2] - o[2]],
      pos2: [t[0] + o[0], t[1] + o[1], t[2] + o[2]],
      texture: "square",
      minLifeTime: r * 0.6,
      maxLifeTime: r,
      minEmitPower: c * 0.5,
      maxEmitPower: c,
      minSize: i * 0.6,
      maxSize: i,
      manualEmitCount: e.n || 10,
      gravity: e.Ct || [0, 0, 0],
      colorGradients: [
        { timeFraction: 0, minColor: s, maxColor: e.c0b || s },
        { timeFraction: 1, minColor: a, maxColor: a },
      ],
      velocityGradients: [{ timeFraction: 0, factor: 1, factor2: 1 }],
      blendMode: 1,
    }),
  );
}
