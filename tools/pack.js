// 本番ビルド(terser 後)のコードから、翻訳辞書・文字列・データ表を まとめて 1つの圧縮データにする。build.js から使う。
//   packAll(code, dict, opt) -> { code, stats }
//   ・翻訳辞書: コード中の自由変数 __JA (= ja の中身)を、圧縮データから作り直した辞書に置き換える
//   ・文字列: 日本語(5文字以上)・長い ASCII のリテラル → $S[12] のような 参照。辞書のキーと同じ文字列は 辞書のデータを そのまま使う
//   ・データ表: 起動時に1回だけ評価される 配列/オブジェクトのリテラル → $D(12, 穴…)。JSON にして圧縮する。
//     リテラルでない値(関数・色 l.O など)は「穴」として引数で渡す
// 方式: BPE(よく出る文字の組を1つの記号に) → 正準ハフマン符号 → 15bit を1文字(U+3400〜9FFF, U+AC00〜)。
// 展開結果が元と完全一致することを、build 時に vm で実際に展開して検証する(不一致なら例外)。
const acorn = require('acorn');
const vm = require('vm');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SN = '$S', DN = '$D'; // 文字列表 $S / データ表 $D(build.js の mangle.reserved に入れて、ほかで使われないようにする)
const SEP = '\u2404', REF = '\u00a4', HOLE = '\u00a2', RB = 0x2800;

