// 12_1_double_ui.js — ダブルバトルの コマンド画面・ねらう あいて・いれかえ画面・みぎうえの 情報
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)
//
// ヒット番号: 0-3 わざ / 4,5 こうたい / 6 もどる(1たいめを えらびなおす) / 7 かくせい / 8 こうさん
//             10 ひだりの あいて / 11 みぎの あいて / 12 みかた / 13 わざを えらびなおす
// がめんでは むかいがわが かがみに なるので、ひだりの あいて = 相手の slot1、みぎの あいて = slot0。

// 1たいを ねらう わざか(ねらう あいてを えらぶ ひつようが あるか)
function dNeedTg(r) {
  return dTg(r) === "one" && !r.counter && !r.hazard && !r.defog && !r.haze;
}
function dTgM(e, q, k) {
  const m = k === 12 ? e.A[q][1 - e.fs[q]] : e.A[1 - q][k === 10 ? 1 : 0];
  return m && m.hp > 0 && !m.he ? m : null;
}
// わざの けってい → ねらう あいてを えらぶ
function dMv(e, t, pv) {
  const q = $,
    m = e.Q[q],
    r = t >= 0 ? F[m.moves[t].id] : F.struggle,
    ks = [10, 11, 12].filter((k) => dTgM(e, q, k)),
    go = (k) => {
      const x = k ? dTgM(e, q, k) : null;
      dPut(e, { type: "move", ee: t, pivotTo: pv || null, tg: x ? [x.q, x.sl || 0] : null });
    };
  if (e.tsel[q] && e.tsel[q].k) return go(e.tsel[q].k);
  if (t < 0 || !dNeedTg(r) || !ks.length) return go(0);
  if (ks.length === 1) return go(ks[0]);
  e.tsel[q] = { ee: t, pv: pv || null };
  p(() => api.playSound(Ve(e), S.ui, 0.7, 1.2));
  e.bmenu && e.bmenu[q] && ((e.bmenu[q].hov = -1), $s(e, q));
}
// おすすめの あいて(ダメージが いちばん おおきい あいて。みかた用の わざは みかた)
function dBest(e, q, r) {
  if (r.al && dTgM(e, q, 12)) return 12;
  const m = e.Q[q],
    a = dTgM(e, q, 10),
    c = dTgM(e, q, 11);
  if (!a || !c) return a ? 10 : c ? 11 : 12;
  const f = (x) => (r.g === "status" ? 0 : ha(m, x, r) / x.hp);
  return f(c) > f(a) ? 11 : 10;
}
// ダブルの クリック(true なら ここで おわり)
function dClick(e, n) {
  const q = $,
    s = e.tsel[q];
  if (e.choice[q]) return !0;
  if (n === 6) return (dBack(e), !0);
  if (!s) return n > 8;
  if (n === 13) return ((e.tsel[q] = null), p(() => api.playSound(Ve(e), S.ui, 0.6, 1)), $s(e, q), !0);
  let k = n;
  if (n >= 0 && n < 4) {
    if (n !== s.ee) return ((e.tsel[q] = null), !1);
    k = dBest(e, q, F[e.Q[q].moves[n].id]);
  }
  if (k >= 10 && k <= 12) {
    if (dTgM(e, q, k)) ((s.k = k), _a(e, s.ee, s.pv), e.tsel[q] === s && (e.tsel[q] = null));
    return !0;
  }
  return ((e.tsel[q] = null), n > 8);
}
// いれかえ: 2たい ひつような ときは 2かい えらぶ
function dPutR(e, n) {
  const q = $,
    d = e.dr[q];
  if (d.indexOf(n) >= 0) return;
  (d.push(n), p(() => api.playSound(Ve(e), S.ui, 0.7, 1.4)));
  if (d.length < e.dn[q]) return void (e.bmenu && e.bmenu[q] && $s(e, q));
  (Fo(e, q), (e.repl[q] = d), Jr(e), Qr(e));
}
function dFuR(e) {
  const q = $;
  for (const m of et(e, q)) e.oe === "replace" && !e.repl[q] && !m.he && e.dr[q].indexOf(m) < 0 && dPutR(e, m);
}

