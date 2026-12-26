// ★2026-12-26 ✏️ 筆算ボタン（保護者「筆算ボタンとかも あっても 良い」→「はい」。まず 算数/わり算/hissan_2digit01 だけで お試し）
//   問題に "hissan": { d: わられる数, v: わる数, ask?: 1 } が ある ときだけ 出る。計算は しない：位を そろえた わくを 出し、数は ぜんぶ 本人が 入れる。
//   ・どこに たつか → たてる → かける → ひく → おろす。まちがいは 言わない（「1つ もどる」で 自分で 直す。本人の 数の まま すすむ）。答えは 出さない。
//   ・ask: 1（文章題）は、わられる数・わる数も 本人が 入れる（式を ばらさない）。
//   ・5回 さいごまで できたら マス目を 消す（紙に 近づける）。使っても へらない：ひらいて いた 時間は 解答時間から のぞく（じっくりボーナスが 消えない ように。ただし 5秒は のこす＝早押しに しない）。
//   saveData.hissanBtn { use:[問題,1回目⭕], no:[問題,1回目⭕], fin, fix:{pos,tate,kake,hiku}（もどって 直した 数）, st:{tate,kake,hiku:[数,はじめから 合って いた 数]} }（ext行）。LOG「✏️筆算ボタン」。
//   ほかの ステージに 広げる とき：TRY に ステージid、その 問題に "hissan" を 足す（hint・q は かえない＝stableQid の まま）。対象外：STUDY_RULE_OFF の hissanBtn。
(function () {
  "use strict";
  var TRY = ["算数/わり算/hissan_2digit01"], PLAIN_AT = 5;
  var H = null, openedAt = 0, info = null; // info＝いまの 問題の ようす {q, used, fin, logged}
  var FF = "font-family:'Zen Maru Gothic',sans-serif;", BTN = "border:none;border-radius:12px;" + FF + "font-weight:900;cursor:pointer;min-height:44px;";
  var NAME = { pos: "どこから", tate: "たてる", kake: "かける", hiku: "ひく", orosu: "おろす" };
  function sd() { return window.saveData || null; }
  function off() { try { return !!(window.studyRuleOff && window.studyRuleOff("hissanBtn")); } catch (e) { return false; } }
  function S() { var s = sd(); if (!s) return null; var b = s.hissanBtn && typeof s.hissanBtn === "object" ? s.hissanBtn : (s.hissanBtn = {}); b.use = b.use || [0, 0]; b.no = b.no || [0, 0]; b.fin = b.fin || 0; b.fix = b.fix || {}; b.st = b.st || {}; return b; }
  function log(m) { try { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: "✏️筆算ボタン", msg: m }); } catch (e) {} }
  function curQ() { var q = (window.currentQuestions || [])[window.currentQIdx]; return q && q.hissan && TRY.indexOf(window.currentActiveStageId) >= 0 && !off() ? q : null; }

  function fresh(q) { var a = q.hissan; return { ask: !!a.ask, D: a.ask ? "" : String(a.d), V: a.ask ? "" : String(a.v), step: a.ask ? "setD" : "pos", i: -1, cur: 0, qd: {}, rows: [], prod: 0, buf: "" }; }
  function snap() { var c = JSON.parse(JSON.stringify(H.s)); c.buf = ""; H.hist.push(c); }
  function digits(k) { return Number(H.s.D.slice(0, k + 1)); }

  function cellRow(val, end, cls) { // end けた目に 右を そろえる
    var s = H.s, n = s.D.length, v = s.V.length, t = String(val), h = "", from = end - t.length + 1;
    for (var c = -v; c < n; c++) h += '<div class="c' + (cls ? " " + cls : "") + '">' + (c >= from && c <= end ? t.charAt(c - from) : "") + '</div>';
    return h;
  }
  function board() {
    var s = H.s, n = s.D.length, v = s.V.length, h = "", c, pl = ["一", "十", "百", "千", "万"];
    for (c = -v; c < n; c++) h += '<div class="c p">' + (c >= 0 ? pl[n - 1 - c] : "") + '</div>';
    for (c = -v; c < n; c++) {
      if (c < 0) h += '<div class="c n"></div>';
      else if (s.step === "pos") h += '<button type="button" class="c q pick" data-h="pos" data-v="' + c + '" aria-label="' + pl[n - 1 - c] + 'の位に たてる">＋</button>';
      else h += '<div class="c q' + (c === s.i && s.step === "tate" ? " on" : "") + '">' + (c === s.i && s.step === "tate" ? s.buf : s.qd[c] != null ? s.qd[c] : "") + '</div>';
    }
    for (c = -v; c < n; c++) h += '<div class="c ' + (c < 0 ? "v" : "d" + (c === 0 ? " d0" : "")) + '">' + (c < 0 ? s.V.charAt(c + v) : s.D.charAt(c)) + '</div>';
    s.rows.forEach(function (r) { h += cellRow(r.v, r.e, r.m ? "m" : ""); });
    if (s.step === "kake" || s.step === "hiku") h += cellRow(s.buf || "？", s.i, (s.step === "kake" ? "m " : "") + "on");
    return '<div class="hb' + (H.plain ? " plain" : "") + '" style="grid-template-columns:repeat(' + (n + v) + ',minmax(0,40px))">' + h + '</div>';
  }
  function say() {
    var s = H.s, back = '<br><small>のこりが わる数より 大きい ときは、「1つ もどる」で 商を 直そう。</small>';
    if (s.step === "setD") return "問題を 読んで、<b>わられる数</b>を 入れよう。";
    if (s.step === "setV") return "つぎに、<b>わる数</b>を 入れよう。";
    if (s.step === "pos") return "商は <b>どの 位から</b> たつ？ ＋を おそう。";
    if (s.step === "tate") return "<b>たてる</b>：" + s.cur + " の 中に " + s.V + " は いくつ ある？";
    if (s.step === "kake") return "<b>かける</b>：" + s.V + " × " + s.qd[s.i] + " は？";
    if (s.step === "hiku") return "<b>ひく</b>：" + s.cur + " − " + s.prod + " は？<br><small>ひけない ときは、「1つ もどる」で 商を 直そう。</small>";
    if (s.step === "orosu") return "<b>おろす</b>：つぎの 数を 1つ おろそう。" + back;
    return "さいごまで できたね！ のこった 数が あまり。" + back;
  }
  var CSS = '#hb-modal .hb{display:grid;justify-content:center;margin:8px auto}#hb-modal .c{height:34px;display:flex;align-items:center;justify-content:center;font:900 21px "Zen Maru Gothic",sans-serif;color:#1e293b;box-sizing:border-box;border:1px dashed #e2e8f0;background:#fff;padding:0}' +
    '#hb-modal .plain .c{border-color:transparent}#hb-modal .c.p{height:18px;font-size:11px;color:#64748b;border:none;background:none}#hb-modal .c.q{color:#be185d;border-bottom:2.5px solid #1e293b}#hb-modal .c.pick{border:2px dashed #f472b6;border-bottom:2.5px solid #1e293b;color:#be185d;cursor:pointer;height:44px}#hb-modal .c.n{border:none;background:none}' +
    '#hb-modal .c.d0{border-left:2.5px solid #1e293b}#hb-modal .c.v{color:#0369a1}#hb-modal .c.m{border-bottom:2.5px solid #1e293b}#hb-modal .c.on{background:#fef3c7}#hb-modal .pad{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px}';
  function draw() {
    if (!document.getElementById("hb-css")) { var st = document.createElement("style"); st.id = "hb-css"; st.textContent = CSS; document.head.appendChild(st); }
    var w = document.getElementById("hb-modal"), s = H.s;
    if (!w) {
      w = document.createElement("div"); w.id = "hb-modal"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", "筆算の わく");
      w.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(74,59,82,.5);display:flex;align-items:center;justify-content:center;padding:10px;";
      w.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-h]"); if (b) act(b.getAttribute("data-h"), b.getAttribute("data-v")); });
      document.body.appendChild(w);
    }
    var num = ["setD", "setV", "tate", "kake", "hiku"].indexOf(s.step) >= 0, set = s.step === "setD" || s.step === "setV";
    var chips = '<div style="display:flex;gap:4px;justify-content:center;margin-top:6px">' + ["tate", "kake", "hiku", "orosu"].map(function (k) { return '<span style="font-size:12px;font-weight:900;border-radius:999px;padding:2px 9px;background:' + (s.step === k ? "#be185d;color:#fff" : "#f1f5f9;color:#64748b") + '">' + NAME[k] + '</span>'; }).join("") + '</div>';
    var pad = num ? '<div class="pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (k) { return '<button type="button" data-h="n" data-v="' + k + '" style="' + BTN + 'background:#fdf2f8;border:2px solid #fbcfe8;color:#831843;font-size:18px">' + k + '</button>'; }).join("") + '</div>' +
      '<div style="display:flex;gap:6px;margin-top:6px"><button type="button" data-h="del" style="' + BTN + 'flex:1;background:#f1f5f9;color:#475569;font-size:14px">けす</button><button type="button" data-h="ok"' + (s.buf ? "" : " disabled") + ' style="' + BTN + 'flex:2;background:' + (s.buf ? "#be185d" : "#e2e8f0") + ';color:' + (s.buf ? "#fff" : "#64748b") + ';font-size:15px">これで いい</button></div>'
      : s.step === "orosu" ? '<button type="button" data-h="orosu" style="' + BTN + 'display:block;width:100%;margin-top:8px;background:#be185d;color:#fff;font-size:15px">⬇ おろす</button>' : '';
    w.innerHTML = '<div style="background:#fff;border-radius:20px;padding:12px;max-width:400px;width:100%;max-height:94vh;overflow-y:auto;box-sizing:border-box;' + FF + 'color:#1e293b">' +
      '<div style="font-size:12.5px;font-weight:800;line-height:1.5;color:#475569;background:#f8fafc;border-radius:10px;padding:6px 8px;white-space:pre-line">' + String(H.q.q).replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</div>' +
      (set ? '<div style="text-align:center;font-size:26px;font-weight:900;margin:12px 0">' + (s.step === "setD" ? (s.buf || "？") + " ÷ □" : s.D + " ÷ " + (s.buf || "？")) + '</div>' : chips + board()) +
      '<div aria-live="polite" style="font-size:14.5px;line-height:1.55;text-align:center">' + say() + '</div>' + pad +
      '<div style="display:flex;gap:6px;margin-top:8px"><button type="button" data-h="undo"' + (H.hist.length ? "" : " disabled") + ' style="' + BTN + 'flex:1;background:#fef3c7;color:#92400e;font-size:13.5px;opacity:' + (H.hist.length ? 1 : .5) + '">↶ 1つ もどる</button><button type="button" data-h="close" style="' + BTN + 'flex:1;background:#e0f2fe;color:#0c4a6e;font-size:13.5px">問題に もどる</button></div></div>';
  }
  function tally(step, right) { var k = H.s.i + step; if (H.seen[k]) return; H.seen[k] = 1; var b = S(); if (!b) return; var a = b.st[step] || (b.st[step] = [0, 0]); a[0]++; if (right) a[1]++; }
  function after() { // この 位が おわった
    var s = H.s; s.step = s.i >= s.D.length - 1 ? "end" : "orosu";
    if (s.step === "end" && !H.fin) { H.fin = true; if (info) info.fin = 1; var b = S(); if (b) b.fin++; }
  }
  function act(a, v) {
    if (!H) return; var s = H.s;
    if (a === "close") return close();
    if (a === "undo") { var p = H.hist.pop(); if (!p) return; H.s = p; if (NAME[p.step] && p.step !== "orosu") { var b = S(); if (b) b.fix[p.step] = (b.fix[p.step] || 0) + 1; H.fix[p.step] = (H.fix[p.step] || 0) + 1; } return draw(); }
    if (a === "n") { var max = s.step === "tate" ? 1 : s.step === "setV" ? 3 : s.step === "setD" ? 4 : 5; s.buf = max === 1 ? v : (s.buf === "0" ? "" : s.buf) + v; s.buf = s.buf.slice(0, max); return draw(); }
    if (a === "del") { s.buf = s.buf.slice(0, -1); return draw(); }
    if (a === "pos" && s.step === "pos") { snap(); s.i = Number(v); s.cur = digits(s.i); s.step = "tate"; return draw(); }
    if (a === "orosu" && s.step === "orosu") {
      snap(); s.i++; var nx = s.cur * 10 + Number(s.D.charAt(s.i)); s.cur = nx;
      if (s.rows.length) { s.rows[s.rows.length - 1].v = nx; s.rows[s.rows.length - 1].e = s.i; }
      s.step = "tate"; return draw();
    }
    if (a !== "ok" || !s.buf) return;
    var x = Number(s.buf);
    if (s.step === "setD" || s.step === "setV") { if (!x) return; snap(); if (s.step === "setD") { s.D = String(x); s.step = "setV"; } else { s.V = String(x); s.step = "pos"; } s.buf = ""; return draw(); }
    if (s.step === "tate") { snap(); tally("tate", x === Math.floor(s.cur / Number(s.V))); s.qd[s.i] = x; s.buf = ""; if (x === 0) after(); else s.step = "kake"; return draw(); }
    if (s.step === "kake") { snap(); tally("kake", x === Number(s.V) * s.qd[s.i]); s.prod = x; s.rows.push({ v: x, e: s.i, m: 1 }); s.buf = ""; s.step = "hiku"; return draw(); }
    if (s.step === "hiku") { snap(); tally("hiku", x === s.cur - s.prod); s.cur = x; s.rows.push({ v: x, e: s.i }); s.buf = ""; after(); return draw(); }
  }
  function open() {
    var q = curQ(); if (!q) return;
    if (!H || H.q !== q) { var b = S(); H = { q: q, s: fresh(q), hist: [], seen: {}, fix: {}, fin: false, plain: !!(b && b.fin >= PLAIN_AT) }; }
    if (info) info.used = 1; openedAt = Date.now(); draw();
  }
  function close() {
    var m = document.getElementById("hb-modal"); if (m) m.remove();
    if (openedAt && typeof window.currentQuestionStartedAt === "number") window.currentQuestionStartedAt = Math.max(window.currentQuestionStartedAt, Math.min(window.currentQuestionStartedAt + (Date.now() - openedAt), Date.now() - 5000));
    openedAt = 0;
  }
  window.openHissanWaku = open;

  function button() {
    var old = document.getElementById("hb-open"), q = curQ(); if (old) old.remove(); info = null; H = null; if (openedAt) close(); if (!q) return;
    info = { q: q, used: 0, fin: 0, logged: 0 };
    var z = document.getElementById("q-media-zone"); if (!z) return;
    var b = document.createElement("button"); b.type = "button"; b.id = "hb-open"; b.textContent = "✏️ 筆算の わくを 出す"; b.onclick = open;
    b.style.cssText = BTN + "display:block;width:100%;margin-top:10px;background:#fdf2f8;border:2px solid #f9a8d4;color:#9d174d;font-size:14px;flex-shrink:0;"; z.after(b);
  }
  var show = window.showQuestionStep;
  if (typeof show === "function") window.showQuestionStep = function () { var r = show.apply(this, arguments); try { button(); } catch (e) {} return r; };
  // 1回目の 答えだけ 数える（使った／使わなかった の くらべ）
  var rec = window.recordAnswerLog;
  if (typeof rec === "function") {
    var w = function (current, correct) {
      var first = !!window.currentFirstTry, r = rec.apply(this, arguments);
      try {
        if (info && info.q === current && !info.logged && first) {
          info.logged = 1; var b = S(), k = info.used ? "use" : "no"; if (b) { b[k][0]++; if (correct) b[k][1]++; }
          if (info.used) log((correct ? "⭕ " : "❌ ") + current.hissan.d + "÷" + current.hissan.v + (info.fin ? " さいごまで" : " とちゅうまで") + (H && Object.keys(H.fix).length ? " 直した：" + Object.keys(H.fix).map(function (x) { return NAME[x] + H.fix[x]; }).join("・") : ""));
        }
      } catch (e) {}
      return r;
    };
    w._stkWrapped = rec._stkWrapped; w._thinkWrapped = rec._thinkWrapped; window.recordAnswerLog = w;
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.getElementById("hb-modal")) close(); });
})();
