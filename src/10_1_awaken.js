// 10_1_awaken.js — 3大覚醒システム(ゲンシカイキ・コア解放・メガシンカ)のロジックと演出
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・ゲンシカイキ: 対応オーブを持って ばに でると自動(g0 → evoAuto)。コア/メガ: コマンド画面の ボタン(スロット7)で
//   予約 → ターンのはじめ(Sf → evoTurn)に変身。1試合 1回(陣営×種類ごと e.evoU)。CPU は使えるなら自動で使う。
// ・変身すると タイプ・種族値・特性・名前・大きさ(sp.I/sp._)が かわる(m.evo)。交代しても そのまま。
// ・超天候(Rt の sup): かざんふんか/ふぶき(ばに いる あいだ)・げっしょく(2ターン)。持ち主(e.ce.own)が
//   ひっこむ/たおれると おわる(br/ot)。ふつうの てんきでは うわがき できない(mr)。
// ・見た目: 変身演出 evoAnim(光の柱・集まる粒子・衝撃波リング)+ 装飾メッシュ evoMk(フォームごとの パーツ)。
//   装飾は mbMesh(飾り扱い。予算がなければ作らない)で作り m.evoM に持つ。evoUpd が毎2tick 体に追従させ、
//   モブを消す Da → evoOff で必ず全削除(交代・ひんし・バトル終了)。fxReg にも登録し退出時も消える。
Object.assign(Rt, {
  volcano: { name: "かざんふんか", turns: 99, boost: "fire", mul: 1.5, b2: "rock", v: "sun", sup: 1, color: "#f97316", K: [255, 70, 20, 0.18],
    start: "かざんが ふんかした！ だいちが もえあがる！", end: "かざんの ふんかが おさまった！", floor: "Red Concrete" },
  fubuki: { name: "ふぶき", turns: 99, boost: "ice", mul: 1.5, b2: "rock", v: "snow", sup: 1, color: "#7dd3fc", K: [150, 200, 255, 0.22],
    start: "きょっかんの ふぶきが ふきあれる！", end: "ふぶきが おさまった！", floor: "Snow" },
  eclipse: { name: "げっしょく", turns: 2, boost: null, mul: 1, v: "moon", sup: 1, color: "#a855f7", K: [40, 10, 70, 0.3],
    start: "つきが かけていく… げっしょくが はじまった！", end: "げっしょくが おわった！", floor: null },
});
Object.assign(hr, { daifunka: "volcano", gokkan: "fubuki", mooncore: "eclipse" });
pr.push("koutetsu");
// 専用技の演出(技エフェクト表 m0 と同じ作り)
for (const [k, c] of [
  ["magmastorm", { s: "rain", it: "Magma", n: 9, big: 1, cloud: l.Ne, K: [255, 60, 10, 0.35] }],
  ["iteruhado", { s: "storm", it: "Iceball", K: [170, 220, 255, 0.4], ex: "freeze" }],
  ["tettsui", { go: "fly", h: "body", c: l.Ae, c2: l._t }],
  ["coreimpact", { go: "dash", h: "slam", rush: 3, c: l.we, c2: l.O }],
])
  ((c.ty = F[k].type), (c.pw = F[k].$), (c.sig = 1), (c.mk = k), (F[k].anim = k), (Q[k] = rf(c)));

