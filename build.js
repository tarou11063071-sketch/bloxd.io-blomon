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
const { packAll } = require('./tools/pack');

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
  // 本番用: 翻訳辞書(16_1_ja_dict + 16_0_i18n_extra)は __JA として tools/pack.js が 圧縮データから作る(展開後は同一。build 時に検証)
  const jaSrc = srcs.find(s => s.f === '16_1_ja_dict.js'), exSrc = srcs.find(s => s.f === '16_0_i18n_extra.js');
  const evalC = (code, name) => new vm.Script(code + '\n;' + name).runInNewContext({});
  const dict = Object.assign({}, evalC(jaSrc.code, 'ja'), evalC(exSrc.code, 'I18N_EXTRA'));
  // k("…")(わざの番号の列)は 名前の配列に ひらいておく(圧縮が よく きく)
  const vl = evalC(srcs[0].code.split('function k(')[0], 'vl');
  const openK = c => c.replace(/\bk\("([0-9a-z]*)"\)/g, (a, s) => JSON.stringify((s.match(/../g) || []).map(x => vl[parseInt(x, 36)])));
  // 本番は フック代入を IIFE の外(トップレベル)で行う: Bloxd.io は ワールドコードの先頭階層の `tick = ...` などを
  // コールバックとして検出する(「Found 1 callback: playerCommand」)ため、IIFE の中での暗黙グローバル代入だと検出されず動かない恐れがある。
  // IIFE の中では同名のローカル変数に代入させ、最後に返して、外側で `tick = r.tick;` のように代入する。
  const HOOKS = ['tick', 'playerCommand', 'onPlayerJoin', 'onPlayerLeave', 'onPlayerClick', 'onPlayerClickUp', 'onPlayerPressedButton', 'onPlayerSelectInventorySlot'];
  const allCode = srcs.map(s => s.code).join('\n');
  for (const h of HOOKS) if (!new RegExp('(^|[^\\w.$])' + h + ' = ').test(allCode)) throw new Error('hook not assigned in src: ' + h);
  const prodBody = srcs.map(s => (s === jaSrc ? 'const ja = __JA;' : s === exSrc ? 'const I18N_EXTRA = {};' : openK(s.code))).join('\n');
  const prodJoined = `const __H = (()=>{\nlet ${HOOKS.join(', ')};\n${prodBody}\nreturn { ${HOOKS.join(', ')} };\n})();\n`;
  // 代入は 圧縮せず、1文ずつ別の行に そのまま足す(terser がカンマ式にまとめないように)
  const hookTail = HOOKS.map(h => `${h} = __H.${h};`).join(EOL);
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
    ecma: 2017,
    compress: { passes: 3, toplevel: true, top_retain: ['__H'], unsafe: false, keep_fargs: true, side_effects: true, ecma: 2017, pure_getters: false },
    mangle: { toplevel: true, reserved: ['__H', '$S', '$D'] },
    format: { comments: false, semicolons: true, ascii_only: false },
  });
  if (res.error) throw res.error;
  const ps = packAll(res.code, dict);
  console.log(`  圧縮データ: 文字列 ${ps.stats.strings} 個・データ表 ${ps.stats.datas} 個・辞書 ${Object.keys(dict).length} 項目 ${ps.stats.raw} 文字 -> ${ps.stats.packed} 文字 (記号 ${ps.stats.syms} / ${ps.stats.tokens})`);
  const out = wrapLines(ps.code) + EOL + hookTail + EOL;
  new vm.Script(out, { filename: 'dist_world_code.js' }); // 構文チェック(実行はしない)
  fs.writeFileSync(OUT, out);
  const bytes = Buffer.byteLength(out, 'utf8');
  console.log(`OK: ${srcs.length} files -> ${path.relative(__dirname, OUT)}`);
  console.log(`  圧縮後: ${out.length} 文字 / ${bytes} バイト (${out.split('\n').length} 行)`);
  if (out.length > LIMIT) { console.error(`BUILD FAILED: ${out.length} 文字 > 上限 ${LIMIT} 文字(${out.length - LIMIT} 文字オーバー)`); process.exit(2); }
  console.log(`  デバッグ版(空白除去のみ): ${dbgOut.length} 文字 -> 削減 ${(100 - (out.length / dbgOut.length) * 100).toFixed(1)}%`);
})().catch(e => { console.error('BUILD FAILED:', e.message || e); process.exit(1); });
