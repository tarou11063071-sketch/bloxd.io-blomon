// ダブルバトルの検査(モックapi)。  node tools/double_test.js [data|rule|ai|mode]   (先に node build.js。引数なし = ぜんぶ)
//  data: 型203種・コンボ160種の整合、6ランク×ルールのチーム作成     rule: まもる(シングル/ダブル)・全体技・このゆび・てだすけ・ガードなど新技の計算
//  ai:   6段階のCPUと さいごまで対戦(例外・位置ずれ・固まりなし)と強さの順     mode: メニュー/タワー/ドラフト/フレンドのダブル、保存、英語表示、メッシュ数、退出時の全削除
const vm = require('vm'), fs = require('fs'), path = require('path');
const part = process.argv[2] || 'all', on = (p) => part === 'all' || part === p;
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.debug.js'), 'utf8');
// デバッグ版は 途中で 改行されるので、改行を ゆるして おきかえる
const rep = (a, b) => {
  const r = new RegExp([...a].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[\r\n]*'));
  if (!r.test(src)) throw new Error('patch point not found: ' + a);
  src = src.replace(r, () => b);
};
rep('function p(e){try{return e()}catch(_){return}}', 'function p(e){try{return e()}catch(_){globalThis.__perr.push(String(_&&_.stack||_).slice(0,400))}}');
rep('function M(e,t,n){', 'function M(e,t,n){globalThis.__msg.push(String(t).replace(/[\\u0001-\\u0005]\\d?/g,""));');
rep('c=Za(o,0),f=dbl?dbTeam(a,c,n)', 'c=globalThis.__A?globalThis.__A(a,n):Za(o,0),f=globalThis.__B?{team:globalThis.__B(a,n),plan:null}:dbl?dbTeam(a,c,n)');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) + ';globalThis.__t={DB_SETS,DB_COMBO,DB_LV,Ao,qe,Pr,EVO,EVSIG,Sn,rt,T,W,Ft,ie,Xr,Er,Ds,J0,os,F,ne,j,_e,i0,Cu,act,foc,dCpu,dbTeam,evoTeam,La,Sf,Lt,Xu,e1,bi,ht,Ii,li,towerClick,towerStart,towerDbl,towerCfg,draftClick,draftStart,drNew,drMon,drTeamMons,drProceed,drPlayerPick,drNextAfterReveal,drLotPick,drStartTournament,dPlanMsg,zo,Et,gu,Is,dFuR:(b)=>{$=0;dFuR(b)},he,nt,dPos,ha,mbTotal,Se,Vs,R,initFeatureData};' + src.slice(cut);

let clock = 1e6, nid = 1000, maxMesh = 0;
const players = [], meshes = new Map(), drops = new Set(), throws = new Set(), mobs = new Set(), errs = [], db = {}, jp = {};
const JP = /[\u3040-\u30ff\u4e00-\u9fff]/;
let en = false, onBlock = null;
const world = new Map(); // おいた ブロック
const text = (s) => { if (en && JP.test(s)) jp[s] = (jp[s] || 0) + 1; };
const api = new Proxy({}, { get: (_, k) => {
  if (k === 'now') return () => clock;
  if (k === 'getPlayerIds') return () => players.slice();
  if (k === 'getPlayerDbValue') return (p, key) => db[p + key] || '';
  if (k === 'setPlayerDbValue') return (p, key, v) => { db[p + key] = v; return true; };
  if (k === 'getEntityName') return (id) => 'P' + id;
  if (k === 'getBlock') return (x, y, z) => world.get([x, y, z].join()) || 'Air';
  if (k === 'setBlock') return (x, y, z, b) => { world.set([x, y, z].join(), b); onBlock && onBlock(); };
  if (k === 'attemptCreateMeshEntity') return (type, opts) => { if (meshes.size >= 400) return null; const id = ++nid; meshes.set(id, opts); maxMesh = Math.max(maxMesh, meshes.size); return id; };
  if (k === 'setOtherEntitySetting') return (p, id, key, v) => { if (key === 'nameTagInfo' && v && Array.isArray(v.content)) for (const c of v.content) c && typeof c.str === 'string' && text(c.str); };
  if (k === 'deleteEntity') return (id) => meshes.delete(id) || drops.delete(id) || throws.delete(id);
  if (k === 'deleteMeshEntity') return (id) => meshes.delete(id);
  if (k === 'createItemDrop') return () => { const id = ++nid; drops.add(id); return id; };
  if (k === 'deleteItemDrop') return (id) => drops.delete(id);
  if (k === 'attemptSpawnMob') return () => { const id = ++nid; mobs.add(id); return id; };
  if (k === 'despawnMob') return (id) => { mobs.delete(id); };
  if (k === 'attemptCreateThrowable') return () => { const id = ++nid; throws.add(id); return id; };
  if (k === 'deleteThrowable') return (id) => throws.delete(id);
  if (/^(attempt|create)/.test(k)) return () => ++nid;
  if (k === 'sendMessage') return (id, m) => text(typeof m === 'string' ? m : JSON.stringify(m));
  if (k === 'log') return (...a) => { /error/i.test(a.join(' ')) && errs.push('api.log: ' + a.join(' ').slice(0, 200)); };
  if (k === 'getPosition') return () => [0, 0, 0];
  if (k === 'getEntitiesInRect') return () => [];
  return () => null;
} });
const ctx = { api, console, Math, JSON, Date, Object, Array, Map, Set, __perr: [], __msg: [] };
vm.createContext(ctx); vm.runInContext(src, ctx);
const t = ctx.__t, { F, j, ne, _e, DB_SETS, DB_COMBO } = t;
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'OK   ' : 'FAIL ') + msg); ok || fails++; };
const call = (f, ...a) => { try { return f(...a); } catch (e) { errs.push(e.stack.split('\n').slice(0, 4).join(' | ')); } };
const tick = (n) => { for (let i = 0; i < n; i++) { clock += 50; call(ctx.tick); } };
const until = (f, n) => { for (let i = 0; i < (n || 9000) && !f(); i++) tick(1); return f(); };
const join = (P) => { players.push(P); call(ctx.onPlayerJoin, P); const f = t.W(P); f.tut = 1; f.lc = 1; tick(300); if (t.ie[P]) call(t.Xr, t.ie[P], true); tick(60); f.tut = 1; return f; };
const rnd = (a) => a[Math.floor(Math.random() * a.length)], uniq = (a) => new Set(a).size === a.length;
const keys = Object.keys(j), P = 'p1', prof = join(P);
const give = (f, party) => { for (const k of party) f.owned[k] = t.os(k); f.have = keys.slice(); f.party = party; };
give(prof, ['pig', 'wolf', 'gorilla', 'spiritstag', 'huntress', 'irongolem']);

