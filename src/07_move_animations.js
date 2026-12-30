// 07_move_animations.js — 技の演出(アニメーション)・天候演出・技エフェクト表(ws,p0,d0,ua,m0)
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

function zt(e, t) {
  return e + Math.random() * (t - e);
}
function Jl(e) {
  const t = (Rt[e.kt] && Rt[e.kt].v) || e.kt;
  if (!t || e.Me) return;
  Rt[e.kt].sup && evoSky(e);
  const n = ds(e),
    o = oe,
    s = Zt(),
    a = vo(e);
  if (t === "snow") {
    if (
      (b(
        g(s, [0, 9, 0]),
        [10, 1.2, 13],
        [255, 255, 255, 0.95],
        [225, 238, 255, 0],
        n ? 6 : 24,
        0.14,
        3.6,
        0.25,
        [0, -1, 0],
        [-0.35, -1, -0.2],
        [0.35, -1, 0.2],
      ),
      n)
    )
      return;
    (o % 2 === 1 &&
      b(
        g(s, [0, 7, 0]),
        [9, 2, 12],
        [255, 255, 255, 1],
        [235, 245, 255, 0],
        8,
        0.32,
        3.4,
        0.15,
        [0, -0.7, 0],
        [-0.2, -1, -0.1],
        [0.2, -1, 0.1],
      ),
      o % 40 < 10 &&
        o % 2 === 0 &&
        b(
          g(s, [-10, 2.2, (o % 40) - 5]),
          [0.6, 1.6, 6],
          [255, 255, 255, 0.9],
          [220, 235, 255, 0],
          14,
          0.2,
          1.6,
          8,
          [0, -0.8, 0],
          [1, -0.05, -0.1],
          [1, 0.12, 0.1],
        ),
      o % 6 === 3 &&
        b(
          g(s, [0, -0.6, 0]),
          [9, 0.1, 12],
          [245, 250, 255, 0.6],
          [210, 230, 255, 0],
          6,
          0.45,
          1.4,
          1.2,
          void 0,
          [1, 0.1, -0.2],
          [1, 0.3, 0.2],
        ),
      o % 5 === 0 &&
        b(
          g(s, [0, -0.65, 0]),
          [8, 0.05, 11],
          [210, 245, 255, 1],
          [255, 255, 255, 0],
          4,
          0.16,
          0.5,
          0,
        ),
      o % 9 === 1 &&
        b(
          g(s, [0, 0.3, 0]),
          [8, 0.1, 11],
          [240, 248, 255, 0.7],
          [200, 230, 255, 0],
          8,
          0.35,
          1.2,
          0.6,
          void 0,
          [-1, 0.2, -0.3],
          [1, 0.5, 0.3],
        ));
  } else if (t === "sand") {
    if (
      (b(
        g(s, [-9, 1.8, 0]),
        [0.8, 1.8, 12],
        [222, 190, 130, 0.9],
        [180, 140, 80, 0],
        n ? 6 : 22,
        0.16,
        1.7,
        9,
        [0, -0.6, 0],
        [1, 0.05, -0.15],
        [1, 0.25, 0.15],
      ),
      n)
    )
      return;
    if (
      (o % 2 === 1 &&
        b(
          g(s, [0, 7, 0]),
          [9, 1.5, 12],
          [210, 175, 115, 0.85],
          [170, 130, 75, 0],
          8,
          0.12,
          2.4,
          3,
          [0, -1.5, 0],
          [1, -0.6, -0.1],
          [1, -0.4, 0.1],
        ),
      o % 7 === 3 &&
        b(
          g(s, [0, 0.4, 0]),
          [8, 0.3, 11],
          [200, 165, 110, 0.6],
          [160, 120, 70, 0],
          6,
          0.8,
          1.6,
          2,
          void 0,
          [1, 0, -0.2],
          [1, 0.2, 0.2],
        ),
      o % 3 === 0)
    ) {
      const r = Math.floor(o / 3) % 2,
        i = o * 0.012 + r * Math.PI,
        c = g(s, [Math.cos(i) * 6, -0.6, Math.sin(i * 1.3) * 8]);
      b(
        g(c, [0, 1.4, 0]),
        [0.5, 1.4, 0.5],
        [215, 180, 120, 0.85],
        [170, 130, 80, 0],
        12,
        0.3,
        0.8,
        2,
        void 0,
        [-1, 0.6, -1],
        [1, 1.6, 1],
      );
      for (let f = 0; f < 2; f++) {
        const u = o * 0.7 + f * Math.PI,
          h = (o * 0.15 + f * 1.3) % 2.8;
        q(
          g(c, [Math.cos(u) * (0.4 + h * 0.35), h, Math.sin(u) * (0.4 + h * 0.35)]),
          [225, 190, 130, 1],
          0.3,
          0.4,
        );
      }
    }
    o % 9 === 5 &&
      b(
        g(s, [-9, 0.3, 0]),
        [0.4, 0.2, 10],
        [150, 120, 80, 1],
        [120, 95, 60, 0],
        5,
        0.22,
        1.2,
        7,
        [0, -6, 0],
        [1, 0.2, -0.1],
        [1, 0.5, 0.1],
      );
  } else if (t === "sun") {
    if (o % 6 === 0)
      for (const r of a)
        b(r, 0.9, [255, 248, 190, 1], [255, 170, 40, 0], n ? 3 : 10, 1.5, 0.9, 0.4);
    if (n) return;
    if (o % 3 === 1)
      for (const r of a) {
        const i = o * 0.04;
        for (let c = 0; c < 2; c++) {
          const f = i + c * Math.PI;
          q(g(r, [Math.cos(f) * 2.8, Math.sin(f) * 2.8, 0]), [255, 230, 120, 1], 0.55, 0.6);
        }
      }
    if (o % 12 === 6)
      for (const r of a)
        b(
          r,
          0.4,
          [255, 240, 160, 1],
          [255, 190, 60, 0],
          16,
          0.5,
          0.6,
          6,
          void 0,
          [-1, -1, -0.05],
          [1, 1, 0.05],
        );
    if (o % 30 === 15) {
      const r = g(s, [zt(-6, 6), 3.2, zt(-8, 8)]);
      b(r, [0.45, 4, 0.45], [255, 240, 170, 0.4], [255, 210, 120, 0], 26, 0.5, 1.1, 0.05);
    }
    (o % 4 === 2 &&
      b(
        g(s, [0, -0.5, 0]),
        [8, 0.1, 11],
        [255, 250, 225, 0.2],
        [255, 240, 200, 0],
        6,
        0.8,
        1.4,
        0.2,
        [0, 1.6, 0],
      ),
      o % 2 === 0 &&
        b(
          g(s, [0, 7, 0]),
          [9, 2, 12],
          [255, 235, 150, 0.85],
          [255, 200, 90, 0],
          8,
          0.12,
          2.4,
          0.15,
          [0, -0.8, 0],
        ));
  } else if (t === "moon") {
    if (o % 6 === 0)
      for (const r of a)
        b(r, 1, [238, 234, 255, 0.95], [150, 130, 240, 0], n ? 3 : 10, 1.5, 1.1, 0.25);
    if (n) return;
    if (o % 12 === 3)
      for (const r of a) b(r, 2.8, [170, 160, 255, 0.3], [90, 70, 200, 0], 8, 2.8, 1.6, 0.1);
    if (o % 4 === 1)
      for (const r of a) {
        const i = o * 0.03;
        for (let c = 0; c < 3; c++) {
          const f = i + c * 2.094;
          q(g(r, [Math.cos(f) * 3.8, Math.sin(f) * 3.8, 0]), [215, 210, 255, 1], 0.5, 0.8);
        }
      }
    if (o % 2 === 0) {
      const r = zt(0, Math.PI * 2),
        i = zt(24, 34);
      b(
        g(s, [Math.cos(r) * i, zt(12, 26), Math.sin(r) * i]),
        [3, 2, 3],
        [255, 255, 255, 1],
        [200, 210, 255, 0],
        4,
        0.32,
        2.4,
        0,
      );
    }
    if (
      (o % 2 === 1 &&
        b(
          g(s, [0, 7, 0]),
          [9, 2, 12],
          [210, 200, 255, 0.9],
          [120, 90, 220, 0],
          8,
          0.13,
          2.6,
          0.1,
          [0, -0.6, 0],
        ),
      o % 5 === 2 &&
        b(
          g(s, [0, -0.5, 0]),
          [9, 0.15, 12],
          [110, 100, 220, 0.3],
          [60, 50, 160, 0],
          6,
          1.6,
          2.8,
          0.15,
          void 0,
          [-1, 0, -1],
          [1, 0.1, 1],
        ),
      o % 7 === 4 &&
        b(
          g(s, [0, 1.2, 0]),
          [8, 1, 11],
          [250, 240, 170, 1],
          [200, 160, 255, 0],
          3,
          0.18,
          2.2,
          0.3,
          [0, 0.25, 0],
        ),
      o % 40 === 20)
    ) {
      const r = g(s, [zt(-6, 6), 3.2, zt(-8, 8)]);
      b(r, [0.45, 4, 0.45], [200, 190, 255, 0.45], [120, 100, 230, 0], 26, 0.5, 1.3, 0.05);
    }
  }
}
function Ql(w) {
  const e = Rt[w].v || w;
  return (t) => {
    const n = t.b,
      o = Zt(),
      s = (a) => {
        for (const r of n.wxBodies || []) De(r.id, g(r.X, [0, a, 0]));
      };
    return {
      ue: e === "moon" ? 54 : 46,
      ve: (a) => {
        if ((a === 0 && (Xt(n, 400), e !== "moon" && n0(n, w)), e === "sun")) {
          if (
            (a === 0 && (s(-5), je(n, [255, 250, 225, 0.6])),
            a < 18 && s(-5 + wt(L(a, 0, 17)) * 5),
            a === 2 && A(n, S.up, 0.7, 0.7),
            a > 0 && a <= 12 && a % 2 === 0 && je(n, [255, 240, 200, 0.6 - a * 0.04]),
            a === 14 && je(n, null),
            a === 18)
          )
            for (const r of vo(n))
              (b(
                r,
                0.6,
                [255, 250, 200, 1],
                [255, 180, 50, 0],
                40,
                0.6,
                0.9,
                9,
                void 0,
                [-1, -1, -0.05],
                [1, 1, 0.05],
              ),
                b(r, 1.4, l.O, [255, 200, 80, 0], 20, 1.8, 0.7, 0.5));
          if (a < 30 && a % 2 === 0) {
            const r = L(a, 0, 28);
            for (const i of vo(n))
              for (let c = 0; c < 6; c++) {
                const f = (c / 6) * Math.PI * 2 + a * 0.06;
                q(
                  g(i, [Math.cos(f) * (1.6 + r * 2.4), Math.sin(f) * (1.6 + r * 2.4), 0]),
                  l.de,
                  0.45,
                  0.35,
                );
              }
          }
          if (a >= 8 && a < 34 && a % 3 === 0) {
            const r = g(o, [((a * 37) % 11) - 5, -0.7, ((a * 53) % 15) - 7]),
              i = vo(n);
            (ur(i[a % i.length], r, 1, l.de, l.we, 0.18), Ze(r, 0.6, l.we, 8));
          }
          a === 20 && A(n, S.ui, 0.6, 1.6);
        } else if (e === "snow") {
          if (
            (a === 0 && (A(n, S.ui, 0.6, 1.7), je(n, [220, 235, 255, 0.3])),
            a === 12 && je(n, null),
            a < 24 &&
              a % 3 === 0 &&
              b(
                g(o, [0, 9, 0]),
                [8, 0.5, 11],
                l.O,
                [225, 238, 255, 0],
                30,
                0.42,
                2.2,
                0.2,
                [0, -4, 0],
                [-0.2, -1, -0.2],
                [0.2, -1, 0.2],
              ),
            a < 30 &&
              a % 2 === 0 &&
              b(g(o, [0, 7, 0]), [9, 1, 12], l.O, l.lt, 22, 0.2, 2, 0.6, [0, -3, 0]),
            a >= 6 && a < 36 && a % 2 === 1)
          ) {
            const r = a * 0.45,
              i = 6 - L(a, 6, 35) * 4;
            for (let c = 0; c < 3; c++)
              q(
                g(o, [Math.cos(r + c * 2.1) * i, 0.3 + L(a, 6, 35) * 2, Math.sin(r + c * 2.1) * i]),
                l.ice,
                0.35,
                0.5,
              );
          }
          (a === 18 && A(n, S.ui, 0.5, 1.9),
            a >= 4 &&
              a < 28 &&
              a % 4 === 0 &&
              Ze(g(o, [0, -0.7, 0]), 1 + (a - 4) * 0.32, [210, 240, 255, 1], 12),
            a >= 20 &&
              a < 32 &&
              a % 2 === 0 &&
              b(
                g(o, [-10 + (a - 20) * 1.6, 2.2, 0]),
                [0.6, 1.8, 12],
                l.O,
                [220, 235, 255, 0],
                18,
                0.28,
                1.2,
                6,
                void 0,
                [1, -0.1, -0.1],
                [1, 0.1, 0.1],
              ));
        } else if (e === "sand") {
          if (
            (a === 0 && (A(n, S.V, 0.5, 0.4), me(n, 0.3, 300), je(n, [200, 160, 90, 0.35])),
            a === 14 && je(n, null),
            a < 36)
          ) {
            const r = L(a, 0, 35);
            a % 2 === 0 &&
              b(
                g(o, [0, 0.4 + r * 4, 0]),
                [1.2 + r * 3, 0.6, 1.2 + r * 3],
                [150, 120, 80, 1],
                [120, 95, 60, 0],
                10,
                0.4,
                0.6,
                2.5,
                void 0,
                [-1, 0.3, -1],
                [1, 1, 1],
              );
            for (let i = 0; i < 3; i++) {
              const c = a * 0.6 + i * 2.1,
                f = 0.8 + r * 3.5;
              q(
                g(o, [Math.cos(c) * f, 0.2 + r * 3.5 + i * 0.3, Math.sin(c) * f]),
                [215, 180, 120, 1],
                0.4,
                0.4,
              );
            }
            a % 3 === 0 &&
              b(
                g(o, [0, 0.3, 0]),
                [2 + r * 6, 0.2, 2 + r * 6],
                [222, 190, 130, 0.9],
                [180, 140, 80, 0],
                14,
                0.3,
                1,
                3,
                void 0,
                [-1, 0.2, -1],
                [1, 0.8, 1],
              );
          }
          (a === 36 &&
            b(
              g(o, [0, 4, 0]),
              1.5,
              [222, 190, 130, 1],
              [180, 140, 80, 0],
              40,
              0.35,
              1.4,
              5,
              [0, -6, 0],
            ),
            a % 8 === 4 && a < 36 && A(n, S.ui, 0.4, 0.5),
            a >= 10 &&
              a < 34 &&
              a % 2 === 0 &&
              b(
                g(o, [-11 + (a - 10) * 0.95, 1.6, 0]),
                [0.7, 1.8, 12],
                [222, 190, 130, 0.9],
                [180, 140, 80, 0],
                16,
                0.45,
                1,
                3,
                void 0,
                [1, 0, -0.2],
                [1, 0.3, 0.2],
              ));
        } else if (e === "moon") {
          if (
            (a === 0 && A(n, S.up, 0.6, 0.5),
            a < 8 && a % 2 === 0 && je(n, [6, 8, 26, 0.15 + a * 0.09]),
            a === 8 && (n0(n, w), s(-7), je(n, [6, 8, 26, 0.85])),
            a > 8 && a <= 22 && a % 2 === 0 && je(n, [6, 8, 26, 0.85 - L(a, 8, 22) * 0.6]),
            a === 24 && je(n, null),
            a >= 8 && a < 34 && s(-7 + wt(L(a, 8, 33)) * 7),
            a >= 10 && a < 30 && a % 3 === 1)
          ) {
            const r = zt(0, Math.PI * 2),
              i = zt(22, 32);
            b(
              g(o, [Math.cos(r) * i, zt(12, 24), Math.sin(r) * i]),
              [5, 3, 5],
              l.O,
              [200, 210, 255, 0],
              12,
              0.34,
              2.6,
              0,
            );
          }
          if (a >= 32 && a < 48 && a % 3 === 0)
            for (const r of vo(n))
              for (let i = 0; i < 8; i++) {
                const c = (i / 8) * Math.PI * 2,
                  f = 2 + L(a, 32, 47) * 4;
                q(g(r, [Math.cos(c) * f, Math.sin(c) * f, 0]), [220, 210, 255, 1], 0.45, 0.45);
              }
          if (a === 34) {
            A(n, S.ui, 0.7, 1.2);
            for (const r of vo(n))
              (b(r, 1.2, l.O, [150, 130, 240, 0], 36, 0.55, 0.9, 4),
                b(r, 2.5, [190, 180, 255, 0.5], [90, 70, 200, 0], 12, 3, 1.4, 0.2));
          }
          if (a === 36) {
            const r = g(o, [0, 3.2, 0]);
            (b(r, [0.7, 4, 0.7], [210, 200, 255, 0.55], [120, 100, 230, 0], 40, 0.6, 1.4, 0.05),
              Ze(g(o, [0, -0.7, 0]), 2.2, [200, 190, 255, 1], 10));
          }
          a % 4 === 0 &&
            b(g(o, [0, 4, 0]), [8, 3, 10], [200, 190, 255, 0.9], l.tt, 6, 0.15, 1.4, 0.2);
        }
      },
    };
  };
}
function Zl(e) {
  return (t) => ({
    ue: 12,
    ve: (n) => {
      n === 0 && Me(t.b, e, 250);
      const o = I(e);
      if (n % 2 === 0) {
        const s = n * 0.9;
        for (let a = 0; a < 3; a++)
          q(
            [
              o[0] + Math.cos(s + a * 2.1) * (e.sp._ * 0.6 + 0.3),
              o[1] + (a - 1) * 0.4,
              o[2] + Math.sin(s + a * 2.1) * (e.sp._ * 0.6 + 0.3),
            ],
            [215, 180, 120, 1],
            0.35,
            0.3,
          );
      }
      (n === 4 &&
        (b(
          o,
          [e.sp._ * 0.5, e.sp.I * 0.4, e.sp._ * 0.5],
          [222, 190, 130, 1],
          [180, 140, 80, 0],
          16,
          0.22,
          0.5,
          2,
        ),
        A(t.b, S.V, 0.4, 0.6)),
        Ie(e, n, 4, 7, 0.06));
    },
  });
}
function o0(e, t) {
  return (n) => ({
    ue: 14,
    ve: (o) => {
      o === 0 && Me(n.b, e, 250);
      const s = I(e);
      (t === "snowbody" &&
        o % 2 === 0 &&
        b([s[0], e.M[1] + 0.1, s[2]], [0.6, 0.05, 0.6], l.O, l.lt, 10, 0.22, 0.7, 0.3, [0, 4, 0]),
        t === "solarpower" &&
          (o % 2 === 0 && us(e, null, 8, 0.3),
          o === 4 && (b(s, 0.4, l.de, l.et, 14, 0.3, 0.4, 3), Ie(e, o, 4, 6, 0.06))));
    },
  });
}
((Q.sunnyday = (e) => {
  const t = e.yt,
    n = e.b;
  return {
    ue: 26,
    ve: (o) => {
      const s = g(t.X, [0, t.sp.I + 0.4, 0]);
      (o === 0 && (Me(n, t), A(n, "fireBurn", 0.5, 1.4)),
        o < 14 && (o % 2 === 0 && Mn(s, l.we, 1.6, 3), o % 3 === 0 && us(t, null, 6, 0.25)),
        o === 12 && (A(n, S.up, 0.7, 1.2), b(s, 0.3, l.O, l.et, 20, 0.4, 0.4, 3)),
        o >= 12 && o < 24 && ur(s, g(s, [0, 9 * L(o, 12, 16), 0]), 1, l.de, l.we, 0.3));
    },
  };
}),
  (Q.snowscape = (e) => {
    const t = e.yt,
      n = e.b;
    return {
      ue: 26,
      ve: (o) => {
        const s = g(t.X, [0, t.sp.I + 0.3, 0]);
        if ((o === 0 && (Me(n, t), A(n, S.ui, 0.6, 1.6)), o < 20)) {
          const a = o * 0.7;
          for (let r = 0; r < 3; r++)
            q(
              g(t.X, [
                Math.cos(a + r * 2.1) * (t.sp._ * 0.6 + 0.4),
                0.2 + o * 0.15,
                Math.sin(a + r * 2.1) * (t.sp._ * 0.6 + 0.4),
              ]),
              l.ice,
              0.35,
              0.4,
            );
        }
        (o >= 6 &&
          o < 20 &&
          o % 3 === 0 &&
          b(g(s, [0, 6, 0]), [3, 0.5, 3], l.O, [225, 238, 255, 0], 20, 0.35, 1.6, 0.2, [0, -4, 0]),
          o % 2 === 0 &&
            o < 22 &&
            b(s, 0.3, l.O, l.lt, 8, 0.3, 0.6, 2, void 0, [-0.2, 1, -0.2], [0.2, 1, 0.2]));
      },
    };
  }),
  (Q.sandstorm = (e) => {
    const t = e.yt,
      n = e.b,
      o = [];
    return {
      ue: 28,
      ve: (s) => {
        if ((s === 0 && Me(n, t), s === 2 || s === 8)) {
          const a = t.M.slice();
          ((a[1] += 0.4), ce(t, a));
        }
        if (
          ((s === 4 || s === 10) &&
            (Ct(t), Ot(t.M, [215, 180, 120, 1]), me(n, 0.35, 120), A(n, S.V, 0.6, 0.5)),
          s >= 10 && s < 26)
        ) {
          const a = L(s, 10, 25);
          for (let r = 0; r < 3; r++) {
            const i = s * 0.8 + r * 2.1,
              c = t.sp._ * 0.6 + 0.6 + a * 1.2;
            q(g(t.M, [Math.cos(i) * c, 0.3 + a * 3, Math.sin(i) * c]), [150, 120, 80, 1], 0.4, 0.4);
          }
          s % 2 === 0 &&
            b(
              g(t.M, [0, 0.3 + a * 2, 0]),
              [1 + a, 0.4, 1 + a],
              [222, 190, 130, 0.9],
              [180, 140, 80, 0],
              12,
              0.3,
              0.8,
              2.5,
              void 0,
              [-1, 0.5, -1],
              [1, 1.2, 1],
            );
        }
        s === 26 && Zn(n, o);
      },
    };
  }));
