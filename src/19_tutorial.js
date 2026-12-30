// 19_tutorial.js — チュートリアル処理 Di ほか
// (Bloxd.io world code: ビルド時に src/*.js を番号順に結合して 1つのIIFEにします)

const Bi = 150,
  sr = {},
  Di = {
    pick: {
      title: "チュートリアル 1/8：チームを えらぼう",
      lines: [
        "6たいの なかから バトルに だす 3たいを えらぼう。",
        "右の あいての よこに ある ▲は ゆうり、▼は ふり、－は ふつう。",
        "3たい えらんだら「けってい\
」を おそう。",
      ],
    },
    cmd: {
      title: "チュートリアル 2/8：わざを えらぼう",
      lines: [
        "バトルは Lv50の ターンせい。すばやさが 高い ほうから うごく。",
        "4つの わざから 1つ えらぶ。わざの 下に こうかばつぐん・こうかあり・いまひとつ・へんかわざ が でる。",
        "ふりな あいてには 下の こうたいで ひかえと いれかえられる。",
        "「こうかばつぐん」の わざを うってみよう！",
      ],
    },
    rule: {
      title: "チュートリアル 3/8：勝ち負けの ルール",
      lines: [
        "あいての 3たいを ぜんぶ たおせば 勝ち（こうさんも できる）。",
        "この チュートリアルの バトルだけは あいてを 1たい たおせば クリア！",
        "とくせい・じょうたいいじょう（やけど・どく・まひ・こおり・ねむり）・てんき（かいせい・ゆき・すなあらし・まんげつ）が 勝負の カギ。",
        "勝つと コインが もらえる。さいごまで たたかおう！",
      ],
    },
    scout: {
      title: "チュートリアル 4/8：スカウト",
      lines: [
        "コインを つかって まだ もっていない ブロモンを なかまに できる。",
        "チュートリアルの ほうびで コインを あげたよ。",
        "ホームの「スカウト」で 1かい スカウトしてみよう！",
      ],
    },
    box: {
      title:
        "チュートリア\
ル 5/8：ボックス",
      lines: [
        "なかまに した ブロモンを かんりして、バトルに つれていく 6たいの パーティを へんせいできる。",
        "ホームの「ボックス」を ひらいてみよう。",
      ],
    },
    train: {
      title: "チュートリアル 6/8：トレーニング",
      lines: [
        "ブロモンごとに わざ4つ・とくせい・のうりょくポイント・せいかくを じぶんごのみに カスタマイズできる。",
        "ホームの「トレーニング」を ひらいてみよう。",
      ],
    },
    battle: {
      title: "チュートリアル 7/8：バトル",
      lines: [
        "CPUバトル：6だんかいの つよさの CPUと れんしゅう ＆ コインかせぎ。",
        "ランクマッチ・フリーマッチ・フレンド：ほかの プレイヤーと たいせん。かんせんも できる。",
        "ホームの「バトル」を ひらいてみよう。",
      ],
    },
    misc: {
      title: "チュートリアル 8/8：ショップ・ずかん・ことば",
      lines: [
        "ショップ：バトルで もたせる もちものを かえる。",
        "ずかん：タイプあいしょうや ルールを いつでも 見られる。",
        "ことばの ボタンで にほんご／English を いつでも きりかえられる。",
        "ショップか ずかんを ひらくと チュートリアル おわり！",
      ],
    },
  },
  Qh = ["pick", "cmd", "rule", "scout", "box", "train", "battle", "misc"];
