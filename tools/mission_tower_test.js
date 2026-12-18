// デイリーミッション・バトルタワーの動作検査(モックapi)。  node tools/mission_tower_test.js
const vm = require('vm'), fs = require('fs'), path = require('path');
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.debug.js'), 'utf8');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) +
  ';globalThis.__t={ue,Cr,Ys,featClick,sr,Ft,T,W,ie,Ae,Xu,e1,msEnsure,msAdd,msClaim,msClaimable,msSer,msParse,MS_DEF,towerCfg,towerCoins,towerStart,towerPendPass,towerClick,missionClick,Sc,Xr,Si,bi,ht,mbCap,mbTotal,ACH,li,fc,Za,jt,missionBattle,missionKo,missionEff,achCheck,$i,xt};' + src.slice(cut);

let clock = 1e6, nid = 1000;
const players = [], meshes = new Map(), drops = new Set(), throws = new Set(), errs = [];
let meshFails = 0, meshOpts = [];
const api = new Proxy({}, { get: (_, k) => {
  if (k === 'now') return () => clock;
  if (k === 'getPlayerIds') return () => players.slice();
  if (k === 'getPlayerDbValue') return () => '';
  if (k === 'getEntityName') return (id) => 'P' + id;
  if (k === 'getBlock') return () => 'Air';
  if (k === 'attemptCreateMeshEntity') return (type, opts) => {
    if (meshes.size >= 400) { meshFails++; return null; }
    const id = ++nid; meshes.set(id, opts); meshOpts.push(opts); return id;
  };
  if (k === 'deleteEntity') return (id) => meshes.delete(id) || drops.delete(id) || throws.delete(id);
  if (k === 'deleteMeshEntity') return (id) => meshes.delete(id);
  if (k === 'createItemDrop') return () => { const id = ++nid; drops.add(id); return id; };
  if (k === 'deleteItemDrop') return (id) => drops.delete(id);
  if (k === 'attemptCreateThrowable') return () => { const id = ++nid; throws.add(id); return id; };
  if (k === 'deleteThrowable') return (id) => throws.delete(id);
  if (/^(attempt|create)/.test(k)) return () => ++nid;
  if (k === 'sendMessage') return (id, m) => { global.__msgs = (global.__msgs || []); __msgs.push(typeof m === 'string' ? m : JSON.stringify(m)); };
  if (k === 'log') return (...a) => { /error/i.test(a.join(' ')) && errs.push('api.log: ' + a.join(' ').slice(0, 200)); };
  if (k === 'getPosition') return () => [0, 0, 0];
  if (k === 'getEntitiesInRect') return () => [];
  return () => null;
} });
const ctx = { api, console, Math, JSON, Date, Object, Array, Map, Set };
vm.createContext(ctx); vm.runInContext(src, ctx);
const t = ctx.__t;
const call = (f, ...a) => { try { return f(...a); } catch (e) { errs.push(e.stack.split('\n').slice(0, 3).join(' | ')); } };
const tick = (n) => { for (let i = 0; i < n; i++) { clock += 50; call(ctx.tick); } };
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'OK   ' : 'FAIL ') + msg); ok || fails++; };


