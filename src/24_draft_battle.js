// 24_draft_battle.js — ドラフトバトル(1人用: ドラフト会議 → 大会(トーナメント/リーグ戦))のロジック
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします。関数宣言+定数テーブルのみ)
// 型データは 24_0_draft_sets.js の DR_SETS、画面は 24_1_draft_ui.js。状態は T[pid].dr(メモリのみ。退出で破棄)。
// 保存データ(15_battle_setup_end.js の Xu / e1): dv=[ゆうしょう数, じゅんゆうしょう数, かんそう数, ぜんしょう ゆうしょう数]
// バトルは towerStart と同じ _r/Ta で作る(終了時の全削除・メッシュ予算は共通)。画面は its モード "draft"。

// ===================== 形式 =====================
// type: tour=トーナメント lg1=1ブロック総当たり lg2=2ブロック総当たり+決勝 / sizes=1チームの人数の候補
const DR_FMT = [
  { id: "t8", type: "tour", teams: 8, sizes: [4], ja: "8チーム トーナメント", en: "8-Team Tournament", a: "準々決勝 → 準決勝 → 決勝", ae: "Quarterfinals → Semifinals → Final", rw: { W: 3000, R: 1500, S: 700, Q: 300 } },
  { id: "t4", type: "tour", teams: 4, sizes: [6], ja: "4チーム トーナメント", en: "4-Team Tournament", a: "準決勝 → 決勝", ae: "Semifinals → Final", rw: { W: 2000, R: 900, S: 350 } },
  { id: "l6", type: "lg2", teams: 6, sizes: [4, 6], ja: "6チーム リーグ ＆ 決勝", en: "6-Team League & Final", a: "3チーム×2ブロックで そうあたり → 1いどうしで 決勝", ae: "Two round-robin blocks of 3 → block winners meet in the Final", rw: { W: 2600, R: 1300, L2: 500, L3: 250 } },
  { id: "l3", type: "lg1", teams: 3, sizes: [4, 6], ja: "3チーム リーグせん", en: "3-Team League", a: "そうあたりで しょうりすう 1いが ゆうしょう", ae: "Round-robin: most wins is the champion", rw: { W: 1500, R: 700, L3: 300 } },
];
for (const f of DR_FMT) for (const k in f.rw) f.rw[k] *= 3; // 大会の 順位ほうしゅうも 3ばい
const DR_WIN_COIN = 80, // 1しょうごと(バトル終了時に Sc が加算)。大会の順位ほうしゅうは drFinish で別に もらえる
  DR_LOSE_COIN = 20;
const DR_RAR = { 一般: 0, "600族": 1, 準伝説: 2, 禁止伝説: 3 },
  DR_RC = ["#ffffff", "#7dd3fc", "#c4b5fd", "#facc15"];
const DR_CPU = [["ゴールド ナイツ", "Gold Knights"], ["ムーン ウルブズ", "Moon Wolves"], ["フロスト ファング", "Frost Fangs"], ["ストーン ベアーズ", "Stone Bears"], ["ファイア ホーンズ", "Fire Horns"], ["ミスト ゴースツ", "Mist Ghosts"], ["アイアン ガーズ", "Iron Guards"]];
// ドラフトの画面・メッセージは 動的な文字が多いので、日本語/English を drT で 直接えらぶ(辞書 16_0_i18n_extra は つかわない)
const drT = (e, ja, en) => (zs(e) === "ja" ? ja : en);
const DR_PLACE = { W: ["優勝", "Champion"], R: ["準優勝", "Runner-up"], S: ["ベスト4", "Top 4"], Q: ["ベスト8", "Top 8"], L2: ["リーグ 2い", "League 2nd"], L3: ["リーグ 3い", "League 3rd"] };
const DR_STAGE = { 準々決勝: "Quarterfinal", 準決勝: "Semifinal", 決勝: "Final", だい1せつ: "Round 1", だい2せつ: "Round 2", だい3せつ: "Round 3" };
const drPlace = (e, c) => DR_PLACE[c][zs(e) === "ja" ? 0 : 1];
const drStg = (e, nm) => (zs(e) === "ja" ? nm : DR_STAGE[nm] || nm);
let drSeq = 0;

function drShuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1)),
      x = r[i];
    ((r[i] = r[k]), (r[k] = x));
  }
  return r;
}
const drRnd = (n) => Math.floor(Math.random() * n);
const drTotal = (dr) => dr.n * dr.size;

// ===================== 候補プール =====================
// 候補の総数 = 全チームの指名数の合計。「一般枠 → 600族 → 準伝説 → 禁止伝説」の順に ランダム選出して埋める
function drPoolPlan(n) {
  const a600 = Math.min(5, Math.round(n * 0.15)),
    semi = n >= 12 ? 1 : 0,
    ban = n >= 30 ? 2 : n >= 18 ? 1 : 0;
  return { g: n - a600 - semi - ban, a600, semi, ban };
}
function drMakePool(n) {
  const by = { 一般: [], "600族": [], 準伝説: [], 禁止伝説: [] };
  for (const k of Object.keys(j)) by[j[k].W] && DR_SETS[k] && by[j[k].W].push(k);
  const pl = drPoolPlan(n),
    pick = (w, c) => drShuffle(by[w]).slice(0, c),
    pool = [].concat(pick("一般", pl.g), pick("600族", pl.a600), pick("準伝説", pl.semi), pick("禁止伝説", pl.ban));
  return pool;
}

// ===================== 型(セット) =====================
function drSetOf(m) {
  return drSt(m.key, m.si);
}
// si が 文字なら ダブル用の 型(DB_SETS の 番号)。DR_SETS と おなじ ならびに する
function drSt(k, si) {
  if (typeof si != "string") return DR_SETS[k][si];
  const s = DB_SETS[si],
    n = F[s[5].split(" ")[0]].name;
  return [n, n, s[1], s[4], s[3], s[5], s[2]];
}
// 型は 候補が プールに ならんだ時点で ぜんぶ きまっている(dr.sets[種族] = 型の番号)。指名する人は その中身を みて えらぶ
function drMon(key, si, side) {
  const s = drSt(key, si),
    m = i0(key, side, { sp: Cu(s[3]), nature: s[4], ability: s[2], moves: s[5].split(" "), item: s[6] });
  return ((m.setName = s[0]), (m.setTags = ""), m);
}
// チームの バトル用ブロモンを 新しく作る(HP・PPは ぜんかいふく)
function drTeamMons(team, side) {
  return team.mons.map((x) => drMon(x.key, x.si, side));
}
// 表示用: [名前, 型名(いまの言語), とくせい名, もちもの名, 努力値の文字列, わざ名の配列]
function drSetInfo(e, m) {
  const s = drSetOf(m),
    ja = zs(e) === "ja";
  return {
    set: ja ? s[0] : R(e, s[1]),
    ab: R(e, _e[s[2]] ? _e[s[2]].name : s[2]),
    item: ne[s[6]] ? R(e, ne[s[6]].name) : drT(e, "なし", "None"),
    ev: s[3],
    nat: R(e, s[4]),
    moves: s[5].split(" ").map((k) => R(e, F[k] ? F[k].name : k)),
  };
}
// 努力値(例 A32S32H2)を「HP 2 / こうげき 32 / すばやさ 32」の形に
function drEvText(e, ev) {
  const nm = zs(e) === "ja" ? { H: "HP", A: "こうげき", B: "ぼうぎょ", C: "とくこう", D: "とくぼう", S: "すばやさ" } : { H: "HP", A: "Atk", B: "Def", C: "SpA", D: "SpD", S: "Spe" },
    r = [];
  String(ev).replace(/([HABCDS])(\d+)/g, (a, k, n) => (+n > 0 && r.push(`${nm[k]} ${n}`), ""));
  return r.join(" / ");
}
const drBst = (k) => {
  const b = j[k].base;
  return b.hp + b.atk + b.def + b.spa + b.spd + b.spe;
};