function gs(e) {
  return (t) => {
    const n = t.yt,
      o = t.Y,
      s = t.b,
      a = t.Kt.V ? I(o) : g(I(o), D(ct(Be(n.M, o.M)), 1.8));
    let r = null,
      i = null;
    return {
      ue: 48,
      ve: (c) => {
        const f = g(n.X, [0, n.sp.I + 1, 0]);
        if (
          (c === 0 && (It(s, n), (r = Qt(s, e.item, f, 0.35)), A(s, S.ui, 0.6, e.pitch || 1.2)),
          c < 16 && r !== null)
        ) {
          if (
            (c === 8 && (Pt(s, r), (r = Qt(s, e.item, f, 0.8)), A(s, S.up, 0.5, e.pitch || 1.2)),
            De(r, g(f, [0, Math.sin(c * 0.5) * 0.1, 0])),
            c % 2 === 0)
          )
            for (let u = 0; u < 3; u++) {
              const h = c * 0.7 + u * 2.1,
                m = 1.8 - L(c, 0, 15) * 1.4;
              q(g(f, [Math.cos(h) * m, (u - 1) * 0.3, Math.sin(h) * m]), e.xe, 0.35, 0.3);
            }
          c % 4 === 2 && b(f, 0.5, e.xe, e.colT, 8, 0.25, 0.4, 0.6);
        }
        if (c >= 16 && c < 28 && (r !== null || i)) {
          const u = L(c, 16, 27),
            h = g(Z(f, a, u), [0, Math.sin(u * Math.PI) * 1.5, 0]);
          (c === 16 &&
            rs.indexOf(e.item) >= 0 &&
            (Pt(s, r), (r = null), (i = is(s, n, e.item, f, a))),
            i ? Qs(i, h) : De(r, h),
            b(h, 0.2, e.xe, e.colT, 7, 0.3, 0.45, 0.4, e.Ct || [0, 0, 0]),
            c === 16 && A(s, S.ui, 0.7, 0.8));
        }
        (c === 28 &&
          (Zs(s, i),
          Pt(s, r),
          (r = null),
          cr(a, e.xe, e.colT, 34),
          e.burst && b(a, 0.4, e.xe, e.colT, 35, 0.32, 1, 4, [0, -6, 0]),
          e.hitFx && ji(Object.assign({ X: a }, e.hitFx)),
          t.Kt.V && (me(s, 0.8, 250), A(s, S.V, 1, e.pitch || 1))),
          t.Kt.V && Ie(o, c, 28, 12, 0.12));
      },
    };
  };
}
((Q.weatherball = gs({ item: "White Concrete", xe: l.O, colT: l._t, pitch: 1.3 })),
  (Q.weatherball_sun = gs({
    item: "Fireball",
    xe: l.Ze,
    colT: l.Et,
    Ct: [0, 3, 0],
    burst: "Fireball",
    pitch: 0.8,
    hitFx: { Tt: 0.5, c0: l.fire, c1: l.Et, n: 20, size: 0.4, wt: 0.6, $: 3, Ct: [0, 4, 0] },
  })),
  (Q.weatherball_snow = gs({
    item: "Iceball",
    xe: l.ice,
    colT: l.lt,
    Ct: [0, -2, 0],
    burst: "Snowball",
    pitch: 1.6,
    hitFx: { Tt: 0.6, c0: l.O, c1: l.lt, n: 22, size: 0.22, wt: 0.9, $: 2.5, Ct: [0, -3, 0] },
  })),
  (Q.weatherball_sand = gs({
    item: "Sand",
    xe: [222, 190, 130, 1],
    colT: [180, 140, 80, 0],
    Ct: [0, -2, 0],
    burst: "Pebble",
    pitch: 0.6,
    hitFx: {
      Tt: 0.6,
      c0: [222, 190, 130, 1],
      c1: [180, 140, 80, 0],
      n: 22,
      size: 0.35,
      wt: 0.8,
      $: 3.5,
    },
  })),
  (Q.weatherball_moon = gs({
    item: "Moonstone Orb",
    xe: [210, 200, 255, 1],
    colT: l.tt,
    burst: "Moonstone",
    pitch: 0.7,
    hitFx: { Tt: 0.5, c0: l.le, c1: l.tt, n: 22, size: 0.35, wt: 0.7, $: 2.5 },
  })));
function Xl(e, t) {
  return (n) => ({
    ue: 18,
    ve: (o) => {
      const s = I(e),
        a = e.sp.I * 0.5 + 0.8;
      if ((o === 0 && A(n.b, S.ui, 0.6, 1.8), t === "reckless"))
        o % 2 === 0 &&
          b(
            [s[0], e.M[1] + 0.1, s[2]],
            [0.6, 0.05, 0.6],
            [255, 160, 40, 1],
            l.et,
            14,
            0.3,
            0.6,
            0.4,
            [0, 6, 0],
          );
      else if (t === "sheerforce")
        ((o === 0 || o === 6) && Ze(e.M, 0.8 + o * 0.15, l.te, 12),
          o % 3 === 0 && b(s, 0.3, l.te, l.gt, 12, 0.3, 0.4, 3),
          o === 0 && me(n.b, 0.3, 150));
      else if (t === "thickhide") {
        const r = Be(e.M, e.ne.M),
          i = g(s, D(r, 0.9));
        o < 12 &&
          b(
            i,
            [Math.abs(r[2]) * 0.6 + 0.05, 0.5, Math.abs(r[0]) * 0.6 + 0.05],
            [210, 170, 110, 1],
            void 0,
            12,
            0.25,
            0.25,
            0.05,
          );
      } else if (t === "souryoku")
        (o % 2 === 0 && Ze(e.M, 1.6 - o * 0.07, l.be, 10),
          o % 3 === 0 &&
            b(s, 0.6, l.be, l.Pt, 10, 0.25, 0.5, 0.5, void 0, [-0.2, 1, -0.2], [0.2, 2, 0.2]));
      else if (t === "flamebody") o % 2 === 0 && us(e, e.X, 16, 0.35);
      else if (t === "weakarmor")
        o === 2 &&
          (b(s, 0.4, l.Ae, l._t, 30, 0.3, 0.7, 3, [0, -6, 0]),
          Fe(n.b, "Iron Bar", s, 3, 0.15, 0.3, 18));
      else if (t === "superluck") {
        if (o % 2 === 0) {
          const r = Math.random() * Math.PI * 2;
          q(
            [s[0] + Math.cos(r) * a, s[1] + Math.random() * e.sp.I * 0.6, s[2] + Math.sin(r) * a],
            l.we,
            0.4,
            0.4,
          );
        }
        o === 8 && b(g(s, [0, e.sp.I * 0.6 + 0.3, 0]), 0.05, l.we, l.ye, 25, 0.25, 0.6, 3);
      } else if (t === "undyingknight") {
        if (o < 14)
          for (let r = 0; r < 3; r++) {
            const i = o * 0.5 + (r * Math.PI * 2) / 3,
              c = 1.8 * (1 - o / 14);
            q(
              [s[0] + Math.cos(i) * c, s[1] + 0.8 * (1 - o / 14), s[2] + Math.sin(i) * c],
              r === 1 ? l.O : l.le,
              0.35,
              0.3,
            );
          }
        o === 14 && (b(s, 0.2, l.le, l.tt, 40, 0.35, 0.7, 4), me(n.b, 0.4, 200));
      } else if (t === "clearbody")
        o % 3 === 0 &&
          b(s, [e.sp._, e.sp.I * 0.5, e.sp._], [230, 245, 255, 0.8], l.ye, 10, 0.3, 0.4, 1.5);
      else if (t === "intimidate") {
        const r = Be(e.M, e.ne.M);
        if (o < 10 && o % 2 === 0) {
          const i = g(e.M, g(D(r, e.sp._ * 0.5 + 0.05), [0, e.sp.I * 0.8, 0]));
          (q(g(i, D(ct(r), 0.15)), l.te, 0.3, 0.2), q(g(i, D(ct(r), -0.15)), l.te, 0.3, 0.2));
        }
        o === 8 && (Qn(Z(s, I(e.ne), 0.5), r, 1, l.te, 12), me(n.b, 0.4, 200));
      } else if (t === "sunbathe")
        (o % 2 === 0 &&
          b(
            [s[0], e.M[1] + e.sp.I + 2.5, s[2]],
            [0.8, 0.1, 0.8],
            l.Ze,
            l.et,
            10,
            0.3,
            0.6,
            0.2,
            [0, -9, 0],
          ),
          o === 6 && Ze(e.M, 1, l.de, 12));
      else if (t === "hibernate") {
        if (o % 4 === 0) {
          const r = [s[0] + 0.3, e.M[1] + e.sp.I + 0.3, s[2]];
          for (let i = 0; i < 3; i++)
            q([r[0] + i * 0.25, r[1] + i * 0.3 + o * 0.03, r[2]], l.O, 0.3 - i * 0.05, 0.5);
        }
        o === 10 && b(s, 0.5, l.Qe, l.Pt, 10, 0.25, 0.6, 0.3, [0, 4, 0]);
      } else if (t === "chillskin")
        o % 2 === 0 && b(s, [e.sp._, e.sp.I * 0.5, e.sp._], l.ice, l.lt, 10, 0.3, 0.6, 0.2);
      else if (t === "nighthunter") {
        const r = Be(e.M, e.ne ? e.ne.M : g(e.M, [0, 0, 1]));
        if (o < 12 && o % 3 === 0) {
          const i = g(e.M, g(D(r, e.sp._ * 0.5 + 0.05), [0, e.sp.I * 0.75, 0]));
          (q(g(i, D(ct(r), 0.12)), l.le, 0.3, 0.25), q(g(i, D(ct(r), -0.12)), l.le, 0.3, 0.25));
        }
        o === 0 && b(s, [e.sp._, e.sp.I * 0.5, e.sp._], l.dark, l.ut, 16, 0.4, 0.7, 0.2);
      } else if (t === "grudgebody") {
        const r = e.ne ? I(e.ne) : s;
        (o % 2 === 0 && q(Z(s, r, Math.min(1, o / 12)), l.le, 0.4, 0.4),
          o === 12 && b(r, 0.5, l.le, l.tt, 16, 0.3, 0.6, 1));
      } else if (t === "hardhoof")
        (o === 0 || o === 6) &&
          (Ze(e.M, 0.6 + o * 0.1, l.Ke, 10),
          b([s[0], e.M[1] + 0.1, s[2]], [0.5, 0.05, 0.5], l.Ke, l.Wt, 10, 0.3, 0.4, 1.5),
          me(n.b, 0.2, 100));
      else if (t === "skittish" || t === "rattled")
        o % 3 === 0 &&
          b([s[0], e.M[1] + e.sp.I, s[2]], 0.3, l.je, l.Lt, 6, 0.2, 0.5, 1.2, [0, -8, 0]);
      else if (t === "drought")
        (o % 2 === 0 &&
          b([s[0], e.M[1] + 0.1, s[2]], [0.6, 0.05, 0.6], l.de, l.et, 12, 0.3, 0.6, 0.4, [0, 9, 0]),
          o === 6 && Ze(e.M, 1.4, l.we, 10));
      else if (t === "snowwarning")
        for (let r = 0; r < 3; r++) {
          const i = o * 0.6 + r * 2.1;
          q(
            [s[0] + Math.cos(i) * a, e.M[1] + 0.2 + o * 0.12, s[2] + Math.sin(i) * a],
            l.O,
            0.35,
            0.4,
          );
        }
      else if (t === "sandstream")
        o % 2 === 0 &&
          b(
            [s[0], e.M[1] + 0.2, s[2]],
            [0.8, 0.1, 0.8],
            [222, 190, 130, 1],
            [180, 140, 80, 0],
            14,
            0.3,
            0.8,
            2,
            void 0,
            [-1, 0.6, -1],
            [1, 1.2, 1],
          );
      else if (t === "cloudnine" || t === "harmony")
        (o % 3 === 0 && Ze(e.M, 0.6 + o * 0.12, t === "harmony" ? l.be : l.O, 10),
          o % 3 === 1 &&
            b(
              [s[0], e.M[1] + e.sp.I + 0.4, s[2]],
              [0.7, 0.15, 0.7],
              t === "harmony" ? l.we : [240, 240, 255, 0.9],
              l.ye,
              8,
              0.45,
              0.8,
              0.15,
            ));
      else if (t === "thickfat")
        for (let r = 0; r < 4; r++) {
          const i = o * 0.5 + (r * Math.PI) / 2;
          q(
            [s[0] + Math.cos(i) * a, s[1] + Math.sin(o * 0.6 + r) * 0.4, s[2] + Math.sin(i) * a],
            l.de,
            0.3,
            0.3,
          );
        }
      else if (t === "magmaarmor")
        for (let r = 0; r < 4; r++) {
          const i = o * 0.4 + (r * Math.PI) / 2;
          q(
            [s[0] + Math.cos(i) * a, s[1] + (r - 1.5) * 0.4, s[2] + Math.sin(i) * a],
            l.fire,
            0.3,
            0.3,
          );
        }
      else if (t === "steadfast")
        o % 2 === 0 &&
          b(
            [s[0], e.M[1] + 0.1, s[2]],
            [0.6, 0.05, 0.6],
            l.je,
            l.Lt,
            10,
            0.25,
            0.6,
            0.3,
            [0, 8, 0],
          );
      else if (t === "chillbody")
        o % 2 === 0 && b(s, [e.sp._, e.sp.I * 0.5, e.sp._], l.ice, l.lt, 12, 0.35, 0.7, 0.2);
      else if (t === "innerfocus") {
        const r = [s[0], e.M[1] + e.sp.I + 0.2, s[2]];
        for (let i = 0; i < 3; i++) {
          const c = o * 0.35 + (i * Math.PI * 2) / 3;
          q(
            [r[0] + Math.cos(c) * 0.6, r[1], r[2] + Math.sin(c) * 0.6],
            [200, 180, 255, 1],
            0.25,
            0.3,
          );
        }
      } else if (t === "ironbarbs") (o === 0 || o === 4) && b(s, 0.3, l.Ae, l._t, 16, 0.15, 0.3, 5);
      else if (t === "sharphorn")
        o % 3 === 0 &&
          q(
            [
              s[0] + (Math.random() - 0.5) * 0.4,
              e.M[1] + e.sp.I + 0.1,
              s[2] + (Math.random() - 0.5) * 0.4,
            ],
            l.Qe,
            0.4,
            0.3,
          );
      else if (t === "angerpoint")
        (o === 0 && (b(s, 0.4, l.te, l.gt, 30, 0.35, 0.6, 3), me(n.b, 0.5, 250)),
          o % 2 === 0 &&
            b(
              [s[0], e.M[1] + 0.1, s[2]],
              [0.6, 0.05, 0.6],
              l.te,
              l.gt,
              10,
              0.3,
              0.5,
              0.3,
              [0, 8, 0],
            ));
      else if (t === "stench")
        o % 2 === 0 &&
          b(
            s,
            [e.sp._ * 0.7, e.sp.I * 0.4, e.sp._ * 0.7],
            [140, 150, 60, 0.9],
            [80, 90, 30, 0],
            8,
            0.45,
            0.8,
            0.3,
          );
      else if (t === "flashfire") Mn(s, l.Ze, 1.6, 3);
      else if (t === "contrary")
        o % 2 === 0 &&
          (b(
            [s[0], e.M[1] + 0.1, s[2]],
            [0.5, 0.05, 0.5],
            l.te,
            void 0,
            6,
            0.25,
            0.5,
            0.2,
            [0, 5, 0],
          ),
          b(
            [s[0], e.M[1] + e.sp.I + 0.5, s[2]],
            [0.5, 0.05, 0.5],
            l.je,
            void 0,
            6,
            0.25,
            0.5,
            0.2,
            [0, -5, 0],
          ));
      else if (t === "soulresonance") {
        const r = Math.max(1, dr(e));
        for (let i = 0; i < r; i++) {
          const c = o * 0.35 + (i * Math.PI * 2) / r;
          q(
            [s[0] + Math.cos(c) * a, e.M[1] + 0.3 + o * 0.08, s[2] + Math.sin(c) * a],
            i % 2 ? l.O : l.We,
            0.35,
            0.3,
          );
        }
        o === 12 && b(s, 0.3, l.We, l.tt, 20, 0.3, 0.5, 2);
      } else if (
        t === "ironbody" ||
        t === "ironguard" ||
        t === "goldguard" ||
        t === "diamondguard"
      ) {
        const r = t === "goldguard" ? l.we : t === "diamondguard" ? l.Ue : l.Ae,
          i = Be(e.M, e.ne.M),
          c = g(s, D(i, e.sp._ * 0.5 + 0.5));
        (o < 14 &&
          o % 2 === 0 &&
          b(
            c,
            [Math.abs(i[2]) * 0.7 + 0.05, 0.7, Math.abs(i[0]) * 0.7 + 0.05],
            r,
            l.ye,
            14,
            0.25,
            0.25,
            0.05,
          ),
          o === 6 && (b(c, 0.1, l.O, void 0, 10, 0.4, 0.2, 2), A(n.b, S.click, 0.7, 0.7)));
      } else if (t === "moonguard")
        o % 2 === 0 &&
          b(
            g(s, [0, 2.5, 0]),
            [0.6, 0.3, 0.6],
            [220, 210, 255, 1],
            l.tt,
            8,
            0.3,
            0.6,
            0.1,
            [0, -8, 0],
          );
      else if (t === "stalker") {
        const r = Be(e.M, e.ne.M),
          i = ct(r),
          c = g(e.X, g(D(r, e.sp._ * 0.45), [0, e.sp.I * 0.9, 0]));
        (o % 2 === 0 && (q(g(c, D(i, 0.15)), l.te, 0.3, 0.2), q(g(c, D(i, -0.15)), l.te, 0.3, 0.2)),
          o % 3 === 0 && b(Z(s, I(e.ne), L(o, 0, 16)), 0.4, l.dark, l.ut, 8, 0.45, 0.5, 0.2));
      } else if (
        [
          "fluffy",
          "soundproof",
          "sapsipper",
          "naturalcure",
          "guts",
          "limber",
          "technician",
          "ironfist",
          "sturdy",
          "spectralfrost",
          "reaper",
          "regenerator",
          "adaptability",
          "toughclaws",
          "prankster",
          "noguard",
          "compoundeyes",
          "rockhead",
          "defiant",
          "heatproof",
          "earlybird",
          "stamina",
          "blaze",
          "hungry",
          "lastone",
          "hustle",
          "berserk",
          "wool",
          "skilllink",
          "keeneye",
          "sniper",
          "rottenbody",
          "undead",
          "oblivious",
          "unaware",
          "hunterseye",
          "spiritfur",
          "antler",
          "icebody",
          "dodge",
          "tsukenerau",
          "chlorophyll",
          "solarpower",
          "slushrush",
          "snowbody",
          "sandrush",
          "sandforce",
          "mooncradle",
        ].indexOf(t) >= 0
      ) {
        const r = _e[t].color,
          i = [
            parseInt(r.substr(1, 2), 16),
            parseInt(r.substr(3, 2), 16),
            parseInt(r.substr(5, 2), 16),
            1,
          ];
        if (t === "sturdy" && o === 0)
          (b(s, [e.sp._ * 0.6, e.sp.I * 0.5, e.sp._ * 0.6], l.Ke, l.Wt, 30, 0.35, 0.5, 1),
            me(n.b, 0.4, 200));
        else if (t === "reaper" && o % 3 === 0) {
          const c = o * 0.5;
          for (let f = 0; f < 6; f++)
            q(
              [
                s[0] + Math.cos(c + f * 0.25) * a,
                s[1] + 0.5 - f * 0.1,
                s[2] + Math.sin(c + f * 0.25) * a,
              ],
              l.te,
              0.3,
              0.3,
            );
        } else
          t === "snowbody" && o % 2 === 0
            ? b(s, 0.6, l.we, l.Pt, 8, 0.25, 0.7, 0.4, void 0, [-0.2, 1, -0.2], [0.2, 2, 0.2])
            : t === "guts" && o % 2 === 0
              ? b(
                  [s[0], e.M[1] + 0.1, s[2]],
                  [0.6, 0.05, 0.6],
                  l.fire,
                  l.Et,
                  12,
                  0.3,
                  0.6,
                  0.3,
                  [0, 7, 0],
                )
              : o % 3 === 0 &&
                (Ze(e.M, 0.8 + o * 0.06, i, 10),
                b(s, 0.4, i, [i[0], i[1], i[2], 0], 8, 0.25, 0.5, 1.2));
      } else
        t === "packbond" &&
          (o % 4 === 0 && Ze(e.M, 2.2 - o * 0.1, l.le, 12),
          o === 12 &&
            b(s, 0.3, l.le, l.tt, 25, 0.3, 0.6, 2, void 0, [-0.3, 1, -0.3], [0.3, 2, 0.3]));
    },
  });
}
function s0(e, t) {
  return (n) => ({
    ue: 20,
    ve: (o) => {
      const s = I(e);
      (o === 0 && A(n.b, t ? S.up : S.ui, 0.6, t ? 1.2 : 0.6),
        o % 2 === 0 &&
          b(
            t ? [s[0], e.M[1] + 0.1, s[2]] : [s[0], e.M[1] + e.sp.I + 0.6, s[2]],
            [0.6, 0.1, 0.6],
            t ? l.te : l.je,
            t ? l.gt : l.Lt,
            8,
            0.22,
            0.6,
            0.2,
            t ? [0, 4, 0] : [0, -4, 0],
          ));
    },
  });
}
function ia(e) {
  return (t) => ({
    ue: 18,
    ve: (n) => {
      n % 3 === 0 &&
        b(I(e), 0.6, l.be, l.Pt, 6, 0.18, 0.7, 0.4, void 0, [-0.2, 1, -0.2], [0.2, 2, 0.2]);
    },
  });
}
function ef(e) {
  return (t) => ({
    ue: 12,
    ve: (n) => {
      (n === 0 && b(I(e), 0.3, l.te, l.gt, 14, 0.18, 0.4, 2), Ie(e, n, 0, 8, 0.1));
    },
  });
}
function tf(e, t) {
  return (n) => {
    const o = wo(e);
    return {
      ue: 32,
      ve: (s) => {
        if ((s === 0 && (Me(n.b, e, 300), A(n.b, S.ui, 0.6, 0.8)), s === 2))
          for (const a of o) Xs(n.b, a[0], a[1], a[2], "Maple Leaves");
        if (s >= 2 && s < 12) {
          Ie(e, s, 2, 10, 0.12);
          const a = L(s, 2, 11);
          for (let r = 0; r < 2; r++) {
            const i = a * Math.PI * 4 + r * Math.PI;
            q(
              [e.M[0] + Math.cos(i) * 0.7, e.M[1] + a * e.sp.I, e.M[2] + Math.sin(i) * 0.7],
              l.Qe,
              0.28,
              0.5,
            );
          }
        }
        if (s === 12) {
          b(I(e), 0.4, l.te, l.gt, 16, 0.22, 0.5, 1.5);
          for (const a of o) dt(n.b, a[0], a[1], a[2]);
          Jn(n.b, 400);
        }
        if (t && t.hp > 0)
          for (let a = 0; a < 3; a++) {
            const r = Fi(L(s, 12 + a * 3, 26 + a * 3));
            if (r <= 0 || r >= 1) continue;
            const i = Z(I(e), I(t), r);
            ((i[1] += Math.sin(r * Math.PI) * 1.5), q(i, a === 1 ? l.te : l.be, 0.3, 0.35));
          }
        t &&
          t.hp > 0 &&
          s === 30 &&
          b(I(t), 0.5, l.be, l.Pt, 14, 0.2, 0.7, 0.5, void 0, [-0.2, 1, -0.2], [0.2, 2, 0.2]);
      },
    };
  };
}
function a0(e) {
  return (t) => ({
    ue: 18,
    ve: (n) => {
      if ((n === 0 && A(t.b, S.ui, 0.7, 2.5), n % 2 === 0)) {
        const o = I(e),
          s = e.sp.I * 0.5 + 0.4;
        for (let a = 0; a < 6; a++) {
          const r = Math.random() * Math.PI * 2;
          q(
            [
              o[0] + Math.cos(r) * s,
              o[1] + (Math.random() - 0.5) * e.sp.I * 1.3,
              o[2] + Math.sin(r) * s,
            ],
            a % 2 ? l.ice : l.O,
            0.3,
            0.5,
          );
        }
      }
    },
  });
}
function r0(e) {
  return (t) => ({
    ue: 12,
    ve: (n) => {
      (n === 0 && b(g(I(e), [0, e.sp.I * 0.7, 0]), 0.2, l.de, void 0, 10, 0.2, 0.4, 1.5),
        Ie(e, n, 0, 10, 0.08));
    },
  });
}
function nf(e) {
  return (t) => ({
    ue: 34,
    ve: (n) => {
      if ((n === 0 && (Me(t.b, e, 500), A(t.b, S.ui, 0.8, 0.5)), n >= 6)) {
        const o = $t(L(n, 6, 30));
        (ce(e, [e.M[0], e.M[1] - o * (e.sp.I + 0.3), e.M[2]]),
          n % 3 === 0 &&
            b(
              [e.M[0], e.M[1] + 0.2, e.M[2]],
              [0.6, 0.1, 0.6],
              l.ft,
              l.Ot,
              10,
              0.35,
              0.9,
              0.6,
              void 0,
              [-0.3, 1, -0.3],
              [0.3, 2, 0.3],
            ));
      }
      n === 31 && Da(e);
    },
  });
}
function wr(e, t) {
  return (n) => ({
    ue: 26,
    ve: (o) => {
      if (
        (o < 14 && e.Se === null && Ur(n.b, e),
        o === 0 &&
          (b(g(e.M, [0, 5, 0]), 0.05, l.O, void 0, 6, 1.6, 0.25, 0.1),
          b(g(e.M, [0, 5, 0]), 0.1, t ? l.te : l.je, l.ye, 30, 0.25, 0.6, 4),
          A(n.b, S.ui, 0.8, 1.6)),
        o < 14)
      ) {
        const a = $t(o / 13);
        (ce(e, [e.M[0], e.M[1] + 5 * (1 - a), e.M[2]]),
          q(g(e.X, [0, e.sp.I + 0.2, 0]), l.O, 0.2, 0.3));
      }
      if ((o === 14 && (ce(e, e.M.slice()), Ot(e.M, l.O), me(n.b, 0.3, 200)), o >= 14 && o < 20)) {
        const a = e.M.slice();
        ((a[1] += Math.sin(L(o, 14, 19) * Math.PI) * 0.3), ce(e, a));
      }
      o === 20 && Ct(e);
    },
  });
}
function of(e) {
  return (t) => ({
    ue: 40,
    ve: (n) => {
      if (n % 10 === 0) {
        const s = e.M.slice();
        (ce(e, s), b(g(I(e), [0, 1.5, 0]), 0.3, l.we, l.ye, 25, 0.25, 0.9, 3, [0, -3, 0]));
      }
      const o = e.M.slice();
      ((o[1] += Math.abs(Math.sin(n * 0.3)) * 0.4),
        ce(e, o),
        n === 0 && A(t.b, S.up, 1, 1),
        n === 39 && Ct(e));
    },
  });
}
const ie = {},
  Ue = {};
