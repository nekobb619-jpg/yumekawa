#!/usr/bin/env node
// ★2026-12-26 習って いない 漢字 しらべ（保護者：過疎・過密 など 習って いない 漢字が 問題に ある → 新しい 問題の たびに 基本を わすれない）。
// 使い方：node tools/quiz-audit/kanji-grade.js [学年=4] [ステージidの 一部 …] [--words]
//   q・a（選択肢）・hint に、その 学年までに 習わない 漢字が ある 問題を 出す。--words で「漢字の かたまり」ごとの 数（ふりがな 辞書づくり 用）。
//   すでに 直後に（よみ）が ある ことばは 数えない。漢検・英語の ステージは のぞく。国語/漢字 の 読み問題は ふりがなを つけない（答えが ばれる）。
const fs = require("fs"), path = require("path");
const args = process.argv.slice(2), words = args.includes("--words");
const pos = args.filter((a) => !a.startsWith("--")); const grade = /^\d$/.test(pos[0] || "") ? +pos.shift() : 4;
const G = JSON.parse(fs.readFileSync(path.join(__dirname, "kyoiku-kanji.json"), "utf8")).grade;
const ok = new Set(); for (let i = 1; i <= grade; i++) (G[i] || []).forEach((c) => ok.add(c));
global.window = {}; const dir = path.join(__dirname, "../../js/quizzes");
for (const f of fs.readdirSync(dir)) new Function("window", fs.readFileSync(path.join(dir, f), "utf8"))(global.window);
const isK = (c) => /[\u4e00-\u9fff々]/.test(c);
function bad(t) { // 習って いない 字を ふくむ 漢字の かたまり（直後に（ よみ ）が あれば のぞく）
  const out = []; const re = /[\u4e00-\u9fff々]+/g; let m;
  while ((m = re.exec(t || ""))) { const w = m[0]; if ([...w].some((c) => !ok.has(c) && c !== "々")) { const after = t.slice(m.index + w.length); if (!/^（[ぁ-んー]+）/.test(after) && t.indexOf(w + "（") < 0) out.push(w); } }
  return out;
}
let nQ = 0, nBad = 0; const byStage = {}, byWord = {};
for (const k of Object.keys(window)) { if (!/^CONTENT_QUIZZES/.test(k)) continue;
  for (const sid of Object.keys(window[k])) { if (/漢検|英語/.test(sid)) continue; if (pos.length && !pos.some((p) => sid.includes(p))) continue;
    window[k][sid].forEach((q, i) => { nQ++; const w = [q.q, ...(q.a || []), q.hint].flatMap(bad); if (!w.length) return; nBad++;
      (byStage[sid] = byStage[sid] || []).push("#" + (i + 1) + " " + [...new Set(w)].join("・")); w.forEach((x) => (byWord[x] = (byWord[x] || 0) + 1)); });
  } }
console.log("学年 " + grade + " まで：" + nQ + "問中 " + nBad + "問に 習って いない 漢字（q・a・hint）");
if (words) { Object.entries(byWord).sort((a, b) => b[1] - a[1]).forEach(([w, n]) => console.log(n + "\t" + w)); }
else Object.entries(byStage).sort((a, b) => b[1].length - a[1].length).forEach(([s, l]) => console.log("\n■ " + s + "（" + l.length + "）\n  " + l.join("\n  ")));
