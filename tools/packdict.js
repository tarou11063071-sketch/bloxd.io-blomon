// 翻訳辞書 ja(+ I18N_EXTRA)を、本番ビルド用に BPE(頻出する文字の組を1文字に置き換える方式)で圧縮する。
// build.js から使う。 ソース(src/)は読みやすいまま。本番だけ「圧縮データ + 起動時に展開する数行」に置き換わる。
//   packDict(jaCode, extraCode) -> { jaCode: 置換後の 16_1 のコード, extraCode: 置換後の 16_0 のコード, stats }
// 展開結果が元の辞書(キー順・値とも)と完全一致することを、ビルド時に vm で実際に展開して検証する(不一致なら例外)。
const vm = require('vm');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const SEP_K = '¦', SEP_E = '§'; // キーと値 / 項目の区切り(辞書の中に出てこない文字)
const C0 = 0x3400;               // トークン用の文字は CJK 拡張A(U+3400〜)を順に使う(辞書の中に出てこないこと)

function evalConst(code, name) {
  return new vm.Script(code + '\n;' + name).runInNewContext({});
}

function bpe(s) {
  const chars = Array.from(new Set(Array.from(s)));
  const id = new Map(chars.map((c, i) => [c, i]));
  let seq = Array.from(s).map(c => id.get(c));
  let nid = chars.length;
  const merges = [];
  for (;;) {
    const cnt = new Map();
    for (let i = 0; i < seq.length - 1; i++) {
      const k = seq[i] * 65536 + seq[i + 1];
      cnt.set(k, (cnt.get(k) || 0) + 1);
    }
    let bk = -1, bc = 0;
    for (const [k, c] of cnt) if (c > bc) { bc = c; bk = k; }
    if (bc < 4) break; // 表に2文字かかるので、4回以上出る組だけ
    const a = Math.floor(bk / 65536), b = bk % 65536;
    const out = [];
    for (let i = 0; i < seq.length; i++) {
      if (i < seq.length - 1 && seq[i] === a && seq[i + 1] === b) { out.push(nid); i++; } else out.push(seq[i]);
    }
    seq = out;
    merges.push([a, b]);
    nid++;
  }
  return { chars, seq, merges };
}

function packDict(jaCode, extraCode) {
  const ja = evalConst(jaCode, 'ja'), extra = evalConst(extraCode, 'I18N_EXTRA');
  const merged = Object.assign({}, ja, extra); // 元コードの Object.assign(ja, I18N_EXTRA) と同じ順序
  const keys = Object.keys(merged);
  const text = keys.map(k => k + SEP_K + merged[k]).join(SEP_E);
  const all = keys.join('') + keys.map(k => merged[k]).join('');
  if (all.includes(SEP_K) || all.includes(SEP_E)) throw new Error('packDict: 区切り文字が辞書に含まれています');

  const cacheDir = path.join(__dirname, '..', '.build_cache');
  const cacheFile = path.join(cacheDir, crypto.createHash('sha1').update(text).digest('hex') + '.json');
  let r;
  if (fs.existsSync(cacheFile)) r = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
  else {
    r = bpe(text);
    fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(cacheFile, JSON.stringify(r));
  }
  const { chars, seq, merges } = r;
  const N = merges.length, base = chars.length;
  if (C0 + N > 0x4dc0) throw new Error('packDict: トークン数が多すぎます');
  for (const c of chars) { const u = c.charCodeAt(0); if (u >= C0 && u < C0 + N) throw new Error('packDict: 辞書内の文字がトークン範囲と衝突: ' + c); }
  const tokChar = i => String.fromCharCode(C0 + i);
  const ref = x => (x < base ? chars[x] : tokChar(x - base));
  const table = merges.map(([a, b]) => ref(a) + ref(b)).join('');
  const data = seq.map(ref).join('');
  const range = tokChar(0) + '-' + tokChar(N - 1);
  const q = JSON.stringify;
  // 長い文字列は 1行が長くなりすぎないよう 約300文字ごとの配列に分けて join する(貼り付け用に 1行 約400文字までにする方針)
  const chunks = (str) => '[\n' + (str.match(/[\s\S]{1,300}/g) || []).map(c => '    ' + q(c) + ',').join('\n') + '\n  ].join("")';
  const newJa =
`// (build.js が圧縮した翻訳辞書。元のソースは git の履歴 / tools/packdict.js を参照。展開後は元の ja と同一)
const ja = (function () {
  const T = ${chunks(table)},
    M = [],
    X = (c) => {
      const i = c.charCodeAt(0) - ${C0};
      return i >= 0 && i < ${N} ? M[i] || (M[i] = X(T[2 * i]) + X(T[2 * i + 1])) : c;
    },
    o = {};
  ${chunks(data)}.replace(/[${range}]/g, X).split(${q(SEP_E)}).forEach((e) => {
    const k = e.indexOf(${q(SEP_K)});
    o[e.slice(0, k)] = e.slice(k + 1);
  });
  return o;
})();
`;
  const newExtra = 'const I18N_EXTRA = {};\n';
  // 検証: 展開コードを実際に動かして、元の辞書と(キー順も含めて)完全一致するか
  const got = evalConst(newJa, 'ja');
  const gk = Object.keys(got);
  if (gk.length !== keys.length || gk.some((k, i) => k !== keys[i] || got[k] !== merged[k])) throw new Error('packDict: 展開結果が元の辞書と一致しません');
  return { jaCode: newJa, extraCode: newExtra, stats: { entries: keys.length, raw: text.length, packed: newJa.length, tokens: N } };
}

module.exports = { packDict };