// ===================== data =====================
if (on('data')) {
  const bad = [];
  for (const id in DB_SETS) {
    const [k, ab, it, nat, ev, mv] = DB_SETS[id], sp = j[k], m = mv.split(' '), v = t.EVO[k];
    if (!sp) { bad.push(id + ' species'); continue; }
    sp.se.indexOf(ab) < 0 && bad.push(`${id} ability ${ab}`);
    ne[it] || bad.push(`${id} item ${it}`);
    /^[ocm]_/.test(it) && (!v || v.it !== it) && bad.push(`${id} awaken item ${it}`);
    t.Sn[nat] || (t.rt && t.rt.indexOf(nat) >= 0) || bad.push(`${id} nature ${nat}`);
    (m.length !== 4 || !uniq(m)) && bad.push(`${id} moves`);
    for (const x of m) (!F[x] || sp.ae.indexOf(x) < 0) && bad.push(`${id} cannot learn ${x}`);
    for (const x of m) F[x] && F[x].ev && F[x].ev !== undefined && it !== (v && v.it) && bad.push(`${id} ${x} needs awakening`);
    const sum = (ev.match(/\d+/g) || []).reduce((s, n) => s + +n, 0);
    sum > 66 && bad.push(`${id} EV ${sum}`);
  }
  check(!bad.length, `${Object.keys(DB_SETS).length} doubles sets are legal ${bad.slice(0, 12).join(', ')}`);
  check(keys.every((k) => Object.values(DB_SETS).filter((s) => s[0] === k).length >= 3), `every species (${keys.length}) has 3+ doubles sets`);
  const b2 = []; let pairs = 0;
  for (const c of DB_COMBO) {
    let n = 0;
    for (const a of c.A) for (const b of c.B) DB_SETS[a] && DB_SETS[b] && DB_SETS[a][0] !== DB_SETS[b][0] && n++;
    pairs += n; n || b2.push(c.n + ' no pair');
    [c.A, c.B].forEach((l, i) => l.forEach((id) => {
      if (!DB_SETS[id]) return b2.push(c.n + ' ? ' + id);
      const mv = DB_SETS[id][5].split(' ');
      (c.s[i] || []).forEach((k) => k.replace(/>a$/, '').split('+').some((z) => z === '*' || mv.indexOf(z) >= 0) || b2.push(`${c.n}: ${id} ${k}`));
      // いかす とくせいは、どちらかの がわの 型が ぜんぶ もっている(・で まとめた しゅごしゃ などは どれか)
      i || !c.ab || c.ab.some((x) => [c.A, c.B].some((l2) => l2.every((d) => c.ab.length > 1 ? c.ab.indexOf(DB_SETS[d][1]) >= 0 : DB_SETS[d][1] === x))) || b2.push(c.n + ' ability ' + c.ab);
      i || !c.ab || c.ab.forEach((x) => c.A.concat(c.B).some((d) => DB_SETS[d][1] === x) || b2.push(c.n + ' nobody has ' + x));
      (c.s[i] || []).forEach((k) => k.replace(/>a$/, '').split('+').forEach((z) => z === '*' || F[z] || b2.push(`${c.n}: unknown move ${z}`)));
    }));
  }
  check(!b2.length && uniq(DB_COMBO.map((c) => c.n)) && uniq(DB_COMBO.map((c) => c.en)), `${DB_COMBO.length} combos (${pairs} pairs) are valid ${b2.slice(0, 6).join(', ')}`);
  const cnt = {}, tb = [], pl = {};
  for (const a of t.Ao) for (const reg of Object.keys(t.qe)) {
    const seen = new Set();
    for (let i = 0; i < 100; i++) {
      const r = call(t.dbTeam, a, null, reg); if (!r) { tb.push('null'); continue; }
      r.combo.plain ? (pl[a.id] = (pl[a.id] || 0) + 1) : seen.add(r.combo.n); call(t.evoTeam, r.team, a, reg);
      const kk = r.team.map((m) => m.key), it = r.team.map((m) => m.item).filter(Boolean), rar = kk.map((k) => j[k].W);
      (kk.length !== 6 || !uniq(kk)) && tb.push(a.id + reg + ' size/dup ' + kk);
      uniq(it) || tb.push(a.id + reg + ' item ' + it);
      rar.filter((x) => x === '禁止伝説').length > 1 && tb.push(a.id + reg + ' legend');
      rar.some((x) => t.qe[reg].rt.indexOf(x) < 0 || a.rt.indexOf(x) < 0) && tb.push(a.id + reg + ' rarity ' + rar);
      (r.team.filter((m) => m.cmb).length !== 2 || !r.team[0].cmb || !r.team[1].cmb) && tb.push(a.id + reg + ' leads');
      !r.combo.plain && r.combo.m.some((x, i) => !r.team[i].moves.some((z) => z.id === x)) && tb.push(a.id + ' combo move ' + r.combo.n + ' ' + r.combo.m + ' ' + r.team.slice(0, 2).map((m) => m.setId + ':' + m.moves.map((z) => z.id)));
    }
    cnt[a.id + reg] = seen.size;
  }
  check(!tb.length, `teams for 6 ranks x ${Object.keys(t.qe).length} rules are legal ${[...new Set(tb)].slice(0, 5).join(' / ')}`);
  check(Object.values(cnt).every((n) => n >= 8), 'different combos in 100 teams: ' + JSON.stringify(cnt));
  const pv = t.Ao.map((a) => pl[a.id] || 0);
  check(pv.every((n, i) => !i || n < pv[i - 1]), 'weaker CPUs fight without a combo more often (teams without combo / 300): ' + pv);
}

