// ドラフトバトルの動作検査(モックapi)。  node tools/draft_test.js   (先に node build.js)
// 型データの整合 / 候補プール / 一斉指名と競合抽選 / 4形式の大会進行 / CPU試合シミュ / バトル接続 / 報酬・実績・保存 /
// 画面(日英・メッシュ数・未翻訳の日本語) / リタイア・退出時の完全削除
const vm = require('vm'), fs = require('fs'), path = require('path');
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.debug.js'), 'utf8');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) +
  ';globalThis.__t={T,Ft,W,ie,j,F,ne,_e,Y,Gr,i0,Cu,Sn,DR_FMT,DR_SETS,DR_RAR,DR_WIN_COIN,drNew,drPoolPlan,drMakePool,drResolve,drLotPick,drPlayerPick,drNextAfterReveal,drCpuPick,drBuildSchedule,drProceed,drStartTournament,drTable,drSim,drMon,drTeamMons,drPlace,drStageNames,draftClick,draftStart,draftBattle,draftLeave,draftPendPass,draftAnimPass,Sc,Xr,Si,bi,ht,li,achCheck,ACH,Xu,e1,mbCnt,mbTotal,mbLive,ha,R,zs,Ro};' + src.slice(cut);

let clock = 1e6, nid = 1000;
const players = [], meshes = new Map(), drops = new Set(), throws = new Set(), errs = [], db = {}, jpTexts = new Set();
const JP = /[぀-ヿ一-鿿]/;
let lang = 'en';
const api = new Proxy({}, { get: (_, k) => {
  if (k === 'now') return () => clock;
  if (k === 'getPlayerIds') return () => players.slice();
  if (k === 'getPlayerDbValue') return (p, key) => db[p + key] || '';
  if (k === 'setPlayerDbValue') return (p, key, v) => { db[p + key] = v; return true; };
  if (k === 'getEntityName') return (id) => 'P' + id;
  if (k === 'getBlock') return () => 'Air';
  if (k === 'attemptCreateMeshEntity') return (type, opts) => {
    if (meshes.size >= 400) return null;
    const id = ++nid; meshes.set(id, opts); return id;
  };
  if (k === 'setOtherEntitySetting') return (p, id, key, v) => {
    if (key === 'nameTagInfo' && v && Array.isArray(v.content) && lang === 'en')
      for (const c of v.content) c && typeof c.str === 'string' && JP.test(c.str) && jpTexts.add(c.str);
  };
  if (k === 'deleteEntity') return (id) => meshes.delete(id) || drops.delete(id) || throws.delete(id);
  if (k === 'deleteMeshEntity') return (id) => meshes.delete(id);
  if (k === 'createItemDrop') return () => { const id = ++nid; drops.add(id); return id; };
  if (k === 'deleteItemDrop') return (id) => drops.delete(id);
  if (k === 'attemptCreateThrowable') return () => { const id = ++nid; throws.add(id); return id; };
  if (k === 'deleteThrowable') return (id) => throws.delete(id);
  if (/^(attempt|create)/.test(k)) return () => ++nid;
  if (k === 'sendMessage') return (id, m, o) => {
    const s = typeof m === 'string' ? m : JSON.stringify(m);
    lang === 'en' && JP.test(s) && jpTexts.add(s);
  };
  if (k === 'log') return (...a) => { /error/i.test(a.join(' ')) && errs.push('api.log: ' + a.join(' ').slice(0, 200)); };
  if (k === 'getPosition') return () => [0, 0, 0];
  if (k === 'getEntitiesInRect') return () => [];
  return () => null;
} });
const ctx = { api, console, Math, JSON, Date, Object, Array, Map, Set };
vm.createContext(ctx); vm.runInContext(src, ctx);
const t = ctx.__t;
const call = (f, ...a) => { try { return f(...a); } catch (e) { errs.push(e.stack.split('\n').slice(0, 4).join(' | ')); } };
const tick = (n) => { for (let i = 0; i < n; i++) { clock += 50; call(ctx.tick); } };
let fails = 0; process.on("exit", () => errs.length && console.log("ERRS", errs.slice(0, 5).join("\n")));
const check = (ok, msg) => { console.log((ok ? 'OK   ' : 'FAIL ') + msg); ok || fails++; };
const { j, F, ne, DR_SETS, DR_FMT } = t;

