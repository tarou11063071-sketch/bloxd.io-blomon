// 03_z_awaken_data.js — 3大覚醒システム(ゲンシカイキ p / コア解放 c / メガシンカ m)のデータ
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// EVO[種族キー] = フォーム。専用アイテム(ne に g:4 で追加 → ショップの「かくせい」タブ)を
// 対応する種族に持たせたときだけ覚醒できる。ロジック・演出は 10_1_awaken.js。
// 追加前の件数(ランキングのパーティ保存の版数 tr を変えないため。18_ui_screens)
const EVL = { f: Object.keys(F).length, a: Object.keys(_e).length, n: 0 };
const EVO = {};
// [種族, 種類, アイテムキー, アイテム名, アイコン, 価格, フォーム名, タイプ, 種族値HABCDS, 特性, 拡大率, 色, 装飾ブロック, 装飾]
// 装飾: h角 w翼 s背中トゲ a肩アーマー c胸コア k背コア r王冠 o浮遊シールド b浮遊オーブ m頭上の紋章 e黒い太陽 g背中の鉄輪 l亀裂 x結晶トゲ f氷晶の翼
[
  ["magmagolem", "p", "o_red", "紅蓮のオーブ", "Fireball", 1500, "ゲンシ・マグマゴーレム", "fire rock", "105 125 140 170 110 40", "daifunka", 1.3, "255 110 20", "Red Concrete", "salk"],
  ["frostgolem", "p", "o_ice", "氷結のオーブ", "Iceball", 1500, "ゲンシ・フロストゴーレム", "ice rock", "75 80 95 185 105 150", "gokkan", 1.25, "150 230 255", "Light Blue Concrete", "frx"],
  ["irongolem", "p", "o_steel", "鋼鉄のオーブ", "Iron Bar", 1500, "ゲンシ・アイアンゴーレム", "steel", "110 165 185 60 105 25", "koutetsu", 1.3, "225 230 245", "Block of Iron", "acg"],
  ["ironguardian", "c", "c_iron", "アイアンコア", "Block of Iron", 1000, "コア・アイアンガーディアン", "steel normal", "80 150 145 75 110 80", "ironarmor", 1.2, "220 225 255", "Block of Iron", "ckoa"],
  ["goldguardian", "c", "c_gold", "ゴールドコア", "Block of Gold", 1000, "コア・ゴールドガーディアン", "steel normal", "100 155 140 105 125 45", "goldcoat", 1.2, "255 205 40", "Block of Gold", "ckor"],
  ["diamondguardian", "c", "c_dia", "ダイヤコア", "Block of Diamond", 1200, "コア・ダイヤモンドガーディアン", "steel normal", "115 165 170 90 145 15", "kongou", 1.2, "90 240 255", "Block of Diamond", "ckox"],
  ["moonguardian", "c", "c_moon", "ムーンストーンコア", "Block of Moonstone", 1500, "コア・ムーンストーンガーディアン", "steel normal", "130 180 150 120 135 55", "mooncore", 1.2, "170 90 255", "Block of Moonstone", "ckoe"],
  ["cavegolem", "m", "m_cave", "ケイブゴーレムナイト", "Andesite", 800, "メガケイブゴーレム", "rock steel", "110 140 200 40 90 25", "golemkiller", 1.2, "210 170 110", "Andesite", "asm"],
  ["knight", "m", "m_knight", "ドラウグルナイトナイト", "Black Concrete", 1000, "メガドラウグルナイト", "steel ghost", "100 175 105 110 95 115", "moldbreaker", 1.15, "150 80 255", "Black Concrete", "hwm"],
  ["frostwraith", "m", "m_wraith", "フロストレイスナイト", "Ice", 1000, "メガフロストレイス", "ice ghost", "94 70 105 175 115 141", "icemagic", 1.15, "140 220 255", "Light Blue Concrete", "wrm"],
  ["bear", "m", "m_bear", "クマナイト", "Red Concrete", 800, "メガクマ", "normal dark", "110 175 115 40 95 80", "toughclaws", 1.2, "255 90 60", "Brown Concrete", "asm"],
  ["gorilla", "m", "m_gorilla", "ゴリラナイト", "Gray Concrete", 800, "メガゴリラ", "rock", "100 170 125 50 95 70", "sheerforce", 1.2, "255 150 60", "Gray Concrete", "acm"],
  ["wolf", "m", "m_wolf", "オオカミナイト", "Light Gray Concrete", 800, "メガオオカミ", "dark", "60 155 75 45 80 145", "strongjaw", 1.2, "120 160 255", "Black Concrete", "hsm"],
  ["horse", "m", "m_horse", "ウマナイト", "White Concrete", 800, "メガウマ", "normal grass", "75 145 90 50 80 155", "galefoot", 1.15, "120 255 140", "White Concrete", "hwm"],
  ["spiritstag", "m", "m_stag", "スピリットスタッグナイト", "Glass", 800, "メガスピリットスタッグ", "grass ghost", "85 65 95 160 100 115", "soulward", 1.15, "120 255 200", "Green Concrete", "hbm"],
  ["spiritgolem", "m", "m_sgolem", "スピリットゴーレムナイト", "Purple Concrete", 800, "メガスピリットゴーレム", "ghost rock", "95 155 170 50 125 25", "cursebody2", 1.2, "190 110 255", "Purple Concrete", "sbm"],
  ["crone", "m", "m_crone", "クローンナイト", "Obsidian", 800, "メガクローン", "normal dark", "85 55 95 155 130 80", "prankster", 1.2, "230 90 200", "Black Concrete", "rbm"],
  ["tikiterror", "m", "m_tiki", "ティキテラーナイト", "Green Concrete", 800, "メガティキテラー", "grass", "75 70 95 155 95 120", "fearspell", 1.2, "255 200 60", "Green Concrete", "hcm"],
  ["slime", "m", "m_slime", "スライムナイト", "Lime Concrete", 800, "メガスライム", "normal", "120 50 125 125 135 25", "regenerator", 1.25, "130 255 120", "Lime Concrete", "brm"],
].forEach((a) => {
  const b = a[8].split(" ").map(Number);
  EVO[a[0]] = {
    k: a[0], t: a[1], it: a[2], iname: a[3], icon: a[4], pr: a[5], name: a[6], G: a[7].split(" "),
    base: { hp: b[0], atk: b[1], def: b[2], spa: b[3], spd: b[4], spe: b[5] },
    ab: a[9], sc: a[10], col: a[11].split(" ").map(Number), blk: a[12], dc: a[13],
  };
});
// 専用技(ev = 使える覚醒の種類。覚醒していないと だせない)。もとの種族の おぼえる わざ(ae)に足す
Object.assign(F, {
  magmastorm: { name: "マグマストーム", type: "fire", g: "special", $: 120, acc: 90, pp: 5, ev: "p", igUp: !0, anim: "eruption", j: [{ N: 20, status: "brn" }],
    a: "【ゲンシ せんよう】ようがんの あらしで つつみこむ。あいての ぼうぎょ・とくぼうの あがった ぶんを むしする。20%で やけど。" },
  iteruhado: { name: "いてつくはどう", type: "ice", g: "special", $: 120, acc: 90, pp: 5, ev: "p", snowSure: !0, anim: "blizzard", j: [{ N: 20, Z: { spe: -1 } }],
    a: "【ゲンシ せんよう】こおりの はどうを はなつ。ふぶきの ときは かならず あたる。20%で あいての すばやさを さげる。" },
  tettsui: { name: "てっついくだき", type: "steel", g: "physical", $: 120, acc: 95, pp: 5, ev: "p", E: !0, hiAD: !0, anim: "ironhead",
    a: "【ゲンシ せんよう】はがねの てっついを ふりおろす。こうげきと ぼうぎょの たかい ほうで ダメージを けいさんする。" },
  coreimpact: { name: "コアインパクト", type: "steel", g: "physical", $: 130, acc: 90, pp: 5, ev: "c", E: !0, anim: "ironhead", j: [{ N: 100, self: { atk: -1, def: -1 } }],
    a: "【コア せんよう】ときはなった コアの ちからで たいあたり。つかうと じぶんの こうげきと ぼうぎょが さがる。" },
});
[["magmagolem", "magmastorm"], ["frostgolem", "iteruhado"], ["irongolem", "tettsui"], ["ironguardian", "coreimpact"], ["goldguardian", "coreimpact"], ["diamondguardian", "coreimpact"], ["moonguardian", "coreimpact"]].forEach(
  (a) => j[a[0]].ae.indexOf(a[1]) < 0 && j[a[0]].ae.push(a[1]),
);
// 新しい とくせい
Object.assign(_e, {
  daifunka: { name: "だいふんか", color: "#f97316", a: "【ゲンシ】ばに いる あいだ ちょうてんこう「かざんふんか」に する（ほのお1.5ばい・いわ1.2ばい・こおりわざ むこう）。" },
  gokkan: { name: "きょっかんのあらし", color: "#7dd3fc", a: "【ゲンシ】ばに いる あいだ ちょうてんこう「ふぶき」に する（こおり1.5ばい・いわ1.2ばい・ふぶき ひっちゅう・ほのお はんげん）。" },
  koutetsu: { name: "こうてつのちから", color: "#cbd5e1", a: "【ゲンシ】ばに いる あいだ てんき・あいての へんかわざ・のうりょくダウン・わざの ついかこうかを うけない。" },
  ironarmor: { name: "アイアンアーマー", color: "#e2e8f0", a: "【コア】HPが まんたんの とき うける ダメージが はんぶんに なる。" },
  goldcoat: { name: "ゴールドコート", color: "#facc15", a: "【コア】あいての へんかわざを はねかえす。" },
  kongou: { name: "こんごうのからだ", color: "#67e8f9", a: "【コア】きゅうしょに あたらず、こうかばつぐんの ダメージが 0.75ばいに なる。" },
  mooncore: { name: "ムーンコア", color: "#a855f7", a: "【コア】2ターン ちょうてんこう「げっしょく」に する。げっしょくの あいだ こうげき1.7ばい・まいターン HPを 1/8 かいふく。" },
  golemkiller: { name: "ゴーレムキラー", color: "#d6b26e", a: "【メガ】あいてが ゴーレムの とき こうげき1.5ばい・うける ダメージ0.75ばい。" },
  moldbreaker: { name: "かたやぶり", color: "#a78bfa", a: "【メガ】あいての とくせいを むしして こうげきする。" },
  icemagic: { name: "こおりのまじゅつ", color: "#8EE3E8", a: "【メガ】こおり・ゴーストわざの いりょくが 1.2ばいに なる。" },
  strongjaw: { name: "がんじょうあご", color: "#93c5fd", a: "【メガ】かみつく わざと あくわざの いりょくが 1.3ばいに なる。" },
  galefoot: { name: "はやてのあし", color: "#86efac", a: "【メガ】せんせいわざの いりょく1.3ばい。あいてより はやいと ぶつりわざ1.2ばい。" },
  soulward: { name: "れいこんのかご", color: "#5eead4", a: "【メガ】じょうたいいじょうに ならず、とくしゅわざの いりょくが 1.2ばいに なる。" },
  cursebody2: { name: "のろいのからだ改", color: "#c084fc", a: "【メガ】うける ぶつりダメージ0.75ばい。ふれた あいての こうげきを さげる。" },
  fearspell: { name: "きょうふのじゅもん", color: "#fbbf24", a: "【メガ】ばに でたとき あいての とくぼうを さげる。" },
});
