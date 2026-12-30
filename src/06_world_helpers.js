// 06_world_helpers.js — パーティクル/サウンド/Mob・アイテムドロップ等のワールド操作ヘルパー
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function q(e, t, n, o) {
  b(e, 0.05, t, void 0, 4, (n || 0.18) * 1.3, o || 0.35, 0.05);
}
function pt(e, t, n, o, s) {
  b(e, [0.05, t / 2, 0.05], n, void 0, Math.max(4, Math.round(t * 8)), o || 0.2, s || 0.3, 0.02);
}
function Ze(e, t, n, o) {
  for (let s = 0; s < (o || 8); s++) {
    const a = (s / (o || 8)) * Math.PI * 2;
    b(
      [e[0] + Math.cos(a) * t, e[1] + 0.08, e[2] + Math.sin(a) * t],
      0.05,
      n,
      void 0,
      3,
      0.25,
      0.4,
      0.05,
    );
  }
}
function Ot(e, t) {
  b(
    [e[0], e[1] + 0.1, e[2]],
    [0.5, 0.05, 0.5],
    t || l.Oe,
    l.$t,
    24,
    0.3,
    0.7,
    2.2,
    [0, -2, 0],
    [-1, 0.1, -1],
    [1, 0.5, 1],
  );
}
function cr(e, t, n, o) {
  (b(e, 0.15, t || l.O, n || l.et, o || 30, 0.28, 0.45, 5),
    b(e, 0.05, l.O, void 0, 6, 0.9, 0.18, 0.2));
}
const Ni = { sword: 1.6, seed: 1.3, block: 0.7 };
// 演出用アイテム実体。寿命を指定しない(=技演出)ものは強制寿命 FX_TTL で必ず消える
const badItem = {};
function Qt(e, t, n, o, s) {
  badItem[t] && (t = "Gold Coin");
  const c = !s || s <= FX_TTL;
  let a = null;
  const mk = (t) =>
    p(() =>
      api.createItemDrop(n[0], n[1], n[2], t, 1, !1, {}, c ? Math.min(s || FX_TTL, FX_TTL) : Math.min(s, 3e6), null, {
        doPhysics: !1,
        size: o || 1,
      }),
    );
  // 名前が無効なアイテムは null になる: 何度か失敗したら以後は Gold Coin で代用し、今回も代用でやり直す
  if (((a = mk(t)), a == null && t !== "Gold Coin")) {
    badItem["#" + t] = (badItem["#" + t] || 0) + 1;
    badItem["#" + t] >= 3 && (badItem[t] = 1);
    a = mk("Gold Coin");
  }
  if (a == null) return null;
  c && fxReg.set(a, { k: "d", b: e, until: (p(() => api.now()) || 0) + Math.min(s || FX_TTL, FX_TTL) });
  for (const r of Ye(e)) {
    const i = ve(e, r);
    p(() => api.setCantPickUpItem(i, a));
  }
  for (const r of Bt(e)) p(() => api.setCantPickUpItem(r, a));
  return (e.Ge.push(a), a);
}
function De(e, t) {
  e != null && p(() => api.setPosition(e, t[0], t[1], t[2]));
}
function Pt(e, t) {
  if (t != null) {
    if (e.shots && e.shots.indexOf(t) >= 0) {
      (p(() => api.deleteThrowable(t)), (e.shots = e.shots.filter((n) => n !== t)), fxReg.delete(t));
      return;
    }
    (p(() => api.deleteItemDrop(t)), (e.Ge = e.Ge.filter((n) => n !== t)));
  }
  t != null && fxReg.delete(t);
}
let lr = 0;
function as(e, t, n, o) {
  lr++;
  try {
    p(() => api.setBlock(e, t, n, o));
  } finally {
    lr--;
  }
}
function Bl(e, t, n) {
  return ts.some(
    (o) =>
      e >= o.x + Ce.x0 - 3 &&
      e <= o.x + we.x1 + 3 &&
      n >= o.z + Ce.z0 - 3 &&
      n <= o.z + Ce.z1 + 3 &&
      t >= o.y + Ce.yLow - 3 &&
      t <= o.y + Ce.yHigh + 15,
  );
}
let Gi = -1e9;
function Ui(e, t, n, o) {
  return !lr && o === "Air" && api.now() - Gi < 4e3 && Bl(e, t, n);
}
((onWorldChangeBlock = (e, t, n, o, s) => {
  if (Ui(e, t, n, s)) return "preventChange";
}),
  (onPlayerChangeBlock = (e, t, n, o, s, a) => {
    if (Ui(t, n, o, a)) return "preventChange";
  }));
