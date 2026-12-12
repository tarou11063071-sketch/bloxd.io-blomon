// 07_1_move_fx.js — 技演出の強化レイヤー(ぱっと見で何の技か分かる演出)と演出物の強制寿命(TTL)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・cf()(技アニメの土台)で既存アニメを組んだあと fxOverlay(c) が技の系統ごとの演出を重ねる。
//   斬撃/牙/ビーム/落下/突進/連射/剣の舞/壁/回復/積み技 + 専用技(sig)の追加演出。
// ・演出のメッシュ(Box)は mbMesh(飾り扱い)で作る → 部屋のメッシュ予算が足りないときは作らず粒子だけで表現。
// ・すべての演出物(メッシュ/アイテム実体/投げ物)は fxReg に登録し、寿命(最大 3.6 秒)を過ぎたら
//   fxSweep()(tick から定期実行)が必ず削除する。技の終わり(lf → fxEnd)でもまとめて削除。
const FX_TTL = 3600, // アイテム実体・投げ物の強制寿命(ms)
  FX_MESH_TTL = 3200, // 演出メッシュの強制寿命(ms)
  FX_MAXM = 10; // 1つの技演出で同時に出すメッシュの上限
const fxReg = new Map(); // entityId -> { k: "d"(drop) | "s"(throwable) | "m"(mesh), b: battle, own, until }
function fxNow() {
  return p(() => api.now()) || 0;
}
function fxDel(e, t) {
  if (((t = t || fxReg.get(e)), fxReg.delete(e), !t)) return;
  if (t.k === "m") mbDel(e);
  else if (t.k === "s")
    (p(() => api.deleteThrowable(e)), t.b && t.b.shots && (t.b.shots = t.b.shots.filter((n) => n !== e)));
  else t.b ? Pt(t.b, e) : p(() => api.deleteItemDrop(e));
}
// 期限切れの演出物を削除(tick から 5 tick ごと)
function fxSweep() {
  if (!fxReg.size) return;
  const e = fxNow();
  for (const [t, n] of Array.from(fxReg)) e >= n.until && fxDel(t, n);
}
// 退出したプレイヤーの演出物(持ち主 or 誰も残っていないバトル)を削除
function fxPurgePlayer(e) {
  for (const [t, n] of Array.from(fxReg)) {
    const o = n.b,
      s = o ? [o.pid, o.pid2].filter((a) => a && a !== e) : [];
    (n.own === e || (o && s.length === 0)) && fxDel(t, n);
  }
}
// バトル終了・降参・解散時: そのバトルの演出物(メッシュ/アイテム実体/投げ物)を全削除
function fxPurgeBattle(e) {
  for (const [t, n] of Array.from(fxReg)) n.b === e && fxDel(t, n);
}
function fxOpts(e, t) {
  return {
    width: Math.max(0.02, e[0]),
    height: Math.max(0.02, e[1]),
    depth: Math.max(0.02, e[2]),
    diffuseColor: [0, 0, 0],
    emissiveColor: [t[0], t[1], t[2]].map((n) => Math.max(0, Math.min(255, Math.round(n)))),
    meshOffset: [0, 0, 0],
    hideDist: MB_HIDE,
  };
}
// 演出用の光るBox。予算が足りなければ null(呼び出し側は粒子で代用する)
function fxMesh(e, t, n, o, s, a) {
  const r = e.b,
    i = r && (r.pid || r.pid2);
  if (!i || (e.fxm && e.fxm.length >= FX_MAXM) || (mbCnt[i] || 0) >= mbCap()) return null;
  const c = mbMesh(i, "Box", fxOpts(n, o), "", null, !0);
  if (c == null) return null;
  (p(() => api.setPosition(c, t[0], t[1], t[2])),
    a && p(() => api.setEntityRotation(c, a[0], a[1], a[2])),
    fxReg.set(c, { k: "m", b: r, own: i, until: fxNow() + Math.min(s || 1500, FX_MESH_TTL) }),
    (e.fxm || (e.fxm = [])).push(c));
  return c;
}
function fxSize(e, t, n) {
  e != null && p(() => api.updateMeshEntity(e, "Box", fxOpts(t, n)));
}
function fxMove(e, t, n) {
  e != null &&
    (p(() => api.setPosition(e, t[0], t[1], t[2])),
    n && p(() => api.setEntityRotation(e, n[0], n[1], n[2])));
}
function fxKill(e, t) {
  t != null && (fxDel(t), e.fxm && (e.fxm = e.fxm.filter((n) => n !== t)));
}
// 技アニメの終わり(lf)で必ず呼ぶ: この技の演出メッシュを全削除
function fxEnd(e) {
  for (const t of e.fxm || []) fxDel(t);
  e.fxm = [];
}
// 例外で技アニメ全体が止まらないよう、演出コールバックは p() で包む
function fxE(e, t, n, o) {
  E(e, Math.max(0, t), n, (s, a) => p(() => o(s, a)));
}
function fxYP(e) {
  const t = Math.hypot(e[0], e[2]) || 1e-4;
  return [-Math.atan2(e[1], t), Math.atan2(e[0], e[2]), 0];
}
function fxRGBA(e, t) {
  return [e[0], e[1], e[2], t];
}
// 技の系統を判定(技キー mk・形 s・接触 go・部位 h・種類 k から)
function fxCat(e) {
  const t = e.o,
    n = t.mk || "",
    o = t.h,
    s = t.s;
  if (t.k)
    return /swordsdance|sword|blade|honeclaws/.test(n)
      ? "swords"
      : t.k === "shield" ||
          t.k === "screen" ||
          /guard|shield|wall|armor|defense|reflect|screen|veil|barrier|protect/.test(n)
        ? "wall"
        : t.k === "heal" ||
            /heal|recover|rest|synth|moonlight|morningsun|wish|milk|softboiled|slackoff|roost|sap|harvest/.test(n)
          ? "heal"
          : t.k === "buff"
            ? "buff"
            : null;
  return o === "fang" || /fang|bite|crunch|gnaw|jaw/.test(n)
    ? "fang"
    : o === "slash" ||
        o === "claw" ||
        o === "whip" ||
        o === "cross" ||
        /slash|blade|claw|sword|cleave|sickle|scythe|cut|chainsickle|leafblade/.test(n)
      ? "slash"
      : t.go === "dash" || t.go === "roll" || t.go === "spin"
        ? "rush"
        : s === "rain" ||
            /meteor|rockslide|stoneshower|rakuseki|stonestack|iceberg|icicle|diamonddust|diamondstorm|crystal|rockblast|boulder|avalanche|blizzard|hail|shimobashira|rockwrecker|stoneedge|stealthrock/.test(
              n,
            )
          ? "fall"
          : s === "beam" ||
              s === "wave" ||
              s === "breath" ||
              /beam|cannon|pulse|ray|laser|flash|spectral/.test(n)
            ? "beam"
            : s === "arrow" ||
                s === "volley" ||
                (!t.go && /arrow|shot|seed|bullet|snipe|throw|shard|spear|toss|bomb/.test(n))
              ? "volley"
              : o === "body" || o === "slam" || o === "horn" || o === "punch" || o === "kick" || /tackle|takedown|edge|rush|stampede|gallop|smash|speed|attack/.test(n)
                ? "rush"
                : null;
}
// cf() から呼ばれる: 系統別の演出 + 専用技の追加演出を重ねる
function fxOverlay(e) {
  const t = fxCat(e),
    n = !!e.o.sig,
    o = e.firstImp || 0,
    s = o || Math.max(2, e.end - 12);
  n && (e.P *= 1.2);
  const a = e.V && e.f && e.f !== e.u;
  fxOrbThemes[e.o.mk] && e.o.s === "orb" && e.f && e.f !== e.u && fxOrb(e, s, fxOrbThemes[e.o.mk]);
  t === "slash" && a
    ? fxSlash(e, s - 1)
    : t === "fang" && a
      ? fxFang(e, s - 4)
      : t === "beam" && a
        ? fxBeam(e, s - 8)
        : t === "fall" && a
          ? fxFall(e, s - 11)
          : t === "volley" && a
            ? fxVolley(e, s - 5)
            : t === "rush" && a
              ? fxRush(e, s)
              : t === "swords"
                ? fxSwords(e, 2)
                : t === "wall"
                  ? fxWall(e, 2)
                  : t === "heal"
                    ? fxHeal(e, 2)
                    : t === "buff" && fxBuff(e, 2);
  n && a && fxSig(e, s);
}
// ---------- 斬撃・剣・爪: 相手の目の前に斜め/十字の光の斬撃ライン + スパーク ----------
function fxSlash(e, t) {
  const n = e.f,
    o = e.d,
    s = ct(o),
    a = Math.atan2(o[0], o[2]),
    r = Math.min(1.35, e.P) * (1.6 + n.sp.I * 0.7 + n.sp._ * 0.5),
    i = g(I(n), D(o, -(n.sp._ * 0.5 + 0.4))),
    c = e.o.h === "cross" || e.hits > 1 || /cross|double|x|triple/.test(e.o.mk || "") ? 3 : 2,
    f = [0.78, -0.78, 0],
    u = [];
  fxE(e, t, 8 + c * 3, (h) => {
    for (let m = 0; m < c; m++) {
      const y = h - m * 3,
        d = f[m],
        w = g(D(s, Math.cos(d)), [0, Math.sin(d), 0]);
      if (
        (y === 0 &&
          ((u[m] = fxMesh(e, i, [0.15, 0.08, 0.04], l.O, 1200, [0, a, d])),
          A(e.b, S.click, 0.6, 1.5 + m * 0.25),
          me(e.b, 0.25, 90)),
        y >= 0 && y < 4)
      ) {
        const x = r * wt((y + 1) / 3);
        (fxSize(u[m], [x, 0.1, 0.05], y < 2 ? l.O : e.c0),
          sn(g(i, D(w, -x / 2)), g(i, D(w, x / 2)), y % 2 ? e.c0 : l.O, 7, 0.24),
          y === 1 &&
            (b(g(i, D(w, x / 2)), 0.1, l.O, e.c1, 12, 0.24, 0.3, 5),
            b(g(i, D(w, -x / 2)), 0.1, e.c0, l.ye, 10, 0.22, 0.3, 5),
            b(i, 0.15, l.O, e.c0, 14, 0.2, 0.25, 7)));
      }
      (y >= 4 && y < 8 && fxSize(u[m], [r, 0.1 * (1 - (y - 3) / 5), 0.05], e.c0),
        y === 8 && (fxKill(e, u[m]), (u[m] = null)));
    }
  });
}
// ---------- 噛みつき・キバ: 上下から牙が挟み込む + 属性パーティクル ----------
function fxFang(e, t) {
  const n = e.f,
    o = e.d,
    s = ct(o),
    a = Math.max(0.9, n.sp._ * 0.9 + 0.4),
    r = n.sp.I * 0.55 + 0.7,
    i = g(I(n), D(o, -(n.sp._ * 0.45 + 0.15))),
    c = [],
    f = e.o.jaw === "Bone" ? l.O : [240, 240, 235],
    u = (h, m) => g(g(i, D(s, ((h % 3) - 1) * (a / 3))), [0, m, 0]);
  fxE(e, t, 14, (h) => {
    if (h === 0) {
      for (let y = 0; y < 6; y++) c[y] = fxMesh(e, u(y, y < 3 ? r : -r), [0.16, 0.42, 0.16], f, 1400);
      A(e.b, S.open, 0.5, 1.6);
    }
    const m =
      h <= 4 ? 1 - $t(h / 4) : h === 5 ? 0.25 : h === 6 ? 0 : h <= 9 ? 0.05 * (h % 2) : 1;
    if (h <= 9)
      for (let y = 0; y < 6; y++) {
        const d = u(y, (y < 3 ? 1 : -1) * (0.22 + r * m));
        (fxMove(e, c[y], d), c[y] == null && q(d, l.O, 0.32, 0.2), h % 2 === 0 && q(d, e.c0, 0.2, 0.2));
      }
    ((h === 4 || h === 6) &&
      (b(i, 0.2, l.O, e.c0, 22, 0.28, 0.35, 6),
      b(i, [a * 0.5, 0.05, 0.3], e.c0, fxRGBA(e.c1, 0), 16, 0.26, 0.4, 3),
      lt(e.amb, i, n.sp._ * 0.6, 12),
      me(e.b, h === 4 ? 0.5 : 0.35, 140),
      A(e.b, S.V, 0.7, h === 4 ? 0.7 : 0.9)),
      h === 10 && (c.forEach((y) => fxKill(e, y)), lt(e.amb, i, n.sp._ * 0.8, 16)));
  });
}
// ---------- ビーム・波動: 攻撃側から相手へ伸びる太い光の柱 + 螺旋リング ----------
function fxBeam(e, t) {
  const n = e.u,
    o = e.f,
    s = n.ne ? bo(n) : I(n),
    a = I(o),
    r = Dr(a, s),
    i = Math.hypot(r[0], r[1], r[2]) || 1,
    c = Ir(r),
    f = fxYP(c),
    u = Z(s, a, 0.5),
    h = ct(Be(n.M, o.M)),
    m = 0.16 + 0.42 * Math.min(1.4, e.P);
  let y = null,
    d = null;
  fxE(e, t, 18, (w) => {
    w === 0 &&
      ((y = fxMesh(e, u, [0.05, 0.05, i], e.c0, 1600, f)),
      (d = fxMesh(e, u, [0.04, 0.04, i + 0.1], l.O, 1600, f)),
      A(e.b, S.V, 0.8, 0.5 * e.pitch),
      me(e.b, 0.3, 300),
      b(s, 0.2, l.O, e.c0, 20, 0.3, 0.3, 4));
    const x = w < 3 ? m * wt((w + 1) / 3) : w < 13 ? m * (1 + 0.15 * Math.sin(w * 1.7)) : m * (1 - (w - 12) / 4);
    (w < 16 && (fxSize(y, [x, x, i], w % 4 < 2 ? e.c0 : e.c1), fxSize(d, [x * 0.42, x * 0.42, i + 0.1], l.O)),
      w === 16 && (fxKill(e, y), fxKill(e, d)));
    if (w < 15) {
      y == null && sn(s, a, w % 2 ? e.c0 : l.O, Math.ceil(i * 2), 0.32);
      for (let C = 0; C < 6; C++) {
        const v = (C / 6 + w * 0.06) % 1,
          P = w * 0.9 + C * 1.15,
          _ = x * 1.2 + 0.25;
        q(g(Z(s, a, v), g(D(h, Math.cos(P) * _), [0, Math.sin(P) * _, 0])), C % 2 ? e.c1 : l.O, 0.26, 0.18);
      }
      (w % 3 === 0 && Qn(Z(s, a, (w * 0.13) % 1), c, x + 0.45, e.c1, 12),
        w % 2 === 0 && b(a, 0.15, e.c0, l.ye, 10, 0.28, 0.3, 5));
    }
  });
}
// ---------- 落下・岩石・氷柱: 頭上から時間差で降り注いで砕ける ----------
function fxFall(e, t) {
  const n = e.f,
    o = e.o.mk || "",
    s = /crystal|diamond|gem|power/.test(o)
      ? "Diamond"
      : e.o.ty === "ice" || /ice|hail|blizzard|shimo/.test(o)
        ? "Ice"
        : e.o.ty === "steel"
          ? "Iron Bar"
          : e.o.ty === "rock"
            ? "Stone"
            : e.deb || "Stone",
    a = Math.min(7, 3 + Math.round(e.P * 2) + Math.min(2, e.hits - 1)),
    r = [];
  for (let i = 0; i < a; i++) {
    const c = Math.random() * Math.PI * 2,
      f = i === 0 ? 0 : 0.4 + Math.random() * (n.sp._ * 0.6 + 0.8);
    r.push({
      at: i * 3,
      to: [n.M[0] + Math.cos(c) * f, n.M[1] + 0.35, n.M[2] + Math.sin(c) * f],
      h: 7 + Math.random() * 2.5,
      sz: 0.8 + Math.random() * 0.5,
      id: null,
    });
  }
  (fxE(e, t - 2, 1, () => {
    (It(e.b, e.u, 320, 3), (e.camMoved = !0), ge(g(n.M, [0, 0.1, 0]), e.d, e.c0, e.c1, 20, 3, 0.3, 0.5, "h"));
  }),
    fxE(e, t, a * 3 + 12, (i) => {
      for (const c of r) {
        const f = i - c.at;
        if (f === 0) c.id = Oe(e, s, g(c.to, [0, c.h, 0]), c.sz);
        if (f >= 0 && f <= 8) {
          const u = g(c.to, [0, c.h * (1 - $t(f / 8)), 0]);
          (De(c.id, u), q(g(u, [0, 0.6, 0]), f % 2 ? e.c0 : l.O, 0.28, 0.25));
        }
        f === 8 &&
          (tt(e, c.id),
          (c.id = null),
          Fe(e.b, s, g(c.to, [0, 0.3, 0]), 3, 0.22, 0.35, 14, 0.4),
          b(c.to, [0.5, 0.1, 0.5], e.c0, fxRGBA(e.c1, 0), 14, 0.3, 0.45, 3, [0, -3, 0], [-1, 0.4, -1], [1, 1.2, 1]),
          Ot(c.to, e.T === eo.ice ? l.O : l.Oe),
          me(e.b, 0.3, 100),
          A(e.b, S.V, 0.45, (0.6 + Math.random() * 0.3) * e.pitch));
      }
    }));
}
// ---------- 連続弾・弓矢: ヒット回数分テンポよく発射されて刺さる ----------
function fxVolley(e, t) {
  const n = e.u,
    o = e.f,
    s = e.o.mk || "",
    a = Math.max(2, Math.min(6, e.hits > 1 ? e.hits : e.o.s === "volley" ? 4 : 3)),
    r =
      e.o.s === "arrow" || /arrow/.test(s)
        ? "Arrow"
        : /seed/.test(s)
          ? "Wheat Seeds"
          : e.o.it || e.o.orb || (e.o.ty === "steel" ? "Iron Bar" : e.deb || "Arrow"),
    i = ct(e.d),
    c = [];
  for (let f = 0; f < a; f++)
    c.push({
      at: f * 3,
      to: g(
        g(I(o), D(e.d, -(o.sp._ * 0.4))),
        g(D(i, (Math.random() - 0.5) * o.sp._ * 0.8), [0, (Math.random() - 0.4) * o.sp.I * 0.5, 0]),
      ),
      id: null,
    });
  fxE(e, t, a * 3 + 12, (f) => {
    const u = n.ne ? hs(n) : I(n);
    for (const h of c) {
      const m = f - h.at;
      (m === 0 && ((h.from = u.slice()), (h.id = Oe(e, r, u, 0.55)), A(e.b, S.click, 0.45, 1.3), b(u, 0.08, l.O, e.c0, 6, 0.2, 0.2, 3)),
        m >= 0 && m <= 5 && (() => {
          const y = m / 5,
            d = g(Z(h.from, h.to, y), [0, Math.sin(y * Math.PI) * 0.35, 0]);
          (De(h.id, d), q(d, e.c0, 0.22, 0.2));
        })(),
        m === 5 &&
          (b(h.to, 0.1, l.O, e.c0, 12, 0.24, 0.3, 5),
          b(h.to, 0.05, e.c1, l.ye, 6, 0.18, 0.25, 2),
          me(e.b, 0.2, 70),
          A(e.b, S.V, 0.4, 1.2 * e.pitch)),
        m === 11 && (tt(e, h.id), (h.id = null)));
    }
  });
}
// ---------- 突進・体当たり: 属性オーラをまとって突っ込み、ヒットで跳ね返る ----------
function fxRush(e, t) {
  const n = e.u,
    o = Math.max(0, t - 10);
  let s = null;
  (fxE(e, o, t - o, () => {
    const a = n.X,
      r = [a[0], a[1] + n.sp.I * 0.5, a[2]];
    (b(r, [n.sp._ * 0.55, n.sp.I * 0.5, n.sp._ * 0.55], e.c0, fxRGBA(e.c1, 0), 10, 0.3, 0.35, 0.8, [0, 1, 0]),
      sn(r, g(r, D(e.d, -1.8)), e.c1, 5, 0.22),
      lt(e.amb, r, n.sp._ * 0.5, 3));
  }),
    fxE(e, t, 9, (a) => {
      if (a === 0) {
        const r = Z(I(n), I(e.f), 0.5);
        (b(r, 0.3, l.O, e.c0, 30, 0.35, 0.4, 7),
          Qn(r, e.d, 1.2 + e.P * 0.4, e.c0, 14),
          ge(g(e.f.M, [0, 0.1, 0]), e.d, e.c0, e.c1, 22, 5, 0.3, 0.45, "h"),
          me(e.b, 0.55, 160),
          A(e.b, S.V, 0.8, 0.6 * e.pitch));
        return;
      }
      a === 1 && (s = n.X.slice());
      s &&
        a <= 7 &&
        ce(n, g(s, g(D(e.d, -0.95 * wt(a / 7)), [0, Math.sin((a / 7) * Math.PI) * 0.75, 0])));
      a === 7 && (b(g(n.X, [0, 0.1, 0]), [0.4, 0.05, 0.4], l.Oe, l.$t, 8, 0.24, 0.4, 1.2), (s = null));
    }));
}
// ---------- 剣の舞など: 剣が周囲を回って天に集まる ----------
function fxSwords(e, t) {
  const n = e.u,
    o = [];
  fxE(e, t, 26, (s) => {
    if (s === 0) {
      for (let r = 0; r < 4; r++) o.push(Oe(e, "Knight Sword", I(n), 0.7));
      (A(e.b, S.click, 0.6, 1.8), Me(e.b, n, 300), (e.camMoved = !0));
    }
    const a = g(n.X, [0, n.sp.I * 0.5 + L(s, 0, 18) * (n.sp.I + 0.6), 0]);
    (s < 18
      ? (ps(o, a, (n.sp._ * 0.6 + 1.1) * (1 - L(s, 8, 18) * 0.6), s, 0.5, 0.12),
        s % 2 === 0 && o.forEach((r, i) => r != null && q(g(a, [Math.cos(s * 0.5 + i * 1.57), 0, Math.sin(s * 0.5 + i * 1.57)]), e.c0, 0.22, 0.2)),
        s % 4 === 0 && A(e.b, S.click, 0.3, 1.4 + s * 0.03))
      : s === 18 &&
        (o.forEach((r) => De(r, g(a, [0, 0.6, 0]))),
        b(g(a, [0, 0.6, 0]), 0.2, l.O, e.c0, 30, 0.3, 0.4, 6),
        pt(g(n.M, [0, 3, 0]), 6, l.O, 0.45, 0.2),
        A(e.b, S.ok, 0.7, 1.4)),
      s === 22 && (o.forEach((r) => tt(e, r)), (o.length = 0)));
  });
}
// ---------- 守る・壁貼り: 盾の壁が前方に展開する ----------
function fxWall(e, t) {
  const n = e.u,
    o = n.ne ? Be(n.M, n.ne.M) : [0, 0, 1],
    s = ct(o),
    a = Math.atan2(o[0], o[2]),
    r = n.sp.I + 1.3,
    i = [],
    c = e.o.k === "screen" ? e.c0 : [150, 220, 255];
  fxE(e, t, 24, (f) => {
    for (let u = 0; u < 3; u++) {
      const h = u - 1,
        m = g(g(n.M, D(o, n.sp._ * 0.5 + 1.1 - Math.abs(h) * 0.35)), D(s, h * 1.2)),
        y = [0, a - h * 0.5, 0],
        d = r * wt(L(f, u, u + 5)),
        w = g(m, [0, d / 2, 0]);
      (f === u && ((i[u] = fxMesh(e, w, [1.15, 0.05, 0.07], c, 1500, y)), A(e.b, S.ui, 0.5, 1.8 + u * 0.2)),
        f >= u && f < u + 6 && fxSize(i[u], [1.15, Math.max(0.05, d), 0.07], f % 2 ? c : l.O),
        f >= u && f < u + 6 && fxMove(e, i[u], w, y),
        f >= 17 && f < 21 && fxSize(i[u], [1.15, r * (1 - (f - 16) / 5), 0.07], c),
        f % 2 === 0 &&
          f < 20 &&
          (i[u] == null
            ? sn(g(m, [0, 0.1, 0]), g(m, [0, d, 0]), c, 5, 0.26)
            : q(g(w, g(D(s, (Math.random() - 0.5) * 1), [0, (Math.random() - 0.5) * d, 0])), l.O, 0.24, 0.2)),
        f === 21 && fxKill(e, i[u]));
    }
    f === 7 && (b(g(n.M, D(o, n.sp._ * 0.5 + 1.1)), [1.6, r / 2, 0.2], c, l.ye, 24, 0.24, 0.5, 0.6), A(e.b, S.ok, 0.5, 1.6));
  });
}
// ---------- 回復: 光の柱が降り注ぐ ----------
function fxHeal(e, t) {
  const n = e.u,
    o = [255, 245, 170];
  let s = null;
  fxE(e, t, 24, (a) => {
    const r = g(n.M, [0, 3.5, 0]);
    (a === 0 && ((s = fxMesh(e, r, [0.05, 7, 0.05], o, 1500)), A(e.b, S.up, 0.6, 1.2)),
      a < 20 && fxSize(s, [0.15 + Math.sin(L(a, 0, 19) * Math.PI) * (n.sp._ * 0.6 + 0.5), 7, 0.15 + Math.sin(L(a, 0, 19) * Math.PI) * (n.sp._ * 0.6 + 0.5)], a % 2 ? o : l.O),
      a === 20 && fxKill(e, s),
      a < 18 &&
        (b(g(n.M, [0, 5, 0]), [n.sp._ * 0.7 + 0.5, 0.2, n.sp._ * 0.7 + 0.5], o, fxRGBA(l.O, 0), 8, 0.3, 0.9, 0.3, [0, -5, 0]),
        s == null && pt(g(n.M, [0, 3, 0]), 6, o, 0.4, 0.2)),
      a % 3 === 0 && Ze(n.M, n.sp._ * 0.6 + 0.6, [140, 255, 160, 1], 10),
      a === 12 && (b(I(n), 0.4, [140, 255, 160], l.ye, 26, 0.3, 0.6, 2, [0, 1.5, 0]), A(e.b, S.ok, 0.6, 1.5)));
  });
}
// ---------- 積み技: 足元から光の輪がのぼっていく ----------
function fxBuff(e, t) {
  const n = e.u;
  fxE(e, t, 20, (o) => {
    if (o % 3 === 0) {
      const s = n.M[1] + 0.1 + (o / 20) * (n.sp.I + 1.2),
        a = n.sp._ * 0.6 + 0.7;
      for (let r = 0; r < 12; r++) {
        const i = (r / 12) * Math.PI * 2 + o * 0.3;
        q([n.M[0] + Math.cos(i) * a, s, n.M[2] + Math.sin(i) * a], o % 2 ? e.c0 : e.c1, 0.26, 0.25);
      }
    }
    (o % 4 === 1 && pt(g(n.M, [0, n.sp.I + 0.8, 0]), n.sp.I + 1.6, e.c0, 0.3, 0.25),
      o === 16 && (to("star", g(I(n), [0, n.sp.I * 0.6 + 0.6, 0]), ct(n.ne ? Be(n.M, n.ne.M) : [0, 0, 1]), e.c0, 1.6), A(e.b, S.up, 0.5, 1.4)));
  });
}
// ---------- 専用技: 引きのカメラ + 専用カラー発光 + 多段ヒット ----------
function fxSig(e, t) {
  const n = e.f,
    o = e.o.K || e.T.K || [255, 255, 255, 0.3],
    s = [o[0], o[1], o[2]];
  let a = null;
  (fxE(e, t - 5, 1, () => {
    (It(e.b, e.u, 300, 2.4), (e.camMoved = !0));
  }),
    fxE(e, t, 14, (r) => {
      const i = I(n);
      (r === 0 && ((a = fxMesh(e, g(n.M, [0, 4, 0]), [0.2, 8, 0.2], s, 1200)), Ne(e, [s[0], s[1], s[2], 0.32])),
        r < 10 && fxSize(a, [0.2 + Math.sin(L(r, 0, 9) * Math.PI) * (n.sp._ + 0.8), 8, 0.2 + Math.sin(L(r, 0, 9) * Math.PI) * (n.sp._ + 0.8)], r % 2 ? s : l.O),
        r === 10 && fxKill(e, a),
        r % 2 === 0 &&
          r <= 8 &&
          (b(i, 0.25 + r * 0.05, r % 4 ? e.c1 : s, l.ye, 20 + r * 2, 0.32, 0.4, 6 + r),
          Qn(i, e.d, 0.8 + r * 0.25, r % 4 ? s : e.c1, 14),
          me(e.b, 0.4 + r * 0.04, 120),
          A(e.b, S.V, 0.6, 0.5 + r * 0.06)),
        r === 4 && Ge(e),
        r === 6 && Ne(e, [s[0], s[1], s[2], 0.22]),
        r === 9 && Ge(e));
    }));
}
// ---------- 名前どおりの玉技: 技ごとの見た目(核の色・形・まわりの演出)で、ためる→飛ぶ→着弾 ----------
// core=核の色 glow=光の色 ring=まわりをまわる粒の色 amb=飛ぶ間に出す粒 sz=大きさ spin=回転
const fxOrbThemes = {
  shadowball: { core: [28, 0, 52], glow: [175, 70, 255], ring: [10, 0, 20], amb: "wisp", sz: 0.95, spin: 1, inward: 1, hit: "dark" },
  energyball: { core: [60, 230, 70], glow: [190, 255, 120], ring: [30, 160, 50], amb: "leaf", sz: 0.8, spin: 1, hit: "leaf" },
  voltswitch: { core: [255, 240, 90], glow: [255, 255, 255], ring: [255, 220, 40], amb: "spark", sz: 0.6, spin: 3, hit: "spark" },
  flashcannon: { core: [235, 240, 255], glow: [160, 190, 255], ring: [150, 160, 180], amb: "spark", sz: 0.75, spin: 0, hit: "flash" },
  ghostboost: { core: [200, 220, 255], glow: [150, 90, 255], ring: [90, 40, 160], amb: "wisp", sz: 0.8, spin: 1, hit: "dark" },
};
function fxOrb(e, t, th) {
  const n = e.u,
    o = e.f,
    s = e.o.slow ? 12 : 8,
    a = t - (s - 1) - 8,
    r = () => g(bo(n), g(D(e.d, 0.7), [0, 0.3, 0])),
    i = no(e, I(o)),
    c = ct(e.d),
    f = th.sz * Math.min(1.3, 0.8 + e.P * 0.3),
    u = [];
  let h = 0;
  const m = (y, d, w) => {
    const x = [y, y, y];
    for (let C = 0; C < u.length; C++) {
      fxSize(u[C], x, C === 0 ? th.core : C === 1 ? th.glow : th.ring);
      fxMove(u[C], d, [(C * 0.8 + w * 0.2 * th.spin) % 6.283, (w * 0.35 * th.spin + C * 0.5) % 6.283, (C === 2 ? 0.8 : 0) + (w * 0.15 * th.spin)]);
    }
  };
  fxE(e, a, 8, (y) => {
    const d = r(),
      w = (0.25 + (y + 1) * 0.09) * f;
    (y === 0 && (u.push(fxMesh(e, d, [0.1, 0.1, 0.1], th.core, 1800), fxMesh(e, d, [0.1, 0.1, 0.1], th.glow, 1800), fxMesh(e, d, [0.1, 0.1, 0.1], th.ring, 1800)), A(e.b, S.open, 0.5, 0.7)),
      m(w, d, y),
      u[0] == null && q(d, th.glow, w * 1.2, 0.25));
    for (let x = 0; x < 3; x++) {
      const C = y * 0.9 + x * 2.1,
        v = (th.inward ? 1.5 - y * 0.15 : 0.5 + y * 0.08) * f;
      q(g(d, g(D(c, Math.cos(C) * v), [0, Math.sin(C) * v, 0])), x % 2 ? th.ring : th.glow, 0.24, 0.2);
    }
    (y % 3 === 1 && lt(th.amb === "spark" ? "" : th.amb, d, 0.5, 4), (h = y));
  });
  fxE(e, a + 8, s, (y) => {
    const d = L(y, 0, s - 1),
      w = g(Z(r(), i, $t(d)), [0, Math.sin(d * Math.PI) * (e.o.arc || 0.4), 0]);
    (m(f, w, 8 + y * 1.5),
      u[0] == null && q(w, th.glow, f * 1.1, 0.25),
      b(w, 0.25 * f, th.glow, fxRGBA(th.ring, 0), 8, 0.34, 0.35, 0.4),
      th.amb && lt(th.amb, w, 0.3, 3),
      y % 2 === 0 && Mn(w, th.ring, 0.9 * f, 2));
  });
  fxE(e, a + 8 + s, 6, (y) => {
    const d = I(o);
    (y === 0 &&
      ((u[0] != null || u[1] != null) && u.forEach((x) => fxKill(e, x)),
      b(d, 0.4, th.core, th.glow, 36, 0.5, 0.5, 5),
      b(d, 0.2, th.glow, fxRGBA(th.ring, 0), 26, 0.3, 0.5, 6),
      Qn(d, e.d, 1.1 + f, th.glow, 16),
      me(e.b, 0.35, 140),
      th.hit === "dark" && Ot(o.M, th.ring),
      th.hit === "leaf" && lt("leaf", d, 0.9, 20),
      th.hit === "spark" && b(d, [0.8, 0.8, 0.8], th.core, l.ye, 24, 0.22, 0.4, 6)),
      y === 2 && Ze(o.M, 1 + f * 0.5, th.glow, 10));
  });
}
