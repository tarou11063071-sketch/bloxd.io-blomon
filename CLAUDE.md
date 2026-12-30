# CLAUDE.md — Bloxd.io「ブロモン」ワールドコード開発ガイド

Bloxd.io 用ポケモン風バトルゲーム(ブロックモンスター)のワールドコード。
元は 1 ファイル(`blomon.js`, 約46万文字, 1つのIIFE)。可読な `src/` に分割し、`build.js` で貼り付け用 1 ファイルに戻す構成。

## 最重要ルール(トークン節約)
- **`blomon.js` / `dist_world_code.js` を丸ごと読む・出力しない**(46万文字)。どちらも読み取り専用の成果物扱い。
- 作業対象は `src/*.js` のみ。大きいファイルは `Grep` で場所を探し、`Read` は offset/limit で部分読みする。
  特に巨大: `16_1_ja_dict.js`(翻訳辞書), `07_move_animations.js`, `02_data_moves.js`。
- 変数名は元から短縮(mangle)済み(`F`=技データ, `j`=ブロモン種族, `ne`=持ち物, `X`=トレーナーパーティ, `T`=プレイヤー状態, `p(fn)`=try/catchラッパー, `W(pid)`=プロフィール 等)。意味は Grep で使用箇所を確認する。

## ワークフロー
```bash
npm install          # 初回のみ (acorn / prettier / terser)
node build.js        # src/*.js -> dist_world_code.js (結合 → terser(compress+mangle) → 約400文字で CRLF 改行 → 構文チェック → 文字数/バイト数を表示)
                     # 同時に dist_world_code.debug.js(名前そのまま・空白除去のみ。テスト用・git管理外)も出力する
node tools/verify.js # 元の blomon.js と構文木(AST)が一致するか検証(初期分割時用。機能追加後は差分が出て当然)
node tools/smoke.js  # モックapiで dist を動かす簡易テスト("no errors" が出ればOK)
node tools/dist_run_test.js # 本番(圧縮+名前短縮)の distが実際に動くか(フック定義/join/tick/退出でエラーなし)
node tools/mission_tower_test.js # デイリーミッション・バトルタワー(連勝/コイン/称号/ランキング/退出=敗北/画面メッシュ)
node tools/mesh_fx_test.js # メッシュ上限400を再現: 6人同時UI・退出時全削除・リトライ・全技演出の実行/寿命("ALL PASSED")
node tools/awaken_test.js # 3大覚醒(19フォーム・専用技/特性の計算・超天候・自動/ボタン変身・はねかえし・CPU自動・装飾メッシュの生成/削除・ショップタブ)("ALL PASSED")
node tools/pack_equiv_test.js # 本番版(文字列圧縮後)とデバッグ版を同じ乱数で動かし api 呼び出しが完全一致するか("ALL PASSED")
node tools/items_moves_test.js # 持ち物 全種・変化技 全部・トリックルームを じっさいの ターン進行で 検査("ALL PASSED"。VERBOSE=1 で 変化技ごとの 結果)
node tools/double_test.js # ダブルバトル。引数 data(型/コンボ/チームの整合) / rule(まもる・全体技・新技) / ai(6段階の対戦と強さの順) / mode(メニュー・タワー・ドラフト・フレンド・英語・メッシュ数・退出)で分けて並列に動かせる("ALL PASSED")
node tools/draft_test.js # ドラフトバトル(型データ検証・ドラフト進行・4形式の大会・日英UI・メッシュ数・報酬/称号/保存・退出後の全削除)("ALL PASSED")
```
- Bloxd.io には **`dist_world_code.js` の中身をそのまま貼り付ける**(1ファイル)。**ワールドコードは全ファイル合計で 512,000 文字まで**(超えた分は切り捨てられ構文エラーになる)。`build.js` は超過すると失敗する(現在 約45.7万文字。残り約5.4万文字)。エディタで index.js 以外のファイルを足しても合計の上限は同じなので、ファイル分割では解決しない(import も使わない)。
- **本番ビルドは 辞書・文字列・データ表を まとめて圧縮する**(`tools/pack.js`。以前の packdict/packstr を統合): `16_1_ja_dict.js`(`ja`)と `16_0_i18n_extra.js`(`I18N_EXTRA`)、日本語/長い ASCII の文字列リテラル(→ `$S[n]`)、起動時に1回だけ評価される配列/オブジェクトの表(→ `$D(n, …)`)を、BPE + ハフマンの1つの圧縮データ + 起動時の展開コードに置き換える。ソースは今まで通り普通に書けばよく、build が展開結果を元と完全一致で検証する。デバッグ版 `dist_world_code.debug.js` は圧縮せず元のまま。
- **構文は ES2015 互換にする**(Bloxd.io の新エンジンは新しい構文で「Unexpected token」になり、更新が通らず全コマンドが `Command not recognised.` になった実例あり)。`src/` では **`??` `?.` `catch {`(変数なし)`??=` などを使わない**(`catch (_) {` や `=== null || === void 0` で書く)。`build.js` は terser を `ecma: 2017` で出力し、`dist_world_code.js` が acorn の ES2015 で通ることを確認済み。確認: `node -e "require('acorn').parse(require('fs').readFileSync('dist_world_code.js','utf8'),{ecmaVersion:2015})"`
- **フック代入は本番ビルドで先頭階層に出す**: IIFE は `const __H = (()=>{ ... return {tick, playerCommand, ...}; })();` で、末尾に `tick = __H.tick;` などを1行ずつ出力する(Bloxd.io が先頭階層の代入をコールバックとして検出するため。`build.js` の `HOOKS` に名前を足す)。フックを新しく増やしたら `HOOKS` にも追加すること。
- `build.js` は `src/NN_*.js` を **ファイル名の番号順** に結合し `(()=>{ ... })();` で包み、terser で compress + mangle(IIFE 内の名前のみ)する。**tools/ のテスト(smoke / mesh_fx / mission_tower)は内部関数名で参照するため `dist_world_code.debug.js`(未mangle)を読む**。本番版は `dist_run_test.js` で動作確認する。
- 結合順 = 元コードの実行順。`const/let` は宣言前に参照できない(TDZ)ので、**ファイルの順序・追加位置に注意**。関数宣言は巻き上げられるが、トップレベルで即時実行される式は順序依存。
- 新規ファイルを足すときは `NN_name.js` 形式の番号を付ける。`tools/split.js` は初回分割用(再実行すると `src/` が上書きされるので通常は使わない)。

