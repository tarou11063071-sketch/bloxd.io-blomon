// 14_data_trainers.js — NPCトレーナー/ランク戦のパーティデータ X
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function Pu() {
  for (const e in Lo) {
    const t = Lo[e],
      n = t.b && t.b.arena;
    if (!n) continue;
    const o = p(() => api.getPosition(e));
    if (!o) continue;
    const s = n.x + we.x0 - 0.4,
      a = n.x + we.x1 + 1.4,
      r = n.z + we.z0 - 0.4,
      i = n.z + we.z1 + 1.4,
      c = n.y + we.y0 - 0.5,
      f = n.y + we.y1 + 6;
    if (o[0] >= s && o[0] <= a && o[2] >= r && o[2] <= i && o[1] >= c && o[1] <= f) continue;
    const u = [
      Math.max(s + 0.6, Math.min(a - 0.6, o[0])),
      Math.max(c + 1.5, Math.min(f - 1, o[1])),
      Math.max(r + 0.6, Math.min(i - 0.6, o[2])),
    ];
    (p(() => api.setPosition(e, u[0], u[1], u[2])),
      p(() => api.setVelocity(e, 0, 0, 0)),
      (!t.warnAt || oe - t.warnAt > 60) &&
        ((t.warnAt = oe), ke(e, "かんせん中は かんきゃくせきから でられません", "#facc15")));
  }
}
function Gr(e, t) {
  let n = 0;
  for (const o of t) {
    const s = ln(e, o).dmg / o.F,
      a = ln(o, e).dmg / e.F;
    n += s - a + (da(e, o, 0, 0) ? 0.15 : 0);
  }
  return n;
}
const X = {
  pig: [
    ["すてみ アタッカー", "fast phys", "ようき", "reckless", "A32S32H2", k("0a0c0108")],
    ["つるぎのまい", "setup fast", "ようき", "sheerforce", "A32S32H2", k("030c0408")],
    ["ねこだまし サポート", "support lead", "わんぱく", "reckless", "H32B32D2", k("05060b09")],
  ],
  cow: [
    ["たいきゅう", "bulky support", "わんぱく", "thickhide", "H32B32D2", k("0l0n0q07")],
    [
      "つるぎのまい",
      "setup phys",
      "いじっぱり",
      "souryo\
ku",
      "H32A32D2",
      k("030p0a0q"),
    ],
    ["ノーてんき", "phys bulky", "いじっぱり", "cloudnine", "H32A32D2", k("0l0s0r00")],
  ],
  magmagolem: [
    ["ステロ まき", "lead bulky support", "ひかえめ", "flamebody", "H32C32D2", k("13111412")],
    [
      "ひでり アタッカー",
      "spec bulky sunset sun",
      "ひかえめ",
      "drought",
      "H32C32B2",
      k("111i1214"),
    ],
    [
      "サンパワー",
      "spec sunset sun",
      "ひかえめ",
      "solarpower",
      "H32C3\
2D2",
      k("1k11161l"),
    ],
  ],
  frostgolem: [
    [
      "ゆきふらし",
      "lead spec fast snowset snow",
      "おくびょう",
      "snowwarning",
      "C32S32H2",
      k("1r1q1213"),
    ],
    ["ゆきかき", "spec fast snowset snow", "ひかえめ", "slushrush", "C32S32H2", k("1s1r1l12")],
    ["ふくがん アタッカー", "spec fast", "おくびょう", "compoundeyes", "C32S32H2", k("1r1q1f1v")],
  ],
  knight: [
    [
      "つるぎのまい",
      "setup phys",
      "いじっぱり",
      "\
undyingknight",
      "A32S32H2",
      k("03211t22"),
    ],
    ["きょううん アタッカー", "fast phys", "ようき", "superluck", "A32S32H2", k("212e2422")],
    ["おにび かくらん", "support bulky", "わんぱく", "undyingknight", "H32B32D2", k("14252107")],
  ],
  wolf: [
    ["いかく サポート", "support lead", "ようき", "intimidate", "H32S32B2", k("252p2o23")],
    ["とおぼえ", "setup fast", "ようき", "packbond", "A32S32H2", k("2k2j0423")],
    ["むれがり", "fast phys", "いじっぱり", "nighthunter", "A32S32H2", k("2n2l0801")],
  ],
  sheep: [
    ["ねむらせ", "bulky support", "おだやか", "wool", "H32D32B2", k("320o0q2x")],
    ["もこもこ つみ", "setup bulky", "ずぶとい", "wool", "H32B32D2", k("2x2y2z0o")],
    ["とくしゅ アタッカー", "spec", "ひかえめ", "wool", "H32C32D2", k("2z300o31")],
  ],
  horse: [
    [
      "てきおうりょく",
      "fast ph\
ys",
      "ようき",
      "adaptability",
      "A32S32H2",
      k("3d0p0a3e"),
    ],
    ["ギャロップ", "fast setup", "ようき", "hardhoof", "A32S32H2", k("3e393b3a")],
    ["いななき サポート", "support", "ようき", "rattled", "H32S32B2", k("3c0p3d07")],
  ],
  deer: [
    ["リーフストーム", "spec fast", "おくびょう", "sapsipper", "C32S32H2", k("3k300o3j")],
    [
      "ようりょくそ",
      "spec fast sunset sun",
      "おくびょう",
      "chlorophyll",
      "C32S32H2",
      k("1k3k1l3j"),
    ],
    ["トリックフラワー", "phys fast", "ようき", "sunbathe", "A32S32H2", k("363m3l3e")],
  ],
  bear: [
    ["こんじょう", "phys", "いじっぱり", "guts", "H32A32D2", k("3t2j3u3v")],
    ["ドラミング", "setup bulky", "いじっぱり", "hibernate", "H32A32D2", k("3q2y3s2j")],
    ["はらぺこ", "phys", "ゆうかん", "hungry", "H32A32B2", k("3s3r230a")],
  ],
  wildcat: [
    ["いたずら かくらん", "support lead fast", "ようき", "prankster", "A32S32H2", k("25062p23")],
    ["テクニシャン", "fast phys", "ようき", "technician", "A32S32H2", k("2m05082l")],
    ["ひとりぼっち", "fast phys", "ようき", "lastone", "A32S32H2", k("2l2j233t")],
  ],
  gorilla: [
    ["マンゴーなげ", "phys", "いじっぱり", "ironfist", "H32A32D2", k("4a4g174b")],
    ["すなおこし", "phys sandset sand", "いじっぱり", "sandstream", "H32A32D2", k("244d4c3q")],
    ["すなのちから", "phys sandset sand", "いじっぱり", "sandforce", "H32A32D2", k("4h3r244c")],
  ],
  cavegolem: [
    ["ステロ まき", "lead wall support", "わんぱく", "sturdy", "H32B32D2", k("134k1707")],
    ["しおづけ たいきゅう", "setup wall", "わんぱく", "cloudnine", "H32B32D2", k("4j334n07")],
    [
      "もろはのずつき",
      "phys",
      "ゆうかん",
      "rockhead",
      "H32A32B2",
      k(
        "3r4l\
244c",
      ),
    ],
  ],
  frostwraith: [
    ["わるだくみ", "setup spec fast", "おくびょう", "spectralfrost", "C32S32H2", k("4t4r4s07")],
    ["ゆきふらし", "spec fast snowset snow", "ひかえめ", "snowwarning", "C32S32H2", k("4r1r4s14")],
    ["おにび かくらん", "support", "おくびょう", "chillskin", "H32S32D2", k("14254w4r")],
  ],
  reaver: [
    [
      "つるぎのまい",
      "setup phys",
      "いじっぱり",
      "reaper",
      "A32S32H2",
      k(
        "03531\
t4c",
      ),
    ],
    ["みきり たいきゅう", "bulky support", "わんぱく", "dodge", "H32B32D2", k("532p2507")],
    ["かたいツメ", "fast phys", "ようき", "toughclaws", "A32S32H2", k("534l2623")],
  ],
  spiritstag: [
    ["さいせい たいきゅう", "bulky support", "おだやか", "regenerator", "H32D32B2", k("584u0n3j")],
    ["とくしゅ アタッカー", "spec fast", "おくびょう", "soulresonance", "C32S32H2", k("58594s30")],
    ["こうごうせい", "spec sun", "ひかえめ", "naturalcure", "H32C32S2", k("581l593j")],
  ],
  spiritgolem: [
    ["ステロ まき", "lead wall", "わんぱく", "stamina", "H32B32D2", k("135c5907")],
    [
      "たましいの きょうめい",
      "phys bulky",
      "いじっぱり",
      "soulresonance",
      "H32A32D2",
      k("595c3r1v"),
    ],
    ["てっぺき", "wall setup", "わんぱく", "grudgebody", "H32B32D2", k("4j5c5d07")],
  ],
  goldstag: [
    ["とくしゅ エース", "spec bulky", "ひかえめ", "harmony", "H32C32D2", k("5j3k303j")],
    ["たいきゅう", "bulky support", "おだやか", "harmony", "H32D32B2", k("5j0n3j07")],
    ["すばやい エース", "fast spec", "おくびょう", "harmony", "C32S32H2", k("5j3k5l5k")],
  ],
};
((X.stag = [
  ["おおツノ アタッカー", "phys fast", "いじっぱり", "antler", "A32S32H2", k("0u0w3l1t")],
  [
    "つるぎのまい",
    "setup phys",
    "ようき",
    "ant\
ler",
    "A32S32H2",
    k("030u1t08"),
  ],
  ["てんねん たいきゅう", "bulky support", "わんぱく", "unaware", "H32B32D2", k("5n331t07")],
]),
  (X.zombie = [
    ["くさった からだ", "bulky phys", "ゆうかん", "rottenbody", "H32A32D2", k("3y4m232y")],
    ["ふじみ", "bulky", "わんぱく", "undead", "H32B32D2", k("3y5p5q07")],
    ["ちょうはつ", "support lead", "いじっぱり", "rottenbody", "H32A32D2", k("253y442j")],
  ]),
  (X.skeleton = [
    ["スナイパー", "spec", "ひかえめ", "sniper", "H32C32D2", k("454s544w")],
    ["スキルリンク", "spec", "ひかえめ", "skilllink", "H32C32D2", k("5w5x6007")],
    ["わるだくみ", "setup spec", "ひかえめ", "keeneye", "H32C32D2", k("4t4s5x07")],
  ]),
  (X.frostzombie = [
    ["こおりのからだ", "phys bulky", "いじっぱり", "icebody", "H32A32D2", k("643y6507")],
    ["こおりのとっしん", "phys", "いじっぱり", "oblivious", "H32A32D2", k("1z3w2365")],
    ["こごえるかぜ", "support spec", "ひかえめ", "oblivious", "H32C32D2", k("664v5p07")],
  ]),
  (X.huntress = [
    ["のろいの や", "fast spec support", "おくびょう", "tsukenerau", "C32S32H2", k("6a5x1d07")],
    ["わるだくみ", "setup spec fast", "おくびょう", "tsukenerau", "C32S32H2", k("4t6a5x6b")],
    [
      "りょうとう",
      "fast spec phys",
      "むじゃき",
      "tsukenerau",
      "C32\
S32A2",
      k("6a2l231d"),
    ],
  ]),
  (X.spiritbear = [
    ["せいれいの いかり", "phys bulky", "いじっぱり", "spiritfur", "H32A32D2", k("6h592j2y")],
    ["たましいの きょうめい", "phys", "いじっぱり", "soulresonance", "H32A32D2", k("596h093q")],
    ["こんじょう", "phys bulky", "いじっぱり", "guts", "H32A32D2", k("3t6h5907")],
  ]),
  (X.spiritwolf = [
    [
      "わるだくみ",
      "setup spec fast",
      "おくびょう",
      "soulreson\
ance",
      "C32S32H2",
      k("4t595x4s"),
    ],
    ["よるのかり", "spec fast", "おくびょう", "nighthunter", "C32S32H2", k("5x594w14")],
    ["いたずらごころ", "support fast lead", "おくびょう", "prankster", "H32S32C2", k("25140659")],
  ]),
  (X.spiritgorilla = [
    [
      "たましいの きょうめい",
      "phys fast",
      "いじっぱり",
      "soulresonance",
      "A32S32H2",
      k("59245d4f"),
    ],
    ["てつのこぶし", "setup phys", "いじっぱり", "ironfist", "A32S32H2", k("3q5d3v4d")],
    ["いしあたま", "phys", "いじっぱり", "rockhead", "A32S32H2", k("3r590a13")],
  ]),
  (X.irongolem = [
    ["てつの かべ", "wall bulky", "わんぱく", "ironbody", "H32B32D2", k("334j5h2y")],
    ["ステロ まき", "lead bulky", "いじっぱり", "ironbody", "H32A32D2", k("135h4d07")],
    ["ばかぢから", "phys bulky", "いじっぱり", "ironbody", "H32A32B2", k("5h4l243v")],
  ]),
  (X.ironguardian = [
    ["ガーディアン", "phys fast", "ようき", "ironguard", "A32S32H2", k("6n0a4d08")],
    ["つるぎのまい", "setup phys fast", "ようき", "ironguard", "A32S32H2", k("036n0908")],
    ["きしの たて", "bulky support", "わんぱく", "ironguard", "H32B32S2", k("2d6n5n2y")],
  ]),
  (X.goldguardian = [
    ["ゴールドブレイク", "phys bulky", "いじっぱり", "goldguard", "H32A32D2", k("6p6n4d07")],
    ["つるぎのまい", "setup phys", "いじっぱり", "goldguard", "H32A32D2", k("036p6n6i")],
    ["サポート", "support bulky", "わんぱく", "goldguard", "H32B32D2", k("5n6p332y")],
  ]),
  (X.diamondguardian = [
    ["ダイヤクラッシュ", "phys bulky", "ゆうかん", "diamondguard", "H32A32D2", k("6q6n2409")],
    ["ステロ まき", "lead wall", "わんぱく", "diamondguard", "H32B32D2", k("136q334j")],
    ["ジャイロ", "phys wall", "ゆうかん", "diamondguard", "H32A32B2", k("6r6q4j2y")],
  ]),
  (X.moonguardian = [
    ["つきの さばき", "phys bulky", "いじっぱり", "moonguard", "H32A32D2", k("6s6n0923")],
    ["つるぎのまい", "setup phys", "いじっぱり", "moonguard", "H32A32D2", k("036s6n07")],
    ["たいきゅう", "bulky support", "わんぱく", "moonguard", "H32B32D2", k("6s2d332y")],
  ]),
  (X.frostskeleton = [
    [
      "スナイパー",
      "spec fast",
      "おくびょう",
      "sni\
per",
      "C32S32H2",
      k("6t455x4v"),
    ],
    ["ゆきかき", "spec fast snow", "おくびょう", "slushrush", "C32S32H2", k("1r6t5x07")],
    ["わるだくみ", "setup spec", "ひかえめ", "keeneye", "H32C32S2", k("4t6t5x07")],
  ]),
  (X.warper = [
    ["ゆきふらし", "spec bulky snowset snow", "ひかえめ", "snowwarning", "H32C32D2", k("6v1r4s07")],
    [
      "アイスボディ",
      "bulky support snow",
      "おだやか",
      "snowbody",
      "H32D32C2",
      k(
        "6v1\
46u07",
      ),
    ],
    ["わるだくみ", "setup spec", "ひかえめ", "clearbody", "H32C32D2", k("4t6v4s5l")],
  ]),
  (X.stalker = [
    ["つけねらう", "phys fast", "ようき", "stalker", "A32S32H2", k("2l262301")],
    ["つるぎのまい", "setup phys fast", "ようき", "stalker", "A32S32H2", k("036f5f23")],
    ["ちょうはつ", "support fast lead", "ようき", "stalker", "A32S32H2", k("256x2622")],
  ]),
  (X.crone = [
    [
      "まじょ",
      "spec bulky",
      "ひかえ\
め",
      "sheerforce",
      "H32C32D2",
      k("6y2z4s0o"),
    ],
    ["いたずらごころ", "support lead", "おだやか", "prankster", "H32D32C2", k("2514066y")],
    ["わるだくみ", "setup spec", "ひかえめ", "prankster", "H32C32D2", k("4t6y2z07")],
  ]),
  (X.tikiterror = [
    ["ひでり", "spec fast sunset sun", "おくびょう", "drought", "C32S32H2", k("721d1l74")],
    [
      "ようりょくそ",
      "spec fast sun",
      "おくびょう",
      "chlorophyll",
      "C3\
2S32H2",
      k("721l0o1k"),
    ],
    ["ちからづく", "spec", "ひかえめ", "sheerforce", "H32C32S2", k("301d4s0n")],
  ]),
  (X.slime = [
    ["とける", "wall setup", "ずぶとい", "unaware", "H32B32D2", k("77332y2z")],
    ["さいせいりょく", "bulky support", "おだやか", "regenerator", "H32D32B2", k("2z06674v")],
    ["ノーてんき", "bulky spec", "ひかえめ", "cloudnine", "H32C32D2", k("2z4v4s2y")],
  ]),
  (X.camel = [
    ["すなおこし", "phys fast sandset sand", "ようき", "sandstream", "A32S32H2", k("4d0a134f")],
    ["すなかき", "phys fast sand", "ようき", "sandrush", "A32S32H2", k("240a4d1v")],
    ["テクニシャン", "phys fast", "ようき", "technician", "A32S32H2", k("4i4f087a")],
  ]));
