// 10_battle_engine.js — バトル本体(技実行 Pf・ターン終了処理 Hf など)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function w0(e, t, n) {
  for (const o of t) {
    if (e.Me) return;
    if (o.hp <= 0) continue;
    const s = he(o);
    if (n === "orb") {
      ne[s] &&
        ne[s].orb &&
        !o.status &&
        !Cn(o, ne[s].orb) &&
        (xo(e, o), M(e, `${H(o)}の ${Mo(s)}が はたらいた！`), An(e, o, ne[s].orb, o, !1));
      continue;
    }
    (s === "apple" &&
      o.hp < o.F &&
      ((o.hp = Math.min(o.F, o.hp + Math.max(1, J(o.F / 16)))),
      xo(e, o),
      U(e, ia(o), o, o.ne),
      re(e, o),
      M(e, `${H(o)}は さくらんぼで すこし かいふくした！`)),
      s === "rotten" &&
        (o.G.indexOf("ghost") >= 0 || o.G.indexOf("dark") >= 0
          ? o.hp < o.F &&
            ((o.hp = Math.min(o.F, o.hp + Math.max(1, J(o.F / 16)))),
            xo(e, o),
            re(e, o),
            M(e, `${H(o)}は くさったにくで かいふくした！`))
          : ((o.hp -= Math.min(o.hp, Math.max(1, J(o.F / 8)))),
            xo(e, o),
            re(e, o),
            M(e, `${H(o)}は くさったにくで ダメージを うけた！`),
            ot(e, o))),
      St(e, o));
  }
}
function Po(e, t) {
  const n = he(e),
    o = e.moves[t];
  // 覚醒の専用技は、その覚醒を していないと だせない
  if (o && F[o.id].ev && !(e.evo && e.evo.t === F[o.id].ev)) return !0;
  if (!n || !o) return !1;
  if (n === "vest" && F[o.id].g === "status") return !0;
  const s = vr(e);
  return !!(s && o.id !== s && e.moves.some((a) => a.id === s));
}
function vr(e) {
  const t = he(e);
  return t && ne[t].choice && e.choiceLock ? e.choiceLock : null;
}
function Cn(e, t) {
  const n = (o) => e.G.indexOf(o) >= 0;
  return e.ability === "soulward" ? !0 : t === "brn"
    ? n("fire")
    : t === "frz"
      ? n("ice") || e.ability === "magmaarmor"
      : t === "psn"
        ? n("poison") || n("steel")
        : t === "par"
          ? n("electric") || e.ability === "limber"
          : !1;
}
function An(e, t, n, o, s) {
  return t.hp <= 0 || t.status || Cn(t, n)
    ? !1
    : o && o.q !== t.q && e.field[t.q].safe > 0
      ? (s && M(e, `${H(t)}は しんぴのまもりに まもられている！`), !1)
    : t.ability === "ironbody" && o !== t && Math.random() < 0.5
      ? (se(e, t, "ironbody"), M(e, `${H(t)}は てつのからだで ${ns[n]}を ふせいだ！`), !1)
      : ((t.status = n),
        n === "slp" && (t.It = 2 + Math.floor(Math.random() * 3)),
        (e.pe = !0),
        n === "brn" && (U(e, Ki(t), t, o), M(e, `${H(t)}は やけどを おった！`)),
        n === "frz" && (U(e, a0(t), t, o), M(e, `${H(t)}は こおりついた！`)),
        n === "par" && M(e, `${H(t)}は まひして わざが でにくくなった！`),
        n === "psn" && M(e, `${H(t)}は どくを あびた！`),
        n === "slp" && M(e, `${H(t)}は ねむってしまった！`),
        he(t) === "goldbar" &&
          (oo(t),
          (t.status = null),
          (t.It = 0),
          xo(e, t),
          M(e, `${H(t)}は 牛乳で ${ns[n]}を なおした！`)),
        !0);
}
function xf(e, t) {
  let n =
    (t.Le ? 1 : 0) +
    (e.focus ? 2 : 0) +
    (e.ability === "superluck" ? 1 : 0) +
    (e.ability === "nighthunter" && t.type === "dark" ? 1 : 0);
  return [1 / 24, 1 / 8, 1 / 2, 1][Math.min(3, n)];
}
function Pf(e, t) {
  const n = t.mon,
    o = e.Q[1 - t.q];
  n.ne = o;
  const s = n.vt,
    pv = n.Ve; // れんぞくで まもった かいすう。まもる系が せいこう しなかったら(ちがう わざ・うごけない・しっぱい) 0に もどる
  n.Ve = 0;
  ((n.vt = !1),
    n.Te > 0 &&
      t.ee !== n.Re &&
      !s &&
      n.moves[n.Re] &&
      n.moves[n.Re].pp > 0 &&
      ((t.ee = n.Re), (t.move = F[n.moves[t.ee].id])));
  const a = vr(n);
  if (a && t.ee >= 0 && n.moves[t.ee] && n.moves[t.ee].id !== a) {
    const v = n.moves.findIndex((P) => P.id === a && P.pp > 0);
    v >= 0 && ((t.ee = v), (t.move = F[a]));
  }
  let r = on(n, t.move);
  if (n.status === "frz")
    if (Math.random() < 0.2 || r.thaws)
      ((n.status = null), (e.pe = !0), M(e, `${H(n)}の こおりが とけた！`));
    else {
      (U(e, a0(n), n, o), M(e, `${H(n)}は こおってしまって うごけない！`));
      return;
    }
  if (n.status === "slp") {
    if (((n.It -= n.ability === "earlybird" ? 2 : 1), n.It > 0)) {
      M(e, `${H(n)}は ぐうぐう ねむっている`);
      return;
    }
    ((n.status = null), M(e, `${H(n)}は めを さました！`));
  }
  if (n.flinched) {
    (U(e, r0(n), n, o),
      M(e, `${H(n)}は ひるんで わざが だせない！`),
      n.ability === "steadfast" && (se(e, n, "steadfast"), $e(e, n, { spe: 1 })));
    return;
  }
  if (n.status === "par" && Math.random() < 0.25) {
    M(e, `${H(n)}は からだが しびれて うごけない！`);
    return;
  }
  if (n.Ee > 0 && r.g === "status") {
    if (!(n.Te > 0 && t.ee === n.Re)) {
      M(e, `${H(n)}は ちょうはつされて ${r.name}が だせない！`);
      return;
    }
    ((t.ee = -1), (t.move = F.struggle), (r = F.struggle));
  }
  if (r.hn && !s && ms(n) !== "sun") {
    (t.ee >= 0 && (n.moves[t.ee].pp = Math.max(0, n.moves[t.ee].pp - 1)),
      (n.vt = !0),
      (n.gn = t.ee),
      (n._e = t.ee >= 0 ? n.moves[t.ee].id : "struggle"),
      (n.vtg = t.tg),
      (e.pe = !0),
      M(e, `${H(n)}の ${r.name}！`, 16),
      U(e, Q.solarcharge, n, o),
      M(e, `${H(n)}は ひかりを きゅうしゅうした！`));
    return;
  }
  if (
    (t.ee >= 0 && !s
      ? (n.moves[t.ee].pp = Math.max(0, n.moves[t.ee].pp - 1))
      : t.ee < 0 && M(e, `${H(n)}は だせる わざが ない！`),
    M(e, `${H(n)}の ${r.name}！`, 20),
    (n._usedMove = !0),
    he(n) && ne[he(n)].choice && !n.choiceLock && t.ee >= 0 && (n.choiceLock = n.moves[t.ee].id),
    he(n) === "vest" && r.g === "status")
  ) {
    M(e, `${H(n)}は てつのむねあての せいで へんかわざが だせない！`);
    return;
  }
  if (
    (r.selfKO && (n._boom = !0),
    r.un && r.dn > 0 && M(e, `たおれた なかま ${r.dn}たいの たましいが ちからを かした！`),
    (n._e = t.ee >= 0 ? n.moves[t.ee].id : "struggle"),
    r.destinyBond || (n.destinyBond = !1),
    (e.pe = !0),
    r.endure)
  ) {
    if (!guardOk(t, pv)) return M(e, "しかし うまく きまらなかった！");
    ((n.enduring = !0),
      (n.Ve = pv + 1),
      U(e, Q.protect, n, o),
      M(e, `${H(n)}は こらえる たいせいに はいった！`));
    return;
  }
  if (r.protect) {
    if (!guardOk(t, pv)) return M(e, "しかし うまく きまらなかった！");
    ((n.St = r.protect), (n.Ve = pv + 1), U(e, Q.protect, n, o), M(e, `${H(n)}は まもりの たいせいに はいった！`));
    return;
  }
  n._pv = pv;
  if (r.Xt && n.jt > 0) {
    M(e, "しかし うまく きまらなかった！");
    return;
  }
  e.A ? dHit(e, t, n, o, r) : PfB(e, t, n, o, r);
}
// まもる・こらえるの せいこう はんてい(本家と おなじ): このターン さいごに うごくなら しっぱい。
// れんぞくで せいこう させるたびに せいこうりつは 1/3 → 1/9 → 1/27 …(さいてい 1/729)
function guardOk(t, pv) {
  return !t.isLast && Math.random() < 1 / Math.pow(3, Math.min(6, pv));
}
// まもった あいてに あたらない わざ: ほえる・ふきとばし・くろいまなざし・なみだめ(本家で まもるを すりぬける わざ)と みかたを たすける わざ
function skipGuard(r) {
  return !!(r.phaze || r.meanLook || r.np || r.id === "tearfullook");
}
// 技の本体(ゴールドコートの はねかえしでも つかう: 使い手と あいてを いれかえて よぶ)
function PfB(e, t, n, o, r) {
  if (r.db && r.Y === "self") return dbSelf(e, t, n, o, r);
  if (r.Y === "self") {
    if (r.pivot && r.g === "status") {
      if (!Lt(e, n.q).length) {
        ((n._usedMove = !1), M(e, "しかし うまく きまらなかった！"));
        return;
      }
      (U(e, Q[r.anim], n, o),
        r.pivot === "chilly" &&
          (M(e, `${H(n)}は さむい ギャグを いった！`),
          (!e.ce || e.ce.type !== "snow") && mr(e, "snow", n)));
      return;
    }
    if (r.screen) {
      Cf(e, n, o, r);
      return;
    }
    if (r.refresh) {
      if (!n.status || n.status === "slp" || n.status === "frz") {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((n.status = null),
        (e.pe = !0),
        U(e, Q[r.anim], n, o),
        M(e, `${H(n)}の じょうたいいじょうが なおった！`));
      return;
    }
    if (r.healBell) {
      const P = e.J[n.q].filter((_) => _.hp > 0 && _.status);
      if (!P.length) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      for (const _ of P) ((_.status = null), (_.It = 0));
      ((e.pe = !0),
        U(e, Q[r.anim], n, o),
        M(e, "すずの おとが ひびきわたった！ なかまの じょうたいいじょうが なおった！"));
      return;
    }
    if (r.focusEnergy) {
      if (n.focus) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((n.focus = !0), U(e, Q[r.anim], n, o), M(e, `${H(n)}は はりきっている！`));
      return;
    }
    if (r.wish) {
      const P = e.field[n.q],
        k = n.sl ? "wish2" : "wish"; // ねがいごとは 場の いち ごと(ダブルの みぎがわ = wish2)
      if (P[k]) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((P[k] = { turns: 2, hp: Math.max(1, J(n.F / 2)), name: n.name }),
        U(e, Q[r.anim], n, o),
        M(e, `${H(n)}は ねがいごとを した！`));
      return;
    }
    if (r.bellyDrum) {
      const P = J(n.F / 2);
      if (n.hp <= P || n.ie.atk >= 6) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((n.hp -= P),
        U(e, Q[r.anim], n, o),
        re(e, n),
        (n.ie.atk = 6),
        (e.pe = !0),
        M(e, `${H(n)}は たいりょくを けずって こうげきを さいだいまで あげた！`));
      return;
    }
    if (r.destinyBond) {
      ((n.destinyBond = !0),
        U(e, Q[r.anim], n, o),
        M(e, `${H(n)}は あいてを みちづれに しようと している！`));
      return;
    }
    if (r.rest) {
      if (n.hp >= n.F || n.status === "slp") {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      (U(e, Q[r.anim], n, o),
        (n.status = "slp"),
        (n.It = 3),
        (n.hp = n.F),
        (e.pe = !0),
        re(e, n),
        M(e, `${H(n)}は ねむって げんきに なった！`));
      return;
    }
    if (r.haze) {
      U(e, Q[r.anim], n, o);
      for (const P of e.A ? act(e) : [n, o]) if (P) for (const _ in P.ie) P.ie[_] = 0;
      ((e.pe = !0), M(e, "すべての のうりょくの へんかが もとに もどった！"));
      return;
    }
    if (r.ce) {
      if (e.ce && e.ce.type === r.ce) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      (U(e, Q[r.anim], n, o), mr(e, r.ce, n));
      return;
    }
    if (r.heal) {
      if (n.hp >= n.F) {
        M(e, `${H(n)}の HPは まんたんだ！`);
        return;
      }
      U(e, Q[r.anim], n, o);
      let P = r.heal;
      if (r.weatherHeal) {
        const _ = nn(e);
        _ === "sun" ? (P = 2 / 3) : _ && (P = 1 / 4);
      }
      if (r.moonHeal) {
        const _ = nn(e);
        _ === "moon" ? (P = 2 / 3) : _ && (P = 1 / 4);
      }
      ((n.hp = Math.min(n.F, n.hp + Math.max(1, J(n.F * P)))),
        re(e, n),
        M(e, `${H(n)}の たいりょくが かいふくした！`));
      return;
    }
    U(e, Q[r.anim], n, o);
    let v = r.me;
    if (r.sunDouble && nn(e) === "sun") {
      v = {};
      for (const P in r.me) v[P] = r.me[P] * 2;
    }
    $e(e, n, v);
    // とおぼえ: ダブルでは となりの みかたも あがる
    const y = r.party && allyOf(e, n);
    y && $e(e, y, v);
    return;
  }
  if (!o || o.hp <= 0) {
    M(e, "しかし あいてが いない！");
    return;
  }
  if (r.hazard === "spikes") {
    const v = e.He[o.q];
    if ((v.spikes || 0) >= 3) {
      M(e, "しかし うまく きまらなかった！");
      return;
    }
    ((v.spikes = (v.spikes || 0) + 1),
      U(e, Q[r.anim], n, o),
      M(
        e,
        Dt(
          o.q,
          "みかたの あしもとに まきびしが ちらばった！",
          "あいての あしもとに まきびしが ちらばった！",
        ),
      ),
      (e.pe = !0));
    return;
  }
  if (r.defog && !(o.St && o.q !== n.q)) {
    U(e, Q[r.anim], n, o);
    for (const P of [0, 1]) {
      const _ = e.He[P];
      (_.rocks || _.spikes) && ((_.rocks = !1), (_.spikes = 0), k0(e, P));
    }
    const v = e.field[o.q];
    ((v.reflect = 0),
      (v.light = 0),
      (v.veil = 0),
      M(e, "まわりの ものを ぜんぶ ふきとばした！"),
      o.hp > 0 &&
        o.ability !== "clearbody" &&
        o.ability !== "ironbody" &&
        $e(e, o, { eva: -1 }, !0),
      (e.pe = !0));
    return;
  }
  if (r.hazard) {
    const v = e.He[o.q];
    if (v.rocks) {
      M(e, "しかし うまく きまらなかった！");
      return;
    }
    ((v.rocks = !0),
      U(e, Q[r.anim], n, o),
      M(
        e,
        Dt(
          o.q,
          "みかたの まわりに とがった いわが ういた！",
          "あいての まわりに とがった いわが ういた！",
        ),
      ));
    return;
  }
  if (r.tn && (o.Je || !o.At || o.At.g === "status")) {
    M(e, "しかし うまく きまらなかった！");
    return;
  }
  if (r.breakProtect && (o.St || (e.wg && o.q !== n.q && (e.wg[o.q] || e.qg[o.q])))) {
    ((o.St = !1), o.q !== n.q && e.wg && (e.wg[o.q] = e.qg[o.q] = 0), M(e, `${H(o)}の まもりを やぶった！`));
  }
  if (o.St && !skipGuard(r)) {
    (U(e, Q.blocked, n, o), M(e, `${H(o)}は こうげきから みを まもった！`), r.E && r.g !== "status" && dGuardHit(e, n, o));
    return;
  }
  if (r.sound && o.ability === "soundproof") {
    (se(e, o, "soundproof"), M(e, `${H(o)}には こうかが ないようだ...`));
    return;
  }
  if (
    r.type === "ice" &&
    o.ability ===
      "icebo\
dy" &&
    (r.g !== "status" || r.Z || r.De)
  ) {
    (se(e, o, "icebody"),
      o.hp < o.F
        ? ((o.hp = Math.min(o.F, o.hp + J(o.F / 4))),
          re(e, o),
          M(e, `${H(o)}の HPが かいふくした！`))
        : M(e, `${H(o)}には こうかが ないようだ...`));
    return;
  }
  if (r.type === "fire" && o.ability === "flashfire") {
    (se(e, o, "flashfire"),
      o.flashFire
        ? M(e, `${H(o)}には こうかが ないようだ...`)
        : ((o.flashFire = !0), M(e, `${H(o)}の ほのおの いりょくが あがった！`)));
    return;
  }
  if (r.g === "status" && n.ability === "prankster" && o.G.indexOf("dark") >= 0 && !r.hazard && o.q !== n.q) {
    M(e, `${H(o)}には こうかが ないようだ...`);
    return;
  }
  if (r.g === "status" && o.ability === "ironbody" && o.q !== n.q) {
    (se(e, o, "ironbody"), M(e, `${H(o)}には こうかが ないようだ...`));
    return;
  }
  if (evoBlock(e, t, n, o, r)) return;
  if (r.type === "grass" && o.ability === "sapsipper") {
    (se(e, o, "sapsipper"), $e(e, o, { atk: 1 }));
    return;
  }
  if (o.ability === "dodge" && r.g !== "status" && Math.random() < 0.2) {
    (U(e, Q[r.anim], n, o, { V: !1 }), se(e, o, "dodge"), M(e, `${H(o)}は ひらりと かわした！`));
    return;
  }
  if (r.acc !== null) {
    let v =
      (he(o) === "sand" ? 0.9 : 1) *
      r.acc *
      $l(
        n.ability === "keeneye"
          ? Math.max(0, n.ie.acc) - Math.min(0, o.ie.eva)
          : n.ie.acc - o.ie.eva,
      );
    if (
      (e.grav > 0 && (v *= 5 / 3),
      n.ability === "compoundeyes" && (v *= 1.3),
      n.ability === "hustle" && r.g === "physical" && (v *= 0.8),
      !(n.ability === "noguard" || o.ability === "noguard" || (r.snowSure && nn(e) === "snow")) &&
        Math.floor(Math.random() * 100) >= v)
    ) {
      (U(e, Q[r.anim], n, o, { V: !1 }), M(e, `${H(o)}には あたらなかった！`));
      return;
    }
  }
  if (r.g === "status") {
    if (r.db) return dbOne(e, t, n, o, r);
    if (r.spite) {
      const v = o.moves.find((_) => _.id === o._e);
      if (!v || v.pp <= 0) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      const P = Math.min(4, v.pp);
      ((v.pp -= P),
        U(e, Q[r.anim], n, o),
        M(e, `${H(o)}の ${F[v.id].name}の PPを ${P} へらした！`),
        (e.pe = !0));
      return;
    }
    if (r.memento) {
      (U(e, Q[r.anim], n, o), $e(e, o, r.Z, !0), (n.hp = 0), re(e, n), ot(e, n));
      return;
    }
    if (r.phaze) {
      const v = et(e, o.q).filter((_) => !_.he && _.hp > 0);
      if (!v.length || o.hp <= 0) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      const P = v[Math.floor(Math.random() * v.length)];
      (U(e, Q[r.anim], n, o),
        U(e, sa(o), o, null),
        M(e, `${H(o)}は ${r.sound ? "おどろいて にげだした" : "ふきとばされた"}！`),
        ks(e, o.q, P, !1));
      return;
    }
    if (r.painSplit) {
      const v = Math.floor((n.hp + o.hp) / 2);
      (U(e, Q[r.anim], n, o),
        (n.hp = Math.min(n.F, v)),
        (o.hp = Math.min(o.F, v)),
        re(e, n),
        re(e, o),
        M(e, "おたがいの たいりょくを わけあった！"));
      return;
    }
    if (r.strengthSap) {
      if (o.ie.atk <= -6) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      const v = J(o.Ie.atk * Jt(o.ie.atk));
      (U(e, Q[r.anim], n, o),
        $e(e, o, { atk: -1 }, !0),
        n.hp < n.F &&
          ((n.hp = Math.min(n.F, n.hp + v)),
          re(e, n),
          M(e, `${H(n)}の たいりょくが かいふくした！`)));
      return;
    }
    if (r.meanLook) {
      if (o.ht === n) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((o.ht = n), U(e, Q[r.anim], n, o), M(e, `${H(o)}は にげられなくなった！`), (e.pe = !0));
      return;
    }
    if (r.yawn) {
      if (o.status || o.drowsy || Cn(o, "slp") || (e.field[o.q].safe > 0 && o.q !== n.q)) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((o.drowsy = 2),
        U(e, Q[r.anim], n, o),
        M(
          e,
          `${H(o)}は ね\
むけを さそわれた！`,
        ));
      return;
    }
    if (r.taunt) {
      if (o.ability === "oblivious") {
        (se(e, o, "oblivious"), M(e, `${H(o)}には こうかが ないようだ...`));
        return;
      }
      if (o.Ee > 0) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((o.Ee = o.Je ? 4 : 3),
        U(e, Q[r.anim], n, o),
        M(e, `${H(o)}は ちょうはつに のってしまった！`),
        (e.pe = !0));
      return;
    }
    if (r.Z) {
      if (r.powder && o.G.indexOf("grass") >= 0) {
        (U(e, Q[r.anim], n, o, { V: !1 }), M(e, `${H(o)}には こうかが ないようだ...`));
        return;
      }
      (U(e, Q[r.anim], n, o), $e(e, o, r.Z, !0));
      return;
    }
    if (r.De) {
      if (r.powder && o.G.indexOf("grass") >= 0) {
        (U(e, Q[r.anim], n, o, { V: !1 }), M(e, `${H(o)}には こうかが ないようだ...`));
        return;
      }
      if (o.status === r.De) {
        M(
          e,
          `${H(o)}は すでに ${ns[o.status]}${o.status === "brn" ? "を おっている" : "じょうたいだ"}！`,
        );
        return;
      }
      if (Cn(o, r.De)) {
        M(e, `${H(o)}には こうかが ないようだ...`);
        return;
      }
      if (o.status) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      (U(e, Q[r.anim], n, o), An(e, o, r.De, n, !0));
      return;
    }
    if (r.encore) {
      const v = o.moves.findIndex((P) => P.id === o._e);
      if (o.Te > 0 || v < 0 || o._e === "encore" || o.moves[v].pp <= 0) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((o.Re = v),
        (o.Te = t.Vt ? 3 : 4),
        U(e, Q[r.anim], n, o),
        M(e, `${H(o)}は アンコールを うけた！`),
        (e.pe = !0));
      return;
    }
    if (r.leechSeed) {
      if (o.G.indexOf("grass") >= 0) {
        (U(e, Q[r.anim], n, o, { V: !1 }), M(e, `${H(o)}には こうかが ないようだ...`));
        return;
      }
      if (o.nt) {
        M(e, "しかし うまく きまらなかった！");
        return;
      }
      ((o.nt = { q: n.q, s: n.sl || 0 }), U(e, Q[r.anim], n, o), M(e, `${H(o)}に タネを うえつけた！`));
    }
    return;
  }
  if (r.counter) {
    const v = n.tookDmg;
    if (!v || v.turn !== e.turn || v.g !== r.counter || v.amt <= 0) {
      M(
        e,
        "しかし うまく きまらなか\
った！",
      );
      return;
    }
    r = Object.assign({}, r, { fixedDamage: v.amt * 2 });
  }
  if (
    (r.halfHp && (r = Object.assign({}, r, { fixedDamage: Math.max(1, Math.floor(o.hp / 2)) })),
    r.endeavor)
  ) {
    if (o.hp <= n.hp) {
      M(e, "しかし うまく きまらなかった！");
      return;
    }
    r = Object.assign({}, r, { fixedDamage: o.hp - n.hp });
  }
  const i = He(r.type, o.G);
  if (i === 0) {
    M(e, `${H(o)}には こうかが ないようだ...`);
    return;
  }
  let c = 1;
  if (r.ze) {
    const [v, P] = r.ze;
    if (v === P || n.ability === "skilllink") c = P;
    else {
      const _ = Math.random() * 100;
      c = _ < 35 ? 2 : _ < 70 ? 3 : _ < 85 ? 4 : 5;
    }
  }
  ((e.dbAttacker = n),
    (n._afterFoe = o.Je),
    (n._lastOne = e.J[n.q].every((v) => v === n || v.hp <= 0)),
    (n._first = !o.Je),
    n.lastAtkTurn !== e.turn && (n._streak = r.g !== "status" && n.lastAtkTurn === e.turn - 1),
    r.g !== "status" && (n.lastAtkTurn = e.turn),
    (n._allyDown = e.J[n.q].some((v) => v !== n && v.hp <= 0)));
  const f = o.hp;
  let u = 0,
    h = 0,
    m = !1,
    y = !1,
    d = !1,
    w = !1;
  const x = { se: [] };
  for (let v = 0; v < c && !(o.hp <= 0); v++) {
    let P = o.ability !== "kongou" && (r.alwaysCrit || Math.random() < xf(n, r));
    P && o.ability === "thickhide" && ((P = !1), (y = !0));
    const _ = Vs(n, o, r, P, void 0, v === 0 ? x : null);
    let K = Math.min(_, o.hp);
    (K >= o.hp && o.hp === o.F && o.ability === "sturdy" && o.hp > 1 && ((K = o.hp - 1), (w = !0)),
      K >= o.hp && o.enduring && o.hp > 1 && ((K = o.hp - 1), (w = !0)),
      K >= o.hp &&
        o.hp === o.F &&
        o.hp > 1 &&
        he(o) === "sash" &&
        ((K = o.hp - 1), oo(o), (o._sashMsg = !0)),
      K >= o.hp &&
        o.ability === "undyingknight" &&
        !o.undyingUsed &&
        o.hp * 2 >= o.F &&
        ((K = o.hp - 1), (o.undyingUsed = !0), (d = !0)),
      (o.hp -= K),
      (u += K),
      h++,
      P && (m = !0));
  }
  n._afterFoe = !1;
  for (const v of x.se) se(e, v.mon, v.key);
  const C = m;
  if (
    (U(e, Q[r.anim], n, o, { V: !0, crit: C, eff: i, hits: h }),
    re(e, o),
    C && (Sr(e, "きゅうしょ！", "#fb923c", 25), M(e, e.A ? `${H(o)}の きゅうしょに あたった！` : "きゅうしょに あたった！")),
    y && (se(e, o, "thickhide"), M(e, `${H(o)}は ぶあつい かわで きゅうしょを ふせいだ！`)),
    w && (o.enduring || se(e, o, "sturdy"), M(e, `${H(o)}は こうげきを こらえた！`)),
    d && (se(e, o, "undyingknight"), M(e, `${H(o)}は ふしの ちからで もちこたえた！`)),
    o._sashMsg && ((o._sashMsg = !1), xo(e, o), M(e, `${H(o)}は かたいダイヤで もちこたえた！`)),
    i > 1
      ? (p(() => missionEff(e, n, o)), Sr(e, "こうかは ばつぐん！", "#f87171", 25), M(e, e.A ? `${H(o)}に こうかは ばつぐんだ！` : "こうかは ばつぐんだ！"))
      : i < 1 && M(e, e.A ? `${H(o)}に こうかは いまひとつの ようだ` : "こうかは いまひとつの ようだ"),
    r.ze && M(e, `${h}かい あたった！`),
    r.recharge && (n.Nt = !0),
    u > 0 && o.q !== n.q && (o.tookDmg = { amt: u, g: r.g, turn: e.turn, by: n }),
    r.bind &&
      u > 0 &&
      o.hp > 0 &&
      !o.bound &&
      ((o.bound = { turns: 4 + (Math.random() < 0.5 ? 1 : 0), by: n, name: r.name }),
      M(e, `${H(o)}は ${r.name}に とらわれた！`)),
    u > 0 &&
      r.E &&
      n.hp > 0 &&
      o.ability === "cursebody2" &&
      (se(e, o, "cursebody2"), $e(e, n, { atk: -1 }, !0)),
    u > 0 &&
      (r.E &&
        n.hp > 0 &&
        he(o) === "helmet" &&
        ((n.hp -= Math.min(n.hp, Math.max(1, J(n.F / 6)))),
        xo(e, o),
        re(e, n),
        M(e, `${H(n)}は ごつごつメットで きずついた！`)),
      he(n) === "coin" &&
        n.hp > 0 &&
        n.hp < n.F &&
        ((n.hp = Math.min(n.F, n.hp + Math.max(1, J(u / 8)))),
        xo(e, n),
        re(e, n),
        M(e, `${H(n)}は こがねのコインで すこし かいふくした！`)),
      he(n) === "lifeorb" &&
        n.hp > 0 &&
        !(e.spl && e.spl.sf) &&
        ((n.hp -= Math.min(n.hp, Math.max(1, J(n.F / 10)))),
        xo(e, n),
        re(e, n),
        M(e, `${H(n)}は きんのけんで いのちを けずった！`)),
      he(o) === "policy" &&
        o.hp > 0 &&
        i > 1 &&
        (oo(o),
        xo(e, o),
        M(e, `${H(o)}の こおりのたまが はじけた！`),
        $e(e, o, { atk: 2, spa: 2 })),
      he(n) === "axe" &&
        o.hp > 0 &&
        t.Vt &&
        !o.Je &&
        !(r.j || []).some((v) => v.Be) &&
        o.ability !== "innerfocus" &&
        Math.random() < 0.1 &&
        (o.flinched = !0),
      St(e, o),
      r.knockOff && o.hp > 0 && he(o)))
  ) {
    const v = he(o);
    (oo(o), M(e, `${H(n)}は ${H(o)}の ${Mo(v)}を はたきおとした！`));
  }
  if (
    (o.hp > 0 &&
      o.status === "frz" &&
      r.type === "fire" &&
      ((o.status = null), (e.pe = !0), M(e, `${H(o)}の こおりが とけた！`)),
    r.drain && u > 0 && n.hp > 0 && n.hp < n.F)
  ) {
    const v = Math.min(n.F - n.hp, Math.max(1, Math.round(u * r.drain)));
    ((n.hp += v), U(e, ia(n), n, o), re(e, n), M(e, `${H(o)}から たいりょくを すいとった！`));
  }
  if ((r.qe && u > 0 && n.ability !== "rockhead") || r.pn) {
    const v = r.pn ? Math.max(1, Math.round(n.F / 4)) : Math.max(1, Math.round(u * r.qe));
    ((n.hp = Math.max(0, n.hp - v)),
      U(e, ef(n), n, o),
      re(e, n),
      M(e, `${H(n)}は はんどうに よる ダメージを うけた！`));
  }
  if (
    (r.selfHpCost &&
      u > 0 &&
      n.hp > 0 &&
      ((n.hp = Math.max(0, n.hp - Math.ceil(n.F * r.selfHpCost))),
      re(e, n),
      M(e, `${H(n)}は からだが きしんで ダメージを うけた！`)),
    r.rapidSpin && n.hp > 0 && u > 0 && (e.He[n.q].rocks || e.He[n.q].spikes))
  ) {
    const v = e.He[n.q];
    ((v.rocks = !1),
      (v.spikes = 0),
      k0(e, n.q),
      M(e, `${H(n)}は まわりの とがった いわを ふきとばした！`));
  }
  if (r.setRocks && u > 0 && !e.He[o.q].rocks) {
    const v = o.q;
    ((e.He[v].rocks = !0),
      Je(e, () => jl(e, v)),
      M(
        e,
        Dt(
          o.q,
          "みかたの まわりに とがった いわが ういた！",
          "あいての まわりに とがった いわが ういた！",
        ),
      ));
  }
  if (
    (r.saltCure &&
      u > 0 &&
      o.hp > 0 &&
      !o.salted &&
      ((o.salted = !0), (e.pe = !0), M(e, `${H(o)}は しおづけに なった！`)),
    r.j && n.ability !== "sheerforce" && n.hp > 0)
  )
    for (const v of r.j) v.self && !(e.spl && e.spl.sf) && Math.random() * 100 < v.N && $e(e, n, v.self);
  if ((r.zt && n.hp > 0 && !(e.spl && e.spl.sf) && $e(e, n, r.zt), e.spl && (e.spl.sf = 1), o.hp > 0 && r.j && n.ability !== "sheerforce" && o.ability !== "koutetsu"))
    for (const v of r.j)
      v.self ||
        Math.random() * 100 >= v.N ||
        (v.status && An(e, o, v.status, n, !0),
        v.sn && An(e, o, v.sn[Math.floor(Math.random() * v.sn.length)], n, !0),
        v.Be && t.Vt && !o.Je && o.ability !== "innerfocus" && (o.flinched = !0),
        v.Z && $e(e, o, v.Z, !0));
  if (
    (r.kn &&
      u > 0 &&
      o.hp > 0 &&
      n.hp > 0 &&
      o.ht !== n &&
      o.ability !== "stalker" &&
      ((o.ht = n), (e.pe = !0), M(e, `${H(o)}は にげられなくなった！`)),
    n.ability === "stench" &&
      o.hp > 0 &&
      u > 0 &&
      t.Vt &&
      !o.Je &&
      !(r.j || []).some((v) => v.Be) &&
      Math.random() < 0.1 &&
      o.ability !== "innerfocus" &&
      (o.flinched = !0),
    o.hp > 0 &&
      r.g === "physical" &&
      o.ability === "weakarmor" &&
      (se(e, o, "weakarmor"), $e(e, o, { def: -h, spe: 2 * h })),
    r.E &&
      n.hp > 0 &&
      !n.status &&
      (o.ability === "flamebody" && Math.random() < 0.3 && n.G.indexOf("fire") < 0
        ? (se(e, o, "flamebody"), An(e, n, "brn", o, !1))
        : o.ability === "chillbody" &&
          Math.random() < 0.1 &&
          n.G.indexOf("ice") < 0 &&
          n.ability !== "magmaarmor" &&
          (se(e, o, "chillbody"), An(e, n, "frz", o, !1))),
    r.E && u > 0 && n.hp > 0 && o.ability === "ironbarbs")
  ) {
    const v = Math.min(n.hp, Math.max(1, J(n.F / 8)));
    ((n.hp -= v), se(e, o, "ironbarbs"), re(e, n), M(e, `${H(n)}は トゲで きずついた！`));
  }
  if (
    (r.E &&
      u > 0 &&
      n.hp > 0 &&
      o.ability === "rottenbody" &&
      !n.status &&
      !Cn(n, "psn") &&
      Math.random() < 0.3 &&
      (se(e, o, "rottenbody"), An(e, n, "psn", o, !1)),
    r.E &&
      u > 0 &&
      n.hp > 0 &&
      o.ability === "chillskin" &&
      Math.random() < 0.3 &&
      (se(e, o, "chillskin"), $e(e, n, { spe: -1 }, !0)),
    r.E && o.hp <= 0 && n.hp > 0 && o.ability === "grudgebody")
  ) {
    const v = Math.min(n.hp, Math.max(1, J(n.F / 4)));
    ((n.hp -= v),
      se(e, o, "grudgebody"),
      re(e, n),
      M(e, `${H(n)}は うらみの ちからで きずついた！`));
  }
  (o.hp > 0 &&
    C &&
    o.ability === "angerpoint" &&
    o.ie.atk < 6 &&
    (se(e, o, "angerpoint"),
    (o.ie.atk = 6),
    (e.pe = !0),
    U(e, s0(o, !0), o, n),
    M(
      e,
      `${H(o)}の こうげ\
きが さいだいまで あがった！`,
    )),
    o.hp > 0 && u > 0 && o.ability === "stamina" && (se(e, o, "stamina"), $e(e, o, { def: h })),
    o.hp > 0 &&
      u > 0 &&
      o.ability === "rattled" &&
      (r.type === "dark" || r.type === "ghost") &&
      (se(e, o, "rattled"), $e(e, o, { spe: h })),
    o.hp > 0 &&
      o.ability === "skittish" &&
      f > o.F / 2 &&
      o.hp <= o.F / 2 &&
      (se(e, o, "skittish"), $e(e, o, { spe: 1 })),
    o.hp > 0 &&
      o.ability === "berserk" &&
      f > o.F / 2 &&
      o.hp <= o.F / 2 &&
      (se(e, o, "berserk"), $e(e, o, { spa: 1 })),
    o.hp <= 0 &&
      n.hp > 0 &&
      n.ability === "reaper" &&
      !e.Me &&
      (se(e, n, "reaper"), $e(e, n, { atk: 1 })),
    St(e, n),
    St(e, o),
    ot(e, o),
    ot(e, n));
}
function $e(e, t, n, o) {
  for (const s in n) {
    if (s === "acc" && o && n[s] < 0 && t.ability === "keeneye") {
      (se(e, t, "keeneye"), M(e, `${H(t)}の めいちゅうりつは さがらない！`));
      continue;
    }
    const a = t.ability === "contrary" ? -n[s] : n[s];
    if (o && a < 0 && (t.ability === "clearbody" || t.ability === "koutetsu")) {
      (se(e, t, t.ability),
        M(
          e,
          `${H(t)}の\
 のうりょくは さがらない！`,
        ));
      continue;
    }
    const r = t.ie[s],
      i = Math.max(-6, Math.min(6, r + a));
    if (i === r) {
      M(e, `${H(t)}の ${ir[s]}は もう ${a > 0 ? "あがらない" : "さがらない"}！`);
      continue;
    }
    // 表示用の段階 ieD は、技の演出とメッセージの順番が来てから反映する
    ((!t.ieD || !(e.cur || e.Yt.length)) && (t.ieD = Object.assign({}, t.ie)), (t.ieB = e), (t.ie[s] = i));
    const c = i - r,
      f = c >= 3 ? "ぐぐーんと" : c === 2 ? "ぐーんと" : c <= -2 ? "がくっと" : "";
    (U(e, s0(t, c > 0), t, t.ne),
      xn(e, { ue: 0, start: () => { (t.ieD || (t.ieD = Object.assign({}, t.ie)))[s] = i; e.pe = !0; } }),
      M(e, `${H(t)}の ${ir[s]}が ${f ? f + " " : ""}${c > 0 ? "あがった" : "さがった"}！`),
      (e.pe = !0),
      o &&
        c < 0 &&
        t.ability === "defiant" &&
        t.hp > 0 &&
        (se(e, t, "defiant"), $e(e, t, { atk: 2 })));
  }
  if (o && he(t) === "whiteherb" && Object.keys(t.ie).some((s) => t.ie[s] < 0)) {
    oo(t);
    for (const s in t.ie) t.ie[s] < 0 && (t.ie[s] = 0);
    ((e.pe = !0), xo(e, t), M(e, `${H(t)}は しろいブロックで のうりょくを もとに もどした！`));
  }
}
const Co = {
  reflect: {
    turns: 5,
    on: [
      "みかたは ぶつりこうげきに つよく なった！",
      "あいては ぶつり\
こうげきに つよく なった！",
    ],
    off: ["みかたの リフレクターが きえた！", "あいての リフレクターが きえた！"],
    short: "リフレクター",
  },
  light: {
    turns: 5,
    on: [
      "みかたは とくしゅこうげきに つよく なった！",
      "あいては とくしゅこうげきに つよく なった！",
    ],
    off: ["みかたの ひかりのかべが きえた！", "あいての ひかりのかべが きえた！"],
    short: "ひかりのかべ",
  },
  veil: {
    turns: 5,
    on: ["オーロラベールが みかたを まもる！", "オーロラベールが あいてを まもる！"],
    off: ["みかたの オーロラベールが きえた！", "あいての オーロラベールが きえた！"],
    short: "オーロラベール",
  },
  tail: {
    turns: 4,
    on: [
      "みかたの うしろから おいかぜが ふきはじめた！",
      "あいての うしろから おいかぜが\
 ふきはじめた！",
    ],
    off: ["みかたの おいかぜが やんだ！", "あいての おいかぜが やんだ！"],
    short: "おいかぜ",
  },
  safe: {
    turns: 5,
    on: ["みかたは しんぴの ベールに つつまれた！", "あいては しんぴの ベールに つつまれた！"],
    off: ["みかたの しんぴのまもりが きえた！", "あいての しんぴのまもりが きえた！"],
    short: "しんぴのまもり",
  },
};
function Cf(e, t, n, o) {
  if (o.screen === "trick") {
    (U(e, Q[o.anim], t, n),
      e.trickRoom > 0
        ? ((e.trickRoom = 0), M(e, "ゆがんだ じくうが もとに もどった！"))
        : ((e.trickRoom = 5), M(e, `${H(t)}は じくうを ゆがめた！`)),
      (e.pe = !0));
    return;
  }
  const s = e.field[t.q],
    a = Co[o.screen];
  if (s[o.screen] > 0 || (o.screen === "veil" && nn(e) !== "snow")) {
    M(e, "しかし うまく きまらなかった！");
    return;
  }
  ((s[o.screen] =
    he(t) === "clay" && (o.screen === "reflect" || o.screen === "light" || o.screen === "veil")
      ? 8
      : a.turns),
    U(e, Q[o.anim], t, n),
    M(e, Dt(t.q, a.on[0], a.on[1])),
    (e.pe = !0));
}
function k0(e, t) {
  const n = e.He[t];
  Je(e, () => {
    for (const o of n.Ge) p(() => api.deleteItemDrop(o));
    n.Ge = [];
  });
}
function Af(e) {
  for (const t of [0, 1]) {
    const n = e.field[t];
    for (const k of ["wish", "wish2"])
    if (n[k] && --n[k].turns <= 0) {
      const o = n[k],
        s = e.A ? e.A[t][k === "wish" ? 0 : 1] : e.Q[t];
      ((n[k] = null),
        s &&
          s.hp > 0 &&
          s.hp < s.F &&
          ((s.hp = Math.min(s.F, s.hp + o.hp)),
          U(e, ia(s), s, s.ne),
          re(e, s),
          M(e, `${o.name}の ねがいごとが かなった！`)));
    }
    for (const o in Co)
      n[o] > 0 && --n[o] <= 0 && (M(e, Dt(t, Co[o].off[0], Co[o].off[1])), (e.pe = !0));
  }
  e.trickRoom > 0 &&
    --e.trickRoom <= 0 &&
    (M(e, "ゆがんだ じくうが もとに もどった！"), (e.pe = !0));
  e.grav > 0 && --e.grav <= 0 && (M(e, "じゅうりょくが もとに もどった！"), (e.pe = !0));
  for (const t of act(e))
    if (!(!t || t.hp <= 0 || !t.bound)) {
      if (!onF(e, t.bound.by) || t.bound.by.hp <= 0) {
        t.bound = null;
        continue;
      }
      if (--t.bound.turns <= 0) {
        (M(e, `${H(t)}は ${t.bound.name}から ぬけだした！`), (t.bound = null));
        continue;
      }
      if (
        ((t.hp -= Math.min(t.hp, Math.max(1, J(t.F / 8)))),
        re(e, t),
        M(e, `${H(t)}は ${t.bound.name}の ダメージを うけている！`),
        ot(e, t),
        St(e, t),
        e.Me)
      )
        return;
    }
  for (const t of act(e))
    !t || t.hp <= 0 || !t.drowsy || --t.drowsy > 0 || t.status || An(e, t, "slp", t.ne || t, !0);
}
function Mr(e) {
  const t = [];
  for (const n of [$, 1 - $]) {
    const o = e.field[n],
      s = e.He[n],
      a = n === $ ? "じぶん" : "あいて",
      r = [];
    for (const i in Co) o[i] > 0 && r.push(`${Co[i].short}${o[i]}`);
    (s.rocks && r.push("ステロ"),
      s.spikes && r.push(`まきびし${s.spikes}`),
      (o.wish || o.wish2) && r.push("ねがいごと"),
      r.length && t.push(`${a}：${r.join(" ")}`));
  }
  return (
    e.trickRoom > 0 && t.push(`トリックルーム${e.trickRoom}`),
    e.grav > 0 && t.push(`じゅうりょく${e.grav}`),
    t.length
      ? {
          str:
            t.join("  ") +
            `
`,
          style: { color: "#a5b4fc" },
        }
      : null
  );
}
function ot(e, t) {
  if (!t || t.hp > 0 || t.he) return;
  ((t.he = !0), p(() => missionKo(e, t)), U(e, nf(t), t, t.ne), M(e, `${H(t)}は たおれた！`), evoWxLeave(e, t));
  const n = e.dbAttacker;
  (t.destinyBond &&
    n &&
    n !== t &&
    n.q !== t.q &&
    n.hp > 0 &&
    ((t.destinyBond = !1),
    M(e, `${H(t)}は あいてを みちづれに した！`),
    (n.hp = 0),
    re(e, n),
    ot(e, n)),
    Je(e, () => {
      e.pe = !0;
    }),
    Xn(e.J[t.q]).length === 0 && !e.Me && ((e.Me = !0), (e.Fe = 1 - t.q)));
}
function Hf(e) {
  const t = act(e).slice().sort((o, s) => nt(s) - nt(o) || Math.random() - 0.5);
  evoHf(e);
  e.ce && --e.ce.turns <= 0 && ql(e);
  veilCheck(e);
  const n = nn(e);
  if (n === "sand")
    for (const o of t) {
      if (e.Me) return;
      o.hp <= 0 ||
        Ji(o) ||
        ((o.hp -= Math.min(o.hp, Math.max(1, J(o.F / 16)))),
        U(e, Zl(o), o, o.ne),
        re(e, o),
        M(e, `${H(o)}は すなあらしの ダメージを うけた！`),
        ot(e, o),
        St(e, o));
    }
  for (const o of t) {
    if (e.Me) return;
    o.hp <= 0 ||
      (n === "snow" &&
        o.ability === "snowbody" &&
        o.hp < o.F &&
        ((o.hp = Math.min(o.F, o.hp + Math.max(1, J(o.F / 12)))),
        se(e, o, "snowbody"),
        U(e, o0(o, "snowbody"), o, o.ne),
        re(e, o),
        M(e, `${H(o)}は ゆきで たいりょくを かいふくした！`)),
      n === "sun" &&
        o.ability === "solarpower" &&
        ((o.hp -= Math.min(o.hp, Math.max(1, J(o.F / 16)))),
        se(e, o, "solarpower"),
        U(e, o0(o, "solarpower"), o, o.ne),
        re(e, o),
        M(e, `${H(o)}は ひざしで たいりょくを けずられた！`),
        ot(e, o),
        St(e, o)));
  }
  for (const o of t) {
    if (e.Me) return;
    o.hp <= 0 ||
      o.ability !== "harmony" ||
      o.hp >= o.F ||
      ((o.hp = Math.min(o.F, o.hp + Math.max(1, J(o.F / 16)))),
      se(e, o, "harmony"),
      re(e, o),
      M(e, `${H(o)}は しぜんの ちからで すこし かいふくした！`));
  }
  if ((w0(e, t, "heal"), !e.Me)) {
    for (const o of t) {
      if (e.Me) return;
      if (o.hp <= 0 || o.hp >= o.F) continue;
      let s = null;
      (o.ability === "sunbathe" && o.hp <= J(o.F / 2) && (s = "sunbathe"),
        o.ability === "hibernate" &&
          o.status ===
            "\
slp" &&
          (s = "hibernate"),
        s &&
          ((o.hp = Math.min(o.F, o.hp + Math.max(1, J(o.F / 8)))),
          se(e, o, s),
          re(e, o),
          M(
            e,
            s === "sunbathe"
              ? `${H(o)}は ひなたぼっこで かいふくした！`
              : `${H(o)}は ねむりながら たいりょくを たくわえた！`,
          )));
    }
    for (const o of t) {
      if (e.Me) return;
      if (o.hp <= 0 || !o.nt) continue;
      const s = e.A ? e.A[o.nt.q][o.nt.s || 0] : e.Q[o.nt.q];
      if (!s || s.hp <= 0 || s.he) continue;
      const a = Math.min(o.hp, Math.max(1, J(o.F / 8)));
      ((o.hp -= a),
        U(e, tf(o, s), o, s),
        re(e, o),
        s.hp < s.F && ((s.hp = Math.min(s.F, s.hp + a)), re(e, s)),
        M(e, `やどりぎが ${H(o)}の たいりょくを うばう！`),
        ot(e, o),
        St(e, o));
    }
    for (const o of t) {
      if (e.Me) return;
      if (o.hp <= 0 || !o.salted) continue;
      const s = Math.min(o.hp, Math.max(1, J(o.F / (o.G.indexOf("steel") >= 0 ? 4 : 8))));
      ((o.hp -= s),
        U(e, Nl(o), o, o.ne),
        re(e, o),
        M(e, `${H(o)}は しおづけの ダメージを うけた！`),
        ot(e, o),
        St(e, o));
    }
    for (const o of t) {
      if (e.Me) return;
      if (o.hp <= 0 || o.status !== "psn") continue;
      const s = Math.min(o.hp, Math.max(1, J(o.F / 8)));
      ((o.hp -= s), re(e, o), M(e, `${H(o)}は どくの ダメージを うけた！`), ot(e, o), St(e, o));
    }
    for (const o of t) {
      if (e.Me) return;
      if (o.hp <= 0 || o.status !== "brn") continue;
      const s = Math.min(o.hp, Math.max(1, J(o.F / (o.ability === "heatproof" ? 32 : 16))));
      ((o.hp -= s),
        U(e, Ki(o), o, o.ne),
        re(e, o),
        M(
          e,
          `${H(o)}は やけど\
の ダメージを うけた！`,
        ),
        ot(e, o),
        St(e, o));
    }
    if ((Af(e), !e.Me)) {
      for (const o of t)
        !o.Ee ||
          o.hp <= 0 ||
          (o.Ee--, o.Ee <= 0 && (M(e, `${H(o)}の ちょうはつの こうかが とけた！`), (e.pe = !0)));
      for (const o of t) {
        if (o.Te <= 0 || o.hp <= 0) continue;
        o.Te--;
        const s = o.moves[o.Re];
        (o.Te <= 0 || !s || s.pp <= 0) &&
          ((o.Te = 0), M(e, `${H(o)}の アンコールじょうたいが とけた！`), (e.pe = !0));
      }
      (w0(e, t, "orb"), dEnd(e, t));
    }
  }
}
function ha(e, t, n) {
  if (((n = on(e, n)), n.g === "status" || n.counter)) return 0;
  if (n.halfHp) return He(n.type, t.G) === 0 ? 0 : Math.floor(t.hp / 2);
  if (n.endeavor) return He(n.type, t.G) === 0 ? 0 : Math.max(0, t.hp - e.hp);
  if (
    He(n.type, t.G) === 0 ||
    (n.sound && t.ability === "soundproof") ||
    (n.type === "grass" && t.ability === "sapsipper") ||
    (n.type === "fire" && t.ability === "flashfire") ||
    (n.type === "ice" && t.ability === "icebody") ||
    (n.type === "ice" && nn(e.bt) === "volcano")
  )
    return 0;
  const s = !!n.alwaysCrit && t.ability !== "thickhide" && t.ability !== "kongou";
  let a = (Vs(e, t, n, s, 85) + Vs(e, t, n, s, 100)) / 2;
  return (
    n.ze && (a *= n.ze[0] === n.ze[1] ? n.ze[0] : 3.1),
    n.recharge && (a *= 0.75),
    n.selfKO && (a *= e.hp < e.F * 0.3 ? 1 : 0.3),
    n.hn && !e.vt && ms(e) !== "sun" && (a *= 0.5),
    a
  );
}
