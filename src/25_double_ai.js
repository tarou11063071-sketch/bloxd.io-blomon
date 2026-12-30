// 25_double_ai.js — ダブルバトルの CPU(6だんかい)・チームづくり・コンボ
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・dCpu: 2たいの こうどうの くみあわせを ぜんぶ ならべ、そのターンを かんたんに シミュレーションして いちばん よい ものを えらぶ。
// ・コンボ(DB_COMBO)の せんぱつ には m.cmb = ターンごとの わざ が つき、その わざに ボーナスが つく。
// ・つよさ DB_LV: r=てきとうに うごく かくりつ / n=はんだんの ぶれ / s=コンボどおりに うごく かくりつ / k=よみの ふかさ(あいての うごきの パターン数) / sw=こうたいする
const DB_LV = [
  { r: 0.6, n: 0.6, s: 0.35, k: 1 },
  { r: 0.3, n: 0.4, s: 0.6, k: 1 },
  { r: 0.12, n: 0.25, s: 0.8, k: 1 },
  { r: 0.03, n: 0.12, s: 0.9, k: 2, sw: 1 },
  { r: 0, n: 0.04, s: 1, k: 3, sw: 1 },
  { r: 0, n: 0.01, s: 1, k: 4, sw: 1 },
];
// チームが コンボなしに なる かくりつ / コンボを つかうとき「あまり つよくない コンボ」に なる かくりつ(木→ムーンオーブ)
const DB_PLAIN = [0.75, 0.6, 0.45, 0.3, 0.18, 0.08],
  DB_ABIL = 0.8, // コンボを つかうとき「とくせいを いかす コンボ」から えらぶ わりあい(のこりは わざどうしの コンボ)
  DB_WEAK = [0.7, 0.5, 0.3, 0.15, 0.07, 0.02];