let kr = !1;
function ys(e, t, n, o, s) {
  kr = !0;
  let a = null;
  try {
    a = api.attemptSpawnMob(e, t, n, o, s);
  } finally {
    kr = !1;
  }
  return (a != null && sf(a), a);
}
function sf(e) {
  // 演出用のモブは、どの画面で出したものでも こうげき・おいかけ・ジャンプを しない(ボックス等を開いても おそってこない)
  (p(() => api.setMobAiState(e, "disabled", {}, { hold: !0 })),
    p(() => api.setMobSetting(e, "baseWalkingSpeed", 0)),
    p(() => api.setMobSetting(e, "baseRunningSpeed", 0)),
    p(() => api.setMobSetting(e, "hostilityRadius", 0)),
    p(() => api.setMobSetting(e, "attackDamage", 0)),
    p(() => api.setMobSetting(e, "secondaryAttackDamage", 0)),
    p(() => api.setMobSetting(e, "attackRadius", 0)),
    p(() => api.setMobSetting(e, "secondaryAttackRadius", 0)),
    p(() => api.setMobSetting(e, "chaseRadius", 0)),
    p(() => api.setMobSetting(e, "territoryRadius", 0)),
    p(() => api.setMobSetting(e, "stoppingRadius", 0)),
    p(() => api.setMobSetting(e, "attackInterval", 1e5)),
    p(() => api.setMobSetting(e, "attackImpulse", 0)),
    p(() => api.setMobSetting(e, "secondaryAttackImpulse", 0)),
    p(() => api.setMobSetting(e, "attackEffectName", null)),
    p(() => api.setMobSetting(e, "warpTargetSpecialAttackInfo", null)),
    p(() => api.setMobSetting(e, "chargeSpecialAttackInfo", null)),
    p(() => api.setMobSetting(e, "evadeInfo", null)),
    p(() => api.setMobSetting(e, "combatTetherInfo", null)),
    p(() => api.setMobSetting(e, "runAwayRadius", 0)),
    p(() => api.setMobSetting(e, "burstAttackInfo", null)),
    p(() => api.setMobSetting(e, "secondaryBurstAttackInfo", null)),
    p(() => api.setMobSetting(e, "attackItemName", null)),
    p(() => api.setMobSetting(e, "secondaryAttackItemName", null)),
    p(() => api.setMobSetting(e, "knockbackReceivedMultiplier", 0)),
    p(() => api.setMobSetting(e, "walkingJumpInfo", null)),
    p(() => api.setMobSetting(e, "runningJumpInfo", null)),
    p(() => api.setMobSetting(e, "baseJumpImpulseY", 0)),
    p(() => api.setMobSetting(e, "baseJumpImpulseXZ", 0)),
    p(() => api.setMobSetting(e, "jumpMultiplier", 0)),
    p(() => api.setMobSetting(e, "walkingSlideInfo", null)),
    p(() =>
      api.setMobSetting(
        e,
        "runningSl\
ideInfo",
        null,
      ),
    ));
}
((onWorldAttemptSpawnMob = () => {
  if (!kr) return "preventSpawn";
}),
  (onPlayerAttemptSpawnMob = () => "preventSpawn"));
// 表示用モブが「行動中」(おいかけ・こうげき等)になっていたら、すぐ止めて 敵意も消す(1秒ごと)
function mobHoldPass() {
  const pl = plist();
  for (const k in Ue) {
    const id = isNaN(+k) ? k : +k,
      s = p(() => api.getMobAiState(id));
    if (s && s.state === "disabled") continue;
    (p(() => api.setMobAiState(id, "disabled", {}, { hold: !0 })),
      pl.forEach((q) => p(() => api.passifyHostility(id, q))));
  }
}
function af() {
  const e = p(() => api.getMobIds()) || [];
  for (const t of e)
    Ue[t] === void 0 ? p(() => api.despawnMob(t)) : p(() => api.setMobAiState(t, "disabled", {}, { hold: !0 }));
}
function i0(e, t, n) {
  const o = j[e];
  n = n || os(e);
  const s = {};
  for (const a of it) s[a] = Kn(o, a, n);
  return {
    key: e,
    sp: o,
    name: o.name,
    G: o.G.slice(),
    q: t,
    vn: t === 0,
    ability: n.ability,
    abilityIdx: Math.max(0, o.se.indexOf(n.ability)),
    nature: n.nature,
    Ie: s,
    F: s.hp,
    hp: s.hp,
    Ye: s.hp,
    he: !1,
    ie: { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0 },
    status: null,
    It: 0,
    moves: n.moves.map((a) => ({ id: a, pp: F[a].pp, maxPp: F[a].pp })),
    Se: null,
    M: [0, 0, 0],
    X: [0, 0, 0],
    heading: 0,
    ne: null,
    St: !1,
    Ve: 0,
    flinched: !1,
    nt: null,
    ot: null,
    dome: [],
    jt: 0,
    _e: null,
    Te: 0,
    Re: -1,
    At: null,
    Je: !1,
    item: n.item || null,
    cf: n,
  };
}
function Xn(e) {
  return e.filter((t) => !t.he);
}
function et(e, t) {
  return e.J[t].filter((n) => (e.A ? e.A[t].indexOf(n) < 0 : n !== e.Q[t]));
}
function br(e, t, n) {
  const o = e.Q[t];
  (o && o !== n && evoWxLeave(e, o),
    o && o !== n && o.ot && (Pt(e, o.ot), (o.ot = null)),
    o &&
      o !== n &&
      ((o.nt = null),
      (o.dome = []),
      (o.drowsy = 0),
      (o.destinyBond = !1),
      (o.bound = null),
      (o.focus = !1),
      (o.Ee = 0),
      (o.Nt = !1),
      (o.salted = !1),
      (o.vt = !1),
      (o.ht = null),
      o.ability === "naturalcure" && o.status && o.hp > 0 && (o.status = null),
      o.ability === "regenerator" &&
        o.hp > 0 &&
        ((o.hp = Math.min(o.F, o.hp + J(o.F / 3))), (o.Ye = o.hp)),
      (o.flashFire = !1),
      dReset(o)),
    dReset(n),
    (n.M = dPos(e, t)),
    (n.X = n.M.slice()));
  for (const a of e.J) for (const r of a) r.bt = e;
  ((n.ie = { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0 }),
    (n.nt = null),
    (n.drowsy = 0),
    (n.destinyBond = !1),
    (n.bound = null),
    (n.focus = !1),
    (n.Te = 0),
    (n.Ve = 0),
    (n.St = !1),
    (n.flinched = !1),
    (n.Ee = 0),
    (n.Nt = !1),
    (n.salted = !1),
    (n.vt = !1),
    (n.ht = null),
    (n.jt = 0),
    (n._e = null),
    (n.At = null),
    (n.Je = !1),
    (n.choiceLock = null),
    (e.Q[t] = n));
  if (e.A) return void ((e.A[t][e.fs[t]] = n), (n.sl = e.fs[t]), (n.ne = dOpp(e, n)), (e.pe = !0));
  const s = e.Q[1 - t];
  ((n.ne = s || null), s && (s.ne = n), (e.pe = !0));
}
function xn(e, t) {
  e.Yt.push(t);
}
function M(e, t, n) {
  xn(e, {
    ue: n || (e.A ? 23 : Pl), // ダブルは 1ターンの メッセージが おおいので すこし みじかく
    start: () => {
      ((e.message = t),
        mt(e, (o, s) => {
          (p(() => z(o, "middleTextLower", [{ str: Vn(t, s), style: { color: "#ffffff" } }])),
            p(() => ee(o, Vn(t, s), { color: "#cbd5e1" })));
        }));
      for (const o of Bt(e))
        p(() => z(o, "middleTextLower", [{ str: Vn(t, -1), style: { color: "#ffffff" } }]));
    },
  });
}
function Sr(e, t, n, o) {
  xn(e, {
    ue: 0,
    start: () => {
      mt(e, (s, a) =>
        p(() =>
          Uo(
            s,
            [
              {
                str: Vn(typeof t == "function" ? t(a) : t, a),
                style: { color: (typeof n == "function" ? n(a) : n) || "#facc15" },
              },
            ],
            (o || 30) * 50,
          ),
        ),
      );
      for (const s of Bt(e))
        p(() =>
          Uo(
            s,
            [{ str: Vn(typeof t == "function" ? t(-1) : t, -1), style: { color: "#facc15" } }],
            (o || 30) * 50,
          ),
        );
    },
  });
}
function ca(e, t, n, o, s, a) {
  for (let r = 0; r < (a || 3); r++) {
    const i = o * 0.35 + r * ((Math.PI * 2) / (a || 3));
    q([e[0] + Math.cos(i) * t, n, e[2] + Math.sin(i) * t], s, 0.26, 0.3);
  }
}
const eo = {
    normal: {
      c: l.O,
      c2: l.de,
      deb: "White Concrete",
      fl: "Light Gray Concrete",
      amb: "spark",
      snd: 1,
      K: [255, 250, 220, 0.18],
    },
    fire: {
      c: l.fire,
      c2: l.Ze,
      deb: "Magma",
      fl: "Magma",
      amb: "ember",
      snd: 0.8,
      K: [255, 110, 30, 0.25],
    },
    ice: {
      c: l.ice,
      c2: l.O,
      deb: "Ice",
      fl: "Ice",
      amb: "snow",
      snd: 1.6,
      K: [150, 210, 255, 0.28],
    },
    grass: {
      c: l.be,
      c2: l.qt,
      deb: "Maple Leaves",
      fl: "Green Concrete",
      amb: "leaf",
      snd: 1.3,
      K: [120, 220, 90, 0.22],
    },
    rock: {
      c: l.Ke,
      c2: l.Oe,
      deb: "Pebble",
      fl: "Stone",
      amb: "dust",
      snd: 0.6,
      K: [170, 140, 90, 0.22],
    },
    steel: {
      c: l.Ae,
      c2: l.Ue,
      deb: "Iron Bar",
      fl: "Gray Concrete",
      amb: "spark",
      snd: 1.8,
      K: [200, 220, 255, 0.2],
    },
    dark: {
      c: l.dark,
      c2: l.te,
      deb: "Black Concrete",
      fl: "Black Concrete",
      amb: "smoke",
      snd: 0.7,
      K: [30, 0, 40, 0.4],
    },
    ghost: {
      c: l.le,
      c2: l.We,
      deb: null,
      fl: "Purple Concrete",
      amb: "wisp",
      snd: 0.9,
      K: [60, 20, 120, 0.32],
    },
  },
  kt = {
    night: [10, 10, 40, 0.45],
    moon: [40, 40, 110, 0.4],
    sun: [255, 200, 90, 0.22],
    blood: [90, 0, 20, 0.35],
    we: [255, 210, 80, 0.22],
    O: [255, 255, 255, 0.45],
  };
