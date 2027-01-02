/* 📚 まなびの あしあと（2026-12-11、保護者「採用」）
   自学ノートと テストを 月ごとに 1行ずつ ならべて、あとから ふりかえれる ように する。
   ・1行＝ ✨ できた こと ＋ 💡 コツ（子ども向けの ことば）＋ テストは 🎩 ワナ（wana {w:しかけの ことば, s:種明かし 1文, q:{q,a}}。2026-12-22〜）。点数・おこづかいは 出さない（くらべない・点だけ 見ない）。
   ・🧠 きょうの 思い出し：1日 1問だけ、5〜35日 前の 自分の 記録から 3択（書かせない・ごほうび なし）。
   ・🌱 つぎの 自学の たね：さいきんの 記録の「つづき」を 2〜3こ（自学ノートの ネタえらびからも ひらける）。
   ・入口は ☰メニュー・お父さんミッションの カード・自学ノートの ネタえらび。ホームには 何も ふやさない。
   ・データは 下の ITEMS に Claude が 足す（保護者が 自学ノート・テストの 写真を 送った とき。ポータル notes / allowTests と 同じ 日）。
     { id, d:"YYYY-MM-DD", k:"n"（自学ノート）|"t"（テスト）, no, t:題, ok:できた こと, tip:コツ, q:{q, a:[正解, まちがい, まちがい]}, tane:[つづきの ネタ] }
     名前・学校・先生・点数は 書かない。テストの 文は 写さない。
   ・セーブ：saveData.ashiato {d:さいごに 思い出しを した 日, log:[[日, id, 1|0]]（60）} … ext 行。LOG「📚あしあと」。 */