// ---- 1. 型データ
{
  let bad = [], total = 0, minN = 99, maxN = 0;
  for (const k of Object.keys(j)) {
    const a = DR_SETS[k];
    if (!a) { bad.push('missing ' + k); continue; }
    minN = Math.min(minN, a.length); maxN = Math.max(maxN, a.length); total += a.length;
    const seen = new Set();
    a.forEach((s, i) => {
      const id = k + '#' + i, [ja, en, ab, ev, nat, mv, it] = s, ms = mv.split(' ');
      if (seen.has(ja)) bad.push(id + ' dup name'); seen.add(ja);
      if (!j[k].se.includes(ab)) bad.push(id + ' ability');
      let sum = 0; ev.replace(/([HABCDS])(\d+)/g, (m, x, n) => { if (+n > 32) bad.push(id + ' ev>32'); sum += +n; return ''; });
      if (sum > 66) bad.push(id + ' ev sum');
      if (!t.Sn[nat]) bad.push(id + ' nature');
      if (ms.length !== 4 || new Set(ms).size !== 4) bad.push(id + ' moves');
      for (const m of ms) if (!F[m] || !j[k].ae.includes(m)) bad.push(id + ' move ' + m);
      if (!ne[it]) bad.push(id + ' item');
      if (!/^[\x20-\x7e]+$/.test(en)) bad.push(id + ' en name');
      // バトル用ブロモンとして作れて、ダメージ計算が数値になる
      const m = call(t.drMon, k, i, 0), foe = call(t.drMon, 'slime', 0, 1);
      if (!m || !(m.F > 0) || m.moves.length !== 4) bad.push(id + ' build');
      else for (const mv2 of m.moves) { const d = call(t.ha, m, foe, F[mv2.id]); if (F[mv2.id].g !== 'status' && !(d >= 0)) bad.push(id + ' dmg ' + mv2.id); }
    });
  }
  check(bad.length === 0, `sets valid: ${total} sets, ${minN}-${maxN} per species ${bad.slice(0, 5).join(' | ')}`);
  check(minN >= 5 && maxN <= 10, 'every species has 5-10 sets');
  const uniq = (k) => DR_SETS[k].map((s) => s[0]);
  check(['knight', 'frostwraith', 'wildcat', 'gorilla', 'slime'].every((k) => DR_SETS[k].length >= 6), 'signature species have 6+ sets');
  const has = (k, ab, mv) => DR_SETS[k].some((s) => s[2] === ab && (!mv || s[5].includes(mv)));
  check(has('knight', 'undyingknight', 'shiftgear') && DR_SETS.knight.some((s) => s[6] === 'band') &&
    has('frostwraith', 'snowwarning', 'blizzard') && DR_SETS.frostwraith.some((s) => s[6] === 'scarf') &&
    has('wildcat', 'prankster', 'taunt') && has('wildcat', 'technician', 'fakeout') &&
    has('gorilla', 'sandstream') && has('gorilla', 'ironfist', 'megapunch') &&
    has('slime', 'regenerator') && has('slime', 'unaware', 'haze'), 'requested signature sets exist');
}

// ---- 2. 候補プール
{
  let ok = true, order = true, msg = '';
  for (const [n, plan] of [[12, null], [18, null], [24, null], [32, null], [36, null]]) {
    for (let r = 0; r < 20; r++) {
      const pool = t.drMakePool(n), pl = t.drPoolPlan(n);
      if (pool.length !== n || new Set(pool).size !== n) { ok = false; msg += ` size${n}:${pool.length}`; }
      const rs = pool.map((k) => t.DR_RAR[j[k].W]);
      for (let i = 1; i < rs.length; i++) if (rs[i] < rs[i - 1]) order = false;
      const cnt = [0, 0, 0, 0]; rs.forEach((x) => cnt[x]++);
      if (cnt[0] !== pl.g || cnt[1] !== pl.a600 || cnt[2] !== pl.semi || cnt[3] !== pl.ban) { ok = false; msg += ' plan'; }
    }
  }
  check(ok, 'pool size == total picks (12/18/24/32/36), no duplicates' + msg);
  check(order, 'pool order: general -> 600 -> semi-legend -> banned legend');
  const p32 = t.drPoolPlan(32), p12 = t.drPoolPlan(12);
  check(p12.ban === 0 && p32.ban === 2 && p32.semi === 1, 'higher tiers appear as slots grow ' + JSON.stringify([p12, p32]));
}

