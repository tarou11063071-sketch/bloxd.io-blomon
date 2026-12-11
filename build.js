#!/usr/bin/env node
// build.js — src/*.js を番号順に結合し、Bloxd.io にそのまま貼れる dist_world_code.js を出力する。
//   node build.js
// 手順: 結合(1つのIIFEで包む) -> terser(空白/コメント除去のみ。名前変更・最適化なし)
//       -> 元の blomon.js と同様に約400文字ごとに安全な位置で CRLF 改行 -> 構文チェック
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const acorn = require('acorn');
const { minify } = require('terser');

const SRC_DIR = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'dist_world_code.js');
const LINE_MAX = 400; // 元ファイルの最大行長は約417文字
const EOL = '\r\n';

function readSources() {
  const files = fs.readdirSync(SRC_DIR).filter(f => /^\d+_.*\.js$/.test(f)).sort();
  if (!files.length) throw new Error('src/ に *.js がありません');
  return files.map(f => ({ f, code: fs.readFileSync(path.join(SRC_DIR, f), 'utf8') }));
}

// 安全な位置( , ; { ( [ の直後 )でだけ改行する。文字列/テンプレート/正規表現の内部は触らない。
function wrapLines(code) {
  const cut = new Set();
  for (const t of acorn.tokenizer(code, { ecmaVersion: 'latest' })) {
    if (t.type.label === ',' || t.type.label === ';' || t.type.label === '{' ||
        t.type.label === '(' || t.type.label === '[') cut.add(t.end);
  }
  let out = '', last = 0, lastCut = -1;
  for (let i = 1; i <= code.length; i++) {
    if (cut.has(i)) lastCut = i;
    if (i - last >= LINE_MAX && lastCut > last) {
      out += code.slice(last, lastCut) + EOL;
      last = lastCut;
    }
  }
  return out + code.slice(last);
}

(async () => {
  const srcs = readSources();
  const joined = '(()=>{\n' + srcs.map(s => s.code).join('\n') + '\n})();';
  const res = await minify(joined, {
    compress: false, mangle: false,
    format: { comments: false, semicolons: true },
  });
  if (res.error) throw res.error;
  const out = wrapLines(res.code);
  new vm.Script(out, { filename: 'dist_world_code.js' }); // 構文チェック(実行はしない)
  fs.writeFileSync(OUT, out);
  console.log(`OK: ${srcs.length} files -> ${path.relative(__dirname, OUT)} (${out.length} chars, ${out.split('\n').length} lines)`);
})().catch(e => { console.error('BUILD FAILED:', e.message || e); process.exit(1); });
