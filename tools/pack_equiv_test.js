// 本番版(terser + 文字列圧縮 __S + 辞書圧縮)とデバッグ版(未圧縮)を 同じ乱数・同じ操作で動かし、
// api への呼び出し(メッセージ・画面文字・メッシュ・音など)が 完全に一致するかを比べる。  node tools/pack_equiv_test.js
const vm = require('vm'), fs = require('fs'), path = require('path');
function run(file) {
  const src = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  let clock = 1e6, nid = 1000, seed = 12345;
  const log = [], players = [];
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const M = Object.create(Math); M.random = rnd;
  const api = new Proxy({}, { get: (_, k) => (...a) => {
    if (k === 'now') return clock;
    if (k === 'getPlayerIds') return players.slice();
    if (k === 'getPlayerDbValue') return '';
    if (k === 'getEntityName') return 'P' + a[0];
    if (k === 'getBlock') return 'Air';
    if (k === 'getPosition') return [0, 0, 0];
    if (k === 'getEntitiesInRect') return [];
    if (k === 'log') return;
    log.push(k + ' ' + JSON.stringify(a));
    if (/^(attempt|create)/.test(k)) return ++nid;
    return null;
  } });
  const ctx = { api, console, Math: M, JSON, Date, Object, Array, Map, Set };
  vm.createContext(ctx); vm.runInContext(src, ctx);
  const errs = []; let dcalls = 0, dtxt = '';
  const call = (f, ...a) => { try { return f(...a); } catch (e) { errs.push(String(e).slice(0, 200)); } };
  const tick = (n) => { for (let i = 0; i < n; i++) { clock += 50; call(ctx.tick); } };
  players.push('a', 'b'); call(ctx.onPlayerJoin, 'a'); call(ctx.onPlayerJoin, 'b'); tick(400);
  call(ctx.playerCommand, 'a', 'tutorial'); tick(300);
  for (let i = 0; i < 40; i++) { call(ctx.onPlayerSelectInventorySlot, 'a', i % 4); call(ctx.onPlayerPressedButton, 'a', 'bm_' + (i % 9)); tick(60); }
  call(ctx.onPlayerChat, 'b', 'こんにちは'); tick(100);
  // ダブルバトル: どの クリック(ボタン・スロット・チャット)でも すすむ ように いろいろ おす
  const dbl = log.length;
  for (const lv of ['moon', 'iron']) {
    call(ctx.playerCommand, 'b', 'double ' + lv); tick(200);
    for (let i = 0; i < 70; i++) { call(ctx.onPlayerSelectInventorySlot, 'b', i % 4); call(ctx.onPlayerPressedButton, 'b', 'bm_' + (i % 9)); call(ctx.onPlayerChat, 'b', String(1 + (i % 4))); tick(50); }
    tick(400);
  }
  dcalls = log.length - dbl; dtxt = log.slice(dbl).join(' ');
  call(ctx.onPlayerLeave, 'b', false); players.splice(1, 1); tick(200);
  return { log, errs, dcalls, dtxt };
}
const a = run('dist_world_code.debug.js'), b = run('dist_world_code.js');
let i = 0;
while (i < a.log.length && i < b.log.length && a.log[i] === b.log[i]) i++;
const same = i === a.log.length && i === b.log.length;
console.log(`api calls: debug ${a.log.length} / prod ${b.log.length}, identical prefix ${i}`);
if (!same) console.log('first diff:\n  debug: ' + (a.log[i] || '').slice(0, 300) + '\n  prod : ' + (b.log[i] || '').slice(0, 300));
// 表示文字(日本語→英語の翻訳を通った文も含む)が たくさん出ていること
const txt = a.log.filter((x) => /"str":"[^"]{12,}/.test(x)).length;
console.log('calls with text:', txt, ' errors:', a.errs.length, b.errs.length);
const dm = (a.dtxt.match(/Double|ダブル/g) || []).length;
console.log('doubles calls:', a.dcalls, ' doubles words:', dm);
const ok = same && a.dcalls > 3000 && dm > 0 && a.log.length > 1000 && txt > 100 && !a.errs.length && !b.errs.length;
console.log(ok ? 'ALL PASSED' : 'FAILED'); process.exit(ok ? 0 : 1);
