//   ★問題の 方針（2026-12-26 保護者「社会に こだわらず 満遍なく。受験は しないけど、中学受験して 公立中学に 来た 子に 引けを 取らない ように」）：
//     到着の クイズ（q）と ワナ（w）は 算数・国語・理科・社会に ちらす（1県 3問・教科は 3つとも ちがう。算数は どの 県にも 1問。中部は 算数9・国語7・理科6・社会5）。受験で よく 出る「考え方」（単位を そろえる・条件を そろえる・きまり・つるかめ・つなぎ言葉）を、
//     4年までの 知識と オリジナルの 数で。解説には 答えより 考え方を 1つ 書く。「なぜ ここで 特産？」は 旅カードの「もっと 知りたい」（y）に。
// ★2026-12-26 🗾 日本一周ビンゴ（保護者：ミッション型ビンゴ → 毎週 新シール → 都道府県の 旅 → 特産物シールを 地図に →「予告編で 冬休みに 一度 お試し、その後 実用ルート」）
//   1まい＝1つの 地方（3×3、1マス＝1つの 県）。県を おす → 旅クイズ 3問 → 特産シール＋旅カード。
//   ・はじめの 県は 自分で えらぶ。つぎからは ひらいた 県の「となり」（NB）だけ。 1日 2県まで：1県目は いつでも、2県目は まなびプランが 終わったら（はじめの 2県は つづけて OK）。
//   ・ミッション（MIS・CTR）は ★2 の おかわり だけに 使う。ひらいた あとの 分を 数える（アプリが たしかめられる ものだけ。自己申告は なし）。
//   ・★1＝ひらいた／★2＝その 県の ミッション（シールが キラキラに。子どもには 前もって 書かない＝ないしょ）／★3＝🎩 ワナ問題（1日 1回）。
//   ・ごほうびは シールだけ：1列で ふくろ 1つ、目的地（ルーレット）に 着いたら ふくろ 1つ、9マスで 地図が 金の わく。Q・pt・お金は なし。
//   ・歴史は 読むだけ（クイズに しない）。まちがえても 先へ 進める。うまらなくても 何も 言わない。期間が すぎた カードも 地図から 見られる。
//   ・期間中は シール帳の「1日 1つの ミッション」と 入れかえ（js/sticker-book.js missionHtml／mEvent）。PLAN に つぎの 地方が なければ もとの ミッションに もどる。
//   ・地方を 足す とき：REG に 9マス（cells）と となり（NB）、sticker-book.js の ART／NAMES／LIMITED に tb_*、PLAN に 期間。内容は 県・市・国の 公式の ページで たしかめて から。
//   ✏️ 算数の 旅クイズ（z＝turu/oru/tani/ueki/tape/matome/kumi/ocha/kesu。算数 9問 ぜんぶ）：紙に 書く 合図 → えらぶ、🔎 図で 考える は 答えの 手前まで。使っても へらない。c.fz{県:[図を 見た,⭕]}、c.qz{県:[⭕1/❌0…]}。算数の マスを 足す ときは z と figHtml も。
//   saveData.tabi { c:{地方:{s:日, dest:県, o:{県:日}, st:{県:2|3}, tw:{県:日}, ln:[列], clr:日, p:{think,review,sub[],lab[],plan[]}, b:{redo,tashi}}}, d:{d,n} }（ext行）。LOG「🗾日本一周ビンゴ」。
//   対象外に できる：STUDY_RULE_OFF の tabiBingo（2026-12-27 から りさも 遊べる）。
(function () {
  "use strict";
  var DAY_MAX = 2, LAB_MS = 60000;
  var PLAN = [{ id: "chubu", from: "2026-12-26", to: "2027-01-10", trial: true }];
  // ミッション：k＝数える もの、g＝★2 に なる 数（ひらいた あとから 数える）
  var MIS = {
    think: { i: "🧠", t: "じっくり 考えて、1回目で 当てる 5問", g: 5, u: "問" },
    review: { i: "🔁", t: "ふくしゅうの ステージを 1つ さいごまで", g: 1, u: "つ" },
    redo: { i: "🙈", t: "まちがえた 問題を「かくして もう一度」", g: 1, u: "回" },
    subj: { i: "🎨", t: "ちがう 3教科の ステージを 1つずつ", g: 3, u: "教科" },
    read: { i: "🎭", t: "4コマ・おはなし・読む ステージを 1つ", g: 1, u: "作品" },
    lab: { i: "🧪", t: "ラボを 1つ、1分より 長く うごかす", g: 1, u: "日" },
    tashi: { i: "🧮", t: "算数の あとの「たしかめ算」を 1問 当てる", g: 1, u: "問" },
    plan: { i: "📅", t: "まなびプランを 3日 やりきる", g: 3, u: "日" }
  };
  // まん中：3つの うち できた 数（えらぶ 画面は なし。2026-12-26 保護者「ルーレット前の 3つの 選択肢は 必要？」）
  var CTR = { i: "⭐", t: "どれか 1つ：自学ノート 1題（写真で たしかめたら）・「かくして もう一度」3回・読む 作品 3つ", g: 1, u: "つ" };
  // q: [問題, 正解, まちがい, まちがい, わけ]／w: [文, 本当か(1/0), わけ]
  var REG = {
    chubu: { n: "中部", cells: [
      { p: "石川県", s: "tb_kinpaku", m: "tashi", n: "金ぱく", a: "金を とても うすく のばした 金ぱく。日本の 金ぱくの ほとんどが 金沢市（かなざわし）で 作られる。",
        l: "雪や 雨の 日が 多く、空気が しめって いる。", h: "加賀（かが）の 前田家（まえだけ）の 町として さかえた。兼六園（けんろくえん）は その 庭。",
        m2: "前田家は、戦いの 強さよりも、焼き物や そめ物などの 文化に 力を 入れたと 言われて いる。だから 石川県には 美しい 手作りの 品が 今も たくさん ある。",
        y: "金ぱく作りに、雨や 雪の 多い 石川県が 向いて いたのは なぜ → 空気が しめって いて、静電気が 起きにくい。金ぱくは とても うすいので、静電気が 起きると くっついて しまう。しめった 空気が 役に 立ったんだ。",
        qs: [{ s: "算数", z: "tani", q: ["金ぱくを 1000まい 重ねると、あつさは 0.1mm。1cmの あつさに するには、何まい 重ねれば よい？", "10万まい", "1万まい", "100万まい", "1cm＝10mm。0.1mmが 10こで 1mm、100こで 10mm。だから 1000まいの 100倍で 10万まい。単位を そろえてから、何倍かを 考えよう。"] },
          { s: "社会", q: ["金ぱく作りに、雨や 雪の 多い 石川県が 向いて いたのは なぜ？", "空気が しめって いて、静電気が 起きにくい", "空気が かわいて いて、金が 早く かわく", "気温が 高くて、金が 自然に とける", "金ぱくは とても うすいので、静電気が 起きると くっついて しまう。しめった 空気が 役に 立ったんだ。"] },
          { s: "国語", q: ["「大会で 勝って、はくが つく」。この「はくが つく」の 意味は？", "ねうちが 上がって、りっぱに 見える", "体が 重く なって、動きにくく なる", "お金を たくさん 使って しまう", "金ぱくを はると、物が りっぱに 見える。そこから、人の ねうちが 上がる ことにも 使う ように なった ことば。"] }],
        w: ["金ぱく 1まいの あつさは、コピー用紙 1まいと 同じ くらい。", 0, "金ぱくを 1000まい 重ねて、やっと コピー用紙 1まい くらい。「うすい」にも 大きな 差が あるね。"] },
      { p: "富山県", s: "tb_tulip", m: "lab", n: "チューリップ", a: "チューリップの 球根（きゅうこん）作りが さかん。砺波市（となみし）では、春に 大きな チューリップの 祭りが ある。",
        l: "冬は 雪が つもる。高い 立山（たてやま）から きれいな 水が 流れる。", h: "「富山の 薬売り」が 有名。江戸（えど）時代から 全国の 家を 回った。",
        m2: "薬売りは 先に 薬の 箱を 家に 置いて いき、次に 来た とき、使った 分だけ お金を もらった。「先に 使って もらう」商売の くふうだね。",
        y: "チューリップが 春に きれいに さく ために、冬の 富山県の どんな ところが 役に 立つ → しっかり 寒く なる ところ。チューリップの 球根は、冬の 寒さに あうと 目を さまして、春に 花を さかせる。",
        qs: [{ s: "理科", q: ["「寒さに あうと、チューリップは さきやすく なるのか」を 調べたい。同じ 大きさの 球根を 2つ 使う とき、どう くらべれば よい？", "寒さだけを かえて、水と 土は 同じに する", "寒さも 水も 土も、ぜんぶ ちがう ように する", "寒さは 同じに して、水の 量だけを かえる", "調べたい ことだけを かえて、ほかは 同じに する。2つ いっしょに かえると、どちらの おかげか わからなく なるよ。"] },
          { s: "算数", z: "ueki", q: ["24mの まっすぐな 道に、はしから はしまで、3mおきに 球根を 植える。球根は いくつ いる？", "9こ", "8こ", "7こ", "24÷3＝8は「間」の 数。はしから はしまで 植えると、球根は 間の 数より 1つ 多い。3mと 6mの 短い 道で、図を 書いて たしかめよう。"] },
          { s: "国語", q: ["「富山の 薬売りは、先に 薬の 箱を 家に 置いて いき、次に 来た とき、使った 分だけ お金を もらった。」買う 人に とって よい 点は？", "使ってから、使った 分だけ はらえる", "薬を ただで 何度でも もらえる", "薬売りの 家まで 買いに 行ける", "文の 中の「使った 分だけ」が 手がかり。自分の 考えだけで えらばず、書いて ある ことばを さがそう。"] }],
        w: ["よい 球根を 育てる 畑では、さいた 花を 早めに つみとる。", 1, "本当！ 花を つむと、えいようが 球根に たまって 大きく 育つ。花を 売るのか 球根を 売るのかで、育て方が かわるんだ。"] },
      { p: "新潟県", s: "tb_kome", m: "read", n: "お米", a: "日本を 代表する お米の 産地。広い 越後（えちご）平野に 田んぼが 続く。",
        l: "冬に つもった 雪が、春に とけて 田んぼの 水に なる。", h: "佐渡（さど）の 金山。江戸（えど）時代に たくさんの 金が とれた。",
        m2: "佐渡（さど）の 金山は、2024年に 世界遺産（せかいいさん）に なった。機械（きかい）では なく 人の 手で 金を 取り出して いた あとが、今も 残って いる。",
        y: "新潟県の 冬の 雪は、米作りに どう 役に 立つ → 春に とけて、田んぼに 使う 水に なる。雪は、山に ためて ある 水の ような もの。春に 少しずつ とけて 川に 流れる。",
        qs: [{ s: "国語", q: ["「実るほど 頭を たれる いねほかな」。この ことわざが つたえたいのは、どんな 人の こと？", "力が つくほど、いばらなく なる 人", "力が つくほど、下を 向いて なやむ 人", "力が つくと、すぐに 休んで しまう 人", "お米が たくさん 実ると、いねの ほは 重くて 下がる。その すがたを、えらく なっても ていねいな 人に たとえて いるんだ。"] },
          { s: "算数", z: "tape", q: ["2つの ふくろに、お米が 合わせて 30kg 入って いる。大きい ふくろは、小さい ふくろより 4kg 多い。小さい ふくろは 何kg？", "13kg", "15kg", "11kg", "多い 4kgを 先に とると 26kg。それを 同じ 2つに 分けて 13kg。線の 図を 2本 書くと わかりやすいよ。"] },
          { s: "理科", q: ["コップに 入れた 雪が、あたたかい 部屋で とけて いる。まだ 雪が 残って いる 間、よく まぜた 水の 温度は？", "ほとんど 0℃の まま", "すぐに 部屋と 同じに なる", "どんどん 0℃より 下がる", "とけて いる 間は、熱が 雪を とかす ために 使われる。ぜんぶ とけてから、水の 温度が 上がり始めるんだ。"] }],
        w: ["漢字の「米」は、「八」「十」「八」に 分けて 見る ことが できる。", 1, "本当！ だから「お米が できるまでに 88の 手間が かかる」と 言われる ように なった。漢字を 分けて 見ると、おぼえやすく なるよ。"] },
      { p: "福井県", s: "tb_megane", m: "plan", n: "めがね", a: "めがねの わく作りが 日本一。中心は 鯖江市（さばえし）。",
        l: "雪が 多い。大昔の きょうりゅうの 化石（かせき）が たくさん 見つかって いる。", h: "一乗谷（いちじょうだに）。戦国（せんごく）時代の 大名、朝倉氏（あさくらし）の 町の あと。",
        m2: "一乗谷の 町は、戦いで やけて 土の 下に うまって しまった。400年 たって ほり出して みると、道や 家の あとが そのまま 出て きたんだ。",
        y: "福井県で めがね作りが 始まったのは なぜ → 雪の 多い 冬にも できる 仕事が ほしかったから。雪の 多い 冬は、田畑の 仕事が できない。そこで 明治（めいじ）時代に、大阪から 職人（しょくにん）を よんで 始めた。",
        qs: [{ s: "理科", q: ["寒い 外から あたたかい 部屋に 入ると、めがねが 白く くもった。この 白い ものは、どこから 来た？", "部屋の 空気の 中に あった 水じょう気", "外で めがねに ついた 小さな 雪の つぶ", "めがねの ガラスの 中に あった 水", "目に 見えない 水じょう気が、つめたい めがねに ふれて ひやされ、小さな 水の つぶに なったんだ。冬の まどと 同じだね。"] },
          { s: "算数", z: "matome", q: ["めがねの わく 10こに 9こが 福井県で 作られた ものと する。わくが 200こ あったら、福井県の ものは 何こ？", "180こ", "190こ", "90こ", "200こは、10この 20倍。だから 9こも 20倍して 180こ。「10こに 9こ」と「1こ へらす」は ちがうよ。"] },
          { s: "社会", q: ["福井県で めがね作りが 始まったのは なぜ？", "雪の 多い 冬にも できる 仕事が ほしかったから", "目の わるい 人が とくに 多い 県だったから", "めがねに 使う 金ぞくが 海で とれたから", "雪の 多い 冬は、田畑の 仕事が できない。そこで 明治（めいじ）時代に、大阪から 職人（しょくにん）を よんで 始めた。"] }],
        w: ["くもった めがねが かわくと、水は 消えて、どこにも なくなる。", 0, "見えなく なった だけ。水じょう気に なって、空気の 中に もどったんだ。水は すがたを かえて めぐって いるよ。"] },
      { p: "岐阜県", s: "tb_washi", m: "ctr", n: "美濃和紙（みのわし）", a: "1300年も 続く 手作りの 紙。うすくて じょうぶで、しょうじや ちょうちんに 使われる。",
        l: "海の ない 県。長良川（ながらがわ）など、きれいな 川が 流れる。", h: "関ヶ原（せきがはら）の 戦い。1600年に 日本中の 大名が 東と 西に 分かれて 戦った。",
        m2: "関ヶ原は 山に はさまれた、東と 西を つなぐ 道の 通り道。勝った 徳川家康（とくがわ いえやす）は、このあと 江戸（えど）に 幕府（ばくふ）を 開いた。",
        y: "美濃和紙（みのわし）を 作るのに、きれいな 川が 大切なのは なぜ → 紙を 作る とき、水を たくさん 使うから。木の 皮を あらったり、水の 中で せんいを すくったり。和紙作りは、はじめから 終わりまで 水を 使う。",
        qs: [{ s: "算数", z: "oru", q: ["紙を 半分に 折る ことを、5回 くり返した。ぜんぶ 広げると、折り目で いくつの 部分に 分かれて いる？", "32", "10", "25", "1回で 2つ、2回で 4つ、3回で 8つ…と、折る たびに 2倍に なる。小さい 数で ためして、きまりを 見つけよう。"] },
          { s: "理科", q: ["ちょうちんの 中で、ろうそくに 火を つけた。あたためられた 空気は どう 動く？", "上へ 上がって、上の あなから 出る", "下へ 下がって、そこに たまる", "動かずに、その 場で あつく なる", "空気は、あたためられると 軽く なって 上へ 動く。だから ちょうちんは 上にも あなが あいて いるんだ。"] },
          { s: "国語", q: ["「関ヶ原（せきがはら）は、天下分け目の 戦いだった」。「天下分け目」の 意味は？", "勝ち負けが 決まる、とても 大事な ところ", "国を 2つに 分けて、なかよく する こと", "だれが 勝っても、何も かわらない こと", "「天下」は 国ぜんたい。だれが 天下を とるかが 分かれる ところ、と 考えると 意味が 見えて くる。"] }],
        w: ["「紙一重（かみひとえ）の 差で 勝った」は、「大きな 差を つけて 勝った」と いう 意味。", 0, "紙 1まい分の あつさしか ない ほどの、とても 小さな 差の こと。「もう 少しで 負けて いた」と いう ことだね。"] },
      { p: "長野県", s: "tb_lettuce", m: "subj", n: "レタス", a: "夏に とれる レタスは、長野県の ものが いちばん 多い。川上村（かわかみむら）などの 高原で 育てる。",
        l: "高い 山に かこまれた、海の ない 県。となり合う 県の 数は 8つで 日本一。", h: "川中島（かわなかじま）の 戦い。武田信玄（たけだ しんげん）と 上杉謙信（うえすぎ けんしん）が 何度も 戦った。",
        m2: "信玄（しんげん）は 今の 山梨県、謙信（けんしん）は 今の 新潟県の 大名。2人の 国の 間に あったのが 長野県。地図で 3つの 県を さがして みよう。",
        y: "暑さに 弱い レタスを、長野県で 夏に 作れるのは なぜ → 土地が 高くて、夏でも すずしいから。高い 土地ほど 気温は ひくい。ほかの 産地で 作りにくい 夏に 出せるのが 強みだね。",
        qs: [{ s: "算数", z: "turu", q: ["1こ 200円の レタスと、1こ 150円の りんごを、合わせて 6こ 買うと 1000円だった。レタスは いくつ？", "2こ", "3こ", "4こ", "ぜんぶ りんごだと 900円。100円 足りない。りんごを レタスに 1こ かえる たびに 50円 ふえるから、100÷50＝2こ。「ぜんぶ 同じだったら」と 考えるのが コツ。"] },
          { s: "社会", q: ["暑さに 弱い レタスを、長野県で 夏に 作れるのは なぜ？", "土地が 高くて、夏でも すずしいから", "海が 近くて、しおの 風が ふくから", "土地が ひくくて、夏に 雪が ふるから", "高い 土地ほど 気温は ひくい。ほかの 産地で 作りにくい 夏に 出せるのが 強みだね。"] },
          { s: "理科", q: ["高原の 畑で 気温を はかりたい。温度計は どんな 所に 置くと よい？", "風通しが よく、日光が 直せつ 当たらない 所", "風が 来なくて、日光が よく 当たる 所", "地面の すぐ 上で、土に ふれて いる 所", "日光や 地面で 温度計が あたためられると、空気の 温度では なくなる。地面から 1.2m〜1.5mくらいで はかるよ。"] }],
        w: ["3こで 500円の レタスと、2こで 340円の レタス。1こ分が 安いのは、2こで 340円の ほう。", 0, "6こ 買うと くらべやすい。3こで 500円なら 1000円、2こで 340円なら 1020円。数を そろえると、わり切れなくても くらべられるね。"] },
      { p: "愛知県", s: "tb_maneki", m: "think", n: "まねきねこ", a: "常滑（とこなめ）は 焼き物の 町。まねきねこ作りでも 有名。",
        l: "知多半島（ちたはんとう）は、よい ねん土が とれて、海にも 近い。", h: "織田信長（おだ のぶなが）・豊臣秀吉（とよとみ ひでよし）・徳川家康。3人とも 今の 愛知県の 生まれ。",
        m2: "信長が 広げ、秀吉（ひでよし）が まとめ、家康が 長く 続く 世の中を 作った。家康が 開いた 江戸（えど）幕府（ばくふ）は 260年くらい 続いた。",
        y: "常滑（とこなめ）で 焼き物作りが さかんに なったのは なぜ → よい ねん土が とれて、船で 運べたから。材料が 近くに ある ことと、できた 物を 運びやすい こと。この 2つが そろって いたんだ。",
        qs: [{ s: "国語", q: ["「常滑（とこなめ）では よい ねん土が とれた。（　　）、海が 近くて 船で 運べた。だから、焼き物作りが さかんに なった。」（　　）に 入る ことばは？", "そのうえ", "しかし", "たとえば", "「ねん土が とれた」に、もう 1つ よい ことを つけ足して いるので「そのうえ」。前と 後ろが、足し算なのか 反対なのかを 見よう。"] },
          { s: "算数", z: "kumi", q: ["まねきねこを「白・黒・金・白・黒・金…」と 同じ じゅんに ならべる。50番目は 何色？", "黒", "白", "金", "3つで 1組。50÷3＝16 あまり 2。16組 ならべた あとの 2番目だから 黒。あまりが「何番目か」を 教えて くれる。"] },
          { s: "理科", q: ["水を ふくんだ ねん土の 皿を かわかすと、軽く なった。なぜ？", "水が 水じょう気に なって 出て いったから", "ねん土の つぶが 小さく ちぢんだから", "まわりの 空気が 皿を 持ち上げたから", "水は 目に 見えない 水じょう気に なって、空気の 中へ。出て いった 水の 分だけ 軽く なるよ。"] }],
        w: ["常滑（とこなめ）の 焼き物は 古いので、まねきねこも 900年前から 作られて いた。", 0, "焼き物は 900年くらい 前からだけど、まねきねこは 90年くらい 前から。新しい 物を 作って、町を 元気に したんだ。"] },
      { p: "静岡県", s: "tb_ocha", m: "review", n: "お茶", a: "日本を 代表する お茶の 産地。牧之原（まきのはら）台地に 茶畑が 広がる。",
        l: "一年中 あたたかい。北には 富士山（ふじさん）、南には 海。", h: "登呂遺跡（とろいせき）。2000年くらい 前の、米作りを して いた 村の あと。",
        m2: "登呂遺跡（とろいせき）では、田んぼの あとと いっしょに、木で できた 農具（のうぐ）も 見つかった。2000年前の 人も、田んぼで お米を 作って いたんだね。",
        y: "静岡県の 牧之原（まきのはら）台地が、お茶作りに 向いて いるのは なぜ → あたたかくて、水はけが よいから。お茶の 木は あたたかい 土地が 好き。台地は 米作りには 水が 足りなかったけれど、お茶には 合って いた。",
        qs: [{ s: "社会", q: ["静岡県の 牧之原（まきのはら）台地が、お茶作りに 向いて いるのは なぜ？", "あたたかくて、水はけが よいから", "寒くて、土が いつも こおるから", "雨が ふらず、すなばかりだから", "お茶の 木は あたたかい 土地が 好き。台地は 米作りには 水が 足りなかったけれど、お茶には 合って いた。"] },
          { s: "算数", z: "ocha", q: ["5kgの 葉から 1kgの お茶が できると する。100g入りの お茶を 20ふくろ 作るには、葉は 何kg いる？", "10kg", "4kg", "100kg", "お茶は 100g×20＝2000g＝2kg。葉は その 5倍で 10kg。gと kgを そろえてから 考えよう。"] },
          { s: "国語", q: ["「この 計算なら、お茶の子さいさいだ」。どんな 意味？", "とても かんたんに できる", "お茶を 飲んで 休みたい", "むずかしくて 手が 出ない", "「お茶の子」は、お茶と いっしょに 食べる かるい おかしの こと。かるく 食べられる → かんたん、と いう 意味に なった。"] }],
        w: ["牧之原（まきのはら）の 茶畑を 開いた 人の 中には、刀（かたな）を くわに 持ちかえた 武士（ぶし）が いた。", 1, "本当！ 江戸（えど）時代が 終わって 仕事を なくした 武士（ぶし）や、川を わたす 仕事を して いた 人たちが、あれた 土地を 茶畑に かえた。"] },
      { p: "山梨県", s: "tb_budou", m: "redo", n: "ぶどう", a: "ぶどうの とれる 量が 日本一。ももも 日本一。",
        l: "山に かこまれた ぼん地。雨が 少なく、昼と 夜の 気温の 差が 大きい。", h: "武田信玄（たけだ しんげん）が おさめた 国。川の こう水を ふせぐ「信玄（しんげん）づつみ」を 作ったと つたわる。",
        m2: "信玄（しんげん）は「戦いに 強い 大名」として 有名。でも、田畑を 守る ために 川の 流れを 弱める くふうも した。人の くらしを 守るのも 大名の 仕事だったんだ。",
        y: "山梨県で あまい ぶどうが 育つのは なぜ → 昼と 夜の 気温の 差が 大きいから。昼に 作った あまさが、すずしい 夜に 実に たまる。雨が 少なく、水はけが よい ことも 大事。",
        qs: [{ s: "社会", q: ["山梨県で あまい ぶどうが 育つのは なぜ？", "昼と 夜の 気温の 差が 大きいから", "一年中 ずっと 雨が ふるから", "昼も 夜も 気温が かわらないから", "昼に 作った あまさが、すずしい 夜に 実に たまる。雨が 少なく、水はけが よい ことも 大事。"] },
          { s: "算数", z: "kesu", q: ["ぶどう 2ふさと もも 1こで 800円。ぶどう 2ふさと もも 3こだと 1200円。もも 1こは 何円？", "200円", "400円", "100円", "ぶどうは どちらも 2ふさで 同じ。ちがうのは もも 2こ分で、400円。だから 1こ 200円。同じ ものを 消して くらべよう。"] },
          { s: "国語", q: ["「事実」だけを 書いた 文は どれ？", "ぶどうの とれる 量は、山梨県が 日本一だ", "山梨県の ぶどうが、いちばん おいしい", "だれもが、もっと ぶどうを 食べるべきだ", "しらべて たしかめられるのが 事実。「おいしい」「〜べきだ」は、人に よって ちがう 考えだね。"] }],
        w: ["雨が 多いほど、ぶどうは あまく なる。", 0, "雨が 少なくて 日が よく 当たる ほうが あまく なりやすい。病気にも なりにくいよ。"] }
    ], NB: { "石川県": ["富山県", "福井県", "岐阜県"], "富山県": ["石川県", "新潟県", "岐阜県", "長野県"], "新潟県": ["富山県", "長野県"], "福井県": ["石川県", "岐阜県"],
      "岐阜県": ["石川県", "富山県", "福井県", "長野県", "愛知県"], "長野県": ["富山県", "新潟県", "岐阜県", "愛知県", "静岡県", "山梨県"], "愛知県": ["岐阜県", "長野県", "静岡県"],
      "静岡県": ["愛知県", "長野県", "山梨県"], "山梨県": ["静岡県", "長野県"] } }
  };
  var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

  function sd() { return window.saveData || null; }
  function today() { var d = new Date(window.currentServerTime || Date.now()); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function off() { try { return !!(window.studyRuleOff && window.studyRuleOff("tabiBingo")); } catch (e) { return false; } }
  function log(m) { try { if (window.syncWithGoogleSpreadsheet) window.syncWithGoogleSpreadsheet("LOG", { stage: "🗾日本一周ビンゴ", msg: m }); } catch (e) {} }
  function save() { try { if (window.saveGame) window.saveGame(); } catch (e) {} }
  function toast(h) { if (window.v2Toast) window.v2Toast(h, 3600); }
  function T() { var s = sd(); if (!s) return null; if (!s.tabi || typeof s.tabi !== "object") s.tabi = {}; if (!s.tabi.c) s.tabi.c = {}; return s.tabi; }
  function planNow() { var t = today(); return PLAN.filter(function (p) { return p.from <= t && t <= p.to; })[0] || null; }
  function on() { return !!(sd() && !off() && planNow()); }
  function redoN() { var r = (sd() || {}).redo; return (r && r.n) || 0; }
  function tashiN() { var s = ((sd() || {}).tashikame || {}).s || {}, n = 0; Object.keys(s).forEach(function (k) { n += (s[k] && s[k][1]) || 0; }); return n; }
  function noteN(from) { if (noRedo()) return 0; try { return (window.PAPA_MISSIONS[0].confirmed || []).filter(function (x) { return x.d >= from; }).length; } catch (e) { return 0; } }
  function readN(from) { var l = (((sd() || {}).read300) || {}).log || []; return l.filter(function (x) { return x[0] >= from && String(x[1]).indexOf("家") !== 0; }).length; }
  // いまの カード（なければ 作る）。数えはじめは 期間に 入って はじめて アプリを 開いた ときから
  function card(id) {
    var t = T(); if (!t) return null; var c = t.c[id];
    if (!c) { c = t.c[id] = { s: today(), ctr: "", dest: "", o: {}, st: {}, tw: {}, ln: [], clr: "", p: {}, b: { redo: redoN(), tashi: tashiN() } }; }
    var p = c.p; p.think = p.think || 0; p.review = p.review || 0; ["sub", "lab", "plan"].forEach(function (k) { if (!Array.isArray(p[k])) p[k] = []; });
    return c;
  }
  function cur() { var p = planNow(); return on() ? { id: p.id, pl: p, r: REG[p.id], c: card(p.id) } : null; }
  // 「かくして もう一度」が 出ない 人（りさ）：redo の 県は think で 数える。自学ノート（りおの もの）は 数えない
  function noRedo() { try { return !!(window.studyRuleOff && window.studyRuleOff("redo")); } catch (e) { return false; } }
  function mk(x) { return x.m === "redo" && noRedo() ? "think" : x.m; }
  function mOf(x) { return x.m === "ctr" ? CTR : MIS[mk(x)]; }
  // ★2（おかわり）は ひらいた あとに やった 分だけ 数える：c.ob{県:ひらいた ときの 数}
  function raw(k, c) {
    var p = c.p; if (k === "think" || k === "review") return p[k];
    if (k === "subj") return p.sub.length; if (k === "lab") return p.lab.length; if (k === "plan") return p.plan.length;
    return k === "redo" ? redoN() : k === "tashi" ? tashiN() : k === "read" ? readN(c.s) : 0;
  }
  function mark(x, c) { if (!c.ob) c.ob = {}; if (x.m === "subj") c.p.sub = []; c.ob[x.p] = x.m === "ctr" ? [noteN(c.s), redoN(), readN(c.s)] : raw(mk(x), c); }
  function val(x, c) {
    var o = (c.ob || {})[x.p];
    if (x.m === "ctr") { o = o || [0, c.b.redo || 0, 0]; return (noteN(c.s) - o[0] >= 1 ? 1 : 0) + (redoN() - o[1] >= 3 ? 1 : 0) + (readN(c.s) - o[2] >= 3 ? 1 : 0); }
    if (o == null) o = c.b[mk(x)] || 0;
    return Math.max(0, raw(mk(x), c) - o);
  }
  function nOpen(c) { return Object.keys(c.o).length; }
  function near(u, x) { return !nOpen(u.c) || (u.r.NB[x.p] || []).some(function (q) { return u.c.o[q]; }); }
  function leftToday() { var t = T(); if (!t.d || t.d.d !== today()) t.d = { d: today(), n: 0 }; return Math.max(0, DAY_MAX - t.d.n); }
  // 1日の 1県目は いつでも、2県目は まなびプランが 終わったら（はじめの 2県は つづけて 行ける）。県ごとの ミッションは ★2 だけ（2026-12-26 保護者「まなびでも やっては いるからね」→「はい」）
  function planOk() { try { return !!(window.tutorPlanDoneToday && window.tutorPlanDoneToday()); } catch (e) { return false; } }
  function gate(u) { var l = leftToday(); return l > 0 && (nOpen(u.c) < 2 || l === DAY_MAX || planOk()); }
  function canOpen(u, x) { return !!u.c.dest && !u.c.o[x.p] && !(x.p === u.c.dest && !nOpen(u.c)) && near(u, x) && gate(u); }
  function short(p) { return p.replace(/[県]$/, ""); }

  // ★2 の みはり・プランの 日
  function sync() {
    var u = cur(); if (!u) return;
    var ch = false, t = today();
    try { if (window.tutorPlanDoneToday && window.tutorPlanDoneToday() && u.c.p.plan.indexOf(t) < 0) { u.c.p.plan.push(t); ch = true; } } catch (e) {}
    u.r.cells.forEach(function (x) {
      var m = mOf(x, u.c); if (!u.c.o[x.p] || u.c.st[x.p] || !m || val(x, u.c) < m.g) return;
      u.c.st[x.p] = 2; ch = true;
      if (window.stickerGrantKira) window.stickerGrantKira(x.s);
      log("★2：" + x.p + "（" + m.t + " " + val(x, u.c) + m.u + "）"); toast("✨ あれ？ " + x.p + "の シールが 光ったよ！");
    });
    if (ch) save();
  }
  // js/sticker-book.js の mEvent から
  window.tabiBingoEvent = function (key, v) {
    var u = cur(); if (!u) return;
    if (key === "think") u.c.p.think += (v || 1);
    else if (key === "subj" && v && u.c.p.sub.indexOf(v) < 0) u.c.p.sub.push(v);
  };
  function wrapAll() {
    var g = window.grantStickerPack;
    if (typeof g === "function" && !g._tabi) { var w = function (kind) { try { var u = cur(); if (u && kind === "review") u.c.p.review++; } catch (e) {} return g.apply(this, arguments); }; w._tabi = 1; window.grantStickerPack = w; }
    var cl = window.closeIframeModal;
    if (typeof cl === "function" && !cl._tabi) {
      var w2 = function () {
        try { var f = document.getElementById("content-iframe"), u = cur(); if (u && f && /\/lab\//.test(decodeURI(f.src || "")) && Date.now() - (window._labOpenedAt || Date.now()) >= LAB_MS && u.c.p.lab.indexOf(today()) < 0) { u.c.p.lab.push(today()); save(); } } catch (e) {}
        return cl.apply(this, arguments);
      };
      w2._tabi = 1; window.closeIframeModal = w2;
    }
  }

  /* ---------------- 画面 ---------------- */
  var ui = null;
  var FF = "font-family:'Zen Maru Gothic',sans-serif;", BTN = "border:none;border-radius:14px;" + FF + "font-weight:900;cursor:pointer;min-height:44px;";
  var MAIN = BTN + "display:block;width:100%;margin-top:10px;background:#0369a1;color:#fff;font-size:15px;", SUB = BTN + "display:block;width:100%;margin-top:8px;background:#f1f5f9;color:#475569;font-size:13px;";
  function pic(x, px, st) { return st >= 2 && window.stickerKiraWrap ? window.stickerKiraWrap(x.s, px) : (window.stickerSvg ? window.stickerSvg(x.s, px) : ""); }
  function stars(n) { return '<span style="color:#b45309">' + "★★★".slice(0, n) + '</span><span style="color:#cbd5e1">' + "★★★".slice(n) + '</span>'; }
  function lv(c, x) { return c.o[x.p] ? (c.st[x.p] || 1) : 0; }
  function shell(inner) {
    var w = document.getElementById("tabi-modal");
    if (!w) {
      w = document.createElement("div"); w.id = "tabi-modal"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", "日本一周ビンゴ");
      w.style.cssText = "position:fixed;inset:0;z-index:10001;background:rgba(8,47,73,.55);display:flex;align-items:center;justify-content:center;padding:10px;";
      w.addEventListener("click", function (e) { if (e.target === w) return close(); var b = e.target.closest && e.target.closest("[data-tb]"); if (b && !b.disabled) act(b.getAttribute("data-tb"), b.getAttribute("data-v")); });
      document.body.appendChild(w);
    }
    w.innerHTML = '<div style="background:#f0f9ff;border:3px solid #7dd3fc;border-radius:22px;padding:14px 12px;max-width:430px;width:100%;max-height:92vh;overflow-y:auto;box-sizing:border-box;' + FF + 'color:#1e293b">' + inner + '</div>';
  }
  function close() { var m = document.getElementById("tabi-modal"); if (m) m.remove(); ui = null; homeRow(); }
  function head(u) {
    return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div style="font-size:17px;font-weight:900;color:#0c4a6e">🗾 日本一周ビンゴ' + (u.pl.trial ? ' <span style="font-size:11px;background:#fde68a;color:#78350f;border-radius:999px;padding:2px 8px">よこくへん</span>' : '') + '</div>' +
      '<button type="button" data-tb="close" aria-label="とじる" style="' + BTN + 'width:44px;background:#e0f2fe;color:#0c4a6e;font-size:16px">✕</button></div>';
  }

  function setupView(u) {
    var h = head(u) + '<div style="font-size:14px;line-height:1.7;margin:6px 0"><b>' + u.r.n + '地方</b>の 9つの 県を 回ろう！ 県に 着くと 旅クイズが 3問。<b>特産シール</b>が もらえるよ。<br>まずは 旅の 目的地を 決めよう。とまった 県に 着いたら、シールの ふくろが もう 1つ！</div>' +
      '<div id="tabi-roul" aria-live="polite" style="font-size:28px;font-weight:900;text-align:center;background:#fff;border:3px solid #fbbf24;border-radius:18px;padding:18px 8px;color:#0c4a6e">？？？</div>' +
      '<button type="button" id="tabi-spin" data-tb="spin" style="' + MAIN + '">🎯 ルーレットを 回す</button>';
    shell(h);
  }
  function spin() {
    var u = cur(), b = document.getElementById("tabi-spin"), el = document.getElementById("tabi-roul"); if (!u || u.c.dest || !el || b.disabled) return; b.disabled = true;
    var ps = u.r.cells.map(function (x) { return x.p; }), pick = ps[Math.floor(Math.random() * ps.length)], n = 0;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches, max = still ? 0 : 16;
    (function step() {
      if (n++ < max) { el.textContent = ps[(n * 4) % 9]; setTimeout(step, 50 + n * 9); return; }
      el.textContent = "🎯 " + pick; u.c.dest = pick; log("はじめる：目的地 " + pick); save();
      setTimeout(function () { if (document.getElementById("tabi-modal")) main(); }, still ? 300 : 1300);
    })();
  }
  function main() {
    sync(); var u = cur(); if (!u) return close(); ui = ui || {};
    if (!u.c.dest) return setupView(u);
    var c = u.c, left = leftToday(), n = nOpen(c);
    var grid = u.r.cells.map(function (x, i) {
      var l = lv(c, x), ok = canOpen(u, x), sel = ui.sel === i;
      return '<button type="button" data-tb="cell" data-v="' + i + '" aria-label="' + x.p + (l ? " ひらいた" : ok ? " 行ける" : "") + '" style="' + BTN + 'position:relative;min-width:0;padding:6px 2px;min-height:104px;background:' + (l ? "#fff" : ok ? "#fef3c7" : "#e0f2fe") + ';border:3px solid ' + (sel ? "#db2777" : l ? "#38bdf8" : ok ? "#f59e0b" : "#bae6fd") + ';color:#0c4a6e">' +
        (c.dest === x.p ? '<span style="position:absolute;left:4px;top:2px;font-size:14px">🎯</span>' : '') +
        '<span style="display:block;line-height:0;height:46px;' + (l ? "" : "filter:brightness(0);opacity:.2") + '">' + pic(x, 46, l) + '</span>' +
        '<span style="display:block;font-size:13px;margin-top:2px">' + x.p + '</span>' +
        '<span style="display:block;font-size:11.5px;font-weight:800;color:#475569">' + (l ? stars(l) : ok ? '<b style="color:#b45309">行ける！</b>' : '&nbsp;') + '</span></button>';
    }).join("");
    var any = ready(u).length;
    var info = c.clr ? '🎉 ' + u.r.n + '地方 クリア！ 地図が 金の わくに なったよ' : !left ? '今日の ぶんは おしまい。つづきは また 明日' : !n ? '好きな 県から はじめよう。きいろの 県を おしてね' : any ? 'きいろの 県へ 行けるよ' : 'まなびプランが 終わると、もう 1県 行けるよ';
    shell(head(u) + '<div style="font-size:12.5px;font-weight:800;color:#0369a1;margin:4px 0 8px">' + info + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:6px;border-radius:18px;background:' + (c.clr ? "linear-gradient(135deg,#fbbf24,#fde68a,#f59e0b)" : "#bae6fd") + '">' + grid + '</div>' +
      '<div id="tabi-info">' + (ui.sel != null ? cellInfo(u, u.r.cells[ui.sel]) : '') + '</div>' +
      '<button type="button" data-tb="map" style="' + SUB + 'background:#e0f2fe;color:#0c4a6e">🗺 日本地図を 見る</button>');
  }
  function cellInfo(u, x) {
    var c = u.c, t = x.p === c.dest && !nOpen(c) ? 'ここは 目的地。ほかの 県から 出発しよう' : !near(u, x) ? 'となりの 県まで 進むと 行けるよ（' + (u.r.NB[x.p] || []).map(short).join("・") + '）' : leftToday() ? 'まなびプランが 終わると 行けるよ' : 'また 明日 行けるよ';
    return '<div style="background:#fff;border-radius:14px;padding:10px 12px;margin-top:8px;font-size:14px;line-height:1.6"><b>' + x.p + '</b>：' + t + '</div>';
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // ✏️ 算数の 旅クイズ：先に 紙に 書く 合図 → えらぶ。🔎 図で 考える（z）は 答えの 手前で 止める（2026-12-26 保護者「つるかめ算とか 紙が ないと わからない」）
  //   3問（教科は 1県の 中で ぜんぶ ちがう）。とちゅうで「あとで」→ c.qz に のこって つづきから
  function quizView(u, x) {
    var c = u.c; if (!c.qz) c.qz = {}; var got = c.qz[x.p] || (c.qz[x.p] = []); if (got.length >= x.qs.length) return openCell(u, x);
    var y = x.qs[got.length]; ui.q = { i: u.r.cells.indexOf(x), k: got.length, o: shuffle([y.q[1], y.q[2], y.q[3]]), pen: y.s === "算数" ? 0 : 1, fig: 0, n: 0 }; quizDraw(u, x);
  }
  function answer(k) {
    var u = cur(), q = ui && ui.q; if (!u || !q || q.done) return; var x = u.r.cells[q.i], y = x.qs[q.k], ok = q.o[k] === y.q[1], c = u.c; q.done = 1;
    c.qz[x.p].push(ok ? 1 : 0); if (y.z) { if (!c.fz) c.fz = {}; c.fz[x.p] = [q.fig ? 1 : 0, ok ? 1 : 0]; }
    log("旅クイズ " + (ok ? "⭕" : "❌") + " " + y.s + "：" + x.p + (y.z ? (q.fig ? "（図を 見た）" : "（図なし）") : "")); save();
    var last = q.k >= x.qs.length - 1;
    shell('<div style="font-size:13px;font-weight:900;color:#0369a1">' + x.p + ' 旅クイズ ' + (q.k + 1) + ' / ' + x.qs.length + '（' + y.s + '）</div><div style="font-size:14px;line-height:1.6;margin:6px 0;color:#475569">' + y.q[0] + '</div>' +
      '<div style="background:' + (ok ? "#dcfce7" : "#fff7ed") + ';border-radius:14px;padding:10px 12px;font-size:15px;line-height:1.75"><b>' + (ok ? "⭕ せいかい！「" : "答えは「") + y.q[1] + '」</b><br>' + y.q[4] + '</div>' +
      '<button type="button" data-tb="nextq" data-v="' + q.i + '" style="' + MAIN + '">' + (last ? "🎀 シールを もらう" : "つぎの 問題へ") + '</button>');
  }
  function quizDraw(u, x) {
    var q = ui.q, y = x.qs[q.k];
    shell('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div style="font-size:13px;font-weight:900;color:#0369a1">🚃 ' + x.p + ' 旅クイズ ' + (q.k + 1) + ' / ' + x.qs.length + '（' + y.s + '）</div><button type="button" data-tb="main" aria-label="あとで とく" style="' + BTN + 'min-width:76px;background:#e0f2fe;color:#0c4a6e;font-size:12.5px">あとで</button></div>' +
      (q.fig || q.k ? '' : '<div style="text-align:center;margin:8px 0">' + pic(x, 84, 1) + '<div style="font-size:15px;font-weight:900">' + x.n + '</div></div>') +
      '<div style="font-size:16px;font-weight:900;line-height:1.6;margin-top:6px">' + y.q[0] + '</div>' +
      (q.fig ? figHtml(y.z, q.n) : y.z ? '<button type="button" data-tb="fig" style="' + SUB + 'background:#e0f2fe;color:#0c4a6e">🔎 図で 考える</button>' : '') +
      (q.pen ? q.o.map(function (o, k) { return '<button type="button" data-tb="ans" data-v="' + k + '" style="' + BTN + 'display:block;width:100%;text-align:left;margin-top:8px;padding:10px 12px;background:#fff;border:2px solid #7dd3fc;color:#0c4a6e;font-size:15px;line-height:1.5">' + o + '</button>'; }).join("")
        : '<div style="background:#fef9c3;border-radius:14px;padding:10px 12px;margin-top:8px;font-size:14px;line-height:1.7"><b>✏️ 紙と えんぴつを 用意しよう</b><br>式や 図を 書いて、自分の 答えを 出してから えらぶよ。いそがなくて だいじょうぶ。</div><button type="button" data-tb="pen" style="' + MAIN + '">書いたよ！ えらぶ</button>'));
  }
  function figHtml(z, n) {
    var max = { turu: 1, oru: 3, tani: 1, ueki: 2, tape: 1, matome: 1, kumi: 2, ocha: 1, kesu: 1 }[z], h = "", next = "", last = "";
    var row = function (a, b, c, hi) { return '<tr style="background:' + (hi ? "#fef3c7" : "#fff") + '"><td>' + a + '</td><td>' + b + '</td><td>' + c + '</td></tr>'; };
    var tbl = function (th, tr) { return '<table style="width:100%;border-collapse:separate;border-spacing:0 3px;font-size:14px;font-weight:800;text-align:center"><tr style="font-size:12px;color:#475569">' + th.map(function (t) { return '<th>' + t + '</th>'; }).join("") + '</tr>' + tr + '</table>'; };
    if (z === "turu") {
      h = '<div style="font-size:24px;line-height:1.4;text-align:center" aria-hidden="true">' + (n ? "🥬🍎🍎🍎🍎🍎" : "🍎🍎🍎🍎🍎🍎") + '</div>' + tbl(["レタス", "りんご", "ぜんぶで"], row("0こ", "6こ", "900円", !n) + (n ? row("1こ", "5こ", "950円", 1) : "") + row("？", "？", "1000円"));
      next = "りんご 1こを レタスに かえる"; last = "1こ かえると 何円 ふえた？ 1000円まで、あと 何円？ つづきは 紙に 書いて みよう。";
      if (!n) h = '<div style="font-size:13px;margin-bottom:4px">もし、6こ ぜんぶ りんごだったら…</div>' + h;
    } else if (z === "oru") {
      var k = Math.pow(2, n), g = ""; for (var i = 0; i < k; i++) g += '<rect x="' + (10 + 280 / k * i) + '" y="8" width="' + (280 / k) + '" height="44" fill="' + (i % 2 ? "#fed7aa" : "#fff7ed") + '" stroke="#c2410c" stroke-width="1.5"' + (i ? ' stroke-dasharray="4 3"' : '') + '/>';
      h = '<svg viewBox="0 0 300 60" width="100%" role="img" aria-label="' + n + '回 折って 広げた 紙。' + k + 'つの 部分">' + g + '</svg><div style="font-size:14px;font-weight:900;text-align:center">' + (n ? n + '回 折って 広げると ' + k + 'つ' : 'まだ 折って いない 紙') + '</div>';
      next = "もう 1回 折って 広げる"; last = "1回ごとに 数は どう かわった？ きまりを 見つけて、5回目まで 紙に 書いて みよう。本当の 紙を 折っても いいよ。";
    } else if (z === "tani") {
      h = tbl(["金ぱく", "あつさ", ""], row("1000まい", "0.1mm", "", !n) + (n ? row("10000まい", "1mm", "10倍", 1) : "") + row("？", "1cm", ""));
      next = "10倍に ふやして みる"; last = "1cmは 何mm？ 単位を そろえると、あと 何倍かが わかるよ。つづきは 紙に 書いて みよう。";
    } else if (z === "ueki") {
      var m = n + 1, w = 85, o = '<line x1="22" y1="44" x2="' + (22 + w * m) + '" y2="44" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>';
      for (var a = 0; a <= m; a++) { o += '<text x="' + (22 + w * a) + '" y="34" font-size="22" text-anchor="middle">🌷</text>'; if (a < m) o += '<text x="' + (22 + w * (a + .5)) + '" y="62" font-size="13" font-weight="900" text-anchor="middle" fill="#0369a1">3m</text>'; }
      h = '<svg viewBox="0 0 300 70" width="100%" role="img" aria-label="' + 3 * m + 'mの 道。間が ' + m + 'つ、球根が ' + (m + 1) + 'こ">' + o + '</svg>' + tbl(["道の 長さ", "間の 数", "球根の 数"], [0, 1, 2].slice(0, m).map(function (k) { return row(3 * (k + 1) + "m", k + 1, k + 2, k === n); }).join("") + row("24m", "？", "？"));
      next = "道を 3m のばす"; last = "間の 数と 球根の 数は、どう ちがう？ 24mなら 間は いくつ？ つづきは 紙に 書いて みよう。";
    } else if (z === "tape") {
      var bx = function (y, wd, f, t) { return '<rect x="62" y="' + y + '" width="' + wd + '" height="26" fill="' + f + '" stroke="#0369a1" stroke-width="1.6"/><text x="' + (62 + wd / 2) + '" y="' + (y + 18) + '" font-size="13" font-weight="900" text-anchor="middle" fill="#0c4a6e">' + t + '</text>'; }, lb = function (y, t) { return '<text x="4" y="' + (y + 18) + '" font-size="13" font-weight="900" fill="#0c4a6e">' + t + '</text>'; };
      h = '<svg viewBox="0 0 300 74" width="100%" role="img" aria-label="' + (n ? '4kgを とると、2本の テープが 同じ 長さに なる' : '大きい ふくろの テープは、小さい ふくろより 4kg分 長い') + '">' + lb(4, "大きい") + bx(4, 160, "#bae6fd", "？") + '<rect x="222" y="4" width="50" height="26" fill="' + (n ? "none" : "#fde68a") + '" stroke="#b45309" stroke-width="1.6" stroke-dasharray="4 3"/><text x="247" y="22" font-size="13" font-weight="900" text-anchor="middle" fill="#92400e">' + (n ? "とる" : "4kg") + '</text>' + lb(42, "小さい") + bx(42, 160, "#bae6fd", "？") + '</svg><div style="font-size:14px;font-weight:900;text-align:center">' + (n ? "2本 合わせて 30 − 4（kg）" : "2本 合わせて 30kg") + '</div>';
      next = "多い 4kgを とって みる"; last = "2本は 同じ 長さに なった。のこりは 何kg？ 1本分は？ つづきは 紙に 書いて みよう。";
    } else if (z === "matome") {
      h = tbl(["わく ぜんぶ", "福井県", ""], row("10こ", "9こ", "", !n) + (n ? row("20こ", "18こ", "2倍", 1) : "") + row("200こ", "？", ""));
      next = "10こを もう 1組 ふやす"; last = "わくが 2倍に なると、福井県の 分は どう なった？ 200こは 10この 何倍？ つづきは 紙に 書いて みよう。";
    } else if (z === "kumi") {
      var C = [["白", "#fff", "#1e293b"], ["黒", "#334155", "#fff"], ["金", "#fbbf24", "#1e293b"]], e = "";
      for (var g0 = 0; g0 <= n; g0++) e += '<span style="display:inline-flex;gap:3px;border:2px dashed #7dd3fc;border-radius:12px;padding:4px;margin:2px">' + C.map(function (c, i) { return '<span style="display:inline-block;width:25px;text-align:center"><span style="display:block;width:25px;height:25px;line-height:23px;box-sizing:border-box;border-radius:50%;border:1.5px solid #64748b;background:' + c[1] + ';color:' + c[2] + ';font-size:12px;font-weight:900">' + c[0] + '</span><span style="font-size:11px;font-weight:800">' + (g0 * 3 + i + 1) + '</span></span>'; }).join("") + '</span>';
      h = '<div style="text-align:center">' + e + '</div>';
      next = "もう 1組 ならべる"; last = "3番目・6番目・9番目は 何色？ 50番目までに、3つの 組は いくつ できて、いくつ あまる？ つづきは 紙に 書いて みよう。";
    } else if (z === "ocha") {
      h = tbl(["葉", "お茶", "ふくろ（100g）"], row("5kg", "1kg", n ? "10ふくろ" : "？ふくろ", 1) + row("？", "？", "20ふくろ"));
      next = "1kgを 100gずつ 分ける"; last = "1kg＝1000g だから、100gの ふくろが 10こ。20ふくろは その 何倍？ つづきは 紙に 書いて みよう。";
    } else if (z === "kesu") {
      var gr = '<span style="' + (n ? "opacity:.2" : "") + '">🍇🍇</span>', ln = function (pe, y) { return '<div style="display:flex;justify-content:space-between;align-items:center;font-size:23px;padding:3px 6px;border-bottom:1px dashed #bae6fd"><span>' + gr + ' ' + pe + '</span><b style="font-size:15px">' + y + '</b></div>'; };
      h = ln("🍑", "800円") + ln("🍑🍑🍑", "1200円");
      next = "同じ ものを うすく する"; last = "ちがうのは もも いくつ分？ ねだんは 何円 ちがう？ つづきは 紙に 書いて みよう。";
    }
    return '<div aria-live="polite" style="background:#fff;border:2px solid #bae6fd;border-radius:14px;padding:10px;margin-top:8px"><div style="font-size:12.5px;font-weight:900;color:#0369a1;margin-bottom:4px">🔎 図で 考える</div>' + h +
      (n < max ? '<button type="button" data-tb="figstep" style="' + BTN + 'display:block;width:100%;margin-top:8px;background:#0369a1;color:#fff;font-size:14px">' + next + '</button>' : '<div style="font-size:13.5px;line-height:1.7;margin-top:6px;font-weight:800;color:#92400e">🤔 ' + last + '</div>') + '</div>';
  }
  function openCell(u, x) {
    var c = u.c; ui.q = null; if (!canOpen(u, x)) return main();
    var got = (c.qz || {})[x.p] || [], okN = got.reduce(function (t, v) { return t + v; }, 0), gifts = ["🎀 特産シール「" + x.n + "」"];
    c.o[x.p] = today(); T().d.n++; mark(x, c);
    if (window.stickerGrantLimited) window.stickerGrantLimited(x.s);
    var pack = 0;
    if (c.dest === x.p) { pack++; gifts.push("🎯 目的地に とうちゃく！ ふくろ 1つ"); }
    LINES.forEach(function (l, li) { if (c.ln.indexOf(li) < 0 && l.every(function (i) { return c.o[u.r.cells[i].p]; })) { c.ln.push(li); pack++; gifts.push("🎊 ビンゴ！ ふくろ 1つ"); } });
    if (pack && window.stickerAddPacks) window.stickerAddPacks(pack, "日本一周ビンゴ");
    if (nOpen(c) === 9 && !c.clr) { c.clr = today(); gifts.push("🏆 " + u.r.n + "地方 クリア！ 地図が 金の わくに"); }
    log("ひらいた " + nOpen(c) + "/9：" + x.p + " クイズ " + okN + "/" + x.qs.length + (pack ? " ふくろ+" + pack : "") + (c.clr === today() && nOpen(c) === 9 ? " 地方クリア" : ""));
    save(); ui.sel = null; cardView(x, u.id, '<div style="background:#dcfce7;border-radius:14px;padding:8px 12px;font-size:15px;font-weight:900;margin-bottom:8px">' + x.p + ' クリア！ 旅クイズ ' + okN + ' / ' + x.qs.length + '</div>' +
      '<div style="font-size:14px;font-weight:900;line-height:1.8;margin-bottom:8px">' + gifts.map(function (g) { return g; }).join("<br>") + '</div>');
  }
  function cardView(x, id, top) {
    var r = REG[id], c = T().c[id], l = lv(c, x), m = mOf(x, c), i = r.cells.indexOf(x); ui = ui || {}; ui.card = [id, i];
    var row = function (ic, n, s) { return '<div style="border-top:1.5px dashed #bae6fd;padding:7px 0;font-size:14px;line-height:1.7"><b style="color:#0369a1">' + ic + ' ' + n + '</b><br>' + s + '</div>'; };
    var v = val(x, c), more = l === 1 && m && on() ? '⭐ ★2に したい 人は：' + m.i + ' ' + m.t + (v ? '（いま ' + v + '/' + m.g + '）' : '') : '';
    shell((top || '') + '<div style="background:#fff;border:3px solid #38bdf8;border-radius:18px;padding:12px"><div style="display:flex;align-items:center;gap:10px"><div style="line-height:0">' + pic(x, 72, l) + '</div><div><div style="font-size:12px;font-weight:900;color:#0369a1">旅カード ' + stars(l) + '</div><div style="font-size:19px;font-weight:900">' + x.p + '</div><div style="font-size:13px;font-weight:800">' + x.n + '</div></div></div>' +
      '<div style="margin-top:8px">' + row("🍎", "特産", x.a) + row("🗻", "土地", x.l) + row("🏯", "歴史", x.h) + '</div>' +
      (ui.more ? '<div style="background:#f0f9ff;border-radius:12px;padding:8px 10px;font-size:13.5px;line-height:1.75">❓ <b>なぜ ここで？</b><br>' + x.y + '<br><br>🏯 <b>歴史</b><br>' + x.m2 + '</div>' : '<button type="button" data-tb="more" style="' + SUB + 'margin-top:0;background:#e0f2fe;color:#0c4a6e">📖 もっと 知りたい</button>') +
      (l >= 2 ? trapHtml(x, c, l) : '') + (more ? '<div style="font-size:13px;line-height:1.6;color:#475569;margin-top:8px">' + more + '</div>' : '') + '</div>' +
      '<button type="button" data-tb="' + (on() ? "main" : "map") + '" style="' + MAIN + '">地図に もどる</button>');
  }
  function trapHtml(x, c, l) {
    if (l === 3) return '<div style="background:#faf5ff;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:13px;line-height:1.7"><b>🎩 ワナを 見ぬいた！</b><br>「' + x.w[0] + '」→ ' + (x.w[1] ? "本当" : "うそ") + '。' + x.w[2] + '</div>';
    if (c.tw[x.p] === today()) return '<div style="background:#faf5ff;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:13px;line-height:1.7">🎩 ' + (x.w[1] ? "じつは 本当。" : "じつは うそ。") + x.w[2] + '<br>明日 もう一度 ちょうせん できるよ。</div>';
    return '<div style="background:#faf5ff;border-radius:12px;padding:8px 10px;margin-top:8px"><div style="font-size:13px;font-weight:900;color:#6b21a8">🎩 ワナ問題：本当？ うそ？</div><div style="font-size:14px;line-height:1.7;margin:4px 0">' + x.w[0] + '</div><div style="display:flex;gap:8px"><button type="button" data-tb="trap" data-v="1" style="' + BTN + 'flex:1;background:#fff;border:2px solid #d8b4fe;color:#6b21a8;font-size:14px">本当</button><button type="button" data-tb="trap" data-v="0" style="' + BTN + 'flex:1;background:#fff;border:2px solid #d8b4fe;color:#6b21a8;font-size:14px">うそ</button></div></div>';
  }
  // 日本地図：1県 1マス（figures-japan.js の ならび）。ひらいた 県に シール
  function mapView() {
    var P = window.JAPAN_TILES || [], S = 24, by = {}, n = 0, t = T(); ui = ui || {};
    Object.keys(REG).forEach(function (id) { var c = t.c[id]; REG[id].cells.forEach(function (x, i) { by[short(x.p)] = { x: x, id: id, i: i, l: c ? lv(c, x) : 0, clr: !!(c && c.clr) }; if (c && c.o[x.p]) n++; }); });
    var g = P.map(function (p) {
      var w = p[0] === "北海道" ? 2 * S - 2 : S - 2, X = p[1] * S + 2, Y = p[2] * S + 2, b = by[p[0]], on1 = b && b.l;
      return '<g' + (on1 ? ' data-tb="card" data-v="' + b.id + ':' + b.i + '" role="button" aria-label="' + b.x.p + '" style="cursor:pointer"' : '') + '><rect x="' + X + '" y="' + Y + '" width="' + w + '" height="' + (S - 2) + '" rx="4" fill="' + (on1 ? "#fff" : b ? "#bae6fd" : "#e2e8f0") + '" stroke="' + (b && b.clr ? "#f59e0b" : on1 ? "#0ea5e9" : "none") + '" stroke-width="' + (b && b.clr ? 2.4 : 1.4) + '"/>' +
        (on1 && window.stickerSvg ? window.stickerSvg(b.x.s, 18).replace("<svg ", '<svg x="' + (X + 2) + '" y="' + (Y + 2) + '" ') : '<text x="' + (X + w / 2) + '" y="' + (Y + 14) + '" font-size="' + (p[0].length > 2 && w < 30 ? 6.5 : 8.5) + '" font-weight="900" text-anchor="middle" fill="#475569">' + p[0] + '</text>') + '</g>';
    }).join("");
    var got = []; Object.keys(by).forEach(function (k) { var b = by[k]; if (b.l) got.push('<button type="button" data-tb="card" data-v="' + b.id + ':' + b.i + '" style="' + BTN + 'padding:4px 6px;background:#fff;border:2px solid #7dd3fc;color:#0c4a6e;font-size:11.5px"><span style="display:block;line-height:0">' + pic(b.x, 36, b.l) + '</span>' + b.x.p + '</button>'); });
    shell('<div style="font-size:17px;font-weight:900;color:#0c4a6e">🗺 日本地図 <span style="font-size:13px">' + n + ' / 47県</span></div><div style="font-size:11.5px;color:#475569;margin:2px 0 6px">1県を 1マスで ならべた 地図（形と 大きさは 本当と ちがうよ）</div>' +
      '<svg viewBox="0 0 340 220" width="100%" style="background:#f8fafc;border-radius:14px" xmlns="http://www.w3.org/2000/svg">' + g + '</svg>' +
      (got.length ? '<div style="font-size:13px;font-weight:900;margin:8px 0 4px">あつめた 旅カード</div><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">' + got.join("") + '</div>' : '') +
      '<button type="button" data-tb="' + (on() ? "main" : "close") + '" style="' + MAIN + '">' + (on() ? "ビンゴに もどる" : "とじる") + '</button>');
  }
  function act(a, v) {
    var u = cur(); ui = ui || {};
    if (a === "close") return close(); if (a === "map") { ui.more = 0; return mapView(); } if (a === "main") { ui.more = 0; ui.card = null; return main(); }
    if (a === "card") { var s = v.split(":"); ui.more = 0; return cardView(REG[s[0]].cells[+s[1]], s[0]); }
    if (a === "more" && ui.card) { ui.more = 1; log("もっと 知りたい：" + REG[ui.card[0]].cells[ui.card[1]].p); return cardView(REG[ui.card[0]].cells[ui.card[1]], ui.card[0]); }
    if (a === "trap" && ui.card) {
      var x = REG[ui.card[0]].cells[ui.card[1]], c = T().c[ui.card[0]]; if (c.st[x.p] !== 2 || c.tw[x.p] === today()) return;
      var ok = Number(v) === x.w[1]; if (ok) c.st[x.p] = 3; else c.tw[x.p] = today(); log("🎩 ワナ" + (ok ? "⭕ ★3" : "❌") + "：" + x.p); save(); return cardView(x, ui.card[0]);
    }
    if (!u) return;
    if (a === "spin") return spin();
    if (a === "cell") { var y = u.r.cells[+v]; if (u.c.o[y.p]) { ui.more = 0; return cardView(y, u.id); } if (canOpen(u, y)) { ui.sel = null; return quizView(u, y); } ui.sel = +v; main(); var f = document.getElementById("tabi-info"); if (f && f.scrollIntoView) f.scrollIntoView({ block: "nearest" }); return; }
    if (ui.q && (a === "pen" || a === "fig" || a === "figstep")) { if (a === "pen") ui.q.pen = 1; else if (a === "fig") ui.q.fig = 1; else ui.q.n++; return quizDraw(u, u.r.cells[ui.q.i]); }
    if (a === "ans") return answer(+v);
    if (a === "nextq") { var nx = u.r.cells[+v]; return canOpen(u, nx) ? quizView(u, nx) : main(); }
  }
  window.openTabiBingo = function () { if (!sd() || off()) return; ui = {}; if (on()) main(); else mapView(); };

  /* ---------------- 入口：シール帳・ホームの 1行・クリアの メッセージ ---------------- */
  function ready(u) { return u.r.cells.filter(function (x) { return canOpen(u, x); }); }
  function line(u) {
    if (!u.c.dest) return "旅の 目的地を 決めよう";
    var r = ready(u); if (r.length) return r.slice(0, 2).map(function (x) { return x.p; }).join("・") + "へ 行けるよ！";
    return u.c.clr ? u.r.n + "地方 クリア！" : nOpen(u.c) + " / 9県";
  }
  window.tabiBingoOn = on;
  window.tabiBingoClearLine = function () { var u = cur(); if (!u || !u.c.dest) return ""; sync(); var r = ready(u); if (!r.length || leftToday() !== 1 || nOpen(u.c) < 2 || u.c.nt === today()) return ""; u.c.nt = today(); return "🗾 日本一周ビンゴで、もう 1県 行けるように なったよ！"; };
  window.tabiBingoBox = function () {
    var u = cur(); if (!u) return ""; sync();
    return '<button type="button" onclick="window.openTabiBingo()" style="' + BTN + 'display:block;width:100%;text-align:left;margin-top:10px;padding:12px;background:linear-gradient(135deg,#e0f2fe,#fef3c7);border:2px solid #38bdf8;color:#0c4a6e"><span style="font-size:15px">🗾 日本一周ビンゴ</span><br><span style="font-size:13px">' + line(u) + '</span></button>';
  };
  function homeRow() {
    var host = document.getElementById("tutor-plan-card"), el = document.getElementById("tabi-card"), u = cur(); if (!host || !host.parentNode) return;
    if (!u) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "tabi-card"; host.parentNode.insertBefore(el, host.nextSibling); }
    var html = '<button type="button" onclick="window.openTabiBingo()" style="' + BTN + 'display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;margin:8px 0;padding:8px 14px;background:#e0f2fe;border:2px solid #7dd3fc;color:#0c4a6e;font-size:14px"><span>🗾 日本一周ビンゴ</span><span style="font-size:12.5px">' + line(u) + ' ▶</span></button>';
    if (el.getAttribute("data-h") !== html) { el.innerHTML = html; el.setAttribute("data-h", html); }
  }
  function tick() { try { wrapAll(); if (sd() && window.saveDataConfirmedSource) { sync(); homeRow(); } } catch (e) {} }
  var ou = window.updateUI;
  if (typeof ou === "function") window.updateUI = function () { var r = ou.apply(this, arguments); tick(); return r; };
  wrapAll(); setInterval(tick, 5000);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.getElementById("tabi-modal")) close(); });
  window.TABI_REG = REG; window.TABI_PLAN = PLAN;
})();