(function () {
  "use strict";
  var ITEMS = [
    { id: "n39", d: "2026-10-21", k: "n", no: 39, t: "運動会の ふり返り", ok: "「〜の 意味なのか？」と 疑問から 書き始めた", tip: "できを 99% と 1% に 分けると、つぎに 生かす ことが 見つかる",
      q: { q: "No.39 運動会の ふり返り、書き始めは どんな 形だった？", a: ["疑問（〜なのか？）から 書いた", "点数から 書いた", "天気から 書いた"] } },
    { id: "n40", d: "2026-11-07", k: "n", no: 40, t: "漢字（二学期の 漢字 まとめ）", ok: "テストで まちがえた 札・参・末・機会を ぜんぶ 書けた", tip: "にた 字（末と 未）は ならべて 書くと ちがいが わかる" },
    { id: "n41", d: "2026-11-08", k: "n", no: 41, t: "科学館・プラネタリウムの ふり返り", ok: "地しんも 色も 音も「波」で つながると 気づいた", tip: "ちがう ものの 共通点を さがすと、学びが つながる",
      q: { q: "No.41 科学館で 気づいた「いろいろな 物の 共通点」は？", a: ["どれも 波だった", "どれも 重かった", "どれも 冷たかった"] }, tane: ["ほかにも「波」の なかまを さがす（海・ばね・光…）"] },
    { id: "n42", d: "2026-11-09", k: "n", no: 42, t: "大きな かけ算（1×2×…×10 と 12345×678910）", ok: "6だんの 筆算を 位を そろえて 最後まで", tip: "大きな 筆算は 位を そろえるのが いのち" },
    { id: "n43", d: "2026-11-10", k: "n", no: 43, t: "47都道府県 きょりの わ", ok: "47 ぜんぶ 書いて、200km・300km が 多いと 気づいた", tip: "表に して 数えると きまりが 見える",
      q: { q: "No.43 小牧から いちばん 多かった きょりの グループは？", a: ["200km・300km", "1000km いじょう", "100km いない"] } },
    { id: "n44", d: "2026-11-11", k: "n", no: 44, t: "作文（学校の こと・校外学習で したい こと）", ok: "テーマも 書き方も 自分で 決めて、「なぜかと いうと」で わけも", tip: "「なぜかと いうと」を 入れると 読む 人に 伝わる" },
    { id: "n45", d: "2026-11-12", k: "n", no: 45, t: "漢字（4年の 漢字の ことば）", ok: "テストで まちがえた 字を、ちがう ことばで ぜんぶ 入れた", tip: "まちがえた 字は ちがう ことばで もう一度 書く" },
    { id: "n46", d: "2026-11-17", k: "n", no: 46, t: "漢字（社会見学・地名・理科の ことば）", ok: "見学の つぎの 日に 見て きた ことばを 48こ まとめた", tip: "なかまごとに 分けて 書くと おぼえやすい" },
    { id: "n47", d: "2026-11-18", k: "n", no: 47, t: "面積くらべ「何倍の 広さ？」", ok: "「小さい ほうが 1倍」と もとを 先に 決めて ÷ で 出せた", tip: "何倍？は「もと（1倍）」を 先に 決めて わり算",
      q: { q: "No.47「何倍の 広さ？」を 出す とき、さいしょに 決めたのは？", a: ["どちらを 1倍（もと）に するか", "答えの 単位", "どちらが きれいか"] } },
    { id: "n48", d: "2026-11-19", k: "n", no: 48, t: "かけ算（分数・小数・計算の 順じょ）", ok: "0.1 と 1/10 が 同じだと つなげた", tip: "答えを ひっくり返して つぎの 問題に すると 問題が つながる" },
    { id: "n49", d: "2026-11-22", k: "n", no: 49, t: "漢字（部首ごとに なかま分け）", ok: "3年と 4年の 字を 部首で まとめて 90字", tip: "部首は 意味の 手がかり（さんずい＝水）",
      q: { q: "No.49 さんずいの 字は 何に 関係する ことが 多い？", a: ["水", "木", "人"] } },
    { id: "n50", d: "2026-11-24", k: "n", no: 50, t: "数字の「50」大研究", ok: "お金・世界・電気・50年前と、1つの 数を いろんな 教科で しらべた", tip: "1つの テーマを いろんな 見方で 見ると ページが ゆたかに なる",
      q: { q: "No.50「50」大研究で、50円玉に 穴が ある わけは？", a: ["100円玉と まちがえない ため（金ぞくも へる）", "ひもを 通す ため", "軽く 飛ばす ため"] }, tane: ["数字の「100」大研究（No.100 に むけて）"] },
    { id: "n51", d: "2026-11-25", k: "n", no: 51, t: "□を つかった 式と 筆算", ok: "4×□＝100 を わり算に かえて とけた", tip: "かけ算の □は わり算で もとめる",
      q: { q: "No.51「4×□＝100」の □は どう もとめた？", a: ["100÷4", "100−4", "100×4"] } },
    { id: "n52", d: "2026-11-26", k: "n", no: 52, t: "がい数（千の位までの 四捨五入）", ok: "まちがえた 2問を 自分で 直して、もう1問 作った", tip: "□の 数が 5 いじょう → 線の すぐ 左を 1 ふやす" },
    { id: "n53", d: "2026-11-27", k: "n", no: 53, t: "わり算（2けたで わる・わり進み）", ok: "900÷88 を わり進めて 約10.2 まで", tip: "答えが 出たら たしかめ算（わる数×商＋あまり）" },
    { id: "n54", d: "2026-11-30", k: "n", no: 54, t: "とじこめた 空気と 水", ok: "「空気を おしちぢめてる」と 自分の ことばで 書けた", tip: "目もりで 前と あとを くらべると ちがいが はっきり する",
      q: { q: "No.54 力を 加えると 体積が 小さく なるのは？", a: ["空気", "水", "どちらも"] } },
    { id: "n55", d: "2026-12-01", k: "n", no: 55, t: "クイズ「どうして 背が 高く なるの？」", ok: "写して いて「ホルモンって なに？」と 気に なった", tip: "わからない ことばに 気づいたら、しらべる チャンス",
      q: { q: "No.55 背が 高く なるのは なぜ？", a: ["骨が 長く のびるから", "骨の 数が ふえるから", "肉が ふえるから"] }, tane: ["「ホルモンって なに？」を 自分の ことばで 1ページ"] },
    { id: "n56", d: "2026-12-02", k: "n", no: 56, t: "英語（たずねる ことば）", ok: "「どうすれば いい？」は How では なく What と 気づいた", tip: "日本語の「どう」を そのまま How に しない",
      q: { q: "No.56「どうすれば いいですか？」を 英語に すると？", a: ["What should I do?", "How should I do?", "Why should I do?"] } },
    { id: "n57", d: "2026-12-03", k: "n", no: 57, t: "漢字（テストの 空らんを もういちど）", ok: "書けない だろう 漢字を 自分で えらんで 書いた", tip: "できる・できないを 自分で 分けるのが 大事な 力" },
    { id: "n58", d: "2026-12-05", k: "n", no: 58, t: "平方数（おみやげ算）", ok: "おみやげを 右に うつす 図で、こつの わけまで 書けた", tip: "計算の こつは 面積の 図で わけが わかる",
      q: { q: "No.58 おみやげ算で 16×16 は？", a: ["(16＋6)×10＋6×6", "16×10＋16", "(16−6)×6"] }, tane: ["一の位が ちがう とき（14×16）は どう なる？", "35×35 を おみやげ算で"] },
    { id: "n59", d: "2026-12-07", k: "n", no: 59, t: "がい数（切り捨て・切り上げで 見積もる）", ok: "切り上げの「970円で 買える」を 書けた", tip: "足りる？ は 切り上げ、こえた？ は 切り捨て",
      q: { q: "No.59「この お金で 買える？」を たしかめる ときは？", a: ["切り上げて 見積もる", "切り捨てて 見積もる", "見積もらない"] } },
    { id: "n60", d: "2026-12-08", k: "n", no: 60, t: "12月なのに 暖かい 理由（風の カーテン）", ok: "風の カーテンの 図で しくみを 書いた", tip: "なぜ？ → しくみ → 図 の じゅんで 書く",
      q: { q: "No.60 あたためられた 空気は どう 動く？", a: ["軽く なって 上へ", "重く なって 下へ", "動かない"] }, tane: ["じゃあ 寒く なるのは どんな とき？（風の カーテンが 南へ）"] },
    { id: "n61", d: "2026-12-09", k: "n", no: 61, t: "問題づくり（答えから 作る）", ok: "あまりが 出たのに 自分で 気づいて、答えから 作りなおした（先生「すばらしい」）", tip: "問題づくりは 答え → 途中の 数 → 問題文 の じゅん",
      q: { q: "No.61 わりきれる 問題を 作る コツは？", a: ["答えを 先に 決めて 逆に たどる", "数を てきとうに 入れる", "大きい 数に する"] }, tane: ["わり算の 問題を 答えから 作る（2つめ）"] },
    { id: "n62", d: "2026-12-10", k: "n", no: 62, t: "文章題 かんせい ＋ 小数の かけ算", ok: "きのうの 問題を 文章まで しあげ、10.2×2.06 も 正解", tip: "答えの 点は、かける 2つの 小数の けた数を あわせた だけ 動く",
      q: { q: "No.62 3.4×1.2 の 答えは？（点の 位置に 注意）", a: ["4.08", "40.8", "0.408"] }, tane: ["小数×小数の なぞ：点は どこに 動く？", "「だいたい いくつ？」で 点の 位置を たしかめる"] },
    { id: "n63", d: "2026-12-12", k: "n", no: 63, t: "ことわざ（5つの 意味しらべ）", ok: "絵に描いた餅・塵も積もれば山となる など 5つの 意味を 書いた（むずかしい 漢字も）", tip: "ことわざは「たとえ」。何を 何に たとえて いるかを 考える",
      q: { q: "No.63「塵も 積もれば 山と なる」の 意味は？", a: ["小さな ものも 積もれば 大きく なる", "山の ちりを はらう", "ごみは すぐ 捨てる"] }, tane: ["ことわざを 自分の 生活の 場面で 使って みる（例文づくり）"] },
    { id: "n64", d: "2026-12-14", k: "n", no: 64, t: "小数（×10 で 整数に して ÷10・km と m）", ok: "自分で 8問 作って ぜんぶ 正解。さいごの 0 を 消す・3776m＝3.776km も", tip: "0.5×7 は ×10 して 5×7＝35、さいごに ÷10 で 3.5",
      q: { q: "No.64 0.06×5 を とく とき、さいしょに どう した？", a: ["×100 して 6×5 に した", "÷100 して 0.0006 に した", "小数点を とって 65 に した"] }, tane: ["小数の わり算も ×10 で とけるかな？（3.5÷7）"] },
    { id: "n65", d: "2026-12-15", k: "n", no: 65, t: "国語（4年の 漢字 書き出し その1）", ok: "4年の 漢字を 1ページに 88字 書き出した（つぎの 日に つづき）", tip: "書けた 字より「書けなかった 字」に しるしを つけると、つぎに やる 字が わかる",
      tane: ["書き出した 漢字で、にて いる 字の ペアを さがす（末と 未・積と 績 など）"] },
    { id: "n66", d: "2026-12-16", k: "n", no: 66, t: "国語（4年の 漢字 書き出し その2）", ok: "きのうの つづきで もう 88字。2日で 4年の 漢字を ほぼ ぜんぶ 書き出した", tip: "同じ 部分を もつ 字（機・械・極、輪・論）を ならべると 形の ちがいが わかる",
      q: { q: "No.66 で ならべた「輪・論」。同じ 部分が あって、ちがうのは どこ？", a: ["左がわ（車と 言）", "右がわ", "どこも 同じ"] } },
    { id: "n67", d: "2026-12-17", k: "n", no: 67, t: "漢字の 続き（県名の 字）と 小数の わり算", ok: "茨・栃・潟・埼・崎・滋・岐・阜・阪・奈・岡・媛・徳・鹿・縄 を 書いた。たしかめ算で「変だ」と 自分で 気づいた", tip: "あまりの 小数点は、もとの わられる数の 小数点に そろえる。たしかめ：わる数×商＋あまり＝わられる数",
      q: { q: "No.67 53÷1.5＝35 あまり □。□に 入るのは？", a: ["0.5", "5", "0.05"] }, tane: ["53÷1.5 の たしかめ算：1.5×35＋0.5 を 計算して みる"] },
    { id: "n68", d: "2026-12-20", k: "n", no: 68, t: "パーティーの 感想と 反省点", ok: "楽しかった ことだけで なく、時間が ずれた ことを 自分で 反省点に して「次は ずれない ように」まで 書けた", tip: "ふりかえりは「よかった こと → こまった こと → 次は どうする」の じゅん",
      q: { q: "No.68 パーティーの 反省点で 書いた「次は どう する？」は？", a: ["時間が ずれない ように する", "カラオケを もっと 長く する", "パーティーを やめる"] }, tane: ["次の パーティーの きかく書：時間わりと ほかの クラスを よぶ 方法"] },
    { id: "n69", d: "2026-12-28", k: "n", no: 69, t: "四字じゅく語（国語）", ok: "弱肉強食・頭寒足熱・先手必勝・心機一転・以心伝心 の 5つを、意味と 読みがなを つけて まとめた", tip: "漢字 1字ずつの 意味を つなぐと、四字じゅく語の 意味が 見えて くる（頭・寒・足・熱）",
      q: { q: "No.69 ある きっかけから、気持ちを 入れかえる ことを 表すのは？", a: ["心機一転（しんきいってん）", "以心伝心（いしんでんしん）", "先手必勝（せんてひっしょう）"] }, tane: ["5つの 中から 1つ えらんで、自分の ことの 文を 作る（れい：3学期は 心機一転…）"] },
    { id: "n70", d: "2027-01-02", k: "n", no: 70, t: "計算の ふく習（わり算）", ok: "2けたで わる 筆算 4問 ぜんぶ 正解。商が たたない 位に × を 書いて、正しい 位に 商を たてた", tip: "商が たたない 位に × → たつ 位に 商。あまりが わる数より 小さいかも 見る",
      q: { q: "No.70 326÷48 の 商は、どの 位に たつ？", a: ["一の 位", "十の 位", "百の 位"] }, tane: ["商が 2けたに なる わり算を 1問、同じ × の 書き方で", "4問の 中から 1問 えらんで たしかめ算"] },

    { id: "t1121", d: "2026-11-21", k: "t", t: "社会 特色ある まち", ok: "城下町の 話と 資料を むすびつけられた", tip: "「過疎化（かそか）」の ような ことばが ふえた・へったの 向きを 決める",
      q: { q: "11/21 社会：「過疎化（かそか）」が すすむと 人は？", a: ["へる", "ふえる", "かわらない"] } },
    { id: "t1127", d: "2026-11-27", k: "t", t: "算数 面積", ok: "L字の 面積を 分けて 足す・取りのぞく が できた", tip: "1m² ＝ 100cm × 100cm ＝ 10000cm²",
      q: { q: "11/27 面積：1m² は 何cm²？", a: ["10000cm²", "100cm²", "10cm²"] } },
    { id: "t1130", d: "2026-11-30", k: "t", t: "理科 とじこめた 空気と 水", ok: "その日の うちに 自学 No.54 で 直した", tip: "おして ちぢむのは 空気、水は ちぢまない" },
    { id: "t1202", d: "2026-12-02", k: "t", t: "理科 物の 体積と 温度", ok: "あたためると 体積が 大きく なる ことが わかった", tip: "温度で いちばん 大きく 変わるのは 空気",
      q: { q: "12/2 理科：温度で 体積が いちばん 大きく 変わるのは？", a: ["空気", "金ぞく", "水"] } },
    { id: "t1203", d: "2026-12-03", k: "t", t: "国語 漢字の たしかめ", ok: "前に まちがえた 焼ける・続く・照らす・求める が 書けた", tip: "まちがえた 字は 日を あけて もう一度 書く" },
    { id: "t1207", d: "2026-12-07", k: "t", t: "理科 2学期の まとめ", ok: "金ぞくの 球は 熱すると 輪を 通らない が できた", tip: "答えが わかったら、とばさずに 書く（もったいない！）" },
    { id: "t1210a", d: "2026-12-10", k: "t", t: "国語 未来に つなぐ 工芸品", ok: "工芸品を 残したい 2つの 理由を 本文から ぬき出せた。漢字は ぜんぶ ○", tip: "「へった もの」は 本文で「へる・少なく」を さがす",
      q: { q: "12/10 国語：「実を 結ぶ」の 意味に 近いのは？", a: ["がんばりが よい 結果に なる", "ひもを むすぶ", "くだものが なる だけ"] } },
    { id: "t1210b", d: "2026-12-10", k: "t", t: "算数 がい数と その計算", ok: "見積もりの 問題が ぜんぶ ○（切り上げの つかいみちも、逆に たどる 問題も）", tip: "はんいの はしは 数直線で 指で なぞって たしかめる",
      q: { q: "12/10 算数：百の位までの がい数で 700 に なる いちばん 大きい 整数は？", a: ["749", "750", "740"] } },
    { id: "t1217a", d: "2026-12-17", k: "t", t: "算数 2学期・中間の まとめ（計算）", ok: "2けたで わる 筆算 4問・計算の 順じょ・がい数・面積の 式が ぜんぶ ○", tip: "1a＝100m²（10m×10m）、1ha＝10000m²（100m×100m）。1辺の 長さで おぼえる",
      q: { q: "12/17 算数：1ha は 何m²？", a: ["10000m²", "1000m²", "100000m²"] } },
    { id: "t1217b", d: "2026-12-17", k: "t", t: "算数 2学期・中間の まとめ（文章題）", ok: "あまりの ある わり算・倍の 図・見積もり・□の 式が ○", tip: "「2こ と 3こ」の ように 数が 2つ ある ときは、1つずつ 式に して から つなぐ",
      q: { q: "12/17 算数：「140円の チョコを 2こ と 50円の ガムを 3こ」の 1つの 式は？", a: ["140×2＋50×3", "140＋50×3", "(140＋50)×5"] } },
    { id: "t1221a", d: "2026-12-21", k: "t", t: "理科 物の あたたまり方（知識）", ok: "あたたかい 空気は 上へ・絵の具の 動き・金ぞくは 近い じゅん が ○", tip: "「いちばん 先に」は「いちばん はやく」。熱した ところに しるしを つけて、近い じゅんに 番号",
      wana: { w: "「いちばん 先に」の「先」", s: "出題者は「先」を ぼうの 先っぽ（はし）と 読む 子が いると 考えて、図の はしに 名前を つけて いた。「先に」＝「はやく」", q: { q: "12/21 理科の ワナ：「いちばん 先に あたたまるのは？」の「先に」と 同じ 意味は？", a: ["いちばん はやく", "いちばん はしっこで", "いちばん 前の ほうで"] } },
      q: { q: "12/21 理科：あたたまり方が 空気と にて いるのは？", a: ["水", "金ぞく", "どちらも にて いない"] } },
    { id: "t1221b", d: "2026-12-21", k: "t", t: "理科 物の あたたまり方（思考）", ok: "水の 色は 上から 変わる・水は 上から あたたまる が ○", tip: "「予想が 正しければ」は 予想の とおりに 考える。本当の 結果とは べつ",
      wana: { w: "「予想が 正しければ」", s: "出題者は、知って いる 本当の 結果（上から）で 答えて しまう 子が いると 考えた。聞かれて いるのは「予想の とおりなら どう なる？」", q: { q: "12/21 理科の ワナ：「予想が 正しければ、どう 変わる？」で 考える ことは？", a: ["予想の とおりなら どう なるか", "本当の 実験の 結果は どうか", "自分が どう 思うか"] } },
      q: { q: "12/21 理科：「水も 金ぞくと 同じ」と いう 予想が 正しければ、色は どう 変わる？", a: ["熱した ところから 近い じゅんに", "上の 方から じゅんに", "下の 方から じゅんに"] }, tane: ["空気・水・金ぞくの あたたまり方を 表に して くらべる"] },
    { id: "t1222a", d: "2026-12-22", k: "t", t: "国語 友情の かべ新聞（知識）", ok: "漢字の 読み 4つ・ふさわしい ことば（うなずく・もやす・こわばらせる・ふち取る）が ぜんぶ ○", tip: "資料＝もとに なる 材料、テーマ＝中心の 題材、引用＝人の 言葉を 自分の 文に 使う",
      wana: { w: "「中心に なる」と「もとに なる」", s: "出題者は 説明の 文を 1語だけ かえて（中心／もと）、資料と テーマを まぜる 子が いると 考えた。ちがう 1語を 見つけて 決める", q: { q: "12/22 国語の ワナ：「研究の 中心に なる 題材」は？", a: ["テーマ", "資料", "引用"] } },
      q: { q: "12/22 国語：「人の 言葉や 文章を 自分の 文章に 使う こと」は？", a: ["引用", "資料", "テーマ"] } },
    { id: "t1222b", d: "2026-12-22", k: "t", t: "国語 友情の かべ新聞（読みとり）", ok: "気持ちの 変化（ほっとした 顔）・したこと・理由・何の あとか、文から 正しく ぬき出せた", tip: "「何の 音？」は「何が どう なる 音」で 答える（〇〇が △△する 音）",
      wana: { w: "「ビリリリ」とは 何の 音？", s: "出題者は、音の まわりの 文を ぜんぶ 写す 子が いると 考えた。聞かれて いるのは「何が どう なった 音か」だけ", q: { q: "12/22 国語の ワナ：「〇〇とは 何の 音ですか」の 答え方は？", a: ["〇〇が △△する 音。", "音の 前と あとの 文を ぜんぶ 書く", "ビリリリ と 音を そのまま 書く"] } },
      q: { q: "12/22 国語：「何の 音ですか」と 聞かれたら、答えの さいごは？", a: ["〜音。", "〜から。", "〜こと。"] }, tane: ["気持ちの 変わった ところに 線を 引いて、物語の 気持ち マップを 作る"] },
  ];
  window.ASHIATO_ITEMS = ITEMS;

  function today() { var t = new Date((window.currentServerTime || Date.now()) + 9 * 3600000); return t.toISOString().slice(0, 10); }
  function daysAgo(d) { return Math.round((Date.parse(today()) - Date.parse(d)) / 86400000); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function st() { var sd = window.saveData; if (!sd) return null; if (!sd.ashiato || typeof sd.ashiato !== "object") sd.ashiato = { d: "", log: [] }; if (!Array.isArray(sd.ashiato.log)) sd.ashiato.log = []; return sd.ashiato; }
  function log(msg) { try { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: "📚あしあと", msg: msg }); } catch (e) {} }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // 思い出しの 1問：5〜35日 前・14日 いないに 正解して いない もの。いちばん 古い ものから（日で 少し ずらす）
  function pickRecall() {
    var s = st(); if (!s) return null;
    var okRecent = {}; s.log.forEach(function (r) { if (r[2] && daysAgo(r[0]) <= 14) okRecent[r[1]] = 1; });
    var c = ITEMS.filter(function (x) { var a = daysAgo(x.d); return x.q && a >= 5 && a <= 35 && !okRecent[x.id]; });
    if (!c.length) return null;
    c.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var n = Math.floor(Date.parse(today()) / 86400000);
    return c[Math.min(c.length - 1, n % Math.min(3, c.length))];
  }
  function tane() {
    var out = [];
    ITEMS.slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; }).forEach(function (x) { var t = (x.tane || [])[0]; if (t && out.length < 3 && daysAgo(x.d) <= 21) out.push({ t: t, from: x }); });
    return out;
  }

  var BTN = "border:none;border-radius:14px;font-family:'Zen Maru Gothic',sans-serif;font-weight:900;cursor:pointer;";
  function close() { var m = document.getElementById("ashiato-modal"); if (m) m.remove(); }
  window.closeAshiato = close;
  function shell(inner) {
    close();
    var w = document.createElement("div"); w.id = "ashiato-modal";
    w.setAttribute("role", "dialog"); w.setAttribute("aria-label", "まなびの あしあと");
    w.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(74,59,82,.45);display:flex;align-items:center;justify-content:center;padding:12px;";
    w.onclick = function (e) { if (e.target === w) close(); };
    w.innerHTML = '<div style="background:#fff;border-radius:22px;padding:14px 12px;max-width:460px;width:100%;max-height:90vh;overflow-y:auto;font-family:\'Zen Maru Gothic\',sans-serif;color:#4a3b52;box-shadow:0 10px 0 rgba(13,148,136,.22);">' + inner + '</div>';
    document.body.appendChild(w);
  }

  var cur = null; // いまの 思い出し { item, a:[…] }
  function recallHtml() {
    var s = st(), done = s && s.d === today();
    if (cur && cur.res) {
      var it = cur.item;
      return '<div style="background:' + (cur.res === 1 ? "#ecfdf5" : "#fff7ed") + ';border-radius:14px;padding:10px 12px;margin-top:8px">' +
        '<div style="font-weight:900;color:' + (cur.res === 1 ? "#047857" : "#b45309") + '">' + (cur.res === 1 ? "⭕ おぼえてたね！" : "答えは「" + esc(cur.q.a[0]) + "」") + '</div>' +
        (cur.w ? '<div style="font-size:13px;margin-top:4px">🎩 ' + esc(it.wana.s) + '</div>' : '<div style="font-size:13px;margin-top:4px">💡 ' + esc(it.tip) + '</div>') +
        '<div style="font-size:11px;color:#7a6985;margin-top:4px">' + esc(it.d.slice(5).replace("-", "/")) + ' ' + (it.no ? "📓 No." + it.no + " " : "📝 ") + esc(it.t) + '</div></div>';
    }
    if (done) return '<div style="font-size:12px;color:#7a6985;margin-top:6px">🧠 きょうの 思い出しは おわり。また あした！</div>';
    if (!cur) { var it2 = pickRecall(); if (!it2) return "";
      // ★2026-12-22 🎩 ワナの 種明かし（保護者「両方採用」）：wana.q が ある テストは 1日おきに「ワナの ことば」の 問題に する
      var useW = !!(it2.wana && it2.wana.q) && Math.floor(Date.parse(today()) / 86400000) % 2 === 1;
      var qq = useW ? it2.wana.q : it2.q; cur = { item: it2, q: qq, w: useW, a: shuffle(qq.a) }; }
    return '<div style="background:#f0fdfa;border:2px solid #99f6e4;border-radius:14px;padding:10px 12px;margin-top:8px">' +
      '<div style="font-size:12px;font-weight:900;color:#0f766e">' + (cur.w ? "🎩 出題者の ワナ、見ぬける？（1問だけ）" : "🧠 きょうの 思い出し（1問だけ）") + '</div>' +
      '<div style="font-size:14px;font-weight:900;margin:4px 0 6px;line-height:1.5">' + esc(cur.q.q) + '</div>' +
      cur.a.map(function (x, i) { return '<button style="' + BTN + 'display:block;width:100%;text-align:left;margin-top:6px;padding:9px 11px;background:#fff;border:2px solid #ccfbf1;color:#134e4a;font-size:13px" onclick="window.ashiatoAnswer(' + i + ')">' + esc(x) + '</button>'; }).join("") + '</div>';
  }
  window.ashiatoAnswer = function (i) {
    if (!cur || cur.res) return;
    var ok = cur.a[i] === cur.q.a[0]; cur.res = ok ? 1 : 2;
    var s = st(); if (s) { s.d = today(); s.log.push([today(), cur.item.id, ok ? 1 : 0]); while (s.log.length > 60) s.log.shift(); }
    log((cur.w ? "ワナ " : "思い出し ") + (ok ? "⭕" : "✕") + " " + cur.item.id + "（" + cur.item.t + "）");
    try { if (window.saveGame) window.saveGame(); } catch (e) {}
    window.openAshiato();
  };

  function listHtml() {
    var by = {}, keys = [];
    ITEMS.slice().sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : (a.k === "n" ? -1 : 1); }).forEach(function (x) {
      var m = x.d.slice(0, 7); if (!by[m]) { by[m] = []; keys.push(m); } by[m].push(x);
    });
    return keys.map(function (m, gi) {
      var rows = by[m].map(function (x) {
        return '<div style="border-top:1px dashed #e9d5ff;padding:7px 2px">' +
          '<div style="font-size:12px;color:#7a6985">' + esc(x.d.slice(5).replace("-", "/")) + '　' + (x.k === "n" ? "📓 自学 No." + x.no : "📝 テスト") + '</div>' +
          '<div style="font-size:14px;font-weight:900;line-height:1.45">' + esc(x.t) + '</div>' +
          '<div style="font-size:12.5px;line-height:1.5">✨ ' + esc(x.ok) + '</div>' +
          '<div style="font-size:12.5px;line-height:1.5;color:#0f766e">💡 ' + esc(x.tip) + '</div>' +
          (x.wana ? '<div style="font-size:12.5px;line-height:1.5;color:#7c3aed">🎩 ワナ：' + esc(x.wana.w) + '</div>' : '') + '</div>';
      }).join("");
      var label = Number(m.slice(5)) + "月（" + by[m].length + "こ）";
      return gi === 0 ? '<div style="margin-top:10px"><div style="font-weight:900;color:#6b21a8">🗓 ' + label + '</div>' + rows + '</div>'
        : '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:900;color:#6b21a8">🗓 ' + label + '</summary>' + rows + '</details>';
    }).join("");
  }
  function taneHtml(big) {
    var ts = tane(); if (!ts.length) return "";
    return '<div style="background:#fdf4ff;border:2px solid #f5d0fe;border-radius:14px;padding:10px 12px;margin-top:8px">' +
      '<div style="font-size:12px;font-weight:900;color:#a21caf">🌱 つぎの 自学の たね（前の つづき）' + (big ? "" : "") + '</div>' +
      ts.map(function (x) { return '<div style="font-size:13.5px;font-weight:900;margin-top:6px;line-height:1.45">・' + esc(x.t) + '<div style="font-size:11px;font-weight:700;color:#7a6985">← ' + (x.from.no ? "No." + x.from.no + " " : "") + esc(x.from.t) + '</div></div>'; }).join("") +
      '<div style="font-size:11px;color:#7a6985;margin-top:6px">1つ えらんで、おうちの 人と ページの 形を きめよう。</div></div>';
  }

  window.openAshiato = function (sec) {
    var notes = ITEMS.filter(function (x) { return x.k === "n"; }).length, tests = ITEMS.length - notes;
    shell('<div style="font-size:18px;font-weight:900;color:#0f766e;text-align:center">📚 まなびの あしあと</div>' +
      '<div style="font-size:12px;font-weight:700;color:#7a6985;text-align:center;margin:2px 0 4px">自学ノート ' + notes + 'こ・テスト ' + tests + 'こ。前の 自分が できた ことと コツ。</div>' +
      (sec === "tane" ? taneHtml(true) + recallHtml() : recallHtml() + taneHtml()) +
      listHtml() +
      '<button style="' + BTN + 'width:100%;margin-top:12px;padding:10px;font-size:13px;color:#0f766e;background:#ccfbf1" onclick="window.closeAshiato()">とじる</button>');
    if (!window._ashiatoOpenLogged) { window._ashiatoOpenLogged = 1; log("ひらいた" + (sec ? "（" + sec + "）" : "")); }
  };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