// ---- BPE(差分更新) ----
function bpe(text, minCount) {
  const chars = Array.from(new Set(text)), cid = new Map(chars.map((c, i) => [c, i]));
  const n = text.length, sym = new Int32Array(n), nx = new Int32Array(n), pv = new Int32Array(n);
  for (let i = 0; i < n; i++) { sym[i] = cid.get(text[i]); nx[i] = i + 1 < n ? i + 1 : -1; pv[i] = i - 1; }
  const P = new Map(), key = (a, b) => a * 65536 + b;
  const add = (i) => { const k = key(sym[i], sym[nx[i]]); let s = P.get(k); s || P.set(k, (s = new Set())); s.add(i); return k; };
  const del = (i) => { const k = key(sym[i], sym[nx[i]]), s = P.get(k); s && s.delete(i); };
  for (let i = 0; i < n - 1; i++) add(i);
  const buckets = [];
  const put = (k) => { const c = P.get(k).size; if (c >= minCount) (buckets[c] || (buckets[c] = [])).push(k); };
  for (const k of P.keys()) put(k);
  const merges = [];
  let nid = chars.length;
  for (let c = buckets.length - 1; c >= minCount;) {
    const b = buckets[c];
    if (!b || !b.length) { c--; continue; }
    const k = b.pop(), s = P.get(k);
    if (!s || s.size !== c) { if (s && s.size >= minCount && s.size < c) put(k); continue; }
    const a = Math.floor(k / 65536), d = k % 65536, pos = Array.from(s).sort((x, y) => x - y), touched = new Set();
    let real = 0;
    for (const i of pos) {
      const j2 = nx[i];
      if (sym[i] !== a || j2 < 0 || sym[j2] !== d) continue;
      if (pv[i] >= 0) del(pv[i]);
      del(i);
      if (nx[j2] >= 0) del(j2);
      sym[i] = nid; sym[j2] = -1; nx[i] = nx[j2]; if (nx[j2] >= 0) pv[nx[j2]] = i;
      if (pv[i] >= 0) touched.add(add(pv[i]));
      if (nx[i] >= 0) touched.add(add(i));
      real++;
    }
    P.delete(k);
    if (real) { merges.push([a, d]); nid++; }
    for (const t of touched) { const z = P.get(t); if (z && z.size >= minCount) { put(t); if (z.size > c) c = z.size; } }
  }
  const seq = [];
  for (let i = 0; i >= 0; i = nx[i]) seq.push(sym[i]);
  return { chars, merges, seq };
}
// 使われなくなった記号(合成先でしか出てこず 1回だけ)を ほどいて 表を小さくする
function prune(r) {
  const base = r.chars.length, N = base + r.merges.length, use = new Int32Array(N);
  for (const s of r.seq) use[s]++;
  for (const [a, b] of r.merges) { use[a]++; use[b]++; }
  const kill = new Set();
  for (let i = N - 1; i >= base; i--) if (use[i] <= 1) kill.add(i);
  const ex = (s, out) => { if (kill.has(s)) { const [a, b] = r.merges[s - base]; ex(a, out); ex(b, out); } else out.push(s); };
  // 表の中の kill 記号は 2分木でなくなるので、表で使われているものは 残す
  for (const [a, b] of r.merges) { kill.delete(a); kill.delete(b); }
  const seq = [];
  for (const s of r.seq) ex(s, seq);
  const map = new Map(); let id = 0;
  for (let i = 0; i < N; i++) if (!kill.has(i)) map.set(i, id++);
  return { chars: r.chars, merges: r.merges.filter((_, i) => !kill.has(base + i)).map(([a, b]) => [map.get(a), map.get(b)]), seq: seq.map((s) => map.get(s)) };
}
// ---- 長さ制限つき ハフマン(package-merge) ----
function codeLens(freq, maxLen) {
  const items = freq.map((f, i) => ({ f, s: [i] })).sort((a, b) => a.f - b.f);
  let prev = [];
  for (let l = 0; l < maxLen; l++) {
    const pk = [];
    for (let i = 0; i + 1 < prev.length; i += 2) pk.push({ f: prev[i].f + prev[i + 1].f, l: prev[i], r: prev[i + 1] });
    const m = []; let a = 0, b = 0;
    while (a < items.length || b < pk.length) m.push(b >= pk.length || (a < items.length && items[a].f <= pk[b].f) ? items[a++] : pk[b++]);
    prev = m;
  }
  const len = new Array(freq.length).fill(0), walk = (x) => { const st = [x]; while (st.length) { const y = st.pop(); if (y.s) len[y.s[0]]++; else st.push(y.l, y.r); } };
  for (const x of prev.slice(0, 2 * freq.length - 2)) walk(x);
  return len;
}
function encode(r) {
  const base = r.chars.length, N = base + r.merges.length, freq = new Array(N).fill(0);
  for (const s of r.seq) freq[s]++;
  for (const [a, b] of r.merges) { freq[a]++; freq[b]++; }
  const len = codeLens(freq, 16), order = freq.map((_, i) => i).sort((a, b) => len[a] - len[b] || a - b);
  const L = new Array(17).fill(0), code = new Array(N);
  let c = 0, pl = 0;
  order.forEach((s) => { c *= Math.pow(2, len[s] - pl); pl = len[s]; code[s] = c++; L[pl]++; });
  const out = []; let acc = 0, nb = 0;
  const w = (v, k) => { for (let i = k - 1; i >= 0; i--) { acc = acc * 2 + (Math.floor(v / Math.pow(2, i)) & 1); if (++nb === 15) { out.push(acc); acc = 0; nb = 0; } } };
  for (const s of order) if (s < base) { w(0, 1); w(r.chars[s].charCodeAt(0), 16); } else { w(1, 1); const [a, b] = r.merges[s - base]; w(code[a], len[a]); w(code[b], len[b]); }
  for (const s of r.seq) w(code[s], len[s]);
  while (nb) w(0, 1);
  return { L, N, C: r.seq.length, data: out.map((v) => String.fromCharCode(v < 27648 ? 0x3400 + v : 0xac00 + v - 27648)).join('') };
}