// ---- 3. ドラフト会議(ロジックのみ・各形式 × 多数回): 全員が規定数・候補は ぴったり 配りきる・競合抽選が起きる
{
  let allOk = true, contests = 0, rounds = 0, repicks = 0, why = '';
  for (let fi = 0; fi < 4; fi++) for (const sz of DR_FMT[fi].sizes) for (let rep = 0; rep < 25; rep++) {
    const dr = t.drNew(fi, sz), total = dr.n * dr.size, startPool = dr.pool.slice();
    if (dr.pool.length !== total) { allOk = false; why += ' poolsize'; }
    let guard = 0;
    while (dr.st !== 'review' && guard++ < 400) {
      if (dr.st === 'pick') { const k = dr.cur && dr.pool.includes(dr.cur) ? dr.cur : dr.pool[Math.floor(Math.random() * dr.pool.length)]; if (dr.pass > 0) repicks++; t.drPlayerPick(dr, k); }
      else if (dr.st === 'reveal') { contests += dr.rev.rows.filter((r) => r.ts.length > 1).length; rounds++; t.drNextAfterReveal(dr); }
      else break;
    }
    const keys = [].concat(...dr.teams.map((x) => x.mons.map((m) => m.key)));
    if (dr.st !== 'review' || dr.pool.length !== 0) { allOk = false; why += ` st=${dr.st} pool=${dr.pool.length}`; }
    if (!dr.teams.every((x) => x.mons.length === dr.size)) { allOk = false; why += ' teamsize'; }
    if (new Set(keys).size !== total || !keys.every((k) => startPool.includes(k))) { allOk = false; why += ' dup/foreign'; }
    // 型は その種族の 型表のなか(型は さいしょから きまっているので もちものの かぶりは ありうる)
    for (const tm of dr.teams) {
      if (!tm.mons.every((m) => m.si >= 0 && m.si < DR_SETS[m.key].length)) allOk = false;
    }
  }
  check(allOk, 'draft completes for all formats: every team full, pool fully distributed' + why);
  check(contests > 0 && repicks > 0, `contested picks lottery happened (${contests} contests, ${repicks} re-picks over ${rounds} reveals)`);
}

