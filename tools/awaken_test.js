// 3大覚醒システム(ゲンシカイキ・コア解放・メガシンカ)の検査(モックapi)。  node tools/awaken_test.js
// データ(19フォーム/19アイテム/専用技/特性)・ダメージ計算・超天候・変身(自動/ボタン)・装飾メッシュの生成と削除
const vm = require('vm'), fs = require('fs'), path = require('path');
let src = fs.readFileSync(path.join(__dirname, '..', 'dist_world_code.debug.js'), 'utf8');
// テストでは p() の中の例外も記録する(演出の中のエラーを見のがさない)
const pDef = 'function p(e){try{return e()}catch(_){return}}';
if (!src.includes(pDef)) throw new Error('p() not found');
src = src.replace(pDef, 'function p(e){try{return e()}catch(_){(globalThis.__perr=globalThis.__perr||[]).push(String(_&&_.stack||_).slice(0,300))}}');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) +
  ';globalThis.__t={T,W,ie,Xr,Er,Ds,J0,i0,os,EVO,F,j,ne,_e,Rt,Po,Vs,mr,Cn,evoCan,evoOf,fxReg,mbLive,Q1,y0,Hf,nn,ql,evoMk,evoUpd,evoOff,evoParts,Da,bi,Si,Wh,ht,evoAnim,EVD,Ur,ie,evoLeft,evoGear,evoPrev,v0,ha,evoBase};' + src.slice(cut);

