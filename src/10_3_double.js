// 10_3_double.js — ダブルバトル(2対2)の エンジン
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・e.A = [[ひだり,みぎ],[ひだり,みぎ]](陣営ごとの 場の 2たい。シングルでは null)。m.sl = 場の いち(0/1)。
// ・シングル用の関数(PfB・ks・br・kf など)は e.Q[陣営] を見るので、うごかす前に foc() で「いまの 1たい」を e.Q に入れてから よぶ。
// ・えらんだ こうどう: e.choice[q] = [slot0, slot1]。1つ = {type:"move",ee,tg:[陣営,いち],pivotTo,evo} / {type:"switch",to} / {type:"recharge"} / {type:"none"}
// ・ターンの しょりは dSf → dMove → Pf → dHit(ねらう あいてを きめて PfB を よぶ)。

// ダブルバトルに する(_r の あと すぐ よぶ)
function dInit(e) {
  ((e.A = [[null, null], [null, null]]), (e.fs = [0, 0]), (e.cs = [0, 0]), (e.dc = [[null, null], [null, null]]), (e.tsel = [null, null]), (e.wg = [0, 0]), (e.qg = [0, 0]), (e.cg = [0, 0]), (e.mb = [0, 0]), (e.duo = null), (e.grav = 0));
  return e;
}
// せんしゅつの かず(シングル3・ダブル4)
function selN(e) {
  return e.A ? 4 : Ke;
}
// 場に出ている ブロモン(シングルは e.Q のまま)
function act(e) {
  return e.A ? e.A[0].concat(e.A[1]).filter((m) => m) : e.Q;
}
function onF(e, m) {
  return e.A ? e.A[m.q].indexOf(m) >= 0 : e.Q[m.q] === m;
}
// 場の げんきな あいて
function foesOf(e, m) {
  return act(e).filter((x) => x && x.q !== m.q && x.hp > 0 && !x.he);
}
// 場の げんきな みかた(ダブルだけ)
function allyOf(e, m) {
  const x = e.A ? e.A[m.q][1 - (m.sl || 0)] : null;
  return x && x !== m && x.hp > 0 && !x.he ? x : null;
}
// 「いまの 1たい」を きりかえる
function foc(e, m) {
  e.A && m && ((e.fs[m.q] = m.sl || 0), (e.Q[m.q] = m));
}
function focS(e, q, s) {
  ((e.fs[q] = s), (e.Q[q] = e.A[q][s]));
}
// むかいあう あいて(いなければ たおれた あいてでも よい: 演出の むきに つかう)
function dOpp(e, m) {
  const f = e.A[1 - m.q],
    a = f[1 - (m.sl || 0)],
    b = f[m.sl || 0];
  return a && a.hp > 0 ? a : b && b.hp > 0 ? b : a || b || e.Q[1 - m.q] || null;
}
// 場の いち。じぶんから 見て ひだり = 0・みぎ = 1
const DX = 3.1;
function dPos(e, q) {
  const x = e.A ? (e.fs[q] === 0) === (q === 0) ? DX : -DX : 0;
  return [V.x + 0.5 + x, V.y, q === 0 ? V.z + 5.5 : V.z - 4.5];
}
// ダブルの カメラ(4たいが 入る ひきの がめん)。sd=1 は よこから
function dCam(e, t, sd) {
  const o = [0, 0, -1],
    c = [V.x + 0.5, V.y, V.z + 5.5];
  sd ? fs(e, g(Zt(), [12.5, 5.2, 0]), g(Zt(), [0, 0.2, 0]), t, !0) : fs(e, g(g(c, D(o, -7.2)), [5.6, 4.9, 0]), g(Zt(), D(o, 1.2)), t, !0);
}
// ひっこむ/でてくる ときに きえる ダブル用の じょうたい。いれかわった とくせいは もとに もどる
function dReset(m) {
  ((m.perish = 0), (m.hh = 0), (m.cen = 0), (m.vtg = null), (m.ltg = null));
  m.ab0 && ((m.ability = m.ab0), (m.ab0 = null));
}
// にげられない(ダブル): あいての だれかが ストーカー・くろいまなざし・しばりわざ
function dTrap(e, t) {
  t.ht && !onF(e, t.ht) && (t.ht = null);
  return foesOf(e, t).find((n) => n.ability === "stalker" || t.ht === n || (t.bound && t.bound.by === n)) || null;
}
// HP を わりあいで かいふく
function dHeal(e, m, k) {
  ((m.hp = Math.min(m.F, m.hp + Math.max(1, J(m.F * k)))), U(e, ia(m), m, m.ne), re(e, m));
}
// ダメージ計算: てだすけ・パワースポット / フレンドガード
function dPw(m, i) {
  m.hh && (i = te(i, Math.pow(1.5, m.hh)));
  const y = m.bt && m.bt.A && allyOf(m.bt, m);
  return y && y.ability === "powerspot" ? te(i, 1.3) : i;
}
function dGuard(m) {
  const y = allyOf(m.bt, m);
  return !!(y && y.ability === "friendguard");
}
// 全体技の 2体目からの 命中演出(かるい)
function dHitFx(e) {
  const n = e.yt,
    o = e.Y;
  return {
    ue: 9,
    ve: (t) => {
      t === 0 && o && (b(I(o), [0.5, 0.5, 0.5], l.O, l.de, 26, 0.26, 0.45, 2.6), e.Kt && e.Kt.V !== !1 && A(e.b, S.V, 0.6, 1.2));
      o && o.ne && e.Kt && e.Kt.V !== !1 && Ie(o, t, 1, 7, 0.14);
      n && t === 8 && Ct(n);
    },
  };
}