## src/ のファイル構成(上から順に結合)
| ファイル | 内容 |
|---|---|
| 01_constants | 基本定数、技名リスト `vl`(`k("..")`で名前配列に展開)、座標 `V`、サウンド `S`、属性相性など |
| 02_data_moves | 技データ `F`(約88KB) |
| 03_data_mons | ブロモン種族データ `j`、特性等(`_e`,`ir`,`ns`) |
| 03_z_awaken_data | 3大覚醒のデータ `EVO`(種族キー→フォーム: 種類 p/c/m・アイテム・タイプ・種族値・特性・拡大率・色・装飾コード)、専用技4種(`F` に追加。`ev`=必要な覚醒)、新特性15種(`_e`)。`EVL`=追加前の件数(ランキング保存の版数 `tr` を変えないため) |
| 03_zz_double_data | ダブル用のデータ: 技のねらい `F[k].tg`(`foes`=相手2たい / `all`=じぶん以外ぜんぶ)、ダブル用の技(`db`=`dbSelf`/`dbOne` が処理、`al`=みかたに使う、`np`=まもるで防げない)・特性・覚える技。技は `F` のうしろに足すだけ |
| 04_core_utils | 数値ユーティリティ(`J`=切捨て, `te`=4096固定小数乗算)、性格補正 `Sn`、能力値計算 |
| 05_damage_calc | ダメージ計算(`Vs`)、`p()`ラッパー |
| 06_world_helpers | パーティクル/サウンド/Mob・ドロップアイテム/メッシュ等のワールド操作ヘルパー |
| 07_move_animations | 技演出・天候演出・技エフェクト表(`ws`,`p0`,`d0`,`ua`,`m0`)。`m0` の各設定に技キー `mk` を付与 |
| 07_1_move_fx | 技演出の強化レイヤー `fxOverlay`(斬撃/牙/ビーム/落下/突進/連射/剣の舞/壁/回復/積み技/専用技)、演出物の強制寿命 `fxReg`/`fxSweep`(最大3.6秒) |
| 12_0_mesh_budget | 物理なしメッシュ予算(部屋400・予備40・1人 floor(360/人数))。`mbMesh`/`mbDel`/`mbPurge`/`mbPass`、UI部品の優先度 `mbTiers` |
| 08_battle_helpers | バトル補助(ステータス、素早さ `nt` など) |
| 09_data_items | 持ち物データ `ne` |
| 10_1_awaken | 覚醒ロジック: 超天候 `Rt.volcano/fubuki/eclipse`、変身 `evoGo`(ゲンシ=`evoAuto`、コア/メガ=`evoTurn`)、ボタン `evoTgl`/`evoBtn`、ダメージ補正 `evoPw/evoAtk/evoFin/evoMB`、`evoBlock`、演出 `evoAnim`、装飾 `evoParts/evoMk/evoUpd/evoOff` |
| 10_2_awaken_fx | 覚醒フォームの見た目: デザイン表 `EVD`(パーツ文字列の書式は先頭コメント)、`evoParts/evoMk/evoUpd/evoAura/evoOff`、変身演出 `evoAnim`(種類別)、超天候の空 `evoSky` |
| 10_3_double | ダブルバトルのエンジン(`e.A`, `foc`, `dSf`, `dMove`, `dHit`, 交代 `dPutR`/`dFuR`) |
| 10_battle_engine | バトル本体: 技実行 `Pf`、ターン終了処理 `Hf` |
| 11_battle_ai | CPU AI(`M0`,`x0`)、選択肢/ログ生成 |
| 12_1_double_ui | ダブルのコマンド画面・ねらう相手・いれかえ画面(ヒット番号は先頭コメント) |
| 12_battle_flow | バトル進行・入力受付・コマンド処理(`Cs`,`Yf`,`Vf`) |
| 13_matchmaking_session | プレイヤーDB、マッチング(`matchmakeToVariation`)、パーティ検証、開始処理 |
| 14_data_trainers | NPC/ランク用パーティデータ `X` |
| 15_battle_setup_end | バトル準備(Mob召喚)、終了 `Is`、プロフィール `W` |
| 16_0_i18n_extra | 追加機能の翻訳 `I18N_EXTRA`(日→英)。16_i18n の辞書コンパイル前に `Object.assign(ja, I18N_EXTRA)` で合流 |
| 16_1_ja_dict | 日→英翻訳辞書 `ja`(約9万文字。本番ビルドでは `tools/pack.js` が圧縮) |
| 16_i18n | セーブ処理 `ze`(`api.log "Bromon save error"`)、辞書のコンパイル `Go`/`Ga`(`Object.assign(ja, I18N_EXTRA)` で合流) |
| 17_ui_core | UI基盤(middle text / パネル描画)、ホーム画面、ショップ基盤 |
| 18_ui_screens | てもち・図鑑・スカウト・ランキング・ショップ等の各画面 |
| 19_tutorial | チュートリアル(`Di` 定義、`Zo` イベント通知、`Ii` タイルクリック) |
| 20_home_training | ホーム操作・育成(トレーニング) |
| 22_features | 追加機能: 実績/称号 `ACH`、マイパーティ3枠(`partySwitch`)、言語選択/称号画面(`langScreen`,`titleScreen`)。フック代入(21)より後だが関数宣言のみなので順序問題なし |
| 23_missions_tower | デイリーミッション(`MS_DEF`,`msEnsure/msAdd/msClaim`, 画面 `missionScreen`)とバトルタワー(`towerCfg/towerStart/towerBattle/towerForfeit`, 画面 `towerScreen`, ランキングのタワータブ `towerRankTab`)。its モード `mission`/`tower` |
| 24_0_draft_sets | ドラフトバトルの型データ `DR_SETS`(全38種×6〜8型。ソースは容量節約のため `"型名ja|型名en|AEND+技コード"` の短縮形式で、実行時に `[型名ja, 型名en, とくせい, 努力値, せいかく, "技4つ", 持ち物キー]` へ展開)。独自型(ふしのきし全抜き・ゆきふらしふぶき・いたずらごころ妨害・すなおこし砂エース・さいせいりょく耐久 など)入り |
| 24_draft_battle | ドラフトバトルのロジック(`DR_FMT` 4形式, 候補プール `drMakePool`(一般→600族→準伝説→禁止伝説), 全巡一斉指名・競合くじ引き `drResolve`, CPU指名 `drCpuPick`, 日程 `drBuildSchedule`, CPU同士の自動シミュ `drSim`/`drProceed`, 順位・報酬 `drFinish`, 対戦開始 `draftStart`, フック `draftBattle`/`draftAfter`/`draftForfeit`/`draftLeave`) |
| 24_1_draft_ui | ドラフトバトルの画面 `draftScreen`(形式選択/指名/オープン・くじ引き/チーム確認/大会表/結果)とクリック `draftClick`。文言は `drT(e, 日, 英)` で直接日英指定 |
| 25_0_double_sets | ダブルの CPU 用: 型 `DB_SETS`(333種)・役割グループ `DB_GRP`・コンボ表 `DB_COMBO`(458種) |
| 25_double_ai | ダブルの CPU: 強さ `DB_LV`(6段階)、判断 `dCpu`、交代 `dRepl`、チーム作り `dbTeam`、選出 `dPick`、試合後のコンボ発表 `dPlanMsg` |
| 21_world_hooks | Bloxd フック代入(`tick`, `playerCommand`, `onPlayerClick`, `onPlayerClickUp`, `onPlayerPressedButton`, `onPlayerSelectInventorySlot`, `onPlayerJoin`) |

