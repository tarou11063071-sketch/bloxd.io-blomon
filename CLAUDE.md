# CLAUDE.md — Bloxd.io「ブロモン」ワールドコード開発ガイド

Bloxd.io 用ポケモン風バトルゲーム(ブロックモンスター)のワールドコード。
元は 1 ファイル(`blomon.js`, 約46万文字, 1つのIIFE)。可読な `src/` に分割し、`build.js` で貼り付け用ファイル(index.js + i18n_dict.js の2つ)に戻す構成。

## 最重要ルール(トークン節約)
- **`blomon.js` / `dist_world_code.js` / `dist_i18n_dict.js` を丸ごと読む・出力しない**(46万文字)。どちらも読み取り専用の成果物扱い。
- 作業対象は `src/*.js` のみ。大きいファイルは `Grep` で場所を探し、`Read` は offset/limit で部分読みする。
  特に巨大: `16_1_ja_dict.p2.js`(翻訳辞書), `07_move_animations.js`, `02_data_moves.js`。
- 変数名は元から短縮(mangle)済み(`F`=技データ, `j`=ブロモン種族, `ne`=持ち物, `X`=トレーナーパーティ, `T`=プレイヤー状態, `p(fn)`=try/catchラッパー, `W(pid)`=プロフィール 等)。意味は Grep で使用箇所を確認する。

## ワークフロー
```bash
npm install          # 初回のみ (acorn / prettier / terser)
node build.js        # src/*.js -> dist_world_code.js (結合 → terser(compress+mangle) → 約400文字で CRLF 改行 → 構文チェック → 文字数/バイト数を表示)
                     # 同時に dist_world_code.debug.js(名前そのまま・空白除去のみ。テスト用・git管理外)も出力する
node tools/verify.js # 元の blomon.js と構文木(AST)が一致するか検証(初期分割時用。機能追加後は差分が出て当然)
node tools/smoke.js  # モックapiで dist を動かす簡易テスト("no errors" が出ればOK)
node tools/dist_run_test.js # 本番(圧縮+名前短縮)の dist(index.js + i18n_dict.js)が実際に動くか(フック定義/join/tick/退出でエラーなし)
node tools/mission_tower_test.js # デイリーミッション・バトルタワー(連勝/コイン/称号/ランキング/退出=敗北/画面メッシュ)
node tools/mesh_fx_test.js # メッシュ上限400を再現: 6人同時UI・退出時全削除・リトライ・全技演出の実行/寿命("ALL PASSED")
node tools/draft_test.js # ドラフトバトル(型データ検証・ドラフト進行・4形式の大会・日英UI・メッシュ数・報酬/称号/保存・退出後の全削除)("ALL PASSED")
```
- Bloxd.io には **2ファイル** を貼り付ける(1ファイル 512000 文字まで。`build.js` が超過すると失敗する): エディタの `index.js` ← `dist_world_code.js`、新規ファイル **`i18n_dict.js`** ← `dist_i18n_dict.js`(翻訳辞書 `ja` のみ。`index.js` が先頭で `import { ja } from "./i18n_dict.js";` する)。
- **`src/*.p2.js`(現在 `16_1_ja_dict.p2.js` のみ)は本番では index.js から切り離され別ファイルになる**。リテラルのデータ専用(外の変数・関数を参照しない)にし、先頭に `// @export 名前` を書く。デバッグ版 `dist_world_code.debug.js` は従来どおり元の位置に結合した1ファイル(tools のテスト用)。index.js が上限に近づいたら、データ表をさらに `.p2.js` に切り出す(`export` する名前だけ index.js 側で参照できる)。
- `build.js` は `src/NN_*.js` を **ファイル名の番号順** に結合し `(()=>{ ... })();` で包み、terser で compress + mangle(IIFE 内の名前のみ)する。**tools/ のテスト(smoke / mesh_fx / mission_tower)は内部関数名で参照するため `dist_world_code.debug.js`(未mangle)を読む**。本番版は `dist_run_test.js` で動作確認する。
- 結合順 = 元コードの実行順。`const/let` は宣言前に参照できない(TDZ)ので、**ファイルの順序・追加位置に注意**。関数宣言は巻き上げられるが、トップレベルで即時実行される式は順序依存。
- 新規ファイルを足すときは `NN_name.js` 形式の番号を付ける。`tools/split.js` は初回分割用(再実行すると `src/` が上書きされるので通常は使わない)。