const isJa = (s) => /[　-ヿ一-鿿＀-￯]/.test(s);
function packAll(code, dict) {
  for (const n of [SN, DN]) if (code.includes(n)) throw new Error('pack: 名前 ' + n + ' が使われています');
  const ast = acorn.parse(code, { ecmaVersion: 2020, sourceType: 'script' });
  // ---- 1. 文字列の候補と データ表の候補を あつめる ----
  const S = [], idx = new Map();
  const dk = Object.keys(dict);
  for (const k of dk) { idx.has(k) || idx.set(k, S.length); S.push(k); S.push(dict[k]); }
  const cst = (n) => {
    if (n.type === 'Literal') return n.regex || n.value === undefined ? undefined : { v: n.value };
    if (n.type === 'UnaryExpression' && (n.operator === '-' || n.operator === '!')) { const a = cst(n.argument); return a && typeof a.v === 'number' ? { v: n.operator === '-' ? -a.v : !a.v } : undefined; }
    if (n.type === 'BinaryExpression' && n.operator === '/') { const a = cst(n.left), b = cst(n.right); return a && b && typeof a.v === 'number' && typeof b.v === 'number' ? { v: a.v / b.v } : undefined; }
  };
  const packable = (n) => {
    // 穴(リテラル以外)を のぞいた 長さ。だめなら -1
    let hl = 0, bad = 0;
    (function v(x) {
      if (x === null) return void (bad = 1);
      if (cst(x)) { const y = cst(x).v; if (Object.is(y, -0) || (typeof y === 'string' && (y[0] === REF || y === HOLE))) bad = 1; return; }
      if (x.type === 'ArrayExpression') return x.elements.forEach((e) => (e && e.type === 'SpreadElement' ? (bad = 1) : v(e)));
      if (x.type === 'ObjectExpression') return x.properties.forEach((q) => {
        if (q.type !== 'Property' || q.computed || q.method || q.kind !== 'init') return void (bad = 1);
        const kn = q.key.type === 'Identifier' ? q.key.name : String(q.key.value);
        if (/^\d+$/.test(kn) || kn === '__proto__') bad = 1;
        v(q.value);
      });
      if (x.type === 'UnaryExpression' && x.operator === 'void') bad = 1;
      hl += x.end - x.start + 1;
    })(n);
    return bad ? -1 : n.end - n.start - hl;
  };
  const lits = [], datas = [];
  let depth = 0;
  (function visit(node, parent, key) {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'Literal' && typeof node.value === 'string') {
      const isKey = parent && parent.type === 'Property' && key === 'key' && !parent.computed, v = node.value;
      if (!isKey && v !== 'use strict' && (idx.has(v) ? v.length >= 4 : v.length >= 8 || (v.length >= 5 && isJa(v)))) lits.push({ start: node.start, end: node.end, value: v });
      return;
    }
    if (node.type === 'TemplateElement') {
      const v = node.value.cooked;
      if (typeof v === 'string' && v.length >= 14 && isJa(v)) lits.push({ tpl: 1, start: node.start, end: node.end, value: v });
      return;
    }
    const fn = /Function/.test(node.type), iife = fn && parent && parent.type === 'CallExpression' && key === 'callee';
    if (!depth && (node.type === 'ObjectExpression' || node.type === 'ArrayExpression') && packable(node) > 40) {
      const holes = [];
      const conv = (x) => {
        const c = cst(x);
        if (c) return c.v;
        if (x.type === 'ArrayExpression') return x.elements.map(conv);
        if (x.type === 'ObjectExpression') { const o = {}; for (const q of x.properties) { const kn = q.key.type === 'Identifier' ? q.key.name : String(q.key.value); if (kn in o) throw new Error('pack: 重複キー ' + kn); o[kn] = conv(q.value); } return o; }
        holes.push(x); return HOLE;
      };
      datas.push({ start: node.start, end: node.end, value: conv(node), holes });
      holes.forEach((h) => visit(h, null, null));
      return;
    }
    if (fn && !iife) depth++;
    for (const k in node) {
      if (k === 'loc' || k === 'range') continue;
      const c = node[k];
      if (Array.isArray(c)) c.forEach((x) => visit(x, node, k));
      else if (c && typeof c.type === 'string') visit(c, node, k);
    }
    if (fn && !iife) depth--;
  })(ast, null, null);
  // よく使う文字列ほど 小さい番号(参照が短くなる)
  const cnt = new Map();
  for (const l of lits) if (!idx.has(l.value)) cnt.set(l.value, (cnt.get(l.value) || 0) + 1);
  const extra = Array.from(cnt.keys()).sort((a, b) => cnt.get(b) - cnt.get(a));
  // 並び: [よく使う文字列] [辞書 キー,値…] [データ表の JSON]
  const X = extra.length;
  const all = extra.concat(S), pos = new Map();
  extra.forEach((v, i) => pos.set(v, i));
  for (const [v, i] of idx) pos.has(v) || pos.set(v, X + i);
  const DS = all.length;
  for (const d of datas) {
    let at = 0;
    all.push(JSON.stringify(d.value, (k, v) => {
      if (typeof v !== 'string' || v === HOLE || v.length < 3 || !pos.has(v)) return v;
      const i = pos.get(v), dl = i - at;
      at = i;
      return dl > -100 && dl < 150 ? REF + String.fromCharCode(RB + 100 + dl) : REF + i;
    }));
  }
  for (const s of all) if (s.includes(SEP)) throw new Error('pack: 区切り文字');
  const text = all.join(SEP);
  // ---- 2. 圧縮 ----
  const cdir = path.join(__dirname, '..', '.build_cache'), cf = path.join(cdir, 'p1_' + crypto.createHash('sha1').update(text + fs.readFileSync(__filename, 'utf8')).digest('hex') + '.json');
  let r;
  if (fs.existsSync(cf)) r = JSON.parse(fs.readFileSync(cf, 'utf8'));
  else {
    for (const mc of [2, 3, 4]) { const e = encode(prune(bpe(text, mc))); if (!r || e.data.length < r.data.length) r = e; }
    fs.mkdirSync(cdir, { recursive: true }); fs.writeFileSync(cf, JSON.stringify(r));
  }
  const q = JSON.stringify, chunks = '[' + r.data.match(/[\s\S]{1,390}/g).map((c) => q(c)).join(',\r\n') + '].join("")';
  const dec =
    `const ${SN}=(function(){const B=${chunks},L=[${r.L}],T=[],O=[];let p=0,b=0,n=0;` +
    `const f=k=>{for(;n<k;n+=15){const c=B.charCodeAt(p++);b=(b&32767)<<15|(c<44032?c-13312:c-16384)}},` +
    `g=k=>{f(k);n-=k;return b>>n&(1<<k)-1},` +
    `h=()=>{f(16);let c=0,s=0,i=0,l=1;for(;;l++){c|=b>>--n&1;const m=L[l];if(c-m<s)return i+c-s;i+=m;s=s+m<<1;c<<=1}},` +
    `X=i=>typeof T[i]=="string"?T[i]:T[i]=X(T[i][0])+X(T[i][1]);` +
    `for(let i=0;i<${r.N};i++)T[i]=g(1)?[h(),h()]:String.fromCharCode(g(16));` +
    `for(let i=0;i<${r.C};i++)O.push(X(h()));return O.join("").split(${q(SEP)})})(),\r\n` +
    `${DN}=(i,...a)=>{let p=0,n=0;return JSON.parse(${SN}[${DS}+i],(k,v)=>typeof v!="string"?v:v=="${HOLE}"?a[n++]:v[0]=="${REF}"?${SN}[p=v.charCodeAt(1)>=${RB}?p+v.charCodeAt(1)-${RB + 100}:+v.slice(1)]:v)},\r\n` +
    `__JA=(function(){const o={};for(let i=${X};i<${DS};i+=2)o[${SN}[i]]=${SN}[i+1];return o})();\r\n`;
  // ---- 3. 検証 ----
  const got = new vm.Script(dec + `;({s:${SN},j:__JA,d:${DN}})`).runInNewContext({});
  if (got.s.length !== all.length || got.s.some((s, i) => s !== all[i])) throw new Error('pack: 展開結果が一致しません');
  const gk = Object.keys(got.j);
  if (gk.length !== dk.length || gk.some((k, i) => k !== dk[i] || got.j[k] !== dict[k])) throw new Error('pack: 辞書が一致しません');
  datas.forEach((d, i) => { if (q(got.d(i, ...d.holes.map(() => HOLE))) !== q(d.value)) throw new Error('pack: データ表が一致しません ' + i); });
  // ---- 4. 置き換え(うしろから。データ表の 穴の中の文字列も 置き換える) ----
  const reps = lits.map((l) => ({ start: l.start, end: l.end, l })).concat(datas.map((d, i) => ({ start: d.start, end: d.end, d, i })));
  const render = (from, to) => {
    let out = '', at = from;
    for (const x of reps.filter((y) => y.start >= from && y.end <= to && !(y.start === from && y.end === to && y.busy)).sort((a, b) => a.start - b.start || b.end - a.end)) {
      if (x.start < at) continue;
      out += code.slice(at, x.start);
      const pre = !(x.l && x.l.tpl) && /[\w$]/.test(code[x.start - 1] || '') ? ' ' : '';
      if (x.l) { const s = `${SN}[${pos.get(x.l.value)}]`; out += pre + (x.l.tpl ? '${' + s + '}' : s); }
      else { x.busy = 1; out += pre + `${DN}(${[x.i].concat(x.d.holes.map((h) => render(h.start, h.end))).join(',')})`; }
      at = x.end;
    }
    return out + code.slice(at, to);
  };
  // データ表ごとに reps を なめるので、大きいコードでも 十分はやい
  const body = render(0, code.length);
  return { code: dec + body, stats: { strings: lits.length, uniq: all.length, datas: datas.length, raw: text.length, packed: dec.length, syms: r.N, tokens: r.C } };
}
module.exports = { packAll };