// ===================== 大会の作成 =====================
function drNew(fi, size, dbl) {
  const f = DR_FMT[fi],
    n = f.teams,
    sz = f.sizes.indexOf(size) >= 0 ? size : f.sizes[0],
    names = drShuffle(DR_CPU).slice(0, n - 1),
    dr = {
      id: ++drSeq,
      f: fi,
      n,
      size: sz,
      teams: [{ name: "あなたの チーム", en: "Your Team", you: !0, mons: [] }].concat(
        names.map((nm) => ({ name: nm[0], en: nm[1], mons: [], greed: 0.4 + Math.random() * 1.1, noise: 1 + Math.random() * 2.5 })),
      ),
      pool: [],
      rd: 0,
      need: [],
      picks: {},
      pass: 0,
      cur: null,
      rev: null,
      rstep: 0,
      st: "pick",
      stages: [],
      si: 0,
      pm: null,
      res: null,
    };
  dr.pool = drMakePool(drTotal(dr));
  dr.sets = {};
  dr.dbl = dbl ? 1 : 0;
  dr.pool.forEach((k) => {
    const l2 = dbl ? Object.keys(DB_SETS).filter((x) => DB_SETS[x][0] === k) : [];
    dr.sets[k] = l2.length ? l2[drRnd(l2.length)] : drRnd(DR_SETS[k].length);
  });
  return (drBeginRound(dr), dr);
}
function drBeginRound(dr) {
  ((dr.need = dr.teams.map((t, i) => i)), (dr.picks = {}), (dr.pass = 0), (dr.cur = null), (dr.st = "pick"));
  drCpuPicks(dr);
}

// ===================== CPU の指名 =====================
// CPU が 型の中身を みて つける 点数: 努力値の ふりかたが 種族値の とくいな 方向と あっているほど よい
function drSetFit(k, si) {
  const b = j[k].base,
    s = drSt(k, si),
    ev = {};
  String(s[3]).replace(/([HABCDS])(\d+)/g, (a, c, n) => (ev[c] = +n));
  const atk = (ev.A || 0) >= 32 && b.atk >= b.spa ? 1 : (ev.C || 0) >= 32 && b.spa >= b.atk ? 1 : 0,
    bulk = (ev.H || 0) >= 32 && ((ev.B || 0) >= 32 || (ev.D || 0) >= 32) ? 0.6 : 0,
    fast = (ev.S || 0) >= 32 && b.spe >= 80 ? 0.5 : 0;
  return atk + bulk + fast;
}
function drCpuPick(dr, ti) {
  const t = dr.teams[ti],
    have = {};
  for (const m of t.mons) for (const ty of j[m.key].G) have[ty] = (have[ty] || 0) + 1;
  let best = null,
    bs = -1e9;
  for (const k of dr.pool) {
    const sp = j[k];
    let sc = drBst(k) / 45 + DR_RAR[sp.W] * (t.greed || 0.8) + Math.random() * (t.noise || 1.2) + drSetFit(k, dr.sets[k]);
    for (const ty of sp.G) sc -= (have[ty] || 0) * 0.9;
    sc > bs && ((bs = sc), (best = k));
  }
  return best;
}
function drCpuPicks(dr) {
  for (const ti of dr.need) ti !== 0 && (dr.picks[ti] = drCpuPick(dr, ti));
}

