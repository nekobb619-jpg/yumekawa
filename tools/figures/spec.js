// 図の割り当て表：単元id → 問題番号（js/quizzes/*.js の配列の何番目か）→ { fig, explain_fig }
// fig は「見て考える」問題だけ（答えが図に出てはいけない）。定義を聞く問題は explain_fig（答えたあとの図）にする。
// 図の種類は js/figures.js を参照。直したら node tools/figures/build-figure-map.js で js/figure-map.js を作り直す。
const shp = (k, cap, extra) => Object.assign({ t: "shape", k, cap }, extra || {});
const ln = (k, cap, extra) => Object.assign({ t: "lines", k, cap }, extra || {});
const E = (fig) => ({ explain_fig: fig });
const OND = (k, cap) => ({ t: "ondo", k, cap, H: 150 });

const PERP = ln("perp", "垂直：90度（直角）で 交わる");
const PARA = ln("parallel", "平行：どこまで のばしても 交わらない");
const PERP2 = ln("perp2", "1本の 直線に 垂直な 2本は、平行");
const RECT_SIDE = shp("rect", "となりあう 辺は 垂直（直角）");
const RECT_OPP = shp("rect_par", "向かい合う 辺は 平行");

const TRAP = shp("trapezoid", "台形：1組の 辺が 平行");
const PARAG = shp("parallelogram", "平行四辺形：2組の 辺が 平行");
const RHOM = shp("rhombus", "ひし形：4つの 辺が 同じ 長さ");
const RECT = shp("rect", "長方形：4つの 角が 直角");
const SQ = shp("square", "正方形：4つの 角が 直角 ＋ 4辺が 同じ");

const D = (k, cap, diag) => shp(k, cap, { diag: diag === undefined ? true : diag, marks: false });

const EQ = shp("eq_tri", "正三角形：3つの 辺が 同じ 長さ");
const EQ60 = shp("eq_tri", "正三角形の 角は どれも 60°", { angleLabels: ["60°", "60°", "60°"], arcs: false });
const ISO = shp("iso_tri", "二等辺三角形：2つの 辺が 同じ 長さ");
const RT = shp("right_tri", "直角三角形：1つの 角が 直角（90°）");

const ang = (deg, cap, extra) => Object.assign({ t: "angle2", deg, cap }, extra || {});
const KINDS3 = { t: "row", items: [ang(50, null, { cap: "鋭角（90°より小さい）" }), ang(90, null, { cap: "直角（90°）" }), ang(130, null, { cap: "鈍角（90°〜180°）" })] };
const tri = (a, b, labels, cap) => ({ t: "tri", a, b, labels, cap });
const TRI180 = tri(70, 50, { A: "70°", B: "50°", C: "60°" }, "70°＋50°＋60°＝180°（どんな三角形でも 180°）");
const SPLIT4 = { t: "polysplit", n: 4, cap: "三角形 2つ → 180°×2＝360°" };
const D2 = (k, cap) => Object.assign(D(k, null), { cap });
const TEMP = { xs: ["9", "10", "11", "12", "13", "14", "15"], ys: [16, 18, 21, 23, 24, 22, 20], ymin: 15, ymax: 25, xl: "（時）", yl: "（度）", wave: true };
const G = (extra, cap) => Object.assign({ t: "graph", cap }, TEMP, extra || {});
const fr = (d, n, cap, extra) => Object.assign({ t: "frac", d, n, cap }, extra || {});

const cir = (o, cap) => Object.assign({ t: "circuit", cap }, o);
const MOTOR_DIR = { t: "row", cap: "電池の 向きを 逆に → モーターも 逆に 回る", items: [cir({ load: "motor", dir: "cw", cap: "もとの 向き" }), cir({ load: "motor", dir: "ccw", flip: true, cap: "電池を 逆に" })] };
const PAR_SAME = { t: "row", cap: "並列つなぎ：明るさは 1この ときと 同じ", items: [cir({ cap: "電池 1こ" }), cir({ bat: "parallel", cap: "並列つなぎ" })] };
const SER_MOTOR = { t: "row", items: [cir({ bat: "series", load: "motor", dir: "cw", speed: "速い！", cap: "直列：速く 回る" }), cir({ bat: "parallel", load: "motor", dir: "cw", cap: "並列：1こと 同じ" })] };
const sky = (o, cap) => Object.assign({ t: "skypath", cap }, o);
const MOON_PATH = sky({ night: true, marks: [{ u: 0.1 }, { u: 0.5 }, { u: 0.9 }] }, "東から のぼり、南を 通って、西へ しずむ");
const SUMMER = { t: "stars", k: "summer", cap: "夏の大三角：デネブ・ベガ・アルタイル" };
const REFLECT = { t: "sunmoon", mode: "reflect", cap: "月は 太陽の 光を はね返して 光る" };
const STATES = { t: "states", cap: "水は 温度で すがたが 変わる" };
const BOIL = { t: "boil", cap: "あわは 水じょう気、湯気は 水のつぶ" };
const EVAP = { t: "evap", cap: "水は 水じょう気に なって 空気中へ 出ていく" };
const CUP = { t: "cup", cap: "空気中の 水じょう気が 冷やされて 水てきに" };

const SYR = (fill, cap) => ({ t: "syringe", fill, cap });
const AIRGUN = { t: "airgun", cap: "空気でっぽう" };
const CONV = { t: "convection", cap: "対流：あたたまった 水が 上へ、つめたい 水が 下へ" };
const ROOM = { t: "convection", room: true, cap: "あたたかい 空気は 部屋の 上の ほうに 集まる" };
const ROD = { t: "rod", cap: "金属：熱した ところから 順々に 伝わる" };
const MET_VS = { t: "row", cap: "金属は 熱が 順々に、水は 動いて 全体が あたたまる", items: [{ t: "rod", cap: "金属" }, { t: "convection", cap: "水" }] };
const SOIL = { t: "soil", cap: "つぶが 大きいほど 水が しみこみやすい" };
const PUD = { t: "puddles", cap: "水は じょう発して 空気中へ" };
const SLOPE = { t: "slope", cap: "雨水は 高い ところから 低い ところへ" };
const MAG = (k, cap) => ({ t: "magnets", k, cap });
const ARM_B = { t: "arm", bent: true, cap: "うでを 曲げる：内側が ちぢむ" };
const ARM_S = { t: "arm", bent: false, cap: "うでを のばす：外側が ちぢむ" };
const ARMS = { t: "row", cap: "筋肉は ちぢんで 骨を 引っぱる", items: [{ t: "arm", bent: true, cap: "曲げる" }, { t: "arm", bent: false, cap: "のばす" }] };

const SYMS = (items, cap, extra) => Object.assign({ t: "mapsym", items, cap }, extra || {});
const DIR = (hl, cap) => ({ t: "mapdir", hl, cap });
const WATER_NODES = [{ label: "川・ダム" }, { label: "浄水場", sub: "きれいにする" }, { label: "配水池", sub: "ためて 送る" }, { label: "下水処理場", sub: "よごれを とる" }, { label: "家・学校", sub: "使う" }, { label: "川・海", sub: "もどす" }];
// 折り返しの 2行目は 右→左に ならぶので、表示が「家・学校 → 下水処理場 → 川・海」の 順に なるように 並べる
const WATER = (hlLabel, cap) => { const order = [0, 1, 2, 4, 3, 5]; const nodes = order.map((i) => WATER_NODES[i]); return { t: "flow", nodes, hl: nodes.findIndex((n) => n.label === hlLabel), cap }; };
const JOSUI = (hlLabel, cap) => { const nodes = [{ label: "川の 水" }, { label: "沈殿池", sub: "どろを しずめる" }, { label: "ろ過池", sub: "すなで こす" }, { label: "塩素で 消毒", sub: "ばい菌を へらす" }, { label: "配水池" }, { label: "じゃ口へ", sub: "配水管で" }]; return { t: "flow", nodes, hl: nodes.findIndex((n) => n.label === hlLabel), cap }; };
const GOMI = (hlLabel, cap) => { const nodes = [{ label: "家庭", sub: "分別して 出す" }, { label: "収集車" }, { label: "清掃工場", sub: "熱で 発電" }, { label: "うめ立て地", sub: "灰を うめる" }]; return { t: "flow", nodes, hl: nodes.findIndex((n) => n.label === hlLabel), cap }; };
const R3 = (hl, cap) => ({ t: "threeR", hl, cap });

const TL = (w, h, cap, unit) => ({ t: "tiles", w, h, cap, unit });
const NL = (from, to, step, major, marks, cap, extra) => Object.assign({ t: "numline", from, to, step, major, marks, cap }, extra || {});
const PV = (n, hl, note, cap, note2) => ({ t: "placevalue", n, hl, note, note2, cap });
const CC = (a, op, b, ans, cap) => ({ t: "colcalc", a, op, b, ans, cap });

// ★2026-10-03追加：日本地図（js/figures-japan.js）と 国語（js/figures-kokugo.js）
const JP = (o, cap) => Object.assign({ t: "japan", cap }, o);
const INL = ["栃木", "群馬", "埼玉", "山梨", "長野", "岐阜", "滋賀", "奈良"];
const kenName = (p) => p === "北海道" ? p : p === "東京" ? "東京都" : (p === "大阪" || p === "京都") ? p + "府" : p + "県";
// 県庁所在地：問題の 図は「県の 場所」だけ（答えの 市は 出さない）、解説の 図に 市の 名前
const KEN = (p, city, cap) => ({ fig: JP({ hl: [p], box: [kenName(p) + "は ここ"] }), explain_fig: JP({ hl: [p], box: [kenName(p) + (p === "北海道" ? "の 道庁所在地" : "の 県庁所在地"), "→ " + city] }, cap) });
const TDFK = (cap) => JP({ mode: "todofuken" }, cap);
const TERR = (hl, cap) => ({ t: "terrain", hl, cap });
const KO = (hl, cap, extra) => Object.assign({ t: "kosoado", hl, cap }, extra || {});
const LG = (k, a, b, cap, extra) => Object.assign({ t: "logic", k, a, b, cap }, extra || {});
const HK = (a, mid, b, cap, extra) => Object.assign({ t: "henka", a, mid, b, cap }, extra || {});
const CJ = (hl, cap) => ({ t: "conj", hl, cap });
const KK = (words, cap, extra) => Object.assign({ t: "kakari", words, cap }, extra || {});
const INU = [{ w: "大きな", r: "m", to: 1 }, { w: "犬が", r: "s" }, { w: "元気に", r: "m", to: 3 }, { w: "走る", r: "p" }];

const AI = (o, cap) => Object.assign({ t: "aichi", cap }, o);


// ★2026-10-03追加：比べて わかる 図（季節と 生き物・昔と 今）
const SEA = (rows, hl, cap) => ({ t: "seasons", rows, hl, cap, H: 32 + rows.length * 58 });
const OW = (hl, cap, items) => ({ t: "overwinter", hl, cap, items });
const MK = (k, hl, cap) => ({ t: "mukashi", k, hl, cap, H: 150 });
const TAMAGAWA = { t: "flow", nodes: [{ label: "多摩川（羽村）", sub: "水を 取り入れる" }, { label: "玉川上水", sub: "約43kmの 水路" }, { label: "江戸の まち", sub: "飲み水に" }], hl: 2, H: 64, cap: "多摩川の 水を 江戸の まちへ" };
const UKETSUGI = { t: "flow", nodes: [{ label: "先人が はじめる" }, { label: "保存会で", sub: "教え合う" }, { label: "記録・映像に", sub: "のこす" }, { label: "子どもも 練習", sub: "次の 人へ" }], H: 124, cap: "地域の 人が 受けつぐから 今も 続く" };
const FT = (o, cap) => Object.assign({ t: "fairtest", cap, H: 92 + (o.conds || [1, 2, 3, 4]).length * 17 }, o);
const FL = (k, cap, extra) => Object.assign({ t: "flood", k, cap }, extra || {});
const KARISHO = (hl, cap) => ({ t: "flow", nodes: [{ label: "何十と みる", sub: "わる数を 四捨五入" }, { label: "仮の商を 立てる" }, { label: "かけて ひく" }, { label: "ひけない", sub: "→ 1 小さく" }, { label: "あまりが 大きい", sub: "→ 1 大きく" }, { label: "あまりが 小さい", sub: "→ 決まり" }], hl, H: 124, cap });
const ST = (lines, cap, extra) => Object.assign({ t: "steps", lines, cap }, extra || {});
const CI = (mode, o, cap) => Object.assign({ t: "circles", mode, cap }, o || {});
const GY = (extra, cap) => Object.assign({ t: "graph", cap, xs: ["9時", "10時", "11時", "12時", "13時", "14時", "15時", "16時"], ys: [6, 10, 8, 18, 14, 14, 22, 16], ymin: 0, ymax: 30, step: 2, lab: 10, yl: "（人）" }, extra || {});
const GYQ = (extra, cap) => ({ fig: GY(), explain_fig: GY(extra, cap) });
const KC = (k, on, kun, words) => ({ explain_fig: { t: "kanjicard", k, on, kun, words } });
const KIKAI = (hl) => ({ explain_fig: { t: "kanjicmp", yomi: "きかい", hl, items: [{ w: "機械", m: "動く しくみの ある 道具", ex: "工場の 機械" }, { w: "機会", m: "ちょうど よい とき", ex: "発表の 機会" }], cap: "意味で 使い分ける" } });
const HAKARU = (hl) => ({ explain_fig: { t: "kanjicmp", yomi: "はかる", hl, items: [{ w: "量る", m: "重さ・かさ", ex: "体重を 量る" }, { w: "計る", m: "時間・数", ex: "時間を 計る" }, { w: "測る", m: "長さ・深さ・広さ", ex: "深さを 測る" }], cap: "何を はかるかで 使い分ける" } });

