#!/usr/bin/env node
// build.js — src/*.js を番号順に結合し、Bloxd.io にそのまま貼れる dist_world_code.js を出力する。
//   node build.js
// 手順: 結合(1つのIIFEで包む) -> terser(compress+mangle) -> デバッグ版も別出力
//       -> 元の blomon.js と同様に約400文字ごとに安全な位置で CRLF 改行 -> 構文チェック
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const acorn = require('acorn');
const { minify } = require('terser');
const { packDict } = require('./tools/packdict');

const SRC_DIR = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'dist_world_code.js');
const DEBUG = path.join(__dirname, 'dist_world_code.debug.js');
const LIMIT = 512000; // Bloxd.io: ワールドコードは全ファイル合計で 512,000 文字まで(超えた分は切り捨てられる)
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
  // 本番用: 翻訳辞書(16_1_ja_dict + 16_0_i18n_extra)を圧縮データに置き換える(展開後は同一。build 時に検証)
  const jaSrc = srcs.find(s => s.f === '16_1_ja_dict.js'), exSrc = srcs.find(s => s.f === '16_0_i18n_extra.js');
  const pk = packDict(jaSrc.code, exSrc.code);
  console.log(`  辞書圧縮: ${pk.stats.entries} 項目 ${pk.stats.raw} 文字 -> ${pk.stats.packed} 文字 (トークン ${pk.stats.tokens})`);
  const prodJoined = '(()=>{\n' + srcs.map(s => (s === jaSrc ? pk.jaCode : s === exSrc ? pk.extraCode : s.code)).join('\n') + '\n})();';
  // デバッグ版(名前そのまま・空白除去のみ): tools/*.js のテストが内部関数名で参照するために使う
  const dbg = await minify(joined, {
    compress: false, mangle: false,
    format: { comments: false, semicolons: true },
  });
  if (dbg.error) throw dbg.error;
  const dbgOut = wrapLines(dbg.code);
  new vm.Script(dbgOut, { filename: 'dist_world_code.debug.js' });
  fs.writeFileSync(DEBUG, dbgOut);
  // 本番版: 圧縮(compress)+名前短縮(mangle, IIFE内のみ)。フック名などの未宣言グローバルは変わらない
  const res = await minify(prodJoined, {
    ecma: 2020,
    compress: { passes: 3, toplevel: true, unsafe: false, keep_fargs: true, side_effects: true, ecma: 2020, pure_getters: false },
    mangle: { toplevel: true },
    format: { comments: false, semicolons: true, ascii_only: false },
  });
  if (res.error) throw res.error;
  const out = wrapLines(res.code);
  new vm.Script(out, { filename: 'dist_world_code.js' }); // 構文チェック(実行はしない)
  fs.writeFileSync(OUT, out);
  const bytes = Buffer.byteLength(out, 'utf8');
  console.log(`OK: ${srcs.length} files -> ${path.relative(__dirname, OUT)}`);
  console.log(`  圧縮後: ${out.length} 文字 / ${bytes} バイト (${out.split('\n').length} 行)`);
  if (out.length > LIMIT) { console.error(`BUILD FAILED: ${out.length} 文字 > 上限 ${LIMIT} 文字(${out.length - LIMIT} 文字オーバー)`); process.exit(2); }
  console.log(`  デバッグ版(空白除去のみ): ${dbgOut.length} 文字 -> 削減 ${(100 - (out.length / dbgOut.length) * 100).toFixed(1)}%`);
})().catch(e => { console.error('BUILD FAILED:', e.message || e); process.exit(1); });
