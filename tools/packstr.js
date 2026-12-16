// 本番ビルド(terser 後)の日本語の文字列リテラルを、まとめて BPE 圧縮した表 __S に置き換える。
// build.js から使う。src/ は読みやすいまま。 "わざの せつめい..." → __S[12] のように置き換わり、
// 先頭の数行が起動時に表を展開する。展開結果が元の文字列と完全一致することを build 時に vm で検証する。
//   packStrings(minifiedCode) -> { code, stats }
const acorn = require('acorn');
const vm = require('vm');

const SEP = '';      // 文字列の区切り(コードの中に出てこない私用文字)
const C0 = 0xac00;         // トークン用の文字(ハングル音節 U+AC00〜。コードの中に出てこないこと)
const NAME = '__S';
const MIN = 5;
let LA = +process.env.PS_LA || 8;   // ASCII だけの文字列は これ以上の長さなら置き換える             // これより短い文字列は置き換えない(参照 __S[123] のほうが長くなるため)

function bpe(seq0, nid0) {
  let seq = seq0, nid = nid0;
  const merges = [];
  for (;;) {
    const cnt = new Map();
    for (let i = 0; i < seq.length - 1; i++) {
      const k = seq[i] * 65536 + seq[i + 1];
      cnt.set(k, (cnt.get(k) || 0) + 1);
    }
    let bk = -1, bc = 0;
    for (const [k, c] of cnt) if (c > bc) { bc = c; bk = k; }
    if (bc < 4) break;
    const a = Math.floor(bk / 65536), b = bk % 65536, out = [];
    for (let i = 0; i < seq.length; i++) {
      if (i < seq.length - 1 && seq[i] === a && seq[i + 1] === b) { out.push(nid); i++; } else out.push(seq[i]);
    }
    seq = out; merges.push([a, b]); nid++;
  }
  return { seq, merges };
}

function packStrings(code) {
  for (const ch of [SEP]) if (code.includes(ch)) throw new Error('packStrings: 区切り文字がコードにあります');
  if (new RegExp('\\b' + NAME + '\\b').test(code)) throw new Error('packStrings: 名前 ' + NAME + ' が使われています');
  const ast = acorn.parse(code, { ecmaVersion: 2020, sourceType: 'script' });
  const lits = [];
  (function visit(node, parent, key) {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'Literal' && typeof node.value === 'string') {
      const isKey = parent && (parent.type === 'Property' || parent.type === 'MethodDefinition') && key === 'key' && !parent.computed;
      const v = node.value;
      // 日本語を含む・十分長い・圧縮済み辞書データ(U+3400〜U+4DBF)ではないもの
      if (!isKey && (v.length >= LA || v.length >= MIN && /[　-ヿ一-鿿＀-￯]/.test(v)) && !/[㐀-䶿]/.test(v)) lits.push(node);
      return;
    }
    // テンプレート文字列の 固定部分も `…${__S[1]}…` に置き換える
    if (node.type === 'TemplateElement') {
      const v = node.value.cooked;
      if (typeof v === 'string' && v.length >= MIN + 12 && /[\u3000-\u30ff\u4e00-\u9fff\uff00-\uffef]/.test(v) && !/[\u3400-\u4dbf]/.test(v)) lits.push(Object.assign({ tpl: 1 }, { start: node.start, end: node.end, value: v }));
      return;
    }
    for (const k in node) {
      if (k === 'loc' || k === 'range') continue;
      const c = node[k];
      if (Array.isArray(c)) c.forEach((x) => visit(x, node, k));
      else if (c && typeof c.type === 'string') visit(c, node, k);
    }
  })(ast, null, null);
  const uniq = [], idx = new Map();
  for (const n of lits) if (!idx.has(n.value)) { idx.set(n.value, uniq.length); uniq.push(n.value); }
  const text = uniq.join(SEP);
  const chars = Array.from(new Set(Array.from(text)));
  for (const c of chars) { const u = c.charCodeAt(0); if (u >= C0 && u < 0xd7a4) throw new Error('packStrings: 文字列にトークン範囲の文字: ' + c); }
  for (const c of Array.from(text)) if (c.length !== 1) throw new Error('packStrings: サロゲートペアは未対応');
  const cid = new Map(chars.map((c, i) => [c, i]));
  const { seq, merges } = bpe(Array.from(text).map((c) => cid.get(c)), chars.length);
  const N = merges.length, base = chars.length;
  if (C0 + N > 0xd7a4) throw new Error('packStrings: トークンが多すぎます');
  const ref = (x) => (x < base ? chars[x] : String.fromCharCode(C0 + x - base));
  const table = merges.map(([a, b]) => ref(a) + ref(b)).join('');
  const data = seq.map(ref).join('');
  const q = JSON.stringify;
  const chunks = (s) => '[' + (s.match(/[\s\S]{1,300}/g) || []).map((c) => q(c)).join(',\r\n') + '].join("")';
  const dec =
    `const ${NAME}=(function(){const T=${chunks(table)},M=[],X=c=>{const i=c.charCodeAt(0)-${C0};return i>=0&&i<${N}?M[i]||(M[i]=X(T[2*i])+X(T[2*i+1])):c};` +
    `return ${chunks(data)}.replace(/[${String.fromCharCode(C0)}-${String.fromCharCode(C0 + N - 1)}]/g,X).split(${q(SEP)})})();\r\n`;
  // 検証
  const got = new vm.Script(dec + NAME).runInNewContext({});
  if (got.length !== uniq.length || got.some((s, i) => s !== uniq[i])) throw new Error('packStrings: 展開結果が一致しません');
  // 後ろから置き換え(直前が識別子の文字なら空白を入れる: return"…" → return __S[1])
  let out = code;
  for (const n of lits.slice().sort((a, b) => b.start - a.start)) {
    const pre = !n.tpl && /[\w$]/.test(out[n.start - 1] || '') ? ' ' : '',
      r = NAME + '[' + idx.get(n.value) + ']';
    out = out.slice(0, n.start) + pre + (n.tpl ? '${' + r + '}' : r) + out.slice(n.end);
  }
  return { code: dec + out, stats: { strings: lits.length, uniq: uniq.length, raw: text.length, packed: dec.length, tokens: N } };
}

module.exports = { packStrings };
