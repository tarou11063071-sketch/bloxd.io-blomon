// 13_matchmaking_session.js — プレイヤーDB・マッチング・パーティ/ルール検証・バトル開始
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function q0(e, t, n) {
  const o = e.bmenu && e.bmenu[t];
  o &&
    ((e.bmenu[t] = null),
    p(() => z(o.pid, "customButtons", [])),
    Bo(o.pid),
    n || Zf(e, o.pid, t),
    e.bmenu.some((s) => s && s.kind !== "preview") || R0(e, !1),
    (e.pe = !0));
}
function eu(e) {
  for (const t of [0, 1]) {
    q0(e, t, !0);
    const n = ve(e, t);
    n && Bo(n);
  }
}
function tu(e) {
  const t = p(() => api.getPlayerDbValue(e, "bromon_ui_cfg3"));
  if (
    typeof t ==
    "st\
ring"
  ) {
    const n = t.split(",").map(Number);
    n.length === 3 &&
      n.every(Number.isFinite) &&
      ((ut.boxDy = n[0]), (ut.lblDy = n[1]), (ut.txt = n[2]));
  }
}
function nu(e, t) {
  const n = { box: "boxDy", lbl: "lblDy", txt: "txt" }[t[1]],
    o = Number(t[2]);
  (n &&
    Number.isFinite(o) &&
    ((ut[n] = o),
    p(() => api.setPlayerDbValue(e, "bromon_ui_cfg3", [ut.boxDy, ut.lblDy, ut.txt].join(",")))),
    ee(
      e,
      `UI：box ${ut.boxDy}  lbl ${ut.lblDy}  txt ${ut.txt}（/ui box 0.5 ・ /ui \
lbl 0.43 ・ /ui txt 1.2）`,
      { color: "#facc15" },
    ));
  for (const s in ie) {
    const a = ie[s];
    if (a.bmenu) for (const r of [0, 1]) a.bmenu[r] && (Bo(a.bmenu[r].pid), $s(a, r));
  }
}
const Os = "bromon_bug_out",
  Ts = "bromon_bug_inbox",
  W0 = "bromon_bug_seen",
  Do = [];
