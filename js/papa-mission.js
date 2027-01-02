/* =====================================================================
   js/papa-mission.js — 👨 お父さんミッション（ホームの いちばん上に 出す カード）
   ★2026-10-28追加（保護者：りお宛に「自学ノート No.50 達成で 1000ロバックス！（ゆめかわ 毎日 やれば）」と 表示）
   ★2026-10-30変更（保護者）：ノートの 番号は アプリでは ふやさない・へらさない。
     お父さんが 書いた 自学ノートの しゃしんを Claude の チャットに 送り、Claude が たしかめて 下の confirmed に 1行 足す
     （= ここの ファイルを 直して 公開する）。子どもが おす ボタン（＋1・−1・しゃしん）は ない。
     しゃしんは アプリにも ポータルにも のこさない。
   ・PAPA_MISSIONS の confirmed：[{ no: ノート番号, d: "YYYY-MM-DD"（書いた 日）, t: "題名（なくて よい）" }]。
     いまの 番号＝confirmed の いちばん 大きい no（なければ startNo）。
   ・days は ゆめかわで 学習した 日（registerStudyStreak＝ステージ・探偵ラボなど）と 自学ノートで「✅ 書けた」を おした 日。
     saveData.papaMission[id] = { days: { "2026-10-28": 1, … }, done: たっせいを LOG に 書いたか }
   ・ごほうび（ロバックス）は アプリでは わたさない。たっせいしたら LOG に 1行 書いて、お父さんが わたす。
   ===================================================================== */