// ===================== ターンの しょり =====================
function dSf(e) {
  const as = [];
  for (const q of [0, 1])
    for (const s of [0, 1]) {
      const m = e.A[q][s],
        c = e.choice[q] && e.choice[q][s];
      if (!m || m.hp <= 0 || m.he || !c || c.type === "none") continue;
      as.push({ q, mon: m, type: c.type, ee: c.ee, to: c.to, tg: c.tg || null, pivotTo: c.pivotTo || null, evo: c.evo, rnd: Math.random(), ord: 0, prio: 0 });
    }
  // 覚醒(すばやい じゅん)
  for (const r of as.slice().sort((a, b) => nt(b.mon) - nt(a.mon)))
    r.type === "move" && (r.evo || (r.q === 1 && !e.pvp)) && evoCan(e, r.mon) && (foc(e, r.mon), foc(e, dOpp(e, r.mon)), evoGo(e, r.mon));
  e.evoReq = null;
  for (const r of as) {
    const m = r.mon;
    ((m.Je = !1), (m.At = null));
    if (r.type === "switch") r.prio = 7;
    else if (r.type === "move") {
      r.move = bf(m, r.ee);
      m.At = r.move;
      r.prio = (r.move.Pe || 0) + (m.ability === "prankster" && r.move.g === "status" ? 1 : 0);
      he(m) === "quick" && Math.random() < 0.2 && ((r.quick = 1), M(e, `${H(m)}は せんせいのつるぎで すばやく うごいた！`));
    }
  }
  (e.turn++, Jn(e, 300), (e.wg = [0, 0]), (e.qg = [0, 0]), (e.cg = [0, 0]), (e.mb = [0, 0]), (e.duo = null), (e.acts = as));
  while (as.length && !e.Me) {
    const tr = e.trickRoom > 0;
    // すばやさは まいかい はかりなおす(おいかぜなどが その ターンから きく)
    for (const r of as) r.spe = nt(r.mon);
    as.sort((o, s) => s.ord - o.ord || s.prio - o.prio || (s.quick || 0) - (o.quick || 0) || (tr ? o.spe - s.spe : s.spe - o.spe) || o.rnd - s.rnd);
    const s = as.shift(),
      m = s.mon;
    if (m.hp <= 0 || m.he || !onF(e, m)) continue;
    (foc(e, m), foc(e, dOpp(e, m)));
    if (s.type === "switch") {
      if (!s.to || s.to.he || s.to.hp <= 0 || onF(e, s.to)) continue;
      (kf(e, s.q), ks(e, s.q, s.to, !1), (m.Je = !0));
      continue;
    }
    if (s.type === "recharge") {
      ((m.Nt = !1), (m.Ve = 0), U(e, r0(m), m, m.ne), M(e, `${H(m)}は はんどうで うごけない！`), (m.Je = !0));
      continue;
    }
    dMove(e, s);
  }
  for (const o of act(e)) o.dome.length && Je(e, () => El(e, o));
  e.Me || Hf(e);
  for (const o of act(e)) ((o.St = !1), (o.enduring = !1), (o.flinched = !1), o.jt++, (o.At = null), (o.hh = 0), (o.cen = 0));
  ((e.acts = null), (e.wg = [0, 0]), (e.qg = [0, 0]), (e.cg = [0, 0]), (e.mb = [0, 0]), (e.duo = null));
}
// のこりの こうどうで、これから うごく もの
function dWait(e, m) {
  return (e.acts || []).filter((a) => a.mon.hp > 0 && !a.mon.he && onF(e, a.mon) && (!m || a.mon === m));
}
function dMove(e, s) {
  const n = s.mon,
    w = dWait(e);
  ((s.isLast = !w.length), (s.Vt = w.some((a) => a.type === "move")), (n._usedMove = !1), (n._boom = !1), (n.ltg = s.tg), (s.hit = null));
  (Pf(e, s), (e.dbAttacker = null), (e.spl = null), (n._spm = !1));
  n._boom && ((n._boom = !1), n.hp > 0 && ((n.hp = 0), re(e, n), ot(e, n)));
  if (!e.Me && n._usedMove && (s.move.pivot || s.move.dragOut)) {
    const h = s.hit || [null, 0];
    (foc(e, n), h[0] && h[0].q !== n.q && foc(e, h[0]), Mf(e, s, h[0], h[1]));
  }
  ((n.Je = !0), Je(e, () => Jn(e, 400)));
}
// わざの ねらいかた: self(じぶん・場) / foes(あいて 2たい) / all(まわり ぜんぶ) / one(1たい)
function dTg(r) {
  return r.tg || (r.Y === "self" || r.protect || r.endure ? "self" : "one");
}
// 1たいを ねらう わざの あいてを きめる(ねらった あいてが たおれていたら もう 1たいへ。このゆびとまれ で むきが かわる)
function dAim(e, n, r, tg) {
  const fs = foesOf(e, n);
  if (tg && tg[0] === n.q && !r.counter) {
    const y = e.A[tg[0]][tg[1]];
    return y && y !== n && y.hp > 0 ? y : null;
  }
  let x = tg && !r.counter ? e.A[tg[0]][tg[1]] : null;
  if (r.counter) x = n.tookDmg && n.tookDmg.turn === e.turn ? n.tookDmg.by : null;
  (!x || x.hp <= 0 || x.q === n.q || !onF(e, x)) && (x = fs[Math.floor(Math.random() * fs.length)] || null);
  const c = !r.hazard && !r.defog && fs.find((f) => f.cen && !(f.cen === "powder" && n.G.indexOf("grass") >= 0));
  return c || x;
}
function dHit(e, t, n, o, r) {
  const k = dTg(r);
  if (k === "self") return PfB(e, t, n, o, r);
  const y = allyOf(e, n),
    ts = k === "foes" ? foesOf(e, n) : k === "all" ? foesOf(e, n).concat(y || []) : [dAim(e, n, r, t.tg)].filter((x) => x);
  if (!ts.length) return M(e, t.tg && t.tg[0] === n.q ? "しかし うまく きまらなかった！" : "しかし あいてが いない！");
  const sp = k !== "one";
  // りんしょう・ちかい: みかたが つづけて うごき、あとから つかった ほうが 2ばい
  if (r.duo) {
    const w = y && dWait(e, y)[0];
    if (e.duo && e.duo.k === r.duo && e.duo.m === y) ((r = Object.assign({}, r, { $: r.$ * 2 })), M(e, "ふたりの わざが かさなって いりょくが あがった！"));
    else w && w.move && w.move.duo === r.duo && (w.ord = 2);
    e.duo = { k: r.duo, m: n };
  }
  n._spm = sp && ts.length > 1;
  e.spl = ts.length > 1 ? { an: Q[r.anim], n: 0, sf: 0 } : null;
  for (const x of ts) {
    if (e.Me || n.hp <= 0) break;
    if (x.hp <= 0 || !onF(e, x)) continue;
    ((n.ne = x), x.q !== n.q && foc(e, x), (t.Vt = dWait(e, x).some((a) => a.type === "move")));
    if (sp && e.wg[x.q]) {
      (U(e, Q.blocked, n, x), M(e, `ワイドガードが ${H(x)}を まもった！`));
      continue;
    }
    if (t.prio > 0 && x.q !== n.q && e.qg[x.q] && !r.breakProtect) {
      (U(e, Q.blocked, n, x), M(e, `ファストガードが ${H(x)}を まもった！`));
      continue;
    }
    if (x === y && x.ability === "telepathy" && r.g !== "status") {
      (se(e, x, "telepathy"), M(e, `${H(x)}は みかたの こうげきを よけた！`));
      continue;
    }
    // たたみがえし(こうげきわざ)・トリックガード(へんかわざ)
    if (x.q !== n.q && !r.breakProtect && (r.g === "status" ? e.cg[x.q] && !skipGuard(r) : e.mb[x.q])) {
      (U(e, Q.blocked, n, x), M(e, `${r.g === "status" ? "トリックガード" : "たたみがえし"}が ${H(x)}を まもった！`));
      continue;
    }
    if (r.pollen && x === y) {
      if (x.hp >= x.F) M(e, `${H(x)}の HPは まんたんだ！`);
      else (U(e, Q.healpulse, n, x), dHeal(e, x, 1 / 2), M(e, `${H(x)}の たいりょくが かいふくした！`));
      continue;
    }
    const h = x.hp;
    PfB(e, t, n, x, r.dbHit && x.dmT === e.turn ? Object.assign({}, r, { $: r.$ * 2 }) : r);
    x.hp < h && (x.dmT = e.turn);
    t.hit = [x, h]; // とんぼがえり・ともえなげの はんてい用(ねらった あいてと あたる前の HP)
  }
  ((e.spl = null), (n._spm = !1));
}
// ふれる わざを キングシールドなどで ふせいだとき
function dGuardHit(e, n, o) {
  if (n.hp <= 0) return;
  if (o.St === "king") $e(e, n, { atk: -1 }, !0);
  else if (o.St === "spiky") ((n.hp -= Math.min(n.hp, Math.max(1, J(n.F / 8)))), re(e, n), M(e, `${H(n)}は トゲで きずついた！`), ot(e, n), St(e, n));
  else if (o.St === "bane") An(e, n, "psn", o, !1);
  else if (o.St === "burn") An(e, n, "brn", o, !1);
}

