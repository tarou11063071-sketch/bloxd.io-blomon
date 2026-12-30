// 24_1_draft_ui.js — ドラフトバトルの画面(its モード "draft")
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします。関数宣言のみ)
// すべての部品は Cs(UI描画)経由なので、既存のメッシュ予算(mbMesh: 1人あたり上限・退出時の全削除)の対象になる。
// 文言は drT(e, 日本語, English) で日英を直接えらぶ(動的な文字が多く、辞書の自動翻訳だと くずれるため)。ブロモン名・わざ名などは 表示時に 翻訳される。
// 状態 dr.st: pick(指名) / reveal(いっせい オープン・くじびき) / review(チーム かくにん) / bracket(たいかいひょう・しあい まち) / end(けっか)
// n.sub: null / "team"(チーム かくにん) / "table"(たいかいひょう) のオーバーレイ。ヒット番号: 300 もどる, 600-611 こうほ, 620-623 ページ/しめい, 630-633, 640-651 せってい, 660-672
const DR_PAGE = 12;

// ae(文, 大きさ, 文字数の目安) の目安は「世界の幅 ÷ 大きさ」。幅(世界座標)から換算して、必要なときだけ縮める
const drFit = (e, txt, size, w) => ae(R(e, txt), size, (w / size) * 0.95);
// 部品: ボタン(箱 + 文字 + ヒット領域)
function drBtn(e, s, n, id, x, y, w, h, label, sl, kind, size) {
  const hv = n.hov === sl,
    col = kind === "ok" ? (hv ? O.btnHi : O.btnOk) : kind === "red" ? (hv ? O.redHi : O.te) : kind === "off" ? O.moveOff : kind === "sel" ? (hv ? O.selHi : O.sel) : hv ? O.cardHi : O.card;
  N(s, id, x, y, w, h, col, 1, sl);
  B(s, id + "t", x, y - 0.01, [{ str: label, b: 1, c: kind === "off" ? be : "#fff" }], drFit(e, label, size || 0.26, w - 0.3));
  kind === "off" || ye(s, sl, x - w / 2, x + w / 2, y - h / 2, y + h / 2);
}
// 部品: 文字(1行)。str か セグメント配列
function drTx(e, s, id, x, y, segs, size, maxw, col) {
  const a = typeof segs == "string" ? [{ str: segs, b: 1, c: col || de }] : segs,
    txt = a.map((v) => v.str).join("");
  size = Math.max(size, 0.24); // 小さすぎると読めないので下限
  B(s, id, x, y, a, maxw ? drFit(e, txt, size, maxw) : size);
}
function drBack(e, s, n) {
  N(s, "cl", -3.75, 0.75, 1.8, 0.56, n.hov === 300 ? O.redHi : O.te, 1, 300);
  B(s, "clt", -3.75, 0.74, [{ str: drT(e, "もどる", "Back"), b: 1 }], 0.26);
  ye(s, 300, -4.65, -2.85, 0.47, 1.03);
}
const drTn = (e, dr, i) => (i === null || i === void 0 ? "？" : zs(e) === "ja" ? dr.teams[i].name : dr.teams[i].en);
// 1行の文字(色つき)。日英は drT で えらんだ文字を そのまま わたす
const drL = (e, s, id, x, y, text, col, size, maxw) => drTx(e, s, id, x, y, [{ str: text, b: 1, c: col }], size, maxw);
const drTypes = (k) => j[k].G.map((t) => Y[t].name).join("・");

// ===================== 入口 =====================
function draftScreen(e, t, n) {
  const dr = t.dr,
    s = xs(n.P);
  N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1);
  if (!dr) return drSetupView(e, t, n, s);
  if (n.sub === "board") return drBoardView(e, t, n, s, dr);
  if (n.sub === "team") return drTeamView(e, t, n, s, dr);
  if (n.sub === "table" || dr.st === "bracket") return drBracketView(e, t, n, s, dr);
  if (dr.st === "pick") return drPickView(e, t, n, s, dr);
  if (dr.st === "reveal") return drRevealView(e, t, n, s, dr);
  if (dr.st === "review") return drTeamView(e, t, n, s, dr);
  return drEndView(e, t, n, s, dr);
}

