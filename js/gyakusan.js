// ★2026-12-24 新しい仕組みの日③（ポータル meetings/2026-11-25-chu1-kabe proposals[2]「いつやる？を えらぶ」・2026-12-24-gyakusan「逆算はしご」・mokutekichi の 未採用案「いつやる？」を 採用）
// 🗓 いつ やる？：冬休みの 7日間、日ごとに 朝／昼／夜／お休み を えらんで ならべる（付箋の かわり）。決めた 日に まなびプランが たっせい → ✓。やれなくても しからない。ごほうび なし。
// 🪜 逆算はしご：ゴール（自学ノート No.100／3学期の 漢字テスト／📚300作品）→ 今月 → 今週 → 今日 を 3段 えらぶ（書かない）。No.100 は「あと N題・いまの ペースなら ◯月ごろ」。
//   はしごの「今週」は いつやる？の 見出しに 出る。
//   saveData.itsuyaru {from, slots:{日付:"朝"|"昼"|"夜"|"休"}, done:{日付:1}}、saveData.gyakusan {g, m, w, t, d, hist}。LOG「🗓いつやる」「🪜逆算はしご」。
//   表示：まなびプランの カードの 目的地（#mygoal-chip）の すぐ 下に 1行（#gyaku-row）。いつやる？は 12/24〜1/10。
(function () {
  var IY_FROM = "2026-12-24", IY_TO = "2027-01-10", SLOTS = ["朝", "昼", "夜", "休"], SE = { "朝": "🌅", "昼": "☀️", "夜": "🌙", "休": "💤" };
  function sd() { return window.saveData || null; }
  function ymd(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function now() { return new Date(window.currentServerTime || Date.now()); }
  function today() { return ymd(now()); }
  function addDays(s, n) { var d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return ymd(d); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function off(k) { try { return window.studyRuleOff && window.studyRuleOff(k); } catch (e) { return false; } }
  function log(stage, m) { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: stage, msg: m }); }
  function save() { try { if (window.saveGame) window.saveGame(); } catch (e) {} }
  var BTN = "border:none;border-radius:14px;font-family:'Zen Maru Gothic',sans-serif;font-weight:900;cursor:pointer;min-height:44px;";
  var WD = ["日", "月", "火", "水", "木", "金", "土"];

  // ---------- いつ やる？ ----------
  function iy() { var d = sd(); if (!d) return null; if (!d.itsuyaru || typeof d.itsuyaru !== "object") d.itsuyaru = {}; var s = d.itsuyaru; if (!s.slots) s.slots = {}; if (!s.done) s.done = {}; return s; }
  function iyPeriod() { var t = today(); return t >= IY_FROM && t <= IY_TO; }
  function iyDays() { var s = iy(); var from = s.from || today(); var a = []; for (var i = 0; i < 7; i++) a.push(addDays(from, i)); return a; }
  function iyActive() { var s = iy(); if (!s || !s.from) return false; var t = today(); return t >= s.from && t <= addDays(s.from, 6); }
  function planDone() { try { return !!(window.tutorPlanDoneToday && window.tutorPlanDoneToday()); } catch (e) { return false; } }
  function iyCheck() { // 決めた 日に プラン たっせい → ✓（自動）
    var s = iy(); if (!s || !iyActive()) return;
    var t = today(), slot = s.slots[t];
    if (slot && slot !== "休" && !s.done[t] && planDone()) { s.done[t] = 1; log("🗓いつやる", t + " " + slot + " に やる → ✓ できた"); save(); }
  }
  var ui = null;
  function close() { var m = document.getElementById("gyaku-modal"); if (m) m.remove(); ui = null; }
  window.gyakuClose = close;
  function shell(inner) {
    var w = document.getElementById("gyaku-modal");
    if (!w) { w = document.createElement("div"); w.id = "gyaku-modal"; w.setAttribute("role", "dialog");
      w.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(74,59,82,.45);display:flex;align-items:center;justify-content:center;padding:12px;";
      w.onclick = function (e) { if (e.target === w) close(); }; document.body.appendChild(w); }
    w.innerHTML = '<div style="background:#fff;border-radius:22px;padding:16px 14px;max-width:440px;width:100%;max-height:90vh;overflow-y:auto;font-family:\'Zen Maru Gothic\',sans-serif;color:#4a3b52;box-shadow:0 10px 0 rgba(14,116,144,.2);">' + inner + '</div>';
  }
  function iyView() {
    var s = iy(), days = iyDays(), t = today(), g = gy();
    var h = '<div style="font-size:16px;font-weight:900;color:#0e7490">🗓 いつ やる？（冬休みの 7日間）</div>' +
      '<div style="font-size:12.5px;color:#7a6985;line-height:1.6;margin:4px 0 8px">まなびプランを いつ やるか、日ごとに えらんで ならべよう。おすと かわるよ（🌅朝 → ☀️昼 → 🌙夜 → 💤お休み）。できなかった 日が あっても だいじょうぶ。</div>' +
      (g && g.w != null && LADDER[g.g] ? '<div style="font-size:12.5px;background:#ecfeff;border-radius:10px;padding:6px 8px;margin-bottom:6px">🪜 今週の 1段：<b>' + esc(LADDER[g.g].w[g.w]) + '</b></div>' : '') +
      days.map(function (d) {
        var dt = new Date(d + "T00:00:00"), sl = s.slots[d], past = d < t, isT = d === t;
        return '<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px dashed #cffafe">' +
          '<div style="width:74px;font-size:13px;font-weight:900;color:' + (isT ? "#0e7490" : "#4a3b52") + '">' + (dt.getMonth() + 1) + '/' + dt.getDate() + '（' + WD[dt.getDay()] + '）' + (isT ? '<br><span style="font-size:10.5px">きょう</span>' : '') + '</div>' +
          '<button type="button" ' + (past ? "disabled" : 'onclick="window.gyakuSlot(\'' + d + '\')"') + ' style="' + BTN + 'flex:1;background:' + (sl ? "#ecfeff" : "#f8fafc") + ';border:2px solid ' + (sl ? "#67e8f9" : "#e2e8f0") + ';color:#155e75;font-size:14px;opacity:' + (past ? ".6" : "1") + '">' + (sl ? SE[sl] + " " + (sl === "休" ? "お休み" : sl) : "＋ えらぶ") + '</button>' +
          '<div style="width:28px;text-align:center;font-size:18px">' + (s.done[d] ? "✓" : "") + '</div></div>';
      }).join("") +
      '<button type="button" onclick="window.gyakuIySave()" style="' + BTN + 'display:block;width:100%;margin-top:10px;background:#0891b2;color:#fff;font-size:14px">これで いく</button>';
    shell(h);
  }
  window.gyakuIyOpen = function () { var s = iy(); if (!s) return; if (!s.from || !iyActive()) { s.from = today(); s.slots = {}; s.done = {}; } ui = "iy"; iyView(); };
  window.gyakuSlot = function (d) { var s = iy(); var c = s.slots[d], i = c ? SLOTS.indexOf(c) + 1 : 0; if (i >= SLOTS.length) delete s.slots[d]; else s.slots[d] = SLOTS[i]; iyView(); };
  window.gyakuIySave = function () {
    var s = iy(), days = iyDays();
    log("🗓いつやる", "7日間を 決めた：" + days.map(function (d) { return d.slice(5).replace("-", "/") + (s.slots[d] || "－"); }).join(" "));
    save(); close(); row();
  };

  // ---------- 逆算はしご ----------
  function gy() { var d = sd(); if (!d) return null; if (!d.gyakusan || typeof d.gyakusan !== "object") d.gyakusan = {}; return d.gyakusan; }
  function noteNow() { try { var m = (window.PAPA_MISSIONS || [])[0]; var c = (m && m.confirmed) || []; return c.reduce(function (a, x) { return Math.max(a, x.no || 0); }, 0); } catch (e) { return 0; } }
  function notePace() { // さいきん 30日の 1日あたり
    try { var c = (window.PAPA_MISSIONS || [])[0].confirmed || [], lim = addDays(today(), -30); var n = c.filter(function (x) { return x.d >= lim; }).length; return n / 30; } catch (e) { return 0; }
  }
  function noteEta() {
    var left = 100 - noteNow(), p = notePace(); if (left <= 0) return "とうたつ！"; if (!p) return "";
    var d = new Date(now()); d.setDate(d.getDate() + Math.ceil(left / p)); return (d.getMonth() + 1) + "月" + (d.getDate() <= 10 ? "はじめ" : d.getDate() <= 20 ? "なかば" : "おわり") + "ごろ";
  }
  var LADDER = {
    note: { n: "📓 自学ノート No.100（3月まで）", m: null, w: ["今週 2題", "今週 3題", "今週 4題"], t: ["ネタを 1つ えらぶ", "見出しを 決める", "1ページ 書く"] },
    kanji: { n: "✍️ 3学期の 漢字テスト", m: ["まちがえた 漢字を ぜんぶ 書ける", "4年の 漢字を 半分 たしかめる", "漢字シートを 4まい"], w: ["漢字シート 1まい", "漢字シート 2まい", "にがての 字 5こ"], t: ["シートを 印刷する", "5問だけ かくして 書く", "まちがえた 字を 3回 書く"] },
    read: { n: "📚 300作品", m: ["今月 30作品 ふやす", "今月 50作品 ふやす", "読む ステージを ぜんぶ 1回"], w: ["4コマを 3話", "本を 2さつ", "おはなしを 1話"], t: ["4コマ 1話", "本を 10ページ", "読む ステージ 1つ"] }
  };
  function ladderMonth(g) {
    if (g !== "note") return LADDER[g].m;
    var n = noteNow(); return [8, 11, 15].map(function (k) { return "今月 " + k + "題（No." + (n + k) + " まで）"; });
  }
  function gyView() {
    var s = gy(), st = ui.st;
    var h = '<div style="font-size:16px;font-weight:900;color:#0e7490">🪜 逆算はしご</div><div style="font-size:12.5px;color:#7a6985;line-height:1.6;margin:4px 0 8px">ゴールから 数えて、今日 やる ことを 決めよう。えらぶ だけ。</div>';
    var n = noteNow();
    if (ui.step === 0) {
      h += '<div style="font-size:13px;font-weight:900">① ゴールは？</div>' + Object.keys(LADDER).map(function (k) {
        var sub = k === "note" ? '<br><span style="font-size:11.5px;font-weight:700">いま No.' + n + '・あと ' + Math.max(0, 100 - n) + '題' + (noteEta() ? '・いまの ペースなら ' + noteEta() : '') + '</span>' : "";
        return '<button type="button" onclick="window.gyakuPick(\'' + k + '\')" style="' + BTN + 'display:block;width:100%;text-align:left;margin-top:6px;padding:8px 12px;background:#ecfeff;border:2px solid #a5f3fc;color:#155e75;font-size:14px;line-height:1.5">' + LADDER[k].n + sub + '</button>';
      }).join("");
    } else {
      var L = LADDER[st.g], lv = ["今月", "今週", "今日"][ui.step - 1], opts = ui.step === 1 ? ladderMonth(st.g) : ui.step === 2 ? L.w : L.t;
      h += '<div style="font-size:12.5px;background:#f0fdfa;border-radius:10px;padding:6px 8px;line-height:1.7">🏁 ' + esc(L.n) + (st.m != null ? '<br>└ 今月：' + esc(ladderMonth(st.g)[st.m]) : '') + (st.w != null ? '<br>　└ 今週：' + esc(L.w[st.w]) : '') + '</div>' +
        '<div style="font-size:13px;font-weight:900;margin-top:8px">' + (ui.step + 1) + ' ' + lv + 'は？</div>' +
        opts.map(function (o, i) { return '<button type="button" onclick="window.gyakuPick(' + i + ')" style="' + BTN + 'display:block;width:100%;text-align:left;margin-top:6px;padding:8px 12px;background:#fff;border:2px solid #cffafe;color:#155e75;font-size:14px">' + esc(o) + '</button>'; }).join("");
    }
    h += '<button type="button" onclick="window.gyakuClose()" style="' + BTN + 'display:block;width:100%;margin-top:10px;background:#f1f5f9;color:#475569;font-size:13px">いまは やめる</button>';
    shell(h);
  }
  window.gyakuOpen = function () { if (!gy()) return; ui = { step: 0, st: {} }; gyView(); };
  window.gyakuPick = function (v) {
    if (!ui || !ui.st) return;
    if (ui.step === 0) ui.st.g = v; else if (ui.step === 1) ui.st.m = v; else if (ui.step === 2) ui.st.w = v; else ui.st.t = v;
    ui.step++;
    if (ui.step > 3) {
      var s = gy(), st = ui.st, L = LADDER[st.g];
      s.g = st.g; s.m = st.m; s.w = st.w; s.t = st.t; s.d = today();
      s.hist = (Array.isArray(s.hist) ? s.hist : []).concat([[today(), st.g, st.m, st.w, st.t]]).slice(-20);
      log("🪜逆算はしご", L.n + " → 今月「" + ladderMonth(st.g)[st.m] + "」→ 今週「" + L.w[st.w] + "」→ 今日「" + L.t[st.t] + "」" + (st.g === "note" ? "（いま No." + noteNow() + "）" : ""));
      save(); close(); row(); return;
    }
    gyView();
  };

  // ---------- まなびプランの 中の 1行 ----------
  function row() {
    var host = document.getElementById("tutor-plan-card"), steps = document.getElementById("tplan-steps");
    if (!host || !steps || !sd() || off("gyakusan")) return;
    iyCheck();
    var el = document.getElementById("gyaku-row");
    if (!el) { el = document.createElement("div"); el.id = "gyaku-row"; host.insertBefore(el, steps); }
    var g = gy(), s = iy(), t = today(), parts = [];
    var L = g && g.g && LADDER[g.g];
    if (L && g.d === t) parts.push('<button type="button" onclick="window.gyakuOpen()" style="' + BTN + 'min-height:36px;flex:1;text-align:left;padding:4px 10px;background:#ecfeff;border:1.5px solid #a5f3fc;color:#155e75;font-size:12px;line-height:1.4">🪜 きょう：' + esc(L.t[g.t]) + '</button>');
    else parts.push('<button type="button" onclick="window.gyakuOpen()" style="' + BTN + 'min-height:36px;flex:1;padding:4px 10px;background:transparent;border:1.5px dashed #a5f3fc;color:#0e7490;font-size:12px">🪜 ゴールから 今日を 決める</button>');
    if (iyPeriod()) {
      var sl = s.slots[t];
      if (iyActive() && sl) parts.push('<button type="button" onclick="window.gyakuIyOpen()" style="' + BTN + 'min-height:36px;padding:4px 10px;background:#ecfeff;border:1.5px solid #a5f3fc;color:#155e75;font-size:12px">🗓 ' + SE[sl] + (sl === "休" ? " お休みの日" : " " + sl + "に やる") + (s.done[t] ? " ✓" : "") + '</button>');
      else parts.push('<button type="button" onclick="window.gyakuIyOpen()" style="' + BTN + 'min-height:36px;padding:4px 10px;background:transparent;border:1.5px dashed #a5f3fc;color:#0e7490;font-size:12px">🗓 いつ やる？</button>');
    }
    var html = '<div style="display:flex;gap:6px;margin:-2px 0 8px">' + parts.join("") + '</div>';
    if (el.getAttribute("data-h") !== html) { el.innerHTML = html; el.setAttribute("data-h", html); }
  }
  ["renderTutorPlan", "updateUI"].forEach(function (fn) {
    var o = window[fn]; if (typeof o !== "function") return;
    window[fn] = function () { var r = o.apply(this, arguments); try { row(); } catch (e) {} return r; };
  });
  setInterval(function () { try { row(); } catch (e) {} }, 5000);
  window.GYAKU_LADDER = LADDER;
})();