// ===================== ダブル用の わざ =====================
// じぶん・みかた・場に つかう わざ。o = いまの あいて(演出の むき)
function dbSelf(e, t, n, o, r) {
  const y = allyOf(e, n),
    no = () => M(e, "しかし うまく きまらなかった！"),
    an = (x) => U(e, Q[r.anim], n, x || n.ne || o),
    w = y && dWait(e, y)[0];
  switch (r.db) {
    case "follow":
      if (!e.A || !y) return no();
      ((n.cen = r.powder ? "powder" : 1), an(), M(e, r.powder ? `${H(n)}は イライラする こなを まいて ちゅうもくの まとに なった！` : `${H(n)}は ちゅうもくの まとに なった！`));
      return;
    case "help":
      if (!w) return no();
      ((y.hh = (y.hh || 0) + 1), an(y), M(e, `${H(n)}は ${H(y)}を てだすけする たいせいに はいった！`));
      return;
    case "wide":
    case "quick":
      // 本家どおり: しっぱいりつは ないが、まもるの れんぞくカウントは ふえる。さいごに うごくと しっぱい
      if (!e.A || t.isLast) return no();
      ((e[r.db === "wide" ? "wg" : "qg"][n.q] = 1), (n.Ve = (n._pv || 0) + 1), an(), M(e, Dt(n.q, `みかたの まわりを ${r.name}が まもっている！`, `あいての まわりを ${r.name}が まもっている！`)));
      return;
    case "dew": {
      const s = [n, y].filter((x) => x && (x.hp < x.F || (r.cure && x.status)));
      if (!s.length) return no();
      an();
      for (const x of s) {
        x.hp < x.F && (dHeal(e, x, 1 / 4), M(e, `${H(x)}の たいりょくが かいふくした！`));
        r.cure && x.status && ((x.status = null), (x.It = 0), (e.pe = !0), M(e, `${H(x)}の じょうたいいじょうが なおった！`));
      }
      return;
    }
    case "aroma":
      if (!y) return no();
      (an(y), $e(e, y, { spd: 1 }));
      return;
    case "cheer":
      if (!y || y.focus) return no();
      ((y.focus = !0), an(y), M(e, `${H(y)}は はりきっている！`));
      return;
    case "mat":
    case "craft":
      if (!e.A || t.isLast) return no();
      ((e[r.db === "mat" ? "mb" : "cg"][n.q] = 1), an(), M(e, Dt(n.q, `みかたの まわりを ${r.name}が まもっている！`, `あいての まわりを ${r.name}が まもっている！`)));
      return;
    case "acu": {
      const s = Object.keys(n.ie).filter((k) => n.ie[k] < 6);
      if (!s.length) return no();
      (an(n), $e(e, n, { [s[Math.floor(Math.random() * s.length)]]: 2 }));
      return;
    }
    case "hands":
      if (!y) return no();
      (an(y), M(e, `${H(n)}は ${H(y)}と なかよく てを つないだ！`));
      return;
    case "coach":
      if (!y) return no();
      (an(y), $e(e, y, { atk: 1, def: 1 }));
      return;
    case "deco":
      if (!y) return no();
      (an(y), $e(e, y, { atk: 2, spa: 2 }));
      return;
    case "after":
      if (!w) return no();
      ((w.ord = 2), an(y), M(e, `${H(y)}は おことばに あまえることに した！`));
      return;
    case "inst": {
      const i = y ? y.moves.findIndex((x) => x.id === y._e) : -1,
        f = i >= 0 && F[y.moves[i].id];
      if (!f || y.moves[i].pp <= 0 || f.db === "inst" || f.recharge || f.hn || y.vt || y.Nt || t.ins) return no();
      (an(y), M(e, `${H(y)}は ${H(n)}の さいはいに したがった！`));
      const h = n._usedMove;
      (foc(e, y), (e.spl = null), dMove(e, { q: y.q, mon: y, type: "move", ee: i, move: f, tg: y.ltg, prio: f.Pe || 0, ord: 0, ins: 1 }), foc(e, n), (n._usedMove = h));
      return;
    }
    case "swap": {
      if (!y) return no();
      const a = n.sl || 0;
      ((e.A[n.q][a] = y), (e.A[n.q][1 - a] = n), (y.sl = a), (n.sl = 1 - a), foc(e, n));
      (an(y), U(e, dSwapFx(n, y), n, o), M(e, `${H(n)}は ${H(y)}と いれかわった！`), (e.pe = !0));
      return;
    }
    case "perish": {
      const s = act(e).filter((x) => x.hp > 0 && !x.perish && !(x !== n && x.ability === "soundproof"));
      if (!s.length) return no();
      for (const x of s) x.perish = 4;
      (an(), M(e, "ほろびのうたを きいた ブロモンは 3ターンごに たおれてしまう！"), (e.pe = !0));
      return;
    }
    case "grav":
      if (e.grav > 0) return no();
      ((e.grav = 5), an(), M(e, "じゅうりょくが つよくなった！ わざが あたりやすく なる！"), (e.pe = !0));
      return;
  }
}
// 1たいに つかう わざ(まもる・とくせいの はんていは PfB で すんでいる)
function dbOne(e, t, n, o, r) {
  const no = () => M(e, "しかし うまく きまらなかった！"),
    an = () => U(e, Q[r.anim], n, o);
  // かえられない とくせい(覚醒した すがた・ふしのきし など)
  const fix = (m) => m.evo || !_e[m.ability] || m.ability === "undyingknight";
  if (r.db === "hpulse") {
    if (o.hp >= o.F) return no();
    (an(), dHeal(e, o, 1 / 2), M(e, `${H(o)}の たいりょくが かいふくした！`));
  } else if (r.db === "quash") {
    const w = dWait(e, o)[0];
    if (!w) return no();
    ((w.ord = -1), an(), M(e, `${H(o)}の こうどうは あとまわしに された！`));
  } else if (r.db === "skill") {
    if (fix(n) || fix(o) || n.ability === o.ability) return no();
    const a = n.ability,
      b2 = o.ability;
    ((n.ab0 = n.ab0 || a), (o.ab0 = o.ab0 || b2), (n.ability = b2), (o.ability = a));
    (an(), M(e, `${H(n)}と ${H(o)}の とくせいが いれかわった！`), M(e, `${H(n)}は「${_e[b2].name}」 ${H(o)}は「${_e[a].name}」に なった！`));
    for (const x of [n, o]) e.Me || g0(e, x);
  } else if (r.db === "spot") {
    if (!e.A) return no();
    ((o.cen = 1), an(), M(e, `${H(o)}は ちゅうもくの まとに なった！`));
  } else if (r.db === "psych" || r.db === "heart") {
    // のうりょくの へんかを コピー・いれかえ
    for (const k in n.ie) {
      const a = n.ie[k];
      ((n.ie[k] = o.ie[k]), r.db === "heart" && (o.ie[k] = a));
    }
    ((e.pe = !0), an(), M(e, r.db === "heart" ? `${H(n)}は ${H(o)}と のうりょくの へんかを いれかえた！` : `${H(n)}は ${H(o)}の のうりょくの へんかを コピーした！`));
  } else if (r.db === "venom") {
    if (o.status !== "psn") return M(e, `${H(o)}には こうかが ないようだ...`);
    (an(), $e(e, o, { atk: -1, spa: -1, spe: -1 }, !0));
  } else if (r.db === "entr") {
    if (fix(n) || fix(o) || n.ability === o.ability) return no();
    ((o.ab0 = o.ab0 || o.ability), (o.ability = n.ability));
    (an(), M(e, `${H(o)}の とくせいは「${_e[o.ability].name}」に なった！`), g0(e, o));
  }
}
// サイドチェンジ: いちを いれかえる 演出(M は 演出の 順番が 来てから かえる)
function dSwapFx(n, y) {
  return (e) => {
    const a = n.M.slice(),
      c = y.M.slice();
    return {
      ue: 16,
      ve: (t) => {
        t === 0 && (b(I(n), 0.5, l.le, l.tt, 26, 0.3, 0.5, 3), b(I(y), 0.5, l.le, l.tt, 26, 0.3, 0.5, 3), A(e.b, S.ui, 0.8, 1.8));
        if (t < 14) {
          const k = Fi(t / 13);
          (ce(n, g(Z(a, c, k), [0, Math.sin(k * Math.PI) * 1.2, 0])), ce(y, g(Z(c, a, k), [0, Math.sin(k * Math.PI) * 1.2, 0])));
        }
        t === 14 && ((n.M = c), (y.M = a), Ct(n), Ct(y));
      },
    };
  };
}
// ターンの おわり(Hf の さいご): いやしのこころ・ほろびのうた
function dEnd(e, t) {
  if (e.A)
    for (const o of t) {
      const y = o.hp > 0 && o.ability === "healer" && allyOf(e, o);
      y && y.status && Math.random() < 0.5 && (se(e, o, "healer"), (y.status = null), (y.It = 0), (e.pe = !0), M(e, `${H(y)}の じょうたいいじょうが なおった！`));
    }
  for (const o of t) {
    if (e.Me) return;
    if (o.hp <= 0 || !o.perish) continue;
    (o.perish--, M(e, `${H(o)}の ほろびの カウントが ${o.perish}に なった！`), (e.pe = !0));
    o.perish <= 0 && ((o.hp = 0), re(e, o), ot(e, o));
  }
}

