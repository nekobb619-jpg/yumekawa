/* =====================================================================
   sticker-book.js — 🎀 シール帳（あつめる・はる・きせかえ・プレゼント）
   ★2026-10-04追加（保護者の 案。家の 毎週の シール表（おこづかい）とは べつもの＝つながない）
   - シールの ふくろ：学習を 1つ 終えると 1ふくろ。学習の 種類ごとに 1日 1ふくろまで（周回で ふえない）
       plan＝きょうのまなびプラン／stage＝ステージクリア／lab＝探偵ラボ／jigaku＝自学ノート
   - ふくろを あけると ★1〜★4 の シールが 1まい（絵は ぜんぶ オリジナルの SVG。他社の キャラクターは 使わない）
   - シール帳：3ページ。好きな 場所・大きさ・向きで はる（はった 分は 手もちから へる。はがすと もどる）
   - きせかえ：頭・顔・体・まわり の 4か所。まなびのなかま（相棒ごと）と アバターに つける。見た目だけで Q・正答率は 変わらない
   - プレゼント：りお・りさ・papa の 間で 1日 3まいまで。おくる 人の セーブに「だれに・何を」を 書き、
       うけとる 人の アプリが GAS の LOGIN（読むだけ）で それを 読んで うけとる。相手の セーブには 書きこまない。GAS の 変更なし
   - Q・pt・お金には 変えられない。記録は log_db の「🎀シール帳」
   - saveData：stickers{id:まい数}／stickerPacks／stickerDay{d,k{種類:1},g:おくった数}／stickerBoards{背景id（しゃしんは photo:<id>）:[{s,x,y,z,r,lk}]}＝背景ごとの はり方（★2026-10-17。前の stickerPages[3] は 最初に うつした あとは 使わない）（lk＝固定。📌 は えらんだ ときだけ 見せる＝ふだんの ページには 出さない）／stickerBgs[買った 背景id]／stickerPageBg[3]（ページごとの 背景。"photo"＝この たんまつに ある しゃしん。しゃしん 本体は localStorage kids_lab_stkphoto_<id>_<ページ>）／
               stickerWear{相棒id|"avatar":{head,face,body,around}}／stickerOut[{i,t,s,a}]／stickerSeen[id]
   - ★2026-10-17：しゃしんの 背景（10Q、たんまつの 中だけ）、シルエットの ねこ 3ポーズ×3色、きせかえ 8種を 追加（68種類）
   - js/mascots.js・js/avatar-art.js より あとに 読みこむ（なかまの 絵に かざりを 重ねる ため）
   ===================================================================== */
