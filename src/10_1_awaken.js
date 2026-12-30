// 10_1_awaken.js — 3大覚醒システム(ゲンシカイキ・コア解放・メガシンカ)のロジックと演出
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・ゲンシカイキ: 対応オーブを持って ばに でると自動(g0 → evoAuto)。コア/メガ: コマンド画面の ボタン(スロット7)で
//   予約 → ターンのはじめ(Sf → evoTurn)に変身。1試合 1回(陣営×種類ごと e.evoU)。CPU は使えるなら自動で使う。
// ・変身すると タイプ・種族値・特性・名前・大きさ(sp.I/sp._)が かわる(m.evo)。交代しても そのまま。
// ・超天候(Rt の sup): かざんふんか/ふぶき(ばに いる あいだ)・げっしょく(2ターン)。持ち主(e.ce.own)が
//   ひっこむ/たおれると おわる(br/ot)。ふつうの てんきでは うわがき できない(mr)。
// ・見た目は 10_2_awaken_fx.js(装飾は モブを消す Da → evoOff で必ず全削除)。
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
  return !!(v && v.t !== "p" && !m.evo && m.hp > 0 && evoLeft(e, m.q, v.t));
}
// のこり回数(陣営ごと): メガシンカは 1試合1回、ゲンシカイキと コアかいほうは あわせて 2回
function evoLeft(e, q, t) {
  const u = e.evoU || {};
  return t === "m" ? !u[q + "m"] : (u[q + "pc"] || 0) < 2;
}
function evoGo(e, m, ent) {
  const v = evoOf(m);
  if (!v || m.evo) return;
  const u = e.evoU || (e.evoU = {});
  v.t === "m" ? (u[m.q + "m"] = 1) : (u[m.q + "pc"] = (u[m.q + "pc"] || 0) + 1);
  M(e, v.t === "p" ? `${H(m)}は ゲンシカイキした！` : v.t === "c" ? `${H(m)}の コアが かいほうされた！` : `${H(m)}は メガシンカした！`);
  const o = m.F,
    c = evoPrev(m);
  ((m.evo = v), (m.ab0 = null), (m.sp = c.sp), (m.name = v.name), (m.G = c.G), (m.ability = v.ab), (m.Ie = c.Ie));
  ((m.F = m.Ie.hp), (m.hp = Math.max(1, Math.round((m.hp * m.F) / o))), (m.Ye = m.hp), (e.pe = !0));
  (U(e, evoAnim(m), m, m.ne), M(e, `${v.name}に なった！`), hr[m.ability] || se(e, m, m.ability), ent || g0(e, m));
}
// 覚醒したら どうなるか(本体は かえずに 写しを返す。CPU の判断・チーム選びに使う)
function evoPrev(m) {
  const v = evoOf(m);
  if (!v || m.evo) return m;
  const s = Object.assign({}, m.sp, { base: v.base, I: m.sp.I * v.sc, _: m.sp._ * v.sc }),
    c = Object.assign({}, m, { evo: v, sp: s, G: v.G.slice(), ability: v.ab, Ie: {} });
  for (const a of it) c.Ie[a] = Kn(s, a, m.cf || { nature: m.nature });
  return c;
}
// ---- CPU ----
// CPU の手番の はじめ(Tf): 覚醒できるなら 先に 覚醒して、覚醒後の すがたで 技を えらぶ
function evoCpu(e) {
  const m = e.Q[1];
  !e.pvp && m && evoCan(e, m) && (evoGo(e, m), e.pe = !0);
}
// CPU チームに 覚醒アイテムを もたせる(ch = 確率)。ゲンシ・コアは 専用技も おぼえさせる(いちばん よわい わざと いれかえ)
function evoGear(team, ch) {
  for (const m of team) {
    const v = EVO[m.key],
      sg = EVSIG[m.key];
    if (!v || m.evo || Math.random() >= ch || team.some((o) => o.item === v.it)) continue;
    m.item = v.it;
    if (!sg || m.moves.some((x) => x.id === sg)) continue;
    let k = m.moves.length < 4 ? m.moves.length : 0,
      lo = 1e9;
    m.moves.length >= 4 &&
      m.moves.forEach((x, i) => {
        const f = F[x.id],
          w = f.g === F[sg].g ? f.$ || 0 : f.g === "status" ? 500 : 300;
        w < lo && ((lo = w), (k = i));
      });
    m.moves[k] = { id: sg, pp: F[sg].pp, maxPp: F[sg].pp };
  }
}
// ランク(Ao)ごとの 覚醒の 最低保証: 木・石・鉄 = 覚醒1つ / 金 = メガシンカ / ダイヤ・ムーンストーン = メガシンカ + (コア or ゲンシ)
// チームに いなければ ルールの はんいで 覚醒できる子と いれかえる。evoMust の子は かならず 選出される(evoPick)
function evoTeam(team, o, rule) {
  const req = o.id === "diamond" || o.id === "moon" ? ["m", "pc"] : o.id === "gold" ? ["m"] : ["mpc"],
    rt = qe[Pr(rule)].rt.filter((w) => o.rt.indexOf(w) >= 0);
  for (const k of req) {
    // ダブルの コンボの 2たい(cmb)は 持ち物・わざを かえない(もう 覚醒アイテムを もっていれば それで OK)
    const ev = team.find((x) => !x.evoMust && evoOf(x) && k.indexOf(EVO[x.key].t) >= 0 && (x.cmb || x.setId));
    if (ev) {
      ev.evoMust = 1;
      continue;
    }
    let m = team.find((x) => !x.evoMust && !x.cmb && EVO[x.key] && k.indexOf(EVO[x.key].t) >= 0);
    if (!m) {
      const ks = Object.keys(EVO).filter(
          (s) => k.indexOf(EVO[s].t) >= 0 && rt.indexOf(j[s].W) >= 0 && !team.some((x) => x.key === s) && !(j[s].W === bs && team.some((x) => x.sp.W === bs)),
        ),
        i = team.map((x, n) => (x.evoMust || x.cmb || EVO[x.key] || x.sp.W === bs ? -1 : n)).filter((n) => n >= 0).pop();
      if (!ks.length || i === void 0) continue;
      const s = ks[Math.floor(Math.random() * ks.length)],
        st = X[s][Math.floor(Math.random() * X[s].length)];
      m = team[i] = Hu(s, o.ev ? st : [st[0], st[1], st[2], st[3], "", st[5]]);
    }
    ((m.evoMust = 1), (m.item = null), evoGear([m], 1));
  }
}
// CPU の選出(3体)に evoMust の子を かならず いれる(うしろから いれかえ。先発は なるべく そのまま)
function evoPick(e, sel) {
  if (!sel) return sel;
  for (const m of e.J[1])
    if (m.evoMust && sel.indexOf(m) < 0)
      for (let i = sel.length - 1; i >= 0; i--)
        if (!sel[i].evoMust) {
          sel[i] = m;
          break;
        }
  return sel;
}
// 場に出たとき(g0 の先頭): ゲンシカイキの自動発動 + 「きょうふのじゅもん」。true なら g0 は ここで おわり
function evoAuto(e, t) {
  const v = evoOf(t);
  if ((v && v.t === "p" && !t.evo && t.hp > 0 && evoLeft(e, t.q, "p") && evoGo(e, t, 1), t.ability !== "fearspell")) return !1;
  const o = foesOf(e, t);
  o.length && se(e, t, "fearspell");
  for (const x of o) $e(e, x, { spd: -1 }, !0);
  return !0;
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
  if (e.oe !== "select" || e.choice[$] || !evoCan(e, m) || dPend(e, $, m)) return;
  const r = e.evoReq || (e.evoReq = [0, 0]);
  ((r[$] = !r[$]), (e.pe = !0), p(() => api.playSound(Ve(e), S.ui, 0.7, r[$] ? 2 : 1)));
  ft(e, [{ str: r[$] ? `${EVK[evoOf(m).t]}：わざを えらぶと ターンの はじめに へんしんする！` : `${EVK[evoOf(m).t]}を やめた`, style: { color: r[$] ? "#facc15" : "#cbd5e1" } }]);
  e.bmenu && e.bmenu[$] && $s(e, $);
}
// コマンド画面に ボタンを 描く(こうさんボタンの うえ)
function evoBtn(s, e, q, hov) {
  const m = e.Q[q];
  if (!evoCan(e, m) || dPend(e, q, m)) return;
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
  for (const o of act(e))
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
  if (r.g !== "status" || r.Y === "self" || o.q === n.q) return !1;
  if (o.ability === "koutetsu") return (se(e, o, "koutetsu"), M(e, `${H(o)}には こうかが ないようだ...`), !0);
  if (o.ability !== "goldcoat" || t.bnc) return !1;
  (se(e, o, "goldcoat"), M(e, `${H(o)}は ${r.name}を はねかえした！`));
  return (PfB(e, Object.assign({}, t, { bnc: 1 }), o, n, r), !0);
}
// 見た目(装飾メッシュ・オーラ・変身演出・超天候の空)は 10_2_awaken_fx.js
