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
pig1=pig|friendguard|apple|わんぱく|H32B32D2|holdhands growl tailwhip bodyslam
pig2=pig|sheerforce|sash|ようき|H32S32B2|dragoncheer fakeout helpinghand protect
pig3=pig|sheerforce|t_normal|ひかえめ|C32S32H2|round swift fakeout protect
cow1=cow|cloudnine|goldbar|わんぱく|H32B32D2|tickle growl junglehealing bodyslam
cow2=cow|thickhide|helmet|おだやか|H32D32B2|aromaticmist pollenpuff healpulse spikyshield
cow3=cow|souryoku|muscle|いじっぱり|H32A32B2|bulldoze powerwhip helpinghand protect
mag1=magmagolem|flamebody|t_fire|ひかえめ|C32H32S2|burningjealousy incinerate powergem protect
mag2=magmagolem|solarpower|sash|ひかえめ|C32H32S2|firepledge armorcannon powergem protect
mag3=magmagolem|flamebody|clay|わんぱく|H32B32D2|smokescreen willowisp bulldoze stealthrock
mag4=magmagolem|drought|specs|おくびょう|C32S32H2|armorcannon eruption heatwave powergem
mag5=magmagolem|flamebody|lifeorb|ひかえめ|C32H32S2|sandsearstorm heatwave powergem protect
frg1=frostgolem|snowwarning|t_ice|おくびょう|C32S32H2|bleakwindstorm glaciate powergem protect
frg2=frostgolem|compoundeyes|lifeorb|ひかえめ|C32S32H2|bleakwindstorm sandsearstorm blizzard protect
frg3=frostgolem|slushrush|sash|おくびょう|C32S32H2|icepledge glaciate powergem protect
frg4=frostgolem|slushrush|goldbar|おだやか|H32D32S2|mirrorcoat glaciate stealthrock protect
kn1=knight|undyingknight|sash|いじっぱり|A32S32H2|spiritbreak ironhead helpinghand protect
kn2=knight|undyingknight|mango|しんちょう|H32D32S2|craftyshield spiritbreak taunt protect
kn3=knight|undyingknight|muscle|ようき|A32S32H2|bulldoze phantomslash ironhead protect
wol1=wolf|packbond|apple|ようき|A32S32H2|howl growl scaryface crunch
wol2=wolf|nighthunter|t_dark|ようき|A32S32H2|assurance crunch suckerpunch protect
wol3=wolf|packbond|melon|ようき|A32S32H2|howl breakingswipe assurance protect
shp1=sheep|wool|apple|ずぶとい|H32B32D2|sing babydolleyes growl round
shp2=sheep|hospitality|sash|ひかえめ|H32C32D2|round hypervoice helpinghand protect
shp3=sheep|telepathy|goldbar|おだやか|H32D32B2|pollenpuff aromaticmist followme protect
shp4=sheep|wool|helmet|わんぱく|H32B32D2|spotlight cottonspore healpulse protect
shp5=sheep|telepathy|t_normal|ひかえめ|H32C32B2|boomburst energyball followme protect
shp6=sheep|wool|goldbar|おだやか|H32D32B2|sweetscent wish yawn bodyslam
hor1=horse|rattled|coin|ようき|A32S32H2|scaryface neigh tailwhip doubleedge
hor2=horse|hardhoof|muscle|ようき|A32S32H2|bulldoze gallop tailwind protect
der1=deer|chlorophyll|t_grass|おくびょう|C32S32H2|springtidestorm energyball weatherball protect
der2=deer|sapsipper|mango|おくびょう|H32S32C2|sweetscent stringshot helpinghand energyball
der3=deer|chlorophyll|sash|おくびょう|C32S32H2|grasspledge leafstorm tailwind protect
der4=deer|sapsipper|apple|おくびょう|H32S32D2|floralhealing pollenpuff lifedew spikyshield
ber1=bear|guts|apple|いじっぱり|H32A32B2|holdhands scaryface bearhug crunch
ber2=bear|guts|sash|いじっぱり|A32H32S2|headlongrush crunch suckerpunch protect
ber3=bear|hibernate|helmet|わんぱく|H32B32D2|breakingswipe yawn coaching protect
cat1=wildcat|technician|lifeorb|ようき|A32S32H2|assurance fakeout breakingswipe protect
cat2=wildcat|lastone|goldbar|ようき|H32S32B2|sandattack scaryface tickle swift
cat3=wildcat|prankster|mango|ようき|H32S32D2|matblock fakeout helpinghand taunt
gor1=gorilla|sandforce|t_rock|いじっぱり|A32H32S2|headlongrush rockslide fakeout protect
gor2=gorilla|sandstream|apple|わんぱく|H32A32B2|matblock bulldoze fakeout rockslide
gor3=gorilla|ironfist|sash|いじっぱり|A32H32S2|psychup rockslide stoneedge protect
cav1=cavegolem|sturdy|helmet|わんぱく|H32B32D2|magneticflux bulldoze ironhead protect
cav2=cavegolem|rockhead|muscle|ゆうかん|H32A32D2|headlongrush headsmash ironhead protect
cav3=cavegolem|cloudnine|apple|わんぱく|H32B32D2|harden sandattack rockblast spikes
wra1=frostwraith|snowwarning|t_ice|おくびょう|C32S32H2|bleakwindstorm luminacrash blizzard protect
wra2=frostwraith|chillskin|sash|おくびょう|C32S32H2|mistyexplosion glaciate shadowball protect
wra3=frostwraith|spectralfrost|mango|おくびょう|H32S32C2|heartswap icywind willowisp protect
rea1=reaver|reaper|sash|いじっぱり|A32S32H2|assurance doubleironbash bulletpunch protect
rea2=reaver|toughclaws|lifeorb|いじっぱり|A32S32H2|psychup bulletpunch doubleironbash protect
sst1=spiritstag|regenerator|sash|おくびょう|C32S32H2|luminacrash springtidestorm tailwind protect
sst2=spiritstag|naturalcure|apple|おだやか|H32D32B2|junglehealing floralhealing luminacrash protect
sst3=spiritstag|regenerator|mango|おくびょう|H32S32D2|heartswap helpinghand matchagotcha protect
sst4=spiritstag|soulresonance|sash|おくびょう|C32S32H2|mistyexplosion requiem swift protect
sgo1=spiritgolem|stamina|helmet|ゆうかん|H32A32D2|bulldoze spiritbreak shadowpunch protect
gst1=goldstag|harmony|wise|ひかえめ|C32S32H2|matchagotcha makeitrain pollenpuff protect
gst2=goldstag|healer|apple|おだやか|H32D32C2|junglehealing magneticflux makeitrain spikyshield
gst3=goldstag|harmony|t_grass|ひかえめ|C32S32H2|grasspledge makeitrain energyball protect
stg1=stag|unaware|apple|わんぱく|H32B32D2|tailwhip scaryface smartstrike bodypress
stg2=stag|antler|sash|ようき|A32S32H2|bulldoze smartstrike wideguard protect
stg3=stag|cloudnine|goldbar|しんちょう|H32D32B2|magneticflux craftyshield ironhead helpinghand
zom1=zombie|undead|apple|わんぱく|H32B32D2|poisongas venomdrench crunch protect
zom2=zombie|rottenbody|helmet|わんぱく|H32B32D2|poisongas banefulbunker slackoff crunch
zom3=zombie|undead|rotten|ゆうかん|H32A32D2|smokescreen lick horde crunch
ske1=skeleton|skilllink|lifeorb|ひかえめ|C32S32H2|sludgewave bonearrow nightdaze protect
ske2=skeleton|sniper|sash|おくびょう|H32S32C2|poisongas venomdrench hex protect
ske3=skeleton|sniper|t_ghost|おくびょう|C32S32H2|focusenergy snipe shadowball protect
ske4=skeleton|keeneye|apple|おくびょう|H32S32D2|acupressure spiritshock hex painsplit
fzo1=frostzombie|oblivious|goldbar|わんぱく|H32B32D2|growl haze iceshard darkfang
fzo2=frostzombie|icebody|helmet|わんぱく|H32B32D2|poisongas banefulbunker icywind crunch
hun1=huntress|tsukenerau|t_fire|おくびょう|C32S32H2|armorcannon darkpulse tailwind protect
hun2=huntress|tsukenerau|sash|おくびょう|C32S32H2|firepledge burningjealousy darkpulse protect
hun3=huntress|tsukenerau|wise|おくびょう|C32S32H2|darkvoid nastyplot heatwave protect
sbe1=spiritbear|guts|apple|わんぱく|H32B32D2|psychup spiritmaul bodyslam slackoff
sbe2=spiritbear|spiritfur|helmet|わんぱく|H32B32A2|spiritbreak breakingswipe helpinghand protect
swo1=spiritwolf|prankster|sash|おくびょう|H32S32C2|darkvoid nightshriek taunt protect
swo2=spiritwolf|nighthunter|wise|おくびょう|C32S32H2|luminacrash nightshriek icywind protect
swo3=spiritwolf|prankster|mango|おくびょう|H32S32B2|craftyshield helpinghand snarl tailwind
sgr1=spiritgorilla|ironfist|muscle|ゆうかん|H32A32D2|headlongrush rockslide ghosthand protect
sgr2=spiritgorilla|rockhead|sash|いじっぱり|A32S32H2|psychup headsmash ghosthand protect
irg1=irongolem|ironbody|helmet|ゆうかん|H32A32D2|magneticflux bodypress heavyslam protect
irg2=irongolem|telepathy|apple|ゆうかん|H32A32D2|bulldoze heavyslam followme protect
irg3=irongolem|ironbody|goldbar|わんぱく|H32B32D2|harden holdhands bodypress rest
igd1=ironguardian|friendguard|sash|ようき|H32S32D2|matblock followme feint guardianbash
igd2=ironguardian|friendguard|apple|しんちょう|H32D32S2|spotlight gearup guardianbash protect
ggd1=goldguardian|hospitality|helmet|わんぱく|H32B32D2|spotlight aromaticmist guardianbash kingsshield
ggd2=goldguardian|goldguard|t_normal|ひかえめ|H32C32D2|boomburst makeitrain round protect
dgd1=diamondguardian|powerspot|apple|ゆうかん|H32A32D2|bulldoze diamondstorm gearup kingsshield
mgd1=moonguardian|moonguard|sash|いじっぱり|A32H32S2|breakingswipe moonlightjudge quash protect
fsk1=frostskeleton|slushrush|t_ice|ひかえめ|C32S32H2|glaciate bleakwindstorm darkpulse protect
fsk2=frostskeleton|sniper|sash|おくびょう|C32S32H2|darkvoid sludgewave blizzard protect
fsk3=frostskeleton|keeneye|wise|おくびょう|C32S32H2|icepledge darkpulse freezedry protect
war1=warper|snowwarning|wise|ひかえめ|H32C32S2|bleakwindstorm luminacrash blizzard protect
war2=warper|clearbody|apple|なまいき|H32D32C2|heartswap trickroom icywind recover
war3=warper|snowbody|sash|れいせい|H32C32D2|mistyexplosion trickroom blizzard protect
stk1=stalker|stalker|muscle|ようき|A32S32H2|assurance phantomslash fakeout protect
stk2=stalker|stalker|sash|ようき|A32S32H2|spiritbreak kowtowcleave fakeout protect
crn1=crone|mooncradle|apple|おだやか|H32D32S2|charm babydolleyes tearfullook nightdaze
crn2=crone|sheerforce|wise|ひかえめ|H32C32D2|round hypervoice helpinghand protect
crn3=crone|prankster|mango|おだやか|H32D32S2|darkvoid venomdrench poisongas taunt
crn4=crone|mooncradle|t_normal|れいせい|H32C32D2|boomburst darkpulse trickroom protect
crn5=crone|prankster|sash|ずぶとい|H32B32D2|dragoncheer gearup helpinghand taunt
tik1=tikiterror|chlorophyll|t_grass|おくびょう|C32S32H2|grasspledge solarbeam heatwave protect
tik2=tikiterror|drought|sash|ひかえめ|C32S32H2|matchagotcha grasspledge sleeppowder protect
tik3=tikiterror|chlorophyll|mango|おくびょう|H32S32D2|sweetscent stringshot acidspray energyball
tik4=tikiterror|drought|wise|おくびょう|C32S32H2|acidspray incinerate heatwave protect
tik5=tikiterror|sheerforce|lifeorb|ひかえめ|C32S32H2|springtidestorm round heatwave protect
sli1=slime|regenerator|t_normal|れいせい|H32C32D2|boomburst icebeam trickroom protect
sli2=slime|unaware|apple|ずぶとい|H32B32D2|round acidspray followme recover
sli3=slime|cloudnine|goldbar|ずぶとい|H32B32D2|minimize tackle acidarmor acupressure
sli4=slime|regenerator|rotten|なまいき|H32D32B2|holdhands charm tackle acidspray
cam1=camel|sandstream|sash|ようき|A32S32H2|headlongrush rockslide tailwind protect
cam2=camel|technician|muscle|ようき|A32S32H2|bulldoze quickattack helpinghand protect
cam3=camel|sandrush|apple|ようき|H32S32A2|sandattack sandtomb tailwind rockslide
hunF=huntress|flashfire|sash|おくびょう|C32S32H2|heatwave nightshriek darkpulse protect
hunG=huntress|flashfire|t_fire|おくびょう|C32S32H2|nastyplot heatwave armorcannon protect
zomA=zombie|angerpoint|apple|ゆうかん|H32A32D2|crunch suckerpunch brutalswing protect
zomG=zombie|angerpoint|sash|いじっぱり|H32A32D2|crunch slackoff suckerpunch protect
irgB=irongolem|ironbarbs|helmet|わんぱく|H32B32D2|followme bodypress heavyslam kingsshield
irgS=irongolem|ironbarbs|apple|わんぱく|H32B32A2|irondefense bodypress rockslide protect
igdN=ironguardian|soundproof|sash|ようき|A32S32H2|followme helpinghand guardianbash protect
igdM=ironguardian|soundproof|muscle|ようき|A32S32H2|meteormash rockslide swordsdance protect
derF=deer|sapsipper|coin|ようき|H32S32A2|flowertrick helpinghand tailwind leafblade
frgF=frostgolem|snowwarning|mango|おくびょう|C32S32H2|frostbreath blizzard powergem protect
fskF=frostskeleton|sniper|lifeorb|おくびょう|C32S32H2|frostbreath darkpulse blizzard protect
shpE=sheep|telepathy|sash|なまいき|H32C32D2|entrainment boomburst helpinghand protect
pigE=pig|friendguard|goldbar|ようき|H32S32B2|entrainment followme fakeout protect
horD=horse|rattled|muscle|いじっぱり|A32S32H2|doubleedge leafblade petalblizzard protect
magF=magmagolem|flamebody|mango|ひかえめ|C32H32S2|flamethrower lavaplume powergem protect
sliE=slime|regenerator|mango|なまいき|H32D32B2|entrainment helpinghand followme hypervoice
`
  .trim()
  .split("\n")
  .forEach((r) => {
    const a = r.split("=");
    DB_SETS[a[0]] = a[1].split("|");
  });

// DB_COMBO: 1行 = "なまえ|English|むずかしさ0-5|せんぱつA|せんぱつB|ひかえの このみ|A の うごき/B の うごき|w|とくせい"
//   ・さいごの w = あまり つよくない コンボ(よわい CPU ほど よく つかう)
//   ・とくせい = この コンボで いかす とくせい(「,」くぎり)。CPU は これが ある コンボを ゆうせんして えらぶ(25_double_ai の DB_ABIL)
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
  at: "pigR cowT cow3 magQ mag1 mag5 frgC frg2 kn3 wolH wol2 horP hor2 derC der1 berQ ber2 catH cat1 gorF gor1 cavM cav2 wraT wra1 reaS rea1 sstT sst1 sgoD sgo1 stgT stg2 zomS skeB ske1 fzoI hunH hun1 sbeR swo2 sgrR sgr1 irgE irg2 igdA ggdB ggd2 dgdS fskB fsk1 warB war1 stkF stk2 crn2 crnS tikH tik5 sli1 camT cam2 gstS gst1 mgdB mgd1",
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
このゆびとまれ・こんじょう|Follow Me + Guts|1|#fm|berF berG sbeF||followme followme/protect facade||guts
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
いたずらごころ・トリックルーム|Prankster Trick Room|2|crnT crnI|#tb|tr|trickroom */protect+* *||prankster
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
はれ・ようりょくそ|Sun + Chlorophyll|0|magE magC magO|derC tikS derB|sun|* */* *||drought,chlorophyll
はれ・ねむりごな|Sun + Sleep Powder|1|magE magC|tikS|sun|heatwave+protect */sleeppowder *||drought,chlorophyll
ひでり・サンパワー|Drought + Solar Power|1|tikD tikM|magQ magP|sun|heatwave+ragepowder */eruption+heatwave *||drought,solarpower
ひでり・ふんか|Drought + Eruption|1|tikD tikI tikM|magC magE magQ|sun|ragepowder+heatwave */eruption eruption||drought
はれ・ソーラービーム|Sun + Solar Beam|1|magE magC|tikD tikM tikS|sun|heatwave+eruption */solarbeam *||drought
にほんばれ・おいかぜ|Sunny Day + Tailwind|2|derW|magQ hunH hunN|sun|sunnyday tailwind/* *
ゆき・ふぶき・ゆきかき|Snow + Slush Rush Blizzard|0|warB wraT frgB|frgR fskB fskW|snow|blizzard */blizzard blizzard||snowwarning,slushrush
ゆき・ウェザーボール|Snow + Weather Ball|0|warB wraT|fskW frgR|snow|* */weatherball+blizzard *||snowwarning,slushrush
ゲンシふぶき・ふぶき|Primal Snow + Blizzard|3|frgO|fskB fskW warB wraT|snow|iteruhado+blizzard */blizzard blizzard
オーロラベール・つるぎのまい|Aurora Veil + Swords Dance|2|wraV|#sd|snow|auroraveil */swordsdance *
オーロラベール・わるだくみ|Aurora Veil + Nasty Plot|2|wraV|hunN swoS crnS||auroraveil */nastyplot *
ゆきふらし・オーロラベール|Snow Warning + Aurora Veil|2|warB frgB wraT frgO|fskV fzoV|snow|blizzard+protect */auroraveil *||snowwarning
すなあらし・すなかき|Sand + Sand Rush|0|gorS gorM gorI|camR camD|sand|fakeout+rockslide */rockslide *||sandstream,sandrush
すなおこし・すなのちから|Sand Stream + Sand Force|0|camS camF|gorF|sand|rockslide+followme */rockslide *||sandstream,sandforce
すなかき・はらだいこ|Sand Rush + Belly Drum|2|gorS gorI gorW|camD|sand|fakeout */bellydrum *||sandstream,sandrush
まんげつ・あくのちから|Full Moon Dark Rush|4|mgdS mgdB mgdC|crnS wolH wolM stkS hunS zomS reaL|moon|* */* *||moonguard
げっしょく・コアかいほう|Eclipse Core|4|catF pigF igdF camF|mgdC|moon|fakeout+followme+helpinghand */* *||moonguard
テレパシー・じしん|Telepathy + Earthquake|1|irgT shpT shpA|gorF irgE cavM sgoD berG berQ camR||helpinghand+followme helpinghand/earthquake earthquake||telepathy
テレパシー・はなふぶき|Telepathy + Petal Blizzard|1|irgT shpT shpA|horP horM||helpinghand+followme helpinghand/petalblizzard petalblizzard||telepathy
テレパシー・ぶんまわす|Telepathy + Brutal Swing|2|irgT shpT shpA|reaB zomS mgdB||helpinghand helpinghand/brutalswing brutalswing||telepathy
テレパシー・ふんえん|Telepathy + Lava Plume|2|irgT|magL||helpinghand+followme helpinghand/lavaplume lavaplume||telepathy
テレパシー・だいばくはつ|Telepathy + Explosion|1|magX frgX sgoX zomX fzoX|irgE irgT shpT|soul|explosion+selfdestruct/* *||telepathy
そうしょく・はなふぶき|Sap Sipper + Petal Blizzard|1|derS|horP horM||* */petalblizzard petalblizzard||sapsipper
そうしょく・タネマシンガン|Sap Sipper + Bullet Seed|2|camT|derS||bulletseed>a */protect+leafblade *||sapsipper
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
じゃくてんはつどう・かげうち|Weakness Policy + Shadow Sneak|3|sgrT|knP||shadowsneak>a */* *||weakarmor
おにび・こんじょう|Will-O-Wisp + Guts|2|crnW swoW|berQ berM||willowisp>a */protect+facade *||guts
かえんだま・からげんき|Flame Orb + Facade|1|catF pigF igdF gorB wolC|berF berG sbeF||fakeout+followme+helpinghand */protect facade||guts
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
てだすけ・ボーンアロー|Helping Hand + Bone Arrow|1|#hh|skeB skeT||helpinghand helpinghand/bonearrow bonearrow||skilllink
てだすけ・しにがみのかま|Helping Hand + Reaper|2|#hh|reaL reaG||helpinghand helpinghand/soulharvest+doubleironbash *
てだすけ・はなふぶき|Helping Hand + Petal Blizzard|1|catF swoW crnD skeH igdF|horP horM||helpinghand helpinghand/petalblizzard petalblizzard
てだすけ・れいこんのうた|Helping Hand + Requiem|1|#hh|sstP sstM swoS wraN wraM||helpinghand helpinghand/requiem requiem
てだすけ・もろはのずつき|Helping Hand + Head Smash|1|#hh|sgrR cavG||helpinghand helpinghand/headsmash headsmash||rockhead
パワースポット・ダイヤストーム|Power Spot + Diamond Storm|3|dgdP dgdG|sgoD sgoS sgoM||helpinghand helpinghand/diamondstorm *||powerspot
パワースポット・ふんか|Power Spot + Eruption|3|dgdP dgdS|magE magC magQ|sun|helpinghand+diamondstorm */eruption eruption||powerspot
パワースポット・よるのさけび|Power Spot + Night Shriek|3|dgdP dgdS|hunH swoS crnS crnM||helpinghand+diamondstorm */* *||powerspot
デコレーション・ぜんたいこうげき|Decorate + Spread|2|crnD shpD tikP tikE|#sp||decorate */protect+* *
デコレーション・せんせいわざ|Decorate + Priority|2|crnD shpD|reaL horM stkF wolH gorF||decorate */protect+* *
デコレーション・ボーンアロー|Decorate + Bone Arrow|2|crnD shpD tikP|skeB||decorate */protect+bonearrow bonearrow||skilllink
コーチング・ぶつりエース|Coaching + Physical Ace|0|wolC igdF igdS gorW gorB sgrC sbeC berC|#ph||coaching coaching/* *
コーチング・いわなだれ|Coaching + Rock Slide|0|wolC igdF gorW sbeC berC|#rs||coaching */rockslide rockslide
とおぼえ・ぶつりエース|Howl + Physical Ace|0|wolH|knG reaL reaS berM horM stgS igdA camR gorF pigR||howl howl/* *
ふくろだたき・ねこだまし|Beat Up + Fake Out|0|wolB|catB catH stkF gorS pigR||beatup beatup/fakeout *
いかく・バークアウト|Intimidate + Snarl|0|wolI wolC wolQ|mgdK fskV fskH swoW||snarl */snarl *||intimidate
いかく・すてゼリフ|Intimidate + Parting Shot|1|wolI wolQ|catQ mgdK zomM||snarl partingshot/partingshot *||intimidate
いかく・スキルスワップ|Intimidate + Skill Swap|3|warS sstS crnE sliS|wolI wolM wolB wolC||skillswap>a */* *||intimidate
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
ほろびのうた・ストーカー|Perish Song + Stalker|3|wraP swoP crnP shpP skeP|stkP stkF||perishsong protect protect/protect+fakeout * protect||stalker
ほろびのうた・くろいまなざし|Perish Song + Mean Look|3|skeP swoP|wraP crnP warP shpP||meanlook protect protect/perishsong protect *
ほろびのうた・ワーププル|Perish Song + Warp Pull|3|warP|wraP crnP swoP skeP||warppull protect protect/perishsong protect *
ほろびのうた・このゆびとまれ|Perish Song + Follow Me|3|pigF irgF ggdH igdF|wraP crnP swoP warP||followme followme/perishsong protect protect
なかまづくり・いたずらごころ|Entrainment + Prankster|3|crnE|sstH gstH cowR horT derW wraT stgT||entrainment>a */protect+* *||prankster
なかまづくり・ようりょくそ|Entrainment + Chlorophyll|3|tikE|magC magE magO|sun|entrainment>a */protect+eruption eruption||chlorophyll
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
ノーてんき・こうげき|Weather Lock|1|stgN cowH sliS|#ph||helpinghand+tailwind */* *||cloudnine
りんしょう・りんしょう|Round + Round|1|shp2 crn2 pig3|sli2 ggd2 tik5||round round/round round
りんしょう・おもてなし|Round + Hospitality|2|crn2 tik5|shp2|host|round round/round round||hospitality
ほのお・くさの ちかい|Fire + Grass Pledge|2|mag2 hun2|der3 tik1 tik2 gst3|sun|firepledge firepledge/grasspledge grasspledge
ほのお・こおりの ちかい|Fire + Ice Pledge|2|mag2 hun2|frg3 fsk3||firepledge firepledge/icepledge icepledge
くさ・こおりの ちかい|Grass + Ice Pledge|2|der3 tik1 gst3|frg3 fsk3||grasspledge grasspledge/icepledge icepledge
ばくおんぱ・テレパシー|Boomburst + Telepathy|2|irgT irgE irgX|crn4 sli1 ggd2||helpinghand+heavyslam+rockslide */boomburst boomburst||telepathy
ばくおんぱ・ゴースト|Boomburst + Ghost|2|crn4 sli1 ggd2 shp5|#gs||boomburst boomburst/* *
ばくおんぱ・トリックルーム|Boomburst + Trick Room|2|sgoT skeT|sli1 crn4 ggd2|tr|trickroom */protect boomburst
ばくおんぱ・てだすけ|Boomburst + Helping Hand|2|knW skeH sstH|crn4 sli1 ggd2||helpinghand helpinghand/boomburst boomburst
ばくおんぱ・ワイドガード|Boomburst + Wide Guard|3|ggdF igdW stgW|crn4 sli1 shp5||wideguard wideguard/boomburst boomburst
ダブル ばくおんぱ|Double Boomburst|2|shp5|crn4 sli1 ggd2||boomburst */protect boomburst
ヘドロウェーブ・テレパシー|Sludge Wave + Telepathy|2|irgT shpT|ske1 fsk2||helpinghand+followme */sludgewave sludgewave||telepathy
ヘドロウェーブ・あく|Sludge Wave + Dark|1|ske1|rea1 stk1 wol2 zomB||sludgewave sludgewave/* *
ダメおし・ねこだまし|Assurance + Fake Out|1|#fo|wol2 rea1 stk1||fakeout */assurance *
ダメおし・いわなだれ|Assurance + Rock Slide|1|#rs|wol2 cat1 rea1||rockslide rockslide/assurance assurance
ダメおし・スピードスター|Assurance + Swift|0|pig3 cat2|wol2 rea1 stk1||swift+fakeout swift/assurance assurance
ダメおし・ふくろだたき|Assurance + Beat Up|2|catB|wol2 rea1||beatup beatup/assurance assurance
じならし・テレパシー|Bulldoze + Telepathy|0|irgT shpT irgE|cow3 kn3 hor2 gor2 sgo1||followme+helpinghand+rockslide */bulldoze bulldoze||telepathy
じならし・ぜんたいこうげき|Bulldoze + Spread|0|hor2 cam2 kn3|magE ggdM gstS tikH||bulldoze */* *
じならし・じゃくてんはつどう|Bulldoze + Weakness Policy|3|cam2 kn3 hor2 cow3|magP frgP||bulldoze */* *
じならし・ワイドガード|Bulldoze + Wide Guard|1|stgW gorW knW|cow3 hor2 cam2 cav1||wideguard wideguard/bulldoze bulldoze
ミストバースト・ノーマル|Misty Explosion + Normal|1|wra2 war3 sst4|horP pigR hor2 shpF sliF||mistyexplosion/* *
ミストバースト・まもる|Misty Explosion + Protect|1|wra2 war3 sst4|#pr|soul|mistyexplosion/protect *
ミストバースト・たましいのきょうめい|Misty Explosion + Soul Resonance|2|wra2 war3|sstP swoS sgoS sbeR|soul|mistyexplosion/protect *||soulresonance
ミストバースト・トリックルーム|Misty Explosion + Trick Room|3|war3|#tb|tr|trickroom mistyexplosion/* protect+*
スピードスター・ひかりのたば|Swift Barrage|0|pig3 sst4|hunH ggdM tikH||swift swift/* *
やきつくす・はれ|Incinerate + Sun|0|tik4|mag1|sun|incinerate+acidspray incinerate/burningjealousy+incinerate *
しっとのほのお・はれ|Burning Jealousy + Sun|1|tikD tik4 tikI|mag1 hun2|sun|* */burningjealousy *||drought
しっとのほのお・こんじょう|Burning Jealousy + Facade|1|mag1 hun2|berG sbeF berF||burningjealousy */protect facade||guts
こごえるせかい・ぜんたいこうげき|Glaciate + Spread|0|frg1 fsk1 wra2|magE ggdM gstS hunP tikH||glaciate */* *
こごえるせかい・こわいかお|Glaciate Slow Lock|0|frg3 fsk1|hor1 stg1 cat2||glaciate glaciate/scaryface *
こごえるせかい・はらだいこ|Glaciate + Belly Drum|2|frg4 fsk1 wra2|#bd||glaciate glaciate/bellydrum *
こがらしあらし・おいかぜ|Bleakwind + Tailwind|1|#tw|frg1 wra1 fsk1 war1|fast|tailwind */bleakwindstorm bleakwindstorm
こがらしあらし・じゅうりょく|Bleakwind + Gravity|2|crnG cavG|frg1 fsk1 war1 wra1 frg2||gravity */bleakwindstorm bleakwindstorm
こがらし・はるの あらし|Bleakwind + Springtide|1|frg1 wra1 fsk1|der1 sst1 tik5||bleakwindstorm */springtidestorm *
こがらし・ねっさの あらし|Bleakwind + Sandsear|1|wra1 war1 fsk1|mag5||bleakwindstorm */sandsearstorm *
はる・ねっさの あらし|Springtide + Sandsear|1|der1 sst1 tik5|mag5 frg2||springtidestorm */sandsearstorm *
ねっさのあらし・じゅうりょく|Sandsear + Gravity|2|warG crnG|mag5 frg2||gravity */sandsearstorm sandsearstorm
ねっさのあらし・おいかぜ|Sandsear + Tailwind|1|#tw|mag5 frg2|fast|tailwind */sandsearstorm *
はるのあらし・はれ|Springtide + Sun|1|magE magC mag4|der1|sun|* */springtidestorm *||drought
はるのあらし・てだすけ|Springtide + Helping Hand|1|#hh|der1 sst1 tik5||helpinghand helpinghand/springtidestorm springtidestorm
シャカシャカほう・このゆびとまれ|Matcha Gotcha + Follow Me|1|#fm|gst1 sst3 tik2||followme followme/matchagotcha matchagotcha
シャカシャカほう・てだすけ|Matcha Gotcha + Helping Hand|1|#hh|gst1 tik2||helpinghand helpinghand/matchagotcha matchagotcha
シャカシャカほう・ねばり|Matcha Gotcha Drain|1|cow2 der4 sst2|gst1 tik2||healpulse+pollenpuff+luminacrash */matchagotcha matchagotcha
ワイドブレイカー・いかく|Breaking Swipe + Intimidate|1|wolI wolC wolM|ber3 mgd1 sbe2||snarl+crunch */breakingswipe *||intimidate
ワイドブレイカー・つるぎのまい|Breaking Swipe + Swords Dance|1|ber3 sbe2 cat1|#sd||breakingswipe breakingswipe/swordsdance *
ワイドブレイカー・とおぼえ|Breaking Swipe + Howl|0|wol1|wol3 cat1 ber3 sbe2 mgd1||howl howl/breakingswipe *
アシッドボム・ねっぷう|Acid Spray + Heat Wave|1|tik3 sli2|hunH hunN tikH magE||acidspray acidspray/heatwave heatwave
アシッドボム・とくしゅエース|Acid Spray + Special Ace|0|tik3 sli2 sli4|swoS gstS crnS wraN hun1||acidspray acidspray/* *
ルミナコリジョン・とくしゅエース|Lumina Crash + Special Ace|1|sst1 swo2 sst2 wra1|hunH gstS crnS crnM ggdM hun1||luminacrash luminacrash/* *
ルミナコリジョン・ぜんたいこうげき|Lumina Crash + Spread|1|sst1 swo2 war1|#sp||luminacrash */* *
ルミナコリジョン・ダブル|Double Lumina Crash|1|sst1 swo2|wra1 war1||luminacrash */luminacrash *
ソウルクラッシュ・バークアウト|Spirit Break + Snarl|1|kn1 sbe2 stk2 sgo1|wolI mgdK fskV swoW||spiritbreak */snarl snarl
ソウルクラッシュ・つるぎのまい|Spirit Break + Swords Dance|1|kn2 sbe2 stk2|#sd||spiritbreak */swordsdance *
ぶちかまし・ねこだまし|Headlong Rush + Fake Out|1|#fo|cav2 ber2 sgr1 cam1||fakeout */headlongrush *
ぶちかまし・てだすけ|Headlong Rush + Helping Hand|1|#hh|gor1 cav2 ber2 sgr1||helpinghand helpinghand/headlongrush headlongrush
ぶちかまし・トリックルーム|Headlong Rush + Trick Room|2|warT dgdT sgoT crnT|cav2 sgr1|tr|trickroom */protect headlongrush
ぶちかまし・おいかぜ|Headlong Rush + Tailwind|1|#tw|gor1 cav2 ber2|fast|tailwind */headlongrush *
ぶちかまし・いやし|Headlong Rush + Heal|1|cow2 shp3 sstH|gor1 cav2 ber2||* healpulse+pollenpuff>a/headlongrush *
アーマーキャノン・はれ|Armor Cannon + Sun|1|tikD tikM tik4|mag2 hun1 mag4|sun|* */armorcannon armorcannon||drought
アーマーキャノン・てだすけ|Armor Cannon + Helping Hand|1|#hh|mag2 hun1 mag4||helpinghand helpinghand/armorcannon armorcannon
アーマーキャノン・ねこだまし|Armor Cannon + Fake Out|1|#fo|mag2 hun1 mag4||fakeout */armorcannon *
かふんだんご・はらだいこ|Pollen Puff + Belly Drum|2|cow2 shp3 der4|#bd||* pollenpuff>a/bellydrum *
かふんだんご・とつげき|Pollen Puff + Reckless|1|cow2 shp3 der4|pigR sgrR horP ber2||* pollenpuff>a/* *
フラワーヒール・はらだいこ|Floral Healing + Belly Drum|2|sst2 der4|#bd||* floralhealing>a/bellydrum *
フラワーヒール・ねばり|Floral Healing Stall|1|sst2 der4|knK zomC fzoC sbeC berC||* floralhealing>a/* *
ジャングルヒール・からげんき|Jungle Healing + Facade|1|cow1 sst2 gst2|sbeF berF berG||junglehealing */protect facade||guts
ジャングルヒール・つるぎのまい|Jungle Healing + Swords Dance|1|cow1 sst2 gst2|#sd||* junglehealing/swordsdance *
じばそうさ・ボディプレス|Magnetic Flux + Body Press|2|cav1 stg3 gst2|irg1 irgF||magneticflux magneticflux/bodypress bodypress
じばそうさ・はらだいこ|Magnetic Flux + Belly Drum|2|cav1 stg3 irg1|#bd||magneticflux */bellydrum *
じばそうさ・こうげき|Magnetic Flux + Attack|0|cav1 stg3 irg1|#at||magneticflux */* *
アシストギア・ぜんたいこうげき|Gear Up + Spread|1|igd2 crn5 dgd1|#sp||gearup gearup/* *
アシストギア・ぶつりエース|Gear Up + Physical Ace|1|igd2 crn5|#ph||gearup gearup/* *
アシストギア・ダブルエース|Gear Up Double Ace|2|dgd1|reaL sgoD knM berM||gearup diamondstorm/* *
アロマミスト・ちょうのまい|Aromatic Mist + Quiver Dance|1|cow2 shp3 ggd1|derB gstQ sstM||aromaticmist */quiverdance *
アロマミスト・わるだくみ|Aromatic Mist + Nasty Plot|1|cow2 shp3 ggd1|#np||aromaticmist */nastyplot *
エールのうた・ボーンアロー|Cheer Song + Bone Arrow|1|pig2 crn5|skeB skeT||dragoncheer helpinghand/bonearrow bonearrow||skilllink
エールのうた・きゅうしょ|Cheer Song + Crits|1|pig2 crn5|knG wol2 ske3 horP reaL||dragoncheer helpinghand/* *
きあいだめ・ねらいうち|Focus Energy + Snipe|1|#fo|ske3||fakeout */focusenergy snipe
きあいだめ・このゆびとまれ|Focus Energy + Follow Me|1|#fm|ske3||followme */focusenergy snipe
たたみがえし・つるぎのまい|Mat Block + Swords Dance|1|cat3 gor2 igd1|#sd||matblock */swordsdance *
たたみがえし・はらだいこ|Mat Block + Belly Drum|2|cat3 gor2 igd1|#bd||matblock */bellydrum *
たたみがえし・わるだくみ|Mat Block + Nasty Plot|2|cat3 gor2 igd1|#np||matblock */nastyplot *
たたみがえし・トリックルーム|Mat Block + Trick Room|2|cat3 gor2|#tr|tr|matblock */trickroom *
たたみがえし・おいかぜ|Mat Block + Tailwind|1|cat3 gor2 igd1|#tw|fast|matblock */tailwind *
トリックガード・つるぎのまい|Crafty Shield + Swords Dance|2|kn2 stg3 swo3|#sd||craftyshield */swordsdance *
トリックガード・はらだいこ|Crafty Shield + Belly Drum|2|kn2 stg3 swo3|#bd||craftyshield */bellydrum *
トリックガード・トリックルーム|Crafty Shield + Trick Room|2|kn2 stg3|#tr|tr|craftyshield */trickroom *
スポットライト・トゲまもり|Spotlight + Spiky Shield|2|shp4 igd2|cow2 cowR magW zomB derS||spotlight>a */* *
スポットライト・かたいかべ|Spotlight + Wall|1|shp4 igd2 ggd1|knK irg1 cavW sliF||spotlight>a */* *
じこあんじ・はらだいこ|Psych Up + Belly Drum|3|gor3 rea2 sgr2|#bd||protect+* psychup>a/bellydrum *
じこあんじ・つるぎのまい|Psych Up + Swords Dance|2|gor3 rea2 sbe1 sgr2|#sd||* psychup>a/swordsdance *
じこあんじ・からをやぶる|Psych Up + Shell Smash|3|gor3 rea2|sgoS||protect+* psychup>a/shellsmash *
じこあんじ・ギアチェンジ|Psych Up + Shift Gear|3|gor3 sbe1 sgr2|knG reaG||* psychup>a/shiftgear *
ハートスワップ・ぶちかまし|Heart Swap + Headlong Rush|2|wra3 sst3|gor1 cav2 ber2||* heartswap/headlongrush headlongrush
ハートスワップ・ゴールドラッシュ|Heart Swap + Make It Rain|3|wra3 war2|gstS ggdM||icywind heartswap>a/makeitrain makeitrain
ベノムトラップ・どくガス|Venom Drench + Poison Gas|2|zom2 fzo2|ske2 crn3||poisongas */* venomdrench
ベノムトラップ・ひとり にやく|Solo Venom Drench|1|zom1 crn3|cowR shpF knK ggdH||poisongas venomdrench/* *
ダークホール・じゅうりょく|Dark Void + Gravity|4|warG crnG cavG|hun3 swo1 fsk2||gravity */protect+taunt darkvoid
ダークホール・わるだくみ|Dark Void + Nasty Plot|3|swo1 crn3|#np||darkvoid darkvoid/nastyplot *
ダークホール・つるぎのまい|Dark Void + Swords Dance|3|swo1 crn3 fsk2|#sd||darkvoid darkvoid/swordsdance *
ダークホール・このゆびとまれ|Dark Void + Follow Me|3|#fm|hun3 swo1||followme followme/darkvoid *
いとをはく・トリックルームつぶし|String Shot + Fast Sweep|1|tik3 der2|magE magC gstS ggdM||stringshot */* *
わたほうし・つるぎのまい|Cotton Spore + Swords Dance|1|shp4 shpT|#sd||cottonspore */swordsdance *
とびだせ あばれる チーム|Rampage Duo|0|cowT cow3|pigR horP kn3 cam2||* */* *
かくとう チーム|Heavy Bruisers|0|ber2 cav2|cowT igdA ggdB sbeR||* */* *
やみの れんけい|Dark Alliance|1|wol2 stk1 cat1|zomS mgdB rea1 berG||* */* *
こおりの れんけい|Ice Alliance|1|frg1 frg2|fsk1 wra1 war1|snow|* */* *
ほのおの れんけい|Fire Alliance|1|mag1 mag2 mag4|hun1 hunH|sun|* */* *
いわの れんけい|Rock Alliance|1|gor1 cam1|sgr1 cav2|sand|rockslide+headlongrush */* *
ゴーストの れんけい|Ghost Alliance|1|sstP wraN|swoS skeB stk2|soul|* */* *
はがねの れんけい|Steel Alliance|1|irgE irg1|igdA ggdB reaL||* */* *
もりの れんけい|Grass Alliance|1|der1 cow3|tik5 sst1 horP||* */* *
もらいび・ふんえん|Flash Fire + Lava Plume|2|magL magF|hunF hunG|sun|lavaplume lavaplume/*||flashfire
もらいび・かえんほうしゃ|Flash Fire + Flamethrower|2|magF magC|hunF|sun|flamethrower>a */* heatwave||flashfire
もらいび・わるだくみ|Flash Fire + Nasty Plot|3|magF magL|hunG|sun|lavaplume */nastyplot heatwave||flashfire
もらいび・ひでり|Flash Fire + Drought|2|tikD tikM|hunF hunG|sun|ragepowder+heatwave */heatwave heatwave||flashfire,drought
いかりのつぼ・こおりのいぶき|Anger Point + Frost Breath|3|frgF fskF|zomA zomG||frostbreath>a */protect+* *||angerpoint
いかりのつぼ・トリックフラワー|Anger Point + Flower Trick|3|derF|zomA zomG||flowertrick>a tailwind/* *||angerpoint
てつのトゲ・いかりのまえば|Iron Barbs + Super Fang|1|catQ|irgB||superfang */followme *||ironbarbs
てつのトゲ・こうげき|Iron Barbs + Attack|0|irgB|#at||followme followme/* *||ironbarbs
てつのトゲ・てっぺき|Iron Barbs + Iron Defense|1|cow2 cowR sstH|irgS||healpulse */irondefense bodypress||ironbarbs
てつのトゲ・スポットライト|Iron Barbs + Spotlight|2|shp4 igd2|irgS irgB||spotlight>a */* *||ironbarbs
ぼうおん・ばくおんぱ|Soundproof + Boomburst|1|igdN igdM|crn4 sli1 shp5||helpinghand+rockslide */boomburst boomburst||soundproof
ぼうおん・ほろびのうた|Soundproof + Perish Song|3|igdN|crnP swoP wraP shpP||followme followme protect/perishsong protect protect||soundproof
ぼうおん・ばくおんぱ・つるぎのまい|Soundproof + Swords Dance|2|crn4 sli1|igdM||boomburst boomburst/swordsdance *||soundproof
なかまづくり・テレパシー・ばくおんぱ|Entrainment Telepathy Boomburst|3|shpE|#at||entrainment>a boomburst boomburst/* *||telepathy
なかまづくり・ダブルフレンドガード|Double Friend Guard|3|pigE|cowR shpF ggdF cavW knK||entrainment>a */* *||friendguard
なかまづくり・さいせいりょく|Entrainment + Regenerator|2|sliE|wolI catQ mgdK||entrainment>a */snarl+fakeout partingshot||regenerator
びびり・ぶんまわす|Rattled + Brutal Swing|2|reaB zomS|horR horD||brutalswing */protect+* *||rattled
びびり・ふくろだたき|Rattled + Beat Up|2|wolB catB|horD horR||beatup>a */* *||rattled
じきゅうりょく・ふくろだたき|Stamina + Beat Up|3|catB wolB|sgoP||beatup>a */* *||stamina
じきゅうりょく・じならし|Stamina + Bulldoze|1|cam2 kn3 hor2|sgoT sgo1||bulldoze bulldoze/trickroom+spiritbreak *||stamina
じきゅうりょく・スポットライト|Stamina + Spotlight|1|shp4 igd2 ggd1|sgoT sgo1 sgoM||spotlight>a spotlight>a/* *||stamina
くだけるよろい・バレットパンチ|Weak Armor + Bullet Punch|2|gorB gorF|knP||bulletpunch>a */* *||weakarmor
くだけるよろい・アクセルロック|Weak Armor + Accelerock|2|gorB sgrT|knP||accelrock>a */* *||weakarmor
こおりのからだ・フリーズドライ|Ice Body Heal|1|fskB warB fsk3|fzoC||* freezedry>a/coil *||icebody
こおりのからだ・このゆびとまれ|Ice Body + Follow Me|1|#fm|fzoC||followme followme/coil *||icebody
ひでり・ようりょくそ・ちょうのまい|Drought + Chlorophyll Dance|1|magE magC tikI|derB|sun|* */quiverdance *||drought,chlorophyll
ひでり・ようりょくそ・ほうし|Drought + Chlorophyll Spore|2|magE magC mag4|tikP|sun|* */spore *||drought,chlorophyll
ひでり・ようりょくそ・リーフストーム|Drought + Chlorophyll Leaf Storm|0|magE magC mag4|derT derC der3|sun|heatwave */leafstorm *||drought,chlorophyll
ひでり・サンパワー・アーマーキャノン|Drought + Solar Power Cannon|2|tikD tikM tik4|mag2|sun|heatwave */armorcannon armorcannon||drought,solarpower
ひでり・ちからづく・ねっぷう|Drought + Sheer Force|1|magE magC mag4|tikH|sun|heatwave+eruption */heatwave heatwave||drought,sheerforce
ひでり・ひなたぼっこ|Drought + Sunbathe|0|magE magC|derW|sun|* */tailwind helpinghand||drought,sunbathe
ひでり・つけねらう|Drought + Relentless|1|tikD tikI tik4|hunH hunN hun1|sun|heatwave+ragepowder */heatwave+armorcannon *||drought,tsukenerau
ひでり・ほのおのからだ|Drought + Flame Body|0|tikD tik4|mag1 magL|sun|heatwave */* *||drought,flamebody
ゆきふらし・ゆきかき・ウェザーボール|Snow Warning Weather Ball|1|frgB wraT|fskW|snow|* */weatherball blizzard||snowwarning,slushrush
ゆきふらし・ゆきかき・こがらし|Snow Warning Bleakwind|1|warB wraV frg1 wra1|fsk1|snow|blizzard+auroraveil+glaciate */bleakwindstorm *||snowwarning,slushrush
ゆきふらし・ゆきかき・こおりのちかい|Snow Warning Ice Pledge|0|warB wra1|frg3|snow|blizzard */glaciate *||snowwarning,slushrush
ゆきふらし・アイスボディ|Snow Warning + Ice Healing|0|frgB warB wraT|fzoI fzoV|snow|blizzard */glacialrush *||snowwarning,snowbody
ゆきふらし・アイスボディ・ベール|Snow Healing Veil|2|frg1 warB|fzoV|snow|blizzard+glaciate */auroraveil glacialrush||snowwarning,snowbody
ゆきふらし・れいきのころも|Snow Warning + Spectral Frost|1|frgB warB frg1|wraN wraM|snow|blizzard+glaciate */nastyplot netherblizzard||snowwarning,spectralfrost
すなおこし・すなのちから・ぶちかまし|Sand Force Headlong Rush|1|camS cam1 camF|gor1|sand|tailwind+rockslide */headlongrush *||sandstream,sandforce
すなおこし・すなのちから・バレットパンチ|Sand Force Bullet Punch|0|camS camF|gorF|sand|tailwind rockslide/bulletpunch rockslide||sandstream,sandforce
すなおこし・すなかき・おうえん|Sand Rush + Coaching|1|gorW|camR camD|sand|coaching */rockslide *||sandstream,sandrush
すなおこし・すなかき・さいはい|Sand Rush + Instruct|2|gorI|camR|sand|fakeout instruct/rockslide rockslide||sandstream,sandrush
まんげつ・つきのかご|Moon Guard + Moon Cradle|4|mgdS mgdB mgd1 mgdH|crnS|moon|* */nastyplot nightshriek||moonguard,mooncradle
まんげつ・つきのかご・ばくおんぱ|Moon Cradle Boomburst|4|mgdK mgdB|crn4|moon|snarl+brutalswing protect+kingsshield/darkpulse boomburst||moonguard,mooncradle
まんげつ・よるのかり|Moon Guard + Night Hunter|4|mgdS mgdB|wol2 swo2|moon|* */* *||moonguard,nighthunter
いたずらごころ・おいかぜ|Prankster Tailwind|0|swoT swoQ swo3|#sp|fast|tailwind */* *||prankster
いたずらごころ・おいかぜ・ふんか|Prankster Tailwind Eruption|1|swoT swoQ swo3|magC magE|sun|tailwind */eruption eruption||prankster,drought
いたずらごころ・ちょうはつ|Prankster Taunt|0|catF crnD crnT swoW swoT|#sd||taunt */swordsdance *||prankster
いたずらごころ・さいみんじゅつ|Prankster Hypnosis|1|crnH crnG|#np||hypnosis hypnosis/nastyplot *||prankster
いたずらごころ・さきおくり|Prankster Quash|1|catQ swoQ|sgoD dgdS cowT ggdB magQ||quash quash/* *||prankster
いたずらごころ・いやなおと|Prankster Screech|1|catS|reaL reaS horM gorF||screech screech/* *||prankster
いたずらごころ・うそなき|Prankster Fake Tears|1|catS|hunH gstS sstP magE||faketears faketears/* *||prankster
いたずらごころ・かべ|Prankster Screen|1|crnW|knSD berD sgoS pigW||lightscreen encore/swordsdance+bellydrum+shellsmash *||prankster
いたずらごころ・アシストギア|Prankster Gear Up|1|crn5|horP hunH reaL skeB||gearup gearup/* *||prankster
いたずらごころ・トリックガード|Prankster Crafty Shield|2|swo3|knSD berD derB||craftyshield tailwind/swordsdance+bellydrum+quiverdance *||prankster
いたずらごころ・ダークホール|Prankster Dark Void|3|swo1 crn3|knSD hunN derB reaS||darkvoid darkvoid/swordsdance+nastyplot+quiverdance *||prankster
いたずらごころ・どくどくコンボ|Prankster Poison Lock|2|crn3|ske2 zom1||poisongas venomdrench/hex+crunch *||prankster
いたずらごころ・ほろびのうた・ストーカー|Prankster Perish Trap|3|swoP crnP|stkP stkF||perishsong protect protect/protect+fakeout * protect||prankster,stalker
ストーカー・さきおくり|Shadow Tag Lock|2|stkF stkS stk1|crnH swoW catF||* */taunt+willowisp encore+willowisp+helpinghand||stalker,prankster
ストーカー・アンコール|Shadow Tag + Encore|2|catF crnW|stkS stkF||encore encore/swordsdance+fakeout *||stalker,prankster
スキルリンク・デコレーション|Skill Link + Decorate|1|crnD shpD tikP|skeT skeH||decorate */bonearrow bonearrow||skilllink
スキルリンク・さいはい|Skill Link + Instruct|2|crnI sgrI gorI|skeB skeT||healpulse+rockslide+fakeout instruct/bonearrow bonearrow||skilllink
スキルリンク・パワースポット|Skill Link + Power Spot|3|dgdP dgdG|skeB skeT||helpinghand helpinghand/bonearrow bonearrow||skilllink,powerspot
スキルリンク・このゆびとまれ|Skill Link + Follow Me|0|#fm|skeB ske1||followme followme/bonearrow bonearrow||skilllink
テクニシャン・デコレーション|Technician + Decorate|1|crnD shpD|catH camT cat1||decorate */fakeout+rockblast *||technician
テクニシャン・コーチング|Technician + Coaching|0|wolC igdF gorW berC|catH camT cat1||coaching coaching/* *||technician
テクニシャン・じゃくてんはつどう|Technician Policy Trigger|3|cam2|magP frgP||bulldoze */* *||technician
テクニシャン・じならし|Technician Bulldoze|1|irgT shpT|cam2||followme helpinghand/bulldoze bulldoze||technician,telepathy
てきおうりょく・てだすけ|Adaptability + Helping Hand|0|#hh|horP horM||helpinghand helpinghand/* *||adaptability
てきおうりょく・デコレーション|Adaptability + Decorate|1|crnD shpD|horP horM||decorate */extremespeed extremespeed||adaptability
てきおうりょく・パワースポット|Adaptability + Power Spot|3|dgdP dgdS|horP horM||helpinghand+diamondstorm */* *||adaptability,powerspot
てきおうりょく・フレンドガード|Adaptability + Friend Guard|0|igdF pigF|horP horM||followme helpinghand/* *||adaptability,friendguard
かたいツメ・コーチング|Tough Claws + Coaching|1|wolC igdF gorW|reaS reaB rea2||coaching */doubleironbash *||toughclaws
かたいツメ・いかく|Tough Claws + Intimidate|1|wolI wolC wolQ|reaS reaB||snarl */swordsdance+* *||toughclaws,intimidate
かたいツメ・パワースポット|Tough Claws + Power Spot|3|dgdP|reaS rea2||helpinghand helpinghand/doubleironbash *||toughclaws,powerspot
いしあたま・てだすけ|Rock Head + Helping Hand|0|#hh|sgrR cav2||helpinghand helpinghand/headsmash headsmash||rockhead
いしあたま・パワースポット|Rock Head + Power Spot|3|dgdP dgdG|sgrR cav2 sgr2||helpinghand helpinghand/headsmash headsmash||rockhead,powerspot
いしあたま・じゅうりょく|Rock Head + Gravity|2|crnG warG|sgrR cav2 sgr2||gravity helpinghand+*/headsmash headsmash||rockhead
いしあたま・コーチング|Rock Head + Coaching|0|wolC igdF berC|sgrR cavG cav2||coaching coaching/headsmash headsmash||rockhead
すてみ・おいかぜ|Reckless + Tailwind|0|#tw|pigR|fast|tailwind */doubleedge doubleedge||reckless
すてみ・かいふく|Reckless + Heal Pulse|1|sstH cow2 gstH|pigR pigW||* healpulse>a/doubleedge doubleedge||reckless
てつのこぶし・コーチング|Iron Fist + Coaching|0|wolC igdF berC|gorB sgrI||coaching coaching/bulletpunch+shadowpunch *||ironfist
おおツノ・てだすけ|Antler + Helping Hand|0|#hh|stgS stgT||helpinghand helpinghand/smartstrike smartstrike||antler
おおツノ・コーチング|Antler + Coaching|0|wolC igdF gorW|stgS stgT||coaching */* smartstrike||antler
かたいひづめ・おうえん|Hard Hoof + Support|0|#hh|horT hor2||helpinghand helpinghand/stampede+gallop *||hardhoof
ふくがん・ふぶき・おいかぜ|Compound Eyes Tailwind|0|#tw|frgC|fast|tailwind */blizzard blizzard||compoundeyes
ふくがん・あらし|Compound Eyes Storm|1|#hh|frg2||helpinghand helpinghand/bleakwindstorm+sandsearstorm *||compoundeyes
ちからづく・うそなき|Sheer Force + Fake Tears|1|catS zomM|tikH tik5 crn2||faketears faketears/* *||sheerforce
ちからづく・はらだいこ|Sheer Force Belly Drum|1|#fo|pigB||fakeout */bellydrum bodyslam||sheerforce
きょううん・エール|Super Luck + Cheer|1|pig2 crn5|knG||dragoncheer helpinghand/* *||superluck
スナイパー・エール|Sniper + Cheer|1|pig2 crn5|ske3 fskF||dragoncheer helpinghand/snipe+frostbreath *||sniper
スナイパー・こおりのいぶき|Sniper Frost Breath|0|#hh|fskF||helpinghand helpinghand/frostbreath frostbreath||sniper
よるのかり・エール|Night Hunter + Cheer|1|pig2 crn5|wol2 swo2||dragoncheer helpinghand/* *||nighthunter
つけねらう・このゆびとまれ|Relentless + Follow Me|0|#fm|hunH hunP hun1||followme followme/* *||tsukenerau
つけねらう・パワースポット|Relentless + Power Spot|3|dgdP dgdS|hunH hun1||helpinghand+diamondstorm */* *||tsukenerau,powerspot
つけねらう・ねこだまし|Relentless + Fake Out|0|#fo|hunH hun1 hun2||fakeout */* *||tsukenerau
しにがみのかま・いかりのまえば|Reaper + Super Fang|1|catQ|reaL rea1||superfang superfang/soulharvest+assurance *||reaper
しにがみのかま・いわなだれ|Reaper + Rock Slide|1|#rs|reaL rea1||rockslide rockslide/bulletpunch+* *||reaper
しにがみのかま・まんげつ|Reaper + Full Moon|4|mgdB mgd1|reaL|moon|* */* *||reaper,moonguard
いかく・フレンドガード|Intimidate + Friend Guard|0|wolI wolC wolQ|igdF igdW igdH||snarl */* *||intimidate,friendguard
いかく・せいれいのけがわ|Intimidate + Spirit Fur|1|wolI wolC|sbeB||snarl coaching+taunt/bellydrum *||intimidate,spiritfur
いかく・ようもう|Intimidate + Wool|0|wolM wolC|shpF shp4||* */healpulse+cottonspore *||intimidate,wool
いかく・さいせいりょく|Intimidate + Regenerator|1|wolI wolQ|sstT sliA sst1||snarl partingshot/* *||intimidate,regenerator
いかく・はらぺこ|Intimidate + Hungry|1|wolI wolC wolQ|berD||snarl */bellydrum suckerpunch||intimidate,hungry
フレンドガード・はらぺこ|Friend Guard + Hungry|1|pigF igdF igdS|berD||followme followme/bellydrum suckerpunch||friendguard,hungry
フレンドガード・しゅごしゃ|Friend Guard + Gold Guard|1|igdF pigF igdW|ggdM ggdB ggd2||followme */* *||friendguard,goldguard
フレンドガード・ようもう|Friend Guard + Wool|0|igdH pigN|shpF shp4||reflect+followme */* *||friendguard,wool
フレンドガード・ふしのきし|Friend Guard + Undying Knight|1|pigF igdF|knSD knM||followme followme/swordsdance *||friendguard,undyingknight
フレンドガード・がんじょう|Friend Guard + Sturdy|0|pigF igdF|cavT cavM||followme+fakeout */* *||friendguard,sturdy
しゅごしゃ・まんたん キープ|Guardian Full-HP Loop|2|sstH cowR gstH shpS|igdA ggdB dgdT ggdM||* healpulse>a/* *||ironguard,goldguard,diamondguard
おもてなし・しゅごしゃ|Hospitality + Guardian|1|shpD ggdF|igdA dgdT|host|followme */* *||hospitality,ironguard,diamondguard
おもてなし・すてみ|Hospitality + Reckless|1|shp2 ggdF shpD|pigR|host|helpinghand+followme+decorate */doubleedge doubleedge||hospitality,reckless
いやしのこころ・ねむる|Healer + Rest|1|gstH ggdH gst2|irg3||healpulse+followme+junglehealing */harden rest||healer
いやしのこころ・ふゆごもり|Healer + Hibernate|0|ggdH|berC ber3||followme */yawn *||healer,hibernate
たましいのきょうめい・おきみやげ|Soul Resonance + Memento|1|zomM zomX|swoS sstP sgoD|soul|memento/* *||soulresonance
たましいのきょうめい・みちづれ|Soul Resonance + Destiny Bond|2|wraD|swoS sstP sgoS|soul|destinybond destinybond/* *||soulresonance
たましいのきょうめい・じばく|Soul Resonance + Self-Destruct|1|zomX fzoX|swoS sstP sgoS sbeR|soul|selfdestruct/protect *||soulresonance
むれのきずな・とおぼえ|Pack Bond + Howl|0|wolH wol3|wolM wol2 berM horM catH||howl howl/* *||packbond
こんじょう・コーチング|Guts + Coaching|1|wolC igdF gorW|berF berG sbeF||coaching coaching/protect facade||guts
こんじょう・しんそく おにび|Guts + Prankster Burn|2|crnW swoW|berQ ber2 sbe1||willowisp>a */* *||guts,prankster
こんじょう・ふんえん|Guts + Lava Plume|2|magL magF|berQ berM ber2||lavaplume lavaplume/* *||guts
てんねん・つぼみ くずし|Unaware Wall|1|sliF sli2 stgW|knSD derB reaS||followme+wideguard followme+*/swordsdance+quiverdance *||unaware
ノーてんき・しぜんとのちょうわ|Cloud Nine + Harmony|4|gstS gst1|stgN cowH stg3||* */* *||harmony,cloudnine
しぜんとのちょうわ・てだすけ|Harmony + Helping Hand|4|#hh|gstS gst1||helpinghand helpinghand/leafstorm+matchagotcha *||harmony
てつのからだ・このゆびとまれ|Iron Body Follow Me|0|irgF|#sd||followme followme/swordsdance *||ironbody
ぶあついかわ・いかりのこな|Thick Hide Rage Powder|0|cowR|#at||ragepowder ragepowder/* *||thickhide
どんかん・トリックルーム|Oblivious Trick Room|1|#fo|fzoT|tr|fakeout */trickroom *||oblivious
するどいめ・ベール|Keen Eye Veil|1|frgB warB wraT|fskV|snow|blizzard */auroraveil snarl||keeneye,snowwarning
ほのおのからだ・スポットライト|Flame Body + Spotlight|1|shp4 igd2 ggd1|magW||spotlight>a spotlight>a/burningbulwark+* *||flamebody
くさったからだ・スポットライト|Rotten Body + Spotlight|1|shp4 igd2 ggd1|zomB zom2||spotlight>a spotlight>a/banefulbunker+* *||rottenbody
ひやりはだ・ほろびのうた|Chill Skin Perish|3|stkP stk1|wraP||protect * protect/perishsong protect protect||chillskin,stalker
うらみのからだ・だいばくはつ|Grudge Explosion|2|sgoX|sstP swoS knSD|soul|explosion/* *||grudgebody
そうしょく・いかりのこな|Sap Sipper Rage Powder|1|derR|horP horM derB||ragepowder */petalblizzard+quiverdance *||sapsipper
ふじみ・のろい|Undead Curse|1|cowR shpF sstH|zomC||* healpulse>a/curse curse||undead
なきごえ・しっぽをふる|Growl + Tail Whip|0|pig1 wol1 cow1 fzo1|hor1 stg1||growl */tailwhip *|w
てをつなぐ・なかよし|Hold Hands Friends|0|pig1 ber1|irg3 sli4||holdhands */holdhands *|w
てをつなぐ・たいあたり|Hold Hands + Tackle|0|pig1 ber1 irg3|sli3 sli4||holdhands holdhands/tackle *|w
うたう・なきごえ|Sing + Growl|0|shp1|wol1 pig1 fzo1||sing sing/growl *|w
うたう・ゆめのなか こうげき|Sing + Attack|0|shp1|hor1 stg1 cow3 kn3||sing sing/* *|w
すなかけ・かたくなる|Sand Attack + Harden|0|cat2 cam3|cav3 irg3||sandattack sandattack/harden *|w
すなかけ・ちいさくなる|Sand Attack + Minimize|0|cat2 cam3 cav3|sli3||sandattack sandattack/minimize minimize|w
えんまく・ちいさくなる|Smokescreen + Minimize|1|mag3 zom3|sli3||smokescreen smokescreen/minimize minimize|w
えんまく・すなかけ|Smokescreen + Sand Attack|0|mag3 zom3|cat2 cam3 cav3||smokescreen */sandattack *|w
あまえる・なみだめ|Charm + Tearful Look|0|sli4|crn1||charm */tearfullook charm|w
あまえる・なきごえ|Charm + Growl|0|crn1 sli4|pig1 wol1 cow1||charm charm/growl growl|w
くすぐる・のしかかり|Tickle + Body Slam|0|cow1 cat2|pig1 pigB shp6||tickle tickle/bodyslam *|w
こわいかお・のんびりこうげき|Scary Face + Slow Hitter|0|wol1 hor1 ber1 cat2 stg1|cowT zomS ggdB cav2||scaryface scaryface/* *|w
いとをはく・こうげき|String Shot + Attack|1|der2 tik3|#pr||stringshot */* *|w
いとをはく・じならし|String Shot + Bulldoze|0|der2 tik3|cow3 cav1 sgo1 stg2 cam2||stringshot */bulldoze *|w
あまいかおり・ばくれつアタック|Sweet Scent + Heavy Hits|1|der2 tik3 shp6|sgrR cavG frg2 knG||sweetscent */* *|w
あまいかおり・あらし|Sweet Scent + Storm|1|der2 tik3 shp6|frg1 frg2 wra1 war1 der1 fsk1||sweetscent */* *|w
つぼをつく・ぬくぬく|Acupressure + Stall|0|ske4 sli3|cowR shpF ggdH cavW||acupressure acupressure/* *|w
とおぼえ・なきごえ|Howl + Growl|0|wol1|pig1 cow1 fzo1||howl growl/growl *|w
とおぼえ・とっしん|Howl + Charge|0|wol1 wol3|pigR hor1 cowT kn3||howl howl/* *|w
くろいきり・こうげき|Haze + Attack|0|fzo1|#at||* haze/* *|w
したでなめる・からみつき|Lick + Annoy|0|zom3|cat2 ske4 crn1||lick */* *|w
すなじごく・なきごえ|Sand Tomb + Growl|0|cam3|pig1 fzo1 cow1||sandtomb */growl *|w
ミラーコート・このゆびとまれ|Mirror Coat + Follow Me|1|shpT pigF sliF irgF|frg4||followme */mirrorcoat *|w
ねがいごと・ねばり|Wish Stall|0|shp6|cowR knK cavW zomB||wish yawn/* *|w
あくび・うたう|Yawn + Sing|0|pigN sliF berC|shp1||yawn */sing *|w
まきびし・ふきとばし|Spikes + Chip|0|cav3|wol1 pig1 stg1||spikes spikes/* *|w
ステルスロック・いれかえ|Stealth Rock + Pivot|1|mag3 frg4 cavW|wolQ catQ mgdK||stealthrock */partingshot *|w
どくガス・ねばり|Poison Gas Stall|1|zom2 fzo2|cowR shpF magW ggdH||poisongas banefulbunker/* *|w
どくガス・たたりめ|Poison Gas + Hex|1|zom1 zom2 fzo2 crn3|ske2||poisongas */hex hex|w
どくガス・ダブル|Double Poison Gas|0|zom1 zom2|fzo2 ske2||poisongas */poisongas *|w
とける・ボディプレス|Acid Armor + Body Press|0|sli3|irg3 stg1||acidarmor */harden+bodypress bodypress|w
いたみわけ・はらだいこ|Pain Split + Belly Drum|1|ske4|#bd||painsplit */bellydrum *|w
でんこうせっか ならび|Quick Attack Duo|0|cam2|pigB pigW catH||quickattack quickattack/quickattack+bellydrum+swordsdance *|w
のんびり ねむる|Sleepy Friends|0|irg3|shp6 ggdH||harden rest/* *|w
おたけび・なきごえ|Noble Roar + Growl|0|stgN|pig1 wol1 fzo1 cow1||nobleroar */growl *|w
つぶらなひとみ・こうげき|Baby-Doll Eyes + Attack|0|crn1 shp1|#at||babydolleyes babydolleyes/* *|w
なみだめ・じっくり|Tearful Look + Setup|1|crn1|#sd||tearfullook tearfullook/swordsdance *|w
じばく ダブル|Double Self-Destruct|1|zomX fzoX|magX frgX irgX||selfdestruct/explosion|w
いきなり だいばくはつ|Sudden Explosion|0|magX frgX zomX|#at||explosion+selfdestruct/* *|w
さいはい・じならし|Instruct + Bulldoze|1|sgrI gorI|irg2 cow3 cav1||rockslide instruct/bulldoze bulldoze|w
サイドチェンジ・なかよし|Ally Switch + Hold Hands|0|catW warA|irg3 sli4 pig1||allyswitch */holdhands *|w
スポットライト・なきごえ|Spotlight + Growl|0|shp4 igd2|cow1 fzo1||spotlight>a */growl *|w
ちいさくなる・このゆびとまれ|Minimize + Follow Me|1|pigF shpF irgF ggdF|sli3||followme followme/minimize minimize|w
おうえん・からぶり|Cheer + Wild Swings|1|pig2 crn5|sgrR cavG gor1||dragoncheer */* *|w
ふくろだたき・なかよし|Beat Up Buddies|1|wolB catB|wol2 cat1 stk1||beatup */assurance *|w
はたきおとす・ダメおし|Knock Off + Assurance|1|stkQ|wol2 cat1 rea1||knockoff */assurance assurance|w
かたくなる・からにこもる|Harden Turtle|0|cav3 irg3|cowR magW sli3||harden harden/* *|w
タマゴうみ・ひつじの ひるね|Soft-Boiled Nap|0|pigN ggdH|shp6||followme softboiled/wish *|w
うそなき・なきごえ|Fake Tears + Growl|0|catS zomM|pig1 cow1 wol1||faketears */growl *|w
`
  .trim()
  .split("\n")
  .map((r) => {
    const a = r.split("|"),
      x = (s) => [].concat(...s.split(" ").map((k) => (k[0] === "#" ? DB_GRP[k.slice(1)].split(" ") : [k])));
    return { n: a[0], en: a[1], lv: +a[2], A: x(a[3]), B: x(a[4]), bk: a[5], w: a[7] ? 1 : 0, ab: a[8] ? a[8].split(",") : null, s: a[6].split("/").map((y) => y.split(" ")) };
  });
