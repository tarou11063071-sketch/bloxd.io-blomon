// 16_i18n.js — 日本語→英語の翻訳辞書 ja ほか
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

const Mc = 1400;
function Fa(e, t, n) {
  try {
    return (api.setPlayerDbValue(e, t, n), !0);
  } catch (o) {
    return (p(() => api.log("Bromon save error (" + t + "): " + o)), !1);
  }
}
function ze(e) {
  const t = Ft[e];
  if (!t) return;
  p(() => achCheck(e));
  const n = Xu(t),
    o = n.o,
    s = [];
  n.o = {};
  let a = n.o,
    r = Mc - pn(JSON.stringify(n)) - 8;
  for (const c of Object.keys(o)) {
    const f = pn(JSON.stringify(c) + ":" + JSON.stringify(o[c])) + 1;
    (f > r && (a === n.o || Object.keys(a).length > 0) && ((a = {}), s.push(a), (r = Mc - 2)),
      (a[c] = o[c]),
      (r -= f));
  }
  s.length && (n.n = s.length);
  let i = !0;
  s.forEach((c, f) => {
    i = Fa(e, "bromon_profile_" + (f + 1), JSON.stringify(c)) && i;
  });
  for (let c = s.length + 1; c <= (t._parts || 0); c++) Fa(e, "bromon_profile_" + c, "");
  ((i = Fa(e, "bromon_profile", JSON.stringify(n)) && i),
    (t._parts = s.length),
    !i &&
      !t._saveWarned &&
      ((t._saveWarned = !0),
      ke(
        e,
        "データの ほぞんに しっぱいしました。ふぐあい ほうこくで しらせてください。",
        "#f87171",
      )));
}
const ja = {
  カジュアル: "Casual",
  プライベート: "Private",
  ランク:
    "\
Ranked",
  ノーマル: "Normal",
  ほのお: "Fire",
  こおり: "Ice",
  くさ: "Grass",
  いわ: "Rock",
  はがね: "Steel",
  あく: "Dark",
  ゴースト: "Ghost",
  とっしん: "Take Down",
  "はげしい いきおいで ぶつかる。あたえた ダメージの 1/4を じぶんも うける。":
    "A reckless charge. The user takes 1/4 of the damage dealt.",
  こおりのキバ: "Ice Fang",
  "こおりの キバで かみつく。10%で こおらせ、10%で ひ\
るませる。": "Bites with icy fangs. 10% freeze, 10% flinch.",
  ねこだまし: "Fake Out",
  "せんせいで あいてを かならず ひるませる。でてきた ターンにしか きまらない。":
    "Strikes first and always makes the foe flinch. Only works on the first turn out.",
  つるぎのまい: "Swords Dance",
  "たたかいの まいで きあいを たかめる。じぶんの こうげきが ぐーんと あがる。":
    "\
A frenetic dance. Sharply raises the user's Attack.",
  どろんこダイブ: "Mud Dive",
  "どろに とびこんで いきおいよく ぶつかる。30%で あいての めいちゅうりつを さげる。":
    "Dives into mud and slams the foe. 30% to lower the foe's accuracy.",
  アンコール: "Encore",
  "あいてに アンコールを する。3ターンの あいだ、さいごに つかった わざしか だせなくなる。":
    "\
For 3 turns the foe can only use the move it used last.",
  ウッドホーン: "Horn Leech",
  "つのを つきさして ようぶんを すいとる。あたえた ダメージの はんぶん かいふく。":
    "Drains the foe with its horns. Heals half the damage dealt.",
  つのつきあげ: "Horn Uppercut",
  "つので したから すくいあげる。あいての ぼうぎょが あがっていると いりょく2ばい。":
    "\
Scoops the foe up with its horns. Double power if the foe's Defense is raised.",
  やどりぎのタネ: "Leech Seed",
  "タネを うえつけ、まいターン あいての HPを 1/8 すいとって かいふくする。":
    "Plants a seed that drains 1/8 of the foe's max HP every turn.",
  まもる: "Protect",
  "そのターン あいての こうげきを うけない。れんぞくで つかうと しっぱいしやすい。":
    "\
Blocks attacks this turn. Likely to fail if used in a row.",
  フレアドライブ: "Flare Blitz",
  "ほのおを まとって とっしんする。あたえた ダメージの 1/3を じぶんも うける。10%で やけど。":
    "A fiery charge. The user takes 1/3 of the damage dealt. 10% burn.",
  ふんえん: "Lava Plume",
  "あしもとから マグマを ふきあげて こうげきする。30%で やけど。":
    "\
Erupts magma from below. 30% burn.",
  ほのおのキバ: "Fire Fang",
  "ほのおの キバで かみつく。10%で やけど、10%で ひるませる。":
    "Bites with flaming fangs. 10% burn, 10% flinch.",
  おにび: "Will-O-Wisp",
  "あやしい あおい ほのおを とばして あいてを やけどに する。":
    "A sinister blue flame that burns the foe.",
  いわなだれ: "Rock Slide",
  "おおきな いわを はげしく\
 ぶつける。30%で ひるませる。": "Hurls large boulders. 30% flinch.",
  ストーンエッジ: "Stone Edge",
  "とがった いわを じめんから つきあげる。きゅうしょに あたりやすい。":
    "Stabs with sharpened stones. High critical-hit ratio.",
  ステルスロック: "Stealth Rock",
  "あいての まわりに とがった いわを うかべる。こうたいで でてきた あいてに ダメージ。":
    "\
Floats pointed rocks around the foe. Damages foes that switch in.",
  つららおとし: "Icicle Crash",
  "おおきな つららを あいての うえから おとす。30%で ひるませる。":
    "Drops large icicles on the foe. 30% flinch.",
  ふぶき: "Blizzard",
  "はげしい ふぶきを ふきつける。10%で こおらせる。ゆきの ときは かならず あたる。":
    "A howling blizzard. 10\
% freeze. Never misses in snow.",
  こおりのつぶて: "Ice Shard",
  "こおりの かたまりを すばやく とばす。かならず せんせいで こうげきできる。":
    "Flings chunks of ice. Always strikes first.",
  アイアンヘッド: "Iron Head",
  "はがねの ように かたい あたまで ぶつかる。30%で ひるませる。":
    "Slams with a steel-hard head. 30% flinch.",
  シャドークロー:
    "\
Shadow Claw",
  "かげの ツメで きりさく。きゅうしょに あたりやすい。":
    "Slashes with a claw of shadow. High critical-hit ratio.",
  かげうち: "Shadow Sneak",
  "かげに もぐって あいての あしもとから おそう。かならず せんせいで こうげきできる。":
    "Strikes from the shadows. Always strikes first.",
  かみくだく: "Crunch",
  "するどい キバで かみくだく。20%で あいての\
 ぼうぎょを さげる。": "Crunches with sharp fangs. 20% to lower the foe's Defense.",
  ふいうち: "Sucker Punch",
  "あいてが こうげきわざを だそうと しているとき、せんせいで こうげきする。":
    "Strikes first if the foe is about to attack.",
  とおぼえ: "Howl",
  "とおぼえを して きもちを たかめる。じぶんの こうげきが あがる。":
    "Howls to\
 rouse itself. Raises the user's Attack.",
  はかいこうせん: "Hyper Beam",
  "つよい こうせんで こうげきする。つぎの ターンは はんどうで うごけない。":
    "A powerful beam. The user must recharge next turn.",
  ハイパーボイス: "Hyper Voice",
  "おおきな こえの しんどうで こうげきする。": "Attacks with a loud, shattering voice.",
  でんこうせっか:
    "\
Quick Attack",
  "めにも とまらぬ はやさで ぶつかる。かならず せんせいで こうげきできる。":
    "A blindingly fast tackle. Always strikes first.",
  のしかかり: "Body Slam",
  "からだ ぜんたいで のしかかる。30%で まひさせる。": "Slams with its whole body. 30% paralysis.",
  ねむる: "Rest",
  "2ターン ねむって HPと じょうたいいじょうを ぜんぶ かいふくする。":
    "\
Sleeps for 2 turns, fully restoring HP and curing status.",
  うしろげり: "Back Kick",
  "【オリジナル】うしろあしで けりかえす。あいてより あとに うごくと いりょくが 2ばい。":
    "[Original] Kicks back with its hind legs. Double power if the user moves after the foe.",
  いななき: "Neigh",
  "【オリジナル】たかく いなないて おどかす。あいての こうげきと とくこうを さげる。":
    "\
[Original] A loud neigh that scares the foe. Lowers its Attack and Sp. Atk.",
  スタンピード: "Stampede",
  "【オリジナル】むれで いっせいに とっしんする。あたえた ダメージの 1/4を じぶんも うける。":
    "[Original] The herd charges at once. The user takes 1/4 of the damage dealt.",
  ドラミング: "Drumming",
  "【オリジナル】むねを たたいて きあいを いれる。こうげきと ぼうぎょが あがる。":
    "\
[Original] Beats its chest. Raises Attack and Defense.",
  もこもこウール: "Fluffy Wool",
  "【オリジナル】けを ふくらませて みを まもる。ぼうぎょと とくぼうが あがる。":
    "[Original] Puffs up its fleece. Raises Defense and Sp. Def.",
  リーフブレード: "Leaf Blade",
  "はっぱの つるぎで きりつける。きゅうしょに あたりやすい。":
    "Slashes wi\
th a leafy blade. High critical-hit ratio.",
  ギガドレイン: "Giga Drain",
  "あいての ようぶんを すいとる。あたえた ダメージの はんぶんを かいふくする。":
    "Drains nutrients. Heals half the damage dealt.",
  エナジーボール: "Energy Ball",
  "しぜんの ちからを あつめた たまを うつ。10%で あいての とくぼうを さげる。":
    "Fires a ball of \
nature's power. 10% to lower the foe's Sp. Def.",
  リーフストーム: "Leaf Storm",
  "とがった はっぱの あらしを おこす。つかうと じぶんの とくこうが がくっと さがる。":
    "A storm of sharp leaves. Harshly lowers the user's Sp. Atk.",
  ウッドハンマー: "Wood Hammer",
  "おおきな まるたを たたきつける。あたえた ダメージの 1/3を じぶんも うける。":
    "\
Slams a huge log down. The user takes 1/3 of the damage dealt.",
  こうごうせい: "Synthesis",
  "ひかりを あびて さいだいHPの はんぶんを かいふくする。かいせいなら 2/3、ほかの てんきなら 1/4。":
    "Restores half of max HP. 2/3 in sun, 1/4 in other weather.",
  スイカばくだん: "Melon Bomb",
  "【オリジナル】おおきな スイカを なげて ばくはつさせる。20%で あいての すばやさを さげる。":
    "\
[Original] Throws a big exploding melon. 20% to lower the foe's Speed.",
  かえんほうしゃ: "Flamethrower",
  "【せんよう】からだの ほのおで ひのたまを つくり、つぎつぎ なげつける。10%で やけど。":
    "[Signature] Forms fireballs from its body and hurls them. 10% burn.",
  ニトロチャージ: "Flame Charge",
  "ほのおを まとって ぶつかる。じぶんの すばやさが あがる。":
    "\
A fiery tackle. Raises the user's Speed.",
  れいとうビーム: "Ice Beam",
  "こおりの ビームを うつ。10%で こおらせる。": "Fires an icy beam. 10% freeze.",
  つららばり: "Icicle Spear",
  "とがった つららを 2〜5かい つづけて うつ。": "Fires sharp icicles 2-5 times in a row.",
  こおりのいぶき: "Frost Breath",
  "つめたい いきを ふきかける。かならず きゅうしょに あたる。":
    "\
Blows freezing breath. Always a critical hit.",
  ロックブラスト: "Rock Blast",
  "かたい いわを 2〜5かい つづけて うつ。": "Hurls hard rocks 2-5 times in a row.",
  もろはのずつき: "Head Smash",
  "いのちがけで ずつきする。あたえた ダメージの はんぶんを じぶんも うける。":
    "A life-risking headbutt. The user takes half the damage dealt.",
  がんせきふうじ:
    "\
Rock Tomb",
  "いわで とじこめて うごきを ふうじる。あいての すばやさを さげる。":
    "Traps the foe with rocks. Lowers its Speed.",
  ラスターカノン: "Flash Cannon",
  "からだの ひかりを あつめて はなつ。10%で あいての とくぼうを さげる。":
    "Fires gathered light. 10% to lower the foe's Sp. Def.",
  てっぺき: "Iron Defense",
  "てつの ように からだを かたくする。ぼう\
ぎょが ぐーんと あがる。": "Hardens its body like iron. Sharply raises Defense.",
  バレットパンチ: "Bullet Punch",
  "だんがんの ような パンチ。かならず せんせいで こうげきできる。":
    "A bullet-fast punch. Always strikes first.",
  こがねのつの: "Golden Horn",
  "【オリジナル】おうごんに かがやく つので つく。20%で じぶんの こうげきが あがる。":
    "\
[Original] Stabs with a shining golden horn. 20% to raise the user's Attack.",
  あくのはどう: "Dark Pulse",
  "わるい こころの オーラを はなつ。20%で ひるませる。": "Releases a horrible aura. 20% flinch.",
  つじぎり: "Night Slash",
  "すきを ついて きりさく。きゅうしょに あたりやすい。":
    "Slashes at an opening. High critical-hit ratio.",
  わるだくみ:
    "Na\
sty Plot",
  "わるい ことを かんがえる。じぶんの とくこうが ぐーんと あがる。":
    "Thinks bad thoughts. Sharply raises the user's Sp. Atk.",
  ちょうはつ: "Taunt",
  "あいてを おこらせて、3ターン こうげきわざしか だせなくする。":
    "Enrages the foe. It can only use attacking moves for 3 turns.",
  ダブルクロー: "Double Claw",
  "【オリジナル】するどい ツメで 2かい つづけて\
 ひっかく。": "[Original] Scratches twice with sharp claws.",
  シャドーボール: "Shadow Ball",
  "くろい かげの かたまりを なげつける。20%で あいての とくぼうを さげる。":
    "Hurls a shadowy blob. 20% to lower the foe's Sp. Def.",
  たたりめ: "Hex",
  "じわじわと たたる。あいてが じょうたいいじょうなら いりょく 2ばい。":
    "A lingering curse\
. Double power if the foe has a status condition.",
  れいきのうず: "Spirit Vortex",
  "【オリジナル】つめたい れいきの うずに まきこむ。30%で あいての すばやさを さげる。":
    "[Original] Traps the foe in a chilling vortex. 30% to lower its Speed.",
  にほんばれ: "Sunny Day",
  "5ターンの あいだ てんきを かいせいに する。ほのおわざの いりょくが 1.3ばいに なる。":
    "\
Makes it sunny for 5 turns. Fire moves get 1.3x power.",
  ゆきげしき: "Snowscape",
  "5ターンの あいだ ゆきを ふらせる。こおりわざの いりょくが 1.3ばいに なる。":
    "Makes it snow for 5 turns. Ice moves get 1.3x power.",
  すなあらし: "Sandstorm",
  "5ターンの あいだ すなあらしを おこす。いわわざの いりょくが 1.2ばいに なり、いわ・ゴーストタイプ いがいは まいターン さいだいHPの 1/16の ダメージ。":
    "\
A sandstorm for 5 turns. Rock moves get 1.2x power; all but Rock and Ghost types lose 1/16 of max HP each turn.",
  ウェザーボール: "Weather Ball",
  "てんきが かわっていると いりょくが 100に なり、タイプも かわる（かいせい→ほのお、ゆき→こおり、すなあらし→いわ、まんげつ→あく）。":
    "Power becomes 100 and its type changes with the weat\
her (sun: Fire, snow: Ice, sandstorm: Rock, full moon: Dark).",
  がんせきアックス: "Stone Axe",
  "いわの おので たたきつける。あたると あいての じんちに とがった いわ（ステルスロック）が ちらばる。":
    "Strikes with a stone axe. Scatters pointed rocks (Stealth Rock) on the foe's side.",
  メテオビーム: "Meteor Beam",
  "うちゅうの ちからを あつめて はなつ こうせん。50%で じぶん\
の とくこうが あがる。": "A beam of cosmic power. 50% to raise the user's Sp. Atk.",
  しおづけ: "Salt Cure",
  "しおの けっしょうで つつむ。あいては ばに いるあいだ、まいターン さいだいHPの 1/8（はがねタイプは 1/4）の ダメージを うける。":
    "Encases the foe in salt. It loses 1/8 of max HP each turn (1/4 for Steel types).",
  おおいわころがし:
    "\
Boulder Roll",
  "【オリジナル】おおきな いわを ころがして ぶつける。20%で ひるませる。":
    "[Original] Rolls a huge boulder into the foe. 20% flinch.",
  すいしょうのやり: "Crystal Spear",
  "【オリジナル】あいての あしもとから すいしょうの やりを つきだす。きゅうしょに あたりやすい。":
    "[Original] Thrusts crystal spears from un\
der the foe. High critical-hit ratio.",
  いわのよろい: "Rock Armor",
  "【オリジナル】まわりの いわを からだに まとう。ぼうぎょと とくぼうが あがる。":
    "[Original] Covers itself in rocks. Raises Defense and Sp. Def.",
  いわのツノ: "Rock Horn",
  "【オリジナル】いわのように かたく した ツノで つきあげる。":
    "[Original] Gores with a rock-ha\
rd horn.",
  マグネットボム: "Magnet Bomb",
  "あいてに すいつく ばくだんを なげる。かならず あたる。":
    "Throws a bomb that sticks to the foe. Never misses.",
  アンカーショット: "Anchor Shot",
  "いかりを なげつけて くさりで しばる。30%で あいての すばやさを さげる。":
    "Binds the foe with an anchor chain. 30% to lower its Speed.",
  ボディパージ:
    "\
Autotomize",
  "からだの むだな ぶぶんを すてて かるくする。すばやさが ぐーんと あがる。":
    "Sheds excess weight. Sharply raises Speed.",
  クロスソード: "Cross Swords",
  "【オリジナル】2ほんの けんで じゅうじに きりさく。きゅうしょに あたりやすい。":
    "[Original] Slashes in a cross with two swords. High critical-hit ratio.",
  やのあめ:
    "\
Arrow Rain",
  "【オリジナル】そらへ たくさんの やを はなち、2〜5ほん ふらせる。":
    "[Original] Fires a volley of arrows into the sky; 2-5 rain down.",
  はがねのキバ: "Steel Fang",
  "【オリジナル】はがねのように かたい キバで かみつく。10%で ひるませる。":
    "[Original] Bites with steel-hard fangs. 10% flinch.",
  アイススピナー:
    "Ice Spinne\
r",
  "こおりを まとい、コマのように まわりながら ぶつかる。":
    "Spins like a top covered in ice and crashes into the foe.",
  くろいきり: "Haze",
  "くろい きりで ばを つつみ、おたがいの のうりょくの へんかを すべて もとに もどす。":
    "A black haze that resets all stat changes on both sides.",
  しもばしら: "Frost Pillar",
  "【オリジナル】じめんから こおりの はし\
らを つぎつぎ つきあげる。10%で こおらせる。":
    "[Original] Ice pillars burst from the ground. 10% freeze.",
  ダイヤモンドダスト: "Diamond Dust",
  "【オリジナル】きらめく こおりの つぶで つつみこむ。かならず あたる。":
    "[Original] Envelops the foe in glittering ice. Never misses.",
  こおりのとっしん: "Frost Charge",
  "【オリジナル】こおりの よろいを まとって おもい\
きり ぶつかる。あたえた ダメージの 1/3を うける。":
    "[Original] Charges in icy armor. The user takes 1/3 of the damage dealt.",
  ふんか: "Eruption",
  "マグマを ふきあげて ふらせる。じぶんの のこりHPが すくないほど いりょくが さがる（さいだい150）。":
    "Rains down magma. Power drops as the user's HP drops (max 150).",
  はじけるほのお:
    "\
Flame Burst",
  "ほのおの たまを ぶつけて ぱっと はじけさせる。": "Hits with a bursting fireball.",
  ほのおのツノ: "Flame Horn",
  "【オリジナル】もえあがる ツノで つく。10%で やけど。":
    "[Original] Stabs with a blazing horn. 10% burn.",
  やきつくすツメ: "Searing Claw",
  "【オリジナル】まっかに ねっした ツメで ひっかく。きゅうしょに あたりやすい。":
    "\
[Original] Scratches with red-hot claws. High critical-hit ratio.",
  たいまつぎり: "Torch Swing",
  "【オリジナル】もえる たいまつを ふりまわして なぐる。20%で やけど。":
    "[Original] Swings a burning torch. 20% burn.",
  ひゃっきやこう: "Infernal Parade",
  "おにびの ぎょうれつで おそう。あいてが じょうたいいじょうなら いりょく2ばい。30%で やけど。":
    "\
A parade of ghostly flames. Double power if the foe has a status condition. 30% burn.",
  かげぬい: "Spirit Shackle",
  "やで あいての かげを じめんに ぬいつける。30%で あいての すばやさを さげる。":
    "Pins the foe's shadow with an arrow. 30% to lower its Speed.",
  トロピカルキック: "Trop Kick",
  "なんごくの ちからを こめて けりつける。あいての こうげきを さげる。":
    "\
A tropical kick. Lowers the foe's Attack.",
  りんごさん: "Apple Acid",
  "すっぱい りんごの しるを あびせる。あいての とくぼうを さげる。":
    "Sour apple acid. Lowers the foe's Sp. Def.",
  トリックフラワー: "Trick Flower",
  "しかけの ある はなたばを なげつける。かならず あたり、かならず きゅうしょに あたる。":
    "Throws a rigged bouqu\
et. Never misses and always lands a critical hit.",
  ドゲザン: "Kowtow Cleave",
  "どげざして ゆだんさせ、すきを ついて きりつける。かならず あたる。":
    "Kowtows, then strikes when the foe drops its guard. Never misses.",
  マンゴーなげ: "Mango Throw",
  "【オリジナル】マンゴーを おもいきり なげつけて ふっとばす。30%で ひるませる。":
    "[Or\
iginal] Hurls a mango with all its might. 30% flinch.",
  ファイアボール: "Fireball",
  "【オリジナル】ひのたまを なげつける。10%で やけど。": "[Original] Throws a fireball. 10% burn.",
  ジャンプぎり: "Jump Slash",
  "【オリジナル】たかく とびあがって けんを ふりおろす。":
    "[Original] Leaps high and brings its sword down.",
  ぶっとばし: "Smash Away",
  "【オリジナル】ちからまかせに なぐって とおくまで ふっとばす。":
    "[Original] A brute-force blow that sends the foe flying.",
  みだれひっかき: "Fury Swipes",
  "ツメで 2〜5かい つづけて ひっかく。": "Scratches 2-5 times in a row.",
  じゃれつく: "Play Rough",
  "じゃれつきながら こうげき。30%で あいての こうげきを さげる。":
    "Plays \
rough with the foe. 30% to lower its Attack.",
  むれでおそう: "Pack Attack",
  "【オリジナル】なかまと いっしょに 2〜5かい おそいかかる。":
    "[Original] Attacks with its pack 2-5 times.",
  かじりつく: "Gnaw",
  "【オリジナル】かじりついて たいりょくを うばう。あたえた ダメージの はんぶん かいふく。":
    "[Original] Gnaws to steal strength\
. Heals half the damage dealt.",
  フロストアロー: "Frost Arrow",
  "【オリジナル】こおりの やを いる。あいての すばやさを さげる。":
    "[Original] Shoots an icy arrow. Lowers the foe's Speed.",
  せいれいのいやし: "Spirit Heal",
  "【オリジナル】せいれいの ひかりで さいだいHPの はんぶんを かいふくする。":
    "[Original] Spirit light restores\
 half of max HP.",
  アイスボール: "Iceball",
  "【せんよう】あたまの うえで そだてた おおきな こおりの たまを なげつける。10%で こおらせる。":
    "[Signature] Hurls a big ice ball grown over its head. 10% freeze.",
  かげぶんしん: "Double Team",
  "すばやく うごいて ぶんしんを つくる。かいひりつが あがる。":
    "Moves fast to create copies\
. Raises evasion.",
  つのなげ: "Horn Toss",
  "【オリジナル】つので すくいあげて なげとばす。30%で あいての ぼうぎょを さげる。":
    "[Original] Scoops and tosses with its horns. 30% to lower the foe's Defense.",
  よるのさけび: "Night Howl",
  "【オリジナル】よるの もりに ひびく さけび。30%で あいての こうげきを さげる。":
    "[Original] \
A cry echoing through the night forest. 30% to lower the foe's Attack.",
  メガトンパンチ: "Mega Punch",
  "ちからを こめた パンチ。": "A powerful punch.",
  ひのこ: "Ember",
  "ちいさな ほのおを とばす。10%で やけど。": "Shoots small flames. 10% burn.",
  ドラムアタック: "Drum Beating",
  "ドラムを たたいて きの ねっこを あやつる。あいての すばやさを さげる。":
    "\
Drums to control tree roots. Lowers the foe's Speed.",
  グラススライダー: "Grassy Glide",
  "くさの うえを すべって ぶつかる。かならず せんせいで だせる。":
    "Glides across grass. Always strikes first.",
  ヘビーボンバー: "Heavy Slam",
  "おもい からだで のしかかる。": "Slams down with a heavy body.",
  ホネブーメラン: "Bonemerang",
  "ほねを ブーメランの ように なげて 2かい\
 あてる。": "Throws a bone like a boomerang. Hits twice.",
  はたきおとす: "Knock Off",
  "あいての もちものを はたきおとすように うつ。": "Swats at the foe as if knocking away its item.",
  くさぶえ: "Grass Whistle",
  "ここちよい くさぶえで ねむらせる。": "A pleasant whistle that puts the foe to sleep.",
  しっぽをふる: "Tail Whip",
  "かわいく しっぽを ふって ゆだんさせる。あいての ぼ\
うぎょを さげる。": "Wags its tail cutely. Lowers the foe's Defense.",
  たいあたり: "Tackle",
  "からだごと ぶつかる。": "A full-body tackle.",
  メガドレイン: "Mega Drain",
  "ようぶんを すいとる。あたえた ダメージの はんぶん かいふく。":
    "Drains nutrients. Heals half the damage dealt.",
  ヒートスタンプ: "Heat Crash",
  "もえる からだで ふみつける。":
    "\
Stomps with a burning body.",
  フリーズドライ: "Freeze-Dry",
  "いっきに ひやして こおらせる。10%で こおらせる。": "Rapidly chills the foe. 10% freeze.",
  ストーンシャワー: "Stone Shower",
  "【オリジナル】ふしぎな ちからで いしの あめを ふらせる。":
    "[Original] Mysterious power rains stones on the foe.",
  きしのたて: "Knight's Shield",
  "【オリジナル】たてを \
かまえて みを まもる。ぼうぎょと とくぼうが あがる。":
    "[Original] Raises its shield. Raises Defense and Sp. Def.",
  どろぼう: "Thief",
  "すばやく ちかづいて うばいとる ように こうげきする。":
    "Darts in and attacks as if snatching something.",
  ほむらのや: "Flame Arrows",
  "【せんよう】のろいの ほのおを やどした やを 3ぼん いっぺんに いる。あいての こうげきを さげる（Weaknessの のろい）。":
    "\
[Signature] Fires 3 arrows of cursed fire at once. Lowers the foe's Attack (Weakness curse).",
  れいじゅうのいちげき: "Spirit Beast Strike",
  "【せんよう】せいれいの クマの おおきな まえあしで たたきつぶす。10%で ひるませる。":
    "[Signature] Crushes with a spirit bear's huge paw. 10% flinch.",
  ボーンアロー: "Bone Arrow",
  "【せんよう】ほねの やを 2〜5かい つづけて いる。":
    "\
[Signature] Fires bone arrows 2-5 times in a row.",
  くさったツメ: "Rotten Claw",
  "【オリジナル】くさった ツメで ひっかく。30%で どくに する。":
    "[Original] Scratches with rotten claws. 30% poison.",
  つのでつく: "Horn Attack",
  "とがった つので つく。": "Jabs with a pointed horn.",
  しもやけのて: "Frostbite Hand",
  "【オリジナル】こおった てで つかむ。あいての すばやさを さげる（Slowness）。":
    "\
[Original] Grabs with a frozen hand. Lowers the foe's Speed (Slowness).",
  ねらいうち: "Snipe",
  "【オリジナル】ねらいを さだめて うちぬく。きゅうしょに あたりやすい。":
    "[Original] Takes careful aim and fires. High critical-hit ratio.",
  おたけび: "Battle Cry",
  "いさましく ほえる。あいての こうげきと とくこうを さげる。":
    "A brave roar. Lo\
wers the foe's Attack and Sp. Atk.",
  とびかかる: "Lunge",
  "ぜんしんで とびかかる。あいての こうげきを さげる。":
    "Lunges with full force. Lowers the foe's Attack.",
  ぶきみなうめき: "Eerie Moan",
  "【オリジナル】ぶきみな こえで うめく。30%で あいての すばやさを さげる。":
    "[Original] An eerie moan. 30% to lower the foe's Speed.",
  アイスハンマー:
    "\
Ice Hammer",
  "おもい こおりの こぶしを ふりおろす。つかうと じぶんの すばやさが さがる。":
    "Swings down a heavy icy fist. Lowers the user's Speed.",
  こごえるかぜ: "Icy Wind",
  "こおりつく かぜを ふきつける。あいての すばやさを さげる。":
    "A freezing wind. Lowers the foe's Speed.",
  オーロラビーム: "Aurora Beam",
  "にじいろの ひかりを うつ。10%で あいて\
の こうげきを さげる。": "A rainbow beam. 10% to lower the foe's Attack.",
  こなゆき: "Powder Snow",
  "つめたい こなゆきを ふきかける。10%で こおらせる。": "Blows cold powder snow. 10% freeze.",
  ひょうへき: "Ice Wall",
  "【オリジナル】こおりの かべを まわりに つくる。ぼうぎょが ぐーんと あがる。":
    "[Original] Builds walls of ice aroun\
d itself. Sharply raises Defense.",
  トリプルアクセル: "Triple Axel",
  "こおりの うえで 3かい まわって けりつける。3かい あたる。":
    "Spins three times on ice and kicks. Hits 3 times.",
  ひょうがのツメ: "Glacier Claw",
  "【オリジナル】こおりの ツメで ひきさく。きゅうしょに あたりやすい。":
    "[Original] Rends with icy claws. High critical-hi\
t ratio.",
  かみつく: "Bite",
  "するどい キバで かみつく。30%で ひるませる。": "Bites with sharp fangs. 30% flinch.",
  DDラリアット: "Darkest Lariat",
  "うでを ひろげて まわりながら ぶつかる。あいての ぼうぎょの へんかを むしする。":
    "Spins with arms outstretched. Ignores the foe's Defense changes.",
  つけあがる: "Power Trip",
  "じまんげに こうげきする。じぶんの\
 のうりょくが あがっているほど いりょくが あがる（1だんかい +20）。":
    "Boasts while attacking. +20 power for each stat boost the user has.",
  うそなき: "Fake Tears",
  "なきまねを して ゆだんさせる。あいての とくぼうを がくっと さげる。":
    "Fakes crying. Harshly lowers the foe's Sp. Def.",
  しっぺがえし: "Payback",
  "あいてより あとに うごくと いりょく2ばい。":
    "\
Double power if the user moves after the foe.",
  ナイトバースト: "Night Daze",
  "くらやみの しょうげきはを はなつ。40%で あいての めいちゅうりつを さげる。":
    "A shockwave of darkness. 40% to lower the foe's accuracy.",
  くらやみのキバ: "Dark Fang",
  "【オリジナル】やみに まぎれて かみつく。20%で ひるませる。":
    "[Original] Bites from the \
darkness. 20% flinch.",
  アイアンテール: "Iron Tail",
  "かたい しっぽで たたきつける。30%で あいての ぼうぎょを さげる。":
    "Slams with a hard tail. 30% to lower the foe's Defense.",
  ミラーショット: "Mirror Shot",
  "みがいた からだで ひかりを はねかえす。30%で めいちゅうりつを さげる。":
    "Reflects light off its polished body. 30% to lowe\
r accuracy.",
  ギアチェンジ: "Shift Gear",
  "はぐるまを まわして ギアを いれかえる。こうげきが あがり、すばやさが ぐーんと あがる。":
    "Shifts its gears. Raises Attack and sharply raises Speed.",
  くさりがま: "Chain Sickle",
  "【オリジナル】くさりの ついた かまを なげて きりつける。きゅうしょに あたりやすい。":
    "[Original\
] Throws a chained sickle. High critical-hit ratio.",
  きんぞくおん: "Metal Sound",
  "きんぞくを こすりあわせた いやな おと。あいての とくぼうを がくっと さげる。":
    "A horrible metallic screech. Harshly lowers the foe's Sp. Def.",
  ダブルパンツァー: "Double Iron Bash",
  "はがねの こぶしで 2かい なぐる。30%で ひるませる。":
    "Hits twice with \
steel fists. 30% flinch.",
  はっぱカッター: "Razor Leaf",
  "はっぱを とばして きりつける。きゅうしょに あたりやすい。":
    "Launches sharp leaves. High critical-hit ratio.",
  マジカルリーフ: "Magical Leaf",
  "ふしぎな はっぱが おいかけて かならず あたる。": "Homing leaves that never miss.",
  パワーウィップ: "Power Whip",
  "ながい つるを ふりまわして はげしく うつ。":
    "\
Lashes violently with long vines.",
  ねむりごな: "Sleep Powder",
  "ねむくなる こなを ふりかけて ねむらせる。くさタイプには きかない。":
    "Scatters sleep-inducing powder. Doesn't affect Grass types.",
  わたほうし: "Cotton Spore",
  "わたの ような ほうしを ふりかける。あいての すばやさを がくっと さげる。くさタイプには きかない。":
    "\
Scatters cotton-like spores. Harshly lowers the foe's Speed. Doesn't affect Grass types.",
  はなふぶき: "Petal Blizzard",
  "はげしい はなびらの あらしを まきおこす。": "Stirs up a violent storm of petals.",
  げんしのちから: "Ancient Power",
  "むかしの ちからで いわを うちだす。10%で じぶんの のうりょくが ぜんぶ あがる。":
    "Fires rocks with ancie\
nt power. 10% to raise all of the user's stats.",
  うちおとす: "Smack Down",
  "こいしを なげつけて うちおとす。": "Throws a stone to knock the foe down.",
  いわおとし: "Rock Throw",
  "ちいさな いわを もちあげて なげつける。": "Picks up and throws a small rock.",
  ダイヤストーム: "Diamond Storm",
  "ほうせきの あらしで こうげきする。50%で じぶんの ぼうぎょが ぐーんと あがる。":
    "\
A storm of jewels. 50% to sharply raise the user's Defense.",
  らくせき: "Rockfall",
  "【オリジナル】うえから いわを いくつも おとす。30%で ひるませる。":
    "[Original] Drops several rocks from above. 30% flinch.",
  したでなめる: "Lick",
  "ながい したで なめる。30%で まひさせる。": "Licks with a long tongue. 30% paralysis.",
  あやしいかぜ: "Ominous Wind",
  "ぶきみな かぜを ふかせる。10%で じぶんの のうりょくが ぜんぶ あがる。":
    "A repulsive wind. 10% to raise all of the user's stats.",
  シャドーボーン: "Shadow Bone",
  "たましいの やどった ほねで なぐる。20%で あいての ぼうぎょを さげる。":
    "Strikes with a bone that holds a spirit. 20% to lower the foe's Defense.",
  れいこんのうた:
    "Soul\
 Requiem",
  "【オリジナル】しずかな レクイエムで たましいを ゆさぶる。":
    "[Original] A quiet requiem that shakes the soul.",
  ゆうれいのて: "Phantom Hand",
  "【オリジナル】じめんから のびる てで つかむ。30%で あいての すばやさを さげる。":
    "[Original] Hands reach from the ground. 30% to lower the foe's Speed.",
  かえんぐるま:
    "Flame Whe\
el",
  "ほのおを まとって ころがって ぶつかる。10%で やけど。こおっていても つかえる。":
    "Rolls in flames. 10% burn. Works even while frozen.",
  れんごく: "Inferno",
  "はげしい ほのおで つつみこむ。あたれば かならず やけど。":
    "Engulfs the foe in fire. Always burns on hit.",
  マジカルフレイム: "Mystical Fire",
  "ふしぎな ほのおを うつ。あいての とくこうを さげる。":
    "\
Mystical flames. Lowers the foe's Sp. Atk.",
  ようがんダイブ: "Lava Dive",
  "【オリジナル】ようがんを まとって とびこむ。あたえた ダメージの 1/4を じぶんも うける。":
    "[Original] Dives in wrapped in lava. The user takes 1/4 of the damage dealt.",
  メタルクロー: "Metal Claw",
  "はがねの ツメで きりさく。10%で じぶんの こうげきが あがる。":
    "\
Rakes with steel claws. 10% to raise the user's Attack.",
  ジャイロボール: "Gyro Ball",
  "こうそくで かいてんして ぶつかる。じぶんが あいてより おそいほど いりょくが あがる（さいだい150）。":
    "A high-speed spin. Stronger the slower the user is than the foe (max 150).",
  ボディプレス: "Body Press",
  "からだごと のしかかる。こうげきの かわりに じぶんの ぼうぎょで ダメージを けいさんする。":
    "\
Slams with its body. Uses the user's Defense instead of Attack.",
  てっていこうせん: "Steel Beam",
  "からだの はがねを ビームにして うつ。あたると じぶんも さいだいHPの はんぶんを うしなう。":
    "Fires its steel as a beam. The user loses half of its max HP.",
  がんせきほう: "Rock Wrecker",
  "おおきな いわを うちだす。つぎの ターンは うごけない。":
    "\
Launches a huge boulder. The user can't move next turn.",
  パワージェム: "Power Gem",
  "ほうせきの ように かがやく ひかりを はなつ。": "Fires a ray of gem-like light.",
  アクセルロック: "Accel Rock",
  "いわを まとって すばやく ぶつかる。かならず せんせいで だせる。":
    "A fast rock-clad tackle. Always strikes first.",
  いしづみ: "Stone Stack",
  "【オリジナ\
ル】まわりに いしを つみあげて みを まもる。ぼうぎょと とくぼうが あがる。":
    "[Original] Piles stones around itself. Raises Defense and Sp. Def.",
  ポルターガイスト: "Poltergeist",
  "まわりの どうぐを ふしぎな ちからで うかせて なげつける。":
    "Hurls nearby objects with a mysterious force.",
  ナイトヘッド: "Night Shade",
  "あやしい まぼろしを みせる\
。かならず 50の ダメージ。": "Shows a frightening mirage. Always deals 50 damage.",
  おどろかす: "Astonish",
  "いきなり あらわれて おどろかす。30%で ひるませる。":
    "Suddenly appears to startle the foe. 30% flinch.",
  ひとだま: "Will-o'-Flame",
  "【オリジナル】あおじろい ひのたまを とばす。10%で やけど。":
    "[Original] Shoots pale ghostly fireba\
lls. 10% burn.",
  だいもんじ: "Fire Blast",
  "「大」の 字の ほのおで やきつくす。10%で やけど。":
    "A blast of fire shaped like the 大 character. 10% burn.",
  ブレイズキック: "Blaze Kick",
  "ほのおを まとった けり。きゅうしょに あたりやすく、10%で やけど。":
    "A flaming kick. High critical-hit ratio, 10% burn.",
  ほのおのムチ: "Fire Lash",
  "もえる ムチ\
で うつ。あいての ぼうぎょを さげる。": "Lashes with a burning whip. Lowers the foe's Defense.",
  たきび: "Bonfire",
  "【オリジナル】たきびを たいて きあいを いれる。こうげきと とくこうが あがる。":
    "[Original] Lights a bonfire to pump itself up. Raises Attack and Sp. Atk.",
  ぼうれいのけん: "Phantom Blade",
  "【せんよう】ぼうれいの きしが のろわれた けんで きりさく。きゅうしょに\
 あたりやすい。":
    "[Signature] A phantom knight slashes with a cursed sword. High critical-hit ratio.",
  めいかいのふぶき: "Netherworld Blizzard",
  "【せんよう】あのよから ふく つめたい ふぶき。10%で こおらせる。":
    "[Signature] A freezing blizzard from the beyond. 10% freeze.",
  たましいがり: "Soul Reap",
  "【せんよう】おおきな かまで たましいを かりとる。あたえた ダメージの 1/4 かいふく。":
    "\
[Signature] Reaps souls with a great scythe. Heals 1/4 of the damage dealt.",
  いにしえのもり: "Ancient Forest",
  "【せんよう】むかしの もりの せいれいを よびだして おそわせる。":
    "[Signature] Summons ancient forest spirits to attack.",
  たたりいし: "Cursed Stones",
  "【せんよう】のろいの こもった いわを いくつも おとす。10%で ひるませる。":
    "\
[Signature] Drops several cursed rocks. 10% flinch.",
  こがねのほうじょう: "Golden Harvest",
  "【せんよう】こがねいろの みのりの ひかりを ときはなつ。":
    "[Signature] Unleashes the golden light of the harvest.",
  しんそく: "Extreme Speed",
  "めにも うつらない はやさで つっこむ。ゆうせんど+2。": "An unseeably fast charge. Priority +2.",
  からげんき:
    "\
Facade",
  "じょうたいいじょうの とき いりょく2ばい。やけどでも いりょくが さがらない。":
    "Double power with a status condition. Not weakened by burns.",
  すてみタックル: "Double-Edge",
  "いのちがけで ぶつかる。あたえた ダメージの 1/3を じぶんも うける。":
    "A life-risking tackle. The user takes 1/3 of the damage dealt.",
  ミルクのみ:
    "\
Milk Drink",
  "ミルクを のんで さいだいHPの はんぶんを かいふくする。":
    "Drinks milk to restore half of max HP.",
  なきごえ: "Growl",
  "かわいく ないて ゆだんさせる。あいての こうげきを さげる。":
    "A cute growl. Lowers the foe's Attack.",
  こうそくスピン: "Rapid Spin",
  "かいてんして ぶつかる。じぶんの まわりの ステルスロックを ふきとばし、すばやさが あがる。":
    "\
Spins into the foe. Clears Stealth Rock from its side and raises Speed.",
  どろはね: "Mud Splash",
  "【せんよう】どろを いきおいよく はねとばす。30%で あいての めいちゅうりつを さげる。":
    "[Signature] Splashes mud with force. 30% to lower the foe's accuracy.",
  ひつじかぞえ: "Counting Sheep",
  "【せんよう】ひつじが 1ぴき 2ひき... あいてを ねむらせる。":
    "\
[Signature] One sheep, two sheep... puts the foe to sleep.",
  ギャロップ: "Gallop",
  "【オリジナル】はしりまわって いきおいを つけて ける。じぶんの すばやさが あがる。":
    "[Original] Gallops around and kicks with momentum. Raises the user's Speed.",
  ベアハッグ: "Bear Hug",
  "【せんよう】ちからいっぱい だきしめる。あいての すばやさを さげる。":
    "\
[Signature] Squeezes with all its might. Lowers the foe's Speed.",
  タネばくだん: "Seed Bomb",
  "かたい からの タネを なげつけて ばくはつさせる。": "Throws hard-shelled seeds that explode.",
  タネマシンガン: "Bullet Seed",
  "タネを 2〜5かい つづけて うちだす。": "Fires seeds 2-5 times in a row.",
  しびれごな: "Stun Spore",
  "しびれる こなを ふりかけて まひさせる。くさタイプには きかない。":
    "\
Scatters paralyzing powder. Doesn't affect Grass types.",
  ねっぷう: "Heat Wave",
  "あつい いきを ふきつける。10%で やけど。": "Blows hot breath. 10% burn.",
  オーバーヒート: "Overheat",
  "ぜんりょくの ほのおで こうげき。つかうと じぶんの とくこうが がくっと さがる。":
    "Attacks at full power. Harshly lowers the user's Sp. Atk.",
  ほのおのパンチ:
    "\
Fire Punch",
  "ほのおを まとった パンチ。10%で やけど。": "A fiery punch. 10% burn.",
  ようがんほう: "Lava Cannon",
  "【オリジナル】からだの マグマを たまにして うちだす。30%で やけど。":
    "[Original] Fires balls of its own magma. 30% burn.",
  れいとうパンチ: "Ice Punch",
  "れいきを こめた パンチ。10%で こおらせる。":
    "An icy punch. 10%\
 freeze.",
  ゆきなだれ: "Avalanche",
  "ゆきの かたまりを おとす。かならず あとから だすが、あいてより あとに うごくと いりょく2ばい。":
    "Drops a mass of snow. Always moves last; double power if the user moves after the foe.",
  ひょうざんおとし: "Iceberg Drop",
  "【オリジナル】おおきな こおりの かたまりを おとす。つかうと じぶんの すばやさが さがる。":
    "\
[Original] Drops a huge chunk of ice. Lowers the user's Speed.",
  ロックカット: "Rock Polish",
  "からだを けずって みがく。すばやさが ぐーんと あがる。":
    "Polishes its body. Sharply raises Speed.",
  いわくだきパンチ: "Rock Smash Punch",
  "【オリジナル】いわを くだく いきおいで なぐる。20%で ひるませる。":
    "[Original] A rock-shattering punch. \
20% flinch.",
  コメットパンチ: "Meteor Mash",
  "りゅうせいの ように なぐる。20%で じぶんの こうげきが あがる。":
    "A meteor-like punch. 20% to raise the user's Attack.",
  スマートホーン: "Smart Strike",
  "とがった つので ねらって つく。かならず あたる。": "Stabs with a pointed horn. Never misses.",
  イカサマ: "Foul Play",
  "あいての こうげきの ちからを りようして こうげ\
きする。": "Turns the foe's own Attack against it.",
  バークアウト: "Snarl",
  "まくしたてて どなる。あいての とくこうを さげる。": "Yells and rants. Lowers the foe's Sp. Atk.",
  むれがり: "Pack Hunt",
  "【せんよう】なかまの ぶんまで かりを する。なかまが たおれていると いりょく2ばい。":
    "[Signature] Hunts for its fallen packmates. Doubl\
e power if an ally has fainted.",
  シャドーパンチ: "Shadow Punch",
  "かげから こぶしを くりだす。かならず あたる。": "A punch from the shadows. Never misses.",
  たましいすい: "Soul Sip",
  "【オリジナル】あいての たましいを すこし すいとる。あたえた ダメージの はんぶん かいふく。":
    "[Original] Sips a little of the foe's soul. Heals hal\
f the damage dealt.",
  ゆうれいぎり: "Ghost Slash",
  "【オリジナル】すがたを けして うしろから きりつける。きゅうしょに あたりやすい。":
    "[Original] Vanishes and slashes from behind. High critical-hit ratio.",
  ゴーストブースト: "Ghost Boost",
  "【せんよう】たおれた なかまの たましいを まとって ぶつける。たおれた なかま 1たいにつき いりょくが 50 あがる。こうげきと とくこうの たかい ほうで たたかう。":
    "\
[Signature] Strikes with the souls of fallen allies. +50 power per fainted ally. Uses the higher of Attack and Sp. Atk.",
  ガーディアンバッシュ: "Guardian Bash",
  "【せんよう】おおきな たてを かまえて ちからいっぱい ぶつかる。10%で ひるませる。":
    "[Signature] Charges with a huge shield. 10% flinch.",
  ゴールドブレイク: "Gold Break",
  "【せんよう】きんいろに かがやく こぶし\
で まもりごと うちくだく。あいての ぼうぎょの へんかを むしする。":
    "[Signature] A shining golden fist that smashes through defenses. Ignores the foe's Defense changes.",
  ダイヤクラッシュ: "Diamond Crush",
  "【せんよう】おおきな ダイヤの かたまりを おとして くだく。30%で あいての ぼうぎょを さげる。":
    "[Signature] Drops and s\
hatters a huge diamond. 30% to lower the foe's Defense.",
  ムーンライトジャッジ: "Moonlight Judgment",
  "【せんよう】つきの ひかりを あつめた つるぎで さばきを くだす。きゅうしょに あたりやすい。":
    "[Signature] Passes judgment with a moonlit sword. High critical-hit ratio.",
  フリーズスナイプ: "Freeze Snipe",
  "【せんよう】こおりの やで あいてを ねらいうつ。あいての すばやさを さげ\
る。": "[Signature] Snipes the foe with an ice arrow. Lowers the foe's Speed.",
  ワーププル: "Warp Pull",
  "【せんよう】ゆがんだ くうかんで あいてを ひきよせる。つかった ブロモンが 場に いる あいだ、あいては こうたい できない。":
    "[Signature] Pulls the foe through warped space. The foe can't switch while the user is out.",
  まじょののろい:
    "\
Witch's Curse",
  "【せんよう】あやしい くすりを なげつけて のろう。20%で まひ・やけど・どくの どれかに する。":
    "[Signature] Throws a strange potion. 20% to cause paralysis, burn, or poison.",
  ソーラービーム: "Solar Beam",
  "1ターンめに ひかりを あつめ、2ターンめに うつ。ひざしが つよい ときは すぐに うてる。":
    "Gathers \
light on turn 1 and fires on turn 2. Fires at once in harsh sunlight.",
  とける: "Acid Armor",
  "からだを とかして やわらかく する。ぼうぎょが ぐーんと あがる。":
    "Liquefies its body. Sharply raises Defense.",
  わるあがき: "Struggle",
  "PPが なくなったときに つかう。じぶんも さいだいHPの 1/4の ダメージを うける。":
    "Used when out of PP. The \
user takes 1/4 of its max HP in damage.",
  ブタ: "Pig",
  一般: "Common",
  ようき: "Jolly",
  ウシ: "Cow",
  わんぱく: "Impish",
  マグマゴーレム: "Magma Golem",
  ひかえめ: "Modest",
  フロストゴーレム: "Frost Golem",
  おくびょう: "Timid",
  ドラウグルナイト: "Draugr Knight",
  "600族": "Pseudo-Legendary",
  いじっぱり: "Adamant",
  オオカミ: "Wolf",
  ヒツジ: "Sheep",
  おだやか: "Calm",
  ウマ: "\
Horse",
  シカ: "Deer",
  クマ: "Bear",
  ヤマネコ: "Wildcat",
  ゴリラ: "Gorilla",
  ケイブゴーレム: "Cave Golem",
  フロストレイス: "Frost Wraith",
  ドラウグルリーヴァー: "Draugr Reaver",
  スピリットスタッグ: "Spirit Stag",
  スピリットゴーレム: "Spirit Golem",
  ゴールデンスイカスタッグ: "Golden Watermelon Stag",
  禁止伝説: "Restricted Legendary",
  スタッグ: "Stag",
  ドラウグルゾンビ: "Draugr Zombie",
  ゆうかん: "Brave",
  ドラウグルスケルトン: "Draugr Skeleton",
  フロストゾンビ: "Frost Zombie",
  ドラウグルハントレス: "Draugr Huntress",
  スピリットベア: "Spirit Bear",
  スピリットウルフ: "Spirit Wolf",
  スピリットゴリラ: "Spirit Gorilla",
  アイアンゴーレム: "Iron Golem",
  アイアンガーディアン: "Iron Guardian",
  ゴールドガーディアン:
    "\
Gold Guardian",
  ダイヤモンドガーディアン: "Diamond Guardian",
  準伝説: "Sub-Legendary",
  ムーンストーンガーディアン: "Moonstone Guardian",
  フロストスケルトン: "Frost Skeleton",
  ドラウグルワーパー: "Draugr Warper",
  ストーカー: "Stalker",
  クローン: "Clone",
  ティキテラー: "Tiki Terror",
  スライム: "Slime",
  ずぶとい: "Bold",
  ラクダ: "Camel",
  すてみ:
    "Rec\
kless",
  "はんどうの ある わざの いりょくが 1.2ばいに なる。": "Moves with recoil get 1.2x power.",
  ちからづく: "Sheer Force",
  "ついかこうかの ある わざは、こうかが なくなる かわりに いりょくが 1.3ばいに なる。":
    "Moves with added effects lose them but get 1.3x power.",
  ぶあついかわ: "Thick Hide",
  "ぶあつい かわで まもられているので、こうげきが きゅうしょに あたらない。":
    "\
Protected by thick hide; attacks can't land critical hits on it.",
  そうりょく: "Overgrow",
  "HPが 1/3いかの とき、くさタイプの わざの いりょくが 1.3ばいに なる。":
    "At 1/3 HP or less, Grass moves get 1.3x power.",
  ほのおのからだ: "Flame Body",
  "からだに ふれた あいてを 30%で やけどに する。": "30% to burn foes that touch it.",
  くだけるよろい:
    "\
Weak Armor",
  "ぶつりわざを うけると、ぼうぎょが 1さがり、すばやさが 2あがる。":
    "When hit by a physical move, Defense drops 1 and Speed rises 2.",
  きょううん: "Super Luck",
  "こうげきが きゅうしょに あたりやすい。": "Attacks land critical hits more easily.",
  むれのきずな: "Pack Bond",
  "なかまが たおれた あとに でてくると、こうげきが 1だんかい あがる。":
    "\
Entering after an ally has fainted raises Attack by 1.",
  クリアボディ: "Clear Body",
  "あいての わざや とくせいで のうりょくを さげられない。":
    "Stats can't be lowered by the foe's moves or abilities.",
  ふしのきし: "Undying Knight",
  "【せんよう】バトル中 1かいだけ、たおれる ダメージを うけても HP1で もちこたえる。":
    "[Signature] Once p\
er battle, survives a knockout blow with 1 HP.",
  そうしょく: "Sap Sipper",
  "くさわざを うけると、ダメージを うけずに こうげきが あがる。":
    "Absorbs Grass moves without damage and raises Attack.",
  しぜんかいふく: "Natural Cure",
  "こうたいで ひっこむと、じょうたいいじょうが なおる。":
    "Cures status conditions when switching out.",
  こんじょう:
    "\
Guts",
  "じょうたいいじょうの とき、こうげきが 1.5ばいに なる（やけどでも さがらない）。":
    "With a status condition, Attack is 1.5x (not lowered by burns).",
  テクニシャン: "Technician",
  "いりょく 60いかの わざの いりょくが 1.5ばいに なる。":
    "Moves with 60 power or less get 1.5x power.",
  てつのこぶし: "Iron Fist",
  "パンチの わざの いりょくが 1.2ばいに なる\
。": "Punching moves get 1.2x power.",
  がんじょう: "Sturdy",
  "HPが まんたんの とき、1かいで たおれる ダメージを うけても HP1で のこる。":
    "At full HP, survives a one-hit knockout with 1 HP.",
  れいきのころも: "Frost Shroud",
  "【せんよう】こおりわざと ゴーストわざの いりょくが 1.2ばいに なる。":
    "[Signature] Ice and Ghost moves get 1.2x\
 power.",
  しにがみのかま: "Reaper's Scythe",
  "【せんよう】あいてを たおすと、こうげきが 1だんかい あがる。":
    "[Signature] Raises Attack by 1 when it knocks out a foe.",
  いかく: "Intimidate",
  "でてきたとき、あいての こうげきを 1だんかい さげる。": "Lowers the foe's Attack by 1 on entry.",
  ひでり: "Drought",
  "ばに でると 5ターンの あいだ てんきを かいせいに する。":
    "\
Makes it sunny for 5 turns on entry.",
  ゆきふらし: "Snow Warning",
  "ばに でると 5ターンの あいだ ゆきを ふらせる。": "Makes it snow for 5 turns on entry.",
  すなおこし: "Sand Stream",
  "ばに でると 5ターンの あいだ すなあらしを おこす。":
    "Whips up a sandstorm for 5 turns on entry.",
  ノーてんき: "Cloud Nine",
  "ばに いる あいだ、すべての てんきの こうかが なくなる。":
    "\
Negates all weather effects while on the field.",
  ようりょくそ: "Chlorophyll",
  "かいせいの とき、すばやさが 1.5ばいに なる。": "Speed is 1.5x in sun.",
  サンパワー: "Solar Power",
  "かいせいの とき、とくこうが 1.3ばいに なるが、まいターン さいだいHPの 1/16 へる。":
    "In sun, Sp. Atk is 1.3x but loses 1/16 of max HP each turn.",
  ゆきかき:
    "Slush\
 Rush",
  "ゆきの とき、すばやさが 1.5ばいに なる。": "Speed is 1.5x in snow.",
  アイスボディ: "Ice Body",
  "ゆきの とき、まいターン さいだいHPの 1/12 かいふくする。":
    "Restores 1/12 of max HP each turn in snow.",
  すなかき: "Sand Rush",
  "すなあらしの とき、すばやさが 1.5ばいに なる。すなあらしの ダメージを うけない。":
    "Speed \
is 1.5x in a sandstorm. Immune to sandstorm damage.",
  すなのちから: "Sand Force",
  "すなあらしの とき、いわ・はがねわざの いりょくが 1.3ばいに なる。すなあらしの ダメージを うけない。":
    "In a sandstorm, Rock and Steel moves get 1.3x power. Immune to sandstorm damage.",
  つきのかご: "Lunar Grace",
  "まんげつの とき、すばやさが 1.5ばいに なる。":
    "\
Speed is 1.5x under a full moon.",
  しぜんとのちょうわ: "Nature's Harmony",
  "【せんよう】ばに いる あいだ てんきの こうかを なくし、まいターン さいだいHPの 1/16 かいふくする。くさわざの いりょくが 1.2ばい。":
    "[Signature] Negates weather while on the field and restores 1/16 of max HP each turn. Grass moves get 1.2x power.",
  さいせいりょく:
    "\
Regenerator",
  "こうたいで ひっこむと、さいだいHPの 1/3 かいふくする。":
    "Restores 1/3 of max HP when switching out.",
  てきおうりょく: "Adaptability",
  "タイプが おなじ わざの いりょくが 1.5ばいでは なく 2ばいに なる。":
    "Same-type moves get 2x power instead of 1.5x.",
  かたいツメ: "Tough Claws",
  "ふれる わざの いりょくが 1.3ばいに なる。":
    "\
Contact moves get 1.3x power.",
  いたずらごころ: "Prankster",
  "へんかわざを せんせいで だせる（あくタイプには きかない）。":
    "Status moves strike first (no effect on Dark types).",
  ふくがん: "Compound Eyes",
  "わざの めいちゅうが 1.3ばいに なる。": "Move accuracy is 1.3x.",
  いしあたま: "Rock Head",
  "はんどうで ダメージを うけない。":
    "Tak\
es no recoil damage.",
  びびり: "Rattled",
  "あく・ゴーストの わざを うけると びっくりして すばやさが あがる。":
    "Speed rises when hit by Dark or Ghost moves.",
  じきゅうりょく: "Stamina",
  "こうげきわざを うけるたびに ぼうぎょが 1だんかい あがる。":
    "Defense rises by 1 each time it is hit by an attack.",
  ひなたぼっこ: "Sunbathing",
  "HPが はんぶ\
んいかの とき、ターンの おわりに さいだいHPの 1/8 かいふくする。":
    "At half HP or less, restores 1/8 of max HP at the end of each turn.",
  はらぺこ: "Hungry",
  "HPが はんぶんいかの とき、こうげきが 1.2ばいに なる。": "At half HP or less, Attack is 1.2x.",
  かたいひづめ: "Hard Hooves",
  "けりわざ（スタンピード・うしろげり・ギャロップ・ブレイズキック・トロピカルキック）の いりょくが 1.2ばいに なる。":
    "\
Kicking moves (Stampede, Back Kick, Gallop, Blaze Kick, Trop Kick) get 1.2x power.",
  ひやりはだ: "Chilly Skin",
  "からだに ふれた あいての すばやさを 30%で 1だんかい さげる。":
    "30% to lower the Speed of foes that touch it by 1.",
  うらみのからだ: "Grudge Body",
  "ふれる わざで たおされると、あいてに さいだいHPの 1/4の ダメージ。":
    "When knocke\
d out by a contact move, deals 1/4 of the foe's max HP.",
  よるのかり: "Night Hunter",
  "あくタイプの わざが きゅうしょに あたりやすい。": "Dark moves land critical hits more easily.",
  ふゆごもり: "Hibernation",
  "ねむっている あいだ、ターンの おわりに さいだいHPの 1/8 かいふくする。":
    "While asleep, restores 1/8 of max HP at the end of each turn.",
  ようもう: "Fleece",
  "【せんよう】ふかふかの ようもうで ぼうぎょが 1.5ばいに なる。ただし ほのおわざの ダメージは 2ばい。":
    "[Signature] Fluffy fleece makes Defense 1.5x, but Fire moves deal 2x damage.",
  スキルリンク: "Skill Link",
  "2〜5かい あたる わざが かならず 5かい あたる。": "Moves that hit 2-5 times always hit 5 times.",
  するどいめ:
    "\
Keen Eye",
  "めいちゅうりつを さげられない。あいての かいひりつの あがりも むしする。":
    "Accuracy can't be lowered. Ignores the foe's evasion boosts.",
  スナイパー: "Sniper",
  "きゅうしょに あたった ときの ダメージが 1.5ばいでは なく 2.25ばいに なる。":
    "Critical hits deal 2.25x instead of 1.5x.",
  くさったからだ: "Rotten Body",
  "【オリジナ\
ル】からだに ふれた あいてを 30%で どくに する。": "[Original] 30% to poison foes that touch it.",
  ふじみ: "Undead",
  "【オリジナル】HPが 1/4いかの とき、うける ダメージが 0.75ばいに なる。":
    "[Original] At 1/4 HP or less, takes 0.75x damage.",
  どんかん: "Oblivious",
  "ちょうはつと いかくが きかない。": "Immune to Taunt and Intimidate.",
  てんねん:
    "\
Unaware",
  "あいての のうりょくの へんかを むしして たたかう。": "Ignores the foe's stat changes.",
  せいれいのけがわ: "Spirit Pelt",
  "【せんよう】ぶつりわざの ダメージが 0.75ばいに なる。":
    "[Signature] Takes 0.75x damage from physical moves.",
  おおツノ: "Great Horns",
  "【オリジナル】つのわざの いりょくが 1.3ばいに なる。":
    "[Or\
iginal] Horn moves get 1.3x power.",
  こおりのからだ: "Ice Absorb",
  "【オリジナル】こおりわざを うけると ダメージを うけず、HPが 1/4 かいふくする。":
    "[Original] Ice moves deal no damage and restore 1/4 of HP.",
  みきり: "Evasive",
  "【オリジナル】うけた こうげきわざを 20%で ひらりと かわす（ダメージを うけない）。":
    "[Original]\
 20% to dodge an attacking move (no damage).",
  つけねらう: "Stalk",
  "【せんよう】まえの ターンも こうげきわざを つかっていると、わざの いりょくが 1.3ばいに なる（2はつめから つよくなる）。":
    "[Signature] If it attacked last turn too, moves get 1.3x power (stronger from the 2nd shot).",
  ひとりぼっち: "Lone Wolf",
  "のこりが じぶん 1たいだけに なると、わざの いりょ\
くが 1.2ばいに なる。": "When it is the last one left, moves get 1.2x power.",
  あついしぼう: "Thick Fat",
  "ほのおタイプと こおりタイプの わざの ダメージが はんぶんに なる。":
    "Halves damage from Fire and Ice moves.",
  マグマのよろい: "Magma Armor",
  "あつい マグマに おおわれているので、こおりじょうたいに ならない。":
    "Covered i\
n hot magma, so it can't be frozen.",
  ふくつのこころ: "Steadfast",
  "ひるむと、すばやさが 1だんかい あがる。": "Speed rises by 1 when it flinches.",
  ひえひえボディ: "Chill Body",
  "からだに ふれた あいてを 10%で こおらせる。": "10% to freeze foes that touch it.",
  せいしんりょく: "Inner Focus",
  "せいしんが きたえられているので、ひるまない。":
    "\
Its trained mind prevents flinching.",
  もふもふ: "Fluffy",
  "ふれる こうげきの ダメージが はんぶんに なる。ただし ほのおわざは 2ばい。":
    "Halves damage from contact attacks, but Fire moves deal 2x.",
  ぼうおん: "Soundproof",
  "おとの わざ（ハイパーボイス・いななき など）を うけない。":
    "Immune to sound moves (Hyper Voice, Neigh, etc.).",
  じゅうなん:
    "\
Limber",
  "まひじょうたいに ならない。": "Can't be paralyzed.",
  もらいび: "Flash Fire",
  "ほのおわざを うけると ダメージを うけず、じぶんの ほのおわざが 1.5ばいに なる。":
    "Absorbs Fire moves without damage and powers up its own Fire moves 1.5x.",
  ノーガード: "No Guard",
  "おたがいの わざが かならず あたる。":
    "Both sides' moves always hi\
t.",
  あまのじゃく: "Contrary",
  "のうりょくの へんかが ぎゃくに なる（さがる こうかで あがる）。":
    "Stat changes are reversed (lowering effects raise stats).",
  はりきり: "Hustle",
  "こうげきが 1.5ばいに なるが、ぶつりわざの めいちゅうが 0.8ばいに なる。":
    "Attack is 1.5x, but physical moves have 0.8x accuracy.",
  ぎゃくじょう: "Berserk",
  "こうげきで HPが はんぶんいかに なると、とくこうが あがる。":
    "Sp. Atk rises when an attack drops it to half HP or less.",
  あくしゅう: "Stench",
  "こうげきわざで あいてを 10%で ひるませる（ひるむ わざには かさならない）。":
    "10% to make the foe flinch with attacks (doesn't stack with flinch moves).",
  てつのトゲ: "Iron Barbs",
  "からだに ふれた あい\
てに さいだいHPの 1/8の ダメージ。": "Deals 1/8 of max HP to foes that touch it.",
  まけんき: "Defiant",
  "あいてに のうりょくを さげられると、こうげきが 2だんかい あがる。":
    "Attack rises by 2 when the foe lowers its stats.",
  たいねつ: "Heatproof",
  "ほのおわざの ダメージと やけどの ダメージが はんぶんに なる。":
    "Halves damage fr\
om Fire moves and burns.",
  はやおき: "Early Bird",
  "ねむっても 2ばいの はやさで めを さます。": "Wakes up twice as fast.",
  いかりのつぼ: "Anger Point",
  "きゅうしょに あたると、こうげきが さいだいまで あがる。":
    "Maxes out Attack when hit by a critical hit.",
  もうか: "Blaze",
  "HPが 1/3いかの とき、ほのおわざの いりょくが 1.5ばいに なる。":
    "\
At 1/3 HP or less, Fire moves get 1.5x power.",
  にげごし: "Wimp Out",
  "こうげきを うけて HPが はんぶんいかに なると、すばやさが あがる。":
    "Speed rises when an attack drops it to half HP or less.",
  とがったツノ: "Sharp Horns",
  "つのわざ（ウッドホーン・つのつきあげ・こがねのつの・スマートホーン・つのでつく・いわのツノ・ほのおのツノ）の いりょくが 1.2ばいに なる。":
    "\
Horn moves (Horn Leech, Horn Uppercut, Golden Horn, Smart Strike, Horn Attack, Rock Horn, Flame Horn) get 1.2x power.",
  かりびとのめ: "Hunter's Eye",
  "【せんよう】あいてより さきに うごいた ときの わざの いりょくが 1.3ばいに なる。":
    "Moves get 1.3x power when it moves before the foe.",
  たましいのきょうめい: "Soul Resonance",
  "【せんよう】たおれた なかま 1たいにつき、じぶんの \
わざの いりょくが 0.3ばいずつ あがる（1たい 1.3ばい → 2たい 1.6ばい …）。":
    "[Signature] +0.3x move power for each fainted ally (1 ally: 1.3x, 2 allies: 1.6x...).",
  てつのからだ: "Iron Body",
  "【せんよう】あいての へんかわざを うけない。じょうたいいじょうに なる ときも 50%で ふせぐ。":
    "[Signature] Immune to the foe's status m\
oves. 50% to block status conditions.",
  てつのしゅごしゃ: "Iron Guard",
  "【せんよう】HPが まんたんの とき、うける ダメージが 0.75ばいに なる。":
    "[Signature] At full HP, takes 0.75x damage.",
  きんのしゅごしゃ: "Gold Guard",
  ダイヤのしゅごしゃ: "Diamond Guard",
  つきのしゅごしゃ: "Moon Guard",
  "【せんよう】場に でると 3ターンの あいだ まんげつに する。まんげつの とき、わざの いりょくが 1.33\
ばいに なる。":
    "[Signature] Brings a full moon for 3 turns on entry. Under a full moon, moves get 1.33x power.",
  "【せんよう】じぶんが 場に いる あいだ、あいては こうたい できない。":
    "[Signature] The foe can't switch out while it is on the field.",
  こうげき: "Attack",
  ぼうぎょ: "Defense",
  とくこう: "Sp. Atk",
  とくぼう: "Sp. Def",
  すばやさ: "Speed",
  めいちゅうりつ:
    "\
accuracy",
  かいひりつ: "evasion",
  まひ: "paralysis",
  やけど: "burn",
  ねむり: "sleep",
  どく: "poison",
  さみしがり: "Lonely",
  やんちゃ: "Naughty",
  のうてんき: "Lax",
  のんき: "Relaxed",
  おっとり: "Mild",
  うっかりや: "Rash",
  れいせい: "Quiet",
  おとなしい: "Gentle",
  しんちょう: "Careful",
  なまいき: "Sassy",
  せっかち: "Hasty",
  むじゃき: "Naive",
  がんばりや: "Hardy",
  すなお:
    "\
Docile",
  てれや: "Bashful",
  きまぐれ: "Quirky",
  まじめ: "Serious",
  あお: "Blue",
  あか: "Red",
  "の ": "'s ",
  "あいての ": "the foe's ",
  かいせい: "sun",
  "ひざしが つよくなった！": "The sunlight turned harsh!",
  "ひざしが もとに もどった！": "The sunlight faded.",
  ゆき: "snow",
  "ゆきが ふりはじめた！": "It started to snow!",
  "ゆきが やんだ！": "The snow stopped.",
  "すなあらしが ふきはじめた！": "A sandstorm kicked up!",
  "すなあらしが おさまった！": "The sandstorm subsided.",
  まんげつ: "full moon",
  "まんげつが のぼった！": "A full moon rose!",
  "つきが しずんだ！": "The moon set.",
  "しかし てんきの えいきょうは なくなっている！": "But the weather has no effect!",
  "（こうかなし）": "(no effect)",
  "{0\
}  のこり{1}ターン{2}\n": `{0}  {1} turns left{2}
`,
  "{0}の {1}": "{0}'s {1}",
  "いけっ！ {0}！": "Go! {0}!",
  "あいては {0}を くりだした！": "The foe sent out {0}!",
  "とがった いわが {0}に くいこんだ！": "Pointed stones dug into {0}!",
  "てんきの こうかが なくなった！": "The weather's effects disappeared!",
  "{0}が じっと みつめている... {1}は にげられない！":
    "{0} is watching closely... {1} can't e\
scape!",
  "{0}には いかくが きかない！": "Intimidate doesn't affect {0}!",
  "もどれ！ {0}！": "Come back, {0}!",
  "あいては {0}を ひっこめた！": "The foe withdrew {0}!",
  "{0}は はんどうで うごけない！": "{0} must recharge!",
  "{0}は てつのからだで {1}を ふせいだ！": "{0}'s Iron Body blocked {1}!",
  "{0}は やけどを おった！": "{0} was burned!",
  "{0}は こおりつ\
いた！": "{0} was frozen solid!",
  "{0}は まひして わざが でにくくなった！": "{0} is paralyzed! It may be unable to move!",
  "{0}は どくを あびた！": "{0} was poisoned!",
  "{0}は ねむってしまった！": "{0} fell asleep!",
  "{0}の こおりが とけた！": "{0} thawed out!",
  "{0}は こおってしまって うごけない！": "{0} is frozen solid!",
  "{0}は ぐうぐう ねむっている":
    "\
{0} is fast asleep.",
  "{0}は めを さました！": "{0} woke up!",
  "{0}は ひるんで わざが だせない！": "{0} flinched and couldn't move!",
  "{0}は からだが しびれて うごけない！": "{0} is paralyzed! It can't move!",
  "{0}は ちょうはつされて {1}が だせない！": "{0} can't use {1} after the taunt!",
  "{0}の {1}！": "{0} used {1}!",
  "{0}は ひかりを きゅうしゅうした！":
    "\
{0} absorbed light!",
  "{0}は だせる わざが ない！": "{0} has no moves left!",
  "たおれた なかま {0}たいの たましいが ちからを かした！":
    "The souls of {0} fallen allies lent their power!",
  "しかし うまく きまらなかった！": "But it failed!",
  "{0}は まもりの たいせいに はいった！": "{0} protected itself!",
  "{0}は ねむって げんきに なった！":
    "\
{0} slept and became healthy!",
  "すべての のうりょくの へんかが もとに もどった！": "All stat changes were eliminated!",
  "{0}の HPは まんたんだ！": "{0}'s HP is full!",
  "{0}の たいりょくが かいふくした！": "{0} regained health!",
  "しかし あいてが いない！": "But there was no target!",
  "みかたの まわりに とがった いわが ういた！":
    "Poi\
nted stones float around your team!",
  "あいての まわりに とがった いわが ういた！": "Pointed stones float around the foe's team!",
  "{0}は こうげきから みを まもった！": "{0} protected itself!",
  "{0}には こうかが ないようだ...": "It doesn't affect {0}...",
  "{0}の HPが かいふくした！": "{0} regained HP!",
  "{0}の ほのおの いりょくが あがった！":
    "\
{0}'s fire power rose!",
  "{0}は ひらりと かわした！": "{0} nimbly dodged!",
  "{0}には あたらなかった！": "It missed {0}!",
  "{0}は ちょうはつに のってしまった！": "{0} fell for the taunt!",
  "を おっている": " is suffering from ",
  じょうたいだ: " condition",
  "{0}は すでに {1}{2}！": "{0} is already {1}{2}!",
  "{0}は アンコールを うけた！":
    "{0} received\
 an encore!",
  "{0}に タネを うえつけた！": "A seed was planted on {0}!",
  "きゅうしょ！": "Critical!",
  "きゅうしょに あたった！": "A critical hit!",
  "{0}は ぶあつい かわで きゅうしょを ふせいだ！": "{0}'s thick hide prevented the critical hit!",
  "{0}は こうげきを こらえた！": "{0} endured the hit!",
  "{0}は ふしの ちからで もちこたえた！":
    "\
{0} held on with undying power!",
  "こうかは ばつぐん！": "Super effective!",
  "こうかは ばつぐんだ！": "It's super effective!",
  "こうかは いまひとつの ようだ": "It's not very effective...",
  "{0}かい あたった！": "Hit {0} times!",
  "{0}から たいりょくを すいとった！": "Drained health from {0}!",
  "{0}は はんどうに よる ダメージを うけた！":
    "{0\
} was damaged by the recoil!",
  "{0}は からだが きしんで ダメージを うけた！": "{0}'s body creaked and took damage!",
  "{0}は まわりの とがった いわを ふきとばした！": "{0} blew away the pointed stones!",
  "{0}は しおづけに なった！": "{0} is being salt cured!",
  "{0}は にげられなくなった！": "{0} can no longer escape!",
  "{0}は トゲで きずついた！":
    "\
{0} was hurt by the barbs!",
  "{0}は うらみの ちからで きずついた！": "{0} was hurt by the grudge!",
  "{0}の こうげきが さいだいまで あがった！": "{0} maxed its Attack!",
  "{0}の めいちゅうりつは さがらない！": "{0}'s accuracy can't be lowered!",
  "{0}の のうりょくは さがらない！": "{0}'s stats can't be lowered!",
  あがらない: "won't go higher",
  さがらない:
    "\
won't go lower",
  "{0}の {1}は もう {2}！": "{0}'s {1} {2}!",
  ぐぐーんと: "drastically ",
  ぐーんと: "sharply ",
  がくっと: "harshly ",
  あがった: "rose",
  さがった: "fell",
  "{0}の {1}が {2}{3}！": "{0}'s {1} {2}{3}!",
  "{0}は たおれた！": "{0} fainted!",
  "{0}は すなあらしの ダメージを うけた！": "{0} is buffeted by the sandstorm!",
  "{0}は ゆきで たいりょくを かいふくした！":
    "\
{0} restored health in the snow!",
  "{0}は ひざしで たいりょくを けずられた！": "{0} was hurt by the sunlight!",
  "{0}は しぜんの ちからで すこし かいふくした！": "{0} recovered a little through nature's power!",
  "{0}は ひなたぼっこで かいふくした！": "{0} recovered by sunbathing!",
  "{0}は ねむりながら たいりょくを たくわえた！":
    "{0} sto\
red energy while sleeping!",
  "やどりぎが {0}の たいりょくを うばう！": "The leech seed saps {0}'s health!",
  "{0}は しおづけの ダメージを うけた！": "{0} is hurt by Salt Cure!",
  "{0}は どくの ダメージを うけた！": "{0} is hurt by poison!",
  "{0}は やけどの ダメージを うけた！": "{0} is hurt by its burn!",
  "{0}の ちょうはつの こうかが とけた！":
    "\
{0}'s taunt wore off!",
  "{0}の アンコールじょうたいが とけた！": "{0}'s encore ended!",
  木: "Wood",
  "一般の ブロモンだけ。わざは てきとう（はじめての人むけ）":
    "Common bromon only. Random moves (for beginners).",
  石: "Stone",
  "タイプの あいしょうを かんがえて わざを えらぶ": "Picks moves with type matchups in mind.",
  鉄: "Iron",
  "600族が はいる。あんてい\
した わざえらび": "Includes pseudo-legendaries. Steady move choices.",
  金: "Gold",
  "のうりょくポイントを ふった 型。じょうたいいじょうや ほじょわざも つかう":
    "Trained builds. Uses status and support moves.",
  ダイヤ: "Diamond",
  "こうたいを よむ。天候パーティや 準伝説も でてくる":
    "Predicts switches. Weather teams and sub-legendaries appear\
.",
  ムーンオーブ: "Moon Orb",
  "さいきょうの AI と さいてきな パーティ。禁止伝説も 1たい でてくる":
    "The strongest AI with optimal teams. Includes one restricted legendary.",
  レギュレーションA: "Regulation A",
  "一般 ＋ 600族": "Common + pseudo-legendaries",
  レギュレーションB: "Regulation B",
  "一般 ＋ 600族 ＋ 準伝説":
    "Common + pseudo-legendaries + \
sub-legendaries",
  レギュレーションC: "Regulation C",
  "すべて OK（禁止伝説は パーティに 1たいまで）":
    "Everything allowed (max one restricted legendary per team)",
  "（": "(",
  "）": ")",
  "・": ", ",
  "{0}では つかえない：{1}": "Not allowed in {0}: {1}",
  "禁止伝説は 1たいまで：{0}": "Only one restricted legendary allowed: {0}",
  やどりぎ: "Leech Seed",
  "ひかりを ためている":
    "\
charging light",
  にげられない: "can't escape",
  "－ へんかわざ": "- status move",
  "  いっち×2": "  STAB x2",
  "  いっち×1.5": "  STAB x1.5",
  "× こうかなし": "x no effect",
  "◎ こうかばつぐん": "◎ super effective",
  "△ いまひとつ": "△ not very effective",
  "○ こうかあり": "○ effective",
  "じぶん{0} あいて{1}\n": `You{0} Foe{1}
`,
  "せんしゅつ {0}/{1}  あいしょう表\n": `Team pick {0}/{1}  Matchups
`,
  "あいて ": "Foe ",
  "◎ゆうり ○ややゆうり －ごかく △ややふり ×ふり":
    "◎ strong ○ slightly strong - even △ slightly weak × weak",
  "つぎの ブロモンを えらぶ\n": `Choose the next bromon
`,
  ひんし: "fainted",
  こうたい: "switch",
  "{0}：{1}  ": "{0}: {1}  ",
  "{0}  HP {1}/{2}  とくせい {3}\n": `{0}  HP {1}/{2}  Ability {3}
`,
  "こうさん：": "Forfeit: ",
  "2かい つづけて クリックすると こうさんして まけに なります":
    "Click twice in a row to forfeit and lose",
  ぶつり: "Physical",
  とくしゅ: "Special",
  へんか: "Status",
  "{0}は どうする？  ": "What will {0} do?  ",
  "{0}（{1} いりょく{2} めいちゅう{3}）\n{4}": `{0} ({1}  Power {2}  Acc {3})
{4}`,
  こうかなし: "no effect",
  ばつぐん: "super effective",
  いまひとつ: "not very effective",
  "{0}（ひんし）": "{0} (fainted)",
  "こうさん（2かい おす）": "Forfeit (press twice)",
  "［": "[",
  "］": "]",
  "［ ］": "[ ]",
  "せんしゅつ かんりょう！": "Done picking!",
  "せんしゅつ かんりょう（{0}/{1}）": "Done picking ({0}/{1})",
  "こうたい できない": "can't switch",
  "{0}：{1}  HP {2}/{3}": "{0}: {1}  HP {2}/{3}",
  "{0} / とくせい {1}": "{0} / Ability {1}",
  こうさん: "Forfeit",
  "2かい つづけて クリックすると こうさんする（まけに なる）":
    "Click twice in a row to forfeit (you lose)",
  "ばつぐん ×": "super effective x",
  "いまひとつ ×": "not very effective x",
  ふつう: "neutral",
  なし: "none",
  "{0}に：ばつぐん {1} / いまひとつ {2}  うける さいだい ×\
{3}": "vs {0}: super effective {1} / not very effective {2}  max taken x{3}",
  "あいての つぎの ブロモンは まだ わからない": "The foe's next bromon is unknown",
  "{0}（{1}）への わざ\n": `Moves vs {0} ({1})
`,
  "{0}  へんかわざ\n": `{0}  status move
`,
  "{0}（{1}）": "{0} ({1})",
  "あいての タイプわざを うけると：": "When hit by the foe's type moves:",
  "もう バトル中です。": "You're already in a battle.",
  "パーティが ルールに あっていません。{0}": "Your team doesn't meet the rules. {0}",
  "いま CPU戦の バトル場が ぜんぶ つかわれています。すこし まってね。":
    "All CPU battle arenas are \
in use. Please wait a moment.",
  "バトル場が いっぱいです": "All arenas are full",
  "バトルじゅんび中...（CPUの つよさ：{0}  {1}）": "Preparing battle... (CPU strength: {0}  {1})",
  ランクマッチ: "Ranked Match",
  フリーマッチ: "Free Match",
  フレンドたいせん: "Friend Battle",
  "（{0}）": "({0})",
  みなみ: "South",
  きた: "North",
  "{0}：{1}{2} と たいせん！ あなたは {3}（{4}がわ）  {5}":
    "\
{0}: Battle vs {1}{2}! You are {3} ({4} side)  {5}",
  "{0}：{1} vs {2} が はじまった！（かんせんできます）":
    "{0}: {1} vs {2} has started! (You can spectate)",
  プレイヤー: "Player",
  しあい中です: "In a match",
  "（へや {0}）": "(Room {0})",
  "{0}{1}の あいてを さがしています...（{2}。やめるときは もういちど おす か /cancel）":
    "Searching for a {0}{1\
} opponent... ({2}. Press again or /cancel to stop)",
  "マッチングを やめました。": "Stopped matchmaking.",
  " へや": " Room",
  "{0}{1}  あいてを さがしています... {2}": "{0}{1}  Searching for an opponent... {2}",
  "  （バトル場が あくのを まっています）": "  (Waiting for a free arena)",
  "{0} vs CPU（{1}）": "{0} vs CPU ({1})",
  "{0}ばん {1}：{2}": "#{0} {1}: {2}",
  "しあ\
い中は かんせん できません": "You can't spectate during a match",
  "その しあいは もう おわっています": "That match has already ended",
  "{0} を かんせん中。やめるときは Xキー（/leave でも OK）":
    "Spectating {0}. Press X (or /leave) to stop",
  "かんせんを やめる": "Stop spectating",
  "すてみ アタッカー": "Reckless attacker",
  "ねこだまし サポート":
    "\
Fake Out support",
  たいきゅう: "Bulky",
  "ステロ まき": "Rock setter",
  "ひでり アタッカー": "Drought attacker",
  "ふくがん アタッカー": "Compound Eyes attacker",
  "きょううん アタッカー": "Super Luck attacker",
  "おにび かくらん": "Will-O-Wisp disruptor",
  "いかく サポート": "Intimidate support",
  ねむらせ: "Sleeper",
  "もこもこ つみ": "Fluffy setup",
  "とくしゅ アタッカー":
    "\
Special attacker",
  "いななき サポート": "Neigh support",
  "いたずら かくらん": "Prankster disruptor",
  "しおづけ たいきゅう": "Salt Cure tank",
  "みきり たいきゅう": "Evasive tank",
  "さいせい たいきゅう": "Regenerator tank",
  "たましいの きょうめい": "Soul resonance",
  "とくしゅ エース": "Special ace",
  "すばやい エース": "Speedy ace",
  "おおツノ アタッカー":
    "\
Great Horns attacker",
  "てんねん たいきゅう": "Unaware tank",
  "くさった からだ": "Rotten body",
  "のろいの や": "Cursed arrows",
  りょうとう: "Two-blade",
  "せいれいの いかり": "Spirit's wrath",
  "てつの かべ": "Iron wall",
  ばかぢから: "Brute force",
  ガーディアン: "Guardian",
  "きしの たて": "Knight's shield",
  サポート: "Support",
  ジャイロ: "Gyro",
  "つきの さばき":
    "\
Moon's judgment",
  まじょ: "Witch",
  "ステロ てんかい": "Rocks offense",
  "ステルスロックを まいてから、すばやい アタッカーで たたみかける":
    "Sets Stealth Rock, then overwhelms with fast attackers",
  "つみ てんかい": "Setup offense",
  "サポートで 場を ととのえ、つみわざで のうりょくを あげて いっきに ぬく":
    "Supports set the stage, the\
n setup moves sweep",
  "たいきゅう サイクル": "Bulky cycle",
  "かたい ブロモンで うけながら、おにびや やどりぎで じわじわ けずる":
    "Tanks hits with bulky bromon and chips away with Will-O-Wisp and Leech Seed",
  そっこう: "Hyper offense",
  "すばやい アタッカーで さきに なぐって たおしきる":
    "Hits first with fast attackers and knocks everything ou\
t",
  "はれ パーティ": "Sun team",
  "かいせいに して、ほのおわざや ようりょくそで いっきに せめる":
    "Sets sun and attacks with Fire moves and Chlorophyll",
  "ゆき パーティ": "Snow team",
  "ゆきを ふらせて、かならず あたる ふぶきと ゆきかきで せめる":
    "Sets snow and attacks with sure-hit Blizzard and Slush Rush",
  "すなあらし パーティ":
    "S\
andstorm team",
  "すなあらしで じわじわ けずりながら、いわわざで おしきる":
    "Chips away with sandstorm and overpowers with Rock moves",
  "せんしゅつ  ": "Team pick  ",
  "  えらんだ {0}/{1}": "  Picked {0}/{1}",
  "  けってい！ あいてを まっています": "  Locked in! Waiting for the foe",
  ゆうり: "strong",
  ややゆうり: "slightly strong",
  "－": "-",
  ごかく:
    "eve\
n",
  ややふり: "slightly weak",
  ふり: "weak",
  "{0} {1}（{2}）": "{0} {1} ({2})",
  "{0}{1} {2}（{3}）": "{0}{1} {2} ({3})",
  "{0}{1}（{2}）": "{0}{1} ({2})",
  "ばんめ：": ": ",
  "クリックで えらぶ（もういちど クリックで とりけし）。えらんだ じゅんに バトルに でる":
    "Click to pick (click again to undo). They battle in the order picked",
  "けってい ずみ（あいてを まっています）":
    "\
Locked in (waiting for the foe)",
  "けってい（{0}/{1}）": "Confirm ({0}/{1})",
  "{0}たい えらんだら バトル かいし": "Battle starts once {0} are picked",
  "{0}（{1}）  ": "{0} ({1})  ",
  "H{0} A{1} B{2} C{3} D{4} S{5}  とくせい {6}\nわざ：{7}\n": `H{0} A{1} B{2} C{3} D{4} S{5}  Ability {6}
Moves: {7}
`,
  "ゆうり：{0}\n": `Strong vs: {0}
`,
  "ふり：{0}": "Weak vs: {0}",
  "けってい：": "Confirm: ",
  "この 3たいで バトルを はじめる": "Start the battle with these 3",
  "あと {0}たい えらんでね（えらばないと パーティの うえから はいります）":
    "Pick {0} more (otherwise the top of your team is used)",
  "けってい ずみです。あいてを まっています":
    "Already locked in. Waiting for the f\
oe",
  "けってい！ あいての せんしゅつを まっています...": "Locked in! Waiting for the foe's picks...",
  "もちじかんが ありません！ じどうで えらびます。": "Out of time! Choosing automatically.",
  "ターン {0}   ": "Turn {0}   ",
  "あいてを まっています   ": "Waiting for the foe   ",
  "もちじかん {0}   ": "Your time {0}   ",
  "しあい {0}": "Match {0}",
  "じ\
かんぎれ！ じどうで えらびました。": "Time's up! Chose automatically.",
  "のこり {0}たい 対 {1}たい": "{0} left vs {1}",
  "、HP {0}% 対 {1}%": ", HP {0}% vs {1}%",
  "もういちど クリックすると こうさんします": "Click again to forfeit",
  "えらびました。あいてを まっています...": "Chosen. Waiting for the foe...",
  "アンコールで {0}しか だせない！":
    "\
Encore: you can only use {0}!",
  "ちょうはつされて {0}が だせない！": "Taunted: you can't use {0}!",
  "その わざは もう PPが ない！": "That move has no PP left!",
  "{0}は もう たたかえない！": "{0} can't fight anymore!",
  "ストーカーに みはられていて": "Watched by a Stalker,",
  "ワーププルで ひきよせられていて": "Pulled in by Warp Pull,",
  "{0} こうたい でき\
ない！": "{0} you can't switch!",
  "つぎに だす ブロモンを えらんでください（マウスで クリック）":
    "Choose your next bromon (click with the mouse)",
  "あいてが つぎの ブロモンを えらんでいます...": "The foe is choosing its next bromon...",
  "しあい じかん ぎれ！ {0} で はんてい": "Match time's up! Judged by {0}",
  "{0}の プレイヤーが いなくなった！ ふせんしょう":
    "\
{0}'s player left! You win by default",
  "DRAW（ひきわけ）": "DRAW",
  "{0}の かち！": "Winner: {0}!",
  "YOU WIN!（かち）": "YOU WIN!",
  "YOU LOSE...（まけ）": "YOU LOSE...",
  "ひきわけ！": "It's a draw!",
  "あいてに かった！": "You beat the foe!",
  "あいての チームに かった！": "You beat the foe's team!",
  "こうさんした...": "You forfeited...",
  "はんていで まけてしまった...":
    "\
You lost on judgment...",
  "てもちの ブロモンが ぜんぶ たおれてしまった...": "All your bromon have fainted...",
  "あいての ほうしん：{0}（{1}）": "Foe's strategy: {0} ({1})",
  "あいての かた：": "Foe's builds: ",
  "{0}＝{1}": "{0} = {1}",
  " コイン +{0}（いま {1}）": " Coins +{0} (now {1})",
  "   {0}  RP {1}（{2}{3}）": "   {0}  RP {1} ({2}{3})",
  "ランクアップ！ {0}に なった！":
    "\
Rank up! You are now {0}!",
  "ランクが {0}に さがった...": "Rank dropped to {0}...",
  "ＨＰ　　": "HP　　",
  "のうりょく　　ポイント（しゅぞくち）\n": `Stat　　Points (base)
`,
  "{0} {1}{2} {3}{4}（{5}）\n": `{0} {1}{2} {3}{4} ({5})
`,
  もどる: "Back",
  "わざを かえる": "Change moves",
  "まえの ブロモン": "Previous bromon",
  "つぎの ブロモン": "Next bromon",
  "ポイントを ぜんぶ 0に": "Reset all points",
  ホームへ: "Home",
  へんかなし: "neutral",
  "\nのうりょくポイント {0}/{1}\n": `
Stat points {0}/{1}
`,
  "せいかく {0}（{1}）\n": `Nature {0} ({1})
`,
  "とくせい {0}": "Ability {0}",
  "左クリック +1／右クリック −1（1つ {0}まで・ごうけい {1}まで）　Y の へんしゅうで まとめて えらべる":
    "Left click +1 / right click -1 (max {0} each, {1} total)",
  "クリックで へんしゅう画面を ひらく（わざを えらぶ）": "Click to open the move screen",
  "{0}が 1.1ばい・{1}が 0.9ばい":
    "{0} x1.1 / {1} \
x0.9",
  "のうりょくが かわらない": "no stat changes",
  "　左クリック つぎ／右クリック まえ": "　Left click next / right click previous",
  "左クリック つぎ／右クリック まえ": "Left click next / right click previous",
  "（とくせいは この 1つだけ）": "(only one ability)",
  "{0} {1}（ポイント {2}）": "{0} {1} (points {2})",
  "左クリック +1／右クリック −1":
    "\
Left click +1 / right click -1",
  "わざ：": "Moves: ",
  "クリックで へんしゅう画面": "Click to edit",
  "せいかく：{0}（{1}）": "Nature: {0} ({1})",
  "とくせい：{0}": "Ability: {0}",
  "この ブロモンの とくせいは 1つだけ": "This bromon has only one ability",
  バトル: "Battle",
  "ランクマッチ・フリーマッチ・フレンド・CPUと たたかう":
    "Ranked, free, frie\
nd, and CPU battles",
  ボックス: "Box",
  "てもちの 6たいを へんせいする": "Build your team of 6",
  トレーニング: "Training",
  "のうりょくポイント・わざ・せいかく・とくせいを かえる":
    "Change stat points, moves, nature, and ability",
  スカウト: "Scout",
  "あたらしい ブロモンを スカウト（じゅんびちゅう）": "Scout new bromon (coming soon)",
  "RP\
が ちかい プレイヤーと たいせん。かつと ランクが あがる":
    "Battle players with similar RP. Win to rank up",
  "ランクの かわらない たいせん": "Battles that don't affect rank",
  フレンド: "Friend",
  "へやばんごうを あわせて ともだちと たいせん": "Match room numbers to battle a friend",
  CPUバトル: "CPU Battle",
  "CPUと たたかう（つよさを えらぶ）":
    "\
Battle the CPU (choose its strength)",
  かんせん: "Spectate",
  "いま おこなわれている しあいを 見る": "Watch matches in progress",
  ルール: "Rules",
  "レギュレーション（つかえる ブロモンの きまり）を えらぶ":
    "Choose the regulation (which bromon are allowed)",
  "へやばんごうを 1 へらす": "Room number -1",
  "へや {0}": "Room {0}",
  "ともだちと おなじ ばんごうに してね":
    "\
Use the same number as your friend",
  "＋1": "+1",
  "へやばんごうを 1 ふやす": "Room number +1",
  "へやばんごうを 10 へらす": "Room number -10",
  "へや {0}で さがしています（やめる）": "Searching in room {0} (stop)",
  "へや {0}で さがす": "Search in room {0}",
  "クリックで マッチングを やめる": "Click to stop matchmaking",
  "この へやばんごうで あいてを まつ":
    "\
Wait for an opponent in this room",
  "＋10": "+10",
  "へやばんごうを 10 ふやす": "Room number +10",
  "いまは しあいが ありません": "No matches right now",
  "しばらく まってから また 見てね": "Please check back later",
  "クリックで 観客席へ": "Click to go to the stands",
  "（いま）": " (current)",
  "{0}（かち +{1}コイン）": "{0} (win +{1} coins)",
  "{0}（さがしています…）":
    "\
{0} (searching...)",
  "ホームに もどる": "Back to home",
  "ホームを でる": "Leave home",
  "ランクマッチで かつと RPが ふえて ランクが あがるよ！":
    "Win ranked matches to gain RP and rank up!",
  "てもちの 6たいは ボックスで かえられるよ。": "Change your team of 6 in the Box.",
  "トレーニングで わざや とくせいを かえてみよう！":
    "Try chan\
ging moves and abilities in Training!",
  "CPUバトルは 木から ムーンオーブまで 6だんかい。":
    "CPU battles have 6 levels, from Wood to Moon Orb.",
  "フレンドたいせんは おなじ へやばんごうを えらんでね。":
    "For friend battles, pick the same room number.",
  "かんせんも できるよ。/watch で いちらん！": "You can spectate too. /watch for the list!",
  "▶ {\
0}：{1}": "▶ {0}: {1}",
  " ホームを じゅんびしています… ": " Preparing your home... ",
  "その わざは もう おぼえています": "It already knows that move",
  "{0}を わすれて {1}を おぼえた！": "Forgot {0} and learned {1}!",
  "てもちの じゅんばんを かえました": "Changed the team order",
  "{0}と {1}を いれかえました": "Swapped {0} and {1}",
  "スカウトは じゅんびちゅ\
う です！（いま {0}コイン）": "Scouting is coming soon! (You have {0} coins)",
  "パーティは OK！": "Your team is OK!",
  "{0}に しました。{1}": "Set to {0}. {1}",
  "てもち {0}/{1}": "Team {0}/{1}",
  "ボックス {0}/{1}": "Box {0}/{1}",
  "  てもち\n": `  In team
`,
  "とくせい {0}\nせいかく {1}\n": `Ability {0}
Nature {1}
`,
  はずす: "remove",
  いれる: "add",
  "クリックで えらぶ・もういちど クリック（E）で {0}　ドラッグで てもちへ／いれかえ　◀ ▶ ページ　V トレーニング　X もどる":
    "Click to select, click again (E) to {0}   Drag to team / swap   ◀ ▶ page   V Training   X back",
  "てもちは {0}たいまで です（はずしてから いれてね）":
    "Your team \
holds up to {0} (remove one first)",
  "てもちに いれる／はずす": "Add to / remove from team",
  "ページ きりかえ": "Change page",
  "えらぶと すぐ うごく": "Acts as soon as selected",
  "つぎの ページ": "Next page",
  "いりょく {0}   めいちゅう {1}   PP {2}\n": `Power {0}   Accuracy {1}   PP {2}
`,
  "\nいまの わざ：{0}（{1} {2}）": `
Current move: {0} ({1} {2})`,
  "{0}（おぼえている）": "{0} (known)",
  "わざ {0}/{1}": "Moves {0}/{1}",
  "うえの わくを えらんで、したの わざを クリック": "Pick a slot above, then click a move below",
  "わざ{0}（{1}）と いれかえる わざを えらんでね（ドラッグでも OK）　◀ ▶ ページ　X もどる":
    "Pick a move to replace move {0} ({1}) (drag works t\
oo)   ◀ ▶ page   X back",
  "（＋": " (+",
  "（−": " (-",
  "せいかくを クリックで けってい（いろ ＝ あがる のうりょく、むらさき ＝ いまの せいかく）　X もどる":
    "Click a nature to choose (color = raised stat, purple = current)   X back",
  "せいかく {0}": "Nature {0}",
  "クリック：バー ＋／ひだりはし・みぎクリック −":
    "Click: bar + / l\
eft edge or right click -",
  "マウスで えらんで クリック　わざの パネル ＝ わざを かえる　K L ブロモン　X もどる":
    "Point and click   Move panel = change moves   K L bromon   X back",
  "じかんぎれ！ パーティの うえから えらびました。": "Time's up! Picked from the top of your team.",
  "しあい中は もどれません！":
    "You can't go back during \
a match!",
  "かんせんできる しあい：": "Matches you can watch: ",
  " ／ ": " / ",
  "いま しあいは ありません": "No matches right now",
  "ホームの パネルを マウスで クリックして あそぼう！（ホームを でたら Hキーで もどれる）":
    "Click the panels in your home with the mouse to play! (Press H to return home)",
  "あいての {0}": "the foe's {0}",
  "あおの {0}":
    "\
Blue's {0}",
  "あかの {0}": "Red's {0}",
  "タップで 日本語に かえる": "Tap to switch to Japanese (日本語)",
  ことば: "Language",
  木Ⅰ: "Wood I",
  木Ⅱ: "Wood II",
  木Ⅲ: "Wood III",
  石Ⅰ: "Stone I",
  石Ⅱ: "Stone II",
  石Ⅲ: "Stone III",
  鉄Ⅰ: "Iron I",
  鉄Ⅱ: "Iron II",
  鉄Ⅲ: "Iron III",
  金Ⅰ: "Gold I",
  金Ⅱ: "Gold II",
  金Ⅲ: "Gold III",
  ダイヤⅠ: "Diamond I",
  "ダイ\
ヤⅡ": "Diamond II",
  ダイヤⅢ: "Diamond III",
  ムーンオーブⅠ: "Moon Orb I",
  ムーンオーブⅡ: "Moon Orb II",
  ムーンオーブⅢ: "Moon Orb III",
  "あいての かた：{0}": "Foe's builds: {0}",
  "まひを おっている": "paralyzed",
  まひじょうたいだ: "paralyzed",
  "やけどを おっている": "burned",
  やけどじょうたいだ: "burned",
  "ねむりを おっている":
    "as\
leep",
  ねむりじょうたいだ: "asleep",
  "どくを おっている": "poisoned",
  どくじょうたいだ: "poisoned",
  "こおりを おっている": "frozen",
  こおりじょうたいだ: "frozen",
  "もうどくを おっている": "badly poisoned",
  もうどくじょうたいだ: "badly poisoned",
  "HP {0}% 対 {1}%": "HP {0}% vs {1}%",
  いま: "current",
  "{0}は {1}を くりだした！":
    "{0} sent out {1}\
!",
  "{0}は {1}を ひっこめた！": "{0} withdrew {1}!",
  "{0}の まわりに とがった いわが ういた！": "Pointed stones float around {0}'s team!",
  "  えらんだ {0}/{1}  けってい！ あいてを まっています":
    "  Picked {0}/{1}  Locked in! Waiting for the foe",
  "つぎに だす ブロモンを えらんでください（ボタン か 5・6キー）":
    "Choose your next bromon (\
buttons or keys 5/6)",
  "{0} こうさん": "{0} Forfeit",
  "F せんしゅつ かんりょう（{0}/{1}）": "F Done picking ({0}/{1})",
  "{0} {1} {2}/{3}": "{0} {1} {2}/{3}",
  "{0}  HP {1}%": "{0}  HP {1}%",
  めいそう: "Calm Mind",
  "しずかに こころを おちつける。じぶんの とくこうと とくぼうが あがる。":
    "Calms its mind. Raises the user's Sp. Atk and Sp. Def.",
  ビルドアップ:
    "\
Bulk Up",
  "きんにくを ふくらませる。じぶんの こうげきと ぼうぎょが あがる。":
    "Bulks up its muscles. Raises the user's Attack and Defense.",
  からをやぶる: "Shell Smash",
  "からを やぶって みがるに なる。こうげき・とくこう・すばやさが ぐーんと あがるが、ぼうぎょと とくぼうが さがる。":
    "Breaks its shell. Sharply raises\
 Attack, Sp. Atk, and Speed, but lowers Defense and Sp. Def.",
  こうそくいどう: "Agility",
  "からだの ちからを ぬいて すばやく うごく。すばやさが ぐーんと あがる。":
    "Relaxes and lightens its body. Sharply raises Speed.",
  ちょうのまい: "Quiver Dance",
  "かろやかに まう。じぶんの とくこう・とくぼう・すばやさが あがる。":
    "A light, mys\
tic dance. Raises the user's Sp. Atk, Sp. Def, and Speed.",
  コットンガード: "Cotton Guard",
  "わたで からだを つつむ。ぼうぎょが ぐぐーんと あがる。":
    "Wraps itself in cotton. Drastically raises Defense.",
  ほのおのまい: "Flame Dance",
  "【オリジナル】ほのおを まとって おどる。じぶんの こうげきと すばやさが あがる。":
    "[Original] Danc\
es wrapped in flames. Raises the user's Attack and Speed.",
  つめとぎ: "Hone Claws",
  "ツメを といで するどく する。こうげきと めいちゅうりつが あがる。":
    "Sharpens its claws. Raises Attack and accuracy.",
  のろい: "Curse",
  "うごきを おそくする かわりに、こうげきと ぼうぎょが あがる。":
    "Lowers Speed but raises Attack and Defense.",
  じこさいせい:
    "\
Recover",
  "さいだいHPの はんぶんを かいふくする。": "Restores half of max HP.",
  つきのひかり: "Moonlight",
  "つきの ひかりで さいだいHPの はんぶんを かいふく。まんげつなら 2/3、ほかの てんきなら 1/4。":
    "Restores half of max HP with moonlight. 2/3 under a full moon, 1/4 in other weather.",
  ねがいごと: "Wish",
  "つぎの ターンの おわりに、その とき 場に いる みかたの H\
Pを さいだいHPの はんぶん かいふくする。":
    "At the end of next turn, restores half of the user's max HP to whichever ally is on the field.",
  ちからをすいとる: "Strength Sap",
  "あいての こうげきの ちからの ぶんだけ HPを かいふくし、あいての こうげきを さげる。":
    "Restores HP equal to the foe's Attack stat, then lowers its Attack.",
  いたみわけ:
    "\
Pain Split",
  "じぶんと あいての HPを たして、はんぶんずつに わける。":
    "Adds the user's and the foe's HP and splits it evenly.",
  へびにらみ: "Glare",
  "こわい めで にらんで あいてを まひさせる。": "A terrifying glare that paralyzes the foe.",
  あくび: "Yawn",
  "おおきな あくびを して ねむけを さそう。つぎの ターンの おわりに あいては ねむる。":
    "\
A big yawn that makes the foe drowsy. It falls asleep at the end of next turn.",
  どくのこな: "Poison Powder",
  "どくの こなを ふりかけて どくに する。くさタイプには きかない。":
    "Scatters toxic powder that poisons the foe. Doesn't affect Grass types.",
  にらみつける: "Leer",
  "するどい めつきで にらむ。あいての ぼうぎょを さげる。":
    "An intimid\
ating leer. Lowers the foe's Defense.",
  いやなおと: "Screech",
  "みみを ふさぎたくなる おとを だす。あいての ぼうぎょを がくっと さげる。":
    "An earsplitting screech. Harshly lowers the foe's Defense.",
  こわいかお: "Scary Face",
  "こわい かおで おどかす。あいての すばやさを がくっと さげる。":
    "Frightens the foe with a scary face. Harshly\
 lowers its Speed.",
  あまえる: "Charm",
  "かわいく あまえて ゆだんさせる。あいての こうげきを がくっと さげる。":
    "Charms the foe into dropping its guard. Harshly lowers its Attack.",
  おきみやげ: "Memento",
  "じぶんは たおれる かわりに、あいての こうげきと とくこうを がくっと さげる。":
    "The user faints, but harshly lowers the foe's\
 Attack and Sp. Atk.",
  リフレクター: "Reflect",
  "5ターンの あいだ、みかたが うける ぶつりわざの ダメージを はんぶんに する。":
    "Halves damage your side takes from physical moves for 5 turns.",
  ひかりのかべ: "Light Screen",
  "5ターンの あいだ、みかたが うける とくしゅわざの ダメージを はんぶんに する。":
    "Halves damage your sid\
e takes from special moves for 5 turns.",
  オーロラベール: "Aurora Veil",
  "ゆきの ときだけ つかえる。5ターンの あいだ、みかたが うける ダメージを はんぶんに する。":
    "Only works in snow. Halves damage your side takes for 5 turns.",
  おいかぜ: "Tailwind",
  "4ターンの あいだ、みかたの すばやさが 2ばいに なる。":
    "Doubles your side's Spee\
d for 4 turns.",
  トリックルーム: "Trick Room",
  "5ターンの あいだ、おそい ほうから さきに うごく。もういちど つかうと もとに もどる。":
    "For 5 turns, slower bromon move first. Using it again ends it.",
  まきびし: "Spikes",
  "あいての あしもとに まきびしを まく（3かいまで）。こうたいで でてきた あいてに 1/8・1/6・1/4の ダメージ。":
    "\
Scatters spikes on the foe's side (up to 3 layers). Foes that switch in take 1/8, 1/6, or 1/4 damage.",
  きりばらい: "Defog",
  "つよい かぜで、おたがいの ステルスロック・まきびしと、あいての かべを ふきとばす。あいての かいひりつも さげる。":
    "A strong wind blows away Stealth Rock and Spikes on both sides and the foe's screens. Also lowers the fo\
e's evasion.",
  ほえる: "Roar",
  "おおきな こえで おどかして、あいてを ひかえの ブロモンと むりやり こうたいさせる。かならず さいごに うごく。":
    "A scary roar that forces the foe to switch with a random benched bromon. Always moves last.",
  ふきとばし: "Whirlwind",
  "あいてを ふきとばして、ひかえの ブロモンと むりやり こうたいさせる。かならず さいごに うごく。":
    "\
Blows the foe away, forcing it to switch with a benched bromon. Always moves last.",
  くろいまなざし: "Mean Look",
  "くろい まなざしで じっと みつめる。あいては こうたい できなくなる。":
    "Pins the foe with a dark stare. It can no longer switch out.",
  みちづれ: "Destiny Bond",
  "つぎに うごくまでに あいての こうげきで たおれると、あいても いっしょに たおす。":
    "\
If the user is knocked out by the foe before its next move, the foe faints too.",
  はらだいこ: "Belly Drum",
  "HPを はんぶん けずって、こうげきを さいだいまで あげる。":
    "Cuts its HP in half to max out its Attack.",
  "まきびしが {0}を きずつけた！": "{0} was hurt by the spikes!",
  "{0}は ねがいごとを した！": "{0} made a wish!",
  "{0}は たいりょくを けずって こうげきを さいだいまで\
 あげた！": "{0} cut its own HP and maximized its Attack!",
  "{0}は あいてを みちづれに しようと している！":
    "{0} is hoping to take its attacker down with it!",
  "みかたの あしもとに まきびしが ちらばった！": "Spikes were scattered around your team's feet!",
  "あいての あしもとに まきびしが ちらばった！":
    "Spikes were scattered around the foe's\
 feet!",
  "まわりの ものを ぜんぶ ふきとばした！": "Everything around was blown away!",
  "おどろいて にげだした": "fled in fear",
  ふきとばされた: "was blown away",
  "{0}は {1}！": "{0} {1}!",
  "おたがいの たいりょくを わけあった！": "The battlers shared their pain!",
  "{0}は ねむけを さそわれた！": "{0} grew drowsy!",
  "みかたは ぶつりこうげきに つよく なった！":
    "\
Reflect made your team stronger against physical moves!",
  "あいては ぶつりこうげきに つよく なった！":
    "Reflect made the foe's team stronger against physical moves!",
  "みかたの リフレクターが きえた！": "Your team's Reflect wore off!",
  "あいての リフレクターが きえた！": "The foe's Reflect wore off!",
  "みかたは とくしゅこうげきに つよく なった！":
    "\
Light Screen made your team stronger against special moves!",
  "あいては とくしゅこうげきに つよく なった！":
    "Light Screen made the foe's team stronger against special moves!",
  "みかたの ひかりのかべが きえた！": "Your team's Light Screen wore off!",
  "あいての ひかりのかべが きえた！": "The foe's Light Screen wore off!",
  "オーロラベールが みかたを まもる！":
    "\
Aurora Veil protects your team!",
  "オーロラベールが あいてを まもる！": "Aurora Veil protects the foe's team!",
  "みかたの オーロラベールが きえた！": "Your team's Aurora Veil wore off!",
  "あいての オーロラベールが きえた！": "The foe's Aurora Veil wore off!",
  "みかたの うしろから おいかぜが ふきはじめた！":
    "A tailwind blew from behind y\
our team!",
  "あいての うしろから おいかぜが ふきはじめた！": "A tailwind blew from behind the foe's team!",
  "みかたの おいかぜが やんだ！": "Your team's tailwind petered out!",
  "あいての おいかぜが やんだ！": "The foe's tailwind petered out!",
  "ゆがんだ じくうが もとに もどった！": "The twisted dimensions returned to normal!",
  "{0}は じくうを ゆがめた！":
    "\
{0} twisted the dimensions!",
  "{0}の ねがいごとが かなった！": "{0}'s wish came true!",
  じぶん: "You",
  あいて: "Foe",
  ステロ: "Rocks",
  "まきびし{0}": "Spikes{0}",
  "トリックルーム{0}": "Trick Room {0}",
  "{0}は あいてを みちづれに した！": "{0} took its attacker down with it!",
  "じこさいせい あくび": "Recover + Yawn",
  "かべ はり": "Screen setter",
  "おいかぜ サポート":
    "\
Tailwind support",
  ちいさくなる: "Minimize",
  "からだを ちぢめて こうげきを あたりにくく する。かいひりつが ぐーんと あがる。":
    "Shrinks its body to dodge attacks. Sharply raises evasion.",
  かたくなる: "Harden",
  "からだに ちからを こめて かたく する。ぼうぎょが あがる。": "Stiffens its body. Raises Defense.",
  ドわすれ: "Amnesia",
  "あた\
まを からっぽに して わすれる。とくぼうが ぐーんと あがる。":
    "Empties its mind and forgets its worries. Sharply raises Sp. Def.",
  せいちょう: "Growth",
  "からだを おおきく する。こうげきと とくこうが あがる。かいせいなら ぐーんと あがる。":
    "Grows its body. Raises Attack and Sp. Atk, sharply in sun.",
  ふるいたてる: "Work Up",
  "じぶ\
んを ふるいたたせる。こうげきと とくこうが あがる。": "Rouses itself. Raises Attack and Sp. Atk.",
  とぐろをまく: "Coil",
  "まるくなって しゅうちゅうする。こうげき・ぼうぎょ・めいちゅうりつが あがる。":
    "Coils up and concentrates. Raises Attack, Defense, and accuracy.",
  たくわえる: "Stockpile",
  "ちからを たくわえる。ぼうぎょと とくぼうが あがる。":
    "\
Stockpiles power. Raises Defense and Sp. Def.",
  なまける: "Slack Off",
  "なまけて やすむ。さいだいHPの はんぶんを かいふくする。":
    "Slacks off and rests. Restores half of max HP.",
  タマゴうみ: "Soft-Boiled",
  "えいようの ある タマゴで さいだいHPの はんぶんを かいふくする。":
    "A nutritious egg that restores half of max HP.",
  あさのひざし:
    "Mor\
ning Sun",
  "あさひを あびて さいだいHPの はんぶんを かいふく。かいせいなら 2/3、ほかの てんきなら 1/4。":
    "Restores half of max HP with morning light. 2/3 in sun, 1/4 in other weather.",
  こらえる: "Endure",
  "その ターンは どんな こうげきを うけても HPが 1 のこる。れんぞくで つかうと しっぱいしやすい。":
    "Survives any atta\
ck this turn with at least 1 HP. Likely to fail if used in a row.",
  うたう: "Sing",
  "ここちよい うたで あいてを ねむらせる。": "A soothing song that puts the foe to sleep.",
  さいみんじゅつ: "Hypnosis",
  "ふしぎな めつきで さいみんを かけて ねむらせる。": "A hypnotic gaze that puts the foe to sleep.",
  キノコのほうし: "Spore",
  "キノコの ほうしを ふりかけて かならず ねむらせる。\
くさタイプには きかない。":
    "Scatters spores that always put the foe to sleep. Doesn't affect Grass types.",
  くすぐる: "Tickle",
  "くすぐって ちからを ぬけさせる。あいての こうげきと ぼうぎょを さげる。":
    "Tickles the foe. Lowers its Attack and Defense.",
  つぶらなひとみ: "Baby-Doll Eyes",
  "うるうるの ひとみで みつめる。せんせいで あいての こうげきを さげる。":
    "\
Stares with teary eyes. Lowers the foe's Attack, striking first.",
  なみだめ: "Tearful Look",
  "なみだめで みつめて やる気を なくさせる。あいての こうげきと とくこうを さげる。":
    "A tearful look that saps the foe's will. Lowers its Attack and Sp. Atk.",
  すなかけ: "Sand Attack",
  "すなを かおに かける。あいての めいちゅうりつを さげる。":
    "\
Throws sand in the foe's face. Lowers its accuracy.",
  えんまく: "Smokescreen",
  "けむりで まわりを つつむ。あいての めいちゅうりつを さげる。":
    "Covers the area in smoke. Lowers the foe's accuracy.",
  "{0}は こらえる たいせいに はいった！": "{0} braced itself!",
  "せんしゅつ かんりょう（": "Done picking (",
  "あいて：{1}": "Foe: {1}",
  "◎ こうかばつぐん  いっち×\
1.5": "◎ super effective  STAB x1.5",
  "◎ こうかばつぐん  いっち×2": "◎ super effective  STAB x2",
  "○ こうかあり  いっち×1.5": "○ effective  STAB x1.5",
  "○ こうかあり  いっち×2": "○ effective  STAB x2",
  "△ いまひとつ  いっち×1.5": "△ not very effective  STAB x1.5",
  "△ いまひとつ  いっち×2": "△ not very effective  STAB x2",
  "× こうかなし  いっち×1.5":
    "\
x no effect  STAB x1.5",
  "× こうかなし  いっち×2": "x no effect  STAB x2",
  だいばくはつ: "Explosion",
  "まわりを まきこんで だいばくはつする。つかうと じぶんは たおれる。":
    "A huge explosion that engulfs the area. The user faints.",
  じばく: "Self-Destruct",
  "ばくはつして こうげきする。つかうと じぶんは たおれる。":
    "Explodes to attac\
k. The user faints.",
  カウンター: "Counter",
  "その ターンに うけた ぶつりわざの ダメージを 2ばいに して かえす。かならず あとから うごく。":
    "Returns double the physical damage taken this turn. Always moves last.",
  ミラーコート: "Mirror Coat",
  "その ターンに うけた とくしゅわざの ダメージを 2ばいに して かえす。かならず あとから うごく。":
    "\
Returns double the special damage taken this turn. Always moves last.",
  いかりのまえば: "Super Fang",
  "するどい まえばで かみつき、あいての のこりHPを はんぶんに する。":
    "Bites with sharp fangs, cutting the foe's HP in half.",
  がむしゃら: "Endeavor",
  "あいての HPを じぶんの のこりHPと おなじに なるまで けずる。":
    "Cuts the foe's HP down to\
 equal the user's HP.",
  まきつく: "Wrap",
  "4〜5ターン まきついて しめつける。あいては まいターン 1/8の ダメージを うけ、こうたい できない。":
    "Wraps the foe for 4-5 turns. It takes 1/8 damage each turn and can't switch.",
  ほのおのうず: "Fire Spin",
  "ほのおの うずに 4〜5ターン とじこめる。あいては まいターン 1/8の ダメージを うけ、こうたい できない。":
    "\
Traps the foe in a fiery vortex for 4-5 turns. It takes 1/8 damage each turn and can't switch.",
  すなじごく: "Sand Tomb",
  "すなの うずに 4〜5ターン とじこめる。あいては まいターン 1/8の ダメージを うけ、こうたい できない。":
    "Traps the foe in quicksand for 4-5 turns. It takes 1/8 damage each turn and can't switch.",
  じたばた: "Flail",
  "じたばた あばれる。じぶんの のこ\
りHPが すくないほど いりょくが あがる（さいだい200）。":
    "Flails about. Stronger the lower the user's HP (max 200).",
  とどめのいちげき: "Finishing Blow",
  "【オリジナル】あいての HPが はんぶんいかなら いりょくが 2ばいに なる。":
    "[Original] Double power if the foe is at half HP or less.",
  フェイント: "Feint",
  "まもっている あいての すきを つく。まもるを やぶって こ\
うげきできる。ゆうせんど+2。": "Hits a protecting foe through its guard. Priority +2.",
  れいかいショック: "Spirit Shock",
  "【オリジナル】れいかいの なみで こうげきする。とくしゅわざだが、あいての ぼうぎょで ダメージを けいさんする。":
    "[Original] Attacks with otherworldly waves. Special, but damage is calculated with the foe's Def\
ense.",
  リフレッシュ: "Refresh",
  "からだを きれいに して、まひ・やけど・どくを なおす。":
    "Cleanses its body, curing paralysis, burns, and poison.",
  いやしのすず: "Heal Bell",
  "すずの おとで みかた ぜんいんの じょうたいいじょうを なおす。":
    "A soothing bell that cures the whole team's status conditions.",
  きあいだめ: "Focus Energy",
  "ふかく い\
きを すって きあいを ためる。こうげきが きゅうしょに あたりやすく なる。":
    "Takes a deep breath to focus. Critical hits land more easily.",
  うらみ: "Spite",
  "あいてが さいごに つかった わざの PPを 4 へらす。": "Cuts 4 PP from the foe's last move.",
  "{0}の じょうたいいじょうが なおった！": "{0}'s status was cured!",
  "すずの おとが ひびきわたった！ な\
かまの じょうたいいじょうが なおった！": "A bell chimed! The team's status conditions were cured!",
  "{0}は はりきっている！": "{0} is getting pumped!",
  "{0}の まもりを やぶった！": "It broke through {0}'s protection!",
  "{0}の {1}の PPを {2} へらした！": "It reduced the PP of {0}'s {1} by {2}!",
  "{0}は {1}に とらわれた！": "{0} was trapped by {1}!",
  "{0}は \
{1}から ぬけだした！": "{0} was freed from {1}!",
  "{0}は {1}の ダメージを うけている！": "{0} is hurt by {1}!",
  "わざを クリック（1〜4キー）": "Click a move (keys 1-4)",
  "せんしゅつ：{0}たい えらんでね（クリックで えらぶ・もういちどで とりけし）":
    "Team pick: choose {0} (click to pick, click again to undo)",
  "あいての 6たい":
    "Foe's t\
eam",
  "つぎに だす ブロモンを クリック（5・6キー）": "Click your next bromon (keys 5/6)",
  "▲ まえ": "▲ Prev",
  "▼ つぎ": "▼ Next",
  "この コマンドは つかえません": "You can't use this command",
  "いまは {0}。/reg A・/reg B・/reg C で かえられます":
    "Currently {0}. Change with /reg A, /reg B, or /reg C",
  "レギュレーションが {0}（{1}）に なりました":
    "\
The regulation is now {0} ({1})",
  "{0}（{1}）　{2}": "{0} ({1})　{2}",
  "CPU 木": "CPU Wood",
  "CPU 石": "CPU Stone",
  "CPU 鉄": "CPU Iron",
  "CPU 金": "CPU Gold",
  "CPU ダイヤ": "CPU Diamond",
  "CPU ムーンオーブ": "CPU Moon Orb",
};
(Object.assign(ja, {
  "もとの へやに もどる": "Back to main room",
  "  （あいてが こないときは Lキーで もとの へやへ）":
    "  (No opponent? Press L to r\
eturn to the main room)",
  "{0}の ランクマッチの へやへ いどうします…": "Moving to the {0} ranked room...",
  "フリーマッチの へやへ いどうします…": "Moving to the free match room...",
  "いまは ふつうの へやに います": "You're already in the main room",
  "しあい中は もどれません": "You can't leave during a battle",
  "もとの へやへ もどります…":
    "\
Returning to the main room...",
  "あいてを さがしています。もとの へやに もどるときは Lキー":
    "Searching for an opponent. Press L to return to the main room",
  "あいてを さがしています": "Searching for an opponent",
  とんぼがえり: "U-turn",
  ボルトチェンジ: "Volt Switch",
  クイックターン: "Flip Turn",
  すてゼリフ: "Parting Shot",
  テレポート: "Teleport",
  バトンタッチ: "Baton Pass",
  さむいギャグ: "Chilly Reception",
  ともえなげ: "Circle Throw",
  かげがくれ: "Shadow Retreat",
  つきとばし: "Shove Off",
  むれのよびごえ: "Pack Call",
  ひのこがえし: "Ember Return",
  しんがりのたて: "Rear Guard",
  "こうげきしたあと、ひかえの ブロモンと こうたいする。":
    "Attacks, then switches out with a teammate.",
  "でんきを はなっ\
て こうげきしたあと、ひかえの ブロモンと こうたいする。":
    "Attacks with an electric blast, then switches out with a teammate.",
  "こおりの うえを すべって ぶつかったあと、ひかえの ブロモンと こうたいする。":
    "Slides across ice into the foe, then switches out with a teammate.",
  "すてゼリフで あいての こうげきと とくこうを さげて、ひかえの ブロモンと こうたいする。":
    "\
Lowers the foe's Attack and Sp. Atk with a parting shot, then switches out.",
  "ひかえの ブロモンと こうたいする。かならず さいごに うごく。":
    "Switches out with a teammate. Always moves last.",
  "ひかえの ブロモンと こうたいする。のうりょくの へんかは そのまま ひきつぐ。":
    "Switches out with a teammate, passing on stat changes.",
  "さむい ギャグで 5\
ターン ゆきを ふらせてから、ひかえの ブロモンと こうたいする。":
    "Tells a chilly joke that makes it snow for 5 turns, then switches out.",
  "あいてを なげとばして、ひかえの ブロモンと むりやり こうたいさせる。かならず さいごに うごく。":
    "Throws the foe and forces it to switch out. Always moves last.",
  "【オリジナル】かげから こうげきして そのまま かげに\
 きえ、ひかえの ブロモンと こうたいする。":
    "[Original] Strikes from the shadows, vanishes, and switches out with a teammate.",
  "【オリジナル】おもい からだで おしだして、あいてを ひかえの ブロモンと こうたいさせる。かならず さいごに うごく。":
    "[Original] Shoves the foe out with its heavy body, forcing a switch. Always moves las\
t.",
  "【オリジナル】なかまを よんで こうたいする。でてきた なかまは さいだいHPの 1/4 かいふくする。":
    "[Original] Calls a packmate to switch in. The incoming Bromon heals 1/4 of its max HP.",
  "【オリジナル】ひのこを まきながら さがり、ひかえの ブロモンと こうたいする。10%で やけど。":
    "[Original] Scatters embers while re\
treating, then switches out. 10% burn.",
  "【オリジナル】たてを かまえて さがる。でてきた なかまの ぼうぎょと とくぼうが あがる。かならず さいごに うごく。":
    "[Original] Retreats behind its shield. The incoming Bromon's Defense and Sp. Def rise. Always moves last.",
  "{0}は もどってきた！": "{0} came back!",
  "あいての {0}は もどっていった！":
    "\
The foe's {0} went back!",
  "{0}は ふっとばされて ひっこんだ！": "{0} was knocked back to its team!",
  "{0}は のうりょくの へんかを ひきついだ！": "{0} inherited the stat changes!",
  "{0}は なかまの こえで げんきが でた！": "{0} was cheered by its packmate!",
  "{0}は さむい ギャグを いった！": "{0} told a chilly joke!",
  "こうたいさきを えらんでね":
    "\
Choose who to switch in",
  "したの みどりの ボタンから えらんでね。ほかの わざを おすと やめる":
    "Pick from the green buttons below. Choose another move to cancel.",
  こうたいさき: "Switch to",
  "ほうこくを やめました": "Report cancelled",
  "かんせん中は かんきゃくせきから でられません": "You can't leave the stands while watching",
  "ふぐあい ほうこく：お\
きたことを チャットに うって Enter（ほかの 人には 見えません）。やめるときは もういちど ボタン":
    "Bug report: type what happened in chat and press Enter (others can't see it). Press the button again to cancel.",
  "ふぐあい ほうこく：": "Bug report: ",
  "チャットに ないようを うって Enter（ほかの 人には 見えません）":
    "Type it in \
chat and press Enter (others can't see it)",
  "みじかすぎます。もう すこし くわしく かいてね": "Too short. Please add a little more detail.",
  "すこし まってから もういちど おくってね": "Please wait a moment before sending again.",
  "ほうこく ありがとう！ かんりしゃに とどけました":
    "Thanks for the report! It was sent to the admin.",
  "ふぐあい ほうこく":
    "\
Bug Report",
  タイプあいしょう: "Type Matchups",
  ブロモン: "Bromon",
  わざ: "Moves",
  とくせい: "Ability",
  "てんき・じょうたい": "Weather & Status",
  "バトルの きほん": "Battle Basics",
  かいせい: "Sun",
  ゆき: "Snow",
  すなあらし: "Sandstorm",
  まんげつ: "Full Moon",
  "にほんばれ・とくせい ひでり で 5ターン。ほのおわざが 1.3ばい。こうごうせいなどの かいふくが ふえる。":
    "\
5 turns from Sunny Day or the Drought ability. Fire moves get 1.3x power. Synthesis and similar moves heal more.",
  "ゆきげしき・とくせい ゆきふらし で 5ターン。こおりわざが 1.3ばい。ふぶきが かならず あたる。":
    "5 turns from Snowscape or the Snow Warning ability. Ice moves get 1.3x power. Blizzard never misses.",
  "すなあらし・とくせい すなおこし で 5ターン。いわわざが 1.2ばい。いわ・ゴースト いが\
いは まいターン 1/16の ダメージ。":
    "5 turns from Sandstorm or the Sand Stream ability. Rock moves get 1.2x power. All but Rock and Ghost types lose 1/16 of max HP each turn.",
  "とくせい つきのしゅごしゃ で 3ターン。あくわざが 1.5ばい。つきのひかりの かいふくが ふえる。":
    "3 turns from the Moon Guard ability. Dark moves get 1.5x power. Moonlight h\
eals more.",
  やけど: "Burn",
  まひ: "Paralysis",
  どく: "Poison",
  ねむり: "Sleep",
  こおり: "Ice",
  ひるみ: "Flinch",
  "まいターン さいだいHPの 1/16の ダメージ。ぶつりわざの ダメージが はんぶんに なる。ほのおタイプは ならない。":
    "Lose 1/16 of max HP each turn. Physical moves deal half damage. Fire types are immune.",
  "すばやさが はんぶんに なり、25%で しびれて うごけない。":
    "\
Speed is halved, and 25% of the time it can't move.",
  "まいターン さいだいHPの 1/8の ダメージ。はがねタイプは ならない。":
    "Lose 1/8 of max HP each turn. Steel types are immune.",
  "1〜3ターン わざが だせない。めが さめると うごける。":
    "Can't move for 1-3 turns, then wakes up.",
  "わざが だせない。まいターン 20%で とける。ほのおわざを うけても とける。こおりタイプは ならない。":
    "\
Can't move. 20% chance to thaw each turn; being hit by a Fire move also thaws it. Ice types are immune.",
  "そのターンだけ わざが だせない。あいてより さきに うごく わざで おこる。":
    "Can't move that turn only. Caused by moves that hit before the target acts.",
  "6たい 見せあい": "Team Preview",
  "ターンの ながれ": "Turn Order",
  "タイプ いっち":
    "Same-Type \
Bonus",
  "ぶつり・とくしゅ・へんか": "Physical / Special / Status",
  せんせいわざ: "Priority Moves",
  きゅうしょ: "Critical Hits",
  "のうりょくの ランク": "Stat Stages",
  しゅぞくち: "Base Stats",
  のうりょくポイント: "Stat Points",
  せいかく: "Nature",
  "ひんしと こうたい": "Fainting & Switching",
  "おたがいの 6たいを 見てから、たたかう 3たいを えらぶ。さいしょに えらんだ 1たいが せんとうに でる。":
    "\
Both sides see each other's 6, then pick 3 to battle. The first one picked leads.",
  "まいターン わざか こうたいを えらぶ。こうたいが さきで、つぎに すばやさの たかい じゅんに わざを だす。":
    "Each turn, choose a move or a switch. Switches go first, then moves in order of Speed.",
  "ばつぐんは 2ばい、いまひとつは 0.5ばい、きかないと 0。2つの タイプは かけざん（4ばいも ある）。":
    "\
Super effective is 2x, not very effective 0.5x, no effect 0. Two types multiply (up to 4x).",
  "じぶんと おなじ タイプの わざは いりょく 1.5ばい（てきおうりょくなら 2ばい）。":
    "Moves matching the user's type get 1.5x power (2x with Adaptability).",
  "ぶつりは こうげき と ぼうぎょ、とくしゅは とくこう と とくぼうで ダメージが きまる。へんかわざは ダメージなし。":
    "\
Physical moves use Attack vs Defense; special moves use Sp. Atk vs Sp. Def. Status moves deal no damage.",
  "でんこうせっか などは すばやさに かんけいなく さきに うごける。":
    "Moves like Quick Attack go first regardless of Speed.",
  "ときどき きゅうしょに あたり、ダメージが 1.5ばい。あいての かべは むしする。":
    "Sometimes lands a critical hi\
t for 1.5x damage, ignoring the foe's screens.",
  "つるぎのまい などで のうりょくが -6〜+6だんかい かわる。こうたいすると もとに もどる。":
    "Moves like Swords Dance change stats from -6 to +6 stages. They reset on switching out.",
  "ブロモンごとに きまった つよさ。ずかんの「ブロモン」で 見られる。":
    "Each Bromon's fixed base strength. \
See the Bromon tab.",
  "トレーニングで ごうけい 66、1つ 32まで ふりわけて のうりょくを のばせる。":
    "In Training, spread up to 66 points (max 32 per stat) to raise stats.",
  "1つの のうりょくが 1.1ばい、べつの 1つが 0.9ばいに なる。トレーニングで かえられる。":
    "Raises one stat by 10% and lowers another by 10%. Change it in Training.",
  "ひん\
しに なったら つぎの ブロモンを えらぶ。3たい ぜんぶ たおれたら まけ。":
    "When one faints, pick the next. You lose when all 3 faint.",
  てんき: "Weather",
  じょうたいいじょう: "Status Conditions",
  "ばの こうか": "Field Effects",
  "こうげき ↓": "Attacking ↓",
  "うける →": "Defending →",
  "こうげき するとき": "When attacking",
  "うける とき":
    "W\
hen defending",
  よわい: "Weak to",
  つよい: "Resists",
  むこう: "Immune to",
  タイプに: "Point at",
  マウスを: "a type",
  あわせてね: "to see more",
  "◎ 2ばい": "◎ 2x",
  "△ 0.5ばい": "△ 0.5x",
  "× 0ばい": "× 0x",
  "なにもなし 1ばい": "Blank: 1x",
  "◎ 2ばい  △ 0.5ばい  × きかない  なにもなし 1ばい（2つの タイプは かけざん）":
    "◎ 2x   △ 0.5x   × no effect\
   blank 1x   (two types multiply)",
  とじる: "Close",
  "◀ まえ": "◀ Prev",
  "つぎ ▶": "Next ▶",
  ごうけい: "Total",
  "わざの れい：": "Sample moves: ",
  いりょく: "Power",
  めいちゅう: "Acc.",
  HP: "HP",
  "この タイプの わざは まだ ないよ": "No moves of this type yet",
  "もっている ブロモン：": "Bromon with it: ",
  ずかん: "Guide",
  "タイプあいしょう・ブロモン・わざ・とくせい・てんき・バトルの きほんを し\
らべる": "Look up type matchups, Bromon, moves, abilities, weather and battle basics",
  "とくせいを {0}に かえた！": "Ability changed to {0}!",
  "{0}の とくせい": "{0}'s abilities",
  "（いまの とくせい）": " (current)",
  "（いま）": " (current)",
  "（この ブロモンの とくせいは 1つだけ）": "(This Bromon has only one ability)",
  "クリックで とくせいの いちらんを ひらく":
    "\
Click to see all abilities",
  "とくせいを クリックで けってい（むらさき ＝ いまの とくせい）　X もどる":
    "Click an ability to set it (purple = current)   X Back",
  "たたかう ブロモンを": "Choose your Bromon",
  "{0}たい えらんでください": "Pick {0} to battle",
  "じぶんが ゆうりな あいて": "Foes you're strong against",
  "じぶんが ふりな あいて":
    "\
Foes you're weak against",
  "えらんだ みんなが ふりな あいて": "Foes all your picks are weak to",
  "{0} から 見た あいしょう": "Matchups for {0}",
  "けってい ずみ": "Locked in",
  "{0}/{1}  これで けってい！": "{0}/{1}  Lock in!",
  "{0}/{1}  せんしゅつ かんりょう": "{0}/{1}  Confirm team",
  "あいて：けってい ずみ": "Foe: locked in",
  "あいて：えらんでいる…":
    "\
Foe: choosing…",
  "CPU：じゅんび OK": "CPU: ready",
  "CPU（{0}）": "CPU ({0})",
  へんかわざ: "Status",
  こうかばつぐん: "super effective",
  こうかあり: "effective",
  "こうたい できない": "Can't switch",
  "こうたい  {0}": "Switch  {0}",
  "こうたい できない  {0}": "Can't switch  {0}",
  "つぎの ブロモンを えらんでね": "Choose your next Bromon",
  "HP {0}/{1}  {2}":
    "HP {0}\
/{1}  {2}",
  ひんし: "Fainted",
  CPUバトル: "CPU Battle",
  シングルバトル: "Single Battle",
  "{0}　シングルバトル": "{0}  Single Battle",
  "たいせん じゅんびちゅう  {0}": "Preparing for battle  {0}",
  "あいてを まっています": "Waiting for opponent",
  バトル: "Battle",
}),
  Object.assign(ja, {
    さくらんぼ: "Cherry",
    りんご: "Apple",
    くさったにく: "Rotten Flesh",
    てつのむねあて: "Iron Chestplate",
    かたいダイヤ: "Hard Diamond",
    ごつごつメット: "Rugged Helmet",
    牛乳: "Milk",
    しろいブロック: "White Block",
    あつぞこブーツ: "Thick-Soled Boots",
    すなけむり: "Sand Veil Dust",
    ナイトのけん: "Knight Sword",
    ムーンストーン: "Moonstone",
    かぜきりのや: "Wind Arrow",
    きんのけん: "Gold Sword",
    たつじんのけん:
      "\
Expert Sword",
    カエデのまるた: "Maple Log",
    ひのたま: "Fireball",
    せんせいのつるぎ: "Swift Sword",
    いしのおの: "Stone Axe",
    こがねのコイン: "Gold Coin",
    じゅくしたココナッツ: "Ripe Coconut",
    こおりのたま: "Iceball",
    こむぎ: "Wheat",
    たいまつ: "Torch",
    ゆきだま: "Snowball",
    カエデのは: "Maple Leaves",
    こいし: "Pebble",
    てつのぼう: "Iron Bar",
    こくようせき: "Obsidian",
    ほね: "Bone",
    ムーンストーンオーブ: "Moonstone Orb",
    てんきのいし: "Weather Stone",
    ガラスのかけら: "Glass Shard",
    どくのくすり: "Poison Potion",
    マグマ: "Magma",
    "かいふく・まもり": "Recovery / Defense",
    こうげき: "Attack",
    タイプ: "Type",
    "てんき・その他": "Weather / Other",
    すべて: "All",
    "まいターン さいだいHPの 1/16 かいふくする。":
      "\
Restores 1/16 of max HP every turn.",
    "HPが はんぶん いかに なると 1かいだけ さいだいHPの 1/4 かいふくする。":
      "Once, restores 1/4 of max HP when HP falls to half or less.",
    "ゴースト・あくタイプは まいターン 1/16 かいふく。それ いがいは まいターン 1/8の ダメージ。":
      "Ghost and Dark types restore 1/16 each turn. Others take 1/8 damage ea\
ch turn.",
    "とくぼうが 1.5ばい。そのかわり へんかわざが だせない。":
      "Sp. Def x1.5, but the holder can't use status moves.",
    "HPが まんたんの とき、いちげきで たおされずに HP1で のこる（1かいだけ）。":
      "At full HP, survives a knockout hit with 1 HP (once).",
    "ふれる わざを うけると、あいてに さいだいHPの 1/6の ダメージ。":
      "\
Attackers using contact moves lose 1/6 of their max HP.",
    "じょうたいいじょうに なると 1かいだけ すぐに なおす。":
      "Once, instantly cures a status condition.",
    "あいてに のうりょくを さげられると 1かいだけ もとに もどす。":
      "Once, restores stats lowered by the foe.",
    "ステルスロックと まきびしの ダメージを うけない。":
      "Prevents d\
amage from Stealth Rock and Spikes.",
    "あいての わざの めいちゅうりつが 0.9ばいに なる。": "Foe's moves have x0.9 accuracy.",
    "こうげきが 1.5ばい。そのかわり さいしょに だした わざしか だせなくなる（こうたいで もとに もどる）。":
      "Attack x1.5, but locks the holder into its first move (until it switches out).",
    "とくこうが 1.5ばい。そのかわり さいしょに だし\
た わざしか だせなくなる（こうたいで もとに もどる）。":
      "Sp. Atk x1.5, but locks the holder into its first move (until it switches out).",
    "すばやさが 1.5ばい。そのかわり さいしょに だした わざしか だせなくなる（こうたいで もとに もどる）。":
      "Speed x1.5, but locks the holder into its first move (until it switches out).",
    "わざの いりょく\
が 1.3ばい。こうげきする たびに さいだいHPの 1/10を うしなう。":
      "Moves get x1.3 power, but the holder loses 1/10 of max HP per attack.",
    "こうかばつぐんの わざの いりょくが 1.2ばい。": "Super-effective moves get x1.2 power.",
    "ぶつりわざの いりょくが 1.1ばい。": "Physical moves get x1.1 power.",
    "とくしゅわざの いりょくが 1.1ばい。":
      "\
Special moves get x1.1 power.",
    "20%で、おなじ ゆうせんどの なかで いちばん さきに うごける。":
      "20% chance to move first within its priority bracket.",
    "こうげきわざに 10%で あいてを ひるませる こうかが つく。": "Attacks gain a 10% flinch chance.",
    "あたえた ダメージの 1/8 かいふくする。": "Restores 1/8 of the damage dealt.",
    "HPが 1/4 いかに\
 なると 1かいだけ すばやさが あがる。": "Once, raises Speed when HP falls to 1/4 or less.",
    "こうかばつぐんの わざを うけると 1かいだけ こうげきと とくこうが ぐーんと あがる。":
      "Once, sharply raises Attack and Sp. Atk when hit by a super-effective move.",
    "じぶんで おこした まんげつが 5ターン つづく。":
      "Full moon set by the hold\
er lasts 5 turns.",
    "じぶんで おこした かいせい・ゆき・すなあらしが 8ターン つづく。":
      "Sun, snow and sandstorm set by the holder last 8 turns.",
    "じぶんの リフレクター・ひかりのかべ・オーロラベールが 8ターン つづく。":
      "The holder's Reflect, Light Screen and Aurora Veil last 8 turns.",
    "ターンの おわりに じぶんが どくに なる。":
      "\
Poisons the holder at the end of the turn.",
    "ターンの おわりに じぶんが やけどに なる。": "Burns the holder at the end of the turn.",
    "{0}タイプの わざの いりょくが 1.2ばい。": "{0}-type moves get x1.2 power.",
    "{0}は りんごを たべて かいふくした！": "{0} ate its Apple and recovered!",
    "{0}は じゅくしたココナッツを たべた！": "{0} ate its Ripe Coconut!",
    "{0}は さくらんぼで すこし かいふくした！": "{0} restored a little HP with its Cherry!",
    "{0}は くさったにくで かいふくした！": "{0} recovered with its Rotten Flesh!",
    "{0}は くさったにくで ダメージを うけた！": "{0} was hurt by its Rotten Flesh!",
    "{0}の {1}が はたらいた！": "{0}'s {1} activated!",
    "{0}は せんせいのつるぎで すばやく うごいた！":
      "\
{0} moved quickly thanks to its Swift Sword!",
    "{0}は てつのむねあての せいで へんかわざが だせない！":
      "{0} can't use status moves because of its Iron Chestplate!",
    "{0}は かたいダイヤで もちこたえた！": "{0} hung on using its Hard Diamond!",
    "{0}は ごつごつメットで きずついた！": "{0} was hurt by the Rugged Helmet!",
    "{0}は こがねのコインで すこし かいふくした！":
      "\
{0} restored a little HP with its Gold Coin!",
    "{0}は きんのけんで いのちを けずった！": "{0} lost some HP to its Gold Sword!",
    "{0}の こおりのたまが はじけた！": "{0}'s Iceball burst!",
    "{0}は 牛乳で {1}を なおした！": "{0} cured its {1} with its Milk!",
    "{0}は しろいブロックで のうりょくを もとに もどした！":
      "{0} restor\
ed its stats with its White Block!",
    "てつのむねあてで へんかわざが だせない！": "The Iron Chestplate prevents status moves!",
    "{0}で {1}しか だせない！": "Because of {0}, only {1} can be used!",
    "{0}の かち！": "Winner: {0}!",
    "{0}の かち": "{0} wins",
    "YOU WIN!  {0}の かち！": "YOU WIN!  {0} wins!",
    "YOU LOSE...  {0}の かち": "YOU LOSE...  {0} wins",
    "{0}の かち！ {1}に かっ\
た！": "Winner: {0}! You beat {1}!",
    "こうさんした...  {0}の かち": "You forfeited...  {0} wins",
    "はんていで まけてしまった...  {0}の かち": "Lost on judgment...  {0} wins",
    "てもちの ブロモンが ぜんぶ たおれてしまった...  {0}の かち":
      "All your Bromon fainted...  {0} wins",
    "{0} vs {1}：{2}の かち！": "{0} vs {1}: {2} wins!",
    "{0}ばん {1}：{2} vs {3}":
      "\
No.{0} {1}: {2} vs {3}",
    ショップ: "Shop",
    もちもの: "Items",
    "コイン ": "Coins ",
    かう: "Buy",
    "かう（{0}コイン）": "Buy ({0} coins)",
    もたせる: "Give",
    はずす: "Remove",
    もどる: "Back",
    "    {0}コイン  もち{1}": "    {0} coins  own {1}",
    "    のこり {0}/{1}": "    free {0}/{1}",
    "    のこり {0}/{1}  もっている": "    free {0}/{1}  held",
    "   {0}   {1}コイン   もっている かず {2}":
      "\
   {0}   {1} coins   owned {2}",
    "もたせている：": "Held by: ",
    "まだ だれも もっていない": "Nobody holds this yet",
    "もたせる もちものを えらんでね": "Choose an item to give",
    "かう もちものを えらんでね": "Choose an item to buy",
    "   いま：{0}": "   Now: {0}",
    なし: "None",
    "この しゅるいの もちものを もっていないよ（ショップで かえる）":
      "\
You have no items of this kind (buy them at the Shop)",
    "コインが たりません（{0}コイン ひつよう）": "Not enough coins ({0} needed)",
    "{0}を かった！（のこり {1}コイン）": "Bought {0}! ({1} coins left)",
    "{0}の {1}を はずした": "Removed {0}'s {1}",
    "{0}から {1}を うつした": "Moved {1} from {0}",
    "{0}に {1}を もたせた！": "Gave {1} to {0}!",
    "コインで もちものを かう（もた\
せるのは ボックスで）": "Buy items with coins (give them in the Box)",
    "もちもの：{0}": "Item: {0}",
    "なし（みぎしたの「もちもの」で もたせる）": "None (use the Items button at the bottom right)",
    "パーティに おなじ もちものは 1つまで：{0}の {1}を はずした":
      "Only one of each item per party: removed {1} from {0}",
    "{0}は {1}の {2}を はたきおとした！":
      "\
{0} knocked off {1}'s {2}!",
    "あいてが もちものを もっていると いりょく 1.5ばい。あてると その バトルの あいだ もちものを はたきおとす。":
      "1.5x power if the foe holds an item. On hit, knocks the item away for the rest of the battle.",
    スカウトちゅう: "Scouting",
    "あたらしく なかまに なった！（ボックスに いれたよ）":
      "A new pa\
rtner joined! (Sent to your Box)",
    "まだ もっていない ブロモンが": "A Bromon you don't have yet",
    "ランダムで 1たい なかまに なる！": "will randomly join you!",
    "もっている ブロモンは でないよ": "Bromon you already have won't appear",
    "でる かくりつ（いま）": "Current odds",
    "のこり {0}/{1}": "Left {0}/{1}",
    コンプ: "Done",
    "1かい {0}コイン":
      "{0} co\
ins per scout",
    "ぜんぶ そろった！": "Collection complete!",
    "スカウトする（{0}コイン）": "Scout ({0} coins)",
    "もっている ブロモン {0}/{1}": "Bromon owned {0}/{1}",
    "もう ぜんぶの ブロモンを もっているよ！": "You already have every Bromon!",
    "{0}が なかまに なった！": "{0} joined you!",
    "スカウト：{0}（{1}）が なかまに なった！":
      "Scout: \
{0} ({1}) joined you!",
    "コインで まだ もっていない ブロモンを スカウトする":
      "Use coins to scout a Bromon you don't have yet",
    "さいしょの なかま：{0}（スカウトで なかまを ふやそう）":
      "Your first partners: {0} (Scout to get more!)",
    ランキング: "Ranking",
    RPランキング: "RP Ranking",
    "ブロモン しようりつ": "Bromon Usage",
    "RPランキングと、ブロモン・わざ・もち\
もの・とくせいの しようりつを 見る":
      "See the RP ranking and usage of Bromon, moves, items and abilities",
    "RP {0}（{1}）": "RP {0} ({1})",
    "まだ きろくが ありません（ランクマッチを すると のる）":
      "No records yet (play ranked matches to appear)",
    "あなたは {0}位（{1}人ちゅう）": "You are #{0} (of {1} players)",
    "あなたは まだ のっていません（ランクマッチを すると のる）":
      "\
You're not ranked yet (play ranked matches to appear)",
    "ほかの へやの プレイヤーと おなじ へやに なると きろくが ふえていきます":
      "Records grow as you meet players from other rooms",
    "いま あつまっている きろく：{0}人": "Records collected: {0} players",
    "{0}人が つかった（{1}人ちゅう）": "Used by {0} of {1} players",
    "ブロモンを えらぶと わざ・もちもの・とくせいの しよう\
りつが 見られる": "Pick a Bromon to see its move, item and ability usage",
    "わざ：": "Moves: ",
    "もちもの：": "Items: ",
    "とくせい：": "Abilities: ",
    "せいかく：": "Natures: ",
    "ぜんぶの ブロモンを もつように しました": "You now own every Bromon",
    "もっている ブロモンを さいしょの 6たいに もどしました：{0}":
      "Reset your Bromon to 6 starters: {\
0}",
    "チュートリアル 1/8：チームを えらぼう": "Tutorial 1/8: Pick your team",
    "6たいの なかから バトルに だす 3たいを えらぼう。":
      "Choose 3 of your 6 Bromon to send into battle.",
    "右の あいての よこに ある ▲は ゆうり、▼は ふり、－は ふつう。":
      "Next to each foe on the right: ▲ = advantage, ▼ = disadvantage, － = neutral.",
    "3たい えらん\
だら「けってい」を おそう。": "After picking 3, press Confirm.",
    "チュートリアル 2/8：わざを えらぼう": "Tutorial 2/8: Choose a move",
    "バトルは Lv50の ターンせい。すばやさが 高い ほうから うごく。":
      "Battles are turn-based at Lv.50. The faster Bromon moves first.",
    "4つの わざから 1つ えらぶ。わざの 下に こうかばつぐん・こうかあり・いまひとつ・へんかわざ が でる。":
      "\
Pick 1 of 4 moves. Under each move you'll see Super effective / Effective / Not very effective / Status.",
    "ふりな あいてには 下の こうたいで ひかえと いれかえられる。":
      "Against a bad matchup, use Switch at the bottom to swap in a teammate.",
    "「こうかばつぐん」の わざを うってみよう！": "Try using a Super effective move!",
    "チュートリアル 3/8：勝ち負けの ルール":
      "\
Tutorial 3/8: How to win",
    "あいての 3たいを ぜんぶ たおせば 勝ち（こうさんも できる）。":
      "Knock out all 3 foes to win (you can also Forfeit).",
    "とくせい・じょうたいいじょう（やけど・どく・まひ・こおり・ねむり）・てんき（かいせい・ゆき・すなあらし・まんげつ）が 勝負の カギ。":
      "Abilities, status (burn, poison,\
 paralysis, freeze, sleep) and weather (sun, snow, sandstorm, full moon) are the keys to winning.",
    "勝つと コインが もらえる。さいごまで たたかおう！":
      "You earn coins for winning. Fight to the end!",
    "チュートリアル 4/8：スカウト": "Tutorial 4/8: Scout",
    "コインを つかって まだ もっていない ブロモンを なかまに できる。":
      "Spend coins to g\
et a Bromon you don't have yet.",
    "チュートリアルの ほうびで コインを あげたよ。": "We gave you coins as a tutorial reward.",
    "ホームの「スカウト」で 1かい スカウトしてみよう！":
      "Try scouting once from Scout on the home screen!",
    "チュートリアル 5/8：ボックス": "Tutorial 5/8: Box",
    "なかまに した ブロモンを かんりして、バトルに つれていく 6たいの パーティを へんせいできる。":
      "\
Manage your Bromon and build the 6-Bromon party you bring to battle.",
    "ホームの「ボックス」を ひらいてみよう。": "Open Box on the home screen.",
    "チュートリアル 6/8：トレーニング": "Tutorial 6/8: Training",
    "ブロモンごとに わざ4つ・とくせい・のうりょくポイント・せいかくを じぶんごのみに カスタマイズできる。":
      "Customize ea\
ch Bromon's 4 moves, ability, stat points and nature.",
    "ホームの「トレーニング」を ひらいてみよう。": "Open Training on the home screen.",
    "チュートリアル 7/8：バトル": "Tutorial 7/8: Battle",
    "CPUバトル：6だんかいの つよさの CPUと れんしゅう ＆ コインかせぎ。":
      "CPU Battle: practice against 6 difficulty levels and earn coins.",
    "ランクマッチ・フリーマッチ・フ\
レンド：ほかの プレイヤーと たいせん。かんせんも できる。":
      "Ranked / Free / Friend: battle other players. You can also watch matches.",
    "ホームの「バトル」を ひらいてみよう。": "Open Battle on the home screen.",
    "チュートリアル 8/8：ショップ・ずかん・ことば": "Tutorial 8/8: Shop, Guide, Language",
    "ショップ：バトルで もたせる もちものを かえる。":
      "\
Shop: buy held items for battle.",
    "ずかん：タイプあいしょうや ルールを いつでも 見られる。":
      "Guide: check type matchups and rules anytime.",
    "ことばの ボタンで にほんご／English を いつでも きりかえられる。":
      "Use the language button to switch between Japanese and English anytime.",
    "ショップか ずかんを ひらくと チュートリアル おわり！":
      "\
Open Shop or Guide to finish the tutorial!",
    "（/skip で スキップ）": "(type /skip to skip)",
    "チュートリアル完了！": "Tutorial complete!",
    "チュートリアルを スキップしました（/tutorial で いつでも 見なおせる）":
      "Tutorial skipped (type /tutorial to watch it again anytime)",
    "チュートリアル完了！ {0}コイン もらった。まずは CPUバトルで うでだめし するか、トレーニングで パーティを つよくしてみよう！":
      "\
Tutorial complete! You got {0} coins. Try a CPU Battle, or power up your party in Training!",
    "いまは チュートリアル中では ありません": "You're not in the tutorial right now",
    "バトルが おわってから つかってね": "Use this after your battle ends",
    "データの ほぞんに しっぱいしました。ふぐあい ほうこくで しらせてください。":
      "Failed to sa\
ve your data. Please tell us with the bug report button.",
  }));
