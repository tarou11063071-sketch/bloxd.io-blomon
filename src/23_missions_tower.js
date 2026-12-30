// 23_missions_tower.js — デイリーミッション / バトルタワー(1人用・連勝サバイバル)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします。関数宣言のみ+定数テーブル)
// 保存データ(15_battle_setup_end.js の Xu / e1): dm=ミッション "日|id,id,id|進捗,進捗,進捗|受取フラグ(3桁)+ボーナス", tw=[最高連勝, いまの連勝, ボス撃破数]
// 画面は its モード "mission" / "tower"(18_ui_screens の Si / eh / 22_features の featClick から呼ばれる)。
// メッシュは Cs(UI描画)経由なので、既存のメッシュ予算(mbMesh)の対象になる。バトルは Er と同じ _r/Ta で作る(終了時の全削除も共通)。

// ===================== デイリーミッション =====================
const MS_DEF = {
  play: { ja: "バトルを 1かい プレイする", g: 1, r: 50 },
  win: { ja: "CPUバトルか バトルタワーで 1しょう する", g: 1, r: 80 },
  eff: { ja: "こうかばつぐんの わざを 3かい あてる", g: 3, r: 60 },
  ko: { ja: "ブロモンを あわせて 3たい たおす", g: 3, r: 70 },
  scout: { ja: "スカウトを 1かい ひく", g: 1, r: 50 },
};
const MS_IDS = Object.keys(MS_DEF),
  MS_BONUS = 450;
