#!/usr/bin/env node
// ★2026-12-26 ステージの q・a・hint・job_desc に（よみ）を 足す。node tools/quiz-audit/add-yomi.js ステージid …
//   ことばと よみは yomi-dict.json（長い ことばから 先に。直後に （ か 漢字が つづく ときは 足さない＝熟語の 一部を こわさない）。
//   1つの 文字列の 中で 同じ ことばは さいしょの 1回だけ。国語/漢字・漢検 の ステージには 使わない（読みの 答えが ばれる）。
const fs = require("fs"), path = require("path");
const D = JSON.parse(fs.readFileSync(path.join(__dirname, "yomi-dict.json"), "utf8"));
const keys = Object.keys(D).sort((a, b) => b.length - a.length);
const ids = process.argv.slice(2); if (!ids.length) { console.log("ステージid を 書いてね"); process.exit(1); }
const dir = path.join(__dirname, "../../js/quizzes"); let total = 0;
function yomi(s) { if (typeof s !== "string") return s;
  for (const w of keys) { const re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![（\\u4e00-\\u9fff々])"); if (re.test(s)) { s = s.replace(re, w + "（" + D[w] + "）"); total++; } }
  return s; }
for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f); let src = fs.readFileSync(p, "utf8"), changed = false;
  for (const id of ids) { if (/国語\/漢字|漢検/.test(id)) { console.log("とばす（読みの 答えが ばれる）：" + id); continue; }
    const key = JSON.stringify(id) + ": ["; const i = src.indexOf(key); if (i < 0) continue;
    // ブロックの おわり（同じ 深さの ] ）を さがす
    let j = i + key.length, depth = 1, inStr = false, esc = false;
    for (; j < src.length && depth; j++) { const c = src[j]; if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
      if (c === '"') inStr = true; else if (c === "[" || c === "{") depth++; else if (c === "]" || c === "}") depth--; }
    const block = src.slice(i + key.length - 1, j); let arr; try { arr = JSON.parse(block); } catch (e) { console.log("JSON に できない：" + id + "（" + e.message + "）"); continue; }
    arr.forEach((q) => { ["q", "hint", "job_desc"].forEach((k) => { if (q[k]) q[k] = yomi(q[k]); }); if (Array.isArray(q.a)) q.a = q.a.map(yomi); });
    const ind = (src.lastIndexOf("\n", i) < 0 ? "" : src.slice(src.lastIndexOf("\n", i) + 1, i));
    src = src.slice(0, i + key.length - 1) + JSON.stringify(arr, null, 2).replace(/\n/g, "\n" + ind) + src.slice(j); changed = true; console.log("✓ " + id);
  }
  if (changed) fs.writeFileSync(p, src); }
console.log("よみを 足した 数：" + total);
