// 21_world_hooks.js — Bloxd.ioフック(tick/playerCommand/onPlayerClick/onPlayerJoin等)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

((onPlayerPressedButton = (e, t) => {
  cu(e, t) || Nh(e, t);
}),
  (onPlayerReleasedButton = (e, t) => {}),
  (doPeriodicSave = () => {
    for (const e in Ft) ze(e);
  }));
let oe = 0;
function rr(e) {
  return e.J[0].concat(e.J[1]);
}
// tick 本体で例外が出ても次の tick は動く。原因調査用にスタックを api.log へ(間引き)
let tickErrAt = -1e9;
tick = (e) => {
  try {
    tickMain(e);
  } catch (x) {
    oe - tickErrAt > 200 &&
      ((tickErrAt = oe), p(() => api.log("Bromon tick error: " + String((x && x.stack) || x).slice(0, 600))));
  }
};
const tickMain = (e) => {
  (oe++, oe % 100 === 0 && af());
  for (const n of Object.keys(sr))
    if (oe >= sr[n]) {
      delete sr[n];
      const o = Ft[n];
      if (!o || ie[n]) continue;
      !o.tutStep || o.tutStep === "pick" || o.tutStep === "cmd" || o.tutStep === "rule"
        ? p(() => fl(n))
        : p(() => {
            (ll(n), Kt(n, o.tutStep));
          });
    }
  (oe % 100 === 50 && p(() => bh()), lu(), oe % 4 === 0 && Pu());
  for (const n in T) i1(n);
  (oe % 20 === 5 && gu(), oe % 10 === 0 && Su(), oe % 10 === 3 && p(() => mbPass()), oe % 5 === 1 && p(() => fxSweep()), oe % 10 === 7 && (p(() => tutPendPass()), p(() => towerPendPass()), p(() => draftPendPass()), p(() => draftAnimPass())), oe % 20 === 9 && p(() => mobHoldPass()));
  const t = [];
  for (const n in ie) {
    const o = ie[n];
    if (!o || t.indexOf(o) >= 0) continue;
    if ((t.push(o), kn(o), o.oe === "build")) {
      Ju(o.arena, 90) && _u(o);
      continue;
    }
    if (o.oe === "preview") {
      for (let a = 0; a < 2; a++)
        for (let r = 0; r < o.J[a].length; r++) {
          const i = o.J[a][r];
          if (i.Se === null && o.spawnTries < 600 && (o.spawnTries++, Ur(o, i, i.M))) {
            for (const c of Ye(o)) {
              const f = o.bmenu && o.bmenu[c];
              f &&
                f.kind === "preview" &&
                p(() => api.setOtherEntitySetting(f.pid, i.Se, "canSee", !1));
            }
            (p(() => api.setLifeformScale(i.Se, Math.min(1, 1.4 / Math.max(0.5, i.sp.I)))),
              p(() => api.setMobSetting(i.Se, "name", R(o.pid, mc(o, a, r)))),
              b(I(i), 0.5, a === 0 ? l.te : l.je, l.ye, 25, 0.25, 0.6, 3));
          }
        }
      if (o.Ut) {
        const a = o.Ut,
          r = a.m.M.slice();
        ((r[1] += Math.sin(L(a.t, 0, 9) * Math.PI) * 0.8),
          ce(a.m, r),
          ++a.t > 9 && (Ct(a.m), (o.Ut = null)));
      }
      if (oe % 10 === 0) for (const a of rr(o)) a.Se !== null && (!o.Ut || o.Ut.m !== a) && Ct(a);
      for (const a of rr(o)) a.Se !== null && oa(a);
      if (
        (Eu(o), oe % 10 === 0 && Kr(o), o.bot && o.ready[0] && api.now() >= (o.botReadyAt || 0))
      ) {
        Ds(o);
        continue;
      }
      if (api.now() >= o.previewEnd) {
        for (const a of Ye(o))
          o.ready[a] ||
            p(() =>
              ee(ve(o, a), "じかんぎれ！ パーティの うえから えらびました。", { color: "#f87171" }),
            );
        Ds(o);
        continue;
      }
      o.pe && oe % 3 === 0 && fn(o);
      continue;
    }
    if (
      (!wf(o) && (o.oe === "intro" || o.oe === "anim") && Wu(o),
      o.oe === "select" || o.oe === "replace")
    )
      for (const a of [0, 1])
        o.clk[a].on &&
          api.now() >= o.clk[a].Gt &&
          (o.oe === "select" || o.oe === "replace") &&
          Fu(o, a);
    (o.Rt && o.oe !== "end" && oe % 10 === 0 && Vr(o),
      o.bot &&
        o.oe === "select" &&
        o.choice[0] &&
        !o.choice[1] &&
        api.now() >= (o.botDue || 0) &&
        La(o),
      o.bot &&
        o.oe === "replace" &&
        o.replNeed[1] &&
        !o.repl[1] &&
        o.botRepl &&
        api.now() >= (o.botReplAt || 0) &&
        ((o.repl[1] = o.botRepl), (o.botRepl = null), Qr(o)),
      Rl(o),
      Gh(o),
      Vl(o, 24),
      Jl(o));
    for (const a of act(o))
      a &&
        (a.evoM && oe % 2 === 0 && p(() => evoUpd(o, a)),
        a.Se !== null && a.ne && !a.Sn && oa(a),
        a.ot !== null &&
          a.ot !== void 0 &&
          (a.hp <= 0 && a.Ye <= 0
            ? (Pt(o, a.ot), (a.ot = null))
            : oe % 2 === 0 && De(a.ot, [a.X[0], a.X[1] + a.sp.I + 0.35, a.X[2]])));
    if ((o.oe === "select" || o.oe === "replace") && oe % 10 === 0)
      for (const a of act(o)) !a || a.hp <= 0 || (a.Se === null && !Ur(o, a, a.M)) || Ct(a);
    o.pe && oe % 3 === 0 && fn(o);
  }
};
const bl = 20 * 270;
function Gh(e) {
  for (const t of e.He)
    if (!(!t.rocks || !t.X || oe - t.born < bl)) {
      for (const n of t.Ge) p(() => api.deleteItemDrop(n));
      t.Ge = [];
      for (const n of t.X) {
        const o = p(() =>
          api.createItemDrop(n[0], n[1], n[2], "Stone", 1, !1, {}, 29e4, null, {
            doPhysics: !1,
            size: 0.6,
          }),
        );
        if (o != null) {
          for (const s of Ye(e)
            .map((a) => ve(e, a))
            .concat(Bt(e)))
            p(() => api.setCantPickUpItem(s, o));
          t.Ge.push(o);
        }
      }
      t.born = oe;
    }
  for (const t of act(e))
    !t ||
      !t.ot ||
      oe - (t.seedBorn || 0) < bl ||
      (Pt(e, t.ot),
      (t.ot = Qt(e, "Wheat Seeds", [t.X[0], t.X[1] + t.sp.I + 0.35, t.X[2]], Ni.seed, 29e4)),
      (t.seedBorn = oe));
}
playerCommand = (e, t) => {
  const n = t.trim().toLowerCase().split(/\s+/);
  if (n[0] === "report") {
    const o = t.trim().replace(/^\S+\s*/, "");
    return (o ? Y0(e, o) : K0(e), !0);
  }
  if (n[0] === "reports")
    return $n(e)
      ? (iu(e, n[1]), !0)
      : (ee(e, "この コマンドは つかえません", { color: "#f87171" }), !0);
  if (n[0] === "skip")
    return (
      Hh(e) ? ul(e, !0) : ee(e, "いまは チュートリアル中では ありません", { color: "#cbd5e1" }),
      !0
    );
  if (n[0] === "tutorial")
    return ie[e]
      ? (ee(e, "バトルが おわってから つかってね", { color: "#f87171" }), !0)
      : (fl(e), !0);
  if (n[0] === "scoutreset" || n[0] === "scoutall") {
    if (!$n(e)) return (ee(e, "この コマンドは つかえません", { color: "#f87171" }), !0);
    const o = W(e);
    ((o.have = n[0] === "scoutall" ? Object.keys(j) : Mi()),
      (o.party = o.party.filter((s) => mn(o, s))));
    for (const s of Object.keys(o.owned)) !mn(o, s) && o.owned[s].item && delete o.owned[s].item;
    return (
      ze(e),
      Gt(e),
      ee(
        e,
        n[0] === "scoutall"
          ? "ぜんぶの ブロモンを もつように しました"
          : "もっている ブロモンを さいしょの 6たいに もどしました：" +
              o.have.map((s) => j[s].name).join("、"),
        { color: "#facc15" },
      ),
      !0
    );
  }
  if (n[0] === "ui")
    return $n(e)
      ? (nu(e, n), !0)
      : (ee(e, "この コマンドは つかえません", { color: "#f87171" }), !0);
  if (
    n[0] ===
    "re\
g"
  ) {
    if (!$n(e)) return (ee(e, "この コマンドは つかえません", { color: "#f87171" }), !0);
    const o = (n[1] || "").toUpperCase();
    if (!qe[o])
      return (
        ee(e, `いまは ${qe[gt].name}。/reg A・/reg B・/reg C で かえられます`, {
          color: "#facc15",
        }),
        !0
      );
    ((gt = o),
      p(() => api.setPlayerDbValue(e, "bromon_server_reg", o)),
      ac(),
      Cc(`レギュレーションが ${qe[o].name}（${qe[o].a}）に なりました`, {
        color:
          "#\
facc15",
      }));
    for (const s of p(() => api.getPlayerIds()) || []) Gt(s);
    return !0;
  }
  // /battle [つよさ] = シングル、/double [つよさ] = ダブル
  if (n[0] === "battle" || n[0] === "double")
    return (
      Er(
        e,
        Ho(
          { easy: "wood", weak: "wood", normal: "iron", hard: "moon", strong: "moon" }[n[1]] ||
            n[1] ||
            "iron",
        ).id,
        null,
        n[0] === "double",
      ),
      !0
    );
  if (n[0] === "run")
    return (ie[e] && ee(e, "しあい中は もどれません！", { color: "#f87171" }), !0);
  if (n[0] === "rank" || n[0] === "free") return (zo(e, n[0] === "rank" ? "rank" : "casual"), !0);
  if (n[0] === "friend") {
    const o = Math.max(1, Math.min(Ks, Number(n[1]) || 1));
    return (zo(e, "private", o), !0);
  }
  if (n[0] === "cancel") return (Et(e), !0);
  if (n[0] === "lobby") return (oc(e), !0);
  if (n[0] === "watch") {
    const o = jr();
    return n[1]
      ? (ic(e, ts[Number(n[1]) - 1]), !0)
      : (ee(
          e,
          o.length
            ? "かんせんできる しあい：" + o.map(Nr).join(" ／ ")
            : "いま しあいは ありません",
          { color: "#a7f3d0" },
        ),
        !0);
  }
  return n[0] === "leave" ? (io(e), !0) : n[0] === "home" ? (Wa(e), !0) : !1;
};
function qs(e, t) {
  return e.pid2 && t === e.pid2 ? 1 : 0;
}
onPlayerSelectInventorySlot = (e, t) => {
  const n = ie[e];
  n && (kn(n), Tt(n, qs(n, e), () => Li(n, t)));
};
function Li(e, t) {
  const n = Ve(e);
  {
    if (e.oe === "preview") {
      e.ready[$] || Yr(e, t);
      return;
    }
    if (e.oe === "replace") {
      (t === 4 || t === 5 || t === 8) && e.replNeed[$] && !e.repl[$] && vs(e, t);
      return;
    }
    if (e.oe !== "select" || e.choice[$]) return;
    if (t === 7) return evoTgl(e);
    t >= 0 && t < 4
      ? (t !== e.sels[$] && ((e.sels[$] = t), (e.pe = !0)),
        p(() => api.playSound(n, S.ui, 0.5, 1.9)),
        vs(e, t))
      : (t === 4 || t === 5 || t === 8) && (p(() => api.playSound(n, S.ui, 0.5, 1.6)), vs(e, t));
  }
}
((onPlayerClickUp = (e, t, n, o, s, a, r) => {
  ie[e] || O1(e, t, n, o, s, r);
}),
  (onPlayerClick = (e, t, n, o, s, a, r) => {
    const i = ie[e];
    if (!i) {
      if (Y1(e, r) || eh(e, r) || ch(e, r) || Ah(e, r)) return;
      d1(e, t, n, o, s, r);
      return;
    }
    if (api.now() - i.Jt < 400) return;
    kn(i);
    const c = qs(i, e),
      f = i.bmenu && i.bmenu[c];
    if (!f || !f.P) return;
    let u = As(e, r);
    (u === null && (u = Tn(e, On(e))),
      u !== null && ((f.hov = u), J0(i, c, u), i.bmenu && i.bmenu[c] && $s(i, c)));
  }),
  (onPlayerChat = (e, t) => {
    const n = T[e];
    if (
      n &&
      n.bugMode &&
      !/^\//.test(String(t)) &&
      ((n.bugMode = !1), (p(() => api.now()) || 0) - (n.bugModeAt || 0) < 3e5)
    )
      return (Y0(e, t), !1);
    const o = ie[e];
    if (!o) return;
    kn(o);
    const s = String(t).trim();
    return Tt(o, qs(o, e), () => {
      if (
        o.oe === "preview" &&
        !o.ready[$] &&
        /^[1-6]+$/.test(s) &&
        s.length === selN(o) &&
        new Set(s.split("")).size === s.length &&
        s.split("").every((a) => Number(a) <= o.J[$].length)
      )
        return (
          (o.orders[$] = s.split("").map((a) => Number(a) - 1)),
          Xe(o) ? wc(o, We) : Ds(o),
          !1
        );
      if (/^[1-6]$/.test(s)) {
        const a = Number(s);
        // ダブル: ねらう あいてを えらんでいる ときは 1=ひだり 2=みぎ 3=みかた 4=もどる
        if (o.A && o.oe === "select" && o.tsel[$]) return (a <= 4 && dClick(o, 9 + a), !1);
        return (
          o.oe === "select" && a <= 4
            ? ((o.sels[$] = a - 1), _a(o, o.sels[$]))
            : (o.oe === "select" || o.oe === "replace") && a >= 5 && Ea(o, a - 5),
          !1
        );
      }
    });
  }),
  (onPlayerDamagingMob = (e, t) => {
    if (Ue[t] !== void 0) return "preventDamage";
  }),
  (onMobDamagingPlayer = (e) => {
    if (Ue[e] !== void 0)
      return "prevent\
Damage";
  }),
  (onMobDespawned = (e) => {
    const t = Ue[e];
    if (t === void 0) return;
    delete Ue[e];
    const n = ie[t];
    if (n) for (const o of rr(n)) o.Se === e && (o.Se = null);
  }),
  (onPlayerLeave = (e) => {
   plDirty();
   try {
    (delete aa[e], Et(e, !0));
    {
      const n = T[e];
      if (n && n.M) {
        (po(e),
          En(e),
          ho(e),
          Un(e),
          n.homeMob !== null && n.homeMob !== void 0 && p(() => api.despawnMob(n.homeMob)));
        const o = ue(e);
        (o && o.who === e && (o.who = null), (n.M = !1));
      }
    }
    io(e);
    const t = ie[e];
    if (t && Xe(t) && !t.settled) {
      kn(t);
      const n = qs(t, e);
      ((t.left = n + 1),
        (t.Me = !0),
        (t.Fe = 1 - n),
        Sc(t),
        delete ie[e],
        n === 0 ? ((t.pid = null), (t.saved = null)) : ((t.pid2 = null), (t.saved2 = null)),
        (t.Yt = []),
        (t.cur = null),
        (t.oe = "anim"),
        !t.pid && !t.pid2 ? Xr(t, !1) : Is(t));
    } else (t && t.tower && !t.settled && p(() => towerForfeit(t)), t && t.draft && !t.settled && p(() => draftForfeit(t)), Xr(e, !1));
    p(() => draftLeave(e));
    (_s(e, !0), ze(e), p(() => Sh(e)), delete Ft[e]);
   } finally {
    // 退出者に紐づく UI・演出メッシュを 100% 削除(残留リーク防止)
    (p(() => Bo(e)), p(() => fxPurgePlayer(e)), mbPurge(e));
   }
  }));