for (const k in MS_DEF) MS_DEF[k].r *= 3; // ほうしゅうは 3ばい
// 日本時間(UTC+9)の 0時で日付が変わる
function msDay() {
  return Math.floor(((p(() => api.now()) || 0) + 324e5) / 864e5);
}
function msNew(d) {
  const a = MS_IDS.slice().sort(() => Math.random() - 0.5);
  return { d, m: a.slice(0, 3), p: [0, 0, 0], c: [0, 0, 0], b: 0 };
}
// 今日のミッションを返す(日付が変わっていたら作り直す)
function msEnsure(e) {
  const t = W(e),
    d = msDay(),
    m = t.dm;
  if (
    !m ||
    m.d !== d ||
    !Array.isArray(m.m) ||
    m.m.length !== 3 ||
    m.m.some((id, i) => !MS_DEF[id] || m.m.indexOf(id) !== i)
  )
    t.dm = msNew(d);
  return t.dm;
}
function msAdd(e, id, n) {
  if (!e || !Ft[e]) return;
  const m = msEnsure(e),
    i = m.m.indexOf(id);
  if (i < 0 || m.p[i] >= MS_DEF[id].g) return;
  m.p[i] = Math.min(MS_DEF[id].g, m.p[i] + (n || 1));
  m.p[i] >= MS_DEF[id].g &&
    p(() => ke(e, "ミッション たっせい！ ホームの ミッションで ほうしゅうを うけとれる", "#fde68a"));
}
const msDone = (m, i) => m.p[i] >= MS_DEF[m.m[i]].g;
function msAll(m) {
  return msDone(m, 0) && msDone(m, 1) && msDone(m, 2);
}
// うけとれる ほうしゅうが あるか(ホームの ● マーク用)
function msClaimable(e) {
  const m = msEnsure(e);
  return [0, 1, 2].some((i) => msDone(m, i) && !m.c[i]) || (msAll(m) && !m.b);
}
function msClaim(e, i) {
  const t = W(e),
    m = msEnsure(e);
  let g = 0;
  if (i === 3) {
    if (!msAll(m) || m.b) return;
    ((m.b = 1), (g = MS_BONUS));
  } else {
    if (!msDone(m, i) || m.c[i]) return;
    ((m.c[i] = 1), (g = MS_DEF[m.m[i]].r));
  }
  ((t.coins += g), ze(e), G(e, S.coin, 1.1), ke(e, `ミッションの ほうしゅう：${g}コインを うけとった！`, "#fc1"), Fn(e));
}
// --- バトル側からのフック ---
// こうかばつぐん: 攻撃した側(n)が人間のとき
function missionEff(b, n, o) {
  if (b.tut || !n || !o || n.q === o.q || !ta(b, n.q)) return;
  msAdd(ve(b, n.q), "eff", 1);
}
// たおれた(t)の あいて側が人間のとき
function missionKo(b, t) {
  if (b.tut || !t) return;
  const s = 1 - t.q;
  ta(b, s) && msAdd(ve(b, s), "ko", 1);
}
// バトル終了(Sc から 1回だけ)
function missionBattle(b) {
  if (b.msDone || b.tut) return;
  b.msDone = !0;
  for (const s of Ye(b)) {
    const pid = ve(b, s);
    if (!pid) continue;
    msAdd(pid, "play", 1);
    !b.pvp && !b.bot && b.Fe === s && msAdd(pid, "win", 1);
  }
}
function missionScreen(e, t, n) {
  const m = msEnsure(e),
    s = xs(n.P);
  N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1);
  B(s, "hd", 3.75, 9.55, [{ str: "デイリーミッション", b: 1, c: "#facc15" }], 0.36);
  B(s, "sub", 3.75, 8.95, [{ str: "まいにち 0じに あたらしい ミッションが 3つ でる（にほんじかん）", b: 1, c: be }], 0.22);
  for (let i = 0; i < 3; i++) {
    const d = MS_DEF[m.m[i]],
      y = 7.75 - i * 1.75,
      done = msDone(m, i),
      got = !!m.c[i],
      q = Math.min(1, m.p[i] / d.g),
      hv = n.hov === 400 + i;
    N(s, "c" + i, 3.75, y, 15.8, 1.5, done && !got ? O.navy2 : O.move, 1);
    B(s, "t" + i, 0.3, y + 0.3, [{ str: d.ja, b: 1, c: done ? "#facc15" : de }], ae(R(e, d.ja), 0.27, 15));
    B(
      s,
      "r" + i,
      0.3,
      y - 0.3,
      [
        { str: "ほうしゅう：", b: 1, c: be, s: 0.85 },
        { str: `${d.r} `, b: 1, c: "#fc1" },
        { str: "コイン", b: 1, c: "#fc1", s: 0.85 },
      ],
      0.23,
    );
    N(s, "pb" + i, 6.75, y, 4, 0.36, [30, 34, 60], 2);
    q > 0 && N(s, "pf" + i, 6.75 - 2 + 2 * q, y, 4 * q, 0.36, done ? [250, 204, 21] : [74, 222, 128], 3);
    B(s, "pc" + i, 6.75, y, [{ str: `${m.p[i]} / ${d.g}`, b: 1 }], 0.22);
    N(s, "bt" + i, 10.55, y, 2.7, 0.95, got ? O.moveOff : done ? (hv ? O.btnHi : O.btnOk) : O.moveOff, 2, 400 + i);
    B(
      s,
      "bl" + i,
      10.55,
      y - 0.01,
      [{ str: got ? "うけとりずみ" : done ? "うけとる" : "みたっせい", b: 1, c: got || !done ? be : "#fff" }],
      0.24,
    );
    done && !got && ye(s, 400 + i, 9.2, 11.9, y - 0.48, y + 0.48);
  }
  const all = msAll(m),
    hv3 = n.hov === 403;
  N(s, "c3", 3.75, 2.6, 15.8, 1.3, all && !m.b ? O.navy2 : O.move, 1);
  B(s, "t3", 0.3, 2.9, [{ str: "3つ ぜんぶ クリアで コンプリートボーナス！", b: 1, c: all ? "#facc15" : de }], ae(R(e, "3つ ぜんぶ クリアで コンプリートボーナス！"), 0.27, 15));
  B(
    s,
    "r3",
    0.3,
    2.3,
    [
      { str: "ほうしゅう：", b: 1, c: be, s: 0.85 },
      { str: `${MS_BONUS} `, b: 1, c: "#fc1" },
      { str: "コイン", b: 1, c: "#fc1", s: 0.85 },
    ],
    0.23,
  );
  N(s, "b3", 10.55, 2.6, 2.7, 0.95, m.b ? O.moveOff : all ? (hv3 ? O.btnHi : O.btnOk) : O.moveOff, 2, 403);
  B(s, "l3", 10.55, 2.59, [{ str: m.b ? "うけとりずみ" : all ? "うけとる" : "みたっせい", b: 1, c: m.b || !all ? be : "#fff" }], 0.24);
  all && !m.b && ye(s, 403, 9.2, 11.9, 2.12, 3.08);
  N(s, "cl", -3.75, 0.75, 1.8, 0.56, n.hov === 300 ? O.redHi : O.te, 1, 300);
  B(s, "clt", -3.75, 0.74, [{ str: "もどる", b: 1 }], 0.26);
  ye(s, 300, -4.65, -2.85, 0.47, 1.03);
  Cs(e, s);
}
function missionClick(e, o, s) {
  if (s === 300) return (ht(e, "home"), Gs(e), Fn(e));
  s >= 400 && s <= 403 ? msClaim(e, s - 400) : G(e, S.cursor, 0.8);
  Si(e);
}