// ===================== 一斉指名 → 競合抽選 =====================
// いま の じゅんの 指名(dr.picks)を オープンして、単独指名は かくてい、競合は 抽選。はずれた チームは dr.need に のこる
function drAward(dr, row) {
  for (const ti of row.ts) ti !== row.win && dr.nx.push(ti);
  dr.teams[row.win].mons.push({ key: row.key, si: dr.sets[row.key] });
}
function drResolve(dr) {
  const groups = {},
    order = [];
  for (const ti of dr.need) {
    const k = dr.picks[ti];
    (groups[k] || ((groups[k] = []), order.push(k)), groups[k].push(ti));
  }
  const rows = [];
  let at = 0;
  dr.nx = [];
  dr.lot = null;
  for (const k of order) {
    const ts = groups[k],
      row = { key: k, ts, win: null, at, len: ts.length > 1 ? 3 : 1 };
    dr.pool.splice(dr.pool.indexOf(k), 1);
    if (ts.length === 1) row.win = ts[0];
    else if (ts.indexOf(0) >= 0) {
      // プレイヤーが 競合に まきこまれた: くじびきは プレイヤーが ふだを えらんで きめる(drLotPick)
      const cpu = ts.filter((x) => x !== 0);
      ((row.len = 1), (dr.lot = { ri: rows.length, n: ts.length, hit: drRnd(ts.length), cw: cpu[drRnd(cpu.length)], pick: null, hold: null, done: !1 }));
    } else row.win = ts[drRnd(ts.length)];
    (rows.push(row), (at += row.len));
    row.win !== null && drAward(dr, row);
  }
  ((dr.rev = { rows, max: at, pass: dr.pass }), (dr.rstep = 0), (dr.picks = {}), dr.pass++, (dr.st = "reveal"));
  dr.need = dr.lot ? [] : dr.nx.sort((a, b) => a - b);
}
// くじびき: プレイヤーが ふだ c(0〜n-1)を えらぶ。あたりの ふだは 1まい(hit)。あたりを ひいた チームが かち
function drLotPick(dr, c) {
  const l = dr.lot;
  if (!l || l.pick !== null || !(c >= 0 && c < l.n)) return !1;
  const row = dr.rev.rows[l.ri],
    win = c === l.hit ? 0 : l.cw,
    hold = new Array(l.n).fill(null),
    rest = drShuffle(row.ts.filter((x) => x !== 0 && x !== win));
  hold[c] = 0;
  win !== 0 && (hold[l.hit] = win);
  for (let i = 0; i < l.n; i++) hold[i] === null && (hold[i] = rest.shift());
  ((l.pick = c), (l.hold = hold), (row.win = win), drAward(dr, row), (dr.need = dr.nx.sort((a, b) => a - b)));
  return !0;
}
// 指名画面から「しめい する」: プレイヤーの指名 + CPU の指名を まとめて オープン
function drPlayerPick(dr, key) {
  if (dr.st !== "pick" || dr.pool.indexOf(key) < 0 || dr.need.indexOf(0) < 0) return !1;
  return ((dr.picks[0] = key), drResolve(dr), !0);
}
// リビール画面の「つぎへ」: はずれが のこれば 外れ指名、なければ 次の巡目(または ドラフト終了)
function drNextAfterReveal(dr) {
  if (dr.st !== "reveal") return;
  dr.lot && dr.lot.pick === null && drLotPick(dr, drRnd(dr.lot.n)); // まだ ひいていなければ おまかせ
  if (dr.need.length) {
    drCpuPicks(dr);
    if (dr.need.indexOf(0) >= 0) {
      ((dr.cur = null), (dr.st = "pick"));
    } else drResolve(dr);
    return;
  }
  dr.rd++;
  if (dr.rd >= dr.size) {
    ((dr.st = "review"), (dr.view = 0));
    return;
  }
  drBeginRound(dr);
}

