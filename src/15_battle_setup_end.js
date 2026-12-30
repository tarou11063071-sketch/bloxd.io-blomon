// 15_battle_setup_end.js — バトル準備(Mob召喚)・終了処理・プロフィール
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function fc(e, t, n) {
  const o = typeof e == "object" ? e : Ho(e),
    s = qe[Pr(n)];
  let a = Object.keys(j)
    .filter((d) => o.rt.indexOf(j[d].W) >= 0 && s.rt.indexOf(j[d].W) >= 0)
    .sort(() => Math.random() - 0.5);
  const r = a.filter((d) => j[d].W === bs);
  ((a = a.filter((d) => j[d].W !== bs)), r.length && a.unshift(r[0]));
  const i = (d, w) => Hu(d, o.ev ? w : [w[0], w[1], w[2], w[3], "", w[5]]);
  if (!o.plan) {
    let d = a.slice(0, We);
    if (o.yn && !d.some((w) => j[w].W === "600族")) {
      const w = a.find((x) => j[x].W === "600族");
      w && (d[We - 1] = w);
    }
    return {
      plan: null,
      team: d.map((w) => {
        let x = X[w];
        if (o.wn) {
          const C = x.filter(
            (v) => _o(v, o.wn) || v[5].some((P) => F[P].g === "status" && F[P].Y !== "self"),
          );
          C.length && Math.random() < 0.7 && (x = C);
        }
        return i(w, x[Math.floor(Math.random() * x.length)]);
      }),
    };
  }
  const c = cc[Math.floor(Math.random() * cc.length)],
    f = o.best ? 0.25 : 0.8,
    u = a
      .map((d) => {
        const w = $u(d, c),
          x = i(d, w);
        let C = 0;
        for (const P of c.xt) _o(w, P) && (C += 1);
        let v = Gr(x, t) + C * 0.6 + Math.random() * f + (j[d].W === bs ? 3 : 0);
        return (c.ce && (v += lc(w, c) ? -10 : pa(x, c.ce) * 0.5), { m: x, set: w, score: v });
      })
      .sort((d, w) => w.score - d.score),
    h = [];
  let m = u.find((d) => _o(d.set, c.dt));
  if (!m) {
    let d = null;
    for (const w of a)
      for (const x of X[w])
        if (_o(x, c.dt)) {
          const C = i(w, x),
            v = Gr(C, t) + Math.random() * 0.8;
          (!d || v > d.score) && (d = { m: C, set: x, score: v, key: w });
        }
    if (d) {
      for (let w = u.length - 1; w >= 0; w--) u[w].m.key === d.key && u.splice(w, 1);
      m = d;
    }
  }
  m && h.push(m);
  const y = o.best && u.find((d) => d.m.sp.W === bs);
  y && h.indexOf(y) < 0 && h.push(y);
  for (const d of u) h.length < We && h.indexOf(d) < 0 && h.push(d);
  return { plan: c, team: h.map((d) => d.m) };
}
function Ou(e) {
  const t = e.J[1],
    n = e.J[0];
  let o;
  if (e.level === "weak") o = t.slice().sort(() => Math.random() - 0.5);
  else if (e.level === "strong") {
    const s = new Map(t.map((u) => [u, Gr(evoPrev(u), n)])),
      a = t.slice().sort((u, h) => s.get(h) - s.get(u)),
      r = e.plan,
      i = [],
      c = r && a.find((u) => u.setTags && (" " + u.setTags + " ").indexOf(" " + r.dt + " ") >= 0);
    c && i.push(c);
    for (const u of a) i.length < Ke && i.indexOf(u) < 0 && i.push(u);
    const f = r ? i.findIndex((u) => (" " + u.setTags + " ").indexOf(" " + r.lead + " ") >= 0) : -1;
    return (f > 0 && i.unshift(i.splice(f, 1)[0]), i);
  } else {
    const s = new Map(
      t.map((a) => [a, n.reduce((r, i) => r + Eo(evoPrev(a), i, !0), 0) + Math.random() * 4]),
    );
    o = t.slice().sort((a, r) => s.get(r) - s.get(a));
  }
  return o.slice(0, Ke).sort(() => Math.random() - 0.5);
}
function Ur(e, t, n) {
  if (t.Se !== null) return !0;
  const o = n || g(t.M, [0, 5, 0]),
    s = { name: `${t.name} Lv50`, playSoundOnSpawn: !1 };
  let a = null;
  return (
    t.sp.mt &&
      (a = p(() =>
        ys(t.sp.fe, o[0], o[1], o[2], Object.assign({ variation: t.sp.mt.toLowerCase() }, s)),
      )),
    a == null && (a = p(() => ys(t.sp.fe, o[0], o[1], o[2], s))),
    a == null
      ? !1
      : ((t.Se = a),
        (Ue[a] = e.pid || e.pid2),
        p(() => api.setMobAiState(a, "disabled", {}, { hold: !0 })),
        p(() => api.setMobSetting(a, "baseWalkingSpeed", 0)),
        p(() =>
          api.setMobSetting(
            a,
            "baseRunnin\
gSpeed",
            0,
          ),
        ),
        p(() => api.setMobSetting(a, "knockbackReceivedMultiplier", 0)),
        p(() => api.setMobSetting(a, "hostilityRadius", 0)),
        p(() => api.setMobSetting(a, "attackDamage", 0)),
        ya(t),
        ce(t, o),
        t.evo && evoMk(e, t),
        !0)
  );
}
function Da(e) {
  if ((evoOff(e), e.Se === null)) return;
  const t = e.Se;
  (delete Ue[t], (e.Se = null), p(() => api.despawnMob(t)));
}
const qr = 6e4,
  Tu = 45e3,
  uc = 3e5,
  Bu = 9e5;