function Cu(e) {
  const t = { H: "hp", A: "atk", B: "def", C: "spa", D: "spd", S: "spe" },
    n = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
  return (String(e).replace(/([HABCDS])(\d+)/g, (o, s, a) => ((n[t[s]] = Number(a)), "")), n);
}
function Au(e, t) {
  return { sp: Cu(t[4]), nature: t[2], ability: t[3], moves: t[5].slice() };
}
function _o(e, t) {
  return (" " + e[1] + " ").indexOf(" " + t + " ") >= 0;
}
function Hu(e, t) {
  const n = i0(e, 1, Au(e, t));
  return ((n.setName = t[0]), (n.setTags = t[1]), n);
}
const cc = [
  {
    name: "ステロ てんかい",
    xt: ["fast", "phys", "spec", "setup"],
    dt: "lead",
    lead: "lead",
    a: "ステルスロックを まいてから、すばやい アタッカーで たたみかける",
  },
  {
    name: "つみ てんかい",
    xt: ["setup", "fast"],
    dt: "support",
    lead: "support",
    a: "サポートで 場を ととのえ、つみわざで のうりょくを あげて いっきに ぬく",
  },
  {
    name: "たいきゅう サイクル",
    xt: ["bulky", "wall", "support"],
    dt: "bulky",
    lead: "support",
    a: "かたい ブロモンで うけながら、おにびや やどりぎで じわじわ けずる",
  },
  {
    name: "そっこう",
    xt: ["fast", "phys", "spec"],
    dt: "fast",
    lead: "fast",
    a: "すばやい アタッカーで さきに なぐって たおしきる",
  },
  {
    name: "はれ パーティ",
    ce: "sun",
    xt: ["sun", "sun", "spec", "fast"],
    dt: "sunset",
    lead: "sunset",
    a: "かいせいに して、ほのおわざや ようりょくそで いっきに せめる",
  },
  {
    name: "ゆき パーティ",
    ce: "snow",
    xt: ["snow", "snow", "spec", "fast"],
    dt: "snowset",
    lead: "sn\
owset",
    a: "ゆきを ふらせて、かならず あたる ふぶきと ゆきかきで せめる",
  },
  {
    name: "すなあらし パーティ",
    ce: "sand",
    xt: ["sand", "sand", "phys", "bulky"],
    dt: "sandset",
    lead: "sandset",
    a: "すなあらしで じわじわ けずりながら、いわわざで おしきる",
  },
];
(X.cavegolem.push([
  "だいばくはつ",
  "lead bulky support",
  "わんぱく",
  "sturdy",
  "H32B32D2",
  k(
    "134p4i\
1n",
  ),
]),
  X.skeleton.push(["きあいだめ", "spec fast", "おくびょう", "sniper", "C32S32H2", k("6362455w")]),
  X.wildcat.push([
    "いかりのまえば",
    "support fast",
    "ようき",
    "prankster",
    "A32S32H2",
    k("48254249"),
  ]),
  X.tikiterror.push([
    "キノコのほうし",
    "support fast sun",
    "おくびょう",
    "chlorophyll",
    "C32S32H2",
    k("760y721d"),
  ]),
  X.cow.push([
    "せいちょう",
    "setup bulky",
    "ひかえめ",
    "soury\
oku",
    "H32C32D2",
    k("0y0o0j0n"),
  ]),
  X.crone.push(["さいみんじゅつ", "support", "おだやか", "prankster", "H32D32B2", k("7071506y")]),
  X.wolf.push(["ほえる", "support bulky", "わんぱく", "intimidate", "H32B32D2", k("2u2j2t2v")]),
  X.gorilla.push([
    "ビルドアップ",
    "setup phys",
    "いじっぱり",
    "ironfist",
    "H32A32D2",
    k("2f4a172v"),
  ]),
  X.zombie.push(["のろい", "setup bulky", "わんぱく", "undead", "H32B32D2", k("5t3y415u")]),
  X.slime.push(
    ["じこさいせい あくび", "bulky support", "ずぶとい", "regenerator", "H32B32D2", k("5a0g335b")],
    ["はらだいこ", "setup phys", "いじっぱり", "unaware", "H32A32D2", k("0h335a07")],
  ),
  X.crone.push([
    "トリックルーム",
    "support lead",
    "ひかえめ",
    "sheerforce",
    "H32C32D2",
    k("4o6y505b"),
  ]),
  X.spiritgolem.push([
    "からをやぶる",
    "setup phys",
    "いじっぱり",
    "soulresonance",
    "H32A32D2",
    k("5i595c5a"),
  ]),
  X.irongolem.push([
    "かべ はり",
    "support lead bulky",
    "わんぱく",
    "ironbody",
    "H32B32D2",
    k("2g4p5h2u"),
  ]),
  X.ironguardian.push([
    "かべ はり",
    "support lead",
    "ようき",
    "ironguard",
    "H32S32B2",
    k("2g5b6n6o"),
  ]),
  X.frostwraith.push([
    "オーロラベール",
    "support lead snow",
    "おくびょう",
    "snowwarning",
    "C32S32H2",
    k("514r5250"),
  ]),
  X.spiritwolf.push([
    "おいか\
ぜ サポート",
    "support lead",
    "おくびょう",
    "prankster",
    "C32S32H2",
    k("3h6k5x61"),
  ]),
  X.deer.push([
    "ちょうのまい",
    "setup fast",
    "おくびょう",
    "chlorophyll",
    "C32S32H2",
    k("3n0o3o3i"),
  ]),
  X.bear.push(["はらだいこ", "setup phys", "いじっぱり", "guts", "H32A32D2", k("0h2j090g")]),
  X.huntress.push([
    "ほのおのまい",
    "setup fast",
    "ようき",
    "tsukenerau",
    "A32S32H2",
    k("6g3f6f2t"),
  ]),
  X.cavegolem.push([
    "まきびし",
    "lead bulky support",
    "わんぱく",
    "sturdy",
    "H32B32D2",
    k("4p134i4o"),
  ]),
  X.skeleton.push(["みちづれ", "spec fast", "おくびょう", "sniper", "C32S32H2", k("524s6150")]),
  X.sheep.push(["コットンガード", "bulky support", "ずぶとい", "wool", "H32B32D2", k("0x0g370o")]),
  X.tikiterror.push([
    "ちからをすいとる",
    "bulky support sun",
    "ずぶとい",
    "chlorophyll",
    "H32B32D2",
    k("3o751d1k"),
  ]));
function lc(e, t) {
  return !t || !t.ce
    ? !1
    : pr.indexOf(e[3]) >= 0 || (hr[e[3]] && hr[e[3]] !== t.ce)
      ? !0
      : e[5].some((n) => F[n].ce && F[n].ce !== t.ce);
}
function $u(e, t) {
  let n = null,
    o = -99;
  for (const s of X[e]) {
    let a = 0;
    lc(s, t) && (a -= 10);
    for (const r of t.xt) _o(s, r) && (a += 1);
    (_o(s, t.dt) && (a += 0.5), (a += Math.random() * 0.3), a > o && ((o = a), (n = s)));
  }
  return n;
}