// ===================== 大会の日程 =====================
const drM = (a, b, o) => Object.assign({ a, b, w: null, ra: 0, rb: 0 }, o || {});
function drStageNames(dr) {
  const t = DR_FMT[dr.f].type;
  return t === "tour"
    ? dr.n === 8
      ? ["準々決勝", "準決勝", "決勝"]
      : ["準決勝", "決勝"]
    : t === "lg1"
      ? ["だい1せつ", "だい2せつ", "だい3せつ"]
      : ["だい1せつ", "だい2せつ", "だい3せつ", "決勝"];
}
function drBuildSchedule(dr) {
  const t = DR_FMT[dr.f].type,
    ids = drShuffle(dr.teams.map((x, i) => i));
  dr.stages = [];
  if (t === "tour") {
    const s = [];
    for (let i = 0; i < ids.length; i += 2) s.push(drM(ids[i], ids[i + 1]));
    dr.stages.push(s);
  } else if (t === "lg1") {
    const [a, b, c] = ids;
    for (const m of drShuffle([[a, b], [a, c], [b, c]])) dr.stages.push([drM(m[0], m[1])]);
  } else {
    const blk = [ids.slice(0, 3), ids.slice(3, 6)];
    dr.blocks = blk;
    const sch = blk.map((x) => drShuffle([[x[0], x[1]], [x[0], x[2]], [x[1], x[2]]]));
    for (let k = 0; k < 3; k++) dr.stages.push([drM(sch[0][k][0], sch[0][k][1], { blk: 0 }), drM(sch[1][k][0], sch[1][k][1], { blk: 1 })]);
  }
  ((dr.si = 0), (dr.pm = null), (dr.st = "bracket"));
}
// リーグの 星取表(ブロック blk の チーム ごと)。sort: 勝数 > 得失(のこりの数) > ランダム固定値
function drTable(dr, blk) {
  const ids = dr.blocks ? dr.blocks[blk || 0] : dr.teams.map((x, i) => i),
    row = {};
  for (const i of ids) row[i] = { t: i, w: 0, l: 0, d: 0, tb: dr.teams[i].tb || (dr.teams[i].tb = Math.random()) };
  for (const st of dr.stages)
    for (const m of st) {
      if (m.w === null || row[m.a] === void 0 || row[m.b] === void 0) continue;
      const lo = m.w === m.a ? m.b : m.a;
      (row[m.w].w++, row[lo].l++, (row[m.w].d += m.w === m.a ? m.ra : m.rb), (row[lo].d -= m.w === m.a ? m.ra : m.rb));
    }
  return Object.keys(row)
    .map((k) => row[k])
    .sort((x, y) => y.w - x.w || y.d - x.d || y.tb - x.tb);
}
// 次の ステージを つくる(トーナメント: かちあがり / リーグ+決勝: 各ブロック1位の決勝)
function drBuildNext(dr) {
  const t = DR_FMT[dr.f].type,
    last = dr.stages[dr.stages.length - 1];
  if (t === "tour") {
    if (last.length < 2) return !1;
    const s = [];
    for (let i = 0; i < last.length; i += 2) s.push(drM(last[i].w, last[i + 1].w));
    return (dr.stages.push(s), !0);
  }
  if (t === "lg2" && dr.stages.length === 3) return (dr.stages.push([drM(drTable(dr, 0)[0].t, drTable(dr, 1)[0].t, { fin: 1 })]), !0);
  return !1;
}

// ===================== CPU どうしの 試合シミュレート =====================
// ダメージ計算(Gr)で チームの あいしょうを 見て、勝敗に ランダムを まぜる。のこり体数も つくる
function drSim(dr, m) {
  const A = dr.teams[m.a],
    B = dr.teams[m.b];
  let s = 0;
  const N2 = dr.dbl ? 4 : 3;
  p(() => {
    const ma = drTeamMons(A, 0),
      mb = drTeamMons(B, 1),
      a3 = ma.slice().sort((x, y) => Gr(y, mb) - Gr(x, mb)).slice(0, N2),
      b3 = mb.slice().sort((x, y) => Gr(y, ma) - Gr(x, ma)).slice(0, N2);
    for (const x of a3) s += Gr(x, b3) / N2;
    for (const y of b3) s -= Gr(y, a3) / N2;
    s /= 2;
  });
  isFinite(s) || (s = 0);
  const pa = 1 / (1 + Math.exp(-s * 1.3)),
    awin = Math.random() < pa,
    pw = awin ? pa : 1 - pa,
    rem = Math.max(1, Math.min(N2, 1 + Math.round((pw - 0.5) * 3 + Math.random() * 1.6)));
  ((m.w = awin ? m.a : m.b), (m.ra = awin ? rem : 0), (m.rb = awin ? 0 : rem));
}