const rs = ["Fireball", "Iceball", "Snowball", "Arrow"];
function Dl(e, t, n, o, s) {
  const a = is(e, null, t, n, o);
  return a.real || a.id !== null ? a.id : null;
}
function is(e, t, n, o, s) {
  let a = null;
  if (rs.indexOf(n) >= 0) {
    const r = [s[0] - o[0], s[1] - o[1], s[2] - o[2]],
      i = Math.hypot(r[0], r[1], r[2]) || 1,
      c = [r[0] / i, r[1] / i, r[2] / i];
    for (const f of [e.pid || e.pid2, t && t.Se])
      if (f != null) {
        if (((a = p(() => api.attemptCreateThrowable(f, n, o, c, 0.3, 0, 0))), a != null)) break;
        a = null;
      }
  }
  return a !== null
    ? ((e.shots || (e.shots = [])).push(a),
      (Gi = api.now()),
      fxReg.set(a, { k: "s", b: e, until: Gi + FX_TTL }),
      { id: a, real: !0 })
    : { id: Qt(e, n, o, 0.7), real: !1 };
}
function Qs(e, t) {
  e && e.id !== null && p(() => api.setPosition(e.id, t[0], t[1], t[2]));
}
function Zs(e, t) {
  if (!(!t || t.id === null)) {
    if (t.real) {
      const n = t.id;
      (p(() => api.deleteThrowable(n)),
        (e.shots = (e.shots || []).filter((o) => o !== n)),
        fxReg.delete(n));
    } else Pt(e, t.id);
    t.id = null;
  }
}
function Xs(e, t, n, o, s) {
  const a = t + "," + n + "," + o;
  (a in e.Bt || (e.Bt[a] = p(() => api.getBlock(t, n, o)) || "Air"), as(t, n, o, s));
}
function dt(e, t, n, o) {
  const s = t + "," + n + "," + o;
  if (!(s in e.Bt)) return;
  const a = e.Bt[s];
  (delete e.Bt[s], as(t, n, o, a === "Unloaded" ? "Air" : a));
}
function Il(e) {
  for (const t in e.Bt) {
    const n = t.split(",").map(Number);
    dt(e, n[0], n[1], n[2]);
  }
}
function ea(e, t, n, o, s, a, r) {
  const i = !r && rs.indexOf(t) >= 0 ? Dl(e, t, n, g(n, o)) : Qt(e, t, n, a || Ni.block, FX_TTL);
  i !== null && e.Dt.push({ id: i, p: n.slice(), v: o.slice(), t: 0, wt: s || 20 });
}
function Fe(e, t, n, o, s, a, r, i) {
  for (let c = 0; c < o; c++) {
    const f = Math.random() * Math.PI * 2,
      u = s * (0.5 + Math.random() * 0.5);
    ea(e, t, n, [Math.cos(f) * u, a * (0.6 + Math.random() * 0.6), Math.sin(f) * u], r, i, !0);
  }
}
function Rl(e) {
  if (e.Dt.length !== 0) {
    for (const t of e.Dt)
      (t.t++,
        (t.v[1] -= 0.05),
        (t.p = g(t.p, t.v)),
        t.p[1] < V.y + 0.1 && ((t.p[1] = V.y + 0.1), (t.v = [t.v[0] * 0.4, 0, t.v[2] * 0.4])),
        De(t.id, t.p),
        t.t >= t.wt && Pt(e, t.id));
    e.Dt = e.Dt.filter((t) => t.t < t.wt);
  }
}
function cs(e, t, n, o) {
  const s = [Math.floor(t), V.y - 1, Math.floor(n)];
  return (Xs(e, s[0], s[1], s[2], o), s);
}
function zl(e, t, n, o) {
  const s = [];
  for (let a = -n; a <= n; a++)
    for (let r = -n; r <= n; r++)
      a * a + r * r > n * n + 0.5 || s.push(cs(e, t[0] + a, t[2] + r, o));
  return s;
}
function fr(e, t) {
  for (const n of t) dt(e, n[0], n[1], n[2]);
  t.length = 0;
}
function Ll(e, t) {
  return (n) => {
    const o = e(n),
      s = t(n);
    return {
      ue: Math.max(o.ue, s.ue),
      ve: (a) => {
        (a < o.ue && o.ve(a), a < s.ue && s.ve(a));
      },
    };
  };
}
function wo(e) {
  const t = Math.floor(e.M[0]),
    n = Math.floor(e.M[1]),
    o = Math.floor(e.M[2]),
    s = e.sp._ > 1.2 ? 2 : 1;
  return [
    [t + s, n, o + s],
    [t - s, n, o + s],
    [t + s, n, o - s],
    [t - s, n, o - s],
  ];
}
let $ = 0,
  vn = null;