function Ia(e) {
  return e === 0 ? -8 : 1;
}
function Ra(e) {
  return -10 + e * 4;
}
function Du(e, t) {
  return [V.x + Ia(e) + 2.5, V.y, V.z + Ra(t) + 0.5];
}
function Iu(e, t, n) {
  return t === 1
    ? "Red Concrete"
    : Xe(e)
      ? "Blue Concrete"
      : e.orders[0].indexOf(n) >= 0
        ? "Lime Concrete"
        : e.hovers[0] === n
          ? "Light Blue Concrete"
          : "Blue Concrete";
}
function Wr(e) {
  ((e.Qt = e.Qt || {}), (e.cardTiles = e.cardTiles || []));
  for (let t = 0; t < 2; t++)
    for (let n = 0; n < e.J[t].length; n++) {
      const o = Iu(e, t, n),
        s = t + ":" + n;
      if (e.Qt[s] !== o) {
        e.Qt[s] = o;
        for (let a = 0; a < 8; a++)
          for (let r = -1; r <= 1; r++)
            e.cardTiles.push(cs(e, V.x + Ia(t) + a, V.z + Ra(n) + r, o));
      }
    }
}
function Ru(e) {
  e.cn = e.cn || [];
  for (let t = 0; t < 2; t++)
    e.J[t].forEach((n, o) => {
      n.G.forEach((s, a) =>
        e.cn.push(
          Qt(
            e,
            Y[s].item,
            [V.x + Ia(t) + 5.5 + a * 1.2, V.y + 0.45, V.z + Ra(o) + 0.5],
            0.7,
            qr + 3e4,
          ),
        ),
      );
    });
}
function zu(e) {
  (Zn(e, e.pipProps || (e.pipProps = [])),
    !Xe(e) &&
      e.orders[0].forEach((t, n) => {
        for (let o = 0; o <= n; o++)
          e.pipProps.push(
            Qt(
              e,
              "Gold Coin",
              [V.x + Ia(0) + 0.5, V.y + 0.35, V.z + Ra(t) - 0.6 + o * 0.6],
              0.5,
              qr + 3e4,
            ),
          );
      }));
}
function Lu(e) {
  (Zn(e, e.cn || []),
    Zn(e, e.pipProps || []),
    fr(e, e.cardTiles || []),
    (e.Qt = {}),
    mt(e, (t) => p(() => z(t, "middleTextTop", ""))));
}
function Kr(e) {
  const t = Math.max(0, Math.ceil((e.previewEnd - api.now()) / 1e3)),
    n = e.tower ? "バトルタワー" : e.draft ? "ドラフトバトル" : e.mode === "npc" ? "CPUバトル" : ro[e.mode] || "バトル";
  mt(e, (o, s) =>
    p(() =>
      z(o, "middleTextTop", [
        { str: `${n}　${e.A ? "ダブル" : "シングル"}バトル    `, style: { color: "#e2e8f0", fontWeight: "bold" } },
        Nt(
          "fa\
-solid fa-stopwatch",
          "#facc15",
        ),
        {
          str: ` 0${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}    `,
          style: { color: t <= 10 ? "#f87171" : "#facc15", fontWeight: "bold" },
        },
        {
          str: e.ready[s]
            ? "あいてを まっています"
            : `たいせん じゅんびちゅう  ${e.orders[s].length}/${selN(e)}`,
          style: { color: "#cbd5e1" },
        },
      ]),
    ),
  );
}
function hc(e) {
  return e === 0 ? -3 : Math.round(Math.log(e) / Math.LN2);
}
function Eo(e, t, n) {
  let o = e.G;
  if (!n) {
    const r = e.moves
      .map((i) => F[i.id])
      .filter((i) => i.g !== "status" && Y[i.type])
      .map((i) => i.type);
    r.length && (o = r);
  }
  let s = -3,
    a = -3;
  for (const r of o) s = Math.max(s, hc(He(r, t.G)));
  for (const r of t.G) a = Math.max(a, hc(He(r, e.G)));
  return Math.max(-2, Math.min(2, s - a));
}
const pc = {
  2: { t: "◎", c: "#3e8", jp: "ゆうり" },
  1: { t: "○", c: "#9d6", jp: "ややゆうり" },
  0: { t: "－", c: "#999", jp: "ごかく" },
  "-1": { t: "△", c: "#f96", jp: "ややふり" },
  "-2": { t: "×", c: "#f55", jp: "ふり" },
};
function dc(e, t) {
  return pc[String(Eo(e, t))];
}
function mc(e, t, n) {
  const o = e.J[t][n];
  if (Xe(e)) return `${n + 1} ${o.name}（${At(o)}）`;
  if (t === 1) {
    const a = e.J[0][e.hovers[0]];
    return `${a && e.hovers[0] >= 0 ? dc(a, o).t + " " : ""}${n + 1} ${o.name}（${At(o)}）`;
  }
  const s = e.orders[0].indexOf(n);
  return `${s >= 0 ? "[" + (s + 1) + "] " : ""}${o.name}（${At(o)}）`;
}
function _u(e) {
  ((e.oe = "preview"),
    (e.orders = [[], []]),
    (e.hovers = [0, 0]),
    (e.ready = [!1, !1]),
    (e.Jt = api.now()),
    (e.previewEnd = api.now() + qr));
  for (let t = 0; t < 2; t++)
    for (let n = 0; n < e.J[t].length; n++) {
      const o = e.J[t][n];
      ((o.M = Du(t, n)), (o.X = o.M.slice()));
      const s = g(o.M, [0, 0, 6]);
      o.ne = { M: s, sp: o.sp, X: s };
    }
  (Kr(e),
    fs(e, [V.x + 0.5, V.y + 21, V.z + 13], [V.x + 0.5, V.y, V.z + 0.5], 0, !0),
    mt(e, (t) => {
      (gc(e), p(() => A0(t, 0)), Yr(e, 0));
    }),
    fn(e));
}
function gc(e) {
  (e.oe === "preview" &&
    !e.ready[$] &&
    Lr(
      e,
      "previ\
ew",
    ),
    yc(e));
}
function yc(e) {
  for (let t = 0; t < 2; t++)
    for (let n = 0; n < e.J[t].length; n++) {
      const o = e.J[t][n];
      if (o.Se === null) continue;
      const nm = R(e.pid, mc(e, t, n));
      o.nmSet !== nm + "|" + o.Se && ((o.nmSet = nm + "|" + o.Se), p(() => api.setMobSetting(o.Se, "name", nm)));
    }
}
function Yr(e, t) {
  if (t >= 0 && t < e.J[$].length) {
    e.hovers[$] !== t && ((e.hovers[$] = t), e.pvp || yc(e), (e.pe = !0));
    const n = e.J[$][t],
      o = n.Ie,
      s = [],
      a = [];
    for (const r of e.J[1 - $]) {
      const i = Eo(n, r);
      i > 0 ? s.push(r.name) : i < 0 && a.push(r.name);
    }
    ft(e, [
      { str: `${n.name}（${At(n)}）  `, style: { color: "#fc1" } },
      {
        str: `H${o.hp} A${o.atk} B${o.def} C${o.spa} D${o.spd} S${o.spe}  とくせい ${_e[n.ability].name}
わざ：${n.moves.map((r) => F[r.id].name).join("・")}
`,
        style: { color: "#fff" },
      },
      {
        str: `ゆうり：${s.join("・") || "なし"}
`,
        style: { color: "#3e8" },
      },
      { str: `ふり：${a.join("・") || "なし"}`, style: { color: "#f77" } },
    ]);
  } else
    t === We &&
      ft(e, [
        { str: "けってい：", style: { color: "#4d8" } },
        {
          str:
            e.orders[$].length === selN(e)
              ? `この ${selN(e)}たいで バトルを はじめる`
              : `あと ${selN(e) - e.orders[$].length}たい えらんでね（えらばないと パーティの うえから はいります）`,
          style: { color: "#fff" },
        },
      ]);
}
function wc(e, t) {
  if (e.ready[$]) {
    ft(e, [{ str: "けってい ずみです。あいてを まっています", style: { color: "#fc1" } }]);
    return;
  }
  const n = e.orders[$];
  if (t >= 0 && t < e.J[$].length) {
    const o = n.indexOf(t);
    if (o >= 0) n.splice(o, 1);
    else if (n.length < selN(e)) n.push(t);
    else {
      p(() => api.playSound(Ve(e), S.cursor, 0.5, 0.6));
      return;
    }
    p(() => api.playSound(Ve(e), S.ui, 0.7, 1.2 + n.length * 0.2));
    const s = e.J[$][t];
    s.Se !== null &&
      !Xe(e) &&
      (b(I(s), 0.5, l.we, l.ye, 25, 0.25, 0.6, 3), (e.Ut = { m: s, t: 0 }));
  } else if (t === We) {
    // 3たい(てもちが 3たい みまんなら ぜんいん)えらぶまで「けってい」できない
    const need = Math.min(selN(e), e.J[$].length);
    if (n.length < need) {
      (p(() => api.playSound(Ve(e), S.cursor, 0.5, 0.6)),
        ft(e, [
          {
            str: `${need}たい すべて えらんでから けっていしてね（あと ${need - n.length}たい）`,
            style: { color: "#f87171" },
          },
        ]));
      return;
    }
    if (!e.pvp && !(e.bot && api.now() < (e.botReadyAt || 0))) {
      Ds(e);
      return;
    }
    for (let o = 0; o < e.J[$].length && n.length < selN(e); o++) n.indexOf(o) < 0 && n.push(o);
    if (
      ((e.ready[$] = !0), p(() => api.playSound(Ve(e), S.up, 0.7, 1.2)), e.ready[0] && e.ready[1])
    ) {
      Ds(e);
      return;
    }
    ft(e, [{ str: "けってい！ あいての せんしゅつを まっています...", style: { color: "#fc1" } }]);
  }
  (Kr(e), gc(e), e.ready[$] || Yr(e, t), (e.pe = !0));
}
function Ds(e) {
  e.tut && p(() => Zo(e.pid, "picked"));
  for (const o of Ye(e)) {
    const s = e.orders[o];
    for (let a = 0; a < e.J[o].length && s.length < selN(e); a++) s.indexOf(a) < 0 && s.push(a);
  }
  const t = rr(e),
    n = e.pvp ? null : evoPick(e, e.A ? dPick(e) : Ou(e));
  ((e.J[0] = e.orders[0].slice(0, selN(e)).map((o) => e.J[0][o])),
    (e.J[1] = n || e.orders[1].slice(0, selN(e)).map((o) => e.J[1][o])));
  for (const o of t) (Da(o), (o.ne = null));
  (Lu(e), mt(e, (o) => p(() => Ms(o))), A(e, S.up, 0.8, 1.2), Nu(e));
}
function Eu(e) {
  if (Xe(e)) return;
  const t = e.J[0][e.hovers[0]];
  if (!t || oe % 4) return; // 相性リングの更新は 4tick に1回(見た目はほぼ同じで、粒子の数が半分になる)
  const n = (oe / 4) % e.J[1].length,
    o = e.J[1][n];
  if (!o || o.Se === null) return;
  const s = dc(t, o),
    a = [
      parseInt(s.c[1] + s.c[1], 16),
      parseInt(s.c[2] + s.c[2], 16),
      parseInt(s.c[3] + s.c[3], 16),
      1,
    ];
  (Ze(o.M, 1.1, a, 8), n === 0 && Ze(t.M, 1.1, l.we, 8));
}
function za(e) {
  const t = Math.max(0, Math.ceil(e / 1e3));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function kc(e, t) {
  const n = e.clk[t];
  ((n.start = api.now()),
    (n.Gt = n.start + Math.max(1500, Math.min(Tu, n.Ht))),
    (n.on = !0),
    n.Ht <= 0 &&
      p(() =>
        ee(ve(e, t), "もちじかんが ありません！ じどうで えらびます。", { color: "#f87171" }),
      ),
    Vr(e));
}
function Fo(e, t) {
  const n = e.clk[t];
  n.on && ((n.on = !1), (n.Ht = Math.max(0, n.Ht - (api.now() - n.start))), Vr(e));
}
function Vr(e) {
  const t = api.now();
  mt(e, (n, o) => {
    const s = e.clk[o],
      a = [];
    if (s.on) {
      const i = s.Gt - t;
      a.push({
        str: `ターン ${za(i)}   `,
        style: { color: i <= 1e4 ? "#f87171" : "#facc15", fontWeight: "bold" },
      });
    } else
      Xe(e) &&
        (e.oe === "select" || e.oe === "replace") &&
        a.push({ str: "あいてを まっています   ", style: { color: "#a7f3d0" } });
    const r = s.on ? s.Ht - (t - s.start) : s.Ht;
    if (
      (a.push({ str: `もちじかん ${za(r)}   `, style: { color: r <= 3e4 ? "#f87171" : "#fff" } }),
      e.Rt)
    ) {
      const i = e.Rt - t;
      a.push({ str: `しあい ${za(i)}`, style: { color: i <= 6e4 ? "#f87171" : "#cbd5e1" } });
    }
    p(() => z(n, "middleTextTop", a));
  });
}
function Fu(e, t) {
  (Fo(e, t),
    p(() => ee(ve(e, t), "じかんぎれ！ じどうで えらびました。", { color: "#f87171" })),
    Tt(e, t, () => {
      if (e.A) return e.oe === "select" ? dFu(e) : dFuR(e);
      if (e.oe === "select") {
        const n = Ss(e.Q[$]);
        ((e.sels[$] = n.length ? n[0] : 0), _a(e, n.length ? n[0] : -1));
      } else if (e.oe === "replace") {
        const n = et(e, $).findIndex((o) => !o.he);
        n >= 0 && Ea(e, n);
      }
    }));
}
function bc(e) {
  if (!e.Rt || e.Me || api.now() < e.Rt) return !1;
  const t = [0, 1].map((o) => Xn(e.J[o]).length),
    n = [0, 1].map((o) => e.J[o].reduce((s, a) => s + Math.max(0, a.hp) / a.F, 0) / e.J[o].length);
  return (
    (e.ln =
      `のこり ${t[0]}たい 対 ${t[1]}たい` +
      (t[0] === t[1] ? `、HP ${Math.round(n[0] * 100)}% 対 ${Math.round(n[1] * 100)}%` : "")),
    (e.Fe =
      t[0] !== t[1]
        ? t[0] > t[1]
          ? 0
          : 1
        : Math.abs(n[0] - n[1]) < 5e-4
          ? -1
          : n[0] > n[1]
            ? 0
            : 1),
    (e.Me = !0),
    (e.clk[0].on = !1),
    (e.clk[1].on = !1),
    (e.oe = "anim"),
    Is(e),
    !0
  );
}
function ju(e) {
  const t = api.now();
  if (!e.rn[$] || t - e.rn[$] > 3e3) {
    ((e.rn[$] = t),
      ft(e, [{ str: "もういちど クリックすると こうさんします", style: { color: "#f87171" } }]),
      p(() => api.playSound(Ve(e), S.ui, 0.6, 0.5)));
    return;
  }
  (Fo(e, 0), Fo(e, 1), (e.Zt = $ + 1), (e.Me = !0), (e.Fe = 1 - $), (e.oe = "anim"), Is(e));
}
function Nu(e) {
  if (e.A) return dNu(e);
  const t = e.J[0][0],
    n = e.J[1][0];
  ((e.oe = "intro"),
    (e.Rt = api.now() + Bu),
    br(e, 1, n),
    br(e, 0, t),
    Je(e, () => Xt(e, 0)),
    U(e, wr(n, !1), n, t),
    M(e, Dt(1, `いけっ！ ${n.name}！`, `あいては ${n.name}を くりだした！`)),
    Je(e, () => Jn(e, 600)),
    U(e, wr(t, !0), t, n),
    M(e, Dt(0, `いけっ！ ${t.name}！`, `あいては ${t.name}を くりだした！`), 24));
  const o = nt(t) >= nt(n) ? [t, n] : [n, t];
  for (const s of o) g0(e, s);
  fn(e);
}
function Gu(e) {
  if (
    (e.bot && (e.botDue = api.now() + 2e3 + Math.floor(Math.random() * (e.turn <= 1 ? 9e3 : 6e3))),
    !bc(e))
  ) {
    ((e.oe = "select"),
      (e.pivotSel = [null, null]),
      (e.Jt = api.now()),
      (e.choice = [null, null]),
      Jn(e, 500));
    for (const t of Ye(e)) Tt(e, t, () => (e.A ? dUu(e) : Uu(e)));
    La(e);
  }
}
function Uu(e) {
  const t = e.Q[$];
  if (
    ((e.sels[$] = Math.max(0, Math.min(3, p(() => api.getSelectedInventorySlotI(Ve(e))) || 0))),
    t.Te > 0 && (e.sels[$] = t.Re),
    fu(e),
    t.Nt)
  ) {
    e.choice[$] = { type: "recharge" };
    return;
  }
  if (t.vt) {
    e.choice[$] = { type: "move", ee: t.gn };
    return;
  }
  if (t.moves.every((n) => n.pp <= 0) && Xn(et(e, $)).length === 0) {
    e.choice[$] = { type: "move", ee: -1 };
    return;
  }
  (vs(e, e.sels[$]), kc(e, $));
}
function La(e) {
  if (e.oe === "select") {
    for (const t of Ye(e))
      if (!e.choice[t]) {
        fn(e);
        return;
      }
    if (e.bot && api.now() < (e.botDue || 0)) {
      fn(e);
      return;
    }
    (e.pvp || (e.choice[1] = e.A ? dCpu(e) : Tf(e)), (e.oe = "anim"), fn(e), Sf(e));
  }
}
function Jr(e) {
  Xe(e) &&
    ft(e, [
      {
        str: "えらびました。あいてを まっています...",
        style: {
          color:
            "#a7\
f3d0",
        },
      },
    ]);
}
function _a(e, t, n) {
  if (e.oe !== "select" || e.choice[$]) return;
  const o = e.Q[$];
  !o.moves.some(
    (r, i) =>
      r.pp > 0 && !(o.Te > 0 && i !== o.Re) && !(o.Ee > 0 && F[r.id].g === "status") && !Po(o, i),
  ) &&
    t >= 0 &&
    o.moves[t] &&
    (t = -1);
  const a = (r) => {
    (ft(e, [{ str: r, style: { color: "#f77" } }]), p(() => api.playSound(Ve(e), S.ui, 0.6, 0.5)));
  };
  if (t >= 0) {
    const r = o.moves[t];
    if (!r) return;
    if (o.Te > 0 && t !== o.Re) return a(`アンコールで ${F[o.moves[o.Re].id].name}しか だせない！`);
    if (o.Ee > 0 && F[r.id].g === "status")
      return a(`ちょうはつされて ${F[r.id].name}が だせない！`);
    if (Po(o, t))
      return a(
        F[r.id].ev && !o.evo
          ? `${F[r.id].name}は ${EVK[F[r.id].ev]}しないと だせない！`
          : he(o) === "vest"
          ? "てつのむねあてで へんかわざが だせない！"
          : `${Mo(he(o))}で ${F[vr(o)].name}しか だせない！`,
      );
    if (r.pp <= 0)
      if (o.moves.every((i) => i.pp <= 0)) t = -1;
      else return a("その わざは もう PPが ない！");
  }
  if (e.A) return dMv(e, t, n);
  (p(() => api.playSound(Ve(e), S.ui, 0.7, 1.4)),
    Fo(e, $),
    (e.choice[$] = { type: "move", ee: t, pivotTo: n || null, evo: !!(e.evoReq && e.evoReq[$]) }),
    e.tut && p(() => Zo(e.pid, "acted")),
    e.pivotSel && (e.pivotSel[$] = null),
    Jr(e),
    La(e));
}
function Ea(e, t) {
  const n = et(e, $)[t];
  if (!n) return;
  if (n.he) {
    (ft(e, [{ str: `${n.name}は もう たたかえない！`, style: { color: "#f77" } }]),
      p(() => api.playSound(Ve(e), S.ui, 0.6, 0.5)));
    return;
  }
  if (e.oe === "replace") {
    if (!e.replNeed[$] || e.repl[$]) return;
    if (e.A) return dPutR(e, n);
    (p(() => api.playSound(Ve(e), S.ui, 0.7, 1.4)), Fo(e, $), (e.repl[$] = n), Jr(e), Qr(e));
    return;
  }
  if (e.oe !== "select" || e.choice[$]) return;
  const o = So(e, e.Q[$]);
  if (o) {
    (ft(e, [
      {
        str: `${o.ability === "stalker" ? "ストーカーに みはられていて" : "ワーププルで ひきよせられていて"} こうたい できない！`,
        style: { color: "#c4b5fd" },
      },
    ]),
      p(() => api.playSound(Ve(e), S.ui, 0.6, 0.5)));
    return;
  }
  if (e.A) {
    if (dTaken(e, $, n)) return;
    return dPut(e, { type: "switch", to: n });
  }
  (p(() => api.playSound(Ve(e), S.ui, 0.7, 1.4)),
    Fo(e, $),
    (e.choice[$] = { type: "switch", to: n }),
    e.tut && p(() => Zo(e.pid, "acted")),
    Jr(e),
    La(e));
}
function qu(e, t) {
  if (bc(e)) return;
  ((e.oe = "replace"),
    (e.Jt = api.now()),
    (e.replNeed = t),
    (e.repl = [null, null]),
    t[1] &&
      !e.pvp &&
      (e.bot
        ? ((e.botRepl = e.A ? dReplAll(e, 1, e.dn[1]) : Ar(e)), (e.botReplAt = api.now() + 2500 + Math.floor(Math.random() * 4500)))
        : (e.repl[1] = e.A ? dReplAll(e, 1, e.dn[1]) : Ar(e))));
  let n = !1;
  for (const o of Ye(e))
    t[o] &&
      ((n = !0),
      Tt(e, o, () => {
        (p(() => Ms(Ve(e))),
          ft(e, [
            {
              str: "つぎに だす\
 ブロモンを えらんでください（ボタン か 5・6キー）",
              style: { color: "#fc1" },
            },
          ]),
          kc(e, o));
      }));
  if (n) {
    Xt(e, 500);
    for (const o of Ye(e)) t[o] && Tt(e, o, () => Lr(e, "replace"));
  }
  if (Xe(e))
    for (const o of Ye(e))
      t[o] ||
        Tt(e, o, () =>
          ft(e, [
            { str: "あいてが つぎの ブロモンを えらんでいます...", style: { color: "#a7f3d0" } },
          ]),
        );
  Qr(e);
}
function Qr(e) {
  if (e.oe === "replace") {
    for (const t of [0, 1])
      if (e.replNeed[t] && !e.repl[t]) {
        fn(e);
        return;
      }
    e.oe = "anim";
    if (e.A) dSend(e);
    else for (const t of [0, 1]) e.replNeed[t] && e.repl[t] && ks(e, t, e.repl[t], !0);
    fn(e);
  }
}
function Wu(e) {
  if (e.Me) {
    Is(e);
    return;
  }
  // チュートリアルの さいしょの バトルは あいてを 1たい たおした じてんで クリア
  if (e.tut && Xn(e.J[1]).length < e.J[1].length && Xn(e.J[0]).length > 0) {
    ((e.Me = !0), (e.Fe = 0), Is(e));
    return;
  }
  const t = [0, 1].map((o) => Xn(e.J[o]).length === 0);
  if (t[0] || t[1]) {
    ((e.Me = !0), (e.Fe = t[0] && t[1] ? -1 : t[0] ? 1 : 0), Is(e));
    return;
  }
  if (e.A) return void (dQu(e) || Gu(e));
  const n = [0, 1].map((o) => e.Q[o].he);
  if (n[0] || n[1]) {
    qu(e, n);
    return;
  }
  Gu(e);
}
const Zr = { W: [200, 40], casual: [120, 30], private: [60, 20] };
function Sc(e) {
  if (e.settled) return e.settled;
  const t = { coins: [0, 0], rp: [null, null], rpBefore: [null, null] },
    n = e.Fe;
  if (e.bot) {
    const o = [Math.min(Zr.W[0], Ho(e.Ft).Mt + 30), 20],
      s = W(e.pid),
      a = s.rp || 0,
      r = e.bot.rp;
    ((t.coins[0] =
      n < 0
        ? Math.round((o[0] + o[1]) / 2)
        : n === 0
          ? o[0]
          : e.Zt === 1 || e.left === 1
            ? 0
            : o[1]),
      n >= 0 &&
        ((t.rpBefore = [a, r]),
        n === 0
          ? (t.rp[0] = a + Math.round(25 + Math.max(-10, Math.min(10, (r - a) / 20))))
          : (t.rp[0] = Math.max(0, a - Math.round(18 + Math.max(-8, Math.min(8, (a - r) / 20))))),
        (s.rp = t.rp[0]),
        n === 0 ? (s.win = (s.win || 0) + 1) : (s.lose = (s.lose || 0) + 1)));
  } else if (e.tower) t.coins[0] = n === 0 ? towerCoins(e.tower.floor, e.tower.boss) : 0;
  else if (e.draft) t.coins[0] = n === 0 ? DR_WIN_COIN : DR_LOSE_COIN;
  else if (!e.pvp) t.coins[0] = n === 0 ? Ho(e.Ft).Mt : n < 0 ? 30 : e.Zt ? 0 : 20;
  else {
    const o = Zr[e.mode] || Zr.casual;
    for (const s of [0, 1])
      t.coins[s] =
        n < 0
          ? Math.round((o[0] + o[1]) / 2)
          : n === s
            ? o[0]
            : e.Zt === s + 1 || e.left === s + 1
              ? 0
              : o[1];
    if (e.mode === "rank" && n >= 0) {
      const s = [W(e.pid), W(e.pid2)],
        a = s.map((f) => f.rp || 0),
        r = 1 - n,
        i = Math.round(25 + Math.max(-10, Math.min(10, (a[r] - a[n]) / 20))),
        c = Math.round(18 + Math.max(-8, Math.min(8, (a[r] - a[n]) / 20)));
      ((t.rpBefore = a.slice()), (t.rp[n] = a[n] + i), (t.rp[r] = Math.max(0, a[r] - c - (e.left === r + 1 ? 15 : 0))));
      for (const f of [0, 1])
        ((s[f].rp = t.rp[f]),
          f === n ? (s[f].win = (s[f].win || 0) + 1) : (s[f].lose = (s[f].lose || 0) + 1));
    }
  }
  // もらえるコインは 3ばい(バトルの しゅるいに かかわらず)
  t.coins = t.coins.map((c) => c * 3);
  (p(() => achBattle(e)), p(() => vh(e)), p(() => towerBattle(e)), p(() => draftBattle(e)), p(() => missionBattle(e)));
  for (const o of Ye(e)) {
    const s = ve(e, o),
      a = W(s);
    ((a.coins += t.coins[o]), ze(s));
  }
  return ((e.settled = t), t);
}
function Is(e) {
  (e.tut && p(() => Zo(e.pid, "battleEnd")),
    (e.oe = "end"),
    (e.clk[0].on = !1),
    (e.clk[1].on = !1));
  const t = e.A ? act(e).find((m) => m.q === e.Fe && m.hp > 0) : e.Q[e.Fe],
    n = Sc(e);
  (Je(e, () => Xt(e, 700)),
    e.ln && M(e, `しあい じかん ぎれ！ ${e.ln} で はんてい`, 50),
    e.left && M(e, `${ls[e.left - 1]}の プレイヤーが いなくなった！ ふせんしょう`, 40),
    t && t.hp > 0 && U(e, of(t), t, t.ne));
  const o = e.Fe >= 0 ? Yn(e, e.Fe) : "",
    s = (r) =>
      r < 0
        ? e.Fe < 0
          ? "DRAW（ひきわけ）"
          : `${o}の かち！`
        : e.Fe < 0
          ? "DRAW（ひきわけ）"
          : e.Fe === r
            ? `YOU WI\
N!  ${o}の かち！`
            : `YOU LOSE...  ${o}の かち`;
  Sr(e, s, (r) => (r >= 0 && e.Fe === r ? "#facc15" : "#94a3b8"), 60);
  const a = (r) =>
    e.Fe < 0
      ? "ひきわけ！"
      : e.Fe === r
        ? `${o}の かち！ ${Yn(e, 1 - r)}に かった！`
        : e.Zt === r + 1
          ? `こうさんした...  ${o}の かち`
          : e.ln
            ? `はんていで まけてしまった...  ${o}の かち`
            : `てもちの ブロモンが ぜんぶ たおれてしまった...  ${o}の かち`;
  (xn(e, {
    ue: 50,
    start: () => {
      mt(e, (r, i) => {
        (p(() => z(r, "middleTextLower", [{ str: a(i), style: { color: "#fff" } }])),
          p(() => ee(r, a(i), { color: "#cbd5e1" })));
      });
      for (const r of Bt(e))
        p(() => z(r, "middleTextLower", [{ str: s(-1), style: { color: "#fff" } }]));
    },
  }),
    e.Fe >= 0 &&
      Je(e, () => {
        for (const r of Bt(e))
          p(() => ee(r, `${Yn(e, 0)} vs ${Yn(e, 1)}：${o}の かち！`, { color: "#facc15" }));
      }),
    Je(e, () => {
      Xe(e) ||
        (e.combo && dPlanMsg(e, e.pid),
        e.plan &&
          ee(e.pid, `あいての ほうしん：${e.plan.name}（${e.plan.a}）`, { color: "#facc15" }),
        ee(
          e.pid,
          "あいての かた：" + e.J[1].map((r) => `${r.name}＝${r.setName || "?"}`).join("、"),
          { color: "#f99" },
        ));
    }),
    Je(e, () => {
      (A(e, S.coin, 1, 1),
        mt(e, (r, i) => {
          const c = W(r);
          Gt(r);
          const f = [
            { icon: "fa-solid fa-coins", style: { color: "#fc1" } },
            { str: ` コイン +${n.coins[i]}（いま ${c.coins}）`, style: { color: "#fc1" } },
          ];
          if (n.rp[i] !== null) {
            const u = n.rp[i] - n.rpBefore[i];
            (f.push({
              str: `   ${_t(n.rp[i])}  RP ${n.rp[i]}（${u >= 0 ? "+" : ""}${u}）`,
              style: { color: u >= 0 ? "#a7f3d0" : "#fca5a5" },
            }),
              Bn(n.rp[i]) !== Bn(n.rpBefore[i]) &&
                p(() =>
                  ee(
                    r,
                    u > 0
                      ? `ランクアップ！ ${_t(n.rp[i])}に なった！`
                      : `ランクが ${_t(n.rp[i])}に さがった...`,
                    { color: u > 0 ? "#facc15" : "#fca5a5" },
                  ),
                ));
          }
          p(() => t1(r, f, 3e3));
        }));
    }),
    yf(e, 20),
    Je(e, () => Xr(e, !0)));
}
function vc(e, t, n) {
  !e ||
    !t ||
    (wa(e, !0),
    p(() =>
      z(
        e,
        "can\
SeeNametagsThroughWalls",
        !0,
      ),
    ),
    p(() => z(e, "gameCamera", { mode: "default" })),
    p(() => z(e, "forcedCameraDirection", null)),
    p(() => z(e, "cameraTint", null)),
    ra(e, null),
    p(() => z(e, "middleTextTop", "")),
    p(() =>
      z(
        e,
        "walkingSpeed",
        typeof t.walkingSpeed == "number" && t.walkingSpeed > 0 ? t.walkingSpeed : 4,
      ),
    ),
    p(() =>
      z(
        e,
        "runningSpeed",
        typeof t.runningSpeed == "number" && t.runningSpeed > 0 ? t.runningSpeed : 7,
      ),
    ),
    p(() =>
      z(e, "jumpAmount", typeof t.jumpAmount == "number" && t.jumpAmount > 0 ? t.jumpAmount : 8),
    ),
    p(() => z(e, "canChange", t.canChange !== !1)),
    p(() => z(e, "invincible", t.invincible === !0)),
    p(() => z(e, "RightInfoText", "")),
    p(() => z(e, "middleTextLower", "")),
    n && (p(() => Ms(e)), p(() => api.setPosition(e, t.X[0], t.X[1], t.X[2]))),
    Rn(e, "base"),
    n && ui(e));
}
function Xr(e, t) {
  const n = e && typeof e == "object" ? e : ie[e];
  if (n) {
    kn(n);
    for (const o of [0, 1]) {
      const s = ve(n, o);
      s && ie[s] === n && delete ie[s];
    }
    for (const o of n.J) for (const s of o) Da(s);
    eu(n);
    for (const o of n.He) for (const s of o.Ge) p(() => api.deleteItemDrop(s));
    for (const o of n.Ge.slice()) Pt(n, o);
    for (const o of n.shots) p(() => api.deleteThrowable(o));
    (p(() => fxPurgeBattle(n)),
      (n.shots = []), (n.Dt = []), Il(n), vc(n.pid, n.saved, t), vc(n.pid2, n.saved2, t));
    for (const o of Bt(n).slice()) io(o);
    (p(() => towerAfter(n)), p(() => draftAfter(n)), n.arena && n.arena.b === n && (n.arena.b = null));
  }
}
const Ce = { x0: -9, x1: 9, z0: -13, z1: 15, yLow: -2, yHigh: 7 };
function Ku(e, t, n) {
  const o = e === Ce.x0 || e === Ce.x1 || n === Ce.z0 || n === Ce.z1;
  if (t === -2) return "Stone Bricks";
  if (t === -1) {
    if (o) return "Stone Bricks";
    if (n === 0 && Math.abs(e) <= 7) return "White Concrete";
    const a = Math.sqrt(e * e + n * n);
    if (Math.abs(a - 2.6) < 0.45) return "White Concrete";
    for (const r of [5, -5]) {
      const i = Math.sqrt(e * e + (n - r) * (n - r));
      if (Math.abs(i - 1.8) < 0.4) return "White Concrete";
    }
    return (Math.abs(e) === 7 && Math.abs(n) <= 10) || (Math.abs(n) === 10 && Math.abs(e) <= 7)
      ? "White Concrete"
      : "Grass Block";
  }
  if (t === 0 && o) return "Stone Bricks";
  if (Math.abs(e) === 8 && (n === Ce.z0 + 1 || n === Ce.z1 - 1) && t >= 0 && t <= 3)
    return "Maple Log";
  if (
    Math.abs(e) >= 7 &&
    (Math.abs(n - (Ce.z0 + 1)) <= 1 || Math.abs(n - (Ce.z1 - 1)) <= 1) &&
    t >= 3 &&
    t <= 4
  ) {
    const a = n < 0 ? Ce.z0 + 1 : Ce.z1 - 1;
    if (!(Math.abs(e) === 8 && n === a && t === 3)) return "Maple Leaves";
  }
  return "Air";
}
const we = { x0: 11, x1: 15, z0: -10, z1: 11, y0: 1, y1: 3 };
function Yu(e, t, n) {
  return t === we.y0
    ? e === we.x0 || e === we.x1 || n === we.z0 || n === we.z1
      ? "Stone Bricks"
      : "Smooth Stone"
    : t === we.y0 + 1 && (e === we.x0 || n === we.z0 || n === we.z1)
      ? "Glass"
      : "Air";
}
function Vu(e) {
  return [e.x + 13.5, e.y + we.y0 + 1, e.z + 0.5];
}
function Ju(e, t) {
  const n = Ce.x1 - Ce.x0 + 1,
    o = Ce.z1 - Ce.z0 + 1,
    s = Ce.yHigh - Ce.yLow + 1,
    a = we.x1 - we.x0 + 1,
    r = we.z1 - we.z0 + 1,
    i = we.y1 - we.y0 + 1,
    c = n * o * s,
    f = c + a * r * i;
  if (e.built) return !0;
  e.ee < 0 && (e.ee = 0);
  let u = 0;
  for (; e.ee < f && u < t;) {
    const h = e.ee;
    let m, y, d, w;
    if (h < c) {
      y = Ce.yLow + Math.floor(h / (n * o));
      const P = h % (n * o);
      ((d = Ce.z0 + Math.floor(P / n)), (m = Ce.x0 + (P % n)), (w = Ku(m, y, d)));
    } else {
      const P = h - c;
      y = we.y0 + Math.floor(P / (a * r));
      const _ = P % (a * r);
      ((d = we.z0 + Math.floor(_ / a)), (m = we.x0 + (_ % a)), (w = Yu(m, y, d)));
    }
    const x = e.x + m,
      C = e.y + y,
      v = e.z + d;
    const cur = api.getBlock(x, C, v);
    if (cur === "Unloaded") return !1;
    (cur !== w && as(x, C, v, w), e.ee++, u++);
  }
  return e.ee >= f ? ((e.built = !0), !0) : !1;
}
const jo = 1500,
  Qe = {
    hp: { name: "HP", icon: "fa-solid fa-heart", color: "#f87171" },
    atk: { name: "こうげき", icon: "fa-solid fa-hand-fist", color: "#fb923c" },
    def: { name: "ぼうぎょ", icon: "fa-solid fa-shield", color: "#facc15" },
    spa: { name: "とくこう", icon: "fa-solid fa-bolt", color: "#60a5fa" },
    spd: { name: "とくぼう", icon: "fa-solid fa-shield-halved", color: "#4ade80" },
    spe: {
      name: "す\
ばやさ",
      icon: "fa-solid fa-person-running",
      color: "#f472b6",
    },
  },
  Dn = {
    normal: "fa-solid fa-circle",
    fire: "fa-solid fa-fire",
    ice: "fa-solid fa-snowflake",
    grass: "fa-solid fa-clover",
    rock: "fa-solid fa-cube",
    steel: "fa-solid fa-shield-halved",
    dark: "fa-solid fa-moon",
    ghost: "fa-solid fa-skull",
    none: "fa-solid fa-circle",
  },
  Ft = {};
function Qu() {
  const e = {};
  for (const n of Object.keys(j)) e[n] = os(n);
  const t = Mi();
  return {
    coins: 300,
    owned: e,
    have: t,
    party: t.slice(),
    items: Kc(),
    lc: 0,
    _new: !0,
  };
}
function Zu(e, t) {
  const n = j[e],
    o = os(e);
  if (!t || typeof t != "object") return o;
  const s = {
    sp: {},
    nature: Sn[t.nature] !== void 0 ? t.nature : o.nature,
    ability: n.se.indexOf(t.ability) >= 0 ? t.ability : o.ability,
    moves: [],
  };
  let a = 0;
  for (const i of it) {
    let c = Math.max(0, Math.min(yo, Math.floor(Number(t.sp && t.sp[i]) || 0)));
    (a + c > go && (c = go - a), (s.sp[i] = c), (a += c));
  }
  const r = Array.isArray(t.moves) ? t.moves : [];
  for (const i of r)
    n.ae.indexOf(i) >= 0 && s.moves.indexOf(i) < 0 && s.moves.length < 4 && s.moves.push(i);
  for (const i of o.moves) s.moves.length < 4 && s.moves.indexOf(i) < 0 && s.moves.push(i);
  return (typeof t.item == "string" && ne[t.item] && (s.item = t.item), s);
}
function W(e) {
  if (Ft[e]) return Ft[e];
  let t = null;
  const n = p(() => api.getPlayerDbValue(e, "bromon_profile"));
  n && (t = p(() => JSON.parse(n)));
  let o = 0;
  if (t && t.v === 2 && t.n > 0) {
    ((o = Math.min(20, t.n | 0)), (!t.o || typeof t.o != "object") && (t.o = {}));
    for (let s = 1; s <= o; s++) {
      const a = p(() => JSON.parse(api.getPlayerDbValue(e, "bromon_profile_" + s)));
      a && typeof a == "object" && Object.assign(t.o, a);
    }
  }
  (t && t.v === 2 && (t = e1(t)),
    (!t || typeof t != "object") && (t = Qu()),
    typeof t.coins != "number" && (t.coins = 300),
    (!t.owned || typeof t.owned != "object") && (t.owned = {}));
  for (const s of Object.keys(j)) t.owned[s] = Zu(s, t.owned[s]);
  for (const s of Object.keys(t.owned)) j[s] || delete t.owned[s];
  (!t.items || typeof t.items != "object") && (t.items = Kc());
  for (const s of Object.keys(t.items)) (!ne[s] || !(t.items[s] > 0)) && delete t.items[s];
  for (const s of Object.keys(t.owned)) {
    const a = t.owned[s].item;
    a && (!ne[a] || ki(t, a) < 0) && delete t.owned[s].item;
  }
  (Array.isArray(t.have) || (t.have = Object.keys(j)),
    (t.have = t.have.filter((s, a) => j[s] && t.have.indexOf(s) === a)),
    t.have.length || (t.have = Mi()),
    Array.isArray(t.use) || (t.use = []),
    t.tut === void 0 && (t.tut = t._new ? 0 : 1));
  for (const s of Object.keys(t.owned)) !mn(t, s) && t.owned[s].item && delete t.owned[s].item;
  return (
    Array.isArray(t.party) || (t.party = []),
    (t.party = t.party
      .filter((s, a) => t.owned[s] && mn(t, s) && t.party.indexOf(s) === a)
      .slice(0, We)),
    initFeatureData(t),
    (t._parts = o),
    (Ft[e] = t),
    t
  );
}
function Xu(e) {
  const t = {};
  for (const o of Object.keys(e.owned)) {
    const s = e.owned[o],
      a = os(o),
      r = it.map((c) => s.sp[c] || 0).join(",");
    (!(
      s.nature === a.nature &&
      s.ability === a.ability &&
      r === it.map((c) => a.sp[c] || 0).join(",") &&
      s.moves.join() === a.moves.join()
    ) ||
      s.item) &&
      (t[o] = s.item
        ? [rt.indexOf(s.nature), s.ability, r, s.moves, s.item]
        : [rt.indexOf(s.nature), s.ability, r, s.moves]);
  }
  syncPreset(e);
  const n = {
    v: 2,
    c: e.coins,
    p: e.party,
    o: t,
    i: Object.keys(e.items || {})
      .map((o) => o + ":" + e.items[o])
      .join(","),
  };
  return (
    e.pt && (n.r = e.pt),
    e.lang === "ja" && (n.l = "ja"),
    (e.rp || e.win || e.lose) && (n.k = [e.rp || 0, e.win || 0, e.lose || 0]),
    Array.isArray(e.presets) &&
      ((n.pp = e.presets.map((s) => s.join(",")).join("|")), e.pi && (n.pi = e.pi)),
    e.ach && e.ach.length && (n.ac = e.ach.join(",")),
    e.achEq && (n.ae = e.achEq),
    e.sk && e.sk.some((s) => s) && (n.sk = e.sk),
    e.lc && (n.lc = 1),
    e.dm && (n.dm = msSer(e.dm)),
    e.tw && (e.tw.best || e.tw.run || e.tw.boss) && (n.tw = [e.tw.best, e.tw.run, e.tw.boss || 0]),
    e.tw2 && (e.tw2.best || e.tw2.run) && (n.t2 = [e.tw2.best, e.tw2.run, e.tw2.boss || 0]),
    e.dw && e.dw.some((s) => s) && (n.dw = e.dw),
    e.dv && e.dv.some((s) => s) && (n.dv = e.dv),
    (n.t = e.tut ? 1 : 0),
    e.tutStep && (n.ts = e.tutStep),
    Array.isArray(e.have) && (n.h = e.have.join(",")),
    e.use && e.use.length && ((n.u = e.use.join(",")), (n.us = tr)),
    n
  );
}
function e1(e) {
  const t = {};
  for (const r of Object.keys(j)) {
    const i = e.o && e.o[r];
    if (!Array.isArray(i)) {
      t[r] = os(r);
      continue;
    }
    const c = {},
      f = String(i[2] || "").split(",");
    (it.forEach((u, h) => {
      c[u] = Number(f[h]) || 0;
    }),
      (t[r] = { nature: rt[i[0]], ability: i[1], sp: c, moves: Array.isArray(i[3]) ? i[3] : [] }),
      i[4] && (t[r].item = i[4]));
  }
  const n = Array.isArray(e.k) ? e.k : [0, 0, 0];
  let o;
  if (typeof e.i == "string") {
    o = {};
    for (const r of e.i.split(",")) {
      const [i, c] = r.split(":");
      i && Number(c) > 0 && (o[i] = Number(c));
    }
  }
  const s = typeof e.h == "string" ? e.h.split(",").filter(Boolean) : void 0,
    a = typeof e.u == "string" && e.us === tr ? e.u.split(",").filter(Boolean).slice(0, 6) : [];
  return {
    tut: e.t === void 0 ? 1 : e.t,
    tutStep: typeof e.ts == "string" && Di[e.ts] ? e.ts : null,
    have: s,
    use: a,
    items: o,
    coins: e.c,
    owned: t,
    party: e.p,
    pt: qe[e.r] ? e.r : void 0,
    rp: Number(n[0]) || 0,
    win: Number(n[1]) || 0,
    lose: Number(n[2]) || 0,
    lang: e.l === "ja" ? "ja" : "en",
    lc: e.lc ? 1 : e.t === 0 ? 0 : 1,
    pp: typeof e.pp == "string" ? e.pp.split("|").map((s) => s.split(",").filter(Boolean)) : void 0,
    pi: Number(e.pi) || 0,
    ach: typeof e.ac == "string" ? e.ac.split(",").filter(Boolean) : [],
    achEq: typeof e.ae == "string" && e.ae ? e.ae : null,
    sk: Array.isArray(e.sk) ? e.sk.map((s) => Number(s) || 0) : [0, 0, 0, 0, 0],
    dm: msParse(e.dm),
    dv: Array.isArray(e.dv) ? e.dv.map((s) => Number(s) || 0) : void 0,
    tw: Array.isArray(e.tw) ? { best: Number(e.tw[0]) || 0, run: Number(e.tw[1]) || 0, boss: Number(e.tw[2]) || 0 } : void 0,
    tw2: Array.isArray(e.t2) ? { best: Number(e.t2[0]) || 0, run: Number(e.t2[1]) || 0, boss: Number(e.t2[2]) || 0 } : void 0,
    dw: Array.isArray(e.dw) ? e.dw.map((s) => Number(s) || 0) : void 0,
  };
}