function Io(e, t, n) {
  const o = p(() => api.getPlayerDbValue(e, t));
  if (typeof o != "string") return n;
  try {
    const s = JSON.parse(o);
    return s === null || s === void 0 ? n : s;
  } catch (_) {
    return n;
  }
}
function Oa(e, t, n) {
  p(() => api.setPlayerDbValue(e, t, JSON.stringify(n)));
}
function ou() {
  return (p(() => api.getPlayerIds()) || []).find((e) => $n(e)) || null;
}
function ao(e, t, n) {
  p(() => api.sendMessage(e, t, oi({ color: n || "#e2e8f0" })));
}
function su(e) {
  const t = T[e];
  return ie[e] ? "バトル" : t && t.M ? "ホーム/" + (t.homeScreen || "home") : "ロビー";
}
function au(e) {
  return p(() => new Date(e + 9 * 36e5).toISOString().slice(5, 16).replace("T", " ")) || "";
}
function K0(e) {
  const t = T[e] || (T[e] = {});
  if (t.bugMode) {
    ((t.bugMode = !1), ee(e, "ほうこくを やめました", { color: "#94a3b8" }));
    return;
  }
  ((t.bugMode = !0),
    (t.bugModeAt = p(() => api.now()) || 0),
    ee(
      e,
      "ふぐあい ほうこく：おきたことを チャットに うって Enter（ほかの 人には 見えません）。やめるときは もういちど ボタン",
      { color: "#facc15" },
    ),
    p(() =>
      z(e, "middleTextLower", [
        { str: "ふぐあい ほうこく：", style: { color: "#facc15", fontWeight: "bold" } },
        {
          str: "チャットに ないようを うって Enter（ほかの 人には 見えません）",
          style: { color: "#fff" },
        },
      ]),
    ));
}
function Y0(e, t) {
  const n = T[e] || (T[e] = {});
  if (
    ((t = String(t || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 300)),
    t.length < 2)
  ) {
    ee(e, "みじかすぎます。もう すこし くわしく かいてね", { color: "#f87171" });
    return;
  }
  const o = p(() => api.now()) || 0;
  if (n.bugLast && o - n.bugLast < 2e4) {
    ee(e, "すこし まってから もういちど おくってね", { color: "#f87171" });
    return;
  }
  n.bugLast = o;
  const s = {
      id: o + "_" + Math.floor(Math.random() * 1e6),
      who: String(p(() => api.getEntityName(e)) || e),
      at: o,
      where: su(e),
      text: t,
    },
    a = Io(e, Os, []);
  (a.push(s),
    Oa(e, Os, a.slice(-20)),
    Do.push(s),
    V0(),
    ee(e, "ほうこく ありがとう！ かんりしゃに とどけました", {
      color:
        "#\
4ade80",
    }),
    n.M && p(() => z(e, "middleTextLower", "")));
}
function V0() {
  const e = ou();
  if (!e || !Do.length) return;
  const t = Io(e, Ts, []),
    n = {};
  for (const s of t) n[s.id] = 1;
  let o = 0;
  for (const s of Do) n[s.id] || (t.push(s), (n[s.id] = 1), o++);
  ((Do.length = 0), Oa(e, Ts, t.slice(-150)));
  for (const s of p(() => api.getPlayerIds()) || []) Io(s, Os, []).length && Oa(s, Os, []);
  o &&
    ao(
      e,
      `[ふぐあい ほうこく] あたらしく ${o}けん とどきました（/reports\
 で 見る）`,
      "#facc15",
    );
}
function ru(e) {
  for (const t of Io(e, Os, [])) t && t.id && !Do.some((n) => n.id === t.id) && Do.push(t);
  if ((V0(), $n(e))) {
    const t = Io(e, Ts, []),
      n = Number(p(() => api.getPlayerDbValue(e, W0)) || 0),
      o = t.filter((s) => s.at > n).length;
    t.length &&
      ao(
        e,
        `[ふぐあい ほうこく] ぜんぶで ${t.length}けん（みていない もの ${o}けん）。/reports で 見る`,
        "#facc15",
      );
  }
}
function iu(e, t) {
  const n = Io(e, Ts, []);
  if (t === "clear") {
    (Oa(e, Ts, []), ao(e, "[ふぐあい ほうこく] ぜんぶ けしました", "#94a3b8"));
    return;
  }
  if (!n.length) {
    ao(e, "[ふぐあい ほうこく] まだ ありません", "#94a3b8");
    return;
  }
  const o = 8,
    s = Math.ceil(n.length / o),
    a = Math.max(1, Math.min(s, Number(t) || 1)),
    r = n
      .slice()
      .reverse()
      .slice((a - 1) * o, a * o);
  (ao(
    e,
    `---- ふぐあい ほうこく ${a}/${s}ページ（ぜんぶで ${n.length}\
けん。あたらしい じゅん）----`,
    "#facc15",
  ),
    r.forEach((i, c) =>
      ao(
        e,
        `#${n.length - (a - 1) * o - c}  ${au(i.at)}  ${i.who}（${i.where}）：${i.text}`,
        c % 2 ? "#e2e8f0" : "#ffffff",
      ),
    ),
    a < s && ao(e, `つぎは /reports ${a + 1}　ぜんぶ けすなら /reports clear`, "#94a3b8"),
    p(() => api.setPlayerDbValue(e, W0, String(n[n.length - 1].at))));
}
function cu(e, t) {
  const n = ie[e];
  if (!n || !/^bm_\d$/.test(t)) return !1;
  kn(n);
  const o = qs(n, e);
  return (n.bmenu && n.bmenu[o] && J0(n, o, Number(t.slice(3))), !0);
}
function J0(e, t, n) {
  Tt(e, t, () => {
    if (e.oe === "preview") {
      (n < We && Li(e, n), wc(e, n));
      return;
    }
    if ((e.oe === "replace" || e.oe === "select") && n === 8) {
      ju(e);
      return;
    }
    if (n === 7) return evoTgl(e);
    if (e.oe === "replace") {
      (n === 4 || n === 5) && Ea(e, n - 4);
      return;
    }
    if (e.oe !== "select") return;
    if (e.A && dClick(e, n)) return;
    const o = e.pivotSel || (e.pivotSel = [null, null]);
    if (n >= 0 && n < 4) {
      ((e.sels[$] = n), vs(e, n));
      const s = e.Q[$].moves[n],
        a = s && F[s.id],
        r = Lt(e, $);
      if (a && a.pivot && s.pp > 0 && r.length >= 2 && o[$] !== n) {
        ((o[$] = n), p(() => api.playSound(Ve(e), S.ui, 0.7, 1.2)));
        return;
      }
      ((o[$] = null), _a(e, n, a && a.pivot && r.length === 1 ? r[0] : null));
    } else if (n === 4 || n === 5) {
      if (o[$] !== null && o[$] !== void 0) {
        const s = et(e, $)[n - 4];
        if (!s || s.he || s.hp <= 0) return;
        const a = o[$];
        ((o[$] = null), _a(e, a, s));
        return;
      }
      Ea(e, n - 4);
    }
  });
}
function lu() {
  const e = new Set();
  for (const t in ie) {
    const n = ie[t];
    if (!(e.has(n) || !n.bmenu)) {
      (e.add(n), kn(n));
      for (const o of [0, 1]) {
        const s = n.bmenu[o];
        if (!s) continue;
        if (
          (s.kind === "select"
            ? n.oe !== "select" || !!n.choice[o]
            : s.kind === "replace"
              ? n.oe !== "replace" || !n.replNeed[o] || !!n.repl[o]
              : n.oe !== "preview" || n.ready[o]) ||
          n.Me
        ) {
          q0(n, o);
          continue;
        }
        if (!s.P) continue;
        Ma(s.pid);
        let r = xa(s.pid);
        (r === null && (r = Tn(s.pid, On(s.pid))),
          r !== null && r !== s.hov
            ? ((s.hov = r), Tt(n, o, () => Li(n, r)), $s(n, o))
            : oe % 20 === 0 && $s(n, o));
      }
    }
  }
}
function fu(e) {
  e.oe === "select" && Lr(e, "select");
}
function Q0(e) {
  return e === 0
    ? ["こうかなし", "#94a3b8"]
    : e >= 2
      ? ["ばつぐん ×" + e, "#4ade80"]
      : e < 1
        ? ["いまひとつ ×" + e, "#f87171"]
        : ["ふつう", "#e2e8f0"];
}
function uu(e) {
  return e && !e.he && e.hp > 0;
}
function hu(e, t) {
  if (!uu(t))
    return [{ str: "あいての つぎの ブロモンは まだ わからない", style: { color: "#94a3b8" } }];
  const n = [
    {
      str: `${t.name}（${At(t)}）への わざ
`,
      style: { color: "#fc1" },
    },
  ];
  for (const o of e.moves) {
    const s = on(e, F[o.id]);
    if (s.g === "status") {
      n.push({
        str: `${s.name}  へんかわざ
`,
        style: { color: "#94a3b8" },
      });
      continue;
    }
    const a = Q0(He(s.type, t.G));
    n.push(
      { str: `${s.name}（${Y[s.type].name}）`, style: { color: "#fff" } },
      {
        str: `  ${a[0]}
`,
        style: { color: a[1] },
      },
    );
  }
  return (
    n.push({ str: "あいての タイプわざを うけると：", style: { color: "#cbd5e1" } }),
    t.G.forEach((o, s) => {
      const a = Q0(He(o, e.G));
      n.push(
        { str: `${s ? " / " : ""}${Y[o].name} `, style: { color: "#fff" } },
        {
          str: a[0],
          style: { color: a[1] === "#4ade80" ? "#f87171" : a[1] === "#f87171" ? "#4ade80" : a[1] },
        },
      );
    }),
    n
  );
}
function Z0(e) {
  return {
    X: p(() => api.getPosition(e)) || [0, 0, 0],
    walkingSpeed: p(() => api.getClientOption(e, "walkingSpeed")),
    runningSpeed: p(() => api.getClientOption(e, "runningSpeed")),
    jumpAmount: p(() => api.getClientOption(e, "jumpAmount")),
    canChange: p(() => api.getClientOption(e, "canChange")),
    invincible: p(() => api.getClientOption(e, "invincible")),
  };
}
function Ta(e, t, n) {
  Rn(e, "battle");
  const o = n.x + 0.5,
    s = n.z + 0.5;
  (p(() => api.setPosition(e, o, n.y, t === 0 ? s + 12 : s - 12)),
    p(() => z(e, "walkingSpeed", 0)),
    p(() => z(e, "runningSpeed", 0)),
    p(() => z(e, "jumpAmount", 0)),
    p(() => z(e, "canChange", !1)),
    p(() => z(e, "invincible", !0)),
    p(() => z(e, "forcedCameraDirection", null)),
    p(() => Ms(e)),
    wa(e, !1),
    p(() => z(e, "canSeeNametagsThroughWalls", !1)));
}
function _r(e, t, n, o, s) {
  return {
    pid: e,
    pid2: t || null,
    pvp: !!t,
    J: [n, o],
    Q: [null, null],
    oe: "build",
    Yt: [],
    cur: null,
    curT: 0,
    turn: 0,
    choice: [null, null],
    Me: !1,
    Fe: -1,
    level: "normal",
    plan: null,
    Ft: null,
    Xe: 0,
    pt: "C",
    mode: t ? "casual" : "npc",
    Rt: 0,
    clk: [
      { Ht: uc, on: !1, start: 0, Gt: 0 },
      { Ht: uc, on: !1, start: 0, Gt: 0 },
    ],
    sels: [0, 0],
    orders: [[], []],
    hovers: [0, 0],
    ready: [!1, !1],
    rn: [0, 0],
    replNeed: [!1, !1],
    repl: [null, null],
    pe: !0,
    message: "",
    spawnTries: 0,
    Jt: 0,
    Ge: [],
    Bt: {},
    Dt: [],
    shots: [],
    specs: [],
    He: [
      { rocks: !1, spikes: 0, Ge: [] },
      { rocks: !1, spikes: 0, Ge: [] },
    ],
    field: [
      { reflect: 0, light: 0, veil: 0, tail: 0, wish: null },
      { reflect: 0, light: 0, veil: 0, tail: 0, wish: null },
    ],
    trickRoom: 0,
    previewSpawned: !1,
    arena: s,
    saved: Z0(e),
    saved2: t ? Z0(t) : null,
  };
}
function Er(e, t, n, dbl) {
  if (ie[e]) {
    ee(e, "もう バトル中です。", { color: "#f87171" });
    return;
  }
  const o = W(e),
    s = jt(o),
    a = Ho(t);
  n = gt;
  const r = Cr(s, n);
  if (r) {
    (ee(e, `パーティが ルールに あっていません。${r}`, { color: "#f87171" }), ke(e, r, "#f87171"));
    return;
  }
  const i = Ys("npc");
  if (!i) {
    (ee(e, "いま CPU戦の バトル場が ぜんぶ つかわれています。すこし まってね。", {
      color: "#f87171",
    }),
      ke(e, "バトル場が いっぱいです", "#f87171"));
    return;
  }
  (Et(e, !0), _s(e, !0), Ws(i));
  const c = Za(o, 0),
    f = dbl ? dbTeam(a, c, n) : fc(a.id, c, n);
  (a.ev && !dbl && tc(f.team, a.ai), evoTeam(f.team, a, n));
  const u = _r(e, null, c, f.team, i);
  dbl && (dInit(u), (u.combo = f.combo || null));
  ((u.level = a.ai),
    (u.plan = f.plan),
    (u.Ft = a.id),
    (u.Xe = a.Xe),
    (u.pt = n),
    (i.b = u),
    (ie[e] = u),
    Ta(e, 0, i),
    ee(e, `${dbl ? "ダブルバトル " : ""}バトルじゅんび中...（CPUの つよさ：${a.name}  ${qe[n].name}）`, { color: "#facc15" }));
}
const ro = {
  W: "ランクマッチ",
  casual:
    "\
フリーマッチ",
  private: "フレンドたいせん",
};
function pu(e, t, n, o, dbl) {
  const s = [W(e), W(t)],
    a = gt,
    r = Za(s[0], 0),
    i = Za(s[1], 1);
  for (const f of [e, t]) _s(f, !0);
  Ws(o);
  const c = _r(e, t, r, i, o);
  dbl && dInit(c);
  ((c.mode = n),
    (c.pt = a),
    (c.names = [Ro(e), Ro(t)]),
    (c.titles = [achTitle(e), achTitle(t)]),
    (o.b = c),
    (ie[e] = c),
    (ie[t] = c),
    Ta(e, 0, o),
    Ta(t, 1, o));
  for (const f of [0, 1]) {
    const u = ve(c, f),
      h = 1 - f,
      m = n === "rank" ? `（${_t(s[h].rp || 0)}）` : "";
    p(() =>
      ee(
        u,
        `${ro[n]}${dbl ? "（ダブルバトル）" : ""}：${c.names[h]}${m} と たいせん！ あ\
なたは ${ls[f]}（${f === 0 ? "みなみ" : "きた"}がわ）  ${qe[a].name}`,
        { color: "#facc15" },
      ),
    );
  }
  (p(() => announceTitles(c)),
    X0(`${ro[n]}：${c.names[0]} vs ${c.names[1]} が はじまった！（かんせんできます）`));
}
function Ro(e) {
  return p(() => api.getEntityName(e)) || "プレイヤー";
}
function X0(e) {
  p(() => Cc(e, { color: "#a7f3d0" }));
}
const ec = [
    ["木", "#b45309"],
    ["石", "#a8a29e"],
    ["鉄", "#cbd5e1"],
    ["金", "#facc15"],
    ["ダイヤ", "#67e8f9"],
    ["ムーンオーブ", "#c4b5fd"],
  ],
  du = ["Ⅰ", "Ⅱ", "Ⅲ"];
