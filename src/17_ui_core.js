// 17_ui_core.js — UI基盤(テキスト/パネル描画)・ホーム画面・ショップ基盤
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function xc(e) {
  return typeof e == "string"
    ? Ga(e)
    : Array.isArray(e)
      ? e.map((t) =>
          t && typeof t == "object" && typeof t.str == "string"
            ? Object.assign({}, t, { str: Ga(t.str) })
            : typeof t == "string"
              ? Ga(t)
              : t,
        )
      : e;
}
function R(e, t) {
  return zs(e) === "en" ? xc(t) : t;
}
const Pc = {
  RightInfoText: 1,
  middleTextTop: 1,
  middleTextLower: 1,
  LeftInfoText: 1,
  middleTextUpper: 1,
};
function z(e, t, n) {
  return (
    t === "cameraTint" &&
      Array.isArray(n) &&
      (n[0] > 1 || n[1] > 1 || n[2] > 1) &&
      (n = [n[0] / 255, n[1] / 255, n[2] / 255, n[3]]),
    zs(e) === "en" &&
      (t ===
        "cu\
stomButtons" && Array.isArray(n)
        ? (n = n.map((o) =>
            o && o.description ? Object.assign({}, o, { description: Ga(o.description) }) : o,
          ))
        : Pc[t] && (n = xc(n))),
    Pc[t] && (n = ni(Tr(n))),
    api.setClientOption(e, t, n)
  );
}
function ni(e) {
  if (e == null || pn(JSON.stringify(e)) <= jo) return e;
  if (Array.isArray(e)) {
    const n = e
      .filter((s) => !(s && s.icon))
      .map((s) => (s && s.type === "ProgressBar" ? { str: ri(s.progress) } : s));
    if (pn(JSON.stringify(n)) <= jo) return n;
    const o = n.map((s) =>
      s && typeof s == "object" && typeof s.str == "string"
        ? { str: s.str, style: s.style && s.style.color ? { color: s.style.color } : void 0 }
        : s,
    );
    if (pn(JSON.stringify(o)) <= jo) return o;
    e = Ac(e);
  }
  let t = String(e);
  for (; pn(t) > jo - 20 && t.length > 10;) t = t.slice(0, Math.floor(t.length * 0.9));
  return t;
}
function Uo(e, t, n) {
  return api.queueMiddleTextUpper(e, ni(Tr(R(e, t))), n);
}
function t1(e, t, n) {
  return api.queueMiddleTextLower(e, ni(Tr(R(e, t))), n);
}
function oi(e) {
  const t = Object.assign({}, e || {});
  return ((t.color = ka(t.color || "#ffffff")), (t.fontWeight = "bold"), t);
}
function ee(e, t, n) {
  return api.sendMessage(e, R(e, t), oi(n));
}
function Cc(e, t) {
  const n = api.getPlayerIds() || [];
  for (const o of n) p(() => api.sendMessage(o, R(o, e), oi(t)));
}
function si(e, t, n, o, s) {
  return mbMesh(s, e, t, typeof n == "string" ? R(s, n) : n, o, !1);
}
function n1(e, t) {
  const n = W(e);
  ((n.lang = t === "ja" ? "ja" : "en"), ze(e));
}
function ai(e) {
  return Object.keys(j).filter((t) => e.owned[t] && mn(e, t));
}
const We = 6,
  Ke = 3;
