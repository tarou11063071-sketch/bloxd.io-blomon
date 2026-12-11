// One-off helper: splits blomon.js (single IIFE) into src/*.js by top-level statement ranges.
// Usage: node tools/split.js [input=blomon.js]
const fs = require('fs'), path = require('path');
const acorn = require('acorn'), prettier = require('prettier');
const input = process.argv[2] || path.join(__dirname, '..', 'blomon.js');
const src = fs.readFileSync(input, 'utf8');
const body = acorn.parse(src, { ecmaVersion: 'latest' }).body[0].expression.callee.body.body;

// [file, from, to, description]  (inclusive statement indices; contiguous => original order is kept)
// statement 9 (F,j,_e,ir,ns) is split per declarator: F -> moves, rest -> mons
const PLAN = [
  ['01_constants', 0, 8, '基本定数・技名リスト(vl)・座標・サウンド・属性相性など'],
  ['02_data_moves', 'F', null, '技データ F'],
  ['03_data_mons', 'REST9', null, 'ブロモン(種族)データ j / 特性など(_e,ir,ns)'],
  ['04_core_utils', 10, 20, '数値ユーティリティ・性格補正・種族値計算'],
  ['05_damage_calc', 21, 35, 'ダメージ計算'],
  ['06_world_helpers', 36, 143, 'パーティクル/サウンド/Mob・アイテムドロップ等のワールド操作ヘルパー'],
  ['07_move_animations', 144, 215, '技の演出(アニメーション)・天候演出・技エフェクト表(ws,p0,d0,ua,m0)'],
  ['08_battle_helpers', 216, 227, 'バトル補助関数(ステータス・速度など)'],
  ['09_data_items', 228, 235, '持ち物(アイテム)データ ne'],
  ['10_battle_engine', 236, 251, 'バトル本体(技実行 Pf・ターン終了処理 Hf など)'],
  ['11_battle_ai', 252, 287, 'バトルAI・技/交代選択・バトルログ'],
  ['12_battle_flow', 288, 359, 'バトル進行・入力受付・コマンド処理(Cs,Yf,Vf)'],
  ['13_matchmaking_session', 360, 419, 'プレイヤーDB・マッチング・パーティ/ルール検証・バトル開始'],
  ['14_data_trainers', 420, 431, 'NPCトレーナー/ランク戦のパーティデータ X'],
  ['15_battle_setup_end', 432, 491, 'バトル準備(Mob召喚)・終了処理・プロフィール'],
  ['16_i18n', 492, 503, '日本語→英語の翻訳辞書 ja ほか'],
  ['17_ui_core', 504, 575, 'UI基盤(テキスト/パネル描画)・ホーム画面・ショップ基盤'],
  ['18_ui_screens', 576, 688, '各種画面(てもち・図鑑・スカウト・ランキング・ショップ等)'],
  ['19_tutorial', 689, 699, 'チュートリアル処理 Di ほか'],
  ['20_home_training', 700, 733, 'ホーム操作・育成(トレーニング)処理'],
  ['21_world_hooks', 734, 748, 'Bloxd.ioフック(tick/playerCommand/onPlayerClick/onPlayerJoin等)'],
];

const text = s => src.slice(s.start, s.end);
const withSemi = t => (/[;}]$/.test(t) ? t : t + ';');
const decl9 = body[9];
const declText = d => 'const ' + src.slice(d.start, d.end) + ';';

async function main() {
  const used = [];
  fs.mkdirSync(path.join(__dirname, '..', 'src'), { recursive: true });
  for (const [name, a, b, desc] of PLAN) {
    let parts;
    if (a === 'F') parts = [declText(decl9.declarations[0])];
    else if (a === 'REST9') parts = decl9.declarations.slice(1).map(declText);
    else {
      parts = [];
      for (let i = a; i <= b; i++) {
        if (i === 9) continue;
        parts.push(withSemi(text(body[i])));
      }
    }
    const code = parts.join('\n');
    let fmt = await prettier.format(code, { parser: 'babel', printWidth: 100, singleQuote: false });
    const header = `// ${name}.js — ${desc}\n// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)\n\n`;
    fs.writeFileSync(path.join(__dirname, '..', 'src', name + '.js'), header + fmt);
    used.push(name);
  }
  console.log('wrote', used.length, 'files');
}
main();
