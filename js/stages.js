/* =====================================================================
   js/stages.js  ---  content.js分割：ステージ一覧（定義・メタデータのみ）
   ---------------------------------------------------------------------
   読み込み順番： index.html で js/quizzes.js ・ js/patch.js より先に読み込むこと。
   ロジック（自動パッチ等）は js/patch.js にあります。
   ===================================================================== */
(function () {

  const STAGES = [
    {
      subject: "算数",                      // ★あなたのスプレッドシートと同じ日本語にすると同じタブに合流します
      category: "わり算（4年）",             // 算数タブの中の見出し（グループ）
      grade: "4年生",                       // ★学年タブ切り替え用
      id: "算数/わり算/hissan_amari01",       // ステージID（あなたの命名ルールに合わせた形）
      name: "わり算の筆算（あまり）",
      reward: 10,
      showCount: 8,                        // 1回に出す問題数（全10問中10問。5にすれば毎回ちがう5問）
      video_url: "",
      lab_url: "",
      created: "2026-07-17"                 // ★いつ追加したか（"🆕NEW"バッジの判定に使う）
    },
    {
      subject: "算数",
      category: "わり算（4年）",
      grade: "4年生",
      id: "算数/わり算/hissan_amari02",
      name: "わり算の筆算（2けたで わる）",
      reward: 10,
      showCount: 8,
      video_url: "",
      lab_url: "",
      created: "2026-07-19"
    },
    {
      // ★2026-10-03追加（ポータルの「足りないもの」：算数「式と計算の順じょ」9/24〜10/16 に アプリの 単元が なかった）
      // （ ）・×÷ が 先・1つの 式に 表す・計算の きまり（分配・結合）・くふうして 計算。図（steps／distrib）と ラボつき
      subject: "算数",
      category: "式と計算（4年）",
      grade: "4年生",
      id: "算数/式と計算/keisan_junjo01",
      name: "式と 計算の 順じょ（（ ）・×÷が 先・計算の きまり）",
      reward: 10, showCount: 8, video_url: "",
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_keisan_junjo.html",
      created: "2026-10-03"
    },
    {
      // ★2026-10-25追加（宿題 10/24：「1本60円の えん筆を 5本」を 一度 500−60÷5 と した）：場面を 読んで かけ算か わり算かを えらぶ。
      // 「1つ分 × いくつ分 ＝ 全部」と 2種類の わり算（同じ数ずつ 分ける／いくつ分）、おつりの 1つの 式、答えの「ありえる？」チェック。数は オリジナル
      subject: "算数",
      category: "式と計算（4年）",
      grade: "4年生",
      id: "算数/式と計算/kakewari_erabu01",
      name: "かけ算？ わり算？ どっち（文から 式を えらぶ）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-25"
    },
    {
      // ★2026-10-28追加（保護者：①やり方を 見せる ②解き方を ならべる・穴うめ ③ふつうに 解く の ②）：答えまでの 手順を ア〜エで ならべる、
      // ぬけた 手順を うめる、「なぜ その じゅん？」を えらぶ、まちがえた 手順を 見つける。文しょう問題の 共通の 手順（聞かれて いる こと→数→式→ありえる？）
      subject: "算数",
      category: "式と計算（4年）",
      grade: "4年生",
      id: "算数/式と計算/tokikata_narabe01",
      name: "解き方ならべ（手順を 組み立てる）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-28"
    },
    {
      // ★2026-12-21追加（保護者：算数も 答えから 文章題を 作る・筆算も 答えから 作る やり方を 学べる ステージ）。自学 No.61・62 の「答えから 作る」を アプリで。
      // 答え → 式 → 場面 → 問題文 → たしかめ算。□ を ぎゃく算で 出す（たしかめ算と 同じ 形）、ありえる？チェック。13問・数は オリジナル
      subject: "算数",
      category: "式と計算（4年）",
      grade: "4年生",
      id: "算数/式と計算/kotae_kara01",
      name: "答えから 問題を つくる（文章題・筆算）",
      reward: 10, showCount: 8, video_url: "", lab_url: "lab/算数/lab_bunshoudai.html",
      created: "2026-12-21"
    },
    {
      subject: "算数",
      category: "角度（4年）",
      grade: "4年生",
      id: "算数/角度/kakudo01",
      name: "角の大きさ（角度のきほん）",
      reward: 10,
      showCount: 8,
      video_url: "",
      // ★AR角度レーダー（別タブで全画面・カメラ＆向きセンサー使用）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_ar_kakudo.html",
      created: "2026-07-18"
    },
    {
      // ★2026-10-02追加：既存の角度・三角形の単元が用語と数字の暗記中心だったため、図を読んで考える問題を集めた単元。
      // 分度器の2つの目もりの読み分け、一直線(180−x)、180度より大きい角(360−x)、三角じょうぎの組み合わせ、
      // 辺の長さにだまされない角の比べ方、二等辺三角形の角・辺。図はcanvas_codeで描画（高さ200pxに拡張）。
      subject: "算数",
      category: "角度（4年）",
      grade: "4年生",
      id: "算数/角度/kakudo_zu01",
      name: "図を見て角度を考えよう（分度器・三角じょうぎ）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-02"
    },
    {
      // ★2026-10-02追加：「自分の言葉で説明する」練習。答え＋なぜなら＋理由の型、理由に決まり（定義）や
      // 数字・たしかめ方を使う、ニコの説明に足りないものを見つける。まず口で言ってから選ぶ流れにしている。
      subject: "算数",
      category: "角度（4年）",
      grade: "4年生",
      id: "算数/角度/setsumei01",
      name: "ことばで説明しよう（角度・三角形）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-02"
    },
    {
      subject: "国語",
      category: "読解（4年）",
      grade: "4年生",
      id: "国語/読解/kosoado01",
      name: "こそあど言葉（指示語）",
      reward: 10, showCount: 8, video_url: "",
      // ★3Dたんけんラボ（別タブ・ドラッグで見まわし／台座を選んでたからさがし）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/国語/lab_kosoado.html",
      created: "2026-07-18"
    },
    {
      // ★2026-09-30追加：学級通信の「作品読解6」（人物・事件・変化・カギ・価値・新たな問い）を
      // 定番の物語（桃太郎・おおきなかぶ・3びきのこぶた・うらしまたろう・ごんぎつね・少女ポリアンナ）で
      // 練習するステージ。変化＝ビフォーアフター(C対立)、価値＝抽象化(B)、新たな問い＝主体的探究(発見)に対応。
      subject: "国語",
      category: "読解（4年）",
      grade: "4年生",
      id: "国語/読解/dokkai6_01",
      name: "作品読解6（人物・事件・変化・カギ・価値・問い）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-09-30"
    },
    {
      subject: "理科",
      category: "電気のはたらき（4年）",
      grade: "4年生",
      id: "理科/電気/denki01",
      name: "電気のはたらき（かん電池と回路）",
      reward: 10, showCount: 8, video_url: "",
      // ★電気回路 じっけんラボ（回路切替、明るさ、電流方向、モーター逆回転）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_denki_circuit.html",
      created: "2026-07-18"
    },
    {
      subject: "社会",
      category: "地図（4年）",
      grade: "4年生",
      id: "社会/地図/nairiku01",
      name: "海に面していない県（内陸県）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "大きな数（4年）",
      grade: "4年生",
      id: "算数/大きな数/ookazu01",
      name: "大きな数（万・億）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-18"
    },
    {
      subject: "国語",
      category: "漢字（4年）",
      grade: "4年生",
      id: "国語/漢字/kanji01",
      name: "漢字と部首",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-18"
    },
    {
      subject: "国語",
      category: "漢字（4年）",
      grade: "4年生",
      id: "国語/漢字/jukugo01",
      name: "漢字の組み立て（熟語）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-19"
    },
    {
      subject: "国語",
      category: "言葉の表現（4年）",
      grade: "4年生",
      id: "国語/慣用句/kanyoku01",
      name: "慣用句・ことわざ（言葉の味わい）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-25"
    },
    {
      subject: "国語",
      category: "文のしくみ（4年）",
      grade: "4年生",
      id: "国語/修飾語/shushoku01",
      name: "主語・述語・修飾語（文の組み立て）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-25"
    },
    {
      subject: "算数",
      category: "面積の変身ラボ（4年）",
      grade: "4年生",
      id: "算数/面積/menseki_1",
      name: "面積の変身 ① 初級",
      reward: 10, showCount: 8, video_url: "",
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_menseki.html?level=1",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "面積の変身ラボ（4年）",
      grade: "4年生",
      id: "算数/面積/menseki_2",
      name: "面積の変身 ② 中級",
      reward: 10, showCount: 8, video_url: "",
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_menseki.html?level=2",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "面積の変身ラボ（4年）",
      grade: "4年生",
      id: "算数/面積/menseki_3",
      name: "面積の変身 ③ 上級",
      reward: 10, showCount: 8, video_url: "",
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_menseki.html?level=3",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "面積の変身ラボ（4年）",
      grade: "4年生",
      id: "算数/面積/menseki_tani01",
      name: "面積の たんい（cm²・m²・a・ha・km²）と 半分の マス",
      reward: 10, showCount: 8, video_url: "",
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_menseki.html?level=3",
      // ★2026-11-27追加（算数 面積テスト 知識 70点：1m²＝10cm²・1km²＝100m²・a⇔ha・480a・半分の マス が ×）
      created: "2026-11-27"
    },
    {
      subject: "算数",
      category: "面積の変身ラボ（4年）",
      grade: "4年生",
      id: "算数/面積/menseki_lji01",
      name: "L字の 面積（分けて 足す・取りのぞく）と m²",
      reward: 10, showCount: 8, video_url: "",
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_menseki.html?level=3",
      // ★2026-11-25追加（学級通信 No.127「公式は 使いこなして こそ」：L字を 2つに 分ける／大きい 四角から 取りのぞく。式の わけ・たんいを そろえる も）
      created: "2026-11-25"
    },
    {
      subject: "算数",
      category: "図形（垂直・平行と四角形）4年",
      grade: "4年生",
      id: "算数/図形/suichoku_heikou01",
      name: "垂直と平行（すいちょくとへいこう）",
      reward: 10, showCount: 5, video_url: "",
      // ★すいちょく・へいこう はっけんラボ（線をかたむけて発見）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_shikakukei.html?level=1",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "図形（垂直・平行と四角形）4年",
      grade: "4年生",
      id: "算数/図形/shikakukei_bunrui01",
      name: "四角形の仲間分け（台形・平行四辺形・ひし形）",
      reward: 10, showCount: 5, video_url: "",
      // ★四角形へんしんラボ（頂点をうごかして仲間分けを発見）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_shikakukei.html?level=2",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "図形（垂直・平行と四角形）4年",
      grade: "4年生",
      id: "算数/図形/taikakusen01",
      name: "四角形の対角線（長さ・二等分・垂直）",
      reward: 10, showCount: 5, video_url: "",
      // ★対角線はっけんラボ（頂点をうごかして対角線の性質を発見）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_shikakukei.html?level=3",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "図形（三角形の仲間分け）4年",
      grade: "4年生",
      id: "算数/図形/sankaku_bunrui01",
      name: "三角形の仲間分け（正三角形・二等辺三角形・直角三角形）",
      reward: 10, showCount: 5, video_url: "",
      // ★三角形の仲間分けラボ（頂点をうごかして仲間分けを発見）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_sankaku.html?level=1",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "図形（三角形の仲間分け）4年",
      grade: "4年生",
      id: "算数/図形/naikaku_wa01",
      name: "三角形の内角の和",
      reward: 10, showCount: 5, video_url: "",
      // ★内角の和はっけんラボ（形をかえても180度のまま）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_maker_sankaku.html?level=2",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "図形（三角形の仲間分け）4年",
      grade: "4年生",
      id: "算数/図形/nakama_sagashi01",
      name: "三角形と四角形の仲間さがし（まとめ）",
      reward: 15, showCount: 4, video_url: "",
      // ★仲間さがしミニゲーム（ドラッグでグループ分け＋ニコと会話）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_nakama_sagashi.html",
      created: "2026-07-18"
    },
    {
      subject: "算数",
      category: "小数（4年）",
      grade: "4年生",
      id: "算数/小数/shosu01",
      name: "小数のしくみと計算",
      reward: 10, showCount: 5, video_url: "", lab_url: "",
      created: "2026-07-18"
    },
    {
      // ★2026-10-02追加：小数のたし算・ひき算のつまずき別練習。くり上がりの足し忘れ（実行ミス）、
      // 0をまたぐくり下がりで「かした位を1へらし忘れる」、5を5.00と見る、長さ（m・cm）への置きかえ、
      // 整数（500−481）での切り分けを扱う。誤答は典型的なミスの答えから作成。
      subject: "算数",
      category: "小数（4年）",
      grade: "4年生",
      id: "算数/小数/shosu_keisan01",
      name: "小数のたし算・ひき算（くり上がり・くり下がり）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-02"
    },
    {
      subject: "算数",
      category: "小数のかけ算・わり算（4年）",
      grade: "4年生",
      id: "算数/小数/shosu_kakewari01",
      name: "小数のかけ算・わり算の入口（0.1が いくつ分）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      // ★2026-11-02追加（ポータルの 週の 報告：11/2〜 の 単元の 準備）
      created: "2026-11-02"
    },
    {
      subject: "算数",
      category: "小数のかけ算・わり算（4年）",
      grade: "4年生",
      id: "算数/小数/shosu_shikumi01",
      name: "小数の しくみ（0.1の いくつ分・10倍で 小数点が 動く）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_shosu_ten.html",
      // ★2026-11-08追加（AI調査：小数のかけ算・わり算 11/16〜 の 入口。図・小数点ラボ つき）
      created: "2026-11-08"
    },
    {
      subject: "算数",
      category: "小数のかけ算・わり算（4年）",
      grade: "4年生",
      id: "算数/小数/shosu_hissan01",
      name: "小数 × 整数・小数 ÷ 整数の 筆算（小数点の うち方・あまり・見積もり）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_shosu_ten.html",
      // ★2026-11-27追加（保護者「フルコース」：u011 に 筆算の ステージが なかった。学校の「たてる・かける・ひく・おろす」）
      created: "2026-11-27"
    },
    {
      subject: "算数",
      category: "倍の見方（割合）（4年）",
      grade: "4年生",
      id: "算数/割合/bai_zu01",
      name: "倍の 図（もと → □倍 → いま）と とき方の じゅん",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_bun_zu_shiki.html",
      // ★2026-11-11追加（学級通信 No.125：先生の「文 → 絵 → 図 → 式 → 答え」と 割合の 図。いらない 数字を 見ぬく 問題も）
      created: "2026-11-11"
    },
    {
      subject: "理科",
      category: "星と月（4年）",
      grade: "4年生",
      id: "理科/星/hoshi01",
      name: "夏の星空と月の動き",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_hoshi_ugoki.html",
      created: "2026-07-18"
    },
    {
      // ★2026-10-02追加：実際の星・月の観察とレポート宿題、プラネタリウム見学に合わせた「観察のしかた・記録のしかた」。
      // こぶし1つ分＝約10度、方位磁針、目印と時刻、月の形と見える時刻・方位、星の色、星座早見、伝わるレポートと新たな問い。
      subject: "理科",
      category: "星と月（4年）",
      grade: "4年生",
      id: "理科/星/kansatsu01",
      name: "月と星の観察名人（記録とレポート）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_hoshi_ugoki.html",
      created: "2026-10-02"
    },
    {
      subject: "理科",
      category: "季節と生き物（4年）",
      grade: "4年生",
      id: "理科/季節と生き物/kisetsu01",
      name: "季節と生き物のようす",
      reward: 10, showCount: 11, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_kisetsu.html",
      created: "2026-07-20"
    },
    {
      subject: "理科",
      category: "空気と水の性質（4年）",
      grade: "4年生",
      id: "理科/空気と水/kuki_mizu01",
      name: "空気と水の力（とじこめた空気と水）",
      reward: 10, showCount: 8, video_url: "",
      // ★空気でっぽう じっけんラボ（注射器のピストンをおして空気/水のちがいを発見）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_kuki_teppou.html",
      created: "2026-07-25"
    },
    {
      subject: "理科",
      category: "ものの温度と体積（4年）",
      grade: "4年生",
      id: "理科/温度と体積/ondo_taiseki01",
      name: "ものの温度と体積（空気・水・金ぞく）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_ondo_taiseki.html",
      // ★2026-11-02追加（ポータルの 週の 報告：11/2〜 の 単元の 準備）
      created: "2026-11-02"
    },
    {
      subject: "理科",
      category: "ものの温度と体積（4年）",
      grade: "4年生",
      id: "理科/温度と体積/ondo_taiseki02",
      name: "図で 考える 温度と体積（くらしの 中で）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_ondo_taiseki.html",
      // ★2026-11-08追加（AI調査：図0・ラボ0。図と 温度と体積ラボ つき）
      created: "2026-11-08"
    },
    {
      subject: "理科",
      category: "もののあたたまり方（4年）",
      grade: "4年生",
      id: "理科/あたたまり方/atatamari01",
      name: "もののあたたまり方（金属・水・空気）",
      reward: 10, showCount: 8, video_url: "",
      // ★もののあたたまり方 じっけんラボ（熱伝導・対流サーモグラフィー）
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_atatamari.html",
      created: "2026-07-25"
    },
    {
      subject: "社会",
      category: "ごみとくらし（4年）",
      grade: "4年生",
      id: "社会/ごみ/gomi01",
      name: "ごみのゆくえ（分別とリサイクル）",
      reward: 10, showCount: 5, video_url: "", lab_url: "",
      created: "2026-07-18"
    },
    {
      subject: "社会",
      category: "都道府県（4年）",
      grade: "4年生",
      id: "社会/都道府県/todofuken01",
      name: "都道府県と地方区分",
      reward: 10, showCount: 11, video_url: "", lab_url: "",
      created: "2026-07-20"
    },
    {
      subject: "社会",
      category: "都道府県（4年）",
      grade: "4年生",
      id: "社会/都道府県/todofuken02",
      name: "都道府県の位置・地形・産業の特色",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-25"
    },
    {
      // ★漢字検定10級 対策（8/20の試験にむけて）。80字を8回に分けて出題。読み・書取・画数の3本立て。
      // ★2026-08-08：ユーザー要望で「漢検」タブから「国語」単元へ移動（category名も「書く」練習と
      //   わかるように変更。既存の国語/漢字/*は音訓・熟語構造の「概念理解」系で、こちらは実際に
      //   読み・書きを産出する練習という住み分け）。
      subject: "国語",
      category: "漢字を書く（1年・10級だい1回）",
      grade: "1年生",
      id: "漢検/10級/dai1kai",
      name: "10級 だい1回：一・右・雨・円・王・音・下・火・花・貝",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-19"
    },
    {
      // ★漢字検定10級 対策 だい2回。書き順の「てん・線はさいごに書く」系のひっかけを重点的に扱う
      // （九＝1画目と2画目の順、玉・犬＝てんは最後、金＝たて線の位置。いずれも複数サイトで確認ずみ）。
      subject: "国語",
      category: "漢字を書く（1年・10級だい2回）",
      grade: "1年生",
      id: "漢検/10級/dai2kai",
      name: "10級 だい2回：学・気・九・休・玉・金・空・月・犬・見",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-24"
    },
    {
      // ★分岐図解トレーニング（考えを図にする汎用ツール）。もし〜なら図（if_then）とマインドマップの2テンプレート。
      subject: "探究",
      category: "図解トレーニング",
      grade: "4年生",
      id: "探究/分岐図解/bunki01",
      name: "分岐図解トレーニング①（もしなら図・マインドマップ）",
      reward: 10, showCount: 6, video_url: "", lab_url: "",  // ★2026-10-18 4→6（保護者：図解の 問題が 少ない）
      created: "2026-07-19"
    },
    {
      // ★2026-10-18追加：学校の 単元を 図に する（面積・がい数・4けた÷2けた・防災・ごみ・ネット・天気・季節・物語）
      subject: "探究",
      category: "図解トレーニング",
      grade: "4年生",
      id: "探究/分岐図解/bunki02",
      name: "分岐図解トレーニング②（学校の 単元を 図に しよう）",
      reward: 10, showCount: 6, video_url: "", lab_url: "",
      created: "2026-10-18"
    },
    {
      subject: "算数",
      category: "折れ線グラフ（4年）",
      grade: "4年生",
      id: "算数/グラフ/oresen01",
      name: "折れ線グラフと変化（変わり方）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "国語",
      category: "漢字の特長（4年）",
      grade: "4年生",
      id: "国語/漢字/onyomi_kunyomi01",
      name: "漢字の音と訓（音読み・訓読み）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "理科",
      category: "水のゆくえ（4年）",
      grade: "4年生",
      id: "理科/雨水/amamizu01",
      name: "雨水のゆくえと地面（水たまりと土の粒）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "社会",
      category: "くらしと水（4年）",
      grade: "4年生",
      id: "社会/水道/josuijo01",
      name: "水はどこから（浄水場と安全な水）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "算数",
      category: "わり算のきほん（3年）",
      grade: "3年生",
      id: "算数/わり算/warizan301",
      name: "あまりのあるわり算（3年のきほん）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "国語",
      category: "言葉のきまり（3年）",
      grade: "3年生",
      id: "国語/ローマ字/romaji301",
      name: "ローマ字とキーボード（3年の言葉）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "理科",
      category: "磁石の性質（3年）",
      grade: "3年生",
      id: "理科/磁石/jishaku301",
      name: "じしゃくのふしぎ（N極・S極とひきつけるもの）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "社会",
      category: "地域のようす（3年）",
      grade: "3年生",
      id: "社会/まち探検/machi301",
      name: "わたしたちのまちと記号（地図記号と方角）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "国語",
      category: "文のしくみ（4年）",
      grade: "4年生",
      id: "国語/言葉/setsuzoku01",
      name: "接続する言葉（だから・しかし・なぜなら）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "英語",
      category: "日常会話（4年）",
      grade: "4年生",
      id: "英語/あいさつ/english401",
      name: "すきなものとあいさつ（How are you? / I like...）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "英語",
      category: "かずとアルファベット（3年）",
      grade: "3年生",
      id: "英語/数字とアルファベット/english301",
      name: "かずとアルファベット（1〜10とABCD）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "英語",
      category: "メニューと注文（4年）",
      grade: "4年生",
      id: "英語/メニュー/english402",
      name: "レストランと注文の英語（hamburger, pizza, water, I'd like...）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-29"
    },
    {
      subject: "国語",
      category: "漢字を書く（1年・10級だい3回）",
      grade: "1年生",
      id: "漢検/10級/dai3kai",
      name: "10級 だい3回：口・校・左・三・山・子・四・糸・字・耳",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-07-28"
    },
    {
      subject: "国語",
      category: "漢字を書く（1年・10級だい4回）",
      grade: "1年生",
      id: "漢検/10級/dai4kai",
      name: "10級 だい4回：七・車・手・十・出・女・小・上・森・人",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      // ★2026-08-12追加：漢字検定10級 対策 だい5回〜8回（8/20の試験にむけて残り40字を追加、
      // これでdai1〜8であわせて80字＝10級の配当漢字を完全にカバー）。
      subject: "国語",
      category: "漢字を書く（1年・10級だい5回）",
      grade: "1年生",
      id: "漢検/10級/dai5kai",
      name: "10級 だい5回：五・水・正・生・青・夕・石・赤・先・千",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      subject: "国語",
      category: "漢字を書く（1年・10級だい6回）",
      grade: "1年生",
      id: "漢検/10級/dai6kai",
      name: "10級 だい6回：川・早・草・足・村・大・男・竹・中・虫",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      subject: "国語",
      category: "漢字を書く（1年・10級だい7回）",
      grade: "1年生",
      id: "漢検/10級/dai7kai",
      name: "10級 だい7回：町・天・田・土・二・日・入・年・白・八",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      subject: "国語",
      category: "漢字を書く（1年・10級だい8回）",
      grade: "1年生",
      id: "漢検/10級/dai8kai",
      name: "10級 だい8回：百・文・木・本・名・目・立・力・林・六",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      // ★2026-10-27追加（ロジックラボ 情報読解力：1回目の 正解が 62%→28% と 下がり、時間も 短い＝文を 読み切る 前に 答えて いる）。
      // 対応関係（表）・位置関係（図）・時間の 計算（2回 足す）・ルールに 従って じゅんに 処理・文字の 置きかえ・「ただし」で ルールが かわる 文。数や 名前は オリジナル
      subject: "国語",
      category: "情報読解（4年）",
      grade: "4年生",
      id: "国語/情報読解/joho_dokkai01",
      name: "じょうほう読み取り（表・図・時間・ルール・ただし）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-27"
    },
    {
      // ★2026-08-12追加：三つの論理フレームワーク（福嶋式「国語力」に基づく）。
      // A. 因果関係（なぜ？→だから）を集中トレーニング。論理の破たん検出問題も含む。
      subject: "国語",
      category: "三つの論理（4年）",
      grade: "4年生",
      id: "国語/論理/inga01",
      name: "因果関係トレーニング（なぜ？→だから）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      subject: "国語",
      category: "説明文の要約（4年）",
      grade: "4年生",
      id: "国語/説明文/yoyaku01",
      name: "説明文の 要約（まとめの 文・キーワード・例は けずる）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      // ★2026-11-27追加（u044 説明文の要約 12/1〜 に 専用の ステージが なかった。文章は オリジナル）
      created: "2026-11-27"
    },
    {
      // ★2026-08-12追加：三つの論理 B. イコールの関係（つまり・たとえば・比喩）。
      // 抽象⇔具体の行き来、慣用表現の理解を鍛える。
      subject: "国語",
      category: "三つの論理（4年）",
      grade: "4年生",
      id: "国語/論理/equal01",
      name: "イコールの関係トレーニング（つまり・たとえば）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      // ★2026-08-12追加：三つの論理 C. 対立関係（しかし・一方で・反対意見）。
      // 対比的な視点を持つ力、反論想定力を鍛える。
      subject: "国語",
      category: "三つの論理（4年）",
      grade: "4年生",
      id: "国語/論理/tairitsu01",
      name: "対立関係トレーニング（しかし・一方で）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-12"
    },
    {
      // ★2026-08-08追加：小学3年生配当漢字（漢検8級相当）。訓読み書き（type:text_input）と
      // 熟語書き（type:kanji_build を2文字の熟語組み立てに流用）を中心に構成。
      // 訓読み・熟語ともに複数辞書で確認ずみ（AGENTS.md 3.5適用）。
      subject: "国語",
      category: "漢字を書く（3年）",
      grade: "3年生",
      id: "漢検/8級/dai1kai",
      name: "8級 だい1回：動・進・集・岸・波",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-08"
    },
    {
      // ★2026-08-08追加：小学4年生配当漢字（漢検7級相当）。3年生ぶんと同じく訓読み書き＋熟語書き構成。
      // 訓読み・熟語ともに複数辞書で確認ずみ（AGENTS.md 3.5適用）。
      subject: "国語",
      category: "漢字を書く（4年）",
      grade: "4年生",
      id: "漢検/7級/dai1kai",
      name: "7級 だい1回：争・覚・続・果・飛",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-08"
    },
    {
      subject: "理科",
      category: "体のつくり（4年）",
      grade: "4年生",
      id: "理科/体/karada01",
      name: "人の体のつくりと運動（骨と筋肉）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_karada_ude.html",
      created: "2026-07-28"
    },
    // ★STEAM補強：T (Technology) 領域
    {
      subject: "探究",
      category: "プログラミング（4年）",
      grade: "4年生",
      id: "探究/プログラミング/prog01",
      name: "プログラミングの思考（順次・条件・繰り返し）",
      reward: 10, showCount: 8, video_url: "",
      // ★ビジュアルプログラミングブロック じっけんラボ
      lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/探究/lab_programming_block.html",
      created: "2026-08-11"
    },
    {
      subject: "探究",
      category: "情報モラル（4年）",
      grade: "4年生",
      id: "探究/情報/net_ethics01",
      name: "ネットと情報モラル（パスワードとマナー）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-11"
    },
    // ★STEAM補強：E (Engineering) 領域
    {
      subject: "探究",
      category: "ものづくり設計（4年）",
      grade: "4年生",
      id: "探究/設計/engineering01",
      name: "ものづくりと設計思考（かんがえて作ろう）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-11"
    },
    {
      subject: "理科",
      category: "実験の設計（4年）",
      grade: "4年生",
      id: "理科/実験計画/exp_design01",
      name: "実験の計画と条件そろえ（理科の探究）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/理科/lab_jouken_soroe.html",
      created: "2026-08-11"
    },
    // ★算数発展：今後拡大する主要3単元（2桁わり算筆算・がい数・分数）
    {
      subject: "算数",
      category: "わり算の発展（4年）",
      grade: "4年生",
      id: "算数/わり算/hissan_2digit01",
      name: "２けたでわるわり算の筆算（見当の商と修正）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_hissan2.html",
      created: "2026-08-11"
    },
    {
      // ★2026-10-02追加：3けた÷2けた（あまりあり）を「簡単」と感じている子向けの発展。見当の商を2回直す、
      // 虫食い算、あまりが最大になる数、商が2けたになる条件、切り上げ/切り捨ての文章題、商の0忘れ、逆算、見積もり。
      subject: "算数",
      category: "わり算の発展（4年）",
      grade: "4年生",
      id: "算数/わり算/warizan_challenge01",
      name: "考えるわり算チャレンジ（3けた÷2けた）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-02"
    },
    {
      // ★2026-10-18追加（作戦会議 10/18 採用①）：宿題の「わり算の せいしつ」から。3つの 仲間と 仲間はずれを 見分け、
      // 共通点（しくみ）を 1行で まとめる。数は オリジナル。
      subject: "算数",
      category: "わり算の発展（4年）",
      grade: "4年生",
      id: "算数/わり算/nakama_wake01",
      name: "わり算の せいしつ なかま分け（共通点さがし）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-18"
    },
    {
      subject: "算数",
      category: "がい数（4年）",
      grade: "4年生",
      id: "算数/がい数/gaisu01",
      name: "がい数と四捨五入（およそ数と概算）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/算数/lab_gaisu.html",
      created: "2026-08-11"
    },
    {
      subject: "算数",
      category: "がい数（4年）",
      grade: "4年生",
      id: "算数/がい数/gaisu_mitsumori01",
      name: "がい数で 見積もろう（買い物・人数・はんい）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      // ★2026-11-02追加（ポータルの 週の 報告：11/2〜 の 単元の 準備）
      created: "2026-11-02"
    },
    {
      subject: "算数",
      category: "分数（4年）",
      grade: "4年生",
      id: "算数/分数/bunsu01",
      name: "分数のしくみと計算（真・仮・帯分数と同分母の計算）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-08-11"
    },
    // ★2026-09-12追加：4年生2学期ぶんの新規単元4件（英語・社会・理科・漢字）。
    //   内容はAGENTS.md 3.5チェックリスト（正確性・学習指導要領対応・表現）を適用ずみ。
    {
      subject: "理科",
      category: "水のすがた（4年）",
      grade: "4年生",
      id: "理科/水のすがた/sugata01",
      name: "水のすがたと温度（じょうたいへんか）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-09-12"
    },
    {
      // ★2026-09-30追加：単元テスト（自然のなかの水のすがた）で出やすい誤解を選択肢にした復習ステージ。
      // 水じょう気≠空気の区別／じょう発と水てきの向き／水てきのもと／3語（空気中・水じょう気・水）での説明／条件そろえ。
      // 誤答は「ありがちな誤解のパターン」のみ（個人の答案・点数・名前はデータに含めない）。
      subject: "理科",
      category: "水のすがた（4年）",
      grade: "4年生",
      id: "理科/水のすがた/sugata02",
      name: "水のたび（水じょう気を見つけよう）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-09-30"
    },
    {
      subject: "社会",
      category: "自然災害からくらしを守る（4年）",
      grade: "4年生",
      id: "社会/防災/bousai01",
      name: "地震・台風にそなえる（ハザードマップと避難）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-09-12"
    },
    {
      subject: "英語",
      category: "曜日・天気・すきな教科（4年）",
      grade: "4年生",
      id: "英語/曜日と天気/english403",
      name: "曜日と天気、すきな教科の英語",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-09-12"
    },
    {
      // 漢検7級（4年生配当）だい2回。だい1回（争・覚・続・果・飛）に続く5字。
      // 訓読み・熟語ともに複数辞書で確認ずみ（AGENTS.md 3.5適用）。
      subject: "国語",
      category: "漢字を書く（4年）",
      grade: "4年生",
      id: "漢検/7級/dai2kai",
      name: "7級 だい2回：加・積・建・共・節",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-09-12"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "社会",
      category: "きょう土の伝統と先人（4年）",
      grade: "4年生",
      id: "社会/先人/senjin01",
      name: "きょう土の 伝統・文化と 先人たち",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/社会/lab_narabe.html",
      created: "2026-10-03"
    },
    {
      subject: "社会",
      category: "きょう土の伝統・文化と先人たち（4年）",
      grade: "4年生",
      id: "社会/伝統/tokoname01",
      name: "常滑焼と 愛知の 先人（社会見学の 予習）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/社会/lab_narabe.html",
      // ★2026-11-08追加（AI調査：先人 ラボ0。11/16 社会見学（常滑）の 予習。数字や「日本一」は 愛知県の 観光サイト Aichi Now で 確かめた）
      created: "2026-11-08"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "社会",
      category: "地震・台風にそなえる（4年）",
      grade: "4年生",
      id: "社会/防災/saigai02",
      name: "風水害から 身を 守る（どう 行動する？）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "社会",
      category: "都道府県（4年）",
      grade: "4年生",
      id: "社会/都道府県/kenchou01",
      name: "県名と 県庁所在地（名前が ちがう 県）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：愛知県 小牧市 在住。4年社会「県の ようす」を 自分の 県で。自学ノートにも 使う）
      // 事実は 愛知県・農林水産省などの 資料で 確認（製造品出荷額 46年連続1位、花き産出額1位、明治用水1880年、愛知用水1961年 通水）
      subject: "社会",
      category: "わたしたちの 愛知県（4年）",
      grade: "4年生",
      id: "社会/愛知/aichi01",
      name: "愛知県の ようす（地形・都市・交通・小牧市）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      subject: "社会",
      category: "わたしたちの 愛知県（4年）",
      grade: "4年生",
      id: "社会/愛知/aichi02",
      name: "愛知県の 産業と 先人（ものづくり・花・伝統・用水）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "社会",
      category: "地図・内陸県（4年）",
      grade: "4年生",
      id: "社会/地図/chizuyomi01",
      name: "地図の 読み方（土地の 高さ・方位・きょり）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "英語",
      category: "時刻・持ち物・場所・一日（4年）",
      grade: "4年生",
      id: "英語/時刻/english404",
      name: "What time is it?（時刻の 英語）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "英語",
      category: "時刻・持ち物・場所・一日（4年）",
      grade: "4年生",
      id: "英語/文房具/english405",
      name: "Do you have a pen?（文ぼう具の 英語）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "英語",
      category: "時刻・持ち物・場所・一日（4年）",
      grade: "4年生",
      id: "英語/学校の場所/english406",
      name: "学校の 場所と 道案内の 英語",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "英語",
      category: "時刻・持ち物・場所・一日（4年）",
      grade: "4年生",
      id: "英語/一日の生活/english407",
      name: "This is my day.（一日の 生活の 英語）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "探究",
      category: "情報モラル（4年）",
      grade: "4年生",
      id: "探究/情報/net_ethics02",
      name: "ネットの ルール2（個人情報・写真・ことば）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "探究",
      category: "プログラミング（4年）",
      grade: "4年生",
      id: "探究/プログラミング/prog02",
      name: "プログラミング2（順番・くりかえし・条件分岐）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "探究",
      category: "調べ方・まとめ方（4年）",
      grade: "4年生",
      id: "探究/調べ方/shirabe01",
      name: "調べ学習の しかた（問い → 調べる → まとめる）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "探究",
      category: "データの活用（4年）",
      grade: "4年生",
      id: "探究/データ/data01",
      name: "データを 読みとって 考えよう（表・グラフ・アンケート）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（ユーザー：探究・英語・社会・漢字の書きが少ない）。AGENTS.md 3.5 チェック済み
      subject: "国語",
      category: "漢字を書く（4年）",
      grade: "4年生",
      id: "国語/漢字/tsukaiwake01",
      name: "同じ 読み・にた 形の 漢字の 使い分け",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      subject: "国語",
      category: "漢字（4年）",
      grade: "4年生",
      id: "国語/漢字/yomikaki02",
      name: "4年の 漢字 読み書き②（読み・同じ 読みの 字・送りがな）",
      reward: 10, showCount: 10, video_url: "", lab_url: "",
      // ★2026-12-14追加（保護者：ドリル「漢字の 読み書き②」の 復習を アプリ内の 問題で。文は オリジナル）
      created: "2026-12-14"
    },
    {
      // ★2026-12-28追加（自学 No.69 の 四字じゅく語 5つから。保護者「はい」）。場面で えらぶ・漢字の 意味から 考える・正しい 使い方。12問
      subject: "国語",
      category: "言葉（4年）",
      grade: "4年生",
      id: "国語/言葉/yojijukugo01",
      name: "四字じゅく語（場面に 合う 言葉）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-12-28"
    },
    {
      subject: "国語",
      category: "漢字（4年）",
      grade: "4年生",
      id: "国語/漢字/imi01",
      name: "いろいろな 意味を 表す 漢字（生・明・手・長・重・上）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/国語/lab_kanji_imi.html",
      // ★2026-11-08追加（AI調査：いろいろな意味を表す漢字 11/9〜。意味わけラボ つき）
      created: "2026-11-08"
    },
    {
      // ★2026-10-03追加（塾の 診断テスト 小4算数から）：3けた÷1けたが 白紙だった。アプリは 2けた÷1けたしか なかった
      subject: "算数",
      category: "わり算（4年）",
      grade: "4年生",
      id: "算数/わり算/hissan_3keta01",
      name: "3けた ÷ 1けたの 筆算（商は どの位から？・商に 0・2だんかいの 文章題）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（塾の 診断テスト 小4算数から）：円と球の 大問が 0点。アプリに 単元が なかった。図（circles）つき
      subject: "算数",
      category: "円と球（3年の ふく習）",
      grade: "4年生",
      id: "算数/図形/en_kyu01",
      name: "円と 球（半径と 直径・ならべた 長さ・中心の 間）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（塾の 診断テスト 小4算数から）：目もりの 読みちがい（1目もり＝2）と「ふえ方が 最大」の 取りちがえ。グラフを 見て 答える
      subject: "算数",
      category: "折れ線グラフ（4年）",
      grade: "4年生",
      id: "算数/グラフ/oresen_yomi01",
      name: "折れ線グラフを 読みとる（1目もり・ふえ方・ちがい）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-03追加（塾の 診断テスト 小4国語で 2年の 漢字 細・谷・弟・船 が 書けなかった／漢検10級 合格 → 次は 9級）
      // アプリに 2年（9級）の 漢字が 1つも なかった。にた 形から 選ぶ・読み分け。図（kanjicard）つき。4年の タブに 出す
      subject: "国語",
      category: "漢字の ふく習（2年・9級）",
      grade: "4年生",
      id: "漢検/9級/dai1kai",
      name: "【確認テスト】2年の 漢字：細・谷・弟・船・晴・雲・兄・姉・妹・寺",
      noQ: true, // ★2026-10-04：下の 学年の ふく習は Q・pt を 出さない（保護者の 方針）。index.html の noQ を 参照
      reward: 0, showCount: 8, video_url: "", lab_url: "",
      created: "2026-10-03"
    },
    {
      // ★2026-10-04追加（塾の 診断テスト 小4国語：物語文が 10 / 50。慣用句の 意味・書きぬき・人物像で 落とした）
      // 短い お話（オリジナル 2本）を 読んで、行動や 表情から 気持ちを 読む・本文から 書きぬく・こんきょを さがす
      subject: "国語",
      category: "読解（4年）",
      grade: "4年生",
      id: "国語/読解/monogatari01",
      name: "物語文の 読みとり（気持ち・慣用句・書きぬき・人物像）",
      reward: 10, showCount: 7, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/国語/lab_gon_kimochi.html",
      created: "2026-10-04"
    },
    {
      subject: "国語",
      category: "読解（4年）",
      grade: "4年生",
      id: "国語/読解/ichibun01",
      name: "一文を えらぶ（文章から 答えの 文を 見つける）",
      reward: 10, showCount: 8, video_url: "", lab_url: "https://nekobb619-jpg.github.io/yumekawa/lab/国語/lab_gon_kimochi.html",
      // ★2026-11-08追加（ごんぎつねの テストで「一文を 書き出す」が できなかった → 選ぶ 練習。文章は オリジナル）
      created: "2026-11-08"
    },
    {
      subject: "国語",
      category: "話し合い（4年）",
      grade: "4年生",
      id: "国語/話し合い/hanashiai01",
      name: "話し合いの 役わり（司会・提案・賛成と反対・まとめ）",
      reward: 10, showCount: 8, video_url: "", lab_url: "",
      // ★2026-11-17追加（国語テスト「話す・聞く（話し合い）」最初70点。場面・文は オリジナル）
      created: "2026-11-17"
    },
  ];

  window.CONTENT_STAGES = STAGES;
})();