function jt(e) {
  const t = e.party.slice();
  for (const n of ai(e)) t.length < We && t.indexOf(n) < 0 && t.push(n);
  return t.slice(0, We);
}
function pn(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    o < 128 ? (t += 1) : o < 2048 ? (t += 2) : o >= 55296 && o < 56320 ? ((t += 4), n++) : (t += 3);
  }
  return t;
}
function Ac(e) {
  return e
    .map((t) =>
      typeof t == "string"
        ? t
        : t.str !== void 0
          ? t.str
          : t.type === "ProgressBar"
            ? ri(t.progress)
            : "",
    )
    .join("");
}
function ri(e) {
  const t = Math.round(e * 8);
  return "|".repeat(t) + ".".repeat(8 - t);
}
function Ht(e, t, n) {
  let o = n;
  if (Array.isArray(n) && pn(JSON.stringify(n)) > jo) {
    const s = n
      .filter((a) => !(a && a.icon))
      .map((a) =>
        a && a.type === "ProgressBar" ? { str: ri(a.progress), style: { color: "#fb3" } } : a,
      );
    o = pn(JSON.stringify(s)) > jo ? Ac(n) : s;
  }
  p(() => z(e, t, o));
}
function Nt(e, t) {
  return { icon: e, style: { color: t || "#fff" } };
}
function pe(e, t, n) {
  if ((!t || t === "#fff") && !n) return { str: e };
  const o = { color: t || "#fff" };
  return (n && (o.fontWeight = "bold"), { str: e, style: o });
}
function Ua(e) {
  return String(Math.floor(e)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
const T = {};
function ke(e, t, n) {
  p(() => ee(e, t, { color: n || "#fff" }));
}
function Gt(e) {
  const t = T[e];
  !t ||
    !t.M ||
    !t.homeReady ||
    (Fn(e),
    [
      "home",
      "battle",
      "cpu",
      "double",
      "fri\
end",
      "watch",
      "rule",
    ].indexOf(t.homeScreen) >= 0 && (lo(e), Ko(e), Yo(e)));
}
const o1 = { physical: "ぶつり", special: "とくしゅ", status: "へんか" },
  s1 = {
    physical: "fa-solid fa-hand-fist",
    special: "fa-solid fa-bolt",
    status: "fa-solid fa-circle-info",
  },
  a1 = { 一般: "#cbd5e1", "600族": "#f472b6", 準伝説: "#facc15", 禁止伝説: "#f43f5e" };
function Hc(e) {
  return !e.W || e.W === "一般"
    ? { str: "" }
    : {
        str: `【${e.W}】`,
        style: {
          color: a1[e.W],
          fontWeight: "bold",
        },
      };
}
function $c(e) {
  return "Caught Mob " + e.fe.replace(/ /g, "_") + " " + (e.mt || "Default");
}
function G(e, t, n) {
  p(() => api.playSound(e, t, 0.6, n || 1));
}
const In = {
  back: { id: "back", icon: "fa-solid fa-arrow-left", keycode: "KeyX", description: "もどる" },
  edit: { id: "edit", icon: "fa-solid fa-pen", keycode: "KeyY", description: "わざを かえる" },
  prevMon: {
    id: "prevmon",
    icon: "fa-solid fa-caret-lef\
t",
    keycode: "KeyK",
    description: "まえの ブロモン",
  },
  nextMon: {
    id: "nextmon",
    icon: "fa-solid fa-caret-right",
    keycode: "KeyL",
    description: "つぎの ブロモン",
  },
  reset: {
    id: "sp_reset",
    icon: "fa-solid fa-rotate-left",
    keycode: "KeyR",
    description: "ポイントを ぜんぶ 0に",
  },
  M: { id: "go_home", icon: "fa-solid fa-house", keycode: "KeyH", description: "ホームへ" },
};
function Rn(e, t) {
  const n =
    t === "train"
      ? [In.edit, In.prevMon, In.nextMon, In.reset, In.back]
      : t === "base"
        ? [In.M]
        : [];
  p(() => z(e, "customButtons", n));
}
const zn = 6,
  Ln = 7,
  Ls = 8,
  Oc = [
    "Red Concrete",
    "Orange Concrete",
    "Yellow Concrete",
    "Light Blue Concrete",
    "Green Concrete",
    "Pink Concrete",
  ];
function ii(e) {
  const t = T[e];
  !t || !t.ct || ((t.ct = !1), (t.screen = null), (t.boothTraining = !1), (t.trainSub = null));
}
function _s(e, t) {
  (zc(e, !0), ii(e), ze(e), t || G(e, S.close, 1));
}
function r1(e, t) {
  T[e] && T[e].boothTraining && jn(e, t);
}
function qo(e, t, n, o) {
  const s = T[e],
    a = ue(e);
  s &&
    s.boothTraining &&
    a &&
    b(
      [a.x + Es + 0.5, a.y + 0.2, a.z + Fs + 0.5],
      [0.8, 0.05, 0.8],
      t,
      n,
      10,
      0.22,
      0.6,
      0.3,
      o ? [0, 5, 0] : [0, -2, 0],
    );
}
function i1(e) {
  const t = T[e];
  (t && t.saveAt && api.now() > t.saveAt && ((t.saveAt = 0), ze(e)),
    t && t.homeAt && oe >= t.homeAt && ((t.homeAt = 0), !ie[e] && !t.ct && Wa(e)),
    t && t.M && k1(e));
}
function Tc(e) {
  const t = Sn[e];
  return t
    ? `${Qe[t[0]].name}↑ ${Qe[t[1]].name}\
↓`
    : "へんかなし";
}
function c1(e) {
  const t = Math.round((e / yo) * 8);
  return "■".repeat(t) + "□".repeat(8 - t);
}
function yt(e) {
  const t = T[e];
  if (!t || !t.ct) return;
  const n = W(e),
    o = t.mon,
    s = j[o],
    a = n.owned[o],
    r = Sn[a.nature],
    i = _i(a),
    c = [
      Hc(s),
      {
        str:
          s.name +
          `
`,
        style: { color: "#fff", fontWeight: "bold", fontSize: "22px" },
      },
    ];
  for (const h of s.G) (c.push(Nt(Dn[h], Y[h].color)), c.push(pe(` ${Y[h].name}  `, Y[h].color)));
  c.push(
    pe(
      `
のうりょくポイント ${i}/${go}
`,
      i === go ? "#fc1" : "#9cf",
      !0,
    ),
  );
  for (let h = 0; h < 6; h++) {
    const m = it[h],
      y = t.row === h,
      d = a.sp[m] || 0,
      w = r ? (r[0] === m ? "↑" : r[1] === m ? "↓" : "") : "";
    c.push(Nt(Qe[m].icon, Qe[m].color));
    const x = {
      color: y ? "#fc1" : w === "↑" ? "#f88" : w === "↓" ? "#8bf" : "#fff",
      fontSize: "17px",
    };
    (y && (x.fontWeight = "bold"),
      c.push({ str: ` ${y ? "▶" : ""}${Qe[m].name}${w} ${Kn(s, m, a)}  `, style: x }),
      c.push({
        str: `${c1(d)} ${d}
`,
        style: { color: d > 0 ? Qe[m].color : "#777" },
      }));
  }
  (c.push(
    pe(
      `せいかく ${a.nature}（${Tc(a.nature)}）
`,
      t.row === Ln ? "#fc1" : "#ddd",
      t.row === Ln,
    ),
  ),
    c.push(pe(`とくせい ${_e[a.ability].name}`, t.row === Ls ? "#fc1" : "#ddd", t.row === Ls)),
    Ht(e, "RightInfoText", c));
  const f = [];
  for (let h = 0; h < 4; h++) {
    const m = F[a.moves[h]];
    (f.push(Nt(Dn[m.type], Y[m.type].color)),
      f.push(
        pe(
          ` ${m.name}${
            h % 2 === 0
              ? "　　　"
              : `
`
          }`,
          t.row === zn ? "#fc1" : m.Ce ? "#facc15" : "#fff",
          t.row === zn,
        ),
      ));
  }
  let u;
  (t.row < 6
    ? (u = `左クリック +1／右クリック −1（1つ ${yo}まで・ごうけい ${go}まで）　Y の へんしゅうで まとめて えらべる`)
    : t.row === zn
      ? (u = "クリックで へんしゅう画面を ひらく（わざを えらぶ）")
      : t.row === Ln
        ? (u =
            (r
              ? `${Qe[r[0]].name}が 1.1ばい・${Qe[r[1]].name}が 0.9ばい`
              : "のうりょくが かわ\
らない") + "　左クリック つぎ／右クリック まえ")
        : (u = `${_e[a.ability].a}　${t.boothTraining ? "クリックで とくせいの いちらんを ひらく" : s.se.length > 1 ? "左クリック つぎ／右クリック まえ" : "（とくせいは この 1つだけ）"}`),
    f.push(pe(u, "#ccc")),
    Ht(e, "middleTextLower", f),
    t.boothTraining && jh(e));
}
function l1(e, t, n, o) {
  const s = W(e).owned[t],
    a = s.sp[n] || 0,
    r = go - _i(s) + a,
    i = Math.max(0, Math.min(yo, r, o));
  return ((s.sp[n] = i), i);
}
function Bc(e, t, n) {
  const o = T[e],
    s = W(e).owned[o.mon],
    a = it[t],
    r = s.sp[a] || 0,
    i = l1(e, o.mon, a, r + n);
  return i === r
    ? (G(e, S.cursor, 0.5), !1)
    : (G(e, S.cursor, n > 0 ? 1.4 + i / 40 : 1),
      qo(e, n > 0 ? l.te : l.je, n > 0 ? l.gt : l.Lt, n > 0),
      i === yo && n > 0 && G(e, S.up, 1.3),
      !0);
}
function f1(e, t) {
  const n = W(e).owned[T[e].mon],
    o = rt.indexOf(n.nature);
  ((n.nature = rt[(o + t + rt.length) % rt.length]), G(e, S.click, 1.1));
}
function u1(e, t) {
  const n = T[e],
    o = W(e).owned[n.mon],
    s = j[n.mon].se;
  if (s.length < 2) {
    G(e, S.cursor, 0.5);
    return;
  }
  ((o.ability = s[(s.indexOf(o.ability) + t + s.length) % s.length]),
    G(e, S.ok, 1.3),
    qo(e, [255, 230, 120, 1], l.ye, !0));
}
function h1(e, t) {
  const n = T[e],
    o = ai(W(e));
  p1(e, o[(o.indexOf(n.mon) + t + o.length) % o.length]);
}
function p1(e, t) {
  const n = T[e];
  !n || n.mon === t || ((n.mon = t), G(e, S.click, 1), n.ct && (r1(e, t), yt(e)));
}
function ci(e) {
  const t = T[e];
  t && t.boothTraining && Xo(e, "moves");
}
function d1(e, t, n, o, s, a) {
  if (T1(e, t, n, o, s, a)) return !0;
  const r = T[e];
  if (!r || !r.ct) return !1;
  const i = p(() => api.getSelectedInventorySlotI(e));
  if (typeof i != "number" || i > Ls) return !0;
  r.row = i;
  const c = t ? -1 : 1;
  return (
    i < 6 ? Bc(e, i, c) : i === zn ? (G(e, S.click, 1.2), ci(e)) : i === Ln ? f1(e, c) : u1(e, c),
    (r.dirty = !0),
    co(e),
    !0
  );
}
function co(e) {
  const t = T[e];
  t && (t.saveAt = api.now() + 1500);
}
const dn = {
    x: 1e3,
    y: 60,
    z: 1120,
    n: 8,
    gap: 40,
  },
  Te = { x0: -13, x1: 13, z0: -8, z1: 10, y0: -1, y1: 10 },
  Mt = -3,
  Ee = Mt + 1.35,
  Es = -5.5,
  Fs = -1.5,
  Wo = Array.from({ length: dn.n }, (e, t) => ({
    i: t,
    x: dn.x + t * dn.gap,
    y: dn.y,
    z: dn.z,
    built: !1,
    ee: 0,
    who: null,
  }));
function m1(e, t, n) {
  if (t === Te.y0) {
    const o = Math.hypot(e - Es, n - Fs);
    return o < 1.6
      ? "Light Blue Concrete"
      : Math.abs(o - 2.2) < 0.45 || (Math.floor(e / 2) + Math.floor(n / 2)) % 2 === 0
        ? "White Concrete"
        : "Light Gray Concrete";
  }
  return n === Te.z0
    ? e >= -12 && e <= -2 && t >= 3 && t <= 8
      ? e === -12 || e === -2 || t === 3 || t === 8
        ? "Light Gray Concrete"
        : (e + t) % 3 === 0
          ? "Light Blue Concrete"
          : "Cyan Concrete"
      : t >= 9
        ? "Blue Concrete"
        : (e + t * 2) % 7 === 0
          ? "White Concrete"
          : "Light Blue Concrete"
    : t === Te.y1
      ? e % 6 === 0 && n % 6 === 0
        ? "Golden Decoration"
        : "White Concrete"
      : e === 3 && n === 8 && t >= 0 && t <= 2
        ? "Light Blue Concrete"
        : e === Te.x0 || e === Te.x1 || n === Te.z1
          ? t % 4 === 0
            ? "White Concrete"
            : "Light Blue C\
oncrete"
          : n === Mt - 1 && e >= -1 && e <= 12 && t >= 0 && t <= 9
            ? e === -1 || e === 12 || t === 9
              ? "White Concrete"
              : "Blue Concrete"
            : t === 0 && n === Te.z0 + 1 && (e === -10 || e === -4)
              ? "Golden Decoration"
              : "Air";
}
function g1(e, t) {
  const n = Te.x1 - Te.x0 + 1,
    o = Te.z1 - Te.z0 + 1,
    s = Te.y1 - Te.y0 + 1,
    a = n * o * s;
  let r = 0;
  for (; e.ee < a && r < t;) {
    const i = e.ee,
      c = Te.y0 + Math.floor(i / (n * o)),
      f = i % (n * o),
      u = Te.z0 + Math.floor(f / n),
      h = Te.x0 + (f % n),
      m = e.x + h,
      y = e.y + c,
      d = e.z + u;
    const cur = api.getBlock(m, y, d);
    if (cur === "Unloaded") return !1;
    const w = m1(h, c, u);
    (cur !== w && as(m, y, d, w), e.ee++, r++);
  }
  return (e.ee >= a && (e.built = !0), e.built);
}
const li = {
  M: (e) =>
    li.homeBase.concat(featureTiles(e), [
      zs(e.pid) === "en"
        ? {
            key: "lang",
            label: "日本語",
            xe: "White Concrete",
            x0: 10,
            x1: 11,
            y0: 0,
            y1: 2,
            icon: "Iron Bar",
            a: "タップで 日本語に かえる",
          }
        : {
            key: "lang",
            label: "English",
            xe: "White Concrete",
            x0: 10,
            x1: 11,
            y0: 0,
            y1: 2,
            icon: "Iron Bar",
            a: "タッ\
プで English に かえる",
          },
    ]),
  homeBase: [
    {
      key: "battle",
      label: "バトル",
      xe: "Purple Concrete",
      x0: 0,
      x1: 5,
      y0: 3,
      y1: 8,
      icon: "Knight Sword",
      a: "ランクマッチ・フリーマッチ・フレンド・CPUと たたかう",
    },
    {
      key: "box",
      label: "ボックス",
      xe: "Light Blue Concrete",
      x0: 7,
      x1: 9,
      y0: 6,
      y1: 8,
      icon: "Caught Mob Slime Default",
      a: "てもちの 6たいを へんせいする",
    },
    {
      key: "train",
      label:
        "トレーニ\
ング",
      xe: "Orange Concrete",
      x0: 7,
      x1: 11,
      y0: 3,
      y1: 5,
      icon: "partner",
      a: "のうりょくポイント・わざ・せいかく・とくせいを かえる",
    },
    {
      key: "scout",
      label: "スカウト",
      xe: "Lime Concrete",
      x0: 0,
      x1: 1,
      y0: 0,
      y1: 2,
      icon: "Gold Coin",
      a: "コインで まだ もっていない ブロモンを スカウトする",
    },
    {
      key: "dex",
      label: "ずかん",
      xe: "Yellow Concrete",
      x0: 2,
      x1: 3,
      y0: 0,
      y1: 2,
      icon: "Moons\
tone Orb",
      a: "タイプあいしょう・ブロモン・わざ・とくせい・てんき・バトルの きほんを しらべる",
    },
    {
      key: "shop",
      label: "ショップ",
      xe: "Pink Concrete",
      x0: 4,
      x1: 5,
      y0: 0,
      y1: 2,
      icon: "Gold Bar",
      a: "コインで もちものを かう（もたせるのは ボックスで）",
    },
  ],
  battle: [
    [
      "rank",
      "ランクマッチ",
      "Purple Concrete",
      "Diamond Sword",
      "RPが ちかい プレイヤーと たいせん。かつと ラン\
クが あがる",
    ],
    ["free", "フリーマッチ", "Light Blue Concrete", "Gold Sword", "ランクの かわらない たいせん"],
    [
      "friend",
      "フレンド",
      "Lime Concrete",
      "Moonstone Dagger",
      "へやばんごうを あわせて ともだちと たいせん",
    ],
    ["cpu", "CPUバトル", "Orange Concrete", "Iron Sword", "CPUと たたかう（つよさを えらぶ）"],
    [
      "watch",
      "かんせん",
      "Cyan Concrete",
      "G\
lass",
      "いま おこなわれている しあいを 見る",
    ],
    [
      "ranking",
      "ランキング",
      "Yellow Concrete",
      "Gold Bar",
      "RPランキングと、バトルタワーの れんしょうと、ブロモン・わざ・もちもの・とくせいの しようりつを 見る",
    ],
    [
      "tower",
      "バトルタワー",
      "Red Concrete",
      "Diamond Sword",
      "ひとりで れんしょうに ちょうせん！ 5れんしょうごとに タワーボスが でる",
    ],
    [
      "draft",
      "ドラフトバトル",
      "Cyan Concrete",
      "Moonstone Orb",
      "ひとりよう：ドラフト会議で チームを つくって トーナメント・リーグせんに ちょうせん！",
    ],
    [
      "double",
      "ダブルバトル",
      "Magenta Concrete",
      "Gold Sword",
      "2たい 対 2たいの バトル！ コンボを つかう 6だんかいの CPUや、フリーマッチ・フレンドと たいせん",
    ],
  ].map((e, t) => ({
    key: e[0],
    label: e[1],
    xe: e[2],
    icon: e[3],
    a: e[4],
    x0: (t % 3) * 4,
    x1: (t % 3) * 4 + 3,
    y0: [6, 3, 0][Math.floor(t / 3)],
    y1: [6, 3, 0][Math.floor(t / 3)] + 2,
  })),
  friend: (e) => {
    const t = e.friendRoom || 1,
      n = Se[e.pid],
      o = n && n.mode === "private",
      d = e.fdbl ? 1 : 0,
      s = (a, r, i, c, f, u, m, y) => ({ key: a, label: r, xe: i, x0: c, x1: f, y0: u, y1: u + 2, a: m, icon: y });
    return [
      s("room_m1", "−1", "Light Gray Concrete", 0, 2, 6, "へやばんごうを 1 へらす"),
      s("room_show", `へや ${t}`, "White Concrete", 3, 8, 6, "ともだちと おなじ ばんごうに してね", "Moonstone Dagger"),
      s("room_p1", "＋1", "Light Gray Concrete", 9, 11, 6, "へやばんごうを 1 ふやす"),
      s("room_m10", "−10", "Gray Concrete", 0, 2, 3, "へやばんごうを 10 へらす"),
      s(
        "room_go",
        o ? `へや ${n.room}で さがしています（やめる）` : `へや ${t}で さがす`,
        o ? "Yellow Concrete" : "Lime Concrete",
        3,
        8,
        3,
        o ? "クリックで マッチングを やめる" : "この へやばんごうで あいてを まつ",
        "Iron Door",
      ),
      s("room_p10", "＋10", "Gray Concrete", 9, 11, 3, "へやばんごうを 10 ふやす"),
      s("room_s", d ? "シングルバトル" : "シングルバトル（いま）", d ? "Light Gray Concrete" : "Lime Concrete", 0, 5, 0, "1たい 対 1たいの バトルに する（ともだちも おなじに してね）", "Iron Sword"),
      s("room_d", d ? "ダブルバトル（いま）" : "ダブルバトル", d ? "Magenta Concrete" : "Light Gray Concrete", 6, 11, 0, "2たい 対 2たいの バトルに する（ともだちも おなじに してね）", "Gold Sword"),
    ];
  },
  watch: () => {
    const e = jr().slice(0, 6);
    return e.length
      ? e.map((t, n) => ({
          key: "watch_" + t.i,
          label: Nr(t),
          xe: Xe(t.b) ? "Purple Concrete" : "Orange Concrete",
          icon: "Glass",
          a: "クリックで 観客席へ",
          x0: (n % 2) * 6,
          x1: (n % 2) * 6 + 5,
          y0: 6 - Math.floor(n / 2) * 3,
          y1: 8 - Math.floor(n / 2) * 3,
        }))
      : [
          {
            key: "none",
            label: "いまは しあいが ありません",
            xe: "Light Gray Concrete",
            x0: 0,
            x1: 11,
            y0: 3,
            y1: 5,
            a: "しばらく まってから また 見てね",
          },
        ];
  },
  rule: (e) => {
    const t = Pr(W(e.pid).pt);
    return Object.keys(qe).map((n, o) => ({
      key: "reg_" + n,
      label: qe[n].name + (n === t ? "（いま）" : ""),
      xe: n === t ? "Lime Concrete" : "Light Gray Concrete",
      icon: n === t ? "Gold Bar" : "Iron Bar",
      a: qe[n].a,
      x0: o * 4,
      x1: o * 4 + 3,
      y0: 0,
      y1: 8,
    }));
  },
  box: [],
  train: [],
  cpu: Ao.map((e, t) => ({
    key: "tier_" + e.id,
    label: "CPU " + e.name,
    xe: [
      "Brown Concrete",
      "Light Gray Concrete",
      "Gray Concrete",
      "Yellow Concrete",
      "Cyan\
 Concrete",
      "Magenta Concrete",
    ][t],
    x0: (t % 3) * 4,
    x1: (t % 3) * 4 + 3,
    y0: t < 3 ? 5 : 1,
    y1: t < 3 ? 8 : 4,
    icon: [
      "Wood Sword",
      "Stone Sword",
      "Iron Sword",
      "Gold Sword",
      "Diamond Sword",
      "Moonstone Dagger",
    ][t],
    a: `${e.a}（かち +${e.Mt * 3}コイン）`,
  })),
};
// ダブルバトルの がめん: CPU 6だんかい + フリーマッチ + フレンド
li.double = li.cpu
  .map((e, t) =>
    Object.assign({}, e, {
      label: "ダブル " + e.label,
      y0: t < 3 ? 6 : 3,
      y1: t < 3 ? 8 : 5,
      a: ["ほとんど コンボを つかわない。れんしゅうに ぴったり", "たまに かんたんな コンボを つかう", "コンボと ふつうの たたかいが はんぶんずつ", "あいての うごきを よんで コンボを つかう", "まもる・いれかえも つかう つよい CPU", "さいきょう！ パーティに あわせた コンボで せめてくる"][t] + `（かち +${Ao[t].Mt * 3}コイン）`,
    }),
  )
  .concat([
    { key: "free2", label: "ダブル フリーマッチ", xe: "Light Blue Concrete", icon: "Gold Sword", x0: 0, x1: 5, y0: 0, y1: 2, a: "ほかの プレイヤーと ダブルバトル。ランクは かわらない" },
    { key: "friend2", label: "ダブル フレンド", xe: "Lime Concrete", icon: "Moonstone Dagger", x0: 6, x1: 11, y0: 0, y1: 2, a: "へやばんごうを あわせて ともだちと ダブルバトル" },
  ]);
function _n(e) {
  const t = li[e.homeScreen] || li.M;
  return typeof t == "function" ? t(e) : t;
}
const Dc = {
  cpu: "battle",
  double: "battle",
  friend: "battle",
  watch: "battle",
  rule: "battle",
  hold: "box",
  ranking: "battle",
};
function y1() {
  const e = Wo.length,
    t = { i: e, x: dn.x + e * dn.gap, y: dn.y, z: dn.z, built: !1, ee: 0, who: null };
  return (Wo.push(t), t);
}
function Ic(e) {
  const t = plist();
  for (const n of t) p(() => api.setCantPickUpItem(n, e));
}
function w1(e) {
  const t =
      p(() =>
        api.getEntitiesInRect(
          [e.x + Te.x0 - 3, e.y + Te.y0 - 3, e.z + Te.z0 - 3],
          [e.x + Te.x1 + 3, e.y + Te.y1 + 4, e.z + Te.z1 + 3],
        ),
      ) || [],
    n = p(() => api.getPlayerIds()) || [];
  for (const o of t) {
    if (n.indexOf(o) >= 0) continue;
    const s = String(p(() => api.getEntityType(o)) || "");
    if (!/player/i.test(s)) {
      if (/mob/i.test(s) && !/mesh/i.test(s)) {
        Ue[o] === void 0 && p(() => api.despawnMob(o));
        continue;
      }
      mbDel(o) !== !0 && p(() => api.deleteItemDrop(o));
    }
  }
}
function ue(e) {
  const t = T[e];
  return t && t.booth !== void 0 ? Wo[t.booth] : null;
}
function lo(e) {
  const t = T[e],
    n = ue(e);
  if (!t || !n || !n.built) return;
  const o = _n(t),
    s = {};
  (o.forEach((a, r) => {
    const c =
      t.homeSel === r
        ? a.xe === "Yellow Concrete"
          ? "Orange Concrete"
          : "Yellow Concrete"
        : "White Concrete";
    for (let f = a.x0; f <= a.x1; f++)
      for (let u = a.y0; u <= a.y1; u++)
        s[f + "," + u] = f === a.x0 || f === a.x1 || u === a.y0 || u === a.y1 ? c : a.xe;
  }),
    gn(e, s));
}
function En(e) {
  const t = T[e];
  if (t) {
    for (const n of t.homeIcons || []) p(() => api.deleteItemDrop(n));
    for (const n of t.homeLabels || []) mbDel(n);
    ((t.homeIcons = []), (t.homeLabels = []));
  }
}
function Ko(e) {
  const t = T[e],
    n = ue(e);
  if (!t || !n) return;
  En(e);
  const o = W(e),
    s = jt(o)[0];
  _n(t).forEach((a) => {
    const r = n.x + (a.x0 + a.x1) / 2 + 0.5,
      i = n.y + (a.y0 + a.y1) / 2 + 0.3,
      c = n.z + Ee,
      f = a.icon === "partner" ? $c(j[s]) : a.icon;
    if (f) {
      const d = Math.min(a.x1 - a.x0, a.y1 - a.y0) * 0.55 + 0.6,
        w = p(() =>
          api.createItemDrop(r, i - 0.4, c, f, 1, !1, {}, 29e4, null, { doPhysics: !1, size: d }),
        );
      w != null && (p(() => api.setCantPickUpItem(e, w)), Ic(w), t.homeIcons.push(w));
    }
    const u = Se[e],
      m =
        u &&
        ((a.key === "rank" && u.mode === "rank") ||
          (a.key === "free" && u.mode === "casual" && !u.dbl) ||
          (a.key === "free2" && u.mode === "casual" && u.dbl) ||
          (a.key === "friend" && u.mode === "private"))
          ? `${a.label}（さがしています…）`
          : a.label,
      y = p(() => si("BloxdBlock", { blockName: "Glass", size: 0.001 }, m, { doPhysics: !1 }, e));
    y != null && (p(() => api.setPosition(y, r, n.y + a.y1 + 0.4, c)), t.homeLabels.push(y));
  });
}
const Rc = [
    { id: "h_battle", icon: "fa-solid fa-bolt", keycode: "KeyZ", description: "バトル" },
    { id: "h_box", icon: "fa-solid fa-box-open", keycode: "KeyC", description: "ボックス" },
    { id: "h_train", icon: "fa-solid fa-dumbbell", keycode: "KeyV", description: "トレーニング" },
    { id: "h_scout", icon: "fa-solid fa-star", keycode: "KeyN", description: "スカウト" },
    { id: "h_dex", icon: "fa-solid fa-book", keycode: "KeyF", description: "ずかん" },
    {
      id: "h_shop",
      icon: "fa-solid fa-store",
      keycode:
        "\
KeyG",
      description: "ショップ",
    },
    { id: "h_party", icon: "fa-solid fa-box-open", keycode: "KeyB", description: "マイパーティ → ボックスへ" },
    { id: "h_bug", icon: "fa-solid fa-bug", keycode: "KeyR", description: "ふぐあい ほうこく" },
    { id: "h_exit", icon: "fa-solid fa-door-open", keycode: "KeyX", description: "ホームを でる" },
  ],
  qa = [
    { id: "h_back", icon: "fa-solid fa-arrow-left", keycode: "KeyX", description: "もどる" },
    { id: "h_party", icon: "fa-solid fa-box-open", keycode: "KeyB", description: "マイパーティ → ボックスへ" },
  ],
  fi = [
    "ランクマッチで かつと RPが ふえて ランクが あがるよ！",
    "てもちの 6たいは \
ボックスで かえられるよ。",
    "トレーニングで わざや とくせいを かえてみよう！",
    "CPUバトルは 木から ムーンオーブまで 6だんかい。",
    "ダブルバトルは 2たいの コンボが だいじ！ まもるも うまく つかおう。",
    "フレンドたいせんは おなじ へやばんごうを えらんでね。",
    "かんせんも できるよ。/watch で いちらん！",
  ];
function Fn(e) {
  const t = W(e);
  Se[e] ||
    p(() =>
      z(e, "middleTextTop", [
        { str: ` ${_t(t.rp || 0)} `, style: { color: mu(t.rp || 0), fontWeight: "bold" } },
        { str: ` RP ${t.rp || 0}   `, style: { color: "#e2e8f0" } },
        { icon: "fa-solid fa-coins", style: { color: "#facc15" } },
        { str: ` ${Ua(t.coins)}   ${qe[gt].name}`, style: { color: "#facc15" } },
      ]),
    );
}
function Yo(e) {
  const t = T[e],
    n = W(e),
    o = j[jt(n)[0]],
    s = _n(t)[t.homeSel || 0];
  p(() =>
    z(e, "middleTextLower", [
      { str: `${o.name}  `, style: { color: "#c4b5fd", fontWeight: "bold" } },
      {
        str:
          fi[t.homeTip % fi.length] +
          `
`,
        style: { color: "#fff" },
      },
      { str: s ? `▶ ${s.label}：${s.a}` : "", style: { color: "#fcd34d" } },
    ]),
  );
}
function jn(e, t) {
  const n = T[e],
    o = ue(e);
  if (!n || !o) return;
  n.homeMob !== null &&
    n.homeMob !== void 0 &&
    (p(() => api.despawnMob(n.homeMob)), delete Ue[n.homeMob], (n.homeMob = null));
  const s = t || jt(W(e))[0],
    a = j[s];
  n.homeMobKey = s;
  const r = [o.x + Es, o.y, o.z + Fs],
    i = R(e, a.name),
    c = p(() =>
      ys(
        a.fe,
        r[0],
        r[1],
        r[2],
        a.mt
          ? { name: i, playSoundOnSpawn: !1, variation: a.mt.toLowerCase() }
          : { name: i, playSoundOnSpawn: !1 },
      ),
    );
  c != null &&
    ((n.homeMob = c),
    (Ue[c] = e),
    p(() => api.setMobAiState(c, "disabled", {}, { hold: !0 })),
    p(() => api.setMobSetting(c, "baseWalkingSpeed", 0)),
    p(() => api.setMobSetting(c, "attackDamage", 0)),
    p(() => api.setMobSetting(c, "knockbackReceivedMultiplier", 0)),
    p(() => api.setLifeformScale(c, Math.min(1.3, 2.2 / Math.max(0.6, a.I)))),
    p(() => api.setEntityHeading(c, 0 + bn)));
}
function Wa(e) {
  if (ie[e]) return;
  const t = T[e] || (T[e] = {});
  if ((t.ct && ii(e), io(e), !t.M)) {
    let o = Wo.find((s) => s.who === e) || Wo.find((s) => !s.who) || y1();
    (o.who !== e && w1(o),
      (o.who = e),
      (t.booth = o.i),
      (t.homeSaved = {
        X: p(() => api.getPosition(e)) || [0, 0, 0],
        walkingSpeed: p(() => api.getClientOption(e, "walkingSpeed")),
        runningSpeed: p(() => api.getClientOption(e, "runningSpeed")),
        jumpAmount: p(() => api.getClientOption(e, "jumpAmount")),
      }));
  }
  const n = Wo[t.booth];
  ((t.M = !0),
    (t.pid = e),
    (t.homeScreen = "home"),
    (t.homeSel = t.homeSel || 0),
    (t.homeTip = Math.floor(Math.random() * fi.length)),
    (t.homeT = 0),
    (t.homeReady = !1),
    p(() => api.setPosition(e, n.x + 3.5, n.y + 3, n.z + 8.5)),
    p(() => z(e, "walkingSpeed", 0)),
    p(() => z(e, "runningSpeed", 0)),
    p(() => z(e, "jumpAmount", 0)),
    wa(e, !1),
    p(() =>
      z(e, "gameCamera", {
        mode: "fixed",
        position: [n.x + 3.5, n.y + 3 + Oo, n.z + 7.5],
        lookAt: [n.x + 3.5, n.y + 3 + Oo, n.z + Mt],
        blendInMs: 600,
        playerFacing:
          "\
cursor",
      }),
    ),
    p(() => z(e, "customButtons", rc(e))),
    G(e, S.open, 1));
}
function ht(e, t) {
  const n = T[e];
  if (
    (n.boothTraining &&
      t !== "train" &&
      ((n.ct = !1), (n.screen = null), (n.boothTraining = !1), (n.trainSub = null)),
    hl(n) && t !== n.homeScreen && (Bo(e), Gs(e)),
    (n.homeScreen = t),
    (n.homeSel = 0),
    po(e),
    ho(e),
    Un(e),
    En(e),
    p(() => z(e, "RightInfoText", "")),
    t === "box")
  ) {
    ((n.boxPage = n.boxPage || 0),
      (n.boxCur = n.boxCur || 0),
      qn(e),
      jn(e, wn(e)),
      p(() => z(e, "customButtons", Dh)),
      G(e, S.open, 1));
    return;
  }
  (lo(e),
    Ko(e),
    Yo(e),
    t === "home" && n.homeMobKey !== jt(W(e))[0] && jn(e),
    p(() => z(e, "customButtons", t === "home" ? rc(e) : qa)),
    G(e, S.click, 1.1));
}
function zc(e, t) {
  const n = T[e];
  if (!n || !n.M) return;
  if (
    (hl(n) && Bo(e),
    (n.M = !1),
    (n.homeReturn = !!t),
    n.boothTraining && ((n.ct = !1), (n.screen = null), (n.boothTraining = !1), ze(e)),
    po(e),
    En(e),
    ho(e),
    Un(e),
    p(() => z(e, "RightInfoText", "")),
    n.homeMob !== null && n.homeMob !== void 0)
  ) {
    const a = n.homeMob;
    (delete Ue[a], (n.homeMob = null), p(() => api.despawnMob(a)));
  }
  const o = ue(e);
  o && o.who === e && (o.who = null);
  const s = n.homeSaved || {};
  (p(() => z(e, "gameCamera", { mode: "default" })),
    p(() => z(e, "forcedCameraDirection", null)),
    wa(e, !0),
    p(() => z(e, "middleTextTop", "")),
    p(() => z(e, "middleTextLower", "")),
    p(() =>
      z(
        e,
        "walkingSpeed",
        typeof s.walkingSpeed == "number" && s.walkingSpeed > 0 ? s.walkingSpeed : 4,
      ),
    ),
    p(() =>
      z(
        e,
        "run\
ningSpeed",
        typeof s.runningSpeed == "number" && s.runningSpeed > 0 ? s.runningSpeed : 7,
      ),
    ),
    p(() =>
      z(e, "jumpAmount", typeof s.jumpAmount == "number" && s.jumpAmount > 0 ? s.jumpAmount : 8),
    ),
    p(() => Ms(e)),
    Rn(e, "base"),
    s.X && p(() => api.setPosition(e, s.X[0], s.X[1], s.X[2])));
}
function ui(e) {
  const t = T[e];
  t && t.homeReturn && !ie[e] && ((t.homeReturn = !1), Wa(e));
}
function k1(e) {
  const t = T[e];
  if (!t || !t.M) return;
  const n = ue(e);
  if (n) {
    if (!n.built) {
      (t.loadingShown ||
        ((t.loadingShown = !0),
        p(() => z(e, "cameraTint", [12, 16, 34, 1])),
        p(() =>
          z(e, "middleTextTop", [
            {
              str: " ホームを じゅんびしています… ",
              style: { color: "#e2e8f0", fontWeight: "bold" },
            },
          ]),
        )),
        g1(n, 200));
      return;
    }
    if (!t.homeReady) {
      if (((t.homeReady = !0), (n.paint = {}), t.autoQ)) {
        const o = t.autoQ;
        ((t.autoQ = null),
          p(() => zo(e, o === "casual2" ? "casual" : o, 0, o === "casual2")),
          ee(
            e,
            Ba()
              ? "あいてを さがしています。もとの へやに もどるときは Lキー"
              : "あいてを さがしています",
            { color: "#a7f3d0" },
          ));
      }
      (t.loadingShown && ((t.loadingShown = !1), p(() => z(e, "cameraTint", null))),
        lo(e),
        Ko(e),
        jn(e),
        Yo(e),
        Fn(e));
    }
    if ((t.homeT++, t.homeT % 20 === 0 && Fn(e), t.homeScreen === "dex")) {
      K1(e);
      return;
    }
    if (
      t.homeScreen === "shop" ||
      t.homeScreen === "hold" ||
      t.homeScreen === "title" ||
      t.homeScreen === "mission" ||
      t.homeScreen === "tower" ||
      t.homeScreen === "draft" ||
      t.homeScreen === "lang"
    ) {
      Z1(e);
      return;
    }
    if (t.homeScreen === "scout") {
      ih(e);
      return;
    }
    if (t.homeScreen === "ranking") {
      Ch(e);
      return;
    }
    if (
      (t.homeT % 160 === 0 &&
        t.homeScreen !== "box" &&
        t.homeScreen !== "train" &&
        (t.homeTip++, Yo(e)),
      t.homeMob === null || t.homeMob === void 0
        ? t.homeT % 40 === 0 && jn(e, t.homeMobKey)
        : t.homeT % 20 === 0 &&
          (p(() => api.setPosition(t.homeMob, n.x + Es + 0.5, n.y, n.z + Fs + 0.5)),
          p(() => api.setEntityHeading(t.homeMob, bn))),
      t.homeT % 2 === 0 && (t.drag ? C1(e) : b1(e)),
      t.homeScreen === "box" && t.boxShowAt && oe >= t.boxShowAt)
    ) {
      t.boxShowAt = 0;
      const o = wn(e);
      o && o !== t.homeMobKey && jn(e, o);
    }
    if (
      (t.boothTraining && t.dirty && oe % 3 === 0 && ((t.dirty = !1), yt(e)),
      t.homeScreen === "box")
    ) {
      Th(e);
      const o = dl(t.boxCur || 0);
      Ka(n, { x0: o.x0, x1: o.x0 + 1, y0: o.y0 + 1, y1: o.y0 + 2 }, t.homeT);
      return;
    }
    if (t.homeScreen === "watch" && t.homeT % 60 === 0) {
      const o = jr()
        .map((s) => s.i)
        .join(",");
      o !== t.watchSig && ((t.watchSig = o), lo(e), Ko(e));
    }
    if (t.homeScreen === "train" && t.trainSub) {
      Ka(n, Fh(t), t.homeT);
      return;
    }
    if (t.homeScreen === "train") {
      const o = t.row || 0,
        s =
          o < 6
            ? { x0: 0, x1: 11, y0: 8 - o, y1: 8 - o }
            : o === zn
              ? { x0: 0, x1: 11, y0: 0, y1: 1 }
              : o === Ln
                ? { x0: 0, x1: 5, y0: 2, y1: 2 }
                : { x0: 6, x1: 11, y0: 2, y1: 2 };
      Ka(n, s, t.homeT);
      return;
    }
    Ka(n, _n(t)[t.homeSel || 0], t.homeT);
  }
}
function Ka(e, t, n) {
  if (t && n % 3 === 0) {
    const o = n * 0.12,
      s = t.x1 - t.x0 + 1,
      a = t.y1 - t.y0 + 1,
      r = 2 * (s + a),
      i = (o * 6) % r;
    let c, f;
    (i < s
      ? ((c = t.x0 + i), (f = t.y1 + 1))
      : i < s + a
        ? ((c = t.x1 + 1), (f = t.y1 + 1 - (i - s)))
        : i < 2 * s + a
          ? ((c = t.x1 + 1 - (i - s - a)), (f = t.y0))
          : ((c = t.x0), (f = t.y0 + (i - 2 * s - a))),
      b(
        [e.x + c, e.y + f, e.z + Ee],
        0.1,
        [255, 240, 150, 1],
        [255, 200, 80, 0],
        3,
        0.3,
        0.5,
        0.2,
      ));
  }
}
