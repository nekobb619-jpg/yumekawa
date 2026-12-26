// ★2026-12-24 新しい仕組みの日③（ポータル meetings/2026-11-25-chu1-kabe proposals[2]・仮説B「単元ごとに できても、まざると 解き方を 選べない」を たしかめる）
// 🧩 まぜまぜテスト：2学期の 単元を まぜた オリジナル 15問。1問ごとに ① 「どの 単元の 問題だと 思う？」を えらぶ → ② 答えを えらぶ。
//   点数より「単元の 見分け」を 記録（saveData.mazemaze.runs[{d, u:[0/1…], a:[0/1…]}]）。冬休み（12/24〜1/7）に 1〜2回。ごほうび なし。
//   ホームに カード（#mazemaze-card、まなびプランの 下・home-focus の KEEP_OUT）。LOG「🧩まぜまぜテスト」（親向け：単元○答え✕＝解き方を 知って いても 計算で ミス、単元✕＝見分けが つかない）。
(function () {
  var FROM = "2026-12-24", TO = "2027-01-07", MAX_RUNS = 2;
  var UNITS = ["わり算", "割合・何倍", "面積", "折れ線グラフ", "小数", "がい数", "漢字", "社会", "理科"];
  // [単元, 問題, 正解を 先頭に 4つ, ひとこと]
  var Q = [
    ["わり算", "432この あめを 18人で 同じ 数ずつ 分けると、1人 何こ？", ["24こ", "23こ", "25こ", "414こ"], "432÷18＝24。たしかめ：18×24＝432"],
    ["割合・何倍", "赤い リボンは 15cm、青い リボンは 45cm。青は 赤の 何倍？", ["3倍", "30倍", "60倍", "2倍"], "45÷15＝3。もと（赤）の 何こ分？"],
    ["面積", "たて 8m、よこ 12m の 花だんの 広さは？", ["96m²", "40m²", "20m²", "96m"], "8×12＝96。広さの たんいは m²"],
    ["折れ線グラフ", "気温の 折れ線グラフで、線の かたむきが いちばん 急な ところは？", ["変わり方が いちばん 大きい", "気温が いちばん 高い", "気温が いちばん 低い", "気温が 変わらない"], "かたむきが 急＝変わり方が 大きい"],
    ["小数", "0.6L の ジュースを 4本 買うと、全部で 何L？", ["2.4L", "24L", "0.24L", "4.6L"], "0.1 が 6こ ×4 ＝ 24こ ＝ 2.4"],
    ["がい数", "3870 を 百の位までの がい数に すると？", ["3900", "3800", "4000", "3870"], "十の位が 7 → 切り上げ"],
    ["漢字", "「ろうかの 右【がわ】を 歩く」の【がわ】の 漢字は？", ["側", "測", "則", "便"], "にんべん＋則＝側"],
    ["社会", "人口が へって、地いきの くらしを ささえるのが むずかしく なる ことを 何と いう？", ["過疎（かそ）", "過密（かみつ）", "都市化", "発展"], "疎（そ）＝まばら。過密（かみつ）は 人が 多すぎる こと"],
    ["理科", "とじこめた 空気を おすと、空気の 体積は どう なる？", ["小さく なる", "大きく なる", "変わらない", "なくなる"], "空気は おしちぢめられる（水は 変わらない）"],
    ["理科", "金ぞくの 玉を 熱すると 輪を 通りにくく なるのは なぜ？", ["体積が 大きく なったから", "重く なったから", "体積が 小さく なったから", "形が 四角に なったから"], "あたためると 体積が 大きく なる"],
    ["わり算", "100まいの 色紙を 1人 6まいずつ 配ると？", ["16人に 配れて 4まい あまる", "16人に 配れて 2まい あまる", "17人に 配れて 4まい あまる", "15人に 配れて 10まい あまる"], "6×16＝96、100−96＝4"],
    ["割合・何倍", "兄は 120ページ 読んだ。これは 妹の 3倍。妹は 何ページ？", ["40ページ", "360ページ", "117ページ", "123ページ"], "妹 × 3 ＝ 120 → 120÷3"],
    ["面積", "1ha は 何m²？", ["10000m²", "100m²", "1000m²", "100000m²"], "1ha＝100m×100m"],
    ["小数", "3.25 を 10倍 すると？", ["32.5", "325", "0.325", "3.250"], "10倍で 小数点が 右へ 1つ"],
    ["がい数", "298＋503 を 百の位までの がい数で 見積もると？", ["800", "700", "900", "801"], "300＋500＝800（801 は 本当の 答え）"]
  ];
  function sd() { return window.saveData || null; }
  function today() { var d = new Date(window.currentServerTime || Date.now()); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function st() { var d = sd(); if (!d) return null; if (!d.mazemaze || typeof d.mazemaze !== "object") d.mazemaze = { runs: [] }; if (!Array.isArray(d.mazemaze.runs)) d.mazemaze.runs = []; return d.mazemaze; }
  function off() { try { return window.studyRuleOff && window.studyRuleOff("mazemaze"); } catch (e) { return false; } }
  function inPeriod() { var t = today(); return t >= FROM && t <= TO; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function log(m) { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: "🧩まぜまぜテスト", msg: m }); }
  var BTN = "border:none;border-radius:14px;font-family:'Zen Maru Gothic',sans-serif;font-weight:900;cursor:pointer;min-height:44px;";

  var run = null; // { order, i, step, u:[], a:[], uc, ac, pick }
  function close() { var m = document.getElementById("mazemaze-modal"); if (m) m.remove(); }
  function shell(inner) {
    var w = document.getElementById("mazemaze-modal");
    if (!w) { w = document.createElement("div"); w.id = "mazemaze-modal"; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", "まぜまぜテスト");
      w.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(74,59,82,.45);display:flex;align-items:center;justify-content:center;padding:12px;"; document.body.appendChild(w); }
    w.innerHTML = '<div style="background:#fff;border-radius:22px;padding:16px 14px;max-width:440px;width:100%;max-height:90vh;overflow-y:auto;font-family:\'Zen Maru Gothic\',sans-serif;color:#4a3b52;box-shadow:0 10px 0 rgba(124,58,237,.2);">' + inner + '</div>';
  }
  function view() {
    if (!run) return;
    var q = Q[run.order[run.i]], n = run.order.length;
    var h = '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;color:#7c3aed"><span>🧩 まぜまぜテスト ' + (run.i + 1) + ' / ' + n + '</span><button type="button" onclick="window.mazemazeClose()" style="' + BTN + 'min-height:32px;padding:2px 10px;background:#f5f3ff;color:#6d28d9;font-size:12px">あとで</button></div>' +
      '<div style="font-size:15px;font-weight:900;line-height:1.6;margin:8px 0">' + esc(q[1]) + '</div>';
    if (run.step === 0) {
      h += '<div style="font-size:13px;font-weight:900;color:#6d28d9">① まず：これは どの 単元の 問題だと 思う？</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">' +
        run.uc.map(function (u, k) { return '<button type="button" onclick="window.mazemazeUnit(' + k + ')" style="' + BTN + 'padding:6px 12px;background:#f5f3ff;border:2px solid #ddd6fe;color:#5b21b6;font-size:13px">' + esc(u) + '</button>'; }).join("") + '</div>';
    } else if (run.step === 1) {
      h += '<div style="font-size:12.5px;color:' + (run.u[run.i] ? "#047857" : "#b45309") + ';font-weight:900">' + (run.u[run.i] ? "⭕ 単元：" + esc(q[0]) : "単元は「" + esc(q[0]) + "」だったよ（えらんだのは " + esc(run.pick) + "）") + '</div>' +
        '<div style="font-size:13px;font-weight:900;color:#6d28d9;margin-top:6px">② 答えは？</div>' +
        run.ac.map(function (a, k) { return '<button type="button" onclick="window.mazemazeAns(' + k + ')" style="' + BTN + 'display:block;width:100%;text-align:left;margin-top:6px;padding:8px 12px;background:#fff;border:2px solid #ede9fe;color:#4a3b52;font-size:14px">' + esc(a) + '</button>'; }).join("");
    } else {
      var ok = run.a[run.i];
      h += '<div style="background:' + (ok ? "#ecfdf5" : "#fff7ed") + ';border-radius:12px;padding:8px 10px;font-weight:900">' + (ok ? "⭕ 正解！" : "答えは「" + esc(q[2][0]) + "」") + '<div style="font-size:13px;font-weight:700;margin-top:4px">💡 ' + esc(q[3]) + '</div></div>' +
        '<button type="button" onclick="window.mazemazeNext()" style="' + BTN + 'display:block;width:100%;margin-top:10px;background:#7c3aed;color:#fff;font-size:14px">' + (run.i + 1 < n ? "つぎへ" : "けっかを 見る") + '</button>';
    }
    shell(h);
  }
  function result() {
    var n = run.order.length, uok = run.u.reduce(function (s, x) { return s + x; }, 0), aok = run.a.reduce(function (s, x) { return s + x; }, 0);
    var uYes_aNo = 0, uNo = 0, byU = {};
    run.order.forEach(function (qi, k) { var un = Q[qi][0]; if (!byU[un]) byU[un] = [0, 0]; byU[un][0]++; byU[un][1] += run.u[k]; if (run.u[k] && !run.a[k]) uYes_aNo++; if (!run.u[k]) uNo++; });
    var s = st(); s.runs.push({ d: today(), u: run.u.slice(), a: run.a.slice(), q: run.order.slice() }); if (s.runs.length > 10) s.runs = s.runs.slice(-10);
    log("単元の 見分け " + uok + "/" + n + "・答え " + aok + "/" + n + "・単元○答え✕ " + uYes_aNo + "・単元✕ " + uNo + "｜" + Object.keys(byU).map(function (k) { return k + " " + byU[k][1] + "/" + byU[k][0]; }).join("、"));
    try { if (window.saveGame) window.saveGame(); } catch (e) {}
    var miss = Object.keys(byU).filter(function (k) { return byU[k][1] < byU[k][0]; });
    shell('<div style="text-align:center"><div style="font-size:34px">🧩</div><div style="font-size:16px;font-weight:900;color:#6d28d9">まぜまぜテスト おわり！</div>' +
      '<div style="font-size:15px;font-weight:900;margin-top:8px">🔎 どの 単元か 見分けられた：' + uok + ' / ' + n + '</div>' +
      '<div style="font-size:13px;margin-top:2px;color:#7a6985">答え：' + aok + ' / ' + n + '</div>' +
      (miss.length ? '<div style="font-size:12.5px;margin-top:8px;background:#f5f3ff;border-radius:12px;padding:8px">まよった 単元：' + miss.map(esc).join("・") + '<br>「どの 単元？」が わかると、使う 解き方が えらべるよ。</div>' : '<div style="font-size:12.5px;margin-top:8px">ぜんぶ 見分けられた！ 中学の テストも この 力が 大事。</div>') +
      '<button type="button" onclick="window.mazemazeClose()" style="' + BTN + 'display:block;width:100%;margin-top:12px;background:#7c3aed;color:#fff;font-size:14px">とじる</button></div>');
    run = null; card();
  }
  window.mazemazeOpen = function () {
    if (!sd()) return;
    var order = shuffle(Q.map(function (_, i) { return i; }));
    run = { order: order, i: 0, step: 0, u: [], a: [] }; prep(); view();
  };
  function prep() {
    var q = Q[run.order[run.i]];
    var others = shuffle(UNITS.filter(function (u) { return u !== q[0]; })).slice(0, 3);
    run.uc = shuffle([q[0]].concat(others)); run.ac = shuffle(q[2]); run.step = 0;
  }
  window.mazemazeUnit = function (k) { if (!run || run.step !== 0) return; var q = Q[run.order[run.i]]; run.pick = run.uc[k]; run.u[run.i] = run.uc[k] === q[0] ? 1 : 0; run.step = 1; view(); };
  window.mazemazeAns = function (k) { if (!run || run.step !== 1) return; var q = Q[run.order[run.i]]; run.a[run.i] = run.ac[k] === q[2][0] ? 1 : 0; run.step = 2; view(); };
  window.mazemazeNext = function () { if (!run) return; run.i++; if (run.i >= run.order.length) { result(); return; } prep(); view(); };
  window.mazemazeClose = function () { close(); run = null; };

  function card() {
    var host = document.getElementById("tutor-plan-card"); if (!host || !host.parentNode) return;
    var el = document.getElementById("mazemaze-card"), s = st();
    var show = s && !off() && inPeriod() && s.runs.length < MAX_RUNS && !s.runs.some(function (r) { return r.d === today(); });
    if (!show) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "mazemaze-card"; host.parentNode.insertBefore(el, host.nextSibling); }
    var html = '<button type="button" onclick="window.mazemazeOpen()" style="' + BTN + 'display:block;width:100%;text-align:left;margin:8px 0;padding:10px 14px;background:linear-gradient(135deg,#ede9fe,#fce7f3);border:2px solid #c4b5fd;color:#5b21b6;font-size:14px;line-height:1.5">🧩 冬休みの まぜまぜテスト（' + (s.runs.length ? "2回め" : "1回め") + '）<br><span style="font-size:12px;font-weight:800">2学期の 単元が まざった 15問。「どの 単元？」を 見分けて から 答えよう</span></button>';
    if (el.getAttribute("data-h") !== html) { el.innerHTML = html; el.setAttribute("data-h", html); }
  }
  var ou = window.updateUI;
  if (typeof ou === "function") window.updateUI = function () { var r = ou.apply(this, arguments); try { card(); } catch (e) {} return r; };
  setInterval(function () { try { card(); } catch (e) {} }, 5000);
  window.MAZEMAZE_Q = Q;
})();