(function () {
  // ★2026-11-21（保護者）4年生の あいだの 大きな ゴールは No.100。ミッションの カードに 1行 出す（3月 おわりまで）
  var GRAND = { to: "りお", no: 100, until: "2027-03-31", label: "4年生の ゴール" };
  var PAPA_MISSIONS = [
    { id: "jigaku50", to: "りお", start: "2026-10-28", startNo: 39, goalNo: 50,
      title: "自学ノート No.50 たっせいで 1000ロバックス！", cond: "（ゆめかわを 毎日 やれば）",
      // お父さんが しゃしんで たしかめた ページ（Claude が 足す）
      confirmed: [
        { no: 39, d: "2026-10-21", t: "運動会の ふり返り" },
        { no: 40, d: "2026-11-07", t: "漢字（二学期の 漢字 まとめ）" },
        { no: 41, d: "2026-11-08", t: "名古屋市科学館・プラネタリウム（ラーケーション）" },
        { no: 42, d: "2026-11-09", t: "かけ算（1×2×…×10 と 12345×678910）" },
        { no: 43, d: "2026-11-10", t: "47都道府県 きょりの わ" },
        { no: 44, d: "2026-11-11", t: "作文（学校の こと・校外学習で したい こと）" },
        { no: 45, d: "2026-11-12", t: "漢字（4年の 漢字の ことば 43こ）" },
        { no: 46, d: "2026-11-17", t: "漢字（社会見学・地名・理科の ことば 48こ）" },
        { no: 47, d: "2026-11-18", t: "算数（面積くらべ「何倍の 広さ？」）" },
        { no: 48, d: "2026-11-19", t: "かけ算（分数・小数・面積・計算の 順じょ・3けた×3けた）" },
        { no: 49, d: "2026-11-22", t: "漢字（部首ごとに なかま分け・3年と 4年の 字）" },
        { no: 50, d: "2026-11-24", t: "数字の「50」大研究（お金・世界・電気・50年前・クイズ）" },
        { no: 51, d: "2026-11-25", t: "計算（□を つかった 式・わり算と かけ算の 筆算）" },
        { no: 52, d: "2026-11-26", t: "がい数（千の位までの 四捨五入・km²）" },
        { no: 53, d: "2026-11-27", t: "わり算（2けたで わる・小数・あまり・わり進み）" },
        { no: 54, d: "2026-11-30", t: "とじこめた 空気と 水（体積＝かさ・目もりで くらべる）" },
        { no: 55, d: "2026-12-01", t: "クイズ「どうして 背が 高く なるの？」（骨の 成長）" },
        { no: 56, d: "2026-12-02", t: "英語（たずねる ことば What・Who・Where・When・Why・How）" },
        { no: 57, d: "2026-12-03", t: "漢字（テストの 空らんを もういちど＋ ドリルから 書きうつし）" },
        { no: 58, d: "2026-12-05", t: "平方数（おみやげ算・面積の 図・筆算で たしかめ）" },
        { no: 59, d: "2026-12-07", t: "がい数（切り捨て・切り上げで 見積もる）" },
        { no: 60, d: "2026-12-08", t: "12月なのに 暖かい 理由（風の カーテン）" },
        { no: 61, d: "2026-12-09", t: "計ドリル 29 の 復習（問題づくり・答えから 作る）" },
        { no: 62, d: "2026-12-10", t: "昨日の 続き（文章題 かんせい）と かけ算（小数）" },
        { no: 63, d: "2026-12-12", t: "ことわざ（5つの 意味しらべ）" },
        { no: 64, d: "2026-12-14", t: "小数（×10 で 整数に して ÷10・km と m）" },
        { no: 65, d: "2026-12-15", t: "国語（4年の 漢字 書き出し その1）" },
        { no: 66, d: "2026-12-16", t: "国語（4年の 漢字 書き出し その2）" },
        { no: 67, d: "2026-12-17", t: "漢字の 続き（県名の 字）と 小数の わり算に ちょうせん" },
        { no: 68, d: "2026-12-20", t: "パーティーの 感想と 反省点" },
        { no: 69, d: "2026-12-28", t: "四字じゅく語（国語）" },
        { no: 70, d: "2027-01-02", t: "計算の ふく習（わり算）" }
      ] }
  ];
  // ★2026-11-21（保護者）つぎの 目標は No.75。No.50 に とどいた 日から 始まり、ノートの 番号は 同じ confirmed で 数える（番号は「題目」の 番号）。
  //   jigaku50 に とどいたら jigaku50 は 1行の「✅ とうたつ」に して、jigaku75 の カードを 出す。条件は ゆめかわを 毎日 つづける（へとへとの日も 1つ やれば ✓）。
  PAPA_MISSIONS.push({ id: "jigaku75", to: "りお", after: "jigaku50", startNo: 50, goalNo: 75,
    title: "自学ノート No.75 たっせいで 1000ロバックス！", cond: "（ゆめかわを 毎日 つづければ）", confirmed: PAPA_MISSIONS[0].confirmed });

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return iso(new Date(window.currentServerTime || Date.now())); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function byId(id) { return PAPA_MISSIONS.filter(function (m) { return m.id === id; })[0]; }
  function reached(m) { return curNo(m) >= m.goalNo; }
  function startOf(m) { // after の ある ミッションは、前の ミッションの 目標の 番号を たしかめた 日から
    if (!m.after) return m.start;
    var pre = byId(m.after), hit = (m.confirmed || []).filter(function (c) { return c.no >= pre.goalNo; }).sort(function (a, b) { return a.no - b.no; })[0];
    return hit ? hit.d : null;
  }
  function mine() { var id = window.playerId || ""; return PAPA_MISSIONS.filter(function (m) { if (m.to !== id) return false; if (!m.after) return true; var pre = byId(m.after); return pre && reached(pre) && !!startOf(m); }); }
  function succeeded(m) { return PAPA_MISSIONS.some(function (x) { return x.after === m.id && x.to === m.to && reached(m) && !!startOf(x); }); }
  function curNo(m) { var n = m.startNo; (m.confirmed || []).forEach(function (c) { if (c.no > n) n = c.no; }); return n; }
  function lastConf(m) { var l = (m.confirmed || []).slice().sort(function (a, b) { return a.no - b.no; }); return l[l.length - 1] || null; }
  function state(m) {
    var sd = window.saveData; if (!sd) return null;
    if (!sd.papaMission || typeof sd.papaMission !== "object") sd.papaMission = {};
    var s = sd.papaMission[m.id];
    if (!s || typeof s !== "object") s = sd.papaMission[m.id] = { days: {}, done: 0 };
    if (!s.days || typeof s.days !== "object") s.days = {};
    delete s.no; // ★2026-10-30：番号は アプリで もたない（confirmed）
    return s;
  }
  function dayList(m) {
    var out = [], d = new Date(startOf(m) + "T00:00:00"), end = today();
    for (var i = 0; i < 120; i++) { var k = iso(d); if (k > end) break; out.push(k); d.setDate(d.getDate() + 1); }
    return out;
  }
  function log(msg) { try { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: "👨お父さんミッション", msg: msg }); } catch (e) {} }
  function save() { try { if (window.saveGame) window.saveGame(); } catch (e) {} }

  function markToday() {
    mine().forEach(function (m) { var s = state(m); if (!s) return; var t = today(); if (t >= startOf(m) && !s.days[t]) { s.days[t] = 1; } check(m, s); });
  }
  function check(m, s) {
    var days = dayList(m), miss = days.filter(function (k) { return !s.days[k] && k !== today(); }).length;
    if (!s.done && curNo(m) >= m.goalNo && miss === 0) { s.done = 1; log("🎉 たっせい：" + m.title + "（No." + curNo(m) + "・毎日 " + days.length + "日）"); }
  }

  function cardHtml(m) {
    var s = state(m); if (!s) return "";
    if (succeeded(m)) return '<div style="margin:6px 0;padding:6px 12px;border-radius:12px;background:#fef3c7;font:800 12.5px \'Zen Maru Gothic\',sans-serif;color:#92400e">✅ ' + esc(m.title.replace(/で .*$/, "")) + '：とうたつ</div>';
    var days = dayList(m), t = today(), no = curNo(m), lc = lastConf(m);
    var got = days.filter(function (k) { return s.days[k]; }).length;
    var miss = days.filter(function (k) { return !s.days[k] && k !== t; }).length;
    var left = Math.max(0, m.goalNo - no), pct = Math.max(0, Math.min(100, Math.round((no - m.startNo) / (m.goalNo - m.startNo) * 100)));
    var dots = days.slice(-21).map(function (k) {
      var ok = !!s.days[k], isT = k === t;
      return '<span title="' + k + '" style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;font-size:10px;font-weight:900;' +
        (ok ? "background:#22c55e;color:#fff;" : isT ? "border:2px dashed #f59e0b;color:#b45309;" : "background:#e5e7eb;color:#9ca3af;") + '">' + (ok ? "✓" : Number(k.slice(8))) + '</span>';
    }).join("");
    var done = no >= m.goalNo && miss === 0;
    return '<section class="papa-mission" style="margin:10px 0;background:linear-gradient(135deg,#fff7ed,#fef3c7);border:3px solid #f59e0b;border-radius:18px;padding:12px 14px;font-family:\'Zen Maru Gothic\',sans-serif;box-shadow:0 4px 0 rgba(180,83,9,.25)">' +
      '<div style="font-size:12px;font-weight:900;color:#b45309">👨 お父さんミッション（' + esc(m.to) + 'へ）</div>' +
      '<div style="font-size:17px;font-weight:900;color:#7c2d12;margin:3px 0 0;line-height:1.4">' + esc(m.title) + '</div>' +
      '<div style="font-size:13px;font-weight:900;color:#9a3412">' + esc(m.cond) + '</div>' +
      (GRAND.to === m.to && today() <= GRAND.until ? '<div style="font-size:12px;font-weight:900;color:#7c2d12;margin-top:4px">🏁 ' + esc(GRAND.label) + '：No.' + GRAND.no + (no < GRAND.no ? '（あと ' + (GRAND.no - no) + '題・3月まで）' : '（とうたつ！）') + '</div>' : '') +
      '<div style="margin-top:8px;font-size:12.5px;font-weight:800;color:#7c2d12">📓 いまの 自学ノート：<b style="font-size:16px">No.' + no + '</b>' + (left ? '（あと ' + left + '題）' : '（No.' + m.goalNo + ' たっせい！）') + '</div>' +
      (lc ? '<div style="font-size:11px;font-weight:700;color:#92400e">さいごに お父さんが たしかめた ページ：No.' + lc.no + (lc.t ? '「' + esc(lc.t) + '」' : '') + '（' + esc(lc.d.slice(5).replace("-", "/")) + '）</div>' : '') +
      '<div style="height:10px;background:#fff;border-radius:999px;overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#f59e0b,#ef4444)"></div></div>' +
      '<div style="font-size:12.5px;font-weight:800;color:#7c2d12">📅 ゆめかわ 毎日：' + esc(startOf(m).slice(5).replace("-", "/")) + 'から ' + days.length + '日中 <b>' + got + '日</b>' + (miss ? '　<span style="color:#dc2626">（できなかった 日 ' + miss + '日）</span>' : '　<span style="color:#16a34a">（ぜんぶ できて いる！）</span>') + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:3px;margin-top:5px">' + dots + '</div>' +
      (done ? '<div style="margin-top:8px;background:#16a34a;color:#fff;border-radius:12px;padding:8px;text-align:center;font-weight:900">🎉 たっせい！</div>'
            : '<div style="margin-top:6px;font-size:11px;font-weight:700;color:#92400e">自学ノートを 書いたら、お父さんに 見せてね。お父さんが たしかめると ノートの 番号が ふえるよ。</div>') +
      (window.openAshiato ? '<button type="button" onclick="window.openAshiato()" style="margin-top:8px;border:none;border-radius:12px;padding:7px 12px;background:#fff;color:#0f766e;font:900 12.5px \'Zen Maru Gothic\',sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(15,118,110,.25)">📚 これまでの あしあとを 見る</button>' : '') +
      '</section>';
  }
  function render() {
    try {
      var host = document.getElementById("tutor-plan-card"); if (!host || !host.parentNode) return;
      var old = document.getElementById("papa-mission-box");
      var ms = mine();
      if (!ms.length || !window.saveData) { if (old) old.remove(); return; }
      var box = old || document.createElement("div"); box.id = "papa-mission-box";
      box.innerHTML = ms.map(cardHtml).join("");
      if (!old) host.parentNode.insertBefore(box, host);
    } catch (e) { console.error("papa-mission", e); }
  }
  window.renderPapaMission = render;
  window.PAPA_MISSIONS = PAPA_MISSIONS;

  function wrap(name, after) {
    var o = window[name]; if (typeof o !== "function" || o._pmWrapped) return !!(o && o._pmWrapped);
    var w = function () { var r = o.apply(this, arguments); try { after.apply(this, arguments); } catch (e) {} return r; };
    w._pmWrapped = true; window[name] = w; return true;
  }
  function install() {
    var a = wrap("registerStudyStreak", function () { markToday(); render(); });
    // 「✅ 書けた」では 番号は ふえない。書いた 日の ✓ と「お父さんに 見せてね」だけ
    var b = wrap("jigakuDone", function () {
      markToday(); save(); render();
      var r = document.getElementById("jigaku-result");
      if (r && mine().length) r.insertAdjacentHTML("beforeend", '<div style="margin-top:8px;background:#fff7ed;border:2px solid #fbbf24;border-radius:12px;padding:8px;text-align:center;font-size:12.5px;font-weight:900;color:#9a3412">👨 書いた ノートを お父さんに 見せよう。お父さんが たしかめると、ミッションの ノート番号が ふえるよ。</div>');
    });
    var c = wrap("renderTutorPlan", function () { render(); });
    return a && b && c;
  }
  // ★2026-10-30：前の 版（数分だけ 公開）で たんまつに のこった しゃしんを けす
  try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("kids_jigaku_photo_") === 0) localStorage.removeItem(k); }); } catch (e) {}
  if (!install()) { var n = 0, iv = setInterval(function () { if (install() || ++n > 60) clearInterval(iv); }, 250); }
})();