function ge(e, t, n, o, s, a, r, i, c) {
  const f = ct(t),
    u = Math.abs(f[0]),
    h = Math.abs(f[2]),
    m = c === "v";
  b(
    e,
    0.08,
    n,
    o || [n[0], n[1], n[2], 0],
    s,
    r || 0.26,
    i || 0.45,
    a || 5,
    void 0,
    m ? [-u, -1, -h] : [-1, -0.04, -1],
    m ? [u, 1, h] : [1, 0.04, 1],
  );
}
function la(e, t, n, o, s, a, r) {
  const i = [t[0] - e[0], t[1] - e[1], t[2] - e[2]],
    c = Math.hypot(i[0], i[1], i[2]) || 1,
    f = r || 0.12,
    u = [i[0] / c, i[1] / c, i[2] / c];
  b(
    e,
    0.12,
    n,
    o,
    s,
    a || 0.3,
    c / 10,
    10,
    void 0,
    [u[0] - f, u[1] - f, u[2] - f],
    [u[0] + f, u[1] + f * 1.5, u[2] + f],
  );
}
function lt(e, t, n, o) {
  const s = [n, n * 0.6, n];
  e === "ember"
    ? b(t, s, l.Ze, l.Et, o, 0.22, 0.9, 0.6, [0, 3, 0])
    : e === "snow"
      ? b(g(t, [0, n, 0]), s, l.O, l.lt, o, 0.2, 1.1, 0.2, [0, -2, 0])
      : e === "leaf"
        ? b(t, s, l.qt, l.an, o, 0.26, 1, 0.8, [0, -1, 0])
        : e === "dust"
          ? b(t, s, [190, 160, 120, 0.9], l.$t, o, 0.34, 0.9, 0.8, [0, -1.5, 0])
          : e === "smoke"
            ? b(t, s, l.Ne, l.ut, o, 0.45, 1.1, 0.3, [0, 1.2, 0])
            : e === "wisp"
              ? b(t, s, l.We, l.tt, o, 0.28, 1.2, 0.3, [0, 1.5, 0])
              : b(t, s, l.de, l.ye, o, 0.18, 0.5, 2.5);
}
function bt(e, t) {
  e &&
    e.Se !== null &&
    p(() => api.setLifeformScale(e.Se, evoBase(e) * t));
}
function sn(e, t, n, o, s, a) {
  const r = Math.max(1, Math.round(o * (a === void 0 ? 1 : a)));
  for (let i = 0; i <= r; i++) q(Z(e, t, i / o), n, s || 0.26, 0.22);
}
function an(e, t, n, o) {
  return g(e, g(D(t, n), [0, o, 0]));
}
const c0 = {
  note: [
    [0, 0],
    [0.1, 0.1],
    [0.1, 0.35],
    [0.1, 0.6],
    [0.25, 0.55],
    [-0.08, 0.02],
  ],
  heart: [
    [0, -0.3],
    [-0.2, -0.1],
    [0.2, -0.1],
    [-0.3, 0.1],
    [0.3, 0.1],
    [-0.15, 0.22],
    [0.15, 0.22],
    [0, 0.08],
  ],
  anger: [
    [-0.25, 0.1],
    [-0.1, 0.1],
    [0.1, 0.1],
    [0.25, 0.1],
    [-0.25, -0.1],
    [-0.1, -0.1],
    [0.1, -0.1],
    [0.25, -0.1],
    [-0.1, 0.25],
    [0.1, 0.25],
    [-0.1, -0.25],
    [0.1, -0.25],
  ],
  quest: [
    [-0.15, 0.3],
    [0, 0.38],
    [0.15, 0.3],
    [0.17, 0.15],
    [0.05, 0.05],
    [0, -0.08],
    [0, -0.32],
  ],
  zzz: [
    [-0.2, 0.2],
    [0, 0.2],
    [0.2, 0.2],
    [0.07, 0.07],
    [-0.07, -0.07],
    [-0.2, -0.2],
    [0, -0.2],
    [0.2, -0.2],
  ],
  star: [
    [0, 0.32],
    [0.1, 0.1],
    [0.3, 0.08],
    [0.14, -0.06],
    [0.2, -0.28],
    [0, -0.14],
    [-0.2, -0.28],
    [-0.14, -0.06],
    [-0.3, 0.08],
    [-0.1, 0.1],
  ],
};
function to(e, t, n, o, s) {
  for (const a of c0[e] || c0.star) q(an(t, n, a[0] * (s || 1.6), a[1] * (s || 1.6)), o, 0.22, 0.2);
}
function rf(e) {
  return (t) => cf(e, t);
}
function cf(e, t) {
  const n = t.yt,
    o = t.b,
    s = t.Y || n.ne,
    a = t.Kt || { V: !0 },
    r = eo[e.ty] || eo.normal,
    i = s ? Be(n.M, s.M) : [0, 0, 1],
    c = {
      o: e,
      b: o,
      u: n,
      f: s,
      d: i,
      ad: e.go === "warp" ? D(i, -1) : i,
      pp: ct(i),
      T: r,
      V: a.V !== !1,
      crit: !!a.crit,
      eff: a.eff || 1,
      hits: Math.max(1, a.hits || e.n || 1),
      c0: e.c || r.c,
      c1: e.c2 || r.c2,
      deb: e.deb === void 0 ? r.deb : e.deb,
      fl: e.fl === void 0 ? r.fl : e.fl,
      amb: e.amb || r.amb,
      P: Math.max(0.6, Math.min(1.5, (e.pw || 70) / 90)) * (e.big ? 1.25 : 1),
      ids: [],
      tiles: [],
      tr: [],
      end: 0,
      tinted: !1,
      camMoved: !1,
      launched: 0,
      lastImp: 0,
      firstImp: 0,
    };
  if (((c.pitch = r.snd), e.mat)) {
    const u = Yi[n.key] || Yi.ironguardian;
    ((c.c0 = u.xe), (c.c1 = l.O), (c.deb = u.bit), (c.carry = u.block));
  }
  ((c.carry = c.carry || e.carry), ff(c), p(() => fxOverlay(c)));
  const f = c.end + 2;
  return {
    ue: f + 1,
    ve: (u) => {
      for (const h of c.tr) u >= h[0] && u < h[0] + h[1] && h[2](u - h[0], u);
      u === f && lf(c);
    },
  };
}
function E(e, t, n, o) {
  (e.tr.push([t, n, o]), t + n > e.end && (e.end = t + n));
}
function Ne(e, t) {
  t && (je(e.b, t), (e.tinted = !0), (e.tintNow = t));
}
function Ge(e) {
  e.tinted && (je(e.b, null), (e.tinted = !1), (e.tintNow = null));
}
function l0(e, t, n) {
  !e.V ||
    !e.f ||
    E(e, t, 3, (o) => {
      e.launched || ce(e.f, g(e.f.M, D(e.d, o < 2 ? n || 0.18 : 0)));
    });
}
function lf(e) {
  (Zn(e.b, e.ids),
    fr(e.b, e.tiles),
    Ge(e),
    bt(e.u, 1),
    Ct(e.u),
    e.f && e.f.hp > 0 && e.f !== e.u && (bt(e.f, 1), Ct(e.f)),
    fxEnd(e),
    e.b.Q && e.b.Q[0] && e.b.Q[1] && p(() => Jn(e.b, 480)));
}
function Pn(e, t, n, o) {
  o && e.tiles.push(cs(e.b, t, n, o));
}
function rn(e, t, n, o) {
  if (o) for (const s of zl(e.b, t, n, o)) e.tiles.push(s);
}
function cn(e, t, n, o, s) {
  (Xs(e.b, t, n, o, s), e.tiles.push([t, n, o]));
}
function Oe(e, t, n, o) {
  const s = Qt(e.b, t, n, o || 0.5);
  return (s !== null && e.ids.push(s), s);
}
function tt(e, t) {
  t != null && (Pt(e.b, t), (e.ids = e.ids.filter((n) => n !== t)));
}
function ff(e) {
  const t = e.o,
    n = t.k;
  let o = 0;
  if ((t.sig && (o = pf(e, o)), p0[n] || d0[n])) {
    if (((p0[n] || d0[n])(e, o), t.ex)) for (const s of String(t.ex).split(" ")) ua[s] && ua[s](e);
    return;
  }
  if (t.go)
    (t.fast
      ? E(e, o, 1, () => It(e.b, e.u, 200))
      : (o = f0(e, o, t.sig ? 6 : 8, t.h === "punch" || t.h === "claw" ? "hand" : "body")),
      df(e, o));
  else {
    const s = ws[t.s] || ws.orb;
    (!t.fast && !s.noCharge
      ? (o = f0(e, o, t.sig ? 6 : t.s === "beam" ? 9 + Math.round(6 * e.P) : 9, s.at || "mouth"))
      : E(e, o, 1, () => It(e.b, e.u, 200)),
      s.run(e, o));
  }
  if (
    (e.lastImp && e.V && uf(e, e.lastImp + 3),
    t.sig && e.lastImp && e.V && hf(e, e.lastImp + 1),
    t.ex)
  )
    for (const s of String(t.ex).split(" ")) ua[s] && ua[s](e);
}
function uf(e, t) {
  const n = e.f,
    o = e.b,
    s = e.P >= 1.1 ? 16 : 11;
  E(e, t, s, (a) => {
    const r = I(n);
    (a % 2 === 0 && lt(e.amb, r, n.sp._ * 0.7, 6),
      a % 3 === 1 &&
        b(
          [n.M[0], n.M[1] + 0.15, n.M[2]],
          [n.sp._ * 0.7 + 0.4, 0.05, n.sp._ * 0.7 + 0.4],
          [e.c0[0], e.c0[1], e.c0[2], 0.8],
          [e.c1[0], e.c1[1], e.c1[2], 0],
          8,
          0.3,
          0.7,
          0.3,
          [0, 2, 0],
        ),
      e.P >= 1.1 &&
        a % 3 === 0 &&
        pt(
          [n.M[0], n.M[1] + n.sp.I * 0.6 + a * 0.08, n.M[2]],
          n.sp.I + 0.6,
          [e.c1[0], e.c1[1], e.c1[2], 0.5],
          0.4,
          0.3,
        ),
      a === 2 && A(o, S.ui, 0.25, 0.5 * e.pitch));
  });
}
function hf(e, t) {
  const n = e.f,
    o = e.b,
    s = e.o.orb || e.o.it || e.deb;
  E(e, t, 14, (a) => {
    const r = I(n);
    (a === 0 &&
      (s && Fe(o, s, r, 5, 0.32, 0.5, 20, 0.45),
      me(o, 0.8, 350),
      A(o, S.ok, 0.6, 0.8),
      b(r, 0.1, l.O, void 0, 8, 2.2, 0.25, 0.1)),
      a < 6 &&
        a % 2 === 0 &&
        (ge(g(n.M, [0, 0.2 + a * 0.25, 0]), e.d, e.c0, e.c1, 26, 4 + a, 0.32, 0.5, "h"),
        h0(r, e.d, a % 4 ? e.c1 : e.c0, 1 + a * 0.3)),
      a < 12 &&
        pt([n.M[0], n.M[1] + 3, n.M[2]], 6 * (1 - L(a, 6, 12)), a % 2 ? e.c0 : l.O, 0.45, 0.2),
      a % 2 === 1 &&
        b(
          r,
          [n.sp._ * 0.6, n.sp.I * 0.4, n.sp._ * 0.6],
          e.c0,
          l.ye,
          8,
          0.3,
          0.6,
          0.5,
          void 0,
          [-0.2, 1, -0.2],
          [0.2, 2, 0.2],
        ));
  });
}
function pf(e, t) {
  const n = e.u,
    o = e.b,
    s = 28,
    a = e.o.orb || e.o.it || e.deb || "Gold Coin",
    r = [];
  return (
    E(e, t, s, (i) => {
      if (i === 0) {
        (Me(o, n), Ne(e, e.o.K || e.T.K), A(o, S.up, 0.7, 0.6));
        for (let c = 0; c < 4; c++) {
          const f = Oe(e, a, I(n), 0.45);
          f !== null && r.push(f);
        }
      }
      if (
        (ps(r, g(n.M, [0, 0.3 + L(i, 0, s) * (n.sp.I + 0.6), 0]), n.sp._ * 0.6 + 0.9, i, 0.35, 0.1),
        i % 2 === 0 && Mn(I(n), i % 4 ? e.c0 : e.c1, 2.2, 3),
        i % 3 === 0 && ge(g(n.M, [0, 0.1, 0]), e.d, e.c0, null, 16, 2 + i * 0.15, 0.3, 0.5, "h"),
        i % 2 === 1 && lt(e.amb, I(n), n.sp._ * 0.7, 5),
        i === 10 && bt(n, 1.12),
        ce(n, g(n.M, [0, Math.sin(L(i, 0, s - 1) * Math.PI) * 0.45, 0])),
        i > 14 &&
          i % 2 === 0 &&
          pt([n.M[0], n.M[1] + 2.5, n.M[2]], 5, i % 4 ? e.c0 : l.O, 0.35, 0.2),
        (i === 16 || i === 22) &&
          (me(o, 0.45, 220),
          A(o, S.V, 0.6, i === 16 ? 0.5 : 0.7),
          ge(g(n.M, [0, 0.1, 0]), e.d, e.c1, e.c0, 30, 6, 0.32, 0.5, "h")),
        i === s - 1)
      ) {
        for (const c of r) tt(e, c);
        (b(I(n), 0.5, e.c0, l.ye, 30, 0.35, 0.45, 5), bt(n, 1), Ge(e));
      }
    }),
    t + s
  );
}
function f0(e, t, n, o) {
  const s = e.u,
    a = e.b,
    r = e.o,
    i = [];
  return (
    E(e, t, n, (c) => {
      const f =
        o === "mouth"
          ? bo(s)
          : o === "hand"
            ? hs(s)
            : o === "sky"
              ? g(s.M, [0, s.sp.I + 1.2, 0])
              : I(s);
      if (
        c === 0 &&
        (r.sig || It(a, s), A(a, e.T === eo.fire ? "fireBurn" : S.up, 0.45, 0.6 * e.pitch), r.orb)
      )
        for (let h = 0; h < (r.on || 3); h++) {
          const m = Oe(e, r.orb, f, r.os || 0.45);
          m !== null && i.push(m);
        }
      (i.length && ps(i, g(f, [0, 0.1, 0]), 1.3 - L(c, 0, n) * 0.7, c, 0.5, 0.15),
        c % 2 === 0 && Mn(f, c % 4 ? e.c0 : e.c1, 1.7 - L(c, 0, n) * 0.6, 3),
        c % 3 === 1 &&
          ge(g(s.M, [0, 0.08, 0]), e.d, e.c0, null, 12, 1.8 + c * 0.2, 0.24, 0.45, "h"),
        c % 2 === 1 &&
          b(
            [s.X[0], s.X[1] + s.sp.I * 0.45, s.X[2]],
            [s.sp._ * 0.55, s.sp.I * 0.45, s.sp._ * 0.55],
            e.c0,
            [e.c1[0], e.c1[1], e.c1[2], 0],
            6,
            0.24,
            0.5,
            0.3,
            [0, 4, 0],
          ),
        c % 3 === 2 && lt(e.amb, f, 0.5, 4),
        o === "mouth" && q(f, c % 2 ? l.O : e.c0, 0.2 + L(c, 0, n) * 0.5 * e.P, 0.15));
      const u = Math.sin(L(c, 0, n - 1) * Math.PI) * 0.12;
      if ((ce(s, g(s.M, g(D(e.d, -u), [0, -u * 0.6, 0]))), c === n - 1)) {
        b(f, 0.1, l.O, e.c0, 8, 0.7, 0.18, 0.3);
        for (const h of i) tt(e, h);
        A(a, S.ui, 0.5, 1.4 * e.pitch);
      }
    }),
    t + n
  );
}
function xe(e, t, n, o) {
  const s = e.b,
    a = e.f,
    r = e.d,
    i = e.o;
  if (!a) return;
  const c = (n || 1) * e.P;
  if (!e.V) {
    E(e, t, 10, (m) => {
      (m === 0 &&
        (b(g(I(a), D(e.pp, 0.9)), 0.3, l.ft, l.Ot, 16, 0.3, 0.5, 2), A(s, S.ui, 0.4, 0.6)),
        ce(a, g(a.M, D(e.pp, -1.1 * Math.sin(L(m, 0, 9) * Math.PI)))));
    });
    return;
  }
  const f = c >= 1.05,
    u = e.eff > 1,
    h = e.eff < 1;
  (t > e.lastImp && (e.lastImp = t),
    (!e.firstImp || t < e.firstImp) && (e.firstImp = t),
    E(e, t, 12, (m) => {
      const y = o || I(a);
      if (
        (m === 0 &&
          (c >= 1.1 || e.crit) &&
          !e.camMoved &&
          !e.cutDone &&
          ((e.cutDone = !0), (e.camMoved = !0), Me(s, a, 120)),
        m === 0 &&
          (b(y, 0.05, l.O, void 0, 6, 1.1 * c, 0.16, 0.2),
          b(y, 0.2, e.c0, [e.c1[0], e.c1[1], e.c1[2], 0], Math.round(26 * c), 0.32, 0.5, 6 * c),
          b(y, 0.1, e.c1, l.ye, Math.round(14 * c), 0.16, 0.3, 11),
          ge(y, r, e.c0, e.c1, Math.round(22 * c), 5.5 * c, 0.28, 0.4, "v"),
          Ot(a.M, e.T === eo.ice ? l.O : e.T === eo.dark ? l.Ne : l.Oe),
          lt(e.amb, y, a.sp._ * 0.6, Math.round(10 * c)),
          e.deb && !h && Fe(s, e.deb, y, Math.round(1 + 2.2 * c), 0.22 + 0.06 * c, 0.32, 18, 0.32),
          A(s, S.V, 0.8 + 0.2 * Math.min(1, c), (e.crit ? 1.2 : 0.8) * e.pitch),
          me(s, (0.3 + 0.35 * c) * (e.crit ? 1.5 : 1), Math.round(140 + 130 * c)),
          e.crit &&
            ((e.tintPrev = e.tintNow),
            je(s, kt.O),
            b(y, 0.1, l.de, l.ye, 24, 0.3, 0.4, 8, void 0, [-1, 0.2, -1], [1, 1, 1]),
            A(s, S.ok, 0.5, 1.6)),
          u && ge(g(a.M, [0, 0.15, 0]), r, e.c1, e.c0, 26, 7, 0.3, 0.5, "h"),
          h && b(y, 0.3, l.ft, l.Ot, 10, 0.3, 0.5, 1),
          f && e.fl && !i.nofl && e.tiles.length < 30 && rn(e, a.M, c >= 1.3 ? 2 : 1, e.fl)),
        m === 2 && e.crit && je(s, e.tintPrev || null),
        m === 3 &&
          f &&
          (b(y, 0.5, e.c1, [e.c0[0], e.c0[1], e.c0[2], 0], Math.round(20 * c), 0.6, 0.6, 2),
          ge(g(a.M, [0, 0.12, 0]), r, e.c0, null, 24, 4 + 2 * c, 0.3, 0.5, "h")),
        m === 5 && u && (b(y, 0.3, l.de, l.et, 18, 0.25, 0.5, 5), A(s, S.V, 0.6, 1.3)),
        m % 3 === 2 && lt(e.amb, y, a.sp._ * 0.5, 4),
        !e.launched)
      ) {
        const d =
          (0.35 + 0.45 * Math.min(1.4, c)) * Math.sin(L(m, 0, 9) * Math.PI) * (m < 10 ? 1 : 0);
        ce(a, g(a.M, g(D(e.ad, d), D(e.pp, (m % 2 ? 0.07 : -0.07) * (1 - L(m, 0, 9))))));
      }
    }));
}
function fa(e, t, n) {
  if (!e.V || !e.f) return;
  const o = e.f;
  E(e, t, 14, (s) => {
    s === 0 && (e.launched = 1);
    const a = s < 6 ? wt(L(s, 0, 6)) * n : n * (1 - $t(L(s, 6, 12)));
    (ce(o, g(o.M, g(D(e.d, 0.5 * L(s, 0, 12)), [0, a, 0]))),
      s < 6 && s % 2 === 0 && q(g(I(o), [0, a - 0.4, 0]), e.c1, 0.3, 0.3),
      s === 12 && (Ot(o.M, l.Oe), me(e.b, 0.35, 120), A(e.b, S.V, 0.5, 0.6)),
      s === 13 && (e.launched = 0));
  });
}
function df(e, t) {
  const n = e.u,
    o = e.f,
    s = e.b,
    a = e.o,
    r = e.d,
    i = a.go,
    c =
      i === "stay"
        ? n.M.slice()
        : i === "warp"
          ? g(o.M, D(r, 1.3 + o.sp._ * 0.4))
          : qi(n, a.h === "whip" ? 2.6 : 1.15);
  let f = t,
    u = n.M;
  if (i === "dash" || i === "roll" || i === "spin") {
    const d = g(n.M, D(r, -0.8)),
      w = i === "spin" ? 8 : 0;
    (w &&
      E(e, f, w, (x) => {
        (ko(n, (n.heading || 0) + 0.8),
          u0(n, e.c0, e.c1, x),
          x % 3 === 0 && A(s, S.click, 0.4, 0.8 + x * 0.1));
      }),
      (f += w),
      E(e, f, 11, (x) => {
        if (x < 5)
          (ce(n, Z(n.M, d, wt(L(x, 0, 4)))),
            x % 2 === 0 &&
              b(
                g(d, [0, 0.1, 0]),
                [0.3, 0.05, 0.3],
                l.Oe,
                l.$t,
                8,
                0.24,
                0.4,
                1.2,
                void 0,
                [-1, 0.5, -1],
                [1, 1, 1],
              ));
        else {
          const C = Z(d, c, $t(L(x, 5, 10)));
          (ce(n, C),
            b(g(C, [0, n.sp.I * 0.5, 0]), [0.3, n.sp.I * 0.3, 0.3], e.c0, l.ye, 8, 0.22, 0.3, 0.4),
            q(g(C, [0, 0.08, 0]), e.c1, 0.3, 0.5),
            (i !== "dash" || w) && (u0(n, e.c0, e.c1, x), ko(n, (n.heading || 0) + 0.9)),
            a.trail && x % 2 === 0 && Pn(e, C[0], C[2], a.trail));
        }
        x === 5 && A(s, S.open, 0.5, 0.7);
      }),
      (f += 10));
  } else if (i === "zig") {
    const d = [n.M, g(Z(n.M, c, 0.33), D(e.pp, 1.1)), g(Z(n.M, c, 0.66), D(e.pp, -1.1)), c];
    (E(e, f, 7, (w) => {
      const x = Math.min(2, Math.floor(w / 2.34)),
        C = (w - x * 2.34) / 2.34,
        v = Z(d[x], d[x + 1], ss(C));
      (sn(g(n.X, [0, n.sp.I * 0.5, 0]), g(v, [0, n.sp.I * 0.5, 0]), l.O, 4, 0.3),
        ce(n, v),
        b(
          g(v, [0, n.sp.I * 0.5, 0]),
          [n.sp._ * 0.4, n.sp.I * 0.4, n.sp._ * 0.4],
          e.c0,
          l.ye,
          10,
          0.3,
          0.6,
          0.1,
        ),
        w % 2 === 0 && A(s, S.click, 0.4, 1.6 + w * 0.1));
    }),
      (f += 7));
  } else if (i === "leap" || i === "fly") {
    const d = i === "fly" ? 3.6 : 2.4,
      w = i === "fly" ? 14 : 11;
    (E(e, f, w, (x) => {
      const C = g(Z(n.M, c, i === "fly" ? 0.25 : 0.5), [0, d, 0]);
      let v;
      if (i === "fly") v = x < 8 ? Z(n.M, C, wt(L(x, 0, 7))) : Z(C, c, $t(L(x, 9, w - 1)));
      else {
        const P = L(x, 0, w - 1);
        v = g(Z(n.M, c, P), [0, Math.sin(P * Math.PI) * d, 0]);
      }
      (ce(n, v),
        q(g(v, [0, n.sp.I * 0.5, 0]), x % 2 ? e.c0 : e.c1, 0.4, 0.5),
        i === "fly" &&
          x >= 9 &&
          la(g(v, [0, n.sp.I * 0.6, 0]), g(v, g(D(r, -2), [0, 2.5, 0])), e.c1, l.ye, 10, 0.32, 0.2),
        x === 0 && (Ot(n.M, l.Oe), A(s, S.open, 0.6, 0.8)),
        i === "fly" &&
          x === 8 &&
          (b(g(C, [0, n.sp.I * 0.5, 0]), 0.1, l.O, e.c0, 8, 1.2, 0.2, 0.2), A(s, S.up, 0.6, 1.4)));
    }),
      (f += w));
  } else
    i === "warp"
      ? (E(e, f, 8, (d) => {
          if (
            (d === 0 &&
              (b(I(n), [n.sp._ * 0.6, n.sp.I * 0.5, n.sp._ * 0.6], l.Ne, l.ut, 30, 0.5, 0.7, 1.2),
              A(s, S.close, 0.6, 0.6),
              ce(n, [n.M[0], V.y - 4, n.M[2]])),
            d > 0 && d < 7)
          ) {
            const w = Z(n.M, c, L(d, 1, 6));
            b(g(w, [0, 0.1, 0]), [0.3, 0.05, 0.3], e.c0, l.ut, 6, 0.4, 0.5, 0.1);
          }
          d === 7 &&
            (ce(n, c),
            oa(n),
            b(
              g(c, [0, n.sp.I * 0.5, 0]),
              [n.sp._ * 0.5, n.sp.I * 0.5, n.sp._ * 0.5],
              l.Ne,
              l.ut,
              24,
              0.45,
              0.6,
              1,
            ),
            A(s, S.open, 0.6, 1.4));
        }),
        (f += 8))
      : i === "dig" &&
        (E(e, f, 15, (d) => {
          if (
            (d === 0 &&
              (Fe(s, "Dirt", g(n.M, [0, 0.3, 0]), 4, 0.25, 0.35, 16, 0.35),
              rn(e, n.M, 1, "Dirt"),
              A(s, S.V, 0.6, 0.5)),
            d < 6 &&
              (ce(n, g(n.M, [0, -$t(L(d, 0, 5)) * (n.sp.I + 0.6), 0])),
              b(
                g(n.M, [0, 0.2, 0]),
                [0.6, 0.1, 0.6],
                l.Oe,
                l.$t,
                10,
                0.32,
                0.6,
                2,
                void 0,
                [-1, 0.8, -1],
                [1, 1.5, 1],
              )),
            d >= 6 && d < 14)
          ) {
            const w = Z(n.M, o.M, L(d, 6, 13));
            (b(
              g(w, [0, 0.15, 0]),
              [0.5, 0.05, 0.5],
              [150, 110, 70, 1],
              l.$t,
              12,
              0.35,
              0.6,
              2.2,
              void 0,
              [-0.6, 0.6, -0.6],
              [0.6, 1.4, 0.6],
            ),
              d % 2 === 0 && (Pn(e, w[0], w[2], e.o.trail || "Dirt"), me(s, 0.12, 60)));
          }
          d === 14 &&
            (Fe(s, "Dirt", g(o.M, [0, 0.3, 0]), 5, 0.3, 0.45, 18, 0.35),
            rn(e, o.M, 1, e.o.trail || "Dirt"),
            ce(n, g(c, [0, -0.5, 0])));
        }),
        (f += 15),
        fa(e, f, 1.6));
  if (e.carry) {
    let d = null;
    const w = f - t;
    E(e, t, w + 1, (x) => {
      const C = g(n.X, [0, n.sp.I + 0.9 + Math.sin(x * 0.5) * 0.1, 0]);
      (x === 0 && (d = Oe(e, e.carry, C, a.cs || 0.9)),
        De(d, x === w ? I(o) : C),
        x % 3 === 0 && q(C, e.c1, 0.3, 0.3),
        x === w && (tt(e, d), (d = null), Fe(s, e.deb || e.carry, I(o), 4, 0.3, 0.42, 18, 0.4)));
    });
  }
  const h = a.multi ? e.hits : a.rush || 1;
  let m = f;
  for (let d = 0; d < h; d++) (mf(e, m, c, d), (m += h > 1 ? 5 : 0));
  (a.drain && e.V && gf(e, m + 6),
    a.rec &&
      E(e, m + 4, 6, (d) => {
        (d === 0 && (b(I(n), 0.4, l.te, l.gt, 18, 0.26, 0.5, 2.5), A(s, S.V, 0.4, 1.5)),
          Ie(n, d, 0, 6, 0.12));
      }));
  const y = m + (a.h === "horn" || i === "dig" ? 8 : 5);
  i === "warp"
    ? E(e, y, 3, (d) => {
        d === 0 &&
          (b(I(n), 0.5, l.Ne, l.ut, 20, 0.45, 0.6, 1),
          Ct(n),
          b(I(n), 0.5, l.Ne, l.ut, 16, 0.4, 0.5, 1));
      })
    : E(e, y, 10, (d) => {
        const w = Fi(L(d, 0, 9)),
          x = Z(c, n.M, w);
        ((i === "leap" || i === "fly") && (x[1] += Math.sin(w * Math.PI) * 0.8),
          ce(n, x),
          d === 9 && Ct(n));
      });
}
function u0(e, t, n, o) {
  const s = [e.X[0], e.X[1] + e.sp.I * 0.5, e.X[2]],
    a = Math.max(e.sp._, e.sp.I) * 0.6 + 0.3;
  for (let r = 0; r < 4; r++) {
    const i = o * 0.9 + (r * Math.PI) / 2;
    q(
      g(s, [Math.cos(i) * a, Math.sin(i * 1.3) * a * 0.6, Math.sin(i) * a]),
      r % 2 ? t : n,
      0.3,
      0.3,
    );
  }
}
function mf(e, t, n, o) {
  const s = e.f,
    a = e.b,
    r = e.o,
    i = e.ad,
    c = e.pp,
    f = r.h || "slam",
    u = () => I(s),
    h = s.sp.I,
    m = Math.max(s.sp._, 0.8);
  if (f === "fang") {
    const y = [],
      d = r.jaw || "White Concrete";
    (E(e, t, 9, (w) => {
      const x = u(),
        C = g(x, [0, h * 0.5 + 0.7, 0]),
        v = g(x, [0, -h * 0.5 - 0.3, 0]);
      if (w === 0)
        for (let _ = 0; _ < 6; _++) {
          const K = Oe(e, d, _ < 3 ? C : v, 0.4);
          K !== null && y.push(K);
        }
      const P = w < 4 ? 0 : $t(L(w, 4, 7));
      for (let _ = 0; _ < y.length; _++) {
        const K = _ < 3,
          le = D(c, ((_ % 3) - 1) * 0.38);
        De(
          y[_],
          g(g(K ? C : v, g(le, D(i, -0.3))), [
            0,
            K ? -P * (h * 0.45 + 0.5) : P * (h * 0.4 + 0.25),
            0,
          ]),
        );
      }
      if (
        (w < 7 &&
          w % 2 === 0 &&
          (pt(g(C, D(i, -0.3)), 0.5, e.c0, 0.2, 0.2), pt(g(v, D(i, -0.3)), 0.5, e.c1, 0.2, 0.2)),
        w === 7 &&
          (b(x, [m * 0.5, 0.05, m * 0.5], l.O, void 0, 12, 0.5, 0.2, 0.3), A(a, S.click, 0.8, 0.6)),
        w === 8)
      )
        for (const _ of y) tt(e, _);
    }),
      xe(e, t + 7));
  } else if (f === "claw" || f === "cross" || f === "slash") {
    const y = f === "claw" ? 3 : f === "cross" ? 2 : 1,
      d = [];
    (E(e, t, 8, (w) => {
      const x = g(u(), D(i, -m * 0.45)),
        C = h * 0.55 + 0.5;
      if (f === "slash") {
        const v = L(w, 0, 4),
          P = -Math.PI * 0.85,
          _ = P + Math.PI * 1.2 * v;
        for (let K = 0; K <= 6; K++) {
          const le = P + ((_ - P) * K) / 6;
          q(
            an(x, c, Math.cos(le) * C * (o % 2 ? -1 : 1), Math.sin(le) * C),
            K > 4 ? l.O : e.c0,
            0.32,
            0.28,
          );
        }
        if (r.it) {
          if (w === 0) {
            const K = Oe(e, r.it, x, 0.9);
            K !== null && d.push(K);
          }
          De(d[0], an(x, c, Math.cos(_) * C * (o % 2 ? -1 : 1), Math.sin(_) * C));
        }
      } else {
        for (let v = 0; v < y; v++) {
          const P = L(w, v * 1.5, v * 1.5 + 3);
          if (P <= 0) continue;
          const _ = f === "cross" && v ? -1 : 1,
            K = f === "claw" ? (v - 1) * 0.35 : 0,
            le = an(x, c, -C * 0.7 * _ + K, C * 0.7),
            fe = an(x, c, C * 0.7 * _ + K, -C * 0.7);
          sn(le, fe, P < 1 ? l.O : e.c0, 5, 0.3, P);
        }
        if (r.it && w === 0) {
          const v = Oe(e, r.it, an(x, c, 0, C), 0.8);
          v !== null && d.push(v);
        }
        d[0] && De(d[0], an(x, c, C * (L(w, 0, 6) * 2 - 1) * 0.8, C * (1 - L(w, 0, 6) * 2) * 0.6));
      }
      if (
        (w === 1 && A(a, S.click, 0.7, 1.4 * e.pitch),
        w === 6 && f !== "slash" && b(x, [0.05, C * 0.6, 0.05], l.O, e.c0, 16, 0.3, 0.3, 1),
        w === 7)
      ) {
        for (const v of d) tt(e, v);
        if (((d.length = 0), r.scar)) {
          const v = g(s.M, D(i, -1.3));
          (Pn(e, v[0] + c[0] * 0.6, v[2] + c[2] * 0.6, r.scar),
            Pn(e, v[0] - c[0] * 0.6, v[2] - c[2] * 0.6, r.scar));
        }
      }
    }),
      xe(e, t + (f === "slash" ? 3 : 5)));
  } else if (f === "punch" || f === "kick") {
    let y = null;
    (E(e, t, 6, (d) => {
      const w = g(u(), g(D(i, -m * 0.5), D(c, f === "punch" ? (o % 2 ? 0.3 : -0.3) : 0)));
      if (
        (f === "kick" && d < 4 && ko(e.u, (e.u.heading || 0) + Math.PI / 2), f === "kick" && d < 4)
      ) {
        const x = d * 1.4;
        q(an(w, c, Math.cos(x) * 0.9, Math.sin(x) * 0.6 - 0.3), e.c0, 0.35, 0.3);
      }
      (d === 0 && r.it && (y = Oe(e, r.it, g(w, D(i, -0.6)), 0.6)),
        y !== null && De(y, g(w, D(i, -0.6 + L(d, 0, 2) * 0.5))),
        d === 1 &&
          (b(w, 0.05, e.c0, void 0, 5, 1, 0.15, 0.1), ge(w, i, l.O, e.c0, 18, 6, 0.24, 0.3, "v")),
        d === 5 && (tt(e, y), (y = null)));
    }),
      xe(e, t + 1, e.hits > 1 ? 0.75 : 1));
  } else
    f === "horn"
      ? (E(e, t, 4, (y) => {
          const d = u();
          pt(g(d, [0, -h * 0.3 + y * 0.4, 0]), 1.2, y % 2 ? l.O : e.c0, 0.25, 0.25);
        }),
        xe(e, t),
        fa(e, t + 1, 1.3 + e.P * 0.4))
      : f === "whip"
        ? (E(e, t, 10, (y) => {
            const d = hs(e.u),
              w = u(),
              x = Math.sin(y * 0.9) * 1.4;
            for (let C = 0; C <= 7; C++) {
              const v = C / 7;
              q(
                g(
                  Z(d, w, v),
                  g(D(c, Math.sin(v * Math.PI) * x), [0, Math.sin(v * Math.PI) * 0.8, 0]),
                ),
                C % 2 ? e.c0 : e.c1,
                0.3,
                0.2,
              );
            }
            (y === 3 || y === 8) && A(a, S.click, 0.7, 1.8);
          }),
          xe(e, t + 3, 0.7),
          xe(e, t + 8, 0.8))
        : f === "grab"
          ? (E(e, t, 12, (y) => {
              const d = 1 - L(y, 0, 10) * 0.45;
              for (let w = 0; w < 2; w++)
                ca(
                  s.M,
                  s.sp._ * 0.9 * d + 0.3,
                  s.M[1] + 0.3 + w * h * 0.45,
                  y + w * 3,
                  w ? e.c1 : e.c0,
                  3,
                );
              (Ie(s, y, 0, 12, 0.1), y % 3 === 0 && A(a, S.click, 0.5, 0.8 + y * 0.05));
            }),
            xe(e, t + 11))
          : f === "body"
            ? (E(e, t, 4, (y) => {
                (y === 0 &&
                  (rn(e, s.M, e.P >= 1.1 ? 2 : 1, e.fl || "Stone"),
                  ge(g(s.M, [0, 0.1, 0]), i, l.Oe, l.$t, 30, 7, 0.4, 0.6, "h"),
                  Fe(a, e.deb || "Pebble", g(s.M, [0, 0.4, 0]), 4, 0.35, 0.4, 18, 0.35),
                  bt(s, 0.85)),
                  y === 3 && bt(s, 1));
              }),
              xe(e, t, 1.15))
            : xe(e, t);
}
function gf(e, t) {
  const n = e.f,
    o = e.u;
  E(e, t, 16, (s) => {
    for (let a = 0; a < 2; a++) {
      const r = ((s + a * 5) % 12) / 12,
        i = Z(I(n), I(o), r);
      ((i[1] += Math.sin(r * Math.PI) * 1),
        q(g(i, D(e.pp, Math.sin(r * 9 + a) * 0.3)), a ? l.te : l.be, 0.3, 0.35));
    }
    s === 15 &&
      (b(I(o), 0.5, l.be, l.Pt, 24, 0.24, 0.8, 1.4, void 0, [-0.3, 1, -0.3], [0.3, 2, 0.3]),
      A(e.b, S.coin, 0.5, 1.2));
  });
}
function no(e, t) {
  return e.V ? t : g(g(t, D(e.pp, 1.6)), D(e.d, 1.5));
}
const ws = {
  orb: {
    at: "mouth",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.o,
        a = e.f;
      let r = null;
      const i = s.it && rs.indexOf(s.it) >= 0,
        c = () => g(bo(n), g(D(e.d, 0.7), [0, 0.3, 0]));
      E(e, t, 8, (h) => {
        const m = c(),
          y = 0.25 + h * 0.06 * e.P;
        (b(m, y, e.c0, e.c1, 8, 0.3 + h * 0.03, 0.2, -1.5),
          q(m, h % 2 ? l.O : e.c1, 0.4 + h * 0.06 * e.P, 0.2),
          h % 2 === 0 && Mn(m, e.c1, 1.2, 2),
          h === 0 &&
            s.it &&
            (r = i ? is(o, n, s.it, m, I(a)) : { id: Oe(e, s.it, m, s.is || 0.7), real: !1 }),
          h === 7 && A(o, S.open, 0.6, 0.8 * e.pitch));
      });
      const f = s.slow ? 12 : 8,
        u = no(e, I(a));
      (E(e, t + 8, f, (h) => {
        const m = L(h, 0, f - 1),
          y = g(
            Z(c(), u, $t(m)),
            g(D(e.pp, Math.sin(m * 7) * 0.25), [0, Math.sin(m * Math.PI) * (s.arc || 0.4), 0]),
          );
        (b(y, 0.3 * e.P, e.c0, e.c1, 10, 0.36 * e.P, 0.3, 0.4),
          q(y, l.O, 0.35 * e.P, 0.15),
          h % 2 === 0 && lt(e.amb, y, 0.3, 3),
          r && Qs(r, y),
          h === f - 1 &&
            r &&
            (Zs(o, r), r.id !== null && (e.ids = e.ids.filter((d) => d !== r.id)), (r = null)));
      }),
        xe(e, t + 8 + f - 1, 1.2),
        e.V &&
          E(e, t + 8 + f, 3, (h) => {
            h === 1 && b(I(a), 0.4, e.c0, l.ye, 30, 0.5, 0.5, 3);
          }));
    },
  },
  beam: {
    at: "mouth",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = 14 + Math.round(8 * (e.P - 0.6)),
        i = 0.24 + 0.12 * e.P,
        c = no(e, I(s));
      (E(e, t, r, (f) => {
        const u = bo(n),
          h = Math.min(1, (f + 1) / 3),
          m = f >= r - 4 ? L(f, r - 4, r - 1) : 0;
        (f === 0 && (A(o, S.ui, 0.7, 1.8 * e.pitch), e.P >= 1.2 && Ne(e, a.K || e.T.K)),
          ur(Z(u, c, m), Z(u, c, h), 1, f % 2 ? l.O : e.c0, e.c1, i));
        for (let y = 0; y < 2; y++) {
          const d = f * 1.1 + y * Math.PI,
            w = (f * 0.17 + y * 0.5) % 1,
            x = Z(u, c, w * h);
          q(g(x, g(D(e.pp, Math.cos(d) * i * 2), [0, Math.sin(d) * i * 2, 0])), e.c1, 0.26, 0.2);
        }
        (f % 3 === 0 && h0(u, e.d, e.c0, 0.6),
          e.V &&
            f > 3 &&
            f % 2 === 0 &&
            (b(c, 0.3, e.c0, l.ye, 10, 0.3, 0.3, 4), Ie(s, f, 4, r - 4, 0.12)),
          f % 4 === 0 && A(o, S.ui, 0.3, 1.6 + f * 0.03));
      }),
        xe(e, t + 3, 1),
        e.V && e.P >= 1.1 && xe(e, t + r - 2, 0.9),
        E(e, t + r, 1, () => {
          e.P >= 1.2 && Ge(e);
        }));
    },
  },
  wave: {
    at: "mouth",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = a.n || 4;
      a.K && E(e, t, 1, () => Ne(e, a.K));
      for (let i = 0; i < r; i++)
        E(e, t + i * 4, 8, (c) => {
          const f = bo(n),
            u = L(c, 0, 7),
            h = Z(f, no(e, I(s)), u);
          (Qn(h, e.d, 0.35 + u * (a.wide ? 2.2 : 1.3), (i + c) % 2 ? e.c0 : e.c1, 7),
            c === 0 &&
              (A(o, a.snd || S.ui, 0.5, (0.7 + i * 0.12) * e.pitch),
              ge(f, e.d, e.c0, null, 10, 3, 0.22, 0.3, "v")),
            c === 7 && e.V && ge(I(s), e.d, e.c1, e.c0, 14, 4, 0.26, 0.35, "v"));
        });
      xe(e, t + 7, 0.9);
      for (let i = 1; i < r; i++) l0(e, t + i * 4 + 7, 0.15);
      E(e, t + r * 4 + 6, 1, () => Ge(e));
    },
  },
  breath: {
    at: "mouth",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = 16,
        i = no(e, I(s));
      (a.K && E(e, t, 1, () => Ne(e, a.K)),
        E(e, t, r, (c) => {
          const f = bo(n);
          if (
            (la(f, i, e.c0, [e.c1[0], e.c1[1], e.c1[2], 0], 14, 0.34 * e.P, 0.1),
            la(f, i, e.c1, l.ye, 8, 0.5 * e.P, 0.2),
            c % 3 === 0 &&
              a.it &&
              ea(o, a.it, f, D(Be(f, i), Math.hypot(i[0] - f[0], i[2] - f[2]) / 8), 10, 0.4, !0),
            c % 3 === 1 && lt(e.amb, Z(f, i, 0.5), 0.6, 5),
            e.V &&
              c > 5 &&
              c % 2 === 0 &&
              (b(i, [s.sp._ * 0.5, s.sp.I * 0.4, s.sp._ * 0.5], e.c0, l.ye, 10, 0.32, 0.4, 2),
              Ie(s, c, 6, r - 6, 0.1)),
            c % 4 === 0 && A(o, e.T === eo.fire ? "fireBurn" : S.ui, 0.5, 0.9 * e.pitch),
            e.V && a.fl !== 0 && c === 9 && e.fl)
          ) {
            const u = Z(n.M, s.M, 0.75);
            (Pn(e, u[0], u[2], e.fl), rn(e, s.M, 1, e.fl));
          }
        }),
        xe(e, t + 6, 0.9),
        E(e, t + r, 1, () => Ge(e)));
    },
  },
  rain: {
    at: "sky",
    run: (e, t) => {
      const n = e.b,
        o = e.f,
        s = e.o,
        a = s.multi ? e.hits : s.n || Math.round(3 + 2 * e.P),
        r = s.it || e.deb || "Stone",
        i = () => g(o.M, [0, o.sp.I + 4.5, 0]);
      E(e, t, 8 + a * 3, (c) => {
        (c === 0 && (Me(n, o, 400), (e.camMoved = !0), s.K && Ne(e, s.K)),
          c % 2 === 0 &&
            b(
              i(),
              [1.8, 0.3, 1.8],
              s.cloud || l.ft,
              [e.c1[0], e.c1[1], e.c1[2], 0],
              12,
              0.6,
              0.7,
              0.3,
            ),
          c < 8 &&
            c % 2 === 1 &&
            ge(g(o.M, [0, 0.12, 0]), e.d, e.c0, null, 14, 2 + c * 0.25, 0.24, 0.4, "h"),
          c === 6 && A(n, S.open, 0.6, 0.6 * e.pitch));
      });
      for (let c = 0; c < a; c++) {
        const f = t + 8 + c * 3,
          u = c === Math.floor((a - 1) / 2) || s.multi,
          h = u ? [0, 0, 0] : [Math.cos(c * 2.4) * 1.3, 0, Math.sin(c * 2.4) * 1.3];
        let m = null;
        (E(e, f, 7, (y) => {
          const d = g(i(), h),
            w = g(u && e.V ? I(o) : g(o.M, h), [0, u ? 0 : 0.3, 0]);
          y === 0 && (m = Oe(e, r, d, s.is || (s.big ? 1.1 : 0.7)));
          const x = Z(d, w, $t(L(y, 0, 5)));
          (De(m, x),
            q(g(x, [0, 0.4, 0]), e.c1, 0.3, 0.3),
            y === 5 &&
              (tt(e, m),
              (m = null),
              Ot(g(o.M, h), e.T === eo.ice ? l.O : l.Oe),
              Fe(n, e.deb || r, w, 2, 0.2, 0.3, 14, 0.3),
              A(n, S.V, 0.5, (0.6 + c * 0.07) * e.pitch),
              !u && e.fl && e.tiles.length < 24 && Pn(e, o.M[0] + h[0], o.M[2] + h[2], e.fl)));
        }),
          u && xe(e, f + 5, s.multi ? 0.6 : 1.1));
      }
      E(e, t + 12 + a * 3, 1, () => Ge(e));
    },
  },
  rise: {
    at: "body",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = a.pil === void 0 ? e.fl : a.pil,
        i = a.big || e.P >= 1.1 ? 3 : 2;
      let c = t;
      (E(e, c, 6, (u) => {
        const h = Math.sin(L(u, 0, 5) * Math.PI) * 0.5;
        (ce(n, g(n.M, [0, h, 0])),
          u === 5 && (Ot(n.M, l.Oe), me(o, 0.4, 150), A(o, S.V, 0.7, 0.5)));
      }),
        (c += 6),
        a.line !== 0 &&
          (E(e, c, 8, (u) => {
            const h = Z(n.M, s.M, L(u, 0, 7));
            (b(
              g(h, [0, 0.2, 0]),
              [0.4, 0.1, 0.4],
              e.c0,
              e.c1,
              10,
              0.32,
              0.5,
              2.5,
              void 0,
              [-0.5, 0.8, -0.5],
              [0.5, 1.6, 0.5],
            ),
              u % 2 === 0 && e.fl && Pn(e, h[0], h[2], e.fl),
              u % 2 === 1 && e.deb && Fe(o, e.deb, g(h, [0, 0.3, 0]), 1, 0.12, 0.3, 12, 0.3));
          }),
          (c += 8)));
      const f = wo(s);
      (E(e, c, 16, (u) => {
        if ((u === 0 && (Me(o, s, 300), (e.camMoved = !0), A(o, S.V, 0.9, 0.5 * e.pitch)), r)) {
          if (u < 3) for (const h of f) cn(e, h[0], h[1] + u, h[2], r);
          if (u === 12)
            for (const h of f) {
              for (let m = 0; m < i; m++) dt(o, h[0], h[1] + m, h[2]);
              Fe(o, e.deb || r, [h[0] + 0.5, h[1] + 1, h[2] + 0.5], 1, 0.2, 0.3, 14, 0.3);
            }
        }
        if (r && u === 2 && i > 2) for (const h of f) cn(e, h[0], h[1] + 2, h[2], r);
        if (!r && u < 12)
          for (const h of f)
            pt(
              [h[0] + 0.5, h[1] + 0.2 + L(u, 0, 3) * i * 0.5, h[2] + 0.5],
              L(u, 0, 3) * i + 0.2,
              u % 2 ? e.c0 : e.c1,
              0.32,
              0.25,
            );
        if (u < 10 && u % 2 === 0)
          for (const h of f.slice(0, 2))
            lt(e.amb, [h[0] + 0.5, h[1] + i * 0.5, h[2] + 0.5], 0.4, 4);
      }),
        xe(e, c + 1, 1.1),
        a.up && fa(e, c + 2, 1.4));
    },
  },
  volley: {
    at: "mouth",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = a.multi ? e.hits : a.n || 3,
        i = a.it,
        c = i && rs.indexOf(i) >= 0;
      for (let f = 0; f < r; f++) {
        let u = null;
        const h = t + f * 4,
          m = a.slow ? 8 : 6,
          y = D(e.pp, ((f % 3) - 1) * 0.5);
        (E(e, h, m + 1, (d) => {
          const w = g(bo(n), y),
            x = no(e, g(I(s), D(y, 0.3))),
            C = L(d, 0, m - 1),
            v = g(Z(w, x, C), [0, Math.sin(C * Math.PI) * (a.arc || 0.3), 0]);
          (d === 0 &&
            (i && (u = c ? is(o, n, i, w, x) : { id: Oe(e, i, w, a.is || 0.5), real: !1 }),
            A(o, S.click, 0.5, (1.2 + f * 0.05) * e.pitch),
            ge(w, e.d, e.c0, null, 8, 2.5, 0.2, 0.25, "v")),
            u && Qs(u, v),
            q(v, e.c0, 0.32, 0.25),
            q(Z(w, v, 0.7), e.c1, 0.22, 0.3),
            d === m - 1 &&
              u &&
              (Zs(o, u), u.id !== null && (e.ids = e.ids.filter((P) => P !== u.id)), (u = null)));
        }),
          f === 0 || a.multi
            ? xe(e, h + m - 1, r > 1 ? 0.6 : 1)
            : e.V &&
              (E(e, h + m - 1, 1, () => {
                (b(I(s), 0.25, e.c0, l.ye, 14, 0.26, 0.35, 4), A(o, S.V, 0.5, 1.2));
              }),
              l0(e, h + m - 1, 0.14)));
      }
    },
  },
  arrow: {
    at: "hand",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = a.multi ? e.hits : a.n || 1;
      E(e, t, 6, (i) => {
        const c = hs(n);
        for (let f = -3; f <= 3; f++)
          q(
            g(c, g(D(e.pp, f * 0.22), D(e.d, -Math.abs(f) * 0.08 - (i < 5 ? i * 0.06 : 0)))),
            f === 0 ? l.O : e.c0,
            0.2,
            0.15,
          );
        i === 4 && A(o, S.click, 0.6, 0.7);
      });
      for (let i = 0; i < r; i++) {
        let c = null,
          f = null;
        const u = t + 6 + i * 4;
        (E(e, u, 6, (h) => {
          const m = hs(n),
            y = no(e, I(s)),
            d = Z(m, y, L(h, 0, 4));
          (h === 0 &&
            ((c = is(o, n, "Arrow", m, y)),
            A(o, S.open, 0.6, 1.5),
            a.it && (f = Oe(e, a.it, m, 0.35))),
            c && Qs(c, d),
            f !== null && De(f, d),
            sn(Z(m, d, 0.4), d, e.c0, 4, 0.22),
            h === 4 && (c && (Zs(o, c), (c = null)), tt(e, f), (f = null)));
        }),
          xe(e, u + 4, r > 1 ? 0.65 : 1.05));
      }
    },
  },
  vortex: {
    at: "body",
    run: (e, t) => {
      const n = e.b,
        o = e.f,
        s = e.o,
        a = 20,
        r = [];
      (E(e, t, a, (i) => {
        if (i === 0) {
          if ((Me(n, o, 350), (e.camMoved = !0), s.K && Ne(e, s.K), s.it || s.its))
            for (let f = 0; f < 5; f++) {
              const u = Oe(e, s.its ? s.its[f % s.its.length] : s.it, I(o), s.is || 0.45);
              u !== null && r.push(u);
            }
          A(n, S.open, 0.6, 0.6 * e.pitch);
        }
        const c = o.sp._ * 0.7 + 1.1 - L(i, 0, a) * 0.4;
        ps(r, g(o.M, [0, 0.3 + L(i, 0, a) * o.sp.I, 0]), c, i, 0.55, 0.6);
        for (let f = 0; f < 3; f++) {
          const u = i * 0.6 + f * 2.1,
            h = ((i * 0.2 + f * 0.33) % 1) * (o.sp.I + 1.5);
          q(g(o.M, [Math.cos(u) * c, h, Math.sin(u) * c]), f % 2 ? e.c0 : e.c1, 0.34, 0.35);
        }
        if (
          (i % 2 === 0 && ge(g(o.M, [0, 0.12, 0]), e.d, e.c0, null, 12, 3, 0.26, 0.4, "h"),
          i % 3 === 0 && lt(e.amb, I(o), o.sp._ * 0.8, 5),
          e.V && i % 2 === 0 && ko(o, (o.heading || 0) + 0.7),
          i % 5 === 0 && A(n, S.ui, 0.4, 0.8 + i * 0.03),
          i === a - 1)
        ) {
          for (const f of r) tt(e, f);
          (e.V && (s.it || s.its) && Fe(n, s.it || s.its[0], I(o), 4, 0.3, 0.4, 16, s.is || 0.45),
            Ge(e));
        }
      }),
        xe(e, t + 8, 0.8),
        xe(e, t + a - 1, 1));
    },
  },
  storm: {
    at: "body",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = 18;
      (E(e, t, r, (i) => {
        i === 0 &&
          (Xt(o, 400), (e.camMoved = !0), Ne(e, a.K || e.T.K), A(o, S.open, 0.7, 0.5 * e.pitch));
        const c = g(n.M, g(D(e.d, -2), [0, 1.4, 0]));
        (b(
          c,
          [1.5, 1.2, 1.5],
          e.c0,
          [e.c1[0], e.c1[1], e.c1[2], 0],
          16,
          0.32,
          1,
          9,
          void 0,
          [e.d[0] * 0.9 - 0.1, -0.1, e.d[2] * 0.9 - 0.1],
          [e.d[0] * 1.1 + 0.1, 0.15, e.d[2] * 1.1 + 0.1],
        ),
          b(I(s), [2, 1.2, 2], e.c1, l.ye, 10, 0.3, 0.6, 3),
          i % 2 === 0 &&
            (a.it || e.deb) &&
            ea(
              o,
              a.it || e.deb,
              g(c, D(e.pp, (Math.random() - 0.5) * 3)),
              g(D(e.d, 0.55), [0, 0.12, 0]),
              16,
              0.4,
              !0,
            ),
          e.V && i > 6 && Ie(s, i, 6, r - 6, 0.1),
          i % 4 === 0 && A(o, S.ui, 0.3, 0.6 + i * 0.04),
          i === 10 && e.fl && rn(e, s.M, 1, e.fl));
      }),
        xe(e, t + 8, 1),
        E(e, t + r, 1, () => Ge(e)));
    },
  },
  drain: {
    at: "body",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = 22;
      (E(e, t, a, (r) => {
        r === 0 &&
          (ge(g(s.M, [0, 0.12, 0]), e.d, e.c0, null, 16, 3, 0.26, 0.5, "h"), A(o, S.ui, 0.6, 0.7));
        const i = I(s),
          c = I(n);
        for (let f = 0; f < 3; f++) {
          const u = ((r + f * 4) % 12) / 12,
            h = Z(i, c, u);
          ((h[1] += Math.sin(u * Math.PI) * (0.8 + f * 0.3)),
            q(g(h, D(e.pp, Math.sin(u * 8 + f * 2) * 0.4)), f === 1 ? e.c1 : e.c0, 0.32, 0.35));
        }
        (r < 6 && sn(c, i, e.c1, 6, 0.18, L(r, 0, 5)),
          e.V && Ie(s, r, 2, 14, 0.08),
          r === a - 1 &&
            (b(c, 0.6, e.c0, l.ye, 30, 0.26, 0.8, 1.6, void 0, [-0.3, 1, -0.3], [0.3, 2, 0.3]),
            ge(g(n.M, [0, 0.12, 0]), e.d, e.c0, null, 18, 3, 0.26, 0.5, "h"),
            A(o, S.coin, 0.6, 1.2)));
      }),
        xe(e, t + 4, 0.7));
    },
  },
  shadow: {
    at: "body",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = 10;
      let i = null;
      (E(e, t, r + 1, (c) => {
        c === 0 &&
          (b(g(n.M, [0, 0.2, 0]), [0.6, 0.1, 0.6], l.Ne, l.ut, 20, 0.45, 0.6, 1),
          A(o, S.close, 0.6, 0.6));
        const f = Z(n.M, s.M, L(c, 0, r - 1));
        (i && dt(o, i[0], i[1], i[2]),
          (i = c < r ? cs(o, f[0], f[2], a.trail || "Black Concrete") : null),
          i && e.tiles.push(i),
          b(
            g(f, [0, 0.12, 0]),
            [0.4, 0.05, 0.4],
            l.Ne,
            [e.c0[0], e.c0[1], e.c0[2], 0],
            8,
            0.4,
            0.5,
            0.4,
            [0, 1, 0],
          ));
      }),
        E(e, t + r, 8, (c) => {
          const f = s.M;
          for (let u = 0; u < 3; u++) {
            const h = u * 2.1 + c * 0.2;
            pt(
              [f[0] + Math.cos(h) * 0.5, f[1] + L(c, 0, 4) * 0.9, f[2] + Math.sin(h) * 0.5],
              0.4 + L(c, 0, 4) * 1.4,
              c % 2 ? e.c0 : l.dark,
              0.3,
              0.25,
            );
          }
          c === 0 && A(o, S.V, 0.8, 0.6);
        }),
        xe(e, t + r + 2, 1),
        fa(e, t + r + 2, 1));
    },
  },
  boom: {
    at: "mouth",
    run: (e, t) => {
      ws.orb.run(e, t);
      const n = e.f,
        o = e.b,
        s = t + 16;
      e.V &&
        E(e, s, 14, (a) => {
          const r = I(n);
          if (
            (a === 0 &&
              (Ne(e, e.o.K ? e.o.K : e.T.K),
              b(r, 0.6, e.c0, e.c1, 60, 0.6, 0.9, 8),
              b(r, 1, l.Ne, l.Ot, 30, 0.9, 1.4, 2, [0, 2, 0]),
              me(o, 1, 400),
              A(o, S.V, 1, 0.5),
              e.fl && rn(e, n.M, 2, e.fl)),
            a % 2 === 0 &&
              ge(
                g(n.M, [0, 0.15 + a * 0.1, 0]),
                e.d,
                a % 4 ? e.c0 : e.c1,
                null,
                20,
                4 + a * 0.4,
                0.3,
                0.5,
                "h",
              ),
            e.o.shape === "dai" && a < 10)
          )
            for (const c of [
              [0, 1.2],
              [0, 0.4],
              [0, -0.4],
              [-1.2, 0.4],
              [1.2, 0.4],
              [-0.8, -1],
              [0.8, -1],
            ])
              q(
                an(g(r, D(e.d, -0.6)), e.pp, c[0] * 1.4 * 0.7, c[1] * 1.4 * 0.7),
                a % 2 ? l.O : e.c0,
                0.5,
                0.25,
              );
          a === 13 && Ge(e);
        });
    },
  },
  lob: {
    at: "hand",
    run: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.f,
        a = e.o,
        r = 12;
      let i = null;
      (E(e, t, r, (c) => {
        const f = g(hs(n), [0, 0.6, 0]),
          u = no(e, I(s)),
          h = L(c, 0, r - 1);
        c === 0 && ((i = Oe(e, a.it || e.deb || "Stone", f, a.is || 0.8)), A(o, S.open, 0.6, 0.7));
        const m = g(Z(f, u, h), [0, Math.sin(h * Math.PI) * (a.arc || 2.4), 0]);
        (De(i, m),
          c % 2 === 0 && q(m, e.c0, 0.3, 0.4),
          a.spin && c % 2 === 0 && Qn(m, e.d, 0.5, e.c1, 5),
          c === r - 1 && (tt(e, i), (i = null)));
      }),
        xe(e, t + r - 1, 1.15),
        e.V && a.burst && E(e, t + r - 1, 1, () => Fe(o, a.burst, I(s), 5, 0.3, 0.45, 18, 0.4)));
    },
  },
};
function h0(e, t, n, o) {
  ge(e, t, n, null, 12, 2.5 + (o || 0.5) * 3, 0.22, 0.25, "v");
}
const p0 = {
    buff: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.o,
        a = [],
        r = 40;
      E(e, t, r, (i) => {
        const c = n.sp.I,
          f = [n.M[0], n.M[1] + c + 0.6, n.M[2]];
        if (i === 0 && (Me(o, n), A(o, S.up, 0.6, 1), s.K && Ne(e, s.K), s.it))
          for (let u = 0; u < (s.on || 3); u++) {
            const h = Oe(e, s.it, n.M, s.is || 0.7);
            h !== null && a.push(h);
          }
        if (i < 28) {
          const u = L(i, 0, 28);
          (ps(a, g(n.M, [0, 0.3 + u * (c + 0.4), 0]), 1.3 - u * 0.5, i, 0.4, 0),
            ca(n.M, 1.3 - u * 0.5, n.M[1] + u * (c + 0.8), i, i % 2 ? e.c0 : e.c1, 3),
            i % 3 === 0 && ge(g(n.M, [0, 0.1, 0]), e.d, e.c0, null, 16, 2.2, 0.26, 0.5, "h"),
            i % 4 === 2 && Ze(n.M, 1.6, e.c1, 6),
            i % 3 === 1 && lt(e.amb, I(n), n.sp._ * 0.6, 4));
        }
        if (i === 28) {
          for (const u of a) tt(e, u);
          ((a.length = 0),
            b(f, 0.3, l.O, e.c0, 40, 0.32, 0.7, 4),
            b(I(n), 0.1, l.O, void 0, 6, 1.6, 0.2, 0.1),
            A(o, S.ok, 0.7, 1.3),
            me(o, 0.2, 140),
            bt(n, 1.15));
        }
        (i > 28 &&
          (pt(
            [n.M[0], n.M[1] + (c + 1.5) * 0.5 + (i - 28) * 0.1, n.M[2]],
            c + 1.5,
            i % 2 ? e.c0 : l.O,
            0.3,
            0.2,
          ),
          i % 2 === 0 &&
            b(
              [n.M[0], n.M[1] + 0.3, n.M[2]],
              [n.sp._ * 0.6, 0.1, n.sp._ * 0.6],
              e.c0,
              [e.c1[0], e.c1[1], e.c1[2], 0],
              10,
              0.24,
              0.6,
              0.6,
              [0, 6, 0],
            ),
          i === 32 && bt(n, 1)),
          i === r - 1 && Ge(e));
      });
    },
    heal: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.o,
        a = [],
        r = 36;
      E(e, t, r, (i) => {
        const c = n.sp.I,
          f = [n.M[0], n.M[1] + c + 0.6, n.M[2]];
        if (i === 0 && (Me(o, n), A(o, S.coin, 0.6, 1.1), s.K && Ne(e, s.K), s.it)) {
          const u = Oe(e, s.it, g(f, [0, 2.5, 0]), s.is || 0.8);
          u !== null && a.push(u);
        }
        if (i < 24) {
          if (
            (pt([n.M[0], n.M[1] + 3.5, n.M[2]], 7 * L(i, 0, 6), i % 2 ? e.c0 : l.O, 0.5, 0.2),
            a[0] &&
              De(
                a[0],
                g(f, [Math.cos(i * 0.4) * 0.5, 2.5 - L(i, 0, 22) * 2.3, Math.sin(i * 0.4) * 0.5]),
              ),
            i % 2 === 0 &&
              b(
                [n.M[0], n.M[1] + c + 1.8, n.M[2]],
                [1.1, 0.2, 1.1],
                i % 4 ? e.c0 : e.c1,
                l.ye,
                8,
                0.24,
                0.9,
                0.1,
                [0, -3, 0],
              ),
            i % 4 === 1)
          ) {
            const u = g(n.M, [Math.cos(i) * 0.8, 0.4 + (i % 8) * 0.2, Math.sin(i) * 0.8]);
            (pt(u, 0.5, l.be, 0.2, 0.4), b(u, [0.22, 0.04, 0.04], l.be, void 0, 4, 0.2, 0.4, 0.02));
          }
          i % 5 === 0 && ge(g(n.M, [0, 0.1, 0]), e.d, e.c0, null, 16, 2 + i * 0.08, 0.26, 0.5, "h");
        }
        if (i === 24) {
          for (const u of a) tt(e, u);
          (b(I(n), 0.4, l.O, e.c0, 40, 0.3, 0.7, 3.5), A(o, S.ok, 0.7, 1.3), bt(n, 1.1));
        }
        (i > 24 &&
          i % 2 === 0 &&
          b(
            I(n),
            [n.sp._ * 0.5, n.sp.I * 0.4, n.sp._ * 0.5],
            l.be,
            l.Pt,
            8,
            0.22,
            0.7,
            0.4,
            void 0,
            [-0.2, 1, -0.2],
            [0.2, 2, 0.2],
          ),
          i === 28 && bt(n, 1),
          i === r - 1 && Ge(e));
      });
    },
    shield: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.o,
        a = 34,
        r = s.blk === 0 ? null : s.blk || "Glass",
        i = r ? wo(n) : [];
      E(e, t, a, (c) => {
        if (c === 0 && (Me(o, n), A(o, S.up, 0.6, 0.9 * e.pitch), s.it)) {
          const f = Oe(e, s.it, g(I(n), D(e.d, 1.2)), s.is || 0.9);
          f !== null && (e.shId = f);
        }
        if (c < 8 && c % 2 === 0) for (const f of i) cn(e, f[0], f[1] + c / 2, f[2], r);
        if (c < 8)
          for (let f = 0; f < 2; f++) {
            const u = i[(c + f * 2) % 4];
            b([u[0] + 0.5, u[1] + 0.2, u[2] + 0.5], 0.4, e.c0, l.ye, 8, 0.26, 0.4, 2);
          }
        if (
          (e.shId && De(e.shId, g(I(n), g(D(e.d, 1.2), [0, Math.sin(c * 0.3) * 0.1, 0]))),
          c >= 8 &&
            c < 26 &&
            (c % 2 === 0 &&
              b(
                I(n),
                [n.sp._ * 0.8 + 0.6, n.sp.I * 0.6, n.sp._ * 0.8 + 0.6],
                e.c0,
                l.ye,
                10,
                0.22,
                0.4,
                0.1,
              ),
            c % 4 === 0 &&
              (ge(g(n.M, [0, 0.1, 0]), e.d, e.c1, null, 16, 2.4, 0.24, 0.45, "h"),
              A(o, S.ui, 0.3, 1.6))),
          c === 10 &&
            (b(I(n), 0.1, l.O, void 0, 6, 2, 0.2, 0.1), A(o, S.ok, 0.6, 1.4), me(o, 0.15, 100)),
          c === 26)
        ) {
          for (const f of i) for (let u = 0; u < 4; u++) dt(o, f[0], f[1] + u, f[2]);
          (Fe(o, s.deb || e.deb || r, g(I(n), [0, 0.6, 0]), 5, 0.22, 0.3, 18, 0.35),
            b(I(n), [1.4, 1, 1.4], e.c0, l.ye, 30, 0.25, 0.7, 1.5, [0, -4, 0]),
            A(o, S.ui, 0.7, 2.4),
            tt(e, e.shId),
            (e.shId = null));
        }
      });
    },
    screen: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.o,
        a = 38,
        r = g(n.M, D(e.d, 1.8)),
        i = [];
      for (let c = -1; c <= 1; c++)
        for (let f = 0; f < 3; f++) {
          const u = g(r, D(e.pp, c));
          i.push([Math.floor(u[0]), Math.floor(n.M[1]) + f, Math.floor(u[2])]);
        }
      E(e, t, a, (c) => {
        if ((c === 0 && (Me(o, n), A(o, S.up, 0.6, 1.3)), c < 9 && c % 3 === 0))
          for (const f of i)
            f[1] - Math.floor(n.M[1]) === c / 3 && cn(e, f[0], f[1], f[2], s.blk || "Glass");
        if (c < 30 && c % 2 === 0) {
          const f = Math.ceil(L(c, 0, 12) * 6);
          for (let u = 0; u < f; u += 2)
            b(
              g(r, [0, 0.3 + u * 0.5, 0]),
              [Math.abs(e.pp[0]) * 1.6 + 0.05, 0.2, Math.abs(e.pp[2]) * 1.6 + 0.05],
              (u + c) % 4 ? e.c0 : e.c1,
              void 0,
              8,
              0.28,
              0.25,
              0.05,
            );
        }
        if (
          (c === 12 &&
            (b(g(r, [0, 1.5, 0]), [1.6, 1.4, 0.1], l.O, e.c0, 40, 0.26, 0.5, 0.6),
            A(o, S.ok, 0.6, 1.5)),
          c > 12 && c < 30 && c % 3 === 0)
        ) {
          const f = ((c - 12) / 18) * 3;
          sn(g(r, g(D(e.pp, -1.5), [0, f, 0])), g(r, g(D(e.pp, 1.5), [0, f, 0])), l.O, 6, 0.26);
        }
        if (c === 30) {
          for (const f of i) dt(o, f[0], f[1], f[2]);
          (b(g(r, [0, 1.5, 0]), [1.6, 1.4, 0.3], e.c0, l.ye, 30, 0.22, 0.6, 1), A(o, S.ui, 0.5, 2));
        }
      });
    },
    wind: (e, t) => {
      const n = e.u,
        o = e.b,
        s = e.o,
        a = 40,
        r = [];
      E(e, t, a, (i) => {
        (i === 0 && (Xt(o, 400), (e.camMoved = !0), s.K && Ne(e, s.K)), i === a - 2 && Ge(e));
        const c = g(n.M, D(e.d, -3));
        if (
          (i < 34 &&
            b(
              g(c, [0, 1.2, 0]),
              [2.5, 1, 0.5],
              e.c0,
              l.ye,
              14,
              0.22,
              0.9,
              10,
              void 0,
              [e.d[0] * 0.9, 0, e.d[2] * 0.9],
              [e.d[0] * 1.1, 0.12, e.d[2] * 1.1],
            ),
          i % 6 === 0 && i < 30)
        ) {
          const f = Oe(
            e,
            s.it || "Maple Leaves",
            g(c, [Math.sin(i) * 1.5, 1 + (i % 4) * 0.3, 0]),
            0.5,
          );
          (f !== null && r.push([f, i]), A(o, S.open, 0.4, 0.7 + i * 0.01));
        }
        for (const f of r) {
          const u = L(i, f[1], f[1] + 16);
          De(
            f[0],
            g(
              n.M,
              g(D(e.d, -3 + u * 14), [
                Math.sin(i * 0.5 + f[1]) * 0.6,
                1 + Math.sin(i * 0.3 + f[1]) * 0.7,
                0,
              ]),
            ),
          );
        }
        if (i % 2 === 0)
          for (let f = 0; f < 2; f++) {
            const u = (i * 0.08 + f * 0.5) % 1;
            sn(
              g(n.M, g(D(e.d, -3 + u * 12), [0, 0.6 + f * 1.2, 0])),
              g(n.M, g(D(e.d, -1.8 + u * 12), [0, 0.6 + f * 1.2, 0])),
              l.O,
              3,
              0.2,
            );
          }
        i === a - 1 &&
          Zn(
            o,
            r.map((f) => f[0]),
          );
      });
    },
    trick: (e, t) => {
      const n = e.b;
      E(e, t, 40, (s) => {
        const a = Zt();
        if (
          (s === 0 && (Xt(n, 400), (e.camMoved = !0), Ne(e, [150, 80, 255, 0.24])), s % 2 === 0)
        ) {
          const r = 1 + L(s, 0, 24) * 6;
          for (let i = 0; i < 4; i++) {
            const c = (i * Math.PI) / 2 + Math.PI / 4 + s * 0.04;
            pt([a[0] + Math.cos(c) * r, a[1] + 1.5, a[2] + Math.sin(c) * r], 3.2, e.c0, 0.24, 0.25);
          }
          ge([a[0], a[1] - 0.7, a[2]], e.d, e.c0, null, 20, 1 + r, 0.28, 0.5, "h");
        }
        (s % 5 === 0 && A(n, S.ui, 0.4, 0.6 + s / 50),
          s === 26 &&
            (b(g(a, [0, 2, 0]), 3, l.O, e.c0, 50, 0.3, 0.8, 1.2),
            me(n, 0.4, 250),
            A(n, S.ok, 0.6, 0.7)));
      });
    },
    cleanse: (e, t) => {
      const n = e.u,
        o = e.b;
      E(e, t, 34, (a) => {
        const r = I(n);
        (a === 0 && (Me(o, n), A(o, S.ui, 0.5, 1.6)),
          a < 28 &&
            a % 3 === 0 &&
            (Qn(r, e.d, 0.5 + a / 12, e.c0, 10),
            Qn(r, e.pp, 0.5 + a / 12, e.c1, 10),
            A(o, S.ui, 0.35, 1.4 + a / 30)),
          a % 2 === 0 &&
            b(
              [n.M[0], n.M[1] + n.sp.I + 1, n.M[2]],
              [0.8, 0.1, 0.8],
              l.O,
              e.c0,
              6,
              0.24,
              0.8,
              0.1,
              [0, -3, 0],
            ),
          a === 28 && (b(r, 0.3, l.O, e.c0, 40, 0.3, 0.7, 4), A(o, S.ok, 0.7, 1.4)));
      });
    },
    clone: (e, t) => {
      const n = e.u,
        o = e.b;
      E(e, t, 32, (a) => {
        a === 0 && (Me(o, n), A(o, S.ui, 0.5, 1.2));
        const r = wt(L(a, 0, 14));
        for (const i of [-1, 1, -2, 2]) {
          if ((Math.abs(i) === 2 && a < 10) || (a + i) % 3 === 0) continue;
          const c = g(n.M, D(e.pp, i * 1.2 * r));
          b(
            g(c, [0, n.sp.I * 0.5, 0]),
            [n.sp._ * 0.4, n.sp.I * 0.45, n.sp._ * 0.4],
            e.c0,
            l.ye,
            10,
            0.3,
            0.25,
            0.05,
          );
        }
        (a === 14 && (A(o, S.ok, 0.5, 1.6), b(I(n), [2.5, 0.6, 2.5], l.O, e.c0, 30, 0.24, 0.5, 1)),
          a % 4 === 0 && ce(n, g(n.M, D(e.pp, a % 8 ? 0.25 : -0.25))));
      });
    },
    shed: (e, t) => {
      const n = e.u,
        o = e.b;
      E(e, t, 34, (a) => {
        if (
          (a === 0 && (Me(o, n), A(o, S.click, 0.6, 0.6)),
          a < 16 &&
            (Ie(n, a, 0, 16, 0.1),
            a % 3 === 0 &&
              Fe(o, e.o.it || e.deb || "Pebble", g(I(n), [0, 0.3, 0]), 2, 0.2, 0.25, 14, 0.3),
            a % 2 === 0 &&
              b(
                I(n),
                [n.sp._ * 0.5, n.sp.I * 0.4, n.sp._ * 0.5],
                e.c1,
                l.Ot,
                8,
                0.26,
                0.5,
                1.4,
                [0, -6, 0],
              )),
          a === 16 && (b(I(n), 0.1, l.O, void 0, 6, 1.6, 0.2, 0.1), A(o, S.ok, 0.6, 1.8)),
          a > 16)
        ) {
          for (let r = 0; r < 2; r++) {
            const i = a * 1.3 + r * Math.PI;
            q(
              g(I(n), [Math.cos(i) * 0.8, Math.sin(a * 0.7 + r) * 0.5, Math.sin(i) * 0.8]),
              l.O,
              0.3,
              0.2,
            );
          }
          a % 2 === 0 &&
            sn(
              g(n.M, g(D(e.d, -0.5), [0, 0.5, 0])),
              g(n.M, g(D(e.d, -2.5), [0, 0.5, 0])),
              e.c0,
              4,
              0.2,
            );
        }
      });
    },
    boom: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o;
      E(e, t, 40, (r) => {
        const i = I(n);
        (r === 0 && (Xt(s, 300), (e.camMoved = !0)),
          r < 16 &&
            (b(i, 0.2 + r * 0.05, r % 4 ? l.O : e.c0, void 0, 10, 0.3 + r * 0.04, 0.25, 0.3),
            r % 2 === 0 && (A(s, S.ui, 0.5, 0.6 + r * 0.08), Mn(i, e.c0, 2.2, 3)),
            bt(n, 1 + r * 0.02)),
          r === 16 &&
            (Ne(e, a.c === l.dark ? [60, 20, 90, 0.5] : [255, 160, 60, 0.5]),
            me(s, 1.3, 600),
            A(s, S.V, 1, 0.45),
            bt(n, 1),
            b(i, 0.6, e.c0, e.c1, 90, 0.65, 1, 10),
            b(i, 1.2, l.Ne, l.Ot, 40, 1, 1.6, 2, [0, 2.5, 0]),
            b(i, 0.1, l.O, void 0, 8, 3, 0.25, 0.1),
            Fe(s, a.c === l.dark ? "Black Concrete" : "Magma", i, 6, 0.35, 0.5, 20, 0.35),
            rn(e, n.M, 2, a.c === l.dark ? "Black Concrete" : "Magma")),
          r > 16 &&
            r < 34 &&
            r % 2 === 0 &&
            ge(
              g(n.M, [0, 0.12, 0]),
              e.d,
              r % 4 ? e.c0 : e.c1,
              null,
              24,
              3 + (r - 16) * 0.5,
              0.3,
              0.5,
              "h",
            ),
          r > 16 && r < 30 && r % 3 === 0 && lt("smoke", g(i, [0, 1, 0]), 1.2, 8),
          e.V &&
            o &&
            r >= 18 &&
            r < 28 &&
            ce(o, g(o.M, D(e.d, wt(L(r, 18, 22)) * 1.3 * (1 - L(r, 24, 28))))),
          r === 34 && Ge(e));
      });
    },
  },
  d0 = {
    debuff: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o,
        r = 38,
        i = [];
      E(e, t, r, (c) => {
        const f = g(en(n), [0, 0.2, 0]),
          u = I(o);
        if (c === 0 && (It(s, n), a.K && Ne(e, a.K), a.it)) {
          const h = Oe(e, a.it, f, a.is || 0.6);
          h !== null && i.push(h);
        }
        if (c < 22 && c % 3 === 0) {
          const h = L(c, 0, 21);
          (Qn(Z(f, u, h), e.d, 0.35 + h * 0.9, c % 2 ? e.c0 : e.c1, 10),
            A(s, a.snd || S.click, 0.4, (0.8 + h) * e.pitch));
        }
        (i[0] && De(i[0], g(Z(f, u, L(c, 0, 18) * 0.8), [0, Math.sin(c * 0.6) * 0.2, 0])),
          a.mark &&
            c > 14 &&
            c < 34 &&
            to(a.mark, g(o.M, [0, o.sp.I + 0.9 + Math.sin(c * 0.4) * 0.1, 0]), e.pp, e.c0, 1.6),
          e.V &&
            c >= 18 &&
            c < 36 &&
            (Ie(o, c, 18, 18, 0.08),
            c % 2 === 0 &&
              b(
                [o.M[0], o.M[1] + o.sp.I + 0.4, o.M[2]],
                [o.sp._ * 0.6, 0.1, o.sp._ * 0.6],
                e.c1,
                l.Lt,
                8,
                0.26,
                0.6,
                0.2,
                [0, -6, 0],
              )),
          c === 22 &&
            (tt(e, i[0]),
            (i.length = 0),
            ge(u, e.d, e.c0, e.c1, 20, 4, 0.26, 0.4, "v"),
            A(s, S.ui, 0.5, 0.6)),
          c === r - 1 && Ge(e));
      });
    },
    mark: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o,
        r = 36,
        i = a.self ? n : o;
      E(e, t, r, (c) => {
        if (
          (c === 0 &&
            (a.self ? Me(s, n) : It(s, n), a.K && Ne(e, a.K), A(s, S.ui, 0.5, 1.2 * e.pitch)),
          !a.self && c < 12)
        ) {
          const f = L(c, 0, 11),
            u = g(Z(en(n), g(i.M, [0, i.sp.I + 0.9, 0]), f), [0, Math.sin(f * Math.PI) * 1, 0]);
          to(a.mark || "star", u, e.pp, e.c0, 1);
        }
        if (c >= 10) {
          const f = g(i.M, [0, i.sp.I + 1 + Math.sin(c * 0.4) * 0.12, 0]);
          (to(a.mark || "star", f, e.pp, c % 4 < 2 ? e.c0 : e.c1, 1.8 + Math.sin(c * 0.5) * 0.2),
            c % 4 === 0 && ge(g(i.M, [0, 0.12, 0]), e.d, e.c1, null, 14, 2.5, 0.24, 0.4, "h"));
        }
        (c === 12 &&
          (A(s, S.ok, 0.5, 1.4 * e.pitch),
          b(g(i.M, [0, i.sp.I + 1, 0]), 0.2, l.O, e.c0, 20, 0.26, 0.4, 3)),
          e.V && !a.self && c > 12 && c < 30 && Ie(i, c, 12, 18, 0.06),
          a.bounce && c < 20 && ce(n, g(n.M, [0, Math.abs(Math.sin(c * 0.5)) * 0.5, 0])),
          c === r - 1 && Ge(e));
      });
    },
    ail: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o,
        r = 40;
      E(e, t, r, (i) => {
        const c = g(en(n), [0, 0.1, 0]),
          f = I(o);
        if (i === 0 && (It(s, n), a.K && Ne(e, a.K), a.it))
          for (let u = 0; u < 3; u++) {
            const h = Oe(e, a.it, g(o.M, [0, -2, 0]), a.is || 0.5);
            h !== null && (e.hop = (e.hop || []).concat([h]));
          }
        if (
          (e.hop &&
            i >= 12 &&
            e.hop.forEach((u, h) => {
              const m = ((i - 12 + h * 5) % 15) / 15;
              De(
                u,
                g(
                  o.M,
                  g(D(e.pp, -1.6 + m * 3.2), [0, o.sp.I + 0.4 + Math.sin(m * Math.PI) * 1.2, 0]),
                ),
              );
            }),
          i < 16)
        ) {
          const u = L(i, 0, 15);
          if (a.cloud)
            b(Z(c, f, u), 0.4 + u * 0.6, e.c0, [e.c1[0], e.c1[1], e.c1[2], 0], 14, 0.3, 0.6, 0.4);
          else {
            const h = g(Z(c, f, u), [
              0,
              a.st === "slp" ? Math.sin(i * 0.9) * 0.6 : Math.sin(u * Math.PI) * 0.8,
              0,
            ]);
            (q(h, e.c0, 0.34, 0.4),
              q(g(h, D(e.pp, 0.35 * Math.sin(i))), e.c1, 0.26, 0.4),
              a.st === "slp" && to("note", g(h, [0, 0.4, 0]), e.pp, e.c1, 0.8));
          }
          i % 3 === 0 && A(s, S.ui, 0.4, a.st === "slp" ? 1.2 + (i % 6) * 0.1 : 0.9);
        }
        if (
          (i === 16 &&
            e.V &&
            (cr(f, e.c0, e.c1, 24),
            me(s, 0.2, 100),
            ge(g(o.M, [0, 0.12, 0]), e.d, e.c0, null, 18, 3, 0.26, 0.5, "h")),
          e.V && i > 16 && i < 38)
        ) {
          if ((Ie(o, i, 16, 22, 0.06), a.st === "par" && i % 2 === 0)) {
            const u = i * 2.3;
            sn(
              g(f, [Math.cos(u) * 0.7, 0.4, Math.sin(u) * 0.7]),
              g(f, [Math.cos(u + 0.6) * 0.5, -0.3, Math.sin(u + 0.6) * 0.5]),
              l.de,
              3,
              0.2,
            );
          }
          (a.st === "slp" &&
            i % 4 === 0 &&
            to("zzz", g(o.M, [0.3, o.sp.I + 0.6 + (i - 16) * 0.05, 0]), e.pp, l.O, 1.2),
            a.st === "psn" &&
              i % 3 === 0 &&
              b(
                f,
                [o.sp._ * 0.6, o.sp.I * 0.4, o.sp._ * 0.6],
                l.le,
                e.c1,
                8,
                0.32,
                0.8,
                0.4,
                void 0,
                [-0.1, 0.5, -0.1],
                [0.1, 1, 0.1],
              ),
            a.st === "brn" && i % 2 === 0 && us(o, null, 10, 0.32),
            !a.st && i % 3 === 0 && lt(e.amb, f, o.sp._ * 0.6, 6));
        }
        i === r - 1 && Ge(e);
      });
    },
    spikes: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o,
        r = a.n || 4,
        i = [];
      E(e, t, 8, (c) => {
        (c === 0 && (It(s, n), Ot(n.M, l.Oe), A(s, S.V, 0.6, 0.6)),
          c % 2 === 0 && Mn(en(n), e.c0, 1.2, 3));
      });
      for (let c = 0; c < r; c++) {
        const f = t + 6 + c * 3,
          u = g(o.M, g(D(e.pp, (c - (r - 1) / 2) * 1.1), D(e.d, -1.5 - (c % 2) * 0.6)));
        E(e, f, 15, (h) => {
          const m = L(h, 0, 12);
          (h === 0 &&
            ((i[c] = Oe(e, a.it || "Iron Bar", en(n), a.is || 0.6)),
            A(s, S.click, 0.5, 1.2 + c * 0.1)),
            De(i[c], g(Z(en(n), g(u, [0, 0.3, 0]), m), [0, Math.sin(m * Math.PI) * 2.6, 0])),
            h % 2 === 0 &&
              q(g(Z(en(n), u, m), [0, Math.sin(m * Math.PI) * 2.6, 0]), e.c0, 0.26, 0.4),
            h === 12 &&
              (Ot(u, l.Ke),
              b(g(u, [0, 0.2, 0]), 0.2, e.c0, void 0, 14, 0.22, 0.4, 2.2),
              A(s, S.V, 0.4, 1.6),
              a.fl !== 0 && e.fl && Pn(e, u[0], u[2], e.fl)));
        });
      }
      E(e, t + 6 + r * 3 + 14, 6, (c) => {
        c % 2 === 0 && b(g(o.M, D(e.d, -1.8)), [1.8, 0.2, 1.8], e.c0, l.ye, 10, 0.22, 0.5, 0.3);
      });
    },
    seed: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o,
        r = o ? wo(o) : [];
      (ws.lob.run(e, t),
        E(e, t + 12, 22, (i) => {
          if (e.V) {
            if ((i === 0 && (rn(e, o.M, 1, "Green Concrete"), A(s, S.ui, 0.6, 1.5)), i === 3))
              for (const c of r) cn(e, c[0], c[1], c[2], "Maple Leaves");
            if (i === 6) for (const c of r) cn(e, c[0], c[1] + 1, c[2], "Maple Leaves");
            if (
              (i > 3 &&
                i < 18 &&
                (ca(
                  o.M,
                  o.sp._ * 0.8 + 0.3,
                  o.M[1] + L(i, 3, 17) * o.sp.I,
                  i,
                  i % 2 ? l.be : l.Qe,
                  3,
                ),
                Ie(o, i, 4, 14, 0.06)),
              i === 18)
            ) {
              for (const c of r) (dt(s, c[0], c[1] + 1, c[2]), dt(s, c[0], c[1], c[2]));
              Fe(s, "Maple Leaves", I(o), 4, 0.2, 0.3, 16, 0.35);
            }
          }
        }));
    },
    phaze: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b;
      E(e, t, 34, (r) => {
        const i = g(en(n), [0, 0.2, 0]),
          c = I(o);
        if ((r === 0 && (Xt(s, 300), (e.camMoved = !0)), r < 24 && r % 2 === 0)) {
          const f = L(r, 0, 23);
          (Qn(Z(i, c, f), e.d, 0.35 + f * 1.8, r % 4 ? e.c0 : e.c1, 10),
            r % 4 === 0 && A(s, S.V, 0.4, 0.8 + f));
        }
        if ((r % 3 === 0 && la(i, c, e.c1, l.ye, 10, 0.3, 0.25), e.V && r >= 14 && r < 28)) {
          const f = wt(L(r, 14, 24));
          (ce(o, g(o.M, g(D(e.d, f * 3.8), [0, Math.sin(f * Math.PI) * 1.4, 0]))),
            ko(o, (o.heading || 0) + 0.6),
            r % 2 === 0 && Ot(o.M, l.Ke),
            r === 14 && me(s, 0.6, 220));
        }
      });
    },
    bind: (e, t) => {
      const n = e.u,
        o = e.f,
        s = e.b,
        a = e.o,
        r = 38,
        i = o ? wo(o) : [];
      E(e, t, r, (c) => {
        if (
          (c === 0 && It(s, n),
          c < 10 && sn(en(n), I(o), e.c0, 8, 0.28, L(c, 0, 9)),
          e.V && c >= 10 && c < 36)
        ) {
          const f = 1 - L(c, 10, 32) * 0.45;
          for (let u = 0; u < 3; u++)
            ca(
              o.M,
              o.sp._ * 0.9 * f + 0.3,
              o.M[1] + 0.3 + u * o.sp.I * 0.35,
              c + u * 3,
              u % 2 ? e.c1 : e.c0,
              3,
            );
          if (
            (Ie(o, c, 10, 26, 0.07),
            c % 6 === 0 && (A(s, S.V, 0.4, 1.2), me(s, 0.15, 80)),
            c === 12 && a.blk)
          )
            for (const u of i) cn(e, u[0], u[1], u[2], a.blk);
          c % 3 === 0 && lt(e.amb, I(o), o.sp._ * 0.6, 6);
        }
        if (c === 34 && a.blk) for (const f of i) dt(s, f[0], f[1], f[2]);
      });
    },
    drain: (e, t) => {
      ws.drain.run(e, t);
    },
  },
  ua = {
    moon: (e) => {
      let t = null;
      E(e, 0, e.end, (n) => {
        const o = g(Zt(), [0, 6 + L(n, 0, 10) * 2, 0]);
        (n === 0 && (Ne(e, kt.moon), (t = Oe(e, "Moonstone Orb", o, 2.5))),
          De(t, o),
          n % 3 === 0 && b(o, 0.8, [210, 200, 255, 1], l.tt, 8, 0.4, 0.8, 0.3),
          n === e.end - 1 && Ge(e));
      });
    },
    sun: (e) => {
      E(e, 0, e.end, (t) => {
        (t === 0 && Ne(e, kt.sun),
          t % 3 === 0 &&
            b(g(Zt(), [0, 6, 0]), [3, 0.3, 3], l.we, l.et, 10, 0.3, 1.2, 0.2, [0, -4, 0]),
          t === e.end - 1 && Ge(e));
      });
    },
    night: (e) => {
      E(e, 0, e.end, (t) => {
        (t === 0 && Ne(e, kt.night), t === e.end - 1 && Ge(e));
      });
    },
    pack: (e) => {
      const t = e.f;
      t &&
        E(e, 4, 18, (n) => {
          for (const o of [-1, 1]) {
            const s = wt(L(n, 0, 8)),
              a = g(t.M, g(D(e.pp, o * (3 - s * 1.7)), D(e.d, -0.6)));
            (b(g(a, [0, 0.6, 0]), [0.4, 0.5, 0.4], e.o.pc || l.dark, l.ut, 12, 0.4, 0.25, 0.05),
              q(g(a, g(D(e.pp, -o * 0.3), [0, 1, 0])), l.te, 0.18, 0.2));
          }
          n === 9 && A(e.b, S.V, 0.6, 0.7);
        });
    },
    hearts: (e) => {
      E(e, 0, e.end, (t) => {
        t % 5 === 0 &&
          e.f &&
          to(
            t % 10 ? "heart" : "star",
            g(e.f.M, [Math.sin(t) * 1.2, e.f.sp.I + 0.6 + (t % 7) * 0.12, Math.cos(t) * 1.2]),
            e.pp,
            t % 10 ? l.$e : l.de,
            1.1,
          );
      });
    },
    zzz: (e) => {
      E(e, 6, Math.max(8, e.end - 6), (t) => {
        t % 3 === 0 &&
          to(
            "zzz",
            g(e.u.M, [0.4, e.u.sp.I + 0.6 + (t % 12) * 0.08, 0]),
            e.pp,
            l.O,
            1 + (t % 12) * 0.05,
          );
      });
    },
    freeze: (e) => {
      if (!e.V || !e.f) return;
      const t = e.f,
        n = wo(t),
        o = e.end - 4;
      E(e, o, 14, (s) => {
        if (s === 0) {
          for (const a of n) cn(e, a[0], a[1], a[2], "Ice");
          A(e.b, S.ui, 0.7, 2.2);
        }
        if (s === 2) for (const a of n) cn(e, a[0], a[1] + 1, a[2], "Ice");
        if (
          (s % 2 === 0 &&
            b(I(t), [t.sp._ * 0.7, t.sp.I * 0.5, t.sp._ * 0.7], l.O, l.lt, 10, 0.24, 0.4, 0.2),
          s === 12)
        ) {
          for (const a of n) (dt(e.b, a[0], a[1] + 1, a[2]), dt(e.b, a[0], a[1], a[2]));
          (Fe(e.b, "Ice", g(I(t), [0, 0.6, 0]), 5, 0.25, 0.35, 18, 0.35), A(e.b, S.ui, 0.8, 2.8));
        }
      });
    },
    pillar: (e) => {
      if (!e.V || !e.f) return;
      const t = e.f;
      E(e, e.end - 6, 12, (n) => {
        (pt(
          g(t.M, [0, 0.5 + L(n, 0, 4) * 1.5, 0]),
          1 + L(n, 0, 4) * 3,
          n % 2 ? e.c0 : e.c1,
          0.5,
          0.3,
        ),
          n % 2 === 0 && lt(e.amb, I(t), 0.8, 8),
          n === 0 && (A(e.b, "fireBurn", 0.8, 0.7), me(e.b, 0.4, 200)));
      });
    },
    swords: (e) => {
      const t = [],
        n = e.u;
      E(e, 0, Math.min(e.end, 34), (o) => {
        if (o === 0)
          for (let s = 0; s < 4; s++) {
            const a = Oe(e, s % 2 ? "Gold Sword" : "Iron Sword", n.M, 1.2);
            a !== null && t.push(a);
          }
        if (
          (ps(
            t,
            g(n.M, [0, 0.3 + L(o, 0, 28) * (n.sp.I + 1.2), 0]),
            1.4 - L(o, 20, 30) * 1.2,
            o,
            0.32,
            0.15,
          ),
          o === 30)
        ) {
          for (const s of t) tt(e, s);
          (b(g(n.M, [0, n.sp.I + 1.4, 0]), 0.2, l.O, l.te, 30, 0.3, 0.5, 4),
            A(e.b, S.click, 0.8, 1.6));
        }
      });
    },
  },
  m0 = {
    takedown: { go: "dash", h: "slam", rec: 1, trail: "Dirt" },
    fakeout: { go: "leap", h: "punch", c2: l.de },
    swordsdance: { k: "buff", c: l.te, c2: l.Ae, ex: "swords" },
    muddive: { go: "dig", h: "slam", c: l.Oe, c2: l.O, deb: "Dirt" },
    encore: { k: "mark", mark: "note", c: l.de, c2: l.we, bounce: 1 },
    hornup: { go: "dash", h: "horn", deb: "Pebble" },
    howl: { k: "buff", c: l.te, c2: l.O, ex: "moon" },
    hyperbeam: {
      s: "beam",
      c: l.de,
      c2: l.fire,
      big: 1,
      K: [255, 150, 40, 0.3],
      fl: "Stone",
      deb: "Stone",
    },
    hypervoice: { s: "wave", n: 5, wide: 1, c: l.O, c2: l.de },
    quickattack: { go: "zig", h: "slam" },
    bodyslam: { go: "leap", h: "body" },
    rest: { k: "heal", c: l.je, c2: l.O, K: kt.night, ex: "zzz" },
    backkick: { go: "dash", h: "kick", deb: "Dirt" },
    neigh: { k: "debuff", c: l.we, c2: l.de, snd: S.V },
    stampede: {
      go: "dash",
      h: "slam",
      big: 1,
      c: l.Oe,
      c2: l.O,
      trail: "Dirt",
      deb: "Dirt",
      ex: "pack",
      pc: l.Oe,
    },
    drumming: { k: "buff", c: l.fire, c2: l.de, ex: "night" },
    woolguard: { k: "shield", blk: "White Concrete", c: l.O, c2: l.Ae },
    milkdrink: { k: "heal", c: l.O, c2: l.$e, it: "White Concrete", is: 0.6 },
    growl: { k: "debuff", c: l.$e, c2: l.O, mark: "heart" },
    extremespeed: { go: "zig", h: "claw", c: l.O, c2: l.de },
    facade: {
      go: "dash",
      h: "sla\
m",
      c: l.te,
      c2: l.fire,
    },
    doubleedge: { go: "dash", h: "slam", c: l.O, c2: l.fire, big: 1, rec: 1, trail: "Dirt" },
    rapidspin: { go: "spin", h: "slam", c: l.ft, c2: l.O, deb: "Pebble" },
    mudsplash: {
      s: "volley",
      it: "Dirt",
      n: 5,
      arc: 1.2,
      c: l.Oe,
      c2: l.O,
      deb: "Dirt",
      fl: "Dirt",
      orb: "Dirt",
      K: [110, 70, 30, 0.2],
    },
    countsheep: {
      k: "ail",
      st: "slp",
      c: l.O,
      c2: l.je,
      it: "White Concrete",
      is: 0.45,
      K: [60, 60, 140, 0.3],
    },
    gallop: { go: "dash", h: "kick", trail: "Dirt", deb: "Dirt" },
    bearhug: { go: "dash", h: "grab", c: l.Oe, c2: l.Ze, orb: "Apple", K: [120, 60, 20, 0.2] },
    mangothrow: { s: "lob", it: "Mango", is: 0.9, spin: 1, burst: "Mango", c: l.de, c2: l.fire },
    bashaway: { go: "dash", h: "punch", big: 1, deb: "Dirt" },
    furyswipes: { go: "dash", h: "claw" },
    playrough: { go: "leap", h: "slam", rush: 3, c: l.$e, c2: l.de, ex: "hearts" },
    doubleteam: { k: "clone", c: l.O, c2: l.Ae },
    antlertoss: { go: "dash", h: "horn" },
    megapunch: { go: "dash", h: "punch", c: l.O, c2: l.de, big: 1 },
    tailwhip: { k: "debuff", c: l.$e, c2: l.O },
    tackle: { go: "dash", h: "slam" },
    hornattack: { go: "dash", h: "horn", c2: l.de },
    nobleroar: { k: "debuff", c: l.we, c2: l.te, snd: S.V },
    lunge: { go: "leap", h: "slam", c2: l.te },
    goldbreak: {
      go: "fly",
      h: "body",
      orb: "Gold Bar",
      c: l.we,
      c2: l.de,
      deb: "Gold Coin",
      fl: "Block of Gold",
      K: kt.we,
    },
    uturn: { go: "zig", h: "slam", c: l.Qe, c2: l.be },
    voltswitch: { s: "orb", c: l.de, c2: l.Ae },
    flipturn: { go: "spin", h: "slam", trail: "Ice" },
    partingshot: { k: "debuff", c: l.dark, c2: l.le },
    teleport: { k: "clone", c: l.le, c2: l.O },
    batonpass: { k: "buff", c: l.we, c2: l.O },
    chillyreception: { k: "wind", c: l.ice, c2: l.O },
    circlethrow: { go: "dash", h: "grab", c2: l.O },
    shadowretreat: { s: "shadow" },
    shoveoff: { go: "dash", h: "body", it: "Stone", deb: "Stone" },
    packcall: { k: "buff", c: l.O, c2: l.we, ex: "pack" },
    emberreturn: { s: "volley", n: 4, arc: 0.6 },
    rearguard: { k: "shield", c: l.Ae, c2: l.we },
    struggle: { go: "dash", h: "slam", c: l.ft, c2: l.O },
    acidarmor: { k: "buff", c: l.be, c2: l.Qe, it: "Lime Concrete", is: 0.45 },
    hornleech: { go: "dash", h: "horn", drain: 1 },
    leechseed: { k: "seed", it: "Wheat Seeds", is: 0.6 },
    leafblade: { go: "dash", h: "slash", it: "Maple Leaves" },
    gigadrain: { s: "drain", c: l.be, c2: l.Qe },
    energyball: { s: "orb", c: l.be, c2: l.Qe },
    leafstorm: { s: "vortex", it: "Maple Leaves", big: 1, K: [120, 220, 90, 0.22] },
    woodhammer: {
      go: "\
leap",
      h: "body",
      carry: "Maple Log",
      rec: 1,
    },
    synthesis: { k: "heal", c: l.be, c2: l.we, ex: "sun" },
    watermelonbomb: {
      s: "lob",
      it: "Watermelon Slice",
      is: 1.2,
      burst: "Watermelon Slice",
      c: l.te,
      c2: l.be,
      big: 1,
      fl: "Red Concrete",
    },
    seedbomb: { s: "lob", it: "Wheat Seeds", burst: "Wheat Seeds", c: l.be, c2: l.Oe },
    bulletseed: { s: "volley", it: "Wheat Seeds", is: 0.35 },
    stunspore: { k: "ail", st: "par", cloud: 1, c: l.de, c2: l.we },
    razorleaf: {
      s: "volley",
      it: "\
Maple Leaves",
      is: 0.4,
      n: 6,
      orb: "Maple Leaves",
      on: 6,
    },
    magicalleaf: { s: "volley", it: "Maple Leaves", is: 0.4, n: 4, arc: 1.2, c: l.be, c2: l.$e },
    powerwhip: { go: "stay", h: "whip", big: 1 },
    sleeppowder: { k: "ail", st: "slp", cloud: 1, c: l.le, c2: l.$e },
    cottonspore: { k: "ail", cloud: 1, c: l.O, c2: l.Ae, it: "White Concrete", is: 0.3 },
    petalblizzard: { s: "vortex", it: "Maple Leaves", c: l.$e, c2: l.O },
    drumbeating: { s: "rise", pil: "Maple Log", line: 0, c: l.qt, c2: l.Oe },
    grassyglide: { go: "dash", h: "slam", trail: "Green Concrete" },
    grasswhistle: { k: "ail", st: "slp", c: l.be, c2: l.Qe },
    megadrain: { s: "drain" },
    tropkick: { go: "dash", h: "kick", orb: "Mango", c: l.de, c2: l.be, deb: "Apple" },
    appleacid: { s: "orb", it: "Apple", c: l.be, c2: l.Qe },
    flowertrick: { s: "lob", it: "Maple Leaves", burst: "Maple Leaves", c: l.$e, c2: l.te },
    ancientforest: {
      s: "rise",
      pil: "Maple Log",
      line: 0,
      big: 1,
      orb: "Maple Leaves",
      K: [40, 120, 60, 0.25],
    },
    solarbeam: { s: "beam", c: l.de, c2: l.be, big: 1, ex: "sun" },
    quiverdance: { k: "buff", c: l.be, c2: l.$e, it: "Maple Leaves" },
    cottonguard: { k: "shield", blk: "White Concrete", c: l.O, c2: l.Ae },
    growth: { k: "buff", c: l.Qe, c2: l.be, it: "Wheat Seeds", ex: "sun" },
    spore: { k: "ail", st: "slp", cloud: 1, c: l.Oe, c2: l.be },
    strengthsap: { k: "drain", c: l.be, c2: l.te },
    flareblitz: { go: "dash", h: "slam", big: 1, rec: 1, trail: "Magma", ex: "pillar" },
    lavaplume: {
      s: "rain",
      it: "Magma",
      n: 6,
      cloud: l.Ne,
      K: [255, 110, 30, 0.22],
    },
    firefang: { go: "dash", h: "fang", jaw: "Magma" },
    willowisp: { k: "ail", st: "brn", c: l.We, c2: l.le },
    flamethrower: { s: "breath", it: "Fireball", K: [255, 90, 20, 0.25] },
    flamecharge: { go: "roll", h: "slam", trail: "Magma" },
    heatwave: { s: "storm", K: [255, 110, 30, 0.28] },
    overheat: { s: "beam", big: 1, c: l.O, c2: l.fire, K: [255, 150, 60, 0.35] },
    firepunch: { go: "dash", h: "punch" },
    magmacannon: { s: "orb", it: "Magma", is: 1, big: 1, slow: 1 },
    fireblast: { s: "boom", shape: "dai", big: 1 },
    blazekick: { go: "leap", h: "kick", trail: "Magma" },
    firelash: { go: "stay", h: "whip" },
    bonfire: { k: "buff", it: "Maple Log", c: l.fire, c2: l.Ze },
    flamewheel: { go: "roll", h: "slam", trail: "Magma" },
    inferno: { s: "rise", pil: null, line: 0, big: 1, ex: "pillar" },
    mysticalfire: { s: "volley", n: 6, c: l.$e, c2: l.fire },
    lavadive: { go: "dig", h: "slam", trail: "Magma" },
    fireball: { s: "orb", it: "Fireball", big: 1 },
    ember: { s: "volley", n: 5, arc: 0.6 },
    heatstamp: { go: "leap", h: "body" },
    flamearrow: { s: "arrow", n: 3, it: "Fireball" },
    eruption: { s: "rain", it: "Magma", n: 7, big: 1, cloud: l.Ne, K: [255, 90, 20, 0.3] },
    flameburst: { s: "boom" },
    blazinghorn: { go: "dash", h: "horn", carry: "Torch", cs: 0.6 },
    searingclaw: { go: "dash", h: "claw", scar: "Magma" },
    torchswing: { go: "dash", h: "slash", it: "Torch" },
    flamedance: {
      k: "buff",
      c: l.fire,
      c2: l.Ze,
      it: "T\
orch",
    },
    morningsun: { k: "heal", c: l.Ze, c2: l.we, ex: "sun" },
    icefang: { go: "dash", h: "fang", jaw: "Ice", ex: "freeze" },
    iciclecrash: { s: "rain", it: "Ice", n: 3, big: 1 },
    blizzard: { s: "storm", it: "Snowball", K: [200, 225, 255, 0.35], ex: "freeze" },
    iceshard: { s: "volley", it: "Ice", n: 3, is: 0.45 },
    icebeam: { s: "beam", ex: "freeze" },
    iciclespear: { s: "volley", it: "Ice", is: 0.5 },
    frostbreath: { s: "breath", it: "Snowball" },
    icepunch: {
      go: "dash",
      h: "punch",
      it: "I\
ce",
    },
    avalanche: { s: "rain", it: "Snowball", n: 6, cloud: l.O },
    iceberg: { s: "rain", it: "Ice", n: 1, big: 1, is: 1.6 },
    icehammer: { go: "leap", h: "body", carry: "Ice", cs: 1.1 },
    icywind: { s: "storm", it: "Snowball" },
    aurorabeam: { s: "beam", c: l.Ue, c2: l.$e },
    powdersnow: { s: "breath", it: "Snowball", c: l.O, c2: l.ice },
    iceshield: { k: "shield", blk: "Ice" },
    tripleaxel: { go: "spin", h: "kick", trail: "Ice" },
    glacierclaw: { go: "dash", h: "claw", scar: "Ice" },
    frostgrip: {
      go: "dash",
      h: "grab",
      ex: "freeze",
    },
    frostarrow: { s: "arrow", it: "Ice" },
    iceball: { s: "orb", it: "Iceball", big: 1, K: [150, 210, 255, 0.25] },
    freezedry: { s: "vortex", it: "Ice", ex: "freeze" },
    icespinner: { go: "spin", h: "slam", trail: "Ice" },
    haze: { k: "wind", c: l.Ne, c2: l.dark, it: "Black Concrete", K: kt.night },
    shimobashira: { s: "rise", pil: "Ice", line: 1 },
    diamonddust: { s: "vortex", it: "Diamond", c: l.O, c2: l.ice },
    glacialrush: { go: "dash", h: "slam", big: 1, trail: "Ice", ex: "freeze" },
    netherblizzard: { s: "storm", it: "Snowball", c: l.We, c2: l.ice, K: [20, 40, 120, 0.35] },
    freezesnipe: { s: "arrow", it: "Ice", c: l.ice, c2: l.O },
    warppull: { go: "stay", h: "whip", c: l.ice, c2: l.O },
    auroraveil: { k: "screen", c: l.ice, c2: l.le, blk: "Glass" },
    rockslide: { s: "rain", it: "Stone", n: 6 },
    stoneedge: { s: "rise", pil: "Stone", line: 1, big: 1 },
    stealthrock: { k: "spikes", it: "Stone", is: 0.5, n: 4 },
    rockblast: {
      s: "volley",
      it: "S\
tone",
      arc: 1,
      is: 0.6,
    },
    headsmash: { go: "dash", h: "slam", big: 1, rec: 1, trail: "Dirt" },
    rocktomb: { s: "rain", it: "Stone", n: 4, fl: "Andesite" },
    rockpolish: { k: "shed", it: "Pebble" },
    rocksmash: { go: "dash", h: "punch", it: "Stone" },
    rockwrecker: { s: "orb", it: "Stone", is: 1.4, big: 1, slow: 1 },
    powergem: { s: "volley", it: "Glass", is: 0.4, n: 5, c: l.Ue, c2: l.$e },
    accelrock: { go: "dash", h: "slam" },
    stonestack: { k: "shield", blk: "Stone", deb: "Pebble" },
    ancientpower: {
      s: "volley",
      it: "Andesite",
      is: 0.5,
      n: 4,
      orb: "Stone",
      arc: 0.8,
    },
    smackdown: { s: "volley", it: "Stone", n: 1, is: 0.6 },
    rockthrow: { s: "lob", it: "Stone", is: 1 },
    diamondstorm: { s: "vortex", it: "Glass", c: l.O, c2: l.Ue },
    rakuseki: { s: "rain", it: "Stone", n: 7, cloud: l.Oe },
    stoneshower: { s: "rain", it: "Pebble", n: 8, is: 0.4 },
    stoneaxe: { go: "leap", h: "slash", it: "Stone Axe" },
    meteorbeam: { s: "beam", big: 1, orb: "Stone", ex: "night" },
    saltcure: {
      s: "volley",
      it: "G\
lass",
      is: 0.4,
      n: 4,
      c: l.O,
      c2: l.Ae,
    },
    boulderroll: { s: "orb", it: "Stone", is: 1.4, arc: 0.1, slow: 1 },
    crystalspear: { s: "rise", pil: "Glass", line: 1, deb: "Diamond" },
    rockarmor: { k: "shield", blk: "Stone", deb: "Pebble" },
    rockhorn: { go: "dash", h: "horn", carry: "Stone", cs: 0.6 },
    cursestone: {
      s: "volley",
      it: "Stone",
      is: 0.7,
      n: 3,
      c: l.le,
      c2: l.Ke,
      orb: "Stone",
      K: [50, 20, 70, 0.25],
    },
    shellsmash: { k: "shed", it: "Stone", c: l.Ke, c2: l.fire },
    ironhead: {
      go: "dash",
      h: "\
slam",
    },
    flashcannon: { s: "orb", c: l.Ae, c2: l.O },
    irondefense: { k: "buff", it: "Iron Chestplate" },
    bulletpunch: { go: "zig", h: "punch", rush: 3 },
    goldenhorn: { go: "dash", h: "horn", carry: "Gold Sword", deb: "Gold Coin", c: l.we },
    metalclaw: { go: "dash", h: "claw", scar: "Gray Concrete" },
    gyroball: { go: "spin", h: "slam", orb: "Iron Bar", on: 4 },
    bodypress: { go: "fly", h: "body", carry: "Iron Chestplate", cs: 0.8 },
    steelbeam: {
      s: "beam",
      big: 1,
      orb: "Iron B\
ar",
      on: 5,
    },
    meteormash: { go: "fly", h: "punch", c2: l.We },
    smartstrike: { go: "zig", h: "horn" },
    mirrorshot: { s: "beam", orb: "Glass", on: 4, c: l.O, c2: l.Ue },
    shiftgear: { k: "buff", it: "Iron Bar", c: l.Ae, c2: l.we },
    chainsickle: { go: "stay", h: "whip" },
    metalsound: { k: "debuff", c: l.Ae, c2: l.ft, it: "Iron Bar" },
    doubleironbash: { go: "dash", h: "punch", it: "Iron Bar" },
    irontail: { go: "dash", h: "kick" },
    heavyslam: { go: "fly", h: "body" },
    magnetbomb: { s: "orb", it: "Black Concrete", orb: "Iron Bar" },
    anchorshot: { s: "lob", it: "Iron Bar", spin: 1 },
    autotomize: { k: "shed", it: "Iron Bar" },
    crosssword: { go: "leap", h: "cross", it: "Iron Sword" },
    arrowrain: { s: "rain", it: "Arrow", is: 0.6 },
    steelfang: { go: "dash", h: "fang", jaw: "Iron Bar" },
    leapslash: { go: "leap", h: "slash", it: "Iron Sword" },
    knightshield: { k: "shield", it: "Iron Chestplate", blk: "Light Gray Concrete" },
    guardianbash: { go: "dash", h: "slam", big: 1, mat: 1 },
    goldenharvest: {
      s: "rain",
      it: "Gold Coin",
      n: 7,
      is: 0.5,
      c: l.we,
      c2: l.de,
      deb: "Gold Coin",
      fl: "Block of Gold",
      cloud: l.we,
      ex: "sun",
    },
    diamondcrush: {
      s: "rain",
      it: "Diamond",
      n: 1,
      is: 1.5,
      big: 1,
      fl: "Block of Diamond",
      deb: "Diamond",
    },
    harden: { k: "buff", c: l.Ae, c2: l.Ke, it: "Iron Bar" },
    crunch: { go: "dash", h: "fang", jaw: "Black Concrete", ex: "night" },
    suckerpunch: { go: "warp", h: "punch" },
    darkpulse: { s: "wave", n: 4, wide: 1, c: l.dark, c2: l.le, K: kt.night },
    nightslash: { go: "warp", h: "slash", c2: l.te },
    nastyplot: { k: "mark", self: 1, mark: "quest", c: l.le, c2: l.te },
    taunt: { k: "mark", mark: "anger", c: l.te, c2: l.fire },
    doubleclaw: { go: "dash", h: "cross" },
    foulplay: { s: "shadow" },
    snarl: { s: "wave", n: 5, c: l.dark, c2: l.le },
    packhunt: { go: "dash", h: "fang", ex: "pack", K: [30, 0, 40, 0.3] },
    bite: { go: "dash", h: "fang" },
    darkestlariat: { go: "spin", h: "slam", c2: l.le },
    powertrip: { go: "dash", h: "slam", orb: "Gold Coin", c2: l.we },
    faketears: { k: "debuff", c: l.je, c2: l.ice },
    payback: { go: "dash", h: "punch" },
    nightdaze: { s: "wave", n: 4, wide: 1, c: l.dark, c2: l.te, K: kt.night },
    darkfang: { go: "warp", h: "fang", jaw: "Black Concrete" },
    soulharvest: { go: "dash", h: "slash", c: l.te, c2: l.le, K: [90, 0, 30, 0.25] },
    horde: { go: "dash", h: "claw", ex: "pack" },
    gnaw: { go: "dash", h: "fang", drain: 1, deb: "Rotten Flesh" },
    nightshriek: { s: "wave", n: 5, wide: 1, c: l.te, c2: l.dark, K: kt.blood },
    knockoff: { go: "dash", h: "slam", deb: "Gold Coin" },
    thief: { go: "zig", h: "slam", deb: "Gold Coin" },
    rottenclaw: { go: "dash", h: "claw", c: l.be, c2: l.dark, scar: "Dirt" },
    snipe: { s: "beam", c: l.te, c2: l.dark },
    kowtowcleave: { go: "warp", h: "slash", it: "Iron Sword", big: 1, ex: "night" },
    moonlightjudge: { go: "fly", h: "slash", it: "Moonstone Dagger", ex: "moon" },
    witchcurse: {
      s: "orb",
      it: "Poison Potion",
      is: 0.6,
      c: l.le,
      c2: l.be,
      K: [70, 20, 90, 0.25],
    },
    honeclaws: { k: "buff", c: l.Ae, c2: l.dark, it: "Iron Sword" },
    curse: { k: "buff", c: l.dark, c2: l.le, K: kt.blood },
    shadowclaw: { go: "dash", h: "claw", scar: "Black Concrete" },
    shadowsneak: { s: "shadow" },
    shadowball: { s: "orb", c: l.le, c2: l.dark },
    hex: { s: "rise", pil: null, line: 0, c: l.le, c2: l.dark },
    spectralvortex: { s: "vortex", c: l.We, c2: l.le },
    shadowpunch: { s: "shadow" },
    soulsip: { s: "drain", c: l.We, c2: l.O },
    phantomslash: {
      go: "\
warp",
      h: "slash",
    },
    poltergeist: {
      s: "vortex",
      its: ["Iron Sword", "Iron Chestplate", "Gold Coin", "Apple", "Maple Log"],
      is: 0.6,
    },
    nightshade: { s: "beam", c: l.dark, c2: l.te, ex: "night" },
    astonish: { go: "warp", h: "slam" },
    hitodama: { s: "volley", n: 3, slow: 1, arc: 0.8, c: l.We, c2: l.O },
    lick: { go: "stay", h: "whip", c: l.le, c2: l.$e },
    ominouswind: { s: "storm", it: "Black Concrete", K: [60, 20, 120, 0.3] },
    shadowbone: { s: "lob", it: "Bone", spin: 1 },
    requiem: {
      s: "wave",
      n: 4,
      c: l.We,
      c2: l.O,
    },
    ghosthand: { s: "shadow", trail: "Purple Concrete" },
    bonemerang: { s: "lob", it: "Bone", spin: 1, arc: 1.2 },
    wraithblade: { go: "leap", h: "slash", it: "Iron Sword", K: [60, 0, 90, 0.25] },
    spiritmaul: { go: "leap", h: "body", big: 1 },
    bonearrow: { s: "arrow", it: "Bone" },
    eeriemoan: { s: "wave", n: 3, c: l.le, c2: l.dark },
    spiritheal: { k: "heal", c: l.We, c2: l.O },
    ghostboost: { s: "orb", it: "Moonstone Orb", big: 1, c: l.le, c2: l.O },
    infernalparade: {
      s: "vortex",
      its: ["Light Blue Torch", "Purple Torch"],
      K: [60, 20, 120, 0.25],
    },
    spiritshackle: { s: "arrow", c: l.le, c2: l.dark },
    calmmind: { k: "buff", c: l.le, c2: l.je },
    bulkup: { k: "buff", c: l.fire, c2: l.te, it: "Iron Chestplate" },
    agility: { k: "clone", c: l.Ue, c2: l.O },
    recover: { k: "heal", c: l.be, c2: l.O },
    moonlight: { k: "heal", c: l.le, c2: l.Ae, it: "Moonstone Orb", ex: "moon" },
    wish: { k: "heal", c: l.we, c2: l.O, it: "Gold Coin" },
    painsplit: { k: "drain", c: l.$e, c2: l.le },
    glare: { k: "ail", st: "par", c: l.de, c2: l.we },
    yawn: { k: "ail", st: "slp", c: l.$e, c2: l.O },
    poisonpowder: { k: "ail", st: "psn", cloud: 1, c: l.le, c2: l.be },
    leer: { k: "debuff", c: l.te, c2: l.je },
    screech: { k: "debuff", c: l.Ae, c2: l.ft, it: "Iron Bar" },
    scaryface: { k: "debuff", c: l.dark, c2: l.le, mark: "anger" },
    charm: { k: "debuff", c: l.$e, c2: l.O, mark: "heart" },
    memento: { k: "boom", c: l.dark, c2: l.le },
    reflect: { k: "screen", c: l.we, c2: l.de },
    lightscreen: { k: "screen", c: l.Ue, c2: l.O },
    tailwind: { k: "wind", c: l.Ue },
    trickroom: { k: "trick", c: l.le },
    spikes: { k: "spikes", c: l.Ae, it: "Iron Bar" },
    defog: { k: "wind", c: l.ft },
    roar: { k: "phaze", c: l.O, c2: l.Ae },
    whirlwind: { k: "phaze", c: l.Ue, c2: l.O },
    meanlook: { k: "debuff", c: l.dark, c2: l.te, ex: "night" },
    destinybond: { k: "buff", c: l.dark, c2: l.le, K: kt.blood },
    bellydrum: { k: "buff", c: l.te, c2: l.O },
    minimize: { k: "clone", c: l.O, c2: l.Ae },
    amnesia: {
      k: "mark",
      self: 1,
      mark: "quest",
      c: l.je,
      c2: l.$e,
    },
    workup: { k: "buff", c: l.fire, c2: l.de },
    coil: { k: "buff", c: l.be, c2: l.le },
    stockpile: { k: "buff", c: l.we, c2: l.O },
    slackoff: { k: "heal", c: l.O, c2: l.Ae },
    softboiled: { k: "heal", c: l.$e, c2: l.O, it: "Apple" },
    endure: { k: "buff", c: l.te, c2: l.de },
    sing: { k: "ail", st: "slp", c: l.$e, c2: l.we },
    hypnosis: { k: "ail", st: "slp", c: l.le, c2: l.$e },
    tickle: { k: "debuff", c: l.$e, c2: l.de },
    babydolleyes: { k: "debuff", c: l.$e, c2: l.je, mark: "heart" },
    tearfullook: { k: "debuff", c: l.je, c2: l.ice },
    sandattack: { k: "debuff", c: l.Oe, c2: l.Ke, it: "Dirt" },
    smokescreen: { k: "ail", cloud: 1, c: l.Ne, c2: l.ft, K: [40, 40, 50, 0.25] },
    explosion: { k: "boom", c: l.fire, c2: l.Ze },
    selfdestruct: { k: "boom", c: l.fire, c2: l.Ne },
    counter: { go: "dash", h: "punch", c: l.te, c2: l.et },
    mirrorcoat: { s: "beam", c: l.ice, c2: l.le },
    superfang: { go: "dash", h: "fang", jaw: "Bone", c: l.O, c2: l.te },
    endeavor: {
      go: "dash",
      h: "slam",
      c: l.fire,
      c2: l.et,
    },
    wrap: { k: "bind", c: l.qt, c2: l.Qe },
    firespin: { k: "bind", c: l.fire, c2: l.Ze },
    sandtomb: { k: "bind", c: l.Oe, c2: l.Ke, blk: "Dirt" },
    flail: { go: "dash", h: "slam", rush: 3, c: l.O, c2: l.te },
    finishingblow: { go: "dash", h: "slash", c: l.dark, c2: l.te },
    feint: { go: "zig", h: "punch", c: l.O, c2: l.Ae },
    spiritshock: { s: "beam", c: l.le, c2: l.We },
    refresh: { k: "cleanse", c: l.Ue, c2: l.O },
    healbell: { k: "cleanse", c: l.we, c2: l.de },
    focusenergy: { k: "buff", c: l.te, c2: l.fire },
    spite: { k: "debuff", c: l.le, c2: l.dark, mark: "anger" },
  };
