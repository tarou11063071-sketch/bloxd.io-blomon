// ダブルバトルの コンボ一覧を docs/double_combos.md に 書き出す。  node build.js && node tools/combo_list.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let src = fs.readFileSync(path.join(root, 'dist_world_code.debug.js'), 'utf8');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) + ';globalThis.__t={F,j,DB_SETS,DB_COMBO,DB_PLAIN,DB_WEAK,DB_ABIL,_e,Ao};' + src.slice(cut);
const ctx = { api: new Proxy({}, { get: () => () => null }), console, Math, JSON, Date, Object, Array, Map, Set };
vm.createContext(ctx); vm.runInContext(src, ctx);
const { F, j, DB_SETS, DB_COMBO, DB_PLAIN, DB_WEAK, DB_ABIL, _e, Ao } = ctx.__t;
const names = (l) => [...new Set(l.map((id) => j[DB_SETS[id][0]].name))].join('・');
const turns = (s) => (s || []).map((k) => {
  const al = />a$/.test(k), p = k.replace(/>a$/, '').split('+').filter((x) => F[x]).map((x) => F[x].name);
  return p.length ? p.join(' か ') + (al ? '(みかたへ)' : '') : 'じゆう';
}).join(' → ');
const pc = (x) => Math.round(x * 100) + '%';
const abn = (c) => c.ab.map((a) => _e[a].name).join('・');
const table = (l, ab) => [`| # | コンボ |${ab ? ' いかす とくせい |' : ''} 1たいめ(どれか) | うごき | 2たいめ(どれか) | うごき |`, `|---|---|${ab ? '---|' : ''}---|---|---|---|`].concat(l.map((c) => `| ${++n} | **${c.n}** |${ab ? ` ${abn(c)} |` : ''} ${names(c.A)} | ${turns(c.s[0])} | ${names(c.B)} | ${turns(c.s[1])} |`)).join('\n');
let n = 0;
const ab = DB_COMBO.filter((c) => c.ab), st = DB_COMBO.filter((c) => !c.w && !c.ab), wk = DB_COMBO.filter((c) => c.w);
const out = [`# ダブルバトル コンボ一覧(ぜんぶで ${DB_COMBO.length}種)`, '', `- **とくせいを いかす コンボ: ${ab.length}種(メイン)**`, `- わざどうしの コンボ: ${st.length}種`, `- あまり つよくない コンボ: ${wk.length}種`, '',
  '「うごき」は 場に でてからの ターンの じゅんばんです。「じゆう」は CPU が そのとき いちばん よいと かんがえた わざを だします。このほかに CPU が じどうで 見つける コンボも あります。', '',
  '## CPU の つよさと コンボの つかいかた', '', '| CPU | コンボなしで ふつうに たたかう | とくせいコンボ | わざコンボ | あまり つよくない コンボ |', '|---|---|---|---|---|',
  ...Ao.map((a, i) => { const c = 1 - DB_PLAIN[i], g = c * (1 - DB_WEAK[i]); return `| ${a.name} | ${pc(DB_PLAIN[i])} | ${pc(g * DB_ABIL)} | ${pc(g * (1 - DB_ABIL))} | ${pc(c * DB_WEAK[i])} |`; }), '', '(めやすの わりあい。じどうで 見つける コンボは わざコンボなどの かわりに ときどき でます)', ''];
const from = ['木の CPU から つかう', '石の CPU から つかう', '鉄の CPU から つかう', '金いじょうの CPU が つかう'];
const part = (h, l, x) => { out.push(`# ${h}(${l.length}種)`, ''); from.forEach((f, i) => { const y = l.filter((c) => Math.min(3, c.lv) === i); y.length && out.push(`## ${f}(${y.length}種)`, '', table(y, x), ''); }); };
part('とくせいを いかす コンボ', ab, 1);
part('わざどうしの コンボ', st, 0);
out.push(`# あまり つよくない コンボ(${wk.length}種)`, '', table(wk, 0), '');
fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'double_combos.md'), out.join('\n'));
console.log(`docs/double_combos.md: ${DB_COMBO.length} combos (ability ${ab.length} + moves ${st.length} + weak ${wk.length})`);