let clock = 1e6, nid = 1000;
const players = [], meshes = new Map(), drops = new Set(), errs = [], scales = [], lastScale = {}, lastPos = {}, mobHead = {};
const api = new Proxy({}, { get: (_, k) => {
  if (k === 'now') return () => clock;
  if (k === 'getPlayerIds') return () => players.slice();
  if (k === 'getPlayerDbValue') return () => '';
  if (k === 'getEntityName') return (id) => 'P' + id;
  if (k === 'getBlock') return () => 'Air';
  if (k === 'attemptCreateMeshEntity') return (type, opts) => {
    if (meshes.size >= 400) return null;
    if (type === 'BloxdBlock' && !(opts && opts.blockName)) throw new Error('no blockName');
    const id = ++nid; meshes.set(id, { type, opts }); return id;
  };
  if (k === 'deleteEntity') return (id) => meshes.delete(id) || drops.delete(id);
  if (k === 'deleteMeshEntity') return (id) => meshes.delete(id);
  if (k === 'createItemDrop') return () => { const id = ++nid; drops.add(id); return id; };
  if (k === 'deleteItemDrop') return (id) => drops.delete(id);
  if (k === 'setPosition') return (id, x, y, z) => { lastPos[id] = [x, y, z]; };
  if (k === 'getEntityHeading') return (id) => (mobHead[id] === undefined ? null : mobHead[id]);
  if (k === 'setLifeformScale') return (id, s) => (scales.push(s), (lastScale[id] = s));
  if (/^(attempt|create)/.test(k)) return () => ++nid;
  if (k === 'log') return (...a) => { /error/i.test(a.join(' ')) && errs.push('api.log: ' + a.join(' ').slice(0, 300)); };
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

// ---- データ
const keys = Object.keys(t.EVO);
const kinds = { p: 0, c: 0, m: 0 };
keys.forEach((k) => kinds[t.EVO[k].t]++);
check(keys.length === 19 && kinds.p === 3 && kinds.c === 4 && kinds.m === 12, 'forms: 3 primal / 4 core / 12 mega');
check(keys.every((k) => t.j[k] && t.ne[t.EVO[k].it] && t.ne[t.EVO[k].it].g === 4 && t.ne[t.EVO[k].it].evo === k), 'each form: species + shop item (tab かくせい)');
check(keys.every((k) => t._e[t.EVO[k].ab]), 'all form abilities exist');
const tot = (k) => Object.values(t.EVO[k].base).reduce((a, b) => a + b, 0);
const want = { magmagolem: 690, frostgolem: 690, irongolem: 650, ironguardian: 640, goldguardian: 670, diamondguardian: 700, moonguardian: 770, cavegolem: 605, knight: 700, frostwraith: 700, bear: 615, gorilla: 610, wolf: 560, horse: 595, spiritstag: 620, spiritgolem: 620, crone: 600, tikiterror: 610, slime: 580 };
const bad = keys.filter((k) => tot(k) !== want[k]);
check(!bad.length, 'base stat totals match the spec ' + bad.map((k) => k + '=' + tot(k)));
check(['magmastorm', 'iteruhado', 'tettsui', 'coreimpact'].every((m) => t.F[m] && t.F[m].pp === 5 && t.F[m].ev), 'signature moves (PP5, awaken-only)');
check(t.j.ironguardian.ae.includes('coreimpact') && t.j.magmagolem.ae.includes('magmastorm'), 'signature moves learnable by base species');
check(t.y0[4] === 'かくせい' && t.Q1(4).length === 19, 'shop tab かくせい lists 19 items');

// ---- 単体: ダメージ計算・状態異常・超天候
const mk = (k, q, item, moves) => { const c = Object.assign(t.os(k), { item }); moves && (c.moves = moves); return t.i0(k, q, c); };
const fake = (a, b, wx) => { const B = { ce: wx ? { type: wx, turns: 99 } : null, Q: [a, b], field: [{}, {}], Yt: [], J: [[a], [b]], He: [{ Ge: [] }, { Ge: [] }] }; a.bt = b.bt = B; a.ne = b; b.ne = a; return B; };
const dmg = (a, b, mv) => t.Vs(a, b, t.F[mv], false, 100);
const evoSet = (m) => { const v = t.EVO[m.key]; m.evo = v; m.ability = v.ab; m.G = v.G.slice(); };
{
  const a = mk('magmagolem', 0), b = mk('pig', 1);
  fake(a, b, null); const d0 = dmg(a, b, 'flamethrower'), r0 = dmg(a, b, 'rockslide');
  fake(a, b, 'volcano'); const d1 = dmg(a, b, 'flamethrower'), r1 = dmg(a, b, 'rockslide');
  check(Math.abs(d1 / d0 - 1.5) < 0.05 && Math.abs(r1 / r0 - 1.2) < 0.06, `volcano: fire x1.5 (${d0}->${d1}), rock x1.2 (${r0}->${r1})`);
  fake(a, b, 'fubuki'); const d2 = dmg(a, b, 'flamethrower');
  check(Math.abs(d2 / d0 - 0.5) < 0.05, `fubuki: fire x0.5 (${d0}->${d2})`);
  fake(a, b, null); b.ie.def = 2; const s0 = dmg(a, b, 'magmastorm'); b.ie.spd = 2; const s1 = dmg(a, b, 'magmastorm');
  check(s0 === s1, 'magma storm ignores the foe\'s Sp.Def boosts');
}
{
  const a = mk('pig', 0), g = mk('ironguardian', 1); evoSet(g); fake(a, g, null);
  const full = dmg(a, g, 'takedown'); g.hp = g.F - 1; const hurt = dmg(a, g, 'takedown');
  check(Math.abs(full / hurt - 0.5) < 0.05, `ironarmor halves damage at full HP (${hurt}->${full})`);
  g.hp = g.F; const k = mk('knight', 0); evoSet(k); fake(k, g, null); const mb = dmg(k, g, 'takedown'); g.ability = 'clearbody'; const nb = dmg(k, g, 'takedown');
  check(mb === nb, 'moldbreaker ignores Iron Armor');
}
{
  const a = mk('cavegolem', 0), b = mk('magmagolem', 1); fake(a, b, null);
  const n0 = dmg(a, b, 'takedown'); evoSet(a); const n1 = dmg(a, b, 'takedown'); a.G = t.j.cavegolem.G.slice();
  check(n1 / n0 > 1.4, `golemkiller x1.5 vs golem (${n0}->${n1})`);
  const ig = mk('irongolem', 0), p = mk('pig', 1); fake(ig, p, null); ig.Ie.def = ig.Ie.atk * 2; const h = dmg(ig, p, 'tettsui'); ig.Ie.def = 1; const l = dmg(ig, p, 'tettsui');
  check(h > l * 1.5, `hammer crush uses higher of Atk/Def (${l}->${h})`);
}
{
  const s = mk('spiritstag', 0); evoSet(s);
  check(t.Cn(s, 'brn') && t.Cn(s, 'par'), 'soulward blocks status');
  const g = mk('ironguardian', 0, 'c_iron', ['coreimpact', 'takedown']), w = mk('bear', 0, 'c_iron');
  check(t.Po(g, 0) && !t.Po(g, 1), 'core impact locked before awakening');
  check(!!t.evoOf(g) && !t.evoOf(w), 'item only works on its own species');
  evoSet(g); check(!t.Po(g, 0), 'core impact usable after core release');
  const m = mk('magmagolem', 0), p = mk('pig', 1), B = fake(m, p, 'volcano'); B.ce.own = m;
  check(t.mr(B, 'sun', p) === false && B.ce.type === 'volcano', 'normal weather cannot overwrite super weather');
}

const P = 'p1'; players.push(P); call(ctx.onPlayerJoin, P);
const prof = t.W(P); prof.tut = 1; prof.lc = 1; tick(300);
if (t.ie[P]) call(t.Xr, t.ie[P], true); tick(60);
// ---- ショップの「かくせい」タブ(日英)
for (const lang of ['ja', 'en']) {
  const pr = t.W(P); pr.lang = lang; pr.coins = 99999;
  call(t.bi, P, 'shop'); tick(3); const its = t.T[P].its;
  if (its) { its.tab = 5; its.sel = 'm_bear'; call(t.Si, P); tick(3); }
  check(its && its.tab === 5 && meshes.size > 10 && errs.length === 0, `shop tab かくせい renders (${lang}) meshes ${meshes.size}`);
  call(t.ht, P, 'home'); tick(3);
}
// ---- CPU: 覚醒アイテム+専用技の持たせ方・判断
{
  const g = mk('ironguardian', 1), w = mk('wolf', 1), pg = mk('pig', 1), team = [g, w, pg];
  g.moves = ['tackle', 'swordsdance', 'takedown', 'protect'].map((id) => ({ id, pp: 10, maxPp: 10 }));
  t.evoGear(team, 1);
  check(g.item === 'c_iron' && g.moves.some((x) => x.id === 'coreimpact') && g.moves.some((x) => x.id === 'swordsdance') && !g.moves.some((x) => x.id === 'tackle'), 'evoGear: core item + signature move replaces the weakest same-kind attack');
  check(w.item === 'm_wolf' && !pg.item, 'evoGear: megastone only for its species');
  const pv = t.evoPrev(g);
  check(pv !== g && pv.ability === 'ironarmor' && !g.evo && g.ability !== 'ironarmor', 'evoPrev returns an awakened copy without changing the mon');
  check(t.v0(t.F.taunt, { ability: 'goldcoat' }) && t.v0(t.F.taunt, { ability: 'koutetsu' }), 'AI avoids status moves vs Gold Coat / Steel Might');
  const a = mk('frostgolem', 0), b2 = mk('pig', 1); fake(a, b2, 'volcano');
  check(t.ha(a, b2, t.F.blizzard) === 0, 'AI knows ice moves fail in volcanic eruption');
}
// ---- 実戦: ゲンシカイキ(自動)→ 交代 → コア解放(ボタン)→ 終了でメッシュ全削除
const party = ['magmagolem', 'ironguardian', 'bear', 'frostgolem', 'irongolem', 'goldguardian'];
prof.items = prof.items || {};
for (const k of party) { prof.owned[k] = Object.assign(t.os(k), { item: t.EVO[k].it }); prof.items[t.EVO[k].it] = 1; }
prof.party = party.slice();
call(t.Er, P, 'normal'); tick(40);
let bt = t.ie[P];
check(!!bt, 'CPU battle started');
const evoIds = new Set();
const grab = () => { for (const m of bt.J[0].concat(bt.J[1])) for (const i of m.evoM || []) i != null && evoIds.add(i); };
// CPU を無害化(乱数で結果が揺れないように): 能力変化だけの技・にげられない特性なし・HP大
const tame = () => { for (const m of bt.J[1]) Object.assign(m, { ability: 'clearbody', hp: 9999, F: 9999, Ye: 9999, item: null, moves: [{ id: 'swordsdance', pp: 99, maxPp: 99 }] }); };
const until = (f, n) => { for (let i = 0; i < (n || 3000) && !f(); i++) { tick(1); bt && grab(); } return f(); };
if (bt) {
  until(() => bt.oe === 'preview', 400);
  bt.orders[0] = [0, 1, 2]; call(t.Ds, bt);
  check(until(() => bt.oe === 'select'), 'reached command select');
  tame();
  const lead = bt.Q[0];
  check(lead.evo && lead.name === 'ゲンシ・マグマゴーレム' && lead.ability === 'daifunka', 'primal reversion on entry: ' + lead.name);
  check(bt.ce && bt.ce.type === 'volcano' && bt.ce.own === lead, 'super weather volcano set');
  check(lead.Ie.spa > lead.Ie.atk && lead.G.join() === 'fire,rock', 'stats/types changed');
  const live = (lead.evoM || []).filter((x) => x != null);
  check(live.length >= 6 && live.every((x) => meshes.has(x)), 'decor meshes created: ' + live.length);
  check(Math.abs(lastScale[lead.Se] - t.evoBase(lead)) < 1e-9 && t.evoBase(lead) > 1.3, 'mob scaled up (primal x1.5 of its normal size)');
  check(!t.evoCan(bt, lead), 'primal has no button');
  // モブが じぶんで 向きを かえても、胸の装飾(前がわ)は モブの 前に ついていく
  {
    const id0 = lead.evoM[0], dz = (h) => { mobHead[lead.Se] = h; t.evoUpd(bt, lead, 1); return lastPos[id0][2] - lead.X[2]; };
    const f0 = dz(0), f1 = dz(Math.PI);
    check(f0 > 0.3 && f1 < -0.3, `decor follows the mob's real heading (front z ${f0.toFixed(2)} -> ${f1.toFixed(2)} after turning around)`);
    delete mobHead[lead.Se];
  }
  // 交代 → 装飾削除・超天候おわり
  call(t.J0, bt, 0, 4); until(() => bt.oe === 'select' && bt.Q[0] !== lead);
  check(!lead.evoM && live.every((x) => !meshes.has(x)), 'decor removed on switch-out');
  check(!bt.ce || bt.ce.type !== 'volcano', 'volcano ends when the owner leaves');
  const g = bt.Q[0];
  check(g.key === 'ironguardian' && t.evoCan(bt, g), 'core release available: ' + g.key);
  const cb = call(t.Wh, bt, 'select') || [];
  check(cb.some((b) => b.id === 'bm_7' && /コアかいほう/.test(b.description)), 'custom button 8 = core release');
  call(t.J0, bt, 0, 7); check(bt.evoReq && bt.evoReq[0], 'button toggles the reservation');
  call(t.J0, bt, 0, 0); until(() => bt.oe === 'select' || bt.Me);
  check(g.evo && g.ability === 'ironarmor' && g.name === 'コア・アイアンガーディアン', 'core release at turn start: ' + g.name);
  check(!t.evoCan(bt, g), 'only once per battle');
  // 技を うけても/つかっても 小さく ならない(技の演出の さいごに 標準サイズへ もどす処理が 覚醒の倍率を たもつ)
  call(t.J0, bt, 0, g.moves.findIndex((x) => t.F[x.id].g !== 'status' && x.pp > 0)); until(() => bt.oe === 'select' || bt.Me);
  check(Math.abs(lastScale[g.Se] - t.evoBase(g)) < 1e-9 && t.evoBase(g) >= 1.4 * Math.min(1.3, 2.2 / t.j.ironguardian.I) - 1e-9, `awakened mob keeps its size after a turn of attacks (${lastScale[g.Se]})`);
  check((g.evoM || []).filter((x) => x != null).length >= 6, 'core decor (cores + 4 shields) created');
  grab();
  check(errs.length === 0, 'no errors during battle ' + errs.slice(0, 3).join(' || '));
  // ---- 全19フォーム: 変身演出(60フレーム)を じっさいに 再生 → 装飾の装着・追従・オーラ → 全削除
  {
    const perr0 = (ctx.__perr || []).length, okBlocks = /^(Red|Black|Orange|Light Blue|White|Light Gray|Gray|Green|Purple|Lime|Brown) Concrete$|^Block of (Iron|Gold|Diamond|Moonstone)$|^(Andesite|Stone)$/;
    let bad = [], minN = 99, maxN = 0;
    for (const k of keys) {
      const v = t.EVO[k], m = mk(k, 0, v.it);
      Object.assign(m, { M: bt.Q[0].M.slice(), X: bt.Q[0].M.slice(), ne: bt.Q[1], bt, Se: null });
      call(t.Ur, bt, m, m.M);
      m.evo = v; m.sp = Object.assign({}, m.sp, { I: m.sp.I * v.sc, _: m.sp._ * v.sc });
      const c = { b: bt }, A = t.evoAnim(m)(c), d0 = drops.size;
      for (let f = 0; f < A.ue; f++) { clock += 50; A.ve(f); f % 2 || call(t.evoUpd, bt, m); }
      for (let f = 0; f < 40; f++) { clock += 50; call(ctx.tick); f % 2 || call(t.evoUpd, bt, m); }
      const ids = (m.evoM || []).filter((x) => x != null), parts = m.evoP || [];
      minN = Math.min(minN, ids.length); maxN = Math.max(maxN, ids.length);
      parts.some((q) => typeof q[0] == 'string' && !okBlocks.test(q[0])) && bad.push(k + ':block');
      (ids.length !== parts.length || !ids.every((x) => meshes.has(x))) && bad.push(k + ':decor ' + ids.length + '/' + parts.length);
      (c.fxm || []).length && bad.push(k + ':fx meshes left');
      call(t.Da, m);
      ids.some((x) => meshes.has(x) || t.fxReg.has(x)) && bad.push(k + ':not deleted');
    }
    const pe = (ctx.__perr || []).slice(perr0);
    check(!bad.length && !pe.length, `all 19 forms: transform anim + decor (${minN}-${maxN} parts) + delete ` + bad.join(' ') + pe.slice(0, 2).join(' | '));
  }
  call(t.Xr, bt, true); tick(20);
  const left = [...evoIds].filter((x) => meshes.has(x) || t.fxReg.has(x) || t.mbLive.has(x));
  check(evoIds.size > 0 && left.length === 0, `all ${evoIds.size} decor meshes deleted at battle end (${left.length} left)`);
}
// ---- ランクごとの 覚醒の 最低保証(選出された 3体に 入っているか)
{
  const need = { wood: ['mpc'], stone: ['mpc'], iron: ['mpc'], gold: ['m'], diamond: ['m', 'pc'], moon: ['m', 'pc'] }, bad = [];
  for (const lv of Object.keys(need))
    for (let r = 0; r < 6; r++) {
      call(t.Er, P, lv); tick(40); const b = t.ie[P];
      if (!b) { bad.push(lv + ':no battle'); continue; }
      bt = b; until(() => b.oe === 'preview', 400); b.orders[0] = [0, 1, 2]; call(t.Ds, b);
      const ks = b.J[1].map((m) => t.evoOf(m)).filter(Boolean).map((v) => v.t), left = ks.slice();
      for (const k of need[lv]) { const i = left.findIndex((x) => k.includes(x)); i < 0 ? bad.push(lv + ':' + k + ' ' + ks) : left.splice(i, 1); }
      b.J[1].some((m) => { const v = t.evoOf(m), sg = { p: 1, c: 1 }[v && v.t] && t.F; return v && sg && !m.moves.some((x) => t.F[x.id].ev); }) && bad.push(lv + ':no signature move');
      call(t.Xr, b, true); tick(20);
    }
  check(!bad.length && errs.length === 0, 'CPU awakening by rank: wood-iron 1 / gold mega / diamond-moon mega + core-or-primal, all in the picked 3 ' + bad.slice(0, 4).join(' | '));
}
// ---- ムーンコア: げっしょく 2ターン + かいふく → 退出(試合中)でも残らない
prof.owned.moonguardian = Object.assign(t.os('moonguardian'), { item: 'c_moon' }); prof.items.c_moon = 1;
prof.party = ['moonguardian', 'goldguardian', 'bear', 'frostgolem', 'irongolem', 'ironguardian'];
call(t.Er, P, 'normal'); tick(40); bt = t.ie[P];
if (bt) {
  until(() => bt.oe === 'preview', 400); bt.orders[0] = [0, 1, 2]; call(t.Ds, bt); until(() => bt.oe === 'select'); grab(); tame();
  const mg = bt.Q[0];
  mg.hp = mg.Ye = Math.floor(mg.F / 2); const hp0 = mg.hp;
  call(t.J0, bt, 0, 7); call(t.J0, bt, 0, mg.moves.findIndex((x) => t.F[x.id].g !== 'status'));
  until(() => bt.oe === 'select' || bt.Me);
  check(mg.evo && mg.ability === 'mooncore' && bt.ce && bt.ce.type === 'eclipse' && bt.ce.turns === 1, 'moon core: eclipse set (1 turn left after turn 1)');
  check(mg.hp === hp0 + Math.floor(mg.F / 8), `eclipse heals 1/8 at turn end (${hp0}->${mg.hp})`);
  const turnOk = bt.oe === 'select';
  if (turnOk && mg.hp > 0) {
    call(t.J0, bt, 0, mg.moves.findIndex((x) => t.F[x.id].g !== 'status' && x.pp > 0)); until(() => bt.oe === 'select' || bt.Me);
    check(!bt.ce || bt.ce.type !== 'eclipse', 'eclipse ends after 2 turns');
  }
  // ゴールドコート: あいての へんかわざ(ちょうはつ)を はねかえす
  if (bt.oe === 'select') {
    call(t.J0, bt, 0, 4); until(() => bt.oe === 'select' || bt.Me);
    const gg = bt.Q[0], cpu = bt.Q[1];
    cpu.moves = [{ id: 'taunt', pp: 99, maxPp: 99 }];
    check(t.evoCan(bt, gg) && bt.evoU['0pc'] === 1, 'primal+core share 2 uses: after moon core, gold can still release');
    call(t.J0, bt, 0, 7); call(t.J0, bt, 0, gg.moves.findIndex((x) => t.F[x.id].g !== 'status'));
    until(() => bt.oe === 'select' || bt.Me);
    check(bt.evoU['0pc'] === 2 && !t.evoLeft(bt, 0, 'c') && !t.evoLeft(bt, 0, 'p') && t.evoLeft(bt, 0, 'm'), 'after 2 primal/core uses: no more primal/core, mega still available');
    check(gg.key === 'goldguardian' && gg.ability === 'goldcoat' && cpu.Ee > 0 && !(gg.Ee > 0), `gold coat bounces taunt back (cpu taunted ${cpu.Ee}, gold ${gg.Ee || 0})`);
    // CPU も 覚醒アイテムを もっていれば 自動で つかう(メガクマ)
    const cb = t.i0('bear', 1, Object.assign(t.os('bear'), { item: 'm_bear' }));
    Object.assign(cb, { M: cpu.M.slice(), X: cpu.X.slice(), bt, ne: gg, moves: [{ id: 'swordsdance', pp: 99, maxPp: 99 }] });
    call(t.Da, cpu); bt.J[1][bt.J[1].indexOf(cpu)] = cb; bt.Q[1] = cb; gg.ne = cb;
    call(t.J0, bt, 0, gg.moves.findIndex((x) => t.F[x.id].g !== 'status' && x.pp > 0)); until(() => bt.oe === 'select' || bt.Me);
    check(cb.evo && cb.name === 'メガクマ' && cb.G.join() === 'normal,dark' && cb.ability === 'toughclaws', 'CPU mega evolves automatically: ' + cb.name);
    // CPU は 覚醒してから 技を えらぶ(覚醒前は つかえない 専用技を そのターンに つかう)
    if (bt.oe === 'select') {
      const cg = t.i0('ironguardian', 1, Object.assign(t.os('ironguardian'), { item: 'c_iron' }));
      Object.assign(cg, { M: cb.M.slice(), X: cb.X.slice(), bt, ne: gg, moves: [{ id: 'coreimpact', pp: 5, maxPp: 5 }, { id: 'tackle', pp: 0, maxPp: 35 }] });
      call(t.Da, cb); bt.J[1][bt.J[1].indexOf(cb)] = cg; bt.Q[1] = cg; gg.ne = cg;
      call(t.J0, bt, 0, gg.moves.findIndex((x) => t.F[x.id].g !== 'status' && x.pp > 0)); until(() => bt.oe === 'select' || bt.Me);
      check(cg.evo && cg.moves[0].pp === 4, 'CPU core-releases first, then uses Core Impact the same turn');
    }
  }
  players.length = 0; call(ctx.onPlayerLeave, P, false); tick(20);
  check(meshes.size === 0, 'no meshes left after leaving mid-battle: ' + meshes.size);
}
check(errs.length === 0, 'no runtime errors: ' + errs.slice(0, 3).join(' || '));
check(!(ctx.__perr || []).length, 'no exceptions inside p(): ' + (ctx.__perr || []).slice(0, 2).join(' | '));
console.log(fails ? 'FAILED ' + fails : 'ALL PASSED'); process.exit(fails ? 1 : 0);
