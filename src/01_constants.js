// 01_constants.js — 基本定数・技名リスト(vl)・座標・サウンド・属性相性など
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

const vl =
  "takedown icefang muddive swordsdance firefang fakeout encore protect quickattack bodyslam doubleedge growl mudsplash irontail playrough appleacid yawn bellydrum workup softboiled batonpass hornleech hornup leechseed gigadrain woodhammer milkdrink seedbomb smartstrike powerwhip hornattack grassyglide rockhorn cottonguard growth packcall uturn flamethrower powergem stealthrock willow\
isp overheat magmacannon rocksmash steelbeam stonestack hitodama bonfire rakuseki fireball stoneshower meteorbeam boulderroll rockarmor eruption torchswing sunnyday weatherball calmmind explosion emberreturn shoveoff iceball blizzard snowscape ironhead iceberg rockpolish iceshield tripleaxel shimobashira glacialrush chillyreception wraithblade shadowsneak suckerpunch stoneedge taunt phantomslash s\
hiftgear chainsickle doubleironbash requiem ghosthand leapslash knightshield crosssword bulkup reflect shadowretreat rearguard crunch howl nightslash doubleclaw packhunt snarl foulplay nightshriek steelfang agility moonlight roar endure partingshot woolguard rest hypervoice energyball hyperbeam countsheep bodypress magicalleaf tackle flowertrick wish teleport stampede backkick leafblade neigh extr\
emespeed gallop blazekick petalblizzard tailwind defog synthesis leafstorm blazinghorn tropkick quiverdance strengthsap morningsun drumming headsmash bearhug facade firepunch icepunch darkfang lunge rottenclaw bashaway gnaw slackoff finishingblow circlethrow faketears snipe honeclaws screech superfang feint mangothrow drumbeating bulletpunch rockslide rockwrecker accelrock megapunch sandstorm rock\
blast irondefense rapidspin meteormash payback saltcure trickroom spikes voltswitch netherblizzard shadowball nastyplot spectralvortex icebeam hex glacierclaw spiritheal diamonddust painsplit auroraveil destinybond soulharvest nightdaze antlertoss crystalspear autotomize ancientforest ghostboost recover lightscreen cursestone shadowpunch soulsip poltergeist diamondstorm heavyslam shellsmash golden\
harvest watermelonbomb flashcannon goldenhorn nobleroar whirlwind eeriemoan lick darkestlariat horde curse memento selfdestruct bonearrow darkpulse frostarrow bonemerang infernalparade meanlook spiritshock focusenergy frostgrip iceshard icywind haze coil flipturn flamearrow fireblast firelash heatstamp arrowrain kowtowcleave flamedance spiritmaul shadowclaw searingclaw glare spiritshackle anchorsh\
ot guardianbash leer goldbreak diamondcrush gyroball moonlightjudge freezesnipe freezedry warppull aurorabeam knockoff witchcurse mysticalfire hypnosis tearfullook solarbeam razorleaf sleeppowder poisonpowder spore acidarmor endeavor flail bulletseed".split(
    " ",
  );
function k(e) {
  const t = [];
  for (let n = 0; n < e.length; n += 2) t.push(vl[parseInt(e.substr(n, 2), 36)]);
  return t;
}
const V = { x: 1e3, y: 60, z: 1e3 },
  Ml = ["npc", "npc", "npc", "casual", "private", "rank", "rank", "rank"],
  xl = { npc: "CPU", casual: "カジュアル", private: "プライベート", W: "ランク" },
  ts = Ml.map((e, t) => ({
    i: t,
    kind: e,
    x: 1e3 + t * 48,
    y: 60,
    z: 1e3,
    built: !1,
    ee: -1,
    b: null,
  }));
function Ws(e) {
  ((V.x = e.x),
    (V.y = e.y),
    (V.z = e.z),
    typeof tn < "u" && ((tn[0] = e.x + 3.5), (tn[1] = e.y + 10), (tn[2] = e.z - 17)));
}
function kn(e) {
  e && e.arena && Ws(e.arena);
}
const Ks = 30;
function Ys(e) {
  return ts.find((t) => t.kind === e && !t.b) || null;
}
const Pl = 30,
  Cl = !1,
  bn = 0,
  Al = !0,
  S = {
    ui: "harp_pling",
    up: "levelup",
    V: "hit",
    click: "rpgMetalClick",
    cursor: "rpgBookFlip1",
    open: "rpgBookOpen",
    close: "rpgBookClose",
    coin: "coinsDrop",
    ok: "jobComplete",
  },
  Y = {
    normal: { name: "ノーマル", color: "#D6D3B8", item: "White Concrete" },
    fire: { name: "ほのお", color: "#F08A3C", item: "Orange Concrete" },
    ice: { name: "こおり", color: "#8EE3E8", item: "Light Blue Concrete" },
    grass: { name: "くさ", color: "#78C850", item: "Green Concrete" },
    rock: { name: "いわ", color: "#C8A848", item: "Brown Concrete" },
    steel: { name: "はがね", color: "#B8B8D0", item: "Light Gray Concrete" },
    dark: { name: "あく", color: "#C09A7E", item: "Black Concrete" },
    ghost: { name: "ゴースト", color: "#B49AE0", item: "Purple Concrete" },
    none: { name: "―", color: "#FFFFFF", item: "White Concrete" },
  },
  Hl = {
    normal: { ghost: 0 },
    fire: { grass: 2, ice: 2, steel: 2, fire: 0.5, rock: 0.5 },
    ice: { grass: 2, rock: 2, dark: 2, fire: 0.5, ice: 0.5, steel: 0.5 },
    grass: { rock: 2, dark: 2, fire: 0.5, grass: 0.5, steel: 0.5 },
    rock: { fire: 2, ice: 2, steel: 2 },
    steel: { ice: 2, rock: 2, fire: 0.5, steel: 0.5 },
    dark: { ghost: 2, fire: 2, dark: 0.5 },
    ghost: { ghost: 2, normal: 0, dark: 0.5 },
  };
function He(e, t) {
  let n = 1;
  const o = Hl[e];
  if (!o) return 1;
  for (const s of t) o[s] !== void 0 && (n *= o[s]);
  return n;
}