// 「愛知県の 県庁所在地は どこ？」は kenchou01 と aichi01 の 両方に ある（同じ 文・同じ 答え）ので、図を そろえる
const AICHI_KEN = { fig: JP({ hl: ["愛知"], box: ["愛知県は ここ"] }), explain_fig: AI({ hl: ["nagoya"], box: ["県庁所在地", "名古屋市"] }, "名古屋市は 県の 西がわ") };

module.exports = {
  "算数/図形/suichoku_heikou01": {
    0: E(PERP), 2: E(PARA), 4: E(PERP), 5: E(RECT_SIDE), 6: E(PERP2), 7: E(PARA),
    8: E(ln("grid", "ますめの 線は 90度で 交わる（垂直）")),
    9: E(ln("notebook", "けい線どうしは 平行")),
    10: E(ln("notebook", "けい線に 垂直な 2本の たて線は、平行", { vertical: true })),
    11: E(PERP), 12: E(PARA), 13: E(PERP2), 14: E(RECT_OPP), 15: E(RECT_SIDE)
  },
  "算数/図形/shikakukei_bunrui01": {
    0: E(TRAP), 1: E(PARAG), 4: E(RHOM), 5: E(RECT), 6: E(SQ),
    7: E({ t: "row", cap: "どちらも 4つの 角が 直角 → 正方形は 長方形の なかま", items: [shp("square", null, { cap: "正方形" }), shp("rect", null, { cap: "長方形" })] }),
    8: E(RECT),
    10: E({ t: "row", items: [shp("square", null, { cap: "正方形" }), shp("rect", null, { cap: "長方形" }), shp("rhombus", null, { cap: "ひし形" })] }),
    11: E(TRAP), 12: E(PARAG), 13: E(RHOM), 14: E(shp("rhombus", "ひし形：向かい合う 角は 等しい")), 15: E(SQ)
  },
  "算数/図形/taikakusen01": {
    0: E(D("rect", "対角線：となりあわない 頂点を むすぶ 線", "plain")),
    1: E(D("parallelogram", "平行四辺形の 対角線は 真ん中で 二等分")),
    4: E(D("trapezoid", "台形の 対角線は 真ん中で 二等分しない", "plain")),
    5: E(D("square", "正方形：垂直に 交わり、長さも 同じ")),
    6: E(D("trapezoid", "台形の 対角線は 真ん中で 二等分しない", "plain")),
    7: E(D("rect", "長方形：長さが 同じで、真ん中で 二等分")),
    8: E({ t: "row", items: [D("rhombus", null), D("rect", null)].map((x, i) => Object.assign(x, { cap: i ? "長方形：長さが 同じ" : "ひし形：垂直" })) }),
    10: E(D("rect", "長方形：二等分・長さが同じ・垂直ではない")),
    11: E(D("rect", "対角線：向かい合う 頂点を むすぶ 線", "plain")),
    12: E(D("rhombus", "ひし形の 対角線は 垂直に 交わる")),
    13: E(D("rect", "長方形の 対角線は 長さが 等しい")),
    14: E(D("square", "正方形：長さが 等しく、垂直に 交わる")),
    15: E(D("parallelogram", "平行四辺形：真ん中で 二等分"))
  },
  "算数/図形/sankaku_bunrui01": {
    0: E(EQ), 1: E(ISO), 4: E(RT), 5: E(EQ60),
    6: E({ t: "row", cap: "3辺が同じ なら、2辺も 同じ → 二等辺三角形の なかま", items: [shp("eq_tri", null, { cap: "正三角形" }), shp("iso_tri", null, { cap: "二等辺三角形" })] }),
    7: E(shp("right_tri", "●＋▲＝180°−90°＝90°", { angleLabels: ["●", "▲", ""] })),
    8: E(EQ), 9: E(shp("scalene_tri", "3つの 辺の 長さが ぜんぶ ちがう")), 10: E(EQ60),
    11: E(ISO), 12: E(EQ), 13: E(EQ60), 14: E(shp("iso_tri", "等しい 辺の 下の 2つの 角は 等しい")), 15: E(RT)
  },
  "算数/角度/kakudo01": {
    0: E(ang(90, "直角＝90°")), 1: E(ang(180, "まっすぐ（半回転）＝180°")), 2: E(ang(360, "1回転＝360°")),
    5: E(ang(180, "直角 2つ分＝180°", { split: 90 })),
    6: E({ t: "row", items: [ang(30, null, { cap: "30°（鋭角）" }), ang(90, null, { cap: "90°（直角）" })] }),
    7: E(KINDS3), 8: E(KINDS3),
    9: E({ t: "clock", h: 6, cap: "6時：はりは 一直線 → 180°" }),
    10: E(ang(120, "60°＋60°＝120°", { split: 60 })), 12: E(ang(120, "60°＋60°＝120°（鈍角）", { split: 60 })),
    13: E(ang(180, "まっすぐ＝180°")), 14: E(ang(360, "1回転＝360°")),
    16: E({ t: "clock", h: 3, cap: "3時：はりは 直角 → 90°" }),
    17: E({ t: "row", items: [ang(90, null, { cap: "直角（90°）" }), ang(110, null, { cap: "110°" })] })
  },
  "算数/図形/naikaku_wa01": {
    0: E(TRI180), 1: { fig: tri(70, 50, { A: "70°", B: "50°", C: "?" }) }, 3: { fig: tri(80, 60, { A: "80°", B: "60°", C: "?" }) },
    4: E(SPLIT4), 5: E(tri(45, 45, { A: "45°", B: "45°", C: "90°" }, "45°＋45°＋90°＝180°")), 6: E(EQ60),
    7: { fig: tri(100, 35, { A: "100°", B: "35°", C: "?" }) },
    8: E({ t: "polysplit", n: 5, cap: "三角形 3つ → 180°×3＝540°" }), 9: E(SPLIT4),
    10: { fig: { t: "polysplit", n: 6, labels: false, cap: "六角形は 三角形 4つに 分けられる" } },
    11: E(TRI180), 12: { fig: tri(50, 60, { A: "50°", B: "60°", C: "?" }) },
    13: E(shp("right_iso_tri", "直角二等辺三角形：45°・45°・90°", { angleLabels: ["45°", "45°", ""], arcs: false })),
    14: { fig: tri(50, 50, { A: "?", B: "?", C: "80°" }, "二等辺三角形（頂上の角が 80°）") }, 15: E(SPLIT4)
  },
  "算数/図形/nakama_sagashi01": {
    0: E({ t: "row", cap: "どちらも 辺が ぜんぶ 同じ 長さ", items: [shp("eq_tri", null, { cap: "正三角形" }), shp("square", null, { cap: "正方形" })] }),
    1: E({ t: "row", cap: "平行な 辺が あるのは 四角形だけ", items: [shp("trapezoid", null, { cap: "台形" }), shp("parallelogram", null, { cap: "平行四辺形" })] }),
    3: E(RHOM),
    4: E({ t: "row", cap: "どちらも かどが ぜんぶ 直角", items: [shp("square", null, { cap: "正方形" }), shp("rect", null, { cap: "長方形" })] }),
    5: E({ t: "row", cap: "どちらも 長さの 等しい 辺が ある", items: [shp("iso_tri", null, { cap: "二等辺三角形" }), shp("rhombus", null, { cap: "ひし形" })] }),
    7: E(SQ),
    8: E({ t: "row", cap: "どちらも 長さの 等しい 辺が ある", items: [shp("iso_tri", null, { cap: "二等辺三角形" }), shp("square", null, { cap: "正方形" })] }),
    9: E({ t: "row", cap: "台形は 平行な 辺が 1組だけ", items: [shp("parallelogram", null, { cap: "平行四辺形" }), shp("trapezoid", null, { cap: "台形" })] }),
    10: E({ t: "row", cap: "ひし形でも 長方形でも ある → 正方形", items: [shp("rhombus", null, { cap: "ひし形" }), shp("square", null, { cap: "正方形" }), shp("rect", null, { cap: "長方形" })] }),
    11: E({ t: "row", cap: "対角線が 垂直に 交わる", items: [D2("rhombus", "ひし形"), D2("square", "正方形")] }),
    12: E({ t: "row", cap: "対角線の 長さが 等しい", items: [D2("rect", "長方形"), D2("square", "正方形")] }),
    13: E({ t: "row", cap: "3辺が同じ なら 2辺も 同じ", items: [shp("eq_tri", null, { cap: "正三角形" }), shp("iso_tri", null, { cap: "二等辺三角形" })] })
  },
  "算数/グラフ/oresen01": {
    0: E(G({}, "時間とともに 変わる ようすが 1目で わかる")),
    1: E(G({ hi: [1, 3] }, "かたむきが 急 → 急に ふえている")),
    2: E(G({ ys: [16, 18, 22, 22, 22, 21, 19], hi: [2, 4] }, "水平（よこに まっすぐ）→ 変わっていない")),
    3: E(G({}, "気温の 変化 → 折れ線グラフ")),
    6: E(G({}, "たてのじく：気温など 数量")), 7: E(G({}, "よこのじく：時刻・月など 時間")),
    10: { fig: G({ ys: [17, 20, 23, 23, 23, 21, 19] }) },
    11: E(G({ hi: [1, 3] }, "かたむきが いちばん 急 → 変化が いちばん 大きい")),
    12: E(G({ ys: [16, 18, 22, 22, 22, 21, 19], hi: [2, 4] }, "水平 → 変化が ない")),
    13: E(G({}, "気温の 変化 → 折れ線グラフ")),
    14: E(G({}, "〰（波せん）で 0〜15度を 省略")),
    15: E(G({ xs: ["9", "10", "11", "12", "13"], ys: [18, 20, 22, 24, 25], ymin: 15, ymax: 25, vals: [0, 4], unit: "度" }, "25−18＝7度 上がった"))
  },
  "算数/分数/bunsu01": {
    0: E(fr(5, 3, "3/5：1より 小さい → 真分数")),
    1: E({ t: "row", cap: "1と 同じか、1より 大きい → 仮分数", items: [fr(5, 5, null, { cap: "5/5（＝1）" }), fr(3, 7, null, { cap: "7/3" })] }),
    2: E(fr(3, 7, "2と1/3：整数の 2 と 真分数の 1/3")),
    3: E(fr(3, 7, "7/3 → 1が 2こ と 1/3 → 2と1/3")),
    4: E(fr(5, 8, "1と3/5 → 5/5 ＋ 3/5 ＝ 8/5")),
    5: E(fr(7, 5, "2/7 ＋ 3/7 ＝ 5/7（分母は そのまま）", { parts: [2, 3] })),
    6: E(fr(9, 6, "6/9 − 2/9 ＝ 4/9", { minus: 2 })),
    7: E(fr(8, 8, "1 ＝ 8/8 → 8/8 − 3/8 ＝ 5/8", { minus: 3 }))
  },
  "理科/電気/denki01": {
    0: E(cir({}, "わのように 1つの 道で つながると あかりが つく")),
    1: E({ t: "row", cap: "直列つなぎ：1この ときより 明るい", items: [cir({ cap: "電池 1こ" }), cir({ bat: "series", cap: "直列つなぎ" })] }),
    2: E(MOTOR_DIR), 4: E(cir({}, "回路：電気の 通り道（わの 形）")), 5: E(PAR_SAME), 6: E(SER_MOTOR),
    9: E(cir({ bat: "parallel" }, "並列つなぎ：電池が ならんで 道が 枝わかれ")),
    10: E(MOTOR_DIR),
    11: E(cir({ bulbs: { n: 3, mode: "parallel", broken: 1 } }, "並列：1こ 切れても のこりは つく")),
    12: E(SER_MOTOR), 13: E(MOTOR_DIR), 14: E(PAR_SAME),
    15: E({ t: "row", cap: "スイッチで 電流を つないだり 切ったり", items: [cir({ sw: "on", cap: "ON：つく" }), cir({ sw: "off", cap: "OFF：消える" })] }),
    17: E({ t: "row", cap: "直列は 道が 1本 → 1こ 切れると ぜんぶ 消える", items: [cir({ bulbs: { n: 2, mode: "series" }, cap: "直列" }), cir({ bulbs: { n: 2, mode: "series", broken: 1 }, cap: "1こ はずすと…" })] })
  },
  "理科/星/hoshi01": {
    0: E(MOON_PATH), 1: E(Object.assign({}, SUMMER, { cap: "夏の大三角（オリオン座は 冬の 星座）" })), 4: E(REFLECT),
    5: E({ t: "stars", k: "orion", cap: "オリオン座（冬）" }), 6: E({ t: "stars", k: "cassiopeia", cap: "カシオペヤ座（北の 空）" }),
    9: E(sky({ night: true, icon: "star", marks: [{ u: 0.15 }, { u: 0.5 }, { u: 0.85 }] }, "星も 東から 西へ 動いて 見える")),
    10: E(SUMMER), 12: E({ t: "sunmoon", mode: "line", cap: "太陽ー地球ー月 が 一直線 → 満月" }), 13: E(SUMMER),
    14: E(Object.assign({}, SUMMER, { hl: "vega", cap: "ベガ（こと座）＝ おりひめ星" })), 15: E(MOON_PATH), 16: E(REFLECT),
    17: E({ t: "moonshapes", cap: "半月（上弦）から 約1週間で 満月", items: [{ p: "first", label: "半月（上弦）" }, { p: "full", label: "満月", sub: "約1週間後" }] })
  },
  "理科/星/kansatsu01": {
    0: E({ t: "fist" }), 2: E({ t: "compass" }),
    3: E(sky({ icon: "first", marks: [{ u: 0.3, label: "3時" }, { u: 0.45, label: "5時" }] }, "南の ほうへ 動いて、高く なる")),
    4: E(sky({ arrow: false, marks: [{ u: 0.04, icon: "full", label: "満月" }, { u: 0.96, icon: "sun", label: "夕日" }] }, "日の入りの ころ、東から 満月が のぼる")),
    5: E(sky({ night: true, arrow: false, marks: [{ u: 0.5, label: "真夜中" }] }, "真夜中：南の 空高くに 満月")),
    6: E({ t: "starcolor", hl: "アンタレス", cap: "星に よって 色が ちがう" }),
    7: E({ t: "starmove", cap: "ならび方は 同じまま、位置が 西へ 動く" }),
    8: E({ t: "stars", k: "polaris" }),
    10: E(sky({ night: true, marks: [{ u: 0.12, label: "7時 こぶし2こ" }, { u: 0.3, label: "9時 こぶし4こ" }] }, "時刻・方位・高さ を そろえて 書く")),
    12: E({ t: "skydome", date: [2026, 10, 1], hours: [19, 21], cap: "愛知 10/1：午後7時 → 9時で 西へ・低く" }),
    14: E({ t: "skydome", dates: [[2026, 7, 20], [2026, 8, 20], [2026, 10, 1]], hours: [20], cap: "毎日 午後8時：7/20 → 8/20 → 10/1" })
  },
  "理科/水のすがた/sugata01": {
    0: E(BOIL), 1: E(BOIL), 2: E(BOIL), 3: E(EVAP), 4: E(STATES), 5: E(STATES), 6: E(Object.assign({}, STATES, { cap: "温度で すがたが 変わる ＝ 状態変化" })),
    7: E({ t: "freeze", cap: "こおると 体積（かさ）が 少し ふえる" }), 8: E(CUP)
  },
  "理科/水のすがた/sugata02": {
    0: E(EVAP), 2: E(Object.assign({}, EVAP, { cap: "水じょう気は 目に 見えない" })), 3: E(EVAP), 4: E(STATES), 5: E(CUP),
    6: E({ t: "cup", compare: true, cap: "冷えて いる ことが かんけい している" }), 7: E(CUP), 8: E(CUP), 9: E(STATES),
    11: E({ t: "cover", cap: "おおいの 内がわに 水てき → 水は 空気中へ 出ていく" })
  },
  "理科/空気と水/kuki_mizu01": {
    0: E(SYR("air", "空気は おすと ちぢむ")), 1: E(SYR("air", "強く おすほど 手ごたえが 強く なる")), 3: E(AIRGUN), 4: E(AIRGUN),
    5: E(SYR("mix", "ちぢむのは 空気の 部分だけ")), 8: E(SYR("air", "もとに もどろうとする 力＝手ごたえ")),
    10: E(SYR("compare", "空気は ちぢむ、水は ちぢまない")), 11: E(SYR("air", "強く おすほど 手ごたえが 強い")), 12: E(AIRGUN),
    13: E(SYR("air", "空気の 体積は 小さく なる")), 14: E(SYR("water", "水の 体積は 変わらない")), 15: E(AIRGUN),
    16: E(SYR("air", "強く おすほど 手ごたえが 強い")), 17: E(SYR("compare", "空気は ちぢむ、水は ちぢまない"))
  },
  "算数/小数/shosu_shikumi01": {
    0: E(NL(0, 1, 0.1, 1, [{ v: 0.7, label: "0.7" }], "0.1 が 7こ ＝ 0.7")), 1: E(NL(2, 3, 0.1, 1, [{ v: 2.3, label: "2.3" }], "2 と 0.1が 3こ ＝ 2.3")),
    2: E(PV("16", null, "1.6 の 10倍 → 小数点が 右へ 1つ")), 3: E(PV("45", null, "0.45 の 100倍 → 右へ 2つ")), 4: E(PV("0.32", "小数第二位", "3.2 の 1/10 → 左へ 1つ")),
    5: E(PV("0.58", "小数第一位", "5.8 を 10で わる → 0.58")), 6: E(NL(0, 2, 0.1, 1, [{ v: 0.6, label: "0.6" }, { v: 1.8, label: "1.8" }], "0.1 が 18こ ＝ 1.8")),
    7: E(NL(0, 3, 0.1, 1, [{ v: 0.6, label: "0.6" }, { v: 2.4, label: "2.4" }], "2.4 を 4つに 分けると 0.6")), 8: E(NL(0, 10, 1, 1, [{ v: 7.6, label: "7.6" }, { v: 8, label: "8" }], "1.9×4 は 8 に 近い")),
    9: E(PV("6.8", "小数第一位", "68 を 10で わって もどす → 6.8")), 10: E(NL(0, 2, 0.25, 1, [{ v: 1, label: "4本で 1m" }, { v: 2, label: "8本で 2m" }], "0.25 × 8 ＝ 2")),
    11: E(PV("0.35", "小数第二位", "0.01 が 35こ ＝ 0.35"))
  },
  "国語/漢字/imi01": {
    0: E({ t: "kanjicmp", yomi: "生", hl: "生年月日", items: [{"w": "生活", "m": "いきる", "ex": "生き物"}, {"w": "生年月日", "m": "うまれる", "ex": "生まれる"}, {"w": "生野菜", "m": "なま（そのまま）", "ex": "生たまご"}], cap: "「生」の 意味は ことばで かわる" }),
    1: E({ t: "kanjicmp", yomi: "生", hl: "生野菜", items: [{"w": "生活", "m": "いきる", "ex": "生き物"}, {"w": "生年月日", "m": "うまれる", "ex": "生まれる"}, {"w": "生野菜", "m": "なま（そのまま）", "ex": "生たまご"}], cap: "「生」の 意味は ことばで かわる" }),
    2: E({ t: "kanjicmp", yomi: "明", hl: "説明", items: [{"w": "明暗", "m": "あかるい", "ex": "明るい"}, {"w": "説明", "m": "はっきり", "ex": "明記"}, {"w": "明日", "m": "次の", "ex": "明くる朝"}], cap: "「明」の 意味は ことばで かわる" }),
    3: E({ t: "kanjicmp", yomi: "明", hl: "明日", items: [{"w": "明暗", "m": "あかるい", "ex": "明るい"}, {"w": "説明", "m": "はっきり", "ex": "明記"}, {"w": "明日", "m": "次の", "ex": "明くる朝"}], cap: "「明」の 意味は ことばで かわる" }),
    4: E({ t: "kanjicmp", yomi: "手", hl: "運転手", items: [{"w": "手首", "m": "体の 手", "ex": "手ぶくろ"}, {"w": "運転手", "m": "する 人", "ex": "歌手"}, {"w": "上手", "m": "やり方・うでまえ", "ex": "手順"}], cap: "「手」の 意味は ことばで かわる" }),
    5: E({ t: "kanjicmp", yomi: "手", hl: "上手", items: [{"w": "手首", "m": "体の 手", "ex": "手ぶくろ"}, {"w": "運転手", "m": "する 人", "ex": "歌手"}, {"w": "上手", "m": "やり方・うでまえ", "ex": "手順"}], cap: "「手」の 意味は ことばで かわる" }),
    6: E({ t: "kanjicmp", yomi: "長", hl: "校長", items: [{"w": "長方形", "m": "ながい", "ex": "長さ"}, {"w": "校長", "m": "かしら（いちばん 上の 人）", "ex": "社長"}, {"w": "成長", "m": "そだつ・のびる", "ex": "生長"}], cap: "「長」の 意味は ことばで かわる" }),
    7: E({ t: "kanjicmp", yomi: "長", hl: "成長", items: [{"w": "長方形", "m": "ながい", "ex": "長さ"}, {"w": "校長", "m": "かしら（いちばん 上の 人）", "ex": "社長"}, {"w": "成長", "m": "そだつ・のびる", "ex": "生長"}], cap: "「長」の 意味は ことばで かわる" }),
    8: E({ t: "kanjicmp", yomi: "重", hl: "重要", items: [{"w": "体重", "m": "おもい", "ex": "重量"}, {"w": "二重", "m": "かさなる", "ex": "重ね着"}, {"w": "重要", "m": "大切", "ex": "重大"}], cap: "「重」の 意味は ことばで かわる" }),
    9: E({ t: "kanjicmp", yomi: "重", hl: "二重", items: [{"w": "体重", "m": "おもい", "ex": "重量"}, {"w": "二重", "m": "かさなる", "ex": "重ね着"}, {"w": "重要", "m": "大切", "ex": "重大"}], cap: "「重」の 意味は ことばで かわる" }),
    10: E({ t: "kanjicmp", yomi: "上", hl: "上達", items: [{"w": "屋上", "m": "うえ", "ex": "上空"}, {"w": "上陸", "m": "あがる・のぼる", "ex": "上り坂"}, {"w": "上達", "m": "よく なる", "ex": "向上"}], cap: "「上」の 意味は ことばで かわる" }),
    11: E({ t: "kanjicmp", yomi: "上", hl: "上陸", items: [{"w": "屋上", "m": "うえ", "ex": "上空"}, {"w": "上陸", "m": "あがる・のぼる", "ex": "上り坂"}, {"w": "上達", "m": "よく なる", "ex": "向上"}], cap: "「上」の 意味は ことばで かわる" })
  },
  // ★2026-11-08 ものの温度と体積（js/figures-science.js の ondo）
  "理科/温度と体積/ondo_taiseki01": {
    0: E(OND("air", "あたためると ふくらむ・冷やすと へこむ")), 1: E(OND("air", "冷やすと 空気の 体積は 小さく なる")), 2: E(OND("air", "お湯 → まくが ふくらむ")),
    3: E(OND("air", "中の 空気が ふくらんで もとに もどる")), 4: E(OND("water", "水も あたためると 体積が ふえる")), 5: E(OND("compare", "空気 ＞ 水 ＞ 金ぞく")),
    6: E(OND("metal", "熱すると 金ぞくの 体積が 少し ふえる")), 7: E(OND("rail", "レールの すき間"))
  },
  "理科/温度と体積/ondo_taiseki02": {
    0: E(OND("air", "あたためると まくが ふくらむ")), 1: E(OND("air", "氷水 → まくが へこむ")), 2: E(OND("water", "お湯 → 水面が 上がる")), 3: E(OND("compare", "空気 ＞ 水 ＞ 金ぞく")),
    4: E(OND("metal", "冷ますと もとの 大きさに もどる")), 5: E(OND("metal", "金ぞくは あたためると 少し 大きく なる")), 6: E(OND("air", "あたたまった 空気は 体積が ふえる")),
    7: E(OND("air", "冷えた 空気は 体積が へる")), 8: E(OND("compare", "小さい じゅん：金ぞく → 水 → 空気")), 9: E(OND("water", "温度計の 液も 同じ しくみ")),
    10: E(OND("air", "変えるのは 温度だけ")), 11: E(OND("rail", "夏は のびて すき間が せまい"))
  },
  "理科/あたたまり方/atatamari01": {
    0: E({ t: "plate", at: "corner", cap: "金属の 板：熱した かどから 順々に" }), 1: E({ t: "rod", at: "center", cap: "まん中から 両はしへ 順々に" }),
    3: E(CONV), 4: E(ROOM), 5: E(MET_VS), 6: E(Object.assign({}, CONV, { cap: "あたたまった お湯は 上に 集まる" })),
    8: E(CONV), 9: E(ROD), 10: E(CONV), 11: E(ROOM), 12: E(MET_VS), 13: E(ROD),
    14: E({ t: "plate", at: "center", cap: "中央から 円のように 広がる" }), 15: E(CONV),
    16: E({ t: "convection", room: true, ac: true, cap: "温風は 下向き → 上に のぼって 部屋全体が あたたまる" }),
    17: E({ t: "row", cap: "水と 空気は 対流で あたたまる", items: [{ t: "convection", cap: "水" }, { t: "convection", room: true, cap: "空気" }] })
  },
  "理科/雨水/amamizu01": {
    0: E(SLOPE), 2: E(SOIL), 3: E(SOIL), 4: E(PUD), 7: E({ t: "puddles", cap: "日なたの ほうが 早く じょう発する" }), 9: E(PUD),
    10: E({ t: "puddles", cap: "日なた ＋ つぶの 大きい ジャリ → 早く 消える" }), 11: E(SLOPE),
    12: E({ t: "soil", cap: "つぶが 大きい すなの ほうが 土より しみこみやすい" }), 13: E(SOIL),
    14: E({ t: "slope", steep: true, cap: "かたむきが 急 → 流れが 速い" })
  },
  "理科/磁石/jishaku301": {
    1: E(MAG("repel", "同じ 極どうし → しりぞけあう")), 2: E(MAG("attract", "ちがう 極どうし → ひきあう")),
    9: E({ t: "compass", cap: "N極（色の ついた 先）は 北を さす" }), 11: E(MAG("split", "割っても 2本の 磁石に なる")),
    12: E(MAG("both", "ちがう極は ひきあい、同じ極は しりぞけあう")), 13: E(MAG("repel", "同じ 極どうし → しりぞけあう")),
    14: E(MAG("attract", "ちがう 極どうし → ひきあう")), 16: E({ t: "compass", cap: "N極（赤い 針）は 北を さす" })
  },
  "理科/体/karada01": {
    0: E(Object.assign({}, ARM_B, { cap: "関節：骨と 骨の つなぎ目で 曲げのばし できる" })), 1: E(ARMS), 3: E(ARM_S),
    6: E(Object.assign({}, ARM_B, { cap: "筋肉は 関節を またいで となりの 骨に つく" })), 9: E(ARM_B), 10: E(ARMS),
    12: E(ARM_B), 13: E(ARM_B), 14: E(ARM_S), 15: E(ARMS)
  },
  "社会/まち探検/machi301": {
    0: E(DIR("北", "地図は ふつう 上が 北")), 1: E(SYMS(["school"], "「文」＝ 学校", { hl: "school" })),
    2: E(SYMS(["koban", "police"], "❌だけ ＝ 交番、⭕の中に❌ ＝ 警察署", { hl: "police" })),
    3: E(SYMS(["post"], "⭕の中に〒 ＝ 郵便局", { hl: "post" })), 6: E(DIR("東", "太陽は 東から のぼる")),
    7: E(SYMS(["fire"], "むかしの 消防の 道具（さすまた）の 形", { hl: "fire" })), 9: E(DIR("東", "上が 北 → 右が 東")),
    10: E(SYMS(["rice"], "稲を かり取った あとの 切り株の 形", { hl: "rice" })), 12: E(DIR("東", "上が北・下が南・右が東・左が西")),
    13: E(DIR("西", "上が 北 → 左が 西")), 14: E(SYMS(["school"], "「文」＝ 学校", { hl: "school" })),
    15: E(SYMS(["cityhall"], "◎ ＝ 市役所", { hl: "cityhall" })), 16: E(SYMS(["koban", "police"], "❌だけ ＝ 交番、⭕の中に❌ ＝ 警察署", { hl: "koban" })),
    17: E(DIR("北", "地図は ふつう 上が 北")), 18: E(DIR("北東", "北と 東の 間 ＝ 北東"))
  },
  "社会/水道/josuijo01": {
    0: E(WATER("浄水場", "じゃ口の 水は 浄水場から")), 1: E(WATER("浄水場", "浄水場で 飲める 水に")),
    2: E(JOSUI("沈殿池", "浄水場の しくみ")), 3: E(WATER("配水池", "配水池に ためて まちへ 送る")),
    4: E(WATER("下水処理場", "使った 水は 下水処理場で きれいに")), 9: E(WATER("浄水場", "浄水場（じょうすいじょう）")),
    10: E(WATER("川・ダム", "ダムに 水を ためて おく")), 11: E(JOSUI("塩素で 消毒", "塩素で 消毒して 安全な 水に")),
    12: E(WATER("下水処理場", "下水処理場が ないと よごれた 水が 川・海へ")), 13: E(WATER("浄水場", "浄水場で 水道水を つくる")),
    14: E(JOSUI("沈殿池", "沈殿池で どろや ごみを しずめる")), 15: E(JOSUI("塩素で 消毒", "塩素で ばい菌を 消毒")),
    16: E(JOSUI("じゃ口へ", "配水管で 家の じゃ口まで")), 17: E(WATER("下水処理場", "使った 水は 下水処理場へ"))
  },
  "社会/ごみ/gomi01": {
    1: E(R3("recycle", "リサイクル：作りかえて また 使う")), 5: E(R3(null, "3R ＝ リデュース・リユース・リサイクル")),
    8: E(GOMI("うめ立て地", "うめ立て地には かぎりが ある")), 9: E(R3(null, "3R ＝ へらす・くり返し使う・作りかえる")),
    10: E(R3("recycle", "牛乳パック → 古紙として リサイクル")), 11: E(R3(null, "3R ＝ リデュース・リユース・リサイクル")),
    12: E(R3("recycle", "原料に もどして 新しい 製品に ＝ リサイクル")), 13: E(GOMI("清掃工場", "燃やした 熱で 発電・温水プール")),
    14: E(GOMI("うめ立て地", "燃やした あとの 灰は うめ立て地へ")), 15: E(R3("reduce", "マイバッグ ＝ ごみを へらす（リデュース）"))
  },
  "社会/地図/nairiku01": {
    0: E({ t: "inland", cap: "内陸県：海に 面して いない 県" }), 4: E({ t: "inland", cap: "内陸県：海に 面して いない 県" }),
    10: E({ t: "inland", cap: "内陸県の まわりは となりの 県（陸）" })
  },
  "社会/防災/bousai01": {
    0: E({ t: "phones", cap: "119番：火事・急病 ／ 110番：事件・事故" }), 1: E({ t: "phones", cap: "119番：火事・急病 ／ 110番：事件・事故" }),
    7: E({ t: "jijo", hl: "共助", cap: "近所どうしで 助け合う ＝ 共助" })
  },
  "算数/面積/menseki_1": {
    0: E(TL(3, 4, "よこ3 × たて4 ＝ 12こ")), 1: E(TL(2, 6, "12 ÷ よこ2 ＝ たて6")), 2: E(TL(1, 12, "12 ÷ 1 ＝ 12")),
    4: E(TL(5, 3, "よこ5 × たて3 ＝ 15こ")), 5: E(TL(5, 4, "20 ÷ たて4 ＝ よこ5")), 6: E(TL(2, 9, "18 ÷ 2 ＝ 9")),
    7: E({ t: "row", cap: "4×6＝24、8×3＝24 → 同じ 大きさ", items: [TL(4, 6, null), TL(8, 3, null)].map((x, i) => Object.assign(x, { cap: i ? "B：8×3" : "A：4×6" })) }),
    9: E(TL(6, 2, "6 × 2 ＝ 12こ")), 10: E(TL(5, 3, "15 ÷ 5 ＝ 3")), 11: E(TL(4, 4, "16 ÷ 4 ＝ 4")),
    12: E(TL(9, 6, "たて6 × よこ9 ＝ 54㎠（1㎠ が 54こ）", "cm")), 13: E(TL(7, 7, "7 × 7 ＝ 49㎠", "cm")),
    14: E(TL(6, 6, "6 × 6 ＝ 36 → 一辺 6cm", "cm")), 15: E(TL(8, 5, "40 ÷ たて5 ＝ よこ8", "cm")),
    16: E(TL(5, 5, "まわり20 ÷ 4 ＝ 一辺5 → 5×5＝25㎠", "cm"))
  },
  "算数/小数/shosu01": {
    0: E(NL(0, 1, 0.1, 1, [{ v: 0.1, label: "0.1" }], "1を 10等分した 1つ分 ＝ 0.1")),
    1: E(PV("0.34", "小数第二位", "0.01 が 34こ ＝ 0.34")), 4: E(CC("3", "−", "1.2", "1.8", "3 を 3.0 と 考えて ひく")),
    5: E(NL(0, 1, 0.1, 1, [{ v: 0.7, label: "0.7" }], "0.1 が 7こ ＝ 0.7")), 6: E(NL(2, 3, 0.1, 1, [{ v: 2.6, label: "2.6" }], "2 は 0.1が20こ、あと 6こ → 26こ")),
    7: E(PV("1.45", "小数第二位", "小数第二位は 5")), 8: E(CC("3.7", "＋", "2.6", "6.3", "くり上がりに 気をつけて")),
    9: E(NL(0, 1, 0.1, 1, [{ v: 0.7, label: "0.7 ＝ 0.70" }], "同じ ところ → 同じ 大きさ")),
    11: E(NL(0, 0.1, 0.01, 0.1, [{ v: 0.01, label: "0.01" }], "0.1 を 10等分 → 0.01")), 12: E(PV("0.35", "小数第二位", "0.01 が 35こ ＝ 0.35")),
    13: E(CC("2.45", "＋", "1.3", "3.75", "1.3 は 1.30 と 考える")), 14: E(CC("5", "−", "1.6", "3.4", "5 を 5.0 と 考えて ひく")),
    15: E(PV("4.82", "小数第一位", "8 は 小数第一位（1/10の位）")), 16: E(NL(0, 0.01, 0.001, 0.01, [{ v: 0.001, label: "0.001" }], "0.01 を 10等分 → 0.001")),
    17: E(PV("0.246", "小数第三位", "小数第三位は 6")), 18: E(PV("0.123", null, "0.001 が 123こ ＝ 0.123")),
    20: E(CC("0.125", "＋", "0.003", "0.128", "位を そろえて たす")), 21: E(CC("0.5", "−", "0.008", "0.492", "0.5 を 0.500 と 考えて ひく")),
    22: E(PV("0.307", null, "第一位3・第二位0・第三位7")), 23: E(PV("0.259", null, "0.1が2こ・0.01が5こ・0.001が9こ"))
  },
  "算数/大きな数/ookazu01": {
    0: E(PV("100000", "十万", "一万 × 10 ＝ 十万")), 1: E(PV("100000000", "一億", "千万 × 10 ＝ 一億")),
    2: E(PV("100000000", "一億", "一億は 0が 8こ")), 4: E(PV("100000000", "一億", "一億 ＝ 千万 × 10")),
    5: E(PV("10000000", "千万", "百万 × 10 ＝ 一千万")), 7: E(PV("32000000", null, "三千二百万 ＝ 32000000", null, "万の 4けたの 区切りで 読もう")),
    9: E(PV("52370000", null, "五千二百三十七万")), 11: E(PV("3456789", "一万", "万の位は 5")),
    13: E(PV("100000000", "一億", "1000万 × 10 ＝ 1億")), 17: E(PV("100000000", "一億", "0が 8こ ＝ 1億"))
  },
  "算数/がい数/gaisu01": {
    2: E(NL(2000, 3000, 100, 500, [{ v: 2480, label: "2480" }], "2500より 小さい → 2000", { mid: 2500 })),
    3: E(NL(7000, 8000, 100, 500, [{ v: 7820, label: "7820" }], "7500より 大きい → 8000", { mid: 7500 })),
    4: E(NL(8500, 8700, 10, 50, [{ v: 8620, label: "8620" }], "8650より 小さい → 8600", { mid: 8650 })),
    5: E(NL(2000, 4000, 100, 500, [{ v: 3000, label: "3000" }], "2500 以上 3500 未満 → 3000", { range: [2500, 3500] })),
    8: E(NL(40000, 50000, 1000, 5000, [{ v: 46812, label: "46812" }], "45000より 大きい → 50000", { mid: 45000 })),
    9: E(NL(3000, 4000, 100, 500, [{ v: 3570, label: "3570" }], "3500 いじょう → 4000", { mid: 3500 })),
    12: E(NL(70, 90, 1, 5, [{ v: 84, label: "84" }], "75 以上 85 未満 → 80", { range: [75, 85] }))
  },
  /* ---------------- ★2026-10-16 情報（プログラミング・情報モラル）・My探究 ---------------- */
  "探究/プログラミング/prog01": {
    1: E({ t: "prog", k: "seq", cap: "順次：上から 順番に 1つずつ 実行" }),
    2: E({ t: "prog", k: "if", cap: "条件分岐：条件で 行動を かえる" }),
    3: E({ t: "prog", k: "loop", n: 5, cap: "くりかえし：「前へ1歩」を 5回" }),
    5: { fig: { t: "grid", c: 5, r: 4, start: [0, 0], goal: [3, 2], cap: "S から G へ：右に 3マス、上に 2マス" }, explain_fig: { t: "grid", c: 5, r: 4, start: [0, 0], goal: [3, 2], path: true, cap: "右へ 3回 ➔ 上へ 2回" } },
    7: E({ t: "prog", k: "loop", n: 5, items: ["2マス 進む"], cap: "2マス × 5回 ＝ 10マス（命令が 少ない）" })
  },
  "探究/プログラミング/prog02": {
    0: E({ t: "prog", k: "seq", cap: "順次：書いた 順番に 実行" }),
    1: E({ t: "prog", k: "loop", n: 3, items: ["同じ 命令"], cap: "くりかえし（反復）" }),
    2: E({ t: "prog", k: "if", items: ["かさを 持つ", "持たない"], cap: "条件分岐：そうでなければ…" }),
    7: E({ t: "flow", nodes: [{ label: "① 歯ブラシ", sub: "を 持つ" }, { label: "④ 歯みがき粉", sub: "を つける" }, { label: "③ 歯を みがく" }, { label: "② 口を すすぐ" }], cap: "① → ④ → ③ → ② の 順" }),
    8: E({ t: "prog", k: "if", cond: "信号は 青？", items: ["わたる", "止まる"], cap: "黄色は？ 決めて いないと まちがった 動きに なる" }),
    10: E({ t: "prog", k: "loop", n: 10, items: ["同じ 作業"], cap: "くりかえしを 使うと 命令が 短く なる" })
  },
  "探究/情報/net_ethics01": {
    0: E({ t: "okng", okLabel: "よい パスワード", ngLabel: "あぶない", ok: ["長い", "英字・数字・記号を まぜる", "人に 教えない"], ng: ["1234 や 0000", "名前 や たんじょう日", "友だちに 教える"], cap: "長くて 予想されにくい ものに" }),
    1: E({ t: "okng", ok: ["すきな 本の 感想", "作った 作品（家の 人と 相談）"], ng: ["本名", "住所", "通って いる 学校", "顔が わかる 写真"], cap: "自分や 家が わかる 情報は 書かない" }),
    7: E({ t: "mindmap", center: "家の ルール", items: ["使う 時間", "使う 場所", "こまったら 相談", "知らない 人", "課金しない", "写真の のせ方"], cap: "おうちの人と いっしょに 決める" })
  },
  "探究/情報/net_ethics02": {
    0: E({ t: "okng", ok: ["すきな 本の 感想", "作った 作品（家の 人と 相談）"], ng: ["本名", "住所", "学校名", "顔が わかる 写真"], cap: "自分や 家が わかる 情報は 書かない" }),
    7: E({ t: "okng", okLabel: "よい パスワード", ngLabel: "あぶない", ok: ["長い", "英字・数字・記号を まぜる", "人に 教えない"], ng: ["1234 や 0000", "名前 や たんじょう日", "友だちに 教える"], cap: "長くて 予想されにくい ものに" })
  },
  "探究/設計/engineering01": {
    0: E({ t: "flow", loop: true, hl: 0, nodes: [{ label: "課題を 見つける", sub: "こまりごと" }, { label: "アイデア" }, { label: "試作", sub: "プロトタイプ" }, { label: "テスト" }, { label: "改善", sub: "原因を 考える" }], cap: "ものづくりの サイクル：まず 課題を 見つける" }),
    1: E({ t: "flow", loop: true, hl: 2, nodes: [{ label: "課題を 見つける", sub: "こまりごと" }, { label: "アイデア" }, { label: "試作", sub: "プロトタイプ" }, { label: "テスト" }, { label: "改善", sub: "原因を 考える" }], cap: "ためしに 作る ＝ プロトタイプ" }),
    2: E({ t: "flow", loop: true, hl: 4, nodes: [{ label: "課題を 見つける", sub: "こまりごと" }, { label: "アイデア" }, { label: "試作", sub: "プロトタイプ" }, { label: "テスト" }, { label: "改善", sub: "原因を 考える" }], cap: "うまく いかなかったら 原因を 考えて 改善" })
  },
  "探究/調べ方/shirabe01": {
    0: E({ t: "flow", hl: 0, nodes: [{ label: "問いを 決める" }, { label: "予想する" }, { label: "調べる", sub: "本・人・ネット" }, { label: "まとめる", sub: "出典も 書く" }, { label: "発表する" }, { label: "ふりかえる", sub: "わかった・ぎもん" }], cap: "調べ学習は「問い」から 始める" }),
    1: E({ t: "flow", hl: 1, nodes: [{ label: "問いを 決める" }, { label: "予想する" }, { label: "調べる", sub: "本・人・ネット" }, { label: "まとめる", sub: "出典も 書く" }, { label: "発表する" }, { label: "ふりかえる", sub: "わかった・ぎもん" }], cap: "予想すると 何を たしかめるか はっきり する" }),
    7: E({ t: "okng", okLabel: "事実（たしかめられる）", ngLabel: "意見（人に よって ちがう）", ok: ["人口は 5万人", "川の 長さは 20km"], ng: ["いちばん すてきな 町", "とても 楽しい"], cap: "数や 資料で たしかめられるのが 事実" }),
    8: E({ t: "okng", okLabel: "事実（たしかめられる）", ngLabel: "意見（人に よって ちがう）", ok: ["人口は 5万人", "川の 長さは 20km"], ng: ["いちばん すてきな 町", "とても 楽しい"], cap: "「いちばん すてき」は 人に よって ちがう ＝ 意見" }),
    11: E({ t: "flow", hl: 5, nodes: [{ label: "問いを 決める" }, { label: "予想する" }, { label: "調べる", sub: "本・人・ネット" }, { label: "まとめる", sub: "出典も 書く" }, { label: "発表する" }, { label: "ふりかえる", sub: "わかった・ぎもん" }], cap: "さいごに ふりかえって、次の 問いへ" })
  },
  "探究/分岐図解/bunki01": {
    5: E({ t: "prog", k: "if", cond: "条件は？", items: ["はい の とき", "いいえ の とき"], cap: "◇ ＝ 条件で 枝わかれ" }),
    6: E({ t: "prog", k: "if", cond: "雨が ふった？", items: ["傘を もつ", "帽子を かぶる"], cap: "ふらなかった → いいえ → 帽子" }),
    7: E({ t: "mindmap", center: "テーマ", items: ["アイデア①", "アイデア②", "アイデア③", "アイデア④", "アイデア⑤"], cap: "マインドマップ：まん中から 放射状に 広げる" })
  },
  /* ---------------- 日本地図 ---------------- */
  "社会/都道府県/todofuken01": {
    0: E(TDFK("1都・1道・2府・43県 ＝ 47")), 1: E(TDFK("1都・1道・2府・43県 ＝ 47")),
    2: E(TDFK("北海道は「道」：日本で ただ 1つ")), 3: E(JP({ mode: "region", region: "中部" }, "中部地方は 9県で いちばん 多い")),
    4: E(JP({ region: "四国", box: ["四国地方 ＝ 4県"] }, "徳島・香川・愛媛・高知")),
    5: E(JP({ hl: ["北海道"], box: ["北海道", "面積が いちばん 広い"] }, "日本全体の 約5分の1が 北海道")),
    6: E(JP({ hl: ["香川"], box: ["香川県", "面積が いちばん 小さい"] }, "2番目に 小さいのは 大阪府")),
    7: E(TDFK("都・道・府 いがいの 43は「県」")), 9: E(TDFK("1都・1道・2府・43県 ＝ 47")),
    10: E(TDFK("1都・1道・2府・43県 ＝ 47")), 11: E(TDFK("県が 42なら 1＋1＋2＋42 ＝ 46")),
    12: E(TDFK("1都・1道・2府・43県 ＝ 47")),
    13: E(JP({ region: "東北", box: ["東北地方 ＝ 6県"] }, "青森・秋田・岩手・山形・宮城・福島")),
    14: E(JP({ region: "四国", box: ["四国地方 ＝ 4県"] }, "徳島・香川・愛媛・高知")),
    15: E(JP({ mode: "region" }, "正式な 名前は「近畿地方」")),
    16: E(JP({ hl: ["北海道"], box: ["北海道", "面積が いちばん 広い"] }, "日本全体の 約5分の1が 北海道"))
  },
  "社会/都道府県/todofuken02": {
    0: E(JP({ inland: true }, "内陸県：海に 面して いない 8県")), 10: E(JP({ inland: true }, "内陸県：海に 面して いない 8県")),
    1: E(JP({ region: "関東", box: ["関東地方", "関東平野が 広がる"] }, "関東平野は 日本で いちばん 広い 平野")),
    2: E(JP({ hl: ["北海道"], box: ["北海道", "広い 土地で 酪農が さかん"] }, "牛を かって 牛乳を とる ＝ 酪農")),
    3: E(JP({ mode: "region", box: ["まわりを 海に かこまれた 島国"] }, "日本は 海に かこまれた 島国")),
    4: E(JP({ hl: ["長野", "山梨"], box: ["長野県・山梨県", "山に かこまれた 盆地が 多い"] }, "盆地：まわりを 山に かこまれた 土地")),
    5: E(JP({ hl: ["青森"], box: ["青森県", "リンゴの 生産 日本一"] }, "東北地方の いちばん 北の 県")),
    6: E(JP({ hl: ["愛媛"], box: ["愛媛県", "みかんづくりが さかん"] }, "四国地方の 西がわの 県")),
    11: E(JP({ hl: ["静岡", "山梨"], box: ["富士山（3776m）", "静岡県と 山梨県の さかい"] }, "富士山は 日本一 高い 山")),
    12: E(JP({ hl: ["滋賀"], box: ["滋賀県", "琵琶湖（日本一 大きい 湖）"] }, "琵琶湖は 近畿の 人々の 水源")),
    13: { fig: JP({ hl: ["青森", "愛媛"], box: ["青森県（北）と 愛媛県（南）"] }), explain_fig: JP({ hl: ["青森", "愛媛"], box: ["北の 青森 → リンゴ", "南の 愛媛 → みかん"] }, "リンゴは すずしい 気候に 向く") },
    14: E(JP({ hl: ["青森"], box: ["青森県", "リンゴの 生産 日本一"] }, "東北地方の いちばん 北の 県")),
    15: E(JP({ hl: ["和歌山", "愛媛"], box: ["和歌山県・愛媛県", "みかんの 生産が 多い"] }, "あたたかい 地方で みかんづくり")),
    16: E(JP({ hl: ["新潟"], box: ["新潟県", "米の 生産 日本一"] }, "信濃川が 流れる 越後平野")),
    17: E(JP({ hl: ["愛知"], box: ["愛知県 豊田市", "自動車工業が さかん"] }, "中京工業地帯の 中心")),
    18: E(JP({ hl: ["東京"], box: ["東京都", "人口が いちばん 多い"] }, "東京都は 日本の 首都"))
  },
  "社会/都道府県/kenchou01": {
    0: KEN("宮城", "仙台市", "仙台市は 東北地方で いちばん 大きな 市"), 1: AICHI_KEN,
    2: KEN("兵庫", "神戸市", "神戸市は 港の まち"), 3: KEN("神奈川", "横浜市", "横浜市は 港の まち"),
    4: KEN("北海道", "札幌市", "札幌市は 北海道で いちばん 大きな 市"), 5: KEN("香川", "高松市", "高松市（松山市は 愛媛県）"),
    6: KEN("愛媛", "松山市", "松山市（高松市は 香川県）"), 7: KEN("沖縄", "那覇市", "那覇市は 沖縄島の 南の ほう"),
    8: KEN("石川", "金沢市", "金沢市は 日本海がわの 大きな 市"), 9: KEN("三重", "津市", "津市：ひらがなで「つ」"),
    10: KEN("栃木", "宇都宮市", "宇都宮市は ぎょうざで 有名"),
    11: E(JP({ hl: ["静岡"], box: ["静岡県 → 静岡市", "県名と 同じ 名前"] }, "ちがう 県：岩手→盛岡・群馬→前橋"))
  },
  "社会/地図/nairiku01": {
    0: E({ t: "inland", cap: "内陸県：海に 面して いない 県" }), 4: E({ t: "inland", cap: "内陸県：海に 面して いない 県" }),
    10: E({ t: "inland", cap: "内陸県の まわりは となりの 県（陸）" }),
    1: E(JP({ inland: true, sub: INL }, "関東3・中部3・近畿2 ＝ 8県")), 13: E(JP({ inland: true, sub: INL }, "関東3・中部3・近畿2 ＝ 8県")),
    2: E(JP({ inland: true, hl: ["長野"], box: ["長野県", "海に 面して いない 内陸県"] }, "千葉・高知・青森は 海に 面して いる")),
    5: E(JP({ inland: true, hl: ["長野"], box: ["長野県", "内陸県で いちばん 広い"] }, "長野県は 全国で 4番目に 広い")),
    6: E(JP({ inland: true, hl: ["群馬"], box: ["群馬県", "関東地方の 内陸県"] }, "関東の 内陸県：栃木・群馬・埼玉")),
    7: E(JP({ inland: true, hl: ["滋賀"], box: ["滋賀県", "琵琶湖が ある 内陸県"] }, "琵琶湖は 日本一 大きい 湖")),
    11: E(JP({ inland: true, hl: ["滋賀"], box: ["滋賀県（しがけん）", "琵琶湖が ある 内陸県"] }, "琵琶湖は 日本一 大きい 湖")),
    14: E(JP({ inland: true, hl: ["滋賀"], box: ["滋賀県", "琵琶湖が ある 内陸県"] }, "琵琶湖は 日本一 大きい 湖")),
    8: E(JP({ inland: true, hl: ["奈良"], box: ["奈良県", "近畿地方の 内陸県"] }, "近畿の 内陸県は 滋賀と 奈良")),
    9: E(JP({ inland: true, hl: ["埼玉"], box: ["埼玉県", "関東地方の 内陸県"] }, "関東の 内陸県：栃木・群馬・埼玉")),
    12: E(JP({ inland: true, hl: ["埼玉"], box: ["埼玉県（さいたま市）", "関東地方の 内陸県"] }, "関東の 内陸県：栃木・群馬・埼玉")),
    15: E(JP({ hl: ["長野"], sub: ["新潟", "富山", "岐阜", "愛知", "静岡", "山梨", "埼玉", "群馬"], box: ["長野県", "となりの 県が 8つ"] }, "となりの 県の 数が 日本一 多い")),
    16: E(JP({ hl: ["山梨"], sub: ["静岡"], box: ["富士山", "山梨県と 静岡県の さかい"] }, "山梨県は 内陸県、静岡県は 海に 面する")),
    17: E(JP({ inland: true, hl: ["栃木", "群馬", "埼玉"], box: ["関東地方の 内陸県", "栃木・群馬・埼玉"] }, "千葉・茨城・東京・神奈川は 海に 面する"))
  },
  "社会/地図/chizuyomi01": {
    0: E(TERR("high", "こい 茶色 ＝ 高い 土地（山地）")), 1: E(TERR("low", "緑色 ＝ 低くて 平らな 土地（平野）")),
    2: E(TERR("river", "川は 高い 山から 低い 海へ")), 3: E({ t: "compass8", hl: "南西", cap: "南と 西の 間 ＝ 南西" }),
    4: E({ t: "scale", k: "ruler", n: 3, cap: "1cm が 1km → 3cm は 3km" }),
    5: E({ t: "scale", k: "compare", hl: "wide", cap: "同じ 紙なら 1cm＝10km の ほうが 広い" }),
    6: E(DIR("北", "方位記号：矢印の ほうが 北")),
    7: E(SYMS(["school", "highschool"], "文 ＝ 小・中学校、⭕で かこむと 高校", { hl: "highschool" })),
    8: E(SYMS(["factory"], "工場 ＝ 機械の 歯車の 形", { hl: "factory" })),
    9: E(TERR("forest", "山地には 森林が 多い")), 10: E(TERR("town", "人が 多く 住むのは 平野")),
    11: E(SYMS(["jr"], "JR線 ＝ 白と 黒が こうごの 線", { hl: "jr" }))
  },
  /* ---------------- 国語の 読解 ---------------- */
  "国語/読解/kosoado01": {
    0: E(KO("こ", "これ・この ＝ 自分の 近く")), 1: E(KO("そ", "それ・その ＝ 相手の 近く")), 2: E(KO("あ", "あれ・あの ＝ どちらからも 遠い")),
    5: E(KO("そ", "そこ ＝ 相手の いる 場所", { mode: "basho" })), 6: E({ t: "kotable", row: "こ", col: "ようす", cap: "こう ＝ このような やり方" }),
    8: E(KO("あ", "あれ ＝ どちらからも 遠い もの")),
    10: E({ t: "refer", lines: ["昔、小さな 村に [親切な おじいさん]が", "いました。{かれ}は 毎日 山へ", "柴刈りに 行きました。"], cap: "「かれ」＝ 親切な おじいさん" }),
    11: E({ t: "refer", lines: ["きのう [赤い ぼうし]を 買った。", "{それ}を かぶって 出かけた。"], cap: "指示語の すぐ 前を さがす" }),
    12: { fig: KO("", null, { noLabels: true, ring: "そ", names: ["花子さん（話す）", "太郎くん（聞く）"], say: "◯◯を 取って！" }), explain_fig: KO("そ", "相手（太郎くん）の 手もと ＝ それ", { names: ["花子さん（話す）", "太郎くん（聞く）"] }) },
    13: E(KO("こ", "これ ＝ 自分の 近く")), 14: E(KO("そ", "それ ＝ 相手の 近く")),
    15: E(KO("あ", "あそこ ＝ どちらからも 遠い 場所", { mode: "basho" })),
    16: E({ t: "refer", lines: ["[道が こんで いた]。{その理由}は、", "お祭りが あったからだ。"], cap: "「その」は すぐ 前の 文を さす" }),
    17: E({ t: "kotable", row: "ど", cap: "ど ＝ たずねる ときの 言葉" })
  },
  "国語/読解/dokkai6_01": {
    0: E({ t: "six", cap: "作品読解6の 6つの 見方" }), 1: E({ t: "six", hl: "人物", cap: "人物 ＝ 出てくる 人や 動物" }),
    2: E(HK("桃太郎 ひとり", "きびだんご", "犬・サル・キジが 仲間に", "カギ ＝ お話を 動かす モノ", { lm: "カギ" })),
    3: E({ t: "yama", points: ["桃から 生まれる", "仲間が ふえる", "鬼ヶ島で 鬼たいじ", "宝を 持って 帰る"], hl: 2, cap: "ヤマ場 ＝ いちばん 盛り上がる ところ" }),
    4: E(HK("桃から 生まれた 赤ちゃん", "鬼ヶ島へ", "鬼を たおした 勇者", "主役の 最初と 最後を くらべる")),
    5: E(HK("最初の すがた", "出来事", "最後の すがた", "最初と 最後の ちがい ＝ 変化")),
    6: E(HK("おじいさん だけでは ぬけない", "みんなで 力を 合わせる", "ねずみも 加わり ぬけた", "小さな 力も 合わせれば 大きな 力")),
    7: E({ t: "six", hl: "カギ", cap: "くり返し 出る 言葉は カギに なる" }),
    8: E(HK("わら・木の 家", "オオカミが ふく", "レンガの 家だけ のこる", "ていねいな じゅんびが 大切", { la: "かんたんに 作る", lb: "ていねいに 作る" })),
    9: E(HK("「あけては いけない」", "玉手箱を 開ける", "一しゅんで おじいさんに", "玉手箱が お話の カギ", { lm: "カギ" })),
    10: E(HK("わかい うらしまたろう", "玉手箱を 開ける", "一しゅんで おじいさんに", "玉手箱で 大きく 変化", { lm: "カギ" })),
    11: E(HK("いたずらばかり する ごん", "兵十の 母の そう式", "くりや まつたけで つぐなう ごん", "ごんの 心の 変化")),
    12: E(HK("いたずらばかり する ごん", "兵十の 母の そう式", "くりや まつたけで つぐなう ごん", "つぐないに くりや まつたけを")),
    14: E(HK("心を とざした 人たち", "よかった さがし", "明るく やさしい 気もち", "カギの 言葉で 人の 心が 変わる", { lm: "カギ" })),
    15: E(HK("心を とざした 人たち", "よかった さがし", "明るく やさしい 気もち", "少しずつ 明るく 変わって いく", { lm: "カギ" })),
    16: E(HK("心を とざした 人たち", "よかった さがし", "明るく やさしい 気もち", "よかった ことを 見つけると 心が 軽く", { lm: "カギ" })),
    17: E({ t: "six", hl: "問い", cap: "「もし〜なら？」は よい 問い" }),
    19: E({ t: "six", hl: "価値", cap: "価値 ＋ 理由（〜から）で 1セット" }), 20: E({ t: "six", hl: "価値", cap: "言えた ことを 1文 書き足す" }),
    21: E({ t: "six", hl: "問い", cap: "問い ＋ 気に なった 理由" }), 22: E({ t: "six", hl: "価値", cap: "理由は 本文の 中から さがす" }),
    23: E({ t: "six", hl: "問い", cap: "「なぜ」で 人物や 意味に せまる" }), 24: E({ t: "six", hl: "価値", cap: "理由の 合図 ＝「〜から」「なぜなら」" })
  },
  "国語/論理/inga01": {
    0: E(LG("inga", "昨日は たくさん 雨が ふった", "グラウンドに 水たまりが できた", "原因 → だから → 結果")),
    1: E(LG("inga", "目ざまし時計が ならなかった", "学校に ちこくして しまった", "原因 → だから → 結果")),
    2: E(LG("inga", "昨日の 夜、おそくまで ゲームを して いた", "今日は とても ねむい", "原因が 前、結果が あと")),
    3: E(LG("inga", "毎日 かかさず 練習を がんばった", "サッカーの 試合で 勝てた", "がんばった ことが 原因")),
    4: E(LG("naze", "ぼくは 夏が 一番 すきだ", "海で 泳いだり、虫とりが できたり する から", "なぜなら の あとに 理由")),
    5: E(LG("naze", "私は 算数が とくいだ", "毎日 ドリルで 計算の 練習を して いる から", "理由は「とくい」に つながる こと")),
    6: E(LG("naze", "今日は かさを 持って いく", "お昼から 雨が ふると 天気予報で 言って いた から", "かさが いる 理由")),
    7: E(LG("inga", "テストの 点数が 悪かった", "おやつが 美味しかった", "原因と 結果が つながって いない", { broken: true })),
    8: E(LG("naze", "本を 読むのが すきだ", "表紙が 赤い から", "表紙の 色は すきな 理由に ならない", { broken: true })),
    11: E(LG("inga", "外は どしゃぶりの 雨だ", "外では 遊べない", "だから ＝ 原因 → 結果")),
    12: E({ t: "flow", nodes: [{ label: "雪が ふった" }, { label: "水が こおった" }, { label: "道が つるつる" }, { label: "気をつけて", sub: "歩く" }], hl: 3, cap: "だから → だから → だから" }),
    13: E({ t: "flow", H: 190, nodes: [{ label: "風が ふく" }, { label: "目が 見えない", sub: "人が ふえる" }, { label: "三味線で", sub: "仕事を する" }, { label: "三味線が", sub: "たくさん いる" }, { label: "ネコが へる" }, { label: "ネズミが", sub: "ふえる" }, { label: "桶を かじる" }, { label: "桶屋が", sub: "もうかる" }], hl: 7, cap: "「だから」で 次々に つながる" })
  },
  "国語/論理/equal01": {
    0: E(LG("tsumari", "学校に 持って 行くのを わすれた。家に 置いて きた。", "わすれ物を した", "くわしい 話 → つまり → まとめ")),
    1: E(LG("tsumari", "みかんや りんご、バナナが 好き", "果物が 好き", "つまり ＝ まとめて 言いかえる")),
    2: E(LG("tsumari", "クラスの だれよりも 足が 速く、リレーの 選手に", "彼は 足が 一番 速い", "つまり ＝ 短く まとめる")),
    3: E(LG("tatoeba", "赤い 色の 食べ物が 好き", "いちごや トマト", "たとえば ＝ 具体的な れい")),
    4: E(LG("tatoeba", "今日は 運が 悪い 一日だった", "帰り道に 雨に ぬれて しまった", "運が 悪い ことの れい")),
    5: E(LG("tatoeba", "文房具を たくさん 買った", "えんぴつや 消しゴム", "文房具の れい")),
    6: E(LG("tsumari", "足が 棒に なった", "足が とても つかれた", "慣用句と その 意味", { word: "同じ 意味", la: "言葉", lb: "意味" })),
    7: E(LG("tsumari", "先生の かみなりが 落ちた", "先生が とても おこった", "慣用句と その 意味", { word: "同じ 意味", la: "言葉", lb: "意味" })),
    8: E(LG("tatoeba", "しっかり 準備を すれば、失敗は 防げる", "前の 日の 夜に ランドセルを 用意した", "言葉と 同じ 意味の 具体例")),
    9: E(LG("tatoeba", "継続は 力なり（続ける ことは 力に なる）", "毎日 10分 漢字の 練習 → テストで 100点", "ことわざと 同じ 意味の 具体例")),
    11: E(LG("tatoeba", "大きな 動物", "ゾウや キリン", "まとめ → たとえば → 具体例")),
    12: E(LG("tatoeba", "わたしは スポーツが 得意", "水泳や サッカー", "スポーツの れい ＝ たとえば")),
    13: E(LG("tatoeba", "友だちと 協力すると 大きな 力に なる", "みんなで 少しずつ 掃除 → 教室が ピカピカ", "同じ 意味の 具体例"))
  },
  "国語/論理/tairitsu01": {
    0: E(LG("tairitsu", "明日は えん足だ（楽しみ）", "雨が ふりそうだ", "前と 反対の ことが くる", { la: "前", lb: "あと" })),
    1: E(LG("tairitsu", "たくさん 勉強した", "100点が とれなかった", "予想と 反対の 結果", { word: "でも", la: "前", lb: "あと" })),
    2: E(LG("tairitsu", "弟は 外で あそぶのが 好き", "わたしは 家で 本を 読むのが 好き", "2人を くらべる", { word: "けれど", la: "弟", lb: "わたし" })),
    3: E(LG("tairitsu", "犬は 人に なつき やすい", "猫は マイペースな ことが 多い", "2つを くらべる", { word: "一方", la: "犬", lb: "猫" })),
    4: E(LG("tairitsu", "夏は あつい", "冬は さむい", "反対の ものを くらべる", { word: "それに対して", la: "夏", lb: "冬" })),
    5: E(LG("tairitsu", "兄は 足が 速い", "弟は 絵が 上手だ", "兄と 弟を くらべる", { word: "一方", la: "兄", lb: "弟" })),
    6: E(LG("tairitsu", "宿題は 毎日 少しずつ", "宿題は 休みの 日に まとめて", "いつ やるかで 意見が 反対", { word: "対立", la: "意見A", lb: "意見B" })),
    7: E(LG("tairitsu", "朝ごはんは パンが いい", "朝ごはんは ごはんが いい", "同じ ことで 意見が 反対", { word: "対立", la: "意見A", lb: "意見B" })),
    8: E(LG("tairitsu", "都会は 人が 多い", "田舎は 自然が 豊か", "2つの 場所を くらべる", { word: "一方", la: "都会", lb: "田舎" })),
    9: E(LG("tairitsu", "夏は あつい", "冬は 寒くて 雪が ふる", "反対の ものを くらべる", { word: "それに対して", la: "夏", lb: "冬" })),
    11: E(LG("tairitsu", "きのうは 雨が ふった", "今日は 晴れた", "前と 反対の ことが くる", { la: "きのう", lb: "今日" })),
    12: E(LG("tairitsu", "ゲームを したい", "宿題が 終わって いない", "したい ことと 反対の じじょう", { word: "でも", la: "前", lb: "あと" }))
  },
  "国語/言葉/setsuzoku01": {
    0: E(LG("inga", "あいにくの 雨だった", "運動会は 中止に なった", "だから ＝ 順接")),
    1: E(LG("tairitsu", "一生懸命 練習した", "試合には 負けて しまった", "しかし ＝ 逆接（予想と 反対）", { la: "前", lb: "あと" })),
    3: E(CJ("説明", "なぜなら ＝ あとに 理由が くる")), 6: E(CJ("転換", "ところで ＝ 話題を かえる")),
    7: E(LG("tatoeba", "野菜を たべよう", "ニンジンや トマト", "たとえば ＝ れいを あげる")),
    8: E(CJ(null, "だから＝順接、しかし＝逆接")),
    9: E(LG("inga", "一生懸命 勉強した", "テストで 100点が 取れた", "だから ＝ 順接")),
    10: E(LG("inga", "朝ねぼうした", "学校に 遅刻して しまった", "原因 → だから → 結果")),
    11: E(CJ("説明", "なぜなら ＝ 理由・原因を 説明")), 12: E(CJ("逆接", "しかし ＝ 逆接")), 13: E(CJ("順接", "だから ＝ 順接")),
    14: E(CJ("言いかえ", "つまり ＝ まとめる・言いかえる")),
    15: E(LG("inga", "昨日は 大雨だった", "遠足は 中止に なった", "したがって ＝ だから（順接）", { word: "したがって" }))
  },
  "国語/修飾語/shushoku01": {
    0: E(KK(INU, "大きな・元気に ＝ 修飾語")),
    1: E(KK([{ w: "あおい", r: "m", to: 1 }, { w: "空に", r: "m", to: 5 }, { w: "白い", r: "m", to: 3 }, { w: "くもが", r: "s" }, { w: "ぽっかり", r: "m", to: 5 }, { w: "うかぶ", r: "p" }], "くもが（主語）→ うかぶ（述語）", { hlRole: "p" })),
    2: E(KK(INU, "元気に → 走る（どのように 走るか）", { hl: 2, why: "どのように？" })),
    3: E(KK([{ w: "昨日", r: "m", to: 5 }, { w: "弟が", r: "s" }, { w: "図書館で", r: "m", to: 5 }, { w: "面白い", r: "m", to: 4 }, { w: "本を", r: "m", to: 5 }, { w: "借りた", r: "p" }], "だれが？ → 弟が（主語）", { hlRole: "s" })),
    5: E(KK(INU, "修飾語で ようすが くわしく 伝わる")),
    6: E(KK([{ w: "赤い", r: "m", to: 1 }, { w: "りんごを", r: "m", to: 3 }, { w: "おいしそうに", r: "m", to: 3 }, { w: "食べる", r: "p" }], "赤い → りんごを（どんな りんごか）", { hl: 0, why: "どんな？" })),
    8: E(KK(INU, "修飾語で ようすが くわしく 伝わる")), 9: E(KK(INU, "大きな・元気に ＝ 修飾語")),
    10: E(KK([{ w: "小さな", r: "m", to: 1 }, { w: "鳥が", r: "s" }, { w: "きれいに", r: "m", to: 3 }, { w: "鳴く", r: "p" }], "きれいに → 鳴く（どのように 鳴くか）", { hl: 2, why: "どのように？" })),
    11: E(KK(INU, "主語 ＝ だれが・なにが", { hlRole: "s" })), 12: E(KK(INU, "述語 ＝ どうする・どんなだ", { hlRole: "p" })),
    13: E(KK([{ w: "白い", r: "m", to: 1 }, { w: "犬が", r: "s" }, { w: "元気に", r: "m", to: 3 }, { w: "走る", r: "p" }], "元気に → 走る（どのように 走るか）", { hl: 2, why: "どのように？" })),
    14: E(KK(INU, "修飾語 ＝ ほかの 言葉を くわしく する")),
    15: E(KK([{ w: "風が", r: "s" }, { w: "つよく", r: "m", to: 2 }, { w: "ふく", r: "p" }], "主語：風が ／ 述語：ふく"))
  },
  /* ---------------- 愛知県（小牧市 在住） ---------------- */
  "社会/愛知/aichi01": {
    0: AICHI_KEN,
    1: E(AI({}, "北 岐阜・北東 長野・東 静岡・西 三重")),
    2: E(AI({ show: ["plains", "rivers"] }, "濃尾平野：木曽川などが つくった 平野")),
    3: E(AI({ show: ["peninsula"] }, "知多半島と 渥美半島の 間が 三河湾")),
    4: E(AI({ area: "both", cities: ["okazaki", "toyohashi"] }, "西が 尾張、東が 三河")),
    5: E(AI({ show: ["mountain", "plains"] }, "北東は 三河山地、西と 南は 平野")),
    6: E(AI({ show: ["plains", "rivers"], cities: ["okazaki", "anjo"] }, "矢作川の まわりに 岡崎平野")),
    8: E(AI({ show: ["peninsula"], cities: ["centrair"], hl: ["centrair"], box: ["セントレア", "常滑市の 沖"] }, "知多半島の 常滑市の 沖の 空港")),
    10: E(AI({ show: ["plains", "mountain"], highway: true }, "西は 平野が 広く、道路も 集まる")),
    11: E(AI({ highway: true, box: ["小牧インター", "東名と 名神が つながる"] }, "小牧から 東京へも 大阪へも")),
    12: E(AI({ box: ["小牧山", "1563年 信長の 城"] }, "小牧山は 小牧市の まん中")),
    13: { fig: AI({ cities: ["toyohashi"] }), explain_fig: AI({ cities: ["toyohashi"], hl: ["toyohashi"], box: ["名古屋 → 豊橋", "南東の 方角"] }, "地図は 上が 北。右下 ＝ 南東") }
  },
  "社会/愛知/aichi02": {
    1: E(AI({ cities: ["toyota"], hl: ["toyota"], box: ["豊田市", "自動車工業"] }, "豊田市は 自動車工業の まち")),
    2: E(AI({ cities: ["toyota"], hl: ["toyota"], highway: true, box: ["部品工場が 近い", "港・高速道路"] }, "部品を 集めやすく、運びやすい")),
    3: E(AI({ hl: ["nagoya"], box: ["名古屋港", "貨物の 量 日本一"] }, "自動車も 船で 外国へ")),
    4: E(AI({ show: ["peninsula"], cities: ["tahara"], hl: ["tahara"], box: ["田原市（渥美半島）", "電照菊"] }, "渥美半島は 花づくりが さかん")),
    5: E(AI({ show: ["peninsula"], cities: ["tahara"], hl: ["tahara"], box: ["田原市（渥美半島）", "花の 産出額 1位"] }, "愛知県の 花の 産出額は 全国1位")),
    6: E(AI({ cities: ["toyohashi"], hl: ["toyohashi"], box: ["豊橋市", "うずらの たまご"] }, "うずらの たまごは 愛知が 全国一")),
    7: E(AI({ cities: ["seto"], hl: ["seto"], box: ["瀬戸市", "瀬戸焼 → せともの"] }, "瀬戸焼から「せともの」")),
    8: E(AI({ cities: ["arimatsu"], hl: ["arimatsu"], box: ["有松・鳴海", "しぼり染め"] }, "名古屋市 緑区の 伝統工芸")),
    9: E(AI({ cities: ["takahama"], hl: ["takahama"], box: ["高浜市・碧南市", "三州瓦"] }, "三河の ねんどで 作る 瓦")),
    10: E(AI({ water: "meiji", show: ["rivers"], cities: ["anjo"], box: ["明治用水", "1880年 完成"] }, "矢作川から 安城の 台地へ")),
    11: E(AI({ water: "aichi", show: ["peninsula", "rivers"], box: ["愛知用水", "1961年 通水"] }, "木曽川から 知多半島の 先まで"))
  },
  "理科/季節と生き物/kisetsu01": {
    0: E(SEA(["tree", "bird"], "spring", "春：サクラが さき、ツバメが やってくる")),
    1: E(SEA(["plant", "tree"], "summer", "夏：よく のびて、葉が しげる")),
    2: E(SEA(["bird"], "autumn", "秋：南の あたたかい 国へ わたる")),
    3: E(OW(null, "いろいろな すがたで 冬を こす")),
    4: E(OW("butterfly", "チョウは さなぎで 冬を こす", ["butterfly", "mantis", "ladybug"])),
    5: E(OW("mantis", "カマキリは たまご（あわの かたまり）で", ["butterfly", "mantis", "ladybug"])),
    6: E(OW("ladybug", "テントウムシは 成虫の まま あつまって", ["butterfly", "mantis", "ladybug"])),
    7: E(SEA(["bird"], "autumn", "秋に 南へ、春に 日本へ")),
    8: E(SEA(["tree", "bird", "plant"], null, "気温が かわると、生き物の ようすも かわる")),
    9: E(OW("ladybug", "テントウムシは 成虫の すがたで 冬ごし", ["butterfly", "mantis", "ladybug"])),
    10: E(OW("butterfly", "モンシロチョウ・アゲハは さなぎ", ["butterfly", "mantis", "ladybug"])),
    11: E(OW("butterfly", "えだに ついて いるのは チョウの さなぎ", ["butterfly", "mantis", "ladybug"])),
    12: E(SEA(["bird"], null, "季節で すむ 場所を かえる＝渡り鳥")),
    13: E(SEA(["plant"], "autumn", "秋に たねを のこして かれる")),
    14: E(OW("frog", "カエルは 土の 中で 冬眠")),
    15: E(SEA(["tree"], "summer", "サクラ：花 → 葉 → 色づく → おちる")),
    16: E(OW("mantis", "カマキリや バッタは たまごで 冬を こす", ["butterfly", "mantis", "ladybug"]))
  },
  "社会/先人/senjin01": {
    1: E(MK("ta", "after", "用水路：田や 畑へ 水を 引く 通り道")),
    2: E(TAMAGAWA),
    3: E(MK("bridge", null, "通潤橋：橋の 中の 石の 管を 水が 通る")),
    4: E(MK("dig", "old", "機械の ない ころは 人の 手で ほった")),
    5: E(MK("slope", null, "少しずつ 低く すると、水が 遠くまで 流れる")),
    6: E(MK("ta", "after", "水が 行きわたり、田が ふえた")),
    8: E(UKETSUGI),
    9: E(UKETSUGI),
    11: E(MK("ta", "before", "水不足で こまる 人を 助けたかった"))
  },
  "理科/実験計画/exp_design01": {
    0: E(FT({ conds: ["日光", "水", "空気", "温度"], diff: ["日光"] }, "調べたい 条件だけ 変えて、ほかは そろえる")),
    1: E(FT({ conds: ["肥料", "土", "水やり", "日光", "温度"], diff: ["肥料"] }, "肥料の 有無だけ 変える")),
    2: E(FT({ conds: ["日光", "水", "空気", "温度"], diff: ["日光", "水"] }, "条件は 1つずつ 変えて くらべる")),
    4: E({ t: "rod", cap: "サーモテープ：温度で 色が かわる" }),
    5: E(G({}, "時間ごとに 温度を はかって グラフに")),
    6: E({ t: "row", cap: "熱する 場所を 変えて くらべる", items: [{ t: "rod", cap: "はしを 熱する" }, { t: "rod", at: "center", cap: "まん中を 熱する" }] }),
    7: E(FT({ conds: ["薬", "水", "日光", "温度"], diff: ["薬"], na: "A：薬を つかう", nb: "B：何も しない（対照）", yes: { 薬: "つかう" }, no: { 薬: "つかわない" } }, "何も しない Bと くらべて 本当の 効果か わかる"))
  },
  "社会/防災/saigai02": {
    0: E(FL("river", "ふえた 川には 近づかない")),
    1: E(FL("underpass", "線路の 下の 低い 道は 水が たまりやすい")),
    2: E(FL("levels", "レベル4（避難指示）で 全員 避難", { hl: 4 })),
    3: E(FL("map", "危険な 場所・避難所・にげる 道を たしかめる")),
    4: E(FL("typhoon", "外の ものは 家に 入れ、まどを しめる")),
    5: E({ t: "jijo", hl: "自助", cap: "自分で そなえる ＝ 自助" }),
    6: E({ t: "jijo", hl: "公助", cap: "市・消防・自衛隊が 助ける ＝ 公助" }),
    7: E(FL("bag", "持ち出しぶくろには 命を 守る ものを")),
    9: E(FL("upstairs", "外が もう 水びたしなら 2階など 高い ところへ")),
    10: E(FL("bag", "停電には かい中電灯", { hl: "light" }))
  },
  "算数/わり算/hissan_2digit01": {
    8: E(KARISHO(0, "29 → 30 と みて 見当を つける")), 9: E(KARISHO(5, "ひいた 数が わる数より 小さければ 決まり")),
    10: E(NL(40, 50, 1, 10, [{ v: 48, label: "48" }], "48 は 50 に 近い → 50 と みる")), 11: E(KARISHO(1, "21 → 20 と みて 仮の商 3")),
    12: E(KARISHO(4, "あまりが わる数より 大きい → 1 大きく")), 13: E(KARISHO(3, "かけた 答えが 大きすぎて ひけない → 1 小さく")),
    // ★2026-10-16 4けた÷2けた（保護者：4桁÷2桁も あるよ）
    16: E(ST(["2584 ÷ 34", "上から 2けた：25 ＜ 34 → 百の位は たたない", "上から 3けた：258 ÷ 34 → 十の位から"], "わる数より 大きく なる ところまで 見る", { noEq: true })),
    17: E(ST(["6250 ÷ 25", "上から 2けた：62 ≧ 25 → 百の位から", "百・十・一 → 3けた（250）"], "たつ 位で けた数が わかる", { noEq: true })),
    18: E(ST(["2584 ÷ 34", "十：258 ÷ 34 → 8 は 大きすぎ → 7、のこり 20", "4 を おろす → 204", "一：204 ÷ 34 ＝ 6 → 76"], "見当 → かけて ひく → おろす", { noEq: true })),
    19: E(ST(["4725 ÷ 21", "百：47 ÷ 21 ＝ 2 あまり 5", "十：52 ÷ 21 ＝ 2 あまり 10", "一：105 ÷ 21 ＝ 5 → 225"], "おろすたびに くり返す", { noEq: true })),
    20: E(ST(["7140 ÷ 35", "百：71 ÷ 35 ＝ 2 あまり 1", "十：14 ÷ 35 は できない → 0", "一：140 ÷ 35 ＝ 4 → 204"], "われない 位には 0 を 書く", { noEq: true })),
    21: E(KARISHO(4, "のこり 47 ＝ わる数 → 1 大きく して 8")),
    22: E(ST(["6450 ÷ 43 → 64 ≧ 43 → 3けた", "5208 ÷ 62 → 52 ＜ 62 → 2けた", "2970 ÷ 55 → 29 ＜ 55 → 2けた", "1848 ÷ 24 → 18 ＜ 24 → 2けた"], "上から 2けたと わる数を くらべる", { noEq: true })),
    23: E(ST(["1500 ÷ 36", "十：150 ÷ 36 ＝ 4 あまり 6", "一：60 ÷ 36 ＝ 1 あまり 24", "41本、24円 あまる"], "あまりは わる数より 小さい", { noEq: true })),
    24: E(ST(["2584 ÷ 34 ＝ 76", "たしかめ：34 × 76", "＝ 2584 ✔"], "わる数 × 商（＋ あまり）＝ わられる数", { noEq: true }))
  },
  /* ---------------- 式と 計算の 順じょ・漢字（2026-10-03 ポータルの「足りないもの」） ---------------- */
  "算数/式と計算/keisan_junjo01": {
    0: E(ST(["12 ＋ [8 × 5]", "[12 ＋ 40]", "52"], "かけ算が 先")), 1: E(ST(["[(12 ＋ 8)] × 5", "[20 × 5]", "100"], "（ ）の 中が 先")),
    2: E(ST(["30 − [18 ÷ 6]", "[30 − 3]", "27"], "わり算が 先")), 3: E(ST(["40 ÷ [(2 ＋ 6)]", "[40 ÷ 8]", "5"], "（ ）の 中が 先")),
    4: E(ST(["[6 × 4] − [15 ÷ 3]", "[24 − 5]", "19"], "× と ÷ を 先に")), 5: E(ST(["20 − [(8 − 3)] × 2", "20 − [5 × 2]", "[20 − 10]", "10"], "（ ）→ かけ算 → ひき算")),
    6: E(ST(["20 − [(8 − 3)] × 2", "20 − [5 × 2]", "[20 − 10]", "10"], "（ ）→ ×÷ → ＋−")),
    7: E(ST(["500 − [(120 ＋ 180)]", "[500 − 300]", "200"], "代金を ひとまとまりに")), 8: E(ST(["[80 × 5] ＋ 150", "[400 ＋ 150]", "550"], "かけ算は 先に 計算")),
    9: E({ t: "distrib", a: 25, b: 5, c: 4, cap: "それぞれに かけて たしても 同じ" }),
    10: E(ST(["[99] × 7", "[(100 − 1)] × 7", "[700 − 7]", "693"], "きりの よい 数を 使う")), 11: E(ST(["37 × [25 × 4]", "[37 × 100]", "3700"], "25 × 4 ＝ 100 を 先に")),
    12: E(ST(["(□ ＋ 6) × 5 ＝ 50", "□ ＋ 6 ＝ [50 ÷ 5]", "□ ＝ [10 − 6]", "□ ＝ 4"], "うしろから 順に もどす", { noEq: true })),
    13: E(ST(["8 ＋ [2 × 5]", "[8 ＋ 10]", "18"], "正しくは かけ算が 先")), 14: E(ST(["4 ＋ [4 × 4] − 4", "[4 ＋ 16] − 4", "[20 − 4]", "16"], "かけ算 → 左から 順に")),
    15: E({ t: "row", cap: "（ ）が あるか ないかで 答えが 変わる", items: [ST(["2 × [(3 ＋ 4)]", "[2 × 7]", "14"], "（ ）あり"), ST(["[2 × 3] ＋ 4", "[6 ＋ 4]", "10"], "（ ）なし")] })
  },
  "漢検/7級/dai1kai": {
    0: KC("争", "ソウ", "あらそ（う）", ["競争", "戦争"]), 1: KC("覚", "カク", "おぼ（える）・さ（める）", ["感覚", "目覚まし"]), 2: KC("続", "ゾク", "つづ（く）", ["連続", "続き"]), 3: KC("果", "カ", "は（たす）", ["結果", "果物"]), 4: KC("飛", "ヒ", "と（ぶ）", ["飛行機", "飛びばこ"]),
    5: KC("争", "ソウ", "あらそ（う）", ["競争", "戦争"]), 6: KC("覚", "カク", "おぼ（える）・さ（める）", ["感覚", "目覚まし"]), 7: KC("続", "ゾク", "つづ（く）", ["連続", "続き"]), 8: KC("果", "カ", "は（たす）", ["結果", "果物"]), 9: KC("飛", "ヒ", "と（ぶ）", ["飛行機", "飛びばこ"]),
    10: KC("争", "ソウ", "あらそ（う）", ["競争", "戦争"]), 11: KC("覚", "カク", "おぼ（える）・さ（める）", ["感覚", "目覚まし"]), 12: KC("続", "ゾク", "つづ（く）", ["連続", "続き"]), 13: KC("果", "カ", "は（たす）", ["結果", "果物"]), 14: KC("飛", "ヒ", "と（ぶ）", ["飛行機", "飛びばこ"])
  },
  "漢検/7級/dai2kai": {
    0: KC("加", "カ", "くわ（える）", ["参加", "追加"]), 1: KC("積", "セキ", "つ（む）", ["面積", "体積"]), 2: KC("建", "ケン", "た（てる）", ["建物", "建築"]), 3: KC("共", "キョウ", "とも", ["共同", "共通"]), 4: KC("節", "セツ", "ふし", ["季節", "節分"]),
    5: KC("加", "カ", "くわ（える）", ["参加", "追加"]), 6: KC("積", "セキ", "つ（む）", ["面積", "体積"]), 7: KC("建", "ケン", "た（てる）", ["建物", "建築"]), 8: KC("共", "キョウ", "とも", ["共同", "共通"]), 9: KC("節", "セツ", "ふし", ["季節", "節分"]),
    10: KC("加", "カ", "くわ（える）", ["参加", "追加"]), 11: KC("積", "セキ", "つ（む）", ["面積", "体積"]), 12: KC("建", "ケン", "た（てる）", ["建物", "建築"]), 13: KC("共", "キョウ", "とも", ["共同", "共通"]), 14: KC("節", "セツ", "ふし", ["季節", "節分"])
  },
  "国語/漢字/tsukaiwake01": { 0: KIKAI("機械"), 1: KIKAI("機会"), 2: HAKARU("量る"), 3: HAKARU("計る"), 4: HAKARU("測る") },
  /* ---------------- 2026-10-03 塾の 診断テスト（算数）から：3けた÷1けた・円と球・グラフの 読みとり ---------------- */
  "算数/わり算/hissan_3keta01": {
    2: E(ST(["648 ÷ 4", "百：6 ÷ 4 ＝ 1 あまり 2", "十：24 ÷ 4 ＝ 6", "一：8 ÷ 4 ＝ 2 → 162"], "百 → 十 → 一の 位の 順に", { noEq: true })),
    3: E(ST(["336 ÷ 7", "百：3 ÷ 7 は できない", "十：33 ÷ 7 ＝ 4 あまり 5", "一：56 ÷ 7 ＝ 8 → 48"], "入らない ときは 次の 位まで 見る", { noEq: true })),
    4: E(ST(["824 ÷ 8", "百：8 ÷ 8 ＝ 1", "十：2 ÷ 8 は できない → 0", "一：24 ÷ 8 ＝ 3 → 103"], "できない 位には 0 を 書く", { noEq: true })),
    8: E(ST(["612 ÷ 6", "百：6 ÷ 6 ＝ 1", "十：1 ÷ 6 は できない → 0", "一：12 ÷ 6 ＝ 2 → 102"], "0 を ぬかすと 12 に なる", { noEq: true })),
    11: E(ST(["7 × 15 ＋ 3 ＝ 108", "108 ÷ 9 ＝ 12"], "① もとの 数 → ② 9で わる", { noEq: true })),
    12: E(ST(["6 × 8 ＝ 48人", "130 − 48 ＝ 82人", "82 ÷ 4 ＝ 20 あまり 2 → 21台", "8 ＋ 21 ＝ 29台"], "あまった 2人にも 1台", { noEq: true }))
  },
  "算数/図形/en_kyu01": {
    1: { fig: CI("rd", { d: "14cm", r: "？" }) }, 2: { fig: CI("rd", { d: "？", r: "9cm" }) },
    6: { fig: CI("nest", { big: "直径 24cm", small: "半径 ？", ratio: 0.25 }), explain_fig: CI("nest", { big: "半径 12cm", small: "12 ÷ 4 ＝ 3cm", ratio: 0.25 }, "直径 → 半径に 直してから 4で わる") },
    7: { fig: CI("row", { n: 4, d: "直径 6cm", w: "？cm" }) },
    8: { fig: CI("row", { n: 5, d: "半径 ？", w: "40cm", half: true }), explain_fig: CI("row", { n: 5, d: "直径 8cm", w: "40cm" }, "40 ÷ 5 ＝ 8（直径）→ 半径は 4cm") },
    9: { fig: CI("chain", { rs: [3, 5], labels: ["半径 3cm", "半径 5cm"], mid: "？cm" }) },
    10: { fig: CI("chain", { rs: [4, 9], labels: ["半径 ？", "半径 9cm"], mid: "13cm" }) }
  },
  /* ---------------- 2026-11-27 面積の たんい（算数 面積テストの × から） ---------------- */
  "算数/面積/menseki_tani01": {
    0: { explain_fig: { t: "unitladder", hi: 1, cap: "1m² ＝ 100cm × 100cm ＝ 10000cm²" } },
    2: { explain_fig: { t: "unitladder", hi: 3, cap: "1ha ＝ 1辺 100m ＝ 100a" } },
    4: { explain_fig: { t: "unitladder", hi: 3, cap: "1辺の 長さで おぼえる" } },
    9: { fig: { t: "halfgrid", cols: 4, rows: 4, cells: [[1, 1, "br"], [2, 1, "bl"], [1, 2, "f"], [2, 2, "f"], [1, 3, "f"], [2, 3, "f"]] }, explain_fig: { t: "halfgrid", cols: 4, rows: 4, mark: 1, cells: [[1, 1, "br"], [2, 1, "bl"], [1, 2, "f"], [2, 2, "f"], [1, 3, "f"], [2, 3, "f"]], cap: "4 ＋ 半分 2つ（＝1）＝ 5cm²" } },
    10: { fig: { t: "halfgrid", cols: 5, rows: 4, cells: [[0, 1, "br"], [0, 2, "tr"], [1, 1, "f"], [2, 1, "f"], [3, 1, "f"], [1, 2, "f"], [2, 2, "f"], [3, 2, "f"], [4, 1, "bl"], [4, 2, "tl"]] }, explain_fig: { t: "halfgrid", cols: 5, rows: 4, mark: 1, cells: [[0, 1, "br"], [0, 2, "tr"], [1, 1, "f"], [2, 1, "f"], [3, 1, "f"], [1, 2, "f"], [2, 2, "f"], [3, 2, "f"], [4, 1, "bl"], [4, 2, "tl"]], cap: "6 ＋ 半分 4つ（＝2）＝ 8cm²" } },
    11: { explain_fig: { t: "unitladder", cap: "小さい じゅん" } },
    12: { fig: { t: "unitblocks", r: 2, c: 2, wl: "20m", hl: "20m", side: "10m", fill: 0 }, explain_fig: { t: "unitblocks", r: 2, c: 2, wl: "20m", hl: "20m", side: "10m", unit: "1a", cap: "2 × 2 ＝ 4こ → 4a" } },
    13: { explain_fig: { t: "unitblocks", r: 3, c: 3, wl: "30m", hl: "30m", side: "10m", unit: "1a", cap: "3 × 3 ＝ 9 → 9a" } },
    14: { explain_fig: { t: "unitblocks", r: 4, c: 6, wl: "600m", hl: "400m", side: "100m", unit: "1ha", cap: "4 × 6 ＝ 24 → 24ha" } },
    15: { explain_fig: { t: "unitblocks", r: 2, c: 2, wl: "20m", hl: "20m", side: "10m", unit: "1a", cap: "長さ 2倍 × 2倍 → 広さ 4倍" } },
    17: { fig: { t: "pond", wl: "200m", hl: "300m", pl: "池 20a" }, explain_fig: { t: "pond", wl: "200m（10mが 20こ）", hl: "300m", pl: "−20a", rl: "のこり 580a", cap: "30×20＝600a、600−20＝580a" } }
  },
  /* ---------------- 2026-11-25 L字の 面積（学級通信 No.127） ---------------- */
  "算数/面積/menseki_lji01": {
    1: { fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3 }, explain_fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3, mode: "sub", cap: "10×8 − 4×3 ＝ 68cm²" } },
    2: { fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3 }, explain_fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3, mode: "split", cap: "6×8 ＋ 4×5 ＝ 68cm²" } },
    3: { fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3 }, explain_fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3, mode: "sub", cap: "大きい 四角 − ない ところ" } },
    4: { fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3 }, explain_fig: { t: "lshape", w: 10, h: 8, nw: 4, nh: 3, mode: "sub", cap: "4×3 ＝ 切りとった ところ" } },
    5: { fig: { t: "lshape", w: 9, h: 7, nw: 5, nh: 4 }, explain_fig: { t: "lshape", w: 9, h: 7, nw: 5, nh: 4, mode: "split", cap: "4×7 ＋ 5×3 ＝ 43cm²" } },
    6: E({ t: "row", items: [{ t: "lshape", w: 10, h: 8, nw: 4, nh: 3, mode: "split", cap: "分けて 足す 68" }, { t: "lshape", w: 10, h: 8, nw: 4, nh: 3, mode: "sub", cap: "取りのぞく 68" }] }),
    12: { fig: { t: "pond", wl: "5cm", hl: "4cm", pl: "3cm²" }, explain_fig: { t: "pond", wl: "5cm", hl: "4cm", pl: "−3cm²", rl: "20−3＝17", cap: "全体 20cm² − 池 3cm²" } },
    13: { fig: { t: "pond", wl: "2cm", hl: "？cm", pl: "4cm²", rl: "4cm²" }, explain_fig: { t: "pond", wl: "2cm", hl: "4cm", pl: "4cm²", rl: "4cm²", cap: "4＋4＝8、8÷2＝4cm" } },
    14: { fig: { t: "pond", wl: "？cm", hl: "3cm", pl: "3cm²", rl: "のこり 9cm²" }, explain_fig: { t: "pond", wl: "4cm", hl: "3cm", pl: "3cm²", rl: "9cm²", cap: "9＋3＝12、12÷3＝4cm" } }
  },
  "算数/グラフ/oresen_yomi01": {
    0: { fig: GY() }, 1: GYQ({ vals: [2], unit: "人" }), 2: GYQ({ vals: [6], unit: "人" }), 3: GYQ({ vals: [4, 5], unit: "人", hi: [4, 5] }),
    4: GYQ({ vals: [2, 3], unit: "人", hi: [2, 3] }, "10人 ふえた"), 5: GYQ({ vals: [6, 7], unit: "人", hi: [6, 7] }, "6人 へった"), 6: GYQ({ hi: [4, 5] }, "横に まっすぐ ＝ 変わらない"),
    7: GYQ({ vals: [0, 6], unit: "人" }, "22 − 6 ＝ 16人"), 8: GYQ({ vals: [3, 6], unit: "人" }, "22 − 18 ＝ 4人"), 9: E(GY({ hi: [2, 3] }, "急 ＝ 変わり方が 大きい"))
  },
  /* ---------------- 2026-10-03 2年の 漢字（9級 だい1回） ---------------- */
  "漢検/9級/dai1kai": {
    0: KC("細", "サイ", "ほそい・こまかい", ["細い 糸", "細工"]), 1: KC("谷", "コク", "たに", ["谷川", "谷そこ"]), 2: KC("弟", "ダイ・テイ", "おとうと", ["兄弟", "弟子"]),
    3: KC("船", "セン", "ふね・ふな", ["風船", "船長"]), 4: KC("晴", "セイ", "はれる", ["晴天", "晴れ"]), 5: KC("雲", "ウン", "くも", ["雨雲", "入道雲"]),
    6: KC("兄", "キョウ・ケイ", "あに", ["兄弟", "兄さん"]), 7: KC("姉", "シ", "あね", ["姉妹", "姉さん"]), 8: KC("妹", "マイ", "いもうと", ["姉妹", "弟と 妹"]),
    9: KC("寺", "ジ", "てら", ["お寺", "寺院"])
  }
};
