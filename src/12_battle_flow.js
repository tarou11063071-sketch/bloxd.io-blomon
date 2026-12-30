// 12_battle_flow.js — バトル進行・入力受付・コマンド処理(Cs,Yf,Vf)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function vs(e, t) {
  const n = e.Q[$];
  if (t >= 4 && t <= 5) {
    const a = et(e, $)[t - 4];
    if (!a) return;
    const r = [
      { str: `${a.he ? "ひんし" : "こうたい"}：${a.name}  `, style: { color: "#fc1" } },
      {
        str: `${At(a)}  HP ${a.hp}/${a.F}  とくせい ${_e[a.ability].name}
`,
        style: { color: "#fff" },
      },
    ];
    ft(e, a.he ? r : r.concat(hu(a, e.Q[1 - $])));
    return;
  }
  if (t === 8) {
    ft(e, [
      { str: "こうさん：", style: { color: "#f87171" } },
      {
        str: "2かい つづけて クリックすると こうさんして まけに なります",
        style: { color: "#fff" },
      },
    ]);
    return;
  }
  if (!n.moves[e.sels[$]]) e.sels[$] = 0; // 技が 4つ ない子で 選択位置が はみ出しても こわれない
  if (!n.moves[e.sels[$]]) return;
  const o = F[n.moves[e.sels[$]].id],
    s = o.g === "physical" ? "ぶつり" : o.g === "special" ? "とくしゅ" : "へんか";
  ft(e, [
    { str: `${n.name}は どうする？  `, style: { color: "#fc1" } },
    {
      str: `${o.name}（${s} いりょく${o.$ || "-"} めいちゅう${o.acc === null ? "-" : o.acc}）
${o.a}`,
      style: { color: "#fff" },
    },
  ]);
}
function fn(e) {
  ((e.pe = !1),
    mt(e, (t, n) => {
      const o = e.bmenu && e.bmenu[n];
      p(() => z(t, "RightInfoText", o ? "" : zf(e)));
    }));
}
function ya(e) {
  if (e.Se === null) return;
  const t =
    e.q === 0 && !(e.bt && e.bt.pvp) ? `${Math.max(0, Math.round(e.Ye))}/${e.F}` : `${$o(e)}%`;
  p(() => api.setMobSetting(e.Se, "name", R(e.bt && e.bt.pid, `${e.name} Lv50  HP ${t}`)));
}
const Oo = 1.6,
  $r = {};
function wa(e, t) {
  (($r[e] = !t),
    p(() =>
      z(
        e,
        "\
useInventory",
        !!t,
      ),
    ));
}
function Ms(e) {
  if (!$r[e]) return api.clearInventory(e);
}
function A0(e, t) {
  if (!$r[e]) return api.setSelectedInventorySlotI(e, t);
}
const Lf = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "KeyF", "Digit8", "Digit9"];
function Wh(e, t) {
  const n = e.Q[$],
    o = [],
    s = (a, r, i) => o.push({ id: "bm_" + a, icon: r, keycode: Lf[a], description: i });
  if (
    (t === "select" &&
      n.moves.forEach((a, r) => {
        const i = F[a.id];
        s(r, Dn[i.type] || "fa-solid fa-circle", `${r + 1} ${i.name} ${a.pp}/${a.maxPp}`);
      }),
    t === "select" || t === "replace")
  ) {
    const a = et(e, $);
    for (let r = 0; r < 2; r++)
      a[r] && !a[r].he && s(4 + r, "fa-solid fa-right-left", `${5 + r} ${a[r].name}`);
    t === "select" && evoCan(e, n) && s(7, "fa-solid fa-gem", `8 ${EVK[evoOf(n).t]}`);
    s(8, "fa-solid fa-flag", "9 こうさん");
  }
  return (
    t === "preview" &&
      (e.J[$].forEach((a, r) => {
        const i = e.orders[$].indexOf(r);
        s(
          r,
          i >= 0 ? "fa-solid fa-circle-check" : Dn[a.G[0]] || "fa-solid fa-circle",
          `${r + 1} ${i >= 0 ? "［" + (i + 1) + "］" : ""}${a.name}`,
        );
      }),
      s(We, "fa-solid fa-check", `F せんしゅつ かんりょう（${e.orders[$].length}/${selN(e)}）`)),
    o
  );
}
const ut = { boxDy: 0, lblDy: 0.43, txt: 1 },
  _f = 290,
  H0 = 3.5,
  $0 = 4.6,
  To = 8.4,
  Ef = 2.4,
  O = {
    card: [62, 56, 182],
    cardHi: [96, 90, 226],
    sel: [96, 140, 18],
    selHi: [124, 172, 30],
    frame: [40, 36, 128],
    frameSel: [70, 110, 14],
    ne: [196, 36, 104],
    foeFrame: [132, 20, 70],
    glow: [128, 255, 236],
    navy: [20, 24, 58],
    navy2: [34, 38, 92],
    line: [96, 104, 196],
    good: [70, 140, 20],
    bad: [196, 92, 12],
    warn: [176, 132, 8],
    none: [44, 46, 84],
    move: [72, 56, 192],
    moveHi: [104, 150, 20],
    moveOff: [80, 80, 100],
    chip: [30, 26, 92],
    hpG: [96, 224, 112],
    hpY: [246, 206, 60],
    hpR: [238, 70, 70],
    track: [38, 40, 52],
    btn: [92, 82, 196],
    btnOk: [84, 140, 16],
    btnHi: [124, 178, 40],
    te: [196, 40, 56],
    redHi: [236, 84, 96],
    wait: [176, 62, 124],
  },
  de = "#ffffff",
  so = "#1a1d3a",
  be = "#e4e2ff",
  O0 = 1.12;
function T0(e) {
  return e >= 0.26 ? O0 : 1.06;
}
const B0 = 175,
  Or = {};