// ===================== rule =====================
const mk = (key, moves, o) => t.i0(key, 0, Object.assign({ sp: t.Cu('H32'), nature: 'まじめ', ability: 'oblivious', item: null }, o, { moves: moves.split(' ') }));
// A・B(各4たい)で バトルを はじめる。dbl=false なら シングル
function start(A, B, dbl) {
  const R0 = Math.random; Math.random = () => 0.5;
  A.forEach((m) => (m.q = 0)); B.forEach((m) => ((m.q = 1), (m.setId = 'x'), (m.evoMust = 1)));
  if (dbl) { B[0].cmb = { s: [] }; B[1].cmb = { s: [] }; }
  ctx.__A = () => A; ctx.__B = () => B;
  call(t.Er, P, 'iron', null, dbl); tick(3); Math.random = R0; ctx.__A = ctx.__B = null;
  const b = t.ie[P];
  until(() => b.oe === 'preview', 600); b.orders[0] = [0, 1, 2, 3].slice(0, dbl ? 4 : 3);
  call(t.Ds, b); until(() => b.oe === 'select');
  return b;
}
const ac = (m, id, x) => (id === null ? { type: 'none' } : { type: 'move', ee: m.moves.findIndex((y) => y.id === id), tg: x ? [x.q, x.sl || 0] : null });
// 1ターン すすめる(r = 固定の らんすう)。もどり値 = メッセージ
function turn(b, a, c, r) {
  const R0 = Math.random; Math.random = () => (r === undefined ? 0.5 : r);
  ctx.__msg.length = 0; b.choice = [a, c]; b.oe = 'anim'; call(t.Sf, b);
  const m = ctx.__msg.join('/'); Math.random = R0;
  b.Me || until(() => b.oe !== 'anim');
  return m;
}
const quit = (b) => { t.ie[P] === b && call(t.Xr, b, true); tick(40); };
if (on('rule')) {
  const FILL = () => mk('sheep', 'rest');
  // --- まもる: シングル ---
  {
    const a = mk('pig', 'protect tackle endure growth'), z = mk('knight', 'ironhead feint swordsdance protect', { sp: t.Cu('H2') });
    a.moves.forEach((m) => F[m.id] || check(false, 'no move ' + m.id));
    const z2 = () => mk('knight', 'ironhead feint swordsdance protect', { sp: t.Cu('H2') }), b = start([a, FILL(), FILL()], [z, z2(), z2()], false), A = b.Q[0], Z = b.Q[1];
    const G = (x, y, r) => { A.hp = A.F; Z.hp = Z.F; Z.moves.forEach((m) => (m.pp = 20)); A.moves.forEach((m) => (m.pp = 20)); return turn(b, x, y, r); };
    const mv = (m, id) => ({ type: 'move', ee: m.moves.findIndex((y) => y.id === id) });
    const zz = Z.key === 'knight';
    if (zz) {
      let m = G(mv(A, 'protect'), mv(Z, 'ironhead'), 0.5); check(A.hp === A.F && /まもった/.test(m), 'protect blocks (singles)');
      m = G(mv(A, 'protect'), mv(Z, 'ironhead'), 0.34); check(A.hp < A.F, 'second protect in a row: 1/3 (0.34 fails)');
      m = G(mv(A, 'protect'), mv(Z, 'ironhead'), 0.99); check(A.hp === A.F, 'after a failure the counter is back to 100%');
      m = G(mv(A, 'protect'), mv(Z, 'ironhead'), 0.32); check(A.hp === A.F, 'second protect in a row: 1/3 (0.32 works)');
      m = G(mv(A, 'protect'), mv(Z, 'ironhead'), 0.12); check(A.hp < A.F, 'third protect in a row: 1/9 (0.12 fails)');
      G(mv(A, 'growth'), mv(Z, 'swordsdance')); G(mv(A, 'protect'), mv(Z, 'ironhead'), 0.9);
      m = G(mv(A, 'endure'), mv(Z, 'ironhead'), 0.5); check(/うまく きまらなかった/.test(m), 'endure shares the counter with protect');
      G(mv(A, 'growth'), mv(Z, 'swordsdance'));
      m = G(mv(A, 'protect'), mv(Z, 'feint'), 0.5); check(A.hp < A.F, 'feint breaks protect');
      G(mv(A, 'growth'), mv(Z, 'swordsdance'));
      m = turn(b, mv(A, 'protect'), mv(Z, 'protect'), 0.5); check((m.match(/うまく きまらなかった/g) || []).length === 1, 'both protect: the one that moves last fails');
      G(mv(A, 'growth'), mv(Z, 'swordsdance')); A.hp = A.F;
      m = G(mv(A, 'protect'), mv(Z, 'swordsdance'), 0.5); check(Z.ie.atk > 0, "protect does not stop the foe's own setup move");
    } else check(false, 'singles lead');
    quit(b);
  }
  // --- ダブルの ルール ---
  const four = (a, y, o) => [mk('sheep', a, o), mk('sheep', y, o), FILL(), FILL()];
  {
    const A = [mk('gorilla', 'earthquake rockslide rocksmash helpinghand'), mk('sheep', 'protect helpinghand followme wideguard'), FILL(), FILL()],
      B = [mk('sheep', 'hypervoice wideguard followme protect'), mk('sheep', 'quickguard tackle hypervoice protect'), FILL(), FILL()];
    [A[1], B[0], B[1]].forEach((m) => (m.moves = m.moves.filter((x) => F[x.id])));
    const b = start(A, B, true), [g, s] = b.A[0], [x, y] = b.A[1], N0 = { type: 'none' };
    const heal = () => { for (const m of t.act(b)) { m.hp = m.F; m.status = null; m.Ve = 0; for (const k in m.ie) m.ie[k] = 0; m.moves.forEach((q) => (q.pp = 20)); } };
    const go = (a1, a2, c1, c2, r) => { heal(); const m = turn(b, [a1 || N0, a2 || N0], [c1 || N0, c2 || N0], r); return m; };
    const lost = (m) => m.F - m.hp;
    go(ac(g, 'rockslide')); const sp = [lost(x), lost(y)];
    const one = t.ha(g, x, F.rockslide); g._spm = true; const two = t.ha(g, x, F.rockslide); g._spm = false;
    check(sp[0] > 0 && sp[1] > 0, 'rock slide hits both foes ' + sp); check(Math.abs(two / one - 0.75) < 0.03, `spread moves deal x0.75 (${(two / one).toFixed(3)})`);
    go(ac(g, 'earthquake')); check(lost(x) > 0 && lost(y) > 0 && lost(s) > 0 && lost(g) === 0, 'earthquake hits foes and the ally');
    s.ability = 'telepathy'; go(ac(g, 'earthquake')); check(lost(s) === 0 && lost(x) > 0, 'telepathy ignores the ally'); s.ability = 'oblivious';
    go(ac(g, 'earthquake'), ac(s, 'protect')); check(lost(s) === 0, 'ally protect blocks earthquake');
    go(ac(g, 'rocksmash', x)); const base = lost(x);
    check(base > 0 && lost(y) === 0, 'single target move hits only its target');
    go(ac(g, 'rocksmash', x), ac(s, 'helpinghand')); check(Math.abs(lost(x) / base - 1.5) < 0.1, `helping hand x1.5 (${(lost(x) / base).toFixed(2)})`);
    if (F.followme) { go(ac(g, 'rocksmash', y), null, ac(x, 'followme')); check(lost(x) > 0 && lost(y) === 0, 'follow me redirects'); }
    go(ac(g, 'rockslide'), null, ac(x, 'followme')); check(lost(x) > 0 && lost(y) > 0, 'follow me does not stop spread moves');
    go(ac(g, 'rockslide'), null, ac(x, 'wideguard')); check(lost(x) === 0 && lost(y) === 0, 'wide guard blocks spread moves');
    go(ac(g, 'rocksmash', y), null, ac(x, 'wideguard')); check(lost(y) > 0, 'wide guard does not stop single target moves');
    let n = 0; for (let i = 0; i < 4; i++) { g.hp = g.F; x.hp = x.F; y.hp = y.F; x.moves.forEach((q) => (q.pp = 9)); turn(b, [ac(g, 'rockslide'), N0], [ac(x, 'wideguard'), N0], 0.9); x.hp === x.F && n++; }
    check(n === 4, 'wide guard can be used in a row without failing');
    y.ability = 'friendguard'; go(ac(g, 'rocksmash', x)); check(Math.abs(lost(x) / base - 0.75) < 0.05, 'friend guard x0.75'); y.ability = 'oblivious';
    s.ability = 'powerspot'; go(ac(g, 'rocksmash', x)); check(Math.abs(lost(x) / base - 1.3) < 0.07, 'power spot x1.3'); s.ability = 'oblivious';
    b.field[1].reflect = 5; go(ac(g, 'rocksmash', x)); check(Math.abs(lost(x) / base - 2 / 3) < 0.05, 'reflect is 2/3 in doubles'); b.field[1].reflect = 0;
    x.hp = 0; heal(); x.hp = 1; const m2 = turn(b, [ac(g, 'rocksmash', x), ac(s, 'protect')], [N0, N0]); check(x.hp === 0, 'knock out');
    check(b.oe === 'replace' || b.A[1][0] !== x, 'a fainted slot is refilled'); until(() => b.oe === 'select'); check(b.A[1].every((m) => m && m.hp > 0) && b.A[1].every((m, i) => m.sl === i), 'slots are consistent after the replacement');
    quit(b);
  }
  {
    // サポート技・ほろびのうた・さいはい・おさきにどうぞ・サイドチェンジ・スキルスワップ
    const A = [mk('sheep', 'coaching decorate healpulse lifedew'), mk('sheep', 'perishsong gravity safeguard skillswap'), FILL(), FILL()],
      B = [mk('sheep', 'quash afteryou allyswitch instruct'), mk('sheep', 'tackle willowisp beatup hypervoice'), FILL(), FILL()];
    const b = start(A, B, true), [a, s] = b.A[0], [x, y] = b.A[1], N0 = { type: 'none' };
    turn(b, [ac(a, 'coaching'), N0], [N0, N0]); check(s.ie.atk === 1 && s.ie.def === 1 && a.ie.atk === 0, 'coaching raises the ally');
    turn(b, [ac(a, 'decorate', s), N0], [N0, N0]); check(s.ie.atk === 3 && s.ie.spa === 2, 'decorate raises the ally by 2');
    s.hp = 10; turn(b, [ac(a, 'healpulse', s), N0], [N0, N0]); check(s.hp >= 10 + Math.floor(s.F / 2) - 1, 'heal pulse heals the ally by half');
    s.hp = 10; a.hp = 10; turn(b, [ac(a, 'lifedew'), N0], [N0, N0]); check(s.hp > 10 && a.hp > 10, 'life dew heals both');
    a.ability = 'oblivious'; s.ability = 'guts'; a.ability = 'intimidate'; turn(b, [N0, ac(s, 'skillswap', a)], [N0, N0]); check(s.ability === 'intimidate' && a.ability === 'guts', 'skill swap swaps abilities');
    turn(b, [N0, ac(s, 'safeguard')], [N0, ac(y, 'willowisp', a)]); check(!a.status || b.field[0].safe > 0, 'safeguard is up');
    a.status = null; turn(b, [N0, N0], [N0, ac(y, 'willowisp', a)], 0.1); check(!a.status, 'safeguard stops status');
    turn(b, [N0, ac(s, 'gravity')], [N0, N0]); check(b.grav > 0, 'gravity is up');
    turn(b, [N0, N0], [ac(x, 'allyswitch'), N0]); check(b.A[1][0] === y && b.A[1][1] === x && x.sl === 1 && y.sl === 0, 'ally switch swaps the slots');
    const full = () => [a, s, x, y].forEach((q) => (q.hp = q.F));
    full(); turn(b, [N0, N0], [N0, ac(y, 'hypervoice')]); full(); const m = turn(b, [N0, N0], [ac(y, 'hypervoice'), ac(x, 'instruct')]); check((m.match(/ハイパーボイス/g) || []).length >= 2, 'instruct repeats the move');
    full();
    turn(b, [N0, ac(s, 'perishsong')], [N0, N0]); check(t.act(b).every((q) => q.perish === 3), 'perish song starts at 3');
    turn(b, [N0, N0], [N0, N0]); turn(b, [N0, N0], [N0, N0]);
    b.J[0][2].hp = b.J[0][2].F; const l0 = [a, s, x, y]; turn(b, [N0, N0], [N0, N0]); check(l0.every((q) => q.hp === 0), 'perish song knocks everyone out after 3 turns');
    until(() => b.oe === 'replace' || b.oe === 'select'); check(b.oe === 'replace', 'both sides choose two replacements');
    call(t.dFuR, b); until(() => b.oe === 'select'); check(t.act(b).length === 4 && t.act(b).every((q) => q.hp > 0 && !q.perish), 'four new Bromon are in');
    quit(b);
  }
  {
    // まもるの ガラスは、どんな ばめんでも その ターンの おわりに かならず きえる(つぎの ターンに のこらない)
    const N0 = { type: 'none' }, left = {};
    const glass = () => [...world.values()].filter((k) => k === 'Glass').length;
    const run = (n, b, f) => { let mx = 0; world.clear(); onBlock = () => { mx = Math.max(mx, glass()); }; f(); onBlock = null; const g = glass(); (g || !mx) && (left[n] = g + '/' + mx); quit(b); };
    const D2 = (am, bm, o) => start([mk('sheep', am), mk('sheep', 'protect rest kingsshield', o), FILL(), FILL()], [mk('sheep', bm), mk('sheep', 'protect rest'), FILL(), FILL()], true);
    const go = (n, am, bm, f) => { const b = D2(am, bm); run(n, b, () => f(b, b.A[0][0], b.A[0][1], b.A[1][0], b.A[1][1])); };
    for (const k of ['earthquake', 'surf', 'boomburst', 'lavaplume', 'explosion', 'petalblizzard', 'discharge'].filter((q) => F[q])) go('ally ' + k, k + ' rest', 'rest', (b, a, s) => turn(b, [ac(a, k), ac(s, 'protect')], [N0, N0]));
    go('no attack', 'rest', 'rest', (b, a, s, x) => turn(b, [N0, ac(s, 'protect')], [ac(x, 'rest'), N0]));
    go('both sides + quake', 'earthquake rest', 'rest', (b, a, s, x, y) => turn(b, [ac(a, 'earthquake'), ac(s, 'protect')], [N0, ac(y, 'protect')]));
    go('both allies', 'protect rest', 'rest', (b, a, s) => turn(b, [ac(a, 'protect'), ac(s, 'protect')], [N0, N0]));
    go('kings shield', 'earthquake rest', 'rest', (b, a, s) => turn(b, [ac(a, 'earthquake'), ac(s, 'kingsshield')], [N0, N0]));
    go('feint', 'rest', 'feint rest', (b, a, s, x) => turn(b, [N0, ac(s, 'protect')], [ac(x, 'feint', s), N0]));
    go('roar', 'rest', 'roar rest', (b, a, s, x) => turn(b, [N0, ac(s, 'protect')], [ac(x, 'roar', s), N0]));
    go('faints after feint', 'earthquake rest', 'feint rest', (b, a, s, x) => { s.hp = 1; turn(b, [N0, ac(s, 'protect')], [ac(x, 'feint', s), N0]); });
    { const a = mk('sheep', 'protect rest'), b = start([a, FILL(), FILL()], [mk('sheep', 'feint rest'), FILL(), FILL()], false); run('single feint', b, () => turn(b, ac(b.Q[0], 'protect'), ac(b.Q[1], 'feint'))); }
    { const a = mk('sheep', 'protect rest'), b = start([a, FILL(), FILL()], [mk('sheep', 'roar rest'), FILL(), FILL()], false); run('single roar', b, () => turn(b, ac(b.Q[0], 'protect'), ac(b.Q[1], 'roar'))); }
    check(!Object.keys(left).length, 'protect glass is gone at the end of the turn ' + JSON.stringify(left));
  }
  {
    // みかたの 特性を いかす: もらいび・いかりのつぼ・ぼうおん・てつのトゲ
    const A = [mk('sheep', 'lavaplume frostbreath perishsong boomburst'), mk('sheep', 'tackle rest', { ability: 'flashfire' }), FILL(), FILL()], b = start(A, [mk('sheep', 'tackle rest'), FILL(), FILL(), FILL()], true), [a, s] = b.A[0], [x] = b.A[1], N0 = { type: 'none' };
    turn(b, [ac(a, 'lavaplume'), N0], [N0, N0]); check(s.hp === s.F && s.flashFire && x.hp < x.F, 'flash fire: the ally absorbs lava plume and powers up');
    s.ability = 'angerpoint'; turn(b, [ac(a, 'frostbreath', s), N0], [N0, N0]); check(s.ie.atk === 6 && s.hp > 0, 'anger point: a sure crit from the ally maxes Attack');
    s.ability = 'soundproof'; s.hp = s.F; turn(b, [ac(a, 'boomburst'), N0], [N0, N0]); check(s.hp === s.F, 'soundproof ignores the ally boomburst'); for (const m of t.act(b)) m.hp = m.F;
    turn(b, [ac(a, 'perishsong'), N0], [N0, N0]); check(!s.perish && a.perish === 3 && x.perish === 3, 'soundproof ignores perish song');
    s.ability = 'ironbarbs'; const h = x.hp; turn(b, [N0, N0], [ac(x, 'tackle', s), N0]); check(x.hp < h, 'iron barbs hurts the attacker'); quit(b);
  }
  {
    // ついかの わざ
    const A = [mk('sheep', 'round pollenpuff boomburst psychup'), mk('sheep', 'round spotlight craftyshield junglehealing'), FILL(), FILL()],
      B = [mk('sheep', 'assurance poisongas bellydrum growl', { sp: t.Cu('H1') }), mk('sheep', 'venomdrench swift magneticflux holdhands'), FILL(), FILL()];
    for (const m of A.concat(B)) for (const q of m.moves) F[q.id] || check(false, 'no move ' + q.id);
    const b = start(A, B, true), [a, s] = b.A[0], [x, y] = b.A[1], N0 = { type: 'none' }, L = (m) => m.F - m.hp;
    const go = (a1, a2, c1, c2, r) => { for (const m of t.act(b)) { m.hp = m.F; m.status = null; m.Ve = 0; for (const k in m.ie) m.ie[k] = 0; m.moves.forEach((q) => (q.pp = 20)); } return turn(b, [a1 || N0, a2 || N0], [c1 || N0, c2 || N0], r); };
    go(ac(a, 'round', x)); const r1 = L(x); go(ac(a, 'round', x), ac(s, 'round', x)); check(Math.abs(L(x) / r1 - 3) < 0.15, `round: the second one is x2 (${(L(x) / r1).toFixed(2)} = 1 + 2)`);
    s.moves.forEach((q) => 0); go(null, null, ac(x, 'assurance', a)); const as1 = L(a); go(null, null, ac(x, 'assurance', a), ac(y, 'swift')); const b1 = L(a); go(null, null, null, ac(y, 'swift')); const sw = L(a);
    check(as1 > 0 && (Math.abs(b1 - sw - as1 * 2) <= 3 || Math.abs(b1 - sw - as1) <= 3), `assurance x1/x2 by order (${as1}, ${b1 - sw})`);
    x.Ie.spe = 1; go(null, null, ac(x, 'assurance', a), ac(y, 'swift')); check(Math.abs(L(a) - sw - as1 * 2) <= 3, 'assurance is x2 on a target that already took damage');
    for (const m of t.act(b)) m.hp = m.F; s.hp = 5; turn(b, [ac(a, 'pollenpuff', s), N0], [N0, N0]); check(s.hp > s.F / 2, 'pollen puff heals the ally'); go(ac(a, 'pollenpuff', x)); check(L(x) > 0, 'pollen puff damages a foe');
    go(ac(a, 'boomburst')); check(L(x) > 0 && L(y) > 0 && L(s) > 0, 'boomburst hits everyone else');
    go(null, null, ac(x, 'poisongas')); check(a.status === 'psn' && s.status === 'psn', 'poison gas hits both foes');
    turn(b, [N0, N0], [N0, ac(y, 'venomdrench')]); check(a.ie.spa === -1 && s.ie.spe === -1, 'venom drench lowers poisoned foes'); a.hp = 9; turn(b, [N0, ac(s, 'junglehealing')], [N0, N0]); check(!a.status && !s.status && a.hp > 9, 'jungle healing heals and cures both');
    go(null, null, null, ac(y, 'venomdrench')); check(a.ie.spa === 0, 'venom drench fails on healthy foes');
    go(null, ac(s, 'craftyshield'), ac(x, 'growl')); check(a.ie.atk === 0 && s.ie.atk === 0, 'crafty shield blocks status moves'); go(null, null, ac(x, 'growl')); check(a.ie.atk === -1 && s.ie.atk === -1, 'growl lowers both foes');
    go(ac(a, 'round', y), null, ac(x, 'bellydrum')); go(ac(a, 'psychup', x), null, null, null); x.ie.atk = 6; turn(b, [ac(a, 'psychup', x), N0], [N0, N0]); check(a.ie.atk === 6, 'psych up copies stat changes');
    go(null, null, null, ac(y, 'magneticflux')); check(x.ie.def === 1 && y.ie.spd === 1, 'magnetic flux raises both');
    go(null, ac(s, 'spotlight', x), null, null); go(ac(a, 'round', y), ac(s, 'spotlight', x)); check(L(x) > 0 && L(y) === 0, 'spotlight redirects moves');
    check(/つないだ/.test(go(null, null, null, ac(y, 'holdhands'))), 'hold hands does nothing but works'); quit(b);
    const c = start([mk('gorilla', 'matblock rest'), FILL(), FILL(), FILL()], [mk('sheep', 'swift growl'), FILL(), FILL(), FILL()], true), g = c.A[0][0], f = c.A[1][0]; g.Ie.spe = 999;
    turn(c, [ac(g, 'matblock'), N0], [ac(f, 'swift'), N0]); check(L(g) === 0 && L(c.A[0][1]) === 0, 'mat block protects both on the first turn'); turn(c, [ac(g, 'matblock'), N0], [ac(f, 'swift'), N0]); check(L(g) > 0, 'mat block fails after the first turn'); quit(c);
  }
  check(!errs.length && !ctx.__perr.length, 'rule: no runtime errors ' + (errs[0] || ctx.__perr[0] || ''));
}

