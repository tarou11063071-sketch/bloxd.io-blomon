// 16_0_i18n_extra.js — 追加機能の翻訳(日→英)。16_i18n.js の辞書 ja に Object.assign で合流する(辞書のコンパイル前)
// キーは コード内の日本語文字列と完全一致させる。動的な部分は {0} {1} ... で書く。
const I18N_EXTRA = {
  // 実績(称号)
  ルーキー: "Rookie",
  "はじめての しょうり": "First Victory",
  "10しょう トレーナー": "10-Win Trainer",
  "30しょう ベテラン": "30-Win Veteran",
  "100しょう でんせつ": "100-Win Legend",
  "5れんしょう": "5-Win Streak",
  "10れんしょう": "10-Win Streak",
  "ノーダメージ しょうり": "Flawless Victory",
  "ぎりぎりの しょうり": "Clutch Victory",
  "ずかん コレクター": "Collector",
  "ずかん マスター": "Dex Master",
  "てつランク とうたつ": "Iron Rank Reached",
  "きんランク とうたつ": "Gold Rank Reached",
  "ダイヤランク とうたつ": "Diamond Rank Reached",
  "ムーンオーブランク とうたつ": "Moon Orb Rank Reached",
  "チュートリアルを クリアした": "Completed the tutorial",
  "はじめて バトルに かった": "Won a battle for the first time",
  "バトルに 10かい かった": "Won 10 battles",
  "バトルに 30かい かった": "Won 30 battles",
  "バトルに 100かい かった": "Won 100 battles",
  "バトルに 5かい れんぞくで かった": "Won 5 battles in a row",
  "バトルに 10かい れんぞくで かった": "Won 10 battles in a row",
  "ひとつも ダメージを うけずに バトルに かった": "Won a battle without taking any damage",
  "のこり 1たいで HPが 1/4 いかの まま バトルに かった":
    "Won a battle with 1 Bromon left at 1/4 HP or less",
  "ブロモンを 20しゅるい あつめた": "Collected 20 kinds of Bromon",
  "すべての ブロモンを あつめた": "Collected every Bromon",
  "ランクが てつ に なった": "Reached Iron rank",
  "ランクが きん に なった": "Reached Gold rank",
  "ランクが ダイヤ に なった": "Reached Diamond rank",
  "ランクが ムーンオーブ に なった": "Reached Moon Orb rank",
  しょうごう: "Titles",
  そうびちゅう: "Equipped",
  かくとくずみ: "Unlocked",
  みかくとく: "Locked",
  "しょうごうを クリックで そうび（バトルの みせあいで あいてにも 見える）":
    "Click a title to equip it (your opponent sees it in the team preview)",
  "しょうごう「{0}」を かくとく！": 'Title unlocked: "{0}"!',
  "しょうごう「{0}」を かくとく！（ホームの「しょうごう」で そうびできる）":
    'Title unlocked: "{0}"! (Equip it from Titles on the home screen)',
  "しょうごう：あなた「{0}」  あいて「{1}」": 'Titles: You "{0}"  Foe "{1}"',
  // マイパーティ
  "マイパーティ {0}": "My Party {0}",
  "マイパーティ{0}  てもち {1}/{2}": "My Party {0}  Party {1}/{2}",
  "マイパーティ {0} に きりかえた（{1}）": "Switched to My Party {0} ({1})",
  からっぽ: "empty",
  "マイパーティ きりかえ": "Switch My Party",
  "マイパーティ → ボックスへ": "My Party → Box",
  "クリックで ボックスを ひらく（マイパーティの きりかえは ボックスで Bキー）": "Click to open the Box (switch My Party in the Box with B)",
  "クリックで マイパーティを 1→2→3 と きりかえる（Bキーでも OK）":
    "Click to cycle My Party 1 → 2 → 3 (or press B)",
  "かくとくした しょうごうを そうびする（あいてにも 見える）":
    "Equip a title you have earned (your opponent can see it)",
  // 選出・チュートリアル
  "{0}たい すべて えらんでから けっていしてね（あと {1}たい）":
    "Pick all {0} Bromon before confirming ({1} more)",
  "{0}/{1}  あと {2}たい えらんでね": "{0}/{1}  Pick {2} more",
  "{0}/{1}  これで けってい！": "{0}/{1}  Confirm!",
  "F あと {0}たい えらぶと けってい できる（{1}/{2}）": "F Pick {0} more to confirm ({1}/{2})",
  "この チュートリアルの バトルだけは あいてを 1たい たおせば クリア！":
    "In this tutorial battle only, defeating 1 foe clears it!",
  // もちもの装備画面
  "うえで ブロモンを えらび、もちものを クリック！（もっている ものを もう一度 クリックで はずす）":
    "Pick a Bromon above, then click an item! (Click the held item again to remove it)",
  "   もっている {0}": "   Owned {0}",
  "   のこり {0}": "   Free {0}",
  "   ▶ {0}": "   ▶ {0}",
  "  ▶{0} 他{1}": "  ▶{0} +{1}",
  "  ▶{0}": "  ▶{0}",
};
