// メッシュ予算・退出時の全削除・技演出(全技)の実行時エラー/寿命を、上限400を再現したモック api で検査する。
//   node tools/mesh_fx_test.js
const vm = require('vm'), fs = require('fs'), path = require('path');
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.debug.js'), 'utf8');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) +
  ';globalThis.__t={featClick,sr,Ft,T,W,ie,Q,F,mbLive,mbCnt,mbOpen,mbCap,mbTotal,mbPass,fxReg,fxSweep,E1,F1,wi,ht,fxCat,m0,ue};' + src.slice(cut);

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

// ---- 1. 6人が同時に「ずかん」を開く: 部屋400以下・1人60以下・必須部品は全員分そろう
for (let i = 1; i <= 6; i++) { const p = 'p' + i; players.push(p); call(ctx.onPlayerJoin, p); }
tick(200);
for (const p of players) { t.T[p] && (call(t.ht, p, 'home')); }
tick(5);
for (const p of players) call(t.E1, p);
tick(30);
const per = players.map((p) => t.mbCnt[p] || 0);
console.log('per-player meshes', per.join(','), 'room total', meshes.size, 'cap', t.mbCap());
check(meshes.size <= 400, 'room total <= 400');
check(t.mbTotal() === meshes.size, 'ledger matches live meshes');
check(per.every((n) => n <= t.mbCap() + 12), 'each player near/below cap (essentials always kept)');
check(per.every((n) => n > 20), 'every player got their screen');
check(meshOpts.every((o) => o.hideDist === 38), 'all meshes have hideDist 38');

// ---- 2. 1人が閉じる → 残りの人の上限が上がり、減らした飾りが作り直される
const before = players.map((p) => (t.T[p].ui ? t.T[p].ui.short : 0));
call(t.F1, 'p1'); tick(20);
check(!(t.mbCnt.p1 > 0) || !t.T.p1.ui, 'closed screen releases meshes');
console.log('short before', before.join(','), 'after', players.map((p) => (t.T[p].ui ? t.T[p].ui.short : '-')).join(','));

// ---- 3. 退出: その人のメッシュが 100% 消える
const left = 'p3', had = t.mbCnt[left] || 0;
players.splice(players.indexOf(left), 1); call(ctx.onPlayerLeave, left, false); tick(12);
const remain = [...t.mbLive.values()].filter((p) => p === left).length;
check(remain === 0 && !t.mbCnt[left], `leave removes all meshes (${had} -> ${remain})`);
check(t.mbTotal() === meshes.size, 'ledger still matches after leave');

// ---- 4. 退出したのに通知が来なかった人(リーク)も定期処理で掃除される
const ghost = 'p4'; players.splice(players.indexOf(ghost), 1); tick(12);
check(![...t.mbLive.values()].includes(ghost), 'orphaned meshes purged by mbPass');

// ---- 5. 生成失敗(null) → クラッシュせず数秒後に自動リトライ
const p5 = 'p5'; call(t.F1, p5); tick(3);
const fill = []; while (meshes.size < 400) { const id = ++nid; meshes.set(id, {}); fill.push(id); }
call(t.E1, p5); tick(3);
const failed = t.T[p5].ui && t.T[p5].ui.fail;
check(failed > 0, 'creation failures recorded (no crash): ' + failed);
for (const id of fill) meshes.delete(id);
clock += 3000; tick(12);
check(t.T[p5].ui && t.T[p5].ui.fail === 0 && (t.mbCnt[p5] || 0) > 20, 'retry rebuilt the screen after space freed');

// ---- 6. 全技の演出: 実行時エラーなし・終了時にメッシュ0・寿命後にアイテム実体0
for (const p of players.slice()) { call(t.F1, p); }
players.length = 0; players.push('b1'); call(ctx.onPlayerJoin, 'b1'); tick(300);
t.T.b1.its && call(t.featClick, 'b1', t.T.b1.its, 500); tick(100);
for (const k of Object.keys(t.ie)) delete t.ie[k];
call(ctx.playerCommand, 'b1', 'tutorial'); tick(80);
const bt = t.ie.b1;
check(!!bt, 'battle started');
if (bt) {
  const atk = bt.J[0][0], def = bt.J[1][0];
  atk.ne = def; def.ne = atk; bt.Q = [atk, def];
  const keys = Object.keys(t.m0); const cats = {};
  const errBefore = errs.length; let maxLive = 0, leaked = 0;
  for (const k of keys) {
    cats[t.fxCat({ o: t.m0[k] }) || '-'] = (cats[t.fxCat({ o: t.m0[k] }) || '-'] || 0) + 1;
    const fxBefore = [...t.mbLive.keys()].length;
    let a; try { a = t.Q[k]({ b: bt, yt: atk, Y: def, Kt: { V: true, hits: 3 } }); } catch (e) { errs.push(k + ': ' + e.message); continue; }
    for (let f = 0; f < a.ue; f++) { try { a.ve(f); } catch (e) { errs.push(k + '@' + f + ': ' + e.stack.split('\n').slice(0,3).join(' | ')); break; } maxLive = Math.max(maxLive, meshes.size); clock += 50; }
    leaked += Math.max(0, [...t.mbLive.keys()].length - fxBefore);
    atk.hp = atk.F || 100; def.hp = def.F || 100;
  }
  console.log('categories', JSON.stringify(cats));
  check(errs.length === errBefore, `all ${keys.length} move animations ran without errors`);
  check(leaked === 0, 'no fx meshes left after each move (leaked ' + leaked + ')');
  console.log('max live meshes during fx', maxLive, 'fxReg size', t.fxReg.size);
  clock += 4000; call(t.fxSweep);
  const live = [...t.fxReg.values()].length;
  check(live === 0, 'all fx drops/throwables removed after TTL (' + live + ')');
}
console.log(errs.length ? 'ERRORS\n' + errs.slice(0, 10).join('\n') : 'no runtime errors');
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
process.exitCode = fails || errs.length ? 1 : 0;