const EVK = { p: "ゲンシカイキ", c: "コアかいほう", m: "メガシンカ" };
// 持っている アイテムで 覚醒できる フォーム(対応する種族の ときだけ)
function evoOf(m) {
  const v = m && EVO[m.key];
  return v && he(m) === v.it ? v : null;
}
// ボタンで 覚醒できるか(コア/メガ。1試合1回)
function evoCan(e, m) {
  const v = evoOf(m);
  return !!(v && v.t !== "p" && !m.evo && m.hp > 0 && !(e.evoU && e.evoU[m.q + v.t]));
}
function evoGo(e, m, ent) {
  const v = evoOf(m);
  if (!v || m.evo) return;
  (e.evoU || (e.evoU = {}))[m.q + v.t] = 1;
  M(e, v.t === "p" ? `${H(m)}は ゲンシカイキした！` : v.t === "c" ? `${H(m)}の コアが かいほうされた！` : `${H(m)}は メガシンカした！`);
  const o = m.F,
    s = Object.assign({}, m.sp, { base: v.base, I: m.sp.I * v.sc, _: m.sp._ * v.sc });
  ((m.evo = v), (m.sp = s), (m.name = v.name), (m.G = v.G.slice()), (m.ability = v.ab));
  for (const a of it) m.Ie[a] = Kn(s, a, m.cf || { nature: m.nature });
  ((m.F = m.Ie.hp), (m.hp = Math.max(1, Math.round((m.hp * m.F) / o))), (m.Ye = m.hp), (e.pe = !0));
  (U(e, evoAnim(m), m, m.ne), M(e, `${v.name}に なった！`), hr[m.ability] || se(e, m, m.ability), ent || g0(e, m));
}
// 場に出たとき(g0 の先頭): ゲンシカイキの自動発動 + 「きょうふのじゅもん」。true なら g0 は ここで おわり
function evoAuto(e, t) {
  const v = evoOf(t);
  if ((v && v.t === "p" && !t.evo && t.hp > 0 && evoGo(e, t, 1), t.ability !== "fearspell")) return !1;
  const o = e.Q[1 - t.q];
  return (o && o.hp > 0 && (se(e, t, "fearspell"), $e(e, o, { spd: -1 }, !0)), !0);
}
// ターンのはじめ(Sf): 予約した/CPU の コア・メガを 発動
function evoTurn(e) {
  for (const q of [0, 1]) {
    const c = e.choice[q],
      m = e.Q[q];
    c && m && c.type === "move" && (c.evo || (q === 1 && !e.pvp)) && evoCan(e, m) && evoGo(e, m);
  }
  e.evoReq = null;
}
// コマンド画面の 覚醒ボタン(予約の ON/OFF)
function evoTgl(e) {
  const m = e.Q[$];
  if (e.oe !== "select" || e.choice[$] || !evoCan(e, m)) return;
  const r = e.evoReq || (e.evoReq = [0, 0]);
  ((r[$] = !r[$]), (e.pe = !0), p(() => api.playSound(Ve(e), S.ui, 0.7, r[$] ? 2 : 1)));
  ft(e, [{ str: r[$] ? `${EVK[evoOf(m).t]}：わざを えらぶと ターンの はじめに へんしんする！` : `${EVK[evoOf(m).t]}を やめた`, style: { color: r[$] ? "#facc15" : "#cbd5e1" } }]);
  e.bmenu && e.bmenu[$] && $s(e, $);
}
// コマンド画面に ボタンを 描く(こうさんボタンの うえ)
function evoBtn(s, e, q, hov) {
  const m = e.Q[q];
  if (!evoCan(e, m)) return;
  const on = e.evoReq && e.evoReq[q],
    v = evoOf(m),
    c = "#" + v.col.map((x) => ("0" + x.toString(16)).slice(-2)).join("");
  (on && N(s, "evg", -3.9, 2.95, 2.56, 0.78, v.col, 0),
    N(s, "ev", -3.9, 2.95, 2.4, 0.62, on ? O.btnHi : hov === 7 ? O.cardHi : O.btn, 1, 7),
    B(s, "evt", -3.9, 2.95, [{ str: (on ? "✔ " : "◆ ") + EVK[v.t], b: 1, c: on ? "#ffffff" : c }], 0.28),
    ye(s, 7, -5.1, -2.7, 2.62, 3.28));
}
// てんき: げっしょく中は ムーンコアが まいターン 1/8 かいふく(ターン減算の まえ)
function evoHf(e) {
  if (nn(e) !== "eclipse") return;
  for (const o of e.Q)
    o && o.hp > 0 && o.hp < o.F && o.ability === "mooncore" &&
      ((o.hp = Math.min(o.F, o.hp + Math.max(1, J(o.F / 8)))), re(e, o), M(e, `${H(o)}は げっしょくの ちからで かいふくした！`));
}
// 超天候の 持ち主が 場を はなれたら おわる
function evoWxLeave(e, m) {
  e && e.ce && e.ce.own && e.ce.own === m && ql(e);
}
// ダメージ計算フック(Vs): いりょく
function evoPw(e, t, n, i) {
  const a = e.ability;
  return (
    a === "icemagic" && (n.type === "ice" || n.type === "ghost") && (i = te(i, 1.2)),
    a === "strongjaw" && (/fang|bite|crunch|jaw/.test(n.id || "") || n.type === "dark") && (i = te(i, 1.3)),
    a === "galefoot" && ((n.Pe || 0) > 0 && (i = te(i, 1.3)), n.g === "physical" && nt(e) > nt(t) && (i = te(i, 1.2))),
    a === "soulward" && n.g === "special" && (i = te(i, 1.2)),
    i
  );
}
// こうげき(w)
function evoAtk(e, t, n, w, h, r) {
  return (
    n.hiAD && (w = Math.max(w, J(e.Ie.def * Jt(e.ie.def)))),
    h && e.ability === "golemkiller" && /golem/.test(t.key) && (w = te(w, 1.5)),
    h && e.ability === "mooncore" && r === "eclipse" && (w = te(w, 1.7)),
    w
  );
}
// さいごの ダメージ(P)。K = タイプ相性
function evoFin(e, t, n, P, h, r, K) {
  const a = t.ability;
  return (
    r && Rt[r].b2 === n.type && (P = te(P, 1.2)),
    r === "fubuki" && n.type === "fire" && (P = te(P, 0.5)),
    a === "ironarmor" && t.hp >= t.F && (P = te(P, 0.5)),
    a === "kongou" && K > 1 && (P = te(P, 0.75)),
    a === "golemkiller" && /golem/.test(e.key) && (P = te(P, 0.75)),
    a === "cursebody2" && h && (P = te(P, 0.75)),
    P
  );
}
// かたやぶり: あいての とくせいを むしして けいさん
function evoMB(e, t, n, o, s, a) {
  const k = t.ability;
  t.ability = "";
  try {
    return Vs(e, t, n, o, s, a);
  } finally {
    t.ability = k;
  }
}
// 技の命中前(PfB): かざんふんかで こおりわざ むこう / こうてつ・ゴールドコート
function evoBlock(e, t, n, o, r) {
  if (r.type === "ice" && r.g !== "status" && nn(e) === "volcano")
    return (M(e, "かざんふんかの ねつで こおりわざは きえてしまった！"), !0);
  if (r.g !== "status" || r.Y === "self") return !1;
  if (o.ability === "koutetsu") return (se(e, o, "koutetsu"), M(e, `${H(o)}には こうかが ないようだ...`), !0);
  if (o.ability !== "goldcoat" || t.bnc) return !1;
  (se(e, o, "goldcoat"), M(e, `${H(o)}は ${r.name}を はねかえした！`));
  return (PfB(e, Object.assign({}, t, { bnc: 1 }), o, n, r), !0);
}
// ---- 見た目 ----
// パーツ: [ブロック名 or 色, 大きさ, 右, 上, 前, ピッチ, ヨー, ロール, 動き(0固定 1公転 2背中の輪 3回転)]
function evoParts(v) {
  const P = [],
    c = v.col,
    k = v.blk,
    d = (r, g, b) => [Math.round(r * 0.55), Math.round(g * 0.55), Math.round(b * 0.55)],
    a = (b, z, r, u, f, x, y, w, md) => P.push([b, z, r, u, f, x || 0, y || 0, w || 0, md || 0]),
    two = (b, z, r, u, f, x, y, w) => (a(b, z, r, u, f, x, y, w), a(b, z, -r, u, f, x, -y, -w));
  for (const s of v.dc)
    s === "h" ? two(c, [0.1, 0.48, 0.1], 0.22, 1.02, 0.12, -0.3, 0, 0.45)
    : s === "w" ? two(c, [0.06, 0.8, 0.55], 0.52, 0.85, -0.45, 0, 0.5, 0.35)
    : s === "f" ? (two(c, [0.06, 1.05, 0.65], 0.6, 0.95, -0.5, 0, 0.55, 0.4), two(c, [0.05, 0.65, 0.42], 0.98, 0.7, -0.55, 0, 0.75, 0.65))
    : s === "s" ? (a(k, 0.32, 0, 0.98, -0.48, 0.6), a(k, 0.26, 0, 0.72, -0.55, 0.6), two(k, 0.24, 0.3, 1.0, -0.35, 0.4, 0, 0.5))
    : s === "a" ? two(k, 0.4, 0.56, 0.9, 0, 0, 0, 0.2)
    : s === "c" ? a(c, [0.34, 0.34, 0.12], 0, 0.6, 0.52, 0, 0, 0.785)
    : s === "k" ? a(c, [0.4, 0.4, 0.12], 0, 0.66, -0.52, 0, 0, 0.785)
    : s === "r" ? (a(k, 0.17, 0, 1.12, 0), two(k, 0.14, 0.2, 1.07, 0))
    : s === "o" ? [0, 1.571, 3.142, 4.712].forEach((f) => a(d(...c), [0.07, 0.58, 0.44], 1.25, 0.55, f, 0, 0, 0, 1))
    : s === "b" ? [0, 3.142].forEach((f) => a(k, 0.24, 1.1, 0.85, f, 0, 0, 0, 1))
    : s === "m" ? a(c, [0.2, 0.2, 0.2], 0, 1.38, 0, 0.6, 0, 0.6, 3)
    : s === "e" ? (a([6, 4, 12], [0.55, 0.55, 0.08], 0, 1.65, 0, 0, 0, 0, 3), a([150, 60, 255], [0.8, 0.8, 0.05], 0, 1.65, -0.04, 0, 0, 0.785, 3))
    : s === "g" ? [0, 1, 2, 3, 4, 5].forEach((f) => a("Light Gray Concrete", 0.26, 0.75, 0.8, f * 1.047, 0, 0, 0, 2))
    : s === "l" ? two(c, [0.05, 0.45, 0.04], 0.18, 0.6, 0.5, 0, 0, 0.4)
    : s === "x" && (two(k, 0.24, 0.5, 1.0, -0.1, 0.5, 0, 0.5), a(k, 0.3, 0, 1.05, -0.45, 0.6));
  return P;
}
function evoOwn(e) {
  return e.pid || e.pid2;
}
// 変身後の見た目: 大きさ + 装飾メッシュ(足りないぶんだけ作る。予算がなければ作らない)
function evoMk(e, m) {
  if (!m.evo || m.Se === null || m.Se === void 0) return;
  p(() => api.setLifeformScale(m.Se, m.evo.sc));
  const o = evoOwn(e);
  if (!o) return;
  const P = m.evoP || (m.evoP = evoParts(m.evo)),
    L = m.evoM || (m.evoM = P.map(() => null)),
    z = Math.max(0.8, m.sp._);
  P.forEach((q, i) => {
    if (L[i] !== null || !mbDecorOk() || (mbCnt[o] || 0) >= mbCap() - 4) return;
    const id = typeof q[0] == "string"
      ? mbMesh(o, "BloxdBlock", { blockName: q[0], size: q[1] * z }, "", null, !0)
      : mbMesh(o, "Box", fxOpts(q[1].map((w) => w * z), q[0]), "", null, !0);
    id != null && ((L[i] = id), fxReg.set(id, { k: "m", b: e, own: o, until: fxNow() + 36e5 }));
  });
  evoUpd(e, m, 1);
}
// 装飾を全部消す(モブを消すとき Da から)
function evoOff(m) {
  for (const i of m.evoM || []) i != null && (fxReg.delete(i), mbDel(i));
  m.evoM = null;
}
// 毎2tick: 装飾を体に追従させる + オーラの粒子
function evoUpd(e, m, all) {
  const L = m.evoM;
  if (!L || m.Se === null) return;
  const X = m.X,
    H = m.sp.I,
    W = m.sp._,
    h = m.heading || 0,
    sn = Math.sin(h),
    cs = Math.cos(h),
    t = oe;
  m.evoP.forEach((q, i) => {
    const id = L[i],
      md = q[8];
    if (id == null) return;
    let ps, rt;
    if (md === 1) {
      const a = t * 0.07 + q[4];
      ((ps = [X[0] + Math.cos(a) * q[2] * W, X[1] + q[3] * H, X[2] + Math.sin(a) * q[2] * W]), (rt = [0, -a, 0]));
    } else if (md === 2) {
      const a = t * 0.05 + q[4],
        rr = Math.cos(a) * q[2] * W,
        uu = q[3] * H + Math.sin(a) * q[2] * W;
      ((ps = [X[0] + cs * rr - sn * 0.6 * W, X[1] + uu, X[2] - sn * rr - cs * 0.6 * W]), (rt = [0, h, a]));
    } else
      ((ps = [X[0] + cs * q[2] * W + sn * q[4] * W, X[1] + q[3] * H, X[2] - sn * q[2] * W + cs * q[4] * W]),
        (rt = [q[5], md === 3 ? t * 0.12 : h + q[6], q[7]]));
    md || all || t % 10 === 0 ? fxMove(id, ps, rt) : De(id, ps);
  });
  // 人が ふえて 1人の上限が へったら 装飾を へらす / 空きが できたら 作りなおす
  if (!all && t % 60 === 0) {
    const o = evoOwn(e),
      i = L.map((x, k) => (x == null ? -1 : k)).filter((k) => k >= 0).pop();
    (mbCnt[o] || 0) > mbCap() && i !== void 0 ? (fxReg.delete(L[i]), mbDel(L[i]), (L[i] = null)) : L.indexOf(null) >= 0 && evoMk(e, m);
  }
  if (t % 6) return;
  const v = m.evo,
    c = v.col.concat(1),
    c0 = v.col.concat(0),
    mid = [X[0], X[1] + H * 0.5, X[2]];
  (b(mid, [W * 0.6, H * 0.5, W * 0.6], c, c0, 8, 0.22, 0.9, 0.5, [0, 1.6, 0]),
    Ze([X[0], X[1] + H * 0.45, X[2]], W * 1.05, c, 12),
    m.key === "magmagolem" && (b(X, [W * 0.7, 0.1, W * 0.7], [255, 90, 20, 1], [120, 20, 0, 0], 10, 0.3, 0.8, 1.2, [0, 2.5, 0]), Ze(X, W * 1.3, l.te, 14)),
    m.key === "frostgolem" && (b([X[0], X[1] + 0.2, X[2]], [W * 1.2, 0.2, W * 1.2], [235, 248, 255, 1], [160, 210, 255, 0], 14, 0.22, 1, 0.6, [0, -0.5, 0], [-1, 0.2, -1], [1, 0.6, 1])),
    v.dc.indexOf("e") >= 0 && Ze([X[0], X[1] + H * 1.65 - 0.08, X[2]], 0.55, [180, 90, 255, 1], 12));
}
// 変身演出: 光の柱 → 集まる粒子 → 変身(大きさ・装飾)+ 衝撃波リング・フラッシュ
function evoAnim(m) {
  return (c) => ({
    ue: 44,
    ve: (f) =>
      p(() => {
        const e = c.b,
          v = m.evo,
          C = v.col.concat(1),
          C0 = v.col.concat(0),
          X = m.X,
          o = I(m);
        if (f === 0) {
          (Me(e, m, 300),
            A(e, v.t === "m" ? S.up : S.ok, 1, v.t === "p" ? 0.6 : v.t === "c" ? 0.8 : 1.1),
            Sr(e, EVK[v.t] + "！", "#" + v.col.map((x) => ("0" + x.toString(16)).slice(-2)).join(""), 34),
            je(e, [v.col[0], v.col[1], v.col[2], 0.35]),
            fxMesh(c, [X[0], X[1] + 4, X[2]], [0.8, 8, 0.8], v.col, 1700),
            fxMesh(c, [X[0], X[1] + 4, X[2]], [0.3, 8.2, 0.3], [255, 255, 255], 1700));
          b(g(X, [0, 4, 0]), [0.4, 4, 0.4], C, C0, 40, 0.35, 1, 1.5, [0, 3, 0]);
        }
        if (f < 20) {
          for (let k = 0; k < 2; k++) {
            const a = f * 0.55 + k * Math.PI,
              r = 1.6 - f * 0.05;
            q([X[0] + Math.cos(a) * r, X[1] + f * 0.12, X[2] + Math.sin(a) * r], C, 0.35, 0.5);
          }
          f % 3 === 0 && Mn(o, C, 2.4, 5);
        }
        (f === 10 && (me(e, 0.4, 400), A(e, S.V, 0.7, 0.5)),
          f === 20 &&
            (evoMk(e, m),
            cr(o, C, C0, 70),
            b(o, 0.3, [255, 255, 255, 1], C0, 30, 0.4, 0.6, 4),
            A(e, S.V, 1, 0.4),
            A(e, S.ok, 0.9, 1.3),
            me(e, 0.6, 500),
            je(e, [255, 255, 255, 0.55])),
          f >= 20 && f <= 28 && f % 2 === 0 && Ze([X[0], X[1] + 0.15, X[2]], 1 + (f - 20) * 0.55, f % 4 ? l.O : C, 24),
          f === 24 && je(e, [v.col[0], v.col[1], v.col[2], 0.25]),
          f === 30 && (je(e, null), fxEnd(c), ya(m)),
          f === 43 && (fxEnd(c), Ct(m)));
      }),
  });
}