// ===================== せんとう開始・えらぶ・たおれた あとの いれかえ =====================
// さいしょの 2たいを くりだす
function dNu(e) {
  ((e.oe = "intro"), (e.Rt = api.now() + Bu));
  Je(e, () => Xt(e, 0));
  for (const q of [1, 0]) {
    const p2 = [e.J[q][0], e.J[q][1]].filter((m) => m);
    p2.forEach((m, s) => (focS(e, q, s), br(e, q, m)));
    q === 0 && Je(e, () => Jn(e, 600));
    p2.forEach((m) => (U(e, wr(m, q === 0), m, null), Je(e, () => ya(m))));
    const nm = p2.map((m) => m.name).join("と ");
    M(e, Dt(q, `いけっ！ ${nm}！`, `あいては ${nm}を くりだした！`), 24);
  }
  for (const m of act(e)) m.ne = dOpp(e, m);
  // むかいあう あいてが そろってから、すばやい じゅんに とくせいを はつどう
  for (const m of act(e).sort((a, b) => nt(b) - nt(a))) (foc(e, m), foc(e, dOpp(e, m)), e.Me || g0(e, m));
  fn(e);
}
// たおれた ところに だす かず(ひかえが たりなければ ひかえの かず)
function dEmpty(e, q) {
  return [0, 1].filter((s) => !e.A[q][s] || e.A[q][s].he || e.A[q][s].hp <= 0);
}
function dNeed(e, q) {
  return Math.min(dEmpty(e, q).length, Lt(e, q).length);
}
// いれかえフェーズ(1ターンに 2たいまで)。もどり値 true なら いれかえが ひつよう
function dQu(e) {
  const need = [0, 1].map((q) => dNeed(e, q));
  if (!need[0] && !need[1]) return !1;
  ((e.dn = need), (e.dr = [[], []]), qu(e, need.map((n) => n > 0)));
  return !0;
}
// CPU: いれかえで だす ブロモン(need たい)
function dReplAll(e, q, need) {
  const r = [];
  for (let i = 0; i < need; i++) {
    const m = dRepl(e, q, r)[0];
    m && r.push(m);
  }
  return r;
}
// いれかえの けっていごに 場へ だす。そろってから とくせいを はつどうする
function dSend(e) {
  const h = (e.hold = []);
  for (const q of [0, 1]) {
    if (!e.replNeed[q] || !e.repl[q]) continue;
    const em = dEmpty(e, q);
    e.repl[q].forEach((m, i) => {
      if (em[i] === void 0 || !m || m.he || onF(e, m)) return;
      (focS(e, q, em[i]), ks(e, q, m, !0));
    });
  }
  e.hold = null;
  for (const m of act(e)) m.ne = dOpp(e, m);
  for (const m of h.sort((a, b) => nt(b) - nt(a))) m.hp > 0 && !e.Me && (foc(e, m), foc(e, dOpp(e, m)), g0(e, m));
}
// 人間: つぎに えらぶ ブロモンへ すすむ。2たいとも きまったら e.choice に 入れる
function dNext(e) {
  const q = $,
    dc = e.dc[q];
  for (const s of [0, 1]) {
    if (dc[s]) continue;
    const m = e.A[q][s];
    if (!m || m.hp <= 0 || m.he) {
      dc[s] = { type: "none", au: 1 };
      continue;
    }
    (focS(e, q, s), (e.cs[q] = s));
    if (m.Nt) dc[s] = { type: "recharge", au: 1 };
    else if (m.vt) dc[s] = { type: "move", ee: m.gn, tg: m.vtg, au: 1 };
    else {
      const u = Ss(m);
      if (!u.length && !Lt(e, q).length) {
        dc[s] = { type: "move", ee: -1, au: 1 };
        continue;
      }
      u.indexOf(e.sels[q]) < 0 && (e.sels[q] = u.length ? u[0] : 0);
      m.Te > 0 && (e.sels[q] = m.Re);
      ((e.tsel[q] = null), e.pivotSel && (e.pivotSel[q] = null));
      e.bmenu && e.bmenu[q] && (e.bmenu[q].hov = -1);
      ft(e, [{ str: `${m.name}は どうする？`, style: { color: "#fc1" } }]);
      e.bmenu && e.bmenu[q] && $s(e, q);
      return !1;
    }
  }
  e.choice[q] = dc.slice();
  return !0;
}
// ターンの はじめ(人間ごと)
function dUu(e) {
  ((e.dc[$] = [null, null]), (e.tsel[$] = null), (e.cs[$] = 0));
  const f = e.A[$].find((m) => m && m.hp > 0);
  f && foc(e, f);
  // わざを えらべる 子が いない ときは 画面を ださない
  const m = e.A[$].some((x) => x && x.hp > 0 && !x.he && !x.Nt && !x.vt);
  if (!m) return void dNext(e);
  (dNext(e), e.choice[$] || (fu(e), kc(e, $)));
}
// 1たいぶんの けってい
function dPut(e, c) {
  const q = $,
    s = e.cs[q];
  if (e.oe !== "select" || e.choice[q]) return;
  (p(() => api.playSound(Ve(e), S.ui, 0.7, 1.4)), (c.evo = !!(c.type === "move" && e.evoReq && e.evoReq[q])), e.evoReq && (e.evoReq[q] = 0));
  e.dc[q][s] = c;
  dNext(e) && (Fo(e, q), Jr(e), La(e));
}
// もどる: 1たいめを えらびなおす
function dBack(e) {
  const q = $;
  if (e.tsel[q] || (e.pivotSel && e.pivotSel[q] !== null && e.pivotSel[q] !== void 0)) {
    ((e.tsel[q] = null), e.pivotSel && (e.pivotSel[q] = null));
    return $s(e, q);
  }
  if (e.cs[q] !== 1 || !e.dc[q][0] || e.dc[q][0].au) return;
  ((e.dc[q] = [null, null]), e.evoReq && (e.evoReq[q] = 0), dNext(e), $s(e, q));
}
// もう 1たいが すでに 覚醒を よやくしていて、のこり回数が たりない
function dPend(e, q, m) {
  if (!e.A || e.oe !== "select" || !e.dc) return !1;
  const y = allyOf(e, m),
    c = y && e.dc[q][y.sl || 0],
    a = y && evoOf(y),
    v = evoOf(m);
  if (!c || !c.evo || !a || !v) return !1;
  return v.t === "m" ? a.t === "m" : a.t !== "m" && (((e.evoU || {})[q + "pc"] || 0) + 1 >= 2);
}
// もう 1たいが こうたいで だす ことに した ブロモン
function dTaken(e, q, m) {
  return !!(e.oe === "select" && e.dc && e.dc[q].some((c, s) => c && s !== e.cs[q] && c.type === "switch" && c.to === m));
}
// じかんぎれ: のこりを じどうで えらぶ
function dFu(e) {
  const q = $;
  for (let i = 0; i < 3 && e.oe === "select" && !e.choice[q]; i++) {
    const m = e.Q[q],
      u = Ss(m),
      s = e.sels[q];
    dPut(e, { type: "move", ee: u.length ? (u.indexOf(s) >= 0 ? s : u[0]) : -1, tg: null });
  }
}

