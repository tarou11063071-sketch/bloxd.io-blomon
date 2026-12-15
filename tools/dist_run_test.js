// 本番用(圧縮+名前短縮済み)の dist_world_code.js が 実際に動くかの検査。  node tools/dist_run_test.js
const vm = require('vm'), fs = require('fs'), path = require('path');
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.js'), 'utf8');
// 本番は2ファイル(index.js が i18n_dict.js を import)。vm.Script は import を読めないので、
// 辞書ファイルを (()=>{...; return 名前})() で評価した値を import の代わりに const で与えて 1つのスクリプトにする
const imp = /^import\s*\{([^}]*)\}\s*from\s*"[^"]*";?\s*/.exec(src);
if (imp) {
  const dict = fs.readFileSync(path.join(__dirname, '..', 'dist_i18n_dict.js'), 'utf8');
  const m = /export\s*\{([^}]*)\}\s*;?\s*$/.exec(dict);
  const ex = {}; m[1].split(',').forEach(x => { const [a, b] = x.trim().split(/\s+as\s+/); ex[b || a] = a; });
  const body = dict.slice(0, m.index) + ';return {' + Object.keys(ex).map(k => k + ':' + ex[k]).join(',') + '};';
  const names = imp[1].split(',').map(x => { const [a, b] = x.trim().split(/\s+as\s+/); return [a, b || a]; });
  src = 'const __d=(()=>{' + body + '})();' + names.map(([a, b]) => 'const ' + b + '=__d.' + a + ';').join('') + src.slice(imp[0].length);
}
const cut = src.lastIndexOf('})();');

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
const call = (f, ...a) => { try { return f(...a); } catch (e) { errs.push(e.stack.split('\n').slice(0, 3).join(' | ')); } };
const tick = (n) => { for (let i = 0; i < n; i++) { clock += 50; call(ctx.tick); } };
let fails = 0;
const check = (ok, msg) => { console.log((ok ? 'OK   ' : 'FAIL ') + msg); ok || fails++; };



players.push('a', 'b');
call(ctx.onPlayerJoin, 'a'); call(ctx.onPlayerJoin, 'b');
tick(400);
for (const k of ['tick','onPlayerJoin','onPlayerLeave','onPlayerClick','playerCommand','onPlayerSelectInventorySlot','onPlayerPressedButton'])
  check(typeof ctx[k] === 'function', 'hook defined: ' + k);
call(ctx.playerCommand, 'a', 'tutorial'); tick(200);
call(ctx.onPlayerLeave, 'b', false); players.splice(1, 1); tick(50);
check(errs.length === 0, 'no runtime errors in production build: ' + errs.slice(0, 3).join(' || '));
console.log(fails ? 'FAILED ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
