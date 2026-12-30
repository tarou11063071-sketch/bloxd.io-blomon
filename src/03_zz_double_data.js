// 03_zz_double_data.js — ダブルバトル用の データ(わざの ねらいかた tg・ダブル用の わざ・とくせい・おぼえる わざ)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・tg = わざの ねらい: "foes"(あいて 2たい) / "all"(じぶん いがい ぜんぶ。みかたにも あたる)。
//   ない わざは Y:"self" なら じぶん・場、それ いがいは 1たい(ダブルでは あいて か みかたを えらぶ)。
// ・db = 10_3_double.js の dbSelf / dbOne が しょりする わざ。al = みかたに つかう わざ。np = まもるで ふせげない。
// ・わざは F の うしろに 足すだけ(ランキング保存は F の 番号を つかうので、とちゅうに 入れない)。
for (const k of "rockslide blizzard heatwave eruption icywind snarl hypervoice powdersnow razorleaf diamondstorm diamonddust stoneshower netherblizzard arrowrain eeriemoan nightshriek requiem magmastorm iteruhado growl leer tailwhip cottonspore".split(" ")) F[k].tg = "foes";
for (const k of "explosion selfdestruct lavaplume petalblizzard".split(" ")) F[k].tg = "all";
F.howl.party = !0;
F.howl.a = "とおぼえで こうげきを 1だんかい あげる。ダブルバトルでは となりの みかたの こうげきも あがる。";
// [キー, 名前, タイプ, 種類(s/p/x=とくしゅ), いりょく, めいちゅう(0=かならず), PP, 優先度, ついか, 説明]
[
  ["followme", "このゆびとまれ", "normal", "s", 0, 0, 20, 2, { Y: "self", db: "follow" }, "このターン、あいての 1たいを ねらう わざを ぜんぶ じぶんに むける。ダブルバトル用。"],
  ["ragepowder", "いかりのこな", "grass", "s", 0, 0, 20, 2, { Y: "self", db: "follow", powder: 1 }, "イライラする こなで、あいての 1たいを ねらう わざを じぶんに むける（くさタイプには きかない）。ダブルバトル用。"],
  ["helpinghand", "てだすけ", "normal", "s", 0, 0, 20, 5, { Y: "self", db: "help" }, "このターン みかたの わざの いりょくを 1.5ばいに する。ダブルバトル用。"],
  ["wideguard", "ワイドガード", "rock", "s", 0, 0, 10, 3, { Y: "self", db: "wide" }, "このターン じぶんと みかたを、2たい いじょうに あたる わざから まもる。ダブルバトル用。"],
  ["quickguard", "ファストガード", "normal", "s", 0, 0, 15, 3, { Y: "self", db: "quick" }, "このターン じぶんと みかたを、せんせいわざから まもる。ダブルバトル用。"],
  ["healpulse", "いやしのはどう", "normal", "s", 0, 0, 10, 0, { db: "hpulse", al: 1 }, "あいて か みかたの HPを さいだいHPの はんぶん かいふくする。"],
  ["lifedew", "いのちのしずく", "ice", "s", 0, 0, 10, 0, { Y: "self", db: "dew" }, "じぶんと みかたの HPを さいだいHPの 1/4 かいふくする。"],
  ["coaching", "コーチング", "normal", "s", 0, 0, 10, 0, { Y: "self", db: "coach" }, "みかたの こうげきと ぼうぎょを 1だんかい あげる。ダブルバトル用。"],
  ["decorate", "デコレーション", "normal", "s", 0, 0, 15, 0, { Y: "self", db: "deco" }, "みかたを かざりつけて こうげきと とくこうを 2だんかい あげる。ダブルバトル用。"],
  ["afteryou", "おさきにどうぞ", "normal", "s", 0, 0, 15, 0, { Y: "self", db: "after" }, "みかたが すぐ つぎに うごけるように する。ダブルバトル用。"],
  ["quash", "さきおくり", "dark", "s", 0, 100, 15, 0, { db: "quash" }, "あいての こうどうを このターンの さいごに まわす。ダブルバトル用。"],
  ["instruct", "さいはい", "normal", "s", 0, 0, 15, 0, { Y: "self", db: "inst" }, "みかたに さいごに つかった わざを もういちど ださせる。ダブルバトル用。"],
  ["allyswitch", "サイドチェンジ", "ghost", "s", 0, 0, 15, 2, { Y: "self", db: "swap" }, "みかたと 場の いちを いれかえる。ねらわれた わざを いれかわった ほうが うける。ダブルバトル用。"],
  ["skillswap", "スキルスワップ", "ghost", "s", 0, 0, 10, 0, { db: "skill", al: 1 }, "あいて か みかたと とくせいを いれかえる。いかくなどは もういちど はつどうする。"],
  ["entrainment", "なかまづくり", "normal", "s", 0, 100, 15, 0, { db: "entr", al: 1 }, "あいて か みかたの とくせいを じぶんと おなじに する。"],
  ["perishsong", "ほろびのうた", "normal", "s", 0, 0, 5, 0, { Y: "self", db: "perish", sound: 1 }, "きいた ブロモンは 3ターンごに ぜんぶ たおれる。こうたいすると きえる。"],
  ["gravity", "じゅうりょく", "rock", "s", 0, 0, 5, 0, { Y: "self", db: "grav" }, "5ターンの あいだ じゅうりょくを つよくして、すべての わざの めいちゅうりつを 5/3ばいに する。"],
  ["safeguard", "しんぴのまもり", "normal", "s", 0, 0, 15, 0, { Y: "self", screen: "safe" }, "5ターンの あいだ みかたは じょうたいいじょうに ならない。"],
  ["kingsshield", "キングシールド", "steel", "s", 0, 0, 10, 4, { Y: "self", protect: "king" }, "あいての わざから みを まもる。ふれる わざを うけると あいての こうげきを 1だんかい さげる。れんぞくだと しっぱいしやすい。"],
  ["spikyshield", "ニードルガード", "grass", "s", 0, 0, 10, 4, { Y: "self", protect: "spiky" }, "あいての わざから みを まもる。ふれる わざの あいてに さいだいHPの 1/8の ダメージ。れんぞくだと しっぱいしやすい。"],
  ["banefulbunker", "トーチカ", "dark", "s", 0, 0, 10, 4, { Y: "self", protect: "bane" }, "あいての わざから みを まもる。ふれる わざの あいてを どくに する。れんぞくだと しっぱいしやすい。"],
  ["burningbulwark", "かえんのまもり", "fire", "s", 0, 0, 10, 4, { Y: "self", protect: "burn" }, "あいての わざから みを まもる。ふれる わざの あいてを やけどに する。れんぞくだと しっぱいしやすい。"],
  ["beatup", "ふくろだたき", "dark", "p", 25, 100, 10, 0, { beat: 1 }, "せんとうに でている チームの げんきな ブロモン ぜんいんで 1かいずつ こうげきする。なかまの こうげきが たかいほど つよい。"],
  ["brutalswing", "ぶんまわす", "dark", "p", 60, 100, 20, 0, { E: !0, tg: "all" }, "からだを ぶんまわして まわりを こうげきする。ダブルバトルでは みかたにも あたる。"],
  ["earthquake", "じしん", "rock", "p", 100, 100, 10, 0, { tg: "all" }, "じめんを ゆらして まわりを ぜんぶ こうげきする。ダブルバトルでは みかたにも あたる。"],
  ["makeitrain", "ゴールドラッシュ", "steel", "x", 120, 100, 5, 0, { tg: "foes", zt: { spa: -1 } }, "コインの あめを ふらせる。ダブルバトルでは あいて 2たいに あたる。つかうと とくこうが 1だんかい さがる。"],
].forEach((a) => {
  F[a[0]] = Object.assign({ name: a[1], type: a[2], g: a[3] === "s" ? "status" : a[3] === "p" ? "physical" : "special", acc: a[5] || null, pp: a[6], a: a[9] }, a[4] ? { $: a[4] } : null, a[7] ? { Pe: a[7] } : null, a[8]);
});
for (const k of ["coaching", "decorate"]) F[k].np = 1;
// とくせい(みかたを たすける)
Object.assign(_e, {
  friendguard: { name: "フレンドガード", color: "#f9a8d4", a: "ダブルバトルで みかたが うける ダメージを 0.75ばいに する。" },
  telepathy: { name: "テレパシー", color: "#a5b4fc", a: "ダブルバトルで みかたの こうげきわざの ダメージを うけない。" },
  powerspot: { name: "パワースポット", color: "#fdba74", a: "ダブルバトルで みかたの わざの いりょくを 1.3ばいに する。" },
  hospitality: { name: "おもてなし", color: "#fde68a", a: "ばに でたとき みかたの HPを 1/4 かいふくする。" },
  healer: { name: "いやしのこころ", color: "#86efac", a: "ターンの おわりに 50%で みかたの じょうたいいじょうを なおす。" },
});
for (const s of "pig:friendguard sheep:hospitality sheep:telepathy ironguardian:friendguard goldguardian:hospitality goldguardian:healer diamondguardian:powerspot irongolem:telepathy goldstag:healer".split(" ")) {
  const a = s.split(":");
  j[a[0]].se.push(a[1]);
}
// おぼえる わざ(ae の うしろに 足す)
for (const s of [
  "followme:pig sheep slime camel irongolem ironguardian goldguardian",
  "ragepowder:deer tikiterror cow",
  "helpinghand:pig cow sheep horse deer wolf bear stag spiritbear spiritstag ironguardian goldguardian diamondguardian moonguardian knight crone camel gorilla spiritwolf skeleton huntress slime irongolem wildcat",
  "wideguard:irongolem cavegolem ironguardian goldguardian diamondguardian gorilla knight spiritgolem stag",
  "quickguard:wolf stag knight reaver ironguardian spiritwolf wildcat",
  "healpulse:sheep spiritstag cow slime crone goldstag",
  "lifedew:sheep cow spiritstag slime deer",
  "coaching:gorilla bear ironguardian wolf spiritgorilla spiritbear knight",
  "decorate:crone sheep tikiterror",
  "afteryou:pig sheep crone slime wildcat",
  "quash:stalker zombie spiritwolf moonguardian wildcat",
  "instruct:crone gorilla spiritgorilla tikiterror",
  "allyswitch:warper crone spiritstag frostwraith stalker wildcat",
  "skillswap:warper crone spiritgolem slime spiritstag frostwraith",
  "entrainment:pig crone slime sheep tikiterror",
  "perishsong:frostwraith skeleton spiritwolf warper sheep crone",
  "gravity:warper spiritgolem cavegolem diamondguardian crone",
  "safeguard:sheep spiritstag goldstag ironguardian goldguardian",
  "kingsshield:ironguardian goldguardian diamondguardian moonguardian knight irongolem",
  "spikyshield:tikiterror deer cow goldstag",
  "banefulbunker:zombie frostzombie",
  "burningbulwark:magmagolem huntress",
  "beatup:wolf wildcat zombie spiritwolf huntress stalker",
  "brutalswing:zombie bear reaver moonguardian frostzombie",
  "earthquake:gorilla cavegolem camel spiritgorilla irongolem spiritgolem bear magmagolem",
  "makeitrain:goldguardian goldstag",
  "fakeout:gorilla stalker",
  "tailwind:frostwraith spiritstag",
  "trickroom:spiritgolem slime skeleton",
  "snarl:spiritwolf moonguardian",
  "heatwave:magmagolem huntress tikiterror",
  "lavaplume:magmagolem huntress",
  "rockslide:magmagolem cavegolem frostgolem stag",
  "cottonspore:sheep deer",
  "icywind:frostskeleton frostwraith warper",
  "swordsdance:gorilla",
]) {
  const a = s.split(":");
  for (const k of a[1].split(" ")) j[k].ae.indexOf(a[0]) < 0 && j[k].ae.push(a[0]);
}