(function () {
  "use strict";
  var K = "#1f1b2e", P = "#7c3aed", PL = "#a78bfa", PLL = "#c4b5fd", PK = "#f472b6", PKL = "#f9a8d4", G = "#fbbf24", GL = "#fde68a", W = "#fff";
  var FAMILY = ["りお", "りさ", "papa"], GIFT_PER_DAY = 3, PAGE_MAX = 24, OUT_MAX = 90, SEEN_MAX = 300;
  var RATES = [[1, 0.58], [2, 0.28], [3, 0.11], [4, 0.03]];
  var KINDS = { plan: "まなびプラン", plan2: "まなびプラン ぜんぶ", stage: "ステージ", review: "ふくしゅう", school: "いま 学校の 単元", lab: "探偵ラボ", jigaku: "自学ノート", why: "なぜ？メモ" }; // ★2026-10-16 school：学校で いま 習って いる 単元の ステージを クリア（ステージの ふくろとは 別に もう1つ）

  /* ---------------- 絵の 部品（viewBox 0 0 40 40） ---------------- */
  function n(v) { return (Math.round(v * 10) / 10); }
  function H(cx, cy, s, f, st) {
    return '<path d="M' + cx + ' ' + n(cy + s * .9) + ' C' + n(cx - s * 1.35) + ' ' + n(cy - s * .05) + ' ' + n(cx - s * .65) + ' ' + n(cy - s * 1.15) + ' ' + cx + ' ' + n(cy - s * .35) +
      ' C' + n(cx + s * .65) + ' ' + n(cy - s * 1.15) + ' ' + n(cx + s * 1.35) + ' ' + n(cy - s * .05) + ' ' + cx + ' ' + n(cy + s * .9) + 'z" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="1.5" stroke-linejoin="round"' : '') + '/>';
  }
  function S5(cx, cy, R, f, st) {
    var p = [];
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * .46 : R; p.push(n(cx + Math.cos(a) * r) + " " + n(cy + Math.sin(a) * r)); }
    return '<path d="M' + p.join(" L") + 'z" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="1.4" stroke-linejoin="round"' : '') + '/>';
  }
  function SP(cx, cy, r, f) { return '<path d="M' + cx + ' ' + (cy - r) + ' Q' + cx + ' ' + cy + ' ' + (cx + r) + ' ' + cy + ' Q' + cx + ' ' + cy + ' ' + cx + ' ' + (cy + r) + ' Q' + cx + ' ' + cy + ' ' + (cx - r) + ' ' + cy + ' Q' + cx + ' ' + cy + ' ' + cx + ' ' + (cy - r) + 'z" fill="' + f + '"/>'; }
  function C(cx, cy, r, f, st, sw) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>'; }
  function E(cx, cy, rx, ry, f, st, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="1.4"' : '') + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>'; }
  function PA(d, f, st, sw, extra) { return '<path d="' + d + '" fill="' + (f || "none") + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.4) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (extra || "") + '/>'; }
  function shine(x, y) { return E(x, y, 2.2, 1.2, W, null, -30).replace('fill="#fff"', 'fill="#fff" opacity=".75"'); }
  function blush(lx, rx, y) { return E(lx, y, 2.4, 1.5, PKL).replace("/>", ' opacity=".85"/>') + E(rx, y, 2.4, 1.5, PKL).replace("/>", ' opacity=".85"/>'); }
  function tag(text, bg, fg) { return '<rect x="2" y="12" width="36" height="16" rx="8" fill="' + bg + '" stroke="' + fg + '" stroke-width="1.4"/><text x="20" y="23.4" font-size="8.4" font-weight="900" text-anchor="middle" fill="' + fg + '" font-family="\'Zen Maru Gothic\',sans-serif">' + text + '</text>'; }
  function ribbon(c, d) { return PA("M17 22 L12 35 L18 31z M23 22 L28 35 L22 31z", c, d) + PA("M20 20 L6 11 Q4 20 6 29z M20 20 L34 11 Q36 20 34 29z", c, d) + C(20, 20, 4.4, c, d); }
  function catSit() {
    return PA("M27 33 Q37 33 34 23", null, K, 3) + PA("M12 36 Q11 22 20 21 Q29 22 28 36z", K) + E(20, 14, 8, 7, K) + PA("M13 11 L13.5 3 L19 8z M27 11 L26.5 3 L21 8z", K) +
      E(16.8, 14, 1.5, 1.9, GL) + E(23.2, 14, 1.5, 1.9, GL) + PA("M14.5 20.5 Q20 23.5 25.5 20.5", null, PL, 2) + C(20, 23, 1.4, G);
  }

  // ★2026-10-17：シルエットの ねこ 3ポーズ（つきを 見る／のびーる／すやすや）。色ちがい（くろ・しろ・きん）は 同じ 形で 色だけ かえる
  //   f＝からだの 色、ln＝ふちどり（白い ねこ用）、ey＝目の 線の 色
  function sk(d, f, ln, w) { return (ln ? PA(d, null, ln, w + 1.8) : "") + PA(d, null, f, w); }
  function silCat(pose, f, ln, ey) {
    var o = "";
    if (pose === "back") {
      o += sk("M26 36 Q36 37 35 30 Q34 26 31 27", f, ln, 2.8);
      o += PA("M13 37 Q9 26 14 20 Q16 17 20 17 Q24 17 26 20 Q31 26 27 37z", f, ln) + E(20, 13, 6.5, 6, f, ln) + PA("M14.5 10 L14.8 3.5 L18.5 7.5z M25.5 10 L25.2 3.5 L21.5 7.5z", f, ln);
      o += PA("M33 3 A6 6 0 1 0 38 11 A4.6 4.6 0 1 1 33 3z", GL, "#f59e0b", 1) + SP(6, 8, 2.6, GL) + SP(9, 26, 1.8, PLL);
    } else if (pose === "stretch") {
      o += sk("M33 21 Q37 12 32 6", f, ln, 2.6) + sk("M6 31 L1.5 33 M10 31 L5.5 34.5", f, ln, 2.6) + sk("M28 27 L29 36 M32 26 L33.5 36", f, ln, 2.8);
      o += PA("M7 30 Q8 26 13 26 L24 22 Q31 18 34 22 Q35 27 30 28 L14 31z", f, ln) + E(9, 27, 5, 4.5, f, ln) + PA("M5 25 L4.5 19.5 L8.5 23z M11 23.5 L12 18.5 L14 23z", f, ln);
      o += PA("M6.6 27 q1 .9 2 0 M10 27 q1 .9 2 0", null, ey, 1) + SP(22, 10, 2.4, G) + SP(15, 15, 1.6, PLL);
    } else {
      o += E(21, 26, 13, 8.5, f, ln) + C(10, 24, 6, f, ln) + PA("M6 20 L5 13.5 L10 18z M12 18.5 L14.5 13 L15.5 19z", f, ln);
      o += sk("M33 28 Q34 35 22 35 Q13 35 11 31", f, ln, 3) + PA("M7.4 24.5 q1.2 1 2.4 0", null, ey, 1.1);
      o += '<text x="26" y="14" font-size="7" font-weight="900" fill="' + PL + '">z</text><text x="31" y="9" font-size="5" font-weight="900" fill="' + PLL + '">z</text>';
    }
    return o;
  }
  var CATC = { kuro: [K, null, GL], shiro: [W, "#a8a2b8", "#7c3aed"], kin: [G, "#d97706", "#7c2d12"] };
  function beret(c, d) { return E(20, 25, 15, 7.5, c, d) + PA("M6 25 Q20 31 34 25", null, d, 1.2) + PA("M20 17.5 v-4", null, d, 2.4) + shine(13, 22); }

  var ART = {
    h_purple: function () { return H(20, 20, 13, P) + shine(13, 14); },
    h_pink: function () { return H(20, 20, 13, PK) + shine(13, 14); },
    h_black: function () { return H(20, 20, 13, K) + shine(13, 14) + SP(31, 9, 3.4, PLL); },
    h_lav: function () { return H(20, 20, 13, "#ede9fe", P) + H(20, 20.5, 6, PL); },
    s_gold: function () { return S5(20, 21, 15, G, "#d97706") + shine(15, 15); },
    s_purple: function () { return S5(20, 21, 15, PL, P) + shine(15, 15); },
    spark: function () { return SP(20, 20, 15, PL) + SP(20, 20, 8, W) + SP(33, 8, 4, G) + SP(7, 32, 3, PK); },
    cloud: function () { return PA("M10 28 Q3 28 4 21 Q5 15 12 16 Q14 8 22 10 Q29 9 30 17 Q37 17 36 23 Q36 28 30 28z", W, PL, 1.6) + C(15, 22, 1.1, K) + C(25, 22, 1.1, K) + blush(12, 28, 24.5); },
    drop: function () { return PA("M20 5 Q31 20 29 27 Q27 35 20 35 Q13 35 11 27 Q9 20 20 5z", "#7dd3fc", "#0ea5e9", 1.5) + shine(15.5, 22); },
    note: function () { return PA("M16 9 L31 6 V26", null, P, 2.6) + PA("M16 9 V29", null, P, 2.6) + PA("M16 14 L31 11", null, P, 2.6) + E(12, 29, 5, 3.8, P, null, -20) + E(27, 26, 5, 3.8, P, null, -20); },
    flower: function () { var o = ""; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; o += C(n(20 + Math.cos(a) * 9), n(20 + Math.sin(a) * 9), 7, PKL, PK); } return o + C(20, 20, 5.4, GL, "#f59e0b"); },
    clover: function () { return PA("M20 22 Q24 34 30 36", null, "#059669", 2.2) + H(20, 12, 6, "#6ee7b7", "#059669") + '<g transform="rotate(90 20 21)">' + H(20, 12, 6, "#6ee7b7", "#059669") + '</g><g transform="rotate(-90 20 21)">' + H(20, 12, 6, "#6ee7b7", "#059669") + '</g><g transform="rotate(180 20 21)">' + H(20, 12, 6, "#6ee7b7", "#059669") + '</g>'; },
    donut: function () { return C(20, 20, 15, "#fcd9a8", "#d6a05a") + PA("M7 19 Q8 7 20 6 Q32 7 33 19 Q30 24 26 21 Q22 26 18 22 Q13 26 7 19z", PKL, PK) + C(20, 20, 4.6, W, "#d6a05a") + PA("M12 13 l2 1 M26 11 l2 -1 M28 17 l1 2 M16 9 l1 -2", null, P, 1.6) + PA("M21 10 l2 1 M11 18 l1 -2", null, G, 1.6); },
    cherry: function () { return PA("M14 26 Q16 12 27 6 M27 28 Q26 14 27 6", null, "#059669", 2) + PA("M27 6 Q34 5 36 10 Q31 12 27 6z", "#6ee7b7", "#059669") + C(13, 28, 7, "#f43f5e", "#be123c") + C(27, 30, 7, "#f43f5e", "#be123c") + shine(10.5, 25) + shine(24.5, 27); },
    berry: function () { return PA("M20 36 Q7 26 8 16 Q12 9 20 11 Q28 9 32 16 Q33 26 20 36z", "#fb7185", "#be123c", 1.5) + PA("M12 11 Q16 5 20 9 Q24 5 28 11 Q24 13 20 11 Q16 13 12 11z", "#6ee7b7", "#059669") + PA("M14 19 v1.6 M20 17 v1.6 M26 19 v1.6 M17 25 v1.6 M23 25 v1.6 M20 30 v1.6", null, GL, 1.5); },
    t_sugoi: function () { return tag("すごい！", "#ede9fe", P); },
    t_yatta: function () { return tag("やったね", "#fce7f3", "#db2777"); },
    t_daisuki: function () { return tag("だいすき", K, GL) + H(34, 9, 3.2, PK); },

    rb_purple: function () { return ribbon(PL, P); },
    rb_black: function () { return ribbon(K, P) + C(20, 20, 2, PLL); },
    rb_pink: function () { return ribbon(PKL, "#db2777"); },
    moon: function () { return PA("M25 4 A16 16 0 1 0 36 29 A13 13 0 1 1 25 4z", GL, "#f59e0b", 1.5) + SP(31, 10, 3.6, PL) + SP(34, 20, 2.2, PK); },
    rainbow: function () { return PA("M6 28 A14 14 0 0 1 34 28", null, PK, 3) + PA("M9.5 28 A10.5 10.5 0 0 1 30.5 28", null, G, 3) + PA("M13 28 A7 7 0 0 1 27 28", null, PL, 3) + C(7, 29, 4.5, W, PLL) + C(12, 30, 3.6, W, PLL) + C(33, 29, 4.5, W, PLL) + C(28, 30, 3.6, W, PLL); },
    butterfly: function () { return PA("M20 20 Q8 4 4 14 Q3 22 20 22z M20 20 Q32 4 36 14 Q37 22 20 22z", PL, P) + PA("M20 22 Q9 24 10 32 Q16 34 20 24z M20 22 Q31 24 30 32 Q24 34 20 24z", PKL, "#db2777") + E(20, 22, 1.6, 7, K) + PA("M19 15 Q16 9 14 9 M21 15 Q24 9 26 9", null, K, 1.2); },
    ice: function () { return PA("M12 20 L20 37 L28 20z", "#fcd9a8", "#d6a05a") + PA("M15 24 l8 4 M18 30 l5 -8", null, "#d6a05a", 1) + C(20, 14, 10, PLL, P) + shine(15.5, 10) + C(26, 6, 2.6, "#f43f5e", "#be123c"); },
    paw: function () { return E(20, 27, 9, 7, P) + C(9, 17, 3.6, P) + C(16, 11, 3.9, P) + C(24, 11, 3.9, P) + C(31, 17, 3.6, P) + E(20, 28, 4.4, 3.2, PKL); },
    cat_face: function () { return PA("M8 18 L9 5 L18 12z M32 18 L31 5 L22 12z", K) + PA("M10.5 14.5 L11 9 L15 12z M29.5 14.5 L29 9 L25 12z", PKL) + E(20, 23, 14, 12, K) + E(14.5, 22, 2.4, 3, GL) + E(25.5, 22, 2.4, 3, GL) + E(14.5, 22, .8, 2.4, K) + E(25.5, 22, .8, 2.4, K) + PA("M19 26.5 h2 l-1 1.5z", PKL) + blush(10.5, 29.5, 27); },
    glasses: function () { return C(11, 20, 7, "rgba(196,181,253,.35)", P, 2.4) + C(29, 20, 7, "rgba(196,181,253,.35)", P, 2.4) + PA("M18 19 q2 -2 4 0", null, P, 2.2) + PA("M7 17 l3 -2 M25 17 l3 -2", null, W, 1.4); },
    bowtie: function () { return PA("M20 20 L7 12 Q5 20 7 28z M20 20 L33 12 Q35 20 33 28z", K, P) + C(20, 20, 4, PL, P); },
    halo: function () { return E(20, 20, 13, 5, "none", G).replace('stroke-width="1.4"', 'stroke-width="3"') + SP(34, 11, 3, GL) + SP(6, 12, 2.4, GL); },
    pearls: function () { var o = ""; for (var i = 0; i < 7; i++) { var t = i / 6, x = 5 + t * 30, y = 15 + Math.sin(t * Math.PI) * 9; o += C(n(x), n(y), 2.7, W, PLL, 1); } return o + H(20, 28, 4.2, P); },
    puppy_face: function () { return E(8, 23, 5, 9, PLL, P, 12) + E(32, 23, 5, 9, PLL, P, -12) + E(20, 21, 12.5, 12, W, P) + C(15.5, 20, 1.7, K) + C(24.5, 20, 1.7, K) + E(20, 24.5, 2.3, 1.7, K) + PA("M17.6 27.6 q2.4 2 4.8 0", null, K, 1.2) + blush(12.5, 27.5, 25) + H(20, 13.2, 2.4, PL); },
    orca_tail: function () { return PA("M20 31 Q18 19 6 12 Q15 9 20 16 Q25 9 34 12 Q22 19 20 31z", K) + PA("M2 31 q4.5 -5 9 0 t9 0 t9 0 t9 0", null, "#38bdf8", 2.4) + PA("M2 36 q4.5 -4 9 0 t9 0 t9 0 t9 0", null, "#7dd3fc", 2.2) + C(8, 22, 1.4, "#7dd3fc") + C(32, 21, 1.6, "#7dd3fc"); },
    hearts_ar: function () { return H(6, 8, 4, PK) + H(34, 9, 3.4, PL) + H(5, 31, 3.2, PL) + H(35, 31, 4, PK) + H(20, 4, 2.4, PKL); },

    cat_sit: function () { return catSit(); },
    cat_walk: function () { return PA("M8 22 Q2 18 5 9", null, K, 2.8) + E(18, 24, 11, 6, K) + PA("M10 27 v8 M15 28 v7 M22 28 v7 M27 26 v9", null, K, 2.8) + C(30, 17, 6.2, K) + PA("M25.5 14 L26 6.5 L30 11z M34.5 14 L35 6.5 L31 11z", K) + E(32.2, 17, 1.2, 1.6, GL) + PA("M24.5 21.5 Q29 24 33 21.5", null, PL, 1.8); },
    orca_jump: function () { return PA("M6 26 Q1 22 2 15 Q6 20 9 22z M6 26 Q2 30 4 36 Q8 31 10 28z", K) + PA("M6 26 Q10 8 28 10 Q37 12 35 20 Q30 30 14 30 Q9 30 6 26z", K) + PA("M12 28.5 Q24 28 33.5 21 Q29 30 14 30z", W) + PA("M18 11 Q20 2 25 4 Q23 8 24 11z", K) + E(28, 15.5, 3.2, 1.6, W, null, -15) + PA("M20 27 Q20 34 26 33 Q24 29 24 27z", K) + C(31, 34, 1.6, "#7dd3fc") + C(35, 30, 1.2, "#7dd3fc") + C(27, 37, 1.2, "#7dd3fc"); },
    orca_face: function () { return PA("M17 10 Q20 1 24 4 Q22 7 23 10z", K) + E(20, 22, 14, 13, K) + PA("M8 27 Q20 39 32 27 Q20 32 8 27z", W) + E(13, 17, 4, 2.2, W, null, -15) + E(27, 17, 4, 2.2, W, null, 15) + C(14, 23, 1.6, W) + C(26, 23, 1.6, W) + PA("M17.5 26.5 q2.5 2 5 0", null, W, 1.3) + blush(10, 30, 26); },
    puppy_sit: function () { return PA("M28 33 Q36 32 35 25", null, P, 2.4) + PA("M11 37 Q10 24 20 23 Q30 24 29 37z", W, P) + E(9.5, 16, 4, 7.5, PLL, P, 14) + E(30.5, 16, 4, 7.5, PLL, P, -14) + E(20, 15, 10, 9.5, W, P) + C(16.5, 14.5, 1.5, K) + C(23.5, 14.5, 1.5, K) + E(20, 18, 2, 1.5, K) + blush(13.5, 26.5, 19) + PA("M13.5 24 Q20 27 26.5 24", null, P, 2.2) + S5(20, 27.5, 2.6, G); },
    crown: function () { return PA("M6 30 L4 12 L13 20 L20 7 L27 20 L36 12 L34 30z", G, "#d97706", 1.5) + PA("M6 30 h28 v4 h-28z", GL, "#d97706", 1.5) + C(20, 24, 2.6, P) + C(11.5, 25.5, 1.8, PK) + C(28.5, 25.5, 1.8, PK) + C(4, 12, 1.8, PK) + C(20, 7, 1.8, PL) + C(36, 12, 1.8, PK); },
    cat_ears: function () { return PA("M5 31 Q20 13 35 31", null, K, 3) + PA("M7 23 L8 7 L18 15z M33 23 L32 7 L22 15z", K) + PA("M10 19.5 L10.6 11.5 L15.6 15.5z M30 19.5 L29.4 11.5 L24.4 15.5z", PKL); },
    scarf: function () { return PA("M26 25 L30 38 L23 37 L22 27z", P, "#5b21b6") + PA("M4 16 Q20 26 36 16 L36 23 Q20 33 4 23z", P, "#5b21b6") + PA("M10 20 v6 M16 22.5 v6 M30 20 v6", null, PLL, 1.6); },
    spark_fr: function () { return SP(6, 7, 5, G) + SP(35, 8, 3.6, PLL) + SP(5, 31, 3.4, PK) + SP(35, 32, 5, G) + SP(20, 3.5, 2.6, W) + C(12, 3, 1, GL) + C(30, 36, 1, GL) + C(2, 19, 1, PLL) + C(38, 20, 1, PKL); },
    gem: function () { return PA("M10 12 h20 l6 8 L20 36 L4 20z", PLL, P, 1.5) + PA("M4 20 h32 M10 12 l5 8 l5 -8 l5 8 l5 -8 M15 20 L20 36 L25 20", null, P, 1.1) + PA("M12 14 l2.5 4", null, W, 1.6) + SP(33, 8, 3.4, G); },
    shoot: function () { return PA("M4 34 L20 20 M9 36 L22 25 M3 27 L16 17", null, PLL, 2.2) + S5(27, 13, 10, G, "#d97706") + shine(24, 10); },
    star_shades: function () { return S5(11, 20, 8.6, K) + S5(29, 20, 8.6, K) + PA("M17 19 q3 -2 6 0", null, K, 2.2) + PA("M8 17.5 l2 -1.5 M26 17.5 l2 -1.5", null, W, 1.3); },
    mona: function () { return PA("M26 9 L33 5 Q34 10 31 13z M26 9 L20 4 Q18 9 21 12z", PKL, "#db2777") + C(26, 9.5, 2.2, PK) + E(20, 23, 15, 12.5, W, "#d9d2e3") + C(14, 21.5, 2.6, K) + C(26, 21.5, 2.6, K) + C(15, 20.4, 1, W) + C(27, 20.4, 1, W) + E(20, 25.5, 1.9, 1.4, K) + PA("M17.6 28 q2.4 1.9 4.8 0", null, K, 1.2) + E(10.5, 26, 3.4, 2.2, "#fb7185").replace("/>", ' opacity=".8"/>') + E(29.5, 26, 3.4, 2.2, "#fb7185").replace("/>", ' opacity=".8"/>'); },

    cat_back: function () { return silCat("back", CATC.kuro[0], CATC.kuro[1], CATC.kuro[2]); },
    cat_stretch: function () { return silCat("stretch", CATC.kuro[0], CATC.kuro[1], CATC.kuro[2]); },
    cat_sleep: function () { return silCat("sleep", CATC.kuro[0], CATC.kuro[1], CATC.kuro[2]); },
    cat_back_w: function () { return silCat("back", CATC.shiro[0], CATC.shiro[1], CATC.shiro[2]); },
    cat_stretch_w: function () { return silCat("stretch", CATC.shiro[0], CATC.shiro[1], CATC.shiro[2]); },
    cat_sleep_w: function () { return silCat("sleep", CATC.shiro[0], CATC.shiro[1], CATC.shiro[2]); },
    cat_back_g: function () { return silCat("back", CATC.kin[0], CATC.kin[1], CATC.kin[2]) + SP(9, 16, 2.4, W); },
    cat_stretch_g: function () { return silCat("stretch", CATC.kin[0], CATC.kin[1], CATC.kin[2]) + SP(36, 30, 2.4, W); },
    cat_sleep_g: function () { return silCat("sleep", CATC.kin[0], CATC.kin[1], CATC.kin[2]) + SP(5, 33, 2.4, W); },
    majo_hat: function () { return E(20, 31, 17, 4.6, K, P) + PA("M10 31 Q16 21 18 7 Q19 3 24 5 Q22 17 30 31z", K, P, 1.2) + PA("M11.6 27.4 Q20 30.4 28.4 27.4 L29.4 30.2 Q20 33.2 10.6 30.2z", P) + S5(24, 15, 3.4, G) + SP(31, 8, 2.4, PLL); },
    beret_pk: function () { return beret(PKL, "#db2777"); },
    beret_bk: function () { return beret(K, P) + C(28, 24, 1.6, PLL); },
    bell: function () { return PA("M4 14 Q20 25 36 14", null, "#f43f5e", 3.6) + C(20, 25.5, 5.4, G, "#d97706") + PA("M15 25 h10", null, "#b45309", 1.1) + C(20, 28, 1.1, "#b45309") + shine(17.5, 23); },
    cape: function () { return PA("M7 11 Q20 19 33 11 L38 37 Q20 31 2 37z", P, "#4c1d95", 1.3) + PA("M7 11 Q20 19 33 11", null, PLL, 2.2) + C(20, 16.5, 2.6, G, "#d97706") + S5(11, 28, 2.8, G) + S5(29, 30, 2.2, GL) + SP(20, 27, 2, W); },
    sailor: function () { return PA("M3 9 L20 23 L37 9 L37 21 L20 35 L3 21z", "#1e3a8a", "#172554", 1.2) + PA("M6 13.5 L20 25 L34 13.5", null, W, 1.4) + PA("M20 25 L13 36 L20 32 L27 36z", "#f43f5e", "#be123c", 1.1) + C(20, 26, 2.6, "#fb7185", "#be123c"); },
    hoppe: function () { return H(9, 23, 3.6, PK) + H(31, 23, 3.6, PK) + SP(4, 16, 1.8, PLL) + SP(36, 16, 1.8, PLL); },
    ashiato: function () { var o = ""; [[5, 8, -20], [11, 3.5, -20], [35, 30, 160], [29, 35, 160], [3, 30, 70], [37, 9, -110]].forEach(function (p) { o += '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ') scale(.22) translate(-20 -22)" opacity=".8">' + E(20, 27, 9, 7, PL) + C(9, 17, 3.6, PL) + C(16, 11, 3.9, PL) + C(24, 11, 3.9, PL) + C(31, 17, 3.6, PL) + '</g>'; }); return o; },
    cat_moon: function () { return PA("M25 3 A17 17 0 1 0 37 29 A14 14 0 1 1 25 3z", GL, "#f59e0b", 1.5) + '<g transform="translate(5 9.5) scale(.6)">' + catSit() + '</g>' + SP(32, 9, 3.6, PL) + SP(35, 19, 2.2, W) + SP(28, 16, 1.8, PK); },
    tiara: function () { return PA("M5 29 Q20 17 35 29", null, PLL, 3.2) + PA("M10 24 L12 15 L16 21 M30 24 L28 15 L24 21", PLL, P, 1.2) + PA("M16 21 L20 6 L24 21z", "#ede9fe", P, 1.3) + H(20, 15, 3.6, PK) + C(12, 15, 1.6, G) + C(28, 15, 1.6, G) + SP(20, 4.5, 2.6, G) + SP(33, 12, 2.2, W) + SP(7, 12, 2.2, W); },
    wings: function () { var o = ""; [[0, 1], [40, -1]].forEach(function (s) { var x = s[0], d = s[1]; o += PA("M" + (x + d * 10) + " 24 Q" + (x + d * 1) + " 20 " + (x + d * 2) + " 9 Q" + (x + d * 8) + " 12 " + (x + d * 11) + " 18z", W, PLL, 1.3) + PA("M" + (x + d * 10) + " 27 Q" + (x + d * 2) + " 27 " + (x + d * 1) + " 19 Q" + (x + d * 7) + " 20 " + (x + d * 11) + " 23z", W, PLL, 1.3) + PA("M" + (x + d * 10) + " 30 Q" + (x + d * 4) + " 33 " + (x + d * 2) + " 27 Q" + (x + d * 7) + " 26 " + (x + d * 11) + " 27z", W, PLL, 1.3); }); return o + SP(20, 4, 2.4, G); },
    // ★2026-10-22 教科シリーズ（その 教科の ステージで 出やすい）
    m_jougi: function () { return PA("M6 34 L6 6 L34 34z", "rgba(125,211,252,.55)", "#0284c7", 1.6) + PA("M11 29 L11 18 L22 29z", W, "#0284c7", 1.1) + PA("M6 10 h3 M6 14 h2 M6 18 h3 M6 22 h2 M6 26 h3 M6 30 h2", null, "#0284c7", 1) + shine(9, 9); },
    m_tokei: function () { var o = C(20, 21, 14, W, P, 2.2); for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; o += C(n(20 + Math.cos(a) * 11), n(21 + Math.sin(a) * 11), i % 3 ? .7 : 1.3, P); } return C(9, 8, 3.4, PKL, PK) + C(31, 8, 3.4, PKL, PK) + o + PA("M20 21 L20 12 M20 21 L27 24", null, K, 2) + C(20, 21, 1.6, PK); },
    m_kazuneko: function () { return PA("M8 18 L9 5 L18 12z M32 18 L31 5 L22 12z", "#0ea5e9") + E(20, 23, 14, 12, "#0ea5e9") + E(14.5, 22, 2.4, 3, W) + E(25.5, 22, 2.4, 3, W) + C(14.5, 22.5, 1.3, K) + C(25.5, 22.5, 1.3, K) + '<text x="20" y="17" font-size="9" font-weight="900" text-anchor="middle" fill="' + GL + '" font-family="\'Zen Maru Gothic\',sans-serif">÷</text>' + PA("M17.6 28 q2.4 2 4.8 0", null, K, 1.2) + blush(10.5, 29.5, 27) + SP(34, 30, 2.6, G); },
    k_fude: function () { return PA("M28 4 L34 10 L17 27 L11 21z", "#d97706", "#78350f", 1.2) + PA("M28 4 L34 10 L31 13 L25 7z", "#78350f") + PA("M11 21 L17 27 Q11 34 4 36 Q6 29 11 21z", K) + PA("M4 37 q7 -3 13 0 t13 0", null, "#ef4444", 1.6); },
    k_hon: function () { return PA("M20 12 Q12 7 4 9 V32 Q12 30 20 34z", W, P, 1.4) + PA("M20 12 Q28 7 36 9 V32 Q28 30 20 34z", W, P, 1.4) + PA("M8 15 q5 -1.6 9 .6 M8 20 q5 -1.6 9 .6 M8 25 q5 -1.6 9 .6 M23 15.6 q4 -2.2 9 -.6 M23 20.6 q4 -2.2 9 -.6 M23 25.6 q4 -2.2 9 -.6", null, PLL, 1.2) + H(33, 6, 2.6, PK); },
    k_kanji: function () { return '<rect x="8" y="5" width="24" height="31" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/><text x="20" y="28" font-size="17" font-weight="900" text-anchor="middle" fill="#7c2d12" font-family="serif">学</text>' + C(20, 8.6, 1.6, "#b45309") + SP(33, 7, 2.6, G) + SP(7, 33, 2, G); },
    r_flask: function () { return PA("M16 5 h8 v9 L33 31 Q35 36 30 36 H10 Q5 36 7 31 L16 14z", "rgba(255,255,255,.9)", P, 1.5) + PA("M10.6 27 H29.4 L31.6 31 Q32.6 34 29.6 34 H10.4 Q7.4 34 8.4 31z", "#86efac") + C(15, 30, 1.4, W) + C(22, 31, 1, W) + C(27, 10, 1.8, "none", PL) + C(30, 5, 1.2, "none", PL) + shine(18, 18); },
    r_mushi: function () { return PA("M23.5 23.5 L34 34", null, "#a16207", 4.4) + C(16, 16, 10.5, "rgba(186,230,253,.55)", K, 2.8) + PA("M10.5 13 q2 -4 6 -4.6", null, W, 1.8) + C(16, 17, 2.4, "#16a34a"); },
    r_saturn: function () { return PA("M3.6 26 Q20 12 36.4 14", null, PL, 2.4) + C(20, 20, 9.5, "#fcd34d", "#d97706", 1.4) + PA("M12 17 q8 -3 16 2", null, "#f59e0b", 1.4) + PA("M36.4 14 Q30 24 3.6 26", null, PL, 2.4) + SP(6, 7, 2.6, W) + SP(34, 33, 2.2, GL); },
    s_chikyu: function () { return PA("M8 17 A12 12 0 0 0 32 17", null, "#78350f", 1.6) + C(20, 17, 11, "#7dd3fc", "#0369a1", 1.5) + PA("M13 11 q4 -2 6 2 q-1 4 -5 4 q-3 -2 -1 -6z M22 17 q5 -1 6 3 q-2 4 -6 3z M24 8 q3 0 4 2 q-3 1 -4 -2z", "#4ade80") + PA("M20 28 v5 M13 35 h14", null, "#78350f", 2.4); },
    s_hoi: function () { return C(20, 21, 14.5, W, "#b45309", 1.8) + PA("M20 21 m0 -10 v2 M20 21 m10 0 h-2 M20 21 m0 10 v-2 M20 21 m-10 0 h2", null, "#b45309", 1.2) + PA("M20 8.5 L23.4 21 L16.6 21z", "#ef4444") + PA("M20 33.5 L23.4 21 L16.6 21z", "#94a3b8") + C(20, 21, 1.6, K) + '<text x="20" y="6.4" font-size="6" font-weight="900" text-anchor="middle" fill="#b91c1c" font-family="\'Zen Maru Gothic\',sans-serif">N</text>'; },
    s_takara: function () { return PA("M5 8 L14 5 L26 9 L35 6 V32 L26 35 L14 31 L5 34z", "#fde68a", "#b45309", 1.4) + PA("M14 5 V31 M26 9 V35", null, "#f59e0b", .9) + PA("M9 28 q4 -9 10 -6 t9 -9", null, "#b45309", 1.3, ' stroke-dasharray="2 2"') + PA("M26 9.5 l4 4 M30 9.5 l-4 4", null, "#ef4444", 2) + SP(9, 13, 2.2, W); },
    e_abc: function () { return '<rect x="3" y="20" width="14" height="14" rx="3" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.3"/><rect x="18" y="20" width="14" height="14" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.3"/><rect x="11" y="5" width="14" height="14" rx="3" fill="#86efac" stroke="#15803d" stroke-width="1.3"/>' + '<text x="10" y="31" font-size="10" font-weight="900" text-anchor="middle" fill="#7f1d1d" font-family="\'Zen Maru Gothic\',sans-serif">A</text><text x="25" y="31" font-size="10" font-weight="900" text-anchor="middle" fill="#1e3a8a" font-family="\'Zen Maru Gothic\',sans-serif">B</text><text x="18" y="16" font-size="10" font-weight="900" text-anchor="middle" fill="#14532d" font-family="\'Zen Maru Gothic\',sans-serif">C</text>'; },
    e_hi: function () { return PA("M6 8 H34 Q37 8 37 11 V25 Q37 28 34 28 H18 L11 35 L12 28 H6 Q3 28 3 25 V11 Q3 8 6 8z", W, P, 1.6) + '<text x="20" y="23" font-size="12" font-weight="900" text-anchor="middle" fill="' + P + '" font-family="\'Zen Maru Gothic\',sans-serif">Hi!</text>' + H(34, 6, 2.6, PK); },
    e_aplus: function () { return S5(20, 21, 16, G, "#d97706") + '<text x="20" y="25.5" font-size="10" font-weight="900" text-anchor="middle" fill="#7c2d12" font-family="\'Zen Maru Gothic\',sans-serif">A+</text>' + SP(34, 6, 2.4, W) + SP(5, 33, 2, GL); },
    // ★2026-10-30 クロぽんの へんしん シール（げんてい。ふくろ・券からは 出ない。js/kuropon-forms.js が なかよし度で わたす）
    kp_moon: function () { return '<g transform="translate(-1 1)">' + catSit() + '</g>' + PA("M10 23 Q20 29 30 23 L29 27 Q20 32 11 27z", "#1e3a8a", "#172554", 1) + '<g transform="translate(19 -2) scale(.5)">' + ART.moon() + '</g>' + SP(5, 10, 2.6, GL) + SP(8, 30, 1.8, W) + SP(34, 30, 2.2, PLL); },
    kp_majo: function () { return '<g transform="translate(0 3)">' + catSit() + '</g>' + '<g transform="translate(7 -9) scale(.66)">' + ART.majo_hat() + '</g>' + PA("M30 36 L36 22", null, "#92400e", 1.8) + S5(36.4, 20.6, 3.6, G, "#d97706") + SP(31, 15, 1.8, W) + SP(5, 22, 2.2, PLL); },
    kp_angel: function () { return '<g transform="translate(0 3) scale(1 .92)">' + ART.wings() + '</g>' + '<g transform="translate(0 3)">' + catSit() + '</g>' + '<g transform="translate(8 -6.5) scale(.6)">' + ART.halo() + '</g>'; },
    kp_king: function () { return C(20, 22, 18, "rgba(253,230,138,.55)") + PA("M9 20 Q20 26 31 20 L36 39 Q20 35 4 39z", "#dc2626", "#7f1d1d", 1.2) + PA("M9 20 Q20 26 31 20", null, W, 2.4) + '<g transform="translate(0 3)">' + catSit() + '</g>' + '<g transform="translate(11.5 -4.5) scale(.43)">' + ART.crown() + '</g>' + SP(4, 8, 2.6, G) + SP(36, 9, 2.2, GL) + SP(36, 31, 2, W); },
    // ★2026-10-30 季節の シール（SEASONS の 期間だけ ふくろから 出る）
    hw_kabocha: function () { return PA("M20 9 Q21 4 25 4", null, "#15803d", 2.4) + E(13, 23, 8, 12, "#fb923c", "#c2410c") + E(27, 23, 8, 12, "#fb923c", "#c2410c") + E(20, 23, 8.5, 12.5, "#f97316", "#c2410c") + PA("M13 19 l4 -3 l1 5z M27 19 l-4 -3 l-1 5z", "#422006") + PA("M12 27 Q20 34 28 27 L25 28 L23 26 L20 29 L17 26 L15 28z", "#422006") + shine(11, 17); },
    hw_obake: function () { return PA("M9 34 V18 Q9 6 20 6 Q31 6 31 18 V34 L27 30 L23.5 34 L20 30 L16.5 34 L13 30z", W, "#a8a2b8", 1.6) + E(15.5, 18, 2, 2.8, K) + E(24.5, 18, 2, 2.8, K) + E(20, 25, 2.4, 2, K) + blush(12.5, 27.5, 22) + SP(34, 8, 2.4, PLL); },
    hw_koumori: function () { return PA("M20 18 Q14 10 3 13 Q7 16 6 21 Q10 18 13 22 Q15 18 20 24 Q25 18 27 22 Q30 18 34 21 Q33 16 37 13 Q26 10 20 18z", K, P, 1) + C(20, 19, 5, K) + PA("M16.5 15 L17 11 L19 14z M23.5 15 L23 11 L21 14z", K) + C(18.2, 19, 1, G) + C(21.8, 19, 1, G) + C(32, 31, 4.5, GL) ; },
    hw_ame: function () { return PA("M6 20 L1 14 L2 26z M34 20 L39 14 L38 26z", PK, "#db2777", 1.2) + C(20, 20, 11, "#fb923c", "#c2410c", 1.6) + PA("M12 14 Q20 20 12 27 M20 9 Q26 20 20 31 M28 14 Q20 20 28 27", null, W, 2.2) + shine(15, 14); },
    hw_majoneko: function () { return '<g transform="translate(0 4)">' + catSit() + '</g>' + '<g transform="translate(9 -8) scale(.55)">' + ART.majo_hat() + '</g>' + '<g transform="translate(25 22) scale(.35)">' + ART.hw_kabocha() + '</g>'; },
    hw_yoru: function () { return C(20, 20, 18, "#312e81") + C(25, 14, 8, GL, "#f59e0b", 1) + '<g transform="translate(2 18) scale(.45)">' + ART.hw_koumori() + '</g>' + '<g transform="translate(18 22) scale(.42)">' + ART.hw_kabocha() + '</g>' + SP(8, 9, 2.2, W) + SP(33, 31, 2, PLL); },
    wt_yukidaruma: function () { return C(20, 27, 10, W, "#93c5fd", 1.6) + C(20, 13, 7, W, "#93c5fd", 1.6) + C(17.6, 12, 1.1, K) + C(22.4, 12, 1.1, K) + PA("M20 14 L25 15.5 L20 16z", "#f97316") + PA("M13 19 Q20 22 27 19 L27 21.5 Q20 24.5 13 21.5z", "#ef4444") + C(20, 25, 1.2, K) + C(20, 29, 1.2, K) + PA("M14 7 h12 l-2 -4 h-8z", K); },
    wt_tree: function () { return PA("M20 3 L31 17 H25 L33 27 H7 L15 17 H9z", "#16a34a", "#14532d", 1.2) + PA("M17 27 h6 v7 h-6z", "#92400e") + S5(20, 5, 4, G, "#d97706") + C(15, 21, 1.6, "#ef4444") + C(24, 23, 1.6, GL) + C(20, 15, 1.6, PK) + C(26, 18, 1.4, "#60a5fa"); },
    wt_present: function () { return PA("M7 17 h26 v17 h-26z", "#ef4444", "#991b1b", 1.4) + PA("M5 12 h30 v6 h-30z", "#f87171", "#991b1b", 1.4) + PA("M18 12 h4 v22 h-4z", GL) + PA("M20 12 Q12 3 9 8 Q10 12 20 12 Q28 3 31 8 Q30 12 20 12", GL, "#d97706", 1.2) + SP(34, 6, 2.4, W); },
    wt_tebukuro: function () { return PA("M9 34 V18 Q9 10 16 10 Q22 10 22 16 V20 L26 17 Q29 16 29 19 L24 26 V34z", "#a78bfa", P, 1.5) + PA("M9 30 h15 v4 h-15z", W, P, 1) + C(15, 18, 1.4, W) + C(19, 23, 1.4, W) + SP(32, 8, 3, "#bae6fd") + SP(6, 8, 2, "#bae6fd"); },
    ny_kagami: function () { return E(20, 31, 14, 4, "#d97706", "#92400e") + E(20, 25, 12, 6, W, "#d6d3d1", 1.4) + E(20, 17, 9, 5, W, "#d6d3d1", 1.4) + C(20, 10, 4.5, "#f97316", "#c2410c", 1.2) + PA("M20 6 q2 -3 4 -2", null, "#15803d", 1.8); },
    ny_tako: function () { return PA("M20 3 L34 15 L20 30 L6 15z", "#fef3c7", "#b45309", 1.6) + PA("M20 3 V30 M6 15 H34", null, "#b45309", 1) + C(20, 15, 4, "#ef4444") + PA("M20 30 Q16 33 20 35 Q24 37 20 39", null, "#ef4444", 1.6); },
    ny_daruma: function () { return E(20, 22, 14, 15, "#ef4444", "#991b1b", 0) + E(20, 18, 8, 7, "#fef3c7") + C(16.8, 17.5, 1.8, W, K, 1) + C(23.2, 17.5, 1.8, W, K, 1) + C(16.8, 17.5, .8, K) + PA("M17 21.5 Q20 23 23 21.5", null, K, 1.2) + PA("M13 30 Q20 34 27 30", null, G, 2); },
    // ★2026-12-26 🗾 日本一周ビンゴの 特産シール（げんてい。js/tabi-bingo.js）
    tb_kinpaku: function () { return '<rect x="7" y="9" width="24" height="24" rx="1.5" fill="#fef9c3" stroke="#a16207" stroke-width="1" transform="rotate(-8 19 21)"/>' + PA("M10 8 L33 11 Q31 20 33 30 L24 32 Q17 29 9 31 Q11 20 10 8z", G, "#b45309", 1.4) + PA("M14 13 L22 14 M14 18 Q20 16 28 19 M15 25 Q22 23 28 26", null, GL, 1.6) + SP(32, 8, 4, W) + SP(8, 33, 3, GL) + shine(16, 15); },
    tb_tulip: function () { return PA("M20 20 V37", null, "#15803d", 2.6) + PA("M20 36 Q8 34 7 21 Q17 24 20 36z M20 36 Q32 34 33 21 Q23 24 20 36z", "#4ade80", "#15803d") + PA("M10 6 L15.5 10 L20 3 L24.5 10 L30 6 Q32 22 20 22 Q8 22 10 6z", "#fb7185", "#be123c", 1.5) + PA("M15.5 10 Q14 17 17 21 M24.5 10 Q26 17 23 21", null, "#be123c", 1.1) + shine(13.5, 12); },
    tb_kome: function () { return PA("M6 21 Q8 8 20 7 Q32 8 34 21z", W, "#94a3b8", 1.5) + PA("M12 14 l1.6 1 M18 11 l1.8 .4 M24 13 l1.6 -.8 M16 17 l1.8 -.4 M23 18 l1.6 .8 M28 16 l1 1", null, "#cbd5e1", 1.6) + PA("M4 21 H36 Q35 34 25 35 H15 Q5 34 4 21z", "#ef4444", "#7f1d1d", 1.5) + PA("M7 26 Q20 30 33 26", null, "#fecaca", 1.6) + PA("M15 4 q-2 -2 0 -3.4 M21 4 q-2 -2 0 -3.4", null, "#94a3b8", 1.3); },
    tb_megane: function () { return PA("M3 14 L1.5 11 M37 14 L38.5 11", null, "#7c2d12", 2.4) + '<rect x="3" y="13" width="15" height="13" rx="6" fill="#bae6fd" stroke="#9a3412" stroke-width="2.8"/><rect x="22" y="13" width="15" height="13" rx="6" fill="#bae6fd" stroke="#9a3412" stroke-width="2.8"/>' + PA("M18 18 Q20 15 22 18", null, "#9a3412", 2.6) + PA("M7 19 l3.5 -3 M26 19 l3.5 -3", null, W, 1.8) + SP(33, 31, 3, G) + SP(8, 7, 2.4, PLL); },
    tb_washi: function () { return PA("M20 3 V8 M14 8 H26", null, K, 2) + E(20, 21, 12.5, 12.5, "#fff7ed", "#c2410c") + PA("M9.5 15 H30.5 M7.6 21 H32.4 M9.5 27 H30.5", null, "#fdba74", 1.3) + PA("M14 33.5 H26", null, K, 2.4) + PA("M20 34 V38", null, "#dc2626", 2) + PA("M20 15 q3 -3 4 0 q3 1 0 3 q0 4 -4 2 q-4 2 -4 -2 q-3 -2 0 -3 q1 -3 4 0z", "#f9a8d4", "#db2777", 1) + C(20, 17.6, 1.2, G); },
    tb_lettuce: function () { return PA("M20 5 Q26 2 29 7 Q36 8 34 15 Q39 21 34 26 Q34 34 26 33 Q20 38 14 33 Q6 34 6 26 Q1 21 6 15 Q4 8 11 7 Q14 2 20 5z", "#86efac", "#15803d", 1.5) + PA("M20 11 Q26 8 28 14 Q32 20 27 25 Q22 31 15 27 Q9 23 11 16 Q14 9 20 11z", "#bbf7d0", "#22c55e", 1.3) + PA("M20 32 Q18 22 21 14 M20 26 Q14 23 12 18 M20 23 Q26 21 28 17", null, "#f0fdf4", 1.8) + shine(12, 11); },
    tb_maneki: function () { return PA("M10 37 Q7 24 14 20 H26 Q33 24 30 37z", W, "#78716c", 1.4) + PA("M27 23 Q34 20 32 9 Q28 6 26.5 10 Q28 16 25 21z", W, "#78716c", 1.4) + PA("M10 11 L10 2.5 L16 6z M27 11 L27 2.5 L21 6z", W, "#78716c", 1.3) + PA("M11 9 L11.4 5 L14 7z M26 9 L25.6 5 L23 7z", PKL) + E(18.5, 13.5, 10, 8.6, W, "#78716c") + PA("M20 5.2 Q26 5 28 11 Q23 11 20 5.2z", "#f59e0b") + PA("M14.5 12.5 q1.4 -1.6 2.8 0 M20.5 12.5 q1.4 -1.6 2.8 0", null, K, 1.4) + PA("M17.6 15.4 h2.4 l-1.2 1.3z", PK) + PA("M16 18 q1.4 1.2 2.8 -.4 q1.4 1.6 2.8 .4", null, K, 1) + PA("M12 22 Q19 25.6 26 22", null, "#dc2626", 2.4) + C(19, 24.6, 1.9, G, "#b45309", 1) + E(18.5, 31, 4.6, 5.6, G, "#b45309") + PA("M18.5 27.8 V34", null, "#b45309", 1.3); },
    tb_ocha: function () { return PA("M9 14 H29 L27 33 Q26.6 36 23 36 H15 Q11.4 36 11 33z", "#0e7490", "#164e63", 1.5) + E(19, 14, 10, 3.6, "#a3e635", "#164e63") + PA("M11 22 Q19 25 28 22", null, "#a5f3fc", 1.6) + PA("M15 8 q-2 -2.4 0 -5 M21 8 q-2 -2.4 0 -5", null, "#94a3b8", 1.5) + PA("M28 11 Q27 3 36 3 Q37 11 28 11z M29 12 Q36 10 39 17 Q31 19 29 12z", "#4ade80", "#15803d", 1.2) + PA("M28.5 11 L34 5 M29.5 12.5 L36 15.5", null, "#15803d", .9); },
    tb_budou: function () { var o = PA("M20 9 Q20 4 25 2", null, "#78350f", 2.4) + PA("M20 8 Q10 1 6 8 Q9 13 19 10z", "#4ade80", "#15803d", 1.2); [[11, 14], [20, 14], [29, 14], [15.5, 21], [24.5, 21], [20, 28], [12, 21.5], [28, 21.5], [16, 28], [24, 28], [20, 34]].forEach(function (p) { o += C(p[0], p[1], 5, "#8b5cf6", "#5b21b6", 1.1) + C(p[0] - 1.6, p[1] - 1.7, 1.1, "#ddd6fe"); }); return o; },
    ny_hinode: function () { return PA("M0 30 Q10 22 20 26 Q30 30 40 22 V40 H0z", "#60a5fa") + C(20, 24, 9, "#f97316") + PA("M20 9 v-5 M9 13 l-3 -3 M31 13 l3 -3 M5 22 h-4 M35 22 h4", null, "#f59e0b", 2) + PA("M0 30 Q10 22 20 26 Q30 30 40 22 V40 H0z", "rgba(59,130,246,.85)"); },
    qs_hatena: function () { return '<rect x="5" y="5" width="30" height="30" rx="8" fill="#ede9fe" stroke="' + P + '" stroke-width="2"/><text x="20" y="29" font-size="22" font-weight="900" text-anchor="middle" fill="' + P + '" font-family="\'Zen Maru Gothic\',sans-serif">？</text>' + SP(33, 6, 2.4, PK); },
    rainbow_ar: function () { return PA("M2.5 24 A17.5 17.5 0 0 1 37.5 24", null, PK, 1.8) + PA("M4.3 24 A15.7 15.7 0 0 1 35.7 24", null, G, 1.8) + PA("M2.5 24 A17.5 17.5 0 0 0 37.5 24", null, PL, 1.8) + PA("M4.3 24 A15.7 15.7 0 0 0 35.7 24", null, "#7dd3fc", 1.8) + SP(20, 4, 3, W) + SP(4, 9, 2.6, G) + SP(36, 9, 2.6, G) + SP(5, 36, 2.4, PK) + SP(35, 36, 2.4, PL); }
  };
  var NAMES = {
    h_purple: ["むらさきの ハート", 1], h_pink: ["ピンクの ハート", 1], h_black: ["くろい ハート", 1], h_lav: ["ふたえの ハート", 1], s_gold: ["きんの ほし", 1], s_purple: ["むらさきの ほし", 1], spark: ["キラキラ", 1],
    cloud: ["くもさん", 1], drop: ["しずく", 1], note: ["おんぷ", 1], flower: ["おはな", 1], clover: ["よつばの クローバー", 1], donut: ["ドーナツ", 1], cherry: ["さくらんぼ", 1], berry: ["いちご", 1],
    t_sugoi: ["「すごい！」", 1], t_yatta: ["「やったね」", 1], t_daisuki: ["「だいすき」", 1],
    rb_purple: ["むらさきの リボン", 2, "head"], rb_black: ["くろい リボン", 2, "head"], rb_pink: ["ピンクの リボン", 2, "head"], moon: ["みかづき", 2], rainbow: ["にじ", 2], butterfly: ["ちょうちょ", 2], ice: ["アイスクリーム", 2], paw: ["にくきゅう", 2],
    cat_face: ["くろねこの かお", 2], glasses: ["まるめがね", 2, "face"], bowtie: ["ちょうネクタイ", 2, "body"], halo: ["てんしの わっか", 2, "head"], pearls: ["パールの ネックレス", 2, "body"], puppy_face: ["しろい こいぬの かお", 2], orca_tail: ["シャチの しっぽ", 2], hearts_ar: ["ハートの まわり", 2, "around"],
    cat_sit: ["おすわり くろねこ", 3], cat_walk: ["おさんぽ くろねこ", 3], orca_jump: ["ジャンプする シャチ", 3], orca_face: ["シャチの かお", 3], puppy_sit: ["おすわり こいぬ", 3], crown: ["おうかん", 3, "head"], cat_ears: ["ねこみみ", 3, "head"],
    scarf: ["むらさきの マフラー", 3, "body"], spark_fr: ["キラキラの まわり", 3, "around"], gem: ["ほうせき", 3], shoot: ["ながれぼし", 3], star_shades: ["ほしの サングラス", 3, "face"], mona: ["モナちゃん", 3],
    cat_back: ["つきを 見る くろねこ", 2], cat_stretch: ["のびーる くろねこ", 2], cat_sleep: ["すやすや くろねこ", 2],
    beret_pk: ["ピンクの ベレーぼう", 2, "head"], beret_bk: ["くろい ベレーぼう", 2, "head"], bell: ["すずの くびわ", 2, "body"], hoppe: ["ほっぺの ハート", 2, "face"],
    cat_back_w: ["つきを 見る しろねこ", 3], cat_stretch_w: ["のびーる しろねこ", 3], cat_sleep_w: ["すやすや しろねこ", 3],
    majo_hat: ["まじょの ぼうし", 3, "head"], cape: ["まほうの ケープ", 3, "body"], sailor: ["セーラーの えり", 3, "body"], ashiato: ["あしあとの まわり", 3, "around"],
    cat_back_g: ["つきを 見る きんいろ ねこ", 4], cat_stretch_g: ["のびーる きんいろ ねこ", 4], cat_sleep_g: ["すやすや きんいろ ねこ", 4],
    cat_moon: ["月と くろねこ", 4], tiara: ["ティアラ", 4, "head"], wings: ["てんしの はね", 4, "around"], rainbow_ar: ["にじの オーラ", 4, "around"],
    m_jougi: ["さんかくじょうぎ", 2], m_tokei: ["めざまし どけい", 2], m_kazuneko: ["わりざん ねこ", 3],
    k_fude: ["ふで", 2], k_hon: ["ひらいた 本", 2], k_kanji: ["かんじ ふだ", 3],
    r_flask: ["フラスコ", 2], r_mushi: ["むしめがね", 2], r_saturn: ["わっかの ほし", 3],
    s_chikyu: ["ちきゅうぎ", 2], s_hoi: ["ほうい じしん", 2], s_takara: ["たからの ちず", 3],
    e_abc: ["ABC ブロック", 2], e_hi: ["Hi! ふきだし", 2], e_aplus: ["A+ スター", 3],
    qs_hatena: ["はてな シール（もんだい）", 1],
    hw_kabocha: ["かぼちゃ ランタン", 1], hw_obake: ["おばけちゃん", 1], hw_koumori: ["こうもり", 2], hw_ame: ["ハロウィンの あめ", 1], hw_majoneko: ["まじょの くろねこ", 3], hw_yoru: ["ハロウィンの 夜", 4],
    wt_yukidaruma: ["ゆきだるま", 1], wt_tree: ["キラキラの 木", 2], wt_present: ["プレゼント", 1], wt_tebukuro: ["てぶくろ", 1],
    ny_kagami: ["かがみもち", 1], ny_tako: ["たこあげ", 2], ny_daruma: ["だるま", 2], ny_hinode: ["はつひので", 3],
    kp_moon: ["つきよの クロぽん", 4], kp_majo: ["まほうつかい クロぽん", 4], kp_angel: ["てんしの クロぽん", 4], kp_king: ["おうさまの クロぽん", 4],
    tb_kinpaku: ["石川の 金ぱく", 3], tb_tulip: ["富山の チューリップ", 3], tb_kome: ["新潟の お米", 3], tb_megane: ["福井の めがね", 3], tb_washi: ["岐阜の 和紙 ちょうちん", 3],
    tb_lettuce: ["長野の レタス", 3], tb_maneki: ["愛知の まねきねこ", 3], tb_ocha: ["静岡の お茶", 3], tb_budou: ["山梨の ぶどう", 3]
  };
  // げんてい シール（ふくろ・券・ミッションからは 出ない）
  // ★2026-10-30（保護者：季節の イベント）季節の シール。期間（MM-DD）の 間だけ ふくろから 出る（SEASON_RATE の かくりつ）。期間の 外は 出ない（券でも えらべない）
  var SEASONS = [
    { id: "halloween", n: "ハロウィン", icon: "🎃", from: "10-15", to: "11-10", ids: ["hw_kabocha", "hw_obake", "hw_koumori", "hw_ame", "hw_majoneko", "hw_yoru"] },
    { id: "winter", n: "クリスマス・冬", icon: "🎄", from: "12-01", to: "12-26", ids: ["wt_yukidaruma", "wt_tree", "wt_present", "wt_tebukuro"] },
    { id: "newyear", n: "お正月", icon: "🎍", from: "12-27", to: "01-15", ids: ["ny_kagami", "ny_tako", "ny_daruma", "ny_hinode"] }
  ];
  var SEASON_RATE = 0.35, SEASON_OF = {};
  SEASONS.forEach(function (z) { z.ids.forEach(function (id) { SEASON_OF[id] = z; }); });
  function mmdd() { var x = new Date(window.currentServerTime || Date.now()); return ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  function inSeason(z) { var t = mmdd(); return z.from <= z.to ? (z.from <= t && t <= z.to) : (t >= z.from || t <= z.to); }
  function seasonNow() { return SEASONS.filter(inSeason)[0] || null; }
  function offSeason(id) { var z = SEASON_OF[id]; return !!z && !inSeason(z); }
  window.stickerSeasonNow = function () { var z = seasonNow(); return z ? { id: z.id, n: z.n, icon: z.icon, to: z.to } : null; };
  var LIMITED = { kp_moon: "🐱 なかよし度 25", kp_majo: "🐱 なかよし度 50", kp_angel: "🐱 なかよし度 75", kp_king: "🐱 なかよし度 100" };
  Object.keys(NAMES).forEach(function (id) { if (id.indexOf("tb_") === 0) LIMITED[id] = "🗾 日本一周ビンゴ"; }); // ★2026-12-26
  // ★2026-10-22 問題シール：はてな シールを はって もんだいに 正解すると キラキラに かわる
  function qsKiraSvg(px) { return '<svg viewBox="0 0 40 40" width="' + px + '" height="' + px + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="キラキラ はてな"><rect x="5" y="5" width="30" height="30" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="20" y="29" font-size="22" font-weight="900" text-anchor="middle" fill="#d97706" font-family="\'Zen Maru Gothic\',sans-serif">！</text>' + SP(6, 6, 3.4, G) + SP(34, 7, 2.6, PK) + SP(34, 34, 3, PL) + SP(5, 33, 2.2, G) + '</svg>'; }
  // ★2026-10-22（保護者：シール集めの 楽しさを 問題に）教科シリーズ：その 教科の ステージで もらった ふくろから 出やすい
  var SERIES = { m_jougi: "算数", m_tokei: "算数", m_kazuneko: "算数", k_fude: "国語", k_hon: "国語", k_kanji: "国語", r_flask: "理科", r_mushi: "理科", r_saturn: "理科", s_chikyu: "社会", s_hoi: "社会", s_takara: "社会", e_abc: "英語", e_hi: "英語", e_aplus: "英語" };
  var SERIES_ICON = { "算数": "📐", "国語": "📖", "理科": "🔬", "社会": "🗺", "英語": "🔤" };
  function subjOf(stageId) { var s = String(stageId || "").split("/")[0]; if (s === "外国語") s = "英語"; return SERIES_ICON[s] ? s : ""; }
  var LIST = Object.keys(NAMES).map(function (id) { return { id: id, name: NAMES[id][0], r: NAMES[id][1], wear: NAMES[id][2] || null, art: ART[id] }; });
  var BY = {}; LIST.forEach(function (s) { BY[s.id] = s; });
  // ★2026-10-16：はる ページの 背景。はじめの 3つは 無料、ほかは Q で 買う（1回 買えば ずっと 使える）
  var PAGE_N = 5, PAGE_IDX = [0, 1, 2, 3, 4];
  var BG_COST = 10; // ★2026-10-17：30Q → 10Q（保護者）
  var BGS = [
    { id: "yume", n: "ゆめ", free: 1, css: "radial-gradient(#ddd6fe 1.4px,transparent 1.6px) 0 0/18px 18px,#faf5ff" },
    { id: "yozora", n: "よぞら", free: 1, css: "radial-gradient(#fde68a 1px,transparent 1.3px) 6px 9px/34px 34px,radial-gradient(#fff 1px,transparent 1.2px) 20px 24px/46px 46px,linear-gradient(170deg,#1f1b2e,#4c1d95)" },
    { id: "shima", n: "しましま", free: 1, css: "repeating-linear-gradient(135deg,#fdf2f8 0 14px,#fff 14px 28px)" },
    { id: "cream", n: "クリーム", free: 1, css: "radial-gradient(#fcd34d 1.6px,transparent 2px) 0 0/22px 22px,radial-gradient(#fdba74 1.2px,transparent 1.6px) 11px 11px/22px 22px,#fffbeb" },
    { id: "mint", n: "ミント", free: 1, css: "repeating-linear-gradient(0deg,rgba(45,212,191,.18) 0 2px,transparent 2px 24px),repeating-linear-gradient(90deg,rgba(45,212,191,.18) 0 2px,transparent 2px 24px),#f0fdfa" },
    { id: "umi", n: "うみ", css: "radial-gradient(circle at 20% 110%,rgba(255,255,255,.55) 0 7px,transparent 8px) 0 0/58px 38px,linear-gradient(180deg,#bae6fd 0%,#38bdf8 55%,#0369a1 100%)" },
    { id: "sakura", n: "さくら", css: "radial-gradient(#fbcfe8 3px,transparent 3.5px) 0 0/30px 30px,radial-gradient(#f9a8d4 2px,transparent 2.5px) 15px 15px/30px 30px,#fff1f2" },
    { id: "mori", n: "もり", css: "radial-gradient(#bbf7d0 6px,transparent 7px) 0 0/36px 36px,linear-gradient(180deg,#dcfce7,#86efac)" },
    { id: "niji", n: "にじ", css: "linear-gradient(180deg,#fecaca,#fed7aa,#fef08a,#bbf7d0,#bfdbfe,#ddd6fe)" },
    { id: "yuki", n: "ゆきの よる", css: "radial-gradient(#fff 1.6px,transparent 2px) 0 0/22px 22px,radial-gradient(#e0f2fe 1px,transparent 1.4px) 11px 11px/22px 22px,linear-gradient(180deg,#1e3a8a,#312e81)" },
    // ★2026-11-03（保護者）季節の 背景：その 季節の 期間だけ ただで もらえる（もらったら ずっと 使える）。期間の 外は もらえない
    { id: "halloween", n: "ハロウィン", season: "halloween", css: "url('data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2796%27 height=%2796%27 viewBox=%270 0 96 96%27%3E%3Ccircle cx=%2778%27 cy=%2716%27 r=%279%27 fill=%27%23fef3c7%27/%3E%3Ccircle cx=%2782%27 cy=%2713%27 r=%278%27 fill=%27%233b0764%27/%3E%3Cellipse cx=%2724%27 cy=%2770%27 rx=%2713%27 ry=%2710%27 fill=%27%23f97316%27 stroke=%27%239a3412%27 stroke-width=%271.5%27/%3E%3Cpath d=%27M16 64 q-2 6 0 12 M32 64 q2 6 0 12 M24 60 v20%27 stroke=%27%23c2410c%27 stroke-width=%271.2%27 fill=%27none%27/%3E%3Crect x=%2722%27 y=%2756%27 width=%274%27 height=%275%27 rx=%271%27 fill=%27%2365a30d%27/%3E%3Cpath d=%27M18 68 l3 -3 l3 3z M27 68 l3 -3 l3 3z%27 fill=%27%231f1b2e%27/%3E%3Cpath d=%27M18 73 q6 4 12 0%27 stroke=%27%231f1b2e%27 stroke-width=%271.6%27 fill=%27none%27/%3E%3Cpath d=%27M50 36 q6 -6 10 0 q4 -6 10 0 q-3 -1 -5 3 q-5 -4 -10 0 q-2 -4 -5 -3z%27 fill=%27%231f1b2e%27/%3E%3Ccircle cx=%2710%27 cy=%2720%27 r=%271.3%27 fill=%27%23fde68a%27/%3E%3Ccircle cx=%2760%27 cy=%2786%27 r=%271.1%27 fill=%27%23fde68a%27/%3E%3Ccircle cx=%2788%27 cy=%2760%27 r=%271.3%27 fill=%27%23fde68a%27/%3E%3Cpath d=%27M66 64 q0 -10 8 -10 q8 0 8 10 v10 l-3 -2 l-3 3 l-2 -3 l-3 3 l-2 -3 l-3 2z%27 fill=%27%23f5f3ff%27 opacity=%27.9%27/%3E%3Ccircle cx=%2771%27 cy=%2762%27 r=%271.3%27 fill=%27%231f1b2e%27/%3E%3Ccircle cx=%2777%27 cy=%2762%27 r=%271.3%27 fill=%27%231f1b2e%27/%3E%3C/svg%3E') 0 0/96px 96px,linear-gradient(180deg,#1e1b4b 0%,#4c1d95 55%,#9a3412 100%)" },
    { id: "xmas", n: "クリスマス", season: "winter", css: "url('data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2796%27 height=%2796%27 viewBox=%270 0 96 96%27%3E%3Cpath d=%27M22 20 l12 18 h-6 l10 14 h-7 l11 15 h-40 l11 -15 h-7 l10 -14 h-6z%27 fill=%27%2315803d%27 stroke=%27%2314532d%27 stroke-width=%271.2%27/%3E%3Crect x=%2719%27 y=%2767%27 width=%276%27 height=%277%27 fill=%27%2392400e%27/%3E%3Cpath d=%27M22 14 l1.6 3.4 l3.6 .4 l-2.7 2.4 l.8 3.6 l-3.3 -1.9 l-3.3 1.9 l.8 -3.6 l-2.7 -2.4 l3.6 -.4z%27 fill=%27%23facc15%27/%3E%3Ccircle cx=%2717%27 cy=%2745%27 r=%272%27 fill=%27%23ef4444%27/%3E%3Ccircle cx=%2729%27 cy=%2755%27 r=%272%27 fill=%27%23facc15%27/%3E%3Ccircle cx=%2714%27 cy=%2760%27 r=%272%27 fill=%27%2360a5fa%27/%3E%3Crect x=%2762%27 y=%2760%27 width=%2718%27 height=%2716%27 rx=%272%27 fill=%27%23ef4444%27/%3E%3Crect x=%2769%27 y=%2760%27 width=%274%27 height=%2716%27 fill=%27%23facc15%27/%3E%3Cpath d=%27M71 60 q-6 -7 -8 -1 q2 3 8 1 q6 2 8 -1 q-2 -6 -8 1z%27 fill=%27%23facc15%27/%3E%3Cg stroke=%27%23fff%27 stroke-width=%271.4%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M72 18 v14 M65 25 h14 M67 20 l10 10 M77 20 l-10 10%27/%3E%3C/g%3E%3Ccircle cx=%2750%27 cy=%2740%27 r=%271.6%27 fill=%27%23fff%27/%3E%3Ccircle cx=%2788%27 cy=%2748%27 r=%271.4%27 fill=%27%23fff%27/%3E%3Ccircle cx=%2744%27 cy=%2786%27 r=%271.6%27 fill=%27%23fff%27/%3E%3Ccircle cx=%278%27 cy=%2788%27 r=%271.2%27 fill=%27%23fff%27/%3E%3C/svg%3E') 0 0/96px 96px,radial-gradient(#fff 1.4px,transparent 1.8px) 12px 30px/32px 32px,linear-gradient(180deg,#1e3a8a 0%,#164e63 60%,#14532d 100%)" },
    { id: "ichigo", n: "いちごチェック", css: "repeating-linear-gradient(0deg,rgba(244,114,182,.35) 0 16px,transparent 16px 32px),repeating-linear-gradient(90deg,rgba(244,114,182,.35) 0 16px,#fff 16px 32px)" }
  ];
  var BGBY = {}; BGS.forEach(function (b) { BGBY[b.id] = b; });
  function bgSeason(b) { for (var i = 0; i < SEASONS.length; i++) if (SEASONS[i].id === b.season) return SEASONS[i]; return null; }
  var SLOTS = [["head", "あたま"], ["face", "かお"], ["body", "からだ"], ["around", "まわり"]];
  // ★2026-10-17：✨ 進化したお宝（★5、js/evolved-treasure.js）だけ きせかえに 使える。身に つけても へらない。
  //   id は "ev_" ＋ 進化したお宝の id（x01〜x10）。絵は ここで 描いた SVG に、進化の 光（evoGlow）を かさねる
  function evoGlow() { return SP(36, 4, 2.6, "#f0abfc") + SP(3, 36, 2.2, "#f0abfc") + C(37, 37, 1.1, GL) + C(3, 3, 1.1, GL); }
  var TREASURE_WEAR = {
    ev_x01: { t: "x01", slot: "head", art: function () { return evoGlow() + E(20, 30, 15, 4, K, P) + PA("M11 30 V12 Q11 9 14 9 H26 Q29 9 29 12 V30z", K, P, 1.2) + PA("M11 24 H29 V28 H11z", PL) + H(25, 26, 2.2, PK) + SP(31, 8, 2.4, PLL); } },
    ev_x02: { t: "x02", slot: "head", art: function () { return evoGlow() + PA("M20 22 L5 11 Q2 22 5 31z M20 22 L35 11 Q38 22 35 31z", W, G, 1.6) + PA("M20 22 L14 37 L19 33z M20 22 L26 37 L21 33z", GL, G, 1.2) + C(20, 22, 4.6, G, "#d97706") + SP(20, 22, 2.4, W) + SP(6, 8, 2.2, GL) + SP(34, 8, 2.2, GL); } },
    ev_x03: { t: "x03", slot: "head", art: function () { return evoGlow() + PA("M14 34 L20 4 L26 34z", "#fdf4ff", "#c084fc", 1.4) + PA("M15.5 28 L24 25 M16.8 21 L23 18.5 M18 14 L22 12.5", null, "#e879f9", 1.6) + SP(28, 9, 2.6, PKL) + SP(11, 14, 2, PLL); } },
    ev_x04: { t: "x04", slot: "head", art: function () { return evoGlow() + PA("M13 35 L20 2 L27 35z", G, "#b45309", 1.5) + PA("M14.5 29 L25 25.5 M15.8 22 L24 19 M17.2 15 L22.6 13", null, "#b45309", 1.4) + PA("M17 33 l3 -5 l3 5 l-3 3z", "#a78bfa", P, 1) + SP(29, 7, 3, W) + SP(9, 12, 2.4, GL) + SP(31, 22, 1.8, GL); } },
    ev_x05: { t: "x05", slot: "face", art: function () { return evoGlow() + '<rect x="3" y="14" width="14" height="11" rx="3" fill="rgba(224,231,255,.35)" stroke="#1e1b4b" stroke-width="2.6"/><rect x="23" y="14" width="14" height="11" rx="3" fill="rgba(224,231,255,.35)" stroke="#1e1b4b" stroke-width="2.6"/>' + PA("M17 18 q3 -2 6 0", null, "#1e1b4b", 2.4) + PA("M6 17 l3 -1.6 M26 17 l3 -1.6", null, W, 1.4) + SP(37, 11, 2, G); } },
    ev_x06: { t: "x06", slot: "body", art: function () { return evoGlow() + PA("M10 2 L18 20 L22 20 L30 2 L24 2 L20 12 L16 2z", "#ef4444", "#991b1b", 1) + PA("M17 2 L20 9 L23 2", "#2563eb") + C(20, 27, 9, G, "#b45309", 1.6) + C(20, 27, 6, GL, "#d97706", 1) + S5(20, 27.5, 4.4, G, "#b45309") + SP(29, 21, 2, W); } },
    ev_x07: { t: "x07", slot: "body", art: function () { return evoGlow() + PA("M12 3 Q20 10 28 3", null, "#f59e0b", 1.8) + PA("M14 12 Q14 8 20 8 Q26 8 26 12 V31 Q26 34 23 34 H17 Q14 34 14 31z", "#dc2626", "#7f1d1d", 1.3) + PA("M14 15 H26", null, GL, 1.6) + '<text x="20" y="27" font-size="8" font-weight="900" text-anchor="middle" fill="' + GL + '">ごう</text>' + PA("M18 8 L20 3 L22 8", null, "#f59e0b", 1.6); } },
    ev_x08: { t: "x08", slot: "around", art: function () { return evoGlow() + S5(5, 7, 3.6, G) + S5(35, 9, 3, GL) + S5(4, 30, 2.8, GL) + S5(36, 31, 3.6, G) + S5(20, 3, 2.2, G) + C(12, 36, 1, GL) + C(29, 4, 1, GL); } },
    ev_x09: { t: "x09", slot: "around", art: function () { function cr(x, y, k, c) { return PA("M" + x + " " + (y - k) + " l" + (k * .6) + " " + k + " l" + (-k * .6) + " " + k + " l" + (-k * .6) + " " + (-k) + "z", c, "#0e7490", .8); } return evoGlow() + cr(5, 9, 4, "#a5f3fc") + cr(35, 10, 3.4, "#c4b5fd") + cr(4, 30, 3, "#c4b5fd") + cr(36, 30, 4, "#a5f3fc") + SP(20, 3, 2.2, W) + SP(20, 37, 2, "#a5f3fc"); } },
    ev_x10: { t: "x10", slot: "around", art: function () { return evoGlow() + E(5, 8, 3.4, 2.6, "#f87171") + E(35, 8, 3, 2.4, "#60a5fa") + E(4, 31, 3, 2.4, "#4ade80") + E(36, 31, 3.4, 2.6, G) + E(20, 3, 2.4, 1.8, "#c084fc") + C(9, 12, 1, "#f87171") + C(31, 12, 1, "#60a5fa") + C(31, 35, 1, G); } }
  };
  function treasureOwned(xid) { return window.evolvedOwned ? window.evolvedOwned(xid) : false; }
  function treasureName(xid) { var l = window.EVOLVED_TREASURES || []; for (var i = 0; i < l.length; i++) if (l[i].id === xid) return l[i].name; return "進化したお宝"; }
  function trSvg(id, px) { var t = TREASURE_WEAR[id]; return t ? '<svg viewBox="0 0 40 40" width="' + px + '" height="' + px + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + treasureName(t.t) + '">' + t.art() + '</svg>' : ""; }
  var TF = { head: "translate(19 -1) scale(.55)", face: "translate(15.6 21.5) scale(.72)", body: "translate(18 41) scale(.6)", around: "scale(1.6)" };
  function svg(id, px) { var s = BY[id]; return s ? '<svg viewBox="0 0 40 40" width="' + (px || 40) + '" height="' + (px || 40) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + s.name + '">' + s.art() + '</svg>' : ""; }

  /* ---------------- データ ---------------- */
  function sd() { return window.saveData || {}; }
  function ensure() {
    var d = sd();
    if (!d.stickers || typeof d.stickers !== "object") d.stickers = {};
    d.stickerPacks = Number(d.stickerPacks || 0);
    if (!Array.isArray(d.stickerPages)) d.stickerPages = [[], [], []];
    while (d.stickerPages.length < 3) d.stickerPages.push([]);
    // ★2026-10-17：シールは「背景ごと」に はる（stickerBoards{背景id:[...]}）。背景を かえると その背景の はり方に かわる。
    //   前の stickerPages（ページごと）は、はじめて 開いた ときに その ページの 背景の 台紙へ うつす（stickerPages は もう 書きかえない）
    if (!d.stickerBoards || typeof d.stickerBoards !== "object") {
      d.stickerBoards = {};
      var bgs0 = Array.isArray(d.stickerPageBg) ? d.stickerPageBg : ["yume", "yozora", "shima"];
      d.stickerPages.forEach(function (pg, i) {
        if (!Array.isArray(pg) || !pg.length) return;
        var id = bgs0[i] || ["yume", "yozora", "shima"][i], k = id === "photo" ? "photo:" + i : id;
        d.stickerBoards[k] = (d.stickerBoards[k] || []).concat(pg);
      });
    }
    if (!d.stickerWear || typeof d.stickerWear !== "object") d.stickerWear = {};
    if (!Array.isArray(d.stickerOut)) d.stickerOut = [];
    if (!Array.isArray(d.stickerSeen)) d.stickerSeen = [];
    if (!Array.isArray(d.stickerBgs)) d.stickerBgs = [];
    // ★2026-10-17：しゃしんは ページごとの 1まい → いくつでも のこす（"photo:<id>"）。前の "photo"（ページ i）は id＝i の しゃしんに なおす
    if (Array.isArray(d.stickerPageBg)) d.stickerPageBg.forEach(function (id, i) { if (id === "photo") d.stickerPageBg[i] = "photo:" + i; });
    if (d.stickerBoards) [0, 1, 2].forEach(function (i) { if (d.stickerBoards["photo" + i]) { d.stickerBoards["photo:" + i] = (d.stickerBoards["photo:" + i] || []).concat(d.stickerBoards["photo" + i]); delete d.stickerBoards["photo" + i]; } });
    if (!Array.isArray(d.stickerPageBg)) d.stickerPageBg = ["yume", "yozora", "shima"];
    // ★2026-11-03（保護者）ページを 3 → 5 に。4・5ページの はじめの 背景は 新しい ただの 背景（クリーム・ミント）
    while (d.stickerPageBg.length < PAGE_N) d.stickerPageBg.push(["yume", "yozora", "shima", "cream", "mint"][d.stickerPageBg.length]);
    var t = today();
    if (!d.stickerDay || d.stickerDay.d !== t) d.stickerDay = { d: t, k: {}, g: 0 };
    if (!d.stickerDay.k) d.stickerDay.k = {};
    return d;
  }
  function today() { var x = new Date(window.currentServerTime || Date.now()); return x.getFullYear() + "-" + (x.getMonth() + 1) + "-" + x.getDate(); }
  function log(msg) { try { if (window.syncWithGoogleSpreadsheet && window.saveData) window.syncWithGoogleSpreadsheet("LOG", { stage: "🎀シール帳", msg: msg }); } catch (e) {} }
  function save() { if (window.saveGame) window.saveGame(); }
  function hasBg(id) { var b = BGBY[id]; return !!b && (b.free || ensure().stickerBgs.indexOf(id) >= 0); }
  function pageBg(i) {
    var id = ensure().stickerPageBg[i];
    if (isPhoto(id)) { var ph = photoGet(pid(id)); if (ph) return { id: id, n: "しゃしん", css: photoCss(ph) }; return BGS[i]; }
    return BGBY[id] && hasBg(id) ? BGBY[id] : BGS[i];
  }
  // ★2026-10-17：じぶんで とった しゃしんを 背景に（10Q）。しゃしんは この たんまつの localStorage だけに おく
  //   （セーブ＝GAS には 送らない：1行 50,000文字の 上限と、家の 中や 人が うつる かもしれない ため）。
  //   セーブには「photo」と いう しるしだけ。ほかの たんまつでは しゃしんが ないので、その ページの 最初の 背景に もどって 見える
  var PHOTO_COST = 10, /* ★2026-10-17：30Q → 10Q（保護者） */ PHOTO_W = 480, PHOTO_H = 600;
  // ★2026-10-17：しゃしんは アルバムの ように いくつでも のこす（PHOTO_MAX まで）。背景 id は "photo:<しゃしんid>"、
  //   シールの 台紙も しゃしんごと。しゃしんの 一覧は localStorage kids_lab_stkphotos_<playerId>（[id…] 古い 順）。
  //   前の ページごとの しゃしん（id 0〜2）は キーが 同じ なので そのまま 使える
  var PHOTO_MAX = 12;
  function isPhoto(id) { return typeof id === "string" && id.indexOf("photo:") === 0; }
  function pid(bgId) { return String(bgId).slice(6); }
  function photoKey(id) { return "kids_lab_stkphoto_" + (window.playerId || "") + "_" + id; }
  function photoGet(id) { try { return localStorage.getItem(photoKey(id)) || ""; } catch (e) { return ""; } }
  function photoList() {
    var list = [];
    try { list = JSON.parse(localStorage.getItem("kids_lab_stkphotos_" + (window.playerId || "")) || "[]"); } catch (e) { list = []; }
    if (!Array.isArray(list)) list = [];
    ["0", "1", "2"].forEach(function (k) { if (list.indexOf(k) < 0 && photoGet(k)) list.unshift(k); }); // 前の しゃしん
    return list.filter(function (k) { return !!photoGet(k); });
  }
  function photoListSave(list) { try { localStorage.setItem("kids_lab_stkphotos_" + (window.playerId || ""), JSON.stringify(list)); } catch (e) {} }
  function photoCss(url) { return "url('" + url + "') center/cover no-repeat,#f5f3ff"; }
  function takePhoto() {
    var inp = document.getElementById("stk-photo-in");
    if (!inp) {
      inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.setAttribute("capture", "environment"); inp.id = "stk-photo-in"; inp.style.display = "none";
      document.body.appendChild(inp);
      inp.onchange = function () {
        var f = inp.files && inp.files[0]; inp.value = ""; if (!f) return;
        var url = URL.createObjectURL(f), img = new Image();
        img.onload = function () {
          // ★2026-10-17：すぐに 切りぬかず、回転・ズーム・位置を きめる 画面へ（もとの 写真は 長い 辺 1400px に 小さく して メモリだけに おく）
          var k = Math.min(1, 1400 / Math.max(img.width, img.height)), src = document.createElement("canvas");
          src.width = Math.round(img.width * k); src.height = Math.round(img.height * k);
          src.getContext("2d").drawImage(img, 0, 0, src.width, src.height);
          URL.revokeObjectURL(url);
          ui.edit = { src: src, rot: 0, zoom: 1, cx: 0.5, cy: 0.5 }; buildRot();
          ui.photoPrev = "edit"; ui.bgOpen = true; render();
        };
        img.onerror = function () { URL.revokeObjectURL(url); toast("しゃしんが 読みこめなかったよ。もう一度 とってね"); };
        img.src = url;
      };
    }
    inp.click();
  }
  /* ---- しゃしんの 回転・切りぬき（ページと 同じ 4:5 の わくに、ゆびで 動かして ズームで 大きさを きめる） ---- */
  function buildRot() {
    var e = ui.edit, s0 = e.src, odd = e.rot % 2 === 1, c = document.createElement("canvas");
    c.width = odd ? s0.height : s0.width; c.height = odd ? s0.width : s0.height;
    var g = c.getContext("2d"); g.translate(c.width / 2, c.height / 2); g.rotate(e.rot * Math.PI / 2); g.drawImage(s0, -s0.width / 2, -s0.height / 2);
    e.rc = c;
  }
  function editScale() { var e = ui.edit; return Math.max(PHOTO_W / e.rc.width, PHOTO_H / e.rc.height) * e.zoom; }
  function clampEdit() {
    var e = ui.edit, sc = editScale(), vw = PHOTO_W / sc / e.rc.width, vh = PHOTO_H / sc / e.rc.height;
    e.cx = Math.min(1 - vw / 2, Math.max(vw / 2, e.cx)); e.cy = Math.min(1 - vh / 2, Math.max(vh / 2, e.cy));
  }
  function drawEdit() {
    var cv = document.getElementById("stk-edit"); if (!cv || !ui.edit) return;
    clampEdit();
    var e = ui.edit, sc = editScale(), vw = PHOTO_W / sc, vh = PHOTO_H / sc;
    var g = cv.getContext("2d"); g.fillStyle = "#f5f3ff"; g.fillRect(0, 0, PHOTO_W, PHOTO_H);
    g.drawImage(e.rc, e.cx * e.rc.width - vw / 2, e.cy * e.rc.height - vh / 2, vw, vh, 0, 0, PHOTO_W, PHOTO_H);
  }
  function editHtml() {
    return '<canvas id="stk-edit" class="stk-page" width="' + PHOTO_W + '" height="' + PHOTO_H + '" style="display:block;cursor:grab;touch-action:none;height:auto" aria-label="しゃしんの いち"></canvas>' +
      '<div class="stk-note" style="text-align:center;margin-top:6px">ゆびで 動かして、すきな ところを わくに 入れよう。</div>' +
      '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;align-items:center;margin-top:6px">' +
      '<button type="button" class="stk-mini" data-a="erotl" aria-label="左に 回す">⟲ 回す</button><button type="button" class="stk-mini" data-a="erotr" aria-label="右に 回す">回す ⟳</button>' +
      '<button type="button" class="stk-mini" data-a="ezout" aria-label="小さく">－</button><input id="stk-ez" type="range" min="100" max="400" step="5" value="' + Math.round(ui.edit.zoom * 100) + '" aria-label="大きさ" style="width:110px"><button type="button" class="stk-mini" data-a="ezin" aria-label="大きく">＋</button></div>';
  }
  function bindEdit() {
    var cv = document.getElementById("stk-edit"); if (!cv || !ui.edit) return;
    var pts = {}, last = null;
    function setZoom(z) { ui.edit.zoom = Math.max(1, Math.min(4, z)); var r = document.getElementById("stk-ez"); if (r) r.value = Math.round(ui.edit.zoom * 100); drawEdit(); }
    cv.onpointerdown = function (ev) { pts[ev.pointerId] = { x: ev.clientX, y: ev.clientY }; try { cv.setPointerCapture(ev.pointerId); } catch (er) {} ev.preventDefault(); };
    cv.onpointermove = function (ev) {
      if (!pts[ev.pointerId]) return;
      var ids = Object.keys(pts), rect = cv.getBoundingClientRect(), k = PHOTO_W / rect.width;
      if (ids.length >= 2) { // 2本の ゆびで ひろげる・ちぢめる
        var a = pts[ids[0]], b = pts[ids[1]], d0 = Math.hypot(a.x - b.x, a.y - b.y);
        pts[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
        a = pts[ids[0]]; b = pts[ids[1]]; var d1 = Math.hypot(a.x - b.x, a.y - b.y);
        if (d0 > 10) setZoom(ui.edit.zoom * d1 / d0);
        return;
      }
      var p0 = pts[ev.pointerId], dx = (ev.clientX - p0.x) * k, dy = (ev.clientY - p0.y) * k, sc = editScale();
      ui.edit.cx -= dx / sc / ui.edit.rc.width; ui.edit.cy -= dy / sc / ui.edit.rc.height;
      pts[ev.pointerId] = { x: ev.clientX, y: ev.clientY }; drawEdit();
    };
    cv.onpointerup = cv.onpointercancel = function (ev) { delete pts[ev.pointerId]; };
    cv.onwheel = function (ev) { ev.preventDefault(); setZoom(ui.edit.zoom * (ev.deltaY < 0 ? 1.08 : 1 / 1.08)); };
    var r = document.getElementById("stk-ez"); if (r) r.oninput = function () { setZoom(Number(r.value) / 100); };
    drawEdit();
  }
  function photoPanelHtml() {
    var q = Number((window.saveData || {}).q || 0);
    return '<div class="stk-note" style="text-align:center;margin-top:8px;background:#fdf4ff;border:2px solid #f0abfc;border-radius:14px;padding:8px">' +
      'この しゃしんを ' + (ui.page + 1) + 'ページの 背景に する？（' + PHOTO_COST + 'Q）　いまの Q：' + q + '<br>' +
      '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px">' +
      '<button type="button" class="stk-mini" data-a="photook" style="background:#db2777;color:#fff;border-color:#db2777"' + (q < PHOTO_COST ? ' disabled' : '') + '>✅ これに する（' + PHOTO_COST + 'Q）</button>' +
      '<button type="button" class="stk-mini" data-a="photo">📷 とりなおす</button><button type="button" class="stk-mini" data-a="photono">やめる</button></div>' +
      (q < PHOTO_COST ? '<div style="margin-top:4px">あと ' + (PHOTO_COST - q) + 'Q たまったら 背景に できるよ</div>' : '') + '</div>';
  }
  function owned(id) { return Number(ensure().stickers[id] || 0); }
  // ページ i に 出て いる 背景の 台紙の かぎ（しゃしんは ページごとに べつ）
  function boardKey(i) { var id = ensure().stickerPageBg[i]; return isPhoto(id) ? id : pageBg(i).id; }
  function board(i) { var d = ensure(), k = boardKey(i); if (!Array.isArray(d.stickerBoards[k])) d.stickerBoards[k] = []; return d.stickerBoards[k]; }
  function boardLen(k) { var b = ensure().stickerBoards[k]; return Array.isArray(b) ? b.length : 0; }
  // どの 背景に はって いても 1まいは 1まい（ほかの 背景に はるには、はがして から）
  // ★2026-10-30：キラ シール（x.kira・はてな いがい）は 手もちの「キラ」から はる ので、ふつうの まい数には 入れない
  function isK(x) { return !!(x && x.kira && x.s !== "qs_hatena"); }
  // ★2026-11-03（保護者）なかまシール：もって いる アバター（ガチャの ニコたち）と まなびの なかまを シールと して はれる。
  //   台紙には { s:"av:<ガチャの id>" } / { s:"fr:<なかまの id>" }。手もちは へらない（1つの 背景に 1ぴき 1まいずつ）
  function isNk(x) { return !!(x && /^(av|fr):/.test(String(x.s))); }
  function nkList() {
    var out = [], d = window.saveData || {}, eggs = d.gachaEggs || {};
    (window.GACHA_EGG_LIST || []).forEach(function (e) { if (e.type === "char" && eggs[e.id] && e.id !== "e_ex_mochi") out.push({ k: "av:" + e.id, n: e.name, icon: e.icon }); });
    var ml = (window.MASCOTS && window.MASCOTS.list) || [];
    ml.forEach(function (f) { if (window.MASCOTS.isUnlocked(f.id)) out.push({ k: "fr:" + f.id, n: f.name }); });
    return out;
  }
  function nkName(k) { var l = nkList(); for (var i = 0; i < l.length; i++) if (l[i].k === k) return l[i].n; return "なかま"; }
  function nkOk(k) { return nkList().some(function (x) { return x.k === k; }); }
  function nkSvg(k, px) {
    var t = String(k).slice(3), raw = "";
    try {
      if (k.indexOf("av:") === 0) raw = window.avatarSvg ? window.avatarSvg(t, "happy") || "" : "";
      else { var ml = (window.MASCOTS && window.MASCOTS.list) || []; for (var i = 0; i < ml.length; i++) if (ml[i].id === t) { raw = typeof ml[i].svg === "function" ? ml[i].svg("happy") : ""; break; } }
    } catch (e) { raw = ""; }
    if (!raw && k.indexOf("av:") === 0) { var eg = (window.GACHA_EGG_LIST || []).filter(function (e) { return e.id === t; })[0]; if (eg) raw = '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><text x="20" y="30" font-size="28" text-anchor="middle">' + eg.icon + '</text></svg>'; }
    if (!raw) return "";
    return raw.replace(/<svg\b/, '<svg width="' + px + '" height="' + px + '"').replace(/class="c-buddy[^"]*"/, 'class="stk-nk"');
  }
  function placed(id) { var c = 0, bs = ensure().stickerBoards; Object.keys(bs).forEach(function (k) { (bs[k] || []).forEach(function (x) { if (x.s === id && !isK(x)) c++; }); }); return c; }
  function kOwned(id) { var d = ensure(); if (!d.stickerKira || typeof d.stickerKira !== "object") d.stickerKira = {}; return Number(d.stickerKira[id] || 0); }
  function kPlaced(id) { var c = 0, bs = ensure().stickerBoards; Object.keys(bs).forEach(function (k) { (bs[k] || []).forEach(function (x) { if (x.s === id && isK(x)) c++; }); }); return c; }
  function kFree(id) { return Math.max(0, kOwned(id) - kPlaced(id)); }
  function kiraNeed(s) { return s.r >= 4 ? 2 : 3; }
  function free(id) { return Math.max(0, owned(id) - placed(id)); }
  function totalOwned() { var d = ensure(), c = 0; Object.keys(d.stickers).forEach(function (k) { if (BY[k] && d.stickers[k] > 0) c++; }); return c; }
  function toast(html) {
    var t = document.createElement("div");
    t.style.cssText = "position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:10001;background:#1f1b2e;color:#fff;border:2px solid #a78bfa;border-radius:999px;padding:9px 16px;font:900 13px 'Zen Maru Gothic',sans-serif;box-shadow:0 6px 18px rgba(31,27,46,.35);max-width:92vw;text-align:center;";
    t.innerHTML = html; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  }

  /* ---------------- ふくろを もらう・あける ---------------- */
  // kind：plan／stage／school（学校で いま 習って いる 単元の ステージ）／lab／jigaku。同じ 日に 同じ 種類で 2ふくろ目は 出ない（周回で ふえない）
  window.grantStickerPack = function (kind, why) {
    if (!window.saveData || !KINDS[kind]) return false;
    var d = ensure();
    if (kind === "stage") { mEvent("stage"); mEvent("subj", subjOf(window.currentActiveStageId)); }
    if (d.stickerDay.k[kind]) return false;
    d.stickerDay.k[kind] = 1; d.stickerPacks += 1; addTag(kind === "stage" || kind === "school" ? subjOf(window.currentActiveStageId) : "");
    log("ふくろ +1（" + KINDS[kind] + (why ? "：" + why : "") + "） 所持" + d.stickerPacks);
    toast("🎀 シールの ふくろを 1つ もらったよ（" + KINDS[kind] + "）");
    return true;
  };
  /* ---------------- 🧩 シールの かけら（★2026-10-22 保護者：シール集めの 楽しさを 問題に） ----------------
     ふつうの ステージで 1回目で 正解 → かけら +1（3〜120秒 考えて 正解なら +2）。1日 SHARD_DAY こまで。
     かけら SHARD_PACK こで ふくろ 1つ（その ステージの 教科の ふくろ）、ためた かけら TICKET_AT こごとに「えらべる シール券」1まい。
     判定は recordAnswerLog（js/adaptive-question-generator.js）が 記録した 解答だけ（特訓・SOS・遠征などは 対象外）。 */
  var SHARD_PACK = 10, SHARD_DAY = 30, TICKET_AT = 30;
  var shardSession = 0;
  function dayCap() { try { return SHARD_DAY + ((window.luckToday && window.luckToday().capPlus) || 0); } catch (e) { return SHARD_DAY; } }
  function shardData() {
    var d = ensure(), t = today();
    d.stickerShards = Number(d.stickerShards || 0); d.stickerTicketProg = Number(d.stickerTicketProg || 0); d.stickerTickets = Number(d.stickerTickets || 0);
    if (!d.stickerShardDay || d.stickerShardDay.d !== t) d.stickerShardDay = { d: t, n: 0 };
    return d;
  }
  function addShards(n, tag, force) {
    var lk = window.luckToday ? window.luckToday() : { capPlus: 0 }; // ★2026-11-05：きょうの ラッキー（js/luck-day.js）で 1日の 上限が ふえる
    // ★2026-11-12 force：1日の 上限を こえても わたす（まなびプラン たっせいの ように、画面で 約束した ごほうび 用）
    var d = shardData(), add = force ? Math.max(0, n) : Math.max(0, Math.min(n, SHARD_DAY + (lk.capPlus || 0) - d.stickerShardDay.n));
    if (!add) return 0;
    d.stickerShardDay.n += add; d.stickerShards += add; d.stickerTicketProg += add; shardSession += add;
    while (d.stickerShards >= SHARD_PACK) {
      d.stickerShards -= SHARD_PACK; d.stickerPacks += 1; addTag(tag !== undefined ? tag : subjOf(window.currentActiveStageId));
      log("🧩 かけら " + SHARD_PACK + "こ → ふくろ +1 所持" + d.stickerPacks);
      toast("🧩 かけらが " + SHARD_PACK + "こ そろった！ シールの ふくろ +1");
    }
    while (d.stickerTicketProg >= TICKET_AT) {
      d.stickerTicketProg -= TICKET_AT; d.stickerTickets += 1;
      log("🎫 えらべる シール券 +1 所持" + d.stickerTickets);
      toast("🎫 えらべる シール券を 1まい もらったよ！");
    }
    return add;
  }
  // ★2026-10-29：探偵ラボ（js/detective-boost.js）から よぶ。ステージの クリア表示用の かけら数には 入れない。返り値＝ふえた かけら
  window.stickerAddShardsExternal = function (n, tag, force) { try { var keep = shardSession, a = addShards(n, tag || "", !!force); shardSession = keep; return a; } catch (e) { return 0; } };
  window.stickerMissionEvent = function (key, v) { try { mEvent(key, v); } catch (e) {} };
  function installShards() {
    var orig = window.recordAnswerLog;
    if (typeof orig !== "function" || orig._stkWrapped) return !!(orig && orig._stkWrapped);
    var w = function (current, correct) {
      var sdt = window.saveData, before = sdt ? (sdt.totalAnswersCount || 0) : 0;
      var st = window.currentQuestionStartedAt, first = !!window.currentFirstTry;
      var r = orig.apply(this, arguments);
      try {
        var ms = typeof st === "number" ? Date.now() - st : null;
        if (sdt && (sdt.totalAnswersCount || 0) > before && correct && first) {
          var th = ms !== null && ms >= 3000 && ms <= 120000;
          addShards(th ? 2 : 1); mEvent("first"); if (th) mEvent("think");
          try { var lk2 = window.luckToday ? window.luckToday() : null; if (lk2 && lk2.shard && Math.random() < lk2.shard && addShards(1)) toast("🍀 ラッキー！ シールの かけら ＋1"); } catch (e2) {} // ★2026-11-05：きょうの ラッキー
        }
      } catch (e) {}
      return r;
    };
    w._stkWrapped = true; w._thinkWrapped = !!orig._thinkWrapped; window.recordAnswerLog = w;
    return true;
  }
  (function () { if (installShards()) return; var n = 0, iv = setInterval(function () { if (installShards() || ++n > 40) clearInterval(iv); }, 250); })();
  // ステージ クリアの メッセージ用（index.html）。この ステージで あつめた かけらと、つぎの ふくろまでの のこり
  window.stickerShardSummary = function () {
    var got = shardSession; shardSession = 0;
    try { var d = shardData(), mo = mission(); return { got: got, left: SHARD_PACK - d.stickerShards, dayFull: d.stickerShardDay.n >= dayCap(), m: tabiOn() ? null : { t: mo.def.t, p: mo.m.p, goal: mo.def.goal, done: !!mo.m.done, got: !!mo.m.got } }; } catch (e) { return { got: got, left: 0, dayFull: false }; }
  };
  window.stickerShardReset = function () { shardSession = 0; };

  // ★2026-10-16：今日 その 種類の ふくろを もう もらったか（ステージ一覧の「いま 学校」の 案内で 使う）
  window.stickerKindDone = function (kind) { try { return !!(window.saveData && ensure().stickerDay.k[kind]); } catch (e) { return false; } };
  // ふくろの「教科」（ステージで もらった ふくろは その 教科）。ふくろの 数と 同じ ならびで おぼえる
  function addTag(t) { var d = ensure(); if (!Array.isArray(d.stickerPackTags)) d.stickerPackTags = []; d.stickerPackTags.push(t || ""); d.stickerPackTags = d.stickerPackTags.slice(-Math.max(1, d.stickerPacks)); }
  function takeTag() { var d = ensure(); if (!Array.isArray(d.stickerPackTags) || !d.stickerPackTags.length) return ""; while (d.stickerPackTags.length > d.stickerPacks + 1) d.stickerPackTags.shift(); return d.stickerPackTags.pop() || ""; }
  function roll(tag) {
    if (tag === "R3" || tag === "R4c") {
      var r4 = tag === "R4c" ? 0.3 : 0.15, rx = Math.random() < r4 ? 4 : 3, px = LIST.filter(function (s) { return s.r === rx && !LIMITED[s.id] && !offSeason(s.id); });
      return px[Math.floor(Math.random() * px.length)];
    }
    // 教科の ふくろは 35% で その 教科シリーズ（★2 が 75%・★3 が 25%）
    if (tag && Math.random() < 0.35) {
      var rr = Math.random() < 0.75 ? 2 : 3, sp = LIST.filter(function (s) { return SERIES[s.id] === tag && s.r === rr; });
      if (sp.length) return sp[Math.floor(Math.random() * sp.length)];
    }
    var r = Math.random(), acc = 0, rar = 1;
    for (var i = 0; i < RATES.length; i++) { acc += RATES[i][1]; if (r < acc) { rar = RATES[i][0]; break; } }
    var zs = seasonNow();
    if (zs && Math.random() < SEASON_RATE) { var zp = LIST.filter(function (s) { return zs.ids.indexOf(s.id) >= 0 && (s.r === rar || (rar >= 3 && s.r >= 3) || (rar <= 2 && s.r <= 2)); }); if (zp.length) return zp[Math.floor(Math.random() * zp.length)]; }
    var pool = LIST.filter(function (s) { return s.r === rar && !LIMITED[s.id] && !offSeason(s.id); });
    return pool[Math.floor(Math.random() * pool.length)];
  }
  window.openStickerPack = function () {
    var d = ensure();
    if (d.stickerPacks < 1) { toast("ふくろが ないよ。学習を 1つ 終えると もらえるよ"); return; }
    var tag = takeTag();
    d.stickerPacks -= 1;
    var s = roll(tag), isNew = !d.stickers[s.id];
    d.stickers[s.id] = (d.stickers[s.id] || 0) + 1;
    save(); log("あけた ★" + s.r + " " + s.name + (isNew ? " NEW" : "") + " 所持" + d.stickers[s.id] + "まい のこり" + d.stickerPacks + "ふくろ");
    reveal(s, isNew);
  };
  function reveal(s, isNew) {
    ensureCss();
    var old = document.getElementById("stk-reveal"); if (old) old.remove();
    var w = document.createElement("div"); w.id = "stk-reveal";
    w.style.cssText = "position:fixed;inset:0;z-index:10002;background:rgba(31,27,46,.72);display:flex;align-items:center;justify-content:center;padding:16px;";
    w.innerHTML = '<div class="stk-rv r' + s.r + '"><div class="stk-rv-art">' + svg(s.id, 150) + '</div><div class="stk-rv-star">' + "★★★★".slice(0, s.r) + '</div>' +
      '<div class="stk-rv-name">' + s.name + '</div><div class="stk-rv-sub">' + (isNew ? "あたらしい シール！" : "もう 1まい ふえたよ（プレゼントに できる）") + (s.wear ? "<br>きせかえに 使えるよ" : "") + '</div>' +
      '<button type="button" class="stk-btn" id="stk-rv-ok">やったね</button></div>';
    document.body.appendChild(w);
    document.getElementById("stk-rv-ok").onclick = function () { w.remove(); render(); };
    if (window.speakText) { try { window.speakText(isNew ? "あたらしい シール！" : "シール ゲット！", "ja-JP"); } catch (e) {} }
  }

  /* ---------------- きせかえ：なかまと アバターの 絵に 重ねる ---------------- */
  function wearSvg(key) {
    var w = (sd().stickerWear || {})[key]; if (!w) return "";
    var out = "";
    ["around", "body", "face", "head"].forEach(function (slot) {
      var s = BY[w[slot]], t = TREASURE_WEAR[w[slot]];
      if (s && s.wear === slot && (owned(s.id) > 0 || kOwned(s.id) > 0)) out += '<g transform="' + TF[slot] + '">' + s.art() + '</g>';
      else if (t && t.slot === slot && treasureOwned(t.t)) out += '<g transform="' + TF[slot] + '">' + t.art() + '</g>';
    });
    return out;
  }
  function deco(str, key) { if (!str || typeof str !== "string") return str; var o = wearSvg(key); return o ? str.replace(/<\/svg>\s*$/, o + "</svg>") : str; }
  function installWear() {
    if (window.MASCOTS && Array.isArray(window.MASCOTS.list)) window.MASCOTS.list.forEach(function (f) {
      if (f._stkWrapped || typeof f.svg !== "function") return;
      var orig = f.svg; f.svg = function (m) { return deco(orig(m), f.id); }; f._stkWrapped = true;
    });
    if (typeof window.avatarSvg === "function" && !window.avatarSvg._stkWrapped) {
      // ★2026-10-17：アバターの かざりは「いま えらんで いる アバター」だけに つける（アバター一覧で ぜんぶに つかない ように）
      var a = window.avatarSvg, w = function (key) { var out = a.apply(this, arguments); return isSelAvatar(key) ? deco(out, "avatar") : out; }; w._stkWrapped = true; window.avatarSvg = w;
    }
  }
  function isSelAvatar(key) {
    var sel = (window.saveData && window.saveData.selectedAvatar) || "🐣";
    if (key === sel) return true;
    if (key === "default") return sel === "🐣";
    var hit = (window.GACHA_EGG_LIST || []).filter(function (e) { return e.id === key; })[0];
    return !!hit && hit.icon === sel;
  }
  // ★2026-10-17：きせかえで えらべる なかま・アバター
  function myFriends() { return friends().filter(function (f) { return window.MASCOTS && window.MASCOTS.isUnlocked ? window.MASCOTS.isUnlocked(f.id) : true; }); }
  function myAvatars() {
    var eggs = (window.saveData && window.saveData.gachaEggs) || {};
    return [{ id: "default", icon: "🐣", name: "はじめての ニコ" }].concat((window.GACHA_EGG_LIST || []).filter(function (e) { return e.type === "char" && eggs[e.id]; }));
  }
  // ホーム・ナビの 絵を かき直す（かざりや えらんだ 子が 変わった とき）
  function refreshMain() {
    try { if (window.applyAvatar) window.applyAvatar(); } catch (e) {}
    try { var c = document.getElementById("tplan-chara"); if (c) c.removeAttribute("data-mood"); var t = document.getElementById("friends-tile-art"); if (t) t.removeAttribute("data-f"); if (window.renderTutorPlan) window.renderTutorPlan(); } catch (e) {}
  }
  function friends() { return (window.MASCOTS && window.MASCOTS.list) || []; }
  function curFriend() { var nm = window.MASCOTS && window.MASCOTS.currentName ? window.MASCOTS.currentName() : ""; return friends().filter(function (f) { return f.name === nm; })[0] || friends()[0]; }

  /* ---------------- ✨ キラ シール（★2026-10-30 保護者：シールが ふえたので ダブりの 使い道と キラキラの UX） ----------------
     おなじ シールが free（はって いない 分）で 3まい（★4 は 2まい）あると「キラに する」→ キラ版 1まい（saveData.stickerKira{id:まい数}）。
     キラ版は ホログラムの ひかりが シールの 形の 中だけを ながれる（CSS mask に その シールの SVG を つかう）。台紙では { s, kira:1 }。
     はてな シール（もんだいで キラ）と げんてい シールは 対象外。プレゼントには しない。 */
  var maskCache = {};
  function maskUrl(id) {
    if (!maskCache[id]) maskCache[id] = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(id, 40).replace("<svg ", '<svg style="color:#000" ')) + '")';
    return maskCache[id];
  }
  function kiraWrap(id, inner, px) {
    var m = maskUrl(id), sz = px ? "width:" + px + "px;height:" + px + "px;" : "";
    return '<span class="stk-kira" style="' + sz + '">' + inner + '<span class="sh" style="-webkit-mask-image:' + m + ';mask-image:' + m + '"></span><i class="tw a">✦</i><i class="tw b">✦</i><i class="tw c">✧</i></span>';
  }
  window.stickerKiraWrap = function (id, px) { ensureCss(); return BY[id] ? kiraWrap(id, svg(id, px || 40), px || 40) : ""; };
  function ensureCss() { if (!document.getElementById("stk-css")) { var st = document.createElement("style"); st.id = "stk-css"; st.textContent = CSS; document.head.appendChild(st); } }
  function kiraCraft(id) {
    var s = BY[id], d = ensure(); if (!s || s.id === "qs_hatena" || LIMITED[id]) return;
    var need = kiraNeed(s); if (free(id) < need) { toast("はって いない シールが " + need + "まい いるよ"); return; }
    d.stickers[id] -= need; if (!d.stickerKira || typeof d.stickerKira !== "object") d.stickerKira = {};
    d.stickerKira[id] = (d.stickerKira[id] || 0) + 1; save();
    log("✨ キラに した：" + s.name + "（" + need + "まい → キラ 1まい） キラ" + d.stickerKira[id] + "まい");
    kiraReveal(s, need);
  }
  function kiraReveal(s, need) {
    ensureCss();
    var old = document.getElementById("stk-reveal"); if (old) old.remove();
    var w = document.createElement("div"); w.id = "stk-reveal"; w.className = "stk-kfx";
    w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", s.name + "が キラキラに なった");
    var trio = ""; for (var i = 0; i < need; i++) trio += '<span class="kf-c kf-c' + i + '" style="--i:' + i + ';--n:' + need + '">' + svg(s.id, 70) + '</span>';
    w.innerHTML = '<div class="kf-stage">' + trio + '<span class="kf-flash"></span><span class="kf-ring"></span>' +
      '<div class="kf-final">' + kiraWrap(s.id, svg(s.id, 160), 160) + '</div></div>' +
      '<div class="kf-txt"><div class="stk-rv-star">✨ キラキラ ' + "★★★★".slice(0, s.r) + '</div><div class="stk-rv-name" style="color:#fff">' + s.name + '</div>' +
      '<div class="stk-rv-sub" style="color:#f5d0fe">' + need + 'まいが あわさって キラキラに へんしん！<br>「はる」の 手もちに ✨で 出るよ</div>' +
      '<button type="button" class="stk-btn" id="stk-rv-ok">やったね</button></div>';
    w.style.cssText = "position:fixed;inset:0;z-index:10002;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;";
    document.body.appendChild(w);
    var ok = document.getElementById("stk-rv-ok"); ok.onclick = function () { w.remove(); render(); }; setTimeout(function () { try { ok.focus(); } catch (e) {} }, 1700);
    if (window.speakText) { try { window.speakText("キラキラに へんしん！", "ja-JP"); } catch (e) {} }
  }

  /* ---------------- 画面 ---------------- */
  var ui = { tab: "book", page: 0, sel: -1, target: "friend", giftTo: "", giftPick: "", inbox: null, busy: false };
  var CSS = '#stk-modal{position:fixed;inset:0;z-index:9998;background:rgba(31,27,46,.55);display:flex;align-items:center;justify-content:center;padding:10px;font-family:"Zen Maru Gothic",sans-serif}' +
    '#stk-modal .stk-box{background:linear-gradient(165deg,#fff,#f5f3ff);border-radius:24px;padding:12px 12px 14px;max-width:430px;width:100%;max-height:94vh;overflow-y:auto;box-shadow:0 10px 0 rgba(124,58,237,.28);color:#3b2f52}' +
    '.stk-head{display:flex;align-items:center;gap:8px;margin-bottom:8px}.stk-head h2{font-size:18px;font-weight:900;color:#5b21b6;margin:0;flex:1}' +
    '.stk-x{border:none;background:#ede9fe;color:#5b21b6;font:900 14px "Zen Maru Gothic";border-radius:999px;padding:7px 14px;cursor:pointer}' +
    '.stk-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px}.stk-tabs button{border:2px solid #ddd6fe;background:#fff;color:#6d28d9;font:900 12px "Zen Maru Gothic";border-radius:14px;padding:8px 2px;cursor:pointer}' +
    '.stk-tabs button[aria-pressed="true"]{background:#1f1b2e;color:#fde68a;border-color:#1f1b2e}' +
    '.stk-btn{border:none;border-radius:999px;padding:10px 20px;font:900 14px "Zen Maru Gothic";color:#fff;background:linear-gradient(135deg,#7c3aed,#db2777);box-shadow:0 4px 0 #4c1d95;cursor:pointer}.stk-btn[disabled]{background:#cbd5e1;box-shadow:none;cursor:default}' +
    '.stk-mini{border:2px solid #ddd6fe;background:#fff;color:#5b21b6;font:900 12px "Zen Maru Gothic";border-radius:999px;padding:6px 11px;cursor:pointer}.stk-mini[aria-pressed="true"]{background:#7c3aed;color:#fff;border-color:#7c3aed}.stk-mini.img[aria-pressed="true"]{background:#fff;border-color:#db2777;box-shadow:0 0 0 3px #fbcfe8}' +
    '.stk-note{font-size:11.5px;font-weight:700;color:#6b5a85;line-height:1.6}' +
    '.stk-page{position:relative;width:100%;aspect-ratio:4/5;border-radius:18px;overflow:hidden;border:3px solid #c4b5fd;touch-action:none;user-select:none;-webkit-user-select:none}' +
    '.stk-page.p0{background:radial-gradient(#ddd6fe 1.4px,transparent 1.6px) 0 0/18px 18px,#faf5ff}.stk-page.p1{background:radial-gradient(#fde68a 1px,transparent 1.3px) 6px 9px/34px 34px,radial-gradient(#fff 1px,transparent 1.2px) 20px 24px/46px 46px,linear-gradient(170deg,#1f1b2e,#4c1d95)}.stk-page.p2{background:repeating-linear-gradient(135deg,#fdf2f8 0 14px,#fff 14px 28px)}' +
    '.stk-it{position:absolute;transform-origin:center;cursor:grab;touch-action:none;filter:drop-shadow(0 2px 2px rgba(31,27,46,.28))}.stk-it svg{width:100%;height:100%;display:block;pointer-events:none}.stk-it.sel{outline:2px dashed #db2777;outline-offset:2px;border-radius:10px}.stk-it.lk{cursor:default}.stk-it .pin{position:absolute;right:-4px;top:-6px;font-size:13px;line-height:1;filter:none}' +
    '.stk-tray button div svg{width:100%;height:100%;display:block}' +
    '.stk-tray{display:flex;gap:6px;overflow-x:auto;padding:8px 2px 4px}.stk-tray button{flex:0 0 auto;position:relative;border:2px solid #ddd6fe;background:#fff;border-radius:14px;padding:4px;cursor:pointer;line-height:0}.stk-tray .cnt,.stk-grid .cnt{position:absolute;right:-4px;top:-6px;background:#1f1b2e;color:#fde68a;font:900 10px "Zen Maru Gothic";border-radius:999px;padding:2px 6px;line-height:1.2}' +
    '.stk-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.stk-grid .c{position:relative;border:2px solid #ede9fe;background:#fff;border-radius:14px;padding:5px 3px 4px;text-align:center}.stk-grid .c.no svg{filter:brightness(0) opacity(.13)}.stk-grid .nm{font-size:9.5px;font-weight:800;color:#5b4b73;line-height:1.25;margin-top:2px;min-height:2.4em}' +
    '.stk-grid .c.r2{border-color:#bfdbfe}.stk-grid .c.r3{border-color:#fde68a}.stk-grid .c.r4{border-color:#f0abfc;background:linear-gradient(160deg,#fff,#fdf4ff)}.stk-grid .c.pick{border-color:#db2777;box-shadow:0 0 0 2px #fbcfe8}' +
    '.stk-h{font-size:13px;font-weight:900;color:#5b21b6;margin:12px 2px 6px}.stk-prev{display:flex;justify-content:center;background:linear-gradient(160deg,#ede9fe,#fce7f3);border-radius:18px;padding:8px}.stk-prev svg{width:150px;height:150px}' +
    '.stk-rv{background:linear-gradient(160deg,#fff,#f5f3ff);border-radius:26px;padding:20px 18px;max-width:320px;width:100%;text-align:center;border:4px solid #ddd6fe;animation:stkPop .45s ease-out}.stk-rv.r2{border-color:#93c5fd}.stk-rv.r3{border-color:#fbbf24;box-shadow:0 0 30px rgba(251,191,36,.5)}.stk-rv.r4{border-color:#e879f9;box-shadow:0 0 44px rgba(232,121,249,.7)}' +
    '.stk-rv-star{color:#f59e0b;font-weight:900;font-size:16px}.stk-rv-name{font-size:19px;font-weight:900;color:#5b21b6;margin:2px 0}.stk-rv-sub{font-size:12px;font-weight:800;color:#6b5a85;margin-bottom:12px;line-height:1.6}' +
    '.stk-kira{position:relative;display:inline-block;line-height:0;vertical-align:middle}.stk-it .stk-kira{display:block;width:100%;height:100%}.stk-kira>svg{width:100%;height:100%;filter:drop-shadow(0 0 3px rgba(240,171,252,.95)) saturate(1.15)}' +
    '.stk-kira .sh{position:absolute;inset:0;pointer-events:none;-webkit-mask-size:100% 100%;mask-size:100% 100%;background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.9) 38%,rgba(244,114,182,.75) 46%,rgba(250,204,21,.7) 52%,rgba(125,211,252,.75) 58%,rgba(167,139,250,.7) 64%,transparent 80%);background-size:300% 100%;mix-blend-mode:screen;animation:stkHolo 2.6s linear infinite}' +
    '.stk-kira .tw{position:absolute;font-style:normal;font-size:11px;line-height:1;color:#fff;text-shadow:0 0 4px #f0abfc,0 0 8px #facc15;pointer-events:none;animation:stkTw 1.8s ease-in-out infinite}.stk-kira .tw.a{right:-4%;top:-4%}.stk-kira .tw.b{left:-2%;bottom:6%;animation-delay:.6s;font-size:9px}.stk-kira .tw.c{right:10%;bottom:-6%;animation-delay:1.2s;font-size:10px}' +
    '@keyframes stkHolo{0%{background-position:100% 0}100%{background-position:-100% 0}}@keyframes stkTw{0%,100%{transform:scale(.3) rotate(0);opacity:0}50%{transform:scale(1.15) rotate(45deg);opacity:1}}' +
    '.stk-grid .c.hk{border-color:#f0abfc;background:linear-gradient(160deg,#fff,#fdf4ff 60%,#fef9c3)}.stk-grid .kcnt{position:absolute;left:-4px;top:-6px;background:#db2777;color:#fff;font:900 10px "Zen Maru Gothic";border-radius:999px;padding:1px 5px}' +
    '.stk-kbtn{display:block;width:100%;margin-top:4px;border:none;border-radius:10px;padding:5px 2px;font:900 10.5px "Zen Maru Gothic";color:#fff;background:linear-gradient(135deg,#a855f7,#ec4899,#f59e0b);background-size:200% 100%;animation:stkHolo 3s linear infinite;cursor:pointer;line-height:1.25;min-height:36px}.stk-kbtn small{font-size:9px;font-weight:800;opacity:.95}' +
    '.stk-kfx{background:radial-gradient(circle at 50% 42%,#4c1d95 0%,#1f1b2e 62%,#0b0814 100%)}.kf-stage{position:relative;width:220px;height:220px}.kf-c{position:absolute;left:50%;top:50%;line-height:0;transform:translate(-50%,-50%) rotate(calc(var(--i)*360deg/var(--n))) translateY(-78px) rotate(calc(var(--i)*-360deg/var(--n)));animation:kfIn 1.1s cubic-bezier(.55,0,.75,.3) .25s forwards}' +
    '@keyframes kfIn{60%{transform:translate(-50%,-50%) rotate(calc(var(--i)*360deg/var(--n) + 300deg)) translateY(-30px) rotate(calc(var(--i)*-360deg/var(--n) - 300deg)) scale(.8);opacity:1}100%{transform:translate(-50%,-50%) rotate(calc(var(--i)*360deg/var(--n) + 540deg)) translateY(0) scale(.2);opacity:0}}' +
    '.kf-flash{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;animation:kfFlash .7s ease-out 1.25s forwards}@keyframes kfFlash{0%{opacity:0}25%{opacity:.95}100%{opacity:0}}' +
    '.kf-ring{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;border:4px solid #fde68a;box-shadow:0 0 24px #f0abfc,inset 0 0 18px #f0abfc;opacity:0;animation:kfRing .9s ease-out 1.35s forwards}@keyframes kfRing{0%{transform:scale(.2);opacity:1}100%{transform:scale(6);opacity:0}}' +
    '.kf-final{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);animation:kfPop .6s cubic-bezier(.2,1.6,.4,1) 1.4s forwards}@keyframes kfPop{to{transform:translate(-50%,-50%) scale(1)}}.kf-final .tw{font-size:22px}' +
    '.kf-txt{text-align:center;opacity:0;animation:kfFade .4s ease-out 1.8s forwards;max-width:320px}@keyframes kfFade{to{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){.stk-kira .sh,.stk-kira .tw,.stk-kbtn{animation:none}.kf-c{display:none}.kf-flash,.kf-ring{display:none}.kf-final{animation:none;transform:translate(-50%,-50%)}.kf-txt{animation:none;opacity:1}}' +
    '@keyframes stkPop{0%{transform:scale(.4) rotate(-8deg);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}';
  function close() { ui.photoPrev = null; ui.edit = null; var m = document.getElementById("stk-modal"); if (m) m.remove(); if (window.renderTutorPlan) { try { window.renderTutorPlan(); } catch (e) {} } }
  window.closeStickerBook = close;
  window.openStickerBook = function (tab) {
    if (!window.saveData) return;
    ensure(); installWear();
    ensureCss();
    close();
    var m = document.createElement("div"); m.id = "stk-modal";
    m.innerHTML = '<div class="stk-box"><div class="stk-head"><h2>🎀 シール帳</h2><button type="button" class="stk-x" data-a="close">とじる</button></div>' +
      '<div class="stk-tabs" role="group" aria-label="シール帳の ページ"></div><div id="stk-body"></div></div>';
    m.addEventListener("click", function (e) { if (e.target === m) { close(); return; } var b = e.target.closest("[data-a]"); if (b) act(b.getAttribute("data-a"), b.getAttribute("data-v"), b); });
    document.body.appendChild(m);
    ui.tab = tab || (sd().stickerPacks > 0 ? "get" : "book"); ui.sel = -1;
    ui.snap0 = snapNow(); ui.hist = []; // ★2026-10-24：ひらいた ときの はり方（もどす 用）と、1つ もどす 用の りれき
    render();
  };
  /* ---- ↶ もどす（★2026-10-24 保護者：アレンジを ひらいた ときに もどす・1つ もどす） ----
     台紙（stickerBoards）ぜんたいを 文字に して おぼえる。もどした あと、手もちより 多く はって いる シールは うしろから はがす（プレゼントした あと など） */
  function snapNow() { try { return JSON.stringify(ensure().stickerBoards || {}); } catch (e) { return "{}"; } }
  function pushHist(str) { if (!ui.hist) ui.hist = []; if (ui.hist[ui.hist.length - 1] === str) return; ui.hist.push(str); if (ui.hist.length > 30) ui.hist.shift(); }
  function restoreBoards(str) {
    var d = ensure(); try { d.stickerBoards = JSON.parse(str) || {}; } catch (e) { return; }
    Object.keys(d.stickerBoards).forEach(function (k) {
      var b = d.stickerBoards[k]; if (!Array.isArray(b)) { delete d.stickerBoards[k]; return; }
      for (var i = b.length - 1; i >= 0; i--) { var x = b[i]; if (isNk(x)) { if (!nkOk(x.s)) b.splice(i, 1); continue; } if (x && x.s !== "txt" && (isK(x) ? kPlaced(x.s) > kOwned(x.s) : placed(x.s) > owned(x.s))) b.splice(i, 1); }
    });
    ui.sel = -1; ui.qs = null; save();
  }
  function tabsHtml() {
    var d = ensure();
    return [["book", "📖 はる"], ["get", "🎁 あつめる" + (d.stickerPacks ? "（" + d.stickerPacks + "）" : "")], ["wear", "👗 きせかえ"], ["gift", "💌 プレゼント"]].map(function (t) {
      return '<button type="button" data-a="tab" data-v="' + t[0] + '" aria-pressed="' + (ui.tab === t[0]) + '">' + t[1] + '</button>';
    }).join("");
  }
  function render() {
    var m = document.getElementById("stk-modal"); if (!m) return;
    m.querySelector(".stk-tabs").innerHTML = tabsHtml();
    var body = document.getElementById("stk-body");
    body.innerHTML = ui.tab === "book" ? bookHtml() : ui.tab === "get" ? getHtml() : ui.tab === "wear" ? wearHtml() : giftHtml();
    if (ui.tab === "book") { bindPage(); bindEdit(); bindTxt(); }
  }

  /* ---- ✏️ 文字シール（★2026-10-19 保護者：自由に 文字を 書ける シール） ----
     台紙の 1まいと して { s:"txt", t:"文字", c:いろ番号, x, y, z, r } を のこす。ただ（Q なし）、1つの 背景に TXT_MAX まいまで。
     手もちの シールの 数（placed/free）には 入らない。プレゼントには できない。 */
  var TXT_MAX = 6, TXT_LEN = 10;
  var TXT_STYLES = [
    { n: "ゆめむらさき", bg: "#ede9fe", fg: "#6d28d9", ln: "#7c3aed" },
    { n: "いちごピンク", bg: "#fce7f3", fg: "#db2777", ln: "#db2777" },
    { n: "よぞら", bg: "#1f1b2e", fg: "#fde68a", ln: "#a78bfa" },
    { n: "そらいろ", bg: "#e0f2fe", fg: "#0369a1", ln: "#0ea5e9" },
    { n: "レモン", bg: "#fef9c3", fg: "#a16207", ln: "#eab308" },
    { n: "ふちどり", bg: "none", fg: "#fff", ln: "#7c3aed" }
  ];
  function txtClean(t) { return Array.from(String(t || "").replace(/[<>&"'\n\r\t]/g, "").trim()).slice(0, TXT_LEN).join(""); }
  function txtW(t) { var w = 0; Array.from(t).forEach(function (ch) { w += /[ -~]/.test(ch) ? 11 : 20; }); return Math.max(30, w + 18); }
  function txtSvg(t, c) {
    var st = TXT_STYLES[c] || TXT_STYLES[0], w = txtW(t), e = esc(t);
    var font = 'font-family="\'Zen Maru Gothic\',sans-serif" font-weight="900" font-size="18" text-anchor="middle"';
    var body = st.bg === "none"
      ? '<text x="' + w / 2 + '" y="19" ' + font + ' fill="' + st.fg + '" stroke="' + st.ln + '" stroke-width="5" stroke-linejoin="round" paint-order="stroke">' + e + '</text>'
      : '<rect x="1.5" y="1.5" width="' + (w - 3) + '" height="23" rx="11.5" fill="' + st.bg + '" stroke="' + st.ln + '" stroke-width="2"/><text x="' + w / 2 + '" y="19" ' + font + ' fill="' + st.fg + '">' + e + '</text>';
    return '<svg viewBox="0 0 ' + w + ' 26" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + e + '">' + body + '</svg>';
  }
  function txtCount(pg) { return pg.filter(function (x) { return x.s === "txt"; }).length; }
  function itemHtml(x, i) {
    var isT = x.s === "txt", w = isT ? txtW(x.t || "") : 40;
    var sz = isT ? Math.min(92, w * 0.28 * (x.z || 1)) : 20 * (x.z || 1);
    return '<div class="stk-it' + (i === ui.sel ? " sel" : "") + (x.lk ? " lk" : "") + '" data-i="' + i + '" style="left:' + x.x + '%;top:' + x.y + '%;width:' + sz + '%;aspect-ratio:' + (isT ? w + "/26" : "1") + ';transform:translate(-50%,-50%) rotate(' + (x.r || 0) + 'deg)">' + (isT ? txtSvg(x.t || "", x.c) : x.s === "qs_hatena" && x.kira ? qsKiraSvg(60) : isNk(x) ? nkSvg(x.s, 60) : isK(x) ? kiraWrap(x.s, svg(x.s, 60)) : svg(x.s, 60)) + (x.lk && i === ui.sel ? '<span class="pin" aria-label="固定">📌</span>' : '') + '</div>';
  }
  function txtPanelHtml() {
    var c = ui.txtC || 0, t = txtClean(ui.txt || ""), n = txtCount(board(ui.page));
    return '<div class="stk-h">✏️ 文字シールを つくる</div>' +
      '<div style="background:#fff;border:2px solid #ede9fe;border-radius:16px;padding:8px">' +
      '<input id="stk-txt" type="text" maxlength="' + TXT_LEN + '" value="' + esc(ui.txt || "") + '" placeholder="すきな ことば（' + TXT_LEN + '文字まで）" style="width:100%;box-sizing:border-box;border:2px solid #ddd6fe;border-radius:12px;padding:8px 10px;font:800 15px \'Zen Maru Gothic\',sans-serif">' +
      '<div style="display:flex;gap:5px;flex-wrap:wrap;margin:7px 0">' + TXT_STYLES.map(function (st, i) {
        return '<button type="button" class="stk-mini img" data-a="txtc" data-v="' + i + '" aria-pressed="' + (c === i) + '" aria-label="' + st.n + '" style="padding:3px 6px;line-height:0;' + (st.bg === "none" ? 'background:#c4b5fd' : '') + '"><div style="width:46px">' + txtSvg("あ", i).replace("<svg ", '<svg style="height:20px;width:auto" ') + '</div></button>';
      }).join("") + '</div>' +
      '<div id="stk-txt-prev" style="display:flex;justify-content:center;min-height:30px;margin-bottom:6px">' + (t ? txtSvg(t, c).replace("<svg ", '<svg style="height:30px;width:auto;max-width:100%" ') : '') + '</div>' +
      '<div style="text-align:center"><button type="button" class="stk-btn" data-a="txtplace"' + (n >= TXT_MAX ? ' disabled' : '') + '>この ページに はる</button></div>' +
      '<div class="stk-note" style="text-align:center;margin-top:5px">文字シールは ただ。1つの 背景に ' + TXT_MAX + 'まいまで（いま ' + n + 'まい）。名前・住所・電話番号は 書かないでね。</div></div>';
  }
  function bindTxt() {
    var inp = document.getElementById("stk-txt"); if (!inp) return;
    inp.oninput = function () {
      ui.txt = inp.value; var t = txtClean(inp.value), pv = document.getElementById("stk-txt-prev");
      if (pv) pv.innerHTML = t ? txtSvg(t, ui.txtC || 0).replace("<svg ", '<svg style="height:30px;width:auto;max-width:100%" ') : "";
    };
  }

  /* ---- ❓ 問題シール（★2026-10-22） ----
     はった「はてな シール」を えらぶと もんだいが 出る（学校で いま 習って いる 単元を 先に）。1回目で 正解 → キラキラ（x.kira）＋ かけら +2。
     まちがえたら その シールは 今日は おしまい（x.qd＝今日）。答えと 解説を 見せる。 */
  function qsPick() {
    var Q = (window.CONTENT && window.CONTENT.quizzes) || {}, ids = [];
    try { var su = window.schoolUnitsNow ? window.schoolUnitsNow() : null; (su && su.now || []).forEach(function (u) { (u.stages || []).forEach(function (id) { if (Q[id]) ids.push(id); }); }); } catch (e) {}
    if (!ids.length) ids = Object.keys(Q);
    var ok = function (q) { return q && Array.isArray(q.a) && q.a.length >= 2 && typeof q.c === "number" && !q.type && !q.canvas_code && !q.diagram && !q.kanjiBuild && !q.scenario; };
    for (var tries = 0; tries < 30; tries++) {
      var sid = ids[Math.floor(Math.random() * ids.length)], list = (Q[sid] || []).filter(ok);
      if (list.length) { var q = list[Math.floor(Math.random() * list.length)]; var ord = q.a.map(function (_, i) { return i; }); ord = ord.fairShuffle ? ord.fairShuffle() : ord; return { sid: sid, q: q, ord: ord }; }
    }
    return null;
  }
  function plain(t) { return esc(String(t || "").replace(/<[^>]+>/g, "")); }
  function qsToolHtml(x) {
    var cur = ui.qs && ui.qs.i === ui.sel && ui.qs.k === boardKey(ui.page) ? ui.qs : null;
    if (cur && cur.res) return '<div style="background:' + (cur.res === "ok" ? "#fef3c7" : "#f1f5f9") + ';border-radius:14px;padding:10px;margin-top:8px;font-size:12.5px;font-weight:800;line-height:1.7;color:#3b2f52">' +
      (cur.res === "ok" ? "🎉 せいかい！ シールが キラキラに なったよ（かけら +2）" : "おしい！ 答えは「" + plain(cur.q.a[cur.q.c]) + "」。また あした ちょうせんしよう") +
      '<div style="font-weight:700;color:#6b5a85;margin-top:4px">' + plain(String(cur.q.job_desc || "").split("\n")[0]) + '</div><div style="text-align:center;margin-top:6px"><button type="button" class="stk-mini" data-a="qsclose">とじる</button></div></div>';
    if (x.kira) return '<div class="stk-note" style="text-align:center;margin-top:8px">✨ もんだいに 正解して キラキラに なった シールだよ</div>';
    if (x.qd === today()) return '<div class="stk-note" style="text-align:center;margin-top:8px">❓ この シールの もんだいは また あした ちょうせんしよう</div>';
    if (!cur) return '<div style="text-align:center;margin-top:8px"><button type="button" class="stk-btn" data-a="qsq">❓ もんだいに ちょうせん（正解で キラキラ）</button></div>';
    return '<div style="background:#fff;border:2px solid #ddd6fe;border-radius:14px;padding:10px;margin-top:8px">' +
      '<div style="font-size:13.5px;font-weight:900;color:#3b2f52;line-height:1.7">' + plain(cur.q.q) + '</div>' +
      (cur.q.hint ? '<div class="stk-note">💡 ' + plain(cur.q.hint) + '</div>' : '') +
      '<div style="display:grid;gap:6px;margin-top:8px">' + cur.ord.map(function (i) { return '<button type="button" class="stk-mini" style="padding:9px;font-size:13px;text-align:left" data-a="qsa" data-v="' + i + '">' + plain(cur.q.a[i]) + '</button>'; }).join("") + '</div></div>';
  }

  /* ---- 🎯 シール帳ミッション（★2026-10-22） ----
     1日 1つ（日付で きまる）。少し 背のびの 量。たっせいしたら「あつめる」で うけとる → とくべつな ふくろ（★3いじょう／★4チャンス）。 */
  var MISSIONS = [
    { id: "st3", t: "ステージを 3つ クリア", goal: 3, key: "stage", rw: "R3" },
    { id: "sub2", t: "ちがう 教科の ステージを 2つ クリア", goal: 2, key: "subj", rw: "R3" },
    { id: "think5", t: "じっくり 考えて 正解 5問", goal: 5, key: "think", rw: "R3" },
    { id: "first15", t: "1回目で 正解 15問", goal: 15, key: "first", rw: "R3" },
    { id: "labpf", t: "探偵ラボを 1回目 ぜんぶ 正解で クリア", goal: 1, key: "labpf", rw: "R4c" }
  ];
  var RW_NAME = { R3: "★3いじょうの とくべつ ふくろ", R4c: "★4チャンス ふくろ（★4 が 30%）" };
  function mission() {
    var d = ensure(), t = today();
    if (!d.stickerMission || d.stickerMission.d !== t) {
      var h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
      d.stickerMission = { d: t, id: MISSIONS[h % MISSIONS.length].id, p: 0, sub: [], done: 0, got: 0 };
    }
    var m = d.stickerMission, def = MISSIONS.filter(function (x) { return x.id === m.id; })[0] || MISSIONS[0];
    return { m: m, def: def };
  }
  function mEvent(key, v) {
    if (tabiOn()) { try { window.tabiBingoEvent(key, v); } catch (e) {} return; } // ★2026-12-26 日本一周ビンゴの 期間は ビンゴだけ 数える
    try {
      var o = mission(), m = o.m, def = o.def; if (def.key !== key || m.done) return;
      if (key === "subj") { if (!v || m.sub.indexOf(v) >= 0) return; m.sub.push(v); m.p = m.sub.length; } else m.p += (v || 1);
      if (m.p >= def.goal) { m.p = def.goal; m.done = 1; log("🎯 ミッション たっせい：" + def.t); toast("🎯 ミッション たっせい！「あつめる」で ごほうびを うけとろう"); }
    } catch (e) {}
  }
  function tabiOn() { try { return !!(window.tabiBingoOn && window.tabiBingoOn()); } catch (e) { return false; } }
  function missionHtml() {
    var o = mission(), m = o.m, def = o.def;
    if (tabiOn() && !(m.done && !m.got)) return window.tabiBingoBox(); // うけとって いない ごほうびが ある 日は 先に それを 出す
    return '<div style="background:linear-gradient(135deg,#fdf4ff,#ede9fe);border:2px solid #f0abfc;border-radius:16px;padding:10px 12px;margin-top:10px">' +
      '<div style="font-size:13px;font-weight:900;color:#a21caf">🎯 今日の シール帳ミッション</div>' +
      '<div style="font-size:14px;font-weight:900;color:#3b2f52;margin:3px 0">' + def.t + '（' + m.p + '／' + def.goal + '）</div>' +
      '<div style="height:10px;background:#fff;border-radius:999px;overflow:hidden"><div style="height:100%;width:' + Math.round(m.p / def.goal * 100) + '%;background:linear-gradient(90deg,#e879f9,#a855f7)"></div></div>' +
      '<div class="stk-note" style="margin-top:4px">ごほうび：' + RW_NAME[def.rw] + '。ミッションは 毎日 かわるよ。</div>' +
      (m.done && !m.got ? '<div style="text-align:center;margin-top:6px"><button type="button" class="stk-btn" data-a="mclaim">🎁 ごほうびを うけとる</button></div>' : m.got ? '<div class="stk-note" style="text-align:center">✅ 今日の ごほうびは うけとったよ</div>' : '') + '</div>';
  }

  /* ---- はる ---- */
  function bookHtml() {
    var d = ensure(), pg = board(ui.page);
    var items = pg.map(itemHtml).join("");
    var tray = LIST.filter(function (s) { return free(s.id) > 0; }).map(function (s) { return '<button type="button" data-a="place" data-v="' + s.id + '" aria-label="' + s.name + 'を はる">' + svg(s.id, 44) + '<span class="cnt">' + free(s.id) + '</span></button>'; }).join("") +
      LIST.filter(function (s) { return kFree(s.id) > 0; }).map(function (s) { return '<button type="button" data-a="place" data-v="k:' + s.id + '" aria-label="キラキラの ' + s.name + 'を はる" style="border-color:#f0abfc;background:linear-gradient(160deg,#fff,#fdf4ff)">' + kiraWrap(s.id, svg(s.id, 44), 44) + '<span class="cnt" style="background:#db2777;color:#fff">✨' + kFree(s.id) + '</span></button>'; }).join("");
    var tools = ui.sel >= 0 && pg[ui.sel] ? '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:8px">' +
      '<button type="button" class="stk-mini" data-a="lock" style="' + (pg[ui.sel].lk ? '' : 'background:#db2777;color:#fff;border-color:#db2777') + '" aria-pressed="' + !!pg[ui.sel].lk + '">' + (pg[ui.sel].lk ? "📌 固定を はずす" : "📌 この 位置で 固定") + '</button>' + (pg[ui.sel].lk ? '' : '<button type="button" class="stk-mini" data-a="big">大きく</button><button type="button" class="stk-mini" data-a="small">小さく</button><button type="button" class="stk-mini" data-a="rot">まわす</button><button type="button" class="stk-mini" data-a="up">⬆ 1つ 前へ</button><button type="button" class="stk-mini" data-a="down">⬇ 1つ 後ろへ</button><button type="button" class="stk-mini" data-a="front">いちばん 前へ</button><button type="button" class="stk-mini" data-a="back">いちばん 後ろへ</button><button type="button" class="stk-mini" data-a="peel">はがす</button>') + '</div>'
      : '<div class="stk-note" style="text-align:center;margin-top:8px">下の シールを おすと ページに 出るよ。ゆびで 動かして、おすと えらべる。📌 固定した シールは 動かないよ。</div>';
    if (ui.sel >= 0 && pg[ui.sel] && pg[ui.sel].s === "qs_hatena") tools = qsToolHtml(pg[ui.sel]) + tools;
    return '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:8px">' + PAGE_IDX.map(function (i) { return '<button type="button" class="stk-mini" data-a="page" data-v="' + i + '" aria-pressed="' + (ui.page === i) + '">' + (i + 1) + ' ' + pageBg(i).n + '（' + boardLen(boardKey(i)) + '）</button>'; }).join("") + '</div>' +
      (ui.edit ? editHtml() : '<div class="stk-page" id="stk-page" style="background:' + pageBg(ui.page).css + '">' + items + '</div>') + (ui.edit ? photoPanelHtml() : tools) +
      (ui.edit ? '' : '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:6px"><button type="button" class="stk-mini" data-a="undo"' + ((ui.hist || []).length ? '' : ' disabled style="opacity:.45"') + '>↶ 1つ もどす</button><button type="button" class="stk-mini" data-a="reset0"' + (ui.snap0 && ui.snap0 !== snapNow() ? '' : ' disabled style="opacity:.45"') + '>⟲ ひらいた ときに もどす</button></div>') +
      (pg.length ? '<div style="display:flex;gap:6px;justify-content:center;margin-top:6px"><button type="button" class="stk-mini" data-a="lockall">📌 ぜんぶ 固定</button><button type="button" class="stk-mini" data-a="unlockall">ぜんぶ 固定を はずす</button></div>' : '') +
      '<div style="text-align:center;margin-top:6px"><button type="button" class="stk-mini" data-a="bgopen" aria-pressed="' + !!ui.bgOpen + '">🖼 背景を かえる</button></div>' + (ui.bgOpen ? bgPickHtml() : '') +
      '<div class="stk-h">手もちの シール</div>' + (tray ? '<div class="stk-tray">' + tray + '</div>' : '<div class="stk-note">はれる シールが ないよ。「あつめる」で ふくろを あけよう。</div>') +
      nkTrayHtml(pg) +
      (ui.edit ? '' : txtPanelHtml());
  }
  function nkTrayHtml(pg) {
    var l = nkList(); if (!l.length) return "";
    var on = {}; pg.forEach(function (x) { if (isNk(x)) on[x.s] = 1; });
    return '<div class="stk-h">🐣 なかま・アバターの シール <span style="font-size:10.5px;color:#7c3aed">（へらないよ。1つの 背景に 1ぴき 1まい）</span></div><div class="stk-tray">' +
      l.map(function (x) { var used = !!on[x.k]; return '<button type="button" data-a="nkplace" data-v="' + x.k + '" aria-label="' + x.n + (used ? '（この ページに はって ある）' : 'を はる') + '"' + (used ? ' style="opacity:.4"' : ' style="border-color:#fcd34d;background:linear-gradient(160deg,#fff,#fffbeb)"') + '>' + nkSvg(x.k, 44) + '</button>'; }).join("") + '</div>';
  }
  function bgPickHtml() {
    var d = ensure(), cur = d.stickerPageBg[ui.page];
    return '<div class="stk-note" style="text-align:center;margin-top:6px">この ページの 背景を えらぼう。🔒 は ' + BG_COST + 'Q で 買えるよ（1回 買えば どの ページでも ずっと 使える）。いまの Q：' + Number((window.saveData || {}).q || 0) + '</div>' +
      '<div class="stk-grid" style="margin-top:6px">' + BGS.map(function (b) {
        var own = hasBg(b.id), on = cur === b.id || (!BGBY[cur] && pageBg(ui.page).id === b.id), zs = b.season ? bgSeason(b) : null;
        return '<button type="button" class="c' + (on ? " pick" : "") + '" data-a="bg" data-v="' + b.id + '" style="cursor:pointer;padding:4px" aria-label="' + b.n + (own ? '' : zs ? (inSeason(zs) ? '（いまだけ ただ）' : '（' + zs.from + 'から）') : '（' + BG_COST + 'Q）') + '"><div style="height:44px;border-radius:10px;background:' + b.css + '"></div><div class="nm">' + b.n + (boardLen(b.id) ? ' 🎀' + boardLen(b.id) : '') + '<br>' + (own ? (on ? '✓ つかってる' : 'つかう') : zs ? (inSeason(zs) ? zs.icon + ' いまだけ ただ！' : '🔒 ' + zs.from.replace('-', '/').replace(/^0/, '') + 'から') : '🔒 ' + BG_COST + 'Q') + '</div></button>';
      }).join("") + photoCardsHtml() + '</div>' +
      (isPhoto(cur) && photoGet(pid(cur)) ? '<div style="text-align:center;margin-top:6px"><button type="button" class="stk-mini" data-a="photodel">🗑 この しゃしんを けす</button></div>' : '') +
      '<div class="stk-note" style="text-align:center;margin-top:4px">📷 しゃしんは ' + PHOTO_MAX + 'まいまで のこせるよ（いま ' + photoList().length + 'まい）。この たんまつの 中だけに のこるよ。人の かおや 名前・住所が うつらない ように とろう。</div>';
  }
  function photoCardsHtml() {
    var d = ensure(), cur = d.stickerPageBg[ui.page], list = photoList(), full = list.length >= PHOTO_MAX;
    return list.map(function (k) {
      var bid = "photo:" + k, on = cur === bid, n = boardLen(bid);
      return '<button type="button" class="c' + (on ? " pick" : "") + '" data-a="bgphoto" data-v="' + k + '" style="cursor:pointer;padding:4px" aria-label="とった しゃしん"><div style="height:44px;border-radius:10px;background:' + photoCss(photoGet(k)) + '"></div><div class="nm">しゃしん' + (n ? ' 🎀' + n : '') + '<br>' + (on ? "つかってる" : "つかう") + '</div></button>';
    }).join("") +
      '<button type="button" class="c" data-a="photo" style="cursor:pointer;padding:4px" aria-label="しゃしんを とって 背景に する（' + PHOTO_COST + 'Q）"' + (full ? ' disabled' : '') + '><div style="height:44px;border-radius:10px;background:#fdf4ff;display:flex;align-items:center;justify-content:center;font-size:24px">📷</div><div class="nm">' + (full ? "いっぱい" : "しゃしんを とる") + '<br>' + (full ? list.length + "/" + PHOTO_MAX : PHOTO_COST + "Q") + '</div></button>';
  }
  function bindPage() {
    var page = document.getElementById("stk-page"); if (!page) return;
    var drag = null;
    page.onpointerdown = function (e) {
      var it = e.target.closest(".stk-it");
      if (!it) { if (ui.sel !== -1) { ui.sel = -1; render(); } return; }
      var pgArr = board(ui.page);
      // 重なって いる とき：えらんで いる シールが 指の 下に あれば それを 動かす。なければ いちばん 上の 固定して いない シール。
      // 固定した シールは 動かさない（ほかの シールを 動かそうと して いっしょに ずれる のを ふせぐ）
      if (document.elementsFromPoint) {
        var hits = document.elementsFromPoint(e.clientX, e.clientY).filter(function (el) { return el.classList && el.classList.contains("stk-it"); });
        var selHit = hits.filter(function (el) { return Number(el.getAttribute("data-i")) === ui.sel; })[0];
        var free1 = hits.filter(function (el) { return !el.classList.contains("lk"); })[0];
        it = selHit || free1 || it;
      }
      var i = Number(it.getAttribute("data-i")), rc = page.getBoundingClientRect(), x = pgArr[i];
      drag = { before: snapNow(), i: i, el: it, rc: rc, moved: false, lk: !!x.lk, sx: e.clientX, sy: e.clientY, dx: e.clientX - (rc.left + rc.width * x.x / 100), dy: e.clientY - (rc.top + rc.height * x.y / 100) };
      try { page.setPointerCapture(e.pointerId); } catch (er) {}
      e.preventDefault();
    };
    page.onpointermove = function (e) {
      if (!drag) return;
      var x = board(ui.page)[drag.i]; if (!x || drag.lk || x.lk) return;
      // 指が 少し ぶれた くらい（6px 未満）では 動かさない＝おして えらぶ だけで 位置が ずれない
      if (!drag.moved && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) < 6) return;
      var nx = Math.max(4, Math.min(96, (e.clientX - drag.dx - drag.rc.left) / drag.rc.width * 100)), ny = Math.max(4, Math.min(96, (e.clientY - drag.dy - drag.rc.top) / drag.rc.height * 100));
      if (Math.abs(nx - x.x) + Math.abs(ny - x.y) > 0.6) drag.moved = true;
      x.x = Math.round(nx * 10) / 10; x.y = Math.round(ny * 10) / 10; drag.el.style.left = x.x + "%"; drag.el.style.top = x.y + "%";
    };
    page.onpointerup = page.onpointercancel = function () {
      if (!drag) return;
      var i = drag.i, moved = drag.moved, before = drag.before; drag = null;
      if (moved) { save(); pushHist(before); }
      if (ui.sel !== i || moved) { ui.sel = i; render(); }
    };
  }

  /* ---- あつめる ---- */
  function getHtml() {
    var d = ensure(), k = d.stickerDay.k;
    var kinds = Object.keys(KINDS).map(function (id) { return '<span class="stk-mini" style="cursor:default;' + (k[id] ? "background:#ede9fe;" : "") + '">' + (k[id] ? "✓ " : "") + KINDS[id] + '</span>'; }).join(" ");
    var grid = LIST.map(function (s) { var c = owned(s.id), se = SERIES[s.id], kc = kOwned(s.id), need = kiraNeed(s), canK = s.id !== "qs_hatena" && !LIMITED[s.id] && free(s.id) >= need;
      return '<div class="c r' + s.r + (c || kc ? "" : " no") + (kc ? " hk" : "") + '">' + (kc ? kiraWrap(s.id, svg(s.id, 46), 46) : svg(s.id, 46)) + (c ? '<span class="cnt">' + c + '</span>' : '') + (kc ? '<span class="kcnt">✨' + kc + '</span>' : '') +
        '<div class="nm">' + (c || kc ? s.name : "？？？") + '<br>' + "★★★★".slice(0, s.r) + (se ? '<br><span style="color:#0369a1">' + SERIES_ICON[se] + se + 'で 出やすい</span>' : '') + (LIMITED[s.id] ? '<br><span style="color:#be185d">' + LIMITED[s.id] + (s.id.indexOf("tb_") === 0 ? 'で もらえる' : 'で へんしん') + '</span>' : '') + (SEASON_OF[s.id] ? '<br><span style="color:#c2410c">' + SEASON_OF[s.id].icon + ' きせつ げんてい（' + SEASON_OF[s.id].from.replace("-", "/") + '〜' + SEASON_OF[s.id].to.replace("-", "/") + '）</span>' : '') + '</div>' +
        (canK ? '<button type="button" class="stk-kbtn" data-a="kira" data-v="' + s.id + '" aria-label="' + s.name + 'を ' + need + 'まい つかって キラキラに する">✨キラに する<br><small>' + need + 'まい → 1まい</small></button>' : '') + '</div>'; }).join("");
    var sh = shardData(), bar = function (v, max, c) { return '<div style="height:10px;background:rgba(255,255,255,.25);border-radius:999px;overflow:hidden;margin:4px 0"><div style="height:100%;width:' + Math.round(v / max * 100) + '%;background:' + c + ';border-radius:999px"></div></div>'; };
    var shardBox = '<div style="background:#fff;border:2px solid #ddd6fe;border-radius:16px;padding:10px 12px;margin-top:10px">' +
      '<div style="font-size:13px;font-weight:900;color:#5b21b6">🧩 シールの かけら：' + sh.stickerShards + '／' + SHARD_PACK + '</div>' + bar(sh.stickerShards, SHARD_PACK, "linear-gradient(90deg,#a78bfa,#f472b6)").replace("rgba(255,255,255,.25)", "#ede9fe") +
      '<div style="font-size:12px;font-weight:800;color:#6b5a85">🎫 えらべる シール券まで：' + sh.stickerTicketProg + '／' + TICKET_AT + '（もって いる 券：' + sh.stickerTickets + 'まい）</div>' + bar(sh.stickerTicketProg, TICKET_AT, "#fbbf24").replace("rgba(255,255,255,.25)", "#fef3c7") +
      '<div class="stk-note">ステージで 1回目に 正解すると かけら +1。よく 考えて 正解すると +2。10こで ふくろ 1つ（今日 あと ' + Math.max(0, dayCap() - sh.stickerShardDay.n) + 'こ あつめられるよ）。その 教科の シリーズが 出やすい！</div>' +
      (sh.stickerTickets > 0 ? '<div style="text-align:center;margin-top:6px"><button type="button" class="stk-btn" data-a="ticket">🎫 券で すきな シールを えらぶ</button></div>' : '') +
      (ui.ticket && sh.stickerTickets > 0 ? ticketHtml() : '') + '</div>';
    return '<div style="text-align:center;background:linear-gradient(135deg,#1f1b2e,#4c1d95);border-radius:18px;padding:14px;color:#fff">' +
      '<div style="font-size:15px;font-weight:900;color:#fde68a">🎁 シールの ふくろ：' + d.stickerPacks + 'つ</div>' +
      '<div style="margin:10px 0"><button type="button" class="stk-btn" data-a="open"' + (d.stickerPacks ? "" : " disabled") + '>ふくろを あける</button></div>' +
      '<div style="font-size:11px;font-weight:700;line-height:1.7;color:#ddd6fe">学習を 1つ 終えると 1ふくろ。同じ 種類は 1日 1ふくろまで。<br>今日 もらった もの：</div><div style="margin-top:6px;display:flex;gap:5px;justify-content:center;flex-wrap:wrap">' + kinds + '</div></div>' +
      (seasonNow() ? '<div style="margin-top:10px;background:linear-gradient(135deg,#431407,#7c2d12);color:#fed7aa;border-radius:16px;padding:10px 12px;text-align:center;font-weight:900;font-size:13px">' + seasonNow().icon + ' いまは「' + seasonNow().n + '」の きせつ！ ' + seasonNow().to.replace("-", "/") + ' まで、ふくろから きせつ げんていの シールが 出るよ<div style="margin-top:6px">' + seasonNow().ids.map(function (id) { return '<span style="display:inline-block;line-height:0;margin:2px;' + (owned(id) ? '' : 'filter:brightness(0) invert(.75)') + '">' + svg(id, 34) + '</span>'; }).join("") + '</div></div>' : '') +
      missionHtml() + shardBox +
      '<div class="stk-h">シール ずかん（' + totalOwned() + '／' + LIST.length + '）</div><div class="stk-grid">' + grid + '</div>';
  }
  // えらべる シール券：まだ もって いない ★1〜★3 から 1まい えらぶ
  // ★2026-11-06（保護者）★4 も えらべる：券 1まい ＋ ダブった シール 3まい（★1〜★3・ちがう シールでも OK）を ささげる。
  //   ささげる のは「はって いない」「1まいは のこる」分だけ（はった シール・さいごの 1まいは へらない）。げんてい・問題シールは つかわない。
  var T4_GIVE = 3;
  function spareList() {
    var out = [];
    LIST.forEach(function (s) {
      if (s.r > 3 || LIMITED[s.id] || s.id === "qs_hatena" || (ui.t4ng && ui.t4ng[s.id])) return;
      var n = Math.min(free(s.id), owned(s.id) - 1);
      for (var k = 0; k < n; k++) out.push(s);
    });
    // ★の 小さい ものから、たくさん ダブって いる ものから つかう
    out.sort(function (a, b) { return a.r - b.r || (owned(b.id) - owned(a.id)); });
    return out;
  }
  function t4Pick() {
    // ちがう シールから 1まいずつ じゅんばんに（★の 小さい・ダブりの 多い もの から）。たりなければ 同じ シールから もう1まい
    var sp = spareList(), left = {}, ids = [], pick = [];
    sp.forEach(function (s) { if (!left[s.id]) { left[s.id] = 0; ids.push(s); } left[s.id]++; });
    while (pick.length < T4_GIVE) { var any = false; ids.forEach(function (s) { if (pick.length < T4_GIVE && left[s.id] > 0) { left[s.id]--; pick.push(s); any = true; } }); if (!any) break; }
    return pick.length >= T4_GIVE ? pick : null;
  }
  function ticketHtml() {
    var pool = LIST.filter(function (s) { return s.r <= 3 && !owned(s.id) && !offSeason(s.id) && !LIMITED[s.id] && s.id !== "qs_hatena"; });
    if (!pool.length) pool = LIST.filter(function (s) { return s.r <= 3 && !offSeason(s.id) && !LIMITED[s.id]; });
    var p4 = LIST.filter(function (s) { return s.r === 4 && !offSeason(s.id) && !LIMITED[s.id]; });
    p4.sort(function (a, b) { return (owned(a.id) ? 1 : 0) - (owned(b.id) ? 1 : 0); });
    var spN = spareList().length, pick = t4Pick();
    var t4 = '';
    var ngIds = Object.keys(ui.t4ng || {}).filter(function (k) { return ui.t4ng[k] && BY[k]; });
    var ngRow = ngIds.length ? '<div style="font-size:11.5px;font-weight:800;color:#6b5a85;margin-top:6px">🚫 ささげない シール（おすと もどす）：</div><div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:4px">' +
      ngIds.map(function (k) { return '<button type="button" class="stk-mini img" data-a="t4ok1" data-v="' + k + '" aria-label="' + BY[k].name + ' を もどす" style="padding:3px 6px;line-height:0;opacity:.6">' + svg(k, 30) + '</button>'; }).join("") + '</div>' : '';
    if (ui.t4 && BY[ui.t4]) {
      // ★2026-11-06（保護者）自動で えらぶ だけに しない：「この シールを ささげます」と 見せて、ダメな シールは はずせる。はい を おすまで へらない
      t4 = '<div style="margin:8px 0;background:#fdf4ff;border:2px solid #f0abfc;border-radius:16px;padding:10px;text-align:center">' +
        '<div style="font-size:13px;font-weight:900;color:#86198f">★4「' + BY[ui.t4].name + '」と こうかん</div>' +
        '<div style="margin:6px 0;line-height:0">' + svg(ui.t4, 56) + '</div>' +
        (pick ? '<div style="font-size:12.5px;font-weight:900;color:#4c1d95">この シールを ささげます。いい？</div>' +
          '<div style="font-size:11px;font-weight:700;color:#6b5a85">ダメな シールは「🚫 ダメ」を おしてね（ほかの ダブりに かわるよ）</div>' +
          '<div style="display:flex;gap:8px;justify-content:center;margin:6px 0 4px;flex-wrap:wrap">' +
          pick.map(function (s) { return '<div style="display:flex;flex-direction:column;align-items:center;gap:3px;background:#fff;border:2px solid #e9d5ff;border-radius:12px;padding:5px 6px"><span style="line-height:0">' + svg(s.id, 40) + '</span><span style="font-size:10.5px;font-weight:800;max-width:64px">' + s.name + '</span><button type="button" class="stk-mini" data-a="t4ng" data-v="' + s.id + '" style="padding:2px 8px;font-size:11px">🚫 ダメ</button></div>'; }).join("") + '</div>' + ngRow +
          '<div style="margin-top:8px"><button type="button" class="stk-btn" data-a="ticket4ok" data-v="' + ui.t4 + '">はい、ささげて こうかん！</button> <button type="button" class="stk-mini" data-a="ticket4no">やめる</button></div>'
          : '<div style="font-size:12px;font-weight:800;color:#9a3412;margin:6px 0">ささげて いい ダブりが 3まい たりないよ</div>' + ngRow + '<div style="margin-top:6px"><button type="button" class="stk-mini" data-a="ticket4no">やめる</button></div>') +
        '</div>';
    }
    return '<div class="stk-note" style="text-align:center;margin:8px 0 4px">ほしい シールを おしてね</div><div class="stk-grid">' + pool.map(function (s) {
      return '<button type="button" class="c r' + s.r + '" data-a="ticketpick" data-v="' + s.id + '" style="cursor:pointer">' + svg(s.id, 42) + '<div class="nm">' + s.name + '<br>' + "★★★★".slice(0, s.r) + '</div></button>';
    }).join("") + '</div>' +
      '<div class="stk-h">★4 は 券 ＋ ダブった シール 3まい（ちがう シールでも OK）</div>' +
      (pick ? '' : '<div class="stk-note" style="text-align:center">はって いない ダブりが あと ' + (T4_GIVE - spN) + 'まい で えらべるよ</div>') + t4 +
      '<div class="stk-grid">' + p4.map(function (s) {
        return '<button type="button" class="c r4' + (ui.t4 === s.id ? ' pick' : '') + '" data-a="ticket4" data-v="' + s.id + '" style="cursor:pointer' + (pick ? '' : ';opacity:.45') + '"' + (pick ? '' : ' disabled') + '>' + svg(s.id, 42) + '<div class="nm">' + s.name + (owned(s.id) ? '' : ' 🆕') + '<br>★★★★</div></button>';
      }).join("") + '</div>';
  }

  /* ---- きせかえ ---- */
  function wearKey() { return ui.target === "avatar" ? "avatar" : (curFriend() ? curFriend().id : ""); }
  function wearHtml() {
    var d = ensure(), f = curFriend(), key = wearKey(), w = d.stickerWear[key] || {};
    var prev = ui.target === "avatar" ? (typeof window.avatarSvg === "function" ? (window.avatarSvg(d.selectedAvatar, "happy") || "") : "") : (f ? f.svg("happy") : "");
    var slots = SLOTS.map(function (sl) {
      var opts = LIST.filter(function (s) { return s.wear === sl[0] && (owned(s.id) > 0 || kOwned(s.id) > 0); });
      var trs = Object.keys(TREASURE_WEAR).filter(function (id) { return TREASURE_WEAR[id].slot === sl[0] && treasureOwned(TREASURE_WEAR[id].t); });
      return '<div class="stk-h">' + sl[1] + '</div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' +
        '<button type="button" class="stk-mini" data-a="wear" data-v="' + sl[0] + ':" aria-pressed="' + (!w[sl[0]]) + '">なし</button>' +
        (opts.length ? opts.map(function (s) { return '<button type="button" class="stk-mini img" style="padding:3px 6px;line-height:0" data-a="wear" data-v="' + sl[0] + ':' + s.id + '" aria-pressed="' + (w[sl[0]] === s.id) + '" aria-label="' + s.name + '">' + svg(s.id, 38) + '</button>'; }).join("") : (trs.length ? '' : '<span class="stk-note">まだ もって いないよ</span>')) +
        trs.map(function (id) { return '<button type="button" class="stk-mini img" style="padding:3px 6px;line-height:0;position:relative" data-a="wear" data-v="' + sl[0] + ':' + id + '" aria-pressed="' + (w[sl[0]] === id) + '" aria-label="進化したお宝 ' + treasureName(TREASURE_WEAR[id].t) + '">' + trSvg(id, 38) + '<span style="position:absolute;right:-3px;top:-5px;font-size:11px;line-height:1">✨</span></button>'; }).join("") + '</div>';
    }).join("");
    return '<div style="display:flex;gap:6px;justify-content:center;margin-bottom:8px"><button type="button" class="stk-mini" data-a="target" data-v="friend" aria-pressed="' + (ui.target === "friend") + '">なかま（' + (f ? f.name : "") + '）</button><button type="button" class="stk-mini" data-a="target" data-v="avatar" aria-pressed="' + (ui.target === "avatar") + '">アバター</button></div>' +
      (prev ? '<div class="stk-prev">' + prev + '</div>' : '<div class="stk-note" style="text-align:center;padding:14px">この アバターは 絵が ないので かざれないよ。なかまを かざって みよう。</div>') +
      pickerHtml() +
      '<div class="stk-note" style="text-align:center;margin-top:6px">かざりは 見た目だけ。なかまごとに おぼえるよ。ホームの 絵にも 出るよ。✨ は 進化したお宝（★5。つけても へらないよ）。</div>' + slots;
  }
  function pickerHtml() {
    var d = ensure();
    if (ui.target === "avatar") {
      var sel = d.selectedAvatar || "🐣";
      return '<div class="stk-h">アバターを かえる</div><div class="stk-tray">' + myAvatars().map(function (e) {
        var art = window.avatarHtml ? window.avatarHtml(e.id, e.icon, "normal") : e.icon;
        return '<button type="button" data-a="pickav" data-v="' + esc(e.icon) + '" aria-label="' + esc(e.name) + '" style="width:52px;height:52px;font-size:28px;line-height:1;' + (sel === e.icon ? 'border-color:#db2777;box-shadow:0 0 0 2px #fbcfe8' : '') + '"><div style="width:44px;height:44px;margin:auto;display:flex;align-items:center;justify-content:center">' + art + '</div></button>';
      }).join("") + '</div>';
    }
    var cur = curFriend();
    return '<div class="stk-h">なかまを かえる</div><div class="stk-tray">' + myFriends().map(function (f) {
      return '<button type="button" data-a="pickfr" data-v="' + esc(f.id) + '" aria-label="' + esc(f.name) + '" style="width:52px;height:52px;' + (cur && cur.id === f.id ? 'border-color:#db2777;box-shadow:0 0 0 2px #fbcfe8' : '') + '"><div style="width:44px;height:44px;margin:auto">' + f.svg("normal") + '</div></button>';
    }).join("") + '</div>';
  }

  /* ---- プレゼント ---- */
  function me() { return window.playerId || ""; }
  function others() { return FAMILY.indexOf(me()) >= 0 ? FAMILY.filter(function (x) { return x !== me(); }) : [me()]; } // 家族 いがい（テスト用）は 自分あてだけ
  function giftHtml() {
    var d = ensure(), left = Math.max(0, GIFT_PER_DAY - (d.stickerDay.g || 0)), os = others();
    if (!ui.giftTo || os.indexOf(ui.giftTo) < 0) ui.giftTo = os[0];
    var can = LIST.filter(function (s) { return free(s.id) > 0; });
    var grid = can.map(function (s) { return '<button type="button" class="c r' + s.r + (ui.giftPick === s.id ? " pick" : "") + '" style="cursor:pointer;font:inherit" data-a="gpick" data-v="' + s.id + '" aria-pressed="' + (ui.giftPick === s.id) + '">' + svg(s.id, 44) + '<span class="cnt">' + free(s.id) + '</span><div class="nm">' + s.name + '</div></button>'; }).join("");
    var inbox = ui.inbox === null ? '<button type="button" class="stk-mini" data-a="check"' + (ui.busy ? " disabled" : "") + '>' + (ui.busy ? "たしかめて います…" : "とどいて いるか たしかめる") + '</button>'
      : ui.inbox.length ? ui.inbox.map(function (o) { return '<div style="display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #fbcfe8;border-radius:14px;padding:6px 10px;margin-top:6px">' + svg(o.s, 40) + '<div style="font-size:12.5px;font-weight:900">' + esc(o.from) + ' から「' + BY[o.s].name + '」が とどいたよ</div></div>'; }).join("")
        : '<div class="stk-note">今は とどいて いないよ。</div>';
    var sent = d.stickerOut.slice(-5).reverse().map(function (o) { return BY[o.s] ? '<span class="stk-mini" style="cursor:default;padding:3px 8px">' + esc(o.t) + ' へ ' + BY[o.s].name + '</span>' : ""; }).join(" ");
    return '<div class="stk-h" style="margin-top:2px">📬 とどいた プレゼント</div>' + inbox +
      '<div class="stk-h">💌 おくる（今日は あと ' + left + 'まい）</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">' + os.map(function (o) { return '<button type="button" class="stk-mini" data-a="gto" data-v="' + esc(o) + '" aria-pressed="' + (ui.giftTo === o) + '">' + esc(o) + ' へ</button>'; }).join("") + '</div>' +
      (can.length ? '<div class="stk-grid">' + grid + '</div>' : '<div class="stk-note">おくれる シールが ないよ（ページに はった 分は おくれない）。</div>') +
      '<div style="text-align:center;margin-top:10px"><button type="button" class="stk-btn" data-a="send"' + (ui.giftPick && left > 0 && free(ui.giftPick) > 0 ? "" : " disabled") + '>' + (ui.giftPick && BY[ui.giftPick] ? "「" + BY[ui.giftPick].name + "」を " : "") + 'おくる</button></div>' +
      '<div class="stk-note" style="margin-top:8px">おくった シールは 手もちから 1まい へる。相手が シール帳の「プレゼント」を 開くと とどくよ。</div>' +
      (sent ? '<div class="stk-h">さいきん おくった もの</div><div style="display:flex;gap:5px;flex-wrap:wrap">' + sent + '</div>' : '');
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function sendGift() {
    var d = ensure(), id = ui.giftPick, to = ui.giftTo;
    if (!BY[id] || others().indexOf(to) < 0 || free(id) < 1 || (d.stickerDay.g || 0) >= GIFT_PER_DAY) return;
    d.stickers[id] -= 1; if (d.stickers[id] <= 0) { delete d.stickers[id]; Object.keys(d.stickerWear).forEach(function (k) { SLOTS.forEach(function (sl) { if (d.stickerWear[k][sl[0]] === id) delete d.stickerWear[k][sl[0]]; }); }); }
    d.stickerDay.g = (d.stickerDay.g || 0) + 1;
    d.stickerOut.push({ i: me() + "-" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), t: to, s: id, a: today() });
    if (d.stickerOut.length > OUT_MAX) d.stickerOut = d.stickerOut.slice(-OUT_MAX);
    save(); log("おくった → " + to + "：★" + BY[id].r + " " + BY[id].name + " のこり" + (d.stickers[id] || 0) + "まい");
    ui.giftPick = ""; toast("💌 " + esc(to) + " へ「" + BY[id].name + "」を おくったよ"); render();
  }
  // ほかの 人の セーブは 読むだけ（GAS の LOGIN は 読み取り専用）。書きこむのは 自分の セーブだけ
  function checkInbox() {
    if (ui.busy || typeof window.postToGAS !== "function") { if (typeof window.postToGAS !== "function") { ui.inbox = []; render(); } return; }
    ui.busy = true; render();
    var my = me(), got = [];
    others().reduce(function (p, who) {
      return p.then(function () { return window.postToGAS({ action: "LOGIN", playerId: who }); }).then(function (res) {
        var out = res && res.status === "SUCCESS" && res.playerData && Array.isArray(res.playerData.stickerOut) ? res.playerData.stickerOut : [];
        var d = ensure();
        out.forEach(function (o) {
          if (!o || o.t !== my || !BY[o.s] || d.stickerSeen.indexOf(o.i) >= 0) return;
          d.stickers[o.s] = (d.stickers[o.s] || 0) + 1; d.stickerSeen.push(o.i); got.push({ from: who, s: o.s });
          log("うけとった ← " + who + "：★" + BY[o.s].r + " " + BY[o.s].name);
        });
      }).catch(function (e) { console.error("[sticker] inbox", who, e); });
    }, Promise.resolve()).then(function () {
      var d = ensure(); if (d.stickerSeen.length > SEEN_MAX) d.stickerSeen = d.stickerSeen.slice(-SEEN_MAX);
      if (got.length) save();
      ui.busy = false; ui.inbox = got; render();
    });
  }

  var MUT = { place: 1, nkplace: 1, txtplace: 1, lockall: 1, unlockall: 1, lock: 1, big: 1, small: 1, rot: 1, front: 1, back: 1, up: 1, down: 1, peel: 1 };
  function act(a, v, b) {
    if (a === "undo") { if (!ui.hist || !ui.hist.length) return; restoreBoards(ui.hist.pop()); toast("↶ 1つ もどしたよ"); return render(); }
    if (a === "reset0") { if (!ui.snap0) return; var cur0 = snapNow(); if (cur0 === ui.snap0) return; pushHist(cur0); restoreBoards(ui.snap0); toast("⟲ ひらいた ときの はり方に もどしたよ（「1つ もどす」で とりけせるよ）"); return render(); }
    var before = MUT[a] ? snapNow() : null;
    var r = act0(a, v, b);
    if (before !== null && snapNow() !== before) { pushHist(before); if (ui.tab === "book") render(); }
    return r;
  }
  function act0(a, v) {
    var d = ensure(), pg = board(ui.page), x = pg && pg[ui.sel];
    if (a === "close") return close();
    if (a === "tab") { ui.tab = v; ui.sel = -1; if (v === "gift") ui.inbox = null; return render(); }
    if (a === "page") { ui.page = Number(v); ui.sel = -1; return render(); }
    if (a === "open") return window.openStickerPack();
    if (a === "place" && String(v).indexOf("k:") === 0) {
      var kid = String(v).slice(2); if (kFree(kid) < 1) return; if (pg.length >= PAGE_MAX) { toast("この ページは いっぱい（" + PAGE_MAX + "まいまで）"); return; }
      pg.push({ s: kid, kira: 1, x: 30 + Math.round(Math.random() * 40), y: 30 + Math.round(Math.random() * 40), z: 1, r: 0 }); ui.sel = pg.length - 1; save(); return render();
    }
    if (a === "nkplace") {
      if (!nkOk(v)) return; if (pg.some(function (y) { return y.s === v; })) { toast(nkName(v) + "は この ページに もう いるよ"); return; }
      if (pg.length >= PAGE_MAX) { toast("この ページは いっぱい（" + PAGE_MAX + "まいまで）"); return; }
      pg.push({ s: v, x: 30 + Math.round(Math.random() * 40), y: 30 + Math.round(Math.random() * 40), z: 1, r: 0 }); ui.sel = pg.length - 1; save(); return render();
    }
    if (a === "kira") return kiraCraft(v);
    if (a === "place") {
      if (free(v) < 1) return; if (pg.length >= PAGE_MAX) { toast("この ページは いっぱい（" + PAGE_MAX + "まいまで）"); return; }
      pg.push({ s: v, x: 30 + Math.round(Math.random() * 40), y: 30 + Math.round(Math.random() * 40), z: 1, r: 0 }); ui.sel = pg.length - 1; save(); return render();
    }
    if (a === "mclaim") {
      var mo = mission(); if (!mo.m.done || mo.m.got) return;
      mo.m.got = 1; d.stickerPacks += 1; addTag(mo.def.rw); save(); log("🎯 ミッションの ごほうび：" + RW_NAME[mo.def.rw]);
      toast("🎁 " + RW_NAME[mo.def.rw] + " を 1つ もらったよ！"); return render();
    }
    if (a === "qsq") { if (!x || x.s !== "qs_hatena" || x.kira || x.qd === today()) return; var pk = qsPick(); if (!pk) { toast("もんだいが 見つからなかったよ"); return; } ui.qs = { i: ui.sel, k: boardKey(ui.page), q: pk.q, ord: pk.ord, sid: pk.sid }; return render(); }
    if (a === "qsa") {
      if (!ui.qs || ui.qs.res || ui.qs.i !== ui.sel || ui.qs.k !== boardKey(ui.page) || !x) return;
      var okq = Number(v) === ui.qs.q.c; ui.qs.res = okq ? "ok" : "ng";
      if (okq) { x.kira = 1; addShards(2); } else x.qd = today();
      log("❓ 問題シール " + (okq ? "正解 → キラキラ" : "まちがい") + "（" + ui.qs.sid + "）"); save(); return render();
    }
    if (a === "qsclose") { ui.qs = null; return render(); }
    if (a === "ticket") { ui.ticket = !ui.ticket; return render(); }
    if (a === "ticket4") { if (!t4Pick() && !ui.t4) return; ui.t4 = ui.t4 === v ? "" : v; return render(); }
    if (a === "t4ng") { ui.t4ng = ui.t4ng || {}; ui.t4ng[v] = 1; return render(); }
    if (a === "t4ok1") { if (ui.t4ng) delete ui.t4ng[v]; return render(); }
    if (a === "ticket4no") { ui.t4 = ""; ui.t4ng = {}; return render(); }
    if (a === "ticket4ok") {
      var d4 = shardData(), s4 = BY[v], pk = t4Pick(); if (!s4 || s4.r !== 4 || LIMITED[v] || offSeason(v) || d4.stickerTickets < 1 || !pk) return;
      pk.forEach(function (x) { d4.stickers[x.id] = Math.max(1, (d4.stickers[x.id] || 0) - 1); });
      d4.stickerTickets -= 1; var nw4 = !d4.stickers[v]; d4.stickers[v] = (d4.stickers[v] || 0) + 1; ui.ticket = false; ui.t4 = ""; ui.t4ng = {};
      save(); log("🎫 券＋ダブり3まい（" + pk.map(function (x) { return x.name; }).join("・") + "）で ★4 " + s4.name + (nw4 ? " NEW" : "")); reveal(s4, nw4); return;
    }
    if (a === "ticketpick") {
      var dd = shardData(), tk = BY[v]; if (!tk || tk.r > 3 || dd.stickerTickets < 1) return;
      dd.stickerTickets -= 1; var nw = !dd.stickers[v]; dd.stickers[v] = (dd.stickers[v] || 0) + 1; ui.ticket = false;
      save(); log("🎫 券で えらんだ ★" + tk.r + " " + tk.name + (nw ? " NEW" : "")); reveal(tk, nw); return;
    }
    if (a === "txtc") { ui.txtC = Number(v) || 0; return render(); }
    if (a === "txtplace") {
      var tt = txtClean(ui.txt); if (!tt) { toast("✏️ 文字を 書いてね"); return; }
      if (txtCount(pg) >= TXT_MAX) { toast("文字シールは 1つの 背景に " + TXT_MAX + "まいまで"); return; }
      if (pg.length >= PAGE_MAX) { toast("この ページは いっぱい（" + PAGE_MAX + "まいまで）"); return; }
      pg.push({ s: "txt", t: tt, c: ui.txtC || 0, x: 50, y: 20 + Math.round(Math.random() * 60), z: 1, r: 0 }); ui.sel = pg.length - 1; ui.txt = "";
      log("文字シール「" + tt + "」"); save(); return render();
    }
    if (a === "target") { ui.target = v; return render(); }
    if (a === "wear") {
      var p = v.split(":"), key = wearKey(); if (!key) return;
      d.stickerWear[key] = d.stickerWear[key] || {};
      if (p[1]) d.stickerWear[key][p[0]] = p[1]; else delete d.stickerWear[key][p[0]];
      save(); refreshMain(); return render();
    }
    if (a === "pickfr") {
      if (!(window.MASCOTS && window.MASCOTS.isUnlocked && window.MASCOTS.isUnlocked(v))) return;
      d.selectedFriend = v; save(); refreshMain(); return render();
    }
    if (a === "pickav") {
      if (!myAvatars().some(function (e) { return e.icon === v; })) return;
      d.selectedAvatar = v; save(); refreshMain(); return render();
    }
    if (a === "gto") { ui.giftTo = v; return render(); }
    if (a === "gpick") { ui.giftPick = ui.giftPick === v ? "" : v; return render(); }
    if (a === "send") return sendGift();
    if (a === "check") return checkInbox();
    if (a === "bgopen") { ui.bgOpen = !ui.bgOpen; return render(); }
    if (a === "photo") { if (photoList().length >= PHOTO_MAX) { toast("しゃしんは " + PHOTO_MAX + "まいまで。つかわない しゃしんを けしてから とろう"); return; } return takePhoto(); }
    if (a === "photodel") {
      var cid = d.stickerPageBg[ui.page]; if (!isPhoto(cid)) return;
      var nOn = boardLen(cid);
      if (!window.confirm("この しゃしんを けす？" + (nOn ? "（はって ある シール " + nOn + "まいは 手もちに もどるよ）" : "") + "\nけした しゃしんは もどせないよ。")) return;
      try { localStorage.removeItem(photoKey(pid(cid))); } catch (e) {}
      photoListSave(photoList().filter(function (k) { return k !== pid(cid); }));
      delete d.stickerBoards[cid]; d.stickerPageBg[ui.page] = BGS[ui.page].id; ui.sel = -1;
      log((ui.page + 1) + "ページの しゃしんを けした"); save(); return render();
    }
    if (a === "photono") { ui.photoPrev = null; ui.edit = null; return render(); }
    if (a === "erotl" || a === "erotr") { if (!ui.edit) return; ui.edit.rot = (ui.edit.rot + (a === "erotr" ? 1 : 3)) % 4; buildRot(); ui.edit.cx = ui.edit.cy = 0.5; ui.edit.zoom = 1; var rz = document.getElementById("stk-ez"); if (rz) rz.value = 100; return drawEdit(); }
    if (a === "ezin" || a === "ezout") { if (!ui.edit) return; ui.edit.zoom = Math.max(1, Math.min(4, ui.edit.zoom * (a === "ezin" ? 1.2 : 1 / 1.2))); var rz2 = document.getElementById("stk-ez"); if (rz2) rz2.value = Math.round(ui.edit.zoom * 100); return drawEdit(); }
    if (a === "bgphoto") {
      var bid = "photo:" + v; if (!photoGet(v)) return render();
      var usedP = PAGE_IDX.filter(function (j) { return j !== ui.page && boardKey(j) === bid; })[0];
      if (usedP !== undefined) { toast("その しゃしんは " + (usedP + 1) + "ページで つかって いるよ"); return; }
      d.stickerPageBg[ui.page] = bid; ui.sel = -1; save(); return render();
    }
    if (a === "photook") {
      var pq = Number((window.saveData || {}).q || 0);
      if (!ui.edit) return render();
      drawEdit(); var ecv = document.getElementById("stk-edit"); if (!ecv) return render();
      ui.photoPrev = ecv.toDataURL("image/jpeg", 0.72);
      if (pq < PHOTO_COST) { toast("あと " + (PHOTO_COST - pq) + "Q で しゃしんを 背景に できるよ"); return; }
      var nid = Date.now().toString(36), plist = photoList();
      if (plist.length >= PHOTO_MAX) { toast("しゃしんは " + PHOTO_MAX + "まいまで。つかわない しゃしんを けしてから とろう"); return; }
      try { localStorage.setItem(photoKey(nid), ui.photoPrev); } catch (e) { toast("この たんまつに しゃしんを 入れる 場所が たりないよ。つかわない しゃしんを けしてね"); return; }
      plist.push(nid); photoListSave(plist);
      window.saveData.q = pq - PHOTO_COST; d.stickerPageBg[ui.page] = "photo:" + nid; ui.photoPrev = null; ui.edit = null; ui.sel = -1;
      log((ui.page + 1) + "ページの 背景を しゃしんに した（" + PHOTO_COST + "Q）");
      if (window.updateUI) { try { window.updateUI(); } catch (e) {} }
      toast("📷 しゃしんを 背景に したよ"); save(); return render();
    }
    if (a === "bg") {
      var b = BGBY[v]; if (!b) return;
      var usedAt = PAGE_IDX.filter(function (j) { return j !== ui.page && boardKey(j) === v; })[0];
      if (usedAt !== undefined) { toast("「" + b.n + "」は " + (usedAt + 1) + "ページで つかって いるよ"); return; }
      if (!hasBg(v) && b.season) {
        var zb = bgSeason(b);
        if (!zb || !inSeason(zb)) { toast((zb ? zb.icon + " " + zb.from.replace("-", "/").replace(/^0/, "") + "から" : "季節に なったら") + " ただで もらえるよ"); return; }
        d.stickerBgs.push(v); log(zb.icon + " 季節の 背景「" + b.n + "」を もらった"); toast(zb.icon + " 季節の 背景「" + b.n + "」を もらったよ！ ずっと 使えるよ");
      }
      if (!hasBg(v)) {
        var q = Number((window.saveData || {}).q || 0);
        if (q < BG_COST) { toast("あと " + (BG_COST - q) + "Q で「" + b.n + "」が 買えるよ"); return; }
        if (!window.confirm(BG_COST + "Q で 背景「" + b.n + "」を 買う？")) return;
        window.saveData.q = q - BG_COST; d.stickerBgs.push(v);
        log("背景「" + b.n + "」を " + BG_COST + "Q で 買った");
        if (window.updateUI) { try { window.updateUI(); } catch (e) {} }
      }
      var had = boardLen(boardKey(ui.page));
      d.stickerPageBg[ui.page] = v; ui.sel = -1; save();
      if (had) toast("前の 背景の シールは その 背景に のこって いるよ。もどすと また 見られるよ");
      return render();
    }
    if (a === "lockall" || a === "unlockall") { pg.forEach(function (y) { if (a === "lockall") y.lk = 1; else delete y.lk; }); toast(a === "lockall" ? "この ページの シールを ぜんぶ 固定したよ 📌" : "固定を はずしたよ"); save(); return render(); }
    if (!x) return;
    if (a === "lock") { if (x.lk) delete x.lk; else x.lk = 1; save(); return render(); }
    if (x.lk && a !== "peel" && a !== "front" && a !== "back" && a !== "up" && a !== "down") return;
    if (a === "up") { if (ui.sel >= pg.length - 1) { toast("もう いちばん 前だよ"); return; } pg[ui.sel] = pg[ui.sel + 1]; pg[ui.sel + 1] = x; ui.sel += 1; }
    if (a === "down") { if (ui.sel <= 0) { toast("もう いちばん 後ろだよ"); return; } pg[ui.sel] = pg[ui.sel - 1]; pg[ui.sel - 1] = x; ui.sel -= 1; }
    if (a === "back") { pg.splice(ui.sel, 1); pg.unshift(x); ui.sel = 0; }
    if (a === "big") x.z = Math.min(2.2, Math.round(((x.z || 1) + 0.2) * 10) / 10);
    if (a === "small") x.z = Math.max(0.5, Math.round(((x.z || 1) - 0.2) * 10) / 10);
    if (a === "rot") x.r = ((x.r || 0) + 15) % 360;
    if (a === "front") { pg.splice(ui.sel, 1); pg.push(x); ui.sel = pg.length - 1; }
    if (a === "peel") { pg.splice(ui.sel, 1); ui.sel = -1; }
    save(); render();
  }

  /* ---------------- 学習の 終わりに ふくろを わたす ---------------- */
  function wrapLab() {
    var o = window.finishDynamicPractice;
    if (typeof o !== "function" || o._stkWrapped) return;
    var w = function () {
      var tot = (window.currentQuestions || []).length, cr = Number(window.dynamicPracticeCreditSum || 0), wasLab = !!window.dynamicPracticeModeActive;
      var r = o.apply(this, arguments);
      try { window.grantStickerPack("lab"); if (wasLab && tot > 0 && cr >= tot) mEvent("labpf"); } catch (e) {}
      return r;
    };
    w._stkWrapped = true; window.finishDynamicPractice = w;
  }
  // ホームの なかまの 絵は 気分が 変わった ときしか かき直さないので、かざりが 変わったら かき直させる
  var lastSig = "";
  function wrapHome() {
    var o = window.renderTutorPlan;
    if (typeof o !== "function" || o._stkWrapped) return;
    var w = function () {
      try {
        var sig = JSON.stringify((window.saveData && window.saveData.stickerWear) || {});
        if (sig !== lastSig) { lastSig = sig; var c = document.getElementById("tplan-chara"); if (c) c.removeAttribute("data-mood"); var t = document.getElementById("friends-tile-art"); if (t) t.removeAttribute("data-f"); }
      } catch (e) {}
      return o.apply(this, arguments);
    };
    w._stkWrapped = true; window.renderTutorPlan = w;
  }
  installWear(); wrapLab(); wrapHome();
  // ★2026-10-30：げんてい シール（クロぽんの へんしん）を わたす。もう もって いれば 何も しない。返り値＝あたらしく もらえたか
  window.stickerGrantLimited = function (id) {
    if (!LIMITED[id] || !window.saveData) return false; var d = ensure();
    if (d.stickers[id] > 0) return false; d.stickers[id] = 1; save(); log((id.indexOf("tb_") === 0 ? "🗾" : "🐱") + " げんてい シール：" + BY[id].name); return true;
  };
  // ★2026-12-26 日本一周ビンゴ：キラキラの 特産シール（1まいだけ）・ふくろ
  window.stickerGrantKira = function (id) { if (!BY[id] || !window.saveData || kOwned(id) > 0) return false; ensure().stickerKira[id] = 1; return true; };
  window.stickerAddPacks = function (n, why) { if (!window.saveData || !(n > 0)) return; var d = ensure(); for (var i = 0; i < n; i++) { d.stickerPacks += 1; addTag(""); } log("ふくろ +" + n + "（" + why + "） 所持" + d.stickerPacks); };
  window.stickerSvg = svg;
  window.STICKERS = { list: LIST, svg: svg, installWear: installWear, evoSvg: function (xid, px) { return trSvg("ev_" + xid, px || 40); } };
})();