分割は「最上位文の連続範囲」で機械的に行ったため、境界付近には隣接機能の関数が混ざることがある。機能に合わせてファイル間で関数を移すのは自由だが、上記の順序依存に注意し、移動後は `node build.js` を必ず通すこと。

## 追加機能メモ(コンテンツ更新)
- **持ち物 35種** `09_data_items.js` の `ne`。**キー(apple, melon, goldbar…)は保存データと互換のため変えない**。`name`/`icon`(Bloxd.io 実在アイテム名)/`a`(説明)だけ変える。`icon` が不正だと `api.createItemDrop` が失敗しアイコンが出ない(`p()`で握りつぶされる)。
- **アイコン表示**: UI部品 `uiIcon(s, key, x, y, itemName, size)`(12_battle_flow)。`Cs` が item drop を生成し、画面更新/退出時(`z0`/`Bo`)に必ず削除、24秒超で作り直す。
- **持ち物の装備UI** `bi(e,"hold",mon)`: 画面下にてもち帯(`holdPanel`/`holdMons`)。アイテムを1クリックで装備/外す/入れ替え(`vi`)。
- **発動演出** `xo(e, mon)`(09_data_items): 粒子 + アイテム実体を `Qt` で出し、14フレーム後に `Pt` で消す(寿命1.8秒も設定)。
- **プロフィール拡張**(15_battle_setup_end の `Xu`/`e1`/`W`): `pp`=パーティ3枠, `pi`, `ac`=獲得称号, `ae`=装備称号, `sk`=[連勝,最大連勝,勝利数,ノーダメ勝利,ぎりぎり勝利], `lc`=言語選択済み。DB容量に注意(主プロフィールは短い文字列で保存)。
- **称号**: `achCheck`(`ze` 冒頭で毎回判定)、`achBattle`(`Sc` から勝敗反映)、見せ合い画面ヘッダは `nameSegs`/`titleOf`(12_battle_flow `Yf`)。
- **its画面モード**: `shop`/`hold`/`title`/`lang`(`Si` で描画, `eh` でクリック, `featClick` が title/lang を処理)。新モードは `hl`(19_tutorial) と tick の分岐(17_ui_core)にも足す。
- 初回参加: `fl`(19_tutorial) が `lc` 未設定なら `langSelect` → 選択後 `sr[pid]` で tutorial 開始。tutorial 最初のバトルは相手1体撃破で勝利(`Wu`, `e.tut`)。選出は `Math.min(3, 手持ち)` 体そろうまで「けってい」不可(`wc`)。
- 翻訳が必要な文字列は `16_0_i18n_extra.js` に日本語キーで追加(動的部分は `{0}`)。辞書にない日本語はそのまま日本語で出る。

