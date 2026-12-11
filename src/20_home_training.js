// 20_home_training.js — ホーム操作・育成(トレーニング)処理
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

const st = 10,
  Yt = 5,
  pl = 2;
function Le(e, t, n, o) {
  const s = T[e];
  s.lbl = s.lbl || {};
  const a = s.lbl[t];
  if (a && a.text === n) {
    o && a.id && p(() => api.setPosition(a.id, o[0], o[1], o[2]));
    return;
  }
  a && a.id && p(() => api.deleteMeshEntity(a.id));
  const r = n
    ? p(() => si("BloxdBlock", { blockName: "Glass", size: 0.001 }, n, { doPhysics: !1 }, e))
    : null;
  (r != null && o && p(() => api.setPosition(r, o[0], o[1], o[2])),
    (s.lbl[t] = { id: r, text: n }));
}
function Un(e) {
  const t = T[e];
  if ((t && t.drag && (Va(t), (t.drag = null)), !(!t || !t.lbl))) {
    for (const n in t.lbl) t.lbl[n].id && p(() => api.deleteMeshEntity(t.lbl[n].id));
    t.lbl = {};
  }
}
function gn(e, t) {
  const n = ue(e);
  if (n) {
    n.paint = n.paint || {};
    for (let o = 0; o <= 1; o++)
      for (let s = -8; s <= 12; s++)
        for (let a = 0; a <= 8; a++) {
          const r = s + "," + a + (o ? ",f" : ""),
            i = t[r] || "Air";
          n.paint[r] !== i && ((n.paint[r] = i), as(n.x + s, n.y + a, n.z + Mt + o, i));
        }
  }
}
function Ri(e, t, n, o, s, a) {
  const r = T[e],
    i = ue(e);
  r.wallIcons = r.wallIcons || {};
  const c = r.wallIcons[t];
  if (c && c.item === n && (c.size === a || !n)) return;
  if ((c && p(() => api.deleteItemDrop(c.id)), !n)) {
    delete r.wallIcons[t];
    return;
  }
  const f = p(() =>
    api.createItemDrop(i.x + o, i.y + s - 0.45, i.z + Ee, n, 1, !1, {}, 29e4, null, {
      doPhysics: !1,
      size: a,
    }),
  );
  f != null &&
    (p(() => api.setCantPickUpItem(e, f)), Ic(f), (r.wallIcons[t] = { id: f, item: n, size: a }));
}
function ho(e) {
  const t = T[e];
  if (!(!t || !t.wallIcons)) {
    for (const n in t.wallIcons) p(() => api.deleteItemDrop(t.wallIcons[n].id));
    t.wallIcons = {};
  }
}
function yn(e) {
  return ai(W(e));
}
function wn(e) {
  const t = T[e],
    n = yn(e);
  return n[Math.min(n.length - 1, t.boxPage * st + t.boxCur)];
}
function dl(e) {
  return { x0: (e % Yt) * 2, y0: 3 - Math.floor(e / Yt) * 3 };
}
function ml(e, t, n, o, s) {
  for (let a = 0; a < 2; a++) {
    for (let r = 0; r < 3; r++) e[t + a + "," + (n + r)] = o;
    e[t + a + "," + n + ",f"] = s;
  }
}
function qn(e) {
  const t = T[e],
    n = W(e),
    o = yn(e),
    s = Math.max(1, Math.ceil(o.length / st));
  t.boxPage = Math.min(t.boxPage || 0, s - 1);
  const a = jt(n),
    r = {},
    i = wn(e),
    c = {};
  for (let u = 0; u < We; u++) {
    const h = n.party[u],
      m = h
        ? h === i
          ? "Yellow Concrete"
          : u % 2
            ? "Light Gray Concrete"
            : "White Concrete"
        : "Gray Concrete";
    (ml(r, u * 2, 6, m, h === i ? "Yellow Concrete" : "Light Gray Concrete"),
      h && (c["p" + u] = { k: h, x: u * 2 + 1, y: 7 }));
  }
  for (let u = 0; u < st; u++) {
    const h = o[t.boxPage * st + u],
      m = dl(u),
      y = ((u % Yt) + Math.floor(u / Yt)) % 2 === 0,
      d =
        u === t.boxCur
          ? "Yellow Concrete"
          : h
            ? a.indexOf(h) >= 0
              ? "Lime Concrete"
              : y
                ? "White Concrete"
                : "Light Blue Concrete"
            : "Gray Concrete";
    (ml(
      r,
      m.x0,
      m.y0,
      d,
      u === t.boxCur ? "Yellow Concrete" : h ? "White Concrete" : "Gray Concrete",
    ),
      h && (c["b" + u] = { k: h, x: m.x0 + 1, y: m.y0 + 1 }));
  }
  const f = ue(e);
  (S1(e, r, s, f.z + Ee),
    gn(e, r),
    Oh(e, c),
    Le(e, "t1", `マイパーティ${n.pi + 1}  てもち ${n.party.length}/${We}`, [f.x + 6, f.y + 9.5, f.z + Ee]),
    Le(e, "t2", `ボックス ${t.boxPage + 1}/${s}`, [f.x - 2.8, f.y + 3.3, f.z + Ee]),
    Bh(e));
}
function Oh(e, t) {
  const n = T[e];
  n.figs = n.figs || {};
  for (const o in n.figs) {
    const s = n.figs[o],
      a = t[o];
    (!a || a.k !== s.k) && gl(e, o);
  }
  n.figWant = t;
}
function gl(e, t) {
  const n = T[e],
    o = n.figs && n.figs[t];
  o &&
    (o.id !== null && o.id !== void 0 && (delete Ue[o.id], p(() => api.despawnMob(o.id))),
    Ri(e, "fig" + t, null),
    delete n.figs[t]);
}
function po(e) {
  const t = T[e];
  if (t) {
    for (const n in t.figs || {}) gl(e, n);
    ((t.figs = {}), (t.figWant = {}));
  }
}
function yl(e, t) {
  return [e.x + t.x, e.y + t.y, e.z + Mt + 1.5];
}
function Th(e) {
  const t = T[e],
    n = ue(e);
  if (!t.figWant || !n) return;
  let o = 0;
  for (const s in t.figWant) {
    const a = t.figWant[s],
      r = t.figs[s];
    if (r && (r.id !== null || oe < r.retry)) {
      if (r.id !== null && (t.homeT + o) % 20 === 0) {
        const u = yl(n, a);
        (p(() => api.setPosition(r.id, u[0], u[1], u[2])), p(() => api.setEntityHeading(r.id, bn)));
      }
      continue;
    }
    if (o >= 3) continue;
    o++;
    const i = j[a.k],
      c = yl(n, a),
      f = p(() =>
        ys(
          i.fe,
          c[0],
          c[1],
          c[2],
          i.mt ? { playSoundOnSpawn: !1, variation: i.mt.toLowerCase() } : { playSoundOnSpawn: !1 },
        ),
      );
    if (f == null) {
      ((t.figs[s] = { id: null, k: a.k, retry: oe + 100 }),
        Ri(e, "fig" + s, $c(i), a.x, a.y + 0.6, 1.6));
      continue;
    }
    (Ri(e, "fig" + s, null),
      (t.figs[s] = { id: f, k: a.k }),
      (Ue[f] = e),
      p(() => api.setMobAiState(f, "disabled", { hold: !0 })),
      p(() => api.setMobSetting(f, "baseWalkingSpeed", 0)),
      p(() => api.setMobSetting(f, "attackDamage", 0)),
      p(() => api.setMobSetting(f, "knockbackReceivedMultiplier", 0)),
      p(() =>
        api.setLifeformScale(
          f,
          Math.min(1, 1.75 / Math.max(0.5, i.I), 1.5 / Math.max(0.5, i._ || 1)),
        ),
      ),
      p(() => api.setEntityHeading(f, bn)));
  }
}
function Bh(e) {
  const t = W(e),
    n = wn(e);
  if (!n) return;
  const o = j[n],
    s = t.owned[n],
    a = Sn[s.nature],
    r = [
      Hc(o),
      {
        str:
          o.name +
          `
`,
        style: { color: "#fff", fontWeight: "bold", fontSize: "22px" },
      },
    ];
  for (const c of o.G) (r.push(Nt(Dn[c], Y[c].color)), r.push(pe(` ${Y[c].name}  `, Y[c].color)));
  r.push(
    pe(
      t.party.indexOf(n) >= 0
        ? `  てもち
`
        : `
`,
      "#a3e635",
      !0,
    ),
  );
  for (let c = 0; c < 6; c++) {
    const f = it[c],
      u = Kn(o, f, s),
      h = a ? (a[0] === f ? "↑" : a[1] === f ? "↓" : "") : "";
    (r.push(Nt(Qe[f].icon, Qe[f].color)),
      r.push({
        str: ` ${Qe[f].name}${h} ${u} `,
        style: { color: h === "↑" ? "#f88" : h === "↓" ? "#8bf" : "#fff" },
      }),
      r.push({
        str:
          "■".repeat(Math.max(1, Math.round(o.base[f] / 20))) +
          `
`,
        style: { color: Qe[f].color },
      }));
  }
  (r.push(
    pe(
      `とくせい ${_e[s.ability].name}
せいかく ${s.nature}
`,
      "#ddd",
    ),
  ),
    r.push(
      pe(
        "わざ：" +
          s.moves.map((c) => F[c].name).join("・") +
          `
`,
        "#fcd34d",
      ),
    ),
    r.push(
      pe(
        "もちもの：" +
          (s.item && ne[s.item] ? ne[s.item].name : "なし（みぎしたの「もちもの」で もたせる）"),
        "#a7f3d0",
        !0,
      ),
    ),
    Ht(e, "RightInfoText", r));
  const i = t.party.indexOf(n) >= 0;
  Ht(e, "middleTextLower", [
    pe(`${o.name}  `, "#c4b5fd", !0),
    pe(
      `クリックで えらぶ・もういちど クリック（E）で ${i ? "はずす" : "いれる"}　ドラッグで てもちへ／いれかえ　◀ ▶ ページ　V トレーニング　\
X もどる`,
      "#e2e8f0",
    ),
  ]);
}
function ar(e, t, n) {
  const o = T[e],
    s = yn(e);
  let a = (o.boxCur % Yt) + t,
    r = Math.floor(o.boxCur / Yt) + n;
  ((a = (a + Yt) % Yt), (r = (r + pl) % pl));
  const i = r * Yt + a;
  o.boxPage * st + i >= s.length ||
    ((o.boxCur = i), G(e, S.cursor, 1.1), qn(e), (o.boxShowAt = oe + 6));
}
function zi(e) {
  const t = W(e),
    n = wn(e);
  if (!n) return;
  const o = t.party.indexOf(n);
  if (o >= 0) (t.party.splice(o, 1), G(e, S.click, 0.8));
  else if (t.party.length >= We) {
    (p(() =>
      ee(
        e,
        `てもちは ${We}\
たいまで です（はずしてから いれてね）`,
        { color: "#f87171" },
      ),
    ),
      G(e, S.cursor, 0.6));
    return;
  } else
    (t.party.push(n),
      Vc(e, n),
      G(e, S.ok, 1.2),
      b([ue(e).x + Es + 0.5, ue(e).y + 1.5, ue(e).z + Fs + 0.5], 0.6, l.we, l.ye, 25, 0.3, 0.6, 3));
  (ze(e), Gt(e), qn(e));
}
function wl(e, t) {
  const n = T[e];
  if (t === 0) ar(e, -1, 0);
  else if (t === 1) ar(e, 1, 0);
  else if (t === 2) ar(e, 0, -1);
  else if (t === 3) ar(e, 0, 1);
  else if (t === 4) zi(e);
  else if (t === 5) {
    const o = wn(e);
    o && ((n.trainFrom = "box"), kl(e, o));
    return;
  } else if (t === 6) _c(e, 1);
  else if (t === 8) {
    ht(e, "home");
    return;
  } else return;
  n.M || p(() => A0(e, 7));
}
const Dh = [
  {
    id: "b_toggle",
    icon: "fa-solid fa-right-left",
    keycode: "KeyE",
    description: "てもちに いれる／はずす",
  },
  { id: "b_page", icon: "fa-solid fa-book-open", keycode: "KeyR", description: "つぎの ページ" },
  { id: "b_party", icon: "fa-solid fa-users", keycode: "KeyB", description: "マイパーティ きりかえ" },
  {
    id: "b_train",
    icon: "fa-solid fa-dumbbell",
    keycode: "KeyV",
    description:
      "\
トレーニング",
  },
  { id: "h_back", icon: "fa-solid fa-arrow-left", keycode: "KeyX", description: "もどる" },
];
function kl(e, t) {
  const n = T[e];
  ((n.homeScreen = "train"),
    (n.mon = t),
    (n.row = 0),
    (n.hotbar = {}),
    (n.ct = !0),
    (n.screen = "train"),
    (n.boothTraining = !0),
    (n.trainSub = null),
    po(e),
    En(e),
    ho(e),
    Un(e),
    jn(e, t),
    Rn(e, "train"),
    G(e, S.open, 1),
    yt(e));
}
function Ih(e) {
  const t = T[e];
  ((t.ct = !1),
    (t.screen = null),
    (t.boothTraining = !1),
    ze(e),
    ht(e, t.trainFrom === "box" ? "box" : "home"));
}
const Us = 18;
function mo(e) {
  const t = Object.keys(Y);
  return j[e].ae
    .slice()
    .sort(
      (n, o) => t.indexOf(F[n].type) - t.indexOf(F[o].type) || (F[n].name < F[o].name ? -1 : 1),
    );
}
function Xo(e, t) {
  const n = T[e];
  ((n.trainSub = t),
    (n.hoverKey = ""),
    (n.learnHover = null),
    (n.natHover = null),
    (n.abilHover = null),
    t === "moves" && ((n.slot = n.slot || 0), (n.learnPage = 0)),
    Un(e),
    p(() =>
      z(
        e,
        "customButtons",
        t === "moves"
          ? [
              {
                id: "b_page",
                icon: "fa-sol\
id fa-book-open",
                keycode: "KeyR",
                description: "つぎの ページ",
              },
              In.back,
            ]
          : t
            ? [In.back]
            : null,
      ),
    ),
    t || Rn(e, "train"),
    G(e, t ? S.open : S.close, 1.1),
    yt(e));
}
function Rh(e, t, n) {
  const o = F[t],
    s = [
      {
        str:
          o.name +
          `
`,
        style: { color: o.Ce ? "#facc15" : "#fff", fontWeight: "bold", fontSize: "22px" },
      },
      Nt(Dn[o.type], Y[o.type].color),
      pe(` ${Y[o.type].name}   `, Y[o.type].color, !0),
      { icon: s1[o.g], style: { color: "#cbd5e1" } },
      pe(
        ` ${o1[o.g]}
`,
        "#cbd5e1",
      ),
      pe(
        `いりょく ${o.$ || "-"}   めいちゅう ${o.acc === null ? "-" : o.acc}   PP ${o.pp}
`,
        "#facc15",
      ),
      pe(
        (o.a || "") +
          `
`,
        "#e2e8f0",
      ),
    ];
  (n &&
    n !== t &&
    s.push(
      pe(
        `
いまの わざ：${F[n].name}（${Y[F[n].type].name} ${F[n].$ || "-"}）`,
        "#94a3b8",
      ),
    ),
    Ht(e, "RightInfoText", s));
}
function zh(e) {
  const t = T[e],
    n = ue(e),
    o = W(e),
    s = j[t.mon],
    a = o.owned[t.mon],
    r = n.z + Ee,
    i = mo(t.mon),
    c = Math.max(1, Math.ceil(i.length / Us));
  t.learnPage = Math.min(t.learnPage || 0, c - 1);
  const f = {};
  for (let u = 0; u < 4; u++) {
    const h = F[a.moves[u]];
    for (let m = 0; m < 3; m++)
      for (let y = 7; y <= 8; y++)
        f[u * 3 + m + "," + y] = u === t.slot && m !== 1 ? "Yellow Concrete" : Y[h.type].item;
    Le(e, "m" + u, (u === t.slot ? "▶ " : "") + h.name, [n.x + u * 3 + 1.5, n.y + 7.6, r]);
  }
  for (let u = 0; u < Us; u++) {
    const h = i[t.learnPage * Us + u],
      m = (u % 3) * 3,
      y = 5 - Math.floor(u / 3);
    if (!h) {
      Le(e, "l" + u, "");
      continue;
    }
    const d = F[h],
      w = a.moves.indexOf(h) >= 0;
    for (let x = 0; x < 3; x++) f[m + x + "," + y] = w ? "Gray Concrete" : Y[d.type].item;
    Le(e, "l" + u, w ? `${d.name}（おぼえている）` : `${d.name} ${d.$ || "-"}`, [
      n.x + m + 1.5,
      n.y + y + 0.15,
      r,
    ]);
  }
  (v1(e, f, c, 9, 11, r),
    gn(e, f),
    Le(e, "lp", `わざ ${t.learnPage + 1}/${c}`, [n.x - 2.8, n.y + 3.3, r]),
    Le(e, "lh", "うえの わくを えらんで、したの わざを クリック", [n.x + 6, n.y + 9.5, r]),
    Rh(e, t.learnHover || a.moves[t.slot], a.moves[t.slot]),
    Ht(e, "middleTextLower", [
      pe(`${s.name}  `, "#c4b5fd", !0),
      pe(
        `わざ${t.slot + 1}（${F[a.moves[t.slot]].name}）と いれかえる わざを えらんでね（ドラッグでも OK）　◀ ▶ ページ　X もどる`,
        "#e2e8f0",
      ),
    ]));
}
function Lh(e) {
  const t = T[e],
    n = ue(e),
    o = W(e),
    s = j[t.mon],
    a = o.owned[t.mon],
    r = n.z + Ee,
    i = {};
  (rt.forEach((h, m) => {
    const y = Sn[h],
      d = (m % 3) * 4,
      w = 8 - Math.floor(m / 3),
      x = h === a.nature ? "Purple Concrete" : y ? Oc[it.indexOf(y[0])] : "White Concrete";
    for (let C = 0; C < 4; C++) i[d + C + "," + w] = x;
    Le(e, "nt" + m, h, [n.x + d + 2, n.y + w + 0.15, r]);
  }),
    gn(e, i));
  const c = t.natHover || a.nature,
    f = Object.assign({}, a, { nature: c }),
    u = [
      {
        str:
          c +
          `
`,
        style: { color: "#fff", fontWeight: "bold", fontSize: "22px" },
      },
      pe(
        Tc(c) +
          `
`,
        "#facc15",
        !0,
      ),
    ];
  for (const h of it) {
    const m = Kn(s, h, a),
      y = Kn(s, h, f);
    (u.push(Nt(Qe[h].icon, Qe[h].color)),
      u.push(
        pe(
          ` ${Qe[h].name} ${y}${y > m ? "（＋" + (y - m) + "）" : y < m ? "（−" + (m - y) + "）" : ""}
`,
          y > m ? "#fca5a5" : y < m ? "#93c5fd" : "#fff",
        ),
      ));
  }
  (Ht(e, "RightInfoText", u),
    Ht(e, "middleTextLower", [
      pe(`${s.name}  `, "#c4b5fd", !0),
      pe(
        "せいかくを クリックで けってい（いろ ＝ あがる のうりょく、むらさき ＝ いまの せいかく）　X もどる",
        "#e2e8f0",
      ),
    ]));
}
function _h(e, t) {
  if ((Rs.test(e) || (t = Math.round(t * 1.8)), e.length <= t)) return [e, ""];
  let n = -1;
  for (let o = 0; o < e.length - 1; o++)
    "、。 \
　）,.".indexOf(e[o]) >= 0 &&
      (n < 0 || Math.abs(o + 1 - e.length / 2) < Math.abs(n - e.length / 2)) &&
      (n = o + 1);
  return (
    (n < 0 || n > t + 4) && (n = Math.ceil(e.length / 2)),
    [e.slice(0, n).trim(), e.slice(n).trim()]
  );
}
function Eh(e) {
  const t = T[e],
    n = ue(e),
    o = W(e),
    s = j[t.mon],
    a = o.owned[t.mon],
    r = n.z + Ee,
    i = s.se,
    c = {};
  for (let m = 0; m < 3; m++) {
    const y = i[m],
      d = 8 - m * 3,
      w = y && _e[y],
      x = y === a.ability;
    for (let v = 0; v < 12; v++)
      for (let P = 0; P < 3; P++)
        c[v + "," + (d - P)] = w
          ? P === 0
            ? x
              ? "Purple Concrete"
              : "Magenta Concrete"
            : x
              ? "Light Blue Concrete"
              : "White Concrete"
          : "Gray Concrete";
    const C = w ? _h(R(e, w.a), 24) : ["", ""];
    (Le(
      e,
      "ab" + m,
      w ? `${x ? "▶ " : ""}${R(e, w.name)}${x ? R(e, "（いまの とくせい）") : ""}` : "",
      [n.x + 6, n.y + d + 0.15, r],
    ),
      Le(e, "ad" + m, C[0], [n.x + 6, n.y + d - 1 + 0.15, r]),
      Le(e, "ae" + m, C[1], [n.x + 6, n.y + d - 2 + 0.15, r]));
  }
  gn(e, c);
  const f = t.abilHover || a.ability,
    u = [
      {
        str: `${s.name}の とくせい
`,
        style: { color: "#fff", fontWeight: "bold", fontSize: "22px" },
      },
    ];
  for (const m of i) {
    const y = _e[m],
      d = m === f;
    (u.push({
      str: `${m === a.ability ? "▶" : "・"}${y.name}${m === a.ability ? "（いま）" : ""}
`,
      style: {
        color: d ? "#facc15" : y.color || "#fff",
        fontWeight: "bold",
        fontSize: d ? "20px" : "17px",
      },
    }),
      u.push({
        str: `${y.a}
`,
        style: { color: d ? "#fff" : "#a1a1aa", fontSize: d ? "16px" : "14px" },
      }));
  }
  (i.length < 2 &&
    u.push(
      pe(
        `（この ブロモンの とくせいは 1つだけ）
`,
        "#94a3b8",
      ),
    ),
    Ht(e, "RightInfoText", u));
  const h = _e[f];
  Ht(e, "middleTextLower", [
    pe(`${h.name}  `, "#facc15", !0),
    pe(
      `${h.a}
`,
      "#fff",
    ),
    pe("とくせいを クリックで けってい（むらさき ＝ いまの とくせい）　X もどる", "#cbd5e1"),
  ]);
}
function Fh(e) {
  if (e.trainSub === "moves")
    return { x0: (e.slot || 0) * 3, x1: (e.slot || 0) * 3 + 2, y0: 7, y1: 8 };
  if (e.trainSub === "ability") {
    const n = e.abilHover ? j[e.mon].se.indexOf(e.abilHover) : -1;
    return n >= 0 ? { x0: 0, x1: 11, y0: 6 - n * 3, y1: 8 - n * 3 } : null;
  }
  const t = e.natHover ? rt.indexOf(e.natHover) : -1;
  return t >= 0
    ? { x0: (t % 3) * 4, x1: (t % 3) * 4 + 3, y0: 8 - Math.floor(t / 3), y1: 8 - Math.floor(t / 3) }
    : null;
}
function jh(e) {
  const t = T[e];
  if (t.trainSub === "moves") return zh(e);
  if (t.trainSub === "nature") return Lh(e);
  if (t.trainSub === "ability") return Eh(e);
  const n = T[e],
    o = ue(e),
    s = W(e),
    a = j[n.mon],
    r = s.owned[n.mon],
    i = Sn[r.nature],
    c = {};
  for (let f = 0; f < 6; f++) {
    const u = it[f],
      h = 8 - f,
      m = Kn(a, u, r),
      y = Kn(a, u, Object.assign({}, r, { sp: Object.assign({}, r.sp, { [u]: 0 }) })),
      d = Math.max(1, Math.min(11, Math.round((m / 230) * 11))),
      w = Math.max(1, Math.min(d, Math.round((y / 230) * 11)));
    c["0," + h] = n.row === f ? "Yellow Concrete" : "Gray Concrete";
    for (let C = 1; C <= d; C++) c[C + "," + h] = C <= w ? Oc[f] : "Lime Concrete";
    const x = i ? (i[0] === u ? "↑" : i[1] === u ? "↓" : "") : "";
    Le(e, "s" + f, `${Qe[u].name}${x} ${m}（${r.sp[u] || 0}）`, [
      o.x - 1.8,
      o.y + h + 0.1,
      o.z + Ee,
    ]);
  }
  for (let f = 0; f < 4; f++) {
    const u = F[r.moves[f]];
    for (let h = 0; h < 3; h++)
      for (let m = 0; m <= 1; m++)
        c[f * 3 + h + "," + m] =
          n.row === zn && (h === 0 || h === 2) ? "Yellow Concrete" : Y[u.type].item;
    Le(e, "m" + f, u.name, [o.x + f * 3 + 1.5, o.y + 1.1, o.z + Ee]);
  }
  for (let f = 0; f < 12; f++)
    c[f + ",2"] =
      f < 6
        ? n.row === Ln
          ? "Yellow Concrete"
          : "Pink Concrete"
        : n.row === Ls
          ? "Yellow Concrete"
          : "Magenta Concrete";
  (gn(e, c),
    Le(e, "n", `せいかく ${r.nature}`, [o.x + 3, o.y + 2.15, o.z + Ee]),
    Le(e, "a", `とくせい ${_e[r.ability].name}`, [o.x + 9, o.y + 2.15, o.z + Ee]),
    Le(e, "h", "クリック：バー ＋／ひだりはし・みぎクリック −", [o.x + 6, o.y + 9.5, o.z + Ee]),
    Ht(e, "middleTextLower", [
      pe(`${a.name}  `, "#c4b5fd", !0),
      pe(
        "マウスで えらんで クリック　わざの パネル ＝ わざを かえる　K L ブロモン　X もどる",
        "#e2e8f0",
      ),
    ]));
}
function Nh(e, t) {
  if (ie[e]) return;
  if (t === "watch_stop") {
    io(e);
    return;
  }
  if (t === "go_home") {
    Lo[e] || Wa(e);
    return;
  }
  if ($h(e, t)) return;
  const n = T[e];
  if (!(!n || !n.ct)) {
    if (t === "back") {
      if ((ii(e), ze(e), G(e, S.close, 1), T[e] && T[e].homeReturn)) {
        ui(e);
        return;
      }
      Rn(e, "base");
      return;
    }
    if (t === "prevmon" || t === "nextmon") {
      h1(e, t === "prevmon" ? -1 : 1);
      return;
    }
    t === "edit" && (G(e, S.click, 1.2), ci(e));
  }
}
