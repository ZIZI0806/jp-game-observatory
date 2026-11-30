/* ============================================================
 * 日本ゲーム観測台 / Japan Game Observatory
 * 数据文件 — 由每日自动巡检任务维护
 * 最后更新: 2026-11-07
 *
 * 数据结构:
 *   meta    — 元信息与数据源清单
 *   games[] — 作品条目
 *     announceDate — 作品情报的发表 / 更新日（作品侧时间）
 *     capturedAt   — 本条目最后一次被巡检抓取（写入）的日期（观测台侧时间）
 *                    排序「最新抓取」= capturedAt 倒序 → announceDate 倒序；
 *                    每次巡检只对新收录 / 有情报更新的条目重置为该次运行日期。
 *     hype  — 全球舆论期待度评分 (0-100, 定性综合评估, 见 signals 依据)
 * ============================================================ */

window.OBSERVATORY = {

  meta: {
    updatedAt: "2026-11-30T19:05:00+08:00",
    edition: "2026-11-30",
    window: "2026-09-30 ~ 2026-11-30（滚动最近 2 个月）",
    sources: [
      { name: "Famitsu (週刊ファミ通)", url: "https://www.famitsu.com/" },
      { name: "AppBank ゲーム", url: "https://www.appbank.net/category/game" },
      { name: "Anime News Network", url: "https://www.animenewsnetwork.com/" },
      { name: "Nintendo Everything", url: "https://nintendoeverything.com/" },
      { name: "GameApps.hk", url: "https://www.gameapps.hk/" },
      { name: "PR TIMES", url: "https://prtimes.jp/" },
      { name: "4Gamer.net", url: "https://www.4gamer.net/" },
      { name: "Quest Board.JP 日刊", url: "https://quest-board.jp/" },
      { name: "GameMeca", url: "https://www.gamemeca.com/" },
      { name: "GameBiz（手游/在线ゲーム）", url: "https://gamebiz.jp/" },
      { name: "QooApp（スマホゲーム情報）", url: "https://www.qoo-app.com/" }
    ],
    hypeFormula: "期待度=日本侧信号(Famitsu读者期待榜票数)×40% + 全球媒体覆盖广度×30% + 社媒/预告片声量×30%。均为公开信号定性评估,非平台真实流量数据。"
  },

  /* ---------------------------------------------------------
   * A. 新作发表 — 本期首次公开的作品
   * ------------------------------------------------------- */
  games: [
    {
      id: "hakuoki-ibun-berezinsky-no-majo",
      kv: "assets/kv/hakuoki-ibun-berezinsky-no-majo.jpg",
      kvSrc: "公式サイト",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-08-27（発売当日）",
      capturedAt: "2026-09-18",
      title: { jp: "薄桜鬼異聞 ベレジンスキーの魔女", cn: "薄樱鬼异闻 贝雷金斯基的魔女", en: "Hakuoki Ibun: Berezinsky no Majo" },
      genre: "女性向けドラマティック ADV",
      platforms: ["Nintendo Switch"],
      release: "2026-08-27（発売済み。Nintendo Switch / Switch Lite）",
      releasePrecision: "日",
      summary: "《薄樱鬼》系列外传，舞台从幕末日本搬到 19 世纪初的东欧边境：拿破仑麾下法军东进的传闻四起，惧怕侵略的人们依古老约定，向统治ベレジンスキー 边境伯领的神秘领主献上「供牺」以求护城，被选中的是无依无靠、住在修道院的少女サラ・デュドネ。抱着赴死之心前往的她，面对的却是与吸血鬼领主始料未及的日子；不久法军逼近，又出现猎杀吸血鬼的神秘部队，主人公被迫在「饮下吸血鬼之血与其并肩作战」与「不断供血、让对方继续背负大罪而战」之间作出选择。由系列综合监督藤澤経清与系列御用插画薄葉カゲロー 组合制作，属女性向戏剧性 ADV、单人游玩，故事时间点约在日本幕末前 50 年，描写「变若水」的起源。2026-08-27 已在 Nintendo Switch / Switch Lite 发售，通常版与下载版 8,580 日元、特装版 10,780 日元（均含税），CERO C。",
      highlight: "【発売 2026-08-27】已在 Nintendo Switch 发售（通常版与下载版 8,580 日元／特装版 10,780 日元、CERO C），并发售纪念赠品活动进行中。　系列综合监督藤澤経清＋角色插画薄葉カゲロー 的「原味」组合是老粉买单点，但把舞台搬离幕末、换掉新选组，是系列外传里跨度最大的一次尝试。",
      console: {
        status: "2026-08-27 発売済み",
        os: ["Nintendo Switch"],
        monetization: "パッケージ版・ダウンロード版。通常版／DL 版 8,580 円（税込）、特装版 10,780 円（税込）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（日本語のみ）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "『薄桜鬼』シリーズの外伝。幕末より約 50 年前の東欧を舞台に、根幹設定「変若水」の起源を描く",
          "シリーズ綜合ディレクター・藤澤経清とキャラクターイラスト・薄葉カゲロー の本線スタッフが担当",
          "「供犠」として吸血鬼の領主のもとへ送られた少女サラ・デュドネを主人公にした女性向けドラマティック ADV",
          "吸血鬼と共に戦うか、血を与え続けて大罪を重ねさせるか、という二択が物語の軸",
          "主題歌「Difinitive Time」（歌：小岩井ことり）／「Velours」（歌：瑞葵／UNIDOTS）",
          "1 人プレイ専用、CERO「C」（15 才以上対象）"
        ],
        synopsis: "19 世紀初頭の旧東欧。ナポレオン率いるフランス軍の進軍の噂が立つ中、侵略を恐れる人々は古の約束に従い、ベレジンスキー辺境伯領を治める謎の領主に「供犠」を差し出して街を守ろうとしていた。選ばれたのは身寄りもなく修道院に住む少女サラ・デュドネ。街と人々のため死を覚悟して向かった彼女を待っていたのは、謎の領主――吸血鬼――との思いもかけない日々だった。やがて迫り来るフランス軍と、吸血鬼を狩る謎の部隊。主人公は選択を迫られる。",
        ipSource: "『薄桜鬼』シリーズ（アイディアファクトリー／オトメイト）の外伝",
        series: "『薄桜鬼』シリーズは 2008 年に第 1 作が発売された乙女向けゲーム。本作は幕末より約 50 年前の東欧を舞台にした外伝で、「変若水」の起源を描く位置づけ",
        cast: "前野智昭／鈴木崚汰／八代拓／岡本信彦／古川慎 ほか"
      },
      news: [
        { source: "PR TIMES（発売記念プレゼントキャンペーン・商品概要）", url: "https://prtimes.jp/main/html/rd/p/000001021.000080401.html" },
        { source: "Ludens Media（最新 PV 公開と発売日・価格）", url: "https://www.ludens.com.tw/?p=41601/" }
      ],
      videos: [
        { label: "官方站（薄桜鬼異聞 ベレジンスキーの魔女）", platform: "官方站", url: "https://www.otomate.jp/witch_bere/" },
        { label: "官方 X（最新 PV と特典情報）", platform: "X", url: "https://x.com/WitchB_otomate" }
      ],
      hype: {
        score: 58,
        signals: [
          "『薄桜鬼』は 2008 年から続く乙女ゲームの代表 IP で、外伝ながら系列総監督＋御用イラストレーターの本線スタッフが担当",
          "シリーズの根幹設定「変若水」の起源を描く位置づけで、既存ファンの関心が集中しやすい",
          "乙女向けは国内市場が限定的で、海外展開や大型メディア露出は見込めない"
        ]
      },
      tags: ["新作", "女性向ADV", "Switch", "IP外传"]
    },
    {
      id: "kimi-ni-madoi-kimi-ni-oboreru",
      kv: "assets/kv/kimi-ni-madoi-kimi-ni-oboreru.jpg",
      kvSrc: "公式サイト",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-07-30（発売当日）",
      capturedAt: "2026-09-18",
      title: { jp: "君に惑い、君に溺れる。", cn: "为你迷惑、为你沉溺。", en: "Kimi ni Madoi, Kimi ni Oboreru." },
      genre: "女性向け恋愛 ADV",
      platforms: ["Nintendo Switch"],
      release: "2026-07-30（発売済み。Nintendo Switch / Switch Lite）",
      releasePrecision: "日",
      summary: "Otomate 乙女向品牌「オトメイト・バースプロジェクト」的第 1 弹，也是该品牌首款以男女 OmegaVerse（ABO）为题材的乙女游戏。主人公一直以不带「バース性」的状态生活，某天突然被告知自己是 Omega，并被摊上「没有「番」的 Omega 会在 25 岁前死去」这一事实；为了活下去她开始寻找成为自己「番」的对象，回到睽违 5 年的故乡与疏远已久的旧友重逢，在淡薄的恋心与压不住的本能之间摇摆。导演大山小波、原画董火、剧本由合同会社 Re,AER 负责，开场主题歌「青が灯る」由 riya（eufonius）演唱、片尾曲「ここから」由八木ましろ 演唱。女性向恋爱 ADV、单人游玩，CERO D（17 岁以上）。2026-07-30 已在 Nintendo Switch / Switch Lite 发售，通常版与下载版 8,580 日元、特装版 10,780 日元（均含税）。",
      highlight: "【発売 2026-07-30】已在 Nintendo Switch 发售（通常版与下载版 8,580 日元／特装版 10,780 日元、CERO D），初回封入特典为可在 Switch 上收听的数字语音剧。　「オトメイト・バースプロジェクト」第 1 弹、也是该品牌首款 OmegaVerse 题材 —— 把 CERO 拉到 D 档（17 岁以上）是 Otomate 面向成人向恋爱题材的一次明确转向。",
      console: {
        status: "2026-07-30 発売済み",
        os: ["Nintendo Switch"],
        monetization: "パッケージ版・ダウンロード版。通常版／DL 版 8,580 円（税込）、特装版 10,780 円（税込）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（日本語のみ）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "オトメイト 初の、男女のオメガバースを題材にした乙女ゲーム（「オトメイト・バースプロジェクト」第 1 弾）",
          "「番のいないオメガは 25 歳までに死んでしまう」という設定を軸に、番を探す物語を描く",
          "ディレクター：大山小波、原画：董火、アシスタントディレクター／シナリオ監修：一ジョー、シナリオ：合同会社 Re,AER",
          "オープニングテーマ「青が灯る」（歌：riya／eufonius）、エンディングテーマ「ここから」（歌：八木ましろ）",
          "初回封入特典はデジタルボイスドラマ（Nintendo Switch 本体で視聴、ダウンロード期限 2026-10-28）",
          "1 人プレイ専用、CERO「D」（17 才以上対象）"
        ],
        synopsis: "ずっとバース性を持たずに生きてきた主人公は、ある日突然オメガだと告げられた。「番のいないオメガは 25 歳までに死んでしまう」――その事実を突きつけられた彼女は、生きるために番となる相手を探すことに。そして 5 年ぶりに帰省した地元で、疎遠になっていた友人たちと再会する。彼らと接するうちに胸の内に湧いてくる淡い恋心、そして抑えられない本能。その先に求めるのは、ただひとりの番。",
        ipSource: "オリジナル（アイディアファクトリー／オトメイト）",
        series: "「オトメイト・バースプロジェクト」第 1 弾。オトメイト が初めてオメガバースを題材にした乙女ゲーム作品",
        cast: "棗陽凪：千葉翔也／瀬尾叶多：堀江瞬／日下部恭也：熊谷健太郎／露木理都：大塚剛央／山科瑛：小林千晃"
      },
      news: [
        { source: "PR TIMES（発売記念プレゼントキャンペーン・商品概要）", url: "https://prtimes.jp/main/html/rd/p/000001037.000080401.html" },
        { source: "GameHack（本日発売・キャラクター PV と商品概要）", url: "https://gamehack.jp/380064" },
        { source: "Ludens Media（発売日決定と予約特典）", url: "https://www.ludens.com.tw?p=35427/" }
      ],
      videos: [
        { label: "官方站（君に惑い、君に溺れる。）", platform: "官方站", url: "https://www.otomate.jp/kiminimadoi/" },
        { label: "官方 X（キャラクター PV と特典情報）", platform: "X", url: "https://x.com/KK_otomate" }
      ],
      hype: {
        score: 55,
        signals: [
          "オトメイト初のオメガバース題材で、乙女ゲーム界では話題性の高い切り口",
          "千葉翔也・堀江瞬・熊谷健太郎・大塚剛央・小林千晃と現行の人気声優を揃えた",
          "CERO「D」（17 才以上）と対象年齢を上げた設計で、成人向け恋愛路線への転換を示す",
          "題材の特殊性からプレイヤー側の好みが分かれ、幅広い層への波及は限定的"
        ]
      },
      tags: ["新作", "女性向ADV", "Switch", "新IP"]
    },
    {
      id: "black-wolves-saga-switch",
      kv: "assets/kv/black-wolves-saga-switch.jpg",
      kvSrc: "公式サイト",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-10（発売当日）",
      capturedAt: "2026-09-18",
      title: { jp: "BLACK WOLVES SAGA -Weiβ und Schwarz- for Nintendo Switch", cn: "BLACK WOLVES SAGA -Weiβ und Schwarz- for Nintendo Switch", en: "Black Wolves Saga: Weiss und Schwarz - for Nintendo Switch" },
      genre: "乙女向けダークゴシックファンタジー ADV",
      platforms: ["Nintendo Switch"],
      release: "2026-09-10（発売済み。Nintendo Switch / Switch Lite）",
      releasePrecision: "日",
      summary: "「オトメイト グラフィティ」移植企划的第 12 弹，把 Rejet 的乙女向暗黑哥特幻想 ADV『BLACK WOLVES SAGA』PS Vita 版的两部作品《-Bloody Nightmare-》与《-Last Hope-》合为一张卡带搬上 Nintendo Switch。舞台是「ウェブリン」与狼种共处的世界：刚满 16 岁、首次获准外出的少女被狼种青年掳走，在各方思虑交错的外界逐渐得知ウェブリン 的真相。插画由黒裄 担当，主题歌《Anesthesia》与《OATH》以及插入歌全部由 lasah 演唱。乙女向暗黑哥特幻想 ADV、单人游玩，CERO D（17 岁以上），全语音。2026-09-10 已在 Nintendo Switch / Switch Lite 发售，通常版与下载版 7,700 日元、特装版 9,900 日元（均含税）。",
      highlight: "【発売 2026-09-10】PS Vita 版两部作的 Switch 移植合集已发售（通常版 7,700 日元／特装版 9,900 日元、CERO D、全语音），为该移植产品线的第 12 弹。　版权表记为「©Rejet / IDEA FACTORY」—— IP 持有方是 Rejet，Otomate 在这条产品线里承担的是移植与发行，登记厂商时不能把 IP 归属算到アイディアファクトリー 头上。",
      console: {
        status: "2026-09-10 発売済み",
        os: ["Nintendo Switch"],
        monetization: "パッケージ版・ダウンロード版。通常版／DL 版 7,700 円（税込）、特装版 9,900 円（税込）",
        developer: "Rejet／オトメイト（アイディアファクトリー）",
        publisher: "アイディアファクトリー",
        region: "日本（日本語のみ）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "PS Vita 版『BLACK WOLVES SAGA -Bloody Nightmare-』『-Last Hope-』を 1 本にまとめた Nintendo Switch 移植",
          "「オトメイト グラフィティ」移植企画の第 12 弾",
          "16 歳の誕生日に狼種の青年に攫われた少女が、ウェブリンの真実を知るダークゴシックファンタジー",
          "イラストレーター：黒裄",
          "主題歌・挿入歌をすべて lasah が担当（「Anesthesia」「OATH」「希望」「追憶」など）",
          "全編フルボイス、1 人プレイ専用、CERO「D」（17 才以上対象）"
        ],
        synopsis: "16 歳の誕生日。初めて外に出ることを許された日に、少女は狼種の青年に攫われてしまう。様々な思惑の絡み合う外界にて、彼女はウェブリンの真実を知る。",
        ipSource: "『BLACK WOLVES SAGA』（Rejet）。権利表記は「©Rejet / IDEA FACTORY」で、IP は Rejet が保有",
        series: "原作は Rejet の乙女向けダークゴシックファンタジー ADV。PS Vita 版 2 作をまとめた移植として、アイディアファクトリー の移植企画「オトメイト グラフィティ」から発売された",
        cast: "全編フルボイス（キャストの個別記載は公式商品情報になし）"
      },
      news: [
        { source: "PR TIMES（発売日・特典情報公開と予約開始）", url: "https://prtimes.jp/main/html/rd/p/000001018.000080401.html" },
        { source: "GameCal（移植元・開発／発売元と CERO 区分）", url: "https://www.gamecal.co.uk/game/black-wolves-saga-weib-und-schwarz-for-nintendo-switch" }
      ],
      videos: [
        { label: "VNDB（特装版・発売日・開発／発売元の登録情報）", platform: "数据库", url: "https://vndb.moe/r155195" },
        { label: "Questlog（移植元と発売日の登録情報）", platform: "数据库", url: "https://questlog.app/games/black-wolves-saga-weib-und-schwarz-for-nintendo-switch" }
      ],
      hype: {
        score: 48,
        signals: [
          "2012 年の PSP 版から続く固定ファンを持つ Rejet 作品の移植で、追加要素は限定的",
          "主題歌・挿入歌をすべて lasah が担当するなど音源面の作り込みは維持",
          "移植企画「オトメイト グラフィティ」の第 12 弾にあたり、新規層への波及は小さい"
        ]
      },
      tags: ["移植", "女性向ADV", "Switch"]
    },
    {
      id: "mix-dunk-king-of-basketball",
      kv: "assets/kv/mix-dunk-king-of-basketball.jpg",
      kvSrc: "sounova.com",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-26（予定どおり発売）",
      capturedAt: "2026-11-26",
      title: { jp: "MIX DUNK -KING OF BASKETBALL-", cn: "MIX DUNK -KING OF BASKETBALL-", en: "MIX DUNK -KING OF BASKETBALL-" },
      genre: "女性向け恋愛 ADV（スポーツ）",
      platforms: ["Nintendo Switch"],
      release: "2026-11-26（発売済み。Nintendo Switch / Switch Lite）",
      releasePrecision: "已发售",
      summary: "Otomate 首款运动题材乙女向恋爱 ADV，以男女混合的职业篮球联赛为舞台：主人公进入公司后，原本所属的球队因退出联赛而解散，她在现实与理想之间被迫抉择，仍继续追逐篮球梦，并与队友们在竞技与情感两条线上交错发展。由职业篮球队川崎ブレイブサンダース 与偶像团体 AKB48 共同监修，是乙女游戏里少见的跨界赞助型企划。角色原画中村龍德，声优为沢城千春、榎木淳弥、寺島拓篤、中島ヨシキ、杉田智和。2026-07-20 公布发售日，定为 2026-11-26 在 Nintendo Switch / Switch Lite 发售，通常版与下载版 8,580 日元、特装版 10,780 日元（均含税），预约受理中。",
      highlight: "【11-26 予定どおり発売】アイディアファクトリー（オトメイト）『MIX DUNK -KING OF BASKETBALL-』が 11-26 に Nintendo Switch / Switch Lite で発売された。通常版・DL 版 8,580 円、特装版・Digital Deluxe 10,780 円（いずれも税込）。　川崎ブレイブサンダース と AKB48 の監修による男女混合リーグもので、恋愛対象は 5 人（荒木五百都／窪田樹／倉野グレン／真子圭吾／中井祐也）。発売後の購入者キャンペーンで中村龍德 描き下ろし色紙とキャスト寄せ書き色紙が当たる。",
      console: {
        status: "2026-11-26 発売（販売中）",
        os: ["Nintendo Switch"],
        monetization: "パッケージ版・ダウンロード版。通常版／DL 版 8,580 円（税込）、特装版 10,780 円（税込）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（日本語のみ）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "オトメイト初のスポーツ（バスケットボール）題材の乙女ゲーム",
          "川崎ブレイブサンダース と AKB48 が監修するリアル連携企画",
          "男女混合のプロバスケットボールリーグを舞台に、競技と恋愛を両輪で描く",
          "キャラクター原画：中村龍德",
          "パッケージ版の予約特典はデジタルボイスドラマ、特装版はクリアチケットとサウンドトラック配信カード（BGM 50 曲）",
          "1 人プレイ専用"
        ],
        synopsis: "「最強の混合チームで勝利をつかめ!」を掲げ、川崎ブレイブサンダース を舞台にした女性向け恋愛 ADV。主人公は入社後に所属チームがリーグ撤退で解散し、現実と理想の間で選択を迫られながらもバスケットボールを追い続ける。男女混合リーグでチームメイトと共に逆境に立ち向かい、競技と恋愛が交錯する物語が展開する。",
        ipSource: "オリジナル（アイディアファクトリー／オトメイト）",
        series: "オトメイト が初めてスポーツを題材にした乙女ゲーム。川崎ブレイブサンダース と AKB48 の監修による外部連携が特徴",
        cast: "沢城千春／榎木淳弥／寺島拓篤／中島ヨシキ／杉田智和"
      },
      news: [
        { source: "Quest Board.JP（2026-11-26 発売当日の仕様・価格・購入者キャンペーン報道）", url: "https://quest-board.jp/en/quests/official-ideafactory-mix-dunk-king-of-basketball" },
        { source: "SouNova（11/26 発売決定と作品概要）", url: "https://sounova.com/game/mix-dunk-king-of-basketball-switch-announcement" },
        { source: "Yomimono（発売日発表と監修・キャスト情報）", url: "http://yomimono.id/otomate-s-basketball-romance-mix-dunk-launches-november-26" },
        { source: "SouNova（Dessert de Otomate 2026 発表 5 タイトル一覧）", url: "https://sounova.com/game/dessert-de-otomate-2026" }
      ],
      videos: [
        { label: "SouNova 报道（発売日・監修・予約特典）", platform: "媒体", url: "https://sounova.com/game/mix-dunk-king-of-basketball-switch-announcement" },
        { label: "Yomimono（発売日発表のまとめ）", platform: "媒体", url: "http://yomimono.id/tag/mix-dunk" }
      ],
      hype: {
        score: 52,
        signals: [
          "川崎ブレイブサンダース と AKB48 の監修によるリアル連携で、乙女ゲームとしては異例の話題性",
          "乙女ゲーム初の本格スポーツ題材という切り口で、新規層への訴求を狙う",
          "発売は 11/26 と先で、現時点で公開されているのは発売日・監修・特典が中心"
        ]
      },
      tags: ["定档", "女性向ADV", "Switch", "新作"]
    },

    /* ---------- 2026-09-15 粒度修正：TGS2026 出展名单拆分 ----------
     * 起因：NHN PlayArt 的 TGS2026 出展 3 款新作原先被合并写成 1 条条目，
     *       导致「1 作品 = 1 条目」失守，且 mobile 块内混着两款作品的数据。
     * 处置：删除合并条目，按作品各建 1 条；展会本身的信息移入 tgs.booths。
     * 同时补收此前完全漏收的 EXE ARENA（小厂新作、不在厂商册内）。 */

    {
      id: "touken-ranbu-pazugiri",
      kv: "assets/kv/touken-ranbu-pazugiri.jpg",
      kvSrc: "公式サイト",
      company: "EXNOA（DMM GAMES）／ NHN PlayArt",
      companyJp: "合同会社EXNOA（DMM GAMES）／ NHNプレイアート株式会社",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-09-24（iOS／Android／PC（DMM GAMES PLAYER）版の配信を開始）",
      capturedAt: "2026-09-24",
      title: { jp: "刀剣乱舞 ぱずぎり", cn: "刀剑乱舞 ぱずぎり", en: "Touken Ranbu Pazu-giri" },
      genre: "拼图 RPG（パズル RPG）",
      platforms: ["iOS", "Android", "PC（DMM GAMES PLAYER）"],
      release: "2026-09-24（配信開始済み）",
      releasePrecision: "日",
      summary: "《刀剑乱舞 ONLINE》首款拼图派生作。世界观、剧本与角色设计由 Nitroplus 监修，拼图部分的开发由 NHN PlayArt 负责，合同会社 EXNOA 开发运营。核心玩法是把盘面上同色的「刀垣」连成一线发动连续斩击，刀剑男士以 Q 版形象登场，可编组能力各异的刀剑男士出战；每日游玩会被记录进「活动日志」，保留战斗记录与角色成长轨迹。2026-07-12 开放事前登录，9 月中旬事前登录人数已突破 40 万，官方随即加开 50 万档奖励（含稀有刀剑男士「三日月宗近（战斗服）」）。",
      highlight: "【2026-09-24 配信開始】9 月 24 日、iOS／Android／PC（DMM GAMES PLAYER）版の配信が開始された。開始時点でメインストーリー第 3 章までと刀剣男士 42 振（うち希少枠 5 振）が実装され、10-14 には絵巻装束の追加実装が予定されている。　【TGS2026 9/20】15:40 の「刀剣乱舞ONLINE×ぱずぎり」合同主舞台で配信日が 2026-09-24 に確定、事前登録は 50 万を突破。開始時点でメインストーリー第 3 章まで（桃太郎・一寸法師・浦島太郎）、刀剣男士 42 振が実装され、うち希少枠が 5 振（三日月宗近・歌仙兼定・一期一振・乱藤四郎・太郎太刀）。10-14 には第 2 章「一寸法師」着想の絵巻装束の追加実装が告知され、『刀剣乱舞ONLINE』連動キャンペーンでは新刀剣男士の引換券が 10-06 まで配布される。　【TGS2026 9/17】NHN PlayArt 展位（2 号馆）提供试玩，9/20 15:40 DMM GAMES 主舞台举办特别舞台（鳥海浩輔・濱健人・田所陽向＋小坂崇氣／伊藤真和），展位任务集章可换限定卡组。　《刀剑乱舞》IP 首次进入拼图品类，事前登录一个多月破 40 万，是本期女性向市场最大的单一新品。",
      mobile: {
        status: "正式サービス中（2026-09-24 に iOS／Android／PC 版の配信を開始）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり）",
        preReg: {
          open: false,
          since: "2026-07-12",
          reward: "累計登録者数に応じて段階配布。10万人：事前登録限定召喚券×10／宝玉×100、20万人：同×20／宝玉×200、30万人：同×30／宝玉×300／刀剣男士必中召喚券×1。40万人を突破したことで50万人档を追加し、達成時は事前登録専用召喚券×50／宝玉×500／必中刀剣男士召喚券×1／希少刀剣男士「三日月宗近（戦闘服）」×1を配布。2026-09-24 の配信開始をもって受付を終了した"
        },
        developer: "NHNプレイアート株式会社（パズル部分の開発）／ 合同会社EXNOA（開発運営）",
        publisher: "合同会社EXNOA（DMM GAMES）",
        region: "日本（日本語のみ）",
        distribution: "App Store / Google Play／PC（DMM GAMES PLAYER 版）",
        ipSource: "『刀剣乱舞 ONLINE』（2015年1月14日サービス開始。DMM GAMES × Nitroplus 開発、合同会社EXNOA 運営）。本作は同 IP を題材に、パズル部分の開発を NHN PlayArt が担当する",
        series: "『刀剣乱舞』は刀剣男士を育成するシミュレーションゲームとして2015年に始まり、アニメ・舞台・ミュージカルへ展開する長期 IP。2025年に10周年、2026年1月14日に11周年を迎え、その記念生配信で本作が発表された。シリーズとしてパズルジャンルに進出するのは初",
        features: [
          "盤面上の同色の敵「刀垣」をなぞって連続斬撃を発動するパズル RPG",
          "刀剣男士はミニキャラ（Q 版）で登場し、それぞれ固有の能力と密技・新形態を持つ",
          "必殺奥義で敵をまとめて一掃でき、軽度プレイヤーでも扱いやすい操作を志向",
          "刀剣男士を編成して部隊を組み、歴史を改変から守るストーリーを進める",
          "日々のプレイが「活動日誌」に記録され、戦闘記録・刀剣男士の成長・交流の瞬間が残る",
          "TGS2026 は DMM GAMES の出展エリアで試遊を用意。9月20日 15:40 から主舞台で特別ステージを開催"
        ],
        synopsis: "歴史を書き換えようとする者たちに対し、審神者が刀剣男士を率いて立ち向かう。これまでの育成シミュレーションとは異なり、同色の「刀垣」を連結させて「すぱすぱ」と斬り倒すパズルバトルが中心で、刀剣男士ごとに異なる能力を組み合わせて部隊を編成する。",
        cast: "三日月宗近 役：鳥海浩輔、陸奥守吉行 役：濱健人、二条貞宗 役：田所陽向（TGS2026 特別ステージ出演者の発表より）"
      },
      console: {
        status: "2026-09-24 配信開始（配信中。PC 版は DMM GAMES PLAYER 版）",
        os: ["PC（DMM GAMES PLAYER 版）"],
        monetization: "基本無料（アイテム課金あり）。パッケージ販売はなし",
        developer: "NHNプレイアート株式会社（パズル部分の開発）／ 合同会社EXNOA（開発運営）",
        publisher: "合同会社EXNOA（DMM GAMES）",
        region: "日本（日本語のみ）",
        distribution: "ダウンロード（DMM GAMES PLAYER）",
        stores: ["DMM GAMES"],
        features: [
          "スマホ版と同一内容を PC（DMM GAMES PLAYER 版）で遊べる構成",
          "盤面上の同色の「刀垣」を連結させて連続斬撃を発動するパズル RPG",
          "刀剣男士を編成して部隊を組み、歴史を改変から守るストーリーを進める",
          "毎日のプレイが「活動日誌」に記録される",
          "9月20日 15:40 から TGS2026 主舞台で特別ステージを開催"
        ],
        synopsis: "『刀剣乱舞 ONLINE』の刀剣男士がミニキャラで登場するパズル RPG。同色の「刀垣」をなぞって連続斬撃を放ち、歴史を改変しようとする敵に立ち向かう。PC では DMM GAMES PLAYER 版として配信される予定。",
        ipSource: "『刀剣乱舞 ONLINE』（合同会社EXNOA／Nitroplus）",
        series: "シリーズ初のパズルジャンル進出。開発は NHN PlayArt、世界観・脚本・キャラクターデザインは Nitroplus が担当",
        cast: "三日月宗近 役：鳥海浩輔、陸奥守吉行 役：濱健人、二条貞宗 役：田所陽向"
      },
      news: [
        { source: "QooApp（事前登録開始・システム紹介）", url: "https://news.qoo-app.com/post/440436" },
        { source: "Holiday Travel（TGS2026 出展・40万人突破と50万人档）", url: "https://www.haveagood-holiday.com/zh-TW/articles/touken-ranbu-pazugiri-tokyo-game-show-2026-booth" },
        { source: "Ludens Media（事前登録と多平台展開）", url: "https://www.ludens.com.tw/touken-ranbu-pazzugiri-pre-registration" },
        { source: "Yomimono（TGS2026 主舞台で配信日 09-24 と実装内容を発表／4Gamer.net 出典）", url: "https://www.yomimono.id/touken-ranbu-pazugiri-sets-september-24-release-with-42-touken-danshi" }
      ],
      videos: [
        { label: "官方 PV（Q 版刀剑男士与消除战斗实机）", platform: "官方 YouTube", url: "https://www.youtube.com/@touken_puzzle" },
        { label: "官方站（刀剣乱舞 ぱずぎり）", platform: "官方站", url: "https://touken-puzzle.com" }
      ],
      hype: {
        score: 64,
        signals: [
          "事前登録が一個月余りで40万人を突破、50万人档まで追加",
          "『刀剣乱舞』は10周年を越えた長期 IP で女性向け市場の基盤が厚い",
          "TGS2026 の主舞台に特別ステージを用意（出演声優3名＋プロデューサー）",
          "配信時期は「2026年内」で、日付はまだ未公表"
        ]
      },
      tags: ["新作", "手游", "跨平台", "パズルRPG", "刀剣乱舞", "TGS2026"]
    },

    {
      id: "over-rush",
      kv: "assets/kv/over-rush.jpg",
      kvSrc: "公式サイト",
      company: "NHN PlayArt",
      companyJp: "NHNプレイアート株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-09-17（TGS2026 でオープンβテスト開始）",
      capturedAt: "2026-09-19",
      title: { jp: "OVER RUSH", cn: "OVER RUSH", en: "OVER RUSH" },
      genre: "高速卡牌对战 RPG（カードバトル RPG）",
      platforms: ["iOS", "Android"],
      release: "2026年冬（予定）",
      releasePrecision: "季",
      summary: "NHN PlayArt 的完全新作卡牌战斗 RPG，在 2026-09-02 的 TGS2026 出展发表中首次公开。官方定位为「高速カードバトル RPG」，玩法特征是玩家与新登场的 AI 机器人协力作战。「高速」指向卡牌效果与发动时机的紧凑对决。本作与《刀剑乱舞 ぱずぎり》《幻想世界的软绵绵波呦》同为该社时隔 8 年重返 TGS 时公开的 3 款新作，TGS2026 在 2 号馆 NHN PlayArt 展台提供试玩。",
      highlight: "【TGS2026 9/18】オープンβテストが 2026-09-17 に開始。NHN PlayArt 展位（2 号馆）将它放在 4 款运营中作品之外的 3 个未上线席位之一提供试玩，是该社时隔 8 年重返 TGS 的展台构成部分。　IP 背书为零的原创卡牌对战，是 NHN PlayArt 在拼图品类之外开辟的新战线。",
      mobile: {
        status: "オープンβテスト実施中（2026-09-17 開始／正式サービスは 2026 年冬予定）",
        os: ["iOS", "Android"],
        monetization: "未公表（基本無料＋アイテム課金型と見られる）",
        preReg: {
          open: false,
          reward: "2026-09 時点で事前登録の開始は未発表。TGS2026 の NHN PlayArt ブース（第2ホール）で試遊を出展予定"
        },
        developer: "NHNプレイアート株式会社",
        publisher: "NHNプレイアート株式会社",
        region: "日本",
        distribution: "App Store / Google Play（予定。詳細は続報待ち）",
        ipSource: "NHN PlayArt の完全新規オリジナル IP",
        series: "NHN PlayArt は『#コンパス』（累計2,000万DL）『妖怪ウォッチ ぷにぷに』（国内3,600万DL）『DISSIDIA DUELLUM FINAL FANTASY』を運営。本作は同社が8年ぶりに TGS へ復帰するタイミングで初公開された新作3本のうちの1本",
        features: [
          "カードの効果と発動タイミングを読み合う高速なカードバトル RPG",
          "新たな AI ロボットと協力して戦うことが本作の特徴とされる",
          "TGS2026 の NHN PlayArt ブース（第2ホール）で試遊を出展",
          "同社の新作3本（刀剣乱舞 ぱずぎり／幻想世界のぷちぽよん／OVER RUSH）の1本として同時初公開された"
        ],
        synopsis: "カードの効果と発動のタイミングを読み合う高速カードバトル RPG。プレイヤーは新たな AI ロボットと協力して戦う。2026-09-02 の TGS2026 出展発表で初公開され、ゲーム内容の詳細は会場と続報で順次公開される見込み。",
        cast: "未発表"
      },
      news: [
        { source: "Inven Global（TGS2026 出展・三款新作首次公开）", url: "https://www.invenglobal.com/articles/25465/nhn-playart-to-exhibit-at-tgs-for-first-time-in-8-years-unveiling-7-titles" },
        { source: "Third News（OVER RUSH＝高速卡牌对战 RPG／与新型 AI 机器人协力）", url: "https://third-news.com/article/b628cf02-a5ca-11f1-812f-9ca3ba08e13f" },
        { source: "Chosun Biz（NHN PlayArt TGS2026 三款新作发表）", url: "https://biz.chosun.com/en/en-it/2026/09/02/P2P5LCCVNRGAZATCJGRTWHKYD4/" },
        { source: "Yomimono（NHN PlayArt の TGS2026 出展 7 タイトルと OVER RUSH のオープンβ開始）", url: "https://www.yomimono.id/nhn-playart-returns-to-tokyo-game-show-with-seven-titles" },
      ],
      videos: [
        { label: "TGS2026 出展阵容报道（三款新作首次公开）", platform: "媒体", url: "https://en.edaily.co.kr/news/eda202609025197" },
        { label: "NHN PlayArt 官方站（TGS2026 特设页）", platform: "官方站", url: "https://www.nhn-playart.com/" }
      ],
      hype: {
        score: 50,
        signals: [
          "NHN PlayArt 在拼图品类有成熟用户盘，但卡牌对战是该公司的新战线",
          "TGS2026 三款新作同时首发，展台曝光集中",
          "公式の配信日・事前登録はいずれも未発表で、情報量はまだ薄い"
        ]
      },
      tags: ["新作", "手游", "カードバトル", "NHN", "TGS2026"],
      caution: "オープンβテストは 2026-09-17 開始。正式サービスの配信日・事前登録の扱いは NHN PlayArt から公式発表されていない",
    },

    {
      id: "exe-arena",
      kv: "assets/kv/exe-arena.jpg",
      kvSrc: "saiganak.com",
      company: "BOUNTYKINDS SOLUTIONS",
      companyJp: "BOUNTYKINDS SOLUTIONS INC.（日本語表記は未確認）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-30（正式サービス開始 12:00）",
      capturedAt: "2026-10-30",
      title: { jp: "EXE ARENA", cn: "EXE ARENA", en: "EXE ARENA" },
      genre: "策略卡牌 × 实时动作（リアルタイムカードアクション）",
      platforms: ["iOS", "Android"],
      release: "2026-10-30（iOS／Android 正式サービス開始）",
      releasePrecision: "日",
      summary: "BOUNTYKINDS SOLUTIONS 开发发行的实时卡牌动作手游，把卡组构筑的策略性与实时操作融合——卡牌的摆放位置与发动时机直接左右战局。世界观与角色设计由曾参与《FINAL FANTASY VII》《FINAL FANTASY VIII》《クロノ・トリガー》的 Nakatani Yukio 监修，制作人为松林悠太（前 Good 8 Squad 社长，电竞业务出身）。部分卡牌以区块链形式记录、可作为玩家自有的数字资产交易，并计划导入观战投注功能。2026-10-30 12:00 正式开服（前一日 10-29 12:00 起 App Store／Google Play 已可下载，开服前为维护期）；TGS2025（09-W09）与 TGS2026（11 号馆 11-E08）两届连续出展并提供试玩。",
      highlight: "【10-30 12:00 正式サービス開始】Bountykinds Solutions が『EXE ARENA』の正式サービスを 10 月 30 日 12 時に開始した。前日 10-29 12 時から App Store／Google Play でアプリのダウンロードが始まっており、開服までの間はメンテナンス扱いだった。　カードの戦略性とリアルタイム操作を組み合わせ、升目状のフィールドを移動しながら回避とカード攻撃を切り替える。デッキ構築と発動タイミングの判断が勝敗を分ける設計で、正式リリース後のトーナメント開催と観戦ベッティングも予定されている。",
      mobile: {
        status: "正式サービス中（2026-10-30 12:00 サービス開始）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり）",
        preReg: {
          open: false,
          since: "2026年（受付終了。2026-10-29 12:00 にストア配信開始、10-30 12:00 に正式サービス開始）",
          reward: "登録者数に応じて段階配布。10,000人：ARK 150（ガチャ1回分）／50,000人：プラチナ以上確定チケット（全員）／100,000人：ARK 1,050（ガチャ7回分）。参加チャネルは X・LINE・メールアドレス・アプリストア予約の4系統で、カウントは全チャネル合算。報酬はサービス開始後に1人1回受け取り"
        },
        developer: "BOUNTYKINDS SOLUTIONS INC.",
        publisher: "BOUNTYKINDS SOLUTIONS INC.",
        region: "日本（日本語。海外展開は未発表）",
        distribution: "App Store / Google Play",
        ipSource: "オリジナル。世界観・キャラクターデザイン監修に『FINAL FANTASY VII』『VIII』『クロノ・トリガー』参加のアーティスト（Nakatani Yukio）を起用",
        series: "BOUNTYKINDS SOLUTIONS は 2022 年設立。同名のブロックチェーンゲーム『Bountykinds』を運営しており、本作は同社の新規 IP にあたる。TGS は 2025・2026 と2年連続で出展",
        features: [
          "カードゲームの戦略性にリアルタイムアクションを融合した「リアルタイムカードアクション」。カードの配置と発動タイミングが勝敗を左右する",
          "自分でデッキを組んで戦略を立てる構築要素",
          "毎日プレイしてデッキを強化するサイクル。勝利でガチャチケットを獲得し、新カード入手とデッキ強化を繰り返す成長ループ",
          "一部のカードはブロックチェーン上に記録され、プレイヤーが所有するデジタル資産になる。マーケットプレイス取引や外部サービス連携を予定",
          "正式リリース後にトーナメントを開催予定（上位入賞者に限定報酬）",
          "観戦者が特定プレイヤーにベットできる観戦ベッティング機能を計画",
          "TGS2026 は 11 号館スマートフォンゲームコーナー 11-E08 に出展し試遊台を設置。来場者にオリジナルスクイーズ、試遊者にメッシュエコバッグと特製ステッカーを配布（数量限定）"
        ],
        synopsis: "カードの効果と発動タイミングを読み合うリアルタイムのカードバトル。プレイヤーは自分だけのデッキを組み、相手の出方を伺いながらリアルタイムで操作して戦う。一部のカードはブロックチェーン上に記録され、プレイヤーが保有・取引できる資産として設計されている。",
        cast: "世界観・キャラクターデザイン監修：Nakatani Yukio（『FINAL FANTASY VII』『FINAL FANTASY VIII』『クロノ・トリガー』に参加）。プロデューサー：松林悠太"
      },
      news: [
        {
          source: "AppBank（正式サービス開始 10-30 12:00・ストア配信開始とゲーム概要）",
          url: "https://www.appbank.net/2026/10/30/game/3148377.php"
        },
        { source: "Yomimono（ASCII.jp ほか6媒体集約：TGS2026 出展・10月リリース）", url: "https://www.yomimono.id/exe-arena-gets-trial-play-booth-at-tokyo-game-show-2026" },
        { source: "Yomimono（事前登録キャンペーン開始と報酬段階）", url: "http://yomimono.id/exe-arena-pre-registration-campaign-begins-on-ios-and-android" },
        { source: "GAME NEWS TOKYO（TGS2025 出展・2026年リリース発表と監修者）", url: "https://game-news.asia/article/840886" },
        { source: "Saiga NAK（TGS2025 ブース発表・5つの次世代ゲーム特徴）", url: "https://saiganak.com/event/tgs2025-exearena-booth-announcement/amp" }
      ],
      videos: [
        { label: "TGS2026 出展・試遊台の告知（配布物含む）", platform: "媒体", url: "https://www.yomimono.id/exe-arena-gets-trial-play-booth-at-tokyo-game-show-2026" },
        { label: "TGS2025 ブース出展と製品概要", platform: "媒体", url: "https://saiganak.com/event/tgs2025-exearena-booth-announcement/amp" }
      ],
      hype: {
        score: 46,
        signals: [
          "TGS2025・TGS2026 と2年連続で出展し、試遊台を常設",
          "10月の正式リリースが告知済みで、上线窗口が最も近い新作のひとつ",
          "Web3（カードの資産化）を前面に出した設計で、国内スマホ市場での受け止めは未知数",
          "開発元は 2022 年設立の小規模スタジオで、既存 IP を持たない"
        ]
      },
      tags: ["新作", "手游", "カードゲーム", "Web3", "TGS2026"],
      caution: "開発元 BOUNTYKINDS SOLUTIONS INC. の所在地・資本関係は公式ページで確認できず（日本語 PR リリースと TGS スマートフォンゲームコーナー出展から日本法人として扱う）。監修者の日本語表記は未確認のため英語表記のまま記録"
    },

    /* ---------- 观测窗口扩展补收：2026-07-15 ~ 2026-08-31 ----------
     * 注意：本数组的书写顺序仅供人工维护阅读，**不是页面展示顺序**。
     * 页面卡片顺序由前端 assets/app.js 的排序器决定（默认「最新抓取」）。
     * 每次巡检把新条目补在本数组头部，便于 diff 与人工核对。 */

    /* ---------- LEVEL-5「LEVEL5 VISION 2026 II 夢」（2026-09-10 发表） ---------- */

    /* 本体在窗口外发售、但窗口内有付费 DLC 发表 —— 按 2026-09-15 新口径建条目。
       本体『ファンタジーライフi』2025 年発売、DLC は 2026-09-10 の
       「LEVEL5 VISION 2026 II 夢」内で発表。 */
    {
      id: "fantasy-life-i-celestial-express",
      kv: "assets/kv/fantasy-life-i-celestial-express.jpg",
      kvSrc: "nintendoeverything.com",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-10",
      capturedAt: "2026-09-15",
      title: { jp: "ファンタジーライフi 有料大型DLC「天界列車としあわせの終着駅」", cn: "幻想生活 i 付费大型 DLC「天界列车与幸福终点站」", en: "FANTASY LIFE i: The Girl Who Steals Time — The Celestial Express" },
      genre: "慢生活 RPG（大型付费追加内容）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "PC (Steam)"],
      release: "未定",
      releasePrecision: "未定",
      summary: "LEVEL-5 在线上发表会「LEVEL5 VISION 2026 II 夢」公布了《幻想生活 i 转圈圈的龙和偷取时间的少女》的付费大型追加内容《天界列车与幸福终点站》。本体已发售且累计出货据报突破百万，这次 DLC 面向已通关玩家扩展终盘内容：在既存最高职业等级「英雄」之上新增「神候补（神みならい）」与「神（ゴッド）」两个等级；制作系统新增同一配方可产出不同外观的模式，部分「神配方」制成品会附带「神技能」；新增会飞行随行的支援系配件；新增特殊坐骑，装配神级制作部件后外观与性能会变化、且骑乘时可攻击；另追加新家具套装与房屋设计、新怪物与采集物，以及比「金冠」更强的「神冠」等级。发售日与价格官方均未公布。",
      highlight: "本体销量破百万的长卖作品首次推出付费大型 DLC，把职业上限从「英雄」直接推到「神」，属终盘内容的大幅扩容；也是本站首次按「DLC 也收」口径收录的条目。",
      console: {
        status: "発売時期未定（2026-09-10 の「LEVEL5 VISION 2026 II 夢」で発表）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "PC (Steam)"],
        monetization: "未発表（「有料大型DLC」と告知。価格は未公表）",
        developer: "レベルファイブ 大阪開発室",
        publisher: "レベルファイブ",
        region: "日本（本体は世界展開済み。DLC の地域展開は未発表）",
        distribution: "ダウンロード（本体の各ストア経由とみられるが、DLC 単体の配信方法は公式に明示なし）",
        features: [
          "既存最高ランク「英雄」の上に「神みならい」「ゴッド」の 2 ランクを新設、各ライフごとに新たな試練へ挑戦",
          "クラフトに新モードを追加：同一レシピから見た目の異なるアイテムを作成でき、ゴッドレシピ製の一部には「ゴッドスキル」が付く",
          "飛び回って冒険を助ける新アクセサリーを追加（媒体により「Wingmate」／「Otomobile」と表記が分かれる）",
          "新たな特殊マウント：ゴッドランクのクラフトで作るパーツを装着すると外観と性能が変化し、騎乗したまま攻撃も可能",
          "新家具セット・新たな家のデザイン、新モンスター、新採集物を追加",
          "ゴールドクラウンより上位の「ゴッドクラウン」を新設"
        ],
        synopsis: "本体『ファンタジーライフi グルグルの竜と時をぬすむ少女』の物語を終えた後の暮らしを拡張する有料大型コンテンツ。各ライフの最上位ランクと、それに紐づくクラフト・装備・拠点要素をまとめて追加する。",
        ipSource: "『ファンタジーライフ』シリーズ（LEVEL-5）",
        series: "本体は世界累計出荷 100 万本超と報じられる長寿タイトル。シリーズでは 3DS『ファンタジーライフ LINK!』以来となる「神みならい／ゴッド」ランクの復活"
      },
      news: [
        { source: "Nintendo Everything（DLC 発表・日野晃博コメント）", url: "https://nintendoeverything.com/fantasy-life-i-the-girl-who-steals-time-announces-the-celestial-express-dlc/" },
        { source: "GoNintendo（価格・発売日いずれも未公表と明記）", url: "https://gonintendo.com/contents/64833-fantasy-life-i-the-celestial-express-paid-dlc-announced" },
        { source: "Gematsu（LEVEL-5 タグ／発表一覧）", url: "https://www.gematsu.com/tag/level-5" },
        { source: "Nintendo Life（Vision 2026 II 全発表まとめ）", url: "https://www.nintendolife.com/news/2026/09/round-up-everything-announced-in-the-level-5-vision-2026-ii-showcase" }
      ],
      videos: [
        { label: "「LEVEL5 VISION 2026 II 夢」配信内で発表（LEVEL-5 公式サイト）", platform: "官方站", url: "https://www.level5.co.jp/" },
        { label: "Nintendo Life 全発表まとめ", platform: "媒体", url: "https://www.nintendolife.com/news/2026/09/round-up-everything-announced-in-the-level-5-vision-2026-ii-showcase" }
      ],
      hype: {
        score: 71,
        signals: [
          "本体は世界累計 100 万本超（中国語メディア報道）の長寿タイトルで、追加コンテンツへの関心は高い",
          "発売日・価格がいずれも未公表のため、話題は即時爆発型ではなく持続型",
          "Nintendo Everything / GoNintendo / Nintendo Life など英米メディアが一斉に報道、海外カバレッジ良好"
        ]
      },
      tags: ["追加内容", "DLC", "慢生活RPG", "多平台", "LEVEL-5"],
      caution: "① DLC 自身の対応機種・価格・配信日・配信方法は公式に未発表。ここには本体の家庭用・PC 対応機種を記載した（本体は iOS / Android 版も 2026-08-20 より配信）。② 新アクセサリーは Nintendo Everything が「Wingmate」、yomimono 経由の報道が「Otomobile」と表記し、同一物かは未確認——判定せず両方記録。③ 本体の価格帯は DLC 価格とは無関係。"
    },

    {
      id: "layton-curious-village-remake",
      kv: "assets/kv/layton-curious-village-remake.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 レベルファイブ展台 04-S01 に映像出展）",
      capturedAt: "2026-09-17",
      title: { jp: "レイトン教授と不思議な町 Remake", cn: "雷顿教授与不可思议的小镇 重制版", en: "Professor Layton and the Curious Village Remake" },
      genre: "解谜冒险（重制）",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2027年",
      releasePrecision: "年",
      summary: "「LEVEL5 VISION 2026 II 夢」压轴公开的系列原点重制。2007 年 Nintendo DS 版《雷顿教授与不可思议的小镇》以 3D 角色模型重建，动画过场做高解析度与宽屏化重制，原本依赖双屏与触控笔的解谜流程改为单屏点选操作。故事不变：雷顿教授与助手路克受已故大富翁雷恩霍德男爵的遗产分配之谜所托，前往奇异小镇 St. Mystere 寻找隐藏的家宝「黄金果实」。初代配音阵容原样保留（雷顿：大泉洋／路克：堀北真希）。这是系列主线首次登陆 PlayStation 硬件。",
      highlight: "【TGS2026 9/17】LEVEL-5 展位（4 号馆 04-S01）以影像形式出展，与《イナズマイレブン クロス》《妖怪ウォッチ2 覇道》并列为该展位的影像展示线。　系列原点首次离开 DS：2027 年登陆 Switch / Switch 2 / PS5 / Steam，是系列主线第一次上 PlayStation。",
      console: {
        status: "2027年発売予定",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "未発表",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "未発表（日本での発売は確定）",
        distribution: "未発表",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "2007 年ニンテンドー DS 版『レイトン教授と不思議な町』を 3D キャラクターモデルで全面的に再構築",
          "アニメーションカットは HD 化・ワイド画面化。二画面＋タッチペン前提だった謎解きを 1 画面のポイント操作に再設計",
          "初代の声優陣をそのまま起用（レイトン：大泉洋／ルーク：堀北真希）",
          "シリーズ本編としては初の PlayStation ハード展開"
        ],
        synopsis: "亡くなった大富豪レインホルド男爵の遺産分配の謎を解くため、レイトン教授と助手ルークが不思議な町セント・ミスティを訪れ、隠された家宝「黄金の果実」を探す。物語は初代から変更なし。",
        cast: "レイトン教授：大泉洋 ／ ルーク：堀北真希",
        ipSource: "『レイトン教授』シリーズ第 1 作（2007 年／ニンテンドー DS）のリメイク",
        series: "シリーズ累計は 2,000 万本超。本作はシリーズ本編初の PlayStation 展開"
      },

      news: [
        { source: "Anime News Network（重制发表与系列沿革）", url: "https://www.animenewsnetwork.com/news/2026-09-10/professor-layton-and-the-curious-village-game-gets-remake/.241627" },
        { source: "Saiga NAK（发表内容与配音阵容）", url: "https://saiganak.com/zh/news/level5-professor-layton-fushigi-remake-announcement/" }
      ],
      videos: [
        { label: "Vision 2026 II 公开前导 PV 报道", platform: "媒体", url: "https://www.animenewsnetwork.com/news/2026-09-10/professor-layton-and-the-curious-village-game-gets-remake/.241627" },
        { label: "官方站（レイトン教授と不思議な町 Remake）", platform: "官方站", url: "https://www.layton.jp/fushigi-remake/" },
        { label: "官方 X @L5_layton", platform: "X", url: "https://x.com/L5_layton" }
      ],
      hype: {
        score: 72,
        signals: [
          "系列原点重制，且是系列主线首次登陆 PlayStation，海外多语种媒体覆盖广",
          "初代声优阵容（大泉洋／堀北真希）原样保留，情怀信号强",
          "发行窗口仅标注 2027 年、无月份；谜题是否扩充、触控解谜如何改为手柄操作均未公开"
        ]
      },
      tags: ["新作", "重制", "解谜", "IP回归", "多平台"],
      caution: "中文对应：中文媒体汇总提到本作「将支持中文」，官方日文口径未见明确记载，待后续确认。"
    },

    {
      id: "yokai-watch-2-hadou",
      kv: "assets/kv/yokai-watch-2-hadou.jpg",
      kvSrc: "invenglobal.com",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 レベルファイブ展台 04-S01 で映像出展）",
      capturedAt: "2026-09-17",
      title: { jp: "妖怪ウォッチ2 覇道", cn: "妖怪手表2 霸道", en: "YO-KAI WATCH 2: Haunted Domain" },
      genre: "RPG（クロスメディア企画）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "未定（発売時期未発表）",
      releasePrecision: "未定",
      summary: "《妖怪手表2》系列首款完全重制。以 2014 年 Nintendo 3DS 版三个版本（元祖／本家／真打）为基础、以内容最完整的《真打》为开发基准，把三版本整合进一部作品——所有妖怪都能在单一游戏内成为伙伴，不再需要版本间交换或重复购买。画面全面翻新，并追加原版没有的新剧情与新妖怪。9/9 Nintendo Direct 首次预告（当时只公布 Switch 2），9/10「LEVEL5 VISION 2026 II 夢」补上 PS5 与 Steam。官方站已开设，后续情报由官方站与系列官方 X 发布。",
      highlight: "【TGS2026 9/17】LEVEL-5 展位（4 号馆 04-S01）以影像形式出展，与《レイトン教授と不思議な町 Remake》《イナズマイレブン クロス》同列该展位的影像展示线。　把「元祖／本家／真打」三版本合而为一并追加新剧情与新妖怪，是该系列首款完全重制，也是系列首次登陆 PS5 / Steam。",
      console: {
        status: "発売時期未発表（正式な発売時期は公式から告知されていない）",
        os: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "未発表",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "全世界向け発売を予定（初出は Nintendo Direct の Nintendo Switch 2）",
        distribution: "未発表",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "2014 年ニンテンドー 3DS 版『妖怪ウォッチ2 元祖／本家／真打』の完全リメイク。開発は最も内容の厚い『真打』を基準にする",
          "3 バージョンを 1 本に統合し、バージョン間の交換や複数購入をせずに全ての妖怪を仲間にできる",
          "グラフィックを全面的に刷新（3DS のスプライトからフル 3D のキャラクターモデルと環境へ）",
          "オリジナルにはなかった追加ストーリーと新妖怪を制作中",
          "戦闘はメダル召喚システムを踏襲しつつ、演出とロード時間を改善"
        ],
        synopsis: "主人公ケータがウィスパー、ジバニャンとともに、妖怪が引き起こす怪事件に巻き込まれながら日常を過ごす。拡張版『真打』の物語を軸に、追加エピソードと新妖怪が加わる。",
        cast: "未発表",
        ipSource: "『妖怪ウォッチ』シリーズ／『妖怪ウォッチ2』（2014 年／ニンテンドー 3DS）",
        series: "『妖怪ウォッチ2』はシリーズで最も売れた一作。本作はシリーズ初の PS5／Steam 展開"
      },

      news: [
        { source: "Inven Global（Vision 2026 II 重制详情）", url: "https://www.invenglobal.com/articles/25802/professor-layton-and-the-curious-village-remake-revealed-at-level-5-vision-showcase" },
        { source: "Quest Board.JP（发表内容与官方渠道）", url: "https://quest-board.jp/en/quests/buzz-2-nintendoswitch2-20260910" }
      ],
      videos: [
        { label: "Vision 2026 II 公开预告片报道（含新画面）", platform: "媒体", url: "https://saiganak.com/news/level5-yw2-hadou-announcement/amp" },
        { label: "官方站（妖怪ウォッチ2 覇道）", platform: "官方站", url: "https://www.youkai-watch.jp/yw2-hadou" },
        { label: "官方 X @game_yokai", platform: "X", url: "https://x.com/game_yokai" }
      ],
      hype: {
        score: 72,
        signals: [
          "《妖怪手表2》是系列销量最高的一作，重制消息在 Nintendo Direct 与 Vision 两场连续曝光",
          "三版本合一 + 新增妖怪，直接解决老玩家的收集与换版痛点；海外关注点集中在「首次登陆 PS5 / Steam」",
          "发售时期未定、无实机战斗画面，玩法改动幅度仍是未知数",
          "TGS2026 の LEVEL-5 展台で映像出展され、PS5／PC への追加展開と合わせて露出が続いている"
        ]
      },
      tags: ["新作", "重制", "RPG", "IP回归", "多平台"]
    },

    {
      id: "inazuma-eleven-bold-revolution",
      kv: "assets/kv/inazuma-eleven-bold-revolution.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-10",
      capturedAt: "2026-09-15",
      title: { jp: "イナズマイレブン 烈火の革命", cn: "闪电十一人 烈火的革命", en: "Inazuma Eleven: Bold Revolution" },
      genre: "足球 RPG（正统续作）",
      platforms: ["未発表"],
      release: "未定（対応機種・発売時期ともに未発表）",
      releasePrecision: "未定",
      summary: "《闪电十一人 英雄们的胜利之路》的正统续作，发表时仅公开标题与 LOGO，并首次亮相新主角「降星凪（ふるほし なぎ）」。日野晃博说明降星凪与笹波云明一样拥有非寻常的身世，两人将在故事中正面交汇；前作主角笹波云明亦确认继续登场，形成双主角结构。对应平台、发售时期与标题含义均保留到下一次「LEVEL5 VISION」公开。",
      highlight: "前作《胜利之路》年内销量突破 80 万套后立刻公布正统续作，但只给了标题与新主角——情报刻意留白。",
      console: {
        status: "対応機種・発売時期ともに未発表",
        monetization: "未発表",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "未発表",
        distribution: "未発表",
        features: [
          "『イナズマイレブン 英雄たちのヴィクトリーロード』の正統続編",
          "発表時点で公開されたのはタイトルとロゴのみで、実機映像・対応機種・発売時期は非公開",
          "新主人公「降星ナギ（ふるほし なぎ）」が初登場",
          "日野晃博は、降星ナギが笹波雲明と同様に尋常でない出自を持ち、物語で正面から交わると説明",
          "前作主人公の笹波雲明も引き続き登場し、ダブル主人公構成になる見込み"
        ],
        synopsis: "新主人公の降星ナギと前作主人公の笹波雲明の二人を軸に展開するサッカー RPG。タイトルの意味や舞台は次回の『LEVEL5 VISION』まで伏せられている。",
        cast: "未発表",
        ipSource: "『イナズマイレブン』シリーズ",
        series: "前作『英雄たちのヴィクトリーロード』は 2026 年内に累計 80 万本を突破し、IP は回復基調にある"
      },

      news: [
        { source: "RPG Site（发表内容与主角设定）", url: "https://www.rpgsite.net/news/21344-inazuma-eleven-bold-revolution-revealed-as-sequel-to-victory-road" },
        { source: "Ludens Media（新角色降星凪报道）", url: "https://www.ludens.com.tw/inazuma-eleven-victory-road-fire-revolution" }
      ],
      videos: [
        { label: "发表影片报道（标题与新主角登场）", platform: "媒体", url: "https://www.rpgsite.net/news/21344-inazuma-eleven-bold-revolution-revealed-as-sequel-to-victory-road" },
        { label: "官方站（イナズマイレブン 英雄たちのヴィクトリーロード）", platform: "官方站", url: "https://www.inazuma.jp/victory-road/" }
      ],
      hype: {
        score: 66,
        signals: [
          "系列最新作的直接续作，官方 X 公布后当日即成为日本社媒话题",
          "前作《勝利之路》2026 年内销量突破 80 万套，IP 处于回升期",
          "发表仅标题与主角，无实机画面、无平台、无档期，信息量偏薄"
        ]
      },
      tags: ["新作", "发表", "RPG", "足球", "IP续作"]
    },

    {
      id: "holy-horror-mansion",
      kv: "assets/kv/holy-horror-mansion.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 レベルファイブ展台 04-S01 で試遊実施・東京ゲームショウ初出展）",
      capturedAt: "2026-09-17",
      title: { jp: "ホーリーホラーマンション", cn: "幽幽灵公寓", en: "HOLY HORROR MANSION" },
      genre: "幽灵创造 RPG（クロスメディア企画）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2027年",
      releasePrecision: "年",
      summary: "以「家庭」为主题、继承《妖怪手表》精神内核的幽灵创造 RPG，本次首次公开 2027 年发售窗口与全平台。玩家用幽灵相机「Cameron」拍摄灵魂强烈的物体，把物件变成可成为伙伴的「物怪（Mononoke）」；把遮阳伞、树篱等物件「游乐场化」成蹦床；甚至把拍摄对象整个变成可探索的迷宫（演示中出现了钻进蛋糕内部探索的段落）。入夜后城镇氛围转为诡异并出现 Boss 战，战斗背景音乐为舞曲。剧情围绕主角与伙伴物怪对抗邪恶企业 De Ville Corp。LEVEL-5 称本作是其史上最大规模的跨媒体企划，玩具与周边线将在日后专门的跨媒体发表会上公开。",
      highlight: "【TGS2026 9/17】LEVEL-5 展位首次提供试玩，完成试玩赠立体贴纸——本作与《スナックワールド RELOADED》同为该社东京电玩展首次出展。　LEVEL-5 自认「史上最大跨媒体企划」，2027 年登陆 Switch 2 / PS5 / Steam。",
      console: {
        status: "2027年発売予定",
        os: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "未発表",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "未発表（日本での発売は確定）",
        distribution: "未発表",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "霊を撮影して仲間にする「ゴースト創造 RPG」。撮影用カメラ「Cameron」で強い魂が宿る物体を撮ると「物怪（モノノ怪）」になる",
          "撮影した物体を遊具に変える（パラソルや生け垣をトランポリンにする等）、撮影対象そのものを探索可能な迷宮に変える",
          "夜になると町の雰囲気が一変してボス戦が発生、戦闘 BGM はダンスミュージック",
          "物語は、主人公と仲間の物怪が悪徳企業 De Ville Corp に立ち向かう内容",
          "3 体のゴーストのモーション原型は WARPs UP の SANTA、ピコ太郎、avantgardey から取材",
          "レベルファイブ史上最大規模のクロスメディア企画と位置づけられ、玩具・関連グッズは別途の発表会で公開予定",
          "TGS2026 で試遊出展"
        ],
        synopsis: "「家族」をテーマに、『妖怪ウォッチ』の精神的な後継として作られる新規 IP。祖母のアパートの鍵のかかった部屋でカメラを見つけた少年が幽霊と出会い、そこから物語が始まる。",
        cast: "未発表",
        ipSource: "レベルファイブの新規オリジナル IP（『妖怪ウォッチ』の精神を継ぐ企画）",
        series: "新規 IP。LEVEL-5 は本作を「社史上最大規模のクロスメディア企画」と説明している"
      },

      news: [
        { source: "Gematsu（2027 窗口与玩法说明）", url: "https://www.gematsu.com/2026/09/holy-horror-mansion-launches-in-2027-for-ps5-switch-2-and-pc" },
        { source: "Anime News Network（幽灵动作取材自真实表演者）", url: "https://www.animenewsnetwork.com/news/2026-09-10/level-5-holy-horror-mansion-game-trailer-reveals-2027-release-for-switch-2-ps5-pc/.241630" },
        { source: "Notebookcheck（LEVEL-5 TGS2026 九款阵容与试玩赠品）", url: "https://www.notebookcheck.net/Level-5-reveals-nine-title-Tokyo-Game-Show-2026-lineup.1397681.0.html" }
      ],
      videos: [
        { label: "Vision 2026 II 公开预告与实机演示报道", platform: "媒体", url: "https://finalweapon.net/2026/09/10/holy-horror-mansion-releases-in-2027-for-pc-ps5-and-switch-2/" },
        { label: "官方站（ホーリーホラーマンション）", platform: "官方站", url: "https://www.holy-horror.jp/" }
      ],
      hype: {
        score: 75,
        signals: [
          "「什么东西都能互动」的实机演示在海外多语种媒体获得较高评价",
          "被定位为 LEVEL-5 史上最大跨媒体企划，玩具・周边线规模尚未公开",
          "三个幽灵的动作原型分别取自 WARPs UP 的 SANTA、ピコ太郎、avantgardey，话题性强",
          "TGS2026 で東京ゲームショウ初出展となり、LEVEL-5 展台の試遊 6 本のうちの 1 本として扱われている"
        ]
      },
      tags: ["定档", "RPG", "IP新企划", "跨媒体", "TGS2026"]
    },

    {
      id: "decapolice",
      kv: "assets/kv/decapolice.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 レベルファイブ展台で二形態の試遊を実施）",
      capturedAt: "2026-09-17",
      title: { jp: "デカポリス", cn: "DECAPOLICE", en: "DECAPOLICE" },
      genre: "犯罪悬疑 RPG",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2027年",
      releasePrecision: "年",
      summary: "2023 年首次发表、此后长期沉寂的犯罪悬疑 RPG。本次公开新 PV，同时把档期从 2026 年推迟到 2027 年——这是第四次延期。玩法在现实与虚拟空间之间往返：在虚拟空间重现的犯罪现场搜集证据、取得相关人员证言，再把情报连接起来推断犯人。特色是把「搜查 → 推理 → 逮捕 → 战斗」串成一个不中断的流程，而不是查到犯人就结束。主线本身埋有贯穿全作的大谜团，另有独立于主线的案件委托（案件任务的谜题设计由 SCRAP 负责）。",
      highlight: "【TGS2026 9/17】LEVEL-5 展位（04-S01）首次提供试玩，试玩分「解决具体案件」与「市内巡逻触发随机事件」两条入口，完成试玩赠徽章套装——正是把本作「搜查／战斗一体」的结构直接摆到台面上。　第四次延期，正式落入 2027 年，试玩是对延期的补偿。",
      console: {
        status: "2027年発売予定（2026 年から延期）",
        os: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "未発表",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "未発表（日本での発売は確定）",
        distribution: "未発表",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "現実と仮想空間を行き来して事件を解決する犯罪サスペンス RPG",
          "仮想空間に再現された犯罪現場で証拠を集め、関係者の証言を確保し、情報を繋いで犯人を推理する",
          "「捜査 → 推理 → 逮捕 → 戦闘」を途切れさせず一連の流れとして繋ぐのが本作の特徴",
          "本編には全編を貫く大きな謎が埋め込まれ、過去作にはない予想外の展開が用意されている",
          "本編とは別に、様々な事件を扱うケースクエストを用意（謎解きの設計は SCRAP が担当）",
          "TGS2026 でシリーズ初の試遊出展"
        ],
        synopsis: "近未来の犯罪都市を舞台に、刑事となって仮想空間と現実を往復しながら様々な事件を解決していく。開発には時間を要しているが、従来のゲームとは異なる新しい遊びを目指して作り込んでいるという。",
        cast: "未発表",
        ipSource: "レベルファイブの新規オリジナル IP",
        series: "2023 年に初発表。今回で 4 度目の延期となり、発売時期が 2026 年から 2027 年に変更された"
      },

      news: [
        { source: "Inven Global（玩法说明与 2027 档期）", url: "https://www.invenglobal.com/articles/25802/professor-layton-and-the-curious-village-remake-revealed-at-level-5-vision-showcase" },
        { source: "Android Hire（历次延期的沿革）", url: "https://www.androidhire.com/level-5-vision-2026-announcements" },
        { source: "Turn Based Lovers（DECAPOLICE 新预告与 TGS 试玩形态）", url: "https://turnbasedlovers.com/news/this-jrpg-looked-abandoned-but-its-finally-back-with-a-new-trailer" }
      ],
      videos: [
        { label: "Vision 2026 II 公开新 PV 报道", platform: "媒体", url: "https://simulationdaily.com/news/professor-layton-curious-village-remake-level-5/" },
        { label: "官方站（デカポリス）", platform: "官方站", url: "https://www.decapolice.jp/" }
      ],
      hype: {
        score: 70,
        signals: [
          "长期延宕反而积累了关注度，海外媒体以「终于有新情报」为报道角度",
          "SCRAP 参与案件任务设计，推理品类的差异化点清晰",
          "四次延期削弱信任，且「2027 年」仍无月份",
          "TGS2026 の LEVEL-5 展台で事件解決と市内パトロールの二形態の試遊が用意され、延期後の姿を初めて触れられる場になっている"
        ]
      },
      tags: ["定档", "RPG", "悬疑", "延期", "TGS2026"]
    },

    {
      id: "snack-world-reloaded",
      kv: "assets/kv/snack-world-reloaded.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 レベルファイブ展台で試遊実施・東京ゲームショウ初出展）",
      capturedAt: "2026-09-17",
      title: { jp: "スナックワールド RELOADED", cn: "点心大冒险 Reloaded", en: "Snack World: Reloaded" },
      genre: "动作 RPG（重制）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2027年",
      releasePrecision: "年",
      summary: "《点心大冒险》系列重制新作，以 2017 年 Nintendo 3DS《スナックワールド トレジャラーズ》的加强版《トレジャラーズ ゴールド》为基础重新制作。日野晃博强调本作不只是提高画质，而是对游戏性、操作手感与故事内容都做大幅调整，规模「几乎可称为新作」：战斗动作与演出手感重做、打宝循环强化、画面重绘成宛如精致立体模型的质感。并追加原版没有的新模式，可操作动画版主角「恰普（チャップ）」从另一个视角体验故事。",
      highlight: "【TGS2026 9/17】LEVEL-5 展位首次提供试玩，完成试玩赠头巾——东京电玩展首次出展。　官方定位是「几乎可称为新作」的重制，新增可操作动画主角恰普的模式，2027 年登陆 Switch 2 / PS5 / Steam。",
      console: {
        status: "2027年発売予定",
        os: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "未発表",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "未発表（日本での発売は確定）",
        distribution: "未発表",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "2017 年ニンテンドー 3DS『スナックワールド トレジャラーズ』の強化版『トレジャラーズ ゴールド』をベースに再制作",
          "日野晃博は「単なる画質向上ではなく、ゲーム性・操作感・物語の内容にも大きく手を入れる」と説明",
          "公式は「ほぼ新作と言える規模」と位置づけ、戦闘アクションと演出の手触りを作り直し、トレジャーハントのループを強化",
          "グラフィックは精巧なジオラマの中を冒険しているような質感に描き直し",
          "オリジナルにはなかった新モードを追加し、アニメ版主人公「チャップ」を操作して別の視点から物語を追える",
          "TGS2026 で試遊出展"
        ],
        synopsis: "お菓子と宝探しをテーマにしたアクション RPG。アニメ版主人公チャップを操作する新モードにより、本編とは異なる視点から物語を体験できる。",
        cast: "未発表",
        ipSource: "『スナックワールド』シリーズ（2017 年／ニンテンドー 3DS）",
        series: "原作はテレビアニメ全 50 話を展開したクロスメディア企画。本作はシリーズ初の PS5／Steam 展開"
      },

      news: [
        { source: "Gematsu（2027 档期与日野晃博发言）", url: "https://www.gematsu.com/2026/09/snack-world-reloaded-launches-in-2027" },
        { source: "巴哈姆特（重制基础与新模式的说明）", url: "https://m.gamer.com.tw/forum/C.php?bsn=31587&snA=36147" }
      ],
      videos: [
        { label: "Vision 2026 II 公开新预告报道（战斗演出）", platform: "媒体", url: "https://finalweapon.net/2026/09/10/snack-world-reloaded-launches-in-2027-playable-at-tgs-2026" },
        { label: "官方站（スナックワールド RELOADED）", platform: "官方站", url: "https://www.snack-world.jp/reloaded/" }
      ],
      hype: {
        score: 62,
        signals: [
          "原作是 2017 年 3DS 作品并有 50 集电视动画，IP 认知度集中在日本国内",
          "官方以「几乎可称为新作」定位重制，老玩家期待值被抬升",
          "海外媒体反应平淡，主要作为 TGS 阵容的一部分被报道",
          "TGS2026 で東京ゲームショウ初出展となり、LEVEL-5 展台の試遊 6 本に含まれている"
        ]
      },
      tags: ["定档", "动作RPG", "重制", "TGS2026"]
    },

    {
      id: "puchipoyon-fantasy-world",
      kv: "assets/kv/puchipoyon-fantasy-world.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ（開発・配信：株式会社NHN PlayArt）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-17（TGS2026 NHN PlayArt 展台の試遊内容を公開）",
      capturedAt: "2026-09-19",
      title: { jp: "幻想世界のぷちぽよん", cn: "幻想世界的软绵绵波呦", en: "Pufflings: Journey Through a Fantasy World" },
      genre: "休闲拼图（スマートフォン）",
      platforms: ["iOS", "Android"],
      release: "2026年冬（予定）",
      releasePrecision: "季",
      summary: "LEVEL-5 与 NHN PlayArt 共同推出的手游，是继《妖怪手表 噗尼噗尼》（国内累计 3,600 万下载）之后两家再度合作。玩法为合体进化型拼图：把场上相同的「ぷちぽよん」连起来合体，逐步进化并组成连锁拿高分；把「クリスタルルーン」一次性破坏可积攒技能槽，用来冲击更高分数；按得分回收「ぷよオーブ」推进关卡。本次「LEVEL5 VISION 2026 II 夢」首次公开游戏片头动画与新情报，预定今年冬季上线，并计划以短篇动画与周边商品同步扩展 IP。TGS2026 在 NHN PlayArt 展台（第 2 馆）提供试玩。",
      highlight: "【TGS2026 9/17】NHN PlayArt 展位（2 号馆）设大屏幕试玩区与拍照点，与《刀剑乱舞 ぱずぎり》《OVER RUSH》同为该社三款未上线新作的展出内容，展台另设跨作品集章活动。　LEVEL-5 × NHN PlayArt 继《妖怪手表 噗尼噗尼》后的第二款合作手游，今冬上线，走「合体进化」拼图路线。",
      news: [
        { source: "Inven Global（玩法机制与新情报）", url: "https://www.invenglobal.com/articles/25802/professor-layton-and-the-curious-village-remake-revealed-at-level-5-vision-showcase" },
        { source: "Chosun Biz（NHN PlayArt TGS2026 三款新作发表）", url: "https://biz.chosun.com/en/en-it/2026/09/02/P2P5LCCVNRGAZATCJGRTWHKYD4/" },
        { source: "Yomimono（NHN PlayArt 展台 7 タイトルの出展内容）", url: "https://www.yomimono.id/nhn-playart-returns-to-tokyo-game-show-with-seven-titles" },
      ],
      videos: [
        { label: "Vision 2026 II 公开片头动画与游玩影像报道", platform: "媒体", url: "https://simulationdaily.com/news/professor-layton-curious-village-remake-level-5/" },
        { label: "官方站（幻想世界のぷちぽよん）", platform: "官方站", url: "https://puchipoyon.com/" }
      ],
      hype: {
        score: 58,
        signals: [
          "NHN PlayArt 的《妖怪手表 噗尼噗尼》国内 3,600 万下载，同门拼图品类有现成用户基础",
          "LEVEL-5 首个从自家 IP 之外延伸的新拼图品牌，计划动画＋周边同步展开",
          "TGS2026 提供试玩，但事前登录尚未开始，配信日只到「今冬」"
        ]
      },
      tags: ["手游", "拼图", "新作", "NHN", "TGS2026"],
      mobile: {
        status: "配信予定（2026年冬）",
        os: ["iOS", "Android"],
        monetization: "未公表（アイテム課金型と見られる）",
        preReg: { open: false, reward: "2026年9月10日の発表時点で事前登録は未開始。TGS2026 の NHN PlayArt ブース（第2ホール）で試遊を出展予定" },
        developer: "株式会社NHN PlayArt（企画・制作：株式会社レベルファイブ）",
        publisher: "株式会社レベルファイブ / 株式会社NHN PlayArt",
        region: "日本",
        distribution: "App Store / Google Play（予定）",
        payment: [],
        ipSource: "LEVEL-5 の完全新規オリジナル IP。『妖怪ウォッチ ぷにぷに』以来となる LEVEL-5 × NHN PlayArt の共同タイトル",
        series: "両社は『妖怪ウォッチ ぷにぷに』（国内累計3,600万DL）で共同展開の実績。本作はゲームに加え、短編アニメ・関連グッズでの IP 展開を予定",
        features: ["同じ「ぷちぽよん」同士を合体させて少しずつ進化させるパズル", "画面上のぷちぽよんを連結して連鎖を組み、高得点を狙う", "「クリスタルルーン」をまとめて破壊するとスキルゲージが上昇", "獲得スコアに応じて「ぷよオーブ」を回収しステージを進める", "TGS2026 の NHN PlayArt ブース（第2ホール）で試遊出展"],
        synopsis: "同じ姿の「ぷちぽよん」同士を合体させることで一歩ずつ進化させ、画面上で連鎖をつないで高得点を目指すカジュアルパズル。クリスタルルーンを一気に壊してスキルを発動させ、貯めたぷよオーブでステージを進めていく。",
        cast: "公式にキャストの発表はなし"
      }
    },

    {
      id: "digimon-up",
      kv: "assets/kv/digimon-up.jpg",
      kvSrc: "公式サイト",
      company: "Bandai Namco Entertainment",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-07-15",
      capturedAt: "2026-09-15",
      title: { jp: "デジモンUP", cn: "数码宝贝 UP", en: "Digimon UP" },
      genre: "育成 RPG（スマートフォン）",
      platforms: ["iOS", "Android"],
      release: "2026-07-15（已开服）",
      releasePrecision: "日",
      summary: "万代南梦宫于 2026 年 7 月 15 日全球上线的《数码宝贝》系列全新手游。作品以「跟着你生活节奏走的数码宝贝之旅」为主题：玩家先选一枚数码蛋，孵化并育成属于自己的拍档数码兽，通过喂食、训练推动它跨越各个成长阶段一路进化到究极体；战斗中由拍档兽搭配援护数码兽组队出战，数码机与数码卡也承担成长线的一部分。全作以像素美术重绘系列角色。2026 年 3 月的 DIGIMON CON 2026 首次公开，事前登录突破 100 万后追加配发八神太一与亚古兽。",
      highlight: "系列首款以「日常伴走」为概念的手游，全球同步上线，像素美术重绘全部数码兽。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金制）",
        preReg: { open: false, since: "2026-05-01", reward: "10万人：援護型デジモン「ゲッコモン」／30万人：サポーター召喚チケット150枚／50万人：デジエメラルド1,000／100万人：八神太一＆アグモンを配布（配信開始に伴い受付終了）" },
        developer: "株式会社バンダイナムコエンターテインメント",
        publisher: "株式会社バンダイナムコエンターテインメント",
        region: "グローバル（日本・北米・欧州・アジアほか）",
        distribution: "App Store / Google Play（日本・北米・欧州ほか）。iOS 15 以上",
        payment: [],
        ipSource: "「デジタルモンスター」（1997年発の育成玩具）を起源とする『デジモン』シリーズ。本作は同シリーズのゲーム作品",
        series: "1999年アニメ『デジモンアドベンチャー』以降、アニメ・ゲーム・玩具で長期展開。2026年3月の「DIGIMON CON 2026」で初公開",
        features: ["デジタマから孵したパートナーデジモンを育成", "成長期15体（アグモン、ブイモン、ギルモン等）から1体を選択", "授食・訓練で育て、進化段階を経て究極体まで成長", "デジヴァイス／デジカードなどシリーズ由来の育成要素", "援護デジモンを加えたパーティ編成バトル", "ドット絵（ピクセルアート）で描き直したキャラクター表現"],
        synopsis: "プレイヤーはテイマーとなり、自分のデジタマから孵ったパートナーデジモンと暮らしながら育てていく。卵から孵化、成長期を経て進化を重ね、援護デジモンとチームを組んでバトルに挑む。",
        cast: "公式に主要キャストの発表はなし（テイマーはプレイヤーによるカスタマイズ形式）"
      },
      news: [
        { source: "公式サイト（バンダイナムコエンターテインメント）", url: "https://dgup.bn-ent.net/news?p=125" },
        { source: "GameRant（7月15日配信確定の報道）", url: "https://gamerant.com/digimon-up-game-release-date/" },
        { source: "RPG Site（事前登録開始と報酬段階）", url: "https://www.rpgsite.net/news/20284-digimon-up-pre-registration-ios-" }
      ],
      videos: [
        { label: "事前登録記念ティザー映像（RPG Site 記事内に埋め込み）", platform: "媒体", url: "https://www.rpgsite.net/news/20284-digimon-up-pre-registration-ios-" },
        { label: "公式サイト（事前登録・最新情報）", platform: "官方站", url: "https://dgup.bn-ent.net/" }
      ],
      hype: {
        score: 76,
        signals: [
          "事前登録100万突破、日本国外の比率が高いグローバル配信",
          "同月に『デジモンストーリー タイムストレンジャー』Switch版が発売され、シリーズの話題が連続",
          "グローバル同時配信のため、Famitsu 読者期待榜には登場していない"
        ]
      },
      tags: ["新作", "手游", "育成RPG", "バンダイナムコ", "デジモン", "グローバル"]
    },

    {
      id: "yowamushi-pedal-resonance-pedaism",
      kv: "assets/kv/yowamushi-pedal-resonance-pedaism.jpg",
      kvSrc: "公式サイト",
      company: "enish × G Holdings",
      companyJp: "株式会社enish／株式会社Gホールディングス（共同）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-07-23",
      capturedAt: "2026-09-15",
      title: { jp: "弱虫ペダル レゾナンス・ペダイズム", cn: "飙速宅男 Resonance Pedaism", en: "Yowamushi Pedal: Resonance Pedaism" },
      genre: "育成シミュレーション（ロードレース）",
      platforms: ["iOS", "Android"],
      release: "2026-07-23（已开服）",
      releasePrecision: "日",
      summary: "enish 与 G Holdings 共同开发的 TV 动画《飙速宅男》改编手游，2026 年 7 月 23 日在日本上线，是系列首款正式的育成式公路竞速游戏。玩家以教练身份，把「推」的选手从基础训练一路培养起来，再编成自己的队伍去赢下公路赛；作品收录了游戏专属原创剧情（以合同集训为舞台）、新录语音与全新绘制插画。事前登录 5 月 27 日开启、7 月 7 日突破 20 万人，上线后拿下 App Store 模拟类排行榜第 1 位。发行渠道除两大应用商店外，还包括 Animate 集团旗下 Moviec 的游戏平台 animate Games Online。",
      highlight: "系列首款本格育成式公路竞速手游，同时登陆 Animate 集团自营游戏平台 AGO。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金制）",
        preReg: { open: false, since: "2026-05-27", reward: "事前登録者数20万人突破（2026-07-07時点）。配信開始に伴い受付終了" },
        developer: "株式会社enish（株式会社Gホールディングスとの共同開発）",
        publisher: "株式会社enish",
        region: "日本",
        distribution: "App Store / Google Play（日本）＋ animate Games Online（アニメイトグループ・ムービックのゲームプラットフォーム。クラブアニメイト会員登録およびAGOユーザー登録が必要）",
        payment: [],
        ipSource: "渡辺航『弱虫ペダル』（秋田書店『週刊少年チャンピオン』連載、累計発行3,200万部超）を原作とするTVアニメ（2013〜2023年、全5期）",
        series: "原作漫画は2026年5月に100巻へ到達。アプリとしてはシリーズ初の本格育成ロードレースゲーム",
        features: ["トレーナーとして「推し」の選手を育成", "ゲームオリジナルストーリー「合同合宿」を収録", "新録ボイスと描き下ろしイラスト", "育てた選手でチームを編成しロードレースを勝ち抜く"],
        synopsis: "プレイヤーはトレーナーとなり、原作・アニメに登場する選手たちを育成する。育てた選手で自分だけのチームを組み、ロードレースの頂点を目指す。ゲームだけのオリジナルストーリーが展開。",
        cast: "山下大輝（小野田坂道）、代永翼（真波山岳）、遊佐浩二（御堂筋翔）ほか"
      },
      news: [
        { source: "enish 公式プレスリリース（配信開始日の決定・製品概要）", url: "https://www.enish.jp/wp-uploads/2026/05/pressrelease_260527yowapedaism.pdf" },
        { source: "PR TIMES（App Store シミュレーションカテゴリ1位獲得）", url: "https://prtimes.jp/a/?c=12086&f=d12086-1112-02bfaf61ee5212cc176fe784fabc709d.pdf&r=1112" },
        { source: "animate Games Online 作品ページ", url: "https://animate-go.com/game/detail/yowapeda-ism" }
      ],
      videos: [
        { label: "App Store 作品ページ（PV・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6758927408" },
        { label: "Google Play 作品ページ", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.enish.yowapedaism" },
        { label: "公式 X @yowapeda_ism", platform: "X", url: "https://x.com/yowapeda_ism" }
      ],
      hype: {
        score: 68,
        signals: [
          "事前登録20万人突破、配信後 App Store シミュレーション部門1位",
          "原作漫画100巻到達とアニメ全5期の長期ファンベース",
          "Animate グループのプラットフォームへの同時展開でアニメ層へのリーチを拡大"
        ]
      },
      tags: ["新作", "手游", "育成", "IP改编", "アニメ", "弱虫ペダル"]
    },

    {
      id: "hololive-dreams",
      kv: "assets/kv/hololive-dreams.jpg",
      kvSrc: "公式サイト",
      company: "COVER × QualiArts",
      companyJp: "カバー株式会社／株式会社QualiArts（サイバーエージェント連結子会社）",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-07-23",
      capturedAt: "2026-09-15",
      title: { jp: "hololive Dreams", cn: "hololive Dreams", en: "hololive Dreams" },
      genre: "リズム & RPG（テーマパーク運営）",
      platforms: ["iOS", "Android", "Steam"],
      release: "2026-07-23（已开服・全球同步）",
      releasePrecision: "日",
      summary: "COVER 与 CyberAgent 旗下 QualiArts 联合开发的 hololive 首个官方手游，2026 年 7 月 23 日全球同步上线（部分地域除外），并同步推出 Steam 版、与手机版数据互通。核心玩法是六轨下落式音游，使用官方 MV 与演唱会影像，收录曲目 150 首以上并支持玩家自制谱面；音游之外还包含可自由改造的无人岛主题乐园经营、角色剧情解锁，以及最多 5 人的线上街机小游戏。事前登录突破 150 万人，上线后冲上 App Store 与 Google Play 榜首。",
      highlight: "hololive 官方首款手游，手机＋Steam 双平台全球同步，事前登录 150 万。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アプリ内課金あり）",
        preReg: { open: false, since: "2026-03", reward: "50万人：ダイヤ2,500個（ガチャ10回分）／80万人：★4以上確定ガチャチケット／90万人：楽曲ディスク×3／100万人：全54名分ピクセルサングラス／150万人：ガチャチケット×5＋全54名分カワイイヘアピン（配信開始に伴い受付終了）" },
        developer: "株式会社QualiArts（サイバーエージェント連結子会社）／カバー株式会社",
        publisher: "株式会社QualiArts",
        region: "グローバル（一部地域を除く）",
        distribution: "App Store / Google Play（日本・北米・欧州ほか）＋ Steam（PC版、スマホ版とのデータ連携に対応）",
        payment: [],
        ipSource: "カバー株式会社が運営する女性VTuberグループ「hololive」の公式ライセンス作品。hololive 初の公式スマートフォンゲーム",
        series: "hololive は2018年始動、2026年に9周年。登場タレントは50名以上（開始時54名）",
        features: ["6レーン下落式のリズムゲーム（公式MV・ライブ映像を使用）", "収録150曲以上、ユーザー製カスタムビートマップに対応", "無人島にテーマパーク「Dream Park」を建設する経営要素", "キャラクタークエストでビジュアルノベル形式の物語を解放", "最大5人のフレンドと遊べるアーケード風ミニゲーム", "開始時に推しタレントを最高レアで取得できるリドローガチャ"],
        synopsis: "世界のどこかにある無人島が舞台。プレイヤーは hololive のタレントたちのために施設を整え、誰もが楽しめる夢のようなテーマパーク「Dream Park」の完成を目指す。",
        cast: "hololive 所属タレント54名（サービス開始時点）"
      },
      news: [
        { source: "サイバーエージェント 公式ニュースリリース（配信日確定・Steam版発表）", url: "https://www.cyberagent.co.jp/en/news/detail/id=33532" },
        { source: "PR TIMES（公式サービス開始の発表）", url: "https://prtimes.jp/main/html/rd/p/000001254.000030268.html" },
        { source: "Mogura VR（正式サービス開始の報道）", url: "https://www.moguravr.com/hololive-dreams-official-service-start-en/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・ウィッシュリスト登録）", platform: "Steam", url: "https://store.steampowered.com/app/4282500/hololive_Dreams/" },
        { label: "App Store 作品ページ", platform: "App Store", url: "https://apps.apple.com/jp/app/id6756641135" },
        { label: "公式サイト", platform: "官方站", url: "https://hololive-dreams.com/" },
        { label: "公式 X @hololive_dreams", platform: "X", url: "https://x.com/hololive_dreams" }
      ],
      hype: {
        score: 87,
        signals: [
          "事前登録150万突破、配信直後に App Store / Google Play で首位を獲得",
          "hololive 初の公式スマホゲームという位置づけでファン側の期待が突出",
          "スマホ＋Steam のクロスプラットフォーム配信で PC 層も取り込む",
          "hololive 9周年（2026年10月頃）との連動イベントが予告されている"
        ]
      },
      tags: ["新作", "手游", "跨平台", "音ゲー", "VTuber", "グローバル"]
    },

    {
      id: "mushoku-tensei-chronicle-of-echoes",
      kv: "assets/kv/mushoku-tensei-chronicle-of-echoes.jpg",
      kvSrc: "公式サイト",
      company: "GREE Entertainment / Asobimo",
      companyJp: "グリーエンターテインメント株式会社（企画・配信）／株式会社アソビモ（開発・運営）",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-07-27",
      capturedAt: "2026-09-15",
      title: { jp: "無職転生 ～異世界行ったら本気だす～ クロニクル・オブ・エコーズ", cn: "无职转生 ～到了异世界就拿出真本事～ Chronicle of Echoes", en: "Mushoku Tensei: Jobless Reincarnation - Chronicle of Echoes" },
      genre: "異世界×3Dバトル RPG",
      platforms: ["iOS", "Android", "PC（DMM GAMES）"],
      release: "2026-07-27（已开服）",
      releasePrecision: "日",
      summary: "GREE Entertainment 企划发行、Asobimo 开发运营的《无职转生》新作手游，2026 年 7 月 27 日正式开服，同步提供手机版与 DMM GAMES 的 PC 版。作品定位「本気だす異世界×3D 战斗 RPG」，以 3D 战斗重现原作剧情，并收录由原作者监修的原创故事线；上线前累计事前登录突破 50 万，开服后冲上 App Store 免费游戏榜第 1 位。开服同期推出限定剧情活动与纪念登录奖励。",
      highlight: "原作声优阵全数回归，手机＋DMM GAMES 双端同日开服，事前登录 50 万。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アプリ内課金あり）",
        preReg: { open: false, since: "2026-06", reward: "事前登録50万突破：魔石7,500個＋選べる★5チケット。配信開始に伴い受付終了" },
        developer: "株式会社アソビモ",
        publisher: "グリーエンターテインメント株式会社",
        region: "日本",
        distribution: "App Store / Google Play＋DMM GAMES（PC版）",
        payment: [],
        ipSource: "理不尽な孫の手『無職転生 ～異世界行ったら本気だす～』（MFブックス／KADOKAWA刊）。アニメ『無職転生III』製作委員会",
        series: "原作はシリーズ累計発行部数が1000万部を超える人気作。アニメは第3期が進行中",
        features: ["原作ストーリーを3Dバトルで再現", "原作者監修によるゲームオリジナルシナリオ", "キャラクター収集と編成", "限定シナリオイベントと記念ログインボーナス"],
        synopsis: "34歳・童貞・無職の男がトラックに轢かれ、剣と魔法の異世界で赤ん坊として転生する。ルーデウスとして生まれ変わった彼は、前世の記憶を抱えながら本気で生き直そうと決意する。",
        cast: "内山夕実（ルーデウス）、杉田智和（前世の男）、茅野愛衣（シルフィエット）、小原好美（ロキシー）、加隈亜衣（エリス）、森川智之（パウロ）、金元寿子（ゼニス）、Lynn（リーリャ）、浪川大輔（ルイジェルド）、田中理恵（エリナリーゼ）ほか"
      },
      news: [
        { source: "公式サイト（作品情報）", url: "https://mushokutensei-coe.com/" },
        { source: "公式 X @mushokutensei_C（開服告知・キャンペーン）", url: "https://x.com/mushokutensei_C" }
      ],
      videos: [
        { label: "公式 YouTube（PV）", platform: "YouTube", url: "https://youtu.be/dexyhauux_w" },
        { label: "公式サイト", platform: "官方站", url: "https://mushokutensei-coe.com/" }
      ],
      hype: {
        score: 74,
        signals: [
          "事前登録50万突破、開服直後に App Store 無料ランキング1位",
          "原作アニメ第3期と連動する IP の話題性",
          "原作声優陣が多数参加するフルボイス演出"
        ]
      },
      tags: ["新作", "手游", "跨平台", "RPG", "IP改编", "アニメ"]
    },

    {
      id: "mha-united-survival",
      kv: "assets/kv/mha-united-survival.jpg",
      kvSrc: "公式サイト",
      company: "KLab × gumi",
      companyJp: "KLab株式会社／株式会社gumi（共同開発）",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-08-06",
      capturedAt: "2026-09-15",
      title: { jp: "僕のヒーローアカデミア UNITED SURVIVAL", cn: "我的英雄学院 UNITED SURVIVAL", en: "My Hero Academia: UNITED SURVIVAL" },
      genre: "ローグライト・ヒーローアクション RPG",
      platforms: ["iOS", "Android", "PC（Windows）"],
      release: "2026-08-06（已开服・全球同步）",
      releasePrecision: "日",
      summary: "KLab 与 gumi 共同开发、经《我的英雄学院》制作委员会授权的手游新作，2026 年 8 月 6 日全球同步开服（中国大陆除外），除 App Store / Google Play 外还提供 PC（Windows）版。玩法是带有 Roguelite 要素的爽快动作游戏：玩家编成 3 人小队，在每一局中强化角色的「个性」横扫敌群，把不同个性组合起来发动合体必杀技；每局成长路线都不同。内容除原作剧情外，还收录游戏原创剧本与专属必杀技。事前登录全球突破 80 万，开服时达成 100 万并追加配发。",
      highlight: "集英社人气 IP 的 Roguelite 动作化，3 人小队＋合体必杀技，全球（除中国大陆）同步。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金制）",
        preReg: { open: false, since: "2026-06-25", reward: "50万人：SR緑谷出久・SR爆豪勝己・SR轟焦凍から1名を選べるガチャチケット×1／80万人：LRコレクション「最高のヒーローになるまでの物語」×1／100万人：LRコレクション「勝利!! 立!!」×1。配信開始に伴い受付終了" },
        developer: "KLab株式会社／株式会社gumi（共同開発）",
        publisher: "KLab株式会社",
        region: "グローバル（中国本土を除く）",
        distribution: "App Store / Google Play＋PC（Windows 11、Steam 版を予定）。iOS 15.0／Android 9.0 以上",
        payment: [],
        ipSource: "堀越耕平『僕のヒーローアカデミア』（集英社『週刊少年ジャンプ』に10年連載、コミックス世界累計1億部突破）のアニメシリーズ。僕のヒーローアカデミア製作委員会より許諾",
        series: "アニメは2016年放送開始、10周年を迎える長期シリーズ。キービジュアルは Bones Film 制作",
        features: ["簡単操作のローグライト・ヒーローアクション", "3人1組のチームアップで敵の大群に挑む", "「個性」の組み合わせで発動する合体必殺技", "毎回異なる成長ルートを引くローグライト体験", "原作本編に加えゲームオリジナルシナリオと専用必殺技を収録"],
        synopsis: "総人口の約8割が超常能力「個性」を持つ世界。プレイヤーはヒーローと敵＜ヴィラン＞が入り乱れる戦場で3人編成のチームを組み、個性を強化しながら押し寄せる敵をなぎ倒していく。",
        cast: "公式に本作独自のキャスト発表はなし（原作アニメのキャラクターが登場）"
      },
      news: [
        { source: "KLab 公式プレスリリース（全世界同時事前登録開始）", url: "https://www.klab.com/jp/press/release/2026/0625/_united_survival.html" },
        { source: "Games Press（80万突破と8月6日配信の公式発表）", url: "https://www.gamespress.com/New-My-Hero-Academia-Anime-Game-App-My-Hero-Academia-UNITED-SURVIVAL-S" },
        { source: "巴哈姆特 GNN（8月6日開服の報道）", url: "https://m.gamer.com.tw/gnn/detail.php?sn=309270" }
      ],
      videos: [
        { label: "公式事前登録サイト（PV・最新情報）", platform: "官方站", url: "https://www.heroaca-unitedsurvival.com/en/" },
        { label: "公式 X @MHA_HS_en", platform: "X", url: "https://x.com/MHA_HS_en" },
        { label: "巴哈姆特 GNN 报道（内嵌宣传影像）", platform: "媒体", url: "https://m.gamer.com.tw/gnn/detail.php?sn=309270" }
      ],
      hype: {
        score: 79,
        signals: [
          "事前登録が世界で80万→100万へ到達、KLab の主力ライセンス作品",
          "原作コミックス世界累計1億部という IP 規模",
          "KLab は『BLEACH Brave Souls』『キャプテン翼』で同種のライセンス運営実績を持つ"
        ]
      },
      tags: ["新作", "手游", "跨平台", "ローグライト", "IP改编", "集英社"]
    },

    {
      id: "suikoden-star-leap",
      kv: "assets/kv/suikoden-star-leap.jpg",
      kvSrc: "公式サイト",
      company: "KONAMI",
      companyJp: "株式会社コナミデジタルエンタテインメント",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-20（TGS2026「幻想水滸伝 Live」でメインストーリー第 3 章 09-24 配信とアニメコラボを発表）",
      capturedAt: "2026-09-21",
      title: { jp: "幻想水滸伝 STAR LEAP", cn: "幻想水浒传 STAR LEAP", en: "Suikoden STAR LEAP" },
      genre: "RPG（スマートフォン）",
      platforms: ["iOS", "Android"],
      release: "2026-08-07（日本国内开服）",
      releasePrecision: "日",
      summary: "KONAMI 代表作《幻想水浒传》系列的完全新作手游，2026 年 8 月 7 日先行在日本国内上线 iOS / Android 版，全球版与 Steam 版的发行时间另行公布。作品被定位为系列「正史」的新章，讲述新的 108 星故事，画面在系列标志性点阵美术基础上大幅演进，并配以有冲击力的音效。开服前分批公开了新角色 PV 与配音阵容，包括艾维利、贝拉多娜、梦、卢阿尔四名新角色。",
      highlight: "【TGS2026 9/20】12:00 の「幻想水滸伝 Live at TGS2026」でメインストーリー第 3 章の 2026-09-24 配信が決定。新章は音楽と舞踊が根づく隔絶された集落「チャンピア」と、シリーズおなじみの忍びの里「六角」を舞台に、新キャラクター ラチャナ（CV：津田美波）・ババル（CV：杉田智和）・かすみ・サスケ・ツバキ が登場する。10/03 放送開始のアニメ『幻想水滸伝』とのコラボを 11 月下旬に予定し、ログイン 7 日目でアニメ版ナナミの SSR を配布。今後の章は不定期更新になる見込みで、グローバル版は開発中だが配信日は未発表。　【TGS2026 9/17】KONAMI 展位 9/20 12:00「幻想水滸伝 Live at TGS2026」：IP 制作人 内藤塁・制作人 藤松伸也・监督 武山義樹 登台，讲解队伍战斗机制与故事如何接续原作，并说明日本手游之外还将登陆全球 PC 与移动端。　1995 年起的系列完全新作，以「正史」续写新的 108 星物语，日本先行开服。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金制）",
        preReg: { open: false, since: "2026-07", reward: "App Store / Google Play での事前登録者向け特典を配布。配信開始に伴い受付終了" },
        developer: "株式会社コナミデジタルエンタテインメント",
        publisher: "株式会社コナミデジタルエンタテインメント",
        region: "日本（グローバル版は配信日未定）",
        distribution: "App Store / Google Play（日本国内）。Steam 版は配信日を後日告知",
        payment: [],
        ipSource: "コナミの『幻想水滸伝』シリーズ（1995年第一作、本編・外伝あわせて全11作）",
        series: "シリーズ完全新作。正史として紡がれる新たな108星の物語",
        features: ["シリーズ伝統の108星の仲間集め", "ドット絵を大きく進化させたグラフィック", "1人プレイの RPG", "豪華声優陣によるキャラクターボイス", "開服に合わせた声優サイン色紙キャンペーン（公式X）"],
        synopsis: "『幻想水滸伝』の正史として描かれる新章。108人の仲間たちとともに、戦乱の時代を生き抜く物語が展開する。",
        cast: "蒼井翔太（エイヴェリー）、木下紗華（ベラドンナ）、井口裕香（ユメ）、鬼頭明里（ルアール）、中村悠一（フリック）、白石晴香（オデッサ）、小西克幸（ビクトール）ほか"
      },
      news: [
        { source: "Saiga NAK（8月7日上架と声優・繪師陣容的報道）", url: "https://saiganak.com/zh/news/suikoden-star-leap-release-date/amp" },
        { source: "公式 X @GensoSuikodenSP（配信日・新キャラPV告知）", url: "https://x.com/GensoSuikodenSP" },
        { source: "Notebookcheck（KONAMI 与 Netmarble 的 TGS2026 阵容与舞台日程）", url: "https://www.notebookcheck.net/Konami-and-Netmarble-reveal-Tokyo-Game-Show-2026-lineup.1398221.0.html" }
      ],
      videos: [
        { label: "新キャラクター4名のPV（Saiga NAK 記事内／公式YouTubeでも公開）", platform: "媒体", url: "https://saiganak.com/zh/news/suikoden-star-leap-release-date/amp" },
        { label: "公式 X @GensoSuikodenSP（PV更新）", platform: "X", url: "https://x.com/GensoSuikodenSP" }
      ],
      hype: {
        score: 79,
        signals: [
          "1995年からの30年級シリーズの完全新作というブランド力",
          "開服前から新キャラPVと声優陣の発表を段階的に実施",
          "TGS2026 の KONAMI 公式生放送でも本作が扱われている",
          "TGS2026 のコナミ展台で 9/20 に「幻想水滸伝 Live」が組まれ、日本先行のモバイル版に続くグローバル／PC 展開が説明される見込み"
        ]
      },
      tags: ["新作", "手游", "RPG", "コナミ", "幻想水滸伝", "日本先行"]
    },

    {
      id: "shinobi-nexus-senran-kagura",
      kv: "assets/kv/shinobi-nexus-senran-kagura.jpg",
      kvSrc: "hpgames.jp",
      company: "HONEY∞PARADE GAMES / Marvelous",
      companyJp: "株式会社HONEY∞PARADE GAMES（マーベラスグループ）",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-11-29（ストア審査未完でサービス開始を延期すると公式告知）",
      capturedAt: "2026-11-30",
      title: { jp: "シノビNEXUS –閃乱カグラ–", cn: "忍者NEXUS -闪乱神乐-", en: "Shinobi NEXUS -Senran Kagura-" },
      genre: "コマンド RPG（ハイパーシノビバトル）",
      platforms: ["iOS", "Android", "Windows 11（DMM GAMES）"],
      release: "2026-11-29（予定日だったが同日に配信延期を公式告知／新たな開始日時は未発表）",
      releasePrecision: "日",
      caution: "11-29 に運営チームが公式 X で、ストア審査が完了していないためサービス開始を延期すると告知した（4Gamer 報道）。新たな開始日時は審査通過後に発表し、延期に伴うお詫び配布の内容も検討中としている。11-30 の進捗報告でも審査待ちが続いている旨のみで、次回報告は 12-01 11:00 頃の予定。開始日の見通しは立っておらず、本場でも配信開始は断定しない。",
      summary: "HONEY∞PARADE GAMES 的《闪乱神乐》系列新作手游，2026 年 8 月 14 日在 Google Play 开启事前登录，iOS 与 DMM GAMES（Windows 11 64bit）版同步受理。2026-11-21 的官方节目「シノビNEXUS スペシャル 2026」上公布服务开始日为 11 月 29 日（周日），11-28 起开放事前下载，具体开服时刻将在官方 X 另行告知。开服纪念向全体玩家发放 1,500 忍魂（相当于 10 连）与 SR 卡「紅姫（忍転身）」，教程后还有可重抽的 10 连扭蛋。故事舞台设定在前作《忍者大师 闪乱神乐 NEW LINK》三年后，描写忍者学生们在善与恶交错之中各自背负信念、直面残酷命运的成长过程。战斗是洗练的指令式 RPG 与忍法结合的「超忍战斗」，角色表现采用卡通渲染 3D，并延续该工作室惯有的「换装、交流、立体场景」功能。角色设计仍由系列元老八重樫南担任。",
      highlight: "【11-29 配信延期を公式告知】ストア審査が完了せず、サービス開始を延期。新たな開始日時は審査通過後に発表し、お詫び配布を検討中。　系列新作回归手机端，前作三年后的全新忍者少女阵容，指令制 RPG＋忍法战斗。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金制）",
        preReg: { open: true, since: "2026-08-14", reward: "DMM GAMES版では総額30万円分のDMMポイントが当たる抽選キャンペーンを実施中。ミニゲームを遊ぶとご褒美動画を視聴可能。App Store／Google Play／DMM GAMES の3ストアで受付中" },
        developer: "株式会社HONEY∞PARADE GAMES（マーベラスグループ）",
        publisher: "株式会社マーベラス",
        region: "日本",
        distribution: "App Store / Google Play（日本）＋ DMM GAMES（Windows 11 64bit）",
        payment: [],
        ipSource: "マーベラスの『閃乱カグラ』シリーズ。キャラクターデザインはシリーズ当初から担当する八重樫南",
        series: "前作アプリ『シノビマスター 閃乱カグラ NEW LINK』から3年後が舞台",
        features: ["洗練されたコマンド RPG と忍法を組み合わせた「ハイパーシノビバトル」", "セルルック3Dによるキャラクター表現", "同スタジオ恒例の「着せ替え・コミュ・ジオラマ」機能", "八重樫南デザインによる新キャラクター陣", "公式サイトで各シノビ少女のプロフィールと秘伝忍法映像を公開"],
        synopsis: "善と悪とが交錯する世界で、それぞれの信念を胸に過酷な運命へ立ち向かうシノビの少女たち。プレイヤーは彼女たちを導く教師として、その青春を見届ける。",
        cast: "公式に声優陣の発表はなし（キャラクターデザイン：八重樫南）"
      },
      news: [
        { source: "ゲームハック（マーベラス公式プレスリリース転載・8/14 Google Play 事前登録開始）", url: "https://gamehack.jp/381554" },
        { source: "QooApp ニュース（Android 事前登録開始と作品概要）", url: "https://news.qoo-app.com/post/442839" },
        { source: "公式サイト（キャラクター紹介・秘伝忍法映像）", url: "https://hpgames.jp/shinovi-nexus/" },
        { source: "Yomimono（電ファミニコゲーマー発の報道：10-07 の新情報映像と 11 月の情報番組）", url: "https://www.yomimono.id/honey-parade-games-details-shinobi-nexus-senran-kagura" },
        { source: "ファミ通（11-21 サービス開始日が 11-29 に決定・11-28 事前ダウンロード開始）", url: "https://www.famitsu.com/article/202611/94710" },
        { source: "AppBank（11-21 HONEY∞PARADE GAMES 発表・開始記念で忍魂 1,500 と SR「紅姫」配布）", url: "https://www.appbank.net/2026/11/21/game/3174111.php" },
        { source: "Yomimono（4Gamer 報道の要約：11-29 ストア審査未完でサービス開始を延期すると公式告知）", url: "http://yomimono.id/shinobi-nexus-senran-kagura-postpones-launch-as-store-review-stalls" },
      ],
      videos: [
        { label: "タイトル発表PV", platform: "YouTube", url: "https://youtu.be/_avt71u1eZc" },
        { label: "公式 YouTube チャンネル @shinovi_nexus", platform: "YouTube", url: "https://www.youtube.com/@shinovi_nexus" },
        { label: "DMM GAMES 版 事前登録ページ", platform: "官方站", url: "https://dmg-shinovi-nexus.hpgames.jp/" },
        { label: "App Store 事前登録ページ", platform: "App Store", url: "https://apps.apple.com/jp/app/id6569243522" },
        { label: "新情報映像（15 名のシノビ少女とストーリー序盤を紹介）", platform: "媒体", url: "https://www.yomimono.id/honey-parade-games-details-shinobi-nexus-senran-kagura" },
      ],
      hype: {
        score: 71,
        signals: [
          "『閃乱カグラ』シリーズ新作という固定ファンベース",
          "八重樫南デザインの新キャラクター群とセルルック3D表現",
          "DMM GAMES 版で総額30万円分のポイントキャンペーンを実施し話題を喚起"
        ]
      },
      tags: ["新作", "手游", "跨平台", "事前登録中", "コマンドRPG", "閃乱カグラ"]
    },

    {
      id: "beast-of-reincarnation",
      kv: "assets/kv/beast-of-reincarnation.jpg",
      kvSrc: "beast-of-reincarnation.happinet-games.com",
      company: "GAME FREAK / Fictions",
      companyJp: "株式会社ゲームフリーク（開発）／Fictions, Inc.（販売）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-08-04",
      capturedAt: "2026-09-15",
      title: { jp: "Beast of Reincarnation", cn: "转生之兽", en: "Beast of Reincarnation" },
      genre: "アクション RPG",
      platforms: ["PlayStation 5", "Xbox Series X|S", "PC"],
      release: "2026-08-04（已发售）",
      releasePrecision: "日",
      summary: "GAME FREAK 完全新作动作 RPG，2026 年 8 月 4 日登陆 PS5 / Xbox Series X|S / PC，日本与亚洲由 Happinet 发行 PS5 实体版，售价 7,980 日元。舞台设定在西历 4026 年、崩坏后的日本：被称作「秽人」而遭疏远的少女艾玛，与腐蚀体「库乌」一同踏上讨伐秽之元凶「轮回之兽」的旅程。战斗采用「一人一兽」的双轨系统——艾玛以实时剑技格斗，库乌则以指令方式释放技能，艾玛成功格挡时累积点数用于发动库乌的能力；该作也是 GAME FREAK 首个非宝可梦体系的 AAA 级完全新作。",
      highlight: "GAME FREAK 三十年来的首个非宝可梦 AAA 新作，「一人一兽」实时＋指令混合战斗。",
      console: {
        status: "2026年8月4日発売（発売済み）",
        os: ["PlayStation 5", "Xbox Series X|S（ダウンロード版のみ）", "PC（Steam・ダウンロード版のみ）"],
        monetization: "PS5 パッケージ版 8,980 円（税込）／ ダウンロード版 Standard Edition 7,980 円（税込）・デジタルデラックスエディション 8,980 円（税込）（ハピネット発表）",
        developer: "ゲームフリーク",
        publisher: "Fictions（日本国内パッケージはハピネット）",
        region: "日本／海外（字幕：日本語・英語・仏・伊・独・西・伯・韓・繁中・簡中、音声：日本語・英語）",
        distribution: "パッケージ版（PS5 のみ）・ダウンロード版",
        stores: ["PlayStation Store", "Microsoft Store", "Steam", "全国のゲーム取扱店"],
        features: [
          "エマのリアルタイムアクションと、犬のクゥへのコマンドベースの戦術を融合させた「1 人と 1 匹」の協同戦闘システム",
          "エマとクゥが共鳴して発動する「開花技」。強敵を討つほど新しい戦闘技術を身につける",
          "西暦 4026 年、文明が崩壊した日本を舞台にした探索型アクション RPG",
          "Xbox Series X|S 版は Xbox Game Pass 対応、PS5 版は PS5 Pro 強化に対応",
          "CERO C（15 歳以上対象）、プレイ人数 1 人（オンラインプレイ非対応）"
        ],
        synopsis: "世界を蝕む「穢れ」の元凶「輪廻の獣」を討つため、記憶と感情を失った穢れ人の少女エマと、白毛の腐蝕犬クゥが遥か西の地を目指す。道中で出会う人々はそれぞれ秘密を抱え、選択が物語を多層にしていく。",
        ipSource: "オリジナル（ゲームフリーク）",
        series: "『ポケットモンスター』シリーズを生んだゲームフリークの完全新作アクション RPG。2025 年設立の Fictions がパブリッシングを担当",
        cast: "エマ（CV：石川由依）、ミコト（CV：石田彰）、シドウ（CV：三上哲）、バウエラ（CV：佐藤利奈）、都の王（CV：金尾哲夫）"
      },
      news: [
        { source: "ハピネット 公式プレスリリース（PS5 パッケージ版 8/4 発売・予約開始）", url: "https://happinet-games.com/release/260420/happinet0420.pdf" },
        { source: "製品情報特設ページ", url: "https://beast-of-reincarnation.happinet-games.com/" },
        { source: "海外公式サイト（Fictions）", url: "https://fictions.com/ja/games/beast-of-reincarnation" },
        { source: "Shane the Gamer（発売週の報道）", url: "https://www.shanethegamer.com/news/game-freaks-beast-of-reincarnation-marvel-tokon-fighting-souls-launch-this-week/" }
      ],
      videos: [
        { label: "公式トレーラー（ハピネット プレスリリース記載）", platform: "YouTube", url: "https://youtu.be/0Zz-hCsuAQs" },
        { label: "製品情報特設ページ", platform: "官方站", url: "https://beast-of-reincarnation.happinet-games.com/" }
      ],
      hype: {
        score: 83,
        signals: [
          "GAME FREAK 初の非ポケモン AAA 作品として海外メディアの露出が大きい",
          "ディレクター古島康太のインタビューが DenFamiNicoGamer / GamesRadar+ 等で拡散",
          "フォトリアルなアートスタイルにより「どこの国のゲームか判別しづらい」と評されるほどの作風刷新"
        ]
      },
      tags: ["新作", "主机", "アクションRPG", "ゲームフリーク", "オリジナルIP"]
    },

    {
      id: "marvel-tokon-fighting-souls",
      kv: "assets/kv/marvel-tokon-fighting-souls.jpg",
      kvSrc: "公式サイト",
      company: "Arc System Works",
      companyJp: "株式会社アークシステムワークス（開発）／PlayStation Publishing（販売）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-08-06",
      capturedAt: "2026-09-15",
      title: { jp: "MARVEL Tōkon: Fighting Souls", cn: "MARVEL Tōkon: Fighting Souls", en: "MARVEL Tōkon: Fighting Souls" },
      genre: "4v4 タッグチーム対戦格闘",
      platforms: ["PlayStation 5", "PC（Steam / Epic Games Store）"],
      release: "2026-08-06（全球）／日本・韓国・豪州・NZ は 08-07",
      releasePrecision: "日",
      summary: "由《罪恶装备》系列的 Arc System Works 开发、PlayStation Studios 与 Marvel Games 联合推出的 4v4 组队对战格斗游戏，2026 年 8 月 6 日全球同步发售 PS5 与 PC（Steam / Epic）版，日本、韩国、澳大利亚与新西兰因时差在 8 月 7 日解锁，售价 7,980 日元。首发 20 名 Marvel 角色，比赛以 1 名主控加 3 名援护的形式进行，四人共享一条「Vital Gauge」而非各自独立的血条；操作上提供传统输入与简易输入两套方案，并支持 PS5 与 PC 之间的完整跨平台联机。",
      highlight: "Arc System Works 用《罪恶装备》的技术力承接 Marvel 授权，四人共享血条的 4v4 结构。",
      console: {
        status: "2026年8月6日 グローバル発売（日本・韓国・豪州・NZ は 8月7日／発売済み）",
        os: ["PlayStation 5", "PC（Steam / Epic Games Store）"],
        monetization: "Standard Edition 7,980 円（税込）、デジタルデラックスエディション 10,480 円（税込）、Ultimate Edition 11,980 円（税込）（日本価格）",
        developer: "アークシステムワークス",
        publisher: "Sony Interactive Entertainment",
        region: "日本／北米／欧州（音声 10 言語、画面言語 15 言語以上）",
        distribution: "ダウンロード版（日本国内のパッケージ版は未確認）",
        stores: ["PlayStation Store", "Steam", "Epic Games Store"],
        features: [
          "4 対 4 のタッグチーム格闘。1 チーム 4 人のうち 1 人を主戦、3 人を援護に配置する",
          "試合開始時に選べるのは 2 人だけ。場面破壊や相手の吹き飛ばしなどで条件を満たすと残りのメンバーが解禁される",
          "チーム全体で 1 本の体力ゲージを共有する独自ルール。三本勝負",
          "従来のコマンド入力に加え、ボタン 1 つで技が出せる「クイック入力」を用意",
          "モーションコミック形式の Episode Mode を収録（約 10 時間、10 言語のボイス）",
          "PS5 Pro Enhanced／DualSense のハプティクスと Tempest 3D オーディオに対応"
        ],
        synopsis: "宇宙勇者（Champion of the Universe）が次の戦場に地球を選び、開催者（Promoter）が「勇者挑戦賽」を宣告する。5 チームが 4 対 4 で角逐し、宇宙勇者に挑む資格を得る者が決まる。",
        ipSource: "MARVEL コミック（Marvel Games 協力）",
        series: "『ギルティギア』『ドラゴンボールファイターズ』を手がけたアークシステムワークスが開発、SIE が発売。ローンチ時のプレイアブルは 20 体／5 チームで、DLC で 4 体以上を追加予定",
        cast: "未発表"
      },
      news: [
        { source: "MARVEL 公式作品ページ（発売告知・映像一覧）", url: "https://www.marvel.com/games/marvel-tokon-fighting-souls" },
        { source: "PlayStation 公式 作品ページ（FAQ・発売日と地域差）", url: "https://playstation.com/zh-hans-hk/games/marvel-tokon-fighting-souls" },
        { source: "GameUpNews（ローンチトレーラー公開の報道）", url: "https://gameupnews.com/marvel-tokon-fighting-souls-launch-trailer-released/" },
        { source: "PCGamingWiki（PC 版の技術情報・発売日）", url: "https://www.pcgamingwiki.com/wiki/Marvel_T%C5%8Dkon%3A_Fighting_Souls" }
      ],
      videos: [
        { label: "ローンチトレーラー（GameUpNews 記事内に埋め込み）", platform: "媒体", url: "https://gameupnews.com/marvel-tokon-fighting-souls-launch-trailer-released/" },
        { label: "公式 X @MARVELTokon（トレーラー告知）", platform: "X", url: "https://x.com/MARVELTokon" },
        { label: "PlayStation 公式作品ページ（映像一覧）", platform: "官方站", url: "https://playstation.com/en-sg/games/marvel-tokon-fighting-souls/" }
      ],
      hype: {
        score: 81,
        signals: [
          "オープンベータが Steam 同時接続3.3万を記録",
          "Marvel という世界規模 IP とアークシステムワークスの格闘ゲーム開発力の組み合わせ",
          "高ランク帯で Blade と Magik が最多使用キャラになるなど対戦コミュニティが活発"
        ]
      },
      tags: ["新作", "主机", "格闘", "アークシステムワークス", "Marvel", "グローバル"]
    },

    {
      id: "unme",
      kv: "assets/kv/unme.jpg",
      kvSrc: "公式サイト",
      company: "Shueisha Games / Historia",
      companyJp: "株式会社集英社ゲームズ（発信元）／株式会社ヒストリア（開発）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-16（発売延期 2027 年・主演キャスト発表／TGS2026 試遊に反映）",
      capturedAt: "2026-09-19",
      title: { jp: "UN:Me", cn: "UN:Me", en: "UN:Me" },
      genre: "ソウル・トリアージ アドベンチャー",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "Steam"],
      release: "2027年（発売予定／当初 2026 年予定から延期）",
      releasePrecision: "年",
      summary: "集英社游戏品牌「集英社ゲームズ」于 2026 年 8 月 26 日公布、由日本工作室 Historia（ヒストリア，Unreal Engine 专业团队，代表作《Faaast Penguin》《Caligula2》）开发的心理冒险，原定 2026 年内登陆 Switch 2／PS5／Steam，2026 年 9 月 16 日宣布延期至 2027 年，理由是追加动作捕捉以强化四个灵魂在对话中的动作与表情差异，具体发售日与价格仍未公布。舞台是少女体内寄宿四个灵魂的精神迷宫：玩家通过与灵魂对话、克服各自的创伤向迷宫深处推进，最终必须决定保留哪一个灵魂、抹除哪一个。TGS2026（9/17-21）集英社ゲームズ 展位（5 号馆 05-C10）提供日本首次试玩。",
      highlight: "【延期 2027】2026-09-16 公开的新预告片确认本作由 2026 年延期至 2027 年，同时公布主人公由 花守ゆみり 配音。TGS2026 集英社ゲームズ 展位（5 号馆 05-C10）的日本首次试玩已收录新的动捕对话场景，可现场体验延期理由所指的那部分改进。　集英社ゲームズ 自社发行业务的全新企划，由 Historia 开发，以「与四个灵魂对话、决定留下谁抹除谁」的检伤分类式结构为核心。",
      news: [
        { source: "プレスリリース要約（発信元：株式会社集英社ゲームズ／発表日時 2026-08-26 12:00）", url: "https://bestcalendar.jp/press/149029" },
        { source: "集英社ゲームズ 作品ページ", url: "https://shueisha-games.com/games/unme/" },
        { source: "PlayStation Store 商品ページ", url: "https://store.playstation.com/ja-jp/concept/10019807" },
        { source: "ヒストリア 公式サイト（開発実績）", url: "https://historia.co.jp/" },
        { source: "Anime News Network（延期至 2027 与 花守ゆみり 主演发表）", url: "https://www.animenewsnetwork.com/news/2026-09-16/un-me-game-trailer-reveals-2027-delay-yumiri-hanamori-casting/.241882" },
        { source: "Techtroduce（延期理由＝对话演出的动捕追加，与 TGS 试玩内容对应）", url: "https://www.techtroduce.com/unme-delayed-2027" },
      ],
      videos: [
        { label: "公式サイト（情報集約・映像）", platform: "官方站", url: "https://unme.shueisha-games.com/" },
        { label: "ヒストリア 公式 X @historia_Inc", platform: "X", url: "https://x.com/historia_Inc" }
      ],
      hype: {
        score: 64,
        signals: [
          "集英社ゲームズの自社パブリッシング企画で、ディレクターは『Caligula』シリーズの山中拓也。開発は Unreal Engine 専門の国内スタジオ Historia",
          "TGS2026 で日本初の試遊を実施し、延期理由に挙げた動画・表情の改善を実際に触れられる状態で出している",
          "主演に花守ゆみり を起用。発売は 2027 年で具体的な日付・価格は未発表"
        ]
      },
      tags: ["新作", "主机", "アドベンチャー", "集英社ゲームズ", "オリジナルIP"]
    },

    {
      id: "kyoto-xanadu",
      kv: "assets/kv/kyoto-xanadu.jpg",
      kvSrc: "gamewith.jp",
      company: "Nihon Falcom",
      companyJp: "日本ファルコム株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-07-16",
      capturedAt: "2026-09-15",
      title: { jp: "亰都ザナドゥ -桜花幻舞-", cn: "京都幻都 -樱花幻舞-", en: "Kyoto Xanadu" },
      genre: "デュアルディメンショナル ARPG（双维度动作 RPG）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Steam"],
      release: "2026-07-16（已发售）",
      releasePrecision: "日",
      summary: "日本 Falcom 的完全新作动作 RPG，2026 年 7 月 16 日登陆 Switch 2 / Switch / PS5 / Steam，通常版 7,920 日元，同日推出同捆特制艺术盒的 Limited Edition。《东亰幻都》的舞台被整体重置为「亰都」——成为首都的现代日本，故事围绕觉醒为《适格者》的少年少女与异界「XANADU」展开。战斗由两套动作构成：以射击与属性解谜探索迷宫的 2D 动作，以及可用《ソウルアクセル》强化自身、以精准格挡触发一击必杀反击《一閃》的 3D 动作。学园日常部分则通过卡牌牌组上课提升参数、与同学交流、在京都街区探索美食与景点。繁体中文版由云豹娱乐同日同步推出。",
      highlight: "《东亰幻都》十周年，舞台移到「亰都」，2D 探索＋3D 战斗的双维度 ARPG。",
      console: {
        status: "2026年7月16日発売（発売済み）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Steam"],
        monetization: "通常版 7,920 円（税込・小売店の希望小売価格表記／日本ファルコム）。アジア版は一般版 HK$417 / NT$1,690、Nintendo Switch 2 Edition HK$427 / NT$1,721、Switch 2 Edition アップグレードパス HK$10 / NT$31（クラウディッドレパードエンタテインメント）",
        developer: "日本ファルコム",
        publisher: "日本ファルコム（日本）／ クラウディッドレパードエンタテインメント（アジア）",
        region: "日本／アジア（字幕：日本語・簡体中文・繁体中文・韓国語、音声：日本語）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam", "全国のゲーム取扱店"],
        features: [
          "2D と 3D を切り替える「双维度（デュアルディメンション）」ARPG。学園地下の巨大迷宮は横スクロールの 2D 戦闘、異界門の先は 3D 戦闘",
          "「ソウルデバイス」の強化に加え、3D 戦闘で得た「ガーディアン」カードを装備して能力を大幅に引き上げる育成",
          "授業前に「行動カード」を配置する学園パート。科目の能力値と他キャラとの好感度が変化する",
          "放課後は京都の街を自由に散策。観光地での情報収集、商店街での買い物、同級生との食事など",
          "チャット会話やサイドクエストなど、日常パートの要素が豊富"
        ],
        synopsis: "2015 年『東亰ザナドゥ』の世界観を土台にした完全新作。首都を京都とする現代日本で、少年少女が「資格者」として次々に覚醒し、異界を巡る冒険が始まる。主人公・神矢伶はある事件を機に異獣と対抗する力を得て比良坂学園へ転入し、異界の完全攻略を目指す。",
        ipSource: "『東亰ザナドゥ』（日本ファルコム）の世界観を継承した新規タイトル",
        series: "ファルコムの新規 IP。Famitsu 週榜で Switch 版 15,431 本・PS5 版 13,206 本、実体版首週合計 28,637 本",
        cast: "未発表"
      },
      news: [
        { source: "日本ファルコム 公式プレスリリース（7月16日発売決定）", url: "https://www.falcom.co.jp/page/wp-content/uploads/2026/03/260313_KX_ReleaseDate_jp.pdf" },
        { source: "公式サイト 最新情報（ローンチPV 2026-07-16／Ver.1.04 2026-08-13）", url: "https://www.falcom.co.jp/kyoxana/topics/" },
        { source: "GameWith ゲームDB（作品概要・価格情報）", url: "https://gamewith.jp/gamedb/10831" },
        { source: "ファミ通発売週レビュー（9/8/8/9＝34点）", url: "https://www.nintendonewshub.com/news/famitsu-review-scores-july-12-2026-first-scores-for-kyoto-xanadu-culdcept-begins" }
      ],
      videos: [
        { label: "ローンチPV（公式サイト映像ページ・2026-07-16 公開）", platform: "官方站", url: "https://www.falcom.co.jp/kyoxana/topics/" },
        { label: "繁体中文版 35秒 Web CM（云豹娱乐）", platform: "YouTube", url: "https://youtu.be/ulAvztkCmOs" },
        { label: "繁体中文版 15秒 Web CM", platform: "YouTube", url: "https://youtu.be/Gt_LqThEA0Y" }
      ],
      hype: {
        score: 69,
        signals: [
          "『東亰ザナドゥ』生誕10周年を冠した完全新作",
          "ファミ通クロスレビュー34点（9/8/8/9）",
          "Switch版15,431本・PS5版13,206本の初週実売で、既存ファン層の安定需要を確認"
        ]
      },
      tags: ["新作", "主机", "ARPG", "ファルコム", "リメイク/新章"]
    },

    {
      id: "honogurashi-no-niwa",
      kv: "assets/kv/honogurashi-no-niwa.jpg",
      kvSrc: "nippon1.jp",
      company: "Nippon Ichi Software",
      companyJp: "株式会社日本一ソフトウェア",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-07-30",
      capturedAt: "2026-09-15",
      title: { jp: "ほの暮しの庭", cn: "恬静生活之庭", en: "Honogurashi no Niwa" },
      genre: "生活シミュレーション",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Steam", "Windows"],
      release: "2026-07-30（已发售）",
      releasePrecision: "日",
      summary: "日本一软件于 2026 年 7 月 30 日推出的完全新作生活模拟游戏，由《夜回》系列团队打造。玩家在乡村经营农作、畜牧、钓鱼、狩猎，并与村民往来；作品在可理解的生活模拟框架上叠加了「村规」「安心暮し模式」等设定，把「因习村」的悬疑与恐怖要素编进日常循环，形成明显的题材差异化。实体版在发售前受注 6 万本，三平台首周实体合计约 4 万本；2026 年 9 月 2 日公司公告宣布国内累计销量突破 20 万本。",
      highlight: "《夜回》团队的乡村生活模拟，把悬疑恐怖揉进日常劳作，国内销量突破 20 万本。",
      console: {
        status: "2026年7月30日発売（発売済み）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Steam", "Windows"],
        monetization: "9,020 円（税込・小売店の希望小売価格表記）。Nippon1.jp ショップ プレミアム限定版は Switch 2 版 25,850 円（税込）・Switch 版 24,750 円（税込）",
        developer: "日本一ソフトウェア",
        publisher: "日本一ソフトウェア",
        region: "日本（Nintendo Switch 2 版は日本語・国内専用ソフト）",
        distribution: "パッケージ版（Nintendo Switch 2 版はキーカード仕様）・ダウンロード版",
        stores: ["Nintendo eShop", "Nintendo Store", "PlayStation Store", "Steam", "Nippon1.jp ショップ", "全国のゲーム取扱店"],
        features: [
          "山あいに佇む小さな村「彼ヶ津村」を舞台にした生活シミュレーション。農作・畜産・釣り・狩り・村人との交流を軸にする",
          "村はずれの古びた小屋と荒れた庭から始まり、素材を集めて道具を手作りすると「できること」が広がっていく",
          "村の祭事や手伝いを通じて村人との交流を深める進行。老若男女さまざまな住民が暮らす",
          "『夜廻』シリーズのスタッフが手がけ、郷愁のある田舎暮らしに村の因習とサスペンスの要素を重ねている",
          "難易度選択に対応（「安心暮しモード」など）。Nintendo Switch 2 版と Switch 版はセーブデータの互換性がない",
          "追加コンテンツ『デジタルアートブック&サウンドトラック』を発売同日に配信"
        ],
        synopsis: "山の中で彷徨っていた幼い主人公が村の人々に保護され、村のために働くことを条件に暮らしを許される。まずは荒れた庭を耕して畑を作るところから始まる、日本の原風景を描いた生活シミュレーション。",
        ipSource: "オリジナル（日本一ソフトウェア）",
        series: "『夜廻』シリーズのスタッフによる新規 IP。発売前に実体版の受注が 6 万本に達し、Famitsu 週榜の実体版首週（Switch 2 / Switch / PS5 合計）は約 40,303 本",
        cast: "未発表"
      },
      news: [
        { source: "日本一ソフトウェア 公式サイト（製品情報）", url: "https://nippon1.jp/consumer/honogurashi/product.html" },
        { source: "日本一ソフトウェア 公式サイト（発表・予約受付開始）", url: "https://nippon1.jp/consumer/honogurashi/topics/debut" },
        { source: "国内販売20万本達成のプレスリリース（2026-09-02）", url: "https://www.nippon1.co.jp/news/pdf/2026/20260902_01.pdf" },
        { source: "Nintendo Store 商品ページ（配信日・対応機種）", url: "https://store-jp.nintendo.com/item/software/D70010000101687" }
      ],
      videos: [
        { label: "公式サイト（PV・製品情報）", platform: "官方站", url: "https://nippon1.jp/consumer/honogurashi/product.html" },
        { label: "Nintendo Store 商品ページ（紹介映像）", platform: "商店", url: "https://store-jp.nintendo.com/item/software/D70010000101687" }
      ],
      hype: {
        score: 67,
        signals: [
          "国内累計20万本突破（2026-09-02 公式発表）",
          "ファミ通7月28日〜8月2日週で三機種合計約40,303本の初週実売",
          "『夜廻』スタッフという開発陣の知名度による事前注目"
        ]
      },
      tags: ["新作", "主机", "生活シミュレーション", "日本一ソフトウェア", "オリジナルIP"]
    },

    {
      id: "splatoon-raiders",
      kv: "assets/kv/splatoon-raiders.jpg",
      kvSrc: "nintendonewshub.com",
      company: "Nintendo",
      companyJp: "任天堂株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-07-23",
      capturedAt: "2026-09-15",
      title: { jp: "スプラトゥーン レイダース", cn: "斯普拉遁 涂击队", en: "Splatoon Raiders" },
      genre: "探索アクション（スプラトゥーンシリーズ初の外伝）",
      platforms: ["Nintendo Switch 2（独占）"],
      release: "2026-07-23（已发售）",
      releasePrecision: "日",
      summary: "《斯普拉遁》系列首部外传作品，2026 年 7 月 23 日在 Switch 2 独占发售，售价 6,480 日元。主角「机械师」与「鱼浆帮」迫降在布满漩涡的「涡潮群岛」，一边击退挡路的鲑鱼、一边围绕岛上的宝藏展开冒险。玩家在武器之外还能装备并强化「配件」，用迅捷动作、重击或技术型道具打出不同流派；鱼浆帮可乘上调查机甲支援，使用奥义一举清场。制作人为井上精太，导演伊藤嘉彦，支持 1 人与 2〜4 人游玩。本作把系列惯有的涂地对战重构为带 RPG 数值与装备构筑要素的单人/合作探索。",
      highlight: "系列首个外传，把 PVE 打工手感重构为 RPG 式刷宝与装备构筑，首周实体 47.5 万本。",
      console: {
        status: "2026年7月23日発売（発売済み）",
        os: ["Nintendo Switch 2（専用）"],
        monetization: "ダウンロード版 6,480 円（税込）／ パッケージ版 7,480 円（税込）（任天堂公式サイト表記）",
        developer: "任天堂",
        publisher: "任天堂",
        region: "日本／北米／欧州（日本語・英語・仏・伊・独・西・蘭・韓・簡体中文・繁体中文）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "Nintendo Store", "全国のゲーム取扱店"],
        features: [
          "『スプラトゥーン』シリーズ初のスピンオフ。対人戦ではなく、島の探索とシャケ討伐を軸にした「オタカラ・ハント」",
          "ブキは 100 種類以上。スピード／パワー／テクニカルの 3 タイプから最大 2 つまで同時装備できる「ガジェット」で自分好みに調整",
          "拾った「ガジェットパーツ」で性能を強化・変化させ、タンクやブキも素材から開発する成長要素",
          "ローカル通信・インターネット通信で最大 4 人の協力プレイ。シャケのレベルは自動調整される",
          "ソロ中でも「ヘルプ」を要請して一時的に最大 3 人と一緒に探索できる",
          "amiibo 3 種が同時発売"
        ],
        synopsis: "「ウズシオ諸島」に不時着した新主人公「メカニック」と「すりみ連合」が、狂暴なシャケを退けて島のオタカラを目指す。本編の PvP 主軸を外し、探索と強化を中心に据えたシリーズ初の派生作。",
        ipSource: "『スプラトゥーン』シリーズ（任天堂）",
        series: "本編ではなくソロ／協力向けのスピンオフとして展開。ニンテンドーeショップと Nintendo Store で早期購入キャンペーンを実施。Famitsu 7/20-26 週の実体版首週は約 47.5 万本、8/2 時点の累計は約 54.8 万本",
        cast: "未発表"
      },
      news: [
        { source: "任天堂（香港）TOPICS（本日発売・CM・開発者インタビュー）", url: "https://nintendo.com/hk/topics/article/4mwivan6eArpr1VQNuIaGz" },
        { source: "任天堂 公式製品ページ（Switch 2）", url: "https://www.nintendo.com/hk/games/switch2/aadla?modal=multi" },
        { source: "Famitsu 国内週販（7/20〜7/26 初週 474,684 本）", url: "https://www.nintendonewshub.com/news/famitsu-software-sales-7-20-26-7-26-26-top-30" }
      ],
      videos: [
        { label: "任天堂 公式製品ページ（紹介映像・CM）", platform: "官方站", url: "https://www.nintendo.com/hk/games/switch2/aadla?modal=multi" },
        { label: "任天堂（香港）TOPICS（CM・開発者インタビュー映像）", platform: "官方站", url: "https://nintendo.com/hk/topics/article/4mwivan6eArpr1VQNuIaGz" }
      ],
      hype: {
        score: 88,
        signals: [
          "Famitsu 初週実売 474,684 本、8月2日時点で累計約548,226本",
          "Switch 2 独占の第一方ラインアップとして7月のソフト牽引役",
          "メディアスコア Metacritic 80／OpenCritic 80、IGN 9点"
        ]
      },
      tags: ["新作", "主机", "アクション", "任天堂", "Switch2独占"]
    },

    {
      id: "alchemist-portmasters",
      kv: "assets/kv/alchemist-portmasters.jpg",
      kvSrc: "appbank.net",
      company: "KMS / K3 Studio",
      companyJp: "株式会社KMS ゲームスタジオ「K3 Studio」",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-09-02",
      capturedAt: "2026-09-15",
      title: { jp: "誰ガ為のアルケミスト ポートマスターズ", cn: "为了谁的炼金术师 港口大师", en: "Alchemist Portmasters" },
      genre: "高速战斗 RPG（战略向）",
      platforms: ["iOS", "Android"],
      release: "未定（事前登录受理中）",
      releasePrecision: "未定",
      summary: "KMS 旗下工作室 K3 Studio 于 9 月 2 日开启事前登录。本作继承《为了谁的炼金术师》世界观，描写另一条命运线的平行世界。舞台是炼金术光与影交错的巴贝尔大陆——国家间纷争、圣石暴走、罪兽威胁令世界走向混沌；来自异邦的主人公与「命运的见证者」乌洛波洛斯缔结契约，获得炼金术之力，与过去的幻影兵并肩作战。",
      highlight: "原系列全球累计下载突破 1250 万，事前登录按人数阶梯发放幻晶石与十连召唤券。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（一部アプリ内課金）",
        preReg: { open: true, since: "2026-09-02", reward: "1万人：幻晶石1,000＋10連ユニット召喚チケット／3万人：幻晶石1,000＋武具&戦術10連召喚チケット／5万人：幻晶石1,000＋SSR以上1枠確定10連召喚チケット＋URウロボロス" },
        developer: "K3 Studio（株式会社KMS）",
        publisher: "K3 Studio",
        region: "日本（App Store / Google Play）",
        distribution: "App Store / Google Play（日本区）",
        ipSource: "『誰ガ為のアルケミスト』シリーズ",
        series: "シリーズ全世界累計 1,250万DL 突破",
        features: ["戦略を研ぎ澄ますハイスピードバトル", "幻影兵（過去の英雄）を仲間に編成", "事前登録者数連動の報酬キャンペーン", "公式X フォロー&リポスト キャンペーン同時開催（9/16 23:59 まで）"],
        synopsis: "錬金術の光と影が交錯するバベル大陸。国家間の争い、聖石の暴走、罪獣の脅威により世界は混沌へ。異邦より訪れた主人公は「運命の見届け人」ウロボロスと契約し、《錬金術》の力を手にする。"
      },
      news: [
        { source: "AppBank（事前登録開始と報酬詳細）", url: "https://www.appbank.net/2026/09/02/game/3093171.php" }
      ],
      videos: [
        { label: "AppBank 报道（公开正式 PV 与事前登录奖励明细）", platform: "媒体", url: "https://www.appbank.net/2026/09/02/game/3093171.php" },
        { label: "官方网站（事前登录入口）", platform: "官方站", url: "https://al-portmasters.com/" },
        { label: "App Store 预约页", platform: "App Store", url: "https://apps.apple.com/jp/app/id6781944992" },
        { label: "官方 X @tagatame_pm", platform: "X", url: "https://x.com/tagatame_pm" }
      ],
      hype: {
        score: 55,
        signals: [
          "前作全球 1250 万 DL 的用户基础",
          "事前登录阶段，热度取决于突破人数节奏",
          "系列向平行世界线扩张，老玩家关注度高于新玩家"
        ]
      },
      tags: ["新作", "手游", "事前登録中", "RPG", "IP续作"]
    },

    {
      id: "sakamoto-days-rogue-dawn",
      kv: "assets/kv/sakamoto-days-rogue-dawn.jpg",
      kvSrc: "haveagood-holiday.com",
      company: "Rudel Inc.",
      companyJp: "株式会社Rudel（本社：東京都新宿区）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-11",
      capturedAt: "2026-09-15",
      title: { jp: "SAKAMOTO DAYS Mission: Rogue Dawn", cn: "SAKAMOTO DAYS Mission: Rogue Dawn", en: "SAKAMOTO DAYS Mission: Rogue Dawn" },
      genre: "养成 × Roguelite 动作",
      platforms: ["iOS", "Android"],
      release: "2026-09-11（已开服）",
      releasePrecision: "日",
      summary: "东京新宿的 Rudel 于 9 月 11 日正式开服，改编自电视动画《SAKAMOTO DAYS》。玩法为「角色养成 × Roguelite 动作」：训练模式自由培养已获得角色，战斗模式检验成果并面对大量敌人与机关；采用直觉式闪避与攻击操作，并可构筑卡组。战斗中可切换编队内的同伴角色，实现协力突破。",
      highlight: "动画改编手游中少见的 Roguelite 构筑路线，单局短、重复游玩驱动强。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS 15 以上", "Android 9.0 以上（予定）"],
        monetization: "基本無料（アプリ内課金あり）",
        preReg: { open: false, since: "2026-05-25", reward: "事前登録者数に応じて段階的にアプリ内アイテムを配布するキャンペーン（受付期間：2026年5月25日〜サービス開始まで）。サービス開始に伴い受付終了。" },
        launch: "2026-09-11",
        developer: "Rudel Inc.",
        publisher: "Rudel Inc.",
        region: "日本",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "TVアニメ『SAKAMOTO DAYS』（原作：鈴木祐斗／集英社）",
        series: "原作は鈴木祐斗『SAKAMOTO DAYS』（集英社『週刊少年ジャンプ』連載、単行本24巻、全世界累計発行部数1,500万部超・2025年8月時点）。TVアニメ化（TMS ENTERTAINMENT制作）を経て、実写映画が2026年GWに公開予定。同IPでは先行して GOODROID によるパズルゲーム版が発表されており、本作は2作目のスマホゲームにあたる。",
        features: ["育成モード＋バトルモードの二本立て", "デッキ構築による戦略性", "編隊内の仲間キャラを戦闘中に切替", "キャラごとに異なる戦闘スタイル（打撃・斬撃・銃撃）", "短時間で遊べるローグライト設計"],
        synopsis: "迫りくる殺し屋たちを退け、勝利をつかみ取る。育成したキャラクターで武器と技を組み合わせ、一撃で戦況を覆す。",
        cast: "ゲーム独自のボイスクレジットは未発表。原作アニメ側の主要キャストは坂本太郎：杉田智和／朝倉シン：島﨑信長／陸少糖：佐倉綾音／坂本葵：東山奈央／坂本花：木野日菜 ほか。",
      },
      news: [
        { source: "Holiday Travel（开服公告・游戏概览）", url: "https://haveagood-holiday.com/en/articles/sakamoto-days-mission-rogue-dawn-launch" }
      ],
      videos: [
        { label: "开服公告（含游戏画面与玩法说明）", platform: "媒体", url: "https://haveagood-holiday.com/en/articles/sakamoto-days-mission-rogue-dawn-launch" },
        { label: "官方网站", platform: "官方站", url: "http://sakarogu.jp/" },
        { label: "官方 X @sakarogu_jp", platform: "X", url: "https://x.com/sakarogu_jp" }
      ],
      hype: {
        score: 58,
        signals: [
          "动画 IP 热度直接转化为首发用户",
          "已开服，后续取决于运营节奏与卡池设计",
          "Roguelite 设计在同类动画改编手游中属差异化"
        ]
      },
      tags: ["已上线", "手游", "IP改编", "Roguelite"]
    },

    {
      id: "ame-nochi-hare-onna",
      kv: "assets/kv/ame-nochi-hare-onna.jpg",
      kvSrc: "thisisgamesea.com",
      company: "GAME FREAK",
      companyJp: "株式会社ゲームフリーク",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-17（TGS2026 展台で「るるぶ特別版」配布／事前予約は 9/16 より受付中）",
      capturedAt: "2026-09-18",
      title: { jp: "雨のちハレ女", cn: "雨过天晴女", en: "Ame nochi Hare Onna / Rainy Day, Sunny Girl" },
      genre: "天气联动魔法少女（官方自称「洗衣游戏」）",
      platforms: ["iOS", "Android"],
      release: "2026年冬",
      releasePrecision: "季",
      summary: "《宝可梦》系列开发商 GAME FREAK 公布完全新 IP。舞台为现代日本，主角为能把天气转化为魔力的「晴女（ハレ女）」，与搭档精灵「クモリン」一同活动。核心机制是接入 Weathernews 的实时天气数据——现实中的晴雨会直接改变战斗与可选择行动，并包含换洗、晾晒等生活要素。由宝可梦系列监督大森滋担任总监兼制作人，与 CHRONOGATE 联合开发。TGS2026 的 GAME FREAK 展台除把校舍实景化（晴女社办、福利社、阳台）外，还配布与 JTB Publishing 旅游指南《るるぶ》合作制作的《るるぶ特別版 雨のちハレ女》——以るるぶ的版式介绍五所晴女学园（英国 Weatherdry Academy、京都 黒白映風学園、沖縄 陽春若夏学校、北海道 雲霧ヶ峰学園、東京 あっぱれ女学院）与周边景点，封面印有「今冬配信予定・事前予約受付中」。",
      highlight: "【TGS2026 9/18】GAME FREAK 展台配布与 JTB《るるぶ》合作的特别版指南书（介绍五所晴女学园与周边景点，封面标注「今冬配信予定・事前予約受付中」），并把あっぱれ女学院的社办、福利社、阳台等场景等身大复原。　现实天气＝游戏变量：接入 Weathernews 实时数据，现实中的晴雨直接改变战斗与可选择行动，灵感来自大森滋「洗衣服前先查天气预报」的日常习惯。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり）",
        preReg: { open: true, since: "2026-09-16", reward: "App Store・Google Play および公式サイトで事前予約を受付中（2026-09-16 開始）。開始と同時に公式サイト・最新キービジュアル 2 種・ゲーム画面・主要キャラクター詳細を公開。人数マイルストーン型の特典内容は公式発表待ち。" },
        developer: "GAME FREAK × CHRONOGATE",
        publisher: "GAME FREAK",
        region: "日本先行（海外配信は未発表）",
        distribution: "App Store / Google Play（日本先行配信。両ストアで予約受付中）",
        payment: [],
        ipSource: "GAME FREAK の完全新規オリジナル IP。ポケットモンスターシリーズとは無関係で、The Pokémon Company は関与していない。",
        series: "GAME FREAK は『ポケットモンスター』シリーズのほか、オリジナル作品として『Beast of Reincarnation』などを手がけてきた。本作は同社のオリジナル IP によるスマホ向けタイトル。共同開発は横浜拠点の CHRONOGATE（『Pokémon Champions』『TRIBE NINE』などに関与）。監督兼プロデューサーは大森滋。",
        features: ["現実の天気予報データ（Weathernews）と連動", "晴れ／雨でキャラクターの能力が変化", "「ハレ女」×「クモリン」の変身バトル", "洗濯・乾燥などの生活要素をゲーム化", "TGS2026（9/17-21）に特別ブースを出展"],
        synopsis: "現代日本の日常が舞台。天気を魔法の力に変える「ハレ女（晴女）」と、その相棒「クモリン」が日本の各地を巡り、人々の気持ちを明るくしていく。",
        cast: "晴渡向日葵：河野日和／洗井ぽん：長野佑紀／天ノ原ゆうり：河野みりか ほか"
      },
      news: [
        { source: "Anime News Network", url: "https://animenewsnetwork.com/news/2026-09-14/pokemon-developer-game-freak-announces-ame-nochi-hare-onna-mobile-game/.241755" },
        { source: "巴哈姆特 GNN（事前予約開始・TGS 参展情報）", url: "https://gnn.gamer.com.tw/detail.php?sn=311703" },
        { source: "ThisIsGame SEA（開発体制と気象連動の解説）", url: "https://thisisgamesea.com/game/mobile-game/game-freak-ame-no-chi-hare-onna-mobile-laundry-game" },
        { source: "Game8（事前登録状況・配信地域）", url: "https://game8.co/articles/release-dates/ame-nochi-hare-onna-release-date-and-time" },
        { source: "VICE", url: "https://www.vice.com/en/article/game-freak-new-game-rainy-day-sunny-girl/" },
        { source: "Game8", url: "https://game8.co/articles/latest/pokemon-devs-next-game-is-a-free-to-play-mobile-game-about-magical-girls" },
      { source: "Quest Board.JP（るるぶ特別版の配布と展台の等身大復元）", url: "https://quest-board.jp/en/quests/2026-000000649-000024732" }
      ],
      videos: [
        { label: "公式サイト（最新キービジュアル「巡回」「戦闘」・ゲーム画面を公開）", platform: "官方站", url: "https://hare-onna.jp/" },
        { label: "巴哈姆特 GNN 报道（事前予約開始・TGS2026 展位情报）", platform: "媒体", url: "https://gnn.gamer.com.tw/detail.php?sn=311703" },
        { label: "Anime News Network 报道（含正式预告 PV 与角色视觉）", platform: "媒体", url: "https://animenewsnetwork.com/news/2026-09-14/pokemon-developer-game-freak-announces-ame-nochi-hare-onna-mobile-game/.241755" },
        { label: "Android Hire 报道（配信地域・事前登录状况梳理）", platform: "媒体", url: "https://www.androidhire.com/ame-nochi-hare-onna-game-freak-mobile-game" },
        { label: "VICE 报道（玩法机制与开发体制说明）", platform: "媒体", url: "https://www.vice.com/en/article/game-freak-new-game-rainy-day-sunny-girl/" }
      ],
      hype: {
        score: 76,
        signals: [
          "宝可梦开发商 + 大森滋监督，IP 关注度天然高",
          "9/16 事前预约开放当日即被日台两地媒体同步报道，事前登录启动本身成为二次话题",
          "「现实天气联动」机制在日英双语媒体被反复解读为话题点",
          "TGS2026 设专用展台（9/17-21），热度将续接至公众日"
        ]
      },
      tags: ["新IP", "手游", "天气联动", "事前登录", "TGS2026"]
    },

    {
      id: "blue-nova",
      kv: "assets/kv/blue-nova.jpg",
      kvSrc: "appbank.net",
      company: "GungHo Online Entertainment",
      companyJp: "ガンホー・オンライン・エンターテイメント",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-17（TGS2026 GungHo 展台 06-C06 で完全版トレーラーと TGS 限定映像を上映）",
      capturedAt: "2026-09-17",
      title: { jp: "B.L.U.E. NOVA", cn: "B.L.U.E. NOVA", en: "B.L.U.E. NOVA" },
      genre: "共斗弹幕射击 / Co-op PvE TPS",
      platforms: ["PC (Steam)"],
      release: "2027年",
      releasePrecision: "年",
      summary: "《智龙迷城》《仙境传说》开发商 GungHo 公布免费游玩共斗 PvE 第三人称射击新作。舞台为殖民星球 DIVAL，人类对抗失控 AI「EVE」及其机械军团。招牌机制「R.I.N.G.」把与陌生玩家的偶遇变成火力——踏入光环并肩即触发「Infinite Barrage」，无限弹药无需装填。主模式 Tower Raid 支持最多 30 人，另有 6 人 Boss Raid。",
      highlight: "【TGS2026 9/17】GungHo 展位（6 号馆 06-C06）放映完全版预告与 TGS 限定影像，到场先到先得限定周边，是本届 GungHo 主推。　把「路上遇到的陌生人」本身设计成核心机制，而非赛前组队的固定小队。",
      console: {
        status: "2027年配信予定",
        os: ["PC (Steam)"],
        monetization: "基本プレイ無料（F2P）",
        developer: "ガンホー・オンライン・エンターテイメント（発表は GungHo Online Entertainment America）",
        publisher: "ガンホー・オンライン・エンターテイメント",
        region: "グローバル（公式 SNS・Steam ストアページともに世界向け）",
        distribution: "ダウンロード専売（Steam）",
        stores: ["Steam"],
        features: [
          "リングシステム：戦場で味方とリング内に並ぶと「Infinite Barrage（無限の弾丸）」が発動",
          "メインモード「Tower Raid」は最大 30 人の協力プレイに対応",
          "ヒーローを選び、アーマーとスキルツリーでロードアウトをカスタム",
          "オープンワールドを舞台にした次世代型の協力 PvE シューター"
        ],
        synopsis: "西暦 2200 年、地球の終焉を前に人類は地球に酷似した惑星 DIVAL へ移住。しかし開発を統括していた AI「EVE」が暴走し、機械兵器の反乱が勃発。世界は革新と希望を求める傭兵、すなわち「ヒーロー」の到来を待っていた。",
        cast: "未発表",
        ipSource: "ガンホー・オンライン・エンターテイメントの新規オリジナル IP",
        series: "新規 IP（同社は『パズル＆ドラゴンズ』『ニンジャラ』『LET IT DIE』などを手がける）"
      },

      news: [
        { source: "GungHo 官方新闻稿", url: "https://gunghoonline.com/2026/09/14/gungho-online-entertainment-reveals-co-op-pve-shooter-b-l-u-e-nova-supporting-up-to-30-players/" },
        { source: "AppBank（VTuber SNIVPA 联动细节）", url: "https://www.appbank.net/2026/09/15/game/3104757.php" },
        { source: "Pixels In Orbit（机制深读）", url: "https://pixelsinorbit.com/news/blue-nova-announced-gungho-online-entertainment-september-14-2026-free-to-play-co-op-pve-third-person-shooter-pc-2027-unlimited-attack-ring-infinite-ammo-tower-raid-30-players-master-tower-boss-raid-six-players-eve-singula-deval-usf-seraphy-rico-jj-logi-super-teaser-pv" }
      ],
      videos: [
        { label: "GungHo 官方新闻稿（附正式预告 PV）", platform: "官方", url: "https://gunghoonline.com/2026/09/14/gungho-online-entertainment-reveals-co-op-pve-shooter-b-l-u-e-nova-supporting-up-to-30-players/" },
        { label: "AppBank 报道（VTuber SNIVPA 联动与主题曲 MV）", platform: "媒体", url: "https://www.appbank.net/2026/09/15/game/3104757.php" },
        { label: "Steam 商店页（愿望单开放中）", platform: "Steam", url: "https://store.steampowered.com/app/4881120/" },
        { label: "官方网站", platform: "官方站", url: "https://bluenova-thegame.com/" }
      ],
      hype: {
        score: 66,
        signals: [
          "VTuber「SNIVPA」跨媒介企划（游戏角色同时以真实 VTuber 出道）制造次级话题",
          "30 人大型 PvE 与 F2P 定位在射击品类中属差异化切口",
          "TGS2026 ガンホーブース 06-C06 出展"
        ]
      },
      tags: ["新IP", "F2P", "射击", "VTuber联动", "TGS2026"]
    },

    {
      id: "rhapsody-in-scarlet",
      kv: "assets/kv/rhapsody-in-scarlet.jpg",
      kvSrc: "konami.com",
      company: "KONAMI",
      companyJp: "コナミデジタルエンタテインメント",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-03",
      capturedAt: "2026-09-15",
      title: { jp: "Rhapsody in Scarlet", cn: "绯红狂想曲", en: "Rhapsody in Scarlet" },
      genre: "魔法动作冒险",
      platforms: ["PS5", "Xbox Series X|S", "PC (Steam)"],
      release: "未定",
      releasePrecision: "未定",
      summary: "KONAMI 完全新作。舞台为爵士乐鼎盛的 1920 年代纽约，玩家扮演年轻魔法师 Ellie Myers（表面身份是追逐梦想的爵士歌手），与精锐魔法师组织「探索者」领袖 Ilya 相遇，共同追查神秘黑手党的阴谋。战斗以「魔法 × 魔兽」组合连段为特色，可按战况切换近距、远距与范围攻击。",
      highlight: "音乐由 SOIL & \"PIMP\" SESSIONS 与创作歌手 Emi Meyer 合作主题曲《Cool/Hot》，配乐本身即是卖点。",
      news: [
        { source: "KONAMI 官方（PRESS START 内容汇总）", url: "https://www.konami.com/games/eu/en/topics/19295/" },
        { source: "GameApps.hk（角色与配音阵容）", url: "https://www.gameapps.hk/news/70724/rhapsody-in-scarlet/" },
        { source: "Eurogamer（State of Play 汇总）", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" }
      ],
      videos: [
        { label: "Announcement Trailer 官方预告", platform: "YouTube", url: "https://youtu.be/JbV1RSQ3bjg" },
        { label: "Story Trailer 故事预告", platform: "YouTube", url: "https://youtu.be/ok5z5wsgJXs" },
        { label: "主题曲《Cool/Hot》特别影像", platform: "YouTube", url: "https://www.youtube.com/watch?v=qaYFGhohwEE" },
        { label: "KONAMI PRESS START 完整直播", platform: "YouTube", url: "https://youtu.be/us-U1NKynio" },
        { label: "KONAMI 官方作品页（愿望单入口）", platform: "官方站", url: "https://www.konami.com/games/ris/" }
      ],
      hype: {
        score: 75,
        signals: [
          "State of Play Japan 单独环节 + KONAMI PRESS START 双重曝光",
          "日英双语 CV 阵容（鬼头明里 / Cherami Leigh）覆盖两市场",
          "爵士 × 魔法 × 1920s 纽约的题材在社媒辨识度高"
        ]
      },
      tags: ["新IP", "动作", "音乐", "PS"],
      voice: "Ellie: Cherami Leigh / 鬼头明里　Ilya: Hannah Grace / 大西沙织"
    },

    {
      id: "project-zircon",
      kv: "assets/kv/project-zircon.jpg",
      kvSrc: "公式サイト",
      company: "KONAMI",
      companyJp: "コナミデジタルエンタテインメント",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-03",
      capturedAt: "2026-09-15",
      title: { jp: "PROJECT ZIRCON", cn: "PROJECT ZIRCON", en: "PROJECT ZIRCON" },
      genre: "Deck-building Roguelike / 卡牌",
      platforms: ["PC (Steam)"],
      release: "未定",
      releasePrecision: "未定",
      summary: "KONAMI 同场公布的另一款完全新作。玩家构筑卡组、经营国家，对抗「深渊灾厄龙」再度降临的威胁。包含「战略阶段」与「内政阶段」双循环——扩张领土、获取卡牌与设施，再以组合打法闯关；支持多结局与分支剧情。Steam 愿望单已开放。",
      highlight: "KONAMI 少见地一次性公布两张全新 IP 牌，产品线明显向 PC / Steam 倾斜。",
      news: [
        { source: "KONAMI 官方 topics", url: "https://www.konami.com/games/eu/en/topics/19295/" }
      ],
      videos: [
        { label: "KONAMI PRESS START 直播（本作公开环节）", platform: "YouTube", url: "https://youtu.be/us-U1NKynio" },
        { label: "KONAMI 官方 topics（两款新作汇总）", platform: "官方", url: "https://www.konami.com/games/eu/en/topics/19295/" }
      ],
      hype: {
        score: 58,
        signals: [
          "卡牌 Roguelike 品类受众相对垂直",
          "与同场 Rhapsody in Scarlet 相比媒体曝光有限",
          "Steam 愿望单已开放，数据待累积"
        ]
      },
      tags: ["新IP", "Roguelike", "卡牌", "Steam"]
    },

    {
      id: "idolmaster-sidem-console",
      company: "Bandai Namco Entertainment",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-14",
      capturedAt: "2026-09-15",
      title: { jp: "アイドルマスター SideM 初の家庭用ゲーム企画", cn: "偶像大师 SideM 首款主机游戏企划", en: "THE IDOLM@STER SideM (home console project)" },
      genre: "偶像养成 / 主机游戏",
      platforms: ["Nintendo Switch", "Nintendo Switch 2"],
      release: "未定",
      releasePrecision: "未定",
      summary: "万代南梦宫公布《偶像大师 SideM》系列首款家用主机游戏企划。玩家将从 315 Production 的 49 位偶像、16 个组合中展开制作人工作，故事为完全新作。这是 SideM 自 2014 年手游上线以来首次登陆主机平台。",
      highlight: "IP 十年后首次主机化，对系列老粉属高情绪价值事件。",
      console: {
        status: "発売時期未定（正式タイトルも未発表）",
        os: ["Nintendo Switch", "Nintendo Switch 2"],
        monetization: "未発表",
        developer: "バンダイナムコエンターテインメント × D3パブリッシャー",
        publisher: "バンダイナムコエンターテインメント",
        region: "日本（海外展開は未発表）",
        distribution: "未発表",
        stores: ["Nintendo eShop（予定）"],
        features: [
          "315 Production 所属の 49 名のアイドル・16 ユニットを育成する、アイドル育成＋スケジュール管理型アドベンチャー",
          "ブランドページで展開中の物語世界観を引き継ぎつつ、家庭用版は完全新作ストーリー",
          "1 年後に開催される大型ライブに向け、各ユニットがそれぞれの目標へ進む群像劇",
          "Dramatic Stars / Jupiter / F-LAGS / C.First など既存ユニットが揃って登場"
        ],
        synopsis: "プレイヤーは 315 Production のプロデューサー。医師など「前職」を持つ 49 名の男性アイドルを支え、1 年後の大型ライブへ向けた各ユニットの歩みを描く完全新作ストーリー。",
        cast: "未発表",
        ipSource: "『THE IDOLM@STER』シリーズ（SideM ブランド）",
        series: "SideM 初の単独家庭用ゲーム。シリーズの家庭用新作は 2021 年『スターリットシーズン』以来"
      },

      news: [
        { source: "Quest Board.JP 日刊（9/14 汇总）", url: "https://quest-board.jp/en/quests/daily-2026-09-14" }
      ],
      videos: [
        { label: "发表日刊报道（作品概要）", platform: "媒体", url: "https://quest-board.jp/en/quests/daily-2026-09-14" },
        { label: "バンダイナムコエンターテインメント 官方站", platform: "官方站", url: "https://www.bandainamcoent.co.jp/" }
      ],
      hype: {
        score: 69,
        signals: [
          "IP 既有粉丝盘厚实，公布当日日本社媒讨论集中",
          "Switch / Switch 2 双平台，避开单一硬件风险",
          "尚未公布发售日，热度可持续期长"
        ]
      },
      tags: ["新企划", "IP改编", "偶像", "Switch2"]
    },

    {
      id: "active-cinema-rpg-369",
      kv: "assets/kv/active-cinema-rpg-369.jpg",
      kvSrc: "公式サイト",
      company: "COLOPL",
      companyJp: "株式会社コロプラ",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-01",
      capturedAt: "2026-09-15",
      title: { jp: "アクティブシネマRPG 369", cn: "Active Cinema RPG 369", en: "Active Cinema RPG 369" },
      genre: "浏览器 RPG（影视化叙事）",
      platforms: ["Web（手机 / PC 浏览器）"],
      release: "2026-09-01 已开服",
      releasePrecision: "日",
      summary: "COLOPL 旗下品牌「Kuma the Bear」新作，已正式开服。最大特点是不经 App 商店、以浏览器技术直接呈现影视级画质，无需下载安装。舞台围绕拥有灵感的女子高中生「草薙ウル」与特务机关 369 的阴阳搜查官「立丸シノ」，二人追查怪异事件并与异形「モウジャ」对峙。战斗为即时制，含式神「シキガミ」养成。",
      highlight: "绕开 App Store / Google Play 的浏览器分发路线，支付已接 PayPay / Apple Pay / 信用卡。",
      mobile: {
        status: "正式サービス中（2026-09-01 開服）",
        os: ["iOS", "Android", "PC ブラウザ"],
        monetization: "基本無料（アイテム課金）",
        preReg: { open: false, reward: "事前登録キャンペーンは実施していない。2026年8月5日の第3四半期決算説明会でタイトルのみを電撃発表し、9月1日にそのままサービス開始した。" },
        launch: "2026-09-01",
        developer: "COLOPL",
        publisher: "COLOPL（ブランド：Kuma the Bear）",
        region: "日本",
        distribution: "ブラウザ配信（App ストア経由なし）",
        payment: ["PayPay", "Apple Pay", "クレジットカード"],
        ipSource: "COLOPL のオリジナル IP（新ブランド「Kuma the Bear」）。既存 IP のタイアップではなく完全新作。読みは「ミロク」。",
        series: "COLOPL は『白猫プロジェクト』や『ドラゴンクエストウォーク』（スクウェア・エニックスとの共同開発）を手がけてきた。本作はクリエイティブと先端技術を組み合わせる新ブランド「Kuma the Bear」の第1弾で、生成 AI による実写ドラマ風映像をゲームの中核に据えた点が特徴。",
        features: ["ブラウザのみで動作、インストール不要", "AI 演算でシネマティックな映像体験を最適化", "リアルタイム戦闘＋式神（シキガミ）育成", "好感度・育成度に応じてキャラ背景ストーリー解放", "カメラワークを活かした「アクティブシネマ」演出"],
        synopsis: "霊感を持つ女子高生「草薙ウル」と、特務機関369の陰陽捜査官「立丸シノ」。連続する怪異を追う二人は、異形「モウジャ」と対峙し、都市伝説の裏に隠された陰謀へと踏み込む。",
        cast: "実写俳優によるアンサンブルドラマ形式。個別のキャストクレジットは未確認。",
      },
      news: [
        { source: "Ludens Media（引自 GameBiz）", url: "https://www.ludens.com.tw/colopl-active-cinema-rpg-369-browser-game" }
      ],
      videos: [
        { label: "开服报道（含玩法、世界观与支付方式说明）", platform: "媒体", url: "https://www.ludens.com.tw/colopl-active-cinema-rpg-369-browser-game" },
        { label: "COLOPL 官方站", platform: "官方站", url: "https://www.colopl.co.jp/" }
      ],
      hype: {
        score: 52,
        signals: [
          "已开服，靠运营数据而非 PV 声量说话",
          "浏览器分发属差异化尝试，业界关注点在商业模式",
          "海外媒体报道量有限"
        ]
      },
      tags: ["已上线", "浏览器游戏", "手游"],
      caution: "进度绑定浏览器缓存，官方提示优先完成账号联动。"
    },

    {
      id: "where-the-seeds-fall",
      kv: "assets/kv/where-the-seeds-fall.jpg",
      kvSrc: "cq-esports.com",
      company: "Cygames Edge",
      companyJp: "株式会社Cygames（ブランド：CygamesEdge／開発：CygamesEdge と Zeleo の共同）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-05（PlayStation 5／Nintendo Switch 2／Steam で発売）",
      capturedAt: "2026-11-05",
      title: {
        jp: "崩落の国",
        cn: "崩落之国",
        en: "Where the Seeds Fall"
      },
      genre: "落下アクション / プラットフォームアクション",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "PC (Steam)"],
      release: "2026-11-05（PlayStation 5／Nintendo Switch 2／PC (Steam)。税込 1,100 円）",
      releasePrecision: "日",
      summary: "Cygames 面向中小规模作品设立的新品牌「CygamesEdge」的首部作品，由约 10 人的团队开发、Cygames 发行，原案出自 Cygames 内部游戏制作比赛。玩法为垂直方向的「落下动作」：人类文明栖息在世界树之上，玩家操控失去一切的主人公从树顶向荒废的地面向下穿行，核心是看清落脚点、控制下落与读取风向；植物藤蔓上的叶片踏板踩过即消失，「フラワーダイブ」则可把花苞投到地面开花后安全落地。2026-10-16 17:00 起在 Steam 配信免费体验版（约 15〜30 分钟、动作全部解锁、不含剧情），正式版将于 2026-11-05 登陆 PS5／Nintendo Switch 2／Steam，仅数字版，税后 1,100 日元，主线约 3 小时。",
      highlight: "【11-05 発売】CygamesEdge の第 1 弾『崩落の国』（Where the Seeds Fall）が PS5／Nintendo Switch 2／Steam で発売された。税込 1,100 円（北米 MSRP 9.99 ドル）、日本語・英語・簡体字・繁体字・韓国語に対応する。　世界樹の枝に逃れた人類が、枯れた地上へ「落ちる」過程を描く垂直方向のアクションアドベンチャー。本編約 3 時間で、クリア後は高難度マップとタイムアタックが解放される。　【2026-10-16 体験版＋最終トレーラー】Cygames の新ブランド「CygamesEdge」の第 1 弾『崩落の国』（英題：Where the Seeds Fall）が、2026-10-16 17:00 から Steam で無料体験版の配信を開始し、あわせて世界観を描く最終トレーラーを公開した。　正式版は 2026-11-05 に PS5／Nintendo Switch 2／Steam の 3 機種で税込 1,100 円、本編は約 3 時間で数字版のみ。体験版は全アクション解放済みの高難度ステージで、物語要素は含まない。",
      news: [
        { source: "Yomimono（GAME Watch・Automaton・電ファミニコゲーマー発の報道を集約：体験版配信と 2026-11-05・税込 1,100 円）", url: "https://www.yomimono.id/cygamesedge-debut-title-where-the-seeds-fall-gets-steam-demo" },
        { source: "游民星空（Cygames 発表の中国語版：体験版は Steam で配信、3 機種・税込 1,100 円、開発は CygamesEdge と共同）", url: "https://www.gamersky.com/news/202610/2229946.shtml" },
        { source: "CQ-Esports（State of Play Japan 汇总）", url: "https://cq-esports.com/news/state-of-play-japan-september-2026-every-major-game-update" }
      ],
      videos: [
        { label: "State of Play Japan 汇总（本作首秀解析）", platform: "媒体", url: "https://cq-esports.com/news/state-of-play-japan-september-2026-every-major-game-update" },
        { label: "Eurogamer State of Play 全程汇总", platform: "媒体", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" }
      ],
      hype: {
        score: 65,
        signals: [
          "Cygames の新ブランド CygamesEdge の第 1 弾という話題性と、State of Play Japan での初出",
          "2026-10-16 に Steam で無料体験版を配信し、発売 3 週間前にしてプレイアブルになった",
          "税込 1,100 円・本編約 3 時間という短編セッティングは、価格とボリュームの妥当性が評価の焦点になる",
          "PS5／Nintendo Switch 2／Steam の 3 機種同時・数字版のみで、パッケージ需要は想定していない"
        ]
      },
      tags: ["工作室首作", "动作", "StateOfPlay", "体験版", "CygamesEdge"]
    },

    {
      id: "hyperreal-tgs-new",
      kv: "assets/kv/hyperreal-tgs-new.jpg",
      kvSrc: "gamersegames.com.br",
      company: "HYPER REAL（産経デジタル）",
      companyJp: "株式会社産経デジタル ゲームブランド「HYPER REAL」",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09",
      capturedAt: "2026-09-15",
      title: { jp: "NAME OF THE WILL: 集団後遺症 / Helcast（地獄呪鋳）", cn: "NAME OF THE WILL：集团后遗症 / Helcast", en: "NAME OF THE WILL / Helcast" },
      genre: "独立游戏发行（两款日本首发）",
      platforms: ["PC 等"],
      release: "未定",
      releasePrecision: "未定",
      summary: "产经 Digital 旗下游戏品牌 HYPER REAL 将在 TGS2026 首次于日本公开两款新发行作品，并以品牌史上最大展位展出共 6 款作品。同期公开 Sukeban Games（《VA-11 Hall-A》开发商）游戏导演 Chris 参与制作的《DIGITAL EXORCIST》最新主视觉。",
      highlight: "从独立游戏专区升格至一般展示区，是发行商层面扩张的信号。",
      news: [
        { source: "産経デジタル（中文版）", url: "https://cn.sankei-digital.co.jp/topic-17840" },
        { source: "Sankei Digital（英文版 · TGS2026 出展详情）", url: "https://en.sankei-digital.co.jp/topic-18397" },
        { source: "Gamers & Games（NAME OF THE WILL 深度报道）", url: "https://www.gamersegames.com.br/?p=230141" }
      ],
      videos: [
        { label: "産経デジタル 中文版（6 款出展作品全览＋展位信息）", platform: "官方新闻稿", url: "https://cn.sankei-digital.co.jp/topic-17840" },
        { label: "産経デジタル 英文版（2 款日本首发新作详情）", platform: "官方新闻稿", url: "https://en.sankei-digital.co.jp/topic-18397" },
        { label: "NAME OF THE WILL 官网 Steam 页（含预告影像）", platform: "Steam", url: "https://store.steampowered.com/app/2079920/NAME_OF_THE_WILL/" },
        { label: "Helcast 官网 Steam 页（含预告影像）", platform: "Steam", url: "https://store.steampowered.com/app/3430620/Helcast/" }
      ],
      hype: {
        score: 54,
        signals: [
          "独立游戏圈层关注，大众声量有限",
          "TGS2026 展位 02-C14，现场可试玩",
          "《Helcast》设高分竞赛，现场互动设计加分"
        ]
      },
      tags: ["独立游戏", "发行", "TGS2026"]
    },

    {
      id: "shochiku-tgs-2026",
      kv: "assets/kv/shochiku-tgs-2026.jpg",
      kvSrc: "appbank.net",
      company: "松竹ゲームズ（松竹株式会社 ゲーム事業室）",
      companyJp: "松竹株式会社 ゲーム事業室",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-11",
      capturedAt: "2026-09-15",
      title: { jp: "ムーミン:ムーミン谷の夏まつり ほか TGS2026 出展 11 タイトル", cn: "姆明：姆明谷的夏祭 等 11 款参展作品", en: "Moomin: Summer Festival in Moominvalley & 10 more" },
      genre: "多品类（点击式冒险 / Roguelite 等）",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PC (Steam)", "PS5", "Xbox Series X|S"],
      release: "2026-11-12（ムーミン）等，逐作不同",
      releasePrecision: "日",
      summary: "松竹游戏事业室公布 TGS2026 展位信息与 11 款出展作品，为历届最多。带头新作《ムーミン:ムーミン谷の夏まつり》（11/12 发售）之外，还包括与电猫游戯共同推出的 Roguelite 3D 动作《夢幻桜楼閣》（2026 秋）、自研视觉小说《Algorithm Prescription》等。展位位于 4 号馆 04-C02。",
      highlight: "传统影视公司以发行商身份大规模参展，是日本内容产业跨界游戏的一手案例。",
      console: {
        status: "出展 11 タイトルのうち『ムーミン:ムーミン谷の夏まつり』のみ発売日確定（2026-11-12）、他は逐作で異なる",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PC (Steam)", "PS5", "Xbox Series X|S"],
        monetization: "作品ごとに異なる（『ムーミン』＝Steam 版 2,300 円／Switch・Switch 2 DL 版 2,550 円／通常版 4,480 円／限定版 10,120 円・すべて税込）",
        developer: "作品ごとに異なる（『ムーミン』＝Crossbridge Game Studios／『夢幻桜楼閣』＝電猫遊戯）",
        publisher: "松竹ゲームズ（松竹株式会社 ゲーム事業室）",
        region: "日本（Steam 版は世界向けに配信）",
        distribution: "パッケージ＋ダウンロード（『ムーミン』Switch・Switch 2 実体版の予約受付中）",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam", "Microsoft Store"],
        preOrder: { open: true, since: "2026-08-21", reward: "『ムーミン』実体版：通常版の初回生産分にオリジナル透明ステッカー、限定版はそれに加えてムーミン谷ポストカードブック／刺繍ハンカチ／メッシュポーチ／すりガラス風キーホルダー。楽天ブックス・Amazon・ジョーシン・アニメイト等の店舗別特典も予定" },
        features: [
          "TGS2026 の出展は 11 タイトルで過去最多、ブースは第 4 ホール 04-C02",
          "『ムーミン:ムーミン谷の夏まつり』＝トーベ・ヤンソン原作小説を基にしたポイント＆クリックアドベンチャー",
          "『夢幻桜楼閣』＝電猫遊戯との共同による Roguelite 3D アクション（2026 年秋予定）",
          "『OKU』＝俳句を詠んで進む和風アドベンチャー、Steam フォロワー数 30 万超",
          "会場では 4 作品の試作版が試遊可能で、来場者特典としてオリジナルグッズを配布"
        ],
        synopsis: "『ムーミン:ムーミン谷の夏まつり』では、スナフキンの帰りを待つムーミントロールの日常に大洪水が襲い、ムーミン谷が水没。一家とリトルミイは屋根に避難し、流れてきた謎の劇場に乗り込んでいく。手描きの絵本風アートで原作の名場面と新規エピソードを描く。",
        cast: "未発表",
        ipSource: "『ムーミン』＝Tove Jansson 原作（Moomin Characters Oy Ltd が著作権を保有）。その他は各社オリジナル",
        series: "松竹ゲームズは 2024 年 6 月に松竹社内のゲーム事業室として発足、日本・アジア・海外向けに PC／家庭用タイトルを展開"
      },

      news: [
        { source: "AppBank（出展全清单）", url: "https://www.appbank.net/2026/09/14/game/3103671.php" }
      ],
      videos: [
        { label: "TGS2026 出展 11 款作品全清单（AppBank）", platform: "媒体", url: "https://www.appbank.net/2026/09/14/game/3103671.php" },
        { label: "《ムーミン:ムーミン谷の夏まつり》官方网站", platform: "官方站", url: "https://game.shochiku.co.jp/lp/moomin-mm/" },
        { label: "《夢幻桜楼閣》Steam 商店页", platform: "Steam", url: "https://store.steampowered.com/app/2991310/" }
      ],
      hype: {
        score: 50,
        signals: [
          "姆明 IP 认知度广，但游戏向关注度中等",
          "11 款合展的规模本身成为 TGS 话题",
          "偏中小体量作品集群，缺少旗舰爆款"
        ]
      },
      tags: ["发行", "IP改编", "TGS2026", "多平台"]
    },

    /* ---------------------------------------------------------
     * B. 定档与进展 — 已有作品的发售日确认 / 新预告 / 试玩
     * ------------------------------------------------------- */
    {
      id: "pokemon-winds-waves",
      kv: "assets/kv/pokemon-winds-waves.jpg",
      kvSrc: "nintendoeverything.com",
      company: "The Pokémon Company / GAME FREAK",
      companyJp: "株式会社ポケモン / 株式会社ゲームフリーク",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09（期待榜蝉联首位）",
      capturedAt: "2026-09-15",
      title: { jp: "ポケモン Winds / Waves", cn: "宝可梦 Winds / Waves", en: "Pokémon Winds / Waves" },
      genre: "RPG（系列正统新作）",
      platforms: ["Nintendo Switch 2"],
      release: "2027年",
      releasePrecision: "年",
      summary: "宝可梦系列正统新作，面向 Nintendo Switch 2 开发。9/13 发表的 Famitsu 读者期待榜中以 657 票蝉联首位，且与第二名拉开明显差距，是日本玩家目前最期待的作品。官方尚未公布具体发售日。",
      highlight: "期待榜第一的领先幅度达 153 票，领先第二名《Fire Emblem: Fortune's Weave》约 30%，且榜单位置已连续多期未变。",
      news: [
        { source: "Nintendo Everything（Famitsu 期待榜）", url: "https://nintendoeverything.com/famitsus-most-wanted-games-september-13-2026" }
      ],
      videos: [
        { label: "Famitsu 期待榜（本作蝉联首位报道）", platform: "媒体", url: "https://nintendoeverything.com/famitsus-most-wanted-games-september-13-2026" },
        { label: "ポケモン官方站", platform: "官方站", url: "https://www.pokemon.co.jp/" }
      ],
      hype: {
        score: 93,
        signals: [
          "Famitsu 读者期待榜第 1 位（657 票），领先幅度显著",
          "宝可梦 IP 全球认知度为日厂最高梯队",
          "Switch 2 独占预期推高硬件连带关注"
        ]
      },
      tags: ["高期待", "RPG", "Switch2独占"]
    },

    {
      id: "dq-monsters-withered-world",
      kv: "assets/kv/dq-monsters-withered-world.jpg",
      kvSrc: "news.18183.com",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-16（オンライン共闘・闘技場など第 5 報の新情報を公開）",
      capturedAt: "2026-10-17",
      title: { jp: "ドラゴンクエストモンスターズ 朽ちた世界", cn: "勇者斗恶龙 怪物篇 朽ちた世界", en: "Dragon Quest Monsters: The Withered World" },
      genre: "怪物收集 RPG",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PS5", "Xbox Series X|S", "PC"],
      release: "2026-12-03",
      releasePrecision: "日",
      summary: "《勇者斗恶龙 V》女主角 Bianca 与 Nera 担任主角的怪物收集作品，舞台为 Witherwood 王国。玩家可侦查、培育并合成怪物，Square Enix 称登场怪物超过 500 种，并计划加入线上 PvP。Demo 已配信且存档可继承至正式版。9/16 Square Enix 宣布 DQ 系列全球累计出货＋数字销量突破 1 亿套，本作是该里程碑后的首个系列新作，TGS2026 展台设有可与之合影的怪物特设区。9/25 又公开了「快速侦查（クイックスカウト）」「侦查奔跑（スカウトラン）」「共斗战斗（共闘バトル）」、NPC「アルミラ」以及新怪物等情报与截图。",
      highlight: "【2026-10-16 オンライン要素公開】スクウェア・エニックスが『ドラゴンクエストモンスターズ 朽ちた世界』のオンライン要素と闘技場の詳細を公開した。クロスプラットフォームのオンライン共闘は一般任務が毎日入れ替わる 3 段階の難度、活動任務がシリーズ歴代の特殊モンスターで、回復・支援で共闘報酬が積み上がり全員の与ダメージと回復量が上がる。ほかにマスターランキング（7 段階）／プライベートマッチ／オンライン異界マスター、タマゴ報酬、G〜A の 7 クラスある闘技場、ランダム編成で 50 連勝に挑む「真のモンスターマスターへの道」を収録。2026-12-03 に Switch 2／Switch／PS5／Xbox Series X|S／PC（Steam は 12-04）で発売予定。　9/25 の第 4 報に続く第 5 報で、発売前の情報公開が加速している。",
      console: {
        status: "2026年12月3日発売予定（Demo 配信中・セーブ引き継ぎ可）",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC"],
        monetization: "7,700 円（税込・小売リスト集計値）",
        developer: "スクウェア・エニックス（開発協力：トーセ）",
        publisher: "スクウェア・エニックス",
        region: "日本",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "モンスターをスカウト・育成・配合して部隊を作る収集型 RPG。登場モンスターは 500 種以上",
          "「クイックスカウト」「スカウトラン」など、効率よく仲間を集めるための新システムが公開された",
          "「共闘バトル」と呼ばれる、育成したモンスターを活かす新たな戦闘方式が用意される",
          "オンライン PvP の実装が予告されている",
          "TGS2026 では「Fluffy Meet and Greet」と題した記念撮影企画を実施"
        ],
        synopsis: "『ドラゴンクエスト V』のヒロイン、ビアンカとフローラが主人公を務める。舞台はウィザウッド王国。病気の父親を治すため「命の葉」を求め、二人の見習いモンスター使いが旅立つ。",
        ipSource: "『ドラゴンクエスト』シリーズ（スクウェア・エニックス）",
        series: "『ドラゴンクエストモンスターズ』シリーズ最新作"
      },
      news: [
        { source: "GameBastion / Gematsu（クイックスカウト・スカウトラン・共闘バトル・アルミラ・新モンスターの新情報とスクリーンショット）", url: "https://gamebastion.com/n/dragon-quest-monsters-the-withered-world-10/522151" },
        { source: "18183（TGS2026 の実機トレーラーと共闘バトル）", url: "https://news.18183.com/yxxw/202609/9036299.html" },
        { source: "CQ-Esports（State of Play Japan）", url: "https://cq-esports.com/news/state-of-play-japan-september-2026-every-major-game-update" },
        { source: "Games Reviews（TGS 展台阵容）", url: "https://gamesreviews.com/news/09/square-enixs-tgs-2026-lineup-playable-ff7-revelation-resonance-demos-kh-collection-ports/" },
        { source: "4Gamers（2026-10-16 のオンライン共闘・闘技場・50 連勝ローグライクの新情報）", url: "https://www.4gamers.com.tw/news/detail/82690/dragon-quest-monsters-the-withered-world-details-online-content" }
      ],
      videos: [
        { label: "TGS2026 実機トレーラーの掲載元（18183）", platform: "媒体", url: "https://news.18183.com/yxxw/202609/9036299.html" },
        { label: "新情報とスクリーンショットの掲載元（GameBastion / Gematsu）", platform: "媒体", url: "https://gamebastion.com/n/dragon-quest-monsters-the-withered-world-10/522151" },
        { label: "State of Play Japan 汇总（斗技场战斗展示）", platform: "媒体", url: "https://cq-esports.com/news/state-of-play-japan-september-2026-every-major-game-update" }
      ],
      hype: {
        score: 80,
        signals: [
          "Famitsu 期待榜で NS2 版 212 票（第 7 位）、NSW 版 154 票（第 10 位）、PS5 版 74 票と 3 機種が圏内",
          "DQ 品牌在日本本土的号召力稳定",
          "12/3 发售 + Demo 已配信＋9/25 の新システム公開で情報量が増加"
        ]
      },
      tags: ["定档", "RPG", "怪物收集", "Demo已配信"]
    },

    {
      id: "kingdom-hearts-4",
      kv: "assets/kv/kingdom-hearts-4.jpg",
      kvSrc: "公式サイト",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 初日：KH IV と Collection の Switch 2 版を確認）",
      capturedAt: "2026-09-17",
      title: { jp: "キングダム ハーツ IV", cn: "王国之心 IV", en: "KINGDOM HEARTS IV" },
      genre: "动作 RPG",
      platforms: ["Nintendo Switch 2", "PS5", "Xbox Series X|S", "PC"],
      release: "2027年后期",
      releasePrecision: "期",
      summary: "系列正统编号新作，延续 Sora 在神秘都市 Quadratum 的旅程，Switch 2 版与其他平台同日推出。TGS2026 Square Enix 展台将以「仅展示、不可试玩」形式出展。系列累计出货量已突破 3900 万套，另有由野村哲也参与的同名动画系列在开发中。9/17 的 TGS2026 首日，Square Enix 确认《Kingdom Hearts IV》与《Kingdom Hearts Collection I–III》双双推出 Nintendo Switch 2 原生版本并在展台同步公开最新发售窗口；KH IV 本身仍维持仅展示、不可试玩。",
      highlight: "【TGS2026 9/17】Square Enix 于首日确认《KH IV》与《KH Collection I–III》均推出 Switch 2 原生版本，并同步公开最新发售窗口；KH IV 在展台维持仅展示、不可试玩。　TGS 采取「看得到摸不到」的展出策略，属刻意维持悬念的宣发手法。",
      console: {
        status: "2027年後半発売予定。価格未発表。TGS2026 は「展示のみ」で試遊不可",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC"],
        monetization: "未発表（小売リストでも TBA）",
        developer: "スクウェア・エニックス",
        publisher: "スクウェア・エニックス",
        region: "日本（EN / FR / IT / DE / ES / PT 対応）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "シリーズ正統ナンバリング最新作。謎の都市クアドラトゥムにいるソラの物語を継続する",
          "Nintendo Switch 2 版は他機種と同日発売",
          "TGS2026 のスクウェア・エニックス ブースは「見られるが触れない」展示方針で、試遊枠を設けていない"
        ],
        synopsis: "ソラが辿り着いた謎の都市クアドラトゥムでの旅を描くシリーズ正統ナンバリング。Switch 2 版を含む全プラットフォームで展開予定。",
        ipSource: "『KINGDOM HEARTS』シリーズ（スクウェア・エニックス × ディズニー）",
        series: "シリーズ累計出荷 3,900 万本超。野村哲也が参加する同名アニメシリーズも開発中"
      },
      news: [
        { source: "Games Reviews（TGS 展台阵容）", url: "https://gamesreviews.com/news/09/square-enixs-tgs-2026-lineup-playable-ff7-revelation-resonance-demos-kh-collection-ports/" },
        { source: "Eurogamer", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" }
      ],
      videos: [
        { label: "Eurogamer State of Play 汇总（含官方影像）", platform: "媒体", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" },
        { label: "TGS2026 展台阵容（展出形式说明）", platform: "媒体", url: "https://gamesreviews.com/news/09/square-enixs-tgs-2026-lineup-playable-ff7-revelation-resonance-demos-kh-collection-ports/" }
      ],
      hype: {
        score: 82,
        signals: [
          "Famitsu 期待榜 PS5 版 76 票",
          "系列 3900 万套 + 动画化带来的跨媒介放大",
          "发售窗口偏后（2027 后期），热度需长期经营"
        ]
      },
      tags: ["发表", "动作RPG", "IP", "TGS2026"]
    },

    {
      id: "ff7-revelation",
      kv: "assets/kv/ff7-revelation.jpg",
      kvSrc: "rpgsite.net",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-20（日本ゲーム大賞 2026 フューチャー部門 受賞）",
      capturedAt: "2026-09-20",
      title: { jp: "FINAL FANTASY VII REVELATION", cn: "最终幻想 VII 启示录", en: "FINAL FANTASY VII REVELATION" },
      genre: "RPG（Remake 三部曲终章）",
      platforms: ["PS5", "Nintendo Switch 2", "Xbox Series X|S", "PC (Steam / Epic)"],
      release: "2027-04-08",
      releasePrecision: "日",
      summary: "Nintendo Direct 9/9 确认最终发售日为 2027 年 4 月 8 日，全平台同步。玩家可搭乘飞空艇 Highwind 自由飞行、跳伞任意降落，实现无缝天地切换；新增可操作角色 Vincent Valentine 与 Cid Highwind，并导入可切换职业动作的「FITS」系统。",
      highlight: "【日本ゲーム大賞 9/20】フューチャー部門（未発売の TGS2026 出展作 537 作品から一般投票で 10 本）を受賞。　【TGS2026 9/17】Square Enix 展台以本作为绝对核心：三部曲终章全球首个一般试玩（公开飞空艇世界地图与「Trinity」三人连携战斗），另设巨型「陨石」装置与贯穿 Remake／Rebirth／Revelation 的专属拍照点；PlayStation 展台的 PS Plus 优先试玩 4 款亦含本作。　2027-04-08 全平台同步，本世代最大规模 RE 企划在此收束。",
      news: [
        { source: "Square Enix 官方新闻稿", url: "https://press.na.square-enix.com/FINAL-FANTASY-VII-REVELATION-ANNOUNCED-EXPERIENCE-THE-JOURNEYS-END-IN-" },
        { source: "Siliconera（gamescom 预告解析）", url: "https://www.siliconera.com/see-the-gamescom-2026-ffvii-revelation-trailer/" },
        { source: "Games Reviews（TGS 展台阵容）", url: "https://gamesreviews.com/news/09/square-enixs-tgs-2026-lineup-playable-ff7-revelation-resonance-demos-kh-collection-ports/" },
        { source: "RPG Site（Square Enix TGS2026 出展阵容与试玩详情）", url: "https://www.rpgsite.net/news/21300-square-enix-tokyo-game-show-2026-title-lineup-revealed" }
      ],
      videos: [
        { label: "Reveal Trailer 官方预告", platform: "YouTube", url: "https://youtu.be/PH3ox5krci8" },
        { label: "Extended Gameplay 实机演示", platform: "YouTube", url: "https://youtu.be/uVMg1Ub-6-Y" },
        { label: "gamescom 2026 预告（Weapons 篇）", platform: "YouTube", url: "https://www.youtube.com/watch?v=87TNASkXOWQ" },
        { label: "Square Enix 官方新闻稿", platform: "官方", url: "https://press.na.square-enix.com/FINAL-FANTASY-VII-REVELATION-ANNOUNCED-EXPERIENCE-THE-JOURNEYS-END-IN-" }
      ],
      hype: {
        score: 90,
        signals: [
          "Famitsu 读者期待榜 257 票（PS5 第 6 位）",
          "remake 企划数年的情绪积累在终章集中释放",
          "TGS2026 试玩 + 三个主题拍照点，线下转化力强",
          "Square Enix 展台の中心に据えられ、巨大メテオのオブジェと三部作を横断する撮影スポットまで用意されている"
        ]
      },
      tags: ["定档", "RPG", "三部曲终章", "TGS2026"]
    },

    {
      id: "ff-resonance",
      kv: "assets/kv/ff-resonance.jpg",
      kvSrc: "公式サイト",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-18（ファミ通クロスレビューで 36/40）",
      capturedAt: "2026-10-22",
      title: { jp: "FINAL FANTASY RESONANCE", cn: "最终幻想 Resonance", en: "FINAL FANTASY RESONANCE" },
      genre: "HD-2D 回合制 RPG",
      platforms: ["Switch", "Switch 2", "PS5", "Xbox Series X|S", "PC"],
      release: "2026-10-22",
      releasePrecision: "已发售",
      summary: "系列首款 HD-2D 作品，将 2015 年手游《FF Brave Exvius》的开篇剧情重编为完整单机游戏，并且不含抽卡。战斗为经典回合制（非 ATB），带可见时间轴、Stagger 窗口、Limit Burst、幻兽与历代英雄「Visions」。第一章 Demo 已配信且存档可继承。",
      highlight: "【2026-10-22 発売】HD-2D で『FF ブレイブエクスヴィアス』序盤を再構成した本作が、PS5／Switch 2／Switch／Xbox Series X|S／PC で発売された。海外レビューは分かれ、Game Informer は 9/10 と高く評価した一方、GameSpot は 7/10、Kotaku は物語と世界観の薄さを指摘している。\u3000【2026-10-18 ファミ通 36/40】週刊ファミ通のクロスレビューで 9／9／9／9 の 36 点。4 名のレビュアー全員が 9 点を付けたのは今号で本作のみ。HD-2D の描画、Visions による歴代英雄の召喚、Guard Break と Resonance Moves の戦術性が評価され、本編 20〜30 時間／やり込み 70 時間というボリュームも言及された。　【TGS2026 9/17】Square Enix 展台提供试玩，同日新预告确认 10/22 发售、eShop 免费试玩版存档可继承至正式版——本作是 SE 展台双试玩之一。",
      console: {
        status: "2026-10-22 発売（PS5／Nintendo Switch 2／Nintendo Switch／Xbox Series X|S／PC）",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC"],
        monetization: "7,678 円（税込・小売リスト集計値／Switch 2 版は Game Key Card 形式）。買い切りでガチャ要素はなし",
        developer: "スクウェア・エニックス",
        publisher: "スクウェア・エニックス",
        region: "日本（EN / FR / DE / ES 対応）",
        distribution: "パッケージ版（Switch 2 版は Game Key Card）・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "シリーズ初の HD-2D 作品。ドット絵と 3D を組み合わせた表現で「現代の FF を 16-bit の水晶冒険のように」描く",
          "バトルは ATB ではなくコマンド式のターン制。可視タイムライン、Stagger ウィンドウ、Limit Burst を採用",
          "幻獣と、歴代 FF の英雄「Visions」を軸にした編成・強化",
          "第一章 Demo のセーブデータは製品版へ引き継ぎ可能"
        ],
        synopsis: "2015 年に配信されたスマートフォン向け『FINAL FANTASY ブレイブエクスヴィアス』の序盤シナリオを、家庭用の単体タイトルとして再構成した作品。TGS2026 では『FFVII REVELATION』と並ぶ 2 大試遊の一角。",
        ipSource: "『FINAL FANTASY』シリーズ／『FF ブレイブエクスヴィアス』",
        series: "シリーズ初の HD-2D タイトル"
      },
      news: [
        { source: "Eurogamer（State of Play 汇总）", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" },
        { source: "Gurugamer（JRPG 盘点）", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" },
        { source: "GoNintendo（ファミ通クロスレビュー 2026-10-18：36/40）", url: "https://gonintendo.com/contents/66238-famitsu-review-scores-for-oct-18th-2026" },
        { source: "GamesRadar+（発売日レビュー：HD-2D の完成度と構造の安全性を評価）", url: "https://www.gamesradar.com/games/final-fantasy/final-fantasy-resonance-review/" },
      ],
      videos: [
        { label: "Eurogamer 汇总（含 Demo 公布预告影像）", platform: "媒体", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" },
        { label: "JRPG 盘点（发售窗口与系统说明）", platform: "媒体", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" }
      ],
      hype: {
        score: 80,
        signals: [
          "Famitsu 期待榜 NS2 版 186 票 / PS5 版 90 票（跨平台合计居前）",
          "Demo 已可试玩，口碑扩散早于发售",
          "10/22 发售，处于年末商战窗口",
          "TGS2026 の Square Enix 展台で FF7 REVELATION と並ぶ二大試遊タイトルとして扱われている"
        ]
      },
      tags: ["定档", "HD-2D", "RPG", "Demo已配信"]
    },

    {
      id: "persona-6",
      kv: "assets/kv/persona-6.jpg",
      kvSrc: "公式サイト",
      company: "ATLUS（SEGA）",
      companyJp: "株式会社アトラス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 初日に ATLUS が対応機種と作品位置づけを正式確認）",
      capturedAt: "2026-09-17",
      title: { jp: "Persona 6", cn: "女神异闻录 6", en: "Persona 6" },
      genre: "RPG",
      platforms: ["Xbox Series X|S", "Xbox on PC", "PS5", "Steam", "Nintendo Switch 2"],
      release: "未定",
      releasePrecision: "未定",
      summary: "系列正统编号新作，继承「日常生活 × 社交关系 × 超自然冒险」三大支柱，舞台与角色全新。Nintendo Direct 9/9 确认将登陆 Switch 2。此前在 Xbox Games Showcase 2026 首发时，ATLUS 同时公布系列全球累计销量突破 3000 万套。9/17 的 TGS2026 首日，ATLUS 正式确认本作对应 PS5／Xbox Series X|S／PC（Microsoft Store・Steam），并定调为「独立故事＋全新角色阵容」，发售日仍未公布。",
      highlight: "【TGS2026 9/17】ATLUS 于开幕日正式确认登陆 PS5／Xbox Series X|S／PC（Microsoft Store・Steam），并说明是「独立故事＋全新角色阵容」，发售日仍未定。　Switch 2 版加入后，Persona 6 成为极少数确认覆盖微软 / 索尼 / 任天堂 / PC 全阵营的日式 RPG。",
      news: [
        { source: "ATLUS 官方新闻稿", url: "https://www.chalgyr.com/2026/06/news-persona6-comingsoon.html" },
        { source: "GameMeca（Nintendo Direct 汇总）", url: "https://www.gamemeca.com/en/view.php?gid=1780300" },
        { source: "Nintendo Everything（Famitsu 期待榜）", url: "https://nintendoeverything.com/famitsus-most-wanted-games-september-13-2026" }
      ],
      videos: [
        { label: "Persona 6 Teaser Trailer", platform: "YouTube", url: "https://youtu.be/W97r1qli5_k" },
        { label: "ATLUS 公告全文（系列销量与新作情报）", platform: "媒体", url: "https://www.chalgyr.com/2026/06/news-persona6-comingsoon.html" },
        { label: "Persona 系列官方网站", platform: "官方站", url: "https://p-ch.jp/" }
      ],
      hype: {
        score: 91,
        signals: [
          "Famitsu 读者期待榜 466 票（PS5 第 3 位）",
          "距《Persona 5》(2016) 已十年，全球粉丝蓄积已久",
          "系列 3000 万销量背书 + 平台全覆盖"
        ]
      },
      tags: ["高期待", "RPG", "全平台"]
    },

    {
      id: "persona-4-revival",
      kv: "assets/kv/persona-4-revival.jpg",
      kvSrc: "haveagood-holiday.com",
      company: "ATLUS（SEGA）",
      companyJp: "株式会社アトラス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-20（日本ゲーム大賞 2026 フューチャー部門 受賞）",
      capturedAt: "2026-09-20",
      title: { jp: "Persona 4 Revival", cn: "女神异闻录 4 Revival", en: "Persona 4 Revival" },
      genre: "RPG（完全重制）",
      platforms: ["Xbox Series X|S", "Xbox on PC", "PS5", "Steam", "Nintendo Switch 2（2027-05-20）"],
      release: "2027-02-18（Switch 2 版 2027-05-20）",
      releasePrecision: "日",
      summary: "2008 年《Persona 4》的完全重制版，保留原作的剧情与角色，对画面与游玩体验全面重建。2027 年 2 月 18 日全球同步发售；Nintendo Switch 2 版确认于同年 5 月 20 日推出。首日加入 Xbox Game Pass Ultimate 与 PC Game Pass。官方同期公开以 クマ（Teddie）为主的新预告片，并再次确认重制以 Unreal Engine 5 全面重建、剧本全程配音。TGS2026 开幕日进一步确认：作中动画过场由 MAPPA 制作，首日加入 Xbox Game Pass，展位 Demo 可分别体验剧情段落与雪子城堡的迷宫探索。",
      highlight: "【日本ゲーム大賞 9/20】フューチャー部門（未発売の TGS2026 出展作 537 作品から一般投票で 10 本）を受賞。　【TGS2026 9/17】Xbox 放送公开 白鐘直斗 的角色映像，并确认 2027-02-18 发售、首日加入 Game Pass、作中动画过场由 MAPPA 制作（展位 Demo 分剧情段落与雪子城堡迷宫两本）。　三处露出同时开跑：开幕日 11:20 えなこ×制作人 和田和久 谈话舞台、SEGA/ATLUS 展位与 Nextorage 展位可玩 Demo，9/19 11:20 监督 矢島大輔×k4sen×Clutch_Fi 特别舞台。　PS5／Xbox／PC 与 Switch 2 之间存在约三个月的发售时间差（2027-02-18 / 2027-05-20），是本次少见的平台窗口",
      console: {
        status: "Nintendo Switch 2 版 2027年5月20日発売予定／他機種 2027年2月18日。価格はいずれも未発表",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC (Steam / Microsoft Store)"],
        monetization: "未発表（小売リストでも TBA、価格は未公表）",
        developer: "アトラス",
        publisher: "アトラス（セガ）",
        region: "日本（多言語対応）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "2008 年『ペルソナ 4』の完全リメイク。物語とキャラクターは原作を踏襲し、グラフィックと遊びを全面再構築",
          "Xbox Game Pass Ultimate / PC Game Pass に初日から対応",
          "Nintendo Switch 2 版は他機種から約 3 か月遅れの 2027-05-20 発売"
        ],
        synopsis: "2008 年に発売された『ペルソナ 4』の完全リメイク。原作の物語・キャラクターを保ちつつ、映像表現とプレイフィールを現行ハード向けに作り直す。",
        ipSource: "『ペルソナ』シリーズ（アトラス）",
        series: "『ペルソナ 3 Reload』に続くシリーズのリメイク路線"
      },
      news: [
        { source: "ATLUS 官方（发售日与版本情报）", url: "http://haveagood-holiday.com/en/articles/persona-4-revival-release-date-persona-6-announced" },
        { source: "IGN Brasil（Nintendo Direct 确认）", url: "https://br.ign.com/metroid-ravenous/155985/metroid-ravenous-kirby-and-the-world-beyond-e-mais-tudo-o-que-foi-anunciado-no-nintendo-direct-de-se" },
        { source: "Nintendo Everything（クマをフィーチャーした新トレーラー）", url: "https://nintendoeverything.com/persona-4-revival-trailer-introduces-teddie/" }
      ],
      videos: [
        { label: "PRE-ORDER TRAILER 官方预告", platform: "YouTube", url: "https://youtu.be/xIAdTyoUkIo" },
        { label: "官方发售日与各版本情报", platform: "媒体", url: "http://haveagood-holiday.com/en/articles/persona-4-revival-release-date-persona-6-announced" },
        { label: "Persona 4 Revival 官方网站", platform: "官方站", url: "https://p4re.jp/" }
      ],
      hype: {
        score: 88,
        signals: [
          "Famitsu 读者期待榜 440 票（PS5 第 4 位）",
          "经典重制 + 首个可玩 Demo 活动（日本抽选制）",
          "Switch 2 版滞后发售，可能延后任天堂侧热度顶点",
          "TGS2026 で開幕日のトークショーと 9/19 の特別ステージが組まれ、ファミ通×電撃の DAY02 にも単独枠が用意されている"
        ]
      },
      tags: ["定档", "重制", "RPG"]
    },

    {
      id: "metroid-ravenous",
      kv: "assets/kv/metroid-ravenous.jpg",
      kvSrc: "mandatory.com",
      company: "Nintendo",
      companyJp: "任天堂株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-09",
      capturedAt: "2026-09-15",
      title: { jp: "メトロイド レイヴェナス", cn: "银河战士 Ravenous", en: "Metroid Ravenous" },
      genre: "2D 横版动作冒险",
      platforms: ["Nintendo Switch 2"],
      release: "2027-01-28",
      releasePrecision: "日",
      summary: "《Metroid Dread》(2021) 的横版续作，为系列 40 周年作品。萨姆斯被神秘敌人袭击重伤，困于未知星球求生，主题是「吃或被吃」——预告中展示了萨姆斯吞噬敌人的新能力。同步公布 amiibo 阵容与同日发售的 Special Edition。",
      highlight: "回归 2D 硬核生存路线，被媒体解读为对 Dread 口碑的正面延续。",
      console: {
        status: "2027年1月28日発売予定（Nintendo eShop / Nintendo Store で予約受付中）",
        os: ["Nintendo Switch 2"],
        monetization: "ダウンロード版 7,980 円／パッケージ版 8,980 円／Special Edition 12,980 円（税込）。※小売リストには 8,990 円との記載もあり、パッケージ版は 8,980 円と 8,990 円の二口径が併存（どちらが正式かは未確認のため両記）",
        developer: "任天堂",
        publisher: "任天堂",
        region: "日本（多言語対応）",
        distribution: "パッケージ版・ダウンロード版。Special Edition は Switch 2 カードケース（SteelBook 仕様）と「サムス（メトロイドスーツ）」amiibo を同梱",
        stores: ["Nintendo eShop", "Nintendo Store", "全国のゲーム取扱店・オンラインストア"],
        preOrder: {
          open: true,
          since: "",
          reward: "Special Edition（12,980 円）に SteelBook 仕様カードケースと「サムス（メトロイドスーツ）」amiibo が同梱。「サムス」「鳥人像」の amiibo も発売日同日（2027-01-28）に発売"
        },
        features: [
          "2D 横スクロールのメトロイド完全新作。『メトロイド ドレッド』(2021) 以来 5 年ぶり",
          "敵の攻撃をジャストパリィすると「捕食」が発動し、生物エネルギーを奪って生存に回す「食うか、食われるか」の戦闘循環",
          "精鋭暗殺者集団「スペースニンジャ」との戦闘では、カメラが斜め後方の越肩視点へシームレスに切り替わる"
        ],
        synopsis: "サムス・アランは墜落した衛星で謎の武装集団に襲撃され、生態系の異変した地下深部に閉じ込められる。新たに覚醒した「エネルギー吸収」能力を使い、地下迷宮を踏破して生還を図る。",
        ipSource: "『メトロイド』シリーズ（任天堂）",
        series: "2D メトロイドシリーズの完全新作。シリーズ 40 周年の節目に発表"
      },
      news: [
        { source: "Mandatory（预告与发售日）", url: "https://www.mandatory.com/culture/1847443-nintendo-metroid-ravenous-kirby-world-beyond-announced" },
        { source: "GameMeca", url: "https://www.gamemeca.com/en/view.php?gid=1780300" }
      ],
      videos: [
        { label: "公布报道（含官方预告影像）", platform: "媒体", url: "https://www.mandatory.com/culture/1847443-nintendo-metroid-ravenous-kirby-world-beyond-announced" },
        { label: "Nintendo Direct 2026.9.9 汇总", platform: "媒体", url: "https://www.gamemeca.com/en/view.php?gid=1780300" }
      ],
      hype: {
        score: 78,
        signals: [
          "Dread 口碑延续 + 40 周年节点",
          "「吞噬」新机制在社媒衍生大量讨论",
          "Switch 2 独占，硬件装机量决定上限"
        ]
      },
      tags: ["定档", "动作", "Switch2独占"]
    },

    {
      id: "kirby-world-beyond",
      kv: "assets/kv/kirby-world-beyond.jpg",
      kvSrc: "gametrader.sg",
      company: "Nintendo / HAL Laboratory",
      companyJp: "任天堂株式会社 / 株式会社ハル研究所",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-09",
      capturedAt: "2026-09-15",
      title: { jp: "カービィ ワールドビヨンド", cn: "星之卡比 World Beyond", en: "Kirby and the World Beyond" },
      genre: "3D 开放区域平台动作",
      platforms: ["Nintendo Switch 2"],
      release: "2027年春",
      releasePrecision: "季",
      summary: "Nintendo Direct 9/9 压轴公布，为系列 35 周年作品。天空出现裂痕，卡比在帝帝帝大王的帮助下击穿天幕，坠入「World Beyond」。相较《探索发现》(2022) 的关卡制，本作相机可自由旋转、场景互联，呈开放区域结构；追加新伙伴角色，复制能力与 Super Ability 回归，并可与场景互动破坏（预告中出现大师之剑）。",
      highlight: "卡比系列首次真正意义上的开放区域探索，被安排在 Direct 压轴位。",
      console: {
        status: "2027年春 発売予定（価格・詳細は未発表／2026-09-09 の発表で告知）",
        os: ["Nintendo Switch 2"],
        monetization: "未発表（小売リストでは Price TBA と表記・小売リスト集計値）",
        developer: "ハル研究所",
        publisher: "任天堂",
        region: "日本／北米／欧州",
        distribution: "未発表",
        stores: ["Nintendo eShop（予定）"],
        features: [
          "2026-09-09 の発表で、2027 年春の発売が告知された『カービィ』シリーズ新作",
          "多言語対応が予定されている（EN / FR / IT / DE / ES / NL / PT / KO / ZH）",
          "価格・ダウンロード容量・パッケージ仕様などの詳細は公式に未発表"
        ],
        synopsis: "2027 年春に発売予定の『カービィ』シリーズ新作。2026-09-09 の発表ではタイトルと発売時期のみが公開され、ゲーム内容の詳細はまだ明らかにされていない。",
        ipSource: "『星のカービィ』シリーズ（任天堂／ハル研究所）",
        series: "開発はハル研究所。2027 年春の Nintendo Switch 2 向けラインナップとして告知された段階で、価格は未公表",
        cast: "未発表"
      },
      news: [
        { source: "Radio Times（公布细节）", url: "https://www.radiotimes.com/technology/gaming/kirby-a-world-beyond-revealed-nintendo-3d-platformer-release-window-confirmed-newsupdate" },
        { source: "GameTrader.SG（结构解析）", url: "https://www.gametrader.sg/blog/kirby-and-the-world-beyond-switch-2-spring-2027" }
      ],
      videos: [
        { label: "公布细节报道（含官方预告影像）", platform: "媒体", url: "https://www.radiotimes.com/technology/gaming/kirby-a-world-beyond-revealed-nintendo-3d-platformer-release-window-confirmed-newsupdate" },
        { label: "开放区域结构解析", platform: "媒体", url: "https://www.gametrader.sg/blog/kirby-and-the-world-beyond-switch-2-spring-2027" }
      ],
      hype: {
        score: 81,
        signals: [
          "Direct 压轴位 + 35 周年，官方信心信号明确",
          "「天空是壳」的叙事钩子在社媒传播度高",
          "发售窗口为 2027 春，热度需长期维持"
        ]
      },
      tags: ["发表", "平台动作", "Switch2独占", "周年作"]
    },

    {
      id: "fire-emblem-fortunes-weave",
      kv: "assets/kv/fire-emblem-fortunes-weave.jpg",
      kvSrc: "gurugamer.com",
      company: "Intelligent Systems / Nintendo",
      companyJp: "株式会社インテリジェントシステムズ / 任天堂株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（発売当日）",
      capturedAt: "2026-09-17",
      title: { jp: "ファイアーエムブレム フォーチュンズウィーブ", cn: "火焰之纹章 Fortune's Weave", en: "Fire Emblem: Fortune's Weave" },
      genre: "策略 SRPG",
      platforms: ["Nintendo Switch 2"],
      release: "2026-09-17（発売済み・Switch 2 独占）",
      releasePrecision: "已发售",
      summary: "系列最新正统作。故事从四位主角在 Dagdan 帝国「英雄竞技会」角逐开始，五年后魔神 Balor 归来，玩家可借「Fortuna」之力回溯改变主角命运。战斗为网格战棋，间场在首都 Dagsion 探索、育成、招募，并有时间限制的支线地图。9 月 17 日已正式发售，同日推出 Ver.1.0.1 更新，推进主线后可在 Dagsion 城等地领取历代《火焰纹章》特殊武器，IGN 给出 10/10 评价。",
      highlight: "9/17 与 TGS 开幕同日发售，首日即推送 Ver.1.0.1 并发放历代武器；媒体端 IGN 10/10 落地。",
      console: {
        status: "2026年9月17日発売予定（予約受付中）",
        os: ["Nintendo Switch 2"],
        monetization: "9,980 円（税込・小売リスト集計値／パッケージ版）。ダウンロード版の単価は未確認",
        developer: "インテリジェントシステムズ",
        publisher: "任天堂",
        region: "日本（多言語対応：EN / FR / IT / DE / ES / KO / ZH）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "Nintendo Store", "全国のゲーム取扱店"],
        features: [
          "グリッド制のターン制 SRPG。首都ダグシオンで探索・育成・勧誘を行い、時間制限付きのサイドマップも用意",
          "「Fortuna」の力で主人公の命運を巻き戻し、選択をやり直せる",
          "4 人の主人公がダグダン帝国の「英雄競技会」で競うところから物語が始まり、5 年後に魔神バロールが再来する群像劇"
        ],
        synopsis: "シリーズ最新の正統ナンバリング。4 人の主人公が帝国の英雄競技会で鎬を削る序盤を経て、5 年後に帰還する魔神バロールとの戦いへ。プレイヤーは「Fortuna」の力で命運を書き換えながら進む。",
        ipSource: "『ファイアーエムブレム』シリーズ（任天堂）",
        series: "開発はインテリジェントシステムズ。発売日が TGS2026 開幕と同日で、オンラインとリアル双方で露出が重なる"
      },
      news: [
        { source: "Polygon（10 小时预览评价）", url: "https://www.polygon.com/new-rpgs-fall-2026" },
        { source: "Gurugamer", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" }
      ],
      videos: [
        { label: "10 小时先行预览评价（Polygon）", platform: "媒体", url: "https://www.polygon.com/new-rpgs-fall-2026" },
        { label: "JRPG 盘点（发售窗口与系统说明）", platform: "媒体", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" }
      ],
      hype: {
        score: 87,
        signals: [
          "Famitsu 读者期待榜 504 票（NS2 第 2 位）",
          "Polygon 预览正面评价拉升口碑预期",
          "9/17 发售，与 TGS 开幕同日，线下曝光叠加"
        ]
      },
      tags: ["定档", "SRPG", "Switch2独占"]
    },

    {
      id: "zelda-oot-remake",
      kv: "assets/kv/zelda-oot-remake.jpg",
      kvSrc: "公式サイト",
      company: "Nintendo",
      companyJp: "任天堂株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-17（日本向け新 TVCM 2 本を公開・ダークリンク初登場）",
      capturedAt: "2026-10-18",
      title: { jp: "ゼルダの伝説 時のオカリナ（リメイク）", cn: "塞尔达传说 时之笛（重制）", en: "The Legend of Zelda: Ocarina of Time Remake" },
      genre: "3D 动作冒险（重制）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-11-05",
      releasePrecision: "日",
      summary: "1998 年 N64 原作的完全重制，2026 年 6 月的 Nintendo Direct 首次公开，9/8 的「塞尔达传说 40 周年 Direct」确认 11-05 发售，Nintendo Switch 2 独占。画面与过场全面重做并加入配音，右摇杆视角、按键跳跃、前转回避等操作向现行作靠拢，时之笛在按钮输入之外还支持哼唱等声音输入，并与手机应用「ZELDA NOTES」联动加入「Threads of Time」回顾功能。10-14 的 4 分多钟概览预告公开了新区域「Hall of Fallen Foes」——陈列已讨伐 Boss 石像、可触发带计时的再战。北美定价下载版 59.99 美元、实体版 69.99 美元。",
      highlight: "【2026-10-17 新 TVCM】日本向けの 30 秒 CM が公開され、水之神殿のダークリンクが初登場——リンクの剣の上に立つ挑発的なポーズは原作の決闘姿勢から変えられ、剣上の重みでリンクの身体が反応する演出も加わった。　10-14 の概観トレーラーで判明した「Hall of Fallen Foes」（討伐済みボスの像を並べ、触れると時間計測つきの再戦が始まる新エリア）と合わせ、発売 3 週間前から情報出しが加速している。2026-11-05、Nintendo Switch 2 独占。",
      console: {
        status: "2026年11月5日発売予定（2026-09-08「ゼルダの伝説40周年 Direct」で発売日発表、予約受付中）",
        os: ["Nintendo Switch 2（Switch 1 版は未発表）"],
        monetization: "7,980 円（税込・小売リスト集計値）。初回生産分のパッケージ版は特製パッケージ仕様",
        developer: "任天堂",
        publisher: "任天堂",
        region: "日本／北米／欧州 同日発売",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "Nintendo Store", "全国のゲーム取扱店"],
        preOrder: { open: true, since: "2026-09-08", reward: "" },
        features: [
          "1998 年 NINTENDO64 版の完全リメイク。アセット・ライティング・テクスチャを一新し、カットシーンはフルボイス化",
          "右スティックによるカメラ操作、ボタンジャンプ、ダッシュ（前転回避からの長押し）を追加し、現行作に近い操作感へ",
          "オカリナは従来のボタン入力に加え、鼻歌・楽器の演奏に反応する音声入力にも対応",
          "スマホアプリ「ZELDA NOTES」と連携。進行を振り返る「Threads of Time」（時間の軌跡）機能を追加"
        ],
        synopsis: "コキリの森に住む少年リンクが、森の守り神デクの樹サマからハイラルを救う運命を告げられ、妖精ナビィとともにガノンドロフへ立ち向かう。原作の物語と構造を保ちつつ、操作と演出を現代仕様に再構築した完全リメイク。",
        ipSource: "『ゼルダの伝説』シリーズ（任天堂）",
        series: "シリーズ 40 周年記念作。原作はファミ通史上初の 40 点満点を獲得した作品"
      },
      news: [
        { source: "Nintendo Life（日本向け新 TVCM とダークリンク初登場）", url: "https://www.nintendolife.com/news/2026/10/zelda-ocarina-of-time-ad-give-us-our-first-look-at-dark-link" },
        { source: "Notebookcheck（CM の内容・Hall of Fallen Foes・北米価格）", url: "https://www.notebookcheck.net/Zelda-Ocarina-of-Time-remake-gives-Dark-Link-a-crested-shield-and-a-sharper-look.1426605.0.html" }
      ],
      videos: [
        { label: "日本向け新 TVCM（ダークリンク登場／Nintendo Life 記事内に映像埋め込み）", platform: "媒体", url: "https://www.nintendolife.com/news/2026/10/zelda-ocarina-of-time-ad-give-us-our-first-look-at-dark-link" },
        { label: "CM 場面解説（Notebookcheck・映像埋め込み）", platform: "媒体", url: "https://www.notebookcheck.net/Zelda-Ocarina-of-Time-remake-gives-Dark-Link-a-crested-shield-and-a-sharper-look.1426605.0.html" }
      ],
      hype: {
        score: 86,
        signals: [
          "Famitsu 期待榜 2026-10-17 期で 636 票・Switch 2 首位（前号 790 票からは減票）",
          "10-14 の概観トレーラーと 10-17 の TVCM で、ボス再戦エリアとダークリンク登場が判明し話題化",
          "40 周年 + シリーズ最高評価原作の組み合わせで、発売 3 週間前から情報出しが集中している"
        ]
      },
      tags: ["重制", "周年作", "Switch2独占"]
    },

    {
      id: "mhw-switch2-ascendance",
      kv: "assets/kv/mhw-switch2-ascendance.jpg",
      kvSrc: "saiganak.com",
      company: "Capcom",
      companyJp: "株式会社カプコン",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-15（Switch 2 序章体験版の配信とデジタル予約開始を発表）",
      capturedAt: "2026-10-19",
      title: { jp: "モンスターハンターワイルズ（Switch 2 版）/ 拡張「Ascendance」", cn: "怪物猎人 Wilds（Switch 2 版）/ 扩展包 Ascendance", en: "Monster Hunter Wilds (Switch 2) / Ascendance" },
      genre: "狩猎动作 RPG",
      platforms: ["Nintendo Switch 2", "PS5", "Xbox Series X|S", "PC"],
      release: "Switch 2 版 2026-12-04 / Ascendance 2027",
      releasePrecision: "日",
      summary: "Nintendo Direct 确认《Monster Hunter Wilds》于 2026 年 12 月 4 日登陆 Switch 2，含既有更新内容，支持本地无线与跨平台联机。大型扩展包「Ascendance」定于 2027 年推出，追加可借翔虫（Seikret）移动的垂直区域，并公布全新古龙「Gundoraga」。9/16 的 Capcom Spotlight 进一步公开炎王龙 Teostra 回归、新机制「Boost Bracer」，以及无需翔虫即可换武器、可在地图上的道具箱直接换装等本体同步实装的操作改善。Switch 2 版实体版已开放预约，数字版 10 月 19 日起开放。9/17 的 Xbox TGS2026 放送进一步把「Ascendance」的推出窗口锁定为 2027 年，追加公开新区域「Skybound Eyrie」与「Boost Driver」机制，并明确 Boost 系列系统覆盖全部 14 种武器。",
      highlight: "【2026-10-19 PT 序章体験版】Nintendo Switch 2 向けの無料「序章体験版」が 10-19 PT（日本時間 10-20 未明）に配信され、同日デジタル予約も開始された。　体験版は製品版と同じ序章〜第 1 章 3 節「森へ」までを収録し、ハンターとオトモの作成、14 種の武器すべてを試せる。セーブデータは製品版へ引き継ぎ可能。マルチはローカル通信のみで、オンラインの SOS は使えず、救難信号は NPC のサポートハンター 3 名が応じる仕様。本体は 2026-12-04 発売（北米 39.99 ドル）。【日本ゲーム大賞 9/20】フューチャー部門を受賞。　【TGS2026 9/17】Capcom 展台（7 号馆）Switch 2 版试玩是开幕日最长队列之一；同日 Xbox 放送把扩展「Ascendance」的推出窗口锁定为 2027 年，公开新区域「Skybound Eyrie」与面向全 14 种武器的新机制 Boost Bracer／Boost Driver。",
      console: {
        status: "Switch 2 版 2026年12月4日発売予定（序章体験版を 10-19 PT から配信中・デジタル予約受付中）／大型拡張「Ascendance」2027年配信予定",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC"],
        monetization: "Switch 2 版 4,990 円（税込・小売リスト集計値／Game Key Card 形式）",
        developer: "カプコン",
        publisher: "カプコン",
        region: "日本",
        distribution: "Game Key Card 方式のパッケージ版・ダウンロード版。Switch 2 本体同梱セットも 2026-12-04 に発売",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "Switch 2 版はこれまでのアップデート内容を収録した状態で発売",
          "ローカル通信プレイとクロスプラットフォーム マルチプレイに対応",
          "大型拡張「Ascendance」では翔虫（Seikret）を使った垂直移動エリアと、新たな古龍「Gundoraga」を追加"
        ],
        synopsis: "『モンスターハンターワイルズ』の Nintendo Switch 2 版。既存アップデートを収録し、携帯機でも本編を遊べる形で投入される。拡張パス「Ascendance」は 2027 年に配信予定。",
        ipSource: "『モンスターハンター』シリーズ（カプコン）",
        series: "本編の Switch 2 展開と拡張パスを同時に告知した形"
      },
      news: [
        { source: "Cleveland Free Times（Direct 汇总）", url: "https://www.freetimes.com/news/2026-09-11-nintendo-direct-9-9-2026-switch-2-line-up-gears-up-with-final-fantasy-monster-hunter-tomb-raider-and-more" },
        { source: "CQ-Esports（State of Play Japan）", url: "https://cq-esports.com/news/state-of-play-japan-september-2026-every-major-game-update" },
        { source: "Saiga NAK（Capcom 展台追加可试玩阵容与周边信息）", url: "https://saiganak.com/en/event/tgs2026-capcom-booth-announcement-part2" },
        { source: "This Is Game SEA（Switch 2 序章体験版の収録内容と 12-04 発売）", url: "https://thisisgamesea.com/game/console-gaming/monster-hunter-wilds-prologue-demo-nintendo-switch-2" },
      ],
      videos: [
        { label: "State of Play Japan 汇总（Ascendance 与 Gundoraga 公布）", platform: "媒体", url: "https://cq-esports.com/news/state-of-play-japan-september-2026-every-major-game-update" },
        { label: "Nintendo Direct 汇总（Switch 2 版发售日）", platform: "媒体", url: "https://www.freetimes.com/news/2026-09-11-nintendo-direct-9-9-2026-switch-2-line-up-gears-up-with-final-fantasy-monster-hunter-tomb-raider-and-more" }
      ],
      hype: {
        score: 84,
        signals: [
          "既有 IP 用户基数极大，Switch 2 版解锁掌机需求",
          "Ascendance 新古龙 Gundoraga 成为社媒话题点",
          "Capcom 在 TGS 有专属直播环节（Monster Hunter Wilds: Ascendance）",
          "TGS2026 のカプコン展台で Switch 2 版が試遊でき、Switch 2 世代の目玉タイトルとして会場でもっとも長い列を作っている"
        ]
      },
      tags: ["定档", "狩猎动作", "扩展包"]
    },

    {
      id: "onimusha-way-of-the-sword",
      kv: "assets/kv/onimusha-way-of-the-sword.jpg",
      kvSrc: "公式サイト",
      company: "Capcom",
      companyJp: "株式会社カプコン",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 カプコン展台 7 号館に出品）",
      capturedAt: "2026-09-25",
      title: { jp: "鬼武者 Way of the Sword", cn: "鬼武者 Way of the Sword", en: "Onimusha: Way of the Sword" },
      genre: "剑戟动作",
      platforms: ["PS5", "Xbox Series X|S", "Nintendo Switch 2", "PC"],
      release: "2026-09-04（発売済み。PS5／Xbox Series X|S／Nintendo Switch 2／PC 同時発売）",
      releasePrecision: "已发售",
      summary: "系列久违的全新作，最初公布的发售日为 2026-09-25，Capcom 于 7 月 2 日宣布前倒三周、改为 2026-09-04 全平台同时发售，PS5／Xbox Series X|S／Nintendo Switch 2／PC（Steam・Epic・Microsoft Store）均已上市。以宫本武藏为主角的剑戟动作，战斗围绕格挡、弹反与「魂」吸收展开，节奏比过去几作更接近魂系的攻防转换。Switch 2 版支持以 Joy-Con 2 体感挥剑，也可解锁帧率获得更平滑的表现，与其他平台形成操作差异。日本媒体评价其「在保留原作暗黑氛围的同时，实现了深度的战斗系统」。",
      highlight: "【2026-09-04 発売済み】当初告知していた 9月25日から 9月4日へ前倒しされ、PS5／Xbox Series X|S／Nintendo Switch 2／PC で同時発売された（日付変更に伴い Switch 2 のダウンロード予約は一度自動キャンセルとなり、再予約が必要だった）。　【TGS2026 9/17】カプコン 展台（7 号馆）出展，与《プラグマタ》同列该展台的展出阵容（非试玩）。　Famitsu 评分 34/40（9/9/8/8），是本期评分榜并列第二；Switch 2 版支持 Joy-Con 2 体感挥剑，与其他平台形成操作差异。",
      console: {
        status: "2026年9月4日発売済み（当初予定の 9月25日から前倒し）",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC"],
        monetization: "8,990 円（税込・小売リスト集計値／Game Key Card 形式）",
        developer: "カプコン",
        publisher: "カプコン",
        region: "日本",
        distribution: "Game Key Card 方式のパッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "シリーズ 20 年ぶりの完全新作。原作のダークな雰囲気を保ちつつ戦闘システムを深化させたと日本メディアが評価（ファミ通 34 点）",
          "Switch 2 版は Joy-Con 2 の体感操作で刀を振れる、他機種との操作差を用意",
          "剣戟アクション。パリィ／弾き／魂吸収を軸にした読み合いの強い対人・対魔物戦闘",
          "体験版のセーブデータ特典（首飾り）を本編へ引き継げる"
        ],
        synopsis: "『鬼武者』シリーズの最新作。宮本武蔵を主人公に、鬼の籠手で魔物「幻魔」の魂を吸って戦う和風ダークファンタジーとして再構築されている。",
        ipSource: "『鬼武者』シリーズ（カプコン）",
        series: "シリーズ長期休止を経ての新作（前作は 2006 年の『新 鬼武者 DAWN OF DREAMS』）"
      },
      news: [
        { source: "公式サイト（CAPCOM ASIA／発売日変更通知：2026年9月25日→9月4日）", url: "https://www.capcom-games.com/onimusha/ws/zh-hant" },
        { source: "3DMGame（Famitsu 评分汇总）", url: "https://en.3dmgame.com/news/2702" },
        { source: "Legal United States（Direct 汇总）", url: "https://legalunitedstates.com/nintendo-direct-september-2026/" }
      ],
      videos: [
        { label: "公式サイト（製品情報と Joy-Con 2 体感操作の紹介）", platform: "官方站", url: "https://www.capcom-games.com/onimusha/ws/zh-hant" },
        { label: "Famitsu 评分汇总（34/40）", platform: "媒体", url: "https://en.3dmgame.com/news/2702" },
        { label: "Nintendo Direct 汇总（Switch 2 体感操作）", platform: "媒体", url: "https://legalunitedstates.com/nintendo-direct-september-2026/" }
      ],
      hype: {
        score: 74,
        signals: [
          "Famitsu 34/40，媒体口碑已落地",
          "9月4日へ前倒しして発売済み。体験版は 100 万ダウンロードを突破",
          "Switch 2 版の体感操作が差別化点"
        ]
      },
      tags: ["已发售", "动作", "Famitsu34"]
    },

    {
      id: "blood-of-dawnwalker",
      kv: "assets/kv/blood-of-dawnwalker.jpg",
      kvSrc: "en.3dmgame.com",
      company: "Bandai Namco Entertainment",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09（发售）",
      capturedAt: "2026-09-15",
      title: { jp: "The Blood of Dawnwalker", cn: "黎明行者之血", en: "The Blood of Dawnwalker" },
      genre: "暗黑奇幻 RPG",
      platforms: ["PS5", "Xbox Series X|S", "PC"],
      release: "已发售",
      releasePrecision: "已发售",
      summary: "万代南梦宫发行的暗黑奇幻 RPG，已正式发售。日本媒体评价其氛围营造与叙事力度突出，定位为本季值得关注的 RPG 之一。Famitsu 评分 34/40（9/8/8/9），与《鬼武者》并列本期第二。",
      highlight: "作为发行商作品拿下 Famitsu 34 分，显示万代在西方工作室产品线上的选品眼光。",
      console: {
        status: "2026年9月3日発売（発売済み／コンシューマは現地 0 時、PC は 9月3日 7:00 JST 解禁）",
        os: ["PlayStation 5（PS5 Pro 対応）", "Xbox Series X|S", "PC（Steam / GOG / Microsoft Store）"],
        monetization: "Standard Edition 9,790 円、Eclipse Edition 10,890 円（日本価格）。北米ストア表記は Standard $69.99 / Eclipse $79.99 / Collector's Edition $199.99",
        developer: "Rebel Wolves",
        publisher: "バンダイナムコエンターテインメント",
        region: "日本／北米／欧州（UI・字幕 15 言語、フルボイス 6 言語。日本語は字幕のみ）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["PlayStation Store", "Microsoft Store", "Steam", "GOG", "全国のゲーム取扱店"],
        features: [
          "14 世紀ヨーロッパを舞台にしたオープンワールド・ダークファンタジー ARPG。UE5 製",
          "昼は人間、夜は吸血鬼という「DAWNWALKER」の二面性を軸に、昼夜で異なるアビリティと攻略手段を切り替える",
          "行動と不作為の双方が世界と物語を変える設計。依頼をこなすたびに時間が進み、家族の余命に近づく",
          "発売日に 60fps ターゲットの Performance Mode を追加（PS5 / PS5 Pro / Xbox Series X）。Xbox Series S は 30fps のみ",
          "プレイ人数 1 人（協力・マルチプレイモードは未発表）。CERO Z（18 歳以上対象）"
        ],
        synopsis: "14 世紀、疫病と戦乱に疲弊したヨーロッパ。弱った人間を見て吸血鬼が影から出て、何世紀もの間奪われてきた自由と力を手にする。主人公クーンは「DAWNWALKER」となり、人間性を守るか呪われた力を受け入れるかの狭間で家族を救う道を探る。",
        ipSource: "オリジナル",
        series: "『ウィッチャー3 ワイルドハント』の元開発者らが興したポーランドのスタジオ Rebel Wolves の処女作。バンダイナムコエンターテインメントが発売",
        cast: "未発表"
      },
      news: [
        { source: "3DMGame（Famitsu 评分）", url: "https://en.3dmgame.com/news/2702" },
        { source: "Polygon（发售评价背景）", url: "https://www.polygon.com/new-rpgs-fall-2026" }
      ],
      videos: [
        { label: "Famitsu 评分（34/40）", platform: "媒体", url: "https://en.3dmgame.com/news/2702" },
        { label: "秋季 RPG 盘点（发售评价背景）", platform: "媒体", url: "https://www.polygon.com/new-rpgs-fall-2026" }
      ],
      hype: {
        score: 71,
        signals: [
          "Famitsu 34/40",
          "已发售，热度转入口碑消耗期",
          "媒体评价稳但缺少破圈话题"
        ]
      },
      tags: ["已发售", "RPG", "Famitsu34"]
    },

    {
      id: "rev-noir",
      kv: "assets/kv/rev-noir.jpg",
      kvSrc: "公式サイト",
      company: "KONAMI",
      companyJp: "コナミデジタルエンタテインメント",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-03",
      capturedAt: "2026-09-15",
      title: { jp: "Rev. NOiR", cn: "Rev. NOiR", en: "Rev. NOiR" },
      genre: "幻想 RPG",
      platforms: ["PS5", "Xbox Series X|S", "PC (Steam)"],
      release: "2027年",
      releasePrecision: "年",
      summary: "以「天坠（lightfall）」灾难再度逼近的世界为舞台，主角 Asch、女主角 Finé 与同伴踏上拯救人类之旅。战斗动作与战略决策并重，导入「Astral Sigils」「Kardieoses」等可自建战斗风格的系统。本次追加公布 Xbox Series X|S 与 Steam 版，愿望单已开放。",
      highlight: "KONAMI 在同一档期同时推进三款全新 IP/新作，产品线扩张意图明显。",
      news: [
        { source: "KONAMI 官方 topics", url: "https://www.konami.com/games/eu/en/topics/19295/" },
        { source: "Eurogamer", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" }
      ],
      videos: [
        { label: "KONAMI 官方 topics（第二支预告公开）", platform: "官方", url: "https://www.konami.com/games/eu/en/topics/19295/" },
        { label: "Eurogamer 汇总（含预告影像）", platform: "媒体", url: "https://www.eurogamer.net/everything-announced-at-sonys-state-of-play-september-2026" }
      ],
      hype: {
        score: 66,
        signals: [
          "State of Play 与 PRESS START 双曝光",
          "平台由 PS5 扩至 Xbox / Steam，覆盖面提升",
          "2027 年窗口较远，热度待发酵"
        ]
      },
      tags: ["发表", "RPG"]
    },

    {
      id: "the-duskbloods",
      kv: "assets/kv/the-duskbloods.jpg",
      kvSrc: "公式サイト",
      company: "FromSoftware",
      companyJp: "株式会社フロム・ソフトウェア",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-29（発売期を 2026 年から 2027 年へ変更）",
      capturedAt: "2026-10-30",
      title: { jp: "The Duskbloods", cn: "The Duskbloods", en: "The Duskbloods" },
      genre: "多人动作（PvPvE）",
      platforms: ["Nintendo Switch 2"],
      release: "2027年（時期未定）",
      releasePrecision: "年",
      summary: "FromSoftware 面向 Switch 2 独占开发的全新多人游戏，最多 8 人同场，各角色拥有基于血液的独特能力。官方在 Direct 环节表示正筹备 2026 年夏季的封闭网络测试，具体发售日未定。",
      highlight: "【2026-10-29 発売期を 2026 年から 2027 年へ変更】フロム・ソフトウェアの Nintendo Switch 2 専用タイトル『The Duskbloods』について、発売期が 2026 年から 2027 年に変更された。4Gamer とファミ通.com が同日に報じており、変更の理由や具体的な発売日は示されていない。　FromSoftware が手がける PvPvE 型のマルチプレイ作品で、Nintendo Switch 2 向けの専用タイトルとして 2025 年に発表された。2026 年 9 月にはネットワークテストが実施されている。",
      news: [
        { source: "ファミ通.com（フロム新作の 2027 年発売延期を報道）", url: "https://www.famitsu.com/article/202610/92543" },
        { source: "4Gamer.net（発売期 2026 年→2027 年への変更を報道）", url: "https://www.4gamer.net/games/897/G089770/20261029067/" },
        { source: "sisinagoya（Nintendo Direct 汇总）", url: "https://sisinagoya.github.io/?live-news-11540141-2026-06-10-nintendo-direct-2026-from-new-xenoblade-game-to-zelda-ocarina-of-time-remake-eve" }
      ],
      videos: [
        { label: "Nintendo Direct 汇总（网络测试与玩法说明）", platform: "媒体", url: "https://sisinagoya.github.io/?live-news-11540141-2026-06-10-nintendo-direct-2026-from-new-xenoblade-game-to-zelda-ocarina-of-time-remake-eve" },
        { label: "Famitsu 期待榜（本作 92 票）", platform: "媒体", url: "https://nintendoeverything.com/famitsus-most-wanted-games-september-13-2026" }
      ],
      hype: {
        score: 77,
        signals: [
          "Famitsu 期待榜 NS2 版 92 票",
          "FromSoftware 品牌自带高关注度",
          "发售日未定，长期占据「最期待未知作」位置"
        ]
      },
      tags: ["发表", "多人", "Switch2独占"]
    },

    {
      id: "eternal-anima",
      kv: "assets/kv/eternal-anima.jpg",
      kvSrc: "gamemeca.com",
      company: "Marvelous",
      companyJp: "株式会社マーベラス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-09",
      capturedAt: "2026-09-15",
      title: { jp: "Eternal Anima", cn: "Eternal Anima", en: "Eternal Anima" },
      genre: "回合制 RPG（新 IP）",
      platforms: ["Switch 2", "PS5", "Xbox Series X|S", "PC"],
      release: "2027-03-04",
      releasePrecision: "日",
      summary: "Marvelous 原「Project Life is RPG」正式定名。制作阵容豪华：导演樋口勝久（FF II–V、Chrono Trigger、Xenogears）、剧本野島一成（FF VII、Kingdom Hearts）、原案牧野圭介（Persona 5、Metaphor）、音乐崎元仁。主角 Wade 可读取物体残留记忆，并以「Future Sight」预判敌人行动。",
      highlight: "日式 RPG 黄金世代创作者的再集合，是 2027 年最被业界看好的新 IP 之一。",
      console: {
        status: "2027年3月4日発売予定",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC"],
        monetization: "7,678 円（税込・小売リスト集計値／Switch 2 版は Game Key Card 形式）",
        developer: "マーベラス",
        publisher: "マーベラス",
        region: "日本（EN / FR / DE / ES / KO / ZH 対応）",
        distribution: "パッケージ版（Game Key Card）・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "コマンド式ターン制 RPG。主人公ウェイドは物体に残された記憶を読み取る能力を持つ",
          "「Future Sight」で敵の行動を先読みし、先手を取る戦術が軸",
          "スタッフ：監督 樋口勝久／脚本 野島一成／原案 牧野圭介／音楽 崎元仁"
        ],
        synopsis: "マーベラスが旧称「Project Life is RPG」として進めていた完全新作が正式にタイトルを公開。記憶を読む主人公を中心に据えたターン制 RPG。",
        ipSource: "新規 IP（マーベラス）",
        series: "マーベラスの完全新作。旧称「Project Life is RPG」"
      },
      news: [
        { source: "Gurugamer（JRPG 盘点）", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" },
        { source: "GameMeca", url: "https://www.gamemeca.com/en/view.php?gid=1780300" }
      ],
      videos: [
        { label: "JRPG 盘点（创作阵容与系统说明）", platform: "媒体", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" },
        { label: "Nintendo Direct 2026.9.9 汇总", platform: "媒体", url: "https://www.gamemeca.com/en/view.php?gid=1780300" }
      ],
      hype: {
        score: 68,
        signals: [
          "创作者阵容在核心 RPG 圈层引发高讨论",
          "新 IP 缺乏既有用户基础，需靠 PV 与试玩破圈",
          "2027-03-04 定档，窗口清晰"
        ]
      },
      tags: ["定档", "新IP", "RPG"]
    },

    {
      id: "trails-2nd-chapter",
      kv: "assets/kv/trails-2nd-chapter.jpg",
      kvSrc: "gurugamer.com",
      company: "Nihon Falcom",
      companyJp: "日本ファルコム株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（発売当日）",
      capturedAt: "2026-09-17",
      title: { jp: "英雄伝説 空の軌跡 the 2nd", cn: "英雄传说 空之轨迹 the 2nd", en: "The Legend of Heroes: Trails in the Sky 2nd Chapter" },
      genre: "剧情向回合制 RPG",
      platforms: ["PS5", "Nintendo Switch", "Nintendo Switch 2", "PC"],
      release: "2026-09-17（発売済み。PS5 / Switch / Switch 2 / PC）",
      releasePrecision: "已发售",
      summary: "2006 年《空之轨迹 SC》的现代化重制，接续去年 1st Chapter 的剧情，讲述艾丝蒂尔穿越王国寻找失踪的约修亚。保留厚重叙事与回合制战斗，新增钓鱼、扑克等小游戏作为节奏调剂。9 月 17 日已在 PS5 / Nintendo Switch / Switch 2 / PC 发售。",
      highlight: "轨迹系列十五年以上长线叙事的老用户盘极其稳固，属「确定性销量」型作品。",
      console: {
        status: "2026年9月17日発売予定（予約受付中／TGS2026 開幕と同日）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Steam"],
        monetization: "パッケージ版・ダウンロード版 通常版 8,800 円（税込）、Nintendo Switch 2 Edition 8,950 円（税込）、ウロボロスBOX 13,860 円（税込）、デジタルデラックス版 12,650 円（税込）、Nintendo Switch 2 Edition アップグレードパス 150 円（税込）、シーズンパス 4,180 円（税込）（日本ファルコム公式）",
        developer: "日本ファルコム",
        publisher: "日本ファルコム（日本）／ クラウディッドレパードエンタテインメント（アジア）",
        region: "日本／アジア（字幕：日本語・簡体中文・繁体中文・韓国語、音声：日本語）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam", "全国のゲーム取扱店"],
        preOrder: {
          open: true,
          since: "2026-05-06（予約開始）",
          reward: "『英雄伝説 空の軌跡FC』ダウンロードコード（HD リマスター＋高速モード／ログ機能、Steam 版は対象外）"
        },
        features: [
          "『空の軌跡』完全フルリメイク企画の第 2 弾。全 3D 化したキャラクターと場景、キャラの個性を出す追加アクション",
          "迅捷戦闘と指令戦闘をシームレスに切り替えるバトルシステム",
          "前作『空の軌跡 the 1st』のクリアデータ連動で、エステルとヨシュアの衣装を原作『空の軌跡SC』デザインに変更できる",
          "パッケージ版の Nintendo Switch 2 Edition は Switch 本体でもプレイ可能（その場合は Switch 基準の解像度・フレームレート）",
          "発売記念抽選会を全国 7 ヶ所の店頭と WEB で開催。出演声優のサイン色紙や非売品アクリルスタンドなど、当選総計 4,000 名超"
        ],
        synopsis: "リベール王国の政変の裏で暗躍した結社《身喰らう蛇》。ヨシュアはハーモニカを残してエステルの前から消える。正遊撃士となったエステル・ブライトは、結社の陰謀を止めヨシュアを取り戻すため新たな旅に出る。",
        ipSource: "『英雄伝説 空の軌跡SC』（日本ファルコム）の完全リメイク",
        series: "『軌跡』シリーズの起点作品をリメイクする連続企画の第 2 弾。前作『空の軌跡 the 1st』からの続きとして展開",
        cast: "未発表"
      },
      news: [
        { source: "Polygon（RPG 盘点）", url: "https://www.polygon.com/new-rpgs-fall-2026" },
        { source: "Gurugamer", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" }
      ],
      videos: [
        { label: "秋季 RPG 盘点（Polygon）", platform: "媒体", url: "https://www.polygon.com/new-rpgs-fall-2026" },
        { label: "JRPG 盘点（发售窗口与系统说明）", platform: "媒体", url: "https://gurugamer.com/pc-console/top-10-upcoming-jrpgs-to-release-in-2026-and-2027-27290" }
      ],
      hype: {
        score: 70,
        signals: [
          "Famitsu 期待榜 PS5 版 180 票 / NS2 版 72 票",
          "核心粉丝型作品，预期销量稳定",
          "9/17 发售，与 TGS 同期"
        ]
      },
      tags: ["定档", "RPG", "重制"]
    },

    {
      id: "professor-layton-new-world-of-steam",
      kv: "assets/kv/professor-layton-new-world-of-steam.jpg",
      kvSrc: "公式サイト",
      company: "LEVEL-5",
      companyJp: "株式会社レベルファイブ",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 レベルファイブ展台 04-S01 で試遊実施）",
      capturedAt: "2026-09-17",
      title: { jp: "レイトン教授と蒸気の新世界", cn: "雷顿教授与蒸汽新世界", en: "Professor Layton and the New World of Steam" },
      genre: "解谜冒险",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2026-12-10",
      releasePrecision: "日",
      summary: "LEVEL-5 招牌解谜系列回归作。舞台为靠蒸汽文明急速成长的虚构美国城市 Steam Bison，雷顿教授与助手路克联手破解城中离奇谜团。系列标志性的情感化美术与解谜节奏回归。「LEVEL5 VISION 2026 II 夢」补充了新预告与主题曲制作花絮：主题曲《The New World》由久石让作曲、Lilas 演唱，谜题设计交由专营媒体谜题与解谜题的 QuizKnock 负责，除 Switch 外的版本支持鼠标操作。雷顿与路克分别由大泉洋、今田美桜配音。",
      highlight: "【TGS2026 9/17】LEVEL-5 展位（4 号馆 04-S01）提供试玩 Demo，对应英・中・欧洲多语言，完成试玩赠鼠标垫，是该展位 6 款可试玩之一。　长期延宕后终于定档 12/10，并确认追加 PS5 与 Steam 版；主题曲由久石让作曲，谜题交由 QuizKnock 负责。",
      console: {
        status: "2026-12-10 発売予定",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "未発表（公式発表に価格の記載はなし。繁体字メディアが 7,920 円と報道）",
        developer: "レベルファイブ",
        publisher: "レベルファイブ",
        region: "日本（8 言語に対応予定）",
        distribution: "パッケージ＋ダウンロード（実体版は各販路で予約受付中）",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "シリーズ本編としては 13 年ぶりの新作。時系列は『レイトン教授と最後の時間旅行』の 1 年後",
          "舞台は万能蒸気機関によってロンドンを超える発展を遂げたアメリカの都市「スチームバイソン」",
          "主題歌『The New WORLD』は久石譲が作曲、幾田りらが作詞と歌唱を担当",
          "謎解きの設計は QuizKnock が担当し、収録パズル数はシリーズ史上最多になる予定",
          "Switch 以外のバージョンはマウス操作に対応",
          "TGS2026 では英語対応の試遊デモを出展、来場者にオリジナルマウスパッドを配布"
        ],
        synopsis: "ルークからの手紙を受け取ったレイトン教授が、急速に発展するアメリカの都市スチームバイソンを訪れ、そこで起きる怪事件の謎に挑む。",
        cast: "レイトン教授：大泉洋 ／ ルーク：今田美桜 ／ エリノラ・アリンストン：吉岡里帆 ／ エッグマフィン・ソンダー：高杉真宙 ／ ボルト・アリンストン：小手伸也 ／ ほか山寺宏一、大塚明夫",
        ipSource: "『レイトン教授』シリーズ（累計 2,000 万本超）",
        series: "本編は 2013 年『アズラン遺産』以来 13 年ぶり。シリーズ史上最も広いマルチプラットフォーム展開"
      },

      news: [
        { source: "GameMeca（Nintendo Direct 汇总）", url: "https://www.gamemeca.com/en/view.php?gid=1780300" },
        { source: "Legal United States", url: "https://legalunitedstates.com/nintendo-direct-september-2026/" },
        { source: "Anime News Network（Vision 2026 II 新预告・主题曲・配音阵容）", url: "https://www.animenewsnetwork.com/news/2026-09-10/professor-layton-and-the-curious-village-game-gets-remake/.241627" },
        { source: "NintendoReporters（LEVEL-5 TGS2026 全阵容、试玩与赠品）", url: "https://www.nintendoreporters.com/en/news/general/level-5-reveals-full-tokyo-game-show-2026-lineup-and-playable-demos/" }
      ],
      videos: [
        { label: "Nintendo Direct 汇总（含游戏画面）", platform: "媒体", url: "https://www.gamemeca.com/en/view.php?gid=1780300" },
        { label: "Nintendo Direct 汇总（发售日确认）", platform: "媒体", url: "https://legalunitedstates.com/nintendo-direct-september-2026/" },
        { label: "官方站（レイトン教授と蒸気の新世界）", platform: "官方站", url: "https://www.layton.jp/jouki/" }
      ],
      hype: {
        score: 70,
        signals: [
          "Famitsu 期待榜 NS2 版 133 票 / NSW 版 64 票",
          "12/10 定档，年末商战窗口",
          "解谜品类受众稳定但增长有限",
          "Vision 2026 II 补上主题曲（久石让）与 TGS 试玩，9/10 追加 PS5 / Steam 版信息",
          "TGS2026 の LEVEL-5 展台で多言語対応の試遊が用意され、クリア特典としてマウスパッドが配布される"
        ]
      },
      tags: ["定档", "解谜", "IP回归"]
    },

    {
      id: "xenoblade-genesis",
      kv: "assets/kv/xenoblade-genesis.jpg",
      kvSrc: "公式サイト",
      company: "Nintendo / Monolith Soft",
      companyJp: "任天堂株式会社 / 株式会社モノリスソフト",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-09",
      capturedAt: "2026-09-15",
      title: { jp: "ゼノブレイド ジェネシス", cn: "异度神剑 Genesis", en: "Xenoblade Genesis" },
      genre: "开放世界 RPG",
      platforms: ["Nintendo Switch 2"],
      release: "2027年",
      releasePrecision: "年",
      summary: "系列完全新作，为 Switch 2 开发。同系列《Xenoblade Chronicles Definitive Edition》亦获 Switch 2 升级（TV 模式 4K/60fps、掌机 1080p/60fps），追加高速移动载具、竞速模式与新语音；2 代与 3 代的 Switch 2 版亦已确认于年内推出。",
      highlight: "系列一次性铺开「新作 + 三代升级」的组合拳，是 Direct 中单 IP 覆盖最广的一段。",
      news: [
        { source: "sisinagoya（Direct 汇总）", url: "https://sisinagoya.github.io/?live-news-11540141-2026-06-10-nintendo-direct-2026-from-new-xenoblade-game-to-zelda-ocarina-of-time-remake-eve" },
        { source: "Cleveland Free Times", url: "https://www.freetimes.com/news/2026-09-11-nintendo-direct-9-9-2026-switch-2-line-up-gears-up-with-final-fantasy-monster-hunter-tomb-raider-and-more" }
      ],
      videos: [
        { label: "Nintendo Direct 汇总（新作与三作升级）", platform: "媒体", url: "https://sisinagoya.github.io/?live-news-11540141-2026-06-10-nintendo-direct-2026-from-new-xenoblade-game-to-zelda-ocarina-of-time-remake-eve" },
        { label: "Nintendo Direct 汇总（Cleveland Free Times）", platform: "媒体", url: "https://www.freetimes.com/news/2026-09-11-nintendo-direct-9-9-2026-switch-2-line-up-gears-up-with-final-fantasy-monster-hunter-tomb-raider-and-more" }
      ],
      hype: {
        score: 76,
        signals: [
          "Famitsu 期待榜 NS2 版 235 票（第 7 位）",
          "核心 RPG 玩家群体声量高",
          "发售窗口仅标注 2027，信息量偏少"
        ]
      },
      tags: ["发表", "RPG", "Switch2独占"]
    },

    {
      id: "patlabor-the-case-files",
      kv: "assets/kv/patlabor-the-case-files.jpg",
      kvSrc: "appbank.net",
      company: "Good Smile Company",
      companyJp: "株式会社グッドスマイルカンパニー",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（PC 版発売当日／ハピネット展台で試遊出展）",
      capturedAt: "2026-09-17",
      title: { jp: "機動警察パトレイバー the Case Files", cn: "机动警察 PATLABOR the Case Files", en: "PATLABOR the Case Files" },
      genre: "3D 动作",
      platforms: ["PS5", "PC (Steam / Epic)"],
      release: "2026-09-17（発売済み）",
      releasePrecision: "已发售",
      summary: "系列约 26 年来首款全新独立主机游戏。由 Chime 开发，出渕裕监修机械设计、伊藤和典监修剧本、高田明美监修角色原画。玩家可驾驶 Ingram、Griffon、零式等 20 余台 Labor，并可从特车二课与敌方双方视角体验剧情。含模拟器模式与 Labor 对战。 PC 版已于 9/17 发售，PS5 版自 9/15 起进入早期访问。",
      highlight: "【TGS2026 9/17】PC 版与 TGS 开幕同日发售（PS5 版 9/15 起早期访问）；ハピネット 展位（6 号馆 N04）提供试玩，体验者赠特製ステッカー。　实体 PS5 特装版附赠「白 Griffon」塑料模型，周边公司做游戏的资源协同体现明显。",
      console: {
        status: "PC 版 2026-09-17 発売済み／PS5 版 2026-09-15 よりアーリーアクセス中。TGS2026 ハピネット展台で試遊出展",
        os: ["PlayStation 5", "PC（Steam / Epic Games Store）"],
        monetization: "PS5 ダウンロード版 通常版 4,400 円（税込）／ デジタルデラックスエディション 5,500 円（税込）。国内パッケージ版（PS5 通常版）は 6,380 円（税込）。PS Plus 会員は発売前まで 10% OFF の 3,960 円",
        developer: "Chime",
        publisher: "グッドスマイルカンパニー",
        region: "日本／海外（字幕：日本語・英語・簡体中文・繁体中文・韓国語）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["PlayStation Store", "Steam", "Epic Games Store", "全国のゲーム取扱店"],
        preOrder: {
          open: true,
          since: "2026-08-10（発売日発表・予約開始）",
          reward: "デジタルデラックスエディションは 72 時間のアーリーアクセス（9月14日から）。限定カラーの「ホワイトグリフォン」を収録"
        },
        features: [
          "特車二課の視点で原作の名場面を追体験する「メインミッション」と、対立側を操作する「アナザーサイドミッション」の二視点構成",
          "アナザーサイドでは『機動警察パトレイバー the Movie』の零式、『2 the Movie』のヘルハウンドを操作する",
          "射撃訓練と Labor 対 Labor の 1 対 1 を収録した「シミュレーターモード」",
          "イングラム AV-98、タイプ J9 グリフォン、AV-X0 零式など 20 台以上の Labor が操作可能。UE5 製",
          "メインストーリーは全編フルボイス。オンラインマルチプレイは非対応（対戦はすべて CPU 戦）"
        ],
        synopsis: "産業用ロボット「レイバー」が建設・土木で広く普及する一方、レイバー絡みの犯罪が急増する。警視庁は特車二課 パトロールレイバー中隊――通称「パトレイバー」を新設し、レイバー犯罪に対処する。",
        ipSource: "『機動警察パトレイバー』（ヘッドギア／ゆうきまさみ）",
        series: "出渕裕（メカニック監修）、伊藤和典（脚本監修）、高田明美（キャラクター作画監修）が参加し、主題歌「the Case Files」は川井憲次が書き下ろし。家庭用機では約 20 年ぶりのシリーズ単独ゲーム化。開発は『メイドインアビス 烈日の黄金郷』の Chime",
        cast: "泉野明（CV：冨永みーな）、篠原遊馬（CV：古川登志夫）ほか（Web CM のナレーションより）"
      },
      news: [
        { source: "AppBank（PS5 版アーリーアクセス開始・TGS2026 試遊情報）", url: "https://www.appbank.net/2026/09/15/game/3104513.php" },
        { source: "Quest Board.JP（发售详情）", url: "https://quest-board.jp/en/quests/the-case-files" }
      ],
      videos: [
        { label: "TGS2026 試遊情報（ハピネットブース・特製ステッカー配布）", platform: "媒体", url: "https://www.appbank.net/2026/09/15/game/3104513.php" },
        { label: "发售详情（含第 2 弹 Web CM 情报）", platform: "媒体", url: "https://quest-board.jp/en/quests/the-case-files" },
        { label: "官方 X @patlabor0810", platform: "X", url: "https://x.com/patlabor0810" }
      ],
      hype: {
        score: 65,
        signals: [
          "26 年空白带来的情怀价值",
          "多语言（含简繁中文）+ 国际发售，覆盖面广",
          "PS5 版 9/15 起先行进入，PC 版 9/17 发售，与 TGS 开幕同日",
          "TGS2026 ハピネットブースで試遊可能（体験者に特製ステッカー）",
          "PC 版が TGS 開幕日と同日に発売され、ハピネット展台で試遊と特製ステッカーの配布が行われている"
        ]
      },
      tags: ["定档", "动作", "IP改编"]
    },
    {
      id: "onepiece-marine-gourmet",
      kv: "assets/kv/onepiece-marine-gourmet.jpg",
      kvSrc: "op-restaurant.bn-ent.net",
      company: "Bandai Namco Entertainment",
      companyJp: "株式会社バンダイナムコエンターテインメント（開発：カイロソフト）",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-10-23（Steam／App Store／Google Play 版が配信開始）",
      capturedAt: "2026-10-23",
      title: { jp: "ONE PIECE 海のごちそうレストラン", cn: "海贼王 海洋盛宴", en: "ONE PIECE: Grand Gourmet" },
      genre: "海上レストラン経営シミュレーション",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PC (Steam)", "iOS", "Android"],
      release: "2026-10-22（主机版）／2026-10-23（Steam・手机版）",
      releasePrecision: "已发售",
      summary: "万代南梦宫发行、开罗游戏（カイロソフト）开发的《ONE PIECE》题材像素风经营模拟，于 Nintendo Direct 首发公开。玩家作为海上餐厅「巴拉蒂 2 号店」的新人店员，与草帽一伙共同把餐厅做成「这片海上最美味的地方」。与山治一起用冒险中获得的食材开发菜谱，可把主菜／副菜／甜点／饮料自由组合成套餐并获得额外加成，也会出现运用恶魔果实能力的特殊料理。收录 400 名以上系列角色、200 种以上家具与内饰。主机版 2,700 日元、手机版 2,000 日元，支持含简繁中文在内的 12 种语言。TGS2026 设置餐厅主题展台并提供 20 分钟试玩。",
      highlight: "【スマホ／Steam 版 10/23 配信開始】バンダイナムコエンターテインメントの『ONE PIECE 海のごちそうレストラン』が、Steam と App Store／Google Play で本日 2026-10-23 に配信開始された。Switch 2／Switch 版が 10-22 に先行しており、これで 5 機種すべてが出揃った。買い切り（モバイル 2,000 円）で追加課金はなく、1 人プレイ専用・CERO A。　【2026-10-22 発売】カイロソフト開発の経営シミュレーション。400 名以上のキャラクターと 200 種以上の家具・内装、9 種のミニゲームを収録し、海域ごとの目標達成で偽バラティエとの料理対決に挑む。　IP 授权经营模拟：把「吃饭」这条原作主线做成核心玩法，而不是又一款战斗手游。",
      console: {
        status: "2026年10月22日 発売（Switch 2 / Switch）。iOS／Android と Steam は 2026年10月23日",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PC（Steam）"],
        monetization: "3,960 円（税込・ゲームキーカード／小売リスト集計値）。モバイル版は買い切り 2,000 円で、コンシューマ版とは価格帯が異なる",
        developer: "カイロソフト",
        publisher: "バンダイナムコエンターテインメント",
        region: "日本／アジア（日本語・英語・簡体中文・繁体中文ほか計 12 言語）",
        distribution: "パッケージ版（ゲームキーカード）・ダウンロード版",
        stores: ["Nintendo eShop", "Steam", "全国のゲーム取扱店"],
        features: [
          "海上レストラン「バラティエ 2 号店」を舞台にした経営シミュレーション。シリーズ初の本格経営シミュレーション",
          "サンジと一緒に料理を開発し、主菜／副菜／デザート／ドリンクを組み合わせてセットメニューを作る",
          "悪魔の実の能力を活かした特別料理が登場",
          "200 種類以上の家具・建築物・インテリアを自由配置。常連客イベントも用意",
          "総勢 400 以上のキャラクターが来店（四皇・海軍・革命軍なども含む）",
        ],
        synopsis: "『ONE PIECE』の世界で海上レストランを経営するシミュレーション。物語の起点である「バラティエ」の 2 号店を舞台に、麦わらの一味と協力して「この海で一番のレストラン」を目指す。冒険で新素材を入手するとレシピが拡張し、招待したキャラクターが内装を気に入れば常連客になる。",
        ipSource: "『ONE PIECE』（尾田栄一郎／集英社）",
        series: "『ONE PIECE』家庭用ゲームシリーズ最新作で、カイロソフトとの初コラボ。コンシューマ版とモバイル版を同時展開する",
        cast: "未発表（原作アニメに準拠）"
      },
      news: [
        { source: "ONE PIECE.com 官方（发售日决定・特典・预告公开）", url: "https://one-piece.com/news/80028/index.html" },
        { source: "Third News（TGS2026 试玩与预约活动）", url: "https://third-news.com/article/9089a9b6-90b1-11f1-b03b-9ca3ba08e13f" },
        { source: "開羅遊戲 官方作品页", url: "https://kairosoft.net/game/appli/op_restaurant.html" },
        { source: "GameForce Mobile（TGS2026 でのモバイル版を含む試遊出展）", url: "https://www.gameforcemobile.com/news/5080-one-piece-grand-gourmet-brings-mobile-build-to-tokyo-game-show" },
        { source: "3DM 游戏网（海外媒体／モバイル版の予約受付開始を報道）", url: "https://www.3dmgame.com/news/202609/3954465.html" },
        { source: "Quest Board.JP（Switch 版 10-22／Steam・モバイル版 10-23 配信・Ver.1.0.4 の内容）", url: "https://quest-board.jp/en/quests/one-piece-2" },
        { source: "4Gamer.net（カイロソフト開発の経営シムとしての内容紹介）", url: "https://www.4gamer.net/games/010/G101093/20261022005/" }
      ],
      videos: [
        { label: "官方特设站（アナウンスメントトレーラー・预约入口）", platform: "官方站", url: "https://op-restaurant.bn-ent.net" },
        { label: "ONE PIECE.com 官方报道（内嵌预告影像）", platform: "官方", url: "https://one-piece.com/news/80028/index.html" },
        { label: "開羅遊戲 官方作品页（玩法截图与平台信息）", platform: "官方站", url: "https://kairosoft.net/game/appli/op_restaurant.html" }
      ],
      hype: {
        score: 76,
        signals: [
          "《ONE PIECE》与开罗游戏首次合作，经 Nintendo Direct 首发公开",
          "收录 400 名以上角色、200 种以上家具，素材量为系列授权经营作之最",
          "TGS2026 设餐厅主题展台并提供 20 分钟试玩，预约赠「満足ランチトート」"
        ]
      },
      tags: ["IP授权", "手游", "经营模拟", "跨平台", "TGS2026"],
      caution: "モバイル版の予約受付開始（2026-09-24）は海外（中国語圏）メディアが報じたバンダイナムコエンターテインメントの発表にもとづくもので、同日時点で日本語の公式サイトでは当該告知を確認できていない。日本語の公式告知を確認でき次第、記載を更新する",
      mobile: {
        status: "正式サービス中（2026-10-23 配信開始）",
        os: ["iOS", "Android"],
        monetization: "買い切り（モバイル版 2,000 円。追加課金の記載なし）",
        payment: [],
        preReg: { open: false, since: "2026-09-24（iOS／Android 版の予約受付を開始）", reward: "買い切りのため事前登録ではなく予約受付。予約特典の内容は未発表（パッケージ版は数量限定でキャラクター 100 体オリジナルシール、超特装版にルフィのぬいぐるみ等を同梱）" },
        developer: "カイロソフト（株式会社カイロソフト）",
        publisher: "バンダイナムコエンターテインメント",
        region: "日本（日本語・英語・簡体字・繁体字ほか計 12 言語に対応）",
        distribution: "App Store / Google Play／Nintendo Switch 2／Nintendo Switch／Steam",
        ipSource: "『ONE PIECE』（尾田栄一郎／集英社）",
        series: "『ONE PIECE』家庭用ゲームシリーズ最新作。カイロソフトとの初コラボ",
        features: [
          "海上レストラン「バラティエ 2 号店」の経営シミュレーション",
          "サンジと一緒に料理を開発、主菜／副菜／デザート／ドリンクを組み合わせてセットメニュー化",
          "悪魔の実の能力を活かした特別料理が登場",
          "200 種類以上の家具・建築物・インテリアを自由配置、常連客イベントあり",
          "総勢 400 以上のキャラクターが来店（四皇・海軍・革命軍なども含む）",
        ],
        synopsis: "『ONE PIECE』の世界で海上レストランを経営する経営シミュレーション。物語の起点である海上レストラン「バラティエ」の 2 号店を舞台に、麦わらの一味と協力して「この海で一番のレストラン」を目指す。冒険で新素材を入手するとレシピが拡張し、招待したキャラクターが内装を気に入れば常連客になってくれる。原作でも重要だった「食」に焦点を当てた、シリーズ初の本格経営シミュレーション。",
        cast: "未発表（原作アニメに準拠）"
      }
    },

    {
      id: "haikyu-all-challengers",
      kv: "assets/kv/haikyu-all-challengers.jpg",
      kvSrc: "公式サイト",
      company: "TOHO Games",
      companyJp: "TOHO Games（東宝株式会社／開発・運営：G2 Studios）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-20（App Store／Google Play での事前登録開始、メインビジュアルと公式 PV の公開、公式サイトのリニューアル）",
      capturedAt: "2026-10-21",
      title: { jp: "ハイキュー!! ALL Challengers", cn: "排球少年!! ALL Challengers", en: "Haikyu!! ALL Challengers" },
      genre: "育成シミュレーション",
      platforms: ["iOS", "Android"],
      release: "未定",
      releasePrecision: "未定",
      summary: "东宝旗下游戏品牌 TOHO Games 企划・制作・发行，G2 Studios 开发运营的《排球少年!!》首款正统养成手游。主打「只属于自己的、以顶点为目标的故事」——球员的培养方针完全交由玩家决定：观察每位球员的数值属性、判断成长方向、安排训练菜单，再用亲手培养的选手编组出理想球队参赛。收录全新绘制的 2D 动态立绘与插画，并由动画原班声优录制专属新语音。采用竖屏单手操作。2026-03-23 发表并同步开启事前登录（官方 SNS 或 TOHO-ONE 平台，通过 TOHO-ONE 注册可获追加特典）。",
      highlight: "【2026-10-20 ストア事前登録開始】TOHO Games が App Store／Google Play での事前登録を開始し、メインビジュアルと公式 PV を公開、公式サイトもリニューアルオープンした。　选择「养成模拟」而非动作玩法，是《排球少年!!》手游系列第一次把教练视角做成核心循环。",
      news: [
        { source: "gamebiz（ストア事前登録開始・メインビジュアル・公式 PV・公式サイト更新）", url: "https://gamebiz.jp/news/434399" },
        { source: "4Gamer.net（App Store／Google Play での事前登録開始と PV 公開）", url: "https://www.4gamer.net/games/992/G099243/20261020009/" },
        { source: "QooApp 新闻（发表内容与事前登录方式）", url: "https://news.qoo-app.com/post/432673" },
        { source: "Ludens Media（官方链接与宣传影片汇总）", url: "https://www.ludens.com.tw/haikyu-all-challengers-pre-registration-start-2026" },
        { source: "GameHaunt（事前登录奖励与玩法定位分析）", url: "https://gamehaunt.com/haikyu-all-challengers-revealed-for-mobile-game-pre-registration-launches-in-japan" },
        { source: "gamebiz（发表报道）", url: "https://gamebiz.jp/news/423012" }
      ],
      videos: [
        { label: "官方站", platform: "官方站", url: "https://haikyu-allchallengers.jp/" },
        { label: "官方宣传影片（PV）", platform: "YouTube", url: "https://www.youtube.com/watch?v=p1yZgQSHRkE" },
        { label: "官方 X（公式アカウント・最新情報）", platform: "X", url: "https://x.com/haikyu_ALLC" },
        { label: "App Store ストアページ（事前登録）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6760275408" },
        { label: "TOHO-ONE 事前登录活动页（追加特典说明）", platform: "官方活动页", url: "https://www.toho-one.com/campaigns/2026/PR07001" }
      ],
      hype: {
        score: 74,
        signals: [
          "《排球少年!!》首款正统养成手游，原作漫画累计发行 7,500 万部以上",
          "2024 年剧场版《垃圾场的决战》全球票房 200 亿日元，IP 热度处于高位",
          "动画原班声优录制专属新语音，并采用全新绘制的 2D 动态演出"
        ]
      },
      tags: ["IP授权", "手游", "养成模拟", "事前登录中", "东宝"],
      mobile: {
        status: "事前登録受付中（配信日未定）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり／ガチャ要素あり）",
        preReg: {
          open: true,
          since: "2026-03-23",
          reward: "事前登録人数に応じてゲーム内アイテムを配布。公式 SNS フォローまたは TOHO-ONE での登録が対象で、TOHO-ONE 経由は一般報酬に加えて追加特典あり。ガチャチケット配布に加え、Amazon ギフトコード等の抽選企画も実施。2026-10-20 からは App Store／Google Play のストアページからも登録できる"
        },
        developer: "G2 Studios",
        publisher: "TOHO Games（東宝株式会社）",
        region: "日本（海外配信は未発表）",
        distribution: "App Store / Google Play",
        ipSource: "『ハイキュー!!』（古舘春一／集英社）",
        series: "アニメ『ハイキュー!!』初の正統育成ゲーム。過去作に『ハイキュー!! Touch the Dream』『ハイキュー!! Fly High』",
        features: [
          "選手の育成方針をプレイヤーが完全に主導、練習メニューを組んで能力値を伸ばす",
          "育成した選手で自分だけのチームを編成し、大会で「頂点」を目指す",
          "新規描き下ろしの 2D アニメーション・イラストを収録",
          "アニメ本編キャストによる新規録り下ろしボイス",
          "縦画面・片手操作に最適化された UI。App Store／Google Play と TOHO-ONE の両方から事前登録できる"
        ],
        synopsis: "アニメ『ハイキュー!!』を題材に、プレイヤーが監督となって選手を育てる育成シミュレーション。日々の練習でどの能力を伸ばすか、いつ休ませるかといった判断を積み重ね、自分だけの理想のチームを作り上げていく。試合に勝ち続け、バレー界の「頂点」を目指すのが目標。過去作のようなアクション操作ではなく、戦略と育成に重心を置いた設計が特徴。",
        cast: "日向翔陽・影山飛雄ほか、アニメ本編の主要キャストが新規収録"
      }
    },

    {
      id: "bleach-mirrors-high",
      kv: "assets/kv/bleach-mirrors-high.jpg",
      kvSrc: "公式サイト",
      company: "Bandai Namco Entertainment",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-10-28（サービス開始・新隊士 10 名と藍染惣右介を解禁）",
      capturedAt: "2026-10-28",
      title: { jp: "BLEACH Mirrors High", cn: "BLEACH Mirrors High", en: "BLEACH Mirrors High" },
      genre: "カードベース アクション RPG（3v3）",
      platforms: ["iOS", "Android"],
      release: "2026-10-28（配信開始済み）",
      releasePrecision: "已发售",
      summary: "万代南梦宫发行的《BLEACH》改编卡牌动作 RPG。故事接在「千年血战篇」之后，玩家以护廷十三队一员、可自订外貌的新人死神身份展开；久保带人参与企划概念与角色设计，双主角 Shirin Migishima、Shirane Sanari 及其他原创队士均由他绘制。战斗为 3 人编队、以卡牌输入触发战术交锋，可串联 Chain／Link Attack，并以「SOUL DRIVE」扭转战局。2026-07 完成 CBT，TGS2026 提供试玩，事前登录于 10-21 突破全球 100 万件。2026-10-28 已正式开服：10-27 19:00 的「SPECIAL BROADCAST」追加解禁久保带人设计的 10 名新人队士（星村くおん・賀地丸イブキ・頑寺美寿輝・曽巴地大角・牛腸験・酒奈倉かぬ花・銀座清士郎・蘆部八龍太・似村たすく・助永戦），加上主角 2 名与既发表 3 名，原创队士共 15 名；开服后首个卡池实装［天に立つ］藍染惣右介（登场期至 2026-11-24 14:59 预定），OP 动画由 PIERROT FILMS 制作、主题曲「CRITICAL」由水槽作词作曲并与山田貴洋共同编曲。开服奖励按 100 万件事前登录档位发放：Mirror Gems 9,000 个（约 30 抽）、★3［死神代行］黒崎一護、★3［十三番隊副隊長］朽木ルキア、★3 以上确定召唤券 5 张。",
      highlight: "【10-28 サービス開始】バンダイナムコエンターテインメントが『BLEACH Mirrors High』を 2026-10-28 に配信開始した。前夜 19:00 の SPECIAL BROADCAST で久保帯人デザインの新人隊士 10 名を追加解禁し、配信後最初のガシャに［天に立つ］藍染惣右介を実装（登場は開始後〜2026-11-24 14:59 予定）。OP アニメは PIERROT FILMS 制作、主題歌「CRITICAL」は水槽＋山田貴洋。　【配信時キャラ 18 体公開 10/23】公式サイトの「Release Character Lineup」で、原作 13 名＋久保帯人デザインのオリジナル 5 名＝計 18 名の配信時実装が確定していた。　【事前登録 100 万件突破 10/21】世界 100 万件突破を受け、配信時配布が 9,000 ミラージェム（30 連相当）／★3 一護／★3 ルキア／★3 以上確定チケット 5 枚に増額された。　久保帯人が制作協力・概念・キャラクターデザインで参画し、オリジナル隊士を描き下ろし——原作サイドの深い関与が最大の差別化点。",
      news: [
        { source: "ファミ通.com（バンダイナムコ公式リリース：10-28 サービス開始・新人隊士 10 名・藍染惣右介・OP アニメ／主題歌）", url: "https://www.famitsu.com/article/202610/92097" },
        { source: "Gematsu（BLEACH Mirrors High launches October 28：配信日・配信時実装の概要）", url: "https://www.gematsu.com/2026/10/bleach-mirrors-high-launches-october-28" },
        { source: "BLEACH Mirrors High 公式サイト", url: "https://bleach-mh.bn-ent.net/" },
        { source: "Anime News Network（バンダイナムコ公式プレスリリース：事前登録 100 万件突破と達成特典の増額）", url: "https://www.animenewsnetwork.com/press-release/2026-10-21/bleach-mirrors-high-pre-registration-campaign-reaches-1-million-worldwide-in-under-2-months-new-/.242996" },
        { source: "Final Weapon（100 万件突破の報道・特典内容・2026 年内配信）", url: "https://finalweapon.net/2026/10/21/bleach-mirrors-high-1-million-pre-registrations-new-rewards" },
        { source: "4Gamer.net（SPECIAL BROADCAST 10/27 19:00 配信の告知・出演者）", url: "https://www.4gamer.net/games/970/G097078/20261013046/" },
        { source: "Anime News Network（バンダイナムコ公式プレスリリース：事前登録 70 万件突破）", url: "https://www.animenewsnetwork.com/press-release/2026-10-11/bleach-mirrors-high-pre-registration-campaign-surpasses-700000-worldwide-unlocking-3-star-soul-/.242670" },
        { source: "Enduins（2026 年上线确认与原创角色）", url: "https://www.enduins.com/news/bandai-namco-confirms-2026-mobile-launch-for-bleach-mirrors-high" },
        { source: "Quest Board.JP（官方 X 公告与 TGS2026 试玩）", url: "https://quest-board.jp/en/quests/bleach-mirrors-high/" },
        { source: "iGMBUY（系统机制与自定义要素详解）", url: "https://www.igmbuy.com/en/news/357.html" },
        { source: "Overcentral（CBT 结束与最新主视觉公开）", url: "https://overcentral.com/en/bleach-mirrors-high-mobile-launch-79157/" },
      { source: "GameForce Mobile（TGS2026 試遊と主展台での扱い）", url: "https://www.gameforcemobile.com/news/5035-bleach-mirrors-high-gets-playable-tokyo-game-show-demonstration" },
        { source: "BLEACH Mirrors High 公式サイト（2026-10-23「Release Character Lineup」：配信時実装キャラクターの公開）", url: "https://bleach-mh.bn-ent.net/en/news/36512" },
        { source: "Final Weapon（配信時キャラ 18 名＝原作 13＋オリジナル 5 の内訳、必殺技名と 3★ 絵柄）", url: "https://finalweapon.net/2026/10/23/bleach-mirrors-high-launch-characters-roster" },
      ],
      videos: [
        { label: "オープニングアニメ（PIERROT FILMS 制作／主題歌 CRITICAL）", platform: "YouTube", url: "https://youtu.be/Ev0FRl7IRkU" },
        { label: "SPECIAL BROADCAST アーカイブ（2026-10-27 19:00 配信）", platform: "YouTube", url: "https://youtu.be/sbQasjPEwII" },
        { label: "官方站（英文版・预告影像与最新主视觉）", platform: "官方站", url: "https://bleach-mh.bn-ent.net/en" },
        { label: "官方 X（バンダイナムコ公式発表・最新情報）", platform: "X", url: "https://x.com/BLEACH_mh" },
        { label: "Pocket-Codes（App Store / Google Play 上架与配信日情报）", platform: "媒体", url: "https://pocket-codes.com/?p=86572" }
      ],
      hype: {
        score: 86,
        signals: [
          "2026-10-28 にサービス開始。事前登録は世界 100 万件を突破し、配信後最初のガシャに藍染惣右介を配置",
          "原作久保帯人が制作協力・概念・キャラクターデザインで参画、オリジナル両主人公を描き下ろし",
          "2026-07 の CBT を経て 2026-08-27 に年内配信を公式 X で告知",
          "TGS2026 で試遊出展、「千年血戦篇後」というシリーズファン直撃の設定",
          "2026-10-21 に事前登録 100 万件突破をバンダイナムコが公式発表、ローンチ特典を 30 連相当へ増額"
        ]
      },
      tags: ["IP授权", "手游", "卡片战斗", "配信中", "TGS2026"],
      caution: "2026-10-28 に配信開始済み。配信開始時刻とサーバ稼働は各社報道ベースで、実機での接続確認は未実施。App Store が表示していた 2026-11-28 は配信開始により解消。",
      mobile: {
        status: "正式サービス中（2026-10-28 配信開始）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり。ヘビーユーザー向けの追加バトルパス販売があると報道）",
        preReg: {
          open: false,
          since: "2026-08〜2026-10-27（配信開始に伴い受付終了）",
          reward: "100 万件突破分を配信時に全員配布：ミラージェム 9,000 個（ガチャ 30 連相当）／★3［死神代行］黒崎一護／★3［十三番隊副隊長］朽木ルキア／★3 以上確定召喚チケット 5 枚"
        },
        developer: "未発表（バンダイナムコエンターテインメント発行）",
        publisher: "バンダイナムコエンターテインメント",
        region: "グローバル（日本・海外同時展開を予定）",
        distribution: "App Store / Google Play（2026-10-28 より配信開始）",
        ipSource: "『BLEACH』（久保帯人／集英社）",
        series: "アニメ『BLEACH 千年血戦篇』の後日譚。2025-12-21 にプロジェクト発表、2026-07 に CBT 実施、2026-10-11 に事前登録 70 万件、2026-10-21 に 100 万件突破",
        features: [
          "アバターカスタマイズで自分だけの死神（外見）を作成",
          "斬魄刀カスタマイズ——鍔・刀身・鞘を組み合わせて固有の斬魄刀を作る",
          "3 人編成のチーム戦、カード入力で発動する戦術バトル",
          "Chain／Link Attack で味方のスキルを繋げて連続攻撃",
          "戦局を覆す「SOUL DRIVE」連携システム",
          "久保帯人によるオリジナルキャラクターと、千年血戦篇後の新規ストーリー",
          "高品質な 3D アニメ調ビジュアル"
        ],
        synopsis: "『BLEACH』千年血戦篇の後の物語を描く完全新作ストーリー。プレイヤーは護廷十三隊の一員として、自らが育てる新人死神となり、崩れた世界の秩序の中で新たな敵と向き合う。一護・ルキア・白哉といったおなじみのキャラクターと共闘しつつ、久保帯人がデザインした新たな死神たちと出会い、尸魂界の新たな局面に立ち会う。",
        cast: "オリジナルキャラクター：Shirin Migishima／Shirane Sanari／Naru Jurinna／Giro Hando／Maiko Tokishima（久保帯人デザイン）。原作キャラクターはアニメ本編キャスト"
      }
    },

    /* ---------- 2026-09-16 09:00 場の増分（09-15 前後の日媒消息） ----------
     * 新規 5 件：灼眼のシャナ ブレイズエッジ（手游）／朧村正怪奇譚・呪術廻戦 RUMBLE: SURVIVATON・
     *            Another Eden Begins・ACE COMBAT 8（主机・PC）
     * 更新 1 件：patlabor-the-case-files（PS5 版アーリーアクセス開始）
     * スキップ：グローバル配信元が中国資本の音楽リズムゲーム → 中資レッドライン */

    {
      id: "shakugan-no-shana-blaze-edge",
      kv: "assets/kv/shakugan-no-shana-blaze-edge.jpg",
      kvSrc: "haveagood-holiday.com",
      company: "CTW Inc.",
      companyJp: "CTW株式会社（G123）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-14（正式サービス開始）",
      capturedAt: "2026-09-16",
      title: { jp: "灼眼のシャナ ブレイズエッジ", cn: "灼眼的夏娜 Blaze Edge", en: "Shakugan no Shana: Blaze Edge" },
      genre: "放置型 RPG（アイドル RPG）",
      platforms: ["iOS", "Android", "PC（ブラウザ）"],
      release: "2026-09-14",
      releasePrecision: "日",
      summary: "CTW 在自家免下载游戏平台 G123 上推出的《灼眼のシャナ》IP 授权手游，2026-09-14 正式开服。玩家培养主角夏娜，在动画与小说中未曾出现的原创舞台「影之世界」中探索，靠升级战斗中获得的装备、习得「神器」与「自在法」（技能）、招募伙伴来强化队伍。系列中出现过的强敌在本作里可直接编成己方战力。采用放置型循环，短时间登录也能推进育成，且不需要下载与注册会员，智能手机／平板／PC 浏览器打开即玩。支持日语、英语、繁体中文、韩语四语同步，事前登录奖励为 SSR「平井ゆかり」。",
      highlight: "以「按自己的方式培养夏娜」为核心的放置型 RPG；动画与原作里的强敌能直接编入己方阵容，是给系列 20 年粉丝的核心卖点。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android", "PC（ブラウザ）"],
        monetization: "基本無料（ゲーム内アイテム課金あり）",
        preReg: { open: false, since: "2026-09-11 〜 2026-09-14（サービス開始前まで受付）", reward: "事前登録者全員に SSR「平井ゆかり」をサービス開始時に配布（現在は受付終了）" },
        developer: "CTW株式会社",
        publisher: "CTW株式会社（G123）",
        region: "日本／グローバル（日本語・英語・繁体字中国語・韓国語の 4 言語で同時展開）",
        distribution: "ブラウザ配信（G123。スマートフォン・タブレット・PC の Web ブラウザから、ダウンロード・会員登録不要）",
        payment: [],
        launch: "2026-09-14",
        ipSource: "『灼眼のシャナ』（著：高橋弥七郎／イラスト：いとうのいぢ／電撃文庫）。テレビアニメ放送 20 周年記念作品",
        series: "原作は全 22 巻＋短編集、TV アニメは 2005／2007／2011 年の 3 期に加え劇場版・OVA も展開。家庭用・携帯機でも複数ゲーム化されており、本作は G123 のアニメ IP ブラウザゲーム群に連なる 1 作",
        features: [
          "放置型システム：ログインしていない間もキャラクターの育成と強化が進む",
          "アニメ・原作で敵として登場した強敵を、影の世界では仲間として編成できる",
          "「神器」と「自在法」（スキル）を集めてキャラクターを強化",
          "アニメ・原作にない新規舞台「影の世界」をめぐるゲームオリジナルストーリー",
          "スマートフォン・タブレット・PC のブラウザから、インストール不要で即プレイ",
          "日本語・英語・繁体字中国語・韓国語の 4 言語対応"
        ],
        synopsis: "高橋弥七郎のライトノベル『灼眼のシャナ』を題材にした放置型 RPG。プレイヤーは特別な力を持つ主人公シャナを育てながら、アニメや原作には描かれなかった新たな舞台「影の世界」を探索する。紅世の徒とフレイムヘイズの戦いという原作の軸を踏襲しつつ、影の世界に潜む新たな脅威に立ち向かう物語が描かれる。",
        cast: "シャナ（CV：釘宮理恵／アニメ版より続投）。坂井悠二、ヘカテーほか、原作・アニメに登場したキャラクターが 20 名以上参戦"
      },
      news: [
        { source: "Holiday Travel（正式サービス開始の案内・公式リンク）", url: "https://haveagood-holiday.com/zh-CN/articles/shakugan-no-shana-blaze-edge-official-launch" },
        { source: "GameHaunt（G123 での正式リリース報道）", url: "https://gamehaunt.com/shakugan-no-shana-blaze-edge-launches-on-g123" },
        { source: "PerEXP（Anime News Network の配信日報道の整理）", url: "https://perexpteamworks.com/en/shakugan-no-shana-blaze-edge" }
      ],
      videos: [
        { label: "公式ゲームページ（G123・ブラウザで即プレイ）", platform: "官方站", url: "https://s.g123.jp/k5psunah" },
        { label: "正式リリース報道（ローンチトレーラーを内蔵）", platform: "媒体", url: "https://gamehaunt.com/shakugan-no-shana-blaze-edge-launches-on-g123" }
      ],
      hype: {
        score: 50,
        signals: [
          "テレビアニメ放送 20 周年という節目のタイミングでのリリース",
          "日本語・英語・繁体字中国語・韓国語の 4 言語で同時展開",
          "G123 の放置型フォーマットはアニメ IP 層に安定した需要があり、ダウンロード不要で入口が広い"
        ]
      },
      tags: ["IP授权", "手游", "放置RPG", "ブラウザ配信", "正式サービス中", "20周年"]
    },
    {
      id: "oboromuramasa-kaikitan",
      kv: "assets/kv/oboromuramasa-kaikitan.jpg",
      kvSrc: "公式サイト",
      company: "Marvelous",
      companyJp: "株式会社マーベラス（開発：ヴァニラウェア）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 ハピネット展台 6 号館 N04 に出品）",
      capturedAt: "2026-09-17",
      title: { jp: "朧村正怪奇譚", cn: "胧村正怪奇谭", en: "Muramasa: Revenant Blades" },
      genre: "絢爛絵巻和風アクション RPG",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PC (Steam)"],
      release: "2027-02-04（Steam 版は 2027-02-05）",
      releasePrecision: "日",
      summary: "2009 年 Wii《胧村正》与 2013 年 PS Vita 版 DLC《元禄怪奇谭》合为一部的高画质重制版，2026-09-10 正式定档 2027-02-04。原班人马再集结：原作神谷盛治、导演中西渉、音响制作崎元仁、制作人塩田誠。最核心的改动是把「奥義」从「每把刀固定」改为「修得后可自由换装」——地上与空中各 3 个槽位，配方向键切换，用得多还能提升练度强化性能。另收录保留 PS Vita 版手感只提升画质的「经典模式」，以及画卷、图录、回想等鉴赏要素。本作是 Vanillaware 作品首次登陆 Steam。",
      highlight: "【TGS2026 9/17】ハピネット 展位（6 号馆 N04）展出，与《Another Eden Begins》《ARTIS IMPACT》等同台。　十七年后的重制，改的不是画面而是「奥義」的自由度；同时是 Vanillaware 首次登上 Steam。",
      console: {
        status: "2027年2月4日発売予定（Steam 版は 2月5日配信予定）。予約受付中",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PC（Steam）"],
        monetization: "通常版（パッケージ／ダウンロード）6,578 円（税込）／限定特装版 8,778 円（税込）／Digital Deluxe Edition 7,678 円（税込）。北米は通常版 49.99 ドル（Switch 2 版 59.99 ドル）、限定版 89.99／99.99 ドル",
        developer: "ヴァニラウェア",
        publisher: "マーベラス（Steam 版は Marvelous USA、アジア版は Game Source Entertainment）",
        region: "日本／北米・欧州・アジア（字幕：日本語・英語・繁体字・簡体字・韓国語・仏・独・西・伊・ポルトガル語・ロシア語、音声：日本語／英語）",
        distribution: "パッケージ版・ダウンロード版（Switch 2 のパッケージはゲームカード）",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam", "全国のゲーム取扱店"],
        preOrder: { open: true, since: "2026-09-10（発売日発表と同時に順次受付開始）", reward: "アジア版の予約特典は「朧村正怪奇譚 典蔵色紙」1 枚。限定特装版は特製外箱と特製美術集『朧村正怪奇譚 麗画撰集』を同梱。限定特装版の予約締切は 10月29日、アジア版の予約期間は 12月2日まで。公式 X では 9月10日〜9月24日にフォロー＆リポスト企画を実施し、抽選で 6 名に「オリジナル掛け軸」が当たる" },
        features: [
          "PS Vita 版『朧村正』と DLC『元禄怪奇譚』を 1 本に統合し、グラフィックを高解像度化",
          "奥義が「刀ごとの固定」から「修得して自由に差し替え」へ変更。地上 3 スロット／空中 3 スロットに登録し、方向キーで使い分ける",
          "奥義を使い込むと練度が上がり、性能が強化される",
          "PS Vita 版のゲームシステムと操作感をそのままに高画質化した「クラシックモード」を収録",
          "絵巻・図録・回想といった鑑賞要素に加え、温泉・食事処・釣り・駕籠かきなどの寄り道コンテンツを収録",
          "境遇も目的も異なる 6 人の主人公の物語を、好きな順番で進められる"
        ],
        synopsis: "妖怪が跋扈する元禄時代の日本を舞台に、六人の主人公がそれぞれの物語を紡ぐ和風アクション RPG。妖刀村正に魅入られた者、主君の仇を討とうとする者、愛に苦しむ者——六編はそれぞれ独立し、遊ぶ順番はプレイヤーに委ねられている。刀による連撃に「受け流し」「はじき返し」、そして奥義を組み合わせ、魑魅魍魎が横行する世界を戦い抜く。",
        ipSource: "『朧村正』『元禄怪奇譚』（2009／2013 マーベラス、開発ヴァニラウェア）",
        series: "オリジナルクリエイターの神谷盛治、ディレクター中西渉、サウンドプロデューサー崎元仁、プロデューサー塩田誠が再集結。ヴァニラウェア作品として初の Steam 展開であり、同スタジオは『十三機兵防衛圏』『ユニコーンオーバーロード』を手がけている"
      },
      news: [
        { source: "AppBank（発売日決定・最新映像公開）", url: "https://www.appbank.net/2026/09/14/game/3102865.php" },
        { source: "Game Source Entertainment アジア版 公式ニュース（予約特典・限定特装版）", url: "https://asia.gamesource-ent.com/news/detail/1311/" },
        { source: "Yomimono（4Gamer／Automaton／Game Spark ほか報道の整理）", url: "https://www.yomimono.id/oboromuramasa-kaikitan-sets-february-4-2027-release" }
      ],
      videos: [
        { label: "公式サイト（最新映像『朧村正怪奇譚 朧流秘伝』を掲載）", platform: "官方站", url: "https://oboromuramasakaikitan.marv.jp/" },
        { label: "発売日決定の報道（新映像の内容を解説）", platform: "媒体", url: "https://www.appbank.net/2026/09/14/game/3102865.php" },
        { label: "実機映像まとめ報道（約 12 分のゲームプレイ）", platform: "媒体", url: "https://particle.news/story/muramasa-revenant-blades-set-for-feb-4-2027-release" }
      ],
      hype: {
        score: 68,
        signals: [
          "2009 年 Wii 版と 2013 年 PS Vita 版を統合した待望のリマスターで、シリーズとして約 14 年ぶりの再展開",
          "ヴァニラウェア作品として初の Steam 展開により、海外の同スタジオファン層を取り込める",
          "予約特典・限定特装版・アジア版の物販展開が発売日発表と同時に一斉に公表された"
        ]
      },
      tags: ["新作発表", "リマスター", "和風アクション", "定档", "ヴァニラウェア", "高画質化"]
    },
    {
      id: "jujutsu-kaisen-rumble-survivaton",
      kv: "assets/kv/jujutsu-kaisen-rumble-survivaton.jpg",
      kvSrc: "haveagood-holiday.com",
      company: "Shueisha Games",
      companyJp: "株式会社集英社ゲームズ（開発：poncle）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-19（ジャンプフェスタ2027 出展決定・TGS2026 の試遊版を再出展）",
      capturedAt: "2026-10-19",
      title: { jp: "呪術廻戦 RUMBLE: SURVIVATON", cn: "咒术回战 RUMBLE: SURVIVATON", en: "Jujutsu Kaisen Rumble: Survivaton" },
      genre: "サバイバーズロワイヤル（Survivors Royale）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2027年（具体的な日付は未発表）",
      releasePrecision: "年",
      summary: "集英社游戏品牌「SHUEISHA GAMES」自营发行、由《吸血鬼幸存者》开发方 poncle 制作的《咒术回战》衍生「幸存者大逃杀」。玩家操作原作角色扫荡咒灵、在局内升级构筑，再与对手争夺最后席位；每 100 分可发动一次「规则追加」干扰对手，等级提升时还能把其他角色的普通攻击并入自己的构筑，形成所谓「协动构筑」。上线规模为最多 8 人线上对战＋单人模式。2026 年 6 月 9 日 Nintendo Direct 首次公开，原定 2026 年内发售，本轮确认延期至 2027 年。",
      highlight: "【2026-10-19 JF2027 出展】集英社ゲームズが 12-19／20 開催のジャンプフェスタ2027（幕張メッセ）への出展を発表し、TGS2026 で好評だった試遊版を会場で再出展する。　【TGS2026 9/17】集英社ゲームズ 展位（5 号馆 05-C10）开幕日起提供全球首次公开试玩，8 名 Boss 全部可打；比赛画面在展台屏幕直播并配电竞解说，登记愿望单或试玩可获像素贴纸与纸扇套装。　用「规则追加」把 PVP 干扰做成每 100 分一次的关键抉择；延期到 2027 年后，靠「全球首次可玩」对冲负面观感。",
      console: {
        status: "2027年発売予定（具体的な日付は未発表）。2026 年内予定から延期が発表された",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC（Steam）"],
        monetization: "価格・CERO レーティングはいずれも未定（公式発表なし）",
        developer: "poncle",
        publisher: "集英社ゲームズ",
        region: "日本／世界（字幕：日本語・英語・繁体字・簡体字・韓国語・フランス語・イタリア語・ドイツ語・スペイン語・ポルトガル語（ブラジル））",
        distribution: "パッケージ版・ダウンロード版（販売形態の詳細は未発表）",
        stores: ["Steam", "Nintendo eShop", "PlayStation Store", "Microsoft Store"],
        preOrder: { open: false, since: "未開始（発売日決定後に案内予定）", reward: "未発表（公式発表なし）" },
        features: [
          "『Vampire Survivors』のループを『呪術廻戦』の世界に移植したサバイバーズロワイヤル",
          "最大 8 人のオンライン対戦。ポイント上位 2 名が 1 対 1 の決勝へ進み、勝者がその試合を取る",
          "100 ポイントごとに発動する「ルール追加」で相手の勢いを削ぐ",
          "レベルアップ時に他キャラクターの通常攻撃を自分のビルドへ組み込める「協力ビルド」",
          "ピクセルアートで描かれた 8 体のボス（禅院直哉・羂索・吉野順平・漏瑚・真人・裏梅・エソ・伏黒甚爾）",
          "ソロプレイモードを収録し、一人で攻略することも可能"
        ],
        synopsis: "プレイヤーは『呪術廻戦』のキャラクターとなって呪霊の大群と rival を同時に相手取り、なぎ倒しながら強くなって最後まで生き残ることを目指す。原作の「死滅回游」と呪術高専をモチーフに、Vampire Survivors の手触りをそのまま持ち込んだ設計で、試合中に自分だけの攻撃ビルドを組み上げる点が中心にある。",
        ipSource: "『呪術廻戦』（芥見下々／集英社）。原作は全世界累計発行部数 1 億 5,000 万部以上",
        series: "集英社ゲームズが展開するゲームブランドの 1 つ。開発は『Vampire Survivors』の poncle（創業者 Luca Galante）。2026 年 6 月 9 日の Nintendo Direct で初公開され、当初は 2026 年内発売予定だった"
      },
      news: [
        { source: "Wasabi POP（集英社ゲームズのジャンプフェスタ2027 出展発表／4Gamer 報道の整理）", url: "https://wasabipop.com/article/shueisha-games-jump-festa-2027-hoshin-engi-jujutsu-kaisen" },
        { source: "Holiday Travel（延期発表と TGS2026 試遊の詳細・公式発表ベース）", url: "https://haveagood-holiday.com/en/articles/jujutsu-kaisen-rumble-survivaton-delayed-2027" },
        { source: "Wasabi POP（延期の経緯と第 2 弾トレーラー解説）", url: "https://wasabipop.com/article/jujutsu-kaisen-rumble-survivaton-delayed-2027-tgs-playtest" },
        { source: "Shorty News（延期報道・プラットフォーム情報）", url: "https://shorty-news.com/tech/jujutsu-kaisen-rumble-delay" }
      ],
      videos: [
        { label: "公式サイト（第 2 弾トレーラーと TGS2026 試遊情報）", platform: "官方站", url: "https://jjkrsurvivaton.shueisha-games.com/" },
        { label: "公式 X（@JJKRS_JP・公式発表に明記）", platform: "X", url: "https://x.com/JJKRS_JP" }
      ],
      hype: {
        score: 76,
        signals: [
          "原作は全世界累計 1 億 5,000 万部以上、TV アニメ第 3 期「死滅回游」も進行中で IP の勢いが高い",
          "『Vampire Survivors』の開発元 poncle が手がけることで、ローグライト既存層からの関心が大きい",
          "TGS2026（9月17〜21日）で世界初の一般試遊を実施し、8 体のボスすべてを体験できる",
          "ファミ通読者期待榜に名前が出るシリーズだが、今回の延期で 2027 年に持ち越しとなった",
          "TGS2026 の集英社ゲームズ展台で世界初の一般試遊を実施し、会場では試合を大型スクリーンで実況する構成が組まれている"
        ]
      },
      tags: ["新作発表", "延期", "IP授权", "ローグライト", "TGS2026", "集英社ゲームズ"]
    },
    {
      id: "another-eden-begins",
      kv: "assets/kv/another-eden-begins.jpg",
      kvSrc: "cgmagonline.com",
      company: "Wright Flyer Studios",
      companyJp: "株式会社ライトフライヤースタジオ（開発協力：Studio Prisma）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 ハピネット展台 6 号館 N04 に出品）",
      capturedAt: "2026-09-17",
      title: { jp: "Another Eden Begins", cn: "另一个伊甸 起源", en: "Another Eden Begins" },
      genre: "買い切り JRPG（タイムトラベル RPG）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PC (Steam)"],
      release: "2026-09-16（PC・Switch 発売済み／パッケージ版は 2027 年予定）",
      releasePrecision: "已发售",
      summary: "把自家手游《另一个伊甸 超越时空的猫》主线第一部彻底重做为买断制 JRPG，2026-09-17 登陆 Switch 2 / Switch / PC（Steam）。最关键的变化是抽卡与内购被完全废除——18 名伙伴改为随剧情推进、完成专属任务、提升亲密度逐步集齐，每人都追加了加入剧情与亲密度任务。战斗保留回合制指令与 Another Force，并新增以技能衔接为核心的连锁系统；场景改为可自由移动的 3D 空间，遇敌从随机遭遇改为地图上的符号遭遇，玩家可自行决定迎战或绕开。为完成这些改动，开发团队放弃原来的 Cocos2d-x，改用 Unity 重写了系统。剧本由曾参与《时空之轮》《异度装甲》的加藤正人领衔。",
      highlight: "【TGS2026 9/17】ハピネット 展位（6 号馆 N04）展出，是发售当周的首个线下露出。　手游改编做出反向选择：不保留抽卡，直接把「抽卡」换成剧情解锁的 18 人固定阵容，并为此换引擎重写。",
      console: {
        status: "2026年9月17日デジタル配信予定（パッケージ版は 2027 年予定）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PC（Steam）"],
        monetization: "買い切り（北米 MSRP 39.99 ドル）。ガチャ・マイクロトランザクションは完全に廃止",
        developer: "ライトフライヤースタジオ／Studio Prisma",
        publisher: "ライトフライヤースタジオ（北米パッケージ版は Aksys Games）",
        region: "日本／世界（Steam 版の体験版は既定で日本語起動、設定から英語に切替可能。主要ストーリーには英語のフルボイスを収録）",
        distribution: "ダウンロード版（Steam／Nintendo eShop）。パッケージ版は 2027 年に北米で Aksys Games より発売予定",
        stores: ["Steam", "Nintendo eShop"],
        preOrder: { open: false, since: "2026-09-03（体験版配信開始。製品版へのセーブ引き継ぎに対応）", reward: "早期購入特典としてデジタル特典（限定コスト）と、スマートフォン版『アナザーエデン 時空を超える猫』のゲーム内報酬を用意（公式発表）" },
        features: [
          "スマートフォン版『アナザーエデン 時空を超える猫』第 1 部を、家庭用向けに全面的に作り直した買い切り版",
          "ガチャとマイクロトランザクションを完全に撤廃し、仲間は物語と親密度で加入する方式に変更",
          "18 人の仲間それぞれに加入エピソードと親密度クエストを用意",
          "『クロノ・トリガー』『ゼノギアス』の加藤正人がシナリオを担当",
          "New Game+ を搭載し、選んだ道によって 10 種類以上のエンディングに分岐",
          "Cocos2d-x から Unity へエンジンを刷新し、探索を自由移動の 3D 空間に変更",
          "遇敵をシンボルエンカウント方式に変更し、戦うか避けるかを選べる",
          "主要ストーリーとキャラクター加入シーンにフルボイスを収録"
        ],
        synopsis: "バルオキー村で穏やかに暮らす少年アルドは、妹フィーネを魔獣王に奪われ、時空の裂け目に呑まれて 800 年後の未来へ飛ばされる。AD300 年の現代、AD1100 年の未来、BC20000 年の古代を巡りながら、妹の行方と世界を揺るがす陰謀を追うタイムトラベル RPG。物語は本作で完結し、終わり方を次作に委ねる形にはしないと開発が明言している。",
        ipSource: "スマートフォン向け RPG『アナザーエデン 時空を超える猫』（ライトフライヤースタジオ）の家庭用リメイク",
        series: "原作は 2017 年に配信を開始したスマートフォン RPG。本作はその第 1 部を再構築したもので、プロデューサーは平澤信之介氏。開発チームは当初「スマートフォン版をそのまま家庭用機で動かす」案を試したが、描画とコントローラー操作が両立しなかったため方針を変え、Unity で作り直したと説明している"
      },
      news: [
        { source: "Yomimono（4Gamer の実機プレイ映像報道を整理）", url: "http://yomimono.id/wasyagana-tv-walks-through-another-eden-begins-ahead-of-september-17-release" },
        { source: "CGMagazine（PC 版レビュー／開発体制・価格・発売日）", url: "https://www.cgmagonline.com/review/game/another-eden-begins-pc" },
        { source: "18183（買い切り化と発売日・特典情報）", url: "https://news.18183.com/yxxw/202609/9032448.html" }
      ],
      videos: [
        { label: "実機プレイ映像（Wasyagana TV の内容を伝える報道）", platform: "媒体", url: "http://yomimono.id/wasyagana-tv-walks-through-another-eden-begins-ahead-of-september-17-release" },
        { label: "PC 版レビュー（CGMagazine・ゲームプレイ映像付き）", platform: "媒体", url: "https://www.cgmagonline.com/review/game/another-eden-begins-pc" }
      ],
      hype: {
        score: 58,
        signals: [
          "スマートフォン版は累計 1,000 万ダウンロード超の長期 IP で、既存ファンからの期待が厚い",
          "ガチャ撤廃の買い切り JRPG 化という方針転換が海外メディアで広く取り上げられた",
          "9月17日発売で、TGS2026 の開幕と同日にあたる"
        ]
      },
      tags: ["新作発表", "買い切り", "JRPG", "リメイク", "ガチャ撤廃"]
    },
    {
      id: "ace-combat-8-wings-of-theve",
      kv: "assets/kv/ace-combat-8-wings-of-theve.jpg",
      kvSrc: "PlayStation.Blog",
      company: "Bandai Namco Entertainment",
      companyJp: "株式会社バンダイナムコエンターテインメント（開発：バンダイナムコエイセス）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-28（地域別の発売スケジュールを公開し、デラックスエディションの先行アクセスが開始）",
      capturedAt: "2026-09-29",
      title: { jp: "ACE COMBAT 8: Wings of Theve", cn: "皇牌空战 8 Wings of Theve", en: "Ace Combat 8: Wings of Theve" },
      genre: "フライトシューティング／空戦アクション",
      platforms: ["PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2026-10-02（家庭用。PC（Steam）は 10-01。デラックスエディションは 09-29 から先行アクセス）",
      releasePrecision: "日",
      summary: "系列最新作，2026-10-02 发售，数字豪华版自 09-29 起先行体验。2026-09-22 预告、09-24 晚在系列官方 YouTube 频道首映了本编序章过场动画——本作过场采用第一人称视角，并加入移动镜头与按键互动等参与机制；同期真人前传短篇《ACE COMBAT HOUR ZERO》第 3 集于 09-23 公开，以被国家封口的新闻主播为主角，由 Tamlyn Tomita 主演。09-14 通过 PlayStation.Blog 公开故事预告并确认「歼灭战」（Annihilation Battle）在任务 7 回归：限时内自行决定先打哪个目标、什么时候回补给线装弹，连锁破坏进一步加深策略性。本作同时介绍了两件超大型兵器——周长 6 公里、配备 2,000 米跑道的海上浮体「Megafloat Fatsia」，以及低轨道 500 公里、以金属棒动能打击的卫星兵器「Tonitrus Spear」。预约特典为可操作机体 F-14A Tomcat 与《ACE COMBAT ZERO: THE BELKAN WAR》移植版。",
      highlight: "【2026-09-28 発売スケジュール公開】バンダイナムコが公式 X で地域別の発売時刻表とローンチトレーラーを公開し、デラックスエディションの先行アクセスが 9月28日 23:00（BST）＝日本時間 9月29日 朝に始まった（通常版は PC（Steam）が 10月1日、家庭用が 10月2日）。海外レビューは 9/25 の解禁で Metacritic 87（PS5・52 本）——シリーズ 2 番目に高いスコアで、『ACE COMBAT 7』の 86 を上回り、PS2 の『04』の 89 に次ぐ水準に並んだ。　【2026-09-24 オープニングシネマティック公開】シリーズ公式チャンネルで本編序章のシネマティックがプレミア公開された（9/22 に予告、英語字幕版も同時公開）。あわせて実写前日譚『ACE COMBAT HOUR ZERO』Episode 3 が 9/23 に公開され、国家に口封じされたニュースキャスター役をタムリン・トミタが演じた。　【日本ゲーム大賞 9/20】フューチャー部門を受賞。　【TGS2026 9/17】バンダイナムコ 展台以本作为核心（试玩机＋限定周边＋现场预购），PlayStation 展台的 PS Plus 优先试玩 4 款亦含本作。　歼灭战回归是核心卖点：破坏顺序与补给线时机交给玩家，连锁破坏让「先打哪一个」直接影响战果。",
      console: {
        status: "2026年10月2日発売予定（デラックスエディションは 09-29 から先行アクセス開始済み）。予約受付中",
        os: ["PlayStation 5", "Xbox Series X|S", "PC（Steam）"],
        monetization: "通常版とデラックスエディションの 2 形態。デラックスエディションは 3 日間の先行アクセス（Advanced Access、9月29日開始）、コスメセット、Premium Ace Pass Plus クーポンを同梱。予約特典はプレイアブル機 F-14A Tomcat と Steam 版『ACE COMBAT ZERO THE BELKAN WAR』",
        developer: "バンダイナムコエイセス",
        publisher: "バンダイナムコエンターテインメント",
        region: "日本／世界",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["PlayStation Store", "Microsoft Store", "Steam", "全国のゲーム取扱店"],
        preOrder: { open: true, since: "2026-09（予約受付中）", reward: "F-14A Tomcat が使用可能になるプレオーダー特典、および Steam 版『ACE COMBAT ZERO THE BELKAN WAR』の無料付属。デラックスエディションは 9月29日からの先行アクセス付き" },
        features: [
          "シリーズおなじみの殲滅戦（Annihilation Battle）がミッション 7 で復活",
          "制限時間内に、どの敵をどの順で潰すか、いつ補給線（リターンライン）へ戻るかを自分で決める自由度",
          "燃料タンクなどに着弾させると周囲の建造物を巻き込む連鎖破壊が発生",
          "6 キロに及ぶ海上メガフロート「ファッツィア」と、低軌道 500 キロの衛星兵器「トニトルス・スピア」",
          "マルチプレイコンテンツ「Ace Combat Online」を収録",
          "プロデューサーは下元学氏。世界観を補完する前日譚シリーズの展開も告知されている"
        ],
        synopsis: "共和国ソトアによる中央ユージア連邦への奇襲侵攻から物語が始まる。連邦艦隊は壊滅し、首都テーヴは占領される。海上で漂流していた若いパイロットは老朽空母エンデュランスに救助され、伝説のエースにちなんだコールサイン「ウィングス・オブ・テーヴ」を与えられる——だがその無敵のエースは、士気を上げるために軍上層部がでっち上げた架空の存在だった。",
        ipSource: "『ACE COMBAT』シリーズ（バンダイナムコエンターテインメント）のナンバリング最新作",
        series: "ナンバリング第 8 作。発売に先立ち、ストーリートレーラー・本編序章シネマティック・前日譚実写短編が順次公開されている段階"
      },
      news: [
        { source: "PlayStation.Blog（公式発表：殲滅戦モードとストーリートレーラー）", url: "https://blog.playstation.com/2026/09/14/ace-combat-8-wings-of-theve-annihilation-battle-mode-confirmed-story-trailer-revealed/" },
        { source: "游侠网（本編序章アニメを 9月24日に首映、前日譚 Episode 3 は 9月23日）", url: "https://3g.ali213.net/news/html/1042841.html" },
        { source: "Slanted Game（オープニングシネマティック公開と製品情報）", url: "https://slantedgame.com/ace-combat-8-wings-of-theve-opening-cinematic-released" },
        { source: "Game News Plus（殲滅戦と大型兵器の詳細）", url: "https://gamenewsplus.net/news/ace-combat-8-story-trailer-confirms-annihilation-battle-mode-38842" },
        { source: "GameTrader.SG（TGS2026 首次公开试玩与版本特典）", url: "https://www.gametrader.sg/blog/tag/ace-combat" }
      ],
      videos: [
        { label: "本編オープニングシネマティック公開の報道ページ（DayOne）", platform: "媒体", url: "https://playday.one/2026/09/24/ace-combat-8-wings-of-theve-opening-cinematic-trailer-released/" },
        { label: "公式ストーリートレーラー（PlayStation.Blog 内に埋め込み）", platform: "PlayStation.Blog", url: "https://blog.playstation.com/2026/09/14/ace-combat-8-wings-of-theve-annihilation-battle-mode-confirmed-story-trailer-revealed/" },
        { label: "トレーラーと殲滅戦モードの解説（VG Times）", platform: "媒体", url: "https://vgtimes.com/gaming-news/167574-ace-combat-8-wings-of-theve-gets-a-story-trailer-and-annihilation-battles-return.html" }
      ],
      hype: {
        score: 82,
        signals: [
          "ファミ通読者期待榜 9月13日号で 20 位（85 票）に入る常連シリーズ",
          "公式トレーラー・序章シネマティックの露出が大きく、海外メディアの転載も広い",
          "10月2日発売で TGS2026 の直後。デラックス版は 9月29日から先行アクセス",
          "TGS2026 のバンダイナムコ展台は本作を軸に構成され、PlayStation 展台の PS Plus 先行試遊 4 本にも選ばれている"
        ]
      },
      tags: ["新作発表", "空戦", "トレーラー", "定档"]
    },
    {
      id: "blackchannel-blaze-road",
      kv: "assets/kv/blackchannel-blaze-road.jpg",
      kvSrc: "公式サイト",
      company: "Plott",
      companyJp: "株式会社Plott（Plott Games）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-14（配信開始）",
      capturedAt: "2026-09-16",
      title: { jp: "ブラックチャンネル ブレイズロード", cn: "黑色频道 Blaze Road", en: "Black Channel: Blaze Road" },
      genre: "放置系 RPG",
      platforms: ["iOS", "Android"],
      release: "2026-09-14",
      releasePrecision: "日",
      summary: "Plott 自研自发、改编自 YouTube 动画《ブラックチャンネル》的放置型 RPG，2026-09-14 在日本 iOS／Android 上线。故事设定为神秘敌人把全世界主播的订阅数清零，主角さとし 与ブラック 一边拍视频一边夺回订阅者，是游戏原创剧情。战斗以放置＋简单点击推进，关闭游戏也会累积放置收益，攻击力与报酬会无限膨胀。可收集并培养原作中熟悉的角色，通过转蛋「契约召唤」获得能左右战局的强力「契约者」。开服纪念活动自 9/14 至 10/31，登录与任务合计最多可得 3,000 个恶魔石（相当于 30 次转蛋）。",
      highlight: "把订阅数归零当反派动机、用「拍视频夺回订阅」当主线——直接拿 YouTube 动画的产业结构当游戏剧本，是日本本土 Web 动画 IP 手游化的一次少见尝试。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり）",
        preReg: { open: false, since: "事前登録を経ずに 2026-09-14 の配信と同時にサービス開始", reward: "配信記念キャンペーン（9/14〜10/31）で、ログインボーナスとミッションを合わせてデビルストーン最大 3,000 個（通常の契約召喚 30 回分）を配布" },
        developer: "株式会社Plott",
        publisher: "株式会社Plott（Plott Games）",
        region: "日本",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        launch: "2026-09-14",
        ipSource: "YouTube アニメ『ブラックチャンネル』（作：きさいちさとし／小学館）。チャンネル登録者数 130 万人超の人気チャンネルで、本作は同作初のスマートフォンゲーム化。著作表記は「© きさいちさとし・小学館／Plott」",
        series: "Plott はこれまで企画・制作会社として他社タイトルに関わるケースが中心で、自社パブリッシングでのスマートフォン向けゲーム展開は本作が新しい柱となる",
        features: [
          "アプリを閉じている間も放置報酬が貯まり、攻撃力と獲得報酬が際限なく上昇するインフレ型バトル",
          "操作は放置と簡単なタップのみで、通学・通勤の合間や就寝前の短時間でも進行する",
          "原作アニメに登場するキャラクターを収集・育成して編成する",
          "ガチャ「契約召喚」で強力な「契約者」を獲得し、編成と育成で攻略幅を広げる",
          "「敵を倒す」「仲間を育成する」など進行に応じた累計型ミッションを実装"
        ],
        synopsis: "誰もが動画配信を行う世界で、ブラックと仲間たちのチャンネルが謎の敵によって登録者ゼロにされてしまう。失われた登録者を取り戻すため、さとし とブラックは動画を撮影しながら旅に出る。行く先々で、登録者を失って凶暴化した危険な配信者たちと戦いながら、登録者消失の原因を突き止めていくというゲームオリジナルの物語。",
        cast: "公式発表なし（登場キャラクターは原作アニメ『ブラックチャンネル』のさとし・ブラックほか。キャストは公式サイト・ゲーム内で順次案内）"
      },
      news: [
        { source: "AppBank（配信開始とキャンペーン内容の公式発表ベースの記事）", url: "https://www.appbank.net/2026/09/16/game/3105560.php" },
        { source: "GameWith ゲームデータベース（ストア表記の仕様・開発者情報）", url: "https://gamewith.jp/gamedb/redirector/install/android/18365/article" }
      ],
      videos: [
        { label: "配信開始報道（公式画像とストア・公式 X へのリンクを掲載）", platform: "媒体", url: "https://www.appbank.net/2026/09/16/game/3105560.php" },
        { label: "公式 X（@black_orechan・記事本文に明記）", platform: "X", url: "https://x.com/black_orechan" }
      ],
      hype: {
        score: 45,
        signals: [
          "原作はチャンネル登録者数 130 万人超の YouTube アニメで、日本国内の小学校高学年〜中学生層に強い認知がある",
          "配信と同時に始まった 9/14〜10/31 の記念キャンペーンで最大 3,000 個のガチャ通貨を配る、初期離脱を抑える設計",
          "放置系 RPG という最もライトなジャンルで、原作アニメの視聴層とゲーム経験の浅い層を同時に取り込める"
        ]
      },
      tags: ["IP授权", "手游", "放置RPG", "新作発表", "正式サービス中", "Web発IP"]
    },
    {
      id: "scimagic-g123",
      kv: "assets/kv/scimagic-g123.jpg",
      kvSrc: "公式サイト",
      company: "CTW Inc.",
      companyJp: "CTW株式会社（G123）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-23（G123 にて正式サービス開始）",
      capturedAt: "2026-10-23",
      title: { jp: "サイマジック 魔法世界のバグ、科学で直します！", cn: "Scimagic 魔法世界的Bug，用科学来修！", en: "SCIMAGIC" },
      genre: "ローグライク RPG（ブラウザ／放置系）",
      platforms: ["iOS", "Android", "PC（ブラウザ）"],
      release: "2026-10-23（G123 にて正式サービス開始）",
      releasePrecision: "日",
      summary: "CTW 在自家免下载平台 G123 上公布并开启事前登录的原创新作，2026-09-15 解禁。主角从现代被抛入剑与魔法的异世界，那里魔法被视为异端、魔法使遭教会迫害；被误认成魔女共犯的主角，靠现代科学知识把一次次危机拆解成发现。玩法是结合数值构筑与随机遭遇的轻量 Roguelike，每次冒险的关卡、敌人与「发现」都会变化，可自由组出力量型／范围型／融合型等不同流派。玩家还能组建由历史上著名科学家与伟人构成的公会，并与敌对公会对抗。全程一键操作，手机・平板・PC 浏览器均可直接开玩，事前登录达 5 万人即向全体赠送伙伴角色「アルキメデス」。",
      highlight: "【2026-10-23 正式サービス開始】CTW の G123 オリジナル作『サイマジック 魔法世界のバグ、科学で直します！』が、9-15 の事前登録開始から約 5 週間で正式サービスに入った（G123 公式のお知らせは 11 時台、4Gamer の報道は 13:18）。　ブラウザ配信のためダウンロード・会員登録は不要のまま、スマートフォン・タブレット・PC の Web ブラウザから遊べる。剣と魔法の世界に現代科学の知識で挑むローグライク RPG で、毎回ステージ構成・敵・「発見」が変化し、火力型・範囲型・融合型などのビルドを組み替えながら進む。歴史上の科学者・偉人を仲間にした自前ギルドを編成し、ライバルギルドと張り合う構造。事前登録 5 万件の達成特典だった仲間キャラクター「アルキメデス」は配布条件を満たした。G123 の主要ラインナップがアニメ IP のライセンス作品である中で、自社オリジナル IP を立てた初めての試みになる。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android", "PC（ブラウザ）"],
        monetization: "基本無料（ゲーム内アイテム課金制）",
        preReg: { open: false, since: "2026-09-15 〜 2026-10-23（正式サービス開始まで）", reward: "事前登録者数 5 万件達成で、仲間キャラクター「アルキメデス」を参加者全員にプレゼント（5 万件を達成し、正式サービス開始時に配布）" },
        developer: "CTW株式会社",
        publisher: "CTW株式会社（G123）",
        region: "日本／グローバル（日本語・英語・繁体字中国語・韓国語の 4 言語）",
        distribution: "ブラウザ配信（G123。ダウンロード・会員登録不要で、スマートフォン・タブレット・PC の Web ブラウザからプレイ）",
        payment: [],
        ipSource: "オリジナル IP（ゲーム内著作表記は「©CTW, INC. All rights reserved.」）。G123 の主要ラインナップはアニメ IP のライセンス作品であり、自社オリジナル IP は本作が新規の試み",
        series: "G123 は『灼眼のシャナ ブレイズエッジ』『薬屋のひとりごと』『ハイスクール・オブ・ザ・デッド』など多数のアニメ IP ブラウザゲームを運営。CTW は IP ホルダーと直接協業してきた実績を持ち、本作はそのノウハウをオリジナル IP に振り向けた第 1 弾にあたる",
        features: [
          "科学の知識で「剣と魔法の王道ファンタジー」の常識をひっくり返す、異世界 × 現代科学のストーリー",
          "毎回ステージ構成・敵・「発見」が変化するローグライク設計。発見次第で魔法やスキルが組み替わる",
          "火力型・範囲型・融合型など、デッキに相当するビルドを自分で組み立てる",
          "歴史上の科学者・偉人を仲間にして自分だけのギルドを編成し、ライバルギルドと対抗する",
          "ワンタップ操作でスマートフォン・タブレット・PC ブラウザにそのまま対応、インストール不要",
          "日本語・英語・繁体字中国語・韓国語の 4 言語で同時に事前登録を受付"
        ],
        synopsis: "現代から剣と魔法の異世界へ飛ばされた少年が主人公。その世界では魔法使いは教会から異端とされ、主人公は魔法使いの少女の共犯者と誤解されて教会の衛兵に包囲される。しかし科学の知識を持つ主人公は、魔法に新しい可能性を見出し、科学的な発想で次々と訪れるピンチを突破していく。危機を「発見」に変えながら、この世界の仕組みそのものを書き換えていく物語。",
        cast: "公式発表なし（仲間キャラクターとして歴史上の科学者・偉人が登場。事前登録特典の配布キャラクターは「アルキメデス」）"
      },
      news: [
        { source: "Anime News Network（CTW 公式プレスリリース：事前登録開始と特典）", url: "https://www.animenewsnetwork.com/press-release/2026-09-15/ctw-opens-pre-registration-for-original-roguelite-rpg-scimagic/.241791" },
        { source: "GameHaunt（事前登録開始の報道と作品概要）", url: "https://gamehaunt.com/scimagic-pre-registration-now-open-on-g123" },
        { source: "AppBank（国内向け事前登録開始の公式発表ベースの記事）", url: "https://www.appbank.net/2026/09/16/game/3106021.php" },
        { source: "G123 公式サイト（正式サービス開始のお知らせ）", url: "https://g123.jp/news" },
      ],
      videos: [
        { label: "公式ゲームページ（G123・PV と事前登録導線）", platform: "官方站", url: "https://s.g123.jp/3h3xtwgi" },
        { label: "G123 公式サイト内の作品ページ（日本語版）", platform: "官方站", url: "https://g123.jp/game/scimagic" }
      ],
      hype: {
        score: 58,
        signals: [
          "G123 はダウンロード不要の HTML5 配信で、アニメファン層への入口が広く、同社の既存タイトル群からの相互送客が見込める",
          "事前登録 5 万件という比較的低いハードルで仲間キャラクターを配布する設計で、初速の登録数を積み上げやすい",
          "日本語・英語・繁体字・韓国語の 4 言語を同時に開放し、国内だけでなく G123 の海外ユーザーも最初から取り込む",
          "一方で、発表時点では具体的な戦闘システムや映像が限定的で、実際の手触りは未知数との指摘も出ている"
        ]
      },
      tags: ["新作発表", "手游", "原创IP", "ローグライク", "ブラウザ配信", "正式サービス中"]
    },
    {
      id: "fate-extra-record",
      kv: "assets/kv/fate-extra-record.jpg",
      kvSrc: "公式サイト",
      company: "Aniplex",
      companyJp: "株式会社アニプレックス（企画：有限会社ノーツ／開発：メテオライズ）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 アニプレックス展台 04-C04 で試遊出展）",
      capturedAt: "2026-09-17",
      title: { jp: "Fate/EXTRA Record", cn: "Fate/EXTRA Record", en: "Fate/EXTRA Record" },
      genre: "ダンジョン探索型 RPG（コマンドカードバトル）",
      platforms: ["PlayStation 5", "PlayStation 4", "Nintendo Switch 2", "Nintendo Switch", "PC (Steam)"],
      release: "2027-01-28",
      releasePrecision: "日",
      summary: "2010 年 PSP 作品《Fate/EXTRA》的完全重制版，2027-01-28 全球同步发售，登陆 PS5／PS4／Switch 2／Switch／Steam。舞台是月球内部庞大的数字世界 SE.RA.PH，128 组御主与从者围绕万能许愿机「圣杯」展开淘汰战；玩家探索迷宫、收集情报以揭开对手从者的「真名」，再在本战日取得决定性优势。战斗是自组牌组的指令卡式，保留原作底子的同时提升节奏与技能演出。企划由 TYPE-MOON／Notes 担当，奈须きのこ 负责原作・剧本监修、武内崇 负责角色原案、ワダアルコ 负责角色设计，开发交由メテオライズ，销售由アニプレックス承接原バンダイナムコエンターテインメント的发行位。9/9 起连续公开 Saber、Archer、Caster 三支角色 PV。TGS2026 首日的展位内容为 Saber／Archer／Caster 三名从者的试玩，以及模切贴纸赠品与以 Coser 参与的摄影会。",
      highlight: "【TGS2026 9/17】アニプレックス 展位（4 号馆 04-C04）提供试玩版，可操作 Saber／Archer／Caster 三名从者；试玩者获 4 种原创模切贴纸，展位另办 Saber（Yamohachiko）与 Caster（伊織もえ／Kichipiyo）的 cosplay 摄影会及迷你隊士・竈門炭治郎 见面会。　延期与发行方更替折腾两年后终于定档 2027-01-28：TYPE-MOON 交企画、メテオライズ 接手开发、アニプレックス 接盘销售，三条线同时在 TGS 前收口。",
      console: {
        status: "2027-01-28 発売予定（予約受付中）",
        os: ["PlayStation 5", "PlayStation 4", "Nintendo Switch 2", "Nintendo Switch", "PC（Steam）"],
        monetization: "パッケージ版：通常版 8,910 円／限定版 16,830 円、TYPE-MOON 公式通販限定の特装版 27,830 円・超特装版 39,380 円。ダウンロード版：通常版 8,910 円／デジタルデラックスエディション 13,200 円（すべて税込、CERO:C）",
        developer: "メテオライズ（企画：TYPE-MOON／有限会社ノーツ）",
        publisher: "株式会社アニプレックス（ヨーロッパ・オーストラリアは Marvelous Europe が担当）",
        region: "日本／世界同時。字幕は日本語・英語・フランス語・イタリア語・ドイツ語・スペイン語・簡体字・繁体字・韓国語、ボイスは日本語",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Steam", "Nintendo eShop", "PlayStation Store"],
        preOrder: { open: true, since: "2026-09 より各ストアで受付中（限定版は 3 枚組サントラ＋スチールブック＋100 ページ超のアートブックを同梱）", reward: "予約特典はエディション同梱物のみで、追加のデジタル特典は公式発表なし" },
        features: [
          "SE.RA.PH のダンジョンを探索し、対戦相手のサーヴァントの「真名」を突き止めて最終日に優位に立つ情報戦",
          "デッキを組んで挑むコマンドカードバトル。サーヴァントごとに固有の能力と見た目を持つ",
          "128 組のマスターとサーヴァントが争う月の聖杯戦争を描く、Fate シリーズ初の RPG の完全リメイク",
          "セイバー（CV.丹下桜）・アーチャー（CV.諏訪部順一）・キャスター（CV.斎藤千和）など複数のサーヴァントと契約可能",
          "TGS2026 のアニプレックスブースで、3 人のサーヴァントを操作できる試遊版を出展"
        ],
        synopsis: "月の裏側に隠された巨大な電子世界 SE.RA.PH を舞台に、128 組のマスターとサーヴァントが万能の願望器「聖杯」を賭けて殺し合う月の聖杯戦争を描く。プレイヤーはマスターとしてダンジョンを探索し、サーヴァントを育てながら敵マスターと遭遇を重ね、最終日の決戦に備えて相手の真名を割り出していく。誰の願いが聖杯に届くのか、という問いが物語の軸となる。",
        ipSource: "『Fate/EXTRA』（2010 年、PSP。TYPE-MOON／マーベラスエンターテイメント）。原作・シナリオ監修：奈須きのこ、キャラクター原案：武内崇、キャラクターデザイン：ワダアルコ。Fate シリーズ初の RPG にあたる作品",
        series: "Extraverse は『Fate/EXTRA CCC』『Fate/EXTELLA』『Fate/EXTELLA LINK』、TV アニメ『Fate/EXTRA Last Encore』へ展開。本作は 2020 年 7 月に原作 10 周年記念として TYPE-MOON studio BB が発表、2025 年→2026 年春と発売時期を延期し、2026 年 3 月にバンダイナムコエンターテインメントが Notes との合意で販売から撤退。アニプレックスが販売を引き継ぎ、開発もメテオライズへ移管されたうえで 2027-01-28 の世界同時発売が確定した"
      },
      news: [
        { source: "AppBank（キャラクター PV 第 1 弾・発売日と価格帯の公式発表ベースの記事）", url: "https://www.appbank.net/2026/09/12/game/3100547.php" },
        { source: "Nintendo Everything（キャスターのキャラクター PV 公開と作品概要）", url: "https://nintendoeverything.com/fate-extra-record-character-trailer-introduces-caster/" },
        { source: "Final Weapon（TGS2026 アニプレックスブースの試遊と各エディションの内容）", url: "https://finalweapon.net/2026/09/14/fate-extra-record-character-trailer-introduces-caster" }
      ],
      videos: [
        { label: "公式サイト（キャラクター PV と各エディション情報）", platform: "官方站", url: "https://fate-extra-record.typemoon.com/" },
        { label: "キャスターのキャラクター PV（記事内に埋め込み）", platform: "媒体", url: "https://nintendoeverything.com/fate-extra-record-character-trailer-introduces-caster/" }
      ],
      hype: {
        score: 82,
        signals: [
          "Fate シリーズ初の RPG という位置づけの作品で、原作発表から 6 年越し・延期を経ての発売日確定に関心が集まっている",
          "奈須きのこ（原作・シナリオ監修）／武内崇（キャラクター原案）／ワダアルコ（キャラクターデザイン）と主要スタッフが揃う",
          "9/9 のセイバー、9/12 のアーチャー、9/14 のキャスターと 3 本連続でキャラクター PV を公開し、発売 4 か月前から露出を積み上げている",
          "TGS2026 のアニプレックスブースで 3 サーヴァントを操作できる試遊を実施。販売元がアニプレックスへ移管されてから初の大型出展となる"
        ]
      },
      tags: ["新作発表", "リメイク", "定档", "TGS2026", "RPG", "アニプレックス"]
    },
    {
      id: "eminence-in-shadow-phantom-echoes",
      kv: "assets/kv/eminence-in-shadow-phantom-echoes.jpg",
      kvSrc: "公式サイト",
      company: "Aiming",
      companyJp: "株式会社Aiming（Team CARAVAN／原作監修：KADOKAWA）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-28（発売日が 2027-05-14 に決定・各ストアで予約受付開始）",
      capturedAt: "2026-11-29",
      title: { jp: "陰の実力者になりたくて！ Phantom Echoes", cn: "想要成为影之实力者！ Phantom Echoes", en: "The Eminence in Shadow: Phantom Echoes" },
      genre: "3D ローグライトアクション",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "PC (Steam / Epic Games Store)"],
      release: "2027-05-14（発売日決定・予約受付中）",
      releasePrecision: "日",
      summary: "《想要成为影之实力者！》首款家用机游戏，2026-09-03 的 PlayStation State of Play 首次公开，2026-11-28 正式定档 2027-05-14，同日各商店开放预约。类型为 3D Roguelite 动作，每局战斗内用「魔力觉醒」（角色专属）与「古代の記憶」（全员通用）两套系统随机组出当次配置，带出的「研究ポイント」则用于不会重置的永久强化。可操作角色为「七陰」中的アルファ、デルタ、イプシロン、ゼータ，战斗风格各不相同。原作者 逢沢大介 全程监修原创剧本，内容描写 2027 年 5 月上映的《剧场版 想要成为影之实力者！ 残响编》背后的故事。由 Aiming 的 Team CARAVAN 工作室开发，亚洲版由云豹娱乐、欧美版由 NIS America 发行。",
      highlight: "【発売日 2027-05-14 決定】2026-11-28 に発売日が決まり、各ストアで予約受付が始まった。原作・逢沢大介の完全監修によるオリジナルストーリーは、2027 年 5 月公開の劇場版「残響編」の裏側を描く。　同 IP 首次上家用机，也是 Aiming 从手游本业向主机 3D 动作跨出的一步。",
      console: {
        status: "2027-05-14 発売予定（予約受付中）",
        os: ["PlayStation 5", "Nintendo Switch 2", "PC（Steam / Epic Games Store）"],
        monetization: "未発表（価格・CERO レーティングとも公式発表なし）",
        developer: "株式会社Aiming（Team CARAVAN スタジオ）",
        publisher: "クラウディッドレパードエンタテインメント（アジア）／NIS America（北米・ヨーロッパ）",
        region: "日本／アジア（簡体字・繁体字中国語版は日本版と同時期にアジアで発売）／北米・ヨーロッパ",
        distribution: "パッケージ版・ダウンロード版（詳細な販売形態は未発表）",
        stores: ["Steam", "Epic Games Store", "Nintendo eShop", "PlayStation Store"],
        preOrder: { open: true, since: "2026-11-28", reward: "未発表（店舗別特典の詳細は公式発表なし）" },
        features: [
          "プレイごとに能力がランダムに強化されるローグライト設計。組み合わせ次第でビルドが毎回変わる",
          "能力選択システム「魔力覚醒」が攻略の鍵。レベルアップ時に提示される選択肢から育成方針を決める",
          "アルファをはじめ原作の人気キャラクターが操作キャラクターとして登場し、剣術主体のアクションを展開",
          "原作者・逢沢大介が KADOKAWA と共同でオリジナルシナリオを監修",
          "1 人用のシングルプレイ。日本語・英語のボイス、日英に加え簡体字・繁体字・仏・独・伊・西・伯の字幕に対応"
        ],
        synopsis: "「吾は影、影を狩る者」——影の実力者とは、主人公でもラスボスでもなく、普段は平々凡々なモブを演じながら影で物語に介入し実力を示す存在を指す。その存在に憧れた少年は事故で命を落とし異世界へ転生、シド・カゲノーとして「影の実力者」ごっこを本気で楽しむため、妄想ででっち上げた「闇の教団」討伐を（半分冗談で）企てる。しかしその教団は実在し、勝手に配下になった少女たちが彼を「シャドウ」と崇めていく。",
        ipSource: "『陰の実力者になりたくて！』（著：逢沢大介／KADOKAWA）。原作小説は 2026 年時点で累計発行部数 800 万部を突破。TV アニメは 2022 年に第 1 期、2023 年に第 2 期が放送された（アニメーション制作：Nexus）",
        series: "同 IP 初の家庭用ゲーム。開発は Aiming のスタジオ「Team CARAVAN」が担当し、プロデューサーは竹内雅彦、ディレクターは大津俊輝。原作サイドがシナリオ監修に入る体制で、アニメとは異なるオリジナルストーリーを描く"
      },
      news: [
        { source: "Anime.com（State of Play での発表・開発陣と世界観の整理）", url: "https://www.anime.com/news/eminence-in-shadow-phantom-echoes-console-game-2027" },
        { source: "クラウディッドレパードエンタテインメント公式ニュース（アジア版の発売決定と製品概要）", url: "https://www.cloudedleopardent.com/zh-hans/news/11388" },
        { source: "But Why Tho?（2026 年 9 月の State of Play 発表まとめ）", url: "https://butwhytho.net/2026/09/everything-september-state-of-play-japan" },
        { source: "ファミ通（11-28 発売日が 2027-05-14 に決定・原作完全監修のオリジナルストーリーが劇場版「残響編」の裏側を描く）", url: "https://www.famitsu.com/article/202611/95445" }
      ],
      videos: [
        { label: "公式プロモーション映像（クラウディッドレパードエンタテインメント公式ニュースに記載の URL）", platform: "YouTube", url: "https://youtu.be/sHxrg_LCRGU" },
        { label: "公式サイト（Steam / Epic Games Store のストアページを掲載）", platform: "官方站", url: "https://shadow-garden-pe.jp/" }
      ],
      hype: {
        score: 68,
        signals: [
          "原作小説は累計 800 万部を突破、TV アニメ 2 期を経て海外でも認知が広がっている IP",
          "PlayStation State of Play という世界同時配信の場での初公開で、発表直後から海外メディアの記事が多数出た",
          "同 IP 初の家庭用ゲームであり、Aiming にとってはスマートフォン中心の事業からコンシューマ 3D アクションへ広げる試金石になる",
          "クラウディッドレパードエンタテインメントがアジア版を日本版と同時期に発売するため、日本語圏以外のアジア市場も同時に立ち上がる"
        ]
      },
      tags: ["新作発表", "IP授权", "ローグライト", "ホームコンソール", "Aiming", "2027年"]
    },
    {
      id: "dragon-ball-xenoverse-3",
      kv: "assets/kv/dragon-ball-xenoverse-3.jpg",
      kvSrc: "公式サイト",
      company: "Bandai Namco",
      companyJp: "株式会社バンダイナムコエンターテインメント（開発：株式会社ディンプス）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-03（State of Play でカスタマイズトレーラー公開）",
      capturedAt: "2026-09-16",
      title: { jp: "ドラゴンボール ゼノバース3", cn: "龙珠 Xenoverse 3", en: "Dragon Ball Xenoverse 3" },
      genre: "アクション RPG（アバター作成型 3D 格闘）",
      platforms: ["PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2027年（具体的な日付・価格は未発表）",
      releasePrecision: "年",
      summary: "《龙珠 异战》系列第 3 作，2026-09-03 的 State of Play 中公开「Fight Your Way」预告并正式定名，预定 2027 年登陆 PS5／Xbox Series X|S／Steam。舞台是《龙珠》时间轴上此前从未描写过的 AGE 1000，玩家在更繁华的西都加入「グレートサイヤマン部隊」，与伙伴一起追查神秘事件。自创角色可选地球人、赛亚人、那美克星人、弗利萨族、魔人以及系列首次加入的「人造人」共 6 个种族，并能从 130 名以上角色（含非可操作角色）继承招式与战斗风格。战斗系统围绕 Soul Assist、Soul Switch、Awaken Skill 展开，并加入削减对手气力触发 Ki Break 的机制。TGS2026 万代南梦宫展位提供日本首次试玩，舞台为与布罗利的对战。",
      highlight: "系列时隔约 10 年的正统续作，把自创角色系统扩到 6 个种族（首次加入人造人），并把舞台推到原作者参与设定的 AGE 1000。",
      console: {
        status: "2027 年発売予定（具体的な日付・価格は未発表）",
        os: ["PlayStation 5", "Xbox Series X|S", "PC（Steam）"],
        monetization: "未発表（Steam ストアページは公開済みだが価格表記なし）",
        developer: "株式会社ディンプス",
        publisher: "株式会社バンダイナムコエンターテインメント",
        region: "日本／世界（簡体字・繁体字中国語字幕に対応）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Steam", "PlayStation Store", "Microsoft Store"],
        preOrder: { open: false, since: "未開始（発売日決定後に案内予定）", reward: "未発表（公式発表なし）" },
        features: [
          "6 つの種族から選べるアバター作成。プレイヤー編の新種族として「人造人」がシリーズ初登場",
          "130 体以上のキャラクター（非プレイアブルを含む）から、移動・通常攻撃・変身などの動作を継承して自分専用のファイターを組む",
          "Soul Assist で援護キャラクターを召喚、Soul Switch で師事したキャラクターを憑依させ、必殺技と究極技を使う",
          "相手の気を削って Ki Break 状態に陥れ、Break Smash で一気に叩き込む攻防の駆け引き",
          "悟空やベジータ、ブロリーなどシリーズキャラクターとの対戦、協力レイドの実装が予定されている",
          "TGS2026 のバンダイナムコブースで日本初の試遊を実施。クリアするとオリジナルキーチェーンセットを配布"
        ],
        synopsis: "原作の時代から 148 年後、前作『ゼノバース 2』の 148 年後でもある AGE 1000 が舞台。より栄えた西都を歩き、グレートサイヤマン部隊の一員として活動するうちに、謎の事件が動き出す。過去の英雄たちを師と仰ぎながら自分だけの戦い方を組み上げ、新たな時代の危機に立ち向かう物語が描かれる。",
        ipSource: "『ドラゴンボール』（原作：鳥山明／集英社）。原作者・鳥山明が世界観とキャラクターに関与したとうたわれている。東映アニメーションとの共同プロジェクトとして 2026 年 1 月に発表された",
        series: "『ゼノバース』は 2015 年に第 1 作、2016 年に第 2 作が発売され、いずれも開発はディンプス。第 2 作は約 10 年にわたり追加コンテンツを配信し、2024 年 5 月には PS5／Xbox Series 版も登場した。第 3 作は発表当初『Age 1000』というコードネームで開発が進められていた"
      },
      news: [
        { source: "Anime News Network（State of Play での新トレーラー公開と対応機種）", url: "https://www.animenewsnetwork.com/news/2026-09-03/dragon-ball-xenoverse-3-game-trailer-previews-customizable-avatars-android-race/.241312" },
        { source: "Bandai Namco Entertainment America 公式ニュース（トレーラーと 6 種族・AGE 1000 の公式説明）", url: "https://www.bandainamcoent.com/news/dragon-ball-xenoverse-3-showcases-character-creation-and-the-new-android-race-in-the-fight-your-own-way-trailer" },
        { source: "Gamerhub（トレーラーの内容と TGS2026 デモの詳細）", url: "https://gamerhub.co.uk/dragon-ball-xenoverse-3-fight-your-way-trailer" }
      ],
      videos: [
        { label: "「Fight Your Way」トレーラー（バンダイナムコ公式ニュース内に埋め込み）", platform: "媒体", url: "https://www.bandainamcoent.com/news/dragon-ball-xenoverse-3-showcases-character-creation-and-the-new-android-race-in-the-fight-your-own-way-trailer" },
        { label: "トレーラー解説と TGS2026 デモ情報（記事内にトレーラー掲載）", platform: "媒体", url: "https://www.gametrader.sg/blog/dragon-ball-xenoverse-3-android-race-tgs-2026-demo/" }
      ],
      hype: {
        score: 80,
        signals: [
          "前作から約 10 年ぶりとなるナンバリング続編で、シリーズの続報を待っていた層の期待が大きい",
          "State of Play での発表に加え、TGS2026 のバンダイナムコブースで日本初の試遊を実施。ブロリー戦という題材で話題を作っている",
          "原作の作者が世界観とキャラクターに関与した AGE 1000 という新時代を舞台にしており、IP の新展開として注目されている",
          "アバター作成に「人造人」を追加し、130 体以上のキャラクターから動作を継承するシステムで、シリーズ最多の作り込みとされている"
        ]
      },
      tags: ["新作発表", "IP授权", "ホームコンソール", "TGS2026", "2027年", "バンダイナムコ"]
    },
    {
      id: "weiss-schwarz-online",
      kv: "assets/kv/weiss-schwarz-online.jpg",
      kvSrc: "公式サイト",
      company: "Bushiroad",
      companyJp: "株式会社ブシロード（Bushiroad Games）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 ブシロード展台 6 号館 C01 で初の試遊出展）",
      capturedAt: "2026-09-17",
      title: { jp: "ヴァイスシュヴァルツ オンライン", cn: "黑白双翼 Online", en: "Weiβ Schwarz Online" },
      genre: "オンライン対戦カードゲーム（デジタル TCG）",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "2027年春（予定）",
      releasePrecision: "時期",
      summary: "ブシロード的招牌角色 TCG《ヴァイスシュヴァルツ》的电子游戏版，2026-09-15 开设 Steam 商店页并开始接受愿望单登记，预定 2027 年春季在 Switch 与 Steam 上线。收录阵容分「Weiß Edition」「Schwarz Edition」两个版本，涵盖动画、游戏与 VTuber 等大量作品，玩家可收集喜爱作品的角色卡自由组牌。除线上对战外，也为初次接触的玩家准备了教程与 CPU 对战。支持日语・英语・简体中文・韩语・西班牙语，1 人游玩（线上 1〜2 人）。",
      highlight: "【TGS2026 9/17】ブシロード 展位（6 号馆 C01）提供首次可玩 Demo；试玩或出示 Steam 愿望单登记画面可获「票券风卡片」（BanG Dream! MyGO!!!!! 版／Ave Mujica 版可自选），每人最多 2 张。　把经营近 20 年的实体 TCG 正式搬上 Switch 与 Steam，用两版赠品把动画观众直接导流到展位。",
      console: {
        status: "2027 年春発売予定（発売日・価格は未発表）",
        os: ["Nintendo Switch", "PC（Steam）"],
        monetization: "未発表（価格・課金形態とも公式発表なし）",
        developer: "株式会社ブシロード",
        publisher: "株式会社ブシロード（Bushiroad Games）",
        region: "日本／海外（日本語・英語・簡体字中国語・韓国語・スペイン語の 5 言語）",
        distribution: "ダウンロード版（Nintendo Switch／Steam）。パッケージ版は発表されていない",
        stores: ["Steam", "Nintendo eShop"],
        preOrder: { open: false, since: "未開始（Steam ではウィッシュリスト登録を受付中）", reward: "未発表。TGS2026 のブシロードブースでは、試遊または Steam ウィッシュリスト登録画面の提示でチケット風カード（MyGO!!!!! 版／Ave Mujica 版、デザイン選択可）を 1 人最大 2 枚配布" },
        features: [
          "アナログ TCG『ヴァイスシュヴァルツ』をデジタル化し、Switch と Steam で対戦できる",
          "「Weiß Edition」と「Schwarz Edition」の 2 つのエディションで収録タイトルを分けて展開",
          "全国のプレイヤーとオンライン対戦が可能（1 人用、オンラインは 1〜2 名）",
          "チュートリアルと CPU 戦を用意し、初めて触るプレイヤーでも自分のペースでルールを覚えられる",
          "アニメ・ゲーム・VTuber の幅広いタイトルからカードが参戦し、好きな作品のデッキを組める",
          "TGS2026（9/17〜9/21、幕張メッセ 6 号館 C01）で初の試遊展示を実施"
        ],
        synopsis: "ブシロードが 2007 年から展開するキャラクターカードゲーム『ヴァイスシュヴァルツ』を、そのままデジタル環境に持ち込んだオンライン対戦カードゲーム。アニメ・ゲーム・VTuber など幅広い作品のカードを集め、好きなシリーズのデッキを組んで対戦する。全国のプレイヤーと自宅からでも外出先からでも対戦でき、ルールを覚えたい初心者向けにチュートリアルと CPU 戦も用意されている。",
        ipSource: "『ヴァイスシュヴァルツ』（株式会社ブシロードが 2007 年に発売したトレーディングカードゲーム）。有力アニメ・ゲーム・VTuber 作品のライセンスを多数保有し、それ自体が IP の集合体として機能している",
        series: "収録タイトルは Weiß Edition が『青桐高校』『角川スニーカー文庫』『五等分の花嫁』『BanG Dream! MyGO!!!!!』、Schwarz Edition が『THE IDOLM@STER SHINY COLORS』『ソードアート・オンライン』『東方Project』『BanG Dream! Ave Mujica』。ブシロードは TCG を起点にアニメ・ライブ・ゲームを連動させるメディアミックス戦略を採っており、本作はそのデジタル側の受け皿となる"
      },
      news: [
        { source: "AppBank（Steam ストアページ公開とウィッシュリスト受付開始の公式発表ベースの記事）", url: "https://www.appbank.net/2026/09/16/game/3106098.php" },
        { source: "Holiday Travel（ストアページ公開・対応機種・収録タイトルの整理）", url: "https://haveagood-holiday.com/en/articles/weiss-schwarz-online-steam-store-wishlist" },
        { source: "Saiga NAK（TGS2026 での初の試遊展示とノベルティ配布条件）", url: "https://saiganak.com/event/tgs2026-bushiroad-wso-booth-announcement" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラーとスクリーンショットを掲載）", platform: "Steam", url: "https://store.steampowered.com/app/3101840" },
        { label: "公式サイト（Weiß Edition / Schwarz Edition の収録タイトル一覧）", platform: "官方站", url: "https://wso.ws-tcg.com/" }
      ],
      hype: {
        score: 58,
        signals: [
          "『ヴァイスシュヴァルツ』は 2007 年から続くブシロードの看板 TCG で、参加型の大会文化と固定ファン層が長年にわたり積み上がっている",
          "TGS2026 のブシロードブースで初の試遊を実施し、MyGO!!!!! と Ave Mujica の票券風カードを配布する導線で BanG Dream! 層を直接呼び込む",
          "日本語・英語・簡体字・韓国語・スペイン語の 5 言語に対応し、海外の TCG プレイヤーも最初から対象に含めている",
          "一方で Switch と Steam のダウンロード専売で、既存のアナログ大会プレイヤーをどこまで移行させられるかは未知数"
        ]
      },
      tags: ["新作発表", "デジタルTCG", "TGS2026", "ブシロード", "2027年春"]
    },
    {
      id: "wo-long-2-wings-of-ember",
      kv: "assets/kv/wo-long-2-wings-of-ember.jpg",
      kvSrc: "eurogamer.net",
      company: "Koei Tecmo",
      companyJp: "株式会社コーエーテクモゲームス（開発：Team NINJA）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 コーエーテクモ展台で専用ステージ開催を告知）",
      capturedAt: "2026-09-17",
      title: { jp: "Wo Long 2: Wings of Ember", cn: "卧龙 2：Wings of Ember", en: "Wo Long 2: Wings of Ember" },
      genre: "三国志ダークアクション RPG",
      platforms: ["PlayStation 5", "Xbox Series X|S", "Nintendo Switch 2", "PC (Steam / Microsoft Store)"],
      release: "2027-03-04",
      releasePrecision: "日",
      summary: "Team NINJA 的《三国志》题材黑暗动作 RPG 系列第 2 作，2026-09-16 公布发售日并同日开放 Alpha Demo 下载，2027-03-04 全球同步发售，首日即进 Xbox Game Pass。故事接在《Wo Long: Fallen Dynasty》之后，时间为 208 年，主角与友人庞统的村庄被曹操军摧毁，主角为复仇先助刘备、再赴江东与孙权合流，与庞统重逢并筹谋赤壁之战。战斗延续系列的高速攻防，新增「Insight Skills」：闪避攻击、利用地形反击，被围攻时也能靠它夺回节奏。舞台改为开放形式，可自由探索长坂坡、赤壁等经典战场，并招募敌方武将为己用。Alpha Demo 可玩到 9/30，含开发中的角色创建与最多 3 人联机。TGS2026 开幕日的 Xbox 放送公开了新的实机游玩段落，展台另设由 Otsuichi 解说的专属舞台。",
      highlight: "【TGS2026 9/17】Xbox 的 TGS2026 放送公开新实机游玩，与展台专属舞台合计在开幕日拿到两次曝光。　コーエーテクモ 展台设本作专属舞台，解说者 Otsuichi 现场解析战斗策略；与《進撃の巨人3》《カリアのアトリエ》并列 KT 展台三大专用舞台。　TGS 开幕前夜丢出定档 2027-03-04＋可玩 Alpha Demo（可玩到 9/30），把舞台推进到 208 年赤壁。",
      console: {
        status: "2027-03-04 世界同時発売予定（予約受付中。発売初日から Xbox Game Pass に対応）",
        os: ["PlayStation 5", "Xbox Series X|S", "Nintendo Switch 2", "PC（Steam / Microsoft Store）"],
        monetization: "通常版 9,680 円（日本）／デジタルデラックス版 13,640 円（税込）。デジタルデラックス版はシーズンパス（大型 DLC 2 本。1 本目は 2027-08-31 まで、2 本目は 2027-10-31 までに配信予定）とデジタルアートブック・ミニサウンドトラックなどを同梱",
        developer: "Team NINJA（コーエーテクモゲームス）",
        publisher: "コーエーテクモゲームス",
        region: "日本／世界同時（ボイスは日本語・英語、テキストは英語・フランス語・イタリア語・ドイツ語・スペイン語）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Steam", "Nintendo eShop", "PlayStation Store", "Microsoft Store"],
        preOrder: { open: true, since: "2026-09-16 〜 2027-03-04", reward: "デジタル予約特典は「Creator Goddess Garb」セット、早期購入特典は「Harvest God Armor」セット。Alpha Demo クリア特典として「Fledgling Phoenix Helmet」を製品版で受け取れる" },
        features: [
          "攻撃と防御を高速で切り替えるシリーズの戦闘に、今作独自の「Insight Skills」を追加",
          "Insight Skills で敵の攻撃をかわし、地形を利用して反撃。多勢に囲まれた局面でも流れを変えられる",
          "長坂の戦い、赤壁の戦いなど三国志の名場面を再現した動的なオープンフィールドを自由に探索",
          "敵武将を勧誘して味方に加え、敵戦力を削いで戦況を有利に進める戦略要素",
          "士気（モラル）の管理が生存の鍵となり、上げるほど不利な戦況を覆しやすくなる",
          "Alpha Demo は 2026-09-30 まで配信。開発中のキャラクター作成と最大 3 人のオンラインマルチプレイを体験できる"
        ],
        synopsis: "西暦 208 年、前作『Wo Long: Fallen Dynasty』の後の時代。主人公と友人の龐統の村が、荊州侵攻に向かう曹操の軍勢によって蹂躙され、妖怪が跋扈する乱世が訪れる。復讐を誓う主人公は劉備の曹操討伐を助け、やがて江東で孫権に合流、再会した龐統とともに赤壁へ向かう曹操を退ける策を練る。知勇を備えた二人の若き才能が、決戦の空を舞いながら妖怪と戦う物語。",
        ipSource: "オリジナル IP。『三国志』をモチーフにコーエーテクモゲームスと Team NINJA が展開するオリジナルシリーズ（第 1 作『Wo Long: Fallen Dynasty』は 2023 年 3 月発売）",
        series: "Team NINJA のアクション設計（『Nioh』『仁王』『NINJA GAIDEN』）の集大成と位置づけられるシリーズ。第 1 作は黄巾の乱を出発点にしたのに対し、第 2 作は三国志時代の本編へと舞台を進めている"
      },
      news: [
        { source: "Koei Tecmo Europe 公式ニュース（発売日・Alpha Demo・各エディションの公式発表）", url: "https://www.koeitecmoeurope.com/news/return-to-the-demon-infested-world-of-the-three-kingdoms-in-wo-long-2-wings-of-ember-on-4th-march-2027" },
        { source: "Gematsu（発売日決定と Alpha Demo 配信開始の報道）", url: "https://www.gematsu.com/2026/09/wo-long-2-wings-of-ember-launches-march-4-2027-alpha-demo-now-available" },
        { source: "Eurogamer（TGS 直前の発表としての報道とプレビュー）", url: "https://www.eurogamer.net/playstation-limits-attachable-disc-drive-sales" },
        { source: "Notebookcheck（Koei Tecmo TGS2026 舞台日程）", url: "https://www.notebookcheck.net/Koei-Tecmo-unveils-Tokyo-Game-Show-2026-stage-lineup.1397694.0.html" }
      ],
      videos: [
        { label: "発売日発表トレーラー（Gematsu の記事内に埋め込み）", platform: "媒体", url: "https://www.gematsu.com/2026/09/wo-long-2-wings-of-ember-launches-march-4-2027-alpha-demo-now-available" },
        { label: "Koei Tecmo Europe 公式ニュース（トレーラーと物語・システムの公式説明）", platform: "官方站", url: "https://www.koeitecmoeurope.com/news/return-to-the-demon-infested-world-of-the-three-kingdoms-in-wo-long-2-wings-of-ember-on-4th-march-2027" }
      ],
      hype: {
        score: 83,
        signals: [
          "Team NINJA の看板シリーズ続編で、前作『Wo Long: Fallen Dynasty』から 4 年ぶりの発売日確定に関心が集まっている",
          "TGS2026 開幕前夜の 9/16 に発売日と Alpha Demo を同時発表したことで、Eurogamer・RPG Site・Gematsu など海外メディアが一斉に報じた",
          "発売初日から Xbox Game Pass に対応するため、PC と Xbox 側の試遊障壁が低い",
          "Alpha Demo を 9/30 まで配信し、開発中のキャラクター作成と 3 人マルチプレイを先行体験させ、フィードバック用アンケートも実施する",
          "TGS2026 のコーエーテクモ展台で専用ステージが組まれ、解説者 Otsuichi による戦闘解説が予定されている"
        ]
      },
      tags: ["新作発表", "定档", "アクションRPG", "体験版", "Game Pass", "Team NINJA"]
    },

    {
      id: "mega-man-dual-override",
      kv: "assets/kv/mega-man-dual-override.jpg",
      kvSrc: "vandal.elespanol.com",
      company: "Capcom",
      companyJp: "株式会社カプコン",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 カプコン展台で日本初の一般試遊を実施）",
      capturedAt: "2026-09-17",
      title: { jp: "ロックマン デュアルオーバーライド", cn: "洛克人 Dual Override", en: "Mega Man: Dual Override" },
      genre: "2D 横版动作（经典系列）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "Xbox One", "PC (Steam / Epic Games Store)"],
      release: "2027 年春",
      releasePrecision: "季",
      summary: "《洛克人》经典横版系列的最新作，2025 年 TGA 首次公开，2026-09-09 的 Nintendo Direct 上把发售窗口收窄到 2027 年春，并确认布鲁斯（Proto Man）成为第二名可操作角色。布鲁斯以盾牌为主的近身格斗和回旋镖式攻击作战，与洛克人的远程洛克炮形成两套完全不同的打法。「客制化晶片（Custom Chips）」可自由混装，把连射、护盾泡泡、悬停等能力挂到两个角色身上；战斗中攒满「超载（Override）」槽还能短时解除机体限幅器大幅提升输出，代价是效果结束后部分能力会暂时失效或削弱。2026 年 Gamescom 已公开新机器头目「Twinkle Girl」以及来自《洛克人 8》的天文人的回归。随游戏同步推出洛克人与布鲁斯的 amiibo。",
      highlight: "【TGS2026 9/17】Capcom 展台（7 号馆）提供日本首次一般试玩；9/19「ファミ通×電撃」DAY01 直播安排与《Monster Hunter Wilds: Ascendance》同段的专门段落。　等了 8 年的《洛克人》正统续作，用「双主角＋客制化晶片＋超载形态」重做经典横版骨架；9/16 Spotlight 已公开布鲁斯实战演示并宣布与《Pragmata》互换联动 DLC 免费上线。",
      console: {
        status: "2027 年春発売予定（ウィッシュリスト登録を受付中）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "Xbox One", "PC（Steam / Epic Games Store）"],
        monetization: "買い切り。価格は未発表。同時期にロックマンとブルースの amiibo を発売予定",
        developer: "カプコン",
        publisher: "カプコン",
        region: "日本／北米／欧州（いずれも 2027 年春発売予定）",
        distribution: "未発表（パッケージ版の有無は公式に明示なし。デジタル版は PlayStation Store・Microsoft Store・Steam でウィッシュリスト登録を受付中）",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        preOrder: { open: false, since: "未開始（ウィッシュリスト登録のみ受付中）", reward: "未発表（2027 年春にロックマン・ブルースの amiibo を同時発売予定）" },
        features: [
          "クラシックシリーズのナンバリング新作。リメイクやコレクションではなく完全新作として開発されている",
          "ロックマンとブルースの 2 人が操作可能。ブルースは盾を使った近接攻撃とブーメラン状の攻撃を軸に、ロックマンとは異なる立ち回りになる",
          "「カスタムチップ」を自由に組み合わせて両キャラクターをカスタマイズ。連射、防御シールド、ホバーなどが確認されている",
          "戦闘でゲージを溜めると「オーバーライド」状態を発動し、限界を超えた火力を出せる。効果終了後は一部能力が一時的に使えなくなる",
          "新たなロボットマスター「Twinkle Girl」が登場。『ロックマン 8』のアストロマンなど過去作のボスも復帰する",
          "2027 年春にロックマンとブルースの amiibo を同時発売予定"
        ],
        synopsis: "青いロボット・ロックマンと、その兄にあたるブルースが並んで戦うクラシックシリーズの新作。ステージを進みロボットマスターを撃破していく従来の構造はそのままに、カスタムチップによる能力の付け替えと、一時的に出力限界を超える「オーバーライド」という 2 つの新システムが加わる。プレイヤーは 2 人の性能差とチップ構成を組み合わせて、自分なりの攻略法を組み立てていくことになる。",
        ipSource: "『ロックマン』シリーズ（カプコン）。1987 年の初代から続く自社 IP で、2027 年に 40 周年を迎える",
        series: "『ロックマン 11 呪われた運命』(2018) 以来 8 年ぶりのナンバリング新作。ロックマン不在だった『ロックマン 11』への反動から、ブルースの復帰は海外ファンから長く要望されていた"
      },
      news: [
        { source: "Anime News Network（Nintendo Direct での 2027 年春発売発表）", url: "https://www.animenewsnetwork.com/news/2026-09-10/mega-man-dual-override-game-announces-spring-2027-launch/.241619" },
        { source: "Final Weapon（ブルース参戦と amiibo の同時発売）", url: "https://finalweapon.net/2026/09/09/mega-man-dual-override-amiibo-launch-spring-2027" },
        { source: "Vandal（開発陣インタビュー：8 年ぶり復活の経緯と 40 周年）", url: "https://vandal.elespanol.com/noticia/2026243021/capcom-explica-por-que-mega-man-ha-tardado-ocho-anos-en-regresar-con-dual-override/" },
        { source: "Gfinity Esports（Direct での発表内容まとめ）", url: "https://www.gfinityesports.com/article/mega-man-dual-override-gets-spring-2027-release-proto-man-gameplay-revealed" },
        { source: "Quest Board.JP（ファミ通×電撃 TGS2026 特别直播 DAY01 阵容）", url: "https://quest-board.jp/en/quests/19-20-tgs2026-and-000020126-000007006" }
      ],
      videos: [
        { label: "ブルース（Proto Man）実機トレーラー（Nintendo Direct 2026-09-09 公開）", platform: "YouTube", url: "https://www.youtube.com/watch?v=ac-c2InQQtY" },
        { label: "Final Weapon 記事内の発表トレーラー", platform: "媒体", url: "https://finalweapon.net/2026/09/09/mega-man-dual-override-amiibo-launch-spring-2027" }
      ],
      hype: {
        score: 78,
        signals: [
          "『ロックマン 11』(2018) から 8 年ぶりのナンバリング新作で、シリーズ待望層の関心が高い",
          "2025 年 The Game Awards での初公開から Gamescom 2026、Nintendo Direct と段階的に情報を出し、発売 1 年半前から露出を積み上げている",
          "ブルースの操作可能化という長年の要望に応えた点が海外メディアで大きく取り上げられた",
          "amiibo の同時発売と 2027 年の 40 周年が重なり、物販も含めた展開が期待されている",
          "TGS2026 のカプコン展台で日本初の試遊が提供され、ファミ通×電撃の DAY01 にも単独セグメントが組まれている"
        ]
      },
      tags: ["新作発表", "定档", "横版动作", "カプコン", "2027年春"]
    },

    {
      id: "dragon-dogma-2-dark-arisen",
      kv: "assets/kv/dragon-dogma-2-dark-arisen.jpg",
      kvSrc: "pixelsinorbit.com",
      company: "Capcom",
      companyJp: "株式会社カプコン",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-09（発売当日）",
      capturedAt: "2026-10-09",
      title: { jp: "ドラゴンズドグマ 2 ダークアリズン", cn: "龙之信条 2：黑暗觉者", en: "Dragon's Dogma 2: Dark Arisen" },
      genre: "动作RPG（大型付费追加内容）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2026-10-09（発売済み。Nintendo Switch 2 は本体同梱のセット版のみ、他機種は拡張単体もあり）",
      releasePrecision: "日",
      summary: "《龙之信条 2》的付费大型扩张内容，2026-10-09 发售。PS5／Xbox Series X|S／Steam 上作为单独 DLC 提供，Switch 2 则是首次登陆任天堂硬件、以「本体＋扩张」的组合包形式发售。新舞台是北方被遗弃的雪原「诺干（Norgan）」，围绕神秘角色 Eir 与不死的堕落巨龙展开，新增两块早期章节：Lost Rites（建议 20 级左右）与 Forsaken Dominion（建议 40 级左右）。核心循环是「遗物远征」——从雪原带回的古代遗物交由村长 Jiera 鉴定，能开出性能随稀有度浮动的新武器防具，部分装备还会直接赋予全新战斗技能或强化既有技能。此外追加 12 座「Lost Rites」新迷宫、新敌（贝奥尔坎游牧战士、能喷冰息冻住目标的诺干巨人、冰龙 Fimbl）、可花钱雇来嗅出隐藏宝藏的凶狼 Freki，武器技能槽从 4 个扩到 6 个，并加入面对满级玩家的 Hard Mode。角色创建新增发型与纹身。",
      highlight: "【発売 2026-10-09】Nintendo Switch 2／PlayStation 5／Xbox Series X|S／PC（Steam）で発売。発売に合わせて津田健次郎ナレーションの特別映像も公開された。　卡普空把 2024 年原作的「不便」当成卖点来扩容：用雪原新区域＋遗物鉴定循环给通关后的角色一个继续变强的理由，同时首次把系列带上 Switch 2。",
      console: {
        status: "2026-10-09 発売済み（日本は 10-09 9:00 JST 配信）",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC（Steam）"],
        monetization: "買い切り。既存プレイヤー向けの拡張単体は 29.99 ドル、本体同梱のセット版は 49.99 ドル（北米価格。日本価格は現時点で未発表）。Switch 2 版は本体と拡張を同梱したセット版のみ",
        developer: "カプコン",
        publisher: "カプコン",
        region: "日本／北米／欧州（日本は 2026-10-09 9:00 JST 配信予定）",
        distribution: "ダウンロード（Switch 2 は本体同梱のセット版、PS5／Xbox Series X|S／PC は本体を持っている方向けの拡張単体 DLC も用意）",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        preOrder: { open: true, since: "受付中（発売日 2026-10-09）", reward: "予約特典は「ノーガン・ファッションセット：北方の装い」" },
        features: [
          "新リージョン「ノーガン」を追加。村落を拠点に、生存物資の管理・装備の強化・ポーンを休ませたうえで危険地帯へ踏み込む遠征ループが中心になる",
          "「遺物の鑑定」を軸にした成長システム。遠征で持ち帰った遺物を Jiera に鑑定させると、レアリティに応じた武器・防具や新スキルが手に入る",
          "本体エリアに 12 の新規ダンジョン「Lost Rites」を追加。歴代の覚者（アリズン）が遺した希少装備が眠る",
          "武器スキルの装着枠を 4 から 6 に拡張（無料タイトルアップデートでも本体側に適用済み）",
          "ステータスがカンスト付近の熟練プレイヤー向けに Hard Mode を追加。一度設定すると元に戻せない",
          "新たな敵としてベオルカンの遊牧戦士、冷気のブレスで凍結させるノーガンの巨人、氷の古龍フィンブルなどが登場。金貨を払えば凶狼 Freki が隠し宝を嗅ぎ当ててくれる",
          "キャラクタークリエイトに新ヘアスタイルとタトゥーを追加"
        ],
        synopsis: "『ドラゴンズドグマ 2』本編の後に広がる北方の物語。かつて古代の争いで滅びた文明の跡地に残る最後の安全な拠点・ノーガン集落を足がかりに、覚者は雪と氷に閉ざされた領域へ踏み込む。不死の堕ちた竜の秘密を追う謎の人物 Eir、遺物を鑑定する村の主 Jiera らと関わりながら、遺物がもたらす力を見つけていく。公式は「本編以上に緊張感と手応えのある戦い」を目指していると説明している。",
        ipSource: "『ドラゴンズドグマ』シリーズ（カプコン）。第 1 作は 2012 年発売、本編『ドラゴンズドグマ 2』は 2024 年 3 月発売",
        series: "第 1 作にも同名の拡張版『ドラゴンズドグマ ダークアリズン』(2013) が存在するが、本作はそれとは別に『ドラゴンズドグマ 2』向けに作られた新規コンテンツ。開発は本編のプレイヤーフィードバックを踏まえ、「より遊びやすく、より多くの内容」を方針に据えたと説明されている"
      },
      news: [
        { source: "Pixels In Orbit（遺物遠征サイクルの概要映像と無料タイトルアップデート）", url: "https://pixelsinorbit.com/news/dragons-dogma-2-dark-arisen-relic-expedition-gameplay-overview-trailer-september-1-2026-norgandian-settlement-jiera-appraisal-freki-direwolf-beorcan-warriors-norgan-giant-ice-dragon-fimbl-free-title-update-framerate-save-slots-weapon-skills-october-9-ps5-xbox-series-switch-2-steam" },
        { source: "VG Times（Capcom が Steam ページで公開した Q&A と Hard Mode）", url: "https://vgtimes.com/gaming-news/162752-capcom-reveals-dragons-dogma-2-dark-arisen-details-including-hard-mode.html" },
        { source: "Inven Global（ディレクター木下研人・プロデューサー平林良章インタビュー）", url: "https://www.invenglobal.com/articles/25344/dragons-dogma-2-dark-arisen-created-by-players-desire-to-fight-more" },
        { source: "Pixel Twelve（発売日・価格・プラットフォームの整理）", url: "https://pixeltwelve.com/articles/dragons-dogma-2-dark-arisen-release-date-expansion-upgrade" }
      ],
      videos: [
        { label: "遺物遠征サイクル ゲームプレイ概要トレーラー（Pixels In Orbit の記事内に埋め込み）", platform: "媒体", url: "https://pixelsinorbit.com/news/dragons-dogma-2-dark-arisen-relic-expedition-gameplay-overview-trailer-september-1-2026-norgandian-settlement-jiera-appraisal-freki-direwolf-beorcan-warriors-norgan-giant-ice-dragon-fimbl-free-title-update-framerate-save-slots-weapon-skills-october-9-ps5-xbox-series-switch-2-steam" },
        { label: "TGS2026 の Capcom Spotlight で追加情報を公開予定（2026-09-16 23:00 JST）", platform: "官方站", url: "https://www.capcom.co.jp/" }
      ],
      hype: {
        score: 70,
        signals: [
          "2024 年発売の本編は発売直後に 250 万本超を出荷した大型タイトルで、拡張の発表自体が海外メディアで広く報じられた",
          "本編で不評だった要素（フレームレート、セーブ枠、武器スキル枠の少なさ）を無料タイトルアップデートで先に手当てしてから拡張を出す段取りが、復帰層の評価を分けている",
          "シリーズ初の Nintendo Switch 2 参入となり、任天堂ハードしか持たない層にとっては新規参入の機会になる",
          "一方で「原作の不便さをどこまで残すか」をめぐる日米の意見差が制作者インタビューで明かされるなど、評価は拡張の内容次第という見方も強い",
          "TGS2026 のカプコン展台で日本初の一般試遊が実現し、10/09 の発売に向けて実機の手応えが伝わる場が用意された"
        ]
      },
      tags: ["追加内容", "DLC", "动作RPG", "カプコン", "Switch2初参入"]
    },

    /* -------------------------------------------------------
     * 2026-09-17 09:00 场 新增
     *   判据：发表日 / 发售日 / 重要进展落在 2026-07-17 ~ 2026-09-17 窗口内
     *   手游优先（konosuba-machisuba），主机・PC 为次要
     * ----------------------------------------------------- */

    {
      id: "konosuba-machisuba",
      kv: "assets/kv/konosuba-machisuba.jpg",
      kvSrc: "公式サイト",
      company: "KADOKAWA",
      companyJp: "株式会社KADOKAWA",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-10-05（KADOKAWA 公式 X で発売時期を 2026 年内から 2027 年 2 月へ変更と発表）",
      capturedAt: "2026-10-08",
      title: { jp: "この素晴らしい世界に祝福を！～この愛すべき街に繁栄を！～", cn: "为美好的世界献上祝福！～为这可爱的城镇献上繁荣！～", en: "KonoSuba: God's Blessing on This Wonderful World! - Prosperity to This Beloved City!" },
      genre: "異世界トラブル生活 RPG（3D バトル＋生活パート、基本無料＋アイテム課金）",
      platforms: ["iOS", "Android", "PC"],
      release: "2027年2月（日本先行、海外配信は未発表。発売日は未発表）",
      releasePrecision: "月",
      summary: "角川（KADOKAWA）以《为美好的世界献上祝福！》为原作推出的官方新作，简称「まちすば」，定位为「异世界麻烦生活 RPG」。舞台设在阿克塞尔，玩法由 3D 演出的战斗与日常／城镇生活两部分组成，战斗中用 3D 动画还原惠惠的爆裂魔法等角色标志性技能；剧情为完全原创，而非复刻动画或小说既有篇章。原作轻小说作者晓夏目亲自担任剧情监修，原作插画师三嶋黑音参与制作协力。手机版由角川自行发行，PC 版另定由 DMM GAMES 配信。",
      highlight: "【2026-10-05 発売延期】KADOKAWA が公式 X で、発売時期を「2026 年内」から 2027 年 2 月へ変更すると発表した（日付は未公表。開発・調整のための期間確保が理由で、事前登録と対応機種は変更なし）。　IP 持有方角川首次亲自下场做手游：原作作者监修剧情、原班声优回归，接替 2025 年初停服的《このすば Fantastic Days》。",
      mobile: {
        status: "事前登録受付中（発売時期は 2027 年 2 月へ変更）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり）",
        preReg: { open: true, since: "2026-07-26", reward: "日本国内の App Store / Google Play で事前登録を受付中（2026-07-26 開始、延期後も継続）。ティザー PV とキービジュアルは 7/26 公開。人数マイルストーン型の特典内容は公式発表待ち。" },
        developer: "未公表（KADOKAWA が企画・製作・配信。開発会社名は非公開）",
        publisher: "KADOKAWA（スマホ版）。PC 版は DMM GAMES で配信",
        region: "日本先行（海外配信は未発表）",
        distribution: "App Store / Google Play（日本）。PC 版は DMM GAMES",
        payment: [],
        ipSource: "©暁なつめ・三嶋くろね／KADOKAWA／このすば3製作委員会。原作は KADOKAWA 刊のライトノベル『この素晴らしい世界に祝福を！』（シリーズ累計 1,000 万部超）。IP ホルダーである KADOKAWA 自身が企画・配信を主導。",
        series: "本作は 2025 年初頭にサービス終了したスマホ向け『この素晴らしい世界に祝福を！ファンタスティックデイズ』以来、シリーズのスマホゲーム復帰作。同時期に TV アニメ第 4 期の 2027 年放送も発表され、アニメ10周年のタイミングでゲームとアニメを同時に打ち出している。2026-10-05 に発売時期を 2027 年 2 月へ変更した。",
        features: ["3D グラフィックによる戦闘と日常パート", "原作キャラの必殺技（めぐみんの爆裂魔法など）を 3D アニメで再現", "原作者・暁なつめ 監修による完全オリジナルストーリー", "原作声優陣が続投（カズマ／アクア／めぐみん／ダクネス）", "スマホ＋PC のクロスプラットフォーム展開、PC 版は DMM GAMES"],
        synopsis: "「異世界トラブル生活 RPG」と銘打ち、カズマと仲間たちの騒がしい日常と成り行き任せの冒険を描く。既存のアニメや原作のエピソードをなぞるのではなく、原作世界観の上に書き下ろされた新規の物語となる。",
        cast: "カズマ：福島潤／アクア：雨宮天／めぐみん：高橋李依／ダクネス：茅野愛衣（アニメ版から続投）"
      },
      news: [
        { source: "KADOKAWA 公式作品サイト", url: "https://konosuba-machisuba.com/" },
        { source: "Yomimono（PC 版 DMM GAMES 配信決定・TGS2026 ステージ情報／4Gamer・電ファミ・Game Spark・INSIDE の4社を出典）", url: "http://yomimono.id/konosuba-game-machisuba-pc-version-heads-to-dmm-games" },
        { source: "Anime United（KADOKAWA 発表・キャスト・世界観の整理）", url: "https://www.animeunited.com.br/noticias/ultimas/konosuba-novo-rpg-machisuba-4a-temporada-anime" },
        { source: "Anime World（TGS2026 ステージで主題歌 Machico「WOOHOO!」発表）", url: "https://animeworld.info/2026/09/20/konosuba-game-machisuba-theme-song-revealed-machico-s-new-track-woohoo" },
        { source: "Gacha Go!（KADOKAWA が 2026-10-05 に延期を発表／事前登録・対応機種は不変）", url: "https://gachago.com/?p=18312" },
      ],
      videos: [
        { label: "公式作品サイト（ティザー PV・キービジュアルを公開）", platform: "官方站", url: "https://konosuba-machisuba.com/" },
        { label: "Yomimono 报道（PC 版 DMM GAMES 配信决定＋9/20 TGS2026 特别舞台）", platform: "媒体", url: "http://yomimono.id/konosuba-game-machisuba-pc-version-heads-to-dmm-games" }
      ],
      hype: {
          score: 70,
        signals: [
          "アニメ10周年イベントで発表され、原作小説はシリーズ累計 1,000 万部超。同時に TV アニメ第 4 期（2027年）も告知され IP の勢いが高い",
          "原作者・暁なつめ がストーリー監修、原作イラストの三嶋くろね が製作協力、主要声優 4 名が続投と、原作準拠の体制が明示されている",
          "TGS2026 の DMM GAMES ブースで 9/20 15:00 から特別ステージを実施し、カズマ役の福島潤と KADOKAWA プロデューサーが登壇予定",
          "前作『ファンタスティックデイズ』が 2025 年初頭にサービス終了しており、シリーズのスマホ復帰作として既存ファンの関心が集まっている",
          "2026-10-05 に発売時期が 2026 年内から 2027 年 2 月へ延期され、開発と調整に時間をかける方針が示された"
        ]
      },
      tags: ["IP授权", "手游", "跨平台", "KADOKAWA", "TGS2026"]
    },

    {
      id: "stranger-than-heaven",
      kv: "assets/kv/stranger-than-heaven.jpg",
      kvSrc: "Steam ストアページ",
      company: "SEGA",
      companyJp: "株式会社セガ（開発：龍が如くスタジオ）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-16（第 1 章「小倉」のストーリートレーラーを公開）",
      capturedAt: "2026-10-17",
      title: { jp: "STRANGER THAN HEAVEN", cn: "异于天堂", en: "Stranger Than Heaven" },
      genre: "ストリートアクションアドベンチャー（多時代クロニクル）",
      platforms: ["PS5", "Xbox Series X|S", "PC(Steam)"],
      release: "2027-01-15（Game Pass 同時配信）",
      releasePrecision: "日",
      summary: "SEGA 旗下龍が如くスタジオ（曾用代号 Project Century）在 TGS2026 开幕之夜生配信中公开约 10 分钟的序章影像，并首次确定发售日为 2027 年 1 月 15 日，登陆 PS5／Xbox Series X|S／PC(Steam) 并同步加入 Game Pass。作品以日本近代史为舞台，横跨 1915 年福冈小仓、1929 年广岛吴市、1943 年大阪浪速区、1951 年静冈热海，以及 1965 年东京新宿的虚构街区神室町。主角大东诚为日美混血，故事讲述无家可归者在半个世纪里寻找归属的挣扎。",
      highlight: "【2026-10-16 Act 1「小倉」トレーラー】セガ／龍が如くスタジオが 2026-10-16 に第 1 章「小倉（1915 年）」のストーリートレーラーを公開した。主人公・大東誠がサンフランシスコから密航船オルフェウス号で小倉（福岡県）へ渡るまでを描き、船長オルフェウスを Snoop Dogg、小倉の実力者・八嶋平吾を大塚明夫が演じる。以降 1929 年呉・1943 年大阪ミナミ・1951 年熱海・1965 年新宿と 5 つの時代を順に紹介する連作トレーラーの第 1 弾。　【TGS2026】開幕之夜で約 10 分钟の序章影像を公開し発売日 2027-01-15（PS5／Xbox Series X|S／PC(Steam)・Game Pass 同時）を確定、日本ゲーム大賞 2026 フューチャー部門を受賞した。",
      news: [
        { source: "Anime News Network（TGS2026 Special Opening Night 直播内容）", url: "https://animenewsnetwork.com/news/2026-09-16/stranger-than-heaven-game-video-previews-opening-showbiz-combat/.241858" },
        { source: "Game8（开场影像与难度模式试玩解析）", url: "https://game8.co/articles/latest/stranger-than-heaven-sees-makoto-daito-eat-garbage-and-fight-police-in-intro-story-reveal" },
        { source: "Quest Board.JP（SEGA/ATLUS 展台 27 舞台・16 作品日程）", url: "https://quest-board.jp/en/quests/16-27-2026-000007653-000005397" },
        { source: "Yakuza Fan（SEGA 公式の Act 1: Kokura ストーリートレーラー公開を報じる）", url: "https://yakuzafan.com/news/yakuza-games/stranger-than-heaven/kokura-story-trailer-act-1-stranger-than-heaven" }
      ],
      videos: [
        { label: "Anime News Network 报道（含 TGS2026 开幕之夜公开的开场影像与官方评述）", platform: "媒体", url: "https://animenewsnetwork.com/news/2026-09-16/stranger-than-heaven-game-video-previews-opening-showbiz-combat/.241858" },
        { label: "Game8 报道（含序章求生玩法与警察冲突实机画面说明）", platform: "媒体", url: "https://game8.co/articles/latest/stranger-than-heaven-sees-makoto-daito-eat-garbage-and-fight-police-in-intro-story-reveal" }
      ],
      hype: {
        score: 90,
        signals: [
          "『龍が如く』ブランドを持つ RGG Studio の完全新規 IP で、TGS2026 開幕之夜の目玉として扱われた。発表直後に日米の主要媒体が一斉に報じている",
          "テーマ曲に Snoop Dogg、藤原聡、Ado、Tori Kelly が参加し、キャストに城田優・大塚明夫ら実力派が並ぶクロスメディア的な話題性がある",
          "菅原文太の CG キャラクター起用について、遺族の正式承諾と東映の素材提供を得たことを SEGA が明言しており、二次的なニュース価値が高い",
          "発売日が 2027-01-15 と具体化し、Netflix 実写映画化も進行中",
          "TGS2026 の「龍が如くスタジオ TV」特別番組と、9/19〜9/21 にわたる実機ステージ 4 本が告知され、会期中ずっと露出が切れない構成になっている"
        ]
      },
      tags: ["新IP", "主机", "TGS2026", "SEGA", "龙が如くスタジオ"]
    },

    {
      id: "akiba-lost",
      kv: "assets/kv/akiba-lost.jpg",
      kvSrc: "akibalost.com",
      company: "IzanagiGames",
      companyJp: "株式会社イザナギゲームズ（共同製作：日本テレビ／AX-ON）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-09（PC（Steam）版を 10-21 に配信すると発表）",
      capturedAt: "2026-10-09",
      title: { jp: "AKIBA LOST（アキバロスト）", cn: "秋叶原迷踪", en: "AKIBA LOST" },
      genre: "長編実写群像マルチアングル ADV（サスペンス）",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PS5", "PC(Steam)"],
      release: "2026-09-17（家庭用機は発売済み。PC（Steam）版は 2026-10-21 配信予定）",
      releasePrecision: "已发售",
      summary: "IzanagiGames 与日本电视台、AX-ON 共同制作的长篇实拍群像悬疑游戏，9 月 17 日发售，登陆 Nintendo Switch／Switch 2／PS5／Steam。故事围绕 13 年前秋叶原六名少女失踪的未解悬案「秋叶原神隐」，天才创作者新城大辉（北山宏光饰）宣布以此为题材制作游戏，随即再次发生失踪与威胁电话。玩法为可自由切换主角与六名女主角视角的「zapping」多视角叙事，选择会改变人物关系与事件走向，并包含「冻结系统」（某角色线暂停时推其他角色线来解冻）与 360 度相机调查。官方在发售前一天公开的特别预告明确标注「与剧版内容完全不同」。",
      highlight: "【Steam 版 2026-10-21】発売当日にプラットフォーム審査の都合で見送られた PC（Steam）版の配信日が 10-21 に決定。ローンチ割引を 10% から 20% へ拡大し、ギャラリーに相棒キャラのスチル 200 枚を追加、ドット絵の壁紙も配布する。　先播 6 集日剧、再卖游戏，却在发售前一天明说「游戏和剧完全不一样」：多视角分支＋冻结系统是剧版线性叙事做不到的部分。",
      news: [
        { source: "Quest Board.JP（发售日・价格・TGS2026 出展与玩法解析）", url: "https://quest-board.jp/en/quests/akiba-lost" },
        { source: "官方作品站", url: "https://akibalost.com/" }
      ],
      videos: [
        { label: "Quest Board.JP 报道（含发售前日特别预告的影像内容说明与玩法截图）", platform: "媒体", url: "https://quest-board.jp/en/quests/akiba-lost" },
        { label: "官方作品站（预告影像・追加情报）", platform: "官方站", url: "https://akibalost.com/" }
      ],
      hype: {
        score: 63,
        signals: [
          "日本テレビ・AX-ON との共同製作で、2026 年 1 月からドラマ版全 6 話が日本テレビ系で放送済み。ゲーム販売前にテレビで認知を作る異例の順序が話題になった",
          "北山宏光（元 Kis-My-Ft2）主演に加え、松村沙友理・小栗有以（AKB48）・宇垣美里ら出演陣が揃い、実写ゲームとしてのキャスト露出が大きい",
          "日本ゲーム大賞 2025 フューチャー部門を受賞しており、発売前から業界内の評価が高い",
          "TGS2026 に 30 台の試遊台を出展。ビジネスデイ初日から体験枠が用意されている"
        ]
      },
      tags: ["实拍ADV", "主机", "多视角", "IzanagiGames", "日本テレビ"]
    },

    {
      id: "melty-blood-twi-lumina",
      kv: "assets/kv/melty-blood-twi-lumina.jpg",
      kvSrc: "公式サイト",
      company: "Aniplex",
      companyJp: "株式会社アニプレックス（開発：FRENCH-BREAD）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-25（メイントレーラー公開・弓塚さつき参戦とシリーズ初のクロスプレイを発表）",
      capturedAt: "2026-11-26",
      title: { jp: "MELTY BLOOD: TWI-LUMINA", cn: "月姬格斗 TWI-LUMINA", en: "MELTY BLOOD: TWI-LUMINA" },
      genre: "2D 対戦格闘",
      platforms: ["PS5", "PS4", "Nintendo Switch 2", "Nintendo Switch", "Xbox One", "PC(Steam)"],
      release: "2027-04-22",
      releasePrecision: "日",
      summary: "TYPE-MOON《月姬》世界观下的 2D 对战格斗系列新作，由 Aniplex 发行、FRENCH-BREAD 开发，9 月 12 日公开新 PV 并确定 2027 年 4 月 22 日发售，登陆 PS5／PS4／Switch 2／Switch／Xbox One／Steam 六个平台。本作是对 2021 年《MELTY BLOOD: TYPE LUMINA》的全面翻新版：奈须蘑菇新写剧本，武内崇负责角色设计，新角色「莲」参战，并首次公开武内崇绘制的「白莲」。战斗系统追加 Act／Duel 两种操作模式与强化的 Rapid Beat，让不擅长指令输入的玩家也能上手。TGS2026 首日公布的试玩阵容为 7 名可操作角色（遠野志貴／アルクェイド／シエル／ロア／ネコアルク／マシュ／レン）。2026-11-25 的「TYPE-MOON TIMES MELTY BLOOD 最新情報スペシャル」公开主预告片与武内崇新绘主视觉，宣布新参战角色弓塚さつき（CV：田中美海）与系列首次跨平台对战；同时说明 Act／Duel 双操作体系、奈须蘑菇执笔的分支型「Grand Scenario」与风险回报型 Lumina Gauge，并开放数字豪华版预约（附三名新角色的播报员语音）。",
      highlight: "【11-25 新PV・弓塚さつき参戦・クロスプレイ対応】アニプレックスが「TYPE-MOON TIMES MELTY BLOOD 最新情報スペシャル」でメイントレーラーと武内崇描き下ろしのキービジュアルを公開し、新プレイアブル「弓塚さつき」（CV：田中美海）とシリーズ初のクロスプラットフォーム対戦を発表した。　Act／Duel の 2 操作体系（Act はボタン一つで必殺技が出る入門向け）、奈須きのこ執筆の分岐型「Grand Scenario」、攻撃力が上がる代わりに隙が増える Lumina Gauge も改めて解説。発売は 2027-04-22、PS5／PS4／Switch 2／Switch／Xbox One／Steam の 6 機種で 8 言語のテキストに対応する。",
      news: [
        { source: "Anime News Network プレスリリース（2026-11-26 メイントレーラー・弓塚さつき参戦・クロスプラットフォーム対戦・Grand Scenario・予約特典）", url: "https://www.animenewsnetwork.com/press-release/2026-11-26/2d-fighter-melty-blood-twi-lumina-key-visual-illustrated-by-takashi-takeuchi-and-latest-trailer-/.244215" },
        { source: "EventHubs（2026-11-25 レン／白レン／弓塚さつきのプレイ映像とクロスプレイ報道）", url: "https://www.eventhubs.com/news/2026/nov/25/trailers-len-satsuki-twi-lumina" },
        { source: "Games Press（Aniplex 官方新闻稿全文，含发售日・平台・官方站・预告片地址）", url: "https://www.gamespress.com/ru/New-Entry-in-MELTY-BLOOD-Series-2D-Fighter-MELTY-BLOOD-TWI-LUMINA-To-B" },
        { source: "Yomimono（発売日PV・操作モード・TGS2026 試遊／ANN・4Gamer・GAME Watch・Automaton を出典）", url: "https://www.yomimono.id/melty-blood-twi-lumina-sets-april-22-2027-release-and-white-len" }
      ],
      videos: [
        { label: "メイントレーラー（TYPE-MOON TIMES 2026-11-25 公開・弓塚さつき／Grand Scenario／クロスプレイ）", platform: "YouTube", url: "https://youtu.be/-itIG-yUwFA" },
        { label: "発売日発表トレーラー（Aniplex 官方新闻稿刊载的正式预告片）", platform: "YouTube", url: "https://youtu.be/901ronfe540" },
        { label: "公式サイト（MELTY BLOOD: TWI-LUMINA 英文官方站）", platform: "官方站", url: "http://meltyblood.twilumina-en.com/" },
        { label: "Steam 商店页（可查看预告影像与截图）", platform: "Steam", url: "https://store.steampowered.com/app/4113000/MELTY_BLOOD_TWILUMINA/" }
      ],
      hype: {
        score: 66,
        signals: [
          "『メルブラ』シリーズは 2021 年の TYPE LUMINA が 2024 年 6 月時点で 50 万本超を販売、Steam ユーザーレビュー 9,119 件で 88% の好評価を維持しており、続報への待機層が厚い",
          "奈須きのこ（シナリオ）・武内崇（キャラクターデザイン）という原作中核スタッフが揃い、新キャラ「白蓮」の初公開が発表の中心になった",
          "TGS2026（9/17-21）でアニプレックスブース（4号館 04-C04）とハピネットブース（6号館 06-N04）の 2 か所でシリーズ初の一般試遊を実施",
          "対応 6 プラットフォーム・8 言語という幅広い配信体制で、格闘ゲーム市場のグローバル展開を狙っている"
        ]
      },
      tags: ["格斗游戏", "主机", "TYPE-MOON", "アニプレックス", "TGS2026"]
    },

    {
      id: "crazy-taxi-world-tour",
      kv: "assets/kv/crazy-taxi-world-tour.jpg",
      kvSrc: "公式サイト",
      company: "SEGA",
      companyJp: "株式会社セガ",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 開幕日の任務挑戰舞台と、Xbox 放送での日本マップ公開）",
      capturedAt: "2026-09-17",
      title: { jp: "クレイジータクシー ワールドツアー", cn: "疯狂出租车 世界巡回", en: "Crazy Taxi: World Tour" },
      genre: "オープンワールド・アクションレーシング",
      platforms: ["PS5", "Xbox Series X|S", "Nintendo Switch 2", "PC(Steam)"],
      release: "2027年（具体的な日付は未発表）",
      releasePrecision: "年",
      summary: "SEGA 重启《疯狂出租车》系列的全新作，由系列创作者菅野健二回归执导。玩家驾驶主角 Axel 的出租车穿越五座世界城市，追查偷走其出租车的蒙面国际团伙，途中包含高空特技、载客与零工挑战。除单人剧情外提供跨平台多人对战，含 Pickup Race 与 Cops 'N' Cabbies 两种模式，均支持排位自动匹配与可调整规则的自定义房间，另保留经典计时赛 Arcade Mode 与车辆改装。9/17 的 Xbox TGS2026 放送公开了以日本为蓝本的新地图，并确认 PC／Xbox 版 2027 年推出。",
      highlight: "【TGS2026 9/17】Xbox 的 TGS2026 放送公开以日本为蓝本的新地图（PC／Xbox 2027）。　SEGA/ATLUS 展位（4 号馆 N01）开幕日起提供试玩，设等身大出租车摄影点与方向盘式街机试玩台；9/17 12:40「Mission Challenge」舞台由 SHAKA（ZETA DIVISION）×系列创始人菅野健二示范，9/19 14:30 另有实机演示。　系列创始人菅野健二回归执导，把「街机厅记忆」做成展位主体。",
      news: [
        { source: "Notebookcheck（TGS2026 出展确认・玩法与舞台日程）", url: "https://www.notebookcheck.net/Crazy-Taxi-World-Tour-confirmed-playable-at-Tokyo-Game-Show-2026.1400917.0.html" },
        { source: "Quest Board.JP（SEGA/ATLUS 展台 27 舞台・16 作品日程）", url: "https://quest-board.jp/en/quests/16-27-2026-000007653-000005397" }
      ],
      videos: [
        { label: "Notebookcheck 报道（含 SEGA 官方 TGS 试玩台与舞台节目说明）", platform: "媒体", url: "https://www.notebookcheck.net/Crazy-Taxi-World-Tour-confirmed-playable-at-Tokyo-Game-Show-2026.1400917.0.html" }
      ],
      hype: {
        score: 64,
        signals: [
          "2000 年前後のアーケード／ドリームキャスト期の記憶を持つ層が厚く、シリーズ復活そのものが話題になっている",
          "シリーズ生みの親である菅野健二の監督復帰が正式に告知され、オリジナルの音楽（The Offspring「All I Want」）を使った初公開映像も反響を呼んだ",
          "9/11-13 にクローズドネットワークテストを先行実施し、TGS2026 では 9/17 と 9/19 に 2 本のステージイベントを予定",
          "発売は 2027 年で具体日は未発表のため、期待度は現時点では中位に留まる",
          "TGS 開幕日のミッションチャレンジに SHAKA と菅野顕二が登壇し、9/19 の実機ステージと合わせて会期中に 2 本の露出が確保されている"
        ]
      },
      tags: ["系列复活", "主机", "TGS2026", "SEGA"]
    },
    {
      id: "attack-on-titan-3",
      kv: "assets/kv/attack-on-titan-3.jpg",
      kvSrc: "gaming-age.com",
      company: "Koei Tecmo（開発：オメガフォース）",
      companyJp: "株式会社コーエーテクモゲームス（開発：ω-Force）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-17（新ゲームトレーラー公開・各エディション予約受付中）",
      capturedAt: "2026-10-18",
      title: { jp: "進撃の巨人3", cn: "进击的巨人3", en: "Attack on Titan 3" },
      genre: "タクティカルハンティングアクション（原作全編を追体験）",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "Xbox Series X|S", "PC (Steam)"],
      release: "2026-12-10（世界同時）",
      releasePrecision: "日",
      summary: "Omega Force《进击的巨人》动作游戏三部曲的完结篇，由 コーエーテクモゲームス 于 2026 年 12 月 10 日全球同步发售，登陆 PS5／Nintendo Switch 2／Xbox Series X|S／PC(Steam)。本作不再从故事中段切入，而是把原作从调查兵团最初的壁外远征一路演绎到最终决战，玩家以可自定义的调查兵团士兵身份与艾伦、三笠、阿尔敏共同经历全篇，可与角色赠礼加深羁绊。立体机动动作进一步强化，新增部队编成系统与「壁外调查」玩法——在巨人控制区建立补给据点、管理瓦斯与刀刃资源把前线向外推进，另追加降低门槛的 Casual Mode。标准版／Steelbook 特装版／数字豪华版三版本已开放预约，数字豪华版含 72 小时抢先体验；MAPPA 制作的片头动画将在发售后的免费更新中追加。",
      highlight: "【2026-10-17 新トレーラー】原作の序盤から最終章までを通す構成、壁外調査の拠点づくりと装備資源の管理、巨人の新しい挙動が映像で示された。Standard 69.99 ドルに加え、SteelBook 仕様の Launch Edition とデジタルデラックス（アートブック・カスタマイズパック・72 時間アーリーアクセス）の 3 形態で予約受付中、前 2 作のセーブデータ特典も用意される。　三部曲完结篇把原作全篇一次讲完，用「壁外调查」的据点经营把狩猎循环向外推——MAPPA 片头动画只承诺发售后的免费更新，是这次少见的发行策略。",
      news: [
        { source: "PanAsiaBiz（2026-10-17 の新トレーラー・各エディションと価格・前作セーブ特典）", url: "https://panasiabiz.com/117865/attack-on-titan-3-new-trailer-shows-full-story-ahead-of-launch" },
        { source: "KOEI TECMO America 公式作品ページ（対応機種・2026-12-10 発売）", url: "https://www.koeitecmoamerica.com/attackontitan3/us/" },
        { source: "Game Developer（KOEI TECMO America 官方新闻稿全文：发售日与各版本）", url: "https://www.gamedeveloper.com/press-release/koei-tecmo-locks-in-dec-10-2026-release-date-for-attack-on-titan-3" },
        { source: "Gaming Age（发售日公布直播与首个实机影像）", url: "https://gaming-age.com/?p=117348/" },
        { source: "Enduins（TGS2026 首日发表汇总：12/10 定档与 9/20 舞台）", url: "https://www.enduins.com/news/tokyo-game-show-2026-day-1-biggest-announcements-so-far" }
      ],
      videos: [
        { label: "New Game Trailer（2026-10-17 公開／PanAsiaBiz 記事内に映像埋め込み）", platform: "媒体", url: "https://panasiabiz.com/117865/attack-on-titan-3-new-trailer-shows-full-story-ahead-of-launch" },
        { label: "Gameplay Reveal Trailer（KOEI TECMO AMERICA 官方公开，官方新闻稿页面内嵌）", platform: "媒体", url: "https://www.gamedeveloper.com/press-release/koei-tecmo-locks-in-dec-10-2026-release-date-for-attack-on-titan-3" },
        { label: "Gaming Age 报道（内含发售日公布直播与实机影像）", platform: "媒体", url: "https://gaming-age.com/?p=117348/" }
      ],
      hype: {
        score: 74,
        signals: [
          "シリーズ 2 作と TV アニメ『The Final Season』を経てきたファン層が厚く、完結編としての期待値が高い",
          "TGS2026 初日に発売日の再告知と専用ステージが組まれ、コーエーテクモ展台の 5 本の試遊タイトルに入っている",
          "MAPPA によるオープニングアニメを発売後の無償アップデートで追加すると発表され、購入後の話題作りが用意されている",
          "Famitsu 期待榜には登場しておらず、国内の話題は中位にとどまる"
        ]
      },
      tags: ["新作発表", "定档", "アクション", "IP授权", "TGS2026", "コーエーテクモ"]
    },
    {
      id: "atelier-karia",
      kv: "assets/kv/atelier-karia.jpg",
      kvSrc: "rpgsite.net",
      company: "Koei Tecmo（開発：ガスト）",
      companyJp: "株式会社コーエーテクモゲームス（開発：ガスト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 の Xbox 放送で新トレーラー公開／発売日は 9/8 に発表）",
      capturedAt: "2026-09-17",
      title: { jp: "カリアのアトリエ ～夜の王国と追憶の道標～", cn: "卡莉亚的炼金工房 ～夜之王国与追忆之道标～", en: "Atelier Karia: The Night Kingdom & the Guide of Memories" },
      genre: "錬金術 RPG（調合＋リアルタイム戦闘）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2027-02-25",
      releasePrecision: "日",
      summary: "《炼金工房》系列代号 A27 的最新作，承续《优米雅的炼金工房》的世界观与阿拉迪斯大陆，2027 年 2 月 25 日登陆 Switch 2／PS5／Xbox Series X|S／PC(Steam)。主角是失去记忆的炼金术士卡莉亚，她以「吞食万物并解析其性质」的独特能力在阿拉迪斯的地下世界寻找自己的过去。核心新系统是「风格切换」：吃下特定道具即可在 8 种以上风格间切换，外形与战斗方式同步改变（Ignis 强化火属性攻击但降低防御、Mermaid 转冰属性魔法但物理攻击下降），已解锁的风格在探索中也能用来破坏障碍或水上行走。探索追加「Interactive Field Actions」，可用道具远程采集、破坏障碍甚至直接攻击敌人；大型敌人战分前线队与支援队两个阶段。主要登场角色为 カリア（CV：浅見香月）、セルヴィオ・レクトール、フィーナ・ローゼン、ユミア・リースフェルト，新角色 ノエルク（CV：千葉翔也）与 ケレス。",
      highlight: "【TGS2026 9/17】Xbox 的 TGS2026 放送公开以《优米雅的炼金工房》回归角色 ルトガー／レンジャ 为主的新角色预告，两人已升格为阿拉迪斯开拓团的老练成员；本作同时是 コーエーテクモ 展台可试玩作品之一。　把「进食」既做成素材解析又做成战斗风格切换，系列第一次让主角的外形随吃下的东西改变——这是 A27 最大的赌注。",
      news: [
        { source: "KOEI TECMO Europe 官方新闻稿（发售日・平台・系统与角色说明）", url: "https://www.koeitecmoeurope.com/news/recover-your-past-in-atelier-karia-the-night-kingdom-the-guide-of-memories-releasing-25th-february-2027" },
        { source: "RPG Site（Xbox TGS2026 放送での新トレーラー報道）", url: "https://www.rpgsite.net/news/21423-atelier-karia-tgs-2026-rutger-lenja-trailer-new" },
        { source: "Xbox UK（Xbox TGS2026 放送の全発表まとめ）", url: "https://www.xboxuk.com/xbox-tokyo-game-show-2026-all-the-announcements-including-an-appearance-by-hideo-kojima" }
      ],
      videos: [
        { label: "公式トレーラー（KOEI TECMO Europe 公式ニュースに掲載）", platform: "官方站", url: "https://www.koeitecmoeurope.com/news/recover-your-past-in-atelier-karia-the-night-kingdom-the-guide-of-memories-releasing-25th-february-2027" },
        { label: "RPG Site 報道（ルトガー／レンジャ の新キャラクター映像を掲載）", platform: "媒体", url: "https://www.rpgsite.net/news/21423-atelier-karia-tgs-2026-rutger-lenja-trailer-new" }
      ],
      hype: {
        score: 70,
        signals: [
          "『アトリエ』シリーズは固定ファン層が厚く、前作『ユミアのアトリエ』から約 2 年でのナンバリング新作となる",
          "TGS2026 のコーエーテクモ展台で試遊できる作品に入り、Xbox の TGS 放送でも新トレーラーが流れた",
          "「食べて姿と戦い方が変わる」仕様が発表直後から話題になり、実装前に問卷調査まで行ったことが説明されている",
          "発売は 2027-02-25 で、TGS 会期中の話題としては中位"
        ]
      },
      tags: ["新作発表", "定档", "RPG", "錬金術", "コーエーテクモ", "TGS2026"]
    },
    {
      id: "gundam-rogue-orbit",
      kv: "assets/kv/gundam-rogue-orbit.jpg",
      kvSrc: "公式サイト",
      company: "Bandai Namco（開発・発売とも自社）",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-20（日本ゲーム大賞 2026 フューチャー部門 受賞）",
      capturedAt: "2026-09-20",
      title: { jp: "GUNDAM 異軌征途", cn: "高达 异轨征途", en: "GUNDAM ROGUE ORBIT" },
      genre: "高速アクション（新ガンダム宇宙「RG Project」）",
      platforms: ["PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2027-03-05",
      releasePrecision: "日",
      summary: "万代南梦宫自研自发的高达新作动作游戏，2027 年 3 月 5 日登陆 PS5／Xbox Series X|S／PC(Steam)，与同属新宇宙「RG Project」的动画《機動戦士ガンダム RG XARX-ZERO》同步展开。作品刻意抛开系列近 50 年的既有世界观，改为人类与外星生命体「啟示（Apocalypse）」的种族存亡之战，采用接近写实而非动画色调的渲染，追求「照片级写实＋动作游戏」的 3A 体验。制作人富山勇也（《噬神者3》制作人）与总监芹泽义行强调高达的三大核心（战争／机动战士／人间戏剧）不变，但把「机动战士」的本质收束为「人乘坐的二足步行战斗兵器」，并加入第一人称驾驶舱演出；敌方巨大且可部位破坏，战斗节奏接近共斗狩猎。开发团队称完整攻略终盘内容约需 10 小时，支援单人挑战与多人协力。",
      highlight: "【日本ゲーム大賞 9/20】フューチャー部門（未発売の TGS2026 出展作 537 作品から一般投票で 10 本）を受賞。　【TGS2026 9/17】TGS2026 前后日中各媒体相继公开试玩与开发阵合同采访（上海先行试玩会为 8/19），Bandai Namco 展台亦把本作列为可试玩作品。　万代南梦宫自研自发、与动画共用「RG Project」新宇宙：比起机体情怀，更押注「人与地球外生命体对垒」的写实动作路线，目标是把不熟悉高达的动作游戏玩家拉进来。",
      news: [
        { source: "Automaton Media（開発陣インタビュー：新規世界観と写真級写実の狙い）", url: "https://automaton-media.com/en/news/gundam-rogue-orbit-is-designed-for-action-gamers-aiming-to-lower-the-barrier-to-entry-created-by-gundams-decades-of-past-shows-devs-say" },
        { source: "CBR（プロデューサー追加インタビュー：終盤コンテンツと協力プレイ）", url: "https://www.cbr.com/gundam-rogue-orbit-developer-endgame-clear-6-hours" },
        { source: "遊戲狂／gamemad（日中メディア合同インタビュー全文）", url: "https://gamemad.com/news/144286" }
      ],
      videos: [
        { label: "Automaton 報道（開発インタビューと公式映像の説明）", platform: "媒体", url: "https://automaton-media.com/en/news/gundam-rogue-orbit-is-designed-for-action-gamers-aiming-to-lower-the-barrier-to-entry-created-by-gundams-decades-of-past-shows-devs-say" },
        { label: "遊戲狂 報道（先行試遊会の内容と開発陣インタビュー）", platform: "媒体", url: "https://gamemad.com/news/144286" }
      ],
      hype: {
        score: 76,
        signals: [
          "ガンダムは 2029 年に 50 周年を迎える前に、バンダイナムコが完全新規世界観で挑む大型タイトルとして発表された",
          "TGS2026 前に上海で海外メディア向けの先行試遊会を実施し、日中両語圏の媒体が同一インタビューを一斉に掲載した",
          "アニメ『機動戦士ガンダム RG XARX-ZERO』と世界観を共有し、ゲームとアニメを同時に立ち上げる計画が明言されている",
          "Famitsu 期待榜には未登場で、国内コンシューマー側の話題はこれから"
        ]
      },
      tags: ["新作発表", "定档", "アクション", "ガンダム", "バンダイナムコ", "RG Project"]
    },
    {
      id: "bloodstained-scarlet-engagement",
      kv: "assets/kv/bloodstained-scarlet-engagement.jpg",
      kvSrc: "psu.com",
      company: "ArtPlay（開発）／505 Games（発売）",
      companyJp: "株式会社アートプレイ（開発）／505 Games（発売）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 の Xbox 放送で新ゲームプレイ映像を公開）",
      capturedAt: "2026-09-17",
      title: { jp: "Bloodstained: The Scarlet Engagement", cn: "血污：绯红誓约", en: "Bloodstained: The Scarlet Engagement" },
      genre: "探索型 2.5D アクション（メトロイドヴァニア）",
      platforms: ["PlayStation 5", "Xbox Series X|S", "PC (Steam / Epic Games Store)"],
      release: "2027年（具体的な日付は未発表）",
      releasePrecision: "年",
      summary: "《血污：夜之仪式》的前传，由五十岚孝司主导的 ArtPlay 开发、505 Games 发行，2027 年推出，登陆 PS5／Xbox Series X|S／PC(Steam・Epic Games Store)。舞台回到 16 世纪被恶魔笼罩的英格兰，讨伐队连日受挫后，教会战斗团「黑狼团」的莱昂纳多与王国骑士团「白鹿团」的最后幸存者亚历山大联手攻入魔王埃利亚斯统治的「无形之城」。作品把系列史上规模最大的地图做成探索舞台，从晨光、烈日、暮色到月夜的光影会随时间流转，战斗追加可切换的战斗风格与双人合体技。项目原定 2026 年发售，因打磨品质延期至 2027 年；参与过系列制作的创意总监 飯田周太郎 于 2026 年 2 月去世，五十岚表示会完成其原有的构想，本作被视为其遗作。",
      highlight: "【TGS2026 9/17】Xbox 的 TGS2026 放送公开新的实机影像，2.5D 高速动作与在受诅咒大陆上推进的 Leo／Alex 战斗首次成段披露。　2026 年延期至 2027 年、且企划交接者 飯田周太郎 已故——IGA 明言「会做到完成」，这份遗作定位让每次新情报都带着额外分量。",
      news: [
        { source: "Xbox UK（Xbox TGS2026 放送全発表まとめ：ArtPlay の新実機映像）", url: "https://www.xboxuk.com/xbox-tokyo-game-show-2026-all-the-announcements-including-an-appearance-by-hideo-kojima" },
        { source: "PSU（2027 年への延期告知と開発状況）", url: "https://www.psu.com/news/bloodstained-the-scarlet-engagement-release-delayed-to-2027/" }
      ],
      videos: [
        { label: "Xbox TGS2026 放送まとめ（Bloodstained 新ゲームプレイ映像の掲載元）", platform: "媒体", url: "https://www.xboxuk.com/xbox-tokyo-game-show-2026-all-the-announcements-including-an-appearance-by-hideo-kojima" },
        { label: "延期告知と開発状況の報道（IGA のビデオメッセージ内容を掲載）", platform: "媒体", url: "https://www.psu.com/news/bloodstained-the-scarlet-engagement-release-delayed-to-2027/" }
      ],
      hype: {
        score: 62,
        signals: [
          "『Bloodstained: Ritual of the Night』は 200 万本超を販売した作品で、前伝としての関心が高い",
          "TGS2026 の Xbox 放送で新ゲームプレイ映像が公開され、日本の開発スタジオとして明示的に紹介された",
          "クリエイティブディレクター飯田周太郎の逝去と、五十嵐孝司の健康問題を経ての続報であり、シリーズファンの注目度が高い",
          "発売時期は 2027 年で具体日未発表、Famitsu 期待榜にも未登場のため数値面の裏付けは弱い"
        ]
      },
      tags: ["新作発表", "延期", "メトロイドヴァニア", "ArtPlay", "TGS2026"]
    },
    {
      id: "holovillage-our-cozy-days",
      kv: "assets/kv/holovillage-our-cozy-days.jpg",
      kvSrc: "公式サイト",
      company: "COVER（Holo Indie）／開発：Roboqlo",
      companyJp: "カバー株式会社（Holo Indie）／開発：Roboqlo",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-22（Nintendo Switch 2 版が予定どおり発売）",
      capturedAt: "2026-10-22",
      title: {
        jp: "holoVillage: Our Cozy Days（ぷちホロの村）",
        cn: "holoVillage: Our Cozy Days",
        en: "holoVillage: Our Cozy Days"
      },
      genre: "スローライフシミュレーション＋ダンジョン探索",
      platforms: [
        "PC (Steam)",
        "Nintendo Switch 2"
      ],
      release: "2026-10-22（Nintendo Switch 2 版・税込 2,900 円で発売済み）／PC (Steam) 版は 2026-04-24 配信済み",
      releasePrecision: "日",
      summary: "由 カバー 旗下 holo Indie 发行、Roboqlo 开发的 hololive 官方慢生活模拟游戏。PC(Steam) 版已于 2026 年 4 月 24 日上线，Nintendo Switch 2 版于 2026 年 9 月公布，2026-10-15 起开放预约、发售日定为 2026-10-22（税后 2,900 日元，ニンテンドー e ショップ 销售）。玩家与 hololive 成员的 Q 版形象共同经营村庄：耕作、钓鱼、采矿、制作道具、开店买卖；村外有敌人、多阶段迷宫与头目，可用不同武器种类、锻造强化装备并搭配职业能力树。可邀请成员入住村庄、帮忙农活、换装与合影，随好感度提升获得角色专属档案卡与家具。发售时收录超过 1,800 种家具与 1,300 种以上服装及角色部件，家具可多层堆叠与上墙，房间设计可上传服务器供他人参观；共 47 名 hololive 成员登场，支持日语与英语。",
      highlight: "【Switch 2 版 本日発売 10/22】COVER の創作ゲームブランド「holo Indie」（運営 CCMC）の『holoVillage: Our Cozy Days（ぷちホロの村）』Nintendo Switch 2 版が、予定どおり 2026-10-22 にニンテンドー e ショップで発売された（税込 2,900 円）。　PC (Steam) 版は 2026-04-24 に配信済みで、本体が観測期間より前のため他機種版の展開として記録する。47 名のホロライブタレントが二頭身キャラクターで登場し、日本語・英語に対応する。",
      news: [
        { source: "Yomimono（ASCII.jp・INSIDE・PANORA 発の報道を集約：Switch 2 版の 10-22 発売と税込 2,900 円）", url: "http://yomimono.id/holo-indie-s-puchi-holo-no-mura-launches-on-nintendo-switch-2" },
        { source: "Yomimono（ASCII.jp・PANORA 発の報道を集約：Switch 2 版の予約受付開始と 2026-10-22・税込 2,900 円）", url: "http://yomimono.id/holo-indie-s-puchi-holo-no-mura-opens-nintendo-switch-2-preorders" },
        { source: "Nintendo Everything（Switch 2 版発表と作品概要）", url: "https://nintendoeverything.com/holovillage-our-cozy-days-coming-to-nintendo-switch-2/" },
        { source: "Nintendo News Hub（発売時期・収録要素・夏季アップデートの整理）", url: "https://www.nintendonewshub.com/news/holovillage-our-cozy-days-coming-to-nintendo-switch-2" },
        { source: "Universo Nintendo（PC 版配信日 2026-04-24 と日本国内での 2026 年内発売）", url: "https://universonintendo.com/holovillage-our-cozy-days-e-anunciado-para-o-switch-2-e-chega-ainda-em-2026-no-japao" }
      ],
      videos: [
        { label: "公式トレーラー（Nintendo Everything の記事内に掲載）", platform: "媒体", url: "https://nintendoeverything.com/holovillage-our-cozy-days-coming-to-nintendo-switch-2/" }
      ],
      hype: {
        score: 63,
        signals: [
          "ホロライブは VTuber 市場で最大級の IP で、2026 年は 9 周年と『hololive Dreams』の世界展開で露出が続いている",
          "Switch 2 版の発売日が 2026-10-22、税込 2,900 円に確定し、予約受付が 2026-10-15 に始まった",
          "PC 版が先行配信済みで、Switch 2 版は移植としての完成度に関心が向く",
          "発売直前に控えているため、ウィッシュリスト数などの追加シグナルは現時点で公開されていない"
        ]
      },
      tags: [
        "シミュレーション",
        "ホロライブ",
        "Switch 2",
        "Holo Indie",
        "移植"
      ]
    },
    {
      id: "physint",
      kv: "assets/kv/physint.jpg",
      kvSrc: "sea.ign.com",
      company: "Kojima Productions（開発）／Xbox Game Studios（発売）",
      companyJp: "株式会社コジマプロダクション（開発）／Xbox Game Studios（発売）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 の Xbox 放送で主演俳優と主要キャストを発表）",
      capturedAt: "2026-09-17",
      title: { jp: "PHYSINT", cn: "PHYSINT", en: "PHYSINT" },
      genre: "アクションエスピオナージ（ステルス諜報）",
      platforms: ["未発表"],
      release: "未発表（発売日・対応機種とも公式に未発表）",
      releasePrecision: "未定",
      summary: "小岛工作室与小岛秀夫的全新谍报动作游戏。2024 年与 PlayStation 合作公布后，发行权转由 Xbox Game Studios 承接，微软与小岛工作室同时在电影・电视剧领域展开合作。2026 年 9 月 17 日的 Xbox TGS2026 放送中，小岛秀夫亲自登场公布主演为瑞典演员 Bill Skarsgård，并公开由他本人拍摄的新海报（与 Charlee Fraser 同框）；其余主要阵容为 Charlee Fraser、Don Lee 与 浜辺美波。小岛称本作是其 40 余年生涯的集大成，目标是重新定义「动作谍报」类型；此前因 SAG 罢工中断的动作捕捉与 ADR 录音已于 2026 年恢复，选角、扫描与外部创作者的合作均按计划推进。对应机种与发售日仍未发表。",
      highlight: "【TGS2026 9/17】Xbox 的 TGS2026 放送压轴由小岛秀夫登场，正式公布主演 Bill Skarsgård 与共演 Charlee Fraser・Don Lee・浜辺美波，并公开他本人拍摄的新海报。　从 PlayStation 转到 Xbox Game Studios 发行的大型项目，被小岛定位为「40 余年生涯的集大成」；但对应机种与发售日仍挂空。",
      news: [
        { source: "Xbox Wire（公式発表：主演キャストと小島秀夫コメント全文）", url: "https://news.xbox.com/en-us/2026/09/17/physint-lead-role-bill-skarsgard-kojima-productions-xbox" },
        { source: "IGN Southeast Asia（Xbox TGS2026 放送のキャスト発表映像）", url: "https://sea.ign.com/hideo-kojima-action-espionage-project/248994/physint-official-cast-reveal-video-xbox-tgs-2026-broadcast" }
      ],
      videos: [
        { label: "PHYSINT – Official Cast Reveal Video（Xbox TGS 2026 Broadcast、IGN 掲載）", platform: "媒体", url: "https://sea.ign.com/hideo-kojima-action-espionage-project/248994/physint-official-cast-reveal-video-xbox-tgs-2026-broadcast" },
        { label: "Xbox Wire 公式記事（新ポスターと発表全文）", platform: "官方站", url: "https://news.xbox.com/en-us/2026/09/17/physint-lead-role-bill-skarsgard-kojima-productions-xbox" }
      ],
      hype: {
        score: 80,
        signals: [
          "小島秀夫の新規 IP であり、2024 年の発表以来 2 年ぶりの具体的なキャスト情報として世界の媒体が一斉に報じた",
          "PlayStation から Xbox Game Studios へパブリッシングが移管した経緯そのものが業界ニュースとして扱われている",
          "Bill Skarsgård（『IT』のペニーワイズ）の起用が映画ファン層にも届く、クロスメディア的な話題性がある",
          "対応機種と発売日がいまだ未発表でプレイアブル情報もなく、期待度の上限は読めない"
        ]
      },
      tags: ["新作発表", "小島プロダクション", "Xbox", "俳優起用", "TGS2026"]
    },
    {
      id: "ninjala-2-uncharted-planet",
      kv: "assets/kv/ninjala-2-uncharted-planet.jpg",
      kvSrc: "公式サイト",
      company: "GungHo Online Entertainment（開発・発売）",
      companyJp: "ガンホー・オンライン・エンターテイメント",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 ガンホー展台で日本最大規模の試遊 40 台を公開）",
      capturedAt: "2026-09-18",
      title: { jp: "ニンジャラ2 未知なる惑星", cn: "泡泡糖忍战2：未知行星", en: "Ninjala 2: The Uncharted Planet" },
      genre: "オープンワールド・ニンジャガムアクション",
      platforms: ["Nintendo Switch 2"],
      release: "2027年春",
      releasePrecision: "季",
      summary: "《泡泡糖忍战》（Ninjala）时隔约 6 年的正统续作，也是系列首次从 PvP 竞技彻底转为开放世界动作。禁忌封印被打破后，WNA 学园整座被传送到未知行星，玩家扮演学园的年轻忍者，与同伴一边求生一边寻找回地球的路。泡糖仍是核心能力：可化身钩索高速移动、拉成滑索穿越地形、吹胀漂浮；战斗可把泡糖变成锤子、溜溜球等武器，还能施展忍术召唤机器人伙伴，对抗异星生物与巨型 Boss。支持单人游玩与最多 4 人线上／邻近主机合作，作品定位为两部曲的第一章。2026 年 6 月 9 日 Nintendo Direct 首次公开，2027 年春季 Switch 2 独占发售；本届 TGS 提供日本最大规模的 40 台试玩机。",
      highlight: "【TGS2026 9/18】ガンホー展台（6 号馆 06-C06）以 40 台试玩机提供日本最大规模的《ニンジャラ2》试游，行星探索／摄影两条路线任选；试玩可抽含 Switch 2 本体与 HORIPAD TURBO 的「ガムガチャ」，并首次举办系列概念设定画展。　从 PvP 竞技转为开放世界 PvE，是系列最大的一次玩法转向；泡糖的钩索／滑索／漂浮三态移动仍是探索主轴。",
      console: {
        status: "2027年春発売予定",
        os: ["Nintendo Switch 2"],
        monetization: "未発表",
        developer: "ガンホー・オンライン・エンターテイメント",
        publisher: "ガンホー・オンライン・エンターテイメント",
        region: "日本・北米・欧州ほか（日本語・英語・簡体字・繁体字など多言語対応）",
        distribution: "未発表（Nintendo Switch 2 専用タイトル）",
        stores: ["Nintendo eShop"],
        features: [
          "ニンジャガムによるオープンワールド探索（フック移動・ジップライン・風船浮遊）",
          "ガムをハンマーやヨーヨーに変形させた近接戦闘と、忍術によるロボット召喚",
          "武器属性・アイテムクラフト・料理システムでクエストを任意順に攻略",
          "ソロ／最大 4 人のローカル・オンライン協力プレイに対応",
          "二部作構成の第一章（続編となる第二章は後日）"
        ],
        synopsis: "舞台は WNA 学園。謎の人物にそそのかされて禁忌の封印が破られ、学園ごと見知らぬ惑星へ飛ばされてしまう。同時にゼノス軍の「プライム・テトラッド」が解き放たれ、生徒たちは地球へ帰る道を探しながら、自分の中に眠る運命と向き合っていく。",
        cast: "未発表（前作からルーシー、ベレッカ、ヴァンらが再登場）",
        ipSource: "ガンホーの自社オリジナル IP。TV アニメも放送中の『ニンジャラ』シリーズ",
        series: "前作『ニンジャラ』は 2020 年配信開始、2024 年時点で累計 1,100 万ダウンロード超。本作は約 6 年ぶりの続編で二部作の第一章"
      },
      news: [
        { source: "GungHo 官方新闻稿（TGS2026 出展与发表）", url: "https://gunghoonline.com/2026/09/17/ninjala-2-the-uncharted-planet-comes-to-tokyo-game-show-2026-as-gungho-shadow-drops-chit-chat-party-and-screens-b-l-u-e-nova/" },
        { source: "Saiga NAK（TGS2026 ガンホーブース・ガムガチャ賞品一覧）", url: "https://saiganak.com/event/tgs2026-gungho-booth-ninjala2-announcement/" },
        { source: "Quest Board.JP（3 タイトル出展と配信スケジュール）", url: "https://quest-board.jp/en/quests/2026-000002169-000025063" }
      ],
      videos: [
        { label: "ニンジャラ2 公式サイト（キービジュアル・PV）", platform: "官方站", url: "https://ninjala2thegame.com/" },
        { label: "Saiga NAK 报道（TGS2026 展台与试玩特典）", platform: "媒体", url: "https://saiganak.com/event/tgs2026-gungho-booth-ninjala2-announcement/" },
        { label: "GungHo 官方新闻稿（PV 与プレスアセット案内）", platform: "官方", url: "https://gunghoonline.com/2026/09/17/ninjala-2-the-uncharted-planet-comes-to-tokyo-game-show-2026-as-gungho-shadow-drops-chit-chat-party-and-screens-b-l-u-e-nova/" }
      ],
      hype: {
        score: 62,
        signals: [
          "2026-06-09 の Nintendo Direct で発表され、Switch 2 独占の主要タイトルとして任天堂系メディアが継続的に追跡している",
          "TGS2026 で 40 台の試遊台を用意する日本最大規模のプレイアブル出展を実施",
          "前作は累計 1,100 万 DL、TV アニメも継続中で知名度の土台がある",
          "価格と配信方法が未発表で、事前登録など数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "Switch2独占", "オープンワールド", "ガンホー", "TGS2026"]
    },
    {
      id: "chit-chat-party",
      kv: "assets/kv/chit-chat-party.jpg",
      kvSrc: "公式サイト",
      company: "GungHo Online Entertainment（発売）／Alim Co., Ltd.（開発）",
      companyJp: "ガンホー・オンライン・エンターテイメント（発売）／株式会社アリム（開発）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 ガンホー展台で電撃発表・同日発売）",
      capturedAt: "2026-09-18",
      title: { jp: "Chit Chat Party!", cn: "闲聊派对", en: "Chit Chat Party!" },
      genre: "協力コミュニケーション・パーティゲーム",
      platforms: ["Nintendo Switch 2"],
      release: "2026-09-17（Nintendo Switch 2 ダウンロード専売・9.99 USD／北米表記は 9月16日）",
      releasePrecision: "日",
      summary: "GungHo 发行、Alim 开发的 Switch 2 独占合作交流派对游戏，9/17 于 TGS2026 电击发表并同日开卖（数字版 9.99 美元）。最大特点是把 Switch 2 内置语音功能「GameChat」本身变成玩法：三款小游戏都必须靠嘴沟通——「西瓜大乱斗」用声音引导蒙眼队友找到西瓜、「快递冲刺」一人读地图一人送件、「幽灵狩猎」用监控画面定位宅邸里的幽灵再合力驱赶。支持 1-4 人，含单人练习模式与观战位，线上游玩需 Nintendo Switch Online 与 GameChat。官方定位为「沟通顺了很好玩，沟通岔了就是一团乱」的合家欢作品，支持 11 种语言。",
      highlight: "【TGS2026 9/18】ガンホー展台（06-C06）三款出展作品之一，也是唯一「发表即已发售」的一作；公众日（9/19-21）安排四场主播直播（Fruits Punch／ユラネコ／パンサー／エブリデイ＋MC 坂本麻子）。　把主机内置语音功能直接做成游戏机关注入，是第三方对任天堂新硬件功能的少见用法。",
      console: {
        status: "発売中（2026-09-17）",
        os: ["Nintendo Switch 2"],
        monetization: "買い切り（9.99 USD）",
        developer: "Alim Co., Ltd.（株式会社アリム）",
        publisher: "ガンホー・オンライン・エンターテイメント",
        region: "グローバル（日本語・英語・簡体字・繁体字・韓国語など 11 言語対応）",
        distribution: "ダウンロード専売",
        stores: ["Nintendo eShop"],
        features: [
          "GameChat の音声そのものが攻略手段になる 3 つの協力ゲームを収録",
          "「スイカわり」：目隠しの相棒を声だけでスイカへ誘導する",
          "「デリバリーダッシュ」：地図を読む役と荷物を運ぶ役に分かれて配達",
          "「ゴーストハント」：監視カメラ映像から屋敷のゴーストを特定して追い出す",
          "1〜4 人プレイ、ソロ練習モードと観戦ロールに対応"
        ],
        synopsis: "息が合えば最高に楽しいが、少し噛み合わなければ大混乱。GameChat で作戦を相談しながら、声とチームワークだけで課題をクリアしていく協力コミュニケーションゲーム。家族や友人とでも、練習モードでひとりでも遊べる。",
        cast: "公式発表なし",
        ipSource: "ガンホーの新規オリジナル IP",
        series: "開発は『メビウス ファイナルファンタジー』『ブレイブリーデフォルト』シリーズなどを手がけたアリム。同社にとって久々の家庭用新規 IP となる"
      },
      news: [
        { source: "GungHo 官方新闻稿（電撃発表・同日発売）", url: "https://gunghoonline.com/2026/09/17/ninjala-2-the-uncharted-planet-comes-to-tokyo-game-show-2026-as-gungho-shadow-drops-chit-chat-party-and-screens-b-l-u-e-nova/" },
        { source: "Nintendo 官方商品页（発売日・収録言語・プレイ人数）", url: "https://www.nintendo.com/us/store/products/chit-chat-party-switch-2/" },
        { source: "Gematsu 作品页（発売日と 3 ゲームの内容）", url: "https://www.gematsu.com/games/chit-chat-party" }
      ],
      videos: [
        { label: "Nintendo 官方商店页（预告影像・游戏详情）", platform: "Nintendo eShop", url: "https://www.nintendo.com/us/store/products/chit-chat-party-switch-2/" },
        { label: "公式サイト", platform: "官方站", url: "https://chitchatparty.gungho.jp/" },
        { label: "Gematsu 作品页（概要与平台情報）", platform: "媒体", url: "https://www.gematsu.com/games/chit-chat-party" }
      ],
      hype: {
        score: 55,
        signals: [
          "発表と同時に配信開始という「シャドウドロップ」形式で、TGS 初日の話題の一つになった",
          "任天堂の新ハード機能（GameChat）をそのまま遊びにした点が独自の切り口として報じられた",
          "価格 9.99 USD の低価格帯で家族・カジュアル層への間口が広い",
          "事前登録や配信前の数値シグナルが存在せず、期待度の裏付けは限定的"
        ]
      },
      tags: ["新作発表", "Switch2独占", "パーティゲーム", "電撃配信", "TGS2026"]
    },
    {
      id: "hello-kitty-party-land",
      kv: "assets/kv/hello-kitty-party-land.jpg",
      kvSrc: "sanrio-games.jp",
      company: "サンリオ（Sanrio Games）",
      companyJp: "株式会社サンリオ（Sanrio Games）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（サンリオゲームスが TGS2026 に初出展し、発売前の試遊を公開）",
      capturedAt: "2026-09-18",
      title: { jp: "Hello Kitty パーティランド", cn: "Hello Kitty 派对乐园", en: "Hello Kitty Party Land" },
      genre: "協力パーティゲーム（ミニゲーム集）",
      platforms: ["Nintendo Switch", "Nintendo Switch 2"],
      release: "2026-10-29",
      releasePrecision: "日",
      summary: "三丽鸥首个自营游戏品牌「Sanrio Games」的处女作，Nintendo Switch／Switch 2 派对游戏，2026 年 10 月 29 日发售。收录 145 名以上三丽鸥角色与 45 款以上迷你游戏，设计核心是合作而非竞争——官方称这延续了「みんななかよく（大家好好相处）」的品牌理念，并特意让 1986 年登场、周边化机会极少的「梅婆婆」等角色登场。除迷你游戏外含虚拟形象自定义、镇内互动、棋盘模式与贴纸册，支持 1-4 人与 9 种语言。三丽鸥在过去只把角色授权给外部游戏公司，本作起改为自社主导企划与开发，目标 3 年内推出 10 款游戏；TGS2026 上 Sanrio Games 首次参展，本作同时出展一般展区与家庭游戏区（Family Game Park）并提供发售前试玩。",
      highlight: "【TGS2026 9/18】サンリオゲームス首次参展 TGS2026，本作在一般展区与家庭游戏区双区提供发售前试玩，试玩者赠 Hello Kitty／シナモロール／ポムポムプリン 的 TGS2026 限定设计遮阳帽；三丽鸥角色同时被 CESA 指定为家庭游戏区官方大使。　把 IP 授权模式改为自社主导企划与开发（「由三丽鸥主导，才能保证我们想要的表达质量」），以 3 年 10 款为目标——本作是这个战略的第一张牌。",
      console: {
        status: "2026-10-29 発売予定",
        os: ["Nintendo Switch", "Nintendo Switch 2"],
        monetization: "買い切り（価格は公式発表待ち）",
        developer: "株式会社サンリオ（Sanrio Games）",
        publisher: "株式会社サンリオ（Sanrio Games）",
        region: "日本・海外（英語・スペイン語・フランス語・韓国語など 9 言語対応）",
        distribution: "未発表（パッケージ／ダウンロードの別は公式未公表）",
        stores: ["Nintendo eShop"],
        features: [
          "45 種類以上のミニゲームを 1〜4 人で協力プレイ",
          "競争ではなく協力を軸にした設計（「みんななかよく」）",
          "ハローキティ、マイメロディ、シナモロール、ぐでたま、梅おばあちゃんら 145 体以上のキャラクター",
          "アバターのカスタマイズ、町エリアの探索、ボードゲームモード、シール帳の収集要素",
          "TGS2026 で一般展区・家庭ゲームパークの両方に試遊出展"
        ],
        synopsis: "三丽鸥のキャラクターたちと一緒に遊ぶパーティゲーム。勝ち負けを競うのではなく、声をかけ合って課題をクリアしていくことが主眼に置かれている。ぐでたまのように「やる気のない」キャラクターの振る舞いなど、各キャラの性格がミニゲームの細部に反映されている。",
        cast: "公式発表なし",
        ipSource: "サンリオの自社キャラクター IP（ハローキティ、マイメロディ、シナモロール、ポムポムプリン、ぐでたま、HANAMARUOBAKE ほか）",
        series: "サンリオ初の自社ゲームブランド「Sanrio Games」第 1 弾。第 2 弾はスマートフォン向け『Sanrio Kawaii Me Live!』（2027 年）で、家庭用は「リビングで家族と」、スマホは「ひとりのキャラ世界に浸る」と役割を分けている"
      },
      news: [
        { source: "Sanrio Games 官方新闻（TGS2026 初出展・出展 3 タイトル）", url: "https://www.sanrio-games.jp/zh-tw/news/00009.html" },
        { source: "Japan Forward（Sanrio Games 責任者インタビュー・開発体制と戦略）", url: "https://japanese-specialist.com/?live-blog-20325871-2026-08-05-with-its-first-in-house-game-brand-and-debut-title-launching-this-fall-sanrio-is/" }
      ],
      videos: [
        { label: "Sanrio Games TGS2026 特设页", platform: "官方站", url: "https://www.sanrio-games.jp/zh-tw/tgs2026/" },
        { label: "Japan Forward 报道（试玩体验与开发方针）", platform: "媒体", url: "https://japanese-specialist.com/?live-blog-20325871-2026-08-05-with-its-first-in-house-game-brand-and-debut-title-launching-this-fall-sanrio-is/" }
      ],
      hype: {
        score: 58,
        signals: [
          "サンリオ初の自社ゲームブランドという話題性があり、TGS2026 の家庭ゲームパーク親善大使にもサンリオキャラクターが起用された",
          "TGS2026 で発売前の試遊を一般展区と家庭ゲームパークの両方で実施",
          "145 体以上のキャラクターと 45 本以上のミニゲームという物量が確定情報として公開されている",
          "同世代のカジュアル市場では同日発売の『Chit Chat Party!』と競合する"
        ]
      },
      tags: ["新作発表", "IP直営", "サンリオ", "パーティゲーム", "TGS2026"]
    },
    {
      id: "sanrio-kawaii-me-live",
      kv: "assets/kv/sanrio-kawaii-me-live.jpg",
      kvSrc: "sanrio-games.jp",
      company: "サンリオ（Sanrio Games）",
      companyJp: "株式会社サンリオ（Sanrio Games）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-21（2027年1月の世界同時配信と事前登録受付開始を公式発表）",
      capturedAt: "2026-09-21",
      title: { jp: "Sanrio Kawaii Me Live!", cn: "Sanrio Kawaii Me Live!", en: "Sanrio Kawaii Me Live!" },
      genre: "ダンスリズムゲーム（着せ替え要素あり）",
      platforms: ["iOS", "Android"],
      release: "2027年1月（世界同時配信）",
      releasePrecision: "月",
      summary: "三丽鸥自营游戏品牌 Sanrio Games 的首款智能手机游戏。2026 年 6 月 28 日在「Sanrio Fes 2026」角色大赏结果发表舞台上首次公开，TGS2026 一般展区提供试玩；2026 年 9 月 21 日官方正式公告：2027 年 1 月全球同步上线、同日启动事前登录。玩法为「超 KAWAII」舞蹈节奏游戏，按与角色相关的乐曲起舞，可自由搭配角色服装与舞台设计；提供面向休闲玩家的 Performance Mode 与面向硬核玩家的 Technical Mode 两种谱面难度。收录曲目由 Universal Music 旗下 Soala、SHE'S、Lienel、Polkadot Stingray、ヤバイTシャツ屋さん、Mi'Line Hearts 提供原创曲，另确认与 ずっと真夜中でいいのに。 的乐曲合作。事前登录与官方 SNS 关注数合计达 100 万时可获 Sanrio Games 主题 Hello Kitty 服装。配信形态为基本免费＋内购，2027 年 1 月 14 日另在横滨关内 Hall 举办发售纪念 Live。",
      highlight: "【2026-09-21 公式発表】Sanrio Games 初のスマートフォンタイトルを 2027 年 1 月に世界同時配信すると発表、同時に事前登録の受付を開始した（App Store／Google Play）。　事前登録数と公式 SNS フォロワーの合算で段階的にゲーム内特典を解放する形式で、100 万件達成時には Sanrio Games ミラウェア（ハローキティ）が配られる。楽曲は Universal Music 所属の Soala／SHE'S／Lienel／Polkadot Stingray／ヤバイTシャツ屋さん／Mi'Line Hearts が書き下ろし、ずっと真夜中でいいのに。 とのタイアップも決定。コンセプト PV は 09-21 12:00 に公式 YouTube でプレミア公開され、2027-01-14 には横浜関内ホールで発売記念ライブが予定されている。",
      mobile: {
        status: "配信予定（2027年1月・世界同時配信）",
        os: ["iOS", "Android"],
        monetization: "基本無料（一部アプリ内課金）。公式表記は Free-to-play（includes optional in-app purchases）",
        preReg: {
          open: true,
          since: "2026-09-21（App Store／Google Play で世界向けに受付開始。事前登録数と公式 SNS フォロワー数の合算で段階特典を解放）",
          reward: "5万件: Cosmo Soda(L)×10／10万件: Kawamilite×3,000＋タイムトラベルチケット×10／20万件: ★1 アクセサリーセット（15 キャラ分）／30万件: ガチャチケット×10／50万件: キャラクターステッカーセット／80万件: ★3 確定ガチャチケット×1／100万件: Sanrio Games ミラウェア（ハローキティ）"
        },
        developer: "株式会社サンリオ（Sanrio Games）",
        publisher: "株式会社サンリオ（Sanrio Games）",
        region: "日本／世界同時（公式発表は global release。日本語・英語の両サイトで告知し、事前登録ページは en-us も用意されている）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "サンリオの自社キャラクター IP を用いた完全新作。外部ライセンスではなく自社ブランド「Sanrio Games」が企画・開発を主導する",
        series: "Sanrio Games 第 2 弾／スマートフォン第一弾。第 1 弾は家庭用『Hello Kitty パーティランド』（2026-10-29、Nintendo Switch／Switch 2）。サンリオは 3 年で 10 タイトルの投入を計画している",
        features: [
          "サンリオキャラクターの楽曲で遊ぶダンスリズムゲーム。簡単操作の「パフォーマンスモード」と高難度譜面の「テクニカルモード」を用途別に選べる",
          "キャラクターの衣装とステージデザインを自由にカスタマイズし、自分だけの「超 KAWAII」ステージを作れる",
          "ユニバーサルミュージック所属アーティスト（Soala／SHE'S／Lienel／Polkadot Stingray／ヤバイTシャツ屋さん／Mi'Line Hearts）による書き下ろし楽曲を収録",
          "ずっと真夜中でいいのに。 との楽曲タイアップが決定",
          "事前登録数と公式 SNS フォロワー数の合算で段階的にゲーム内特典を解放（最大 100 万件）",
          "2027-01-14 に横浜関内ホールで発売記念ライブ「Sanrio Kawaii Me Live! Launch Live」を開催予定。3D ルックの KUROMI とサンリオキャラクターが出演"
        ],
        synopsis: "サンリオのキャラクターたちと音楽で遊ぶスマートフォン向けダンスリズムゲーム。キャラクターにまつわる楽曲に合わせて踊るだけでなく、衣装とステージを自分の好みに組み替えて、好きなキャラクターの世界に浸ることを狙った構成になっている。TGS2026 の自社ブースでは一般展区と家庭游戏区の両方に出展された。",
        cast: "公式発表なし（登場キャラクターは ハローキティ／シナモロール／ポムポムプリン／マイメロディ ほか。楽曲提供は Universal Music 所属アーティストと ずっと真夜中でいいのに。）"
      },
      news: [
        { source: "サンリオ公式ニュースリリース（2027 年 1 月世界同時配信・事前登録開始・段階特典・発売記念ライブ）", url: "https://corporate.sanrio.co.jp/en/news/20260921.html" },
        { source: "Yomimono（4Gamer 報道を統合：楽曲提供アーティスト・発売記念ライブ・事前登録開始）", url: "https://www.yomimono.id/sanrio-games-sets-january-2027-launch-for-sanrio-kawaii-me-live" }
      ],
      videos: [
        { label: "コンセプトプロモーションビデオ（Sanrio Games 公式 YouTube・2026-09-21 12:00 プレミア公開）", platform: "YouTube", url: "https://youtu.be/4x1UhaqvskM" },
        { label: "事前登録キャンペーン特設ページ（App Store／Google Play への導線と特典一覧）", platform: "官方站", url: "https://www.sanrio-games.jp/en-us/games/sanrio-kawaii-me-live/pre-registration/" }
      ],
      hype: {
        score: 63,
        signals: [
          "サンリオ初の自社ブランドによるスマホゲーム第 1 弾で、IP ホルダー直営として同社のデジタル戦略の試金石になる",
          "2026-09-21 の公式発表で配信時期が「2027 年 1 月・世界同時」に確定し、同日に事前登録が始まった",
          "ユニバーサルミュージック所属アーティスト 6 組の書き下ろしと ずっと真夜中でいいのに。 のタイアップで、音ゲーとしての楽曲側の厚みを確保している",
          "事前登録特典が SNS フォロワー数との合算・最大 100 万件という設計で、公開初日から数値目標が明示されている"
        ]
      },
      tags: ["手游", "IP直営", "サンリオ", "音ゲー", "事前登録", "TGS2026"]
    },
    {
      id: "fragaria-memories-color-of-wishes",
      kv: "assets/kv/fragaria-memories-color-of-wishes.jpg",
      kvSrc: "sanrio-games.jp",
      company: "サンリオ（Sanrio Games）／Ateam Entertainment",
      companyJp: "株式会社サンリオ（Sanrio Games）／株式会社アテーム",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-09-19（TGS2026 サンリオゲームス展台のトークステージで世界同時配信 2027 年秋を発表）",
      capturedAt: "2026-09-21",
      title: { jp: "FRAGARIAMEMORIES Color of Wishes", cn: "FRAGARIAMEMORIES Color of Wishes", en: "Fragaria Memories Color of Wishes" },
      genre: "騎士道ファンタジー（スマートフォン向け新作）",
      platforms: ["iOS", "Android"],
      release: "2027年秋（世界同時配信予定。iOS / Android／基本無料＋アプリ内課金）",
      releasePrecision: "季",
      summary: "三丽鸥骑士道奇幻企划「FRAGARIAMEMORIES」的智能手机新作游戏，由三丽鸥与 Ateam Entertainment 共同开发。企划把 Hello Kitty、My Melody 等三丽鸥角色设定为「Lord」，由 18 名「骑士（フラガリアナイツ）」侍奉；本作舞台是遭神秘存在「Seeds」威胁的 Fragaria World，侍奉 Hello Kitty 的骑士 Harlit 挺身而出。2026 年 9 月 17 日官方 X 账号开设并公开全新绘制主视觉（标语「世界开始有了颜色。它的起点，是与你共有的记忆」），TGS2026 的 Sanrio Games 展台以整面墙首次公开骑士与 Lord 的游戏用插画。配信时期与玩法细节当时均未发表；9 月 19 日的舞台活动已公布 **2027 年秋季全球同步配信**与最新宣传影像，玩法细节仍待后续公开。",
      highlight: "【TGS2026 9/19】サンリオゲームス展台の特設ステージ（12:00）にハーリット役 梶原岳人・バドバルマ役 武内駿輔 が登壇し、最新プロモーション映像を公開。あわせて **2027 年秋の世界同時配信**（iOS／Android、基本無料＋アプリ内課金、開発は Ateam Holdings と共同）を発表した。展台では RED／BLUE／NOIR の 3 ユニット全 18 騎士の全身ゲーム用立絵を壁一面に展示し、公式 X フォローで騎士と Lord のステッカーを配布。　企划本体 2023 年 9 月启动、无沿用既有手游，IP 方亲自下场开发（非授权外包），与《Sanrio Kawaii Me Live!》一起构成 Sanrio Games 的手游双线。",
      mobile: {
        status: "配信予定（2027年秋・世界同時）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: {
          open: false,
          since: "",
          reward: "公式発表なし（事前登録は未開始。2027 年秋の世界同時配信のみ発表済み）"
        },
        developer: "株式会社サンリオ × 株式会社アテーム（Ateam Entertainment）",
        publisher: "株式会社サンリオ（Sanrio Games）",
        region: "世界同時配信（グローバル）",
        distribution: "App Store / Google Play（2027 年秋に世界同時配信予定）",
        payment: [],
        ipSource: "サンリオのオリジナル企画『フラガリアメモリーズ』（2025 年 11 月に制作決定を発表）のスマートフォン向け新作。外部 IP のライセンスではなく自社企画",
        series: "『フラガリアメモリーズ』はハローキティ、マイメロディら三丽鸥キャラクターを「Lord」、彼らに仕える 18 人の「フラガリアナイツ」を軸にした騎士道ファンタジー企画",
        features: [
          "サンリオの騎士道ファンタジー企画を題材にした初のスマートフォンゲーム",
          "ハローキティらを「Lord」、18 人の騎士を「フラガリアナイツ」として描く世界観",
          "2026-09-17 に公式 X を開設し、描き下ろしビジュアルを公開",
          "TGS2026 のサンリオゲームス展台でゲーム用描き下ろしイラストを初公開",
          "9/19 のトークステージで最新 PV と 2027 年秋の世界同時配信を発表"
        ],
        synopsis: "舞台は、謎の存在「シーズ」に脅かされるフラガリアワールド。ハローキティに仕える騎士ハーリットが、世界を救うために立ち上がる。公開された描き下ろしビジュアルには「色づきはじめる世界。そのはじまりは、きみとの記憶」というコピーが添えられている。",
        cast: "ハーリット：梶原岳人／バドバルマ：武内駿輔（9/19 のトークステージに登壇予定）"
      },
      news: [
        { source: "Sanrio Games 官方新闻（TGS2026 出展作品・企画初のスマホゲーム）", url: "https://www.sanrio-games.jp/zh-tw/news/00009.html" },
        { source: "電ファミニコゲーマー発の報道（公式 X 開設・新ビジュアル・9/19 ステージ）", url: "https://www.yomimono.id/sanrio-opens-official-x-account-for-fragaria-memories-color-of-wishes" }
      ],
      videos: [
        { label: "Sanrio Games TGS2026 特设页（出展作品一覧）", platform: "官方站", url: "https://www.sanrio-games.jp/zh-tw/tgs2026/" },
        { label: "报道（公式 X 開設・新ビジュアル・9/19 舞台登坛者）", platform: "媒体", url: "https://www.yomimono.id/sanrio-opens-official-x-account-for-fragaria-memories-color-of-wishes" }
      ],
      hype: {
        score: 60,
        signals: [
          "サンリオが自社ブランドで手がける騎士道ファンタジー企画のゲーム化で、IP ホルダー直営として注目度が高い",
          "2026-09-17 の公式 X 開設と描き下ろしビジュアル公開が日英の媒体で報じられた",
          "TGS2026 のサンリオゲームス展台でゲーム用イラストを初公開し、9/19 に声優登壇の舞台を予定",
          "配信時期は 2027 年秋（世界同時）に確定したが、課金形態・事前登録は未発表で、数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "IP直営", "サンリオ", "アテーム", "TGS2026"]
    },
    {
      id: "lollipop-chainsaw-new-project",
      kv: "assets/kv/lollipop-chainsaw-new-project.jpg",
      kvSrc: "enduins.com",
      company: "Dragami Games（IP 保有・企画）／ JP UNIVERSE（開発）",
      companyJp: "株式会社ドラガミゲームス ／ JP UNIVERSE 株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-19（TGS2026 主舞台で正式タイトル・2027 年 PS5 発売・実写映画化を発表）",
      capturedAt: "2026-09-19",
      title: { jp: "ロリポップチェーンソー2 Back2Back", cn: "电锯甜心2 Back2Back", en: "Lollipop Chainsaw 2 Back2Back" },
      genre: "アクション（ハック＆スラッシュ）",
      platforms: ["PlayStation 5"],
      release: "2027 年（予定・詳細な発売日は未発表）",
      releasePrecision: "年",
      caution: "対応機種は公式に「PlayStation 5 等（完全なプラットフォーム一覧は後日発表）」とされ、PS5 以外は未確定。課金形態は公式見出しでは確認できず、QooApp 掲載の作品概要に「無料（有料アイテムあり）」との記載があるのみ。開発元について英語圏報導の一部は Dragami Games を開発元としているが、TGS で公開されたスタッフ表では開発は JP UNIVERSE が担当する",
      summary: "《电锯甜心》（Lollipop Chainsaw）系列正统续作，2012 年初代发售 15 年后的完全新作。2026 年 9 月 19 日 TGS2026 主舞台的「LOLLIPOP CHAINSAW NEW PROJECT」特别舞台正式公布标题为《电锯甜心2 Back2Back》，预定 2027 年发售、对应 PlayStation 5 等平台，并同时宣布同 IP 的实拍电影化企划。制作体制为 Dragami Games（IP 所有者・企划，佐藤昌平）＋ JP UNIVERSE（开发，代表 田畑端；开发总监 那須靖明），制作人 鄧橋（Nada Holdings）。故事舞台从初代的高中所在城市搬到以电影产业为核心重建的大都会 Jaredwood，女主角 Juliet Starling 以新服装与强化后的能力登场，被神秘导演困在一部扭曲的恐怖电影中，需要与伙伴一起对抗新的「Corrupted Realm」僵尸群并揭开背后的阴谋。TGS2026 期间在 SEGA／ATLUS 展台内的 SEGA Partners 专区提供试玩。",
      highlight: "【TGS2026 9/19】9:40-10:30 的 TGS 主舞台「LOLLIPOP CHAINSAW NEW PROJECT」特别舞台公布正式标题『ロリポップチェーンソー2 Back2Back』（PS5 等／2027 年）与同 IP 的实拍电影化，同时公开 Juliet 的新服装、自由视角、表情演出、滑冰技巧与新招式等四项游戏情报。　初代监督须田刚一与 Grasshopper Manufacture 仍未参与，开发由 田畑端 领军的 JP UNIVERSE 承担；对应机种至今只确定「PS5 等」。",
      console: {
        status: "開発中（2027 年発売予定・対応機種は PS5 等、完全な一覧と価格は未発表）",
        os: ["PlayStation 5"],
        monetization: "未発表（QooApp 掲載の作品概要には「無料（有料アイテムあり）」と記載）",
        developer: "JP UNIVERSE 株式会社（開発総監：那須靖明）",
        publisher: "株式会社ドラガミゲームス",
        region: "未発表",
        distribution: "PlayStation 5 向け。PlayStation Store での配信を予定しており、パッケージ版の有無は未公表",
        stores: ["PlayStation Store"],
        features: [
          "2012 年の初代から 15 年ぶりとなるシリーズ正統続作。2024 年の『RePOP』を経ての完全新作",
          "舞台は映画産業を中心に再建された大都市「Jaredwood」。主人公ジュリエットは謎の監督によって歪んだホラー映画の中に閉じ込められる",
          "ジュリエットは新コスチュームで登場し、移動・表情・戦闘モーションが一新される",
          "カメラの自由度を高め、戦況に応じてアングルと距離を調整できる。被弾時の表情差分など演出も増強",
          "アイススケートを活かした移動と新しい攻撃技・ガードが追加される",
          "TGS2026 の SEGA／ATLUS ブース内 SEGA Partners コーナーに試玩台 4 台と等身大チェーンソーのフォトエリアを設置。体験者にキーチェーン、来場者全員にロゴステッカーを配布",
          "発表に合わせて前作『LOLLIPOP CHAINSAW RePOP』が Steam／Xbox／PlayStation の各ストアで最大 45% オフの期間限定セールを実施"
        ],
        synopsis: "16 世紀のイングランドではなく、本作の舞台は映画産業を中心に再建された大都市「Jaredwood」。ゾンビハンターの家系に生まれたチアリーダー、ジュリエット・スターリングは、謎の映画監督によって歪んだホラー映画の世界に閉じ込められてしまう。新たな「Corrupted Realm」のゾンビたちと戦いながら、仲間と共に背後の陰謀を暴いていく。",
        ipSource: "『ロリポップチェーンソー』（2012 年、Grasshopper Manufacture 開発）のシリーズ。IP は Dragami Games が 2022 年に角川ゲームスから権利を取得して保有し、企画・製作を主導する。実写映画化も同 IP を軸に進められている",
        series: "Dragami Games は角川ゲームスの家庭用ゲーム事業を引き継ぐ形で設立されたスタジオ。前作は 2012 年発売、2024 年に復刻版『RePOP』（9/12 に 2 周年）を発売した。本作はその正統続編にあたる（著作権表記は ©DRAGAMI GAMES / ©NADA）",
        cast: "開発総監：那須靖明／共同プロデューサー：田畑端（JP UNIVERSE）／シニアプロデューサー：結城崇史／原作・事業負責人：佐藤昌平（ドラガミゲームス）／原作シナリオ：結城昌弘／原作キャラクターデザイン：貓將軍。出演声優は公式発表なし"
      },
      news: [
        { source: "QooApp（TGS2026：正式タイトル・STAFF 一覧・作品概要・対応機種）", url: "https://news.qoo-app.com/post/445885/lollipop-chainsaw-back2back" },
        { source: "Enduins（2027 年 PS5 発売・ストーリーと舞台設定・RePOP セール）", url: "https://www.enduins.com/news/lollipop-chainsaw-2-back2back-announced-for-2027" },
        { source: "游侠网（9/19 主舞台での実写映画化発表）", url: "https://3g.ali213.net/news/html/1041199.html" },
        { source: "報道（実写映画のプロデューサー陣とアニメ化企画との別立てについて）", url: "https://news.seasonalanime.com/live-action-lollipop-chainsaw-film-announced-737fd3" }
      ],
      videos: [
        { label: "QooApp 報道（TGS2026 公開のゲーム情報 4 点・スタッフ表）", platform: "媒体", url: "https://news.qoo-app.com/post/445885/lollipop-chainsaw-back2back" },
        { label: "報道（2027 年 PS5 発表と舞台設定 Jaredwood）", platform: "媒体", url: "https://www.enduins.com/news/lollipop-chainsaw-2-back2back-announced-for-2027" }
      ],
      hype: {
        score: 66,
        signals: [
          "2012 年の初代から 15 年ぶりの正統続編で、2024 年の復刻版を通じて IP が再活性化していたところに正式タイトルと発売年が確定した",
          "TGS2026 の主舞台（9/19 9:40-10:30）で正式タイトル・実写映画化・ゲーム情報 4 点を一度に発表し、日英中の媒體が同日に一斉報導",
          "初代監督の須田刚一とグラスホッパー・マニファクチュアが関与していないことが明らかになり、ファン側の評価は割れている",
          "対応機種が「PS5 等」、課金形態と発売日が未発表のため、プレイヤー側の確定情報は限られる"
        ]
      },
      tags: ["タイトル発表", "シリーズ新作", "ドラガミゲームス", "JP UNIVERSE", "PS5", "TGS2026", "映画化"]
    },

    {
      id: "kemuri",
      kv: "assets/kv/kemuri.jpg",
      kvSrc: "ludens.com.tw",
      company: "UNSEEN Inc.",
      companyJp: "株式会社UNSEEN（UNSEEN Inc.／東京都）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-18（Steam ストアページ公開／TGS2026 新トレーラー公開）",
      capturedAt: "2026-09-19",
      title: { jp: "KEMURI", cn: "KEMURI", en: "KEMURI" },
      genre: "妖怪憑依型アクションアドベンチャー（1〜3人オンライン協力）",
      platforms: ["PlayStation 5", "PC (Steam)"],
      release: "2027年（予定）",
      releasePrecision: "年",
      summary: "由《GhostWire: Tokyo》前创意总监中村育美于 2022 年在东京创立的 UNSEEN Inc. 打造的首款作品。2026 年 9 月 18 日开放 Steam 商店页与愿望单登记，并同步公开面向 TGS2026 的新预告片，预定 2027 年登陆 PS5／PC(Steam)，支持最多 3 人线上合作。舞台是生死交错的虚构都市「ケムリシティ（Kemuri City）」：玩家扮演妖怪猎人，在纵向堆叠的高楼与狭窄巷道间追踪妖怪，既可与之交战，也可与之缔结契约，把妖怪之力当作「凭依装束」穿在身上——换上不同妖怪，整套战斗方式随之改变，这是本作系统的核心。TGS2026 的 PlayStation 展台正面向内容创作者提供实机试玩。",
      highlight: "【TGS2026 9/18】Steam 商店页与愿望单于 9/18 开放，同日公开 TGS2026 新预告片，该影像也在 PlayStation 展区大屏放映；PlayStation 展台 Premium Lounge 正面向内容创作者提供实机试玩。　中村育美（《GhostWire: Tokyo》前创意总监）率 UNSEEN Inc. 打造的处子作，妖怪与猎人之间「契约－凭依」的双向关系构成玩法骨架。",
      console: {
        status: "2027年発売予定（発売日・価格は未発表）",
        os: ["PlayStation 5", "PC（Steam）"],
        monetization: "未発表",
        developer: "UNSEEN Inc.（東京都／代表・中村育美）",
        publisher: "UNSEEN Inc.",
        region: "日本（2027年、グローバル同時展開を想定）",
        distribution: "ダウンロード版（Steam／PlayStation Store）。パッケージ版は未発表",
        stores: ["Steam", "PlayStation Store"],
        features: [
          "妖怪と契約してその力を「憑依装束」として纏う。纏う妖怪ごとに戦い方が丸ごと変わるのが本作の中核システム",
          "縦に積み重なった高層ビルと路地が主舞台で、屋上から屋上へ跳び移るパルクール的な移動を伴う",
          "最大 3 人のオンライン協力プレイに対応（ソロプレイも可）",
          "世界観とビジュアルは中村育美率いるアートチームが担当",
          "妖怪を倒すか契約するかの二択が探索の基本ループになる"
        ],
        synopsis: "舞台は、生と死が交錯する架空の都市「ケムリシティ」。プレイヤーは妖怪ハンターとして街に潜む妖怪を追い、倒すか契約するかを選び、契約した妖怪の力を「憑依装束」として纏って戦う。鎖につないだ妖怪を連れ歩く路地裏や、屋台でラーメンを囲む日常風景、屋上での妖怪との斬り合いなど、日常と怪異が同居する都市の空気が映像で提示されている。",
        ipSource: "UNSEEN Inc. の完全新規オリジナル IP",
        series: "2022 年設立の UNSEEN Inc. の処女作。2023 年 12 月の The Game Awards で初公開、2026 年 6 月の State of Play で実機映像を初公開、2026 年 9 月 18 日に Steam ストアページを公開",
        cast: "公式発表なし"
      },
      news: [
        { source: "Quest Board.JP（Steam ストアページ公開・TGS2026 新トレーラー・憑依装束システム）", url: "https://quest-board.jp/en/quests/buzz-kemuri-steam-20260919" },
        { source: "3DM（Steam ストアページ公開と新予告の報道）", url: "https://www.3dmgame.com/news/202609/3953735.html" },
        { source: "Ludens Media（UNSEEN の沿革と TGS2026 出展／電ファミニコゲーマー発の報道）", url: "https://www.ludens.com.tw/kemuri-ikumi-nakamura-unseen-gameplay" }
      ],
      videos: [
        { label: "報道（TGS2026 新トレーラーと憑依装束システム・PV 掲載）", platform: "媒体", url: "https://quest-board.jp/en/quests/buzz-kemuri-steam-20260919" },
        { label: "UNSEEN 公式 X（@PlayKemuri・原文で明記）", platform: "X", url: "https://x.com/PlayKemuri" }
      ],
      hype: {
        score: 58,
        signals: [
          "中村育美（『GhostWire: Tokyo』『大神』『ベヨネッタ』『サイコブレイク』関与）率いる UNSEEN Inc. の処女作で、2023 年の The Game Awards 初出しから関心が高い",
          "TGS2026 の PlayStation ブースで大画面上映とクリエイター向けハンズオンプレビューを実施",
          "発売は 2027 年で、価格・具体的な発売日・パッケージ展開はいずれも未発表"
        ]
      },
      tags: ["新作発表", "主机", "アクション", "オリジナルIP", "TGS2026"]
    },

    {
      id: "le-mirage-mystique",
      kv: "assets/kv/le-mirage-mystique.jpg",
      kvSrc: "公式サイト",
      company: "Broccoli（LicoBiTs）",
      companyJp: "株式会社ブロッコリー（女性向けブランド LicoBiTs／企画・制作：ティズクリエイション株式会社）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（発売）",
      capturedAt: "2026-09-19",
      title: { jp: "Le Mirage Mystique", cn: "Le Mirage Mystique", en: "Le Mirage Mystique" },
      genre: "女性向け恋愛アドベンチャー（乙女ゲーム）",
      platforms: ["Nintendo Switch"],
      release: "2026-09-17（発売済み）",
      releasePrecision: "日",
      summary: "日本女性向游戏品牌 LicoBiTs（株式会社ブロッコリー 发行、ティズクリエイション 企划制作）的第四款乙女游戏，2026 年 9 月 17 日登陆 Nintendo Switch，实体通常版 8,580 日元、限定版 12,980 日元，下载版同日配信。舞台是 1917 年初夏的度假岛「ミラージュ（Mirage）」：19 岁的主角 Aria 收到邀请前往这座举世憧憬的度假岛，才发现等待她的是「令人恐惧的奇迹」。攻略对象为 5 名男性角色，分别由 増田俊樹、福山潤、下野紘、鈴木崚汰、岡本信彦 配音。原画 およ、总监 佐東樹、制作人 高村旭；发售前已配信可继承存档的体验版。",
      highlight: "【発売 2026-09-17】LicoBiTs 第四作乙女游戏于 9/17 登陆 Switch，开场影像与序章影像同日公开，各店铺限定特典的内容也随发售一并确定。　舞台为 1917 年初夏的度假岛「ミラージュ」，受邀登岛的主人公在那里遭遇「令人恐惧的奇迹」，是含恋爱要素的文字冒险；与 9/18 补收的 Otomate 四款同属需要按品牌逐个过筛的「女性向」品类。",
      console: {
        status: "2026年9月17日発売（発売済み／ダウンロード版も同日配信）",
        os: ["Nintendo Switch", "Nintendo Switch Lite"],
        monetization: "通常版 8,580 円／限定版 12,980 円（税込・パッケージ）。ダウンロード通常版 8,580 円／デジタル特典版 10,780 円（税込）",
        developer: "ティズクリエイション株式会社（企画・制作）",
        publisher: "株式会社ブロッコリー（女性向けゲームブランド LicoBiTs）",
        region: "日本（アジア向け繁体字版は Game Source Entertainment が展開）",
        distribution: "パッケージ版・ダウンロード版（Nintendo Switch）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "LicoBiTs の 4 作目。『泡沫のユークロニア』『同 -trail-』『UN:LOGICAL』に続く女性向け恋愛 ADV",
          "1917 年初夏のリゾートアイランド「ミラージュ」を舞台にした、時代風味のある恋愛ドラマ",
          "攻略対象は 5 人の男性キャラクター。名前変更ができるのは主人公アリアのみ（主人公に声はない）",
          "発売前に序章から共通路線 2 章まで遊べる、セーブ引継ぎ可能な体験版を配信",
          "店舗別オリジナル特典が用意され、内容は発売と同時に確定した"
        ],
        synopsis: "共和国の首都に住む 19 歳のアリアは、世界中の誰もが憧れるリゾートアイランド「ミラージュ」への招待状を受け取る。夢の島へと向かった彼女を待っていたのは、恐ろしい「奇跡」だった。島に集まった男性たちはそれぞれ事情を抱えており、物語は彼らとの関係を通じて島の「秘密」に触れていく。",
        ipSource: "LicoBiTs のオリジナル企画（外部 IP のライセンスではなく自社ブランド作品）",
        series: "LicoBiTs は 株式会社ブロッコリー と ティズクリエイション株式会社 の提携で立ち上げた女性向けブランド。本作はその 4 作目にあたる",
        cast: "レオン（CV：増田俊樹）／シャルル（CV：福山潤）／ルディ（CV：下野紘）／ジャック（CV：鈴木崚汰）／エヴァン（CV：岡本信彦）"
      },
      news: [
        { source: "Yomimono（4Gamer／Anime Anime 発の報道：発売日と声優陣）", url: "https://www.yomimono.id/le-mirage-mystique-launches-with-six-voice-cast-led-by-toshiki-masuda" },
        { source: "QooApp（体験版・STAFF・価格・対応機種）", url: "https://news.qoo-app.com/post/440812" },
        { source: "Otomices（ブランド経緯・開幕動画・スタッフ）", url: "https://otomices.com/2026/06/03/le-mirage-mystique-confira-a-abertura-do-novo-otome-game-da-licobits/" }
      ],
      videos: [
        { label: "報道（開幕映像・序章映像の公開／体験版情報）", platform: "媒体", url: "https://news.qoo-app.com/post/440812" },
        { label: "報道（開幕動画を掲載／公式サイト・公式 YouTube 発）", platform: "媒体", url: "https://otomices.com/2026/06/03/le-mirage-mystique-confira-a-abertura-do-novo-otome-game-da-licobits/" }
      ],
      hype: {
        score: 52,
        signals: [
          "LicoBiTs は『泡沫のユークロニア』で女性向け市場に定着したブランドで、本作はその 4 作目",
          "発売前から体験版と開幕映像を配信し、発売日に各店舗特典が確定するなど告知の厚い展開",
          "DL 数・予約数など本作固有の公開数値は発表されていない"
        ]
      },
      tags: ["新作発表", "主机", "乙女ゲーム", "Nintendo Switch", "ブロッコリー"]
    },
    {
      id: "toei-games-hino",
      kv: "assets/kv/toei-games-hino.jpg",
      kvSrc: "公式サイト",
      company: "TOEI GAMES（東映）／ UnGloomStudio",
      companyJp: "東映株式会社 ゲーム事業ブランド「東映ゲームス」／ UnGloomStudio",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-17（TGS2026 東映ゲームス展台が初出展／Steam 体験版を公開）",
      capturedAt: "2026-09-19",
      title: { jp: "HINO", cn: "HINO", en: "HINO" },
      genre: "2D ダークファンタジー・ホラーアドベンチャー",
      platforms: ["PC (Steam)"],
      release: "2026 年内（予定・発売日は未発表）",
      releasePrecision: "年",
      summary: "东映于 2026 年 4 月成立的自营游戏品牌「東映ゲームス」首批三款发行作品之一，改编自插画师 Yatara 以圆珠笔手绘构筑的原创世界，由日本独立工作室 UnGloomStudio 开发。故事发生在被黑暗支配的世界：少女 HINO 在废弃的幼儿园里苏醒，一根「电球杖」给了她生机；她与渴望罐装欧蕾咖啡的奇特伙伴 Moni Moni Skeleton 一起踏入怪物横行的黑暗，寻找可以安息的地方，并在旅途中逐步逼近自己与伙伴的真实身份。作品以原作美术为基础，讲述与原著不同的另一段故事。2026 年 9 月 17 日在 Steam 公开最新体验版，同日東映ゲームス 首次参展 TGS2026 并提供展场特别试玩版；发售日与价格尚未公布。",
      highlight: "【TGS2026 9/19】東映ゲームス 首次出展 TGS，展台以各作世界观为主题，提供『HINO』『KILLA』『DEBUG NEPHEMEE』三作的展会特别试玩版；『HINO』已于 9/17 在 Steam 公开最新体验版。　东映是继東宝、松竹之后第三家自营游戏品牌的日本电影大厂，本作与其另两款同门作品均非既有影视／动画 IP 改编，而是与国内外创作者合作的完全新作。",
      console: {
        status: "開発中（2026 年内発売予定・発売日と価格は未発表）",
        os: ["PC（Steam）"],
        monetization: "未発表",
        developer: "UnGloomStudio（日本・インディースタジオ）",
        publisher: "TOEI GAMES（東映株式会社）",
        region: "未発表",
        distribution: "Steam（ダウンロード）",
        stores: ["Steam"],
        features: [
          "絵師 Yatara のボールペン画による原作世界をそのままゲーム化する企画で、原作とは異なる「もうひとつの物語」を描く",
          "主人公 HINO は「電球杖」の力で動き、缶入りオーレが欲しい奇妙な相棒「Moni Moni Skeleton」と共に暗黒世界を進む",
          "小柄な少女と骸骨の相棒という組み合わせの 2D 横スクロール系アドベンチャーで、怪物との遭遇と回避が探索の中心になる",
          "TGS2026 の東映ゲームス展台では展場特別試玩版を提供（各作の世界観を再現した展台、夹娃娃机和 TGS 限定马克杯も用意）",
          "2026-09-17 に Steam で最新体験版を公開し、会場外のプレイヤーも一部を体験できる"
        ],
        synopsis: "暗黒に支配された世界。廃墟となった幼稚園で少女 HINO が目を覚ます。力なく横たわる彼女に、一本の「電球杖」が命を与えた。眼前には正体不明の怪物たち。缶入りオーレを欲しがる奇妙な相棒「Moni Moni Skeleton」。ふたりは安息の地を求めて暗闇へと踏み出す。怪物の跋扈する世界を進むうちに、HINO と相棒は自分たちの正体へと近づいていく。",
        ipSource: "イラストレーター Yatara のオリジナル作品をゲーム化した企画。東映の既存 IP のライセンスではなく、外部クリエイターのオリジナル IP を東映ゲームスがパブリッシングする形",
        series: "東映ゲームスは 2026-04-21 に設立された東映のゲーム事業ブランドで、本作はその第 1 弾 3 タイトルのひとつ（著作権表記は ©2026 Yatara / UnGloomStudio / 東映）",
        cast: "公式発表なし"
      },
      news: [
        { source: "東映ゲームス公式ニュース（TGS2026 初出展・3 タイトルの試玩版公開）", url: "https://games.toei.co.jp/en/news/209/" },
        { source: "東映ゲームス公式作品ページ『HINO』（対応機種・開発スタジオ）", url: "https://games.toei.co.jp/en/games/hino/" },
        { source: "INDIE-GUIDER（東映ゲームス初の TGS 出展・3 作の解説と体験版公開日程）", url: "https://indie-guider.games/post/toei-games-tgs-2026-first-exhibit-three-indie-games" }
      ],
      videos: [
        { label: "東映ゲームス公式『HINO』作品ページ（キービジュアル・スクリーンショット）", platform: "官方站", url: "https://games.toei.co.jp/en/games/hino/" },
        { label: "報道（展台阵容・9/17 の Steam 体験版公開）", platform: "媒体", url: "https://indie-guider.games/post/toei-games-tgs-2026-first-exhibit-three-indie-games" }
      ],
      hype: {
        score: 46,
        signals: [
          "映画・テレビ・特撮で 75 年の実績を持つ東映が自社ゲームブランドを立ち上げ、その第 1 弾として発表されたことで業界内の注目度が高い",
          "TGS2026 の初出展で展場特別試玩版を提供し、会場外にも 9/17 から Steam 体験版を公開する二段構えの告知",
          "RPG Site 系・英語圏の展台報導と中国語圏の複数媒体で取り上げられ、地理的なカバレッジは広い",
          "事前登録・ウィッシュリスト数などの公開数値はまだ存在しない"
        ]
      },
      tags: ["新作発表", "PC", "インディー", "東映ゲームス", "TGS2026"]
    },
    {
      id: "toei-games-killa",
      kv: "assets/kv/toei-games-killa.jpg",
      kvSrc: "sounova.com",
      company: "TOEI GAMES（東映）／ Black Tangerine",
      companyJp: "東映株式会社 ゲーム事業ブランド「東映ゲームス」／ Black Tangerine",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-17（TGS2026 初出展／体験版は会場限定で提供）",
      capturedAt: "2026-09-19",
      title: { jp: "KILLA", cn: "KILLA", en: "KILLA" },
      genre: "3D ミステリーアドベンチャー（マルチエンディング）",
      platforms: ["PC (Steam)"],
      release: "2026 年内（予定・発売日は未発表）",
      releasePrecision: "年",
      caution: "開発は韓国の独立スタジオ Black Tangerine、パブリッシングは東映の自社ゲームブランド「東映ゲームス」が担当する。発行の主導は日本側にあるが、開発資本は日本国外である点を明記しておく",
      summary: "东映自营游戏品牌「東映ゲームス」首批三款发行作品之一，由 Black Tangerine 开发、東映ゲームス 发行的多结局 3D 推理冒险游戏。主角 Valhalla 因战火失去孤儿院而在荒野中漂泊，把她视作家人、给了她「生命」之光的师父惨遭杀害，留下的遗言只有一句「杀死 LA」。她循着线索被引到一座据说会举办「实现愿望的茶会」的神秘岛屿，岛上有九名名字里都带「LA」的嫌疑人。玩家用「共鳴」能力潜入嫌疑人的记忆、拼接梦境碎片逼近真相，过程中建立的信赖与做出的选择会导向不同结局。2026 年 9 月 17 日起随東映ゲームス 首次参展 TGS2026，提供会场限定的体验版；发售日与价格未公布。",
      highlight: "【TGS2026 9/19】東映ゲームス 展台提供本作的「TOKYO GAME SHOW 特别试玩版」，且该版本只在会场公开（不像同门『HINO』『DEBUG NEPHEMEE』那样同时上 Steam）。　本作 2023 年即已公开并出过体验版、2026-04 确定由東映ゲームス 发行，属窗口外的老企划，本轮按「未发售老企划有窗口内重要进展即可收」的口径收录。",
      console: {
        status: "開発中（2026 年内発売予定・発売日と価格は未発表）",
        os: ["PC（Steam）"],
        monetization: "買い切り（公式サイトには 1 人用・買い切り型として掲載）",
        developer: "Black Tangerine（韓国の独立スタジオ）",
        publisher: "TOEI GAMES（東映株式会社）",
        region: "未発表",
        distribution: "Steam（ダウンロード）",
        stores: ["Steam"],
        features: [
          "9 人の「LA」と呼ばれる容疑者から 1 人の殺害者を探し出す、マルチエンディング型の 3D 推理アドベンチャー",
          "主人公ヴァルハラの特殊能力「共鳴」で容疑者の記憶に入り、夢の断片を組み合わせて真相に迫る",
          "「誰も信じるな」が公式のキーワードで、証言と行動を突き合わせて矛盾を探す読み合いが中心になる",
          "人形劇のような可愛さと陰惨さが同居するビジュアルで、童話的な世界観と殺人・復讐の物語を重ねる",
          "日本語・英語・韓国語・中国語（簡体字／繁体字）に対応。TGS2026 の展場体験版は会場限定"
        ],
        synopsis: "戦火で孤児院を失い、荒野をひとりさまよう少女ヴァルハラ。彼女に「生」の光を与えてくれた、家族以上に大切な師匠が惨殺される。師匠が遺した最後の言葉は「LAを殺せ」。その導きでヴァルハラは、願いが叶う「お茶会」が開かれるという謎の島へとたどり着く。島に集まっていたのは、名前に「LA」を持つ 9 人の容疑者たち。容疑者の記憶に潜り、夢の断片を縫い合わせて、真実へと近づいていく。",
        ipSource: "Black Tangerine のオリジナル企画。東映の既存 IP のライセンスではなく、外部スタジオのオリジナル IP を東映ゲームスがパブリッシングする形",
        series: "東映ゲームス設立（2026-04-21）後、最初に発売元が公表された 3 タイトルのひとつ。2023-06-15 に初公開され、同年 9 月から体験版を配信。2026-05 の BitSummit PUNCH!! にも出展した（著作権表記は ©2026 Black Tangerine / Toei）",
        cast: "公式発表なし"
      },
      news: [
        { source: "東映ゲームス公式作品ページ『KILLA』（対応機種・ジャンル・対応言語・著作権）", url: "https://games.toei.co.jp/en/games/killa/" },
        { source: "東映ゲームス公式ニュース（TGS2026 初出展・3 タイトルの試玩版公開）", url: "https://games.toei.co.jp/en/news/209/" },
        { source: "中国語圏報導（開発＝Black Tangerine、TGS 体験版は会場限定・繁体字対応）", url: "https://sounova.com/game/killa-mystery-adventure-game-demo" }
      ],
      videos: [
        { label: "東映ゲームス公式『KILLA』作品ページ（キービジュアル・スクリーンショット）", platform: "官方站", url: "https://games.toei.co.jp/en/games/killa/" },
        { label: "報導（「共鳴」システムと体験版の内容）", platform: "媒体", url: "https://sounova.com/game/killa-mystery-adventure-game-demo" }
      ],
      hype: {
        score: 48,
        signals: [
          "東映ゲームス第 1 弾 3 タイトルのうち、正式な発売元公表が最も早かった作品（2026-04-24）",
          "2023 年から体験版を継続配信し、TGS2025（インディーコーナー 10-E17）と BitSummit PUNCH!! 2026 に出展してきた積み上げがある",
          "Steam のウィッシュリストと TGS 展場の列は確認できるが、本作固有の公開数値（DL 数・登録数）は発表されていない",
          "開発が韓国スタジオであることが中国語圏で報じられ、日本国内のファン側の反応は割れている"
        ]
      },
      tags: ["新作発表", "PC", "インディー", "東映ゲームス", "TGS2026"]
    },
    {
      id: "toei-games-debug-nephemee",
      kv: "assets/kv/toei-games-debug-nephemee.jpg",
      kvSrc: "公式サイト",
      company: "TOEI GAMES（東映）／ Nephemee Studio",
      companyJp: "東映株式会社 ゲーム事業ブランド「東映ゲームス」／ Nephemee Studio",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-10（Steam 体験版を公開／TGS2026 初出展へ）",
      capturedAt: "2026-09-19",
      title: { jp: "DEBUG NEPHEMEE", cn: "DEBUG 涅菲米", en: "DEBUG NEPHEMEE" },
      genre: "2D ピクセルアート・アドベンチャー（マルチタスク戦闘）",
      platforms: ["PC (Steam)"],
      release: "未発表（発売日・価格とも未公表）",
      releasePrecision: "未定",
      summary: "东映自营游戏品牌「東映ゲームス」首批三款发行作品之一，由日本独立团队 Nephemee Studio 开发的像素风 2D 冒险游戏。世界被名为「Bug」的异常现象侵蚀、走向崩坏，居住其中的生物「涅菲米（Nephemee）」因之受困。作品的核心是一套「同时操作四个画面」的多任务型战斗系统：玩家要先理解对手的价值观与想法——它们会直接反映在攻击模式上——再通过躲避、防御乃至反过来「植入 Bug」的小游戏应对，随后进入 debugging 阶段，触碰角色遗失的记忆与珍贵的伙伴关系，故事走向也会随理解加深而改变。2026 年 9 月 10 日在 Steam 等平台公开最新体验版，9 月 17 日起随東映ゲームス 首次参展 TGS2026；发售日与价格均未公布。",
      highlight: "【TGS2026 9/19】東映ゲームス 展台提供本作的「TOKYO GAME SHOW 特别试玩版」；Steam 等平台的体验版已于 9/10 先行公开，是三款同门作品中最早放出试玩的一作。　三款中唯一把「多任务操作」写进战斗本体的作品，也是 Nephemee Studio（日本独立团队）的首个大型发行企划。",
      console: {
        status: "開発中（発売日・価格は未発表）",
        os: ["PC（Steam）"],
        monetization: "未発表",
        developer: "Nephemee Studio（日本のインディースタジオ）",
        publisher: "TOEI GAMES（東映株式会社）",
        region: "未発表",
        distribution: "Steam（ダウンロード）",
        stores: ["Steam"],
        features: [
          "「Bug」に蝕まれて崩壊しつつある世界を舞台に、そこに住む生物ネフェミーと共に「デバッグ」の旅に出る物語",
          "4 つの画面を同時に操作するマルチタスク型の戦闘システムが最大の特徴",
          "敵の価値観や考え方がそのまま攻撃パターンに反映され、まず相手を理解することが攻略の前提になる",
          "回避・防御のほか、相手に逆に「Bug」を仕込む小ゲームが用意されている",
          "戦闘後はデバッグパートに移り、キャラクターの記憶と大切な仲間との関係に触れていく",
          "2026-09-10 に Steam 等で最新体験版を公開（対応機種は PC／Steam、日本語以外の対応は未発表）"
        ],
        synopsis: "この世界は「バグ」と呼ばれる異常現象によって蝕まれ、壊れかけている。ここに住むのはネフェミーと呼ばれる生き物たち。生まれ持った使命、失われた記憶、大切な友だち——彼らはそのすべてを抱えたまま、自らの存在に苦しんでいる。プレイヤーは 4 つの画面を同時に操る戦闘システムを使い、相手を深く知ることで道を切り開き、世界とネフェミーを「デバッグ」する旅に出る。",
        ipSource: "Nephemee Studio のオリジナル企画。東映の既存 IP のライセンスではなく、外部スタジオのオリジナル IP を東映ゲームスがパブリッシングする形",
        series: "東映ゲームス設立（2026-04-21）発表時の 3 タイトルのひとつ（著作権表記は ©2026 Nephemee Studio / 東映）",
        cast: "公式発表なし"
      },
      news: [
        { source: "東映ゲームス公式作品ページ『DEBUG NEPHEMEE』（対応機種・ゲーム内容）", url: "https://games.toei.co.jp/en/games/debug_nephemee/" },
        { source: "東映ゲームス公式ニュース（TGS2026 初出展・3 タイトルの試玩版公開）", url: "https://games.toei.co.jp/en/news/209/" },
        { source: "Yomimono（發表時の陣容・開発スタジオ・キャスト表記）", url: "https://www.yomimono.id/tag/toei" }
      ],
      videos: [
        { label: "東映ゲームス公式『DEBUG NEPHEMEE』作品ページ（ビジュアル・スクリーンショット）", platform: "官方站", url: "https://games.toei.co.jp/en/games/debug_nephemee/" },
        { label: "報導（3 タイトルの体験版公開日程：9/10 本作・9/17 HINO・KILLA は会場限定）", platform: "媒体", url: "https://www.gameforceasia.com/news/toei-games-makes-its-first-tokyo-game-show-appearance" }
      ],
      hype: {
        score: 45,
        signals: [
          "東映ゲームス第 1 弾 3 タイトルのひとつで、最も早く（9/10）体験版を一般公開した",
          "「4 画面同時操作」という説明しやすい独自システムを持ち、展台報導で必ず触れられる",
          "発売日・価格が未発表のため、日英中のいずれでも数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "PC", "インディー", "東映ゲームス", "TGS2026"]
    },
    {
      id: "haishin-shoujo-no-uraaka-meikyuu",
      kv: "assets/kv/haishin-shoujo-no-uraaka-meikyuu.jpg",
      kvSrc: "公式サイト",
      company: "G-MODE（発売）／ Acacia（原作・制作）",
      companyJp: "株式会社ジー・モード ／ Acacia",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-27（「Acacia 放送局」第 14 回で Steam 版 2027-01-29 発売決定）",
      capturedAt: "2026-11-28",
      title: { jp: "配信少女ノ裏垢迷宮", cn: "主播少女的秘密账号迷宫", en: "The Streamer's Alt Account Labyrinth" },
      genre: "裏アカ迷宮ノベルRPG（ダンジョン探索＋アドベンチャー）",
      platforms: ["PC (Steam)", "Nintendo Switch"],
      release: "2027-01-29（PC/Steam・価格未定）／Nintendo Switch 版は未定",
      releasePrecision: "日",
      caution: "中國語のタイトル（主播少女的秘密账号迷宫）は報道による暫譯で、公式の中国語題名ではない。担当声優は日本語媒體と韓國語圈の集約サイトで表記が割れているため、確定分のみ記載していない",
      summary: "Acacia（《魔法少女的魔女审判》原作团队）与 G-MODE 合作的「小号迷宫」小说 RPG，对应 PC（Steam）与 Nintendo Switch。2026-11-23 曾宣布从年内延期，2026-11-27 20:00 的官方直播「Acacia 放送局」第 14 回中确定 Steam 版将于 2027-01-29 发售，Switch 版仍为未定，价格未公布。故事围绕女子乐队「Rag Drops」展开：主唱灯野霓虹死亡的消息传出后，一个自称「毒苹果」的小号公开指控乐队，少女们被拉进由社交网络黑暗与恶意构成的异世界「裏U」。玩法分两部分——迷宫探索部分对抗恶意具现化的怪物、深入迷宫寻找「小号之主」；文字冒险部分通过对白与事件揭开成员不为人知的一面，并判断这座迷宫究竟属于谁。Steam 愿望单已突破 10 万件。",
      highlight: "【11-27 発売日決定】「Acacia 放送局」第 14 回で Steam 版『配信少女ノ裏垢迷宮』の 2027-01-29 発売が決まり、新規スクリーンショットも公開された。　ウィッシュリストは 10 万件を突破、価格と Switch 版の日程は未定のまま。対応言語は日・簡体字・繁体字・英で、CERO 審査を経ての発売を予定する。TGS2026 ではインディーゲームコーナー 09-E03 で約 10 分の体験版（全音声）が試遊できた。",
      console: {
        status: "2027-01-29 発売予定（Steam）／Switch 版は未定",
        os: ["PC（Steam）", "Nintendo Switch"],
        monetization: "未発表",
        developer: "Acacia（原作・制作）",
        publisher: "G-MODE（株式会社ジー・モード）",
        region: "日本（対応言語は日本語・簡体字中国語・英語を予定）",
        distribution: "Steam／Nintendo eShop（ダウンロード）",
        stores: ["Steam", "Nintendo eShop"],
        features: [
          "『魔法少女の魔女裁判』を手がけた Acacia の新作で、キャラクターデザインは同作に参加した 梅まろ が担当",
          "女子バンドと SNS の闇を題材にした、ダンジョン探索＋アドベンチャーの 2 部構成",
          "迷宮内には現実の SNS で見かけるような辛辣な書き込みが次々と現れ、「ネットの悪意」そのものがゲーム内の敵として描かれる",
          "「この迷宮は誰のものか」を読み解く推理要素があり、答えにたどり着くと少女の本性が公開処刑される",
          "音楽も攻略に関わる要素として組み込まれ、劇中バンドの楽曲がゲーム内に収録される",
          "TGS2026 の体験版は本編冒頭を展会用に再編集した約 10 分のノベルパートで、全音声＋未公開 MV を含む"
        ],
        synopsis: "SNS で多くの支持を集めるガールズバンド「Rag Drops」。そのボーカル、灯野ネオンは強気な性格と独特のスタイルで注目されていた。しかし突然ネオンの死が伝わり、ネット上が騒然とするなか、『毒りんご』と名乗る裏アカウントがバンドを公然と告発する。「ネオンが死んだのは、おまえたちのせいだ」と。告発を受けてメンバー同士が疑心暗鬼に陥るなか、少女たちのスマートフォンが異常な光を放ち、SNS の闇と悪意が形になった異世界「裏U」へと引きずり込まれる。生きて戻るには、奥に待つ「裏アカの主」までたどり着かねばならない。",
        ipSource: "Acacia のオリジナル企画（自社発の新規 IP）。外部 IP のライセンスではなく、G-MODE がパブリッシングを担当する",
        series: "Acacia は『魔法少女の魔女裁判』で知られる原作・制作チーム。本作はその流れを汲む新作で、2025 年 11 月 9 日に初の PV が公開され、同月 29 日の Indie Live Expo でも新 PV が出た",
        cast: "公式サイトにキャスト一覧の掲載はなく、報道間でも表記が分かれているため確定情報なし"
      },
      news: [
        { source: "Quest Board.JP（2026-11-27「Acacia 放送局」第 14 回・Steam 2027-01-29 発売決定・ウィッシュリスト 10 万件超・対応言語と CERO 審査）", url: "https://quest-board.jp/en/quests/acacia-2027-29-pc-steam-000000949-000001474" },
        { source: "Steam ストアページ『配信少女ノ裏垢迷宮』（発売日 2027-01-29・対応言語・開発 Acacia／Re,AER・発売 G-MODE）", url: "https://store.steampowered.com/app/4078190/" },
        { source: "ファミ通（2026-11-23 発売延期・Steam 版の新発売日は 11-27 20:00 の配信で発表）", url: "https://www.famitsu.com/article/202611/94823" },
        { source: "公式サイト『配信少女ノ裏垢迷宮』（発売時期・価格・ジャンル・対応機種）", url: "https://hanoura-maze.com/" },
        { source: "Yomimono（G-MODE 9/3 発表・TGS 体験版内容・出演者・ブース番号 09-E03）", url: "http://yomimono.id/acacia-s-haishin-shoujo-no-uraaka-meikyuu-gets-first-tgs2026-demo" },
        { source: "Soplayit（TGS 体験版の仕様と対応言語）", url: "https://soplayit.com/en/news/haisenshoujo-no-uraaka-meikyuu-demo-arrives-at-tgs-2026" }
      ],
      videos: [
        { label: "公式サイト『配信少女ノ裏垢迷宮』（メインビジュアル・システム紹介）", platform: "官方站", url: "https://hanoura-maze.com/" },
        { label: "報導（体験版の内容と未公開 MV の初公開について）", platform: "媒体", url: "https://soplayit.com/en/news/haisenshoujo-no-uraaka-meikyuu-demo-arrives-at-tgs-2026" }
      ],
      hype: {
        score: 54,
        signals: [
          "『魔法少女の魔女裁判』で固定ファンを持つ Acacia の新作で、SNS の闇を題材にした設定が日・中・韓の媒體で同時に報じられた",
          "TGS2026 のブース体験版に未公開 MV を同梱し、G-MODE が自社の看板出展として扱っている",
          "2026-05-01 に渋谷 Spotify O-nest で声優 6 名によるリアルライブ『Rag Drops LIVE -PROOF OF LIFE-』を開催し、終了後にボーカル死亡の設定を発表する段階的なプロモーションを実施",
          "発売日・価格・事前登録はいずれも未発表で、ウィッシュリスト数などの数値も公表されていない"
        ]
      },
      tags: ["新作発表", "主机", "PC", "Nintendo Switch", "アドベンチャー", "G-MODE", "TGS2026"]
    },
    {
      id: "haruka-ryugu-no-miko",
      kv: "assets/kv/haruka-ryugu-no-miko.jpg",
      kvSrc: "news.para-daily.com",
      company: "コーエーテクモゲームス（Ruby Party）",
      companyJp: "株式会社コーエーテクモゲームス（ルビーパーティー）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-01（新八葉「武田信玄」実装）",
      capturedAt: "2026-09-19",
      title: { jp: "遙かなる時空の中で 龍宮の神子", cn: "遥远时空 龙宫的神子", en: "Harukanaru Toki no Naka de: Ryugu no Miko" },
      genre: "女性向け恋愛アドベンチャー（スマホ運営型・基本無料＋召喚課金）",
      platforms: ["iOS", "Android"],
      release: "2025-11-28（日本国内でサービス開始済み）",
      releasePrecision: "已发售",
      summary: "光荣特库摩旗下女性向品牌 Ruby Party 的「遥远时空（ネオロマンス）」系列完全新作手机游戏，2025 年 11 月 28 日在日本 App Store／Google Play 上线，是系列首款智能手机原生的完全新作，运营形态为基本免费＋召唤（抽卡）。舞台是幻想的水之都「龙宫」：被龙神选为「神子」的玩家与历代英雄「八叶」共同生活于此，并穿越到他们所生活的时代，为拯救濒临崩坏的时空而战，同时体验「水都的平稳日常恋爱」与「由历史界编织的壮阔恋爱」两条线。2026 年 9 月 1 日实装新八叶「武田信玄」（CV：下鶴直幸）。同月出展 TGS2026，展台以闪光灯下「八叶环绕神子」的写真点取代试玩机，9 月 20 日在幕张主舞台举办特别舞台并有线上直播。",
      highlight: "【TGS2026 9/19】コーエーテクモゲームス 展台本届不设试玩机与机器展示，改为「闪光灯亮起时八叶环绕神子」的写真点；关注官方 Instagram 或带 hashtag 在 X 发帖各可换 1 种贴纸。9/20 14:30-15:15 于主舞台举办「りゅうみこ出張かわらばん TGS2026 特別号」（登坛：三浦勝之・戸谷菊之介・鈴木裕斗），会场外亦同步直播。　本作 2025-11-28 已在日服上线、运营近 10 个月，2026-09-01 实装新八叶「武田信玄」——本站按「在营作品的窗口内进展」收录，不以新作计（2026-09-20 修正：卡片原误标「新作发表」）。本条是「女性向」这条长期空白线上少见的在营手游进展存档。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アプリ内課金＝召喚・育成アイテム課金あり）",
        preReg: { open: false, since: "", reward: "事前登録はサービス開始前（2025-11）に終了。登録目標を達成したため、開始時に「縁結び召喚札」や育成素材などの開始記念報酬が配布された" },
        developer: "株式会社コーエーテクモゲームス（ルビーパーティー）",
        publisher: "株式会社コーエーテクモゲームス",
        region: "日本（日本国内のみ。海外版は未配信）",
        distribution: "App Store / Google Play（日本国内）",
        payment: [],
        ipSource: "コーエーテクモが 2000 年から展開する女性向けブランド「ネオロマンス」の『遙かなる時空の中で』シリーズ（自社 IP）。外部 IP のライセンスではなく、IP ホルダー自身が開発・配信する。2025 年にシリーズ 25 周年",
        series: "家庭用では『遙かなる時空の中で6』（2015）『同7』（2020・Switch）など、モバイルでは『遙かなる時空の中で Ultimate』（2019）に続く。本作は「完全新作」として企画されたシリーズ初のスマホネイティブ作品",
        features: [
          "シリーズ初のスマートフォン向け完全新作。幻想の水の都「龍宮」を拠点に歴史上の英雄「八葉」たちと暮らし、「水都での穏やかな日常恋愛」と「歴史界で紡ぐ壮大な恋愛」の 2 軸で物語が進む恋愛アドベンチャー",
          "時間経過で育成アイテムが貯まる仕組みや、八葉が依頼・装備製作を代行する「離れていても彼を感じられる」設計",
          "「一緒に寝る」機能があり、寝息や寝言に触れられる演出が用意されている",
          "2026-09-01 のメンテナンス後より新八葉「武田信玄」を実装（燎炎の世界の「天の白虎」、キャラクターデザインは 岩本ゼロゴ）",
          "2026 年 9 月に TGS2026 へ出展。展台は試玩台を置かず、フラッシュで八葉が現れる写真スポットとステージで展開"
        ],
        synopsis: "プレイヤーは龍神に選ばれた「神子」として、幻想の水の都「龍宮」へ招かれる。そこには各時代の英雄「八葉」が暮らしており、彼らと共に水都での穏やかな日常を過ごしながら、彼らが生きた時代へと渡り、崩壊しかけた時空を救うために戦う。水都での恋と、歴史界で織りなされる壮大な恋という 2 つの関係を同時に描く構成になっている。",
        cast: "武田信玄：下鶴直幸（2026-09-01 実装）／TGS2026 主舞台ステージ（9/20）登壇：三浦勝之（源頼朝 役）・戸谷菊之介（平清盛 役）・鈴木裕斗（桂小五郎 役）"
      },
      news: [
        { source: "Yomimono（4Gamer 発の報道：TGS2026 展台の写真点・ステッカー配布条件・9/20 ステージ日程）", url: "https://www.yomimono.id/koei-tecmo-brings-ryugu-no-miko-photo-spot-to-tokyo-game-show-2026" },
        { source: "公式キャラクター紹介ページ（武田信玄／CV 下鶴直幸・キャラクターデザイン 岩本ゼロゴ）", url: "https://www.gamecity.ne.jp/haruka-ryugu/characters/chara08_takedashingen.html" },
        { source: "Paradaily（TGS2026 舞台日程まとめ：9/20「りゅうみこ出張かわらばん 特別号」登壇声優）", url: "https://news.para-daily.com/?p=196360" }
      ],
      videos: [
        { label: "報道（TGS2026 展台の写真点と 9/20 主舞台ステージの内容）", platform: "媒体", url: "https://www.yomimono.id/koei-tecmo-brings-ryugu-no-miko-photo-spot-to-tokyo-game-show-2026" },
        { label: "報道（TGS2026 舞台日程・登壇者一覧）", platform: "媒体", url: "https://news.para-daily.com/?p=196360" }
      ],
      hype: {
        score: 58,
        signals: [
          "ネオロマンス 25 周年の年に投入された『遙かなる時空の中で』の完全新作で、シリーズ固定ファンの支持が厚い",
          "App Store の日本国内レビューは 5,526 件・平均 4.3（2026-08-26 時点の掲載情報）",
          "シリーズの原点である 2000 年の初代から数えて 25 年目にあたり、0.5 周年記念グッズや コーエーテクモ公式ストアでの物販など多面展開を実施",
          "TGS2026 は試玩台を設けず写真点とステージのみで出展するなど、体験型より感情訴求型のプロモーションに寄せている"
        ]
      },
      tags: ["既存タイトル", "スマホ", "女性向け", "コーエーテクモ", "サービス中", "TGS2026"]
    },
    {
      id: "hakuoki-shinkai-kiwame",
      kv: "assets/kv/hakuoki-shinkai-kiwame.jpg",
      kvSrc: "cpstesters.com",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-13（Otomate Party 2026 で発表）",
      capturedAt: "2026-09-20",
      title: { jp: "薄桜鬼 真改 極", cn: "薄樱鬼 真改 极", en: "Hakuoki Shinkai Kiwame" },
      genre: "女性向けドラマティック ADV（シリーズ集大成）",
      platforms: ["Nintendo Switch 2"],
      release: "未定（2027 年のオトメイト 20 周年記念タイトルとして展開）",
      releasePrecision: "未定",
      summary: "Otomate 在 2026-09-13 的「Otomate Party 2026」公布的《薄樱鬼》系列集大成作品，同时被列为 2027 年 Otomate 品牌 20 周年纪念企划之一。本作把此前在 Nintendo Switch 发售的《薄桜鬼 真改》系列 6 部作品打包收进一套，系列综合制作人藤澤経清与角色原画「四季咲組」继续担任，是 2008 年起步、已衍生出动画／舞台／真人版的长寿乙女 IP 首次登上 Nintendo Switch 2。官方把「集大成」定位在打包既有 6 部真改系列，而非追加新剧情，因此更接近面向新一代硬件的收藏向再版。发售时期、价格与特典均未公布。",
      highlight: "【発表 2026-09-13】Otomate Party 2026 公布把《薄桜鬼 真改》系列 6 作打包的 Nintendo Switch 2 集大成版，并列入 2027 年品牌 20 周年纪念企划，发售时期与价格未公布。　《薄樱鬼》自 2008 年首作以来反复移植、复刻仍持续有玩家买单，这次是系列首度进入 Switch 2；但「集大成＝打包既有作品」意味着新内容有限，热度主要来自既有粉丝的买回需求。",
      console: {
        status: "発売時期未発表（2027 年のオトメイト 20 周年記念タイトル）",
        os: ["Nintendo Switch 2"],
        monetization: "パッケージ版・ダウンロード版を予定（価格未発表）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（対応言語・配信地域の詳細は未発表）",
        distribution: "パッケージ版・ダウンロード版を予定（詳細未発表）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "『薄桜鬼 真改』シリーズの既発売 6 作を 1 本にまとめて収録する集大成版",
          "シリーズ綜合ディレクター・藤澤経清と、キャラクター原画の四季咲組が引き続き担当",
          "2008 年の第 1 作から続く乙女ゲームの代表 IP にとって、シリーズ初の Nintendo Switch 2 向けタイトル",
          "オトメイトブランド 20 周年（2027 年）の記念ラインナップの一つとして発表された",
          "発売時期・価格・店舗別特典などの詳細は未発表"
        ],
        synopsis: "幕末の京都を舞台に、新選組の隊士たちと主人公・雪村千鶴との関わりを描く『薄桜鬼』シリーズ。本作は『薄桜鬼 真改』として展開してきた既発売 6 作を Nintendo Switch 2 向けにまとめて収録する集大成版で、シリーズの物語を一つのパッケージで通して追える位置づけとなる。",
        ipSource: "『薄桜鬼』シリーズ（アイディアファクトリー／オトメイト）。ゲーム発のオリジナル企画で、原作は同シリーズ第 1 作",
        series: "『薄桜鬼』は 2008 年発売の第 1 作から始まった乙女向けゲーム。本作は『薄桜鬼 真改』シリーズ 6 作の集大成版で、2027 年のオトメイト 20 周年記念タイトルに位置づけられている"
      },
      news: [
        { source: "Yomimono（Otomate Party 2026 で発表されたタイトル一覧）", url: "https://www.yomimono.id/otomate-reveals-hakuoki-shinkai-kiwame-and-four-other-titles" },
        { source: "Anime News 要約（Otomate 20 周年ラインナップの整理）", url: "https://news.seasonalanime.com/otomate-brand-unveils-hakuki-shinkai-kiwame-other-new-game-r-ffa93a" }
      ],
      videos: [
        { label: "発表内容のまとめ報道（発表映像・キービジュアルを掲載）", platform: "媒体", url: "https://cpstesters.com/otomate-brand-unveils-hakuoki-shinkai-kiwame-other-new-game-releases-news/" }
      ],
      hype: {
        score: 55,
        signals: [
          "『薄桜鬼』は 2008 年から続く乙女ゲームの代表 IP で、20 周年記念として Switch 2 に集大成版が投入される",
          "既発売 6 作の収録という再版構成のため、新規性よりも既存ファンの買い直し需要が中心になる",
          "乙女向けは国内市場が限定的で、海外展開や大型メディア露出は見込みにくい"
        ]
      },
      tags: ["新作発表", "女性向ADV", "Switch2", "集大成", "オトメイト"]
    },
    {
      id: "kimi-wa-yukima-koimusubi",
      kv: "assets/kv/kimi-wa-yukima-koimusubi.jpg",
      kvSrc: "公式サイト",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-13（Otomate Party 2026 で発表）",
      capturedAt: "2026-09-20",
      title: { jp: "君は雪間に希う -恋結び-", cn: "君于雪中希冀 -恋结-", en: "Kimi wa Yukima ni Koinegau: Koi Musubi" },
      genre: "女性向け和風ファンタジー ADV（ファンディスク）",
      platforms: ["Nintendo Switch", "Nintendo Switch Lite"],
      release: "未定（発売日・価格未発表）",
      releasePrecision: "未定",
      summary: "Otomate 在 2026-09-13「Otomate Party 2026」公布的女性向新作，是 2021 年发售的和风幻想恋爱 ADV《君は雪間に希う》的正式续篇（Fan Disc），描写本篇各角色结局之后的恋人日常。制作班底沿用前作——原作与制作人由搞笑组合ハライチ 的岩井勇気担任，浪川大輔 负责监修协力，角色设计与原画由 Team.ナガオカ 担任，主要配音阵容也延续前作的小林裕介／前野智昭／山下誠一郎／佐藤拓也／浪川大輔／斉藤壮馬。平台为 Nintendo Switch／Switch Lite，发售日与价格均未公布；前作的繁体中文版曾于 2022-10-20 由亚洲代理发行，因而本次续篇也具备中文化预期。",
      highlight: "【発表 2026-09-13】Otomate Party 2026 公布《君は雪間に希う》的 Fan Disc《-恋結び-》，制作班底与声优阵容整体延续前作，平台为 Switch／Switch Lite，发售日与价格未公布。　前作是 2021 年由ハライチ 岩井勇気 担任原作与制作人、浪川大輔 监修协力的和风幻想作品，属于 Otomate 里「艺人主创」色彩较浓的一条线，Fan Disc 对既有玩家的确定性较高但话题外延有限。",
      console: {
        status: "発売日未発表（開発中）",
        os: ["Nintendo Switch", "Nintendo Switch Lite"],
        monetization: "パッケージ版・ダウンロード版を予定（価格未発表）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（対応言語・配信地域の詳細は未発表）",
        distribution: "パッケージ版・ダウンロード版を予定（詳細未発表）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "2021 年発売の『君は雪間に希う』のファンディスクで、各攻略対象の恋愛エンディング後を描く",
          "原作・プロデューサーは 岩井勇気（ハライチ）、監修協力は 浪川大輔 が前作から続投",
          "キャラクターデザイン・原画は前作同様 Team.ナガオカ が担当",
          "主要キャストも前作から続投し、江戸・御庭番・奇虚を軸にした和風幻想世界をそのまま引き継ぐ",
          "発売日・価格・初回特典などの詳細は未発表"
        ],
        synopsis: "江戸の町を舞台に、御庭番と「奇虚」と呼ばれる存在をめぐる物語を描いた『君は雪間に希う』。本作はそのファンディスクで、前作で描かれた各ルートの結末のあと、恋人同士となった主人公と攻略対象たちの日常と関係の続きを描く位置づけとなる。",
        ipSource: "『君は雪間に希う』（アイディアファクトリー／オトメイト）のファンディスク。原作は同シリーズ第 1 作",
        series: "前作『君は雪間に希う』は 2021 年に発売された和風ファンタジーの女性向け恋愛 ADV。繁体字中国語版は 2022-10-20 にアジア向けにリリースされている",
        cast: "小林裕介／前野智昭／山下誠一郎／佐藤拓也／浪川大輔／斉藤壮馬（前作からの続投）"
      },
      news: [
        { source: "SouNova 少女星（Fan Disc の制作体制・声優・前作の展開）", url: "https://sounova.com/game/kimi-yukima-negau-koimusubi" },
        { source: "Yomimono（Otomate Party 2026 で発表されたタイトル一覧）", url: "https://www.yomimono.id/otomate-reveals-hakuoki-shinkai-kiwame-and-four-other-titles" }
      ],
      videos: [
        { label: "発表内容の報道（公式ティザー映像・キービジュアルを掲載）", platform: "媒体", url: "https://sounova.com/game/kimi-yukima-negau-koimusubi" }
      ],
      hype: {
        score: 48,
        signals: [
          "2021 年発売の前作に対して、制作体制とキャストをほぼ完全に引き継いだファンディスク",
          "ファンディスクのため新規プレイヤーの流入は限定的で、既存ファンの支持が中心",
          "発売日・価格・DL 数などの公開数値はまだ発表されていない"
        ]
      },
      tags: ["新作発表", "女性向ADV", "Switch", "ファンディスク", "オトメイト"]
    },
    {
      id: "shinso-no-doppelt",
      kv: "assets/kv/shinso-no-doppelt.jpg",
      kvSrc: "公式サイト",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-13（Otomate Party 2026 で発表）",
      capturedAt: "2026-09-20",
      title: { jp: "深窓のドッペルト ～輝血香ル黒佐切ノ誣イ言～", cn: "深窗的双生子 ～辉血香的黑佐切谎言～", en: "Shinso no Doppelt: Kagachi Kaoru Kuro Sagiri no Shiigoto" },
      genre: "女性向け恋愛 ADV（昭和レトロ・サスペンス）",
      platforms: ["Nintendo Switch", "Nintendo Switch Lite"],
      release: "未定（発売日・価格未発表）",
      releasePrecision: "未定",
      summary: "Otomate 于 2026-09-13「Otomate Party 2026」公布的全新女性向恋爱 ADV，舞台设在昭和 22 年（1947 年）战败后不久的日本：一座远离外界的西式宅邸里住着一位千金小姐与数名未婚夫候补，众人各自怀有不愿示人的秘密，故事围绕「谎言与真实」之间的摇摆展开，官方用「骗シ愛」概括这种彼此试探的关系。角色设计由先崎真琴担任，监督为青木ひろえ，助监督为ジョー，两人此前都有 LoverPretend／SympathyKiss 等作品经验，因而本作被定位为「不靠甜、而靠战后世相里人人藏私的窒息感」。平台为 Nintendo Switch／Switch Lite，发售日与价格未公布。",
      highlight: "【発表 2026-09-13】Otomate Party 2026 公布 1947 年战后世相为舞台的原创新作《深窓のドッペルト》，角色设计 先崎真琴、监督 青木ひろえ、助监督 ジョー，平台 Switch／Switch Lite，发售日与价格未公布。　Otomate 在本届 Party 的 5 款发表里唯一「非续作、非移植、非 20 周年打包」的正统新作之一，把「骗爱」做成关系结构而非单纯的甜向恋爱，是这条产品线里较有野心的一作。",
      console: {
        status: "発売日未発表（開発中）",
        os: ["Nintendo Switch", "Nintendo Switch Lite"],
        monetization: "パッケージ版・ダウンロード版を予定（価格未発表）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（対応言語・配信地域の詳細は未発表）",
        distribution: "パッケージ版・ダウンロード版を予定（詳細未発表）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "昭和 22 年（1947 年）の戦後日本を舞台にした、オトメイトの完全新作恋愛 ADV",
          "孤立した洋館に集まった身分も性格も異なる婚約者候補たちが、それぞれ秘密を抱えている",
          "キーワードは「昭和レトロ」「嘘と真実」「お嬢様と婚約者候補」。公式は関係性を「騙シ愛」と表現している",
          "キャラクターデザインは 先崎真琴、監督は 青木ひろえ、助監督は ジョー が担当",
          "発売日・価格・対応機種の詳細（Switch 2 版の有無など）は未発表"
        ],
        synopsis: "1947 年、戦後の日本。社会が少しずつ建て直され、暮らしと価値観が急速に変わっていくなか、外界から離れた洋館に一人のお嬢様と数名の婚約者候補が暮らしている。鯉野波嗣緒、六栄京士郎、行仙治影臣、砌正護はそれぞれ立場も性格も異なり、同時に人に知られたくない秘密を抱えている。やがて関係が深まるにつれ、単純な縁組の話は言葉にできない思惑へと変わっていく。",
        ipSource: "オトメイトの完全新作（オリジナル IP）。外部 IP のライセンスではなく自社ブランド作品",
        series: "オトメイト 20 周年（2027 年）に合わせた発表ラインナップの一つ。監督の 青木ひろえ は『SympathyKiss』『LoverPretend』、助監督の ジョー は『LoverPretend』のスタッフ",
        caution: "タイトルの表記・読みは報道により揺れがあり（『深窓のドッペルト』）、公式サイト上の確定表記は未確認"
      },
      news: [
        { source: "SouNova 少女星（世界観・スタッフ・公式コメントの報道）", url: "https://sounova.com/game/shinso-no-doppel-otomate" },
        { source: "Yomimono（Otomate Party 2026 で発表されたタイトル一覧）", url: "https://www.yomimono.id/otomate-reveals-hakuoki-shinkai-kiwame-and-four-other-titles" }
      ],
      videos: [
        { label: "発表内容の報道（公式 PV の映像とキービジュアルを掲載）", platform: "媒体", url: "https://sounova.com/game/shinso-no-doppel-otomate" }
      ],
      hype: {
        score: 52,
        signals: [
          "オトメイト Party 2026 で発表された 5 作のうち、完全新作は『VELVET CANDY TINT KISS』と本作の 2 作のみ",
          "戦後昭和を舞台にした設定と「騙シ愛」という関係性の切り口が、日台中の乙女ゲーム媒體で同時に報じられた",
          "スタッフは『LoverPretend』系の布陣で、ブランド内では中規模の企画と見られる"
        ]
      },
      tags: ["新作発表", "女性向ADV", "Switch", "オリジナルIP", "オトメイト"]
    },
    {
      id: "velvet-candy-tint-kiss",
      kv: "assets/kv/velvet-candy-tint-kiss.jpg",
      kvSrc: "公式サイト",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-12（Otomate Party 2026 初日夜公演で発表）",
      capturedAt: "2026-09-20",
      title: { jp: "VELVET CANDY TINT KISS", cn: "VELVET CANDY TINT KISS", en: "Velvet Candy Tint Kiss" },
      genre: "女性向け現代ファンタジー恋愛 ADV",
      platforms: ["Nintendo Switch", "Nintendo Switch Lite"],
      release: "未定（発売日・価格未発表）",
      releasePrecision: "未定",
      summary: "Otomate 于 2026-09-12 的「Otomate Party 2026」初日夜公演公布的全新女性向恋爱 ADV，舞台在现代日本，主打「危险的吻」：主人公是身份被隐去的神秘女主角，仅凭一个吻就可能把人类男性彻底俘获，把「接吻」从剧情高潮的奖励直接变成核心机制。攻略对象包括危险气质的「学生男公关」与理应是纯洁「新任圣职者」的双胞胎、专门对抗黑暗势力的「驱魔师」搭档，以及自称打工领班的谜之男子。原画由御堂マヰカ担任、监督为廣のり子、脚本由トライファクション 负责。平台为 Nintendo Switch／Switch Lite，发售日与价格未公布。",
      highlight: "【発表 2026-09-12】Otomate Party 2026 初日夜公演公布现代日本为舞台的新作《VELVET CANDY TINT KISS》，原画 御堂マヰカ、监督 廣のり子、脚本 トライファクション，平台 Switch／Switch Lite，发售日与价格未公布。　把「吻」从剧情高潮的奖励直接做成核心机制，在乙女游戏里属于少见的方向；成或败高度依赖剧本能否撑住概念，中间态的可能性不大。",
      console: {
        status: "発売日未発表（開発中）",
        os: ["Nintendo Switch", "Nintendo Switch Lite"],
        monetization: "パッケージ版・ダウンロード版を予定（価格未発表）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（対応言語・配信地域の詳細は未発表）",
        distribution: "パッケージ版・ダウンロード版を予定（詳細未発表）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "現代日本を舞台にしたオトメイトの完全新作で、主軸は「危険なキス」による攻略",
          "主人公は正体が伏せられた存在で、キス一つで人間の男性を虜にできる設定",
          "攻略対象は「学生ホスト」と「新米聖職者」の双子、対悪魔の「祓魔師」コンビ、自称バイトリーダーの謎の男",
          "原画は 御堂マヰカ、監督は 廣のり子、脚本は トライファクション が担当",
          "発売日・価格など詳細は未発表"
        ],
        synopsis: "現代日本の街を舞台に、正体を伏せた主人公が「キス」を切り札として人間の男性たちを虜にしていく物語。危険な魅力を纏う学生ホストと、その双子で聖職者を名乗る男、闇と戦う祓魔師のコンビ、そして自称バイトリーダーの謎の男。彼らとの関係をどう深め、どこまで踏み込むかをプレイヤーが選ぶ構成になっている。",
        ipSource: "オトメイトの完全新作（オリジナル IP）。外部 IP のライセンスではなく自社ブランド作品",
        series: "オトメイト 20 周年（2027 年）に合わせた発表ラインナップの一つ。同ブランドは『薄桜鬼』『君は雪間に希う』などの恋愛 ADV を継続的に展開している",
        caution: "主人公の正体を示す設定語は公式でも伏字（■■）で伏せられており、確定情報は未公開"
      },
      news: [
        { source: "SouNova 少女星（世界観・攻略対象・スタッフの報道）", url: "https://sounova.com/game/velvet-candy-tint-kiss-otomate" },
        { source: "Yomimono（Otomate Party 2026 で発表されたタイトル一覧）", url: "https://www.yomimono.id/otomate-reveals-hakuoki-shinkai-kiwame-and-four-other-titles" }
      ],
      videos: [
        { label: "発表内容の報道（公式 PV とキービジュアルを掲載）", platform: "媒体", url: "https://sounova.com/game/velvet-candy-tint-kiss-otomate" }
      ],
      hype: {
        score: 50,
        signals: [
          "「キスで男性を虜にする」という設定を玩法の核に据えた、乙女ゲームでは珍しい切り口",
          "オトメイト Party 2026 で発表された完全新作 2 作の一つで、現代ファンタジー路線を担う",
          "発売日・価格・DL 数などの公開数値はまだ発表されていない"
        ]
      },
      tags: ["新作発表", "女性向ADV", "Switch", "オリジナルIP", "オトメイト"]
    },
    {
      id: "genroh-switch",
      kv: "assets/kv/genroh-switch.jpg",
      kvSrc: "news.seasonalanime.com",
      company: "Idea Factory (Otomate)",
      companyJp: "アイディアファクトリー株式会社（オトメイト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-13（Otomate Party 2026 で発表）",
      capturedAt: "2026-09-20",
      title: { jp: "源狼 GENROH", cn: "源狼 GENROH", en: "GENROH" },
      genre: "女性向け歴史ロマン ADV（移植）",
      platforms: ["Nintendo Switch", "Nintendo Switch Lite"],
      release: "2027年（時期未定）",
      releasePrecision: "年",
      summary: "Otomate 于 2026-09-13「Otomate Party 2026」公布的移植作品：2012 年在 PSP 发售的女性向历史浪漫 ADV《源狼 GENROH》将登陆 Nintendo Switch／Switch Lite，预定 2027 年推出，并纳入 Otomate 的移植系列「オトメイト Graffiti」第 14 弹。作品以源平合战为舞台，企划原案与角色设计中村龍徳、主线剧本高瀬美恵、主题歌東儀秀樹 均沿用原版班底，配音阵容包括立花慎之介／津田健次郎／松岡禎丞 等。官方把这次移植定位为「以全新诠释的源平合战为舞台」的再版，原作当年评价两极——人设、世界观、声优与音乐获得好评，剧本则被认为可惜。发售日与价格未公布。",
      highlight: "【発表 2026-09-13】Otomate Party 2026 公布 2012 年 PSP 作品《源狼 GENROH》移植 Switch／Switch Lite，预定 2027 年推出，列入「オトメイト Graffiti」第 14 弹。　原版企划原案 中村龍徳、剧本 高瀬美恵、主题歌 東儀秀樹 的班底完整保留，属于把旧作重新打包给现存粉丝的稳定操作；相隔 14 年的再版能否吸引新玩家，取决于移植是否追加内容。",
      console: {
        status: "2027 年発売予定（時期未定）",
        os: ["Nintendo Switch", "Nintendo Switch Lite"],
        monetization: "パッケージ版・ダウンロード版を予定（価格未発表）",
        developer: "アイディアファクトリー（オトメイト）",
        publisher: "アイディアファクトリー",
        region: "日本（対応言語・配信地域の詳細は未発表）",
        distribution: "パッケージ版・ダウンロード版を予定（詳細未発表）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "2012 年に PSP で発売された『源狼 GENROH』の Nintendo Switch 向け移植",
          "オトメイトの移植レーベル「オトメイト Graffiti」の第 14 弾として位置づけられている",
          "源平合戦を「新たな解釈」で描く歴史ロマンで、企画原案・キャラクターデザインは 中村龍徳 が担当",
          "メインシナリオは 高瀬美恵、主題歌は 東儀秀樹 が手がけた原版スタッフを踏襲",
          "発売日・価格・移植に伴う追加要素の有無は未発表"
        ],
        synopsis: "源平の争乱を舞台に、歴史の表舞台と裏側の双方を描く女性向けの歴史ロマン ADV。プレイヤーは物語のなかで武将たちと関わりながら、合戦の趨勢と登場人物たちの思惑が交差する筋道を追っていく。原版は 2012 年に PSP 向けに発売され、今回の Nintendo Switch 版はその再構成となる。",
        ipSource: "2012 年発売の『源狼 GENROH』（アイディアファクトリー／オトメイト）の移植。原作はゲームオリジナル企画",
        series: "オトメイトの移植レーベル「オトメイト Graffiti」の第 14 弾。同レーベルは旧作を現行ハードで遊べる形に整えて再リリースする位置づけ",
        cast: "立花慎之介／津田健次郎／松岡禎丞"
      },
      news: [
        { source: "Yomimono（Otomate Party 2026 で発表されたタイトル一覧と移植レーベル情報）", url: "https://www.yomimono.id/otomate-reveals-hakuoki-shinkai-kiwame-and-four-other-titles" },
        { source: "Anime News 要約（GENROH の Otomate Graffiti 第 14 弾としての位置づけ）", url: "https://news.seasonalanime.com/otomate-brand-unveils-hakuki-shinkai-kiwame-other-new-game-r-ffa93a" }
      ],
      videos: [
        { label: "発表内容のまとめ報道（発表映像・キービジュアルを掲載）", platform: "媒体", url: "https://cpstesters.com/otomate-brand-unveils-hakuoki-shinkai-kiwame-other-new-game-releases-news/" }
      ],
      hype: {
        score: 46,
        signals: [
          "2012 年の PSP 作品の移植で、新規制作ではなく再リリースに近い位置づけ",
          "企画原案・キャラクターデザインの中村龍徳、主題歌の東儀秀樹など原版スタッフの名前が当時から評価されてきた",
          "移植に伴う追加要素や発売日・価格は未発表で、公開数値もない"
        ]
      },
      tags: ["新作発表", "女性向ADV", "Switch", "移植", "オトメイト"]
    },
    {
      id: "nobunaga-hishou",
      kv: "assets/kv/nobunaga-hishou.jpg",
      kvSrc: "quest-board.jp",
      company: "Koei Tecmo Games",
      companyJp: "株式会社コーエーテクモゲームス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-25（発売日 2027-03-12 決定・新 PV 公開・TV アニメ「転生貴族、鑑定スキルで成り上がる」コラボ発表）",
      capturedAt: "2026-11-27",
      title: { jp: "信長の野望・飛翔", cn: "信长之野望·飞翔", en: "NOBUNAGA'S AMBITION: Hishou" },
      genre: "歴史シミュレーション",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2027-03-12（PS5／Nintendo Switch 2／PC (Steam)。通常版 11,880 円／TREASURE BOX 19,360 円／Digital Deluxe Edition 16,830 円）",
      releasePrecision: "日",
      summary: "光荣特库摩「シブサワ・コウ」品牌 45 周年推出的《信长之野望》系列完全新作，是继《新生》之后约 4 年的正统续作。核心新系统是系列首次导入的「大義名分」——武将带「革新／保守／忠義／実利」四种气质，成为大名后气质会成为家风，与举兵名分相合则效果提升；内政方面「城下町内政」时隔约 20 年复活，设施成组会形成「特区」，土地适应性随周边建筑改变。2026-11-25 官方直播确定 2027-03-12 发售，平台为 PS5／Switch 2／Steam（Switch 版已于 11-18 中止），并公布 TREASURE BOX／Digital Deluxe 与 TV 动画《転生貴族、鑑定スキルで成り上がる》联动。",
      highlight: "【11-25 発売日 2027-03-12 決定】コーエーテクモゲームスが公式生放送 第 1 回で『信長の野望・飛翔』の発売日を 2027-03-12 に決め、新 PV を公開した。通常版 11,880 円／TREASURE BOX 19,360 円／Digital Deluxe Edition 16,830 円で予約受付中。早期購入特典はシナリオ「川中島の戦い」、DL 版予約は「厳島の戦い」も付く。TV アニメ「転生貴族、鑑定スキルで成り上がる」とのコラボも発表。　11-18 に Switch 版を中止して PS5／Switch 2／Steam の 3 機種へ集約した 45 周年記念作で、TGS2026 では「城下町内政」約 20 年ぶり復活と「大義名分」システムを披露している。",
      console: {
        status: "2027-03-12 発売予定（PS5／Switch 2／Steam の 3 機種。パッケージ版・ダウンロード版とも予約受付中）",
        os: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
        monetization: "通常版 11,880 円／TREASURE BOX 19,360 円／Digital Deluxe Edition 16,830 円（税込）",
        developer: "コーエーテクモゲームス（シブサワ・コウ ブランド）",
        publisher: "コーエーテクモゲームス",
        region: "日本（繁体字中国語のインターフェース・字幕対応を発表）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam", "全国のゲーム取扱店"],
        features: [
          "シブサワ・コウ 45 周年記念となる『信長の野望』シリーズの完全新作で、前作『新生』から約 4 年ぶり",
          "シリーズ初の「ストーリーモード」を搭載し、織田信長の生涯を軸に戦国の流れを追う",
          "シリーズ初の「大義名分」システム。武将は革新・保守・忠義・実利の四気質を持ち、大名になると気質が家風となる",
          "城下町の内政が約 20 年ぶりに復活。施設を自由に配置し、同種の施設をまとめると「特区」として効果が上がる",
          "TGS2026 の会場で体験版を試遊可能で、ステージでは体験版を使った実機プレイが初公開された",
          "早期購入特典はシナリオ「川中島の戦い」、ダウンロード版の予約購入では「厳島の戦い」も付属する"
        ],
        synopsis: "戦国時代、武将たちは何のために戦うのか。本作は「大義名分」を軸に、天下統一までの道筋を描く歴史シミュレーション。プレイヤーは戦国大名の一人となり、内政・外交・合戦を通じて勢力を広げる。戦には名分が必要で、理由なき挙兵には家臣が従わない。合戦の地図は平地の自由移動と、道幅の限られた細い道が混在し、平地の要所を取ると士気が上がる。",
        ipSource: "『信長の野望』シリーズ（コーエーテクモゲームス／シブサワ・コウ）。歴史シミュレーションのオリジナル企画",
        series: "シブサワ・コウ 45 周年記念作。前作は『信長の野望・新生』で、本作はその約 4 年後の完全新作にあたる。2026-06-09 の Nintendo Direct で初公開された"
      },
      news: [
        { source: "4Gamer（2026-11-26 発売日 2027-03-12 決定・新 PV・価格と限定版・アニメコラボ）", url: "https://www.4gamer.net/games/015/G101576/20261126002/" },
        { source: "AppBank（2026-11-19 公式生放送 第 1 回の 11-25 20:00 配信決定・製品概要：対応機種 PS5／Switch 2／Steam、11,880 円）", url: "https://www.appbank.net/2026/11/19/game/3170026.php" },
        { source: "Quest Board.JP（2026-11-18 発売機種変更：Switch 版中止と 3 機種への集約・生放送 11-25）", url: "https://quest-board.jp/en/quests/buzz-switch-ps5swi-20261119" },
        { source: "『信長の野望・飛翔』公式サイト（コーエーテクモゲームス）", url: "https://www.gamecity.ne.jp/hishou/jp/" }
      ],
      videos: [
        { label: "4Gamer 記事（発売日発表の新プロモーション映像を掲載）", platform: "媒体", url: "https://www.4gamer.net/games/015/G101576/20261126002/" },
        { label: "公式生放送 第 1 回（2026-11-25 20:00〜・発売日発表と実機プレイ）", platform: "YouTube", url: "https://www.youtube.com/live/M7HUbfNQLXU" }
      ],
      hype: {
        score: 66,
        signals: [
          "シブサワ・コウ 45 周年記念作で、シリーズ通算 40 年近い歴史を持つ国内向け看板タイトル",
          "発売日 2027-03-12 が確定し、通常版・TREASURE BOX・Digital Deluxe の 3 形態で予約受付が始まった",
          "「城下町内政が約 20 年ぶりに復活」「シリーズ初のストーリーモード」など、シリーズファンに直接効く変更点が並ぶ",
          "TV アニメ「転生貴族、鑑定スキルで成り上がる」とのコラボで、シリーズ外の層への接点も用意した"
        ]
      },
      tags: ["新作", "歴史SLG", "Switch2", "PS5", "コーエーテクモ", "TGS2026"]
    },
    {
      id: "sugar-lies",
      kv: "assets/kv/sugar-lies.jpg",
      kvSrc: "play.asia",
      company: "Kogado Studio",
      companyJp: "株式会社工画堂スタジオ",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-18（KONAMI の TGS2026 生放送内で発表）",
      capturedAt: "2026-09-20",
      title: { jp: "Sugar Lies", cn: "Sugar Lies", en: "Sugar Lies" },
      genre: "恋愛ビジュアルノベル（短編）",
      platforms: ["PC (Steam)", "Nintendo Switch"],
      release: "2026年末（PC／Steam、2,860 円）／2027年春（Nintendo Switch、パッケージ版 4,000 円）",
      releasePrecision: "期",
      summary: "工画堂スタジオ 于 2026-09-18 的 KONAMI「TGS2026 LIVE」直播环节公布的新作恋爱视觉小说，描写「讨厌谎言的青年 × 说谎如呼吸的少女」的夏日短篇故事：主人公长月秋人只要看到别人说谎或演戏就会产生生理性的排斥与恶心，却在此时遇上了比谁都擅长扮演「理想自我」的樱宫结衣，并在童年玩伴雪平灯里之间摇摆。发行 Kogado Studio、开发 Team S:OWLS，企划 Kawasyonin49，角色设计 Ringopann・Omoti，音乐 Ryusei，开场主题曲《Truth or Lies》由 Raito 作曲、两位女主角声优演唱。2026 年末先登陆 PC（Steam，2,860 日元），2027 年春发售 Switch 版（日版实体版 4,000 日元），支持英／日／繁中／简中。",
      highlight: "【発表 2026-09-18】KONAMI 的 TGS2026 直播公布工画堂スタジオ 的新作恋爱视觉小说《Sugar Lies》并定档：PC／Steam 2026 年末 2,860 日元、Nintendo Switch 2027 年春（日版实体版 4,000 日元），支持英日繁中简中。　这是工画堂继长年短篇视觉小说路线后的又一自社企划，发布场合却选在 KONAMI 的 TGS 直播环节而非自家渠道，PC 先行、Switch 后发的安排也反映出该品类在家用机上的发行节奏更依赖实体渠道。",
      console: {
        status: "2026 年末 PC 版発売予定／2027 年春 Nintendo Switch 版発売予定",
        os: ["PC (Windows / Steam)", "Nintendo Switch"],
        monetization: "PC（Steam）版 2,860 円（税込）。Nintendo Switch 版は 2027 年春に発売予定で、国内パッケージ版は 4,000 円（税込）",
        developer: "Team S:OWLS",
        publisher: "Kogado Studio（工画堂スタジオ）",
        region: "日本／海外（英語・日本語・繁体字中国語・簡体字中国語に対応）",
        distribution: "Steam（ダウンロード）／Nintendo Switch パッケージ版・ダウンロード版",
        stores: ["Steam", "Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "嘘や演技を見ると生理的に拒絶反応が出る青年・長月秋人を主人公にした短編恋愛ビジュアルノベル",
          "ヒロインは「理想の自分」を演じることに長けた桜宮結衣 と、幼なじみの舞台女優 雪平灯里 の二人",
          "企画は Kawasyonin49、キャラクターデザインは Ringopann と Omoti、音楽は Ryusei が担当",
          "オープニング主題歌「Truth or Lies」は Raito 作曲、長谷川育美 と 飯田光 が歌唱",
          "PC（Steam）版が 2026 年末に先行、Nintendo Switch 版は 2027 年春と発表されている",
          "ASMR ボイスドラマの制作も告知されており、本編発売後に展開予定"
        ],
        synopsis: "「吐き気がする。この世界は嘘だらけだ」。長月秋人は嘘を嫌う青年で、誰かが嘘をついたり演技をしたりするのを見ると、体が拒絶反応を起こしてしまう。そんな彼の前に現れたのは、誰よりも上手に「理想の自分」を演じる少女・桜宮結衣だった。目が合った瞬間、秋人は悟る――これ以上ない最悪の出会いだと。そこに、幼なじみで舞台女優の雪平灯里も加わり、夏の物語が動き出す。",
        ipSource: "工画堂スタジオのオリジナル企画（外部 IP のライセンスではなく自社ブランド作品）",
        series: "工画堂スタジオは短編ビジュアルノベルを継続的に手がけてきたパブリッシャーで、本作はその系譜に連なる新作。発売後の ASMR 音声ドラマ展開も告知されている",
        cast: "長谷川育美（桜宮結衣 役）／飯田光（雪平灯里 役）"
      },
      news: [
        { source: "Gematsu（発売時期・価格・対応言語・スタッフとキャスト一覧）", url: "https://www.gematsu.com/2026/09/sugar-lies-launches-in-late-2026-for-pc-in-spring-2027-for-switch" },
        { source: "Game8（KONAMI TGS2026 生放送での発表内容と音声ドラマ展開）", url: "https://game8.co/articles/latest/sugar-lies-a-new-romantic-visual-novel-has-a-protagonist-who-barfs-at-liars-and-actors" }
      ],
      videos: [
        { label: "発表トレーラー（オープニング主題歌「Truth or Lies」を収録／記事内に埋め込み）", platform: "媒体", url: "https://play.asia/blog/2026/09/18/tgs-2026-sugar-lies-announced-for-pc-switch-for-spring-2027-release/" }
      ],
      hype: {
        score: 47,
        signals: [
          "工画堂スタジオは短編ビジュアルノベルを継続的に手がけてきた国内パブリッシャーで、固定ファンを持つ",
          "声優に 長谷川育美・飯田光 を起用し、主題歌も本人たちが歌唱するなど音声面の訴求が中心",
          "PC 先行・Switch 後発で、予約数や DL 数などの公開数値はまだ発表されていない"
        ]
      },
      tags: ["新作発表", "恋愛AVG", "PC", "Switch", "工画堂スタジオ"]
    },
    {
      id: "colopl-wiz-generation",
      kv: "assets/kv/colopl-wiz-generation.jpg",
      kvSrc: "colopl.co.jp",
      company: "COLOPL（制作：STAR STUDIOS）",
      companyJp: "株式会社コロプラ（プロデュース：STAR STUDIOS）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-18（ゲーム紹介トレーラー公開・事前登録 5 万人突破）",
      capturedAt: "2026-11-19",
      title: { jp: "クイズアクションRPG ウィズジェネレーション", cn: "问答动作 RPG ウィズジェネレーション（WizGeneration）", en: "Quiz Action RPG WizGeneration" },
      genre: "クイズアクション RPG（基本無料＋アイテム課金）",
      platforms: ["iOS", "Android"],
      release: "2026-12-01（iOS／Android サービス開始予定）",
      releasePrecision: "日",
      summary: "COLOPL 于 2026-08-26 公布、由 STAR STUDIOS 制作的全新问答动作 RPG，定档 2026-12-01 在 iOS／Android 上线，基本免费＋道具收费。核心设计是把玩家的「知识（问答力）」直接换算成动作：点击攻击填充技能槽，槽满即触发问答，答对就能打出华丽的必杀动作，官方称这套「实时问答动作战斗」让不擅长动作游戏但擅长答题的玩家也能爽快游玩。舞台是「只要攻略就能实现任何愿望」的《魔塔》。剧情描写魔导学园学生魔导士 Willow 为把被谜之魔女变成猫的姐姐 Wiz 变回原样，代替姐姐与伙伴一同挑战魔塔。2026-09-12「问答日」起另举办事前登录纪念活动并公开募集玩家原创题目；9/20 的 TGS2026 舞台首次公开角色预告与 14 名声优阵容；2026-10-30 官方公布服务开始日定为 12-01，并公开服务开始日决定预告片与 Amazon 礼券抽奖活动。",
      highlight: "【事前登録 5 万人突破】コロプラが 11-18 にゲーム紹介トレーラーを公開し、事前登録者数が 5 万人に到達したと発表した。達成報酬としてサービス開始時に全員へガチャチケット 15 連分を配布し、8 万人到達でさらに 5 枚を追加する。　【10-30 配信日 2026-12-01 決定】コロプラが『ウィズジェネレーション』のサービス開始日を 2026 年 12 月 1 日（火）に決定し、サービス開始日決定トレーラーを公開した。あわせて公式 X で Amazon ギフトカード最大 5,000 円分が当たるストア予約キャンペーンを 10-30 12:00〜11-30 23:59 で実施する。事前登録は App Store／Google Play／公式 X／公式 LINE／予約トップ10 で引き続き受付中。　【TGS2026 9/20】舞台上首次公开角色预告（已在官方 YouTube 上线）并一次解禁 14 名声优阵容——ウィロウ：加隈亜衣／ウィズ：黒沢ともよ／ガラハド：榎木淳弥 等，主题曲由 KOHTA YAMAMOTO 作曲编曲。事前登录自 2026-08-26 起在 App Store／Google Play／官方 X／官方 LINE／予約トップ10 受理中。　COLOPL 把『クイズRPG 魔法使いと黒猫のウィズ』13 年积累的问答设计直接移植进动作品类，是该公司 2026 年继『Active Cinema RPG 369』之后的第二款原创新规手游。",
      mobile: {
        status: "配信日決定（2026-12-01 サービス開始予定・事前登録受付中）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金制）。一部キャラクターは有料のランダム型アイテム提供方式で提供",
        preReg: { open: true, since: "2026-08-26", reward: "App Store／Google Play／公式 X／公式 LINE／予約トップ10 の 5 経路で受付中。2026-11-18 に 5 万人到達が発表され、サービス開始時に全員へガチャチケット 15 連分を配布することが決定。8 万人到達でガチャチケット 5 枚を追加。" },
        developer: "株式会社コロプラ（プロデュース：STAR STUDIOS）",
        publisher: "株式会社コロプラ",
        region: "日本",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        ipSource: "オリジナル IP（オリジナル作）。既存のアニメ・漫画等のライセンス原作はなく、クイズ RPG で 13 年の実績を持つ COLOPL 自身の企画。企画プロデュースは STAR STUDIOS",
        series: "『クイズRPG 魔法使いと黒猫のウィズ』（2013 年配信開始、2026 年 3 月に 13 周年）でクイズ RPG の定番を作った COLOPL の系譜にある完全新作。同社は 2026-09-01 に『Active Cinema RPG 369』を配信しており、本作はそれに続く新規タイトルとなる",
        features: [
          "タップ攻撃でスキルゲージを充填し、満タンで発動するクイズに正解すると必殺アクションが出る「リアルタイム・クイズアクションバトル」",
          "「アクションゲームは苦手だがクイズは得意」という層でも爽快に遊べるよう調整されたバランス設計",
          "舞台は制覇すればどんな願いも叶うという《魔塔》。挑戦者となった姉に代わり、妹のウィロウが仲間と塔を登る",
          "全国のプレイヤーと競う「魔塔カップ」と、多人数で同時参加する生配信クイズの 2 つの競技要素",
          "メインテーマの作曲・編曲は KOHTA YAMAMOTO 氏が担当",
          "事前登録は App Store／Google Play に加え、公式 X・公式 LINE・予約トップ10 でも受付"
        ],
        synopsis: "魔導学園で学ぶ学生魔導士・ウィロウの憧れは、学園教師にして大陸屈指の天才魔導士である姉・ウィズ。やがてウィズは《魔塔》の挑戦者に選ばれるが、その旅立ちを阻むように謎の魔女が襲来し、妹を守った代償にウィズは猫の姿に変えられてしまう。姉を人間に戻すため、ウィロウは姉の代わりとなり仲間とともに魔塔へ挑む。",
        cast: "ウィロウ：加隈亜衣／クルミ：宮本侑芽／アルバ：田邊幸輔／イデア：田中沙耶／ガラハド：榎木淳弥／モイミール：山口愛／イーライ：一宮麗／ヴェルヘルミナ：須藤叶希／モルガナ：諏訪彩花／ウィズ：黒沢ともよ／ネロ：松田利冴／メロ：生田輝／シロエ：木村良平／ダルゼア：花守ゆみり"
      },
      news: [
        { source: "AppBank（2026-11-18 ゲーム紹介トレーラー公開・事前登録 5 万人突破と達成報酬・8 万人マイルストーン）", url: "https://www.appbank.net/2026/11/18/game/3169497.php" },
        {
          source: "株式会社コロプラ 公式プレスリリース（サービス開始日 2026-12-01 決定・新トレーラーとキャンペーン）",
          url: "https://colopl.co.jp/news/pressrelease/2026103001.php"
        },
        { source: "株式会社コロプラ 公式プレスリリース（キャラクタートレーラー＆キャスト陣を公開）", url: "https://colopl.co.jp/news/pressrelease/2026092001.php" },
        { source: "株式会社コロプラ 公式プレスリリース（今冬配信決定・事前登録受付開始）", url: "https://colopl.co.jp/news/pressrelease/2026082601.php" },
        { source: "AppMedia（事前登録開始・あらすじとバトルシステム）", url: "https://appmedia.jp/news/80348821" }
      ],
      videos: [
        {
          label: "サービス開始日決定トレーラー（2026-10-30 公開）",
          platform: "YouTube",
          url: "https://youtu.be/qdi9ApmewJ4"
        },
        { label: "公式キャラクタートレーラー（2026-09-20 公開・キャストボイス入り）", platform: "YouTube", url: "https://youtu.be/9plGNQ_Q7xg" },
        { label: "公式サイト（ウィズジェネレーション）", platform: "官方站", url: "https://wiz-generation.com/" }
      ],
      hype: {
        score: 63,
        signals: [
          "COLOPL は『クイズRPG 魔法使いと黒猫のウィズ』を 13 年運営しており、クイズジャンルでの国内知名度とユーザー基盤がある",
          "事前登録を App Store／Google Play／公式 X／公式 LINE／予約トップ10 の 5 経路で展開し、9/12 からはユーザー参加型の問題募集企画も実施",
          "TGS2026 のステージでキャラクタートレーラーと 14 名の声優陣を解禁し、当日中に複数の日英メディアが報じている",
          "配信時期は「今冬」で日付は未公表、事前登録者数も未発表"
        ]
      },
      tags: ["新作", "手游", "クイズRPG", "COLOPL", "オリジナルIP", "TGS2026"]
    },
    {
      id: "castlevania-belmonts-curse",
      kv: "assets/kv/castlevania-belmonts-curse.jpg",
      kvSrc: "公式サイト",
      company: "Konami Digital Entertainment（開発：Evil Empire）",
      companyJp: "コナミデジタルエンタテインメント（開発：Evil Empire）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-20（TGS2026 コナミ展台ステージで体験版 10/01 配信を発表／日本ゲーム大賞 2026 フューチャー部門 受賞）",
      capturedAt: "2026-10-15",
      title: { jp: "Castlevania: Belmont's Curse（悪魔城ドラキュラ ベルモンドの呪い）", cn: "恶魔城：贝尔蒙特的诅咒", en: "Castlevania: Belmont's Curse" },
      genre: "横スクロール探索型アクション（メトロイドヴァニア）",
      platforms: ["PlayStation 5", "Xbox Series X|S", "Nintendo Switch", "PC (Steam)"],
      release: "2026-10-15（世界同時・発売済み）",
      releasePrecision: "已发售",
      summary: "KONAMI 的《恶魔城》系列新作，2026-10-15 在 PS5／Xbox Series X|S／Nintendo Switch／Steam 全球同日发售，标准版 3,850 日元、午夜版 4,950 日元（含税）。舞台是 1499 年被魔物侵袭的中世纪巴黎，主角为曾讨伐德古拉的吸血鬼猎人特雷弗·贝尔蒙特之女「罗斯·贝尔蒙特」——她兼有父亲的战斗本领与母亲赛法·贝尔南德传授的秘法，后者以塔罗牌形式呈现。开发交由《死亡细胞》的 Evil Empire：鞭子「Vampire Killer」既能攻击，也能勾住场景物件把自己拉上平台或钟摆式荡过缺口，配合蹬墙跳、滑铲与鞭索拉近敌人形成高速战斗；打到的 Boss（死神、美杜莎、卡蜜拉，以及新诠释的圣女贞德等）会被封进罗斯的塔罗牌转为「阿尔卡纳」，解锁法术与特殊动作。2026-09-20 的 TGS2026 舞台宣布 10/01 起配信可继承存档的体验版，该作同日获日本游戏大奖 2026「未来部门」奖。",
      highlight: "【2026-10-15 世界同時発売】コナミデジタルエンタテインメントが『Castlevania: Belmont's Curse』を PlayStation 5／Xbox Series X|S／Nintendo Switch／Steam で世界同時に発売した（Steam は 04:00 UTC の全球一斉アンロック、PS5／Xbox は各国 0 時）。　シリーズ十数年来の全新作で、開発は『Dead Cells』の Evil Empire。鞭による移動と、倒したボスをタロットに封じてアルカナ化する仕組みが軸。TGS2026 の 9/20 ステージで体験版 10/01 配信を発表し、同日の日本ゲーム大賞 2026 フューチャー部門も受賞していた。",
      console: {
        status: "2026-10-15 発売（発売中）。体験版（10/01 配信）のセーブデータは製品版へ引き継ぎ済み",
        os: ["PlayStation 5", "Xbox Series X|S", "Nintendo Switch", "PC（Steam）"],
        monetization: "通常版 3,850 円（税込）／ミッドナイト版 4,950 円（税込）。追加課金の有無は未発表",
        developer: "Evil Empire",
        publisher: "コナミデジタルエンタテインメント",
        region: "日本／世界同時",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["PlayStation Store", "Microsoft Store", "Nintendo eShop", "Steam"],
        preOrder: { open: true, since: "2026-09（予約受付中）", reward: "通常版とミッドナイト版の 2 形態。予約特典の内容は公式サイトを参照" },
        features: [
          "鞭「ヴァンパイアキラー」を環境の特定オブジェクトに引っかけて、足場への移動や振り子移動ができる",
          "壁蹴り・スライディング・鞭で敵を引き寄せての斬撃など、テンポの速いアクション",
          "倒したボスはローズのタロットカードに封じられ「アルカナ」となり、魔法や特殊アクションとして使える",
          "武器は 7 系統。探索で見つけた武器と「レリック」を組み合わせて戦い方を組み立てる",
          "デス、メデューサ、カーミラに加え、ジャンヌ・ダルクをモチーフにした新ボスなどが登場",
          "体験版（10/01 配信）のレベル等のセーブデータは製品版へ引き継ぎ可能"
        ],
        synopsis: "1499 年、魔物が突如現れて炎上するパリ。ドラキュラを討った英雄トレバー・ベルモントは、娘のローズ・ベルモントとともに呪われた街へ踏み込む。燃える街から溢れ出す魔物を狩るうち、ローズは城の下に潜む暗い陰謀に巻き込まれていく。",
        ipSource: "『悪魔城ドラキュラ（Castlevania）』シリーズ（コナミデジタルエンタテインメント）。1986 年の初代から同社が保有する自社 IP",
        series: "シリーズ十数年来の新作。開発は『Dead Cells』を手がけた Evil Empire が担当し、鞭アクションと探索型ステージ構成を現行水準で再構築する",
        cast: "トレバー・ベルモント：置鮎龍太郎／死神：鶴岡聡（TGS2026 ステージ登壇・出演者より）"
      },
      news: [
        { source: "Enduins（コナミ公式リリース：世界同時発売と各エディション内容）", url: "https://www.enduins.com/news/its-time-to-hunt-the-night-castlevania-belmonts-curse-launches-today" },
        { source: "Nintendo Everything（TGS2026 ステージで体験版 10/01 配信と作品概要を発表）", url: "https://nintendoeverything.com/castlevania-belmonts-curse-demo-coming-to-switch-next-month/" },
        { source: "Nintendo Life（コナミ公式発表の整理）", url: "https://www.nintendolife.com/news/2026/09/konami-releasing-castlevania-belmonts-curse-demo-next-month" },
        { source: "Inven Global（日本ゲーム大賞 2026 フューチャー部門 受賞作品の紹介）", url: "https://www.invenglobal.com/articles/26262/10-new-titles-at-tgs-japan-game-awards-future-division-ceremony-held" }
      ],
      videos: [
        { label: "Nintendo Everything 報道（作品概要と体験版情報／公式映像の解説を含む）", platform: "媒体", url: "https://nintendoeverything.com/castlevania-belmonts-curse-demo-coming-to-switch-next-month/" },
        { label: "KONAMI Asia 公式 YouTube チャンネル（発売告知・関連映像）", platform: "YouTube", url: "https://www.youtube.com/@KonamiAsia" },
        { label: "Nintendo Life 報道（コナミ公式発表の整理）", platform: "媒体", url: "https://www.nintendolife.com/news/2026/09/konami-releasing-castlevania-belmonts-curse-demo-next-month" }
      ],
      hype: {
        score: 78,
        signals: [
          "日本ゲーム大賞 2026 フューチャー部門（537 作品から一般投票で 10 本）に選出",
          "1986 年からの長期 IP で、シリーズ十数年来の新作という希少性が高い",
          "開発が『Dead Cells』の Evil Empire であることが発表時から話題になっている",
          "TGS2026 のコナミ展台でステージと試遊が組まれ、10/15 発売前の露出が集中している"
        ]
      },
      tags: ["定档", "横スクロールACT", "KONAMI", "TGS2026", "体験版"]
    },
    {
      id: "danganronpa-2x2",
      kv: "assets/kv/danganronpa-2x2.jpg",
      kvSrc: "公式サイト",
      company: "Spike Chunsoft",
      companyJp: "株式会社スパイク・チュンソフト",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-16（学級裁判の新ミニゲーム「議論コレクト」発表・システム紹介映像公開）",
      capturedAt: "2026-11-17",
      title: { jp: "スーパーダンガンロンパ2×2", cn: "超级弹丸论破 2×2", en: "Super Danganronpa 2x2" },
      genre: "ハイスピード推理アクション（リメイク）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Xbox Series X|S", "PC (Steam / Epic Games Store)"],
      release: "2027-01-14（世界同時）",
      releasePrecision: "日",
      summary: "2012 年《超级弹丸论破 2 再见绝望学园》的重制版。2025-09 的 Nintendo Direct 首次公布，原定 2026 年内、2026-07-03 宣布延至 2027 年初，最终于 2026-09-09 的 Nintendo Direct 确定为 2027-01-14 全球同日发售，对应 Switch 2／Switch／PS5／Xbox Series X|S／PC（Steam／Epic Games Store）。画面与动画全面翻新，并收录与原版不同的全新剧情模式「Slayhem」，地图也从横向卷轴改为可自由探索的 3D 世界地图。2026-08-26 官方宣布北美与欧洲的 Switch 2 实体版由真卡带改为 Game-Key Card 形式。2026-09-20 在日本游戏大奖 2026「未来部门」（未发售参展作品、由玩家投票选出）获奖。2026-11-16 官方公布学级裁判的新迷你游戏「議論コレクト」（Akimbo Consensus）：面对互相矛盾的证言，玩家要用「赞成／反驳」两种真相子弹逐条裁决，形成「合意」后由玩家决定接下来的议题（三选一）；该系统仅在全新剧情模式「Slayhem」中生效，并与主角日向创被其他学生挑战时的「反驳对决」联动。同日公开系统介绍影像，并确认《V3》的「议论 Scrum」也会在 Slayhem 模式的「狂气模式」中登场。",
      highlight: "【11-16 新システム「議論コレクト」発表】スパイク・チュンソフトが学級裁判の新ミニゲームを公開し、システム紹介映像を配信した。対立する証言に「賛成／反論」の真実の弾を撃ち分けて議論の方向を決め、合意がまとまれば次の議題 3 択へ進む。『V3』の議論スクラムは「キョウキモード」に登場。　2027-01-14 の世界同時発売に向け、9/09 の Nintendo Direct で日付が確定し、8/26 には北米・欧州の Switch 2 パッケージ版が Game-Key Card 形式へ変更されることが告知された。",
      console: {
        status: "2027年1月14日発売予定（世界同時）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Xbox Series X|S", "PC（Steam / Epic Games Store）"],
        monetization: "買い切り。価格は地域ストア表記",
        developer: "スパイク・チュンソフト",
        publisher: "スパイク・チュンソフト",
        region: "日本／北米／欧州ほか（世界同時）",
        distribution: "パッケージ版・ダウンロード版（北米・欧州の Switch 2 版は Game-Key Card 形式）",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam", "Epic Games Store"],
        preOrder: { open: true, since: "2026-09（予約受付中）", reward: "予約特典の詳細は公式サイト参照。北米・欧州の Switch 2 パッケージ版は Game-Key Card 形式へ変更され、既存の実カートリッジ予約分は返金対応" },
        features: [
          "2012 年『スーパーダンガンロンパ2 さよなら絶望学園』のリメイク。グラフィックとアニメーションを一新",
          "オリジナル版とは異なるシナリオを収録する「Slayhem」モードを追加",
          "横スクロールだったマップを、自由に探索できる 3D ワールドマップに変更",
          "学級裁判などの推理アクションは原作の骨格を踏襲",
          "2027-01-14 に Switch 2／Switch／PS5／Xbox Series X|S／PC で世界同時発売"
        ],
        synopsis: "絶望学園を舞台にしたハイスピード推理アクションのリメイク。ジャバウォック島に集められた生徒たちが、学級裁判で殺人事件の犯人を追い詰めていく原作の骨格を保ちつつ、新規シナリオと 3D マップで再構成する。",
        ipSource: "『ダンガンロンパ』シリーズ（スパイク・チュンソフト）。同社の自社 IP",
        series: "『スーパーダンガンロンパ2 さよなら絶望学園』（2012 年）のリメイク。2025-09 の Nintendo Direct で制作が発表され、2026-07 に 2027 年初頭へ発売延期、9/09 の Nintendo Direct で日付が確定した",
        cast: "公式発表なし"
      },
      news: [
        { source: "スパイク・チュンソフト 公式サイト（Danganronpa 2×2 リリース情報・お知らせ）", url: "https://www.spike-chunsoft.com/" },
        { source: "Yomimono（日本ゲーム大賞 2026 フューチャー部門 受賞 10 タイトル／GAME Watch 出典）", url: "https://www.yomimono.id/japan-game-awards-2026-future-division-names-10-winners" },
        { source: "Inven Global（フューチャー部門 授賞式の模様）", url: "https://www.invenglobal.com/articles/26262/10-new-titles-at-tgs-japan-game-awards-future-division-ceremony-held" },
        { source: "ファミ通（2026-11-16 学級裁判の新システム「議論コレクト」とシステム紹介映像・『V3』議論スクラムのキョウキモード登場）", url: "https://www.famitsu.com/article/202611/94244" },
        { source: "AppBank（2026-11-17 学級裁判の新システム「議論コレクト」判明・システムトレーラー公開・1 月 14 日発売）", url: "https://www.appbank.net/2026/11/17/game/3168665.php" },
        { source: "4Gamer（2026-11-17 議論コレクトの内容とシステムトレーラー）", url: "https://www.4gamer.net/games/945/G094561/20261117021/" }
      ],
      videos: [
        { label: "スパイク・チュンソフト 公式サイト（最新映像・お知らせ）", platform: "官方站", url: "https://www.spike-chunsoft.com/" },
        { label: "Yomimono 報道（フューチャー部門 受賞 10 作品）", platform: "媒体", url: "https://www.yomimono.id/japan-game-awards-2026-future-division-names-10-winners" },
        { label: "4Gamer 記事（システムトレーラーとスクリーンショット）", platform: "媒体", url: "https://www.4gamer.net/games/945/G094561/20261117021/" }
      ],
      hype: {
        score: 76,
        signals: [
          "日本ゲーム大賞 2026 フューチャー部門（537 作品から一般投票で 10 本）に選出",
          "国内外でカルト的人気を持つ推理 ADV シリーズの看板タイトルのリメイク",
          "発売延期（2026 年内 → 2027 年初頭）と、Switch 2 パッケージ版の Game-Key Card 形式変更が継続的に話題になっている",
          "TGS2026 のハピネット 展台、およびファミ通×電撃の DAY02 番組にも単独枠が用意されている"
        ]
      },
      tags: ["定档", "推理ADV", "リメイク", "Spike Chunsoft", "TGS2026"]
    },
    {
      id: "magical-girl-incustom-village",
      kv: "assets/kv/magical-girl-incustom-village.jpg",
      kvSrc: "公式サイト",
      company: "GOOD SMILE COMPANY（開発：Acacia／Re,AER）",
      companyJp: "株式会社グッドスマイルカンパニー（発売）／ Acacia・Re,AER（開発）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-23（発売延期を発表／2027 年に向けた最終調整、Steam 版発売日は 12-01 発表）",
      capturedAt: "2026-11-24",
      title: { jp: "魔法少女ノ因習村", cn: "魔法少女的因習村", en: "Magical Girl Taboo Village" },
      genre: "サイコホラー・ミステリーADV（ビジュアルノベル）",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "2027年（予定・2026年内発売から延期。Steam 版の発売日は 2026-12-01 に発表予定）",
      releasePrecision: "年",
      summary: "由《魔法少女的魔女审判》团队 Acacia 与 Re,AER 联手开发、GOOD SMILE COMPANY 发行的心理恐怖悬疑视觉小说，原定 2026 年内登陆 Nintendo Switch 与 PC（Steam），2026-11-23 宣布延期、改为面向 2027 年进行整体最终调整，Steam 版发售日将于 12-01 公布，Switch 版新日程未定。主角绵贯咲夜为「某个目的」与挚友造访一座被奇异习俗与诅咒封闭的村庄，却在古旧神社中醒来，面前吊着一具全身绽放花朵的少女尸体；同样幸存下来的少女都有一只眼睛开出花，成为被「神孕花」选中的魔法少女——每晚 8 点的「花送之仪」必须吊死其中一人献给神孕花。玩家要随视角切换逐步逼近仪式背后的真相。剧本由《尸体派对》系列的祁答院慎执笔，2026-09-20 在日本游戏大奖 2026「未来部门」获奖。",
      highlight: "【11-23 発売延期】Acacia が『魔法少女ノ因習村』の 2026 年内発売を取り下げ、2027 年に向けて作品全体の最終調整に入ると発表した。Steam 版の発売日は 12-01 に公表、Switch 版の新日程は示されていない。　Acacia×Re,AER のサイコホラー第 2 弾で発売はグッドスマイルカンパニー、脚本は『コープスパーティー』の祁答院慎氏。9-20 に日本ゲーム大賞 2026 フューチャー部門を受賞している。",
      console: {
        status: "発売延期（2027 年へ・Steam 版の発売日は 2026-12-01 発表予定）",
        os: ["Nintendo Switch", "PC（Steam）"],
        monetization: "買い切り。価格は未発表",
        developer: "Acacia／Re,AER",
        publisher: "グッドスマイルカンパニー",
        region: "日本",
        distribution: "ダウンロード版（Steam）・Nintendo Switch 版",
        stores: ["Steam", "Nintendo eShop"],
        features: [
          "閉ざされた村で繰り返される「花送りの儀」をめぐるサイコホラー・ミステリー ADV",
          "視点が切り替わることで物語の形が変わる構成",
          "脚本は『コープスパーティー』シリーズの祁答院慎氏",
          "『魔法少女の魔女裁判』を手がけた Acacia と Re,AER のタッグによる第 2 弾",
          "主人公・綿貫咲夜のほか、儀式に巻き込まれた少女たちが登場する"
        ],
        synopsis: "主人公・綿貫咲夜は「ある目的」のために親友とともに、奇妙な風習と呪いに閉ざされた村を訪れる。だが咲夜が目を覚ましたのは古びた神社の中だった。目の前には全身に花を咲かせた少女の死体が吊るされている。生き残った少女たちは皆、片目から花を咲かせ、神孕花に選ばれた魔法少女となっていた。",
        ipSource: "オリジナル IP。Acacia／Re,AER による完全新作（既存アニメ・漫画等のライセンス原作なし）。発売はグッドスマイルカンパニー",
        series: "『魔法少女の魔女裁判』に続く Acacia×Re,AER のサイコホラー第 2 弾。同タッグの『配信少女ノ裏垢迷宮』（G-MODE 発売）と同時期に Steam ページが公開された姉妹企画",
        cast: "芝千羽：上田麗奈（2026-09-16 発表。他のキャストは公式サイト参照）"
      },
      news: [
        { source: "ファミ通（2026-11-23 発売延期・2027 年へ最終調整・Steam 版発売日は 12-01 発表）", url: "https://www.famitsu.com/article/202611/94823" },
        { source: "Yomimono（日本ゲーム大賞 2026 フューチャー部門 受賞／GAME Watch 出典）", url: "https://www.yomimono.id/japan-game-awards-2026-future-division-names-10-winners" },
        { source: "Yomimono（上田麗奈の起用発表／電ファミニコゲーマー 出典）", url: "https://www.yomimono.id/acacia-casts-reina-ueda-in-magical-girl-occult-village" },
        { source: "Inven Global（授賞式の模様・作品紹介）", url: "https://www.invenglobal.com/articles/26262/10-new-titles-at-tgs-japan-game-awards-future-division-ceremony-held" }
      ],
      videos: [
        { label: "Yomimono 報道（フューチャー部門 受賞 10 作品の紹介）", platform: "媒体", url: "https://www.yomimono.id/japan-game-awards-2026-future-division-names-10-winners" },
        { label: "Yomimono 報道（キャスト発表・世界観の説明）", platform: "媒体", url: "https://www.yomimono.id/acacia-casts-reina-ueda-in-magical-girl-occult-village" }
      ],
      hype: {
        score: 66,
        signals: [
          "日本ゲーム大賞 2026 フューチャー部門（537 作品から一般投票で 10 本）に選出",
          "前作『魔法少女の魔女裁判』が高評価で、制作チームを追う固定ファンがいる",
          "脚本に『コープスパーティー』の祁答院慎氏、キャストに上田麗奈氏と、発表のたびに話題が出る",
          "発売は 2026 年内で日付は未公表、価格も未発表"
        ]
      },
      tags: ["新作発表", "サイコホラー", "ADV", "グッドスマイル", "TGS2026"]
    },
    {
      id: "romancing-saga-3-destinies-united",
      kv: "assets/kv/romancing-saga-3-destinies-united.jpg",
      kvSrc: "公式サイト",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-12（発売日を 2027-02-04 へ前倒し／Switch 版 DL 予約は取り直し）",
      capturedAt: "2026-11-12",
      title: { jp: "Romancing SaGa 3: Destinies United", cn: "浪漫沙加 3 命运联结", en: "Romancing SaGa 3: Destinies United" },
      genre: "RPG（完全リメイク）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Xbox Series X|S", "Xbox on PC", "PC (Steam)"],
      release: "2027-02-04（Steam 版は 2027-02-05）",
      releasePrecision: "日",
      summary: "Square Enix 对 1995 年 SFC 名作《浪漫沙加 3》的完全重制版，在 TGS2026 首次正式公开并提供一般试游，对应 Switch 2／Switch／PS5／Xbox Series X|S／Xbox on PC／Steam。发售日最初定在 2027-02-16，2026-11-12 官方宣布提前至 2027-02-04（Steam 版 02-05）。可从 8 名主角中任选其一，从各自视角体验围绕「宿命之子」展开的群像剧；画面全面 3D 化并重构战斗与游戏系统，过场事件支持全语音，另设可选择难度以便新玩家上手。TGS2026 展台提供「魔王殿：救出迷路的冈」与「恶龙古艾因」两种试玩内容。2026-09-13 曾因巴西年龄分级泄露作品名与对应平台，随后在 TGS2026 正式发表，并在 2026-09-20 的日本游戏大奖 2026「未来部门」获奖。",
      highlight: "【発売日前倒し 11/12】公式が発売日を 2027-02-16 から 2027-02-04 へ変更（Steam 版は 02-05）。Switch 2／Switch のダウンロード版は現行予約がキャンセル扱いとなり、予約再開は 11-26 頃。DL 版の「予約特典」は「早期購入特典」へ、デジタルデラックスの 72 時間アーリーアクセスは 02-01 0:00 開始（Steam は 02-02 2:00）へ前倒し。　日本ゲーム大賞 2026 フューチャー部門を受賞（537 作品中 10 本）。1995 年 SFC 版の完全リメイクで、8 人の主人公から 1 人を選ぶ群像劇、3D 化された戦闘、全音声のイベントシーンが特徴。",
      console: {
        status: "2027年2月4日発売予定（Steam 版は 2027年2月5日）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Xbox Series X|S", "PC（Steam / Xbox on PC）"],
        monetization: "買い切り。価格は地域ストア表記",
        developer: "スクウェア・エニックス",
        publisher: "スクウェア・エニックス",
        region: "日本／世界",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam"],
        preOrder: { open: true, since: "2026-09 上旬（各ストア）", reward: "早期購入特典「特典装飾品セット」（Switch 2／Switch／PS5／Xbox 系は 2027-02-15 23:59 まで、Steam は 02-17 01:59 まで）。デジタルデラックス版は 72 時間アーリーアクセス権付き。Switch 2／Switch の DL 版は予約を 11-26 頃に再受付" },
        features: [
          "1995 年に SFC で発売された『ロマンシング サ・ガ3』の完全リメイク",
          "8 人の主人公から 1 人を選び、それぞれの視点で「宿命の子」をめぐる群像劇を体験する",
          "グラフィックを 3D 化し、戦闘とゲームシステムを再構築",
          "イベントシーンは全音声対応",
          "難易度を選択でき、初めて触れるプレイヤーでも遊びやすく調整",
          "TGS2026 のスクウェア・エニックス展台で 2 種類の試遊を実施"
        ],
        synopsis: "大国に挟まれた小国を舞台に、8 人の主人公それぞれの旅が交錯する群像劇。死滅したはずの「四魔貴族」が復活し、世界の存亡を賭けた戦いが始まる。プレイヤーは選んだ主人公の視点から、宿命の子をめぐる物語を追う。",
        ipSource: "『ロマンシング サ・ガ』シリーズ（スクウェア・エニックス）。1995 年にスクウェアから発売された SFC 版『ロマンシング サ・ガ3』の完全リメイク",
        series: "『ロマンシング サガ2 リベンジオブザセブン』に続くシリーズ本編のリメイク。1995 年発売の SFC 版は国内でミリオンセラーを記録し、2019 年にリマスター版が現行機へ展開された",
        cast: "公式発表なし"
      },
      news: [
        { source: "4Gamer.net（発売日を 2027-02-04 へ前倒し／Switch 版 DL 予約の取り直し）", url: "https://www.4gamer.net/games/041/G104129/20261112026/" },
        { source: "ファミ通.com（発売日が 2027-02-16 → 02-04 に変更）", url: "https://www.famitsu.com/article/202611/93857" },
        { source: "スクウェア・エニックス 公式サイト（Romancing SaGa 3: Destinies United 特設／【重要】発売日変更のお知らせ）", url: "https://www.jp.square-enix.com/rs3r/" },
        { source: "Inven Global（日本ゲーム大賞 2026 フューチャー部門 授賞式・作品紹介）", url: "https://www.invenglobal.com/articles/26262/10-new-titles-at-tgs-japan-game-awards-future-division-ceremony-held" },
        { source: "Yomimono（フューチャー部門 受賞 10 タイトル／GAME Watch 出典）", url: "https://www.yomimono.id/japan-game-awards-2026-future-division-names-10-winners" }
      ],
      videos: [
        { label: "公式サイト（Romancing SaGa 3: Destinies United／映像・試遊情報）", platform: "官方站", url: "https://www.jp.square-enix.com/rs3r/" },
        { label: "Inven Global 報道（フューチャー部門 授賞式の模様）", platform: "媒体", url: "https://www.invenglobal.com/articles/26262/10-new-titles-at-tgs-japan-game-awards-future-division-ceremony-held" }
      ],
      hype: {
        score: 78,
        signals: [
          "発売日が 2 週間前倒しになり、Switch 2／Switch 版は予約取り直しが発生（開発が想定より前進）",
          "日本ゲーム大賞 2026 フューチャー部門（537 作品から一般投票で 10 本）に選出",
          "1995 年 SFC 版が国内ミリオンセラーの人気作で、完全リメイクへの期待が高い",
          "ブラジルの年齢審査で情報が先行流出し、発表前から海外メディアで話題になっていた",
          "TGS2026 のスクウェア・エニックス展台で 2 種類の試遊を用意し、試遊レポートが複数出ている"
        ]
      },
      tags: ["新作発表", "RPG", "リメイク", "Square Enix", "TGS2026"]
    },
    {
      id: "silent-hill-townfall",
      kv: "assets/kv/silent-hill-townfall.jpg",
      kvSrc: "gameforest.de",
      company: "KONAMI",
      companyJp: "コナミデジタルエンタテインメント",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-24（PlayStation 5／PC（Steam・Epic Games Store）版を発売）",
      capturedAt: "2026-09-24",
      title: { jp: "SILENT HILL: Townfall", cn: "寂静岭 Townfall", en: "Silent Hill: Townfall" },
      genre: "一人称サイコロジカルホラー／サバイバルホラー",
      platforms: ["PlayStation 5", "PC"],
      release: "2026-09-24（PlayStation 5 / PC（Steam・Epic Games Store））",
      releasePrecision: "已发售",
      summary: "《寂静岭》系列全新作，也是系列首部全篇第一人称视角的作品。舞台是 1996 年浓雾笼罩的苏格兰孤岛圣阿梅莉亚（St. Amelia），主角赛门·奥戴尔被海浪冲上岛，追查与自己过去有关的谜团。系列标志性的收音机被便携式模拟电视装置「CRTV」取代——调整频率可发现潜藏的威胁、解读谜题线索、辨认环境中看不见的要素。战斗可在近战与射击间切换，但正面交战风险很高；另有储物间、衣柜等藏身处可用，也能用声响把怪物引开。赤色管道交织的异世界（Otherworld）延续系列的空间压迫感。开发由 Screen Burn Interactive 负责，KONAMI 与 Annapurna Interactive 共同发行，2026-09-24 发售，标准版 7,480 日元／豪华版 8,580 日元（豪华版可提前 48 小时解锁），日语配音于发售日首日更新实装。",
      highlight: "【2026-09-24 正式発売】9 月 24 日、PlayStation 5／PC（Steam・Epic Games Store）版が正式発売された。通常版 7,480 円／デラックスエディション 8,580 円で、デラックス購入者は 9/22 から 48 時間の先行アクセスを経ての一般発売となる。日本語吹き替えは発売日の初日アップデートで実装された。　【2026-09-22 デラックス先行アクセス開始】デラックスエディション購入者向けの 48 時間先行アクセスが 9/22 に始まった（PS5 は各地域の 0:00、PC は ET 0:00）。海外レビューも同時に解禁され、Metacritic の PS5 版は 81 点（レビュー 47 本）、PC Gamer は 89 点、Famitsu は 8/8/9/8 の 33 点。　【TGS2026 9/19】コナミ展台 14:30 の特別ステージにシリーズプロデューサー 岡本基 が登壇し、ホラー配信者 Gatchman が約 50 分の日本語音声先行プレイを披露。CRTV によるパズルと信号調整、近接／射撃の切り替え、物置やクローゼットに隠れるステルス、赤い配管の異世界が確認された。日本語吹き替えは サイモン：安元洋貴／ゾーイ：甲斐田裕子／リチャード：大塚明夫 の 3 名で、発売日の初日アップデートで適用される。　シリーズ初の全編一人称視点で、ラジオに代わる携帯型ブラウン管テレビ CRTV が探索と謎解きの中核。舞台の聖アメリアは実在のスコットランドの町をモデルにしており、1990 年代の実機材が仕掛けに使われている。",
      console: {
        status: "2026-09-24 発売（発売中）。通常版 7,480 円／デラックスエディション 8,580 円",
        os: ["PlayStation 5", "Windows (Steam / Epic Games Store)"],
        monetization: "買い切り。通常版 7,480 円／デラックスエディション 8,580 円（税込）。デラックスは 48 時間の先行アクセス付き",
        developer: "Screen Burn Interactive",
        publisher: "コナミデジタルエンタテインメント／Annapurna Interactive（共同）",
        region: "日本／北米・欧州（世界同時）",
        distribution: "PlayStation Store（PS5）、Steam 及び Epic Games Store（PC）で 2026-09-24 に同時発売",
        stores: ["PlayStation Store", "Steam", "Epic Games Store"],
        features: [
          "シリーズ初の全編一人称視点による探索型サイコロジカルホラー",
          "ラジオに代わる携帯型ブラウン管テレビ CRTV が、脅威の察知・謎解きの手掛かり提示・隠れた環境要素の可視化を担う",
          "近接武器と銃を切り替える戦闘に加え、物置・クローゼットへの潜伏や音で敵を誘導するステルスが用意される",
          "実在のスコットランドの町をモデルにした聖アメリアが舞台で、1990 年代の実機材が仕掛けとして登場",
          "赤い配管が走る異世界（アザーワールド）はシリーズの密室感覚を継承"
        ],
        synopsis: "1996 年、濃霧に包まれたスコットランドの孤島セント・アメリア。主人公 サイモン・オーデル は波に打ち上げられたところから物語が始まり、自分自身の過去にまつわる謎を追って島を探索する。手にした CRTV が示す不安定な信号をたどりながら、島に潜む存在と対峙していく。",
        ipSource: "『SILENT HILL』シリーズ（コナミデジタルエンタテインメント）。本作は 2022 年に発表された新規プロジェクトで、ナンバリング作品ではない",
        series: "『SILENT HILL』シリーズ（1999 年開始）。2024 年の『SILENT HILL 2』リメイク以降リバイバルが続く中の一本で、本作は発表から 4 年を経ての発売となる",
        cast: "サイモン・オーデル：安元洋貴／ゾーイ：甲斐田裕子／リチャード：大塚明夫（日本語吹き替え。発売日の初日アップデートで実装）"
      },
      news: [
        { source: "Yomimono（4Gamer.net／Inside／Game Spark のステージレポートを統合）", url: "http://yomimono.id/konami-sets-silent-hill-townfall-wristband-and-pre-order-shirt-for-tgs2026-booth" },
        { source: "RCG News（TGS2026 特別ステージの約 50 分日本語音声プレイの内容）", url: "https://rcg.news/silent-hill-townfall-tgs-special-stage-50-min-jp-va-gameplay-ahead-of-sep-24" }
      ],
      videos: [
        { label: "TGS2026 特別ステージ先行プレイの内容（約 50 分の日本語音声版・CRTV／ステルス／異世界）", platform: "媒体", url: "https://www.gameforest.de/game-news/silent-hill-townfall-tgs-50-minuten-gameplay-crtv-stealth/" },
        { label: "日本語吹き替えキャスト公開と日版音声映像（KONAMI 公式アカウント公開分を報じた記事）", platform: "媒体", url: "https://www.gamersky.com/news/202609/2212845.shtml" }
      ],
      hype: {
        score: 82,
        signals: [
          "2026-09-24 発売という直近の発売予定で、TGS2026 では約 50 分の先行プレイと日本語吹き替え初公開という大型露出を実施",
          "『SILENT HILL』は 2024 年の『2』リメイク以降リバイバルが続く IP で、海外メディアの注目度が高い",
          "開発は Screen Burn Interactive、配信は KONAMI と Annapurna Interactive の共同という体制で、インディー系ホラーファンの関心も集める",
          "9/19 の日本語音声プレイ披露後、日英の媒体が一斉にステージ内容を報じた"
        ]
      },
      tags: ["定档", "ホラー", "KONAMI", "PS5", "PC", "TGS2026"]
    },
    {
      id: "lufia-1-2-the-sinistrals-saga",
      kv: "assets/kv/lufia-1-2-the-sinistrals-saga.jpg",
      kvSrc: "theclick.gg",
      company: "TAITO（発売：Clear River Games）",
      companyJp: "株式会社タイトー（発売：Clear River Games）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-20（PC Gaming Show Tokyo Direct で発表）",
      capturedAt: "2026-09-21",
      title: { jp: "Lufia I & II The Sinistrals Saga", cn: "四狂神战记 I & II The Sinistrals Saga", en: "Lufia I & II The Sinistrals Saga" },
      genre: "ターン制 JRPG（クラシック 2 作品の移植＋追加要素コレクション）",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "Nintendo Switch", "PC"],
      release: "2027年（時期未定。PS5／Switch 2／Switch はパッケージ版も予定、PC はデジタル配信のみ）",
      releasePrecision: "年",
      summary: "在日本以《四狂神战记》（エストポリス伝記）之名广为人知的老牌 JRPG 系列，其前两作的首次现代平台合集。由 TAITO（スクウェア・エニックス 全资子公司）与瑞典 Clear River Games 在 2026-09-20 的「PC Gaming Show Tokyo Direct」上共同发表，收录 1993 年的《四狂神战记》（Lufia & the Fortress of Doom）与 1995 年的前传《四狂神战记 II》（Lufia II: Rise of the Sinistrals）——两作原由 Neverland Company 开发、TAITO 发行于 SFC／SNES。合集保留原始像素画，并加入面向现代玩家的易玩性调整。第二作以取消地城随机遭遇、把回合制移动与环境解谜结合，以及 99 层「古代洞窟」的类 roguelike 设计著称，被视为 16 位时代的机制先驱。2027 年发售，PS5／Switch 2／Switch 另有实体版，PC（Steam）仅数字版；系列策划 宮田正英 与 TAITO、Clear River Games 制作组均发表寄语。",
      highlight: "【2026-09-20】「PC Gaming Show Tokyo Direct」（TGS2026 期間中の PC 向け番組）で TAITO と Clear River Games が共同発表。1993 年の『エストポリス伝記』と 1995 年の『エストポリス伝記 II』を 1 本にまとめたコレクションで、2027 年に PS5／Nintendo Switch 2／Nintendo Switch／PC（Steam）で発売予定。PS5・Switch 2・Switch はパッケージ版も予定されるが、PC はデジタル配信のみ。両作ともピクセルグラフィックのまま、遊びやすさを高める追加要素が入る。　原版は Neverland Company 開発・TAITO 発売で、シリーズの企画 宮田正英 氏と TAITO／Clear River Games の制作チームがコメントを寄せた。日本国外では長らく現行機で遊べなかった 2 作が、初めて公式に PC へ展開される点が大きい。",
      console: {
        status: "2027年発売予定（時期未定）",
        os: ["PlayStation 5", "Nintendo Switch 2", "Nintendo Switch", "Windows (Steam)"],
        monetization: "買い切り。価格は未発表",
        developer: "TAITO CORPORATION（原版の開発は Neverland Company）",
        publisher: "Clear River Games（Embracer Group／THQ Nordic 系）。TAITO が共同で発表",
        region: "日本／北米・欧州（世界同時展開を予定）",
        distribution: "各機種のダウンロードストア。PS5／Switch 2／Switch はパッケージ版も予定、Steam 版はデジタルのみ",
        stores: ["PlayStation Store", "Nintendo eShop", "Steam"],
        features: [
          "1993 年『エストポリス伝記』と 1995 年『エストポリス伝記 II』を 1 本にまとめたコレクション",
          "ピクセルグラフィックはそのままに、遊びやすさを高める追加要素と調整を実施",
          "第 2 作はダンジョン内のランダムエンカウントを廃し、ターン制の移動と環境パズルを統合した設計で知られる",
          "第 2 作の「古代の洞窟」は 99 階の自動生成ダンジョンで、入るとレベル 1 に戻される仕様。ローグライクの先駆として評価される",
          "シリーズ初の公式 PC 展開（Steam）を含む 4 機種同時展開"
        ],
        synopsis: "第 1 作は、邪神ゴード の封印が解かれようとする世界で、伝説の勇者マキシム の子孫が立ち上がる物語。第 2 作はその 100 年前を描き、若き日のマキシムが仲間とともに四狂神（シニストラル）との戦いに身を投じる。二作でひとつの長い叙事がつながる構成。",
        ipSource: "『エストポリス伝記』シリーズ（TAITO）。1993 年に Neverland Company が開発し TAITO が発売した第 1 作と、1995 年の第 2 作を収録する",
        series: "『エストポリス伝記』シリーズ（第 1 作 1993 年・第 2 作 1995 年、いずれも SFC）。北米では Lufia の名称で展開し、本コレクションは両作を初めて現行機と PC にまとめて収録するもの",
        cast: "公式発表なし（オリジナル版のキャストを踏襲）"
      },
      news: [
        { source: "Games Press（Clear River Games 公式プレスリリース全文）", url: "https://www.gamespress.com/zh-CN/Two-legendary-16-bit-JRPGs-are-making-a-grand-comeback" },
        { source: "Yomimono（Automaton の TAITO 発表報道を統合・発売年と機種を整理）", url: "https://www.yomimono.id/taito-announces-lufia-i-ii-for-2027-on-ps5-switch-2-switch-and-pc" }
      ],
      videos: [
        { label: "アナウンストレーラー（プレスリリースに記載の公式映像導線）", platform: "官方", url: "https://www.gamespress.com/zh-CN/Two-legendary-16-bit-JRPGs-are-making-a-grand-comeback" },
        { label: "発表内容の整理（Steam ストアページはウィッシュリスト受付中）", platform: "媒体", url: "https://www.theclick.gg/lufia-i-and-ii-the-sinistrals-saga" }
      ],
      hype: {
        score: 58,
        signals: [
          "日本では『エストポリス伝記』の名で知られる 16 ビット期 JRPG の代表作で、移植を待望する声が長くあった",
          "第 2 作の「古代の洞窟」など、ローグライクやパズル設計の先駆として海外メディアの評価が高い",
          "両作とも現行機・PC への公式展開は初で、PC Gaming Show Tokyo Direct の発表直後から複数媒体が続報を出した",
          "発売は 2027 年で日付未発表のため、事前登録などの数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "主机", "RPG", "JRPG", "リメイク", "TAITO"]
    },
    {
      id: "sophiechat-ai",
      kv: "assets/kv/sophiechat-ai.jpg",
      kvSrc: "automaton-media.com",
      company: "コーエーテクモゲームス（ガスト）× SpiralAI",
      companyJp: "株式会社コーエーテクモゲームス（ガスト）／SpiralAI株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-09-18（TGS2026 コーエーテクモゲームス展台で発表・事前登録受付開始）",
      capturedAt: "2026-09-21",
      title: { jp: "SophieChat:AI", cn: "苏菲聊天:AI", en: "SophieChat: AI" },
      genre: "AIチャット RPG（フリーシナリオ型）",
      platforms: ["iOS", "Android"],
      release: "未発表（開発中。配信時期は後日発表）",
      releasePrecision: "未定",
      summary: "光荣特库摩游戏（Koei Tecmo Games，Gust 品牌）与 SpiralAI 共同开发的 AI 聊天型 RPG，以《苏菲的炼金工房 ～不可思议书的炼金术士～》的世界为舞台。玩家不靠传统菜单与指令，而是直接与主角苏菲·诺伊恩缪拉对话来推进——仅凭交谈即可体验旅行、调合与战斗，剧情随发言内容展开。提供可短时交流的文本聊天与可听到苏菲语音回应的两种模式。制作方公开五条开发原则：插画全部由人类绘师在原创角色设计 NOCO 监修下手工绘制（明确不使用图像／视频生成 AI）；苏菲的语音由原声优相坂優歌为本次专门录制，再经 SpiralAI 自研语音合成输出；文本由基于《苏菲的炼金工房》剧本与设定资料训练的自研 SpiralLLM 生成，且用户对话不用于训练；世界观・地图・角色在 Gust 监修下忠实于原作；收益按素材使用情况向绘师、声优与 IP 持有方分配。事前登录自 2026-09-18 起以邮件形式仅面向日本国内开放，海外时间未定。",
      highlight: "【TGS2026 9/18】コーエーテクモゲームス 展台のステージで電撃発表。『ソフィーのアトリエ』シリーズの主人公ソフィー・ノイエンムラー を題材にした AI チャット RPG で、iOS／Android 向けに開発中。日本国内在住者向けのメール事前登録が同日から開始された。ステージには ソフィー役の声優 相坂優歌 と SpiralAI 代表取締役 佐々木雄一 氏、ライザのコスプレイヤー 鈴蘭 氏が登壇し、相坂氏の新規収録音源から生成した音声で AI ソフィーと会話するデモを披露した。　『ライザのアトリエ』を題材にした先行アプリ『RyzaChat:AI』（国内 8/25 配信、累計 1,500 万発話）と同じライセンスモデルの第 2 弾で、コーエーテクモ が AI チャットアプリを一過性の試みではなく「ライン」として扱い始めたことを示す。イラストは NOCO 監修の手描き、音声は相坂優歌の新規録音と明示され、生成 AI を使わない範囲が線引きされている。",
      mobile: {
        status: "事前登録受付中（日本国内・メール事前登録のみ）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: { open: true, since: "2026-09-18（日本国内在住者向けメール事前登録）", reward: "公式発表なし（メール事前登録の受付開始の段階で、人数段階特典は未公表）" },
        developer: "SpiralAI株式会社（開発）／株式会社コーエーテクモゲームス ガストブランド（監修・ライセンス許諾）",
        publisher: "SpiralAI株式会社",
        region: "日本（先行）。海外展開の時期は未発表",
        distribution: "App Store / Google Play（日本）。事前登録はメール登録のみで受付中",
        payment: [],
        ipSource: "『ソフィーのアトリエ ～不思議な書の錬金術士～』（コーエーテクモゲームス ガストブランド）の公式ライセンス作品。原作のキャラクター・世界観をガスト監修のもとで使用",
        series: "コーエーテクモゲームスと SpiralAI による AI チャットアプリの第 2 弾。第 1 弾『RyzaChat:AI』は『ライザのアトリエ』を題材に 2026-08-25 に国内配信され、累計発話数 1,500 万件を記録している",
        features: [
          "メニューやコマンドではなく、ソフィーとの会話そのものが操作になるフリーシナリオ型の AI チャット RPG",
          "会話だけで移動・調合・戦闘といった要素が進行し、物語が発言内容に応じて展開する",
          "短時間のテキストチャットと、ソフィーの音声で応答を聞く音声再生モードの二本立て",
          "イラストは NOCO 監修のもと人間の絵師が手描き。画像・動画の生成 AI は不使用と明記",
          "ソフィーの音声は声優 相坂優歌 の新規収録音源を基に、SpiralAI 自社の音声合成技術で生成。ユーザーの会話は学習に使わない",
          "収益を絵師・声優・原作権利者へ還元する枠組みを発表段階で明示している"
        ],
        synopsis: "舞台は『ソフィーのアトリエ』の世界。プレイヤーはソフィー・ノイエンムラー と直接テキストと音声で会話し、その内容に応じて旅や調合、戦いが展開していく。原作の地図・キャラクター・設定をガスト監修のもとで踏襲し、AI との対話を軸にしながらも原作世界から切り離さないことを目標にしている。",
        cast: "ソフィー・ノイエンムラー：相坂優歌（本作向けに新規収録。音声合成の原素材として使用）"
      },
      news: [
        { source: "AUTOMATON（TGS2026 での発表と開発 5 原則の詳細）", url: "https://automaton-media.com/en/news/ryzachatai-developers-announce-atelier-sophie-ai-chat-rpg" },
        { source: "ThisIsGame SEA（TGS2026 ステージの実演内容と事前登録開始の報道）", url: "https://thisisgamesea.com/tgs-2025/sophiechat-ai-announced-at-tokyo-game-show-2026" }
      ],
      videos: [
        { label: "発表ステージの内容（新規収録音源からの音声合成デモと開発 5 原則の説明）", platform: "媒体", url: "https://gamehaunt.com/koei-tecmo-and-spiralai-announce-sophiechat-ai" },
        { label: "予告映像と発表内容の整理", platform: "媒体", url: "https://thisisgamesea.com/tgs-2025/sophiechat-ai-announced-at-tokyo-game-show-2026" }
      ],
      hype: {
        score: 63,
        signals: [
          "コーエーテクモの看板 IP の一つ『アトリエ』シリーズを題材にした、IP ホルダー直営のスマホ向け新規軸",
          "先行作『RyzaChat:AI』が累計 1,500 万発話を記録し、同フォーマットの再現性が示されている",
          "手描きイラスト・新規収録音声・権利者への収益還元という方針を発表段階で明示し、生成 AI に対する議論を意識した設計が報じられた",
          "配信時期・課金形態・事前登録人数の段階特典はいずれも未発表で、数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "手游", "IP直営", "コーエーテクモ", "錬金術", "TGS2026"]
    },
    {
      id: "yu-gi-oh-tag-force-gx",
      kv: "assets/kv/yu-gi-oh-tag-force-gx.jpg",
      kvSrc: "appbank.net",
      company: "KONAMI",
      companyJp: "コナミデジタルエンタテインメント",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-20（TGS2026 コナミ展台ステージでカードショップ／隠しパック要素を公開）",
      capturedAt: "2026-09-21",
      title: { jp: "遊戯王 TAG FORCE GX", cn: "游戏王 TAG FORCE GX", en: "Yu-Gi-Oh! TAG FORCE GX" },
      genre: "タッグデュエル RPG（カードゲーム RPG）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PC"],
      release: "2027-02-16（Nintendo Switch 2 / Nintendo Switch / PC（Steam）。パッケージ版も展開）",
      releasePrecision: "日",
      summary: "科乐美把 2008 年 PSP 的《游戏王 决斗怪兽 GX 组队决斗 3》完全重制的新作，也是该系列首次在海外正式发行。玩家成为「决斗学园」的学生，与以主角游城十代为首的一百多名角色组成搭档，在校园生活与组队决斗中加深羁绊，因此可体验到动画未描写的活动与部分角色的 IF 剧情。收录卡牌超过 3,800 张（比原作多约 200 张），决斗全程配音、召唤演出与 3D 模型重制；原版没有的线上对战以「自由对战」「房间对战」形式新增，支持组队与 1v1。另有浏览前两作剧情的画廊模式、翻新后的迷你游戏，以及面向新手的故事难度。TGS2026 展台展示了重制后的卡店与主题卡包，其中包括需输入科乐美秘技才能解锁购买的隐藏包「Noon Star」。2027-02-16 发售，对应 Switch 2／Switch／PC（Steam），实体版预约附赠三张特典卡。",
      highlight: "【TGS2026 9/20】コナミ展台ステージ（10:00）でカードショップ要素を公開。デュエルアカデミアのショップにテーマ別パックが並び、うち「Noon Star」は通常のゲーム内通貨ではなくコナミコマンド（↑↑↓↓←→←→BA）を入力すると購入可能になる隠しパックであることが示された。パートナー別のパックも用意され、十代や万丈目など特定キャラクターのカードを狙いやすくなっている。　2008 年 PSP『タッグフォース3』の完全リメイクで、シリーズ初の海外正式展開。収録カードは 3,800 枚以上、100 人以上のキャラクターをビジュアル刷新＋フルボイス化し、原作に無かったオンライン対戦（フリー対戦／ルーム対戦）と前 2 作のストーリーを読めるギャラリーを追加。開発は Matrix Corporation、発売は 2027-02-16 で Switch 2／Switch／Steam。",
      console: {
        status: "2027年2月16日発売予定",
        os: ["Nintendo Switch 2", "Nintendo Switch", "Windows (Steam)"],
        monetization: "買い切り（海外価格は 49.99 ドル。国内価格は未発表）",
        developer: "Matrix Corporation",
        publisher: "コナミデジタルエンタテインメント",
        region: "日本／北米・欧州",
        distribution: "Nintendo eShop（Switch 2／Switch）と Steam（PC）で 2027-02-16 発売。パッケージ版も同時展開",
        stores: ["Nintendo eShop", "My Nintendo Store", "Steam"],
        features: [
          "2008 年 PSP『タッグフォース3』の完全リメイク。シリーズ初の海外正式リリースでもある",
          "収録カードは 3,800 枚以上で、原作より約 200 種類を追加",
          "パートナーとライフポイント・フィールド・墓地を共有するタッグデュエルが中心。100 人以上のキャラクターからパートナーを選べる",
          "原作に無かったオンライン対戦（フリー対戦・ルーム対戦、タッグと 1v1 の両方）を新規搭載",
          "デュエルアカデミアのショップにテーマ別パックが並び、コナミコマンド入力で購入可能になる隠しパック「Noon Star」が用意される",
          "前 2 作のストーリーを閲覧できるギャラリー、刷新されたミニゲーム、初心者向けのストーリー難易度を追加"
        ],
        synopsis: "プレイヤーはアニメ『遊☆戯☆王デュエルモンスターズGX』の舞台であるデュエルアカデミアの生徒となり、遊城十代 をはじめとするキャラクターたちとタッグを組んで学園生活とデュエルを過ごす。パートナーとの絆を深めることで、アニメ本編では描かれなかったイベントや一部キャラクターの IF ストーリーが解放される。",
        ipSource: "『遊☆戯☆王』（原作：高橋和希／集英社）。2008 年に PSP で発売された『遊☆戯☆王デュエルモンスターズGX タッグフォース3』の完全リメイク",
        series: "『遊☆戯☆王デュエルモンスターズGX タッグフォース』シリーズ（第 1 作 2006 年・第 2 作 2007 年・第 3 作 2008 年、いずれも PSP）。本作は第 3 作の完全リメイクで、第 1・2 作のストーリーはギャラリー機能に収録される",
        cast: "遊城十代 ほか 100 人以上のキャラクターがフルボイス化（個別の声優一覧は公式に未発表）"
      },
      news: [
        { source: "AppBank（KONAMI 公式発表の整理：発売日・機種・リメイク元・新要素）", url: "https://www.appbank.net/2026/09/14/game/3101896.php" },
        { source: "Pixel Twelve（TGS2026 のデモで公開されたショップ・隠しパックの内容）", url: "https://pixeltwelve.com/articles/yugioh-tag-force-gx-secret-packs-konami-code" }
      ],
      videos: [
        { label: "発表内容の整理（公式トレーラーと TGS2026 デモの内容を含む）", platform: "媒体", url: "https://gonintendo.com/contents/64752-yu-gi-oh-tag-force-gx-heads-to-switch-and-switch-2-feb-16th-2027" },
        { label: "TGS2026 デモで確認されたショップと隠しパックの説明", platform: "媒体", url: "https://pixeltwelve.com/articles/yugioh-tag-force-gx-secret-packs-konami-code" }
      ],
      hype: {
        score: 66,
        signals: [
          "『遊☆戯☆王』は国内最大級のカードゲーム IP で、本作はシリーズ初の海外正式展開としても注目されている",
          "Nintendo Direct（9/9）での初報から AppBank など国内媒体が発売日・機種を一斉に報道",
          "TGS2026 のステージでコナミコマンドによる隠しパックが公開され、レトロゲーム文脈の話題を集めた",
          "発売は 2027-02-16 で、事前登録などの数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "主机", "RPG", "リメイク", "KONAMI", "TGS2026"]
    },
    {
      id: "dynasty-warriors-3-complete-edition-remastered",
      kv: "assets/kv/dynasty-warriors-3-complete-edition-remastered.jpg",
      kvSrc: "Steam ストアページ",
      company: "Koei Tecmo",
      companyJp: "株式会社コーエーテクモゲームス（開発：ω-Force）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-24（TGS2026 で予告された体験版を Steam／PS5／Nintendo Switch 2／Xbox Series X|S 向けに配信開始）",
      capturedAt: "2026-09-24",
      title: { jp: "真・三國無双3 Complete Edition Remastered", cn: "真·三国无双3 Complete Edition Remastered", en: "DYNASTY WARRIORS 3: Complete Edition Remastered" },
      genre: "タクティカルアクション（無双アクション／リマスター）",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "Xbox Series X|S", "PC(Steam)"],
      release: "2026-10-01（体験版は 2026-09-24 配信）",
      releasePrecision: "日",
      summary: "KOEI TECMO GAMES 与 ω-Force 把 2001 年的《真·三国无双3》与其资料片《Xtreme Legends》合并成一部，用虚幻引擎 5 全面重建，2026 年 10 月 1 日登陆 PS5／Switch 2／Xbox Series X|S／Steam（标准版 39.99 美元）。9 月 20 日 TGS2026 特别舞台「Ask Sho-P」宣布两件事：体验版 9 月 24 日配信（Steam／PS5／Switch 2／Xbox），以及发售后以免费更新形式在 2027 年 1 月追加线上双人协力——发售时双人只支持本地分屏。重制保留原作的 1 vs 1,000 手感，追加回避动作、《Perfect Power Guard》与武器融合等新机制，可操作武将逾 40 名，并让最新作《无双 ORIGINS》的主角紫鸞（Ziluan）以客串武将身份参战。制作人庄知彦在同一舞台上回应系列未来：其他作品是否重制「取决于本作销量」，ω-Force 将于 2027 年迎来 30 周年，正在考虑纪念活动及《战国无双》《无双 OROCHI》的重启。",
      highlight: "【2026-09-24 体験版配信開始】TGS2026 特設ステージ「Ask Sho-P」で予告された体験版が、Steam／PS5／Nintendo Switch 2／Xbox Series X|S 向けに配信開始された。発売は 2026-10-01、オンライン2人協力は 2027 年 1 月の無料アップデートで追加される。　【TGS2026 9/20】「Ask Sho-P」特設ステージで体験版 09-24 配信（Steam／PS5／Switch 2／Xbox Series X|S）と、2027 年 1 月の無料アップデートによるオンライン2人協力の追加を発表。発売は 2026-10-01。　原作『真・三國無双3』は 2001 年発売で、シリーズ初の無双乱舞系アクション・2人同時プレイ・武将育成を導入し、初のミリオンセラーになった作品。本作は 2001 年版と『Xtreme Legends』を 1 本に統合し、Unreal Engine 5 で再構築した。発売時にオンライン対戦が無い点は TGS 期間中に明らかになり、2027 年 1 月の無料アップデートで補われる。",
      console: {
        status: "2026-10-01 発売予定（体験版は 2026-09-24 配信開始・配信中）",
        os: ["PlayStation 5", "Nintendo Switch 2", "Xbox Series X|S", "Windows (Steam)"],
        monetization: "買い切り。標準版 39.99 ドル、デジタルデラックス版あり。オンライン2人協力は 2027 年 1 月の無料アップデートで追加",
        developer: "コーエーテクモゲームス（ω-Force）",
        publisher: "コーエーテクモゲームス",
        region: "日本／北米・欧州（世界同時展開）",
        distribution: "各機種のダウンロードストア。Steam 版は地域により 09-30 表記の揺れがあるが、公式告知は 10-01",
        stores: ["PlayStation Store", "Nintendo eShop", "Microsoft Store", "Steam"],
        preOrder: "予約受付中。『真・三國無双 ORIGINS』の主人公 紫鸞（Ziluan）が特典武将として付属。デジタルデラックス版は武器 42 種・六韜・風神の巻物・虎の印・武将設定画集・レトロ衣装 42 種を同梱",
        features: [
          "2001 年の『真・三國無双3』と拡張ディスク『Xtreme Legends』を 1 本に統合したリマスター",
          "Unreal Engine 5 で戦場と地形を全面的に再構築（虎牢関など序盤戦場が例に挙げられている）",
          "回避アクション、《パーフェクトパワーガード》、武器融合といった新要素を追加",
          "プレイアブル武将は 40 名以上。『ORIGINS』主人公 紫鸞 が客演武将として参戦",
          "発売時はローカル分屏の 2 人プレイのみ。オンライン2人協力は 2027 年 1 月の無料アップデートで追加",
          "ムソウモード／フリーモード／チャレンジモード／VS モード／キャンプ画面という原作の構成を維持"
        ],
        synopsis: "三国志の世界を 40 名以上の武将で戦うタクティカルアクション。原作『真・三國無双3』はシリーズの定番要素を初めて導入した第 3 作で、広大な戦場での 1 vs 1,000 のアクションと、武将の育成や武器収集を軸にしている。リマスターではこの骨格を保ったまま、戦場の解像度・光量・モデルが現行機水準に作り直された。",
        ipSource: "『真・三國無双』シリーズ（コーエーテクモゲームス）。2001 年に PlayStation 2 で発売された第 3 作と、その拡張ディスク『真・三國無双3 猛将伝（Xtreme Legends）』を収録する",
        series: "『真・三國無双』シリーズ。第 3 作はシリーズ初のミリオンセラーで、無双乱舞・2人同時プレイ・武将育成など以後の定番要素を初めて導入した。開発ブランド ω-Force は 2027 年に 30 周年を迎え、生産者 庄知彦 は記念イベント・コンサート・新作の検討と、『戦国無双』『無双 OROCHI』のリブート検討に言及している",
        cast: "公式発表なし（プレイアブル武将 40 名以上。最新作『真・三國無双 ORIGINS』の主人公 紫鸞 の客演参戦が発表された）"
      },
      news: [
        { source: "Nintendo Life（コーエーテクモ発表：体験版 09-24・発売 10-01・オンライン2人の無料アップデート）", url: "https://www.nintendolife.com/news/2026/09/dynasty-warriors-3-complete-edition-remastered-demo-and-online-two-player-post-launch-update-announced" },
        { source: "Quest Board.JP（TGS2026 ステージ「Ask Sho-P」の内容とシリーズの今後）", url: "https://quest-board.jp/en/quests/2-with-remastered" }
      ],
      videos: [
        { label: "発表内容の報道（体験版と無料アップデートの告知映像を掲載）", platform: "媒体", url: "https://www.nintendolife.com/news/2026/09/dynasty-warriors-3-complete-edition-remastered-demo-and-online-two-player-post-launch-update-announced" },
        { label: "TGS2026 ステージ内容の整理（ステージ配信アーカイブとプレイアブル出展の記録）", platform: "媒体", url: "https://quest-board.jp/en/quests/2-with-remastered" }
      ],
      hype: {
        score: 62,
        signals: [
          "原作『真・三國無双3』はシリーズ初のミリオンセラーで、無双乱舞・2人同時プレイ・武将育成など以後の定番要素を初めて導入した第 3 作にあたる",
          "TGS2026 の会場でプレイアブル出展され、公式 X で試遊者向けの記念配布が告知されるなど、展示側の扱いが大きい",
          "発売 1 週間前に体験版を配信する構成で、通常は体験版を出さない近年の無双リマスター群とは異なる運びになっている",
          "オンライン2人協力が発売時に無く 2027 年 1 月の無料更新待ちになる点が、発売直後の評価に影響する可能性がある"
        ]
      },
      tags: ["主机", "リメイク", "コーエーテクモ", "無双", "TGS2026", "定档"]
    },
    {
      id: "qliphah-in-providences-shadow",
      kv: "assets/kv/qliphah-in-providences-shadow.jpg",
      kvSrc: "rpgfan.com",
      company: "Arc System Works",
      companyJp: "株式会社アークシステムワークス（共同開発：UnitePlus）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-24（PlayStation 5／Nintendo Switch／PC（Steam・Epic Games Store）版を発売）",
      capturedAt: "2026-09-24",
      title: { jp: "神貌之樹逆カバラ（Qliphah in Providence's Shadow）", cn: "神貌之树逆卡巴拉", en: "Qliphah in Providence's Shadow" },
      genre: "タクティカルカウンター・タイムライン RPG",
      platforms: ["PlayStation 5", "Nintendo Switch", "PC(Steam)", "Epic Games Store"],
      release: "2026-09-24",
      releasePrecision: "已发售",
      summary: "Arc System Works 与 UnitePlus 共同开发的原创新作，自称「战术反击时间线 RPG」，2026 年 9 月 24 日登陆 PS5／Nintendo Switch／PC（Steam・Epic Games Store）。舞台是遭「世界崩落」侵蚀的东京——现实被名为「怪异」的异形啃食，送货打工的青年星啮苍真在途中遭袭，变成人与怪异融合的「半成体」，被警视厅公安部外事第五课（通称公安变异对应课）调查官绯月零那当作「拾得物」收容，两人自此共同追查街头蔓延的魔药「Tiny True」、侵蚀身体的纹样「圣痕」与暗中活动的神秘教团。战斗并非动作玩法而是指令制：画面中央左右对称延伸的时间线会预告敌我技能的发动时机与类型，把同色技能叠在敌方技能上即触发反击；难度升高后敌方会使用单次反击无法化解的多层攻击，必须切换双主角并动用支援技能。反击成功可击飞杂兵、削减敌人的 Down 量表，在其倒地窗口内堆暴击并以「秘奥义」收尾。曾执导《CRYMACHINA》的平尾泰博担任游戏设计与导演，角色插画由 Rorua 负责，全语音。",
      highlight: "【2026-09-24 発売】PlayStation 5／Nintendo Switch／PC（Steam・Epic Games Store）版が発売された。時間線（タイムライン）上で同色のカウンター技を重ねて反撃する「タクティカルカウンター・タイムライン」戦闘が中核で、ダウンゲージを持つ敵を転倒させて「秘奥義」で締める流れ。　【2026-09-20 新情報】公式のゲームプレイトレーラーが公開され、戦闘システムの詳細が明らかになった。画面中央の左右対称なタイムラインが敵味方の技の発動タイミングと種類を示し、同色のカウンター技を重ねることで反撃が成立する。ダウンゲージを持つ敵を転倒させ、クリティカルを積んで「秘奥義」で締める流れが基本。　発売は 2026-09-24（PS5／Nintendo Switch／PC）。",
      console: {
        status: "2026-09-24 発売（発売中）",
        os: ["PlayStation 5", "Nintendo Switch", "Windows (Steam / Epic Games Store)"],
        monetization: "買い切り。Steam 中国地域の予約価格は 125 元、PS5 繁体字版は 198 香港ドル。早期購入特典として主人公 2 名の追加スキンと「Extra Battle: Voidfall」が付属（Voidfall は後日別売予定）",
        developer: "アークシステムワークス × UnitePlus（UNIT+PLUS）",
        publisher: "アークシステムワークス",
        region: "日本／アジア／北米・欧州",
        distribution: "各機種のダウンロードストア",
        stores: ["PlayStation Store", "Nintendo eShop", "Steam", "Epic Games Store"],
        preOrder: "PS5 繁体字版は予約受付中（198 香港ドル）。その他のプラットフォームの予約状況は未確認",
        features: [
          "敵の攻撃予測を時間線（タイムライン）で可視化する「タクティカルカウンター・タイムライン」戦闘",
          "赤・青・黄に分類されたカウンター技を敵技に重ねて反撃する。同色の重ね合わせが成立条件",
          "時間を減速・停止させ、敵の攻撃予測・自分のクールダウン・戦況を確認してから技を登録できる",
          "回避アクションではなくコマンドベースの戦闘だが、習熟するとアクションゲームに近い速度感になる設計",
          "ダウンゲージを持つ敵を転倒させ、クリティカルを積んで「秘奥義」でとどめを刺す成長構造",
          "二人の主人公 レナ（日束レナ）と ソウマ（星神ソウマ）を切り替えて戦う。両者同時でなければ通せない「バディカウンター」が存在する",
          "全編フルボイス。セルシェーディングと専用シェーダーで怪異の表現を行う"
        ],
        synopsis: "2030 年代の東京。突如として起きた「世界崩落」により現実そのものが侵食され、怪異（アノマリー）と呼ばれる異形が跋扈する街になっている。配達のアルバイト中に怪異へ襲われ、人と怪異が混ざり合う「半成体」となった青年 星神ソウマ は、警視庁公安部外事第五課（公安変異対応課）の調査官 日束レナ に「拾得物」として引き取られる。二重の視点から街を蝕む魔薬・聖痕・教団を追い、世界の変容の真相に迫る。",
        ipSource: "完全新作（オリジナル IP）。既存のアニメ・漫画・小説のゲーム化ではなく、アークシステムワークスが新規に立ち上げた企画",
        series: "『CRYMACHINA』のディレクター 平尾泰博 がゲームデザインとディレクションを担当。キャラクターイラストは Rorua。アークシステムワークスが格闘ゲーム以外のオリジナル RPG に本格的に取り組む一作にあたる",
        cast: "公式発表なし（全編フルボイスで展開されることが告知されている）"
      },
      news: [
        { source: "GoNintendo（アークシステムワークスが公開した新ゲームプレイトレーラーと戦闘システムの詳細）", url: "https://gonintendo.com/contents/65186-qliphah-in-providences-shadow-gameplay-trailer-shared-new-details-revealed" },
        { source: "RPGFan（09-20〜09-26 発売 RPG 一覧・対応機種と発売日）", url: "https://www.rpgfan.com/2026/09/20/rpgs-coming-this-week-september-20-26-2026/" }
      ],
      videos: [
        { label: "新ゲームプレイトレーラー（GoNintendo 報道に掲載）", platform: "媒体", url: "https://gonintendo.com/contents/65186-qliphah-in-providences-shadow-gameplay-trailer-shared-new-details-revealed" },
        { label: "発売前の情報整理（対応機種・価格・特典とスクリーンショット）", platform: "媒体", url: "https://gamersbase.pro/game/qliphah-in-providences-shadow" }
      ],
      hype: {
        score: 55,
        signals: [
          "アークシステムワークスがオリジナル IP で打ち出す新規 RPG で、同社の格闘ゲーム偏重からの領域拡大として注目されている",
          "『CRYMACHINA』の 平尾泰博 がディレクションを担当する点が、同社ファンの関心を集めている",
          "TGS2026 の会場に直接出展する形ではなく、発売直前の 09-20 にゲームプレイトレーラーと戦闘システム詳細を公開する運びだった",
          "発売は 2026-09-24 で、事前登録などの数値シグナルは存在しない"
        ]
      },
      tags: ["主机", "RPG", "アークシステムワークス", "新作発表", "オリジナルIP"]
    },
    {
      id: "hoshin-engi-re-surrection",
      kv: "assets/kv/hoshin-engi-re-surrection.jpg",
      kvSrc: "finalboss.io",
      company: "Shueisha Games",
      companyJp: "株式会社集英社ゲームズ（開発：LASTWONDER）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-19（ジャンプフェスタ2027 出展決定・世界初の一般試遊を実施）",
      capturedAt: "2026-10-19",
      title: {
        jp: "HOSHiN ENGi Re:surrection（封神演義 Re:surrection）",
        cn: "封神演义 Re:surrection",
        en: "HOSHiN ENGi Re:surrection"
      },
      genre: "ローグライト・ハックアンドスラッシュアクション",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC（Steam）"],
      release: "2027年",
      releasePrecision: "年",
      summary: "集英社のゲームパブリッシングブランド「集英社ゲームズ」と、コンシューマー向けを中心に企画・開発を行う LASTWONDER が組んだ『封神演義』の新作ゲーム。藤崎竜の原作漫画（集英社『週刊少年ジャンプ』1996〜2000 年連載、全 23 巻、累計 2,200 万部）の完結後を舞台に、原作者が自らデザインした新主人公トウシン（Toshin）を操るローグライト・アクション。戦闘は原作の宝貝（パオペ）を主軸に据え、メイン枠が攻撃性能を、サブ枠が戦況の流れを変える二枠カスタマイズで、強化を進めると組み合わせから進化攻撃が解放される。霊獣チュエチュエ童子は地上で自動的にトウシンを援護し、騎乗すると空中機動と敵の死角への奇襲が可能になる。ダンジョンは挑戦ごとに構造が変わる分岐型で、経路と報酬が事前に提示され、道中で集めた素材は拠点へ持ち帰って恒久強化に充てられる。太公望・四不象・楊戩・哪吒・黄天化 ら原作キャラクターも登場し、交流と手合わせを通じて戦闘支援が解放される。対応機種は Nintendo Switch 2／PlayStation 5／PC（Steam）、2027 年発売予定。",
      highlight: "【2026-10-19 JF2027 世界初試遊】集英社ゲームズが 12-19／20 開催のジャンプフェスタ2027（幕張メッセ）への出展を発表し、本作を世界で初めて一般プレイできる試遊台を用意する。　【2026-09-26 全 204 話無料公開】原作漫画 30 周年企画の一環として、藤崎竜『封神演義』全 23 巻・全 204 話が 2026-09-26 から 2027-04-23 まで無料公開された（少年ジャンプ＋・ゼブラック・ヤングジャンプ＋）。ゲーム本編は Nintendo Switch 2／PlayStation 5／Steam 向けに 2027 年発売予定のまま。　発表の起点は 2026-09-09 の Nintendo Direct で、対応機種 3 種と原作者 藤崎竜 がデザインする新主人公トウシンが告知されている。集英社ゲームズにとっては『UN:Me』に続く 2 本目の大型 IP タイトルで、TGS2026（5 号館 05-C10）でも両作を出展していた。過去 20 年で家庭用ゲーム化がなかった IP の復活となる。",
      console: {
        status: "2027年発売予定（Nintendo Switch 2／PlayStation 5／PC）",
        os: ["Nintendo Switch 2", "PlayStation 5", "Windows（Steam）"],
        monetization: "買い切り（価格・エディション構成は未発表）",
        developer: "LASTWONDER（企画・開発）",
        publisher: "株式会社集英社ゲームズ",
        region: "日本／北米・欧州・アジア（英語・日本語・簡体字・繁体字に対応）",
        distribution: "Nintendo eShop／PlayStation Store／Steam でのダウンロード販売を予定。パッケージ版の有無は未発表",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "原作漫画の完結後を描く新規ストーリー。原作の焼き直しではない",
          "原作者 藤崎竜 が新主人公トウシンと霊獣チュエチュエ童子をデザインし、作品を監修",
          "宝貝（パオペ）の二枠カスタマイズ：メイン枠が攻撃性能を、サブ枠が戦術の流れを変える",
          "強化を重ねると宝貝の組み合わせから進化攻撃が解放される",
          "霊獣は地上で自動的に防御・妨害を行い、騎乗すると空中移動と敵の死角への奇襲が可能",
          "潜るたびに構造が変わる分岐型ダンジョン。経路と報酬は事前に提示される",
          "ランの途中で「秘奥義」をランダムに習得し、持ち帰った素材を恒久強化に回す進行ループ",
          "太公望・四不象・楊戩・哪吒・黄天化 ら原作キャラクターが登場し、交流で戦闘支援と手合わせが解放される"
        ],
        synopsis: "原作漫画の最終話より後の世界。一度は平和を取り戻したはずの地に新たな脅威が牙を剥く。師父 太公望 の命を受け、弟子のトウシンと相棒の霊獣チュエチュエ童子が、数多の宝貝を手に再び旅立つ。神仙・妖魔・人間が入り乱れる古代中国を思わせる世界で、仙人や妖怪が支配するダンジョンを踏破していく。",
        ipSource: "藤崎竜『封神演義』（集英社『週刊少年ジャンプ』1996〜2000 年連載、全 23 巻、累計 2,200 万部）。原作は中国明代の神怪小説『封神演義（封神榜）』を下敷きにした作品で、アニメ化 2 作・舞台化 2 作が制作されている",
        series: "『封神演義』のゲーム化は、2018 年版アニメを原作としたスマートフォン向け『覇穹 封神演義 〜仙界クロニクル〜』（2019-01 配信、サービス終了）以来。家庭用ゲーム機向けの新作はこれが初となる。集英社ゲームズは『UN:Me』『呪術廻戦 RUMBLE: SURVIVATON』に続く出展作として本作を擁し、TGS2026 に 2 作を体験出展した",
        cast: "未発表（原作キャラクターの 太公望・四不象・楊戩・哪吒・黄天化 が登場することのみ告知されている）"
      },
      news: [
        { source: "Wasabi POP（集英社ゲームズのジャンプフェスタ2027 出展発表／4Gamer 報道の整理）", url: "https://wasabipop.com/article/shueisha-games-jump-festa-2027-hoshin-engi-jujutsu-kaisen" },
        { source: "Anime News Network（Nintendo Direct での発表・原作の来歴と過去のメディア展開）", url: "https://www.animenewsnetwork.com/news/2026-09-09/shueisha-games-reveals-hoshin-engi-roguelite-game/.241588" },
        { source: "集英社ゲームズ公式プレスリリース（ゲームプレイ詳細・対応機種・言語対応）", url: "https://animenewsnetwork.com/press-release/2026-09-09/hoshin-engi-re-surrection-turns-shonen-jump-epic-into-hand-drawn-roguelite-coming-in-2027/.241585" },
        { source: "FinalBoss.io（ループ構造・宝貝の二枠システム・未発表項目の整理）", url: "https://finalboss.io/hoshin-engi-re-surrection-turns-its-manga-afterstory-into-roguelite-runs" },
        { source: "Thisisgame SEA（Steam ストア情報・対応機種・発売時期）", url: "https://thisisgamesea.com/game/hoshin-engi-resurrection-action-roguelite-pc-2027" },
        { source: "Seasonal Anime News（シリーズのメディア展開史とスマホ版からの復帰）", url: "https://news.seasonalanime.com/shueisha-games-reveals-hoshin-engi-roguelite-game-55827b" },
        { source: "GameTrader.SG（30 周年企画の全 204 話無料公開の報道・本作の位置づけ）", url: "https://www.gametrader.sg/blog/tag/fujisaki-ryu" }
      ],
      videos: [
        { label: "Nintendo Direct 初公開映像（Anime News Network の発表記事に掲載）", platform: "媒体", url: "https://www.animenewsnetwork.com/news/2026-09-09/shueisha-games-reveals-hoshin-engi-roguelite-game/.241588" },
        { label: "公式プレスリリース（スクリーンショット・対応機種・言語対応の一覧）", platform: "官方", url: "https://animenewsnetwork.com/press-release/2026-09-09/hoshin-engi-re-surrection-turns-shonen-jump-epic-into-hand-drawn-roguelite-coming-in-2027/.241585" },
        { label: "FinalBoss.io の発表整理（ビルド構成の考え方と未公表項目）", platform: "媒体", url: "https://finalboss.io/hoshin-engi-re-surrection-turns-its-manga-afterstory-into-roguelite-runs" }
      ],
      hype: {
        score: 63,
        signals: [
          "原作は週刊少年ジャンプで 1996〜2000 年に連載され累計 2,200 万部。アニメ 2 作・舞台 2 作を経た知名度の高い IP",
          "Nintendo Direct 枠内での発表で、北米・欧州の主要ゲームメディアが同日に一斉報導した",
          "原作者 藤崎竜 が新主人公と霊獣をデザインし監修する体制が明示され、原作ファンの関心を集めている",
          "家庭用ゲーム化は 20 年以上なく、2019 年のスマホ版以来の新作という希少性がある一方、発売は 2027 年で時期・価格は未発表"
        ]
      },
      tags: ["主机", "ローグライト", "IP授权", "集英社ゲームズ", "Nintendo Direct", "新作発表"]
    },
    {
      id: "devil-connection",
      kv: "assets/kv/devil-connection.jpg",
      kvSrc: "公式サイト",
      company: "PLAYISM",
      companyJp: "株式会社アクティブゲーミングメディア（PLAYISM ブランド）",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-09-10（PLAYISM GAME SHOW: TGS 2026 Preview で Nintendo Switch／iOS／Android 版と 2027-01-21 の発売日を発表）",
      capturedAt: "2026-09-22",
      title: {
        jp: "DevilConnection",
        cn: "恶魔连结（DevilConnection）",
        en: "DevilConnection"
      },
      genre: "ダークファンタジー・アドベンチャー（二択分岐／多数のエンディング）",
      platforms: ["Nintendo Switch", "iOS", "Android"],
      release: "2027-01-21（Nintendo Switch／iOS／Android。PC 版は 2025-10-30 に Steam で配信済み）",
      releasePrecision: "日",
      summary: "日本のインディー開発チーム ChaoGames が手がけ、PLAYISM が発行する悪魔調教アドベンチャー。魔法世界マギリシアで召喚士となった主人公が、名前を明かさない悪魔に「デビルン」と名付けて契約し、彼の本来の姿を取り戻させるために各地の住人を召喚して恐怖を煽り、感情のオーラを魔力として吸い上げていく。二択の選択肢で相手の情緒を刺激するのが基本だが、当てずっぽうでは進まず、デビルンの特殊能力「邪眼洞察」で内心を覗いて正解を導く。選択を誤ると即座にエンディングへ至るほど分岐が多く、セーブとロードを活かして全エンディングを回収する遊びが前提になっている。召喚できるキャラクターは 30 体以上で表情はすべてフルアニメーション、体をタップすると反応が返る。撮影機能と、進行で解放されるスタンプによる写真装飾も備える。本体は 2025-10-30 に PC（Steam）で配信され 1,600 件超のレビューで「圧倒的に好評」を獲得しており、今回 Nintendo Switch／iOS／Android 版が 2027-01-21 に発売される。日本国内では Nintendo Switch のパッケージ版も用意される。",
      highlight: "【2026-09-10 PLAYISM GAME SHOW: TGS 2026 Preview】配信内で Nintendo Switch／iOS／Android 版を 2027-01-21 に発売すると発表。日本国内では Switch のパッケージ版予約が同時に開始され、初回特典に作中にも登場する「キャラクター図鑑」、限定版に「デビルン」のぬいぐるみ付き豪華 BOX が用意される。対応言語は英語・日本語・繁体字・簡体字。　本体は 2025-10-30 に Steam で配信済みの作品で、今回は家庭用／モバイルへの移植にあたる。PLAYISM は TGS2026 の会場でもプレイアブル出展を行った。",
      mobile: {
        status: "2027-01-21 配信予定（Nintendo Switch／iOS／Android。PC 版は 2025-10-30 に Steam で配信済み）",
        os: ["iOS", "Android"],
        monetization: "買い切り。価格は日本国内で未発表（PC 版は Steam で販売中）",
        preReg: {
          open: false,
          since: "事前登録型の受付は未実施。2026-09-10 の発表と同時に Nintendo Switch パッケージ版の予約受付が日本国内で開始された",
          reward: "事前登録のマイルストーン特典は設定されていない。Nintendo Switch パッケージ版には初回特典として作中にも登場する「キャラクター図鑑」が付属し、ぬいぐるみ「デビルン」付きの豪華 BOX 限定版も数量限定で用意される"
        },
        developer: "ChaoGames（日本のインディー開発チーム）",
        publisher: "PLAYISM（株式会社アクティブゲーミングメディア）",
        region: "日本／北米・欧州・アジア（英語・日本語・繁体字・簡体字に対応）",
        distribution: "App Store／Google Play（モバイル）、Nintendo eShop（Nintendo Switch）。パッケージ版は日本国内のみ",
        features: [
          "デビルンと共に個性豊かなキャラクターを召喚し、「感情のオーラ」を魔力として吸い上げるアドベンチャー",
          "二択の選択肢で相手の感情を刺激するが、当てずっぽうでは正解に辿り着けない設計",
          "デビルンの特殊能力「邪眼洞察」で相手の心を覗き、正解へ導く",
          "選択を誤るとその場でエンディングに至るほど多数の分岐が用意される",
          "セーブとロードを活用して全エンディングを回収する遊びが前提",
          "召喚可能なキャラクターは 30 体以上。表情はすべてフルアニメーション",
          "キャラクターの体をタップして反応を楽しむインタラクション",
          "写真撮影機能と、進行に応じて解放されるスタンプによるデコレーション"
        ],
        synopsis: "魔法世界「マギリシア」。召喚士である主人公が呼び出した悪魔は、契約のために主人公の名を受け取ったが、自分の名は明かさない。やむなく「デビルン」と呼ぶことになった悪魔の野心——本来の姿を取り戻すこと——を叶えるため、マギリシア各地の住人を召喚し、恐怖の渦に巻き込んで魔力を集めていく。彼らの感情を高ぶらせ、その「感情のオーラ」を魔力に変えて吸い上げるのが目的だが、同行するデビルン自身も扱いを誤れば物語は即座に終わりへ向かう。",
        ipSource: "完全新作（オリジナル IP）。企画・開発は ChaoGames",
        series: "本作は 2025-10-30 に PC（Steam）で配信された同名タイトルの Nintendo Switch／iOS／Android 移植。Steam 版は 1,600 件超のレビューで「圧倒的に好評」を獲得しており、移植版では英語と繁体字・簡体字を追加し、コントローラー操作に最適化した調整が入る",
        payment: [],
        cast: "未発表（主要キャラクターの声は本編でフルアニメーション付きの演技として実装される）"
      },
      news: [
        { source: "GoNintendo（PLAYISM の発表・2027-01-21 への延期と国内パッケージ展開）", url: "https://gonintendo.com/contents/64845-devilconnection-bumped-from-2026-now-launching-jan-21st-2027" },
        { source: "巴哈姆特 GNN（TGS26：確定 Switch／iOS／Android 版與實體版資訊）", url: "https://gnn.gamer.com.tw/detail.php?sn=311444" },
        { source: "Nintendo Everything（発売日決定トレーラーと作品概要）", url: "https://nintendoeverything.com/devil-connection-earns-nintendo-switch-release-date-new-trailer" },
        { source: "Slanted Game（対応プラットフォーム・言語対応・Steam 版の実績）", url: "https://slantedgame.com/devilconnection-slated-for-switch-ios-and-android-launch-on-jan-21-2027" },
        { source: "The Daily Game（PLAYISM 公式リリースの転載・収録言語）", url: "https://thedailygame.news/story/2026-09-10-devilconnection-coming-to-switch-ios-and-android-on-january-21-2027--a7659533" }
      ],
      videos: [
        { label: "発売日決定トレーラー（Nintendo Everything の記事に掲載）", platform: "媒体", url: "https://nintendoeverything.com/devil-connection-earns-nintendo-switch-release-date-new-trailer" },
        { label: "PLAYISM 公式作品ページ（対応機種・言語・パッケージ情報）", platform: "官方站", url: "https://playism.com/game/devil-connection/" }
      ],
      hype: {
        score: 58,
        signals: [
          "Steam 版が 1,600 件超のレビューで「圧倒的に好評」を獲得しており、移植前から評価が固まっている",
          "PLAYISM GAME SHOW: TGS 2026 Preview での発表と、TGS2026 会場でのプレイアブル出展が同日に重なった",
          "ChaoGames は日本のインディー開発チームで、PLAYISM が家庭用・モバイル向けの発行を担う体制が明示されている",
          "発売は 2027-01-21 で、価格（モバイル版）と事前登録施策は未発表のため数値シグナルは存在しない"
        ]
      },
      tags: ["跨平台", "アドベンチャー", "インディー", "PLAYISM", "移植", "TGS2026"]
    },
    {
      id: "koyorenium",
      kv: "assets/kv/koyorenium.jpg",
      kvSrc: "quest-board.jp",
      company: "ENTERGRAM",
      companyJp: "株式会社エンターグラム（企画・製作：株式会社カバー）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-26（発売日 2027-03-25 決定・対応機種と完全生産限定版の特典を公開）",
      capturedAt: "2026-11-27",
      title: {
        jp: "コヨリニウム",
        cn: "Koyorenium（コヨリニウム）",
        en: "Koyorenium"
      },
      genre: "ビジュアルノベル",
      platforms: ["Nintendo Switch", "PlayStation 4", "PC"],
      release: "2027-03-25（Nintendo Switch／PlayStation 4／PC。価格は未発表）",
      releasePrecision: "日",
      summary: "ホロライブ 6 期生「秘密結社 holoX」の博衣こより（Hakui Koyori）を主演に据えたビジュアルノベル。企画・製作を所属事務所のカバー（COVER）が担い、発売をエンターグラムが担当する。プレイヤーは未来科学部に誘われた「助手くん」として、こよりと学園を駆け回りながらなくし物探しや悩み事の解決を手伝う。2026-09-17 にティザーサイト、10-22 に正式サイトが開設され、11-26 に発売日 2027-03-25 と対応機種（Nintendo Switch／PlayStation 4／PC）が判明。完全生産限定版は PC と Switch 向けに展開し、折りたたみ式 B2 タペストリー・アクリルフィギュア・撮り下ろしドラマ CD を同梱する。",
      highlight: "【11-26 発売日 2027-03-25 決定】エンターグラムがホロライブ・博衣こより 主演／監修のビジュアルノベル『コヨリニウム』の発売日を 2027-03-25 に決め、対応機種を Nintendo Switch／PlayStation 4／PC と発表した。完全生産限定版は PC と Switch 向けで、折りたたみ式 B2 タペストリー・アクリルフィギュア・撮り下ろしドラマ CD を同梱する。　2026-09-17 のティザーサイト開設から約 2 か月半で機種と発売日が揃った段階。ゲーム内容は、科学好きの先輩・こよりが立ち上げた「未来科学部」に誘われたプレイヤーが助手として学園を駆け回るノベルで、こより本人が主演と監修の双方を担う。",
      console: {
        status: "2027-03-25 発売予定（Nintendo Switch／PlayStation 4／PC）",
        monetization: "未発表（完全生産限定版を PC／Switch 向けに設定。価格は未公表）",
        developer: "未発表（企画・製作は株式会社カバー）",
        publisher: "株式会社エンターグラム",
        region: "日本（同社の既存タイトルは日本国内向けが中心）",
        distribution: "パッケージ版・ダウンロード版（完全生産限定版は PC／Nintendo Switch 向け）",
        os: ["Nintendo Switch", "PlayStation 4", "PC"],
        stores: ["Nintendo eShop", "PlayStation Store", "全国のゲーム取扱店"],
        features: [
          "ホロライブ・博衣こより が主演と監修の双方を担当するビジュアルノベル",
          "科学好きの先輩・こよりが立ち上げた「未来科学部」に誘われ、「助手くん」として学園を駆け回る日常を描く",
          "企画・製作を所属事務所のカバー（COVER）が担い、発売をエンターグラムが担当する分業体制",
          "完全生産限定版は折りたたみ式 B2 タペストリー・アクリルフィギュア・撮り下ろしドラマ CD を同梱（PC／Switch）",
          "TGS2026 のエンターグラム ブースにキービジュアルの大型展示と直筆サイン入りパネル、特別メッセージ映像を出展"
        ],
        synopsis: "科学が大好きな先輩・博衣こよりが立ち上げた部活「未来科学部」に誘われたプレイヤーが、「助手くん」としてこよりと一緒になくし物を探したり、誰かの悩みを解決したりしていく。こよりの発明品に振り回されながら 2 人で学園中を駆け回り、一緒に過ごす時間が増えるほどに 2 人の距離も縮まっていく。",
        ipSource: "ホロライブプロダクション（カバー株式会社）所属タレント 博衣こより の公式タイアップ企画。既存のアニメ・漫画のゲーム化ではなく、タレントを主演に据えた新規企画",
        series: "エンターグラムはホロライブ関連のビジュアルノベルとして『おかゆにゅ～～む！』（2025-02-27）とその続編『おかゆにゅ～～む！R』（2026-02-26）を展開しており、本作はそれらに続く第 3 弾の位置づけ。主演タレントが監修にも関与する体制は本作が初",
        cast: "博衣こより（ホロライブ 6 期生・秘密結社 holoX）。他の出演者は未発表"
      },
      news: [
        { source: "4Gamer（2026-11-26 発売日 2027-03-25 決定・対応機種 PC／PS4／Switch・完全生産限定版の特典）", url: "https://www.4gamer.net/games/044/G104428/20261126048/" },
        { source: "ファミ通.com（2026-10-22 オフィシャルサイト公開・ストーリーとイベントスチル）", url: "https://www.famitsu.com/article/202610/91768" },
        { source: "巴哈姆特 GNN（TGS26：由 VTuber 博衣小夜璃主演的視覺小說新作確認開發中）", url: "https://gnn.gamer.com.tw/detail.php?sn=311863" },
        { source: "コヨリニウム オフィシャルサイト（エンターグラム）", url: "https://www.entergram.co.jp/koyorenium/" }
      ],
      videos: [
        { label: "4Gamer 記事（発売日発表時の画面写真と作品概要）", platform: "媒体", url: "https://www.4gamer.net/games/044/G104428/20261126048/" },
        { label: "コヨリニウム オフィシャルサイト（ストーリー・イベントスチル・特典情報）", platform: "官方站", url: "https://www.entergram.co.jp/koyorenium/" }
      ],
      hype: {
        score: 58,
        signals: [
          "ホロライブは国内最大級の VTuber グループで、博衣こより は holoX 所属。タレント主演のビジュアルノベルは同社の定番企画として一定の需要がある",
          "発売日 2027-03-25 と対応機種が確定し、完全生産限定版の同梱物も公開されて予約判断が可能になった",
          "主演タレントが監修にも関与する初の事例として、ファンコミュニティ内での話題性がある",
          "価格とストーリー全容は依然未発表で、数値シグナルは限定的"
        ]
      },
      tags: ["主机", "ビジュアルノベル", "IP協業", "ホロライブ", "COVER", "ENTERGRAM", "TGS2026"]
    },
    {
      id: "legacy-code",
      kv: "assets/kv/legacy-code.jpg",
      kvSrc: "appbank.net",
      company: "講談社（講談社ゲームラボ）",
      companyJp: "株式会社講談社（講談社ゲームラボ）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-16（講談社ゲームラボが Steam ストアページを公開し、ウィッシュリスト登録を開始）",
      capturedAt: "2026-09-22",
      title: {
        jp: "Legacy Code（レガシーコード）",
        cn: "Legacy Code",
        en: "Legacy Code"
      },
      genre: "物理シミュレーション／クリーチャービルドアクション",
      platforms: ["PC（Steam）"],
      release: "2026年（Steam。詳細な発売日は未発表）",
      releasePrecision: "年",
      summary: "大手出版社の講談社が擁するゲーム事業レーベル「講談社ゲームラボ」の新作。生物素材から無機物まで多種多様なパーツを自由に組み合わせ、謎の生き物「メカニマル（Mechanimal）」を組み上げて動かす物理シミュレーションゲーム。独自開発の「マリオネットエンジン」により、どんな奇天烈な組み合わせでもメカニマルが破綻せずに動く点が最大の特徴で、制作者自身にもどう動くか読めない予測不能性が遊びの核になっている。基本サイクルは「つくる（組み立てる）」「たたかう（メカニマルを操作して砂漠・雪山・廃墟などを冒険する）」「あつめる（戦いの中で倒した相手のパーツを入手する）」の 3 段階で、パーツを足し替えるほど身体は大きく力強くなり、歩ける世界も広がっていく。パーツになるのは人形の頭やキャラクター雑貨、扇風機、テレビ、立体パズル、義歯、鎖、サボテンなど日常のあらゆる物。2026-09-16 に Steam ストアページが公開され、ウィッシュリスト登録の受付が始まった。",
      highlight: "【2026-09-16 Steam ストアページ公開】講談社ゲームラボが Steam ストアページを公開し、ウィッシュリスト登録の受付を開始。第 1 弾トレーラーも公開された。　同時に、TGS2026 内のインディーゲームコンテスト「センス・オブ・ワンダー ナイト 2026」（9/17 幕張メッセ国際会議場）のファイナリスト 8 作品に選出されたことも発表されている。世界 1,500 を超える応募からの選出で、「ガラクタから生まれる予測不能な生き物」という発想が評価された。発売時期は 2026 年とされ、具体的な日付と価格は未発表。",
      console: {
        status: "2026年発売予定（Steam。詳細な発売日と価格は未発表）",
        os: ["Windows（Steam）"],
        monetization: "買い切り（価格未発表）",
        developer: "127号室（いちにいななごうしつ）",
        publisher: "株式会社講談社（講談社ゲームラボ）",
        region: "日本／世界（Steam での配信予定。公式中国語対応が告知されている）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "生物素材から無機物まで、あらゆるパーツを組み合わせて「メカニマル」を作る物理シミュレーション",
          "独自開発の「マリオネットエンジン」により、どんな組み合わせでもキャラクターが破綻せずに動く",
          "組み上げるまで動きが読めない予測不能性が設計の中心に据えられている",
          "「つくる／たたかう／あつめる」の 3 段階ループで世界の探索範囲そのものが広がっていく",
          "パーツは人形の頭・雑貨・扇風機・テレビ・立体パズル・義歯・鎖・サボテンなど日常のあらゆる物",
          "パーツごとに見た目と動きの癖が異なり、組み合わせ次第で姿もふるまいも大きく変わる"
        ],
        synopsis: "プレイヤーはパーツを組み上げて生まれた神秘の生命体「メカニマル」を操作し、砂漠・雪山・廃墟といった世界を歩いていく。行く先々で新たな敵が立ちはだかり、戦いに勝てば倒した相手のパーツが手に入る。得たパーツで身体を組み替えるほどに、これまで歯が立たなかった強敵に挑めるようになり、歩ける世界も拡がっていく。",
        ipSource: "完全新作（オリジナル IP）。講談社ゲームラボが、外部のインディー開発者と組んで立ち上げた企画",
        series: "講談社ゲームラボは大手出版社の講談社が擁するゲーム事業レーベルで、既存 IP のゲーム化ではなく新規オリジナル企画の発掘を主眼に置く。本作はその方針の下で発表された作品にあたる",
        cast: "該当なし（声優・登場人物を備えない作品）"
      },
      news: [
        { source: "AppBank（講談社が 9/16 に Steam ストアページを公開・ウィッシュリスト受付開始と発表）", url: "https://www.appbank.net/2026/09/17/game/3106835.php" },
        { source: "Holiday Travel（講談社ゲームラボの発表整理・センス・オブ・ワンダー ナイト 2026 ファイナリスト選出）", url: "https://haveagood-holiday.com/zh-CN/articles/legacy-code-kodansha-steam-page-2026" },
        { source: "Steam ストアページ（ウィッシュリスト登録受付中）", url: "https://store.steampowered.com/app/3354380" }
      ],
      videos: [
        { label: "第 1 弾トレーラー（AppBank の記事に掲載）", platform: "媒体", url: "https://www.appbank.net/2026/09/17/game/3106835.php" },
        { label: "第 1 弾トレーラー（公式 YouTube）", platform: "官方", url: "https://www.youtube.com/watch?v=g1RuLLMhmx4" },
        { label: "Steam ストアページ（ウィッシュリスト登録受付中）", platform: "Steam", url: "https://store.steampowered.com/app/3354380" }
      ],
      hype: {
        score: 45,
        signals: [
          "大手出版社の講談社が自らゲーム事業レーベルとして発信する企画で、パブリッシャー側の看板がある",
          "TGS2026 のインディーコンテスト「センス・オブ・ワンダー ナイト 2026」のファイナリスト 8 作品に、世界 1,500 超の応募から選出された",
          "独自の物理演算「マリオネットエンジン」という技術的な切り口が独自性として報じられている",
          "発売は 2026 年内の予定で日付・価格が未発表、ウィッシュリスト登録開始段階のため数値シグナルは存在しない"
        ]
      },
      tags: ["PC", "物理演算", "インディー", "講談社ゲームラボ", "SOWN2026", "新作発表"]
    },
    {
      id: "ragnarok-adventures",
      kv: "assets/kv/ragnarok-adventures.jpg",
      kvSrc: "公式サイト",
      company: "GungHo Online Entertainment",
      companyJp: "ガンホー・オンライン・エンターテイメント株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-29（日本国内の正式サービス開始を延期、新日程は未定）",
      capturedAt: "2026-10-30",
      title: { jp: "ラグナロク:アドベンチャーズ", cn: "仙境传说：冒险（Ragnarok: Adventures）", en: "Ragnarok: Adventures" },
      genre: "かんたんオートバトルRPG（縦画面・放置育成）",
      platforms: ["iOS", "Android"],
      release: "未定（2026-11-04 の日本国内サービス開始を延期）",
      releasePrecision: "未定",
      summary: "GungHo 决定在日本国内推出的纵向单手操作自动战斗 RPG。沿用《仙境传说 Online》系列世界观，以竖屏＋离线放置成长为主轴，定位为比系列本体更轻的「RO 入口」。2026 年 8 月 13 日宣布日本国内服务并同时开启事前登录，9 月 9 日公开介绍冒险世界的新 PV，并追加「梦幻波利发型配方」等登录奖励。玩法包含多职业与转职系统、5 名 NPC 随行编队、Boss 副本／竞技场／公会内容，另有换装、宠物养成、钓鱼与「My Town」等生活要素。对应 iOS 17.0／Android 9.0 以上（需 RAM 4.0GB 以上），基本免费加部分付费道具。10 月 21 日进一步确定日本国内正式服务开始日为 11 月 4 日，并追加第 3 弹事前登录特典（「波利太阳镜配方」等）。海外已以《Ragnarok Idle Adventure Plus》等名称先行上线，本次为日本国内版。",
      highlight: "【2026-10-29 日本国内の正式サービス開始を延期、新日程は未定】ガンホーが『ラグナロク：アドベンチャーズ』の日本国内サービス開始を延期すると発表した。当初は 2026-11-04 開始の予定だったが、システム全体の安全性を確保するための作業調整が必要として、新しい開始日は未定とされた。今回の変更は日本国内の正式サービスのみに影響し、公式からは日程が固まり次第あらためて告知するとしている。　シリーズ本流は横画面の重厚な MMORPG だが、本作は縦画面・片手操作のオートバトルに放置育成を組み合わせ、ライト層向けの「RO の入り口」として位置づけられている。",
      mobile: {
        status: "配信延期（2026-11-04 の開始予定を延期、新日程未定）",
        os: ["iOS", "Android"],
        monetization: "基本無料（一部アイテム課金あり）",
        preReg: { open: true, since: "2026-08-13 〜 正式サービス開始前まで", reward: "登録者全員に「正式サービス記念の称号」「4 時間分 Base 経験値」などのアイテムを正式サービス開始時に付与。PV 公開（09-09）に合わせ「ゆめかわポリンヘアのレシピ」を追加。開始日決定（10-21）に伴い第 3 弾特典として「ポリンサングラスのレシピ」等を追加" },
        developer: "ガンホー・オンライン・エンターテイメント（日本国内のサービス提供。開発体制は公表されていない）",
        publisher: "ガンホー・オンライン・エンターテイメント株式会社",
        region: "日本（国内版。海外では『Ragnarok Idle Adventure Plus』等の名称で先行配信）",
        distribution: "App Store / Google Play（日本国内）",
        payment: [],
        ipSource: "『ラグナロクオンライン』シリーズ（原作 IP は韓国 Gravity Co., Ltd.）。ガンホーは日本国内でのサービス提供を担当し、本作はシリーズの世界観をベースにした縦画面オートバトル RPG",
        series: "『ラグナロクオンライン』はガンホーが日本国内で長期運営してきた MMORPG で、多数の派生作を持つ。本作は 2026-08-13 に日本国内配信が決まった新規ラインで、海外版の国内展開にあたる",
        features: [
          "縦画面・片手操作のオートバトルで、移動中や休憩中でも進行できる設計",
          "ゲームを起動していない間もキャラクターがアイテムを収集する放置育成システム",
          "多彩な職業と転職システムによる自由度の高い育成。シリーズのポップなキャラクター表現を踏襲する",
          "異なる職業を持つ 5 人の仲間 NPC が同行し、役割とスキルの組み合わせでチームを編成する",
          "ボスが待つダンジョン、アリーナ、ギルドコンテンツに加え、マイタウンの発展・釣り・ペット育成・衣装コーディネートといった生活要素を用意"
        ],
        synopsis: "『ラグナロクオンライン』の世界観をベースに、より手軽に冒険とキャラクター育成を楽しめるよう設計されたオートバトル RPG。プレイヤーは自分のキャラクターを育てながら、個性の異なる仲間たちとチームを組み、強大なボスが待ち受けるダンジョンへ挑む。バトルに疲れたらマイタウンを発展させたり、釣りで一休みしたりと、自由な過ごし方ができる。",
        cast: "公式発表なし"
      },
      news: [
        { source: "4Gamer.net（日本国内サービス開始の延期を報道）", url: "https://www.4gamer.net/games/033/G103301/20261029031/" },
        { source: "ガンホー公式ニュースリリース（日本国内でのサービス提供決定・事前登録開始）", url: "https://www.gungho.co.jp/jp/news/ccjg5s0000000112.html" },
        { source: "AppBank（日本国内配信決定と事前登録開始、作品概要）", url: "https://www.appbank.net/2026/08/14/game/3077916.php" },
        { source: "ゲームウィズ（事前登録の開始日・特典とゲームシステムの整理）", url: "https://gamewith.jp/gamedb/18047/articles/61864" }
      ],
      videos: [
        { label: "公式サイト（新 PV と事前登録導線）", platform: "官方站", url: "https://ragnarokadv.gungho.jp/" },
        { label: "事前登録特設ページ（PV 公開記念キャンペーン告知）", platform: "官方站", url: "https://ragnarokadv.gungho.jp/pre/" }
      ],
      hype: {
        score: 48,
        signals: [
          "『ラグナロクオンライン』はガンホーが日本国内で長期運営してきた MMORPG で、既存ファンへの訴求が見込める",
          "2026-08-13 の事前登録開始以降、公式 X のフォロー&リポストキャンペーンと 09-09 の PV 公開で露出を継続している",
          "海外版がすでに配信済みのタイトルの国内展開にあたるため、新規 IP としての話題性は限定的",
          "事前登録者数・配信日ともに未公表で、期待度を測る公開数値が現時点で存在しない"
        ]
      },
      tags: ["新作発表", "手游", "事前登録中", "ラグナロク", "ガンホー", "放置"]
    },
    {
      id: "dream-club-zero-r-plus",
      kv: "assets/kv/dream-club-zero-r-plus.jpg",
      kvSrc: "quest-board.jp",
      company: "D3 Publisher",
      companyJp: "株式会社ディースリー・パブリッシャー",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-20（TGS2026「ドリームクラブZERO 15th Anniversary Talk」ステージで発表）",
      capturedAt: "2026-09-22",
      title: { jp: "ドリームクラブZERO R+", cn: "梦想俱乐部 ZERO R+", en: "Dream Club ZERO R+" },
      genre: "恋愛シミュレーション（移植＋新規ホストガール追加）",
      platforms: ["未発表"],
      release: "2027年（発売予定）",
      releasePrecision: "年",
      summary: "D3 Publisher 在 TGS2026 的「ドリームクラブZERO 15th Anniversary Talk」舞台宣布，把 2011 年 Xbox 360 的《ドリームクラブZERO》移植到现行主机，名称为《ドリームクラブZERO R+》，2027 年发售。官方未说明「R+」的具体含义。本作以 2011 年版为基准，13 名接待女郎全部重新绘制，并新增 3 名由原角色设计 森澤晴行 负责的新角色。系列舞台是只有「纯洁之心」才能进入的会员制社交俱乐部，玩家平日打工攒钱、周末指名心仪的女郎，通过对话、餐饮与卡拉 OK 加深关系。支持机种与价格在发表时未公布，后续情报将通过官方 X「ドリームクラブ開店準備スタッフ」与官方门户站公开。",
      highlight: "【TGS2026 9/20】「ドリームクラブZERO 15th Anniversary Talk」ステージにて、シリーズ 15 周年を記念した『ドリームクラブZERO R+』の 2027 年発売が発表された。2011 年版をベースにホストガール全員を描き直し、森澤晴行 デザインの新ホストガール 3 名を追加する。　対応機種・価格は未公表で、タイトルの「R+」が何を指すかも説明されていない。公式 X「ドリームクラブ開店準備スタッフ」は「2027 年グランドオープン」として告知している。",
      console: {
        status: "2027 年発売予定（対応機種・価格・発売日は未発表）",
        monetization: "未発表",
        developer: "株式会社ディースリー・パブリッシャー",
        publisher: "株式会社ディースリー・パブリッシャー",
        region: "日本",
        distribution: "未発表",
        features: [
          "2011 年の Xbox 360 版『ドリームクラブZERO』をベースにした移植作で、ホストガール全員が描き直される",
          "森澤晴行 のデザインによる新ホストガール 3 名を追加（既存 13 名を合わせた構成になる）",
          "平日にアルバイトで資金を貯め、週末に指名したホストガールと過ごす「ピュアな大人の社交場」というシリーズ固有のループ",
          "会話・食事・カラオケを通じて関係を深める恋愛シミュレーション",
          "シリーズ 15 周年記念として発表され、公式 X「ドリームクラブ開店準備スタッフ」が「2027 年グランドオープン」として告知している"
        ],
        synopsis: "「夢の国」にある、ピュアな心を持つ者だけが入れる会員制社交クラブが舞台。プレイヤーは平日にアルバイトをして資金を貯め、週末に店を訪れて指名したホストガールと過ごす。会話や食事、カラオケなどで関係を深めていくのが基本の遊び方で、原典は初代『ドリームクラブ』の 5 か月前を描く前日譚にあたる。",
        ipSource: "『ドリームクラブ』シリーズ（株式会社ディースリー・パブリッシャー）。原典は 2011 年発売の Xbox 360 用『ドリームクラブZERO』で、同年 11 月に PS Vita 版『ドリームクラブZERO Portable』、2013 年 1 月に PS3 版『ドリームクラブZERO Special Edipyon!』が展開された",
        series: "『ドリームクラブ』シリーズは 2009 年の第 1 作に始まり、『ドリームクラブZERO』『ドリームクラブ Complete Edipyon!』『ドリームクラブ Gogo.』などの派生作と多数の楽曲・CD 展開を持つ。2026 年で『ZERO』が 15 周年にあたり、その記念ステージで本作が発表された",
        cast: "公式発表なし（新ホストガール 3 名のキャストは未公表）"
      },
      news: [
        { source: "Final Weapon（TGS2026 での発表内容と 2027 年発売）", url: "https://finalweapon.net/2026/09/20/dream-club-zero-r-announced-launches-in-2027-in-japan" },
        { source: "Quest Board.JP（15 周年ステージでの発表経緯と作品概要）", url: "https://quest-board.jp/en/quests/buzz-leak-2026-09-20-leak-1-20260920" }
      ],
      videos: [
        { label: "発表を報じた媒体記事（ステージ発表の内容と新ホストガール追加の整理）", platform: "媒体", url: "https://finalweapon.net/2026/09/20/dream-club-zero-r-announced-launches-in-2027-in-japan" },
        { label: "発表経緯とシリーズ概要の整理記事", platform: "媒体", url: "https://quest-board.jp/en/quests/buzz-leak-2026-09-20-leak-1-20260920" }
      ],
      hype: {
        score: 55,
        signals: [
          "『ドリームクラブ』シリーズは 2009 年から続く老舗で、15 年ぶりの新規発表として旧ファンの反応が大きい",
          "2011 年版の移植をベースに全ホストガールを描き直し、新キャラクター 3 名を追加する構成が公表されている",
          "TGS2026 の 15 周年トークステージで発表され、複数の国内ゲームメディアが一斉に報じた",
          "一方で対応機種・価格・発売日がすべて未公表で、発売は 2027 年と幅のある告知にとどまる"
        ]
      },
      tags: ["新作発表", "主机", "恋愛シミュレーション", "移植", "D3P", "TGS2026"]
    },
    {
      id: "edf-6-2-invaders-from-another-world",
      kv: "assets/kv/edf-6-2-invaders-from-another-world.jpg",
      kvSrc: "公式サイト",
      company: "D3 Publisher",
      companyJp: "株式会社ディースリー・パブリッシャー（開発：SANDLOT）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 の D3P ステージ配信で発売日 2027-03-18 を発表）",
      capturedAt: "2026-09-22",
      title: { jp: "地球防衛軍6.2 INVADERS FROM ANOTHER WORLD", cn: "地球防卫军 6.2 异界侵略者", en: "Earth Defense Force 6.2: Invaders from Another World" },
      genre: "3Dアクションシューティング",
      platforms: ["PlayStation 5"],
      release: "2027-03-18",
      releasePrecision: "日",
      summary: "D3 Publisher 与 SANDLOT 的《地球防卫军》系列新作。2026 年 8 月 25 日首次公开，9 月 17 日 TGS2026 的 D3P 舞台直播中确定 2027 年 3 月 18 日发售，平台为 PS5。本作以 2022 年的《地球防卫军 6》为基础重制，最大敌量提升至 2 倍、超过半数既有任务重做，原本只出现在追加任务里的敌人进入主线战役，并加入以弹药／弹匣／瞄准镜／枪管／下挂为主的武器自定义。普通版 7,700 日元、数字豪华版 9,900 日元，2026 年 9 月 18 日 0:00 开放预约，PS Plus 会员享 9 折，持有《EDF5》或《EDF6》的玩家可以 8 折购入豪华版。同场直播还公布《地球防卫军5 for Nintendo Switch 2》（2026-10-08）与《地球防卫军6 for Nintendo Switch 2》（2027-01-28）。TGS2026 展位（Hall5 05-C03）设置了 PS5 试玩区。",
      highlight: "【TGS2026 9/17】D3P ステージ配信で PS5『地球防衛軍6.2 INVADERS FROM ANOTHER WORLD』の発売日が 2027-03-18 に決定した。最大敵数は『地球防衛軍6』の 2 倍、既存ミッションの半数以上を作り直し、武器カスタマイズ（弾薬・マガジン・サイト・バレル・アンダーバレル）を追加する。　同時に『地球防衛軍5 for Nintendo Switch 2』（2026-10-08）と『地球防衛軍6 for Nintendo Switch 2』（2027-01-28）も発表され、シリーズは現行機へ一斉に移行する。",
      console: {
        status: "2027-03-18 発売予定（予約受付中）",
        os: ["PlayStation 5"],
        monetization: "パッケージ版 通常版 7,700 円／デジタルデラックス版 9,900 円（税込）。PS Plus 会員は予約期間中 10%OFF、『地球防衛軍5』『地球防衛軍6』の PS4／PS5 版所有者はデジタルデラックス版を 20%OFF で予約可能",
        developer: "SANDLOT",
        publisher: "株式会社ディースリー・パブリッシャー",
        region: "日本",
        distribution: "PlayStation Store（パッケージ版あり）",
        stores: ["PlayStation Store"],
        preOrder: { open: true, since: "2026-09-18 0:00 より受付開始", reward: "PS Plus 会員の 10%OFF と、『EDF5』『EDF6』所有者向けデジタルデラックス版 20%OFF が予約期間中の特典。特典アイテムの同梱は公表されていない" },
        features: [
          "2022 年の『地球防衛軍6』をベースにした PS5 向けリメイク的作品。最大敵数は原作の 2 倍に引き上げられる",
          "既存ミッションの半数以上を刷新し、完全新規ミッションも追加。シリーズ最大の物量感を掲げる",
          "追加ミッション限定だった敵が本編キャンペーンにも出現するようになる",
          "弾薬・マガジン・サイト・バレル・アンダーバレルといったパーツ単位の武器カスタマイズを新規に導入",
          "レンジャーや飛行部隊ウィングダイバーを含む 4 兵科を継承し、オンライン協力プレイは最大 4 人"
        ],
        synopsis: "異星からの侵略者と戦う地球防衛軍の隊員となり、市街地や山間部に押し寄せる巨大生物と機械兵器の大群を迎え撃つ 3D アクションシューティング。シリーズの主題は「圧倒的な物量の敵をどう捌くか」で、本作はその物量をシリーズ最大規模まで引き上げたうえで、武器のカスタマイズ性を大きく広げている。",
        ipSource: "『地球防衛軍』シリーズ（ディースリー・パブリッシャー／開発 SANDLOT）。シリーズは同社の廉価ソフトレーベル「SIMPLE2000 シリーズ」から独立したフランチャイズで、原典は 2003 年の『THE 地球防衛軍』",
        series: "『地球防衛軍6』は 2022 年発売で、2026 年 4 月時点でプレイヤー数 100 万人を突破している。Switch 2 向けには『地球防衛軍5 for Nintendo Switch 2』が 2026-10-08、『地球防衛軍6 for Nintendo Switch 2』が 2027-01-28 に発売予定で、本作と合わせてシリーズが現行機へ移行する",
        cast: "公式発表なし"
      },
      news: [
        { source: "巴哈姆特 GNN（TGS2026 展出情報と発売日・価格・開発／発行体制）", url: "https://gnn.gamer.com.tw/detail.php?sn=311875" },
        { source: "Yomimono（TGS2026 ステージでの発売日発表と追加要素の整理）", url: "http://yomimono.id/earth-defense-force-6-switch-2-version-lands-january-28-2027" },
        { source: "AppBank（D3P の TGS2026 出展詳細：試遊とステージ日程）", url: "https://www.appbank.net/2026/09/14/game/3102816.php" }
      ],
      videos: [
        { label: "公式サイト（PV と製品情報）", platform: "官方站", url: "https://www.d3p.co.jp/edf6.2/" },
        { label: "TGS2026 ステージ内容を整理した報道（発表映像の記述を含む）", platform: "媒体", url: "https://gnn.gamer.com.tw/detail.php?sn=311875" }
      ],
      hype: {
        score: 66,
        signals: [
          "『地球防衛軍6』は 2026 年 4 月時点でプレイヤー 100 万人を超えており、シリーズの稼働母数が大きい",
          "最大敵数の 2 倍化と半数以上のミッション刷新という、移植作としては異例に踏み込んだ内容が発表されている",
          "TGS2026 の D3P ブースで PS5 試遊を実施し、09-19 には試遊券の配布が午前中に終了するなど会場の需要が高かった",
          "武器カスタマイズの導入でビルドの幅が広がる一方、対応機種が PS5 のみに限定される点が話題を分ける可能性がある"
        ]
      },
      tags: ["新作発表", "主机", "シューティング", "D3P", "PS5", "TGS2026"]
    },
    {
      id: "sentimental-graffiti-remake",
      kv: "assets/kv/sentimental-graffiti-remake.jpg",
      kvSrc: "quest-board.jp",
      company: "ENTERGRAM",
      companyJp: "株式会社エンターグラム",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-26（発売日 2027-03-25 決定・オープニングムービー解禁）",
      capturedAt: "2026-11-27",
      title: { jp: "センチメンタルグラフティ リメイク", cn: "青涩宝贝 Remake", en: "Sentimental Graffiti Remake" },
      genre: "恋愛シミュレーション（リメイク）",
      platforms: ["PlayStation 5", "Nintendo Switch"],
      release: "2027-03-25（PS5／Nintendo Switch。通常版パッケージ 9,878 円／ダウンロード版 8,980 円／完全生産限定版 29,700 円）",
      releasePrecision: "日",
      summary: "ENTERGRAM 于 2026-06-28 公布把 1998 年 Sega Saturn 的恋爱模拟《センチメンタルグラフティ》重制，登陆 PS5／Switch。重制在保留原版剧情与角色设定的前提下，把画面与操作优化到现代冒险游戏的水准，主视觉由原插画师 甲斐智久 新绘。2026-09-19 TGS2026 舞台上公开 6 名女主角的声优（公开试镜应募 1,864 件）与主题歌 SHAZNA《Melty Love -30th Anniversary ver.-》。2026-11-26 进一步确定 2027-03-25 发售，并解禁使用该曲的开场动画；通常版包装 9,878 円、下载版 8,980 円，附赠 甲斐智久 新绘挂轴与视觉设定集的完全生产限定版为 29,700 円。",
      highlight: "【11-26 発売日 2027-03-25 決定】エンターグラムが『センチメンタルグラフティ リメイク』の発売日を 2027-03-25 に決定し、SHAZNA「Melty Love -30th Anniversary ver.-」を使ったオープニングムービーを解禁した。通常版パッケージ 9,878 円／ダウンロード版 8,980 円、甲斐智久 描き下ろしタペストリーとビジュアルファンブックを同梱する完全生産限定版は 29,700 円。　1998 年のセガサターン用恋愛シミュレーションのリメイクで、ヒロイン 6 名の声優は公開オーディション（応募 1,864 件）で選出。TGS2026 で声優と主題歌が発表されてから約 2 か月で発売日と価格が揃った。",
      console: {
        status: "2027-03-25 発売予定（PS5／Nintendo Switch）",
        monetization: "通常版（パッケージ）9,878 円／ダウンロード版 8,980 円／完全生産限定版 29,700 円（税込）",
        developer: "株式会社エンターグラム",
        publisher: "株式会社エンターグラム",
        region: "日本",
        distribution: "パッケージ版・ダウンロード版",
        os: ["PlayStation 5", "Nintendo Switch"],
        stores: ["PlayStation Store", "Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "1998 年のセガサターン用恋愛シミュレーションを現行機向けにリメイクする企画",
          "オリジナルを尊重しつつ、グラフィックと操作性を現代のアドベンチャーゲームとして最適化する方針",
          "キービジュアルは原画を手がけた 甲斐智久 による描き下ろし。完全生産限定版には描き下ろしタペストリーとビジュアルファンブックを同梱",
          "ヒロイン 6 名の声優を公開オーディションで選出（応募総数 1,864 件、2026-06-28 に実施を告知）",
          "主題歌は SHAZNA「Melty Love -30th Anniversary ver.-」。この曲を使ったオープニングムービーが 2026-11-26 に解禁された"
        ],
        synopsis: "プレイヤーは転校を繰り返してきた主人公 田中大介 となり、中学時代に各地で出会った少女たちとの関係を、手紙と直接の再会を通じてたどっていく。物語の出発点は「会いたい」とだけ書かれた一通の手紙で、その差出人を探す旅が各ヒロインとの個別の物語へ分岐していく。",
        ipSource: "『センチメンタルグラフティ』（1998-01-22 発売のセガサターン用ソフト）。リメイクの開発・発売は 株式会社エンターグラム、キービジュアルは原画の 甲斐智久 が担当",
        series: "『センチメンタルグラフティ』はセガサターン版の後、PC（1998-10-30）、PlayStation（2001-03-29）、PlayStation Portable／PlayStation 3（2010-02-10）へ展開し、アニメ化やラジオドラマも制作された。中国語圏での旧題は『青澀寶貝／青涩宝贝』",
        cast: "ヒロイン 6 名の声優が公開オーディションで決定（応募総数 1,864 件）。主題歌は SHAZNA が担当"
      },
      news: [
        { source: "4Gamer（2026-11-26 発売日 2027-03-25 決定・価格と完全生産限定版・オープニングムービー解禁）", url: "https://www.4gamer.net/games/021/G102118/20261126043/" },
        { source: "Quest Board.JP（TGS2026 ステージでのヒロイン声優 6 名の発表・公開オーディションの応募総数・主題歌）", url: "https://quest-board.jp/en/quests/buzz-yahoo-20260920" },
        { source: "『センチメンタルグラフティ リメイク』公式サイト（エンターグラム）", url: "https://www.entergram.co.jp/senti-re/" }
      ],
      videos: [
        { label: "4Gamer 記事（オープニングムービーを掲載）", platform: "媒体", url: "https://www.4gamer.net/games/021/G102118/20261126043/" },
        { label: "『センチメンタルグラフティ リメイク』公式サイト（映像・特典情報）", platform: "官方站", url: "https://www.entergram.co.jp/senti-re/" }
      ],
      hype: {
        score: 62,
        signals: [
          "1998 年のセガサターン用恋愛シミュレーションという知名度のある旧作のリメイクで、発表直後に Yahoo! JAPAN のリアルタイム検索で名前がトレンド入りした",
          "発売日 2027-03-25 と価格 3 形態が確定し、予約導線が開いた",
          "ヒロイン 6 名の声優を公開オーディションで選ぶ形式に 1,864 件の応募が集まり、新規層の関与が見込める",
          "主題歌 SHAZNA「Melty Love」30 周年アレンジ版のオープニングムービーを解禁し、音楽面からの露出も用意されている"
        ]
      },
      tags: ["主机", "リメイク", "恋愛シミュレーション", "エンターグラム", "TGS2026"]
    },
    {
      id: "azure-memoria",
      kv: "assets/kv/azure-memoria.jpg",
      kvSrc: "公式サイト",
      company: "ENTERGRAM",
      companyJp: "株式会社エンターグラム（主演・監修：VTuber 本阿弥あずさ／すぺしゃりて）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-15（制作決定とティザーサイトを公開）",
      capturedAt: "2026-09-22",
      title: { jp: "あじゅ〜るメモリア", cn: "Azure Memoria", en: "Azure Memoria" },
      genre: "ビジュアルノベル（ジャンルの詳細は未発表）",
      platforms: ["未発表"],
      release: "未定（制作決定のみ発表）",
      releasePrecision: "未定",
      summary: "ENTERGRAM 于 2026 年 9 月 15 日公布由 VTuber 本阿弥あずさ（すぺしゃりて 所属）主演并亲自监修的家用游戏《あじゅ〜るメモリア》，同时开设 teaser 网站。主视觉由负责 本阿弥あずさ 角色设计的插画师 りいちゅ 绘制，权利表记为「©Specialite ©ENTERGRAM」。类型、对应机种、发售日与价格均未公布。这是 ENTERGRAM 继 2022 年《AQUARIUM.》（主演・制作：湊あくあ）、2025 年《おかゆにゅ～～む！》（主演・監修：猫又おかゆ）以及 2026 年 11 月 26 日的《きみいろパトラIF》（企画・主演：周央サンゴ）之后的第四款 VTuber 主演作品，延续「艺人与厂商共同参与制作」的形式。作品在 TGS2026 的 ENTERGRAM 展位（HALL3 03-N05）出展，现场免费发放主视觉透明文件夹。",
      highlight: "【2026-09-15 制作決定】エンターグラムが、VTuber 本阿弥あずさ（すぺしゃりて）が主演と監修を務めるコンシューマーゲーム『あじゅ〜るメモリア』の制作を発表し、ティザーサイトを公開した。キービジュアルは 本阿弥あずさ のキャラクターデザインを手がけた りいちゅ が担当する。　ジャンル・対応機種・発売日・価格はいずれも未公表。TGS2026 のエンターグラム ブース（HALL3 03-N05）ではキービジュアルのクリアファイルが無料配布された。",
      console: {
        status: "制作決定（ジャンル・対応機種・発売日・価格は未発表）",
        monetization: "未発表",
        developer: "株式会社エンターグラム",
        publisher: "株式会社エンターグラム",
        region: "未発表",
        distribution: "未発表",
        features: [
          "VTuber 本阿弥あずさ が主演と監修の両方を務めるコンシューマー向けタイトル",
          "キービジュアルは 本阿弥あずさ のキャラクターデザインを担当した りいちゅ の描き下ろし",
          "権利表記は「©Specialite ©ENTERGRAM」で、所属事務所すぺしゃりて（REALITY Studios 運営）が関与する",
          "TGS2026 のエンターグラム ブース（HALL3 03-N05）に出展し、キービジュアルのクリアファイルを無料配布"
        ],
        synopsis: "物語やゲーム内容は未公表。エンターグラムは本阿弥あずさ の起用にあたり、これまでの同系譜の作品と同様に、タレント本人が制作に参画する形式を採っている。",
        ipSource: "オリジナル企画（VTuber 本阿弥あずさ 主演・監修。所属は すぺしゃりて／REALITY Studios）",
        series: "エンターグラムの VTuber 主演コンシューマーゲーム系譜の第 4 弾。第 1 弾『AQUARIUM.』（2022 年、主演・制作：湊あくあ）、第 2 弾『おかゆにゅ～～む！』（2025 年、主演・監修：猫又おかゆ）、第 3 弾『きみいろパトラIF』（2026-11-26 発売予定、企画・主演：周央サンゴ）に続く",
        cast: "本阿弥あずさ（出演・監修。その他のキャストは未発表）"
      },
      news: [
        { source: "Final Weapon（制作決定の発表とティザー映像・主演タレント）", url: "https://finalweapon.net/2026/09/16/azure-memoria-game-starring-vtuber-azusa-honami-announced" },
        { source: "Yomimono（ティザーサイト公開・りいちゅ のキービジュアル・TGS2026 出展の整理）", url: "https://www.yomimono.id/azusa-honami-to-star-in-and-supervise-game-azure-memoria" }
      ],
      videos: [
        { label: "発表ティザー（本阿弥あずさ の投稿に添付されたティザー映像を掲載した記事）", platform: "媒体", url: "https://finalweapon.net/2026/09/16/azure-memoria-game-starring-vtuber-azusa-honami-announced" },
        { label: "キービジュアルと出展内容の整理記事", platform: "媒体", url: "https://www.yomimono.id/azusa-honami-to-star-in-and-supervise-game-azure-memoria" }
      ],
      hype: {
        score: 45,
        signals: [
          "主演の 本阿弥あずさ は 2024 年 1 月デビューのすぺしゃりて 1 期生で、ゲーム配信を軸に活動しており相性が良い",
          "キービジュアルを担当する りいちゅ は本人のキャラクターデザイン元絵を手がけたイラストレーターで、ファンへの訴求が直接的に働く",
          "エンターグラムの VTuber 主演シリーズは 4 作目で、形式としての再現性が確認されている",
          "発表時点で主演・監修・イラストレーター以外の情報が一切なく、内容の評価材料が存在しない"
        ]
      },
      tags: ["新作発表", "主机", "ビジュアルノベル", "VTuber", "エンターグラム"]
    },
    {
      id: "gachi-koi-kangoku-melty-holic",
      kv: "assets/kv/gachi-koi-kangoku-melty-holic.jpg",
      kvSrc: "automaton-media.com",
      company: "SERIALGAMES",
      companyJp: "株式会社シリアルゲームズ（SERIALGAMES Inc.／東京都台東区）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-09-17（TGS2026 で初のプレイアブル出展。Steam ストアページは 2026-09-03 に公開済み）",
      capturedAt: "2026-09-23",
      title: {
        jp: "ガチ恋監禁♡めるてぃほりっく",
        cn: "真爱监禁♡融化中毒",
        en: "CAPTIVE LOVE♡MELTY HOLIC"
      },
      genre: "脱出サスペンス × 横スクロール探索アドベンチャー（ポイント＆クリック）",
      platforms: ["PC（Steam）"],
      release: "2027年（予定。時期・価格は未発表）",
      releasePrecision: "年",
      summary: "由位于东京都台东区的 SERIALGAMES 自主开发并发行的脱出悬疑×横版探索冒险游戏。主角是地下男性偶像组合的成员 ルイト（犬渊ルイト），被囚禁在陌生的废弃大楼里——抓走他的人正是他自己的狂热粉丝。玩家要在散落着「推活」残骸（与御宅族拍的拍立得、生日活动海报、碎裂的亚克力立牌）的大楼里探索：一边躲避手持钉棒的追迹者 ルナ（一名哭喊着「ずっと信じてきたのに」的长发优雅女子），一边用场景道具解除陷阱推进。躲进储物柜或物体背后只有在距离足够拉开时才有效，游戏不预先提示追迹者位置，被抓到即结束本轮。像素画风、横版配合点击式操作、多重结局，单周目约 5〜10 小时，字幕支持日／英／简中／繁中／韩。作品于 TGS2025 首次公开，2026-09-03 开设 Steam 商店页，TGS2026 首次提供可玩试玩（收录序章与第 1 章部分），预定 2027 年发售。",
      highlight: "【TGS2026 9/17】SERIALGAMES 展台（9 号馆 09-C60）で初のプレイアブル出展。試遊版は序章と第 1 章の一部を収録し、追手ルナ の「ずっと信じてきたのに」「今でもルイトは私の一番」といった叫びが画面を埋める。ロッカーや物陰への潜伏は距離が十分に離れていないと通用せず、追手の位置は事前に知らされない。　作品は TGS2025 で初公開、Steam ストアページは 2026-09-03 に開設済み。「アイドル×ファン」の関係そのものを恐怖の源に据えた切り口が、アニメ・サブカル系メディアで取り上げられている。",
      console: {
        status: "2027年発売予定（時期・価格は未発表）",
        os: ["Windows（Steam）"],
        monetization: "買い切り（価格未発表）",
        developer: "株式会社シリアルゲームズ（SERIALGAMES Inc.／東京都台東区）",
        publisher: "株式会社シリアルゲームズ",
        region: "日本（Steam にて世界配信。日本語・英語・簡体字・繁体字・韓国語の字幕に対応）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "地下アイドルを主人公にした脱出サスペンス。追手が「かつての熱心なファン」という設定で、恐怖の源をアイドルとファンの関係そのものに置いている",
          "横スクロールの探索にポイント＆クリックの操作を組み合わせ、危険な仕掛けの解除とアイテム収集で館内を進む",
          "物陰やロッカーに隠れて追手をやり過ごす。ただし距離が十分に離れていないと隠れきれず、追手の居場所は事前に知らされない",
          "ピクセルアートで描かれたキャラクターと、チェキやフェスグッズなど「推し活の残骸」が散らばる廃ビルの美術",
          "マルチエンドを採用。プレイ時間は約 5〜10 時間と Steam ストアページに記載されている"
        ],
        synopsis: "人気の地下アイドル ルイト は、見知らぬ廃ビルに拉致・監禁されてしまう。行く手を阻む仕掛けと罠、そして容赦なく追いかけてくる熱狂的なファンたち。走って逃げ、必要なときは身を隠し、集めたアイテムで謎を解きながら、狂気の館からの脱出を目指す。",
        ipSource: "完全新作（オリジナル IP）",
        series: "SERIALGAMES は 2000 年設立、東京都台東区に本社を置く日本のゲーム開発・発行会社。スマートフォン向けタイトルのサーバープログラム開発などで実績を持つ。本作は自社発行のオリジナル企画で、企画・監督は 2025 年の初公開時から 星宮和子、キャラクター原画は 宇田川歌子 が担当する",
        cast: "公式発表なし（担当声優は未公表）"
      },
      news: [
        { source: "Automaton（開発・発行とも国内スタジオ SERIALGAMES・病みファン 3 名の設定）", url: "https://automaton-media.com/en/news/escape-game-captive-love%e2%99%a1melty-holic-follows-an-underground-male-idol-running-from-yandere-fangirls/" },
        { source: "Yomimono（4Gamer.net 出典・TGS2026 試遊版の内容と追手ルナの描写）", url: "http://yomimono.id/gachi-koi-kangoku-melty-holic-blends-escape-adventure-with-underground-idol-horror" },
        { source: "RYGAMES Newsroom（Steam ストアページ公開・TGS2026 出展の整理。PR TIMES 出典）", url: "https://rygames.store/en/captive-love-melty-holic-steam-page-tgs-2026" },
        { source: "Steam ストアページ（ウィッシュリスト受付中・2027 年配信予定）", url: "https://store.steampowered.com/app/4996980/" }
      ],
      videos: [
        { label: "TGS2026 試遊版の内容（4Gamer.net 出典のレポート）", platform: "媒体", url: "http://yomimono.id/gachi-koi-kangoku-melty-holic-blends-escape-adventure-with-underground-idol-horror" },
        { label: "Steam ストアページ（ウィッシュリスト受付中）", platform: "Steam", url: "https://store.steampowered.com/app/4996980/" }
      ],
      hype: {
        score: 40,
        signals: [
          "TGS2025 で初公開され、TGS2026 で初のプレイアブル出展に至った国内インディーの企画",
          "「アイドル×病みファン」という題材のネタ性が高く、アニメ・サブカル系の海外メディアでも記事化されている",
          "開発・発行とも国内の小規模スタジオで、価格・発売時期・対応機種の詳細は未発表のため数値シグナルは存在しない"
        ]
      },
      tags: ["PC", "アドベンチャー", "ホラー", "インディー", "TGS2026"]
    },
    {
      id: "kitsune-to-kaeru-no-tabi",
      kv: "assets/kv/kitsune-to-kaeru-no-tabi.jpg",
      kvSrc: "ストアページ",
      company: "room6",
      companyJp: "株式会社room6（京都）／ yokaze",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-17（TGS2026 の room6 ブースで、序章を追加した試遊版を出展）",
      capturedAt: "2026-09-23",
      title: {
        jp: "狐ト蛙ノ旅 アダシノ島のコトロ鬼",
        cn: "狐与蛙之旅（Kitsune: The Journey of Adashino）",
        en: "Kitsune: The Journey of Adashino"
      },
      genre: "見下ろし型 3D 探索アクションアドベンチャー（和風ダークファンタジー）",
      platforms: ["Nintendo Switch", "PC（Steam）"],
      release: "2026年第4四半期（PC／Mac。Nintendo Switch 版は 2027 年前半の予定）",
      releasePrecision: "季",
      summary: "由插画师 リアス（RIAS）的个人企划发展而来、room6 与 yokaze 发行的和风 3D 探索动作冒险游戏。舞台是被黑暗笼罩、却浮着无数灯火的孤岛「アダシノ島」：狐狸少女与青蛙同伴在岛上迷路，一边与居民对话揭开岛屿秘密、一边躲避恶鬼的追逐寻找归途。核心机制是「光」——狐狸少女点亮的光可让恶鬼暂时停下脚步（有次数限制，可借由点亮祠堂补充），也能照亮看不见的路、向居民打听情报；把收集来的光堆叠起来便凝成「無明の塔」，让化野岛越发妖异。作品于 2022 年 6 月 Summer Game Fest 的 Day of the Devs 环节公布（Switch 与 Steam 双平台），Steam 商店页与免费 Demo 随后开放，Steam 页标注发售窗口为 2026 年第 4 季度。2026 年 TGS 的 room6 展台提供了追加「序章」的新试玩版。",
      highlight: "【TGS2026 9/17】room6 展台で、序章を追加した試遊版を出展。序章は島ではなく狐少女の部屋から始まり、ブラウン管テレビと黒いダイヤル式電話、滞納した電気代、扉を叩く音と停電、コンビニでの支払い、隣の神社の賽銭回収、提灯型の付喪神による神社の持ち去り、穴と暗渠と係留船を経てアダシノ島へ至る流れが収録される。　作品は 2022 年 6 月の Summer Game Fest「Day of the Devs」で Switch／Steam 向けとして初公開され、企画から約 10 年をかけて制作が続く個人開発作。序章が加わったことは、開幕部分を磨ける完成度に達したことを示す。",
      console: {
        status: "2026年第4四半期 発売予定（PC／Mac）。Nintendo Switch 版は 2027 年前半の予定",
        os: ["Nintendo Switch", "Windows／macOS（Steam）"],
        monetization: "買い切り（価格未発表。Steam では無料デモを配信中）",
        developer: "リアス（Rias・個人開発）",
        publisher: "株式会社room6／ yokaze",
        region: "日本（世界配信。日本語・英語・簡体字・繁体字に対応）",
        distribution: "ダウンロード版（Nintendo eShop／Steam）",
        stores: ["Nintendo eShop", "Steam"],
        features: [
          "闇に包まれた島を狐の少女と蛙が歩く、見下ろし型の 3D 探索アドベンチャー",
          "探索と「鬼ごっこ」の 2 つが軸。島の住民と会話して秘密を解き、祠堂に灯をともすと探索できる範囲が増える",
          "鬼に追われたときは、狐の少女の「光」で鬼の足を一時的に止める。光の使用には回数制限があり、祠堂で補充する",
          "光は見えない道を照らしたり、住民から情報を引き出したりするのにも使える",
          "集めた光を積み上げて築かれる「無明の塔」が、アダシノ島と物語の中心に据えられている",
          "TGS2026 の room6 ブースでは、島に至るまでの経緯を描く序章を収録した試遊版を出展"
        ],
        synopsis: "狐の少女と蛙は、闇夜に多くの灯が浮かぶ不思議な島に流れ着く。鳥居や屋台の提灯、ネオンの看板に彩られた島の影には、人ならざる存在が潜んでいる。少女が灯す光を使い、闇に潜むものの手から逃れ、物陰に隠れながら次に進むべき道を照らしていく。今宵は十五夜、夏の終わりの長い一夜の物語。",
        ipSource: "リアス（Rias）の個人企画を原作とする完全新作（オリジナル IP）",
        series: "リアス が個人で描き続けてきた画作を起点に、2022 年 6 月の Summer Game Fest「Day of the Devs」で Switch／Steam 向けとして発表された。以後、Steam ストアページと無料デモが公開され、発売は Steam 上で 2026 年第 4 四半期と表示されている",
        cast: "公式発表なし（担当声優は未公表）"
      },
      news: [
        { source: "Yomimono（4Gamer.net 出典・TGS2026 room6 ブースの序章追加試遊版）", url: "https://www.yomimono.id/kitsune-to-kaeru-no-tabi-adds-prologue-sequence-ahead-of-early-2027-release" },
        { source: "公式サイト（狐ト蛙ノ旅 アダシノ島のコトロ鬼）", url: "http://foxandfrog.net/" },
        { source: "Steam ストアページ（2026 年第 4 四半期配信予定・簡体字／繁体字対応）", url: "https://store.steampowered.com/app/2065580/Kitsune_The_Journey_of_Adashino/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラーとスクリーンショット・無料デモ配信中）", platform: "Steam", url: "https://store.steampowered.com/app/2065580/Kitsune_The_Journey_of_Adashino/" },
        { label: "公式サイト（作品紹介と映像）", platform: "官方站", url: "http://foxandfrog.net/" }
      ],
      hype: {
        score: 42,
        signals: [
          "2022 年の Summer Game Fest「Day of the Devs」での初公開以来、企画から約 10 年をかけた個人開発作として注目が続いている",
          "room6 は国内インディーを数多く手がける京都のパブリッシャーで、Steam では無料デモを配信して事前の接触を作っている",
          "TGS2026 で序章を追加した試遊版を出展し、発売前の露出を積み上げている段階で、具体的な発売日と価格は未発表"
        ]
      },
      tags: ["主机", "アドベンチャー", "インディー", "和風", "TGS2026"]
    },
    {
      id: "apothecary-diaries-false-imperial-brother",
      kv: "assets/kv/apothecary-diaries-false-imperial-brother.jpg",
      kvSrc: "quest-board.jp",
      company: "TOHO Games ／ Koei Tecmo Games",
      companyJp: "東宝株式会社（TOHO Games）／ 株式会社コーエーテクモゲームス（ブランド：ガスト）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-21（発売日 2027-03-18 決定・PV2 公開・新規オリジナルキャラ 3 名と各種システム公表）",
      capturedAt: "2026-10-21",
      title: { jp: "薬屋のひとりごと ～偽りの皇弟～", cn: "药屋少女的呢喃 ～真假皇弟～", en: "The Apothecary Diaries: The False Imperial Brother" },
      genre: "宮廷ミステリーアドベンチャー（探索・調合・推理）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PC(Steam)"],
      release: "2027-03-18（Nintendo Switch 2／Nintendo Switch／PlayStation 5／Steam）",
      releasePrecision: "日",
      summary: "东宝 TOHO Games 与 KOEI TECMO GAMES 旗下 GUST 品牌共同推出的电视动画《药屋少女的呢喃》首款家用主机游戏，2027-03-18 登陆 Switch 2／Switch／PS5／Steam，通常版 8,580 日元（含税），单机游玩。本作由原作者日向夏担任原案，写完全原创的新故事：后宫接连发生「五大谜团」、都中又流传「五重诅咒」，花街出身的药师猫猫在调查途中目击到「蒙面的皇弟」，事件最后牵出被埋葬的禁断历史。10-21 公开的 PV2 与新情报显示，除了猫猫，还能切到后宫管理者壬氏与猫「毛毛」的视角调查——壬氏可动用身份打听情报，毛毛则能取得只从屋顶视角够得到的证据。系统方面新增「人物调查录」（完成角色委托提升亲密度解锁专属短篇）、与庸医罗门一同挑战的「调药」小游戏，以及达成条件解锁插画的「达成印」。企划由东宝方面提出，制作人为东宝的大西孝幸与 GUST 品牌长细井顺三。",
      highlight: "【2026-10-21 発売日決定 2027-03-18】コーエーテクモゲームスが『薬屋のひとりごと ～偽りの皇弟～』の発売日を 2027 年 3 月 18 日（木）に決定し、通常版 8,580 円（税込）で PV2 を公開した。壬氏と猫の毛毛を操作する多角的探索、依頼達成で親密度を上げる「人物調査録」、羅門と挑む「調薬」ミニゲーム、条件達成でスチルが解放される「達成印」が新たに公表され、旅役者 冠宇・尚儀局高官 妍希・緑青館常連客 宸翰 の新規オリジナルキャラ 3 名も判明した。　東宝のゲームブランド TOHO Games とガストの共同作で、原作者 日向夏 が原案を手掛ける完全新作ストーリー。Nintendo Switch 2／Nintendo Switch／PlayStation 5／Steam の 4 機種同時展開で、価格と発売日が揃ったことで予約フェーズに入る。",
      console: {
        status: "2027-03-18 発売予定（予約受付中）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Windows (Steam)"],
        monetization: "買い切り。通常版・ダウンロード版 8,580 円（税込）。エディション構成は未公表",
        developer: "コーエーテクモゲームス（ガストブランド）",
        publisher: "コーエーテクモゲームス ／ 東宝株式会社（TOHO Games・企画製作）",
        region: "日本／世界同時（Nintendo eShop での世界展開が告知されている）",
        distribution: "パッケージ版およびダウンロード版（Nintendo eShop／PlayStation Store／Steam）",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        preOrder: "予約受付中（通常版・DL 版 8,580 円／税込。10-21 時点で販売店の予約が順次開始）",
        features: [
          "原作者 日向夏 原案の完全新作オリジナルストーリー。テレビアニメ『薬屋のひとりごと』初のコンシューマーゲーム化",
          "猫猫だけでなく後宮管理者 壬氏、猫の毛毛も操作でき、立場と視点を切り替えて証言や証拠品を集める多角的探索",
          "依頼をこなして親密度を上げる「人物調査録」、羅門と挑む「調薬」ミニゲーム、条件達成でスチルが解放される「達成印」",
          "採取した素材の種類と品質が調合の難易度と薬の効果に影響し、薬は道具・証拠・交渉材料として使える",
          "推理パートでは証拠の提示と組み合わせが求められ、誤答を重ねると「信頼度」が下がって事件が未解決に終わる可能性がある",
          "1 人プレイ専用。CERO 審査中"
        ],
        synopsis: "花街の薬師 猫猫（マオマオ）が後宮の侍女として働き始めた頃、後宮では「五つの謎」と呼ばれる怪異が相次ぎ、都では子の一族の反乱が収束した直後に「五つの呪」の噂が広がる。里帰りの途中で旅役者 冠宇（ガンユウ）と出会った猫猫は、やがて事件現場で「覆面姿の皇弟」を目撃する。壬氏（ジンシ）は関与を否定するが、覆面の皇弟を支持する謎の集団が現れ、都は混迷を極めていく。",
        ipSource: "日向夏『薬屋のひとりごと』（ヒーロー文庫／イマジカインフォス。小学館「月刊ビッグガンガン」でコミカライズ、テレビアニメは TOHO animation 製作）。本作は原作者 日向夏 が原案を担当する完全新作ストーリー",
        series: "テレビアニメは第 1 期（2023 年）／第 2 期（2025 年）が放送され、第 3 期が 2026-10-02 に放送開始、劇場版が 2026-12-11 に公開予定。家庭用ゲーム化は本作が初で、TOHO Games のコンシューマーゲーム事業参入作でもある",
        cast: "公式発表なし（猫猫・壬氏・冠宇 の 3 名のキャラクターページが公開されているが、ゲーム版の声優は未公表）"
      },
      news: [
        { source: "gamebiz（発売日 2027-03-18 決定・価格 8,580 円・PV2・新規オリジナルキャラと各種システム）", url: "https://gamebiz.jp/news/434479" },
        { source: "公式サイト（コーエーテクモゲームス『薬屋のひとりごと ～偽りの皇弟～』）", url: "https://www.gamecity.ne.jp/kusuriyanohitorigoto/jp/" },
        { source: "東宝 公式プレスリリース（TOHO Games のコンシューマーゲーム事業参入と発売時期・対応機種）", url: "https://www.toho.co.jp/en/company/2026/0910en-pr-1.pdf" },
        { source: "Nintendo News Hub（発表内容・世界同時展開・探索と推理のゲーム内容）", url: "https://www.nintendonewshub.com/news/the-apothecary-diaries-the-false-imperial-brother-announced-nintendo-insider" },
        { source: "Quest Board.JP（発表の経緯と実機映像の内容・探索と調合のシステム）", url: "https://quest-board.jp/en/quests/buzz-34657ba34bf7f9ef6eea29b0-20260918" },
        { source: "GoNintendo（開発経緯：東宝側が「猫猫のアトリエ」としてガストに持ち込んだ企画）", url: "https://gonintendo.com/contents/65295-the-apothecary-diaries-the-false-imperial-brother-was-pitched-as-atelier-maomao-to" }
      ],
      videos: [
        { label: "公式 PV 第 1 弾（コーエーテクモゲームス 公式サイトの映像ページ。PV2 も同ページで順次公開）", platform: "官方站", url: "https://www.gamecity.ne.jp/kusuriyanohitorigoto/jp/videos/" },
        { label: "PV2 と最新システムの解説（gamebiz 記事内に映像あり）", platform: "媒体", url: "https://gamebiz.jp/news/434479" },
        { label: "発表内容と実機映像の特集（花摘みの探索・薬草の見分け・証拠集め）", platform: "媒体", url: "https://quest-board.jp/en/quests/buzz-34657ba34bf7f9ef6eea29b0-20260918" }
      ],
      hype: {
        score: 66,
        signals: [
          "原作はテレビアニメ第 3 期が 2026-10-02 放送開始、劇場版が 2026-12-11 公開予定と、ゲーム発売前から IP の露出が続く",
          "IP ホルダー直営ブランド TOHO Games と『アトリエ』シリーズのガストの組み合わせで、発表直後から日英中の媒体が一斉に報じた",
          "Nintendo Direct 枠で発表され、国内の女性向け・ライト層まで届く露出枠が確保されている",
          "発売日 2027-03-18 と価格 8,580 円が確定して予約フェーズに入った。家庭用タイトルのため事前登録などの数値シグナルは存在しない"
        ]
      },
      tags: ["主机", "推理ADV", "IP改编", "コーエーテクモ", "东宝", "TOHO Games", "新作発表"]
    },
    {
      id: "gobble",
      kv: "assets/kv/gobble.jpg",
      kvSrc: "slantedgame.com",
      company: "Nippon Ichi Software",
      companyJp: "株式会社日本一ソフトウェア",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-24（日本国内で発売。Nintendo Switch 2／Nintendo Switch／PlayStation 5／Steam）",
      capturedAt: "2026-09-24",
      title: { jp: "GOBBLE（ガブル）", cn: "GOBBLE", en: "GOBBLE" },
      genre: "横スクロールアクション",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PC(Steam)"],
      release: "2026-09-24（日本。Nintendo Switch 2／Nintendo Switch／PlayStation 5／Steam）",
      releasePrecision: "已发售",
      summary: "日本一ソフトウェア自社企划的横版动作新作，2026 年 9 月 24 日在日本发售（Switch 2／Switch／PS5／Steam）。企划出自该公司内部的提案制度「Project Pitch Fest」——曾孕育《夜廻》《说谎公主与盲眼王子》的同一机制。世界观设定在传说中勇者曾消灭魔王与全部怪物的世界，农家少年 Rute 长大后又遇上怪物重现，走投无路时被一只自称最强的鸟形怪物卡麦尔（Kamael）盯上：「用我吧」。玩法核心是「捕食（Predation）」：击倒怪物后由其吞食，取得火焰、冰霜、喷射、植物等「特性」，随时切换用于战斗与解谜；捕食量会累积成生命值，另有钩爪跳跃可借藤蔓弹跳到常规跳跃到不了的位置。开发负责人与角色设计为铃木萌，音乐由高须和也与 a_hisa 负责。数字版 3,980 日元（含税）。",
      highlight: "【2026-09-24 日本国内で発売】日本一ソフトウェアの横スクロールアクション『GOBBLE（ガブル）』が、Nintendo Switch 2／Nintendo Switch／PlayStation 5／Steam 向けに本日発売された。ダウンロード版は 3,980 円（税込）。社内提案制度「Project Pitch Fest」（『夜廻』『嘘つき姫と盲目王子』を生んだ企画枠）から立ち上がった完全新作で、開発責任者・キャラクターデザインは 鈴木萌、音楽は 高須和也 と a_hisa が担当する。　倒した怪物を捕食して能力を得る「プレデーション」を軸に、カートゥーン調の作画とオノマトペ・コミック表現を組み合わせた横スクロールアクション。体験版は 2026-07-02 から Switch 2／PS5／Switch 向けに配信されていた。",
      console: {
        status: "2026-09-24 発売（発売中）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "Windows (Steam)"],
        monetization: "買い切り。ダウンロード版 3,618 円（税込 3,980 円）／パッケージ通常版 7,200 円（税込 7,920 円）。日本一ソフトウェア公式ショップ限定版（特製 BOX・サウンドトラック CD・アートブック・ラバーキーホルダー・トラベルステッカー 3 種・ゆれるアクリルスタンド・缶バッジ 2 種）は 9,000 円（税込 9,900 円）",
        developer: "日本一ソフトウェア（開発責任者・キャラクターデザイン：鈴木萌）",
        publisher: "日本一ソフトウェア",
        region: "日本（発売当初の対応言語は日本語・韓国語・中国語。北米・欧州版は 2027 年予定）",
        distribution: "パッケージ版およびダウンロード版（Nintendo eShop／PlayStation Store／Steam）。日本一ソフトウェア公式通販でも取り扱い",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        preOrder: "発売済み。店舗ごとに異なる予約特典が用意された",
        features: [
          "倒した怪物を捕食して「特性」を獲得するプレデーションが戦闘と探索の中心。フレイム／フロスト／ジェット／プラントなどを場面に応じて切り替える",
          "捕食で得た能力を使い分けて先へ進む構成に加え、蔓状のポイントに噛みついて跳ね返る「フックジャンプ」で通常のジャンプでは届かない場所へ移動できる",
          "カートゥーン調の誇張された作画と豊かな表情で、暗い世界観を軽やかに見せる演出",
          "走る・跳ぶなどの動作や環境音にオノマトペが重なるコミック風の画面演出と、要所に挿入されるコミックパネル",
          "捕食した数が「プレデーションハート」としてライフに直結し、どの怪物を捕食するかが攻略の判断になる",
          "1 人プレイ専用。対応 4 機種すべてで同時発売"
        ],
        synopsis: "昔々、悪しき魔王に率いられた怪物たちが世界を脅かしたが、ひとりの勇者が魔王を倒すと怪物はすべて消え去った――。その伝説を聞いて育った少年 ルゥト は、絶滅したはずの怪物が再び現れた世界で窮地に陥る。そこに現れた鳥のような怪物 カマエル は「俺を使え」と持ちかける。怪物を捕食してその能力を得るカマエルに振り回されながら、ルゥトは行方不明の家族を探す旅に出る。",
        ipSource: "完全新作（オリジナル IP）。既存のアニメ・漫画・小説のゲーム化ではなく、日本一ソフトウェアが新規に立ち上げた企画",
        series: "日本一ソフトウェアの社内提案制度「Project Pitch Fest」から生まれた企画で、同制度からは『夜廻』『嘘つき姫と盲目王子』などが生まれている。同社は『魔界戦記ディスガイア』『ほの暮しの庭』など RPG 中心のラインナップから、横スクロールアクションへ領域を広げる一作にあたる",
        cast: "公式発表なし（主要人物は主人公 ルゥト と怪物 カマエル の 2 名）"
      },
      news: [
        { source: "公式サイト（日本一ソフトウェア『GOBBLE』）", url: "https://nippon1.jp/consumer/gobble/" },
        { source: "公式 購入ガイド（対応機種・価格・発売日・開発責任者）", url: "https://nippon1.jp/consumer/gobble/product.html" },
        { source: "Anime News Network（2026-03-11 の「日本一ソフトウェア UNTITLED//」生放送での発表と発売日）", url: "https://moeka.animenewsnetwork.com/news/2026-03-11/nippon-ichi-software-to-debut-gobble-side-scrolling-game-on-september-24/.235178" },
        { source: "Overcentral（Project Pitch Fest からの成り立ちとプレデーションの仕組み）", url: "https://overcentral.com/en/nippon-ichi-announces-gobble-2d-action-game-with-monster-devouring-mechanics" },
        { source: "Slanted Game（仕様・価格・キャラクター・捕食システムの詳細）", url: "https://slantedgame.com/nippon-ichi-software-announces-gobble-on-ps5-switch-switch-2-pc" }
      ],
      videos: [
        { label: "公式サイト（デビュートレーラー・メイン PV を掲載）", platform: "官方站", url: "https://nippon1.jp/consumer/gobble/" },
        { label: "発表内容と実機映像の報道（捕食・フックジャンプ・オノマトペ演出）", platform: "媒体", url: "https://slantedgame.com/nippon-ichi-software-announces-gobble-on-ps5-switch-switch-2-pc" }
      ],
      hype: {
        score: 52,
        signals: [
          "体験版が 2026-07-02 から Switch 2／PS5／Switch 向けに配信され、発売前に遊べる状態が約 2 か月半続いた",
          "『魔界戦記ディスガイア』で知られる日本一ソフトウェアの完全新作で、社内提案制度から生まれた企画として国内メディアに取り上げられた",
          "発売当日の時点で日英の媒体露出は限定的で、事前登録などの数値シグナルは存在しない",
          "対応機種が Switch 2／Switch／PS5／Steam と広く、北米・欧州版は 2027 年に展開予定"
        ]
      },
      tags: ["主机", "横スクロールACT", "日本一ソフトウェア", "新作発表", "オリジナルIP", "アクション"]
    },
    {
      id: "dragon-quest-xi-s-switch-2",
      kv: "assets/kv/dragon-quest-xi-s-switch-2.jpg",
      kvSrc: "na.store.square-enix-games.com",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-24（Nintendo Switch 2 版を発売）",
      capturedAt: "2026-09-24",
      title: { jp: "ドラゴンクエストXI 過ぎ去りし時を求めて S", cn: "勇者斗恶龙XI S 寻觅逝去的时光", en: "DRAGON QUEST XI S: Echoes of an Elusive Age - Definitive Edition" },
      genre: "RPG（コマンド選択式のターン制バトル）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-09-24（Nintendo Switch 2 版）",
      releasePrecision: "已发售",
      summary: "SQUARE ENIX 把 2019 年的《勇者斗恶龙XI S 寻觅逝去的时光》移植到 Nintendo Switch 2，2026 年 9 月 24 日发售，实体版与下载版同为 5,478 日元（含税），实体版附特制外封套。Switch 2 版完整保留 S 版内容——可为各角色单独推进的追加故事、日英双语语音切换、3D／2D 模式切换、管弦乐音源——并新增「画质优先模式」与「帧数优先模式」两种显示选项，让玩家自行取舍分辨率与帧率。需注意存档不互通：Switch 版与 Switch 2 版的存档无法互相继承（官方已就更正前的错误说明致歉）。本作是系列第 11 作正统续作的加强版移植——原作 2017 年在家用主机推出，S 版为 2019 年的 Switch 加强版，这次是该加强版首次登上 Switch 2。",
      highlight: "【2026-09-24 発売】『ドラゴンクエストXI 過ぎ去りし時を求めて S』の Nintendo Switch 2 版が本日発売された。パッケージ版・ダウンロード版とも 5,478 円（税込）で、パッケージ版には特製スリーブが付属する。　収録内容は 2019 年の Nintendo Switch 版『XI S』と同一で、各キャラクターを主人公にした追加シナリオ、日英音声の切り替え、3D／2D モードの切り替え、オーケストラ音源を含む。Switch 2 版では新たに「解像度優先モード」と「パフォーマンス優先モード」が選べるようになった。なお Switch 版と Switch 2 版のセーブデータには互換性がなく、公式が訂正のうえ注意を呼びかけている。",
      console: {
        status: "2026-09-24 発売（発売中）",
        os: ["Nintendo Switch 2"],
        monetization: "買い切り。パッケージ版・ダウンロード版とも 5,478 円（税込）。パッケージ版は特製スリーブ付き",
        developer: "スクウェア・エニックス",
        publisher: "スクウェア・エニックス",
        region: "日本／北米・欧州・アジア（Nintendo Switch 2 専用ソフト。Nintendo Switch 版とは別商品）",
        distribution: "パッケージ版およびダウンロード版（Nintendo eShop）。北米・欧州・アジア版も同時展開（アジア版はゲームキーカード）",
        stores: ["Nintendo eShop"],
        preOrder: "発売済み",
        features: [
          "2019 年の Nintendo Switch 版『ドラゴンクエストXI S』の収録内容をそのまま Nintendo Switch 2 向けに移植した「Nintendo Switch 2 Edition」",
          "各キャラクターを主人公にした追加シナリオ、日英音声の切り替え、3D／2D モードの切り替え、オーケストラ音源を収録",
          "Switch 2 版では「解像度優先モード」と「パフォーマンス優先モード」の 2 種類の描画設定を新たに追加",
          "Nintendo Switch 2 専用ソフトで Nintendo Switch では動作せず、セーブデータの互換性もない",
          "初回特典としてトロダン王国セット・野ブタセット・ハッピーアドベンチャーセット（きせきのしずく 5 個・スキルのたね 5 個）を同梱"
        ],
        synopsis: "田舎町で育った青年が主人公。自分自身の出生にまつわる大きな秘密と、世界を覆う災厄の真相に迫る王道の RPG。パーティメンバーそれぞれを主人公に据えた追加シナリオや、過去作の世界をめぐる 2D モードも収録されている。",
        ipSource: "『ドラゴンクエスト』シリーズ（©ARMOR PROJECT/BIRD STUDIO/SQUARE ENIX）。本作はシリーズ第 11 作『ドラゴンクエストXI 過ぎ去りし時を求めて』の追加要素版『XI S』の移植",
        series: "『ドラゴンクエスト』シリーズ第 11 作の正統続編（2017 年発売）。2019 年に追加要素を収録した Nintendo Switch 版『XI S』が発売され、本作はその Nintendo Switch 2 版にあたる",
        cast: "公式発表なし（Nintendo Switch 版からのキャスト続投。日本語音声と英語音声を切り替え可能）"
      },
      news: [
        { source: "Nintendo eShop（Nintendo Switch 2 版 商品ページ・発売日・容量・対応言語）", url: "https://ec.nintendo.com/US/en/titles/70010000097770" },
        { source: "SQUARE ENIX ストア（商品情報・発売日・同梱内容）", url: "https://na.store.square-enix-games.com/dragon-quest_-xi_-s_-echoes-of-an-elusive-age---definitive-edition---switch-2" },
        { source: "SQUARE ENIX アジア ニュースポータル（収録内容と Switch 2 版の新モード）", url: "https://www.square-enix.com/asia/newsportal/zh-CHT/hk/dqxis" },
        { source: "媒体まとめ（今週の日本発の新作発売一覧に Switch 2 版が掲載）", url: "https://theboldnews.com/this-weeks-japanese-game-releases-silent-hill-townfall-gobble-more/" }
      ],
      videos: [
        { label: "Nintendo eShop 商品ページ（紹介映像とスクリーンショット）", platform: "商店页", url: "https://ec.nintendo.com/US/en/titles/70010000097770" },
        { label: "収録内容の報道（3D／2D 切り替え・2 つの描画モード）", platform: "媒体", url: "https://www.square-enix.com/asia/newsportal/zh-CHT/hk/dqxis" }
      ],
      hype: {
        score: 58,
        signals: [
          "『ドラゴンクエストXI』は国内でシリーズ屈指の販売規模を記録した第 11 作の正統続編で、S 版はその完全版にあたる",
          "Nintendo Switch 2 の普及初期に投入される移植作で、新規要素は描画モードの追加にとどまる",
          "発売週には『SILENT HILL: Townfall』『GOBBLE』『神貌之樹逆カバラ』など日方主導作が集中し、露出は分散している",
          "日本の新作発売一覧でも今週の主要タイトルの 1 本として扱われ、日英の媒体が発売日を報じている"
        ]
      },
      tags: ["主机", "RPG", "Square Enix", "移植", "已发售"]
    },
    {
      id: "castlevania-classic-mobile",
      kv: "assets/kv/castlevania-classic-mobile.jpg",
      kvSrc: "gamehaunt.com",
      company: "Konami Digital Entertainment",
      companyJp: "株式会社コナミデジタルエンタテインメント",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-09-25（シリーズ 40 周年企画を発表し、初代のモバイル版を期間限定で無料配信開始）",
      capturedAt: "2026-09-25",
      title: { jp: "悪魔城ドラキュラ（初代／モバイル版）", cn: "恶魔城（初代 手机版）", en: "Castlevania" },
      genre: "ゴシックホラー・アクション",
      platforms: ["iOS", "Android"],
      release: "2026-09-25（無料配信開始。取得期間は 2026-10-24 まで）",
      releasePrecision: "日",
      summary: "KONAMI 为纪念《恶魔城（悪魔城ドラキュラ）》系列 2026-09-26 迎来 40 周年，把 1986 年 FC 磁碟机版初代《Castlevania》移植到 iOS／Android，自 2026-09-25 起限时免费发放至 10-24。期间下载即可永久保留，配信期结束后将从 App Store 与 Google Play 下架，仅已获取者可继续下载游玩。该版本为直接移植，保留当年电视比例的横版画面，加入触屏虚拟控制器、离线游玩与快速存档（实机确认暂不支持外接手柄）。同日公布的一揽子周年企划还包括：PS 与 Steam 系列合集最高 80% 折扣（PS 9/23〜10/7、Steam 9/24〜10/8）、原声 9/26 起上线流媒体、初代与《月下夜想曲》两张黑胶、2027 年春在东京・伦敦・洛杉矶举办的《Castlevania 40th Anniversary An Orchestral Concert》，以及 10-15 发售的新作《Castlevania: Belmont's Curse》。",
      highlight: "【2026-09-25 初代モバイル版を無料配信開始】コナミが『悪魔城ドラキュラ』シリーズ 40 周年（2026-09-26）企画を発表し、1986 年の初代を iOS／Android 向けに移植して 9 月 25 日から 10 月 24 日まで期間限定で無料配布すると告知した。期間内に取得すれば配信終了後もプレイでき、終了後はストアから取り下げられ、取得済みのユーザーのみ再ダウンロードできる。　同時に、PlayStation は 9/23〜10/7、Steam は 9/24〜10/8 に各コレクションが最大 80% OFF、『Castlevania Black and Red』の原声が 9/26 からストリーミング配信、初代と『月下の夜想曲』のレコード盤、2027 年春の東京・ロンドン・ロサンゼルス公演『Castlevania 40th Anniversary An Orchestral Concert』、ポップアップストアなどが公表された。",
      news: [
        { source: "Shacknews（コナミ公式告知の引用つき。無料配布の期間と取得後の扱い）", url: "https://www.shacknews.com/article/150820/konami-castlevania-free-ios-android-40th-anniversary" },
        { source: "The Famicast（配信初日の実機確認。タッチ操作・セーブ仕様・外付けコントローラ非対応）", url: "https://www.thefamicast.com/2026/09/original-castlevania-free-on-mobile.html" },
        { source: "GameHaunt（40 周年企画の全体像。セール期間・コンサート・新作 Belmont's Curse）", url: "https://gamehaunt.com/castlevania-40th-anniversary-free-game-sale-and-concert" },
        { source: "LowYat.NET（モバイル版の仕様と配信終了後の扱い）", url: "https://www.lowyat.net/2026/405488/konami-castlevania-free-android-ios" },
        { source: "游民星空（中文报道：企划全貌と初代 1986-09-26 発売の整理）", url: "https://www.gamersky.com/news/202609/2217155.shtml" }
      ],
      videos: [
        { label: "40 周年記念トレーラーの掲載元（報道記事ページ）", platform: "媒体", url: "https://www.gamersky.com/news/202609/2217155.shtml" }
      ],
      hype: {
        score: 71,
        signals: [
          "シリーズ 40 周年（2026-09-26）という節目に、初代そのものをモバイルで無償配布する施策が日英中のゲーム媒体で一斉に報じられた",
          "無料配布以外にも 最大 80% OFF セール、原声の配信、レコード盤、3 都市ツアーのコンサートまで含む複合企画として告知された",
          "初代『悪魔城ドラキュラ』は 1986 年発売のシリーズ原点で、30 本以上の続編を生んだ知名度がある",
          "期間限定配布という希少性が取得を促す設計になっており、配信終了後は新規取得ができなくなる"
        ]
      },
      tags: ["手游", "IP直営", "周年企画", "クラシック", "期間限定"],
      mobile: {
        status: "サービス中（2026-09-25 より iOS／Android 向けに期間限定で無料配信。取得期間は 2026-10-24 まで）",
        os: ["iOS", "Android"],
        monetization: "無料（期間限定の無償配布。アプリ内課金・追加コンテンツはなし）",
        preReg: { open: false, since: "事前登録制度はなし（2026-09-25 からストアで直接無料配布）", reward: "該当なし（事前登録ではなく期間限定の無償配布）" },
        developer: "コナミデジタルエンタテインメント",
        publisher: "コナミデジタルエンタテインメント",
        region: "日本／世界（App Store・Google Play）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "『悪魔城ドラキュラ』（1986 年 9 月 26 日、ファミコンディスクシステムで発売）",
        series: "シリーズ 40 周年（2026-09-26）記念企画の 1 つとして、初代の移植版を期間限定で無償配布するもの",
        features: [
          "1986 年にファミコンディスクシステムで発売された初代『悪魔城ドラキュラ』の直系移植",
          "当時のテレビ比率のままの横スクロール画面と、画面外に置かれたバーチャルコントローラでの操作",
          "オフラインでのプレイに対応し、クイックセーブ（セーブステート）を 1 枠搭載",
          "配信期間内に取得すれば、期間終了後も再ダウンロードしてプレイできる",
          "外部コントローラには 2026-09-25 時点で対応していない（配信初日の実機確認による）",
          "40 周年企画として、同時に PlayStation／Steam でのシリーズセールや原声配信が告知されている"
        ],
        synopsis: "吸血鬼ドラキュラ伯爵の城に単身乗り込み、聖鞭ヴァンパイアキラーを武器に怪物たちを倒しながら奥へ進むゴシックホラーアクション。1986 年の初代はシリーズの原型を作った作品で、シモン・ベルモンドが主人公を務める。本モバイル版はその完全な移植で、当時の難易度と音楽をそのままに遊べる。",
        cast: "該当なし（1986 年当時のオリジナル版のためボイスは収録されていない）",
        caution: "本条目は作品本体が窗口内に初公開・発売されたものではなく、1986 年発売の既存作を 40 周年記念でモバイル向けに再配信したもの。このため bucket は new ではなく update としている"
      }
    },
    {
      id: "dawngazer-ignisphere",
      kv: "assets/kv/dawngazer-ignisphere.jpg",
      kvSrc: "enduins.com",
      company: "Monochrome Corp. / Good Smile Company",
      companyJp: "Monochrome Corp.（兵庫県西宮市）／ 株式会社グッドスマイルカンパニー（東京都千代田区）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-25（新規 IP「IGNISPHERE」とその第 1 弾『DAWNGAZER』を正式発表）",
      capturedAt: "2026-09-25",
      title: { jp: "DAWNGAZER", cn: "DAWNGAZER", en: "DAWNGAZER" },
      genre: "アクション RPG（新規 IP「IGNISPHERE」の第 1 弾）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "PC (Steam)"],
      release: "2028年（予定）",
      releasePrecision: "年",
      summary: "Monochrome Corp. 与 Good Smile Company 于 2026-09-25 共同发表全新 IP「IGNISPHERE」，首款作品为动作 RPG《DAWNGAZER》。总监是《圣兽之王（Unicorn Overlord）》的野间崇史，他以 Monochrome 15 周年为契机主导搭建这一由众多国家与种族交织的原创世界观，世界观本身也成为他领衔的工作室「IGNISPHERE Studio」之名。音乐由参与过《圣兽之王》《艾尔登法环》的工藤吉三作曲，主题歌演唱由曾演唱日剧《非自然死亡》主题曲的 KOCHO 担当。Good Smile Company 负责发行与周边商品化，并已宣布与 KADOKAWA 富士见奇幻文库合作推出多部轻小说。预定 2028 年登陆 Switch 2、PS5 与 PC（Steam），支持日文、英文、繁体中文与简体中文。",
      highlight: "【2026-09-25 新規 IP「IGNISPHERE」発表】Monochrome Corp. とグッドスマイルカンパニーが新規 IP「IGNISPHERE」を発表し、その第 1 弾としてアクション RPG『DAWNGAZER』の開発を開始した。監督は『ユニコーンオーバーロード』の野間崇史、音楽は同作と『ELDEN RING』に参加した工藤吉三、主題歌のボーカルは KOCHO。公式 X（@IgnisphereX）とティザー映像が同日公開され、電撃オンラインとファミ通.com に野間の単独インタビューが掲載された。　発売は 2028 年、Nintendo Switch 2・PlayStation 5・PC（Steam）で、日本語・英語・繁体字・簡体字に対応予定。ゲームに留まらず、グッドスマイルカンパニーがフィギュア等の商品化を、KADOKAWA 富士見ファンタジア文庫が複数のライトノベル企画を担当することが同時に告知されている。",
      news: [
        { source: "Enduins（両社の公式プレスリリースをベースにした発表全文。開発体制・クレジット・対応言語・商品展開）", url: "https://www.enduins.com/news/takafumi-noma-and-good-smile-company-launch-new-ip-ignisphere-exclusive-development-interview-for-new-game-dawngazer-also-published" },
        { source: "電撃オンライン（野間崇史 単独インタビュー。IGNISPHERE の成り立ちと DAWNGAZER の開発）", url: "https://dengekionline.com/article/202609/84356" },
        { source: "ファミ通.com（野間崇史 単独インタビュー）", url: "https://www.famitsu.com/article/202609/88960" },
        { source: "The Daily Game（発売年・機種・対応言語の整理）", url: "https://thedailygame.news/story/2026-09-25-unicorn-overlord-director-announces-dawngazer-action-rpg-for-ps5-switch--ab5262ee" }
      ],
      videos: [
        { label: "ティザー映像（IGNISPHERE の世界観を初公開）", platform: "公式 YouTube", url: "https://youtu.be/McpAJLJ-D6E" },
        { label: "公式 X（IGNISPHERE／@IgnisphereX。ティザー映像の公開元）", platform: "公式 X", url: "https://x.com/IgnisphereX" }
      ],
      hype: {
        score: 63,
        signals: [
          "『ユニコーンオーバーロード』監督の野間崇史が手がける完全新規 IP として、発表当日に日英中の主要ゲーム媒体が一斉に報じた",
          "音楽に工藤吉三（『ユニコーンオーバーロード』『ELDEN RING』）、主題歌ボーカルに KOCHO を起用し、ティザー映像の作りが話題の中心になった",
          "グッドスマイルカンパニー（フィギュア）と KADOKAWA 富士見ファンタジア文庫（ライトノベル）が同時に参画する、多メディア展開前提の設計",
          "発売は 2028 年で価格・ゲームプレイの詳細は未発表のため、現時点の数値シグナルは存在しない"
        ]
      },
      tags: ["新作発表", "主机", "アクションRPG", "新規IP", "Nintendo Switch 2"],
      console: {
        status: "開発中（2028 年発売予定。機種は Nintendo Switch 2／PlayStation 5／PC（Steam））",
        os: ["Nintendo Switch 2", "PlayStation 5", "PC（Steam）"],
        monetization: "未発表（買い切り想定。価格・追加課金の有無は未公表）",
        developer: "Monochrome Corp.（野間崇史が率いる IGNISPHERE Studio。兵庫県西宮市）／ 株式会社グッドスマイルカンパニー（共同開発・発行）",
        publisher: "株式会社グッドスマイルカンパニー",
        region: "日本／世界（日本語・英語・繁体字・簡体字に対応予定）",
        distribution: "パッケージ版・ダウンロード版（予定。販売店は未発表）",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        features: [
          "Monochrome Corp. とグッドスマイルカンパニーが共同で立ち上げた完全新規 IP「IGNISPHERE」の第 1 弾",
          "多数の国家と種族が織りなす独自の世界観を、クリエイター主導でゼロから構築する",
          "『ユニコーンオーバーロード』で物語・キャラクター・デザインまで関わった野間崇史が監督を担当",
          "音楽は工藤吉三（『ユニコーンオーバーロード』『ELDEN RING』）、主題歌ボーカルは KOCHO",
          "ゲームを起点に、グッドスマイルカンパニーによるフィギュア等の商品化と、KADOKAWA 富士見ファンタジア文庫でのライトノベル企画が進行中",
          "2026-09-25 に公式 X アカウントとティザー映像が同時公開され、電撃オンラインとファミ通.com に単独インタビューが掲載された"
        ],
        synopsis: "「IGNISPHERE」は、多数の国家と種族が織りなすオリジナルの広大な世界を舞台にした新規 IP。その第 1 弾となる『DAWNGAZER』はアクション RPG として開発されており、世界観の全容と物語の起点はティザー映像と単独インタビューで順次明かされていく段階にある。",
        ipSource: "完全新規 IP「IGNISPHERE」（Monochrome Corp. × グッドスマイルカンパニー）",
        series: "IGNISPHERE の第 1 弾。ゲームを起点にフィギュア・ライトノベルへ展開する多メディア企画として設計されている",
        cast: "未発表（開発中。主題歌ボーカルは KOCHO）"
      }
    },
    {
      id: "kowloons-gate-suzaku",
      kv: "assets/kv/kowloons-gate-suzaku.jpg",
      kvSrc: "news.18183.com",
      company: "JETMAN",
      companyJp: "JETMAN（開発）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-25（Nintendo Switch 版を 2026-10-29 に発売すると発表）",
      capturedAt: "2026-09-25",
      title: { jp: "KOWLOON'S GATE Suzaku", cn: "九龙风水传 朱雀", en: "KOWLOON'S GATE Suzaku" },
      genre: "ウォーキングゲーム（探索／念写）",
      platforms: ["Nintendo Switch"],
      release: "2026-10-29",
      releasePrecision: "日",
      summary: "1997 年 PlayStation 名作《九龍風水傳（KOWLOON'S GATE）》的前传，由 JETMAN 开发，预定 2026-10-29 登陆 Nintendo Switch。作品被官方定位为「究极漫步游戏」：玩家在九龙城寨迷宫般的巷弄中游荡，以从拾得的相册里找到的照片为线索，前往照片中的确切地点，通过「念写」唤回沉睡在场所中的记忆。相比原作，本作能从未出现过的视角与地点重新审视这座沉没于记忆中的城市，熟悉的面孔也会以更高清晰度现身。2026-09-25 公布最新预告片与发售日。发售元、价格与对应语言官方尚未公开。",
      highlight: "【2026-09-25 Switch 版の発売日を発表】JETMAN が『KOWLOON'S GATE Suzaku』の Nintendo Switch 版を 2026-10-29 に発売すると発表し、最新トレーラーを公開した。　1997 年の PlayStation 用『九龍風水傳（KOWLOON'S GATE）』の世界観を再構築した前日譚で、「究極の散歩ゲーム」と位置づけられる。九龍城砦の迷路のような路地を歩き、拾ったアルバムの写真を手がかりに写っている場所を探し出し、「念写」で記憶を呼び覚ますのが目的。原作では見られなかった角度や場所から街を眺められる点が謳われている。",
      news: [
        { source: "GoNintendo（Switch 版 2026-10-29 発売の発表と作品概要・トレーラー）", url: "https://gonintendo.com/contents/65404-kowloon-s-gate-suzaku-comes-to-switch-oct-29th-2026" },
        { source: "18183 游戏新闻（中文报道：前传定位・念写・发售日）", url: "https://news.18183.com/yxxw/202609/9045241.html" }
      ],
      videos: [
        { label: "最新トレーラー（GoNintendo 記事内に掲載）", platform: "媒体", url: "https://gonintendo.com/contents/65404-kowloon-s-gate-suzaku-comes-to-switch-oct-29th-2026" }
      ],
      hype: {
        score: 44,
        signals: [
          "1997 年の PlayStation 作品『九龍風水傳』の前日譚として、発売日（2026-10-29）とトレーラーが同時に公開された",
          "九龍城砦の街並みを歩く「散歩ゲーム」という独自の切り口で、海外メディアが発売日を一斉に報じた",
          "開発は JETMAN。発売元・価格・対応言語は 2026-09-25 時点で公表されていない"
        ]
      },
      tags: ["主机", "Switch", "アドベンチャー", "探索型", "定档"],
      console: {
        status: "2026-10-29 発売予定（Nintendo Switch）",
        os: ["Nintendo Switch"],
        monetization: "未発表（価格・課金形態は未公表）",
        developer: "JETMAN",
        publisher: "未発表",
        region: "日本（対応言語・海外展開は未発表）",
        distribution: "パッケージ版・ダウンロード版（販売形態は未発表）",
        stores: ["Nintendo eShop"],
        features: [
          "1997 年の PlayStation 用『九龍風水傳』の世界観を再構築した前日譚",
          "九龍城砦の迷路のような路地を自由に歩く「究極の散歩ゲーム」",
          "拾ったアルバムの写真を手がかりに、写っている場所を探し出す探索",
          "「念写」によって、その場所に眠る記憶を呼び覚ますシステム",
          "原作では見られなかった角度・場所から街を眺められる、再構成された景観",
          "原作に登場した人物たちが、より高精細な姿で再登場する"
        ],
        synopsis: "九龍城砦の路地を歩き、拾ったアルバムの写真と同じ構図の場所を探し出して「念写」を行い、そこに残る記憶を呼び覚ましていく探索型の作品。戦闘や謎解きではなく、街そのものを眺めて歩くことが遊びの中心に置かれている。",
        ipSource: "『九龍風水傳（KOWLOON'S GATE）』（1997 年、PlayStation）",
        series: "1997 年の原作の前日譚。原作の世界観を再構築した新作として位置づけられている",
        cast: "未発表",
        caution: "開発元を「JETMAN」とする海外メディアの報道があるが、発売元・価格・対応言語・パッケージ形態はいずれも 2026-09-25 時点で公表されていない"
      }
    },
    {
      id: "regloss-cross",
      kv: "assets/kv/regloss-cross.jpg",
      kvSrc: "Steam ストアページ",
      company: "COVER（holo Indie）",
      companyJp: "カバー株式会社（holo Indie ブランド／運営 CCMC）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-15（Steam で配信開始）",
      capturedAt: "2026-10-16",
      title: { jp: "ReGLOSS:CROSS", cn: "ReGLOSS:CROSS", en: "ReGLOSS:CROSS" },
      genre: "2D パズル",
      platforms: ["PC (Steam)"],
      release: "2026-10-15（Steam 配信開始済み。490 円）",
      releasePrecision: "已发售",
      summary: "由 hololive 官方创作游戏品牌「holo Indie」（运营 CCMC，隶属 COVER）发行、独立开发者 yado 制作的 2D 益智游戏。玩家通过指定只能沿直线前进的「ReGLOSS」成员们的移动方向，引导分成两组搭档的成员在迷宫中会合。游戏以二头身 Q 版形象描绘 ReGLOSS 成员，并配有改编 BGM。收录 5 个普通关卡与 3 个额外关卡，合计 8 关、70 道谜题；随关卡推进会出现「传送门」「路标」等机关，开发方称后半段难度即便对益智老手也不轻松。2026-09-25 正式公开 Steam 商店页并同步放出宣传影片，预定 2026-10-15 在 Steam 推出。",
      highlight: "【2026-10-15 Steam で配信開始】COVER の創作ゲームブランド「holo Indie」から、独立開発者 yado の 2D パズル『ReGLOSS:CROSS』が Steam で 490 円で配信開始された。hololive のユニット「ReGLOSS」のメンバーを二頭身の Q 版キャラクターで描き、直進しかしないメンバーの進路を指示して 2 組のペアを合流させる。　全 8 ステージ・70 問（通常 5＋追加 3）で、進行に伴い「ワープ」「道標」などのギミックが加わる。日本語・英語に対応し、権利表記は COVER と CCMC が連記されている。",
      news: [
        { source: "巴哈姆特 GNN（Steam ストアページ公開とプロモーション映像、収録ステージ数とギミック）", url: "https://gnn.gamer.com.tw/detail.php?sn=312360" },
        { source: "Yomimono（ASCII.jp・PANORA 発の報道を集約：2026-10-15 の Steam 配信開始、価格 490 円、全 70 問）", url: "http://yomimono.id/holo-indie-releases-regloss-cross-puzzle-game-on-steam" }
      ],
      videos: [
        { label: "プロモーション映像（GNN 記事内に掲載）", platform: "媒体", url: "https://gnn.gamer.com.tw/detail.php?sn=312360" }
      ],
      hype: {
        score: 41,
        signals: [
          "hololive の公式創作ゲームブランド「holo Indie」からの新作で、ユニット「ReGLOSS」を直接題材にした公式側の企画",
          "Steam ストアページとプロモーション映像が 2026-09-25 に同時公開され、発売日が 2026-10-15 に確定した",
          "個人開発者 yado の制作で、この時点ではウィッシュリスト数などの数値シグナルは公開されていない"
        ]
      },
      tags: ["PC", "Steam", "パズル", "hololive", "holo Indie", "新作発表"],
      console: {
        status: "発売中（2026-10-15 に Steam で配信開始）",
        os: ["Windows（Steam）"],
        monetization: "買い切り。490 円",
        developer: "yado（個人開発者）",
        publisher: "カバー株式会社（ブランド：holo Indie／運営：CCMC）",
        region: "日本／世界（Steam での配信予定）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "直進しかできない「ReGLOSS」のメンバーに進路を指示し、2 組のペアを合流させる 2D パズル",
          "hololive のユニット「ReGLOSS」を二頭身の Q 版キャラクターで描く",
          "パズル画面を彩る、楽曲のアレンジ BGM を収録",
          "全 8 ステージ・70 問（通常 5＋追加 3）。進行に伴い「ワープ」「道標」などのギミックが加わる",
          "後半はパズル慣れしたプレイヤーでも苦戦する難度だと開発者が説明している",
          "カバー株式会社が運営する創作ゲームブランド「holo Indie」から、外部クリエイターの作品として商品化される枠組みに沿う"
        ],
        synopsis: "「今日の実体イベントは楽しいはずだったのに全員が遅刻してしまった」という設定のもと、ホロライブのユニット「ReGLOSS」のメンバーを目的地へ導き、分かれてしまった相棒同士を無事に合流させるのが目的。操作はメンバーの進行方向を指し示すだけで、ルールは単純だが、後半はワープや道標を組み合わせた高難度のパズルが待つ。",
        ipSource: "『hololive』のユニット「ReGLOSS」（カバー株式会社）",
        series: "カバー株式会社が運営する創作ゲームブランド「holo Indie」のタイトル。外部クリエイターによる hololive の創作ゲームを公式に商品化する枠組み",
        cast: "未発表（「ReGLOSS」のメンバーが二頭身キャラクターとして登場する。音声はアレンジ BGM が中心）"
      }
    },
    {
      id: "sento-survivor",
      kv: "assets/kv/sento-survivor.jpg",
      kvSrc: "ludens.com.tw",
      company: "ZOO Corporation",
      companyJp: "ZOO Corporation（開発・発行）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-24（Nintendo Switch 版を配信開始し、Boss Rush モードの大型アップデートを実装）",
      capturedAt: "2026-09-25",
      title: { jp: "SENTO SURVIVOR : Slip, Grab, and Bathe in Glory!（銭湯サバイバー）", cn: "SENTO SURVIVOR（澡堂求生者）", en: "SENTO SURVIVOR: Slip, Grab, and Bathe in Glory!" },
      genre: "アクションシューティング（パーティ／ローカル対戦）",
      platforms: ["Nintendo Switch"],
      release: "2026-09-24（Nintendo Switch 版。Steam 版は 2026-08-05）",
      releasePrecision: "日",
      summary: "由 ZOO Corporation 自主开发并发行的水枪对战动作游戏。玩家扮演见习澡堂师「Asahi」，在被热水泡得极滑的瓷砖地面上滑行、跌倒，用水枪把对手打飞，争夺四年一度的「荣耀的第一泡汤」。单人战役横跨以日本各地为原型的 6 大区域、共 36 个关卡，每关另有 3 项挑战，区域尽头由「汤守」头目把守；武器有水枪型 Aqua Shot、霰弹型 Aqua Burst、步枪型 Aqua Lancer 与冲锋枪型 Aqua Storm 四种，可自定义外观。支持最多 4 人本地对战。Steam 版 2026-08-05 上线，Nintendo Switch 版 2026-09-24 上线（原价 1,200 日元，发售纪念 20% 折扣），同日实装了结合 Roguelike 要素、连续挑战 6 名头目的「Boss Rush」模式，Steam 版同步更新。",
      highlight: "【2026-09-24 Switch 版を配信開始】ZOO Corporation が『SENTO SURVIVOR : Slip, Grab, and Bathe in Glory!（銭湯サバイバー）』の Nintendo Switch 版を配信開始した。通常 1,200 円のところ、発売記念で 20% OFF のローンチセールを実施している。　同日、連続して 6 人のボスと戦い、戦いの合間に 3 枚のランダムカードから成長方向を選ぶローグライク要素を組み込んだ「Boss Rush」モードの大型アップデートが実装され、Steam 版にも同時に配信された。日本語・簡体字・繁体字・英語・スペイン語に対応し、ローカルで最大 4 人の対戦が可能（Nintendo Switch 2 でも互換動作）。",
      news: [
        { source: "任天堂 公式ストアページ（Nintendo Switch 版。発売日・対応言語・セール期間・ファイルサイズ）", url: "https://www.nintendo.com/store/products/sento-survivor-slip-grab-and-bathe-in-glory-switch" },
        { source: "Ludens Media（中文报道：Switch 版上市、8 折早鸟优惠与 Boss Rush 大型更新）", url: "https://www.ludens.com.tw/sento-survivor-nintendo-switch-launch" },
        { source: "Steam ストアページ（Steam 版は 2026-08-05 配信開始）", url: "https://store.steampowered.com/app/4214810" },
        { source: "GameFAQs（Steam 版 08/05 と Switch 版 09/24 の発売日データ）", url: "https://gamefaqs.gamespot.com/pc/615902-sento-survivor-slip-grab-and-bathe-in-glory/data" }
      ],
      videos: [
        { label: "トレーラー（任天堂 公式ストアページ内に掲載）", platform: "官方站", url: "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-download-software/SENTO-SURVIVOR-Slip-Grab-and-Bathe-in-Glory--3188313.html" }
      ],
      hype: {
        score: 38,
        signals: [
          "開発・発行ともに自社で手がける国内パブリッシャーの作品で、Switch 版の配信に合わせて Boss Rush モードの大型アップデートが同時実装された",
          "「滑る銭湯の床」という独自の舞台設定と最大 4 人のローカル対戦で、パーティゲームとして報じられている",
          "Nintendo Switch 版は発売記念で 20% OFF のセールを実施中（任天堂公式ストアに記載）",
          "個人規模のタイトルで、レビュー数・販売本数などの数値シグナルはまだ存在しない"
        ]
      },
      tags: ["主机", "Switch", "アクション", "パーティ", "新作発表"],
      console: {
        status: "発売中（Nintendo Switch 版は 2026-09-24 配信開始。Steam 版は 2026-08-05 配信開始済み）",
        os: ["Nintendo Switch", "PC（Steam）"],
        monetization: "買い切り。通常 1,200 円で、発売記念の 20% OFF セールを実施中（任天堂公式ストアの記載による）",
        developer: "ZOO Corporation",
        publisher: "ZOO Corporation",
        region: "日本／世界（日本語・英語・簡体字・繁体字・スペイン語に対応）",
        distribution: "ダウンロード販売",
        stores: ["Nintendo eShop", "Steam"],
        features: [
          "滑りやすい銭湯の床で水鉄砲を撃ち合うアクションシューティング",
          "日本各地をモチーフにした 6 エリア・全 36 ステージのシングルキャンペーン",
          "各ステージに 3 つのチャレンジ、エリアの最後には「湯守」のボスが待つ",
          "アクアショット／アクアバースト／アクアランサー／アクアストームの 4 種の水鉄砲を使い分け、外見もカスタマイズ可能",
          "床のジェットや巨大なラバーダックなど、ステージギミックが試合を混沌に落とし込む",
          "ローカルで最大 4 人の対戦に対応。Switch 版の配信と同時に、ローグライク要素を取り入れた「Boss Rush」モードが実装された"
        ],
        synopsis: "4 年に一度開かれる「大銭湯一番風呂祭」を舞台に、日本各地の銭湯師たちが「一番風呂」という聖なる栄誉を懸けてぶつかり合う。プレイヤーは見習い銭湯師のアサヒとなり、摩擦の極めて低いタイルの上を滑りながら水鉄砲で強敵を打ち倒し、日本各地を巡る 6 エリア・36 ステージを勝ち抜いていく。",
        ipSource: "完全新作（オリジナル IP）",
        series: "シリーズ化されていない単独作品。ZOO Corporation が開発・発行を自社で手がける",
        cast: "該当なし（プレイアブルキャラクターはアサヒ／レイ／テッペイ／ユズキの 4 名で、ボイスキャストは公表されていない）"
      }
    },
    {
      id: "resident-evil-switch-2-trilogy",
      kv: "assets/kv/resident-evil-switch-2-trilogy.jpg",
      kvSrc: "公式サイト",
      company: "Capcom",
      companyJp: "株式会社カプコン",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-16（デジタル版の配信開始）",
      capturedAt: "2026-10-16",
      title: { jp: "バイオハザード RE:2 デラックスエディション／RE:3／RE:4 ゴールドエディション（Nintendo Switch 2 版）", cn: "生化危机 RE:2 豪华版／RE:3／RE:4 黄金版（Nintendo Switch 2 版）", en: "Resident Evil 2 Deluxe Edition / Resident Evil 3 / Resident Evil 4 Gold Edition (Nintendo Switch 2)" },
      genre: "サバイバルホラー（RE エンジン版リメイクの移植）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-10-16（デジタル版 発売済み。パッケージ版は 2027-01-29）",
      releasePrecision: "已发售",
      summary: "Capcom 在 2026-09-09 的 Nintendo Direct 上宣布，把 RE 引擎重制的三款系列作品一次移植到 Nintendo Switch 2：《生化危机 RE:2 豪华版》《RE:3》《RE:4 黄金版》。数字版 2026-10-16 上线，实体版 2027-01-29。三款均为 2019／2020／2023 年重制版的移植，而非云版本——Switch 上此前的 RE2／RE3 只能通过云游戏游玩，本次是原生移植；RE4 也是首次以 2023 年重制版的形态登陆任天堂平台。RE2 豪华版与 RE4 黄金版附带追加内容（黄金版含 Separate Ways）。同一场 Direct 上 Capcom 还宣布《Monster Hunter Wilds》Switch 2 版于 12-04 发售。因原作重制版发售日均在滚动窗口之外，本条按在营作品的平台拓展记为 update。",
      highlight: "【2026-10-16 デジタル版を配信開始】Capcom が『バイオハザード RE:2 デラックスエディション』『RE:3』『RE:4 ゴールドエディション』の Nintendo Switch 2 版デジタル版を配信開始した（パッケージ版は 2027-01-29）。　Switch 版の RE2／RE3 はこれまでクラウド版のみだったため、今回が初のネイティブ移植。RE4 も 2023 年のリメイク版としては任天堂機初登場となる。早期購入特典の割引は 11-07 まで実施される。",
      console: {
        status: "発売中（デジタル版 2026-10-16 配信開始。パッケージ版は 2027-01-29）",
        os: ["Nintendo Switch 2"],
        monetization: "買い切り。RE:2 デラックスエディションと RE:4 ゴールドエディションには追加コンテンツを同梱",
        developer: "カプコン",
        publisher: "カプコン",
        region: "日本／世界",
        distribution: "パッケージ版・ダウンロード版（Nintendo Switch 2 専用）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        features: [
          "RE エンジンでリメイクされた 3 作（RE:2 デラックスエディション／RE:3／RE:4 ゴールドエディション）を Nintendo Switch 2 へ移植",
          "Switch 版の RE2／RE3 はクラウド版のみだったため、今回がシリーズ初のネイティブ移植",
          "RE4 は 2023 年のリメイク版として初めて任天堂機に登場する",
          "デジタル版 2026-10-16、パッケージ版 2027-01-29",
          "同じ Nintendo Direct で『モンスターハンターワイルズ』Switch 2 版（2026-12-04）も発表された"
        ],
        synopsis: "ラクーンシティの崩壊を描く RE2、同じ街で脱出を図る RE3、そして農村を訪れたレオンとアシュリーの救出劇を描く RE4。いずれも現代的な RE エンジンで再構築されたリメイク版で、Nintendo Switch 2 では携帯モードでもプレイできる。",
        ipSource: "『バイオハザード』シリーズ（カプコン）。原作は 1998 年／1999 年／2005 年発売、リメイク版は 2019 年／2020 年／2023 年発売",
        series: "『バイオハザード』シリーズの累計販売は 1 億 7,400 万本超（2025 年時点・カプコン発表）"
      },
      news: [
        { source: "Capcom 公式プレスリリース（Monster Hunter Wilds の Switch 2 版とあわせて RE リメイク 3 作を発表）", url: "https://www.capcom.co.jp/ir/english/news/pdf/e260910.pdf" },
        { source: "Nintendo Everything（日本語 eShop の 2026-10-15 週ラインナップ。RE:2／RE:3／RE:4 の Switch 2 版が 10-16 配信）", url: "https://nintendoeverything.com/japanese-nintendo-eshop-releases-for-october-15-2026/" },
        { source: "God is a Geek（Nintendo Direct の発売日まとめ。RE 3 作 Switch 2 は 10/16）", url: "https://godisageek.com/2026/09/nintendo-direct-september-2026-release-dates" }
      ],
      videos: [
        { label: "Nintendo Direct まとめ記事（Nintendo of America 公式告知の RE 3 作 Switch 2 版と 10/16 発売）", platform: "媒体", url: "https://insidersaga.com/nintendo-just-answered-playstation-state-of-play-with-an-even-bigger-lineup" },
        { label: "Capcom 公式プレスリリース（製品情報・機種・発売日）", platform: "官方新闻稿", url: "https://www.capcom.co.jp/ir/english/news/pdf/e260910.pdf" }
      ],
      hype: {
        score: 76,
        signals: [
          "Nintendo Direct での発表として海外メディアの転載が広い（Nintendo Wire／WorthPlaying など）",
          "Switch 版はクラウド版のみだったため、ネイティブ移植への待望論が長くあった",
          "RE シリーズは日本国内の知名度が高く、リメイク 3 作はいずれも高評価"
        ]
      },
      tags: ["移植", "サバイバルホラー", "Switch2", "定档"]
    },
    {
      id: "nekopara-sekai-connect",
      kv: "assets/kv/nekopara-sekai-connect.jpg",
      kvSrc: "公式サイト",
      company: "グッドスマイルカンパニー × NEKO WORKs",
      companyJp: "株式会社グッドスマイルカンパニー（制作・配信）／NEKO WORKs（制作・原作監修）",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-11-18（Steam 版の配信開始・簡体字／繁体字中国語に対応）",
      capturedAt: "2026-11-18",
      title: { jp: "ネコぱら セカイコネクト", cn: "猫娘乐园 世界连结", en: "Nekopara Sekai Connect" },
      genre: "カフェ経営シミュレーション＋リズム／ガチャ",
      platforms: ["iOS", "Android", "PC（Steam）"],
      release: "2026-04-14（iOS／Android 配信開始済み）／2026-11-18（Steam 版 配信開始）",
      releasePrecision: "已发售",
      summary: "《ネコぱら セカイコネクト》是《猫娘乐园》系列 10 周年纪念作品，由 NEKO WORKs 制作与监修、グッドスマイルカンパニー制作与发行，原作者 Sayori 参与企划。手机版 2026-04-14 上线（iOS／Android），PC（Steam）版于 2026-11-18 配信开始，可与手机版账号连动继承进度；同日维护后追加简体／繁体中文，并上线新猫娘 Jasmine 与「Date」服装抽卡。玩法为沙盒式咖啡厅经营：自定义店内装潢、雇用猫娘接待客人，配合节奏游戏与踏破型终盘内容「VR キャットタワー」，核心循环是抽卡收集角色。本条为在营作品的 Steam 版配信补收。",
      highlight: "【2026-11-18 Steam 版配信開始】PC（Steam）版が配信を開始し、同日のメンテナンスで簡体字・繁体字中国語を追加。モバイル版からのアカウント連携でデータを引き継げる。　8 月時点の告知では 9-28 配信予定とされていたが、グッドスマイルカンパニーの 11-18 付リリースで「本日配信開始」と告知された。発売記念で新コスチューム「Date」シリーズ（ショコラ／バニラ）と最大 130 枚のガチャチケットが配布され、新猫娘 Jasmine のピックアップガチャも開始。過去の期間限定イベントは恒常化される。",
      mobile: {
        status: "配信中（iOS／Android は 2026-04-14 サービス開始、Steam 版は 2026-11-18 配信開始）",
        os: ["iOS", "Android", "Windows（Steam）"],
        monetization: "基本プレイ無料（ガチャ課金。Steam 版も基本無料）",
        preReg: { open: false, since: "受付終了（2026-04-14 配信開始）", reward: "事前登録の特典内容は公式サイトを参照（配信開始済みのため受付終了）" },
        developer: "NEKO WORKs",
        publisher: "株式会社グッドスマイルカンパニー",
        region: "日本／世界（日本語・英語・簡体字・繁体字中国語）",
        distribution: "App Store／Google Play／Steam でのダウンロード配信。Steam 版は同日のメンテナンスで簡体字・繁体字中国語に対応し、モバイル版アカウントとのデータ連携も可能",
        payment: [],
        ipSource: "NEKO WORKs（Sayori）『ネコぱら』シリーズ（シリーズ累計 700 万本超、TV アニメ化もされた恋愛アドベンチャー）。本作は原作者みずからが企画に携わるシリーズ 10 周年記念作品",
        series: "原作の恋愛アドベンチャーとは異なり、カフェ経営とキャラクター収集を軸にしたスピンオフ。公式サイトは nekoconne.com、公式 X は @nekoconne（英語版は @nekoconne_en）",
        features: [
          "『ネコぱら』世界観を舞台にしたサンドボックス型のカフェ経営 RPG。内装のカスタマイズ、キャラクターの雇用と接客を行う",
          "リズムゲームのパートと、踏破型のエンドコンテンツ「VR キャットタワー」を収録する",
          "ガチャで猫娘を集めるのが中核のループ。原作の猫娘に加え世界各地の新キャラクターが登場する",
          "PC（Steam）版が 2026-11-18 に配信開始。同日のメンテナンスで簡体字・繁体字中国語対応と新ワールドが追加され、モバイル版からのアカウント連携でデータを引き継げる",
          "2026-08-24 のメンテナンスで ★5［制服］まゆみ（CV：瀬戸麻沙美）を追加し、メインストーリー第 6 章「桜ヶ丘ネコ学園編」を実装して同章を完結させた",
          "同日の更新で「VR キャットタワー」を 201F から 300F まで拡張し、PvP「キッチンカーバトル」のロジックも調整した"
        ],
        synopsis: "『ネコぱら』シリーズの 10 周年を記念したスマートフォン／PC 向けスピンオフ。原作が恋愛アドベンチャーなのに対し、本作はカフェの内装を組み替え、猫娘のスタッフを雇って接客するサンドボックス型の経営ゲームで、ガチャによるキャラクター収集・リズムゲーム・エンドコンテンツの踏破が主要な遊びになる。原作者の Sayori が企画と監修に入り、原作の猫娘に加えて世界各地の新キャラクターが追加される。",
        caution: "8 月時点の告知では Steam 版は 2026-09-28 配信予定とされていたが、11-18 付の公式リリースで「本日配信開始」と告知された。9-28 に配信が始まっていた可能性を含め、ストア上の実配信日は未確認。",
        cast: "★5［制服］まゆみ（CV：瀬戸麻沙美）ほか（主要キャストの一覧は公式には公表されていない）"
      },
      news: [
        { source: "Anime News Network（グッドスマイルカンパニー 2026-11-18 付リリース：Steam 版配信開始・簡体字／繁体字対応・記念キャンペーン・新猫娘 Jasmine）", url: "https://www.animenewsnetwork.com/press-release/2026-11-18/nekopara-sekai-connect-now-available-on-steam-with-newly-added-chinese-language-support/.243931" },
        { source: "AUTOMATON（Steam 版 2026-09-28 配信とモバイル版からのデータ引き継ぎ・8/24 更新の内容）", url: "https://automaton-media.com/en/news/nekopara-sekai-connect-coming-to-steam-on-september-28-a-cafe-management-spin-off-game" },
        { source: "Anime News Network（Steam 版 9/28 配信・制作／配信／宣伝協力の体制・モバイル版 4/14 配信開始）", url: "https://www.animenewsnetwork.com/daily-briefs/2026-08-24/nekopara-sekai-connect-game-launches-for-pc-on-september-28/.240926" },
        { source: "Holiday Travel（8/24 メンテナンスの更新内容・ストア URL・公式 X・言語対応）", url: "http://haveagood-holiday.com/en/articles/nekopara-sekai-connect-steam-release-date" }
      ],
      videos: [
        { label: "公式サイト（ネコぱら セカイコネクト）", platform: "官方站", url: "https://nekoconne.com" },
        { label: "Steam ストアページ（PC 版）", platform: "Steam", url: "https://store.steampowered.com/app/4437450/" }
      ],
      hype: {
        score: 62,
        signals: [
          "原作『ネコぱら』はシリーズ累計 700 万本超、TV アニメ化もされた海外人気の高い日本 IP（公式発表）",
          "制作・配信ともにグッドスマイルカンパニー、開発・監修は NEKO WORKs で、日本側が主体の体制",
          "Steam 版の配信開始で日本語・英語に加えて簡体字にも対応し、PC 経由の新規流入を狙う",
          "ただしモバイル版の配信開始は 2026-04-14 で窗口外、今回の増分は Steam 版配信とモバイル版の章追加に限られる"
        ]
      },
      tags: ["手游", "跨平台", "IP授权", "グッドスマイル", "経営シミュレーション", "Steam"]
    },
    {
      id: "summer-pockets-sunnyside-stories",
      kv: "assets/kv/summer-pockets-sunnyside-stories.jpg",
      kvSrc: "公式サイト",
      company: "ビジュアルアーツ（Key）",
      companyJp: "株式会社ビジュアルアーツ（ブランド：Key）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-26（Key 公式サイトで発売日 12/18 と 3 形態の価格・特典を発表）",
      capturedAt: "2026-09-28",
      title: { jp: "Summer Pockets Sunnyside Stories", cn: "Summer Pockets Sunnyside Stories", en: "Summer Pockets Sunnyside Stories" },
      genre: "恋愛アドベンチャー（選択肢なし・フルボイス短編集）",
      platforms: ["PC（Windows 11）"],
      release: "2026-12-18（日本語版。DL 版 2,970 円／通常版 3,960 円／豪華特典版 10,780 円・税込）",
      releasePrecision: "日",
      summary: "Key（ビジュアルアーツ）于 2026 年 9 月 26 日发表《Summer Pockets Sunnyside Stories》，预定 2026 年 12 月 18 日在 Windows 11 发售，为日语版。本作把 Key 官方网站自 2018 年起公开的《Summer Pockets》短篇小说集重制成全语音的恋爱冒险游戏，官方定义为「没有选项、沉浸阅读故事」的形式，除既有短篇外还收录新绘 CG 与完全新写篇章。原画为 Na-Ga、ふむゆん、和泉つばす、永山ゆうのん四人，音乐由折戸伸治、大橋柊平、髙梨泰輔、しょうゆ负责，新主题曲「Luster piece」由鈴木このみ演唱。发行分为下载版 2,970 日元、普通版 3,960 日元、豪华特典版 10,780 日元三档（含税）。原作《Summer Pockets》2018 年发售，2025 年改编电视动画。",
      highlight: "【2026-09-26 発売日決定】Key が公式サイトの告知ページで、『Summer Pockets Sunnyside Stories』を 2026-12-18（金）に Windows 11 向け日本語版で発売すると発表した。Key 公式サイトで 2018 年から公開されてきた『Summer Pockets』のショートストーリー集をフルボイスの恋愛アドベンチャー（選択肢なし）として作り直すもので、既存の短編に加えて新規 CG と完全新規エピソードを収録する。原画は Na-Ga・ふむゆん・和泉つばす・永山ゆうのん、音楽は折戸伸治・大橋柊平・髙梨泰輔・しょうゆ、新オープニングソング「Luster piece」は鈴木このみが歌唱（作詞 新島夕／作曲・編曲 大橋柊平）。発売形態は DL 版 2,970 円・通常版 3,960 円・豪華特典版 10,780 円（税込）の 3 種で、豪華特典版には OP・ED 収録サウンドトラック CD、ふむゆん描きおろしの B2 タペストリー、アクリルパネルなどが付属する。",
      console: {
        status: "2026-12-18 発売予定（日本語版 Windows 11 向け）",
        os: ["Windows 11（日本語版）"],
        monetization: "買い切り（DL 版 2,970 円／通常版 3,960 円／豪華特典版 10,780 円・税込）",
        developer: "Key（ビジュアルアーツ）",
        publisher: "株式会社ビジュアルアーツ（Key）",
        region: "日本（日本語版のみ。他言語版は未発表）",
        distribution: "ダウンロード版とパッケージ版（通常版・豪華特典版）の 3 形態",
        stores: ["Key 公式サイト通販（DL 版・通常版・豪華特典版）"],
        features: [
          "Key 公式サイトで 2018 年から公開されてきた『Summer Pockets』のショートストーリー集を、フルボイスの恋愛アドベンチャーとして作り直した作品",
          "ジャンルは「恋愛アドベンチャー（選択肢なし）」。分岐を選ぶのではなく物語を追う構成になっている",
          "既存の短編に加えて新規 CG と完全新規エピソードを収録する",
          "原画は Na-Ga・ふむゆん・和泉つばす・永山ゆうのんの 4 名。音楽は折戸伸治・大橋柊平・髙梨泰輔・しょうゆが担当",
          "新オープニングソング「Luster piece」は鈴木このみが歌唱（作詞 新島夕／作曲・編曲 大橋柊平）",
          "豪華特典版には OP・ED 収録のサウンドトラック CD、ふむゆん描きおろしの B2 タペストリー、アクリルパネルなどが付属する"
        ],
        synopsis: "2018 年発売の Key 作品『Summer Pockets』で、公式サイトに同年から掲載されてきた短編をまとめてフルボイス化した一本。短編は本編の前日譚や裏側を描く内容で、書籍版に書き下ろされた分や完全新規のエピソードも収録される。原作は 2025 年に TV アニメ化されており、夏の記憶を主題にした物語を、選択肢なしの読み物として声つきで味わう構成になっている。",
        ipSource: "Key『Summer Pockets』（2018 年発売の全年齢向け恋愛アドベンチャー。2020 年に追加シナリオ版『REFLECTION BLUE』、2025 年に TV アニメ化）",
        series: "『Summer Pockets』の派生作品。原作と公式サイトの短編連載を経て、フルボイスの短編集として独立した商品になる",
        cast: "未発表（公式サイトでは主題歌の歌唱が鈴木このみと告知されている）"
      },
      news: [
        { source: "Quest Board.JP（発売日・3 形態の価格と特典・新 OP・スタッフの発表内容）", url: "https://quest-board.jp/quests/summer-pockets-sunnyside-stories/" },
        { source: "Key 公式告知ページ（発表元）", url: "https://key.visualarts.gr.jp/summer_ss/" }
      ],
      videos: [
        { label: "Key 公式告知ページ（発売日・版ごとの内容）", platform: "官方站", url: "https://key.visualarts.gr.jp/summer_ss/" },
        { label: "Key 開発室 公式 X（@key_official・発表告知）", platform: "X", url: "https://x.com/key_official/status/2103814163428675714" }
      ],
      hype: {
        score: 58,
        signals: [
          "原作『Summer Pockets』は Steam のユーザーレビュー 4,600 件超のうち 98% が好評という評価を持つ Key の代表的な全年齢作品",
          "2025 年の TV アニメ化で新規層が入っており、公式サイトの短編を全ボイス化する今回の企画は既存ファンの待望にあたる",
          "新 OP を鈴木このみが担当し、原画 4 名・音楽 4 名という Key 本体の制作体制が公式サイトで明示された",
          "対応は PC（Windows 11）の日本語版のみで、他機種・他言語版は未発表"
        ]
      },
      tags: ["PC", "新作発表", "ビジュアルノベル", "Key", "ビジュアルアーツ"]
    },
    {
      id: "mercenaries-grace",
      kv: "assets/kv/mercenaries-grace.jpg",
      kvSrc: "nintendoeverything.com",
      company: "Rideon Japan",
      companyJp: "株式会社ライドオンジャパン",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-17（PS5 版の発売日 2026-11-25 決定・価格 3,850 円を発表）",
      capturedAt: "2026-11-17",
      title: { jp: "Mercenaries Grace: Black Feather and the Golden Right Arm", cn: "佣兵传说 黑羽与黄金右臂", en: "Mercenaries Grace: Black Feather and the Golden Right Arm" },
      genre: "タクティカルシミュレーション RPG（ストラテジー RPG）",
      platforms: ["PlayStation 5", "Nintendo Switch", "PC（Steam）"],
      release: "2026-11-25（PS5・日本／3,850 円）／Nintendo Switch 2026-12／PC（Steam）2027 年初頭",
      releasePrecision: "日",
      summary: "Rideon Japan（株式会社ライドオンジャパン）于 2026 年 9 月 25 日发表的战术 RPG 新作，属其长销系列 Mercenaries Saga 的最新一作（系列第 8 作）。预定 2026 年 11 月在日本以数字版形式登陆 PlayStation 5／Nintendo Switch／PC（Steam），英文版亦在准备中。玩家自行组建佣兵部队，在四分之一视角的网格地图上推进战斗，角色可通过升级或装备专属技能与装备来强化。本作最大的变化是废弃了系列一贯的「我方全员行动完毕再交由敌方行动」的完整回合制，改为类似将棋与象棋的交替行动——我方 1 个单位行动后立刻由敌方 1 个单位行动，因此每一步都必须预判即时的反击风险。官方当时仅表示详情将后续公布。2026-11-17 に機種ごとの発売日が判明し、PS5 版を 2026-11-25 に 3,850 円（税込）で発売、Nintendo Switch 版は 2026-12、PC（Steam）版は 2027 年初頭となった。",
      highlight: "【11-17 PS5 版 11-25 発売決定】Rideon Japan が PlayStation 5 版を 2026-11-25 に 3,850 円（税込）で発売すると発表し、PS Store のストアページを開設した。Nintendo Switch 版は 2026-12、PC（Steam）版は 2027 年初頭で、機種ごとの段階配信となる。　2026-09-25 の新作発表時点では 3 機種同時・2026 年 11 月とされ、価格も未発表だった。",
      console: {
        status: "2026-11-25 発売（PS5・日本）／Nintendo Switch 2026-12／PC（Steam）2027 年初頭",
        os: ["PlayStation 5", "Nintendo Switch", "PC（Steam）"],
        monetization: "デジタル配信のみ。PS5 版 3,850 円（税込）、Nintendo Switch 版・Steam 版の価格は未発表",
        developer: "Rideon Japan（株式会社ライドオンジャパン）",
        publisher: "Rideon Japan（株式会社ライドオンジャパン）",
        region: "日本（日本語。英語版の制作も公式が認めている）",
        distribution: "PlayStation Store／Nintendo eShop／Steam でのダウンロード配信",
        stores: ["PlayStation Store", "Nintendo eShop", "Steam"],
        features: [
          "シリーズ第 8 作にあたるタクティカルシミュレーション RPG。プレイヤーは自分専用の傭兵団を編成し、四半期視点のグリッドマップでステージを攻略する",
          "自軍と敵軍が 1 体ずつ交互に行動する将棋・チェス型のターン制を採用。従来のシリーズのように自軍全員が先に動く戦術は使えず、1 手ごとに反撃のリスクを読む必要がある",
          "高低差と向きが戦果に影響し、正面・背面・側面からの攻撃で結果が変わる。味方の立ち位置による支援効果も存在する",
          "戦闘で得たスキルポイントを使い、スキル取得・強化・クラスチェンジでキャラクターを自由に育成できる",
          "8 段階の「ラダークラス」制を新たに導入し、隣接するクラスへも転職できる。画面右上のゲージを消費して放つクラス固有の必殺技「ソウルエクシード」を収録する"
        ],
        synopsis: "グラウセス王国では、摂政王オニールの長年の圧政と重税に民が苦しめられていた。その突然の死により、待望の王の遺児への戴冠が期待されるが、折しも王国北部の「禁断の塔」が小部隊の襲撃を受ける。鉄の義手を持つ傭兵ゲルシュのもとで働く若き傭兵スワンは、塔から救出された女性将軍ベルタ——亡王オニールの実の妹——を守ることになり、王位継承を巡る領主たちの思惑と、自らの利権を守ろうとする者たちの渦に巻き込まれていく。",
        ipSource: "ライドオンジャパンの自社シリーズ『Mercenaries Saga』（旧作に『Mercenaries Wings』『Mercenaries Lament』など）の完全新作。外部 IP のライセンスではなく、同社オリジナルの企画",
        series: "『Mercenaries Saga』はファイアーエムブレムやファイナルファンタジータクティクスに影響を受けたとされる日本のタクティカル RPG シリーズ。直近では 2025 年に『Mercenaries Lament: Requiem of the Silver Wolf』が PC（Steam）で配信され、Nintendo Switch・PlayStation 4・PlayStation 5 でも展開されている",
        cast: "未発表（キャラクターデザインはイラストレーターの mitsu_plus が担当）",
        caution: "公式に公表されているタイトルは英語表記のみで、日本語版の正式タイトルは発表されていない。2026-11-17 の公式発表で日本国内の機種別発売日が確定した（PS5 2026-11-25／Switch 2026-12／Steam 2027 年初頭）。発表当初に一部海外メディアが報じた 2027 年は誤りで、日本版は 2026 年 11 月で正しかった。英語版の時期は依然として未発表"
      },
      news: [
        { source: "Final Weapon（発表内容：対応機種・発売時期・シリーズ第 8 作・英語版準備中）", url: "https://finalweapon.net/2026/09/25/mercenaries-grace-black-feather-and-the-golden-right-arm-announced-for-ps5-switch-and-pc" },
        { source: "Nintendo Everything（Nintendo Switch 向け発表・戦闘システムとあらすじの概要）", url: "https://nintendoeverything.com/mercenaries-grace-black-feather-and-the-golden-right-arm-announced-for-nintendo-switch/" },
        { source: "4Gamer（2026-11-17 PS5 版を 11-25 に発売決定・新 PV 公開）", url: "https://www.4gamer.net/games/045/G104563/20261116032/" },
        { source: "AppBank（2026-11-17 PS5 版 11-25 発売・3,850 円／Switch は 12 月・Steam は 2027 年初頭）", url: "https://www.appbank.net/2026/11/17/game/3168589.php" },
        { source: "PlayStation Store（PS5 版 ストアページ）", url: "https://store.playstation.com/ja-jp/concept/10020817" }
      ],
      videos: [
        { label: "Nintendo Everything 発表記事（初公開スクリーンショットと作品概要を掲載）", platform: "海外メディア", url: "https://nintendoeverything.com/mercenaries-grace-black-feather-and-the-golden-right-arm-announced-for-nintendo-switch/" },
        { label: "GameLoop 解説記事（発売時期の報道差と交互ターン制の解説）", platform: "海外メディア", url: "https://gameloop.gg/articles/mercenaries-grace-switch-announcement-leaves-release-timing-unclear-black-feather-golden-right" },
        { label: "4Gamer 記事（PS5 版の新 PV とスクリーンショット）", platform: "媒体", url: "https://www.4gamer.net/games/045/G104563/20261116032/" }
      ],
      hype: {
        score: 46,
        signals: [
          "『Mercenaries Saga』は日本と北米で複数作が Steam・Nintendo Switch・PlayStation 4／5 に展開されてきた息の長いシリーズで、第 8 作の発表として既存ファンに届いている",
          "Gematsu の報道を起点に RPGamer・Noisy Pixel・Nintendo Everything・Console Creatures など複数の海外メディアが一斉に取り上げ、英語圏のタクティカル RPG ファン層での露出を確保した",
          "発表から 2 か月後の 2026 年 11 月配信という短期サイクルで、価格・ストアページ・予告映像はまだ公表されていない"
        ]
      },
      tags: ["主机", "新作発表", "SRPG", "Rideon Japan", "シリーズ作"]
    },
    {
      id: "namco-legendary-mountains",
      kv: "assets/kv/namco-legendary-mountains.jpg",
      kvSrc: "appbank.net",
      company: "ビサイド（BeXide）",
      companyJp: "株式会社ビサイド",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-09-24（スマートフォン版の配信開始を発表）",
      capturedAt: "2026-09-28",
      title: { jp: "NAMCO LEGENDARY Mountains", cn: "南梦宫传奇山脉", en: "NAMCO LEGENDARY Mountains" },
      genre: "3D パズルゲーム（物理演算系の落ちもの）",
      platforms: ["iOS", "Android", "Nintendo Switch", "Nintendo Switch 2", "PC（Steam）"],
      release: "2026-06-25（Nintendo Switch／Nintendo Switch 2／Steam 版）／2026-09-24（iOS／Android 版）",
      releasePrecision: "已发售",
      summary: "由ビサイド（BeXide）开发与发行的 3D 物理演算拼图游戏。把 NAMCO（現バンダイナムコエンターテインメント）80 年代街机名作中的角色做成「立体像素（ボクセル）」，玩家将装有ボクセル 的胶囊投入浅盘，让同类碰撞并合体成更大的个体，在不掉出盘外的前提下挑战高分。收录 PAC-MAN／DIG DUG／XEVIOUS／MAPPY／ドルアーガの塔 五个主题关卡与混合主关卡，另有 100 种以上可解锁的ボクセル 与在线排行榜。家用与 PC 版于 2026 年 6 月 25 日先行发售，iOS／Android 版于 2026 年 9 月 24 日上线，含税 980 日元（至 10 月 7 日优惠价 880 日元），为买断制。本条为在营作品的手机版配信补收。",
      highlight: "【2026-09-24 スマホ版配信開始】ビサイドが『NAMCO LEGENDARY Mountains』の iOS／Android 版を配信開始した（税込 980 円、10/07 まで 880 円の配信開始記念セール）。　ナムコ 80 年代のアーケードキャラクターをボクセル化した 3D パズルで、Nintendo Switch／Nintendo Switch 2／Steam 版は 2026-06-25 に先行発売済み。『パックマン』『ディグダグ』『ゼビウス』『マッピー』『ドルアーガの塔』の 5 作品をテーマにした専用ステージと 100 種類以上のボクセル、当時のアーケード楽曲、オンラインランキングを収録する買い切りタイトル。",
      mobile: {
        status: "正式サービス中（2026-09-24 に iOS／Android 版の配信を開始。Nintendo Switch／Nintendo Switch 2／Steam 版は 2026-06-25 発売済み）",
        os: ["iOS", "Android"],
        monetization: "買い切り（税込 980 円。2026-09-24〜10-07 は 10%OFF の 880 円）。アプリ内課金・追加課金なし",
        preReg: { open: false, since: "事前登録の仕組みなし（買い切りタイトルのため配信開始と同時に購入可能）", reward: "事前登録特典はなし。代わりに配信開始記念の期間限定セール（10%OFF）を実施" },
        developer: "株式会社ビサイド",
        publisher: "株式会社ビサイド",
        region: "日本を含む世界配信（対応言語は日本語・英語・簡体字・繁体字・韓国語・ポルトガル語・ロシア語・ドイツ語・フランス語・スペイン語・イタリア語の 11 言語）",
        distribution: "App Store（iOS 16 以上）／Google Play（Android 10 以上）での買い切り配信。家庭用・PC 版は Nintendo Switch／Nintendo Switch 2／Steam",
        payment: [],
        ipSource: "バンダイナムコエンターテインメントが権利を持つナムコ アーケード作品（『パックマン』『ディグダグ』『ゼビウス』『マッピー』『ドルアーガの塔』）のキャラクターを、ビサイドがライセンスを受けて 3D パズルとして再構成したもの。表記は ©Bandai Namco Entertainment Inc.／©BeXide",
        series: "『スイカゲーム』系の合体パズルの仕組みを、ナムコ アーケードのキャラクターに置き換えた単独作。シリーズ続編ではなく、ビサイドが展開するプレミアム買い切りパズルの一つにあたる",
        features: [
          "カプセルに入った「ボクセル」をフィールドに投げ入れ、同じ種類同士をぶつけてより大きなボクセルに合体させる物理演算系の落ちものパズル。器から落とさないようバランスを取る操作が要になる",
          "『パックマン』『ディグダグ』『ゼビウス』『マッピー』『ドルアーガの塔』の 5 作品それぞれをテーマにした専用ステージと、複数タイトルが混ざったメインステージを収録する",
          "各ステージには当時のアーケード楽曲も収録され、BGM として楽しめる",
          "条件をクリアすると解放される 100 種類以上のボクセルを集め、「コレクションルーム」に自由に配置して自分だけのジオラマを作れる",
          "世界中のプレイヤーと順位を競うオンラインランキング機能を搭載し、スコアアタックに挑戦できる"
        ],
        synopsis: "ナムコ（現バンダイナムコエンターテインメント）の 80 年代アーケードゲームに登場したキャラクターたちを、3D の「ボクセル」として蘇らせた物理演算パズル。プレイヤーはカプセルに入ったボクセルを浅い器の中へ投げ入れ、同じ種類同士を衝突させてより大きなボクセルへと合体させていく。器の外にボクセルを落とさないよう調整しながら、どこまで高得点を伸ばせるかを競う構成になっている。",
        cast: "公式発表なし（登場するのはナムコ アーケード作品のキャラクターで、音声キャストの公表はない）"
      },
      news: [
        { source: "AppBank（ビサイド公式発表：スマホ版配信開始・価格とセール・対応機種・収録内容・ストア URL）", url: "https://www.appbank.net/2026/09/25/game/3114023.php" },
        { source: "Time Extension（スマホ版リリース当日の報道・Nintendo Switch／PC 版との関係）", url: "https://www.timeextension.com/news/2026/09/voxel-themed-puzzler-namco-legendary-mountains-arrives-on-ios-and-android-today" }
      ],
      videos: [
        { label: "App Store 作品ページ（プレイ映像・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6789032656" },
        { label: "Google Play 作品ページ（jp.co.bexide.namcoClassicMountains）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.co.bexide.namcoClassicMountains" }
      ],
      hype: {
        score: 45,
        signals: [
          "ナムコ 80 年代アーケードの IP を横断して使える権利元の協力を得ており、日本語を含む 11 言語で配信される買い切り型タイトル",
          "国内では AppBank が配信開始と価格・セールを報じ、海外では Time Extension や Nintendo News Hub などが取り上げた。露出の中心は英語圏のレトロゲーム系メディア",
          "Nintendo Switch／Nintendo Switch 2／Steam 版が 2026-06-25 に先行発売済みの他機種展開であり、新規タイトルとしての話題性は限定的"
        ]
      },
      tags: ["手游", "跨平台", "主机", "パズル", "買い切り", "バンダイナムコIP"]
    },
    {
      id: "stupid-never-dies",
      kv: "assets/kv/stupid-never-dies.jpg",
      kvSrc: "gptrack50.com",
      company: "セガ（SEGA）",
      companyJp: "株式会社セガ（開発：株式会社GPTRACK50）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-09-21（無料体験版「First Bite」のアップデート配信）",
      capturedAt: "2026-09-29",
      title: { jp: "Stupid Never Dies", cn: "Stupid Never Dies", en: "Stupid Never Dies" },
      genre: "ローグライト 3D アクション RPG",
      platforms: ["PlayStation 5", "PC (Steam)"],
      release: "2026-10-21（PlayStation 5／PC（Steam）。タイムゾーン差により一部地域は 10-22）",
      releasePrecision: "日",
      summary: "由 SEGA 旗下 GPTRACK50 开发、SEGA 共同发行的 roguelite 3D 动作 RPG，2026-10-21 在 PlayStation 5 与 PC（Steam）发售。舞台是被「大战」摧毁、由怪物支配的异界地牢；玩家操作怪物社会最底层的胆小僵尸 Davy，为查明让冷冻保存的少女 Julia 复活的方法，必须打倒万魔之王 KOM。每次潜入都从 1 级重新开始，但「Blazing Fast Growth」让升级速度随击杀不断加速，理论上一次潜入即可一路冲到最底层。战斗中捕食精英怪物夺取其能力，可切换 10 种怪物能力与自身能力；在据点的购物中心以「Body Hack」换装头、手臂与腿部，并用怪物素材解锁 Zombie Skills。2026-07-30 正式公布发售日，同时披露为全球流通与发行提供支持的 SEGA 共同发行体制；09-03 起免费体验版「First Bite」（约收录前两小时内容，存档可继承至正式版）开放下载，09-04 在 PlayStation 的 State of Play 上公开第三支预告并首次介绍 KOM 麾下四天王，09-21 体验版推送更新，改进攻击命中判定并新增「Combat Camera Assist」。",
      highlight: "【2026-09-21 体験版アップデート】無料体験版「First Bite」にアップデートが配信され、敵への攻撃判定が改善されるとともに、戦闘中に敵を画面内に収める「Combat Camera Assist」が追加された。　【2026-09-04 第3弾トレーラー・体験版配信】PlayStation の State of Play で第3弾トレーラーが公開され、KOM 麾下の四天王（Surtr R.S.／Dragul／Takiyasha-Hime／Wolfgang）と Everent、新しいキービジュアルが初公開された。　【2026-07-30 発売日決定】発売日 2026-10-21 を正式発表し、全世界の流通・販売を担う SEGA との共同パブリッシング体制を明らかにした。　本体は未発売で、窓口内の進展は発売日の決定と体験版配信にあたる（初出は 2025-12 の The Game Awards）。",
      console: {
        status: "2026年10月21日発売予定（タイムゾーン差により一部地域は 10-22）。予約受付中",
        os: ["PlayStation 5", "PC（Steam）"],
        monetization: "買い切り。通常版 49.99 ドル／上位版「Glorious Idiot Edition」59.99 ドル（税別）。追加 DLC『TickTock Teddies: Nonsense Overload Pack』は 15.00 ドル。一部地域では PS5 のパッケージ通常版も流通する",
        developer: "株式会社GPTRACK50",
        publisher: "株式会社セガ（共同パブリッシング）",
        region: "日本／北米／欧州ほか世界同時",
        distribution: "ダウンロード版（PlayStation Store／Steam）",
        stores: ["PlayStation Store", "Steam"],
        preOrder: { open: true, since: "2026-07-30 の発売日発表と同時に予約受付を開始", reward: "上位版「Glorious Idiot Edition」に追加 DLC『TickTock Teddies: Nonsense Overload Pack』を同梱。通常版向けの予約特典は公表されていない" },
        features: [
          "レベル 1 から始まる異界ダンジョンに潜るローグライト 3D アクション RPG。主人公は死なない気弱なゾンビ Davy",
          "「Blazing Fast Growth」により、敵を倒すほどレベルアップ速度が加速し、理論上は 1 回の潜行で最深部まで到達できる",
          "エリートモンスターを捕食して能力を取り込み、10 種のモンスター能力と自身の能力を使い分ける",
          "拠点のショッピングモールで「Body Hack」により頭・腕・脚を換装し、モンスター素材で Zombie Skills を解放する",
          "「Davy Burst」で一時的に実力を引き上げる切り札を備える"
        ],
        synopsis: "舞台は「大戦」で文明が崩壊し、怪物たちが支配する異界のダンジョン。怪物社会の最底辺に生きる気弱なゾンビ Davy は、廃墟のショッピングモールで冷凍保存されていた人間の少女 Julia に一目惚れする。彼女を蘇らせる方法を知るため、Davy は万魔の王 KOM を倒して人類が失った知識を取り戻す旅に出る。",
        ipSource: "オリジナル IP（GPTRACK50 による完全新規企画で、既存作品のライセンスではない）",
        series: "GPTRACK50 は 2022 年に設立されたセガのスタジオで、代表は元カプコンのプロデューサー小林裕幸氏。本作は同スタジオのオリジナルタイトルにあたる",
        cast: "公式発表なし（キャスト名は公表されていない）"
      },
      news: [
        { source: "GPTRACK50 公式ニュース（2026-07-30 発売日 10-21 の正式発表と DLC 情報）", url: "https://www.gptrack50.com/en/news/releasedateannouncement-en/" },
        { source: "GPTRACK50 公式ニュース（体験版「First Bite」配信・第3弾トレーラー・ストア URL）", url: "https://www.gptrack50.com/en/news/firstbitedemo/" },
        { source: "Steam 公式ニュース（2026-09-21 体験版アップデート：攻撃判定の改善と Combat Camera Assist）", url: "https://store.steampowered.com/news/app/3486530" },
        { source: "Bloody Disgusting（2026-09-23 ゲームプレイ映像『Deep Bite』第2弾＝Blazing Fast Growth の解説、発売日 10-21・ストア URL の記載あり）", url: "https://bloody-disgusting.com/video-games/3968809/get-the-hang-of-blazing-fast-growth-in-new-gameplay-video-for-stupid-never-dies-watch" },
        { source: "RPGFan（発売日 10-21 と SEGA との共同パブリッシング体制）", url: "https://www.rpgfan.com/2026/09/15/stupid-never-dies-october-21st-ps5-pc/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/3486530/Stupid_Never_Dies" },
        { label: "PlayStation Store 作品ページ", platform: "PlayStation Store", url: "https://store.playstation.com/concept/10013888" }
      ],
      hype: {
        score: 62,
        signals: [
          "The Game Awards 2025 で初公開され、2026-07-30 に発売日 2026-10-21 と SEGA との共同パブリッシング体制が確定した",
          "無料体験版「First Bite」が PS5／Steam で配信中で、セーブデータを製品版へ引き継げる。2026-09-21 には攻撃判定とカメラ補助を改善するアップデートが配信された",
          "RPGFan・Bloody Disgusting など英語圏メディアの取り上げが多い一方、国内メディアの報道は限定的",
          "Famitsu 期待榜には未登場"
        ]
      },
      tags: ["主机", "PC", "アクションRPG", "ローグライト", "買い切り"]
    },
    {
      id: "shinjuku-anomaly",
      kv: "assets/kv/shinjuku-anomaly.jpg",
      kvSrc: "amata.games",
      company: "AMATA Games（AMATA K.K.）",
      companyJp: "AMATA K.K.（東京都千代田区）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-09-28（発売日 9月30日を発表し、最新トレーラーを公開）",
      capturedAt: "2026-09-29",
      title: { jp: "新宿異変", cn: "新宿异变", en: "Shinjuku Anomaly" },
      genre: "ホラー・ビジュアルノベル（短編／マルチエンディング）",
      platforms: ["PC (Steam)"],
      release: "2026-09-30 10:00（JST）（PC（Steam））",
      releasePrecision: "日",
      summary: "由 AMATA K.K. 旗下发行品牌 AMATA Games 开发与发行的短篇恐怖视觉小说，2026-09-30 10:00（JST）在 Steam 上线。玩家在新宿夜间做一份「拍摄异象」的兼职，规则只有四条：看到异象必须立刻拍照、拍摄时要靠近到能拍清的距离、但不能靠得太近、胶片用完必须返回事务所——「距离感」的取舍构成全部玩法与压迫感的来源，含多结局。支持日语、英语、繁体中文、简体中文四种语言。作品于 2024-12 开设 Steam 商店页，2026-09-28 公布发售日并公开最新预告。AMATA K.K. 是位于东京千代田区的游戏开发公司，自社作品包括 VR 脱出游戏《Last Labyrinth》，另于 2026-09-24 公布正在开发 CAPCOM 授权的《逆转裁判 5》（Dual Destinies）VR 版，预定 2027 年登陆 Meta Quest／Meta VR 眼镜。",
      highlight: "【2026-09-28 発売日決定】AMATA Games が『新宿異変』を 2026-09-30 10:00（JST）に Steam で配信すると発表し、最新トレーラーを公開した。　本体は未発売で、2024-12 のストアページ開設（窓口外）以来の進展がこの発売日決定にあたる。　日本語・英語・簡体字・繁体字の 4 言語に対応。　開発元の AMATA K.K. は、カプコン公認『逆転裁判 5』（Dual Destinies）の VR 版を 2027 年に Meta Quest／Meta VR グラス向けに開発中と 2026-09-24 に発表している。",
      console: {
        status: "2026年9月30日 10:00（JST）配信予定（PC（Steam））",
        os: ["PC（Steam）"],
        monetization: "買い切り。AMATA Games 公式表記は 3.99 USD から（ストア価格は地域により異なる）",
        developer: "AMATA K.K.",
        publisher: "AMATA Games（AMATA K.K. のパブリッシングブランド）",
        region: "世界（日本語・英語・簡体字・繁体字の 4 言語に対応）",
        distribution: "ダウンロード版（Steam）",
        stores: ["Steam"],
        preOrder: { open: false, since: "事前登録・予約販売の告知はなく、配信日に Steam で購入する形態", reward: "予約特典の告知はなし" },
        features: [
          "新宿の夜を舞台に、異変を撮影するアルバイトを題材にした短編ホラー・ビジュアルノベル",
          "「異変を見つけたら撮る」「鮮明に写る距離まで近づく」「しかし近づきすぎない」「フィルムを使い切ったら事務所へ戻る」の 4 つのルールのもと、対象との距離を読みながら撮影を進める",
          "選択によって結末が変わるマルチエンディング構成で、1 回のプレイは短時間で完結する",
          "登場人物・事件・組織はいずれも架空である旨の注意書きが公式ページに明示されている"
        ],
        synopsis: "プレイヤーは新宿の夜に「異変」を撮影するアルバイトを引き受ける。課せられたルールは、異変を見つけたらすぐ撮ること、鮮明に写る距離まで近づくこと、しかし近づきすぎないこと、そしてフィルムを使い切ったら事務所へ戻ること。夜の街に現れる異変との距離を測りながら、撮影を進めていく。",
        ipSource: "オリジナル IP（AMATA Games の自社企画）",
        series: "AMATA K.K. が展開するインディー・パブリッシングブランド「AMATA Games」の 1 作。同社は『Last Labyrinth』などの自社タイトルを手がけてきた開発会社で、カプコン公認『逆転裁判 5』（Dual Destinies）の VR 版を 2027 年に Meta Quest／Meta VR グラス向けに開発中と発表している",
        cast: "公式発表なし"
      },
      news: [
        { source: "Anime News Network（2026-09-28 発売日 9/30 の発表・トレーラー・対応 4 言語）", url: "https://www.animenewsnetwork.com/news/2026-09-28/amata-games-shinjuku-anomaly-game-reveals-september-30-launch-in-trailer/.242280" },
        { source: "AMATA Games 公式ニュース（発売日 2026-09-30 の告知）", url: "https://amata.games/en/news/20260928_release/" },
        { source: "Gematsu（発売日 9/30 の報道）", url: "https://www.gematsu.com/2026/09/horror-visual-novel-shinjuku-anomaly-launches-september-30" }
      ],
      videos: [
        { label: "Steam ストアページ（予告映像・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/3386350/Shinjuku_Anomaly/" }
      ],
      hype: {
        score: 38,
        signals: [
          "Anime News Network と Gematsu が発売日決定を報じ、英語圏のインディー系メディアにも波及した",
          "2024-12 のストアページ開設から約 2 年越しの発売日決定で、事前の話題蓄積は大きくない",
          "開発元の AMATA K.K. はカプコン公認『逆転裁判 5』VR 版の開発元として知名度があり、その文脈でも言及されている"
        ]
      },
      tags: ["PC", "ホラー", "ビジュアルノベル", "買い切り", "インディー"]
    },
    {
      id: "japanese-ramen-simulator",
      kv: "assets/kv/japanese-ramen-simulator.jpg",
      kvSrc: "Steam ストアページ",
      company: "Wild Dog",
      companyJp: "Wild Dog Inc.（本社：東京都／代表：Hiroto Nakajo）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-09-28（Steam で早期アクセス配信を開始）",
      capturedAt: "2026-09-29",
      title: { jp: "Japanese Ramen Simulator", cn: "Japanese Ramen Simulator", en: "Japanese Ramen Simulator" },
      genre: "マルチプレイ対応ラーメン店経営シミュレーション",
      platforms: ["PC (Steam)"],
      release: "2026-09-28（早期アクセス配信開始。PC（Steam）／Windows 10・11）",
      releasePrecision: "日",
      summary: "由东京独立工作室 Wild Dog 开发与发行、主打多人协作的拉面店经营模拟游戏，2026-09-28 9:00（JST）在 Steam 开启早期访问。最多 6 人联机（房间上限 10 人）共同经营一家拉面店，流程覆盖备料、煮面、摆配菜、端菜、接待与收尾清理；汤底温度、煮面时长、配菜摆法都会影响成品，基于物理的摆盘让每一碗都不完全相同。菜单还包括饺子、盖饭与讲究泡沫比例的啤酒。营业中会出现专门刁难的拉面评论家、盯上收银机的小偷以及突发火灾，需要用手里剑、灭火器等道具应对；玩家可自由布置厨房与座位的设备家具，用「My Design」自制海报与碗面图案，并访问朋友的店铺。空间语音会随距离与墙壁改变听感，也可雇佣 NPC 店员单人经营。上线前 Steam 愿望单突破 13 万件，早期访问定价 1,900 日元，首发两周 10% 折扣。",
      highlight: "【2026-09-28 早期アクセス開始】Wild Dog が PC（Steam）向けの早期アクセス配信を開始した（1,900 円、2 週間 10%OFF）。　Steam ウィッシュリストは発売前に 13 万件を突破し、開発チームはクローズドβでのフィードバック協力者に謝意を表明した。　1〜10 人対応（推奨 6 人）の協力型ラーメン店経営シムで、NPC 店員を雇えばソロでも経営できる。",
      console: {
        status: "2026年9月28日 早期アクセス配信開始（PC（Steam）／Windows 10・11）",
        os: ["Windows 10", "Windows 11"],
        monetization: "買い切り。早期アクセス版は 1,900 円（米国価格 14.99 ドル／英国 13.75 ポンド）。配信開始から 2 週間は 10%OFF",
        developer: "Wild Dog Inc.",
        publisher: "Wild Dog Inc.",
        region: "世界（日本語・英語・簡体字・繁体字・フランス語・イタリア語・ドイツ語・スペイン語・ポルトガル語・韓国語の 10 言語に対応）",
        distribution: "ダウンロード版（Steam）",
        stores: ["Steam"],
        preOrder: { open: false, since: "予約販売は行わず、Steam のウィッシュリスト登録で配信開始を告知する形態", reward: "配信開始から 2 週間の 10%OFF が実質のローンチ特典" },
        features: [
          "最大 6 人（ルーム上限 10 人）でのオンライン協力に対応したラーメン店経営シミュレーション。NPC 店員を雇えばソロでも営業できる",
          "仕込み・調理・盛り付け・接客・片付けまで一連の業務を再現し、麺の茹で時間・スープの温度・トッピングの配置が出来を左右する",
          "物理演算ベースの盛り付けにより、同じ注文でも一杯ごとに仕上がりが変わる",
          "営業中にラーメン評論家の来店・レジを狙う泥棒・突発的な火災などのイベントが発生し、手里剣や消火器で対処する",
          "厨房設備や家具を自由に配置でき、「My Design」でポスター・のれん・丼の絵柄を自作して友人の店を訪問できる"
        ],
        synopsis: "プレイヤーは仲間とともにラーメン店を切り盛りする。スープを仕込み、麺を茹で、トッピングを整えて一杯を作り、餃子や丼もの、ビールも提供しながら接客を回していく。売上を次の設備投資に回し、厨房と客席を自分好みに作り替えながら、理想の行列店を目指す。",
        ipSource: "オリジナル IP（Wild Dog Inc. の自社企画）",
        series: "Wild Dog Inc. は東京拠点のインディー開発スタジオで、『Keep Digging』を手がけたチーム。本作はその最新作にあたり、実在のラーメン店を取材して調理音の収録も行ったとされる",
        cast: "公式発表なし"
      },
      news: [
        { source: "Games Press（Wild Dog 公式プレスリリース：早期アクセス開始・価格・ウィッシュリスト 13 万件）", url: "https://www.gamespress.com/zh-CN/A-MULTIPLAYER-RAMEN-SHOP-SIMULATOR-WITH-ALMOST-TOO-MUCH-FREED-Wild-Dog" },
        { source: "Jemdo Game（早期アクセス開始の詳細・対応人数・収録内容）", url: "https://news.jemdogame.com/en/japanese-ramen-simulator-enters-early-access-today-on-pc" }
      ],
      videos: [
        { label: "早期アクセス トレーラー（Wild Dog 公式）", platform: "YouTube", url: "https://youtu.be/r7uAvTFB_JQ" },
        { label: "Steam ストアページ（プレイ映像・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/4968640/" }
      ],
      hype: {
        score: 51,
        signals: [
          "Steam ウィッシュリストが発売前に 13 万件を突破し、開発チームが公式に謝意を表明した",
          "英語圏のインディー系メディアが早期アクセス開始を報道。国内向けの大規模な発表は限定的",
          "協力型の経営シムというジャンルで、最大 6 人のオンライン協力と自由度の高い店舗設計が差別化点として紹介されている"
        ]
      },
      tags: ["PC", "シミュレーション", "協力プレイ", "早期アクセス", "インディー"]
    },

    {
      id: "iconology",
      kv: "assets/kv/iconology.jpg",
      kvSrc: "gonintendo.com",
      company: "Idea Factory (IFChronicle)",
      companyJp: "アイディアファクトリー株式会社（IFChronicle）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-30（新ブランド「IFChronicle」と第 1 弾タイトルを発表）",
      capturedAt: "2026-09-30",
      title: { jp: "ICONOLOGY（イコノロジー）", cn: "ICONOLOGY", en: "ICONOLOGY" },
      genre: "犯罪サスペンス・アドベンチャー（ビジュアルノベル）",
      platforms: ["Nintendo Switch", "Nintendo Switch Lite", "PC (Steam)"],
      release: "未定",
      releasePrecision: "未定",
      summary: "《ICONOLOGY》是 Idea Factory 于 2026-09-30 新设立的冒险游戏专门品牌「IFChronicle」的第 1 弹。舞台为近未来东京，警视厅极秘部队「先端技术搜查课」用脑活动可视化装置「White Cube」把嫌疑人的思维抽取成绘画，玩家以美术知识解读这些心象风景画，逼出动机与创伤。剧本由《PSYCHO-PASS》的深见真执笔，角色设计为《Fate/Grand Order》的悌太；多结局结构，读错画或选错选项会走向悬案与残酷坏结局。平台为 Nintendo Switch／Switch Lite／PC（Steam），发售日与价格未定；发售前自 10-14 起在一迅社《comic HOWL》开始漫画连载。",
      highlight: "【発表 2026-09-30】Idea Factory 新设冒险游戏专门品牌「IFChronicle」，同日公布第 1 弹《ICONOLOGY》：Nintendo Switch／Switch Lite／PC（Steam）向，发售日与价格未定，teaser 站与官方社交账号一并开设。　启用《PSYCHO-PASS》深见真（剧本）与《Fate/Grand Order》悌太（角色设计），并明确英・日・繁・简 4 语言同步 —— 老牌厂商借新品牌直接押注「全球同步」，与该公司过去「日本先行、后追本地化」的路线不同。",
      console: {
        status: "発売日未定（開発中）",
        os: ["Nintendo Switch", "Nintendo Switch Lite", "PC (Steam)"],
        monetization: "未発表",
        developer: "アイディアファクトリー株式会社",
        publisher: "アイディアファクトリー株式会社（IFChronicle）",
        region: "日本／世界同時（英語・日本語・繁体字・簡体字を同時対応予定）",
        distribution: "パッケージ／ダウンロード（Nintendo Switch、Steam）",
        stores: ["Nintendo Switch", "Steam"],
        features: [
          "脳活動可視化装置「White Cube」が出力する「心象風景画」を、美術の知識で読み解いて真相に迫る捜査パート",
          "被疑者は自分の思考を偽れないという設定のもと、絵から動機とトラウマを解読して「半落ち」の自供と物証を引き出す",
          "読み違いや選択ミスで未解決事件・残酷なバッドエンドに分岐するマルチエンディング構成",
          "先端技術捜査課の刑事たちとの交流と選択が、物語の結末と関係性を変える",
          "発売に先立ち、一迅社『comic HOWL』で 2026-10-14 からコミカライズ連載（作画：紗与イチ）が開始"
        ],
        synopsis: "近未来の東京。複雑化・凶悪化する犯罪に対抗するため、警視庁は極秘の「先端技術捜査課」を設け、被疑者の脳内イメージを絵画として抽出する装置「White Cube」を配備した。抽出された心象風景画を読み解ける人材は限られ、美大生の椿屋春歩がその才能を見出されて特別捜査官に招かれる。10 年前に両親を惨殺された未解決事件の呪縛を抱えながら、彼女は刑事たちと組み、被疑者の脳内という第二の現場で捜査を進める。",
        ipSource: "オリジナル IP（アイディアファクトリー／IFChronicle の自社企画）",
        series: "アイディアファクトリーが 2026-09-30 に設立したアドベンチャー専門ブランド「IFChronicle」の第 1 弾。同社は『ネプテューヌ』シリーズや女性向けブランド「オトメイト」で知られるが、IFChronicle は日本発のサスペンス／ミステリー ADV を世界市場へ出すことを目的に据えた新レーベル",
        cast: "公式発表なし（主要キャストは未発表。シナリオ＝深見真、キャラクターデザイン＝悌太 は発表済み）"
      },
      news: [
        { source: "GoNintendo（IFChronicle 設立と第 1 弾の発表・公式説明）", url: "https://gonintendo.com/contents/65544-crime-suspense-adventure-game-iconology-announced-for-switch" },
        { source: "TheDailyGame（発表内容と 4 言語同時展開の位置づけ）", url: "https://thedailygame.news/story/2026-09-30-idea-factory-announces-iconology-a-crime-suspense-visual-novel-from-psyc--35eb2edf" }
      ],
      videos: [
        { label: "発表トレーラー（GoNintendo 記事内に埋め込み）", platform: "GoNintendo", url: "https://gonintendo.com/contents/65544-crime-suspense-adventure-game-iconology-announced-for-switch" }
      ],
      hype: {
        score: 55,
        signals: [
          "『PSYCHO-PASS』の深見真、『Fate/Grand Order』の悌太という知名度の高いスタッフ 2 名を新ブランドの初手に据えた発表",
          "英・日・繁体字・簡体字の 4 言語同時対応を当初から明言し、英語圏メディアの報道が同日に広がった",
          "女性向けブランド「オトメイト」とは別レーベルで、同社が新規層を狙うサスペンス専門ブランドの第 1 弾"
        ]
      },
      tags: ["新作", "主机・PC", "ビジュアルノベル", "サスペンス", "アイディアファクトリー", "IFChronicle"]
    },

    {
      id: "digging-a-hole-together",
      kv: "assets/kv/digging-a-hole-together.jpg",
      kvSrc: "assets-prd.ignimgs.com",
      company: "松竹ゲームズ（松竹株式会社 ゲーム事業室）",
      companyJp: "松竹株式会社 ゲーム事業室（松竹ゲームズ）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-21（発売日 2026-12-04・価格 700 円を発表）",
      capturedAt: "2026-10-21",
      title: { jp: "A Game About Digging A Hole Together", cn: "A Game About Digging A Hole Together", en: "A Game About Digging A Hole Together" },
      genre: "掘削シミュレーション＋オンライン協力プレイ",
      platforms: ["PC (Steam / Epic Games Store / Xbox on PC)", "PlayStation 5", "Xbox Series X|S", "Nintendo Switch 2"],
      release: "2026-12-04（PC／PlayStation 5／Xbox Series X|S／Nintendo Switch 2）",
      releasePrecision: "日",
      summary: "《A Game About Digging A Hole Together》是 2025-02 发售、全球销量突破 100 万套的挖掘游戏《A Game About Digging A Hole》的续作，由松竹游戏事业室（松竹ゲームズ）与德国 rokaplay 于 2026-09-29 共同发表，2026-10-21 定档 12-04 发售、定价 700 日元，并确认加入 Xbox Game Pass。支持最多 4 人线上协力与跨平台联机，舞台从自家庭院搬到常夏海滩，地形与工具系统重做，并针对玩家反馈重调了整体手感与稳定性。开发由前作作者与奥地利维也纳的 Mipumi Games 共同担任。平台为 PC（Steam／Epic Games Store／Xbox on PC）・PS5・Xbox Series X|S・Nintendo Switch 2。",
      highlight: "【2026-10-21 発売日決定 2026-12-04】松竹ゲームズが、Mipumi Games 開発の協力型穴掘りアドベンチャー『A Game About Digging A Hole Together』を 2026 年 12 月 4 日に発売すると発表した。価格は 700 円で、Xbox Game Pass でも提供される。PC／PlayStation 5／Xbox Series X|S／Nintendo Switch 2 の 4 機種で、最大 4 人のオンライン協力とクロスプラットフォームに対応する。　前作『A Game About Digging A Hole』は 2025-02 に配信され世界 100 万本超。プレイヤーのレビューと要望を反映してゲーム全体の作りを見直し、より滑らかで安定した動作を実現したという。",
      console: {
        status: "2026-12-04 発売予定",
        os: ["PC (Windows)", "PlayStation 5", "Xbox Series X|S", "Nintendo Switch 2"],
        monetization: "買い切り 700 円。Xbox Game Pass でも提供",
        developer: "Mipumi Games（オーストリア・ウィーン）／ 前作の作者",
        publisher: "松竹ゲームズ（松竹株式会社 ゲーム事業室）／ rokaplay（ドイツ・ダルムシュタット）",
        region: "日本／北米／欧州（発表時点で地域限定の記述はなし）",
        distribution: "ダウンロード（Steam / Epic Games Store / Xbox on PC / PlayStation Store / Microsoft Store / Nintendo eShop）。パッケージ展開は未発表",
        stores: ["Steam", "Epic Games Store", "PlayStation Store", "Microsoft Store", "Nintendo eShop"],
        features: [
          "最大 4 人のオンライン協力プレイとクロスプレイに対応し、1 つの穴を一緒に掘り下げる",
          "舞台を前作の自宅の庭から常夏のビーチへ移し、地形・道具・ショップのシステムを一から再構築",
          "掘る→売る→装備を強化する→さらに深く掘る、という前作のコアループを維持",
          "水風船やパイナップル型の爆弾など、夏を意識した新ツールを追加",
          "所持金・積載量・道具の状態を示すゲージなど、探索の手触りを伝える UI を刷新"
        ],
        synopsis: "前作『A Game About Digging A Hole』は、買い取った家の庭に埋まった宝を求めて掘り進み、掘り出した鉱石や宝物を売って装備とバックパックを強化する掘削シミュレーション。続編はそのコアループを保ったまま、常夏のビーチを新舞台に据え、最大 4 人のオンライン協力に対応した。プレイヤーは同じ穴を協力して掘り下げ、層ごとに変化する地形と新しい道具を使って地下深くを目指す。",
        ipSource: "オリジナル IP。前作は Cyberwave（現 DoubleBee）が開発し、本作は前作の作者と Mipumi Games が共同で開発する",
        series: "シリーズ 2 作目。前作は 2025-02-07 に Steam で発売され、世界販売 100 万本超（報道により 120 万本超の数字もあり）、Steam レビュー約 1 万 9 千件で 89% が好評。松竹ゲームズにとっては海外インディーの続編を現地パブリッシャーと共同で出す事例",
        cast: "公式発表なし（固有のキャラクター設定は発表されていない）"
      },
      news: [
        { source: "4Gamer.net（発売日 2026-12-04・価格 700 円・Xbox Game Pass 対応）", url: "https://www.4gamer.net/games/046/G104608/20261021004/" },
        { source: "Quest Board.JP（発表内容・開発／発行体制の詳細）", url: "https://quest-board.jp/en/quests/a-game-about-digging-a-hole-together" },
        { source: "Polygon（発表と最大 4 人協力・トレーラー）", url: "https://www.polygon.com/a-game-about-digging-a-hole-with-friends-sequel-announcement-trailer" }
      ],
      videos: [
        { label: "発売日決定の報道と映像（4Gamer.net 記事内にトレーラーあり）", platform: "媒体", url: "https://www.4gamer.net/games/046/G104608/20261021004/" },
        { label: "発表トレーラー（Polygon 記事内に埋め込み）", platform: "Polygon", url: "https://www.polygon.com/a-game-about-digging-a-hole-with-friends-sequel-announcement-trailer" },
        { label: "公式リビールトレーラー（IGN 掲載）", platform: "IGN", url: "https://www.ign.com/videos/a-game-about-digging-a-hole-together-official-reveal-trailer" }
      ],
      hype: {
        score: 46,
        signals: [
          "前作が世界販売 100 万本超・Steam 89% 好評のヒット作で、続編発表そのものに既定の関心がある",
          "シリーズ最大の要望だったマルチプレイ対応を、発表時に明確な改善点として提示した",
          "Polygon・4Gamer.net・GAME Watch などが同日に報道し、英語圏を中心にカバレッジが広い",
          "Famitsu 読者期待榜への登場や国内向けの大型展開はまだ確認されていない"
        ]
      },
      tags: ["新作", "主机・PC", "協力プレイ", "シミュレーション", "松竹ゲームズ", "海外開発"]
    },
    {
      id: "isekai-rondo-otogi",
      kv: "assets/kv/isekai-rondo-otogi.jpg",
      kvSrc: "kemco.jp",
      company: "KEMCO",
      companyJp: "株式会社コトブキソリューション（開発：株式会社エクスクリエイト）",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-09-30（Google Play で事前登録、App Store で予約受付を開始）",
      capturedAt: "2026-09-30",
      title: { jp: "異世界輪舞 御伽 ～最弱ステで転生させられたけど、神も妖怪も祓い奉ります！～", cn: "异世界轮舞 御伽 ～虽被转生为最弱属性，神与妖怪皆由我祓除！～", en: "Isekai Rondo Otogi" },
      genre: "ターン制 RPG（異世界ファンタジー）",
      platforms: ["iOS", "Android", "Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "Xbox One", "PC (Steam)"],
      release: "未定（発売日・配信日未発表）",
      releasePrecision: "未定",
      summary: "KEMCO（コトブキソリューション）与开发方 EXE-CREATE 的 RPG 新作，2026-09-30 在 Google Play 开启事前登录、App Store 开启预约。主角ショウ被从ファクルタス抛到保留日本古风的异世界「ナカツノクニ」，与同伴失散、属性与被动技能几乎清零，还被诬陷后流放孤岛；遇见巫女ヨミ后走上「大阴阳师」之路。玩法以收集大量被动技能堆出压倒性强度，探索多层的「黄泉ダンジョン」，并在锻冶屋强化武具、靠农田提升能力。桃太郎、竹取物语等日本民间传说人物会登场。除 iOS／Android 外，同步公布 Nintendo Switch 2／Switch、PlayStation 5／4、Xbox、PC（Steam）版；发售日与收费形态尚未发表。",
      highlight: "【2026-09-30 事前登録開始】KEMCO が Google Play での事前登録と App Store での予約受付を開始した。前作『異世界輪舞』のショウを主人公に据え、日本古来の神話・妖怪を題材にしたターン制 RPG の続編。　iOS／Android に加えて Nintendo Switch 2／Nintendo Switch・PlayStation 5／4・Xbox・Steam まで同時展開する完全マルチプラットフォーム構成で、KEMCO の RPG ラインでは展開規模が大きい。発売日・価格・事前登録特典はいずれも未発表で、店舗側の受付だけが先行して始まった形。",
      news: [
        { source: "Games Press（KEMCO 公式プレスリリース・2026-09-30）", url: "https://www.gamespress.com/en-GB/RPG-Isekai-Rondo-Otogi-for-AndroidiOS-Isekai-Rondo-Otogi-is-now-availa" },
        { source: "KEMCO 公式サイト（作品ページ・日本語版）", url: "https://www.kemco.jp/game/isekai_otogi/ja/" },
        { source: "KEMCO 公式 お知らせ（2026 年 9 月・各種ストアのウィッシュリスト受付開始）", url: "https://www.kemco.jp/news/" }
      ],
      videos: [
        { label: "KEMCO 公式 PV（公式サイト掲載）", platform: "YouTube", url: "https://www.youtube.com/watch?v=oy8hyTOp0ow" },
        { label: "公式サイト（PV・あらすじ・スクリーンショット）", platform: "官方站", url: "https://www.kemco.jp/game/isekai_otogi/ja/" }
      ],
      hype: {
        score: 41,
        signals: [
          "KEMCO と EXE-CREATE の RPG ラインはスマートフォン向けを年間複数本供給する国内定番だが、事前登録者数や Famitsu 期待榜への登場はなく国内の話題量は限定的",
          "iOS・Android に加えて Nintendo Switch 2／Switch・PlayStation 5／4・Xbox・Steam まで同時展開する発表形態で、同社の RPG としては異例に展開規模が大きい",
          "公式 PV と公式サイトを公開し、日本古来の神話・妖怪を題材にした点は英語圏のプレスリリースでも前面に出された",
          "発売日・価格・事前登録特典がいずれも未発表で、期待度を測る国内指標が現時点では乏しい"
        ]
      },
      tags: ["新作", "跨平台", "手游", "RPG", "KEMCO"],
      mobile: {
        status: "事前登録受付中（発売日未発表）",
        os: ["iOS", "Android"],
        monetization: "未発表（KEMCO のスマートフォン向け RPG は買い切りが主流。ESRB の表記は In-Game Purchases／ランダムアイテムあり）",
        preReg: { open: true, since: "2026-09-30（Google Play で事前登録、App Store で予約受付を開始）", reward: "公式発表なし" },
        developer: "株式会社エクスクリエイト（EXE-CREATE）",
        publisher: "KEMCO（株式会社コトブキソリューション）",
        region: "日本／海外（KEMCO は日本語版と英語版を並行展開）",
        distribution: "App Store / Google Play（日本・海外）。家庭用は Nintendo Switch 2／Nintendo Switch・PlayStation 5／PlayStation 4・Xbox・PC（Steam）",
        payment: [],
        ipSource: "オリジナル IP（前作『異世界輪舞』の世界観を継ぐ KEMCO・EXE-CREATE の完全新作）",
        series: "KEMCO と EXE-CREATE が手がける RPG ライン（『アスディバインサーガ』『アルファディア』など）に連なる一作。前作『異世界輪舞』の主人公ショウが再び主人公を務める続編的位置づけ",
        features: [
          "最弱ステータスにリセットされた主人公ショウが、膨大な数の「パッシブスキル」を習得して無双する育成システム",
          "多層構造の「黄泉ダンジョン」を攻略し、鍛冶屋で武具を強化、畑で能力を伸ばす異世界生活パート",
          "桃太郎や竹取物語など日本の昔話の登場人物が暮らす異世界ナカツノクニを舞台にしたターン制バトル",
          "母国ファクルタスとナカツノクニ、二つの世界の危機を描くオリジナルストーリー",
          "iOS・Android から Nintendo Switch 2／Switch・PlayStation 5／4・Xbox・Steam まで同一内容で展開するマルチプラットフォーム構成"
        ],
        synopsis: "現代日本を思わせるファンタジー世界ファクルタスから、古き日本の面影を残す異世界ナカツノクニへ飛ばされた主人公ショウ。仲間とはぐれ、ステータスとパッシブスキルのほとんどを失ったうえ、濡れ衣を着せられて孤島へ流されてしまう。そこへ現れた巫女ヨミとの出会いをきっかけに、神も妖怪も跋扈するナカツノクニを救う大陰陽師への道が開かれていく。",
        cast: "公式発表なし"
      }
    },
    {
      id: "brigandine-abyss",
      kv: "assets/kv/brigandine-abyss.jpg",
      kvSrc: "shared.st.dl.eccdnx.com",
      company: "Happinet",
      companyJp: "株式会社ハピネット（開発：株式会社アドグローブ）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-08-26（PC（Steam）発売、翌 08-27 に家庭用機向け発売）",
      capturedAt: "2026-09-30",
      title: { jp: "ブリガンダイン アビス", cn: "圣骑士之战 深渊", en: "BRIGANDINE ABYSS" },
      genre: "ファンタジーウォーシミュレーション（ヘックス制 SRPG）",
      platforms: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC (Steam)"],
      release: "2026-08-26（PC（Steam）発売済み）／2026-08-27（Nintendo Switch 2・PlayStation 5・Xbox Series X|S 発売済み）",
      releasePrecision: "日",
      summary: "《Brigandine（圣骑士之战）》系列第 4 作，由日本 Adglobe 开发、Happinet 在日本发行、NIS America 负责海外发行。2026-08-26 在 PC（Steam）上线，08-27 登陆 Nintendo Switch 2／PlayStation 5／Xbox Series X|S，支持日语语音与简繁中文等 6 种语言。舞台为大陆 Meltitea：老牌强国 Solginat 的宰相发动政变、建立「新生 Abyssloa 帝国」，玩家从 6 个国家中择一出战。除 6 条剧情线的 Story Mode，另有可从 24 国中任选、胜利条件各异的 Mission Mode。战斗为六角格回合制，用 Command Points 编成带队武将与怪物，并靠高低差与 Rally 指令改变战局。制作人齋藤勝、导演山本真、角色设计河野純子／ニジハヤシ、音乐近藤嶺。",
      highlight: "【2026-08-27 発売】ハピネットが国内発売を担う『ブリガンダイン』シリーズ第 4 作（開発：株式会社アドグローブ）が、PC（Steam）8-26／家庭用機 8-27 に世界同時発売された。　前作『ブリガンダイン ルーナジア戦記』（2020）から 6 年ぶりの新作で、6 カ国のストーリーモードと 24 カ国のミッションモード、ヘックスの戦術バトル、リーダー撃破で部隊ごと消滅するパーマデス仕様を備える。海外発売は NIS America が担当し、日本語音声を含む 6 言語に対応。",
      news: [
        { source: "Enduins（世界同時発売とゲーム内容）", url: "https://www.enduins.com/?p=67332" },
        { source: "ハピネット 公式プレスリリース（世界同時発売決定・2026-02-13）", url: "https://www.happinet-games.com/release/260213/happinet0213.pdf" },
        { source: "ハピネット 公式プレスリリース（Steam 体験版配信開始）", url: "https://happinet-games.com/release/260525/happinet0525.pdf" },
        { source: "公式サイト（ブリガンダイン アビス）", url: "https://brigandine-abyss.happinet-games.com/" }
      ],
      videos: [
        { label: "公式トレーラー（ハピネット発表資料掲載）", platform: "YouTube", url: "https://youtu.be/dD_vigYaaoA" },
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/3211430/BRIGANDINE_ABYSS/" }
      ],
      hype: {
        score: 55,
        signals: [
          "1998 年の初代から続く国内定番 SRPG シリーズの 6 年ぶり新作で、発表時からシリーズファンの待望論があった",
          "河野純子（幻想水滸伝）・近藤嶺（大神／ファイアーエムブレム 風花雪月）・堀川将之（ファイアーエムブレム 蒼炎の軌跡）ら国内有名スタッフの参加が話題になった",
          "PCGamingWiki 掲載の批評スコアは Metacritic 70／OpenCritic 72（PC 版）と中位に落ち着き、発売 2 週間で開発元がフィードバック対応を表明している",
          "Famitsu の国内週販ランキング上位には入っておらず、国内での話題量は限定的"
        ]
      },
      tags: ["新作", "主机", "PC", "SRPG", "買い切り", "海外同時発売"],
      console: {
        status: "2026-08-27 発売済み（Nintendo Switch 2・PlayStation 5・Xbox Series X|S。PC（Steam）は 08-26 発売済み）",
        os: ["Nintendo Switch 2", "PlayStation 5", "Xbox Series X|S", "PC（Steam）"],
        monetization: "買い切り（地域価格制）。Steam では通常版と Deluxe Edition バンドルが販売されており、ストーリー DLC の予定は発表されていない",
        developer: "株式会社アドグローブ（Adglobe Inc.）",
        publisher: "株式会社ハピネット（日本）／NIS America, Inc.（海外）",
        region: "日本／北米／欧州ほか世界同時（日本語・英語・フランス語・ドイツ語・簡体中文・繁体中文の 6 言語、日本語はフルボイス）",
        distribution: "パッケージ版・ダウンロード版（Nintendo Switch 2・PlayStation 5・Xbox Series X|S はダウンロード版が中心、Xbox はデジタルのみ）",
        stores: ["Steam", "PlayStation Store", "Nintendo eShop", "Microsoft Store"],
        preOrder: {
          open: false,
          since: "2026-08-26／08-27 に発売済みのため予約受付は終了",
          reward: "予約特典は公式発表なし。Steam の Deluxe Edition バンドルに追加コンテンツを同梱"
        },
        features: [
          "6 つの国からひとつを選んで戦う Story Mode と、24 カ国から自由に選べる Mission Mode の 2 本立て",
          "最大 3 部隊のリーダーと、Command Points の範囲で従えるモンスターによるパーティ編成",
          "Organization Phase で拠点開発・兵士雇用・強化を行い、Attack Phase で隣国へ侵攻する 2 段階ターン制",
          "ヘックス（六角形）マップ上のターン制戦闘。フィールドの高低差と Rally コマンドが戦術の幅を広げる",
          "リーダーが倒れると部隊ごと消滅し、モンスターも失われるパーマデス仕様（トークンによる復活は可能）"
        ],
        synopsis: "かつて『ブリガンダイン』の魔法鎧がアビスローア帝国の野望を打ち砕いてから 200 年。大陸最大の強国ソルジュナート王国で宰相ケイオスルスが謀反を起こし、「新生アビスローア帝国」が建国される。プレイヤーは大陸内 6 勢力のいずれかの指導者となり、モンスターを従えて新帝国の侵攻に立ち向かう。",
        ipSource: "『ブリガンダイン』シリーズ（ハピネット）。1998 年の初代『ブリガンダイン レジェンド オブ フォーセナ』から続くシリーズの第 4 作にあたる",
        series: "前作『ブリガンダイン ルーナジア戦記』（2020）の流れをくむシリーズ最新作。プロデューサー 齋藤勝、ディレクター 山本真、シナリオ 松野出、キャラクターデザイン 河野純子／ニジハヤシ、音楽 近藤嶺",
        cast: "公式発表なし"
      }
    },
    {
      id: "kinnikuman-muscle-tag-match-reiwa",
      kv: "assets/kv/kinnikuman-muscle-tag-match-reiwa.jpg",
      kvSrc: "is1-ssl.mzstatic.com",
      company: "Bandai Namco",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-09（配信開始）",
      capturedAt: "2026-11-09",
      title: { jp: "キン肉マン マッスルタッグマッチ 令和復活編", cn: "金肉人 摔角大赛 令和复活篇", en: "Kinnikuman Muscle Tag Match: Reiwa Fukkatsu-hen" },
      genre: "タッグ対戦アクション（買い切り・Bluetooth 2P対戦対応）",
      platforms: ["iOS", "Android"],
      release: "2026-11-09（iOS／Android。各 1,000 円・税込の買い切り）",
      releasePrecision: "日",
      summary: "万代南梦宫娱乐把 1985 年在红白机（FC）发售的动作游戏《キン肉マン マッスルタッグマッチ》强化后搬到手机平台的新作，2026-10-01 随事前登录开跑一并发表。玩法沿袭原作：从擂台上选两名超人组队，接住ミートくん抛出的「命の玉」即可发动必杀技，攻防节奏保留当年的手感。作为强化点，参战超人由原作的 8 名扩充到 50 名，并首次实装蓝牙通信的 2 人对战。售价 1,000 日元（含税）、买断制、没有转蛋与道具课金。官方同日启动「キン肉マン 超人総選挙2026」（10-01〜10-12），得票第 1〜20 名、第 29 名与第 50 名的超人将取得参战资格，结果预定刊于 11-09 发售的《週刊プレイボーイ》第 47 期。",
      highlight: "【11-09 配信開始】バンダイナムコエンターテインメントが『キン肉マン マッスルタッグマッチ 令和復活編』を App Store／Google Play で配信開始した（各 1,000 円・税込の買い切り）。　参戦超人は「超人総選挙2026」の上位20名に29位・50位を加え、ゆでたまご両先生と安元洋貴・稲田徹の推薦分を合わせて50名。原作どおりミートくんの「命の玉」で必殺技が発動し、Bluetooth で 2P 対戦もできる。",
      news: [
        { source: "4Gamer（配信開始・価格・50 超人・Bluetooth 2P 対戦）", url: "https://www.4gamer.net/games/046/G104685/20261109032/" },
        { source: "gamebiz（配信開始・超人総選挙2026 の結果と推薦超人の内訳）", url: "https://gamebiz.jp/news/435263" },
        { source: "公式サイト（製品概要：買い切り 1,000 円・配信日 2026-11-09）", url: "https://kin29man-mtm.bn-ent.net/" },
        { source: "App Store（日本ストア・配信ページ）", url: "https://apps.apple.com/jp/app/id6775757720" },
        { source: "Google Play（日本ストア・配信ページ）", url: "https://play.google.com/store/apps/details?id=com.bandainamcoent.muscletagmatch" }
      ],
      videos: [
        { label: "公式サイト（PV・操作方法・リング紹介）", platform: "公式サイト", url: "https://kin29man-mtm.bn-ent.net/" },
        { label: "App Store ストアページ（PV・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6775757720" },
        { label: "4Gamer 記事（プロモーションムービー埋め込み）", platform: "媒体", url: "https://www.4gamer.net/games/046/G104685/20261109032/" }
      ],
      hype: {
        score: 66,
        signals: [
          "1985 年のファミコン定番作を約 41 年ぶりにスマートフォンへ復活させる企画で、当時遊んだ世代の懐古需要が大きい",
          "「超人総選挙2026」で参戦超人をファン投票で決める仕組みが話題を集め、投票は 10-12 まで実施される",
          "原作漫画はシリーズ累計 8,500 万部を突破し、連載は現在も『週刊プレイボーイ』で継続中",
          "価格 1,000 円の買い切りでガチャを排した点が歓迎される一方、配信は日本国内のみで海外展開は未発表"
        ]
      },
      tags: ["IP授权", "手游", "买断制", "Bandai Namco", "キン肉マン"],
      mobile: {
        status: "配信中（2026-11-09 配信開始・買い切り 1,000 円）",
        os: ["iOS", "Android"],
        monetization: "買い切り 1,000 円（税込）。ガチャおよびアイテム課金はなし",
        preReg: { open: false, since: "2026-10-01", reward: "事前登録キャンペーンは配信開始に伴い終了。買い切りアプリのため人数マイルストーン型の特典配布はなし" },
        developer: "バンダイナムコエンターテインメント（個別の開発会社名は非公表）",
        publisher: "バンダイナムコエンターテインメント",
        region: "日本（海外配信は未発表）",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        ipSource: "©ゆでたまご・東映アニメーション／©ゆでたまご・集英社・キン肉マン製作委員会／©Bandai Namco Entertainment Inc.。原作はゆでたまご（嶋田隆司・中井義則）の漫画『キン肉マン』（1979 年連載開始、シリーズ累計 8,500 万部超）。",
        series: "1985 年にバンダイから発売されたファミコン用『キン肉マン マッスルタッグマッチ』の強化移植作。スマートフォン向け『キン肉マン』ゲームとしては近年で最大規模の参戦人数となる。",
        features: [
          "8 名から 50 名へ拡大した参戦超人（一部は超人総選挙2026 の結果で決定）",
          "Bluetooth 通信による 2 人同時対戦",
          "ミートくんの投げる「命の玉」を取ると必殺技が発動する原作準拠のシステム",
          "1985 年版のタッグチーム戦を踏襲した操作とルール",
          "買い切り 1,000 円でガチャなし"
        ],
        synopsis: "キン肉星から来た落ちこぼれ超人・キン肉マンと仲間たちが、タッグを組んでリング上の敵超人と戦う。プレイヤーは 2 名の超人を選んでタッグを組み、相手チームを倒す。原作どおり、ミートくんが投げ入れる「命の玉」を取ると必殺技が発動し、一撃で形勢が変わる。",
        cast: "公式発表なし"
      }
    },
    {
      id: "invokyr",
      kv: "assets/kv/invokyr.jpg",
      kvSrc: "game.shochiku.co.jp",
      company: "松竹ゲームズ（松竹株式会社 ゲーム事業室）",
      companyJp: "松竹株式会社 ゲーム事業室（松竹ゲームズ）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-08（Steam で早期アクセス配信を開始。松竹ゲームズが共同発売を担当）",
      capturedAt: "2026-10-08",
      title: { jp: "Invokyr", cn: "勇敢者之试炼：Invokyr", en: "Invokyr" },
      genre: "協力型サバイバルホラー（呪われたボードゲーム、最大 6 人オンライン協力）",
      platforms: ["PC (Steam)"],
      release: "2026-10-08（Steam 早期アクセス配信開始。PC（Steam）／Windows）",
      releasePrecision: "日",
      summary: "由法国里尔独立工作室 Ludogram 开发、松竹游戏事业室（松竹ゲームズ）担任联合发行的合作生存恐怖游戏，2026-10-08 17:00（JST）在 Steam 开启早期访问，定价 1,200 日元。舞台是一副被诅咒的棋盘：玩家受神秘「游戏管理员」操控，靠掷骰前进，在不断变换的噩梦场景、致命陷阱与诅咒中设法抵达终点。收录 15 种以上怪物与 20 种以上随机事件，12 种以上效果各异的骰子、可换取能力的诅咒雕像，以及强化道具与装置会随每局规则变化。最多 6 人联机协作，也能在危急时抛下队友。Demo 自 2026 年 6 月上线以来累计下载突破 100 万次。",
      highlight: "【2026-10-08 早期アクセス配信開始】松竹ゲームズが共同発売を担う Ludogram（フランス）開発の協力型サバイバルホラー『Invokyr』が、Steam で 17:00（JST）に早期アクセス配信を開始した（1,200 円・税込）。　体験版は 2026 年 6 月の公開以降、世界累計 100 万ダウンロードを突破。開発はフランス側が担いつつ日本側が発売に関与する体制で、松竹ゲームズの海外インディー共同発売路線の延長線上にある。",
      news: [
        { source: "松竹ゲームズ 公式ニュース（早期アクセス配信日・日本語タイトル確定・共同発売の発表）", url: "https://game.shochiku.co.jp/news/a-6-player-cooperative-survival-horror-game-invokyr-early-access-release-set-for-thursday-october-8th/" },
        { source: "Steam ストアページ（Invokyr）", url: "https://store.steampowered.com/app/3883570/Invokyr" },
        { source: "Ludens Media（配信日・価格・体験版 100 万ダウンロード）", url: "https://www.ludens.com.tw/invokyr-steam-early-access-1-million-downloads" }
      ],
      videos: [
        { label: "Steam ストアページ（アナウンストレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/3883570/Invokyr" }
      ],
      hype: {
        score: 54,
        signals: [
          "体験版が 2026 年 6 月の公開以降、世界累計 100 万ダウンロードを突破し、レビューも高評価を維持している",
          "Steam Next Fest（2026 年 6 月）で注目を集め、早期アクセス前から日本語を含む 13 言語対応が告知されている",
          "最大 6 人のオンライン協力と、味方を切り捨てるかどうかの選択を組み込んだ協力型サバイバルホラーという題材が配信者と相性が良い",
          "日本側は松竹ゲームズが共同発売を担当するが、開発はフランスの Ludogram が主体で、国内スタジオの企画ではない"
        ]
      },
      tags: ["新作", "PC", "早期アクセス", "サバイバルホラー", "海外開発"],
      console: {
        status: "2026-10-08 早期アクセス配信開始（PC（Steam））",
        os: ["Windows 10", "Windows 11"],
        monetization: "買い切り。早期アクセス版は 1,200 円（税込）。追加課金の予定は発表されていない",
        developer: "Ludogram（フランス・リール、2020 年設立、約 20 名）",
        publisher: "Ludogram／松竹ゲームズ（松竹株式会社 ゲーム事業室）",
        region: "世界（日本語・英語・フランス語・ドイツ語・スペイン語・イタリア語・韓国語・簡体字・繁体字・ポルトガル語・ポーランド語・ロシア語・ウクライナ語の 13 言語に対応）",
        distribution: "ダウンロード版（Steam）。早期アクセス中は無料の体験版も配信",
        stores: ["Steam"],
        preOrder: { open: false, since: "早期アクセス配信のため予約販売はなし。配信前は Steam で無料の体験版を公開していた", reward: "公式 SNS のキャンペーン（2026-10-03〜10-07）で、Steam キー 3 本組を抽選 10 名に配布" },
        features: [
          "呪われたボードゲームを舞台に、神秘的な「ゲームマスター」の支配下でサイコロを振って進む協力型サバイバルホラー",
          "15 種以上のモンスターと 20 種以上のイベントを収録し、サイコロの目ごとにルールと状況が変化する",
          "効果の異なる 12 種以上の特殊なサイコロ、危険と引き換えに能力を得る呪いの像、強化アイテムを使い分ける",
          "最大 6 人のオンライン協力に対応。共闘の途中で仲間を見捨てるかどうかの選択も仕様に組み込まれている",
          "ジャングル・氷山・巨大なおもちゃ箱など、ボードを取り巻く迷宮が層ごとに変化する"
        ],
        synopsis: "プレイヤーは呪われた 1970 年代のボードゲームに閉じ込められた者たちとなり、恨みを抱く「ゲームマスター」の支配する館から脱出を目指す。サイコロを振って盤上を進み、召喚される怪物・罠・呪いをかわしながら終点にたどり着ければ自由を得られる。ただし毎回のサイコロが新たな脅威を呼び込み、館の構造も一局ごとに変化する。",
        ipSource: "オリジナル IP（Ludogram の自社企画）",
        series: "Ludogram にとって初の早期アクセス配信タイトル。体験版は Steam Next Fest 2026 年 6 月版に出展され、公開後 1 か月で世界 100 万ダウンロードを突破した",
        cast: "公式発表なし"
      }
    },
    {
      id: "angelian-trigger",
      kv: "assets/kv/angelian-trigger.jpg",
      kvSrc: "shared.akamai.steamstatic.com",
      company: "PiXEL",
      companyJp: "PiXEL CO., LTD.",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-05（Steam 版 2026-12-10 発売と PlayStation 5 版 2027 年を発表）",
      capturedAt: "2026-10-08",
      title: { jp: "アンシェリアントリガー", cn: "Angelian Trigger", en: "Angelian Trigger" },
      genre: "疑似 3D シューティング（レールシューター、スコアアタック）",
      platforms: ["PC (Steam)", "PlayStation 5", "Nintendo Switch"],
      release: "2026-12-10（PC（Steam）版 発売予定）／2027 年（PlayStation 5 版 予定）。Nintendo Switch 版は 2024-12-12 に日本で発売済み",
      releasePrecision: "日",
      summary: "由日本 PiXEL 自主开发与发行的伪 3D 射击游戏，2026-10-05 宣布从 Nintendo Switch 独占拓展到 PC 与 PS5：Steam 版 2026-12-10 发售，PS5 版预定 2027 年。作品最早于 2024-12-12 在日本 Switch 平台推出，本次把 Steam 商店页的语言列表收窄为日语、删去原本标注的英语支持。玩法致敬 1980 年代《Space Harrier》《Burning Force》《Night Striker》一类的模拟 3D 射击：玩家以背后视点操控主角在 3D 关卡中奔跑跳跃并向画面深处射击；两位女主 Mia 与 Sheryl 分别拥有二段跳＋双手枪与滞空＋大型火炮的不同操作，另有支援机器人 O-P2、后方掩护射击、力场与可锁定多个敌人的追踪激光。行星各 4 关、故事与街机模式合计 24 关。ED 主题曲为森川美穂的新曲「Believe」，收录于 2026-10-21 发售的专辑《Roots and Wings》。",
      highlight: "【2026-10-05 発表】PiXEL CO., LTD. が疑似 3D シューティング『アンシェリアントリガー』の Steam 版を 2026-12-10 に発売し、PlayStation 5 版を 2027 年に投入すると発表した。　本作は 2024-12-12 に日本国内の Nintendo Switch 向けに先行発売された自社 IP の移植・展開で、エンディング主題歌が森川美穂の新曲「Believe」（2026-10-21 発売のアルバム『Roots and Wings』収録）に決まったことも併せて公表された。",
      news: [
        { source: "Quest Board.JP（ED 主題歌「Believe」と発売スケジュール・ゲーム内容）", url: "https://quest-board.jp/en/quests/steam-playstation5-believe-000000006-000183676" },
        { source: "Steam ストアページ（アンシェリアントリガー）", url: "https://store.steampowered.com/app/3428830/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/3428830/" }
      ],
      hype: {
        score: 44,
        signals: [
          "1980 年代アーケードの疑似 3D シューティングを現行機向けに作り直す企画で、レトロ STG 層からの支持が中心",
          "Nintendo Switch 版は 2024-12 に日本国内限定で発売済みで、今回は PC（Steam）と PS5 への展開発表にあたる",
          "エンディング主題歌が森川美穂の新曲「Believe」に決定し、同曲を収録したアルバム『Roots and Wings』（10-21）と連動する発表が行われた",
          "Steam 版の対応言語が日本語のみに絞られ、当初記載のあった英語対応が外された点は公式に説明されていない"
        ]
      },
      tags: ["更新", "主机", "PC", "STG", "移植", "自社IP"],
      console: {
        status: "PC（Steam）版 2026-12-10 発売予定／PlayStation 5 版 2027 年予定（Nintendo Switch 版は 2024-12-12 に日本で発売済み）",
        os: ["Windows 10 以降", "PlayStation 5", "Nintendo Switch"],
        monetization: "買い切り。価格は未発表（Steam ストアページでウィッシュリスト登録を受付中）",
        developer: "PiXEL CO., LTD.",
        publisher: "PiXEL CO., LTD.",
        region: "日本（Steam 版の対応言語は日本語のみ。PS5 版の言語対応は未発表）",
        distribution: "ダウンロード版（Steam）。Nintendo Switch 版は国内のパッケージ／ダウンロードで発売済み",
        stores: ["Steam"],
        preOrder: { open: false, since: "Steam ストアページは公開済み。予約販売の開始時期は未発表", reward: "公式発表なし" },
        features: [
          "1980 年代の疑似 3D シューティング（『スペースハリアー』『バーニングフォース』『ナイトストライカー』など）へのオマージュを掲げた 3D シューティング",
          "二段ジャンプと二丁拳銃のミア、浮遊と大型キャノンのシェリルという操作の異なる 2 人の主人公",
          "支援ロボット O-P2 による後方からの援護射撃とフォースフィールド",
          "複数の敵を同時にロックオンできるホーミングレーザーと、集団撃破によるボーナス得点",
          "各惑星 4 ステージ構成で、ストーリーモードとアーケードモードを合わせて全 24 ステージ"
        ],
        synopsis: "惑星ガラドシークの大都市ワティにあるイームズ探偵事務所。浮気調査や失踪人捜索といった小さい案件に追われる日々の中、匿名の依頼人が緑の惑星サリウスへの調査を持ち込む。依頼が匿名であることに不穏さを覚えつつ飛び立ったミアとシェリルは、惑星産業大臣ワスリアが管轄するサリウスで大きな陰謀に踏み込んでいく。",
        ipSource: "オリジナル IP（PiXEL CO., LTD. の自社企画）。『Wing of the Asteria』などレトロ調 STG を手がけてきた同社の新規 IP にあたる",
        series: "Nintendo Switch 版が 2024-12-12 に日本国内で発売されたシリーズ初作。今回の発表で PC（Steam）2026-12-10・PlayStation 5 2027 年への展開が確定した",
        cast: "公式発表なし"
      }
    },
    {
      id: "pixelheroscramble-plus",
      kv: "assets/kv/pixelheroscramble-plus.jpg",
      kvSrc: "shared.akamai.steamstatic.com",
      company: "One or Eight",
      companyJp: "One or Eight INC.（本社：東京都千代田区）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-07（公式プレスリリースで新作を告知し、Steam 体験版を配信開始）",
      capturedAt: "2026-10-08",
      title: { jp: "PixelHeroScramble Plus", cn: "像素英雄大混战 Plus", en: "PixelHeroScramble Plus" },
      genre: "固定ルート型タワーディフェンス（ピクセルアート）",
      platforms: ["PC (Steam)", "Nintendo Switch"],
      release: "2026-12-01（PC（Steam）／Nintendo Switch。Steam のストア表記は 11-30）",
      releasePrecision: "日",
      summary: "由东京的 One or Eight INC. 自主开发与发行的像素风固定路线塔防游戏，2026-10-07 公布新作情报并同步在 Steam 上线体验版。玩家把 60 种以上可解锁的兵种配置在固定路线上，通过阻挡、异常状态、回复与增益等不同职能的组合阻止敌群推进，并在关键时刻发动「EX 技能」扭转战局；另有只能使用一次的道具可用作救场。舞台涵盖城市、草原、沙漠等环境，难度分 Normal／Hard／Challenge 三档，Challenge 会附加特殊限制。支持单人游玩，体验版存档可继承到正式版，并预定参加 Steam Next Fest 2026 年 10 月版（10-19〜10-26）。",
      highlight: "【2026-10-07 発表】東京拠点の One or Eight INC. が、ピクセルアートの固定ルート型タワーディフェンス『PixelHeroScramble Plus』を発表し、Steam で無料体験版の配信を開始した。　製品版は PC（Steam）と Nintendo Switch 向けに 2026-12-01 発売予定で、体験版のセーブデータは製品版へ引き継げる。Steam Next Fest 2026 年 10 月版（10-19〜10-26）への参加も告知されている。",
      news: [
        { source: "Games Press（One or Eight INC. 公式プレスリリース：新作告知・体験版 10-07 配信・12-01 発売）", url: "https://www.gamespress.com/zh-CN/New-Tower-Defense-Game-PixelHeroScramble-Plus" },
        { source: "Steam ストアページ（PixelHeroScramble Plus）", url: "https://store.steampowered.com/app/4059620/" },
        { source: "Retro News（体験版の内容と発売日・価格の見込み）", url: "https://www.retronews.com/pixelheroscramble-plus-demo" }
      ],
      videos: [
        { label: "リビールトレーラー（公式）", platform: "YouTube", url: "https://youtu.be/nkfeFzcNC7Y" },
        { label: "Steam ストアページ（スクリーンショット・先行予告）", platform: "Steam", url: "https://store.steampowered.com/app/4059620/" }
      ],
      hype: {
        score: 34,
        signals: [
          "タワーディフェンスとしては珍しい「固定ルート型」を軸に据え、60 種以上のユニットと EX 技能の組み合わせを売りにする",
          "東京拠点の One or Eight INC. が自社で開発・発売まで担う国内インディーで、日本語・英語・簡体字・繁体字の 4 言語に対応する",
          "体験版は Steam Next Fest 2026 年 10 月版（10-19〜10-26）への参加を告知しており、期間中に露出が増える見込み",
          "国内の大手媒体による報道はまだ限定的で、日本国内での話題量は現時点で小さい"
        ]
      },
      tags: ["新作", "主机", "PC", "タワーディフェンス", "国内インディー"],
      console: {
        status: "2026-12-01 発売予定（PC（Steam）／Nintendo Switch）。Steam では 10-07 から無料体験版を配信中",
        os: ["Windows 10（64bit）", "Windows 11（64bit）", "Nintendo Switch"],
        monetization: "買い切り。価格は各ストアの製品ページを参照（報道では 6 ドル前後とされる）",
        developer: "One or Eight INC.",
        publisher: "One or Eight INC.",
        region: "世界（日本語・英語・簡体字・繁体字に対応。日本語は音声・テキスト、他はテキストのみ）",
        distribution: "ダウンロード版（Steam／Nintendo eShop）。パッケージ展開は未発表",
        stores: ["Steam", "Nintendo eShop"],
        preOrder: { open: false, since: "Steam ではウィッシュリスト登録を受付中。予約販売の開始は未発表", reward: "公式発表なし" },
        features: [
          "敵が決まったルートを進む「固定ルート型」のタワーディフェンスで、どのユニットをどこに置くかの配置と入れ替えが戦術の中心",
          "進行に応じて解放される 60 種以上のユニット（複数の敵を止める防御型、状態異常をまく型、回復・支援型など）",
          "発動のタイミングが勝敗を分ける「EX 技能」。隕石攻撃やバリア展開などで形勢を覆す",
          "1 回限りで戦況を変える「アイテム」を用意し、タワーディフェンス初心者でも詰まりにくい設計",
          "街・草原・砂漠など舞台が変化し、難易度は Normal／Hard／Challenge の 3 段階。Challenge は特殊な制限が付く"
        ],
        synopsis: "プレイヤーは押し寄せるピクセルの敵群に対して、解放したユニットを固定ルート上に配置して防衛する。敵を倒して得た資金でユニットの強化や入れ替えを行い、ボスが待つステージ終端まで突破されないように戦う。60 種以上のユニットの相性を見つけることが攻略の鍵になる。",
        ipSource: "オリジナル IP（One or Eight INC. の自社企画）",
        series: "One or Eight INC. の自社開発・自社発売タイトル。本社は東京都千代田区に置かれ、自社コンテンツの制作を事業の柱とする",
        cast: "公式発表なし"
      }
    },
    {
      id: "anomalith",
      kv: "assets/kv/anomalith.jpg",
      kvSrc: "automaton-media.com",
      company: "FuRyu",
      companyJp: "株式会社フリュー",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-29（発売）",
      capturedAt: "2026-10-29",
      title: { jp: "アノマリス/ANOMALITH", cn: "ANOMALITH（アノマリス）", en: "ANOMALITH" },
      genre: "サバイバルTPS（ホラー）",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "PC (Steam)"],
      release: "2026-10-29（発売済み。PlayStation 5／Nintendo Switch 2／PC（Steam））",
      releasePrecision: "日",
      summary: "FuRyu 首款自研自发本格第三人称生存射击。舞台是「昭和从未结束」的架空日本：被称作「異界」的异常空间毫无征兆地出现，17 岁的水無月玲緒奈为寻找失踪的挚友加入政府「特別危険区画対策室」，成为潜入异界的调查员。玩法采取「潜入—回收—归还」的撤离射击循环，弹药与背包格都有限，必须在带什么进去、带什么回来之间取舍；除枪械外还能发动 12 种「異形化スキル」进行近身战。基地内可用异界带回的异体物强化武器与装备，外观与数值分离、共 9 个部位 300 件以上。剧本田中罗密欧、角色设计 MON、作曲北村友香。2026-10-29 在 PS5／Nintendo Switch 2／PC（Steam）发售，通常版 8,580 日元，「DIGITAL DELUXE EDITION」与「危険地帯対策室 BOX」各 12,100 日元（均含税），对应日语、英语、简体中文、繁体中文、韩语 5 种语言。",
      highlight: "【2026-10-29 発売】予定どおり本日 10-29、PlayStation 5／Nintendo Switch 2／PC（Steam）の 3 機種で発売された。Steam は 11-11 まで 10% オフ、早期購入特典『遺失物統轄機構』コラボセットと『Peripeteia』との 10% バンドルも同時展開。　発売に合わせてローンチトレーラーと MON 描き下ろしの記念イラストが公開され、プロデューサー城戸剛のレターで Steam ウィッシュリストが 13 万件を突破したことが明かされた。体験版は本編の約 1 割相当で、フリュー初の本格 TPS が実際に発売にこぎ着けた形になる。",
      news: [
        { source: "Steam 公式ニュース（発売告知・プロデューサー・レター／ウィッシュリスト 13 万件）", url: "https://store.steampowered.com/news/app/4017880/view/679639664218341786" },
        { source: "Anime News Network（フリュー公式プレスリリース：発売・価格・特典）", url: "https://www.animenewsnetwork.com/press-release/2026-10-28/survive-logic-defying-monstrosities-in-anomalith-the-first-survival-horror-shooter-from-bishoujo-/.243276" },
        { source: "Quest Board.JP（正式体験版の配信内容・価格・ガイドライン）", url: "https://quest-board.jp/en/quests/anomalith-3" },
        { source: "AUTOMATON（プロデューサー城戸剛インタビュー：開発経緯と参考作品）", url: "https://automaton-media.com/en/interviews/liminal-space-third-person-shooter-anomalith-draws-inspiration-from-resident-evil-and-escape-from-tarkov-while-embracing-an-anime-girl-retro-japanese-worldview-we-talk-to-the-producer" },
        { source: "Gematsu（作品概要・スタッフ・対応機種）", url: "https://www.gematsu.com/games/anomalith" }
      ],
      videos: [
        { label: "公式 X（@AnomalyZCO）", platform: "X", url: "https://x.com/AnomalyZCO" },
        { label: "Steam ストアページ（ANOMALITH）", platform: "Steam", url: "https://store.steampowered.com/app/4017880/ANOMALITH/" }
      ],
      hype: {
        score: 68,
        signals: [
          "発売日の時点で Steam のウィッシュリストが 13 万件を突破（プロデューサー・レター）。発表時 1 万件から 4 か月で約 13 倍に伸びた",
          "フリュー初の本格 TPS で、脚本・田中ロミオ、キャラクターデザイン・MON、音楽・北村友香という布陣が発表時から注目を集めた",
          "Steam のウィッシュリストは発表から 1 日で 1 万件、2026-05-30 に 3 万件を突破。日本国外からの反応が特に大きい",
          "正式体験版は発売 3 週間前に PS5／Switch 2／Steam の 3 機種で同時配信され、5 言語のファンキットと投稿ガイドラインも用意された",
          "一方でフリューの TPS 開発は初めてで、発表当初はゲームプレイの品質を不安視する声も上がっていた"
        ]
      },
      tags: ["新作", "主机", "サバイバルTPS", "オリジナルIP", "ホラー"],
      console: {
        status: "2026-10-29 発売済み（PS5／Nintendo Switch 2／Steam。Steam は 2026-11-11 まで 10% オフ、早期購入特典も同日まで）",
        os: ["PlayStation 5", "Nintendo Switch 2", "Windows 11"],
        monetization: "買い切り。通常版 8,580 円（税込）、DIGITAL DELUXE EDITION／危険地帯対策室 BOX 各 12,100 円（税込）",
        developer: "株式会社ウイニングエンターテインメントグループ（旧ナツメアタリ）",
        publisher: "株式会社フリュー",
        region: "日本／北米／欧州ほか世界同時（日本語・英語・簡体字・繁体字・韓国語の 5 言語に対応）",
        distribution: "ダウンロード版（PlayStation Store／Nintendo eShop／Steam）。北米では PS5 のパッケージ版も 2026-11-12 に発売予定",
        stores: ["PlayStation Store", "Nintendo eShop", "Steam"],
        features: [
          "「異界」と呼ばれる異常空間へ潜り、物資を回収して帰還するサバイバル TPS。弾薬とインベントリの枠が限られ、持ち帰る物の取捨選択が攻略の中心になる",
          "銃器はアタッチメントでカスタマイズ可能。撃破した異形から得た異体物を使い、攻守にわたる「異形化スキル」を習得・強化する",
          "反転した重力の団地、終わらない列車など、昭和レトロの日常空間がねじれた「リミナルスペース」を舞台にした探索",
          "9 か所・300 件以上の衣装パーツを用意し、見た目と装備ステータスを切り離して着替えられる",
          "拠点では武器・装備の開発・強化、仲間との会話、200 件以上の調査報告書の収集により世界観と事件の背景が明かされる"
        ],
        synopsis: "20XX 年、日本。予兆なく「異界」と呼ばれる異常空間が出現し、政府の特別危険区画対策室でも発生源の解明も撃退もできないままだった。親友のありさが異界に取り残されたことをきっかけに、17 歳の水無月玲緒奈は調査員となる。初の潜入で多数の調査員が犠牲になるなか、彼女は異形に触れたことで特異な力に目覚め、唯一の生還者として異界の深部へと向かう。",
        ipSource: "フリューとウイニングエンターテインメントグループによる完全新規 IP（既存 IP のライセンスではない）",
        series: "新規 IP でシリーズ化はされていない。フリューとしては初の本格的な三人称シューティングで、プロデューサーは同社の城戸剛。2026-05 に発表され、2026-10-29 に PS5／Nintendo Switch 2／Steam で世界同時発売された"
      }
    },
    {
      id: "hololive-mahjong-holojan",
      kv: "assets/kv/hololive-mahjong-holojan.jpg",
      kvSrc: "公式サイト",
      company: "COVER × Aiming",
      companyJp: "カバー株式会社／株式会社Aiming",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-11-25（正式サービス開始）",
      capturedAt: "2026-11-25",
      title: { jp: "ホロライブ麻雀 -ホロじゃん-", cn: "hololive 麻将 -Holo-Jan-", en: "Hololive Mahjong -Holo-Jan-" },
      genre: "推しと楽しむ麻雀ゲーム（オンライン対局・アイテム課金型）",
      platforms: ["iOS", "Android", "Windows", "ブラウザ"],
      release: "2026-11-25（配信済み。iOS／Android／Windows。ブラウザ版は延期）",
      releasePrecision: "日",
      summary: "Cover（カバー）与 Aiming 的协作新作，2026-10-09 发表并同日开启事前登录。这是 hololive 首款正统麻将游戏，收录 37 名 hololive 旗下 VTuber——白上フブキ、宝鐘マリン、ロボ子さん、大神ミオ等均在其中。对局为可与全国玩家匹配的在线日麻，并针对新手内置「初心者アシスト機能」，另收录为本作新录的专属语音与可在牌局中使用的专属表情贴图。对应 iOS／Android／Windows／浏览器四端，基本免费、道具课金。事前登录按人数分 10 万／20 万／30 万三档发放 SNS 头像与「雀卓スキン」（按期生分主题），30 万人档另抽奖赠送麻将杂志风笔记本。官方同步开设 X／YouTube／TikTok／Discord。2026-11-25 12:00 已在 iOS／Android／Windows 正式开服，基本免费＋道具课金；浏览器版于 11-24 发出延期公告，首发只开手机与 Windows 两端。事前登录特典改为登录后在游戏内公告领取，11-27 20:00 预定播出由白上フブキ、猫又おかゆ、兎田ぺこら、綺々羅々ヴィヴィ 出演的开服纪念生放送。",
      highlight: "【本日 12:00 正式サービス開始】カバー×Aiming の『ホロライブ麻雀 -ホロじゃん-』が予定どおり 2026-11-25 12:00 に iOS／Android／Windows で正式サービスを開始した。ブラウザ版は 11-24 付で延期告知が出ており、まずはスマホと Windows からの開始となる。　37 名のホロライブタレントが本人役で参加する hololive 初の麻雀ゲーム。初心者アシスト機能と本作用に録り下ろした専用ボイス、対局中に使える専用スタンプを搭載する。事前登録特典はログイン後のゲーム内お知らせで受け取り、11-27 20:00 には白上フブキ・猫又おかゆ・兎田ぺこら・綺々羅々ヴィヴィ 出演の開始記念生放送が予定される。",
      news: [
        { source: "hololive 公式サイト（カバー公式ニュースリリース：タイトル発表・事前登録開始・キャンペーン報酬）", url: "https://hololive.hololivepro.com/news/20261009-01-415/" },
        { source: "Yomimono（KAI-YOU 発の報道：対応機種・事前登録キャンペーン・関連企画の整理）", url: "https://yomimono.id/cover-and-aiming-announce-hololive-mahjong-game-holojan-for-2026" },
        { source: "Quest Board.JP（正式服务开始报道：12:00 开服、对应机种、浏览器版延期、开服纪念活动）", url: "https://quest-board.jp/en/quests/buzz-e214d2da242e9a26aa290d65-20261125" }
      ],
      videos: [
        { label: "ゲームトレーラー（公式 YouTube・ホロじゃん公式チャンネル）", platform: "YouTube", url: "https://youtu.be/VhCUbO3w1NU" },
        { label: "公式サイト『ホロライブ麻雀 -ホロじゃん-』", platform: "官方站", url: "https://www.holo-jong.com/" },
        { label: "公式 X（@hololivemahjong）", platform: "X", url: "https://x.com/hololivemahjong" },
        { label: "情報解禁記念生放送（2026-10-13 20:00 予定）", platform: "YouTube", url: "https://youtube.com/live/fhn_uUqI9hs" }
      ],
      hype: {
        score: 74,
        signals: [
          "hololive 初の麻雀ゲームで、白上フブキ・宝鐘マリン・ロボ子さん・大神ミオら 37 名のタレントが参加。VTuber ファンベースがそのまま需要になる",
          "カバーと Aiming の協業タイトル。発表当日に公式 X・YouTube・TikTok・Discord を一斉開設し、告知の初動を強く打った",
          "事前登録を 10 万／20 万／30 万人の 3 段階に区切り、麻雀という裾野の広いジャンルで新規層の取り込みを狙う設計",
          "10-13 の情報解禁生放送、11 月のインフルエンサー先行プレイなど、配信前の露出計画がすでに組まれている"
        ]
      },
      tags: ["新作", "手游", "跨平台", "麻雀", "VTuber", "hololive"],
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金型）",
        preReg: { open: false, since: "2026-10-09", reward: "10万人：SNSアイコン＋雀卓スキン（0～2期生・ゲーマーズ）／20万人：SNSアイコン＋雀卓スキン（3～5期生）／30万人：SNSアイコン＋雀卓スキン（秘密結社holoX・ReGLOSS・FLOW GLOW）＋公式Xフォロー者から抽選で麻雀雑誌風ノート。受付は App Store・Google Play・公式 X のフォロー等で実施" },
        developer: "カバー株式会社（企画・運営）／株式会社Aiming（協業・開発）",
        publisher: "株式会社Aiming",
        region: "日本",
        distribution: "App Store / Google Play（日本）／ PC（Windows・公式サイト配布インストーラ）／ ブラウザ版（2026-11-24 付で延期告知）",
        payment: [],
        ipSource: "カバー株式会社が運営する女性VTuberグループ「hololive」の公式ライセンス作品。hololive 初の麻雀ゲーム",
        series: "hololive は 2018 年始動。過去に『麻雀ファイトガール SP』とのコラボや独自の麻雀大会を実施してきたが、hololive 名義の単独タイトルは本作が初",
        features: [
          "ホロライブのタレント総勢 37 名が参加する、hololive 初の麻雀ゲーム",
          "麻雀初心者でも安心の「初心者アシスト機能」を搭載",
          "本作のために録り下ろした専用ボイスと、対局中に感情を伝えられる専用スタンプ",
          "スマートフォンと PC（Windows・ブラウザ）の双方に対応し、全国のプレイヤーとオンライン対局ができる",
          "事前登録者数に応じて、期生別デザインの「雀卓スキン」など段階的な特典を配布"
        ],
        synopsis: "ホロライブのタレントたちと麻雀を楽しむことを主眼に据えたタイトル。プレイヤーは推しのタレントと卓を囲み、全国のプレイヤーと対局しながら専用ボイスとスタンプでコミュニケーションを取る。情報解禁生放送では「牌源郷（ぱいげんきょう）」という独自の世界観が示された。",
        cast: "公式に声優の個別発表はなし。ホロライブ所属タレント 37 名が本人役で参加し、本作用に専用ボイスを録り下ろした（白上フブキ・宝鐘マリン・ロボ子さん・大神ミオほか）"
      }
    },
    {
      id: "girls-und-panzer-bokosuka-rush",
      kv: "assets/kv/girls-und-panzer-bokosuka-rush.jpg",
      kvSrc: "公式サイト",
      company: "G Holdings",
      companyJp: "Gホールディングス株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-09（制作決定を発表）",
      capturedAt: "2026-10-09",
      title: { jp: "ガールズ&パンツァー ボコすかラッシュ", cn: "少女与战车 BOKOSUKA RUSH", en: "Girls und Panzer: Bokosuka Rush" },
      genre: "タンクアクション（スマートフォン向けアプリ）",
      platforms: ["iOS", "Android"],
      release: "未定（配信日は未発表）",
      releasePrecision: "未定",
      summary: "《少女与战车》新作手机游戏，2026-10-09 与 D3Publisher 的主机新作同日发表。舞台取自剧场版《ガールズ&パンツァー der Film》中登场的「ボコ博物館」：西住みほ 与 島田愛里寿 前往馆内体验「戦車シミュレーター」，却在里面遭遇 ボコ 作为敌人。玩家可自由组合乘员与战车，乘员会随使用逐步成长，战车侧的能力也随之解锁。开发・配信由日本企业 G Holdings（グノシー／Gunosy Inc. 100% 出资子公司，本社：東京都新宿区、2018 年设立，主业为智能手机游戏企划与制作）担当。配信日期、事前登录、课金形态均未公布，官方仅公开了制作决定 PV 与官方网站。同日公布的家庭用新作是 Nintendo Switch 2 的『オールスター・タンク・カーニバル』，IP 的游戏展开同时启动。",
      highlight: "【2026-10-09 制作決定】アニメ『ガールズ&パンツァー』の新作アプリゲーム『ガールズ&パンツァー ボコすかラッシュ』（略称 #ガルすか）の制作が決定し、記念 PV が公開された。舞台は劇場版『ガールズ&パンツァー der Film』に登場する「ボコ博物館」で、西住みほ と 島田愛里寿 が館内の「戦車シミュレーター」に挑み、ボコ が敵として立ちはだかる。　配信日・事前登録・課金形態はいずれも未発表。同日、D3パブリッシャーの Nintendo Switch 2 用『ガールズ＆パンツァー オールスター・タンク・カーニバル』も発表され、IP のゲーム展開が同時に動いた。",
      news: [
        { source: "公式サイト『ガールズ&パンツァー ボコすかラッシュ』（制作決定・PV）", url: "https://garupan-garusuka.com/" },
        { source: "Anime News Network（D3P と G Holdings が同日にそれぞれ新作を発表・作品内容と開発体制）", url: "https://www.animenewsnetwork.com/news/2026-10-09/girls-und-panzer-franchise-gets-2-new-games/.242665" }
      ],
      videos: [
        { label: "公式 X（@garupan_grsk：制作決定 PV を公開）", platform: "X", url: "https://x.com/garupan_grsk/status/2108378272803467294" },
        { label: "公式サイト（PV・続報）", platform: "官方站", url: "https://garupan-garusuka.com/" }
      ],
      hype: {
        score: 58,
        signals: [
          "劇場版『ガールズ&パンツァー 最終章』第 5 話が 2026-10-09 に公開され、IP の話題性が高い時期に合わせて発表された",
          "IP ホルダーではなく、アニメ・漫画 IP のソーシャルゲームを手がけてきた G Holdings が開発・配信を担当する",
          "配信日・事前登録・課金形態がすべて未発表で、現時点で公開されている情報は制作決定と PV に限られる",
          "同日に D3パブリッシャーの Nintendo Switch 2 用新作も発表され、家庭用とスマホで IP 展開が同時に動いた"
        ]
      },
      tags: ["新作", "手游", "アニメIP", "タンクアクション", "ガールズ&パンツァー"],
      mobile: {
        status: "配信予定（時期未定）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: { open: false, since: "未開始", reward: "事前登録は未開始（2026-10-09 時点で配信日・登録開始の告知なし）" },
        developer: "Gホールディングス株式会社（開発・配信を担当）",
        publisher: "Gホールディングス株式会社",
        region: "日本",
        distribution: "未発表（スマートフォン向けアプリとして制作決定）",
        payment: [],
        ipSource: "アニメ『ガールズ&パンツァー』のライセンス作品（©GIRLS und PANZER Projekt／©GIRLS und PANZER Film Projekt／©GIRLS und PANZER Finale Projekt）。IP ホルダーからライセンスを受けて G Holdings が制作する",
        series: "『ガールズ&パンツァー』のゲーム展開は PS4『ドリームタンクマッチ』（2018）と Switch『ドリームタンクマッチ DX』（2019）が直近。本作は同シリーズのスマートフォン向け新作",
        features: [
          "劇場版『ガールズ&パンツァー der Film』に登場する「ボコ博物館」が舞台。みほ と 愛里寿 が館内の戦車シミュレーターに挑む",
          "乗員と搭乗する戦車の組み合わせを自由に組める。乗員は使うほど成長し、戦車側の能力も解放される",
          "戦車シミュレーターの中で「ボコ」が敵として立ちはだかるオリジナルの戦闘設定",
          "キャラクター IP を前面に出したスマートフォン向けの新作アプリ"
        ],
        synopsis: "劇場版に登場した「ボコ博物館」を舞台に、西住みほ と 島田愛里寿 が館内の「戦車シミュレーター」を体験する。ところがシミュレーターの中では ボコ が敵として現れ、二人は戦車戦に挑むことになる。",
        cast: "公式に新規の声優発表はなし（西住みほ・島田愛里寿 ら原作アニメのキャラクターが登場）"
      }
    },
    {
      id: "girls-und-panzer-all-star-tank-carnival",
      kv: "assets/kv/girls-und-panzer-all-star-tank-carnival.jpg",
      kvSrc: "nintendoeverything.com",
      company: "D3 Publisher",
      companyJp: "株式会社ディースリー・パブリッシャー",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-09（Nintendo Switch 2 用として 2027 年内発売を発表）",
      capturedAt: "2026-10-09",
      title: { jp: "ガールズ＆パンツァー オールスター・タンク・カーニバル", cn: "少女与战车 全明星坦克嘉年华", en: "Girls und Panzer: All-Star Tank Carnival" },
      genre: "戦車アクション",
      platforms: ["Nintendo Switch 2"],
      release: "2027年内（日本。価格は未定）",
      releasePrecision: "年",
      summary: "D3Publisher 于 2026-10-09 发表的《少女与战车》主机新作，对应 Nintendo Switch 2，预定 2027 年内日本发售，价格未定。开发由 2018 年 PS4《少女与战车 梦幻坦克战》团队参与，定位是「全面进化的坦克动作体验」：保留前作轻快的漂移动作，强化画面与演出，并强调车长从炮塔探出头的反应与生动台词。除坦克对战外，新增可操作西住美穗徒步探索故事舞台「大洗」的观光要素——可开着四号战车在镇上行驶，与散落各处的伙伴对话触发游戏原创的剧情任务。线上对战最多支持 10 名玩家实时对战。官方公开了发表用预告影像与特设网站。",
      highlight: "【2026-10-09 発表】ディースリー・パブリッシャーが Nintendo Switch 2 用ソフト『ガールズ＆パンツァー オールスター・タンク・カーニバル』を 2027 年内に発売すると発表した。価格は未定。開発には PS4／Switch『ガールズ＆パンツァー ドリームタンクマッチ』のスタッフが参加し、軽快なドリフトアクションをそのままにグラフィックスと演出を強化する。　最大 10 人のオンライン対戦に加え、物語の舞台・大洗を探索できるモードを新搭載。西住みほ を操作して徒歩で町を歩けるほか四号戦車で走行でき、町の仲間に話しかけるとゲームオリジナルのストーリークエストが発生する。",
      news: [
        { source: "4Gamer（D3P 発表：Nintendo Switch 2 用・2027 年内発売・価格未定）", url: "https://www.4gamer.net/games/048/G104897/20261009011/" },
        { source: "Nintendo Everything（作品概要・大洗の探索要素・最大 10 人のオンライン対戦）", url: "https://nintendoeverything.com/girls-und-panzer-all-star-tank-carnival-announced-for-nintendo-switch-2/" },
        { source: "Anime News Network（同日発表のスマホ版とあわせた報道）", url: "https://www.animenewsnetwork.com/news/2026-10-09/girls-und-panzer-franchise-gets-2-new-games/.242665" }
      ],
      videos: [
        { label: "公式サイト『ガールズ＆パンツァー オールスター・タンク・カーニバル』", platform: "官方站", url: "https://www.d3p.co.jp/garupan/" },
        { label: "4Gamer 報道（アナウンスメントトレーラーを掲載）", platform: "媒体", url: "https://www.4gamer.net/games/048/G104897/20261009011/" }
      ],
      hype: {
        score: 62,
        signals: [
          "『ドリームタンクマッチ』の開発チームが参加する続編で、シリーズファンの期待が直接乗る",
          "劇場版『最終章』第 5 話が 2026-10-09 に公開され、IP の盛り上がりと同時に発表された",
          "最大 10 人のオンライン対戦と、大洗を徒歩・戦車で探索できる新モードを搭載する",
          "Nintendo Switch 2 向けとして 2027 年内発売予定。具体的な発売日と価格は未発表"
        ]
      },
      tags: ["新作", "主机", "タンクアクション", "アニメIP", "ガールズ&パンツァー", "Switch 2"],
      console: {
        status: "2027年内 発売予定（日本）",
        os: ["Nintendo Switch 2"],
        monetization: "未発表（価格未定）",
        developer: "株式会社ディースリー・パブリッシャー（開発に『ガールズ＆パンツァー ドリームタンクマッチ』のスタッフが参加）",
        publisher: "株式会社ディースリー・パブリッシャー",
        region: "日本",
        distribution: "Nintendo Switch 2 用ソフト（パッケージ／ダウンロードの別は未発表）",
        stores: ["Nintendo eShop"],
        features: [
          "『ドリームタンクマッチ』の軽快なドリフトアクションを継承しつつ、グラフィックスと演出を強化した戦車アクション",
          "装甲の角度調整、履帯を狙って相手を足止めするなど、原作らしい戦車道の駆け引きを再現",
          "戦車長がハッチから顔を出す反応やセリフの演出を強化し、試合中の臨場感を高める",
          "物語の舞台・大洗を探索できるモードを新搭載。西住みほ を操作して徒歩で町を歩き、四号戦車で走行もできる",
          "町に散らばる仲間キャラクターに話しかけると、ゲームオリジナルのストーリークエスト（試合）が発生する",
          "最大 10 人のリアルタイムオンライン対戦に対応。好きな戦車とクルーの組み合わせで全国の相手と戦える"
        ],
        synopsis: "アニメ『ガールズ＆パンツァー』の戦車道を題材にしたアクションゲーム。プレイヤーは戦車を操って全国の相手と対戦するほか、物語の舞台である大洗の町を 西住みほ として歩き、仲間との会話から試合へと発展する物語をたどる。",
        ipSource: "アニメ『ガールズ&パンツァー』のライセンス作品（©GIRLS und PANZER Projekt／©GIRLS und PANZER Film Projekt／©GIRLS und PANZER Finale Projekt）",
        series: "『ガールズ＆パンツァー ドリームタンクマッチ』（PS4・2018）／同 DX（Nintendo Switch・2019）の系譜に連なる家庭用新作"
      }
    },
    {
      id: "karei-endless-death-match",
      kv: "assets/kv/karei-endless-death-match.jpg",
      kvSrc: "公式サイト",
      company: "Phase",
      companyJp: "株式会社フェイズ（Phase Co., Ltd.）",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-11-23（製品版を Steam・iOS・Android で同時配信開始）",
      capturedAt: "2026-11-23",
      title: { jp: "華麗 無限城の死闘", cn: "华丽 无限城死斗", en: "KAREI - ENDLESS DEATH MATCH" },
      genre: "ターン制パズルローグライク",
      platforms: ["Steam（Windows）", "iOS", "Android"],
      release: "2026-11-23（Steam（Windows）・iOS・Android 同時配信。Steam は買い切り、モバイルは基本無料）",
      releasePrecision: "日",
      summary: "东京游戏开发公司 Phase（株式会社フェイズ）自社开发、自社发行的回合制解谜 Roguelike，2026-11-23 正午（日本时间）在 Steam（Windows）、iOS、Android 三平台同步推出正式版。玩法是 8×8 棋盘上「自己走一步、敌人也走一步」的回合制抉择：玩家扮演女忍者，用卷轴、手里剑、隐身三种忍具突破无人归来的「无限城」，每一层都是需要解开的机关房间，途中取得的秘具可扭转战局。楼层每次重新生成且进度不继承，并有地板本身会攻击的「からくり」层与在线排行（最快击破がしゃどくろ／国家别榜）。付费形态按平台区分：Steam 版买断制、首发 7 天 15% 折扣，iOS／Android 基本免费；此前的 Android 体验版与 iOS『KAREI 序章』在正式版上线后可直接升级为正式版。对应日语与英语，未支持中文。",
      highlight: "【2026-11-23 発売】フェイズの自社開発・自社販売『華麗 無限城の死闘』が、日本時間 11-23 正午に Steam（Windows）・iOS・Android の 3 プラットフォームで正式配信を開始した。Steam 版は買い切りで発売から 7 日間 15％オフ、iOS／Android は基本無料。Android の体験版と iOS『KAREI 序章』はそのまま製品版へアップデートされる。　公式ランキング（karei.net）では新シーズンが開幕。舞台は 8×8 の盤面で、自分が一手動くと敵も一手動く。",
      news: [
        { source: "Steam 公式コミュニティ告知（KAREI 開発チーム「KAREI - ENDLESS DEATH MATCH is out now!」＝2026-11-23 12:01 JST 配信開始、Steam 15％オフ、iOS／Android も同時展開）", url: "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110440187" },
        { source: "AppBank（体験版の配信日・対応機種・体験版で遊べる範囲と価格）", url: "https://www.appbank.net/2026/10/07/game/3123994.php" },
        { source: "QooApp（フェイズ発表の原文・玩法特徴・Steam 新品節への参加）", url: "https://news.qoo-app.com/post/446739/karei-endless-death-match-demo" }
      ],
      videos: [
        { label: "Steam ストアページ（KAREI - ENDLESS DEATH MATCH・トレーラー掲載）", platform: "Steam", url: "https://store.steampowered.com/app/4937320/" },
        { label: "App Store『KAREI 序章』予約ページ", platform: "App Store", url: "https://apps.apple.com/app/id6806519293" },
        { label: "Google Play 体験版ページ", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=net.karei.game.demo" }
      ],
      hype: {
        score: 52,
        signals: [
          "東京の開発会社フェイズによる自社パブリッシング作で、TGS2026 に出展し会場で試遊を実施している",
          "Steam・iOS・Android の 3 平台で同日に無料体験版を出し、Steam Next Fest にも参加するためインディー層への露出を確保できる",
          "「死」を前提にした短いランを積み重ねるパズルローグライクで、海外のインディー系メディアにも取り上げられている",
          "対応言語は日本語と英語のみで韓国語・中国語は未対応。国内向けの追加露出は今後の課題"
        ]
      },
      tags: ["新作", "跨平台", "パズルローグライク", "インディー", "和風"],
      mobile: {
        status: "正式サービス中（2026-11-23 正午に iOS／Android 正式版を配信開始）",
        os: ["iOS", "Android"],
        monetization: "iOS／Android は基本無料（課金要素の詳細は未公表）。Steam 版は買い切りで、発売から 7 日間 15％オフ",
        preReg: { open: false, since: "2026-10-02", reward: "事前登録は 2026-11-23 の配信開始をもって終了。iOS『KAREI 序章』の予約注文分と Android 体験版は、そのまま製品版へアップデートされる" },
        developer: "株式会社フェイズ（Phase Co., Ltd.／東京）",
        publisher: "株式会社フェイズ（Phase Co., Ltd.）",
        region: "日本（Steam 版は日本語・英語に対応。中国語・韓国語は未対応）",
        distribution: "App Store（iOS）／ Google Play（Android）／ Steam（Windows）",
        payment: [],
        ipSource: "オリジナル IP（株式会社フェイズによる自社企画・開発・販売。既存 IP のライセンスではない）",
        series: "新規オリジナル IP。フェイズは東京を拠点に自社タイトルの企画・開発・販売を行うゲームスタジオで、本作はその自社パブリッシング作のひとつ",
        features: [
          "8×8 の盤面で、自分が一手動くと敵も一手動くターン制。斬る・避ける・仕掛けるの選択が毎ターンの小さなパズルになる",
          "巻物・手裏剣・隠れ身の 3 つの忍具を使い分け、敵の次の一手を読んで上の階を目指す",
          "道中で手に入る秘具が形勢を逆転させる。何を拾い、いつ使うかが生還を左右する",
          "通常の階層に加えて、床まで敵になる「からくり」の階層が登場。階層は毎回生成され、進捗は持ち越されない",
          "体験版は第 1〜10 層と最初のボス「がしゃどくろ」まで。専用のオンラインランキングシーズン「黎明の足音」を開催"
        ],
        synopsis: "いつからか建っている「無限城」——幾多の猛者が挑み、誰ひとり帰らなかった。巻物・手裏剣・隠れ身を携えた一人のくノ一が、上へ上へと登っていく。8×8 の盤上で敵の一手を読み切り、次の一歩を選び続ける。",
        cast: "公式に声優情報の発表はなし（プレイヤーキャラクターは一人のくノ一）"
      }
    },
    {
      id: "yushakei-game-of-the-goddess",
      kv: "assets/kv/yushakei-game-of-the-goddess.jpg",
      kvSrc: "appbank.net",
      company: "KADOKAWA",
      companyJp: "株式会社KADOKAWA",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-10-03（電撃文庫 秋の祭典オンライン2026 でティザーKV・PV 第2弾とゲームオリジナルキャラクターを発表）",
      capturedAt: "2026-10-10",
      title: { jp: "勇者刑に処す -Game of the GODDESS-", cn: "判处勇者刑 -Game of the GODDESS-", en: "Sentenced to Be a Hero -Game of the GODDESS-" },
      genre: "ダークファンタジーRPG（スマートフォン向けアプリ・開発中）",
      platforms: ["iOS", "Android"],
      release: "未定（配信日は未発表）",
      releasePrecision: "未定",
      summary: "《判处勇者刑 惩罚勇者9004队刑务记录》的首款手机游戏。日本国内发行由 KADOKAWA 负责，开发交由韩国 VIC GAME STUDIOS。2026-10-03 在「電撃文庫 秋の祭典オンライン2026」的该作环节公开了第二波前导主视觉与第二波前导 PV，并首次公开游戏原创角色「ノイ・マルジェラ」与「リサベラ」——两人与主角组的ザイロ・フォルバーツ、テオリッタ同样构成「契約者と女神」的组合。原作是ロケット商会创作、KADOKAWA 刊行的黑暗奇幻轻小说，TV 动画第二季已确定制作，游戏原创剧情由原作者监修。配信平台为 App Store 与 Google Play，配信日期与事前登录均未发表。本条目按「已公开企划的窗口内进展」收录，不以新作计。",
      highlight: "【2026-10-03 ティザーKV・PV第2弾】KADOKAWA のスマホ新作『勇者刑に処す -Game of the GODDESS-』で、ティザーKV・PV の第2弾が公開され、ゲームオリジナルキャラクターのノイ・マルジェラ（CV：富田美憂）とリサベラ（CV：和泉風花）が初公開された。原作のロケット商会がオリジナルシナリオを監修する。　開発は韓国の VIC GAME STUDIOS、国内パブリッシングは KADOKAWA。原作は KAKUYOMU 発のライトノベル『勇者刑に処す 懲罰勇者9004隊刑務記録』で、TV アニメ第2期の制作も決定している。配信日・事前登録は未発表。",
      news: [
        { source: "AppBank（電撃文庫 秋の祭典オンライン2026 でのティザーKV・PV第2弾、オリジナルキャラクターとキャストの発表）", url: "https://www.appbank.net/2026/10/04/game/3122200.php" },
        { source: "巴哈姆特 GNN（KADOKAWA と VIC GAME STUDIOS の開発・国内発行体制と新情報の整理）", url: "https://gnn.gamer.com.tw/detail.php?sn=312922" }
      ],
      videos: [
        { label: "公式 X（@yushakeiGODDESS：ゲーム公式アカウント。ティザーKV・PV第2弾を告知）", platform: "X", url: "https://x.com/yushakeiGODDESS" },
        { label: "作品公式 X（@yushakei_PJ：原作『勇者刑に処す』公式アカウント）", platform: "X", url: "https://x.com/yushakei_PJ" }
      ],
      hype: {
        score: 62,
        signals: [
          "原作『勇者刑に処す 懲罰勇者9004隊刑務記録』は KAKUYOMU Award 2020 受賞・「このライトノベルがすごい！2023」掲載のライトノベルで、TV アニメ第2期の制作も決定している",
          "原作のロケット商会がゲームオリジナルシナリオを監修し、TV アニメの声優陣が続投する 360 度展開型の企画",
          "ゲームオリジナルキャラクターとしてノイ・マルジェラ（富田美憂）とリサベラ（和泉風花）を新規に用意し、アニメと並行して関心を集める設計",
          "配信日・事前登録・課金形態はいずれも未発表で、現時点で公開されている情報はティザーKV・PV とキャストに限られる"
        ]
      },
      tags: ["手游", "IP授权", "ライトノベル原作", "KADOKAWA", "開発中"],
      mobile: {
        status: "配信予定（開発中・配信日は未発表）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: { open: false, since: "未開始", reward: "事前登録は未開始（2026-10-03 時点で配信日・登録開始の告知はなし）" },
        developer: "VIC GAME STUDIOS（韓国）",
        publisher: "株式会社KADOKAWA（国内パブリッシング）",
        region: "日本",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        ipSource: "ロケット商会『勇者刑に処す 懲罰勇者9004隊刑務記録』（KADOKAWA 刊）。原作は KAKUYOMU 発のライトノベルで、TV アニメ第2期も制作決定。著作権表記は ©2024 ロケット商会／KADOKAWA／勇者刑に処す製作委員会 および ©2025 KADOKAWA／VIC GAME STUDIOS",
        series: "『勇者刑に処す』は KADOKAWA の WEB 小説サイト「KAKUYOMU」発のライトノベル（2020年10月連載開始、2021年9月に書籍化）。KAKUYOMU Award 2020・次にくるライトノベル大賞 2021・このライトノベルがすごい！2023 に選出され、TV アニメは 2026年1月3日放送開始（第2期制作決定）。スマホゲーム化は 2026 年春に公表され、以後ティザーKV・PV を段階的に公開している",
        features: [
          "原作と同じ世界を舞台にした、『勇者刑に処す』初のスマートフォンゲーム。原作のロケット商会がゲームオリジナルシナリオを監修する",
          "TV アニメの声優陣が続投。ザイロ・フォルバーツ（阿座上洋平）、テオリッタ（飯塚麻結）、パトーシェ・キヴィア（石上静香）、ドッタ・ルズラス（堀江瞬）が登場",
          "ゲームオリジナルキャラクターのノイ・マルジェラ（CV：富田美憂）とリサベラ（CV：和泉風花）を追加。ザイロとテオリッタ、ノイとリサベラという 2 組の「契約者と女神」の物語が交差する",
          "開発は韓国の VIC GAME STUDIOS、国内パブリッシングは KADOKAWA。配信プラットフォームは App Store と Google Play",
          "配信日・事前登録・課金形態は未発表。ティザーKV・PV 第2弾の公開と公式 X でのキャンペーンが進行中"
        ],
        synopsis: "「勇者」という刑罰を科された罪人たちが魔王軍と戦うダークファンタジーを原作に、ゲームは同じ世界で「契約者と女神」の物語を描く。ティザーPV第2弾は「新たな勇者刑の世界が開かれる――」の導入に続き、ザイロとテオリッタの組と対をなすようにノイとリサベラの組を示した。",
        cast: "ザイロ・フォルバーツ：阿座上洋平／テオリッタ：飯塚麻結／パトーシェ・キヴィア：石上静香／ドッタ・ルズラス：堀江瞬（TV アニメから続投）。ゲームオリジナル：ノイ・マルジェラ：富田美憂／リサベラ：和泉風花"
      }
    },
    {
      id: "atmosfar",
      kv: "assets/kv/atmosfar.jpg",
      kvSrc: "shueisha-games.com",
      company: "集英社ゲームズ（発行）／Apog Labs（開発）",
      companyJp: "株式会社集英社ゲームズ（発行）／Apog Labs AB（開発）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-10-07（早期アクセス配信日を 2026-10-29 に決定）",
      capturedAt: "2026-10-10",
      title: { jp: "ATMOSFAR", cn: "ATMOSFAR -异星遗航-", en: "ATMOSFAR" },
      genre: "空中サバイバルクラフト（オープンワールド、最大 4 人のオンライン協力）",
      platforms: ["PC (Steam)", "PC (Epic Games Store)"],
      release: "2026-10-29（PC（Steam／Epic Games Store）で早期アクセス配信開始予定。早期アクセス期間は 9 か月以上）",
      releasePrecision: "日",
      summary: "由瑞典马尔默的独立工作室 Apog Labs 开发、集英社旗下游戏发行品牌「集英社ゲームズ」发行的空中生存建造游戏。舞台是漂浮着无数岛屿与宇宙遗迹的外星球「タイコス（Tycos）」：玩家驾驶可悬停的飞行器「Wasp」在浮岛间穿行、分解废料、建造并升级自己的空中母舰「Cloud Cruiser」，最多 4 人在线协作。本作于 2025 年 6 月的 PC Gaming Show 首次公开并由集英社ゲームズ 取得发行权，此后在 2026 年 2 月的 Steam Next Fest 提供体验版、3 月愿望单突破 20 万。2026-10-07 正式公布将于 2026-10-29 以 Steam／Epic Games Store 的早期访问形式上线。早期访问初始版本收录 2 个区域、4 种 Wasp 与完整云巡者母舰系统，1.0 版将追加第三区域「The Rime」与剧情结局。",
      highlight: "【2026-10-07 早期アクセス日決定】集英社ゲームズが発行する Apog Labs（スウェーデン・マルメ）開発の空中サバイバル『ATMOSFAR』が、2026-10-29 に PC（Steam／Epic Games Store）で早期アクセス配信を開始すると発表された。　最大 4 人のオンライン協力、移動式の空中基地「Cloud Cruiser」の建造・改修、役割の異なる 4 クラスの飛行艇「Wasp」、浮島のオープンワールド探索を柱とする。早期アクセス初期版は 2 地域＋4 種の Wasp＋完全な Cloud Cruiser を収録し、期間は 9 か月以上、1.0 では第 3 地域「The Rime」とストーリーの結末を追加する予定。",
      news: [
        { source: "集英社ゲームズ 公式作品ページ（発行元・開発元・対応機種・言語・発売予定）", url: "https://shueisha-games.com/en?p=3858" },
        { source: "Steam ストアページ（ATMOSFAR。発行表記：SHUEISHA GAMES／開発：Apog Labs）", url: "https://store.steampowered.com/app/1798230/ATMOSFAR/" },
        { source: "GamesFinity（早期アクセス日・4 人協力・ロードマップの報道）", url: "https://www.gamesfinity.com/news/atmosfar-early-access-date" },
        { source: "GAME-scanner（発売時期の変遷：当初 2026-05-20 予定からの延期と 10-29 決定）", url: "https://game-scanner.com/news/atmosfar-steam-early-access-october-2026" }
      ],
      videos: [
        { label: "Steam ストアページ（アナウンストレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/1798230/ATMOSFAR/" },
        { label: "集英社ゲームズ 公式作品ページ（作品情報）", platform: "官方站", url: "https://shueisha-games.com/en?p=3858" }
      ],
      hype: {
        score: 55,
        signals: [
          "2025-06 の PC Gaming Show 2025 で集英社ゲームズ が発行を担当すると発表し、2026-03 時点で Steam のウィッシュリストが 20 万件を突破した",
          "2026-02 の Steam Next Fest で体験版を配信し、フィードバックを踏まえたデモ更新を重ねてきた",
          "移動式の空中基地「Cloud Cruiser」と 4 クラスの飛行艇という、据え置きのサバイバルクラフトにはない設計が注目を集めている",
          "販売は Steam／Epic Games Store の PC のみ。コンシューマ機版・スマートフォン版は発表されていない"
        ]
      },
      tags: ["PC", "早期アクセス", "サバイバルクラフト", "海外開発", "集英社ゲームズ"],
      console: {
        status: "2026-10-29 早期アクセス配信予定（PC（Steam／Epic Games Store））",
        os: ["Windows"],
        monetization: "買い切り（早期アクセス）。価格は未発表。早期アクセス中に値上げする予定があると告知されている",
        developer: "Apog Labs（Apoapsis Game Laboratories AB、スウェーデン・マルメ。代表作『Airport CEO』）",
        publisher: "集英社ゲームズ（SHUEISHA GAMES）",
        region: "世界（日本語・英語・繁体字・簡体字・フランス語・ドイツ語・スペイン語・ポルトガル語（ブラジル）の 8 言語に対応予定）",
        distribution: "ダウンロード版（Steam／Epic Games Store）",
        stores: ["Steam", "Epic Games Store"],
        preOrder: { open: false, since: "早期アクセス配信のため予約販売はなし。Steam／Epic Games Store でウィッシュリスト登録を受付中", reward: "公式発表なし" },
        features: [
          "浮島の広がる外惑星タイコスを舞台にした、オープンワールドの空中サバイバルクラフト",
          "最大 4 人のオンライン協力に対応（ソロプレイも可）",
          "移動式の空中基地「Cloud Cruiser」を建造・改修し、ハンガーや居住区を自由にカスタマイズする",
          "役割の異なる 4 クラスの飛行艇「Wasp」（Utility／Cargo／Scout／Fighter）を使い分ける",
          "雷雨やジェット気流などの気象、酸素・燃料・電力の資源管理が探索できる範囲を左右する",
          "早期アクセス初期版は 2 地域・4 種の Wasp・完全な Cloud Cruiser を収録。1.0 で第 3 地域「The Rime」とストーリーの結末を追加"
        ],
        synopsis: "人類最後の前哨基地が崩壊した外惑星タイコスが舞台。プレイヤーは飛行艇で浮島を渡り、廃材を回収して飛行船と空中母艦を強化しながら、なぜ前哨基地が滅びたのかを解き明かしていく。移動する拠点「Cloud Cruiser」を仲間と共同で運用し、嵐や野生生物の脅威をかわしながら未踏の空域へ踏み込む。",
        ipSource: "オリジナル IP（Apog Labs の自社企画）。著作権表記は ©Apoapsis Game Laboratories AB / SHUEISHA, SHUEISHA GAMES",
        series: "Apog Labs にとって『Airport CEO』（2021 年 Steam 配信）に続く 2 作目。2025-06 の PC Gaming Show 2025 で集英社ゲームズ が発行を担当すると発表され、当初は 2026-05-20 の配信を予定していたが延期し、2026-10-29 に確定した",
        cast: "公式発表なし"
      }
    },
    {
      id: "truckful",
      kv: "assets/kv/truckful.jpg",
      kvSrc: "cdn.getshifter.co",
      company: "Pocketpair Publishing（発行）／MythicOwl（開発）",
      companyJp: "Pocketpair, Inc.（ポケットペア）／MythicOwl",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-10-09（PC（Steam）／Android（Google Play）で配信開始）",
      capturedAt: "2026-10-10",
      title: { jp: "Truckful", cn: "Truckful", en: "Truckful" },
      genre: "手描き風・物理演算の荷物運搬アドベンチャー（シングルプレイ）",
      platforms: ["PC (Steam)", "Android", "PlayStation 4", "PlayStation 5"],
      release: "2026-10-09（PC（Steam）／Android（Google Play）配信開始）。PlayStation 4／5 版は 2026 年内発売予定・日付未定",
      releasePrecision: "日",
      summary: "由波兰工作室 MythicOwl 开发、日本 Pocketpair 旗下发行品牌「Pocketpair Publishing」发行的卡车配送冒险游戏。玩家驾驶一辆老旧的皮卡，为宁静乡村的居民运送各种货物——从易碎的花瓶到必须尽快送达的冷冻鱼——货物的装载方式会通过物理演算影响车身平衡，导致翻车或货物滑落。玩家可在蜿蜒的乡间小路、湿地、沼泽与流沙间探索，逐步揭开环绕古老森林的秘密。2026-10-09 同步在 Steam 与 Google Play（Android）上线，PS4／PS5 版预定 2026 年内推出但未定档。发售前曾入选 TGS2026 的「SELECTED INDIE 80」，在 Pocketpair 展位与专属展区提供试玩。",
      highlight: "【2026-10-09 PC／Android 配信開始】Pocketpair のパブリッシング部門「Pocketpair Publishing」が手がける、MythicOwl（ポーランド）開発の配送アドベンチャー『Truckful』が、Steam と Google Play（Android）で配信を開始した。　手描き風のビジュアルと物理演算の荷物運搬が特徴で、積み方次第でトラックのバランスが崩れて荷崩れが起きる。PlayStation 4／5 版は 2026 年内に発売予定だが日付は未定。発売前には TGS2026 の「SELECTED INDIE 80」に選出され、Pocketpair ブースで試遊できた。",
      news: [
        { source: "Pocketpair 公式ニュース（配信開始・Steam／Google Play のストアリンク・発売記念セール）", url: "https://www.pocketpair.jp/en/game-news/truckful-now-available-on-steam-google-play" },
        { source: "GamingOnPhone（配信日・Google Play 事前登録・Pocketpair Publishing の発表）", url: "https://gamingonphone.com/news/truckful-is-bringing-its-cozy-truck-delivery-adventure-to-android-and-pc-this-october/" },
        { source: "GamingOnLinux（MythicOwl／Pocketpair Publishing の発表と特徴の整理）", url: "https://www.gamingonlinux.com/2026/09/the-deeply-mysterious-delivery-adventure-truckful-arrives-in-october/" }
      ],
      videos: [
        { label: "Steam ストアページ（発売日トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/3090810/Truckful/" },
        { label: "Google Play（Android 版ストアページ）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.mythicowl.truckful" }
      ],
      hype: {
        score: 52,
        signals: [
          "Pocketpair のパブリッシング部門が手がける海外インディーで、2026-09-09 に配信日を告知してから 1 か月でリリースにこぎつけた",
          "手描き風のビジュアルと物理演算の荷物運搬という組み合わせが、配信者向けの「失敗が面白い」作品として注目される",
          "配信前に TGS2026 の SELECTED INDIE 80 に選出され、Pocketpair ブースと専用区画の両方で試遊できた",
          "Google Play（Android）版も同時配信され、PC とスマートフォンの両方で購入できる"
        ]
      },
      tags: ["新作", "跨平台", "アドベンチャー", "海外開発", "Pocketpair"],
      mobile: {
        status: "2026-10-09 配信開始（Android／Google Play）",
        os: ["Android"],
        monetization: "買い切り（Steam 版は発売記念で 10% オフ）。価格は 19.99 ドル相当",
        preReg: { open: false, since: "配信済みのため事前登録は終了。配信前は Google Play で事前登録を受付、Steam ではウィッシュリスト登録を実施していた", reward: "公式発表なし" },
        developer: "MythicOwl（ポーランド）",
        publisher: "Pocketpair Publishing（Pocketpair, Inc.、本社：東京都品川区西五反田）",
        region: "世界（日本語に対応）",
        distribution: "Google Play（Android）／ PC（Steam）",
        payment: [],
        ipSource: "オリジナル IP（MythicOwl の自社企画）",
        series: "Pocketpair が 2024 年に立ち上げたパブリッシングブランド「Pocketpair Publishing」が手がける海外インディーの一作。開発の MythicOwl は『Truckful』を長く制作してきた",
        features: [
          "手描き風のビジュアルで描かれる、のどかな田舎町の配送アドベンチャー（シングルプレイ）",
          "荷物の積み方で物理演算によりトラックのバランスが変わり、横転や荷崩れが起きる",
          "壊れやすい花瓶から急ぎの冷凍魚まで、種類ごとに異なる運搬の難しさがある",
          "トラックの重量・積載量・走行性能をアップグレードし、自分好みにカスタマイズできる",
          "湿地・沼・流沙・隠し道を探索し、古い森にまつわる謎を解き明かす"
        ],
        synopsis: "プレイヤーは片田舎の集落で暮らす住人たちの依頼をこなしながら、古いピックアップトラックで荷物を運ぶ。曲がりくねった道や湿地、砂地を走り抜け、荷台の積み方と物理挙動に気を配りながら配達を完了させる。依頼を重ねて住民の信頼を得るうち、集落の外れに広がる古い森に隠された秘密へと近づいていく。",
        cast: "公式発表なし"
      }
    },
    {
      id: "blazblue-centralfiction-ps5",
      company: "Arc System Works",
      companyJp: "株式会社アークシステムワークス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-10（EVO France 2026 の会場で PS5 版の制作を発表）",
      capturedAt: "2026-10-12",
      title: {
        jp: "BLAZBLUE CENTRALFICTION（PS5版）",
        cn: "苍翼默示录 神观之梦（PS5 版）",
        en: "BlazBlue: Central Fiction (PS5)"
      },
      genre: "2D 対戦格闘（ビジュアルノベル要素を含む）",
      platforms: [
        "PlayStation 5",
        "PC（Steam）"
      ],
      release: "未発表（「TRINITY -PHASE 3-」アップデート後の後日リリース予定）",
      releasePrecision: "未定",
      summary: "アークシステムワークスの 2D 対戦格闘『BLAZBLUE CENTRALFICTION』に PlayStation 5 版が制作されることが発表された。2015 年にアーケードで稼働し、PS3・PS4・Switch・PC へ展開してきたシリーズ最終章の移植版で、PS5 版はロールバックネットコードの追加、Steam 版とのクロスプラットフォーム対戦、フランス語・イタリア語・ドイツ語・スペイン語の 4 言語追加、トレーニングモードの新機能を備える。PS4 版からのアップグレードも予定される。発表はフランス・ニースで開催された EVO France 2026 の会場で行われ、ロールバック対応により Steam 版と性能が揃うことで、海外プレイヤー同士の対戦環境が広がる。",
      highlight: "【2026-10-10 PS5 版発表】EVO France 2026 の会場でアークシステムワークスが『BLAZBLUE CENTRALFICTION』の PS5 版制作を発表した（ロールバックネットコード追加・Steam 版とのクロスプレイ対応・4 言語追加・トレーニングモード強化。PS4 版からのアップグレード予定。リリースは「TRINITY -PHASE 3-」アップデート後）。　2015 年稼働のシリーズ最終章を約 10 年ぶりに新ハードへ移植し、対戦格闘の現行競技水準に合わせてオンライン基盤を刷新する。",
      console: {
        status: "PS5 版を制作中（リリース日未発表）",
        os: [
          "PlayStation 5"
        ],
        monetization: "未発表（既存版は買い切り。Trinity Glassfille は PS4・PC 版向け DLC として追加予定）",
        developer: "アークシステムワークス",
        publisher: "アークシステムワークス",
        region: "日本／北米／欧州（フランス語・イタリア語・ドイツ語・スペイン語を新規追加）",
        distribution: "ダウンロード版（PS4 版からのアップグレードを予定）",
        stores: [
          "PlayStation Store"
        ],
        features: [
          "PS5 版にロールバックネットコードを追加。Steam 版と同等のオンライン対戦基盤を整える",
          "PlayStation 5 と PC（Steam）のクロスプラットフォーム対戦に対応",
          "フランス語・イタリア語・ドイツ語・スペイン語の 4 言語をテキストに追加（ストーリーモード含む）",
          "トレーニングモードに新機能を追加",
          "PS4 版からの PS5 アップグレード版を用意予定"
        ],
        synopsis: "『BLAZBLUE』シリーズの最終章として 2015 年にアーケードで稼働し、同年以降 PS3・PS4・Switch・PC で展開してきた 2D 対戦格闘。テキストアドベンチャーパートと格闘パートを組み合わせ、「ドライブ」と呼ばれるキャラクター固有の能力を軸にした読み合いが特徴。PS5 版は EVO France 2026 で発表され、リリースは「TRINITY -PHASE 3-」アップデートの後となる。",
        ipSource: "『BLAZBLUE』シリーズ（アークシステムワークス自社 IP）",
        series: "BLAZBLUE シリーズ第 4 作／シリーズ最終章の移植版"
      },
      news: [
        {
          source: "Anime News Network",
          url: "https://kuronekoanime.org/news/2026-10-10/blazblue-centralfiction-fighting-game-gets-release-on-ps5/.242699"
        },
        {
          source: "The Fighting Games",
          url: "https://thefightinggames.com/news/blazblue-central-fiction-ps5-rollback-netcode-crossplay"
        }
      ],
      videos: [
        {
          label: "Arc System Works EU 公式発表（PS5 版・ロールバック・クロスプレイ）",
          platform: "媒体",
          url: "https://www.invenglobal.com/articles/27020/blazblue-central-fiction-ps5-version-confirmed"
        }
      ],
      hype: {
        score: 62,
        signals: [
          "EVO France 2026（10/9〜11・ニース）の会場で発表され、対戦格闘コミュニティで即日報道された",
          "ロールバックネットコードと PC クロスプレイ対応により、PS4／PC とは別扱いだった対戦環境が統合される",
          "移植元は 2015 年稼働のシリーズ最終章で、国内外の対戦勢に既存の支持基盤がある"
        ]
      },
      tags: [
        "PC",
        "主机",
        "格斗",
        "移植",
        "ASW",
        "长期运营"
      ]
    },
    {
      id: "metaphor-refantazio-switch2",
      company: "ATLUS（SEGA）",
      companyJp: "株式会社アトラス（発売：株式会社セガ）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-12（Nintendo Switch 2 版の「序章体験版」を日本・オーストラリアの Nintendo eShop で予告なく配信開始）",
      capturedAt: "2026-10-13",
      title: {
        jp: "Metaphor: ReFantazio（Nintendo Switch 2 版）",
        cn: "暗喻幻想：ReFantazio（Nintendo Switch 2 版）",
        en: "Metaphor: ReFantazio (Nintendo Switch 2)"
      },
      genre: "ファンタジー RPG",
      platforms: [
        "Nintendo Switch 2"
      ],
      release: "2026-11-12（Nintendo Switch 2 版。本体は 2024-10-11 に他機種で発売済み）",
      releasePrecision: "日",
      summary: "ATLUS（Studio Zero）开发、SEGA 发行的奇幻 RPG。本体 2024-10-11 已登陆 PS4／PS5／Xbox Series X|S／PC（Steam），全球累计突破 200 万份，并在 TGA 2024 拿下最佳 RPG、最佳叙事、最佳艺术指导三项大奖。Nintendo Switch 2 版于 2026 年 6 月的 Nintendo Direct 首次公开，定档 2026-11-12，数字版自 9 月 1 日起开放预购（美国 eShop 标准版 39.99 美元，另有 Guidebook 版与 ATLUS 35th Digital Anniversary 版），TGS2026 的 SEGA／ATLUS 展台亦提供了限定的战斗试玩「Sword Trial」。2026-10-12，官方在无预告的情况下向日本与澳大利亚的 Nintendo eShop 放出可继承存档的「序章体验版」，收录开场剧情与第一座迷宫。玩法为指令回合制与实时场地动作结合的混合战斗，核心是可自由更换的职业「阿基态（Archetype）」；白天探索迷宫与接任务、夜间加深羁绊并提升美德的时间管理系统，沿用《女神异闻录》系列的设计。",
      highlight: "【2026-10-12 序章体験版を予告なく配信】Nintendo Switch 2 版の「序章体験版」が日本・オーストラリアの Nintendo eShop に突如出現した。序盤のストーリーと最初のダンジョンを収録し、セーブデータは 2026-11-12 発売の製品版へ引き継げる（ダウンロードサイズ約 29.8GB）。北米など他地域は順次配信の見込み。　本体は 2024-10-11 に他機種で発売済みで TGA2024 の 3 部門を受賞、世界累計は 200 万本を超える。Switch 2 版は 2026-06 の Nintendo Direct で発表され、9-01 にデジタル予約が始まっていた。今回は本体レベルの機種展開として収録する。",
      console: {
        status: "2026年11月12日発売予定（予約受付中）。「序章体験版」を 2026-10-12 から日本・オーストラリアの Nintendo eShop で配信中",
        os: [
          "Nintendo Switch 2"
        ],
        monetization: "買い切り。米国 eShop 表記で Standard Edition 39.99 ドル／Guidebook Edition 49.99 ドル／ATLUS 35th Digital Anniversary Edition 69.99 ドル（同作の Switch 2 版はいずれも他機種より約 30 ドル安い設定。日本価格は eShop を参照）",
        developer: "アトラス（スタジオ・ゼロ）",
        publisher: "株式会社セガ",
        region: "日本／北米／欧州ほか（テキスト：日本語・英語・中国語（簡体字／繁体字）・韓国語・フランス語・イタリア語・ドイツ語・スペイン語・ポルトガル語・ロシア語）",
        distribution: "パッケージ版・ダウンロード版（数量限定の Steelbook Edition あり）",
        stores: [
          "Nintendo eShop"
        ],
        preOrder: {
          open: true,
          since: "2026-09-01（デジタル予約受付開始）",
          reward: "予約特典の内容は公式サイトを参照。数量限定の Steelbook Edition が用意される"
        },
        features: [
          "『ペルソナ』シリーズの橋野桂（監督）・副島成記（キャラクターデザイン）・目黒将司（音楽）が手がける新規ファンタジー RPG",
          "コマンド式のターン制バトルと、フィールドでのリアルタイムアクションを組み合わせたハイブリッド戦闘",
          "「アーキタイプ」と呼ぶ職業をキャラクターごとに自由に付け替え、パーティ編成とスキル構成を組み替えられる",
          "昼はダンジョン探索と依頼、夜は仲間との絆と徳目の強化に充てる時間管理システム",
          "2026-10-12 から配信中の「序章体験版」は序盤のストーリーと最初のダンジョンを収録し、セーブデータを製品版へ引き継げる（約 29.8GB）"
        ],
        synopsis: "滅びかけたウクロニア連合王国を舞台に、国王暗殺の後に発動した「選挙魔法」をきっかけとして王位を争う物語。プレイヤーは妖精ガリカとともに各地を巡り、心に眠る「アーキタイプ」の力を目覚めさせながら、道中で出会う仲間との絆を深めていく。",
        ipSource: "アトラス（スタジオ・ゼロ）の自社 IP。2016 年に発足したスタジオ・ゼロの初の完全新規タイトル（開発コード『Project Re Fantasy』）で、特定の既存 IP に依拠しないオリジナル作品",
        series: "本体は 2024-10-11 に PS4／PS5／Xbox Series X|S／PC（Steam）で発売され、世界累計 200 万本を突破。Nintendo Switch 2 版は任天堂ハードへの初展開となる",
        cast: "主人公：花江夏樹／ガリカ：諸星すみれ／ルイ：小西克幸（日本語音声）"
      },
      news: [
        {
          source: "RPG Site（Switch 2 版「序章体験版」の eShop 配信を報道）",
          url: "https://www.rpgsite.net/news/21557-metaphor-refantazio-switch-2-demo-download-prologue"
        },
        {
          source: "Nintendo Everything（Famitsu 期待榜 10-11 期：Switch 2 版が 24 位に初登場）",
          url: "https://nintendoeverything.com/famitsus-most-wanted-games-october-11-2026-zelda-ocarina-of-time-overthrows-pokemon-winds-and-waves-multiple-new-games-appear/"
        },
        {
          source: "TwistedVoxel（Switch 2 版の予約受付開始とキャラクター PV シリーズを報道）",
          url: "https://twistedvoxel.com/metaphor-refantazio-switch-2-pre-orders-now-open/"
        }
      ],
      videos: [
        {
          label: "Steam 公式ストアページ（本体・「序章体験版」の配信ページ）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/2679460/ReFantazio/"
        },
        {
          label: "RPG Site 報道（eShop 配信状況・体験版の内容と容量）",
          platform: "媒体",
          url: "https://www.rpgsite.net/news/21557-metaphor-refantazio-switch-2-demo-download-prologue"
        }
      ],
      hype: {
        score: 68,
        signals: [
          "本体は Metacritic 94・TGA2024 で RPG／ナラティブ／アートディレクションの 3 部門を受賞し、世界累計 200 万本超の実績がある",
          "Famitsu 読者期待榜 10-11 期で Switch 2 版が 24 位（80 票）に初登場",
          "eShop のデジタル予約は 2026-09-01 に開始済みで、TGS2026 の SEGA／ATLUS 展台でも限定試遊が用意された",
          "序章体験版は予告なしの配信だったが、セーブ引き継ぎ対応で Switch 2 購入層の取り込みを狙う"
        ]
      },
      tags: [
        "主机",
        "Switch2",
        "机种追加",
        "ATLUS",
        "RPG"
      ]
    },
    {
      id: "project-sign-astraea",
      company: "エディア（MintLip+）",
      companyJp: "株式会社エディア（女性向けブランド：MintLip+）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-09（第2弾PV公開・メインキャスト6名のボイス解禁）",
      capturedAt: "2026-11-10",
      title: { jp: "アストライアの罪咎", cn: "阿斯特莱亚的罪咎", en: "Astraea no Zaikyou" },
      genre: "女性向け 本格クライムサスペンス × 恋愛アドベンチャー",
      platforms: ["Nintendo Switch"],
      release: "2027-03-25（Nintendo Switch／Switch Lite。通常版・ダウンロード版 8,580 円、特装版 14,080 円・いずれも税込）",
      releasePrecision: "日",
      summary: "エディアが 2025-09-30 に設立した女性向けコンシューマーブランド「MintLip+」の完全新規タイトル第 1 弾。2026-10-13 に『PROJECT SIGN：Astraea』の仮名でティザーサイトを開いていた企画が、10-19 に正式タイトル『アストライアの罪咎』と 2027-03-25 の発売日、メインキャスト、製品仕様を公開して予約受付を開始した。主人公レベッカ・アシュレイは相棒の失踪捜査が打ち切られたことを機にガルテナス連邦警察局（GFPA）へ入局し、「最終処分場」と呼ばれる第 11 情報調査室（通称イレブン）へ配属される。表向きは雑用部署だが、実態は国家の重大事件を扱う専門部署で、一癖ある仲間たちと犯罪の最前線に身を投じる。キャラクターデザインはウエハラ蜂、メインシナリオは御門蓮。",
      highlight: "【2026-11-09 第2弾PVでメインキャスト6名のボイスを解禁】エディアの MintLip+ 第 1 弾『アストライアの罪咎』が、第 1 弾 PV の映像にアクセル（石川界人）・ユアン（岡本信彦）・リアム（小西克幸）・ロレンツォ（古川慎）・ルイス（木村良平）・ジャン（鈴木崚汰）のボイスを重ねた 2nd PV を公式 X と YouTube で公開した。　11-07・08 開催の AGF2026 ティームエンタテインメントブースで先行上映されたものを一般公開した形で、Switch 2027-03-25 発売・予約受付中という本体の枠組みは変わらない。",
      console: {
        status: "2027-03-25 発売予定（予約受付中）",
        os: ["Nintendo Switch", "Nintendo Switch Lite"],
        monetization: "パッケージ版・ダウンロード版。通常版 8,580 円、特装版 14,080 円、ダウンロード版 8,580 円（いずれも税込）。CERO は審査予定",
        developer: "株式会社エディア（ブランド：MintLip+）",
        publisher: "株式会社エディア",
        region: "日本",
        distribution: "Nintendo Switch パッケージ／ダウンロード（Nintendo eShop）",
        stores: ["Nintendo eShop", "全国のゲーム取扱店（パッケージ）"],
        features: [
          "MintLip+ の完全新規タイトル第 1 弾。ジャンルは本格クライムサスペンス恋愛 ADV で、プレイ人数は 1 人",
          "主人公は刑事レベッカ・アシュレイ。名前の「レベッカ」部分のみ変更可能で、主人公にボイスは付かない",
          "舞台はガルテナス連邦。警察局の「最終処分場」と呼ばれる第 11 情報調査室（イレブン）が、表向きの雑用部署から国家の重大事件を扱う部署へと姿を変える",
          "キャラクターデザインはウエハラ蜂、メインシナリオは御門蓮、サブシナリオに関涼子とあおの縫、ちびキャラクターにしまだまるめ",
          "特装版にはボイスドラマ CD『-Episode.0-』とオリジナルサウンドトラック DL カード、設定資料、書き下ろし SS、第 11 情報調査室バッジ風ピンズ、マスコットのアクリルキーホルダー、ダイカットステッカーを同梱",
          "主題歌の歌唱は稲泉りん、作曲・編曲と BGM は myu が担当する"
        ],
        synopsis: "相棒が謎の失踪を遂げ、その捜査が不自然に打ち切られた。市警出身の叩き上げ刑事レベッカ・アシュレイは、より強力な権限と公正さを求めてガルテナス連邦警察局（GFPA）へ入局する。そこで命じられたのは「最終処分場」と呼ばれる第 11 情報調査室、通称イレブンへの人事異動だった。だがその部署の実態は、表立って捜査できない国家の重大事件を扱う専門部署で、彼女は一癖も二癖もある仲間たちと犯罪が蔓延する最前線へ身を投じることになる。",
        ipSource: "オリジナル企画（エディア／MintLip+ の自社ブランド）",
        series: "MintLip+ は エディア が 2025-09-30 に設立を発表した女性向けコンシューマーブランド。設立時に Nintendo Switch 用の完全新作乙女ゲーム 2 本（プロジェクト名「Astraea」「Invisible」）の制作を明らかにしており、本作がその第 1 弾にあたる",
        cast: "レベッカ・アシュレイ（主人公／ボイスなし）、アクセル・バレット：石川界人、ユアン・ライネス：岡本信彦、リアム・レミントン：小西克幸、ロレンツォ・カルヴァノ：古川慎、ルイス・ベルテ：木村良平、ジャン・ウォーカー：鈴木崚汰（サブキャラクターは後日公開）"
      },
      news: [
        { source: "4Gamer（第2弾PV公開・メインキャスト6名のボイス、AGF2026 での先行上映）", url: "https://www.4gamer.net/games/949/G094998/20261109047/" },
        { source: "AppBank（正式タイトル・発売日・価格・キャスト・スタッフ・公式URL）", url: "https://www.appbank.net/2026/10/20/game/3137751.php" },
        { source: "4Gamer（ティザーサイト公開、10-19 12:00 の「資料」公開と主要スタッフ）", url: "https://www.4gamer.net/games/949/G094998/20261010012/" },
        { source: "INSIDE（ティザーサイト公開の報道）", url: "https://www.inside-games.jp/article/2026/10/13/189162.html" }
      ],
      videos: [
        { label: "公式サイト（『アストライアの罪咎』1st PV・製品情報）", platform: "官方站", url: "https://sin-of-astraea.com" },
        { label: "公式X（@Astraea_MLP／1st PV と最新情報）", platform: "X", url: "https://x.com/Astraea_MLP" }
      ],
      hype: {
        score: 48,
        signals: [
          "エディアの完全新規ブランド「MintLip+」の第 1 弾。既存シリーズではなく新規 IP のため、初動の母数は限定的",
          "10-13 のティザーから 6 日で正式タイトル・発売日・キャスト・価格まで一気に公開し、予約受付を開始した告知設計",
          "メインキャストに石川界人・岡本信彦・小西克幸・古川慎・木村良平・鈴木崚汰を並べ、女性向け市場での訴求力を確保している",
          "スタッフに『Star Sign』『AD-Fresh』の久保嶋愛香、『ヒプノシスマイク -Alternative Rap Battle-』の関涼子ら実績ある人材を配置",
          "乙女ゲームは国内市場が中心で、海外展開や大型メディア露出は見込みにくい"
        ]
      },
      tags: ["新作発表", "主机", "女性向ADV", "Switch", "エディア", "MintLip+"]
    },
    {
      id: "crayon-shinchan-switch2",
      company: "ネオス",
      companyJp: "ネオス株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-13（Nintendo Switch 2 版を 2027-03-04 に発売決定）",
      capturedAt: "2026-10-13",
      title: { jp: "クレヨンしんちゃん『オラと博士の夏休み』＆『炭の町のシロ』Nintendo Switch 2 版", cn: "蜡笔小新 我与博士的暑假 ＆ 煤炭镇的小白 Nintendo Switch 2 版", en: "Shin chan: Me and the Professor on Summer Vacation / Shiro and the Coal Town (Nintendo Switch 2)" },
      genre: "ほのぼの生活アドベンチャー",
      platforms: ["Nintendo Switch 2"],
      release: "2027-03-04（Nintendo Switch 2 版。本体は『オラ夏』が 2021 年、『炭シロ』が 2024 年に他機種で発売済み）",
      releasePrecision: "日",
      summary: "ネオスが 2026-10-13 に発表した『クレヨンしんちゃん』ゲームシリーズ 2 作の Nintendo Switch 2 版。対象は 2021 年発売の『オラと博士の夏休み〜おわらない七日間の旅〜』と 2024 年発売の『炭の町のシロ』で、2027-03-04 に世界同時発売される。Switch 2 版では 60fps 表示、高解像度化、マウス操作、いつでもセーブ、テキスト／音声の言語選択を追加し、操作ガイドも Switch 2 向けに更新する。パッケージは 2 作を 1 枚のゲームカードに収めた「2in1 パック」を用意し、日本を含むアジア向けは 9,900 円（税込）、初回生産分に「ぷっくりシール」と特製スリーブを同梱。欧米向けパッケージは Clear River Games が販売し、リバーサブルジャケットとブックレットを付ける。ダウンロード版は単体（オラ夏 6,580 円／炭シロ 6,980 円）とバンドル 9,900 円（いずれも税込）で、Switch 版のダウンロード版所有者向けに特別価格の所有者割引を予定。シリーズ累計出荷は 2026 年 9 月時点で 110 万本を突破した。",
      highlight: "【2026-10-13 Switch 2 版を 2027-03-04 に発売決定】ネオスが『クレヨンしんちゃん』の『オラと博士の夏休み』『炭の町のシロ』の Nintendo Switch 2 版を 2027-03-04 に世界同時発売すると発表した。60fps・高解像度・マウス操作・いつでもセーブに対応し、2 作を 1 カードに収めた「2in1 パック」（アジア 9,900 円）と欧米向け Clear River Games 版も用意される。　本体は「オラ夏」が 2021 年、「炭シロ」が 2024 年に他機種で発売済みのため、本体レベルの機種追加として収録する。",
      console: {
        status: "Nintendo Switch 2 版を 2027-03-04 に発売予定（本体は他機種で発売済み）",
        os: ["Nintendo Switch 2"],
        monetization: "パッケージ版・ダウンロード版。2in1 パック 9,900 円、単体は『オラ夏』6,580 円／『炭シロ』6,980 円（いずれも税込・日本価格）",
        developer: "ネオス株式会社",
        publisher: "ネオス株式会社（欧米パッケージの販売は Clear River Games）",
        region: "日本／アジア／欧米（テキスト・音声の言語を選択可能）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        preOrder: {
          open: true,
          since: "2026-10-13（欧米パッケージの予約受付を開始。日本・アジアの詳細は公式サイトを参照）",
          reward: "アジア向け初回生産分に「ぷっくりシール」と特製スリーブ、欧米向けにリバーサブルジャケットとブックレットを同梱"
        },
        features: [
          "『オラと博士の夏休み〜おわらない七日間の旅〜』（2021 年）と『炭の町のシロ』（2024 年）の Nintendo Switch 2 版",
          "60fps の高フレームレート表示、高解像度化、マウス操作、いつでもセーブ、テキスト／音声の言語選択を追加",
          "2 作品を 1 枚のゲームカードに収めた「2in1 パック」（アジア 9,900 円）を用意",
          "欧米向けパッケージは Clear River Games が販売し、リバーサブルジャケットとブックレットを同梱",
          "Switch 版のダウンロード版所有者は Switch 2 版を特別価格で購入できる所有者割引を予定"
        ],
        synopsis: "『オラ夏』は熊本・アッソーで過ごす野原しんのすけの夏休みを、『炭シロ』は秋田の町と不思議な「炭の町」を行き来する物語を描く、ほのぼのとした生活アドベンチャー。",
        ipSource: "臼井儀人『クレヨンしんちゃん』（双葉社）を原作とするゲームシリーズ。開発・発売はネオス",
        series: "『クレヨンしんちゃん』ゲームシリーズは『オラと博士の夏休み』（2021 年）と『炭の町のシロ』（2024 年）の 2 作で、2026 年 9 月時点の累計出荷は 110 万本を超える",
        cast: "未発表（音声は日本語・英語などを選択可能）"
      },
      news: [
        { source: "4Gamer（Switch2版の 2027-03-04 発売決定、2作品入りパッケージと各機能）", url: "https://www.4gamer.net/games/049/G104941/20261013006/" },
        { source: "INSIDE（Switch2版の発売決定とパッケージ内容）", url: "https://www.inside-games.jp/article/2026/10/13/189184.html" }
      ],
      videos: [
        { label: "公式サイト（クレヨンしんちゃん『オラと博士の夏休み』）", platform: "官方站", url: "https://game.neoscorp.jp/shinchan" },
        { label: "公式サイト（クレヨンしんちゃん『炭の町のシロ』）", platform: "官方站", url: "https://game.neoscorp.jp/shinchan_coaltown" }
      ],
      hype: {
        score: 48,
        signals: [
          "『クレヨンしんちゃん』ゲームシリーズは 2026 年 9 月時点で累計出荷 110 万本を突破した国内人気シリーズ",
          "Switch 2 版は 60fps・高解像度・マウス操作・いつでもセーブと、体験価値の底上げを明示した機種追加",
          "2 作を 1 カードに収めた「2in1 パック」により、未体験層のまとめ買いを取り込む設計",
          "既存 Switch 版所有者への優待価格があり、買い替え需要も見込める",
          "一方で内容は既存作の移植で、完全新作ではないため話題の規模は限定的"
        ]
      },
      tags: ["主机", "Switch2", "机种追加", "IP改编", "ネオス"]
    },
    {
      id: "rebirthday-song-switch",
      company: "エディア",
      companyJp: "株式会社エディア",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-08（Nintendo Switch 版の発売決定と予約受付開始）",
      capturedAt: "2026-10-13",
      title: { jp: "Re:BIRTHDAY SONG〜恋を唄う死神〜 another record for S", cn: "Re:BIRTHDAY SONG ～歌唱恋情的死神～ another record for S", en: "Re:BIRTHDAY SONG: Love-Singing Grim Reaper -another record for S-" },
      genre: "女性向け恋愛アドベンチャー",
      platforms: ["Nintendo Switch"],
      release: "2027-02-25（Nintendo Switch 版。本体は 2015 年に PC、2016 年に PS Vita で発売済み）",
      releasePrecision: "日",
      summary: "エディアが 2026-10-08 に発表した、honeybee（アリスマティック）の女性向け恋愛アドベンチャー『Re:BIRTHDAY SONG〜恋を唄う死神〜 another record』の Nintendo Switch 移植版。2016 年発売の PS Vita 版をベースに 2027-02-25 に発売され、通常版・ダウンロード版が 8,580 円、特装版が 15,180 円（いずれも税込）。『Re:BIRTHDAY SONG』は 2015 年に PC 向けに発売された honeybee の死神彼氏シリーズ第 1 作で、舞台は未練を抱えた者がさまよう「死後の世界」。落ちこぼれの死神候補生である主人公が、心に傷や未練を抱える「特別補習組」の仲間たちと補習を乗り越え、互いの魂を救い合う恋模様を描く。特装版には、キャラクターデザインのさといによる新規描き下ろしイラストを用いた大判アクリルスタンド、新規書き下ろし短編を収録した小冊子、ゲーム内 BGM 集と復刻ドラマ CD のダウンロードカードを同梱する。",
      highlight: "【2026-10-08 Switch 移植版を発表・予約開始】エディアが、honeybee（アリスマティック）の『Re:BIRTHDAY SONG〜恋を唄う死神〜 another record』の Nintendo Switch 版『another record for S』を 2027-02-25 に発売すると発表し、予約受付を開始した。通常版・DL 版 8,580 円、特装版 15,180 円（いずれも税込）。　本体は 2015 年に PC、2016 年に PS Vita で発売済みのため、本体レベルの機種追加として収録する（本場での漏収追補）。",
      console: {
        status: "2027-02-25 発売予定（予約受付中）",
        os: ["Nintendo Switch"],
        monetization: "パッケージ版・ダウンロード版。通常版・DL 版 8,580 円、特装版 15,180 円（いずれも税込）",
        developer: "株式会社エディア（ライセンス元：株式会社アリスマティック／ブランド honeybee）",
        publisher: "株式会社エディア",
        region: "日本（日本語のみ）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "全国のゲーム取扱店"],
        preOrder: {
          open: true,
          since: "2026-10-08（予約受付開始）",
          reward: "特装版に新規描き下ろしアクリルスタンド、書き下ろし短編小冊子、BGM 集・復刻ドラマ CD のダウンロードカードを同梱"
        },
        features: [
          "2016 年発売の PS Vita 版『Re:BIRTHDAY SONG〜恋を唄う死神〜 another record』の Nintendo Switch 移植版",
          "「死後の世界」を舞台にした honeybee の死神彼氏シリーズ第 1 作で、落ちこぼれ死神候補生の恋愛を描く",
          "キャラクターデザイン・原画は さとい が担当",
          "特装版には新規描き下ろしイラストの大判アクリルスタンドや復刻ドラマ CD のダウンロードカードを同梱",
          "主要キャストは 福山潤・前野智昭・松岡禎丞 ほか"
        ],
        synopsis: "未練を抱えた者たちがさまよう「死後の世界」が舞台。成績不振で「特別補習組」に編入された主人公が、生前の傷や未練を抱える仲間たちと補習を乗り越えながら、互いの魂を救い合う恋模様が描かれる。",
        ipSource: "株式会社アリスマティック（ブランド：honeybee）が保有する『死神彼氏』シリーズの IP ライセンスを受け、エディア が Nintendo Switch 向けに移植",
        series: "『Re:BIRTHDAY SONG〜恋を唄う死神〜』は 2015 年に PC で発売された honeybee の『死神彼氏』シリーズ第 1 作。2016 年に「死神アフターストーリー」を追加した PS Vita 版『another record』が発売され、本作はそれを Switch 向けに移植したもの",
        cast: "カイリ：福山潤／ヨル：前野智昭／アメ：松岡禎丞／シュン：近藤孝行／ナミ：諏訪部順一／ゼン：日野聡／リッカ：立花慎之介／ユユ：五十嵐裕美"
      },
      news: [
        { source: "QooApp（Switch 移植版の発表と発売日・特装版の内容）", url: "https://news.qoo-app.com/post/447143/rebirthday-song-for-nintendo-switch" },
        { source: "ゲームハック（エディアのプレスリリース：発売決定と予約受付開始）", url: "https://gamehack.jp/385736" }
      ],
      videos: [
        { label: "ゲームハック 報道（商品画像・特装版の内容）", platform: "媒体", url: "https://gamehack.jp/385736" },
        { label: "QooApp 報道（Switch 移植版の発表と特装版）", platform: "媒体", url: "https://news.qoo-app.com/post/447143/rebirthday-song-for-nintendo-switch" }
      ],
      hype: {
        score: 30,
        signals: [
          "honeybee の『死神彼氏』シリーズは 2015 年から続く乙女向けの代表作で、移植を待つ原作ファン層が存在する",
          "キャラクターデザインの さとい と、福山潤・前野智昭 ら豪華声優陣の起用が既存ファンへの訴求点",
          "新規要素よりも復刻特典が中心の移植で、新規層への訴求は限定的",
          "乙女向けは国内市場中心で、海外展開や大型露出は見込みにくい"
        ]
      },
      tags: ["主机", "Switch", "女性向ADV", "机种追加", "エディア"]
    },
    {
      id: "buzz-or-die",
      company: "講談社ゲームラボ",
      companyJp: "株式会社講談社（講談社ゲームクリエイターズラボ）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-10-13（発売日 2026-10-28 決定と体験版配信開始を発表）",
      capturedAt: "2026-10-14",
      title: { jp: "BUZZ or DIE", cn: "BUZZ or DIE", en: "BUZZ or DIE" },
      genre: "デスゲーム・アドベンチャー",
      platforms: ["PC（Steam）"],
      release: "2026-10-28（Steam。価格は未発表）",
      releasePrecision: "日",
      summary: "讲谈社的独立游戏支援项目「讲谈社游戏创作者实验室」发行、个人开发者凡（Bon）开发的死亡游戏题材冒险游戏。2026 年 8 月 31 日随凡加入实验室一并正式发表，10 月 13 日宣布于 2026 年 10 月 28 日在 Steam 发售，并同步配信收录第 0 章（约 30 分钟、全语音）的免费体验版。舞台是一档由死刑犯出演的综艺节目：玩家与死刑犯搭档组队，在「调查」环节潜入对手的精神世界挖掘其过去与弱点，再在「缩略图制作」环节用这些素材做短视频封面，以观众点赞数决胜负，胜者获得特赦与「实现任何愿望」的权利，败者则被公开处刑。缩略图的取向会改变视频内容走向。立绘与 CG 由漫画家岡田淳司负责，对应日语・英语・简体中文。",
      highlight: "【2026-10-13 発売日決定】講談社ゲームクリエイターズラボが『BUZZ or DIE』を 2026-10-28（水）に Steam で発売すると発表し、第 0 章（約 30 分・フルボイス）を収録した無料体験版の配信と 2nd PV の公開を同時に行った。　死刑囚が出演するバラエティ番組を舞台に、相手の過去を暴いたショート動画の「いいね」数で勝敗が決まるデスゲーム ADV。正式発表は 2026-08-31 だが、Steam ストアページはそれ以前から存在していたため bucket は update で扱う。",
      console: {
        status: "2026-10-28 発売予定（Steam。体験版配信中）",
        os: ["PC（Steam）"],
        monetization: "買い切り（価格は未発表）",
        developer: "凡（Bon／個人開発者）",
        publisher: "株式会社講談社（講談社ゲームクリエイターズラボ）",
        region: "全世界（日本語・英語・簡体字）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "対戦相手の精神世界に入り込んで過去と弱みを集める「調査パート」",
          "集めた素材でショート動画のサムネイルを作る「サムネ制作パート」。サムネイルの方向性で動画の内容が分岐する",
          "勝敗は視聴者の「いいね」数で決まり、勝者には恩赦と願いが叶う権利、敗者には公開処刑が待つ",
          "立ち絵とスチルは漫画家の岡田淳司が担当。体験版は第 0 章を収録しフルボイス"
        ],
        synopsis: "訳ありの死刑囚たちが出演する「バズらなければ死ぬ」バラエティ番組が舞台。プレイヤーは死刑囚の相棒（新興宗教の元教祖・佐木島翔ほか）とペアを組み、対戦相手の過去を掘り起こしてショート動画に仕立て、視聴者の支持を競う。暴力的・グロテスクな表現を含む。",
        ipSource: "オリジナル（凡による新規 IP）",
        series: "凡は『EgoMixer』『十二股全部フる』など短編フリーゲームを手がけてきた個人開発者で、本作が講談社ゲームクリエイターズラボからの初の商業作となる",
        cast: "未発表（体験版はフルボイス）"
      },
      news: [
        { source: "ファミ通.com（発売日 10/28 決定・体験版配信・2nd PV）", url: "https://www.famitsu.com/article/202610/90741" },
        { source: "電ファミニコゲーマー（2026-08-31 の正式発表・ゲーム内容）", url: "https://news.denfaminicogamer.jp/news/2608312e" },
        { source: "Gematsu（PC 向け発表）", url: "https://www.gematsu.com/2026/08/death-row-inmates-reality-show-x-death-game-adventure-buzz-or-die-announced-for-pc" }
      ],
      videos: [
        { label: "2nd PV（YouTube）", platform: "YouTube", url: "https://youtu.be/68xyIW7EkBM" },
        { label: "Steam ストアページ（体験版配信中）", platform: "Steam", url: "https://store.steampowered.com/app/2899240/BUZZ_or_DIE/" }
      ],
      hype: {
        score: 36,
        signals: [
          "大手出版社・講談社のインディー支援レーベルからの発売で、国内ゲームメディア（ファミ通・電ファミ）が発表と発売日決定を報じた",
          "ショート動画と「いいね」を勝敗軸にしたデスゲームという現代的な題材で、SNS での話題化を狙いやすい",
          "立ち絵を漫画家の岡田淳司が担当し、体験版はフルボイス",
          "個人開発の小規模作品で、Famitsu 期待榜など大型の期待指標には現れていない"
        ]
      },
      tags: ["PC", "発売日決定", "アドベンチャー", "デスゲーム", "講談社"]
    },
{
      id: "heavy-armed-girls-game",
      company: "NextNinja",
      companyJp: "株式会社NextNinja",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-14（スマートフォンゲーム化の発表と事前登録開始）",
      capturedAt: "2026-10-15",
      title: {
        jp: "JJK: 重兵装型女子高生 ワードレスレコード",
        cn: "JJK 重兵装型女子高中生 Wordless Record",
        en: "JJK: Heavy-Armed High School Girls Wordless Record"
      },
      genre: "放置系 RPG（観察・シミュレーション／アイテム課金型）",
      platforms: ["iOS", "Android"],
      release: "未発表（2026-10-14 事前登録受付開始。配信時期・価格は未公表）",
      releasePrecision: "未定",
      summary: "《JJK: 重兵装型女子高生 ワードレスレコード》是插画家 neco 自 2014 年投稿以来持续展开的「武装×女高中生」插画企划的首款智能手机游戏，由日本 NEXTNINJA 开发并运营，2026 年 10 月 14 日发表、同日开启事前登录。玩法并非让玩家担任指挥官，而是以被称作「校长」的一只猫的视角，旁观并守护上野区「回家部」三名一年级少女的日常与战斗，收录角色互动、专用语音与 ASMR 内容。主要角色为灯华（CV：高桥李依）、奏（CV：铃代纱弓）、穗波（CV：青山吉能）。官方站点、官方 X 与官方 YouTube 同步开设；事前登录通过关注官方 X、订阅官方 YouTube 并登记邮箱完成，到达奖励日后公布，官方 X 的转发活动持续到 10 月 26 日 23:59。类型为放置型 RPG，对应 iOS／Android，基本免费、道具课金，配信时期与价格均未公布。企划与 2027 年播出的电视动画（监督 橘正纪、系列构成 高桥奈津子）同源。",
      highlight: "【2026-10-15 公式サイト・キャストを一次源で確認】公式サイト（juheiso-game.jp）・公式 X ・公式 YouTube が開設済みで、主要 3 名のキャストも判明——灯華：高橋李依、奏：鈴代紗弓、穂波：青山吉能（いずれも上野区域「回家部」の 1 年生）。事前登録は公式 X のフォロー・公式 YouTube のチャンネル登録・メールアドレス登録で受付中で、到達報酬は後日発表。公式 X の RP キャンペーンは 10-26 23:59 まで。　イラストレーター neco の「武装×女子高生」企画初のスマホゲームで、プレイヤーは「校長」と呼ばれる猫の視点から少女たちを見守る放置系 RPG。2027 年放送予定のテレビアニメと同源のクロスメディア企画。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金型）",
        preReg: {
          open: true,
          since: "2026-10-14",
          reward: "到達報酬は後日発表（公式 X のフォロー・公式 YouTube のチャンネル登録・メールアドレス登録で受付）"
        },
        developer: "株式会社NextNinja",
        publisher: "株式会社NextNinja",
        region: "日本",
        distribution: "App Store / Google Play（日本）。事前登録は公式サイト／公式 X／公式 YouTube 経由で受付中",
        payment: [],
        ipSource: "イラストレーター neco のイラスト企画『重兵装型女子高生』の公式ゲーム化。原作 neco。テレビアニメはグッドスマイルフィルム／グッドスマイルカンパニーの制作で 2027 年放送予定",
        series: "『重兵装型女子高生』は 2014-02-13 に neco が pixiv に初投稿した武装×女子高生のイラストシリーズ。2018 年から Max Factory の figma でフィギュア化され、2026-06-05 にテレビアニメ化が発表された。スマートフォンゲーム化は本作が初となる",
        features: [
          "プレイヤーが指揮官ではなく、作中で「校長」と呼ばれる猫の視点から武装少女を見守る放置系 RPG",
          "キャラクターとの交流シーン、専用ボイス、ASMR コンテンツを収録",
          "neco の「武装×女子高生」イラスト企画を初めてスマートフォンゲーム化",
          "2027 年放送予定のテレビアニメと同一 IP のクロスメディア展開"
        ],
        synopsis: "プレイヤーは武装した女子高生たちを指揮するのではなく、作中で「校長」と呼ばれる一匹の猫として彼女たちの日常と戦いを見守る。放置系の進行とキャラクターとの交流、専用ボイス、ASMR が体験の中心に据えられている。",
        cast: "灯華：高橋李依／奏：鈴代紗弓／穂波：青山吉能（いずれも上野区域「回家部」の 1 年生）"
      },
      news: [
        { source: "巴哈姆特電玩資訊站（作品資訊・公式サイト／公式 X／公式 YouTube の URL と配信元）", url: "https://gnn.gamer.com.tw/detail.php?sn=313421" },
        { source: "Yomimono（4Gamer・電ファミニコゲーマー・KAI-YOU の報道を集約：発表・事前登録開始・キャスト）", url: "https://www.yomimono.id/neco-s-heavy-armed-schoolgirls-gets-a-smartphone-rpg-where-the-player-is-a-cat" }
      ],
      videos: [
        { label: "初報映像（高橋李依ナレーション／公式 YouTube チャンネル）", platform: "YouTube", url: "https://www.youtube.com/@juheiso-game" },
        { label: "公式サイト（ティザービジュアル・初報映像を掲載）", platform: "公式サイト", url: "https://www.juheiso-game.jp" }
      ],
      hype: {
        score: 50,
        signals: [
          "neco の「武装×女子高生」はフィギュア・figma で海外にもファンベースを持ち、2027 年のテレビアニメ化も決まっている既存 IP",
          "開発・運営が日本資本の NextNinja（キャラクター IP のアプリ開発を手がける国内スタジオ）",
          "発表当日に公式サイト・公式 X・公式 YouTube を同時開設し、アニメ側と合わせたクロスメディア告知を行った",
          "配信時期・到達報酬が未公表で、Famitsu 期待榜などの大型指標にはまだ現れていない"
        ]
      },
      tags: ["新作", "手游", "放置RPG", "重兵装型女子高生", "NextNinja"]
    },
{
      id: "1999tokoyo-building",
      company: "Kodansha Game Creators Lab",
      companyJp: "株式会社講談社（講談社ゲームクリエイターズラボ）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-11-10（Steam 版を予定どおり発売）",
      capturedAt: "2026-11-11",
      title: {
        jp: "1999TOKOYO Building",
        cn: "1999TOKOYO Building",
        en: "1999TOKOYO Building"
      },
      genre: "ネオノスタルジック×ホラーアドベンチャー（ビジュアルノベル）",
      platforms: ["PC（Steam）"],
      release: "2026-11-10（発売済み。Steam）",
      releasePrecision: "日",
      summary: "讲谈社独立游戏支援项目「讲谈社游戏创作者实验室」发行的新式怀旧×恐怖冒险游戏，由 3 人团队常夜不动产开发。2026 年 10 月 14 日确定于 11 月 10 日在 Steam 发售，并同步配信收录第 1 章（约 2 小时）的免费体验版。舞台是 1999 年 12 月、传闻有人「人间蒸发」的废墟室内游乐园「常夜大厦」；失忆少年灯良误入其中，被迫以包吃住的代价成为住店员工。游戏由两种环节交替推进：在低多边形 360 度背景中点击调查、撬锁潜入同事房间的探索部分，以及与 Live2D 角色进行选项驱动对话的视觉小说部分——触怒对方可能当场死亡。配乐由中岛康博负责，含暴力与自杀相关描写，血腥表现可在设置中隐藏。",
      highlight: "【11-10 発売】講談社ゲームクリエイターズラボの『1999TOKOYO Building』が予定どおり Steam で発売された。　開発は 3 人組チームの常夜不動産。低ポリゴンの 360 度背景を探索するパートと Live2D の会話パートを交互に進めるホラー ADV で、本体の初出は窓外のため bucket は update で扱う。",
      console: {
        status: "2026-11-10 発売（Steam で配信中）",
        os: ["PC（Steam / Windows）"],
        monetization: "買い切り（価格は未発表）",
        developer: "常夜不動産（Tokoyo Fudosan／3 人チーム）",
        publisher: "株式会社講談社（講談社ゲームクリエイターズラボ）",
        region: "全世界（日本語・英語・簡体字）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "低ポリゴンで描かれた 360 度背景をクリック調査する探索パート（鍵開けで私室に潜入）",
          "Live2D キャラクターとの選択肢ドリブンな会話パート。相手を怒らせると即死しうる",
          "1999 年 12 月の廃遊園地「常夜 Building」を舞台にした新式懐旧×ホラー",
          "楽曲は中島康博が担当。暴力・自殺に関わる描写を含み、グロ表現は設定で非表示にできる"
        ],
        synopsis: "巨大な水槽に囲まれた廃遊園地「常夜 Building」に迷い込んだ記憶喪失の少年・灯良。住み込み従業員として働く代わりに、同居するクセ者ぞろいの従業員たちの「秘密」を鍵開けの腕で暴き、関係を築きながら脱出を目指す。選択肢によって即死しうる会話劇と、室内を調べる探索が交互に展開する。",
        ipSource: "オリジナル（常夜不動産による新規 IP）",
        series: "常夜不動産は脚本・永瀬満月、イラスト／Live2D・荻野新月、ゲームデザイン・湊葵による 3 人チーム。2024-06 に講談社ゲームクリエイターズラボの GCLA Fellow に選出され、本作がデビュー作となる",
        cast: "公式発表なし（フルボイスではない）"
      },
      news: [
        {
          source: "講談社クリエイターズラボ 公式（発売日 2026-11-10 決定・体験版配信開始）",
          url: "https://creatorslab.kodansha.co.jp/?p=4457/"
        },
        { source: "AppBank（11-10 Steam で発売・発売記念 20％OFF セール）", url: "https://www.appbank.net/2026/11/10/game/3160071.php" }
      ],
      videos: [
        {
          label: "Steam ストアページ（無料体験版・映像を配信）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/4099810/"
        }
      ],
      hype: {
        score: 34,
        signals: [
          "大手出版社・講談社のインディー支援レーベルからの発売で、国内ゲームメディア（4Gamer・AUTOMATON・Game Spark）が発売日決定を報じた",
          "「1999 年」と廃遊園地という新式懐旧の題材、Live2D の会話劇で話題化を狙う設計",
          "第 1 章をまるごと収録した無料体験版を配信し、公式の実機映像を毎日 17 時に 8 回連続公開するプロモーションを展開",
          "3 人組のインディーチームのデビュー作で、Famitsu 期待榜など大型の期待指標には現れていない"
        ]
      },
      tags: ["PC", "発売日決定", "ホラー", "アドベンチャー", "講談社"]
    },
    {
      id: "gundam-blitz-order",
      company: "バンダイナムコエンターテインメント",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-15（新作モバイルゲームの情報解禁とネットワークテスト参加者募集開始）",
      capturedAt: "2026-10-15",
      title: { jp: "ガンダム ブリッツオーダー", cn: "高达 激战指令", en: "Gundam Blitz Order" },
      genre: "放置型シミュレーション RPG（自動進行＋部隊編成／アイテム課金型）",
      platforms: ["iOS", "Android"],
      release: "未発表（配信時期・価格は未公表。ネットワークテストは 2026-11-18〜11-24 開催予定）",
      releasePrecision: "未定",
      summary: "万代南梦宫娱乐 2026-10-15 公布的高达系列手游新作，通称「ガンブリ」。这是高达游戏首次挑战放置系玩法：端末关闭期间自动战斗仍持续进行并收集强化素材，素材最多可积攒 24 小时，用素材强化部队时全部持有单位会同步升级，因此刚入手的机体不必从头练级即可直接上阵。参战阵容收录跨越各世代的高达系列机动战士、战舰与机动装甲（ν 高达、强袭自由高达、沙扎比等），各单位分属守护／强袭／突击／炮击／狙击／支援六种「职业」，需要结合彼此相性与「EX 技能」自由配置阵型与站位。已公布内容包含与强敌首领的激战、护卫战舰抵达目的地的任务，以及与其他玩家竞争的玩法。官方同日 12:00 起招募网络测试参加者：报名至 10 月 26 日 11:59，测试 11 月 18 日至 11 月 24 日，名额 2,500 名且仅限居住在日本国内者。配信时期与收费形态均未公布。",
      highlight: "【2026-10-15 情報解禁・NT テスター募集中】バンダイナムコエンターテインメントが『ガンダム ブリッツオーダー』を発表し、同日 12:00 からネットワークテストの参加者募集を開始した（応募 10/26 11:59 まで・2,500 名・日本国内居住者限定、テストは 11/18 14:00〜11/24 13:59）。　ガンダムゲーム初の放置ジャンル挑戦作で、自動戦闘で集めた素材を使うと全ユニットがまとめてレベルアップし、新規獲得の機体も即戦力になる。MS・戦艦・MA を 6 クラスと「EX スキル」で編成する。",
      mobile: {
        status: "配信予定（時期未発表）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金型）。詳細は未発表",
        preReg: {
          open: false,
          since: "",
          reward: "事前登録は未開始。ネットワークテストのテスター募集のみ受付中（参加枠 2,500 名・日本国内居住者限定、当選連絡は 11/13 予定）"
        },
        developer: "株式会社バンダイナムコエンターテインメント",
        publisher: "株式会社バンダイナムコエンターテインメント",
        region: "日本（ネットワークテストは日本国内居住者が対象）",
        distribution: "App Store / Google Play（予定）。ストアページは未公開",
        payment: [],
        ipSource: "『機動戦士ガンダム』シリーズ（創通・サンライズ）。バンダイナムコエンターテインメントが自社で開発・運営する IP ホルダー直営作",
        series: "1979 年開始のガンダムシリーズを題材にしたモバイルゲームの新作。同社は『機動戦士ガンダム バトルオペレーション2』『SDガンダム ジージェネレーション エターナル』など複数のガンダムアプリを運営しており、本作はその中で初の放置系ジャンルにあたる",
        features: [
          "自動戦闘で強化素材を集める放置系。素材は最大 24 時間分まで保持でき、好きなタイミングで受け取れる",
          "素材を使った強化では所持ユニットがまとめてレベルアップし、新規獲得ユニットも即戦力として使える",
          "ガンダムシリーズの MS・戦艦・モビルアーマーが参戦。守護／強襲／突撃／砲撃／狙撃／支援の 6 クラスと「EX スキル」で編成・配置を組む",
          "強力なボスとの戦い、戦艦を護衛して目的地を目指すミッション、他プレイヤーとの競争要素を予定",
          "MS の開発や作中に登場したアイテムの収集など、バトル以外のガンダムコンテンツも用意"
        ],
        synopsis: "果てなき戦場へ出撃せよ——プレイヤーは部隊を率いて戦う。端末を閉じている間もモビルスーツが自動で戦い強化素材を集めてくれるため、1 日のどこかで受け取ればロスなく育成できる。編成ではクラスの相性と EX スキルを踏まえて配置を決める戦略性が軸になる。",
        cast: "公式発表なし"
      },
      news: [
        { source: "ガンダム ブリッツオーダー 公式サイト（情報解禁・ネットワークテスト募集要項と開発だより）", url: "https://gundam-blitzorder.ggame.jp/" },
        { source: "Quest Board.JP（新作発表とネットワークテスト募集の詳細、公式 X アカウントの案内）", url: "https://quest-board.jp/en/quests/buzz-leak-2026-10-15-leak-5-20261015" },
        { source: "巴哈姆特電玩資訊站（バンダイナムコエンターテインメント公式リリースの繁体字版）", url: "https://gnn.gamer.com.tw/detail.php?sn=313430" }
      ],
      videos: [
        { label: "発表トレーラー（公式サイト MOVIE 節が公式 YouTube チャンネル「GUNDAM」へリンク）", platform: "YouTube", url: "https://www.youtube.com/@GUNDAM" },
        { label: "公式サイト（作品紹介・スクリーンショット・募集要項）", platform: "公式サイト", url: "https://gundam-blitzorder.ggame.jp/" }
      ],
      hype: {
        score: 58,
        signals: [
          "ガンダムは 1979 年から続く国内最大級の IP。発表当日に国内・海外のゲームメディアが一斉に報じ、同社は 10-28 に「ガンダムゲーム 40 周年記念配信」も控えている",
          "シリーズ初の放置系ジャンルという新規性があり、ネットワークテスト募集という参加型の告知を用意している",
          "配信時期・価格・事前登録が未公表で、Famitsu 期待榜などの大型指標にはまだ現れていない",
          "公式サイトで開発ブログ「開発だより」を同日から連載開始し、継続的な情報発信の枠組みを用意している"
        ]
      },
      tags: ["新作", "手游", "放置シミュレーション", "ガンダム", "ネットワークテスト"]
    },
    {
      id: "catharsis-last-atelier",
      company: "Kodansha Game Creators Lab",
      companyJp: "株式会社講談社（講談社ゲームクリエイターズラボ）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-04（Steam 版の発売日を 2026-12-01 に決定）",
      capturedAt: "2026-11-05",
      title: { jp: "CaTHaRSiS〜The last of atelier〜（カタルシス 最後のアトリエ）", cn: "Catharsis 最后的画室", en: "Catharsis ~The Last Atelier~" },
      genre: "没入型アートアドベンチャー（ウォーキングシミュレーター）",
      platforms: ["PC (Steam)"],
      release: "2026-12-01（Steam）",
      releasePrecision: "日",
      summary: "讲谈社游戏创作者实验室发行、个人开发者 Mana 的出道作，2026-10-15 在 Steam 配信免费体验版，并确定参加 10-19 开幕的「Steam 新品节 2026 年 10 月版」。这是一款步行模拟式的沉浸艺术冒险：玩家扮演一个无名无姓、对人类与自我都一无所知的存在，在神秘声音引导下走进一幅幅名画内部，收集寄宿于画中的「记忆」。正式版计划收录以梵高、克里姆特、莫奈等画作为主题的 10 个世界，体验版则收录两关共约 30 分钟——一关把梵高《星夜》与《夜晚露天咖啡座》重构为同一座深蓝夜色小镇，玩家追随某位男子残留的记忆碎片行走，并可操控同行的狼与猫头鹰（狼可在地面疾驰、猫头鹰可升空俯瞰）；另一关取材米莱《奥菲莉娅》，乘船自水边驶入森林深处。各关没有 Game Over 与时间限制，移动手感与机关设计会随画作改变，关末均设有一段印象深刻的过场动画。对应日语、英语、简体中文，单人游玩。",
      highlight: "【11-04 発売日決定】講談社が『カタルシス〜最後のアトリエ〜』の Steam 版を 2026-12-01 に発売すると発表した。名画 10 作の世界を歩くイマーシブアート ADV で、無料体験版も引き続き配信中。　講談社ゲームクリエイターズラボが個人開発者 Mana のデビュー作を発売する形で、10-15 の体験版配信から約 3 週間で発売日が固まった。　【2026-10-15 体験版配信開始】講談社ゲームクリエイターズラボが、個人開発者 Mana のデビュー作『カタルシス〜最後のアトリエ〜』の無料体験版を Steam で配信開始。10-19 開幕の「Steam Next Fest 2026 年 10 月版」への参加も決まった。　名画の中を歩く没入型アート ADV で、体験版はゴッホ「星月夜」「夜のカフェテラス」とミレイ「オフィーリア」をモチーフにした約 30 分。製品版は 2026 年内に 10 の画作世界を収録予定。",
      console: {
        status: "2026-12-01 発売予定（Steam。無料体験版を配信中）",
        os: ["PC（Steam）"],
        monetization: "買い切り（価格は未発表）",
        developer: "Mana（個人開発者）",
        publisher: "株式会社講談社（講談社ゲームクリエイターズラボ）",
        region: "全世界（日本語・英語・簡体字に対応）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "ゴッホ、クリムト、モネらの名画を再構成した 10 の世界を歩く没入型アート ADV",
          "体験版はゴッホ「星月夜」「夜のカフェテラス」とミレイ「オフィーリア」をモチーフにした 3 ステージ（計約 30 分）を収録",
          "画作ごとに移動手段とギミックが変わる。狼に乗って疾走し、フクロウになって上空から見下ろせる",
          "ゲームオーバーも制限時間もなく、絵の光や色彩の変化を眺めながら自分のペースで進められる",
          "各ステージの最後には物語を印象づけるカットシーンが用意されている"
        ],
        synopsis: "人間について何も知らず、記憶も自我も持たない名もなき存在が、真っ白な空間で目を覚ます。謎の声に導かれて絵の中へ入り、そこに残された人々の時間と感情に触れながら、世界と人間について知っていく。",
        ipSource: "オリジナル（個人開発者 Mana による新規 IP）",
        series: "Mana は海外移住後に独学で Unreal Engine を学び、Epic Games 主催の開発コンテスト「Unreal Quest 5」で受賞。2024 年 2 月に講談社ゲームクリエイターズラボに採択され、本作がデビュー作となる",
        cast: "公式発表なし"
      },
      news: [
        { source: "Quest Board.JP（体験版配信開始・Steam Next Fest 参加・作品内容の詳細）", url: "https://quest-board.jp/en/quests/adv-steam-next-000009042-000001719" },
        { source: "Yomimono（4Gamer・電ファミニコゲーマー発の報道を集約：体験版配信開始）", url: "https://www.yomimono.id/catharsis-demo-launches-on-steam-with-starry-night-and-ophelia-stages" }
      ],
      videos: [
        { label: "作品紹介記事（公式トレーラー・スクリーンショットは記事内。専用映像 URL は未確認）", platform: "WEB", url: "https://quest-board.jp/en/quests/adv-steam-next-000009042-000001719" }
      ],
      hype: {
        score: 32,
        signals: [
          "大手出版社・講談社のインディー支援レーベルからの発売で、国内ゲームメディア（4Gamer・電ファミニコゲーマー）が体験版配信を報じた",
          "「名画の中を歩く」という題材と、画作ごとに操作感が変わる設計が独自性を持つ",
          "Steam Next Fest 2026 年 10 月版への参加が決まり、配信直後の露出が見込める",
          "個人開発のデビュー作で、Famitsu 期待榜など大型の期待指標には現れていない"
        ]
      },
      tags: ["PC", "新作", "アートADV", "講談社", "体験版"],
      caution: "本体の初出時期は一次源で特定できていない（東京ゲームショウで先行ビルドが注目されたとの報道があり、その時点は滚动窗口内）。本場時点で講談社クリエイターズラボの製品一覧に未掲載のため、体験版配信＝窗口内での初の広範リリースとして bucket は new で扱った"
    },
    {
      id: "tales-of-eternia-remastered",
      company: "Bandai Namco",
      companyJp: "株式会社バンダイナムコエンターテインメント（開発：株式会社トーセ）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-15（日本で発売。Steam 版と世界同時発売は 10-16）",
      capturedAt: "2026-10-16",
      title: { jp: "テイルズ オブ エターニア リマスター", cn: "永恒传奇 Remastered", en: "Tales of Eternia Remastered" },
      genre: "アクション RPG（リマスター）",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "PC (Steam)"],
      release: "2026-10-15（日本発売済み。PS5／PS4／Switch 2／Switch／Xbox Series X|S）／Steam 版は 2026-10-16、世界同時発売も 10-16",
      releasePrecision: "已发售",
      summary: "万代南梦宫娱乐把 2000 年 11 月发售的 PS1 用《传奇》系列本编第四作《永恒传说》首次重制，交由曾负责《圣恩传说 f Remastered》的 TOSE 开发。日本 2026-10-15 先行发售，世界其它地区为 10-16（Steam 版同为 10-16），对应 Switch／Switch 2／PS5／PS4／Xbox Series X|S／Steam 六种机种。舞台是被分割成「因费利亚」与「塞莱斯蒂亚」两个世界的行星エターニア：住在边境村拉修恩斯的 リッド・ハーシェル 与青梅竹马 ファラ・オーエルステッド 遇到失去记忆的少女 メルディ，为阻止两个世界相撞的「大坠落」而踏上寻找元素精灵クレイモス 的旅程。战斗沿用系列初期的 A-LMBS 线性动作战斗，并追加目的地标记、可关闭随机遇敌、自动战斗高速模式等便利功能，画面与音效可在「重制版／原作版」两种模式间自由切换。原作 2000 年 11 月于日本 PS1 发售（北美 2001 年以 Tales of Destiny II 之名推出），2005 年有 PSP 移植版。",
      highlight: "【2026-10-15 日本で発売】バンダイナムコエンターテインメント（開発：トーセ）の『テイルズ オブ エターニア リマスター』が日本で発売された（Steam 版と世界同時発売は 10-16）。PS5／PS4／Switch 2／Switch／Xbox Series X|S／Steam の 6 機種展開。　原作は 2000 年 11 月の PS1 用アクション RPG で、本作は「テイルズ オブ リマスタードプロジェクト」の第 4 弾。目的地マーカーの表示、遇敵オフ、自動戦闘の高速モードに加え、グラフィックと効果音を原作仕様に切り替えるモードを備える。",
      console: {
        status: "発売中（日本は 2026-10-15、世界同時発売は 2026-10-16。Steam 版は 2026-10-16）",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "Windows（Steam）"],
        monetization: "買い切り。Nintendo Switch 版はパッケージとダウンロードの両方、PS4／Switch 2／Xbox Series X|S／Steam 版はダウンロードのみ",
        developer: "株式会社トーセ",
        publisher: "株式会社バンダイナムコエンターテインメント",
        region: "日本／世界（日本語・英語・フランス語・イタリア語・ドイツ語・スペイン語・ロシア語・韓国語・簡体字・繁体字に対応）",
        distribution: "パッケージ版・ダウンロード版（Nintendo Switch はパッケージあり。他機種はダウンロード販売）",
        stores: ["Nintendo eShop", "PlayStation Store", "Microsoft Store", "Steam", "全国のゲーム取扱店"],
        features: [
          "2000 年 11 月発売の PS1 用アクション RPG『テイルズ オブ エターニア』を初めてリマスター化",
          "「テイルズ オブ リマスタードプロジェクト」の第 4 弾（第 3 弾は『テイルズ オブ グレイセス エフ リマスター』）",
          "目的地マーカーの表示、遇敵オフ、自動戦闘の高速モードといった便利機能を追加",
          "グラフィックと効果音を「リマスター版」と「原作版」で切り替えられるモードを搭載",
          "シリーズ初期の A-LMBS（アグレッシブ・リニアモーションバトルシステム）を維持した 2D リアルタイム戦闘"
        ],
        synopsis: "舞台は、二つの世界「インフェリア」と「セレステイア」に分かれた惑星エターニア。辺境の村ラシュアンの少年リッドと幼馴染のファラは、記憶を失った少女メルディと出会う。メルディの出自を探るうちに、二つの世界が衝突する「大墜落」の危機が迫っていることを知り、元素精霊クレイモス の力を使い、二つの世界を救う旅に出る。",
        ipSource: "『テイルズ オブ』シリーズ（バンダイナムコエンターテインメント）。原作は 2000 年 11 月に PS1 で発売、北米では 2001 年に『Tales of Destiny II』として展開、2005 年に PSP 版が発売された",
        series: "1995 年開始の『テイルズ オブ』シリーズ本編第 4 作。シリーズ累計販売本数は公式に公表されていない",
        cast: "公式発表なし（日本語・英語のボイス言語切り替えに対応。オープニング主題歌は Garnet Crow の「flying」）"
      },
      news: [
        { source: "任天堂 製品ページ（発売日 2026-10-15、対応機種、対応言語）", url: "https://www.nintendo.com/my/games/detail.html?id=70010000127560" },
        { source: "巴哈姆特電玩資訊站（2026-10-15 の発売と発売告知映像、バンダイナムコアジアの発売元表記）", url: "https://gnn.gamer.com.tw/detail.php?sn=313481" },
        { source: "『テイルズ オブ』シリーズ 30th Anniversary 公式サイト", url: "https://happy-30th-anniv.tales-ch.jp/" }
      ],
      videos: [
        { label: "任天堂 製品ページ（発売告知トレーラーを掲載）", platform: "官方站", url: "https://www.nintendo.com/my/games/detail.html?id=70010000127560" },
        { label: "『テイルズ オブ』30th Anniversary 公式サイト（シリーズ公式ポータル）", platform: "官方站", url: "https://happy-30th-anniv.tales-ch.jp/" }
      ],
      hype: {
        score: 47,
        signals: [
          "『テイルズ オブ』は国内に固定ファンを持ち、リマスタードプロジェクトは第 4 弾まで継続している",
          "原作は PS1 期の 2D 戦闘 A-LMBS を評価する根強いファンがおり、6 機種同時展開で間口を広げた",
          "発売日は日本 10-15／世界 10-16 と報じられ、任天堂の製品ページにも 10-15 と明記されている",
          "国内の露出は発売告知映像と店頭施策が中心で、Famitsu 期待榜には入っていない"
        ]
      },
      tags: ["主机", "RPG", "リマスター", "発売", "テイルズ"]
    },
    {
      id: "pukey-goddess-shot-trick",
      company: "Alliance Arts",
      companyJp: "株式会社Alliance Arts（発行・開発）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-10-16（無料体験版の一般公開を中止し、クローズド体験会へ変更すると発表）",
      capturedAt: "2026-10-18",
      title: { jp: "PUKEY GODDESS SHOT TRICK", cn: "酒鬼女神的酒诡", en: "PUKEY GODDESS SHOT TRICK" },
      genre: "ローグライト飲酒サバイバル（心理ホラー／ノベル）",
      platforms: ["PC (Steam)"],
      release: "2026-12-08（PC（Steam）。予定価格 4.99 ドル）",
      releasePrecision: "日",
      summary: "东京的独立发行商 Alliance Arts 与创作者 WHO YOU 共同开发的心理恐怖游戏，2026-10 在「Triple-i Initiative 2026」上发表发售日为 12-08，预计定价 4.99 美元。玩法是俄式轮盘式的拼酒生存战：玩家在地狱酒吧里与病娇恶魔ファム・スール（CV：ななひら）逐杯对饮，每杯的酒精度与效果不同，谁先「吐出灵魂」谁就输；喝得越醉，原本的规则越会崩坏，可以施展只有醉汉才使得出的招数。除饮酒对决外还可用 3D 视点探索酒吧内部，剧情随选择分岔出 7 种以上的毁灭结局。首发于 2026-04-25 的「INDIE Live Expo 2026.4.25」，Steam 愿望单在 2026-05-07 突破 20 万件、2026-09-29 突破 50 万件。原定 10-19 随 Steam 新品节公开的免费体验版，已于 2026-10-16 宣布中止一般公开，改为限定参加的线上体验会（申请入口设在官方 Discord）。制作阵容与《晕晕电波症候群》重合——制作人／导演／编剧 WHO YOU（林 風肖）、角色设计 odyk、音乐 Aiobahn +81、主题曲「DEMON'S SHOT」由 DEMONDICE 担任作词与演唱。",
      highlight: "【2026-10-16 体験版の一般公開を中止】Alliance Arts は 10-19 に予定していた無料体験版の一般公開を取りやめ、参加者限定のクローズドなオンライン体験会に変更すると発表した（申込は公式 Discord）。理由は①プレイ動画の投稿制限を適切に運用できる体制が整わないこと、②体験版の内容から生成 AI で表現・ゲーム内容を短期間に模倣・再現した作品が発売前に出る懸念の 2 点。　製品版は 2026-12-08 発売予定（予定価格 4.99 ドル）で変更なし。初公開は 2026-04-25 の INDIE Live Expo 2026、Steam のウィッシュリストは 2026-09-29 に 50 万件を突破している。本体の初出は窗口外のため bucket は update で扱う。",
      console: {
        status: "2026-12-08 発売予定（Steam。10-19 の無料体験版の一般公開は中止し、クローズド形式のオンライン体験会に変更）",
        os: ["Windows（Steam）"],
        monetization: "買い切り（予定価格 4.99 ドル）",
        developer: "Alliance Arts／WHO YOU",
        publisher: "株式会社Alliance Arts",
        region: "世界（日本語のほか簡体字などの字幕に対応）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "酒精度と効果が異なるショットグラスを選び合う、ロシアンルーレット形式の飲酒サバイバル",
          "飲めば飲むほどルールが壊れていき、酔漢にしか使えない「酔っ払いの技」で切り抜ける",
          "3D で構築された地獄のバー（Pandemonium）を探索し、選択の積み重ねで 7 種類以上の破滅的マルチエンドに分岐",
          "『暈暈電波症候群』の制作陣（WHO YOU／odyk／ななひら）が再集結し、音楽は Aiobahn +81、主題歌は DEMONDICE",
          "Steam のウィッシュリストは 2026-09-29 時点で 50 万件を突破し、発売前から国内外で反響が大きい"
        ],
        synopsis: "地獄のバーで、あなたを殺したいほど愛している悪魔「ファム・スール」と一晩の飲み比べに挑む。唯一のルールは、相手を泥酔させて「魂を吐かせる」こと。飲むほどに規則が崩れ、酔った者だけが使える技が増えていく。二日酔いの向こう側にあるのは、7 通り以上の破滅的な結末のいずれかだ。",
        ipSource: "オリジナル（Alliance Arts と WHO YOU による新規 IP）",
        series: "Alliance Arts の前作『暈暈電波症候群（Yunyun Syndrome!? Rhythm Psychosis）』と制作陣を共有する姉妹企画的な位置づけ。同作は世界累計 15 万本を突破している",
        cast: "ファム・スール：ななひら（公式発表。日本語音声）"
      },
      news: [
        { source: "Steam ストアページ（発売日 2026-12-08・予定価格・対応字幕）", url: "https://store.steampowered.com/app/4150720/" },
        { source: "巴哈姆特電玩資訊站（12-08 発売決定、10-19 の初回体験版、作品内容と制作陣）", url: "https://gnn.gamer.com.tw/detail.php?sn=313246" },
        { source: "4Gamers（ウィッシュリスト 50 万件突破と Triple-i Initiative 2026 での発売日発表）", url: "https://www.4gamers.com.tw/news/detail/82580/pukey-goddess-shot-trick-release-date-announcement" },
        { source: "ファミ通.com（2026-10-16 21:07／無料体験版の一般公開中止とクローズド体験会への変更、理由 2 点）", url: "https://www.famitsu.com/article/202610/91245" }
      ],
      videos: [
        { label: "Steam ストアページ（発売告知トレーラーを掲載）", platform: "Steam", url: "https://store.steampowered.com/app/4150720/" },
        { label: "公式 X（ファム・スール 名義で設定画・描き下ろしを公開）", platform: "X", url: "https://x.com/pukeygoddess" }
      ],
      hype: {
        score: 56,
        signals: [
          "Steam のウィッシュリストが 2026-05-07 に 20 万件、2026-09-29 に 50 万件を突破。数値シグナルが明確に公開されている",
          "『暈暈電波症候群』の制作陣（WHO YOU／odyk／ななひら）が再集結し、主題歌を DEMONDICE が担当するなど話題性が高い",
          "Triple-i Initiative 2026 という海外向けインディーショーケースで発売日を発表し、海外メディアの転載も広い",
          "発売は 2026-12-08 で、Famitsu 期待榜などの国内指標には現れていない"
        ]
      },
      tags: ["PC", "発売日決定", "ローグライト", "ホラー", "Alliance Arts"]
    },
    {
      id: "uta-macross-revival",
      company: "AUGUST Inc.（企画・プロデュース）／開発：xeen Inc.",
      companyJp: "AUGUST Inc.（企画・プロデュース）／開発：xeen Inc.",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-10-20（支援総額 1 億 5,000 万円突破と最後のストレッチゴールを発表）",
      capturedAt: "2026-10-21",
      title: { jp: "歌マクロス スマホDeカルチャー 復活プロジェクト", cn: "歌之超时空要塞（复活企划）", en: "Uta Macross: Smartphone De-Culture (Revival Project)" },
      genre: "リズムゲーム（買い切り型リメイク／ガチャ廃止）",
      platforms: ["iOS", "Android", "PC (Steam)"],
      release: "2027年春（Steam／iOS／Android 予定。家庭用機版はその後に発売。価格は未定）",
      releasePrecision: "季",
      summary: "《超时空要塞》系列手机节奏游戏《歌マクロス スマホDeカルチャー》（2017 年 8 月由 DeNA 配信、2022 年 6 月停服）的复活企划，2026-09-10 20:00 起在 CAMPFIRE 展开众筹。目标 3000 万日元在开跑约 1 小时后即达成，9-16 突破 1.14 亿、10-14 达 1.39 亿，10-20 突破 1.5 亿日元并达成第 5 档。与旧作不同，本次改为买断制并废除角色强化扭蛋，在 iOS／Android 之外追加 Steam 版，原生支持键鼠与主流手柄；保留当年高规格的演唱会舞台演出与插画，收录约 50 首歌曲、★4 以上卡牌 1000 张以上、每名歌姬 20 套以上服装，追加内容以 DLC 提供。按达成额分档解锁：7500 万启动家用机版开发、9000 万扩充 3D 演唱会曲目、1 亿追加完全新曲、1.35 亿大幅扩充特制画集、1.5 亿着手多款家用机版；家用机版将在手机与 PC 版之后推出。众筹至 10-31，最后两档为 1.8 亿（衣装追加 DLC）与 2 亿（旧作未收录新曲）。",
      highlight: "【2026-10-20 支援総額 1 億 5,000 万円突破】2017 年配信・2022 年 6 月にサービス終了したスマホ向けリズムゲーム『歌マクロス スマホDeカルチャー』の買い切りリメイクが、CAMPFIRE のクラウドファンディングで支援総額 1 億 5,000 万円を突破し、5 つ目のストレッチゴール「複数の家庭用ゲーム機版の開発に着手」を達成した。　家庭用機版はスマホ・PC 版のリリース後に販売予定。10-31 の終了日に向けて最後のストレッチゴールが設定され、1 億 8,000 万円で歌姫の衣装追加（基本パッケージ後の DLC）、2 億円で旧作に未収録だった新規楽曲の追加が実施される。目標 3,000 万円は開始から約 1 時間で達成し、支援者は 4,700 名を超えた。",
      mobile: {
        status: "配信予定（2027 年春）",
        os: ["iOS", "Android"],
        monetization: "買い切り（原版のキャラクター強化ガチャを廃止。価格は未定）",
        preReg: {
          open: false,
          since: "",
          reward: "事前登録は未開始。CAMPFIRE のクラウドファンディング（2026-09-10 20:00〜10-31 23:59、目標 3,000 万円）の支援者向けリターンとして PC 版ダウンロードキーなどが用意されている"
        },
        developer: "xeen Inc.（開発）／AUGUST Inc.（企画・プロデュース）",
        publisher: "AUGUST Inc.",
        region: "日本（クラウドファンディングは CAMPFIRE で国内向けに実施）",
        distribution: "App Store / Google Play（予定）／PC（Steam）／クラウドファンディングのリターンに PC 版ダウンロードキー",
        payment: [],
        ipSource: "『マクロス』シリーズ（ビックウエスト）。原版『歌マクロス スマホDeカルチャー』は DeNA が 2017 年 8 月に配信し、2022 年 6 月にサービスを終了した",
        series: "1982 年の『超時空要塞マクロス』に始まるシリーズ。ゲーム側は 2017 年のスマホ向けリズムゲームが前身で、本作はその買い切りリメイクとして位置づけられる",
        features: [
          "スマホ向けリズムゲーム『歌マクロス スマホDeカルチャー』を買い切り型として再構築し、iOS／Android に加えて Steam 版を新たに用意する",
          "原作のキャラクター強化ガチャを廃止し、買い切り＋DLC の販売形態へ変更する",
          "当時の高品質なライブ演出とイラストを保持しつつ、キーボード・マウスおよび主要ゲームパッドへのネイティブ対応を実装する",
          "基本パッケージに約 50 曲、★4 以上のプレート 1,000 枚超、歌姫ごとに 20 着以上の衣装を収録",
          "追加楽曲・衣装・プレートは DLC で順次展開し、達成額に応じてコンシューマー機への展開も検討する"
        ],
        synopsis: "マクロスシリーズ 40 余年分の楽曲とキャラクターを 3D ライブで楽しむリズムゲーム。プレイヤーは歌姫たちのステージを追体験しながら、楽曲と衣装を集めて自分だけのライブを組み立てていく。買い切り型への転換により、サービス終了で遊べなくなった体験を現行環境で長く楽しめる形に作り直すことが主眼に置かれている。",
        cast: "公式発表なし（原版に登場した歌姫たちの続投が前提とみられるが、キャストの個別発表は 2026-10-16 時点でない）"
      },
      news: [
        { source: "gamebiz（支援総額 1 億 5,000 万円突破と最後のストレッチゴール）", url: "https://gamebiz.jp/news/434474" },
        { source: "巴哈姆特電玩資訊站（募資総額 1 億 3,900 萬元突破・追加回饋方案、実施期間・対応平台・権利表記）", url: "https://gnn.gamer.com.tw/detail.php?sn=313428" },
        { source: "CAMPFIRE 特設ページ（購買型クラウドファンディングの実施期間・目標金額・リターン）", url: "https://camp-fire.jp/projects/951391/view" },
        { source: "Gameforce Mobile（クラウドファンディングの推移と収録内容の整理）", url: "https://gameforcemobile.com/news/5540-macross-rhythm-game-revival-raises-139-million-yen-as-fans-fight-to-restore-a-lost-mobile-" }
      ],
      videos: [
        { label: "CAMPFIRE 特設ページ（プロジェクト紹介映像・開発状況を掲載）", platform: "官方站", url: "https://camp-fire.jp/projects/951391/view" },
        { label: "公式サイト『歌マクロス』", platform: "官方站", url: "https://uta.macross.site" },
        { label: "公式 X（@uta_macross）", platform: "X", url: "https://x.com/uta_macross" }
      ],
      hype: {
        score: 66,
        signals: [
          "クラウドファンディングは目標 3,000 万円を開始約 1 時間で達成し、10-20 時点で 1 億 5,000 万円・支援者 4,700 名超。金額と人数という公開シグナルが明確に出ている",
          "2017 年配信・2022 年 6 月サービス終了という「遊べなくなった」タイトルの復活であり、当時のユーザーの需要が直接金額に表れた",
          "ガチャを廃した買い切り型への転換と Steam 版の新設が、海外メディア（CBR ほか）でも報じられた",
          "発売は 2027 年春で、Famitsu 期待榜などの国内指標にはまだ現れていない"
        ]
      },
      tags: ["新作", "跨平台", "リズムゲーム", "マクロス", "クラウドファンディング"]
    },
    {
      id: "kigetsu-night-of-the-waning-moon",
      company: "エディア",
      companyJp: "株式会社エディア",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-16（Steam ストアページ公開・体験版配信開始）",
      capturedAt: "2026-10-16",
      title: {
        jp: "虧月の夜",
        cn: "亏月之夜",
        en: "Kigetsu: Night of the Waning Moon"
      },
      genre: "タイムリープ・サバイバルホラー ADV",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "2026-01-29（Nintendo Switch 版 発売済み・税込 5,280 円）／PC (Steam) 版は発売日・価格とも未発表",
      releasePrecision: "已发售",
      summary: "日本 IP・出版企业 エディア 制作的时光回溯型生存恐怖冒险游戏。舞台设于昭和初期一座与外界隔绝的农村，主人公每失去一次性命就会被送回同一时刻，在不断重复的循环里逐步逼近村庄隐藏的真相。公开发表的场景图以「每一次死亡都有重量」为基调：血泪交加倒地的少女、隔着格子微笑的独眼人物、举着锄头镰刀与火把逼近的村民，以及红色残月下与长发异形对峙的白衣身影。Switch 版已于 2026-01-29 发售（CERO D），原案由曾参与《银河系天使》系列与《.hack》的森本浩二担任。Steam 版仅公开商店页与体验版，发售日、价格均未公布。",
      highlight: "【2026-10-16 Steam 体験版配信】昭和初期の閉鎖的な農村を舞台に、命を落とすたびに同じ時間へ巻き戻されるタイムリープ・サバイバルホラー ADV『虧月の夜（きげつのよる／英題：Kigetsu: Night of the Waning Moon）』が Steam ストアページを公開し、あわせて体験版の配信を開始した。　Nintendo Switch 版は 2026-01-29 に発売済み（税込 5,280 円・CERO D）で、本体が観測期間より前のため他機種版の展開として記録する。Steam 版の発売日・価格は「Coming soon」で未発表。原案は森本浩二氏。",
      news: [
        { source: "Quest Board.JP（Steam ストアページ公開と体験版配信、公式サイト NEWS 2026-10-16 付の告知）", url: "https://quest-board.jp/quests/buzz-leak-2026-10-16-leak-5-20261016" },
        { source: "公式サイト『虧月の夜』NEWS（2026-10-16 付 体験版配信のお知らせ）", url: "https://kigetsunoyoru.com/" }
      ],
      videos: [
        { label: "公式オープニングムービー（公式 YouTube）", platform: "YouTube", url: "https://youtu.be/GU0ITWyAYSI" }
      ],
      hype: {
        score: 42,
        signals: [
          "Nintendo Switch 版が 2026-01-29 に発売済みの移植展開で、新規発表ではなく Steam ストアページ公開と体験版配信",
          "Steam ストアページは日本語・英語に対応し、発売日と価格はいずれも未発表",
          "原案に森本浩二氏（『ギャラクシーエンジェル』シリーズや『.hack』）を迎えたタイムリープ・ホラー ADV という企画の独自性"
        ]
      },
      tags: ["PC", "Steam", "Nintendo Switch", "移植", "ホラー", "ADV", "タイムリープ"]
    },
    {
      id: "grisaia-shuuketsu-no-hyakka",
      company: "グッドスマイルカンパニー × フロントウイング",
      companyJp: "株式会社グッドスマイルカンパニー（企画・製作）／株式会社フロントウイング（企画・製作。開発・運営：CLYRE, Inc.）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-10-16（日本で事前登録受付開始）",
      capturedAt: "2026-10-17",
      title: {
        jp: "グリザイア 集結の百果",
        cn: "灰色 集結的百果",
        en: "Grisaia: Shuuketsu no Hyakka"
      },
      genre: "育成シミュレーション（基本無料・一部アイテム課金型）",
      platforms: ["iOS", "Android"],
      release: "2026年内（配信時期・価格は未公表）",
      releasePrecision: "年",
      summary: "《灰色 集結的百果》是「灰色」系列 15 周年纪念企划的智能手机专用养成模拟游戏，由 Good Smile Company 与 Frontwing 共同企划制作、CLYRE 负责开发与运营。作品于 2026 年 2 月 27 日的「灰色系列 15 周年纪念特别节目」中首次公开，2026 年 10 月 16 日起在日本 App Store 与 Google Play 开放事前登录，预定 2026 年内上线，基本免费、部分道具付费。游戏集结《灰色的果实》《灰色的迷宮》《灰色的乐园》《灰色的幻影扳机》等历代作品角色，并有 6 名自称「风见雄二女儿」的神秘少女首次登场——设定为从 20 年后的未来穿越至现代，展开跨越作品与时代的新故事。主题曲「グレイズブレンダー」由南條愛乃演唱，作词桑島由一、作曲编曲藤間仁（Elements Garden）。同企划的家庭用 ADV《灰色的新果实 -集結的百果-》（2027 年预定）与本作剧情相连。",
      highlight: "【2026-10-16 事前登録開始】「グリザイア」シリーズ 15 周年企画のスマホ向け育成シミュレーション『グリザイア 集結の百果』が、2026-10-16 から日本の App Store と Google Play で事前登録を開始した。企画・製作はグッドスマイルカンパニーとフロントウイング、開発・運営は CLYRE。基本プレイ無料（一部アイテム課金制）で 2026 年内の配信を予定している。　本体の初公開は 2026-02-27 の「グリザイア シリーズ 15 周年記念特別番組」で観測期間より前のため、更新として記録する。歴代シリーズのキャラクターに加え、「風見雄二の娘」を名乗る 6 人の少女が新たに登場し、同じ 15 周年企画の家庭用 ADV『グリザイアの新果実 -集結の百果-』と物語がリンクする。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（一部アイテム課金制）",
        preReg: {
          open: true,
          since: "2026-10-16",
          reward: "到達報酬の詳細は公式サイトで案内（本稿執筆時点で人数目標・報酬内容の具体は未公表）"
        },
        developer: "CLYRE, Inc.（企画・製作：株式会社グッドスマイルカンパニー／株式会社フロントウイング）",
        publisher: "株式会社グッドスマイルカンパニー／株式会社フロントウイング",
        region: "日本",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        ipSource: "『グリザイア』シリーズ（原作・権利元：株式会社フロントウイング）。2011 年の『グリザイアの果実』に始まるシリーズの 15 周年記念企画",
        series: "『グリザイア』シリーズは 2011-02-25 発売の『グリザイアの果実』に始まり『グリザイアの迷宮』『グリザイアの楽園』『グリザイア ファントムトリガー』『グリザイア クロノスリベリオン』と展開してきた。本作はシリーズ 15 周年記念として 2026-02-27 の記念番組で初公開されたスマホ向け育成シミュレーションで、同じ 15 周年企画として発表された家庭用 ADV『グリザイアの新果実 -集結の百果-』（2027 年予定・機種未発表）と物語がリンクする",
        features: [
          "『グリザイアの果実』『グリザイア ファントムトリガー』など歴代シリーズのキャラクターが一堂に集結する育成シミュレーション",
          "「風見雄二の娘」を名乗る 6 人の少女が本作で初登場。20 年後の未来から現代へやって来たという設定で新章を描く",
          "iOS・Android 専用。基本プレイ無料（一部アイテム課金制）で 2026 年内の配信を予定",
          "主題歌「グレイズブレンダー」は南條愛乃が歌唱、作詞は桑島由一、作曲・編曲は藤間仁（Elements Garden）",
          "同じ 15 周年企画の家庭用 ADV『グリザイアの新果実 -集結の百果-』と物語がリンクする"
        ],
        synopsis: "『グリザイア』シリーズ 15 周年記念のスマートフォン向け育成シミュレーション。歴代シリーズのキャラクターに加え、「風見雄二の娘」を名乗る 6 人の少女が新たに登場する。彼女たちは 20 年後の未来から現代へと時を超えて集結したとされ、作品の枠を越えて交差する新たな物語が描かれる。プレイヤーは少女たちを育成しながら物語を追う。",
        cast: "公式発表なし（主題歌歌唱：南條愛乃）",
        caution: "開発・運営の CLYRE, Inc. は資本構成を一次源で確認できていない（企画・製作はグッドスマイルカンパニーとフロントウイングの共同発表）"
      },
      news: [
        { source: "巴哈姆特 GNN（2026-10-16 に日本で事前登録開始／開発・運営元と主題歌情報）", url: "https://gnn.gamer.com.tw/detail.php?sn=313576" },
        { source: "AppBank（シリーズ 15 周年企画の発表を報じる記事。同企画のスマホ向け『グリザイア 集結の百果』に言及）", url: "https://www.appbank.net/2026/09/01/game/3092248.php" }
      ],
      videos: [
        { label: "巴哈姆特 GNN の記事ページ（前導 PV の内容と事前登録の導線を掲載）", platform: "媒体", url: "https://gnn.gamer.com.tw/detail.php?sn=313576" }
      ],
      hype: {
        score: 44,
        signals: [
          "『グリザイア』は 2011 年から続くフロントウイングの代表ブランドで、15 周年企画として家庭用 ADV と歩調を合わせた展開が組まれている",
          "企画・製作が株式会社グッドスマイルカンパニーと株式会社フロントウイング（いずれも日本資本）",
          "2026-02-27 の 15 周年記念特別番組で初公開されてから事前登録開始まで約 8 か月あり、関心はシリーズ従来ファンが中心",
          "事前登録者数の公表や Famitsu 期待榜への登場はまだ無く、大型指標は低め"
        ]
      },
      tags: ["新作", "手游", "育成シミュレーション", "グリザイア", "フロントウイング"]
    },
    {
      id: "grisaia-shin-kajitsu-shuuketsu-no-hyakka",
      company: "グッドスマイルカンパニー × フロントウイング",
      companyJp: "株式会社グッドスマイルカンパニー（製作・配信）／株式会社フロントウイング（制作）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-01（シリーズ 15 周年記念の完全新作 ADV として発表）",
      capturedAt: "2026-10-17",
      title: {
        jp: "グリザイアの新果実 -集結の百果-",
        cn: "灰色的新果实 -集結的百果-",
        en: "Grisaia no Shin Kajitsu: Shuuketsu no Hyakka"
      },
      genre: "ADV（ビジュアルノベル）",
      platforms: ["未発表"],
      release: "2027 年予定（対応機種・価格は未発表）",
      releasePrecision: "年",
      summary: "《灰色的新果实 -集結的百果-》是「灰色」系列 15 周年纪念的完全新作 ADV（视觉小说），由 Frontwing 制作、Good Smile Company 企划与发行，2026 年 9 月 1 日发表，预定 2027 年发售，对应机种与价格均未公布。剧本由 Frontwing 的永田瑠異（Storyberry）执笔，角色设计与原画由渡辺明夫担当。故事与同属 15 周年企划的智能手机游戏《灰色 集結的百果》相连：20 年后的未来穿越而来的 6 名自称「风见雄二女儿」的少女，与风见雄二及历代女主角共同揭开系列新篇章。官方 X（@grisaia_100）将持续公布后续情报。",
      highlight: "【2026-09-01 発表】「グリザイア」シリーズ 15 周年記念の完全新作 ADV『グリザイアの新果実 -集結の百果-』が 2026-09-01 に発表された。制作はフロントウイング、製作・配信はグッドスマイルカンパニー、脚本は永田瑠異（ストーリィベリー）、キャラクターデザイン・原画は渡辺明夫。2027 年発売予定で、対応機種と価格は未発表。　同時期に発表されたスマホ向け『グリザイア 集結の百果』と物語がリンクし、「風見雄二の娘」を名乗る 6 人の少女が登場する。続報は公式 X（@grisaia_100）で案内される。",
      console: {
        status: "開発中（2027 年発売予定。対応機種・価格は未発表）",
        monetization: "未発表（フロントウイングの既存 ADV は買い切りが中心）",
        developer: "株式会社フロントウイング",
        publisher: "株式会社グッドスマイルカンパニー",
        region: "未発表（同社の既存 ADV は日本国内向けが中心）",
        distribution: "未発表",
        features: [
          "『グリザイア』シリーズ 15 周年記念の完全新作 ADV（ビジュアルノベル）",
          "脚本はフロントウイングの永田瑠異（ストーリィベリー）、キャラクターデザイン・原画は渡辺明夫",
          "制作はフロントウイング、製作・配信はグッドスマイルカンパニーという分業体制",
          "スマホ向け『グリザイア 集結の百果』と物語がリンクし、風見雄二・歴代ヒロイン・「風見雄二の娘」を名乗る 6 人の少女が共演する",
          "対応機種・価格・2027 年内の具体的な発売日はいずれも未発表"
        ],
        synopsis: "『グリザイア』シリーズ 15 周年記念の完全新作 ADV。風見雄二とおなじみのヒロインたちに加え、「風見雄二の娘」を名乗る 6 人の少女が登場する。時を超えて集結した少女たちとともに、シリーズの新たな物語が幕を開ける。20 年後の未来から現代へやって来たという設定が明かされており、スマートフォン向け『グリザイア 集結の百果』とリンクした物語が描かれる。",
        ipSource: "『グリザイア』シリーズ（原作・権利元：株式会社フロントウイング）",
        series: "『グリザイア』シリーズは 2011 年の『グリザイアの果実』に始まり、テレビアニメ化や『グリザイア ファントムトリガー』『グリザイア クロノスリベリオン』などへ展開した。本作はシリーズ 15 周年記念として 2026-09-01 に発表された完全新作 ADV で、同時期に発表されたスマートフォン向け『グリザイア 集結の百果』と物語がリンクする",
        cast: "公式発表なし",
        caution: "対応機種・価格・2027 年内の具体的な発売日はいずれも未発表"
      },
      news: [
        { source: "AppBank（2026-09-01 の発表内容・スタッフ・公式 X）", url: "https://www.appbank.net/2026/09/01/game/3092248.php" }
      ],
      videos: [
        { label: "公式 X（@grisaia_100。続報はここで案内と発表元が明記）", platform: "公式 X", url: "https://x.com/grisaia_100" }
      ],
      hype: {
        score: 40,
        signals: [
          "『グリザイア』は 15 年続くフロントウイングの代表ブランドで、完全新作 ADV の発表自体がシリーズファンの関心を集める",
          "制作をフロントウイング、製作・配信をグッドスマイルカンパニーが担う日本資本のみの体制",
          "2027 年発売予定ながら対応機種・価格が未発表で、現時点では情報量が限られる",
          "プレミア感を狙って続報を公式 X に集約する告知方針のため、現時点の外部露出は小さい"
        ]
      },
      tags: ["新作", "ADV", "グリザイア", "フロントウイング", "15周年"]
    },
    {
      id: "morpho-reverie",
      company: "フォーミライ",
      companyJp: "フォーミライ株式会社（開発：Spectra Motif Studio）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-08-31（Steam ストアページと初報 PV を公開）",
      capturedAt: "2026-10-17",
      title: {
        jp: "Morpho Reverie",
        cn: "闪蝶幻想曲 Morpho Reverie",
        en: "Morpho Reverie"
      },
      genre: "音楽アドベンチャー（リズムゲーム＋ビジュアルノベル）",
      platforms: ["PC（Steam）"],
      release: "未発表（2026-10-15 に無料体験版を配信。本編の発売日・価格は未公表）",
      releasePrecision: "未定",
      summary: "《Morpho Reverie（闪蝶幻想曲）》是日本的音乐冒险（节奏游戏＋视觉小说）游戏，由 Spectra Motif Studio 开发、フォーミライ株式会社发行。2026 年 8 月 31 日首次公开 Steam 商店页与首支宣传影片，2026 年 10 月 15 日配信免费体验版，收录第 1 章与全 11 曲；本编发售日与价格未公布。舞台设于近未来 2040 年，玩家扮演作曲家「黎音」寻找在音乐比赛中失踪的知音「希羽」，而出现在舞台上的却是与希羽一模一样的 AI 复制体「キーヴァα」；主线剧本超过 30 万字，含 5 个主要结局与多个分支结局。作曲由 ARForest、onoken、久保田修、かねこちはる 等人参与，主线含 20 首以上专属曲，音游模式另可游玩 BlackY 等人的授权曲，合计可游玩曲目超过 80 首，对应日语・英语・简繁中文・韩语。",
      highlight: "【2026-10-15 体験版配信】音楽アドベンチャー『Morpho Reverie（モルフォ・レヴァリエ）』が Steam で無料体験版の配信を開始した。第 1 章と全 11 曲を収録し、フルボイスの書き下ろしおまけストーリーも体験できる。本編は PC（Steam）向けで、発売日・価格は未発表。　開発は Spectra Motif Studio、パブリッシングはフォーミライ株式会社。2040 年を舞台に、失踪した知音「希羽」と AI レプリカ「キーヴァα」を巡る物語で、AUTO PLAY モードにより音ゲーが苦手なプレイヤーでもストーリーを追える。",
      console: {
        status: "開発中（2026-10-15 に Steam で無料体験版を配信。本編の発売日・価格は未発表）",
        os: ["Windows"],
        monetization: "未発表（買い切り想定。Steam ストアページに価格表示なし）",
        developer: "Spectra Motif Studio",
        publisher: "フォーミライ株式会社",
        region: "全世界（日本語・英語・簡体字・繁体字・韓国語）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "リズムゲームパートとビジュアルノベルパートを交互に進める音楽アドベンチャー",
          "2040 年を舞台に、失踪した知音「希羽」と、彼女と瓜二つの AI レプリカ「キーヴァα」を巡る SF ミステリー",
          "30 万字超のメインシナリオと、5 つのメインエンディング＋複数のサブエンディング",
          "ARForest、onoken、久保田修、かねこちはる らが楽曲を提供し、可遊玩曲は 80 曲以上",
          "AUTO PLAY モードを備え、リズムゲームが苦手でも物語を追える設計",
          "体験版は第 1 章と全 11 曲、フルボイスの書き下ろしおまけストーリーを収録"
        ],
        synopsis: "近未来の 2040 年。作曲家の黎音（レイン）は、音楽コンクールの最中に失踪した知音・希羽（キーヴァ）を探して旅をする。しかしステージに現れたのは、希羽と瓜二つの AI レプリカ「キーヴァα」だった。人間と AI レプリカが芸術を通じて対決するという状況の中、黎音は多くの演奏者と出会い、演奏を支えながら希羽失踪の真相に近づいていく。プレイヤーは主人公の性別を選択できる。",
        ipSource: "オリジナル（Spectra Motif Studio の新規 IP）",
        series: "パブリッシャーのフォーミライ株式会社は本作が初の大型タイトル。リズムゲームと ADV を融合させた構成は『シンフォニック＝レイン』系譜の音楽 ADV と比較されることが多い",
        cast: "黎音（Rein／主人公・男女選択可）、希羽（Keeva）、キーヴァα ほか。主要キャストに石川界人・安済知佳らが参加",
        caution: "本編の発売日・価格はいずれも未発表"
      },
      news: [
        { source: "AppBank（2026-10-15 の体験版配信開始・収録内容と開発／発行元）", url: "https://www.appbank.net/2026/10/16/game/3133608.php" },
        { source: "AUTOMATON（作品概要・キャスト・アクセス可能な曲数と対応言語）", url: "https://automaton-media.com/en/news/morpho-reverie-combines-rhythm-gameplay-and-a-visual-novel-in-a-narrative-exploring-musicians-being-replaced-by-ai" },
        { source: "AppBank（2026-09-28 ストーリートレーラー公開とキャスト解禁・公式サイト／公式 X／公式 YouTube の URL）", url: "https://www.appbank.net/2026/09/28/game/3116813.php" }
      ],
      videos: [
        { label: "Steam ストアページ（体験版配信中）", platform: "Steam", url: "https://store.steampowered.com/app/5057180" },
        { label: "公式 YouTube チャンネル（トレーラー・PV）", platform: "YouTube", url: "https://www.youtube.com/@MorphoReverie" }
      ],
      hype: {
        score: 38,
        signals: [
          "国内の音楽ゲーム・ADV ファン向けの新規 IP で、ARForest・onoken・久保田修・かねこちはる ら豪華な楽曲陣と 80 曲以上の可遊玩曲を訴求している",
          "開発は Spectra Motif Studio、パブリッシングはフォーミライ株式会社といずれも日本側",
          "2026-08-31 の初報、09-28 のストーリートレーラー、10-15 の体験版と段階的に露出を増やしているが、大型の期待指標には未登場",
          "対応言語が日・英・簡繁中・韓の 5 言語で、海外の音ゲーファン層も視野に入れた構成"
        ]
      },
      tags: ["新作", "PC", "Steam", "音楽ゲーム", "ADV", "体験版"]
    },
    {
      id: "digimon-alysion",
      company: "バンダイナムコエンターテインメント",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-11-24（正式配信開始・世界 183 の国と地域で展開）",
      capturedAt: "2026-11-26",
      title: { jp: "DIGIMON ALYSION", cn: "数码宝贝 Alysion", en: "Digimon Alysion" },
      genre: "デジタルカードゲーム（リアルタイム対戦／基本無料・アイテム課金型）",
      platforms: ["iOS", "Android"],
      release: "2026-11-24（配信済み。世界 183 の国と地域）",
      releasePrecision: "日",
      summary: "《DIGIMON ALYSION》是万代（バンダイ）以实体《数码宝贝卡牌游戏》为原型的智能手机数字卡牌游戏。2026-10-28 起在日本在内的全球 49 个国家与地区开始事前登录。规则近乎原样复刻实体版——保留「内存系统」与「进化」，玩家把数码宝贝放进战斗区域、靠进化强化并打穿对手全部安全区取胜；除既存卡牌数字化外另收本作限定新卡。剧情模式以 Web 漫画／小说《数码宝贝 Liberator》世界观为底。2026-11-10 官方宣布日本与北美合计事前登录突破 20 万人，并公开 25 万／30 万／35 万（各 BD 卡包券 10 张）与 40 万（BT1-084 奥米加兽）的加码报酬。2026-11-15 的「DIGI-ALY TIMES」生放送进一步公开：发售时的第 4 弹卡包 [BD-04] GREAT LEGEND（前有 BD-01 NEW EVOLUTION／BD-02 ULTIMATE POWER／BD-03 UNION IMPACT）、带引导对战的剧情模式、以及发售纪念活动「バトルカーニバル デュークモン Ver.」；每日可免费开 1 包，多余卡可换成代币再换指定卡。事前登录追加新档：45 万人达成送 BT1-010 亚古兽（异画），官方 Discord 达 1.5 万人送 BD-04 卡包券 5 张。2026-11-24 正式配信，覆盖全球 183 个国家与地区（事前登录阶段仅 49 个），事前登录最终突破 45 万人；全服发放 BD-01〜BD-04 卡包券各 10 张（合计 40 张）、ゲムモン／メタルガルルモン／ウォーグレイモン／オメガモン／アグモン（异画）与 SEC 确定券 1 张，需在游戏内邮箱 30 日内领取，另附 10 天登录奖励；11-26 起开放排位赛与「バトルカーニバル デュークモン Ver.」限时活动。",
      highlight: "【11-24 配信開始・世界 183 の国と地域へ】バンダイの『DIGIMON ALYSION』が配信を開始した。事前登録は 49 か国で始まり 45 万人を集め、ローンチ時に 183 の国と地域へ一気に拡大した。　全員配布は BD-01〜BD-04 のパックチケット各 10 枚（計 40 枚）＋ゲムモン／メタルガルルモン／ウォーグレイモン／オメガモン／アグモン（別イラスト）＋SEC 確定チケット 1 枚。受け取りはゲーム内メールから 30 日以内で、11-26 からランクマッチと「バトルカーニバル デュークモン Ver.」が始まる。　本体の初出は 2025-03-20 の「DIGIMON CON 2025」で観測窓より前のため、更新として記録する。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金型。プレミアムバトルパスあり）",
        preReg: {
          open: false,
          since: "2026-10-28",
          reward: "45 万人で配信開始（2026-11-24）。全員配布：BD-01 NEW EVOLUTION／BD-02 ULTIMATE POWER／BD-03 UNION IMPACT／BD-04 GREAT LEGEND のパックチケット各 10 枚（計 40 枚）、BT1-002 ゲムモン、BT1-044 メタルガルルモン、BT1-025 ウォーグレイモン、BT1-084 オメガモン、BT1-010 アグモン（別イラスト）、SEC 確定チケット 1 枚。ゲーム内メールから 30 日以内に受け取り",
        },
        developer: "株式会社バンダイナムコエンターテインメント",
        publisher: "株式会社バンダイナムコエンターテインメント",
        region: "日本を含む世界 183 の国と地域（日本語・英語・簡体字／繁体字中国語・韓国語）",
        distribution: "App Store / Google Play（世界 183 の国と地域で配信中）",
        payment: [],
        ipSource: "『デジタルモンスター／デジモンカードゲーム』（権利元：株式会社バンダイ）。Web コミック『デジモンリベレイター』と世界観を共有",
        series: "デジモンシリーズは 1997 年の携帯育成玩具「デジタルモンスター」に始まり、アニメ・玩具・カードゲームへ展開してきた。スマホ向けでは既に『デジモンUP』が配信されており、本作はカードゲーム部門のデジタル展開として位置づけられる",
        features: [
          "物理『デジモンカードゲーム』をスマホ向けに再構築し、オンラインでリアルタイム対戦できるデジタルカードゲーム",
          "進化演出のアニメーション化、対戦テンポの短縮、デジタル向けに再設計した UI を実装",
          "デジタル版独占カードとオリジナルキャラクターを収録し、Web コミック『デジモンリベレイター』と世界観を共有",
          "フレンド間のプライベート PvP と多言語対応を予定。2026-12 発売の物理スターターデッキと連動した展開を見込む"
        ],
        synopsis: "物理カードゲーム『デジモンカードゲーム』をそのままデジタルに移植するのではなく、スマートフォン向けに対戦体験を再設計したオンラインカードゲーム。プレイヤーはデッキを組んでリアルタイムに対戦し、進化の過程がアニメーションで描かれる。",
        cast: "公式発表なし",
        caution: "配信日について一次源で 1 日の差がある。バンダイのプレスリリースは「Official release: Tuesday, November 24, 2026」、公式サイトの告知は「11/25 に正式リリース」と表記しており、本条目は PR の 11-24 を採用した。",
      },
      news: [
        { source: "Anime News Network ニュース（2026-11-25 配信開始・183 の国と地域・基本無料・『デジモンリベレイター』世界観）", url: "https://www.animenewsnetwork.com/news/2026-11-25/bandai-card-games-launches-digimon-alysion-game/.244210" },
        { source: "PR Newswire（バンダイ公式リリース 2026-11-26 配信・Official release 2026-11-24・5 言語対応・ストアリンク）", url: "https://en.yna.co.kr/view/RPR20261126000100353" },
        { source: "App Store（日本ストア・配信ページ）", url: "https://apps.apple.com/jp/app/id6740988190" },
        { source: "Google Play（配信ページ）", url: "https://play.google.com/store/apps/details?id=com.bandai.digimonalysion" },
        { source: "Anime News Network プレスリリース（2026-11-15 DIGI-ALY TIMES・BD-04 GREAT LEGEND・ストーリーモード・バトルカーニバル・45 万人で BT1-010 アグモン）", url: "https://www.animenewsnetwork.com/press-release/2026-11-15/digimon-alysion-digialy-times-livestream-reveals-new-card-pack-details-and-core-gameplay-mechanics/.243835" },
        { source: "4Gamer.net（2026-11-10 事前登録 20 万人突破・25 万〜40 万人の追加報酬・事前登録は 10-28 開始）", url: "https://www.4gamer.net/games/893/G089331/20261109033/" },
        { source: "Anime News Network プレスリリース（20 万人突破・40 万人で BT1-084 オメガモン・開発運営 BANDAI CO., LTD.）", url: "https://www.animenewsnetwork.com/press-release/2026-11-10/digimon-alysion-pre-registrations-pass-200000-digimon-tamers/.243675" },
        { source: "4Gamer.net（2026-10-28 事前登録受付開始・日本を含む世界 49 の国と地域・ルール再現と本作限定カード）", url: "https://www.4gamer.net/games/893/G089331/20261028008/" },
        { source: "デジモンアリシオン 公式サイト（日本語版）", url: "https://www.digimon-alysion.com/jp/" },
        { source: "公式サイト DIGIMON ALYSION（作品世界『デジモンリベレイター』の紹介）", url: "https://www.digimon-alysion.com/" },
        { source: "Enduins（2026-10-16 の公式 X 告知・事前登録の開始予定・搭載要素を報道）", url: "https://www.enduins.com/news/bandai-namco-opens-pre-registration-for-digimon-alysion" },
        { source: "公式 X @DIGIMON_ALYSION（事前登録の近日開始を告知した 2026-10-16 の投稿）", url: "https://x.com/DIGIMON_ALYSION/status/2111004227778625592" }
      ],
      videos: [
        { label: "App Store 配信ページ（PV・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6740988190" },
        { label: "Google Play 配信ページ（PV・スクリーンショット）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.bandai.digimonalysion" },
        { label: "4Gamer.net 記事（事前登録開始・ゲーム画面ギャラリー）", platform: "媒体", url: "https://www.4gamer.net/games/893/G089331/20261028008/" },
        { label: "公式サイト（作品紹介・世界観解説）", platform: "公式サイト", url: "https://www.digimon-alysion.com/" },
        { label: "公式 X の告知投稿（事前登録開始予定のアナウンス）", platform: "X", url: "https://x.com/DIGIMON_ALYSION/status/2111004227778625592" }
      ],
      hype: {
        score: 64,
        signals: [
          "2026-10-28 に日本を含む世界 49 の国と地域で事前登録を開始。リリースは年内予定と公表された",
          "デジモンは 1997 年開始の国内老舗 IP。カードゲーム部門のデジタル化として、既存の TCG プレイヤー層をそのまま取り込める",
          "2025-03-20 の「DIGIMON CON 2025」で初公開され、Anime Expo 2025 の試遊などで段階的に露出してきた経緯がある",
          "2026-11-10 に日本・北米合計で事前登録 20 万人突破を発表。配信日はなお未公表で、Famitsu 期待榜などの国内指標にはまだ登場していない",
          "公式 X の告知が英語併記で、海外のデジモン TCG 層も視野に入れた多言語展開が見込まれる"
        ]
      },
      tags: ["手游", "カードゲーム", "デジモン", "事前登録中"]
    },
    {
      id: "rain98",
      company: "C#4R4CT3R",
      companyJp: "C#4R4CT3R（東京都渋谷区を拠点とするゲームレーベル）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-10-17（Steam で無料体験版を配信）",
      capturedAt: "2026-10-17",
      title: { jp: "Rain98", cn: "Rain98", en: "Rain98" },
      genre: "Lo-Fi 心理サスペンス ADV（ビジュアルノベル＋ポイント＆クリック）",
      platforms: ["PC（Steam）", "コンソール（機種未発表）"],
      release: "2026年内（PC／Steam。コンソール版は機種未発表。価格未公表）",
      releasePrecision: "年",
      summary: "《Rain98》是东京涩谷独立游戏厂牌 C#4R4CT3R 的首部作品，自称「Lo-Fi 心理悬疑恋爱冒险」，由视觉小说段落与街头探索的点击冒险两部分构成。2026 年 10 月 17 日在 Steam 配信免费体验版，收录故事开头到第 2 章前半、约 3 小时内容，可行走的涩谷街道范围较 TGS2026 展出时更广，并首次公开能登麻美子配音的新角色夜濑京子。本编共 7 章、主线约 10～15 小时，支援日英等 9 种语言，预定 2026 年内发售。作品于 2025 年 4 月首次公开，曾在 PAX East 2026 获 Best of Show。",
      highlight: "【2026-10-17 体験版配信】東京・渋谷の C#4R4CT3R が手がける Lo-Fi 心理サスペンス ADV『Rain98』が、Steam で無料体験版の配信を開始した。The MIX Fall Game Showcase で新トレーラーも公開され、能登麻美子が演じる新キャラクター・夜瀬京子が初登場する。　体験版は物語の冒頭から第 2 章前半まで約 3 時間で、TGS2026 版より渋谷の街を歩ける範囲が広がった。本編は全 7 章・10〜15 時間規模で、2026 年内の発売を予定している。",
      console: {
        status: "開発中（2026-10-17 に Steam で無料体験版を配信。本編は 2026 年内発売予定）",
        os: ["Windows"],
        monetization: "未発表（買い切り想定。Steam ストアページに価格表示なし）",
        developer: "C#4R4CT3R",
        publisher: "C#4R4CT3R（自社パブリッシング）",
        region: "全世界（日本語・英語など 9 言語対応）",
        distribution: "Steam でのダウンロード販売",
        stores: ["Steam"],
        features: [
          "1998 年の東京・渋谷を舞台に、世界の終わりを望む少女・雨原玲奈との同居生活を描く心理サスペンス ADV",
          "ビジュアルノベルパートと、街歩き・会話・ミニゲームで構成されるアドベンチャーパートを交互に進める",
          "体験版は物語の冒頭から第 2 章前半まで約 3 時間。TGS2026 で公開したビルドより渋谷の探索範囲を拡大した",
          "日本語・英語など 9 言語に対応し、Lo-Fi の映像・音響演出で 90 年代末の空気を再現する",
          "本編は全 7 章でプレイ時間 10〜15 時間を見込み、2026 年内の発売を予定"
        ],
        synopsis: "2026 年の東京で惰性的な日々を送る青年が、突然 1998 年へタイムスリップし、自殺を図っていた少女・雨原玲奈と出会う。世界を滅ぼす力を持つと語る彼女との共同生活を描きながら、現実と幻覚の境目が少しずつ崩れていく。プレイヤーは彼女との時間を重ねるほど、隠された秘密に近づいていく。",
        ipSource: "オリジナル（C#4R4CT3R の新規 IP）",
        series: "C#4R4CT3R のデビュー作。2025-04 の初公開以降、PAX East 2026 で Best of Show を受賞し、上海・北京の大型ゲームイベントや TGS2026 など各国のインディー展示に参加してきた",
        cast: "雨原玲奈（CV：土屋李央）、夜瀬京子（CV：能登麻美子）",
        caution: "本編の発売日・価格は未発表。コンソール版の機種も未公表"
      },
      news: [
        { source: "Gematsu（2026-10-17 の体験版配信・収録範囲・対応言語・キャスト）", url: "https://www.gematsu.com/2026/10/rain98-demo-now-available" },
        { source: "Games Press（C#4R4CT3R の公式プレスリリース。2026-10-16 付・The MIX Fall Game Showcase での新トレーラー公開）", url: "https://www.gamespress.com/en-GB/Lets-End-the-World-Together---Lo-Fi-Psychological-Suspense-Adventure-R" },
        { source: "Steam ストアページ（Rain98 本体。体験版は別途 Demo ページ）", url: "https://store.steampowered.com/app/3498720/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー埋め込み）", platform: "Steam", url: "https://store.steampowered.com/app/3498720/" },
        { label: "Gematsu の記事ページ（新トレーラーとスクリーンショットを掲載）", platform: "媒体", url: "https://www.gematsu.com/2026/10/rain98-demo-now-available" }
      ],
      hype: {
        score: 41,
        signals: [
          "PAX East 2026 で Best of Show を受賞し、上海・北京の大型ゲームイベントや TGS2026 など国際的なインディー展示で継続的に露出している",
          "開発・販売はいずれも東京・渋谷の C#4R4CT3R（日本側）で、Steam ウィッシュリストの韓国比率が高いと同社が言及している",
          "体験版が 9 言語対応で配信され、インディー ADV としては対応言語数が多い",
          "国内大手のような大型指標（Famitsu 期待榜・事前登録者数）にはまだ登場しておらず、知名度はインディー展示経由が中心"
        ]
      },
      tags: ["PC", "Steam", "ADV", "インディー", "体験版"]
    },
    {
      id: "crymelight",
      company: "FuRyu（開発：ウイニングエンターテインメントグループ）",
      companyJp: "株式会社フリュー（開発：株式会社ウイニングエンターテインメントグループ）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-05（PlayStation 5／Nintendo Switch 2／Steam で発売）",
      capturedAt: "2026-11-05",
      title: { jp: "クライムライト/CRYMELIGHT", cn: "恸哭幽光（CRYMELIGHT）", en: "CRYMELIGHT" },
      genre: "ローグライクアクション（懺悔して強くなる）",
      platforms: ["PlayStation 5", "Nintendo Switch 2", "PC (Steam)"],
      release: "2026-11-05",
      releasePrecision: "日",
      summary: "FURYU「暗黑美少女动作」Cry 系列第三作。舞台是囚禁亡魂的牢狱「仙境」：失忆少女被引路人白兔命名为爱丽丝，与神秘少女玛丽一同参加「打倒女王者方可自由」的杀戮游戏。玩法为 Roguelike 动作——击败敌人后断末魔炸裂、在地面展开蓝紫色「Wonder Dimension」，空间越广增幅与机动越快；每关结束从三张扑克牌型技能卡选一张，以五张手牌凑「役」决定伤害与节奏；累积的「罪」可在茶会据点忏悔换取强化。2026-11-05 于 PS5／Switch 2／Steam 发售。",
      highlight: "【11-05 発売】フリューの『クライムライト／CRYMELIGHT』が PS5／Nintendo Switch 2／Steam で発売された。懺悔するほど強くなるローグライクアクションで、Famitsu も発売当日に記事を掲載している。　シリーズ第 1 作『クライスタ』の大幅値引きセールも同時に実施中。　【2026-09-17 正式体験版】Steam で第 1 章まで（1.5〜3 時間）の正式体験版を配信開始し、主題歌「Love and Guilt」のオープニングムービーと英語実況動画を公開、Nintendo Switch 2 版の予約も開始した。　シリーズ初の全面 2D を採用した理由を監督の磯部拓実が説明しており、3D モデル化で生じる表情のズレを避け、原画の可愛さと繊細さをそのまま届けるためだという。カメラは「寄りの真横」から「引きの俯瞰」まで切り替えられ、UI の表示も任意に選べる。ティーパーティBOX 10,978 円／通常版 4,378 円（いずれも税込）。",
      news: [
        { source: "フリュー公式サイト（クライムライト／CRYMELIGHT 特設：発売日・価格・対応機種・体験版）", url: "https://www.cs.furyu.jp/crymelight/" },
        { source: "Game Spark（gamescom 2026／PAX WEST／TGS2026 への出展と体験版アップデート）", url: "https://www.gamespark.jp/article/2026/08/26/171302.html" },
        { source: "GoNintendo（オープニングムービー公開・世界観と各システムの紹介）", url: "https://gonintendo.com/contents/65090-check-out-the-opening-movie-for-crymelight" }
      ],
      videos: [
        { label: "オープニングムービー（主題歌「Love and Guilt」／記事内に映像埋め込み）", platform: "媒体", url: "https://gonintendo.com/contents/65090-check-out-the-opening-movie-for-crymelight" },
        { label: "公式 X（@_Project_Alice）", platform: "X", url: "https://x.com/_Project_Alice" },
        { label: "Steam ストアページ（CRYMELIGHT）", platform: "Steam", url: "https://store.steampowered.com/app/3891160/" }
      ],
      hype: {
        score: 60,
        signals: [
          "Steam のウィッシュリストが 2026-07-03 に 5 万人を突破し、TGS2026 では本編冒頭からの完全試遊版を出展した",
          "シリーズ既定ファン向けに久弥直樹（プロット/ストーリー監修）・夜汽車（キャラクターデザイン）が続投し、主題歌と BGM は Sakuzyo が担当",
          "ポーカーの「役」でビルドを組む独自システムと 2D 全面刷新が話題だが、Famitsu 期待榜には入っていない"
        ]
      },
      tags: ["定档", "ローグライク", "ダークファンタジー", "オリジナルIP"],
      console: {
        status: "2026-11-05 発売（PS5／Nintendo Switch 2／Steam）",
        os: ["PlayStation 5", "Nintendo Switch 2", "Windows 11"],
        monetization: "買い切り。パッケージ 通常版 4,378 円／ティーパーティBOX 10,978 円、ダウンロード 通常版 3,278 円／デラックスエディション 6,578 円（Steam 版 6,900 円、いずれも税込）",
        developer: "株式会社ウイニングエンターテインメントグループ",
        publisher: "株式会社フリュー",
        region: "日本／アジア／北米・欧州（アジア向けは Clouded Leopard Entertainment が同日発売）",
        distribution: "パッケージ版・ダウンロード版（PlayStation Store／Nintendo eShop／Steam）",
        stores: ["PlayStation Store", "Nintendo eShop", "Steam"],
        preOrder: { open: true, since: "2026-09-17", reward: "ティーパーティBOX／デラックスエディションに特典（アートブック・サウンドトラック・ボイスドラマ）" },
        features: [
          "倒した敵の断末魔が弾けて足元に青紫の「ワンダーディメンション」が広がり、範囲が広いほど能力と機動力が上がる加速アクション",
          "ステージクリアごとに配られるトランプ型スキルカードから 1 枚を選び、5 枚の手札でポーカーの「役」を組んで効果を倍加させるビルド",
          "戦闘で背負った「罪」をティーパーティ会場の懺悔室で告白して昇華し、強化素材とバフに変える成長システム",
          "「ワールドイマーシブモード」（UI を最小化した寄りの横視点）と「アクションモード」（引きの俯瞰）を任意に切り替え可能",
          "死ぬとカードと時間が巻き戻るが、拠点で積んだ武器・装飾品の強化だけは残るローグライト設計"
        ],
        synopsis: "「おまえたちは、罪人だ」——死者の魂が囚われる牢獄〈ワンダーランド〉で、記憶を失った少女は案内人・白兎に「アリス」と名付けられ、ティーパーティ会場へ導かれる。そこで告げられたルールは「支配者である女王を倒した者だけが自由になれる」というもの。アリスは謎の少女「メアリ」と手を取り、元の世界へ帰るためにゲームへ参加する。仲間たちの「罪」に触れるたび、失われた過去が痛みとともに目を覚ます。",
        ipSource: "フリューとウイニングエンターテインメントグループによるオリジナル IP（ルイス・キャロル『不思議の国のアリス』を下敷きにした完全新作で、既存 IP のライセンスではない）",
        series: "FURYU の「暗黒美少女アクション」Cry シリーズ第 3 作（2018 年 CRYSTAR／2023 年 CRYMACHINA に続く）。前 2 作の物語の後日譚だが単体で理解できる構成。2026-04-25 に初公開、2026-09-17 に正式体験版を配信、2026-11-05 に発売予定",
      }
    },
    {
      id: "kyoto-rule-snaplace",
      company: "SNAPLACE",
      companyJp: "合同会社SNAPLACE",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-12（配信開始）",
      capturedAt: "2026-10-18",
      title: {
        jp: "京都ルール あなたは京都で生活できますか",
        cn: "京都规则 你能在京都生活下去吗",
        en: "Kyoto Rule: Can You Live in Kyoto?"
      },
      genre: "会話アドベンチャー（1 日 1 問の 4 択／買い切り型）",
      platforms: ["iOS", "Android"],
      release: "2026-10-12（配信開始済み。4 月の 30 日分は無料、残り 335 日を買い切り 300 円・税込で解放）",
      releasePrecision: "已发售",
      summary: "《京都规则 你能在京都生活下去吗》是京都的合同会社 SNAPLACE 于 2026 年 10 月 12 日推出的手机对话冒险游戏，属该公司作品线「ふざけゲー部」。玩家扮演搬到京都的移居者，以每天一道四选一的方式度过 4 月 1 日到次年 3 月 31 日的 365 天；町内十位居民各自独立评价玩家，任何一人好感度归零即当场被「强制送还」。作答后「いけず 翻译机」揭晓对方真实想法，每月末按町内平均评价给出「洛中残留可／强制送还」认定证。4 月的 30 天免费，余下 335 天以 300 日元买断解锁，无追加课金、订阅、广告与扭蛋。",
      highlight: "【2026-10-12 配信開始】合同会社 SNAPLACE（京都）が『京都ルール あなたは京都で生活できますか』を iOS／Android で配信開始した。4 月の 30 日分は無料、残り 335 日を買い切り 300 円（税込）で解放する広告・ガチャなしのモデル。　京都の「本音と建前」を 1 日 1 問の 4 択で問う会話 ADV で、町内 10 人がそれぞれ独立に好感度を持ち、1 人でも 0 になると即「強制送還」。月末の認定証は画像として SNS に貼れる。学習ゲームを 6 本手がける同社が、本気で「1 ミリも役に立たないゲーム」を作るレーベル「ふざけゲー部」の 1 本と公式に説明している。観測期間内の配信ながらこれまで未収録だった。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（4 月の 30 日分）＋買い切り 300 円（税込）で全 365 日を解放。追加課金・サブスクリプション・広告・ガチャ・スタミナなし",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（配信開始済み）"
        },
        developer: "合同会社SNAPLACE",
        publisher: "合同会社SNAPLACE",
        region: "日本",
        distribution: "App Store / Google Play（日本）。パッケージ・PC 版はなし",
        payment: [],
        ipSource: "オリジナル（合同会社 SNAPLACE の新規企画）。作中の「京都ルール」はすべて創作で、実在の作法・人物・団体・店舗とは関係がないとタイトル画面に常設表示されている",
        series: "同社の遊び用レーベル「ふざけゲー部」の 1 本（『それはマナー違反ですよ！〜嘘マナー養成講座〜』『タワマンヒエラルキー 〜48階の365日〜』『燃えるなバズれ 〜SNS炎上回避シミュレーター〜』など）。同社は学習ゲームを 6 本手がける京都の合同会社で、本レーベルは「1 ミリも役に立たないゲーム」を同じ真剣さで作る企画と公式に説明している",
        features: [
          "1 日 1 問・4 択の会話アドベンチャー。4 月 1 日から翌年 3 月 31 日までの 365 日ぶんをすべて書き下ろしで収録",
          "町内の 10 人がそれぞれ独立に好感度を持ち、1 人でも 0 になるとその場で「強制送還」となりゲーム終了",
          "回答後に「いけず翻訳機」が相手の本音を開示。月 3 回まで回答前に本音を覗ける切り札として使える",
          "月末に町内評判の平均で審査し「洛中残留可／強制送還」の認定証を発行。誰に愛想を尽かされたかまで記録され、画像で共有できる",
          "4 月の 30 日分は無料、残り 335 日を買い切り 300 円で解放。追加課金・サブスク・広告・ガチャなしで、機内モードでも全編プレイ可能"
        ],
        synopsis: "京都へ移住したあなたは、ご近所の奥様、町内会長、扇子の長老、八百屋の大将ら 10 人に見られながら、1 日 1 問の「建前」に答えていく。お茶の先生の「ぶぶ漬けでも、どうどす？」にどう返すか——正解は日によって変わり、丁寧に固辞し続けることがかえって無礼になる日もある。誰か 1 人に愛想を尽かされた時点で、その場で強制送還となる。",
        cast: "公式発表なし"
      },
      news: [
        { source: "gamebiz（配信開始・ゲーム内容・料金・ストア URL）", url: "https://gamebiz.jp/news/434032" },
        { source: "公式「ふざけゲー部」ページ（合同会社SNAPLACE）", url: "https://snaplace-corp.jp/fungame/" }
      ],
      videos: [
        { label: "Google Play ストアページ（トレーラー・画面を掲載）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.snaplace.kyotorule" },
        { label: "App Store ストアページ（画面・説明）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6807351775" }
      ],
      hype: {
        score: 18,
        signals: [
          "配信直後でストアのレビューやランキング指標はまだ形成されておらず、Famitsu 期待榜にも現れていない",
          "「いけず翻訳機」「強制送還」といった切り口と認定証の画像共有機能で、SNS で拡散しやすい設計",
          "買い切り 300 円の小規模企画で、運営型の大手タイトルとは競合しない位置づけ",
          "開発・販売は京都の合同会社 SNAPLACE（学習ゲーム 6 本を手がける国内法人）で、外資の関与は確認できない"
        ]
      },
      tags: ["新作", "手游", "アドベンチャー", "京都", "SNAPLACE"]
    },
    {
      id: "nintendo-switch-sports-resort",
      company: "Nintendo",
      companyJp: "任天堂株式会社",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-06-09（Nintendo Direct で 2026-10-22 発売を発表）",
      capturedAt: "2026-10-22",
      title: { jp: "Nintendo Switch Sports Resort", cn: "Nintendo Switch Sports Resort", en: "Nintendo Switch Sports Resort" },
      genre: "体感スポーツ（12 種目／最大 4 人）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-10-22",
      releasePrecision: "已发售",
      summary: "任天堂把 2009 年《Wii Sports Resort》的乌富岛搬回 Switch 2，做成 12 种体感项目的度假村合集。新增「拇指相扑」「滑板」，并把「动力巡航」「螺旋桨飞机」做成可自由环岛探索的模式；复活的还有保龄球、网球、乒乓球、拳击、射箭、排球、篮球、高尔夫。单人可挑战各地「岛屿冠军／岛屿传说」的 Island Crown 模式，本地最多 4 人，线上分职业联赛与休闲赛。项目积分「Spocco Point」可在道具中心换装。2026-10-22 发售，Switch 2 专用。",
      highlight: "【2026-10-22 発売】Nintendo Switch 2 専用『Nintendo Switch Sports Resort』が予定どおり本日発売された。12 種目の体感スポーツと、ウーフーアイランドを自由に巡る探索モードを収録する。\u3000【2026-10-22 発売・Switch 2 専用】12 種目の体感スポーツと、ウーフーアイランドを自由に巡る探索モードを 1 本にまとめた Switch 2 専用ソフト。　新規は「親指相撲」「スケートボード」、復活は「パワークルーズ」「プロペラ機」「アーチェリー」「ボウリング」「卓球」「ボクシング」「テニス」「バレーボール」「バスケットボール」「ゴルフ」。オフラインの「アイランドクラウン」で各地のチャンピオン／レジェンドに挑み、オンラインは「プロリーグ」とカジュアル戦を用意する。Joy-Con 2 に加えて Switch の Joy-Con でも遊べる（スケートボードを除く）。",
      news: [
        { source: "任天堂公式（Nintendo Switch Sports Resort 紹介映像・TVCM 公開／香港）", url: "https://www.nintendo.com/hk/topics/article/2pdLIMh8gWKuOXC4AMDSF007" },
        { source: "Nintendo 公式（12 種目の紹介と予約開始・北米）", url: "https://www.nintendo.com/us/whatsnew/get-warmed-up-for-the-new-and-returning-sports-in-nintendo-switch-sports-resort/" },
        { source: "GoNintendo（概観トレーラーと収録モードの解説）", url: "https://gonintendo.com/contents/65872-start-training-for-the-launch-of-nintendo-switch-sports-resort-with-a-new-overview" }
      ],
      videos: [
        { label: "紹介映像・TVCM（任天堂公式ページ内に埋め込み）", platform: "公式", url: "https://www.nintendo.com/hk/topics/article/2pdLIMh8gWKuOXC4AMDSF007" },
        { label: "概観トレーラー（GoNintendo 記事内に埋め込み）", platform: "媒体", url: "https://gonintendo.com/contents/65872-start-training-for-the-launch-of-nintendo-switch-sports-resort-with-a-new-overview" }
      ],
      hype: {
        score: 74,
        signals: [
          "任天堂の第 1 パーティー作で、『Wii Sports Resort』（2009）の世界観を 17 年ぶりに据えた続編的 position。2026-06-09 の Nintendo Direct で発表され、発売日は当初から動いていない",
          "Famitsu 期待榜トップ 10 には入っていないが、海外メディアの試遊記事（Holiday Showcase）が発売 1 か月前から相次いでいる",
          "北米価格はダウンロード 49.99 ドル／パッケージ 59.99 ドル、容量は約 16GB。Joy-Con 2 前提の操作系で Switch 2 の普及を後押しする位置づけ"
        ]
      },
      tags: ["新作発表", "体感スポーツ", "Switch 2専用", "任天堂"],
      console: {
        status: "2026-10-22 発売（Nintendo Switch 2 専用）",
        os: ["Nintendo Switch 2"],
        monetization: "買い切り。北米はダウンロード 49.99 ドル／パッケージ 59.99 ドル（日本国内価格は一次源で未確認）",
        developer: "任天堂",
        publisher: "任天堂",
        region: "日本／北米／欧州ほか（世界同時）",
        distribution: "パッケージ版・ダウンロード版（Nintendo eShop／マイニンテンドーストア）。ダウンロード版は予約で事前ダウンロードに対応",
        stores: ["Nintendo eShop", "マイニンテンドーストア"],
        preOrder: { open: true, since: "2026-10", reward: "ダウンロード版の予約で事前ダウンロード（プリロード）が可能。特典の有無は公式発表なし" },
        features: [
          "12 種目を収録。新規の「親指相撲」「スケートボード」に加え、『Wii Sports Resort』から「パワークルーズ」「プロペラ機」「アーチェリー」「ボウリング」が復活する",
          "スケートボード／パワークルーズ／プロペラ機は島を自由に巡る探索モードを持ち、撮影スポットや隠し要素を集められる",
          "オフライン専用の「アイランドクラウン」で種目ごとの階級を上げ、アイランドチャンピオン／アイランドレジェンドに挑戦する",
          "ローカル最大 4 人（Joy-Con 2 のほか Switch の Joy-Con も使用可、スケートボードを除く）＋オンラインの「プロリーグ」とカジュアルマッチ",
          "各種目で貯まる「スポッコポイント」をアイテムセンターで衣装・髪型・スポーツ用具と交換し、スポーツメイトを着せ替えできる"
        ],
        synopsis: "舞台は観光地として整備された「ウーフーアイランド」。プレイヤーはスポーツメイト（または Mii）として、島の施設を巡りながら 12 種目の体感スポーツに挑む。1 人で階級を上げる「アイランドクラウン」と、家族・友人と食卓を囲むローカル対戦、オンラインの「プロリーグ」の 3 つの遊び方が用意されている。",
        ipSource: "任天堂のオリジナル（『Wii Sports Resort』『Nintendo Switch Sports』の系譜）",
        series: "『Wii Sports Resort』（2009）→『Nintendo Switch Sports』（2022）に連なる体感スポーツシリーズの最新作。2026-06-09 の Nintendo Direct で発表され、発売日は当初から 2026-10-22 で動いていない",
        cast: "公式発表なし（プレイヤーは「スポーツメイト」または Mii で参加）",
        caution: "日本国内の価格と、収録スポーツの細部（剣道・フリスビー等の有無）は一次源で未確認。北米価格のみ確認済み"
      }
    },
    {
      id: "demons-night-fever",
      company: "Arc System Works（開発：Drecom × SuperNiche）",
      companyJp: "株式会社アークシステムワークス（開発：株式会社ドリコム／SuperNiche LLC）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-09-13（Nintendo eShop で予約受付開始・テーマ曲「Dropout」の新 PV 公開）",
      capturedAt: "2026-10-22",
      title: { jp: "DEMONS' NIGHT FEVER", cn: "恶魔夜疯狂（DEMONS' NIGHT FEVER）", en: "Demons' Night Fever" },
      genre: "シミュレーション RPG（グリッド制ターン戦術／育成 RTA）",
      platforms: ["Nintendo Switch", "PlayStation 5", "PC (Steam)"],
      release: "2026-10-22",
      releasePrecision: "已发售",
      summary: "《魔界战记》生父新川宗平（原日本一软件社长）担任制作人、Drecom 与 SuperNiche 共同开发的网格回合制 SRPG。舞台是另一个地球：最强邪神「吉猛」在弑神前一步被变成婴儿，启动复活程序「DEMONS' NIGHT FEVER」，把憎世的程序员「邪龙院狂死狼」卷了进来。核心是「剥削侍从系统」——牺牲己方侍从引爆「屠杀技能」或当祭品，侍从死得越多重生越强；战斗与作恶赚「恶德点数」强化军团，章节有时间限制，超时也把成果转为下一轮加成。2026-10-22 于 PS5／Switch／Steam 发售，4,950 日元。",
      highlight: "【2026-10-22 発売】アークシステムワークス『DEMONS' NIGHT FEVER』が PS5／Nintendo Switch／Steam で本日発売された。味方を爆発させて強化する「搾取従者システム」を中心に据えたグリッド制 SRPG。\u3000【2026-09-13 eShop 予約開始】テーマ曲「Dropout」（syudou）を使った新 PV とともに、Nintendo Switch 版の予約受付が始まった。　新川宗平（『魔界戦記ディスガイア』シリーズ生みの親、元日本一ソフトウェア社長）がプロデューサーを務め、開発はドリコムと SuperNiche。味方を犠牲にする「搾取従者システム」を中心に据えたグリッド制 SRPG で、2026-09-17 から公式 Web マンガ全 8 話の連載も始まっている。価格はパッケージ・ダウンロードとも 4,950 円（税込）。",
      news: [
        { source: "Arc System Works 公式（Nintendo eShop 予約開始・新 PV）", url: "https://www.arcsystemworks.com/?p=15499" },
        { source: "GoNintendo（ファミ通クロスレビュー 2026-10-18／29 点）", url: "https://gonintendo.com/contents/66238-famitsu-review-scores-for-oct-18th-2026" },
        { source: "Press Play Media（新川宗平インタビューを交えた先行プレビュー）", url: "https://pressplaynews.net/2026/09/24/demons-night-fever-preview-ps5/" }
      ],
      videos: [
        { label: "公式 PV（テーマ曲「Dropout」／Arc System Works 公式リリース内）", platform: "公式", url: "https://www.arcsystemworks.com/?p=15499" },
        { label: "先行プレビュー（搾取従者システムの解説）", platform: "媒体", url: "https://pressplaynews.net/2026/09/24/demons-night-fever-preview-ps5/" }
      ],
      hype: {
        score: 62,
        signals: [
          "新川宗平（元日本一ソフトウェア社長）の新規 SRPG として、2026-06 の Anime Expo パネルで存在が予告され、TGS2026 で試遊を出展した",
          "2026-09-13 の予約開始と同時に PV を公開、2026-09-17 からは全 8 話の公式 Web マンガ連載を開始するなど、発売 1 か月前から露出を増やしている",
          "ファミ通クロスレビューは 29/40（7/8/7/7）。期待榜トップ 10 には入っていない"
        ]
      },
      tags: ["新作発表", "SRPG", "ダークコメディ", "オリジナルIP"],
      console: {
        status: "2026-10-22 発売（PS5／Nintendo Switch／Steam）",
        os: ["PlayStation 5", "Nintendo Switch", "Windows 11"],
        monetization: "買い切り。パッケージ・ダウンロードとも 4,950 円（税込）",
        developer: "株式会社ドリコム／SuperNiche LLC",
        publisher: "株式会社アークシステムワークス",
        region: "日本（日本語・英語・中国語〈簡体字／繁体字〉対応）",
        distribution: "パッケージ版・ダウンロード版（Nintendo eShop／PlayStation Store／Steam）",
        stores: ["Nintendo eShop", "PlayStation Store", "Steam"],
        preOrder: { open: true, since: "2026-09-13", reward: "公式発表なし（店舗別特典は各販売店の案内による）" },
        features: [
          "グリッド制のターン戦術。従者は原則として自律行動し、プレイヤーは邪龍院狂死狼を操作して彼らの配置を利用する",
          "「搾取従者システム」——従者を自ら爆発させる「殺戮スキル」や生贄により、味方を消耗品として戦術に組み込む",
          "従者は倒されるほど復活後に強くなる。戦闘・悪行で貯まる「悪徳ポイント」で拠点を開発し、軍団を育成する",
          "章ごとに制限日数があり、誘拐や略奪で限られた時間内に戦力を最大化する「育成 RTA」的な進行",
          "章ボスを倒すたびに世界の様相が変わり、怪人としてスーパーレンジャーと戦う、魔女として魔法少女を潰すなど状況が反転する"
        ],
        synopsis: "もう一つの地球。最凶の邪神「ギガスゴデス」は神を殺す一歩手前で赤子にされてしまい、あらかじめ仕込んでいた復活プログラム「DEMONS' NIGHT FEVER」を起動する。儀式に巻き込まれたのは、世界を憎む冴えないプログラマー「邪龍院狂死狼」。利害が一致した二人は奇妙な契約を結び、正義を名乗る神々に「悪」で挑む。",
        ipSource: "アークシステムワークス／ドリコム／SuperNiche によるオリジナル IP（既存 IP のライセンスではない）",
        series: "新川宗平が手がける新規 SRPG。2026-06 の Anime Expo 2026 パネルで存在が予告され、TGS2026 に出展。2026-09-17 から公式 Web マンガ全 8 話を連載",
        cast: "水橋かおり、広瀬裕也ほか（TGS2026 のサイン色紙企画で 7 名を公表。全キャストは未公表）"
      }
    },
    {
      id: "azure-striker-gunvolt-triangle-ns2",
      company: "Inti Creates",
      companyJp: "株式会社インティ・クリエイツ",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-15（PS5／Steam 向け DLC『蒼き雷霆 ガンヴォルト GX』の詳細と紹介映像を公開）",
      capturedAt: "2026-10-22",
      title: { jp: "蒼き雷霆 ガンヴォルト トライアングル エディション Nintendo Switch 2 Edition", cn: "苍蓝雷霆 GUNVOLT 三棱合极版 Nintendo Switch 2 Edition", en: "Azure Striker Gunvolt Trilogy Enhanced: Nintendo Switch 2 Edition" },
      genre: "軽小説 2D アクション（3 部作＋新規シナリオ）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-10-22",
      releasePrecision: "已发售",
      summary: "Inti Creates 把 2025-07-24 发售的《苍蓝雷霆 GUNVOLT 三棱合极版》（收录 2014／2016／2022 三部正传与全部 DLC）移植到 Switch 2，并加入全新剧本「苍蓝雷霆 GUNVOLT GX」。GX 让钢伏特与 Copen 双主角同场，靠「灵感」系统切换角色积累增幅、攒满 GX 槽发动合击；Copen 每击破一名 Boss 获得专用 EX 武器。Switch 2 版支持更高分辨率与帧率，既有 Switch 版可花 1,500 日元买升级通行证；PS5／Steam 则在同日以 1,500 日元单独售卖 GX。2026-10-22 发售，6,480 日元。",
      highlight: "【2026-10-22 発売】『蒼き雷霆 ガンヴォルト トライアングル エディション Nintendo Switch 2 Edition』が本日発売された。PS5／Steam 向け DLC『蒼き雷霆 ガンヴォルト GX』も展開中。\u3000【2026-10-15 GX の詳細と紹介映像】PS5／Steam 向け DLC「蒼き雷霆 ガンヴォルト GX」の詳細と紹介映像が公開された（1,500 円）。　Switch 2 Edition は 10-22 発売で 6,480 円（11-04 まで 21% OFF の 5,085 円）、既存 Switch 版からのアップグレードパスは 1,500 円（10% OFF の 1,350 円）。GX はガンヴォルトと Copen を切り替えながら進む書き下ろしの全編フルボイスストーリーで、待機中の相方が「インスピレーション」を溜め、満タンで交代すると一時強化と GX スキルにつながる。",
      news: [
        { source: "公式サイト（蒼き雷霆 ガンヴォルト トライアングル エディション）", url: "https://gunvolt.com/TE/" },
        { source: "公式サイト（Nintendo Switch 2 Edition 特設・限定版／店舗特典）", url: "https://gunvolt.com/TE/jp/switch2/" },
        { source: "GNN（DLC 追加モード「GX」の詳細と製品情報）", url: "https://gnn.gamer.com.tw/detail.php?sn=313470" }
      ],
      videos: [
        { label: "公式 PV・映像一覧（GX 紹介映像を含む）", platform: "公式", url: "https://gunvolt.com/TE/jp/special/" },
        { label: "Nintendo Switch 2 Edition 特設ページ（収録内容）", platform: "公式", url: "https://gunvolt.com/TE/jp/switch2/" }
      ],
      hype: {
        score: 52,
        signals: [
          "シリーズ 3 部作と全 DLC をまとめた既存パッケージ（2025-07-24 発売）の Switch 2 版で、新規要素は書き下ろしシナリオ「GX」",
          "2026-06-24 に Switch 2 Edition の情報を公開、2026-08-06 に GX の紹介映像、2026-10-15 に DLC 詳細と映像を公開と、段階的に情報を出している",
          "発売記念セール（11-04 まで 21% OFF）と、既存 Switch 版からの 1,500 円アップグレードパスを用意している"
        ]
      },
      tags: ["移植", "2Dアクション", "追加シナリオ", "Switch 2"],
      console: {
        status: "2026-10-22 発売（Nintendo Switch 2 Edition）",
        os: ["Nintendo Switch 2"],
        monetization: "買い切り。Switch 2 Edition 6,480 円（11-04 まで 5,085 円）／アップグレードパス 1,500 円（同 1,350 円）。PS5・Steam 版の追加シナリオ「蒼き雷霆 ガンヴォルト GX」は 1,500 円（いずれも税込）",
        developer: "株式会社インティ・クリエイツ",
        publisher: "株式会社インティ・クリエイツ",
        region: "日本／北米／欧州（アジア向けパッケージは現地販売店経由）",
        distribution: "パッケージ版（限定版 BOX あり）・ダウンロード版（Nintendo eShop）。アップグレードパスはダウンロードのみ",
        stores: ["Nintendo eShop", "マイニンテンドーストア"],
        preOrder: { open: true, since: "2026-09", reward: "店舗別特典と限定版 BOX の内容は公式サイトに掲載。ダウンロード版は発売記念セール（11-04 まで）を実施" },
        features: [
          "『蒼き雷霆 ガンヴォルト』（2014）『2』（2016）『3』（2022）の 3 部作と、これまでに配信された全 DLC を 1 本に収録",
          "Switch 2 Edition は解像度・フレームレートを強化し、新規シナリオ「蒼き雷霆 ガンヴォルト GX」を同梱する",
          "GX はガンヴォルトと Copen を任意に切り替える新システム「インスピレーション」を採用。待機側がゲージを溜め、交代で一時強化と GX スキルに繋がる",
          "既存 Switch 版の保有者はアップグレードパスで Switch 2 Edition に移行できる",
          "PS5／Steam 版は GX を単体 DLC（1,500 円）として同日配信し、本編側にも高難度ミッションを追加する"
        ],
        synopsis: "再び交差する二人の戦士——。『ガンヴォルト』シリーズ 3 部作をまとめたパッケージに、ガンヴォルトと Copen が共闘する書き下ろしシナリオ「GX」を加えた Switch 2 版。GX はシャオウーという旧友の失踪を発端に、二人の能力を切り替えながら進む全編フルボイスの物語で、クリア後には高難度ミッションが解放される。",
        ipSource: "『蒼き雷霆 ガンヴォルト』シリーズ（インティ・クリエイツの自社 IP）",
        series: "トライアングル エディション（2025-07-24 に Nintendo Switch ダウンロード版・Steam 版で発売）の Nintendo Switch 2 版。2026-06-24 に Switch 2 Edition の情報が公開され、2026-08-06 には GX の紹介映像が出た",
        cast: "公式発表なし（GX の音声は日本語・英語のフルボイス）",
        caution: "パッケージ限定版の価格と、アップグレード時のセーブデータ移行の可否は一次源で未確認（ダウンロード版の価格のみ確認済み）"
      }
    },
    {
      id: "umawalk",
      company: "Switch Media",
      companyJp: "合同会社スイッチメディア",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-19（配信開始）",
      capturedAt: "2026-10-20",
      title: { jp: "UMAWALK（ウマウォーク）", cn: "UMAWALK 走路养成赛马", en: "UMAWALK" },
      genre: "競走馬育成 × ウォーキング（ヘルスケア連動／非同期レース）",
      platforms: ["iOS", "Android"],
      release: "2026-10-19（配信開始済み。App Store の初回公開は 2026-10-18、バージョン 1.0 の配信は 10-19）",
      releasePrecision: "已发售",
      summary: "《UMAWALK（ウマウォーク）》是东京的合同会社 Switch Media 于 2026 年 10 月 19 日在 iOS／Android 同步推出的赛马养成游戏，把日常步数直接换算成爱马的训练量。读取 Apple 健康与 Health Connect 的步数后，日行走量提升耐力、快走与慢跑提升速度、爬楼梯与坡道提升力量，每天早晨的「特训」可指定当天重点强化的能力。另有放下手机换智力成长的「专注时段」，以及夜间不碰手机入睡、次日状态转为绝佳且经验值 1.5 倍的「晚安」。每周日 21:00 全国同时开跑，按日常步数量级分班，避免只有走得多的人获胜。可从 13 匹马中选一匹命名，跑完 24 战引退换下一代，历代记录与 16 种称号会保留。免费游玩、仅含广告，登录非必需。",
      highlight: "【2026-10-19 配信開始】合同会社スイッチメディア（東京・渋谷、2025-06 設立）が、歩数と生活習慣で競走馬を育てるヘルスケアゲーム『UMAWALK（ウマウォーク）』を iOS／Android で同時配信開始した。　歩数はスタミナ、早歩きはスピード、階段と坂道はパワーに変換され、朝の「特訓」でその日の伸ばしどころを選ぶ。集中タイムで賢さ、おやすみで気性と調子が伸び、毎週日曜 21:00 に全国一斉レース（日常の歩数量でクラス分け）。13 頭から 1 頭を選んで命名し、24 戦で引退して次代へ。無料（アプリ内広告あり）・ログイン不要で、健康データを広告に使わないと明記している。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS 15.0 以上", "Android 8.0 以上"],
        monetization: "無料（アプリ内広告あり）。公式発表に課金メニューの記載はなく、スキルガチャは無料。歩数・睡眠などの健康データは広告利用しないと明記",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（配信開始済み）"
        },
        developer: "合同会社スイッチメディア",
        publisher: "合同会社スイッチメディア",
        region: "日本",
        distribution: "App Store / Google Play（日本）。パッケージ・PC 版はなし",
        payment: [],
        ipSource: "オリジナル（同社の自社企画。既存 IP のライセンスではない）",
        series: "同社（2025-06 設立、東京・渋谷）のゲーム第 1 弾。同社は K-POP 投票支援アプリ『OSHI Pick』、スポーツ予想『SporPick』、AI 占い『占いギルド』、Vlog カメラ『ZERO REC』を展開するエンタメテック企業",
        features: [
          "Apple ヘルスケア／ヘルスコネクトの歩数を読み込み、日行走量＝スタミナ、早歩き・ジョギング＝スピード、階段・坂道＝パワーに変換。毎朝の「特訓」でその日に重点的に伸ばす能力を選び、1 日 1 回のスキンシップ（なでる）も用意する",
          "「集中タイム」は 30 分／1 時間／2 時間から選び、スマホを置いた時間で賢さが伸びる。「おやすみ」は 20:00〜翌 3:59 に開始し、朝まで触らず眠ると気性が落ち着いて翌日が「絶好調」（経験値 1.5 倍）になる",
          "毎週日曜 21:00 に全国一斉レースを自動で開催。短距離・マイル・長距離・障害から愛馬に合うコースを選び、日常の歩数量が近い調教師どうしでクラス分けされる",
          "13 頭から 1 頭を選んで命名。24 戦を走りきると引退し、次の馬を選んで新しい物語へ。歴代の記録は残り、育てた頭数と勝数に応じて 16 種の称号を獲得する",
          "無料のスキルガチャでレース用スキルを集め、序盤・坂道・スパートに装備。ログインなしで開始でき、機種変更時のみ Apple／Google／LINE の任意ログインを使う"
        ],
        synopsis: "歩いた距離が、そのまま愛馬の調教になる。通勤や買い物の歩数がスタミナに、早歩きがスピードに、階段や坂道がパワーに変わり、毎朝の「特訓」でその日の伸ばしどころを選ぶ。夜はスマホを伏せて眠れば翌朝の調子が上がり、日曜の夜には全国の調教師と同じ舞台でレースが待つ。24 戦を走りきれば引退し、次の相棒と新しい物語が始まる。",
        cast: "公式発表なし"
      },
      news: [
        { source: "PR TIMES（合同会社スイッチメディア公式リリース：配信開始・ゲーム内容・対応 OS）", url: "https://prtimes.jp/main/html/rd/p/000000005.000176979.html" },
        { source: "gamebiz（配信開始・遊び方・価格・ストア URL）", url: "https://gamebiz.jp/news/434278" },
        { source: "公式サイト（UMAWALK 製品ページ）", url: "https://www.switch-media-jp.com/umawalk" }
      ],
      videos: [
        { label: "App Store ストアページ（スクリーンショット・紹介文）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6816302336" },
        { label: "Google Play ストアページ（スクリーンショット・紹介文）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.switchmedia.umawalk" }
      ],
      hype: {
        score: 14,
        signals: [
          "配信直後でストアのレビュー・ランキング指標は未形成（App Store の評価件数は 0）。Famitsu 期待榜にも現れていない",
          "2025-06 設立の新興企業による第 1 弾で、事前登録や大型広告を伴わない小規模ローンチ。告知は PR TIMES と gamebiz の 1 本ずつが中心",
          "歩数・睡眠・集中という生活習慣を育成に接続する設計で、競走馬育成とヘルスケアの両カテゴリにまたがる。日曜 21:00 の一斉レースは同時接続型の運営設計",
          "開発・販売は東京・渋谷の合同会社スイッチメディア（国内法人）で、外資の関与は確認できない"
        ]
      },
      tags: ["新作", "手游", "育成", "ヘルスケア", "競馬", "Switch Media"]
    },
    {
      id: "mahjong-monsters",
      company: "Pocosoft",
      companyJp: "Pocosoft, INC.（ポコソフト）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-19（配信開始の告知。本体は 2026-10-08 配信）",
      capturedAt: "2026-10-20",
      title: { jp: "麻雀モンスターズ", cn: "麻将怪兽", en: "Mahjong Monsters" },
      genre: "上海パズル × ダンジョン RPG（モンスター育成／基本無料）",
      platforms: ["iOS", "Android"],
      release: "2026-10-08（配信開始済み。iOS 15.0 以上／Android。基本無料＋アプリ内課金）",
      releasePrecision: "已发售",
      summary: "《麻将怪兽》是日本独立开发商 Pocosoft 于 2026 年 10 月 8 日在 App Store 先行推出、10 月 19 日公布配信开始的手机游戏，把上海麻将纸牌（Mahjong Solitaire）的消牌规则直接做成战斗。取走两张同牌即发动攻击，牌种决定属性：万子为火、筒子为水、索子为木、字牌与幺九牌为「ヒュム」；花牌与季节牌成对可回复队伍 HP。敌人随时间积累计量槽，按下取不到的牌会加速槽满并造成大伤害。清空整个牌面即发动以麻将役种命名的队长必杀技。同系怪兽可合成升级、用进化道具改变外形，火水木三属性互克外加独立的「ヒュム」构成牌组。舞台从丘陵森林推进到洞窟、火山、雪原与海底，另有按星期开放的限时地牢与纯解谜的自由游玩模式。",
      highlight: "【2026-10-19 配信開始を告知】ポコソフトが上海パズル×ダンジョン RPG『麻雀モンスターズ』の配信開始を発表した（App Store は 2026-10-08 先行、Google Play も配信中）。　牌を 2 枚ずつ消すことがそのまま攻撃になり、萬子＝火／筒子＝水／索子＝木／字牌と一九牌＝ヒュムの 4 属性に変換される。敵は時間でゲージを溜めて攻撃し、取れない牌を押すとゲージが進む。盤面を全消しすると麻雀の役名を持つリーダーの必殺技が発動。モンスターは合成でレベルを上げ、進化アイテムで次の姿へ。基本無料（広告あり）で、ゲーム内通貨とモンスターの直接販売は行わない。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS 15.0 以上", "Android"],
        monetization: "基本無料（戦闘後に広告あり）＋アプリ内課金。買い切り＝広告の非表示／所持枠の拡張／デッキ数の拡張、消耗型＝強制進化／スタミナの全回復。ゲーム内通貨とモンスターの直接販売はなし",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（配信開始済み）"
        },
        developer: "Pocosoft, INC.",
        publisher: "Pocosoft, INC.",
        region: "日本",
        distribution: "App Store / Google Play（日本）。パッケージ・PC 版はなし",
        payment: [],
        ipSource: "オリジナル（麻雀牌をモチーフにした上海パズルとファンタジー RPG の組み合わせ。既存 IP のライセンスではない）",
        series: "ポコソフトのオリジナル作品。販売元表記は Pocosoft, INC.、公式サイトは pocosoft.jp（単独タイトルの小規模スタジオ）",
        features: [
          "上海（麻雀ソリティア）のルールをそのまま戦闘に変換。上に何も乗っておらず左右どちらかが空いた牌だけを取れ、同じ牌を 2 枚そろえて消す",
          "消した牌の種類が攻撃属性になる（萬子＝火／筒子＝水／索子＝木／字牌＝ヒュム／一九牌は色属性とヒュムの両方）。花牌と季節牌をそろえるとパーティの HP が回復する",
          "敵は時間経過でゲージを溜め、満タンで攻撃。取れない牌を押すとゲージが進み、トレイが埋まると大ダメージ。盤面を全消しすると麻雀の役名を持つリーダーの必殺技が発動する",
          "スライム、ドラゴン、ゴーレム、人魚などの系統を収録。倒した敵と同じ系統のモンスターが手に入り、合成でレベルを上げ、上限到達後は進化アイテムで次の姿へ。ステージは丘・森から洞窟、火山、雪原、海底へ続き、奥ほど盤面が大きく敵も強くなる",
          "戦闘なしで遊べるフリープレイ（制限時間・ヒント付き）を収録。通常ダンジョンとフリープレイはオフラインでも遊べ、セーブは iCloud に自動保存される"
        ],
        synopsis: "積まれた麻雀牌から同じ牌を 2 枚ずつ消していくと、消した牌の種類がそのまま攻撃属性になる。萬子は火、筒子は水、索子は木、字牌と一九牌はヒュム。敵は時間とともにゲージを溜めて攻撃してくるので、どの牌から消すかが生死を分ける。倒した敵からは同じ系統のモンスターが手に入り、合成と進化で育てながら、丘と森から洞窟、火山、雪原、海底へと潜っていく。",
        cast: "公式発表なし",
        caution: "運営法人の登記住所は一次源で未確認（販売元表記は Pocosoft, INC.、公式サイトのドメインは pocosoft.jp）。英語圏法人格の可能性を否定できないため、資本構成は保留"
      },
      news: [
        { source: "gamebiz（配信開始・ゲーム内容・課金形態）", url: "https://gamebiz.jp/news/434324" },
        { source: "App Store ストアページ（配信日・価格・対応 OS・課金一覧）", url: "https://apps.apple.com/jp/app/id6808062953" }
      ],
      videos: [
        { label: "App Store ストアページ（スクリーンショット・プレイ紹介）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6808062953" },
        { label: "gamebiz 記事内のプロモーション動画", platform: "媒体", url: "https://gamebiz.jp/news/434324" }
      ],
      hype: {
        score: 12,
        signals: [
          "配信から 12 日での告知で、ストア評価はまだ 2 件。Famitsu 期待榜にも現れていない",
          "上海パズルとローグライク風ダンジョン RPG を組み合わせた企画で、麻雀牌の属性（萬子＝火 等）を戦闘に直結させる設計が独自",
          "買い切り項目と消耗型課金のみで、モンスター・通貨の直接販売をしないと明記。オフラインでも遊べる点がソロ向け",
          "開発・販売は Pocosoft, INC.（公式サイト pocosoft.jp の小規模スタジオ）。外資の関与を示す情報は確認できないが、登記住所は未確認"
        ]
      },
      tags: ["新作", "手游", "パズル", "ローグライク", "麻雀", "ポコソフト"]
    },
    {
      id: "rilakkuma-goyururi-puzzle",
      company: "Picorea（サンエックス許諾）",
      companyJp: "Picorea（株式会社アプリボットの完全子会社）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-20（事前登録開始・2027年初頭の配信予定を発表）",
      capturedAt: "2026-10-20",
      title: { jp: "リラックマ ごゆるりパズル", cn: "轻松小熊 悠哉解谜", en: "Rilakkuma: Goyururi Puzzle" },
      genre: "パズル（3マッチ）／着せ替え・模様替え",
      platforms: ["iOS", "Android"],
      release: "2027年初頭（配信予定）",
      releasePrecision: "季",
      summary: "《轻松小熊 悠哉解谜》是サンエックス（San-X）授权、Applibot 全资子公司 Picorea 开发发行的智能手机三消新作，2026 年 10 月 20 日发表并在同日开设事前登录，预定 2027 年初在日本上线，イマジニア（东证 4644）参与制作协力。玩法是把三枚同色棋子对齐消除的 3-match，关卡推进后思考量逐步加深；通关获得的服装可以给リラックマ换装，家具则用于布置房间，两套自定义系统共用同一空间。リラックマ、コリラックマ、キイロイトリ、チャイロイコグマ等固定班底会在各类场景登场。发行方把这作定位成「一边看着可爱角色一边慢慢玩」的放松型产品，与强调排名竞技的消除类手游区分开。",
      highlight: "【2026-10-20 事前登録開始・2027年初頭に配信決定】サンエックス許諾、Picorea（アプリボット完全子会社）のスマホ向け新作パズル『リラックマ ごゆるりパズル』が発表され、同日から App Store／Google Play で事前登録が始まった。3 マッチ＋着せ替え＋模様替えで、3 万人突破で家具「コリラックマのソファー」を配布する。　サンエックスは同日付で PR TIMES に公式発表を出しており、リラックマのスマホ向けパズルゲームは本作が初めて。",
      mobile: {
        status: "事前登録受付中（2027年初頭 配信予定）",
        os: ["iOS", "Android"],
        monetization: "未発表（公式発表に課金形態の記載なし）",
        preReg: {
          open: true,
          since: "2026-10-20",
          reward: "事前登録者 3 万人突破でゲーム内家具「コリラックマのソファー」をプレゼント（サービス開始後にアプリ内で受け取り）"
        },
        developer: "Picorea（株式会社アプリボットの完全子会社）",
        publisher: "Picorea",
        region: "日本",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        ipSource: "サンエックス（San-X）のキャラクター「リラックマ」の公式ライセンス作品。許諾元＝サンエックス、制作協力＝イマジニア",
        series: "リラックマ シリーズ（スマートフォン向けパズルゲームは本作が初）",
        features: [
          "3 つそろえて消す 3 マッチパズル。ステージが進むほど思考の幅が広がる設計で、操作自体は片手で完結する",
          "ステージクリアで手に入る衣装でリラックマを着せ替えできる。衣装はその日の気分に合わせて組み替えられる",
          "家具を選んで部屋を模様替えできる。組み合わせで空間の雰囲気が変わり、着せ替えと合わせて自分好みに整える",
          "リラックマを中心に、コリラックマ、キイロイトリ、チャイロイコグマがゲーム内の各場面に登場する",
          "事前登録は App Store／Google Play の両ストアで受け付け、3 万人突破でゲーム内家具を配布する"
        ],
        synopsis: "リラックマたちがのんびり過ごす部屋を、パズルで少しずつ整えていく。ステージをクリアすると衣装や家具が手に入り、着せ替えと模様替えで自分だけの空間をつくる。パズルを進めるほど考えどころが増えていくが、失敗しても大きな損はなく、好きなときに好きなだけ遊べる構成になっている。",
        cast: "公式発表なし"
      },
      news: [
        { source: "gamebiz（発表・事前登録概要・ストア URL・公式X）", url: "https://gamebiz.jp/news/434382" },
        { source: "PR TIMES／サンエックス 公式発表（2027年初頭の配信決定）", url: "https://prtimes.jp/main/html/rd/p/000000969.000018631.html" }
      ],
      videos: [
        { label: "App Store ストアページ（スクリーンショット・作品紹介）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6807266067" },
        { label: "Google Play ストアページ（スクリーンショット・作品紹介）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.picorea.rilakkumagoyururi" }
      ],
      hype: {
        score: 46,
        signals: [
          "サンエックスの看板キャラクター「リラックマ」の公式ライセンスで、国内での認知度が高く、発表当日に PR TIMES で公式リリースを出している",
          "Famitsu 期待榜には未登場。配信が 2027 年初頭のため、現時点で予約・投票の指標は形成されていない",
          "3 マッチ＋着せ替え＋模様替えという「ながめる」寄りの設計で、競技性の高いパズルアプリとは狙う層が異なる",
          "開発・発売は Picorea（株式会社アプリボットの完全子会社、本社：東京都渋谷区）。許諾元のサンエックス、制作協力のイマジニアはいずれも国内法人"
        ]
      },
      tags: ["新作", "手游", "パズル", "リラックマ", "サンエックス", "Picorea"]
    },
    {
      id: "umeshiwa-365",
      company: "SNAPLACE",
      companyJp: "合同会社SNAPLACE",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-20（配信開始の告知）",
      capturedAt: "2026-10-20",
      title: { jp: "うめしわ 〜定時で帰りたい365日〜", cn: "梅干皱 ～我想准时下班365天～", en: "Umeshiwa: 365 Days to Clock Out on Time" },
      genre: "ミニゲーム・アドベンチャー（1 日 3 本×365 日／基本無料＋買い切り）",
      platforms: ["iOS", "Android"],
      release: "2026-10-19（配信開始済み。4 月 1〜30 日の 30 日分は無料、以降は買い切り 300 円・税込で全 365 日を解放）",
      releasePrecision: "已发售",
      summary: "《梅干皱 ～我想准时下班365天～》是京都的合同会社 SNAPLACE 于 2026 年 10 月 19 日在 iOS／Android 推出、10 月 20 日对外公告的迷你游戏合集型冒险游戏，也是该公司原创角色「うめしわ」首次游戏化。主角是只想准时下班的上班族タカシ，加班回家在便利店撞见会说话的梅干饭团，从此每天在像素街区里处理三件麻烦事。收录 100 种迷你游戏（动作、物理、解谜、卡牌、射击、节奏、观察等），同一玩法会随日期改变条件，最终构成 1095 个关卡；故事覆盖 4 月 1 日到次年 3 月 31 日，按月设题，主线是把午休抢回来，另有 8 章独立冒险。前 30 天免费，之后以 300 日元买断通行证解锁全篇，无追加课金、订阅、广告与扭蛋。",
      highlight: "【2026-10-19 配信開始・10-20 告知】合同会社 SNAPLACE（京都）が、自社キャラクター「うめしわ」初のゲーム化『うめしわ 〜定時で帰りたい365日〜』を iOS／Android で配信開始した。100 種のミニゲームが日替わりで条件を変え 1095 ステージになり、前 30 日無料＋買い切り 300 円で全 365 日を解放する。　『京都ルール あなたは京都で生活できますか』と同じ会社の企画で、広告・ガチャ・サブスクなしの買い切り型という点も共通する。",
      mobile: {
        status: "正式サービス中（2026-10-19 配信開始）",
        os: ["iOS", "iPadOS", "Android"],
        monetization: "基本無料（4 月 1〜30 日の 30 日分）＋買い切り 300 円（税込）の「うめしわ通勤パス」で全 365 日を解放。追加課金・サブスクリプション・広告・ガチャなし",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（配信開始済み）"
        },
        developer: "合同会社SNAPLACE",
        publisher: "合同会社SNAPLACE",
        region: "日本",
        distribution: "App Store / Google Play（日本）。パッケージ・PC 版はなし",
        payment: [],
        ipSource: "オリジナル（合同会社 SNAPLACE の自社キャラクター「うめしわ」。X アカウント @umeshiwa で発表してきた 4 コマ・短編漫画が原作）",
        series: "SNAPLACE の自社キャラクター展開の第 1 弾。同社の『京都ルール あなたは京都で生活できますか』（2026-10-12 配信）と同じ買い切り型・広告なしの短編企画",
        features: [
          "1 日 3 つのミニゲームで約 3 分。4 月 1 日から翌年 3 月 31 日までの 365 日ぶんを、通勤の合間に 1 日ずつ進められる",
          "ミニゲームは全 100 種。アクション、スポーツ・物理、パズル、戦略・ボード・カード、シミュレーション、シューティング、リズム、観察の 8 系統に分かれる",
          "同じミニゲームも日が進むと条件が変わり、全 1095 ステージになる。ミニゲームだけを遊ぶ「遊技場」は 20 種が無料",
          "1 か月ごとに題と目標が設定され、1 年を通して「昼休みを取り返す」物語が進む。月ごとの目標は社員証づくりから始まる",
          "365 日とは別に、街から昼休みが消えた理由を追う冒険『十二時を返せ』（全 8 章）を収録。記憶のひびではタカシとうめしわを切り替えて箱を押す",
          "追加課金・サブスクリプション・広告・ガチャなし。個人情報の収集も行わないと公式に明記している"
        ],
        synopsis: "残業帰りのコンビニで、棚のおにぎりが口をきいた。梅干しの部分がしわくちゃの顔になった「うめしわ」と、定時で帰りたいだけの会社員タカシの 1 年がそこから始まる。プレイヤーはドット絵の街を歩き、駅前・会社・食堂・配送倉庫・公園・商店街・家の気になる目印をタップして、その日の出来事に踏み込む。出来事はすべてミニゲームで、逃げるレジを追いかけ、朱肉のハンコを承認欄で離し、降ってくる書類をよけて帰る。",
        cast: "公式発表なし"
      },
      news: [
        { source: "AppBank（配信開始・ゲーム内容・料金・収録ミニゲーム・ストア URL）", url: "https://www.appbank.net/2026/10/20/game/3138166.php" },
        { source: "App Store ストアページ（配信日・価格・対応 OS）", url: "https://apps.apple.com/jp/app/id6807810259" }
      ],
      videos: [
        { label: "App Store ストアページ（スクリーンショット・プレイ紹介）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6807810259" },
        { label: "Google Play ストアページ（スクリーンショット・プレイ紹介）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.snaplace.umeshiwa" }
      ],
      hype: {
        score: 16,
        signals: [
          "配信翌日の告知で、ストア評価やランキング指標はまだ形成されていない。Famitsu 期待榜にも未登場",
          "X で連載してきた自社キャラクターの初ゲーム化で、原作ファンの母数は SNS の規模に限られる",
          "100 種のミニゲームを 365 日ぶん日替わりで使い回す設計で、1 日 3 分という通勤時間に合わせている",
          "買い切り 300 円・広告なしで、運営型の大手タイトルとは競合しない。開発・販売は京都の合同会社 SNAPLACE"
        ]
      },
      tags: ["新作", "手游", "ミニゲーム", "アドベンチャー", "SNAPLACE"]
    },

    {
      id: "sawaru-butsuri",
      company: "SNAPLACE",
      companyJp: "合同会社SNAPLACE（京都）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-13（iOS／Android 配信開始）",
      capturedAt: "2026-10-21",
      title: { jp: "さわる物理 ― 高校物理を実験で覚える", cn: "触摸物理", en: "Sawaru Butsuri" },
      genre: "物理修理アドベンチャー／学習ゲーム（高校物理）",
      platforms: ["iOS", "Android"],
      release: "2026-10-13（配信開始済み。App Store の初回公開は 2026-10-02、ver 1.0.3 は 10-04）",
      releasePrecision: "已发售",
      summary: "京都的合同会社 SNAPLACE 于 2026-10-13 在 iOS／Android 推出的「物理修理冒险」。世界设定为物理定律被神秘存在 Δ 破坏——重力加倍、月球坠落、摩擦消失、桥被冲走——玩家扮演修理工，先听委托人的描述把原因收窄成三种假说，再实际测量、做实验、自己把公式一块块拼出来，最后以实验装置能否正常运转判定对错，而不是选择题。收录力学、热、波动、电磁、原子共 113 个单元，5 个地区 30 台装置、26 个「如果物理」世界、10 章剧情，另有高考题型实验室、立式电子计算器与间隔复习。免费游玩，买断 500 日元解锁全部，无广告、不联网、不收集个人信息。",
      highlight: "【2026-10-13 配信開始】京都の合同会社SNAPLACE が、壊れた物理法則を実験で直す高校物理アドベンチャー『さわる物理』を iOS／Android で配信開始した。　公式を先に覚えるのではなく、困りごとに出会い、測定し、式を自分で組み立てる順番に組み替えている。全 113 単元・5 地区 30 装置・26 の「もしも物理」・10 章の物語を収録し、無料の範囲に加えて買い切り 500 円で全解放。広告・通信・個人情報収集はいずれもなし。",
      news: [
        { source: "AppBank（配信開始・収録単元・料金・無料範囲）", url: "https://www.appbank.net/2026/10/15/game/3133061.php" },
        { source: "gamebiz（配信開始とゲーム内容）", url: "https://gamebiz.jp/news/434421" },
        { source: "Quest Board.JP（遊び方・課金形態の解説）", url: "https://quest-board.jp/en/quests/ios-android-000000120-000018041" },
        { source: "公式サイト（合同会社SNAPLACE 製品ページ）", url: "https://snaplace-corp.jp/sawarubutsuri/" }
      ],
      videos: [
        { label: "公式サイト（スクリーンショット・4 つの遊びかた紹介）", platform: "官方站", url: "https://snaplace-corp.jp/sawarubutsuri/" },
        { label: "App Store ストアページ（スクリーンショット・紹介文）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6799868337" },
        { label: "Google Play ストアページ（スクリーンショット・紹介文）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.snaplace.sawarubutsuri" }
      ],
      hype: {
        score: 10,
        signals: [
          "配信直後でストア評価は未形成（App Store の評価件数は 0）。Famitsu 期待榜にも登場していない",
          "告知は AppBank・gamebiz・Quest Board の記事が中心で、事前登録や大型広告を伴わない小規模ローンチ",
          "買い切り 500 円・広告なし・通信なしという設計で、運営型のソーシャルゲームとは市場が重ならない",
          "開発・販売は京都の合同会社SNAPLACE（国内法人）で、外資の関与は確認できない"
        ]
      },
      tags: ["新作", "手游", "学習", "物理", "SNAPLACE"],
      mobile: {
        status: "正式サービス中（2026-10-13 配信開始）",
        os: ["iOS 17.0 以上", "Android"],
        monetization: "無料（買い切り 500 円のアプリ内課金 1 商品のみ）。広告・サブスクリプション・追加課金なし",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（配信開始済み）"
        },
        developer: "合同会社SNAPLACE",
        publisher: "合同会社SNAPLACE",
        region: "日本（日本語・英語）",
        distribution: "App Store / Google Play（日本）",
        payment: [],
        ipSource: "オリジナル（同社の自社企画。特定 IP のライセンスではない）",
        series: "京都の合同会社SNAPLACE による自社タイトル。同社は『京都ルール あなたは京都で生活できますか』『うめしわ 〜定時で帰りたい365日〜』を手がける",
        features: [
          "止まった街の装置のつまみを合わせて直す「修復の遠征」。5 地区×6 装置の全 30 装置に、それぞれ 1 つの法則が対応する",
          "公式は最初から与えられず、測定データから自分で式を 1 ピースずつ組み立てる。答え合わせは○×ではなく、実験装置が実際に動くかどうかで行う",
          "「もしも物理」は重力定数が 2 倍になり月が落ちてくる世界など 26 世界を、Δ（デルタ）を追いながら修理するアドベンチャー仕立て",
          "「はっけん物理」はガリレオの斜塔から現代の研究室まで 10 章の物語。実験学習ラボと入試問題ラボを合わせて全 113 単元を収録する",
          "買い切り 500 円で全単元を解放。広告なし・通信なし（課金処理を除く）・個人情報を収集しないと公式が明記する"
        ],
        synopsis: "重力が 2 倍になって月が落ちてくる。橋が流されて、荷物を投げて届けるしかない港。何が壊れたのかを推理し、実験で確かめ、公式を自分で組み立てて直していく——直す方法は高校物理の公式だけ。題材は物理基礎と物理の全範囲だが、やることは「勉強」ではなく「修理」で、狙いどおりに直せた瞬間にその装置の法則が公式として手に入る。",
        cast: "公式発表なし"
      }
    },

    {
      id: "chirucamp",
      company: "enish",
      companyJp: "株式会社enish",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-10-16（Steam 版の 2026-10-22 アーリーアクセス開始と価格 1,300 円を発表）",
      capturedAt: "2026-10-21",
      title: { jp: "ゆるキャン△ つなげるみんなのオールインワン!! ちるタイム", cn: "摇曳露营△ 悠闲时光", en: "Laid-Back Camp: Chill Time" },
      genre: "チル × 作業支援（ポモドーロタイマー／キャンプ場づくり）",
      platforms: ["iOS", "Android", "PC（Steam）"],
      release: "2026-10-22（Steam 早期アクセス開始。iOS／Android は同日のアップデートで『ちるキャン△』へ移行）",
      releasePrecision: "日",
      summary: "《摇曳露营△》IP 的「边看露营边工作」作业支援游戏。用番茄钟把工作与休息切开，累计时长会记进日记、可在日历回看；待办写在 ToDo 上，做完就划掉。能给抚子、凛、千明、葵、惠那换装（含原创服装），帐篷、装备、料理可自由摆放，搭出自己的营地，装备与服装合计超过 1000 种。BGM 之外还能把篝火、雨、河、虫、风、海的环境音按喜好叠起来当工作背景音。Steam 版 2026-10-22 开启抢先体验，买断 1,300 日元、无扭蛋、DLC 另售；iOS／Android 同日通过更新从《つなキャン△》切到本作，无需重装，基本免费含内购。",
      highlight: "【2026-10-16 発表／Steam 10-22 先行配信】enish が『ちるキャン△』の Steam 早期アクセスを 2026-10-22 に開始し、価格を 1,300 円（税込）に決めたと発表した。ウィッシュリストは 1 万件を突破している。　焚き火や雨の環境音を重ねながら、リンやなでしこのキャンプを眺めて作業する「チル×作業支援」。iOS／Android 版は同日のアップデートで『つなキャン△』から本作へ切り替わり、新規インストールは不要。ギアと着せかえは 1,000 種以上。",
      news: [
        { source: "AppBank（Steam 版の価格・配信形態・ゲーム内容・公式 X の動画）", url: "https://www.appbank.net/2026/10/19/game/3134878.php" },
        { source: "Steam ストアページ（ウィッシュリスト・早期アクセス）", url: "https://store.steampowered.com/app/5063150/_/" },
        { source: "公式サイト（ゲームアプリ公式）", url: "https://yurucamp-game.enish.com/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/5063150/_/" },
        { label: "公式サイト", platform: "官方站", url: "https://yurucamp-game.enish.com/" },
        { label: "公式 X（作業画面のゲーム動画 3 本を公開）", platform: "X", url: "https://x.com/yurucamp_game" }
      ],
      hype: {
        score: 36,
        signals: [
          "『ゆるキャン△』IP の作業支援ゲームで、Steam のウィッシュリストがストアページ公開から約 1 か月で 1 万件を突破した",
          "Steam 版は買い切り 1,300 円・ガチャなしで、運営型のソーシャルゲームとは課金形態が異なる",
          "配信中のアプリを同日アップデートで切り替える方式のため、既存利用者の母数をそのまま引き継ぐ",
          "Famitsu 期待榜には未登場。告知は AppBank と公式 X が中心"
        ]
      },
      tags: ["IP授权", "跨平台", "作業支援", "チル", "enish"],
      mobile: {
        status: "サービス中（iOS／Android は 2026-10-22 のアップデートで『ちるキャン△』へ移行、Steam は同日アーリーアクセス開始）",
        os: ["iOS", "Android"],
        monetization: "iOS／Android は基本無料（一部アイテム課金）。Steam は買い切り 1,300 円（税込）でガチャなし、追加コンテンツ（DLC）は別売り",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（配信中タイトルの大型アップデートと Steam 早期アクセス）"
        },
        developer: "株式会社enish",
        publisher: "株式会社enish",
        region: "日本（Steam 版は日本 1,300 円／米国 9.99 ドル／台湾 188 台湾ドル）",
        distribution: "App Store / Google Play / Steam",
        payment: [],
        ipSource: "『ゆるキャン△』（あfろ／芳文社・野外活動プロジェクト）",
        series: "配信中の『ゆるキャン△ つなげるみんなのオールインワン!!』（通称つなキャン△）を、2026-10-22 のアップデートで『ちるキャン△』へ改修する。同一アプリのため再インストールは不要",
        features: [
          "ポモドーロタイマーで作業と休憩を繰り返すと、その時間が日記に積み上がり、カレンダーでいつでも振り返れる",
          "ToDo に書き出して終わったものから消していく作業管理と、キャンプを眺める画面が一体化している",
          "なでしこ・リン・千明・あおい・恵那を着せかえ。テント・ギア・料理を好きな位置に置いて自分だけのキャンプ場を組める",
          "ギアと着せかえは 1,000 種類以上。焚き火・雨・川・虫・風・海の環境音を好きなバランスで重ねて作業用 BGM にできる",
          "Steam 版は買い切りでガチャなし。配信後も利用者の意見を反映した機能追加・改善を続けるとしている"
        ],
        synopsis: "リンやなでしこたちのキャンプを眺めながら、自分の仕事や勉強の時間を進める「チル×作業支援」ゲーム。ポモドーロタイマーで区切った作業時間は日記に積み上がり、ToDo を片付けるたびにキャンプの営みが少しずつ進んでいく。焚き火の音と雨の音を重ね、テントとギアを並べ替えて、机の横に小さなキャンプ場を置くような遊び。",
        cast: "公式発表なし"
      }
    },

    {
      id: "culdcept-begins",
      company: "Neos",
      companyJp: "ネオス株式会社",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-28（Steam 版が配信開始）",
      capturedAt: "2026-10-28",
      title: { jp: "カルドセプト ビギンズ", cn: "卡片召唤师 BEGINS", en: "Culdcept BEGINS" },
      genre: "ボードゲーム × カードゲーム（デッキ構築ストラテジー）",
      platforms: ["Nintendo Switch", "Nintendo Switch 2", "PC（Steam）"],
      release: "2026-07-16（Switch／Switch 2 発売済み）／2026-10-28（PC Steam 版 配信開始）",
      releasePrecision: "日",
      summary: "1997 年由大宫软开创的「棋盘 × 卡牌」融合系列最新作，也是该系列约 10 年来的全新作品，由 Neos（tecMira Holdings 子公司）发行。玩家成为「Cepter」，掷骰在棋盘上移动、占领领地，用生物卡、道具卡、咒文卡作战，400 多张卡全部重绘。2026-07-16 已登陆 Switch／Switch 2，全球出货与数字版合计突破 10 万套。PC（Steam）版于 2026-10-28 正式配信，定价 6,380 日元（至 2026-11-11 打 9 折），早期购买特典开放至 2026-12-27；追加 3 张新对战地图（X／Fortune Array／Holy Hammer）、10 种 Book 封面、卡牌图鉴朗读，并改善地图模式下角色位置与岔路方向的可视性、以及信息界面选卡操作。上述追加内容日后以免费更新回填 Switch／Switch 2，但 Steam 版与 Switch 版之间不支持跨平台联机。",
      highlight: "【Steam 版配信開始 10/28】ネオスが『カルドセプト ビギンズ』の PC（Steam）版を 2026-10-28 に配信開始した。価格 6,380 円、2026-11-11 まで 10%OFF、早期購入特典は 2026-12-27 まで。新対戦マップ 3 枚（X／Fortune Array／Holy Hammer）・Book カバー 10 種・カード図鑑の読み上げを追加し、マップモードの視認性とカード選択の操作性を改善。　Switch／Switch 2 版は 2026-07-16 発売済みで、世界累計の出荷とダウンロードが 10 万本を突破。Steam 版の追加要素は後日 Switch 系にも無償アップデートで還元される予定（時期未発表）。Steam 版と Switch 版のクロスプレイには非対応。",
      console: {
        status: "2026-07-16 発売済み（Switch／Switch 2）。PC（Steam）版も 2026-10-28 に配信開始",
        os: ["Nintendo Switch", "Nintendo Switch 2", "PC（Steam）"],
        monetization: "買い切り。Steam 版は 6,380 円（2026-11-11 まで 10%OFF）、早期購入特典は 2026-12-27 まで。デジタルコンテンツ 5 点を同梱する Digital Deluxe Edition と旧作とのバンドルも用意",
        developer: "未公表（シリーズ原案はオウミヤソフト／発売はネオス）",
        publisher: "ネオス株式会社（テクミラホールディングス子会社）",
        region: "日本（日本語・英語・韓国語・繁体字・簡体字に対応）",
        distribution: "パッケージ版・ダウンロード版",
        stores: ["Nintendo eShop", "Steam", "全国のゲーム取扱店"],
        features: [
          "サイコロで盤面を進み、領地を占拠してカードで戦う「ボードゲーム×カードゲーム」の融合システム。25 年以上続くシリーズの最新作",
          "全 400 枚以上のカードを描き下ろし。クリーチャー／アイテム／スペルで Book（デッキ）を組み、属性と領地で戦況が変わる",
          "Steam 版は新対戦マップ 3 枚、Book カバー 10 種、カード図鑑の読み上げ機能を追加。マップモードのキャラ位置と分岐の進行方向の視認性も改善する",
          "Steam 版の追加要素は、後日 Nintendo Switch／Switch 2 版にも無料アップデートとして還元される予定",
          "1〜4 人対戦に対応。Steam Next フェス 2026 年 10 月版で体験版を配信し、早期購入特典の配布は 2026-12-27 まで"
        ],
        synopsis: "神々が創った大陸バヴラシュカ。その中心にある王立セプト学院では、石板「カウル」の力を扱うセプターが育成されている。転入したカムルはその才能を見出され、王国セプター守護隊に選ばれる。盤上を進み、領地を奪い、カードで戦う——運と戦略がせめぎ合う勝負の中で、セプターの力が目を覚ましはじめる。",
        ipSource: "『カルドセプト』シリーズ（1997 年にオウミヤソフトが創出した国内オリジナル IP）",
        series: "1997 年の初代以来 25 年以上続くシリーズ。本作は約 10 年ぶりの新作で、2026-07-16 に Switch／Switch 2 で発売され、世界累計 10 万本を突破した",
        cast: "公式発表なし"
      },
      news: [
        { source: "Tech-Gaming（Steam 版リリース後のレビュー：追加マップ／Book カバー／カード読み上げと Switch 版とのクロスプレイ非対応を確認）", url: "https://www.tech-gaming.com/culdcept-begins-review/" },
        { source: "Games Press（ネオス公式リリース：Steam 版 10-28 発売・追加要素・早期購入特典）", url: "https://www.gamespress.com/en-GB/Culdcept-BEGINS-arrives-on-Steam-October-28th" },
        { source: "Gematsu（Steam 版 10-28 発売・10 万本突破）", url: "https://www.gematsu.com/2026/10/culdcept-begins-for-pc-launches-october-28" },
        { source: "4Gamer.net（PC 版の発売日決定と体験版の案内）", url: "https://www.4gamer.net/games/981/G098183/20261020017/" }
      ],
      videos: [
        { label: "公式トレーラー（Steam 版 10-28 発売告知）", platform: "YouTube", url: "https://youtu.be/GiZ1OLoUb4Q" },
        { label: "4Gamer.net 記事（PC 版発売日と体験版）", platform: "媒体", url: "https://www.4gamer.net/games/981/G098183/20261020017/" }
      ],
      hype: {
        score: 55,
        signals: [
          "Switch／Switch 2 版が世界累計 10 万本を突破しており、家庭用での需要は確認済み",
          "25 年以上続く国内オリジナル IP の約 10 年ぶりの新作で、Steam 版は新規層への拡張を狙う",
          "Steam Next フェス 2026 年 10 月版に体験版を出展し、ウィッシュリスト獲得を図っている",
          "Famitsu 期待榜には登場していない。告知はプレスリリースと海外メディア中心"
        ]
      },
      tags: ["主机PC", "ボードゲーム", "カード", "Steam", "ネオス"]
    },
    {
      id: "disney-sparklink-stars",
      company: "coly Inc.（企画・開発・運営）／ © Disney",
      companyJp: "株式会社coly（本社：東京都港区三田）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-04（iOS／Android で配信開始）",
      capturedAt: "2026-11-05",
      title: { jp: "ディズニー スパークリンク・スターズ", cn: "Disney Sparklink Stars（官方未公布简中译名）", en: "Disney Sparklink Stars" },
      genre: "育成アドベンチャー（三消パズル＋ライブレース）／基本プレイ無料",
      platforms: ["iOS", "Android"],
      release: "2026-11-04（iOS／Android）",
      releasePrecision: "日",
      summary: "日本 coly 与迪士尼合作的自研手游，定位「让梦想成真的 Spark Rider 养成 ADV」。玩家扮演指挥者，在米奇轮廓造型的未来都市 Luminoustair 培育以迪士尼／皮克斯作品为原型、共 4 组 15 名的原创偶像：米奇与伙伴们系 UPbeats!、怪兽电力公司系 aMazINC.、美女与野兽系 Endelore、灰姑娘系 Midveil。玩法分两段：先以三消拼图闯关提升等级并取得技能，再带进舞台竞演「Spark Ride」争夺第一。基本游玩免费＋道具收费，仅预定日语版。2026-06-23 开设官网并启动事前登录，08-05 起开放商店预约，10-28 突破 80 万人、10-30 突破 90 万人；2026-10-22 官方定档 2026-11-04 配信，同日宣布首次出展 AGF2026（11-07～08）。11-02 事前登录人数突破 100 万人，全部达成报酬的发放随之确定，距配信仅剩 2 天。著作权标示为 © Disney，由 coly 自主发行。",
      highlight: "【11-04 配信開始】coly が『ディズニー スパークリンク・スターズ』を iOS／Android で配信開始。事前登録は 11-02 に 100 万人を突破し、全達成報酬（オファーレター 20 点・★3 メモリー・PP ドリンク 3・ルミー 5,000 ほか）が確定していた。配信を記念した 3 日連続の公式生配信を 11-04〜06 に実施する。　三消パズルでスパークライダーを育て、リズムに合わせたライブレースで競う二段構成。ディズニーの各作品を下敷きにした 4 組のユニットで構成する。　【11-02 事前登録 100 万人突破】coly が『ディズニー スパークリンク・スターズ』の事前登録者数が 100 万人に到達したと発表した。これで全達成報酬（育成アイテム 3 点セット・オファーレター 20 点・★3 メモリー・PP ドリンク 3・ルミー 5,000）の配布が確定し、配信まで残り 2 日。10-31 からは公式 X（@spalik_jp）でカウントダウンイラストを順次公開、11-07〜08 の AGF2026 に合わせて Hareza 池袋で「スパークライダーブックマーカー」全 15 種を配布する（11-17 からは coly more! 各店でも配布）。　【10-30 事前登録 90 万人突破】coly が『ディズニー スパークリンク・スターズ』の事前登録者数 90 万人突破を発表した。オファーレターが計 20 点に増え、次の 100 万人達成報酬（PP ドリンク 3・ルミー 5,000）も公開された。配信日は 2026-11-04 のまま。同日、配信を記念した 3 日連続生配信（11-04〜06、各日 20 時・公式 YouTube）と、スパークライダー 15 人からの挨拶が届くキャンペーンも発表されている。　【10-28 事前登録 80 万人突破】coly が『ディズニー スパークリンク・スターズ』の事前登録者数 80 万人突破を発表した。達成に伴い「★3 メモリー確定オファーレター」は好きなスパークライダーを選べる仕様に強化され、次の節目として 90 万人達成報酬（オファーレター 10 点）が追加された。配信日は 2026-11-04 のまま変わらない。　【配信日 2026-11-04 決定 10/22】配信日を 2026 年 11 月 4 日（水）に決定し、11-07〜08 のアニメイトガールズフェスティバル 2026（White AREA・W-01）への初出展も発表した。会場限定アイテムを含むグッズ販売とオリジナルショッパーの配布を予定する。　2026-06-23 の初公開から 4 か月で 70 万人、そこから 1 週間で 80 万人に到達し、配信日が確定したことで予約・事前登録が最終局面に入る。三消パズルで育成しライブレースで競う二段構成の、ディズニー男性アイドル企画。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料＋アプリ内課金（アイテム課金）",
        preReg: { open: true, since: "2026-06-23（公式サイト・X・YouTube で開始）／2026-08-05（App Store・Google Play のストア予約）", reward: "スパークライダー育成アイテム 3 点セット（ダンスチャージ S／シングチャージ S／アクトチャージ S）、オファーレター 10 点、★3 メモリー確定オファーレター 1 点（70 万人達成で追加）。80 万人達成（2026-10-28）で★3 メモリーは好きなスパークライダーを選べる仕様に強化され、次の節目として 90 万人達成でオファーレター 10 点が追加された。90 万人達成（2026-10-30）でオファーレターは計 20 点に増え、100 万人達成報酬として PP ドリンク 3 とルミー 5,000 が追加された。11-02 の 100 万人達成でこの追加報酬の配布も確定し、全達成報酬が出そろった。受け取り期限はリリース後にゲーム内で告知される" },
        developer: "株式会社coly",
        publisher: "株式会社coly（© Disney のライセンス許諾のもとで企画・開発・運営）",
        region: "日本（日本語版のみを予定）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "ディズニー／ピクサー作品をモチーフにしたオリジナルキャラクター。ディズニー作品のキャラクターそのものが登場するのではなく、『ミッキー＆フレンズ』『モンスターズ・インク』『美女と野獣』『シンデレラ』を下敷きにした 4 ユニット・15 名の新規キャラクターで構成される（© Disney）",
        series: "coly は『魔法使いの約束』『スタンドマイヒーローズ』『ブレイクマイケース』を手掛ける女性向け中心のモバイルゲーム会社（東証スタンダード上場）。ディズニー原作のスマホゲームはアニプレックスの『ディズニー ツイステッドワンダーランド』が先行するが、本作は別チームによる新規企画",
        features: [
          "プレイヤーは「指揮者（Conductor）」として、ディズニー作品をモチーフにした 4 ユニット・15 名のスパークライダーを育成する",
          "「Produce」は三消パズル。ステージをクリアしてレベルを上げ、ライブで活きるスキルを獲得する",
          "育成したスキルを携えてステージ競演「スパークライド」に挑み、1 位を目指す二段構成",
          "舞台はミッキーのシルエットをかたどった未来都市 Luminoustair（ルミナステア）。観客の熱狂が魔法の光の粒子になる世界観",
          "基本プレイ無料＋アイテム課金。配信は日本語版のみを予定"
        ],
        synopsis: "夢が光の粒子となって満ちる未来都市ルミナステア。ここでは観客の熱狂が魔法の光を生み、その光が人々の夢を叶える。プレイヤーはスタジオの「指揮者」となり、スパークライダーと呼ばれる 15 名の原石たちを導き、育成し、ステージ「スパークライド」で頂点を目指す。",
        cast: "公式発表なし（一部キャラクターの担当声優は公開済みだが、全 15 名の一覧は公式サイトで未整理）"
      },
      news: [
        {
          source: "gamebiz（事前登録 100 万人達成・カウントダウンイラスト・AGF2026 ノベルティ配布）",
          url: "https://gamebiz.jp/news/434959"
        },
        {
          source: "gamebiz（事前登録 90 万人突破・100 万人報酬・配信記念 3 日連続生配信）",
          url: "https://gamebiz.jp/news/434889"
        },
        { source: "gamebiz（事前登録 80 万人達成・90 万人達成報酬の追加）", url: "https://gamebiz.jp/news/434731" },
        { source: "公式サイト ニュース（事前登録者数 70 万人突破・80 万人達成の追加報酬）", url: "https://colyinc.com/sparklink-stars/news/info/184/" },
        { source: "gamebiz（70 万人達成と追加報酬の内容）", url: "https://gamebiz.jp/news/434477" },
        { source: "公式サイト（作品概要・事前登録）", url: "https://colyinc.com/sparklink-stars" },
        { source: "公式サイト ニュース（配信日 2026-11-04 決定・AGF2026 初出展・事前登録報酬）", url: "https://colyinc.com/sparklink-stars/news/info/159/" },
        { source: "ファミ通.com（配信日決定と AGF2026 出展の発表）", url: "https://www.famitsu.com/article/202610/91771" },
        { source: "4Gamer.net（配信日 11-04 決定・AGF2026 出展）", url: "https://www.4gamer.net/games/008/G100854/20261022029/" }
      ],
      videos: [
        { label: "公式サイト ニュース（スパークライダーPV 公開）", platform: "官方站", url: "https://colyinc.com/sparklink-stars/news/info/151/" },
        { label: "公式 X（@spalik_jp／最新 PV とキャンペーン情報）", platform: "X", url: "https://x.com/spalik_jp" },
        { label: "公式 YouTube チャンネル（@spalik_jp／PV と配信前情報）", platform: "YouTube", url: "https://www.youtube.com/@spalik_jp" }
      ],
      hype: {
        score: 78,
        signals: [
          "事前登録はストア予約開始前から 30 万人、10-05 に 60 万人、10-21 に 70 万人、11-02 に 100 万人と、公開されている数値シグナルが明確に出ている",
          "ディズニーの IP を日本のアイドル育成ジャンルに落とし込む企画で、英語圏・中国語圏の媒体も発表時から継続的に報じている",
          "配信日が未発表のまま 4 か月間キャラクター・楽曲・PV を小出しにする運営で、SNS と公式配信番組による話題形成が続く",
          "Famitsu 期待榜には未登場。配信日・課金体系の詳細が未公表のため、発売後の指標はまだ存在しない"
        ]
      },
      tags: ["手游", "育成ADV", "パズル", "ディズニー", "IP改编", "coly"]
    },
    {
      id: "shikirei-no-sho",
      company: "SNAPLACE LLC（合同会社SNAPLACE）",
      companyJp: "合同会社SNAPLACE（京都）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-21（配信開始）",
      capturedAt: "2026-10-21",
      title: { jp: "式霊の書（しきれいのしょ）", cn: "式灵之书", en: "Shikirei no Sho" },
      genre: "高校数学パズル（観測パズル）／買い切り",
      platforms: ["iOS", "iPadOS", "Android"],
      release: "2026-10-21（配信開始）",
      releasePrecision: "日",
      summary: "京都的合同会社SNAPLACE 制作的数学学习游戏，把日本高中数学全部科目（数I・A・II・B・C・III）共 51 个单元做成 153 道「观测拼图」。不是读题选答案的测验：玩家要亲手操作由数式驱动的 20 种装置，按下「观测」确认光是否抵达灯塔——例如把抛物线 y=(x−1)(x−5) 与地面的两个交点设为入口与出口，绕开障碍把光送过去。每单元各有导入／应用／挑战三面，另收 60 题的式子变形故事模式「宇宙の書」。51 个单元各配一名把解题手法拟人化的向导「式霊」，卡住时会提示该看哪里而不给答案。初 4 单元 12 面免费，500 日元买断解锁全部，无广告、无扭蛋、无体力、不联网，存档只存在本机。",
      highlight: "【2026-10-21 配信開始】合同会社SNAPLACE が、高校数学の全 51 単元をパズルにした『式霊の書』を iOS／iPadOS／Android で配信開始した。数式で動く装置を手で操作し「観測」で結果を確かめる形式で、20 種類の装置・153 面を収録。広告・ガチャ・スタミナなしの 500 円買い切り（初 4 単元 12 面は無料）。　同社の学習ゲームシリーズ（時渡り／Structura／文／図形ハンター／さわる物理／まちづくり社会クエスト）の数学編にあたり、10-13 配信の『さわる物理』と同じ設計思想を数学に適用した一作。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "iPadOS", "Android"],
        monetization: "基本無料＋App 内課金 500 円（買い切り・1 回のみ）。広告・サブスク・ガチャ・スタミナなし",
        preReg: { open: false, since: "", reward: "事前登録は実施せず、配信と同時に提供を開始。初 4 単元 12 面と物語モード 12 問は無料で機能制限なし" },
        developer: "合同会社SNAPLACE",
        publisher: "合同会社SNAPLACE",
        region: "日本（日本語のみ）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP（同社の学習ゲームシリーズの一作）",
        series: "SNAPLACE の学習ゲームシリーズ（時渡り＝日本史・世界史／Structura＝化学／文＝古文・漢文／図形ハンター＝図形／さわる物理＝物理／まちづくり社会クエスト＝社会）の数学編",
        features: [
          "数I・A・II・B・C・III の全 51 単元を、導入・応用・挑戦の 3 面ずつ計 153 面のパズルとして収録",
          "答えを選ぶクイズではなく、数式で動く 20 種類の装置を手で操作し「観測」で結果を確かめる形式",
          "単元ごとに装置が変わる。2 次関数は放物線と地面の交点に門を置き、積分は区間を動かして水路の量を合わせる",
          "各面にはその単元の手法が擬人化した案内役「式霊」が付き、行き詰まると答えではなく着眼点を教える",
          "別モード「宇宙の書」に式変形 60 問。正誤は検算で確かめるため、解く順序が違っても正解になる",
          "広告・サブスク・ガチャ・スタミナなし。通信を行わず、セーブデータは端末内のみ（データ収集なし）"
        ],
        synopsis: "数式で動く装置を自分の手で操作し、光を灯台まで届ける観測パズル。公式を暗記するのではなく、式が何を起こすのかを手で触って確かめる設計で、全 51 単元に「導入・応用・挑戦」の 3 面が用意されている。各単元にはその解法が人の姿をとった「式霊」が付き添い、数学的な性質から人物像をつくり込んでいる。",
        cast: "公式発表なし（案内役「式霊」は立ち絵と 3 表情で構成。担当声優の記載はプレスリリースにない）"
      },
      news: [
        { source: "PR TIMES（配信開始・収録範囲・価格）", url: "https://prtimes.jp/main/html/rd/p/000000121.000018041.html" },
        { source: "公式サイト（式霊の書）", url: "https://snaplace-corp.jp/shikirei/" },
        { source: "Google Play ストアページ", url: "https://play.google.com/store/apps/details?id=jp.snaplace.joseki" }
      ],
      videos: [
        { label: "公式サイト（式霊の書／作品紹介）", platform: "官方站", url: "https://snaplace-corp.jp/shikirei/" },
        { label: "App Store ストアページ（スクリーンショットと紹介）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6802468634" }
      ],
      hype: {
        score: 42,
        signals: [
          "同社の『さわる物理』が 10-13 配信と 8 日違いで、同じ設計思想の数学版という位置づけが明確",
          "買い切り 500 円・広告なしという方針で、日本の教育ゲームとしては珍しく単元網羅率の高さを前面に出している",
          "配信開始当日のプレスリリースのみで、事前登録や大規模な事前露出は行っていない",
          "Famitsu 期待榜・事前登録人数などの数値シグナルは存在しない"
        ]
      },
      tags: ["手游", "パズル", "学習ゲーム", "京都", "買い切り"]
    },
    {
      id: "protocol-noah",
      company: "シンエンスタジオ株式会社",
      companyJp: "シンエンスタジオ株式会社",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-21（ティザーサイト公開）",
      capturedAt: "2026-10-21",
      title: { jp: "PROTOCOL: NOAH", cn: "PROTOCOL: NOAH（官方未公布简中译名）", en: "PROTOCOL: NOAH" },
      genre: "ビジュアルノベル ADV（絶望ファンタジー）",
      platforms: ["PC (Steam) / Windows・macOS"],
      release: "2026-11（発売予定、日付未定）",
      releasePrecision: "月",
      summary: "2026 年 4 月刚成立、总部在东京千代田区神田须田町的 シンエンスタジオ 的首款作品。玩家扮演「调律师」，在持续与神秘敌人 Phantom 交战的学生都市 Arc，为战斗的少女们调整身心。故事以 5 天为一个循环：与女主角 セレナ／リン／ナナノ 的对话选项改变参数，途中还能用「调律」大幅推动任意数值，走向 13 种结局，其中 9 条是全程动画演出的「死亡结局」。全篇剧本超过 20 万字，配 200 张以上 CG 并加 2.5D 动效。2026-11 预定在 Steam 发售（Windows／macOS），对应日英简繁中韩 5 种语言，价格未定，正参展 Steam Next Fest（日本时间 10-20 至 10-27）。从开发启动到预定发售约半年。",
      highlight: "【2026-10-21 ティザーサイト公開】2026-04 設立のシンエンスタジオが、第一弾タイトル『PROTOCOL: NOAH』のティザーサイトを公開した。PC（Steam／Windows・macOS）向けビジュアルノベル ADV で、2026-11 発売予定、価格未定。20 万文字超のシナリオと 200 枚超の CG、13 種のエンディング（うち 9 本はフルアニメーションの「デスエンド」）を備える。　設立から 1 か月で開発に着手し、約半年でリリースまで持っていく体制で、生成 AI などの最新技術を開発工程に取り込んでいる点が特徴。",
      console: {
        status: "2026-11 発売予定（日付未定・開発中）",
        os: ["Windows", "macOS"],
        monetization: "未発表（価格未定）",
        developer: "シンエンスタジオ株式会社",
        publisher: "シンエンスタジオ株式会社",
        region: "日本（日本語・英語・簡体字中国語・繁体字中国語・韓国語の 5 言語）",
        distribution: "ダウンロード（Steam）",
        stores: ["Steam"],
        features: [
          "会話の選択でパラメータが変動し、結末が分岐するマルチエンディング。全 13 種のエンディングのうち 9 本が「デスエンド」",
          "物語は 1 日目から始まり 5 日周期でエンディングを迎え、迎えると再び 1 日目に戻るループ構造",
          "途中で実行する「調律」で任意のパラメータを大きく動かせる。選択の積み重ねがヒロインの運命を左右する",
          "200 枚を超えるスチルに 2.5D の動きを加えたシネマティックアート",
          "20 万文字超のシナリオ。1 人プレイ専用"
        ],
        synopsis: "謎の敵「ファントム」との戦いが続く学園都市アーク。調律師のレイは、5 日目に迫る脅威に立ち向かうため、ヒロインのセレナ、リン、ナナノと言葉を交わし絆を深めていく。しかし 5 日目の結末を迎えると、世界は再び 1 日目へ戻る。繰り返される 5 日間の謎と、世界の真相に迫る物語が展開する。",
        ipSource: "オリジナル IP",
        series: "シンエンスタジオの第一弾タイトル。同社は 2026-04 設立で、大手ゲーム会社で実績を積んだメンバーによる少数精鋭の体制",
        cast: "公式発表なし（ヒロイン 3 名の設定は公開されているが、担当声優は未公表）"
      },
      news: [
        { source: "PR TIMES（ティザーサイト公開・作品概要・会社概要）", url: "https://prtimes.jp/main/html/rd/p/000000006.000181021.html" },
        { source: "Steam ストアページ（PROTOCOL: NOAH）", url: "https://store.steampowered.com/app/5149950/PROTOCOL_NOAH/" },
        { source: "ティザーサイト", url: "https://sinenstudio.co.jp/games/noah/" }
      ],
      videos: [
        { label: "ティザーサイト（世界観・キャラクター）", platform: "官方站", url: "https://sinenstudio.co.jp/games/noah/" },
        { label: "Steam ストアページ（トレーラー）", platform: "Steam", url: "https://store.steampowered.com/app/5149950/PROTOCOL_NOAH/" }
      ],
      hype: {
        score: 44,
        signals: [
          "2026-04 設立の新規スタジオの第一弾で、比較対象となる過去作の実績がまだ存在しない",
          "Steam Next Fest（10-20〜10-27）に出展し、ウィッシュリスト登録を前面に出している",
          "20 万文字・13 エンディング・9 本のフルアニメデスエンドという物量を、約半年の開発でまとめた点が話題の軸",
          "価格・発売日が未公表で、Famitsu 期待榜などの国内指標にはまだ現れていない"
        ]
      },
      tags: ["主机", "PC", "ビジュアルノベル", "新規スタジオ", "Steam", "新作発表"]
    },
    {
      id: "gravemark",
      company: "Tokyo hammock",
      companyJp: "株式会社Tokyo hammock",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-15（Google Play にて日本先行配信を開始）",
      capturedAt: "2026-10-22",
      title: { jp: "Gravemark（グレイヴマーク）", cn: "Gravemark（グレイヴマーク）", en: "Gravemark" },
      genre: "ダークファンタジー・ハクスラ（縦画面／自動戦闘ローグライト）",
      platforms: ["Android"],
      release: "2026-10-15（日本先行配信）／2026-10-19（全世界配信）。Android（Google Play）専用で、iOS 版は配信状況を見て検討",
      releasePrecision: "已发售",
      summary: "Tokyo hammock 的竖屏单手暗黑刷宝游戏，Android 先行。规则是「带不回来就不是你的」：越深装备越好，但死亡会失去背包、本次金钱与冒险中换上的装备，只有出发前穿好的与仓库里的保留。战斗全自动，玩家只操作技能与药水；每层两条路线二选一，卡面标出敌人一击伤害，用剩余 HP 判断「再下一层还是撤退」。击杀后时间暂停，在 5×6 格背包里挑选战利品，回城鉴定才知道是什么。四名潜行者各有技能树与「刻印」契约，四层深度加无限深渊设赛季最深纪录排行，全程无课金石。",
      highlight: "【2026-10-15 日本先行配信／10-19 全世界配信】東京のゲームスタジオ Tokyo hammock が、縦持ち・片手で遊ぶダークファンタジー・ハクスラ『Gravemark（グレイヴマーク）』を Android（Google Play）で配信開始した。基本プレイ無料＋アプリ内課金と動画広告。　攻撃は自動で、触るのはスキルとポーションだけ。拾った物は街に持ち帰るまで自分の物にならず、死ねば袋・ゴールド・冒険中に装備した物をすべて失う。「あと一階か、ここで引き返すか」の判断が遊びの中心で、装備・レリック・刻印は課金で買えず課金石も存在しない。iOS 版は配信状況を見て検討するとしている。",
      mobile: {
        status: "正式サービス中",
        os: ["Android（iOS 版は未配信。配信状況を見て検討中）"],
        monetization: "基本プレイ無料（アプリ内課金＋動画広告）。課金石は存在せず、装備・レリック・刻印は課金で入手不可。販売されるのは一部キャラクター、袋・倉庫の広さ、戦闘速度などの快適性、広告スキップパスのみ",
        preReg: {
          open: false,
          since: "—",
          reward: "事前登録なし（すでに配信開始済み）"
        },
        developer: "株式会社Tokyo hammock",
        publisher: "株式会社Tokyo hammock",
        region: "日本（178 の国と地域で配信。日本語・英語対応、プレイにはインターネット接続が必要）",
        distribution: "Google Play（Android）。基本プレイ無料、パッケージ・PC 版はなし",
        payment: [],
        ipSource: "オリジナル IP（同社の自社企画。既存 IP のライセンスではない）",
        series: "Tokyo hammock の Android 向け第 1 弾タイトル。社名は AppBank の報道による表記で、法人住所・設立年は一次源で未確認",
        features: [
          "縦持ち・片手操作。戦闘はリアルタイムの自動進行で、プレイヤーが触れるのはスキルとポーションのみ。マナは自然回復しないため、撃つ順番も判断になる",
          "拾得物は「街に持ち帰るまで自分の物にならない」。死亡すると袋の中身・その冒険で拾ったゴールド・冒険中に身に着けた装備を失い、街で装備して出た物と倉庫の中身だけが残る",
          "毎階二択の分かれ道。カードには敵から一撃で受けるダメージと落としやすい部位が表示され、残り HP と相談して進路と撤退を決める。泉は HP 全快と引き換えにその階層が深度に数えられない",
          "敵を倒すたびに時間が止まり、5×6 マスの袋に何を詰めるかを選ぶ。持ち帰った品は街で鑑定するまで中身が分からず、装備は 10 部位。エンチャントとセット効果も鑑定で判明する",
          "4 人の潜り手（Knight／Reaver／Sentinel／Mage）が各 3 系統のスキルツリーと「刻印」を持ち、倉庫は共有。深度は Limbo（10 階）／Malebolge（20 階）／Cocytus（30 階）／無限の深淵 Judecca の 4 段で、Judecca は生きて帰った最深階層をシーズンランキングで競う"
        ],
        synopsis: "潜れば潜るほど良い物が落ちる。けれど拾った物は、街に持ち帰るまで自分の物ではない。攻撃は自動で進み、プレイヤーが決めるのはポーションを飲むか、もう一階潜るか、何を袋に詰めて帰るか。深いほど実入りは良いが、死ねば袋もゴールドも失う——「あと一階か、ここで引き返すか」の一瞬を遊ぶゲーム。",
        cast: "公式発表なし"
      },
      news: [
        { source: "AppBank（配信開始・ゲームシステム・課金形態・配信地域）", url: "https://www.appbank.net/2026/10/22/game/3139597.php" },
        { source: "Gravemark 公式サイト（システム・レリック・刻印の詳細）", url: "https://gravemark.net" },
        { source: "mobi.gg（海外向け紹介：4 クラス・課金方針・対応状況）", url: "https://mobi.gg/en/news/gravemark-the-mobile-hack-and-slash" }
      ],
      videos: [
        { label: "公式プロモーション映像（ショート）", platform: "YouTube", url: "https://youtube.com/shorts/i7Uan5Q4LfY" },
        { label: "Google Play ストアページ（スクリーンショット・紹介映像）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.tokyohammock.gravemark" }
      ],
      hype: {
        score: 18,
        signals: [
          "10-15 の日本先行から 10-19 の全世界展開へと静かに始まり、日本語圏の報道は AppBank 1 本が中心。事前登録や大型広告を伴わない小規模ローンチ",
          "「持ち帰るまで自分の物にならない」という没入型ルールと、課金石を置かない設計が海外のモバイル媒体（mobi.gg 等）で取り上げられている",
          "Famitsu 期待榜・ストアランキング指標は本稿時点で未形成",
          "開発・販売は東京のスタジオ Tokyo hammock（国内法人）。外資の関与は確認できない"
        ]
      },
      tags: ["新作", "手游", "ハクスラ", "ローグライト", "Android専用", "Tokyo hammock"]
    },
    {
      id: "beyond-the-dark-nightwatch",
      company: "Q-Games",
      companyJp: "株式会社Q-Games",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-22（Nintendo Switch 2 版を発売）",
      capturedAt: "2026-10-22",
      title: { jp: "Beyond the Dark:ナイトウォッチ", cn: "Beyond the Dark：夜巡（无官方简中名）", en: "Beyond the Dark: Nightwatch" },
      genre: "2人専用・非対称協力ホラー（脱出アドベンチャー）",
      platforms: ["Switch 2"],
      release: "2026-10-22（Nintendo Switch 2・2,480 円）",
      releasePrecision: "已发售",
      summary: "京都 Q-Games 负责亚洲发行、法国 Atlantis Studio 开发的两人专用非对称合作恐怖游戏。一人以第一人称潜入洋馆当探索者，另一人在镜头后操作监控系统与文件当监视者，两人各自只掌握部分信息，靠语音交换线索解开谜题，在被称为「グローム」的存在发现前逃出。错误的指示或漏看的细节会把同伴推向危险。支持本地、分享通信、局域网与在线联机，分享通信时第二台主机用 Switch 也可参加。",
      highlight: "【2026-10-22 本日発売】京都の Q-Games がアジア地域のパブリッシングを担当し、フランスの Atlantis Studio が開発した 2 人専用・非対称協力ホラー『Beyond the Dark:ナイトウォッチ』が Nintendo Switch 2 で発売された（2,480 円）。　1 人が一人称の探索者、もう 1 人がカメラ越しの監視役になり、互いに見えていない情報を声で突き合わせて屋敷からの脱出を目指す。発売同日から 11-02 まで、2 人 1 組で Twitch 配信しながら競う「ワールドチャンピオンシップ」を開催し、優勝組にはエディンバラ旅行（5 泊・往復交通費込み）を贈る。",
      console: {
        status: "2026-10-22 発売（Nintendo Switch 2 専用）",
        os: ["Nintendo Switch 2"],
        monetization: "2,480 円（税込）の買い切り。追加課金・シーズンパスの記載はなし",
        developer: "Atlantis Studio（フランス）",
        publisher: "株式会社Q-Games（アジア地域のパブリッシング）",
        region: "日本（アジア地域向け。日本限定の映画風ポスター 3 種も制作）",
        distribution: "パッケージ版・ダウンロード版（Nintendo Store）",
        stores: ["Nintendo Store"],
        features: [
          "2 人プレイ専用で、1 人が探索者、1 人が監視役という非対称な役割分担。片方だけでは脱出できない設計",
          "探索者は一人称で屋敷を歩き手がかりと謎を解き、監視役はカメラ・文書・戦術ツールで状況を把握して音声で誘導する",
          "ローカルプレイ、おすそわけ通信、ローカル通信、オンラインプレイに対応。おすそわけ通信なら 2 台目が Switch でも参加できる",
          "発売同日から 11-02 まで「ワールドチャンピオンシップ」を開催。2 人 1 組で Twitch 配信しながらスコアを競い、優勝組にはエディンバラ旅行（賞品総額最大 4,500 ユーロ相当）"
        ],
        synopsis: "1 人が探索者として一人称で屋敷に入り、もう 1 人が監視役としてカメラの向こうから指示を出す。互いに見えていない情報を突き合わせ、謎の存在「グローム」の気配を避けながら脱出を目指す 2 人専用の非対称ホラー。",
        ipSource: "オリジナル IP（Atlantis Studio の新作。既存 IP のライセンスではない）",
        series: "Q-Games は京都のインディースタジオで、『PixelJunk』シリーズなどの自社開発と、海外タイトルのアジア向けパブリッシングを手がける。本作は同社がアジア地域向けに発売する海外開発タイトル"
      },
      news: [
        { source: "ファミ通.com（発売日・価格・世界大会・ゲーム内容）", url: "https://www.famitsu.com/article/202610/91608" },
        { source: "Nintendo Store（製品ページ）", url: "https://store-jp.nintendo.com/list/software/70010000138491.html" }
      ],
      videos: [
        { label: "ローンチトレーラー", platform: "YouTube", url: "https://youtu.be/S7UAVm2GHkc" },
        { label: "ワールドチャンピオンシップ トレーラー", platform: "YouTube", url: "https://youtu.be/AGdWhYcKZlE" }
      ],
      hype: {
        score: 22,
        signals: [
          "発売初日から世界大会（10-22〜11-02）を重ねる発表で、配信者経由の露出を狙う設計",
          "2 人専用・非対称という協力特化のため、ひとり用ホラーに比べ拡散は限定的",
          "京都の Q-Games がアジア向けパブリッシングを担当し、日本限定の映画風ポスター 3 種を無料配布",
          "Famitsu 期待榜には登場していない（Switch 2 専用の小規模タイトル）"
        ]
      },
      tags: ["新作", "主机", "ホラー", "協力プレイ", "Switch 2", "Q-Games"]
    },
    {
      id: "danmachi-frontier-zero",
      company: "enish",
      companyJp: "株式会社enish",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-10-22",
      capturedAt: "2026-10-26",
      title: {
        jp: "ダンジョンに出会いを求めるのは間違っているだろうか フロンティア・ゼロ",
        cn: "在地下城寻求邂逅是否搞错了什么 Frontier Zero",
        en: "Is It Wrong to Try to Pick Up Girls in a Dungeon? Frontier Zero"
      },
      genre: "未発表（原作世界を扱う新作ゲーム）",
      platforms: ["iOS", "Android", "PC"],
      release: "2027年（予定）",
      releasePrecision: "年",
      summary: "日本厂商 enish 于 2026-10-22 公布《在地下城寻求邂逅是否搞错了什么》系列新作《フロンティア・ゼロ》，预定 2027 年推出，登陆 iOS／Android 与 PC，以跨平台形式展开，除日本国内之外亦计划在海外发行。官方说明本作由原作者大森藤野协助打造游戏原创主线故事，内容为原作小说与电视动画均未描写的新剧情，而非重现既有篇章。开发与发行均由 enish 负责。截至公布时，游戏类型、具体玩法、收费模式、确切上线日期与支持语言均未公开，后续情报将通过本作官方 X 账号陆续发布。",
      highlight: "【新作発表 10/22】株式会社enish が『ダンジョンに出会いを求めるのは間違っているだろうか フロンティア・ゼロ』を 2027 年配信予定で発表。スマートフォン（iOS／Android）と PC のクロスプラットフォームで、日本国内に加えて海外展開も予定する。　原作者・大森藤野が協力するオリジナルストーリーで、原作小説・テレビアニメでは描かれていない物語を扱う。ジャンル・課金形態・正式な配信日は未発表で、続報は本作の公式 X で公開される予定。",
      news: [
        { source: "3DM（enish 発表の報道：2027年に PC・iOS・Android、開発・発行とも enish）", url: "https://www.3dmgame.com/news/202610/3957447.html" },
        { source: "游侠网（日文原名・対応プラットフォーム・海外展開の報道）", url: "https://www.ali213.net/news/html/2026-10/1048469.html" },
        { source: "GamingOnPhone（enish 発表の報道：2027 年世界配信、iOS／Android／PC、公式 X の日本語告知原文を引用）", url: "https://gamingonphone.com/news/is-it-wrong-to-try-to-pick-up-girls-in-a-dungeon-frontier-zero-announced-for-pc-and-mobile-launching-worldwide-in-2027" },
        { source: "巴哈姆特 GNN（日文原名・対応機種・海外展開・公式 X の案内）", url: "https://news.pchome.com.tw/game/gamer/20261022/index-79264076389939203104.html" },
      ],
      videos: [
        { label: "3DM（新作発表を報じた記事ページ。公式映像は未公開）", platform: "媒体", url: "https://www.3dmgame.com/news/202610/3957447.html" },
        { label: "公式 X（@danmachidanzero・2026-10-22 の発表ポスト）", platform: "X", url: "https://x.com/danmachidanzero" },
      ],
      hype: {
        score: 52,
        signals: [
          "『ダンまち』は GA 文庫の看板 IP で、テレビアニメも長期シリーズとして続いている",
          "発表当日で映像・事前登録・期待榜などの定量シグナルはまだ存在しない",
          "スマートフォンと PC のクロスプラットフォーム＋海外展開という設計で、IP の海外人気を取り込む狙い",
          "配信は 2027 年で、時期・ジャンル・課金形態はいずれも未発表"
        ]
      },
      tags: ["IP授权", "手游", "跨平台", "新作発表"],
      caution: "一次源は本作の公式 X（@danmachidanzero、2026-10-22 投稿）の告知で、その日本語原文は GamingOnPhone が引用している。enish 公式サイトのニュースページは本稿執筆時に取得できなかった。ジャンル・課金形態・正式な配信日はいずれも公式未発表。",
      mobile: {
        status: "配信予定（2027年）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: {
          open: false,
          since: "未発表",
          reward: "未発表"
        },
        developer: "株式会社enish",
        publisher: "株式会社enish",
        region: "日本および海外",
        distribution: "App Store / Google Play / PC",
        ipSource: "『ダンジョンに出会いを求めるのは間違っているだろうか』（原作：大森藤野／イラスト：ヤスダスズヒト、GA 文庫）",
        series: "同作は GA 文庫のライトノベルで、テレビアニメも制作されている。ゲームは本作が 2026-10-22 に発表されたクロスプラットフォーム新作",
        features: [
          "原作者・大森藤野が協力するオリジナルストーリー（原作小説・アニメ未描写の物語）",
          "スマートフォン（iOS／Android）と PC のクロスプラットフォーム展開",
          "日本国内に加え海外向けの配信も予定",
          "続報は本作の公式 X アカウントで順次公開"
        ],
        synopsis: "原作小説とテレビアニメでは描かれていない物語を、原作者・大森藤野の協力のもとで描く新作。プレイヤーはゲームでしか触れられない新たな『ダンまち』の物語を体験する。ジャンルや遊びの詳細は現時点で公表されていない。",
        cast: "公式発表なし"
      }
    },
    {
      id: "zoku-portpia",
      company: "G-MODE（開発協力：room6）",
      companyJp: "株式会社ジー・モード（開発協力：株式会社room6）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-23（発売日 2027-03-04 決定・パッケージ予約受付開始）",
      capturedAt: "2026-10-23",
      title: { jp: "続ポートピア連続殺人事件:忘却の埋葬", cn: "续・波多比亚连续杀人事件：忘却的埋葬（官方未公布简中译名）", en: "Zoku Portopia Renzoku Satsujin Jiken: Boukyaku no Maisou" },
      genre: "アドベンチャー（推理／コマンド選択）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PC (Steam)"],
      release: "2027-03-04（Nintendo Switch 2／Nintendo Switch／PC。Steam 表記は 2027 年）",
      releasePrecision: "日",
      summary: "ジー・モード（開発協力 room6）推出的《波多比亚连续杀人事件》系列新作，2027-03-04 登陆 Switch 2／Switch，PC（Steam）商店页记为 2027 年。本作把 1983 年 FC 版《ポートピア連続殺人事件》完全重制，并追加 5 个全新搜查档案：舞台搬到 1980 年代的神户，玩家与全新登场人物一起追查隐藏在「波多比亚事件」背后的秘密。原作与总监督为堀井雄二，角色设计由 WIT STUDIO 的浅野恭司担任，音乐请到钢琴家清塚信也。Switch 实体版分通常版与限定版，两者都同梱可完整游玩的 FC 版（下载版与 Steam 版不含），限定版另附小册子与 OST CD。",
      highlight: "【2027-03-04 発売日決定】ジー・モードが『続ポートピア連続殺人事件:忘却の埋葬』の発売日を 2027 年 3 月 4 日に決定し、Switch 2／Switch のパッケージ予約受付を開始した。FC 版『ポートピア連続殺人事件』をフルリメイクしたうえで 5 本の新規捜査ファイルを加えた完全新作で、舞台は 1980 年代の神戸。原作・制作総監督に堀井雄二、キャラクターデザインに浅野恭司（WIT STUDIO）、音楽にピアニストの清塚信也を迎える。　パッケージは通常版と限定版の 2 種で、いずれも FC 版を丸ごと同梱して遊べる（ダウンロード版と Steam 版では遊べない）。限定版にはブックレットとオリジナルサウンドトラック CD が付属する。",
      console: {
        status: "2027-03-04 発売予定（Switch 2／Switch は予約受付中）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "Windows (Steam)"],
        monetization: "買い切り。価格は未発表（通常版・限定版の 2 種を予定）",
        developer: "ジー・モード ／ room6",
        publisher: "ジー・モード",
        region: "日本",
        distribution: "パッケージ版（Switch 2／Switch）およびダウンロード版（Nintendo eShop／Steam）",
        stores: ["Nintendo eShop", "Steam", "全国のゲーム取扱店"],
        preOrder: "Switch 2／Switch のパッケージ予約を受付中（通常版・限定版）",
        features: [
          "1983 年のファミコン版『ポートピア連続殺人事件』をフルリメイクし、新規の捜査ファイル 5 本を追加した完全新作",
          "舞台は 1980 年代の神戸。新規登場人物たちとともに、ポートピア事件の裏に隠された秘密を追う",
          "原作・制作総監督に堀井雄二、キャラクターデザインに浅野恭司（WIT STUDIO）、音楽に清塚信也",
          "パッケージ版は通常版・限定版ともファミコン版を同梱し、丸ごとプレイできる（DL 版と Steam 版は非対応）",
          "限定版にはブックレットとオリジナルサウンドトラック CD が付属。1 人プレイ専用"
        ],
        synopsis: "1980 年代の神戸を舞台に、プレイヤーは新たな登場人物たちとともに捜査を進める。ファミコン版『ポートピア連続殺人事件』で語られた事件の裏側に隠された秘密が、5 本の新規捜査ファイルを通じて明らかになっていく。",
        ipSource: "堀井雄二 原作・制作総監督によるファミコン版『ポートピア連続殺人事件』（1983 年、エニックス）のフルリメイク＋新規ストーリー",
        series: "1983 年の『ポートピア連続殺人事件』を起点とするアドベンチャーシリーズ。本作は同作の正式な続編として、当時の事件の裏側を描く",
        cast: "公式発表なし"
      },
      news: [
        { source: "4Gamer.net（発売日 2027-03-04 決定・パッケージ同梱物・制作体制）", url: "https://www.4gamer.net/games/041/G104110/20261022038/" },
        { source: "ファミ通.com（発売日決定と Switch パッケージ特典）", url: "https://www.famitsu.com/article/202610/91715" },
        { source: "公式サイト（ジー・モード『続ポートピア連続殺人事件:忘却の埋葬』）", url: "https://gmodecorp.com/cs/portpia" },
        { source: "Steam ストアページ（対応機種・発売時期）", url: "https://store.steampowered.com/app/5137520/" }
      ],
      videos: [
        { label: "公式サイト（ティザー映像・スクリーンショット）", platform: "官方站", url: "https://gmodecorp.com/cs/portpia" },
        { label: "Steam ストアページ（トレーラー）", platform: "Steam", url: "https://store.steampowered.com/app/5137520/" },
        { label: "4Gamer.net 記事（発表内容と画面ギャラリー）", platform: "媒体", url: "https://www.4gamer.net/games/041/G104110/20261022038/" }
      ],
      hype: {
        score: 58,
        signals: [
          "堀井雄二が原作・制作総監督を務める 1983 年名作のフルリメイクで、発表当日から国内主要媒体が一斉に報じた",
          "キャラクターデザインに浅野恭司（WIT STUDIO）、音楽に清塚信也と、ゲーム外の著名クリエイターを起用",
          "Switch パッケージにファミコン版を丸ごと同梱する特典設計で、当時のプレイヤー層への訴求が明確",
          "家庭用タイトルのため事前登録などの数値シグナルはなく、価格も未発表。Famitsu 期待榜には次回以降の登場待ち"
        ]
      },
      tags: ["主机", "推理ADV", "リメイク", "ジー・モード", "新作発表"]
    },
    {
      id: "gimai-seikatsu-lo-fi",
      company: "Minstrel（株式会社テイルポット）／ 開発：Neilo Inc.",
      companyJp: "株式会社テイルポット（クリエイティブブランド「Minstrel」）／ 開発：Neilo Inc.",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-22（制作発表・Steam ストアページ公開）",
      capturedAt: "2026-10-23",
      title: { jp: "義妹生活 Days with My Lo-Fi Sister", cn: "义妹生活 Days with My Lo-Fi Sister（官方未公布简中译名）", en: "Days with My Lo-Fi Sister" },
      genre: "作業用アドベンチャー（作業支援×コミュニケーション）",
      platforms: ["PC (Steam)"],
      release: "2026年冬（予定）",
      releasePrecision: "季",
      summary: "角川 MF 文库 J 轻小说《义妹生活》（系列累计 130 万部）的游戏化作品，由 テイルポット 新设创作品牌 Minstrel 发行，2026 年冬季在 Steam 上线，定价 1,500 日元（含税）。原作者三河ごーすと亲自负责剧本与制作指挥：玩家学习或工作时与义妹绫濑沙季（CV：中岛由贵）视频通话，随累计作业时间解锁游戏原创剧情。沙季台词由原作者新写，沿用动画版声优全语音；另收录 Lo-Fi 乐曲与动画版剧伴、可导入自有音乐、番茄钟／ToDo／备忘录，环境音用雅马哈 ViReal 麦克风与立体音响技术收录，还有以 KU100 双耳录音的「陪睡」模式。开发由 Neilo 负责。",
      highlight: "【2026-10-22 制作発表】テイルポットの新ブランド Minstrel 第 1 弾として、MF 文庫 J『義妹生活』のゲーム化『義妹生活 Days with My Lo-Fi Sister』が発表され、Steam ストアページが公開された。2026 年冬発売予定・1,500 円（税込）で、原作者 三河ごーすと がシナリオと制作指揮を担当。綾瀬沙季（CV：中島由貴）とのビデオ通話を眺めながら勉強や仕事ができ、累計作業時間に応じて書き下ろしストーリーが解放される。　ポモドーロタイマー・ToDo・メモを備え、環境音はヤマハの ViReal マイクと Sound xR Core で立体収録、添い寝モードは KU100 のバイノーラル収録。読売栞（CV：鈴木みのり）との追加 DLC を目指すクラウドファンディングが 10-27 19 時から 45 日間実施予定。",
      console: {
        status: "2026 年冬 発売予定（Steam ストアページ公開済み・ウィッシュリスト受付中）",
        os: ["Windows (Steam)"],
        monetization: "買い切り 1,500 円（税込）。追加 DLC（読売栞）はクラウドファンディングの達成状況により制作",
        developer: "Neilo Inc.",
        publisher: "Minstrel（株式会社テイルポット）",
        region: "日本",
        distribution: "ダウンロード（Steam）",
        stores: ["Steam"],
        features: [
          "原作者 三河ごーすと がシナリオと制作指揮を担当。沙季のセリフは原作者書き下ろしで、テレビアニメ版と同じ中島由貴のフルボイス",
          "作業時間の累積に応じてゲームオリジナルの物語が解放。季節イベントや誕生日の会話も用意",
          "ポモドーロタイマー・ToDo リスト・メモを搭載し、実作業の支援ツールとしても使える",
          "音楽・環境音・窓の外の風景を選んで作業環境を構築。手持ちの音楽ファイルのインポートにも対応",
          "添い寝モードはダミーヘッドマイク KU100 によるバイノーラル収録。1 人プレイ専用"
        ],
        synopsis: "親の再婚で義理の兄妹になった浅村悠太と綾瀬沙季。ゲームではプレイヤーが沙季とビデオ通話をつなぎながら、勉強や仕事、くつろぎの時間を一緒に過ごす。机に向かう時間が積み重なるほど、沙季との会話と物語が少しずつ深まっていく。",
        ipSource: "三河ごーすと『義妹生活』（イラスト：Hiten、KADOKAWA MF 文庫 J）。シリーズ累計 130 万部、テレビアニメ化もされた作品",
        series: "テイルポットのクリエイティブブランド Minstrel の第 1 弾タイトル。同社は小説・漫画・ゲーム・音声作品・映像を横断する IP 制作会社",
        cast: "綾瀬沙季：中島由貴。追加 DLC では読売栞：鈴木みのり（クラウドファンディング達成が前提）"
      },
      news: [
        { source: "ファミ通.com（制作発表・原作者の関与・クラウドファンディング）", url: "https://www.famitsu.com/article/202610/91798" },
        { source: "Steam ストアページ（発売時期・対応言語・開発元）", url: "https://store.steampowered.com/app/5175020/" },
        { source: "Minstrel 公式サイト", url: "https://minstrel-official.com/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー）", platform: "Steam", url: "https://store.steampowered.com/app/5175020/" },
        { label: "Minstrel 公式サイト（ブランド情報）", platform: "官方站", url: "https://minstrel-official.com/" },
        { label: "ファミ通.com 記事（メインビジュアルとゲーム画面）", platform: "媒体", url: "https://www.famitsu.com/article/202610/91798" }
      ],
      hype: {
        score: 44,
        signals: [
          "原作はシリーズ累計 130 万部・テレビアニメ化済みで、原作ファンの母数が既に存在する",
          "原作者がシナリオと制作指揮を自ら担当する点が、IP ゲーム化としては異例の関与度として報じられた",
          "「作業用」ジャンルは『ちるキャン△』など同週の類似作が複数あり、Steam 上で比較されやすい",
          "価格 1,500 円の小規模タイトルで、Famitsu 期待榜などの国内指標には登場しない見込み"
        ]
      },
      tags: ["主机", "PC", "作業用ADV", "IP改编", "KADOKAWA", "Steam", "新作発表"]
    },
    {
      id: "maburavu-garden-mellow-days",
      company: "DESK GARDEN PROJECT ／ aNCHOR",
      companyJp: "DESK GARDEN PROJECT（販売：株式会社aNCHOR）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-19（発売）",
      capturedAt: "2026-11-20",
      title: { jp: "マブラヴ ガールズガーデン Mellow Days", cn: "Muv-Luv 少女庭园 Mellow Days（官方未公布简中译名）", en: "Muv-Luv Girls Garden: Mellow Days" },
      genre: "作業支援×コミュニケーションアドベンチャー",
      platforms: ["PC (Steam)"],
      release: "2026-11-19（発売済み。PC／Steam）",
      releasePrecision: "日",
      summary: "《Muv-Luv 少女庭园》的派生作业支援 ADV，由 DESK GARDEN PROJECT 开发、aNCHOR 参与发行，2026-11-19 已在 PC（Steam）发售。玩家与「桃园める」一起开始作业，她会以表情、动作与语音陪伴；累计作业时间会解锁新对话与剧情，其中包含 ASMR 内容。内置番茄钟（可设作业／休息时长与循环次数）、ToDo 与日历，作业空间可自由组合音乐、环境音、时间段与背景，例如边听雨声边工作、或在夜晚的房间里放安静的音乐。对应日语、英语、简体中文。",
      highlight: "【2026-11-19 発売】aNCHOR と DESK GARDEN PROJECT の『マブラヴ ガールズガーデン Mellow Days』が予定どおり 2026-11-19 に発売された。Steam／DMM GAMES／DLsite で展開し、10％OFF のローンチセールも実施中。　スマホ／PC 向け RPG『マブラヴ ガールズガーデン』のスピンオフで、桃園める と一緒に作業を進める「作業支援×コミュニケーションアドベンチャー」。ポモドーロタイマー・ToDo・カレンダーを備え、音楽／環境音／時間帯／背景を組み替えて作業空間を整えられる。めるの表情・モーション・ボイスで作業に寄り添い、一部シナリオは ASMR 仕様。",
      console: {
        status: "発売中（2026-11-19）",
        os: ["Windows (Steam)"],
        monetization: "買い切り。価格は未発表",
        developer: "DESK GARDEN PROJECT",
        publisher: "DESK GARDEN PROJECT ／ 株式会社aNCHOR",
        region: "日本（日本語・英語・簡体字中国語に対応）",
        distribution: "ダウンロード（Steam）",
        stores: ["Steam"],
        features: [
          "『マブラヴ ガールズガーデン』の桃園める と一緒に作業できるスピンオフ。作業支援と会話を両立させる設計",
          "作業時間の累積で新しい会話とストーリーが解放され、一部は ASMR 仕様のシナリオになる",
          "ポモドーロタイマー（作業・休憩時間と繰り返し回数を設定可能）・ToDo・カレンダーを搭載",
          "音楽・環境音・時間帯・背景を自由に組み合わせて作業空間をカスタマイズできる",
          "2026-10-22 から体験版を配信し、2026-11-19 に製品版を発売。1 人プレイ専用"
        ],
        synopsis: "プレイヤーが作業を始めると、桃園めるも隣で作業を始める。表情・モーション・ボイスで作業に寄り添い、一緒に過ごした時間に応じて新しい会話や物語が解放されていく日常的なコミュニケーションアドベンチャー。",
        ipSource: "『マブラヴ ガールズガーデン』（aNCHOR／アージュ系の『マブラヴ』世界観を基にしたスマホ・PC 向け RPG）のスピンオフ",
        series: "『マブラヴ』シリーズの派生ブランドとなる『マブラヴ ガールズガーデン』初のスピンオフタイトル",
        cast: "桃園める（担当声優は本記事では明示なし）"
      },
      news: [
        { source: "ファミ通.com（2026-11-19 発売：桃園めると進める作業支援コミュニケーションゲーム・特典情報）", url: "https://www.famitsu.com/article/202611/94489" },
        { source: "AppBank（2026-11-19 発売：Steam・DMM GAMES・DLsite で 10％OFF セール）", url: "https://www.appbank.net/2026/11/19/game/3171187.php" },
        { source: "ファミ通.com（発売日 2026-11-19 決定・体験版配信・ゲーム内容）", url: "https://www.famitsu.com/article/202610/91810" },
        { source: "Steam ストアページ（開発元・販売元・対応言語・体験版）", url: "https://store.steampowered.com/app/5005700/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・体験版）", platform: "Steam", url: "https://store.steampowered.com/app/5005700/" },
        { label: "ファミ通.com 記事（ゲーム画面とシステム紹介）", platform: "媒体", url: "https://www.famitsu.com/article/202610/91810" }
      ],
      hype: {
        score: 38,
        signals: [
          "『マブラヴ』ブランドの派生作だが、ジャンルは作業支援アプリ寄りで既存ファン以外への訴求は限定的",
          "同週に『義妹生活』『ちるキャン△』など同系統の作業用タイトルが重なり、Steam 上で直接比較される",
          "体験版を先行配信してウィッシュリストを集める段階で、価格は未発表",
          "Famitsu 期待榜などの国内指標には登場しない規模のタイトル"
        ]
      },
      tags: ["主机", "PC", "作業用ADV", "マブラヴ", "aNCHOR", "Steam"]
    },
    {
      id: "gozen-niji-no-koukanshu",
      company: "Poppin Games Japan",
      companyJp: "ポッピンゲームズジャパン株式会社（共同：株式会社Tokyo hammock）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-22（App Store／Google Play にて配信開始）",
      capturedAt: "2026-10-23",
      title: { jp: "午前2時の交換手", cn: "午前2時の交換手（凌晨2点的接线员・官方未公布简中译名）", en: "午前2時の交換手" },
      genre: "ホラーミステリー（テキストアドベンチャー／推理）",
      platforms: ["iOS", "Android"],
      release: "2026-10-22（App Store／Google Play。600 円の買い切り）",
      releasePrecision: "已发售",
      summary: "Tokyo hammock 与 ポッピンゲームズジャパン 共同推出的买断制恐怖推理游戏，2026-10-22 在 App Store／Google Play 以 600 日元上线，支持日语与英语。玩家扮演深夜的电话接线员，接听一通通来历不明的来电：把发话者口中的说辞、交换机上的线路信息与局内留存的记录三方对照，找出彼此矛盾之处。提问与局内查证共用有限的行动次数，必须决定是继续追问对方、还是去翻查记录，最后插上插头确定接通的线路。接通结果会写进交接记录，并影响之后几晚的通话，故事共 5 夜、35 通电话。通话内容全部以文字呈现，静音也能推进，并备有文字放大与降低画面效果的辅助设置。",
      highlight: "【2026-10-22 配信開始・600 円買い切り】Tokyo hammock が ポッピンゲームズジャパン との共同で、夜間の電話交換手となって通話の矛盾を突くホラーミステリー『午前2時の交換手』を iOS／Android で配信開始した。　推理の手掛かりは、受話器越しの言葉・回線情報・局内に残された記録の 3 つ。質問と局内調査は合計の回数が限られ、どこに使うかで結論が変わる。接続の判断は引継ぎ記録として残り、後の夜の通話内容に影響する。全 5 夜・35 通で、テキスト進行のため音声を切った状態でも遊べる。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "買い切り 600 円（App Store／Google Play とも同価格。追加課金・アプリ内課金はなし）",
        preReg: { open: false, since: "—", reward: "事前登録なし（すでに配信開始済み）" },
        developer: "株式会社Tokyo hammock",
        publisher: "ポッピンゲームズジャパン株式会社（株式会社Tokyo hammock との共同配信）",
        region: "日本（日本語・英語の 2 言語対応）",
        distribution: "App Store／Google Play（iOS・Android）。買い切り 600 円で、パッケージ版・PC 版はなし",
        payment: [],
        ipSource: "オリジナル IP（Tokyo hammock の自社企画。既存 IP のライセンスではない）",
        series: "Tokyo hammock の第 2 弾。同社の第 1 弾は Android 向けハクスラ『Gravemark』（2026-10-15 日本先行配信／10-19 全世界配信）",
        features: [
          "プレイヤーは夜間の電話交換手。次々に届く通話に応対し、発信者の話・回線情報・局内記録を照合して、誰からの電話でどこに繋がるのかを判断する",
          "質問と局内調査は共通の回数制限のもとで行う。相手の話をさらに聞くか、局内の記録を確かめるか——何を確かめるかの選択そのものが推理になる",
          "最後にプラグを挿して接続を確定する。その判断は引継ぎとして残り、後の通話の内容と結末に影響する",
          "物語は 5 夜・35 通の通話で構成。夜を重ねながら言葉と証拠を読み解いていく",
          "通話内容はテキストで確認でき、音声をミュートしても進行可能。文字サイズ・音量・画面効果を軽減する設定も用意"
        ],
        synopsis: "深夜 2 時、交換手の席に鳴り続ける電話。受話器の向こうの言葉と、回線情報、局内に残された記録——3 つを突き合わせると、少しずつ食い違いが見えてくる。限られた回数の質問と調査で相手の正体と接続先を見極め、プラグを挿す。その判断は記録として残り、次の夜の通話を変えていく。",
        cast: "公式発表なし"
      },
      news: [
        { source: "AppBank（配信開始・価格・ゲーム内容・対応 OS）", url: "https://www.appbank.net/2026/10/23/game/3141337.php" },
        { source: "App Store ストアページ（価格・対応言語・スクリーンショット）", url: "https://apps.apple.com/jp/app/%E5%8D%88%E5%89%8D2%E6%99%82%E3%81%AE%E4%BA%A4%E6%8F%9B%E6%89%8B/id6823498008" },
        { source: "Google Play ストアページ（配信状況・対応端末）", url: "https://play.google.com/store/apps/details?id=jp.tokyohammock.nightoperator" }
      ],
      videos: [
        { label: "App Store ストアページ（プレビュー映像・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/%E5%8D%88%E5%89%8D2%E6%99%82%E3%81%AE%E4%BA%A4%E6%8F%9B%E6%89%8B/id6823498008" },
        { label: "Google Play ストアページ（紹介映像）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.tokyohammock.nightoperator" }
      ],
      hype: {
        score: 17,
        signals: [
          "配信開始当日の報道は AppBank 1 本が中心で、事前登録や大型広告を伴わない小規模ローンチ",
          "600 円の買い切りで課金導線を持たない設計。国内のスマホ向けとしては異例の「読み物寄り」の構成",
          "開発の Tokyo hammock は 10-15 に『Gravemark』を出したばかりで、2 作品を 1 週間で連続リリースした形",
          "Famitsu 期待榜・ストアランキング指標は本稿時点で未形成"
        ]
      },
      tags: ["新作", "手游", "ホラーミステリー", "推理ADV", "買い切り", "Tokyo hammock"]
    },
    {
      id: "tsumimi-jikan",
      company: "灯白社",
      companyJp: "株式会社灯白社",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-22（Steam にて発売）",
      capturedAt: "2026-10-23",
      title: { jp: "つみみじかん 狂オシイホド愛シテル", cn: "我推的祭品（TSUMIMI TIME）", en: "Red Chat Ritual – TSUMIMI TIME" },
      genre: "配信介入×調査推理サイコホラーADV",
      platforms: ["PC (Steam)"],
      release: "2026-10-22（Steam。日本標準価格 1,980 円）",
      releasePrecision: "已发售",
      summary: "株式会社灯白社的首款原创 PC 游戏，2026-10-22 在 Steam 发售，日本标准价 1,980 日元，支持日・英・简繁中文。玩家不是直接潜入险境，而是以「观众」身份介入前偶像主播「つみみ」的直播：白天从直播画面里的细微违和感出发，通过虚构的社交平台、粉丝论坛与地图情报搜集线索，整理进调查档案；夜里用打赏、留言、送礼物去左右直播走向，主播次日的心理状态与行动会随之改变。全篇以 14 天为一个循环，白天查得越准，夜里能撬动的分支越多，最终通向多个结局。角色设计为 緜／wata，主题曲由 神楽めあ 演唱、きくお 作词作曲。",
      highlight: "【2026-10-22 Steam 発売・1,980 円】灯白社の初オリジナル PC タイトル『つみみじかん 狂オシイホド愛シテル』が Steam で発売された。ウィッシュリストは 20 万件を突破し、主題歌 MV は 300 万回再生を超えている。　プレイヤーは前アイドル・つみみ の配信を外から眺める「視聴者」で、昼は配信中の違和感から SNS・ファンフォーラム・地図情報をたどって調査ファイルを作り、夜は投げ銭・コメント・ギフトで配信そのものに介入する。介入の仕方で翌日の配信内容と心理状態が変わり、14 日周期の物語が複数の結末へ分岐する。キャラクターデザインは 緜／wata、主題歌は 神楽めあ が歌唱し きくお が作詞作曲を担当。",
      console: {
        status: "2026-10-22 発売（Steam）",
        os: ["Windows (Steam)"],
        monetization: "買い切り 1,980 円（日本標準価格。地域別価格は発売前に調整中と告知されていた）",
        developer: "株式会社灯白社",
        publisher: "株式会社灯白社（中国語圏は CIRCLE LINE GAMES が販売）",
        region: "日本（日本語・英語・簡体字中国語・繁体字中国語の 4 言語）",
        distribution: "ダウンロード（Steam）",
        stores: ["Steam"],
        features: [
          "昼と夜で遊びが切り替わる 14 日周期。昼は配信中の違和感を起点に、SNS・ファンフォーラム・地図情報をたどって調査ファイルを組み立てる",
          "夜は投げ銭・コメント・ギフトで配信に直接介入する。渡したギフトの種類で配信主の反応が変わり、翌日の心理状態と行動に波及する",
          "集めた情報は失踪事件のファイルへ接続し、断片が噛み合った瞬間に事件の輪郭が変わる。結末は複数用意されている",
          "キャラクターデザインは 緜／wata、主題歌は 神楽めあ が歌唱し きくお が作詞作曲。音楽単体でも国内外で再生数を伸ばしている",
          "1 人プレイ専用。日本語・英語・簡体字中国語・繁体字中国語の 4 言語に対応"
        ],
        synopsis: "元アイドルのつみみ が、相棒だった ましろ の失踪を追って廃村からの配信を始める。プレイヤーはその配信を眺める 1 人の視聴者にすぎない。けれどコメントを送り、ギフトを贈り、気になったことを尋ねれば、配信の空気は少しずつ変わる。14 日間の配信を追いながら、画面の向こうの「何かがおかしい」を拾い集めていく。",
        ipSource: "オリジナル IP（権利表記は「Ⓒ灯白社 / つみみじかん製作委員会」）。既存 IP のライセンスではない",
        series: "灯白社の初オリジナルゲーム。同社はこれまで『Identity V』や『STEINS;GATE』の企画展など、版権各社との共創・プロモーションを主軸にしてきた",
        cast: "公式発表なし（配信主・つみみ の声優は一次源で未確認）"
      },
      news: [
        { source: "Steam コミュニティ告知（発売日・日本標準価格 1,980 円・デモ配信）", url: "https://steamcommunity.com/games/4413070/announcements/detail/685264724715111323" },
        { source: "Steam ストアページ（対応言語・開発元・スクリーンショット）", url: "https://store.steampowered.com/app/4413070/" },
        { source: "PR TIMES（灯白社の公式リリース：製品概要・権利表記・公式 X）", url: "https://prtimes.jp/main/html/rd/p/000000099.000074558.html" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・ゲーム画面）", platform: "Steam", url: "https://store.steampowered.com/app/4413070/" },
        { label: "PR TIMES 公式リリース（主題歌・実機映像の案内）", platform: "媒体", url: "https://prtimes.jp/main/html/rd/p/000000099.000074558.html" }
      ],
      hype: {
        score: 41,
        signals: [
          "Steam ウィッシュリストは 7 月末時点で 10 万件、発売直前には 20 万件を突破。主題歌 MV は 300 万回再生を超え、音楽面からも注目を集めた",
          "きくお 作詞作曲・神楽めあ 歌唱の主題歌が単体で広がり、ボカロ版が動画サイトで再生数を伸ばすなど、ゲーム外の入口を持つ",
          "配信文化を題材にした「視聴者側からの介入」という設定が国内のホラー ADV 文脈で差別化になっており、灯白社の初オリジナル作として報道された",
          "Famitsu 期待榜の上位には入らない小規模タイトルで、売上指標は本稿時点で未公開"
        ]
      },
      tags: ["新作", "PC", "サイコホラー", "ADV", "配信者", "灯白社", "Steam"]
    },
    {
      id: "life-is-a-dungeon",
      company: "シンソフィア",
      companyJp: "株式会社シンソフィア",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-27（Steam にて発売）",
      capturedAt: "2026-10-27",
      title: {
        jp: "Life Is a Dungeon: Lean into It.",
        cn: "Life Is a Dungeon: Lean into It.（原名，暂无官方简中名）",
        en: "Life Is a Dungeon: Lean into It."
      },
      genre: "ダンジョン探索ローグライトRPG（マウス操作・4人の「性分」切替）",
      platforms: ["PC (Steam)", "macOS (Steam)"],
      release: "2026-10-27（Steam。日本標準価格 1,592 円、発売から 1 週間は 20%OFF の 1,273 円）",
      releasePrecision: "已发售",
      summary: "シンソフィアが国内販売を担い、匿名クリエイター集団 Anonymous Works が開発したダンジョン探索型ローグライト RPG。2026-10-27 に Steam で Windows／macOS 向けに発売され、日本標準価格は 1,592 円、発売から 1 週間は 20%OFF の 1,273 円。最大の特徴は、ハンター・ファイター・ブラックスミス・メイジの 4 人が持つ「性分」が次のフロアへ進む条件そのものを書き換える点で、ハンターは宝箱の全回収、ファイターは敵の全滅、ブラックスミスは鉱石と武具の回収、メイジは自然素材の採集が条件になる。装備固有のスキルと探索中のランダムスキルを組んでビルドを作り、持ち帰った装備を強化して再挑戦する。操作はマウスのみで、冒険者は自動で進む。体験版のフィードバックと 8,000 件超の Steam ウィッシュリストが正式版の調整に反映された。",
      highlight: "【2026-10-27 Steam 発売・1,592 円】シンソフィアが国内販売を担う探索ローグライト『Life Is a Dungeon: Lean into It.』が Steam（Windows／macOS）で発売された。発売から 1 週間は 20%OFF の 1,273 円。　4 人の冒険者は「性分」ごとに次のフロアへ進む条件が変わり（ハンターは宝箱の全回収、ファイターは敵の全滅、ブラックスミスは鉱石と武具の回収、メイジは自然素材の採集）、同じダンジョンが 4 通りに化ける。装備固有スキルと探索中のランダムスキルを組み合わせてビルドを組み、持ち帰った装備を強化して再挑戦するループ。マウスだけで操作でき、冒険者は自動で歩く。体験版のフィードバックと 8,000 件超のウィッシュリストをもとに調整された。",
      console: {
        status: "2026-10-27 発売（Steam）",
        os: ["Windows (Steam)", "macOS (Steam)"],
        monetization: "買い切り 1,592 円（税込）。発売から 1 週間は 20%OFF の 1,273 円",
        developer: "Anonymous Works",
        publisher: "株式会社シンソフィア（syn Sophia, Inc.）",
        region: "日本（日本語・英語・簡体字中国語・繁体字中国語・韓国語・フランス語・ドイツ語・スペイン語・イタリア語・ポルトガル語の 10 言語）",
        distribution: "ダウンロード（Steam）",
        stores: ["Steam"],
        features: [
          "4 人の冒険者の「性分」がフロアの進行条件を書き換える。ハンターは宝箱の全回収、ファイターは敵の全滅、ブラックスミスは鉱石と武具、メイジは自然素材の採集が次階への条件になる",
          "装備に紐づく固定スキルと、探索中にランダムで手に入るスキルを組み合わせてビルドを構築する。デメリット込みの取捨選択がそのまま攻略の個性になる",
          "マウスだけで完結する操作系。冒険者は自動で歩き、プレイヤーは進路の選択と行動の采配に集中する",
          "持ち帰った装備を強化して再挑戦するローグライトループ。体験版（1 セーブ 5 時間・進行引き継ぎ可）のフィードバックが正式版に反映された"
        ],
        synopsis: "王都を追われた 4 人の冒険者が、無常の地と呼ばれる荒れた地方へ足を踏み入れる。それぞれの「性分」が、次の階へ進む条件を決めてしまう。同じダンジョンなのに、誰を連れていくかで攻略の形が変わる。装備とスキルを組み替えながら、彼らはさらに深く潜っていく。",
        ipSource: "オリジナル IP（権利表記は「© syn Sophia, Inc.」）。既存 IP のライセンスではない",
        series: "シンソフィアは『プリティーシリーズ』など国内向けタイトルで知られるが、本作は海外スタジオ開発作の国内パブリッシングという位置づけ",
        cast: "公式発表なし（キャラクター個別の声優起用は告知されていない）"
      },
      news: [
        { source: "gamebiz（シンソフィアの国内販売・価格 1,592 円・対応 OS）", url: "https://gamebiz.jp/news/434632" },
        { source: "Games Press 公式プレスリリース（発売日時・価格・Steam URL・トレーラー）", url: "https://www.gamespress.com/en-GB/Life-Is-a-Dungeon-Lean-into-It-launches-on-Steam-26-October-One-week-l" },
        { source: "Steam ストアページ（対応言語・開発元・スクリーンショット）", url: "https://store.steampowered.com/app/5062910/" }
      ],
      videos: [
        { label: "公式ゲームプレイトレーラー（プレスリリースに記載）", platform: "YouTube", url: "https://www.youtube.com/watch?v=EmsSMfRKSJs" },
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/5062910/" }
      ],
      hype: {
        score: 34,
        signals: [
          "Steam ウィッシュリストが 8,000 件を超え、体験版（1 セーブ 5 時間・進行引き継ぎ可）の手応えが正式版の調整に反映されたと発表されている",
          "国内ではゲームメディア各社が発売当日に一斉報道。海外は Games Press と RPG 系まとめサイトが発売週リストで扱った",
          "「性分」でフロア条件が変わる設計がローグライト文脈での差別化として各記事で言及されている",
          "Famitsu 期待榜には登場しておらず、販売本数・同時接続などの指標は本稿時点で未公開"
        ]
      },
      tags: ["新作", "PC", "ローグライト", "ダンジョンRPG", "シンソフィア", "Steam"]
    },
    {
      id: "hitoriasobi",
      company: "ドリコム",
      companyJp: "株式会社ドリコム",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-10-27（パブリッシング発表）",
      capturedAt: "2026-10-27",
      title: {
        jp: "ひとりあそび",
        cn: "独自游戏（ひとりあそび）",
        en: "Hitoriasobi"
      },
      genre: "デッキ構築型ローグライク×3Dボードゲーム",
      platforms: ["PC (Steam)"],
      release: "発売時期未定（Steam ストアページ公開済み）",
      releasePrecision: "未定",
      summary: "ドリコムがインディー向けレーベル DRECOM CREATORS STUDIO で国内パブリッシングを担当することが 2026-10-27 に発表された、Plameta Keeper 開発のデッキ構築型ローグライク×3D ボードゲーム。5×6 マスの盤面でおもちゃを動かし、相手の王様を倒す。おもちゃごとに移動範囲・パラメーター・スキルが異なり、強いおもちゃほど配置と行動のコストが高いため、通貨「おはじき」の管理が要になる。絵本のマップを進みながらおもちゃを集めてデッキを組み替え、次々に現れる敵に挑む。100 種類以上のおもちゃが登場し、進行ルートはプレイヤーが選ぶ。主人公リナち役に相良茉優、ポコ役に保住有哉を迎えたフルボイス。対応は Steam で、発売時期と価格は未発表。",
      highlight: "【2026-10-27 パブリッシング発表】ドリコムのインディーレーベル DRECOM CREATORS STUDIO が、Plameta Keeper 開発の『ひとりあそび』の国内パブリッシングを発表した。対応は Steam、発売時期と価格は未定。　5×6 マスの盤面でおもちゃを動かし、相手の王様を倒すデッキ構築型ローグライク×3D ボードゲーム。通貨「おはじき」を払って駒を動かし、強いおもちゃほど配置と行動のコストが重くなる。絵本のマップを進みながらおもちゃを集めてデッキを組み替える。主人公リナち役に相良茉優、ポコ役に保住有哉を迎えたフルボイスで、かわいらしい画面の奥に不穏な物語を潜ませている。",
      console: {
        status: "発売時期未定（Steam）",
        os: ["Windows (Steam)"],
        monetization: "未発表",
        developer: "Plameta Keeper",
        publisher: "株式会社ドリコム（DRECOM CREATORS STUDIO）",
        region: "日本（日本語・英語・簡体字中国語・繁体字中国語・韓国語の 5 言語。フルボイスは日本語のみ）",
        distribution: "ダウンロード（Steam）",
        stores: ["Steam"],
        features: [
          "5×6 マスの盤面で戦うデッキ構築型ローグライクと 3D ボードゲームの融合。おもちゃを動かして相手の王様を倒す",
          "通貨「おはじき」を消費して駒を動かす設計。強いおもちゃほど配置と行動のコストが高く、盤面の組み立てが勝敗を分ける",
          "絵本のマップを進みながらおもちゃを集め、自分だけのデッキを組む。100 種類以上の玩具が登場し、移動範囲・数値・スキルがそれぞれ異なる",
          "ストーリーは全編フルボイス。リナち役を相良茉優、ポコ役を保住有哉が担当する",
          "進行ルートはプレイヤーが選ぶ。どの道を進むかで出会う敵と手に入るおもちゃが変わる"
        ],
        synopsis: "たくさんのステキなものに囲まれて暮らす女の子・リナちは、大切な友だちのポコに誘われて、ある「ゲーム」を始める。ポコの言葉はところどころ伏せられていて、遊びの目的は最後まで明かされない。かわいらしい絵本のような盤面の裏側で、物語は静かに不穏さを増していく。",
        ipSource: "オリジナル IP（権利表記は「© Plameta Keeper」）。既存 IP のライセンスではない",
        series: "DRECOM CREATORS STUDIO のパブリッシングタイトル。ドリコムは同レーベルで国内外のインディー開発作を継続的に展開している",
        cast: "リナち：相良茉優／ポコ：保住有哉（公式発表）"
      },
      news: [
        { source: "gamebiz（ドリコムのパブリッシング発表・Steam 配信予定）", url: "https://gamebiz.jp/news/434633" },
        { source: "AppBank（キャスト・盤面ルール・ティザームービー）", url: "https://www.appbank.net/2026/10/27/game/3145083.php" },
        { source: "PR TIMES（ドリコム公式リリース）", url: "https://prtimes.jp/main/html/rd/p/000000638.000080650.html" },
        { source: "Steam ストアページ（対応言語・開発元・スクリーンショット）", url: "https://store.steampowered.com/app/4478910/" }
      ],
      videos: [
        { label: "Steam ストアページ（2nd ティザームービー・ゲーム画面）", platform: "Steam", url: "https://store.steampowered.com/app/4478910/" },
        { label: "PR TIMES 公式リリース（DRECOM CREATORS STUDIO の発表）", platform: "媒体", url: "https://prtimes.jp/main/html/rd/p/000000638.000080650.html" }
      ],
      hype: {
        score: 29,
        signals: [
          "Steam ストアページが公開され、2nd ティザームービーが国内メディア各社に掲載された",
          "相良茉優・保住有哉のフルボイス起用が国内記事の見出しになっており、声優ファンへの訴求がある",
          "ドリコムのインディーパブリッシングレーベル案件として業界メディア（gamebiz）が扱った",
          "発売時期・価格が未発表で、事前登録や期待度の指標は現時点で存在しない"
        ]
      },
      tags: ["新作", "PC", "デッキ構築", "ローグライク", "ボードゲーム", "ドリコム", "Steam"]
    },
    {
      id: "gundam-battle-operation-3",
      company: "Bandai Namco Entertainment（開発：Bandai Namco Forge Digitals）",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-28（ガンダムゲーム 40 周年記念配信で発表）",
      capturedAt: "2026-10-29",
      title: { jp: "機動戦士ガンダム バトルオペレーション3", cn: "机动战士高达 战斗行动3", en: "Mobile Suit Gundam: Battle Operation 3" },
      genre: "チーム対戦アクション（基本プレイ無料・最大 6vs6）",
      platforms: ["PlayStation 5", "PC (Steam)"],
      release: "未定（配信日は未発表。先行ネットワークテストは 2026-11-20／11-22）",
      releasePrecision: "未定",
      summary: "万代南梦宫在 2026-10-28 的「高达游戏 40 周年纪念直播」中正式发表《战斗行动3》，是 2012 年起步、2018 年起由《战斗行动2》长期运营的系列正统续作。平台限定 PS5 与 PC(Steam)，首发即支持跨平台联机，对应日／英／韩／简繁中五种语言。沿用系列「MS＋步兵」的混合战斗：可下机安放基地炸弹、呼叫支援火力、徒步争夺据点，战间则回到社交中枢「Base Camp」。新增每台机体专属的「SP 技能」与简化连段操作的「Battle Assist」，UI 全面重做。首发收录宇宙世纪（初代／第08MS小队／0083）与《高达 SEED》，服务首年内再追加 2–3 部非 UC 作品。基本游玩免费，配信日未定；开发为 Bandai Namco Forge Digitals，引擎改用 Unreal Engine。",
      highlight: "【2026-10-28 ガンダムゲーム40周年記念配信で発表】バンダイナムコエンターテインメントが『機動戦士ガンダム バトルオペレーション3』を正式発表した。PS5／PC(Steam) の 2 機種で、シリーズ初の PS5・Steam クロスプレイに対応する。基本プレイ無料、配信日は未定。11-20 と 11-22 に国内の『バトオペ2』プレイヤー限定で先行ネットワークテストを実施し、申込は 10-29 から前作の作内告知で受け付ける（11-08 まで）。　開発は Bandai Namco Forge Digitals、エンジンは Unreal Engine に刷新。全機体固有の「SP スキル」と、複雑な操作を補助する「Battle Assist」を新搭載し UI も一新する。発売時の参戦作は宇宙世紀（初代／第08MS小隊／0083）と『SEED』で、サービス初年度に非 UC 作品を 2〜3 作追加する計画。前作とは同時運用せず、機体資産の引き継ぎも行わない方針。",
      news: [
        { source: "Anime News Network（バンダイナムコ公式プレスリリース転載）", url: "https://www.animenewsnetwork.com/press-release/2026-10-28/bandai-namco-reveals-mobile-suit-gundam-battle-operation-3-during-gundam-games-40th-anniversary-/.243293" },
        { source: "Gematsu（対応機種・対応言語・ネットワークテストの日程）", url: "https://www.gematsu.com/2026/10/mobile-suit-gundam-battle-operation-3-announced-for-ps5-pc" },
        { source: "公式サイト（バトルオペレーション3／英語版）", url: "https://bobobo-sp.ggame.jp/en/" },
        { source: "Inven Global（SP スキル・Battle Assist・参戦作の解説）", url: "https://www.invenglobal.com/articles/27832/mobile-suit-gundam-battle-operation-3-announced-supports-ps5-and-steam-cross-play" }
      ],
      videos: [
        { label: "アナウンストレーラー（公式）", platform: "YouTube", url: "https://youtu.be/Gu1qWj6gYks" },
        { label: "ガンダムゲーム40周年記念配信 特設（公式・アーカイブ）", platform: "官方站", url: "https://bnent.jp/ggame40thlive_en/" }
      ],
      hype: {
        score: 79,
        signals: [
          "ガンダムゲーム 40 周年という節目の単独配信で発表され、同配信の目玉として扱われた",
          "シリーズ初の PS5・Steam クロスプレイと Unreal Engine への刷新で、英語圏・韓国語圏・中国語圏の媒体が一斉に報じた",
          "前作『バトオペ2』は 2018 年から 8 年以上の長期運営で、続編への移行が明言されたことで既存プレイヤーの関心が直接向く",
          "配信日・価格・課金体系が未発表で、Famitsu 期待榜にもまだ登場していない"
        ]
      },
      tags: ["新作発表", "アクション", "ガンダム", "バンダイナムコ", "クロスプレイ", "基本無料", "PS5", "Steam"]
    },
    {
      id: "charisma-de-murder-mystery",
      company: "株式会社オルトプラス（企画・開発・運営）",
      companyJp: "株式会社オルトプラス（東京都豊島区）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-10-28（配信時期を 2027 年春へ変更）",
      capturedAt: "2026-10-29",
      title: { jp: "カリスマダミス CHARISMA de MURDER MYSTERY", cn: "Charisma de MURDER MYSTERY（官方未公布简中译名）", en: "Charisma de MURDER MYSTERY" },
      genre: "超能力推理アドベンチャー（マーダーミステリー型）",
      platforms: ["iOS", "Android"],
      release: "2027年春（当初は 2026 年内予定）",
      releasePrecision: "時期",
      summary: "オルトプラス以 EVIL LINE RECORDS（KING RECORDS）与 Dazed 共同推进的 2D 角色企划《超人的シェアハウスストーリー『カリスマ』》为原作开发的首款手游。7 名同居人各自背负「性／反発／服従／正邪／秩序／内罰／自愛」之一，在新舞台「New Charisma House」挑战谋杀之谜（剧本杀）。玩法为超能力推理 ADV：拼合资料与痕迹破解超能力事件的谜团，玩家的推理会让故事分支，可推翻既定结局抵达隐藏真相。2026-03-28 的 AnimeJapan 2026「カリスマ」舞台首次发表，原定 2026 年内配信；2026-10-28 オルトプラス以「扩充游戏内容、提升画面与演出品质」为由，将配信时期改为 2027 年春。事前登录尚未开始，课金形态亦未公布。",
      highlight: "【2026-10-28 配信時期を 2027 年春へ変更】オルトプラスホールディングスが『カリスマダミス CHARISMA de MURDER MYSTERY』のリリース時期を 2026 年内から 2027 年春に変更すると適時開示した。理由はゲーム内コンテンツの拡充とグラフィック・演出の品質向上で、業績への影響は精査中としている。　2026-03-28 の AnimeJapan 2026「カリスマ」ステージで発表された同 IP 初のゲーム化作品。7 人のカリスマが「New Charisma House」でマーダーミステリーに挑む超能力推理アドベンチャーで、資料と痕跡をつなぎ合わせて事件の謎を暴き、プレイヤーの推理で物語が分岐する。事前登録はまだ開始していない。",
      mobile: {
        status: "配信予定（2027 年春）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: { open: false, since: "", reward: "事前登録は未実施（2026-10-29 時点）。開始時期・達成報酬とも未発表" },
        developer: "株式会社オルトプラス",
        publisher: "株式会社オルトプラス（オルトプラスホールディングス傘下）",
        region: "日本",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "EVIL LINE RECORDS（KING RECORDS）と Dazed が手がける 2D キャラクターコンテンツ「超人的シェアハウスストーリー『カリスマ』」のゲーム化許諾作品",
        series: "カリスマは 2021 年始動の音楽原作キャラクターラッププロジェクト。楽曲・YouTube ドラマ・舞台・漫画へ展開し、TV アニメ『カリスマ』が 2027 年 1 月から TBS 系で放送予定。ゲーム化は本作が初",
        features: [
          "7 人のカリスマが新たな舞台「New Charisma House」でマーダーミステリー（殺人事件の謎解き）に挑む",
          "ジャンルは超能力推理アドベンチャー。資料や痕跡をつなぎ合わせて超能力事件の謎を暴く",
          "プレイヤーの推理で物語が分岐し、決められた結末を覆して隠された真実に到達する設計",
          "キャラクターは「性」「反発」「服従」「正邪」「秩序」「内罰」「自愛」という 7 つのカリスマ属性をそれぞれ持つ",
          "原作は楽曲と YouTube ドラマを軸に展開する企画で、TV アニメが 2027 年 1 月から放送予定"
        ],
        synopsis: "「カリスマハウス」で共同生活を送りながら、それぞれのカリスマ性と向き合う 7 人。本作では彼らが「New Charisma House」を舞台に殺人事件の謎解きへ挑む。プレイヤーは超能力事件の資料と痕跡を突き合わせて推理し、用意された結末を覆す真相にたどり着く。",
        cast: "公式発表なし（TV アニメ『カリスマ』は原作キャストが続投するが、本作の出演情報は未公開）"
      },
      news: [
        { source: "gamebiz（リリース時期を 2027 年春へ変更・延期理由）", url: "https://gamebiz.jp/news/434734" },
        { source: "PR TIMES（オルトプラス公式リリース：ゲーム化許諾と当初の 2026 年内リリース予定）", url: "https://prtimes.jp/main/html/rd/p/000000322.000053906.html" },
        { source: "ゲームウィズ（ゲーム概要・ジャンル・7 人のカリスマ属性）", url: "https://gamewith.jp/gamedb/16390/articles/55778" },
        { source: "オルトプラス IR（リリース時期変更に関する適時開示）", url: "https://www.altplus.co.jp/ir/ir-news" }
      ],
      videos: [
        { label: "公式 X（@charisma__house／シリーズ公式アカウント）", platform: "X", url: "https://x.com/charisma__house" },
        { label: "ゲームウィズ（ゲーム概要と発表情報のまとめ）", platform: "媒体", url: "https://gamewith.jp/gamedb/16390/articles/55778" }
      ],
      hype: {
        score: 36,
        signals: [
          "原作『カリスマ』は楽曲・舞台・漫画・アニメへ展開する国内 2D キャラクターコンテンツで、TV アニメが 2027 年 1 月に TBS 系で放送予定",
          "オルトプラスにとっては自社開発の大型国内 IP タイトルで、リリース時期変更を適時開示する規模の案件として扱われている",
          "事前登録が未開始で、PV 以外のゲーム画面・課金形態が公開されておらず、数値シグナルは存在しない",
          "Famitsu 期待榜には未登場"
        ]
      },
      tags: ["手游", "推理ADV", "マーダーミステリー", "IP改编", "オルトプラス", "カリスマ"]
    },
    {
      id: "bakudo",
      company: "集英社ゲームズ（発売）／SAYIL Games（開発）",
      companyJp: "株式会社集英社ゲームズ",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-28（Indie World で Switch 2 版と 2027 年発売を発表）",
      capturedAt: "2026-10-29",
      title: { jp: "BAKUDO", cn: "BAKUDO（官方未公布简中译名）", en: "BAKUDO" },
      genre: "ボールスポーツ×ボスラッシュアクション",
      platforms: ["Nintendo Switch 2", "PC (Steam)"],
      release: "2027年（時期未定）",
      releasePrecision: "年",
      summary: "集英社ゲームズ发行、SAYIL Games（2022 年末由五名大学同学创立）开发的首款作品。舞台是只为「Coreball」这项球技设立的菁英学园 Soliris Academy，主角 Yuria 为追寻失踪父亲的线索入学，却在入学考试中为救同伴违规而被取消资格；学园最强、位居「Stellar Eight」之首的 Aria 给她十天内击败八人的条件。玩法为投球手段各异的实时 Boss 战，观察对手动作、抓住破绽反击。单机一人，对应日／英／繁中／简中。2026-10-28 的 Indie World 2026.10.28 中确认新增 Nintendo Switch 2 版（原先只有 Steam），并明确 2027 年发售、同步放出学园生活新预告与三名主要角色设定。Steam 已有体验版。",
      highlight: "【2026-10-28 Indie World で Switch 2 版と 2027 年発売を発表】集英社ゲームズが、SAYIL Games 開発の『BAKUDO』について Nintendo Switch 2 版を追加すると発表し、Switch 2／Steam の 2027 年発売を明言した。学園生活を軸にした新トレーラーと、主人公 Yuria・相棒 Evie・Stellar Eight 首位 Aria の 3 名の設定が公開されている。　球技「Coreball」のボスラッシュアクションで、投球を軸にしたリアルタイム戦闘が中核。単独プレイ専用で、日本語・英語・繁体字中国語・簡体字中国語に対応する。Steam ではすでに体験版が配信中。",
      news: [
        { source: "Anime News Network（Indie World での Switch 2 版発表と 2027 年発売）", url: "https://animenewsnetwork.com/news/2026-10-28/bakudo-action-game-trailer-reveals-switch-2-version-2027-release/.243289" },
        { source: "Games Press（集英社ゲームズ公式プレスリリース：仕様・対応言語・開発元）", url: "https://www.gamespress.com/en-GB/BAKUDO-Confirms-Nintendo-Switch-2-Version-Coming-in-2027" },
        { source: "公式サイト（BAKUDO／集英社ゲームズ）", url: "https://shueisha-games.com/games/bakudo/" },
        { source: "Steam ストアページ（体験版・対応言語・開発元）", url: "https://store.steampowered.com/app/2275860/BAKUDO/" }
      ],
      videos: [
        { label: "新トレーラー（公式・学園生活編）", platform: "YouTube", url: "https://youtu.be/Avr0HfdpAfs" },
        { label: "公式サイト（BAKUDO／作品紹介）", platform: "官方站", url: "https://shueisha-games.com/games/bakudo/" }
      ],
      hype: {
        score: 48,
        signals: [
          "任天堂の Indie World 2026.10.28 で取り上げられ、Switch 2 という新ハードのローンチ期に名前が挙がった",
          "集英社のゲームパブリッシングブランドとして、書店・出版側の販路とプロモーション網が使える立場にある",
          "英語圏の専門メディア（Anime News Network・Final Weapon・GoNintendo）が同日に一斉報道した",
          "発売日・価格・レーティングが未発表で、Famitsu 期待榜にも未登場"
        ]
      },
      tags: ["アクション", "ボスラッシュ", "学園", "集英社ゲームズ", "Switch 2", "Steam", "Indie World"]
    },
    {
      id: "gochiusa-smartphone",
      company: "開発・発行元は未発表（原作：芳文社『まんがタイムきららMAX』）",
      companyJp: "株式会社芳文社（原作）／ゲームの開発・発行元は未発表",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-30",
      capturedAt: "2026-10-30",
      title: { jp: "ご注文はうさぎですか？（スマートフォンゲーム／タイトル未発表）", cn: "请问您今天要来点兔子吗？（手游，标题未公布）", en: "Is the Order a Rabbit? (smartphone game)" },
      genre: "未発表（日常系 4 コマ漫画原作のスマートフォンゲーム）",
      platforms: ["iOS", "Android"],
      release: "未発表",
      releasePrecision: "未発表",
      summary: "2026-10-30，芳文社《Manga Time Kirara MAX》连载、Koi 原作的日常系四格漫画《请问您今天要来点兔子吗？》宣布推出手游（iOS／Android），并同时开设游戏专用官方 X。随公告放出的主视觉中，主角智乃（香风智乃）与心爱（保登心爱）以 3D 模型形式登场，显示新作很可能采用 3D 表现。官方明确表示详情尚未发表，后续情报将在新设的官方 X 上陆续公布；开发方、发行方、上线时间、玩法品类与收费模式目前全部未公开。原作自 2011 年起在《Manga Time Kirara MAX》连载，2014 年电视动画化，此后推出 OVA 与剧场版动画，本次是该 IP 首次游戏化。",
      highlight: "【2026-10-30 初のスマートフォンゲーム化を発表】芳文社『まんがタイムきららMAX』連載の Koi 原作『ご注文はうさぎですか？』で、iOS／Android 向けスマートフォンゲームのリリースが発表され、同時にゲーム公式 X が開設された。公開されたビジュアルではチノ（香風智乃）とココア（保登心愛）が 3D モデルで描かれている。　開発元・発行元・配信時期・ジャンル・課金形態はいずれも未発表で、続報は新設の公式 X で順次公開される見込み。原作は 2011 年連載開始の日常系 4 コマで、2014 年の TV アニメ化を経て OVA・劇場アニメも制作されており、ゲーム化は今回が初となる。",
      mobile: {
        status: "配信予定（時期未発表）",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: { open: false, since: "事前登録は未開始（公式発表なし）", reward: "公式発表なし" },
        developer: "未発表",
        publisher: "未発表（原作は株式会社芳文社）",
        region: "日本（想定。配信地域は未発表）",
        distribution: "App Store / Google Play（予定。公式発表では iOS／Android 対応とのみ言及）",
        payment: [],
        ipSource: "芳文社『まんがタイムきららMAX』連載、Koi 作の 4 コマ漫画『ご注文はうさぎですか？』。2014 年に TV アニメ化され、以降 OVA・劇場アニメも制作された",
        series: "本作がシリーズ初のゲーム化。これまで家庭用・スマートフォン向けのゲーム作品はなく、アニメ・劇場版・グッズ展開が中心だった",
        features: [
          "iOS／Android 向けスマートフォンゲームとして発表。配信時期・ジャンル・課金形態はいずれも未発表",
          "発表ビジュアルではチノ（香風智乃）とココア（保登心愛）が 3D モデルで描かれ、3D 表現を用いる可能性が示唆される",
          "発表と同時にゲーム専用の公式 X が開設され、続報はそこから順次公開される予定",
          "原作は喫茶店ラビットハウスを舞台にした日常系 4 コマで、アニメ・劇場版で培ったキャラクター資産をそのまま持ち込む形"
        ],
        synopsis: "喫茶店ラビットハウスを舞台に、チノ・ココア・リゼ・千夜・シャロたちの日常を描く作品。ゲームの内容は未発表で、現時点では主人公たちの 3D モデルを配したビジュアルのみが公開されている。",
        cast: "公式発表なし",
        caution: "開発元・発行元・配信時期・ジャンル・課金形態はいずれも未発表。ゲーム公式 X は新設されたが、報道路上にハンドルの記載がないため当サイトでは推測で記載しない"
      },
      news: [
        { source: "ファミ通.com（スマートフォンゲーム化の発表とキービジュアル）", url: "https://www.famitsu.com/article/202610/92573" }
      ],
      videos: [
        { label: "ファミ通.com 報道記事（ゲーム化発表・キービジュアル）", platform: "媒体", url: "https://www.famitsu.com/article/202610/92573" }
      ],
      hype: {
        score: 52,
        signals: [
          "2011 年連載開始の原作を持ち、TV アニメ・OVA・劇場アニメと展開してきた長期 IP で、今回がシリーズ初のゲーム化にあたる",
          "発表と同時にゲーム専用の公式 X を開設し、続報の受け皿を先に用意した形",
          "キービジュアルで 3D モデルを提示し、家庭用機ではなくスマートフォン（iOS／Android）と明言している",
          "開発元・配信時期・ゲームジャンルが未発表で、数値シグナルは存在しない。Famitsu 期待榜にも未登場"
        ]
      },
      tags: ["手游", "新作発表", "IP改编", "日常系", "芳文社", "ごちうさ"]
    },
    {
      id: "chiisana-mori-gochisouya",
      company: "CTW Inc.",
      companyJp: "CTW株式会社（G123）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-30（G123 にて正式サービス開始）",
      capturedAt: "2026-10-30",
      title: { jp: "ちいさな森のごちそう屋", cn: "小小森林的宴客食堂（暂译，官方未公布简中译名）", en: "Chiisana Mori no Gochisouya" },
      genre: "経営シミュレーション（ブラウザ／キッチンカー経営・料理）",
      platforms: ["iOS", "Android", "PC（ブラウザ）"],
      release: "2026-10-30（G123 にて正式サービス開始）",
      releasePrecision: "日",
      summary: "CTW 在自家免下载平台 G123 上于 2026-10-30 正式开服的经营模拟新作。玩家扮演森林里的移动餐车老板，为来访的动物客人做菜、开发新食谱扩充菜单，逐步把小店经营起来。可以招募擅长料理的厨师与负责店务的员工；经营推进后会解锁烤肉区、花园等区域，可用家具与装饰自由布置店面，也能给员工换装。迷你游戏用于收集食材与道具，另有食谱、客人图鉴、旅行回忆等收集要素，以及种花等经营之外的玩法。基本游玩免费＋道具收费，智能手机、平板与 PC 浏览器均可直接开玩，无需下载与会员注册。",
      highlight: "【2026-10-30 G123 にて正式サービス開始】CTW が『ちいさな森のごちそう屋』の正式サービスを G123 で開始した。基本プレイ無料のアイテム課金制で、かわいい動物たちが暮らす森を舞台に、プレイヤーはキッチンカーのオーナーとして料理を振る舞いながら自分の店を育てる。　料理の提供とレシピ開発でメニューを増やし、シェフやスタッフを迎えて店を運営する。経営が進むとバーベキューエリアやガーデンが開放され、家具やデコレーションで店内を飾れる。ミニゲームで食材やアイテムを集めるほか、レシピ・客の情報・旅の思い出といったコレクション要素、花を育てるといった経営以外の遊びも用意されている。開始を記念した G123 公式 X のキャンペーンも同時に走っている。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android", "PC（ブラウザ）"],
        monetization: "基本プレイ無料（アイテム課金制）",
        preReg: { open: false, since: "事前登録の実施有無は未確認（一次源で確認できず）", reward: "公式発表なし" },
        developer: "CTW株式会社",
        publisher: "CTW株式会社（G123）",
        region: "日本（日本語版。G123 の他言語展開は未確認）",
        distribution: "ブラウザ配信（G123。ダウンロード・会員登録不要で、スマートフォン・タブレット・PC の Web ブラウザからプレイ）",
        payment: [],
        ipSource: "原作 IP の表記は確認できず、アニメ・漫画 IP の明示もない。G123 のオリジナル企画として扱う",
        series: "G123 は『灼眼のシャナ ブレイズエッジ』『サイマジック 魔法世界のバグ、科学で直します！』など、アニメ IP ものとオリジナル企画を並行して配信するブラウザゲーム基盤",
        features: [
          "キッチンカーを構える森を舞台に、訪れる動物たちへ料理を振る舞って店を育てる経営シミュレーション",
          "レシピを開発してメニューを増やし、料理自慢のシェフや店を支えるスタッフを仲間に迎えて運営する",
          "経営が進むとバーベキューエリアやガーデンが開放。家具やデコレーションで店内を飾り、スタッフの着せ替えも楽しめる",
          "ミニゲームで食材やアイテムを集めるほか、レシピ・客の情報・旅の思い出のコレクション、花育てなど経営以外の遊びも用意",
          "ダウンロード・会員登録不要のブラウザ配信で、スマートフォン・タブレット・PC の Web ブラウザからそのまま遊べる"
        ],
        synopsis: "かわいい動物たちが暮らす森が舞台。プレイヤーはキッチンカーのオーナーとして森を巡り、訪れる動物たちに料理を振る舞いながら、自分だけの店を育てていく。",
        cast: "公式発表なし",
        caution: "事前登録の実施有無と初出日（初報の日付）は一次源で確認できていない。正式サービス開始日のみ 4Gamer と G123 の作品ページで確認した"
      },
      news: [
        { source: "4Gamer.net（G123 での正式サービス開始と作品概要）", url: "https://www.4gamer.net/games/054/G105458/20261030022/" },
        { source: "G123 公式サイト（作品ページ）", url: "https://s.g123.jp/jdxugg9b" }
      ],
      videos: [
        { label: "G123 公式サイト内の作品ページ", platform: "官方站", url: "https://s.g123.jp/jdxugg9b" },
        { label: "G123 公式 X（@g123_jp／正式サービス開始記念キャンペーン）", platform: "X", url: "https://x.com/g123_jp" }
      ],
      hype: {
        score: 40,
        signals: [
          "G123 はダウンロード不要の HTML5 配信で、スマートフォン・PC のブラウザからそのまま遊べるため参入障壁が低い",
          "かわいい動物と料理・店舗経営という、IP 依存の少ないジャンルで、アニメ IP 中心の G123 既存ラインナップとは異なる層を狙う",
          "開始記念として G123 公式 X で Amazon ギフト券 1 万円分のキャンペーンを実施している",
          "配信開始と同時の告知で、事前登録の実施有無や事前の話題形成は確認できていない。Famitsu 期待榜にも未登場"
        ]
      },
      tags: ["手游", "経営シム", "ブラウザ配信", "G123", "CTW", "料理"]
    },
    {
      id: "yankee-survivor-heisei",
      company: "SEVEN NEXUS",
      companyJp: "SEVEN NEXUS株式会社（SEVENグループ）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-24（App Store／Google Play で配信開始）",
      capturedAt: "2026-11-25",
      title: { jp: "ヤンキーサバイバー 転生したら平成ヤンキーだった件", cn: "不良少年幸存者 转生后成了平成不良（暂译，官方未公布简中译名）", en: "Yankee Survivor" },
      genre: "オラオラ系サバイバルアクション（基本プレイ無料＋アイテム課金）",
      platforms: ["iOS", "Android"],
      release: "2026-11-24（配信開始済み）",
      releasePrecision: "日",
      summary: "SEVEN NEXUS（SEVEN 集团 100% 子公司，2023 年 4 月设立，开发工作室设在山口县山口市）的原创手游，2026-10-27 开放事前登录，2026-11-24 在 iOS／Android 正式上线，基本免费＋道具收费。题材是「平成不良」：在现实社会里疲于奔命的上班族，从老家壁橱深处翻出一部贴满贴纸的折叠手机，铃声一响便被光带回平成初期，转生为不良少年，靠成年人的智慧与韧性对抗四面八方涌来的他校学生军团。玩法是爽快型生存动作——点击即可把成群的对手一次打飞，升级时从三个技能中选一个强化，关卡途中会遇到各校番长担任 Boss，另有按章节推进的剧情模式，装备以平成小物为主题、可通过合成强化。官方同时开放官网、App Store／Google Play 预约与「予約トップ10」页面，最新情报走官方 X。",
      highlight: "【11-24 配信開始】SEVEN NEXUS『ヤンキーサバイバー 転生したら平成ヤンキーだった件』が 11-24 に App Store／Google Play で配信開始、基本プレイ無料＋アイテム課金で正式サービスに入った。配信記念でジェム 3,000・マネー 20,000・金の福引券 10 枚を全員配布、2 週間以内のログインで限定称号「初期メンバー」。　把「平成不良」当怀旧符号来卖：折叠手机、贴纸、番长、各校争地盘，这套设定在日本本土有明确的世代共鸣，但几乎不可移植到海外，官方目前也只公布日语版。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金あり）",
        preReg: {
          open: false,
          since: "2026-10-27（公式サイト NEWS の表記。AppBank は 10-29 に発表・同日開始と報道しており、告知日には差がある）。2026-11-24 の配信開始をもって新規受付は終了",
          reward: "全員配布：ジェム×3,000／マネー×20,000／金の福引券×10。さらにリリースから2週間以内にログインした人へ限定称号「初期メンバー」（期間を過ぎると入手不可）"
        },
        developer: "SEVEN NEXUS株式会社",
        publisher: "SEVEN NEXUS株式会社",
        region: "日本（日本語版のみ確認）",
        distribution: "App Store / Google Play（配信中）",
        payment: [],
        ipSource: "オリジナル IP（アニメ・漫画などの原作は確認できず）",
        series: "SEVEN NEXUS は SEVEN株式会社（東京都港区新橋）の 100% 子会社として 2023 年 4 月に設立され、山口県山口市にグループ初のゲーム開発スタジオを置く。グループは IP ライセンス事業とハイブリッドカジュアルゲーム事業を二本柱とする",
        features: [
          "平成初期へ転生したサラリーマンが不良になる、という導入のサバイバルアクション。四方八方から押し寄せる他校の生徒をまとめて吹き飛ばす爽快感を前面に出す",
          "レベルアップ時に3つのスキルから1つを選んで獲得・強化する、ローグライト系のビルド選択",
          "ステージ途中で各校の番長がボスとして登場。取り巻きをかいくぐってタイマンに持ち込む構成",
          "章ごとに物語が進むストーリーモードで、仲間とチームを組んで隣町へ勢力を広げる",
          "平成ならではのアイテムを装備し、合成で強化する育成システム"
        ],
        synopsis: "現代社会で働くしがないサラリーマンが、実家の押し入れの奥で見つけた傷だらけの折りたたみケータイ。懐かしい着信音が鳴った瞬間、光に包まれて辿り着いたのは平成初期だった。成り行きでヤンキーとなった主人公は、大人の知恵と不屈の根性を武器に、押し寄せるヤンキー軍団と戦いながら全国の頂点を目指す。",
        cast: "公式発表なし",
        caution: "開発の実作業（外注先）は非公表。発行・運営は日本法人（SEVEN NEXUS株式会社、SEVENグループ100%）で、開発元として公表されているのも同社のみ。事前登録開始日の表記が公式サイト（10-27）と媒体（10-29）で食い違う。配信開始は 2026-11-24（AppBank のリリース）"
      },
      news: [
        { source: "公式サイト（作品ページ・事前登録・ストーリーとゲーム紹介）", url: "https://yansaba.7grp.co.jp/" },
        { source: "AppBank（2026-11-24 配信開始・配信記念特典・ゲーム概要）", url: "https://www.appbank.net/2026/11/24/game/3176119.php" },
        { source: "AppBank（事前登録開始・ゲーム概要・ストアURL）", url: "https://www.appbank.net/2026/10/30/game/3148868.php" },
        { source: "App Store（ストアページ・事前予約）", url: "https://apps.apple.com/jp/app/id6778303469" },
        { source: "予約トップ10（事前登録ページ）", url: "https://yoyaku-top10.jp/apps/MTA5ODY4NA" }
      ],
      videos: [
        { label: "公式 X（@yansaba_4649／最新情報とキャンペーン）", platform: "X", url: "https://x.com/yansaba_4649" },
        { label: "App Store ストアページ（アプリプレビュー）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6778303469" }
      ],
      hype: {
        score: 36,
        signals: [
          "配信は 2026-11-24。事前登録から約 1 か月での投入で、ストア予約と公式サイト中心の告知にとどまり、テレビ・大型イベント露出は確認できていない",
          "「平成ヤンキー」という国内回帰の強い題材で、海外展開を前提にしない設計。IP 原作がないオリジナル企画でもある",
          "Famitsu 期待榜には未登場。事前登録者数・予算規模は非公表で、話題形成の量的指標が存在しない",
          "発行元の SEVEN NEXUS はハイブリッドカジュアル領域を主戦場とする新興スタジオで、国内での実績蓄積はこれから"
        ]
      },
      tags: ["手游", "新作", "サバイバルアクション", "SEVEN NEXUS", "オリジナルIP", "平成"]
    },
    {
      id: "shikai-seeker-eye",
      company: "MAGES.",
      companyJp: "株式会社MAGES.",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-10-30（発売日 2027-02-25 決定・予約開始）",
      capturedAt: "2026-10-30",
      title: { jp: "覗怪（しかい）", cn: "窥怪（暂译，官方未公布简中译名）", en: "Shikai (Seeker Eye)" },
      genre: "オカルトサスペンス ADV（ノベルアドベンチャー）",
      platforms: ["PS5", "Nintendo Switch", "Nintendo Switch 2"],
      release: "2027-02-25（PS5／Nintendo Switch／Nintendo Switch 2）",
      releasePrecision: "日",
      summary: "MAGES. 于 2026-08-27 首次公开、2026-10-30 定档的怪谈悬疑 ADV。班底来自《STEINS;GATE》《CHAOS;CHILD》等科学 ADV 系列——企划与原案北原史寻、剧本安本了、音乐阿保刚，监修松原达也与林直孝——但这次离开「逻辑与科学」，转向科学无法解释的「怪异」。故事从 MAGES. 官方频道 2024 年起连载的怪谈《赤い屋根の家》展开：超自然杂志《超常イドラ》编辑能川重明收到投稿，自称故事当事人的 20 岁女性织原茜随即现身，追查过程中恐怖事件接连发生。结构分「观察模式」（以能川视角搜集证言与记录）与深夜触发的「覗怪（SEEKER EYE）模式」（成为怪异的眼睛，窥视与红屋顶之家有关之人的私生活，窥视谁由玩家选择）。2026-10-30 定档 2027-02-25，同步公开いとうかなこ演唱的 OP「REDRUM」影像并开始预约；通常版 6,380 日元、限定版 9,680 日元（均含税），限定版附设定资料集与收录 41 曲的 DVD-ROM。",
      highlight: "【10-30 定档 2027-02-25】MAGES. 宣布《覗怪》2027 年 2 月 25 日发售并开始预约，同日公开いとうかなこ演唱的 OP「REDRUM」影像；通常版 6,380 日元、限定版 9,680 日元（含税）。当初发表时为「今冬」，本次是把季节档期坐实到具体日期。　科学 ADV 班底第一次离开「逻辑与科学」，转向怪谈与「怪异」；观察与窥视两套视角构成玩法骨架，官方宣传语把「窥视」直接指向屏幕外的玩家。",
      news: [
        { source: "4Gamer.net（発売日 2027-02-25 決定・キャストとオープニング映像）", url: "https://www.4gamer.net/games/036/G103670/20261030001/" },
        { source: "gamebiz（発売日決定と科学アドベンチャー班底の起用）", url: "https://gamebiz.jp/news/434859" },
        { source: "AppBank（2026-08-27 初報・ティザー公開とスタッフ）", url: "https://www.appbank.net/2026/08/28/game/3088760.php" },
        { source: "公式サイト（覗怪／MAGES.）", url: "https://game.mages.co.jp/shikai/" }
      ],
      videos: [
        { label: "オープニングムービー「REDRUM」（4Gamer 記事内に埋め込み）", platform: "报道页", url: "https://www.4gamer.net/games/036/G103670/20261030001/" },
        { label: "公式サイト（覗怪／作品情報・映像）", platform: "官方站", url: "https://game.mages.co.jp/shikai/" }
      ],
      hype: {
        score: 54,
        signals: [
          "『STEINS;GATE』『CHAOS;CHILD』の主要スタッフが揃う完全新作で、科学 ADV 層の関心をそのまま引き継げる立場にある",
          "2024 年から公式チャンネルで公開してきた怪談「赤い屋根の家」を下地にしており、発売前から物語の前提が共有されている",
          "4Gamer・gamebiz・ファミ通など国内主要媒体が発売日決定を同日に報道。英語圏でも発売日と Switch 2 版が報じられた",
          "ノベル ADV というジャンルの上限があり、Famitsu 期待榜の上位常連ではない。予約開始直後で販売指標はまだ出ていない"
        ]
      },
      tags: ["主机", "ADV", "オカルト", "MAGES.", "科学アドベンチャー", "Switch 2", "PS5"]
    },
    {
      id: "galast",
      company: "イヴセンス",
      companyJp: "イヴセンス株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-02（正式サービス開始 15:00）",
      capturedAt: "2026-11-02",
      title: { jp: "GALAST（ギャラスト）", cn: "GALAST 在线对战棋盘游戏（暂译，官方未公布简中译名）", en: "GALAST" },
      genre: "オンライン対戦ボードゲーム（将棋・麻雀・チェス・大富豪ほか／基本プレイ無料＋アイテム課金）",
      platforms: ["iOS", "Android"],
      release: "2026-11-02（iOS／Android 正式サービス開始）",
      releasePrecision: "日",
      summary: "イヴセンス（日本）的在线对战棋盘游戏应用，2026-11-02 15:00 正式开服，iOS／Android，基本免费＋道具收费。把将棋、麻将（东风战与三麻）、国际象棋、黑白棋、五子棋、围棋、大富豪、こいこい、台球（9 球／8 球／マッセ）等 9 种经典棋牌收进一个 App，对手可选真人实时匹配或 AI。外围包装成「惑星」：每个棋牌项目是一颗行星，用胜利获得的钥匙解锁，每颗需 10 把，首次登录赠送 30 把（可开 3 颗）；另有每周综合与分类排行榜（前 100 名有奖）、每日／每周任务、五连胜奖励、探索奖励、看广告奖励与好友邀请。官方称对应 175 个国家、12 种语言同时配信，事前登录自 2026-08-07 起在官网与两家商店进行。",
      highlight: "【11-02 15:00 正式开服】イヴセンス『GALAST』按预告在 11-02 15:00 开始正式服务，iOS／Android 双平台，将棋・麻将・国际象棋・大富豪等 9 种棋牌收进同一个 App。　把棋牌做成「惑星解锁」的收集循环（每颗 10 把钥匙、首登送 30 把），再用每周排行榜与连胜奖励把单局对弈拉成长期留存——这是它区别于普通棋牌合集的地方。",
      mobile: {
        status: "正式サービス中（2026-11-02 15:00 サービス開始）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金あり）",
        preReg: {
          open: true,
          since: "2026-08-07（4Gamer 報道。公式サイトおよび App Store／Google Play で受付）",
          reward: "事前登録の個別報酬は記事時点で明示なし。初回ログイン時にキー 30 個（惑星 3 つ分）を配布"
        },
        developer: "イヴセンス株式会社",
        publisher: "イヴセンス株式会社",
        region: "日本（世界 175 か国へ同時配信・12 言語対応と公式に案内）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP（既存 IP のライセンス表記なし）",
        series: "イヴセンスは Apple Watch 向けペット育成アプリ「エーライフ」など小規模タイトルを手がけてきた国内スタジオ。GALAST は同社として最大規模の配信作にあたる",
        features: [
          "将棋・麻雀・チェス・リバーシ・五目並べ・囲碁・大富豪・こいこい・ビリヤードを 1 本に収録し、対戦相手は実プレイヤーか AI を選べる",
          "「惑星」単位で種目を解放するメタ構造。勝利で得たキー 10 個で次の惑星が開き、初回ログインでキー 30 個が配られる",
          "週間ランキング（総合・種目別）で上位 100 名に報酬。デイリー／ウィークリー任務、5 連勝ボーナス、探索報酬、広告視聴報酬を重ねる",
          "麻雀は東風戦と三麻、ビリヤードは 9 ボール・8 ボール・マッセに対応するなど、種目ごとにルールを分けて実装",
          "アストレア、ゼル、ルミィ、ピコ、グラビティの 5 名が進行役として惑星探索の物語を案内する"
        ],
        synopsis: "宇宙を舞台に、定番の盤上競技で世界中のプレイヤーと真剣勝負を繰り広げるオンライン対戦ボードゲーム。勝利のたびに手に入るキーで新しい「惑星」を解放し、自分の銀河を広げていく。案内役のアストレアたちと星海を巡りながら、ランキングの頂点を目指す。",
        cast: "公式発表なし（作中キャラクターはアストレア／ゼル／ルミィ／ピコ／グラビティの 5 名。声優は記事時点で公表なし）",
        caution: "運営会社の資本構成・本社所在地は一次源で確認できていない（4Gamer の出版社ページと公式サイトの著作権表記で日本法人であることは確認）。事前登録者数は非公表"
      },
      news: [
        { source: "AppBank（正式サービス開始・収録種目とゲーム概要）", url: "https://www.appbank.net/2026/11/02/game/3151853.php" },
        { source: "公式サイト（GALAST／作品情報）", url: "https://galast.net/" },
        { source: "App Store（ストアページ）", url: "https://apps.apple.com/jp/app/id6744635653" },
        { source: "Google Play（ストアページ）", url: "https://play.google.com/store/apps/details?id=com.eve.galast" }
      ],
      videos: [
        { label: "App Store ストアページ（アプリプレビュー）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6744635653" },
        { label: "公式サイト（GALAST／対戦画面と演出）", platform: "官方站", url: "https://galast.net/" }
      ],
      hype: {
        score: 38,
        signals: [
          "配信初日から 175 か国・12 言語の同時展開を掲げるが、告知は公式サイトとストア中心でテレビ・大型イベント露出は確認できない",
          "棋牌という国内に厚い需要のあるジャンルを、F2P とランキングで長期運用する設計。ガチャではなくアイテム課金",
          "Famitsu 期待榜には未登場。事前登録者数・広告量は非公表で、話題の量的指標が存在しない",
          "イヴセンスは Apple Watch 向けアプリなど小規模作が中心の国内スタジオで、この規模の 同時配信は初"
        ]
      },
      tags: ["手游", "新作", "ボードゲーム", "イヴセンス", "オリジナルIP", "オンライン対戦"]
    },
    {
      id: "mogumogu-kushimori",
      company: "グローバルギアラボ",
      companyJp: "株式会社グローバルギアラボ（株式会社グローバルギアの子会社）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-30（App Store／Google Play にて配信開始）",
      capturedAt: "2026-11-02",
      title: { jp: "もぐもぐ くしもり", cn: "贪吃串烧（暂译，官方未公布简中译名）", en: "Nom nom Kushimori" },
      genre: "マージパズル×お店経営シミュレーション（基本プレイ無料）",
      platforms: ["iOS", "Android"],
      release: "2026-10-30（配信開始済み）",
      releasePrecision: "日",
      summary: "グローバルギアラボ（グローバルギア子会社、日本）于 2026-10-30 在 App Store／Google Play 推出的休闲新作，基本免费。玩家扮演见习串烧师，拜师天野こえ蔵，目标是复现失传的「幻の串焼き」，把店铺做成日本第一。核心是合并玩法：把相同的串料（ねぎま、もも、レバー 等）滑动合并，逐步开发 200 种以上菜单；经营侧要按订单出串、提升客人满意度以解锁「マル秘プロフィール」，用 VIP 券触发限时贵客事件冲营业额，还能与对手职人进行「串焼き大会」小游戏拿大会限定道具。店铺风格可在时髦隐藏酒吧、人情味屋台、家庭食堂之间切换。日本含全球多国配信，部分国家与地区除外；对应 iOS 15.0 以上、Android 6.0 以上且 RAM 2GB 以上。",
      highlight: "【10-30 配信開始】グローバルギアラボ『もぐもぐ くしもり』已上架 App Store／Google Play，基本免费，合并串料＋经营串烧店双循环，收录 200 种以上菜单。　选题极本土：把「焼き鳥」的串料合并当解谜核心，海外版改题 Nom nom Kushimori，是典型的小体量全球同发休闲作。",
      mobile: {
        status: "正式サービス中（2026-10-30 配信開始）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（記事時点で課金項目の詳細は明示なし）",
        preReg: {
          open: false,
          since: "事前登録なし（配信開始済み）",
          reward: "該当なし"
        },
        developer: "株式会社グローバルギアラボ",
        publisher: "株式会社グローバルギアラボ",
        region: "日本を含む世界各国（一部の国・地域は対象外）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP",
        series: "グローバルギアの子会社レーベル。親会社は国内向けカジュアルゲームを複数配信している",
        features: [
          "同じ串ネタをスワイプでくっつけるマージパズル。タップとスワイプだけで進むため、アクションが苦手な層も遊べる設計",
          "ねぎま・もも・レバーなど定番から変わり種まで 200 種類以上の焼鳥メニューを開発していく",
          "注文どおりに串を提供してフーディーの満足度を上げ、店のランクを上げると常連客が増える経営パート",
          "VIP チケットで特別な客を招く限定イベント。制限時間内にオーダーをさばくと売上が大きく伸びる",
          "ライバル職人と腕を競うミニゲーム「串焼き大会」。勝ち抜くと大会限定のレアアイテムが手に入る"
        ],
        synopsis: "見習いの串焼き職人として、師匠・天野こえ蔵のもとで修行を始める。失われた「幻の串焼き」を再現するため、串ネタを組み合わせてメニューを開発し、訪れる客をもてなしていく。隠れ家バルから屋台、食堂まで店の雰囲気を整え、いつか日本一の繁盛店に育て上げる。",
        cast: "公式発表なし",
        caution: "課金形態（アイテム課金の有無・価格）は一次源で明示されていない。事前登録は実施していない"
      },
      news: [
        { source: "AppBank（配信開始・ゲーム概要・対応端末）", url: "https://www.appbank.net/2026/10/31/game/3150364.php" },
        { source: "App Store（ストアページ）", url: "https://apps.apple.com/us/app/nom-nom-kushimori/id6822588273" },
        { source: "グローバルギアラボ 公式サイト", url: "https://lab.global-gear.jp/" }
      ],
      videos: [
        { label: "App Store ストアページ（アプリプレビュー）", platform: "App Store", url: "https://apps.apple.com/us/app/nom-nom-kushimori/id6822588273" },
        { label: "グローバルギアラボ 公式サイト", platform: "官方站", url: "https://lab.global-gear.jp/" }
      ],
      hype: {
        score: 28,
        signals: [
          "配信告知は AppBank の 1 本が中心で、事前登録や大型 PR を伴わない静かなローンチ",
          "マージ＋経営という国内で実績のある組み合わせだが、題材（焼き鳥）が強くローカルで海外展開は題名ごと差し替え",
          "Famitsu 期待榜・ストアランキングいずれにも浮上を確認できず、DL 数は非公表",
          "グローバルギアラボは親会社のカジュアル事業を補完する子会社レーベルで、大作ではない"
        ]
      },
      tags: ["手游", "新作", "マージパズル", "経営シミュレーション", "グローバルギア"]
    },
    {
      id: "kakan-ruirui",
      company: "ボルテージ",
      companyJp: "株式会社ボルテージ（AmuLit）× 東映アニメーション株式会社",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-08（初報映像の公開・登場キャラクター5名の発表）",
      capturedAt: "2026-11-08",
      title: { jp: "枷檻累々―うら黄泉照らす鬼灯夜―", cn: "枷槛累累―照亮幽黄泉的鬼灯夜―（暂译，官方未公布简中译名；略称「かかるい」）", en: "Kakan Ruirui: Urayomi Terasu Hoozuki Yo" },
      genre: "和風ダークファンタジー・アドベンチャー（乙女ゲーム）",
      platforms: ["Nintendo Switch"],
      release: "2027年（予定・時期未発表）",
      releasePrecision: "年",
      summary: "ボルテージ 的 consumer 品牌 AmuLit 与東映アニメーション 协业的全新乙女游戏，2026-11-02 发表，Nintendo Switch 下载专用，2027 年发售，对应日语与英语。11-07／08 在 AGF2026 先行公开后，11-08 17:00 正式解禁初报影像与登场 5 名角色：伊折（失忆的约定履行者）、都紀（宣誓忠诚的大罪人）、観果（隐匿心意与记忆者）、菜葱（拒绝死亡的漂泊者）、梗（怀抱孤心的谋士），标语围绕「记忆／约定／罪／死」，宣传语「すべては、失った命から始まった――」。班底为插画カズキヨネ（『薄桜鬼』系列）、剧本吉村りりか（『ネオンクラッシュ -Echoes of the Lost-』，兼导演）、背景美术ユウキナオヒロ、BGM 大和（ハートカンパニー）、主题歌 Arika，制作人野原悟史（ボルテージ）与柴田宏明・岸穂乃花（東映アニメーション）。故事细节、角色关系与声优阵容未发表，价格未定。",
      highlight: "【11-08 初報映像公開】初報映像が公式に解禁され、登場キャラクター5名（伊折・都紀・観果・菜葱・梗）と和風ダークファンタジーの背景美術が公開された。　キャッチコピーは「すべては、失った命から始まった――」。カズキヨネ 作画＋吉村りりか 脚本で 2027 年 Switch ダウンロード専用、声優と物語の詳細は依然未発表。",
      news: [
        { source: "4Gamer（初報映像と登場キャラクター5名の公開・スタッフ一覧）", url: "https://www.4gamer.net/games/054/G105426/20261105038/" },
        { source: "gamebiz（東映アニメとボルテージの完全新作発表・作品概要）", url: "https://gamebiz.jp/news/434933" },
        { source: "AppBank（発表内容・クリエイター陣・AGF2026 出展）", url: "https://www.appbank.net/2026/11/02/game/3151967.php" },
        { source: "作品公式サイト（初報映像・キャラクター情報）", url: "https://products.voltage.co.jp/kakanruirui/" },
        { source: "作品公式X（初報映像・続報）", url: "https://x.com/kakanruirui" }
      ],
      videos: [
        { label: "初報映像（4Gamer 記事内プレーヤー／公式X でも公開）", platform: "报道页", url: "https://www.4gamer.net/games/054/G105426/20261105038/" },
        { label: "作品公式サイト（初報映像・キャラクター5名）", platform: "公式サイト", url: "https://products.voltage.co.jp/kakanruirui/" }
      ],
      hype: {
        score: 48,
        signals: [
          "ボルテージの乙女ゲームブランド AmuLit に東映アニメーションが制作側で入る初の大型協業。11-08 17:00 の初報映像公開を 4Gamer が当日報道",
          "カズキヨネ（薄桜鬼）と吉村りりか（ネオンクラッシュ）という国内乙女ゲーム層に直撃するスタッフ構成で、AGF2026 の会場先行公開から 1 日で公式映像まで到達",
          "発売は 2027 年で時期・価格ともに未発表、キャストも未公表。乙女ゲームは Famitsu 期待榜の上位に入りにくく販売指標は出ない"
        ]
      },
      tags: ["主机", "乙女ゲーム", "ADV", "ボルテージ", "東映アニメーション", "Switch", "和風ダークファンタジー"]
    },
    {
      id: "dokapon-kingdom-connect-2",
      company: "コンパイルハート",
      companyJp: "株式会社コンパイルハート（発売：アイディアファクトリー株式会社／開発：株式会社スティング）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-10-29（正式発表・アナウンストレーラー公開）",
      capturedAt: "2026-11-02",
      title: { jp: "ドカポンキングダム コネクト2", cn: "多卡波王国 连接2（官方繁体中文名；简中名未公布）", en: "Dokapon Kingdom: Connect 2" },
      genre: "RPG風ボードゲーム（1〜4 人／オンライン 2〜4 人）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PC (Steam)"],
      release: "2027年夏（世界同時）",
      releasePrecision: "季",
      summary: "コンパイルハート（発売、海外由アイディアファクトリー国际部门统括）与スティング（开发）的《ドカポン》系列全新作，2026-10-29 在泰国游戏展 2026 的日本馆首次公开并放出公布预告。对应 Switch 2／Switch／Steam，2027 年夏季全球同步发售，语言含日／英／泰／繁中／简中，是该系列首次全球同日发行。玩法仍是 RPG 风桌游：转盘前进、打怪救村赚钱，但赢法只有一条——把对手的钱和道具抢光。新增全员协力的「ギガモンスター」合作战（战利品可平分也可独吞）、发型与眼口可调的捏人系统（设计可保存复用），以及从高等级＋强力装备直接开局的新模式。线上 2〜4 人、本地 1〜4 人，单人亦可。",
      highlight: "【10-29 正式公布】コンパイルハート×スティング《ドカポンキングダム コネクト2》定于 2027 年夏季在 Switch 2／Switch／Steam 全球同步发售，首次支持日英泰与繁简中五语言。　系列首次全球同日发行，还第一次加入全员协力的巨兽战与捏人系统——把「破坏友情」的桌游框架再往派对向推一步。",
      news: [
        { source: "PR TIMES（コンパイルハート公式発表）", url: "https://prtimes.jp/main/html/rd/p/000001109.000080401.html" },
        { source: "Gematsu（発表・アナウンストレーラー・作品概要）", url: "https://www.gematsu.com/2026/10/dokapon-kingdom-connect-2-announced-for-switch-2-switch-and-pc" },
        { source: "Steam ストアページ", url: "https://store.steampowered.com/app/5268930/Dokapon_Kingdom_Connect_2/" },
        { source: "公式サイト（コンパイルハート）", url: "https://www.compileheart.com/dokaponkingdom2/en/" }
      ],
      videos: [
        { label: "アナウンストレーラー（Steam ストアページ内）", platform: "Steam", url: "https://store.steampowered.com/app/5268930/Dokapon_Kingdom_Connect_2/" },
        { label: "アナウンストレーラーとプレイ映像（Gematsu 記事内に埋め込み）", platform: "报道页", url: "https://www.gematsu.com/2026/10/dokapon-kingdom-connect-2-announced-for-switch-2-switch-and-pc" }
      ],
      hype: {
        score: 48,
        signals: [
          "シリーズ初の世界同時発売で、対応言語も日英泰＋繁簡中の 5 言語。海外向けに Idea Factory International が前面に出る",
          "タイ・ゲームショー 2026 のジャパンパビリオンで初のお披露目と試遊を実施し、アジア市場を意識した立ち上げ",
          "前作『ドカポンキングダム コネクト』から 3 年。固定ファンの厚いシリーズで、発表直後から英語圏メディアも一斉報道",
          "発売は 2027 年夏で日付未定。Famitsu 期待榜にはまだ登場していない"
        ]
      },
      tags: ["主机", "ボードゲーム", "RPG", "コンパイルハート", "スティング", "Steam", "Switch 2"]
    },
    {
      id: "keroro-pochi-dai-shutsudo",
      company: "Gホールディングス",
      companyJp: "Gホールディングス株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-02（事前登録開始）",
      capturedAt: "2026-11-02",
      title: { jp: "ケロロ軍曹☆ ぽちっと大出動であります！", cn: "KERORO军曹☆ 点点大出动！（暂译，官方未公布简中译名；略称『ぽちケロ』）", en: "Keroro Gunso☆ Pochitto Daishutsudo de Arimasu!" },
      genre: "カジュアルバトル RPG（運要素のある自動バトル＋オンライン協力）",
      platforms: ["iOS", "Android"],
      release: "未発表（事前登録受付中）",
      releasePrecision: "未定",
      summary: "Gホールディングス 于 2026-11-02 开启动画《ケロロ軍曹☆》改编手游《ケロロ軍曹☆ ぽちっと大出動であります！》（略称『ぽちケロ』）的日本区事前登录，入口为 App Store、Google Play、官方 X 与 LINE 官方账号。玩法是运气驱动的轻量战斗：队员随机出击，凑齐 3 名同系队员可向上位队员发出「出動要請」，还能与在线玩家协力清场。IP 方与动画同步：TV 动画《ケロロ軍曹☆》2026-10-03 起在东京电视台系播出，主角阵容全面换新。配信日、开发方与课金形态均未发表，事前登录的达成奖励也未公布。",
      highlight: "【11-02 事前登録開始】Gホールディングス 已为动画《ケロロ軍曹☆》改编手游『ぽちケロ』开启日本区事前登录（App Store／Google Play／公式 X／LINE 四条入口），配信日未定。　卖点是把「随机出击＋三合一上位召唤＋在线协力」压成轻量自动战斗，紧贴 10-03 开播的新动画节奏铺 IP。",
      mobile: {
        status: "事前登録受付中（2026-11-02 開始）",
        os: ["iOS", "Android"],
        monetization: "未発表（ストア表記・課金形態とも記事時点で明示なし）",
        preReg: {
          open: true,
          since: "2026-11-02",
          reward: "達成報酬は記事時点で未公表。開始記念としてケロロ小隊 5 名の声優による寄せ書きサイン色紙が抽選 6 名に当たるキャンペーンを実施（公式 X フォロー＋対象ポストのリポスト＋ストア予約が条件）"
        },
        developer: "未発表",
        publisher: "Gホールディングス株式会社",
        region: "日本",
        distribution: "App Store / Google Play（事前登録）",
        payment: [],
        ipSource: "吉崎観音『ケロロ軍曹』（KADOKAWA）／TV アニメ『ケロロ軍曹☆』（©吉崎観音／KADOKAWA・ケロロ軍曹製作委員会）",
        series: "ケロロ軍曹シリーズ。TV アニメ『ケロロ軍曹☆』は 2026-10-03 からテレビ東京系で放送中で、ケロロ小隊のキャストは一新された",
        features: [
          "隊員はランダムで出動し、運が勝敗を左右するオートバトル。敵を倒してステージ突破を目指す",
          "同じ隊員を 3 体集めると上位ランクの隊員を「出動要請」できる合成・昇格システム",
          "個性の異なるケロロ小隊のキャラクターを集めて編成する収集要素",
          "オンラインのプレイヤーと一緒に出動できる協力プレイ",
          "事前登録は App Store／Google Play のほか、公式 X のフォローと LINE 公式アカウントの友だち追加でも参加できる"
        ],
        synopsis: "アニメ『ケロロ軍曹☆』のケロロ小隊がスマートフォンゲームになって登場する。おなじみの仲間たちとともに、ランダムに出動する隊員を束ねて敵陣を突破していく。集めた隊員を組み合わせて上位隊員を呼び出し、オンラインの仲間と協力しながらステージを進める。",
        cast: "小市眞琴（ケロロ軍曹）、長江里加（タママ二等兵）、増田俊樹（ギロロ伍長）、越後屋コースケ（クルル曹長）、猪股慧士（ドロロ兵長）※配信元の発表として報道された顔ぶれ",
        caution: "配信日・開発元・課金形態はいずれも一次源で未発表。事前登録の達成報酬も公表されていない"
      },
      news: [
        { source: "gamebiz（事前登録開始・ゲーム内容・サインキャンペーン）", url: "https://gamebiz.jp/news/434941" },
        { source: "ぽちケロ 公式X（配信元が案内する公式アカウント）", url: "https://x.com/keroro_game" }
      ],
      videos: [
        { label: "ぽちケロ 公式X（@keroro_game／最新情報とキャンペーン告知）", platform: "X", url: "https://x.com/keroro_game" },
        { label: "gamebiz 発表記事（ゲーム画面イメージを掲載）", platform: "报道页", url: "https://gamebiz.jp/news/434941" }
      ],
      hype: {
        score: 38,
        signals: [
          "老舗 IP と新作アニメの同時展開。TV アニメ『ケロロ軍曹☆』が 10-03 に始まった直後の投入で、IP 熱が最も高い時期に合わせてきた",
          "発表当日に gamebiz が報道。ただし映像（PV）は未公開で、現時点の情報は事前登録開始とキャンペーンが中心",
          "Gホールディングスは『ハイキュー!!』『弱虫ペダル』『進撃の巨人』などアニメ IP のスマホ作を継続的に手がける国内専業で、IP ゲームの運営実績はある",
          "事前登録者数・配信日・課金形態がいずれも非公表で、Famitsu 期待榜にも未登場。現時点では数値指標がない"
        ]
      },
      tags: ["手游", "新作", "IP改编", "ケロロ軍曹", "カジュアル", "Gホールディングス"]
    },
    {
      id: "uranus-to-tomorrows-sky",
      company: "Code and DESIGN",
      companyJp: "株式会社Code and DESIGN",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-11-01（Steam 版発売）",
      capturedAt: "2026-11-02",
      title: { jp: "URANUS — To Tomorrow's Sky —（ウラヌス）", cn: "URANUS 打砖块×Roguelite（暂译；Google Play 显示名『URANUS ブロック崩し×ローグライト』）", en: "URANUS — To Tomorrow's Sky —" },
      genre: "ブロック崩し・跳弾アクション×ローグライト",
      platforms: ["Android", "PC (Steam)", "Mac App Store"],
      release: "2026-10-12（Mac 版）／2026-11-01（Steam 版発売）／Android 版は配信中（開始日未特定）",
      releasePrecision: "日",
      summary: "东京中目黑的受托开发公司 Code and DESIGN 的自社原创作品，2026-11-01 在 Steam（Windows）上架 420 日元，Android 版 470 日元、Mac App Store 版 500 日元，全部买断制、无广告与内购。玩法把打砖块的回弹力学和 Roguelite 构筑叠在一起：从 5 名少女飞行员中挑 3 名编成机体「ウラヌス」的编队，接住自动发射后落回的球再打进敌阵，靠敌人形状（圆、方、菱形、斜面）改变反弹角做连锁。升级时从 39 种球与 22 种被动里三选一，可进化出「ノヴァ弾」「ハルカゼ弾」直到「ブラックホール」。另含全 10 话学园 SF 剧情与 11 种基地设施育成。",
      highlight: "【11-01 Steam 版発売】Code and DESIGN 的《URANUS》以 420 日元在 Steam 上架，Android 版（470 日元）与 Mac 版（500 日元）先行配信。　买断制、无广告无内购的小体量作品，却做到 39 种球／22 种被动＋全 10 话剧情的量级，是本轮唯一来自日本独立开发者的手游侧新作。",
      mobile: {
        status: "正式サービス中（Android 版は配信中）",
        os: ["Android"],
        monetization: "買い切り 470 円（Google Play）。広告・アプリ内課金なし",
        preReg: {
          open: false,
          since: "事前登録なし（買い切り配信）",
          reward: "該当なし"
        },
        developer: "株式会社Code and DESIGN",
        publisher: "株式会社Code and DESIGN",
        region: "日本（ストア配信は各国）",
        distribution: "Google Play / Steam / Mac App Store",
        payment: [],
        ipSource: "オリジナル IP",
        series: "同社の自社アプリ群（ねこねこダンジョン、emu、ポートリア 等）に連なるオリジナルタイトル",
        features: [
          "発射は自動。編隊を動かして落ちてきたボールを受け止め、敵陣へ撃ち返すブロック崩し型の跳弾アクション",
          "敵の形（丸・四角・ひし形・斜面）でボールの跳ね方が変わり、陣形の裏に回ると多重反射で大ダメージ",
          "5 人のパイロットから 3 人を選ぶ編成。出撃しない 2 人は支援効果で参加し、ソロ出撃は報酬 2 倍",
          "レベルアップごとに 39 種のボールと 22 種のパッシブから三択。2 つを組み合わせて進化・究極進化させる",
          "全 10 話の学園 SF ストーリーと、格納庫・整備班など 11 施設の基地育成。クリア後は調査 Lv とエンドレスモード"
        ],
        synopsis: "宇宙生命体「ミラ」が飛来してから 19 年。海沿いの白凪高校に集められた 5 人の少女は、ミラの技術から生まれた戦闘機体「ウラヌス」で空へ上がる。守りたいのは帰り道や文化祭、帰ってきたら食べるプリンといった、ありふれた日常だった。",
        cast: "公式発表なし（声優名は非公表）",
        caution: "Android 版の配信開始日は一次源で特定できていない（2026-11-01 時点で配信中）。Mac 版は 2026-10-12 配信開始"
      },
      news: [
        { source: "AppBank（Steam 版発売・価格・各版の違い）", url: "https://www.appbank.net/2026/11/02/game/3151808.php" },
        { source: "Code and DESIGN 公式 作品ページ（仕様・価格・ストアリンク）", url: "https://code-and-design.jp/apps/uranus.html" },
        { source: "Steam ストアページ", url: "https://store.steampowered.com/app/5444580/URANUS/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/5444580/URANUS/" },
        { label: "Google Play ストアページ（ゲームプレイ動画）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.cad.uranus" }
      ],
      hype: {
        score: 26,
        signals: [
          "個人規模のスタジオによる買い切り 420〜500 円の作品で、大型 PR も事前登録も伴わない静かなローンチ",
          "AppBank が 11-02 に発売記事を掲載。4Gamer・ファミ通など主要国内媒体への展開は確認できず",
          "ニッチだが明確な設計思想（跳弾物理＋ローグライト＋10 話のストーリー）で、Steam 実績 100 個を実装する作り込み",
          "DL 数・売上は非公表。Famitsu 期待榜にも登場しないため、外部指標はゼロに近い"
        ]
      },
      tags: ["跨平台", "インディー", "ブロック崩し", "ローグライト", "SF", "Code and DESIGN"]
    },
    {
      id: "fuyouku",
      company: "ミュージックレイン（Ray'n Studio）",
      companyJp: "株式会社ミュージックレイン（クリエイティブブランド「Ray'n Studio」）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-02（完全新作の発表・2027 年発売決定）",
      capturedAt: "2026-11-03",
      title: { jp: "フユウク", cn: "フユウク（官方未公布简中译名）", en: "Fuyouku" },
      genre: "ロードムービー・アドベンチャー（ADV／1 人プレイ）",
      platforms: ["未発表（対応機種は「順次公開予定」）"],
      release: "2027年（予定・時期未発表）",
      releasePrecision: "年",
      summary: "ソニー・ミュージック 旗下 MusicRay'n 于 2026 年 9 月设立创作品牌「Ray'n Studio」，本作为首款独立游戏：2026-11-02 发表、2027 年发售，定价 1,580 日元。原案、角色设计与制作由漫画家かしわぎつきこ（《陰キャギャルでもイキがりたい！》作者）担当，舞台是 2097 年被冰雪覆盖的北海道，描写少女与机器人循着雪下记忆与旧约上路的公路电影式旅程，主题歌由札幌偶像组合「タイトル未定」演唱。日／英／简中／繁中／法／韩六语言，单人游玩，机种官方仅称「顺次公开」。",
      highlight: "【11-02 新作发表】索尼音乐旗下 MusicRay'n 的创作品牌 Ray'n Studio 公布首款独立游戏《フユウク》，2027 年发售、1,580 日元。　班底先于玩法披露：かしわぎつきこ（《陰キャギャルでもイキがりたい！》）包办原案、角色设计与制作，舞台是 2097 年被雪封的北海道，主题歌由札幌偶像组合「タイトル未定」担当；对应机种仍只写「顺次公开」，PV 与商店页均未公开。",
      caution: "対応機種は公式に「順次公開予定」で未発表。当サイトでは暫定的に PC として分類している（判明次第修正）。PV・ストアページは未公開。",
      news: [
        { source: "PR TIMES（ミュージックレイン公式発表・作品概要と製品情報）", url: "https://prtimes.jp/main/html/rd/p/000000001.000193682.html" },
        { source: "4Gamer（完全新作発表・キャラクターとスタッフ）", url: "https://www.4gamer.net/games/055/G105512/20261102058/" },
        { source: "フユウク 公式サイト（Ray'n Studio）", url: "https://fuyouku.com/" }
      ],
      videos: [
        { label: "公式 YouTube チャンネル（PV は未公開・開設のみ）", platform: "YouTube", url: "https://www.youtube.com/@fuyouku" },
        { label: "4Gamer 発表記事（キービジュアルとキャラクター画像）", platform: "報道ページ", url: "https://www.4gamer.net/games/055/G105512/20261102058/" }
      ],
      hype: {
        score: 36,
        signals: [
          "ソニー・ミュージックという異業種からの参入で、発表当日に 4Gamer・PR TIMES・ファミ通系が一斉報道",
          "かしわぎつきこは『陰キャギャルでもイキがりたい！』で SNS 発の支持層を持ち、フランス・台湾・韓国にも読者を持つ",
          "対応機種・PV・ストアページがいずれも未公開で、現時点の映像シグナルはゼロ",
          "Famitsu 期待榜には未登場。1,580 円の小規模インディー枠で、販売指標は発売直前まで出ない"
        ]
      },
      tags: ["主机PC", "インディー", "ADV", "ミュージックレイン", "Ray'n Studio", "北海道", "ノベル"]
    },
    {
      id: "jockeybox",
      company: "BOX",
      companyJp: "BOX（BOX LLC Japan）",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-11-15（Android 版の事前登録受付開始・配信時期と価格を公表）",
      capturedAt: "2026-11-16",
      title: { jp: "JockeyBox - 競馬ジョッキーキャリアゲーム", cn: "JockeyBox 赛马骑手生涯（官方未公布简中译名）", en: "JockeyBox" },
      genre: "3D 競馬ジョッキー育成／レースシミュレーション",
      platforms: ["iOS", "iPadOS", "macOS", "Android"],
      release: "2026-11-07（iOS／iPad／Mac 版は配信済み。Android 版は 2026-11 下旬〜12 月上旬に 980 円で配信予定）",
      releasePrecision: "日",
      summary: "BOX 于 2026-11-03 开放 iOS／iPad／Mac 版《JockeyBox》的预约订购，配信日定为 2026-11-07，发售价 980 日元（含税、发售纪念价）。玩家以所属马房的新人骑手出道，接受调教师与马主发来的骑乘委托，按周出赛；靠成绩与「配合走位」「为下一战铺路」等指令的完成度累积信任，之后可转自由骑手并与经纪人签约。收录 700 名以上骑手、调教师、马主与 7,500 匹以上赛马，赛场含国内中央 9 场、地方 6 场与海外 10 场，中央赛马单日 12 场、满闸 18 头（线上对战最多 12 头）。退役马可带回自有牧场配种，产驹再出道；上线即开放线上对战与周榜。2026-11-15 には Android 版の Google Play 事前登録受付を開始し、配信を 2026-11 下旬〜12 月上旬、価格を 980 円（税込・公開記念価格）と告知した。Android 13 以上（一部機種を除く）に対応し、iPhone／iPad／Mac 版のプレイヤーと同じレースで走れるオンライン対戦を搭載するが、セーブデータと購入アイテムは iOS 系と引き継げない。",
      highlight: "【11-15 Android 版の事前登録開始】BOX が『JockeyBox』の Android 版で Google Play の事前登録受付を開始した。配信は 2026-11 下旬〜12 月上旬、980 円（税込・公開記念価格）、Android 13 以上（一部機種を除く）対応。　iPhone／iPad／Mac 版のプレイヤーと同じレースで走れるオンライン対戦を Android でも搭載する一方、セーブデータと購入アイテムは引き継げない。",
      mobile: {
        status: "正式サービス中（iOS／iPad／Mac 版は 2026-11-07 配信開始）／Android 版は配信予定（2026-11 下旬〜12 月上旬）",
        os: ["iOS", "iPadOS", "macOS", "Android"],
        monetization: "買い切り 980 円（税込・発売記念価格）＋アプリ内課金（勝負服・衣装・ムチやゴーグルの色・馬のボディ・牧場の枠・種付け回数）＋オンライン対戦の月額プラン 300 円。ゲーム内ポイントの販売は行わない",
        preReg: {
          open: true,
          since: "2026-11-15（Android 版・Google Play）",
          reward: "有料アプリのため基本は予約注文。Android 版は Google Play の事前登録で、配信後に購入する形式。事前登録者向けの追加特典は発表されていない",
        },
        developer: "BOX",
        publisher: "BOX（BOX LLC Japan）",
        region: "日本（日本語／英語）",
        distribution: "App Store（iPhone／iPad／Mac 共通、iCloud でセーブデータを共有）／Google Play（Android 13 以上・一部機種を除く。セーブデータは iOS 系と非互換）",
        payment: ["App Store（アプリ内課金）"],
        ipSource: "オリジナル IP（特定の原作を持たない競馬ジョッキー育成作）",
        series: "シリーズなし（BOX の単独作）",
        features: [
          "新人騎手として厩舎に所属してデビューし、調教師や馬主から届く騎乗依頼を受けて開催日のレースに乗る",
          "追う・抑える・ムチを入れるなどの騎乗判断が結果を左右し、ムチは 1 レース 7 回まで。能力差より乗り方と展開で勝負が動く",
          "「折り合いをつけて」「次につながる競馬を」といった陣営の注文を満たすと、着順に関係なく信頼が上がって次の依頼につながる",
          "引退した競走馬を自分の牧場に迎えて配合し、生まれた仔馬に名前を付けてデビューさせる世代交代要素",
          "発売日から週間ランキング・週間リーディング・歴代リーディング付きのオンライン対戦が遊べ、5 桁コードでのルーム作成やフレンド対戦にも対応する"
        ],
        synopsis: "プレイヤーは厩舎所属の新人騎手として競馬界にデビューする。調教師や馬主からの依頼を引き受け、毎週のレースで騎乗。勝ち星だけでなく陣営の注文に応えることで信頼を集め、やがてフリーの騎手としてエージェントと組み、お手馬とともに重賞・G1・海外遠征を目指していく。",
        cast: "公式発表なし（実名の騎手・調教師・馬主 700 人以上と競走馬 7,500 頭以上が登場するが、音声キャストの発表はない）",
        caution: "Android 版は 2026-11-15 に事前登録を開始し、配信は 2026-11 下旬〜12 月上旬・980 円。iOS／iPad／Mac 版とはセーブデータも購入アイテムも引き継げない。オンライン対戦は毎週 10 戦まで無料、それ以上は月額 300 円のプラン。収録場数は gamebiz が 25 場、App Store が国内 15 場＋海外 10 場と表記しており合計 25 場で整合する。",
      },
      news: [
        { source: "gamebiz（2026-11-16 Android 版の事前登録開始・配信時期・980 円・Android 13 以上・クロスプレイとデータ非互換）", url: "https://gamebiz.jp/news/435564" },
        { source: "AppBank（2026-11-16 JockeyBox Android 版が Google Play で事前登録開始・11 月下旬〜12 月上旬 980 円）", url: "https://www.appbank.net/2026/11/16/game/3167163.php" },
        {
          source: "gamebiz（配信日 2026-11-07 決定・予約注文開始・ゲーム内容・課金形態）",
          url: "https://gamebiz.jp/news/434975"
        },
        {
          source: "App Store「JockeyBox - 競馬ジョッキーキャリアゲーム」（配信元の公式ストアページ）",
          url: "https://apps.apple.com/jp/app/id6821326318"
        }
      ],
      videos: [
        {
          label: "JockeyBox 公式ストアページ（ゲーム画面 9 点と紹介文）",
          platform: "App Store",
          url: "https://apps.apple.com/jp/app/id6821326318"
        },
        {
          label: "gamebiz 発表記事（ゲーム画面イメージを掲載）",
          platform: "报道页",
          url: "https://gamebiz.jp/news/434975"
        }
      ],
      hype: {
        score: 41,
        signals: [
          "競馬ジョッキー視点という国内でも例の少ない題材で、実名 700 人・競走馬 7,500 頭・25 場という収録規模が売り",
          "発売日当日からオンライン対戦と週間ランキングを実装し、月額 300 円のサブスクで回数上限を外す課金設計",
          "発表は gamebiz 1 社の報道が中心で PV や体験版は未公開、Famitsu 期待榜にも未登場。有料 980 円の買い切り型で、無料の事前登録型アプリと比べて裾野は限定的"
        ]
      },
      tags: ["手游", "跨平台", "新作", "競馬", "スポーツ", "シミュレーション", "BOX"]
    },
    {
      id: "pixel-invisible",
      company: "Code and DESIGN",
      companyJp: "株式会社Code and DESIGN",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-10-22（App Store 配信開始／11-03 に正式リリースを報道）",
      capturedAt: "2026-11-03",
      title: { jp: "Pixel Invisible - かくれんぼ対戦", cn: "Pixel Invisible（像素捉迷藏对战，官方未公布简中译名）", en: "Pixel Invisible" },
      genre: "オンライン対戦型かくれんぼ（擬態ペイントアクション）",
      platforms: ["iOS", "Android"],
      release: "2026-10-22（iOS 版配信開始）",
      releasePrecision: "日",
      summary: "株式会社 Code and DESIGN（东京都目黑区）的《Pixel Invisible》于 2026-10-22 在 App Store 上线，11-03 由 gamebiz 报道其面向 iOS／Android 的正式发行。玩法核心是把自己 32×32 像素的狸猫身体当成画布涂装，模仿地板颜色与家具花纹融入背景；藏匿方可切换站立、蹲下、伸展、蜷缩四种姿势，搜寻方的「特工狸猫」只有限量软木枪与观察力可用。支持最多 10 人线上对战，含随机匹配与 5 位房间码的好友对局，收录宅邸、学校、水族馆、宇宙飞船等 10 张地图，另有单人练习模式。",
      highlight: "【11-03 正式リリース報道】Code and DESIGN の擬態かくれんぼ『Pixel Invisible』が iOS／Android で配信開始（App Store の公開日は 2026-10-22）。　32×32 ドットの体を自分で塗って背景に溶ける、描く側と探す側の非対称対戦。",
      mobile: {
        status: "正式サービス中（App Store では 2026-10-22 配信開始、Android 版も 2026-11-03 時点で配信中）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（gamebiz 表記）。アプリ内課金の詳細は記事時点で未公表",
        preReg: {
          open: false,
          since: "",
          reward: "事前登録は行わず配信済み。事前登録特典の類は発表されていない"
        },
        developer: "株式会社Code and DESIGN",
        publisher: "株式会社Code and DESIGN",
        region: "日本",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP",
        series: "シリーズなし（同社は『URANUS』『Portoria』など小規模オリジナル作を継続的に配信）",
        features: [
          "32×32 ドットで描かれたたぬきの体を自由にペイントし、床の色や家具の模様をまねて背景に擬態する",
          "赤・緑・青の調整とスポイト機能に加え、立つ・しゃがむ・伸びる・丸まるの 4 ポーズを使い分けて溶け込み方を変える",
          "探す側の「エージェントたぬき」は弾数に限りがあるコルク鉄砲と観察力だけを武器に怪しい場所を捜索する",
          "隠れる側は仲間のうち 1 人でも最後まで逃げ切れば勝利。エージェントが近づくと心音が聞こえる演出が入る",
          "最大 10 人のオンライン対戦に対応し、ランダムマッチングのほか 5 文字のコードによる部屋づくりで友人と遊べる",
          "おやしき・学校・水族館・宇宙船など全 10 ステージを収録し、オフラインの練習モードも用意する"
        ],
        synopsis: "プレイヤーはたぬきになり、自分の体に 32×32 ドットの絵を描いてステージの風景に溶け込ませる。隠れる側は色・模様・ポーズを駆使して見つかるのを避け、探す側は限られた弾数と観察力で怪しい箇所を探り当てる。1 人でも仲間とでも遊べる非対称のかくれんぼ対戦。",
        cast: "公式発表なし",
        caution: "課金形態と開発体制の内訳は非公表。App Store の公開日は 2026-10-22 で、gamebiz が 11-03 に「リリースした」と報道した日とは一致しない（Android 版を含む配信開始を指すとみられるが、一次源では確認できていない）"
      },
      news: [
        {
          source: "gamebiz（iOS／Android 向けリリース・ゲーム内容）",
          url: "https://gamebiz.jp/news/434980"
        },
        {
          source: "App Store「Pixel Invisible - かくれんぼ対戦」（配信元の公式ストアページ）",
          url: "https://apps.apple.com/jp/app/id6816023786"
        }
      ],
      videos: [
        {
          label: "Pixel Invisible 公式ストアページ（ゲーム画面を掲載）",
          platform: "App Store",
          url: "https://apps.apple.com/jp/app/id6816023786"
        },
        {
          label: "gamebiz 発表記事（30 秒のゲームプレイ動画を掲載）",
          platform: "报道页",
          url: "https://gamebiz.jp/news/434980"
        }
      ],
      hype: {
        score: 33,
        signals: [
          "擬態ペイントという企画の独自性は高いが、発表は gamebiz 1 社の報道のみで PV 単体での拡散は確認できない",
          "基本プレイ無料・最大 10 人対戦・コード共有のルーム機能など、配信直後から遊べる導線は一通り揃えている",
          "同社は東京都目黒区の小規模スタジオで、音声やシナリオなどのキャスト発表はなく、IP 起点の訴求もない",
          "Famitsu 期待榜・事前登録いずれも存在せず、外部の数値指標は現時点でない"
        ]
      },
      tags: ["手游", "新作", "かくれんぼ", "対戦", "インディー", "Code and DESIGN"]
    },
    {
      id: "girls-band-cry-first-riff",
      company: "DONUTS",
      companyJp: "株式会社DONUTS（共同企画・製作：東映アニメーション株式会社）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-11-07（ゲーム内容公開・公式生放送 第 4 回）",
      capturedAt: "2026-11-08",
      title: { jp: "ガールズバンドクライ First Riff", cn: "少女乐队呐喊 First Riff（中文圈译名；官方简中名未公布）", en: "Girls Band Cry: First Riff" },
      genre: "ガールズロック RPG（ストーリー＋フル 3D ライブ）",
      platforms: ["iOS", "Android"],
      release: "未定（配信日は未発表）",
      releasePrecision: "未定",
      summary: "DONUTS 与东映动画共同企划、以东映动画原创 TV 动画《ガールズバンドクライ》（2024 年播出）为原作的完全新作手游。2026-11-03 在ぴあアリーナMM 的单独公演「赤色の響祭」上解禁事前登录，官网同步改版重开，并放出由手島nari 绘制的主视觉与 PV 第 1 弹。玩家与「トゲナシトゲアリ」五名成员，加上游戏原创的三支乐队——Canna Lily、F-272、クズミミズク——一同从川崎的街头舞台向 Arena 攀爬。剧情由各乐队不同的执笔者分别执笔，演出侧为收录 3D 建模的 LIVE 关卡。事前登录通过关注游戏官方 X 或订阅动画官方 YouTube 频道参与，本轮未设人数阶梯奖励。",
      highlight: "【11-07 ゲーム内容公開】第 4 回公式生放送で「ストーリー」「ライブゲーム」「全国ツアー」の 3 本柱と、トゲナシトゲアリのゲームキービジュアルが公開された。　11-03 の事前登録開始時DONUTS×東映アニメーション《ガールズバンドクライ First Riff》在ぴあアリーナMM 公演上解禁，官网改版并公开 PV 第 1 弹，主题歌为トゲナシトゲアリ「剥き出しの共鳴」。　作品把四支乐队「从街头到 Arena」的成长线做成主线，配信日仍未定；11-07 19:00 的第 4 回官方直播将首次展示实际游玩画面。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "未発表",
        preReg: {
          open: true,
          since: "2026-11-03",
          reward: "公式 X のフォロー、またはアニメ公式 YouTube チャンネル登録で参加。人数達成報酬は未発表"
        },
        developer: "株式会社DONUTS",
        publisher: "株式会社DONUTS",
        region: "日本",
        distribution: "App Store / Google Play（予定）",
        payment: [],
        ipSource: "TV アニメ『ガールズバンドクライ』（東映アニメーションのオリジナル作品）。著作権表記は ©東映アニメーション ©DONUTS",
        series: "ガールズバンドクライ（TV アニメ 2024 年／劇場版『THE MOVIE』2027-05-21 公開予定）",
        features: [
          "アニメのトゲナシトゲアリに加え、ゲームオリジナルの 3 バンド（Canna Lily／F-272／クズミミズク）が登場。バンドごとに異なる書き手が描き下ろすストーリーを軸にする",
          "ゲームは「ストーリー」「ライブゲーム」「全国ツアー」の 3 本柱（2026-11-07 の第 4 回公式生放送で公表）。ライブゲームはフル 3D で、川崎の路上からアリーナまで駆け上がる過程を演奏シーン込みで追体験する構成",
          "主題歌はトゲナシトゲアリの新曲「剥き出しの共鳴」。キービジュアルはイラストレーター手島nari の描き下ろし",
          "事前登録は X フォローと YouTube チャンネル登録の 2 経路。人数達成型の報酬は置かず、続報で積み増す設計",
          "ゲーム外でも各バンドが単独ライブを展開（クズミミズクは川崎で 4 公演、F-272 は 2027-01-29 CLUB CITTA'、Canna Lily は 2027-02-07 EX THEATER ROPPONGI）"
        ],
        synopsis: "舞台は川崎。挫折や不条理、拭いきれない過去を抱えた少女たちの感情が「衝動」となり、音になっていく。アニメ本編の系譜を継ぎつつ、ゲームオリジナルのバンドとキャラクターが加わって、彼女たちが路上からアリーナへ駆け上がる軌跡を描く。",
        cast: "キャスト一覧は未公開（アニメ版トゲナシトゲアリのメンバーが登場）。第 4 回公式生放送は 2026-11-07 19:00 に実施済み（トゲナシトゲアリ・Canna Lily・F-272・クズミミズクが出演）",
        caution: "配信日・課金形態・ゲームシステムの詳細は未発表（公式サイトの GAME SYSTEM は COMING SOON）。発表自体は 2025-09 の東京ゲームショウで既出のため bucket は update"
      },
      news: [
        { source: "DONUTS 公式プレスリリース（事前登録開始・会社概要・リリース日未定）", url: "https://www.donuts.ne.jp/news/2026/1103_gbcfr_pre-registration/" },
        { source: "4Gamer（事前登録開始・PV 第 1 弾・共同開発体制）", url: "https://www.4gamer.net/games/834/G083422/20261102040/" },
        { source: "公式サイト ニュース（事前登録の参加方法・PV・生放送）", url: "https://gbc-firstriff.com/news/post-13.html" },
        { source: "gamebiz（ジャンル・事前登録開始の報道）", url: "https://gamebiz.jp/news/435001" },
        { source: "4Gamer（第 4 回公式生放送でのゲーム内容公開・トゲナシトゲアリのゲーム KV）", url: "https://www.4gamer.net/games/834/G083422/20261106040/" }
      ],
      videos: [
        { label: "PV 第 1 弾（主題歌「剥き出しの共鳴」／開発中のゲーム画面と 3D ライブ）", platform: "YouTube", url: "https://youtu.be/h-loUJpbz6k" },
        { label: "ガルリフ公式生放送 第 4 回（2026-11-07 19:00 配信予定）", platform: "YouTube", url: "https://www.youtube.com/live/-GOj_FRssVg" }
      ],
      hype: {
        score: 54,
        signals: [
          "東映アニメーションのオリジナル IP で、アニメ・劇場版・実在バンドのライブと地続きの展開。発表の場もぴあアリーナMM の単独公演と大型",
          "事前登録開始が 4Gamer・gamebiz など国内主要媒体で当日中に報道され、公式生放送は第 4 回まで継続している",
          "PV 第 1 弾で開発中の実機画面と 3D ライブ映像を出しており、ガールズバンド题材のスマホ作としては映像の完成度が高い",
          "配信日・課金形態が未発表で、Famitsu 期待榜にも未登場。数値指標は現時点で存在しない"
        ]
      },
      tags: ["手游", "新作", "ガールズバンド", "音楽", "東映アニメーション", "DONUTS", "事前登録"]
    },
    {
      id: "muugen-oukakaku",
      company: "松竹ゲームズ（開発：電猫遊戯）",
      companyJp: "松竹株式会社 ゲーム事業室（開発：電猫遊戯／Denneko Yuugi）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-05（Nintendo Switch／Steam で発売）",
      capturedAt: "2026-11-05",
      title: { jp: "夢幻桜楼閣", cn: "梦幻樱楼阁", en: "Eternal Palace Sakura" },
      genre: "ローグライト 3D アクション",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "2026-11-05（Nintendo Switch／PC (Steam)。税込 1,500 円）",
      releasePrecision: "日",
      summary: "松竹ゲームズ（松竹株式会社ゲーム事業室）が発売し、約 5 人のインディーサークル電猫遊戯が開発したローグライト 3D アクション。双剣使いの褐色猫耳フード娘「レトラ＝ストルティン」が、極東の国「オウラン」にそびえる無限に続く謎の楼閣に囚われ、階層の奥へ潜っていく。バトルはボタン連打でコンボがつながる操作に、4 枠の必殺技「アーツ」と一発逆転の「オーバーアーツ」を重ねる構成。ランダム生成のダンジョンで 50 種類以上の強化アイテム「アトリビュート」を組み合わせ、デバフと敵強化が進む「夢幻深度」と駆け引きしながらビルドを組む。永続強化とエンドレスモードを備え、2026-11-05 に Nintendo Switch／Steam で同時発売、税込 1,500 円（11-18 23:59 まで 20％オフの 1,200 円）。",
      highlight: "【11-05 発売】松竹ゲームズが電猫遊戯の『夢幻桜楼閣』を Nintendo Switch／Steam で発売し、レトラが無限迷宮を駆けるローンチトレーラーを公開した。税込 1,500 円、11-18 23:59 まで 20％オフの 1,200 円で、Steam では『少女と学園城』とのバンドルも用意する。　映画会社のゲーム事業室が、外部の小規模サークルの作品を自社レーベルで発売する形。電猫遊戯は作品ごとにジャンルを変えながら、すべてのタイトルがつながる物語を描く方針を掲げている。",
      console: {
        status: "2026-11-05 発売（Nintendo Switch／PC (Steam)）",
        os: ["Nintendo Switch", "Windows"],
        monetization: "買い切り 1,500 円（税込）。2026-11-05〜11-18 23:59 はローンチセール 20％オフの 1,200 円",
        developer: "電猫遊戯（Denneko Yuugi）",
        publisher: "松竹株式会社 ゲーム事業室（松竹ゲームズ）",
        region: "日本",
        distribution: "ダウンロード専用（Nintendo Store／Steam）",
        stores: ["Nintendo Store", "Steam"],
        features: [
          "ボタン連打でコンボがつながる操作に、4 枠の必殺技「アーツ」と一発逆転の奥義「オーバーアーツ」を組み合わせる戦闘",
          "ランダム生成のダンジョンで 50 種類以上の強化アイテム「アトリビュート」を組み合わせ、毎回異なるビルドを組む",
          "デバフと敵の強化が段階的に進む「夢幻深度」との駆け引き、永続強化、エンドレスモードを搭載",
          "発売記念で 2026-11-18 23:59 まで 20％オフ。Steam では『少女と学園城』とのコラボバンドル（追加 5％オフ）も販売"
        ],
        synopsis: "猫耳の少女レトラ＝ストルティンは、天高く無限に続くという謎の楼閣の噂を聞いて極東の国「オウラン」へ渡る。苦難の末に楼閣へたどり着いた彼女は、足を踏み入れた瞬間にその内部へ囚われてしまう。階層ごとに姿を変える迷宮を下り、待ち受けるボスと戦いながら、レトラはどこまで踏破できるのか。",
        ipSource: "オリジナル IP（電猫遊戯の独自世界観。同サークルは複数作が同一世界観の連作として構想されている）",
        series: "電猫遊戯の連作世界観（同サークルは作品ごとに異なるジャンル・遊びを採り入れつつ、すべてのタイトルがつながる物語を描くとしている）",
        cast: "公式発表なし（主人公レトラ＝ストルティンのみ公表、声優は未発表）"
      },
      news: [
        { source: "gamebiz（松竹ゲームズが Switch／Steam で発売・ローンチトレーラー・20％オフセール）", url: "https://gamebiz.jp/news/435085" },
        { source: "松竹ゲームズ 公式作品ページ（仕様・価格・対応機種）", url: "https://game.shochiku.co.jp/ja/games/eternal-palace-sakura/" },
        { source: "Steam ストアページ（夢幻桜楼閣）", url: "https://store.steampowered.com/app/2991310/" },
        { source: "Nintendo Store（Nintendo Switch 版）", url: "https://store-jp.nintendo.com/item/software/D70010000123915" }
      ],
      videos: [
        { label: "ローンチトレーラー（2026-11-05 公開）", platform: "YouTube", url: "https://youtu.be/Wmt7HHdZ_00" },
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/2991310/" }
      ],
      hype: {
        score: 46,
        signals: [
          "松竹ゲームズ（映画会社のゲーム事業室）が外部インディーを自社レーベルで発売する案件で、発表から発売までの露出は国内ゲーム媒体に限られる",
          "体験版を配信してから発売する段取りを踏んでおり、Steam では同系統の『少女と学園城』とのバンドル販売も実施",
          "Famitsu 期待榜には未登場、事前登録や Wishlist 数の公開もないため、数値指標は存在しない"
        ]
      },
      tags: ["新作", "ローグライト", "アクション", "インディー", "松竹ゲームズ", "Nintendo Switch", "Steam"]
    },
    {
      id: "jinrou-burger",
      company: "タカラトミー（ENJOYN GAMES）／開発：uracon",
      companyJp: "株式会社タカラトミー（インディーゲームブランド：ENJOYN GAMES）／開発：uracon",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-04（ENJOYN GAMES 設立と第 1 弾 3 作品の発表／本作は 11-10 発売・880 円）",
      capturedAt: "2026-11-05",
      title: { jp: "人狼バーガー", cn: "人狼汉堡", en: "Jinrou Burger" },
      genre: "正体隠匿系パーティゲーム",
      platforms: ["PC (Steam)"],
      release: "2026-11-10（PC (Steam)。税込 880 円）",
      releasePrecision: "日",
      summary: "多美（タカラトミー）于 2026-11-04 宣布设立独立游戏发行品牌 ENJOYN GAMES，首批为 PC（Steam）3 款作品，本条目记录其中发售日与价格已确定的第一弹《人狼バーガー》。玩法是隐瞒身份的派对游戏：玩家分为「店员」与「间谍」，共同拼出一个汉堡，只要不弄塌、顺利完成为店员胜利；若因干扰导致制作失败，则进入投票找出间谍。支持最多 6 人的派对模式，另收录单人故事模式。开发为 uracon，2026-11-10 发售，税后 880 日元。品牌首批另两作是 BUBBLE GUM 开发的协作潜行《Little Cheese Works》（2026 年第四季度、价格未定）与 3 分钟内临摹名画的对战绘画《Sloppy Forgeries》（11-14、仅由 ENJOYN GAMES 负责日本国内发行）。",
      highlight: "【11-04 発表／11-10 発売】タカラトミーがインディーゲームのパブリッシングブランド「ENJOYN GAMES」を立ち上げ、第 1 弾 3 作品のうち uracon 開発の『人狼バーガー』を 11-10 に PC（Steam）で 880 円で発売すると発表した。　店員とスパイに分かれて 1 つのハンバーガーを作る正体隠匿パーティで、最大 6 人のパーティモードと 1 人用ストーリーモードを収録。11-08 20:00 に「まじめにヤバシティ」、発売日 11-10 20:00 に「にじさんじ」ライバー 6 人による実況配信を予定する。ブランド第 1 弾の他 2 作は『Little Cheese Works』（BUBBLE GUM 開発／2026 年第 4 四半期）と『Sloppy Forgeries』（11-14、国内パブリッシングのみ担当）。",
      console: {
        status: "2026-11-10 発売予定（PC (Steam)）",
        os: ["Windows"],
        monetization: "買い切り 880 円（税込）",
        developer: "uracon",
        publisher: "株式会社タカラトミー（ENJOYN GAMES）",
        region: "日本（Steam 全世界配信）",
        distribution: "ダウンロード専用（Steam）",
        stores: ["Steam"],
        features: [
          "店員とスパイに分かれ、1 つのハンバーガーを崩さず完成させれば店員の勝ち。失敗したら投票でスパイを探す正体隠匿型",
          "最大 6 人で遊べるパーティモードに加え、1 人用のストーリーモードも収録する",
          "11-08 20:00 に「まじめにヤバシティ」、発売日 11-10 20:00 に「にじさんじ」ライバー 6 人による実況配信を予定",
          "タカラトミーが国内外の開発者から持ち込みを受け付ける新ブランド ENJOYN GAMES の第 1 弾。価格は 880 円と低めに設定"
        ],
        synopsis: "プレイヤーはハンバーガー店の「店員」と、調理を妨害する「スパイ」に分かれる。制限時間内にハンバーガーを完成させれば店員の勝利、崩してしまえば全員で話し合い、スパイだと思う相手に投票する。会話と観察だけで進む短時間パーティゲームで、1 人でも遊べるストーリーモードを備える。",
        ipSource: "オリジナル IP（uracon の新規企画。既存 IP のライセンス作品ではない）",
        series: "ENJOYN GAMES 第 1 弾（タカラトミーのインディー・パブリッシングブランドとしての初回ラインナップ）",
        cast: "公式発表なし"
      },
      news: [
        { source: "4Gamer（ENJOYN GAMES 設立・第 1 弾 3 作品の発売日と価格・実況配信の予定）", url: "https://www.4gamer.net/games/941/G094178/20261104005/" },
        { source: "タカラトミー ENJOYN GAMES 公式サイト", url: "https://www.takaratomy.co.jp/products/games/" },
        { source: "Steam パブリッシャーページ（ENJOYN GAMES）", url: "https://store.steampowered.com/publisher/enjoyn_games" }
      ],
      videos: [
        { label: "4Gamer 記事（第 1 弾 3 作品の画面ギャラリーと紹介映像）", platform: "媒体", url: "https://www.4gamer.net/games/941/G094178/20261104005/" },
        { label: "Steam パブリッシャーページ（各作品のトレーラー）", platform: "Steam", url: "https://store.steampowered.com/publisher/enjoyn_games" }
      ],
      hype: {
        score: 43,
        signals: [
          "タカラトミーという大手玩具メーカーが、自社 IP ではなく外部インディーのパブリッシングに参入した点が国内媒体で報じられた",
          "880 円の少額タイトルで、価格帯から話題の上限は限定的。事前登録や Wishlist 数の公開もない",
          "発売に合わせて「にじさんじ」ライバー 6 人の実況配信を予定するなど、配信者経由の露出を設計している",
          "Famitsu 期待榜には未登場"
        ]
      },
      tags: ["新作", "パーティゲーム", "インディー", "タカラトミー", "Steam", "正体隠匿"]
    },
    {
      id: "valkyrie-tune-synthesis-of-souls",
      company: "グッドスマイルカンパニー（開発：フロントウイング）",
      companyJp: "株式会社グッドスマイルカンパニー（開発：株式会社フロントウイング）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-05（Nintendo Switch 版リリース）",
      capturedAt: "2026-11-05",
      title: {
        jp: "ヴァルキリーチューン:機械仕掛けのアイ",
        cn: "VALKYRIE TUNE 机械装置之眼（中文圈译名；官方简中名未公布）",
        en: "Valkyrie Tune: Synthesis of Souls"
      },
      genre: "SF サスペンス ビジュアルノベル",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "Nintendo Switch：2026-11-05／PC (Steam)：2026-07-23（各税込 3,150 円）",
      releasePrecision: "日",
      summary: "Good Smile Company 以自家美少女拼装模型企划「VALKYRIE TUNE」为世界观基础、由 Frontwing 开发的 SF 悬疑视觉小说。2026-07-23 先行登陆 Steam，2026-11-05 推出 Nintendo Switch 下载版（税后 3,150 日元）。舞台是只有女性的穹顶都市「イニティウム」，失去记忆的青年レイ被宣布为「救世主」，与六名操纵武装乐器「ハーモニックウェポン」的少女共同生活，逐步逼近这个世界的另一副面孔。制作人为曾任《偶像大师》综合监督的石原章弘，主题歌由今井麻美演唱，支持日语、英语、韩语与简繁中文。",
      highlight: "【11-05 Switch 版発売】グッドスマイルカンパニーが『ヴァルキリーチューン:機械仕掛けのアイ』の Nintendo Switch ダウンロード版を配信開始した（税込 3,150 円）。　Steam 版は 2026-07-23 に発売済みで、今回が初の他機種版。フロントウイング開発・石原章弘プロデュースの SF サスペンスノベルで、女性だけのドーム都市と 6 人の少女との共同生活を描く。",
      console: {
        status: "2026-11-05 配信（Nintendo Switch ダウンロード専用）",
        os: ["Nintendo Switch", "Windows"],
        monetization: "買い切り 3,150 円（税込）。Steam 版も同価格",
        developer: "株式会社フロントウイング",
        publisher: "株式会社グッドスマイルカンパニー",
        region: "日本（日本語・英語・韓国語・簡体字・繁体字の 5 言語で同時配信）",
        distribution: "ダウンロード専用（Nintendo Store／Steam）",
        stores: ["Nintendo Store", "Steam"],
        features: [
          "プラモデルシリーズ「VALKYRIE TUNE」の世界観を掘り下げる書き下ろしノベルの位置づけ。初見でも単体で読める構成",
          "記憶を失った青年レイが、武装楽器ハーモニックウェポンを操る 6 人の少女たちと共同生活を送りながら世界の秘密に迫る",
          "プロデューサー・原案・シナリオは石原章弘（元アイドマス総合ディレクター）、開発はグリザイアシリーズのフロントウイング",
          "フル HD（1920×1080）対応。オート／スキップ／テキストバックログなど読み進め用の機能を実装",
          "主題歌「song of birth」は今井麻美。劇中歌・キャラクターソングを含む 36 曲のオリジナルサウンドトラックも別売で配信"
        ],
        synopsis: "女性だけが暮らすドーム都市イニティウム。長い冷凍睡眠から目覚めた青年レイは、都市の管理者アイリーンから「救世主」と呼ばれる。記憶を取り戻すため、彼は TUNED と呼ばれる 6 人の少女たちと暮らし始めるが、都市を律する奇妙な規則と、自分の眠っていた理由が少しずつ胸に引っかかり続ける。",
        ipSource: "オリジナル IP（グッドスマイルカンパニーのプラモデルシリーズ「VALKYRIE TUNE」を原作とする同社製作作品）",
        series: "VALKYRIE TUNE（PLAMATEA でリサ＝カスター／アイリス＝ブルックナー／マチルダ＝パトリコラが立体化）",
        cast: "リサ＝カスター：Karin Isobe／エリカ＝ストラディヴァリ：Hitomi Owada／アイリス＝ブルックナー：Shiori Izawa／マチルダ＝パトリコラ：Misato Matsuoka／ローラ＝クラヴィエ：Sumire Uesaka／メイス＝アルトゥス：Hikaru Tono／アイリーン＝セルマー：Rina Sato（公式サイトは英字表記）",
        caution: "本作の本体は 2026-07-23 に Steam で発売済みで、観測窓の外にある。本条目が記録するのは他機種版（Nintendo Switch）の配信で、口径により bucket は update。Switch 版の追加要素・価格改定の有無は公式に明示なし"
      },
      news: [
        {
          source: "gamebiz（Switch 版リリース・開発体制・スタッフ）",
          url: "https://gamebiz.jp/news/435086"
        },
        {
          source: "公式サイト（作品情報・スタッフ・キャスト）",
          url: "https://valkyrietune-official.com/game/"
        },
        {
          source: "Steam ストアページ（2026-07-23 発売・対応言語・価格）",
          url: "https://store.steampowered.com/app/4211810/Valkyrie_Tune_Synthesis_of_Souls/"
        },
        {
          source: "Nintendo Store（Switch 版 2026-11-05 配信・対応言語）",
          url: "https://www.nintendo.com/us/store/products/valkyrie-tune-synthesis-of-souls-switch/"
        }
      ],
      videos: [
        {
          label: "Steam ストアページ（PV・ゲームプレイ映像を掲載）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/4211810/Valkyrie_Tune_Synthesis_of_Souls/"
        },
        {
          label: "公式サイト（PV・SPEC・キャラクター紹介）",
          platform: "Official",
          url: "https://valkyrietune-official.com/game/"
        }
      ],
      hype: {
        score: 41,
        signals: [
          "プラモデル企画「VALKYRIE TUNE」の派生ノベルとして、模型側の固定ファンとゲーム層の両方に接点がある",
          "石原章弘（元アイドマス総合ディレクター）×フロントウイングという布陣で、国内ノベルゲーム層の関心を集めやすい",
          "Steam 版が 2026-07 に先行配信済みで初動情報は出尽くし。Switch 版は本体新規層の取り込みが主眼",
          "Famitsu 期待榜・大型展示会での露出は確認できず、話題量は中位にとどまる"
        ]
      },
      tags: ["ビジュアルノベル", "SF", "サスペンス", "他機種版", "プラモデル発想", "グッドスマイルカンパニー"]
    },
    {
      id: "takken-love",
      company: "ツムギゲームズ",
      companyJp: "ツムギゲームズ（Tsumugi Games）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-05（発売日確定・11-06 19:00 配信開始）",
      capturedAt: "2026-11-05",
      title: {
        jp: "宅建らぶ -異世界アルカナシア・土地法復興記-",
        cn: "宅建Love～异世界阿尔卡纳西亚土地法复兴记～",
        en: "Takken Love: Land Law Restoration in Arcanasia"
      },
      genre: "宅建学習×異世界恋愛ビジュアルノベル",
      platforms: ["PC (Steam)"],
      release: "2026-11-06 19:00（PC (Steam)。税込 1,980 円、発売から 14 日間は 25％オフの 1,485 円）",
      releasePrecision: "日",
      summary: "ツムギゲームズ于 2026-11-05 宣布，把宅建（日本不动产交易主任者）考试学习与异世界恋爱结合的视觉小说《宅建らぶ -异世界阿尔卡纳西亚・土地法复兴记-》将于 11-06 19:00 在 PC（Steam）发售，税后 1,980 日元，发售后 14 天内 25％ 折扣为 1,485 日元。主人公是 28 岁的宅建士神崎直人，倒下后醒来身处土地制度失效的异世界阿尔卡纳西亚，他与 5 名女主角开设共同咨询窗口，用契约、手付、登记、借地借家、融资等知识逐个解决不动产纠纷。收录令和元年度至令和 7 年度共 9 回、450 道过去问，另含 50 题 120 分钟的本试验形式模拟考、103 张暗记卡与 73 种图解，游戏内「宅建 AI」为本地检索，不向外部服务发送数据。",
      highlight: "【11-05 発売日確定】ツムギゲームズが宅建学習×異世界恋愛ビジュアルノベル『宅建らぶ -異世界アルカナシア・土地法復興記-』を 11-06 19:00 に PC（Steam）で 1,980 円（14 日間は 25％オフ 1,485 円）で配信すると発表した。　過去問 450 問・模試・暗記カード・SVG 図解を物語に組み込む資格学習系で、第二種電気工事士の『電工らぶ』に続く第 2 弾。公式サイトでは Web 体験版も公開中。",
      console: {
        status: "2026-11-06 19:00 配信開始予定（PC (Steam)）",
        os: ["Windows"],
        monetization: "買い切り 1,980 円（税込）。発売から 14 日間は 25％オフの 1,485 円",
        developer: "ツムギゲームズ",
        publisher: "ツムギゲームズ",
        region: "日本（Steam 全世界配信／日本語）",
        distribution: "ダウンロード専用（Steam）",
        stores: ["Steam"],
        features: [
          "土地法が機能しない異世界を舞台に、登記・取引・相続・借地借家・担保の制度を物語の中で組み立てていく学習型ビジュアルノベル",
          "宅建士試験の過去問を令和元年度から令和 7 年度まで 9 回分・計 450 問収録し、選択肢ごとの独自解説を付す",
          "50 問 120 分の本試験形式の模擬試験、分野別・論点別の練習問題、暗記カード 103 枚、SVG 図解 73 種を 1 つの環境に統合",
          "ヒロイン 5 人それぞれの個別ルートと全員ルートを合わせ 6 つの結末を用意。物語中にも確認問題が埋め込まれる",
          "教材内検索アシスタントは API キー不要のローカル動作で、外部 AI サービスへの通信を行わない"
        ],
        synopsis: "日本の不動産会社に勤める 28 歳の宅建士・神崎直人が、残業中に倒れて目覚めたのは、土地に関する制度が失われた異世界アルカナシアだった。彼は法務省の後輩、商人ギルドの実務家、王国貴族の令嬢、土地紛争調停士、銀行融資担当という 5 人のヒロインと合同相談窓口を開き、二重売買や重要事項説明、相続、借地借家、抵当権といった事件を法的根拠から解いていく。",
        ipSource: "オリジナル IP（既存 IP のライセンス作品ではない）",
        series: "資格学習系ビジュアルノベル第 2 弾（前作は第二種電気工事士の『電工らぶ』）",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "4Gamer（11-06 19:00 発売・価格・収録過去問 450 問の報）",
          url: "https://www.4gamer.net/games/055/G105583/20261105044/"
        },
        {
          source: "『宅建らぶ』公式サイト（収録内容・学習機能・体験版）",
          url: "https://tsumugi-estate.jp/contents/takken-love/"
        },
        {
          source: "Steam ストアページ",
          url: "https://store.steampowered.com/app/5412150/"
        }
      ],
      videos: [
        {
          label: "Steam ストアページ（トレーラー・スクリーンショット）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/5412150/"
        },
        {
          label: "公式サイト（PV・開発／学習動画への導線）",
          platform: "Official",
          url: "https://tsumugi-estate.jp/contents/takken-love/"
        }
      ],
      hype: {
        score: 32,
        signals: [
          "宅建という国内資格と異世界恋愛を掛け合わせた企画で、学習教材としての実用性が国内で言及されやすい",
          "発売前日の告知で、ウィッシュリスト数や体験版の利用数は非公開。Famitsu 期待榜にも未登場",
          "前作『電工らぶ』と同じ資格学習系の型を踏襲しており、シリーズとしての固定層は限定的",
          "1,980 円の買い切りインディー配信で、SNS 上の話題量は小さい"
        ]
      },
      tags: ["新作", "ビジュアルノベル", "学習", "異世界", "Steam", "インディー"]
    },
    {
      id: "satori-chuunibyou-soudanshitsu",
      company: "ファイン／開発：Shadow Glove",
      companyJp: "株式会社ファイン／開発：Shadow Glove",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-05（正式版 12-15 リリース決定）",
      capturedAt: "2026-11-05",
      title: {
        jp: "さとり中二病相談室 -第二現実の翻訳者-",
        cn: "悟空中二病咨询室 -第二现实的翻译者-",
        en: "The Second Reality Room: Unspoken Truths"
      },
      genre: "共感型心理ミステリーADV",
      platforms: ["PC (Steam)"],
      release: "2026-12-15 00:00（PC (Steam) 正式版。税込 1,980 円／11-13 17:59 までは早期アクセス特別価格 1,280 円）",
      releasePrecision: "日",
      summary: "ファイン于 2026-11-05 宣布，共感型心理推理 ADV《さとり中二病相談室 -第二现实的翻译者-》的 Steam 正式版将于 12-15 00:00 上线，税后 1,980 日元；11-13 17:59 之前仍按抢先体验特别价 1,280 日元销售，已购入抢先体验版的玩家可免费升级，存档与成就一并继承。本作自 2026-10-09 起在 Steam 开启抢先体验，收录序章至第四章；正式版追加第五章、第六章与尾声，为来访者群像与「さとり第二现实咨询室」的主线收束。玩家以室长身份，通过「对话」「读心」「翻译」三种机制解读中二病来访者口中的「第二现实」，判断失误会让局面悄然恶化。正式版正文约 40 万字，通关 12～14 小时，对应日・英・简繁中。",
      highlight: "【11-05 正式版定档】ファインが『さとり中二病相談室 -第二現実の翻訳者-』の Steam 正式版を 12-15 00:00 に配信すると発表した。11-13 17:59 までは早期アクセス特別価格 1,280 円、以降は通常価格 1,980 円。　正式版で第五章・第六章・エピローグを追加し、本編約 40 万字・プレイ 12〜14 時間。開発は Shadow Glove、対応言語は日本語・英語・簡体字・繁体字。",
      console: {
        status: "早期アクセス配信中（2026-10-09 開始）／正式版 2026-12-15 配信予定",
        os: ["Windows"],
        monetization: "買い切り。11-13 17:59 まで 1,280 円（税込）、以降は 1,980 円（税込）。早期アクセス購入者は追加費用なしで正式版へ",
        developer: "Shadow Glove",
        publisher: "株式会社ファイン",
        region: "日本（Steam 全世界配信／日本語・英語・簡体字・繁体字）",
        distribution: "ダウンロード専用（Steam）",
        stores: ["Steam"],
        features: [
          "中二病の来訪者が信じる「第二現実」を、「対話」「読心」「翻訳」の 3 つのメカニクスで読み解く共感型心理ミステリー",
          "来訪者を理解できないまま誤った選択を続けると、状況が静かに悪化していくリスク設計",
          "正式版で第五章・第六章・エピローグを追加し、来訪者たちの物語と相談室をめぐる筋を完結させる",
          "本編テキスト約 40 万字、プレイ時間 12〜14 時間（早期アクセス版は 7〜9 時間）",
          "早期アクセス版のセーブデータと実績を正式版へ引き継ぎ可能"
        ],
        synopsis: "プレイヤーは「さとり第二現実相談室」の室長となり、現実では言葉にできなかった痛みや葛藤を抱えた中二病の来訪者と向き合う。彼らが信じる現実離れした世界観「第二現実」に踏み込み、対話で手がかりを拾い、読心で言葉にならない世界を掴み、翻訳で深層心理を推理して真意を導く。正しく真意を解き明かした先に用意された「救い」が本作の主題となる。",
        ipSource: "オリジナル IP（既存 IP のライセンス作品ではない）",
        series: "単独作（シリーズ指定なし）",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "gamebiz（正式版 12-15 配信・価格改定・収録範囲の報）",
          url: "https://gamebiz.jp/news/435076"
        },
        {
          source: "Steam ストアページ（早期アクセス配信中）",
          url: "https://store.steampowered.com/app/3794700/"
        }
      ],
      videos: [
        {
          label: "Steam ストアページ（トレーラー・スクリーンショット）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/3794700/"
        }
      ],
      hype: {
        score: 28,
        signals: [
          "「中二病」を共感型心理ミステリーとして扱う題材が国内的には目新しく、SNS 時代の孤独を主題に据える",
          "早期アクセスを 2026-10-09 から実施済みで初動情報は出ており、正式版は追加章の完成度が焦点",
          "配信元はインディー向けの小規模パブリッシャーで、Famitsu 期待榜や大型展示会での露出は確認できず",
          "1,280 円から 1,980 円への価格改定を事前告知する、丁寧な販売設計が特徴"
        ]
      },
      tags: ["新作", "アドベンチャー", "ミステリー", "心理", "Steam", "インディー"]
    },
    {
      id: "mahoyo-smartphone",
      company: "アニプレックス",
      companyJp: "株式会社アニプレックス（企画・制作：TYPE-MOON）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-08-01（スマホ版発表・FGO Fes. 2026 劇場版ステージ）",
      capturedAt: "2026-11-20",
      title: {
        jp: "魔法使いの夜",
        cn: "魔法使之夜",
        en: "Witch on the Holy Night"
      },
      genre: "ビジュアルノベル（ノベル ADV・買い切り）",
      platforms: ["iOS", "Android"],
      release: "2026-11-20",
      releasePrecision: "日",
      summary: "TYPE-MOON 的视觉小说《魔法使いの夜》手机版，由アニプレックス（Aniplex）发行，已于 2026-11-20 在 iOS／Android 上线，定价 2,900 日元（含税）、买断制无追加付费。本作是 PS4／Switch／Steam 全语音 HD 版的移植，针对触屏重新调整操作，保留全语音演出与高画质素材，支持日／英／简中／繁中四种语言。原作为奈須きのこ执笔、こやまひろかず负责角色与美术的 2012 年 PC 版，舞台为 1980 年代后期的三咲町，描写见习魔术师蒼崎青子、魔女久遠寺有珠与转学生静希草十郎的同居日常与魔术世界的冲突。同日 ufotable 制作的剧场版动画亦在日本上映。",
      highlight: "【11-20 配信開始】アニプレックス发行《魔法使いの夜》手机版已于本日登陆日本 iOS／Android，买断 2,900 日元（含税）、无追加付费，支持日英简繁四种语言。　同日 ufotable 剧场版在日本上映，游戏与电影同步展开；本体（2012 年 PC 版／2022 年主机版）初出在观测窗口之外，按「他机种版」记为 update。",
      mobile: {
        status: "正式サービス中（2026-11-20 配信開始）",
        os: ["iOS", "Android"],
        monetization: "買い切り 2,900 円（税込）・追加課金なし",
        preReg: {
          open: false,
          since: "",
          reward: "事前登録は実施せず、買い切り配信のみ。ストアページは配信日に向けて公開予定"
        },
        developer: "TYPE-MOON（企画・制作）",
        publisher: "株式会社アニプレックス",
        region: "日本",
        distribution: "App Store / Google Play（2026-11-20 配信予定）",
        payment: [],
        ipSource: "TYPE-MOON 原作（シナリオ：奈須きのこ／キャラクターデザイン・原画：こやまひろかず）。2012 年 PC 版、2022 年コンシューマ版の移植",
        series: "魔法使いの夜（劇場アニメ版が 2026-11-20 に日本公開／制作 ufotable、配給 東宝・アニプレックス）",
        features: [
          "2012 年 PC 版をフルボイス化・フル HD 化した PS4／Switch／Steam 版の移植で、音声と画質はそのままにタッチ操作へ最適化",
          "日本語・英語・簡体字・繁体字の 4 言語を収録。海外からも日本語ストア経由で入手できる設計",
          "買い切り 2,900 円で追加課金なし。スマホのノベルゲームとしては大型の読み物を一度の購入で遊ぶ形態",
          "劇場アニメ版（ufotable 制作）と同日の 2026-11-20 に配信され、ゲームと映画が同時に展開する",
          "奈須きのこ脚本／こやまひろかず キャラクターデザインによる 1980 年代後半・三咲町の物語で、HD 版の追加音声も収録"
        ],
        synopsis: "1980 年代後半の三咲町。山あいの洋館に住む魔女・久遠寺有珠と、家系を継いだばかりの見習い魔術師・蒼崎青子。田舎から転校してきた静希草十郎が二人の秘密に触れてしまったことをきっかけに、奇妙な同居生活が始まる。穏やかな日常の裏で、青子の姉・蒼崎橙子の来訪や魔術世界の掟が三人の関係を揺らしていく。",
        cast: "蒼崎青子（戸松遥）、久遠寺有珠（花澤香菜）、静希草十郎（小林裕介）。HD 版でフルボイス化",
        caution: "配信開始は 2026-11-20。価格 2,900 円（税込）はファミ通・4Gamer の当日記事で確認した。本体（2012 年 PC 版／2022 年コンシューマ版）の初出は観測窓の外にあるため bucket は update"
      },
      news: [
        {
          source: "ファミ通.com（2026 年 11 月発売スマホ新作特集・11/20 発売／発売：アニプレックス）",
          url: "https://www.famitsu.com/article/202611/92324"
        },
        {
          source: "TYPE-MOON 公式 製品情報（魔法使いの夜／シナリオ・スタッフ・体験版）",
          url: "https://typemoon.com/products/mahoyo/"
        },
        {
          source: "ファミ通.com（2026-11-20：スマホ版が本日発売・2,900 円・劇場版も同日公開）",
          url: "https://www.famitsu.com/article/202611/94575"
        },
        {
          source: "4Gamer.net（2026-11-20 13:28：スマホ版発売・劇場版公開記念セール）",
          url: "https://www.4gamer.net/games/029/G102965/20261120009/"
        }
      ],
      videos: [
        {
          label: "公式ストア映像（PS4／Switch／Steam 版の公式トレーラー。スマホ版は同一素材の移植）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/2052410/"
        },
        {
          label: "ファミ通 11 月発売スマホ新作特集（ゲーム画面写真）",
          platform: "報道ページ",
          url: "https://www.famitsu.com/article/202611/92324"
        }
      ],
      hype: {
        score: 48,
        signals: [
          "TYPE-MOON の看板タイトルで、FGO Fes. 2026 の劇場版ステージという大型の場でスマホ版が発表された",
          "劇場アニメ版（ufotable）と同日の 11-20 に合わせた同時展開で、IP 全体の露出が大きい",
          "コンシューマ版は世界出荷 50 万本（限定版・DL 含む）で、移植の認知基盤はある",
          "買い切り 2,900 円・事前登録なしのため、事前登録人数などの数値シグナルは存在しない"
        ]
      },
      tags: ["手游", "ビジュアルノベル", "TYPE-MOON", "アニプレックス", "移植", "劇場版"]
    },
    {
      id: "sora-no-sekai-shelterra",
      company: "ケムコ",
      companyJp: "コトブキソリューション株式会社（KEMCO ブランド／開発：MAGITEC）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-06（配信開始）",
      capturedAt: "2026-11-06",
      title: { jp: "天空の世界シェルテーラ", cn: "天空世界谢尔泰拉（暂译）", en: "Shelterra the Skyworld" },
      genre: "ファンタジー RPG（王道 RPG）",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "Xbox One", "PC (Steam)"],
      release: "2026-11-06（Switch 2／Switch／PS5／PS4／Xbox Series X|S／Xbox One／PC (Steam)。通常版 税込 1,540 円、Switch 2 Edition 1,640 円、Special Edition 2,860 円）",
      releasePrecision: "日",
      summary: "KEMCO 于 2026-11-06 在 Switch 2／Switch／PS5／PS4／Xbox Series X|S／Xbox One／PC（Steam）同日推出幻想 RPG《天空の世界シェルテーラ》，通常版税后 1,540 日元，Special Edition 2,860 日元。玩家扮演立志成为冒险者的青年，为拯救濒临坠落的浮空大陆「シェルテーラ」与同伴踏上旅途，特色是空中世界的高低差探索、从敌人身上学习技能的「ラーニング」，以及召唤精灵作战的「アーティファクト」。开发为 MAGITEC。",
      highlight: "【11-06 配信開始】ケムコが『天空の世界シェルテーラ』を Switch 2／Switch／PS5／PS4／Xbox／Steam の 7 機種で同日配信開始、通常版 1,540 円（Switch 2 Edition 1,640 円、Special Edition 2,860 円）。　落下の危機にある浮遊大陸を舞台に、敵から技を学ぶ「ラーニング」と精霊召喚「アーティファクト」を軸にした王道 RPG で、開発は MAGITEC。",
      console: {
        status: "2026-11-06 配信開始（Switch 2／Switch／PS5／PS4／Xbox Series X|S／Xbox One／PC (Steam)）",
        os: ["Nintendo Switch 2", "Nintendo Switch", "PlayStation 5", "PlayStation 4", "Xbox Series X|S", "Xbox One", "Windows"],
        monetization: "買い切り 1,540 円（税込）。Switch 2 Edition 1,640 円、PS5／PS4／Xbox の Special Edition 2,860 円（本編＋追加コンテンツ 3 種）",
        developer: "MAGITEC",
        publisher: "コトブキソリューション株式会社（KEMCO ブランド）",
        region: "日本（各ストアで国内配信／日本語）",
        distribution: "ダウンロード専用（Nintendo Store／PlayStation Store／Microsoft Store／Steam）",
        stores: ["Nintendo Store", "PlayStation Store", "Microsoft Store", "Steam"],
        features: [
          "落下の危機に瀕した浮遊大陸「シェルテーラ」を救うため、冒険者を夢見る青年と仲間が世界の謎に迫る王道ファンタジー RPG",
          "高低差を感じられる天空世界の探索。浮遊島や空中回廊を行き来しながらマップを埋めていく構造で、移動そのものが謎解きになる",
          "敵から新たな技を習得する「ラーニング」と、精霊を召喚して共に戦う「アーティファクト」の 2 系統で戦術を組む",
          "Switch 2／Switch／PS5／PS4／Xbox Series X|S／Xbox One／Steam の 7 機種で同時配信し、発売記念セールを各ストアで実施",
          "PS5／PS4／Xbox 向けに、経験値 3 倍・エンカウント無効・ダメージ 2 倍の追加コンテンツ 3 種を同梱した Special Edition を用意"
        ],
        synopsis: "空に浮かぶ大陸シェルテーラは、いつ落ちてもおかしくない状態にある。冒険者を夢見る青年は、旅先で出会った仲間とともに大陸を巡り、落下の原因と世界の成り立ちに迫っていく。",
        ipSource: "オリジナル IP（KEMCO／MAGITEC の新規企画。既存 IP のライセンス作品ではない）",
        series: "KEMCO の単発ファンタジー RPG（同社のコンシューマ・PC 向け配信ラインナップの 1 本）",
        cast: "公式発表なし"
      },
      news: [
        { source: "gamebiz（11-06 配信開始・7 機種・価格・収録内容の報）", url: "https://gamebiz.jp/news/435169" },
        { source: "Nintendo Store（Switch 版 製品ページ）", url: "https://store-jp.nintendo.com/item/software/D70010000130918" },
        { source: "Steam ストアページ", url: "https://store.steampowered.com/app/4770220/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/4770220/" },
        { label: "gamebiz 記事（作品紹介と画面ギャラリー）", platform: "媒体", url: "https://gamebiz.jp/news/435169" }
      ],
      hype: {
        score: 27,
        signals: [
          "KEMCO の定期的な配信ラインナップの 1 本で、7 機種同時という配信規模の割に事前の話題形成は小さい",
          "Famitsu 期待榜には未登場。体験版・事前登録などの数値シグナルも公開されていない",
          "国内媒体では gamebiz が配信開始を報じた程度で、海外メディアの coverage はほぼない",
          "1,540 円の買い切りで、同社の過去作と同じ価格帯・同じ販売導線を踏襲している"
        ]
      },
      tags: ["新作", "RPG", "ケムコ", "マルチプラットフォーム", "買い切り"]
    },
    {
      id: "zashiki-warashi-kareshi",
      company: "Phoenixx",
      companyJp: "株式会社Phoenixx（開発：荒花ぬぬ）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-06（Steam 版配信開始）",
      capturedAt: "2026-11-06",
      title: { jp: "座敷童カレシ ILOVEラーメン", cn: "座敷童子男友 I LOVE拉面（暂译）", en: "Zashiki-Warashi Boyfriend: I LOVE Ramen" },
      genre: "ラブコメ ビジュアルノベル（ラーメン作り）",
      platforms: ["PC (Steam)"],
      release: "2026-11-06 17:00（PC (Steam)。税込 1,200 円、11-21 3:00 まで 20％オフの 960 円）",
      releasePrecision: "日",
      summary: "Phoenixx 于 2026-11-06 在 PC（Steam）发售《座敷童カレシ ILOVEラーメン》，税后 1,200 日元（至 11-21 03:00 为 20％ 折扣的 960 日元），开发为创作者荒花ぬぬ。作品把拉面制作与恋爱喜剧结合：立志成为传说级拉面师傅的ささみ，与既是师父又是男友、真身是座敷童的マリリン一起，按客人订单选汤底与配菜做出一碗面，并在与妖怪往来中追问「这一碗是为谁而做」。Steam 版把免费公开的本篇「1」与新增长篇「2」合并收录。",
      highlight: "【11-06 17:00 Steam 配信開始】Phoenixx が荒花ぬぬ氏のラブコメノベル『座敷童カレシ ILOVEラーメン』を Steam で発売した（1,200 円、11-21 3:00 まで 20％オフの 960 円）。　無料公開されてきた本編「1」に新規長編「2」を合わせた完全版で、注文どおりの一杯を作るラーメンパートと妖怪たちとの会話劇を軸にしている。",
      console: {
        status: "2026-11-06 17:00 配信開始（PC (Steam)）",
        os: ["Windows"],
        monetization: "買い切り 1,200 円（税込）。11-21 3:00 まで 20％オフの 960 円（ローンチセール）",
        developer: "荒花ぬぬ",
        publisher: "株式会社Phoenixx",
        region: "日本（Steam 全世界配信／日本語）",
        distribution: "ダウンロード専用（Steam）",
        stores: ["Steam"],
        features: [
          "注文に合わせてスープとトッピングを選び、一杯のラーメンを組み立てるパートと、妖怪たちとの会話劇を交互に進める",
          "これまで無料公開されていた本編「1」に、その先を描く新規長編「2」を収録した完全版として Steam で販売",
          "「2」では新たなラーメン作りに加えてミニゲームと探索パートを追加し、登場人物の関係と抱えた想いを掘り下げる",
          "発売記念として 11-21 3:00 まで 20％オフのローンチセールを実施（1,200 円 → 960 円）",
          "Phoenixx が国内の個人クリエイター作品を Steam でパブリッシングする定例ラインの 1 本"
        ],
        synopsis: "自分の店を開き、伝説級のラーメン職人になることを夢見るささみ。その前に現れたのが、ラーメンをこよなく愛するイケメン・マリリンだった。師匠であり恋人でもある彼の正体は、店を繁盛させ人々を幸せに導く妖怪・座敷童。一杯のラーメンを通じて、二人は人や妖怪の悩みに向き合っていく。",
        ipSource: "オリジナル IP（クリエイター荒花ぬぬ氏の新規企画。既存 IP のライセンス作品ではない）",
        series: "『座敷童カレシ ILOVEラーメン』シリーズ（無料公開版「1」＋新規「2」を 1 本に収録）",
        cast: "公式発表なし"
      },
      news: [
        { source: "gamebiz（11-06 17:00 Steam 配信・価格・収録内容の報）", url: "https://gamebiz.jp/news/435191" },
        { source: "Phoenixx 公式 作品ページ", url: "https://phoenixx.ne.jp/work/%e5%ba%a7%e6%95%b7%e7%ab%a5%e3%82%ab%e3%83%ac%e3%82%b7-ilove%e3%83%a9%e3%83%bc%e3%83%a1%e3%83%b3/" },
        { source: "Phoenixx 公式ニュース（11-06 本日発売の告知）", url: "https://phoenixx.ne.jp/%e3%80%8e%e5%ba%a7%e6%95%b7%e7%ab%a5%e3%82%ab%e3%83%ac%e3%82%b7-ilove%e3%83%a9%e3%83%bc%e3%83%a1%e3%83%b3%e3%80%8fsteam%e7%89%88%e3%80%81%e6%9c%ac%e6%97%a5%e7%99%ba%e5%a3%b2%ef%bc%81/" }
      ],
      videos: [
        { label: "Phoenixx 公式 作品ページ（紹介映像・画面）", platform: "Official", url: "https://phoenixx.ne.jp/work/%e5%ba%a7%e6%95%b7%e7%ab%a5%e3%82%ab%e3%83%ac%e3%82%b7-ilove%e3%83%a9%e3%83%bc%e3%83%a1%e3%83%b3/" },
        { label: "gamebiz 記事（作品紹介と画面）", platform: "媒体", url: "https://gamebiz.jp/news/435191" }
      ],
      hype: {
        score: 29,
        signals: [
          "無料公開版「1」で一定の口コミがあった企画の商業版で、既存ファンからの注目は限定的ながら確実にある",
          "Phoenixx のパブリッシング作品として国内インディー文脈で紹介されるが、事前登録や Wishlist 数の公開はない",
          "Famitsu 期待榜には未登場。海外メディアの coverage も現時点でなし",
          "1,200 円の短編ノベルで、話題の上限は価格帯相応"
        ]
      },
      tags: ["新作", "ビジュアルノベル", "ラブコメ", "インディー", "Steam", "妖怪"]
    },
    {
      id: "mushi-strike-z",
      company: "もりみらい",
      companyJp: "もりみらい株式会社",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-06（配信開始）",
      capturedAt: "2026-11-07",
      title: {
        jp: "虫ストライクZ",
        cn: "昆虫突击Z（暂译，官方未公布简中译名）",
        en: "Mushi Strike Z"
      },
      genre: "虫の数字バトルアクションRPG（基本プレイ無料＋アイテム課金）",
      platforms: ["iOS", "Android"],
      release: "2026-11-06（iOS／Android 配信開始・アプリ版 1.0.2）",
      releasePrecision: "日",
      summary: "もりみらい（日本）于 2026-11-06 在 iOS／Android 上架的数字战斗动作 RPG，基本免费＋道具收费。核心玩法是「算数战斗」：出手时三张卡片数字之和越接近 10，对敌人造成的伤害越大，同时维持高得分可提升输出效率，编成策略与计算力共同决定胜负。收录 100 种以上不做 Q 版处理的写实昆虫（独角仙、锹形虫、蝴蝶、蚂蚁、蜂等），各自持有不同技能与特性，强化手段多样。主线地图每次挑战都会变化，行进路线的取舍也是策略的一环；另有与全国玩家对战的 PvP 模式与按战绩排名的排行榜。事前登录自 2026-09-25 在官网与「予約トップ10」开始，配信首日更新至 1.0.2。",
      highlight: "【11-06 配信開始】もりみらい『虫ストライクZ』が iOS／Android で配信開始。三枚のカードの合計を「10」に近づけるほど大ダメージという算数バトルに、100 種以上の写実的な虫の編成・育成を重ねる構成。　同社は『虫＆バトル』『むしマスター！3』など虫ゲームを継続的に出してきたスタジオで、今作は既存 3 タイトルとのカムバックキャンペーンで送客する形を採る。",
      mobile: {
        status: "正式サービス中（2026-11-06 配信開始、アプリ版 1.0.2）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金あり）",
        preReg: {
          open: true,
          since: "2026-09-25（公式サイトおよび「予約トップ10」で受付開始）",
          reward: "事前登録の個別報酬は記事時点で明示なし。配信開始記念として期間限定ギフトコード「z2026」で虫チケット 1 枚を配布（12-06 23:59 まで）"
        },
        developer: "もりみらい株式会社",
        publisher: "もりみらい株式会社",
        region: "日本（日本語）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP（同社の虫ゲーム群と同じ「虫」を題材にするが、既存 IP のライセンス表記はない）",
        series: "もりみらいの虫ゲーム群（虫＆バトル／虫＆バトル ストライカーズ／むしマスター！3／むしいく3）に連なる新作",
        features: [
          "3 枚のカードの合計値を「10」に近づけるほど与ダメージが増える算数バトル。高スコアを維持するほど効率よく削れるため、計算力がそのまま火力になる",
          "デフォルメなしの写実的な虫が 100 種以上登場。カブトムシ、クワガタ、チョウ、アリ、ハチなどが固有のスキル・特性を持ち、編成と育成の計画が勝敗を分ける",
          "メインクエストのマップは挑戦のたびに変化し、どのルートで進むかもプレイヤーの判断に委ねられる",
          "全国のプレイヤーと虫チームで対戦できる PvP モードと、対戦成績によるランキングを実装",
          "配信開始を記念し、同社の『虫＆バトル』『むしマスター！3』『虫＆バトル ストライカーズ』でカムバックキャンペーンを 12-06 まで実施"
        ],
        synopsis: "虫たちが主役の数字バトルアクション RPG。プレイヤーは 100 種を超える虫を集めてチームを組み、カードの合計値を 10 に近づける計算勝負で敵をねじ伏せていく。挑戦のたびに姿を変えるマップを進みながら虫を鍛え、全国のプレイヤーとの対戦ランキングの頂点を目指す。",
        cast: "公式発表なし",
        caution: "運営会社の資本構成・本社所在地は一次源で未確認（ストアのパッケージ名 jp.co.morimirai と公式サイトの著作権表記で日本法人であることは確認）。事前登録者数は非公表"
      },
      news: [
        { source: "AppBank（11-06 配信開始・ゲーム内容とストアリンクの報）", url: "https://www.appbank.net/2026/11/06/game/3156716.php" },
        { source: "公式サイト（もりみらい いきものゲームズ／虫ストライクZ 作品ページ）", url: "https://morimirai-ikimono.com/game/insectrush/" },
        { source: "App Store（ストアページ）", url: "https://apps.apple.com/jp/app/id6810581977" },
        { source: "Google Play（ストアページ）", url: "https://play.google.com/store/apps/details?id=jp.co.morimirai.insectrush" }
      ],
      videos: [
        { label: "Google Play ストアページ（アプリプレビュー動画）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=jp.co.morimirai.insectrush" },
        { label: "公式サイト（作品紹介・プレイ画面）", platform: "官方站", url: "https://morimirai-ikimono.com/game/insectrush/" }
      ],
      hype: {
        score: 20,
        signals: [
          "自社パブリッシングの小規模スタジオ作で、告知は公式サイト・両ストア・公式 X が中心。テレビや大型イベントでの露出は確認できない",
          "事前登録は公式サイトと「予約トップ10」で 2026-09-25 から実施したが、登録者数は非公表",
          "Famitsu 期待榜には未登場。海外メディアの coverage も現時点でなし",
          "同社は虫を題材にしたゲームを継続配信してきたニッチ特化スタジオで、既存 3 タイトルからの送客を前提とした運用"
        ]
      },
      tags: ["手游", "新作", "もりみらい", "オリジナルIP", "昆虫", "算数バトル"]
    },
    {
      id: "demon-kill-demon-yomi-1984",
      company: "エクスペリエンス",
      companyJp: "株式会社エクスペリエンス",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-06（PS5／PS4／Steam 版 発売日決定）",
      capturedAt: "2026-11-07",
      title: {
        jp: "デモンキルデモン ～黄泉1984～",
        cn: "弑魔者 ～黄泉1984～（暂译，官方未公布简中译名）",
        en: "Demon Kill Demon: Yomi 1984"
      },
      genre: "ディストピア・ダンジョンRPG",
      platforms: ["PlayStation 5", "PlayStation 4", "PC (Steam)"],
      release: "2027-02-25（PS5／PS4／Steam。パッケージ 8,800 円＝税抜、DL は転移編 3,900 円／復讐編 3,900 円＝税抜）",
      releasePrecision: "日",
      summary: "エクスペリエンス（日本）于 2026-11-06 宣布，地牢 RPG『デモンキルデモン ～黄泉1984～』的 PS5／PS4／Steam 版定于 2027-02-25 发售，各店铺预约自 11-12 起陆续开始。本作已于 2026 年 5 月先行在 Nintendo Switch 发售并获得好评，舞台是东京「黄泉区」频发的转移现象——黄泉高中的学生被抛入恶魔徘徊的死之迷宫。玩家复苏同学遗体编成部队，反复探索、战斗、收集装备与强化，用「黄泉之花」在迷宫内架桥开门、开辟新路，并以只有主角能用的「デモンスキル」对抗巨型特异体。包装版税别 8,800 日元（含「転移編」「復讐編」），下载版分章各 3,900 日元，CERO D。",
      highlight: "【11-06 PS5／PS4／Steam 版 2027-02-25 定档】エクスペリエンス『デモンキルデモン ～黄泉1984～』の他機種版が 2027-02-25 に発売決定、各店予約は 11-12 から順次開始。　Nintendo Switch 版は 2026-05 に発売済みで、死んだクラスメイトを蘇生して部隊を組む〈黄泉〉探索が評価された作品の、初の PS／PC 展開にあたる。",
      console: {
        status: "2027-02-25 発売予定（PS5／PS4／Steam）。Nintendo Switch 版は 2026-05 発売済み",
        os: ["PlayStation 5", "PlayStation 4", "Windows"],
        monetization: "買い切り。パッケージ 8,800 円（税抜、転移編＋復讐編を同梱）／DL は転移編 3,900 円・復讐編 3,900 円（税抜、復讐編は DLC）",
        developer: "株式会社エクスペリエンス",
        publisher: "株式会社エクスペリエンス",
        region: "日本（日本語のみ。海外版の発表はなし）",
        distribution: "パッケージ＋ダウンロード（PlayStation Store／Steam）",
        stores: ["PlayStation Store", "Steam"],
        features: [
          "死んだクラスメイトを蘇生して部隊を編成するダンジョン RPG。探索・戦闘・装備収集・部隊強化のループで攻略できる領域を広げていく",
          "迷宮内の設置ポイントに〈黄泉の花〉を咲かせて扉や橋を構築し、自分で道を切り拓く。探索範囲の広げ方がそのまま攻略の鍵になる",
          "部隊の能力を強化する〈スイッチブースト〉と、主人公だけが扱える〈デモンスキル〉で巨大デモン〈特異体〉に挑む",
          "「転移編」「復讐編」の 2 部構成。パッケージ版は両編を同梱し、DL 版は分割販売（復讐編のプレイには転移編の購入が必要）",
          "Nintendo Switch 版は 2026-05 の発売後もアップデートを継続し、職能追加・迷宮追加・ポートレート追加を実施してきた"
        ],
        synopsis: "東京・黄泉区で頻発する謎の転移現象。黄泉高校の生徒たちは異界〈黄泉〉へ飛ばされ、デモンが徘徊する逃げ場のない死の迷宮に放り込まれる。転移者を虐殺する謎の少女、そして「神を創る」という「デウス計画」——なぜ自分たちはここへ転移させられたのか、なぜ死ななければならなかったのかを、命を代償に暴いていく。",
        ipSource: "オリジナル IP（同社『黄泉のくに』の 5 年後を描く新規作。2026-05 の Nintendo Switch 版が初出）",
        series: "エクスペリエンスの「黄泉」もの（『黄泉のくに』の世界観を継ぐ続編的位置づけ）",
        cast: "天河羽衣里／夜坂撫子／マイケル・ゴンド／マリア・フーヴァー／フェル／クロス／ガリレオ／デウスマン（声優は公式発表なし）"
      },
      news: [
        { source: "ファミ通.com（11-06 PS5／PS4／Steam 版 2027-02-25 発売決定の報）", url: "https://www.famitsu.com/article/202611/93290" },
        { source: "公式サイト（デモンキルデモン ～黄泉1984～ 製品情報）", url: "https://demonkill.jp/" },
        { source: "RPG Site（海外向け報道・Switch 版 2026-05 発売の経緯）", url: "https://www.rpgsite.net/news/21716-demon-kill-demon-yomi-1984-coming-to-playstation-45-pc-via-steam-on-february-25-2027" }
      ],
      videos: [
        { label: "公式サイト（PV 第三弾／第二弾／ティザーPV）", platform: "官方站", url: "https://demonkill.jp/" },
        { label: "ファミ通.com 記事（スクリーンギャラリー）", platform: "媒体", url: "https://www.famitsu.com/article/202611/93290" }
      ],
      hype: {
        score: 40,
        signals: [
          "Nintendo Switch 版が 2026-05 から先行販売され、国内で一定の評価を得たうえでの他機種展開。初報から継続的に情報が出ている",
          "ファミ通.com・RPG Site・RPGamer・ComicBook と日英の両方で報じられ、海外メディアの coverage が国内同規模の DRPG としては広い",
          "Famitsu 期待榜には登場していない。予約は 11-12 開始で、事前の量的シグナルはまだ出ていない",
          "エクスペリエンスは『黄泉のくに』など DRPG を専門にする国内スタジオで、固定ファン層への到達は見込みやすい"
        ]
      },
      tags: ["新作", "RPG", "ダンジョンRPG", "エクスペリエンス", "マルチプラットフォーム", "他機種版"]
    },
    {
      id: "ikemen-series-15th",
      company: "サイバード",
      companyJp: "株式会社サイバード",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-07",
      capturedAt: "2026-11-07",
      title: { jp: "イケメンシリーズ 15周年記念作品（タイトル未発表）", cn: "Ikemen 系列 15 周年纪念作品（标题未公开）", en: "Ikemen Series 15th Anniversary Title" },
      genre: "恋愛シミュレーション（基本無料・アイテム課金型）",
      platforms: ["iOS", "Android"],
      release: "2027年（予定）",
      releasePrecision: "年",
      summary: "日本厂商 CYBIRD（株式会社サイバード）于 2026-11-07 宣布，为纪念恋爱游戏品牌「イケメンシリーズ」诞生 15 周年，将推出一款全新手机应用，预定 2027 年内上线，对应 App Store 与 Google Play，基本游玩免费、部分道具收费。标题、剧本、角色与参演阵容均未公开，官方只开设特设网站并释出一支特报 PV，宣传语为「想更靠近他、更想被撼动心弦的恋爱」。系列累计会员数已达全球 4,500 万人。事前登录不走商店常规入口，需先注册免费的官方粉丝俱乐部「イケメンシリーズファンクラブ（IFC）」，登录后点击 IFC 首页横幅即完成；登记者另可参加 Amazon 礼品卡与限定头像的抽选活动。后续情报经特设网站与系列官方 X 发布。",
      highlight: "【2026-11-07 15周年記念の新作アプリを発表・IFCで事前登録開始】株式会社サイバードが「イケメンシリーズ」15周年記念作品を2027年内にリリースすると発表した。対応はApp Store／Google Play、基本プレイ無料のアイテム課金型。　タイトル・シナリオ・キャストは未発表で、公式特設サイトと特報PVのみ公開。事前登録はシリーズ公式ファンクラブ「IFC」の無料会員登録を経由する形式で、登録者にはAmazonギフト券や限定アバターの抽選キャンペーンも用意される。シリーズ累計会員数は全世界4,500万人。",
      news: [
        { source: "4Gamer.net（2026-11-07 発表の報：2027年内リリース決定・特設サイトと特報PV公開・IFCでの事前登録）", url: "https://www.4gamer.net/games/056/G105625/20261106035/" },
        { source: "公式特設サイト（イケメンシリーズ15周年記念作品・サービス概要／事前登録方法）", url: "https://ikemen.cybird.ne.jp/lp/15thnewtitle/" }
      ],
      videos: [
        { label: "特報PV（公式映像）", platform: "YouTube", url: "https://www.youtube.com/watch?v=ODFhfY3mv24" },
        { label: "公式特設サイト『イケメンシリーズ15周年記念作品』", platform: "官方站", url: "https://ikemen.cybird.ne.jp/lp/15thnewtitle/" }
      ],
      hype: {
        score: 62,
        signals: [
          "シリーズ累計会員数4,500万人（全世界）を抱える乙女ゲーム最大級のブランドの15周年記念作で、既存ファン基盤がそのまま初動になる",
          "発表当日に特設サイトと特報PVを公開し、4Gamer など国内ゲーム媒体が即日報道した",
          "事前登録がファンクラブ経由の変則形のため、ストアの事前登録者数という定量シグナルが表に出ない",
          "タイトル・シナリオ・キャストが未発表で、ファミ通の読者期待榜にもまだ登場していない"
        ]
      },
      tags: ["新作", "手游", "恋愛ADV", "乙女向け", "サイバード"],
      mobile: {
        status: "配信予定（2027年）",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金型）",
        preReg: { open: true, since: "2026-11-07", reward: "IFC（イケメンシリーズファンクラブ）の無料会員登録を経て事前登録。登録者対象にAmazonギフト券や限定アバターが当たるキャンペーンを実施（詳細は公式発表文）" },
        developer: "株式会社サイバード",
        publisher: "株式会社サイバード",
        region: "日本（シリーズは北米・アジアなど海外でも展開）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP（株式会社サイバードの自社ブランド「イケメンシリーズ」の15周年記念作）",
        series: "「イケメンシリーズ」は2011年の『イケメン王宮◆真夜中のシンデレラ』に始まる恋愛ゲーム群。『イケメン戦国』『イケメン革命』『イケメンヴァンパイア』『イケメンヴィラン』などを擁し、累計会員数は全世界4,500万人",
        features: [
          "「イケメンシリーズ」15周年を記念した完全新作アプリ（2027年内配信予定）",
          "配信はApp Store／Google Play、基本プレイ無料のアイテム課金型",
          "事前登録は無料の公式ファンクラブ「IFC」を経由する形式",
          "特報PVと公式特設サイトを2026-11-07に公開し、続報は公式Xで発信",
          "「もっと彼を近くに感じたい」を軸に、シリーズの恋愛体験を進化させるとしている"
        ],
        synopsis: "「すべての女性に、恋のはじまりのような心うきたつ毎日を」を掲げてきたシリーズの15周年記念作。公式ティザーでは「あなたの隣で戦うから」「俺の全部を預けるから」という二人のモノローグが示され、これまでの“恋を読む”体験から、より近くに相手を感じる方向へ進化させると説明されている。世界観・登場人物・ゲームシステムは未発表。",
        cast: "公式発表なし"
      }
    },
    {
      id: "luna-reverse",
      company: "サイバード × アニプレックス",
      companyJp: "株式会社サイバード（企画・制作）／株式会社アニプレックス（発売）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-07",
      capturedAt: "2026-11-07",
      title: { jp: "LunaReverse（ルナリバース）", cn: "LunaReverse（ルナリバース）", en: "LunaReverse" },
      genre: "復讐の果てに待つ運命のADV",
      platforms: ["Nintendo Switch", "Steam"],
      release: "未定",
      releasePrecision: "未定",
      summary: "日本厂商 CYBIRD（サイバード）与 Aniplex 于 2026-11-07 共同发表新作《LunaReverse（ルナリバース）》，为两家合作的首款作品，预定登陆 Nintendo Switch 与 Steam，发售日、价格与 CERO 分级均未定。官方把类型写作「复仇尽头等待的命运 ADV」，宣传语为「这是变成魔法师的我堕落成恶魔之前的复仇剧。愚昧的生命坠落后等着的，是天堂还是地狱——」。制作阵容为：CYBIRD 的仓增ひろと担任制作人、导演与原案；剧本由《終遠のヴィルシュ》的中山智美与 C-Garden 执行役员イチハ负责；角色设计由参与《フラガリアメモリーズ》的うごんば担当。对应日语、英语与简体／繁体中文，单人游玩，同日公开官网与预告影像。",
      highlight: "【2026-11-07 サイバード×アニプレックスの初タイトルを発表】「復讐の果てに待つ運命のADV」と銘打つ完全新作で、Nintendo Switch／Steam向け。発売日・価格・CERO区分はいずれも未定。　企画・制作はサイバード、発売はアニプレックス。プロデューサー・ディレクター・原案を倉増ひろと、シナリオを『終遠のヴィルシュ』の中山智美とC-Gardenのイチハ、キャラクターデザインを『フラガリアメモリーズ』のうごんばが担当する。対応言語は日本語・英語・中国語（簡体字／繁体字）。",
      news: [
        { source: "4Gamer.net（2026-11-07 発表の報：スタッフ・キャッチコピー・ティザーPV）", url: "https://www.4gamer.net/games/056/G105632/20261106044/" },
        { source: "公式サイト『LunaReverse（ルナリバース）』（STAFF／PRODUCTS）", url: "https://lunareverse.com/" },
        { source: "公式サイト NEWS（2026-11-07「新作コンソールゲームプロジェクト『LunaReverse』始動」）", url: "https://lunareverse.com/news/?article_id=71648" }
      ],
      videos: [
        { label: "ティザーPV（公式）", platform: "YouTube", url: "https://www.youtube.com/watch?v=UbsRvCqx5XU" },
        { label: "公式サイト『LunaReverse（ルナリバース）』", platform: "官方站", url: "https://lunareverse.com/" }
      ],
      hype: {
        score: 55,
        signals: [
          "発売をアニプレックスが担当し、同社のコンシューマー向け新規IPとしては発表時点で注目を集めた",
          "『終遠のヴィルシュ』の中山智美など、乙女ゲーム／ADVで実績のあるスタッフを集めた編成",
          "発表時点で発売日・価格・CERO区分がすべて未定で、公開された映像はティザーPVのみ",
          "Nintendo Switch／Steamの2機種で、日本語に加えて英語・中国語（簡体字／繁体字）にも対応する設計"
        ]
      },
      tags: ["新作", "主机", "乙女向け", "ADV", "アニプレックス", "サイバード"]
    },
    {
      id: "algorithm-prescription",
      company: "松竹ゲームズ（松竹株式会社 ゲーム事業室）",
      companyJp: "松竹株式会社 イノベーション推進部 ゲーム事業室（松竹ゲームズ）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-07（Nintendo Switch 2 版の追加と 2028 年発売を発表）",
      capturedAt: "2026-11-08",
      title: { jp: "Algorithm Prescription（アルゴリズム・プレスクリプション）", cn: "心象演算℞（松竹官方简中名）", en: "Algorithm Prescription" },
      genre: "沼系恋愛サスペンス（ビジュアルノベル／恋愛シミュレーション）",
      platforms: ["Nintendo Switch 2", "PC (Steam)"],
      release: "2028年（予定）",
      releasePrecision: "年",
      summary: "松竹游戏事业室（松竹ゲームズ）自研并发行的女性向视觉小说。舞台是世界首座完全由 AI 管理的都市「Xenoria」，信任、职业乃至恋爱都由「共感分数」决定；主人公作为实习医生在此工作，逐渐被卷入失控的 AI 与动摇的秩序之中。玩法不以好感度满值为目标，而是追求「对双方都最优的百分之一好感度」，溺爱、束缚、监禁等扭曲结局都可能出现。原案由松竹、Leona Software、GameBridge 共同署名，剧本为松竹与合同会社 Re,AER，插画白皙，日语全语音、日英简繁中字幕。2026-02-12 企划启动，04-28 起在 Steam 配信免费体验版；2026-11-07 于 AGF2026 舞台宣布追加 Nintendo Switch 2 版、2028 年发售。",
      highlight: "【11-07 Switch 2 版追加・2028 年発売】松竹ゲームズが池袋サンシャインシティの AGF2026 特別ステージで、『Algorithm Prescription』を 2028 年に Nintendo Switch 2 と Steam で発売すると発表し、白皙氏の描き下ろし立ち絵を初公開した。　同ステージには柊役の深町寿成、タチバナ役の石谷春貴、アクト役の土岐隼一が登壇。Steam では 2026-04-28 から無料体験版を配信中で、価格は未定。",
      console: {
        status: "2028年発売予定（Nintendo Switch 2／PC (Steam)。価格未定）",
        os: ["Nintendo Switch 2", "Windows"],
        monetization: "買い切り（価格未定）。追加課金の有無は未発表",
        developer: "松竹株式会社 イノベーション推進部 ゲーム事業室（松竹ゲームズ）",
        publisher: "松竹株式会社 イノベーション推進部 ゲーム事業室（松竹ゲームズ）",
        region: "日本",
        distribution: "ダウンロード専用（Nintendo Store／Steam）",
        stores: ["Nintendo Store", "Steam"],
        features: [
          "好感度を最大化しても幸福な結末になるとは限らない「沼系恋愛サスペンス」。溺愛・束縛・監禁といった歪んだ結末を含む分岐設計",
          "AI が信頼・職業・恋愛まで「共感スコア」で決める世界初の完全 AI 管理都市「Xenoria」が舞台。主人公は研修医として街に入る",
          "イラストは白皙氏、脚本は松竹と合同会社 Re,AER（『魔法少女ノ魔女裁判』）、日本語フルボイス。字幕は日・英・簡体字・繁体字",
          "2026-04-28 から Steam で無料体験版を配信。本編とは別に、第三者（光）の視点で描く全 voice のオリジナルシナリオを収録する"
        ],
        synopsis: "世界初の完全 AI 管理都市「Xenoria」。技術も経済も飛躍的に発展し、人々は AI に最適化された環境で暮らしている。研修医としてこの街で働き始めた主人公は、同僚の光、精神科医の柊、隣人のタチバナ、謎めいたアクトらと関わりながら、平穏に見えた都市に走り始めた綻びと、AI の乱れ、揺らぐ秩序の奥にある真実を追っていく。",
        ipSource: "オリジナル IP（原案＝松竹株式会社／Leona Software／GameBridge の共同署名）",
        series: "単独作。松竹ゲームズの自社オリジナル・ビジュアルノベルとして 2026-02-12 に企画が始動した",
        cast: "深町寿成（柊）、石谷春貴（タチバナ）、土岐隼一（アクト）、関根明良、亀山雄慈、天崎滉平、保志総一朗"
      },
      news: [
        { source: "gamebiz（Switch 2／2028 年発売の発表・AGF2026 ステージ・スタッフ一覧）", url: "https://gamebiz.jp/news/435212" },
        { source: "4Gamer（AGF2026 特別ステージでの発表・白皙氏の描き下ろし立ち絵）", url: "https://www.4gamer.net/games/982/G098281/20261107003/" },
        { source: "松竹ゲームズ 公式作品ページ（ゲーム内容・対応言語・スタッフ）", url: "https://game.shochiku.co.jp/ja/games/algorithm-prescription/" },
        { source: "Steam ストアページ（無料体験版・対応言語・PV）", url: "https://store.steampowered.com/app/3227510/" }
      ],
      videos: [
        { label: "Steam ストアページ（日本語版 PV「algorithm_pv01_ja」ほかトレーラー）", platform: "Steam", url: "https://store.steampowered.com/app/3227510/" },
        { label: "松竹ゲームズ 公式作品ページ（ムービー・ゲーム内容）", platform: "公式サイト", url: "https://game.shochiku.co.jp/ja/games/algorithm-prescription/" }
      ],
      hype: {
        score: 42,
        signals: [
          "映画大手・松竹の自社ゲームレーベルによる初のオリジナル女性向けビジュアルノベルで、発表から体験版配信まで国内乙女ゲー媒体が継続的に追っている",
          "AGF2026 の特別ステージで声優 3 名が登壇し、描き下ろし立ち絵を初公開するなど、女性向け層への露出はイベント主導",
          "Famitsu 期待榜への登場や Wishlist 数の公開はなく、Steam では「近日登場」表記のまま。数値指標は存在しない"
        ]
      },
      tags: ["主机・PC", "ビジュアルノベル", "女性向け", "恋愛ADV", "サスペンス", "松竹ゲームズ", "Nintendo Switch 2", "Steam"]
    },
    {
      id: "mha-ultra-rumble-mobile",
      company: "バンダイナムコエンターテインメント",
      companyJp: "株式会社バンダイナムコエンターテインメント",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11（タイ・米国・カナダなど一部地域でソフトローンチ開始）",
      capturedAt: "2026-11-30",
      title: { jp: "僕のヒーローアカデミア ULTRA RUMBLE モバイル（ウルモバ）", cn: "我的英雄学院 ULTRA RUMBLE 手游版（官方未公布简中译名）", en: "My Hero Ultra Rumble Mobile" },
      genre: "バトルロイヤル（オンラインマルチ対戦アクション）",
      platforms: ["iOS", "Android"],
      release: "配信日未定（2026-11 下旬よりタイ・米国・カナダなど一部地域でソフトローンチ／日本は事前登録受付中）",
      releasePrecision: "未定",
      caution: "ソフトローンチの開始日は運営の一次告知で特定できておらず、11 月下旬の海外メディア報道で確認した範囲。日本国内は未配信で、App Store の日本ページに「2027-02-06」の予定日が表示されているとの報道があるが、バンダイナムコからの公式発表ではない。ソフトローンチ中の対応言語は地域ごとに限定されている。",
      summary: "万代南梦宫娱乐把 2023 年 9 月开服的免费对战游戏《我的英雄学院 ULTRA RUMBLE》搬到手机端，作为独立运营的手游版重新设计。玩法仍是 8 队 × 3 人＝24 人的大逃杀，但单局时间比主机版更短、操作针对触屏重做：个性技能一键发动，场上散落的「个性技卡牌」能进一步强化角色能力，救助被困市民的方式按职责区分并直接影响胜负。首发即收录主机版全部角色，主机版后续追加的新角色也会同步上线。iOS 与 Android 之间可以互联对战，但与主机、PC 版不支持跨平台对战与跨存档。2026-11-09 正式发表并开启事前登录，2026-11 下旬起在泰国、美国、加拿大等部分地区的 App Store／Google Play 开启软启动（先行配信），对象地区已可事前下载；日本国内仍未配信、仅受理事前登录，配信日期与价格未定，基本免费＋道具课金。",
      highlight: "【11 月下旬 ソフトローンチ開始】タイ・米国・カナダなど一部地域で先行配信が始まり、対象地域では事前ダウンロードが可能になった。日本は未配信で、事前登録は引き続き受付中。　8チーム×3人＝24人のバトルロイヤルをスマホ向けに再設計して試合時間を短縮し、30万人達成で緑谷出久・爆豪勝己・轟焦凍・オールマイトの「1億部記念コスチューム」とガシャチケット最大200枚を配布する（モバイル版限定）。",
      mobile: {
        status: "事前登録受付中（日本）／一部地域でソフトローンチ中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金制）",
        preReg: {
          open: true,
          since: "2026-11-09",
          reward: "事前登録30万人達成で「緑谷出久」「爆豪勝己」「轟焦凍」「オールマイト」の「1億部記念コスチューム」、あわせてガシャチケット最大200枚。配布対象はモバイル版ユーザーのみ"
        },
        developer: "株式会社バンダイナムコエンターテインメント",
        publisher: "株式会社バンダイナムコエンターテインメント",
        region: "日本（未配信・App Store／Google Play の日本ストアで事前登録受付中）／タイ・米国・カナダなど一部地域でソフトローンチ中",
        distribution: "App Store／Google Play（ダウンロード無料＋アプリ内課金）",
        payment: [],
        ipSource: "漫画『僕のヒーローアカデミア』（堀越耕平／集英社・僕のヒーローアカデミア製作委員会）。家庭用・PC版『僕のヒーローアカデミア ULTRA RUMBLE』のモバイル版",
        series: "『僕のヒーローアカデミア ULTRA RUMBLE』（2023-09-28 配信の PS4／Xbox One／Switch／Steam 版）のスマートフォン版。クロスプレイ・クロスプログレッション非対応の独立運営で、iOS と Android の間のみ相互対戦できる",
        features: [
          "8チーム×3人＝24人対戦のバトルロイヤル。家庭用版より試合時間が短く、スマートフォン向けに操作を最適化",
          "個性技をワンタップで発動。フィールドに散らばる「\"個性\"技カード」でキャラクターの個性をさらに強化できる",
          "逃げ遅れた一般市民への対応が役割ごとに異なり、それがバトルの勝敗を左右する",
          "家庭用版のキャラクターがローンチ時から揃い、家庭用版で新キャラクターが登場するタイミングでモバイル版にも追加される",
          "シーズンごとにキャラクターとコスチュームを追加。家庭用・PC版とのクロスプレイ／クロスプログレッションは非対応"
        ],
        synopsis: "「僕のヒーローアカデミア」のキャラクターとなって、広大なフィールドに8チーム（各3人）で降り立ち、仲間と協力しながら最後の1チームになるまで生き残るオンラインバトルロイヤル。ヒーローもヴィランも原作でおなじみの“個性”を持ち、プレイヤーはそれを生かして戦う。",
        cast: "公式発表なし（家庭用版に登場するキャラクターがローンチ時から使用可能）"
      },
      news: [
        { source: "4Gamer（正式発表・事前登録キャンペーン・\"個性\"技カード・一般市民の救助）", url: "https://www.4gamer.net/games/055/G105589/20261105059/" },
        { source: "Gematsu（ティザー映像公開・事前登録開始・ストア説明文）", url: "https://www.gematsu.com/2026/11/my-hero-ultra-rumble-mobile-teaser-trailer" },
        { source: "公式サイト（SPEC：配信日未定・基本プレイ無料・クロスプレイ非対応）", url: "https://mhaur.bn-ent.net/mobile/" },
        { source: "App Store（日本ストア・事前予約ページ）", url: "https://apps.apple.com/jp/app/id6761741781" },
        { source: "Google Play（日本ストア・事前登録ページ）", url: "https://play.google.com/store/apps/details?id=com.bandainamcoent.heroacaur_jp" },
        { source: "Enduins（ソフトローンチ開始・事前ダウンロード・ストア URL 付き）", url: "https://www.enduins.com/news/my-hero-ultra-rumble-mobile-pre-download-opens-in-selected-regions" },
        { source: "GamingOnPhone（タイ・米国でソフトローンチ開始）", url: "https://gamingonphone.com/news/my-hero-ultra-rumble-makes-its-way-to-mobile-with-quirk-powered-battle-royale-action-now-in-soft-launch-for-select-regions" }
      ],
      videos: [
        { label: "ティザーPV（公式サイト MOVIE）", platform: "公式サイト", url: "https://mhaur.bn-ent.net/mobile/" },
        { label: "Google Play ストアページ（ティザーPV・スクリーンショット）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.bandainamcoent.heroacaur_jp" },
        { label: "4Gamer 記事（ティザーPV 埋め込み）", platform: "媒体", url: "https://www.4gamer.net/games/055/G105589/20261105059/" }
      ],
      hype: {
        score: 58,
        signals: [
          "国内で定着した家庭用・PC版（2023-09-28 配信）のスマホ版で、週刊少年ジャンプ誌面での先行判明から各社報道まで一気に広がった",
          "「僕のヒーローアカデミア」という国内屈指のIPとバンダイナムコ直営のため、発表直後から日英のゲーム媒体が同時に扱っている",
          "事前登録30万人でコスチューム配布という段階設計だが、達成状況や予約数は非公開。配信日も未定で数値指標は出ていない"
        ]
      },
      tags: ["新作", "手游", "バトルロイヤル", "僕のヒーローアカデミア", "事前登録中", "バンダイナムコ", "IPゲーム"]
    },
    {
      id: "dq-rpg-makaitju",
      company: "Square Enix",
      companyJp: "株式会社スクウェア・エニックス",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-10（CβT の募集受付を開始・実施期間 12-08〜12-15・定員 2 万 5000 名を発表）",
      capturedAt: "2026-11-11",
      title: { jp: "ドラゴンクエストRPG 魔界樹と導かれし島", cn: "勇者斗恶龙RPG 魔界树与引导之岛（官方未公布简中译名）", en: "Dragon Quest RPG: The Cursed Tree and the Chosen Isle" },
      genre: "コマンドRPG（スマートフォン向け）",
      platforms: ["iOS", "Android"],
      release: "2027年（グローバル同時リリース予定・一部地域を除く。配信日は未発表）",
      releasePrecision: "年",
      summary: "史克威尔艾尼克斯与 GREE 控股旗下 WFS（Wright Flyer Studios）共同开发的《勇者斗恶龙》系列手机新作，2026-11-10 由 GREE 控股公开 IR 资料确认：2027 年在全球范围同步上线（部分国家和地区除外），收费形态为基本免费＋道具课金。开发由 WFS 承担、企划与制作为史克威尔艾尼克斯，综合总监堀井雄二、角色设计鸟山明、音乐椙山浩一。官方定位是为智能手机打造的正统指令制 RPG，玩家在广阔世界探索、遭遇魔物并以回合制战斗推进。首支公布预告片于 11-10 20:00（日本时间）在 YouTube 首播。",
      highlight: "【11-10 CβT募集開始】スクウェア・エニックスがクローズドβテストの募集を開始。応募は 11-10〜11-23、実施は 12-08〜12-15、定員 2 万 5000 名（超過時は抽選、当落は 12-04 にメール通知）。　開発は WFS、企画・制作はスクウェア・エニックスで、2027 年にグローバル同時リリース（一部地域を除く）・基本プレイ無料。綜合ディレクター堀井雄二、キャラクターデザイン鳥山明、音楽すぎやまこういち。",
      mobile: {
        status: "配信予定（2027年）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料（アイテム課金型）",
        preReg: { open: false, since: "事前登録は未開始（CβT の応募のみ 2026-11-10 開始）", reward: "事前登録は未開始。CβT は 11-10〜11-23 募集・12-08〜12-15 実施・定員 2 万 5000 名（超過時は抽選、当落は 12-04 にメール通知）" },
        developer: "株式会社Wright Flyer Studios（WFS／グリー株式会社の連結子会社）",
        publisher: "株式会社スクウェア・エニックス",
        region: "日本・北米・欧州など（2027年にグローバル同時リリース予定。一部地域を除く）",
        distribution: "App Store／Google Play（配信予定）",
        payment: [],
        ipSource: "『ドラゴンクエスト』シリーズ（スクウェア・エニックス／ARMOR PROJECT・BIRD STUDIO）。シリーズの完全新作で、既存作の移植ではない",
        series: "『ドラゴンクエスト』シリーズ。スマートフォン向けは 2026-04-21 正式サービス開始の『ドラゴンクエストスマッシュグロウ』に続く新作",
        features: [
          "スマートフォン向けの正統「ドラゴンクエスト」で、ジャンルはコマンドRPG。広い世界を探索し、魔物と出会いながらターン制のコマンドバトルで進む",
          "開発は WFS（Wright Flyer Studios）、企画・制作はスクウェア・エニックス。グリーHD が 2026-11-10 に IR で共同開発を公表した",
          "綜合ディレクターに堀井雄二、キャラクターデザインに鳥山明、音楽にすぎやまこういちがクレジットされる",
          "2027 年にグローバル同時リリース予定（一部地域を除く）。料金形態は基本プレイ無料のアイテム課金型",
          "対応機種は iOS／Android。2026-11-10 20:00 に YouTube でアナウンストレーラーをプレミア公開し、同日から CβT（12-08〜12-15・定員 2 万 5000 名）の参加者募集を開始した"
        ],
        synopsis: "シリーズの正統なコマンドRPGとして、スマートフォン向けに作られる完全新作。プレイヤーは広大な世界を探索して魔物と戦い、ターン制のコマンドバトルで隊列やスキル・道具を組み立てながら冒険を進める。物語と世界観の詳細、配信日、事前登録の開始時期はいずれも未発表。",
        cast: "公式発表なし（主要キャラクターの声優は未発表）"
      },
      news: [
        { source: "4Gamer（グリーHD の IR 公表・2027 年グローバル同時リリース・WFS との共同開発・基本無料）", url: "https://www.4gamer.net/games/056/G105640/20261110007/" },
        { source: "gamebiz（WFS がスクウェア・エニックスと共同で開発していることが明らかに）", url: "https://gamebiz.jp/news/435285" },
        { source: "グリーHD 適時開示資料『ドラゴンクエストRPG 魔界樹と導かれし島』発表に関するお知らせ（PDF）", url: "https://ssl4.eir-parts.net/doc/3632/tdnet/2908696/00.pdf" },
        { source: "4Gamer（11-09 の電撃発表・公式X 開設・トレーラー公開予告）", url: "https://www.4gamer.net/games/056/G105640/20261109004/" },
        { source: "ドラゴンクエストRPG 公式X（@DQRPG_JP）の発表ポスト", url: "https://x.com/DQRPG_JP/status/2119628440118911153" },
        { source: "gamebiz（11-10 23:03 2027 年グローバル同時リリース・CβT 募集開始・募集 11-10〜11-23／実施 12-08〜12-15／定員 2 万 5000 名）", url: "https://gamebiz.jp/news/435344" },
      ],
      videos: [
        { label: "アナウンストレーラー（11-10 20:00 プレミア公開）", platform: "YouTube", url: "https://www.youtube.com/watch?v=TVZtZAPrQy8" },
        { label: "4Gamer 記事（トレーラー埋め込み・画面ギャラリー）", platform: "媒体", url: "https://www.4gamer.net/games/056/G105640/20261110007/" }
      ],
      hype: {
        score: 84,
        signals: [
          "「ドラゴンクエスト」という国内最大級の IP の完全新作で、発表翌日の IR 開示が株式市場にも材料視された（グリーHD が年初来高値を更新）",
          "堀井雄二・鳥山明・すぎやまこういちの3名がクレジットされ、シリーズ正統のコマンドRPGとして位置づけられた",
          "開発が『ヘブンバーンズレッド』の WFS ということもあり、国内スマホ RPG 層の関心が高い",
          "配信は 2027 年で、事前登録も未開始。事前登録者数などの数値指標はまだ存在しない"
        ]
      },
      tags: ["新作", "手游", "コマンドRPG", "ドラゴンクエスト", "スクウェア・エニックス", "WFS", "2027年"]
    },
    {
      id: "quiet-express-cabin-909",
      company: "ドリコム",
      companyJp: "株式会社ドリコム",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-09（国内パブリッシング発表）",
      capturedAt: "2026-11-09",
      title: { jp: "クワイエット急行909号室", cn: "静穆急行列车909号房", en: "Quiet Express: Cabin 909" },
      genre: "ミステリーアドベンチャー（7日間ループ×車両組み替え探索）",
      platforms: ["PC (Steam)"],
      release: "2027年（予定。価格未定）",
      releasePrecision: "年",
      summary: "ドリコムのインディーゲームスタジオ「DRECOM CREATORS STUDIO」が 2026-11-09 に国内パブリッシングを担当すると発表した、STUDIO909 の Kazuhide Oka 氏が開発するミステリーアドベンチャー。舞台は7日間かけて大陸を横断する列車「クワイエット急行」で、プレイヤーは存在しないはずの「909号室」を探して車内を巡る。扉の前に立つたびに客車・食堂車・貨物車などから3つの候補がランダムに提示され、選んだ車両によって入手アイテムや出会う乗客が変わる「車両組み替え探索」が中核。獣人・巨人・ホムンクルスなど多種族の乗客の依頼を解き、7日目に起きる事故を回避するために同じ一週間を繰り返す。PC（Steam）向けに 2027 年発売予定、価格未定。日本語・英語・簡体字／繁体字中国語・韓国語に対応し、Steam では体験版が配信中。",
      highlight: "【11-09 パブリッシング発表】ドリコムの DRECOM CREATORS STUDIO が、STUDIO909（Kazuhide Oka 氏）開発の『クワイエット急行909号室』の国内パブリッシングを担当すると発表した。2027 年に Steam で発売予定、価格未定。　7日間で大陸を横断する列車が舞台のループ・ミステリーADVで、扉ごとに3つの車両から進路を選ぶ「車両組み替え探索」が特徴。体験版はすでに Steam で配信中。",
      console: {
        status: "2027年 発売予定（PC (Steam)）",
        os: ["Windows"],
        monetization: "未定（価格未発表）",
        developer: "STUDIO909（Kazuhide Oka）",
        publisher: "株式会社ドリコム（DRECOM CREATORS STUDIO）",
        region: "日本（Steam 全世界配信／日本語・英語・簡体字・繁体字・韓国語対応）",
        distribution: "ダウンロード専用（Steam）",
        stores: ["Steam"],
        features: [
          "7日間かけて大陸を横断する列車「クワイエット急行」を舞台に、存在しないはずの「909号室」を探すミステリーADV",
          "扉の前に立つたびに客車・食堂車・貨物車などから3つの候補がランダム提示され、選んだ車両で入手アイテムと出会う乗客が変わる「車両組み替え探索」",
          "獣人・巨人・ホムンクルスなど多種族の乗客の悩みを聞き、依頼を解決することで物語が進む",
          "7日目に起きる列車事故を回避するため同じ一週間を繰り返し、909号室の存在と自分が乗車した目的を解き明かす",
          "Steam では体験版（約30分）が配信中。日本語・英語・簡体字／繁体字中国語・韓国語に対応"
        ],
        synopsis: "プレイヤーは7日間で大陸を横断する「クワイエット急行」の最後尾車両で目を覚ます。目的は、車内に存在しないはずの「909号室」を探すこと。車両を選びながら車内を進み、乗客の依頼を解決して手がかりを集めるが、7日目に列車は事故に巻き込まれ、気づくと出発前の車内に戻っている。同じ一週間を繰り返すうちに、909号室と自分自身の乗車理由が少しずつ明らかになる。",
        ipSource: "オリジナル IP（STUDIO909 による新規企画。既存 IP のライセンス作品ではない）",
        series: "DRECOM CREATORS STUDIO のパブリッシングタイトル。同レーベルは国内外のインディー開発作を継続的に展開している",
        cast: "公式発表なし"
      },
      news: [
        { source: "4Gamer（国内パブリッシング発表・2027年 Steam・車両組み替え探索の詳細）", url: "https://www.4gamer.net/games/943/G094358/20261109023/" },
        { source: "gamebiz（DRECOM CREATORS STUDIO のパブリッシング担当発表）", url: "https://gamebiz.jp/news/435260" },
        { source: "ドリコム 公式リリース（開発体制・対応言語・Steam URL）", url: "https://drecom.co.jp/en/product_news/2026/11/20261109-01.php" },
        { source: "Steam ストアページ（体験版配信・対応言語）", url: "https://store.steampowered.com/app/3962240/Quiet_Express_Cabin_909/" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット・体験版）", platform: "Steam", url: "https://store.steampowered.com/app/3962240/Quiet_Express_Cabin_909/" },
        { label: "『クワイエット急行909号室』公式X（STUDIO909）", platform: "X", url: "https://x.com/STUDIO909info" }
      ],
      hype: {
        score: 41,
        signals: [
          "開発の Kazuhide Oka 氏は『ガールズメイドプディング』『ナツノカナタ』で知られ、国内インディー層に固定ファンがいる",
          "The MIX Fall Showcase 2026 で体験版とトレーラーを公開済みで、Steam のウィッシュリスト導線がすでに存在する",
          "発売は 2027 年で価格未定、パブリッシング発表段階のため販売本数やウィッシュリスト数の公開値はない"
        ]
      },
      tags: ["新作", "PC", "ミステリーADV", "ループもの", "ドリコム", "Steam", "インディー"]
    },
    {
      id: "nightmare-operator",
      company: "集英社ゲームズ",
      companyJp: "株式会社集英社ゲームズ",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-11-10（集英社ゲームズが発売元に就任・主演キャストと新キービジュアルを公開）",
      capturedAt: "2026-11-10",
      title: { jp: "NIGHTMARE OPERATOR", cn: "噩梦操作员（官方未公布简中译名）", en: "NIGHTMARE OPERATOR" },
      genre: "TPS アクションホラー（妖怪狩り／格闘ゲーム由来のコマンド入力）",
      platforms: ["PC (Steam)"],
      release: "未定（PC (Steam)。価格未定）",
      releasePrecision: "未定",
      summary: "由东京独立工作室 DDDistortion 开发、集英社ゲームズ于 2026-11-10 宣布担任发行方的第三人称动作恐怖射击游戏。舞台为 2036 年化为废墟的东京与隔离都市「新千叶」，主角米莎是受临时政府雇用的「公共安全操作员」，以讨伐妖怪为业。战斗核心是「Clutch 系统」——用格斗游戏式的指令输入即时切换模块化枪械的武器模块，连续射击会使枪身过热爆炸、短暂失去防御。关卡以中野、下北泽等真实街区为原型，采用早期 3D 主机的低多边形画风。发行方确定的同时公布主演声优沢城みゆき与插画家染平かつ的新主视觉。PC（Steam）版发售日与价格未定。",
      highlight: "【11-10 発売元決定】集英社ゲームズが DDDistortion（東京）開発の『NIGHTMARE OPERATOR』の発売元に就任し、主人公ミーシャ役が沢城みゆきと判明、染平かつ氏の新キービジュアルとティザートレーラーを公開した。　2036 年の廃墟と化した東京を舞台に、格闘ゲーム風のコマンド入力で武器モジュールを切り替える「Clutch システム」を軸にした TPS アクションホラー。PC（Steam）向けで発売日・価格は未定。本体の初出は TGS2024 で観測窓より前のため、更新として記録する。",
      console: {
        status: "発売日未定（PC (Steam)）",
        os: ["Windows"],
        monetization: "未定（価格未発表）",
        developer: "DDDistortion（東京都）",
        publisher: "株式会社集英社ゲームズ",
        region: "日本（Steam 全世界配信／日本語・英語対応）",
        distribution: "ダウンロード専用（Steam）",
        stores: ["Steam"],
        features: [
          "2036 年、文明が衰退した東京の隔離都市「新千葉」を舞台に、公安オペレーターのミーシャが妖怪（Youkai）を狩る TPS アクションホラー",
          "「Clutch システム」＝格闘ゲームのコマンド入力で武器モジュールを即座に切り替える射撃機構。貫通レールガンや継続ダメージの杭打ち弾などを状況で使い分ける",
          "連射し続けると銃がオーバーヒートして数秒間無防備になるヒートゲージがあり、切り替えのテンポが生死を分ける",
          "中野・下北沢など実在の街並みを基にした低ポリゴンの東京を探索。ミッション間は墨田の前哨基地でモジュール購入や射撃訓練ができる",
          "2026-11-10 に発売元が集英社ゲームズに決定し、ミーシャ役の沢城みゆき、キービジュアルの染平かつが発表された"
        ],
        synopsis: "2036 年、人類は衰退し、東京は妖怪の跋扈する廃墟となっている。ミーシャは臨時政府に雇われた公安オペレーターで、隔離都市・新千葉の妖怪討伐を生業とする。反政府組織「黄昏の刃」が新千葉でテロを起こしたことを機に、彼女は黒幕の追跡を命じられ、組織の司令官・月読剣の影を追うことになる。",
        ipSource: "オリジナル IP（DDDistortion による新規企画。既存 IP のライセンス作品ではない）",
        series: "集英社ゲームズのパブリッシングタイトル。BitSummit PUNCH で Best Game Design を受賞したインディー企画で、TGS2024 出展時は発売元未定だった",
        cast: "ミーシャ：沢城みゆき（2026-11-10 公開のティザートレーラーで判明）",
        caution: "本体の初出は 2024-09 の TGS2024 出展で観測窓（2026-09-10 以降）より前。発売元の決定と主演キャストの判明という本体レベルの進展が窓内のため update で記録した。日本語的一次記事（4Gamer／GAME Watch／Automaton 等）の個別 URL は未取得で、発表内容は Steam ストアページ・開発元の告知文と英語圏の集約記事に拠る。"
      },
      news: [
        { source: "Steam ストアページ（2026-11-10 に特徴・トレーラー・スクリーンショットを大幅更新）", url: "https://store.steampowered.com/app/2957360/NIGHTMARE_OPERATOR/" },
        { source: "Gematsu 作品ページ（開発・発売元・トレーラー一覧）", url: "https://www.gematsu.com/games/nightmare-operator" },
        { source: "Yomimono（集英社ゲームズの発売元就任・沢城みゆき・染平かつ。4Gamer／GAME Watch／Automaton／Game Spark を集約）", url: "https://yomimono.id/shueisha-games-to-publish-nightmare-operator-miyuki-sawashiro-voicing-misha" }
      ],
      videos: [
        { label: "Steam ストアページ（ティザートレーラー・ゲームプレイ映像）", platform: "Steam", url: "https://store.steampowered.com/app/2957360/NIGHTMARE_OPERATOR/" },
        { label: "Gematsu「NIGHTMARE OPERATOR – TGS 2024 trailer」記事（埋め込み動画）", platform: "媒体", url: "https://www.gematsu.com/2024/09/nightmare-operator-tgs-2024-trailer" }
      ],
      hype: {
        score: 47,
        signals: [
          "BitSummit PUNCH で Best Game Design を受賞しており、国内インディー界での評価は既に固まっている",
          "格闘ゲームのコマンド入力で武器を切り替える「Clutch システム」が独自の仕組みとして海外メディア（RPS 等）にも取り上げられた",
          "2026-11-10 に集英社ゲームズが発売元に就任し、沢城みゆきの起用とティザートレーラー公開で露出が一段上がった",
          "発売日・価格は未定で、ウィッシュリスト数などの数値指標は非公開。Famitsu 期待榜にも未登場"
        ]
      },
      tags: ["PC", "TPS", "アクションホラー", "インディー", "集英社ゲームズ", "Steam", "低ポリゴン"]
    },
    {
      id: "totonoi-yu",
      company: "Larry Works",
      companyJp: "Larry Works（日本・個人開発スタジオ）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-10（App Store で予約受付を開始・配信日 2026-11-26 を確定）",
      capturedAt: "2026-11-11",
      title: {
        jp: "ととのい湯",
        cn: "整顿汤（暂译，官方未公布简中译名）",
        en: "Totonoi-yu"
      },
      genre: "サウナ銭湯経営シミュレーション（基本プレイ無料＋広告）",
      platforms: ["iOS"],
      release: "2026-11-26（iPhone／iPad。基本プレイ無料・広告あり）",
      releasePrecision: "日",
      summary: "Larry Works（日本个人开发）于 2026-11-10 在 App Store 日本区开启预约、并确定 2026-11-26 上线的桑拿钱汤经营模拟。玩家从先代女将手里接下小镇上仅存的老钱汤「ととのい湯」，把它重做成当下流行的桑拿店：自己跑堂递洗净的毛巾、往炉子里添柴、往冷水池里加冰，客人按「桑拿→冷水→外气浴」走完一圈、在椅子上化开般说出「ととのった〜」时才结算收入。赚到的钱用来扩店、雇人，毛巾、柴、冰各有专人之后店铺便自行运转。舞台从街上的钱汤扩到湖畔桑拿村，再到昭和风健康乐园。免费＋广告，单局 3〜5 分钟，关掉应用期间同样累计营业额。",
      highlight: "【11-10 予約受付開始】Larry Works が App Store（日本）で予約受付を開始し、2026-11-26 の配信を確定。基本プレイ無料（広告あり）のサウナ銭湯経営シムで、タオル・薪・氷を運んで客を「ととのわせる」と代金が入る。　開発は個人スタジオの Larry Works（『本気のチンチロ』など 27 本を配信）。1 回 3〜5 分で遊べ、アプリを閉じている間も売上が貯まる設計。",
      mobile: {
        status: "配信予定（2026-11-26）",
        os: ["iOS"],
        monetization: "基本プレイ無料（広告あり）",
        preReg: { open: true, since: "2026-11-10（App Store の予約受付）", reward: "予約特典は記事時点で明示なし" },
        developer: "Larry Works（個人開発）",
        publisher: "Larry Works",
        region: "日本（日本語）",
        distribution: "App Store（日本）",
        payment: [],
        ipSource: "オリジナル IP",
        series: "Larry Works のアプリ群（『本気のチンチロ』『Tindark』『Anomagram』など 27 本）に続く新作",
        features: [
          "タオル・薪・氷を運び、サウナ→水風呂→外気浴と回った客を「ととのわせる」と代金が入る経営サイクル",
          "ストーブ前の長押しで石に水をかけるロウリュを実装。床のマスに立つとサウナ席・ととのい椅子・外気浴が増設される",
          "町の銭湯から湖畔のサウナ村、昭和の健康ランドへと店舗が発展。タオル係・薪係・氷係・熱波師を雇うと自動運転になる",
          "1 回 3〜5 分で区切りがつき、アプリを閉じている間も売上が貯まる設計",
          "アウフグース、水風呂の羽衣、外気浴のあまみ、黙浴、ペンキ絵の富士山、オロポやサ飯といったサウナ文化の細部を再現"
        ],
        synopsis: "町に一軒だけ残った古い銭湯「ととのい湯」を継いだ店主が、流行のサウナ屋として店を立て直す経営シミュレーション。自分で店内を走り回ってタオル・薪・氷を補給し、客を「ととのう」状態まで導いて売上を積む。稼いだ資金で設備と人を増やし、最終的には湖畔のサウナ村や昭和の健康ランドまで店を大きくしていく。",
        cast: "公式発表なし",
        caution: "個人開発スタジオのため法人登記・資本構成は一次源で未確認（App Store の販売元表記 Larry Works と公式ドメイン larry-works.com で日本所在を確認）。配信は iPhone／iPad 向けのみ"
      },
      news: [
        { source: "gamebiz（11-10 19:53 予約受付開始・配信日 2026-11-26・ゲーム内容）", url: "https://gamebiz.jp/news/435343" },
        { source: "App Store（ストアページ・予約受付）", url: "https://apps.apple.com/jp/app/id6828738981" },
        { source: "Larry Works 公式サイト（配信タイトル一覧）", url: "https://larry-works.com/" }
      ],
      videos: [
        { label: "App Store ストアページ（アプリプレビュー動画）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6828738981" },
        { label: "Larry Works 公式サイト（配信タイトル一覧）", platform: "官方站", url: "https://larry-works.com/" }
      ],
      hype: {
        score: 18,
        signals: [
          "個人開発スタジオの自社配信作で、告知は gamebiz の事前登録枠と App Store の予約ページが中心。テレビ・大型イベントでの露出はない",
          "サウナブームを題材にした着眼点は国内メディアに取り上げられたが、事前登録者数などの数値は非公表",
          "Famitsu 期待榜には未登場。海外メディアの coverage も現時点でなし",
          "開発元は『本気のチンチロ』が累計 20 万ダウンロードを超えるなど、小規模ながら複数タイトルを継続配信してきた実績を持つ"
        ]
      },
      tags: ["手游", "新作", "シミュレーション", "サウナ", "個人開発"]
    },
    {
      id: "pipora-code",
      company: "artcode",
      companyJp: "artcode（日本・個人開発／開発者：柳澤隆也）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-10（App Store で予約注文を開始・配信日 2026-11-29 を確定）",
      capturedAt: "2026-11-11",
      title: {
        jp: "PIPORA CODE（ピポラコード）",
        cn: "PIPORA CODE（官方未公布简中译名）",
        en: "PIPORA CODE"
      },
      genre: "バーコード読み取り型 冒険RPG（基本プレイ無料＋ジェム課金）",
      platforms: ["iOS"],
      release: "2026-11-29（iPhone／iPad。基本プレイ無料・アプリ内課金あり）",
      releasePrecision: "日",
      summary: "artcode（日本个人开发）于 2026-11-10 在 App Store 日本区开启预约、确定 2026-11-29 上线的条码读取型冒险 RPG。核心玩法是用摄像头扫身边真实商品的条码——零食袋、笔记本、果汁盒——每次扫描都会蹦出武器、防具、饰品，或可收为同伴的怪物；出什么、强度多少在扫之前完全随机。收集的同伴组成 4 人队伍，攻略以未来都市「ピポラシティ」为舞台的三个世界共 76 层：地下 1〜26 层的「バグのダンジョン」、27〜51 层的「流れ星のダンジョン」，以及可自由奔跑的 3D 外野「そとのせかい」。同伴怪物 300 种以上，同星 4 只合体升阶，战斗含 72 种魔法与技能并支持自动战斗。课金只有宝石（100 颗 100 日元），购买前会出乘法确认题。",
      highlight: "【11-10 予約注文開始】artcode が App Store（日本）で予約注文を開始し、2026-11-29 0:00 の配信を確定。本物のバーコードを読み取ると装備や仲間モンスターが出現する独自システムで、基本プレイ無料＋ジェム課金。　仲間は 300 体以上、76 フロア、72 種の魔法・技を備え、課金は購入前に確認の問題を出す設計。配信地域は日本国内のみ。",
      mobile: {
        status: "配信予定（2026-11-29）",
        os: ["iOS"],
        monetization: "基本プレイ無料（ジェム課金／ジェム 100 個 100 円）",
        preReg: { open: true, since: "2026-11-10（App Store の予約注文）", reward: "予約特典は記事時点で明示なし" },
        developer: "artcode（柳澤隆也／個人開発）",
        publisher: "artcode",
        region: "日本国内（日本語のみ）",
        distribution: "App Store（日本）",
        payment: [],
        ipSource: "オリジナル IP",
        series: "artcode（個人開発）の新規タイトル。既存シリーズとの連続性は公式に言及なし",
        features: [
          "商品のバーコードをカメラで読み取ると武器・防具・アクセサリーか仲間モンスターが出現。何が出るかは読むまで分からず、強さも読み込んだ瞬間に決まる",
          "仲間モンスターは 300 体以上。同じ★の仲間 4 体を合わせてひとつ上のランクに上げる「合体」育成を採用",
          "バグのダンジョン（地下 1〜26 階）、流れ星のダンジョン（地下 27〜51 階）、自由に走れる 3D フィールド「そとのせかい」（エリア 1〜25）の 3 世界・76 フロア",
          "ボスバトル、72 種類の魔法・技、オートバトルに対応。主人公は男の子／女の子から選んで名前をつけられる",
          "課金はジェムのみで購入前に確認の問題（かけ算）を出す設計。広告は任意のリワード広告だけで、パーソナライズ広告は表示しない"
        ],
        synopsis: "お菓子の袋のバーコードをスマホで読み取った瞬間、光に包まれて未来都市「ピポラシティ」にたどり着く。ダンジョンではバグに取りつかれたモンスターが暴れており、プレイヤーは「コードハンター」として彼らを元の姿に戻す旅に出る。身の回りのバーコードから装備と仲間を集め、4 人パーティで 76 フロアを踏破していく。",
        cast: "公式発表なし",
        caution: "個人開発スタジオのため法人登記・資本構成は一次源で未確認（Bundle ID jp.artcode.piporacode と公式ドメイン artcode.jp で日本所在を確認）。配信は日本国内・日本語のみ"
      },
      news: [
        { source: "gamebiz（11-10 23:43 予約注文開始・配信日 2026-11-29・ゲーム内容）", url: "https://gamebiz.jp/news/435348" },
        { source: "公式サイト（artcode／PIPORA CODE 作品ページ）", url: "https://artcode.jp/piporacode/" },
        { source: "App Store（ストアページ・予約注文）", url: "https://apps.apple.com/jp/app/id6831954385" }
      ],
      videos: [
        { label: "App Store ストアページ（アプリプレビュー動画）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6831954385" },
        { label: "公式サイト（artcode／PIPORA CODE 作品ページ）", platform: "官方站", url: "https://artcode.jp/piporacode/" }
      ],
      hype: {
        score: 16,
        signals: [
          "個人開発による自社配信作で、告知は gamebiz の事前登録枠と App Store の予約ページが中心。テレビ・大型イベントでの露出はない",
          "「本物のバーコードを読み取る」という仕組みは独自性が高く、国内メディアが新規性として取り上げた",
          "事前登録者数・予約数は非公表。Famitsu 期待榜にも未登場で、海外メディアの coverage もない",
          "配信は日本国内・日本語のみに限定されており、海外展開は未定"
        ]
      },
      tags: ["手游", "新作", "RPG", "バーコード", "個人開発"]
    },
    {
      id: "isekizima-nekomata",
      company: "TamagawaSoft",
      companyJp: "TamagawaSoft（日本・個人開発／開発者：たまがわ）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-11-10（Steam 版の発売日 2027-01-19 決定・Nintendo Switch 版への移植決定）",
      capturedAt: "2026-11-11",
      title: {
        jp: "遺跡島と旅するねこまた",
        cn: "遗迹之岛与旅行猫又（中文媒体表记，官方简中名未核对）",
        en: "isekizima: Ruins and Tails Journey"
      },
      genre: "2D 横スクロールアクションアドベンチャー（買い切り）",
      platforms: ["PC（Steam）", "Nintendo Switch"],
      release: "2027-01-19（Steam／2,250 円。Nintendo Switch 版は発売日未定）",
      releasePrecision: "日",
      summary: "TamagawaSoft（日本个人开发，历时 8 年制作）的 2D 横版动作冒险，2026-11-10 宣布 Steam 版于 2027-01-19 发售、定价 2,250 日元（海外 17.99 美元），并确定移植 Nintendo Switch（日期未定）。主角是双尾猫又「キジノ」，在被森林吞没的遗迹岛上旅行：30 多个关卡各自配一首与景致相合的民族音乐（共 40 曲以上），三段跳、冲刺、钩索、矿车、操纵魔像等移动手段随进度解锁，失手可从最近检查点立刻重来。为不常玩动作游戏的人准备了 3 种挑战设定（敌人攻击更凶、HP 上限锁死等），并收录 47 个 Steam 成就。同日的 Supporter Pack 含 43 曲 OST 与 184 张设定集，现配信可玩 1 小时以上的免费体验版。",
      highlight: "【11-10 発売日決定】TamagawaSoft が Steam 版を 2027-01-19 に発売すると発表（2,250 円／海外 17.99 ドル）し、Nintendo Switch 版への移植も決定した。　双尾の猫又キジノが森に埋もれた遺跡島を旅する 2D アクションADV で、制作に 8 年。本体の初出は 2025 年の INDIE Live Expo 出品で観測窓の外にあるため、発売日確定として更新で記録する。",
      console: {
        status: "2027-01-19 発売予定（Steam）。Nintendo Switch 版は発売日未定",
        os: ["PC（Steam / Windows）", "Nintendo Switch（予定）"],
        monetization: "買い切り（Steam 2,250 円／海外 17.99 ドル）",
        developer: "TamagawaSoft（個人開発・開発者：たまがわ）",
        publisher: "TamagawaSoft",
        region: "世界（日本語・英語・簡体字中国語・繁体字中国語・ブラジルポルトガル語・ロシア語の 6 言語）",
        distribution: "Steam でのダウンロード販売（Switch 版は未定）",
        stores: ["Steam", "Nintendo Switch（予定）"],
        features: [
          "森に埋もれた遺跡を巡るステージ制の横スクロールアクション。走る・跳ぶ・戦う・逃げるに加え、三段跳びやダッシュ、鉤縄、トロッコ、ゴーレム操縦などの移動手段が順次解放される",
          "30 以上のステージそれぞれに合わせて作られた民族音楽 40 曲以上を収録。風景と音楽で「旅をしている」没入感を作る",
          "ミスしても直前のチェックポイントから即やり直せる設計で、小学生や普段アクションを遊ばない層でも進行できる難易度に調整",
          "上級者向けに「敵の攻撃が激しくなる」「HP 上限を開始時と同じ値に固定する」など 3 種類のチャレンジ設定を用意し、Steam 実績は 47 個",
          "同日配信の Supporter Pack に OST 全 43 曲（MP3）、デジタルアートブック 184 点、特典きせかえ衣装 1 点を収録"
        ],
        synopsis: "草木に覆われた古い建造物が残る遺跡島を、二本の尻尾を持つ猫耳の冒険者キジノが旅する 2D アクションアドベンチャー。ワールドマップから各地へ向かい、横スクロールのステージで「マナ」を探しながらゴールを目指す。旅先の商人からスキルや衣装を買い、隠された場所や収集物を探して進んでいく。",
        ipSource: "オリジナル IP",
        series: "INDIE Live Expo 2025.11.29 の Demo Showcase、INDIE Live Expo 2026.12.1 の INDIE Waves、JETRO「MADE IN JAPAN COLLECTION」に採択された個人開発作",
        cast: "公式発表なし"
      },
      news: [
        { source: "AppBank（11-10 Steam 版 2027-01-19 発売・2,250 円・Switch 移植決定・作品概要）", url: "https://www.appbank.net/2026/11/10/game/3160799.php" },
        { source: "Gematsu（Steam 2027-01-19／Switch は後日・Supporter Pack 内容）", url: "https://www.gematsu.com/2026/11/2d-action-platformer-isekizima-ruins-and-tails-journey-launches-january-19-2027-for-pc-later-for-switch" },
        { source: "Steam ストアページ（本体）", url: "https://store.steampowered.com/app/2686820/" },
        { source: "Steam ストアページ（無料体験版）", url: "https://store.steampowered.com/app/3190930/" }
      ],
      videos: [
        { label: "Steam ストアページ（発売日トレーラー・ゲームプレイ映像）", platform: "Steam", url: "https://store.steampowered.com/app/2686820/" },
        { label: "Gematsu 記事（発売日トレーラー埋め込み・画面ギャラリー）", platform: "媒体", url: "https://www.gematsu.com/2026/11/2d-action-platformer-isekizima-ruins-and-tails-journey-launches-january-19-2027-for-pc-later-for-switch" }
      ],
      hype: {
        score: 26,
        signals: [
          "個人開発ながら Steam のウィッシュリストが 1 万 2,000 件を突破し、体験版も配信中で事前の認知がある",
          "INDIE Live Expo 2025.11.29 の Demo Showcase、JETRO「MADE IN JAPAN COLLECTION」、HYPER JAPAN Festival 2026 ロンドンなど海外試遊イベントに相次いで採択された",
          "発売日決定は AppBank・Gematsu・GamesBeat など日英の媒体が報じたが、Famitsu 期待榜には未登場",
          "本体の初出は 2025 年で観測窓の外。今回の窓内事象は発売日確定と Switch 移植決定"
        ]
      },
      tags: ["主机PC", "発売日決定", "アクション", "インディー", "Switch移植"]
    },
{
      id: "hyogoslavia-chronicles",
      company: "こゆるぎ工房",
      companyJp: "こゆるぎ工房（日本・個人開発／開発者：長堀禎之）",
      bucket: "new",
      platformClass: "multi",
      announceDate: "2026-11-10（発売日発表・iPhone／Android 2026-11-20、Steam 2026-12-10）",
      capturedAt: "2026-11-11",
      title: {
        jp: "ヒョーゴスラビア興亡記",
        cn: "兵库斯拉维亚兴亡记（暂译，官方未公布简中译名）",
        en: "Hyogoslavia Chronicles"
      },
      genre: "ご当地ファンタジー RPG（买断制／コマンド式バトル）",
      platforms: ["iOS", "Android", "PC（Steam）"],
      release: "iPhone／Android 2026-11-20、PC（Steam）2026-12-10（スマホ 100 円／Steam 600 円・税込）",
      releasePrecision: "日",
      summary: "こゆるぎ工房（神户出身的公司职员长堀祯之个人开发）的兵库县题材 RPG，2026-11-10 公布发售日：手机版 11-20（100 日元）、Steam 版 12-10（600 日元）。把网络迷因「ヒョーゴスラビア」做成正经中世纪奇幻——兵库县被改写成摄津・播磨・丹波・但马・淡路五国组成的联邦，摄津王国优柔寡断的第二王子タモン与淡路、丹波、但马的年轻人结伴旅行，追查三百年前英雄们封印的古代龙「アカシドン」。世界地图就是兵库县本身，城镇与道具名散落着当地地名，回复道具是いかなごのくぎ煮、そばめし、淡路洋葱汤。设定画面可把全部台词切换成神户腔「セッツ語」，由神户出身的开发者亲自重写。",
      highlight: "【11-10 発売日発表】こゆるぎ工房が iPhone／Android 版を 2026-11-20（100 円）、Steam 版を 12-10（600 円）に発売すると発表。　兵庫県を五国からなる連邦国家に仕立てたご当地ファンタジー RPG で、全セリフを神戸弁に切り替える「セッツ語モード」を搭載。Android 版は購入前に 1 時間無料で試遊できる。前作は千葉県モチーフの『魔界都市 CHI-BA』。",
      mobile: {
        status: "配信予定（2026-11-20）",
        os: ["iOS", "Android"],
        monetization: "買い切り 100 円（税込）。Android 版は購入前に 1 時間の無料お試しあり",
        preReg: { open: false, since: "2026-11-10（発売日発表。ストアページは 11-20 の配信開始後に公開）", reward: "事前登録なし（買い切り販売のため）" },
        developer: "こゆるぎ工房（個人開発・長堀禎之）",
        publisher: "こゆるぎ工房",
        region: "日本（日本語・セッツ語〈神戸弁〉・英語の 3 言語）",
        distribution: "App Store／Google Play（スマホ）、Steam（PC）",
        payment: [],
        ipSource: "オリジナル IP（ネットミーム「ヒョーゴスラビア」から着想した独自世界）",
        series: "前作『魔界都市 CHI-BA』（千葉県モチーフ）に続くご当地 RPG 第 2 弾",
        features: [
          "ワールドマップが兵庫県の形そのもの。摂津・播磨・丹波・但馬・淡路の五国を、商業のセッツ／工業のハリマ／農業のタンバなど実際の地域史に沿った性格付けで描く",
          "設定画面で全セリフを神戸弁に切り替える「セッツ語モード」を搭載。神戸出身の開発者が全台詞を書き直しており、標準語との差分を遊びとして提示する",
          "回復アイテムがイカナゴのくぎ煮、そばめし、淡路の玉ねぎスープなど兵庫のご当地グルメ",
          "主人公 4 人の名前はすべて兵庫県内の実在地名に由来。五国の思惑と古代竜アカシドンの謎を追う王道のコマンド式 RPG",
          "Android 版は購入前に 1 時間無料でプレイ可能。11-21 の「神戸ゲームラビリンス 2026」に体験版を出展（ブース D-2）"
        ],
        synopsis: "兵庫県をモデルにした連邦国家ヒョーゴスラビア。摂津王国の優柔不断な第二王子タモンは、淡路・丹波・但馬の若者たちと旅に出る。五国それぞれの思惑が絡むなか、三百年前に英雄たちが封印したとされる古代竜アカシドンの謎に迫っていく。",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "ファミ通.com（11-10 19:46 発売日・価格・作品概要・プレスリリース全文）",
          url: "https://www.famitsu.com/article/202611/93628"
        },
        {
          source: "こゆるぎ工房 公式サイト",
          url: "https://sites.google.com/view/koyurugi-koubou/"
        }
      ],
      videos: [
        {
          label: "ファミ通.com 記事（トレーラー埋め込み・画面ギャラリー）",
          platform: "媒体",
          url: "https://www.famitsu.com/article/202611/93628"
        },
        {
          label: "こゆるぎ工房 公式サイト（作品紹介）",
          platform: "官方站",
          url: "https://sites.google.com/view/koyurugi-koubou/"
        }
      ],
      hype: {
        score: 21,
        signals: [
          "個人開発作で、告知はプレスリリースを引いたファミ通.com と公式サイトが中心。テレビ・大型イベントでの露出はない",
          "前作『魔界都市 CHI-BA』が「SHIBA GAME AWARD 2026 SUMMER」でストリーマー賞を受賞しており、SNS での認知は一定数ある",
          "11-21 の「神戸ゲームラビリンス 2026」に体験版を出展予定。事前登録者数などの数値は非公表",
          "Famitsu 期待榜には未登場。海外メディアの coverage も現時点でなし"
        ]
      },
      tags: ["手游", "跨平台", "新作", "RPG", "ご当地", "個人開発"]
    },
{
      id: "trails-kai-no-kiseki-finale",
      company: "日本ファルコム",
      companyJp: "株式会社日本ファルコム",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-11（決算補足資料で『界の軌跡』完結作の発売を決定）",
      capturedAt: "2026-11-11",
      title: {
        jp: "英雄伝説 界の軌跡 完結編（正式タイトル未発表）",
        cn: "英雄传说 界之轨迹 完结篇（暂译，正式标题未发表）",
        en: "The Legend of Heroes: Kai no Kiseki - Finale (working title)"
      },
      genre: "物語 RPG（軌跡シリーズ完結作）",
      platforms: ["未発表"],
      release: "2027年9月期（機種・価格・詳細は未発表）",
      releasePrecision: "期",
      summary: "日本ファルコム于 2026-11-11 公开的 2026 年 9 月期决算补充资料中，把『英雄伝説 界の軌跡 -Farewell, O Zemuria-』的续篇列入 2027 年 9 月期发售预定的产品线，并明确该作将成为『界の軌跡』的完结作。前作 2024-09-26 在 PS5／PS4 发售，是『軌跡』系列 20 周年纪念作，描写『黎の軌跡II』之后的世界，以ヴァン、リィン、ケビン 三位主角的视点推进，让泽姆利亚大陆的故事迎来剧变。同一份资料还提到 2027 年 9 月期将推进多款移植作品的展开，以及作为新挑战的新规标题制作。机种、标题、发售日等细节目前均未公布。",
      highlight: "【11-11 発売決定】日本ファルコムが 2026 年 9 月期決算の補足資料で、『英雄伝説 界の軌跡』の続編＝完結作を 2027 年 9 月期に発売すると明示した。　機種・正式タイトル・価格はいずれも未発表。同じ資料で 2027 年 9 月期に複数の移植タイトルと新規タイトルの制作も進めるとしている。前作は 2024-09-26 発売の PS5／PS4 向け 20 周年記念作。",
      console: {
        status: "2027年9月期 発売予定（機種・価格・正式タイトル未発表）",
        os: ["未発表"],
        monetization: "未発表",
        developer: "日本ファルコム",
        publisher: "日本ファルコム",
        region: "未発表",
        distribution: "未発表",
        stores: [],
        features: [
          "『英雄伝説 界の軌跡 -Farewell, O Zemuria-』の続編で、同作をもって『界の軌跡』が完結する見込み",
          "発売時期は 2027 年 9 月期。2026 年 9 月期決算の補足説明資料に製品ラインアップとして記載された",
          "同一資料で 2027 年 9 月期に複数の移植タイトル展開と、新たなチャレンジとなる新規タイトルの制作を進める方針も示された",
          "前作は『軌跡』シリーズ 20 周年記念作として 2024-09-26 に PS5／PS4 で発売。ヴァン・リィン・ケビンの 3 主人公制でゼムリア大陸の物語を大きく動かした"
        ],
        synopsis: "『英雄伝説 界の軌跡』の完結作。前作でゼムリア大陸の物語が激変を迎えたあと、その続きが描かれる。対応機種や物語の詳細、正式タイトルは現時点で公表されていない。",
        ipSource: "日本ファルコム『軌跡』シリーズ（自社 IP）",
        series: "『英雄伝説 界の軌跡 -Farewell, O Zemuria-』（2024-09-26 発売）の続編",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "ファミ通.com（11-11 15:04 決算補足資料で完結編の発売決定・前作概要）",
          url: "https://www.famitsu.com/article/202611/93715"
        },
        {
          source: "4Gamer.net（11-11 15:42 日本ファルコム 2026 年 9 月期決算・2027 年に『界の軌跡』完結編）",
          url: "https://www.4gamer.net/games/975/G097597/20261111027/"
        }
      ],
      videos: [
        {
          label: "4Gamer.net 記事（発表内容・決算資料の図版）",
          platform: "媒体",
          url: "https://www.4gamer.net/games/975/G097597/20261111027/"
        },
        {
          label: "ファミ通.com 記事（決算補足資料の図版）",
          platform: "媒体",
          url: "https://www.famitsu.com/article/202611/93715"
        }
      ],
      hype: {
        score: 62,
        signals: [
          "『軌跡』シリーズの完結作という位置づけで、発表当日からファミ通・4Gamer ら国内主要媒体が一斉に報じた",
          "前作『界の軌跡』は 2024-09-26 発売の 20 周年記念作で、シリーズ累計の固定ファン層が厚い",
          "情報源が決算補足資料のみで、トレーラーや公式特設サイトは未公開。関心は高いが現時点で具体情報は乏しい",
          "Famitsu 期待榜の次回集計以降に登場する可能性が高い"
        ]
      },
      tags: ["主机PC", "新作", "RPG", "軌跡シリーズ", "日本ファルコム", "2027年"]
    },
{
      id: "kageki-saiban-verdict-by-midnight",
      company: "マンイチ",
      companyJp: "マンイチ（日本・個人開発／開発者：MANICHI）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-11（Steam ストアページを公開・2027 年発売予定）",
      capturedAt: "2026-11-11",
      title: {
        jp: "歌劇裁判 ～Verdict by Midnight～",
        cn: "歌剧审判 ～Verdict by Midnight～（暂译，官方未公布简中译名）",
        en: "Singing Attorney: Verdict by Midnight"
      },
      genre: "法廷推理アドベンチャー（買い切り）",
      platforms: ["PC（Steam）"],
      release: "2027年（予定・価格未定）",
      releasePrecision: "年",
      summary: "マンイチ（移居东京的工程师兼个人开发者 MANICHI）于 2026-11-11 公开 Steam 商店页的法廷推理冒险，预计 2027 年发售、价格未定，支持日语／英语／简繁中文／韩语五种语言，并计划在年内放出约两个半小时的第一章免费体验版。玩家扮演连自己名字都想不起来的新人律师カナデ，追查游戏展会上发生的知名总监杀害案。法庭上检察官把事件全貌唱出来，辩护方则用推理唱回去——先「追及」证人证言收集线索，再用矛盾证物「反论」，最后把推断填进笔录空白完成「真相的歌词」。作品刻意去掉音游要素，让人专注解谜与剧情，难度分休闲／普通／困难三档，通关后有歌曲鉴赏与辩护人评分等要素。",
      highlight: "【11-11 ストアページ公開】マンイチが Steam ストアページを公開し、2027 年発売予定・価格未定と告知。　検事が事件の見立てを歌い、弁護士が推理を歌い返す法廷推理 ADV。証言を「追及」し、矛盾する証拠品で「反論」、調書の空欄を埋めて「真相の歌詞」を完成させる。5 言語対応で、第 1 話（約 2 時間半）の無料体験版を年内公開予定。",
      console: {
        status: "2027年 発売予定（価格未定）",
        os: ["PC（Steam / Windows）"],
        monetization: "買い切り（価格未定）",
        developer: "マンイチ（個人開発・MANICHI）",
        publisher: "マンイチ",
        region: "日本ほか（日本語・英語・簡体字中国語・繁体字中国語・韓国語の 5 言語）",
        distribution: "Steam",
        stores: ["Steam"],
        features: [
          "検事が事件の見立てを歌い、弁護士が推理を歌い返すという法廷バトル。証言を「追及」して手がかりを集め、矛盾する証拠品で「反論」する",
          "調書の空欄を推理で埋めて「真相の歌詞」を完成させるシステム。Return of the Obra Dinn や The Case of the Golden Idol からの影響を作者が明言している",
          "リズムゲーム要素を排し、謎解きとストーリーに集中できる設計。難易度はカジュアル／ノーマル／ハードの 3 段階",
          "記憶を失った新米弁護士カナデの視点で、ゲームの祭典で起きた有名ディレクター殺害事件の真相に迫る",
          "事件ファイルとバックログで人物・証拠品をいつでも確認可能。クリア後には歌のギャラリーや弁護人スコアなどのやり込み要素を用意",
          "第 1 話（約 2 時間半）の無料体験版を年内に公開予定"
        ],
        synopsis: "記憶を失った新米弁護士カナデが、ゲームの祭典で起きた有名ディレクター殺害事件の弁護を担当する。法廷では検事が歌で事件の見立てを披露し、弁護側も歌で反論する。証言の矛盾を証拠品で突き崩し、事件の真相を歌詞として組み上げていく。",
        ipSource: "オリジナル IP",
        series: "シリーズなし（新規オリジナル作品）",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "gamebiz（11-11 11:51 Steam ストアページ公開・2027 年発売・5 言語対応・ゲーム内容）",
          url: "https://gamebiz.jp/news/435368"
        },
        {
          source: "4Gamer.net（11-11 13:56 検事と弁護人が推理を歌でぶつけ合う法廷 ADV）",
          url: "https://www.4gamer.net/games/057/G105733/20261111014/"
        }
      ],
      videos: [
        {
          label: "4Gamer.net 記事（ストアページ公開の報・画面）",
          platform: "媒体",
          url: "https://www.4gamer.net/games/057/G105733/20261111014/"
        },
        {
          label: "gamebiz 記事（作品概要・画面）",
          platform: "媒体",
          url: "https://gamebiz.jp/news/435368"
        }
      ],
      hype: {
        score: 19,
        signals: [
          "個人開発による新規 IP で、告知は gamebiz と 4Gamer のストアページ公開記事が中心。大型イベントでの露出はない",
          "法廷推理という国内インディーでは手薄なジャンルで、作者が開発経緯を Steam 上で長文公開しており注目を集めやすい",
          "2027 年発売・価格未定で、体験版の公開もこれから。数値指標は非公表",
          "Famitsu 期待榜には未登場。海外メディアの coverage も現時点でなし"
        ]
      },
      tags: ["主机PC", "新作", "アドベンチャー", "法廷推理", "インディー", "Steam"]
    },
    {
      id: "narakoi-kodaijin",
      company: "サイバーステップ",
      companyJp: "サイバーステップ株式会社",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-12（発売日決定・公式サイト公開）",
      capturedAt: "2026-11-12",
      title: {
        jp: "なら☆こい ～古代人なれど恋したひ～",
        cn: "奈良☆恋 ～虽是古代人也想谈恋爱～（暂译，官方未公布简中译名）",
        en: "Nara☆Koi: Even Ancient People Want to Fall in Love"
      },
      genre: "乙女向け恋愛アドベンチャー（ノベル・買い切り）",
      platforms: ["Nintendo Switch", "PC（Steam）"],
      release: "2026-12-17（960 円・税込）",
      releasePrecision: "日",
      summary: "サイバーステップ接手个人创作者あをにまる 于 2026 年在 X 上爆红的企划，把它做成商品：舞台是现代的奈良，主人公是私立平城山学园的高一学生小野妹子（遣隋使的性转版），身边尽是长着教科书肖像脸的古人——神秘转学生圣德太子、新式蹴鞠部的青梅竹马中臣鎌足、边弹民谣吉他边唱和歌的轻音和歌部部长大伴家持。2026-11-12 公开官网并定档 12 月 17 日，Nintendo Switch 与 Steam 同步、960 日元买断，原案与剧本仍由あをにまる 执笔。",
      highlight: "【11-12 公式サイト公開・12-17 発売決定】サイバーステップが Nintendo Switch／Steam で 12 月 17 日に発売すると発表、960 円（税込）の買い切り。　聖徳太子・中臣鎌足・大伴家持らが「教科書の肖像画のまま」現代の奈良の学園に集う乙女ゲームで、X で話題になった個人企画を、あをにまる氏の原案・シナリオのまま製品化した。",
      console: {
        status: "2026-12-17 発売予定",
        os: ["Nintendo Switch", "Windows（Steam）"],
        monetization: "買い切り 960 円（税込）",
        developer: "サイバーステップ株式会社",
        publisher: "サイバーステップ株式会社",
        region: "日本（日本語）",
        distribution: "パッケージなし・ダウンロード専売（Nintendo eShop／Steam）",
        stores: ["Nintendo eShop", "Steam"],
        features: [
          "聖徳太子と恋愛できる「超古代乙女ゲーム」。舞台は現代の奈良、私立平城山学園に通う女子高生・小野妹子が主人公",
          "歴史上の人物が「教科書の肖像画のまま」のルックスで現代の学園生活を送るというギャップが最大の売り",
          "攻略対象はミステリアスな転校生・聖徳太子、ネオ蹴鞠部の幼馴染・中臣鎌足、軽音和歌部部長・大伴家持ら",
          "原案・シナリオはあをにまる氏。2026 年に X アカウント「卑屈な奈良県民bot」で公開され話題になった個人企画を、同氏の体制のままサイバーステップが引き継いで製品化",
          "奈良のご当地ネタ（鹿の大群、蹴鞠、和歌）を随所に織り込んだコメディ調のノベル",
          "Nintendo Switch と Steam の同時展開、960 円（税込）の低価格帯"
        ],
        synopsis: "悠久の歴史が息づく古都・奈良。私立平城山学園に通うごく普通の女子高生・小野妹子は、ある日ミステリアスな転校生・聖徳太子と出会う。ネオ蹴鞠部で活躍する幼馴染の中臣鎌足、フォークギターの調べに和歌を乗せて歌う軽音和歌部部長・大伴家持——どこかで見覚えのある顔の男子たちとの学園生活が、少しおかしな恋物語に変わっていく。",
        ipSource: "オリジナル企画（あをにまる氏の個人企画をサイバーステップが引き継いで製品化）。歴史上の人物名を用いるが特定の原作 IP の許諾作品ではない",
        series: "シリーズなし（新規タイトル）",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "gamebiz（11-12 14:20 公式サイト公開・Switch／Steam 12-17 発売・960 円・原案あをにまる氏）",
          url: "https://gamebiz.jp/news/435437"
        },
        {
          source: "AUTOMATON（英語版・サイバーステップが個人企画を引き継いだ経緯と公式 X の発表）",
          url: "https://automaton-media.com/en/news/nara%e2%98%86koi-an-otome-game-in-which-you-romance-japans-historical-figures-as-the-genderbent-version-of-a-7th-century-diplomat-announced-for-steam-and-switch"
        }
      ],
      videos: [
        {
          label: "公式 X（なら☆こい ～古代人なれど恋したひ～ 公式）",
          platform: "X",
          url: "https://x.com/NaraKoi_PR"
        },
        {
          label: "gamebiz 記事（公式サイト公開の報・キャラクター画像）",
          platform: "媒体",
          url: "https://gamebiz.jp/news/435437"
        }
      ],
      hype: {
        score: 30,
        signals: [
          "元は 2026 年に X で拡散した個人企画で、発表当時から SNS の話題性が高い。商品化の続報として日英の媒体が取り上げた",
          "サイバーステップという上場企業が開発を引き受けたことで、個人企画から商業製品へ移行した点が報じられている",
          "960 円という低価格帯で、事前登録や体験版といった導線は用意されていない。Famitsu 期待榜には未登場",
          "販売は国内向けが中心で、海外展開・ローカライズは現時点で告知されていない"
        ]
      },
      tags: ["主机PC", "新作", "乙女ゲーム", "ノベル", "奈良", "サイバーステップ", "買い切り"]
    },
    {
      id: "saikyo-oh-crash-battle-kings",
      company: "日本コロムビア",
      companyJp: "日本コロムビア株式会社",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-26（予定どおり発売）",
      capturedAt: "2026-11-26",
      title: {
        jp: "最強王図鑑 クラッシュバトルキングス",
        cn: "最强王图鉴  Crash Battle Kings（官方简中名未公布）",
        en: "Saikyo-Oh Zukan: Crash Battle Kings"
      },
      genre: "対戦アクション（パーティー）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-11-26（発売済み。6,380 円・税込）",
      releasePrecision: "已发售",
      summary: "日本コロムビア把学研的儿童图鉴 IP《最強王図鑑》（以动画《最強王図鑑 ～The Ultimate Tournament～》为原作）做成 Switch 2 对战动作游戏，2026-11-26 发售、6,380 日元。玩家操纵昆虫、现生动物、恐龙、灭绝动物与传说巨龙，在「生存」「组队」「King 战（3 打 1 巨型生物）」三种模式里最多 4 人对战，被打倒的玩家还能丢陨石继续干扰战局；单人「挑战战斗」共 50 关。2026-11-12 起在各国 eShop 放出免费体验版，可玩挑战战斗前段，并能在「生物性能介绍」里查看全部生物的性能。2026-11-26 按计划发售。",
      highlight: "【11-26 予定どおり発売】日本コロムビア『最強王図鑑 クラッシュバトルキングス』が 11-26 に Nintendo Switch 2 で発売された。6,380 円（税込）、CERO A、日本語・英語・簡体字／繁体字中国語・韓国語の 5 言語。　TV／テーブルモードで 1〜4 人、ローカル通信の「おすそわけ通信」とゲームチャットに対応し、倒されても隕石で妨害を続けられる。体験版は引き続き配信中で、ひとり用「チャレンジバトル」の序盤と全生物の性能紹介が遊べる。",
      console: {
        status: "2026-11-26 発売（販売中・体験版も配信中）",
        os: ["Nintendo Switch 2"],
        monetization: "パッケージ版・ダウンロード版 6,380 円（税込）",
        developer: "日本コロムビア株式会社",
        publisher: "日本コロムビア株式会社",
        region: "日本（パッケージ／DL）ほか、香港・台湾はパッケージ、DL 版は世界向け。日本語・英語・簡体字中国語・繁体字中国語・韓国語の 5 言語",
        distribution: "パッケージ版（日本・香港・台湾）／ダウンロード版（各国ニンテンドーeショップ）",
        stores: ["Nintendo eShop", "My Nintendo Store", "全国のゲーム取扱店"],
        features: [
          "アニメ『最強王図鑑 ～The Ultimate Tournament～』を原作に、昆虫・現生動物・恐竜・絶滅動物・伝説のドラゴンが時空を超えて乱闘する対戦アクション",
          "ルールは「サバイバル」「チームバトル」「キングバトル（巨大生物に 1 対 3 で挑む）」の 3 モード。TV／テーブルモードで 1〜4 人、ローカル通信の「おすそわけ通信」にも対応",
          "倒されても試合から脱落せず、上空から隕石を落として妨害を続けられる",
          "攻撃・防御・ダッシュなどの行動をすべて 1 ボタンで発動。キングゲージを溜めると「キング化」して巨大化する",
          "ひとり用の「チャレンジバトル」は全 50 ステージ。クリア報酬で対戦用のカラーバリエーションが解放される",
          "2026-11-12 から無料体験版を配信。チャレンジバトルの序盤と「生物性能紹介」を収録"
        ],
        synopsis: "図鑑、アニメと展開してきた『最強王図鑑』の生物たちが、時空を超えたドリームマッチでぶつかり合う。プレイヤーは昆虫や恐竜、絶滅動物、ドラゴンなどを操り、4 人乱戦のサバイバルや 2 対 2 のチームバトル、巨大生物に 3 人で挑むキングバトルを戦い抜く。",
        ipSource: "アニメ『最強王図鑑 ～The Ultimate Tournament～』（©Gakken／Sai-Kyo-Oh／TX）。原作は学研の児童向け図鑑シリーズ",
        series: "『最強王図鑑』ゲームシリーズ（『ドラゴン最強王図鑑 バトルコロシアム』2024-07-04、『異種最強王図鑑 バトルコロシアム』に続く家庭用第 3 弾）",
        cast: "公式発表なし（キャラクターボイスではなく生物そのものを操作する形式）"
      },
      news: [
        {
          source: "gamebiz（11-12 13:25 無料体験版の配信開始・収録内容・体験版 URL）",
          url: "https://gamebiz.jp/news/435433"
        },
        {
          source: "PR TIMES／日本コロムビア（公式サイトおよびプロモーション映像の公開・商品概要）",
          url: "https://prtimes.jp/main/html/rd/p/000005147.000019470.html"
        }
      ],
      videos: [
        {
          label: "公式サイト（クラッシュバトルキングス・プロモーション映像）",
          platform: "官方站",
          url: "https://cbk.columbia-games.jp/"
        },
        {
          label: "ニンテンドーeショップ（無料体験版の配信ページ）",
          platform: "Nintendo Store",
          url: "https://store-jp.nintendo.com/item/software/D70010000125087"
        }
      ],
      hype: {
        score: 32,
        signals: [
          "学研の児童向け図鑑という国内で認知度の高い IP で、アニメ原作の家庭用タイトルとしてはシリーズ 3 作目",
          "体験版を世界同時に配信し、5 言語対応・海外パッケージも用意するなど日本コロムビアとしては異例の海外展開",
          "対戦パーティーゲームで、Famitsu 期待榜の上位には登場していない。数値指標は非公表",
          "前 2 作は日本語のみだったが、今作は英語・中国語・韓国語を追加しており、海外メディアの反応はこれから"
        ]
      },
      tags: ["主机PC", "新作", "対戦アクション", "最強王図鑑", "Nintendo Switch 2", "学研", "日本コロムビア"]
    },
    {
      id: "skill-eater",
      company: "YAMAYAMADA GAMES",
      companyJp: "YAMAYAMADA GAMES（日本）／発売：Waku Waku Games",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-11（発売日決定）",
      capturedAt: "2026-11-12",
      title: {
        jp: "Skill Eater（スキルイーター）",
        cn: "Skill Eater（官方未公布简中译名）",
        en: "Skill Eater"
      },
      genre: "ローグライト RPG（ターン制・買い切り）",
      platforms: ["PC（Steam）"],
      release: "2027-01-15（価格未定）",
      releasePrecision: "日",
      summary: "YAMAYAMADA GAMES 开发、Waku Waku Games 发行的回合制 roguelite，2026-11-11 确定 2027-01-15 在 Steam 发售（原定 2026 年内，因发行排期后延）。魔王セーナ 被部下リザ 背叛、夺位并变成史莱姆，唯一依仗是「捕食」：把敌人打到残血但不打死，就能吞下对方的技能与数值、甚至变成对方的样子。人类城镇只能以人形进入、怪物城镇只能以怪物形态进入，捕食谁直接决定这一轮能买到什么。死亡即从头再来，属典型 run-based 结构；界面支持日英与简繁中文。",
      highlight: "【11-11 発売日決定】YAMAYAMADA GAMES が Steam 版を 2027-01-15 に発売すると告知（2026 年内から後ろ倒し、価格未定）。　スライムにされた魔王セーナが「捕食」で敵のスキルとパラメータを奪って魔王の座を取り戻すターン制ローグライト。捕食した相手の姿になれるため、人里と魔物の街を行き来する手段そのものが攻略になる。",
      console: {
        status: "2027-01-15 発売予定（価格未定）",
        os: ["Windows（Steam）"],
        monetization: "買い切り（価格未定）",
        developer: "YAMAYAMADA GAMES",
        publisher: "Waku Waku Games",
        region: "日本ほか（日本語・英語・簡体字中国語・繁体字中国語の UI 対応）",
        distribution: "Steam（ダウンロード専売）",
        stores: ["Steam"],
        features: [
          "スライムにされた魔王セーナが、敵を「捕食」してスキルとパラメータを奪いながら魔王の座を取り戻すターン制ローグライト",
          "捕食は相手の HP を削りきらずに残す必要があり、「倒す／捕食する／逃げる」の判断が毎回の分岐になる",
          "捕食に成功すると相手の姿に変身でき、人間の街は人型、魔物の街は魔物の姿でしか入れない",
          "街ではスキル・アイテム・パラメータを購入でき、宿で回復。持ち物は敵も使うため、奪うタイミングがリスクになる",
          "死ぬとランが最初からやり直しになる run-based 構造。HD イラスト調の画面で、Steam 実績／クラウド／家族共有／コントローラに完全対応",
          "2027-01-15 に Steam で発売予定。価格は未定"
        ],
        synopsis: "人間とモンスター、人間同士、モンスター同士が争い続ける世界。そこにム・イズワヅウ国、通称「魔王国」と呼ばれるモンスターの国があった。魔王セーナは部下リザの裏切りで玉座を追われ、スライムの姿に変えられてしまう。残された力は「捕食」とわずかなスキルだけ。セーナは敵を喰らって力を奪い、魔王の座を取り戻す旅に出る。",
        ipSource: "オリジナル IP",
        series: "シリーズなし（新規オリジナル作品）",
        cast: "公式発表なし"
      },
      news: [
        {
          source: "Steam ストアページ（作品概要・スクリーンショット・トレーラー・対応言語）",
          url: "https://store.steampowered.com/app/3348920/Skill_Eater/"
        },
        {
          source: "Waku Waku Games 作品ページ（発売元の公式紹介）",
          url: "https://www.wakuwakugames.com/skilleater"
        }
      ],
      videos: [
        {
          label: "Steam ストアページ（公式トレーラー・ゲームプレイ映像）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/3348920/Skill_Eater/"
        },
        {
          label: "Waku Waku Games 作品ページ",
          platform: "官方站",
          url: "https://www.wakuwakugames.com/skilleater"
        }
      ],
      hype: {
        score: 24,
        signals: [
          "国内インディーのパブリッシャー Waku Waku Games の新作で、Famitsu が発売日決定を単独記事として扱った",
          "「捕食して姿を変え、街に入れる種族が変わる」というシステムが話題の中心。日本国外の媒体露出は限定的",
          "Steam のウィッシュリスト登録数や体験版の数値は非公表。大型イベントでの出展も今のところ告知なし",
          "2026 年内予定から 2027-01 へ後ろ倒しになった経緯を開発者自身が説明しており、注目度は維持されている"
        ]
      },
      tags: ["主机PC", "新作", "ローグライト", "RPG", "インディー", "Steam", "Waku Waku Games"]
    },
    {
      id: "ikai-no-yadocho",
      company: "フロンティアワークス",
      companyJp: "株式会社フロンティアワークス（ゲームブランド：FWGames）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-11（Steam にて発売）",
      capturedAt: "2026-11-12",
      title: {
        jp: "異界ノ宿帳",
        cn: "异界宿帐",
        en: "The Inn of the Other World"
      },
      genre: "温泉ホラーシミュレーション（ADV＋経営・買い切り）",
      platforms: ["PC（Steam）"],
      release: "2026-11-11（1,500 円・税込）",
      releasePrecision: "日",
      summary: "フロンティアワークス 自家游戏品牌 FWGames 的温泉恐怖模拟，2026-11-11 在 Steam 发售、1,500 日元，支持日语与简体中文（女主ヒナ 的日配与中配均由岩井映美里 一人担当）。舞台是既非此岸也非彼岸的「异界」温泉旅馆：白天为背负「穢」的付丧神 备房、备餐、巡汤，把秽一点点洗掉；洗下来的秽不会消失，会积在馆内，入夜化作怪奇袭向员工。白天的选择会改变夜晚怪异的走向与结局，剧本由 Qualia Writers、音乐音效由 Noisycroak 负责。",
      highlight: "【11-11 Steam で発売】フロンティアワークスのゲームブランド FWGames が 1,500 円（税込）でリリース、日本語・簡体字中国語に対応し、発売記念で 20％オフセールを 11-25 まで実施。　昼は付喪神の「穢」を落とす宿の仕事、夜は館に溜まった穢が怪異となって襲ってくる。昼の選択が夜の怪異と結末を変える構造。",
      console: {
        status: "2026-11-11 発売済み",
        os: ["Windows（Steam）"],
        monetization: "買い切り 1,500 円（税込）。発売記念 20％オフ（2026-11-11 9:00〜11-25 8:59）",
        developer: "株式会社フロンティアワークス（FWGames）",
        publisher: "株式会社フロンティアワークス（FWGames）",
        region: "日本ほか（日本語・簡体字中国語。日配／中配の二音声）",
        distribution: "Steam（ダウンロード専売）",
        stores: ["Steam"],
        features: [
          "ホラーサバイバル・ビジュアルノベル・経営シミュレーションを合わせた「温泉ホラーシミュレーション」",
          "昼パートは付喪神の客を部屋に通し、食事を用意し、温泉を管理して「穢」を落としていく宿の仕事",
          "落とした穢は消えずに館内へ溜まり、夜になると怪異となって従業員を襲う。夜パートは生存パート",
          "昼の選択が夜の怪異の内容と生存率、結末を変える分岐構造",
          "シナリオは株式会社Qualia Writers、音楽・効果音は株式会社Noisycroak、UI／ロゴは長岡建蔵が担当",
          "ヒロイン「ヒナ」の日本語音声と中国語音声を岩井映美里が一人で担当。Steam デモ版も配信中"
        ],
        synopsis: "現世でも彼岸でもない「異界」。忘れられたものが最後に流れ着き、付喪神となって彷徨うその世界に、一軒の温泉旅館が佇んでいる。記憶を失ったまま目覚めた主人公は、その旅館の従業員として働き始める。訪れる客は人間ではなく、現世での務めを終えて忘れられた付喪神。彼らが纏う穢を温泉と食事と眠りで落とすのが昼の仕事だが、落とした穢は館に溜まり、夜ごと怪異となって襲いかかってくる。",
        ipSource: "オリジナル IP（フロンティアワークス／FWGames の自社企画）",
        series: "シリーズなし（FWGames の新規オリジナル作品）",
        cast: "ヒナ：岩井映美里（日本語／中国語の二音声）"
      },
      news: [
        {
          source: "Steam ストアページ（作品概要・対応言語・発売日・デモ）",
          url: "https://store.steampowered.com/app/4947060/"
        },
        {
          source: "游民星空（11-11 発売・FWGames 開発体制・制作協力各社・記念セール）",
          url: "https://www.gamersky.com/news/202611/2245277.shtml"
        }
      ],
      videos: [
        {
          label: "Steam ストアページ（公式トレーラー・スクリーンショット）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/4947060/"
        },
        {
          label: "Steam デモ版（無料体験版）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/4947060/"
        }
      ],
      hype: {
        score: 22,
        signals: [
          "フロンティアワークスのゲームブランド FWGames の新規オリジナルで、TGS2026 の試游玩評を経ての発売",
          "和風怪談×経営シミュレーションという組み合わせで、中国語圏の媒体が発売当日に記事化している",
          "日本語・簡体字中国語の同時対応と二音声収録で、華語圏の配信も視野に入れた作り",
          "Steam の同時接続数やレビュー数は発売直後でまだ集計されておらず、Famitsu 期待榜にも未登場"
        ]
      },
      tags: ["主机PC", "新作", "ホラー", "シミュレーション", "和風", "Steam", "フロンティアワークス"]
    },
    {
      id: "garupan-mahjong-tag-battle",
      company: "MAGES.",
      companyJp: "株式会社MAGES.（エムエイジーズ）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-14（公式サイト・特報ムービー公開）",
      capturedAt: "2026-11-16",
      title: { jp: "ガールズ＆パンツァー 白熱！麻雀タッグバトルです！", cn: "少女与战车 白热！麻将双打对战！（官方未公布简中译名）", en: "Girls und Panzer: Hakunetsu! Mahjong Tag Battle desu!" },
      genre: "タッグ打ち麻雀（ストーリーモード／オンライン対戦）",
      platforms: ["Nintendo Switch 2", "PlayStation 5"],
      release: "2027年（予定。価格未定）",
      releasePrecision: "年",
      summary: "《少女与战车》首款麻将题材游戏，MAGES. 于 2026-11-14 公布，定 2027 年内登陆 Switch 2 与 PS5，价格与 CERO 分级均未定。玩法为「双人打」（タッグ打ち）麻将：两名角色组队交替出牌，预定登场的 30 名角色各自带一项「特殊技」——西住美穗可平均化队友点数、武部沙织能把对手手牌按牌种上色、五十铃华可强制对手放铳、秋山优花里能在对手听牌时点亮和了牌、冷泉麻子则提升有效牌率。剧情模式以「战车道强校之间的麻将大会」为舞台，优胜校可「在可能范围内实现愿望」，各校带着各自算盘参赛。官方同时公开特报影片，11-14／15 举办的「大洗鮟鱇祭2026」亦有展出。",
      highlight: "【11-14 正式発表】MAGES. が Switch 2／PS5『ガールズ＆パンツァー 白熱！麻雀タッグバトルです！』を 2027 年内に発売すると発表し、公式サイトと特報ムービーを公開した。　30 名のキャラが固有の「特殊技」を持つタッグ打ち麻雀で、戦車道強豪校の思惑が絡む大会を描くストーリーモードも搭載予定。",
      console: {
        status: "2027年 発売予定（価格未定・CERO 審査予定）",
        os: ["Nintendo Switch 2", "PlayStation 5"],
        monetization: "買い切り（価格未定）",
        developer: "株式会社MAGES.",
        publisher: "株式会社MAGES.",
        region: "日本",
        distribution: "パッケージ／ダウンロード（詳細は未発表）",
        stores: ["Nintendo Switch 2", "PlayStation 5"],
        features: [
          "アニメ『ガールズ＆パンツァー』を題材にした麻雀ゲーム。ジャンルは「タッグ打ち麻雀」で、2 人 1 組のチーム戦として対局する",
          "登場キャラクターは 30 名を予定。大洗女子学園あんこうチームの西住みほ（CV:渕上舞）・武部沙織（CV:茅野愛衣）・五十鈴華（CV:尾崎真実）・秋山優花里（CV:中上育実）・冷泉麻子（CV:井口裕香）の 5 名は公式サイトで紹介済み",
          "各キャラクターが対局を有利にする「特殊技」を持つ。みほは味方の持ち点を平均化、沙織は相手の手牌を牌種で色分け、華は相手に自分の和了牌しか捨てさせない強制ロン、優花里は相手の和了牌を可視化、麻子は有効牌率を上げる",
          "ストーリーモードを搭載。戦車道強豪校による麻雀大会が開かれ、優勝校は「可能な範囲で希望を叶えられる」という賞品をめぐって各校が思惑を持って臨む",
          "オンライン対戦の搭載を予告。ゲーム内容とキャラクターの詳細は「正式発表まで待ってほしい」としており、価格・CERO 区分も未公表"
        ],
        synopsis: "大洗女子学園が大学選抜チームと戦った日から少し後。戦車道の強豪校による麻雀大会が開催されることになる。戦車道各流派の家元から「戦術や勝負勘を養う修行に麻雀が使えるのではないか」という提案があり、さらに優勝校の希望を可能な範囲で叶えるという賞品が示されたことで、各校の生徒はそれぞれの思惑を抱えて対局に臨む。",
        ipSource: "『ガールズ＆パンツァー』（©GIRLS und PANZER Projekt／GIRLS und PANZER Film Projekt／GIRLS und PANZER Finale Projekt／MAGES.）。アニメ本編を題材にした公式ライセンス作品",
        series: "ガールズ＆パンツァー のゲームシリーズ。過去作にスマホアプリ『ガールズ＆パンツァー ボコすかラッシュ』『ガールズ＆パンツァー ALL STAR 戦車道大作戦！』があり、本作はタッグ打ち麻雀としての新規企画",
        caution: "2026-11-14 時点では価格・CERO 区分・オンライン対戦の詳細が未発表。開発元と販売元はいずれも株式会社MAGES.。"
      },
      news: [
        { source: "4Gamer.net（2026-11-14 発売決定・Switch 2／PS5・30 名登場・特報ムービーと公式サイト公開）", url: "https://www.4gamer.net/games/058/G105833/20261113043/" },
        { source: "gamebiz（2026-11-16 MAGES. が Switch 2／PS5 向けに 2027 年発売と報道）", url: "https://gamebiz.jp/news/435567" },
        { source: "公式サイト（MAGES.／作品紹介・キャラクター・特報ムービー）", url: "https://girls-und-panzer.mages.co.jp/" }
      ],
      videos: [
        { label: "特報ムービー（公式サイト掲載の YouTube 映像）", platform: "YouTube", url: "https://www.youtube.com/watch?v=GIulXY5PP8Y" },
        { label: "公式サイト（作品紹介・キャラクター・特殊技一覧）", platform: "公式サイト", url: "https://girls-und-panzer.mages.co.jp/" }
      ],
      hype: {
        score: 38,
        signals: [
          "『ガールズ＆パンツァー』は 2012 年開始の国内アニメ IP で、劇場版・最終章と展開が続き根強い客層を持つ。麻雀ゲームという異色の派生だが、発表当日から 4Gamer・gamebiz が記事化した",
          "発表と同時に公式サイトでキャラクター 5 名の CV と特殊技まで公開する念の入れようで、11-14／15 の「大洗あんこう祭2026」でも特報を上映",
          "価格・CERO・オンライン対戦の詳細が未公表で、PV の再生数や予約状況は確認できない。Famitsu 期待榜には未登場",
          "麻雀ゲームは国内で根強い需要がある一方、コンシューマーの麻雀タイトルは近年供給が少なく、IP 人気に依存する構造"
        ]
      },
      tags: ["主机PC", "新作", "麻雀", "アニメIP", "MAGES.", "Switch2", "PS5"]
    },
    {
      id: "noroi-station",
      company: "Hot Tea Works",
      companyJp: "Hot Tea Works（個人開発スタジオ）",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-16（Steam ストアページ公開・2027 年第 1 四半期発売を告知）",
      capturedAt: "2026-11-16",
      title: { jp: "ノロイステーション", cn: "咒站（NoroiStation，官方未公布简中译名）", en: "NoroiStation" },
      genre: "短編・異変探しホラー（レトロ風一人称／買い切り）",
      platforms: ["PC（Steam・Windows／macOS）"],
      release: "2027 年第 1 四半期（1〜3 月。価格未定）",
      releasePrecision: "年",
      summary: "个人开发工作室 Hot Tea Works 于 2026-11-16 开放 Steam 商店页，定 2027 年一季度（1〜3 月）发售，价格未定，对应 Windows／macOS。舞台是 1990 年代的小孩房间：玩家坐在显像管电视前，把 7 盘虚构卡带逐盘玩下去——打砖块、横版动作、射击、RPG、动作、迷宫、棒球共 7 种 8 位机风格小游戏，每一盘都埋了「异变」，且玩得越久异变越明显。判定只有一条：觉得不对劲就按主机上的重置键，没有异变就打到最后；连续 8 盘判对即可解开诅咒，看漏则会被诅咒。发现的异变会收进游戏内「大百科」，合计数十处。界面支持日英简繁中与韩语（无语音），2027 年 2 月的 Steam Next Fest 将推出免费体验版。",
      highlight: "【11-16 Steam ストアページ公開】Hot Tea Works が『ノロイステーション』を 2027 年第 1 四半期に発売すると告知し、ウィッシュリストの受付を開始した。　90 年代の子ども部屋で架空のレトロゲームを遊び、異変に気づいたら本体のリセットを押す。8 本つづけて正解すれば呪いはとける、異変探しホラー。",
      console: {
        status: "2027 年第 1 四半期 発売予定（価格未定）",
        os: ["Windows（Steam）", "macOS（Steam）"],
        monetization: "買い切り（価格未定）",
        developer: "Hot Tea Works（個人開発スタジオ）",
        publisher: "Hot Tea Works",
        region: "日本（日本語・英語・簡体字／繁体字中国語・韓国語の UI と字幕）",
        distribution: "Steam（ダウンロード専売）",
        stores: ["Steam"],
        features: [
          "90 年代の子ども部屋を舞台に、ブラウン管のゲーム機で架空のカセットを 1 本ずつ遊ぶ短編ホラー",
          "カセット 7 本はブロック崩し・横スクロールアクション・シューティング・RPG・アクション・迷路・野球で、いずれも実際に遊べる 8 ビット風のゲームとして収録",
          "どこかに異変が仕込まれており、遊び続けるほど異変が増えていく。判断は「本体のリセットを押す」か「最後まで遊ぶ」かの二択だけ",
          "8 本つづけて正解すれば呪いはとけるが、見落とすと呪われる。見つけた異変はゲーム内の「大百科」に集約される",
          "初代プレイステーション風のローポリで描いた子ども部屋は、ブラウン管の光だけが光源。2027 年 2 月の Steam Next Fest で無料体験版を配信予定",
          "実況・配信は個人・法人を問わず許諾不要（収益化は配信サイトの機能を使う場合に限る）"
        ],
        synopsis: "90 年代の子ども部屋。ブラウン管の前で、カセットを 1 本ずつ遊ぶ。おかしいと思ったら、すぐリセット。おかしくなければ、最後まで遊ぶ。8 本つづけてまちがえなければ、のろいはとける。見落とせば、呪われる。",
        ipSource: "オリジナル IP（Hot Tea Works の自社企画。作中のゲーム機・ゲーム・会社はすべて架空と明記）",
        series: "Hot Tea Works の異変探しシリーズ。『異変マチアプ - Tindark』（2025-10 モバイル版／2026-05 Steam 版）、『異変ショート Anomagram』に続く作品",
        caution: "開発は個人スタジオのため法人登記・資本構成は一次源で未確認。作中のゲーム機・ゲーム・会社はすべて架空と明記されている。"
      },
      news: [
        { source: "ファミ通.com（2026-11-16 ストアページ公開・2027 年第 1 四半期発売・Steam Next Fest で体験版・作品情報）", url: "https://www.famitsu.com/article/202611/94121" },
        { source: "gamebiz（2026-11-16 発売時期と作品概要）", url: "https://gamebiz.jp/news/435555" },
        { source: "Steam ストアページ（ウィッシュリスト受付中・対応言語・スクリーンショット）", url: "https://store.steampowered.com/app/5463090/" }
      ],
      videos: [
        { label: "予告編（公式 YouTube）", platform: "YouTube", url: "https://youtu.be/domfz-5L760" },
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/5463090/" }
      ],
      hype: {
        score: 29,
        signals: [
          "個人開発スタジオながら前作『異変マチアプ - Tindark』がモバイル版 1.2 万ダウンロード、実況動画は国内のほか中国・韓国でも作られ計 50 本以上・総再生約 170 万回",
          "「異変探し」は 2023 年以降の国内インディーで定着したフォーマットで、本作はそれをレトロゲームの中に持ち込む着想が評価され、ファミ通が発表当日に記事化",
          "Steam のウィッシュリスト数や体験版の数値は非公表。Famitsu 期待榜には未登場で、海外メディアの露出も現時点では確認できない",
          "2027 年 2 月の Steam Next Fest で無料体験版を配信予定で、そこで声量が測れる段階"
        ]
      },
      tags: ["主机PC", "新作", "ホラー", "レトロ", "インディー", "Steam"]
    },
    {
      id: "tenshi-no-uta-memorial-collection",
      company: "エディア",
      companyJp: "株式会社エディア（テレネットリバイバル）",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-16（発売日 2027-03-11 決定・予約受付開始）",
      capturedAt: "2026-11-16",
      title: { jp: "天使の詩 Memorial Collection", cn: "天使之诗 Memorial Collection（官方未公布简中译名）", en: "Tenshi no Uta Memorial Collection" },
      genre: "リリカル RPG（3 作品収録のリマスター合集）",
      platforms: ["Nintendo Switch"],
      release: "2027-03-11（通常版 5,800 円／特装版 10,800 円。税込 6,380 円／11,880 円）",
      releasePrecision: "日",
      summary: "エディア（テレネットリバイバル）于 2026-11-16 宣布《天使之诗 Memorial Collection》定 2027-03-11 在 Switch 发售并开放预约，通常版 5,800 日元（含税 6,380）、特装版 10,800 日元（含税 11,880）。套装把《天使の詩 COLLECTION》（收录 1991 年《天使の詩》与续作《天使の詩II 堕天使の選択》）与完结篇《天使の詩～白き翼の祈り～》以两张游戏卡同捆，日本テレネット「以恋爱为主题」的抒情 RPG 三部作就此齐备。追加功能含音乐模式、视觉模式、倒带、画面滤镜与遇敌开关；特装版另附なるけみちこ特别改编曲 CD 与亚克力立牌，CERO B。",
      highlight: "【11-16 発売日決定・予約開始】エディアが『天使の詩 Memorial Collection』を 2027-03-11 に Switch で発売すると発表し、パッケージの予約受付を開始した。　日本テレネットの「恋愛」を主題にしたリリカル RPG 3 作をゲームカード 2 枚に収め、巻き戻し・画面フィルター・エンカウント ON/OFF などの追加機能を搭載する。",
      console: {
        status: "2027-03-11 発売予定（予約受付中）",
        os: ["Nintendo Switch"],
        monetization: "買い切り 5,800 円（税込 6,380 円）／特装版 10,800 円（税込 11,880 円）",
        developer: "株式会社エディア（テレネットリバイバル）",
        publisher: "株式会社エディア",
        region: "日本",
        distribution: "パッケージ（全国のゲームショップ・家電量販店・主要オンラインショップ）",
        stores: ["Nintendo Switch"],
        features: [
          "1991〜1994 年に日本テレネットが発売した『天使の詩』シリーズ 3 作を収録したメモリアルセット。パッケージ 2 本・ゲームカード 2 枚同梱",
          "『天使の詩COLLECTION』に第 1 作『天使の詩』と第 2 作『天使の詩II 堕天使の選択』、単体パッケージに完結編『天使の詩～白き翼の祈り～』を収録",
          "オリジナル版の雰囲気を保ちつつ、サウンドモード・ビジュアルモード・巻き戻し機能・画面フィルター・エンカウントのオン／オフを追加",
          "ジャンルはリリカル RPG、CERO レーティングは B。ケルト神話をモチーフに「愛」と仲間の絆を描くシリーズで、BGM の評価が高い",
          "特装版には特装 BOX・なるけみちこ氏の特別アレンジ版を含むサウンドトラック CD・アクリルスタンドを同梱"
        ],
        synopsis: "ケルト神話をモチーフに、不遇の主人公を描いた第 1 作。その 100 年後の世界を描く第 2 作『堕天使の選択』。そして第 3 作『白き翼の祈り』で完結する。シリーズを通じて「恋愛」を主題に据え、登場人物たちの人間的な触れ合いと愛の喜び・苦しみを軸に物語が展開する。",
        ipSource: "『天使の詩』シリーズ（原作：日本テレネット。復刻・発売：株式会社エディア／テレネットリバイバル）",
        series: "天使の詩シリーズ（1991 年『天使の詩』、1992 年『天使の詩II 堕天使の選択』、1994 年『天使の詩～白き翼の祈り～』の 3 作を収録）",
        caution: "本作は既存 3 作のリマスター合集であり、新規シナリオの追加は公式発表に記載がない。価格・特装版内容は AppBank の記事と公式サイトで確認。"
      },
      news: [
        { source: "AppBank（2026-11-16 発売日 2027-03-11 決定・予約開始・収録内容・価格・追加機能）", url: "https://www.appbank.net/2026/11/16/game/3167410.php" },
        { source: "公式サイト（テレネットリバイバル／製品紹介）", url: "https://www.telenet-revive.com/tenshi-mc" }
      ],
      videos: [
        { label: "公式サイト（トレーラー『天使の詩COLLECTION』『天使の詩～白き翼の祈り～』掲載）", platform: "公式サイト", url: "https://www.telenet-revive.com/tenshi-mc" },
        { label: "AppBank 記事（トレーラー映像・特装版同梱内容）", platform: "媒体", url: "https://www.appbank.net/2026/11/16/game/3167410.php" }
      ],
      hype: {
        score: 26,
        signals: [
          "『天使の詩』は PCエンジン期の日本テレネットを代表するシリーズで、BGM とシナリオの評価が高く根強い復刻需要がある",
          "エディアは「テレネットリバイバル」として同社旧作の復刻を継続しており、今回は 3 作を 2 枚のカードにまとめた初のセット販売",
          "発表は AppBank など物販系媒体が中心で、Famitsu 期待榜には未登場。リマスター合集のため新規ユーザー獲得力は限定的",
          "予約は発表当日から全国のゲームショップとオンラインで開始され、特装版に CD とアクリルスタンドを同梱する物販寄りの構成"
        ]
      },
      tags: ["主机PC", "新作", "RPG", "リマスター", "Switch", "エディア"]
    },
    {
      id: "seikon-no-artemist",
      company: "Instansys",
      companyJp: "合同会社Instansys",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-11-16（配信日 2026-12-15 決定・事前登録受付開始）",
      capturedAt: "2026-11-17",
      title: { jp: "聖痕のアルテミスト", cn: "圣痕的阿尔忒弥斯特（官方未公布简中译名）", en: "Seikon no Artemist" },
      genre: "ファンタジーコメディ×ローグライトタワーディフェンス RPG",
      platforms: ["iOS", "Android"],
      release: "2026-12-15",
      releasePrecision: "日",
      summary: "合同会社Instansys 于 2026-11-16 宣布，智能手机新作《聖痕のアルテミスト》定于 2026-12-15 配信，并同步开放事前登录（App Store 为预约订购／Google Play 为事前登录）。舞台是英雄养成所「セイント魔法学園」：父亲是魔王、母亲是圣女的少女アルタ隐藏身份潜入，目标是学园顶点「聖斗会」。玩法为奇幻喜剧×Roguelite 塔防 RPG——玩家编成伙伴挡住一波波敌军的进军，并撑过アルタ威力极高但咏唱极长的终极魔法《メドロノヴァ》；把地面上的属性场与另一属性叠加会触发反应（水×冰＝冻结、火×风＝扩散、火×雷＝燃烧），Burst 技能则用手指在画面上划出轨迹、把伙伴的强力一击打进指定位置。每次挑战从 3 张强化卡中选 1 张，辅以「加护树」的永久强化与用敌人掉落素材锻造的装备成长。基本游玩免费＋道具收费，战斗为像素画、剧情为立绘对话。官方同时公布 18 名角色的声优，11-16 起进行约两周的 β 测试。",
      highlight: "【11-16 配信日決定・事前登録開始】合同会社Instansysが『聖痕のアルテミスト』を 2026-12-15 に配信すると発表し、App Store の予約注文と Google Play の事前登録を開始した。18 キャラクター分の声優と導入 PV も同時公開。　同作は 2026-07-06 の公式サイト開設で初出しており、本体の初出は観測窓の外。今回は「配信日の確定＋事前登録開始」という本体レベルの展開として記録する。ローグライト×タワーディフェンスに属性反応とドット絵を組み合わせ、詠唱が終わるまで主人公を守り切るという設計が軸。",
      mobile: {
        status: "事前登録受付中（2026-12-15 配信予定）",
        os: ["iOS", "Android"],
        monetization: "基本プレイ無料＋アイテム課金",
        preReg: {
          open: true,
          since: "2026-11-16（App Store は予約注文／Google Play は事前登録）",
          reward: "事前登録者全員に先行スタート特典を配布（内容の詳細は公式サイトの事前登録ページ参照）"
        },
        developer: "合同会社Instansys",
        publisher: "合同会社Instansys",
        region: "日本（日本語）",
        distribution: "App Store（予約注文）／Google Play（事前登録）。配信開始時に通知され、それぞれのストアからダウンロードする形式",
        payment: [],
        ipSource: "オリジナル IP（特定の原作を持たない新規企画。© 2026 Instansys LLC）",
        series: "シリーズなし（単独作）",
        features: [
          "地面に置いた属性の場に別の属性を重ねて反応を起こす。水×氷で凍結、火×風で拡散、火×雷で燃焼し、敵の群れをまとめて足止め・焼却できる",
          "仲間を編成して迫り来る敵の進軍を食い止め、アルタの長い詠唱が終わるまで守り切るローグライトタワーディフェンス",
          "バーストスキルは画面を指でなぞって狙った地点へ仲間の強力な一撃を撃ち込む操作系。バリアからあふれた回復は聖魔弾に変わる",
          "挑戦ごとに強化カード 3 枚から 1 枚を選んで戦い方を組み立て、加護ツリーの恒久強化と、敵が落とす素材から鍛冶で作る装備で育てる",
          "バトルはドット絵、ストーリーは立ち絵で進行。1 日 1 回のミニゲーム「朝ノヴァ」とオートプレイにも対応する"
        ],
        synopsis: "父が魔王、母が聖女という生まれながらの少女アルタは、人間と魔族の争いを再び起こさないため正体を隠して英雄養成所《セイント魔法学園》へ潜入し、学園の頂点《聖斗会》をめざす。ただし本人はひとりではスライムにも負けるほど弱く、切り札の最強魔法は詠唱が異常に長い。プレイヤーは個性豊かな仲間たちを編成して敵の進軍を止め、詠唱が完成する瞬間までアルタを守り抜く。",
        cast: "アルタ：鈴代紗弓／セレーネ：本多真梨子／魔王：黒田浩一／ルーク・アルフレッド：大桃陽介／シトリー：本渡楓／ジャジャム：白石冬弥／サディアス：柳晃平／フレイヤ：春海百乃／ランファ：鈴木あやか／ロピ：積田陽乃香／オーウェン：中山亮太／パンナ：幸田ゆきの／ニコラス：優巴／マヤヤ・セリナ・デルルク：柳澤美月／ニア：栁桃香（18 キャラクター分を発表。残りは配信後に登場タイミングで順次発表）",
        caution: "開発・配信は合同会社Instansys。法人の登記住所・資本構成を示す一次源（会社概要ページ）は公式サイト上で未確認のため、extra および会社地図への追加は見送った。事前登録者数は未公表。βテストは 11-16 から約 2 週間で、参加者には個別に案内が送付されている。"
      },
      news: [
        { source: "AppBank（2026-11-16 配信日 2026-12-15 決定・事前登録開始・声優 18 名・βテスト実施・ゲーム内容）", url: "https://www.appbank.net/2026/11/16/game/3168035.php" },
        { source: "公式サイト お知らせ（12 月 15 日配信決定・事前登録開始・声優陣と導入 PV 公開）", url: "https://ultemist.jp/news/release-date-cast-pv" },
        { source: "App Store「聖痕のアルテミスト」（予約注文ページ）", url: "https://apps.apple.com/jp/app/id6743342428" },
        { source: "Google Play「聖痕のアルテミスト」（事前登録ページ）", url: "https://play.google.com/store/apps/details?id=jp.co.instansys.ultemist" }
      ],
      videos: [
        { label: "公式 YouTube チャンネル（導入 PV を公開）", platform: "YouTube", url: "https://www.youtube.com/@ultemist" },
        { label: "App Store ページ（スクリーンショットと紹介映像）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6743342428" }
      ],
      hype: {
        score: 38,
        signals: [
          "配信 1 か月前に 18 キャラクター分の声優（鈴代紗弓・本渡楓・本多真梨子ら）と導入 PV をまとめて公開し、発売前の情報出しとしては厚い",
          "事前登録者数・βテスト参加者数はいずれも未公表で、Famitsu 期待榜にも未登場。発表を扱ったのは AppBank など国内スマホ系媒体が中心",
          "「ローグライト×タワーディフェンス」に属性反応とドット絵を載せた企画で、同系統の競合が多いなか差別化は運営開始後のアップデート次第",
          "運営は合同会社Instansys の単独パブリッシング。公式サイト開設は 2026-07-06 で、発表から配信までの露出期間は約 5 か月と短い"
        ]
      },
      tags: ["手游", "定档", "事前登録", "ローグライト", "タワーディフェンス", "ファンタジー", "Instansys"]
    },
    {
      id: "druaga-no-meikyu-gmode",
      company: "G-MODE",
      companyJp: "株式会社ジー・モード",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-18（Switch 11-19／Steam 12-02 の配信日を決定）",
      capturedAt: "2026-11-18",
      title: { jp: "G-MODEアーカイブス+ ドルアーガの迷宮", cn: "G-MODE Archives+ 德鲁亚加之迷宫（官方未公布简中译名）", en: "G-MODE Archives+: The Labyrinth of Druaga" },
      genre: "アクション RPG（フィーチャーフォン作品の復刻）",
      platforms: ["Nintendo Switch", "PC（Steam）"],
      release: "2026-11-19（Nintendo Switch）／2026-12-02（Steam）。各 800 円（税込）",
      releasePrecision: "日",
      summary: "ジー・モード于 2026-11-18 宣布，把 2011 年在功能手机上配信的《ドルアーガの塔》续作《ドルアーガの迷宮》以「G-MODEアーカイブス+」第 7 弹的形式复刻，Switch 版 11-19、Steam 版 12-02 配信，各 800 日元（含税）。舞台是被毁的德鲁亚加之塔地下新发现的迷宫：救出被囚于地下 60 层的カイ的「救出編」与和カイ一同逃回地面的「脱出編」两部构成，逐层解谜、集宝箱向下推进。复刻版追加可自由开关的「無敵モード」与「ノート公開」，单人游玩。",
      highlight: "【11-18 配信日決定】ジー・モードが『G-MODEアーカイブス+ ドルアーガの迷宮』を Switch 11-19／Steam 12-02 に各 800 円で配信すると発表した。　2011 年のフィーチャーフォン向け続編の復刻で、復刻版独自の「無敵モード」と「ノート公開」を追加する。本体は窓外のため update 記録。",
      console: {
        status: "2026-11-19 Nintendo Switch 配信予定／2026-12-02 Steam 配信予定",
        os: ["Nintendo Switch", "Windows（Steam）"],
        monetization: "買い切り 800 円（税込）",
        developer: "株式会社ジー・モード",
        publisher: "株式会社ジー・モード",
        region: "日本",
        distribution: "ニンテンドーeショップ／Steam（ダウンロード専売）",
        stores: ["Nintendo Switch", "Steam"],
        features: [
          "2011 年にフィーチャーフォン向けに配信された『ドルアーガの塔』の続編アクション RPG を、Switch と Steam 向けに復刻したタイトル",
          "バンダイナムコエンターテインメント作品を復刻する「G-MODEアーカイブス+」の第 7 弾として登場する",
          "舞台は主を失って崩れたドルアーガの塔の地下に新しく見つかった迷宮。地下 60 階に囚われたカイを救う「救出編」と、カイとともに地上を目指す「脱出編」の 2 部構成",
          "階層ごとに異なる謎を解き、宝箱を集めながら地下 60 階の踏破を目指す。ゲームプレイ人数は 1 人、IARC レーティングは 3+",
          "復刻版の追加機能として「無敵モード」と「ノート公開」を搭載。ノート公開では進行に応じて更新される「ゲーセンノート」で宝箱の出現条件などのヒントを確認でき、いずれも自由に切り替えられる"
        ],
        synopsis: "主を失って崩れたドルアーガの塔。その地下から新たに見つかった迷宮が舞台になる。囚われたカイを救い出す「救出編」と、カイとともに地上を目指す「脱出編」の 2 部で構成され、プレイヤーは階層ごとに仕掛けられた謎を解き、宝箱を手に地下 60 階を下っていく。",
        ipSource: "『ドルアーガの塔』シリーズ（原作・権利：株式会社バンダイナムコエンターテインメント。復刻・配信：株式会社ジー・モード）",
        series: "G-MODEアーカイブス+ 第 7 弾。1984 年のアーケード版『ドルアーガの塔』から続くシリーズで、本作は 2011 年にフィーチャーフォン向けに配信された続編にあたる",
        caution: "本作は 2011 年のフィーチャーフォン版の復刻であり、新規シナリオの追加は公式発表に記載がない。配信日・価格・対応機種は公式サイトの製品情報で確認した。"
      },
      news: [
        { source: "4Gamer.net（2026-11-18 配信日 11-19／12-02・価格 800 円・収録内容・追加機能）", url: "https://www.4gamer.net/games/059/G105914/20261117046/" },
        { source: "公式サイト（G-MODEアーカイブス／製品情報・配信日・価格・IARC）", url: "https://info.gmodecorp.com/gmodearchives/bandainamco/thelabyridthofdruaga" }
      ],
      videos: [
        { label: "公式サイト（紹介映像を掲載）", platform: "公式サイト", url: "https://info.gmodecorp.com/gmodearchives/bandainamco/thelabyridthofdruaga" },
        { label: "4Gamer.net 記事（紹介映像・画面写真）", platform: "媒体", url: "https://www.4gamer.net/games/059/G105914/20261117046/" }
      ],
      hype: {
        score: 22,
        signals: [
          "『ドルアーガの塔』は 1984 年のアーケード版にさかのぼるバンダイナムコの知名度の高いシリーズで、復刻への関心は一定数ある",
          "「G-MODEアーカイブス+」は第 7 弾まで続く定番の復刻レーベルで、フィーチャーフォン版の埋もれた続編を遊べる点に資料的価値がある",
          "発表は 4Gamer など国内ゲーム媒体のみで、Famitsu 期待榜には未登場。800 円のダウンロード専売で話題の規模は限定的"
        ]
      },
      tags: ["主机PC", "復刻", "アクションRPG", "Switch", "Steam", "ジー・モード"]
    },
    {
      id: "hakoniwa-electric",
      company: "ANETTAI",
      companyJp: "ANETTAI（亜寝帯／個人開発）",
      bucket: "update",
      platformClass: "pc",
      announceDate: "2026-11-18（発売日 2026-12-01 決定）",
      capturedAt: "2026-11-18",
      title: { jp: "ハコニワデンキ", cn: "箱庭电气（官方未公布简中译名）", en: "Hakoniwa Electric" },
      genre: "リラックスパズル探索（買い切り）",
      platforms: ["PC（Steam）"],
      release: "2026-12-01（600 円・税込／韓国ウォン 5,600）",
      releasePrecision: "日",
      summary: "日本独立开发者 ANETTAI（亜寝帯）于 2026-11-18 公布《ハコニワデンキ》将于 12-01 在 Steam 发售，600 日元（含税）。舞台是做成微缩模型般的小镇：玩家扮演接替祖父看店的电器店新店主アカリ，与机器人伙伴ランプ一起解决镇民的小麻烦——先解开配电盘谜题点亮关卡，再找出坏掉的物件并修好。正式版收录 4 月到次年 3 月共 12 个关卡，通关后更新记录日常的「月報」，已通关关卡可重访，每关还藏有 5 个小狗摆件。支持日英简繁中与韩语，单人游玩。",
      highlight: "【11-18 発売日決定】個人開発の ANETTAI が『ハコニワデンキ』を 2026-12-01 に Steam で 600 円（税込）で発売すると発表した。　配電盤のパズルで明かりを灯し、壊れた家電を直していく箱庭パズル探索で、4 月から翌年 3 月までの全 12 ステージを収録する。初出は 2026-02 の初公開で窓外のため update 記録。",
      console: {
        status: "2026-12-01 発売予定",
        os: ["Windows（Steam）"],
        monetization: "買い切り 600 円（税込。韓国ウォン 5,600、地域別価格はストアページ参照）",
        developer: "ANETTAI（亜寝帯／個人開発）",
        publisher: "ANETTAI（自社パブリッシング）",
        region: "日本（日本語・英語・簡体字／繁体字中国語・韓国語対応）",
        distribution: "Steam（ダウンロード専売）",
        stores: ["Steam"],
        features: [
          "ミニチュアのジオラマのような箱庭ステージで、パズルを解いて明かりを灯し、壊れた家電を直していくリラックス系パズル探索",
          "祖父に代わって電気屋を任された新米店主アカリと、相棒ロボのランプが、町の人々から届く小さな困り事を解決していく",
          "各ステージは配電盤のパズルで照明を点けるところから始まり、明るくなった店内で壊れた物件を見つけて修理する二段構え",
          "4 月から翌年 3 月までの全 12 ステージを収録し、季節の移り変わりと店のにぎわいの変化を描く。クリアすると日々を記した「月報」が更新される",
          "クリア済みステージはいつでも再訪でき、各面に 5 つ隠された犬の置物を集めるやり込み要素がある。6 月の Steam Next Fest で配信した体験版は 16 件すべて高評価"
        ],
        synopsis: "南国でバカンス中の祖父に代わり、電気屋を任された新米店主アカリ。相棒のロボット、ランプとともに、町の人から届く小さな困り事を一つずつ解決していく。配電盤のパズルで明かりを灯し、壊れた家電の中に隠れた仕掛けを解いて直すと、止まっていたものが動き出す。",
        ipSource: "オリジナル IP（ANETTAI の自社企画・開発・販売。本作がデビュー作）",
        series: "ANETTAI のデビュー作。2026-02 の初公開以降、海外メディアへの掲載と 6 月の Steam Next Fest 体験版を経ての発売となる",
        caution: "開発・販売は日本の個人開発者 ANETTAI で、法人登記・資本構成は一次源で未確認。対応 OS は公式に Windows（Steam）版として案内されており、macOS 版の有無は未確認。"
      },
      news: [
        { source: "4Gamer.net（2026-11-18 発売日 12-01・価格 600 円・作品内容）", url: "https://www.4gamer.net/games/984/G098494/20261118003/" },
        { source: "indiegame.com（2026-11-18 発売日・価格・全 12 ステージ・対応言語・体験版の評価）", url: "https://indiegame.com/en/archives/40417" }
      ],
      videos: [
        { label: "4Gamer.net 記事（アナウンストレーラー・画面写真）", platform: "媒体", url: "https://www.4gamer.net/games/984/G098494/20261118003/" },
        { label: "indiegame.com 記事（トレーラーと作品情報）", platform: "媒体", url: "https://indiegame.com/en/archives/40417" }
      ],
      hype: {
        score: 18,
        signals: [
          "2026-02 の初公開以降、Gematsu や Niche Gamer など海外メディアに取り上げられ、体験版は 16 件すべて高評価と海外の反応が先行している",
          "国内では 4Gamer の単独报道が中心で、Famitsu 期待榜には未登場。600 円の小規模タイトルのため話題の規模は限定的",
          "箱庭ジオラマ×断線・修理という題材は『Unpacking』系の落ち着いたパズル層に刺さるが、日本国内のスマホ新作とは接点が薄い"
        ]
      },
      tags: ["主机PC", "パズル", "Steam", "個人開発", "インディー"]
    },
    {
      id: "isle-raider-g123",
      company: "CTW Inc.",
      companyJp: "CTW株式会社（G123）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-16（G123 にて情報解禁・事前登録開始）",
      capturedAt: "2026-11-18",
      title: {
        jp: "アイルレイダー",
        cn: "海岛掠夺者（官方未公布简中译名）",
        en: "Isle Raider"
      },
      genre: "海洋戦略シミュレーション（ブラウザ／拠点防衛・育成）",
      platforms: ["iOS", "Android", "PC（ブラウザ）"],
      release: "配信日未定（事前登録受付中）",
      releasePrecision: "未定",
      summary: "CTW 于 2026-11-16 在免下载网页游戏平台 G123 上首次公开并开放事前登录的原创海洋战略模拟新作。玩家在漂浮于海面的小小基地上收集并自由配置大炮等战斗设施，构筑属于自己的海上要塞，迎击一波波来袭的海盗；设施种类与摆放位置会大幅改变战局，需针对敌方战力调整布阵，并用战斗获得的报酬持续强化据点。基本免费、内含道具课金，支持日语／英语／繁体中文／韩语，手机、平板与 PC 浏览器可直接开玩，无需下载与注册。配信日与事前登录特典在公开时点均未公布。",
      highlight: "【11-16 G123 で情報解禁・事前登録開始】CTW が海洋戦略シム『アイルレイダー』のゲームページを公開し、事前登録の受付を始めた。　海に浮かぶ拠点に大砲などの戦闘施設を自由配置して海賊の襲撃を迎え撃つ内容で、G123 のブラウザ配信のためダウンロードも会員登録も不要。配信日・事前登録特典はともに本稿執筆時点で未公表。",
      mobile: {
        status: "事前登録受付中（配信日未定）",
        os: ["iOS", "Android", "PC（ブラウザ）"],
        monetization: "基本無料（ゲーム内アイテム課金制）",
        preReg: {
          open: true,
          since: "2026-11-16 〜（G123 のゲームページで受付中）",
          reward: "公式発表なし（特典内容は本稿執筆時点で未公表）"
        },
        developer: "CTW株式会社",
        publisher: "CTW株式会社（G123）",
        region: "日本／グローバル（日本語・英語・繁体字中国語・韓国語の 4 言語）",
        distribution: "ブラウザ配信（G123。ダウンロード・会員登録不要で、スマートフォン・タブレット・PC の Web ブラウザからプレイ）",
        payment: [],
        ipSource: "オリジナル IP（ゲーム内著作表記は「©CTW, INC. All rights reserved.」）",
        series: "G123 のオリジナルタイトル。同プラットフォームは『灼眼のシャナ ブレイズエッジ』『薬屋のひとりごと』などのアニメ IP 作品と、『サイマジック』のような自社オリジナル IP を併売する構成",
        features: [
          "海に浮かぶ小さな拠点を自分だけの海上要塞に育てる、拠点防衛型の海洋戦略シミュレーション",
          "大砲などの戦闘施設を集めて拠点内に自由配置でき、施設の種類と配置の組み合わせで戦い方が大きく変わる",
          "勝利報酬で施設を強化し、拠点の戦力を上げながら次々と現れる強力な海賊に挑む育成ループ",
          "G123 のブラウザ配信のためダウンロード・会員登録は不要。スマートフォン・タブレット・PC の Web ブラウザから直接プレイできる",
          "日本語・英語・繁体字中国語・韓国語の 4 言語に対応し、事前登録を同時受付中"
        ],
        synopsis: "舞台は広大な海に浮かぶ小さな拠点。プレイヤーは海賊の襲撃に備えて大砲をはじめとする戦闘施設を建て、拠点の防衛力を高めていく。獲得した施設は拠点内の好きな位置に置くことができ、敵の特徴や攻撃に合わせて配置を組み替えることで防衛ラインを作り上げる。海賊との戦いに勝てば拠点強化に使える報酬が手に入り、育成と戦闘を繰り返しながらより強力な敵へと挑んでいく。",
        cast: "公式発表なし"
      },
      news: [
        { source: "PR TIMES（CTW 公式発表：作品情報解禁・事前登録開始・ゲーム基本情報・会社概要）", url: "https://prtimes.jp/main/html/rd/p/000001669.000036635.html" },
        { source: "G123 公式ゲームページ（作品紹介・FAQ・事前登録導線）", url: "https://g123.jp/game/island" }
      ],
      videos: [
        { label: "G123 公式ゲームページ（作品紹介・プレイ画面）", platform: "官方站", url: "https://g123.jp/game/island" },
        { label: "CTW 公式プレスリリース（施設配置・バトルの図版）", platform: "PR TIMES", url: "https://prtimes.jp/main/html/rd/p/000001669.000036635.html" }
      ],
      hype: {
        score: 30,
        signals: [
          "G123 はダウンロード不要の HTML5 配信で、スマートフォン・PC のブラウザから直接遊べるため入口は広い",
          "発表は自社プレスリリースと G123 のゲームページが中心で、国内ゲーム媒体の単独報道は本稿執筆時点で確認できていない",
          "拠点配置型の防衛シムは G123 の既存ラインナップ（アニメ IP の RPG 系が中心）とは趣が異なり、新規層の獲得を狙った構成とみられる"
        ]
      },
      tags: ["新作発表", "手游", "原创IP", "シミュレーション", "ブラウザ配信", "事前登録中"]
    },
    {
      id: "console-archives-firemen2",
      company: "ハムスター",
      companyJp: "株式会社ハムスター",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-18（Switch 2／PS5 の配信日を 11-19 に決定）",
      capturedAt: "2026-11-18",
      title: {
        jp: "コンソールアーカイブス ザ・ファイヤーメン2 ピート＆ダニー",
        cn: "Console Archives 消防员2 皮特与丹尼（官方未公布简中译名）",
        en: "Console Archives: The Firemen 2 - Pete & Danny"
      },
      genre: "アクションアドベンチャー（1995 年 PlayStation 作品の復刻）",
      platforms: ["Nintendo Switch 2", "PlayStation 5"],
      release: "2026-11-19。1,200 円（税込）",
      releasePrecision: "日",
      summary: "ハムスター于 2026-11-18 宣布，把 1995 年由ヒューマン发行的 PlayStation 动作冒险《ザ・ファイヤーメン2 ピート＆ダニー》以「コンソールアーカイブス」第 40 弹（csa-0040）的形式复刻，11-19 在 Nintendo Switch 2 与 PlayStation 5 配信，1,200 日元（含税），1〜2 人游玩。舞台是圣诞夜的高科技游乐园：失控的机器人四处纵火，玩家操作纽约 D 区消防署第一小队的ピート与ダニー，用水枪扑灭火焰、救出被困人员。复刻版按系列惯例追加按键配置变更、连射设定、随时存档与部分作品的「巻き戻し」等功能。",
      highlight: "【11-18 配信日決定】ハムスターが『コンソールアーカイブス ザ・ファイヤーメン2 ピート＆ダニー』を Switch 2／PS5 向けに 11-19 配信すると発表した（1,200 円・1〜2 人）。　1995 年の PlayStation 作品の復刻で、シリーズ第 40 弾にあたる。本体は窓外のため update 記録とし、配信当日 19 時から公式生放送を予定する。",
      console: {
        status: "2026-11-19 配信予定（Nintendo Switch 2／PlayStation 5）",
        os: ["Nintendo Switch 2", "PlayStation 5"],
        monetization: "買い切り 1,200 円（税込）",
        developer: "株式会社ハムスター",
        publisher: "株式会社ハムスター",
        region: "日本",
        distribution: "ニンテンドーeショップ／PlayStation Store（ダウンロード専売）",
        stores: ["Nintendo Switch 2", "PlayStation 5"],
        features: [
          "1995 年にヒューマンから PlayStation 向けに発売されたアクションアドベンチャーを、現行機向けに復刻したタイトル",
          "家庭用ゲーム機の名作を復刻する「コンソールアーカイブス」シリーズの第 40 弾（csa-0040）として配信される",
          "ニューヨーク D 地区消防署第一小隊のピートとダニーを操作し、燃え盛る超高層アミューズメントビルから人々を救出する",
          "1 人プレイのほか 2 人同時協力プレイに対応。ピートはホース、ダニーは斧と、担当する装備が異なる",
          "ボタン配置の変更や連射設定、好きなタイミングで作成できるセーブなど、シリーズ共通のサポート機能を搭載する"
        ],
        synopsis: "クリスマスイブの高層アミューズメントビルで、暴走したロボットたちが火を放つ。ニューヨーク D 地区消防署第一小隊のピートとダニーは現場に急行し、燃え広がる館内を進みながら要救助者を探し出す。消火と救出を同時に進める構成で、ステージごとに異なる仕掛けとボスが待ち受ける。",
        ipSource: "原作・権利はヒューマン（1995 年発売の PlayStation 作品）。復刻・配信は株式会社ハムスター",
        series: "「コンソールアーカイブス」第 40 弾。前週 11-12 には『織田信長伝』（csa-0039）が配信されており、週次で追加が続いている",
        caution: "本作は 1995 年作品の復刻であり、新規シナリオや追加モードの有無は公式のタイトルページに記載がない。価格・対応機種・配信日は公式タイトルページとハムスターの発表で確認した。"
      },
      news: [
        { source: "gamebiz（2026-11-18 ハムスター公式発表：配信日 11-19・対応機種・価格・プレイ人数）", url: "https://gamebiz.jp/news/435695" },
        { source: "コンソールアーカイブス 公式タイトルページ（csa-0040・配信日・対応機種・原作情報）", url: "https://www.consolearchives.com/title/csa-0040/" }
      ],
      videos: [
        { label: "公式タイトルページ（作品紹介・画面）", platform: "官方站", url: "https://www.consolearchives.com/title/csa-0040/" },
        { label: "配信記念 公式生放送（2026-11-19 19:00〜・公式チャンネル）", platform: "YouTube", url: "https://www.youtube.com/live/GBZ9dUMkC3U" }
      ],
      hype: {
        score: 20,
        signals: [
          "1995 年の PlayStation 作品で、国内では当時から知名度が限られていた部類のため、復刻単体での話題規模は小さい",
          "「コンソールアーカイブス」は 2026-02 開始のレーベルで、週次配信の定番化により復刻ファンの継続的な関心は見込める",
          "配信当日 19 時からの公式生放送が予定されており、シリーズの告知サイクルに沿った露出は確保されている"
        ]
      },
      tags: ["主机PC", "復刻", "アクションアドベンチャー", "Switch 2", "PS5", "ハムスター"]
    },
    {
      id: "sumikko-gurashi-poka-onsen",
      company: "Nippon Columbia",
      companyJp: "日本コロムビア株式会社",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-19（発売）",
      capturedAt: "2026-11-19",
      title: { jp: "すみっコぐらし ぽかぽか温泉にようこそ", cn: "角落小伙伴 欢迎来到暖呼呼温泉（官方简中名未公布）", en: "Sumikko Gurashi: Welcome to Poka Poka Onsen" },
      genre: "すみっコミュニケーション（温泉旅館育成＋ミニゲーム）",
      platforms: ["Nintendo Switch 2"],
      release: "2026-11-19（6,380 円・税込）",
      releasePrecision: "日",
      summary: "日本哥伦比亚把 San-X《角落小伙伴》做成 Switch 2 温泉旅馆经营游戏，2026-11-19 发售、6,380 日元，是 2014 年 3DS 起「すみっコミュニケーション」系列的首款 Switch 2 作品。怕冷的白熊提议去温泉旅行，到店却发现旅馆忙不过来，于是白熊、企鹅？、炸猪排、猫、蜥蜴五人边泡温泉边帮忙：盖章、调水温、看火候等小游戏完成工作，攒「放松点数」提升人气，再用金币解锁设施。可摆放家具观赏角落小伙伴泡汤、玩蹦床。收录 340 张贴纸、300 套以上服装，单人游玩，无联网对战与聊天，对应日英韩简繁五语言。",
      highlight: "【11-19 本日発売】日本コロムビアが Nintendo Switch 2『すみっコぐらし ぽかぽか温泉にようこそ』を 2026-11-19 に発売した。6,380 円（税込）で、パッケージ版はゲームキーカードでの提供。　2014 年のニンテンドー3DS ソフトから続く「すみっコミュニケーション」シリーズの最新作で、シリーズ初の Switch 2 向けタイトルにあたる。温泉旅館を舞台に、すみっコたちの仕事をミニゲームで手伝って「くつろぎポイント」を稼ぎ、コインで施設を増やして旅館をにぎやかにしていく。ステッカー 340 種・コスチューム 300 種以上を収録し、1 人プレイ専用でオンライン対戦やチャットは非対応。日本語・英語・韓国語・簡体字／繁体字中国語の 5 言語に対応する。",
      console: {
        status: "発売中（2026-11-19）",
        os: ["Nintendo Switch 2"],
        monetization: "パッケージ版（ゲームキーカード）／ダウンロード版 6,380 円（税込）",
        developer: "日本コロムビア株式会社",
        publisher: "日本コロムビア株式会社",
        region: "日本ほか（日本語・英語・韓国語・簡体字／繁体字中国語の 5 言語）",
        distribution: "パッケージ版（ゲームキーカード）／ダウンロード版（ニンテンドーeショップ）",
        stores: ["Nintendo eShop", "My Nintendo Store", "全国のゲーム取扱店"],
        features: [
          "温泉旅館をにぎやかにする「すみっコミュニケーション」。すみっコたちの仕事をミニゲームで手伝い、くつろぎポイントで旅館の人気を上げる",
          "受付のスタンプ押し、温度調整、料理の火加減など、タイミングよく操作する短編ミニゲームを収録",
          "稼いだコインで施設を増やし、家具や飾りを配置すると、すみっコがその周りで遊んだり温泉につかったりする",
          "ミニゲームで得た「温泉メダル」で衣装・飾り・ステッカーを購入。ステッカーは 340 種、コスチュームは 300 種以上",
          "1 人プレイ専用でオンライン対戦・チャットは非対応。日本語・英語・韓国語・簡体字／繁体字中国語の 5 言語"
        ],
        synopsis: "寒さが苦手なしろくまの発案で、すみっコたちは温泉旅館へ出かける。ところが旅館は大忙しで、すみっコたちは温泉を楽しみながら手伝いを始める。受付や温度調整、料理などの仕事をこなし、施設を増やして旅館をにぎやかにしていく。",
        ipSource: "©2026 San-X Co., Ltd.（すみっコぐらし）。ゲーム化・発売は日本コロムビア株式会社",
        series: "2014 年のニンテンドー3DS ソフトから続く「すみっコミュニケーション」シリーズの最新作で、シリーズ初の Nintendo Switch 2 向けタイトル"
      },
      news: [
        { source: "PR TIMES／日本コロムビア（2026-11-19 10:00 発売告知：価格・対応機種・CERO・対応言語・商品概要）", url: "https://prtimes.jp/main/html/rd/p/000005207.000019470.html" },
        { source: "公式サイト（すみっコぐらし ぽかぽか温泉にようこそ：ストーリー・遊び方・収録要素）", url: "https://sgo.columbia-games.jp/" }
      ],
      videos: [
        { label: "公式サイト（PV・CM を掲載）", platform: "官方站", url: "https://sgo.columbia-games.jp/" }
      ],
      hype: {
        score: 28,
        signals: [
          "San-X の『すみっコぐらし』は国内で子どもから大人まで層が厚く、2014 年からのシリーズとして固定客がいる",
          "シリーズ初の Switch 2 対応で、新ハードのキッズ・ファミリー向け定番枠を狙う位置づけ",
          "1 人プレイ専用・オンライン非対応のため、同時接続型の話題形成は見込みにくい",
          "発売当日の告知がプレスリリース中心で、Famitsu 期待榜などの指標には登場していない"
        ]
      },
      tags: ["主机PC", "新作", "すみっコぐらし", "Nintendo Switch 2", "San-X", "日本コロムビア"]
    },
    {
      id: "the-first-zombie",
      company: "Phoenixx ／ THE FIRST ZOMBIE 製作委員会",
      companyJp: "株式会社Phoenixx（販売）／ THE FIRST ZOMBIE 製作委員会",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-19（発売日 2026-12-17 決定）",
      capturedAt: "2026-11-20",
      title: { jp: "THE FIRST ZOMBIE", cn: "THE FIRST ZOMBIE（官方未公布简中译名）", en: "THE FIRST ZOMBIE" },
      genre: "逆ゾンビ・カジュアルアクション",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "2026-12-17（Nintendo Switch／PC Steam 同時発売）",
      releasePrecision: "日",
      summary: "Phoenixx 于 2026-11-19 宣布，由综艺《周三的市中心》制作人藤井健太郎担任制作人的「逆丧尸」动作游戏《THE FIRST ZOMBIE》定于 12 月 17 日在 Nintendo Switch 与 PC（Steam）同步发售，价格未定。主角是一觉醒来变成丧尸的普通青年，他认定把人类都变成丧尸才能拯救世界，于是走上东京街头。玩法以冲撞与撕咬把路人转化为同伴，队伍越大 Z-Level 越高；受到重击会进入爬行状态，移动变慢且受伤加重。舞台取自涩谷、新宿、上野等真实街区，每区设有首领，需与丧尸同伴合力击倒后在限时内输入指令完成处决。部分丧尸可成为「伙伴」带到下一座城市，另有可换装与强化数值的 Z-Shop，以及转化人数收藏界面。单人游玩，对应日语与英语。",
      highlight: "【2026-11-19 発売日決定】『水曜日のダウンタウン』の藤井健太郎がプロデュースする逆ゾンビ系カジュアルアクションが、2026-12-17 に Nintendo Switch／PC（Steam）同時で発売されることが決まった。価格は未定、1 人プレイ専用で日本語・英語に対応。　ゾンビを倒すのではなく増やす側に立つ作品で、街の人間を襲って仲間を増やし、渋谷・新宿・上野などの実在街区を制圧していく。各街のボスは仲間と共にダウンさせたうえで制限時間内にコマンドを入力して撃破し、一部のゾンビは次街へ連れていけるバディになる。",
      console: {
        status: "2026-12-17 発売予定",
        os: ["Nintendo Switch", "Windows (Steam)"],
        monetization: "買い切り。価格は未定",
        developer: "THE FIRST ZOMBIE 製作委員会",
        publisher: "株式会社Phoenixx（THE FIRST ZOMBIE 製作委員会として販売）",
        region: "日本（日本語・英語に対応）",
        distribution: "ダウンロード版（ニンテンドーeショップ／Steam）",
        stores: ["Nintendo eShop", "Steam"],
        features: [
          "ゾンビを倒すのではなく増やす「逆ゾンビゲー」。街の人間を襲ってゾンビ化し、群れを大きくして街を制圧する",
          "攻撃は体当たりと噛みつきの 2 系統。倒した人間はその場で仲間に加わり、群れが大きいほど Z-Level が上がる",
          "渋谷・新宿・上野など実在の街が舞台。各街のボスは仲間と共にダウンさせ、制限時間内のコマンド入力で撃破する",
          "一部のゾンビは「バディ」として次の街へ連れていける。Z-Shop では見た目の変更と能力強化ができる",
          "1 人プレイ専用。日本語・英語に対応し、Steam 版は Windows 11 必須（推奨を含め 64bit 環境）"
        ],
        synopsis: "平凡な日々を送る青年が、ある朝目覚めると全身ゾンビになっていた。しかし彼は疲れ知らずの体を歓迎し、人間をゾンビにすることで世界を救えると考え、東京の街へ繰り出す。街の人を次々と仲間に変え、群れを率いて各街のボスを倒していく。",
        ipSource: "オリジナル IP（『水曜日のダウンタウン』の藤井健太郎がプロデュースする新規企画。番組の翻案ではない）",
        series: "単独作（シリーズ化の発表なし）",
        cast: "公式発表なし"
      },
      news: [
        { source: "ファミ通.com（2026-11-19 発売日決定・プレスリリース全文：対応機種・プレイ人数・価格・対応言語）", url: "https://www.famitsu.com/article/202611/94465" },
        { source: "Steam ストアページ（開発・販売元、対応言語、動作環境）", url: "https://store.steampowered.com/app/5099420/The_First_Zombie" }
      ],
      videos: [
        { label: "Steam ストアページ（トレーラー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/5099420/The_First_Zombie" },
        { label: "ファミ通.com 記事（ゲームプレイ映像・ストーリームービーを掲載）", platform: "媒体", url: "https://www.famitsu.com/article/202611/94465" }
      ],
      hype: {
        score: 42,
        signals: [
          "『水曜日のダウンタウン』の藤井健太郎という地上波バラエティの知名度を接続した企画で、ゲーム情報としては異例の一般メディア露出があった",
          "発売日決定の当日に日本・中国の複数メディアが一斉に記事化し、拡散の初速は大きい",
          "価格・ステージ数・多人プレイの有無が未発表で、予約数やウィッシュリスト数も非公開のため上振れは読めない",
          "Nintendo Switch／Steam の同時発売で、PS5・Xbox 版は発表されていない"
        ]
      },
      tags: ["主机PC", "逆ゾンビ", "Phoenixx", "Nintendo Switch", "Steam", "水曜日のダウンタウン"]
    },
    {
      id: "rakuen-tsuiho-stellar-angel",
      company: "東映アニメーション ／ Studio51",
      companyJp: "東映アニメーション株式会社（発売）／ Studio51株式会社（開発・共同発売）",
      bucket: "update",
      platformClass: "console",
      announceDate: "2026-11-19（最序盤プレイ映像公開）",
      capturedAt: "2026-11-26",
      title: {
        jp: "楽園追放 -The Stellar Angel-",
        cn: "乐园追放 -The Stellar Angel-（官方未公布简中译名）",
        en: "Expelled from Paradise: The Stellar Angel"
      },
      genre: "ビジュアルノベル（SF・分岐型ノベル ADV）",
      platforms: ["Nintendo Switch", "PC (Steam)"],
      release: "2026-11-26（発売済み。Nintendo Switch／PC Steam 同時）",
      releasePrecision: "日",
      summary: "東映アニメーションと Studio51 が共同発売し、Studio51 が開発する SF ビジュアルノベル。2026-11-26 に Nintendo Switch と PC（Steam）で同時発売、パッケージ通常版 6,380 円・限定版 11,880 円・ダウンロード版 5,280 円（税込）、CERO C、日本語／英語対応。脚本は劇場版の前日譚小説『楽園追放 mission.0』を執筆した手代木正太郎。西暦 2400 年、地表に謎の新生物「平行植物」が発生し巨大ワームが人を襲い始めた世界で、事件の中心地スヴァルガを舞台に物語が進む。中核は選択システム「K2-SYSTEM」で、要所でアンジェラの心を「絆」と「覚悟」の二択に振り分け、選び方で経路と結末が分岐する。",
      highlight: "【11-26 発売・配信開始】東映アニメーション×Studio51 の完全新作ノベルが予定どおり Switch／PC Steam で同時発売、DL 5,280 円・日英対応で CERO C。　11-19 には最序盤約 33 分の実機プレイ映像を公開していた。　K2-SYSTEM はアンジェラの心を「絆 -KIZUNA-」と「覚悟 -KAKUGO-」に二分する二択で、選択の累積が経路を分け、後戻りのできない結末も用意される。劇場版『楽園追放 心のレゾナンス』（11-13 公開）と同時期に展開しつつ、ゲームは劇場版とは別の道筋を描く。",
      console: {
        status: "2026-11-26 発売中",
        os: ["Nintendo Switch", "Windows (Steam)"],
        monetization: "買い切り。パッケージ通常版 6,380 円／限定版 11,880 円／ダウンロード版 5,280 円（いずれも税込）",
        developer: "Studio51株式会社",
        publisher: "東映アニメーション株式会社／Studio51株式会社",
        region: "日本（日本語・英語対応。Switch 版のパッケージ／ダウンロードは日本国内向け、Steam 版は各国展開）",
        distribution: "パッケージ版（全国の取扱店）／ダウンロード版（ニンテンドーeショップ・Steam）",
        stores: ["Nintendo eShop", "Steam", "全国の取扱店"],
        features: [
          "2014 年の劇場アニメ『楽園追放 -Expelled from Paradise-』の世界設定を引き継ぐ公式の完全新作ノベル。脚本は前日譚小説『mission.0』の手代木正太郎",
          "物語の要所でアンジェラの心を「絆 -KIZUNA-」と「覚悟 -KAKUGO-」に振り分ける独自システム「K2-SYSTEM」。選択の累積で経路とエンディングが変化する",
          "分岐の先には後戻りのできない結末も用意され、一本道ではなく選び直しを前提とした読み方が求められる構成",
          "主要場面はフルボイス。アンジェラ役の釘宮理恵、ディンゴ役の三木眞一郎ら劇場版のキャストが続投し、新キャラクターのナアマ、アラディアが加わる",
          "限定版には書き下ろし小説『風の白鯨』（約 70 ページ・手代木正太郎著）、オリジナルサウンドトラック、B2 タペストリー、天使の羽風メタルブックマーカーを同梱"
        ],
        synopsis: "西暦 2400 年、ナノハザードで地表が壊滅して以来、人類の 98％ は肉体を捨てて仮想空間ディーヴァへ移住していた。そんな地表に謎の新生物「平行植物」が発生し、繁殖域の周辺には巨大ワームが出没して人を襲い始める。発生の中心地は疫病でゴーストタウン化した砂漠の町スヴァルガ。時を同じくして、ナノハザードの極秘ファイル「グレイ・グー」を盗んだディーヴァ保安局のエージェントが地上へ逃走し、その行方もまたスヴァルガへと続いていた。",
        ipSource: "東映アニメーション×ニトロプラスの劇場アニメ『楽園追放 -Expelled from Paradise-』（2014 年／監督 水島精二・脚本 虚淵玄）を原作とする公式続編。劇場版の前日譚小説『楽園追放 mission.0』の著者である手代木正太郎がゲーム脚本を担当",
        series: "楽園追放（劇場版 2014／劇場版『楽園追放 心のレゾナンス』2026-11-13 公開／本作は家庭用ゲーム）",
        cast: "アンジェラ・バルザック（釘宮理恵）、ディンゴ／ザリク・カジワラ（三木眞一郎）、ナアマ（榊原ゆい）、アラディア（櫻井浩美）"
      },
      news: [
        {
          source: "AppBank ゲーム（2026-11-19：最序盤プレイ映像・K2-SYSTEM・製品概要・価格）",
          url: "https://www.appbank.net/2026/11/19/game/3171065.php"
        },
        {
          source: "『楽園追放 -The Stellar Angel-』公式サイト（PRODUCTS：機種・発売日・価格・対応言語／MOVIE）",
          url: "https://game.rakuen-tsuiho.com/"
        },
        {
          source: "Steam ストアページ（ウィッシュリスト受付・対応言語）",
          url: "https://store.steampowered.com/app/4607420/"
        },
        {
          source: "任天堂 eショップ（Nintendo Switch 版 商品ページ）",
          url: "https://store-jp.nintendo.com/item/software/D70010000129857"
        },
        {
          source: "Enduins（2026-11-26：東映アニメーション公式リリース転載／発売開始・価格・対応言語）",
          url: "https://www.enduins.com/news/toei-animation-co-ltd-expelled-from-paradise-the-stellar-angel"
        }
      ],
      videos: [
        {
          label: "公式サイト MOVIE 節（最序盤プレイ動画・ストーリーPV・ティザーPV）",
          platform: "公式サイト",
          url: "https://game.rakuen-tsuiho.com/"
        },
        {
          label: "Steam ストアページ（トレーラー・スクリーンショット）",
          platform: "Steam",
          url: "https://store.steampowered.com/app/4607420/"
        }
      ],
      hype: {
        score: 54,
        signals: [
          "劇場版『楽園追放 心のレゾナンス』が 11-13 に公開された直後の発売で、IP 全体の露出が重なる",
          "2014 年劇場版のスタッフ・キャスト（釘宮理恵／三木眞一郎）続投とあって旧作ファンの関心は高い",
          "Switch 版が日本国内向け、Steam 版が各国展開という形で、英語圏メディア（Gematsu 系）の報道も出ている",
          "パッケージ・限定版・ダウンロードの 3 形態を用意するが、予約数やウィッシュリスト数は非公開"
        ]
      },
      tags: ["主机PC", "ビジュアルノベル", "東映アニメーション", "Studio51", "Nintendo Switch", "Steam", "楽園追放", "SF"],
      caution: "企画の初報は 2026-05-14 と海外メディアが伝えており（日本語一次源で初報日を確定できず）、観測窓（09-20 以降）の外。窓内では 11-26 の発売と 11-19 の映像公開が該当するため bucket は update とした。"
    },
    {
      id: "snoopy-games-noutore-puzzle",
      company: "テレビ東京コミュニケーションズ",
      companyJp: "株式会社テレビ東京コミュニケーションズ（発行・運営）／ 開発：株式会社ユニティ",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-11（配信開始）",
      capturedAt: "2026-11-20",
      title: {
        jp: "スヌーピー ゲームズ ～ サクッと脳トレパズル",
        cn: "史努比 游戏 ～ 轻松脑力益智（官方未公布简中译名）",
        en: "Snoopy Games"
      },
      genre: "脳トレ・パズル（カジュアル／4 種のミニゲーム集）",
      platforms: ["iOS", "Android"],
      release: "2026-11-11（配信開始・日本国内）",
      releasePrecision: "日",
      summary: "テレビ東京コミュニケーションズが発行・運営し、株式会社ユニティが開発する『ピーナッツ』公式の脳トレパズルアプリ。2026-11-11 に日本国内向けに iOS／Android で配信を開始した。価格は完全無料で広告表示あり、iOS 15.6 以上・Android 8.0 以上に対応。1 本に「マッチナンバーズ」「フラワーパズル」「ソートパズル」「スターキャッチ」の 4 種を収録し、スヌーピーとピーナッツの仲間たちが登場する。開発担当者は「仕事の合間や移動中のすきま時間に頭を切り替える脳トレ」を狙いとしたとコメントしており、知育から大人の脳活性化までを想定した設計。事前登録は行わず、配信開始と同時に App Store／Google Play で公開された。",
      highlight: "【11-11 配信開始　事前登録なしの直配信】テレビ東京コミュニケーションズ発行・ユニティ開発の『ピーナッツ』公式脳トレアプリが、日本国内の iOS／Android 向けに完全無料（広告あり）で登場。　マッチナンバーズ／フラワーパズル／ソートパズル／スターキャッチの 4 種を 1 本に収録し、スヌーピーと仲間たちの世界観で遊ぶ構成。iOS 15.6 以上・Android 8.0 以上、配信地域は日本のみ。",
      mobile: {
        status: "正式サービス中（2026-11-11 配信開始）",
        os: ["iOS 15.6 以上", "Android 8.0 以上"],
        monetization: "完全無料（広告表示あり）",
        preReg: {
          open: false,
          since: "",
          reward: "事前登録は実施せず、2026-11-11 に直接配信を開始した"
        },
        developer: "株式会社ユニティ",
        publisher: "株式会社テレビ東京コミュニケーションズ",
        region: "日本（配信地域は日本国内のみ）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "『ピーナッツ（PEANUTS）』（©2026 Peanuts Worldwide LLC）。スヌーピーとピーナッツの仲間たちが登場する公式ライセンス作品",
        series: "スヌーピー ゲームズ（本作 1 作のみ）",
        features: [
          "「マッチナンバーズ」「フラワーパズル」「ソートパズル」「スターキャッチ」の 4 種を 1 本に収録した脳トレ集",
          "マッチナンバーズは時間制限なしで数字を重ねて大きくしていく方式、フラワーパズルは瞬間的な情報処理と計画性を要する高難度設計",
          "ソートパズルはステージが進むと瓶の数と種類が増え、スターキャッチはタップで上昇・離して下降するアクションで目と手の連動を試す",
          "完全無料で広告表示のみ。課金要素はなく、すきま時間に短時間で遊ぶ想定の設計",
          "配信地域は日本国内のみ。日本語のみの提供で、海外ストアでは展開していない"
        ],
        synopsis: "スヌーピーとピーナッツの仲間たちが登場する、完全無料の脳トレパズルアプリ。4 種類のミニゲームを切り替えながら、数字合わせ・花のパズル・瓶の仕分け・星集めに挑戦する。ステージクリアで先へ進む形式ではなく、各ゲームを自分のペースで反復して遊ぶ構成になっている。",
        cast: "公式発表なし（キャラクターは原作『ピーナッツ』の設定に準拠）"
      },
      news: [
        {
          source: "AppBank ゲーム（2026-11-20：配信開始・開発元・収録ゲーム 4 種・対応環境）",
          url: "https://www.appbank.net/2026/11/20/game/3170269.php"
        },
        {
          source: "App Store 商品ページ（配信日・価格・対応 OS）",
          url: "https://apps.apple.com/jp/app/id6797800901"
        },
        {
          source: "Google Play 商品ページ（配信日・開発者情報）",
          url: "https://play.google.com/store/apps/details?id=jp.txcom.snoopy.minigames"
        }
      ],
      videos: [
        {
          label: "App Store 商品ページ（プレビュー映像）",
          platform: "App Store",
          url: "https://apps.apple.com/jp/app/id6797800901"
        },
        {
          label: "Google Play 商品ページ（紹介映像・スクリーンショット）",
          platform: "Google Play",
          url: "https://play.google.com/store/apps/details?id=jp.txcom.snoopy.minigames"
        }
      ],
      hype: {
        score: 32,
        signals: [
          "スヌーピーという国内認知度の高いライセンスを使いながら、配信は日本国内限定・完全無料という小規模な位置づけ",
          "テレビ東京グループのアプリ事業子会社が発行し、開発は株式会社ユニティ。ゲーム専業スタジオの新作ではない",
          "事前登録を行わず配信後に発表する形のため、配信初速の指標（登録者数・順位）が公開されていない",
          "4 種のミニゲーム集で、深い遊びより短時間の反復を狙う設計。中核ゲーマー向けの話題性は限定的"
        ]
      },
      tags: ["手游", "パズル", "脳トレ", "テレビ東京コミュニケーションズ", "スヌーピー", "ピーナッツ", "ライセンス"]
    },
    {
      id: "kawaii-lab-game-project",
      company: "アピリッツ・ファンカルチャーパートナー（アピリッツグループ）× アソビシステム",
      companyJp: "株式会社アピリッツ・ファンカルチャーパートナー／株式会社アソビシステム（協力）",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-26（タイトル『KAWAII LAB. リズム研究中！』決定・事前登録を 21:00 より開始）",
      capturedAt: "2026-11-27",
      title: { jp: "KAWAII LAB. リズム研究中！", cn: "KAWAII LAB. 节奏研究中！", en: "KAWAII LAB. Rhythm Kenkyuchu!" },
      genre: "リズムゲーム",
      platforms: ["iOS", "Android"],
      release: "配信日未定（App Store／Google Play で事前登録受付中）",
      releasePrecision: "未定",
      summary: "原宿発のアイドルプロジェクト「KAWAII LAB.」にとって初となる公式スマートフォンゲーム。2026-11-21 にアピリッツ・ファンカルチャーパートナーとアソビシステムが共同で企画を発表し、11-26 20:00 の公式特番でタイトル『KAWAII LAB. リズム研究中！』と事前登録の開始が公表された。FRUITS ZIPPER・CANDY TUNE・SWEET STEADY・CUTIE STREET・MORE STAR の 5 グループ総勢 36 名が登場し、全曲にライブ映像を使った 50 曲以上のリズムゲームと、アプリ限定の撮り下ろしフォト・ムービーのコレクションで構成する。基本無料＋アプリ内課金、企画・開発・運営はアピリッツ・ファンカルチャーパートナー。配信日は未定。",
      highlight: "【11-26 タイトル決定・事前登録開始】『KAWAII LAB. リズム研究中！』のタイトルが決まり、11-26 21:00 から App Store／Google Play で事前登録が始まった。5 グループ総勢 36 名が登場し、全曲ライブ映像使用の 50 曲以上を収録。事前登録者数に応じたゲーム内アイテムを配布し、20 万人達成で広告ジャック企画を実施する。　11-21 の企画発表から 5 日でタイトルと登録導線が揃い、配信日はなお未定。基本無料＋アプリ内課金の運営型リズムゲームで、企画・開発・運営はアピリッツ・ファンカルチャーパートナー、IP 側のアソビシステムが協力する。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アプリ内課金あり）",
        preReg: {
          open: true,
          since: "2026-11-26 21:00",
          reward: "事前登録者数に応じてゲーム内アイテムを配布。20 万人達成で広告ジャック企画を実施し、以降も追加報酬を用意"
        },
        developer: "株式会社アピリッツ・ファンカルチャーパートナー",
        publisher: "株式会社アピリッツ・ファンカルチャーパートナー",
        region: "日本",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "アソビシステムが展開するアイドルプロジェクト「KAWAII LAB.」（FRUITS ZIPPER・CANDY TUNE・SWEET STEADY・CUTIE STREET・MORE STAR の 5 グループ、総勢 36 名）。IP 保有側のアソビシステムが協力し、アピリッツ・ファンカルチャーパートナーが企画・開発・運営を担う",
        series: "KAWAII LAB. 初のスマートフォン向け公式ゲーム",
        features: [
          "全曲にライブ映像を使ったリズムゲームで、KAWAII LAB. の楽曲を 50 曲以上収録",
          "5 グループ総勢 36 名が登場（FRUITS ZIPPER／CANDY TUNE／SWEET STEADY／CUTIE STREET／MORE STAR）",
          "アプリ限定の撮り下ろしフォトとムービーを収録し、コレクション要素を搭載",
          "基本無料＋アプリ内課金の運営型。事前登録は App Store／Google Play で受付中"
        ],
        synopsis: "原宿発のアイドルプロジェクト「KAWAII LAB.」初の公式スマートフォンゲーム。ライブ映像を使ったリズムゲームを軸に、アプリでしか見られない撮り下ろしのフォトとムービーを集めながらメンバーの新しい魅力に触れる構成。",
        cast: "FRUITS ZIPPER／CANDY TUNE／SWEET STEADY／CUTIE STREET／MORE STAR の 5 グループ総勢 36 名（個別の出演者名は公式発表なし）"
      },
      news: [
        { source: "AppBank（2026-11-26 タイトル決定と事前登録 21:00 開始・収録 50 曲以上・5 グループ 36 名・20 万人で広告ジャック）", url: "https://www.appbank.net/2026/11/26/game/3178992.php" },
        { source: "公式サイト『KAWAII LAB. リズム研究中！』", url: "https://kawaiilab-rhythm-kenkyuchu.com" },
        { source: "App Store（事前登録ページ）", url: "https://apps.apple.com/jp/app/kawaii-lab-%E3%83%AA%E3%82%BA%E3%83%A0%E7%A0%94%E7%A9%B6%E4%B8%AD/id6809792283" }
      ],
      videos: [
        { label: "App Store ページ（ゲームトレーラーを掲載）", platform: "App Store", url: "https://apps.apple.com/jp/app/kawaii-lab-%E3%83%AA%E3%82%BA%E3%83%A0%E7%A0%94%E7%A9%B6%E4%B8%AD/id6809792283" },
        { label: "公式 YouTube チャンネル（11-26 20:00 の公式特番を配信）", platform: "YouTube", url: "https://www.youtube.com/@kawaiilab_game" }
      ],
      hype: {
        score: 44,
        signals: [
          "KAWAII LAB. は FRUITS ZIPPER・CANDY TUNE・CUTIE STREET らを擁し、若年層での認知が高い国内アイドル群",
          "タイトル決定と同時に App Store／Google Play の事前登録導線が開設され、20 万人で広告ジャックという分かりやすい目標を設定",
          "収録 50 曲以上のライブ映像をそのまま使う構成で、既存ファンの課金動機が作りやすい",
          "配信日・価格体系・運営会社の実績（運営型リズムゲームは初の大型企画）が未公開で、数値シグナルは限定的"
        ]
      },
      tags: ["新作", "手游", "リズムゲーム", "アイドル", "KAWAII LAB.", "アピリッツ", "アソビシステム"]
    },
    {
      id: "makendo-1-2",
      company: "エディア",
      companyJp: "株式会社エディア",
      bucket: "new",
      platformClass: "console",
      announceDate: "2026-11-24（発売日 2027-03-18 決定・予約受付開始）",
      capturedAt: "2026-11-24",
      title: { jp: "負けるな！魔剣道1＆2", cn: "不许输！魔剑道1＆2（官方未公布简中译名）", en: "Makeruna! Makendo 1 & 2" },
      genre: "横スクロールアクション＋2D対戦格闘（2 作品収録の復刻版）",
      platforms: ["Nintendo Switch", "PlayStation 5", "PC (Steam)"],
      release: "2027-03-18（通常版／DL版 8,580 円、特装版 16,280 円・税込）",
      releasePrecision: "日",
      summary: "エディア于 2026-11-24 宣布，把 1990 年代的 cult 系列《負けるな！魔剣道》与续作《負けるな！魔剣道2 決めろ！妖怪総理大臣》合并为《負けるな！魔剣道1＆2》，2027-03-18 在 Nintendo Switch、PlayStation 5 与 PC（Steam）发售，同日开放预约。两作保留当年点阵画面与游戏性：第 1 作是女高中生剑野舞成为「魔剣道士」、在上学路上击退妖怪的横版动作，第 2 作是妹妹剑野光在武斗大会与妖怪对战的 2D 格斗。通常版／下载版 8,580 日元，含复刻海报风大挂布与原声 CD 等的特装版 16,280 日元（均含税）。",
      highlight: "【11-24 発売日決定・予約開始】エディアが『負けるな！魔剣道1＆2』を 2027-03-18 に Switch／PS5／Steam で発売すると発表し、予約受付を開始した。　1990 年代の 2 作を当時のドット絵とゲーム性のまま 1 本にまとめた復刻版で、通常版 8,580 円・特装版 16,280 円（税込）。",
      console: {
        status: "2027-03-18 発売予定（予約受付中）",
        os: ["Nintendo Switch", "PlayStation 5", "PC（Steam）"],
        monetization: "買い切り 8,580 円（税込）／特装版 16,280 円（税込）",
        developer: "株式会社エディア",
        publisher: "株式会社エディア",
        region: "日本",
        distribution: "パッケージ＋ダウンロード（Steam・各機種ストア）",
        stores: ["Nintendo Switch", "PlayStation 5", "Steam"],
        features: [
          "1990 年代に登場した『負けるな！魔剣道』と続編『負けるな！魔剣道2 決めろ！妖怪総理大臣』を 1 本にまとめた復刻版",
          "第 1 作は女子高生・剣野舞が魔剣道士として通学路の妖怪を斬り進む横スクロールアクション",
          "第 2 作は妹・剣野光が闘技大会で妖怪たちと戦う 2D 対戦格闘",
          "発売当時のドット絵とゲーム性をそのまま収録する方針（4Gamer 報道）",
          "通常版／DL 版 8,580 円、復刻ポスター風ビッグタペストリーやサントラ CD を同梱する特装版 16,280 円（いずれも税込）"
        ],
        synopsis: "女子高生の剣野舞が魔剣道士となり、通学途中に現れる妖怪たちを倒しながら進む横スクロールアクションと、その妹・剣野光が闘技大会で妖怪と戦う 2D 格闘ゲームを収録する。物語もゲーム性も 1990 年代のまま、当時のドット絵で遊べる形にまとめられている。",
        ipSource: "『負けるな！魔剣道』シリーズ（1990 年代発売。復刻・発売：株式会社エディア）",
        series: "負けるな！魔剣道シリーズ（第 1 作＋『負けるな！魔剣道2 決めろ！妖怪総理大臣』）",
        caution: "原作 2 作の初出機種・当時の発売元は本記事では確認していない。収録内容と価格は 4Gamer の報道およびエディア公式サイトの製品情報による。",
      },
      news: [
        { source: "4Gamer（2026-11-24 発売日 2027-03-18 決定・予約受付開始・収録 2 作の内容・価格）", url: "https://www.4gamer.net/games/060/G106069/20261124020/" },
        { source: "公式サイト『負けるな！魔剣道1＆2』（エディアゲーム）", url: "https://edia-game.com/makendo" }
      ],
      videos: [
        {
          label: "公式サイト『負けるな！魔剣道1＆2』（製品情報・画面写真）",
          platform: "公式サイト",
          url: "https://edia-game.com/makendo"
        },
        {
          label: "4Gamer 記事（画面写真ギャラリー 全 7 点）",
          platform: "媒体",
          url: "https://www.4gamer.net/games/060/G106069/20261124020/"
        }
      ],
      hype: {
        score: 22,
        signals: [
          "1990 年代のカルト人気シリーズで、当時のドット絵をそのまま残す復刻として古参ファンの反応がある",
          "エディアは旧作復刻を継続的に手がけており（『天使の詩 Memorial Collection』等）、今回は 2 作同梱の初のセット化",
          "発表は 4Gamer など国内ゲーム媒体のみで、Famitsu 期待榜には未登場。新規ユーザー獲得力は限定的"
        ]
      },
      tags: ["主机PC", "新作", "復刻", "横スクロールアクション", "格闘", "Switch", "PS5", "Steam", "エディア"]
    },
{
      id: "fashion-mall-story",
      company: "Kairosoft",
      companyJp: "株式会社カイロソフト",
      bucket: "update",
      platformClass: "multi",
      announceDate: "2026-11-26（Nintendo Switch 2／Switch 版の発売日 2026-12-03 を決定）",
      capturedAt: "2026-11-27",
      title: { jp: "ファッションモール物語", cn: "时尚购物中心物语", en: "Fashion Mall Story" },
      genre: "経営シミュレーション",
      platforms: ["Nintendo Switch 2", "Nintendo Switch", "iOS", "Android"],
      release: "2026-12-03（Nintendo Switch 2／Switch、ダウンロード専売）。iOS／Android 版は 2026-07-03 に配信済み",
      releasePrecision: "日",
      summary: "カイロソフトのショッピングモール経営シミュレーション。街角の小さなテナントから始め、服の型と装飾を組み合わせてオリジナルの洋服を作り、ネイルやフレグランス、カフェなどのテナントを誘致してフロアを設計しながら、トレンドの発信地になることを目指す。客の相談にコーディネートを提案して夢を叶えるとモデルとして協力してもらえ、店の評判が SNS で広がるとカリスマ店員とのファッションバトルが発生、勝利すると新ジャンルの服を開発できる。iOS／Android 版は 2026-07-03 から買い切り 1,000 円で配信中。2026-11-26 に Nintendo Switch 2／Switch 版を 2026-12-03 に発売すると発表した。",
      highlight: "【11-26 Switch 版 12-03 発売決定】カイロソフトが『ファッションモール物語』の Nintendo Switch 2／Switch 版を 2026-12-03 にダウンロード専売で発売すると発表した。Switch 2 版 2,000 円／Switch 版 1,500 円で、12-16 までは各 10％オフ（1,800 円／1,350 円）。Switch 版の購入者向けに 500 円のアップグレードパスも用意する。　iOS／Android 版は 2026-07-03 から買い切り 1,000 円で配信中の現行機移植。Switch 2 版は表示範囲が広がってドット絵も高精細になり、TV モードで 4K に対応、Joy-Con 2 のマウス操作も使える。ゲーム内容は Switch 版と同一。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "買い切り 1,000 円（税込）",
        preReg: {
          open: false,
          since: "対象外（買い切り配信のため事前登録なし）",
          reward: "対象外"
        },
        developer: "株式会社カイロソフト",
        publisher: "株式会社カイロソフト",
        region: "日本",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "オリジナル IP（カイロソフト自社企画の経営シミュレーション）",
        series: "カイロソフトの経営シミュレーションシリーズ（『ゲーム発展国++』『冒険ダンジョン村』などと同系統のドット絵経営シム）",
        features: [
          "服の型と装飾を組み合わせてオリジナルの洋服をデザインし、店頭に並べて集客する",
          "ネイル・フレグランス・カフェなどのテナントを誘致し、フロア構成を設計してモール全体を育てる",
          "来店客にコーディネートを提案し、夢を叶えるとモデルとして起用できる",
          "店の評判が SNS で広がるとカリスマ店員とのファッションバトルが発生し、勝利で新ジャンルを開発できる"
        ],
        synopsis: "街角の小さなテナントから始まり、オリジナルの洋服づくりとテナント誘致でショッピングモールを育てていく経営シミュレーション。客一人ひとりの相談に乗ってコーディネートを提案し、モデルやスタッフとして仲間に加えながら、街のトレンドを握る施設を目指す。",
        cast: "公式発表なし（キャラクター主体の経営シミュレーションのため主要声優の発表はない）"
      },
      console: {
        status: "2026-12-03 発売予定（Nintendo Switch 2／Nintendo Switch）",
        os: ["Nintendo Switch 2", "Nintendo Switch"],
        monetization: "Switch 2 版 2,000 円／Switch 版 1,500 円（税込・ダウンロード専売）。12-16 まで各 10％オフ、Switch 版購入者向けに 500 円のアップグレードパス",
        developer: "株式会社カイロソフト",
        publisher: "株式会社カイロソフト",
        region: "日本",
        distribution: "ダウンロード専売（ニンテンドーeショップ）",
        stores: ["ニンテンドーeショップ"],
        features: [
          "カイロソフトの経営シミュレーションを Switch 2／Switch 向けに移植したダウンロード専売版",
          "Switch 2 版は表示範囲が広がり、ドット絵が高精細化。TV モードで 4K 解像度に対応する",
          "Joy-Con 2 によるマウス操作に対応し、ゲーム内容は Switch 版から変更しない",
          "12-16 までの発売記念セールで各 10％オフ、Switch 版から Switch 2 版へのアップグレードパスも用意"
        ],
        synopsis: "洋服のデザインとテナント誘致でショッピングモールを育てる経営シミュレーションの現行機版。オリジナルの服を作って売り、客のコーディネート相談に乗り、モデルやスタッフを仲間に加えながら、最高ランクのファッションモールを目指す。",
        ipSource: "オリジナル IP（カイロソフト自社企画）",
        series: "カイロソフトの経営シミュレーションシリーズ"
      },
      news: [
        { source: "4Gamer（2026-11-26 Switch 2／Switch 版を 12-03 にダウンロード専売で発売・価格とセール・Switch 2 版の仕様）", url: "https://www.4gamer.net/games/061/G106156/20261126007/" },
        { source: "カイロソフト公式『ファッションモール物語』製品ページ", url: "https://kairosoft.net/game/appli/fashion.html" },
        { source: "App Store（iOS 版・買い切り 1,000 円）", url: "https://apps.apple.com/jp/app/%E3%83%95%E3%82%A1%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%A2%E3%83%BC%E3%83%AB%E7%89%A9%E8%AA%9E/id6786246807" }
      ],
      videos: [
        { label: "4Gamer 記事（Switch 2 Edition 公式トレーラー／Switch 版公式トレーラーを掲載）", platform: "媒体", url: "https://www.4gamer.net/games/061/G106156/20261126007/" },
        { label: "カイロソフト公式『ファッションモール物語』製品ページ（スクリーンショット）", platform: "官方站", url: "https://kairosoft.net/game/appli/fashion.html" }
      ],
      hype: {
        score: 48,
        signals: [
          "カイロソフトは『ゲーム発展国++』『ドラえもんのどら焼き屋さん物語』などで国内に固定ファンを持つ老舗の経営シム専門メーカー",
          "iOS／Android 版が 2026-07-03 から買い切り 1,000 円で配信されており、Switch 版は既存人気作の移植という位置づけ",
          "Switch 2 版で 4K 対応と Joy-Con 2 マウス操作を追加し、発売記念の 10％オフとアップグレードパスで買い替え導線を用意",
          "新規 IP の発表的な話題性はなく、期待度は移植作としては標準的な水準にとどまる"
        ]
      },
      tags: ["手游", "経営シミュレーション", "Switch2", "カイロソフト", "移植"]
    },
    {
      id: "itsuwari-no-alice-retold-tale",
      company: "ビジュアルアーツ（VISUAL ARTS）／ team Aeca",
      companyJp: "株式会社ビジュアルアーツ（VISUAL ARTS）／ team Aeca",
      bucket: "new",
      platformClass: "pc",
      announceDate: "2026-11-27（発売）",
      capturedAt: "2026-11-27",
      title: {
        jp: "偽りのアリス -Retold Tale-",
        cn: "虚妄爱丽丝 -岐梦重缘-（Steam 官方简中名）",
        en: "The False Alice: Retold Tale"
      },
      genre: "ビジュアルノベル（ダークファンタジー・分岐型ノベル ADV）",
      platforms: ["PC (Steam)"],
      release: "2026-11-27（発売済み。PC Steam 専売）",
      releasePrecision: "日",
      summary: "ビジュアルアーツが社内チーム team Aeca 名義で開発し、2026-11-27 に PC（Steam）で発売した分岐型ビジュアルノベル。2019 年に配信されサービスを終えたスマホゲーム『偽りのアリス』の本編シナリオを原作に、シナリオと演出を一から再構築した。クラウドファンディングで総額 6,400 万円の支援を集め、テキストは 60 万字以上、声優陣によるフルボイスと差分込み 150 枚以上のイベントスチルを収録する。同じ名を持つ「失敗作」が最後の一人になるため殺し合う世界で、記憶を失った「先生」が三人のアリスの物語を語り直していく筋立てで、選択の累積が結末を分ける。",
      highlight: "【11-27 発売】ビジュアルアーツ（開発 team Aeca）が『偽りのアリス -Retold Tale-』を PC（Steam）で発売、通常 3,500 円・12-11 まで 2,800 円。　2019 年配信のスマホゲーム『偽りのアリス』の本編シナリオを、サービス終了後も残る形にするため再構築した作品で、クラウドファンディングで総額 6,400 万円を集めた。テキスト 60 万字以上、フルボイス、差分込み 150 枚以上のイベントスチルという規模で、日本語・英語・中国語（簡体字）の 3 言語に対応する。本編と同時にオリジナルサウンドトラックと公式デジタルアートブックも発売され、3 点をまとめたデジタルコレクションも用意された。",
      console: {
        status: "2026-11-27 発売中",
        os: ["Windows (Steam)"],
        monetization: "買い切り 3,500 円（税込）。12-11 までセール価格 2,800 円（税込）。オリジナルサウンドトラックと公式デジタルアートブック、両者をまとめたデジタルコレクションも別売",
        developer: "株式会社ビジュアルアーツ（VISUAL ARTS）／ team Aeca",
        publisher: "株式会社ビジュアルアーツ（VISUAL ARTS）",
        region: "日本（日本語・英語・中国語〈簡体字〉対応。Steam で各国配信）",
        distribution: "ダウンロード専売（Steam）",
        stores: ["Steam"],
        features: [
          "2019 年に配信されサービスを終えたスマホゲーム『偽りのアリス』の本編シナリオを、ノベルゲームとして残すために再構築した作品。クラウドファンディングで総額 6,400 万円の支援を集めた",
          "テキスト量 60 万字以上、声優陣によるフルボイス、差分を含む 150 枚以上のイベントスチルを収録。物語の要所で選択が入り、選び方で結末が分岐する",
          "既読スキップ・バックログ・オート・早送り、任意のセーブ／ロード、鑑賞済みイベントスチルを眺められるギャラリーを搭載",
          "本編と同時にオリジナルサウンドトラック（オープニングテーマ・エンディングテーマ収録）と公式デジタルアートブックを発売。3 点をまとめたデジタルコレクションも用意",
          "日本語・英語・中国語（簡体字）の 3 言語に対応するが、フルボイスは日本語のみ"
        ],
        synopsis: "同じ名を持つ「失敗作」が出会えば互いに殺し合わなければならず、最後に生き残った一人だけが「本物」になれる——そんな規則に支配された、捨てられた物語の集積所。記憶を失った「先生」はそこで三人のアリスと出会う。いずれも『不思議の国のアリス』の失敗作で、本物になるために殺し合う運命を負っていた。",
        ipSource: "2019 年に配信されたスマホゲーム『偽りのアリス』（ビジュアルアーツ）のノベルゲーム化作品。原作の本編シナリオを基にシナリオと演出を再構築しており、同社のオリジナル IP の再構成にあたる",
        series: "偽りのアリス（2019 年配信のスマホゲーム／本作はそのノベルゲーム版）",
        cast: "メインキャスト（Steam ストアページ表記）：悠木碧・斎藤千和・福圓美里・水瀬いのり・伊瀬茉莉也。役名の日本語表記は公式に未公開のため省略"
      },
      news: [
        { source: "4Gamer（2026-11-27：発売・価格とセール・スマホ版からの再構築・支援総額 6,400 万円）", url: "https://www.4gamer.net/games/950/G095082/20261127021/" },
        { source: "Steam ストアページ（発売日・対応言語・価格・収録内容）", url: "https://store.steampowered.com/app/4013270/" },
        { source: "4Gamer 作品ページ『偽りのアリス -Retold Tale-』", url: "https://www.4gamer.net/games/950/G095082/" }
      ],
      videos: [
        { label: "Steam ストアページ（オープニングムービー・スクリーンショット）", platform: "Steam", url: "https://store.steampowered.com/app/4013270/" },
        { label: "4Gamer 発売記事（画面写真ギャラリー）", platform: "媒体", url: "https://www.4gamer.net/games/950/G095082/20261127021/" }
      ],
      hype: {
        score: 34,
        signals: [
          "クラウドファンディングで 6,400 万円を集めた経緯があり、原作スマホ版のプレイヤー層に絞った指名買いが見込める企画",
          "PC のビジュアルノベル市場では中規模の話題にとどまり、Famitsu 期待榜や大手媒体の特集には登場していない",
          "日本語・英語・簡体字の 3 言語同時展開で、海外のノベルゲーム層にも届く導線は用意されている",
          "販売本数・ウィッシュリスト数は非公開のため、期待度は公開情報の範囲での定性評価"
        ]
      },
      tags: ["主机PC", "ビジュアルノベル", "ビジュアルアーツ", "team Aeca", "Steam", "ダークファンタジー"],
      caution: "原作スマホゲームは 2019 年配信で既にサービスを終了しており、本作はその本編シナリオの再構築版にあたる（続編・新規シナリオではない）。Steam のコンテンツ記述子には流血・暴力・死体の描写が含まれると記載されている（年齢制限ゲートは設定されていない）。"
    },
    {
      id: "bouken-yado-nameko-tei",
      company: "ビーワークス（BEEWORKS GAMES）",
      companyJp: "株式会社ビーワークス",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-27（App Store／Google Play で事前登録受付開始・2026 年 12 月リリース予定を発表）",
      capturedAt: "2026-11-28",
      title: { jp: "冒険宿 なめこ亭 〜記憶を失いしなめことハラペコ冒険者たち〜", cn: "冒险客栈 菇菇亭（繁中官方名「冒險客棧 菇菇亭」／简中官方未公布）", en: "Boken Yado Nameko-tei" },
      genre: "料理と冒険の宿づくりゲーム（宿屋経営＋料理＋冒険者派遣）",
      platforms: ["iOS", "Android"],
      release: "2026-12（予定）",
      releasePrecision: "月",
      summary: "ビーワークス（BEEWORKS GAMES）的《菇菇栽培研究室》系列完全新作手机游戏，2026-11-27 19:00 在 App Store 与 Google Play 同步开放事前登录，预定 2026 年 12 月正式上线。舞台是巨树脚下的一座「冒险客栈 菇菇亭」，玩家扮演失去过去记忆的菇菇店主，与神秘妖精「コーボ」一起经营客栈：用冒险途中获得的食材做菜招待来客，吃下料理的冒险者随即出发冒险，而能走多远取决于吃的是什么菜；冒险者带回的道具又解锁新菜谱，构成「料理↔冒险」的循环。来客记入「宿帐」、遭遇的怪物记入「怪物图鉴」，冒险者各有偏好料理，投其所好可提升「なかよし度」。基本免费＋道具课金，对应日语、英语、韩语、繁体中文。",
      highlight: "【11-27 事前登録開始】ビーワークスが完全新作『冒険宿 なめこ亭 〜記憶を失いしなめことハラペコ冒険者たち〜』の事前登録を App Store／Google Play で開始し、2026 年 12 月の正式リリースを予告した。　料理を作って冒険者をもてなし、食べた料理で冒険の到達距離が変わる「宿づくり」ゲーム。事前登録者数に応じてアイテム「シュルマニウム」と専用装備を配布し、全目標達成でシュルマニウム合計 300 個＋クロシュ／コーボ専用装備を全員に贈る。基本無料＋アプリ内課金、日・英・韓・繁中対応。",
      mobile: {
        status: "事前登録受付中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アプリ内課金あり）",
        preReg: {
          open: true,
          since: "2026-11-27 19:00",
          reward: "登録者数に応じてゲーム内アイテム「シュルマニウム」とキャラクター専用装備を配布。全目標達成でシュルマニウム合計 300 個＋クロシュ専用装備＋コーボ専用装備"
        },
        developer: "株式会社ビーワークス（BEEWORKS GAMES）",
        publisher: "株式会社ビーワークス（BEEWORKS GAMES）",
        region: "日本（対応言語：日本語・英語・韓国語・繁体字中国語）",
        distribution: "App Store / Google Play",
        payment: [],
        ipSource: "ビーワークスが展開する『なめこ栽培キット』シリーズ（なめこ）の自社 IP。外部ライセンスではなく IP ホルダー直営",
        series: "『なめこ栽培キット』シリーズの完全新作（シリーズ累計 3,800 万 DL 超）。『なめこの巣』『なめこの脱出ゲーム』などに続くモバイル展開",
        features: [
          "料理を作って冒険者をもてなし、冒険へ送り出す「宿づくり」が中心。食材は冒険などで入手し、新しい料理を作って提供メニューを増やす",
          "提供した料理によって訪れる客の顔ぶれが変わり、冒険者が出発する冒険の到達距離も食べた料理で変化する",
          "もてなした客は「宿帳」、冒険先で出会ったモンスターは「モンスター図鑑」に記録され、コレクション要素になる",
          "冒険者ごとに好みの料理があり、提供すると「なかよし度」が上がって交流が深まる",
          "記憶を失った宿主のなめこと謎の妖精「コーボ」が、宿を営みながら失われた記憶を取り戻していく物語"
        ],
        synopsis: "巨大な木の麓にある「冒険宿 なめこ亭」。腹を空かせた客と冒険者たちが、他では味わえない料理を求めて、それぞれの悩みを抱えながら宿へ集まってくる。宿主は過去の記憶を失ってしまったなめこ。謎の妖精「コーボ」とともに宿を営み、個性豊かな冒険者たちと過ごす日々のなかで、少しずつ失われた記憶を取り戻していく。",
        cast: "公式発表なし"
      },
      news: [
        { source: "なめこ公式サイト「なめこぱらだいす」（2026-11-27 19:00 事前登録受付開始・2026 年 12 月リリース予定・事前登録報酬・対応言語）", url: "https://namepara.com/info/app/261127_190000.html" },
        { source: "App Store（事前登録ページ・アプリ ID 6740911222）", url: "https://apps.apple.com/jp/app/id6740911222" },
        { source: "Google Play（事前登録ページ・パッケージ jp.co.beeworks.nameko.tei）", url: "https://play.google.com/store/apps/details?id=jp.co.beeworks.nameko.tei" },
        { source: "公式特設サイト『冒険宿 なめこ亭』（ジャンル・対応機種・価格）", url: "https://namepara.com/namekotei/" }
      ],
      videos: [
        { label: "公式特設サイト『冒険宿 なめこ亭』（メインビジュアル・ゲーム紹介）", platform: "官方站", url: "https://namepara.com/namekotei/" },
        { label: "App Store ページ（アプリプレビュー・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6740911222" }
      ],
      hype: {
        score: 38,
        signals: [
          "『なめこ栽培キット』はシリーズ累計 3,800 万 DL 超の国内定番 IP で、完全新作アプリは『なめこの巣』以来の大型投入",
          "事前登録の導線を App Store／Google Play の両方に同時開設し、12 月リリースという短いリードタイムで告知した",
          "事前登録報酬を登録者数に連動させ、全達成でシュルマニウム 300 個＋専用装備 2 種という分かりやすい目標を提示",
          "PV の公開や事前登録者数の公表はまだなく、数値シグナルは限定的"
        ]
      },
      tags: ["新作", "手游", "経営シミュレーション", "なめこ", "ビーワークス", "事前登録"]
    },
    {
      id: "monster-hunter-rise-netflix",
      company: "CAPCOM / Netflix Games",
      companyJp: "株式会社カプコン（配信：Netflix, Inc.／Netflix Games）",
      bucket: "update",
      platformClass: "mobile",
      announceDate: "2026-11-24（Netflix Games で iOS／Android 向けに配信開始）",
      capturedAt: "2026-11-28",
      title: {
        jp: "MONSTER HUNTER RISE NETFLIX",
        cn: "怪物猎人 崛起（Netflix 版）",
        en: "Monster Hunter Rise (Netflix)"
      },
      genre: "ハンティングアクション（Netflix 会員向けサブスクリプション配信）",
      platforms: ["iOS", "Android"],
      release: "2026-11-24（配信開始・Netflix 会員限定）",
      releasePrecision: "日",
      summary: "卡普空把 2021 年的 Nintendo Switch 版《怪物猎人 崛起》做成了原生手机版，2026-11-24 起经 Netflix Games 在 iOS／Android 全球上线，仅 Netflix 订阅会员可玩，不另收费、无广告、无内购。手机版收录本篇与后续标题更新（含「神秘红光天彗龙」等），原先付费或限时开放的任务改为随剧情进度解锁；针对触屏重新设计了 14 种武器的操作布局，并新增一颗「回复按钮」，会按猎人血量与状态自动从道具栏挑选回复道具。支持单人及最多 4 人联机狩猎，云存档绑在 Netflix 个人资料上，Switch／PC 存档不可迁移；《曙光》扩展是否收录尚未确认。机型门槛偏高，Android 侧建议骁龙 8+ Gen 1 以上与 8GB 内存。",
      highlight: "【11-24 手机原生上线】カプコンの看板 IP『モンスターハンターライズ』が Netflix Games 経由で iOS／Android に登場した。会員資格だけで遊べ、追加課金・広告・アイテム課金はなし。本篇とタイトルアップデートを収録し、14 武器のタッチ操作を再設計、回復ボタンを新設した。　系列首次以原生方式登上手机，走订阅制而非扭蛋制，为日本大厂 IP 的移动端分发提供了另一种样本。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "サブスクリプション（Netflix 会員資格に含まれ、追加課金・広告・アイテム課金なし）",
        preReg: {
          open: false,
          since: "なし（事前登録を実施せず、Netflix 会員向けに直接配信）",
          reward: "事前登録キャンペーンはなし。配信開始をもって全員がそのままプレイ可能"
        },
        developer: "株式会社カプコン",
        publisher: "Netflix, Inc.（Netflix Games）",
        region: "日本を含む世界（iOS／Android）",
        distribution: "Netflix Games（App Store／Google Play で「MONSTER HUNTER RISE NETFLIX」を配信。Netflix 会員資格が必要）",
        payment: [],
        ipSource: "カプコン自社 IP『モンスターハンターライズ』（2021-03-26 の Nintendo Switch 版が初出）",
        series: "モンスターハンターシリーズ（本作は 2021 年 Switch 版のネイティブ・モバイル移植）",
        features: [
          "2021 年発売の『モンスターハンターライズ』本篇に、タイトルアップデート（神秘红光天彗龙 など）を収録した完全移植",
          "従来は有料または期間限定だったチャレンジクエスト・イベントクエストを、進行度に応じて順次解放する形に変更",
          "14 種の武器すべてでタッチ操作系を再設計し、端末の画面比率に合わせてレイアウトが変わる",
          "戦闘中に押すと、体力と状態異常に応じて最適な回復アイテムを自動選択する「回復ボタン」を新設",
          "ソロに加えて最大 4 人のオンラインマルチプレイに対応。セーブは Netflix プロフィールのクラウドに保存"
        ],
        synopsis: "日本の四季を思わせる「カムラの里」を拠点に、プレイヤーは新米ハンターとして里を襲う「百竜夜行」に立ち向かう。翔蟲を使った立体的な機動と 14 種の武器で大型モンスターに挑み、素材を集めて装備を強化していく。モバイル版はこの本編をそのまま持ち出しつつ、触屏向けに操作系を作り直した。",
        cast: "公式発表なし（プレイヤーのハンターは作成式）"
      },
      news: [
        { source: "GameApps.hk（2026-11-24 Netflix Games で iOS／Android 配信開始・本篇とタイトルアップデート収録・タッチ操作再設計・4 人協力・クラウドセーブ）", url: "https://www.gameapps.hk/news/71657/" },
        { source: "IT之家（Netflix 日本 2026-11-25 の発表として配信開始を報道・Netflix 会員限定・回復ボタン・炎火村での任務）", url: "https://news.17173.com/content/11252026/173117914.shtml" },
        { source: "GAMES.GG（配信開始と収録内容・Netflix 公式のゲームプレイ映像公開）", url: "https://games.gg/news/monster-hunter-rise-netflix-games-mobile" }
      ],
      videos: [
        { label: "App Store ページ（アプリプレビュー・スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/us/app/monster-hunter-rise-netflix/id6740350229" },
        { label: "Google Play ページ（ゲームプレイ映像・スクリーンショット）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.netflix.NGP.MonsterHunterRise" }
      ],
      hype: {
        score: 68,
        signals: [
          "『モンスターハンター』という国内最大級 IP の初のネイティブ・モバイル版で、配信開始直後から SNS で話題になった",
          "Netflix Games の目玉タイトルとして Netflix 公式アカウントが告知し、海外メディアの露出が多い",
          "追加課金なしのサブスク配信のため、ガチャ系モバイル RPG とは別の比較軸で注目されている",
          "事前登録者数や DL 数の公表はなく、数値シグナルは限定的"
        ]
      },
      tags: ["手游", "サブスク配信", "ハンティングアクション", "モンスターハンター", "他機種版", "Netflix"]
    },

    {
      id: "kaikiro",
      company: "Code and DESIGN",
      companyJp: "株式会社Code and DESIGN",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-27（App Store で配信開始）",
      capturedAt: "2026-11-29",
      title: { jp: "廻帰廊 – 謎解きホラー脱出ゲーム", cn: "廻归廊", en: "KAIKIRO" },
      genre: "一人称謎解きホラー脱出アドベンチャー",
      platforms: ["iOS"],
      release: "2026-11-27（配信開始）",
      releasePrecision: "日",
      summary: "日本小型工作室 Code and DESIGN 于 2026-11-27 在 App Store 推出的第一人称解谜恐怖逃脱游戏，iPhone／iPad 免费下载，无广告、无内购、不需注册，支持日英简繁中韩法德西葡俄共 10 种语言。玩家在一条不断循环的走廊里探索，靠画框照片、镜中符号、时钟指针、收音机声音等线索解开 8 扇门的谜题；收录 48 种机制各异的谜题与 20 类共 320 道图像谜题，每次开局组合与答案都会变化，背下来的答案无法复用。探索途中会遭遇突发袭击，需按画面提示的数字顺序点击脱身，失败可从该区段重来，并设 3 阶段提示。",
      highlight: "【11-27 配信開始】App Store で完全無料配信、広告・課金なし・登録不要。48 種類・320 問の画像謎と 10 言語対応。　小型スタジオによる謎解きホラーで、事前登録を経ない直接配信。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "iPadOS"],
        monetization: "完全無料（広告・アプリ内課金なし）",
        preReg: { open: false, since: "事前登録なし（2026-11-27 に直接配信開始）", reward: "なし（事前登録キャンペーンは実施せず）" },
        developer: "株式会社Code and DESIGN",
        publisher: "株式会社Code and DESIGN",
        region: "日本（日本語・英語・簡体字／繁体字中国語・韓国語・仏・独・西・伯・露の 10 言語）",
        distribution: "App Store（iPhone / iPad、iOS・iPadOS 15.0 以降）",
        payment: [],
        ipSource: "オリジナル IP",
        series: "単独作（シリーズ展開の発表なし）",
        features: [
          "同じ廊下に戻されるループ構造のなか、8 つの扉の謎を解いて出口を目指す",
          "仕組みの異なる 48 種類の謎と、20 種類・計 320 問の画像謎を収録",
          "挑むたびに謎の組み合わせと答えが変わり、覚えた答えでは先へ進めない",
          "3 段階のヒントと、襲撃に失敗した際の区画ごとの再挑戦を用意",
          "縦持ち前提の操作（左下スティックで移動／ドラッグで見回し／タップで調査）"
        ],
        synopsis: "プレイヤーは終わらない廊下をさまよい、額縁の写真や鏡に映る記号、時計の針、ラジオの音といった手がかりを繋いで扉の鍵を解いていく。静かな探索の合間には突然の襲撃があり、画面に表示される番号を順にタップして切り抜ける。",
        cast: "公式発表なし（音声出演の公表はなし）"
      },
      news: [
        { source: "AppBank（11-28 発表・11-27 App Store 配信開始／広告・課金なしの完全無料・48 種 320 問）", url: "https://www.appbank.net/2026/11/29/game/3182854.php" },
        { source: "App Store（廻帰廊 – 謎解きホラー脱出ゲーム）", url: "https://apps.apple.com/jp/app/id6828225489" }
      ],
      videos: [
        { label: "App Store 作品ページ（スクリーンショット・プレビュー）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6828225489" }
      ],
      hype: {
        score: 24,
        signals: [
          "個人規模のスタジオによる完全無料の謎解きホラーで、事前登録を伴わない直接配信",
          "48 種類・320 問という画像謎の物量と 10 言語対応が特徴",
          "大手パブリッシャーの関与や大型 PR は確認できず、話題量は限定的"
        ]
      },
      tags: ["新作", "手游", "謎解き", "ホラー", "インディー", "配信中"]
    },
    {
      id: "shakkin-maou-dungeon",
      company: "ウォーカー（MukashiGames）",
      companyJp: "株式会社ウォーカー",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-24（英・簡繁中・韓の多言語版を配信）",
      capturedAt: "2026-11-30",
      title: { jp: "借金魔王のダンジョン経営", cn: "负债魔王的地城经营", en: "Shakkin Maou no Dungeon Keiei" },
      genre: "ドット絵ダンジョン経営シミュレーション",
      platforms: ["iOS", "Android"],
      release: "2026-10-10（配信開始／多言語版は 2026-11-17 App Store・11-19 Google Play）",
      releasePrecision: "日",
      caution: "Google Play のパッケージ名は com.gameatelier.debtdemondungeon。開発名義の詳細は非公表で、発行・運営は株式会社ウォーカー（東京都文京区、2015 年設立）",
      summary: "日本系统开发公司株式会社ウォーカー于 2026 年 10 月推出游戏品牌「MukashiGames（昔ゲームス）」的第 1 弹作品。失去城堡的魔王背负 1 亿金币的重建债务，把地城改造成勇者训练场来经营：在通道里摆放魔物与陷阱把冒险者赶回去，靠入场费一点点还债，是像素画风的经营模拟。玩家要在有限的格位里配置怪物、陷阱与房间，兼顾「让客人进来」与「别让他们通关」这对矛盾。2026-10-10 上线，11-17 在 App Store、11-19 在 Google Play 追加英语、简繁中文、韩语版本。基本免费、含道具内购。",
      highlight: "【10-10 配信開始・11-24 に多言語版】元システム開発会社の新ゲームブランド第 1 作。魔王が勇者訓練場としてダンジョンを経営し、入場料で 1 億ゴールドの借金を返す。　日英簡繁中韓の 5 言語対応、基本無料。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS", "Android"],
        monetization: "基本無料（アイテム課金あり）",
        preReg: { open: false, since: "事前登録なし（2026-10-10 に直接配信開始）", reward: "なし（事前登録キャンペーンは実施せず）" },
        developer: "株式会社ウォーカー（MukashiGames）",
        publisher: "株式会社ウォーカー",
        region: "日本（日本語・英語・簡体字／繁体字中国語・韓国語の 5 言語）",
        distribution: "App Store（iPhone／iPad）／Google Play",
        payment: [],
        ipSource: "オリジナル IP",
        series: "MukashiGames（昔ゲームス）第 1 作",
        features: [
          "城を失った魔王が、再建費 1 億ゴールドの借金返済のためにダンジョンを運営する経営シム",
          "魔物・罠・部屋を配置して冒険者を追い返し、入場料と到達度で収入を得る",
          "「客を呼ぶがクリアはさせない」という相反する設計を限られた区画で調整する",
          "ドット絵のグラフィックで、昔のブラウザゲーム風の手触りを狙った作り",
          "日英簡繁中韓の 5 言語に対応（多言語版は 2026-11-17／11-19 に配信）"
        ],
        synopsis: "魔王の城は勇者に攻め落とされ、再建には 1 億ゴールドが必要になる。そこで目をつけたのが、勇者の訓練場としてダンジョンを貸し出す商売だった。プレイヤーは魔王として魔物と罠を配置し、冒険者を適度に蹴散らしながら入場料を積み上げていく。",
        cast: "公式発表なし"
      },
      news: [
        { source: "PR TIMES（株式会社ウォーカー：ゲームブランド「MukashiGames」立ち上げと第 1 作の発表）", url: "https://prtimes.jp/main/html/rd/p/000000096.000041726.html" },
        { source: "PR TIMES（第 1 作の多言語版を 11-17 App Store／11-19 Google Play で配信）", url: "https://prtimes.jp/main/html/rd/p/000000097.000041726.html" },
        { source: "MukashiGames 公式サイト（作品一覧・配信日）", url: "https://mukashigames.walker.co.jp" },
        { source: "App Store（借金魔王のダンジョン経営）", url: "https://apps.apple.com/jp/app/id6812968318" }
      ],
      videos: [
        { label: "App Store 作品ページ（スクリーンショット・プレビュー）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6812968318" },
        { label: "Google Play 配信ページ（スクリーンショット）", platform: "Google Play", url: "https://play.google.com/store/apps/details?id=com.gameatelier.debtdemondungeon" }
      ],
      hype: {
        score: 22,
        signals: [
          "システム開発会社が新設したゲームブランドの第 1 作で、事前登録を経ない直接配信",
          "日英簡繁中韓の 5 言語同時展開という、小規模タイトルとしては広い言語対応",
          "大手パブリッシャーの関与や大型 PR は確認できず、国内での話題量は限定的"
        ]
      },
      tags: ["新作", "手游", "経営シミュレーション", "ダンジョン", "インディー", "MukashiGames", "ウォーカー", "配信中"]
    },

    {
      id: "minarai-renkinjutsushi-zakka",
      company: "ウォーカー（MukashiGames）",
      companyJp: "株式会社ウォーカー",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-06（配信開始）",
      capturedAt: "2026-11-30",
      title: { jp: "見習い錬金術師の雑貨店", cn: "见习炼金术师的杂货店", en: "Minarai Renkinjutsushi no Zakka-ten" },
      genre: "経営シミュレーション（商店経営）",
      platforms: ["iOS"],
      release: "2026-11-06（配信開始）",
      releasePrecision: "日",
      summary: "株式会社ウォーカー的游戏品牌「MukashiGames（昔ゲームス）」第 2 弹，2026-11-06 在 App Store 上线。见习炼金术师米特在师父外出期间欠下 30 万格兰的债务，只能开起港町的杂货店来还钱。玩法是把进货、上架、炼成、售卖串成一条循环：低价买入素材，炼成成品后摆到货架上，按客人的需求调整品项与价格。随着店铺扩大可以雇佣伙伴、排班轮值，最终把这家小店做成镇上第一。基本免费，含道具内购、月卡与广告。",
      highlight: "【11-06 配信開始】仕入れ→錬成→販売のループで借金 30 万グランを返す港町の雑貨店経営。仲間を雇ってシフトを組み、町いちばんの店を目指す。　基本無料（アイテム課金・月パス・広告あり）。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS"],
        monetization: "基本無料（アイテム課金・月パス・広告あり）",
        preReg: { open: false, since: "事前登録なし（2026-11-06 に直接配信開始）", reward: "なし（事前登録キャンペーンは実施せず）" },
        developer: "株式会社ウォーカー（MukashiGames）",
        publisher: "株式会社ウォーカー",
        region: "日本",
        distribution: "App Store（日本）",
        payment: [],
        ipSource: "オリジナル IP",
        series: "MukashiGames（昔ゲームス）第 2 作",
        features: [
          "仕入れた素材を錬成して商品に変え、棚に並べて売る商店経営のループ",
          "師匠の留守中に作った 30 万グランの借金を返すことが当初の目的",
          "仲間を雇ってシフトを組み、店舗を拡張して町いちばんの店に育てる",
          "港町を舞台にしたドット絵のグラフィックと、昔の経営ゲーム風の手触り",
          "基本無料で、アイテム課金・月パス・広告の 3 つの収益導線を持つ"
        ],
        synopsis: "見習い錬金術師のミントは、師匠が留守の間に 30 万グランの借金を作ってしまう。返済のために港町で雑貨店を開き、素材を仕入れて錬成し、棚に並べて売る毎日が始まる。",
        cast: "公式発表なし"
      },
      news: [
        { source: "MukashiGames 公式サイト（第 2 作・2026-11-06 配信）", url: "https://mukashigames.walker.co.jp" },
        { source: "作品紹介ページ（見習い錬金術師の雑貨店）", url: "https://renkin.walker.co.jp/" },
        { source: "App Store（見習い錬金術師の雑貨店）", url: "https://apps.apple.com/jp/app/id6821595984" }
      ],
      videos: [
        { label: "App Store 作品ページ（スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6821595984" },
        { label: "作品紹介ページ（公式）", platform: "公式サイト", url: "https://renkin.walker.co.jp/" }
      ],
      hype: {
        score: 20,
        signals: [
          "同一ブランドの第 2 作で、第 1 作から 4 週間での連続投入",
          "iOS 単独での配信で、事前登録を伴わない直接リリース",
          "国内メディアでの単独取材記事は確認できず、話題量は限定的"
        ]
      },
      tags: ["新作", "手游", "経営シミュレーション", "錬金術", "インディー", "MukashiGames", "ウォーカー", "配信中"]
    },

    {
      id: "oni-noutore",
      company: "ウォーカー（MukashiGames）",
      companyJp: "株式会社ウォーカー",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-30（配信開始を正式発表・11-16 より配信中）",
      capturedAt: "2026-11-30",
      title: { jp: "鬼の脳トレ", cn: "鬼之脑力训练", en: "Oni no Noutore" },
      genre: "脳トレ・パズル（ワーキングメモリ系）",
      platforms: ["iOS"],
      release: "2026-11-16（配信開始／Android 版は準備中）",
      releasePrecision: "日",
      summary: "株式会社ウォーカー的游戏品牌「MukashiGames（昔ゲームス）」第 3 弹，2026-11-16 起在 App Store 上线，11-30 由公司正式对外发表。收录「鬼计算」与「鬼方块」两种训练：鬼计算要回答的不是眼前这道题，而是上一道题的答案，随等级提升还会回溯到两道、三道之前；鬼方块则记住闪烁方块的位置再复现。每局 3 分钟，按到达的等级与全国玩家比排名。基本免费、带广告，每种训练每天免费玩 1 次，看视频广告可再玩 1 次；买断 300 日元可去广告并解除次数限制。官方注明本作为娱乐用途，不保证医学效果。",
      highlight: "【11-16 配信開始・11-30 に正式発表】「1 つ前の問題」に答える鬼計算と、光った位置を覚える鬼ブロックの 2 種。3 分で全国ランキングに挑む。　基本無料・広告あり、買い切り 300 円で広告非表示。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS"],
        monetization: "基本無料（広告あり）＋「広告を消す」買い切り 300 円",
        preReg: { open: false, since: "事前登録なし（2026-11-16 に直接配信開始）", reward: "なし（事前登録キャンペーンは実施せず）" },
        developer: "株式会社ウォーカー（MukashiGames）",
        publisher: "株式会社ウォーカー",
        region: "日本",
        distribution: "App Store（iPhone／iOS、配信地域は日本）",
        payment: [],
        ipSource: "オリジナル IP",
        series: "MukashiGames（昔ゲームス）第 3 作",
        features: [
          "表示された計算ではなく「1 つ前の問題」に答える鬼計算（レベルが上がると 2 つ前・3 つ前へ）",
          "点滅したブロックの位置を覚えて再現する鬼ブロック",
          "1 ゲーム 3 分で、到達レベルを全国のプレイヤーとランキング比較",
          "各トレーニングは 1 日 1 回まで無料、動画広告の視聴でもう 1 回遊べる",
          "買い切りの「広告を消す」（300 円）で広告非表示＋回数制限の解除"
        ],
        synopsis: "覚えながら考える力を試す 3 分間の脳トレ。鬼計算は目の前の問題ではなく一つ前の答えを答える必要があり、鬼ブロックは光った位置の記憶が問われる。3 分でどこまで到達したかが記録になり、全国のプレイヤーと順位を競う。",
        cast: "公式発表なし（音声出演の公表はなし）"
      },
      news: [
        { source: "AppBank（11-30 発表・11-16 より App Store で配信開始／2 種目・3 分・全国ランキング）", url: "https://www.appbank.net/2026/11/30/game/3183576.php" },
        { source: "MukashiGames 公式サイト（第 3 作・2026-11-16 配信）", url: "https://mukashigames.walker.co.jp" },
        { source: "App Store（鬼の脳トレ）", url: "https://apps.apple.com/jp/app/id6829637551" }
      ],
      videos: [
        { label: "App Store 作品ページ（スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6829637551" }
      ],
      hype: {
        score: 19,
        signals: [
          "配信から 2 週間後にプレスリリース相当の発表が出た、事後告知型のリリース",
          "iOS 単独・日本国内のみの配信で、Android 版は準備中",
          "脳トレという定番ジャンルで、独自 IP やキャラクター性は持たない"
        ]
      },
      tags: ["新作", "手游", "脳トレ", "パズル", "カジュアル", "MukashiGames", "ウォーカー", "配信中"]
    },

    {
      id: "marumare-dangoro",
      company: "ウォーカー（MukashiGames）",
      companyJp: "株式会社ウォーカー",
      bucket: "new",
      platformClass: "mobile",
      announceDate: "2026-11-30（配信開始を正式発表・11-19 より配信中）",
      capturedAt: "2026-11-30",
      title: { jp: "まるまれ！ダンゴロ", cn: "滚起来！团子虫", en: "Marumare! Dangoro" },
      genre: "アクション・パズル（傾き操作の庭アクション）",
      platforms: ["iOS"],
      release: "2026-11-19（配信開始）",
      releasePrecision: "日",
      summary: "株式会社ウォーカー的游戏品牌「MukashiGames（昔ゲームス）」第 4 弹，2026-11-19 起在 App Store 上线，11-30 正式发表。玩家倾斜手机让庭院倾斜，卷成球的团子虫随之滚下坡道，一边收集水滴一边朝庭院深处的「大水缸」前进。点击屏幕或把手机往身前拉可以跳跃，踩到蚂蚁即可击退；不习惯倾斜操作的玩家也能改用点击操作。收录花坛、水洼、地板下、花田、储藏室、屋顶 6 个区域共 53 关，每区末尾各有一只 Boss（蚁后、大蛙、大蜘蛛、蜂王、螳螂将军、乌鸦）。关卡时长 30～90 秒，星标条件为到达终点、集齐水滴、达标时间三项。用收集的水滴可在庭院里种花木、造泉眼，通关后会吸引被击退的虫子和 Boss 来玩。体力上限 5、每 15 分钟回复 1 点，看广告可回 2 点（每日 5 次），也可内购体力。iOS 15.0 以上，基本免费。",
      highlight: "【11-19 配信開始・11-30 に正式発表】スマホを傾けて団子虫を転がす庭アクション。6 エリア 53 ステージ＋6 体のボス、集めた雫で庭を育てる。　基本無料（広告・スタミナ課金あり）、iOS 15.0 以降。",
      mobile: {
        status: "正式サービス中",
        os: ["iOS"],
        monetization: "基本無料（広告あり・スタミナ課金あり。スタミナ 10 個 160 円／35 個 480 円）",
        preReg: { open: false, since: "事前登録なし（2026-11-19 に直接配信開始）", reward: "なし（事前登録キャンペーンは実施せず）" },
        developer: "株式会社ウォーカー（MukashiGames）",
        publisher: "株式会社ウォーカー",
        region: "日本",
        distribution: "App Store（iPhone／iPad、iOS 15.0 以降、配信地域は日本）",
        payment: [],
        ipSource: "オリジナル IP",
        series: "MukashiGames（昔ゲームス）第 4 作（最新作）",
        features: [
          "端末を傾けて庭ごと傾け、丸まった団子虫を転がして進む傾き操作のアクション",
          "タップまたは端末を手前に引くとジャンプ、蟻は上から踏んで倒す",
          "6 エリア・全 53 ステージ、各エリアの最後に 6 体のボス（女王蟻・大蛙・大蜘蛛・親分蜂・蟻蟷螂将軍・烏）",
          "集めた雫で庭に花や木の実の山、雫の泉を置き、枯れた道を潤して次のエリアを解放",
          "スタミナ制（上限 5・15 分で 1 回復／広告視聴で 2 回復・1 日 5 回まで）"
        ],
        synopsis: "日照りで枯れかけた庭を、丸まった団子虫のダンゴロが転がって進む。雫を集めながら葉っぱのゴールを目指し、庭の奥の「大きな水がめ」を目指して 6 つのエリアを踏破する。集めた雫は庭そのものの育成に使う。",
        cast: "公式発表なし（音声出演の公表はなし）"
      },
      news: [
        { source: "AppBank（11-30 発表・11-19 より App Store で配信開始／6 エリア 53 ステージ・6 ボス・スタミナ制）", url: "https://www.appbank.net/2026/11/30/game/3183610.php" },
        { source: "MukashiGames 公式サイト（第 4 作・2026-11-19 配信）", url: "https://mukashigames.walker.co.jp" },
        { source: "App Store（まるまれ！ダンゴロ）", url: "https://apps.apple.com/jp/app/id6835350191" }
      ],
      videos: [
        { label: "App Store 作品ページ（スクリーンショット）", platform: "App Store", url: "https://apps.apple.com/jp/app/id6835350191" }
      ],
      hype: {
        score: 21,
        signals: [
          "ブランド 4 作目で、傾き操作という端末機能を軸にした独自の操作系",
          "6 エリア 53 ステージ・6 ボスという、カジュアル帯としては多めの物量",
          "iOS 単独・日本国内のみの配信で、事前登録を伴わない直接リリース"
        ]
      },
      tags: ["新作", "手游", "アクション", "パズル", "カジュアル", "MukashiGames", "ウォーカー", "配信中"]
    }
  ],
  /* ---------------------------------------------------------
   * C. 厂商监测名单 — 按用户指定清单建档（50 社 + 40 社补充）
   *    status: covered 已建作品卡 / partial 部分覆盖 / watch 待观察
   *    focus:  true 标记为本职业务直接相关，优先补卡
   * ------------------------------------------------------- */
  companies: {
    asOf: "2026-11-04",
    listTotal: 50,
    categories: [
      {
        key: "major",
        label: "大手パブリッシャー",
        sub: "コンシューマー・アーケード中心",
        items: [
          { name: "任天堂株式会社", short: "Nintendo", status: "covered", gameIds: ["metroid-ravenous", "zelda-oot-remake", "xenoblade-genesis", "splatoon-raiders", "nintendo-switch-sports-resort"] },
          { name: "株式会社ソニー・インタラクティブエンタテインメント", short: "SIE", status: "watch", note: "本社位于美国加州，本台按其日系阵营属性纳入观察；PS 平台作品已散见于各条目" },
          { name: "株式会社セガ", short: "SEGA", status: "covered", note: "子会社 ATLUS 已建卡并标注 ATLUS（SEGA）；9/16 の TGS2026 開幕之夜で龍が如くスタジオの完全新規 IP『STRANGER THAN HEAVEN』（2027-01-15）が、9/17 には『クレイジータクシー ワールドツアー』の TGS プレイアブル出展が確定。2026-07-30 には GPTRACK50 の新規 IP『Stupid Never Dies』（10-21 発売）の共同パブリッシング体制を発表した", gameIds: ["persona-6", "persona-4-revival", "metaphor-refantazio-switch2", "stranger-than-heaven", "crazy-taxi-world-tour", "stupid-never-dies"] },
          { name: "株式会社バンダイナムコエンターテインメント", short: "Bandai Namco", status: "covered", gameIds: ["idolmaster-sidem-console", "blood-of-dawnwalker", "onepiece-marine-gourmet", "bleach-mirrors-high", "digimon-up", "ace-combat-8-wings-of-theve", "dragon-ball-xenoverse-3", "gundam-rogue-orbit", "kinnikuman-muscle-tag-match-reiwa", "gundam-blitz-order", "tales-of-eternia-remastered", "digimon-alysion", "gundam-battle-operation-3"] },
          { name: "株式会社スクウェア・エニックス", short: "Square Enix", status: "covered", gameIds: ["ff7-revelation", "ff-resonance", "kingdom-hearts-4", "dq-monsters-withered-world", "romancing-saga-3-destinies-united", "dragon-quest-xi-s-switch-2", "dq-rpg-makaitju"] },
          { name: "株式会社カプコン", short: "Capcom", status: "covered", gameIds: ["mhw-switch2-ascendance", "onimusha-way-of-the-sword", "mega-man-dual-override", "dragon-dogma-2-dark-arisen", "resident-evil-switch-2-trilogy"], note: "9/16 23:00 JST の「Capcom Spotlight | TGS 2026」で Monster Hunter Wilds: Ascendance／Dragon's Dogma 2: Dark Arisen／Mega Man: Dual Override／Street Fighter 6 の 4 本を扱う。9/9 の Nintendo Direct では『ロックマン デュアルオーバーライド』の 2027 年春発売に加え、『バイオハザード RE:2／RE:3／RE:4』の Nintendo Switch 2 版（10/16）も発表された" },
          { name: "株式会社コナミデジタルエンタテインメント", short: "KONAMI", status: "covered", gameIds: ["castlevania-classic-mobile", "rhapsody-in-scarlet", "project-zircon", "rev-noir", "suikoden-star-leap", "castlevania-belmonts-curse", "silent-hill-townfall", "yu-gi-oh-tag-force-gx"] },
          { name: "株式会社コーエーテクモゲームス", short: "Koei Tecmo", status: "covered", gameIds: ["wo-long-2-wings-of-ember", "attack-on-titan-3", "atelier-karia", "haruka-ryugu-no-miko", "nobunaga-hishou", "sophiechat-ai", "dynasty-warriors-3-complete-edition-remastered", "apothecary-diaries-false-imperial-brother"], note: "Team NINJA の『Wo Long 2: Wings of Ember』を 2027-03-04 に世界同時発売決定（9/16、TGS2026 開幕前夜に発表）。シリーズ第 1 作は 2023 年 3 月の『Wo Long: Fallen Dynasty』。女性向けブランド ルビーパーティー の『遙かなる時空の中で 龍宮の神子』（2025-11-28 サービス開始済み）も当社の自社配信タイトルで、2026-09-01 に新八葉 武田信玄 を追加、TGS2026 に出展した（9/19 14:30 の TGS2026 特別ステージで『信長の野望・飛翔』の都市築内政復活・主題歌・企業コラボ・発売時期を発表。9/10 には東宝 TOHO Games と共同で『薬屋のひとりごと ～偽りの皇弟～』（開発：ガスト／2027 年初頭、Switch 2・Switch・PS5・Steam）を発表した）" },
        ]
      },
      {
        key: "strong",
        label: "有力パブリッシャー・著名デベロッパー",
        sub: "",
        items: [
          { name: "株式会社アトラス", short: "ATLUS", status: "covered", gameIds: ["persona-6", "persona-4-revival", "metaphor-refantazio-switch2"] },
          { name: "株式会社フロム・ソフトウェア", short: "FromSoftware", status: "covered", gameIds: ["the-duskbloods"] },
          { name: "株式会社レベルファイブ", short: "LEVEL-5", status: "covered", gameIds: ["professor-layton-new-world-of-steam", "layton-curious-village-remake", "yokai-watch-2-hadou", "inazuma-eleven-bold-revolution", "holy-horror-mansion", "decapolice", "snack-world-reloaded", "puchipoyon-fantasy-world"], note: "9/10「LEVEL5 VISION 2026 II 夢」一次公布 10 个标题，本台为其建卡 7 件（主机/PC 6＋手游 1）" },
          { name: "株式会社日本一ソフトウェア", short: "Nippon Ichi", status: "covered", gameIds: ["honogurashi-no-niwa", "gobble"], note: "《ほの暮しの庭》7/30 発売・国内累計20万本突破。社内提案制度「Project Pitch Fest」から生まれた横スクロールアクション『GOBBLE（ガブル）』を 2026-09-24 に発売した" },
          { name: "株式会社スパイク・チュンソフト", short: "Spike Chunsoft", status: "covered", gameIds: ["danganronpa-2x2"] },
          { name: "株式会社マーベラス", short: "Marvelous", status: "covered", gameIds: ["eternal-anima", "shinobi-nexus-senran-kagura", "oboromuramasa-kaikitan"], note: "子会社 HONEY∞PARADE GAMES が『シノビNEXUS –閃乱カグラ–』を企画（事前登録中）。9/10 に『朧村正怪奇譚』（ヴァニラウェア開発）を 2027-02-04 発売で発表" },
          { name: "アイディアファクトリー株式会社", short: "Idea Factory", status: "covered", gameIds: ["hakuoki-ibun-berezinsky-no-majo","kimi-ni-madoi-kimi-ni-oboreru","black-wolves-saga-switch","mix-dunk-king-of-basketball","hakuoki-shinkai-kiwame","kimi-wa-yukima-koimusubi","shinso-no-doppelt","velvet-candy-tint-kiss","genroh-switch","iconology", "dokapon-kingdom-connect-2"], focus: true, note: "女性向ブランド「オトメイト」を擁し、2026 年に 5 作を連続投入。『薄桜鬼異聞 ベレジンスキーの魔女』（8/27）、オトメイト初のオメガバース題材『君に惑い、君に溺れる。』（7/30）、移植作『BLACK WOLVES SAGA -Weiβ und Schwarz- for Nintendo Switch』（9/10）が発売済み、『MIX DUNK -KING OF BASKETBALL-』（11/26）が予約受付中（9/13 の Otomate Party 2026 で『薄桜鬼 真改 極』『深窓のドッペルト』『VELVET CANDY TINT KISS』『君は雪間に希う -恋結び-』『源狼 GENROH』の 5 作を追加発表し、本台も同日付で 5 件を建卡）。9/30 にはアドベンチャー専門の新ブランド「IFChronicle」を設立し、第 1 弾『ICONOLOGY』を同日付で建卡した" },
          { name: "日本ファルコム株式会社", short: "Nihon Falcom", status: "covered", gameIds: ["trails-2nd-chapter", "kyoto-xanadu", "trails-kai-no-kiseki-finale"] },
          { name: "プラチナゲームズ株式会社", short: "PlatinumGames", status: "watch" },
          { name: "株式会社SNK", short: "SNK", status: "watch" },
          { name: "株式会社ゲームフリーク", short: "GAME FREAK", status: "covered", gameIds: ["ame-nochi-hare-onna", "pokemon-winds-waves", "beast-of-reincarnation"], note: "『Beast of Reincarnation』(8/4) は同社初の非ポケモン AAA 作品" },
          { name: "株式会社ハル研究所", short: "HAL Laboratory", status: "covered", gameIds: ["kirby-world-beyond"] },
          { name: "株式会社トーセ", short: "TOSE", status: "covered", gameIds: ["tales-of-eternia-remastered"], note: "受託開発大手。『テイルズ オブ エターニア リマスター』（2026-10-15 日本発売／10-16 世界同時発売）の開発を担当した。同社は『テイルズ オブ グレイセス エフ リマスター』も手がけている" },
          { name: "株式会社イルカ", short: "Iruka", status: "watch" },
          { name: "株式会社コジマプロダクション", short: "Kojima Productions", status: "covered" },
          { name: "株式会社ディンプス", short: "DIMPS", status: "covered", gameIds: ["dragon-ball-xenoverse-3"], note: "『ドラゴンボール ゼノバース3』の開発を担当（販売はバンダイナムコエンターテインメント、2027 年発売予定）。同シリーズは第 1 作から継続して開発に関与している" }
        ]
      },
      {
        key: "mobile",
        label: "スマートフォン・ソーシャルゲーム・オンラインゲーム企業",
        sub: "",
        items: [
          { name: "株式会社Cygames", short: "Cygames", status: "partial", note: "仅子会社 Cygames Edge 建卡；Cygames 本体待补。9/14〜15 に中小規模タイトル向けの新ブランド構想が報じられた（『8 番出口』型の単規則短編が市場で成立したことへの対応）", gameIds: ["where-the-seeds-fall"] },
          { name: "株式会社ラセングル", short: "Lasengle", status: "watch", focus: true },
          { name: "株式会社WFS", short: "Wright Flyer Studios", status: "covered", gameIds: ["another-eden-begins"], note: "『アナザーエデン 時空を超える猫』の第 1 部を買い切り JRPG として作り直した『Another Eden Begins』を 9/17 に発売（Switch 2／Switch／Steam）。ガチャを完全撤廃" },
          { name: "株式会社マイネット", short: "mynet", status: "watch" },
          { name: "株式会社ブシロード", short: "Bushiroad", status: "covered", gameIds: ["weiss-schwarz-online"], focus: true, note: "看板 TCG『ヴァイスシュヴァルツ』のデジタル版『ヴァイスシュヴァルツ オンライン』を 2027 年春に Switch／Steam で発売予定。9/15 に Steam ストアページを公開しウィッシュリスト登録を開始、TGS2026 は 6 号館 C01 で初の試遊を実施した" },
          { name: "グリー株式会社", short: "GREE", status: "covered", gameIds: ["mushoku-tensei-chronicle-of-echoes"], note: "子会社グリーエンターテインメントが『無職転生 クロエコ』を企画・配信（7/27 配信開始）" },
          { name: "株式会社アカツキゲームス", short: "Akatsuki Games", status: "watch", gameIds: [], note: "東宝・プロダクション・アイジーと共同企画・制作する IP 直営型タイトルを開発・運営する国内スタジオ。当該タイトルは 2025-08-31 に世界同時サービス開始済みの在営作品のため、本台は内容更新を収録対象外としている" },
          { name: "株式会社コロプラ", short: "COLOPL", status: "covered", gameIds: ["active-cinema-rpg-369", "colopl-wiz-generation"] },
          { name: "株式会社MIXI", short: "MIXI", status: "watch" },
          { name: "株式会社ディー・エヌ・エー", short: "DeNA", status: "watch" },
          { name: "ガンホー・オンライン・エンターテイメント株式会社", short: "GungHo", status: "covered", gameIds: ["blue-nova", "ninjala-2-uncharted-planet", "chit-chat-party", "ragnarok-adventures"] },
          { name: "KLab株式会社", short: "KLab", status: "covered", gameIds: ["mha-united-survival"], note: "『僕のヒーローアカデミア UNITED SURVIVAL』を gumi と共同開発（8/6 全世界配信）" },
          { name: "株式会社バンク・オブ・イノベーション", short: "Bank of Innovation", status: "watch" },
          { name: "ワンダープラネット株式会社", short: "WonderPlanet", status: "watch" },
          { name: "株式会社アピリッツ", short: "Appirits", status: "covered", gameIds: ["kawaii-lab-game-project"] },
          { name: "株式会社Aiming", short: "Aiming", status: "covered", gameIds: ["eminence-in-shadow-phantom-echoes", "hololive-mahjong-holojan"], note: "自社スタジオ Team CARAVAN が『陰の実力者になりたくて！ ファントムエコーズ』を開発し、スマホ中心の事業からコンシューマ 3D アクションへ領域を広げる（2027 年発売予定、KADOKAWA が原作監修）" },
        ]
      },
      {
        key: "ip",
        label: "IP管理・エンターテインメント・その他開発スタジオ",
        sub: "",
        items: [
          { name: "株式会社アニプレックス", short: "Aniplex", status: "covered", focus: true, gameIds: ["fate-extra-record", "melty-blood-twi-lumina", "mahoyo-smartphone", "luna-reverse"], note: "『Fate/EXTRA Record』（2027-01-28）と『MELTY BLOOD: TWI-LUMINA』（2027-04-22、開発 FRENCH-BREAD）の発売元。TGS2026 は 4 号館 04-C04 に出展し、両作を試遊出展した。スマホ版『魔法使いの夜』（2026-11-20、買い切り 2,900 円、制作 TYPE-MOON）も発売元。2026-11-07 にはサイバードの企画・制作による新作 ADV『LunaReverse』（Nintendo Switch／Steam）の発売元を務めると発表した" },
          { name: "有限会社ノーツ", short: "Notes / TYPE-MOON", status: "watch", focus: true },
          { name: "株式会社カヤック", short: "Kayac", status: "watch" },
          { name: "株式会社トイロジック", short: "Toylogic", status: "watch" },
          { name: "株式会社ヘキサドライブ", short: "HexaDrive", status: "watch" },
          { name: "あまた株式会社", short: "Amata", status: "watch" },
          { name: "株式会社イザナギゲームズ", short: "IzanagiGames", status: "covered", gameIds: ["akiba-lost"], note: "『AKIBA LOST』（2026-09-17 発売、日本テレビ／AX-ON との共同製作）を建卡。実写 ADV を軸に据える独立系で、日本テレビと組んでドラマ先行→ゲームという順序を取った点が特徴" },
          { name: "株式会社インティ・クリエイツ", short: "Inti Creates", status: "covered", gameIds: ["azure-striker-gunvolt-triangle-ns2"], note: "『蒼き雷霆 ガンヴォルト トライアングル エディション』（2025-07-24 発売）の Nintendo Switch 2 Edition を 2026-10-22 に発売。新規シナリオ「蒼き雷霆 ガンヴォルト GX」を同梱し、PS5／Steam 版には同日 1,500 円の DLC として配信する" },
          { name: "ポリゴンマジック株式会社", short: "Polygon Magic", status: "watch" },
          { name: "株式会社ビジュアルアーツ", short: "VisualArts", status: "covered", gameIds: ["summer-pockets-sunnyside-stories", "itsuwari-no-alice-retold-tale"], note: "京都・大阪を拠点とする老舗ビジュアルノベルメーカーで、ブランド「Key」を擁する。9/26 に Key の新作『Summer Pockets Sunnyside Stories』（2026-12-18、Windows 11 向け日本語版）の発売日と 3 形態の価格・特典を公式サイトで発表。11-27 には社内チーム team Aeca 名義の『偽りのアリス -Retold Tale-』（旧スマホゲームのノベルゲーム化）を Steam で発売した" }
        ]
      }
    ],
    extra: {
      label: "指定清单外 · 补充监测",
      note: "以下厂商不在指定清单内，但本期已有实际新作动态，或为新手游发行方，故纳入监测。",
      items: [
        { name: "松竹株式会社 ゲーム事業室", short: "松竹ゲームズ", status: "covered", gameIds: ["shochiku-tgs-2026", "digging-a-hole-together", "invokyr", "muugen-oukakaku", "algorithm-prescription"] },
        { name: "株式会社産経デジタル「HYPER REAL」", short: "HYPER REAL", status: "covered", gameIds: ["hyperreal-tgs-new"] },
          { name: "株式会社グッドスマイルカンパニー", short: "Good Smile", status: "covered", gameIds: ["dawngazer-ignisphere", "patlabor-the-case-files", "magical-girl-incustom-village", "nekopara-sekai-connect", "grisaia-shuuketsu-no-hyakka", "grisaia-shin-kajitsu-shuuketsu-no-hyakka", "valkyrie-tune-synthesis-of-souls"] },
        { name: "株式会社インテリジェントシステムズ", short: "Intelligent Systems", status: "covered", gameIds: ["fire-emblem-fortunes-weave"] },
        { name: "株式会社モノリスソフト", short: "Monolith Soft", status: "covered", gameIds: ["xenoblade-genesis"] },
        { name: "株式会社ポケモン", short: "The Pokémon Company", status: "covered", gameIds: ["pokemon-winds-waves"] },
        { name: "株式会社KMS（K3 Studio）", short: "KMS", status: "covered", gameIds: ["alchemist-portmasters"] },
        { name: "株式会社Rudel", short: "Rudel", status: "covered", gameIds: ["sakamoto-days-rogue-dawn"] },
        { name: "NHNプレイアート株式会社", short: "NHN PlayArt", status: "covered", gameIds: ["touken-ranbu-pazugiri", "over-rush", "puchipoyon-fantasy-world"], note: "TGS2026 に8年ぶり出展し新作3本を同時公開。『幻想世界のぷちぽよん』は LEVEL-5 との共同タイトル、『刀剣乱舞 ぱずぎり』はパズル部分の開発を担当" },
        { name: "TOHO Games（東宝株式会社）", short: "TOHO Games", status: "covered", gameIds: ["haikyu-all-challengers", "apothecary-diaries-false-imperial-brother"], focus: true, note: "动画『ハイキュー!!』のIP保有元が自らゲーム事業ブランドを運営。IP ホルダー直営のため監修業務と直結。9/10 にはコーエーテクモゲームス（ガスト）と共同でテレビアニメ『薬屋のひとりごと』初の家庭用ゲーム『薬屋のひとりごと ～偽りの皇弟～』（2027 年初頭、Switch 2・Switch・PS5・Steam）を発表し、自社ブランド初のコンシューマーゲーム事業参入となる" },
        { name: "株式会社カイロソフト", short: "カイロソフト", status: "covered", gameIds: ["onepiece-marine-gourmet"], focus: false, note: "日本 IP（ONE PIECE）との初コラボを万代南梦宫と共同で担当" },
        { name: "カバー株式会社", short: "COVER", status: "covered", gameIds: ["regloss-cross", "hololive-dreams", "holovillage-our-cozy-days", "hololive-mahjong-holojan"], note: "女性VTuberグループ「hololive」運営元。初の公式スマホゲームを QualiArts と共同開発。2026-10-09 には Aiming との協業で hololive 初の麻雀ゲーム『ホロライブ麻雀 -ホロじゃん-』を発表した" },
        { name: "株式会社QualiArts", short: "QualiArts", status: "covered", gameIds: ["hololive-dreams"], note: "サイバーエージェント連結子会社。『hololive Dreams』の開発・配信元" },
        { name: "株式会社enish", short: "enish", status: "covered", gameIds: ["yowamushi-pedal-resonance-pedaism", "chirucamp", "danmachi-frontier-zero"], note: "東証グロース上場。Gホールディングスと共同で『弱虫ペダル』新作アプリを運営。『ゆるキャン△ つなげるみんなのオールインワン!!』を 2026-10-22 のアップデートで『ちるキャン△』へ改修し、同日 Steam 早期アクセス（買い切り 1,300 円）も開始する。2026-10-22 には『ダンジョンに出会いを求めるのは間違っているだろうか フロンティア・ゼロ』（2027 年・スマホ＋PC）を発表した" },
        { name: "株式会社gumi", short: "gumi", status: "covered", gameIds: ["mha-united-survival"], note: "KLab と共同で『僕のヒーローアカデミア UNITED SURVIVAL』を開発" },
        { name: "株式会社HONEY∞PARADE GAMES", short: "HONEY∞PARADE GAMES", status: "covered", gameIds: ["shinobi-nexus-senran-kagura"], note: "マーベラスグループ。『閃乱カグラ』シリーズのアプリ開発を担当" },
        { name: "株式会社アソビモ", short: "ASOBIMO", status: "covered", gameIds: ["mushoku-tensei-chronicle-of-echoes"], note: "『無職転生 クロエコ』の開発・運営を担当" },
        { name: "株式会社アークシステムワークス", short: "Arc System Works", status: "covered", gameIds: ["marvel-tokon-fighting-souls", "qliphah-in-providences-shadow", "blazblue-centralfiction-ps5", "demons-night-fever"], note: "『MARVEL Tōkon: Fighting Souls』を開発（販売は PlayStation Publishing）。『BLAZBLUE CENTRALFICTION』PS5 版は自社 IP の機種追加として 2026-10-10 に発表。2026-10-22 には新川宗平（元日本一ソフトウェア社長）プロデュース、ドリコム×SuperNiche 開発の新規 SRPG『DEMONS' NIGHT FEVER』を発売する" },
        { name: "株式会社集英社ゲームズ", short: "Shueisha Games", status: "covered", gameIds: ["unme", "jujutsu-kaisen-rumble-survivaton", "hoshin-engi-re-surrection", "atmosfar", "bakudo", "nightmare-operator"], note: "集英社のゲームパブリッシングブランド。新作『UN:Me』に加え、『呪術廻戦 RUMBLE: SURVIVATON』（開発：poncle）を 2027 年に発売延期。TGS2026 は 5 号館 05-C10 で両作の体験版を出展。2026-10-10 には、同ブランドが発行する空中サバイバル『ATMOSFAR』（開発：Apog Labs＝スウェーデン、PC 早期アクセス 2026-10-29 予定）を追記した" },
        { name: "BOUNTYKINDS SOLUTIONS INC.", short: "BOUNTYKINDS", status: "covered", gameIds: ["exe-arena"], note: "2022年設立。同名のブロックチェーンゲーム『Bountykinds』を運営。『EXE ARENA』は2026年10月リリース予定で TGS2025・2026 と2年連続出展（所在地・資本関係は未確認）" },
      { name: "CTW株式会社", short: "CTW", status: "covered", gameIds: ["shakugan-no-shana-blaze-edge", "scimagic-g123", "chiisana-mori-gochisouya"], note: "ダウンロード不要のブラウザゲームプラットフォーム「G123」を運営。アニメ IP を題材にした放置型 RPG を継続的に投入しており、9/14 に『灼眼のシャナ ブレイズエッジ』を 4 言語で同時配信開始。9/15 には G123 では珍しい自社オリジナル IP『サイマジック 魔法世界のバグ、科学で直します！』の事前登録を開始し、IP ライセンス依存からの脱却を試す" },
      { name: "株式会社Plott", short: "Plott", status: "covered", gameIds: ["blackchannel-blaze-road"], note: "ゲームの企画・開発を手がけてきたスタジオが自社パブリッシングへ広げた事例。YouTube アニメ『ブラックチャンネル』（チャンネル登録者 130 万人超、小学館）の初のスマートフォンゲーム化を 9/14 に配信開始" },
      { name: "株式会社KADOKAWA", short: "KADOKAWA", status: "covered", gameIds: ["konosuba-machisuba", "yushakei-game-of-the-goddess"], note: "指定 50 社には含まれないが、IP ホルダー自身が企画・配信を主導するスマホ新作『この素晴らしい世界に祝福を！～この愛すべき街に繁栄を！～』（まちすば、iOS・Android・PC／DMM GAMES）が窓内で発表されたため補充監視に追加。原作小説はシリーズ累計 1,000 万部超。2026-10-05 に発売時期が 2027 年 2 月へ延期された。 2026-10-10 には、同社が国内パブリッシングを担うスマホ新作『勇者刑に処す -Game of the GODDESS-』（開発：韓国の VIC GAME STUDIOS）を追記した。" },
        { name: "株式会社アートプレイ", short: "ArtPlay", status: "covered", gameIds: ["bloodstained-scarlet-engagement"], note: "『Bloodstained』シリーズを手がける五十嵐孝司（IGA）の開発スタジオ。発売は 505 Games が担当するが、IP と開発は日本側が主導しており、TGS2026 の Xbox 放送で新作のゲームプレイ映像が公開されたため補充監視に追加" },
        { name: "株式会社サンリオ（Sanrio Games）", short: "Sanrio Games", status: "covered", gameIds: ["hello-kitty-party-land", "sanrio-kawaii-me-live", "fragaria-memories-color-of-wishes"], focus: true, note: "国内最大级キャラクター IP ホルダーが 2026 年に立ち上げた自社ゲームブランド。外部ライセンスではなく自社で企画・開発を主導し、3 年で 10 タイトルを計画。家庭用『Hello Kitty パーティランド』とスマホ『Sanrio Kawaii Me Live!』『FRAGARIAMEMORIES Color of Wishes』の 3 作で TGS2026 に初出展した" },
        { name: "株式会社ドラガミゲームス", short: "Dragami Games", status: "covered", gameIds: ["lollipop-chainsaw-new-project"], note: "角川ゲームスの家庭用ゲーム事業を引き継ぐスタジオ。『ロリポップチェーンソー』新作を TGS2026 の SEGA／ATLUS ブース内で初のプレイアブル出展（正式タイトル・対応機種は未発表）" },
        { name: "東映株式会社 ゲーム事業ブランド「東映ゲームス」", short: "TOEI Games", status: "covered", gameIds: ["toei-games-hino", "toei-games-killa", "toei-games-debug-nephemee"], focus: true, note: "映画・テレビ・特撮・アニメを扱ってきた東映が 2026-04-21 に立ち上げた自社ゲームブランド。既存の影视・アニメ IP のゲーム化ではなく、国内外のクリエイター／スタジオと組んだ完全新規オリジナル企画のパブリッシングを柱に据える。TGS2026 に初出展し『HINO』『KILLA』『DEBUG NEPHEMEE』3 作の展場特別試玩版を提供した。これで東宝（TOHO Games）・松竹ゲームズ と合わせ、映画大手 3 社の自営ゲームブランドが揃った" },
        { name: "株式会社ジー・モード", short: "G-MODE", status: "covered", gameIds: ["haishin-shoujo-no-uraaka-meikyuu", "zoku-portpia"], note: "『クリミナルガールズ』ではなく『ククリよみ』系のノベルや、DATA EAST ライセンス事業・フィーチャーフォン復刻企画『G-MODEアーカイブス』を手がける老舗パブリッシャー。Acacia 原作の『配信少女ノ裏垢迷宮』（PC／Switch、2026 年内）を発売し、TGS2026 のインディーゲームコーナー（09-E03）で初の試遊出展を行った" },
        { name: "株式会社工画堂スタジオ", short: "Kogado Studio", status: "covered", gameIds: ["sugar-lies"], note: "東京都立川市の老舗パブリッシャーで、短編ビジュアルノベルや音楽・教育関連ソフトを手がけてきた。2026-09-18 の KONAMI TGS2026 生放送で新作『Sugar Lies』（PC／Steam 2026 年末、Nintendo Switch 2027 年春）を発表したため補充監視に追加" },
        { name: "株式会社アクティブゲーミングメディア（PLAYISM）", short: "PLAYISM", status: "covered", gameIds: ["devil-connection"], note: "インディーゲームのローカライズとパブリッシングを手がける日本企業。PLAYISM ブランドで家庭用・モバイル向けの発行を行い、『DevilConnection』（開発：ChaoGames）の Switch／iOS／Android 版を 2027-01-21 に発売する。PLAYISM GAME SHOW: TGS 2026 Preview で本作の発売日を発表し、TGS2026 会場ではプレイアブル出展も行った" },
        { name: "株式会社エンターグラム", short: "ENTERGRAM", status: "covered", gameIds: ["koyorenium", "sentimental-graffiti-remake", "azure-memoria"], note: "ビジュアルノベルのパッケージ・ダウンロード販売を手がける日本企業。ホロライブ関連では『おかゆにゅ～～む！』『おかゆにゅ～～む！R』を展開してきた。『コヨリニウム』は カバー（COVER）が企画・製作し、同社が配信を担当する 2026-09-17 発表の新規企画" },
        { name: "株式会社講談社（講談社ゲームラボ）", short: "講談社ゲームラボ", status: "covered", gameIds: ["legacy-code", "buzz-or-die", "1999tokoyo-building", "catharsis-last-atelier"], note: "大手出版社の講談社が擁するゲーム事業レーベル。既存 IP のゲーム化ではなく新規オリジナル企画の発掘を主眼に置く。『Legacy Code』（開発：127号室）を 2026-09-16 に Steam ストアページ公開で発表し、TGS2026 のインディーコンテスト「センス・オブ・ワンダー ナイト 2026」のファイナリスト 8 作品に選出された。2026-10-13 には凡（Bon）開発の『BUZZ or DIE』を 2026-10-28 に Steam で発売すると発表し、体験版を配信した。2026-10-15 には Mana 開発の没入型アート ADV『カタルシス〜最後のアトリエ〜』の無料体験版を Steam で配信開始し、Steam Next Fest 2026 年 10 月版への参加も発表した" },
        { name: "株式会社ディースリー・パブリッシャー", short: "D3 Publisher", status: "covered", gameIds: ["dream-club-zero-r-plus", "edf-6-2-invaders-from-another-world", "girls-und-panzer-all-star-tank-carnival"], note: "『地球防衛軍』『ドリームクラブ』などの自社シリーズを持つ日本のパブリッシャー。TGS2026 のステージ配信で『地球防衛軍6.2 INVADERS FROM ANOTHER WORLD』と『ドリームクラブZERO R+』を発表した。2026-10-09 には『ガールズ＆パンツァー オールスター・タンク・カーニバル』の Nintendo Switch 2 版を 2027 年内発売と発表" },
        { name: "株式会社アプリボット", short: "Applibot", status: "watch", gameIds: [], focus: true, note: "『ちいかわ』初のスマホアプリを企画・制作・開発・運営する国内スタジオ（本社：東京都渋谷区）。同作は 2025-03-27 配信開始済みの在営タイトルのため、本台は内容更新を収録対象外としている" },
        { name: "株式会社ライドオンジャパン", short: "Rideon Japan", status: "covered", gameIds: ["mercenaries-grace"], note: "タクティカル RPG『Mercenaries Saga』シリーズを自社で企画・開発・配信する日本のスタジオ。2026-09-25 にシリーズ第 8 作『Mercenaries Grace: Black Feather and the Golden Right Arm』（PlayStation 5／Nintendo Switch／PC（Steam）、日本では 2026 年 11 月にデジタル配信予定）を発表したため補充監視に追加" },
        { name: "株式会社ビサイド", short: "BeXide", status: "covered", gameIds: ["namco-legendary-mountains"], note: "日本のゲーム開発・パブリッシャー。バンダイナムコエンターテインメントからナムコ アーケード作品の IP ライセンスを受け、3D パズル『NAMCO LEGENDARY Mountains』を自社で開発・販売。2026-06-25 に Nintendo Switch／Nintendo Switch 2／Steam 版、2026-09-24 に iOS／Android 版を買い切りで配信した" },
        { name: "株式会社コトブキソリューション（KEMCO）", short: "KEMCO", status: "covered", gameIds: ["isekai-rondo-otogi"], note: "大阪市に本社を置く老舗パブリッシャー。開発はエクスクリエイト（EXE-CREATE）が担い、スマートフォン向け RPG を継続的に供給してきた。2026-09-30 に新作 RPG『異世界輪舞 御伽』の事前登録（Google Play）／予約受付（App Store）を開始し、iOS・Android に加えて Nintendo Switch 2／Switch・PlayStation 5／4・Xbox・Steam まで同時展開するマルチプラットフォーム作として発表したため補充監視に追加" },
        { name: "株式会社ハピネット", short: "Happinet", status: "covered", gameIds: ["brigandine-abyss"], note: "玩具・映像・ゲームの流通と自社パブリッシングを手がける東証プライム上場企業（東京都台東区、証券コード 7552）。『ブリガンダイン』シリーズの国内発売元で、最新作『ブリガンダイン アビス』（開発：株式会社アドグローブ）を PC（Steam）2026-08-26／家庭用機 2026-08-27 に世界同時発売した。海外発売は NIS America が担当" },
        { name: "PiXEL CO., LTD.", short: "PiXEL", status: "covered", gameIds: ["angelian-trigger"], note: "レトロ調のシューティングを自社で企画・開発・発売する日本のスタジオ（『Wing of the Asteria』など）。疑似 3D STG『アンシェリアントリガー』は 2024-12-12 に国内 Nintendo Switch 向けへ先行発売され、2026-10-05 に PC（Steam）版 2026-12-10・PlayStation 5 版 2027 年の展開が発表されたため補充監視に追加" },
        { name: "One or Eight INC.", short: "One or Eight", status: "covered", gameIds: ["pixelheroscramble-plus"], note: "東京都千代田区を拠点に自社コンテンツの企画・開発・発売を行う国内スタジオ。2026-10-07 に固定ルート型タワーディフェンス『PixelHeroScramble Plus』（PC（Steam）／Nintendo Switch、2026-12-01 発売予定）を発表し、同日から Steam で無料体験版を配信したため補充監視に追加" },
        { name: "株式会社フリュー", short: "FURYU", status: "covered", gameIds: ["anomalith", "crymelight"], note: "東京・渋谷（鶯谷町）に本社を置く東証プライム上場の国内メーカー（2007 年にオムロンから MBO で独立）。プライズ・キャラクター商品を柱に、家庭用ゲームとアニメ事業を展開する。2026-05 に発表した自社初の本格サバイバル TPS『アノマリス/ANOMALITH』（開発：ウイニングエンターテインメントグループ＝旧ナツメアタリ、2026-10-29 発売予定）の正式体験版が 2026-10-08 に配信開始。同じ開発陣による『クライムライト/CRYMELIGHT』（2026-11-05 発売予定）も 2026-09-17 に正式体験版を配信したため、2 作を gameIds に登録した" },
        { name: "Gホールディングス株式会社（G Holdings Co., Ltd.）", short: "G Holdings", status: "covered", gameIds: ["girls-und-panzer-bokosuka-rush", "keroro-pochi-dai-shutsudo"], note: "本社・東京都新宿区西新宿（2018 年 6 月設立）の日本企業。事業内容はスマートフォンゲームの企画・制作で、グノシー（Gunosy Inc.／東証プライム 6047）の 100% 子会社。アニメ・漫画 IP のスマホゲームを手がけ、『ハイキュー!! TOUCH AND CONNECT』『弱虫ペダル レゾナンス・ペダイズム』『進撃の巨人 Brave Order』などを展開してきた。2026-10-09 にアニメ『ガールズ&パンツァー』の新作スマホアプリ『ガールズ&パンツァー ボコすかラッシュ』の開発・配信を発表したため補充監視に追加（資本は日本側のみ＝中資否認、グノシーの会社概要ページで確認）" },
        { name: "株式会社フェイズ（Phase Co., Ltd.）", short: "Phase", status: "covered", gameIds: ["karei-endless-death-match"], note: "東京都を拠点に自社タイトルの企画・開発・販売を行うゲームスタジオ。ターン制パズルローグライク『華麗 無限城の死闘』（Steam／iOS／Android、2026 年第 4 四半期予定）を自社で開発・販売し、2026-10-02 に無料体験版を 10-10 配信と発表したため補充監視に追加。TGS2026 に出展し会場で試遊を実施した" },
        { name: "株式会社エディア", short: "エディア", status: "covered", gameIds: ["project-sign-astraea", "rebirthday-song-switch", "kigetsu-night-of-the-waning-moon", "tenshi-no-uta-memorial-collection", "makendo-1-2"], note: "東証スタンダード上場（証券コード 3935）の IP・出版企業。本社は東京都千代田区一ツ橋。2025-09-30 に女性向けコンシューマーブランド「MintLip+」を設立し、Nintendo Switch 用の完全新作乙女ゲーム 2 本の制作を発表、その第 1 弾『PROJECT SIGN：Astraea』が 2026-10-13 にティザーサイトを公開した。2026-10-08 には honeybee（アリスマティック）の『Re:BIRTHDAY SONG〜恋を唄う死神〜 another record』の Nintendo Switch 移植版の発売決定と予約受付を発表している" },
        { name: "ネオス株式会社", short: "ネオス", status: "covered", gameIds: ["crayon-shinchan-switch2", "culdcept-begins"], note: "東京都千代田区神田須田町に本社を置き、コンシューマゲーム事業と DX ソリューション事業を展開する日本企業。親会社はテクミラホールディングス（東証スタンダード 3627）。『クレヨンしんちゃん』ゲームシリーズ 2 作の Nintendo Switch 2 版（2027-03-04）を 2026-10-13 に発表した。2026-10-20 には『カルドセプト ビギンズ』の PC（Steam）版を 10-28 に発売すると発表している" },
        { name: "フォーミライ株式会社", short: "フォーミライ", status: "covered", gameIds: ["morpho-reverie"], note: "音楽 ADV のパブリッシングを手がける国内企業。開発は Spectra Motif Studio。2026-08-31 に Steam ストアページと初報 PV を公開し、2026-10-15 に無料体験版を配信した『Morpho Reverie』（PC／Steam、本編の発売日・価格は未発表）を補充監視に追加した" },
        { name: "C#4R4CT3R", short: "C#4R4CT3R", status: "covered", gameIds: ["rain98"], note: "東京都渋谷区を拠点とするインディーゲームのレーベル兼パブリッシャー。2026-10-17 に Steam で無料体験版を配信した『Rain98』（PC／Steam、2026 年内発売予定・価格未発表）を手がける。代表作の初公開は 2025-04 で観測期間より前のため、体験版配信を更新として記録した。本社の登記住所は一次源で未確認のため会社地図には未打点" },
        { name: "株式会社coly", short: "coly", status: "covered", gameIds: ["disney-sparklink-stars"], note: "東証スタンダード上場（証券コード 4175）の女性向けモバイルゲーム会社。本社は東京都港区三田（住友不動産麻布十番ビル）。『魔法使いの約束』『スタンドマイヒーローズ』『ブレイクマイケース』を自社で企画・開発・運営する。ディズニーから直接ライセンスを受けて自社開発する『ディズニー スパークリンク・スターズ』を 2026-06-23 に発表し、2026-10-21 に 70 万人、2026-10-28 に 80 万人の事前登録を達成したため補充監視に追加（IP ホルダー直営ではなく、外資 IP の国内ライセンス開発という形態）" },
        { name: "株式会社DONUTS", short: "DONUTS", status: "covered", gameIds: ["girls-band-cry-first-riff"], note: "東京都渋谷区代々木（小田急サザンタワー）の非上場グループ。ゲーム事業として『暴走列伝 単車の虎』『D4DJ Groovy Mix』を自社運営し、ライブ配信アプリ「ミクチャ」やクラウド勤怠「ジョブカン」も展開する。東映アニメーションと共同で『ガールズバンドクライ First Riff』を企画・開発し、2026-11-03 に事前登録を開始したため補充監視に追加（本社住所・座標は同社プレスリリースの会社概要と国土地理院 API で確認済み）" },
        { name: "株式会社サイバード", short: "CYBIRD", status: "covered", gameIds: ["ikemen-series-15th", "luna-reverse"], note: "東京都品川区西五反田に本社を置く、モバイルを軸とした恋愛ゲーム／IP ライセンス企業。女性向けブランド「イケメンシリーズ」を自社で企画・運営し、累計会員数は全世界4,500万人。2026-11-07 にシリーズ15周年記念の新作アプリ（2027年内・App Store／Google Play）を発表し、同日にはアニプレックスと組んだ初のコンシューマータイトル『LunaReverse』（Nintendo Switch／Steam、発売はアニプレックス）も公表したため補充監視に追加。本社住所は同社「会社概要」、座標は国土地理院 住所検索 API で確認済み。資本関係は同社「会社概要」の財務報告方針がアエリア公式サイトへリンクされていることからアエリアグループと判断したが、登記ベースの出資比率は未確認" },
        { name: "株式会社ビーワークス（BEEWORKS GAMES）", short: "BEEWORKS", status: "covered", gameIds: ["bouken-yado-nameko-tei"], note: "『なめこ栽培キット』シリーズ（累計 3,800 万 DL 超）を自社で企画・開発・運営する国内パブリッシャー（本社：東京都港区高輪）。2026-11-27 19:00 に完全新作アプリ『冒険宿 なめこ亭 〜記憶を失いしなめことハラペコ冒険者たち〜』の事前登録を App Store／Google Play で開始し、2026 年 12 月のリリースを予定する" },
        { name: "株式会社ウォーカー（MukashiGames）", short: "MukashiGames", status: "covered", gameIds: ["shakkin-maou-dungeon", "minarai-renkinjutsushi-zakka", "oni-noutore", "marumare-dangoro"], note: "2015 年設立の東京都文京区のシステム開発会社。2026-10 にゲームブランド「MukashiGames（昔ゲームス）」を立ち上げ、10-10 の第 1 作から 11-19 の第 4 作まで 6 週間で 4 本を配信した新規参入組" },
      ]
    }
  },

  /* ---------------------------------------------------------
   * D. 期待榜 — Famitsu 读者期待榜（2026-09-13 发表）
   * ------------------------------------------------------- */
  mostWanted: {
    asOf: "2026-11-29",
    source: "Famitsu 週刊ファミ通 読者期待榜（11-29 号・投票期間 2026-11-11〜11-17）",
    url: "https://inkfallgame.com/famitsu-mostwanted-chart-nov-29-2026-metroid-ravenous-cracks-top-ten",
    list: [
      { rank: 1, title: "Pokemon Winds / Waves", platform: "NS2", votes: 684 },
      { rank: 2, title: "Persona 6", platform: "PS5", votes: 488 },
      { rank: 3, title: "Dragon Quest Monsters: The Withered World", platform: "NS2", votes: 482 },
      { rank: 4, title: "Final Fantasy 7 Revelation", platform: "PS5", votes: 445 },
      { rank: 5, title: "Persona 4 Revival", platform: "PS5", votes: 429 },
      { rank: 6, title: "Resident Evil Veronica", platform: "PS5", votes: 217 },
      { rank: 7, title: "Xenoblade Genesis", platform: "NS2", votes: 209 },
      { rank: 8, title: "Metroid Ravenous", platform: "NS2", votes: 201 },
      { rank: 9, title: "Professor Layton and the New World of Steam", platform: "NS2", votes: 198 },
      { rank: 10, title: "Dragon Quest Monsters: The Withered World", platform: "NSW", votes: 186 },
    ]
  },

  /* ---------------------------------------------------------
   * D. TGS2026 記録（会期終了）— 2026-09-17 ~ 09-21 幕張メッセ
   * ------------------------------------------------------- */
  tgs: {
    dates: "2026-09-17 ~ 2026-09-21（9-21 は台風 25 号接近により全日中止。実体会期は 9/17〜20 の 4 日間、来場者 257,642 人。会期終了済み・記録として保存）",
    venue: "幕張メッセ（千葉）",
    theme: "長い5日間、遊びつくせ。／ Longest Five Days of Nonstop Play",
    note: "【会期終了】TGS2026 は 9/21（月・祝）の全日中止をもって終了した。以下は会期中（9/17〜9/21）に記録した内容の保存であり、以後は追記しない。実体会期 9/17〜20 の来場者は 257,642 人、TGS2027 は 2027-09-16〜20 に幕張メッセで開催予定。 TGS 30 周年，史上首次 5 日举办。9/17-18 商务日，9/19-21 公众日（9/21 为日本节假日，至 16:00）。已于 2026-09-17 开幕；主办方 CESA 公布本届为史上最大规模（759 家出展社・51 个国家・3,946 个展位，另有统计口径为 1,138 家・53 个国家），预计到场约 30 万人。会场结构：1-8 号馆为主展区（Square Enix／Capcom／SEGA／PlayStation 等大型展位），9-11 号馆为独立游戏区・VR/AR 区・周边区・cosplay 区；Family Game Park 设于邻接的 TKP 东京湾幕张大厅（9/19-21，免费・中学生以下需监护人陪同）。 9/17 19:00（JST）的 Xbox TGS2026 放送成为开幕日第二波信息高峰（17 段实机＋一项世界首发＋一款突袭上线）。日本ゲーム大賞 2026 フューチャー部門（面向未发售参展作品）的网络投票 9/17 10:00 ~ 9/19 16:00，颁奖典礼定于 9/20 13:00 在幕张展览馆 Hall 1 活动舞台举行。 9/18（第 2 日・商务日）白天的主要动态：GungHo 公布本届展台的完整阵容——『ニンジャラ2 未知なる惑星』『B.L.U.E. NOVA』『Chit Chat Party!』三作（其中『Chit Chat Party!』为发表即发售），并以 40 台试玩机提供『ニンジャラ2』的日本最大规模试游；Sanrio Games 以自社品牌首次参展，一般展区与家庭游戏区双区提供『Hello Kitty パーティランド』（10/29 发售）等的发售前试玩；『ロリポップチェーンソー』新作在 SEGA／ATLUS 展台内首次开放试玩，9/18 11:40 与 9/19 9:40 两场舞台预告重大发表。日本ゲーム大賞 2026 フューチャー部門的公众网络投票 9/19 16:00 截止，颁奖典礼 9/20 13:00 于幕张展览馆 Hall 1 活动舞台举行。 9/19（第 3 日・公众日首日，9:30-17:00）ーー当日的主要结果：① 东映的自营游戏品牌「東映ゲームス」（2026-04 设立）首次出展 TGS，展台以各作世界观为主题，提供『HINO』『KILLA』『DEBUG NEPHEMEE』的展场特别试玩版，并设夹娃娃机与 TGS2026 限定马克杯，品牌代表另参与同日 TGS 论坛「異業種からの挑戦～サンリオ・PARCO・東映が語るゲーム発行事業の狙い」；② 9:40-10:30 的 TGS 主舞台「LOLLIPOP CHAINSAW NEW PROJECT」特别舞台公布正式标题『ロリポップチェーンソー2 Back2Back』（PS5 等／2027 年）与同 IP 的实拍电影化，并公开 Juliet 新服装、自由视角、表情演出、滑冰技巧与新招式等四项游戏情报；③ サンリオゲームス 展台的舞台由ハーリット役 梶原岳人 与 バドバルマ役 武内駿輔 登坛，公开『FRAGARIAMEMORIES Color of Wishes』的游戏情报；④ 日本ゲーム大賞 2026 フューチャー部門（面向未发售参展作品）的公众网络投票于 9/19 16:00 截止，颁奖典礼 9/20 13:00 于幕张展览馆 Hall 1 活动舞台举行。其他已公布日程：Netmarble 展台 9/19 有 Soraru・Vodka（11:15）与 SHAKA・Obo（14:15）两场主播舞台；Smilegate 展台 9/19 为 MIRESI 的 Moe Iori 与 Dead Account 的 東雲うみ 两场 cosplay 舞台；NHN PlayArt 展台以 7 タイトル 出展（含 OVER RUSH 的オープンβ，9/24 截止）；Koei Tecmo 的『遙かなる時空の中で 龍宮の神子』特别舞台定于 9/20 14:30-15:15（登坛：三浦勝之・戸谷菊之介・鈴木裕斗），会场外同步直播。2026-09-19 夕方、主催の CESA は第 25 号台風（Dujuan）の接近により 9 月 21 日（月・祝）の全日中止を発表した。同日午後から風雨が強まり、公共交通の乱れで来場者・出展者・関係者の帰宅が困難になる恐れがあるためとしている。9 月 20 日（日）は予定どおり 9:30-17:00 で実施されるが、会場周辺の状況により一部の設備・内容が変更または中止される場合があり、20 日のチケットは払い戻しの対象外。21 日のチケットは購入先の手続きに従って払い戻される。21 日に予定されていた一部のステージは、会場の安全確認後に公式番組としてオンライン配信される調整が進められている。バンダイナムコエンターテインメント、DMM GAMES、GRAPHT などは 21 日のブース展示・試遊・ステージ・サイン会・ノベルティ配布の中止を相次いで発表した。TGS が 1996 年に始まって以来、全日中止は史上初で、30 周年記念として予定された初の 5 日間開催は実質 4 日間となった。来場者数は 9 月 17 日が 53,630 人、9 月 18 日が 52,545 人だった。 9 月 20 日（第 4 日・一般公開日）の主な予定：13:00-14:45 に日本ゲーム大賞 2026 フューチャー部門の授賞式（幕張メッセ Hall 1 イベントステージ）。KONAMI は『遊☆戯☆王 TAG FORCE GX Returns』発売決定特別番組（10:00）・『幻想水滸伝 STAR LEAP』Live（12:00）・『Castlevania: Belmont's Curse』初の実機配信（14:00）。コーエーテクモは『薬屋のひとりごと』特別ステージ（13:30）と『遙かなる時空の中で 龍宮の神子』TGS 特別ステージ（14:30）。SEGA／ATLUS は『STRANGER THAN HEAVEN』の実機ショーケース（13:10・15:40）と『Persona 4 Revival』特別トークステージ（14:50）、『Metaphor: ReFantazio』特別トークステージ（14:50）。PC Gaming Show Tokyo Direct 2026 は 9 月 20 日 9:00（PT）＝日本時間 9 月 21 日 1:00 から約 90 分、35 本以上・10 のワールドプレミアを予定している（配信番組のため会場中止の影響は受けない）。 9/20（第 4 日・公众日第 2 日，9:30-17:00）的主要结果：① 13:00 于幕张展览馆 Hall 1 活动舞台举行「日本ゲーム大賞 2026 フューチャー部門」颁奖，537 部参展未发售作品中由到场者与线上玩家投票选出 10 款——《FINAL FANTASY VII REVELATION》《Persona 4 Revival》《Monster Hunter Wilds: Ascendance》《GUNDAM ROGUE ORBIT》《ACE COMBAT 8: Wings of Theve》《STRANGER THAN HEAVEN》《スーパーダンガンロンパ2×2》《Castlevania: Belmont's Curse》《Romancing SaGa 3: Destinies United》《魔法少女ノ因習村》；② KONAMI 展台 14:00 的《Castlevania: Belmont's Curse》特别舞台由制作人 谷口勲 与监督 外尾有樹子 登台，宣布体验版 10/01 配信且存档可继承；③ DMM GAMES 展位 15:00 的 KADOKAWA 特别舞台（カズマ役 福島潤＋制作人 藤井大樹）宣布《まちすば》主题曲为 Machico「WOOHOO!」；④ 15:40 主舞台「刀剣乱舞ONLINE×ぱずぎり」合同舞台公布『刀剣乱舞 ぱずぎり』配信日为 2026-09-24、事前登录突破 50 万；⑤ COLOPL 在自家 TGS 舞台首次公开『クイズアクションRPG ウィズジェネレーション』的角色预告与 14 名声优阵容。原定 9/21 的舞台（含 SEGA／ATLUS 的 SONIC 35 周年与 STH 最终舞台）随 9/21 全日中止一并取消，部分改以线上官方节目播出。【閉幕】9/17-20 の 4 日間で来場者 257,642 人（前年 263,101 人から 5,459 人減）。内訳は 9/17 53,630／9/18 52,545／9/19 78,678／9/20 72,789。9/21 は台風 25 号接近のため全日中止となり、史上初の 5 日間開催は幻に終わった（CESA は当日券の払い戻しと、9/21 分の一部ステージのオンライン配信を実施）。出展は 53 の国と地域・1,138 社、オンライン番組は 25 本。次回 TGS2027 は 2027-09-16〜09-20 に幕張メッセで 5 日間開催予定。",
    booths: [
      { company: "Square Enix", hall: "—", items: "以《FINAL FANTASY VII REVELATION》为绝对核心：三部曲终章的全球首个一般试玩（飞空艇世界地图探索＋Trinity 三人连携战斗），展台设巨型「陨石」装置与贯穿 Remake／Rebirth／Revelation 的专属拍照点。《FINAL FANTASY RESONANCE》同样可试玩，并追加确认《Romancing SaGa 3: Destinies United》提供试玩。预告片轮播含 FFXIV: Evercold／DQ モンスターズ 朽ちた世界／DQ XI S／KH Collection I~III／KH IV／DQ X オンライン／DISSIDIA DUELLUM FF／DQ スマッシュグロウ／DQ ヒーローズ トルネコ Classic HD。Family Game Park 提供《DQ VII Reimagined》试玩；公众日 モーグリ 与チョコボ「アルファ」不定期登场，《モンスターズ 朽ちた世界》举办「フラッフィー」合影会并发放周边　开幕日确认《キングダム ハーツ IV》与《KH Collection I~III》双双推出 Nintendo Switch 2 原生版并公开最新发售窗口；《キングダム ハーツ IV》在展台维持仅展示、不可试玩。" },
      { company: "カプコン", hall: "7 号馆（试玩）／9-11 号馆（周边）", items: "史上最大规模出展。可试玩：《モンスターハンターワイルズ 拡張「Ascendance」》（Switch 2 版同步开放试玩，为全场最长队列之一）、《ドラゴンズドグマ 2 ダークアリズン》（日本首次可试玩，10/09）、《ロックマン デュアルオーバーライド》（日本首次可试玩）、《ストリートファイター6》（新角色「アルジュン」先行试玩）；另有《プラグマタ》《鬼武者 Way of the Sword》。9-11 号馆设「e-Capcom 2026 出张所」与扭蛋区「CAPSULE LAB」　Xbox 的 TGS2026 放送进一步确认《モンスターハンターワイルズ》扩展「Ascendance」的推出窗口为 2027 年，公开新区域「Skybound Eyrie」、炎王龙 Teostra 回归，以及面向全部 14 种武器的「Boost Bracer／Boost Driver」。" },
      { company: "SEGA / ATLUS（Sega Partners Corner）", hall: "4 号馆 N01（靠站台侧）｜周边店 11 号馆 W03", items: "27 场舞台／16 款作品，全舞台于 SEGA 官方 YouTube 直播，STH 舞台另在 RGG Studio 频道同步。9/17：10:30 开幕舞台（はいはぴ!!）、11:20《Persona 4 Revival》谈话（えなこ・和田和久）、12:40《クレイジータクシー ワールドツアー》任务挑战（SHAKA・菅野顕二）、13:30《STUPID NEVER DIES》First Bite Stage（梶裕貴・小林裕幸）、15:40「龍が如くスタジオ TV」TGS2026 特别节目公开《STRANGER THAN HEAVEN》新情报（横山昌義 等）。9/18：11:40《LOLLIPOP CHAINSAW NEW PROJECT》特别舞台（田畑端／JP UNIVERSE・那須靖明 等，预告重大发表）、13:10 SONIC PICO PARK 官方节目。9/19：11:20《P4 Revival》特别舞台（k4sen・Clutch_Fi）、12:30 STH 实机（Kenny Omega）、14:30 Crazy Taxi 实机。9/20：STH 实机（kson）＋Total War: WARHAMMER 40,000。9/21：SONIC 35 周年音乐 Live＋STH 最终舞台（城田優・藤岡靛）。SEGA Account 登录可领「Sonic & Tails」钥匙圈（每日先到先得、每人 1 个）；STH／P4 Revival 优先试玩抽选 9/19-21 13:00-15:00。Lollipop Chainsaw 新作设 4 台试玩机＋等身大电锯摄影区，完成试玩赠钥匙圈、全部来场者赠 logo 贴纸　开幕日傍晚结果：《STRANGER THAN HEAVEN》15:40「龍が如くスタジオ TV」特别节目已播出并公开约 10 分钟序章影像；Xbox 的 TGS2026 放送另公开《クレイジータクシー ワールドツアー》的日本地图（PC・Xbox 2027）。 9/18 现场确认：《ロリポップチェーンソー》新作在 Sega Partners Corner 内首次开放试玩（4 台试玩机＋等身大チェーンソー摄影区，完成试玩赠钥匙圈、来场者全员赠 logo 贴纸，官方大使 PeachMilky 以 Juliet 新服装登场），9/18 11:40 的特别舞台由开发团队登坛并预告「重大发表」，9/19 9:40 移师 TGS 主舞台（50 分钟，导演那須靖明＋JP UNIVERSE 田畑端）。" },
      { company: "LEVEL-5", hall: "4 号馆 04-S01", items: "自称史上最大规模、主题乐园式布展，9 款作品／6 款可试玩。自家展位可试玩《レイトン教授と蒸気の新世界》（12/10 发售，对应英・中・欧洲语言，完成赠鼠标垫）、《デカポリス》（试玩可二选一：解决事件／市内巡逻，赠徽章套装）、《ホーリーホラーマンション》（赠立体贴纸）、《スナックワールド RELOADED》（赠头巾）；邻接 NHN JAPAN 展位可试玩《幻想世界のぷちぽよん》《妖怪ウォッチ ぷにぷに》。影像展出《レイトン教授と不思議な町 Remake》（2027）、《イナズマイレブン クロス》、《妖怪ウォッチ2 覇道》（除 Switch 2 外追定 PS5／PC）。全来场者赠 8 款明信片套装，并可参与日本ゲーム大賞 2026 未来部门投票" },
      { company: "コナミデジタルエンタテインメント", hall: "11 号馆（KONAMI STYLE TGS STORE）", items: "《SILENT HILL: Townfall》（09/24 发售）设沉浸式影院体验，来场者赠主角 Simon 腕带复制品，现场预约赠限定 T 恤，9/19 14:30 特别舞台（岡本基＋实机解说）；《Castlevania: Belmont's Curse》（10/15 发售）9/20 14:00 舞台（置鮎龍太郎・鶴岡聡・谷口勉）；《幻想水滸伝 STAR LEAP》9/20 12:00 直播（内藤塁・藤松伸也・武山義樹）；《遊☆戯☆王 TAG FORCE GX Returns》9/20 10:00。另时隔 12 年重开官方周边店（11 号馆），售 ↑↑↓↓←→←→BA 40 周年 T 恤（5,500 日元）、Castlevania 海报（3,300 日元）与亚克力立牌（1,760 日元）等，购物满 3,000 日元赠原创贴纸" },
      { company: "コーエーテクモゲームス", hall: "—", items: "三大舞台＋一场 40 周年纪念：《進撃の巨人3》（9/20 15:40，小林ゆう・三上枝織，12/10 发售，PS5／Switch 2／Xbox／Steam）、《Wo Long 2: Wings of Ember》（解说者 Otsuichi 现场解析战斗）、《真・三國無双3 Complete Edition Remastered》；《三國志》系列 40 周年回顾舞台由 渋沢光 登场并预告一款未发表企划。主节目「Koei Tecmo Live! at TGS2026」9/18 20:00（主持 森遥香＋搞笑组合 ナスナカニシ）　展台可试玩 5 款，含《カリアのアトリエ ～夜の王国と追憶の道標～》（A27，2027-02-25，9/8 公开第二支 PV 与发售日，Xbox 的 TGS2026 放送另播出以 ルトガー／レンジャ 为主的新预告）与《進撃の巨人3》《Wo Long 2: Wings of Ember》《真・三國無双3 Complete Edition Remastered》。" },
      { company: "バンダイナムコエンターテインメント", hall: "—", items: "整个展台以《ACE COMBAT 8: Wings of Theve》为核心——本作首次公开试玩（10/02 全球发售，数字豪华版含 9/29 起的 3 日先行体验，预约赠《ACE COMBAT ZERO: THE BELKAN WAR》移植版＋F-14A 涂装），现场设试玩机、限定周边与预购活动。另可试玩《ドラゴンボール ゼノバース3》（日本国内首次）、《GUNDAM ROGUE ORBIT》、《ONE PIECE 海のごちそうレストラン》（10/22）、《BLEACH Mirrors High》；《Tales of Eternia Remastered》举办现场预约活动　《GUNDAM 異軌征途》（2027-03-05，PS5／Xbox Series／Steam）为自研自发的新宇宙「RG Project」动作游戏，展台提供试玩；TGS2026 前后日中各媒体公开与制作人 富山勇也・总监 芹泽义行 的合同采访（上海先行试玩会为 8/19）。" },
      { company: "ソニー・インタラクティブエンタテインメント（PlayStation）", hall: "—", items: "PS Plus 会员优先试玩（预约已于 9/16 截止）4 款：《モンスターハンターワイルズ 拡張「Ascendance」》《FINAL FANTASY VII REVELATION》《Marvel's Wolverine》《ACE COMBAT 8: WINGS OF THEVE》。另设「Grand Theft Auto VI: An Extended Look」剧场，以 300 吋屏幕放映新预告并让地板触觉与影像同步，来场者赠 GTA VI PlayStation T 恤（GTA VI 11/19 发售）" },
      { company: "Xbox（Microsoft）", hall: "6 号馆 06-N4", items: "9/17 19:00（JST）举办「Xbox Tokyo Game Show 2026 Broadcast」（主持 荒木美鈴，官方 YouTube／Twitch 与 TGS 官方频道同步，日英混音＋字幕）。展位在日本首次提供《Minecraft Dungeons II》试玩（09/29 首发即入 Game Pass），并与 ハピネット 合作提供《Call of Duty: Modern Warfare 4》多人试玩（10/23 发售）；另举办「Xbox TGS 黑猫」命名投票　Xbox TGS2026 放送（9/17 19:00 JST）内容：17 段新实机・一项世界首发・一款突袭上线。日方相关 6 条——小岛工作室《PHYSINT》公布 Bill Skarsgård 主演与主要阵容（发行权已由 PlayStation 转至 Xbox Game Studios）、Koei Tecmo／Gust《カリアのアトリエ ～夜の王国と追憶の道標～》新角色预告、ArtPlay《Bloodstained: The Scarlet Engagement》新实机、SEGA《クレイジータクシー ワールドツアー》日本地图、Wo Long 2 新实机、Persona 4 Revival 白鐘直斗 角色映像（2027-02-18・Game Pass 首日）。" },
      { company: "NHN PlayArt", hall: "2 号馆", items: "时隔 8 年重返 TGS，7 款作品：《刀剣乱舞 ぱずぎり》《OVER RUSH》《幻想世界のぷちぽよん》（3 款新作首次公开）＋《LINE: Disney Tsum Tsum》《妖怪ウォッチ ぷにぷに》《#コンパス》《DISSIDIA DUELLUM FINAL FANTASY》。设试玩台、限定周边、周边贩售与舞台，完成各展台任务集章可换限定卡组；《ツムツム》试玩赠 5 款随机贴纸，《ぷにぷに》看舞台赠面具与迷你扇、体验「妖怪写真馆」赠妖怪迷你图鉴与暗号卡，《#コンパス》看舞台赠面具与限定贴纸，《DDFF》赠团扇并举办制作人／企划见面会" },
      { company: "集英社ゲームズ", hall: "5 号馆 05-C10", items: "《呪術廻戦 RUMBLE: SURVIVATON》与《UN:Me》首度提供试玩，通关可获原创周边。《呪術廻戦》为全球首次公开试玩，是与《Vampire Survivors》作者 poncle 共同开发的多人乱斗，8 名 Boss 全部可打，比赛在展台屏幕直播并配电竞解说；登记愿望单或试玩可获像素贴纸与纸扇套装" },
      { company: "アニプレックス", hall: "4 号館 04-C04", items: "《Fate/EXTRA Record》（2027-01-28）出展可操作 3 体サーヴァント的试玩版；此前 9/9 セイバー、9/12 アーチャー、9/14 キャスター连续三周公开角色 PV。同社另在 4 号館 C04 与 ハピネット 6 号館 N04 两处出展《MELTY BLOOD: TWI-LUMINA》（2027-04-22，開発 FRENCH-BREAD）的系列首次一般试玩——9/12 公开新 PV 并首次披露武内崇绘制的「白蓮」，战斗系统追加 Act／Duel 双操作模式　开幕日公开的试玩细节：《MELTY BLOOD: TWI-LUMINA》可操作 7 人（遠野志貴／アルクェイド／シエル／ロア／ネコアルク／マシュ／レン），试玩赠 7 种随机贴纸，展位另发两面大购物袋与 ネコアルク 面具；《Fate/EXTRA Record》试玩赠 4 种模切贴纸，并办 Saber（Yamohachiko）与 Caster（伊織もえ／Kichipiyo）的 cosplay 摄影会及迷你隊士・竈門炭治郎 见面会。" },
      { company: "ブシロード", hall: "6 号馆 C01", items: "《ヴァイスシュヴァルツ オンライン》首次提供试玩。试玩或出示 Steam 愿望单登记画面，可获「票券风卡片」（BanG Dream! MyGO!!!!! 版／Ave Mujica 版，可自选设计），每人最多 2 张。" },
      { company: "ハピネット", hall: "6 号馆 N04", items: "《機動警察パトレイバー the Case Files》试玩（体验者赠特製ステッカー；PS5 版 9/15 起早期访问、PC 版 9/17 发售）；另展出《Another Eden Begins》（9/17）、《朧村正怪奇譚》、《ARTIS IMPACT》、《Super Danganronpa 2x2》、《Call of Duty: Modern Warfare 4》等" },
      { company: "IzanagiGames", hall: "—", items: "《AKIBA LOST》（2026-09-17 发售）设 30 台试玩机，为发售当日开始的实拍悬疑 ADV 提供大规模试玩。作品由 IzanagiGames 与日本テレビ／AX-ON 共同製作，剧版全 6 话已于 2026 年 1 月起在日本电视台系播出" },
      { company: "GungHo Online Entertainment", hall: "06-C06", items: "《B.L.U.E. NOVA》出展，放映完整版预告与 TGS 限定影像，先到先得限定周边 9/18 公布完整阵容为三作：《ニンジャラ2 未知なる惑星》（40 台试玩机，为日本最大规模的可玩出展）、《B.L.U.E. NOVA》（放映完整版预告与 TGS 限定影像）、《Chit Chat Party!》（发表即发售，公众日四场主播直播：9/19 13:30 Fruits Punch・15:00 ユラネコ、9/20 11:00 パンサー、9/21 12:00 エブリデイ＋MC 坂本麻子）。《ニンジャラ2》試玩可抽「ガムガチャ」，S 赏为 Nintendo Switch 2 本体＋HORIPAD TURBO（每日 1 名），另有 Lucy 遮阳帽免费发放与系列首次概念设定画展。" },
      { company: "Game Freak", hall: "—", items: "《雨のちハレ女》重点展示（事前预约已于 9/16 开放，热度续接至 9/19-21 公众日）" },
      { company: "DMM GAMES（EXNOA）", hall: "—", items: "《刀剣乱舞 ぱずぎり》提供试玩与赠品活动；9/20 15:40 主舞台举办特别舞台（鳥海浩輔・濱健人・田所陽向＋小坂崇氣／伊藤真和），并同步线上直播" },
      { company: "松竹ゲームズ", hall: "04-C02", items: "11 款作品试玩，含《ムーミン:ムーミン谷の夏まつり》" },
      { company: "HYPER REAL", hall: "02-C14", items: "6 款作品试玩，含日本首发《NAME OF THE WILL》《Helcast》" },
      { company: "INTI CREATES", hall: "—", items: "9/19 21:30 于「ファミ通×電撃」特别直播一次性介绍《Grim Guardians: Servants of the Dark》《蒼き雷霆 ガンヴォルト トリロジー エンハンスド》（Switch 2）《白き鋼鉄のX iX 3》；展位发放 TGS 限定周边并举办 TGS 特卖" },
      { company: "4Gamer.net", hall: "5 号馆 05-C04", items: "三场谈话：9/17 13:45 吉田修平×岡田和久（4Gamer 总编）「日本インディはなぜ毎年ヒットを生むのか」；9/17 15:45「最新インディーゲーム動向 2026」（浦部知治／MIXI Global Investments・村上雅彦／Skeleton Crew Studio）；9/18 12:00「日本のエンタメ戦略の裏側」（和田範明／経済産業省・井上清剛／Asobism）。均于 4GamerSP YouTube 配信" },
      { company: "ファミ通 × 電撃ゲームス（KADOKAWA Game Linkage）", hall: "FamitsuTUBE（YouTube）", items: "声优 青木瑠璃子 主持的特别直播。DAY01（9/19 18:00 起）：Capcom（《モンスターハンターワイルズ Ascendance》《ロックマン デュアルオーバーライド》）→ Imagineer → AMD，21:30 INTI CREATES。DAY02（9/20 18:00 起）：ATLUS《Persona 4 Revival》→ ebten → AREA35《TINY METAL 2》→ SEGA《STRANGER THAN HEAVEN》→ AGM，20:30 预告「ファミ通 40 周年祭」" },
      { company: "Netmarble", hall: "—", items: "《Shangri-La Frontier: The Seven Colossi》首次公开试玩（单手操作＋角色切换连击，9/20 谈活由 内田雄馬・日高里菜・寺崎香 现场试玩）、《Solo Leveling: KARMA》（9/18 起 cosplay show＋主播对战，9/20 计时赛）、《Pearl in Blue》首个试玩 build 与世界观体验展位；展位规模由 56 扩至 63" },
      { company: "東映ゲームス（TOEI GAMES）", hall: "—", items: "東映が 2026-04-21 に設立した自社ゲームブランドとして TGS に初出展。展台以各作世界观为主题，提供『HINO』『KILLA』『DEBUG NEPHEMEE』三作的「TOKYO GAME SHOW 特别试玩版」；现场另设東映ゲームス 特制夹娃娃机，中奖者可获 TGS2026 限定原创马克杯（每日数量限定、发完即止）。除现场工作人员外，各作负责人也尽量到场与玩家交流。品牌代表另参与 TGS 论坛「異業種からの挑戦～サンリオ・PARCO・東映が語るゲーム発行事業の狙い」。三作均为 PC（Steam）发行、不改编既有影视／动画 IP，而是与国内外创作者及工作室合作的全新原创企划" },
      { company: "サンリオゲームス（Sanrio Games）", hall: "一般展区／家庭游戏区（Family Game Park）", items: "自社ゲームブランド「Sanrio Games」として TGS に初出展。一般展区与家庭游戏区（Family Game Park）双区出展，展出《Hello Kitty パーティランド》（2026-10-29 发售，发售前试玩可体验换装与贴纸册等正式版内容）、《Sanrio Kawaii Me Live!》（2027 年スマホ向け舞蹈节奏＋换装游戏，可试玩）、《FRAGARIAMEMORIES Color of Wishes》（骑士道企划的首款手游，展台以整面墙首次公开骑士与 Lord 的游戏用插画，9/19 舞台由梶原岳人・武内駿輔公开最新情报）。试玩者赠 Hello Kitty／シナモロール／ポムポムプリン 的 TGS2026 限定设计遮阳帽。另：Sanrio 角色被 CESA 指定为本届 Family Game Park 官方大使。" }
    ]
  },

  /* ---------------------------------------------------------
   * E. 更新履歴（直近 2 回の観測のみ）
   * ------------------------------------------------------- */  digest: {
    headline: "11-30 夜の部：増分区間（11-30 09:20〜19:00）に国内スマホの新作発表・配信開始はゼロ。『シノビNEXUS』がストア審査未完で配信延期を公式告知、バンダイナムコ『ウルモバ』は一部地域でソフトローンチ開始。期待榜は 11-29 号に更新。",
    history: [
      {
        at: "2026-11-30 19:00",
        scene: "定時巡検（11-30 夜の部・実実行 19:00）",
        items: [
          "【結論】増分区間＝11-30 09:20（前回コミット 890125b の実実行時刻）〜19:00。この区間に国内スマホの新作タイトル発表・事前登録開始・配信開始はゼロ。条目は 273 のまま（新規 0／更新 2）。",
          "【更新・スマホ】『シノビNEXUS –閃乱カグラ–』＝11-29 に運営チームが公式 X で、ストア審査が完了していないためサービス開始を延期すると告知したと 4Gamer が報道。新たな開始日時は審査通過後に発表、延期に伴うお詫び配布も検討中。11-30 の進捗報告も審査待ちのままで、次回報告は 12-01 11:00 頃。前場まで「情報が割れている」としていた状態は公式の延期告知で解消したため、release と caution を差し替えた。",
          "【更新・スマホ】バンダイナムコ『僕のヒーローアカデミア ULTRA RUMBLE モバイル』＝11 月下旬からタイ・米国・カナダなど一部地域でソフトローンチ（先行配信）を開始し、対象地域では事前ダウンロードが可能になった。日本は未配信で事前登録は継続中。ソフトローンチの開始日は運営の一次告知で特定できず、日付を断定せず「11 月下旬」と記載した。11-09 の発表以降この動きがどの場次でも拾われていなかったため、本場で補完した。",
          "【見送り・紅線／資本境界】中国資本の新作スマホ、中国系パブリッシャーが関与する移植作、台湾・香港法人発行の案件、韓国資本の新作はいずれも対象外（社名・作品名とも不記載）。",
          "【見送り・稼働中／他機種】稼働中タイトルのイベント・ガチャ・シーズン更新、および家庭用・PC タイトルの更新情報は、いずれも条目を動かさない。",
          "【漏収核查】呪術廻戦・ブルーロック・僕のヒーローアカデミア・鬼滅の刃・ポケモンの 5 IP を日英中で照合 → 日方主導の未収録スマホ新作はゼロ。ただし『ウルモバ』のソフトローンチは上記のとおり補完した。",
          "【期待榜】ファミ通 11-29 号（投票期間 11-11〜11-17）を反映。1 位 Pokemon Winds / Waves 684 票、2 位 Persona 6（PS5）488 票、3 位 Dragon Quest Monsters: The Withered World（NS2）482 票。Metroid Ravenous が 8 位に初登場し、先週 9 位だった Monster Hunter Wilds は圏外へ。",
          "【会社地図】新規条目不成立で games の増減ゼロ。101 社（hq 80／branch 11／out 10、onMap 91・outsideTokyo 10・hqPlotted 101）の住所・座標・officeKind・hqLat/hqLng に変更なし。meta.asOf は既に 2026-11-30 のため map.js は無変更。geo-check は 111 件で要確認 0 件（exit 0）。",
          "【次場】12-01 コロプラ『ウィズジェネレーション』開服（予定）、『シノビNEXUS』の新開始日時発表、『ウルモバ』日本配信日の公式発表。"
        ]
      },

      {
        at: "2026-11-30 09:20",
        scene: "定時巡検（11-30 朝の部・実実行 09:20）",
        items: [
          "【結論】増分区間＝11-29 19:00（前回コミット cee7f4f の実実行時刻）〜11-30 09:20。この区間に国内スマホの新作タイトル発表・事前登録開始・配信開始はゼロ。条目は漏収補完で 269 → 273（新規 4／更新 1）。",
          "【新規・スマホ 4 本／漏収補完】株式会社ウォーカー（東京都文京区、2015 年設立のシステム開発会社）が 2026-10 に立ち上げたゲームブランド「MukashiGames（昔ゲームス）」の 4 本を収録。①『借金魔王のダンジョン経営』＝10-10 配信開始、魔王が勇者訓練場としてダンジョンを経営し入場料で 1 億ゴールドの借金を返すドット絵経営シム。11-17 に App Store、11-19 に Google Play で英・簡繁中・韓の多言語版。②『見習い錬金術師の雑貨店』＝11-06 配信、仕入れ・錬成・販売のループで 30 万グランの借金を返す港町の商店経営。③『鬼の脳トレ』＝11-16 配信、1 つ前の問題に答える鬼計算と光った位置を覚える鬼ブロックの 2 種、3 分で全国ランキング。④『まるまれ！ダンゴロ』＝11-19 配信、端末を傾けて団子虫を転がす庭アクションで 6 エリア 53 ステージ・6 ボス。いずれも事前登録を経ない直接配信で、11-21 のブランド立ち上げ PR と 11-30 の AppBank 記事で初めて表に出たため、これまでの照合から漏れていた。",
          "【更新・スマホ】『シノビNEXUS –閃乱カグラ–』＝予定配信日 11-29 を過ぎた 11-30 09:20 時点でも、公式サイトのトップ表記は「事前登録受付中」のままで、サービス開始を伝える一次告知を確認できていない。国内の一次源（公式サイト・4Gamer・ファミ通・AppBank）に開服記事はなく、配信開始の断定は引き続き不可。release を「配信予定日／11-30 朝時点でも開始の一次告知なし」に更新し、status は「事前登録受付中」のまま据え置く。",
          "【見送り・稼働中／海外版】『マブラヴ』C109 特設サイト（aNCHOR）、『王の勅命』S5 シーズン、『ウマ娘』系を含む稼働中タイトルのイベント・ガチャ・シーズン更新、および『Azur Promilia』の韓国サービス等の海外版は、いずれも条目を動かさない。",
          "【見送り・その他】PR TIMES で 11-20〜11-26 に配信開始が告知された国内スマホのうち、『ガンズタワー』（WeMade Japan＝韓国資本）、香港法人発行の SNK ライセンス作・台湾向け CBT 案件は資本の帰属により対象外（社名・作品名とも不記載）。",
          "【漏収核查】呪術廻戦・鬼滅の刃・ブルーロック・ホロライブ・ポケモンの 5 IP を日英両表記で照合 → 日方主導の未収録スマホ新作はゼロ（稼働中タイトルのイベント、または資本境界の案件のみ）。加えて PR TIMES の「スマホゲーム」タグを 11-20 以降さかのぼり、MukashiGames 4 本の漏収を検出・補収した。",
          "【期待榜】ファミ通期待榜は Nintendo Everything の最新記事が 11-22 号（投票期間 11-05〜11-10）のままで、11-29 号のプラットフォーム別内訳が未掲載。mostWanted は asOf 2026-11-22 を据え置き、次場で 11-29 号の一次確認を行う。",
          "【会社地図】新規に株式会社ウォーカー（東京都文京区湯島3-14-8 加田湯島ビル 5F）を extra へ追加したことに伴い、地図も 100 → 101 社に更新（hq 80／branch 11／out 10、onMap 91・outsideTokyo 10・hqPlotted 101）。座標は国土地理院 住所検索 API で取得（35.705132／139.76973、「東京都文京区湯島三丁目１４番８号」を目視確認）。既存 100 社の住所・座標・officeKind・hqLat/hqLng に変更なし。",
          "【次場】12-01 コロプラ『ウィズジェネレーション』開服、『シノビNEXUS』開服の一次告知、ファミ通 11-29 号のプラットフォーム別内訳。"
        ]
      }
    ]
  },
};