## メッシュ予算(12_0_mesh_budget)
- **メッシュは必ず `mbMesh(pid, type, opts, name, phys, decor)` で作り `mbDel(id)` で消す**(直接 `attemptCreateMeshEntity`/`deleteMeshEntity` を呼ばない)。台帳 `mbLive` で持ち主ごとに数え、`hideDist: 38` を自動付与。`si()` も内部で `mbMesh` を使う。
- `Cs`(UI描画)は部品を core(ボタン・ボタン文字・背景) / info(その他の文字) / decor(光る枠・ふちどり) に分け、core は必ず、info は公平な取り分 `mbFair()`、decor は `mbCap()` と予備40の範囲でだけ作る。足りない分・生成失敗(null)は `mbPass`(10tickごと)が空きができたら/2.5秒後に作り直す。
- 退出(`onPlayerLeave` の finally)・画面を閉じる(`Bo`)・バトル終了(`Xr`)で、その人/そのバトルのメッシュと演出物を全削除。部屋の最大人数は `MB_MAXP`=6。
- 技演出のメッシュは `fxMesh`(飾り扱い。予算がなければ null → 粒子で代用)、アイテム実体は `Qt`/`Oe`(寿命を指定しなければ `FX_TTL` で強制削除)。

## Bloxd.io API の制約・作法(このコードが前提としているもの)
- ワールドコードは **1 ファイルの単一スクリプト**。`import`/`require`/外部ファイル/`fetch`/`setTimeout`/`Date` は使えない。時間は `api.now()` とフックの `tick` カウンタ(`oe`)で管理する。
- グローバル `api` オブジェクトのみで世界を操作する。本コードで使用中: `now, setMobSetting, setPosition, playSound, setOtherEntitySetting, despawnMob, setPlayerDbValue/getPlayerDbValue, getPlayerIds, setCantPickUpItem, getClientOption/setClientOption, deleteItemDrop/createItemDrop, setLifeformScale, setEntityHeading/setEntityRotation, attemptCreateMeshEntity/updateMeshEntity/deleteMeshEntity, getEntityName/getEntityType, getBlock/setBlock, setMobAiState, attemptSpawnMob, getMobIds, getPosition, setVelocity, sendMessage, queueMiddleTextUpper/Lower, matchmakeToVariation/getVariation, get/setLobbyDbValue, getPlayerTargetInfo/getPlayerFacingInfo, get/setSelectedInventorySlotI, clearInventory, attemptCreateThrowable/deleteThrowable, deleteEntity, playParticleEffect, shakePlayerCamera, setTargetedPlayerSettingForEveryone, getEntitiesInRect, setMaxPlayers, log`。新しい API を使う前に、必ず Bloxd 公式ドキュメントで存在と引数を確認する。
- API 呼び出しは失敗(無効なID・退出済みプレイヤー等)で例外になり得る。**API 呼び出しは `p(() => api.xxx(...))` で包む**(既存コードの作法。`p` は try/catch して失敗時 `undefined`)。tick 内で例外を出すとゲーム全体が止まる。
- ワールドコードはフック関数のグローバル代入で動く(`tick = e => {...}` 等。IIFE 内でも `var`/宣言なしの代入でグローバル扱い)。フック名は Bloxd 公式のものと完全一致させる。`tick` は毎 tick 呼ばれるので重い処理を避け、周期処理は `oe%100===0` のように間引く。
- プレイヤーデータは `api.getPlayerDbValue/setPlayerDbValue`(キー例 `bromon_profile`)に JSON として保存する。DB サイズ・書き込み頻度に制限があるため、保存はバトル終了/重要イベント時のみにする。保存失敗は `api.log` に記録される。
- UI は画面上のテキスト(`queueMiddleText*`)・メッシュエンティティ・ブロックで構成(HTML/DOM は無い)。入力は `onPlayerClick`/`onPlayerPressedButton`/`playerCommand` から受ける。
- 貼り付け用コードは **1 行が長すぎない** 形式(約400文字ごとに CRLF)。`build.js` が自動で行う。サイズは現状 約45.7万文字(上限 512,000。圧縮後。残り約5.4万文字)。肥大化させない(特に翻訳辞書・データ表)。
- コード内の文字列は日本語(ひらがな中心)。UI 文言を足す場合は `16_i18n.js` の翻訳辞書 `ja`(日→英)にも追加する。

