// 18_ui_screens.js — 各種画面(てもち・図鑑・スカウト・ランキング・ショップ等)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function Ya(e, t, n, o) {
  const s = ue(e);
  if (!s) return null;
  if (typeof t == "number" && typeof o == "number") {
    const y = o - s.z,
      d = t - s.x,
      w = n - s.y;
    if ((y === Mt || y === Mt + 1) && d >= -1 && d <= 12 && w >= 0 && w <= 8)
      return { x: d, y: w, fx: d + 0.5, fy: w + 0.5 };
  }
  const a = p(() => api.getPlayerTargetInfo(e)),
    r = a && (a.position || a.X);
  if (Array.isArray(r)) {
    const y = Math.floor(r[2]) - s.z,
      d = Math.floor(r[0]) - s.x,
      w = Math.floor(r[1]) - s.y;
    if ((y === Mt || y === Mt + 1) && d >= -1 && d <= 12 && w >= 0 && w <= 8)
      return { x: d, y: w, fx: d + 0.5, fy: w + 0.5 };
  }
  const i = p(() => api.getPlayerFacingInfo(e));
  if (!i || !i.dir || !i.camPos || Math.abs(i.dir[2]) < 1e-4) return null;
  const c = (s.z + Mt + 1 - i.camPos[2]) / i.dir[2];
  if (!(c > 0)) return null;
  const f = i.camPos[0] + i.dir[0] * c - s.x,
    u = i.camPos[1] + i.dir[1] * c - s.y,
    h = Math.floor(f),
    m = Math.floor(u);
  return h >= -1 && h <= 12 && m >= 0 && m <= 9 ? { x: h, y: m, fx: f, fy: u } : null;
}
function Lc(e, t) {
  if (!t || t.x < 0 || t.x > 11) return -1;
  const n = _n(e);
  for (let o = 0; o < n.length; o++) {
    const s = n[o];
    if (t.x >= s.x0 && t.x <= s.x1 && t.y >= s.y0 && t.y <= s.y1) return o;
  }
  return -1;
}
function hi(e) {
  if (!e || e.x < 0 || e.x > 11) return null;
  if (e.x >= 10 && e.y <= 1) return { item: !0 };
  if (e.x >= 10 && e.y <= 5) return { arrow: e.y >= 4 ? -1 : 1 };
  const t = Math.floor(e.x / 2);
  return e.y >= 6 && e.y <= 8
    ? { party: t }
    : e.y >= 0 && e.y <= 5
      ? { cell: (e.y >= 3 ? 0 : 1) * Yt + t }
      : null;
}
function pi(e, t) {
  if (!e || e.x < 0 || e.x > 11) return null;
  if (t && t.trainSub === "moves")
    return e.y >= 7
      ? { slot: Math.min(3, Math.floor(e.x / 3)) }
      : e.y <= 5 && e.x >= 9
        ? { arrow: e.y >= 3 ? -1 : 1 }
        : e.y <= 5
          ? { ae: (t.learnPage || 0) * Us + (5 - e.y) * 3 + Math.floor(e.x / 3) }
          : null;
  if (t && t.trainSub === "nature") {
    const n = (8 - e.y) * 3 + Math.floor(e.x / 4);
    return n < rt.length ? { nat: rt[n] } : null;
  }
  if (t && t.trainSub === "ability") {
    const n = Math.floor((8 - e.y) / 3),
      o = j[t.mon].se;
    return n >= 0 && n < o.length ? { abil: o[n] } : null;
  }
  return e.y >= 3 && e.y <= 8
    ? { row: 8 - e.y, ge: e.x === 0 }
    : e.y === 2
      ? { row: e.x < 6 ? Ln : Ls }
      : e.y <= 1
        ? { row: zn }
        : null;
}
function b1(e) {
  const t = T[e],
    n = Ya(e),
    o = n ? n.x + "," + n.y : "";
  if (o === t.hoverKey || ((t.hoverKey = o), !n)) return;
  if (t.homeScreen === "box") {
    const a = hi(n);
    a &&
      a.cell !== void 0 &&
      a.cell !== t.boxCur &&
      t.boxPage * st + a.cell < yn(e).length &&
      ((t.boxCur = a.cell), G(e, S.cursor, 1.1), qn(e), (t.boxShowAt = oe + 6));
    return;
  }
  if (t.homeScreen === "train") {
    const a = pi(n, t);
    if (!a) return;
    if (t.trainSub === "moves") {
      const r = (a.ae !== void 0 && mo(t.mon)[a.ae]) || null;
      r !== t.learnHover && ((t.learnHover = r), r && G(e, S.cursor, 1.3), yt(e));
    } else
      t.trainSub === "nature"
        ? a.nat !== t.natHover && ((t.natHover = a.nat), G(e, S.cursor, 1.3), yt(e))
        : t.trainSub === "ability"
          ? a.abil !== t.abilHover && ((t.abilHover = a.abil), G(e, S.cursor, 1.3), yt(e))
          : a.row !== t.row && ((t.row = a.row), G(e, S.cursor, 1.2), yt(e));
    return;
  }
  const s = Lc(t, n);
  s >= 0 && s !== t.homeSel && ((t.homeSel = s), lo(e), Yo(e), G(e, S.cursor, 1.2));
}
function _c(e, t) {
  const n = T[e],
    o = Math.max(1, Math.ceil(yn(e).length / st));
  ((n.boxPage = ((n.boxPage || 0) + t + o) % o),
    (n.boxCur = 0),
    G(e, S.open, 1.2),
    qn(e),
    (n.boxShowAt = oe + 6));
}
function Ec(e, t) {
  const n = T[e],
    o = Math.max(1, Math.ceil(mo(n.mon).length / Us));
  ((n.learnPage = ((n.learnPage || 0) + t + o) % o),
    (n.learnHover = null),
    G(e, S.open, 1.2),
    yt(e));
}
function S1(e, t, n, o) {
  const s = ue(e),
    a = n > 1;
  for (let r = 10; r <= 11; r++)
    for (let i = 0; i <= 5; i++)
      t[r + "," + i] =
        i <= 1
          ? i === 0
            ? "Purple Concrete"
            : "Magenta Concrete"
          : a
            ? i === 2 || i === 4
              ? "Brown Concrete"
              : "Orange Concrete"
            : "Gray Concrete";
  (Le(e, "arL", a ? "▲ まえ" : "", [s.x + 11, s.y + 5.2, o]),
    Le(e, "arR", a ? "▼ つぎ" : "", [s.x + 11, s.y + 3.2, o]),
    Le(e, "itB", "もちもの", [s.x + 11, s.y + 1.2, o]));
}
function v1(e, t, n, o, s, a) {
  const r = ue(e),
    i = n > 1;
  for (let c = o; c <= s; c++)
    for (let f = 0; f <= 5; f++)
      t[c + "," + f] = i
        ? f === 0 || f === 3
          ? "Brown Concrete"
          : "Orange Concrete"
        : "Gray Concrete";
  (Le(e, "arL", i ? "▲ まえ" : "", [r.x + (o + s + 1) / 2, r.y + 4.2, a]),
    Le(e, "arR", i ? "▼ つぎ" : "", [r.x + (o + s + 1) / 2, r.y + 1.2, a]));
}
function di(e, t) {
  const n = T[e],
    o = W(e),
    s = yn(e);
  if (t) {
    if (t.arrow) {
      _c(e, t.arrow);
      return;
    }
    if (t.item) {
      const a = wn(e);
      a && (G(e, S.click, 1.2), bi(e, "hold", a));
      return;
    }
    if (t.party !== void 0) {
      const a = o.party[t.party];
      if (!a) return;
      if (a === wn(e)) {
        zi(e);
        return;
      }
      const r = s.indexOf(a);
      ((n.boxPage = Math.floor(r / st)),
        (n.boxCur = r % st),
        G(e, S.cursor, 1.1),
        qn(e),
        (n.boxShowAt = oe + 4));
      return;
    }
    if (!(n.boxPage * st + t.cell >= s.length)) {
      if (t.cell === n.boxCur) {
        zi(e);
        return;
      }
      ((n.boxCur = t.cell), G(e, S.cursor, 1.1), qn(e), (n.boxShowAt = oe + 4));
    }
  }
}
function mi(e, t, n) {
  const o = T[e];
  if (!t) return;
  const s = W(e),
    a = s.owned[o.mon];
  if (o.trainSub === "moves") {
    if (t.arrow) {
      Ec(e, t.arrow);
      return;
    }
    if (t.slot !== void 0) {
      ((o.slot = t.slot), G(e, S.click, 1.2), yt(e));
      return;
    }
    const i = mo(o.mon)[t.ae];
    if (!i) return;
    if (a.moves.indexOf(i) >= 0) {
      (ke(e, "その わざは もう おぼえています", "#f87171"), G(e, S.cursor, 0.6));
      return;
    }
    const c = F[a.moves[o.slot]].name;
    ((a.moves[o.slot] = i),
      ke(e, `${c}を わすれて ${F[i].name}を おぼえた！`, "#facc15"),
      G(e, S.ok, 1.2),
      qo(e, [255, 230, 120, 1], l.ye, !0),
      co(e),
      yt(e));
    return;
  }
  if (o.trainSub === "nature") {
    (t.nat !== a.nature &&
      ((a.nature = t.nat), G(e, S.ok, 1.2), qo(e, [255, 230, 120, 1], l.ye, !0), co(e)),
      Xo(e, null));
    return;
  }
  if (o.trainSub === "ability") {
    (t.abil !== a.ability &&
      ((a.ability = t.abil),
      ke(e, `とくせいを ${_e[t.abil].name}に かえた！`, "#facc15"),
      G(e, S.ok, 1.3),
      qo(e, [255, 230, 120, 1], l.ye, !0),
      co(e)),
      Xo(e, null));
    return;
  }
  o.row = t.row;
  const r = n || t.ge ? -1 : 1;
  if (t.row < 6) Bc(e, t.row, r);
  else if (t.row === zn) (G(e, S.click, 1.2), ci(e));
  else if (t.row === Ln) {
    Xo(e, "nature");
    return;
  } else {
    Xo(e, "ability");
    return;
  }
  ((o.dirty = !0), co(e));
}
function M1(e, t) {
  if (t == null || e.homeScreen !== "box" || !e.figs) return null;
  for (const n in e.figs)
    if (e.figs[n].id === t) return n[0] === "p" ? { party: +n.slice(1) } : { cell: +n.slice(1) };
  return null;
}
function Fc(e, t, n) {
  const o = T[e];
  return o.homeScreen === "box"
    ? M1(o, n) || hi(t)
    : o.homeScreen === "train" && o.trainSub === "moves"
      ? pi(t, o)
      : null;
}
function x1(e, t) {
  const n = T[e];
  return !t || t.arrow || t.item
    ? !1
    : n.homeScreen === "box"
      ? t.party !== void 0
        ? !!W(e).party[t.party]
        : n.boxPage * st + t.cell < yn(e).length
      : t.slot !== void 0 || (t.ae !== void 0 && !!mo(n.mon)[t.ae]);
}
function P1(e, t, n, o) {
  const s = T[e],
    a = ue(e);
  let r = "",
    i = "White Concrete";
  if (s.homeScreen === "box") {
    const u = t.party !== void 0 ? W(e).party[t.party] : yn(e)[s.boxPage * st + t.cell];
    ((r = j[u].name), (i = Y[j[u].G[0]].item));
  } else {
    const u = W(e).owned[s.mon],
      h = t.slot !== void 0 ? u.moves[t.slot] : mo(s.mon)[t.ae];
    ((r = F[h].name), (i = Y[F[h].type].item));
  }
  const c = n ? [a.x + n.fx, a.y + n.fy, a.z + Ee + 0.3] : [a.x + 6, a.y + 4, a.z + Ee + 0.3],
    f = p(() => si("BloxdBlock", { blockName: i, size: 0.45 }, r, { doPhysics: !1 }, e));
  (f != null && p(() => api.setPosition(f, c[0], c[1], c[2])),
    (s.drag = { sp: t, at: oe, alt: o, ghost: f, Je: !1 }));
}
function Va(e) {
  e.drag &&
    e.drag.ghost !== null &&
    e.drag.ghost !== void 0 &&
    (mbDel(e.drag.ghost), (e.drag.ghost = null));
}
function C1(e) {
  const t = T[e];
  if (!t.drag) return;
  if (oe - t.drag.at > 100) {
    (Va(t), (t.drag = null));
    return;
  }
  const n = Ya(e),
    o = ue(e);
  n &&
    t.drag.ghost &&
    p(() => api.setPosition(t.drag.ghost, o.x + n.fx, o.y + n.fy, o.z + Ee + 0.3));
}
function A1(e, t) {
  return (
    !!e && !!t && e.party === t.party && e.cell === t.cell && e.slot === t.slot && e.ae === t.ae
  );
}
function H1(e, t, n) {
  const o = W(e),
    s = yn(e),
    a = T[e],
    r = t.party !== void 0 ? o.party[t.party] : s[a.boxPage * st + t.cell];
  if (!r) return;
  if (n.party !== void 0) {
    const c = o.party.indexOf(r),
      f = n.party;
    if (c >= 0) {
      if (f >= o.party.length) (o.party.splice(c, 1), o.party.push(r));
      else {
        const u = o.party[f];
        ((o.party[f] = r), (o.party[c] = u));
      }
      ke(e, "てもちの じゅんばんを かえました", "#a7f3d0");
    } else if (f < o.party.length) {
      const u = o.party[f];
      ((o.party[f] = r), ke(e, `${j[u].name}と ${j[r].name}を いれかえました`, "#a7f3d0"));
    } else o.party.push(r);
    (Vc(e, r), G(e, S.ok, 1.2));
  } else if (n.cell !== void 0 && t.party !== void 0)
    (o.party.splice(t.party, 1), G(e, S.click, 0.8));
  else return;
  const i = s.indexOf(r);
  ((a.boxPage = Math.floor(i / st)), (a.boxCur = i % st), ze(e), qn(e), (a.boxShowAt = oe + 4));
}
function $1(e, t, n) {
  const o = T[e],
    s = W(e).owned[o.mon];
  if (n.slot !== void 0) {
    if (t.slot !== void 0) {
      const a = s.moves[n.slot];
      ((s.moves[n.slot] = s.moves[t.slot]), (s.moves[t.slot] = a));
    } else {
      const a = mo(o.mon)[t.ae],
        r = s.moves.indexOf(a);
      if (!a) return;
      if (r >= 0) {
        const i = s.moves[n.slot];
        ((s.moves[n.slot] = a), (s.moves[r] = i));
      } else {
        const i = F[s.moves[n.slot]].name;
        ((s.moves[n.slot] = a),
          ke(e, `${i}を わすれて ${F[a].name}を おぼえた！`, "#facc15"),
          qo(e, [255, 230, 120, 1], l.ye, !0));
      }
    }
    ((o.slot = n.slot), G(e, S.ok, 1.2), co(e), yt(e));
  }
}
function O1(e, t, n, o, s, a) {
  const r = T[e];
  if (!r || !r.M || !r.drag) return;
  const i = r.drag;
  (Va(r), (r.drag = null));
  const c = Fc(e, Ya(e, n, o, s), a);
  if (!c || A1(i.sp, c)) {
    r.homeScreen === "box" ? di(e, i.sp) : mi(e, i.sp, i.alt);
    return;
  }
  r.homeScreen === "box" ? H1(e, i.sp, c) : $1(e, i.sp, c);
}
function T1(e, t, n, o, s, a) {
  const r = T[e];
  if (!r || !r.M) return !1;
  if (!r.homeReady) return !0;
  const i = Ya(e, n, o, s),
    c = Fc(e, i, a);
  if ((r.drag && (Va(r), (r.drag = null)), x1(e, c))) return (P1(e, c, i, t), !0);
  if (c && (c.arrow || c.item)) return (r.homeScreen === "box" ? di(e, c) : mi(e, c, t), !0);
  if (r.homeScreen === "train") return (r.boothTraining && mi(e, pi(i, r), t), !0);
  if (r.homeScreen === "box") return (di(e, hi(i)), !0);
  const f = Lc(r, i);
  if (f >= 0) return ((r.homeSel = f), lo(e), Ii(e, _n(r)[f].key), !0);
  if (i) return !0;
  const u = p(() => api.getSelectedInventorySlotI(e));
  return r.homeScreen === "box"
    ? (typeof u ==
        "number" &&
        u !== 7 &&
        wl(e, u),
      !0)
    : u === 8 && r.homeScreen !== "home"
      ? (ht(e, Dc[r.homeScreen] || "home"), !0)
      : (typeof u == "number" && u < _n(r).length && ((r.homeSel = u), Ii(e, _n(r)[u].key)), !0);
}
const B1 = [
    "タイプあいしょう",
    "ブロモン",
    "わざ",
    "とくせい",
    "てんき・じょうたい",
    "バトルの きほん",
  ],
  Nn = ["normal", "fire", "ice", "grass", "rock", "steel", "dark", "ghost"],
  D1 = [
    ["HP", "hp", [120, 220, 110]],
    ["こうげき", "atk", [245, 140, 70]],
    ["ぼうぎょ", "def", [245, 205, 70]],
    ["とくこう", "spa", [100, 160, 245]],
    ["とくぼう", "spd", [120, 205, 160]],
    ["すばやさ", "spe", [240, 120, 190]],
  ],
  I1 = [
    [
      "かいせい",
      "#fbbf24",
      "にほんばれ・とくせい ひでり で 5ターン。ほのおわざが 1.5ばい。こうごうせいなどの かいふくが ふえる。",
    ],
    [
      "ゆき",
      "#bae6fd",
      "ゆきげしき・とくせい ゆきふらし で 5ターン。こおりタイプの ぼうぎょが 1.5ばい。ふぶきが かならず あたる。",
    ],
    [
      "すなあらし",
      "#d6b26e",
      "すなあらし・とくせい すなおこし で 5ターン。いわタイプの とくぼうが 1.5ばい。いわ・はがね いがいは まいターン 1/16の ダメージ。",
    ],
    [
      "まんげつ",
      "#c4b5fd",
      "とくせい つきのしゅごしゃ で 3ターン。あくわざが 1.5ばい。つきのひかりの かいふくが ふえる。",
    ],
  ],
  R1 = [
    [
      "やけど",
      "#f97316",
      "まいターン さいだいHPの 1/16の ダメージ。ぶつりわざの ダメージが はんぶんに なる。ほのおタイプは ならない。",
    ],
    ["まひ", "#facc15", "すばやさが はんぶんに なり、25%で しびれて うごけない。"],
    ["どく", "#c084fc", "まいターン さいだいHPの 1/8の ダメージ。はがねタイプは ならない。"],
    ["ねむり", "#94a3b8", "1〜3ターン わざが だせない。めが さめると うごける。"],
    [
      "こおり",
      "#7dd3fc",
      "わざが だせない。まいターン 20%で とける。ほのおわざを うけても とける。こおりタイプは ならない。",
    ],
    [
      "ひるみ",
      "#e2e8f0",
      "そのターンだけ わざが だせない。あいてより さきに うごく わざで おこる。",
    ],
  ],
  z1 = k("134p0n4n2g5b513h4o"),
  jc = [
    [
      "6たい 見せあい",
      "#facc15",
      "おたがいの 6たいを 見てから、たたかう 3たいを えらぶ。さいしょに えらんだ 1たいが せんとうに でる。",
    ],
    [
      "ターンの ながれ",
      "#facc15",
      "まいターン わざか こうたいを えらぶ。こうたいが さきで、つぎに すばやさの たかい じゅんに わざを だす。",
    ],
    [
      "タイプあいしょう",
      "#facc15",
      "ばつぐんは 2ばい、いまひとつは 0.5ばい、きかないと 0。2つの タイプは かけざん（4ばいも ある）。",
    ],
    [
      "タイプ いっち",
      "#facc15",
      "じぶんと おなじ タイプの わざは いりょく 1.5ばい（てきおうりょくなら 2ばい）。",
    ],
    [
      "ぶつり・とくしゅ・へんか",
      "#facc15",
      "ぶつりは こうげき と ぼうぎょ、とくしゅは とくこう と とくぼうで ダメージが きまる。へんかわざは ダメージなし。",
    ],
    ["せんせいわざ", "#facc15", "でんこうせっか などは すばやさに かんけいなく さきに うごける。"],
    [
      "きゅうしょ",
      "#7dd3fc",
      "ときどき きゅうしょに あたり、ダメージが 1.5ばい。あいての かべは むしする。",
    ],
    [
      "のうりょくの ランク",
      "#7dd3fc",
      "つるぎのまい などで のうりょくが -6〜+6だんかい かわる。こうたいすると もとに もどる。",
    ],
    ["しゅぞくち", "#7dd3fc", "ブロモンごとに きまった つよさ。ずかんの「ブロモン」で 見られる。"],
    [
      "のうりょくポイント",
      "#7dd3fc",
      "トレーニングで ごうけい 66、1つ 32まで ふりわけて のうりょくを のばせる。",
    ],
    [
      "せいかく",
      "#7dd3fc",
      "1つの のうりょくが 1.1ばい、べつの 1つが 0.9ばいに なる。トレーニングで かえられる。",
    ],
    [
      "ひんしと こうたい",
      "#7dd3fc",
      "ひんしに なったら つぎの ブロモンを えらぶ。3たい ぜんぶ たおれたら まけ。",
    ],
  ];
