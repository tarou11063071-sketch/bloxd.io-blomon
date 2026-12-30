// 22_features.js — 追加機能: マイパーティ(3枠)・実績/称号・言語選択画面
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
// 保存データ(15_battle_setup_end.js の W / Xu / e1): pp=パーティ3枠, pi=いまの枠, ac=獲得実績, ae=装備中の称号, sk=戦績, lc=言語選択済み

// ---- 実績(称号) ----
// ja = 称号名(日本語。英語は 16_0_i18n_extra.js の辞書で表示)  da = 説明  ok = 獲得条件
const ACH = [
  { id: "tut", ja: "ルーキー", da: "チュートリアルを クリアした", ok: (t) => t.tut === 1 },
  { id: "first_win", ja: "はじめての しょうり", da: "はじめて バトルに かった", ok: (t) => t.sk[2] >= 1 },
  { id: "win10", ja: "10しょう トレーナー", da: "バトルに 10かい かった", ok: (t) => Math.max(t.sk[2], t.win || 0) >= 10 },
  { id: "win30", ja: "30しょう ベテラン", da: "バトルに 30かい かった", ok: (t) => Math.max(t.sk[2], t.win || 0) >= 30 },
  { id: "win100", ja: "100しょう でんせつ", da: "バトルに 100かい かった", ok: (t) => Math.max(t.sk[2], t.win || 0) >= 100 },
  { id: "streak5", ja: "5れんしょう", da: "バトルに 5かい れんぞくで かった", ok: (t) => t.sk[1] >= 5 },
  { id: "streak10", ja: "10れんしょう", da: "バトルに 10かい れんぞくで かった", ok: (t) => t.sk[1] >= 10 },
  { id: "perfect", ja: "ノーダメージ しょうり", da: "ひとつも ダメージを うけずに バトルに かった", ok: (t) => t.sk[3] >= 1 },
  { id: "clutch", ja: "ぎりぎりの しょうり", da: "のこり 1たいで HPが 1/4 いかの まま バトルに かった", ok: (t) => t.sk[4] >= 1 },
  { id: "dex20", ja: "ずかん コレクター", da: "ブロモンを 20しゅるい あつめた", ok: (t) => (t.have || []).length >= 20 },
  { id: "dexall", ja: "ずかん マスター", da: "すべての ブロモンを あつめた", ok: (t) => (t.have || []).length >= Object.keys(j).length },
  { id: "rank_iron", ja: "てつランク とうたつ", da: "ランクが てつ に なった", ok: (t) => Bn(t.rp || 0) >= 6 },
  { id: "rank_gold", ja: "きんランク とうたつ", da: "ランクが きん に なった", ok: (t) => Bn(t.rp || 0) >= 9 },
  { id: "rank_diamond", ja: "ダイヤランク とうたつ", da: "ランクが ダイヤ に なった", ok: (t) => Bn(t.rp || 0) >= 12 },
  { id: "tw5", ja: "タワー 5れんしょう", da: "バトルタワーで 5れんしょう した", ok: (t) => t.tw && t.tw.best >= 5 },
  { id: "tw10", ja: "タワー 10れんしょう", da: "バトルタワーで 10れんしょう した", ok: (t) => t.tw && t.tw.best >= 10 },
  { id: "tw_boss", ja: "タワーボス ハンター", da: "バトルタワーで タワーボスを たおした", ok: (t) => t.tw && t.tw.boss >= 1 },
  { id: "tw20", ja: "タワー せいはしゃ", da: "バトルタワーで 20れんしょう した", ok: (t) => t.tw && t.tw.best >= 20 },
  { id: "dr_play", ja: "ドラフト ルーキー", da: "ドラフトバトルの たいかいを さいごまで あそんだ", ok: (t) => t.dv && t.dv[2] >= 1 },
  { id: "dr_win", ja: "ドラフト おう", da: "ドラフトバトルで ゆうしょうした", ok: (t) => t.dv && t.dv[0] >= 1 },
  { id: "dr_win5", ja: "ドラフト レジェンド", da: "ドラフトバトルで 5かい ゆうしょうした", ok: (t) => t.dv && t.dv[0] >= 5 },
  { id: "dr_perfect", ja: "ぜんしょう ゆうしょう", da: "ドラフトバトルで ぜんしょうで ゆうしょうした", ok: (t) => t.dv && t.dv[3] >= 1 },
  { id: "db_win", ja: "ダブル デビュー", da: "ダブルバトルで はじめて かった", ok: (t) => t.dw && t.dw[0] >= 1 },
  { id: "db_win10", ja: "コンボ つかい", da: "ダブルバトルに 10かい かった", ok: (t) => t.dw && t.dw[0] >= 10 },
  { id: "db_win50", ja: "ダブル マスター", da: "ダブルバトルに 50かい かった", ok: (t) => t.dw && t.dw[0] >= 50 },
  { id: "db_moon", ja: "コンボ やぶり", da: "ダブルバトルで ムーンオーブの CPUに かった", ok: (t) => t.dw && t.dw[2] >= 1 },
  { id: "tw2_5", ja: "ダブルタワー 5れんしょう", da: "ダブルの バトルタワーで 5れんしょう した", ok: (t) => t.tw2 && t.tw2.best >= 5 },
  { id: "tw2_10", ja: "ダブルタワー 10れんしょう", da: "ダブルの バトルタワーで 10れんしょう した", ok: (t) => t.tw2 && t.tw2.best >= 10 },
  { id: "rank_moon", ja: "ムーンオーブランク とうたつ", da: "ランクが ムーンオーブ に なった", ok: (t) => Bn(t.rp || 0) >= 15 },
];
const ACH_BY_ID = {};
for (const a of ACH) ACH_BY_ID[a.id] = a;