function Bn(e) {
  return Math.max(0, Math.min(17, Math.floor((e || 0) / 100)));
}
function _t(e) {
  const t = Bn(e);
  return ec[Math.floor(t / 3)][0] + du[t % 3];
}
function mu(e) {
  return ec[Math.floor(Bn(e) / 3)][1];
}
const Se = {};
function zo(e, t, n, dbl) {
  if (ie[e]) {
    ke(e, "しあい中です", "#f87171");
    return;
  }
  const o = W(e),
    s = gt,
    a = Cr(jt(o), s);
  if (a) {
    ke(
      e,
      `パーティが ルールに あっていませ\
ん。${a}`,
      "#f87171",
    );
    return;
  }
  (io(e), (Se[e] = { mode: t, room: n || 0, since: api.now(), rp: o.rp || 0, pt: s, dbl: dbl ? 1 : 0 }));
  const r = t === "private" ? `（へや ${n}${dbl ? "・ダブル" : ""}）` : t === "rank" ? `（${_t(o.rp || 0)}）` : "";
  (ee(
    e,
    `${ro[t]}${r}の あいてを さがしています...（${qe[s].name}。やめるときは もういちど おす か /cancel）`,
    { color: "#a7f3d0" },
  ),
    Gt(e));
}
function Et(e, t) {
  Se[e] &&
    (delete Se[e],
    p(() => z(e, "middleTextTop", "")),
    t || ee(e, "マッチングを やめました。", { color: "#cbd5e1" }),
    Gt(e));
}
function gu() {
  const e = api.now(),
    t = Object.keys(Se).filter((n) => !ie[n]);
  for (const n of ["rank", "casual", "private"]) {
    const o = t.filter((s) => Se[s] && Se[s].mode === n).sort((s, a) => Se[s].since - Se[a].since);
    for (let s = 0; s < o.length; s++) {
      const a = o[s],
        r = Se[a];
      if (r)
        for (let i = s + 1; i < o.length; i++) {
          const c = o[i],
            f = Se[c];
          if (
            !f ||
            r.pt !== f.pt ||
            r.dbl !== f.dbl ||
            (n ===
              "priva\
te" &&
              r.room !== f.room)
          )
            continue;
          if (n === "rank") {
            const h = Math.min(e - r.since, e - f.since) / 1e3;
            if (Math.abs(r.rp - f.rp) > Math.min(600, 150 + h * 5)) continue;
          }
          const u = Ys(n);
          if (!u) {
            ((r.full = !0), (f.full = !0));
            break;
          }
          (delete Se[a], delete Se[c], pu(a, c, n, u, r.dbl));
          break;
        }
    }
  }
  for (const n of Object.keys(Se)) {
    const o = Se[n];
    !o || o.mode !== "rank" || ie[n] || e - o.since < yu || bu(n);
  }
}
const yu = 6e4,
  wu = [
    "kuro_neko22",
    "Yuuki0814",
    "mochimochi_3",
    "ShadowBlade_\
7",
    "harutoGG",
    "sora1129",
    "pixelfox",
    "Ren_bloxd",
    "tomato_kun",
    "nekomaru05",
    "AkiraX",
    "minty_09",
    "riku_san3",
    "BlockMaster88",
    "yuzu_pon",
    "kaito2011",
    "Luna_star",
    "dragonpie",
    "hayate77",
    "coco_pan",
    "takumi_zz",
    "MiraiX4",
    "snowyowl12",
    "onigiri_king",
    "Kenta_2010",
    "ruby_rabbit",
    "aoi_sky",
    "ZeroNova",
    "hinata_pop",
    "gamerYT_31",
    "shiro_wolf",
    "melon_soda8",
    "Kazu_kaze",
    "tsubasa_09",
  ];