function L1(e) {
  if (e === 4) {
    const t = z1
      .filter((n) => F[n])
      .map((n) => [F[n].name, (Y[F[n].type] || Y.normal).color, F[n].a]);
    return [
      { h: "てんき", e: I1 },
      { h: "じょうたいいじょう", e: R1 },
      { h: "ばの こうか", e: t.slice(0, 6) },
      { h: "ばの こうか", e: t.slice(6) },
    ].filter((n) => n.e.length);
  }
  return [
    { h: "バトルの きほん", e: jc.slice(0, 6) },
    { h: "バトルの きほん", e: jc.slice(6) },
  ];
}
function Nc(e) {
  return I0(e).map((t) => Math.round(t * 0.52));
}
function gi() {
  return Object.keys(j);
}
function _1() {
  const e = {};
  for (const t in j) for (const n of j[t].ae || j[t].moves || []) e[n] = 1;
  return e;
}
function Gc(e) {
  const t = _1();
  return Object.keys(F)
    .filter((n) => F[n].type === e && t[n] && F[n].a)
    .sort((n, o) => (F[o].$ || 0) - (F[n].$ || 0));
}
function Uc() {
  const e = [];
  for (const t in j) for (const n of j[t].se || []) _e[n] && e.indexOf(n) < 0 && e.push(n);
  return e;
}
function yi(e) {
  const t = ue(e);
  return Br([t.x + 3.5, t.y + 3 + Oo, t.z + 7.5], [t.x + 3.5, t.y + 3 + Oo, t.z + Mt], 2.4);
}
function E1(e) {
  const t = T[e],
    n = ue(e);
  if (!t || !n) return;
  ((t.homeScreen = "dex"),
    (t.homeSel = 0),
    po(e),
    ho(e),
    Un(e),
    En(e),
    t.homeMob !== null &&
      t.homeMob !== void 0 &&
      (p(() => api.despawnMob(t.homeMob)), delete Ue[t.homeMob], (t.homeMob = null)));
  const o = {};
  for (let s = -1; s <= 12; s++) for (let a = 0; a <= 9; a++) o[s + "," + a] = "Black Concrete";
  (gn(e, o),
    (t.dex = t.dex || { tab: 0, page: {}, sel: {}, mtype: "normal" }),
    (t.dex.hov = -1),
    (t.dex.P = yi(e)),
    p(() =>
      z(e, "gameCamera", {
        mode: "fixed",
        position: t.dex.P.C,
        lookAt: t.dex.P.L,
        blendInMs: 300,
        playerFacing: "cursor",
      }),
    ),
    p(() => z(e, "customButtons", qa)),
    p(() => z(e, "RightInfoText", "")),
    p(() => z(e, "middleTextLower", "")),
    G(e, S.open, 1.1),
    wi(e));
}
function F1(e) {
  const t = T[e];
  t && (Bo(e), t.homeScreen === "dex" && (t.homeScreen = "home"));
}
function Ja(e, t, n) {
  const o = e.page[t] || 0;
  return Math.max(0, Math.min(n - 1, o));
}
function wi(e) {
  const t = T[e],
    n = t && t.dex;
  if (!n || t.homeScreen !== "dex") return;
  const o = xs(n.P);
  (j1(o, e, n), [N1, G1, U1, q1, qc, qc][n.tab](o, e, n), Cs(e, o));
}
function j1(e, t, n) {
  (N(e, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1),
    B1.forEach((s, a) => {
      const r = -4.6 + 2.78 * a + 1.39,
        i = n.tab === a,
        c = n.hov === 100 + a;
      (c && !i && N(e, "tg", r, 9.55, 2.78, 0.74, O.glow, 0),
        i && N(e, "tbo", r, 9.55, 2.78, 0.74, [250, 204, 21], 0),
        N(e, "tb" + a, r, 9.55, 2.66, 0.62, i ? O.navy2 : c ? O.cardHi : O.card, 1, 100 + a),
        B(e, "tt" + a, r, 9.53, [{ str: s, b: 1, c: i ? "#facc15" : de }], ae(R(t, s), 0.26, 8)),
        ye(e, 100 + a, r - 1.33, r + 1.33, 9.24, 9.86));
    }));
  const o = n.hov === 300;
  (N(e, "cl", -3.75, 0.5, 1.8, 0.56, o ? O.redHi : O.te, 1, 300),
    B(e, "clt", -3.75, 0.49, [{ str: "とじる", b: 1 }], 0.26),
    ye(e, 300, -4.65, -2.85, 0.22, 0.78));
}
function Vo(e, t, n, o, s, a, r) {
  if (r <= 1) return;
  const i = n.hov === 200,
    c = n.hov === 201;
  (N(e, "pp", o - 1.55, s, 1.2, 0.56, a > 0 ? (i ? O.btnHi : O.btn) : O.moveOff, 1, 200),
    B(e, "ppt", o - 1.55, s - 0.01, [{ str: "◀ まえ", b: 1, c: so }], 0.22),
    B(e, "pg", o, s - 0.01, [{ str: `${a + 1} / ${r}`, b: 1 }], 0.26),
    N(e, "pn", o + 1.55, s, 1.2, 0.56, a < r - 1 ? (c ? O.btnHi : O.btn) : O.moveOff, 1, 201),
    B(e, "pnt", o + 1.55, s - 0.01, [{ str: "つぎ ▶", b: 1, c: so }], 0.22),
    ye(e, 200, o - 2.15, o - 0.95, s - 0.28, s + 0.28),
    ye(e, 201, o + 0.95, o + 2.15, s - 0.28, s + 0.28));
}
function Jo(e, t, n, o, s, a) {
  N(e, t + "B", n, o, s, a, O.navy, 1);
}
function N1(e, t, n) {
  (Jo(e, "tp", 2.85, 4.95, 14.35, 8.3),
    B(e, "c1", -3.55, 8.85, [{ str: "こうげき ↓", b: 1, c: "#fca5a5" }], 0.2),
    B(e, "c2", -3.55, 8.5, [{ str: "うける →", b: 1, c: "#93c5fd" }], 0.2));
  const i = n.hov >= 1e3 && n.hov < 1100 ? n.hov - 1e3 : -1,
    c = n.hov >= 1100 && n.hov < 1200 ? n.hov - 1100 : -1;
  (Nn.forEach((m, y) => {
    const d = -2.3 + 1.42 * y + 0.71;
    (c === y && N(e, "hcol", d, 4.95, 1.42, 8.1, O.navy2, 1),
      B(
        e,
        "dht" + y,
        d,
        8.66,
        [{ str: Y[m].name, b: 1, c: Y[m].color }],
        ae(R(t, Y[m].name), 0.24, 5),
      ),
      ye(e, 1100 + y, d - 1.42 / 2, d + 1.42 / 2, 8.4, 8.95));
  }),
    Nn.forEach((m, y) => {
      const d = 7.85 - 0.82 * y;
      (i === y && N(e, "hrow", 2.85, d, 14.2, 0.82, O.navy2, 1),
        B(
          e,
          "aht" + y,
          -3.55,
          d - 0.02,
          [{ str: Y[m].name, b: 1, c: Y[m].color }],
          ae(R(t, Y[m].name), 0.27, 6),
        ),
        ye(e, 1e3 + y, -4.5, -2.3 + 1.42 * 8, d - 0.82 / 2, d + 0.82 / 2),
        Nn.forEach((w, x) => {
          const C = He(m, [w]);
          if (C === 1) return;
          const v = -2.3 + 1.42 * x + 1.42 / 2;
          B(
            e,
            "xt" + y + x,
            v,
            d - 0.03,
            [
              {
                str: C > 1 ? "◎" : C === 0 ? "×" : "△",
                b: 1,
                c: C > 1 ? "#fbbf24" : C === 0 ? "#9ca3af" : "#60a5fa",
              },
            ],
            0.42,
          );
        }));
    }),
    Jo(e, "te", 11.15, 4.95, 2.1, 8.3));
  const f = i >= 0 ? Nn[i] : c >= 0 ? Nn[c] : null,
    u = [];
  if (f) {
    const m = (y) =>
      Nn.filter(y)
        .map((d) => R(t, Y[d].name))
        .join(" ") || R(t, "なし");
    (u.push([R(t, Y[f].name), "#facc15", 0.3]),
      u.push([R(t, "こうげき するとき"), "#fca5a5", 0.19]),
      u.push([R(t, "◎ ") + m((y) => He(f, [y]) > 1), de, 0.18]),
      u.push([R(t, "△ ") + m((y) => He(f, [y]) > 0 && He(f, [y]) < 1), de, 0.18]),
      u.push([R(t, "× ") + m((y) => He(f, [y]) === 0), de, 0.18]),
      u.push([R(t, "うける とき"), "#93c5fd", 0.19]),
      u.push([R(t, "よわい") + " " + m((y) => He(y, [f]) > 1), de, 0.18]),
      u.push([R(t, "つよい") + " " + m((y) => He(y, [f]) > 0 && He(y, [f]) < 1), de, 0.18]),
      u.push([R(t, "むこう") + " " + m((y) => He(y, [f]) === 0), de, 0.18]));
  } else
    (u.push(
      [R(t, "タイプに"), "#facc15", 0.22],
      [R(t, "マウスを"), "#facc15", 0.22],
      [R(t, "あわせてね"), "#facc15", 0.22],
    ),
      u.push(
        [R(t, "◎ 2ばい"), "#fcd34d", 0.2],
        [R(t, "△ 0.5ばい"), "#93c5fd", 0.2],
        [R(t, "× 0ばい"), "#cbd5e1", 0.2],
        [R(t, "なにもなし 1ばい"), de, 0.17],
      ));
  let h = 8.6;
  u.forEach((m, y) => {
    (hn(m[0], 10, 2).forEach((w, x) => {
      (B(e, "te" + y + "_" + x, 11.15, h, [{ str: w, b: 1, c: m[1] }], m[2]), (h -= m[2] * 1.9));
    }),
      (h -= 0.06));
  });
}
function G1(e, t, n) {
  const o = gi(),
    s = 8,
    a = Math.ceil(o.length / s),
    r = Ja(n, "mon", a);
  Jo(e, "ml", -2.2, 5, 4.9, 8.3);
  for (let h = 0; h < s; h++) {
    const m = o[r * s + h];
    if (!m) continue;
    const y = j[m],
      d = 8.45 - h * 0.86,
      w = n.hov === h,
      x = n.sel.mon === m;
    (w && N(e, "mg", -2.2, d, 4.75, 0.8, O.glow, 1),
      N(e, "mc" + h, -2.2, d, 4.6, 0.68, x ? O.navy2 : w ? O.cardHi : O.card, 2, h),
      B(
        e,
        "mn" + h,
        -2.2,
        d - 0.02,
        Pa(y.G).concat([{ str: y.name, b: 1, c: x ? "#facc15" : de }]),
        ae(R(t, y.name) + "■■ ", 0.28, 11),
      ),
      ye(e, h, -4.5, 0.1, d - 0.4, d + 0.4));
  }
  Vo(e, t, n, -2.2, 1.3, r, a);
  const i = n.hov >= 0 && n.hov < s && o[r * s + n.hov] ? o[r * s + n.hov] : n.sel.mon || o[0],
    c = j[i];
  (Jo(e, "md", 6.55, 4.95, 11.4, 8.3),
    Ps(e, "fig", i, 2.45, 2.7, 2.4),
    B(e, "mdr", 2.45, 1.45, [{ str: c.W, b: 1, c: "#fcd34d" }], 0.22),
    B(e, "mdn", 8.3, 8.45, [{ str: c.name, b: 1, c: "#facc15" }], ae(R(t, c.name), 0.42, 11)),
    B(
      e,
      "mdy",
      8.3,
      7.8,
      c.G.reduce(
        (h, m, y) =>
          h.concat(y ? [{ str: "  /  ", c: be }] : [], [
            { str: "■ ", c: Y[m].color },
            { str: Y[m].name, b: 1, c: Y[m].color },
          ]),
        [],
      ),
      0.27,
    ));
  let f = 0;
  (D1.forEach((h, m) => {
    const y = c.base[h[1]],
      d = 7.2 - m * 0.37,
      w = Math.max(0.06, Math.min(1, y / 160) * 4.6);
    ((f += y),
      B(e, "sl" + m, 5.1, d - 0.02, [{ str: h[0], b: 1, c: be }], 0.24),
      B(e, "sv" + m, 6.35, d - 0.02, [{ str: String(y), b: 1 }], 0.26),
      N(e, "sb" + m, 6.85 + w / 2, d, w, 0.2, h[2], 2));
  }),
    B(
      e,
      "st",
      9.4,
      4.92,
      [
        { str: "ごうけい", b: 1, c: "#fcd34d" },
        { str: "  " + f, b: 1, c: "#fcd34d" },
      ],
      0.23,
    ),
    (c.se || []).slice(0, 3).forEach((h, m) => {
      const y = _e[h];
      if (!y) return;
      const d = 4.45 - m * 1.05,
        w = hn(R(t, y.a), 31, 3);
      (B(
        e,
        "an" + m,
        8.3,
        d,
        [{ str: R(t, "とくせい") + " " + R(t, y.name), b: 1, c: y.color || "#facc15" }],
        0.27,
      ),
        w.forEach((x, C) =>
          B(e, "ad" + m + C, 8.3, d - 0.33 - C * 0.27, [{ str: x, b: 1 }], 0.2),
        ));
    }));
  const u = (c.moves || [])
    .map((h) => (F[h] ? R(t, F[h].name) : ""))
    .filter((h) => h)
    .join(" / ");
  B(
    e,
    "mv",
    8.3,
    1.4,
    [{ str: R(t, "わざの れい：") + u, c: "#c7d2fe", b: 1 }],
    ae(R(t, "わざの れい：") + u, 0.2, 34),
  );
}
function U1(e, t, n) {
  Nn.forEach((c, f) => {
    const u = -4.6 + 2.1 * f + 1.05,
      h = n.mtype === c,
      m = n.hov === 400 + f;
    (N(
      e,
      "fy" + f,
      u,
      8.62,
      1.96,
      0.5,
      h ? Nc(c) : m ? I0(c).map((y) => Math.round(y * 0.66)) : Nc(c),
      1,
      400 + f,
    ),
      h && N(e, "fyo", u, 8.62, 2.1, 0.64, [250, 204, 21], 0),
      B(
        e,
        "fyt" + f,
        u,
        8.6,
        [{ str: Y[c].name, b: 1, c: h ? "#facc15" : de }],
        ae(R(t, Y[c].name), 0.24, 6),
      ),
      ye(e, 400 + f, u - 1, u + 1, 8.35, 8.9));
  });
  const o = Gc(n.mtype),
    s = 12,
    a = Math.max(1, Math.ceil(o.length / s)),
    r = Ja(n, "mv" + n.mtype, a);
  for (let c = 0; c < s; c++) {
    const f = o[r * s + c];
    if (!f) continue;
    const u = F[f],
      h = c < 6 ? 0 : 1,
      m = 7.75 - (c % 6) * 0.8,
      y = h ? 8.25 : -0.65,
      d = n.hov === c,
      w = n.sel.move === f;
    (d && N(e, "mvg", y, m, 7.95, 0.74, O.glow, 1),
      N(e, "mvc" + c, y, m, 7.8, 0.62, w ? O.navy2 : d ? O.cardHi : O.move, 2, c));
    const x = u.g === "physical" ? "ぶつり" : u.g === "special" ? "とくしゅ" : "へんか";
    (B(
      e,
      "mvn" + c,
      y,
      m - 0.02,
      [
        { str: u.name, b: 1, c: w ? "#facc15" : de },
        { str: `    ${R(t, x)} ${u.$ || "-"}`, b: 1, c: be, s: 0.82 },
      ],
      ae(R(t, u.name) + R(t, x) + "      000", 0.27, 15),
    ),
      ye(e, c, y - 3.9, y + 3.9, m - 0.37, m + 0.37));
  }
  (o.length ||
    B(e, "none", 3.8, 6, [{ str: "この タイプの わざは まだ ないよ", b: 1, c: be }], 0.26),
    Vo(e, t, n, 3.8, 3.05, r, a));
  const i =
    n.hov >= 0 && n.hov < s && o[r * s + n.hov]
      ? o[r * s + n.hov]
      : n.sel.move && F[n.sel.move] && F[n.sel.move].type === n.mtype
        ? n.sel.move
        : o[0];
  if ((Jo(e, "mdp", 4.3, 1.7, 13.6, 1.75), i)) {
    const c = F[i],
      f = c.g === "physical" ? "ぶつり" : c.g === "special" ? "とくしゅ" : "へんか";
    (B(
      e,
      "mdn",
      4.3,
      2.32,
      [
        { str: c.name, b: 1, c: "#facc15" },
        {
          str: `   ${R(t, Y[c.type].name)}・${R(t, f)}   ${R(t, "いりょく")} ${c.$ || "-"}   ${R(t, "めいちゅう")} ${c.acc === null ? "-" : c.acc}   PP ${c.pp}`,
          b: 1,
          c: "#c7d2fe",
          s: 0.75,
        },
      ],
      0.28,
    ),
      hn(R(t, c.a), 36, 3).forEach((u, h) =>
        B(e, "mdd" + h, 4.3, 1.9 - h * 0.36, [{ str: u, b: 1 }], 0.24),
      ));
  }
}
const Jh = [255, 255, 255];
function q1(e, t, n) {
  const o = Uc(),
    s = 14,
    a = Math.max(1, Math.ceil(o.length / s)),
    r = Ja(n, "ab", a);
  for (let c = 0; c < s; c++) {
    const f = o[r * s + c];
    if (!f) continue;
    const u = _e[f],
      h = c < 7 ? 0 : 1,
      m = 8.55 - (c % 7) * 0.78,
      y = h ? 8.25 : -0.65,
      d = n.hov === c,
      w = n.sel.abil === f;
    (d && N(e, "abg", y, m, 7.95, 0.72, O.glow, 1),
      N(e, "abc" + c, y, m, 7.8, 0.6, w ? O.navy2 : d ? O.cardHi : O.card, 2, c),
      B(
        e,
        "abn" + c,
        y,
        m - 0.02,
        [{ str: u.name, b: 1, c: w ? "#facc15" : de }],
        ae(R(t, u.name), 0.28, 13),
      ),
      ye(e, c, y - 3.9, y + 3.9, m - 0.36, m + 0.36));
  }
  Vo(e, t, n, 3.8, 3.05, r, a);
  const i = n.hov >= 0 && n.hov < s && o[r * s + n.hov] ? o[r * s + n.hov] : n.sel.abil || o[0];
  if ((Jo(e, "adp", 4.3, 1.7, 13.6, 1.75), i)) {
    const c = _e[i],
      f = gi()
        .filter((h) => (j[h].se || []).indexOf(i) >= 0)
        .map((h) => R(t, j[h].name));
    (B(e, "adn", 4.3, 2.32, [{ str: c.name, b: 1, c: c.color || "#facc15" }], 0.28),
      hn(R(t, c.a), 36, 3)
        .concat(hn(R(t, "もっている ブロモン：") + f.join("・"), 44, 1))
        .forEach((h, m, all) =>
          B(e, "add" + m, 4.3, 1.95 - m * 0.34, [{ str: h, c: m === all.length - 1 ? "#c7d2fe" : de, b: 1 }], 0.23),
        ));
  }
}
function W1(e, t) {
  return e.length > t ? e.slice(0, t - 1) + "…" : e;
}
function qc(e, t, n) {
  const o = L1(n.tab),
    s = "inf" + n.tab,
    a = Ja(n, s, o.length),
    r = o[a];
  (B(e, "ih", 3.8, 8.75, [{ str: r.h, b: 1, c: "#facc15" }], 0.32),
    r.e.forEach((i, c) => {
      const f = 7.85 - c * 1.18,
        u = D0(i[1]).map((h) => Math.round(h * 0.5));
      (N(e, "ic" + c, -2.75, f, 3.2, 0.9, u, 2),
        B(e, "it" + c, -2.75, f - 0.02, [{ str: i[0], b: 1, c: de }], ae(R(t, i[0]), 0.28, 10)),
        hn(R(t, i[2]), 36, 3).forEach((h, m) =>
          B(e, "ix" + c + m, 5.35, f + 0.34 - m * 0.34, [{ str: h, b: 1 }], 0.24),
        ));
    }),
    Vo(e, t, n, 3.8, 0.5, a, o.length));
}
function K1(e) {
  const t = T[e],
    n = t && t.dex;
  if (!n || !t.ui) return;
  Ma(e);
  let o = xa(e);
  (o === null && (o = Tn(e, On(e))),
    o === null && (o = -1),
    o !== n.hov && ((n.hov = o), o >= 0 && G(e, S.cursor, 1.3), wi(e)));
}
function Y1(e, t) {
  const n = T[e],
    o = n && n.dex;
  if (!n || !n.M || n.homeScreen !== "dex" || !o) return !1;
  let s = As(e, t);
  if ((s === null && (s = Tn(e, On(e))), s === null)) return !0;
  o.hov = s;
  const a = o.tab === 1 ? "mon" : o.tab === 2 ? "mv" + o.mtype : o.tab === 3 ? "ab" : "inf" + o.tab;
  if (s >= 100 && s < 106) ((o.tab = s - 100), G(e, S.click, 1.1));
  else {
    if (s === 300) return (F1(e), ht(e, "home"), Gs(e), !0);
    if (s === 200 || s === 201)
      ((o.page[a] = Math.max(0, (o.page[a] || 0) + (s === 201 ? 1 : -1))), G(e, S.cursor, 1.1));
    else if (s >= 400 && s < 408) ((o.mtype = Nn[s - 400]), G(e, S.click, 1.2));
    else if (s >= 0 && s < 20) {
      const r = o.page[a] || 0;
      (o.tab === 1 && (o.sel.mon = gi()[r * 8 + s] || o.sel.mon),
        o.tab === 2 && (o.sel.move = Gc(o.mtype)[r * 12 + s] || o.sel.move),
        o.tab === 3 && (o.sel.abil = Uc()[r * 14 + s] || o.sel.abil),
        G(e, S.ok, 1.3));
    }
  }
  return (wi(e), !0);
}
const Wc = ["すべて"].concat(y0),
  V1 = ["#4ade80", "#f87171", null, "#c4b5fd"];