// ===================== 大会形式の せんたく =====================
function drSetupView(e, t, n, s) {
  const pf = W(e),
    dv = pf.dv || [0, 0, 0, 0],
    lsz = n.lsz || 4;
  drL(e, s, "hd", 3.75, 9.55, drT(e, "ドラフトバトル", "Draft Battle"), "#facc15", 0.38);
  drL(e, s, "sub", 3.75, 8.95, drT(e, "ひとりよう：ドラフトで チームを つくって たいかいで ゆうしょうを めざせ！", "Solo mode: draft your team and fight for the tournament title!"), be, 0.22, 16.5);
  DR_FMT.forEach((f, i) => {
    const x = i % 2 ? 8.05 : -0.55,
      y = i < 2 ? 7.35 : 4.65,
      sz = f.sizes.length > 1 ? lsz : f.sizes[0],
      hv = n.hov === 640 + i;
    N(s, "c" + i, x, y, 8.2, 2.4, hv ? O.cardHi : O.move, 1, 640 + i);
    drL(e, s, "n" + i, x, y + 0.78, drT(e, f.ja, f.en), "#facc15", 0.32, 7.6);
    drL(e, s, "a" + i, x, y + 0.2, drT(e, f.a, f.ae), be, 0.21, 7.6);
    drL(e, s, "z" + i, x, y - 0.38, drT(e, `1チーム ${sz}たい（ごうけい ${f.teams * sz}たい）`, `${sz} Bromon per team (${f.teams * sz} in total)`), de, 0.23, 7.6);
    drL(e, s, "g" + i, x, y - 0.9, drT(e, `▶ スタート　ゆうしょう ${f.rw.W}コイン`, `▶ Start   Champion prize: ${f.rw.W} coins`), "#fc1", 0.22, 7.6);
    ye(s, 640 + i, x - 4.1, x + 4.1, y - 1.2, y + 1.2);
  });
  drL(e, s, "lz", 0.6, 2.75, drT(e, "リーグせんの 1チームの たいすう：", "League team size:"), be, 0.24, 8);
  drBtn(e, s, n, "z4", 6.1, 2.75, 1.9, 0.7, drT(e, "4たい", "4"), 650, lsz === 4 ? "sel" : "def");
  drBtn(e, s, n, "z6", 8.3, 2.75, 1.9, 0.7, drT(e, "6たい", "6"), 651, lsz === 6 ? "sel" : "def");
  drL(e, s, "ld", 0.6, 1.95, drT(e, "バトルの しゅるい：", "Battle type:"), be, 0.24, 8);
  drBtn(e, s, n, "d1", 6.1, 1.95, 1.9, 0.7, drT(e, "シングル", "Singles"), 652, n.ddb ? "def" : "sel", 0.22);
  drBtn(e, s, n, "d2", 8.3, 1.95, 1.9, 0.7, drT(e, "ダブル", "Doubles"), 653, n.ddb ? "sel" : "def", 0.22);
  drL(e, s, "st", 3.75, 1.25, drT(e, `ゆうしょう ${dv[0]}かい　じゅんゆうしょう ${dv[1]}かい　かんそう ${dv[2]}かい`, `Titles: ${dv[0]}   Runner-up: ${dv[1]}   Completed: ${dv[2]}`), "#a7f3d0", 0.24, 16);
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== 指名画面 =====================
function drPickView(e, t, n, s, dr) {
  const pool = dr.pool,
    pages = Math.max(1, Math.ceil(pool.length / DR_PAGE));
  n.page = Math.max(0, Math.min(pages - 1, n.page || 0));
  (!dr.cur || pool.indexOf(dr.cur) < 0) && (dr.cur = pool[n.page * DR_PAGE] || pool[0]);
  const re = dr.pass > 0;
  drL(e, s, "hd", 0.7, 9.6, re ? drT(e, "はずれ しめい！ のこりから えらびなおそう", "Lottery lost! Pick again from the rest") : drT(e, `ドラフト かいぎ　だい ${dr.rd + 1} じゅんめ / ぜんぶで ${dr.size} じゅんめ`, `Draft Meeting   Round ${dr.rd + 1} of ${dr.size}`), "#facc15", 0.3, 11.8);
  drL(e, s, "sub", 0.7, 9.0, drT(e, `こうほ ${pool.length}たい　あなたの チーム ${dr.teams[0].mons.length}/${dr.size}たい　えらぶと もちもの・わざも わかる`, `${pool.length} candidates   Your team ${dr.teams[0].mons.length}/${dr.size}   Each one's ability, item and moves are shown`), be, 0.2, 11.8);
  for (let i = 0; i < DR_PAGE; i++) {
    const k = pool[n.page * DR_PAGE + i];
    if (!k) continue;
    const x = -2.9 + (i % 3) * 3.8,
      y = 8.3 - Math.floor(i / 3) * 1.05,
      sel = dr.cur === k,
      hv = n.hov === 600 + i;
    N(s, "c" + i, x, y, 3.7, 0.9, sel ? (hv ? O.selHi : O.sel) : hv ? O.cardHi : O.card, 1, 600 + i);
    drTx(e, s, "c" + i + "t", x, y - 0.01, [{ str: j[k].name, b: 1, c: DR_RC[DR_RAR[j[k].W]] }], 0.27, 3.4);
    ye(s, 600 + i, x - 1.85, x + 1.85, y - 0.45, y + 0.45);
  }
  drBtn(e, s, n, "pv", -2.9, 4.0, 3.7, 0.8, drT(e, "◀ まえの ページ", "◀ Prev page"), 620, pages > 1 ? "def" : "off", 0.24);
  drTx(e, s, "pg", 0.9, 4.0, [{ str: `${n.page + 1} / ${pages}`, b: 1 }], 0.28);
  drBtn(e, s, n, "nx", 4.7, 4.0, 3.7, 0.8, drT(e, "つぎの ページ ▶", "Next page ▶"), 621, pages > 1 ? "def" : "off", 0.24);
  const cur = dr.cur;
  drBtn(e, s, n, "ok", 0.9, 2.95, 7.6, 1.0, cur ? drT(e, `この ブロモンを しめい！：${j[cur].name}`, `Nominate: ${j[cur].name}`) : drT(e, "ブロモンを えらんでね", "Choose a Bromon"), 622, cur ? "ok" : "off", 0.28);
  drBtn(e, s, n, "au", -2.9, 1.8, 3.7, 0.7, drT(e, "おまかせ しめい", "Auto pick"), 623, "def", 0.23);
  drBtn(e, s, n, "tm", 0.9, 1.8, 3.7, 0.7, drT(e, "ぜんチームの しめい", "All teams' picks"), 630, "def", 0.23);
  drBtn(e, s, n, "rt", 4.7, 1.8, 3.7, 0.7, n.rtc ? drT(e, "ほんとうに リタイア？", "Really retire?") : drT(e, "リタイア", "Retire"), 632, "red", 0.23);
  // くわしい せつめい
  N(s, "dp", 9.65, 5.2, 5.6, 9.0, O.navy, 0);
  if (cur) {
    const sp = j[cur],
      b = sp.base,
      bst = drBst(cur);
    drTx(e, s, "dn", 9.65, 9.4, [{ str: sp.name, b: 1, c: DR_RC[DR_RAR[sp.W]] }], 0.34, 5.2);
    Ps(s, "fig", cur, 9.65, 6.35, 2.1); // (x, 足もとの y, たかさ)
    drL(e, s, "dt", 9.65, 5.85, drT(e, `タイプ：${drTypes(cur)}`, `Type: ${drTypes(cur)}`), de, 0.25, 5.2);
    drL(e, s, "dw", 9.65, 5.3, drT(e, `${sp.W}　ごうけい ${bst}`, `${sp.W}   Total ${bst}`), DR_RC[DR_RAR[sp.W]], 0.24, 5.2);
    drL(e, s, "s1", 9.65, 4.7, drT(e, `HP ${b.hp}　こうげき ${b.atk}　ぼうぎょ ${b.def}`, `HP ${b.hp}   Atk ${b.atk}   Def ${b.def}`), "#fb923c", 0.22, 5.2);
    drL(e, s, "s2", 9.65, 4.2, drT(e, `とくこう ${b.spa}　とくぼう ${b.spd}　すばやさ ${b.spe}`, `SpA ${b.spa}   SpD ${b.spd}   Spe ${b.spe}`), "#60a5fa", 0.22, 5.2);
    // 型は さいしょから きまっている: とくせい・もちもの・わざ・努力値を みて えらぶ(型の名前は だしない)
    const f = drSetInfo(e, { key: cur, si: dr.sets[cur] });
    drL(e, s, "ab", 9.65, 3.65, drT(e, `とくせい：${f.ab}`, `Ability: ${f.ab}`), de, 0.25, 5.2);
    drL(e, s, "it", 9.65, 3.15, drT(e, `もちもの：${f.item}　${f.nat}`, `Item: ${f.item}   ${f.nat}`), de, 0.25, 5.2);
    drL(e, s, "m1", 9.65, 2.55, drT(e, `わざ：${f.moves[0]} / ${f.moves[1]}`, `Moves: ${f.moves[0]} / ${f.moves[1]}`), "#bfdbfe", 0.25, 5.2);
    drL(e, s, "m2", 9.65, 2.1, `${f.moves[2]} / ${f.moves[3]}`, "#bfdbfe", 0.25, 5.2);
    drL(e, s, "ev", 9.65, 1.55, drEvText(e, f.ev), be, 0.22, 5.2);
    drL(e, s, "ht", 9.65, 1.0, drT(e, "ほかの チームと かぶったら くじびき！", "If another team picks it too: lottery!"), "#facc15", 0.22, 5.2);
  } else drL(e, s, "dn", 9.65, 5.2, drT(e, "ブロモンを えらぶと くわしく 見られる", "Select a Bromon to see details"), be, 0.24, 5.2);
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== いっせい オープン・くじびき =====================
function drRevealView(e, t, n, s, dr) {
  const rv = dr.rev,
    st = dr.rstep,
    lt = dr.lot,
    done = st >= rv.max && !(lt && !lt.done);
  if (lt && !lt.done && st >= rv.rows[lt.ri].at) return drLotView(e, t, n, s, dr, lt);
  drL(e, s, "hd", 3.75, 9.6, drT(e, `いっせい しめい オープン！　だい ${dr.rd + 1} じゅんめ${dr.pass > 1 ? "（はずれ しめい）" : ""}`, `All nominations revealed!   Round ${dr.rd + 1}${dr.pass > 1 ? " (re-pick)" : ""}`), "#facc15", 0.3, 16);
  rv.rows.forEach((r, i) => {
    if (st < r.at) return;
    const y = 8.65 - i * 0.92,
      spin = r.len > 1 && st < r.at + r.len - 1,
      mine = r.ts.indexOf(0) >= 0;
    N(s, "r" + i, 3.75, y, 16.6, 0.8, mine ? O.navy2 : O.move, 1);
    drTx(e, s, "k" + i, -1.2, y - 0.01, [{ str: j[r.key].name, b: 1, c: DR_RC[DR_RAR[j[r.key].W]] }], 0.26, 4.2);
    drL(e, s, "m" + i, 4.0, y - 0.01, r.ts.map((x) => drTn(e, dr, x)).join(" / "), mine ? "#86efac" : de, 0.21, 6.4);
    drTx(
      e,
      s,
      "w" + i,
      9.9,
      y - 0.01,
      spin
        ? [{ str: drT(e, `くじびき… ${drTn(e, dr, r.ts[st % r.ts.length])}`, `Drawing… ${drTn(e, dr, r.ts[st % r.ts.length])}`), b: 1, c: "#fde68a" }]
        : r.ts.length > 1
          ? [{ str: drT(e, `当選 → ${drTn(e, dr, r.win)}`, `Won → ${drTn(e, dr, r.win)}`), b: 1, c: r.win === 0 ? "#86efac" : "#facc15" }]
          : [{ str: drT(e, `かくてい → ${drTn(e, dr, r.win)}`, `Secured → ${drTn(e, dr, r.win)}`), b: 1, c: r.win === 0 ? "#86efac" : de }],
      0.21,
      4.6,
    );
  });
  if (done) {
    const row = rv.rows.find((r) => r.ts.indexOf(0) >= 0),
      msg = !row
        ? drT(e, "あなたは この ラウンド しめい なし（ほかの チームの はずれ しめい）", "You have no nomination this pass (other teams are re-picking)")
        : row.win === 0
          ? drT(e, `あなたは ${j[row.key].name} を かくとく！`, `You got ${j[row.key].name}!`)
          : drT(e, `くじびきに はずれた… ${j[row.key].name} は ${drTn(e, dr, row.win)} へ`, `Lost the lottery… ${j[row.key].name} goes to ${drTn(e, dr, row.win)}`);
    drL(e, s, "ms", 3.75, 2.85, msg, row && row.win === 0 ? "#86efac" : "#fca5a5", 0.28, 16);
  }
  const need = dr.need.length > 0,
    label = !done
      ? drT(e, "スキップ", "Skip")
      : need
        ? dr.need.indexOf(0) >= 0
          ? drT(e, "つぎへ（はずれ しめいを する）", "Next (pick again)")
          : drT(e, "つぎへ（ほかの チームの はずれ しめい）", "Next (other teams re-pick)")
        : dr.rd + 1 >= dr.size
          ? drT(e, "ドラフト しゅうりょう！ チームを かくにん", "Draft complete! Check your team")
          : drT(e, "つぎの じゅんめへ", "Next round");
  drBtn(e, s, n, "nx", 3.75, 1.7, 9.6, 1.0, label, 633, "ok", 0.3);
  drBtn(e, s, n, "tm", 10.3, 0.75, 3.6, 0.7, drT(e, "ぜんチームの しめい", "All teams' picks"), 630, "def", 0.23);
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== くじびき(プレイヤーが ふだを えらぶ) =====================
// 競合した チームの かずだけ ふだが ふせてある。「あたり」は 1まい。プレイヤーが 1まい えらび、のこりの ふだは ほかの チームに くばられる
function drLotView(e, t, n, s, dr, lt) {
  const row = dr.rev.rows[lt.ri],
    nm = j[row.key].name,
    picked = lt.pick !== null,
    cw = Math.min(2.1, 16.2 / lt.n - 0.15),
    x0 = 3.75 - ((lt.n - 1) * (cw + 0.15)) / 2;
  drL(e, s, "hd", 3.75, 9.55, drT(e, "くじびき！", "Lottery!"), "#facc15", 0.4);
  drL(e, s, "sb", 3.75, 8.8, drT(e, `${nm} を ほしがっている チームが ${lt.n}チーム！ ふだを 1まい えらんでね`, `${lt.n} teams want ${nm}! Pick one card`), de, 0.28, 16);
  drL(e, s, "sc", 3.75, 8.2, row.ts.map((x) => drTn(e, dr, x)).join(" / "), be, 0.24, 16);
  drL(e, s, "sd", 3.75, 7.65, drT(e, "あたりの ふだは 1まいだけ。ひいた チームが ゲット！", "Only one card is the winner. That team gets it!"), "#fde68a", 0.24, 16);
  for (let i = 0; i < lt.n; i++) {
    const x = x0 + i * (cw + 0.15),
      y = 5.3,
      hv = n.hov === 690 + i;
    if (!picked) {
      N(s, "k" + i, x, y, cw, 2.6, hv ? O.selHi : O.sel, 1, 690 + i);
      drL(e, s, "kt" + i, x, y + 0.2, "?", "#fff", 0.7);
      drL(e, s, "kn" + i, x, y - 0.8, `${i + 1}`, be, 0.3);
      ye(s, 690 + i, x - cw / 2, x + cw / 2, y - 1.3, y + 1.3);
    } else {
      const hit = i === lt.hit,
        mine = i === lt.pick;
      N(s, "k" + i, x, y, cw, 2.6, hit ? O.btnOk : mine ? O.te : O.moveOff, 1);
      drL(e, s, "kt" + i, x, y + 0.25, hit ? drT(e, "あたり！", "Winner!") : drT(e, "はずれ", "Miss"), hit ? "#fde047" : "#cbd5e1", hit ? 0.3 : 0.26, cw - 0.1);
      drL(e, s, "kn" + i, x, y - 0.55, drTn(e, dr, lt.hold[i]), lt.hold[i] === 0 ? "#86efac" : "#fff", 0.24, cw - 0.1);
    }
  }
  if (picked) {
    const win = row.win === 0;
    drL(e, s, "rs", 3.75, 3.0, win ? drT(e, `あたり！ ${nm} は あなたの チームに！`, `You won! ${nm} joins your team!`) : drT(e, `はずれ… ${nm} は ${drTn(e, dr, row.win)} へ`, `Missed… ${nm} goes to ${drTn(e, dr, row.win)}`), win ? "#86efac" : "#fca5a5", 0.32, 16);
    drBtn(e, s, n, "ct", 3.75, 1.7, 7.6, 1.0, drT(e, "つづける", "Continue"), 698, "ok", 0.3);
  }
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== ぜんチームの しめい いちらん =====================
// いつでも ひらける。ぜんチームの かくてい ずみの しめい(とった じゅん)が みえる。チームを おすと くわしい かたも みられる
function drBoardView(e, t, n, s, dr) {
  const cols = dr.size,
    cw = Math.min(2.4, 11.6 / cols),
    nrow = dr.teams.length,
    dy = Math.min(0.95, 6.9 / nrow);
  drL(e, s, "hd", 3.75, 9.75, drT(e, `ぜんチームの しめい（のこり こうほ ${dr.pool.length}たい）`, `All teams' picks (${dr.pool.length} candidates left)`), "#facc15", 0.3, 16);
  dr.teams.forEach((tm, i) => {
    const y = 8.9 - i * dy,
      hv = n.hov === 700 + i;
    N(s, "b" + i, 3.75, y, 16.8, dy - 0.1, i === 0 ? O.navy2 : hv ? O.cardHi : O.move, 1, 700 + i);
    drL(e, s, "bn" + i, -1.4, y - 0.01, drTn(e, dr, i), i === 0 ? "#86efac" : "#facc15", 0.26, 3.6);
    tm.mons.forEach((m, c) => {
      const sp = j[m.key];
      drL(e, s, `bm${i}_${c}`, 1.35 + cw * (c + 0.5), y - 0.01, sp.name, DR_RC[DR_RAR[sp.W]], 0.24, cw - 0.1);
    });
    ye(s, 700 + i, -3.5, -0.0, y - dy / 2, y + dy / 2);
  });
  drL(e, s, "tp", 3.75, 1.3, drT(e, "チームの なまえを おすと、ぜんぶの たいの わざ・もちものを みられる", "Tap a team to see every Bromon's moves and item"), be, 0.22, 16);
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== チーム かくにん(型・わざ・とくせい・もちもの・努力値) =====================
function drTeamView(e, t, n, s, dr) {
  const review = dr.st === "review" && !n.sub,
    vi = dr.view || 0,
    tm = dr.teams[vi],
    sz = dr.size;
  drL(e, s, "hd", 3.75, 9.6, `${drTn(e, dr, vi)}　(${tm.mons.length}/${sz})`, vi === 0 ? "#86efac" : "#facc15", 0.32, 9);
  drBtn(e, s, n, "pv", -2.2, 9.6, 2.6, 0.7, drT(e, "◀ まえ", "◀ Prev"), 660, "def", 0.24);
  drBtn(e, s, n, "nx", 9.7, 9.6, 2.6, 0.7, drT(e, "つぎ ▶", "Next ▶"), 661, "def", 0.24);
  tm.mons.forEach((m, i) => {
    const x = i % 2 ? 8.15 : -0.65,
      y = 7.6 - Math.floor(i / 2) * 2.5,
      sp = j[m.key],
      f = drSetInfo(e, m);
    N(s, "c" + i, x, y, 8.5, 2.35, O.move, 1);
    drTx(e, s, "n" + i, x, y + 0.85, [{ str: sp.name, b: 1, c: DR_RC[DR_RAR[sp.W]] }, { str: `　【${f.set}】`, b: 1, c: "#facc15" }], 0.27, 8);
    drL(e, s, "a" + i, x, y + 0.42, drT(e, `とくせい：${f.ab}　もちもの：${f.item}　${f.nat}`, `Ability: ${f.ab}   Item: ${f.item}   ${f.nat}`), de, 0.24, 8);
    drL(e, s, "m" + i, x, y - 0.06, drT(e, `わざ：${f.moves[0]} / ${f.moves[1]}`, `Moves: ${f.moves[0]} / ${f.moves[1]}`), "#bfdbfe", 0.24, 8);
    drL(e, s, "n2" + i, x, y - 0.45, `${f.moves[2]} / ${f.moves[3]}`, "#bfdbfe", 0.24, 8);
    drL(e, s, "e" + i, x, y - 0.86, drT(e, `のうりょくポイント：${drEvText(e, f.ev)}`, `Stat points: ${drEvText(e, f.ev)}`), be, 0.22, 8);
  });
  tm.mons.length || drL(e, s, "no", 3.75, 5.2, drT(e, "まだ ブロモンが いません", "No Bromon yet"), be, 0.28);
  if (review) {
    drL(e, s, "tip", 3.75, 1.75, drT(e, "ドラフト しゅうりょう！ ぜんぶの チームを かくにんして たいかいへ すすもう", "Draft complete! Check every team, then head to the tournament"), "#a7f3d0", 0.22, 14);
    drBtn(e, s, n, "go", 6.2, 0.75, 7.6, 0.9, drT(e, "たいかいを はじめる！", "Start the tournament!"), 672, "ok", 0.3);
  }
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== たいかいひょう / リーグひょう =====================
function drMatchBox(e, s, dr, id, x, y, m, w, pend) {
  const me = m && (m.a === 0 || m.b === 0);
  N(s, id, x, y, w, 1.5, me && pend ? O.navy2 : O.move, 1);
  [m && m.a, m && m.b].forEach((ti, k) => {
    const nm = drTn(e, dr, ti),
      won = m && m.w !== null && m.w === ti,
      col = ti === null || ti === void 0 ? "#94a3b8" : ti === 0 && !(m.w !== null && m.w !== 0) ? (won ? "#facc15" : "#86efac") : won ? "#facc15" : m.w !== null ? "#94a3b8" : "#ffffff";
    drL(e, s, id + k, x, y + (k ? -0.36 : 0.36), (won ? "★ " : "") + nm, col, 0.23, w - 0.4);
  });
}
function drBracketView(e, t, n, s, dr) {
  const f = DR_FMT[dr.f],
    names = drStageNames(dr),
    ended = dr.st === "end",
    pm = dr.pm;
  drL(e, s, "hd", 3.75, 9.7, drT(e, `たいかいひょう：${f.ja}`, `Bracket: ${f.en}`), "#facc15", 0.3, 15);
  if (f.type === "tour") {
    const cols = names.length === 3 ? [-1.2, 3.75, 8.7] : [0.8, 6.7],
      ys = names.length === 3 ? [[8.2, 6.5, 4.8, 3.1], [7.35, 3.95], [5.65]] : [[7.6, 4.2], [5.9]];
    names.forEach((nm, si) => {
      drL(e, s, "sl" + si, cols[si], 9.2, drStg(e, nm), be, 0.22, 4);
      ys[si].forEach((y, k) => {
        const m = dr.stages[si] && dr.stages[si][k];
        drMatchBox(e, s, dr, `m${si}_${k}`, cols[si], y, m, 4.3, pm && m === pm);
      });
    });
  } else {
    const blocks = f.type === "lg1" ? [0] : [0, 1];
    blocks.forEach((bl, bi) => {
      const y0 = f.type === "lg1" ? 8.2 : bi ? 4.6 : 8.0,
        tb = drTable(dr, bl);
      drL(e, s, "bt" + bl, 0.4, y0 + 0.85, f.type === "lg1" ? drT(e, "リーグ ひょう", "League table") : bl ? drT(e, "Bブロック", "Block B") : drT(e, "Aブロック", "Block A"), be, 0.22);
      tb.forEach((r, i) => {
        const y = y0 - i * 0.95;
        N(s, `tr${bl}_${i}`, 0.4, y, 8.8, 0.82, r.t === 0 ? O.navy2 : O.move, 1);
        drL(e, s, `tn${bl}_${i}`, -1.45, y - 0.01, drT(e, `${i + 1}い  ${drTn(e, dr, r.t)}`, `${i + 1}. ${drTn(e, dr, r.t)}`), i === 0 ? "#facc15" : r.t === 0 ? "#86efac" : de, 0.24, 5.4);
        drL(e, s, `tw${bl}_${i}`, 3.3, y - 0.01, drT(e, `${r.w}しょう ${r.l}はい　のこり ${r.d >= 0 ? "+" : ""}${r.d}`, `${r.w}W ${r.l}L   Left ${r.d >= 0 ? "+" : ""}${r.d}`), be, 0.21, 3.6);
      });
    });
    let line = 0;
    dr.stages.forEach((st, si) =>
      st.forEach((m) => {
        const y = 8.9 - line * 0.78,
          me = m.a === 0 || m.b === 0,
          res = m.w === null ? drT(e, "まだ", "Pending") : drT(e, `${drTn(e, dr, m.w)} の かち`, `${drTn(e, dr, m.w)} won`);
        line++;
        N(s, `lm${line}`, 9.0, y, 6.6, 0.68, me && m.w === null ? O.navy2 : O.move, 1);
        drL(e, s, `lt${line}`, 9.0, y - 0.01, `${drStg(e, m.fin ? "決勝" : names[si])}  ${drTn(e, dr, m.a)} vs ${drTn(e, dr, m.b)}  → ${res}`, m.w === null ? de : m.w === 0 ? "#86efac" : be, 0.17, 6.2);
      }),
    );
  }
  if (ended) {
    const r = dr.res;
    drL(e, s, "inf", 3.75, 1.85, drT(e, `さいしゅうけっか：${drPlace(e, r.code)}`, `Final result: ${drPlace(e, r.code)}`), r.code === "W" ? "#facc15" : "#a7f3d0", 0.3, 14);
  } else if (pm) {
    const oi = pm.a === 0 ? pm.b : pm.a;
    drL(e, s, "inf", 3.75, 1.85, drT(e, `つぎの しあい：${drStageLabel(dr)}　vs ${drTn(e, dr, oi)}`, `Next match: ${drStg(e, drStageLabel(dr))}  vs ${drTn(e, dr, oi)}`), "#facc15", 0.28, 14);
    drBtn(e, s, n, "go", 8.4, 0.75, 6.4, 0.9, drT(e, "しあい かいし！", "Start match!"), 670, "ok", 0.3);
  }
  drBtn(e, s, n, "tm", -0.2, 0.75, 3.4, 0.7, drT(e, "ぜんチームの しめい", "All teams' picks"), 630, "def", 0.23);
  if (!ended) drBtn(e, s, n, "rt", 3.35, 0.75, 3.4, 0.7, n.rtc ? drT(e, "ほんとうに リタイア？", "Really retire?") : drT(e, "リタイア", "Retire"), 632, "red", 0.22);
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== けっか =====================
function drEndView(e, t, n, s, dr) {
  const r = dr.res || { code: "Q", coins: 0, wins: 0, games: 0 },
    win = r.code === "W";
  drL(e, s, "hd", 3.75, 9.4, win ? drT(e, "ゆうしょう！！ おめでとう！", "Champion!! Congratulations!") : drT(e, "たいかい しゅうりょう", "Tournament over"), win ? "#facc15" : "#e2e8f0", 0.42, 15);
  drTx(e, s, "p", 3.75, 7.7, [{ str: drPlace(e, r.code), b: 1, c: win ? "#facc15" : "#a7f3d0", s: 1.6 }], 0.42);
  drL(e, s, "f", 3.75, 6.3, drT(e, DR_FMT[dr.f].ja, DR_FMT[dr.f].en), be, 0.26, 14);
  drL(e, s, "w", 3.75, 5.5, drT(e, `あなたの せいせき：${r.games}しあい ${r.wins}しょう${r.perfect ? "（ぜんしょう ゆうしょう！）" : ""}`, `Your record: ${r.wins} wins in ${r.games} matches${r.perfect ? " (perfect run!)" : ""}`), de, 0.27, 14);
  drL(e, s, "c", 3.75, 4.6, drT(e, `じゅんいの ほうしゅう：${r.coins}コイン`, `Placement prize: ${r.coins} coins`), "#fc1", 0.3, 14);
  drBtn(e, s, n, "ag", 3.75, 3.0, 8.4, 1.0, drT(e, "もういちど あそぶ（かたちを えらびなおし）", "Play again (choose a format)"), 680, "ok", 0.27);
  drBtn(e, s, n, "tb", 0.2, 1.7, 4.6, 0.8, drT(e, "たいかいひょう", "Bracket"), 631, "def", 0.24);
  drBtn(e, s, n, "tm", 7.4, 1.7, 4.6, 0.8, drT(e, "ぜんチームの しめい", "All teams' picks"), 630, "def", 0.24);
  drBack(e, s, n);
  Cs(e, s);
}

// ===================== クリック処理(featClick から) =====================
function draftClick(e, o, s) {
  const t = T[e],
    dr = t && t.dr,
    pf = W(e);
  if (s === 300) {
    if (o.sub === "team" && o.fromBoard) return ((o.sub = "board"), (o.fromBoard = !1), Si(e));
    if (o.sub) return ((o.sub = null), (o.rtc = !1), Si(e));
    return (ht(e, "home"), Gs(e), Fn(e));
  }
  if (!dr) {
    if (s >= 650 && s <= 651) ((o.lsz = s === 650 ? 4 : 6), G(e, S.cursor, 1.1));
    else if (s === 652 || s === 653) ((o.ddb = s - 652), G(e, S.cursor, 1.1));
    else if (s >= 640 && s <= 643) {
      if (pf.tut !== 1) ke(e, drT(e, "チュートリアルが おわってから ちょうせんしてね", "Finish the tutorial first"), "#f87171");
      else {
        const f = DR_FMT[s - 640];
        ((t.dr = drNew(s - 640, f.sizes.length > 1 ? o.lsz || 4 : f.sizes[0], o.ddb)), (o.page = 0), (o.sub = null), G(e, S.ok, 1.2));
      }
    } else G(e, S.cursor, 0.8);
    return Si(e);
  }
  if (s === 632) {
    if (o.rtc) {
      (drRetire(e), (o.rtc = !1), (o.sub = null), G(e, S.close, 1), ke(e, drT(e, "ドラフトバトルを リタイアした", "You retired from the Draft Battle"), "#cbd5e1"));
    } else ((o.rtc = !0), G(e, S.cursor, 0.8));
    return Si(e);
  }
  o.rtc = !1;
  if (s >= 600 && s < 600 + DR_PAGE && dr.st === "pick") {
    const k = dr.pool[(o.page || 0) * DR_PAGE + (s - 600)];
    k && ((dr.cur = k), G(e, S.cursor, 1.2));
  } else if (s === 620 || s === 621) ((o.page = Math.max(0, (o.page || 0) + (s === 621 ? 1 : -1))), G(e, S.cursor, 1.1));
  else if (s === 622 && dr.st === "pick" && dr.cur) {
    drPlayerPick(dr, dr.cur) ? (G(e, S.ok, 1.2), (o.page = 0)) : G(e, S.cursor, 0.6);
  } else if (s === 623 && dr.st === "pick") ((dr.cur = drCpuPick(dr, 0)), (o.page = Math.floor(dr.pool.indexOf(dr.cur) / DR_PAGE)), G(e, S.cursor, 1.2));
  else if (s === 630) ((o.sub = "board"), (o.fromBoard = !1), G(e, S.click, 1.1));
  else if (s >= 700 && s < 700 + dr.n && o.sub === "board") ((dr.view = s - 700), (o.sub = "team"), (o.fromBoard = !0), G(e, S.click, 1.1));
  else if (s >= 690 && s < 698 && dr.lot && dr.lot.pick === null) drLotPick(dr, s - 690) ? G(e, S.ok, 1.3) : G(e, S.cursor, 0.7);
  else if (s === 698 && dr.lot && dr.lot.pick !== null && !dr.lot.done) ((dr.lot.done = !0), G(e, S.click, 1.1));
  else if (s === 631) ((o.sub = "table"), G(e, S.click, 1.1));
  else if (s === 633 && dr.st === "reveal") {
    const lt = dr.lot,
      stop = lt && !lt.done ? dr.rev.rows[lt.ri].at : dr.rev.max; // くじびきが のこっていれば そこまで
    dr.rstep < stop ? ((dr.rstep = stop), G(e, S.cursor, 1)) : dr.rstep >= dr.rev.max && !(lt && !lt.done) && (drNextAfterReveal(dr), (o.page = 0), G(e, S.click, 1.1));
  } else if (s === 660 || s === 661) ((dr.view = (((dr.view || 0) + (s === 661 ? 1 : -1)) % dr.n + dr.n) % dr.n), G(e, S.cursor, 1.1));
  else if (s === 670 && dr.st === "bracket") {
    G(e, S.ok, 1.2);
    return draftStart(e);
  } else if (s === 672 && dr.st === "review") (drStartTournament(dr, e), (o.sub = null), G(e, S.ok, 1.3));
  else if (s === 680) (delete t.dr, (o.sub = null), G(e, S.ok, 1));
  else G(e, S.cursor, 0.7);
  Si(e);
}