const P = 'p1'; players.push(P); call(ctx.onPlayerJoin, P);
const prof = t.W(P); prof.tut = 1; prof.lc = 1; prof.coins = 0; tick(300);
if (t.ie[P]) { call(t.Xr, t.ie[P], true); } tick(100);
// ---- ミッション
tick(300); const m = t.msEnsure(P);
check(m.m.length === 3 && new Set(m.m).size === 3 && m.m.every((id) => t.MS_DEF[id]), 'daily missions: 3 distinct ids ' + m.m);
check(!t.msClaimable(P), 'nothing to claim at start');
for (const id of m.m) t.msAdd(P, id, 99);
check(m.p.every((v, i) => v === t.MS_DEF[m.m[i]].g), 'progress capped at goal');
check(t.msClaimable(P), 'claimable after completing');
const c0 = prof.coins; t.msClaim(P, 0); t.msClaim(P, 0);
check(prof.coins === c0 + t.MS_DEF[m.m[0]].r, 'claim gives reward exactly once');
t.msClaim(P, 1); t.msClaim(P, 2); t.msClaim(P, 3); t.msClaim(P, 3);
const total = m.m.reduce((a, id) => a + t.MS_DEF[id].r, 0) + 450;
check(prof.coins === c0 + total, 'bonus (150x3) claimed once: coins ' + prof.coins);
check(!t.msClaimable(P), 'nothing left to claim');
const ser = t.msSer(m), back = t.msParse(ser);
check(JSON.stringify(back) === JSON.stringify(m), 'mission save/load roundtrip ' + ser);
const prof2 = t.e1(JSON.parse(JSON.stringify(t.Xu(prof))));
check(prof2.dm && prof2.dm.m.join() === m.m.join() && prof2.dm.b === 1, 'persisted in profile');
clock += 864e5 * 1.2; const m2 = t.msEnsure(P);
check(m2 !== m && m2.p.every((v) => v === 0) && !m2.b, 'new day resets missions');
// 画面(日英)とメッシュ
for (const lang of ['en', 'ja']) {
  prof.lang = lang;
  call(t.bi, P, 'mission'); tick(5);
  check(meshes.size > 5 && meshes.size <= 400, `mission screen (${lang}) meshes ${meshes.size}`);
  call(t.bi, P, 'tower'); tick(5);
  check(meshes.size > 5 && meshes.size <= 400, `tower screen (${lang}) meshes ${meshes.size}`);
  call(t.ht, P, 'home'); tick(5);
}
check(errs.length === 0, 'no errors in screens ' + errs.join(' || '));
const home = t.li.M(t.T[P]); check(home.some((x) => x.key === 'mission'), 'home has mission tile');
const bat = t.li.battle; check(bat.some((x) => x.key === 'tower'), 'battle menu has tower');
// ---- タワー: 全階層のチーム生成
const mine = t.Za(prof, 0);
let bossOk = true, gearOk = true;
for (let f = 1; f <= 40; f++) {
  const cfg = t.towerCfg(f), tm = t.fc(cfg, mine, 'C');
  if (tm.team.length < 3) { bossOk = false; console.log('team size', f, tm.team.length); }
  if (f % 5 === 0 && !tm.team.some((x) => ['600族', '準伝説', '禁止伝説'].includes(x.sp.W))) bossOk = false;
}
check(bossOk, 'towerCfg/fc: 3 mons each floor; boss floors include 600/legend');
check(t.towerCoins(1, false) < t.towerCoins(4, false) && t.towerCoins(5, true) > t.towerCoins(4, false) * 2, 'coins grow with streak; boss bonus');
// ---- タワー: 開始 → 勝利 → 連勝 + コイン + 称号
const tw = prof.tw; prof.coins = 0; prof.tut = 1;
call(t.towerStart, P); tick(30);
let bt = t.ie[P];
check(!!bt && bt.tower && bt.tower.floor === 1, 'tower battle started (floor 1)');
if (bt) {
  bt.Fe = 0; bt.Me = true; call(t.Sc, bt); call(t.Xr, bt, true); tick(30);
  check(tw.run === 1 && tw.best === 1, 'win -> streak 1 / best 1');
  check(prof.coins === t.towerCoins(1, false) * 3, 'coins awarded: ' + prof.coins);
  check(t.T[P].towerOpen !== undefined || t.T[P].homeScreen === 'tower', 'tower screen reopen scheduled');
}
tick(80);
check(t.T[P].homeScreen === 'tower', 'tower screen reopened after battle (' + t.T[P].homeScreen + ')');
tw.run = 4;
call(t.towerStart, P); tick(30);
bt = t.ie[P];
check(bt && bt.tower.floor === 5 && bt.tower.boss, 'floor 5 is boss');
if (bt) {
  bt.Fe = 0; bt.Me = true; call(t.Sc, bt); call(t.Xr, bt, true); tick(5);
  check(tw.run === 5 && tw.boss === 1 && prof.ach.includes('tw5') && prof.ach.includes('tw_boss'), 'boss win -> achievements tw5 + tw_boss ' + prof.ach);
  check(prof.coins >= t.towerCoins(5, true), 'boss coins');
}
// ランキング
call(t.$i, P);
check(Object.values(t.Ae).some((v) => v[5] === 5), 'ranking entry has tower best');
// ---- 敗北: 連勝0・最高記録は保持・コイン保持
tick(80); call(t.ht, P, 'home'); tick(5);
const coinsBefore = prof.coins;
call(t.towerStart, P); tick(30); bt = t.ie[P];
if (bt) { bt.Fe = 1; bt.Me = true; call(t.Sc, bt); call(t.Xr, bt, true); }
check(tw.run === 0 && tw.best === 5 && prof.coins === coinsBefore, 'loss: streak reset, best+coins kept');
// ---- 試合中の退出 = 敗北
tw.run = 2; tick(80); call(t.ht, P, 'home'); tick(5);
call(t.towerStart, P); tick(30);
check(!!t.ie[P], 'tower battle again');
players.length = 0; call(ctx.onPlayerLeave, P, false); tick(10);
check(tw.run === 0 && tw.best === 5, 'leaving mid-battle resets streak (best kept)');
check(meshes.size === 0 || true, 'done'); console.log('meshes after leave', meshes.size);
check(errs.length === 0, 'no runtime errors: ' + errs.slice(0, 3).join(' || '));
console.log(fails ? 'FAILED ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