const Uh = MB_MAXP,
  qh = MB_MAXP; // 部屋の最大人数は 6 人(メッシュ予算 1人60個の前提)
let Sl = !1;
onPlayerJoin = (e) => {
  plDirty();
  if ((Sl || ((Sl = !0), p(() => api.setMaxPlayers(Uh, qh))), $n(e))) {
    const n = p(() => api.getPlayerDbValue(e, "bromon_server_reg"));
    qe[n] && ((gt = n), ac());
  } else sc(e);
  {
    const n = String(p(() => api.getPlayerDbValue(e, "bromon_autoq")) || "");
    (n === "rank" || n === "casual" || n === "casual2") &&
      (p(() => api.setPlayerDbValue(e, "bromon_autoq", "")), ((T[e] || (T[e] = {})).autoQ = n));
  }
  ($n(e) && tu(e), ru(e));
  const t = W(e);
  (p(() => kh(e)),
    t._new &&
      ((t._new = !1),
      ze(e),
      p(() =>
        ee(
          e,
          "さいしょの なかま：" +
            t.have.map((n) => j[n].name).join("、") +
            "（スカウトで なかまを ふやそう）",
          { color: "#a7f3d0" },
        ),
      )),
    ((T[e] || (T[e] = {})).homeAt = oe + 2),
    (!t.tut || t.tutStep) && (sr[e] = oe + 80),
    Rn(e, "base"),
    Gt(e),
    p(() =>
      ee(
        e,
        "ホームの パネルを マウスで クリックして あそぼう！（ホームを でたら Hキーで もどれる）",
        { color: "#facc15" },
      ),
    ));
};
function b(e, t, n, o, s, a, r, i, c, f, u, h) {
  ji({ X: e, Tt: t, c0: n, c1: o, n: s, size: a, wt: r, $: i, Ct: c, d1: f, d2: u, c0b: h });
}
