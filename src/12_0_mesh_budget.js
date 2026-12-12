// 12_0_mesh_budget.js — 物理なしメッシュ(1部屋 400 個まで)の予算管理
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ・UI/演出のメッシュは必ず mbMesh() で作り、mbDel() で消す(台帳 mbLive で持ち主ごとに数える)。
// ・1人の上限 = floor((400 - 予備40) / メッシュを使っている人数)。6人なら 60 個。
// ・上限が足りないときは「飾り」(光る枠・ふちどり)から減らす。ボタン・背景・文字は必ず作る。
// ・空きができたら mbPass() が減らしていた人の画面を作り直す。生成失敗(null)は数秒後に再試行。
// ・退出(onPlayerLeave)/画面を閉じる/バトル終了で mbPurge() により持ち主のメッシュを全削除。
const MB_CAP = 400, // 物理なしメッシュの部屋上限
  MB_RES = 40, // 予備(他プレイヤーのボタン・文字を守るための空き)
  MB_HARD = 6, // 必須部品でも、この数を残して新規生成を止める
  MB_MAXP = 6, // 部屋の最大人数(setMaxPlayers と一致させる)
  MB_HIDE = 38, // hideDist: 遠くのメッシュを描画しない(1人100個の描画上限を圧迫しない)
  MB_RETRY = 2500; // 生成失敗時の再試行までの時間(ms)
const mbLive = new Map(), // entityId -> 持ち主 pid
  mbCnt = {}, // pid -> 生きているメッシュ数
  mbOpen = {}, // pid -> 1 : UI画面(Cs)を開いている
  mbRetryAt = {}; // pid -> 再試行してよい時刻
let mbSum = 0;
function mbTotal() {
  return mbSum;
}
function mbUsers() {
  const u = {};
  for (const k in mbOpen) u[k] = 1;
  for (const k in mbCnt) mbCnt[k] > 0 && (u[k] = 1);
  return Math.max(1, Object.keys(u).length);
}
// 1人あたりの上限(UIを開いている/メッシュを持っている人数で公平に分ける)
function mbCap() {
  return Math.floor((MB_CAP - MB_RES) / mbUsers());
}
// 飾りは「予備40」に手を付けない範囲でだけ作る
function mbDecorOk() {
  return mbSum < MB_CAP - MB_RES;
}
function mbFail(e) {
  e != null && (mbRetryAt[e] = (p(() => api.now()) || 0) + MB_RETRY);
}
// メッシュ生成(失敗しても例外にしない)。decor=true は飾り(余裕がないときは作らない)
function mbMesh(e, t, n, o, s, a) {
  if (a ? !mbDecorOk() : mbSum >= MB_CAP - MB_HARD) return (a || mbFail(e), null);
  const r = Object.assign({ hideDist: MB_HIDE }, n || {}),
    i = p(() => api.attemptCreateMeshEntity(t, r, o === void 0 ? "" : o, s || { doPhysics: !1 }, e));
  if (i == null) return (mbFail(e), null);
  return (mbLive.set(i, e), (mbCnt[e] = (mbCnt[e] || 0) + 1), mbSum++, i);
}
// 確実に削除(deleteEntity → だめなら deleteMeshEntity)。台帳からも外す
function mbDel(e) {
  if (e == null) return !1;
  if (mbLive.has(e)) {
    const n = mbLive.get(e);
    (mbLive.delete(e), (mbCnt[n] = Math.max(0, (mbCnt[n] || 1) - 1)), (mbSum = Math.max(0, mbSum - 1)));
    mbCnt[n] || delete mbCnt[n];
  }
  const t = p(() => api.deleteEntity(e));
  return t === !0 ? !0 : p(() => api.deleteMeshEntity(e)) === !0;
}
// その人のメッシュを全部消す(退出・終了時の残留ゼロ化)
function mbPurge(e) {
  const t = [];
  for (const [n, o] of mbLive) o === e && t.push(n);
  for (const n of t) mbDel(n);
  (delete mbCnt[e], delete mbOpen[e], delete mbRetryAt[e]);
}
// 飾り判定: クリックできない枠のうち、光る枠(O.glow)・ふちどり(黄/緑の外枠)
function mbIsDecor(e, t) {
  return (
    t.k === "b" &&
    t.sl === void 0 &&
    (t.c === O.glow || /^(tbo|fyo|spo|mo\d)/.test(e) || /^(pg|tg|mg|sg|rg|ig|mvg|abg)$/.test(e))
  );
}
// 定期処理(tick から 10 tick ごと): 退出者の掃除・上限超過分の削減・空きができたら作り直し・再試行
function mbPass() {
  const e = p(() => api.getPlayerIds()) || [],
    t = {};
  for (const n of e) t[n] = 1;
  for (const n of Object.keys(mbCnt)) t[n] || mbPurge(n);
  for (const n of Object.keys(mbOpen)) t[n] || mbPurge(n);
  const n = mbCap(),
    o = p(() => api.now()) || 0;
  for (const s of Object.keys(mbOpen)) {
    const a = T[s] && T[s].ui;
    if (!a || !a.scene) {
      delete mbOpen[s];
      continue;
    }
    const r = ((mbCnt[s] || 0) > n && a.dec > 0) || (mbCnt[s] || 0) > mbFair(),
      i = a.short > 0 && mbSum < MB_CAP - MB_HARD && (mbCnt[s] || 0) < mbFair(),
      c = a.fail > 0 && o >= (mbRetryAt[s] || 0);
    (r || i || c) && p(() => Cs(s, a.scene));
  }
}
// 必須部品(ボタン・文字)の公平な取り分: 予備40も使って、部屋の上限まで人数で等分
function mbFair() {
  return Math.max(mbCap(), Math.floor((MB_CAP - MB_HARD) / mbUsers()));
}
// UI部品を優先度で分ける。order は作る順(core → info → decor)
function mbTiers(e) {
  const t = [],
    n = [],
    o = [],
    s = [],
    a = [];
  for (const r in e) {
    const i = e[r];
    i.k === "b" && i.sl !== void 0 && a.push(i);
  }
  for (const r in e) {
    const i = e[r];
    if (i.k === "i") {
      s.push(r);
      continue;
    }
    if (mbIsDecor(r, i)) {
      o.push(r);
      continue;
    }
    i.k === "b" ||
    a.some((c) => Math.abs(i.x - c.x) <= c.w / 2 + 0.05 && Math.abs(i.y - c.y) <= c.h / 2 + 0.05)
      ? t.push(r)
      : n.push(r);
  }
  return { core: t, info: n, dec: o, order: t.concat(s, n, o) };
}
// プレイヤー一覧のキャッシュ(同じ tick の中では api.getPlayerIds を1回だけ呼ぶ。参加/退出で破棄)
let plCache = null,
  plAt = -1;
function plist() {
  return (plCache && plAt === oe) ? plCache : ((plAt = oe), (plCache = p(() => api.getPlayerIds()) || []));
}
function plDirty() {
  plCache = null;
}
