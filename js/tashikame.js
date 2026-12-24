// ★2026-12-24 新しい仕組みの日③（保護者 12/4「新しい仕組みとして セット」：たしかめ算＝逆算思考の 入口。12/3 宿題で 45−27＝28、がい数で 片方だけ 丸める 位が ずれた。「確かめ算すれば？」で 本人も 納得）
// 🔁 たしかめ算：算数（ひき算・わり算・がい数・小数・式と計算・面積 など）の ふつうの ステージを クリアした あと、1日 2回まで「たしかめ算は どれ？」を 3択。
//   ① たしかめ算の 式を えらぶ → ② その 式を 計算すると もとに もどる？ → ③ だから 答えは 合ってる／まちがい。
//   わざと まちがえた 答え（45−27＝28 の ような）も 出して、「もどらない → 答えが ちがう」と 自分で 気づく 形。
//   がい算は 先に「だいたい いくつ？」を えらぶ 1手。ごほうび なし。saveData.tashikame {s:{種類:[出た,正解]}, d, n}、LOG「🔁たしかめ算」。
//   askWhyAfterClear（why-note.js・lens-tools.js）を つつみ、とじた あとで もとの 処理を よぶ（クリアの 保存・ログの あと）。
(function () {
  var MAX_DAY = 2;
  var MATH_RE = /^算数\/(わり算|がい数|小数|式と計算|面積|大きな数|計算|ひき算|たし算|かけ算)/;
  function sd() { return window.saveData || null; }
  function today() { var d = new Date(window.currentServerTime || Date.now()); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function st() { var d = sd(); if (!d) return null; if (!d.tashikame || typeof d.tashikame !== "object") d.tashikame = { s: {} }; if (!d.tashikame.s) d.tashikame.s = {}; return d.tashikame; }
  function off() { try { return window.studyRuleOff && window.studyRuleOff("tashikame"); } catch (e) { return false; } }
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function log(m) { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: "🔁たしかめ算", msg: m }); }
  var BTN = "border:none;border-radius:14px;font-family:'Zen Maru Gothic',sans-serif;font-weight:900;cursor:pointer;min-height:44px;";

  // 問題を 作る（wrong＝わざと まちがえた 答えを 見せる）
  function make(kind) {
    var wrong = Math.random() < 0.4, it;
    if (kind === "sub") {
      var big = Math.random() < 0.5, a = big ? rnd(30, 90) * 1000 : rnd(41, 98), b = big ? rnd(11, Math.floor(a / 1000) - 5) * 1000 : rnd(12, a - 8);
      var c = a - b, shown = wrong ? c + (big ? 10000 : 10) : c;
      it = { kind: kind, prob: fmt(a) + " − " + fmt(b) + " ＝ " + fmt(shown), ok: [fmt(shown) + " ＋ " + fmt(b)], bad: [fmt(a) + " ＋ " + fmt(b), fmt(shown) + " − " + fmt(b)], back: shown + b, orig: a, right: !wrong, okText: "ひき算の たしかめは「答え ＋ ひいた 数」＝ もとの 数" };
    } else if (kind === "div") {
      var d = rnd(3, 9), q = rnd(12, 48), r = rnd(1, d - 1), a2 = d * q + r, rs = wrong ? (r + 1 < d ? r + 1 : r - 1) : r;
      it = { kind: kind, prob: a2 + " ÷ " + d + " ＝ " + q + " あまり " + rs, ok: [d + " × " + q + " ＋ " + rs], bad: [d + " × " + q + " − " + rs, a2 + " × " + d + " ＋ " + rs], back: d * q + rs, orig: a2, right: rs === r, okText: "わり算の たしかめは「わる数 × 商 ＋ あまり」＝ わられる数" };
    } else {
      var x = rnd(2, 8) * 100 + rnd(-3, 3), y = rnd(2, 6) * 100 + rnd(-3, 3), ex = Math.round(x / 100) * 100 + Math.round(y / 100) * 100;
      it = { kind: kind, est: true, prob: x + " ＋ " + y + " は だいたい いくつ？（百の位までの がい数で 見積もる）", ok: [String(ex)], bad: [String(ex - 100), String(ex + 100)], back: x + y, orig: ex, right: true, okText: "どちらも 百の位までの がい数に してから たす（片方だけ まるめない）" };
    }
    it.opts = shuffle(it.ok.concat(it.bad));
    return it;
  }
  function kindFor(id) {
    if (/わり算/.test(id)) return "div";
    if (/がい数/.test(id)) return "est";
    return ["sub", "div", "est"][Math.floor(Math.random() * 3)];
  }
  var cur = null, after = null;
  function close() { var m = document.getElementById("tashikame-modal"); if (m) m.remove(); var f = after; cur = null; after = null; if (f) { try { f(); } catch (e) {} } }
  window.tashikameClose = close;
  function shell(inner) {
    var w = document.getElementById("tashikame-modal");
    if (!w) { w = document.createElement("div"); w.id = "tashikame-modal"; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", "たしかめ算");
      w.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(74,59,82,.45);display:flex;align-items:center;justify-content:center;padding:12px;"; document.body.appendChild(w); }
    w.innerHTML = '<div style="background:#fff;border-radius:22px;padding:16px 14px;max-width:420px;width:100%;font-family:\'Zen Maru Gothic\',sans-serif;color:#4a3b52;box-shadow:0 10px 0 rgba(5,150,105,.2);">' + inner + '</div>';
  }
  function view() {
    var it = cur, h = '<div style="font-size:13px;font-weight:900;color:#047857">🔁 たしかめ算 チャレンジ（1問だけ）</div>' +
      '<div style="font-size:17px;font-weight:900;margin:8px 0;text-align:center;background:#f0fdf4;border-radius:12px;padding:10px">' + it.prob + '</div>';
    if (it.step === 0) {
      h += '<div style="font-size:13.5px;font-weight:900">' + (it.est ? "① だいたい いくつ？" : "① この 答えを たしかめる 式は どれ？") + '</div>' +
        it.opts.map(function (o, i) { return '<button type="button" onclick="window.tashikamePick(' + i + ')" style="' + BTN + 'display:block;width:100%;margin-top:6px;padding:8px;background:#fff;border:2px solid #bbf7d0;color:#14532d;font-size:16px">' + o + '</button>'; }).join("");
    } else if (it.step === 1) {
      h += '<div style="font-size:13px;font-weight:900;color:' + (it.pickOk ? "#047857" : "#b45309") + '">' + (it.pickOk ? "⭕ " : "こっちだよ：") + it.ok[0] + '</div><div style="font-size:12.5px;margin-top:4px">💡 ' + it.okText + '</div>';
      if (it.est) {
        h += '<div style="font-size:13px;margin-top:8px">本当の 答えは ' + it.back + '。見当 ' + it.orig + ' に 近い ね！ 見当を 先に 出すと、大きな まちがいに すぐ 気づける。</div>' +
          '<button type="button" onclick="window.tashikameEnd()" style="' + BTN + 'display:block;width:100%;margin-top:10px;background:#059669;color:#fff;font-size:14px">とじる</button>';
      } else {
        h += '<div style="font-size:14px;font-weight:900;margin-top:10px">② 計算すると ' + it.ok[0] + ' ＝ <span style="color:#0e7490">' + fmt(it.back) + '</span>。もとの 数（' + fmt(it.orig) + '）に もどった？</div>' +
          '<div style="display:flex;gap:6px;margin-top:6px"><button type="button" onclick="window.tashikameJudge(1)" style="' + BTN + 'flex:1;background:#ecfdf5;border:2px solid #6ee7b7;color:#065f46;font-size:14px">もどった → 合ってる</button>' +
          '<button type="button" onclick="window.tashikameJudge(0)" style="' + BTN + 'flex:1;background:#fff7ed;border:2px solid #fdba74;color:#9a3412;font-size:14px">もどらない → まちがい</button></div>';
      }
    } else {
      h += '<div style="font-size:14px;font-weight:900;color:' + (it.judgeOk ? "#047857" : "#b45309") + '">' + (it.judgeOk ? "⭕ そのとおり！" : "もう一度 見て みよう：") + (it.right ? "もとに もどった ので 答えは 合ってる。" : "もとに もどらない ので 答えが まちがい！ たしかめ算で 自分で 見つけられるね。") + '</div>' +
        '<button type="button" onclick="window.tashikameEnd()" style="' + BTN + 'display:block;width:100%;margin-top:10px;background:#059669;color:#fff;font-size:14px">とじる</button>';
    }
    shell(h);
  }
  function rec(ok) { var s = st(); if (!s) return; var k = cur.kind + (cur.right ? "" : "_ng"); var a = s.s[k] || [0, 0]; a[0]++; if (ok) a[1]++; s.s[k] = a; }
  window.tashikamePick = function (i) { if (!cur || cur.step !== 0) return; cur.pickOk = cur.opts[i] === cur.ok[0]; cur.step = 1; view(); };
  window.tashikameJudge = function (v) { if (!cur || cur.step !== 1) return; cur.judgeOk = (v === 1) === cur.right; cur.step = 2; view(); };
  window.tashikameEnd = function () {
    if (cur) { var ok = cur.pickOk && (cur.est || cur.judgeOk); rec(ok); log((cur.est ? "見当" : "たしかめ") + " " + (ok ? "⭕" : "✕") + "：" + cur.prob + (cur.right ? "" : "（わざと まちがえた 答え）") + (cur.pickOk ? "" : " 式✕") + (!cur.est && !cur.judgeOk ? " 判定✕" : "")); try { if (window.saveGame) window.saveGame(); } catch (e) {} }
    close();
  };
  function wants(stageId) {
    var s = st(); if (!s || off() || !stageId || !MATH_RE.test(stageId) || window.currentActiveStageIsMaster) return false;
    if (s.d !== today()) { s.d = today(); s.n = 0; }
    return s.n < MAX_DAY;
  }
  window.tashikameOpen = function (stageId, then) {
    var s = st(); if (!s) return;
    if (s.d !== today()) { s.d = today(); s.n = 0; } s.n++;
    cur = make(kindFor(stageId || "")); cur.step = 0; after = then || null; view();
  };
  var orig = window.askWhyAfterClear;
  if (typeof orig === "function") {
    window.askWhyAfterClear = function (stageId, stageName) {
      var self = this, args = arguments;
      try {
        if (wants(stageId)) {
          var tries = 0;
          (function wait() {
            var busy = ["data-loading-overlay", "streak-celebration-modal", "master-celebration-modal", "treasure-reveal-modal", "stk-reveal", "evo-reveal"].some(function (id) {
              var el = document.getElementById(id); if (!el) return false; var cs = window.getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden";
            });
            if (busy && tries++ < 120) { setTimeout(wait, 500); return; }
            window.tashikameOpen(stageId, function () { orig.apply(self, args); });
          })();
          return;
        }
      } catch (e) {}
      return orig.apply(this, arguments);
    };
  }
})();