// ---- 3b. 型は さいしょから きまっている / くじびき(プレイヤーが ふだを えらぶ)
{
  let ok = true, why = '';
  for (let rep = 0; rep < 20; rep++) {
    const dr = t.drNew(rep % 4, 4), snap = Object.assign({}, dr.sets);
    if (!dr.pool.every((k) => Number.isInteger(snap[k]) && snap[k] >= 0 && snap[k] < DR_SETS[k].length)) { ok = false; why += ' sets-missing'; }
    let g = 0;
    while (dr.st !== 'review' && g++ < 400) dr.st === 'pick' ? t.drPlayerPick(dr, dr.pool[Math.floor(Math.random() * dr.pool.length)]) : t.drNextAfterReveal(dr);
    if (!dr.teams.every((x) => x.mons.every((m) => m.si === snap[m.key]))) { ok = false; why += ' set-changed'; }
  }
  check(ok, 'each candidate has its build fixed from the start (picked mons keep it)' + why);
  // 競合の くじびき: 全チームが 同じ ブロモンを 指名 → ふだ ひき
  let allOk = true, wins0 = 0, N = 600, cnt = {};
  for (let i = 0; i < N; i++) {
    const dr = t.drNew(0, 4), key = dr.pool[0];
    for (const ti of dr.need) dr.picks[ti] = key;
    t.drResolve(dr);
    const l = dr.lot, row = dr.rev.rows[0];
    if (!l || l.n !== 8 || row.win !== null || dr.need.length !== 0) { allOk = false; break; }
    if (t.drLotPick(dr, 99)) { allOk = false; break; } // はんい外は むこう
    const c = Math.floor(Math.random() * l.n);
    if (!t.drLotPick(dr, c) || t.drLotPick(dr, 0)) { allOk = false; break; }
    const sorted = l.hold.slice().sort((a, b) => a - b).join();
    if (sorted !== row.ts.slice().sort((a, b) => a - b).join()) { allOk = false; break; } // ふだは ぜんいんに 1まいずつ
    if (row.win !== l.hold[l.hit] || (c === l.hit) !== (row.win === 0)) { allOk = false; break; }
    if (dr.nx.length !== 7 || dr.need.length !== 7 || dr.need.includes(row.win)) { allOk = false; break; }
    if (!dr.teams[row.win].mons.some((m) => m.key === key)) { allOk = false; break; }
    row.win === 0 && wins0++; cnt[row.win] = (cnt[row.win] || 0) + 1;
  }
  check(allOk, 'lottery: cards are dealt to every contender, one winner, losers re-pick');
  check(Math.abs(wins0 / N - 1 / 8) < 0.06, `lottery is fair (player wins ${wins0}/${N} of 1/8)`);
  // プレイヤーが かかわらない 競合は 自動(ふだ なし)
  const d2 = t.drNew(0, 4), k2 = d2.pool[0];
  d2.need = [1, 2, 3]; d2.picks = { 1: k2, 2: k2, 3: k2 }; t.drResolve(d2);
  check(!d2.lot && d2.rev.rows[0].win !== null && d2.need.length === 2, 'CPU-only contests resolve automatically');
}

// ---- 4. 大会進行(ロジックのみ): 4形式 × 多数回。CPU同士は自動、プレイヤー試合は強制勝敗
{
  const stats = {};
  let ok = true, why = '';
  for (let fi = 0; fi < 4; fi++) for (const sz of DR_FMT[fi].sizes) for (let rep = 0; rep < 40; rep++) {
    const dr = t.drNew(fi, sz);
    while (dr.st !== 'review') { dr.st === 'pick' ? t.drPlayerPick(dr, dr.pool[Math.floor(Math.random() * dr.pool.length)]) : t.drNextAfterReveal(dr); }
    const prof = t.W('sim'); // 保存先
    t.drStartTournament(dr, null);
    const winRate = rep % 3 === 0 ? 1 : rep % 3 === 1 ? 0 : 0.5;
    let guard = 0, played = 0;
    while (dr.st === 'bracket' && guard++ < 50) {
      const m = dr.pm; if (!m || m.w !== null) { ok = false; why += ' nopm'; break; }
      const you = Math.random() < winRate, oi = m.a === 0 ? m.b : m.a;
      m.w = you ? 0 : oi; m.a === 0 ? (m.ra = you ? 2 : 0, m.rb = you ? 0 : 2) : (m.rb = you ? 2 : 0, m.ra = you ? 0 : 2);
      played++; t.drProceed(dr, null);
    }
    if (dr.st !== 'end' || !dr.res) { ok = false; why += ` fmt${fi} not ended st=${dr.st}`; continue; }
    const code = dr.res.code;
    stats[DR_FMT[fi].id + '/' + sz] = stats[DR_FMT[fi].id + '/' + sz] || {};
    stats[DR_FMT[fi].id + '/' + sz][code] = (stats[DR_FMT[fi].id + '/' + sz][code] || 0) + 1;
    if (winRate === 1 && code !== 'W') { ok = false; why += ` fmt${fi} allwin->${code}`; }
    if (winRate === 0 && code === 'W') { ok = false; why += ` fmt${fi} allloss->W`; }
    if (!(dr.res.coins > 0) || dr.res.coins !== DR_FMT[fi].rw[code]) { ok = false; why += ' coins'; }
    // 全試合に勝者あり
    if (!dr.stages.every((st) => st.every((m) => m.w !== null && (m.w === m.a || m.w === m.b)))) { ok = false; why += ' matchwinner'; }
    // 試合数
    const nm = dr.stages.reduce((a, s2) => a + s2.length, 0), want = { t8: 7, t4: 3, l6: 7, l3: 3 }[DR_FMT[fi].id];
    if (nm !== want && !(DR_FMT[fi].type === 'tour' && winRate !== 1)) { /* トーナメントは 敗退後も 全試合を シミュレート */ }
    if (nm !== want) { ok = false; why += ` fmt${fi} matches ${nm}!=${want}`; }
    if (DR_FMT[fi].type !== 'tour') { // リーグ: 自分は 各ブロックで 2試合
      const mine = dr.stages.reduce((a, s2) => a + s2.filter((m) => m.a === 0 || m.b === 0).length, 0);
      if (DR_FMT[fi].type === 'lg1' && mine !== 2) { ok = false; why += ' lg1 mine ' + mine; }
      if (DR_FMT[fi].type === 'lg2' && mine !== 2 && mine !== 3) { ok = false; why += ' lg2 mine ' + mine; }
    }
  }
  check(ok, 'all 4 formats run start-to-finish (forced results); placement/rewards consistent' + why);
  console.log('placements', JSON.stringify(stats));
}