## 変更時チェックリスト
1. `src/` の該当ファイルだけを部分的に読んで編集する。
2. `node build.js` が `OK` を出す(構文エラーなし)。
3. `dist_world_code.js` を Bloxd.io に貼って動作確認(ローカルでは `api` が無いので実行テスト不可)。
4. 元コードとの等価性が必要な作業(リファクタ・移動のみ)では `node tools/verify.js`(`blomon.js` 基準)で `IDENTICAL AST` を確認。機能変更後は差分が出て当然なので、`blomon.js` を更新するか verify の対象を直前の `dist_world_code.js` に変えて使う。

## デイリーミッション / バトルタワー(23_missions_tower)
- 保存: プロフィール `dm`(ミッション。`"日|id,id,id|進捗|受取フラグ"`) / `tw`=[最高連勝, いまの連勝, ボス撃破数]。ランキング `Ae[name][5]` = タワー最高連勝(ロビーDBに同期)。
- ミッション進捗のフック: `missionEff`(10_battle_engine こうかばつぐん) / `missionKo`(`ot` たおれた) / `missionBattle`(`Sc` 終了) / `msAdd(e,"scout")`(`ah` スカウト)。日付は `api.now()` を日本時間(UTC+9)で日換算。
- タワー: `towerStart`(`Er` と同じ作り。敵は `fc(cfg,…)` に設定オブジェクトを渡して生成)。5の倍数がボス(禁止伝説入り)。勝利コインは `Sc` の `e.tower` 分岐、連勝は `towerBattle`、退出/切断は `towerForfeit`(21_world_hooks の onPlayerLeave)で敗北扱い。試合後 `Xr` → `towerAfter` → `towerPendPass`(10tickごと)で画面を再表示。