function ka(e) {
  if (typeof e != "string" || e[0] !== "#") return e;
  if (Or[e]) return Or[e];
  let t = e.slice(1);
  if (
    (t.length === 3 &&
      (t = t
        .split("")
        .map((r) => r + r)
        .join("")),
    t.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(t))
  )
    return e;
  const n = parseInt(t, 16),
    o = [(n >> 16) & 255, (n >> 8) & 255, n & 255],
    s = 0.299 * o[0] + 0.587 * o[1] + 0.114 * o[2];
  let a = e;
  if (s < B0) {
    const r = (B0 - s) / (255 - s);
    a =
      "#" +
      o
        .map((i) =>
          Math.round(i + (255 - i) * r)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("");
  }
  return (Or[e] = a);
}
function Tr(e) {
  return Array.isArray(e)
    ? e.map((t) => {
        if (!t || typeof t != "object") return t;
        if (typeof t.str == "string") {
          const n = Object.assign({}, t.style || {});
          return (
            n.color && (n.color = ka(n.color)),
            (n.fontWeight = "bold"),
            Object.assign({}, t, { style: n })
          );
        }
        return t.icon && t.style && t.style.color
          ? Object.assign({}, t, {
              style: Object.assign({}, t.style, { color: ka(t.style.color) }),
            })
          : t;
      })
    : e;
}
function D0(e) {
  const t = parseInt(String(e).replace("#", ""), 16);
  return [(t >> 16) & 255, (t >> 8) & 255, t & 255];
}
function I0(e) {
  return D0((Y[e] || Y.normal).color);
}
function Kh(e, t) {
  return e.map((n) => Math.round(n + (255 - n) * t));
}
function Br(e, t, n) {
  const o = Ir(Dr(t, e)),
    s = Ir([o[2], 0, -o[0]]),
    a = Ir(Ff(o, s));
  return { C: e, L: t, f: o, R: s, U: a, D: n || Ef };
}
function Dr(e, t) {
  return [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
}
function ba(e, t) {
  return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function Ff(e, t) {
  return [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
}
function Ir(e) {
  const t = Math.hypot(e[0], e[1], e[2]) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}
function Sa(e) {
  return e === 0 ? [V.x + 0.5, V.y, V.z + 5.5] : [V.x + 0.5, V.y, V.z - 4.5];
}
function jf(e, t) {
  const n = Sa(t),
    o = Sa(1 - t),
    s = Be(n, o),
    a = [s[2], 0, -s[0]],
    r = e.A ? g(g(n, D(s, -5.4)), g(D(a, 1.1), [0, 3.9, 0])) : g(g(n, D(s, -3.4)), g(D(a, 1.9), [0, 2.1, 0])),
    i = g(g(r, D(s, 10)), [0, e.A ? -2.5 : -0.95, 0]);
  return Br(r, i, 2.4);
}
function R0(e, t) {
  if (!!e.namesHidden !== t) {
    e.namesHidden = t;
    for (const n of act(e))
      n &&
        n.Se !== null &&
        n.Se !== void 0 &&
        (t ? p(() => api.setMobSetting(n.Se, "name", "")) : ya(n));
  }
}
function Nf(e, t) {
  const n = Sa(t),
    o = Sa(1 - t),
    s = Be(n, o),
    a = Zt();
  return Br(g(g(a, D(s, -12)), [0, 4.5, 0]), g(g(a, D(s, 8)), [0, 2.6, 0]));
}
function Rr(e, t, n, o) {
  const s = o / To;
  return g(g(e.C, D(e.f, o)), g(D(e.R, (t - H0) * s), D(e.U, (n - $0) * s)));
}
function xs(e) {
  return { P: e, w: {}, hits: [], figs: {} };
}
function N(e, t, n, o, s, a, r, i, c) {
  e.w[t] = { k: "b", x: n, y: o, w: s, h: a, c: r, d: e.P.D - (i || 0) * 0.02, sl: c };
}
function B(e, t, n, o, s, a) {
  const r = typeof s == "string" ? [{ str: s }] : s;
  e.w[t] = { k: "t", x: n, y: o, p: r, s: a || 0.3, d: e.P.D - 0.14 };
}
// UI部品: Bloxd.io 実在アイテムのアイコン(アイテム実体を表示。画面を閉じる/更新で必ず消去)
function uiIcon(e, t, n, o, s, a, dy) {
  s && (e.w[t] = { k: "i", x: n, y: o, item: s, size: a || 0.5, d: e.P.D - 0.14, dy: dy || 0 });
}
function Ps(e, t, n, o, s, a) {
  n && j[n] && (e.figs[t] = { k: n, x: o, y: s, h: a });
}
function ye(e, t, n, o, s, a) {
  e.hits.push({ sl: t, x0: n, x1: o, y0: s, y1: a });
}
function Yh(e) {
  return e.map((t) => t.str).join("");
}
const Gf = { "#1a1d3a": 1, "#1d5a10": 1, "#5a2a00": 1, "#3b4a12": 1 };
function Uf(e, t) {
  const n = t.d / To,
    o = t.s * _f * ut.txt * T0(t.s) * n;
  return {
    content: t.p.map((a) => ({
      str: R(e, a.str),
      style: {
        color: !a.c || Gf[a.c] ? de : ka(a.c),
        fontSize: Math.max(6, Math.round(o * (a.s || 1) * 10) / 10) + "px",
        fontWeight: "bold",
      },
    })),
    backgroundColor: "rgba(0,0,0,0)",
    minLighting: 1,
  };
}
const qf = { content: [], backgroundColor: "rgba(0,0,0,0)", minLighting: 1 };
function va(e) {
  const t = e.d / To,
    n = e.c;
  return {
    width: Math.max(0.01, e.w * t),
    height: Math.max(0.01, e.h * t),
    depth: 0.01,
    diffuseColor: [0, 0, 0],
    emissiveColor: n.map((o) => Math.round(o)),
    meshOffset: [0, 0, 0],
    hideDist: MB_HIDE,
  };
}
function Wf(e, t) {
  const n = t.d / To;
  if (t.k === "b") return Rr(e, t.x, t.y + ut.boxDy * t.h, t.d);
  if (t.k === "i") return g(Rr(e, t.x, t.y, t.d), [0, -0.2 + (t.dy || 0), 0]);
  const o = Rr(e, t.x, t.y, t.d);
  return g(o, [0, -(ut.lblDy + 0.6 * t.s * n * ut.txt), 0]);
}
function zr(e, t) {
  // 全員(あとから入る人も)に非表示 → 持ち主だけ表示。全員への指定で足りるので、1人ずつの指定は不要
  p(() => api.setTargetedPlayerSettingForEveryone(t, "canSee", !1, !0));
  p(() => api.setOtherEntitySetting(e, t, "canSee", !0));
}
function Cs(e, t) {
  const n = T[e] || (T[e] = {}),
    o = n.ui || { items: {}, figs: {} },
    s = o.items;
  mbOpen[e] = 1;
  for (const a in s) {
    const r = s[a],
      i = t.w[a];
    (!i || i.k !== r.k) && (z0(r), delete s[a]);
  }
  // メッシュ予算(12_0_mesh_budget): 部品を3段階に分けて作る
  //  core = ボタン・ボタンの文字・背景/パネル(必ず作る) / info = その他の文字(公平な取り分の範囲で)
  //  decor = 光る枠・ふちどり(1人の上限と部屋の予備40の範囲でだけ)。足りない分は空きができたら作り直す
  const mT = mbTiers(t.w),
    mOk = {};
  let mOwn = 0;
  for (const a in s) s[a].k !== "i" && mOwn++;
  const mOther = Math.max(0, (mbCnt[e] || 0) - mOwn);
  let mInfo = Math.max(0, mbFair() - mOther - mT.core.length),
    mDecR = Math.max(0, mbCap() - mOther - mT.core.length - mT.info.length),
    mShort = 0;
  for (const a of mT.core) mOk[a] = 1;
  for (const a of mT.info) mInfo > 0 ? ((mOk[a] = 1), mInfo--) : mShort++;
  for (const a of mT.dec) s[a] && mDecR > 0 && ((mOk[a] = 2), mDecR--);
  for (const a of mT.dec) mOk[a] || (mDecR > 0 && mbDecorOk() ? ((mOk[a] = 2), mDecR--) : mShort++);
  for (const a in s) s[a].k !== "i" && !mOk[a] && (z0(s[a]), delete s[a]);
  ((o.short = mShort), (o.fail = 0), (o.scene = t), (o.dec = 0));
  for (const a of mT.order) {
    const r = t.w[a];
    if (r.k !== "i" && !mOk[a]) continue;
    let i = s[a];
    const
      c = Wf(t.P, r),
      f = c.map((u) => u.toFixed(3)).join(",");
    if (r.k === "i") {
      const u = r.item + "|" + r.size;
      if (i && (i.sig !== u || api.now() - i.t0 > 24e4)) (z0(i), delete s[a], (i = null));
      if (!i) {
        const h = p(() =>
          api.createItemDrop(c[0], c[1], c[2], r.item, 1, !1, {}, 29e4, null, {
            doPhysics: !1,
            size: r.size,
          }),
        );
        if (h == null) continue;
        (Ic(h), zr(e, h), (s[a] = { k: "i", id: h, sig: u, X: f, t0: api.now() }));
        continue;
      }
      i.X !== f && (p(() => api.setPosition(i.id, c[0], c[1], c[2])), (i.X = f));
    } else if (r.k === "b") {
      const u = JSON.stringify(va(r));
      if (!i) {
        const hd = mOk[a] === 2;
        let h = mbMesh(e, "Box", va(r), "", null, hd);
        if ((h == null && !hd && (h = mbMesh(e, "Box", va(r), " ", null, !1)), h == null)) {
          hd ? o.short++ : o.fail++;
          continue;
        }
        (p(() => api.setPosition(h, c[0], c[1], c[2])),
          zr(e, h),
          p(() => api.setOtherEntitySetting(e, h, "nameTagInfo", qf)),
          r.sl !== void 0 &&
            (p(() => api.setOtherEntitySetting(e, h, "interactable", !0)),
            p(() => api.setOtherEntitySetting(e, h, "interactionPrompt", ""))),
          (s[a] = { k: "b", id: h, sig: u, X: f, sl: r.sl, dc: hd }),
          hd && o.dec++);
        continue;
      }
      i.dc && o.dec++;
      ((i.sl = r.sl),
        i.sig !== u && (p(() => api.updateMeshEntity(i.id, "Box", va(r))), (i.sig = u)),
        i.X !== f && (p(() => api.setPosition(i.id, c[0], c[1], c[2])), (i.X = f)));
    } else {
      const u = Uf(e, r),
        h = JSON.stringify(u);
      if (!i) {
        const m = mbMesh(e, "BloxdBlock", { blockName: "Glass", size: 0.001 }, " ", null, !1);
        if (m == null) {
          o.fail++;
          continue;
        }
        (p(() => api.setPosition(m, c[0], c[1], c[2])),
          zr(e, m),
          p(() => api.setOtherEntitySetting(e, m, "nameTagInfo", u)),
          (s[a] = { k: "t", id: m, isig: h, X: f }));
        continue;
      }
      (i.isig !== h &&
        (p(() => api.setOtherEntitySetting(e, i.id, "nameTagInfo", u)), (i.isig = h)),
        i.X !== f && (p(() => api.setPosition(i.id, c[0], c[1], c[2])), (i.X = f)));
    }
  }
  ((o.P = t.P), (o.hits = t.hits), (o.figWant = t.figs), (n.ui = o), _0(e));
}
function z0(e) {
  e &&
    e.id !== null &&
    e.id !== void 0 &&
    (e.k === "i" ? p(() => api.deleteItemDrop(e.id)) : mbDel(e.id));
}
function Bo(e) {
  const t = T[e];
  if (!(!t || !t.ui)) {
    for (const n in t.ui.items) z0(t.ui.items[n]);
    for (const n in t.ui.figs) L0(e, n);
    t.ui = null;
  }
  delete mbOpen[e];
}
function L0(e, t) {
  const n = T[e],
    o = n && n.ui && n.ui.figs[t];
  o &&
    (o.id !== null && o.id !== void 0 && (delete Ue[o.id], p(() => api.despawnMob(o.id))),
    delete n.ui.figs[t]);
}
function Kf(e) {
  const t = j[e];
  return Math.max(0.4, t.I, (t._ || 0.8) * 1.15);
}
function _0(e) {
  const t = T[e],
    n = t && t.ui;
  if (!n) return;
  const o = n.figWant || {},
    s = n.P,
    a = Math.atan2(-s.f[0], -s.f[2]);
  for (const i in n.figs) {
    const c = n.figs[i],
      f = o[i];
    (!f || f.k !== c.k) && L0(e, i);
  }
  let r = 0;
  for (const i in o) {
    const c = o[i],
      f = n.figs[i],
      u = s.D - 0.25,
      h = u / To,
      m = Rr(s, c.x, c.y, u),
      y = (c.h * h) / Kf(c.k);
    if (f) {
      ((f.p = m),
        (f.yaw = a),
        Math.abs(f.s - y) > 0.001 &&
          f.id !== null &&
          ((f.s = y), p(() => api.setLifeformScale(f.id, y))));
      continue;
    }
    if (r >= 3) continue;
    r++;
    const d = j[c.k],
      w = p(() =>
        ys(
          d.fe,
          m[0],
          m[1],
          m[2],
          d.mt ? { playSoundOnSpawn: !1, variation: d.mt.toLowerCase() } : { playSoundOnSpawn: !1 },
        ),
      );
    if (w == null) {
      n.figs[i] = { id: null, k: c.k, p: m, s: y, yaw: a };
      continue;
    }
    ((Ue[w] = e),
      zr(e, w),
      p(() => api.setOtherEntitySetting(e, w, "lockHeadToBody", !0)),
      p(() => api.setMobAiState(w, "disabled", {}, { hold: !0 })),
      p(() => api.setMobSetting(w, "baseWalkingSpeed", 0)),
      p(() => api.setMobSetting(w, "attackDamage", 0)),
      p(() => api.setMobSetting(w, "knockbackReceivedMultiplier", 0)),
      p(() => api.setLifeformScale(w, y)),
      p(() => api.setEntityHeading(w, a + bn)),
      (n.figs[i] = { id: w, k: c.k, p: m, s: y, yaw: a }));
  }
}
function Ma(e) {
  const t = T[e],
    n = t && t.ui;
  if (n) {
    n.figWant && Object.keys(n.figWant).some((o) => !n.figs[o]) && _0(e);
    for (const o in n.figs) {
      const s = n.figs[o];
      s.id === null ||
        s.id === void 0 ||
        // 重力で落ちないよう、位置と速度0は毎 tick 送る(間引くと上下に落ちて見える)
        (p(() => api.setPosition(s.id, s.p[0], s.p[1], s.p[2])),
        p(() => api.setVelocity(s.id, 0, 0, 0)),
        oe % 10 === 0 &&
          (p(() => api.setEntityHeading(s.id, s.yaw + bn)),
          p(() => api.setEntityRotation(s.id, 0, s.yaw + bn, 0))));
    }
  }
}
function On(e) {
  const t = T[e],
    n = t && t.ui;
  if (!n || !n.P) return null;
  const o = p(() => api.getPlayerFacingInfo(e));
  if (!o || !o.dir) return null;
  const s = n.P,
    a = Array.isArray(o.camPos) ? o.camPos : s.C,
    r = g(s.C, D(s.f, s.D)),
    i = ba(o.dir, s.f);
  if (i <= 1e-4) return null;
  const c = g(a, D(o.dir, ba(Dr(r, a), s.f) / i)),
    f = Dr(c, r),
    u = s.D / To;
  return { x: H0 + ba(f, s.R) / u, y: $0 + ba(f, s.U) / u };
}
function Tn(e, t) {
  const n = T[e],
    o = n && n.ui;
  if (!o || !t) return null;
  for (const s of o.hits) if (t.x >= s.x0 && t.x <= s.x1 && t.y >= s.y0 && t.y <= s.y1) return s.sl;
  return null;
}
function xa(e) {
  const t = p(() => api.getPlayerTargetInfo(e));
  if (!t) return null;
  const n = t.targetEId !== void 0 ? t.targetEId : t.eId !== void 0 ? t.eId : t.entityId;
  return As(e, n);
}
function As(e, t) {
  const n = T[e],
    o = n && n.ui;
  if (!o || t === null || t === void 0) return null;
  for (const s in o.items) {
    const a = o.items[s];
    if (a.id === t && a.sl !== void 0) return a.sl;
  }
  return null;
}
function E0(e, t, n, o, s, a, r) {
  const i = Math.max(0, n.Ye) / n.F,
    c = s - o,
    f = n.hp > 0 ? Math.max(0.05, c * i) : 0;
  (N(e, t + "k", (o + s) / 2, a, c, r, O.track, 3),
    f > 0 && N(e, t + "f", o + f / 2, a, f, r * 0.8, i > 0.5 ? O.hpG : i > 0.2 ? O.hpY : O.hpR, 4));
}
function Vh(e, t, n, o, s, a) {
  n.J[o].forEach((r, i) =>
    N(e, t + i, s + i * 0.32, a, 0.22, 0.22, r.he ? [70, 70, 90] : [250, 250, 250], 4),
  );
}
function Pa(e) {
  return e.map((t) => ({ str: "■", c: (Y[t] || Y.normal).color })).concat([{ str: " " }]);
}
function F0(e, t) {
  return [{ str: "  " }].concat(
    e.J[t].map((n) => ({ str: "●", c: n.he ? "#555a70" : "#ffffff", s: 0.8 })),
  );
}
function Ca(e) {
  return e.status ? `  ${ns[e.status] || ""}` : "";
}
const Aa = -4.7,
  Hs = 1.5,
  Ha = 8.5,
  un = 12.3;
function j0(e) {
  return 8.4 - e * 1.08;
}
function Yf(e, t, n, o) {
  const s = ve(t, n),
    a = t.J[n],
    r = t.J[1 - n],
    i = t.orders[n],
    c = t.ready[n],
    f = o >= 0 && o < a.length ? o : t.hovers[n] >= 0 ? t.hovers[n] : 0,
    u = a[f],
    h = (Aa + Hs) / 2,
    m = Hs - Aa,
    y = (Ha + un) / 2,
    d = un - Ha;
  if (
    (N(e, "nA", h, 9.55, m, 0.56, O.navy, 1),
    B(
      e,
      "nAt",
      h,
      9.55,
      nameSegs(Ro(s), titleOf(t, n)),
      ae((titleOf(t, n) ? "「」 " + R(s, titleOf(t, n)) : "") + Ro(s), 0.32, m * 1.5),
    ),
    N(e, "nB", (7.5 + un) / 2, 9.55, un - 7.5, 0.56, O.navy, 1),
    B(
      e,
      "nBt",
      (7.5 + un) / 2,
      9.55,
      nameSegs(Yn(t, 1 - n), titleOf(t, 1 - n)),
      ae(
        (titleOf(t, 1 - n) ? "「」 " + R(s, titleOf(t, 1 - n)) : "") + Yn(t, 1 - n),
        0.32,
        (un - 7.5) * 1.5,
      ),
    ),
    a.forEach((_, K) => {
      const le = j0(K),
        fe = i.indexOf(K),
        at = o === K,
        Vt = fe >= 0;
      at && N(e, "pg", h, le, m + 0.18, 1.04, O.glow, 0);
      const es = Vt ? (at ? O.selHi : O.sel) : at ? O.cardHi : O.card;
      (N(e, "pc" + K, h, le, m, 0.9, es, 1, K),
        B(
          e,
          "pn" + K,
          -2,
          le - 0.02,
          (Vt ? [{ str: fe + 1 + "  ", c: "#facc15", s: 1.25 }] : []).concat(Pa(_.G), [
            { str: _.name, b: 1 },
          ]),
          ae(_.name + "■■ 1 ", 0.34, 9),
        ),
        Ps(e, "f" + K, _.key, Hs - 0.55, le - 0.36, 0.72),
        ye(e, K, Aa, Hs, le - 0.5, le + 0.5));
    }),
    r.forEach((_, K) => {
      const le = j0(K),
        fe = u ? Eo(u, _) : 0;
      N(e, "fc" + K, y, le, d, 0.9, O.ne, 1);
      const at =
          fe > 0
            ? [
                {
                  str: "▲ ",
                  b: 1,
                  c: "#8\
6efac",
                  s: 1.2,
                },
              ]
            : fe < 0
              ? [{ str: "▼ ", b: 1, c: "#fdba74", s: 1.2 }]
              : [{ str: "－ ", c: "#d1d5db", s: 1.2 }],
        Vt = i.length > 0 && i.every((Wn) => a[Wn] && Eo(a[Wn], _) < 0),
        es = (Ha + 1.1 + un) / 2;
      (B(e, "fn" + K, es, le + 0.14, [{ str: _.name, b: 1 }], ae(_.name, 0.32, 6)),
        B(
          e,
          "fm" + K,
          es,
          le - 0.25,
          (Vt ? [{ str: "!  ", b: 1, c: "#facc15" }] : []).concat(
            at,
            [
              {
                str: fe > 0 ? "ゆうり" : fe < 0 ? "ふり" : "ごかく",
                b: 1,
                c: fe > 0 ? "#86efac" : fe < 0 ? "#fdba74" : "#d1d5db",
              },
              { str: "   " },
            ],
            [].concat(..._.G.map((Wn) => [{ str: Y[Wn].name, b: 1, c: "#f9fafb" }, { str: " " }])),
          ),
          ae(
            (Vt ? "!  " : "") + "▲ ごかく   " + _.G.map((Wn) => Y[Wn].name + " ").join(""),
            0.22,
            10,
          ),
        ),
        Ps(e, "g" + K, _.key, Ha + 0.5, le - 0.36, 0.72));
    }),
    N(e, "hB", 4.4, 8.55, 5, 1.3, O.navy, 1),
    B(
      e,
      "h1",
      4.4,
      8.85,
      [{ str: "たたかう ブロモンを", b: 1 }],
      ae(R(ve(t, n), "たたかう ブロモンを"), 0.33, 13.5),
    ),
    B(
      e,
      "h2",
      4.4,
      8.25,
      [{ str: t.A ? "4たい（さいしょの 2たいが せんぱつ）" : `${Ke}たい えらんでください`, b: 1 }],
      ae(R(ve(t, n), t.A ? "4たい（さいしょの 2たいが せんぱつ）" : `${Ke}たい えらんでください`), 0.33, 13.5),
    ),
    N(e, "lg2", 4.4, 6.25, 4.88, 2.58, O.navy, 1),
    [
      [0, "▲", "#86efac", "じぶんが ゆうりな あいて"],
      [0, "▼", "#fdba74", "じぶんが ふりな あいて"],
      [0, "!", "#facc15", "えらんだ みんなが ふりな あいて"],
    ].forEach((_, K) => {
      const le = 7.1 - K * 0.82;
      B(
        e,
        "lt" + K,
        4.4,
        le - 0.02,
        [
          { str: _[1] + "  ", b: 1, c: _[2], s: 1.4 },
          { str: _[3], b: 1 },
        ],
        ae("■  " + R(ve(t, n), _[3]), 0.24, 17.5),
      );
    }),
    u && N(e, "lhB", 4.4, 4.55, 4.88, 0.46, O.navy, 1),
    B(
      e,
      "lh",
      4.4,
      4.55,
      [{ str: u ? `${u.name} から 見た あいしょう` : "", c: "#e0e7ff", b: 1 }],
      u ? ae(R(ve(t, n), `${u.name} から 見た あいしょう`), 0.27, 17) : 0.27,
    ),
    u)
  ) {
    const _ = u.Ie,
      K = [
        ["HP", _.hp, [120, 220, 110]],
        ["こうげき", _.atk, [245, 140, 70]],
        ["ぼうぎょ", _.def, [245, 205, 70]],
        ["とくこう", _.spa, [100, 160, 245]],
        ["とくぼう", _.spd, [120, 205, 160]],
        ["すばやさ", _.spe, [240, 120, 190]],
      ];
    (N(e, "iB", 4.4, 2.22, 4.88, 3.44, O.navy, 1),
      u.item &&
        ne[u.item] &&
        B(
          e,
          "iI",
          4.4,
          0.72,
          [
            { str: "もちもの  ", b: 1, c: be, s: 0.9 },
            { str: ne[u.item].name, b: 1, c: "#a7f3d0" },
          ],
          ae("もちもの  " + ne[u.item].name, 0.23, 15),
        ),
      B(
        e,
        "iN",
        4.4,
        3.62,
        [{ str: `${u.name}（${At(u)}）`, b: 1, c: "#facc15" }],
        ae(u.name + At(u) + "（）", 0.3, 12.5),
      ),
      K.forEach((le, fe) => {
        const at = 3.07 - fe * 0.4,
          Vt = Math.max(0.06, Math.min(1, le[1] / 220) * 2.5);
        (B(
          e,
          "iL" + fe,
          3.15,
          at - 0.02,
          [
            { str: le[0] + "  ", b: 1, c: be, s: 0.9 },
            { str: String(le[1]), b: 1 },
          ],
          0.25,
        ),
          N(e, "iR" + fe, 4.3 + Vt / 2, at, Vt, 0.2, le[2], 2));
      }));
  }
  const x = i.length,
    NEED = Math.min(selN(t), a.length),
    C = x >= NEED;
  (N(e, "ok", h, 1.55, m, 1, c ? O.none : !C ? O.moveOff : o === We ? O.btnHi : O.btnOk, 1, We),
    B(
      e,
      "okt",
      h,
      1.55,
      [
        {
          str: c
            ? "けってい ずみ"
            : C
              ? `${x}/${NEED}  これで けってい！`
              : `${x}/${NEED}  あと ${NEED - x}たい えらんでね`,
          b: 1,
          c: c ? be : so,
        },
      ],
      0.33,
    ),
    ye(e, We, Aa, Hs, 1.05, 2.05));
  const P = t.pvp ? !!t.ready[1 - n] : t.bot ? api.now() >= (t.botReadyAt || 0) : !1;
  (N(e, "st", (7.5 + un) / 2, 1.55, un - 7.5, 0.8, Xe(t) && P ? O.btnOk : O.wait, 1),
    B(
      e,
      "stt",
      (7.5 + un) / 2,
      1.55,
      [
        {
          str: Xe(t) ? (P ? "あいて：けってい ずみ" : "あいて：えらんでいる…") : "CPU：じゅんび OK",
          b: 1,
          c: so,
        },
      ],
      0.3,
    ));
}
const Pe = 7,
  Re = 12.4;
function hn(e, t, n) {
  Rs.test(e) || (t = Math.round(t * 1.8));
  const o = [];
  let s = String(e);
  for (; s.length > t && o.length < n - 1;) {
    let a = -1;
    for (let r = Math.floor(t * 0.55); r < t && r < s.length; r++)
      "、。 　）,.".indexOf(s[r]) >= 0 && (a = r + 1);
    (a < 0 && (a = t), o.push(s.slice(0, a).trim()), (s = s.slice(a).trim()));
  }
  return (s && o.push(s.length > t * 1.15 ? s.slice(0, Math.round(t * 1.1)) + "…" : s), o);
}
function $a(e, t, n, o, s, a) {
  const r = (Pe + Re) / 2;
  (N(e, "dB", r, 7.33, Re - Pe, 1.86, O.navy, 1),
    B(e, "dT", r, 7.98, [{ str: R(t, n), b: 1, c: o || "#facc15" }], ae(R(t, n), 0.3, 15)),
    s && B(e, "dS", r, 7.55, [{ str: R(t, s), b: 1, c: "#c7d2fe" }], ae(R(t, s), 0.21, 22)),
    a
      .slice(0, 2)
      .forEach((i, c) =>
        B(
          e,
          "dL" + c,
          r,
          7.1 - c * 0.4,
          Array.isArray(i) ? i : [{ str: i, c: de, b: 1 }],
          ae(Array.isArray(i) ? i.map((f) => f.str).join("") : R(t, i), 0.22, 23),
        ),
      ));
}
function ae(e, t, n) {
  let o = 0;
  for (const s of String(e)) o += s.charCodeAt(0) < 8192 ? 0.55 : 1;
  return ((o *= T0(t) * 1.04), o > n ? (t * n) / o : t);
}
function N0(e, t, n) {
  const o = t.Q[1 - n];
  o &&
    (N(e, "fhB", 9.7, 9.15, 5.28, 1.28, O.navy, 2),
    B(
      e,
      "fhN",
      9.7,
      9.45,
      [
        { str: o.name, b: 1 },
        { str: Ca(o), c: "#fca5a5", s: 0.8 },
      ].concat(F0(t, 1 - n)),
      ae(o.name + Ca(o) + "  ●●●", 0.3, 13),
    ),
    B(e, "fhP", 11.68, 8.82, [{ str: `${$o(o)}%`, b: 1 }], 0.3),
    E0(e, "fhH", o, 7.3, 10.95, 8.85, 0.24));
}
function G0(e, t, n, o) {
  o &&
    (N(e, "mhB", -2.4, 0.4, 5.68, 1.28, O.navy, 1),
    B(
      e,
      "mhN",
      -2.6,
      0.72,
      [
        { str: o.name, b: 1 },
        { str: Ca(o), c: "#fca5a5", s: 0.8 },
      ].concat(F0(t, n)),
      ae(o.name + Ca(o) + "  ●●●", 0.3, 13),
    ),
    B(
      e,
      "mhP",
      -0.48,
      0.12,
      [{ str: Xe(t) ? `${$o(o)}%` : `${Math.max(0, Math.round(o.Ye))}/${o.F}`, b: 1 }],
      0.3,
    ),
    E0(e, "mhH", o, -5, -1.75, 0.12, 0.24));
}
function Vf(e, t, n, o) {
  if (t.A) return dVf(e, t, n, o);
  const s = t.Q[n],
    a = t.Q[1 - n],
    r = et(t, n),
    i = s.hp > 0 && So(t, s),
    c = t.pivotSel && t.pivotSel[n] !== null && t.pivotSel[n] !== void 0 ? t.pivotSel[n] : -1,
    f = c >= 0 ? c : o >= 0 && o < 4 ? o : t.sels[n];
  (N0(e, t, n), G0(e, t, n, s));
  const u = t.clk && t.clk[n],
    h = u && u.on ? Math.max(0, Math.ceil((u.Gt - api.now()) / 1e3)) : null,
    m = ve(t, n);
  (N(e, "cmB", (Pe + Re) / 2, 6, 3.4, 0.5, O.navy, 1),
    B(
      e,
      "cm",
      (Pe + Re) / 2,
      6,
      [
        { str: "COMMAND", b: 1, c: "#c7d2fe" },
        {
          str: h !== null ? `   ${h}` : "",
          b: 1,
          c: h !== null && h <= 10 ? "#f87171" : "#facc15",
        },
      ],
      0.32,
    ));
  for (let d = 0; d < 4; d++) {
    const w = s.moves[d],
      x = 5.15 - d * 1;
    if (!w) continue;
    const C = on(s, F[w.id]),
      v = w.pp <= 0 || (s.Te > 0 && d !== s.Re) || (s.Ee > 0 && C.g === "status") || Po(s, d),
      P = f === d && !v,
      _ = Hr(C, a, s),
      K = (Pe + Re) / 2;
    o === d && N(e, "mg", K, x, Re - Pe + 0.16, 0.8, O.glow, 0);
    const le = v ? O.moveOff : P ? O.moveHi : O.move;
    (N(e, "mp" + d, K, x, Re - Pe, 0.64, le, 1, d),
      B(
        e,
        "mn" + d,
        Pe + 2.2,
        x - 0.02,
        [
          { str: "■ ", c: v ? "#6b7280" : (Y[C.type] || Y.normal).color },
          { str: C.name, b: 1, c: v ? "#b0b0c0" : de },
        ],
        ae(C.name + "■ ", 0.34, 7.5),
      ),
      B(
        e,
        "mq" + d,
        Re - 0.65,
        x - 0.02,
        [{ str: `${w.pp}/${w.maxPp}`, b: 1, c: w.pp === 0 ? "#f87171" : P ? so : de }],
        0.28,
      ));
    const fe =
        C.g === "status"
          ? "へんかわざ"
          : _.t
              .replace(/^[○◎△×]\s*/, "")
              .split("  ")[0]
              .trim(),
      at =
        C.g === "status"
          ? be
          : /ばつぐん/.test(fe)
            ? "#ffd166"
            : /いまひとつ/.test(fe)
              ? "#9cc8ff"
              : /なし/.test(fe)
                ? "#b4b4cc"
                : de,
      Vt = Math.max(
        1.5,
        [...R(m, fe)].reduce((es, Wn) => es + (Wn.charCodeAt(0) < 8192 ? 0.55 : 1), 0) *
          0.23 *
          O0 *
          1.05 +
          0.35,
      );
    (N(e, "meB" + d, Pe + 1.7, x - 0.44, Vt, 0.34, O.navy, 0),
      B(e, "me" + d, Pe + 1.7, x - 0.46, [{ str: fe, c: at, b: 1 }], 0.23),
      ye(e, d, Pe, Re, x - 0.5, x + 0.42));
  }
  for (let d = 0; d < 2; d++) {
    const w = r[d];
    if (!w) continue;
    const x = 0.95 - d * 0.78,
      C = w.he || i,
      v = o === 4 + d,
      P = (Pe + Re) / 2;
    v && !C && N(e, "sg", P, x, Re - Pe + 0.14, 0.7, O.glow, 0);
    const _ = c >= 0 && !w.he && w.hp > 0;
    (_ && N(e, "spo" + d, P, x, Re - Pe + 0.14, 0.7, [74, 222, 128], 0),
      N(
        e,
        "sw" + d,
        P,
        x,
        Re - Pe,
        0.58,
        C && !_ ? O.moveOff : v ? O.moveHi : _ ? O.btnOk : O.navy2,
        1,
        4 + d,
      ),
      B(
        e,
        "st" + d,
        Pe + 2.05,
        x - 0.02,
        [{ str: w.he ? "" : _ ? "こうたいさき  " : i ? "×  " : "こうたい  ", b: 1 }].concat(
          w.he ? [] : Pa(w.G),
          [{ str: w.he ? `${w.name}（ひんし）` : w.name, b: 1 }],
        ),
        ae((w.he ? "（ひんし）" : "こうたいさき  ■■ ") + w.name, 0.24, 16),
      ),
      w.he ||
        B(e, "sh" + d, Re - 0.6, x - 0.02, [{ str: `${$o(w)}%`, b: 1, c: v ? so : be }], 0.24),
      ye(e, 4 + d, Pe, Re, x - 0.38, x + 0.38));
  }
  (U0(e, o), evoBtn(e, t, n, o), Jf(e, t));
  const y = ve(t, n);
  if (c >= 0 && o !== 4 && o !== 5 && s.moves[c])
    $a(
      e,
      y,
      "こうたいさきを えらんでね",
      "#4ade80",
      F[s.moves[c].id].name,
      hn(R(y, "したの みどりの ボタンから えらんでね。ほかの わざを おすと やめる"), 21, 2),
    );
  else if (o === 4 || o === 5) {
    const d = r[o - 4];
    if (d) {
      const w = d.moves.map((C) => {
          const v = on(d, F[C.id]),
            P = Hr(v, a, d);
          return [
            { str: P.t.charAt(0), b: 1, c: P.c === "#fff" ? "#e5e7eb" : P.c },
            { str: R(y, v.name) + "  ", b: 1 },
          ];
        }),
        x = `${R(y, At(d))}   HP ${d.hp}/${d.F}   ${R(y, _e[d.ability].name)}${he(d) ? "   " + R(y, Mo(he(d))) : ""}`;
      $a(
        e,
        y,
        d.name,
        "#facc15",
        x,
        d.he ? [R(y, "ひんし")] : [[].concat(...w.slice(0, 2)), [].concat(...w.slice(2, 4))],
      );
    }
  } else if (o === 8)
    $a(
      e,
      y,
      "こうさん",
      "#f87171",
      "",
      hn(R(y, "2かい つづけて クリックすると こうさんして まけに なります"), 21, 2),
    );
  else if (s.moves[f]) {
    const d = on(s, F[s.moves[f].id]),
      w = d.g === "physical" ? "ぶつり" : d.g === "special" ? "とくしゅ" : "へんか";
    $a(
      e,
      y,
      d.name,
      "#facc15",
      `${Y[d.type].name}・${w}   いりょく ${d.$ || "-"}   めいちゅう ${d.acc === null ? "-" : d.acc}`,
      hn(R(y, d.a), 21, 2),
    );
  }
}
function U0(e, t) {
  (N(e, "gu", -3.9, 2, 2.4, 0.62, t === 8 ? O.redHi : O.te, 1, 8),
    B(e, "gut", -3.9, 2, [{ str: "こうさん", b: 1 }], 0.32),
    ye(e, 8, -5.1, -2.7, 1.65, 2.35));
}
function Jf(e, t) {
  const n = [],
    o = gr(t),
    s = Mr(t);
  (o && n.push({ str: o.str.replace(/\n/g, "  "), c: o.style.color }),
    s && n.push({ str: s.str.replace(/\n/g, "  "), c: (s.style && s.style.color) || be }),
    n.length && B(e, "fi", -1.3, 8.7, n, 0.26));
}
function Qf(e, t, n, o) {
  if (t.A) return dQf(e, t, n, o);
  const s = et(t, n),
    a = o === 4 || o === 5 ? s[o - 4] : s.find((r) => !r.he);
  (N0(e, t, n),
    a && G0(e, t, n, a),
    B(
      e,
      "rh",
      (Pe + Re) / 2,
      6,
      [{ str: "つぎの ブロモンを えらんでね", b: 1, c: "#facc15" }],
      0.34,
    ));
  for (let r = 0; r < 2; r++) {
    const i = s[r];
    if (!i) continue;
    const c = 4.9 - r * 1.3,
      f = o === 4 + r,
      u = (Pe + Re) / 2;
    (f && !i.he && N(e, "rg", u, c, Re - Pe + 0.16, 1.16, O.glow, 0),
      N(e, "rp" + r, u, c, Re - Pe, 1, i.he ? O.moveOff : f ? O.moveHi : O.move, 1, 4 + r),
      B(
        e,
        "rn" + r,
        Pe + 2.4,
        c + 0.15,
        (i.he ? [] : Pa(i.G)).concat([{ str: i.name, b: 1 }]),
        ae(i.name + "■■ ", 0.38, 9),
      ),
      B(
        e,
        "rq" + r,
        Pe + 2.4,
        c - 0.3,
        [{ str: i.he ? "ひんし" : `HP ${i.hp}/${i.F}  ${At(i)}`, c: f ? so : be }],
        0.24,
      ),
      Ps(e, "rfig" + r, i.key, Re - 0.6, c - 0.4, 0.76),
      ye(e, 4 + r, Pe, Re, c - 0.5, c + 0.5));
  }
  U0(e, o);
}
function Zf(e, t, n) {
  const o = e.camNow;
  if (!o) return;
  const s = o.rel && n === 1;
  p(() =>
    z(t, "gameCamera", {
      mode: "fixed",
      position: s ? na(o.position) : o.position,
      lookAt: s ? na(o.lookAt) : o.lookAt,
      blendInMs: 300,
      playerFacing: "cursor",
    }),
  );
}
function $s(e, t) {
  const n = e.bmenu && e.bmenu[t];
  !n ||
    !n.P ||
    Tt(e, t, () => {
      const o = xs(n.P);
      n.kind !== (e.oe === "preview" ? "preview" : e.oe === "replace" ? "replace" : "select") ||
        e.Me ||
        (n.kind === "select"
          ? Vf(o, e, t, n.hov)
          : n.kind === "preview"
            ? Yf(o, e, t, n.hov)
            : Qf(o, e, t, n.hov),
        Cs(n.pid, o));
    });
}
function Lr(e, t) {
  const n = $,
    o = Ve(e);
  if (!o || !ta(e, n)) return;
  const s = e.bmenu && e.bmenu[n],
    a = t === "preview" ? Nf(e, n) : jf(e, n);
  (((e.bmenu || (e.bmenu = [null, null]))[n] = {
    kind: t,
    pid: o,
    hov: s && s.kind === t ? s.hov : -1,
    P: a,
  }),
    p(() => z(o, "customButtons", [])),
    (!s || s.kind !== t) &&
      p(() =>
        z(o, "gameCamera", {
          mode: "fixed",
          position: a.C,
          lookAt: a.L,
          blendInMs: 350,
          playerFacing: "cursor",
        }),
      ),
    p(() => z(o, "RightInfoText", "")),
    t === "preview" ? Xf(e, o) : R0(e, !0),
    $s(e, n),
    (e.pe = !0));
}
function Xf(e, t) {
  for (const n of [0, 1])
    for (const o of e.J[n])
      o.Se !== null && o.Se !== void 0 && p(() => api.setOtherEntitySetting(t, o.Se, "canSee", !1));
}