function ve(e, t) {
  return t === 1 ? e.pid2 : e.pid;
}
function ta(e, t) {
  return t === 0 ? !!e.pid : !!e.pid2;
}
function Xe(e) {
  return !!(e && (e.pvp || e.bot));
}
function Yn(e, t) {
  return e.names ? e.names[t] : t === 0 ? Ro(e.pid) : `CPU（${Ho(e.Ft).name}）`;
}
function Ye(e) {
  return [0, 1].filter((t) => ta(e, t));
}
function mt(e, t) {
  const n = $,
    o = vn;
  try {
    for (const s of Ye(e)) (($ = s), (vn = ve(e, s)), t(vn, s));
  } finally {
    (($ = n), (vn = o));
  }
}
function Tt(e, t, n) {
  const o = $,
    s = vn;
  (($ = t), (vn = ve(e, t)));
  try {
    return n();
  } finally {
    (($ = o), (vn = s));
  }
}
function Ve(e) {
  return vn || e.pid;
}
function Bt(e) {
  return e.specs || [];
}
function H(e) {
  return "" + e.q + e.name + "";
}
function Dt(e, t, n) {
  return "" + e + t + "" + n + "";
}
const ls = ["あお", "あか"];
function Vn(e, t) {
  return typeof e != "string" || (e.indexOf("") < 0 && e.indexOf("") < 0)
    ? e
    : e
        .replace(/\u0003(\d)([^\u0005]*)\u0005([^\u0004]*)\u0004/g, (n, o, s, a) =>
          t < 0 ? a.replace(/あいて/g, ls[o]) : Number(o) === t ? s : a,
        )
        .replace(/\u0001(\d)([^\u0002]*)\u0002/g, (n, o, s) =>
          t < 0 ? ls[o] + "の " + s : Number(o) === t ? s : "あいての " + s,
        );
}
function _l(e, t) {
  return e.map((n) =>
    n && typeof n.str == "string" ? Object.assign({}, n, { str: Vn(n.str, t) }) : n,
  );
}
function A(e, t, n, o) {
  for (const s of Ye(e)) {
    const a = ve(e, s);
    p(() => api.playSound(a, t, n, o));
  }
  for (const s of Bt(e)) p(() => api.playSound(s, t, n * 0.7, o));
}
function me(e, t, n) {
  for (const o of Ye(e)) {
    const s = ve(e, o);
    p(() => api.shakePlayerCamera(s, Math.max(0, Math.min(1, +t || 0)), Math.max(1, Math.min(1500, Math.round(+n || 200)))));
  }
}
function I(e) {
  return [e.M[0], e.M[1] + e.sp.I * 0.55, e.M[2]];
}
function Zt() {
  return [V.x + 0.5, V.y + 0.8, V.z + 0.5];
}
function na(e) {
  return [2 * (V.x + 0.5) - e[0], e[1], 2 * (V.z + 0.5) - e[2]];
}
function fs(e, t, n, o, s) {
  ((e.camNow = { position: t, lookAt: n, rel: !!s }),
    mt(e, (a, r) => {
      if (e.bmenu && e.bmenu[r]) return;
      const i = s && r === 1;
      p(() =>
        z(a, "gameCamera", {
          mode: "fixed",
          position: i ? na(t) : t,
          lookAt: i ? na(n) : n,
          blendInMs: o === void 0 ? 400 : o,
          playerFacing: "cursor",
        }),
      );
    }));
}
function Jn(e, t) {
  if (e.A) return dCam(e, t, 0);
  const n = e.Q[0],
    o = Be(n.M, e.Q[1].M),
    s = ct(o),
    a = g(g(n.M, D(o, -6)), g(D(s, -4.5), [0, 3.6, 0]));
  fs(e, a, g(Zt(), D(o, 1.5)), t, !0);
}
// 技カメラ: 攻撃側・防御側・その間のエフェクトが全部入る、引き気味のやや俯瞰の画角
function It(e, t, n, o) {
  const s = t && t.ne;
  if (!s) return Me(e, t, n);
  camFrame(e, t, s, n === void 0 ? 380 : n, o || 0);
}
// 2体を収める斜め後方の引きカメラ(up: 追加の高さ。落下系・専用技で空まで入れる)
function camFrame(e, t, n, o, s) {
  const a = Be(t.M, n.M),
    r = ct(a),
    i = t.q === 0 ? -1 : 1,
    c = Math.hypot(n.M[0] - t.M[0], n.M[2] - t.M[2]) || 8,
    f = Z(I(t), I(n), 0.55),
    u = Math.max(t.sp.I, n.sp.I),
    h = g(g(f, D(a, -(c * 0.5 + 4.2 + u * 0.6))), g(D(r, i * (c * 0.38 + 3.2)), [0, 3.6 + u * 0.5 + (s || 0), 0])),
    m = g(f, [0, 0.2 + (s || 0) * 0.35, 0]);
  fs(e, camSafe(h, m, e.A ? act(e) : [t, n]), m, o === void 0 ? 380 : o);
}
// 安全な最小距離: どのモブにも近づきすぎない(注視点から離す方向へ押し戻す)
function camSafe(e, t, n) {
  let o = e.slice();
  for (let s = 0; s < 6; s++) {
    let a = !1;
    for (const r of n) {
      if (!r || !r.M) continue;
      const i = I(r),
        c = 4.6 + r.sp.I * 1.4 + r.sp._ * 0.8,
        f = Math.hypot(o[0] - i[0], o[1] - i[1], o[2] - i[2]);
      if (f < c) {
        const u = Ir(Dr(o, t));
        ((o = g(o, D(u, c - f + 0.3))), (a = !0));
      }
    }
    if (!a) break;
  }
  return o;
}
function Xt(e, t) {
  if (e.A) return dCam(e, t, 1);
  const n = Be(e.Q[0].M, e.Q[1].M),
    o = ct(n);
  fs(e, g(g(Zt(), D(o, -11)), [0, 4, 0]), Zt(), t, !0);
}
// 自分向けの技カメラ: 寄りすぎないよう距離を取り、少し上から見下ろす(安全距離つき)
function Me(e, t, n) {
  const o = t.ne ? Be(t.M, t.ne.M) : [0, 0, t.q === 0 ? -1 : 1],
    s = ct(o),
    a = t.q === 0 ? -1 : 1,
    r = 5.4 + t.sp.I * 1.3 + t.sp._ * 0.6,
    i = g(I(t), [0, 0.25, 0]),
    c = g(g(t.M, D(o, r)), g(D(s, 2.6 * a), [0, 2.4 + t.sp.I * 0.7, 0]));
  fs(e, camSafe(c, i, [t]), i, n === void 0 ? 450 : n);
}
function ce(e, t) {
  ((e.X = t), e.Se !== null && p(() => api.setPosition(e.Se, t[0], t[1], t[2])));
}
function ko(e, t) {
  const same = e.heading === t && e.hSent === e.Se && e.hAt > oe - 20; // 同じ向きは 20tick に1回だけ送る
  ((e.heading = t),
    e.Se !== null && !same && ((e.hSent = e.Se), (e.hAt = oe), p(() => api.setEntityHeading(e.Se, t + bn))));
}
function oa(e) {
  if (!e.ne) return;
  const t = e.ne.M[0] - e.X[0],
    n = e.ne.M[2] - e.X[2],
    o = t * t + n * n > 0.09 ? Be(e.X, e.ne.M) : Be(e.M, e.ne.M);
  ko(e, Math.atan2(o[0], o[2]));
}
function Ct(e) {
  ((e.Sn = !1), ce(e, e.M.slice()), oa(e));
}
function qi(e, t) {
  const n = Be(e.M, e.ne.M),
    o = Math.max(0, (e.sp._ + e.ne.sp._) / 2 - 0.95);
  return g(e.ne.M, D(n, -((t || 1.25) + o)));
}
function Ie(e, t, n, o, s) {
  if (t < n || t >= n + o) return;
  const a = Be(e.M, e.ne.M),
    r = ct(a),
    i = (t - n) % 2 === 0 ? 1 : -1,
    c = 1 - (t - n) / o;
  (ce(e, g(e.M, D(r, i * (s || 0.14) * c))), t === n + o - 1 && ce(e, e.M.slice()));
}
const Q = {};
((Q.protect = (e) => {
  const t = e.yt,
    n = e.b,
    o = I(t),
    s = t.sp.I * 0.6 + 0.8;
  return {
    ue: 26,
    ve: (a) => {
      if (
        (a === 0 && (Me(n, t), A(n, S.ui, 0.8, 2), b(o, 0.05, l.O, void 0, 5, 1.4, 0.2, 0.1)),
        a < 22)
      ) {
        const r = wt(a / 8);
        for (let i = 0; i < 10; i++) {
          const c = Math.random() * Math.PI * 2,
            f = Math.acos(2 * Math.random() - 1),
            u = s * r;
          q(
            [
              o[0] + u * Math.sin(f) * Math.cos(c),
              o[1] + u * Math.cos(f),
              o[2] + u * Math.sin(f) * Math.sin(c),
            ],
            i % 2 ? l.Ue : l.be,
            0.2,
            0.3,
          );
        }
      }
    },
  };
}),
  (Q.blocked = (e) => {
    const t = e.yt,
      n = e.Y,
      o = e.b,
      s = qi(t, 3.2),
      a = Z(I(n), I(t), 0.45);
    return {
      ue: 22,
      ve: (r) => {
        (r === 0 && It(o, t),
          r < 6 && ce(t, Z(t.M, s, $t(r / 5))),
          r === 6 &&
            (b(a, [0.6, 0.6, 0.6], l.Ue, l.ye, 40, 0.22, 0.5, 1.5),
            b(a, 0.05, l.O, void 0, 5, 1.4, 0.18, 0.1),
            A(o, S.ui, 1, 2.2)),
          r >= 6 && r < 16 && ce(t, Z(s, t.M, wt(L(r, 6, 15)))),
          r === 16 && Ct(t));
      },
    };
  }),
  (Q.protect = Ll(Q.protect, (e) => {
    const t = e.yt,
      n = e.b,
      o = Math.floor(t.M[0]),
      s = Math.floor(t.M[1]),
      a = Math.floor(t.M[2]),
      r = [];
    for (let i = -2; i <= 2; i++)
      for (let c = -2; c <= 2; c++) Math.max(Math.abs(i), Math.abs(c)) === 2 && r.push([i, c]);
    return {
      ue: 26,
      ve: (i) => {
        const c = (f, u) => {
          for (const h of u) {
            const m = [o + h[0], s + f, a + h[1]];
            (Xs(n, m[0], m[1], m[2], "Glass"), t.dome.push(m));
          }
        };
        if ((i === 2 && c(0, r), i === 4 && c(1, r), i === 6)) {
          const f = [];
          for (let u = -1; u <= 1; u++) for (let h = -1; h <= 1; h++) f.push([u, h]);
          (c(2, f), A(n, S.ui, 0.8, 2.4));
        }
      },
    };
  })));
