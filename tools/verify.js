// dist_world_code.js が blomon.js と構文木レベルで等価か検証 (start/end/raw を除外して比較)
const fs = require('fs'), acorn = require('acorn'), crypto = require('crypto');
const norm = f => {
  const ast = acorn.parse(fs.readFileSync(f, 'utf8'), { ecmaVersion: 'latest' });
  // split.js は最上位の複数宣言 `const a=..,b=..` を宣言ごとに分けるため、比較前に両方を平坦化する
  const blk = ast.body[0].expression.callee.body;
  blk.body = blk.body.flatMap(s => s.type === 'VariableDeclaration' ? s.declarations.map(d => ({ ...s, declarations: [d] })) : [s]);
  return JSON.stringify(ast, (k, v) => (k === 'start' || k === 'end' || k === 'raw' ? undefined : k === 'key' && v && v.type === 'Literal' && typeof v.value === 'string' ? { type: 'Identifier', name: v.value } : typeof v === 'bigint' ? String(v) : v));
};
const [a, b] = [process.argv[2] || 'blomon.js', process.argv[3] || 'dist_world_code.js'];
const A = norm(a), B = norm(b);
const h = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
console.log(a, h(A), A.length, '|', b, h(B), B.length);
if (A === B) console.log('IDENTICAL AST'); else {
  let i = 0; while (A[i] === B[i]) i++;
  console.log('DIFF at', i, '\n', A.slice(i - 80, i + 120), '\n---\n', B.slice(i - 80, i + 120)); process.exit(1);
}