function dLvI(e) {
  if (e.dlv !== void 0) return e.dlv;
  const i = Ao.findIndex((x) => x.id === e.Ft);
  return i >= 0 ? i : e.level === "strong" ? 4 : e.level === "weak" ? 0 : 2;
}
const dHas = (m, k) => m.moves.some((x) => x.id === k && x.pp > 0);
function dAcc(e, a, r) {
  if (r.acc === null || (r.snowSure && (nn(e) === "snow" || nn(e) === "fubuki"))) return 1;
  return Math.min(1, (r.acc / 100) * (a.ability === "compoundeyes" ? 1.3 : 1) * (e.grav > 0 ? 5 / 3 : 1));
}
// a の わざ r が x に あたえる ダメージ(きたいち)。sp = 2たい いじょうに あたる
function dDmg(e, a, x, r, sp) {
  if (r.g === "status" || (r.Xt && a.jt > 0) || r.counter) return 0;
  a._spm = sp;
  let d = ha(a, x, r.selfKO ? Object.assign({}, r, { selfKO: 0 }) : r) * dAcc(e, a, r);
  a._spm = !1;
  if (r.tn) d *= 0.75;
  if (x.q === a.q && x.ability === "telepathy") d = 0;
  return x.ability === "koutetsu" || x.ability === "dodge" ? d * (x.ability === "dodge" ? 0.8 : 1) : d;
}
// へんかわざが きかない あいて
function dNoSt(e, a, x, r) {
  return (
    x.q !== a.q &&
    (x.ability === "ironbody" || x.ability === "koutetsu" || x.ability === "goldcoat" || (a.ability === "prankster" && x.G.indexOf("dark") >= 0) || (r.powder && x.G.indexOf("grass") >= 0) || (r.sound && x.ability === "soundproof"))
  );
}
function dCat(m) {
  let a = 0,
    c = 0;
  for (const x of m.moves) {
    const f = F[x.id];
    f.g === "physical" && (a = Math.max(a, f.$ || 0));
    f.g === "special" && (c = Math.max(c, f.$ || 0));
  }
  return [a * m.Ie.atk >= c * m.Ie.spa * 0.7 && a > 0, c * m.Ie.spa >= a * m.Ie.atk * 0.7 && c > 0];
}
// のうりょくの へんか z の ねうち(m が うける とき)
function dBoost(m, z) {
  const c = dCat(m);
  let v = 0;
  for (const s in z) {
    const n = z[s],
      w = s === "atk" ? (c[0] ? 0.17 : 0) : s === "spa" ? (c[1] ? 0.17 : 0) : s === "spe" ? 0.09 : s === "acc" || s === "eva" ? 0.04 : 0.06;
    v += w * n * (n > 0 ? Math.max(0.1, 1 - Math.max(0, m.ie[s]) / 4) : 1);
  }
  return v;
}
// こうげき いがいの ねうち(だいたい「あいて 1たいを たおす」= 1.2)。x = ねらう あいて
function dUtil(e, m, r, x) {
  const q = m.q,
    fi = e.field[q],
    y = allyOf(e, m),
    hp = m.hp / m.F,
    fs = foesOf(e, m),
    ac = dAcc(e, m, r),
    mine = Xn(e.J[q]).filter((a) => a.hp > 0),
    slow = () => mine.reduce((s, a) => s + fs.filter((f) => a.Ie.spe < f.Ie.spe).length, 0) / Math.max(1, mine.length * fs.length);
  if (r.g !== "status") {
    let v = 0;
    if (x && x.q !== q) {
      for (const z of r.j || []) z.self ? (v += dBoost(m, z.self) * (z.N / 100)) : (v += (z.N / 100) * (z.status ? 0.15 : z.Z ? -dBoost(x, z.Z) * 0.7 : 0.05));
      r.knockOff && x.item && !x.itemGone && (v += 0.06);
      r.kn && (v += 0.04);
    }
    r.zt && (v += dBoost(m, r.zt) * 0.8);
    r.recharge && (v -= 0.3);
    r.pivot && Lt(e, q).length && (v += 0.05);
    return v;
  }
  if (x && dNoSt(e, m, x, r)) return -0.3;
  if (r.protect) return (y ? -0.12 : -0.24) - 0.25 * m.Ve;
  if (r.endure) return -0.2;
  switch (r.db) {
    case "follow":
      return y ? -0.02 : -0.5;
    case "help":
    case "wide":
    case "quick":
      return y || r.db !== "help" ? -0.02 : -0.5;
    case "hpulse":
      return x.q === q ? (x.hp < x.F * 0.75 ? Math.min(0.5, 1 - x.hp / x.F) * 0.75 : -0.3) : -1;
    case "dew":
      return [m, y].reduce((s, a) => s + (a ? Math.min(0.25, 1 - a.hp / a.F) * 0.6 + (r.cure && a.status ? 0.2 : 0) : 0), -0.05);
    case "aroma":
      return y ? dBoost(y, { spd: 1 }) : -0.5;
    case "cheer":
      return y && !y.focus ? 0.12 : -0.4;
    case "mat":
    case "craft":
      return y ? -0.04 : -0.4;
    case "acu":
      return 0.06;
    case "hands":
      return -0.18;
    case "spot":
      return x.q === q ? -0.02 : -0.3;
    case "psych":
    case "heart":
      return x.q === q && r.db === "heart" ? -0.1 : Hn(x) > Hn(m) ? 0.12 * (Hn(x) - Hn(m)) * (r.db === "heart" ? 1.6 : 1) : -0.3;
    case "venom":
      return x && x.status === "psn" ? -dBoost(x, { atk: -1, spa: -1, spe: -1 }) * 0.8 : -0.05;
    case "coach":
      return y ? dBoost(y, { atk: 1, def: 1 }) * 1.2 : -0.5;
    case "deco":
      return y ? dBoost(y, { atk: 2, spa: 2 }) : -0.5;
    case "after":
      return y ? -0.02 : -0.5;
    case "quash":
      return 0;
    case "inst":
      return y && y._e && F[y._e] && F[y._e].g !== "status" ? 0 : -0.4;
    case "swap":
      return y ? 0.05 : -0.5;
    case "skill":
    case "entr":
      return x.q === q ? (r.db === "skill" && (x.ability === "intimidate" || hr[x.ability]) && x.ability !== m.ability ? 0.2 : r.db === "entr" && m.ability === "prankster" && x.ability !== "prankster" && x.moves.some((a) => F[a.id].g === "status" && !F[a.id].protect) ? 0.12 : -0.15) : x.ability !== m.ability && /^(moonguard|adaptability|toughclaws|guts|sandrush|slushrush|chlorophyll|friendguard|intimidate|prankster)$/.test(x.ability) ? 0.12 : -0.15;
    case "perish":
      return act(e).every((a) => a.perish > 0 || a.hp <= 0) ? -0.5 : mine.length > Xn(e.J[1 - q]).length || act(e).some((a) => a.q === q && a.ability === "stalker") ? 0.5 : mine.length >= 3 ? 0.2 : -0.2;
    case "grav":
      return e.grav > 0 ? -0.5 : 0.12;
  }
  if (r.screen === "tail") return fi.tail > 0 ? -0.5 : e.trickRoom > 1 ? -0.3 : 0.3 + 0.15 * slow();
  if (r.screen === "trick") {
    const s = slow();
    return e.trickRoom > 0 ? (s > 0.5 ? -0.7 : 0.6) : s > 0.55 ? 0.7 * s : -0.5;
  }
  if (r.screen === "safe") return fi.safe > 0 ? -0.5 : 0.12 + (fs.some((f) => f.moves.some((a) => F[a.id].De || F[a.id].yawn)) ? 0.15 : 0);
  if (r.screen) {
    const k = r.screen;
    if (fi[k] > 0 || (k === "veil" && ((nn(e) !== "snow" && nn(e) !== "fubuki") || fi.veil > 0))) return -0.5;
    const n = fs.filter((f) => dCat(f)[k === "light" ? 1 : 0]).length;
    return k === "veil" ? 0.5 : 0.12 + 0.12 * n;
  }
  if (r.ce) {
    if (e.ce && (Rt[e.ce.type].sup || e.ce.type === r.ce)) return -0.5;
    let v = 0.02;
    for (const a of mine) v += pa(a, r.ce) * 0.09;
    for (const f of fs) v -= pa(f, r.ce) * 0.12;
    return v;
  }
  if (r.bellyDrum) return hp > 0.55 && m.ie.atk < 3 ? 0.8 : -0.6;
  if (r.rest) return hp < 0.35 ? 0.25 : -0.4;
  if (r.heal || r.strengthSap) return hp < 0.65 ? Math.min(0.5, 1 - hp) * 0.7 + (r.strengthSap ? 0.12 : 0) : -0.3;
  if (r.wish) return hp < 0.7 && !fi.wish ? 0.2 : -0.1;
  if (r.me) return dBoost(m, r.me) * (0.4 + 0.6 * hp) + (r.party && y ? dBoost(y, r.me) : 0) - (r.me.def < 0 ? 0.04 : 0);
  if (r.focusEnergy) return m.focus ? -0.3 : 0.12;
  if (r.haze) {
    const s = act(e).reduce((a, b2) => a + (b2.q === q ? -1 : 1) * Hn(b2), 0);
    return s >= 2 ? 0.1 * s : -0.3;
  }
  if (r.refresh || r.healBell) return mine.some((a) => a.status) ? 0.2 : -0.4;
  if (r.destinyBond) return hp < 0.4 ? 0.35 : hp < 0.7 ? 0.1 : -0.1;
  if (r.pivot) return Lt(e, q).length ? (r.pivot === "baton" ? (Hn(m) >= 2 ? 0.3 : -0.1) : r.Z && x ? -dBoost(x, r.Z) * 0.8 + 0.05 : 0.05) : r.Z ? 0.05 : -0.5;
  if (r.hazard) return r.hazard === "spikes" ? ((e.He[1 - q].spikes || 0) < 2 && Lt(e, 1 - q).length ? 0.1 : -0.3) : !e.He[1 - q].rocks && Lt(e, 1 - q).length ? 0.17 : -0.4;
  if (r.defog) return e.He[q].rocks || e.field[1 - q].reflect || e.field[1 - q].veil || e.field[1 - q].light ? 0.2 : -0.3;
  if (!x) return -0.1;
  if (r.De) {
    if (x.status || Cn(x, r.De) || (e.field[x.q].safe > 0 && x.q !== q)) return -0.4;
    if (x.q === q) return x.ability === "guts" ? 0.45 : -1;
    return ac * (r.De === "slp" ? 0.6 : r.De === "brn" ? (x.ability === "guts" ? -0.3 : dCat(x)[0] ? 0.32 : 0.1) : r.De === "par" ? 0.25 : 0.12);
  }
  if (x.q === q) return -1;
  if (r.yawn) return x.status || x.drowsy || Cn(x, "slp") || e.field[x.q].safe > 0 ? -0.4 : 0.3;
  if (r.taunt) {
    const n = x.moves.filter((a) => F[a.id].g === "status" && !F[a.id].protect).length;
    return x.Ee > 0 || x.ability === "oblivious" ? -0.4 : n * 0.13 - 0.04;
  }
  if (r.encore) return x.Te > 0 || !x._e || x._e === "encore" ? -0.4 : F[x._e].g === "status" ? 0.45 : 0.08;
  if (r.leechSeed) return x.nt || x.G.indexOf("grass") >= 0 ? -0.4 : 0.22;
  if (r.memento) return -dBoost(x, r.Z) - 0.1;
  if (r.Z) return x.ability === "clearbody" ? -0.3 : -dBoost(x, r.Z) * 0.75 + (r.Z.def || r.Z.spd ? -0.05 * ((r.Z.def || 0) + (r.Z.spd || 0)) * (y ? 1 : 0.6) : 0) - 0.02;
  if (r.painSplit) return x.hp > m.hp * 1.3 ? 0.35 : -0.2;
  if (r.meanLook) return x.ht === m || !Lt(e, x.q).length ? -0.3 : 0.08 + (x.perish > 0 ? 0.5 : 0);
  if (r.phaze) return Hn(x) >= 2 ? 0.12 * Hn(x) : -0.1;
  return -0.05;
}
// こうどうの こうほ
function dActs(e, m, lv) {
  if (!m || m.hp <= 0 || m.he) return [{ type: "none" }];
  if (m.Nt) return [{ type: "recharge", m }];
  const q = m.q,
    y = allyOf(e, m),
    fs = foesOf(e, m),
    o = [],
    add = (ee, x) => {
      const r = on(m, ee < 0 ? F.struggle : F[m.moves[ee].id]),
        k = dTg(ee < 0 ? F.struggle : F[m.moves[ee].id]);
      o.push({ type: "move", ee, m, r, k, x, pr: (r.Pe || 0) + (m.ability === "prankster" && r.g === "status" ? 1 : 0), u: x || k === "self" ? dUtil(e, m, r, x) : fs.reduce((s, f) => s + dUtil(e, m, r, f), 0) });
    };
  if (m.vt) return (add(m.gn, m.vtg ? e.A[m.vtg[0]][m.vtg[1]] : null), o);
  const us = Ss(m);
  for (const ee of us) {
    const r = F[m.moves[ee].id];
    if (r.Xt && m.jt > 0) continue;
    if (dTg(r) !== "one" || r.counter) {
      add(ee, null);
      continue;
    }
    for (const f of fs) add(ee, f);
    if (!y) continue;
    // みかたを ねらうのは いみが あるときだけ
    const t = on(m, r).type,
      g2 = r.g !== "status";
    (r.al ||
      (r.pollen && y.hp < y.F * 0.7) ||
      (g2 && t === "fire" && y.ability === "flashfire" && !y.flashFire) ||
      (r.alwaysCrit && y.ability === "angerpoint" && y.ie.atk < 4) ||
      (r.beat && y.ability === "rattled" && y.ie.spe < 3) ||
      (r.De === "brn" && y.ability === "guts" && !y.status) ||
      (g2 && ((he(y) === "policy" && He(t, y.G) > 1) || (y.ability === "weakarmor" && r.g === "physical" && r.$ <= 40) || (y.ability === "sapsipper" && t === "grass") || (y.ability === "icebody" && t === "ice" && y.hp < y.F * 0.7)))) &&
      add(ee, y);
  }
  o.length || add(-1, null);
  if ((lv.sw || m.perish === 1) && !So(e, m))
    for (const b2 of Lt(e, q)) o.push({ type: "switch", to: b2, m, u: -0.2 - Math.max(0, Hn(m)) * 0.08 + (b2.ability === "intimidate" ? 0.12 : 0) + (b2.ability === "hospitality" && y && y.hp < y.F * 0.8 ? 0.15 : 0) + (m.ability === "regenerator" && m.hp < m.F * 0.7 ? 0.15 : 0) });
  return o;
}
// 1ターンの シミュレーション。as = 4たいの こうどう。もどり値 = CPU(q=1)から みた ねうち
function dSim(e, as, D, q) {
  const st = as.map((a) => {
    const m = a.type === "switch" ? a.to : a.m;
    return m ? { m, hp: m.hp, a, spe: D.spe(m), on: !1, bo: 1, dv: 0 } : null;
  });
  let v = 0,
    left = st.filter((s) => s && s.a.type !== "none" && s.a.type !== "recharge");
  const cen = [null, null],
    wg = [0, 0],
    qg = [0, 0],
    mb = [0, 0],
    duo = [null, null],
    tail = [1, 1],
    tr = e.trickRoom > 0 ? -1 : 1,
    sg = (s) => (s.m.q === q ? 1 : -1),
    alive = (qq) => st.filter((s) => s && s.m.q === qq && s.hp > 0),
    hit = (s, t, r, sp) => {
      if (t.hp <= 0) return;
      if (t.pro) return void (t.pro < 1 && ((t.hp -= D.dmg(s.m, t.m, r, sp) * s.bo * (1 - t.pro))));
      if ((sp && wg[t.m.q]) || (s.a.pr > 0 && qg[t.m.q] && t.m.q !== s.m.q)) return;
      const m = t.m,
        y = m.q === s.m.q;
      if (mb[m.q] && !y) return;
      if (y && r.pollen) return void (t.hp = Math.min(m.F, t.hp + m.F / 2));
      let d = D.dmg(s.m, m, r, sp) * s.bo * (r.dbHit && t.dm ? 2 : 1);
      t.dm = 1;
      if (y) {
        const ty = r.type;
        ((m.ability === "sapsipper" && ty === "grass" && m.ie.atk < 4) || (m.ability === "icebody" && ty === "ice" && t.hp < m.F * 0.8)) && (v += sg(s) * 0.22);
        ty === "fire" && m.ability === "flashfire" && !m.flashFire && (v += sg(s) * 0.4);
        d < t.hp && r.alwaysCrit && m.ability === "angerpoint" && m.ie.atk < 4 && (v += sg(s) * 1.6);
        d < t.hp && ty === "dark" && m.ability === "rattled" && m.ie.spe < 3 && (v += sg(s) * 0.2);
        d < t.hp && ((he(m) === "policy" && He(ty, m.G) > 1 && (v += sg(s) * 0.75)), m.ability === "weakarmor" && r.g === "physical" && m.ie.spe < 4 && (v += sg(s) * 0.25));
      }
      d >= t.hp && t.hp >= m.F && (m.ability === "sturdy" || he(m) === "sash" || (m.ability === "undyingknight" && !m.undyingUsed)) && !r.ze && (d = t.hp - 1);
      t.hp -= d;
      r.Xt && left.indexOf(t) >= 0 && m.ability !== "innerfocus" && d > 0 && (t.fl = 1);
    };
  while (left.length) {
    let s = null,
      bs2 = -1e9;
    for (const x of left) {
      const k = (x.ord || 0) * 1e8 + (x.a.type === "switch" ? 9 : x.a.pr) * 1e6 + tr * x.spe * tail[x.m.q] - (x.m.q === q ? 0.5 : 0);
      k > bs2 && ((bs2 = k), (s = x));
    }
    left = left.filter((x) => x !== s);
    if (s.a.type === "switch") {
      v += sg(s) * s.a.u;
      continue;
    }
    if (s.hp <= 0 || s.fl) continue;
    const r = s.a.r,
      me = s.m.q,
      al = st.find((x) => x && x !== s && x.m.q === me && x.hp > 0),
      w = al && left.indexOf(al) >= 0;
    let u = s.a.u;
    s.done = 1;
    if (r.protect) {
      left.length ? (s.pro = 1 / Math.pow(3, Math.min(6, s.m.Ve))) : (u -= 0.3);
    } else if (r.db === "follow") cen[me] = s;
    else if (r.db === "spot") al && al.m === s.a.x && al.a.r && (cen[me] = al);
    else if (r.db === "mat") left.length ? (mb[me] = 1) : (u -= 0.3);
    else if (r.duo) {
      // りんしょう・ちかい: あいかたが さきに つかっていれば 2ばい
      duo[me] === r.duo ? (s.bo *= 2) : w && al.a.r && al.a.r.duo === r.duo && (al.ord = 1);
      duo[me] = r.duo;
    }
    else if (r.db === "help") w && al.a.type === "move" && al.a.r.g !== "status" ? (al.bo *= 1.5) : (u -= 0.35);
    else if (r.db === "wide") left.length ? (wg[me] = 1) : (u -= 0.3);
    else if (r.db === "quick") left.length ? (qg[me] = 1) : (u -= 0.3);
    else if (r.db === "after") w ? (al.ord = 1) : (u -= 0.3);
    else if (r.db === "coach" || r.db === "deco") w && al.a.type === "move" && al.a.r.g !== "status" && (al.bo *= r.db === "deco" ? 2 : al.a.r.g === "physical" ? 1.5 : 1);
    else if (r.db === "quash") {
      const t = st.find((x) => x && x.m === s.a.x);
      t && left.indexOf(t) >= 0 ? ((t.ord = -1), (u += 0.12)) : (u -= 0.3);
    } else if (r.db === "inst" && al) {
      const lm = al.m._e && F[al.m._e],
        k = lm && dTg(lm);
      if (lm && lm.g !== "status" && !al.m.vt)
        for (const t of k === "one" ? alive(1 - me).slice(0, 1) : alive(1 - me)) hit({ m: al.m, bo: al.bo, a: { pr: lm.Pe || 0 } }, t, on(al.m, lm), k !== "one" && alive(1 - me).length > 1);
    } else if (r.screen === "tail") tail[me] = 2;
    if (r.g !== "status") {
      const ft2 = alive(1 - me);
      let ts;
      if (s.a.k === "foes") ts = ft2;
      else if (s.a.k === "all") ts = ft2.concat(al || []);
      else {
        let t = s.a.x && st.find((x) => x && x.m.q === s.a.x.q && (x.m === s.a.x || x.sl === s.a.x.sl) && x.hp > 0);
        // ねらった いちに こうたいで でてきた ブロモン
        t || (t = s.a.x && st.find((x) => x && x.a.type === "switch" && x.a.m === s.a.x));
        (!t || t.hp <= 0) && (t = ft2[0]);
        const c = cen[1 - me];
        c && c.hp > 0 && t && t.m.q !== me && !(c.a.r.powder && s.m.G.indexOf("grass") >= 0) && (t = c);
        ts = t ? [t] : [];
      }
      for (const t of ts) hit(s, t, r, s.a.k !== "one" && ts.length > 1);
      r.selfKO && (s.hp = 0);
      r.qe && ts[0] && (s.hp -= Math.min(s.hp - 1, D.dmg(s.m, ts[0].m, r, !1) * r.qe * (s.m.ability === "rockhead" ? 0 : 1)));
      ts.length || (u = 0);
    } else {
      // へんかわざ: ねらった あいてが まもっていたら こうかなし
      const t = s.a.x && st.find((x) => x && x.m === s.a.x);
      if (s.a.x && (!t || t.hp <= 0 || (t.pro && t.m.q !== me && !skipGuard(r)))) u = -0.05;
      else if (t && t.m.q !== me && cen[1 - me] && cen[1 - me] !== t) u *= 0.6;
      else if (t && left.indexOf(t) >= 0 && t.a.type === "move") {
        // さきに うごければ そのターンの こうどうも とめられる
        r.De === "slp" && (t.fl = dAcc(e, s.m, r) > 0.7 ? 1 : 0);
        r.taunt && t.a.r.g === "status" && !dNoSt(e, s.m, t.m, r) && (t.fl = 1);
      }
      r.memento && (s.hp = 0);
      (r.me || r.bellyDrum) && (s.set = u);
    }
    // つみわざは このターンの おわりに いきのこっていた ときだけ ねうちが ある
    s.set === void 0 ? (v += sg(s) * u) : 0;
  }
  for (const s of st) {
    if (!s) continue;
    const m = s.m;
    m.perish === 1 && s.a.type !== "switch" && (s.hp = 0);
    if (s.hp <= 0) continue;
    const f = s.hp / m.F;
    v += sg(s) * ((0.6 + 0.6 * f) * (1 + 0.06 * Math.max(0, Hn(m))) + (s.set !== void 0 ? s.set * (f > 0.25 ? 1 : 0.4) : 0));
    // つぎの ターンの いきおい
    v += sg(s) * 0.2 * D.pot(m, st, 1 - m.q);
  }
  return v;
}
// ダメージ表(おなじ けいさんを くりかえさない)
function dTab(e) {
  const c = new Map(),
    id = new Map(),
    I2 = (m) => (id.has(m) || id.set(m, id.size), id.get(m)),
    D = {
      spe: (m) => (id.has("s" + I2(m)) || id.set("s" + I2(m), nt(m)), id.get("s" + I2(m))),
      dmg: (a, x, r, sp) => {
        const k = I2(a) + "," + I2(x) + "," + r.id + (sp ? "s" : "");
        c.has(k) || c.set(k, dDmg(e, a, x, r, sp));
        return c.get(k);
      },
      best: (a, x) => {
        const k = "b" + I2(a) + "," + I2(x);
        if (!c.has(k)) {
          let b2 = 0;
          for (const ee of Ss(a)) {
            const r = F[a.moves[ee].id];
            r.Xt || r.selfKO || (b2 = Math.max(b2, D.dmg(a, x, on(a, r), dTg(r) !== "one")));
          }
          c.set(k, b2);
        }
        return c.get(k);
      },
      pot: (a, st, fq) => {
        let s = 0,
          n = 0;
        for (const x of st) x && x.m.q === fq && x.hp > 0 && (n++, (s += Math.min(1, D.best(a, x.m) / x.hp)));
        return n ? s / n : 1;
      },
    };
  return D;
}
// あいて(人間)の うごきの よそう: k パターン
function dGuess(e, q, D, k) {
  const ms2 = [0, 1].map((s) => e.A[1 - q][s]),
    own = [0, 1].map((s) => e.A[q][s]).filter((m) => m && m.hp > 0),
    one = (m, fc2) => {
      if (!m || m.hp <= 0) return { type: "none", m: null };
      if (m.Nt) return { type: "recharge", m };
      let b2 = null,
        bv = -1;
      for (const ee of m.vt ? [m.gn] : Ss(m)) {
        const r0 = F[m.moves[ee].id],
          r = on(m, r0),
          kd = dTg(r0),
          sp = kd !== "one" && own.length > 1;
        if (r.g === "status" || (r.Xt && m.jt > 0) || r.selfKO) continue;
        for (const x of kd === "one" ? own : [null]) {
          const ts = x ? [x] : own;
          let v = r.Xt ? 0.25 : 0;
          for (const t of ts) {
            const d = D.dmg(m, t, r, sp);
            v += (Math.min(d, t.hp) / t.F + (d >= t.hp ? 0.6 : 0)) * (fc2 && fc2 !== t ? 0.35 : 1);
          }
          v > bv && ((bv = v), (b2 = { type: "move", ee, m, r, k: kd, x, pr: r.Pe || 0, u: 0 }));
        }
      }
      return b2 || { type: "none", m };
    },
    prot = (m, a) => {
      const i = m ? m.moves.find((x) => F[x.id].protect && x.pp > 0) : null;
      return i && !m.Ve ? { type: "move", ee: 0, m, r: F[i.id], k: "self", x: null, pr: 4, u: 0 } : a;
    },
    o = [[1, ms2.map((m) => one(m, null))]];
  if (k >= 2 && own.length > 1) for (const t of own) o.push([0.5, ms2.map((m) => one(m, t))]);
  if (k >= 3) {
    // あぶない ほうが まもって、もう 1たいが こうげき
    const dg = ms2.map((m) => (m && m.hp > 0 ? own.reduce((s, a) => s + D.best(a, m) / m.hp, 0) : -1)),
      i = dg[0] >= dg[1] ? 0 : 1;
    o.push([k >= 4 ? 0.5 : 0.3, o[0][1].map((a, s) => (s === i ? prot(ms2[s], a) : a))]);
  }
  return o;
}
// コンボの うごき: この ターンに ねらっている わざ
function dScr(m, a) {
  const s = m.cmb && m.cmb.s[m.jt];
  if (!s || s === "*" || a.type !== "move" || a.ee < 0) return 0;
  const al = /<|>a$/.test(s),
    ks = s.replace(/>a$/, "").split("+"),
    k = ks.indexOf(m.moves[a.ee].id);
  if (k < 0) return 0;
  if (al !== !!(a.x && a.x.q === m.q)) return a.k === "one" && !a.r.al ? 0 : al ? 0 : 0.5;
  // みかたの とくせいを はつどうさせる うごきは、すぐには とくに ならないので おおきめに おす(みかたが よわっている ときは しない)
  if (al && !/^(healpulse|pollenpuff|floralhealing)$/.test(ks[k])) return a.x.hp > a.x.F * 0.6 ? 1.3 : 0;
  return ks[0] === "*" ? 0.15 : k > 0 ? 0.5 : 0.65;
}
// q・i は テスト用(ふつうは CPU = 陣営1・そのバトルの つよさ)
function dCpu(e, q, i) {
  q = q === void 0 ? 1 : q;
  // 覚醒できるなら さきに 覚醒して、覚醒した すがたで かんがえる
  for (const m of e.A[q]) m && m.hp > 0 && evoCan(e, m) && (foc(e, m), foc(e, dOpp(e, m)), evoGo(e, m), (e.pe = !0));
  const lv = DB_LV[i === void 0 ? dLvI(e) : i],
    ls = [0, 1].map((s) => dActs(e, e.A[q][s], lv)),
    D = dTab(e),
    gs = dGuess(e, q, D, lv.k),
    out = (a) => (a.type === "move" ? { type: "move", ee: a.ee, tg: a.x ? [a.x.q, a.x.sl || 0] : null, pivotTo: null } : a.type === "switch" ? { type: "switch", to: a.to } : { type: a.type }),
    rnd = ls.map((l2) => {
      // てきとうに うごく(じぶんから そんを する うごきは しない)
      const g2 = l2.filter((a) => a.type === "move" && a.u > -0.25 && !(a.x && a.x.q === q && !a.r.al) && !(a.r.selfKO && Math.random() < 0.7));
      return Math.random() < lv.r && g2.length ? [g2[Math.floor(Math.random() * g2.length)]] : l2;
    }),
    sc = [0, 1].map((s) => e.A[q][s] && Math.random() < lv.s);
  let b2 = null,
    bv = -1e9;
  for (const a of rnd[0])
    for (const c of rnd[1]) {
      if (a.type === "switch" && c.type === "switch" && a.to === c.to) continue;
      // 2たいとも まもるのは たいてい そん(ほろびのうた・トリックルームなどの じかんかせぎは べつ)
      let v = 0,
        w = 0;
      const dp = a.r && c.r && a.r.protect && c.r.protect && !act(e).some((x) => x.perish > 0) ? 0.3 : 0;
      for (const g2 of gs) {
        const as = [a, c].concat(g2[1]);
        ((v += g2[0] * dSim(e, as, D, q)), (w += g2[0]));
      }
      v = v / w - dp + Math.random() * lv.n + (sc[0] ? dScr(a.m || {}, a) : 0) + (sc[1] ? dScr(c.m || {}, c) : 0);
      v > bv && ((bv = v), (b2 = [a, c]));
    }
  return b2 ? b2.map(out) : ls.map((l2) => out(l2[0]));
}
// いれかえで だす ブロモン(ex = もう えらんだ もの)
function dRepl(e, q, ex) {
  const l2 = Lt(e, q).filter((m) => ex.indexOf(m) < 0);
  if (!l2.length) return [null];
  const i = dLvI(e);
  if (i === 0) return [l2[Math.floor(Math.random() * l2.length)]];
  const D = dTab(e),
    fs = e.A[1 - q].filter((m) => m && m.hp > 0),
    y = e.A[q].find((m) => m && m.hp > 0);
  let b2 = l2[0],
    bv = -1e9;
  for (const m of l2) {
    let v = m.hp / m.F * 0.3 + Math.random() * DB_LV[i].n * 2 + (y ? dPair(m, y).v * 0.15 : 0);
    for (const f of fs) v += Math.min(1, D.best(m, f) / f.hp) - Math.min(1, D.best(f, m) / m.hp) * 0.8 + (D.spe(m) > D.spe(f) !== e.trickRoom > 0 ? 0.15 : 0);
    v > bv && ((bv = v), (b2 = m));
  }
  return [b2];
}