function El(e, t) {
  if (!(!t.dome || t.dome.length === 0)) {
    for (const n of t.dome) dt(e, n[0], n[1], n[2]);
    ((t.dome = []),
      b(I(t), [1.8, 1.2, 1.8], l.O, l.lt, 40, 0.25, 0.8, 2, [0, -5, 0]),
      Fe(e, "Glass", g(I(t), [0, 1, 0]), 6, 0.2, 0.3, 22),
      A(e, S.ui, 0.8, 2.8));
  }
}
// まもるの ガラスを ターンの おわりに ぜんぶ けす。ガラスは 演出の さいせい中に おかれるので、
// 「あるか どうか」は かならず 演出の じゅんばんが きてから しらべる(交代・ひんし・まもりを やぶられた 子の ぶんも けす)
function domeOff(e) {
  Je(e, () => {
    for (const l2 of e.J) for (const m of l2) El(e, m);
  });
}
function je(e, t) {
  mt(e, (n) => p(() => z(n, "cameraTint", t || e0(e))));
}
function Fl(e, t, n, o, s, a) {
  const r = [(o[0] - n[0]) / s, (o[1] - n[1] + (0.05 * s * (s + 1)) / 2) / s, (o[2] - n[2]) / s];
  ea(e, t, n, r, s + 6, a);
}
function us(e, t, n, o) {
  const s = t || e.X;
  b(
    [s[0], s[1] + e.sp.I * 0.45, s[2]],
    [e.sp._ * 0.5, e.sp.I * 0.45, e.sp._ * 0.5],
    l.Ze,
    l.Et,
    n || 12,
    o || 0.3,
    0.6,
    0.4,
    [0, 5, 0],
  );
}
function Wi(e, t) {
  return (n) => ({
    ue: 22,
    ve: (o) => {
      o === 0 && Me(e, t, 300);
      const s = e.He[t.q];
      if (o < 6 && o % 2 === 0) for (const a of s.Ge);
      if (o === 4)
        for (let a = 0; a < 5; a++) {
          const r = (a / 5) * Math.PI * 2 + 0.3,
            i = [t.M[0] + Math.cos(r) * 2.4, t.M[1] + 0.7, t.M[2] + Math.sin(r) * 2.4];
          Fl(e, "Pebble", i, I(t), 6, 0.6);
        }
      (o === 10 && (cr(I(t), l.Ke, l.Wt, 30), me(e, 0.5, 250), A(e, S.V, 0.8, 0.6)),
        Ie(t, o, 10, 8, 0.12));
    },
  });
}
function Ki(e) {
  return (t) => ({
    ue: 18,
    ve: (n) => {
      (n === 0 && A(t.b, S.ui, 0.6, 0.6),
        n % 2 === 0 && us(e, e.M, 14, 0.32),
        Ie(e, n, 0, 8, 0.08));
    },
  });
}
function sa(e) {
  return (t) => ({
    ue: 16,
    ve: (n) => {
      const o = I(e);
      (n === 0 && A(t.b, S.ui, 0.7, 1.3),
        n < 12 &&
          (p(() => api.setLifeformScale(e.Se, Math.max(0.1, 1 - n / 11))),
          b(o, [e.sp._, e.sp.I * 0.6, e.sp._], l.te, l.gt, 10, 0.25, 0.3, 0.3),
          ce(e, [e.M[0], e.M[1] + L(n, 0, 11) * e.sp.I * 0.5, e.M[2]])),
        n === 12 && (b(o, 0.05, l.O, void 0, 5, 1.2, 0.15, 0.1), Da(e)));
    },
  });
}
function ur(e, t, n, o, s, a) {
  for (let i = 0; i <= 7; i++) {
    const c = (i / 7) * n,
      f = Z(e, t, c);
    (b(f, (a || 0.25) * 0.5, o, void 0, 4, (a || 0.25) * 1.4, 0.12, 0.05),
      s &&
        i % 2 === 0 &&
        b(f, a || 0.25, s, [s[0], s[1], s[2], 0], 4, (a || 0.25) * 1.2, 0.25, 0.6));
  }
}
function Mn(e, t, n, o) {
  for (let s = 0; s < (o || 3); s++) {
    const a = Math.random() * Math.PI * 2,
      r = (Math.random() - 0.5) * Math.PI,
      i = n || 1.4,
      c = [
        e[0] + Math.cos(a) * Math.cos(r) * i,
        e[1] + Math.sin(r) * i,
        e[2] + Math.sin(a) * Math.cos(r) * i,
      ],
      f = [e[0] - c[0], e[1] - c[1], e[2] - c[2]];
    b(c, 0.05, t, void 0, 3, 0.2, 0.3, 3, void 0, f, f);
  }
}
function Qn(e, t, n, o, s) {
  const a = ct(t);
  for (let r = 0; r < (s || 10); r++) {
    const i = (r / (s || 10)) * Math.PI * 2;
    q(g(e, g(D(a, Math.cos(i) * n), [0, Math.sin(i) * n, 0])), o, 0.22, 0.2);
  }
}
function bo(e) {
  const t = Be(e.M, e.ne.M);
  return g(e.X, g(D(t, e.sp._ * 0.5 + 0.2), [0, e.sp.I * 0.65, 0]));
}
function hs(e) {
  const t = Be(e.M, e.ne.M);
  return g(e.X, g(D(t, e.sp._ * 0.5 + 0.35), [0, e.sp.I * 0.5, 0]));
}
function en(e) {
  const t = Be(e.M, e.ne.M);
  return g(e.X, g(D(t, e.sp._ * 0.45), [0, e.sp.I * 0.95, 0]));
}
function ps(e, t, n, o, s, a) {
  e.forEach((r, i) => {
    if (r == null) return;
    const c = o * s + (i * Math.PI * 2) / e.length;
    De(r, g(t, [Math.cos(c) * n, Math.sin(o * 0.25 + i) * (a || 0), Math.sin(c) * n]));
  });
}
function Zn(e, t) {
  for (const n of t) n != null && Pt(e, n);
  t.length = 0;
}
const Yi = {
  ironguardian: { block: "Block of Iron", bit: "Iron Bar", xe: l.Ae, colT: l._t },
  goldguardian: { block: "Block of Gold", bit: "Gold Bar", xe: l.we, colT: l.et },
  diamondguardian: { block: "Block of Diamond", bit: "Diamond", xe: l.Ue, colT: l.bn },
  moonguardian: { block: "Block of Moonstone", bit: "Moonstone", xe: l.le, colT: l.tt },
};
Q.solarcharge = (e) => {
  const t = e.yt,
    n = e.b;
  return {
    ue: 40,
    ve: (o) => {
      (o === 0 && (Me(n, t), je(n, [255, 230, 120, 0.18]), A(n, S.up, 0.6, 0.8)),
        o < 32 &&
          (o % 2 === 0
            ? b(
                g(t.M, [0, t.sp.I + 4, 0]),
                [1.2, 0.4, 1.2],
                l.de,
                l.an,
                8,
                0.3,
                0.7,
                0.2,
                [0, -9, 0],
              )
            : Mn(I(t), o % 4 === 1 ? l.de : l.be, 1.6, 3),
          o % 4 === 0 && Ze(t.M, 0.7 + (o % 8) * 0.1, l.de, 8)),
        o === 30 && (b(I(t), 0.4, l.O, l.an, 25, 0.3, 0.5, 2), A(n, S.ui, 0.6, 1.5)),
        o === 38 && je(n, null));
    },
  };
};
function jl(e, t) {
  const n = e.He[t],
    o = t === 0 ? [V.x + 0.5, V.y, V.z + 5.5] : [V.x + 0.5, V.y, V.z - 4.5];
  n.X = [];
  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2 + 0.3,
      r = [o[0] + Math.cos(a) * 2.4, o[1] + 0.7, o[2] + Math.sin(a) * 2.4];
    n.X.push(r);
    const i = p(() =>
      api.createItemDrop(r[0], r[1], r[2], "Stone", 1, !1, {}, 29e4, null, {
        doPhysics: !1,
        size: 0.6,
      }),
    );
    if (i != null) {
      for (const c of Ye(e)
        .map((f) => ve(e, f))
        .concat(Bt(e)))
        p(() => api.setCantPickUpItem(c, i));
      n.Ge.push(i);
    }
    b(r, 0.2, l.Ke, l.Wt, 6, 0.2, 0.4, 1.5);
  }
  n.born = oe;
}
function Nl(e) {
  return (t) => ({
    ue: 14,
    ve: (n) => {
      const o = t.b;
      (n === 0 &&
        (Me(o, e, 250),
        Fe(o, "White Concrete", g(I(e), [0, 0.5, 0]), 3, 0.15, 0.3, 12, 0.22),
        A(o, S.click, 0.5, 1.6)),
        n % 2 === 0 &&
          b(I(e), [e.sp._ * 0.5, e.sp.I * 0.4, e.sp._ * 0.5], l.O, l._t, 6, 0.18, 0.35, 0.4),
        Ie(e, n, 2, 8, 0.06));
    },
  });
}
const Rt = {
    sun: {
      name: "かいせい",
      turns: 5,
      boost: "fire",
      mul: 1.5,
      color: "#fbbf24",
      K: [255, 190, 90, 0.1],
      start: "ひざしが つよくなった！",
      end: "ひざしが もとに もどった！",
      floor: null,
    },
    snow: {
      name: "ゆき",
      turns: 5,
      boost: null,
      mul: 1,
      color: "#bae6fd",
      K: [170, 210, 255, 0.12],
      start: "ゆきが ふりはじめた！",
      end: "ゆきが やんだ！",
      floor: "Snow",
    },
    sand: {
      name: "すなあらし",
      turns: 5,
      boost: null,
      mul: 1,
      color: "#d6b26e",
      K: [210, 170, 100, 0.16],
      start: "すなあらしが ふきはじめた！",
      end: "すなあらしが おさまった！",
      floor: "Sand",
    },
    moon: {
      name: "まんげつ",
      turns: 3,
      boost: "dark",
      mul: 1.5,
      color: "#c4b5fd",
      K: [20, 25, 70, 0.22],
      start:
        "まんげつ\
が のぼった！",
      end: "つきが しずんだ！",
      floor: null,
    },
  },
  hr = { drought: "sun", snowwarning: "snow", sandstream: "sand", moonguard: "moon" },
  Vi = { sun: "chlorophyll", snow: "slushrush", sand: "sandrush", moon: "mooncradle" },
  pr = ["cloudnine", "harmony"],
  Gl = { sun: "fire", snow: "ice", sand: "rock", moon: "dark" },
  tn = [V.x + 3.5, V.y + 10, V.z - 17];