## src/ のファイル構成(上から順に結合)
| ファイル | 内容 |
|---|---|
| 01_constants | 基本定数、技名リスト `vl`(`k("..")`で名前配列に展開)、座標 `V`、サウンド `S`、属性相性など |
| 02_data_moves | 技データ `F`(約88KB) |
| 03_data_mons | ブロモン種族データ `j`、特性等(`_e`,`ir`,`ns`) |
| 04_core_utils | 数値ユーティリティ(`J`=切捨て, `te`=4096固定小数乗算)、性格補正 `Sn`、能力値計算 |
| 05_damage_calc | ダメージ計算(`Vs`)、`p()`ラッパー |
| 06_world_helpers | パーティクル/サウンド/Mob・ドロップアイテム/メッシュ等のワールド操作ヘルパー |
| 07_move_animations | 技演出・天候演出・技エフェクト表(`ws`,`p0`,`d0`,`ua`,`m0`)。`m0` の各設定に技キー `mk` を付与 |
| 07_1_move_fx | 技演出の強化レイヤー `fxOverlay`(斬撃/牙/ビーム/落下/突進/連射/剣の舞/壁/回復/積み技/専用技)、演出物の強制寿命 `fxReg`/`fxSweep`(最大3.6秒) |
| 12_0_mesh_budget | 物理なしメッシュ予算(部屋400・予備40・1人 floor(360/人数))。`mbMesh`/`mbDel`/`mbPurge`/`mbPass`、UI部品の優先度 `mbTiers` |
| 08_battle_helpers | バトル補助(ステータス、素早さ `nt` など) |
| 09_data_items | 持ち物データ `ne` |
| 10_battle_engine | バトル本体: 技実行 `Pf`、ターン終了処理 `Hf` |
| 11_battle_ai | CPU AI(`M0`,`x0`)、選択肢/ログ生成 |
| 12_battle_flow | バトル進行・入力受付・コマンド処理(`Cs`,`Yf`,`Vf`) |
| 13_matchmaking_session | プレイヤーDB、マッチング(`matchmakeToVariation`)、パーティ検証、開始処理 |
| 14_data_trainers | NPC/ランク用パーティデータ `X` |
| 15_battle_setup_end | バトル準備(Mob召喚)、終了 `Is`、プロフィール `W` |
| 16_0_i18n_extra | 追加機能の翻訳 `I18N_EXTRA`(日→英)。16_i18n の辞書コンパイル前に `Object.assign(ja, I18N_EXTRA)` で合流 |
| 16_1_ja_dict.p2 | 日→英翻訳辞書 `ja`(約9万文字。**本番では別ファイル i18n_dict.js**) |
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
- 貼り付け用コードは **1 行が長すぎない** 形式(約400文字ごとに CRLF)。`build.js` が自動で行う。サイズは index.js 約45万文字 + i18n_dict.js 約9万文字(各512000以内)。肥大化させない(特に翻訳辞書・データ表)。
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
- 候補プール数 = 合計指名数。毎巡、プレイヤーとCPUが同時指名 → 競合は `drResolve` で抽選(`dr.rev` の行を `draftAnimPass` が10tickごとに進めて演出)。負けた側は残りから再指名し、全員が揃うまで繰り返す。
- 型: 各ブロモンは指名後に `DR_SETS[種族]` からランダムで1型(育成パーティとは独立)。同一チーム内の持ち物ダブりは外す。型名・技・特性・持ち物・努力値は `drSetInfo`/チーム確認画面で表示。
- 大会: CPU同士は `drProceed` が `drSim`(`Gr` ベースの勝率+ばらつき)で自動消化し、プレイヤーの試合で停止(`dr.pm`)。試合は通常のバトル(`draftStart` → `u.draft={id,m,oi}`, `Ft="draft"`)。終了時 `Sc` → `draftBattle`(勝敗記録・次へ進行)、`Xr` → `draftAfter`(`draftPendPass` が画面を再表示)。退出/切断は `draftForfeit`(敗北)+`draftLeave`(状態破棄)。各試合開始時にHP/PP全回復(新規に構築)。
- 保存: プロフィール `dv`=[優勝, 準優勝, 完走, 全勝優勝]。ACH `dr_play`/`dr_win`/`dr_win5`/`dr_perfect`。コイン: 試合ごと勝80/負20(`Sc`) + 順位報酬(`DR_FMT[].rw`, 優勝が最大)。
- 画面の部品は全て `Cs` 経由(メッシュ予算の対象。6人時でも1画面 約51メッシュ以内、ボタン/文字が優先)。**メッシュは直接作らない**。ヒット番号: 300 もどる, 600-611 こうほ, 620-623, 630-633, 640-651 せってい, 660-672, 680。
- 翻訳: ドラフト画面の文言は動的部分が多く辞書(`ja`)だと崩れるため `drT(e, ja, en)` で直接指定(ブロモン名・技名は表示時に自動翻訳)。称号名/説明/メニュータイルだけ `16_0_i18n_extra.js` に辞書登録。
