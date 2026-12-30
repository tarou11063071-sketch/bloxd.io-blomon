// 11_battle_ai.js — バトルAI・技/交代選択・バトルログ
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function vt(e, t) {
  let n = 0;
  for (const o of e.moves) {
    if (o.pp <= 0) continue;
    const s = F[o.id],
      a = ha(e, t, s) * (s.acc === null ? 1 : s.acc / 100);
    n = Math.max(n, a / t.F);
  }
  return n;
}
function b0(e, t) {
  let n = -9,
    o = !0;
  for (const s in t.me) t.me[s] > 0 && ((n = Math.max(n, e.ie[s])), s !== "spe" && (o = !1));
  return o && e.ne && nt(e) > nt(e.ne) ? 9 : n;
}
function pa(e, t) {
  let n = 0;
  const o = (s) => e.moves.some((a) => F[a.id][s]);
  return (
    (Rt[t].boost ? e.G.indexOf(Rt[t].boost) >= 0 : (t === "sand" ? e.G.indexOf("rock") >= 0 : e.G.indexOf("ice") >= 0)) && (n += 1),
    o("weatherBall") && (n += 0.7),
    t === "snow" && o("snowSure") && (n += 0.6),
    t === "sun" && o("weatherHeal") && (n += 0.4),
    Vi[t] === e.ability && (n += 2),
    t === "sun" && e.ability === "solarpower" && (n += 1),
    t === "snow" && e.ability === "snowbody" && (n += 0.6),
    t === "sand" &&
      e.ability ===
        "sa\
ndforce" &&
      (n += 1),
    t === "sand" && (n += Ji(e) ? 0.3 : -0.4),
    n
  );
}
function S0(e, t, n) {
  const o = n.ce;
  if (e.ce && Rt[e.ce.type].sup) return -100; // 超天候は ふつうの てんきで うわがき できない
  if ((e.ce && e.ce.type === o) || ds(e)) return -100;
  let s = 0;
  for (const a of Xn(e.J[t.q])) s += pa(a, o);
  return (
    t.ne && (s -= pa(t.ne, o) * 1.5),
    e.ce && t.ne && (s += pa(t.ne, e.ce.type) * 0.8),
    s <= 0.5 ? -40 : Math.min(150, 30 + s * 25)
  );
}
function v0(e, t) {
  return (
    e.g === "status" &&
    e.Y !== "self" &&
    !e.hazard &&
    !e.ce &&
    !e.protect &&
    t &&
    (t.ability === "ironbody" || t.ability === "koutetsu" || t.ability === "goldcoat")
  );
}
function Hn(e) {
  let t = 0;
  for (const n of ["atk", "def", "spa", "spd", "spe"]) t += e.ie[n];
  return t;
}
function xr(e, t, n, o, s, a, r) {
  const i = e.field[t.q],
    c = e.field[n.q],
    f = et(e, n.q).filter((m) => !m.he && m.hp > 0).length,
    u = n.Ie.atk * Jt(n.ie.atk) >= n.Ie.spa * Jt(n.ie.spa),
    h = s ? 1.6 : 1;
  if (o.pivot) {
    if (!Lt(e, t.q).length) return -200;
    const m = vt(n, t) > vt(t, n) * 1.1;
    if (o.pivot === "baton") return Hn(t) >= 2 ? 90 * h : -60;
    let y = m ? 65 * h : -10;
    return (
      o.pivot === "chilly" && (y += nn(e) === "snow" ? -20 : 15),
      o.Z && (y += n.ie.atk > -2 ? 15 : -10),
      o.pivotHeal && (y += Lt(e, t.q).some((d) => d.hp < d.F * 0.7) ? 20 : 0),
      y
    );
  }
  if (o.refresh) return t.status && t.status !== "slp" && t.status !== "frz" ? 70 * h : -100;
  if (o.healBell)
    return e.J[t.q].filter((m) => m.hp > 0 && m.status).length >= (s ? 1 : 2) ? 75 * h : -100;
  if (o.focusEnergy) return t.focus || t.hp < t.F * 0.6 ? -80 : 35;
  if (o.spite) {
    const m = n.moves.find((y) => y.id === n._e);
    return m && m.pp > 0 && m.pp <= 6 ? 70 * h : -60;
  }
  if (o.endure)
    return t._e === "endure" || t._e === "protect" ? -100 : s && r && t.hp > 1 ? 60 : -20;
  if (o.screen === "reflect") return i.reflect > 0 ? -100 : u ? 85 * h : 20;
  if (o.screen === "light") return i.light > 0 ? -100 : u ? 20 : 85 * h;
  if (o.screen === "veil") return i.veil > 0 || nn(e) !== "snow" ? -100 : 95 * h;
  if (o.screen === "tail") return i.tail > 0 ? -100 : nt(t) <= nt(n) ? 80 * h : 25;
  if (o.screen === "trick") return e.trickRoom > 0 ? -100 : t.Ie.spe < n.Ie.spe ? 80 * h : -60;
  if (o.wish) return i.wish || t.hp > t.F * 0.65 ? -60 : 75 * h;
  if (o.yawn) return n.status || n.drowsy || Cn(n, "slp") ? -100 : 70 * h;
  if (o.phaze) {
    if (!f) return -200;
    const m = Hn(n);
    return m >= 2 ? 90 * h + m * 10 : e.He[n.q].rocks || e.He[n.q].spikes ? 45 * h : -40;
  }
  if (o.painSplit) return n.hp > t.hp * 1.4 && t.hp < t.F * 0.6 ? 80 * h : -60;
  if (o.bellyDrum)
    return t.hp > t.F * 0.6 && t.ie.atk < 6 && (!s || (a && a.dmg < t.hp * 0.35)) ? 85 * h : -100;
  if (o.meanLook) return n.ht === t || !f ? -100 : 25;
  if (o.destinyBond) return t.hp < t.F * 0.3 && (!s || r) ? 95 * h : -80;
  if (o.memento) return t.hp < t.F * 0.25 ? 65 * h : -100;
  if (o.defog) {
    const m = e.He[t.q].rocks || e.He[t.q].spikes,
      y = c.reflect || c.light || c.veil;
    return (m ? 70 : 0) + (y ? 60 : 0) || -60;
  }
  if (o.strengthSap)
    return t.hp < t.F * 0.65 && n.ie.atk > -6 ? (u ? 85 * h : 55) : u && n.ie.atk > -2 ? 40 : -50;
  if (o.hazard === "spikes") {
    const m = e.He[n.q].spikes || 0;
    return m >= 3 || f < 1 ? -100 : (e.turn <= 3 ? 65 : 40) * h - m * 12;
  }
  return null;
}
function M0(e, t) {
  const n = t.ne;
  if (t.Te > 0 && t.moves[t.Re] && t.moves[t.Re].pp > 0) return t.Re;
  const o = Xn(e.J[n.q]).length;
  let s = -1,
    a = -9999;
  for (let r = 0; r < t.moves.length; r++) {
    const i = t.moves[r];
    if (i.pp <= 0) continue;
    const c = F[i.id];
    if ((t.Ee > 0 && c.g === "status") || Po(t, r)) continue;
    let f = 0;
    const u = c.g === "status" ? xr(e, t, n, c, !1) : null;
    if (u !== null) f = u;
    else if (c.rest) f = t.hp < t.F * 0.4 && t.status !== "slp" ? 85 : -100;
    else if (c.heal) f = t.hp < t.F * 0.5 ? 90 : -100;
    else if (c.taunt) f = n.Ee > 0 || !n.moves.some((h) => F[h.id].g === "status") ? -100 : 55;
    else if (c.Z && c.g === "status") f = n.ie.atk > -2 ? 40 : -50;
    else if (c.Xt) f = t.jt === 0 ? 95 : -999;
    else if (c.protect) f = t._e === "protect" ? -50 : n.nt ? 60 : 12;
    else if (c.leechSeed) f = n.nt || n.G.indexOf("grass") >= 0 ? -100 : 75;
    else if (c.hazard) f = e.He[n.q].rocks || o < 2 ? -100 : 72;
    else if (c.De)
      f =
        n.status ||
        Cn(n, c.De) ||
        (c.powder && n.G.indexOf("grass") >= 0) ||
        (c.De === "brn" && n.Ie.atk < n.Ie.spa)
          ? -100
          : 70;
    else if (c.encore) {
      const h = n._e ? F[n._e] : null;
      f = n.Te > 0 || !h || n._e === "encore" ? -100 : h.g === "status" ? 85 : 5;
    } else if (c.ce) f = S0(e, t, c);
    else if (c.haze) f = Hn(n) - Hn(t) >= 2 ? 90 : -100;
    else if (c.me) f = b0(t, c) < 2 && t.hp > t.F * 0.6 ? (c.me.atk >= 2 ? 65 : 50) : 0;
    else {
      const h = ha(t, n, c) * (c.acc === null ? 1 : c.acc / 100);
      ((f = h >= n.hp ? 150 + h / 10 : (h / n.hp) * 100),
        c.pivot && Lt(e, t.q).length && vt(n, t) > vt(t, n) && (f += 18),
        c.dragOut && Hn(n) >= 2 && Lt(e, n.q).length && (f += 35),
        (c.Pe || 0) > 0 && h >= n.hp && nt(t) < nt(n) && (f += 60),
        c.tn && (f *= 0.8),
        c.qe && t.hp < t.F * 0.3 && (f -= 20),
        c.drain && t.hp < t.F * 0.6 && (f += 15));
    }
    (v0(c, n) && (f = -200), (f += Math.random() * 18), f > a && ((a = f), (s = r)));
  }
  return s;
}
const Ao = [
  {
    id: "wood",
    name: "木",
    color: "#b45309",
    ai: "weak",
    rt: ["一般"],
    ev: !1,
    plan: !1,
    Xe: 0,
    Mt: 40,
    a: "一般の ブロモンだけ。わざは てきとう（はじめての人むけ）",
  },
  {
    id: "stone",
    name: "石",
    color:
      "\
#a8a29e",
    ai: "normal",
    rt: ["一般"],
    ev: !1,
    plan: !1,
    Xe: 0.3,
    Mt: 70,
    a: "タイプの あいしょうを かんがえて わざを えらぶ",
  },
  {
    id: "iron",
    name: "鉄",
    color: "#cbd5e1",
    ai: "normal",
    rt: ["一般", "600族"],
    ev: !1,
    plan: !1,
    Xe: 0.08,
    Mt: 100,
    yn: !0,
    a: "600族が はいる。あんていした わざえらび",
  },
  {
    id: "gold",
    name: "金",
    color: "#facc15",
    ai: "strong",
    rt: ["一般", "600族"],
    ev: !0,
    plan: !1,
    Xe: 0.2,
    Mt: 150,
    wn: "support",
    yn: !0,
    a: "のうりょくポイントを ふった 型。じょうたいいじょうや ほじょわざも つかう",
  },
  {
    id: "diamond",
    name: "ダイヤ",
    color: "#67e8f9",
    ai: "strong",
    rt: ["一般", "600族", "準伝説"],
    ev: !0,
    plan: !0,
    Xe: 0.06,
    Mt: 220,
    a: "こうたいを よむ。天候パーティや 準伝説も でてくる",
  },
  {
    id: "moon",
    name: "ムーンオーブ",
    color: "#c4b5fd",
    ai: "strong",
    rt: ["一般", "600族", "準伝説", "禁止伝説"],
    ev: !0,
    plan: !0,
    Xe: 0,
    Mt: 300,
    best: !0,
    a: "さいきょうの AI と さいてきな パーティ。禁止伝説も 1たい でてくる",
  },
];
function Ho(e) {
  return Ao.find((t) => t.id === e || t.name === e) || Ao[2];
}
const qe = {
    A: { name: "レギュレーションA", rt: ["一般", "600族"], a: "一般 ＋ 600族" },
    B: { name: "レギュレーションB", rt: ["一般", "600族", "準伝説"], a: "一般 ＋ 600族 ＋ 準伝説" },
    C: {
      name: "レギュレーションC",
      rt: ["一般", "600族", "準伝説", "禁止伝説"],
      a: "すべて OK（禁止伝説は パーティに 1たいまで）",
    },
  },
  bs = "禁止伝説";
