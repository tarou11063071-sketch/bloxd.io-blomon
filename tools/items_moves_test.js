// 持ち物 全種と 変化技 全部を、じっさいの ターン進行(モックapi)で うごかして 効果を 確かめる。  node tools/items_moves_test.js
//   VERBOSE=1 で 変化技ごとの 結果を ぜんぶ 表示
const vm = require('vm'), fs = require('fs'), path = require('path');
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.debug.js'), 'utf8');
const rep = (a, b) => { if (!src.includes(a)) throw new Error('patch point not found: ' + a); src = src.replace(a, b); };
// p() の中の例外・メッセージ・行動順を 記録する
rep('function p(e){try{return e()}catch(_){return}}', 'function p(e){try{return e()}catch(_){(globalThis.__perr=globalThis.__perr||[]).push(String(_&&_.stack||_).slice(0,300))}}');
rep('function M(e,t,n){', 'function M(e,t,n){(globalThis.__msg=globalThis.__msg||[]).push(String(t).replace(/[\\u0001-\\u0005]\\d?/g,""));');
rep('function Pf(e,t){', 'function Pf(e,t){(globalThis.__ord=globalThis.__ord||[]).push(t.q);');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) + ';globalThis.__t={T,W,ie,Xr,Er,Ds,J0,os,F,ne,Vs,nt,Po,Za,mr};' + src.slice(cut);

