/* =====================================================================
   figures-extra.js — 追加の 図（js/figures.js に 種類を足す）
   ★2026-10-03追加（ポータルの「足りないもの」から）：
   - steps     … 計算の 順じょ：式を 1行ずつ 進め、次に 計算する ところを 色で しめす
   - distrib   … 計算の きまり：(a＋b)×c ＝ a×c＋b×c を 長方形の 面積で
   - kanjicard … 漢字 1字の カード（音・訓・熟語）
   - kanjicmp  … 同じ 読みの 言葉を ならべて くらべる（機械／機会 など）
   ===================================================================== */
(function () {
  "use strict";
  var T = window.FIGURE_TYPES; if (!T) return;
  var INK = "#6b21a8", MARK = "#db2777", SUB = "#7a6985", DARK = "#334155";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function t(x, y, s, size, color, anchor, family) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" font-weight="900" fill="' + (color || INK) + '" text-anchor="' + (anchor || "middle") + '" font-family="' + (family || "'Zen Maru Gothic',sans-serif") + '">' + esc(s) + '</text>';
  }

  /* ---------------- 計算の 順じょ ---------------- */
  // lines: ["12 ＋ [8 × 5]", "[12 ＋ 40]", "52"]  [ ] ＝ 次に 計算する ところ。notes: 行の 右に 出す 一言
  function steps(s) {
    var lines = s.lines || [], n = lines.length, gap = Math.min(40, 132 / Math.max(1, n)), y0 = 26 + (132 - gap * n) / 2, out = "";
    lines.forEach(function (ln, i) {
      var y = y0 + i * gap, parts = String(ln).split(/(\[[^\]]*\])/).filter(Boolean), last = i === n - 1;
      var spans = parts.map(function (p) {
        if (p.charAt(0) === "[") return '<tspan fill="' + MARK + '" text-decoration="underline">' + esc(p.slice(1, -1)) + '</tspan>';
        return '<tspan fill="' + (last ? MARK : DARK) + '">' + esc(p) + '</tspan>';
      }).join("");
      out += '<text x="' + (s.notes ? 132 : 160) + '" y="' + y + '" font-size="' + (last ? 22 : 19) + '" font-weight="900" text-anchor="middle" font-family="\'Zen Maru Gothic\',sans-serif" xml:space="preserve">' + (i && !s.noEq ? '<tspan fill="' + SUB + '">＝ </tspan>' : "") + spans + '</text>';
      if (s.notes && s.notes[i]) out += t(236, y - 2, s.notes[i], 10.5, INK, "start");
      if (!last) out += t(s.notes ? 30 : 40, y, "①②③④".charAt(i), 15, MARK);
    });
    return out;
  }

  /* ---------------- (a＋b)×c ＝ a×c＋b×c ---------------- */
  function distrib(s) {
    var a = s.a, b = s.b, c = s.c, W = 240, x0 = 40, y0 = 34, h = 70, wa = Math.max(50, Math.min(W - 50, W * a / (a + b))), out = "";
    out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + wa + '" height="' + h + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
    out += '<rect x="' + (x0 + wa) + '" y="' + y0 + '" width="' + (W - wa) + '" height="' + h + '" fill="#fce7f3" stroke="' + MARK + '" stroke-width="2"/>';
    out += t(x0 + wa / 2, y0 - 8, a, 14, "#1d4ed8") + t(x0 + wa + (W - wa) / 2, y0 - 8, b, 14, MARK) + t(x0 - 12, y0 + h / 2 + 5, c, 14, DARK);
    out += t(x0 + wa / 2, y0 + h / 2 + 5, a + "×" + c, 14, "#1d4ed8") + t(x0 + wa + (W - wa) / 2, y0 + h / 2 + 5, b + "×" + c, 13, MARK);
    out += t(160, y0 + h + 24, "(" + a + "＋" + b + ")×" + c + " ＝ " + a + "×" + c + " ＋ " + b + "×" + c + " ＝ " + ((a + b) * c), 13, INK);
    out += t(160, y0 + h + 42, "合わせた 長方形 ＝ 2つの 長方形の 合計", 10, SUB);
    return out;
  }

  /* ---------------- 漢字カード ---------------- */
  function kanjicard(s) {
    var out = '<rect x="14" y="12" width="110" height="110" rx="14" fill="#fff" stroke="' + MARK + '" stroke-width="3"/><path d="M69 12 V122 M14 67 H124" stroke="#fbcfe8" stroke-dasharray="4 4"/>';
    out += t(69, 100, s.k, 84, DARK, "middle", "'Klee One','Zen Maru Gothic',serif");
    var y = 30;
    if (s.on) { out += t(140, y, "音", 11, "#fff", "start").replace('fill="#fff"', 'fill="' + INK + '"') + t(162, y, s.on, 15, INK, "start"); y += 26; }
    if (s.kun) { out += t(140, y, "訓", 11, MARK, "start") + t(162, y, s.kun, s.kun.length > 8 ? 11 : 15, MARK, "start"); y += 26; }
    (s.words || []).slice(0, 3).forEach(function (w) { out += t(140, y, "・" + w, 13, DARK, "start"); y += 20; });
    if (s.note) out += t(160, 144, s.note, 11, SUB);
    return out;
  }

  /* ---------------- 同じ 読みの 言葉を くらべる ---------------- */
  // items: [{ w: "機械", m: "動く しくみの ある 道具", ex: "工場の 機械" }, …]（2〜3こ）、yomi: 読み、hl: 正しい ほう
  function kanjicmp(s) {
    var items = s.items || [], n = items.length, w = (320 - 16 - (n - 1) * 8) / n, out = "";
    if (s.yomi) out += t(160, 18, "「" + s.yomi + "」", 14, INK);
    items.forEach(function (it, i) {
      var x = 8 + i * (w + 8), on = s.hl === it.w;
      out += '<rect x="' + x + '" y="28" width="' + w + '" height="112" rx="12" fill="' + (on ? "#fdf2f8" : "#faf5ff") + '" stroke="' + (on ? MARK : "#d8b4fe") + '" stroke-width="' + (on ? 3 : 2) + '"/>';
      out += t(x + w / 2, 68, it.w, it.w.length > 2 ? 24 : 30, on ? MARK : DARK, "middle", "'Klee One','Zen Maru Gothic',serif");
      out += t(x + w / 2, 94, it.m, it.m.length > 9 ? 9.5 : 11, INK);
      if (it.ex) out += t(x + w / 2, 118, "例：" + it.ex, it.ex.length > 9 ? 9 : 10, SUB);
    });
    return out;
  }

  /* ---------------- 円と 球（★2026-10-03 塾の 診断テストから：半径・直径・ならべた 長さ・中心の 間） ---------------- */
  // mode "rd"   … 円 1つ。d: 直径の 表示、r: 半径の 表示（"？" も 可）
  // mode "nest" … 同じ 中心の 大小 2つの 円。big / small: 右に 出す 言葉、ratio: 小÷大
  // mode "row"  … 同じ 円を n こ ならべて 箱に 入れる。w: 箱の 横の 表示、d: 円 1この 表示、half: 半径で しめす
  // mode "chain"… くっついた 円（rs: 半径の ならび）。中心を 線で むすぶ。labels: 円ごとの 表示、mid: 中心の 間の 表示
  function circles(s) {
    var BLUE = "#2563eb", m = s.mode || "rd", out = "";
    function ln(x1, y1, x2, y2, c, w, dash) { return '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="5 4"' : "") + '/>'; }
    function circ(x, y, r, fill, st) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + fill + '" stroke="' + st + '" stroke-width="3"/>'; }
    function dot(x, y) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.2" fill="' + DARK + '"/>'; }
    if (m === "rd" || m === "nest") {
      var cx = 100, cy = 68, R = 54;
      out += circ(cx, cy, R, "#faf5ff", INK);
      if (m === "rd") {
        out += ln(cx - R, cy, cx + R, cy, MARK, 3) + ln(cx, cy, cx + R * 0.64, cy - R * 0.77, BLUE, 3) + dot(cx, cy);
        out += ln(178, 46, 192, 46, BLUE, 3) + t(198, 51, "半径 " + s.r, 14, BLUE, "start") + ln(178, 80, 192, 80, MARK, 3) + t(198, 85, "直径 " + s.d, 14, MARK, "start");
      } else {
        var r = R * (s.ratio || 1 / 3);
        out += ln(cx - R, cy, cx + R, cy, INK, 2.5, true) + circ(cx, cy, r, "#fce7f3", MARK) + ln(cx, cy, cx, cy - r, BLUE, 3) + dot(cx, cy);
        out += ln(172, 46, 186, 46, INK, 2.5, true) + t(192, 51, s.big, 13, INK, "start") + ln(172, 80, 186, 80, BLUE, 3) + t(192, 85, s.small, 13, BLUE, "start");
      }
      return out;
    }
    if (m === "row") {
      var n = s.n || 4, W = Math.min(260, n * 56), rr = W / (2 * n), x0 = 160 - W / 2, y = 64;
      out += '<rect x="' + x0 + '" y="' + (y - rr) + '" width="' + W + '" height="' + (rr * 2) + '" fill="#fff" stroke="' + DARK + '" stroke-width="2.5"/>';
      for (var i = 0; i < n; i++) out += circ(x0 + rr + i * rr * 2, y, rr, "#faf5ff", INK) + dot(x0 + rr + i * rr * 2, y);
      out += ln(s.half ? x0 + rr : x0, y, x0 + rr * 2, y, MARK, 3) + t(x0 + rr, y - rr - 8, s.d, 12.5, MARK);
      out += ln(x0, y + rr + 12, x0 + W, y + rr + 12, BLUE, 2) + ln(x0, y + rr + 7, x0, y + rr + 17, BLUE, 2) + ln(x0 + W, y + rr + 7, x0 + W, y + rr + 17, BLUE, 2) + t(160, y + rr + 30, s.w, 13, BLUE);
      return out;
    }
    var rs = s.rs || [3, 5], sum = 0, mx = 0; rs.forEach(function (v) { sum += v; mx = Math.max(mx, v); });
    var k = Math.min(250 / (2 * sum), 46 / mx), x = 160 - sum * k, cy2 = 70, cs = [];
    rs.forEach(function (v, j) { x += v * k; cs.push(x); out += circ(x, cy2, v * k, j % 2 ? "#fce7f3" : "#faf5ff", j % 2 ? MARK : INK); x += v * k; });
    for (var j = 0; j < cs.length - 1; j++) out += ln(cs[j], cy2, cs[j + 1], cy2, BLUE, 3);
    cs.forEach(function (c, j) { out += dot(c, cy2); if (s.labels && s.labels[j]) out += t(c, Math.min(134, cy2 + rs[j] * k + 16), s.labels[j], 12, j % 2 ? MARK : INK); });
    if (s.mid) out += t((cs[0] + cs[cs.length - 1]) / 2, 13, "中心の 間 " + s.mid, 12.5, BLUE);
    return out;
  }

  /* ---------------- ★2026-10-16追加：情報・総合の 図 ---------------- */
  function head(x, y, ang, c) { var a = 7; return '<path d="M' + x + ' ' + y + ' L' + (x - a * Math.cos(ang - 0.45)) + ' ' + (y - a * Math.sin(ang - 0.45)) + ' L' + (x - a * Math.cos(ang + 0.45)) + ' ' + (y - a * Math.sin(ang + 0.45)) + ' Z" fill="' + (c || MARK) + '"/>'; }
  function arw(x1, y1, x2, y2, c) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || MARK) + '" stroke-width="2.4"/>' + head(x2, y2, Math.atan2(y2 - y1, x2 - x1), c); }
  function box(x, y, w, h, label, on, size) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (on ? "#fdf2f8" : "#f5f3ff") + '" stroke="' + (on ? MARK : "#c4b5fd") + '" stroke-width="' + (on ? 3 : 2) + '"/>' + t(x + w / 2, y + h / 2 + 4, label, size || 11, on ? MARK : INK); }
  // prog：プログラムの 3つの しくみ。k = "seq"（順次）・"loop"（くりかえし）・"if"（条件分岐）。items で 中の 言葉を かえられる
  function prog(s) {
    var k = s.k || "seq", out = "", it = s.items || [];
    if (k === "seq") {
      var L = it.length ? it : ["命令 ①", "命令 ②", "命令 ③"];
      L.forEach(function (lb, i) { var y = 8 + i * 44; out += box(110, y, 100, 30, lb, false, 12); if (i < L.length - 1) out += arw(160, y + 31, 160, y + 42); });
      out += t(262, 76, "上から 順番に", 11, SUB) + t(262, 92, "1つずつ", 11, SUB);
      return out;
    }
    if (k === "loop") {
      var n = s.n || 5, lb2 = it[0] || "前へ 1歩";
      out += '<rect x="70" y="14" width="180" height="104" rx="12" fill="#fff7ed" stroke="#fb923c" stroke-width="2.5"/>' + t(160, 34, "くりかえす（" + n + "回）", 12, "#c2410c");
      out += box(105, 50, 110, 34, lb2, true, 13);
      out += '<path d="M222 67 H238 V104 H82 V67 H100" fill="none" stroke="#fb923c" stroke-width="2.2" stroke-dasharray="5 4"/>' + head(100, 67, 0, "#fb923c");
      out += t(160, 138, "同じ 命令を 何回も 書かずに すむ", 11, SUB);
      return out;
    }
    // if
    var cond = s.cond || "雨が ふって いる？", yes = it[0] || "かさを さす", no = it[1] || "そのまま 行く";
    out += '<path d="M160 6 L232 40 L160 74 L88 40 Z" fill="#fefce8" stroke="#eab308" stroke-width="2.5"/>' + t(160, 44, cond, cond.length > 9 ? 10 : 11.5, "#854d0e");
    out += arw(98, 45, 66, 92, "#16a34a") + t(66, 62, "はい", 11, "#16a34a") + box(14, 96, 104, 34, yes, false, 11.5);
    out += arw(222, 45, 254, 92, "#dc2626") + t(254, 62, "いいえ", 11, "#dc2626") + box(202, 96, 104, 34, no, false, 11.5);
    out += t(160, 146, "◇（ひし形）＝ 条件で 道が 分かれる", 10, SUB);
    return out;
  }
  // grid：ロボットの マス目。c・r＝マスの 数、start／goal＝[列, 行]（左下が [0,0]）、path＝true で 道すじを 見せる
  function grid(s) {
    var c = s.c || 5, r = s.r || 4, cs = Math.min(34, 120 / r), x0 = 160 - c * cs / 2, y0 = 72 - r * cs / 2, out = "";
    var X = function (i) { return x0 + i * cs + cs / 2; }, Y = function (j) { return y0 + (r - 1 - j) * cs + cs / 2; };
    for (var i = 0; i < c; i++) for (var j = 0; j < r; j++) out += '<rect x="' + (x0 + i * cs) + '" y="' + (y0 + j * cs) + '" width="' + cs + '" height="' + cs + '" fill="#fff" stroke="#ddd6fe" stroke-width="1.5"/>';
    var st = s.start || [0, 0], gl = s.goal || [3, 2];
    if (s.path) { out += arw(X(st[0]), Y(st[1]), X(gl[0]), Y(st[1]), MARK) + arw(X(gl[0]), Y(st[1]), X(gl[0]), Y(gl[1]), MARK); }
    out += '<circle cx="' + X(st[0]) + '" cy="' + Y(st[1]) + '" r="' + (cs * 0.32) + '" fill="#a78bfa"/>' + t(X(st[0]), Y(st[1]) + 4, "S", 11, "#fff");
    out += '<rect x="' + (X(gl[0]) - cs * 0.32) + '" y="' + (Y(gl[1]) - cs * 0.32) + '" width="' + (cs * 0.64) + '" height="' + (cs * 0.64) + '" rx="4" fill="#f9a8d4"/>' + t(X(gl[0]), Y(gl[1]) + 4, "G", 11, "#fff");
    return out;
  }
  // okng：2つの 列に わけた カード（左＝よい、右＝だめ など）
  function hs(l) { return Math.min(12, 128 / (String(l).length + 1.5)); }
  function okng(s) {
    var L = s.ok || [], R = s.ng || [], out = "";
    out += '<rect x="8" y="6" width="148" height="134" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>' + t(82, 26, "◯ " + (s.okLabel || "のせて よい"), hs(s.okLabel || "のせて よい"), "#15803d");
    out += '<rect x="164" y="6" width="148" height="134" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2"/>' + t(238, 26, "✕ " + (s.ngLabel || "のせない"), hs(s.ngLabel || "のせない"), "#b91c1c");
    L.slice(0, 5).forEach(function (w, i) { out += t(82, 50 + i * 20, w, w.length > 10 ? 9.5 : 11, DARK); });
    R.slice(0, 5).forEach(function (w, i) { out += t(238, 50 + i * 20, w, w.length > 10 ? 9.5 : 11, DARK); });
    return out;
  }
  // mindmap：まん中の テーマから 枝を のばす
  function mindmap(s) {
    var it = (s.items || []).slice(0, 6), n = it.length || 1, out = "";
    it.forEach(function (w, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = 160 + Math.cos(a) * 112, y = 72 + Math.sin(a) * 52;
      out += '<line x1="160" y1="72" x2="' + x + '" y2="' + y + '" stroke="#c4b5fd" stroke-width="2.5"/>';
      out += '<rect x="' + (x - 40) + '" y="' + (y - 13) + '" width="80" height="26" rx="13" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' + t(x, y + 4, w, w.length > 6 ? 9.5 : 11, INK);
    });
    out += '<ellipse cx="160" cy="72" rx="46" ry="20" fill="#fdf2f8" stroke="' + MARK + '" stroke-width="3"/>' + t(160, 76, s.center || "テーマ", 12, MARK);
    return out;
  }



  /* ---------------- 面積の たんい（2026-11-27 算数 面積テストの × から） ---------------- */
  // unitladder：cm² → m² → a → ha → km²（1辺の 長さと 100倍ずつ）。正方形の 大きさは 見やすさの ための もので 実際の 比では ない
  function unitladder(s) {
    var U = [["1cm²", "1辺 1cm"], ["1m²", "1辺 1m"], ["1a", "1辺 10m"], ["1ha", "1辺 100m"], ["1km²", "1辺 1km"]], out = "", x = 16, G = 34;
    U.forEach(function (u, i) {
      var w = 14 + i * 9, y = 96 - w;
      out += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="' + (s.hi === i ? "#fce7f3" : "#ede9fe") + '" stroke="' + (s.hi === i ? MARK : INK) + '" stroke-width="2"/>';
      out += t(x + w / 2, 114, u[0], 12, DARK) + t(x + w / 2, 128, u[1], 9, SUB);
      if (i < 4) out += t(x + w + G / 2, 30, i === 0 ? "×10000" : "×100", 8.5, MARK) + '<path d="M' + (x + w + 5) + ' 38 L' + (x + w + G - 5) + ' 38" stroke="' + MARK + '" stroke-width="1.5" marker-end="none"/><path d="M' + (x + w + G - 9) + ' 34 L' + (x + w + G - 5) + ' 38 L' + (x + w + G - 9) + ' 42" fill="none" stroke="' + MARK + '" stroke-width="1.5"/>';
      x += w + G;
    });
    return out;
  }
  unitladder.H = 135;
  // halfgrid：マス目の 図形。cells:[[x,y,k]] k＝"f"（1マス）／"tl""tr""bl""br"（その 角の 半分の 三角形）
  function halfgrid(s) {
    var cols = s.cols || 6, rows = s.rows || 4, sz = Math.min(200 / cols, 104 / rows), x0 = 160 - cols * sz / 2, y0 = 10, out = "";
    for (var i = 0; i <= cols; i++) out += '<line x1="' + (x0 + i * sz) + '" y1="' + y0 + '" x2="' + (x0 + i * sz) + '" y2="' + (y0 + rows * sz) + '" stroke="#cbd5e1" stroke-width="1"/>';
    for (var j = 0; j <= rows; j++) out += '<line x1="' + x0 + '" y1="' + (y0 + j * sz) + '" x2="' + (x0 + cols * sz) + '" y2="' + (y0 + j * sz) + '" stroke="#cbd5e1" stroke-width="1"/>';
    (s.cells || []).forEach(function (c) {
      var X = x0 + c[0] * sz, Y = y0 + c[1] * sz, k = c[2], P;
      if (k === "f") P = [[X, Y], [X + sz, Y], [X + sz, Y + sz], [X, Y + sz]];
      else if (k === "tl") P = [[X, Y], [X + sz, Y], [X, Y + sz]];
      else if (k === "tr") P = [[X, Y], [X + sz, Y], [X + sz, Y + sz]];
      else if (k === "bl") P = [[X, Y], [X + sz, Y + sz], [X, Y + sz]];
      else P = [[X + sz, Y], [X + sz, Y + sz], [X, Y + sz]];
      var half = k !== "f" && s.mark;
      out += '<polygon points="' + P.map(function (q) { return q[0] + "," + q[1]; }).join(" ") + '" fill="' + (half ? "#fbcfe8" : "#fde68a") + '" stroke="' + (half ? MARK : "#b45309") + '" stroke-width="1.4"/>';
    });
    out += t(x0 + sz / 2, y0 + rows * sz + 14, "1マス＝1cm²", 10, SUB);
    return out;
  }
  halfgrid.H = 130;


  // unitblocks：「〇m を 1 と する」で 区切った 長方形（2026-11-27 保護者の ノートから）。r×c の ブロック、wl・hl＝横・たての 長さの 文字（W・H は 図の 大きさに 使われるので 使わない）、side＝1つの 辺の 長さ、unit＝1ブロックの 面積、fill＝なか書きする ブロック数（省略で ぜんぶ）
  function unitblocks(s) {
    var r = s.r || 2, c = s.c || 2, sz = Math.min(230 / c, 100 / r, 46), x0 = 172 - c * sz / 2, y0 = 22, out = "", n = 0, fill = s.fill == null ? r * c : s.fill;
    for (var j = 0; j < r; j++) for (var i = 0; i < c; i++) {
      out += '<rect x="' + (x0 + i * sz) + '" y="' + (y0 + j * sz) + '" width="' + sz + '" height="' + sz + '" fill="' + (n < fill ? "#ede9fe" : "#fff") + '" stroke="' + INK + '" stroke-width="1.6"/>';
      if (n < fill && s.unit) out += t(x0 + i * sz + sz / 2, y0 + j * sz + sz / 2 + 4, s.unit, sz < 34 ? 9 : 11, DARK);
      n++;
    }
    out += t(x0 + c * sz / 2, y0 - 7, (s.wl || "") + (s.side ? "（" + s.side + " が " + c + "こ）" : ""), 10.5, MARK);
    out += t(x0 - 6, y0 + r * sz / 2 + 4, s.hl || "", 10.5, MARK, "end");
    if (s.side && r > 1) out += t(x0 - 6, y0 + r * sz / 2 + 18, "（" + r + "こ）", 9, SUB, "end");
    return out;
  }
  unitblocks.H = 130;


  // pond：長方形の 中に いびつな 形の 池（2026-11-29 保護者が りおに 教えた 問題から）。wl・hl＝横・たての 文字（? も 可）、pl＝池の 面積、rl＝池 いがいの 面積
  function pond(s) {
    var x0 = 92, y0 = 18, w = 150, h = 100, out = "";
    out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="#dcfce7" stroke="' + INK + '" stroke-width="2.4"/>';
    out += '<path d="M150 50 C165 34 196 40 204 56 C214 74 200 92 184 96 C166 100 168 86 150 92 C132 98 122 80 128 68 C133 58 140 58 150 50 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>';
    if (s.pl) out += t(168, 74, s.pl, 12, "#1d4ed8");
    if (s.rl) out += t(x0 + 30, y0 + 20, s.rl, 11, "#15803d");
    out += t(x0 + w / 2, y0 + h + 16, s.wl || "", 12, DARK) + t(x0 - 6, y0 + h / 2 + 4, s.hl || "", 12, DARK, "end");
    return out;
  }
  pond.H = 135;

  /* ---------------- L字の 面積（2026-11-25 学級通信 No.127） ---------------- */
  // w×h の 長方形の（H は 図の 高さに 使われるので 小文字） 右上を nw×nh だけ 切りとった L字。mode: plain（数字だけ）／split（2つに 分ける）／sub（大きい 四角から 取りのぞく）
  function lshape(s) {
    var W = s.w, H = s.h, nw = s.nw, nh = s.nh, u = s.unit || "cm", sc = Math.min(200 / W, 112 / H), x0 = 160 - W * sc / 2, y0 = 14, out = "";
    function X(v) { return Math.round((x0 + v * sc) * 10) / 10; } function Y(v) { return Math.round((y0 + v * sc) * 10) / 10; }
    var pts = [[0, 0], [W - nw, 0], [W - nw, nh], [W, nh], [W, H], [0, H]].map(function (q) { return X(q[0]) + " " + Y(q[1]); }).join(" L");
    if (s.mode === "sub") {
      out += '<rect x="' + X(W - nw) + '" y="' + Y(0) + '" width="' + (nw * sc) + '" height="' + (nh * sc) + '" fill="#fecdd3" stroke="' + MARK + '" stroke-width="2" stroke-dasharray="5 4"/>';
      out += t(X(W - nw / 2), Y(nh / 2) + 5, "−" + nw + "×" + nh, 12, MARK);
      out += '<path d="M' + pts + 'Z" fill="#ede9fe" stroke="' + INK + '" stroke-width="2.4"/>';
      out += t(X((W - nw) / 2), Y(H / 2) + 5, W + "×" + H, 13, INK);
    } else if (s.mode === "split") {
      out += '<rect x="' + X(0) + '" y="' + Y(0) + '" width="' + ((W - nw) * sc) + '" height="' + (H * sc) + '" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>';
      out += '<rect x="' + X(W - nw) + '" y="' + Y(nh) + '" width="' + (nw * sc) + '" height="' + ((H - nh) * sc) + '" fill="#fce7f3" stroke="' + MARK + '" stroke-width="2"/>';
      out += t(X((W - nw) / 2), Y(H / 2) + 5, (W - nw) + "×" + H, 13, "#1d4ed8") + t(X(W - nw / 2), Y((nh + H) / 2) + 5, nw + "×" + (H - nh), 13, MARK);
      out += '<path d="M' + pts + 'Z" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    } else {
      out += '<path d="M' + pts + 'Z" fill="#f5f3ff" stroke="' + INK + '" stroke-width="2.4"/>';
    }
    out += t(X(W / 2), Y(H) + 16, W + u, 12, DARK) + t(X(0) - 6, Y(H / 2) + 4, H + u, 12, DARK, "end");
    if (s.mode !== "split") {
      out += t(X(W - nw / 2), s.mode === "sub" ? Y(0) - 4 : Y(nh) - 5, nw + u, 11, SUB) + t(X(W - nw) - 5, Y(nh / 2) + 4, nh + u, 11, SUB, "end");
      if (s.top) out += t(X((W - nw) / 2), Y(0) - 3, (W - nw) + u, 11, SUB);
    }
    return out;
  }
  lshape.H = 160;

  T.lshape = lshape;
  T.unitladder = unitladder;
  T.halfgrid = halfgrid;
  T.unitblocks = unitblocks;
  T.pond = pond;
  T.steps = steps; T.distrib = distrib; T.kanjicard = kanjicard; T.kanjicmp = kanjicmp; T.circles = circles;
  T.prog = prog; T.grid = grid; T.okng = okng; T.mindmap = mindmap;
})();
