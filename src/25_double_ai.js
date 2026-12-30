function dCpu(e) {
  return [0, 1].map((s) => {
    const m = e.A[1][s];
    if (!m || m.hp <= 0 || m.he) return { type: "none" };
    if (m.Nt) return { type: "recharge" };
    if (m.vt) return { type: "move", ee: m.gn, tg: m.vtg };
    const b = Lt(e, 1);
    if (b.length && Math.random() < 0.1 && !So(e, m)) return { type: "switch", to: b[Math.floor(Math.random() * b.length)] };
    const u = Ss(m);
    return { type: "move", ee: u.length ? u[Math.floor(Math.random() * u.length)] : -1, tg: Math.random() < 0.15 ? [1, 1 - s] : [0, Math.floor(Math.random() * 2)] };
  });
}
function dRepl(e, q, ex) {
  const b = Lt(e, q).filter((m) => ex.indexOf(m) < 0);
  return [b[Math.floor(Math.random() * b.length)] || null];
}
function dPick(e) {
  return e.J[1].slice(0, 4);
}
function dbTeam(a, c, n) {
  return fc(a.id, c, n);
}