let clock = 1e6, nid = 1000;
const players = [], errs = [];
const api = new Proxy({}, { get: (_, k) => {
  if (k === 'now') return () => clock;
  if (k === 'getPlayerIds') return () => players.slice();
  if (k === 'getPlayerDbValue') return () => '';
  if (k === 'getEntityName') return (id) => 'P' + id;
  if (k === 'getBlock') return () => 'Air';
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

const P = 'p1'; players.push(P); call(ctx.onPlayerJoin, P);
const prof = t.W(P); prof.tut = 1; prof.lc = 1; tick(300);
if (t.ie[P]) call(t.Xr, t.ie[P], true); tick(60);
const party = ['pig', 'cow', 'wolf', 'sheep', 'horse', 'bear'];
for (const k of party) prof.owned[k] = t.os(k);
prof.party = party.slice();
let bt = null;
const until = (f, n) => { for (let i = 0; i < (n || 3000) && !f(); i++) tick(1); return f(); };
function newBattle() {
  bt && t.ie[P] && call(t.Xr, bt, true); tick(20);
  call(t.Er, P, 'stone'); tick(40); bt = t.ie[P];
  until(() => bt.oe === 'preview', 400); bt.orders[0] = [0, 1, 2]; call(t.Ds, bt); until(() => bt.oe === 'select');
}
const mv = (ids) => ids.map((id) => ({ id, pp: 99, maxPp: 99 }));
const zero = () => ({ atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0 });
// 場を まっさらに して(必要なら 新しい バトル)、ステータスを ととのえる
function reset(me, cpu) {
  if (!bt || bt.Me || bt.oe !== 'select' || bt.Q.some((m) => !m || m.hp <= 0)) newBattle();
  const [a, b] = bt.Q;
  for (const m of [a, b])
    Object.assign(m, { status: null, It: 0, ie: zero(), ieD: null, itemGone: !1, item: null, choiceLock: null, Ee: 0, Te: 0, nt: null, drowsy: 0, St: !1, focus: !1, ht: null, bound: null, salted: !1, _e: null, jt: 1, flinched: !1, enduring: !1, undyingUsed: !1, flashFire: !1, Nt: !1, vt: !1 });
  Object.assign(b, { ability: 'clearbody', F: 9999, hp: 9999, Ye: 9999, G: ['normal'] });
  Object.assign(a, { hp: a.F, Ye: a.F, ability: 'naturalcure', G: ['normal'] });
  b.ie.acc = 6; // あいての 技は かならず あたる(命中の ぶれで 結果が かわらないように)
  bt.field = [{}, {}]; bt.He.forEach((h) => Object.assign(h, { rocks: !1, spikes: 0 })); bt.ce = null; bt.trickRoom = 0;
  a.moves = mv(me); b.moves = mv(cpu);
  return [a, b];
}
const turn = (slot) => { ctx.__msg = []; ctx.__ord = []; call(t.J0, bt, 0, slot || 0); until(() => bt.oe === 'select' || bt.Me); return ctx.__msg.join(' / '); };

// ================= 持ち物 =================
const res = {};
const it = (k, ok, info) => { res[k] = 1; check(ok, `item ${k}: ${t.ne[k].name} ${info || ''}`); };
{ let [a] = reset(['swordsdance'], ['swordsdance']); a.item = 'apple'; a.hp = a.Ye = Math.floor(a.F / 2); const h = a.hp; turn(); it('apple', a.hp === h + Math.max(1, Math.trunc(a.F / 16)), `${h}->${a.hp}`); }
{ let [a, b] = reset(['swordsdance'], ['tackle']); a.item = 'melon'; a.hp = a.Ye = Math.floor(a.F / 2) + 3; const m = turn(); it('melon', a.itemGone && /りんご/.test(m), `hp ${a.hp}/${a.F} ${a.key} ${m.slice(0, 160)}`); }
{ let [a] = reset(['swordsdance'], ['swordsdance']); a.item = 'rotten'; const h = a.hp; turn(); it('rotten', a.hp === h - Math.trunc(a.F / 8), `${h}->${a.hp} (non-ghost loses 1/8)`); }
{ let [a] = reset(['swordsdance', 'tackle'], ['swordsdance']); a.item = 'vest'; const sp = t.Vs(bt.Q[1], a, t.F.flamethrower, false, 100); a.item = null; const sp0 = t.Vs(bt.Q[1], a, t.F.flamethrower, false, 100); a.item = 'vest'; it('vest', t.Po(a, 0) && !t.Po(a, 1) && sp < sp0, `status move blocked, sp.dmg ${sp0}->${sp}`); }
{ let [a, b] = reset(['swordsdance'], ['tackle']); a.item = 'sash'; b.Ie.atk = 99999; const m = turn(); it('sash', a.hp === 1 && a.itemGone, `hp ${a.hp} ${m.slice(0, 120)}`); }
{ let [a, b] = reset(['swordsdance'], ['tackle']); a.item = 'helmet'; const h = b.hp; turn(); it('helmet', b.hp === h - Math.trunc(b.F / 6), `cpu ${h}->${b.hp}`); }
for (const [mvId, st] of [['willowisp', 'brn'], ['toxic', 'psn'], ['thunderwave', 'par'], ['spore', 'slp'], ['sleeppowder', 'slp']]) {
  if (!t.F[mvId]) continue;
  let [a, b] = reset(['swordsdance'], [mvId]); a.item = 'goldbar'; b.Ie.spe = 1; a.G = ['normal']; const m = turn();
  it('goldbar', !a.status && a.itemGone && /牛乳/.test(m), `cures ${st} from ${mvId}: status=${a.status} msg=${m.slice(0, 80)}`);
}
{ // 牛乳: ターンの おわりに かかる じょうたい(どくのくすり)
  let [a] = reset(['swordsdance'], ['swordsdance']); a.item = 'goldbar'; a.status = null; a.drowsy = 1; turn();
  it('goldbar', !a.status && a.itemGone, `cures sleep from yawn (drowsy) status=${a.status}`);
}
{ let [a] = reset(['tackle'], ['growl']); a.item = 'whiteherb'; const m = turn(); it('whiteherb', a.ie.atk === 0 && a.itemGone && /しろいブロック/.test(m), `atk stage ${a.ie.atk} ${m.slice(0, 120)}`); }
{ let [a] = reset(['tackle'], ['swordsdance']); const d0 = t.Vs(a, bt.Q[1], t.F.tackle, false, 100); a.item = 'band'; const d1 = t.Vs(a, bt.Q[1], t.F.tackle, false, 100); a.moves = mv(['tackle', 'swordsdance']); turn(); it('band', d1 > d0 * 1.3 && t.Po(a, 1), `dmg ${d0}->${d1}, locked into tackle`); }
{ let [a] = reset(['flamethrower'], ['swordsdance']); const d0 = t.Vs(a, bt.Q[1], t.F.flamethrower, false, 100); a.item = 'specs'; const d1 = t.Vs(a, bt.Q[1], t.F.flamethrower, false, 100); it('specs', d1 > d0 * 1.4, `${d0}->${d1}`); }
{ let [a] = reset(['tackle'], ['swordsdance']); const s0 = t.nt(a); a.item = 'scarf'; it('scarf', t.nt(a) === Math.trunc(s0 * 1.5), `${s0}->${t.nt(a)}`); }
{ let [a, b] = reset(['tackle'], ['swordsdance']); const d0 = t.Vs(a, b, t.F.tackle, false, 100); a.item = 'lifeorb'; const d1 = t.Vs(a, b, t.F.tackle, false, 100); const h = a.hp; turn(); it('lifeorb', d1 > d0 * 1.2 && a.hp === h - Math.trunc(a.F / 10), `dmg ${d0}->${d1} hp ${h}->${a.hp}`); }
{ let [a, b] = reset(['tackle'], ['swordsdance']); b.G = ['grass']; const d0 = t.Vs(a, b, t.F.flamethrower, false, 100); a.item = 'expert'; const d1 = t.Vs(a, b, t.F.flamethrower, false, 100); b.G = ['normal']; it('expert', d1 > d0 * 1.15, `${d0}->${d1}`); }
{ let [a, b] = reset(['tackle'], ['swordsdance']); const d0 = t.Vs(a, b, t.F.takedown, false, 100); a.item = 'muscle'; const d1 = t.Vs(a, b, t.F.takedown, false, 100); it('muscle', d1 > d0 * 1.05, `${d0}->${d1}`); }
{ let [a, b] = reset(['tackle'], ['swordsdance']); const d0 = t.Vs(a, b, t.F.flamethrower, false, 100); a.item = 'wise'; const d1 = t.Vs(a, b, t.F.flamethrower, false, 100); it('wise', d1 > d0 * 1.05, `${d0}->${d1}`); }
{ // せんせいのつるぎ: 20%(遅いのに先に動いた回数)
  let n = 0;
  let solo = 0; // CPU が こうたい・ひるみで うごかなかった ターンは かぞえない
  for (let i = 0; i < 40; i++) { let [a, b] = reset(['tackle'], ['tackle']); a.item = 'quick'; a.Ie.spe = 1; b.Ie.spe = 999; turn(); ctx.__ord[0] === 0 && (ctx.__ord.length > 1 ? n++ : solo++); }
  it('quick', n >= 2 && n <= 18, `moved first ${n}/40 times while slower (CPU did not move: ${solo})`);
}
{ let n = 0; for (let i = 0; i < 60; i++) { let [a, b] = reset(['tackle'], ['tackle']); a.item = 'axe'; a.Ie.spe = 999; b.Ie.spe = 1; b.ie.acc = 0; const m = turn(); /ひるんで/.test(m) && n++; } it('axe', n >= 1 && n <= 16, `flinched ${n}/60`); }
{ let [a] = reset(['tackle'], ['swordsdance']); a.ie.acc = 6; a.item = 'coin'; a.hp = a.Ye = Math.floor(a.F / 2); const h = a.hp; turn(); it('coin', a.hp > h && /コイン/.test(ctx.__msg.join()), `hp ${h}->${a.hp}`); }
{ let [a, b] = reset(['swordsdance'], ['tackle']); b.Ie.atk = 1; a.item = 'mango'; a.hp = a.Ye = Math.floor(a.F / 4) - 1; turn(); it('mango', a.ie.spe === 1 && a.itemGone, `spe ${a.ie.spe}`); }
{ let [a, b] = reset(['swordsdance'], ['flamethrower']); a.item = 'policy'; a.F = a.hp = a.Ye = 9999; a.G = ['grass']; const m = turn(); it('policy', a.ie.atk >= 2 && a.ie.spa === 2 && a.itemGone, `atk ${a.ie.atk} spa ${a.ie.spa} hp ${a.hp}/${a.F} ${m.slice(0, 200)}`); }
for (const k of Object.keys(t.ne).filter((k) => t.ne[k].boostType)) {
  const ty = t.ne[k].boostType, m = Object.keys(t.F).find((x) => t.F[x].type === ty && t.F[x].g !== 'status' && t.F[x].$ >= 60 && !t.F[x].fixedDamage);
  let [a, b] = reset(['tackle'], ['swordsdance']); b.G = ['normal']; const d0 = t.Vs(a, b, t.F[m], false, 100); a.item = k; const d1 = t.Vs(a, b, t.F[m], false, 100);
  it(k, d0 === 0 || d1 > d0 * 1.15, `${m} ${d0}->${d1}`);
}
{ let [a] = reset(['sunnyday'], ['swordsdance']); a.item = 'wxstone'; turn(); it('wxstone', bt.ce && bt.ce.type === 'sun' && bt.ce.turns === 7, `sun turns left ${bt.ce && bt.ce.turns}`); }
{ let [a] = reset(['swordsdance'], ['swordsdance']); a.item = 'moonstone'; t.mr(bt, 'moon', a); it('moonstone', bt.ce && bt.ce.type === 'moon' && bt.ce.turns === 5, `moon (from Moon Guard) turns ${bt.ce && bt.ce.turns}`); bt.ce = null; }
{ let [a] = reset(['reflect'], ['swordsdance']); a.item = 'clay'; turn(); it('clay', bt.field[0].reflect === 7, `reflect left ${bt.field[0].reflect}`); }
{ let [a] = reset(['swordsdance'], ['swordsdance']); a.item = 'toxorb'; turn(); it('toxorb', a.status === 'psn', `status ${a.status}`); }
{ let [a] = reset(['swordsdance'], ['swordsdance']); a.item = 'flameorb'; turn(); it('flameorb', a.status === 'brn', `status ${a.status}`); }
{ // あつぞこブーツ: ステルスロックの うえに こうたいで でても ダメージなし
  let [a] = reset(['swordsdance'], ['swordsdance']); bt.He[0].rocks = !0; const nx = bt.J[0].find((m) => m !== a && m.hp > 0); nx.item = 'boots'; nx.hp = nx.F; call(t.J0, bt, 0, 4 + bt.J[0].filter((m) => m !== a).indexOf(nx)); until(() => bt.oe === 'select' || bt.Me);
  it('boots', bt.Q[0] === nx && nx.hp === nx.F, `hp ${nx.hp}/${nx.F}`);
}
{ // すなけむり: めいちゅう 0.9倍(100%技が ときどき はずれる)
  let miss = 0; for (let i = 0; i < 60; i++) { let [a] = reset(['swordsdance'], ['tackle']); a.item = 'sand'; bt.Q[1].ie.acc = 0; const m = turn(); /あたらなかった/.test(m) && miss++; }
  it('sand', miss >= 1 && miss <= 15, `missed ${miss}/60`);
}
// バトルに 同じ持ち物を 2体以上 もちこめる(もっている かずの はんいで)
{
  prof.items = { goldbar: 2 }; prof.owned.pig.item = 'goldbar'; prof.owned.cow.item = 'goldbar';
  const ms = t.Za(prof, 0);
  check(ms.filter((m) => m.item === 'goldbar').length === 2, 'two mons holding milk (own 2) both keep it in battle');
  prof.items = { goldbar: 1 }; const ms2 = t.Za(prof, 0);
  check(ms2.filter((m) => m.item === 'goldbar').length === 1, 'only as many as owned');
  delete prof.owned.pig.item; delete prof.owned.cow.item;
}
const missing = Object.keys(t.ne).filter((k) => !res[k] && !t.ne[k].evo);
check(!missing.length, 'every item tested ' + missing.join(','));

// ================= トリックルーム =================
{
  let [a, b] = reset(['trickroom', 'tackle'], ['tackle']); a.Ie.spe = 10; b.Ie.spe = 500; a.F = a.hp = a.Ye = 9999;
  turn(0);
  check(bt.trickRoom === 4 && ctx.__ord.join() === '1,0', `trick room set (turns ${bt.trickRoom}), used last (-7 priority) order ${ctx.__ord}`);
  const ord = [];
  for (let i = 0; i < 4; i++) { turn(1); ord.push(ctx.__ord.join()); }
  check(ord.slice(0, 4).every((o) => o === '0,1') && bt.trickRoom === 0, `slower moves first for 4 turns: ${ord} (left ${bt.trickRoom})`);
  turn(1); check(ctx.__ord.join() === '1,0', 'normal order after it ends ' + ctx.__ord);
  // もういちど つかうと もとに もどる
  turn(0); turn(0); check(bt.trickRoom === 0, 'using again cancels it');
  // いれかえ中・おいかぜとの くみあわせ
  let [c, d] = reset(['trickroom', 'tackle'], ['tackle']); c.F = c.hp = c.Ye = 9999; c.Ie.spe = 10; d.Ie.spe = 500; turn(0); c.item = 'scarf'; turn(1);
  check(ctx.__ord.join() === '0,1', 'scarf does not break trick room ' + ctx.__ord);
}

// ================= 変化技 全部 =================
{
  const snap = () => JSON.stringify([bt.Q.map((m) => [m.hp, m.status, m.ie, m.Ee, m.Te, !!m.nt, m.drowsy, m.focus, !!m.ht, m.item, m.itemGone, m.ability, m.G, m.Ie, m.moves.map((x) => x.pp), m.destinyBond, m.St, m.enduring, m.salted, m.key]), bt.field, bt.He.map((h) => [h.rocks, h.spikes]), bt.ce && Object.assign({}, bt.ce, { own: bt.ce.own && bt.ce.own.key }), bt.trickRoom, bt.Q[0].key, bt.wish]);
  const bad = [], rows = [];
  const stat = Object.keys(t.F).filter((k) => t.F[k].g === 'status' && k !== 'struggle');
  for (const k of stat) {
    // あいては たいあたり。まえの ターンに なにか しておく(アンコール・いちゃもん系の ため)
    let [a, b] = reset([k, 'tackle'], ['tackle']); a.hp = a.Ye = Math.floor(a.F * 0.6);
    a._e = 'tackle'; b._e = 'tackle'; b.At = t.F.tackle;
    // 条件が いる 技は 条件を ととのえる
    k === 'auroraveil' && (bt.ce = { type: 'snow', turns: 5 });
    (k === 'refresh' || k === 'healbell') && (a.status = 'psn');
    const pe0 = (ctx.__perr || []).length, s0 = snap(), m = turn(0), s1 = snap(), pe = (ctx.__perr || []).slice(pe0);
    const failMsg = /うまく きまらなかった|こうかが ないようだ|だせない/.test(m);
    rows.push(`${k}(${t.F[k].name}): ${failMsg ? 'FAILMSG ' : ''}${s0 === s1 ? 'NOCHANGE ' : ''}${m.slice(0, 120)}`);
    (pe.length || s0 === s1 || failMsg) && bad.push(`${k}${pe.length ? ' ERR ' + pe[0].slice(0, 120) : ''}${s0 === s1 ? ' nochange' : ''}${failMsg ? ' failmsg' : ''}`);
  }
  process.env.VERBOSE && console.log(rows.join('\n'));
  console.log('status moves checked:', stat.length, '\n  needs a look:', bad.join('\n  '));
  check(!bad.some((x) => / ERR /.test(x)), 'no exceptions in any status move');
}
check(errs.length === 0, 'no runtime errors ' + errs.slice(0, 2).join(' | '));
console.log(fails ? 'FAILED ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