## ドラフトバトル(24_*)
- バトルメニュー8枚目のタイル(its モード `draft`)。1人用: ドラフト会議でチームを作り、4形式(8チームT/4チームT/6チームリーグ+決勝/3チームリーグ)の大会に挑む。状態は `T[pid].dr`(保存しない。退出/リタイアで破棄)。`dr.st` = `pick`→`reveal`→`review`→`bracket`→`end`。
- 候補プール数 = 合計指名数。毎巡、プレイヤーとCPUが同時指名 → 競合は `drResolve` で処理(`dr.rev` の行を `draftAnimPass` が10tickごとに進めて演出)。**プレイヤーが絡む競合は `dr.lot` のくじびき**: 競合チーム数ぶんの伏せ札(あたり1枚 `hit`)をプレイヤーが選び(`drLotPick`, スロット690-697 → 結果表示 → 698「つづける」)、あたりを引いたチームが獲得(アニメはプレイヤーが引くまで停止)。CPU同士の競合は自動抽選。負けた側は残りから再指名し、全員が揃うまで繰り返す。
- 型: **候補がプールに並んだ時点で全員の型が決まっている**(`dr.sets[種族]` = `DR_SETS[種族]` の番号。育成パーティとは独立)。指名画面の詳細パネルで特性・持ち物・技4つ・努力値を見て選ぶ(型名は出さない)。指名後もその型のまま(持ち物の重複も許容)。CPU は `drSetFit` で型の中身も加味して指名。チーム確認画面では型名も表示。
- **全チームの指名一覧 `drBoardView`**(`o.sub="board"`, スロット630。指名/オープン/大会表/結果の各画面からいつでも開ける。行を押す=700+i でそのチームの詳細(`team`)へ、もどるで一覧に戻る)。
- 大会: CPU同士は `drProceed` が `drSim`(`Gr` ベースの勝率+ばらつき)で自動消化し、プレイヤーの試合で停止(`dr.pm`)。試合は通常のバトル(`draftStart` → `u.draft={id,m,oi}`, `Ft="draft"`)。終了時 `Sc` → `draftBattle`(勝敗記録・次へ進行)、`Xr` → `draftAfter`(`draftPendPass` が画面を再表示)。退出/切断は `draftForfeit`(敗北)+`draftLeave`(状態破棄)。各試合開始時にHP/PP全回復(新規に構築)。
- 保存: プロフィール `dv`=[優勝, 準優勝, 完走, 全勝優勝]。ACH `dr_play`/`dr_win`/`dr_win5`/`dr_perfect`。コイン: 試合ごと勝80/負20(`Sc`) + 順位報酬(`DR_FMT[].rw`, 優勝が最大)。
- 画面の部品は全て `Cs` 経由(メッシュ予算の対象。6人時でも1画面 約51メッシュ以内、ボタン/文字が優先)。**メッシュは直接作らない**。ヒット番号: 300 もどる, 600-611 こうほ, 620-623, 630-633(630=全チーム一覧), 640-651 せってい, 660-672, 680, 690-698(くじびき), 700+ (一覧の行)。
- 翻訳: ドラフト画面の文言は動的部分が多く辞書(`ja`)だと崩れるため `drT(e, ja, en)` で直接指定(ブロモン名・技名は表示時に自動翻訳)。称号名/説明/メニュータイルだけ `16_0_i18n_extra.js` に辞書登録。