function J1(e) {
  const t = ne[e];
  return t.boostType ? Y[t.boostType].color : V1[t.g];
}
function Q1(e) {
  return Object.keys(ne).filter((t) => e < 0 || ne[t].g === e);
}
function fo(e, t) {
  return (e.items && e.items[t]) || 0;
}
function Qa(e, t) {
  return Object.keys(e.owned).filter((n) => e.owned[n].item === t);
}
function ki(e, t) {
  return fo(e, t) - Qa(e, t).length;
}
function Kc() {
  const e = Object.keys(ne)
      .sort(() => Math.random() - 0.5)
      .slice(0, 6),
    t = {};
  for (const n of e) t[n] = 1;
  return t;
}
function Za(e, t) {
  const n = {};
  return jt(e).map((o) => {
    const s = i0(o, t, e.owned[o]);
    // おなじ 持ち物は もっている かずまで 何体にでも もたせられる(まえは 2体目から だまって はずれていた)
    return (s.item && (!ne[s.item] || (n[s.item] || 0) >= fo(e, s.item)) && (s.item = null), s.item && (n[s.item] = (n[s.item] || 0) + 1), s);
  });
}
function bi(e, t, n) {
  const o = T[e],
    s = ue(e);
  if (!o || !s) return;
  ((o.homeScreen = t),
    (o.homeSel = 0),
    po(e),
    ho(e),
    Un(e),
    En(e),
    o.homeMob !== null &&
      o.homeMob !== void 0 &&
      (p(() => api.despawnMob(o.homeMob)), delete Ue[o.homeMob], (o.homeMob = null)));
  const a = {};
  for (let c = -1; c <= 12; c++) for (let f = 0; f <= 9; f++) a[c + "," + f] = "Black Concrete";
  gn(e, a);
  const r = W(e),
    i = t === "hold" && n ? r.owned[n].item : null;
  ((o.its = {
    mode: t,
    mon: n || null,
    tab: 0,
    page: 0,
    sel: i && ne[i] ? i : null,
    hov: -1,
    P: yi(e),
  }),
    p(() =>
      z(e, "gameCamera", {
        mode: "fixed",
        position: o.its.P.C,
        lookAt: o.its.P.L,
        blendInMs: 300,
        playerFacing: "cursor",
      }),
    ),
    p(() => z(e, "customButtons", qa)),
    p(() => z(e, "RightInfoText", "")),
    p(() => z(e, "middleTextLower", "")),
    G(e, S.open, 1.1),
    Si(e));
}
function Yc(e, t) {
  const n = W(e),
    o = Q1(t.tab - 1);
  return t.mode === "hold" ? o.filter((s) => fo(n, s) > 0) : o;
}
const Gn = 12;
function Si(e) {
  const t = T[e],
    n = t && t.its;
  if (!n || t.homeScreen !== n.mode) return;
  if (n.mode === "title") return titleScreen(e, t, n);
  if (n.mode === "lang") return langScreen(e, t, n);
  if (n.mode === "mission") return missionScreen(e, t, n);
  if (n.mode === "tower") return towerScreen(e, t, n);
  if (n.mode === "draft") return draftScreen(e, t, n);
  const o = W(e),
    s = xs(n.P);
  (N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1),
    Wc.forEach((m, y) => {
      const d = -4.6 + 2.2 * y + 1.1,
        w = n.tab === y,
        x = n.hov === 100 + y;
      (x && !w && N(s, "tg", d, 9.55, 2.2, 0.74, O.glow, 0),
        w && N(s, "tbo", d, 9.55, 2.2, 0.74, [250, 204, 21], 0),
        N(s, "tb" + y, d, 9.55, 2.08, 0.62, w ? O.navy2 : x ? O.cardHi : O.card, 1, 100 + y),
        B(s, "tt" + y, d, 9.53, [{ str: m, b: 1, c: w ? "#facc15" : de }], ae(R(e, m), 0.25, 6.3)),
        ye(s, 100 + y, d - 1.04, d + 1.04, 9.24, 9.86));
    }),
    B(
      s,
      "coin",
      10.9,
      9.53,
      [
        { str: n.mode === "shop" ? "コイン " : "もちもの", b: 1, c: "#facc15" },
        { str: n.mode === "shop" ? Ua(o.coins) : "", b: 1 },
      ],
      0.3,
    ));
  const a = Yc(e, n),
    r = Math.max(1, Math.ceil(a.length / Gn));
  n.page = Math.max(0, Math.min(r - 1, n.page));
  const i = n.mode === "hold" && n.mon ? n.mon : null,
    c = i ? o.owned[i].item : null,
    f = o.party;
  for (let m = 0; m < Gn; m++) {
    const y = a[n.page * Gn + m];
    if (!y) continue;
    const d = ne[y],
      w = m < 6 ? 0 : 1,
      x = 8.55 - (m % 6) * 0.8,
      C = w ? 8.25 : -0.65,
      v = n.hov === m,
      P = n.sel === y;
    v && N(s, "ig", C, x, 7.95, 0.74, O.glow, 1);
    const _ = y === c;
    N(s, "ic" + m, C, x, 7.8, 0.62, P ? O.navy2 : _ ? O.btnOk : v ? O.cardHi : O.move, 2, m);
    const hd = Qa(o, y).map((q) => j[q].name),
      K =
        n.mode === "shop"
          ? `    ${d.price}コイン  もち${fo(o, y)}`
          : `    のこり ${Math.max(0, ki(o, y))}/${fo(o, y)}`,
      HD = n.mode !== "shop" && hd.length ? `  ▶${hd[0]}${hd.length > 1 ? " 他" + (hd.length - 1) : ""}` : "";
    (uiIcon(s, "ii" + m, C - 3.1, x, d.icon, 0.5 * (d.isz || 1), d.isz >= 0.6 ? 0.04 : 0.075),
      B(
        s,
        "in" + m,
        C + 0.45,
        x - 0.02,
        [
          { str: d.name, b: 1, c: P ? "#facc15" : de },
          { str: K, b: 1, c: be, s: 0.82 },
          { str: HD, b: 1, c: "#a7f3d0", s: 0.82 },
        ],
        ae(R(e, d.name) + R(e, K) + R(e, HD), 0.27, 12.5),
      ),
      ye(s, m, C - 3.9, C + 3.9, x - 0.37, x + 0.37));
  }
  (a.length ||
    B(
      s,
      "none",
      3.8,
      6.5,
      [
        {
          str:
            n.mode === "hold"
              ? "この しゅるいの もちものを もっていないよ（ショップで かえる）"
              : "ない",
          b: 1,
          c: be,
        },
      ],
      0.26,
    ),
    Vo(s, e, n, 3.8, 3.7, n.page, r));
  const u = n.hov >= 0 && n.hov < Gn && a[n.page * Gn + n.hov] ? a[n.page * Gn + n.hov] : n.sel;
  if (n.mode === "hold") holdPanel(e, s, n, o, u);
  else if ((N(s, "dp", 4.3, 2.2, 13.6, 1.8, O.navy, 1), u && ne[u])) {
    const m = ne[u],
      y = Qa(o, u).map((d) => j[d].name);
    (B(
      s,
      "dn",
      4.3,
      2.8,
      [
        { str: m.name, b: 1, c: "#facc15" },
        {
          str: `   ${R(e, y0[m.g])}   ${m.price}コイン   もっている かず ${fo(o, u)}`,
          b: 1,
          c: "#c7d2fe",
          s: 0.85,
        },
      ],
      0.28,
    ),
      hn(R(e, m.a), 36, 2).forEach((d, w) =>
        B(s, "dd" + w, 4.3, 2.38 - w * 0.38, [{ str: d, b: 1 }], 0.24),
      ),
      B(
        s,
        "dh",
        4.3,
        1.56,
        [
          {
            str: y.length
              ? R(e, "もたせている：") + y.map((d) => R(e, d)).join(", ")
              : R(e, "まだ だれも もっていない"),
            c: be,
            b: 1,
          },
        ],
        ae(y.join("、") + "もたせている：", 0.22, 30),
      ));
  } else
    B(
      s,
      "dd0",
      4.3,
      2.25,
      [
        {
          str: n.mode === "hold" ? "もたせる もちものを えらんでね" : "かう もちものを えらんでね",
          b: 1,
          c: be,
        },
      ],
      0.26,
    );
  const h = n.hov === 300;
  if (
    (N(s, "cl", -3.75, 0.75, 1.8, 0.56, h ? O.redHi : O.te, 1, 300),
    B(s, "clt", -3.75, 0.74, [{ str: "もどる", b: 1 }], 0.26),
    ye(s, 300, -4.65, -2.85, 0.47, 1.03),
    n.mode === "shop")
  ) {
    const m = u && n.sel && ne[n.sel] && o.coins >= ne[n.sel].price,
      y = n.hov === 310;
    (N(s, "buy", 9.9, 0.75, 3.4, 0.6, m ? (y ? O.btnHi : O.btnOk) : O.moveOff, 1, 310),
      B(
        s,
        "buyt",
        9.9,
        0.74,
        [{ str: n.sel ? `かう（${ne[n.sel].price}コイン）` : "かう", b: 1 }],
        ae(R(e, n.sel ? `かう（${ne[n.sel].price}コイン）` : "かう"), 0.26, 11.5),
      ),
      ye(s, 310, 8.2, 11.6, 0.45, 1.05));
  } else {
    B(
      s,
      "who",
      2.2,
      0.74,
      [
        { str: j[i].name, b: 1, c: "#facc15" },
        { str: "   いま：" + (c && ne[c] ? ne[c].name : "なし"), b: 1 },
      ],
      0.27,
    );
    const d = n.hov === 311;
    (N(s, "rm", 9.9, 0.75, 2.8, 0.6, c ? (d ? O.redHi : O.te) : O.moveOff, 1, 311),
      B(s, "rmt", 9.9, 0.74, [{ str: "はずす", b: 1 }], 0.26),
      ye(s, 311, 8.4, 11.4, 0.45, 1.05));
  }
  Cs(e, s);
}
// もちもの装備画面で ブロモンを 切り替える 帯に 出す ブロモン一覧(てもち + いま えらんでいる子)
function holdMons(e, t) {
  const n = e.party.slice(0, 6);
  return (t && n.indexOf(t) < 0 && n.unshift(t), n.slice(0, 6));
}
// 装備画面の下半分: ブロモン帯(だれが なにを もっているか) + えらんでいる もちものの せつめい
function holdPanel(e, s, n, o, u) {
  N(s, "dp", 4.3, 1.65, 13.6, 1.25, O.navy, 1);
  holdMons(o, n.mon).forEach((mk, k) => {
    const cx = -3.65 + 2.9 * k,
      cur = mk === n.mon,
      hv = n.hov === 220 + k,
      it = o.owned[mk] && o.owned[mk].item;
    (hv && !cur && N(s, "mg" + k, cx, 2.75, 2.86, 0.98, O.glow, 0),
      cur && N(s, "mo" + k, cx, 2.75, 2.86, 0.98, [250, 204, 21], 0),
      N(s, "mc" + k, cx, 2.75, 2.74, 0.86, cur ? O.navy2 : hv ? O.cardHi : O.card, 1, 220 + k),
      B(
        s,
        "mn" + k,
        cx,
        2.97,
        [{ str: j[mk].name, b: 1, c: cur ? "#facc15" : de }],
        ae(R(e, j[mk].name), 0.22, 5.2),
      ),
      it && ne[it]
        ? (uiIcon(s, "mi" + k, cx - 0.95, 2.56, ne[it].icon, 0.4 * (ne[it].isz || 1), ne[it].isz >= 0.6 ? 0.04 : 0.05),
          B(
            s,
            "mt" + k,
            cx + 0.25,
            2.54,
            [{ str: ne[it].name, b: 1, c: "#c7d2fe" }],
            ae(R(e, ne[it].name), 0.19, 4.4),
          ))
        : B(s, "mt" + k, cx, 2.54, [{ str: "なし", b: 1, c: be }], 0.2),
      ye(s, 220 + k, cx - 1.4, cx + 1.4, 2.3, 3.2));
  });
  if (u && ne[u]) {
    const m = ne[u],
      y = Qa(o, u).map((d) => j[d].name);
    (B(
      s,
      "dn",
      4.3,
      2.0,
      [
        { str: m.name, b: 1, c: "#facc15" },
        { str: `   ${R(e, y0[m.g])}`, b: 1, c: "#c7d2fe", s: 0.8 },
        { str: `   もっている ${fo(o, u)}`, b: 1, c: "#c7d2fe", s: 0.8 },
        { str: `   のこり ${Math.max(0, ki(o, u))}`, b: 1, c: "#c7d2fe", s: 0.8 },
        { str: y.length ? "   ▶ " + y.join("、") : "", b: 1, c: "#a7f3d0", s: 0.8 },
      ],
      0.26,
    ),
      hn(R(e, m.a), 38, 2).forEach((d, w) =>
        B(s, "dd" + w, 4.3, 1.68 - w * 0.34, [{ str: d, b: 1 }], 0.22),
      ));
  } else
    B(
      s,
      "dd0",
      4.3,
      1.7,
      [
        {
          str: "うえで ブロモンを えらび、もちものを クリック！（もっている ものを もう一度 クリックで はずす）",
          b: 1,
          c: be,
        },
      ],
      0.22,
    );
}
function Z1(e) {
  const t = T[e],
    n = t && t.its;
  if (!n || !t.ui) return;
  Ma(e);
  let o = xa(e);
  (o === null && (o = Tn(e, On(e))),
    o === null && (o = -1),
    o !== n.hov && ((n.hov = o), o >= 0 && G(e, S.cursor, 1.3), Si(e)));
}
function X1(e, t) {
  const n = W(e),
    o = ne[t];
  if (o) {
    if (n.coins < o.price) {
      (ke(
        e,
        `コインが たりません（${o.price}コイン ひつよう）`,
        "#f87171",
      ),
        G(e, S.cursor, 0.6));
      return;
    }
    ((n.coins -= o.price),
      (n.items[t] = fo(n, t) + 1),
      ze(e),
      Gt(e),
      Fn(e),
      G(e, S.coin, 1.2),
      ke(e, `${o.name}を かった！（のこり ${Ua(n.coins)}コイン）`, "#facc15"));
  }
}
function vi(e, t, n) {
  const o = W(e),
    s = o.owned[t];
  if (!s) return;
  if (!n) {
    (s.item && (ke(e, `${j[t].name}の ${Mo(s.item)}を はずした`, "#cbd5e1"), delete s.item), ze(e));
    return;
  }
  if (!ne[n] || s.item === n || fo(o, n) <= 0) return;
  const a = o.party.indexOf(t) >= 0;
  let i = Qa(o, n).filter((c) => c !== t && a && o.party.indexOf(c) >= 0)[0] || null;
  (!i && ki(o, n) <= 0 && (i = Qa(o, n).find((c) => c !== t) || null),
    i && (delete o.owned[i].item, ke(e, `${j[i].name}から ${ne[n].name}を うつした`, "#a7f3d0")),
    (s.item = n),
    ze(e),
    G(e, S.ok, 1.25),
    ke(e, `${j[t].name}に ${ne[n].name}を もたせた！`, "#facc15"));
}
function eh(e, t) {
  const n = T[e],
    o = n && n.its;
  if (!n || !n.M || !o || n.homeScreen !== o.mode) return !1;
  let s = As(e, t);
  if ((s === null && (s = Tn(e, On(e))), s === null)) return !0;
  if (((o.hov = s), o.mode === "title" || o.mode === "lang" || o.mode === "mission" || o.mode === "tower" || o.mode === "draft")) return (featClick(e, o, s), !0);
  const a = Yc(e, o);
  if (s >= 100 && s < 100 + Wc.length) ((o.tab = s - 100), (o.page = 0), G(e, S.click, 1.1));
  else {
    if (s === 300) return (ht(e, o.mode === "hold" ? "box" : "home"), Gs(e), !0);
    if (s === 200 || s === 201) ((o.page += s === 201 ? 1 : -1), G(e, S.cursor, 1.1));
    else if (s === 310 && o.sel) o.mode === "shop" ? X1(e, o.sel) : vi(e, o.mon, o.sel);
    else if (s === 311 && o.mode === "hold") (vi(e, o.mon, null), (o.sel = null), G(e, S.close, 1));
    else if (s >= 220 && s < 226 && o.mode === "hold") {
      const r = holdMons(W(e), o.mon)[s - 220];
      r && ((o.mon = r), (o.sel = W(e).owned[r].item || null), G(e, S.ok, 1.3));
    } else if (s >= 0 && s < Gn) {
      const r = a[o.page * Gn + s];
      if (r)
        if (o.mode === "hold") {
          // 1クリックで 装備 / すでに持っていれば はずす / ほかの子が持っていれば 入れ替え
          const cur = W(e).owned[o.mon] && W(e).owned[o.mon].item;
          (vi(e, o.mon, cur === r ? null : r), (o.sel = cur === r ? null : r));
        } else ((o.sel = r), G(e, S.ok, 1.3));
    }
  }
  return (Si(e), !0);
}
function Vc(e, t) {
  const n = W(e),
    o = n.owned[t];
  !o ||
    !o.item ||
    (n.party.some((s) => s !== t && n.owned[s] && n.owned[s].item === o.item) &&
      (ke(
        e,
        `パーティに おなじ もちものは 1つまで：${j[t].name}の ${Mo(o.item)}を はずした`,
        "#fca5a5",
      ),
      delete o.item));
}
const uo = 50,
  Xa = { 一般: 85, "600族": 12, 準伝説: 2.5, 禁止伝説: 0.5 },
  er = { 一般: "#e5e7eb", "600族": "#c084fc", 準伝説: "#60a5fa", 禁止伝説: "#facc15" },
  Jc = {
    一般: [255, 255, 255, 255],
    "600族": [200, 130, 255, 255],
    準伝説: [100, 170, 255, 255],
    禁止伝説: [255, 210, 60, 255],
  },
  th = 6;