Object.assign(ja, I18N_EXTRA);
const No = new Map(),
  ei = [],
  Rs = /[぀-ヿ一-鿿！-～]/;
let ti = null;
(function () {
  const e = [];
  for (const t in ja) {
    const n = ja[t];
    if (/\{\d\}/.test(t)) {
      const o = t.replace(/\{\d\}/g, "").replace(/[\s（）()：:、・／\/＝=［］\[\]！!？?.,]/g, "");
      if (!o) continue;
      const s = t.split(/(\{\d\})/),
        a = [],
        r = s
          .map((i) => {
            const c = /^\{(\d)\}$/.exec(i);
            return c ? (a.push(+c[1]), "([\\s\\S]*?)") : i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          })
          .join("");
      ei.push({
        re: new RegExp("^" + r + "$"),
        en: n,
        ee: a,
        w: o.length,
        raw: t.replace(/\{\d\}/g, "").length,
      });
    } else {
      No.set(t, n);
      const o = t.trim();
      (o && o.length >= 2 && o.length <= 14 && !/\s/.test(o) && Rs.test(o) && e.push(o),
        o !== t && !No.has(o) && No.set(o, n.trim()));
    }
  }
  (ei.sort((t, n) => n.w - t.w || n.raw - t.raw),
    e.sort((t, n) => n.length - t.length),
    e.length &&
      (ti = new RegExp(e.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g")));
})();
const Na = new Map();
function Go(e, t) {
  if (!Rs.test(e)) return e;
  const n = No.get(e);
  if (n !== void 0) return n;
  const o = /^\s*/.exec(e)[0],
    s = /\s*$/.exec(e)[0],
    a = e.slice(o.length, e.length - s.length);
  if (a !== e) {
    const r = No.get(a);
    if (r !== void 0) return o + r + s;
  }
  if (t < 6) {
    const r = (f) => {
      for (const u of ei) {
        if (u.w > 2 !== f) continue;
        const h = u.re.exec(e);
        if (h)
          return u.en.replace(/\{(\d)\}/g, (m, y) => {
            const d = u.ee.indexOf(+y);
            return d >= 0 ? Go(h[d + 1], t + 1) : "";
          });
      }
      return null;
    };
    let i = r(!0);
    if (i !== null) return i;
    if (
      e.indexOf(`
`) >= 0
    )
      return e
        .split(
          `
`,
        )
        .map((f) => Go(f, t + 1)).join(`
`);
    if (e.indexOf("、") > 0)
      return e
        .split("、")
        .map((f) => Go(f, t + 1))
        .join(", ");
    const c = e.indexOf("＝");
    if (c > 0) return Go(e.slice(0, c), t + 1) + " = " + Go(e.slice(c + 1), t + 1);
    if (((i = r(!1)), i !== null)) return i;
  }
  return ti ? e.replace(ti, (r) => No.get(r)) : e;
}
function Ga(e) {
  if (typeof e != "string" || !Rs.test(e)) return e;
  const t = Na.get(e);
  if (t !== void 0) return t;
  let n = Go(e, 0);
  return (
    (n = n
      .replace(/、/g, ", ")
      .replace(/。/g, ". ")
      .replace(/！/g, "!")
      .replace(/？/g, "?")
      .replace(/：/g, ": ")
      .replace(/（/g, " (")
      .replace(/）/g, ")")
      .replace(/＝/g, " = ")
      .replace(/・/g, ", ")
      .replace(/ 対 /g, " vs ")),
    (n = n.replace(/(^|\n)(\s*)([a-z])/g, (o, s, a, r) => s + a + r.toUpperCase())),
    Na.size > 5e3 && Na.clear(),
    Na.set(e, n),
    n
  );
}
function zs(e) {
  const t = e && Ft[e];
  return t && t.lang === "ja" ? "ja" : "en";
}