// プロフィールの追加フィールドを正規化する(W から呼ばれる)
function initFeatureData(t) {
  const ok = (s, i, a) => t.owned[s] && mn(t, s) && a.indexOf(s) === i,
    raw = Array.isArray(t.pp) ? t.pp : [];
  t.pi = Math.max(0, Math.min(2, t.pi | 0));
  t.presets = [0, 1, 2].map((k) => {
    const a = (raw[k] || []).filter(ok).slice(0, We);
    return a.length ? a : t.party.slice();
  });
  t.presets[t.pi] = t.party.slice();
  Array.isArray(t.ach) || (t.ach = []);
  t.ach = t.ach.filter((id, i, a) => ACH_BY_ID[id] && a.indexOf(id) === i);
  (!t.achEq || t.ach.indexOf(t.achEq) < 0) && (t.achEq = null);
  const sk = Array.isArray(t.sk) ? t.sk : [];
  t.sk = [0, 1, 2, 3, 4].map((i) => Number(sk[i]) || 0);
  t.lc === void 0 && (t.lc = 1);
  for (const k of ["tw", "tw2"]) {
    const tw = t[k] || {};
    t[k] = { best: Math.max(0, tw.best | 0), run: Math.max(0, tw.run | 0), boss: Math.max(0, tw.boss | 0) };
    t[k].run > t[k].best && (t[k].best = t[k].run);
  }
  // dw = ダブルバトル [かった かず, ダイヤ いじょうの CPU に かった かず, ムーンオーブの CPU に かった かず]
  const dw = Array.isArray(t.dw) ? t.dw : [];
  t.dw = [0, 1, 2].map((i) => Math.max(0, Number(dw[i]) || 0));
  const dv = Array.isArray(t.dv) ? t.dv : [];
  t.dv = [0, 1, 2, 3].map((i) => Math.max(0, Number(dv[i]) || 0));
}