// ===================== ai =====================
const LV = ['wood', 'stone', 'iron', 'gold', 'diamond', 'moon'];
function randomParty() {
  const party = keys.slice().sort(() => Math.random() - 0.5).filter((k, i, a) => j[k].W !== '禁止伝説' || a.findIndex((x) => j[x].W === '禁止伝説') === i).slice(0, 6);
  give(prof, party);
  for (const k of party) { prof.owned[k].moves = j[k].ae.slice().sort(() => Math.random() - 0.5).slice(0, 4); prof.owned[k].ability = rnd(j[k].se); }
}
// 人間がわは てきとうに クリック。もどり値 = かった がわ
function play(b, pid, sides) {
  let g = 0; const live = () => t.ie[pid] === b;
  until(() => b.oe === 'preview', 900); b.orders[0] = [0, 1, 2, 3]; if (sides) b.orders[1] = [0, 1, 2, 3]; call(t.Ds, b);
  while (live() && g++ < 300) {
    until(() => b.oe === 'select' || b.oe === 'replace' || !live()); if (!live()) break; clock += 500;
    const kind = b.oe, tn = b.turn;
    for (let i = 0; i < 120 && live() && b.oe === kind && b.turn === tn; i++) { for (const q of sides || [0]) call(t.J0, b, q, rnd(b.tsel[q] ? [10, 11, 12, 13] : [0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 6, 7])); if (i % 3 === 2) tick(1); }
    for (const q of [0, 1]) for (const s of [0, 1]) { const m = b.A[q][s]; m && (m.sl !== s || m.q !== q) && errs.push('slot mismatch'); }
  }
  g >= 300 && errs.push('battle too long'); tick(60); return b.Fe;
}
if (on('ai')) {
  const w = {};
  for (const lv of LV) { let n = 0; for (let i = 0; i < 6; i++) { randomParty(); call(t.Er, P, lv, null, true); tick(3); const b = t.ie[P]; if (!b) { errs.push('no battle ' + lv); break; } play(b, P) === 1 && n++; } w[lv] = n; }
  check(!errs.length && !ctx.__perr.length, `6 levels: battles run to the end, CPU wins vs random play ${JSON.stringify(w)} ${errs[0] || ctx.__perr[0] || ''}`);
  // 強さの順: CPU どうし(おなじ つくりかたの チーム)
  const duel = (a, b2, n) => {
    let win = 0;
    for (let g = 0; g < n; g++) {
      const f = g % 2, L = f ? [b2, a] : [a, b2]; let cb;
      // それぞれの ランクの チームと 考えかたで たたかう(あいてを みて チームを えらぶのは なし)
      const tm = (q) => () => { const o = t.Ao[L[q]], x = t.dbTeam(o, null, 'C'); t.evoTeam(x.team, o, 'C'); for (const m of x.team) m.q = q; return x.team; };
      ((ctx.__A = tm(0)), (ctx.__B = tm(1)));
      call(t.Er, P, 'diamond', null, true); ctx.__A = ctx.__B = null; tick(3); const b = t.ie[P]; if (!b) { errs.push('no duel'); break; } b.dlv = L[1];
      until(() => b.oe === 'preview', 900); const l = b.J[0].map((m, i) => [m, i]); b.orders[0] = l.filter((x) => x[0].cmb).concat(l.filter((x) => !x[0].cmb)).map((x) => x[1]).slice(0, 4); call(t.Ds, b);
      let k = 0; while (t.ie[P] === b && k++ < 200) { until(() => b.oe === 'select' || b.oe === 'replace' || t.ie[P] !== b); if (t.ie[P] !== b) break; if (b.oe === 'select') { b.choice[0] = call(t.dCpu, b, 0, L[0]); call(t.La, b); } else call(t.dFuR, b); tick(1); }
      b.Fe === (f ? 0 : 1) && win++; tick(40);
    }
    return win;
  };
  const N = 26, r = [[0, 3], [1, 4], [2, 5], [0, 5]].map(([a, b]) => [a, b, duel(a, b, N)]);
  for (const [a, b, n] of r) check(n > N * 0.5, `${LV[b]} beats ${LV[a]}: ${n}/${N}`);
  check(!errs.length && !ctx.__perr.length, 'ai: no runtime errors ' + (errs[0] || ctx.__perr[0] || ''));
}