function Mi() {
  const e = Object.keys(j).filter((t) => j[t].W !== "準伝説" && j[t].W !== "禁止伝説");
  for (let t = e.length - 1; t > 0; t--) {
    const n = Math.floor(Math.random() * (t + 1)),
      o = e[t];
    ((e[t] = e[n]), (e[n] = o));
  }
  return e.slice(0, th);
}
function mn(e, t) {
  return !Array.isArray(e.have) || e.have.indexOf(t) >= 0;
}
function nh() {
  const e = [];
  for (const t of Object.keys(j)) e.indexOf(j[t].W) < 0 && e.push(j[t].W);
  return e;
}
function Qc(e) {
  const t = nh().map((o) => {
      const s = Object.keys(j).filter((r) => j[r].W === o),
        a = s.filter((r) => !mn(e, r));
      return {
        W: o,
        total: s.length,
        left: a,
        w: a.length ? (Xa[o] !== void 0 ? Xa[o] : 10) : 0,
        pct: 0,
      };
    }),
    n = t.reduce((o, s) => o + s.w, 0);
  return (
    t.forEach((o) => {
      o.pct = n > 0 ? (o.w / n) * 100 : 0;
    }),
    t
  );
}
function oh(e) {
  const t = Qc(e).filter((s) => s.w > 0);
  let n = Math.random() * t.reduce((s, a) => s + a.w, 0);
  for (const s of t)
    if (((n -= s.w), n <= 0)) return s.left[Math.floor(Math.random() * s.left.length)];
  const o = t[t.length - 1];
  return o ? o.left[0] : null;
}
function js(e) {
  return (Math.round(e * 10) / 10).toFixed(1) + "%";
}
function Zc(e, t, n) {
  const o = T[e],
    s = ue(e);
  if (!o || !s) return null;
  ((o.homeScreen = t),
    (o.homeSel = 0),
    po(e),
    ho(e),
    Un(e),
    En(e),
    o.homeMob !== null &&
      o.homeMob !== void 0 &&
      (p(() => api.despawnMob(o.homeMob)), delete Ue[o.homeMob], (o.homeMob = null)));
  const a = {};
  for (let r = -1; r <= 12; r++) for (let i = 0; i <= 9; i++) a[r + "," + i] = "Black Concrete";
  return (
    gn(e, a),
    (n.hov = -1),
    (n.P = yi(e)),
    p(() =>
      z(e, "gameCamera", {
        mode: "fixed",
        position: n.P.C,
        lookAt: n.P.L,
        blendInMs: 300,
        playerFacing: "cursor",
      }),
    ),
    p(() => z(e, "customButtons", qa)),
    p(() => z(e, "RightInfoText", "")),
    p(() => z(e, "middleTextLower", "")),
    G(e, S.open, 1.1),
    n
  );
}
function Xc(e, t, n) {
  const o = T[e];
  if (!t || !o || !o.ui) return;
  Ma(e);
  let s = xa(e);
  (s === null && (s = Tn(e, On(e))),
    s === null && (s = -1),
    s !== t.hov && ((t.hov = s), s >= 0 && G(e, S.cursor, 1.3), n(e)));
}
function el(e, t) {
  let n = As(e, t);
  return (n === null && (n = Tn(e, On(e))), n);
}
function tl(e, t) {
  const n = t.hov === 300;
  (N(e, "cl", -3.75, 0.75, 1.8, 0.56, n ? O.redHi : O.te, 1, 300),
    B(e, "clt", -3.75, 0.74, [{ str: "もどる", b: 1 }], 0.26),
    ye(e, 300, -4.65, -2.85, 0.47, 1.03));
}
function nl(e) {
  return j[e].G.map((t) => ({ str: "■", c: Y[t].color }));
}
function sh(e) {
  const t = Zc(e, "scout", { last: null, pending: null, revealAt: 0 });
  t && ((T[e].sc = t), Qo(e));
}
function Qo(e) {
  const t = T[e],
    n = t && t.sc;
  if (!n || t.homeScreen !== "scout") return;
  const o = W(e),
    s = xs(n.P),
    a = Qc(o),
    r = Object.keys(j).length,
    i = Object.keys(j).filter((h) => mn(o, h)).length,
    c = r - i;
  if (
    (N(s, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1),
    B(s, "ttl", -2.2, 9.5, [{ str: "スカウト", b: 1, c: "#facc15" }], 0.42),
    B(s, "cnt", 3.8, 9.5, [{ str: `もっている ブロモン ${i}/${r}`, b: 1, c: be }], 0.27),
    B(
      s,
      "coin",
      10.6,
      9.53,
      [
        { str: "コイン ", b: 1, c: "#facc15" },
        { str: Ua(o.coins), b: 1 },
      ],
      0.3,
    ),
    N(s, "stg", 0.1, 5.5, 9.6, 6.4, O.navy, 0),
    n.pending)
  ) {
    const h = ".".repeat(1 + (Math.floor(api.now() / 250) % 3));
    B(
      s,
      "roll",
      0.1,
      5.6,
      [
        { str: "スカウトちゅう", b: 1, c: "#facc15" },
        { str: h, b: 1, c: "#facc15" },
      ],
      0.42,
    );
  } else if (n.last && j[n.last]) {
    const h = j[n.last],
      m = er[h.W] || de;
    (B(s, "rk", 0.1, 8.25, [{ str: h.W, b: 1, c: m }], 0.3),
      B(
        s,
        "nm",
        0.1,
        7.6,
        nl(n.last).concat([{ str: " " + h.name, b: 1, c: m }]),
        ae("■■ " + R(e, h.name), 0.42, 11),
      ),
      Ps(s, "fig", n.last, 0.1, 3.4, 3.4),
      B(
        s,
        "ok",
        0.1,
        2.85,
        [
          {
            str: "あたらしく なかまに なった！（ボックスに いれたよ）",
            b: 1,
            c: "#a7f3d0",
          },
        ],
        ae(R(e, "あたらしく なかまに なった！（ボックスに いれたよ）"), 0.26, 23),
      ));
  } else
    (B(s, "h1", 0.1, 6.2, [{ str: "まだ もっていない ブロモンが", b: 1 }], 0.32),
      B(s, "h2", 0.1, 5.6, [{ str: "ランダムで 1たい なかまに なる！", b: 1 }], 0.32),
      B(s, "h3", 0.1, 4.7, [{ str: "もっている ブロモンは でないよ", b: 1, c: be }], 0.26));
  (N(s, "od", 8.6, 5.5, 7.2, 6.4, O.navy, 0),
    B(s, "odT", 8.6, 8.2, [{ str: "でる かくりつ（いま）", b: 1, c: "#facc15" }], 0.28),
    a
      .slice()
      .sort((h, m) => (Xa[m.W] || 10) - (Xa[h.W] || 10))
      .forEach((h, m) => {
        const y = 7.45 - m * 1.02,
          d = er[h.W] || de;
        (B(
          s,
          "oR" + m,
          8.6,
          y,
          [
            { str: "■ ", c: d },
            { str: h.W, b: 1, c: d },
          ],
          0.27,
        ),
          B(
            s,
            "oL" + m,
            8.6,
            y - 0.4,
            [
              { str: `のこり ${h.left.length}/${h.total}`, b: 1, c: be },
              { str: "    " },
              { str: h.left.length ? js(h.pct) : "コンプ", b: 1 },
            ],
            0.23,
          ));
      }),
    B(
      s,
      "odN",
      8.6,
      2.85,
      [{ str: c ? `1かい ${uo}コイン` : "ぜんぶ そろった！", b: 1, c: c ? de : "#facc15" }],
      0.27,
    ),
    tl(s, n));
  const f = !n.pending && c > 0 && o.coins >= uo,
    u = n.hov === 310;
  (N(s, "go", 9.6, 0.75, 4.4, 0.62, f ? (u ? O.btnHi : O.btnOk) : O.moveOff, 1, 310),
    B(
      s,
      "got",
      9.6,
      0.74,
      [{ str: `スカウトする（${uo}コイン）`, b: 1 }],
      ae(R(e, `スカウトする（${uo}コイン）`), 0.27, 12.5),
    ),
    ye(s, 310, 7.4, 11.8, 0.44, 1.06),
    Cs(e, s));
}
function ah(e) {
  const t = T[e],
    n = t && t.sc,
    o = W(e);
  if (!n || n.pending) return;
  if (!Object.keys(j).filter((r) => !mn(o, r)).length) {
    ke(e, "もう ぜんぶの ブロモンを もっているよ！", "#facc15");
    return;
  }
  if (o.coins < uo) {
    (ke(e, `コインが たりません（${uo}コイン ひつよう）`, "#f87171"), G(e, S.cursor, 0.6));
    return;
  }
  const a = oh(o);
  a &&
    ((o.coins -= uo),
    p(() => msAdd(e, "scout", 1)),
    Array.isArray(o.have) || (o.have = Object.keys(j).filter((r) => mn(o, r))),
    o.have.push(a),
    ze(e),
    Fn(e),
    (n.pending = a),
    (n.revealAt = api.now() + 1600),
    G(e, S.coin, 1),
    Qo(e));
}
function rh(e, t) {
  const n = t.pending,
    o = j[n];
  ((t.pending = null), (t.last = n), p(() => Zo(e, "scout")));
  const s = ue(e),
    a = Jc[o.W] || Jc.一般,
    r = o.W !== "一般";
  if (s)
    for (let i = 0; i < (r ? 3 : 1); i++)
      b(
        [s.x + 3.5, s.y + 4, s.z + Ee],
        [3 + i, 2.5, 0.3],
        a,
        [a[0], a[1], a[2], 0],
        r ? 60 : 35,
        0.35,
        0.9 + i * 0.3,
        2 + i,
      );
  (G(e, S.ok, r ? 0.9 : 1.2),
    r && G(e, S.up, 1),
    p(() =>
      Uo(e, [{ str: `${o.name}が なかまに なった！`, style: { color: er[o.W] || "#fff" } }], 2500),
    ),
    p(() =>
      ee(e, `スカウト：${o.name}（${o.W}）が なかまに なった！`, { color: er[o.W] || "#fff" }),
    ),
    Qo(e));
}
function ih(e) {
  const t = T[e],
    n = t && t.sc;
  if (n) {
    if (n.pending) {
      if (api.now() >= n.revealAt) rh(e, n);
      else if (t.homeT % 5 === 0) {
        Qo(e);
        const o = ue(e);
        o &&
          b(
            [o.x + 3.5, o.y + 4, o.z + Ee],
            [2, 2, 0.2],
            [255, 255, 255, 255],
            [255, 240, 150, 0],
            8,
            0.25,
            0.4,
            1,
          );
      }
    }
    Xc(e, n, Qo);
  }
}
function ch(e, t) {
  const n = T[e],
    o = n && n.sc;
  if (!n || !n.M || !o || n.homeScreen !== "scout") return !1;
  const s = el(e, t);
  return s === null
    ? !0
    : ((o.hov = s),
      s === 300 ? (o.pending || (ht(e, "home"), Gs(e)), !0) : (s === 310 && ah(e), Qo(e), !0));
}
const ol = 50,
  lh = 25,
  xi = 3e4,
  fh = 1300,
  Pi = Object.keys(j),
  Ci = Object.keys(F),
  Ai = Object.keys(ne),
  Hi = Object.keys(_e),
  tr = [Pi.length, EVL.f, EVL.n, EVL.a, rt.length].join(".");