## 3大覚醒システム(03_z_awaken_data / 10_1_awaken)
- ゲンシカイキ3・コア解放4・メガシンカ12(メガストーンのアイコンは各ブロモンの「〇〇 Spawn Orb」、値段300/600族400)。アイテム名・ブロック名は公式リスト(github.com/Bloxdy/code-api の ITEM_NAMES.txt / BLOCK_NAMES.txt)で確認済み。専用アイテム(`ne` の `g:4`、ショップ「かくせい」タブ、キー `o_*`/`c_*`/`m_*`)を **対応する種族に持たせたときだけ** 発動(`evoOf`)。
- 発動: ゲンシ=場に出たとき自動(`g0` 先頭の `evoAuto`)。コア/メガ=コマンド画面のボタン(ヒット番号/スロット 7、カスタムボタン `bm_7`)で予約 → `_a` の choice に `evo` → ターンのはじめ `Sf`→`evoTurn` で変身。**回数は陣営ごとに メガシンカ1試合1回・ゲンシカイキ+コアかいほう あわせて2回**(`evoLeft`, `e.evoU`。2回使ったあとは オーブを持って出ても ゲンシカイキしない)。大きさは ゲンシ1.5倍・コア/メガ1.4倍(小さい子1.55倍)。モブの大きさは必ず `evoBase(m)`(もとの種族の高さで そろえた標準サイズ×覚醒の倍率)で決める(技演出の `bt` もこれに戻す。`sp.I` は覚醒で拡大済みなので標準サイズの計算に使わない)。変身演出で ふくらんでから とびあがって着地する。CPU は使えるとき自動。
- 変身はバトル用ブロモンの `G/Ie/F/ability/name/sp(I,_ を拡大)` を書き換え `m.evo` を立てる(交代しても維持)。`i0` が構築設定を `m.cf` に保持(能力値の再計算用)。専用技は もとの種族の `ae` に追加済みで、覚醒前は `Po` で使用不可。
- 超天候: `Rt` の `sup:1`(`v`=見た目に使う元の天候、`b2`=1.2倍タイプ)。`mr` が `e.ce.own` に持ち主を記録し、ふつうの天候での上書きを拒否。持ち主が交代/ひんしで終了(`br`/`ot` → `evoWxLeave`)。げっしょくは2ターン、`Hf` 冒頭の `evoHf` でムーンコアが 1/8 回復。こうてつのちからは `pr`(天候無効)入り。
- 見た目: 変身演出 `evoAnim`(光の柱 fxMesh・集まる粒子・衝撃波リング・フラッシュ・大きな文字)。装飾メッシュは `evoParts`(装飾コード→パーツ)を `evoMk` が `mbMesh`(飾り扱い。予算 `mbCap()-4` まで)で作り `m.evoM` に保持、tick が毎2tickで `evoUpd`(追従・公転・オーラ粒子、60tickごとに予算超過なら間引き/空きがあれば補充)。**モブを消す `Da` が必ず `evoOff`**(交代・ひんし・バトル終了)。fxReg にも登録しているので退出時(`fxPurgePlayer`/`mbPurge`)も残らない。
- デザインの調整は `EVD` の文字列を編集する。向きの規則: ピッチ正=上端が前へ、ロール正(右側パーツ)=上端が内側へ(外に開くなら負)。大きさの基準は `evoZ`=(高さ+横幅)/3.4。
- 圧縮(`tools/pack.js`)の動作の同一性は `pack_equiv_test.js` で確認する(シングル・ダブルの両方を動かす)。
- **CPU の覚醒対応**: `evoGear(team, 確率)` が対応種族に覚醒アイテムを持たせ、ゲンシ/コアは専用技(`EVSIG`)を いちばん弱い同種の攻撃技と入れ替えて覚えさせる(`tc` の最後: strong 70%/normal 40%/weak 15%、タワーは `towerStart`: ボス100%/6戦目〜60%/3戦目〜35%)。`Tf` の先頭 `evoCpu` で 先に変身してから 変身後の姿で技を選ぶ。選出(`Ou`)は `evoPrev`(変身後の写し)で評価。AI は はねかえし/こうてつに変化技を使わない(`v0`)・かざんふんか中のこおり技は0ダメージ扱い(`ha`)・超天候中の天候技は使わない(`S0`)。ふつうの難易度の CPU は 半分の確率で強い CPU と同じ判断(`x0`)をする。
- **ランクごとの覚醒の最低保証**(`evoTeam`, CPU戦 `Er` とランク戦の CPU チーム作成直後): 木・石・鉄 = 覚醒1つ以上 / 金 = メガシンカ / ダイヤ・ムーンストーン = メガシンカ + (コア or ゲンシ)。チームに対応する子がいなければ ルール(`qe`)とランクの範囲で 覚醒できる種族と入れ替え(禁止伝説は1体まで)、`evoMust` を付ける。選出 `Ds` は `evoPick(e, Ou(e))` で evoMust の子を必ず3体に入れる。
- **コイン・ねだん**: バトルで もらえるコインは `Sc` で 一律3倍(CPU戦の表示 `+Mt*3`・タワーの表示も3倍)。ミッション報酬 `MS_DEF[].r`・ボーナス `MS_BONUS`・ドラフトの順位報酬 `DR_FMT[].rw` も読み込み時に3倍。持ち物の値段は 09_data_items の読み込み時に 半額(10コイン単位, 最低20)。スカウト `uo`=50。覚醒アイテムは 半額後で オーブ400・コア300〜400・メガストーン150/200。
- **同じ持ち物を 複数の子に**: `Za` は もっている かず(`fo`)まで 同じ持ち物を 何体にでも もたせる(以前は 2体目から だまって はずれ、牛乳などが 効かないことがあった)。
- **装飾の向き**: `evoUpd` が毎回 `api.getEntityHeading(m.Se)` で モブの じっさいの向きを読み(`m.evoH`, `evoHd`)、装飾・オーラは その向きに ついていく(モブが じぶんで 向きを かえても ずれない)。
- **変身演出 `evoAnim`**(86フレーム, 爆発 B=36): 共鳴(頭上にアイテム・鼓動)→ ため(ゲンシ=地割れ・間欠泉・元素の雨・落雷・繭 / コア=駆動音・リング・コア充填 / メガ=虹の光の板・三重らせん・光の殻)→ 爆発・変身 → 巨大化・跳躍・着地 → 余韻。演出メッシュは `c` と `c2`(各 FX_MAXM まで)の fxMesh、アイテム実体は Qt(どれも fxReg の寿命つき)。

## まもる(本家と同じ仕様)
- `guardOk(t, pv)`(10_battle_engine): 成功率は 100% → 1/3 → 1/9 → …(最低 1/729)。`n.Ve`=連続成功回数。**そのターン最後に動くなら必ず失敗**。失敗するか、ほかの技を使うと 100% にもどる。まもる・こらえる・キングシールド・ニードルガード・トーチカ・かえんのまもり で回数を共有。
- ワイドガード/ファストガードは 確率では失敗しない(回数は増える)。`skipGuard` の技(ほえる・くろいまなざし など)と フェイントは まもるを通りぬける。

