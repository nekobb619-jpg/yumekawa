// ★2026-12-18追加 📚 300作品カウンター（保護者「採用」：動画「語彙力。ステップ3＝短い 文章を 300作品 読む」）
//   読んだ「作品」を 数えて、まなびの あしあと（js/ashiato.js）の いちばん上に「📚 いま ◯作品 / 300」を 出す。
//   ごほうび・Q・単語帳は なし（数が 見える だけ）。
//   数える もの：
//    ① 読む ステージ（国語の 読解・説明文・情報読解）を 最後まで やった（1ステージ 1日 1回）… index.html の クリア処理から window.read300Stage(id)
//    ② 4コマ ことば探偵・えらんで 進む おはなし（lab）… ラボが localStorage yk_read300_q に {d,k,id} を 入れる → ここで 取りこむ（同じ id は 1回だけ）
//    ③ 家で 読んだ（本・まんが・問題集の 文章）… あしあとの「🏠 家で 読んだ」で えらぶ だけ（書かない、1日 5回まで）
//   saveData.read300 { n, ids:{id:1}（lab の 話・ステージ×日）, log:[[日,種類,id]]（さいご 120）}。ext行（SAVE_EXT_FIELDS）。
(function () {
  var GOAL = 300, HOME_MAX = 5;
  var READ_RE = /^国語\/(読解|説明文|情報読解)\//;
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function off() { try { return window.studyRuleOff && window.studyRuleOff("read300"); } catch (e) { return false; } }
  function st() {
    var s = window.saveData; if (!s) return null;
    if (!s.read300 || typeof s.read300 !== "object") s.read300 = { n: 0, ids: {}, log: [] };
    var r = s.read300; if (!r.ids) r.ids = {}; if (!r.log) r.log = []; if (typeof r.n !== "number") r.n = 0;
    return r;
  }
  function add(kind, id) {
    var r = st(); if (!r) return false;
    if (id && r.ids[id]) return false;
    if (id) r.ids[id] = 1;
    r.n++; r.log.push([today(), kind, id || ""]); if (r.log.length > 120) r.log = r.log.slice(-120);
    // ids が ふえすぎない ように：ステージ×日 は 40日 たったら けす
    if (Object.keys(r.ids).length > 400) { var lim = Date.now() - 40 * 864e5; Object.keys(r.ids).forEach(function (k) { var m = k.match(/@(\d{4}-\d\d-\d\d)$/); if (m && new Date(m[1]).getTime() < lim) delete r.ids[k]; }); }
    return true;
  }
  function save() { try { if (window.saveGame) window.saveGame(); } catch (e) {} }
  function log(msg) { try { if (window.postToGAS && window.playerId) window.postToGAS({ action: "LOG", playerId: window.playerId, message: "📚300作品：" + msg }); } catch (e) {} }

  window.read300Stage = function (id) {
    if (off() || !id || !READ_RE.test(id) || window.currentActiveStageIsMaster) return;
    add("ステージ", "st:" + id + "@" + today());
  };
  function pull() {
    if (off() || !window.saveData || !window.saveDataConfirmedSource) return;
    var q; try { q = JSON.parse(localStorage.getItem("yk_read300_q") || "[]"); } catch (e) { q = []; }
    if (!q.length) return;
    var got = 0;
    q.forEach(function (x) { if (x && x.id && add(x.k || "ラボ", "lab:" + x.id)) got++; });
    try { localStorage.removeItem("yk_read300_q"); } catch (e) {}
    if (got) { save(); log("ラボで +" + got + "（いま " + st().n + "）"); }
  }
  setInterval(pull, 4000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) pull(); });

  var KINDS = [["📕", "本"], ["📗", "まんが"], ["📄", "問題集の 文章"]];
  function homeToday() { var r = st(), t = today(); return r ? r.log.filter(function (x) { return x[0] === t && x[1].indexOf("家") === 0; }).length : 0; }
  window.read300Home = function (i) {
    if (homeToday() >= HOME_MAX) return;
    var k = KINDS[i]; if (!k) return;
    add("家:" + k[1], ""); save(); log("家で 読んだ（" + k[1] + "）いま " + st().n);
    window._read300Open = 0; render();
  };
  window.read300Toggle = function () { window._read300Open = !window._read300Open; render(); };
  function html() {
    var r = st(); if (!r) return "";
    var n = r.n, pct = Math.min(100, Math.round(n / GOAL * 100)), ht = homeToday();
    var lab = r.log.filter(function (x) { return x[1] === "4コマ" || x[1] === "おはなし"; }).length;
    var h = '<div id="read300-box" style="background:#eef2ff;border:2px solid #c7d2fe;border-radius:14px;padding:10px 12px;margin-top:8px">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:15px;font-weight:900;color:#4338ca">📚 いま ' + n + '作品 <span style="font-size:12px;color:#6366f1">/ ' + GOAL + '</span></div>' +
      (n >= GOAL ? '<div style="font-size:12px;font-weight:900;color:#b45309">🎉 300 たっせい！</div>' : '<div style="font-size:11px;font-weight:700;color:#7a6985">あと ' + (GOAL - n) + '</div>') + '</div>' +
      '<div style="height:10px;background:#fff;border-radius:999px;margin:6px 0;overflow:hidden"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#818cf8,#c084fc)"></div></div>' +
      '<div style="font-size:11px;font-weight:700;color:#7a6985;line-height:1.5">読む ステージ・🎭4コマ・📖おはなし・家で 読んだ ものを 1つずつ 数えるよ。たくさん 読むと、知らない ことばも 前後から わかる ように なる。</div>';
    if (window._read300Open) {
      h += '<div style="font-size:12px;font-weight:900;margin-top:8px">何を 読んだ？</div><div style="display:flex;gap:6px;margin-top:4px">' +
        KINDS.map(function (k, i) { return '<button style="flex:1;border:2px solid #c7d2fe;background:#fff;border-radius:12px;padding:8px 4px;font:900 12.5px \'Zen Maru Gothic\',sans-serif;cursor:pointer;color:#3730a3;min-height:44px" onclick="window.read300Home(' + i + ')">' + k[0] + '<br>' + k[1] + '</button>'; }).join("") + '</div>';
    } else if (ht < HOME_MAX) {
      h += '<button style="margin-top:8px;border:none;border-radius:12px;padding:8px 12px;font:900 12.5px \'Zen Maru Gothic\',sans-serif;cursor:pointer;background:#c7d2fe;color:#3730a3;min-height:40px" onclick="window.read300Toggle()">🏠 家で 読んだ ＋1</button>';
    }
    if (lab < 3) h += '<div style="font-size:11px;color:#7a6985;margin-top:6px">🧪 ラボの「🎭 4コマ ことば探偵」「📖 えらんで 進む おはなし」も 1話で 1作品。</div>';
    return h + '</div>';
  }
  function render() {
    var old = document.getElementById("read300-box"); if (old) { old.outerHTML = html(); return; }
    var m = document.getElementById("ashiato-modal"); if (!m) return;
    var inner = m.firstElementChild; if (!inner || inner.children.length < 2) return;
    var d = document.createElement("div"); d.innerHTML = html();
    inner.insertBefore(d.firstElementChild, inner.children[2] || null);
  }
  function wrap() {
    var o = window.openAshiato; if (!o || o._r300) return !!o;
    var w = function () { var r = o.apply(this, arguments); if (!off()) { pull(); window._read300Open = 0; render(); } return r; };
    w._r300 = 1; window.openAshiato = w; return true;
  }
  if (!wrap()) { var t = setInterval(function () { if (wrap()) clearInterval(t); }, 500); }
})();