function Pr(e) {
  return qe[e] ? e : "C";
}
const $f = ["okonomiyaki16578"];
let gt = "C";
function $n(e) {
  const t = p(() => api.getEntityName(e));
  return $f.indexOf(String(t || "")) >= 0;
}
function Cr(e, t) {
  const n = qe[Pr(t)],
    o = e.filter((a) => n.rt.indexOf(j[a].W) < 0);
  if (o.length)
    return `${n.name}では つかえない：${o.map((a) => j[a].name + "（" + j[a].W + "）").join("・")}`;
  const s = e.filter((a) => j[a].W === bs);
  return s.length > 1 ? `禁止伝説は 1たいまで：${s.map((a) => j[a].name).join("・")}` : null;
}
function Ss(e) {
  if (e.Te > 0 && e.moves[e.Re] && e.moves[e.Re].pp > 0) return [e.Re];
  const t = [];
  for (let n = 0; n < e.moves.length; n++)
    e.moves[n].pp <= 0 || (e.Ee > 0 && F[e.moves[n].id].g === "status") || Po(e, n) || t.push(n);
  return t;
}
function ln(e, t) {
  let n = { dmg: 0, prio: 0, ee: -1 };
  for (const o of Ss(e)) {
    const s = F[e.moves[o].id];
    if (s.g === "status") continue;
    const a = ha(e, t, s) * (s.acc === null ? 1 : s.acc / 100);
    a > n.dmg && (n = { dmg: a, prio: s.Pe || 0, ee: o });
  }
  return n;
}
function da(e, t, n, o) {
  return n !== o ? n > o : nt(e) > nt(t);
}
function x0(e, t) {
  const n = t.ne,
    o = Ss(t);
  if (t.Te > 0) return o[0];
  const s = ln(n, t),
    a = n._e ? F[n._e] : null,
    r = Xn(e.J[n.q]).length;
  let i = -1,
    c = -9999;
  for (const f of o) {
    const u = F[t.moves[f].id],
      h = u.Pe || 0,
      m = da(t, n, h, s.prio),
      y = !m && s.dmg >= t.hp;
    let d = 0;
    if (u.g !== "status")
      if (u.tn && a && a.g === "status") d = -50;
      else {
        const w = ha(t, n, u) * (u.acc === null ? 1 : u.acc / 100);
        (Vs(t, n, u, !1, 85) >= n.hp && (u.acc === null || u.acc >= 100)
          ? (d = m ? 400 : 250)
          : w >= n.hp
            ? (d = m ? 300 : 200)
            : (d = (w / n.hp) * 100),
          u.pivot && Lt(e, t.q).length && s.dmg > t.hp * 0.45 && (d += 25),
          u.dragOut && Hn(n) >= 2 && Lt(e, n.q).length && (d += 60),
          y && (d *= 0.15),
          u.qe && Math.round(w * u.qe) >= t.hp && w < n.hp && (d -= 80),
          u.drain && t.hp < t.F * 0.6 && (d += 15),
          u.Le && (d += 4),
          u.j && t.ability !== "sheerforce" && (d += 6));
      }
    else if (xr(e, t, n, u, !0, s, y) !== null) d = xr(e, t, n, u, !0, s, y);
    else if (u.rest) d = t.hp < t.F * 0.35 && t.status !== "slp" && s.dmg < t.F * 0.5 ? 150 : -100;
    else if (u.heal) d = t.hp < t.F * 0.5 && s.dmg < t.F * 0.5 ? 145 : t.hp < t.F * 0.7 ? 40 : -100;
    else if (u.taunt) {
      const w = n.moves.some((x) => F[x.id].g === "status");
      ((d = n.Ee > 0 || !w ? -100 : a && a.g === "status" ? 150 : 80), y && (d -= 100));
    } else if (u.Z) d = (n.Ie.atk >= n.Ie.spa ? n.ie.atk : n.ie.spa) > -2 && !y ? 70 : -50;
    else if (u.Xt) d = t.jt === 0 ? 140 : -999;
    else if (u.ce) ((d = S0(e, t, u) * 1.1), y && (d -= 100));
    else if (u.haze) {
      const w = Hn(n) - Hn(t);
      d = w >= 2 ? 120 + w * 10 : -100;
    } else if (u.me) {
      const w = s.dmg < t.hp * 0.4,
        x = b0(t, u);
      d = w && x < 4 ? 160 : x < 2 && s.dmg < t.hp * 0.6 ? 60 : -20;
    } else if (u.De)
      ((d =
        !n.status &&
        !Cn(n, u.De) &&
        !(u.powder && n.G.indexOf("grass") >= 0) &&
        (u.De !== "brn" || n.Ie.atk > n.Ie.spa * 1.1)
          ? u.De === "slp"
            ? 160
            : 145
          : -100),
        y && (d -= 100));
    else if (u.hazard)
      ((d = e.He[n.q].rocks || r < 2 ? -100 : e.turn <= 3 ? 155 : 90), y && (d -= 100));
    else if (u.leechSeed) d = n.nt || n.G.indexOf("grass") >= 0 ? -100 : 120;
    else if (u.protect) {
      const w = n.nt || n.status === "brn" || n.status === "psn";
      d = t._e === "protect" ? -100 : w ? 130 : y ? 70 : 10;
    } else u.encore && (d = a && a.g === "status" && n.Te === 0 ? 170 : -50);
    (v0(u, n) && (d = -200), (d += Math.random() * 6), d > c && ((c = d), (i = f)));
  }
  return i;
}
function P0(e, t) {
  return e.He[1].rocks ? He("rock", t.G) / 8 : 0;
}
function Of(e) {
  const t = e.Q[1],
    n = e.Q[0];
  if (t.Te > 0) return { type: "move", ee: x0(e, t) };
  const o = ln(n, t),
    s = ln(t, n),
    a = da(t, n, s.prio, o.prio),
    r = s.dmg >= n.hp && a,
    i = o.dmg >= t.hp * 0.9 && !a,
    c = s.dmg < n.hp * 0.25 && o.dmg > t.hp * 0.45;
  if (!r && (i || c) && !So(e, t)) {
    let f = null,
      u = -9;
    for (const h of et(e, 1)) {
      if (h.he) continue;
      const m = ln(n, h).dmg / h.hp + P0(e, h),
        d = ln(h, n).dmg / n.hp - m * 1.2;
      m < 0.6 && d > u && ((u = d), (f = h));
    }
    if (f && u > -0.1) return { type: "switch", to: f };
  }
  return { type: "move", ee: x0(e, t) };
}
function Tf(e) {
  evoCpu(e);
  if (e.Q[1].Nt) return { type: "recharge" };
  if (e.Q[1].vt) return { type: "move", ee: e.Q[1].gn };
  if (e.Xe && Math.random() < e.Xe) {
    const a = Ss(e.Q[1]);
    if (a.length) return { type: "move", ee: a[Math.floor(Math.random() * a.length)] };
  }
  if (e.level === "strong") return Of(e);
  if (e.level === "weak") {
    const a = e.Q[1],
      r = Ss(a);
    return r.length && Math.random() < 0.5
      ? { type: "move", ee: r[Math.floor(Math.random() * r.length)] }
      : { type: "move", ee: M0(e, a) };
  }
  const t = e.Q[1],
    n = e.Q[0],
    o = vt(t, n),
    s = vt(n, t);
  if (t.Te === 0 && o < 0.2 && s > 0.45 && Math.random() < 0.6 && !So(e, t)) {
    let a = null,
      r = -9;
    for (const i of et(e, 1)) {
      if (i.he) continue;
      const c = vt(i, n) - vt(n, i) * 0.8;
      c > r && ((r = c), (a = i));
    }
    if (a && r > 0.1)
      return {
        type: "\
switch",
        to: a,
      };
  }
  return { type: "move", ee: Math.random() < 0.5 ? x0(e, t) : M0(e, t) };
}
function Ar(e) {
  // シングル用(ダブルは dRepl)
  const t = e.Q[0],
    n = e.J[1].filter((a) => !a.he && a !== e.Q[1]);
  if (e.level === "weak") return n.length ? n[Math.floor(Math.random() * n.length)] : null;
  if (e.level === "strong") {
    let a = null,
      r = -99;
    for (const i of n) {
      const c = ln(i, t),
        f = ln(t, i);
      let u = c.dmg / t.hp - (f.dmg / i.hp + P0(e, i)) * 1.1;
      (c.dmg >= t.hp && da(i, t, c.prio, f.prio) && (u += 2), u > r && ((r = u), (a = i)));
    }
    return a;
  }
  let o = null,
    s = -99;
  for (const a of e.J[1]) {
    if (a.he || a === e.Q[1]) continue;
    const r = vt(a, t) - vt(t, a) * 0.6 + (a.hp / a.F) * 0.2;
    r > s && ((s = r), (o = a));
  }
  return o;
}
function $o(e) {
  const t = Math.max(0, Math.round(e.Ye));
  return t <= 0 ? 0 : Math.max(1, Math.min(100, Math.round((t / e.F) * 100)));
}
function ma(e, t) {
  const o = Math.max(0, e.Ye) / e.F;
  let s = Math.round(o * 10);
  e.Ye > 0 && s === 0 && (s = 1);
  const a = o > 0.5 ? "#4d8" : o > 0.2 ? "#fc1" : "#f77",
    r = t ? ` ${Math.max(0, Math.round(e.Ye))}/${e.F}` : ` ${$o(e)}%`;
  return [
    { str: "■".repeat(s), style: { color: a } },
    {
      str:
        "■".repeat(10 - s) +
        r +
        `
`,
      style: { color: "#555" },
    },
  ];
}
function C0(e) {
  const t = [],
    b0 = e.ieB || e.bt,
    v = e.ieD && b0 && (b0.cur || (b0.Yt && b0.Yt.length)) ? e.ieD : e.ie; // 演出が追いつくまでは表示用の段階
  e.status && t.push(ns[e.status]);
  for (const n of ["atk", "def", "spa", "spd", "spe"])
    v[n] && t.push(`${ir[n]}${v[n] > 0 ? "+" : ""}${v[n]}`);
  return (
    e.nt && t.push("やどりぎ"),
    e.salted && t.push("しおづけ"),
    e.Te > 0 && t.push("アンコール"),
    e.Ee > 0 && t.push("ちょうはつ"),
    e.vt && t.push("ひかりを ためている"),
    e.perish > 0 && t.push("ほろび" + e.perish),
    e.bt && onF(e.bt, e) && So(e.bt, e) && t.push("にげられない"),
    t.join(" ")
  );
}
function Hr(e, t, n) {
  if (((e = on(n, e)), e.g === "status")) return { t: "－ へんかわざ", c: "#aaa" };
  const o = He(e.type, t.G),
    s =
      n && n.G.indexOf(e.type) >= 0
        ? n.ability === "adaptability"
          ? "  いっち×2"
          : "  いっち×1.5"
        : "";
  return o === 0
    ? { t: "× こうかなし", c: "#777" }
    : o > 1
      ? { t: "◎ こうかばつぐん" + s, c: "#f77" }
      : o < 1
        ? { t: "△ いまひとつ" + s, c: "#9cf" }
        : { t: "○ こうかあり" + s, c: "#fff" };
}
function ga(e, t) {
  return e.J[t].map((n) => (n.he ? "○" : "●")).join("");
}
function At(e) {
  return e.G.map((t) => Y[t].name).join("/");
}
function Bf(e) {
  const t = e.Q[$],
    n = e.Q[1 - $],
    o = [],
    s = gr(e);
  s && o.push(s);
  const a = Mr(e);
  (a && o.push(a),
    o.push({
      str: `${n.name}  ${ga(e, 1 - $)}
`,
      style: { color: "#fca5a5" },
    }));
  for (const c of ma(n, !1)) o.push(c);
  o.push({
    str: `
${t.name}  ${ga(e, $)}
`,
    style: { color: "#93c5fd" },
  });
  for (const c of ma(t, !0)) o.push(c);
  o.push({
    str: `
─────────────
`,
    style: { color: "#64748b" },
  });
  for (let c = 0; c < t.moves.length; c++) {
    const f = t.moves[c],
      u = on(t, F[f.id]),
      h = Hr(u, n, t),
      m = f.pp <= 0 || (t.Te > 0 && c !== t.Re) || (t.Ee > 0 && u.g === "status") || Po(t, c);
    (o.push({ str: ` ${c + 1} `, style: { color: "#0f172a", fontWeight: "bold" } }),
      o.push(Nt(Dn[u.type], m ? "#555" : Y[u.type].color)),
      o.push({ str: ` ${u.name}`, style: { color: m ? "#666" : "#fff", fontWeight: "bold" } }),
      o.push({
        str: `   ${f.pp}/${f.maxPp}
`,
        style: { color: f.pp === 0 ? "#f87171" : "#e2e8f0" },
      }),
      o.push({ str: `      ${Y[u.type].name}  `, style: { color: Y[u.type].color } }),
      o.push({
        str: `${h.t}
`,
        style: { color: h.c },
      }));
  }
  const r = et(e, $),
    i = t.hp > 0 && So(e, t);
  return (
    o.push({
      str: `─────────────
`,
      style: { color: "#64748b" },
    }),
    r.forEach((c, f) => {
      (o.push({ str: ` ${5 + f} `, style: { color: "#0f172a", fontWeight: "bold" } }),
        o.push({
          str: c.he
            ? `${c.name}（ひんし）
`
            : `${i ? "こうたい できない" : "こうたい"}  ${c.name}  HP ${$o(c)}%
`,
          style: { color: c.he || i ? "#666" : Y[c.G[0]].color },
        }));
    }),
    o.push({ str: " 9 ", style: { color: "#0f172a", fontWeight: "bold" } }),
    o.push({ str: "こうさん（2かい おす）", style: { color: "#f87171" } }),
    o
  );
}
function Df(e) {
  if (e.A) return dDf(e);
  const t = e.Q[$],
    n = e.Q[1 - $],
    o = [],
    s = gr(e);
  s && o.push(s);
  const a = Mr(e);
  a && o.push(a);
  const r = C0(n),
    i = C0(t);
  o.push({
    str: `${n.name} ${ga(e, 1 - $)}${
      r
        ? `
` + r
        : ""
    }
`,
    style: { color: "#fff" },
  });
  for (const c of ma(n, !1)) o.push(c);
  o.push({
    str: `
${t.name} ${t.ability ? _e[t.ability].name : ""} ${ga(e, $)}${
      i
        ? `
` + i
        : ""
    }
`,
    style: { color: "#fff" },
  });
  for (const c of ma(t, !0)) o.push(c);
  return o;
}
function If(e) {
  const t = [
    {
      str: `せんしゅつ  ${e.orders[$].length}/${selN(e)}
`,
      style: { color: "#fcd34d", fontWeight: "bold" },
    },
  ];
  for (let n = 0; n < e.J[$].length; n++) {
    const o = e.J[$][n],
      s = e.orders[$].indexOf(n);
    let a = "",
      r = 0;
    for (const i of e.J[1 - $]) {
      const c = Eo(o, i);
      ((a += pc[String(c)].t), (r += c));
    }
    (t.push({
      str: `${n + 1} ${s >= 0 ? "［" + (s + 1) + "］" : "［ ］"} ${o.name}（${At(o)}） `,
      style: { color: s >= 0 ? "#fcd34d" : "#fff" },
    }),
      t.push({
        str:
          a +
          `
`,
        style: { color: r > 0 ? "#4ade80" : r < 0 ? "#f87171" : "#e2e8f0" },
      }));
  }
  return (
    t.push({
      str: `F ${e.orders[$].length >= Math.min(selN(e), e.J[$].length) ? "せんしゅつ かんりょう！" : "あと " + (Math.min(selN(e), e.J[$].length) - e.orders[$].length) + "たい えらぶと けってい できる（" + e.orders[$].length + "/" + selN(e) + "）"}
あいて：${e.J[1 - $].map((n, o) => o + 1 + n.name).join(" ")}
◎ゆうり ○ややゆうり －ごかく △ややふり ×ふり`,
      style: { color: "#94a3b8" },
    }),
    t
  );
}
function Rf(e) {
  const t = [
    {
      str: `つぎの ブロモンを えらぶ
`,
      style: { color: "#fcd34d", fontWeight: "bold" },
    },
  ];
  return (
    et(e, $).forEach((n, o) => {
      (t.push({ str: ` ${5 + o} `, style: { color: "#0f172a", fontWeight: "bold" } }),
        t.push(Nt(Dn[n.G[0]], n.he ? "#555" : Y[n.G[0]].color)),
        t.push({
          str: ` ${n.name}  ${n.he ? "ひんし" : "HP " + n.hp + "/" + n.F}
`,
          style: { color: n.he ? "#666" : "#fff", fontWeight: "bold" },
        }));
    }),
    t.push({ str: " 9 ", style: { color: "#0f172a", fontWeight: "bold" } }),
    t.push({ str: "こうさん（2かい おす）", style: { color: "#f87171" } }),
    t
  );
}
function zf(e) {
  let t;
  return (
    e.oe === "select" && !e.choice[$]
      ? (t = Bf(e))
      : e.oe === "preview"
        ? (t = If(e))
        : e.oe === "replace" && e.replNeed[$] && !e.repl[$]
          ? (t = Rf(e))
          : (t = Df(e)),
    Al ? t : t.map((n) => n.str).join("")
  );
}
function ft(e, t) {
  const n = e.bmenu && e.bmenu[$];
  p(() => z(Ve(e), "middleTextLower", n ? "" : _l(t, $)));
}