// ===================== チームと コンボ =====================
const dSetup = (m) => m.moves.map((x) => F[x.id]).find((f) => f.bellyDrum || (f.me && !f.party && ((f.me.atk || 0) + (f.me.spa || 0) >= 2 || (f.me.atk && f.me.spe) || (f.me.spa && f.me.spe)))),
  dSpread = (m) => m.moves.map((x) => F[x.id]).find((f) => f.g !== "status" && f.tg === "foes" && f.$ >= 80 && m.G.indexOf(f.type) >= 0) || m.moves.map((x) => F[x.id]).find((f) => f.g !== "status" && f.tg === "foes" && f.$ >= 70);
// 2たいの あいしょう(a が b を たすける かたち)。もどり値 {v:つよさ, s:[aの うごき, bの うごき], n:[わざ, わざ]}
function dPair1(a, b2) {
  const h = (k) => a.moves.some((x) => x.id === k),
    st = dSetup(b2),
    sp = dSpread(b2),
    hb = b2.moves.map((x) => F[x.id]).filter((f) => f.g !== "status").sort((x, y) => (y.$ || 0) * (b2.G.indexOf(y.type) >= 0 ? 1.5 : 1) - (x.$ || 0) * (b2.G.indexOf(x.type) >= 0 ? 1.5 : 1))[0],
    o = { v: 0, s: null, n: null },
    put = (v, x, y, tx, ty) => v + Math.random() * 0.05 > o.v && ((o.v = v), (o.s = [tx || [x, x], ty || [y, "*"]]), (o.n = [x, y])),
    sl = b2.Ie.spe,
    fm = h("followme") ? "followme" : h("ragepowder") ? "ragepowder" : null,
    allm = (m) => m.moves.map((x) => F[x.id]).find((f) => f.tg === "all"),
    boom = allm(a);
  if (st) {
    fm && put(1, fm, st.id);
    h("fakeout") && put(0.85, "fakeout", st.id, ["fakeout", "*"]);
    h("spore") && put(1, "spore", st.id);
    (h("reflect") || h("lightscreen")) && put(0.5, h("reflect") ? "reflect" : "lightscreen", st.id, [h("reflect") ? "reflect" : "lightscreen", h("lightscreen") ? "lightscreen" : "*"]);
    h("auroraveil") && (a.ability === "snowwarning" || b2.ability === "snowwarning") && put(0.8, "auroraveil", st.id, ["auroraveil", "*"]);
    h("memento") && put(0.6, "memento", st.id, ["memento"]);
  }
  if (hb) {
    fm && put(0.6, fm, (sp || hb).id);
    h("fakeout") && put(0.55, "fakeout", (sp || hb).id, ["fakeout", "*"]);
    h("tailwind") && put(sl < 130 ? 0.75 : 0.4, "tailwind", (sp || hb).id, ["tailwind", "*"], ["*", (sp || hb).id]);
    h("trickroom") && put(sl <= 75 ? 1 : 0, "trickroom", (sp || hb).id, ["trickroom", "*"], ["protect", (sp || hb).id]);
    h("helpinghand") && put(sp ? 0.65 : 0.5, "helpinghand", (sp || hb).id, null, [(sp || hb).id, (sp || hb).id]);
    h("coaching") && hb.g === "physical" && put(0.55, "coaching", hb.id);
    h("decorate") && put(0.8, "decorate", (sp || hb).id, ["decorate", "*"], ["protect", (sp || hb).id]);
    h("instruct") && sp && put(0.6, "instruct", sp.id, ["*", "instruct"], [sp.id, sp.id]);
    h("afteryou") && sp && sl < a.Ie.spe && put(0.55, "afteryou", sp.id, null, [sp.id, sp.id]);
    h("faketears") && hb.g === "special" && put(0.5, "faketears", (sp || hb).id);
    h("screech") && hb.g === "physical" && put(0.5, "screech", hb.id);
    h("willowisp") && b2.ability === "guts" && !Cn(b2, "brn") && !/orb$/.test(b2.item || "") && put(0.7, "willowisp", hb.id, ["willowisp>a", "*"], ["protect", hb.id]);
    (h("icywind") || h("snarl")) && put(0.35, h("snarl") ? "snarl" : "icywind", (sp || hb).id);
  }
  // まわりを まきこむ わざ + きかない みかた
  if (boom) {
    const saf = He(boom.type, b2.G) === 0 || b2.ability === "telepathy" || (b2.ability === "sapsipper" && boom.type === "grass"),
      k = b2.moves.find((x) => F[x.id].protect);
    saf ? put(0.85, boom.id, (hb || b2.moves[0]).id, [boom.id, boom.id], ["*", "*"]) : boom.selfKO && k && put(0.7, boom.id, k.id, [boom.id], [k.id, "*"]);
  }
  // てんき
  const w = hr[a.ability];
  if (w) {
    const bz = w === "snow" && b2.moves.some((x) => F[x.id].snowSure),
      f = Vi[w] === b2.ability || (w === "sun" && b2.ability === "solarpower") || (w === "sand" && b2.ability === "sandforce") || (w === "snow" && b2.ability === "snowbody");
    (f || bz || (hb && hb.type === Rt[w].boost)) && put(f ? 1 : 0.6, (dSpread(a) || a.moves[0]).id, bz ? "blizzard" : (sp || hb || b2.moves[0]).id, ["*", "*"], ["*", "*"]);
  }
  (a.ability === "stalker" || h("meanlook") || h("warppull")) && b2.moves.some((x) => x.id === "perishsong") && put(1, h("protect") ? "protect" : a.moves[0].id, "perishsong", ["*", "protect", "*", "protect"], ["perishsong", "protect", "*", "protect"]);
  return o;
}
function dPair(a, b2) {
  const x = dPair1(a, b2),
    y = dPair1(b2, a);
  return x.v >= y.v ? { v: x.v, s: x.s, n: x.n, a, b: b2 } : { v: y.v, s: y.s, n: y.n, a: b2, b: a };
}
// せんぱつの 2たいに コンボを つける
function dSetCmb(a, b2, s) {
  ((a.cmb = { s: s[0] || [] }), (b2.cmb = { s: s[1] || [] }));
}
// CPU の せんしゅつ: コンボの 2たいが せんぱつ、ひかえは あいてに つよい 2たい
function dPick(e) {
  const t = e.J[1],
    n = e.J[0],
    i = dLvI(e);
  let ld = t.filter((m) => m.cmb).slice(0, 2);
  const gr = new Map(t.map((m) => [m, i <= 0 ? Math.random() : Gr(evoPrev(m), n) + Math.random() * DB_LV[i].n * 4]));
  if (ld.length < 2 && Math.random() < DB_PLAIN[i]) {
    // コンボなし: あいてに つよい じゅん(よわい CPU ほど よく ある)
    ld = t.slice().sort((x, y) => gr.get(y) - gr.get(x)).slice(0, 2);
    e.combo = { plain: 1 };
  } else if (ld.length < 2) {
    // コンボが きまっていない チーム(ドラフトなど): いちばん かみあう 2たいを さがす
    let b2 = null;
    for (let x = 0; x < t.length; x++)
      for (let y = x + 1; y < t.length; y++) {
        const r = dPair(evoPrev(t[x]), evoPrev(t[y])),
          v = r.v * 2 + (gr.get(t[x]) + gr.get(t[y])) * 0.25 + Math.random() * DB_LV[i].n;
        (!b2 || v > b2.v) && (b2 = { v, r, p: r.a.key === t[x].key ? [t[x], t[y]] : [t[y], t[x]] });
      }
    if (!b2) return t.slice(0, 4);
    ld = b2.p;
    b2.r.s && dSetCmb(ld[0], ld[1], b2.r.s);
    b2.r.n && (e.combo = { k: ld.map((m) => m.key), m: b2.r.n });
  }
  const r = t.filter((m) => ld.indexOf(m) < 0).sort((x, y) => gr.get(y) - gr.get(x));
  return ld.concat(r).slice(0, 4);
}
// 型 → ブロモン。it=持ち物を もたせる
function dMon(id, ev, it2) {
  const s = DB_SETS[id],
    ms2 = s[5].split(" "),
    m = Hu(s[0], [F[ms2[0]].name, "", s[3], s[1], ev ? s[4] : "", ms2]);
  ((m.setId = id), it2 && (m.item = s[2]));
  return m;
}
const dBS = (id) => DB_SETS[id][0];
// ひかえの このみ
function dFit(id, bk) {
  const s = DB_SETS[id],
    o = j[s[0]],
    ab = s[1],
    slow = o.base.spe <= 75 && /ゆうかん|れいせい|なまいき|のんき/.test(s[3]),
    mv = s[5].split(" ").map((k) => F[k]);
  return bk === "tr"
    ? slow
    : bk === "sun"
      ? ab === "chlorophyll" || ab === "solarpower" || mv.some((f) => f.type === "fire" && f.$ >= 90)
      : bk === "snow"
        ? ab === "slushrush" || ab === "snowbody" || mv.some((f) => f.snowSure)
        : bk === "sand"
          ? ab === "sandrush" || ab === "sandforce" || o.G.indexOf("rock") >= 0
          : bk === "moon"
            ? o.G.indexOf("dark") >= 0
            : bk === "soul"
              ? ab === "soulresonance"
              : bk === "host"
                ? ab === "hospitality"
                : bk === "fast"
                  ? o.base.spe >= 90
                  : !1;
}
// CPU の チームを つくる。a = ランク(Ao の 1つ か、おなじ かたちの 設定。dl = つよさ 0-5)
function dbTeam(a, foe, reg) {
  const i = a.dl === void 0 ? Math.max(0, Ao.indexOf(a)) : a.dl,
    rs = qe[Pr(reg)],
    ok = (id) => DB_SETS[id] && a.rt.indexOf(j[dBS(id)].W) >= 0 && rs.rt.indexOf(j[dBS(id)].W) >= 0,
    ids = Object.keys(DB_SETS).filter(ok),
    pick = (l2) => l2[Math.floor(Math.random() * l2.length)],
    bn2 = (id) => j[dBS(id)].W === bs,
    itOk = (id) => i >= 1 || /^(policy|flameorb|toxorb)$/.test(DB_SETS[id][2]),
    gc = {},
    gr = (id) => (gc[id] === void 0 && (gc[id] = foe && foe.length ? Gr(evoPrev(dMon(id, a.ev, 1)), foe) / foe.length : 0), gc[id]);
  // 1) コンボを えらぶ: つよい ランクほど たくさん くらべて、あいてに つよい せんぱつを えらぶ
  let best = null;
  // コンボなしで ふつうに たたかう わりあい・あまり つよくない コンボの わりあい(よわい CPU ほど おおい)
  const plain = Math.random() < DB_PLAIN[i];
  for (let n = 0, N2 = [1, 1, 2, 3, 5, 8][i]; n < N2 || (!best && n < 40); n++) {
    let A2, B2, c;
    if (plain) {
      const l2 = DB_GRP.at.split(" ").filter(ok);
      ((A2 = pick(l2)), (B2 = pick(l2)), (c = { n: "", en: "", bk: "", s: [[], []], plain: 1 }));
      if (dBS(A2) === dBS(B2) || (bn2(A2) && bn2(B2))) continue;
    } else if (Math.random() < [0, 0.05, 0.08, 0.1, 0.1, 0.1][i]) {
      // じどうで くみあわせを さがす(表に ない コンボ)
      let b2 = null;
      for (let z = 0; z < 25; z++) {
        const x = pick(ids),
          y = pick(ids);
        if (dBS(x) === dBS(y) || (bn2(x) && bn2(y)) || DB_SETS[x][2] === DB_SETS[y][2]) continue;
        const r = dPair(dMon(x, a.ev, 1), dMon(y, a.ev, 1));
        r.s && (!b2 || r.v > b2.r.v) && (b2 = { r });
      }
      if (!b2 || b2.r.v < 0.5) continue;
      ((A2 = b2.r.a.setId), (B2 = b2.r.b.setId), (c = { n: F[b2.r.n[0]].name + "・" + F[b2.r.n[1]].name, en: null, bk: "", s: b2.r.s, m: b2.r.n }));
    } else {
      const wk = Math.random() < DB_WEAK[i] ? 1 : 0,
        sa = !wk && Math.random() < DB_ABIL;
      c = pick(DB_COMBO.filter((x) => x.w === wk && (wk || !!x.ab === sa) && x.lv <= i + (i > 2 ? 9 : 0)));
      const la = c.A.filter(ok),
        lb = c.B.filter(ok);
      if (!la.length || !lb.length) continue;
      ((A2 = pick(la)), (B2 = pick(lb)));
      if (dBS(A2) === dBS(B2) || (bn2(A2) && bn2(B2))) continue;
    }
    const v = gr(A2) + gr(B2) + Math.random() * (i >= 4 ? 0.5 : 1.5);
    (!best || v > best.v) && (best = { v, A: A2, B: B2, c });
  }
  if (!best) best = { A: ids[0], B: ids.find((x) => dBS(x) !== dBS(ids[0])), c: { n: "", en: "", bk: "", s: [[], []] } };
  const c = best.c,
    team = [dMon(best.A, a.ev, itOk(best.A)), dMon(best.B, a.ev, itOk(best.B))];
  team[0].item && team[0].item === team[1].item && (team[1].item = dAlt(team[1], team));
  dSetCmb(team[0], team[1], c.s);
  // 2) ひかえ 4たい: コンボに あう子 2たい + あいてに つよい子
  const add = (id) => {
      if (!id || team.length >= We || team.some((m) => m.key === dBS(id)) || (bn2(id) && team.some((m) => m.sp.W === bs))) return;
      const m = dMon(id, a.ev, i >= 2);
      (m.item && team.some((x) => x.item === m.item) && (m.item = dAlt(m, team)), team.push(m));
    },
    sh = ids.slice().sort(() => Math.random() - 0.5),
    rank = (l2) => (i >= 3 ? l2.slice(0, i >= 5 ? 30 : 16).sort((x, y) => gr(y) - gr(x) + (Math.random() - 0.5) * 0.3) : l2);
  if (c.bk) for (const id of rank(sh.filter((x) => dFit(x, c.bk)))) team.length < 4 && add(id);
  a.best && Math.random() < 0.85 && add(rank(sh.filter(bn2))[0]);
  a.yn && !team.some((m) => m.sp.W === "600族") && add(sh.find((x) => j[dBS(x)].W === "600族"));
  // こうげきの できる 型を ゆうせん
  const atk = sh.filter((x) => DB_SETS[x][5].split(" ").filter((k) => F[k].g !== "status").length >= 2);
  for (const id of rank(atk).concat(atk, sh)) add(id);
  const mk = (m, k) => {
    const s = c.m && c.m[k] ? c.m[k] : (c.s[k] || []).map((x) => x.replace(/>a$/, "").split("+").find((y) => y !== "*" && m.moves.some((z) => z.id === y))).find((x) => x);
    return s || (m.moves.find((x) => F[x.id].g !== "status") || m.moves[0]).id;
  };
  if (c.plain) return { team, plan: null, combo: { plain: 1 } };
  return { team, plan: null, combo: { n: c.n, en: c.en, k: [team[0].key, team[1].key], m: [mk(team[0], 0), mk(team[1], 1)] } };
}
// 持ち物が かぶった ときの かわり
function dAlt(m, team) {
  const c = dCat(m),
    l2 = ["t_" + m.G[0], c[0] ? "muscle" : "wise", "lifeorb", "melon", "apple", "sash", "coin", "goldbar", "helmet", "mango", "sand", "boots", "quick"];
  return l2.find((k) => ne[k] && !team.some((x) => x !== m && x.item === k)) || null;
}
// しあいの あとに 見せる「あいての コンボ」
function dPlanMsg(e, pid) {
  const c = e.combo;
  if (!c) return;
  if (c.plain) return ee(pid, drT(pid, "あいては コンボを つかわず ふつうに たたかってきた", "The opponent fought normally without a combo"), { color: "#cbd5e1" });
  const nm = (k) => R(pid, j[k].name),
    mv = (k) => R(pid, F[k].name),
    ja = c.n || F[c.m[0]].name + "・" + F[c.m[1]].name,
    en = c.en || mv(c.m[0]) + " + " + mv(c.m[1]);
  ee(pid, drT(pid, `あいての コンボ：「${ja}」（${nm(c.k[0])}の ${mv(c.m[0])}と ${nm(c.k[1])}の ${mv(c.m[1])}）`, `Opponent's combo: "${en}" (${nm(c.k[0])}'s ${mv(c.m[0])} and ${nm(c.k[1])}'s ${mv(c.m[1])})`), { color: "#facc15" });
}
