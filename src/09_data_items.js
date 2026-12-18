// 09_data_items.js — 持ち物(アイテム)データ ne
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

const ne = {
  apple: {
    name: "さくらんぼ",
    icon: "Cherry", isz: 0.5,
    price: 100,
    g: 0,
    a: "まいターン さいだいHPの 1/16 かいふくする。",
  },
  melon: {
    name: "りんご",
    icon: "Apple", isz: 0.5,
    price: 60,
    g: 0,
    a: "HPが はんぶん いかに なると 1かいだけ さいだいHPの 1/4 かいふくする。",
  },
  rotten: {
    name: "くさったにく",
    icon: "Rotten Flesh", isz: 0.5,
    price: 60,
    g: 0,
    a: "ゴースト・あくタイプは まいターン 1/16 かいふく。それ いがいは まいターン 1/8の ダメージ。",
  },
  vest: {
    name: "てつのむねあて",
    icon: "Iron Chestplate", isz: 0.5,
    price: 120,
    g: 0,
    a: "とくぼうが 1.5ばい。そのかわり へんかわざが だせない。",
  },
  sash: {
    name: "かたいダイヤ",
    icon: "Diamond", isz: 0.5,
    price: 120,
    g: 0,
    a: "HPが まんたんの とき、いちげきで たおされずに HP1で のこる（1かいだけ）。",
  },
  helmet: {
    name: "ごつごつメット",
    icon: "Iron Helmet", isz: 0.5,
    price: 80,
    g: 0,
    a: "ふれる わざを うけると、あいてに さいだいHPの 1/6の ダメージ。",
  },
  goldbar: {
    name: "牛乳",
    icon: "Milk Potion", isz: 0.5,
    price: 60,
    g: 0,
    a: "じょうたいいじょうに なると 1かいだけ すぐに なおす。",
  },
  whiteherb: {
    name: "しろいブロック",
    icon: "White Concrete", isz: 0.7,
    price: 50,
    g: 0,
    a: "あいてに のうりょくを さげられると 1かいだけ もとに もどす。",
  },
  boots: {
    name: "あつぞこブーツ",
    icon: "Spiked Boots", isz: 0.5,
    price: 60,
    g: 0,
    a: "ステルスロックと まきびしの ダメージを うけない。",
  },
  sand: {
    name: "すなけむり",
    icon: "Sand", isz: 0.7,
    price: 80,
    g: 0,
    a: "あいての わざの めいちゅうりつが 0.9ばいに なる。",
  },
  band: {
    name: "ナイトのけん",
    icon: "Knight Sword", isz: 0.5,
    price: 150,
    g: 1,
    choice: "atk",
    a: "こうげきが 1.5ばい。そのかわり さいしょに だした わざしか だせなくなる（こうたいで もとに もどる）。",
  },
  specs: {
    name: "ムーンストーン",
    icon: "Moonstone", isz: 0.5,
    price: 150,
    g: 1,
    choice: "spa",
    a: "とくこうが 1.5ばい。そのかわり さいしょに だした わざしか だせなくなる（こうたいで もとに もどる）。",
  },
  scarf: {
    name: "かぜきりのや",
    icon: "Arrow of Speed", isz: 0.5,
    price: 150,
    g: 1,
    choice: "spe",
    a: "すばやさが 1.5ばい。そのかわり さいしょに だした わざしか だせなくなる（こうたいで もとに もどる）。",
  },
  lifeorb: {
    name: "きんのけん",
    icon: "Gold Sword", isz: 0.5,
    price: 150,
    g: 1,
    a: "わざの いりょくが 1.3ばい。こうげきする たびに さいだいHPの 1/10を うしなう。",
  },
  expert: {
    name: "たつじんのけん",
    icon: "Diamond Sword", isz: 0.5,
    price: 100,
    g: 1,
    a: "こうかばつぐんの わざの いりょくが 1.2ばい。",
  },
  muscle: {
    name: "カエデのまるた",
    icon: "Maple Log", isz: 0.7,
    price: 60,
    g: 1,
    a: "ぶつりわざの いりょくが 1.1ばい。",
  },
  wise: {
    name: "ひのたま",
    icon: "Fireball", isz: 0.5,
    price: 60,
    g: 1,
    a: "とくしゅわざの いりょくが 1.1ばい。",
  },
  quick: {
    name: "せんせいのつるぎ",
    icon: "Iron Sword", isz: 0.5,
    price: 80,
    g: 1,
    a: "20%で、おなじ ゆうせんどの なかで いちばん さきに うごける。",
  },
  axe: {
    name: "いしのおの",
    icon: "Stone Axe", isz: 0.5,
    price: 80,
    g: 1,
    a: "こうげきわざに 10%で あいてを ひるませる こうかが つく。",
  },
  coin: {
    name: "こがねのコイン",
    icon: "Gold Coin", isz: 0.5,
    price: 80,
    g: 1,
    a: "あたえた ダメージの 1/8 かいふくする。",
  },
  mango: {
    name: "じゅくしたココナッツ",
    icon: "Coconut", isz: 0.5,
    price: 50,
    g: 1,
    a: "HPが 1/4 いかに なると 1かいだけ すばやさが あがる。",
  },
  policy: {
    name: "こおりのたま",
    icon: "Iceball", isz: 0.5,
    price: 100,
    g: 1,
    a: "こうかばつぐんの わざを うけると 1かいだけ こうげきと とくこうが ぐーんと あがる。",
  },
  t_normal: { name: "こむぎ", icon: "Wheat", isz: 0.5, price: 60, g: 2, boostType: "normal" },
  t_fire: { name: "たいまつ", icon: "Torch", isz: 0.5, price: 60, g: 2, boostType: "fire" },
  t_ice: { name: "ゆきだま", icon: "Snowball", isz: 0.5, price: 60, g: 2, boostType: "ice" },
  t_grass: { name: "カエデのは", icon: "Maple Leaves", isz: 0.7, price: 60, g: 2, boostType: "grass" },
  t_rock: { name: "こいし", icon: "Pebble", isz: 0.5, price: 60, g: 2, boostType: "rock" },
  t_steel: {
    name: "てつのぼう",
    icon: "Iron Bar", isz: 0.5,
    price: 60,
    g: 2,
    boostType: "steel",
  },
  t_dark: { name: "こくようせき", icon: "Obsidian", isz: 0.7, price: 60, g: 2, boostType: "dark" },
  t_ghost: { name: "ほね", icon: "Bone", isz: 0.5, price: 60, g: 2, boostType: "ghost" },
  moonstone: {
    name: "ムーンストーンオーブ",
    icon: "Moonstone Orb", isz: 0.5,
    price: 100,
    g: 3,
    a: "じぶんで おこした まんげつが 5ターン つづく。",
  },
  wxstone: {
    name: "てんきのいし",
    icon: "Mega Compressed Messy Stone", isz: 0.7,
    price: 100,
    g: 3,
    a: "じぶんで おこした かいせい・ゆき・すなあらしが 8ターン つづく。",
  },
  clay: {
    name: "ガラスのかけら",
    icon: "Glass", isz: 0.7,
    price: 80,
    g: 3,
    a: "じぶんの リフレクター・ひかりのかべ・オーロラベールが 8ターン つづく。",
  },
  toxorb: {
    name: "どくのくすり",
    icon: "Poison Potion", isz: 0.5,
    price: 50,
    g: 3,
    orb: "psn",
    a: "ターンの おわりに じぶんが どくに なる。",
  },
  flameorb: {
    name: "マグマ",
    icon: "Magma", isz: 0.7,
    price: 50,
    g: 3,
    orb: "brn",
    a: "ターンの おわりに じぶんが やけどに なる。",
  },
};
// 覚醒アイテム(オーブ3・コア4・メガストーン12)。g:4 = ショップの「かくせい」タブ。対応する種族に もたせたときだけ はたらく
EVL.n = Object.keys(ne).length;
for (const k in EVO) {
  const v = EVO[k];
  ne[v.it] = { name: v.iname, icon: v.icon, isz: 0.6, price: v.pr, g: 4, evo: k,
    a: `${j[k].name}に もたせると ${["ばに でたとき ゲンシカイキする", "バトルちゅう 1かい コアかいほう できる", "バトルちゅう 1かい メガシンカ できる"]["pcm".indexOf(v.t)]}。` };
}
for (const e in ne) {
  const t = ne[e];
  t.price = Math.max(20, Math.round(t.price / 20) * 10); // かいやすく: ねだんは はんぶん
  t.boostType && (t.a = `${Y[t.boostType].name}タイプの わざの いりょくが 1.2ばい。`);
}
const y0 = ["かいふく・まもり", "こうげき", "タイプ", "てんき・その他", "かくせい"];
function he(e) {
  return e && e.item && ne[e.item] && !e.itemGone ? e.item : null;
}
function oo(e) {
  e.itemGone = !0;
}
function Mo(e) {
  return ne[e] ? ne[e].name : "";
}
// 持ち物が発動したときの演出: 粒子 + アイテム実体を一瞬ポップアップ(必ず Pt で消去。寿命も短く設定)
function xo(e, t) {
  const k = t && t.item,
    ic = k && ne[k] ? ne[k].icon : null;
  let id = null;
  xn(e, {
    ue: 14,
    start: () => {},
    ve: (o) => {
      const n = I(t),
        top = g(n, [0, (t.sp ? t.sp.I : 1) + 0.9 + o * 0.04, 0]);
      if (o === 0) {
        b(n, [0.5, 0.6, 0.5], [255, 240, 160, 1], [255, 255, 255, 0], 18, 0.25, 0.6, 1.5);
        ic && (id = Qt(e, ic, top, 0.9 * ((ne[k] && ne[k].isz) || 1), 1800));
      } else id != null && De(id, top);
      o === 13 && id != null && (Pt(e, id), (id = null));
    },
  });
}
function St(e, t) {
  if (!t || t.hp <= 0 || e.Me) return;
  const n = he(t);
  (n === "melon" &&
    t.hp <= t.F / 2 &&
    (oo(t),
    (t.hp = Math.min(t.F, t.hp + Math.max(1, J(t.F / 4)))),
    xo(e, t),
    U(e, ia(t), t, t.ne),
    re(e, t),
    M(e, `${H(t)}は りんごを たべて かいふくした！`)),
    n === "mango" &&
      t.hp <= t.F / 4 &&
      t.ie.spe < 6 &&
      (oo(t), xo(e, t), M(e, `${H(t)}は じゅくしたココナッツを たべた！`), $e(e, t, { spe: 1 })));
}