function ds(e) {
  return !!(e && e.Q && act(e).some((t) => t && t.hp > 0 && pr.indexOf(t.ability) >= 0));
}
function nn(e) {
  return e && e.ce && !ds(e) ? e.ce.type : null;
}
function ms(e) {
  return e && e.bt ? nn(e.bt) : null;
}
function Ji(e) {
  return (
    e.G.indexOf("rock") >= 0 ||
    e.G.indexOf("steel") >= 0 ||
    e.ability === "sandrush" ||
    e.ability === "sandforce"
  );
}
function dr(e) {
  const t = e && e.bt;
  return t && t.J && t.J[e.q] ? t.J[e.q].filter((n) => n !== e && n.hp <= 0).length : 0;
}
const Ul = ["ironguard", "goldguard", "diamondguard"];
function So(e, t) {
  if (e.A) return dTrap(e, t);
  const n = e.Q[1 - t.q];
  return (
    t.ht && t.ht !== n && (t.ht = null),
    !n || n.hp <= 0 || n.he
      ? null
      : n.ability === "stalker" || t.ht === n || (t.bound && t.bound.by === n)
        ? n
        : null
  );
}
function on(e, t) {
  if (!t) return t;
  if (t.un) {
    const o = dr(e),
      s = e.Ie.atk * Jt(e.ie.atk) >= e.Ie.spa * Jt(e.ie.spa);
    return Object.assign({}, t, { $: t.$ + 50 * o, g: s ? "physical" : "special", dn: o });
  }
  if (t.flail) {
    const o = Math.floor((48 * Math.max(0, e.hp)) / e.F);
    return Object.assign({}, t, {
      $: o < 2 ? 200 : o < 5 ? 150 : o < 10 ? 100 : o < 17 ? 80 : o < 33 ? 40 : 20,
    });
  }
  // ふくろだたき: じょうたいいじょうの ない げんきな なかま(じぶんも)が 1かいずつ こうげき
  if (t.beat) {
    const o = e.bt ? e.bt.J[e.q].filter((s) => s === e || (s.hp > 0 && !s.status)) : [e],
      s = o.reduce((a, r) => a + r.sp.base.atk, 0) / o.length;
    return Object.assign({}, t, { $: Math.floor(s / 10) + 5, ze: [o.length, o.length] });
  }
  if (!t.weatherBall) return t;
  // 超天候(かざんふんか など)は もとになる てんき(Rt.v)で かんがえる(ないと タイプと 演出が なくて エラーに なる)
  const w = ms(e),
    n = w && (Rt[w].v || w);
  return n ? Object.assign({}, t, { type: Gl[n], $: 100, anim: "weatherball_" + n }) : t;
}
function mr(e, t, n) {
  if (e.ce && e.ce.type === t) return !1;
  // 超天候(かざんふんか・ふぶき・げっしょく)は ふつうの てんきでは うわがき できない
  if (e.ce && Rt[e.ce.type].sup && !Rt[t].sup)
    return (M(e, `しかし ${Rt[e.ce.type].name}の ちからで てんきは かわらない！`), !1);
  const o = he(n);
  return (
    (e.ce = {
      type: t,
      turns:
        t === "moon" && o === "moonstone" ? 5 : t !== "moon" && !Rt[t].sup && o === "wxstone" ? 8 : Rt[t].turns,
      own: Rt[t].sup ? n : null,
    }),
    (e.pe = !0),
    U(e, Ql(t), n, n ? n.ne : null),
    M(e, Rt[t].start),
    ds(e) && M(e, "しかし てんきの えいきょうは なくなっている！"),
    veilCheck(e),
    !0
  );
}
// オーロラベールは「ゆき」の間だけ。ゆきが終わる/べつの てんきに かわる/こうかが きえたら、のこりターンが あっても きえる
function veilCheck(e) {
  if (!e.field || nn(e) === "snow") return;
  for (const t of [0, 1]) {
    const n = e.field[t];
    n && n.veil > 0 && ((n.veil = 0), M(e, Dt(t, Co.veil.off[0], Co.veil.off[1])), (e.pe = !0));
  }
}
function ql(e) {
  if (!e.ce) return;
  const t = e.ce.type;
  ((e.ce = null), (e.pe = !0), M(e, Rt[t].end), Je(e, () => Kl(e)), veilCheck(e));
}
function gr(e) {
  if (!e.ce) return null;
  const t = Rt[e.ce.type];
  return {
    str: `${t.name}  ${e.ce.turns > 50 ? "" : `のこり${e.ce.turns}ターン`}${ds(e) ? "（こうかなし）" : ""}
`,
    style: { color: t.color },
  };
}
const Wl = {
    sun: { sky: null, light: "#fff3d1", amb: null, fog: null, fogD: null },
    snow: { sky: null, light: "#eef3ff", amb: null, fog: null, fogD: null },
    sand: { sky: null, light: "#ffe6b8", amb: null, fog: "#d8b886", fogD: 60 },
    moon: {
      sky: {
        type: "earth",
        inclination: 0.58,
        azimuth: 0.25,
        turbidity: 1.5,
        luminance: 0.3,
        infiniteDistance: !0,
      },
      light: "#5a62a8",
      amb: "#262b58",
      fog: "#0d1130",
      fogD: 85,
    },
  },
  aa = {};