// ---- 5. CPU試合シミュ: 速度と偏り
{
  const dr = t.drNew(0, 4); while (dr.st !== 'review') dr.st === 'pick' ? t.drPlayerPick(dr, dr.pool[0]) : t.drNextAfterReveal(dr);
  const t0 = Date.now(); let aw = 0, n = 300;
  for (let i = 0; i < n; i++) { const m = { a: 1, b: 2, w: null, ra: 0, rb: 0 }; t.drSim(dr, m); if (m.w === 1) aw++; if (m.w !== 1 && m.w !== 2) errs.push('simw'); if (Math.max(m.ra, m.rb) < 1 || Math.max(m.ra, m.rb) > 3) errs.push('simrem'); }
  console.log(`sim ${n} matches in ${Date.now() - t0}ms, team1 winrate ${(aw / n).toFixed(2)}`);
  check(Date.now() - t0 < 5000 && aw > 0 && aw < n, 'CPU simulation is fast and not deterministic');
}

// ---- 6. UI・バトル接続(プレイヤー 1人)
const P = 'p1'; players.push(P); call(ctx.onPlayerJoin, P);
const prof = t.W(P); prof.tut = 1; prof.lc = 1; prof.coins = 0; tick(300);
if (t.ie[P]) { call(t.Xr, t.ie[P], true); } tick(100); prof.tut = 1; prof.tutStep = null;
check(t.li.battle.some((x) => x.key === 'draft') && t.li.battle.length === 9 && t.li.battle.some((x) => x.key === 'double'), 'battle menu has the draft and double tiles (9 tiles)');
check(t.li.battle.every((a, i) => t.li.battle.every((b, k) => i === k || a.x1 < b.x0 || b.x1 < a.x0 || a.y1 < b.y0 || b.y1 < a.y0)), 'battle tiles do not overlap');
let maxMesh = 0;
const shot = (label) => { tick(3); maxMesh = Math.max(maxMesh, t.mbCnt[P] || 0); check((t.mbCnt[P] || 0) > 5 && t.mbTotal() <= 400, `${label}: meshes ${t.mbCnt[P]}`); };
const clickS = (slot) => { const o = t.T[P].its; call(t.draftClick, P, o, slot); };
// くじびき(プレイヤーが ふだを えらぶ)があれば UI で ひく
let lotsSeen = 0;
const lotStep = (shotName) => {
  const d = t.T[P].dr; if (!d || !d.lot || d.lot.done) return;
  tick(1); lotsSeen++;
  if (d.lot.pick === null) {
    check(d.rstep === d.rev.rows[d.lot.ri].at, 'animation waits for the player at the lottery row');
    shotName && shot('lottery cards ' + shotName);
    clickS(690 + Math.floor(Math.random() * d.lot.n));
    check(d.lot.pick !== null && d.rev.rows[d.lot.ri].win !== null, 'lottery: the chosen card decides the winner');
    check(d.rev.rows[d.lot.ri].win === d.lot.hold[d.lot.hit], 'lottery: winner holds the winning card');
    shotName && shot('lottery result ' + shotName);
  }
  clickS(698);
};
const revealAdvance = () => { clickS(633); lotStep(); clickS(633); clickS(633); };
for (const L of ['en', 'ja']) {
  lang = L; prof.lang = L;
  delete t.T[P].dr; call(t.bi, P, 'draft'); shot(`setup(${L})`);
  check(t.T[P].its.mode === 'draft', 'draft screen opens (' + L + ')');
  clickS(650); clickS(651); clickS(650);
  clickS(642); // 6チーム リーグ
  let dr = t.T[P].dr;
  check(!!dr && dr.n === 6 && dr.size === 4 && dr.pool.length === 24, `format 3 started: 6 teams x 4 (${L})`);
  shot(`pick(${L})`);
  clickS(601); clickS(620); clickS(621); clickS(623); shot(`pick select/paging/auto(${L})`);
  clickS(630); shot(`board in draft(${L})`); clickS(701); shot(`team view from board(${L})`); clickS(300); check(t.T[P].its.sub === 'board', 'back from team returns to board'); clickS(300);
  clickS(632); clickS(620); // リタイア1回目(確認) → 別操作で解除
  check(!!t.T[P].dr, 'retire needs a second confirm');
  clickS(622); tick(1); dr = t.T[P].dr; check(dr.st === 'reveal' && dr.rev.rows.length >= 1, `reveal opens after pick (${L})`);
  // くじびき演出を 進める
  for (let k = 0; k < 14; k++) { tick(10); maxMesh = Math.max(maxMesh, t.mbCnt[P] || 0); }
  lotStep(L);
  for (let k = 0; k < 14; k++) { tick(10); maxMesh = Math.max(maxMesh, t.mbCnt[P] || 0); }
  check(dr.rstep >= dr.rev.max, 'reveal animation progresses to the end');
  shot(`reveal(${L})`);
  clickS(633);
  // ぜんぶ 指名(UI経由)
  let guard = 0;
  while (t.T[P].dr.st !== 'review' && guard++ < 200) {
    dr = t.T[P].dr;
    if (dr.st === 'pick') { clickS(600 + Math.floor(Math.random() * Math.min(12, dr.pool.length - (dr.page || 0) * 12))); clickS(622); }
    else if (dr.st === 'reveal') revealAdvance();
    tick(1);
  }
  dr = t.T[P].dr; check(dr.st === 'review' && dr.teams.every((x) => x.mons.length === 4), `draft finished via UI (${L})`);
  shot(`review/team view(${L})`);
  clickS(661); clickS(661); shot(`other team view(${L})`); clickS(660); clickS(660);
  clickS(672); dr = t.T[P].dr;
  check(dr.st === 'bracket' && dr.pm, `tournament started (${L}); stage ${dr.si}`);
  shot(`bracket league(${L})`);
  // 試合 → 勝つ → 次
  let fights = 0;
  while (t.T[P].dr.st === 'bracket' && fights++ < 8) {
    clickS(670); tick(30);
    const bt = t.ie[P];
    check(!!bt && bt.draft && bt.J[0].length === 4 && bt.J[1].length === 4, `draft battle started: ${bt && bt.names && bt.names[1]} (4v4)`);
    if (!bt) break;
    check(bt.J[0].every((m) => m.hp === m.F && m.moves.every((mv) => mv.pp === mv.maxPp)), 'full HP/PP at match start');
    bt.Fe = 0; bt.Me = true; call(t.Sc, bt); call(t.Xr, bt, true); tick(40);
    check(t.T[P].homeScreen === 'draft', 'draft screen reopens after the match');
    shot(`bracket after match(${L})`);
  }
  dr = t.T[P].dr; check(dr.st === 'end' && dr.res, `tournament ended: ${dr.res && dr.res.code}`);
  shot(`end(${L})`); clickS(631); shot(`end table(${L})`); clickS(300);
  clickS(680); check(!t.T[P].dr, 'play again clears the tournament');
  for (const [fi, slot] of [[0, 640], [1, 641], [3, 643]]) {
    clickS(slot); dr = t.T[P].dr; shot(`pick fmt${fi}(${L})`);
    for (let g = 0; g < 400 && t.T[P].dr.st !== 'review'; g++) { dr = t.T[P].dr; dr.st === 'pick' ? (clickS(600), clickS(622)) : revealAdvance(); }
    clickS(630); shot(`board full fmt${fi}(${L})`); clickS(300);
    clickS(672); shot(`bracket fmt${fi}(${L})`);
    const lim = DR_FMT[fi].type === 'tour' ? 8 : 6;
    for (let g = 0; g < lim && t.T[P].dr.st === 'bracket'; g++) { clickS(670); tick(20); const bt = t.ie[P]; if (!bt) break; bt.Fe = g % 2; bt.Me = true; call(t.Sc, bt); call(t.Xr, bt, true); tick(40); }
    shot(`result fmt${fi}(${L})`);
    clickS(680);
  }
}
check(maxMesh <= 60, `max meshes per player in draft screens: ${maxMesh} (<= 60 for 6 players)`);
check(jpTexts.size === 0, 'no untranslated Japanese in English mode: ' + [...jpTexts].slice(0, 12).join(' || '));