// ===================== バトルタワー =====================
// 連勝数(floor)が上がるほど: ブロモンの強さ(一般→600族→準伝説→禁止伝説)・AIの賢さ・持ち物・コイン倍率が上がる。5の倍数はタワーボス。
function towerCfg(f) {
  const a = ["一般"],
    b = a.concat("600族"),
    c = b.concat("準伝説"),
    d = c.concat("禁止伝説"),
    boss = f % 5 === 0;
  if (boss) return { ai: "strong", rt: d, ev: !0, plan: !0, Xe: 0, best: !0, boss: !0 };
  if (f <= 2) return { ai: "normal", rt: a, ev: !1, plan: !1, Xe: 0.25 };
  if (f <= 4) return { ai: "normal", rt: b, ev: !0, plan: !1, Xe: 0.1, wn: "support", yn: !0 };
  if (f <= 9) return { ai: "strong", rt: c, ev: !0, plan: !0, Xe: 0.05 };
  return { ai: "strong", rt: d, ev: !0, plan: !0, Xe: 0 };
}
// 1勝あたりのコイン。連勝が伸びるほど倍率アップ。ボスは3倍
function towerCoins(f, boss) {
  const v = Math.round((40 + 10 * f) * (1 + 0.08 * (f - 1)));
  return boss ? v * 3 : v;
}
// てきの持ち物: 3戦目から。段が上がるほど強い持ち物
function towerGear(team, f) {
  if (f < 3) return;
  const lo = ["band", "specs", "muscle", "wise", "vest"],
    hi = ["lifeorb", "scarf", "band", "specs", "expert", "sash"],
    pool = (f >= 10 ? hi : f >= 6 ? hi.concat(lo) : lo).filter((k) => ne[k]),
    used = {};
  for (const m of team) {
    if (m.item || !pool.length) continue;
    let k = pool[Math.floor(Math.random() * pool.length)];
    // 物理型は こだわりメガネ系を避ける
    const phys = m.Ie.atk >= m.Ie.spa;
    if (phys && (k === "specs" || k === "wise")) k = "band";
    if (!phys && (k === "band" || k === "muscle")) k = "specs";
    used[k] || ((m.item = k), (used[k] = 1));
  }
}
// ダブルの タワー(T[pid].twD)の きろくは tw2 に べつで のこす
function towerRec(e) {
  const t = W(e);
  return T[e] && T[e].twD ? t.tw2 : t.tw;
}
// ダブル: CPU の つよさ(0-5)と ランクの わく
function towerDbl(f, cfg) {
  const dl = cfg.boss ? (f <= 5 ? 3 : f <= 10 ? 4 : 5) : f <= 2 ? 1 : f <= 4 ? 2 : f <= 9 ? 3 : f <= 14 ? 4 : 5;
  return Object.assign({}, cfg, { dl, ev: f > 2, id: cfg.boss ? "diamond" : f >= 6 ? "gold" : "iron" });
}
function towerStart(e) {
  const n = T[e],
    o = W(e);
  if (!n || !n.M || ie[e]) return;
  if (o.tut !== 1) return void ke(e, "チュートリアルが おわってから ちょうせんしてね", "#f87171");
  const D2 = !!n.twD,
    f = towerRec(e).run + 1,
    s = jt(o),
    r = Cr(s, "C");
  if (r) return void ke(e, `パーティが ルールに あっていません。${r}`, "#f87171");
  const i = Ys("npc");
  if (!i) return void ke(e, "いま バトル場が いっぱいです。すこし まってね", "#f87171");
  (Et(e, !0), _s(e, !0), Ws(i));
  const c = Za(o, 0),
    cfg = D2 ? towerDbl(f, towerCfg(f)) : towerCfg(f),
    t = D2 ? dbTeam(cfg, c, "C") : fc(cfg, c, "C");
  D2 ? f >= 3 && evoTeam(t.team, cfg, "C") : (evoGear(t.team, cfg.boss ? 1 : f >= 6 ? 0.6 : f >= 3 ? 0.35 : 0), towerGear(t.team, f));
  const u = _r(e, null, c, t.team, i);
  D2 && (dInit(u), (u.dlv = cfg.dl), (u.combo = t.combo));
  ((u.level = cfg.ai),
    (u.plan = t.plan),
    (u.Ft = "tower"),
    (u.Xe = cfg.Xe),
    (u.pt = "C"),
    (u.tower = { floor: f, boss: !!cfg.boss, dbl: D2 }),
    (u.names = [Ro(e), cfg.boss ? `タワーボス（${f}せんめ）` : `タワー ${f}せんめ`]),
    (i.b = u),
    (ie[e] = u),
    Ta(e, 0, i),
    ee(e, (D2 ? "ダブルバトル " : "") + (cfg.boss ? `バトルタワー ${f}せんめ：タワーボスが あらわれた！` : `バトルタワー ${f}せんめ：じゅんび中...`), {
      color: "#facc15",
    }));
}
// バトル終了(Sc から 1回だけ): 連勝・最高記録・ボス撃破を反映。コインは Sc 側(t.coins)で加算される
function towerBattle(b) {
  const f = b.tower;
  if (!f || b.twDone) return;
  b.twDone = !0;
  const pid = b.pid,
    t = pid && Ft[pid];
  if (!t || !t.tw) return;
  const tw = f.dbl ? t.tw2 : t.tw,
    win = b.Fe === 0;
  if (win) {
    tw.run = f.floor;
    tw.run > tw.best && (tw.best = tw.run);
    f.boss && (tw.boss = (tw.boss || 0) + 1);
    ke(pid, `バトルタワー ${tw.run}れんしょう！（さいこう ${tw.best}）`, "#facc15");
  } else {
    tw.run = 0;
    ke(pid, `バトルタワーに まけた...（さいこう ${tw.best}れんしょう）`, "#fca5a5");
  }
  T[pid] && (T[pid].towerLast = { win, floor: f.floor, boss: f.boss, dbl: f.dbl });
  p(() => achCheck(pid));
  p(() => $i(pid));
}
// 試合中に退出・切断したら 負け扱い(連勝は 0に。最高記録とコインは そのまま)
function towerForfeit(b) {
  b.tower && !b.twDone && ((b.Fe = 1), towerBattle(b));
}
// 試合のあと、ホームに もどったら バトルタワー画面を開く(Xr で予約)
function towerAfter(b) {
  b.tower && b.pid && T[b.pid] && (T[b.pid].towerOpen = oe + 25);
}
function towerPendPass() {
  for (const e in T) {
    const t = T[e];
    if (!t.towerOpen || oe < t.towerOpen) continue;
    if (!Ft[e]) {
      delete t.towerOpen;
      continue;
    }
    tutAtHome(e) && (delete t.towerOpen, bi(e, "tower"));
  }
}
function towerScreen(e, t, n) {
  const o = W(e),
    D2 = !!t.twD,
    tw = towerRec(e),
    s = xs(n.P),
    f = tw.run + 1,
    cfg = towerCfg(f),
    last = t.towerLast && !t.towerLast.dbl === !D2 ? t.towerLast : null;
  N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1);
  B(s, "hd", 1.2, 9.55, [{ str: "バトルタワー", b: 1, c: "#facc15" }], 0.38);
  for (const k of [0, 1]) {
    const x = 6.7 + k * 3.2,
      on = k === (D2 ? 1 : 0);
    N(s, "m" + k, x, 9.52, 3, 0.72, on ? O.sel : n.hov === 412 + k ? O.cardHi : O.card, 1, 412 + k);
    B(s, "mt" + k, x, 9.51, [{ str: k ? "ダブル" : "シングル", b: 1, c: on ? "#fff" : be }], 0.27);
    ye(s, 412 + k, x - 1.5, x + 1.5, 9.16, 9.88);
  }
  const row = (id, y, label, val, col) => {
    N(s, "c" + id, 3.75, y, 15.8, 0.95, O.move, 1);
    B(s, "k" + id, -0.6, y, [{ str: label, b: 1, c: be }], 0.26);
    B(s, "v" + id, 7.6, y, val.map((v) => Object.assign({ b: 1, c: col || de }, v)), 0.3);
  };
  row(1, 8.35, "さいこう れんしょう：", [{ str: `${tw.best}`, c: "#facc15", s: 1.3 }]);
  row(2, 7.3, "いまの れんしょう：", [{ str: `${tw.run}`, c: tw.run ? "#a7f3d0" : de, s: 1.3 }]);
  row(
    3,
    6.25,
    "つぎの たたかい：",
    cfg.boss ? [{ str: `${f}せんめ`, c: "#f87171" }, { str: " " }, { str: "★タワーボス★", c: "#f87171" }] : [{ str: `${f}せんめ` }],
  );
  row(4, 5.2, "かったら もらえる コイン：", [{ str: `${towerCoins(f, cfg.boss) * 3}`, c: "#fc1" }]);
  B(
    s,
    "nt",
    3.75,
    4.25,
    [{ str: "1せんごとに HP・PPは ぜんかいふく。5れんしょうごとに つよい タワーボスが でる！", b: 1, c: be }],
    ae(R(e, "1せんごとに HP・PPは ぜんかいふく。5れんしょうごとに つよい タワーボスが でる！"), 0.22, 40),
  );
  last &&
    B(
      s,
      "ls",
      3.75,
      3.7,
      [
        {
          str: last.win ? "まえの しょうぶ：かった！" : "まえの しょうぶ：まけた...（れんしょうは 0に もどった）",
          b: 1,
          c: last.win ? "#a7f3d0" : "#fca5a5",
        },
      ],
      0.23,
    );
  const hv = n.hov === 410,
    hv2 = n.hov === 411;
  N(s, "g1", 0.2, 2.35, 6.8, 1.25, hv ? O.btnHi : O.btnOk, 1, 410);
  B(s, "g1t", 0.2, 2.34, [{ str: tw.run ? "ちょうせんを つづける" : "ちょうせん する", b: 1, c: "#fff" }], 0.34);
  ye(s, 410, -3.2, 3.6, 1.72, 2.98);
  if (tw.run) {
    N(s, "g2", 7.4, 2.35, 6.8, 1.25, hv2 ? O.redHi : O.te, 1, 411);
    B(s, "g2t", 7.4, 2.34, [{ str: "リタイアして ロビーへ", b: 1 }], 0.3);
    ye(s, 411, 4.0, 10.8, 1.72, 2.98);
  }
  N(s, "cl", -3.75, 0.75, 1.8, 0.56, n.hov === 300 ? O.redHi : O.te, 1, 300);
  B(s, "clt", -3.75, 0.74, [{ str: "もどる", b: 1 }], 0.26);
  ye(s, 300, -4.65, -2.85, 0.47, 1.03);
  Cs(e, s);
}
function towerClick(e, o, s) {
  if (s === 300) return (ht(e, "home"), Gs(e), Fn(e));
  if (s === 410) {
    G(e, S.ok, 1.2);
    return towerStart(e);
  }
  if (s === 412 || s === 413) {
    ((T[e].twD = s - 412), G(e, S.cursor, 1.1));
    return Si(e);
  }
  const tw = towerRec(e);
  if (s === 411 && tw.run) {
    ((tw.run = 0), ze(e), G(e, S.close, 1), ke(e, `リタイアした（さいこうれんしょう：${tw.best}）`, "#cbd5e1"), ht(e, "home"), Gs(e), Fn(e));
    return;
  }
  Si(e);
}
// ランキング画面「バトルタワー」タブ(18_ui_screens の Ti から呼ばれる)。ページ数を返す
function towerRankTab(e, o, n, me) {
  const r = Object.keys(Ae)
      .filter((k) => Ae[k][5] > 0)
      .sort((a, b) => Ae[b][5] - Ae[a][5] || Ae[b][3] - Ae[a][3]),
    a = Math.max(1, Math.ceil(r.length / xt));
  n.page = Math.max(0, Math.min(a - 1, n.page));
  let fs = 0.27;
  for (let f = 0; f < xt; f++) {
    const u = n.page * xt + f,
      h = r[u];
    h && (fs = Math.min(fs, ae(or(e, u) + "  " + h + R(e, "   れんしょう ") + Ae[h][5], 0.27, 19)));
  }
  for (let f = 0; f < xt; f++) {
    const u = n.page * xt + f,
      h = r[u];
    if (!h) continue;
    const y = f < 6 ? 0 : 1,
      d = 8.55 - (f % 6) * 0.8,
      w = y ? 8.25 : -0.65,
      mine = h === me;
    N(o, "rc" + f, w, d, 7.8, 0.62, mine ? O.navy2 : O.move, 2);
    B(
      o,
      "rn" + f,
      w,
      d - 0.02,
      [
        { str: or(e, u) + "  ", b: 1, c: u === 0 ? "#facc15" : u === 1 ? "#e5e7eb" : u === 2 ? "#f59e0b" : de },
        { str: h, b: 1, c: mine ? "#facc15" : de },
        { str: "   れんしょう ", b: 1, c: be, s: 0.85 },
        { str: `${Ae[h][5]}`, b: 1, c: "#a7f3d0" },
      ],
      fs,
    );
  }
  r.length ||
    B(o, "none", 3.8, 6.5, [{ str: "まだ きろくが ありません（バトルタワーで かつと のる）", b: 1, c: be }], 0.27);
  N(o, "dp", 4.3, 2.2, 13.6, 1.8, O.navy, 1);
  const c = r.indexOf(me);
  B(
    o,
    "d1",
    4.3,
    2.7,
    [
      c >= 0
        ? { str: `あなたの さいこう：${Ae[me][5]}れんしょう（${c + 1}位）`, b: 1, c: "#facc15" }
        : { str: "あなたは まだ のっていません（バトルタワーで かつと のる）", b: 1, c: "#facc15" },
    ],
    0.27,
  );
  B(o, "d2", 4.3, 2.05, [{ str: "バトルタワーの さいこう れんしょうを きそうランキング", b: 1, c: be }], 0.22);
  return a;
}
// ホーム画面の ミッションタイル(22_features の featureTiles から)
function missionTile(e) {
  const c = msClaimable(e);
  return {
    key: "mission",
    label: c ? "● ミッション" : "ミッション",
    xe: c ? "Yellow Concrete" : "Light Gray Concrete",
    x0: 10,
    x1: 11,
    y0: 6,
    y1: 8,
    icon: "Gold Coin",
    a: c ? "うけとれる ほうしゅうが ある！" : "まいにち かわる 3つの ミッション",
  };
}
// 保存形式: "日|id,id,id|p,p,p|c,c,c,b" (DB容量節約のため短い文字列)
function msSer(m) {
  return m && Array.isArray(m.m) ? [m.d, m.m.join(","), m.p.join(","), m.c.concat(m.b ? 1 : 0).join("")].join("|") : void 0;
}
function msParse(s) {
  if (typeof s != "string") return void 0;
  const a = s.split("|"),
    ids = (a[1] || "").split(",");
  if (a.length < 4 || ids.length !== 3 || ids.some((i) => !MS_DEF[i])) return void 0;
  const pr = a[2].split(",").map((x, i) => Math.max(0, Math.min(MS_DEF[ids[i]] ? MS_DEF[ids[i]].g : 0, Number(x) || 0))),
    fl = (a[3] || "").split("").map((x) => (x === "1" ? 1 : 0));
  return { d: Number(a[0]) || 0, m: ids, p: pr, c: fl.slice(0, 3), b: fl[3] || 0 };
}