// ===================== mode =====================
if (on('mode')) {
  en = true; prof.lang = 'en'; call(t.ht, P, 'home'); tick(30);
  const ui = () => (t.T[P].ui ? Object.values(t.T[P].ui.items).filter((x) => x.k !== 'i').length : 0); let mu = 0;
  const box = (l) => l.every((a, i) => a.x0 >= 0 && a.x1 <= 11 && a.y0 >= 0 && a.y1 <= 8 && l.every((b, k) => i === k || a.x1 < b.x0 || b.x1 < a.x0 || a.y1 < b.y0 || b.y1 < a.y0));
  check(box(t.li.battle) && box(t.li.double) && box(t.li.friend(t.T[P])) && t.li.double.filter((x) => /^tier_/.test(x.key)).length === 6, 'menu tiles fit (6 levels, free match, friend)');
  for (const h of ['battle', 'double', 'friend']) { call(t.ht, P, h); tick(20); }
  // メニューから 開始
  call(t.ht, P, 'double'); tick(5); call(t.Ii, P, 'tier_stone'); tick(5); let b = t.ie[P]; check(b && b.A && b.Ft === 'stone', 'the double screen starts a double battle'); b && quit(b);
  call(t.ht, P, 'cpu'); tick(5); call(t.Ii, P, 'tier_stone'); tick(5); b = t.ie[P]; check(b && !b.A, 'the CPU screen still starts a single battle'); b && quit(b);
  // 対戦画面の メッシュ数と 英語表示
  for (let i = 0; i < 4; i++) { randomParty(); call(t.Er, P, rnd(LV), null, true); tick(3); b = t.ie[P]; if (!b) { check(false, 'battle'); break; } play(b, P); }
  randomParty(); call(t.Er, P, 'gold', null, true); tick(3); b = t.ie[P]; until(() => b.oe === 'preview', 900); tick(5); mu = Math.max(mu, ui()); b.orders[0] = [0, 1, 2, 3]; call(t.Ds, b); until(() => b.oe === 'select'); tick(3); mu = Math.max(mu, ui()); call(t.J0, b, 0, 0); tick(2); mu = Math.max(mu, ui()); quit(b);
  check(mu > 10 && mu <= 66, 'UI meshes per player: ' + mu);
  for (const c of DB_COMBO) { const a = DB_SETS[c.A[0]], d = DB_SETS[c.B[0]]; call(t.dPlanMsg, { combo: { n: c.n, en: c.en, k: [a[0], d[0]], m: [a[5].split(' ')[0], d[5].split(' ')[0]] } }, P); }
  call(t.dPlanMsg, { combo: { plain: 1 } }, P);
  // タワー
  call(t.bi, P, 'tower'); tick(10); call(t.towerClick, P, t.T[P].its, 413); tick(5); mu = ui();
  check(t.T[P].twD === 1 && mu < 55, 'tower screen has the doubles switch');
  const tw0 = prof.tw.run;
  for (let i = 0; i < 6; i++) {
    randomParty(); call(t.towerStart, P); tick(3); b = t.ie[P];
    if (!b || !b.A) { check(false, 'tower doubles starts ' + [!!b, t.T[P].M, t.T[P].twD, prof.tut, t.T[P].homeScreen, prof.party]); break; }
    until(() => b.oe === 'preview', 900); b.orders[0] = [0, 1, 2, 3]; call(t.Ds, b); until(() => b.oe === 'select');
    // かったことに する
    ((b.Me = true), (b.Fe = 0), (b.oe = 'anim')); call(t.Is, b); until(() => t.ie[P] !== b); tick(60);
  }
  check(prof.tw2.run === 6 && prof.tw2.best === 6 && prof.tw2.boss === 1 && prof.tw.run === tw0, 'doubles tower keeps its own record ' + JSON.stringify(prof.tw2));
  randomParty(); call(t.bi, P, 'tower'); tick(5); call(t.towerStart, P); tick(3); b = t.ie[P]; const sv = JSON.parse(JSON.stringify(call(t.Xu, prof))), ld = call(t.e1, sv); check(ld.tw2.best === 6 && ld.dw[0] >= 6 && !!sv.t2, 'records are saved and loaded'); quit(b);
  // ドラフト
  randomParty(); call(t.bi, P, 'draft'); tick(5); call(t.draftClick, P, t.T[P].its, 653); call(t.draftClick, P, t.T[P].its, 641); tick(5); const dr = t.T[P].dr;
  check(dr && dr.dbl === 1 && dr.pool.every((k) => DB_SETS[dr.sets[k]] && DB_SETS[dr.sets[k]][0] === k), 'draft uses doubles sets');
  let g = 0; while (dr && (dr.st === 'pick' || dr.st === 'reveal') && g++ < 400) { if (dr.st === 'pick') { call(t.draftClick, P, t.T[P].its, 623); call(t.draftClick, P, t.T[P].its, 622); tick(3); } else if (dr.lot && !dr.lot.done) { tick(10); call(t.draftClick, P, t.T[P].its, 690); tick(5); call(t.draftClick, P, t.T[P].its, 698); tick(3); } else { tick(10); call(t.draftClick, P, t.T[P].its, 633); } }
  check(dr && dr.st === 'review', 'draft finished: ' + (dr && dr.st) + ' ' + (dr && dr.teams[0].mons.length));
  if (dr && dr.st === 'review') { call(t.drStartTournament, dr, P); tick(3); call(t.draftStart, P); tick(3); b = t.ie[P]; check(b && b.A && b.draft && b.dlv !== undefined, 'draft match is a double battle (level ' + (b && b.dlv) + ')'); if (b) { play(b, P); check(dr.stages.some((s) => s.some((m) => (m.a === 0 || m.b === 0) && m.w !== null)), 'draft match result recorded'); } }
  // フレンド(人間どうし)
  const P2 = 'p2', f2 = join(P2); f2.lang = 'en'; give(f2, ['pig', 'wolf', 'gorilla', 'spiritstag', 'huntress', 'irongolem']);
  for (const x of [P, P2]) { t.ie[x] && call(t.Xr, t.ie[x], true); call(t.ht, x, 'home'); } tick(40);
  call(t.Ii, P, 'friend2'); tick(5); call(t.Ii, P, 'room_go'); call(t.zo, P2, 'private', 1, false); tick(60); check(!t.ie[P], 'singles and doubles do not match');
  call(t.Et, P2); call(t.zo, P2, 'private', 1, true); until(() => t.ie[P], 400); b = t.ie[P]; check(b && b.A && b.pvp && t.ie[P2] === b, 'friend double battle starts');
  if (b) { const r = play(b, P, [0, 1]); check(r !== undefined, 'friend double battle ends, winner ' + r); }
  // たいせん中の 退出
  call(t.Er, P, 'moon', null, true); tick(3); b = t.ie[P]; until(() => b.oe === 'preview', 900); b.orders[0] = [0, 1, 2, 3]; call(t.Ds, b); until(() => b.oe === 'select'); tick(5);
  for (const x of [P, P2]) { call(ctx.onPlayerLeave, x); players.splice(players.indexOf(x), 1); } tick(120);
  check(meshes.size === 0 && throws.size === 0, `everything is removed after leaving (meshes ${meshes.size}, mobs ${mobs.size}, throws ${throws.size})`);
  check(!Object.keys(jp).length, 'no untranslated Japanese in English: ' + Object.keys(jp).slice(0, 8).join(' | '));
  check(!errs.length && !ctx.__perr.length, 'mode: no runtime errors ' + (errs[0] || ctx.__perr[0] || ''));
}
console.log(fails ? 'FAILED ' + fails : 'ALL PASSED');
process.exit(fails ? 1 : 0);