// ===================== 進行 =====================
// 自分が かかわらない しあいを ぜんぶ シミュレートして、自分の しあいが 来たら そこで とまる。おわれば drFinish
function drProceed(dr, e) {
  for (let guard = 0; guard < 20; guard++) {
    const st = dr.stages[dr.si];
    if (!st) return drFinish(dr, e);
    for (const m of st) m.w === null && m.a !== 0 && m.b !== 0 && drSim(dr, m);
    const pm = st.find((m) => m.w === null);
    if (pm) return ((dr.pm = pm), (dr.st = "bracket"));
    dr.pm = null;
    if (dr.si + 1 < dr.stages.length || drBuildNext(dr)) {
      dr.si++;
      continue;
    }
    return drFinish(dr, e);
  }
  drFinish(dr, e);
}
function drLost(dr) {
  // トーナメント: じぶんが まけた ステージ(なければ -1)
  for (let i = 0; i < dr.stages.length; i++)
    for (const m of dr.stages[i]) if (m.w !== null && (m.a === 0 || m.b === 0) && m.w !== 0) return i;
  return -1;
}
// 順位コード: W=ゆうしょう R=じゅんゆうしょう S=ベスト4 Q=ベスト8 L2/L3=リーグ2い/3い
function drPlaceCode(dr) {
  const t = DR_FMT[dr.f].type;
  if (t === "tour") {
    const ls = drLost(dr),
      tot = drStageNames(dr).length;
    if (ls < 0) return "W";
    const left = tot - ls;
    return left === 1 ? "R" : left === 2 ? "S" : "Q";
  }
  if (t === "lg1") {
    const r = drTable(dr).findIndex((x) => x.t === 0);
    return r === 0 ? "W" : r === 1 ? "R" : "L3";
  }
  const fin = dr.stages[3] && dr.stages[3][0];
  if (fin && (fin.a === 0 || fin.b === 0)) return fin.w === 0 ? "W" : "R";
  const bl = dr.blocks[0].indexOf(0) >= 0 ? 0 : 1,
    r = drTable(dr, bl).findIndex((x) => x.t === 0);
  return r === 1 ? "L2" : "L3";
}
function drFinish(dr, e) {
  if (dr.res) return;
  const f = DR_FMT[dr.f],
    code = drPlaceCode(dr),
    coins = f.rw[code] || 0;
  let wins = 0,
    games = 0;
  for (const st of dr.stages) for (const m of st) if (m.w !== null && (m.a === 0 || m.b === 0)) (games++, m.w === 0 && wins++);
  dr.res = { code, coins, wins, games, perfect: code === "W" && wins === games };
  dr.st = "end";
  const t = e && Ft[e];
  if (!t || !t.dv) return;
  t.dv[2]++;
  code === "W" && (t.dv[0]++, dr.res.perfect && t.dv[3]++);
  code === "R" && t.dv[1]++;
  t.coins += coins;
  ze(e);
  G(e, code === "W" ? S.up : S.ok, 1.2);
  ke(
    e,
    code === "W"
      ? drT(e, `ドラフトバトル 優勝！ おめでとう！ ${coins}コインを かくとく！`, `Draft Battle champion! Congratulations! You earned ${coins} coins!`)
      : drT(e, `ドラフトバトル：${drPlace(e, code)}（${coins}コイン）`, `Draft Battle: ${drPlace(e, code)} (${coins} coins)`),
    code === "W" ? "#facc15" : "#a7f3d0",
  );
  p(() => achCheck(e));
  p(() => Fn(e));
}
// ドラフトが おわって 大会を はじめる
function drStartTournament(dr, e) {
  drBuildSchedule(dr);
  drProceed(dr, e);
}
function drRetire(e) {
  const t = T[e];
  t && delete t.dr;
}