// 実績の判定。新しく条件を満たしたものを獲得し、通知する
function achCheck(e) {
  const t = Ft[e];
  if (!t || t._achBusy || !t.ach || !t.sk) return;
  t._achBusy = !0;
  try {
    const got = [];
    for (const a of ACH) t.ach.indexOf(a.id) < 0 && a.ok(t) && (t.ach.push(a.id), got.push(a));
    if (got.length) {
      !t.achEq && (t.achEq = got[0].id);
      t.saveAt = api.now() + 300;
      for (const a of got) {
        p(() => Uo(e, [{ str: `しょうごう「${a.ja}」を かくとく！`, style: { color: "#facc15" } }], 3e3));
        ke(e, `しょうごう「${a.ja}」を かくとく！（ホームの「しょうごう」で そうびできる）`, "#fde68a");
      }
      G(e, S.up, 1.1);
    }
  } finally {
    t._achBusy = !1;
  }
}

// バトル結果(Sc から1回だけ呼ぶ)を戦績に反映: sk=[連勝, 最大連勝, 勝利数, ノーダメ勝利数, ぎりぎり勝利数]
function achBattle(b) {
  if (b.achDone) return;
  b.achDone = !0;
  const w = b.Fe;
  if (w < 0) return;
  for (const s of b.bot || !b.pvp ? [0] : [0, 1]) {
    const pid = ve(b, s),
      t = pid && Ft[pid];
    if (!t || !t.sk) continue;
    if (w === s) {
      const team = b.J[s],
        alive = team.filter((m) => m.hp > 0);
      (t.sk[0]++, (t.sk[1] = Math.max(t.sk[1], t.sk[0])), t.sk[2]++);
      // ダブルバトルの きろく
      b.A && t.dw && (t.dw[0]++, b.pvp || b.draft || b.tower || (dLvI(b) >= 4 && t.dw[1]++, dLvI(b) >= 5 && t.dw[2]++));
      team.every((m) => m.hp >= m.F) && t.sk[3]++;
      alive.length === 1 && alive[0].hp <= alive[0].F / 4 && t.sk[4]++;
    } else t.sk[0] = 0;
    achCheck(pid);
  }
}

// 装備中の称号(日本語名)。なければ null
function achTitle(pid) {
  const t = Ft[pid],
    a = t && t.achEq && ACH_BY_ID[t.achEq];
  return a ? a.ja : null;
}
function titleOf(b, side) {
  return b.titles ? b.titles[side] || null : side === 0 ? achTitle(b.pid) : null;
}
// 見せ合い画面・バトル開始時に使う「称号 + 名前」の表示セグメント
function nameSegs(name, title) {
  return title
    ? [
        { str: "「", b: 1, c: "#facc15", s: 0.8 },
        { str: title, b: 1, c: "#facc15", s: 0.8 },
        { str: "」 ", b: 1, c: "#facc15", s: 0.8 },
        { str: name, b: 1 },
      ]
    : [{ str: name, b: 1 }];
}
function announceTitles(c) {
  const a = titleOf(c, 0),
    b = titleOf(c, 1);
  if (!a && !b) return;
  for (const f of [0, 1]) {
    if (f === 1 && !c.pvp) continue;
    const u = ve(c, f),
      me = f === 0 ? a : b,
      op = f === 0 ? b : a;
    u && ke(u, `しょうごう：あなた「${me || "なし"}」  あいて「${op || "なし"}」`, "#fde68a");
  }
}

// ---- マイパーティ(3枠) ----
function syncPreset(t) {
  Array.isArray(t.presets) && (t.presets[t.pi || 0] = t.party.slice());
}
function partySwitch(e, k) {
  const t = W(e),
    n = T[e];
  if (!n || ie[e] || n.ct || n.homeScreen !== "box") return;
  syncPreset(t);
  t.pi = ((k % 3) + 3) % 3;
  t.party = t.presets[t.pi].filter((s, i, a) => t.owned[s] && mn(t, s) && a.indexOf(s) === i).slice(0, We);
  for (const m of t.party) Vc(e, m);
  ze(e);
  G(e, S.ok, 1.2);
  ke(
    e,
    `マイパーティ ${t.pi + 1} に きりかえた（${t.party.map((m) => j[m].name).join("、") || "からっぽ"}）`,
    "#a7f3d0",
  );
  n.homeScreen === "box" && p(() => qn(e));
  p(() => Gt(e));
  n.homeScreen === "home" && n.homeMobKey !== jt(t)[0] && p(() => jn(e));
}
function partyCycle(e) {
  partySwitch(e, (W(e).pi || 0) + 1);
}