- まもるのガラス(`m.dome`)は演出の再生中に置かれる。消すのはターン終わりの `domeOff(e)` だけ(キューの中で全員分を調べる)。**ターン計算中に `m.dome` や画面の状態を見て判断しない**(計算は演出より先に終わる)。

## ダブルバトル(03_zz / 10_3 / 12_1 / 25_0 / 25)
- 2対2・6たいから4たい選出(`selN(e)`)。`e.A[q]=[slot0,slot1]`(シングルは null)、`m.sl`=場の位置。**シングル用の関数は `e.Q[q]` を見るので、必ず `foc(e, m)` で対象を入れてから呼ぶ**。場の全員は `act(e)`、相手は `foesOf`、みかたは `allyOf`。
- 開始: メニュー9枚目のタイル `double`(画面 `li.double`: CPU 6段階・フリー `free2`・フレンド `friend2`)、`/double [つよさ]`、`Er(pid, rank, null, true)`。フレンド画面は `room_s`/`room_d` で切りかえ(`n.fdbl`)。シングルとダブルはマッチングしない。
- 全体技 0.75倍(`_spm`)、壁は 2/3。みかたにも当たる技は `tg:"all"`。
- 型 `DB_SETS`: `番号=種族|特性|持ち物|性格|努力値|技4つ`。コンボ `DB_COMBO`: `名前|英名|最低レベル|A|B|うしろ|台本A/台本B`(`#fm` などは `DB_GRP` の役割グループ。台本: `*`=自由, `a+b`=どちらか, `>a`=みかたへ)。手書き458種(先発の組み合わせ 10,543通り)+ `dPair` が作る自動コンボ。
- CPU(`DB_LV`): r=でたらめ率 / n=判断のぶれ / s=台本に従う率 / k=相手の動きの読みの数 / sw=交代する。`dCpu` は2たいの行動の全組み合わせを1ターン分シミュレーションして選ぶ。`e.dlv` があれば優先(タワー・ドラフト)、なければランク。先発の2たいには `m.cmb`(台本)が付き、`evoTeam` は `cmb` の子を入れ替えない。
- 重みを変えたら AI 同士を戦わせて確認する(`double_test.js ai`)。
- タワー: `T[pid].twD` でダブル(ヒット番号 412/413)。記録は `prof.tw2`={best,run,boss}(保存キー `t2`)。ランキングは シングルの記録だけ。強さは `towerDbl`(階が進むと上がる)。
- ドラフト: 形式画面の 652/653 で切りかえ(`dr.dbl`)。型は `DB_SETS` の番号(文字列)を `dr.sets` に入れ、`drSt(k, si)` が読む。
- 成績 `prof.dw`=[勝利, ダイヤ以上のCPUに勝利, ムーンに勝利](保存キー `dw`)。称号 `db_win`/`db_win10`/`db_win50`/`db_moon`/`tw2_5`/`tw2_10`。
- **コンボなし・弱いコンボ**(25_double_ai): `DB_PLAIN`=コンボなしで普通に戦う確率(木75%→ムーン8%。弱いほど多い)、`DB_WEAK`=コンボを使うとき「あまり強くないコンボ」(表の8列目 `w`、50種)になる確率。コンボなしの先発は `DB_GRP.at` から選び、`e.combo={plain:1}`。ドラフトの CPU は `dPick` が同じ確率で判定。
- 追加技2(03_zz の「ついか 2」44種): `duo`(りんしょう・ちかい=みかたに続けると2倍。`e.duo`)、`dbHit`(ダメおし)、`pollen`(かふんだんご=みかたは回復)、`cure`、たたみがえし `e.mb`/トリックガード `e.cg`。処理は `dHit`/`dbSelf`/`dbOne`、AI は `dUtil`/`dSim`。
- **コンボ一覧**: `docs/double_combos.md`。コンボを変えたら `node build.js && node tools/combo_list.js` で作り直す。
- **特性コンボがメイン**: `DB_COMBO` の9列目 = いかす特性(`c.ab`, 185種)。CPU はコンボを使うとき `DB_ABIL`(80%)で特性コンボから選ぶ。コンボを足すときは特性をいかすものを優先し、9列目を必ず書く(`double_test.js data` が 型の特性と一致するか検査)。
- 追加の特性: ドラウグルハントレス=もらいび、ドラウグルゾンビ=いかりのつぼ、アイアンゴーレム=てつのトゲ、アイアンガーディアン=ぼうおん(`se` は画面の都合で1種族3つまで。必ず後ろに足す)。みかたの特性を発動させる攻撃は `dActs`/`dSim` に条件を足す。