let Ae = {},
  Ut = 0;
const qt = {};
function uh(e) {
  const t = [
    Pi.indexOf(e.key),
    Hi.indexOf(e.ability),
    e.item ? Ai.indexOf(e.item) + 1 : 0,
    rt.indexOf(e.nature),
  ].concat(e.moves.map((n) => Ci.indexOf(n.id)));
  return t.some((n) => n < 0) ? null : t.map((n) => n.toString(36)).join(".");
}
function hh(e) {
  const t = String(e)
    .split(".")
    .map((o) => parseInt(o, 36));
  if (t.length < 5 || t.some((o) => !(o >= 0))) return null;
  const n = Pi[t[0]];
  return n
    ? {
        k: n,
        ab: Hi[t[1]] || null,
        it: t[2] ? Ai[t[2] - 1] || null : "",
        na: rt[t[3]] || null,
        mv: t
          .slice(4)
          .map((o) => Ci[o])
          .filter(Boolean),
      }
    : null;
}
function sl() {
  const e = Object.keys(Ae);
  if (e.length <= ol) return;
  const t = {};
  e.slice()
    .sort((n, o) => Ae[o][0] - Ae[n][0])
    .slice(0, lh)
    .forEach((n) => {
      t[n] = 1;
    });
  for (const n of e.slice().sort((o, s) => Ae[s][3] - Ae[o][3])) {
    if (Object.keys(t).length >= ol) break;
    t[n] = 1;
  }
  for (const n of e) t[n] || delete Ae[n];
}
function ph(e) {
  return (
    Array.isArray(e) &&
    e.length >= 5 &&
    e.slice(0, 4).every((t) => typeof t == "number" && isFinite(t)) &&
    typeof e[4] == "string" &&
    e[4].length < 400 &&
    (e[5] === void 0 || (typeof e[5] == "number" && isFinite(e[5])))
  );
}
function dh(e) {
  if (!e || typeof e != "object" || !e.p || typeof e.p != "object") return;
  let t = !1;
  for (const n of Object.keys(e.p)) {
    const o = e.p[n];
    typeof n != "string" ||
      n.length > 40 ||
      !ph(o) ||
      (e.s !== tr && (o[4] = ""),
      (!Ae[n] || Ae[n][3] < o[3]) && ((Ae[n] = o.slice(0, 6)), (t = !0)));
  }
  t && (sl(), Ut++);
}
function $i(e) {
  const t = W(e),
    n = String(p(() => api.getEntityName(e)) || "");
  !n ||
    !((t.win || 0) + (t.lose || 0) > 0 || (t.use && t.use.length) || (t.tw && t.tw.best > 0)) ||
    ((Ae[n] = [
      t.rp || 0,
      t.win || 0,
      t.lose || 0,
      p(() => api.now()) || 0,
      (t.use || []).join(","),
      (t.tw && t.tw.best) || 0,
    ]),
    sl(),
    Ut++);
}
function mh() {
  const e = JSON.stringify({ s: tr, p: Ae }),
    t = [];
  let n = "",
    o = 0;
  for (const s of e) {
    const a = pn(s);
    (o + a > fh && (t.push(n), (n = ""), (o = 0)), (n += s), (o += a));
  }
  return (n && t.push(n), t);
}
function al(e) {
  const t = Math.min(30, Number(p(() => e("bromon_world"))) || 0);
  if (!t) return 0;
  let n = "";
  for (let o = 0; o < t; o++) {
    const s = p(() => e("bromon_world_" + o));
    if (typeof s != "string") return t;
    n += s;
  }
  return (dh(p(() => JSON.parse(n))), t);
}
function rl(e, t) {
  const n = mh();
  let o = !0;
  n.forEach((s, a) => {
    p(() => (e("bromon_world_" + a, s), !0)) || (o = !1);
  });
  for (let s = n.length; s < (t || 0); s++) p(() => e("bromon_world_" + s, ""));
  return (p(() => (e("bromon_world", String(n.length)), !0)) || (o = !1), o ? n.length : -1);
}
function gh(e) {
  const t = al((n) => api.getPlayerDbValue(e, n));
  (qt[e] || (qt[e] = {})).n = t;
}
function Oi(e) {
  const t = qt[e] || (qt[e] = {}),
    n = rl(
      (o, s) =>
        Fa(e, o, s) ||
        (() => {
          throw 0;
        })(),
      t.n,
    );
  (n >= 0 && (t.n = n), (t.v = Ut), (t.at = (p(() => api.now()) || 0) + xi));
}
const Wt = { loaded: !1, n: 0, v: -1, at: 0 };
function yh() {
  Wt.loaded || ((Wt.loaded = !0), (Wt.n = al((e) => api.getLobbyDbValue(e))));
}
function wh() {
  const e = rl((t, n) => api.setLobbyDbValue(t, n), Wt.n);
  (e >= 0 && (Wt.n = e), (Wt.v = Ut));
}
function kh(e) {
  (yh(), gh(e), $i(e));
  const t = qt[e] || (qt[e] = {});
  ((t.v = -1), (t.at = (p(() => api.now()) || 0) + 3e3));
}
function bh() {
  const e = p(() => api.now()) || 0;
  for (const t of p(() => api.getPlayerIds()) || []) {
    const n = qt[t];
    !n || e < n.at || (n.v !== Ut ? Oi(t) : (n.at = e + xi));
  }
  Wt.loaded && Wt.v !== Ut && e >= Wt.at && ((Wt.at = e + xi), wh());
}
function il(e) {
  const t = qt[e];
  t && t.v !== Ut && p(() => Oi(e));
}
function Sh(e) {
  const t = qt[e];
  (t && t.v !== Ut && p(() => Oi(e)), delete qt[e]);
}
function vh(e) {
  if (e.mode === "rank")
    for (const t of Ye(e)) {
      const n = ve(e, t);
      if (!n || !e.J || !e.J[t]) continue;
      const o = W(n),
        s = e.J[t].map(uh).filter(Boolean),
        a = s.map((r) => r.split(".")[0]);
      ((o.use = s.concat((o.use || []).filter((r) => a.indexOf(r.split(".")[0]) < 0)).slice(0, 6)),
        $i(n));
    }
}
let Ns = null;
function cl() {
  if (Ns && Ns.v === Ut) return Ns;
  const e = Object.keys(Ae)
      .map((o) => Ae[o])
      .filter((o) => o[4]),
    t = {};
  for (const o of e) {
    const s = {};
    for (const a of o[4].split(",")) {
      const r = hh(a);
      if (!r || s[r.k]) continue;
      s[r.k] = 1;
      const i = t[r.k] || (t[r.k] = { k: r.k, n: 0, mv: {}, it: {}, ab: {}, na: {} });
      i.n++;
      for (const c of r.mv) i.mv[c] = (i.mv[c] || 0) + 1;
      ((i.it[r.it || ""] = (i.it[r.it || ""] || 0) + 1),
        r.ab && (i.ab[r.ab] = (i.ab[r.ab] || 0) + 1),
        r.na && (i.na[r.na] = (i.na[r.na] || 0) + 1));
    }
  }
  const n = Object.keys(t)
    .map((o) => t[o])
    .sort((o, s) => s.n - o.n);
  return ((Ns = { v: Ut, n: e.length, list: n }), Ns);
}
function nr(e, t, n, o) {
  return Object.keys(e)
    .sort((s, a) => e[a] - e[s])
    .slice(0, t)
    .map((s) => ({ str: o(s), pct: (e[s] / n) * 100 }));
}
function Mh() {
  return Object.keys(Ae)
    .filter((e) => Ae[e][1] + Ae[e][2] > 0)
    .sort((e, t) => Ae[t][0] - Ae[e][0] || Ae[t][1] - Ae[e][1]);
}
const xh = ["RPランキング", "ブロモン しようりつ", "バトルタワー"],
  xt = 12;