// ---- 7. 報酬・実績・保存
{
  const dv = prof.dv; console.log('dv', JSON.stringify(dv), 'coins', prof.coins, 'ach', prof.ach.filter((a) => a.startsWith('dr_')).join(','));
  check(dv[2] >= 4, 'completed tournaments counted');
  // 優勝を 強制して 実績・保存を確認
  const dr = t.drNew(3, 4); while (dr.st !== 'review') dr.st === 'pick' ? t.drPlayerPick(dr, dr.pool[0]) : t.drNextAfterReveal(dr);
  t.T[P].dr = dr; t.drStartTournament(dr, P);
  while (dr.st === 'bracket') { const m = dr.pm; m.w = 0; m.a === 0 ? (m.ra = 3, m.rb = 0) : (m.rb = 3, m.ra = 0); t.drProceed(dr, P); }
  const c0 = prof.coins;
  check(dr.res.code === 'W' && dr.res.perfect, 'perfect league win -> W/perfect');
  check(prof.ach.includes('dr_win') && prof.ach.includes('dr_perfect') && prof.ach.includes('dr_play'), 'achievements granted ' + prof.ach.filter((a) => a.startsWith('dr_')));
  const saved = JSON.parse(JSON.stringify(t.Xu(prof)));
  check(Array.isArray(saved.dv) && saved.dv[0] >= 1, 'dv saved in profile ' + JSON.stringify(saved.dv));
  const back = t.e1(saved); check(back.dv && back.dv[0] === saved.dv[0], 'dv roundtrip');
  check(c0 >= DR_FMT[3].rw.W, 'champion reward added to coins');
  delete t.T[P].dr;
}

// ---- 8. 退出・リタイア時の完全削除
{
  clickS(640); tick(2);
  const dr = t.T[P].dr; check(!!dr, 'new tournament for leave test');
  for (let g = 0; g < 400 && t.T[P].dr.st !== 'review'; g++) { const d = t.T[P].dr; d.st === 'pick' ? (clickS(600), clickS(622)) : revealAdvance(); }
  clickS(672); clickS(670); tick(30);
  check(!!t.ie[P] && t.ie[P].draft, 'battle running before leaving');
  players.length = 0; call(ctx.onPlayerLeave, P, false); tick(20);
  check(!t.T[P].dr, 'tournament state dropped on leave');
  check((t.mbCnt[P] || 0) === 0 && meshes.size === 0, `all meshes removed after leave (${meshes.size})`);
  check(drops.size === 0 && throws.size === 0, `no leftover drops/throwables (${drops.size}/${throws.size})`);
}
check(errs.length === 0, 'no runtime errors: ' + errs.slice(0, 4).join(' || '));
console.log(fails ? 'FAILED ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