// ---- 画面: しょうごう / 言語選択 (its モードの "title" / "lang") ----
const zw = (s) => s.split("").join("​"); // 辞書翻訳されないように ZWSP を挟む
function titleScreen(e, t, n) {
  const o = W(e),
    s = xs(n.P),
    r = Math.max(1, Math.ceil(ACH.length / Gn));
  N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1);
  B(
    s,
    "hd",
    3.75,
    9.55,
    [
      { str: "しょうごう", b: 1, c: "#facc15" },
      { str: `   ${o.ach.length}/${ACH.length}`, b: 1, c: be, s: 0.85 },
    ],
    0.34,
  );
  n.page = Math.max(0, Math.min(r - 1, n.page));
  for (let m = 0; m < Gn; m++) {
    const a = ACH[n.page * Gn + m];
    if (!a) continue;
    const x = 8.55 - (m % 6) * 0.8,
      C = m < 6 ? -0.65 : 8.25,
      has = o.ach.indexOf(a.id) >= 0,
      eq = o.achEq === a.id,
      hv = n.hov === m,
      sel = n.sel === a.id;
    (hv && N(s, "ig", C, x, 7.95, 0.74, O.glow, 1),
      N(s, "ic" + m, C, x, 7.8, 0.62, sel ? O.navy2 : eq ? O.btnOk : hv ? O.cardHi : O.move, 2, m),
      B(
        s,
        "in" + m,
        C,
        x - 0.02,
        [
          { str: eq ? "★ " : has ? "● " : "○ ", b: 1, c: has ? "#facc15" : be },
          { str: a.ja, b: 1, c: has ? (sel ? "#facc15" : de) : be },
        ],
        ae("★ " + R(e, a.ja), 0.27, 15),
      ),
      ye(s, m, C - 3.9, C + 3.9, x - 0.37, x + 0.37));
  }
  Vo(s, e, n, 3.8, 3.7, n.page, r);
  const h = n.hov >= 0 && n.hov < Gn ? ACH[n.page * Gn + n.hov] : null,
    u = h || ACH_BY_ID[n.sel];
  if ((N(s, "dp", 4.3, 2.2, 13.6, 1.8, O.navy, 1), u)) {
    const has = o.ach.indexOf(u.id) >= 0;
    (B(
      s,
      "dn",
      4.3,
      2.8,
      [
        { str: u.ja, b: 1, c: "#facc15" },
        {
          str: "   " + (has ? (o.achEq === u.id ? "そうびちゅう" : "かくとくずみ") : "みかくとく"),
          b: 1,
          c: "#c7d2fe",
          s: 0.85,
        },
      ],
      0.28,
    ),
      hn(R(e, u.da), 36, 2).forEach((d, w) =>
        B(s, "dd" + w, 4.3, 2.38 - w * 0.38, [{ str: d, b: 1 }], 0.24),
      ));
  } else
    B(
      s,
      "dd0",
      4.3,
      2.25,
      [{ str: "しょうごうを クリックで そうび（バトルの みせあいで あいてにも 見える）", b: 1, c: be }],
      0.24,
    );
  (N(s, "cl", -3.75, 0.75, 1.8, 0.56, n.hov === 300 ? O.redHi : O.te, 1, 300),
    B(s, "clt", -3.75, 0.74, [{ str: "もどる", b: 1 }], 0.26),
    ye(s, 300, -4.65, -2.85, 0.47, 1.03),
    N(s, "rm", 9.9, 0.75, 2.8, 0.6, o.achEq ? (n.hov === 311 ? O.redHi : O.te) : O.moveOff, 1, 311),
    B(s, "rmt", 9.9, 0.74, [{ str: "はずす", b: 1 }], 0.26),
    ye(s, 311, 8.4, 11.4, 0.45, 1.05));
  Cs(e, s);
}
function langScreen(e, t, n) {
  const s = xs(n.P);
  (N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1),
    B(s, "t1", 3.75, 8.7, [{ str: zw("ことばを えらんでね"), b: 1, c: "#facc15" }], 0.42),
    B(s, "t2", 3.75, 7.9, [{ str: "Choose your language", b: 1, c: "#facc15" }], 0.34));
  [
    [500, -0.15, zw("日本語")],
    [501, 7.65, "English"],
  ].forEach(([id, cx, label]) => {
    const hv = n.hov === id;
    (hv && N(s, "g" + id, cx, 4.6, 7.5, 3.1, O.glow, 0),
      N(s, "b" + id, cx, 4.6, 7.2, 2.8, hv ? O.btnHi : O.btnOk, 1, id),
      B(s, "bt" + id, cx, 4.6, [{ str: label, b: 1, c: "#fff" }], 0.62),
      ye(s, id, cx - 3.6, cx + 3.6, 3.2, 6.0));
  });
  Cs(e, s);
}
// its モード "title"/"lang" のクリック処理(eh から呼ばれる)
function featClick(e, o, s) {
  const t = W(e);
  if (o.mode === "lang") {
    if (s === 500 || s === 501) {
      (n1(e, s === 500 ? "ja" : "en"),
        (t.lc = 1),
        ze(e),
        G(e, S.ok, 1.3),
        (sr[e] = oe + 30),
        ht(e, "home"),
        Gs(e),
        p(() => jn(e)),
        Fn(e));
    }
    return;
  }
  if (o.mode === "mission") return missionClick(e, o, s);
  if (o.mode === "tower") return towerClick(e, o, s);
  if (o.mode === "draft") return draftClick(e, o, s);
  if (s === 300) {
    (ht(e, "home"), Gs(e));
    return;
  }
  if (s === 200 || s === 201) ((o.page += s === 201 ? 1 : -1), G(e, S.cursor, 1.1));
  else if (s === 311) ((t.achEq = null), ze(e), G(e, S.close, 1));
  else if (s >= 0 && s < Gn) {
    const a = ACH[o.page * Gn + s];
    a &&
      ((o.sel = a.id),
      t.ach.indexOf(a.id) >= 0
        ? ((t.achEq = t.achEq === a.id ? null : a.id), ze(e), G(e, S.ok, 1.3))
        : G(e, S.cursor, 0.6));
  }
  Si(e);
}
// 初回参加時: チュートリアルの前に 言語選択画面を出す
function langSelect(e) {
  const n = T[e];
  if (!n || !n.M || !ue(e) || n.ct || ie[e]) {
    sr[e] = oe + 40;
    return;
  }
  bi(e, "lang");
}

// ホーム画面の追加タイル(マイパーティ切替・しょうごう)。li.M から呼ばれる
function featureTiles(e) {
  const t = Ft[e.pid],
    k = (t && t.pi) || 0;
  return [
    missionTile(e.pid),
    {
      key: "party",
      label: `マイパーティ ${k + 1}`,
      xe: "Cyan Concrete",
      x0: 6,
      x1: 7,
      y0: 0,
      y1: 2,
      icon: "Iron Helmet",
      a: "クリックで ボックスを ひらく（マイパーティの きりかえは ボックスで Bキー）",
    },
    {
      key: "title",
      label: "しょうごう",
      xe: "Magenta Concrete",
      x0: 8,
      x1: 9,
      y0: 0,
      y1: 2,
      icon: "Diamond",
      a: "かくとくした しょうごうを そうびする（あいてにも 見える）",
    },
  ];
}