// ===================== バトルとの接続 =====================
function draftStart(e) {
  const n = T[e],
    dr = n && n.dr;
  if (!dr || dr.st !== "bracket" || !dr.pm || !n.M || ie[e]) return;
  const m = dr.pm,
    oi = m.a === 0 ? m.b : m.a,
    i = Ys("npc");
  if (!i) return void ke(e, drT(e, "いま バトル場が いっぱいです。すこし まってね", "All battle arenas are busy right now. Please wait a moment."), "#f87171");
  (Et(e, !0), _s(e, !0), Ws(i));
  const foe = dr.teams[oi],
    tot = drStageNames(dr).length,
    ty = DR_FMT[dr.f].type,
    late = ty === "tour" ? dr.si >= tot - 2 : ty === "lg2" ? dr.si >= 2 : dr.si >= 1,
    u = _r(e, null, drTeamMons(dr.teams[0], 0), drTeamMons(foe, 1), i);
  // ダブル: 1かいせん 鉄 → 準決勝 ダイヤ → 決勝 ムーンオーブ くらいの つよさ
  dr.dbl && (dInit(u), (u.dlv = !late ? 2 + (dr.si > 0 ? 1 : 0) : dr.si >= tot - 1 ? 5 : 4));
  ((u.level = late ? "strong" : "normal"),
    (u.plan = null),
    (u.Ft = "draft"),
    (u.Xe = late ? 0 : 0.1),
    (u.pt = "C"),
    (u.draft = { id: dr.id, m, oi }),
    (u.names = [Ro(e), zs(e) === "ja" ? foe.name : foe.en]),
    (i.b = u),
    (ie[e] = u),
    Ta(e, 0, i),
    ee(e, drT(e, `ドラフトバトル${dr.dbl ? "（ダブル）" : ""}：${drStg(e, drStageLabel(dr))}  vs ${foe.name}`, `Draft Battle${dr.dbl ? " (Doubles)" : ""}: ${drStg(e, drStageLabel(dr))}  vs ${foe.en}`), { color: "#facc15" }));
}
function drStageLabel(dr) {
  return drStageNames(dr)[dr.si] || "";
}
// バトル終了(Sc から 1回だけ): 結果を 日程に きろくして 大会を すすめる
function draftBattle(b) {
  const d = b.draft;
  if (!d || b.drDone) return;
  b.drDone = !0;
  const pid = b.pid,
    t = pid && T[pid],
    dr = t && t.dr;
  if (!dr || dr.id !== d.id || d.m.w !== null) return;
  const m = d.m,
    alive = (s) => (b.orders[s] || []).map((i) => b.J[s][i]).filter((x) => x && x.hp > 0).length,
    you = b.Fe === 0 ? !0 : b.Fe === 1 ? !1 : alive(0) !== alive(1) ? alive(0) > alive(1) : Math.random() < 0.5,
    rem = Math.max(1, alive(you ? 0 : 1)); // かった がわの のこり体数(ひきわけ判定のときも 1以上)
  // m.a が じぶん(チーム0)なら ra が じぶんがわ。そうでなければ rb が じぶんがわ
  const mine = you ? rem : 0,
    foe = you ? 0 : rem;
  ((m.w = you ? 0 : d.oi), m.a === 0 ? ((m.ra = mine), (m.rb = foe)) : ((m.rb = mine), (m.ra = foe)));
  drProceed(dr, pid);
}
// 試合中に退出・切断したら 大会は おしまい(退出で T[pid].dr も 消える)
function draftForfeit(b) {
  b.draft && !b.drDone && ((b.Fe = 1), draftBattle(b));
}
function draftAfter(b) {
  b.draft && b.pid && T[b.pid] && T[b.pid].dr && (T[b.pid].draftOpen = oe + 25);
}
function draftPendPass() {
  for (const e in T) {
    const t = T[e];
    if (!t.draftOpen || oe < t.draftOpen) continue;
    if (!Ft[e] || !t.dr) {
      delete t.draftOpen;
      continue;
    }
    tutAtHome(e) && (delete t.draftOpen, bi(e, "draft"));
  }
}
// 10tickごと: リビールの くじびき演出を 1ステップ すすめる
function draftAnimPass() {
  for (const e in T) {
    const t = T[e],
      dr = t.dr;
    if (!dr || dr.st !== "reveal" || !dr.rev || t.homeScreen !== "draft" || !t.its || t.its.mode !== "draft" || t.its.sub) continue;
    if (dr.rstep >= dr.rev.max) continue;
    const lt = dr.lot;
    if (lt && !lt.done && dr.rstep >= dr.rev.rows[lt.ri].at) continue; // くじびきの ふだを えらぶまで 止める
    dr.rstep++;
    const row = dr.rev.rows.find((r) => dr.rstep === r.at + r.len);
    row && G(e, row.len > 1 ? S.ok : S.cursor, row.len > 1 ? 1.3 : 1.1);
    Si(e);
  }
}
function draftLeave(e) {
  const t = T[e];
  t && (delete t.dr, delete t.draftOpen);
}