function Hh(e) {
  const t = Ft[e];
  return !!(t && t.tutStep);
}
function ll(e) {
  const t = W(e),
    n = Di[t.tutStep];
  if (!n) {
    p(() => z(e, "LeftInfoText", ""));
    return;
  }
  const o = [
    {
      str:
        n.title +
        `
`,
      style: { color: "#facc15", fontWeight: "bold", fontSize: "18px" },
    },
  ];
  (n.lines.forEach((s) => {
    (o.push({ str: "- ", style: { color: "#facc15", fontSize: "15px" } }),
      o.push({
        str:
          s +
          `
`,
        style: { color: "#ffffff", fontSize: "15px" },
      }));
  }),
    o.push({ str: "（/skip で スキップ）", style: { color: "#cbd5e1", fontSize: "13px" } }),
    p(() => z(e, "LeftInfoText", o)));
}
// ホームで やるステップ(スカウト以降)は、ホーム画面に もどってから 案内を出す
const tutHomeSteps = { scout: 1, box: 1, train: 1, battle: 1, misc: 1 };
function tutAtHome(e) {
  const t = T[e];
  return !ie[e] && !!t && !!t.M && t.homeScreen === "home" && !t.ct;
}
function Kt(e, t) {
  const n = W(e);
  if (((n.tutStep = t), ze(e), tutHomeSteps[t] && !tutAtHome(e))) {
    ((T[e] || (T[e] = {})).tutPend = t), p(() => z(e, "LeftInfoText", ""));
    return;
  }
  (T[e] && delete T[e].tutPend, ll(e));
  const o = Di[t];
  if (o) {
    (p(() => Uo(e, [{ str: o.title, style: { color: "#facc15" } }], 2500)),
      p(() => ee(e, o.title, { color: "#fde68a" })));
    for (const s of o.lines) p(() => ee(e, s, { color: "#fef3c7" }));
    G(e, S.ok, 1.3);
  }
}
function fl(e) {
  const t = W(e);
  if (ie[e]) return;
  if (!t.lc) {
    langSelect(e);
    return;
  }
  ((t.tut = 0), Kt(e, "pick"), Er(e, Ao[0].id));
  const n = ie[e];
  n ? (n.tut = !0) : Kt(e, "scout");
}
function ul(e, t) {
  const n = W(e),
    o = n.tutStep;
  ((n.tutStep = null),
    (n.tut = 1),
    (!t || o === "misc") && (n.coins += Bi),
    ze(e),
    p(() => z(e, "LeftInfoText", "")),
    t
      ? p(() =>
          ee(e, "チュートリアルを スキップしました（/tutorial で いつでも 見なおせる）", {
            color: "#cbd5e1",
          }),
        )
      : (p(() =>
          Uo(
            e,
            [
              {
                str: "\
チュートリアル完了！",
                style: { color: "#facc15" },
              },
            ],
            3e3,
          ),
        ),
        p(() =>
          ee(
            e,
            `チュートリアル完了！ ${Bi}コイン もらった。まずは CPUバトルで うでだめし するか、トレーニングで パーティを つよくしてみよう！`,
            { color: "#a7f3d0" },
          ),
        ),
        G(e, S.up, 1)),
    Fn(e));
}
function Zo(e, t) {
  const n = Ft[e];
  if (!n || !n.tutStep) return;
  const o = n.tutStep;
  o === "pick" && t === "picked"
    ? Kt(e, "cmd")
    : o === "cmd" && t === "acted"
      ? Kt(e, "rule")
      : (o === "pick" || o === "cmd" || o === "rule") && t === "battleEnd"
        ? ((n.coins += Bi), Kt(e, "scout"))
        : o === "scout" && t === "scout"
          ? Kt(e, "box")
          : o === "box" && t === "tile:box"
            ? Kt(e, "train")
            : o === "train" && t === "tile:train"
              ? Kt(e, "battle")
              : o === "battle" && t === "tile:battle"
                ? Kt(e, "misc")
                : o === "misc" && (t === "tile:shop" || t === "tile:dex") && ul(e, !1);
}
function hl(e) {
  return (
    !!e &&
    (e.homeScreen === "dex" ||
      e.homeScreen === "shop" ||
      e.homeScreen === "hold" ||
      e.homeScreen === "title" ||
      e.homeScreen === "mission" ||
      e.homeScreen === "tower" ||
      e.homeScreen === "draft" ||
      e.homeScreen === "lang" ||
      e.homeScreen === "scout" ||
      e.homeScreen === "ranking")
  );
}
function Gs(e) {
  const t = ue(e);
  t &&
    p(() =>
      z(e, "gameCamera", {
        mode: "fixed",
        position: [t.x + 3.5, t.y + 3 + Oo, t.z + 7.5],
        lookAt: [t.x + 3.5, t.y + 3 + Oo, t.z + Mt],
        blendInMs: 300,
        playerFacing: "cursor",
      }),
    );
}
function Ii(e, t) {
  p(() => Zo(e, "tile:" + t));
  const n = T[e],
    o = W(e),
    s = jt(o)[0],
    a = ue(e);
  if (
    (a && b([a.x + 6, a.y + 4, a.z + Ee], [3, 2, 0.2], l.O, [255, 240, 150, 0], 25, 0.3, 0.5, 1.5),
    t === "battle")
  ) {
    ht(e, "battle");
    return;
  }
  if (t === "cpu") {
    ht(e, "cpu");
    return;
  }
  if (t === "box") {
    ht(e, "box");
    return;
  }
  if (t === "train") {
    ((n.trainFrom = "home"), kl(e, s));
    return;
  }
  if (t === "dex") {
    E1(e);
    return;
  }
  if (t === "party") {
    ht(e, "box");
    return;
  }
  if (t === "title") {
    (G(e, S.click, 1.2), bi(e, "title"));
    return;
  }
  if (t === "mission") {
    (G(e, S.click, 1.2), bi(e, "mission"));
    return;
  }
  if (t === "tower") {
    (G(e, S.click, 1.2), bi(e, "tower"));
    return;
  }
  if (t === "draft") {
    (G(e, S.click, 1.2), bi(e, "draft"));
    return;
  }
  if (t === "shop") {
    bi(e, "shop");
    return;
  }
  if (t === "scout") {
    sh(e);
    return;
  }
  if (t === "ranking") {
    Ph(e);
    return;
  }
  if (t === "rank" || t === "free") {
    const r = t === "rank" ? "rank" : "casual";
    (Se[e] && Se[e].mode === r ? Et(e) : xu(e, r), Ko(e), Fn(e));
    return;
  }
  if (t === "friend" || t === "friend2" || t === "watch" || t === "double") {
    t[0] === "f" && (n.fdbl = t === "friend2" ? 1 : 0);
    ht(e, t === "friend2" ? "friend" : t);
    return;
  }
  if (t === "free2") {
    (Se[e] && Se[e].mode === "casual" && Se[e].dbl ? Et(e) : xu(e, "casual", !0), Ko(e), Fn(e));
    return;
  }
  if (t === "room_s" || t === "room_d") {
    ((n.fdbl = t === "room_d" ? 1 : 0), Se[e] && Se[e].mode === "private" && Et(e), G(e, S.cursor, 1.2), Gt(e));
    return;
  }
  if (t === "lang") {
    (n1(e, zs(e) === "en" ? "ja" : "en"), G(e, S.ok, 1.2), Fn(e), ht(e, "home"), jn(e));
    return;
  }
  if (t.indexOf("room_") === 0 && t !== "room_go" && t !== "room_show") {
    const r = { room_m1: -1, room_p1: 1, room_m10: -10, room_p10: 10 }[t];
    ((n.friendRoom = (((((n.friendRoom || 1) - 1 + r) % Ks) + Ks) % Ks) + 1),
      G(e, S.cursor, 1.2),
      lo(e),
      Ko(e),
      Yo(e));
    return;
  }
  if (t === "room_go" || t === "room_show") {
    const r = Se[e];
    (r && r.mode === "private" ? Et(e) : (Et(e, !0), zo(e, "private", n.friendRoom || 1, !!n.fdbl)),
      G(e, S.open, 1),
      Gt(e));
    return;
  }
  if (t.indexOf("watch_") === 0) {
    const r = ts[+t.slice(6)];
    r && r.b && !r.b.Me ? ic(e, r) : (ke(e, "その しあいは もう おわっています", "#f87171"), Gt(e));
    return;
  }
  if (t.indexOf("tier_") === 0) {
    Er(e, t.slice(5), null, n.homeScreen === "double");
    return;
  }
}
function $h(e, t) {
  const n = T[e];
  if (!n || !n.M) return !1;
  if (n.homeScreen === "train") {
    if (t === "back") return (n.trainSub ? Xo(e, null) : (Ih(e), G(e, S.close, 1)), !0);
    if (t === "b_page" && n.trainSub === "moves") return (Ec(e, 1), !0);
    if (t === "sp_reset" && !n.trainSub) {
      const a = W(e).owned[n.mon];
      for (const r of it) a.sp[r] = 0;
      return (G(e, S.close, 1), co(e), yt(e), !0);
    }
    return !!n.trainSub;
  }
  // マイパーティの入れ替えはボックスの中だけ。ほかの画面のボタンはボックスを開く
  if (t === "b_party" && n.homeScreen === "box") return (partyCycle(e), !0);
  if (t === "h_party" || t === "b_party") return (n.homeScreen !== "box" && ht(e, "box"), !0);
  const o = { b_left: 0, b_right: 1, b_up: 2, b_down: 3, b_toggle: 4, b_train: 5, b_page: 6 };
  if (n.homeScreen === "box" && o[t] !== void 0) return (wl(e, o[t]), !0);
  if (
    n.homeScreen === "box" &&
    t ===
      "\
b_item"
  ) {
    const a = wn(e);
    return (a && bi(e, "hold", a), !0);
  }
  if (t === "h_bug") return (K0(e), !0);
  if (t === "h_lobby") return (oc(e), !0);
  if (t === "h_exit") return (zc(e, !1), G(e, S.close, 1), !0);
  if (t === "h_back") return (ht(e, Dc[n.homeScreen] || "home"), !0);
  const s = {
    h_battle: "battle",
    h_box: "box",
    h_train: "train",
    h_scout: "scout",
    h_dex: "dex",
    h_shop: "shop",
  };
  return s[t] ? (n.homeScreen !== "home" && ht(e, "home"), Ii(e, s[t]), !0) : !1;
}

// tick から: 保留中のチュートリアル案内を、ホーム画面に もどったら出す
function tutPendPass() {
  for (const e in T) {
    const t = T[e].tutPend;
    if (!t) continue;
    const n = Ft[e];
    if (!n || n.tutStep !== t) {
      delete T[e].tutPend;
      continue;
    }
    tutAtHome(e) && Kt(e, t);
  }
}
