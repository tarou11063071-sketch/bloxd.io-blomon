// 25_0_double_sets.js — ダブルバトルの CPU 用: 型データ DB_SETS と コンボ表 DB_COMBO
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// DB_SETS: 1行 = "番号=種族|とくせい|持ち物|せいかく|努力値|わざ4つ"
//   番号は コンボ表から つかう(3文字の種族 + 1文字の やくわり)。
const DB_SETS = {};
`
pigF=pig|friendguard|sash|ようき|H32S32B2|followme fakeout helpinghand protect
pigN=pig|friendguard|helmet|わんぱく|H32B32D2|followme yawn softboiled helpinghand
pigY=pig|friendguard|mango|ようき|H32S32B2|afteryou fakeout helpinghand encore
pigB=pig|sheerforce|melon|いじっぱり|A32S32H2|bellydrum bodyslam quickattack protect
pigR=pig|reckless|lifeorb|ようき|A32S32H2|doubleedge fakeout muddive protect
pigW=pig|reckless|t_normal|いじっぱり|A32S32H2|swordsdance doubleedge quickattack protect
cowR=cow|thickhide|apple|わんぱく|H32B32D2|ragepowder healpulse leechseed spikyshield
cowH=cow|cloudnine|helmet|しんちょう|H32D32A2|ragepowder helpinghand lifedew encore
cowS=cow|souryoku|t_grass|いじっぱり|H32A32B2|swordsdance powerwhip hornup protect
cowT=cow|souryoku|muscle|ゆうかん|H32A32D2|powerwhip doubleedge helpinghand protect
magE=magmagolem|drought|t_fire|ひかえめ|C32H32S2|eruption heatwave powergem protect
magC=magmagolem|drought|scarf|ひかえめ|C32S32H2|eruption heatwave powergem flamethrower
magO=magmagolem|drought|o_red|ひかえめ|C32H32S2|magmastorm eruption powergem protect
magQ=magmagolem|solarpower|lifeorb|れいせい|H32C32D2|eruption heatwave powergem protect
magP=magmagolem|solarpower|policy|ひかえめ|H32C32S2|eruption heatwave powergem protect
magX=magmagolem|flamebody|sash|いじっぱり|A32H32S2|explosion rockslide willowisp protect
magW=magmagolem|flamebody|helmet|ずぶとい|H32B32D2|burningbulwark willowisp heatwave powergem
magL=magmagolem|flamebody|wise|れいせい|H32C32D2|lavaplume overheat powergem protect
frgB=frostgolem|snowwarning|wise|おくびょう|C32S32H2|blizzard powergem weatherball protect
frgO=frostgolem|snowwarning|o_ice|おくびょう|C32S32H2|iteruhado blizzard powergem protect
frgC=frostgolem|compoundeyes|sash|おくびょう|C32S32H2|blizzard stoneshower powergem protect
frgR=frostgolem|slushrush|lifeorb|ひかえめ|C32S32H2|blizzard weatherball powergem protect
frgP=frostgolem|compoundeyes|policy|ひかえめ|H32C32S2|blizzard stoneshower powergem protect
frgX=frostgolem|compoundeyes|sash|むじゃき|A32S32C2|explosion rockslide blizzard protect
knSD=knight|undyingknight|t_ghost|いじっぱり|A32S32H2|swordsdance wraithblade ironhead protect
knM=knight|undyingknight|m_knight|いじっぱり|A32S32H2|swordsdance phantomslash doubleironbash protect
knP=knight|weakarmor|policy|いじっぱり|A32H32S2|phantomslash ironhead shadowsneak protect
knW=knight|undyingknight|apple|しんちょう|H32D32B2|wideguard helpinghand willowisp phantomslash
knG=knight|superluck|lifeorb|ようき|A32S32H2|shiftgear wraithblade stoneedge protect
knK=knight|undyingknight|rotten|わんぱく|H32B32A2|kingsshield bulkup phantomslash ironhead
wolI=wolf|intimidate|sash|ようき|A32S32H2|partingshot snarl taunt protect
wolH=wolf|packbond|t_dark|ようき|A32S32H2|howl crunch suckerpunch protect
wolM=wolf|intimidate|m_wolf|ようき|A32S32H2|crunch suckerpunch firefang protect
wolB=wolf|intimidate|muscle|ようき|A32S32H2|beatup crunch suckerpunch protect
wolC=wolf|intimidate|sash|ようき|H32S32D2|coaching snarl helpinghand protect
wolQ=wolf|intimidate|mango|ようき|H32S32D2|quickguard helpinghand snarl partingshot
shpF=sheep|wool|helmet|わんぱく|H32B32D2|followme healpulse lifedew cottonguard
shpT=sheep|telepathy|apple|おだやか|H32D32B2|followme helpinghand healpulse cottonspore
shpA=sheep|telepathy|sash|なまいき|H32D32B2|afteryou helpinghand followme hypervoice
shpD=sheep|hospitality|sash|おだやか|H32D32S2|decorate followme lifedew protect
shpP=sheep|wool|goldbar|ずぶとい|H32B32D2|perishsong protect yawn followme
shpS=sheep|hospitality|goldbar|おだやか|H32D32B2|safeguard healpulse cottonspore hypervoice
horT=horse|hardhoof|sash|ようき|A32S32H2|tailwind stampede neigh protect
horP=horse|adaptability|lifeorb|いじっぱり|A32S32H2|petalblizzard woodhammer extremespeed protect
horM=horse|adaptability|m_horse|ようき|A32S32H2|extremespeed leafblade petalblizzard protect
horR=horse|rattled|t_normal|いじっぱり|A32S32H2|workup doubleedge leafblade protect
derT=deer|chlorophyll|sash|おくびょう|C32S32H2|tailwind leafstorm energyball protect
derC=deer|chlorophyll|t_grass|おくびょう|C32S32H2|energyball leafstorm weatherball protect
derS=deer|sapsipper|lifeorb|いじっぱり|A32S32H2|leafblade blazinghorn tropkick protect
derR=deer|sapsipper|sash|ようき|H32S32B2|ragepowder tailwind lifedew helpinghand
derW=deer|sunbathe|wxstone|おくびょう|H32S32C2|sunnyday tailwind helpinghand energyball
derB=deer|chlorophyll|melon|おくびょう|C32S32H2|quiverdance energyball weatherball protect
berF=bear|guts|flameorb|いじっぱり|A32H32S2|facade crunch suckerpunch protect
berG=bear|guts|toxorb|いじっぱり|A32S32H2|facade crunch earthquake protect
berD=bear|hungry|melon|いじっぱり|A32S32H2|bellydrum suckerpunch crunch protect
berM=bear|guts|m_bear|いじっぱり|A32S32H2|doubleedge crunch suckerpunch protect
berQ=bear|guts|muscle|ゆうかん|H32A32D2|earthquake facade crunch protect
berC=bear|hibernate|apple|わんぱく|H32B32D2|coaching helpinghand yawn crunch
catF=wildcat|prankster|sash|ようき|H32S32B2|fakeout taunt helpinghand encore
catS=wildcat|prankster|sash|ようき|H32S32D2|screech faketears fakeout protect
catH=wildcat|technician|lifeorb|ようき|A32S32H2|fakeout doubleclaw quickattack suckerpunch
catB=wildcat|technician|muscle|ようき|A32S32H2|beatup fakeout suckerpunch protect
catQ=wildcat|prankster|mango|ようき|H32S32B2|quash superfang partingshot fakeout
catA=wildcat|prankster|sash|ようき|H32S32B2|afteryou helpinghand fakeout taunt
catW=wildcat|prankster|sash|ようき|H32S32D2|allyswitch fakeout helpinghand partingshot
gorS=gorilla|sandstream|wxstone|いじっぱり|A32H32S2|rockslide stoneedge fakeout protect
gorF=gorilla|sandforce|lifeorb|いじっぱり|A32S32H2|rockslide bulletpunch earthquake protect
gorM=gorilla|sandstream|m_gorilla|いじっぱり|A32S32H2|rockslide drumbeating stoneedge protect
gorW=gorilla|sandstream|helmet|わんぱく|H32B32A2|wideguard fakeout rockslide coaching
gorI=gorilla|sandstream|sash|ゆうかん|H32A32D2|instruct fakeout rockslide protect
gorB=gorilla|ironfist|helmet|いじっぱり|H32B32A2|bulletpunch accelrock fakeout coaching
cavT=cavegolem|sturdy|apple|ゆうかん|H32A32D2|trickroom rockslide explosion protect
cavW=cavegolem|sturdy|apple|わんぱく|H32B32D2|wideguard saltcure stealthrock protect
cavG=cavegolem|rockhead|t_rock|ゆうかん|H32A32B2|gravity headsmash earthquake protect
cavM=cavegolem|sturdy|m_cave|いじっぱり|H32A32D2|rockslide ironhead earthquake protect
wraV=frostwraith|snowwarning|clay|おくびょう|H32S32C2|auroraveil blizzard icywind protect
wraT=frostwraith|snowwarning|sash|おくびょう|C32S32H2|tailwind blizzard shadowball protect
wraM=frostwraith|spectralfrost|m_wraith|おくびょう|C32S32H2|netherblizzard requiem nastyplot protect
wraP=frostwraith|chillskin|sash|おくびょう|H32S32B2|perishsong icywind protect allyswitch
wraN=frostwraith|spectralfrost|t_ghost|おくびょう|C32S32H2|nastyplot netherblizzard requiem protect
wraD=frostwraith|spectralfrost|sash|おくびょう|C32S32H2|destinybond taunt willowisp netherblizzard
reaL=reaver|reaper|lifeorb|いじっぱり|A32S32H2|soulharvest bulletpunch doubleironbash protect
reaS=reaver|toughclaws|t_steel|いじっぱり|A32S32H2|swordsdance doubleironbash bulletpunch protect
reaB=reaver|toughclaws|t_dark|いじっぱり|A32H32S2|brutalswing bulletpunch doubleironbash protect
reaG=reaver|reaper|melon|ようき|A32S32H2|shiftgear doubleironbash soulharvest protect
sstT=spiritstag|regenerator|sash|おくびょう|H32S32C2|tailwind spectralvortex helpinghand protect
sstH=spiritstag|regenerator|apple|おだやか|H32D32S2|healpulse helpinghand shadowball protect
sstM=spiritstag|naturalcure|m_stag|おくびょう|C32S32H2|quiverdance requiem ancientforest protect
sstP=spiritstag|soulresonance|lifeorb|ひかえめ|C32S32H2|requiem ancientforest calmmind protect
sstS=spiritstag|soulresonance|sash|おくびょう|H32S32D2|skillswap tailwind safeguard helpinghand
sgoT=spiritgolem|stamina|apple|ゆうかん|H32A32D2|trickroom poltergeist earthquake protect
sgoX=spiritgolem|grudgebody|sash|ゆうかん|H32A32D2|explosion poltergeist earthquake trickroom
sgoD=spiritgolem|soulresonance|t_rock|ゆうかん|H32A32B2|diamondstorm poltergeist earthquake protect
sgoM=spiritgolem|stamina|m_sgolem|ゆうかん|H32A32D2|diamondstorm poltergeist trickroom protect
sgoP=spiritgolem|stamina|policy|ゆうかん|H32A32B2|diamondstorm poltergeist earthquake protect
sgoS=spiritgolem|soulresonance|whiteherb|いじっぱり|A32S32H2|shellsmash diamondstorm poltergeist protect
gstS=goldstag|harmony|lifeorb|ひかえめ|C32S32H2|makeitrain leafstorm goldenharvest protect
gstQ=goldstag|harmony|apple|ひかえめ|H32C32S2|quiverdance goldenharvest energyball protect
gstH=goldstag|healer|goldbar|おだやか|H32C32D2|healpulse makeitrain safeguard protect
stgT=stag|antler|sash|ようき|A32S32H2|tailwind smartstrike rockslide protect
stgW=stag|unaware|helmet|わんぱく|H32B32D2|wideguard quickguard helpinghand ironhead
stgS=stag|antler|t_steel|いじっぱり|A32S32H2|swordsdance smartstrike hornattack protect
stgN=stag|cloudnine|mango|ようき|H32S32B2|nobleroar tailwind helpinghand rockslide
zomX=zombie|undead|sash|ゆうかん|H32A32D2|selfdestruct crunch memento protect
zomB=zombie|rottenbody|rotten|わんぱく|H32B32D2|banefulbunker quash crunch slackoff
zomS=zombie|undead|t_dark|ゆうかん|H32A32D2|brutalswing crunch suckerpunch protect
zomC=zombie|undead|rotten|ゆうかん|H32A32B2|curse crunch suckerpunch protect
zomM=zombie|rottenbody|sash|なまいき|H32D32B2|memento faketears quash partingshot
skeB=skeleton|skilllink|t_ghost|ひかえめ|C32S32H2|bonearrow darkpulse nightdaze protect
skeT=skeleton|skilllink|lifeorb|れいせい|H32C32D2|trickroom bonearrow darkpulse protect
skeP=skeleton|keeneye|sash|おくびょう|H32S32D2|perishsong meanlook protect willowisp
skeH=skeleton|skilllink|sash|おくびょう|C32S32H2|helpinghand willowisp bonearrow protect
fzoT=frostzombie|oblivious|apple|ゆうかん|H32A32D2|trickroom icywind darkfang protect
fzoI=frostzombie|snowbody|muscle|ゆうかん|H32A32D2|glacialrush darkfang suckerpunch protect
fzoV=frostzombie|snowbody|clay|しんちょう|H32D32A2|auroraveil chillyreception glacialrush banefulbunker
fzoX=frostzombie|oblivious|sash|ゆうかん|H32A32D2|selfdestruct glacialrush crunch protect
fzoC=frostzombie|icebody|apple|ゆうかん|H32A32B2|coil glacialrush darkfang protect
hunT=huntress|tsukenerau|sash|おくびょう|C32S32H2|tailwind heatwave darkpulse protect
hunH=huntress|tsukenerau|lifeorb|おくびょう|C32S32H2|heatwave nightshriek flamearrow protect
hunS=huntress|tsukenerau|t_dark|ようき|A32S32H2|swordsdance kowtowcleave firelash protect
hunN=huntress|tsukenerau|t_fire|おくびょう|C32S32H2|nastyplot heatwave darkpulse protect
hunP=huntress|tsukenerau|policy|おくびょう|H32C32S2|heatwave nightshriek darkpulse protect
sbeF=spiritbear|guts|flameorb|いじっぱり|A32H32S2|facade spiritmaul crunch protect
sbeB=spiritbear|spiritfur|melon|いじっぱり|A32H32S2|bellydrum spiritmaul bodyslam protect
sbeC=spiritbear|spiritfur|apple|わんぱく|H32B32D2|coaching helpinghand spiritmaul slackoff
sbeR=spiritbear|soulresonance|t_ghost|ゆうかん|H32A32D2|spiritmaul doubleedge crunch protect
swoT=spiritwolf|prankster|sash|おくびょう|C32S32H2|tailwind taunt icywind requiem
swoW=spiritwolf|prankster|mango|おくびょう|H32S32D2|willowisp taunt snarl helpinghand
swoS=spiritwolf|soulresonance|t_ghost|おくびょう|C32S32H2|nastyplot requiem nightshriek protect
swoP=spiritwolf|prankster|sash|おくびょう|H32S32B2|perishsong meanlook protect taunt
swoQ=spiritwolf|prankster|mango|おくびょう|H32S32B2|quash helpinghand snarl tailwind
sgrR=spiritgorilla|rockhead|t_rock|いじっぱり|A32S32H2|headsmash rockslide ghosthand protect
sgrS=spiritgorilla|rockhead|lifeorb|いじっぱり|A32S32H2|swordsdance rockslide shadowsneak protect
sgrI=spiritgorilla|ironfist|sash|ゆうかん|H32A32D2|instruct rockslide shadowpunch protect
sgrC=spiritgorilla|ironfist|apple|わんぱく|H32B32A2|coaching instruct poltergeist protect
sgrT=spiritgorilla|ironfist|helmet|わんぱく|H32B32D2|shadowsneak accelrock coaching rockslide
irgF=irongolem|ironbody|apple|わんぱく|H32B32D2|followme wideguard bodypress protect
irgT=irongolem|telepathy|helmet|ゆうかん|H32A32D2|followme helpinghand heavyslam kingsshield
irgO=irongolem|ironbody|o_steel|ゆうかん|H32A32D2|tettsui rockslide earthquake protect
irgE=irongolem|telepathy|muscle|ゆうかん|H32A32D2|earthquake heavyslam rockslide protect
irgX=irongolem|telepathy|sash|ゆうかん|H32A32D2|explosion rockslide heavyslam protect
igdF=ironguardian|friendguard|sash|ようき|H32S32B2|followme helpinghand coaching protect
igdW=ironguardian|friendguard|helmet|わんぱく|H32B32S2|followme wideguard quickguard guardianbash
igdH=ironguardian|friendguard|clay|しんちょう|H32D32S2|reflect lightscreen helpinghand guardianbash
igdS=ironguardian|friendguard|goldbar|しんちょう|H32D32S2|safeguard followme coaching kingsshield
igdA=ironguardian|ironguard|lifeorb|ようき|A32S32H2|doubleedge meteormash rockslide protect
igdC=ironguardian|ironguard|c_iron|いじっぱり|A32S32H2|coreimpact rockslide swordsdance protect
ggdF=goldguardian|hospitality|apple|わんぱく|H32B32D2|followme helpinghand wideguard guardianbash
ggdH=goldguardian|healer|helmet|しんちょう|H32D32B2|followme softboiled kingsshield guardianbash
ggdM=goldguardian|goldguard|wise|ひかえめ|H32C32D2|makeitrain hypervoice voltswitch protect
ggdB=goldguardian|goldguard|muscle|ゆうかん|H32A32D2|heavyslam rockslide doubleedge protect
ggdC=goldguardian|goldguard|c_gold|いじっぱり|H32A32D2|coreimpact rockslide swordsdance protect
dgdT=diamondguardian|diamondguard|apple|ゆうかん|H32A32D2|trickroom diamondstorm gyroball protect
dgdP=diamondguardian|powerspot|helmet|わんぱく|H32B32A2|helpinghand wideguard gyroball kingsshield
dgdS=diamondguardian|powerspot|t_rock|ゆうかん|H32A32D2|diamondstorm gyroball doubleedge protect
dgdG=diamondguardian|powerspot|melon|ゆうかん|H32A32D2|gravity stoneedge diamondstorm helpinghand
dgdC=diamondguardian|diamondguard|c_dia|ゆうかん|H32A32D2|coreimpact diamondstorm trickroom protect
mgdS=moonguardian|moonguard|moonstone|いじっぱり|A32H32S2|swordsdance moonlightjudge meteormash protect
mgdB=moonguardian|moonguard|t_dark|いじっぱり|A32H32S2|brutalswing moonlightjudge meteormash protect
mgdC=moonguardian|moonguard|c_moon|いじっぱり|A32H32S2|coreimpact moonlightjudge suckerpunch protect
mgdK=moonguardian|moonguard|apple|しんちょう|H32D32A2|snarl partingshot moonlightjudge kingsshield
mgdH=moonguardian|moonguard|clay|わんぱく|H32B32D2|reflect lightscreen helpinghand moonlightjudge
fskB=frostskeleton|slushrush|lifeorb|ひかえめ|C32S32H2|blizzard darkpulse freezedry protect
fskW=frostskeleton|slushrush|t_ice|ひかえめ|C32S32H2|blizzard weatherball darkpulse protect
fskV=frostskeleton|keeneye|clay|おくびょう|H32S32C2|auroraveil snarl icywind protect
fskH=frostskeleton|keeneye|sash|おくびょう|H32S32B2|icywind taunt snarl destinybond
warB=warper|snowwarning|t_ice|ひかえめ|C32S32H2|blizzard freezedry shadowball protect
warT=warper|snowwarning|sash|れいせい|H32C32D2|trickroom blizzard shadowball protect
warP=warper|clearbody|apple|ずぶとい|H32B32D2|perishsong warppull protect recover
warS=warper|snowwarning|mango|おくびょう|H32S32D2|skillswap blizzard icywind protect
warG=warper|clearbody|wise|ひかえめ|H32C32S2|gravity blizzard flashcannon protect
warA=warper|snowwarning|sash|おくびょう|H32S32D2|allyswitch blizzard taunt protect
stkP=stalker|stalker|sash|ようき|H32S32D2|protect fakeout taunt knockoff
stkF=stalker|stalker|lifeorb|ようき|A32S32H2|fakeout phantomslash suckerpunch protect
stkS=stalker|stalker|t_ghost|ようき|A32S32H2|swordsdance phantomslash suckerpunch protect
stkQ=stalker|stalker|mango|ようき|H32S32B2|quash fakeout taunt knockoff
crnT=crone|prankster|sash|おだやか|H32D32B2|trickroom helpinghand taunt hypervoice
crnH=crone|prankster|mango|おだやか|H32D32S2|hypnosis helpinghand taunt foulplay
crnG=crone|prankster|sash|おだやか|H32D32S2|gravity hypnosis helpinghand protect
crnD=crone|prankster|sash|おだやか|H32D32S2|decorate helpinghand taunt protect
crnI=crone|prankster|apple|なまいき|H32D32B2|instruct trickroom healpulse hypervoice
crnW=crone|prankster|mango|おだやか|H32D32S2|willowisp encore lightscreen helpinghand
crnE=crone|prankster|mango|おだやか|H32D32S2|entrainment skillswap helpinghand taunt
crnP=crone|prankster|melon|ずぶとい|H32B32D2|perishsong encore protect helpinghand
crnS=crone|mooncradle|t_dark|おくびょう|C32S32H2|nastyplot nightshriek darkpulse protect
crnM=crone|sheerforce|m_crone|ひかえめ|H32C32D2|hypervoice nightshriek helpinghand protect
tikD=tikiterror|drought|wxstone|おくびょう|C32S32H2|solarbeam heatwave ragepowder protect
tikS=tikiterror|chlorophyll|t_grass|おくびょう|C32S32H2|sleeppowder solarbeam heatwave protect
tikP=tikiterror|chlorophyll|sash|おくびょう|H32S32C2|spore ragepowder decorate protect
tikE=tikiterror|chlorophyll|melon|おくびょう|H32S32D2|entrainment decorate spore protect
tikI=tikiterror|drought|sash|なまいき|H32D32C2|instruct ragepowder solarbeam spikyshield
tikM=tikiterror|drought|m_tiki|おくびょう|C32S32H2|solarbeam heatwave leafstorm protect
tikH=tikiterror|sheerforce|lifeorb|ひかえめ|C32S32H2|heatwave appleacid shadowball protect
sliT=slime|regenerator|apple|なまいき|H32D32C2|trickroom followme healpulse hypervoice
sliF=slime|unaware|helmet|ずぶとい|H32B32D2|followme lifedew yawn recover
sliA=slime|regenerator|helmet|のんき|H32B32D2|afteryou helpinghand followme hypervoice
sliS=slime|cloudnine|goldbar|ずぶとい|H32B32D2|skillswap encore healpulse helpinghand
sliM=slime|regenerator|m_slime|れいせい|H32C32D2|hypervoice icebeam trickroom protect
camS=camel|sandstream|wxstone|ようき|A32S32H2|rockslide earthquake tailwind protect
camR=camel|sandrush|lifeorb|いじっぱり|A32S32H2|rockslide doubleedge earthquake protect
camF=camel|sandstream|sash|ようき|H32S32B2|followme tailwind rockslide helpinghand
camT=camel|technician|muscle|ようき|A32S32H2|bulletseed rockblast rockslide protect
camD=camel|sandrush|melon|いじっぱり|A32S32H2|bellydrum rockslide quickattack protect
`
  .trim()
  .split("\n")
  .forEach((r) => {
    const a = r.split("=");
    DB_SETS[a[0]] = a[1].split("|");
  });

