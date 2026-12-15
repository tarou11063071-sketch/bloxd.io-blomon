#!/usr/bin/env node
// build.js — src/*.js を番号順に結合し、Bloxd.io にそのまま貼れる dist_world_code.js を出力する。
//   node build.js
// 2ファイル出力: Bloxd.io は1ファイル 512000 文字までなので、src/*.p2.js(データのみ。現在は翻訳辞書 ja)は
//   index.js から切り離して別ファイル(dist_i18n_dict.js = エディタ上では i18n_dict.js)に出力し、
//   index.js の先頭で  import { ja } from "./i18n_dict.js";  する。(.p2.js の先頭の「// @export 名前」で外へ出す名前を宣言)
// 手順: 結合(1つのIIFEで包む) -> terser(compress+mangle) -> デバッグ版も別出力
//       -> 元の blomon.js と同様に約400文字ごとに安全な位置で CRLF 改行 -> 構文チェック
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const acorn = require('acorn');
const { minify } = require('terser');

const SRC_DIR = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'dist_world_code.js');
const DEBUG = path.join(__dirname, 'dist_world_code.debug.js');
const OUT2 = path.join(__dirname, 'dist_i18n_dict.js');
const P2_NAME = 'i18n_dict.js'; // Bloxd.io のエディタに作る2つ目のファイル名(index.js からの import 先)
const LIMIT = 512000;           // 1ファイルの文字数上限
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
  const p2 = srcs.filter(s => /\.p2\.js$/.test(s.f)), main = srcs.filter(s => !/\.p2\.js$/.test(s.f));
  const exportsOf = p2.flatMap(s => (s.code.match(/^\/\/ @export (.+)$/gm) || []).flatMap(l => l.slice(11).split(',').map(x => x.trim()))).filter(Boolean);
  // デバッグ版(名前そのまま・空白除去のみ・1ファイル): tools/*.js のテストが内部関数名で参照するために使う。p2 も元の位置に結合する
  const joined = '(()=>{\n' + srcs.map(s => s.code).join('\n') + '\n})();';
  const dbg = await minify(joined, {
    compress: false, mangle: false,
    format: { comments: false, semicolons: true },
  });
  if (dbg.error) throw dbg.error;
  const dbgOut = wrapLines(dbg.code);
  new vm.Script(dbgOut, { filename: 'dist_world_code.debug.js' });
  fs.writeFileSync(DEBUG, dbgOut);
  // 本番版: 圧縮(compress)+名前短縮(mangle, IIFE内のみ)。フック名などの未宣言グローバルは変わらない
  const opts = {
    ecma: 2020, module: true,
    compress: { passes: 3, toplevel: true, unsafe: false, keep_fargs: true, side_effects: true, ecma: 2020, pure_getters: false },
    mangle: { toplevel: true },
    format: { comments: false, semicolons: true, ascii_only: false },
  };
  // index.js: p2 を除いた本体。先頭で import(IIFEの外)
  const imp = exportsOf.length ? `import { ${exportsOf.join(', ')} } from "./${P2_NAME}";\n` : '';
  const mainJoined = imp + '(()=>{\n' + main.map(s => s.code).join('\n') + '\n})();';
  const res = await minify(mainJoined, opts);
  if (res.error) throw res.error;
  const out = wrapLines(res.code);
  acorn.parse(out, { ecmaVersion: 'latest', sourceType: 'module' }); // 構文チェック(実行はしない)
  fs.writeFileSync(OUT, out);
  const report = (name, o) => console.log(`  ${name}: ${o.length} 文字 / ${Buffer.byteLength(o, 'utf8')} バイト (${o.split('\n').length} 行)${o.length > LIMIT ? '  ★上限 ' + LIMIT + ' 超過!' : ''}`);
  console.log(`OK: ${srcs.length} files -> ${path.relative(__dirname, OUT)}` + (p2.length ? ` + ${path.relative(__dirname, OUT2)}` : ''));
  report('index.js (dist_world_code.js)', out);
  let over = out.length > LIMIT;
  if (p2.length) {
    // 2つ目のファイル: データのみ。外へ出す名前を export
    const p2Joined = p2.map(s => s.code).join('\n') + `\nexport { ${exportsOf.join(', ')} };`;
    const r2 = await minify(p2Joined, opts);
    if (r2.error) throw r2.error;
    const out2 = wrapLines(r2.code);
    acorn.parse(out2, { ecmaVersion: 'latest', sourceType: 'module' });
    // 外の名前を参照していないか(単体で評価して確認)
    new vm.Script(out2.replace(/export\s*\{[^}]*\}\s*;?\s*$/, ''), { filename: P2_NAME });
    fs.writeFileSync(OUT2, out2);
    report(`${P2_NAME} (dist_i18n_dict.js)`, out2);
    over = over || out2.length > LIMIT;
  } else if (fs.existsSync(OUT2)) fs.unlinkSync(OUT2);
  console.log(`  デバッグ版(空白除去のみ・1ファイル): ${dbgOut.length} 文字`);
  if (over) { console.error('BUILD FAILED: 1ファイルが ' + LIMIT + ' 文字を超えています'); process.exit(2); }
})().catch(e => { console.error('BUILD FAILED:', e.message || e); process.exit(1); });