for (const e in m0) {
  const t = m0[e],
    n = F[e];
  (n &&
    ((t.ty = t.ty || n.type),
    (t.pw = t.pw || (n.$ > 1 ? n.$ : 80)),
    n.ze && !t.k && (t.multi = 1),
    n.Pe > 0 && !t.k && (t.fast = 1),
    n.Ce && (t.sig = 1),
    (t.mk = e),
    (n.anim = e)),
    (Q[e] = rf(t)));
}
function U(e, t, n, o, s) {
  let a = null;
  // 全体技: 2体目からは かるい 命中演出だけ
  if (e.spl && t === e.spl.an && e.spl.n++ > 0) t = dHitFx;
  xn(e, {
    ue: 1,
    start: function () {
      e.A && o && o !== n && (n.ne = o); // ダブル: こうげきする あいての ほうを むく
      ((a = t({ b: e, yt: n, Y: o, Kt: s || { V: !0 } })), (this.ue = a.ue));
    },
    ve: (r) => {
      a && a.ve(r);
    },
  });
}
function re(e, t) {
  const n = t.hp;
  let o = 0;
  const s = Math.max(8, Math.min(24, Math.round((Math.abs(t.Ye - n) / t.F) * 40) + 8));
  xn(e, {
    ue: s,
    start: () => {
      o = t.Ye;
    },
    ve: (a) => {
      ((t.Ye = Js(o, n, wt((a + 1) / s))), (e.pe = !0), a === s - 1 && ((t.Ye = n), ya(t)));
    },
  });
}
function Je(e, t) {
  xn(e, { ue: 0, start: t });
}