// ---- 画面 ----
// ちいさい HPパネル(1たい 4部品)
function dPan(s, k, t, m, x, y, me, cur) {
  if (!m) return;
  const ko = m.he || m.hp <= 0,
    i = Math.max(0, m.Ye) / m.F,
    tx = ko ? "ひんし" : me && !Xe(t) ? `${Math.max(0, Math.round(m.Ye))}/${m.F}` : `${$o(m)}%`,
    st = Ca(m) + (m.perish > 0 ? "  ほろび" + m.perish : "");
  N(s, k + "B", x, y, 4.3, 0.98, cur ? O.sel : me ? O.navy2 : O.navy, 1);
  B(s, k + "N", x, y + 0.2, [{ str: m.name, b: 1, c: ko ? "#9ca3af" : de }, { str: st + "  ", c: "#fca5a5", s: 0.8 }, { str: tx, b: 1, c: ko ? "#f87171" : "#fef9c3", s: 0.85 }], ae(m.name + st + "  " + tx, 0.28, 13.5));
  N(s, k + "k", x, y - 0.24, 3.9, 0.2, O.track, 3);
  !ko && i > 0 && N(s, k + "f", x - 1.95 + (3.9 * Math.max(0.03, i)) / 2, y - 0.24, 3.9 * Math.max(0.03, i), 0.16, i > 0.5 ? O.hpG : i > 0.2 ? O.hpY : O.hpR, 4);
}
function dPans(s, t, n, cur) {
  // あいて: ひだり = slot1 / みぎ = slot0。じぶん: ひだり = slot0 / みぎ = slot1
  (dPan(s, "p0", t, t.A[1 - n][1], 5.6, 9.2, 0, 0), dPan(s, "p1", t, t.A[1 - n][0], 10.1, 9.2, 0, 0));
  (dPan(s, "p2", t, t.A[n][0], -3.05, 0.35, 1, cur === 0), dPan(s, "p3", t, t.A[n][1], 1.45, 0.35, 1, cur === 1));
  B(s, "pbt", 1.7, 9.3, [{ str: "てき ", b: 1, c: "#fca5a5", s: 0.8 }].concat(F0(t, 1 - n)), 0.26);
}
function dEff(m, x, r) {
  if (r.g === "status") return ["へんかわざ", be];
  const h = He(on(m, r).type, x.G);
  return h === 0 ? ["× こうかなし", "#b4b4cc"] : h > 1 ? ["◎ ばつぐん", "#ffd166"] : h < 1 ? ["△ いまひとつ", "#9cc8ff"] : ["○ ふつう", de];
}
function dVf(e, t, n, o) {
  const c0 = t.cs[n],
    s = t.A[n][c0] || t.Q[n],
    r = et(t, n),
    i = s.hp > 0 && So(t, s),
    c = t.pivotSel && t.pivotSel[n] !== null && t.pivotSel[n] !== void 0 ? t.pivotSel[n] : -1,
    ts = t.tsel[n],
    f = ts ? ts.ee : c >= 0 ? c : o >= 0 && o < 4 ? o : t.sels[n],
    m = ve(t, n),
    X0c = (Pe + Re) / 2,
    W0 = Re - Pe,
    u = t.clk && t.clk[n],
    h = u && u.on ? Math.max(0, Math.ceil((u.Gt - api.now()) / 1e3)) : null,
    fo2 = [dTgM(t, n, 10), dTgM(t, n, 11)];
  dPans(e, t, n, c0);
  N(e, "cmB", X0c, 6, W0, 0.5, O.navy, 1);
  B(e, "cm", X0c, 6, [{ str: `${c0 + 1}/2  `, b: 1, c: "#c7d2fe" }, { str: s.name, b: 1, c: "#facc15" }, { str: h !== null ? `   ${h}` : "", b: 1, c: h !== null && h <= 10 ? "#f87171" : "#c7d2fe" }], 0.31);
  if (ts) {
    // ねらう あいてを えらぶ
    const mv = F[s.moves[ts.ee].id];
    [10, 11, 12].forEach((k, d) => {
      const x = dTgM(t, n, k),
        y = 5.05 - d * 0.98;
      if (!x) return;
      const hv = o === k,
        ef = dEff(s, x, mv);
      N(e, "tp" + d, X0c, y, W0, 0.84, hv ? O.moveHi : k === 12 ? O.navy2 : O.ne, 1, k);
      B(e, "tn" + d, X0c, y + 0.13, [{ str: k === 12 ? "みかた  " : k === 10 ? "← ひだり  " : "→ みぎ  ", b: 1, c: k === 12 ? "#86efac" : "#fecdd3", s: 0.8 }, { str: x.name, b: 1 }], ae("← ひだり  " + x.name, 0.33, 14.5));
      B(e, "te" + d, X0c, y - 0.24, [{ str: ef[0], c: ef[1], b: 1 }, { str: `   ${$o(x)}%`, c: be, b: 1 }], 0.23);
      ye(e, k, Pe, Re, y - 0.46, y + 0.46);
    });
    (N(e, "tc", X0c, 2.05, W0, 0.6, o === 13 ? O.btnHi : O.btn, 1, 13), B(e, "tct", X0c, 2.03, [{ str: "わざを えらびなおす", b: 1 }], 0.27), ye(e, 13, Pe, Re, 1.7, 2.4));
  } else
    for (let d = 0; d < 4; d++) {
      const w = s.moves[d],
        x = 5.12 - d;
      if (!w) continue;
      const C = on(s, F[w.id]),
        v = w.pp <= 0 || (s.Te > 0 && d !== s.Re) || (s.Ee > 0 && C.g === "status") || Po(s, d),
        P = f === d && !v,
        k = dTg(F[w.id]),
        sb = k === "foes" ? "あいて ぜんたい" : k === "all" ? "みかたも まきこむ" : C.g === "status" ? "へんかわざ" : "";
      N(e, "mp" + d, X0c, x, W0, 0.86, v ? O.moveOff : P || o === d ? O.moveHi : O.move, 1, d);
      B(e, "mn" + d, X0c, x + 0.13, [{ str: "■ ", c: v ? "#6b7280" : (Y[C.type] || Y.normal).color }, { str: C.name, b: 1, c: v ? "#b0b0c0" : de }, { str: `   ${w.pp}/${w.maxPp}`, b: 1, c: w.pp === 0 ? "#f87171" : be, s: 0.75 }], ae(C.name + "■  10/10", 0.33, 14));
      // あいて 2たいへの あいしょう(ひだり / みぎ)
      const mk = [];
      if (C.g !== "status") fo2.forEach((y, z2) => y && mk.push({ str: (z2 ? "みぎ" : "ひだり") + dEff(s, y, F[w.id])[0].charAt(0) + "  ", b: 1, c: dEff(s, y, F[w.id])[1] }));
      B(e, "me" + d, X0c, x - 0.25, mk.concat(sb ? [{ str: sb, b: 1, c: k === "all" ? "#fdba74" : "#a7f3d0", s: 0.9 }] : []), 0.22);
      ye(e, d, Pe, Re, x - 0.48, x + 0.48);
    }
  for (let d = 0; d < 2; d++) {
    const w = r[d];
    if (!w) continue;
    const y = 1.14 - d * 0.72,
      tk = dTaken(t, n, w),
      C = w.he || i || tk,
      pg = c >= 0 && !w.he && w.hp > 0;
    N(e, "sw" + d, X0c, y, W0, 0.6, C && !pg ? O.moveOff : o === 4 + d ? O.moveHi : pg ? O.btnOk : O.navy2, 1, 4 + d);
    B(e, "st" + d, X0c, y - 0.02, [{ str: w.he ? "" : tk ? "✔ " : pg ? "こうたいさき  " : i ? "×  " : "こうたい  ", b: 1 }].concat(w.he ? [] : Pa(w.G), [{ str: w.he ? `${w.name}（ひんし）` : w.name, b: 1 }], w.he ? [] : [{ str: `  ${$o(w)}%`, b: 1, c: be }]), ae("こうたいさき  ■■ " + w.name + "  100%", 0.24, 20));
    ye(e, 4 + d, Pe, Re, y - 0.35, y + 0.35);
  }
  (U0(e, o), evoBtn(e, t, n, o), Jf(e, t));
  if ((c0 === 1 && t.dc[n][0] && !t.dc[n][0].au) || ts || c >= 0) {
    N(e, "bk", -3.9, 3.85, 2.4, 0.62, o === 6 ? O.btnHi : O.btn, 1, 6);
    B(e, "bkt", -3.9, 3.85, [{ str: "もどる", b: 1 }], 0.3);
    ye(e, 6, -5.1, -2.7, 3.5, 4.2);
  }
  const tm = o >= 10 && o <= 12 ? dTgM(t, n, o) : null;
  if (tm) $a(e, m, tm.name, "#facc15", `${R(m, At(tm))}   HP ${$o(tm)}%${tm.q === n ? "   " + R(m, _e[tm.ability].name) : ""}`, hn(R(m, C0(tm)) || " ", 21, 2));
  else if (ts) $a(e, m, "だれを ねらう？", "#4ade80", F[s.moves[ts.ee].id].name, hn(R(m, "ねらう あいてを えらんでね。みかたにも つかえる"), 21, 2));
  else if (c >= 0 && o !== 4 && o !== 5 && s.moves[c]) $a(e, m, "こうたいさきを えらんでね", "#4ade80", F[s.moves[c].id].name, hn(R(m, "したの みどりの ボタンから えらんでね。ほかの わざを おすと やめる"), 21, 2));
  else if (o === 4 || o === 5) {
    const d = r[o - 4];
    d && $a(e, m, d.name, "#facc15", `${R(m, At(d))}   HP ${d.hp}/${d.F}   ${R(m, _e[d.ability].name)}${he(d) ? "   " + R(m, Mo(he(d))) : ""}`, hn(d.he ? R(m, "ひんし") : d.moves.map((x) => R(m, F[x.id].name)).join("  "), 24, 2));
  } else if (o === 8) $a(e, m, "こうさん", "#f87171", "", hn(R(m, "2かい つづけて クリックすると こうさんして まけに なります"), 21, 2));
  else if (s.moves[f]) {
    const d = on(s, F[s.moves[f].id]),
      w = d.g === "physical" ? "ぶつり" : d.g === "special" ? "とくしゅ" : "へんか";
    $a(e, m, d.name, "#facc15", `${Y[d.type].name}・${w}   いりょく ${d.$ || "-"}   めいちゅう ${d.acc === null ? "-" : d.acc}`, hn(R(m, d.a), 21, 2));
  }
}
function dQf(e, t, n, o) {
  const s = et(t, n),
    u = (Pe + Re) / 2,
    m = ve(t, n),
    left = t.dn[n] - t.dr[n].length;
  dPans(e, t, n, -1);
  N(e, "rhB", u, 6.35, Re - Pe, 0.62, O.navy, 1);
  B(e, "rh", u, 6.35, [{ str: "つぎの ブロモンを えらんでね", b: 1, c: "#facc15" }, { str: t.dn[n] > 1 ? `  ${t.dr[n].length}/${t.dn[n]}` : "", b: 1 }], ae(R(m, "つぎの ブロモンを えらんでね") + "  0/2", 0.32, 16));
  for (let r = 0; r < 2; r++) {
    const i = s[r];
    if (!i) continue;
    const c = 5.2 - r * 1.3,
      ch = t.dr[n].indexOf(i) >= 0,
      f = o === 4 + r;
    N(e, "rp" + r, u, c, Re - Pe, 1.05, i.he ? O.moveOff : ch ? O.sel : f ? O.moveHi : O.move, 1, 4 + r);
    B(e, "rn" + r, u - 0.4, c + 0.17, [{ str: ch ? "✔ " : "", b: 1, c: "#facc15" }].concat(i.he ? [] : Pa(i.G), [{ str: i.name, b: 1 }]), ae(i.name + "■■ ", 0.36, 11));
    B(e, "rq" + r, u - 0.4, c - 0.28, [{ str: i.he ? "ひんし" : `HP ${i.hp}/${i.F}  ${At(i)}`, c: be }], 0.24);
    Ps(e, "rfig" + r, i.key, Re - 0.6, c - 0.4, 0.76);
    ye(e, 4 + r, Pe, Re, c - 0.52, c + 0.52);
  }
  left > 1 && B(e, "rl", u, 2.9, [{ str: "2たい えらんでね", b: 1, c: be }], 0.28);
  U0(e, o);
}
// みぎうえの 情報(演出中・観戦者): 4たい ぶん
function dDf(e) {
  const o = [],
    s = gr(e),
    a = Mr(e);
  (s && o.push(s), a && o.push(a));
  for (const q of [1 - $, $]) {
    o.push({ str: `${q === $ ? "みかた" : "あいて"} ${ga(e, q)}\n`, style: { color: q === $ ? "#93c5fd" : "#fca5a5" } });
    for (const m of e.A[q]) {
      if (!m) continue;
      const c = m.hp > 0 || m.Ye > 0 ? C0(m) : "";
      o.push({ str: `${m.name}${c ? "  " + c : ""}\n`, style: { color: "#fff" } });
      for (const x of ma(m, q === $ && !(e.pvp && $ !== m.q))) o.push(x);
    }
  }
  return o;
}