// ---- 新しい わざの 演出(技エフェクト表 m0 と おなじ 作り) ----
for (const [k, c] of [
  ["followme", { k: "mark", self: 1, mark: "heart", c: l.te, c2: l.O }],
  ["ragepowder", { k: "buff", c: l.te, c2: l.Qe }],
  ["helpinghand", { k: "buff", c: l.we, c2: l.O }],
  ["wideguard", { k: "screen", c: l.Oe, c2: l.we }],
  ["quickguard", { k: "screen", c: l.we, c2: l.O }],
  ["healpulse", { k: "heal", c: l.$e, c2: l.O }],
  ["lifedew", { k: "heal", c: l.Ue, c2: l.je }],
  ["coaching", { k: "buff", c: l.fire, c2: l.we }],
  ["decorate", { k: "buff", c: l.$e, c2: l.we }],
  ["afteryou", { k: "wind", c: l.we }],
  ["quash", { k: "debuff", c: l.dark, c2: l.le }],
  ["instruct", { k: "buff", c: l.le, c2: l.$e }],
  ["allyswitch", { k: "clone", c: l.le, c2: l.We }],
  ["skillswap", { k: "trick", c: l.$e }],
  ["entrainment", { k: "buff", c: l.$e, c2: l.Ue }],
  ["perishsong", { k: "phaze", c: l.dark, c2: l.le, ex: "night" }],
  ["gravity", { k: "trick", c: l.Oe }],
  ["safeguard", { k: "screen", c: l.Ue, c2: l.be }],
  ["beatup", { go: "dash", h: "slam", rush: 3, c: l.dark, c2: l.te }],
  ["brutalswing", { go: "zig", h: "slam", c: l.dark, c2: l.le }],
  ["earthquake", { k: "boom", c: l.Oe, c2: l.Ke }],
  ["makeitrain", { s: "rain", it: "Gold Coin", n: 9, big: 1, c: l.we, c2: l.de }],
  ["round", { s: "wave", n: 4, wide: 1, c: l.$e, c2: l.O }],
  ["firepledge", { s: "storm", K: [255, 110, 30, 0.28] }],
  ["grasspledge", { s: "storm", K: [70, 200, 70, 0.28] }],
  ["icepledge", { s: "storm", K: [140, 220, 255, 0.28] }],
  ["assurance", { go: "dash", h: "slam", c: l.dark, c2: l.le }],
  ["bulldoze", { k: "boom", c: l.Oe, c2: l.Ke }],
  ["boomburst", { s: "wave", n: 7, wide: 1, big: 1, c: l.O, c2: l.te }],
  ["sludgewave", { s: "storm", K: [130, 60, 170, 0.3] }],
  ["mistyexplosion", { k: "boom", c: l.le, c2: l.$e }],
  ["swift", { s: "wave", n: 5, c: l.we, c2: l.O }],
  ["incinerate", { s: "storm", K: [255, 140, 40, 0.25] }],
  ["burningjealousy", { s: "storm", K: [255, 80, 120, 0.28] }],
  ["glaciate", { s: "storm", it: "Snowball" }],
  ["bleakwindstorm", { s: "storm", K: [150, 210, 255, 0.3] }],
  ["sandsearstorm", { s: "storm", K: [220, 170, 80, 0.3] }],
  ["springtidestorm", { s: "storm", K: [255, 160, 200, 0.3] }],
  ["matchagotcha", { s: "drain", c: l.be, c2: l.Qe }],
  ["breakingswipe", { go: "zig", h: "slam", c: l.O, c2: l.te }],
  ["acidspray", { s: "drain", c: l.be, c2: l.we }],
  ["luminacrash", { s: "wave", n: 4, c: l.le, c2: l.$e }],
  ["spiritbreak", { go: "dash", h: "slam", c: l.le, c2: l.$e }],
  ["headlongrush", { go: "dash", h: "slam", big: 1, c: l.Oe, c2: l.Ke }],
  ["armorcannon", { s: "storm", K: [255, 90, 20, 0.35] }],
  ["pollenpuff", { s: "wave", n: 2, c: l.we, c2: l.be }],
  ["floralhealing", { k: "heal", c: l.be, c2: l.$e }],
  ["junglehealing", { k: "heal", c: l.be, c2: l.we }],
  ["magneticflux", { k: "buff", c: l.Ue, c2: l.we }],
  ["gearup", { k: "buff", c: l.O, c2: l.we }],
  ["aromaticmist", { k: "buff", c: l.$e, c2: l.be }],
  ["dragoncheer", { k: "buff", c: l.te, c2: l.we }],
  ["matblock", { k: "screen", c: l.Oe, c2: l.Ke }],
  ["craftyshield", { k: "screen", c: l.$e, c2: l.le }],
  ["spotlight", { k: "mark", mark: "heart", c: l.we, c2: l.O }],
  ["psychup", { k: "buff", c: l.le, c2: l.te }],
  ["heartswap", { k: "trick", c: l.$e }],
  ["venomdrench", { k: "debuff", c: l.le, c2: l.dark }],
  ["poisongas", { k: "ail", st: "psn", cloud: 1, c: l.le, c2: l.dark }],
  ["darkvoid", { k: "ail", st: "slp", cloud: 1, c: l.dark, c2: l.le }],
  ["stringshot", { k: "debuff", c: l.O, c2: l.be }],
  ["sweetscent", { k: "debuff", c: l.$e, c2: l.O }],
  ["acupressure", { k: "buff", c: l.te, c2: l.O }],
  ["holdhands", { k: "heart", c: l.$e, c2: l.te }],
])
  ((c.ty = F[k].type), (c.pw = F[k].$ > 1 ? F[k].$ : 80), (c.mk = k), F[k].ze && (c.multi = 1), (F[k].anim = k), (Q[k] = rf(c)));
for (const k of ["kingsshield", "spikyshield", "banefulbunker", "burningbulwark"]) ((F[k].anim = k), (Q[k] = Q.protect));