function ku() {
  const e = {};
  for (const n of p(() => api.getPlayerIds()) || []) e[Ro(n)] = 1;
  const t = wu.filter((n) => !e[n]);
  return (
    t[Math.floor(Math.random() * t.length)] || "player" + (1e3 + Math.floor(Math.random() * 9e3))
  );
}
function bu(e) {
  const t = Ys("rank") || Ys("npc");
  if (!t) {
    Se[e] && (Se[e].full = !0);
    return;
  }
  const n = W(e),
    o = n.rp || 0,
    s = Ao[Math.min(Ao.length - 1, Math.floor(Bn(o) / 3))],
    a = Math.max(
      Math.floor(Bn(o) / 3) * 300,
      Math.min(Math.floor(Bn(o) / 3) * 300 + 299, o + Math.floor(Math.random() * 81) - 40),
    );
  (delete Se[e], p(() => z(e, "middleTextTop", "")), _s(e, !0), Ws(t));
  const r = Za(n, 0),
    i = fc(s.id, r, gt);
  (tc(i.team, s.ai), evoTeam(i.team, s, gt));
  const c = _r(e, null, r, i.team, t);
  ((c.level = s.ai === "weak" ? "normal" : s.ai),
    (c.plan = i.plan),
    (c.Ft = s.id),
    (c.Xe = Math.max(s.Xe, 0.05)),
    (c.pt = gt),
    (c.mode = "rank"),
    (c.bot = { name: ku(), rp: a }),
    (c.names = [Ro(e), c.bot.name]),
    (c.titles = [achTitle(e), null]),
    (c.botReadyAt = api.now() + 12e3 + Math.floor(Math.random() * 16e3)),
    (t.b = c),
    (ie[e] = c),
    Ta(e, 0, t),
    ee(
      e,
      `${ro.W}\
：${c.bot.name}（${_t(a)}） と たいせん！ あなたは ${ls[0]}（みなみがわ）  ${qe[gt].name}`,
      { color: "#facc15" },
    ),
    p(() => announceTitles(c)),
    X0(`${ro.W}：${c.names[0]} vs ${c.names[1]} が はじまった！（かんせんできます）`));
}
function tc(e, lv) {
  const t = {},
    n = (o) => {
      for (const s of o) if (ne[s] && !t[s]) return ((t[s] = 1), s);
      return null;
    };
  for (const o of e) {
    const s = " " + (o.setTags || "") + " ",
      a = (h) => s.indexOf(" " + h + " ") >= 0,
      r = o.moves.map((h) => F[h.id]),
      i = r.filter((h) => h.g === "physical").length,
      c = r.filter((h) => h.g === "special").length,
      f = r.filter((h) => h.g === "status").length;
    let u = [];
    (r.some((h) => h.ce === "moon") && u.push("moonstone"),
      r.some((h) => h.ce && h.ce !== "moon") && u.push("wxstone"),
      r.some((h) => h.screen === "reflect" || h.screen === "light" || h.screen === "veil") &&
        u.push("clay"),
      a("lead") && u.push("sash"),
      a("setup") &&
        u.push(
          "melon",
          "whiteherb",
          "\
mango",
        ),
      (a("bulky") || a("wall") || a("support")) &&
        u.push(f >= 2 ? "apple" : "vest", "helmet", "goldbar", "apple"),
      f === 0 && a("fast") && u.push(i >= c ? "scarf" : "specs"),
      f === 0 && u.push(i >= c ? "band" : "specs", "vest"),
      u.push(
        "lifeorb",
        "expert",
        "t_" + o.G[0],
        i >= c ? "muscle" : "wise",
        "coin",
        "quick",
        "boots",
        "sand",
      ),
      (o.item = n(u)));
  }
  // さいごに 覚醒アイテムを もたせる(つよい CPU ほど よく もつ。対応する種族だけ)
  evoGear(e, lv === "strong" ? 0.7 : lv === "weak" ? 0.15 : 0.4);
}
function Su() {
  const e = api.now();
  for (const t in Se) {
    const n = Se[t],
      o = za(e - n.since);
    p(() =>
      z(t, "middleTextTop", [
        {
          str: `${ro[n.mode]}${n.mode === "private" ? " へや" + n.room : ""}  あいてを さがしています... ${o}`,
          style: { color: "#a7f3d0" },
        },
        {
          str: n.full
            ? "  （バトル場が あくのを まっています）"
            : Ba() && e - n.since > 12e4
              ? "  （あいてが こないときは Lキーで もとの へやへ）"
              : "",
          style: { color: "#fca5a5" },
        },
      ]),
    );
  }
}
let Fr = null;
function nc() {
  if (Fr === null) {
    const e = p(() => api.getVariation());
    Fr = typeof e == "string" && e ? e : "default";
  }
  return Fr;
}
function Ba() {
  const e = nc();
  return /^rank[1-6]$/.test(e) ? "rank" : e === "casual" ? "casual" : null;
}
function vu(e) {
  return "rank" + (Math.floor(Bn(e) / 3) + 1);
}
function Mu(e, t) {
  return t === "rank" ? vu(W(e).rp || 0) : "casual";
}
function xu(e, t, dbl) {
  const n = W(e),
    o = Cr(jt(n), gt);
  if (o) {
    ke(e, `パーティが ルールに あっていません。${o}`, "#f87171");
    return;
  }
  const s = Mu(e, t);
  if (nc() === s) {
    (Et(e, !0), zo(e, t, 0, dbl));
    return;
  }
  (ze(e),
    p(() => api.setPlayerDbValue(e, "bromon_autoq", dbl ? "casual2" : t)),
    ee(
      e,
      t === "rank"
        ? `${_t(n.rp || 0)}の ランクマッチの へやへ いどうします…`
        : "フリーマッチの へやへ いどうします…",
      { color: "#a7f3d0" },
    ),
    Et(e, !0),
    il(e),
    p(() => (api.matchmakeToVariation(e, s), !0)) ||
      (p(() => api.setPlayerDbValue(e, "bromon_autoq", "")), zo(e, t, 0, dbl)));
}
function oc(e) {
  if (!Ba()) {
    ke(
      e,
      "いまは ふつ\
うの へやに います",
      "#94a3b8",
    );
    return;
  }
  if (ie[e]) {
    ke(e, "しあい中は もどれません", "#f87171");
    return;
  }
  (Et(e, !0),
    ze(e),
    ee(e, "もとの へやへ もどります…", { color: "#a7f3d0" }),
    p(() => api.setPlayerDbValue(e, "bromon_autoq", "")),
    il(e),
    p(() => api.matchmakeToVariation(e, "default")));
}
let Bs = 0;
function sc(e) {
  const t = String(p(() => api.getPlayerDbValue(e, "bromon_reg_seen")) || ""),
    n = t.match(/^([ABC])\|(\d+)$/);
  (n && Number(n[2]) > Bs && qe[n[1]] && ((gt = n[1]), (Bs = Number(n[2]))),
    Bs && p(() => api.setPlayerDbValue(e, "bromon_reg_seen", gt + "|" + Bs)));
}
function ac() {
  Bs = p(() => api.now()) || 1;
  for (const e of p(() => api.getPlayerIds()) || []) sc(e);
}
function rc(e) {
  return Ba()
    ? Rc.concat([
        {
          id: "h_lobby",
          icon: "fa-solid fa-house",
          keycode: "KeyL",
          description: "もとの へやに もどる",
        },
      ])
    : Rc;
}
function jr() {
  const e = [];
  for (const t of ts) t.b && !t.b.Me && e.push(t);
  return e;
}
function Nr(e) {
  const t = e.b;
  return `${e.i + 1}ばん ${xl[t.bot ? "rank" : e.kind]}：${Yn(t, 0)} vs ${Yn(t, 1)}`;
}
function ic(e, t) {
  if (ie[e]) {
    ke(e, "しあい中は かんせん できません", "#f87171");
    return;
  }
  if (!t || !t.b || t.b.Me) {
    ke(e, "その しあいは もう おわっています", "#f87171");
    return;
  }
  (io(e), p(() => z(e, "canSeeNametagsThroughWalls", !1)), Et(e, !0), _s(e, !0));
  const n = t.b;
  ((Lo[e] = { b: n, saved: p(() => api.getPosition(e)) || [0, 0, 0] }), n.specs.push(e));
  for (const s of n.Ge) p(() => api.setCantPickUpItem(e, s));
  if (n.kt) {
    (ra(e, n.kt), p(() => z(e, "cameraTint", e0(n))));
    for (const s of n.wxBodies || [])
      s.q === 1 && p(() => api.setOtherEntitySetting(e, s.id, "canSee", !1));
  }
  const o = Vu(t);
  (p(() => api.setPosition(e, o[0], o[1], o[2])),
    ee(e, `${Nr(t)} を かんせん中。やめるときは Xキー（/leave でも OK）`, { color: "#a7f3d0" }),
    p(() =>
      z(e, "customButtons", [
        {
          id: "watch_stop",
          icon: "fa-solid fa-door-open",
          keycode: "KeyX",
          description: "かんせんを やめる",
        },
      ]),
    ));
}
function io(e) {
  const t = Lo[e];
  t &&
    (delete Lo[e],
    (t.b.specs = t.b.specs.filter((n) => n !== e)),
    ra(e, null),
    p(() => z(e, "cameraTint", null)),
    p(() => z(e, "middleTextLower", "")),
    p(() => api.setPosition(e, t.saved[0], t.saved[1], t.saved[2])),
    Rn(e, "base"),
    p(() =>
      z(
        e,
        "canSeeNam\
etagsThroughWalls",
        !0,
      ),
    ),
    ui(e));
}
const Lo = {};
