// 08_battle_helpers.js — バトル補助関数(ステータス・速度など)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function se(e, t, n) {
  const o = _e[n];
  o &&
    (xn(e, {
      ue: 0,
      start: () => {
        mt(e, (s, a) =>
          p(() => Uo(s, [{ str: Vn(`${H(t)}の ${o.name}`, a), style: { color: o.color } }], 1200)),
        );
      },
    }),
    U(e, Xl(t, n), t, t.ne));
}
function yf(e, t) {
  xn(e, { ue: t });
}
function wf(e) {
  let t = 0;
  for (; t++ < 40;) {
    if (!e.cur) {
      if (e.Yt.length === 0) return !1;
      if (
        ((e.cur = e.Yt.shift()),
        (e.curT = 0),
        e.cur.start && e.cur.start.call(e.cur),
        e.cur.ue <= 0)
      ) {
        e.cur = null;
        continue;
      }
    }
    const n = e.cur;
    return (n.ve && p(() => n.ve(e.curT)), e.curT++, e.curT >= n.ue && (e.cur = null), !0);
  }
  return !0;
}
function ks(e, t, n, o) {
  (br(e, t, n),
    Je(e, () => Jn(e, 500)),
    U(e, wr(n, t === 0), n, null),
    M(e, Dt(t, `いけっ！ ${n.name}！`, `あいては ${n.name}を くりだした！`), 24),
    Je(e, () => ya(n)));
  const s = he(n) === "boots";
  if (e.He[t].rocks && !s) {
    const r = He("rock", n.G),
      i = Math.min(n.hp, Math.max(1, J((n.F * r) / 8)));
    ((n.hp -= i),
      U(e, Wi(e, n), n, null),
      re(e, n),
      M(e, `とがった いわが ${H(n)}に くいこんだ！`),
      ot(e, n));
  }
  const a = e.He[t].spikes || 0;
  if (a > 0 && n.hp > 0 && !s) {
    const r = Math.min(n.hp, Math.max(1, J(n.F * [0, 0.125, 0.16666666666666666, 0.25][a])));
    ((n.hp -= r),
      U(e, Wi(e, n), n, null),
      re(e, n),
      M(e, `まきびしが ${H(n)}を きずつけた！`),
      ot(e, n));
  }
  (St(e, n), e.hold ? e.hold.push(n) : g0(e, n), o && n.hp > 0 && n.ability === "packbond" && (se(e, n, "packbond"), $e(e, n, { atk: 1 })));
}
function g0(e, t) {
  if (t.hp <= 0 || evoAuto(e, t)) return;
  const n = hr[t.ability];
  if (n) {
    (!e.ce || e.ce.type !== n) && (se(e, t, t.ability), mr(e, n, t));
    return;
  }
  if (pr.indexOf(t.ability) >= 0) {
    e.ce && (se(e, t, t.ability), M(e, "てんきの こうかが なくなった！"), (e.pe = !0));
    return;
  }
  if (t.ability === "stalker") {
    const s = foesOf(e, t);
    s.length && se(e, t, "stalker");
    for (const o of s) M(e, `${H(t)}が じっと みつめている... ${H(o)}は にげられない！`);
    return;
  }
  if (t.ability === "hospitality") {
    const s = allyOf(e, t);
    s && s.hp < s.F && (se(e, t, "hospitality"), dHeal(e, s, 1 / 4), M(e, `${H(s)}は おもてなしを うけて かいふくした！`));
    return;
  }
  if (t.ability !== "intimidate") return;
  const f = foesOf(e, t);
  f.length && se(e, t, "intimidate");
  for (const o of f)
    if (o.ability === "innerfocus" || o.ability === "oblivious") (se(e, o, o.ability), M(e, `${H(o)}には いかくが きかない！`));
    else $e(e, o, { atk: -1 }, !0);
}
function kf(e, t) {
  const n = e.Q[t];
  (M(e, Dt(t, `もどれ！ ${n.name}！`, `あいては ${n.name}を ひっこめた！`), 22),
    U(e, sa(n), n, null));
}
function nt(e) {
  let t = J(e.Ie.spe * Jt(e.ie.spe));
  const n = ms(e);
  (n && Vi[n] === e.ability && (t = J(t * 1.5)),
    e.status === "par" && (t = J(t / 2)),
    he(e) === "scarf" && (t = J(t * 1.5)));
  const o = e.bt && e.bt.field && e.bt.field[e.q];
  return (o && o.tail > 0 && (t *= 2), t);
}
function bf(e, t) {
  return t < 0 ? F.struggle : F[e.moves[t].id];
}
function Sf(e) {
  if (e.A) return dSf(e);
  evoTurn(e);
  const t = [];
  for (let o = 0; o < 2; o++) {
    const s = e.choice[o],
      a = e.Q[o],
      r = { q: o, mon: a, rnd: Math.random(), spe: nt(a) };
    (s.type === "switch"
      ? ((r.type = "switch"), (r.to = s.to), (r.prio = 7), (a.At = null))
      : s.type === "recharge"
        ? ((r.type = "recharge"), (r.prio = 0), (a.At = null))
        : ((r.type = "move"),
          (r.ee = s.ee),
          (r.move = bf(a, s.ee)),
          (r.prio = r.move.Pe || 0),
          (r.pivotTo = s.pivotTo || null),
          a.ability === "prankster" && r.move.g === "status" && (r.prio += 1),
          (a.At = r.move),
          he(a) === "quick" && Math.random() < 0.2 && (r.quick = 1)),
      (a.Je = !1),
      t.push(r));
  }
  const n = e.trickRoom > 0;
  t.sort(
    (o, s) =>
      s.prio - o.prio ||
      (s.quick || 0) - (o.quick || 0) ||
      (n ? o.spe - s.spe : s.spe - o.spe) ||
      o.rnd - s.rnd,
  );
  for (const o of t) o.quick && M(e, `${H(o.mon)}は せんせいのつるぎで すばやく うごいた！`);
  (e.turn++, Jn(e, 300));
  for (let o = 0; o < t.length && !e.Me; o++) {
    const s = t[o];
    if (s.type === "switch") {
      (kf(e, s.q), ks(e, s.q, s.to, !1), (s.mon.Je = !0));
      continue;
    }
    if (s.mon.hp <= 0 || s.mon.he || e.Q[s.q] !== s.mon) continue;
    if (s.type === "recharge") {
      ((s.mon.Nt = !1),
        (s.mon.Ve = 0),
        U(e, r0(s.mon), s.mon, s.mon.ne),
        M(e, `${H(s.mon)}は はんどうで うごけない！`),
        (s.mon.Je = !0));
      continue;
    }
    ((s.isLast = o === t.length - 1), (s.Vt = !s.isLast && t[o + 1].type === "move"));
    const a = e.Q[1 - s.q],
      r = a ? a.hp : 0;
    ((s.mon._usedMove = !1),
      Pf(e, s),
      (e.dbAttacker = null),
      s.mon._boom &&
        ((s.mon._boom = !1), s.mon.hp > 0 && ((s.mon.hp = 0), re(e, s.mon), ot(e, s.mon))),
      !e.Me && s.type === "move" && s.mon._usedMove && Mf(e, s, a, r),
      (s.mon.Je = !0),
      Je(e, () => Jn(e, 400)));
  }
  for (const o of e.Q) o.St && Je(e, () => El(e, o));
  e.Me || Hf(e);
  for (const o of e.Q) ((o.St = !1), (o.enduring = !1), (o.flinched = !1), o.jt++, (o.At = null));
}
function Lt(e, t) {
  return et(e, t).filter((n) => !n.he && n.hp > 0);
}
function vf(e, t, n) {
  const o = Lt(e, t);
  if (!o.length) return null;
  if (n && o.indexOf(n) >= 0) return n;
  if (t === 1 && !ta(e, 1)) {
    const i = e.A ? dRepl(e, 1, [])[0] : Ar(e);
    if (i && o.indexOf(i) >= 0) return i;
  }
  const s = e.Q[1 - t];
  let a = o[0],
    r = -99;
  for (const i of o) {
    const c = (s ? vt(i, s) - vt(s, i) * 0.8 : 0) + (i.hp / i.F) * 0.3;
    c > r && ((r = c), (a = i));
  }
  return a;
}
function Mf(e, t, n, o) {
  const s = t.move,
    a = t.mon;
  if (s.dragOut) {
    const u = e.Q[1 - t.q];
    if (u !== n || !u || u.hp <= 0 || u.hp >= o) return;
    const h = Lt(e, u.q);
    if (!h.length) return;
    const m = h[Math.floor(Math.random() * h.length)];
    (U(e, sa(u), u, null), M(e, `${H(u)}は ふっとばされて ひっこんだ！`), ks(e, u.q, m, !1));
    return;
  }
  if (
    !s.pivot ||
    a.hp <= 0 ||
    e.Q[t.q] !== a ||
    !(s.g === "status" ? s.Y === "self" || !(n && n.St) : n && n.hp < o)
  )
    return;
  const i = vf(e, t.q, t.pivotTo);
  if (!i) return;
  const c = s.pivot === "baton" ? Object.assign({}, a.ie) : null,
    f = s.pivot === "baton" && a.focus;
  (M(
    e,
    Dt(
      t.q,
      `${a.name}は もどってきた！`,
      `あいての ${a.name}は\
 もどっていった！`,
    ),
    18,
  ),
    U(e, sa(a), a, null),
    ks(e, t.q, i, !1),
    !(i.hp <= 0) &&
      (c &&
        ((i.ie = c),
        (i.focus = f),
        (e.pe = !0),
        Object.keys(c).some((u) => c[u]) && M(e, `${H(i)}は のうりょくの へんかを ひきついだ！`)),
      s.pivotHeal &&
        i.hp < i.F &&
        ((i.hp = Math.min(i.F, i.hp + Math.max(1, J(i.F * s.pivotHeal)))),
        re(e, i),
        M(e, `${H(i)}は なかまの こえで げんきが でた！`)),
      s.pivotBoost && $e(e, i, s.pivotBoost)));
}