// DB_COMBO: 1行 = "なまえ|English|むずかしさ0-5|せんぱつA|せんぱつB|ひかえの このみ|A の うごき/B の うごき"
//   ・せんぱつ は 番号の リスト(この中から ランクと ルールで つかえる 子を えらぶ)。「*」= しゅるいの 中から なんでも(タグ)
//   ・#tag は 型の グループ(下の DB_GRP)
//   ・うごき = 場に でてからの ターンごとの わざ。「*」じゆう。「a+b」どれか。「>a」みかたへ。
//   ・ひかえの このみ: tr(おそい子) / sun / snow / sand / moon / soul(たましいのきょうめい) / fast / off など
const DB_GRP = {
  fm: "pigF pigN irgF irgT ggdF ggdH igdF igdW igdS camF sliF sliT shpF shpT shpD",
  rp: "cowR cowH derR tikP tikI tikD",
  sd: "knSD knM reaS stgS cowS sgrS igdC ggdC hunS stkS mgdS pigW",
  np: "wraN wraM hunN swoS crnS",
  bd: "berD sbeB camD pigB",
  fo: "catF catS catB pigF pigR gorS gorB stkF stkQ stkP catH catQ gorI gorW catA",
  tr: "cavT warT dgdT sgoT fzoT sliT crnT crnI skeT dgdC sgoM sliM",
  tb: "magQ cowT berQ zomS zomC sbeR ggdB cavG sgoD sgoP dgdS irgE irgO irgX fzoI fzoC magL skeT sgrI dgdG",
  tw: "derT horT stgT stgN hunT camS camF wraT sstT swoT derR derW swoQ sstS",
  sp: "magE magC frgC frgB hunH ggdM gstS tikH crnM frgR warB magO frgO hunP horP mgdB",
  rs: "gorF gorS camS camR sgrR sgrS stgT irgE cavM igdA ggdB igdC ggdC gorM",
  ph: "knSD knM knG reaL reaS reaG gorF camR berM berG horR horM stgS igdA igdC ggdC sgrR wolM wolH stkS mgdS mgdB hunS pigR",
  hh: "catF catA igdF dgdP skeH wolC swoW swoQ crnD crnH sbeC pigF knW irgT ggdF shpT sliA camF",
  mg: "knM berM wraM sstM sgoM wolM horM gorM cavM crnM tikM sliM",
  co: "igdC ggdC dgdC mgdC",
  gs: "knSD knM wraN wraM swoS sstP sstM skeB sgoD sgoP sbeR sbeF stkF stkS",
  pr: "knSD knG reaL reaS wraN hunH hunN swoS crnS stgS berF berG sgoD gstS gstQ igdA mgdB mgdS horR camR fskB warB tikS derC",
};
const DB_COMBO = `
このゆびとまれ・つるぎのまい|Follow Me + Swords Dance|0|#fm|#sd||followme followme/swordsdance *
このゆびとまれ・はらだいこ|Follow Me + Belly Drum|1|#fm|#bd||followme followme/bellydrum *
このゆびとまれ・わるだくみ|Follow Me + Nasty Plot|1|#fm|#np||followme followme/nastyplot *
このゆびとまれ・ちょうのまい|Follow Me + Quiver Dance|2|#fm|derB gstQ sstM||followme followme/quiverdance *
このゆびとまれ・からをやぶる|Follow Me + Shell Smash|2|#fm|sgoS||followme followme/shellsmash *
このゆびとまれ・ギアチェンジ|Follow Me + Shift Gear|2|#fm|knG reaG||followme followme/shiftgear *
このゆびとまれ・とぐろ|Follow Me + Coil|2|#fm|fzoC zomC||followme followme/coil+curse coil+curse *
このゆびとまれ・ぜんたいこうげき|Follow Me + Spread|0|#fm|#sp||followme followme/* *
このゆびとまれ・こんじょう|Follow Me + Guts|1|#fm|berF berG sbeF||followme followme/protect facade
このゆびとまれ・トリックルーム|Follow Me + Trick Room|2|pigF irgF irgT ggdF ggdH igdF sliF shpT|#tr|tr|followme */trickroom *
このゆびとまれ・メガシンカ|Follow Me + Mega|2|#fm|#mg||followme followme/* *
このゆびとまれ・コアかいほう|Follow Me + Core|3|#fm|#co||followme followme/* *
このゆびとまれ・おいかぜ|Follow Me + Tailwind|1|#fm|derT horT stgT hunT wraT sstT|fast|followme */tailwind *
いかりのこな・つるぎのまい|Rage Powder + Swords Dance|1|#rp|#sd||ragepowder ragepowder/swordsdance *
いかりのこな・わるだくみ|Rage Powder + Nasty Plot|2|#rp|#np||ragepowder ragepowder/nastyplot *
いかりのこな・はらだいこ|Rage Powder + Belly Drum|2|#rp|#bd||ragepowder ragepowder/bellydrum *
いかりのこな・ぜんたいこうげき|Rage Powder + Spread|1|#rp|#sp||ragepowder ragepowder/* *
いかりのこな・からをやぶる|Rage Powder + Shell Smash|2|#rp|sgoS||ragepowder ragepowder/shellsmash *
いかりのこな・トリックルーム|Rage Powder + Trick Room|2|cowR cowH derR tikP|#tr|tr|ragepowder */trickroom *
ねこだまし・つるぎのまい|Fake Out + Swords Dance|0|#fo|#sd||fakeout */swordsdance *
ねこだまし・はらだいこ|Fake Out + Belly Drum|1|#fo|#bd||fakeout */bellydrum *
ねこだまし・わるだくみ|Fake Out + Nasty Plot|1|#fo|#np||fakeout */nastyplot *
ねこだまし・ちょうのまい|Fake Out + Quiver Dance|2|#fo|derB gstQ sstM||fakeout */quiverdance *
ねこだまし・からをやぶる|Fake Out + Shell Smash|2|#fo|sgoS||fakeout */shellsmash *
ねこだまし・ギアチェンジ|Fake Out + Shift Gear|2|#fo|knG reaG||fakeout */shiftgear *
ねこだまし・おいかぜ|Fake Out + Tailwind|0|#fo|#tw|fast|fakeout */tailwind *
ねこだまし・トリックルーム|Fake Out + Trick Room|1|#fo|#tr|tr|fakeout */trickroom *
ねこだまし・オーロラベール|Fake Out + Aurora Veil|3|#fo|wraV||fakeout */auroraveil *
ねこだまし・ぜんたいこうげき|Fake Out + Spread|0|#fo|#sp||fakeout */* *
ねこだまし・メガシンカ|Fake Out + Mega|1|#fo|#mg||fakeout */* *
ねこだまし・コアかいほう|Fake Out + Core|2|#fo|#co||fakeout */* *
いたずらごころ・トリックルーム|Prankster Trick Room|2|crnT crnI|#tb|tr|trickroom */protect+* *
トリックルーム・ふんか|Trick Room + Eruption|2|#tr|magQ|tr|trickroom */protect eruption
トリックルーム・だいばくはつ|Trick Room + Explosion|2|cavT sgoX|#tb|tr|trickroom explosion/* protect+*
トリックルーム・ゲンシカイキ|Trick Room + Primal|3|#tr|irgO|tr|trickroom */protect *
トリックルーム・じしん|Trick Room + Earthquake|1|sgoT dgdT warT cavT|berQ irgE cavG||trickroom */* *
トリックルーム・ジャイロボール|Trick Room + Gyro Ball|3|cavT warT sgoT fzoT sliT crnT skeT|dgdS dgdP|tr|trickroom */* *
トリックルーム・ダブルエース|Trick Room Double Ace|1|#tr|#tb|tr|trickroom */* *
おいかぜ・ふんか|Tailwind + Eruption|1|#tw|magE magC magO|sun|tailwind */eruption eruption
おいかぜ・いわなだれ|Tailwind + Rock Slide|0|#tw|#rs|fast|tailwind */rockslide+* *
おいかぜ・ぜんたいこうげき|Tailwind + Spread|0|#tw|#sp|fast|tailwind */* *
おいかぜ・ふぶき|Tailwind + Blizzard|1|wraT|frgR frgC frgB fskB fskW warB|snow|tailwind */blizzard blizzard
おいかぜ・メガシンカ|Tailwind + Mega|1|#tw|#mg|fast|tailwind */* *
おいかぜ・コアかいほう|Tailwind + Core|2|#tw|#co|fast|tailwind */* *
おいかぜ・ゲンシカイキ|Tailwind + Primal|2|#tw|magO frgO irgO|fast|tailwind */* *
おいかぜ・つるぎのまい|Tailwind + Swords Dance|1|#tw|#sd|fast|tailwind */swordsdance *
おいかぜ・ふくろだたき|Tailwind + Beat Up|1|#tw|catB wolB|fast|tailwind */beatup beatup
はれ・ようりょくそ|Sun + Chlorophyll|0|magE magC magO|derC tikS derB|sun|* */* *
はれ・ねむりごな|Sun + Sleep Powder|1|magE magC|tikS|sun|heatwave+protect */sleeppowder *
ひでり・サンパワー|Drought + Solar Power|1|tikD tikM|magQ magP|sun|heatwave+ragepowder */eruption+heatwave *
ひでり・ふんか|Drought + Eruption|1|tikD tikI tikM|magC magE magQ|sun|ragepowder+heatwave */eruption eruption
はれ・ソーラービーム|Sun + Solar Beam|1|magE magC|tikD tikM tikS|sun|heatwave+eruption */solarbeam *
にほんばれ・おいかぜ|Sunny Day + Tailwind|2|derW|magQ hunH hunN|sun|sunnyday tailwind/* *
ゆき・ふぶき・ゆきかき|Snow + Slush Rush Blizzard|0|warB wraT frgB|frgR fskB fskW|snow|blizzard */blizzard blizzard
ゆき・ウェザーボール|Snow + Weather Ball|0|warB wraT|fskW frgR|snow|* */weatherball+blizzard *
ゲンシふぶき・ふぶき|Primal Snow + Blizzard|3|frgO|fskB fskW warB wraT|snow|iteruhado+blizzard */blizzard blizzard
オーロラベール・つるぎのまい|Aurora Veil + Swords Dance|2|wraV|#sd|snow|auroraveil */swordsdance *
オーロラベール・わるだくみ|Aurora Veil + Nasty Plot|2|wraV|hunN swoS crnS||auroraveil */nastyplot *
ゆきふらし・オーロラベール|Snow Warning + Aurora Veil|2|warB frgB wraT frgO|fskV fzoV|snow|blizzard+protect */auroraveil *
すなあらし・すなかき|Sand + Sand Rush|0|gorS gorM gorI|camR camD|sand|fakeout+rockslide */rockslide *
すなおこし・すなのちから|Sand Stream + Sand Force|0|camS camF|gorF|sand|rockslide+followme */rockslide *
すなかき・はらだいこ|Sand Rush + Belly Drum|2|gorS gorI gorW|camD|sand|fakeout */bellydrum *
まんげつ・あくのちから|Full Moon Dark Rush|4|mgdS mgdB mgdC|crnS wolH wolM stkS hunS zomS reaL|moon|* */* *
げっしょく・コアかいほう|Eclipse Core|4|catF pigF igdF camF|mgdC|moon|fakeout+followme+helpinghand */* *
テレパシー・じしん|Telepathy + Earthquake|1|irgT shpT shpA|gorF irgE cavM sgoD berG berQ camR||helpinghand+followme helpinghand/earthquake earthquake
テレパシー・はなふぶき|Telepathy + Petal Blizzard|1|irgT shpT shpA|horP horM||helpinghand+followme helpinghand/petalblizzard petalblizzard
テレパシー・ぶんまわす|Telepathy + Brutal Swing|2|irgT shpT shpA|reaB zomS mgdB||helpinghand helpinghand/brutalswing brutalswing
テレパシー・ふんえん|Telepathy + Lava Plume|2|irgT|magL||helpinghand+followme helpinghand/lavaplume lavaplume
テレパシー・だいばくはつ|Telepathy + Explosion|1|magX frgX sgoX zomX fzoX|irgE irgT shpT|soul|explosion+selfdestruct/* *
そうしょく・はなふぶき|Sap Sipper + Petal Blizzard|1|derS|horP horM||* */petalblizzard petalblizzard
そうしょく・タネマシンガン|Sap Sipper + Bullet Seed|2|camT|derS||bulletseed>a */protect+leafblade *
ゴースト・だいばくはつ|Ghost + Explosion|0|magX frgX irgX zomX fzoX|#gs|soul|explosion+selfdestruct/* *
まもる・だいばくはつ|Protect + Explosion|0|magX frgX irgX zomX fzoX sgoX|#pr|soul|explosion+selfdestruct/protect *
てだすけ・だいばくはつ|Helping Hand + Explosion|3|catF crnD igdF pigF|magX frgX irgX|soul|helpinghand/explosion
ワイドガード・じしん|Wide Guard + Earthquake|2|stgW gorW knW igdW irgF|gorF berG berQ camR irgE sgoD||wideguard wideguard/earthquake earthquake
ワイドガード・だいばくはつ|Wide Guard + Explosion|3|stgW gorW knW igdW irgF ggdF|magX frgX sgoX zomX|soul|wideguard/explosion+selfdestruct
ワイドガード・つるぎのまい|Wide Guard + Swords Dance|2|stgW gorW cavW dgdP ggdF|#sd||wideguard+fakeout */swordsdance *
ファストガード・はらだいこ|Quick Guard + Belly Drum|2|wolQ stgW igdW|#bd||quickguard */bellydrum *
ファストガード・つるぎのまい|Quick Guard + Swords Dance|2|wolQ stgW igdW|#sd||quickguard */swordsdance *
じゃくてんはつどう・アクセルロック|Weakness Policy + Accelerock|2|gorB sgrT|magP frgP hunP||accelrock>a */* *
じゃくてんはつどう・バレットパンチ|Weakness Policy + Bullet Punch|2|gorB|sgoP||bulletpunch>a */* *
じゃくてんはつどう・かげうち|Weakness Policy + Shadow Sneak|3|sgrT|knP||shadowsneak>a */* *
おにび・こんじょう|Will-O-Wisp + Guts|2|crnW swoW|berQ berM||willowisp>a */protect+facade *
かえんだま・からげんき|Flame Orb + Facade|1|catF pigF igdF gorB wolC|berF berG sbeF||fakeout+followme+helpinghand */protect facade
さいはい・ふんか|Instruct + Eruption|3|tikI|magC magE magQ|sun|ragepowder instruct/eruption eruption
さいはい・いわなだれ|Instruct + Rock Slide|2|gorI sgrI crnI|gorF camR stgT igdA ggdB sgrR||fakeout+rockslide+healpulse instruct/rockslide rockslide
さいはい・ハイパーボイス|Instruct + Hyper Voice|3|crnI sgrI|sliM ggdM crnM shpA||healpulse+rockslide instruct/hypervoice hypervoice
さいはい・ダイヤストーム|Instruct + Diamond Storm|4|crnI sgrI gorI|dgdS dgdT sgoD||trickroom+rockslide+fakeout instruct/diamondstorm diamondstorm
おさきにどうぞ・ふんか|After You + Eruption|2|pigY catA|magE magQ magP|sun|afteryou afteryou/eruption eruption
おさきにどうぞ・ぜんたいこうげき|After You + Slow Spread|2|pigY catA|sgoD dgdS ggdM irgE magL dgdC||afteryou afteryou/* *
さきおくり・こうげき|Quash + Attack|2|stkQ catQ swoQ|#pr||quash quash/* *
てだすけ・ふんか|Helping Hand + Eruption|1|#hh|magC magE magO|sun|helpinghand helpinghand/eruption eruption
てだすけ・ふぶき|Helping Hand + Blizzard|1|#hh|frgC frgB warB frgO|snow|helpinghand helpinghand/blizzard blizzard
てだすけ・ねっぷう|Helping Hand + Heat Wave|0|#hh|hunH hunN hunP magE tikH||helpinghand helpinghand/heatwave heatwave
てだすけ・ゴールドラッシュ|Helping Hand + Make It Rain|2|#hh|ggdM gstS gstH||helpinghand helpinghand/makeitrain makeitrain
てだすけ・ダイヤストーム|Helping Hand + Diamond Storm|2|#hh|sgoD sgoM dgdS dgdC||helpinghand helpinghand/diamondstorm diamondstorm
てだすけ・ボーンアロー|Helping Hand + Bone Arrow|1|#hh|skeB skeT||helpinghand helpinghand/bonearrow bonearrow
てだすけ・しにがみのかま|Helping Hand + Reaper|2|#hh|reaL reaG||helpinghand helpinghand/soulharvest+doubleironbash *
てだすけ・はなふぶき|Helping Hand + Petal Blizzard|1|catF swoW crnD skeH igdF|horP horM||helpinghand helpinghand/petalblizzard petalblizzard
てだすけ・れいこんのうた|Helping Hand + Requiem|1|#hh|sstP sstM swoS wraN wraM||helpinghand helpinghand/requiem requiem
てだすけ・もろはのずつき|Helping Hand + Head Smash|1|#hh|sgrR cavG||helpinghand helpinghand/headsmash headsmash
パワースポット・ダイヤストーム|Power Spot + Diamond Storm|3|dgdP dgdG|sgoD sgoS sgoM||helpinghand helpinghand/diamondstorm *
パワースポット・ふんか|Power Spot + Eruption|3|dgdP dgdS|magE magC magQ|sun|helpinghand+diamondstorm */eruption eruption
パワースポット・よるのさけび|Power Spot + Night Shriek|3|dgdP dgdS|hunH swoS crnS crnM||helpinghand+diamondstorm */* *
デコレーション・ぜんたいこうげき|Decorate + Spread|2|crnD shpD tikP tikE|#sp||decorate */protect+* *
デコレーション・せんせいわざ|Decorate + Priority|2|crnD shpD|reaL horM stkF wolH gorF||decorate */protect+* *
デコレーション・ボーンアロー|Decorate + Bone Arrow|2|crnD shpD tikP|skeB||decorate */protect+bonearrow bonearrow
コーチング・ぶつりエース|Coaching + Physical Ace|0|wolC igdF igdS gorW gorB sgrC sbeC berC|#ph||coaching coaching/* *
コーチング・いわなだれ|Coaching + Rock Slide|0|wolC igdF gorW sbeC berC|#rs||coaching */rockslide rockslide
とおぼえ・ぶつりエース|Howl + Physical Ace|0|wolH|knG reaL reaS berM horM stgS igdA camR gorF pigR||howl howl/* *
ふくろだたき・ねこだまし|Beat Up + Fake Out|0|wolB|catB catH stkF gorS pigR||beatup beatup/fakeout *
いかく・バークアウト|Intimidate + Snarl|0|wolI wolC wolQ|mgdK fskV fskH swoW||snarl */snarl *
いかく・すてゼリフ|Intimidate + Parting Shot|1|wolI wolQ|catQ mgdK zomM||snarl partingshot/partingshot *
いかく・スキルスワップ|Intimidate + Skill Swap|3|warS sstS crnE sliS|wolI wolM wolB wolC||skillswap>a */* *
うそなき・ねっぷう|Fake Tears + Heat Wave|1|catS zomM|hunH magE magC hunN tikH||faketears faketears/heatwave heatwave
うそなき・れいこんのうた|Fake Tears + Requiem|1|catS zomM|sstP swoS wraN gstS||faketears faketears/* *
いやなおと・ぶつりエース|Screech + Physical Ace|1|catS|#ph||screech screech/* *
いかりのまえば・いわなだれ|Super Fang + Rock Slide|1|catQ|#rs||superfang superfang/rockslide rockslide
いななき・たえぬく|Neigh + Bulk|1|horT stgN|knK zomC fzoC gstQ berC||neigh+nobleroar */* *
あくび・まもる|Yawn + Protect|1|pigN sliF berC|cavW magW zomB cowR knK||yawn */* *
やどりぎ・トゲまもり|Leech Seed + Spiky Shield|1|cowR|magW zomB cavW knK shpF||leechseed spikyshield/* *
しおづけ・まもる|Salt Cure + Protect|2|cavW|cowR magW zomB sstH shpF||saltcure protect/* *
じゅうりょく・さいみんじゅつ|Gravity + Hypnosis|3|warG cavG dgdG|crnH crnG||gravity */taunt+helpinghand hypnosis hypnosis
じゅうりょく・ふぶき|Gravity + Blizzard|2|crnG cavG dgdG|frgR frgC warG warB fskB||gravity */blizzard blizzard
じゅうりょく・いわなだれ|Gravity + Rock Slide|2|crnG warG dgdG|sgrR gorF gorM cavM knG||gravity */* *
キノコのほうし・つるぎのまい|Spore + Swords Dance|1|tikP tikE|#sd||spore spore/swordsdance *
キノコのほうし・わるだくみ|Spore + Nasty Plot|2|tikP tikE|#np||spore spore/nastyplot *
キノコのほうし・はらだいこ|Spore + Belly Drum|2|tikP tikE|#bd||spore spore/bellydrum *
こごえるかぜ・ぜんたいこうげき|Icy Wind + Spread|0|wraV fskV fskH warS swoT wraP|magE ggdM gstS hunP knG tikH crnM mgdB||icywind */* *
わたほうし・こうげき|Cotton Spore + Attack|1|shpT shpS|#pr||cottonspore */* *
りょうかべ・つるぎのまい|Dual Screens + Swords Dance|1|igdH mgdH|#sd||reflect lightscreen/swordsdance *
りょうかべ・わるだくみ|Dual Screens + Nasty Plot|2|igdH mgdH|#np||lightscreen reflect/nastyplot *
りょうかべ・からをやぶる|Dual Screens + Shell Smash|2|igdH mgdH crnW|sgoS||reflect+lightscreen lightscreen/shellsmash *
おきみやげ・つるぎのまい|Memento + Swords Dance|2|zomM zomX|#sd||memento/swordsdance *
おきみやげ・はらだいこ|Memento + Belly Drum|2|zomM zomX|#bd||memento/bellydrum *
しんぴのまもり・ちょうのまい|Safeguard + Quiver Dance|2|shpS igdS sstS|derB gstQ sstM||safeguard */quiverdance *
しんぴのまもり・つるぎのまい|Safeguard + Swords Dance|2|shpS igdS sstS|#sd||safeguard */swordsdance *
ちょうはつ・おいかぜ|Taunt + Tailwind|1|catF catA stkP wolI crnH wraD|#tw|fast|taunt+fakeout */tailwind *
ほろびのうた・ストーカー|Perish Song + Stalker|3|wraP swoP crnP shpP skeP|stkP stkF||perishsong protect protect/protect+fakeout * protect
ほろびのうた・くろいまなざし|Perish Song + Mean Look|3|skeP swoP|wraP crnP warP shpP||meanlook protect protect/perishsong protect *
ほろびのうた・ワーププル|Perish Song + Warp Pull|3|warP|wraP crnP swoP skeP||warppull protect protect/perishsong protect *
ほろびのうた・このゆびとまれ|Perish Song + Follow Me|3|pigF irgF ggdH igdF|wraP crnP swoP warP||followme followme/perishsong protect protect
なかまづくり・いたずらごころ|Entrainment + Prankster|3|crnE|sstH gstH cowR horT derW wraT stgT||entrainment>a */protect+* *
なかまづくり・ようりょくそ|Entrainment + Chlorophyll|3|tikE|magC magE magO|sun|entrainment>a */protect+eruption eruption
サイドチェンジ・かくらん|Ally Switch Trick|3|wraP warA catW|#pr||allyswitch * allyswitch/* *
サイドチェンジ・つるぎのまい|Ally Switch + Swords Dance|3|warA catW wraP|#sd||allyswitch */swordsdance *
いのちのしずく・ねばり|Life Dew Stall|1|shpF cowH sliF derR|knK zomC fzoC gstQ mgdS||followme+ragepowder lifedew/bulkup+curse+coil+quiverdance+swordsdance *
いやしのはどう・ねばり|Heal Pulse Stall|1|shpF sstH cowR gstH shpS|knK berD zomC fzoC sbeB mgdS||* healpulse>a/bulkup+curse+coil+bellydrum+swordsdance *
ダブル ゲンシカイキ|Double Primal|3|magO frgO|irgO||* */* *
ゲンシカイキ・コアかいほう|Primal + Core|4|magO frgO irgO|#co||* */* *
ダブル ゲンシあらし|Primal Fire + Primal Ice|3|magO|frgO||* */* *
メガシンカ・ゲンシカイキ|Mega + Primal|3|#mg|magO frgO irgO||* */* *
メガシンカ・コアかいほう|Mega + Core|3|#mg|#co||* */* *
せんせいわざ ラッシュ|Priority Rush|0|catH stkF pigR|reaL horM horP wolH wolB gorF knP||fakeout */* *
みちづれ・ちょうはつ|Destiny Bond + Taunt|2|wraD fskH|swoT wolI stkF catF||taunt destinybond/* *
たましいのきょうめい・だいばくはつ|Soul Resonance + Explosion|2|magX irgX frgX|irgX sgoX zomX fzoX|soul|explosion/protect+* explosion+selfdestruct
トゲトゲ まもり|Contact Punisher|1|magW zomB|knK cowR ggdH irgT||burningbulwark+banefulbunker */* *
おもてなし・はらだいこ|Hospitality + Belly Drum|3|pigF catF gorW|#bd|host|fakeout+followme+wideguard */bellydrum *
ゲンシマグマ・ねっぷう|Primal Fire + Heat Wave|3|magO|hunH hunN tikH||magmastorm+eruption */heatwave heatwave
ノーてんき・こうげき|Weather Lock|1|stgN cowH sliS|#ph||helpinghand+tailwind */* *
`
  .trim()
  .split("\n")
  .map((r) => {
    const a = r.split("|"),
      x = (s) => [].concat(...s.split(" ").map((k) => (k[0] === "#" ? DB_GRP[k.slice(1)].split(" ") : [k])));
    return { n: a[0], en: a[1], lv: +a[2], A: x(a[3]), B: x(a[4]), bk: a[5], s: a[6].split("/").map((y) => y.split(" ")) };
  });