function or(e, t) {
  return zs(e) === "en" ? "#" + (t + 1) : t + 1 + "位";
}
function Ph(e) {
  $i(e);
  const t = Zc(e, "ranking", { tab: 0, page: 0, sel: null });
  t && ((T[e].rk = t), Ti(e));
}
function Ti(e) {
  const t = T[e],
    n = t && t.rk;
  if (!n || t.homeScreen !== "ranking") return;
  const o = xs(n.P),
    s = String(p(() => api.getEntityName(e)) || "");
  (N(o, "bg", 3.75, 5, 17.6, 10.4, [14, 16, 40], -1),
    xh.forEach((r, i) => {
      const c = -3.3 + 3.7 * i,
        f = n.tab === i,
        u = n.hov === 100 + i;
      (u && !f && N(o, "tg", c, 9.55, 3.6, 0.74, O.glow, 0),
        f && N(o, "tbo", c, 9.55, 3.6, 0.74, [250, 204, 21], 0),
        N(o, "tb" + i, c, 9.55, 3.48, 0.62, f ? O.navy2 : u ? O.cardHi : O.card, 1, 100 + i),
        B(o, "tt" + i, c, 9.53, [{ str: r, b: 1, c: f ? "#facc15" : de }], ae(R(e, r), 0.27, 10)),
        ye(o, 100 + i, c - 1.74, c + 1.74, 9.24, 9.86));
    }),
    B(o, "ttl", 10.4, 9.53, [{ str: "ランキング", b: 1, c: "#facc15" }], 0.34));
  let a = 1;
  if (n.tab === 0) {
    const r = Mh();
    ((a = Math.max(1, Math.ceil(r.length / xt))), (n.page = Math.max(0, Math.min(a - 1, n.page))));
    let i = 0.27;
    for (let f = 0; f < xt; f++) {
      const u = n.page * xt + f,
        h = r[u];
      h &&
        (i = Math.min(
          i,
          ae(or(e, u) + "  " + h + R(e, `   RP ${Ae[h][0]}（${_t(Ae[h][0])}）`), 0.27, 19),
        ));
    }
    for (let f = 0; f < xt; f++) {
      const u = n.page * xt + f,
        h = r[u];
      if (!h) continue;
      const m = Ae[h],
        y = f < 6 ? 0 : 1,
        d = 8.55 - (f % 6) * 0.8,
        w = y ? 8.25 : -0.65,
        x = h === s,
        C = u === 0 ? "#facc15" : u === 1 ? "#e5e7eb" : u === 2 ? "#f59e0b" : de;
      N(o, "rc" + f, w, d, 7.8, 0.62, x ? O.navy2 : O.move, 2);
      const v = `   RP ${m[0]}（${_t(m[0])}）`;
      B(
        o,
        "rn" + f,
        w,
        d - 0.02,
        [
          { str: or(e, u) + "  ", b: 1, c: C },
          { str: h, b: 1, c: x ? "#facc15" : de },
          { str: v, b: 1, c: be, s: 0.85 },
        ],
        i,
      );
    }
    (r.length ||
      B(
        o,
        "none",
        3.8,
        6.5,
        [{ str: "まだ きろくが ありません（ランクマッチを すると のる）", b: 1, c: be }],
        0.27,
      ),
      N(o, "dp", 4.3, 2.2, 13.6, 1.8, O.navy, 1));
    const c = r.indexOf(s);
    (B(
      o,
      "d1",
      4.3,
      2.7,
      [
        {
          str:
            c >= 0
              ? `あなたは ${c + 1}位（${r.length}人ちゅう）`
              : "あなたは まだ のっていません（ランクマッチを すると のる）",
          b: 1,
          c: "#facc15",
        },
      ],
      0.27,
    ),
      B(
        o,
        "d2",
        4.3,
        2.05,
        [
          {
            str: "ほかの へやの プレイヤーと おなじ へやに なると きろくが ふえていきます",
            b: 1,
            c: be,
          },
        ],
        ae(
          R(e, "ほかの へやの プレイヤーと おなじ へやに なると きろくが ふえていきます"),
          0.22,
          34,
        ),
      ),
      B(
        o,
        "d3",
        4.3,
        1.6,
        [{ str: `いま あつまっている きろく：${Object.keys(Ae).length}人`, b: 1, c: be }],
        0.22,
      ));
  } else if (n.tab === 2) {
    a = towerRankTab(e, o, n, s);
  } else {
    const r = cl(),
      i = r.list;
    ((a = Math.max(1, Math.ceil(i.length / xt))),
      (n.page = Math.max(0, Math.min(a - 1, n.page))),
      !n.sel && i[0] && (n.sel = i[0].k));
    let c = 0.27;
    for (let u = 0; u < xt; u++) {
      const h = n.page * xt + u,
        m = i[h];
      m &&
        (c = Math.min(
          c,
          ae(or(e, h) + "  ■■ " + R(e, j[m.k].name) + `   ${js((m.n / r.n) * 100)}`, 0.27, 15),
        ));
    }
    for (let u = 0; u < xt; u++) {
      const h = n.page * xt + u,
        m = i[h];
      if (!m) continue;
      const y = u < 6 ? 0 : 1,
        d = 8.55 - (u % 6) * 0.8,
        w = y ? 8.25 : -0.65,
        x = n.hov === u,
        C = n.sel === m.k;
      (x && N(o, "ig", w, d, 7.95, 0.74, O.glow, 1),
        N(o, "uc" + u, w, d, 7.8, 0.62, C ? O.navy2 : x ? O.cardHi : O.move, 2, u));
      const v = `   ${js((m.n / r.n) * 100)}`;
      (B(
        o,
        "un" + u,
        w,
        d - 0.02,
        [{ str: or(e, h) + "  ", b: 1, c: h < 3 ? "#facc15" : de }].concat(nl(m.k), [
          { str: " " + j[m.k].name, b: 1, c: C ? "#facc15" : de },
          { str: v, b: 1, c: be, s: 0.9 },
        ]),
        c,
      ),
        ye(o, u, w - 3.9, w + 3.9, d - 0.37, d + 0.37));
    }
    (i.length ||
      B(
        o,
        "none",
        3.8,
        6.5,
        [{ str: "まだ きろくが ありません（ランクマッチを すると のる）", b: 1, c: be }],
        0.27,
      ),
      N(o, "dp", 4.3, 2.05, 13.6, 2.35, O.navy, 1));
    const f = i.find((u) => u.k === n.sel);
    if (f) {
      const u = (C, v) => R(e, C) + v.map((P) => P.str + " " + js(P.pct)).join(" / "),
        h = nr(f.mv, 4, f.n, (C) => R(e, F[C].name)),
        m = nr(f.it, 3, f.n, (C) => (C ? R(e, ne[C].name) : R(e, "なし"))),
        y = nr(f.ab, 2, f.n, (C) => R(e, _e[C].name)),
        d = nr(f.na, 2, f.n, (C) => R(e, C)),
        w = [
          u("わざ：", h.slice(0, 2)),
          "　　" +
            h
              .slice(2)
              .map((C) => C.str + " " + js(C.pct))
              .join(" / "),
          u(
            "もちもの：",
            m,
          ),
          u("とくせい：", y),
          u("せいかく：", d),
        ];
      B(
        o,
        "dn",
        4.3,
        2.92,
        [
          { str: j[f.k].name, b: 1, c: "#facc15" },
          { str: "   ", b: 1 },
          { str: `${f.n}人が つかった（${r.n}人ちゅう）`, b: 1, c: "#c7d2fe", s: 0.85 },
        ],
        0.26,
      );
      const x = Math.min(...w.map((C) => ae(C, 0.22, 36)));
      w.forEach((C, v) => {
        C.trim() && B(o, "dl" + v, 4.3, 2.52 - v * 0.33, [{ str: C, b: 1 }], x);
      });
    } else
      B(
        o,
        "d0",
        4.3,
        2.25,
        [
          {
            str: "ブロモンを えらぶと わざ・もちもの・とくせいの しようりつが 見られる",
            b: 1,
            c: be,
          },
        ],
        0.24,
      );
  }
  (Vo(o, e, n, 3.8, 3.7, n.page, a), tl(o, n), Cs(e, o));
}
function Ch(e) {
  const t = T[e];
  Xc(e, t && t.rk, Ti);
}
function Ah(e, t) {
  const n = T[e],
    o = n && n.rk;
  if (!n || !n.M || !o || n.homeScreen !== "ranking") return !1;
  const s = el(e, t);
  if (s === null) return !0;
  if (((o.hov = s), s === 100 || s === 101 || s === 102)) ((o.tab = s - 100), (o.page = 0), G(e, S.click, 1.1));
  else {
    if (s === 300) return (ht(e, "battle"), Gs(e), !0);
    if (s === 200 || s === 201) ((o.page += s === 201 ? 1 : -1), G(e, S.cursor, 1.1));
    else if (o.tab === 1 && s >= 0 && s < xt) {
      const a = cl().list[o.page * xt + s];
      a && ((o.sel = a.k), G(e, S.ok, 1.3));
    }
  }
  return (Ti(e), !0);
}