function ra(e, t) {
  const n = t || "";
  if ((aa[e] || "") === n) return;
  n ? (aa[e] = n) : delete aa[e];
  const o = t && (Wl[t] || (Rt[t] && Wl[Rt[t].v]));
  (p(() => z(e, "skyBox", o && o.sky ? o.sky : "default")),
    p(() => z(e, "skyLightColourOverride", o ? o.light : null)),
    p(() => z(e, "ambientLightColourOverride", o ? o.amb : null)),
    p(() => z(e, "fogColourOverride", o ? o.fog : null)),
    p(() => z(e, "fogBlockDistanceOverride", o ? o.fogD : null)));
}
function Qi(e) {
  return Ye(e)
    .map((t) => ve(e, t))
    .concat(Bt(e));
}
function Zi(e) {
  for (const t of Qi(e)) ra(t, e.Me ? null : e.kt || null);
}
function Xi(e) {
  return e === 1 ? [tn[0], tn[1], 2 * (V.z + 0.5) - tn[2]] : tn.slice();
}
function e0(e) {
  return e && e.kt && Rt[e.kt] ? Rt[e.kt].K : null;
}
function t0(e) {
  (Zn(e, e.mn || (e.mn = [])), (e.wxBodies = []));
}
function n0(e, t) {
  ((e.kt = t), t0(e));
  const v = Rt[t].v || t,
    n = v === "sun" ? "Golden Decoration" : v === "moon" ? "Moonstone Orb" : null;
  if (n) {
    const o = ta(e, 1) ? [0, 1] : [0];
    for (const s of o) {
      const a = Qt(e, n, Xi(s), v === "sun" ? 2.6 : 3.2, 9e5);
      if (a !== null && (e.mn.push(a), e.wxBodies.push({ id: a, q: s, X: Xi(s) }), o.length > 1))
        for (const r of Qi(e))
          (r === ve(e, 1)) != (s === 1) && p(() => api.setOtherEntitySetting(r, a, "canSee", !1));
    }
  }
  ((e.wxFloor = { name: Rt[t].floor, ee: 0 }), Zi(e), je(e, null));
}
function Kl(e) {
  ((e.kt = null), t0(e), (e.wxFloor = { name: null, ee: 0 }), Zi(e), je(e, null));
}
let yr = null;
function Yl() {
  if (yr) return yr;
  const e = [];
  for (let t = -7; t <= 7; t++)
    for (let n = -10; n <= 10; n++)
      e.push([t, n, Math.sqrt(t * t + n * n) + ((((t * 7 + n * 13) % 5) + 5) % 5) * 0.35]);
  return (e.sort((t, n) => t[2] - n[2]), (yr = e), e);
}
function Vl(e, t) {
  const n = e.wxFloor;
  if (!n) return;
  const o = Yl();
  e.wxTiles = e.wxTiles || {};
  let s = 0;
  for (; n.ee < o.length && s < t;) {
    const a = o[n.ee++],
      r = a[0] + "," + a[1];
    if (n.name) e.wxTiles[r] = cs(e, V.x + a[0], V.z + a[1], n.name);
    else if (e.wxTiles[r]) (fr(e, [e.wxTiles[r]]), delete e.wxTiles[r]);
    else continue;
    s++;
  }
  n.ee >= o.length && (e.wxFloor = null);
}
function vo(e) {
  return e.wxBodies && e.wxBodies.length ? e.wxBodies.map((t) => t.X) : [tn];
}
