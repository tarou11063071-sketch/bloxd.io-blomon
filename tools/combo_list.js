// ダブルバトルの コンボ一覧を docs/double_combos.md に 書き出す。  node build.js && node tools/combo_list.js
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let src = fs.readFileSync(path.join(root, 'dist_world_code.debug.js'), 'utf8');
const cut = src.lastIndexOf('})();');
src = src.slice(0, cut) + ';globalThis.__t={F,j,DB_SETS,DB_COMBO,DB_PLAIN,DB_WEAK,Ao};' + src.slice(cut);
const ctx = { api: new Proxy({}, { get: () => () => null }), console, Math, JSON, Date, Object, Array, Map, Set };
vm.createContext(ctx); vm.runInContext(src, ctx);
const { F, j, DB_SETS, DB_COMBO, DB_PLAIN, DB_WEAK, Ao } = ctx.__t;
const names = (l) => [...new Set(l.map((id) => j[DB_SETS[id][0]].name))].join('・');
const turns = (s) => (s || []).map((k) => {
  const al = />a$/.test(k), p = k.replace(/>a$/, '').split('+').filter((x) => F[x]).map((x) => F[x].name);
  return p.length ? p.join(' か ') + (al ? '(みかたへ)' : '') : 'じゆう';
}).join(' → ');
const lvN = Ao.map((a) => a.name), pc = (x) => Math.round(x * 100) + '%';
const table = (l) => ['| # | コンボ | 1たいめ(どれか) | うごき | 2たいめ(どれか) | うごき |', '|---|---|---|---|---|---|'].concat(l.map((c) => `| ${++n} | **${c.n}** | ${names(c.A)} | ${turns(c.s[0])} | ${names(c.B)} | ${turns(c.s[1])} |`)).join('\n');
let n = 0;
const st = DB_COMBO.filter((c) => !c.w), wk = DB_COMBO.filter((c) => c.w);
const out = [`# ダブルバトル コンボ一覧(ぜんぶで ${DB_COMBO.length}種)`, '', `ふつう〜つよい コンボ ${st.length}種と、あまり つよくない コンボ ${wk.length}種。このほかに CPU が じどうで 見つける コンボも あります。`, '',
  '「うごき」は 場に でてからの ターンの じゅんばんです。「じゆう」は CPU が そのとき いちばん よいと かんがえた わざを だします。', '',
  '## CPU の つよさと コンボの つかいかた', '', '| CPU | コンボなしで ふつうに たたかう | コンボを つかう | そのうち あまり つよくない コンボ |', '|---|---|---|---|',
  ...lvN.map((x, i) => `| ${x} | ${pc(DB_PLAIN[i])} | ${pc(1 - DB_PLAIN[i])} | ${pc(DB_WEAK[i])} |`), ''];
const from = ['木の CPU から つかう', '石の CPU から つかう', '鉄の CPU から つかう', '金いじょうの CPU が つかう'];
out.push('# ふつう〜つよい コンボ', '');
from.forEach((h, i) => { const l = st.filter((c) => Math.min(3, c.lv) === i); l.length && out.push(`## ${h}(${l.length}種)`, '', table(l), ''); });
out.push(`# あまり つよくない コンボ(${wk.length}種)`, '', table(wk), '');
fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'double_combos.md'), out.join('\n'));
console.log(`docs/double_combos.md: ${DB_COMBO.length} combos (${st.length} + ${wk.length})`);
