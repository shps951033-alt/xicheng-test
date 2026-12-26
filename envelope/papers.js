/* ══════════════════════════════════════════════════════════════════════
   美術紙選單（紅包袋全客製用）
   建立 2026-11-18｜老闆：「紙材直接用我們現有放在名片上的紙材選單套用進來」
   ★ 2026-12-07 重新同步（老闆：「紙材的選擇 有更新過 改一下」）：
     名片工具 12-04 併入鑫天力紙業 76 款，每筆也多了 v（廠商）／t（說明）／d／f 欄位。
     387 款 → 463 款（七家紙廠）。下拉改成**依廠商分組**，跟名片工具一致。
     ⚠️ 名片工具第一筆「自備紙張」（紙料 0 元）**沒有**搬過來 —— 紅包袋自備是另一個模式
        （byoMode，連蓋型尺寸都不問），混進紙單會變成「紙錢 0 元照算工資」。再同步時一樣要濾掉。
   ★ 2026-12-14 再同步（老闆：「全客製紅包袋那邊 怎麼還沒更新」）：名片工具 12-14 併入承德紙業 48 款
     → 463 款 → 511 款（八家紙廠，承德排最後）。SHEET_BY_PERBIG 補 168（88×119，承德牛皮厚卡）。
   ★ 2026-12-26 再同步：名片工具併入亮明紙品 82 款 → 593 款（九家紙廠，亮明排最後）。perBig 都在既有表內，不用補。
     ⚠️ 名片工具每次加紙廠，這份要跟著重同步（同步法：整段 ART_PAPERS 複製過來、去掉第一筆自備紙張；
        新的 perBig 值要補進 SHEET_BY_PERBIG，否則那個克數會被濾掉）。

   ★ 這份是從名片報價工具整包搬過來的，**不要在這裡改數字**。
     正本＝營運部\喜成名片報價工具-原始碼-20260624.html 的 ART_PAPERS
     （那份又是從 營運部\紙張牌價-*.md 七家紙廠牌價生成）
     牌價有更新 → 先更新名片工具，再把那段整段複製回這裡，兩邊才不會各走各的。
     同步腳本寫法見 紅包袋春聯\說明.txt（2026-12-07 那段）。

   欄位：name 紙名／v 廠商（下拉分組用）／grp 紙類／grades[] 各克數
         g      克數
         price  整張大紙牌價（未稅，取該克數最高色號價）
         perBig 每張大紙可落幾張**名片**（＝ ⌊長÷96mm⌋ × ⌊寬÷60mm⌋）
                ⚠️ 紅包袋不是用這個數字算，見下面 SHEET_BY_PERBIG。
   ══════════════════════════════════════════════════════════════════════ */
var ART_PAPERS = [
  { v:"聯美紙業", name:"德國馬諦斯", t:"德國 Gmund 色紙，紙漿染色、霧面細緻，色彩飽滿", d:1, f:"", grades:[     // 聯美 Gmund Colors Matt，70×100cm→110落版；2026-11-12 改官網價（舊 300g 155）
    {g:"100g",price:35,perBig:110},{g:"120g",price:45,perBig:110},{g:"200g",price:70,perBig:110},{g:"240g",price:90,perBig:110},{g:"300g",price:105,perBig:110}
  ]},
  { v:"峻揚紙業", name:"日本普立紙", t:"日本進口細緻美術紙，紙感柔和", d:1, f:"", grades:[     // 峻揚，43"×31"→143落版
    {g:"233g",price:250,perBig:143},{g:"349g",price:360,perBig:143}
  ]},
  { v:"峻揚紙業", name:"法國爵士紙", t:"法國爵士紙，表面有細密的直條壓紋", d:2, f:"", grades:[     // 峻揚，70×100cm→110落版（規範公式⌊長÷96⌋×⌊寬÷60⌋）
    {g:"130g",price:80,perBig:110},{g:"170g",price:115,perBig:110},{g:"260g",price:170,perBig:110}
  ]},
  { v:"峻揚紙業", name:"森紋紙亮面", t:"森紋紙亮面，帶珠光亮澤與細紋", d:2, f:"M", grades:[     // 峻揚，43"×31"→143落版
    {g:"110g",price:55,perBig:143},{g:"280g",price:155,perBig:143}
  ]},
  { v:"峻揚紙業", name:"森紋紙霧面", t:"森紋紙霧面，霧面細紋、低調質感", d:2, f:"", grades:[     // 峻揚，43"×31"→143落版
    {g:"110g",price:55,perBig:143},{g:"280g",price:140,perBig:143}
  ]},
  { v:"峻揚紙業", name:"晶漾紙", t:"雙面珠光，帶細緻光澤", d:0, f:"M", grades:[     // 峻揚，31"×43"→143落版（取雙面欄）
    {g:"120g",price:50,perBig:143},{g:"160g",price:60,perBig:143},{g:"200g",price:70,perBig:143},{g:"240g",price:80,perBig:143},{g:"285g",price:100,perBig:143}
  ]},
  { v:"峻揚紙業", name:"奇幻紙", t:"奇幻紙，珠光變色效果", d:1, f:"M", grades:[     // 峻揚，31"×43"→143落版
    {g:"100g",price:46,perBig:143},{g:"120g",price:62,perBig:143},{g:"170g",price:68,perBig:143},{g:"280g",price:100,perBig:143}
  ]},
  { v:"峻揚紙業", name:"日本再生源綠能卡（灰）", t:"日本再生灰卡，紙板質樸、硬挺", d:1, f:"", grades:[     // 峻揚，雙面灰，64×94cm→90落版
    {g:"310g",price:28,perBig:90},{g:"350g",price:31,perBig:90},{g:"400g",price:36,perBig:90},{g:"450g",price:40,perBig:90},{g:"500g",price:45,perBig:90},{g:"550g",price:50,perBig:90}
  ]},
  { v:"長瑩國際", name:"黑武士", t:"黑色紙漿染色的純黑紙，表面平滑", d:0, f:"", grades:[     // 長盈，31"×43"→143落版；2026-11-12 改官網價（舊 40/60/70/100）
    {g:"120g",price:20,perBig:143},{g:"200g",price:35,perBig:143},{g:"240g",price:40,perBig:143},{g:"360g",price:60,perBig:143}
  ]},
  { v:"長瑩國際", name:"美國皮革紙", t:"仿牛仔布/皮革標籤紙，壓紋明顯、耐磨", d:3, f:"", grades:[  // 長盈 NEENAH Jeans Label，303.4g；27"×39"→112落版、31"×43"→143落版
    {g:"303.4g（27×39）",price:185,perBig:112},{g:"303.4g（31×43）",price:220,perBig:143}
  ]},
  { v:"長瑩國際", name:"日本雅子", t:"日本雅子，柔和象牙色、細緻手感", d:1, f:"", grades:[       // 長盈，43"×31"→143落版
    {g:"105g",price:58,perBig:143},{g:"140g",price:76,perBig:143},{g:"244g",price:148,perBig:143}
  ]},
  { v:"長瑩國際", name:"英國史密斯", t:"英國 G.F Smith 色紙，霧面平滑、色彩飽和", d:1, f:"", grades:[  // 長盈，25"×38"→96落版
    {g:"135g",price:50,perBig:96},{g:"270g",price:95,perBig:96},{g:"350g",price:130,perBig:96}
  ]},
  { v:"長瑩國際", name:"英國新百代", t:"英國新百代，經典條紋（直紋）或細布紋質感", d:2, f:"", grades:[     // 長盈，27"×39"→112落版
    {g:"120g",price:55,perBig:112},{g:"250g",price:120,perBig:112},{g:"300g",price:140,perBig:112},{g:"450g",price:210,perBig:112}
  ]},
  { v:"峻揚紙業", name:"日本啤酒紙", t:"日本啤酒紙，吸水性佳、表面有纖維毛感", d:2, f:"", grades:[     // 峻揚，64×90cm→90落版（白款）
    {g:"120g",price:30,perBig:90},{g:"190g",price:48,perBig:90},{g:"285g",price:72,perBig:90},{g:"480g",price:120,perBig:90},{g:"570g",price:140,perBig:90}
  ]},
  { v:"峻揚紙業", name:"晶鑽紙", t:"晶鑽紙，閃亮珠光面", d:0, f:"M", grades:[     // 峻揚，43"×31"→143落版
    {g:"120g",price:40,perBig:143},{g:"160g",price:60,perBig:143},{g:"240g",price:90,perBig:143}
  ]},
  { v:"濬宇紙業", name:"一般象牙卡", t:"象牙卡，白淨平滑、最常用的基本款", d:0, f:"", grades:[     // 濬宇象牙大師，31"×43"→143落版
    {g:"120g",price:16,perBig:143},{g:"150g",price:20,perBig:143},{g:"180g",price:24,perBig:143},{g:"210g",price:27,perBig:143},{g:"250g",price:36,perBig:143},{g:"300g",price:43,perBig:143},{g:"350g",price:50,perBig:143},{g:"400g",price:56,perBig:143},{g:"450g",price:62,perBig:143}
  ]},
  { v:"濬宇紙業", name:"一般黑卡", t:"黑卡，全黑平滑", d:0, f:"", grades:[       // 濬宇永續環保黑卡，31"×43"→143落版
    {g:"110g",price:16,perBig:143},{g:"180g",price:26,perBig:143},{g:"250g",price:36,perBig:143},{g:"350g",price:50,perBig:143},{g:"400g",price:57,perBig:143},{g:"500g",price:70,perBig:143}
  ]},
  // ===== 紙廠官網牌價（2026-11-12 全抓：恆成／長瑩／大亞／聯美＋峻揚（官網無價，取 Vault 紙樣冊牌價）；每克數取最高色號價、令價÷500、含稅÷1.05、自動選每張名片最省大紙）=====
  // 正本：營運部/紙張牌價-恆成紙業.md、紙張牌價-長盈紙業.md、紙張牌價-大亞紙業.md、紙張牌價-聯美紙業.md、紙張牌價-峻揚紙業.md；grp＝下拉選單分組
  { v:"恆成紙業", grp:"美術紙", name:"黎石紙", t:"自然纖維肌理、溫潤厚實，大地色系", d:1, f:"", grades:[ // 恆成
    {g:"120g",price:25,perBig:120},{g:"180g",price:37,perBig:120},{g:"250g",price:50,perBig:120}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"羅紗紙", t:"羊毛般柔細觸感，含棉，色彩飽和", d:1, f:"", grades:[ // 恆成
    {g:"81g",price:33,perBig:143},{g:"116g",price:47,perBig:143},{g:"151g",price:62,perBig:143},{g:"198g",price:81,perBig:143},{g:"244g",price:100,perBig:143},{g:"320g",price:131,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"蒝織超白", t:"日式土壁壓紋，單面輕塗、印刷色彩清楚", d:2, f:"C", grades:[ // 恆成
    {g:"116g",price:42,perBig:143},{g:"151g",price:54,perBig:143},{g:"198g",price:70,perBig:143},{g:"244g",price:86,perBig:143},{g:"291g",price:102,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"蒝織色紙", t:"日式土壁壓紋，日本傳統色、無塗佈", d:2, f:"", grades:[ // 恆成
    {g:"116g",price:60,perBig:143},{g:"198g",price:100,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"格蒙德裱紙", t:"單面壓紋（萊妮/畫布/髮絲紋），裱貼用薄紙", d:2, f:"", grades:[ // 恆成
    {g:"120g",price:70,perBig:143},{g:"130g",price:100,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"晨紙", t:"細微粗糙手感，紙漿染色、低調優雅", d:1, f:"", grades:[ // 恆成
    {g:"90g",price:21,perBig:143},{g:"115g",price:29,perBig:143},{g:"225g",price:56,perBig:143},{g:"350g",price:86,perBig:143},{g:"425g",price:100,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"麗革紙", t:"不規則皮革壓紋，柔韌耐折", d:3, f:"", grades:[ // 恆成
    {g:"116g",price:50,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"勒斯緹", t:"自然水彩毯紋，古典人文風", d:3, f:"", grades:[ // 恆成
    {g:"140g",price:28,perBig:143},{g:"200g",price:40,perBig:143},{g:"240g",price:48,perBig:143},{g:"280g",price:56,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"水彩紙 Cottage", t:"水彩紙，粗糙水彩紋理", d:3, f:"", grades:[ // 恆成
    {g:"160g",price:39,perBig:143},{g:"220g",price:54,perBig:143},{g:"320g",price:80,perBig:143}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"絲紋白紙", t:"義大利絲紋紙，絲質條紋壓紋（白）", d:2, f:"", grades:[ // 恆成
    {g:"120g",price:24,perBig:143},{g:"160g",price:31,perBig:143},{g:"240g",price:52,perBig:120},{g:"300g",price:62,perBig:120},{g:"350g",price:75,perBig:120}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"絲紋色紙", t:"義大利絲紋紙，絲質條紋壓紋（色）", d:2, f:"", grades:[ // 恆成
    {g:"90g",price:28,perBig:143},{g:"100g",price:31,perBig:143},{g:"160g",price:40,perBig:143},{g:"215g",price:45,perBig:120},{g:"280g",price:76,perBig:120}
  ]},
  { v:"恆成紙業", grp:"美術紙", name:"慕里洛", t:"慕里洛，粗獷毛氈紋、厚實", d:2, f:"", grades:[ // 恆成
    {g:"190g",price:58,perBig:110},{g:"260g",price:79,perBig:110},{g:"360g",price:85,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"新歐林紙", t:"細緻毛面美術紙，柔和手感", d:1, f:"", grades:[ // 長瑩
    {g:"120g",price:27,perBig:120},{g:"150g",price:34,perBig:120},{g:"300g",price:86,perBig:120}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"煉金紙", t:"煉金紙，金屬光澤面", d:1, f:"M", grades:[ // 長瑩
    {g:"120g",price:90,perBig:110},{g:"300g",price:215,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"沐蘭紙", t:"沐蘭紙，細緻柔滑的霧面", d:1, f:"", grades:[ // 長瑩
    {g:"80g",price:160,perBig:110},{g:"100g",price:65,perBig:110},{g:"120g",price:100,perBig:110},{g:"135g",price:85,perBig:110},{g:"200g",price:125,perBig:110},{g:"300g",price:255,perBig:110},{g:"350g",price:320,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"WILD", t:"WILD，粗獷自然纖維、表面凹凸明顯", d:3, f:"", grades:[ // 長瑩
    {g:"150g",price:75,perBig:120},{g:"300g",price:150,perBig:120},{g:"450g",price:225,perBig:120},{g:"850g",price:425,perBig:120}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"天鵝絨紙", t:"天鵝絨紙，絨面柔細觸感", d:0, f:"", grades:[ // 長瑩
    {g:"120g",price:80,perBig:120},{g:"250g",price:165,perBig:120},{g:"360g",price:235,perBig:120}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"冰雪紙", t:"冰雪紙，霧白細緻質感", d:1, f:"", grades:[ // 長瑩
    {g:"115g",price:80,perBig:110},{g:"235g",price:160,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"妮芙紙", t:"妮芙紙，柔細滑順手感", d:1, f:"", grades:[ // 長瑩
    {g:"90g",price:40,perBig:110},{g:"230g",price:100,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"卡芙紙（牛皮）", t:"牛皮色紙，自然纖維質感", d:1, f:"", grades:[ // 長瑩
    {g:"100g",price:50,perBig:180}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"魁特紙", t:"魁特紙，細緻毛面", d:1, f:"", grades:[ // 長瑩
    {g:"188g",price:95,perBig:143},{g:"227g",price:115,perBig:143}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"炫光紙", t:"炫光紙，金屬珠光面", d:1, f:"M", grades:[ // 長瑩
    {g:"120g",price:100,perBig:143},{g:"250g",price:200,perBig:143},{g:"300g",price:130,perBig:90}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"閃蝶紙", t:"閃蝶紙，雙色珠光變色", d:1, f:"M", grades:[ // 長瑩
    {g:"120g",price:60,perBig:110},{g:"240g",price:105,perBig:110},{g:"250g",price:105,perBig:90}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"儷影彩描紙", t:"彩色描圖紙，半透明", d:0, f:"T", grades:[ // 長瑩
    {g:"200g",price:145,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"皮草紙", t:"皮草紙，仿毛皮壓紋、紋路深", d:3, f:"", grades:[ // 長瑩
    {g:"120g",price:115,perBig:110},{g:"300g",price:290,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"SKIN", t:"SKIN，仿肌膚/皮紋壓紋", d:2, f:"", grades:[ // 長瑩
    {g:"135g",price:120,perBig:110},{g:"270g",price:240,perBig:110},{g:"380g",price:270,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"COSMIC", t:"COSMIC，星點閃光效果", d:1, f:"M", grades:[ // 長瑩
    {g:"360g",price:270,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"MATTER", t:"MATTER，礦物顆粒感霧面", d:1, f:"", grades:[ // 長瑩
    {g:"125g",price:65,perBig:110},{g:"135g",price:70,perBig:110},{g:"270g",price:135,perBig:110},{g:"380g",price:190,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"麗斯毯紋紙", t:"毯紋壓紋（毛氈紋）", d:3, f:"", grades:[ // 長瑩
    {g:"100g",price:32,perBig:110},{g:"120g",price:38,perBig:110},{g:"170g",price:58,perBig:110},{g:"250g",price:85,perBig:110},{g:"320g",price:110,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"麗斯格紋紙", t:"格紋壓紋", d:2, f:"", grades:[ // 長瑩
    {g:"120g",price:45,perBig:110},{g:"170g",price:70,perBig:110},{g:"250g",price:125,perBig:143},{g:"350g",price:140,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"新波光紙", t:"新波光紙，珠光波光效果", d:1, f:"M", grades:[ // 長瑩
    {g:"130g",price:65,perBig:110},{g:"260g",price:130,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"圓融紙", t:"圓融紙，細緻滑順", d:1, f:"", grades:[ // 長瑩
    {g:"120g",price:31,perBig:110},{g:"170g",price:44,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"人文紙", t:"人文紙，自然手感", d:1, f:"", grades:[ // 長瑩
    {g:"170g",price:44,perBig:110},{g:"250g",price:65,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"心光紙", t:"心光紙，柔和珠光", d:1, f:"M", grades:[ // 長瑩
    {g:"120g",price:31,perBig:110},{g:"170g",price:44,perBig:110},{g:"250g",price:65,perBig:110},{g:"350g",price:91,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"雲斯紙", t:"雲斯紙，細緻纖維紋理", d:1, f:"", grades:[ // 長瑩
    {g:"120g",price:30,perBig:110},{g:"170g",price:43,perBig:110},{g:"270g",price:70,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"條紋剛古紙", t:"條紋剛古紙，經典直條紋", d:2, f:"", grades:[ // 長瑩
    {g:"90g",price:15,perBig:42},{g:"100g",price:16,perBig:42},{g:"120g",price:50,perBig:110},{g:"160g",price:68,perBig:110},{g:"220g",price:95,perBig:110},{g:"300g",price:130,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"純棉剛古紙", t:"純棉剛古紙，棉質柔細手感", d:1, f:"", grades:[ // 長瑩
    {g:"160g",price:65,perBig:110},{g:"300g",price:130,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"滑面剛古紙", t:"滑面剛古紙，平滑細緻", d:0, f:"", grades:[ // 長瑩
    {g:"90g",price:15,perBig:42},{g:"100g",price:17,perBig:42},{g:"160g",price:72,perBig:110},{g:"220g",price:105,perBig:110},{g:"300g",price:140,perBig:110},{g:"400g",price:185,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"超滑面剛古紙", t:"超滑面剛古紙，非常平滑", d:0, f:"", grades:[ // 長瑩
    {g:"100g",price:18,perBig:42},{g:"120g",price:55,perBig:110},{g:"160g",price:75,perBig:110},{g:"250g",price:120,perBig:110},{g:"320g",price:155,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"影舞剛古紙", t:"影舞剛古紙，珠光細紋", d:1, f:"M", grades:[ // 長瑩
    {g:"120g",price:90,perBig:110},{g:"250g",price:190,perBig:110}
  ]},
  { v:"長瑩國際", grp:"美術紙", name:"黑太子", t:"黑太子，深黑平滑", d:0, f:"", grades:[ // 長瑩
    {g:"100g",price:90,perBig:110}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"德國純棉卡", t:"德國純棉卡，100% 棉、厚實鬆軟、表面有棉絨感", d:2, f:"", grades:[ // 峻揚
    {g:"110g",price:130,perBig:110},{g:"300g",price:350,perBig:110},{g:"310g",price:400,perBig:110},{g:"450g",price:500,perBig:110},{g:"600g",price:700,perBig:110},{g:"610g",price:800,perBig:110},{g:"900g",price:1000,perBig:110}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"義大利紗蘿紙", t:"義大利紗蘿紙，細布紋壓紋", d:2, f:"", grades:[ // 峻揚
    {g:"100g",price:48,perBig:110},{g:"140g",price:85,perBig:110},{g:"200g",price:96,perBig:110},{g:"240g",price:115,perBig:110},{g:"250g",price:100,perBig:110},{g:"300g",price:145,perBig:110}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"日本水蜜桃紙", t:"日本水蜜桃紙，桃皮絨般柔細觸感", d:1, f:"", grades:[ // 峻揚
    {g:"99g",price:70,perBig:143},{g:"100g",price:80,perBig:143},{g:"122g",price:100,perBig:143},{g:"157g",price:95,perBig:143},{g:"204g",price:110,perBig:143},{g:"250g",price:135,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"麻纖紙", t:"麻纖紙，可見麻纖維紋理", d:2, f:"", grades:[ // 峻揚
    {g:"112g",price:55,perBig:143},{g:"253g",price:125,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"麻烙紙", t:"麻烙紙，麻紋壓紋", d:2, f:"", grades:[ // 峻揚
    {g:"112g",price:55,perBig:143},{g:"192g",price:95,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"雪烙紙", t:"雪烙紙，壓紋美術紙", d:2, f:"", grades:[ // 峻揚
    {g:"90g",price:80,perBig:143},{g:"120g",price:120,perBig:143},{g:"150g",price:165,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"素紙", t:"素紙，素雅細緻、自然手感", d:1, f:"", grades:[ // 峻揚
    {g:"100g",price:45,perBig:143},{g:"220g",price:99,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"Super晶旋紙", t:"Super 晶旋紙，閃亮珠光", d:1, f:"M", grades:[ // 峻揚
    {g:"100g",price:34,perBig:143},{g:"150g",price:50,perBig:143},{g:"220g",price:70,perBig:143},{g:"260g",price:88,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"雲絲紙", t:"雲絲紙，可見纖維絲紋", d:2, f:"", grades:[ // 峻揚
    {g:"135g",price:75,perBig:143},{g:"220g",price:120,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"森巴紙", t:"森巴紙，壓紋美術紙", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:100,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"森波紙", t:"森波紙，波紋壓紋", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:60,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"棉緊紙", t:"棉緊紙，含棉、細緻緊實", d:1, f:"", grades:[ // 峻揚
    {g:"100g",price:32,perBig:143},{g:"105g",price:45,perBig:143},{g:"150g",price:48,perBig:143},{g:"200g",price:64,perBig:143},{g:"300g",price:96,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"日本古月紙", t:"日本古月紙，仿手工紙纖維紋", d:2, f:"", grades:[ // 峻揚
    {g:"105g",price:65,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"毯紋紙", t:"毯紋紙，毛氈毯紋、紋路深", d:3, f:"", grades:[ // 峻揚
    {g:"100g",price:80,perBig:110}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"美國雅通紙", t:"美國雅通紙，細緻霧面", d:1, f:"", grades:[ // 峻揚
    {g:"270g",price:50,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"綢紋紙", t:"綢紋紙，綢緞般細條紋", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:70,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"日本再生金莎紙", t:"日本再生金莎紙，金屬光澤", d:1, f:"M", grades:[ // 峻揚
    {g:"93g",price:100,perBig:143},{g:"128g",price:130,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"星幻紙", t:"星幻紙，星光珠光", d:1, f:"M", grades:[ // 峻揚
    {g:"120g",price:40,perBig:143},{g:"180g",price:60,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"炫采紙", t:"炫采紙，珠光炫彩", d:1, f:"M", grades:[ // 峻揚
    {g:"225g",price:73,perBig:143},{g:"250g",price:83,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"義大利絲紋紙", t:"義大利絲紋紙，絲質條紋壓紋", d:2, f:"", grades:[ // 峻揚
    {g:"90g",price:45,perBig:143},{g:"100g",price:45,perBig:143},{g:"160g",price:68,perBig:143},{g:"200g",price:90,perBig:143},{g:"215g",price:100,perBig:143},{g:"240g",price:66,perBig:120},{g:"280g",price:110,perBig:120},{g:"300g",price:110,perBig:143},{g:"350g",price:110,perBig:120}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"隕石黑卡", t:"隕石黑卡，黑色帶隕石斑紋", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:30,perBig:143},{g:"240g",price:60,perBig:143},{g:"345g",price:86,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"CP色萊妮", t:"萊妮紋（十字布紋）色紙", d:2, f:"", grades:[ // 峻揚
    {g:"90g",price:20,perBig:143},{g:"120g",price:30,perBig:143},{g:"180g",price:40,perBig:143},{g:"240g",price:60,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"牛津紙", t:"牛津紙，布紋質感", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:60,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"錦紋紙", t:"錦紋紙，細布紋壓紋", d:2, f:"", grades:[ // 峻揚
    {g:"140g",price:90,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"日本丹迪紙", t:"日本丹迪紙，細緻手感", d:1, f:"", grades:[ // 峻揚
    {g:"116g",price:50,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"優雅美闊", t:"優雅美闊，細緻霧面", d:1, f:"", grades:[ // 峻揚
    {g:"70g",price:55,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"日本風雲紙（平面）", t:"日本風雲紙平面款，纖維雲紋", d:1, f:"", grades:[ // 峻揚
    {g:"128g",price:35,perBig:143},{g:"157g",price:40,perBig:143},{g:"203g",price:50,perBig:143},{g:"250g",price:60,perBig:143},{g:"307g",price:90,perBig:143},{g:"352g",price:100,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"日本風雲紙（條紋／波紋）", t:"日本風雲紙條紋/波紋款，壓紋明顯", d:3, f:"", grades:[ // 峻揚
    {g:"128g",price:47,perBig:143},{g:"157g",price:58,perBig:143},{g:"203g",price:75,perBig:143},{g:"250g",price:92,perBig:143},{g:"307g",price:113,perBig:143},{g:"352g",price:130,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"義大利永采紙", t:"義大利永采紙，色彩飽和霧面", d:1, f:"", grades:[ // 峻揚
    {g:"120g",price:38,perBig:143},{g:"160g",price:50,perBig:143},{g:"200g",price:64,perBig:143},{g:"240g",price:77,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"極光彩紙", t:"極光彩紙，金屬亮面", d:0, f:"M", grades:[ // 峻揚
    {g:"300g",price:45,perBig:72},{g:"410g",price:60,perBig:72},{g:"550g",price:80,perBig:72}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"紅吱吱", t:"紅吱吱，鮮紅平滑色紙", d:0, f:"", grades:[ // 峻揚
    {g:"120g",price:24,perBig:143},{g:"190g",price:30,perBig:143},{g:"240g",price:38,perBig:143},{g:"300g",price:48,perBig:143},{g:"350g",price:60,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"瀟爛紙", t:"瀟爛紙，纖維紋理", d:2, f:"", grades:[ // 峻揚
    {g:"100g",price:45,perBig:143},{g:"200g",price:90,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"醇萃紙 #02香草拿鐵・#03", t:"醇萃紙，自然柔和色調、細緻手感", d:1, f:"", grades:[ // 峻揚
    {g:"100g",price:35,perBig:143},{g:"200g",price:70,perBig:143},{g:"300g",price:105,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"醇萃紙 #04～#11", t:"醇萃紙，自然柔和色調、細緻手感", d:1, f:"", grades:[ // 峻揚
    {g:"100g",price:45,perBig:143},{g:"200g",price:90,perBig:143},{g:"300g",price:135,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"凝石紙", t:"凝石紙，石紋顆粒質感", d:2, f:"", grades:[ // 峻揚
    {g:"133g",price:85,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"尿布紙", t:"尿布紙，鬆軟吸水、表面有絨感", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:56,perBig:143},{g:"200g",price:95,perBig:143},{g:"300g",price:140,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"珍珠紙 Metallic", t:"珍珠紙，珍珠金屬光澤", d:0, f:"M", grades:[ // 峻揚
    {g:"124g",price:35,perBig:143},{g:"186g",price:48,perBig:143},{g:"246g",price:62,perBig:143},{g:"316g",price:80,perBig:143},{g:"370g",price:95,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"黑嚕嚕", t:"黑嚕嚕，純黑平滑", d:0, f:"", grades:[ // 峻揚
    {g:"90g",price:19,perBig:143},{g:"120g",price:24,perBig:143},{g:"150g",price:30,perBig:143},{g:"200g",price:40,perBig:143},{g:"250g",price:50,perBig:143},{g:"300g",price:60,perBig:143},{g:"350g",price:70,perBig:143},{g:"400g",price:80,perBig:143},{g:"480g",price:90,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"美術紙", name:"新隕石黑", t:"新隕石黑，黑色帶斑紋", d:2, f:"", grades:[ // 峻揚
    {g:"240g",price:60,perBig:143},{g:"360g",price:80,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"波恩斯", t:"波恩斯，細緻美術紙", d:1, f:"", grades:[ // 大亞
    {g:"105g",price:28,perBig:120},{g:"350g",price:85,perBig:120}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"芙蓉紙", t:"芙蓉紙，柔細手感", d:1, f:"", grades:[ // 大亞
    {g:"128g",price:11,perBig:90},{g:"157g",price:18,perBig:143},{g:"209g",price:26,perBig:143},{g:"256g",price:22,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"柔美紙", t:"柔美紙，柔滑霧面", d:1, f:"", grades:[ // 大亞
    {g:"128g",price:17,perBig:143},{g:"200g",price:25,perBig:143},{g:"232g",price:30,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"光采紙", t:"光采紙，珠光光澤", d:1, f:"M", grades:[ // 大亞
    {g:"200g",price:80,perBig:143},{g:"250g",price:100,perBig:143},{g:"300g",price:120,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"羊毛紙(25%羊毛)", t:"羊毛紙，含 25% 羊毛、柔軟手感", d:1, f:"", grades:[ // 大亞
    {g:"128g",price:88,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"奇光紙", t:"奇光紙，珠光效果", d:1, f:"M", grades:[ // 大亞
    {g:"145g",price:200,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"晶綺紙", t:"晶綺紙，閃亮珠光", d:1, f:"M", grades:[ // 大亞
    {g:"120g",price:50,perBig:143},{g:"200g",price:80,perBig:143},{g:"270g",price:120,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"日本書籍紙", t:"日本書籍紙，輕盈蓬鬆", d:1, f:"", grades:[ // 大亞
    {g:"55g",price:5.6,perBig:143},{g:"70g",price:7.1,perBig:143},{g:"95g",price:9.8,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"手感紙I", t:"手感紙，表面有手作質感紋理", d:2, f:"", grades:[ // 大亞
    {g:"0g",price:80,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"手感紙II", t:"手感紙，表面有手作質感紋理", d:2, f:"", grades:[ // 大亞
    {g:"0g",price:118,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"手感紙III", t:"手感紙，表面有手作質感紋理", d:2, f:"", grades:[ // 大亞
    {g:"0g",price:128,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"手感紙IV", t:"手感紙，表面有手作質感紋理", d:2, f:"", grades:[ // 大亞
    {g:"0g",price:70,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"手感紙Ⅴ", t:"手感紙，表面有手作質感紋理", d:2, f:"", grades:[ // 大亞
    {g:"0g",price:195,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"手感紙(復古色系)", t:"手感紙復古色系，手作質感紋理", d:2, f:"", grades:[ // 大亞
    {g:"0g",price:50,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"風之戀", t:"風之戀，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"81.4g",price:40,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"寶格麗", t:"寶格麗，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"105g",price:95,perBig:143},{g:"157g",price:145,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"藝術紙", t:"藝術紙，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"80g",price:7,perBig:143},{g:"90g",price:8,perBig:143},{g:"110g",price:9.8,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"慕尼黑", t:"慕尼黑，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"245g",price:120,perBig:143},{g:"290g",price:140,perBig:143},{g:"335g",price:165,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"水紋紙", t:"水紋紙，水波紋壓紋", d:2, f:"", grades:[ // 大亞
    {g:"90g",price:18,perBig:143},{g:"216g",price:43,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"萊妮紙", t:"萊妮紙，十字布紋", d:2, f:"", grades:[ // 大亞
    {g:"85g",price:14,perBig:143},{g:"90g",price:18,perBig:143},{g:"176g",price:36,perBig:143},{g:"216g",price:43,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"夏綠蒂", t:"夏綠蒂，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:22,perBig:90},{g:"160g",price:30,perBig:90},{g:"220g",price:60,perBig:143},{g:"320g",price:60,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"皇家美術", t:"皇家美術，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"186g",price:20,perBig:143},{g:"232g",price:25,perBig:143},{g:"256g",price:28,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"鬱金香", t:"鬱金香，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"90g",price:15,perBig:143},{g:"100g",price:17,perBig:143},{g:"130g",price:20,perBig:143},{g:"160g",price:24,perBig:143},{g:"190g",price:20,perBig:90},{g:"210g",price:22,perBig:90},{g:"240g",price:38,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"日本美術紙 (60色）", t:"日本美術紙 60 色，平滑色紙", d:0, f:"", grades:[ // 大亞
    {g:"122g",price:45,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"京都元素-116g", t:"京都元素，和風纖維紋", d:2, f:"", grades:[ // 大亞
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"京都元素", t:"京都元素，和風纖維紋", d:2, f:"", grades:[ // 大亞
    {g:"151g",price:75,perBig:143},{g:"244g",price:110,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"京都美學-116g", t:"京都美學，和風纖維紋", d:2, f:"", grades:[ // 大亞
    {g:"116g",price:75,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"京都美學", t:"京都美學，和風纖維紋", d:2, f:"", grades:[ // 大亞
    {g:"151g",price:75,perBig:143},{g:"198g",price:90,perBig:143},{g:"244g",price:110,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"彩虹色紙-60g", t:"彩虹色紙，平滑色紙（薄）", d:0, f:"", grades:[ // 大亞
    {g:"60g",price:7,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"彩虹色紙-90g", t:"彩虹色紙，平滑色紙", d:0, f:"", grades:[ // 大亞
    {g:"90g",price:9,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"彩虹色紙-125g", t:"彩虹色紙，平滑色紙", d:0, f:"", grades:[ // 大亞
    {g:"125g",price:12,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"彩虹色紙-155g", t:"彩虹色紙，平滑色紙", d:0, f:"", grades:[ // 大亞
    {g:"155g",price:15,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"彩虹色紙-205g", t:"彩虹色紙，平滑色紙", d:0, f:"", grades:[ // 大亞
    {g:"205g",price:20,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"螢火蟲-76g", t:"螢火蟲，珠光色紙（薄）", d:1, f:"M", grades:[ // 大亞
    {g:"76g",price:20,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"爵士紙", t:"爵士紙，細密直條紋", d:2, f:"", grades:[ // 大亞
    {g:"83g",price:6,perBig:90},{g:"92g",price:11,perBig:143},{g:"100g",price:12,perBig:143},{g:"115g",price:14,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"螢火蟲-90g", t:"螢火蟲，珠光色紙", d:1, f:"M", grades:[ // 大亞
    {g:"90g",price:24,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"螢火蟲-125g", t:"螢火蟲，珠光色紙", d:1, f:"M", grades:[ // 大亞
    {g:"125g",price:32,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"柏拉圖", t:"柏拉圖，細緻美術紙", d:1, f:"", grades:[ // 大亞
    {g:"55g",price:5.6,perBig:143},{g:"65g",price:4.4,perBig:90},{g:"70g",price:7.1,perBig:143},{g:"80g",price:8.2,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"天堂鳥", t:"天堂鳥，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"65g",price:4.4,perBig:90},{g:"75g",price:7.76,perBig:143},{g:"85g",price:8.8,perBig:143},{g:"95g",price:9.8,perBig:143},{g:"105g",price:7.4,perBig:90},{g:"130g",price:13.9,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"淺草紙", t:"淺草紙，和風纖維紋", d:2, f:"", grades:[ // 大亞
    {g:"105g",price:55,perBig:143},{g:"125g",price:65,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"棉花糖", t:"棉花糖，蓬鬆柔軟手感", d:1, f:"", grades:[ // 大亞
    {g:"120g",price:21,perBig:110}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"瑹工紙", t:"瑹工紙，手工紙紋理", d:2, f:"", grades:[ // 大亞
    {g:"83g",price:10,perBig:143},{g:"92g",price:11,perBig:143},{g:"100g",price:12,perBig:143},{g:"115g",price:14,perBig:143},{g:"140g",price:17,perBig:143}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"凡賽斯", t:"凡賽斯，壓紋美術紙", d:2, f:"", grades:[ // 大亞
    {g:"150g",price:30,perBig:120},{g:"320g",price:65,perBig:120}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"經典聖經", t:"經典聖經，薄而不透", d:1, f:"", grades:[ // 大亞
    {g:"60g",price:8,perBig:90}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"貢多拉 (紅絲絨/羅曼灰)", t:"貢多拉，絲絨般觸感", d:1, f:"", grades:[ // 大亞
    {g:"100g",price:85,perBig:110}
  ]},
  { v:"大亞紙業", grp:"美術紙", name:"皮革紙", t:"皮革紙，皮革壓紋、紋路深", d:3, f:"", grades:[ // 大亞
    {g:"116g",price:55,perBig:143}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"德國包皓斯紙", t:"德國包皓斯紙，壓紋美術紙", d:2, f:"", grades:[ // 聯美
    {g:"120g",price:40,perBig:120},{g:"130g",price:70,perBig:90},{g:"250g",price:79,perBig:120},{g:"300g",price:96,perBig:120},{g:"310g",price:130,perBig:90}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"德國高級皮紋紙", t:"德國高級皮紋紙，皮紋壓紋深", d:3, f:"", grades:[ // 聯美
    {g:"100g",price:65,perBig:110},{g:"110g",price:86,perBig:110},{g:"120g",price:64,perBig:110},{g:"130g",price:110,perBig:110},{g:"300g",price:162,perBig:110},{g:"310g",price:285,perBig:110}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"日本巴川紙", t:"日本巴川紙，細緻和風美術紙", d:1, f:"", grades:[ // 聯美
    {g:"52g",price:14,perBig:143},{g:"68g",price:18,perBig:143}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"德國彩艷紙", t:"德國彩艷紙，平滑鮮豔色紙", d:0, f:"", grades:[ // 聯美
    {g:"100g",price:14,perBig:143},{g:"135g",price:19,perBig:143},{g:"150g",price:21,perBig:143},{g:"170g",price:15,perBig:90}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"德國源彤紙", t:"德國源彤紙，細緻霧面", d:1, f:"", grades:[ // 聯美
    {g:"115g",price:12,perBig:90},{g:"135g",price:20,perBig:143},{g:"150g",price:22,perBig:143},{g:"170g",price:26,perBig:143},{g:"200g",price:31,perBig:143},{g:"250g",price:39,perBig:143},{g:"300g",price:47,perBig:143}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"韓國星艷紙", t:"韓國星艷紙，珠光閃亮", d:1, f:"M", grades:[ // 聯美
    {g:"100g",price:16,perBig:143},{g:"130g",price:19,perBig:143},{g:"160g",price:23,perBig:143},{g:"190g",price:28,perBig:143},{g:"210g",price:31,perBig:143},{g:"230g",price:35,perBig:143},{g:"260g",price:41,perBig:143}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"韓國奇艷紙象牙紋", t:"韓國奇艷紙象牙紋，象牙壓紋", d:2, f:"", grades:[ // 聯美
    {g:"90g",price:15,perBig:143},{g:"100g",price:17,perBig:143},{g:"130g",price:20,perBig:143},{g:"160g",price:24,perBig:143},{g:"190g",price:29,perBig:143},{g:"210g",price:32,perBig:143},{g:"240g",price:38,perBig:143},{g:"270g",price:43,perBig:143}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國高級橡木紙", t:"美國高級橡木紙，木紋壓紋", d:3, f:"", grades:[ // 聯美
    {g:"118g",price:28,perBig:100},{g:"270g",price:94,perBig:110}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國高級皇冠純棉紙", t:"美國高級皇冠純棉紙，100% 棉、厚實柔軟", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:90,perBig:100},{g:"297g",price:280,perBig:110},{g:"595g",price:280,perBig:48}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國高級酒標紙", t:"美國高級酒標紙，紋理質感", d:2, f:"", grades:[ // 聯美
    {g:"89g",price:40,perBig:20}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國啤酒紙", t:"美國啤酒紙，纖維毛感、吸水", d:2, f:"", grades:[ // 聯美
    {g:"189g",price:72,perBig:143},{g:"270g",price:90,perBig:110},{g:"427g",price:156,perBig:110}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國高級絲絨紙", t:"美國高級絲絨紙，絲絨觸感", d:0, f:"", grades:[ // 聯美
    {g:"300g",price:256,perBig:110}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國高級馬卡龍", t:"美國高級馬卡龍，平滑粉彩色", d:0, f:"", grades:[ // 聯美
    {g:"89g",price:24,perBig:81},{g:"176g",price:39,perBig:81}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"美國高級晶圓紙", t:"美國高級晶圓紙，金屬亮面", d:0, f:"M", grades:[ // 聯美
    {g:"118g",price:31,perBig:100},{g:"216g",price:64,perBig:110},{g:"270g",price:104,perBig:110},{g:"352g",price:116,perBig:110}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"德國清凝/杉形紙", t:"德國清凝/杉形紙，壓紋美術紙", d:2, f:"", grades:[ // 聯美
    {g:"110g",price:150,perBig:110},{g:"130g",price:130,perBig:110},{g:"250g",price:220,perBig:110},{g:"310g",price:275,perBig:110}
  ]},
  { v:"聯美紙業", grp:"美術紙", name:"德國大地之母", t:"德國大地之母，自然環保纖維", d:1, f:"", grades:[ // 聯美
    {g:"350g",price:200,perBig:110}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯象牙", t:"維納斯象牙，白色平滑道林", d:0, f:"", grades:[ // 恆成
    {g:"100g",price:12,perBig:143},{g:"120g",price:16,perBig:143},{g:"150g",price:20,perBig:143},{g:"180g",price:24,perBig:143},{g:"220g",price:30,perBig:143},{g:"270g",price:40,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯淺米象牙", t:"維納斯淺米象牙，米色平滑", d:0, f:"", grades:[ // 恆成
    {g:"100g",price:14,perBig:143},{g:"120g",price:18,perBig:143},{g:"150g",price:22,perBig:143},{g:"180g",price:27,perBig:143},{g:"220g",price:33,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯萊妮紙", t:"維納斯萊妮紙，十字布紋", d:2, f:"", grades:[ // 恆成
    {g:"100g",price:17,perBig:143},{g:"120g",price:22,perBig:143},{g:"150g",price:27,perBig:143},{g:"180g",price:31,perBig:143},{g:"220g",price:40,perBig:143},{g:"270g",price:48,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯細紋紙", t:"維納斯細紋紙，細緻紋路", d:1, f:"", grades:[ // 恆成
    {g:"100g",price:17,perBig:143},{g:"120g",price:22,perBig:143},{g:"150g",price:27,perBig:143},{g:"180g",price:31,perBig:143},{g:"220g",price:40,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯麗綺紙", t:"維納斯麗綺紙，壓紋", d:2, f:"", grades:[ // 恆成
    {g:"120g",price:20,perBig:143},{g:"220g",price:36,perBig:143},{g:"270g",price:48,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯安格紙", t:"維納斯安格紙，直條紋（安格紋）", d:2, f:"", grades:[ // 恆成
    {g:"120g",price:20,perBig:143},{g:"220g",price:36,perBig:143},{g:"270g",price:48,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯錦紋紙", t:"維納斯錦紋紙，布紋", d:2, f:"", grades:[ // 恆成
    {g:"100g",price:15,perBig:143},{g:"150g",price:24,perBig:143},{g:"220g",price:36,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"維納斯沐光紙", t:"維納斯沐光紙，柔和光澤", d:1, f:"M", grades:[ // 恆成
    {g:"120g",price:16,perBig:143},{g:"150g",price:20,perBig:143},{g:"200g",price:27,perBig:143},{g:"240g",price:33,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"凝雪映畫", t:"凝雪映畫，輕塗紙、印刷清楚", d:0, f:"C", grades:[ // 恆成
    {g:"100g",price:13.6,perBig:143},{g:"120g",price:16.3,perBig:143},{g:"140g",price:19,perBig:143},{g:"170g",price:23,perBig:143},{g:"200g",price:27,perBig:143},{g:"240g",price:33,perBig:143},{g:"290g",price:41,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"米色映畫", t:"米色映畫，輕塗紙", d:0, f:"C", grades:[ // 恆成
    {g:"120g",price:17.2,perBig:143},{g:"140g",price:20,perBig:143},{g:"200g",price:29,perBig:143},{g:"240g",price:35,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"凝雪歐采", t:"凝雪歐采，輕塗紙", d:0, f:"C", grades:[ // 恆成
    {g:"100g",price:13.6,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"雪韻", t:"雪韻，輕塗紙", d:0, f:"C", grades:[ // 恆成
    {g:"120g",price:19,perBig:143},{g:"150g",price:23,perBig:143},{g:"180g",price:27,perBig:143},{g:"210g",price:31,perBig:143},{g:"250g",price:37,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"雪莎", t:"雪莎，輕塗紙", d:0, f:"C", grades:[ // 恆成
    {g:"100g",price:14.3,perBig:143},{g:"140g",price:20,perBig:143},{g:"200g",price:29,perBig:143},{g:"240g",price:35,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"安格映畫", t:"安格映畫，直條紋輕塗紙", d:2, f:"C", grades:[ // 恆成
    {g:"120g",price:21,perBig:143},{g:"140g",price:24,perBig:143},{g:"170g",price:29,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"六玉映畫", t:"六玉映畫，壓紋輕塗紙", d:2, f:"C", grades:[ // 恆成
    {g:"140g",price:24,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"萊妮映畫", t:"萊妮映畫，十字布紋輕塗紙", d:2, f:"C", grades:[ // 恆成
    {g:"120g",price:21,perBig:143},{g:"140g",price:24,perBig:143},{g:"170g",price:29,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"細紋映畫", t:"細紋映畫，細紋輕塗紙", d:1, f:"C", grades:[ // 恆成
    {g:"120g",price:21,perBig:143},{g:"140g",price:24,perBig:143},{g:"170g",price:29,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"雅紋映畫", t:"雅紋映畫，壓紋輕塗紙", d:2, f:"C", grades:[ // 恆成
    {g:"120g",price:21,perBig:143},{g:"140g",price:24,perBig:143},{g:"170g",price:29,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"麗奇映畫", t:"麗奇映畫，壓紋輕塗紙", d:2, f:"C", grades:[ // 恆成
    {g:"120g",price:21,perBig:143},{g:"140g",price:24,perBig:143},{g:"170g",price:29,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"ProLUX 春日雪", t:"ProLUX 春日雪，高白平滑", d:0, f:"", grades:[ // 恆成
    {g:"84g",price:11,perBig:143},{g:"98g",price:13,perBig:143},{g:"125g",price:18,perBig:143},{g:"160g",price:23,perBig:143},{g:"185g",price:27,perBig:143},{g:"230g",price:33,perBig:143},{g:"275g",price:40,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"ProLUX 秋月吟", t:"ProLUX 秋月吟，米色平滑", d:0, f:"", grades:[ // 恆成
    {g:"84g",price:11,perBig:143},{g:"98g",price:13,perBig:143},{g:"125g",price:18,perBig:143},{g:"160g",price:23,perBig:143},{g:"185g",price:27,perBig:143},{g:"230g",price:33,perBig:143},{g:"275g",price:40,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"新浪潮V系列", t:"新浪潮，高鬆厚、粗糙手感", d:1, f:"", grades:[ // 恆成
    {g:"122g",price:36,perBig:143},{g:"151g",price:46,perBig:143},{g:"175g",price:55,perBig:143},{g:"227g",price:73,perBig:143},{g:"273g",price:85,perBig:143},{g:"320g",price:105,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"新浪潮G系列", t:"新浪潮，高鬆厚、粗糙手感", d:1, f:"", grades:[ // 恆成
    {g:"151g",price:44,perBig:143},{g:"175g",price:52,perBig:143},{g:"227g",price:70,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"新浪潮F系列", t:"新浪潮，高鬆厚、粗糙手感", d:1, f:"", grades:[ // 恆成
    {g:"105g",price:34,perBig:143},{g:"128g",price:42,perBig:143},{g:"157g",price:51,perBig:143},{g:"209g",price:69,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"艾若薇", t:"艾若薇，自然粗糙手感", d:1, f:"", grades:[ // 恆成
    {g:"105g",price:29,perBig:143},{g:"128g",price:35,perBig:143},{g:"151g",price:42,perBig:143},{g:"186g",price:51,perBig:143},{g:"233g",price:64,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"日標 B7", t:"日標 B7，平滑道林", d:0, f:"", grades:[ // 恆成
    {g:"92g",price:14,perBig:143},{g:"100g",price:15.5,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"日標 HUWA HUWA", t:"日標 HUWA HUWA，蓬鬆柔軟", d:1, f:"", grades:[ // 恆成
    {g:"75g",price:12,perBig:143},{g:"80g",price:13,perBig:143},{g:"85g",price:13.9,perBig:143},{g:"105g",price:18,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"日本王子美樂紙", t:"日本王子美樂紙，柔軟高白", d:1, f:"", grades:[ // 恆成
    {g:"105g",price:21,perBig:143},{g:"128g",price:26,perBig:143},{g:"157g",price:32,perBig:143},{g:"209g",price:42,perBig:143},{g:"233g",price:49,perBig:143},{g:"262g",price:56,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"彩畫紙", t:"彩畫紙，石膏粗糙紋理", d:2, f:"", grades:[ // 恆成
    {g:"120g",price:20,perBig:120},{g:"160g",price:33,perBig:143},{g:"220g",price:45,perBig:143},{g:"320g",price:56,perBig:120}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"日本AP中性紙", t:"日本 AP 中性紙，平滑", d:0, f:"", grades:[ // 恆成
    {g:"80g",price:16,perBig:143},{g:"120g",price:24,perBig:143},{g:"157g",price:31,perBig:143},{g:"186g",price:38,perBig:143}
  ]},
  { v:"恆成紙業", grp:"文化／印書用紙", name:"肯特紙", t:"肯特紙，非常平滑、適合精細線條", d:0, f:"", grades:[ // 恆成
    {g:"115g",price:18,perBig:143},{g:"200g",price:30,perBig:143},{g:"250g",price:38,perBig:143},{g:"300g",price:48,perBig:143},{g:"350g",price:58,perBig:143},{g:"400g",price:62,perBig:110}
  ]},
  { v:"長瑩國際", grp:"文化／印書用紙", name:"中性手感象牙紙", t:"中性手感象牙紙，柔和手感", d:1, f:"", grades:[ // 長瑩
    {g:"120g",price:15,perBig:143},{g:"180g",price:23,perBig:143},{g:"240g",price:30,perBig:143},{g:"300g",price:40,perBig:143},{g:"350g",price:47,perBig:143}
  ]},
  { v:"長瑩國際", grp:"文化／印書用紙", name:"歐林紙", t:"歐林紙，細緻毛面", d:1, f:"", grades:[ // 長瑩
    {g:"90g",price:17,perBig:120},{g:"120g",price:23,perBig:120}
  ]},
  { v:"長瑩國際", grp:"文化／印書用紙", name:"阿里郎輕塗紙", t:"阿里郎輕塗紙", d:0, f:"C", grades:[ // 長瑩
    {g:"129g",price:22,perBig:143},{g:"155g",price:26,perBig:143},{g:"179g",price:30,perBig:143},{g:"248g",price:45,perBig:143}
  ]},
  { v:"長瑩國際", grp:"文化／印書用紙", name:"新超感輕塗紙", t:"新超感輕塗紙", d:0, f:"C", grades:[ // 長瑩
    {g:"105g",price:14,perBig:143},{g:"128g",price:16,perBig:143},{g:"157g",price:20,perBig:143},{g:"186g",price:23,perBig:143},{g:"210g",price:26,perBig:143},{g:"256g",price:35,perBig:143},{g:"300g",price:41,perBig:143}
  ]},
  { v:"長瑩國際", grp:"文化／印書用紙", name:"韓國壓紋輕塗紙", t:"韓國壓紋輕塗紙", d:2, f:"C", grades:[ // 長瑩
    {g:"128g",price:21,perBig:143},{g:"256g",price:42,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"中性柔彩紙", t:"中性柔彩紙，平滑色紙", d:0, f:"", grades:[ // 峻揚
    {g:"120g",price:18,perBig:143},{g:"150g",price:22.5,perBig:143},{g:"180g",price:27,perBig:143},{g:"210g",price:31.5,perBig:143},{g:"250g",price:38,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"中性高彩紙", t:"中性高彩紙，平滑色紙", d:0, f:"", grades:[ // 峻揚
    {g:"100g",price:14,perBig:143},{g:"120g",price:18,perBig:143},{g:"140g",price:20,perBig:143},{g:"170g",price:23,perBig:143},{g:"200g",price:29,perBig:143},{g:"240g",price:35,perBig:143},{g:"290g",price:41,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"美彩壓紋系列", t:"美彩壓紋，壓紋色紙", d:2, f:"", grades:[ // 峻揚
    {g:"120g",price:21,perBig:143},{g:"140g",price:24,perBig:143},{g:"170g",price:29,perBig:143},{g:"200g",price:34,perBig:143},{g:"240g",price:42,perBig:143},{g:"290g",price:55,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"超白棉彩紙", t:"超白棉彩紙，含棉高白", d:1, f:"", grades:[ // 峻揚
    {g:"105g",price:14,perBig:143},{g:"128g",price:17.5,perBig:143},{g:"157g",price:21.5,perBig:143},{g:"186g",price:25.5,perBig:143},{g:"209g",price:28.5,perBig:143},{g:"256g",price:35,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"日本滑面象牙紙", t:"日本滑面象牙紙，平滑", d:0, f:"", grades:[ // 峻揚
    {g:"105g",price:27,perBig:143},{g:"128g",price:33,perBig:143},{g:"157g",price:40,perBig:143},{g:"186g",price:47,perBig:143},{g:"209g",price:53,perBig:143},{g:"233g",price:60,perBig:143},{g:"262g",price:67,perBig:143},{g:"290g",price:75,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"CP象牙紙", t:"CP 象牙紙，平滑", d:0, f:"", grades:[ // 峻揚
    {g:"100g",price:14,perBig:143},{g:"120g",price:18,perBig:143},{g:"150g",price:22,perBig:143},{g:"180g",price:27,perBig:143},{g:"220g",price:33,perBig:143},{g:"270g",price:40,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"CP萊妮紙", t:"CP 萊妮紙，十字布紋", d:2, f:"", grades:[ // 峻揚
    {g:"100g",price:17,perBig:143},{g:"120g",price:22,perBig:143},{g:"150g",price:27,perBig:143},{g:"180g",price:31,perBig:143},{g:"220g",price:40,perBig:143},{g:"270g",price:48,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"好印紙", t:"好印紙，平滑道林", d:0, f:"", grades:[ // 峻揚
    {g:"100g",price:12,perBig:143},{g:"120g",price:16,perBig:143},{g:"150g",price:20,perBig:143},{g:"180g",price:24,perBig:143},{g:"210g",price:30,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"美階晶彩", t:"美階晶彩，塗佈", d:0, f:"C", grades:[ // 峻揚
    {g:"105g",price:14.4,perBig:143},{g:"120g",price:16.3,perBig:143},{g:"140g",price:19,perBig:143},{g:"170g",price:23,perBig:143},{g:"200g",price:27,perBig:143},{g:"240g",price:33,perBig:143},{g:"290g",price:41,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"文化／印書用紙", name:"藍帶晶彩", t:"藍帶晶彩，塗佈", d:0, f:"C", grades:[ // 峻揚
    {g:"90g",price:12.3,perBig:143},{g:"105g",price:14.4,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"單面壹級卡", t:"單面壹級卡（Invercote），單面塗佈、挺度高", d:0, f:"C", grades:[ // 恆成
    {g:"220g",price:19.8,perBig:143},{g:"240g",price:21.6,perBig:143},{g:"280g",price:25.2,perBig:143},{g:"300g",price:27,perBig:143},{g:"330g",price:29.6,perBig:143},{g:"380g",price:34.6,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"雙面壹級卡", t:"雙面壹級卡，雙面塗佈、挺度高", d:0, f:"C", grades:[ // 恆成
    {g:"220g",price:20.8,perBig:143},{g:"240g",price:22.6,perBig:143},{g:"260g",price:24,perBig:143},{g:"300g",price:28,perBig:143},{g:"350g",price:34.2,perBig:143},{g:"400g",price:40.8,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"亮面頂級卡", t:"亮面頂級卡，亮面塗佈", d:0, f:"C", grades:[ // 恆成
    {g:"250g",price:23.8,perBig:143},{g:"350g",price:35,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"雙威卡", t:"雙威卡，塗佈厚卡", d:0, f:"C", grades:[ // 恆成
    {g:"450g",price:53,perBig:143},{g:"610g",price:72,perBig:143},{g:"770g",price:92,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"林感卡", t:"林感卡，自然纖維感", d:1, f:"", grades:[ // 恆成
    {g:"330g",price:34,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"芬蘭安索白卡", t:"芬蘭安索白卡，塗佈白卡", d:0, f:"C", grades:[ // 恆成
    {g:"230g",price:15.5,perBig:143},{g:"300g",price:19.5,perBig:143},{g:"350g",price:22.5,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"西岩森活卡", t:"西岩森活卡，塗佈卡", d:0, f:"C", grades:[ // 恆成
    {g:"244g",price:18,perBig:143},{g:"285g",price:21,perBig:143},{g:"301g",price:22.4,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"新浪厚卡", t:"新浪厚卡，高鬆厚卡", d:1, f:"", grades:[ // 恆成
    {g:"180g",price:48,perBig:143},{g:"240g",price:64,perBig:143},{g:"280g",price:75,perBig:143},{g:"310g",price:83,perBig:143},{g:"350g",price:94,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"凝雪厚卡", t:"凝雪厚卡，輕塗厚卡", d:0, f:"C", grades:[ // 恆成
    {g:"330g",price:50,perBig:143},{g:"360g",price:56,perBig:143},{g:"390g",price:60,perBig:143},{g:"470g",price:78,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"韻久日本灰卡", t:"韻久日本灰卡，灰紙板", d:0, f:"", grades:[ // 恆成
    {g:"350g",price:30,perBig:143},{g:"400g",price:34,perBig:143},{g:"450g",price:38,perBig:143}
  ]},
  { v:"恆成紙業", grp:"卡紙／厚卡", name:"墨山日本灰卡", t:"墨山日本灰卡，灰紙板、硬挺", d:0, f:"", grades:[ // 恆成
    {g:"350g",price:25,perBig:143},{g:"400g",price:28,perBig:143},{g:"450g",price:32,perBig:143},{g:"650g",price:46,perBig:143},{g:"750g",price:53,perBig:143},{g:"850g",price:60,perBig:143}
  ]},
  { v:"長瑩國際", grp:"卡紙／厚卡", name:"德國環保棉卡", t:"德國環保棉卡，含棉、厚實", d:1, f:"", grades:[ // 長瑩
    {g:"600g",price:360,perBig:110}
  ]},
  { v:"長瑩國際", grp:"卡紙／厚卡", name:"伊東卡", t:"伊東卡，厚實美術卡", d:1, f:"", grades:[ // 長瑩
    {g:"310g",price:70,perBig:90},{g:"490g",price:110,perBig:90},{g:"600g",price:135,perBig:90}
  ]},
  { v:"長瑩國際", grp:"卡紙／厚卡", name:"安藤卡", t:"安藤卡，厚實美術卡", d:1, f:"", grades:[ // 長瑩
    {g:"260g",price:65,perBig:143},{g:"310g",price:76,perBig:143},{g:"370g",price:90,perBig:143}
  ]},
  { v:"長瑩國際", grp:"卡紙／厚卡", name:"酒墊卡", t:"酒墊卡，吸水厚卡", d:1, f:"", grades:[ // 長瑩
    {g:"300g",price:55,perBig:88}
  ]},
  { v:"峻揚紙業", grp:"卡紙／厚卡", name:"日本和牛卡", t:"日本和牛卡，厚實美術卡", d:1, f:"", grades:[ // 峻揚
    {g:"260g",price:70,perBig:143},{g:"310g",price:85,perBig:143},{g:"370g",price:100,perBig:143},{g:"465g",price:125,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"卡紙／厚卡", name:"華儷卡", t:"華儷卡，美術卡", d:1, f:"", grades:[ // 峻揚
    {g:"250g",price:27,perBig:143},{g:"310g",price:34,perBig:143},{g:"370g",price:42,perBig:143},{g:"430g",price:50,perBig:143},{g:"470g",price:53,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"卡紙／厚卡", name:"原儷卡", t:"原儷卡，美術卡", d:1, f:"", grades:[ // 峻揚
    {g:"105g",price:10.5,perBig:143},{g:"128g",price:13,perBig:143},{g:"157g",price:16,perBig:143},{g:"186g",price:20,perBig:143},{g:"225g",price:24,perBig:143},{g:"250g",price:27,perBig:143},{g:"310g",price:34,perBig:143},{g:"370g",price:42,perBig:143},{g:"430g",price:50,perBig:143},{g:"470g",price:53,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"卡紙／厚卡", name:"美階雪紡", t:"美階雪紡，柔細美術卡", d:1, f:"", grades:[ // 峻揚
    {g:"260g",price:24,perBig:143},{g:"300g",price:29,perBig:143},{g:"370g",price:36,perBig:143},{g:"430g",price:42,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"卡紙／厚卡", name:"雪紡琉麗", t:"雪紡琉麗，珠光美術卡", d:1, f:"M", grades:[ // 峻揚
    {g:"260g",price:31,perBig:143},{g:"300g",price:36,perBig:143},{g:"370g",price:45,perBig:143},{g:"430g",price:52,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"雪柔紙", t:"雪柔紙，柔細手感", d:1, f:"", grades:[ // 大亞
    {g:"90g",price:22,perBig:143},{g:"150g",price:38,perBig:143},{g:"200g",price:50,perBig:143},{g:"250g",price:40,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"奇儷紙", t:"奇儷紙，珠光", d:1, f:"M", grades:[ // 大亞
    {g:"100g",price:23,perBig:143},{g:"130g",price:30,perBig:143},{g:"190g",price:45,perBig:143},{g:"250g",price:58,perBig:143},{g:"300g",price:70,perBig:143},{g:"350g",price:85,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"香氛紙", t:"香氛紙，帶香味美術紙", d:1, f:"", grades:[ // 大亞
    {g:"100g",price:23,perBig:143},{g:"130g",price:30,perBig:143},{g:"190g",price:45,perBig:143},{g:"250g",price:58,perBig:143},{g:"300g",price:70,perBig:143},{g:"350g",price:85,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"米蘭", t:"米蘭，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"100g",price:30,perBig:110},{g:"200g",price:60,perBig:110},{g:"300g",price:90,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"法藍", t:"法藍，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"100g",price:30,perBig:110},{g:"200g",price:60,perBig:110},{g:"300g",price:90,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯I", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:45,perBig:120},{g:"180g",price:70,perBig:120},{g:"250g",price:95,perBig:120},{g:"360g",price:140,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯II", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:45,perBig:120},{g:"180g",price:70,perBig:120},{g:"250g",price:95,perBig:120},{g:"360g",price:140,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯III", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:45,perBig:120},{g:"180g",price:70,perBig:120},{g:"250g",price:95,perBig:120},{g:"360g",price:140,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯IV", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:50,perBig:120},{g:"180g",price:80,perBig:120},{g:"250g",price:110,perBig:120},{g:"360g",price:160,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯V", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:45,perBig:120},{g:"180g",price:70,perBig:120},{g:"250g",price:95,perBig:120},{g:"360g",price:140,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯VI", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:50,perBig:120},{g:"180g",price:80,perBig:120},{g:"250g",price:110,perBig:120},{g:"360g",price:160,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯VII", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:45,perBig:120},{g:"180g",price:70,perBig:120},{g:"250g",price:95,perBig:120},{g:"360g",price:140,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"威尼斯VIII", t:"威尼斯，壓紋美術卡", d:2, f:"", grades:[ // 大亞
    {g:"120g",price:50,perBig:120},{g:"180g",price:80,perBig:120},{g:"250g",price:110,perBig:120},{g:"360g",price:160,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"皇家金貝", t:"皇家金貝，珠光美術卡", d:1, f:"M", grades:[ // 大亞
    {g:"100g",price:16,perBig:143},{g:"120g",price:20,perBig:143},{g:"140g",price:23,perBig:143},{g:"200g",price:32,perBig:143},{g:"250g",price:40,perBig:143},{g:"320g",price:55,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"皇家風采", t:"皇家風采，珠光美術卡", d:1, f:"M", grades:[ // 大亞
    {g:"130g",price:10,perBig:143},{g:"170g",price:14,perBig:143},{g:"200g",price:16,perBig:143},{g:"250g",price:20,perBig:143},{g:"300g",price:24,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"皇家美學", t:"皇家美學，珠光美術卡", d:1, f:"M", grades:[ // 大亞
    {g:"160g",price:30,perBig:110},{g:"330g",price:65,perBig:110},{g:"500g",price:95,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"香草紙", t:"香草紙，柔和米色、自然手感", d:1, f:"", grades:[ // 大亞
    {g:"200g",price:32,perBig:143},{g:"250g",price:40,perBig:143},{g:"300g",price:48,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"鄉村紙", t:"鄉村紙，自然纖維紋", d:2, f:"", grades:[ // 大亞
    {g:"100g",price:16,perBig:143},{g:"115g",price:18,perBig:143},{g:"130g",price:20,perBig:143},{g:"200g",price:32,perBig:143},{g:"250g",price:40,perBig:143},{g:"300g",price:48,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"儷絲紙", t:"儷絲紙，絲紋壓紋", d:2, f:"", grades:[ // 大亞
    {g:"290g",price:70,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"萊姆紙", t:"萊姆紙，細緻美術卡", d:1, f:"", grades:[ // 大亞
    {g:"170g",price:17,perBig:90},{g:"200g",price:30,perBig:143},{g:"300g",price:45,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"生態紙", t:"生態紙，可見纖維雜點", d:2, f:"", grades:[ // 大亞
    {g:"115g",price:11,perBig:90},{g:"150g",price:22,perBig:143},{g:"250g",price:37,perBig:143},{g:"300g",price:45,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-銀河白", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"110g",price:40,perBig:120},{g:"125g",price:45,perBig:120},{g:"230g",price:85,perBig:120},{g:"300g",price:110,perBig:120},{g:"350g",price:150,perBig:120},{g:"480g",price:200,perBig:110},{g:"700g",price:300,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-帝王金", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"110g",price:40,perBig:120},{g:"125g",price:45,perBig:120},{g:"230g",price:85,perBig:120},{g:"300g",price:110,perBig:120},{g:"350g",price:150,perBig:120},{g:"480g",price:200,perBig:110},{g:"700g",price:300,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-星光銀", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"110g",price:40,perBig:120},{g:"230g",price:85,perBig:120},{g:"300g",price:110,perBig:120},{g:"480g",price:200,perBig:110},{g:"700g",price:300,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-珍珠銅", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"110g",price:40,perBig:120},{g:"125g",price:45,perBig:120},{g:"230g",price:85,perBig:120},{g:"300g",price:110,perBig:120},{g:"350g",price:150,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-鈦極黑", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"110g",price:40,perBig:120},{g:"125g",price:45,perBig:120},{g:"300g",price:110,perBig:120},{g:"350g",price:150,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-月光藍", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"125g",price:45,perBig:120},{g:"230g",price:85,perBig:120},{g:"300g",price:110,perBig:120},{g:"350g",price:150,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-星空紫", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"125g",price:45,perBig:120},{g:"300g",price:110,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-靓粉紅", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"125g",price:45,perBig:120},{g:"300g",price:110,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-貴族金", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"125g",price:45,perBig:120},{g:"300g",price:110,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-時尚白/經典黑", t:"極光紙，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"250g",price:80,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"極光紙-雙色面", t:"極光紙雙色面，金屬亮面", d:0, f:"M", grades:[ // 大亞
    {g:"260g",price:120,perBig:120}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"環保紙", t:"環保紙，自然纖維感", d:1, f:"", grades:[ // 大亞
    {g:"90g",price:15,perBig:143},{g:"125g",price:20,perBig:143},{g:"155g",price:24,perBig:143},{g:"205g",price:32,perBig:143},{g:"270g",price:48,perBig:143},{g:"340g",price:60,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"尼采紙", t:"尼采紙，細緻美術卡", d:1, f:"", grades:[ // 大亞
    {g:"95g",price:26,perBig:110},{g:"140g",price:35,perBig:143},{g:"250g",price:60,perBig:143},{g:"350g",price:98,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"艾美卡", t:"艾美卡，塗佈卡", d:0, f:"C", grades:[ // 大亞
    {g:"245g",price:85,perBig:143},{g:"290g",price:100,perBig:143},{g:"335g",price:115,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"摩卡", t:"摩卡，咖啡色系美術卡", d:1, f:"", grades:[ // 大亞
    {g:"245g",price:105,perBig:143},{g:"290g",price:125,perBig:143},{g:"335g",price:145,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"水晶卡", t:"水晶卡，亮面塗佈卡", d:0, f:"C", grades:[ // 大亞
    {g:"210g",price:16.7,perBig:143},{g:"260g",price:20.6,perBig:143},{g:"310g",price:24.5,perBig:143},{g:"360g",price:28.5,perBig:143},{g:"420g",price:33.2,perBig:143},{g:"465g",price:37,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"雅典", t:"雅典，美術卡", d:1, f:"", grades:[ // 大亞
    {g:"100g",price:30,perBig:110},{g:"200g",price:60,perBig:110},{g:"300g",price:90,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"星空", t:"星空，閃亮珠光", d:1, f:"M", grades:[ // 大亞
    {g:"100g",price:30,perBig:110},{g:"200g",price:60,perBig:110},{g:"300g",price:90,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"歐洲之星", t:"歐洲之星，珠光", d:1, f:"M", grades:[ // 大亞
    {g:"115g",price:60,perBig:110},{g:"300g",price:160,perBig:110}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"奧斯卡", t:"奧斯卡，塗佈卡", d:0, f:"C", grades:[ // 大亞
    {g:"240g",price:21.6,perBig:143},{g:"270g",price:24.4,perBig:143},{g:"330g",price:29.6,perBig:143},{g:"360g",price:32.6,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"美白卡", t:"美白卡，高白塗佈卡", d:0, f:"C", grades:[ // 大亞
    {g:"230g",price:22,perBig:143},{g:"260g",price:24.6,perBig:143},{g:"310g",price:29.2,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"綠能卡", t:"綠能卡，再生紙板", d:0, f:"", grades:[ // 大亞
    {g:"230g",price:22.2,perBig:143},{g:"260g",price:24.6,perBig:143},{g:"310g",price:29.2,perBig:143},{g:"350g",price:33,perBig:143},{g:"400g",price:37.8,perBig:143},{g:"450g",price:42.4,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"原生卡", t:"原生卡，原色紙板", d:1, f:"", grades:[ // 大亞
    {g:"360g",price:170,perBig:143},{g:"523g",price:250,perBig:143},{g:"1047g",price:500,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"環保卡", t:"環保卡，再生紙板", d:1, f:"", grades:[ // 大亞
    {g:"310g",price:40,perBig:143},{g:"350g",price:45,perBig:143},{g:"400g",price:50,perBig:143},{g:"450g",price:55,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"伯爵卡", t:"伯爵卡，美術卡", d:1, f:"", grades:[ // 大亞
    {g:"310g",price:40,perBig:143},{g:"350g",price:45,perBig:143},{g:"400g",price:50,perBig:143},{g:"450g",price:55,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"再生卡", t:"再生卡，再生紙板", d:1, f:"", grades:[ // 大亞
    {g:"310g",price:40,perBig:143},{g:"350g",price:45,perBig:143},{g:"400g",price:50,perBig:143},{g:"450g",price:55,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"時尚卡", t:"時尚卡，厚實色卡", d:1, f:"", grades:[ // 大亞
    {g:"350g",price:50,perBig:143},{g:"400g",price:55,perBig:143},{g:"650g",price:100,perBig:143},{g:"850g",price:130,perBig:143},{g:"1300g",price:200,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"黑鑽卡", t:"黑鑽卡，黑色閃亮", d:1, f:"M", grades:[ // 大亞
    {g:"310g",price:100,perBig:143},{g:"350g",price:120,perBig:143},{g:"400g",price:130,perBig:143},{g:"450g",price:150,perBig:143},{g:"600g",price:180,perBig:143},{g:"700g",price:220,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"象牙卡", t:"象牙卡，白淨平滑", d:0, f:"", grades:[ // 大亞
    {g:"310g",price:45,perBig:143},{g:"350g",price:50,perBig:143},{g:"400g",price:60,perBig:143},{g:"450g",price:65,perBig:143},{g:"600g",price:90,perBig:143},{g:"700g",price:100,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"晶采紙", t:"晶采紙，珠光", d:1, f:"M", grades:[ // 大亞
    {g:"200g",price:20,perBig:90},{g:"250g",price:25,perBig:90},{g:"300g",price:45,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"亮彩黑卡", t:"亮彩黑卡，黑色亮面", d:0, f:"M", grades:[ // 大亞
    {g:"270g",price:80,perBig:143}
  ]},
  { v:"大亞紙業", grp:"卡紙／厚卡", name:"香氣紙", t:"香氣紙，帶香味", d:1, f:"", grades:[ // 大亞
    {g:"120g",price:30,perBig:143},{g:"150g",price:38,perBig:143},{g:"210g",price:55,perBig:143},{g:"320g",price:85,perBig:143}
  ]},
  { v:"聯美紙業", grp:"卡紙／厚卡", name:"德國新雅柔卡", t:"德國新雅柔卡，柔細手感", d:1, f:"", grades:[ // 聯美
    {g:"270g",price:43,perBig:143},{g:"300g",price:49,perBig:143},{g:"350g",price:54,perBig:143},{g:"400g",price:64,perBig:143}
  ]},
  { v:"聯美紙業", grp:"卡紙／厚卡", name:"美國可樂紙/厚卡紙", t:"美國可樂紙/厚卡，色彩飽和厚卡", d:1, f:"", grades:[ // 聯美
    {g:"90g",price:19,perBig:81},{g:"118g",price:40,perBig:100},{g:"148g",price:45,perBig:100},{g:"216g",price:70,perBig:110},{g:"270g",price:100,perBig:110},{g:"352g",price:133,perBig:110},{g:"446g",price:157,perBig:110}
  ]},
  { v:"長瑩國際", grp:"環保／再生紙", name:"再生卓越50 Colorplan", t:"Colorplan 再生 50%，霧面平滑色紙", d:0, f:"", grades:[ // 長瑩
    {g:"120g",price:55,perBig:120},{g:"310g",price:140,perBig:120}
  ]},
  { v:"長瑩國際", grp:"環保／再生紙", name:"再生卓越100 Colorplan", t:"Colorplan 再生 100%，霧面平滑色紙", d:0, f:"", grades:[ // 長瑩
    {g:"135g",price:55,perBig:100},{g:"270g",price:110,perBig:100}
  ]},
  { v:"長瑩國際", grp:"環保／再生紙", name:"環保再生百代紙", t:"環保再生百代紙，條紋/布紋", d:2, f:"", grades:[ // 長瑩
    {g:"300g",price:75,perBig:110},{g:"450g",price:115,perBig:110}
  ]},
  { v:"長瑩國際", grp:"環保／再生紙", name:"環保再生質樸紙", t:"環保再生質樸紙，質樸纖維感", d:1, f:"", grades:[ // 長瑩
    {g:"120g",price:43,perBig:110},{g:"300g",price:103,perBig:110}
  ]},
  { v:"長瑩國際", grp:"環保／再生紙", name:"海德堡紙", t:"海德堡紙，厚實美術卡", d:1, f:"", grades:[ // 長瑩
    {g:"330g",price:185,perBig:110},{g:"530g",price:260,perBig:110}
  ]},
  { v:"長瑩國際", grp:"環保／再生紙", name:"蔗素紙", t:"蔗素紙，甘蔗渣環保紙", d:1, f:"", grades:[ // 長瑩
    {g:"70g",price:8.7,perBig:143},{g:"90g",price:10.86,perBig:143},{g:"150g",price:18.1,perBig:143},{g:"200g",price:24,perBig:143},{g:"263g",price:31.8,perBig:143},{g:"295g",price:35.6,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"環保／再生紙", name:"日本再生源環保卡", t:"日本再生源環保卡，再生紙板", d:0, f:"", grades:[ // 峻揚
    {g:"450g",price:54,perBig:143},{g:"500g",price:60,perBig:143},{g:"550g",price:66,perBig:143},{g:"600g",price:72,perBig:143},{g:"650g",price:78,perBig:143},{g:"750g",price:90,perBig:143},{g:"850g",price:110,perBig:143},{g:"950g",price:123,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"環保／再生紙", name:"再生源綠能薄卡", t:"再生源綠能薄卡，再生紙板", d:0, f:"", grades:[ // 峻揚
    {g:"130g",price:21,perBig:143},{g:"160g",price:24,perBig:143},{g:"210g",price:32,perBig:143},{g:"260g",price:38,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"環保／再生紙", name:"日本節能卡", t:"日本節能卡，再生紙板", d:0, f:"", grades:[ // 峻揚
    {g:"300g",price:25,perBig:143},{g:"350g",price:26,perBig:143},{g:"400g",price:30,perBig:143},{g:"450g",price:34,perBig:143},{g:"550g",price:42,perBig:143},{g:"650g",price:50,perBig:143},{g:"750g",price:58,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"環保／再生紙", name:"日本再生源鋼西卡", t:"日本再生源鋼西卡，塗佈白卡", d:0, f:"C", grades:[ // 峻揚
    {g:"210g",price:19,perBig:143},{g:"350g",price:30,perBig:143},{g:"400g",price:34.5,perBig:143},{g:"450g",price:39,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"奇萊紙", t:"奇萊紙，美術紙", d:1, f:"", grades:[ // 大亞
    {g:"120g",price:22,perBig:90},{g:"150g",price:38,perBig:143},{g:"210g",price:55,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"義大利描圖紙 B", t:"義大利描圖紙，半透明", d:0, f:"T", grades:[ // 大亞
    {g:"90g",price:50,perBig:143},{g:"110g",price:60,perBig:143},{g:"160g",price:70,perBig:110},{g:"230g",price:120,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"皇家描圖", t:"皇家描圖，半透明", d:0, f:"T", grades:[ // 大亞
    {g:"110g",price:40,perBig:143},{g:"240g",price:90,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"極光紙-絲綢金/銅/黑", t:"極光紙絲綢款，金屬面加絲紋", d:2, f:"M", grades:[ // 大亞
    {g:"110g",price:45,perBig:120}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"極光紙-鱷紋白/銅/黑", t:"極光紙鱷紋款，金屬面加鱷魚皮紋", d:3, f:"M", grades:[ // 大亞
    {g:"110g",price:45,perBig:120}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"海洋之星I", t:"海洋之星，珠光", d:1, f:"M", grades:[ // 大亞
    {g:"115g",price:80,perBig:110},{g:"165g",price:120,perBig:110},{g:"235g",price:160,perBig:110}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"海洋之星II", t:"海洋之星，珠光", d:1, f:"M", grades:[ // 大亞
    {g:"115g",price:80,perBig:110},{g:"165g",price:120,perBig:110},{g:"235g",price:160,perBig:110}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"輕量環保紙", t:"輕量環保紙，自然纖維感", d:1, f:"", grades:[ // 大亞
    {g:"88g",price:7.6,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"環保美術紙", t:"環保美術紙，自然纖維感", d:1, f:"", grades:[ // 大亞
    {g:"122g",price:45,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"再生色卡", t:"再生色卡，再生纖維", d:1, f:"", grades:[ // 大亞
    {g:"90g",price:9,perBig:90},{g:"205g",price:20,perBig:90}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"美感紙", t:"美感紙，自然手感", d:1, f:"", grades:[ // 大亞
    {g:"116g",price:55,perBig:143},{g:"209g",price:98,perBig:143}
  ]},
  { v:"大亞紙業", grp:"環保／再生紙", name:"再生紙", t:"再生紙，可見再生纖維", d:1, f:"", grades:[ // 大亞
    {g:"64g",price:5,perBig:90},{g:"81g",price:6,perBig:90},{g:"105g",price:8,perBig:90},{g:"128g",price:10,perBig:90},{g:"157g",price:18,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保再生蒙特科", t:"德國蒙特科，再生纖維點、自然質感", d:1, f:"", grades:[ // 聯美
    {g:"320g",price:180,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"日本環保畫閣卡", t:"日本環保畫閣卡，美術卡", d:1, f:"", grades:[ // 聯美
    {g:"240g",price:50,perBig:143},{g:"288g",price:60,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"日本環保伊斯汀", t:"日本環保伊斯汀，細緻美術紙", d:1, f:"", grades:[ // 聯美
    {g:"104.7g",price:23,perBig:143},{g:"125g",price:27,perBig:143},{g:"149g",price:33,perBig:143},{g:"180g",price:39,perBig:143},{g:"209.3g",price:46,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保金碧紙", t:"德國環保金碧紙，金屬光澤", d:1, f:"M", grades:[ // 聯美
    {g:"110g",price:160,perBig:110},{g:"250g",price:220,perBig:110},{g:"310g",price:275,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利新環保粉面彩柔紙", t:"義大利粉面彩柔紙，粉霧平滑面", d:0, f:"", grades:[ // 聯美
    {g:"120g",price:23,perBig:143},{g:"200g",price:39,perBig:143},{g:"250g",price:47,perBig:143},{g:"300g",price:56,perBig:143},{g:"360g",price:67,perBig:143},{g:"450g",price:101,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"環保芬蘭紙 (Strerna) Paptic Sterna", t:"Paptic Sterna，類布料柔韌材質（木纖維）", d:0, f:"", grades:[ // 聯美
    {g:"85g",price:46,perBig:143},{g:"100g",price:51,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"環保芬蘭紙 (Tringa) Paptic Tringa", t:"Paptic Tringa，類布料柔韌材質（木纖維）", d:0, f:"", grades:[ // 聯美
    {g:"60g",price:40,perBig:143},{g:"80g",price:52,perBig:143},{g:"110g",price:60,perBig:143},{g:"125g",price:76,perBig:143},{g:"140g",price:84,perBig:143},{g:"200g",price:132,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保新奇美", t:"德國環保新奇美，美術紙", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:15,perBig:143},{g:"190g",price:25,perBig:143},{g:"250g",price:33,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"韓國環保卡", t:"韓國環保卡，再生紙板", d:0, f:"", grades:[ // 聯美
    {g:"300g",price:51,perBig:143},{g:"350g",price:60,perBig:143},{g:"400g",price:68,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"韓國環保再生奇艷紙 100%", t:"韓國環保再生奇艷紙，再生纖維", d:1, f:"", grades:[ // 聯美
    {g:"112g",price:20,perBig:143},{g:"122g",price:22,perBig:143},{g:"145g",price:26,perBig:143},{g:"174g",price:31,perBig:143},{g:"203g",price:35,perBig:143},{g:"222g",price:39,perBig:143},{g:"251g",price:44,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"韓國環保再生奇艷紙 30%", t:"韓國環保再生奇艷紙，再生纖維", d:1, f:"", grades:[ // 聯美
    {g:"112g",price:19,perBig:143},{g:"122g",price:21,perBig:143},{g:"145g",price:25,perBig:143},{g:"174g",price:30,perBig:143},{g:"203g",price:34,perBig:143},{g:"222g",price:38,perBig:143},{g:"251g",price:43,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"奧地利鸚鵡螺再生環保紙", t:"奧地利鸚鵡螺再生紙，平滑再生紙", d:0, f:"", grades:[ // 聯美
    {g:"80g",price:16,perBig:143},{g:"90g",price:18,perBig:143},{g:"100g",price:20,perBig:143},{g:"120g",price:24,perBig:143},{g:"160g",price:32,perBig:143},{g:"200g",price:44,perBig:143},{g:"250g",price:56,perBig:143},{g:"300g",price:67,perBig:143},{g:"350g",price:78,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"日本環保稻紙", t:"日本環保稻紙，稻草纖維紋", d:2, f:"", grades:[ // 聯美
    {g:"105g",price:65,perBig:90},{g:"157g",price:65,perBig:90},{g:"245g",price:76,perBig:143},{g:"310g",price:96,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"日本再生雲灰卡", t:"日本再生雲灰卡，灰紙板", d:0, f:"", grades:[ // 聯美
    {g:"350g",price:65,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保水洗牛皮紙", t:"美國環保水洗牛皮紙，類皮革皺紋、耐磨", d:2, f:"", grades:[ // 聯美
    {g:"303g",price:275,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保儷格紙", t:"美國環保儷格紙，格紋", d:2, f:"", grades:[ // 聯美
    {g:"90g",price:17,perBig:81},{g:"118g",price:35,perBig:100},{g:"216g",price:59,perBig:81},{g:"324g",price:147,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保象牙紙", t:"美國環保象牙紙，細緻", d:1, f:"", grades:[ // 聯美
    {g:"75g",price:15,perBig:80},{g:"90g",price:17,perBig:81},{g:"118g",price:38,perBig:100},{g:"176g",price:70,perBig:143},{g:"216g",price:83,perBig:143},{g:"270g",price:69,perBig:90},{g:"297g",price:89,perBig:110},{g:"352g",price:140,perBig:110},{g:"446g",price:178,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保儷紋紙", t:"美國環保儷紋紙，壓紋", d:2, f:"", grades:[ // 聯美
    {g:"90g",price:20,perBig:81},{g:"111g",price:30,perBig:90},{g:"176g",price:48,perBig:81},{g:"216g",price:69,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保萊妮紙/萊麗紙", t:"美國環保萊妮紙，十字布紋", d:2, f:"", grades:[ // 聯美
    {g:"90g",price:32,perBig:143},{g:"118g",price:54,perBig:143},{g:"176g",price:75,perBig:143},{g:"216g",price:90,perBig:143},{g:"227g",price:109,perBig:110},{g:"311g",price:153,perBig:110},{g:"352g",price:106,perBig:100}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保可美紙", t:"美國環保可美紙，細緻", d:1, f:"", grades:[ // 聯美
    {g:"284g",price:98,perBig:110},{g:"338g",price:132,perBig:110},{g:"346g",price:125,perBig:110},{g:"406g",price:156,perBig:110},{g:"487g",price:194,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"美國環保紙", t:"美國環保紙，自然纖維", d:1, f:"", grades:[ // 聯美
    {g:"90g",price:16,perBig:81},{g:"118g",price:23,perBig:90},{g:"216g",price:60,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保奇豔紙", t:"義大利環保奇豔紙，色紙", d:1, f:"", grades:[ // 聯美
    {g:"140g",price:34,perBig:143},{g:"220g",price:54,perBig:143},{g:"270g",price:65,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保奇豔紙/再生雅豔紙", t:"義大利環保奇豔/雅豔紙，色紙", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:19,perBig:143},{g:"140g",price:44,perBig:120},{g:"250g",price:76,perBig:120},{g:"270g",price:38,perBig:143},{g:"320g",price:44,perBig:143}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保奇麗紙", t:"義大利環保奇麗紙，色紙", d:1, f:"", grades:[ // 聯美
    {g:"130g",price:44,perBig:120},{g:"260g",price:88,perBig:120}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保奇幻/變色龍紙", t:"義大利奇幻/變色龍紙，珠光變色", d:1, f:"M", grades:[ // 聯美
    {g:"120g",price:52,perBig:120},{g:"130g",price:60,perBig:143},{g:"250g",price:50,perBig:110},{g:"290g",price:105,perBig:120}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保絲棉紙", t:"義大利環保絲棉紙，柔細", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:200,perBig:110},{g:"300g",price:230,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保波絲紙", t:"義大利環保波絲紙，波紋", d:2, f:"", grades:[ // 聯美
    {g:"120g",price:200,perBig:110},{g:"290g",price:230,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利再生東京紙", t:"義大利再生東京紙，和風質感", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:65,perBig:120},{g:"350g",price:230,perBig:120}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利環保水果紙", t:"義大利環保水果紙，含水果渣纖維", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:32,perBig:120},{g:"350g",price:90,perBig:120}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利再生皮紋紙", t:"義大利再生皮紋紙，皮紋壓紋", d:3, f:"", grades:[ // 聯美
    {g:"250g",price:73,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利再生環保紙", t:"義大利再生環保紙，再生纖維", d:1, f:"", grades:[ // 聯美
    {g:"80g",price:12,perBig:110},{g:"90g",price:13,perBig:110},{g:"120g",price:16,perBig:110},{g:"250g",price:33,perBig:110},{g:"300g",price:42,perBig:120},{g:"350g",price:64,perBig:120}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"義大利再生羊綿紙", t:"義大利再生羊綿紙，含羊毛纖維、毛感", d:2, f:"", grades:[ // 聯美
    {g:"120g",price:38,perBig:120},{g:"360g",price:113,perBig:120}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保冰湖紙", t:"德國環保冰湖紙，細緻", d:1, f:"", grades:[ // 聯美
    {g:"90g",price:18,perBig:90},{g:"100g",price:20,perBig:90},{g:"115g",price:30,perBig:90},{g:"135g",price:35,perBig:90},{g:"160g",price:32,perBig:90},{g:"200g",price:68,perBig:90},{g:"250g",price:84,perBig:90},{g:"300g",price:102,perBig:90},{g:"350g",price:138,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保金綺紙", t:"德國環保金綺紙，金屬光澤", d:1, f:"M", grades:[ // 聯美
    {g:"110g",price:150,perBig:110},{g:"310g",price:255,perBig:110},{g:"430g",price:470,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保無透紙", t:"德國環保無透紙，平滑", d:0, f:"", grades:[ // 聯美
    {g:"80g",price:25,perBig:110},{g:"100g",price:30,perBig:110},{g:"135g",price:40,perBig:110},{g:"270g",price:80,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國925環保銀貂紙", t:"德國 925 銀貂紙，金屬光澤", d:1, f:"M", grades:[ // 聯美
    {g:"145g",price:230,perBig:110},{g:"210g",price:200,perBig:110},{g:"290g",price:275,perBig:110},{g:"310g",price:275,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保大麻紙", t:"德國環保大麻紙，可見大麻纖維", d:2, f:"", grades:[ // 聯美
    {g:"120g",price:84,perBig:110},{g:"320g",price:210,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保無漂紙", t:"德國環保無漂紙，原色纖維", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:38,perBig:110},{g:"300g",price:84,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保金豔紙", t:"德國環保金豔紙，金屬光澤", d:1, f:"M", grades:[ // 聯美
    {g:"310g",price:255,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國再生環保紙", t:"德國再生環保紙（Gmund Used），再生纖維點", d:1, f:"", grades:[ // 聯美
    {g:"120g",price:62,perBig:110},{g:"300g",price:165,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保啤酒花紙", t:"德國環保啤酒花紙，含啤酒花渣纖維點", d:2, f:"", grades:[ // 聯美
    {g:"250g",price:125,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國生物循環紙", t:"德國生物循環紙，自然纖維", d:1, f:"", grades:[ // 聯美
    {g:"300g",price:75,perBig:110},{g:"600g",price:370,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國再生環保隕紋紙", t:"德國再生隕紋紙，斑點紋", d:2, f:"", grades:[ // 聯美
    {g:"130g",price:100,perBig:110},{g:"310g",price:190,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國環保砂岩紙", t:"德國環保砂岩紙，砂岩顆粒質感", d:2, f:"", grades:[ // 聯美
    {g:"100g",price:75,perBig:110},{g:"120g",price:85,perBig:110},{g:"300g",price:170,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國馬諦斯環保棉紙", t:"德國馬諦斯環保棉紙，棉質紋理", d:2, f:"", grades:[ // 聯美
    {g:"120g",price:70,perBig:90},{g:"350g",price:184,perBig:90}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"德國再生環保美紋紙", t:"德國再生美紋紙，壓紋", d:2, f:"", grades:[ // 聯美
    {g:"310g",price:170,perBig:110}
  ]},
  { v:"聯美紙業", grp:"環保／再生紙", name:"法國高級再生香榭紙", t:"法國高級再生香榭紙，細緻", d:1, f:"", grades:[ // 聯美
    {g:"330g",price:130,perBig:110}
  ]},
  { v:"長瑩國際", grp:"銅版紙", name:"日光雪銅紙", t:"日光雪銅紙，霧面銅版", d:0, f:"C", grades:[ // 長瑩
    {g:"105g",price:7.2,perBig:143},{g:"128g",price:8.7,perBig:143},{g:"157g",price:10.66,perBig:143}
  ]},
  { v:"長瑩國際", grp:"銅版紙", name:"日本王子A1雪銅", t:"日本王子 A1 雪銅，霧面銅版", d:0, f:"C", grades:[ // 長瑩
    {g:"128g",price:5.72,perBig:90},{g:"157g",price:10.66,perBig:143},{g:"186g",price:12.62,perBig:143},{g:"210g",price:14.26,perBig:143}
  ]},
  { v:"長瑩國際", grp:"銅版紙", name:"彩畫高白銅版紙", t:"彩畫高白銅版紙", d:0, f:"C", grades:[ // 長瑩
    {g:"120g",price:6.58,perBig:143},{g:"150g",price:8.22,perBig:143},{g:"180g",price:9.86,perBig:143},{g:"200g",price:11.34,perBig:143},{g:"250g",price:14.18,perBig:143},{g:"300g",price:17.02,perBig:143}
  ]},
  { v:"長瑩國際", grp:"銅版紙", name:"美雪環保超雪銅", t:"美雪環保超雪銅，霧面銅版", d:0, f:"C", grades:[ // 長瑩
    {g:"150g",price:11.2,perBig:143},{g:"170g",price:12.7,perBig:143},{g:"200g",price:15.4,perBig:143},{g:"250g",price:19.2,perBig:143},{g:"300g",price:23,perBig:143}
  ]},
  { v:"長瑩國際", grp:"銅版紙", name:"美雪環保超特銅", t:"美雪環保超特銅，亮面銅版", d:0, f:"C", grades:[ // 長瑩
    {g:"300g",price:23,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"銅版紙", name:"韓國哥倫布特銅／雪銅", t:"韓國哥倫布特銅/雪銅", d:0, f:"C", grades:[ // 峻揚
    {g:"120g",price:8,perBig:143},{g:"150g",price:10,perBig:143},{g:"180g",price:12,perBig:143},{g:"200g",price:13.2,perBig:143},{g:"250g",price:16.8,perBig:143},{g:"300g",price:20,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"銅版紙", name:"日本雙面鏡銅", t:"日本雙面鏡銅，鏡面高光", d:0, f:"C", grades:[ // 峻揚
    {g:"192g",price:50,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"銅版紙", name:"歐洲象牙超雪銅", t:"歐洲象牙超雪銅", d:0, f:"C", grades:[ // 峻揚
    {g:"135g",price:18.4,perBig:143},{g:"170g",price:23,perBig:143},{g:"250g",price:34,perBig:143},{g:"300g",price:32,perBig:110}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"IT皇家超特", t:"IT 皇家超特，亮面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"150g",price:11.2,perBig:143},{g:"170g",price:12.7,perBig:143},{g:"200g",price:15,perBig:143},{g:"250g",price:18.8,perBig:143},{g:"300g",price:14.8,perBig:90}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"IT皇家超雪", t:"IT 皇家超雪，霧面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"150g",price:11.2,perBig:143},{g:"170g",price:12.7,perBig:143},{g:"200g",price:15,perBig:143},{g:"250g",price:13.1,perBig:90},{g:"300g",price:22.3,perBig:143}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"環保超特", t:"環保超特，亮面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"105g",price:7.2,perBig:143},{g:"128g",price:8.8,perBig:143},{g:"157g",price:10.8,perBig:143}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"環保超雪", t:"環保超雪，霧面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"105g",price:7.2,perBig:143},{g:"128g",price:8.8,perBig:143},{g:"157g",price:10.8,perBig:143}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"亮彩特銅", t:"亮彩特銅，亮面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"150g",price:5.64,perBig:90},{g:"170g",price:9.02,perBig:143},{g:"200g",price:7.22,perBig:90},{g:"250g",price:9.02,perBig:90}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"亮彩雪銅", t:"亮彩雪銅，霧面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"200g",price:11.02,perBig:143},{g:"250g",price:9.7,perBig:90},{g:"300g",price:16.5,perBig:143}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"霧面特雪", t:"霧面特雪，霧面銅版", d:0, f:"C", grades:[ // 大亞
    {g:"105g",price:7.2,perBig:143},{g:"128g",price:8.8,perBig:143},{g:"157g",price:10.8,perBig:143},{g:"190g",price:16.4,perBig:143},{g:"230g",price:19.8,perBig:143},{g:"260g",price:22.4,perBig:143}
  ]},
  { v:"大亞紙業", grp:"銅版紙", name:"日本銅西", t:"日本銅西，單面塗佈白卡", d:0, f:"C", grades:[ // 大亞
    {g:"190g",price:13,perBig:143},{g:"210g",price:14.4,perBig:143},{g:"230g",price:15.8,perBig:143},{g:"260g",price:17.8,perBig:143},{g:"310g",price:21.2,perBig:143},{g:"360g",price:24.8,perBig:143},{g:"420g",price:28.8,perBig:143}
  ]},
  { v:"聯美紙業", grp:"銅版紙", name:"萊卡超特", t:"萊卡超特，亮面銅版", d:0, f:"C", grades:[ // 聯美
    {g:"115g",price:5.7,perBig:90},{g:"130g",price:10.1,perBig:143},{g:"150g",price:16,perBig:143},{g:"170g",price:18.1,perBig:143},{g:"200g",price:14,perBig:90},{g:"250g",price:18.7,perBig:90},{g:"300g",price:31.9,perBig:143},{g:"350g",price:40.9,perBig:143},{g:"400g",price:47.1,perBig:143}
  ]},
  { v:"聯美紙業", grp:"銅版紙", name:"萊卡亮雪", t:"萊卡亮雪，銅版", d:0, f:"C", grades:[ // 聯美
    {g:"100g",price:7.5,perBig:143},{g:"115g",price:5.7,perBig:90},{g:"135g",price:9.6,perBig:90},{g:"150g",price:16,perBig:143},{g:"170g",price:18.1,perBig:143},{g:"200g",price:21.4,perBig:143},{g:"250g",price:26.9,perBig:143},{g:"300g",price:31.9,perBig:143}
  ]},
  { v:"聯美紙業", grp:"銅版紙", name:"萊卡超白超雪銅", t:"萊卡超白超雪銅", d:0, f:"C", grades:[ // 聯美
    {g:"150g",price:18.7,perBig:143},{g:"170g",price:21.1,perBig:143},{g:"200g",price:24.8,perBig:143},{g:"250g",price:30.9,perBig:143},{g:"300g",price:37.3,perBig:143},{g:"350g",price:44,perBig:143}
  ]},
  { v:"長瑩國際", grp:"描圖紙", name:"義大利描圖紙", t:"義大利描圖紙，半透明", d:0, f:"T", grades:[ // 長瑩
    {g:"73g",price:29,perBig:143},{g:"90g",price:35,perBig:143},{g:"112g",price:44,perBig:143},{g:"145g",price:58,perBig:143},{g:"180g",price:78,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"描圖紙", name:"描圖紙", t:"描圖紙，半透明", d:0, f:"T", grades:[ // 峻揚
    {g:"70g",price:20,perBig:143},{g:"90g",price:25,perBig:143},{g:"110g",price:30,perBig:143},{g:"140g",price:42,perBig:143},{g:"180g",price:57,perBig:143},{g:"230g",price:110,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"描圖紙", name:"彩色描圖紙（黑）", t:"黑色描圖紙，半透明", d:0, f:"T", grades:[ // 峻揚
    {g:"90g",price:80,perBig:110}
  ]},
  { v:"聯美紙業", grp:"描圖紙", name:"美國描圖紙", t:"美國描圖紙，半透明", d:0, f:"T", grades:[ // 聯美
    {g:"64g",price:16,perBig:81}
  ]},
  { v:"長瑩國際", grp:"和紙", name:"日本雲龍和紙", t:"日本雲龍和紙，長纖維雲紋、輕薄", d:3, f:"W", grades:[ // 長瑩
    {g:"75g",price:76.19,perBig:143},{g:"240g",price:133.33,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"和風紙", t:"和風紙，和紙纖維感", d:2, f:"W", grades:[ // 峻揚
    {g:"70g",price:45,perBig:143},{g:"90g",price:80,perBig:143},{g:"105g",price:65,perBig:143},{g:"135g",price:80,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"和風之花彩", t:"和風之花彩，含花瓣纖維", d:2, f:"W", grades:[ // 峻揚
    {g:"90g",price:100,perBig:80}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"雙面和風卡", t:"雙面和風卡，和紙纖維感", d:2, f:"W", grades:[ // 峻揚
    {g:"200g",price:150,perBig:90}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"鳳羽紙", t:"鳳羽紙，和紙纖維", d:2, f:"W", grades:[ // 峻揚
    {g:"70g",price:70,perBig:143},{g:"90g",price:140,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"彩光紙", t:"彩光紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"80g",price:120,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"雨音紙", t:"雨音紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"70g",price:120,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"柳絲紙", t:"柳絲紙，柳絲長纖維", d:3, f:"W", grades:[ // 峻揚
    {g:"240g",price:200,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"紅梅紙", t:"紅梅紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"95g",price:180,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"雪菊紙", t:"雪菊紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"100g",price:130,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"稻禾紙", t:"稻禾紙，稻草纖維明顯", d:3, f:"W", grades:[ // 峻揚
    {g:"95g",price:150,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"紅花染紙", t:"紅花染紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"90g",price:200,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"高砂紙", t:"高砂紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"90g",price:60,perBig:90}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"杉皮紙", t:"杉皮紙，含杉樹皮、粗獷", d:3, f:"W", grades:[ // 峻揚
    {g:"100g",price:150,perBig:143}
  ]},
  { v:"峻揚紙業", grp:"和紙", name:"京都紙", t:"京都紙，和紙", d:2, f:"W", grades:[ // 峻揚
    {g:"150g",price:150,perBig:143}
  ]},
  // ===== 鑫天力紙業官網牌價（2026-12-04 全抓 76 款：每克數取最高色號價、令價÷500、刪除線＝停產/舊價不採用、自動選每張名片最省大紙）=====
  // 正本：營運部/紙張牌價-鑫天利紙業.md；item＝官網 view-product.php?item= 編號
  { v:"鑫天力紙業", grp:"美術紙", name:"日本里紙", t:"羊絨般溫暖的絨面手感，四季中性色", d:1, f:"", grades:[ // 鑫天力 item=146
    {g:"116g",price:69,perBig:143},{g:"198g",price:125,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"砂感紙", t:"模擬砂岩結晶質地，冷靜、有份量感", d:2, f:"", grades:[ // 鑫天力 item=331
    {g:"116g",price:70,perBig:143},{g:"198g",price:116,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"色彩計劃 Tenko", t:"高級未塗佈彩色紙，100% 木漿手感，全系列 18 色", d:1, f:"", grades:[ // 鑫天力 item=160
    {g:"110g",price:51,perBig:143},{g:"300g",price:114,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"絨綿紙", t:"絨棉般觸感、高蓬鬆，打凸壓痕效果好", d:1, f:"", grades:[ // 鑫天力 item=167
    {g:"240g",price:110,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"雲萱紙", t:"紙質柔軟、自然交叉紋理，古典優雅", d:2, f:"", grades:[ // 鑫天力 item=213
    {g:"128g",price:50,perBig:143},{g:"186g",price:74,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"絨皮紙", t:"義大利絨皮紙，細緻絨面觸感", d:1, f:"", grades:[ // 鑫天力 item=5
    {g:"120g",price:90,perBig:120},{g:"250g",price:180,perBig:120},{g:"360g",price:260,perBig:120}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"鄉村紙（鑫天力）", t:"手工紙般的稻穗纖維紋理，古樸質感", d:2, f:"", grades:[ // 鑫天力 item=31
    {g:"120g",price:32,perBig:143},{g:"220g",price:59,perBig:143},{g:"300g",price:78,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"金碧紙", t:"雙面金屬珠光", d:0, f:"M", grades:[ // 鑫天力 item=94
    {g:"120g",price:26,perBig:90},{g:"200g",price:35,perBig:90},{g:"285g",price:94,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"金碧彩幻", t:"單面珍珠塗層，天然珠光", d:0, f:"M", grades:[ // 鑫天力 item=297
    {g:"350g",price:55,perBig:143},{g:"400g",price:62,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"星幻紙（鑫天力）", t:"光澤亮麗的珠光表面，閃爍奢華感", d:0, f:"M", grades:[ // 鑫天力 item=296
    {g:"120g",price:34,perBig:143},{g:"150g",price:36,perBig:143},{g:"200g",price:40,perBig:143},{g:"250g",price:46,perBig:143},{g:"290g",price:58,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"星光紙", t:"星光閃爍的珠光紙", d:0, f:"M", grades:[ // 鑫天力 item=322
    {g:"120g",price:44,perBig:143},{g:"240g",price:74,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"珍珠卡", t:"珍珠光澤卡，表面不吸墨（印刷需先打樣）", d:0, f:"M", grades:[ // 鑫天力 item=299
    {g:"250g",price:46,perBig:143},{g:"350g",price:66,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"雅斯紙", t:"金屬質感、高級科技感", d:0, f:"M", grades:[ // 鑫天力 item=215
    {g:"120g",price:46,perBig:143},{g:"250g",price:94,perBig:143},{g:"350g",price:150,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"柔美雅", t:"細緻柔和的美術紙", d:1, f:"", grades:[ // 鑫天力 item=313
    {g:"120g",price:28,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"霧霜紙", t:"表面如古代羊皮紙般朦朧的半透明霧面", d:0, f:"T", grades:[ // 鑫天力 item=178
    {g:"90g",price:50,perBig:110},{g:"110g",price:60,perBig:110},{g:"160g",price:90,perBig:110},{g:"230g",price:126,perBig:110}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"格蘭棉紗", t:"半透明霧網薄紙，透明、柔軟、輕盈", d:0, f:"T", grades:[ // 鑫天力 item=194
    {g:"70g",price:63,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"流星羽", t:"東方韻味薄紙，紙面融入彩色短絲纖維", d:1, f:"W", grades:[ // 鑫天力 item=206
    {g:"75g",price:63,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"毛氈紙", t:"毛氈紋理、白度高、挺度極高", d:2, f:"", grades:[ // 鑫天力 item=220
    {g:"128g",price:46,perBig:110},{g:"200g",price:65,perBig:110},{g:"250g",price:83,perBig:110},{g:"300g",price:98,perBig:110},{g:"350g",price:120,perBig:110}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"再生棉紙", t:"含棉花纖維與再生纖維，手感明顯", d:1, f:"", grades:[ // 鑫天力 item=279
    {g:"120g",price:43,perBig:110},{g:"180g",price:63,perBig:110},{g:"250g",price:92,perBig:110},{g:"360g",price:132,perBig:110}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"環保砂皮紙", t:"砂皮紋理，105% 極高白度", d:2, f:"", grades:[ // 鑫天力 item=282
    {g:"135g",price:30,perBig:143},{g:"180g",price:35,perBig:143},{g:"220g",price:40,perBig:143},{g:"270g",price:50,perBig:143},{g:"350g",price:62,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"砂皮紙", t:"砂紙般的粗糙觸感，手摸細膩不刮手", d:2, f:"", grades:[ // 鑫天力 item=294
    {g:"130g",price:68,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"荒目紙", t:"荒目粗紋（Wild 系列），自然手感", d:2, f:"", grades:[ // 鑫天力 item=330
    {g:"120g",price:30,perBig:143},{g:"150g",price:35,perBig:143},{g:"220g",price:45,perBig:143},{g:"300g",price:60,perBig:143},{g:"360g",price:70,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"千草麻紙（馬糞紙）", t:"稻草、麥稈混麻漿製成，土壁般粗糙質樸", d:3, f:"", grades:[ // 鑫天力 item=332
    {g:"120g",price:55,perBig:143},{g:"220g",price:76,perBig:143},{g:"320g",price:100,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"無痕™ 紙", t:"單面生物基塗層，耐髒耐污防水潑（可替代上膜）", d:1, f:"C", grades:[ // 鑫天力 item=289
    {g:"125g",price:26,perBig:143},{g:"250g",price:38,perBig:143},{g:"300g",price:50,perBig:143},{g:"350g",price:60,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"畫布紙", t:"竹尾 Tant 雙面壓紋（畫布紋），柔和半透感", d:2, f:"", grades:[ // 鑫天力 item=305
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"緞帶紙", t:"竹尾 Tant 雙面壓紋（緞帶紋）", d:2, f:"", grades:[ // 鑫天力 item=307
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"京莎紙", t:"竹尾 Tant 雙面壓紋（京莎紋）", d:2, f:"", grades:[ // 鑫天力 item=308
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"沙岩紙", t:"竹尾 Tant 雙面壓紋（沙岩紋）", d:2, f:"", grades:[ // 鑫天力 item=309
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"竹花紙", t:"竹尾 Tant 雙面壓紋（竹花紋）", d:2, f:"", grades:[ // 鑫天力 item=310
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"漣漪紙", t:"竹尾 Tant 雙面壓紋（漣漪紋）", d:2, f:"", grades:[ // 鑫天力 item=311
    {g:"116g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"岩革紙", t:"Leathac 皮革壓紋", d:2, f:"", grades:[ // 鑫天力 item=306
    {g:"116g",price:49,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"雲紋紙", t:"雲紋壓紋（110g 薄紙，多用於裱貼）", d:2, f:"", grades:[ // 鑫天力 item=16
    {g:"110g",price:30,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"雲彩紙", t:"雲彩紋（110g 薄紙，多用於裱貼）", d:1, f:"", grades:[ // 鑫天力 item=210
    {g:"110g",price:30,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"浮雕紙", t:"浮雕壓紋，微凸不規則觸感（多用於裱貼）", d:2, f:"", grades:[ // 鑫天力 item=211
    {g:"110g",price:30,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"皺紋紙", t:"皺褶紋理（110g 薄紙，多用於裱貼）", d:3, f:"", grades:[ // 鑫天力 item=21
    {g:"110g",price:38,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"月光星鑽", t:"鑽紋隨光源變換閃爍（多用於裱貼）", d:2, f:"M", grades:[ // 鑫天力 item=34
    {g:"120g",price:40,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"圓盾充皮紙", t:"仿皮革壓紋充皮紙（多用於裱貼）", d:2, f:"", grades:[ // 鑫天力 item=36
    {g:"120g",price:39,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"貝絲特", t:"粗獷紋路、長纖韌度佳，20 色（多用於裱貼）", d:3, f:"", grades:[ // 鑫天力 item=65
    {g:"110g",price:39,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"菱格紋", t:"菱格壓紋（多用於裱貼）", d:2, f:"", grades:[ // 鑫天力 item=66
    {g:"110g",price:39,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"時尚風格", t:"花紋壓紋（多用於裱貼）", d:2, f:"", grades:[ // 鑫天力 item=67
    {g:"120g",price:40,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"美術紙", name:"晶彩紙", t:"珍珠般華麗光澤，留白處最能展現珠光", d:0, f:"M", grades:[ // 鑫天力 item=315
    {g:"120g",price:38,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"美雪象牙紙", t:"象牙紙，白淨平滑、挺度佳", d:0, f:"", grades:[ // 鑫天力 item=10
    {g:"90g",price:15,perBig:143},{g:"120g",price:20,perBig:143},{g:"150g",price:24,perBig:143},{g:"200g",price:30,perBig:143},{g:"230g",price:36,perBig:143},{g:"270g",price:44,perBig:143},{g:"300g",price:50,perBig:143},{g:"360g",price:55,perBig:143},{g:"420g",price:64,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"萊妮紙（鑫天力）", t:"十字細紋（萊妮紋），經典專業", d:1, f:"", grades:[ // 鑫天力 item=41
    {g:"90g",price:16,perBig:143},{g:"120g",price:15,perBig:90},{g:"150g",price:18,perBig:90},{g:"180g",price:32,perBig:143},{g:"240g",price:38,perBig:143},{g:"270g",price:42,perBig:143},{g:"300g",price:48,perBig:143},{g:"360g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"水彩紙", t:"原生纖維手感的水彩紋，質地硬挺", d:2, f:"", grades:[ // 鑫天力 item=159
    {g:"120g",price:15,perBig:90},{g:"150g",price:18,perBig:90},{g:"180g",price:32,perBig:143},{g:"240g",price:38,perBig:143},{g:"270g",price:42,perBig:143},{g:"300g",price:48,perBig:143},{g:"360g",price:56,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"粉紙", t:"粉面手感特殊塗層，印刷色彩好", d:0, f:"C", grades:[ // 鑫天力 item=84
    {g:"120g",price:18,perBig:143},{g:"150g",price:23,perBig:143},{g:"200g",price:30,perBig:143},{g:"250g",price:37,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"薩米紙", t:"輕塗紙，紙基扎實、印後油墨有光澤", d:0, f:"C", grades:[ // 鑫天力 item=85
    {g:"100g",price:14,perBig:143},{g:"120g",price:17,perBig:143},{g:"140g",price:20,perBig:143},{g:"170g",price:23,perBig:143},{g:"200g",price:27,perBig:143},{g:"240g",price:33,perBig:143},{g:"290g",price:41,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"透和工紙", t:"正面光滑好印、背面粗糙纖維感", d:1, f:"", grades:[ // 鑫天力 item=318
    {g:"60g",price:17,perBig:143},{g:"80g",price:25,perBig:143},{g:"100g",price:30,perBig:143},{g:"120g",price:35,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"古藏紙", t:"書寫用紙，適合筆記本、票券", d:0, f:"", grades:[ // 鑫天力 item=303
    {g:"85g",price:20,perBig:110},{g:"100g",price:28,perBig:110}
  ]},
  { v:"鑫天力紙業", grp:"文化／印書用紙", name:"文庫紙", t:"柔軟的白色書寫內頁紙（官網註：以當下價格為主）", d:0, f:"", grades:[ // 鑫天力 item=328
    {g:"75g",price:9.6,perBig:143},{g:"85g",price:11.12,perBig:143},{g:"105g",price:14.4,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"極卡（金貝）", t:"美術級透心黑卡，黑度濃且均勻", d:0, f:"", grades:[ // 鑫天力 item=301,205
    {g:"120g",price:24,perBig:143},{g:"200g",price:35,perBig:143},{g:"240g",price:43,perBig:143},{g:"360g",price:65,perBig:143},{g:"480g",price:82,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"紅卡（金貝）", t:"金貝系列透心色卡（紅）", d:0, f:"", grades:[ // 鑫天力 item=300,196
    {g:"120g",price:24,perBig:143},{g:"180g",price:35,perBig:143},{g:"240g",price:43,perBig:143},{g:"360g",price:65,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"檀棕紙（金貝）", t:"金貝系列透心色卡（檀棕）", d:0, f:"", grades:[ // 鑫天力 item=312
    {g:"120g",price:24,perBig:143},{g:"180g",price:35,perBig:143},{g:"240g",price:43,perBig:143},{g:"360g",price:65,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"厚森黑卡 EcoBlack", t:"再生黑卡，紙質細膩，適合燙金", d:0, f:"", grades:[ // 鑫天力 item=290
    {g:"110g",price:22,perBig:143},{g:"250g",price:38,perBig:143},{g:"300g",price:46,perBig:143},{g:"350g",price:54,perBig:143},{g:"400g",price:62,perBig:143},{g:"450g",price:70,perBig:143},{g:"700g",price:110,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"川映白卡", t:"塗佈美術白卡，白度 97%，色彩還原佳", d:0, f:"C", grades:[ // 鑫天力 item=324
    {g:"270g",price:43,perBig:143},{g:"330g",price:53,perBig:143},{g:"390g",price:63,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"天香卡", t:"單面微塗藝術卡，手感溫潤蓬鬆", d:0, f:"C", grades:[ // 鑫天力 item=226
    {g:"180g",price:57,perBig:143},{g:"240g",price:75,perBig:143},{g:"280g",price:86,perBig:143},{g:"310g",price:95,perBig:143},{g:"350g",price:108,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"環保減量厚感紙", t:"未漂白、高挺度耐折（270g 有 350g 的挺度）", d:1, f:"", grades:[ // 鑫天力 item=224
    {g:"170g",price:28,perBig:143},{g:"240g",price:30,perBig:143},{g:"270g",price:40,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"松賀卡 Ns Ball", t:"新聞紙回收再生灰卡，高挺度、紙面乾淨", d:0, f:"", grades:[ // 鑫天力 item=204
    {g:"350g",price:44,perBig:143},{g:"450g",price:55,perBig:143},{g:"550g",price:66,perBig:143},{g:"650g",price:78,perBig:143},{g:"750g",price:90,perBig:143},{g:"850g",price:110,perBig:143},{g:"950g",price:120,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"典藏卡", t:"無漂白原木漿厚卡（最厚 2mm）", d:0, f:"", grades:[ // 鑫天力 item=302
    {g:"350g",price:44,perBig:143},{g:"700g",price:88,perBig:143},{g:"1400g",price:180,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"卡紙／厚卡", name:"樹纖紙", t:"樹纖厚紙板，適合吊牌、杯墊", d:1, f:"", grades:[ // 鑫天力 item=298,122,317
    {g:"340g",price:74,perBig:143},{g:"450g",price:110,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"月石紙 MS", t:"日本 100% 再生卡紙，石紋質感（批次間略有色差）", d:1, f:"", grades:[ // 鑫天力 item=145
    {g:"230g",price:50,perBig:143},{g:"270g",price:60,perBig:143},{g:"310g",price:70,perBig:143},{g:"350g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"八番卡 EA", t:"日本 100% 再生卡紙（批次間略有色差）", d:1, f:"", grades:[ // 鑫天力 item=149
    {g:"230g",price:50,perBig:143},{g:"270g",price:60,perBig:143},{g:"310g",price:70,perBig:143},{g:"350g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"樂陶紙 Clay", t:"日本 100% 再生卡紙，陶土般質樸（批次間略有色差）", d:1, f:"", grades:[ // 鑫天力 item=161
    {g:"270g",price:60,perBig:143},{g:"310g",price:70,perBig:143},{g:"350g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"日石紙 Silver wall", t:"日本 100% 再生紙，帶紫調的灰色（批次間略有色差）", d:1, f:"", grades:[ // 鑫天力 item=162
    {g:"230g",price:50,perBig:143},{g:"270g",price:60,perBig:143},{g:"310g",price:70,perBig:143},{g:"350g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"三賀杉（炭／銅／石黃）", t:"日本再生卡紙，正反兩面不同色（批次間略有色差）", d:1, f:"", grades:[ // 鑫天力 item=201,202,203
    {g:"270g",price:70,perBig:143},{g:"310g",price:80,perBig:143},{g:"350g",price:90,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"再生新白 RW", t:"牛奶盒長纖維再生紙板，白色", d:1, f:"", grades:[ // 鑫天力 item=198
    {g:"350g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"再生雲棕 GB", t:"正面奶泡白、背面咖啡棕的再生紙板", d:1, f:"", grades:[ // 鑫天力 item=199
    {g:"350g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"再生碎彩 GA", t:"清酒紙盒再生紙板，背面可見再生紙漿紋理", d:1, f:"", grades:[ // 鑫天力 item=200
    {g:"380g",price:80,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"大和田 Field", t:"混入球場草皮的再生紙板", d:1, f:"", grades:[ // 鑫天力 item=277
    {g:"270g",price:70,perBig:143},{g:"350g",price:90,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"植纖紙 RG", t:"再生長纖維＋植物農廢細粒，奶油色", d:1, f:"", grades:[ // 鑫天力 item=278
    {g:"350g",price:80,perBig:143},{g:"400g",price:90,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"海苔卡", t:"中層混竹炭粉的再生紙板，可除臭", d:1, f:"", grades:[ // 鑫天力 item=295
    {g:"310g",price:72,perBig:143},{g:"350g",price:76,perBig:143},{g:"400g",price:86,perBig:143},{g:"450g",price:96,perBig:143},{g:"500g",price:110,perBig:143},{g:"600g",price:130,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"再生雪板 SB", t:"730g／1mm 白色再生紙板，堅固耐用", d:0, f:"", grades:[ // 鑫天力 item=286
    {g:"730g",price:148,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"灰芯 Refibre™", t:"100% 再生灰芯紙板，經濟環保", d:0, f:"", grades:[ // 鑫天力 item=287
    {g:"350g",price:30,perBig:143},{g:"400g",price:36,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"環保／再生紙", name:"木芯 Refibre™", t:"一面灰、一面牛皮色的再生紙板", d:0, f:"", grades:[ // 鑫天力 item=288
    {g:"380g",price:35,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"描圖紙", name:"英國描圖紙", t:"半透明描圖紙", d:0, f:"T", grades:[ // 鑫天力 item=238
    {g:"70g",price:25,perBig:143},{g:"95g",price:29,perBig:143},{g:"110g",price:37,perBig:143},{g:"135g",price:48,perBig:143},{g:"180g",price:65,perBig:143},{g:"230g",price:100,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"和紙", name:"汎紙苑 奉書紙", t:"日本和紙，自然柔和質感", d:1, f:"W", grades:[ // 鑫天力 item=292
    {g:"75g",price:28,perBig:143},{g:"105g",price:38,perBig:143}
  ]},
  { v:"鑫天力紙業", grp:"和紙", name:"抗菌和紙", t:"日本和紙（ZEO MIRAI），抗菌除臭", d:1, f:"W", grades:[ // 鑫天力 item=293,234
    {g:"50g",price:52,perBig:90},{g:"80g",price:70,perBig:90}
  ]},
  // ===== 承德紙業網路商店牌價（2026-12-14 全抓 cd666.com.tw 常用紙張區 137 品、收 48 款／160 克數檔：全開整包價÷張數＝每張、每克數取最高色號價、同品多尺寸自動選每張名片最省；停產／僅 A3A4／無克數／<100g 不收）=====
  // 正本：營運部/紙張牌價-承德紙業.md；id＝官網 product_d.php?id= 編號（逗號＝同品多頁）
  { v:"承德紙業", grp:"珠光紙", name:"星幻紙／炫光紙", t:"珠光塗佈；星幻不閃色、炫光左右搖會閃黃光，同價", d:0, f:"M", grades:[ // 承德 id=8202,817
    {g:"120g",price:32.5,perBig:143},{g:"150g",price:37.5,perBig:143},{g:"190g",price:45,perBig:143},{g:"230g",price:50,perBig:143},{g:"270g",price:60,perBig:143},{g:"300g",price:75,perBig:143}
  ]},
  { v:"承德紙業", grp:"珠光紙", name:"彩色星幻紙", t:"彩色珠光，三層塗工不掉粉", d:0, f:"M", grades:[ // 承德 id=941,945
    {g:"120g",price:50,perBig:143},{g:"250g",price:90,perBig:143}
  ]},
  { v:"承德紙業", grp:"珠光紙", name:"銀星紙", t:"有色星幻（銀星紙）", d:0, f:"M", grades:[ // 承德 id=6095
    {g:"120g",price:28,perBig:143},{g:"250g",price:64,perBig:143}
  ]},
  { v:"承德紙業", grp:"珠光紙", name:"義大利星幻紙", t:"歐規 72×102；120g 單面、200g／285g 雙面塗佈", d:0, f:"M", grades:[ // 承德 id=957,961,965
    {g:"120g",price:60,perBig:120},{g:"200g",price:80,perBig:120},{g:"250g",price:120,perBig:120},{g:"285g",price:100,perBig:120}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"白色西卡紙", t:"純白多用途，硬度適中", d:0, f:"", grades:[ // 承德 id=821
    {g:"150g",price:15,perBig:143},{g:"200g",price:16,perBig:143},{g:"250g",price:18,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"象牙卡紙", t:"本色白象牙卡，無酸紙", d:0, f:"", grades:[ // 承德 id=6423,7450
    {g:"105g",price:8.5,perBig:143},{g:"120g",price:10,perBig:143},{g:"150g",price:14,perBig:143},{g:"180g",price:22,perBig:143},{g:"220g",price:26,perBig:143},{g:"270g",price:32,perBig:143},{g:"300g",price:35,perBig:143},{g:"340g",price:40,perBig:143},{g:"430g",price:55,perBig:143},{g:"470g",price:58,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"淺米色象牙卡", t:"100% 純木漿，紙色微米、手感細膩", d:0, f:"", grades:[ // 承德 id=1041
    {g:"120g",price:14,perBig:143},{g:"150g",price:16,perBig:143},{g:"180g",price:20,perBig:143},{g:"220g",price:24,perBig:143},{g:"270g",price:32,perBig:143},{g:"300g",price:36,perBig:143},{g:"340g",price:40,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"歐洲象牙厚卡", t:"紙面平滑、硬挺（63.5×88.9）", d:0, f:"", grades:[ // 承德 id=1045
    {g:"250g",price:24,perBig:90},{g:"320g",price:30,perBig:90},{g:"370g",price:40,perBig:90},{g:"500g",price:54,perBig:90},{g:"650g",price:70,perBig:90}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"高白鬆厚象牙卡", t:"高蓬鬆比、高白；可燙金打凸軋型（大紙尺寸兩種未分，以 63.5×88.9 保守計）", d:0, f:"", grades:[ // 承德 id=8222
    {g:"120g",price:15,perBig:90},{g:"180g",price:23,perBig:90},{g:"230g",price:29,perBig:90},{g:"300g",price:39,perBig:90},{g:"350g",price:45,perBig:90}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"璀璨卡", t:"2026 專業美術紙（200g 官網標「全開20張300元」疑為10張之誤，取保守值）", d:0, f:"", grades:[ // 承德 id=8217
    {g:"120g",price:17,perBig:143},{g:"160g",price:23,perBig:143},{g:"180g",price:26,perBig:143},{g:"200g",price:30,perBig:143},{g:"230g",price:35,perBig:143},{g:"250g",price:38,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"雪柔象牙卡", t:"白／米兩色", d:0, f:"", grades:[ // 承德 id=8217
    {g:"120g",price:16,perBig:143},{g:"150g",price:20,perBig:143},{g:"190g",price:24,perBig:143},{g:"230g",price:31,perBig:143}
  ]},
  { v:"承德紙業", grp:"再生紙", name:"日本100%再生卡（灰紙板）", t:"100% 再生、紙質純淨堅挺，官網註明適合名片／吊卡（80×110）", d:1, f:"", grades:[ // 承德 id=6545
    {g:"310g",price:25,perBig:143},{g:"350g",price:28,perBig:143},{g:"400g",price:32,perBig:143},{g:"450g",price:35,perBig:143},{g:"500g",price:40,perBig:143},{g:"550g",price:43,perBig:143},{g:"600g",price:48,perBig:143},{g:"650g",price:53,perBig:143},{g:"700g",price:58,perBig:143},{g:"750g",price:60,perBig:143},{g:"800g",price:65,perBig:143},{g:"850g",price:70,perBig:143},{g:"950g",price:75,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"黑卡", t:"100% 原色紙漿，不掉色不沾手", d:0, f:"", grades:[ // 承德 id=1089
    {g:"120g",price:19,perBig:143},{g:"160g",price:24,perBig:143},{g:"200g",price:30,perBig:143},{g:"240g",price:36,perBig:143},{g:"360g",price:50,perBig:143},{g:"480g",price:60,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"紅卡（鮮紅／暗紅）", t:"100% 原色紙漿，不掉色不沾手", d:0, f:"", grades:[ // 承德 id=1097,1101
    {g:"120g",price:19,perBig:143},{g:"180g",price:29,perBig:143},{g:"240g",price:38,perBig:143},{g:"360g",price:50,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"咖啡色卡紙", t:"100% 純木漿，手感細膩", d:0, f:"", grades:[ // 承德 id=1061
    {g:"120g",price:19,perBig:143},{g:"180g",price:24,perBig:143},{g:"240g",price:38,perBig:143},{g:"360g",price:50,perBig:143}
  ]},
  { v:"承德紙業", grp:"色紙", name:"厚磅色紙", t:"台灣製原色不退色；墨綠／橘紅較貴，取最高價", d:0, f:"", grades:[ // 承德 id=7513
    {g:"120g",price:20,perBig:143},{g:"240g",price:64,perBig:143},{g:"360g",price:90,perBig:143}
  ]},
  { v:"承德紙業", grp:"色紙", name:"色紙（160／250磅）", t:"全館美術紙可混搭", d:0, f:"", grades:[ // 承德 id=6827
    {g:"160g",price:33.6,perBig:143},{g:"250g",price:53.6,perBig:143}
  ]},
  { v:"承德紙業", grp:"色紙", name:"麗彩象牙色紙（315／410磅）", t:"31×43 吋（787×1092）厚磅色紙", d:0, f:"", grades:[ // 承德 id=6833
    {g:"315g",price:70,perBig:143},{g:"410g",price:88,perBig:143}
  ]},
  { v:"承德紙業", grp:"色紙", name:"書面紙", t:"原色不退色", d:0, f:"", grades:[ // 承德 id=893,897
    {g:"120g",price:15,perBig:143},{g:"142g",price:18,perBig:143}
  ]},
  { v:"承德紙業", grp:"色紙", name:"色西卡", t:"原色不退色", d:0, f:"", grades:[ // 承德 id=901
    {g:"200g",price:25,perBig:143}
  ]},
  { v:"承德紙業", grp:"色紙", name:"英國色紙", t:"55 色、原生紙漿、FSC、無塗佈霧面（63.5×96.5）；350g 22 色", d:1, f:"", grades:[ // 承德 id=7464,7469,7474,7479,7484,7489
    {g:"135g",price:52,perBig:100},{g:"270g",price:86,perBig:100},{g:"350g",price:116,perBig:100}
  ]},
  { v:"承德紙業", grp:"再生紙", name:"英國再生色紙 100%", t:"100% 再生漿、10 色、無塗佈霧面（官網未註大紙尺寸，以 63.5×96.5 保守計）", d:1, f:"", grades:[ // 承德 id=7454,7494
    {g:"135g",price:56,perBig:100},{g:"270g",price:100,perBig:100}
  ]},
  { v:"承德紙業", grp:"再生紙", name:"英國再生色紙 50%", t:"50% 再生漿、6 色冷色系（72×102）", d:1, f:"", grades:[ // 承德 id=7459,7499
    {g:"120g",price:56,perBig:120},{g:"310g",price:124,perBig:120}
  ]},
  { v:"承德紙業", grp:"色紙", name:"日本色紙", t:"日本進口色紙", d:0, f:"", grades:[ // 承德 id=1221,1225
    {g:"125g",price:24,perBig:143},{g:"155g",price:25,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"雲彩紙（承德）", t:"原色不退色；150g 25 色、185g 18 色", d:1, f:"", grades:[ // 承德 id=8207,8212
    {g:"150g",price:27,perBig:143},{g:"185g",price:37.5,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"丹迪紙", t:"150g 25 色，原色不退色", d:1, f:"", grades:[ // 承德 id=8022
    {g:"150g",price:27,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"粉彩紙", t:"150g 25 色，原色不退色", d:1, f:"", grades:[ // 承德 id=8032
    {g:"150g",price:27,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"彩色萊妮紙", t:"萊妮直紋、原色不退色（120g 薄厚兩款取較高價）", d:2, f:"", grades:[ // 承德 id=849,933,1577
    {g:"120g",price:25,perBig:143},{g:"200g",price:35,perBig:143},{g:"240g",price:40,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"義大利水彩紙", t:"畫圖用水彩紙，白／米，無酸耐久", d:2, f:"", grades:[ // 承德 id=8227
    {g:"140g",price:42,perBig:143},{g:"200g",price:60,perBig:143},{g:"250g",price:74,perBig:143},{g:"300g",price:90,perBig:143},{g:"350g",price:106,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"瑪芬紙", t:"表面毛糙、原色不退色（官網未註大紙尺寸，以 64×90 保守計）", d:2, f:"", grades:[ // 承德 id=921
    {g:"120g",price:48,perBig:90},{g:"210g",price:80,perBig:90}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"木紋紙", t:"木紋壓紋", d:2, f:"", grades:[ // 承德 id=1265
    {g:"120g",price:21,perBig:143},{g:"240g",price:42,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"白銀點紙", t:"白底銀點", d:1, f:"", grades:[ // 承德 id=1269
    {g:"120g",price:20,perBig:143},{g:"240g",price:40,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"紅黑銀點紙", t:"紅銀點／黑色（黑只有 120g）", d:1, f:"", grades:[ // 承德 id=1273
    {g:"120g",price:26,perBig:143},{g:"180g",price:32,perBig:143},{g:"240g",price:52,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"漢風紙", t:"漢風紋理、10 色", d:1, f:"", grades:[ // 承德 id=1281
    {g:"120g",price:33,perBig:143},{g:"250g",price:60,perBig:143}
  ]},
  { v:"承德紙業", grp:"卡紙", name:"原色卡紙", t:"原色厚卡", d:0, f:"", grades:[ // 承德 id=1281
    {g:"270g",price:60,perBig:143},{g:"298g",price:65,perBig:143},{g:"325g",price:55,perBig:143}
  ]},
  { v:"承德紙業", grp:"和紙", name:"雲龍紙", t:"雲龍纖維紋（75g 太薄未收）", d:2, f:"W", grades:[ // 承德 id=1285
    {g:"120g",price:48,perBig:143}
  ]},
  { v:"承德紙業", grp:"和紙", name:"金莎紙", t:"日本紙專區，紙中帶金點", d:1, f:"W", grades:[ // 承德 id=1245
    {g:"100g",price:55,perBig:143},{g:"190g",price:95,perBig:143}
  ]},
  { v:"承德紙業", grp:"和紙", name:"日本金莎紙", t:"抄紙時加入金點／銀點（非印刷）", d:1, f:"W", grades:[ // 承德 id=7364
    {g:"240g",price:86,perBig:143}
  ]},
  { v:"承德紙業", grp:"和紙", name:"日本金龍紙", t:"抄紙時加入金色紙絲（非印刷）", d:1, f:"W", grades:[ // 承德 id=7354
    {g:"240g",price:86,perBig:143}
  ]},
  { v:"承德紙業", grp:"牛皮紙", name:"牛皮厚卡", t:"牛皮厚卡（需加 LINE 下單）；有 78×109／88×119 兩尺寸，自動取較省", d:1, f:"", grades:[ // 承德 id=993,7523
    {g:"280g",price:35,perBig:168},{g:"320g",price:38,perBig:168},{g:"350g",price:39,perBig:168},{g:"380g",price:42,perBig:168},{g:"420g",price:38,perBig:143},{g:"460g",price:40,perBig:143},{g:"500g",price:50,perBig:168}
  ]},
  { v:"承德紙業", grp:"牛皮紙", name:"赤牛皮紙", t:"赤牛皮（85g 以下太薄未收）", d:1, f:"", grades:[ // 承德 id=1001
    {g:"100g",price:8,perBig:143},{g:"120g",price:9,perBig:143},{g:"160g",price:11,perBig:143}
  ]},
  { v:"承德紙業", grp:"牛皮紙", name:"白牛皮紙", t:"白牛皮", d:1, f:"", grades:[ // 承德 id=1005
    {g:"100g",price:8,perBig:143},{g:"120g",price:9,perBig:143},{g:"140g",price:10,perBig:143},{g:"160g",price:11,perBig:143}
  ]},
  { v:"承德紙業", grp:"牛皮紙", name:"佶黃牛皮紙", t:"佶黃色牛皮", d:1, f:"", grades:[ // 承德 id=1009
    {g:"120g",price:12,perBig:143}
  ]},
  { v:"承德紙業", grp:"再生紙", name:"環保再生紙", t:"添加再生漿", d:0, f:"", grades:[ // 承德 id=1129
    {g:"100g",price:6,perBig:143},{g:"120g",price:7,perBig:143},{g:"147g",price:9,perBig:143}
  ]},
  { v:"承德紙業", grp:"再生紙", name:"再生棉絮紙", t:"50% 再生漿、棉絮感", d:1, f:"", grades:[ // 承德 id=1133
    {g:"120g",price:29,perBig:143},{g:"200g",price:55,perBig:143},{g:"300g",price:68,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"骨紋紙", t:"骨紋壓紋，白／米／粉紅", d:1, f:"", grades:[ // 承德 id=6179
    {g:"100g",price:7,perBig:143},{g:"120g",price:8.5,perBig:143}
  ]},
  { v:"承德紙業", grp:"美術紙", name:"棉絲紙", t:"葡萄牙製、無氯漂白無酸", d:1, f:"", grades:[ // 承德 id=6845
    {g:"180g",price:36,perBig:143},{g:"240g",price:50,perBig:143},{g:"280g",price:60,perBig:143}
  ]},
  { v:"承德紙業", grp:"描圖紙", name:"英國描圖紙（承德）", t:"半透明，FDA 食品接觸認證（112g 以下偏薄）", d:0, f:"T", grades:[ // 承德 id=8232,6893
    {g:"112g",price:37,perBig:143},{g:"145g",price:48,perBig:143},{g:"180g",price:66,perBig:143}
  ]},
  // ===== 亮明紙品價目表（2026-12-26 老闆提供，表定日期 115.07.26；收 82 款／247 克數檔）=====
  // 正本：營運部/紙張牌價-亮明紙品.md
  { v:"亮明紙品", grp:"美術紙", name:"原粹", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 1
    {g:"120g",price:67,perBig:120},{g:"180g",price:103,perBig:120},{g:"250g",price:138,perBig:120}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"夏綠蒂（亮明）", t:"壓紋美術紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 2
    {g:"110g",price:59,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"藍眼淚", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 3
    {g:"130g",price:17,perBig:90},{g:"170g",price:23,perBig:90},{g:"250g",price:34,perBig:90},{g:"300g",price:48,perBig:90}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"芙蕾雅", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 3
    {g:"120g",price:36,perBig:143},{g:"200g",price:61,perBig:143},{g:"240g",price:73,perBig:143},{g:"300g",price:94,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"米蘭卡", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 4
    {g:"120g",price:48,perBig:120},{g:"180g",price:73,perBig:120},{g:"250g",price:113,perBig:120},{g:"360g",price:163,perBig:120}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"月嬋紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 5
    {g:"115g",price:73,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"絪彩紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 5
    {g:"110g",price:61,perBig:143},{g:"180g",price:82,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"凡賽斯（亮明）", t:"壓紋美術紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 6
    {g:"130g",price:44,perBig:110},{g:"190g",price:63,perBig:110},{g:"250g",price:84,perBig:110},{g:"300g",price:100,perBig:110},{g:"350g",price:117,perBig:110}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"美琳紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 6
    {g:"120g",price:34,perBig:120},{g:"170g",price:48,perBig:120},{g:"210g",price:61,perBig:120},{g:"260g",price:75,perBig:120},{g:"350g",price:103,perBig:120}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"莎瑪特", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 7
    {g:"115g",price:21,perBig:90},{g:"150g",price:28,perBig:90},{g:"230g",price:53,perBig:90},{g:"300g",price:65,perBig:90}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"淳紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 7
    {g:"120g",price:50,perBig:143},{g:"210g",price:90,perBig:143}
  ]},
  { v:"亮明紙品", grp:"描圖紙", name:"英國描圖紙（亮明）", t:"半透明描圖紙，實際以紙樣為準", d:0, f:"T", grades:[ // 亮明 價目表頁數 8
    {g:"112g",price:50,perBig:143},{g:"145g",price:71,perBig:143},{g:"180g",price:90,perBig:143},{g:"220g",price:173,perBig:143}
  ]},
  { v:"亮明紙品", grp:"描圖紙", name:"特殊描圖紙", t:"半透明描圖紙，特殊款，實際以紙樣為準", d:0, f:"T", grades:[ // 亮明 價目表頁數 8
    {g:"110g",price:82,perBig:110},{g:"160g",price:117,perBig:110},{g:"230g",price:167,perBig:110}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"雪芙紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 9
    {g:"120g",price:25,perBig:90},{g:"150g",price:30,perBig:90},{g:"200g",price:46,perBig:90},{g:"240g",price:55,perBig:90},{g:"300g",price:67,perBig:90}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"語蝶", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 9
    {g:"120g",price:107,perBig:143},{g:"150g",price:132,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"如意卡", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 10
    {g:"270g",price:109,perBig:143},{g:"330g",price:132,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"米絲緹", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 11
    {g:"120g",price:48,perBig:143},{g:"150g",price:61,perBig:143},{g:"210g",price:84,perBig:143},{g:"320g",price:132,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"芙蓉紙（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 12
    {g:"100g",price:17,perBig:143},{g:"120g",price:21,perBig:143},{g:"150g",price:25,perBig:143},{g:"180g",price:30,perBig:143},{g:"200g",price:34,perBig:143},{g:"250g",price:42,perBig:143},{g:"300g",price:50,perBig:143},{g:"360g",price:69,perBig:143},{g:"400g",price:78,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"棉絮紙", t:"棉絮感美術紙，實際以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 13
    {g:"120g",price:46,perBig:143},{g:"180g",price:57,perBig:143},{g:"220g",price:80,perBig:143},{g:"240g",price:75,perBig:143},{g:"280g",price:88,perBig:143},{g:"300g",price:109,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"高階彩印", t:"彩色印刷用紙，實際以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 14
    {g:"105g",price:25,perBig:143},{g:"130g",price:32,perBig:143},{g:"160g",price:34,perBig:143},{g:"190g",price:40,perBig:143},{g:"210g",price:42,perBig:143},{g:"230g",price:46,perBig:143},{g:"270g",price:57,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"鴛鴦", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 15
    {g:"120g",price:55,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"霓彩紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 16
    {g:"105g",price:63,perBig:143},{g:"128g",price:75,perBig:143},{g:"157g",price:94,perBig:143},{g:"209g",price:125,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"凝雪紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 16
    {g:"105g",price:63,perBig:143},{g:"128g",price:75,perBig:143},{g:"157g",price:94,perBig:143},{g:"209g",price:125,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"彩虹萊妮紙", t:"萊妮紋色紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 －
    {g:"120g",price:40,perBig:143},{g:"240g",price:80,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"竹紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 －
    {g:"180g",price:42,perBig:143},{g:"210g",price:50,perBig:143},{g:"240g",price:57,perBig:143},{g:"270g",price:65,perBig:143},{g:"330g",price:80,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"晶彩紙（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 －
    {g:"115g",price:32,perBig:110},{g:"170g",price:46,perBig:110},{g:"200g",price:53,perBig:110},{g:"250g",price:65,perBig:110}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"水彩紙（亮明）", t:"水彩紋理，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 －
    {g:"140g",price:59,perBig:143},{g:"200g",price:84,perBig:143},{g:"250g",price:103,perBig:143},{g:"300g",price:123,perBig:143},{g:"350g",price:121,perBig:120}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"雪綿紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 －
    {g:"120g",price:88,perBig:110},{g:"250g",price:180,perBig:110},{g:"350g",price:250,perBig:110}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"麗仕萊妮紙", t:"萊妮紋，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 20
    {g:"120g",price:25,perBig:90},{g:"200g",price:61,perBig:143},{g:"240g",price:73,perBig:143},{g:"300g",price:90,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"麗仕安格紙", t:"安格紋（直條紋），實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 21
    {g:"120g",price:40,perBig:143},{g:"200g",price:61,perBig:143},{g:"300g",price:90,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"麗仕雲波紙", t:"雲波壓紋，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 21
    {g:"120g",price:40,perBig:143},{g:"200g",price:61,perBig:143},{g:"300g",price:90,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"璀璨卡（亮明）", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 22
    {g:"120g",price:23,perBig:143},{g:"160g",price:30,perBig:143},{g:"180g",price:34,perBig:143},{g:"200g",price:36,perBig:143},{g:"230g",price:42,perBig:143},{g:"250g",price:46,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"雪柔象牙紙", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 22
    {g:"120g",price:25,perBig:143},{g:"150g",price:32,perBig:143},{g:"190g",price:38,perBig:143},{g:"230g",price:48,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"白雪3號紙", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 23
    {g:"120g",price:25,perBig:90},{g:"180g",price:55,perBig:143},{g:"250g",price:73,perBig:143},{g:"315g",price:63,perBig:90},{g:"370g",price:88,perBig:90},{g:"490g",price:115,perBig:90},{g:"640g",price:140,perBig:90}
  ]},
  { v:"亮明紙品", grp:"環保紙", name:"環保萊雅紙", t:"環保紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 24
    {g:"240g",price:88,perBig:143},{g:"270g",price:98,perBig:143},{g:"300g",price:109,perBig:143},{g:"350g",price:125,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"白雪2號紙", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 24
    {g:"160g",price:48,perBig:143},{g:"180g",price:53,perBig:143},{g:"210g",price:61,perBig:143},{g:"240g",price:70,perBig:143},{g:"315g",price:92,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"皓月", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 25
    {g:"120g",price:25,perBig:143},{g:"150g",price:32,perBig:143},{g:"190g",price:38,perBig:143},{g:"230g",price:46,perBig:143},{g:"270g",price:55,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"新儷紋紙", t:"壓紋紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 25
    {g:"115g",price:28,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"荷蘭卡", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 25
    {g:"160g",price:23,perBig:143},{g:"210g",price:30,perBig:143},{g:"230g",price:36,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"海洋之心", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 26
    {g:"120g",price:71,perBig:143},{g:"240g",price:138,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"星影", t:"珠光／金屬感紙，表面質感以紙樣為準", d:0, f:"M", grades:[ // 亮明 價目表頁數 27
    {g:"120g",price:46,perBig:143},{g:"150g",price:50,perBig:143},{g:"190g",price:57,perBig:143},{g:"230g",price:63,perBig:143},{g:"270g",price:71,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"銀星紙（亮明）", t:"珠光／金屬感紙，表面質感以紙樣為準", d:0, f:"M", grades:[ // 亮明 價目表頁數 28
    {g:"120g",price:44,perBig:143},{g:"250g",price:96,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"星鑽紙", t:"珠光／金屬感紙，表面質感以紙樣為準", d:0, f:"M", grades:[ // 亮明 價目表頁數 29
    {g:"120g",price:65,perBig:143},{g:"150g",price:71,perBig:143},{g:"200g",price:86,perBig:143},{g:"240g",price:80,perBig:110},{g:"300g",price:107,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"金星紙", t:"珠光／金屬感紙，表面質感以紙樣為準", d:0, f:"M", grades:[ // 亮明 價目表頁數 30
    {g:"120g",price:88,perBig:143},{g:"240g",price:142,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"星塵紙", t:"珠光／金屬感紙，表面質感以紙樣為準", d:0, f:"M", grades:[ // 亮明 價目表頁數 30
    {g:"120g",price:63,perBig:143},{g:"240g",price:109,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"華絨紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 31
    {g:"130g",price:73,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"紙風車", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 32
    {g:"120g",price:61,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"彩絲紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 32
    {g:"110g",price:67,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"珍珠萊妮", t:"萊妮紋，實際以紙樣為準", d:2, f:"M", grades:[ // 亮明 價目表頁數 33
    {g:"120g",price:50,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"斜織紋", t:"斜織壓紋，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 33
    {g:"120g",price:50,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"帕絲紋", t:"壓紋紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 34
    {g:"120g",price:50,perBig:90}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"拉絲紋", t:"拉絲壓紋，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 34
    {g:"120g",price:50,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"麗絲紋", t:"壓紋紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 35
    {g:"120g",price:50,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"牛津紙（亮明）", t:"布紋質感，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 35
    {g:"120g",price:50,perBig:90}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"宙斯紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 36
    {g:"120g",price:53,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"彩藝紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 37
    {g:"120g",price:38,perBig:143},{g:"240g",price:73,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"星語紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 37
    {g:"110g",price:61,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"進口羊皮紙", t:"仿羊皮紙，實際以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 38
    {g:"180g",price:50,perBig:90}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"香草紙（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 38
    {g:"116g",price:75,perBig:143},{g:"209g",price:132,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"雲絲紙（亮明）", t:"絲紋美術紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 39
    {g:"160g",price:61,perBig:120},{g:"200g",price:75,perBig:120},{g:"215g",price:107,perBig:120},{g:"240g",price:90,perBig:120},{g:"280g",price:144,perBig:120},{g:"360g",price:180,perBig:120}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"美術紙（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 40
    {g:"180g",price:65,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"和風（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 41
    {g:"116g",price:88,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"櫻花", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 41
    {g:"233g",price:180,perBig:143}
  ]},
  { v:"亮明紙品", grp:"色紙", name:"麗彩象牙紙", t:"象牙色紙，實際以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 42～43
    {g:"180g",price:67,perBig:143},{g:"250g",price:78,perBig:143},{g:"315g",price:115,perBig:143},{g:"410g",price:144,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"美迪紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 43
    {g:"120g",price:42,perBig:143},{g:"220g",price:67,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"綺麗紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 44
    {g:"120g",price:44,perBig:143},{g:"240g",price:61,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"木紋紙（亮明）", t:"木紋壓紋，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 45
    {g:"120g",price:44,perBig:143},{g:"240g",price:84,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"雅紋紙", t:"壓紋紙，實際以紙樣為準", d:2, f:"", grades:[ // 亮明 價目表頁數 45
    {g:"120g",price:44,perBig:143},{g:"240g",price:84,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"羊皮紙", t:"仿羊皮紙，實際以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 46
    {g:"150g",price:42,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"飛雪紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 46
    {g:"120g",price:44,perBig:143},{g:"240g",price:84,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"翡翠卡", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 47
    {g:"300g",price:48,perBig:90},{g:"350g",price:55,perBig:90}
  ]},
  { v:"亮明紙品", grp:"再生紙", name:"再生書卡紙", t:"再生卡紙，實際以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 47
    {g:"220g",price:38,perBig:143},{g:"300g",price:50,perBig:143},{g:"350g",price:59,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"彩紋紙", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 48～49
    {g:"150g",price:40,perBig:143},{g:"180g",price:55,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"粉彩紙（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 50
    {g:"150g",price:42,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"丹迪紙（亮明）", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 51
    {g:"150g",price:42,perBig:143}
  ]},
  { v:"亮明紙品", grp:"美術紙", name:"琉璃", t:"美術紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 53
    {g:"120g",price:78,perBig:90}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"精緻黑卡", t:"黑色卡紙，實際以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 54
    {g:"120g",price:38,perBig:143},{g:"150g",price:46,perBig:143},{g:"200g",price:63,perBig:143},{g:"250g",price:75,perBig:143},{g:"300g",price:92,perBig:143},{g:"350g",price:107,perBig:143},{g:"400g",price:125,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"進口黑卡", t:"黑色卡紙，實際以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 54
    {g:"120g",price:28,perBig:143},{g:"150g",price:38,perBig:143},{g:"200g",price:42,perBig:143},{g:"250g",price:48,perBig:143},{g:"300g",price:57,perBig:143},{g:"350g",price:65,perBig:143},{g:"400g",price:75,perBig:143},{g:"450g",price:84,perBig:143},{g:"500g",price:103,perBig:143}
  ]},
  { v:"亮明紙品", grp:"珠光紙", name:"金銀卡", t:"金屬色卡紙，實際以紙樣為準", d:0, f:"M", grades:[ // 亮明 價目表頁數 55
    {g:"125g",price:73,perBig:143},{g:"153g",price:48,perBig:90},{g:"275g",price:67,perBig:90}
  ]},
  { v:"亮明紙品", grp:"牛皮紙", name:"牛皮紙（亮明）", t:"牛皮紙，實際以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 56
    {g:"175g",price:28,perBig:143},{g:"250g",price:34,perBig:143},{g:"300g",price:40,perBig:143},{g:"335g",price:46,perBig:143},{g:"400g",price:55,perBig:143},{g:"440g",price:59,perBig:143}
  ]},
  { v:"亮明紙品", grp:"卡紙", name:"元氣卡", t:"卡紙，表面質感以紙樣為準", d:0, f:"", grades:[ // 亮明 價目表頁數 56
    {g:"300g",price:32,perBig:90},{g:"350g",price:38,perBig:90}
  ]},
  { v:"亮明紙品", grp:"環保紙", name:"環保紙（亮明）", t:"環保紙，表面質感以紙樣為準", d:1, f:"", grades:[ // 亮明 價目表頁數 56
    {g:"216g",price:105,perBig:110},{g:"298g",price:163,perBig:110}
  ]}
];

/* ══════════════════════════════════════════════════════════════════════
   大紙尺寸表（紅包袋落數用）
   建立 2026-11-18

   為什麼需要這張表：名片工具只存了 perBig（每張大紙落幾張名片），沒存大紙尺寸。
   紅包袋的用紙是 22×27 公分，跟名片 9.6×6 公分完全不同比例，不能用 perBig 換算
   （面積比 10.3 倍，但實際排下去是 12 個不是 13.9 個，會算錯 16%）。
   所以照 perBig 反推回大紙尺寸，再用刀模實際尺寸重新排一次。

   perBig ＝ ⌊長÷96mm⌋ × ⌊寬÷60mm⌋（名片工具的落版公式，含咬口邊界）
   下表：[長mm, 寬mm, 顯示名稱, 是否為推估]
   est:true ＝ 這個 perBig 對不到我們牌價檔裡任何一個常見尺寸，用 perBig 的下界推估
              （偏保守＝落數偏少＝報價偏高），頁面上會提醒客人跟我們確認。
              目前只有 22 個克數落在這裡（剛古紙小張、部分美國紙與描圖紙）。
   ══════════════════════════════════════════════════════════════════════ */
var SHEET_BY_PERBIG = {
  180: [1200, 900, '90 × 120 cm'],
  168: [1190, 880, '88 × 119 cm'],   // 2026-12-14 承德牛皮厚卡大尺寸
  143: [1092, 787, '31" × 43"'],     // 最常見；80×110cm 也落在這格，落數一樣
  120: [1020, 720, '72 × 102 cm'],
  112: [ 991, 686, '27" × 39"'],
  110: [1000, 700, '70 × 100 cm'],
  100: [ 965, 635, '25" × 38"'],
   96: [ 965, 635, '25" × 38"'],
   90: [ 900, 640, '64 × 90 cm'],    // 25"×35"、93.9×63.6cm、64×94cm 也落這格，落數一樣
   88: [ 800, 700, '70 × 80 cm'],
   81: [ 864, 540, '', true],
   80: [ 768, 600, '', true],
   72: [ 768, 540, '', true],
   48: [ 576, 480, '', true],
   42: [ 576, 420, '', true],
   20: [ 384, 300, '', true]
};

/* 一張大紙可以軋幾個？兩個方向都排一次取多的（直放／橫放）。
   blankW／blankH ＝ 刀模用紙尺寸（公分），紅包袋＝22×27。 */
function upsOnSheet(perBig, blankW, blankH){
  var sh = SHEET_BY_PERBIG[perBig];
  if(!sh) return 0;                       // 對不到就回 0，呼叫端顯示「請洽 LINE」
  var a = Math.floor(sh[0] / (blankH * 10)) * Math.floor(sh[1] / (blankW * 10));
  var b = Math.floor(sh[0] / (blankW * 10)) * Math.floor(sh[1] / (blankH * 10));
  return Math.max(a, b);
}
function sheetInfo(perBig){
  var sh = SHEET_BY_PERBIG[perBig];
  return sh ? { w:sh[0], h:sh[1], label:sh[2], est:!!sh[3] } : null;
}

/* ══════════════════════════════════════════════════════════════════════
   各款紙的顏色（老闆 2026-11-18：「雅子系列有很多顏色可以選，其他系列也是，要一一列出來讓客人選」）
   建立 2026-11-18｜154 款紙、809 個色號

   ★ 不要手改這份。來源＝營運部\紙張牌價-{長盈,恆成,聯美}紙業.md 的原表色號欄，
     用 awk 逐段抓出來的；牌價檔更新後要重抓（做法寫在 紅包袋春聯\說明.txt）。
   ★ p ＝ 該色在各克數的「整張大紙牌價」。同一款紙不同色**價錢可能不一樣**：
     例雅子 105g，棉白 42／可可棕 48／森林綠 58 —— 所以選色會影響報價，這是對的。
     ART_PAPERS.grades 的 price 是「該克數最高色號價」，沒選色時才用它（偏保守）。
   ★ 沒列在這裡的紙（大亞、峻揚那些，以及牌價表只給編號沒給色名的）＝我們手上沒有色名資料，
     頁面會改顯示「顏色請用 LINE 問我們」，不要自己編色名。
   ══════════════════════════════════════════════════════════════════════ */
var PAPER_COLORS = {
  "義大利環保奇麗紙": [
    {n:"米 Beige F4302", p:{130:36,260:72}},
    {n:"白 White F4301", p:{130:55,260:88}}
  ],
  "維納斯沐光紙": [
    {n:"白", p:{120:11,150:14,200:18,240:22}}
  ],
  "美國啤酒紙": [
    {n:"白 White F4701", p:{189:72,270:90,427:156}}
  ],
  "美國環保儷格紙": [
    {n:"白 White/黑 Black B17", p:{324:147}},
    {n:"白 White/紅 Red B17", p:{324:147}},
    {n:"灰 Gray/白 White B19", p:{324:147}},
    {n:"灰 Gray FB19", p:{216:96}},
    {n:"紫 Purple FB15", p:{216:96}},
    {n:"棕 Brown FB18", p:{216:96,324:147}},
    {n:"黑 Black FB16", p:{216:96,324:147}},
    {n:"紅 Red FB10", p:{216:96,324:147}},
    {n:"米 Beige/黃 Yellow FB07", p:{118:35,216:59}},
    {n:"灰 Gray FB06", p:{90:17,216:59}},
    {n:"灰 Gray FB04", p:{90:17}},
    {n:"綠 Green FB03", p:{90:17,118:35,216:59}},
    {n:"米 Beige FB02", p:{90:17,118:35,216:76}},
    {n:"白 White FB01", p:{90:17,118:32,216:59}},
    {n:"白 White FB00", p:{90:19,216:73}}
  ],
  "法國高級再生香榭紙": [
    {n:"綠 Green 5110", p:{330:115}},
    {n:"米 Beige 5120", p:{330:115}},
    {n:"粉紅 Pink 5119", p:{330:115}},
    {n:"綠 Green 5118", p:{330:115}},
    {n:"灰 Gray 5117", p:{330:115}},
    {n:"灰 Gray 5116", p:{330:115}},
    {n:"灰 Gray 5115", p:{330:115}},
    {n:"橘 Orange 5114", p:{330:115}},
    {n:"棕 Brown 5113", p:{330:115}},
    {n:"綠 Green 5111", p:{330:115}},
    {n:"粉紅 Pink/紅 Red 5112", p:{330:115}},
    {n:"牛皮 Khaki 5109", p:{330:115}},
    {n:"紫 Purple 5108", p:{330:115}},
    {n:"綠 Green 5107", p:{330:115}},
    {n:"牛皮 Khaki 5106", p:{330:115}},
    {n:"藍 Blue/黑 Black 5105", p:{330:115}},
    {n:"牛皮 Khaki/黃 Yellow 5104", p:{330:115}},
    {n:"紅 Red 5103", p:{330:115}},
    {n:"黑 Black 5102", p:{330:115}},
    {n:"白 White 5101", p:{330:115}},
    {n:"黑 Black 5121", p:{330:130}}
  ],
  "黑太子": [
    {n:"01 特黑", p:{100:90}}
  ],
  "義大利環保波絲紙": [
    {n:"黑 Black FTW04", p:{120:200,290:230}},
    {n:"黃 Yellow FTW03", p:{120:200,290:230}},
    {n:"灰 Gray FTW02", p:{120:200,290:230}},
    {n:"白 White FTW01", p:{120:200,290:230}}
  ],
  "新浪潮F系列": [
    {n:"白", p:{105:24,128:29,157:36,209:48}}
  ],
  "萊妮映畫": [
    {n:"白", p:{120:14,140:16,170:20,200:23,240:28}}
  ],
  "凝雪映畫": [
    {n:"白", p:{100:11,120:13.2,140:12.8,170:15.2,200:18,240:22,290:27.4}}
  ],
  "西岩森活卡": [
    {n:"白", p:{244:6,285:7,301:7}}
  ],
  "純棉剛古紙": [
    {n:"01 柔白", p:{160:65,300:130}}
  ],
  "德國環保棉卡": [
    {n:"#01 Nature White 自然白", p:{600:360,2:360}}
  ],
  "萊卡超特": [
    {n:"白 White L", p:{115:5.7,130:10.1,150:16,170:18.1,200:15,250:18.7,300:31.9,350:40.9,400:47.1}}
  ],
  "新歐林紙": [
    {n:"01 純白 Absolute White", p:{90:17,120:23}},
    {n:"02 原白 High White", p:{90:17,120:23}}
  ],
  "COSMIC": [
    {n:"01 火星咖", p:{360:270}},
    {n:"02 黑洞黑", p:{360:270}},
    {n:"04 行星藍", p:{360:270}},
    {n:"05 外星綠", p:{360:270}},
    {n:"06 水星白", p:{360:270}}
  ],
  "德國再生環保美紋紙": [
    {n:"綠 Green FGB07", p:{310:170}},
    {n:"紫 Purple FGB06", p:{310:170}},
    {n:"藍 Blue FGB05", p:{310:170}},
    {n:"棕 Brown FGB04", p:{310:170}},
    {n:"黃 Yellow FGB03", p:{310:170}},
    {n:"灰 Gray FGB02", p:{310:170}},
    {n:"白 White FGB01", p:{310:170}}
  ],
  "日標 B7": [
    {n:"自然白", p:{92:9.5,100:10.5}}
  ],
  "韓國環保再生奇艷紙 100%": [
    {n:"白 White FEC02", p:{112:20,122:22,145:26,174:31,203:35,222:39,251:44}}
  ],
  "新浪厚卡": [
    {n:"白", p:{180:33,240:44,280:52,310:57,350:64}}
  ],
  "德國環保再生蒙特科": [
    {n:"白 White 5407", p:{320:180}},
    {n:"黑 Black 5406", p:{320:180}},
    {n:"綠 Green 5405", p:{320:180}},
    {n:"灰 Gray 5404", p:{320:180}},
    {n:"黃 Yellow 5403", p:{320:180}},
    {n:"棕 Brown/牛皮 Khaki 5402", p:{320:180}},
    {n:"紅 Red 5401", p:{320:180}}
  ],
  "影舞剛古紙": [
    {n:"02 粉金", p:{120:90,250:190}}
  ],
  "英國史密斯": [
    {n:"01 琉璃白", p:{135:50,270:95,350:130}},
    {n:"02 冰原白", p:{135:50,270:95,350:130}},
    {n:"03 太古白", p:{135:50,270:95,350:130}},
    {n:"04 明亮白", p:{135:50,270:95,350:130}},
    {n:"05 自然白", p:{135:50,270:95,350:130}},
    {n:"06 羊皮白", p:{135:50,270:95,350:130}},
    {n:"07 米花白", p:{135:50,270:95,350:130}},
    {n:"08 蘋果綠", p:{135:50,270:95,350:130}},
    {n:"09 麥草綠", p:{135:50,270:95,350:130}},
    {n:"10 冷灰", p:{135:50,270:95,350:130}},
    {n:"11 冰藍", p:{135:50,270:95,350:130}},
    {n:"12 霧黃", p:{135:50,270:95,350:130}},
    {n:"13 淺灰", p:{135:50,270:95,350:130}},
    {n:"14 中性灰", p:{135:50,270:95,350:130}},
    {n:"15 格林綠", p:{135:50,270:95,350:130}},
    {n:"16 淺水藍", p:{135:50,270:95,350:130}},
    {n:"17 薰衣紫", p:{135:50,270:95,350:130}},
    {n:"18 甜心粉", p:{135:50,270:95,350:130}},
    {n:"19 冰沙黃", p:{135:50,270:95,350:130}},
    {n:"20 卡其", p:{135:50,270:95,350:130}},
    {n:"21 奶茶棕", p:{135:50,270:95,350:130}},
    {n:"22 皮絨棕", p:{135:50,270:95,350:130}},
    {n:"23 芥籽黃", p:{135:50,270:95,350:130}},
    {n:"24 皮卡黃", p:{135:50,270:95,350:130}},
    {n:"25 檸檬黃", p:{135:50,270:95,350:130}},
    {n:"26 愛馬仕橘", p:{135:50,270:95,350:130}},
    {n:"27 焦糖橘", p:{135:50,270:95,350:130}},
    {n:"28 英國紅", p:{135:50,270:95,350:130}},
    {n:"29 櫻桃紅", p:{135:50,270:95,350:130}},
    {n:"30 茜草紅", p:{135:50,270:95,350:130}},
    {n:"31 海棠紅", p:{135:50,270:95,350:130}},
    {n:"32 新桃紅", p:{135:50,270:95,350:130}},
    {n:"33 鳶尾紫", p:{135:50,270:95,350:130}},
    {n:"34 女王藍", p:{135:50,270:95,350:130}},
    {n:"35 海灣藍", p:{135:50,270:95,350:130}},
    {n:"36 里士藍", p:{135:50,270:95,350:130}},
    {n:"37 灰藍", p:{135:50,270:95,350:130}},
    {n:"38 土耳其藍", p:{135:50,270:95,350:130}},
    {n:"39 馬爾斯綠", p:{135:50,270:95,350:130}},
    {n:"40 祖母綠", p:{135:50,270:95,350:130}},
    {n:"41 海藻綠", p:{135:50,270:95,350:130}},
    {n:"42 寶石綠", p:{135:50,270:95,350:130}},
    {n:"43 森林綠", p:{135:50,270:95,350:130}},
    {n:"44 賽車綠", p:{135:50,270:95,350:130}},
    {n:"45 寶藍", p:{135:50,270:95,350:130}},
    {n:"46 元素藍", p:{135:50,270:95,350:130}},
    {n:"47 彩虹藍", p:{135:50,270:95,350:130}},
    {n:"48 紫羅蘭", p:{135:50,270:95,350:130}},
    {n:"49 紅酒紅", p:{135:50,270:95,350:130}},
    {n:"50 金莎棕", p:{135:50,270:95,350:130}},
    {n:"51 巧克力豆", p:{135:50,270:95,350:130}},
    {n:"52 煙灰", p:{135:50,270:95,350:130}},
    {n:"53 珍珠灰", p:{135:50,270:95,350:130}},
    {n:"54 月球灰", p:{135:50,270:95,350:130}},
    {n:"55 烏黑", p:{135:50,270:95,350:130}}
  ],
  "萊卡亮雪": [
    {n:"白 White LM", p:{100:7.5,115:6.1,135:14.4,150:11.1,170:18.1,200:14,250:17.6,300:31.9}}
  ],
  "日本巴川紙": [
    {n:"白 White 68N01", p:{52:14,68:18}}
  ],
  "雙威卡": [
    {n:"白", p:{450:26,610:36,770:46}}
  ],
  "蒝織超白": [
    {n:"鉑金白", p:{116:42,151:54,198:70,244:86,291:102}}
  ],
  "閃蝶紙": [
    {n:"05 彩白 Cryogen White", p:{120:60,240:105,250:105}}
  ],
  "再生卓越100 Colorplan": [
    {n:"01 雲白", p:{135:55,270:110}},
    {n:"02 霧白", p:{135:55,270:110}},
    {n:"03 櫻花粉", p:{135:55,270:110}},
    {n:"04 銀河灰", p:{135:55,270:110}},
    {n:"05 灰棕", p:{135:55,270:110}},
    {n:"06 苔藓綠", p:{135:55,270:110}},
    {n:"07 再生綠", p:{135:55,270:110}},
    {n:"08 復古橘", p:{135:55,270:110}},
    {n:"09 海洋藍", p:{135:55,270:110}},
    {n:"10 再生黑", p:{135:55,270:110}}
  ],
  "沐蘭紙": [
    {n:"01 原白", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"02 米白", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"03 奶黃", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"04 淺棕", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"05 木紋棕", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"06 木紋咖", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"07 木紋白", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"09 木白雪", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"10 草綠", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"11 墨綠", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"12 礦灰", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}},
    {n:"13 炭灰", p:{80:160,2:160,100:100,120:125,135:320,200:160,300:160,350:160}}
  ],
  "德國包皓斯紙": [
    {n:"黑 Black FBD04", p:{130:70,310:130}},
    {n:"黑 Black FBD03", p:{120:40,250:79,300:96}},
    {n:"白 White FBD02", p:{120:23,250:51,300:61}},
    {n:"白 White FBD01", p:{120:23,250:51,300:61}}
  ],
  "雙面壹級卡": [
    {n:"白", p:{220:720,240:7,260:8,300:9,350:11,400:13}}
  ],
  "韓國奇艷紙象牙紋": [
    {n:"米 Beige FMF02", p:{90:15,100:17,130:20,160:24,190:29,210:32,240:38}},
    {n:"白 White FMF01", p:{90:15,100:17,130:20,160:24,190:29,210:32,240:38,270:43}}
  ],
  "德國環保啤酒花紙": [
    {n:"棕 Brown F9105", p:{250:125}},
    {n:"棕 Brown F9104", p:{250:125}},
    {n:"橘 Orange F9103", p:{250:125}},
    {n:"米 Beige F9102", p:{250:125}},
    {n:"白 White F9101", p:{250:125}}
  ],
  "日本環保伊斯汀": [
    {n:"白 White FET", p:{104.7:23,125:27,149:33,180:39,209.3:46}}
  ],
  "絲紋色紙": [
    {n:"紅", p:{90:28,160:40,215:68}},
    {n:"粉紅", p:{100:27,215:45}},
    {n:"深藍", p:{100:31,215:68,280:76}},
    {n:"灰", p:{215:45}},
    {n:"咖啡", p:{100:31,215:68,280:76}},
    {n:"黑", p:{100:31,215:68,280:76}}
  ],
  "德國源彤紙": [
    {n:"白 White FSW", p:{115:12,135:20,150:22,170:26,200:31,250:39,300:47}}
  ],
  "水彩紙 Cottage": [
    {n:"白", p:{160:39,220:54,320:80}},
    {n:"米", p:{160:39,220:54,320:80}}
  ],
  "日本環保稻紙": [
    {n:"白 White FKK02", p:{157:36,245:76,310:96}},
    {n:"米 Beige FKK01", p:{105:65,157:65,310:65}}
  ],
  "義大利環保奇幻/變色龍紙": [
    {n:"棕 Brown F3308", p:{250:160}},
    {n:"紅 Red F3307", p:{250:160}},
    {n:"棕 Brown F3306", p:{250:160}},
    {n:"綠 Green F3304", p:{130:60}},
    {n:"紫 Purple F3303", p:{120:52,130:60,250:94}},
    {n:"粉紅 Pink/黃 Yellow F3302", p:{130:40,250:50}},
    {n:"白 White F3301", p:{120:52,250:94}},
    {n:"黃 Yellow F2916", p:{120:45,250:90,290:105}},
    {n:"米 Beige F2915", p:{120:45,250:90,290:105}},
    {n:"紅 Red/紫 Purple F2913", p:{120:45,250:90,290:105}},
    {n:"紅 Red F2912", p:{120:45,250:90,290:105}},
    {n:"綠 Green F2911", p:{120:45,250:90,290:105}},
    {n:"藍 Blue F2910", p:{120:45,250:90,290:105}},
    {n:"棕 Brown F2909", p:{120:45,250:90,290:105}},
    {n:"棕 Brown F2908", p:{120:45,250:90,290:105}},
    {n:"紫 Purple F2905", p:{120:45,250:90,290:105}},
    {n:"藍 Blue F2904", p:{120:45,250:90,290:105}},
    {n:"綠 Green F2903", p:{120:45,250:90,290:105}},
    {n:"白 White F2901", p:{120:45,250:90,290:105}},
    {n:"灰 Gray F2914", p:{120:45,250:90,290:105}},
    {n:"黃 Yellow F2907", p:{120:45,250:105,290:105}},
    {n:"灰 Gray F2906", p:{120:45,250:70,290:105}},
    {n:"米 Beige F2902", p:{120:45,250:105,290:80}}
  ],
  "SKIN": [
    {n:"39 超 白", p:{135:120,270:240,380:270}},
    {n:"69 象牙白", p:{135:120,270:240,380:270}},
    {n:"31 石 灰", p:{135:120,270:240,380:270}},
    {n:"17 芥末綠", p:{135:120,270:240,380:270}},
    {n:"18 翡翠綠", p:{135:120,270:240,380:270}},
    {n:"24 橙 色", p:{135:120,270:240,380:270}},
    {n:"15 大 紅", p:{135:120,270:240,380:270}},
    {n:"29 玫瑰紅", p:{135:120,270:240,380:270}},
    {n:"03 薰衣草", p:{135:120,270:240,380:270}},
    {n:"04 紫丁香", p:{135:120,270:240,380:270}},
    {n:"05 紫羅蘭", p:{135:120,270:240,380:270}},
    {n:"06 摩 卡", p:{135:120,270:240,380:270}},
    {n:"44 深 藍", p:{135:120,270:240,380:270}},
    {n:"09 黑 色", p:{135:120,270:240,380:270}}
  ],
  "勒斯緹": [
    {n:"白", p:{140:20,200:28,240:34,280:40}},
    {n:"米", p:{140:24,200:35,240:42,280:48}},
    {n:"奶茶", p:{140:24,280:48}},
    {n:"灰", p:{140:24,280:48}}
  ],
  "美國高級馬卡龍": [
    {n:"黑 Black F5025", p:{89:34,176:70}},
    {n:"綠 Green F5024", p:{89:24,176:50}},
    {n:"綠 Green F5023", p:{89:24,176:50}},
    {n:"綠 Green F5022", p:{89:24,176:50}},
    {n:"藍 Blue F5020", p:{89:24,176:50}},
    {n:"粉紅 Pink F5014", p:{89:24,176:50}},
    {n:"紅 Red F5012", p:{89:24,176:50}},
    {n:"橘 Orange F5011", p:{89:24,176:50}},
    {n:"橘 Orange F5010", p:{89:24,176:50}},
    {n:"黃 Yellow F5007", p:{89:24,176:50}},
    {n:"綠 Green F5003", p:{89:24,176:50}},
    {n:"黃 Yellow F5001", p:{89:24,176:50}},
    {n:"藍 Blue F5021", p:{89:21,176:50}},
    {n:"藍 Blue F5019", p:{89:21,176:50}},
    {n:"黃 Yellow F5008", p:{89:21,176:50}},
    {n:"綠 Green F5004", p:{89:21,176:50}},
    {n:"粉紅 Pink F5002", p:{89:21,176:50}},
    {n:"紫 Purple F5018", p:{89:21,176:39}},
    {n:"粉紅 Pink/紫 Purple F5015", p:{89:21,176:39}},
    {n:"白 White F5006", p:{89:21,176:39}},
    {n:"紫 Purple F5017", p:{89:24,176:39}},
    {n:"紫 Purple F5016", p:{89:24,176:50}},
    {n:"粉紅 Pink F5013", p:{89:24,176:39}},
    {n:"黃 Yellow F5009", p:{89:24,176:50}},
    {n:"粉紅 Pink F5005", p:{89:24,176:50}}
  ],
  "義大利再生羊綿紙": [
    {n:"灰 Gray/藍 Blue F8806", p:{120:27,360:80}},
    {n:"米 Beige F8803", p:{120:27,360:80}},
    {n:"灰 Gray F8802", p:{120:27,360:80}},
    {n:"灰 Gray/白 White F8801", p:{120:27,360:80}},
    {n:"黑 Black F8805", p:{120:38,360:113}},
    {n:"黑 Black F8804", p:{120:38,360:113}}
  ],
  "再生卓越50 Colorplan": [
    {n:"01 純白", p:{120:55,310:140}},
    {n:"02 霧光", p:{120:55,310:140}},
    {n:"03 自然灰", p:{120:55,310:140}},
    {n:"04 深海藍", p:{120:55,310:140}},
    {n:"05 深灰", p:{120:55,310:140}},
    {n:"06 木炭黑", p:{120:55,310:140}}
  ],
  "墨山日本灰卡": [
    {n:"灰", p:{350:25,400:28,450:32,650:46,750:53,850:60}}
  ],
  "儷影彩描紙": [
    {n:"05 銀 白", p:{200:145}},
    {n:"12 藍 色", p:{200:145}},
    {n:"16 銀 紫", p:{200:145}}
  ],
  "美國高級酒標紙": [
    {n:"米 Beige F9903", p:{89:40}},
    {n:"白 White F9902", p:{89:40}},
    {n:"白 White F9901", p:{89:40}}
  ],
  "德國彩艷紙": [
    {n:"白 White HB", p:{100:14,135:19,150:21,170:24}}
  ],
  "黑武士": [
    {n:"純黑", p:{120:20,200:35,240:40,360:60}}
  ],
  "麗革紙": [
    {n:"白", p:{116:50}},
    {n:"灰", p:{116:50}},
    {n:"淺棕", p:{116:50}},
    {n:"藏藍", p:{116:50}},
    {n:"螢光粉", p:{116:50}},
    {n:"螢光黃", p:{116:50}}
  ],
  "美國高級絲絨紙": [
    {n:"黑 Black FFT03", p:{300:256}},
    {n:"白 White/米 Beige FFT02", p:{300:256}},
    {n:"白 White FFT01", p:{300:256}}
  ],
  "美國可樂紙/厚卡紙": [
    {n:"灰 Gray F4622", p:{270:100}},
    {n:"灰 Gray F4621", p:{270:100}},
    {n:"灰 Gray F4620", p:{270:100}},
    {n:"灰 Gray F4619", p:{270:100}},
    {n:"灰 Gray F4618", p:{270:100}},
    {n:"藍 Blue F4617", p:{270:100}},
    {n:"紅 Red F4616", p:{270:100}},
    {n:"灰 Gray F4615", p:{118:27}},
    {n:"紅 Red F4614", p:{352:120}},
    {n:"黑 Black F4613", p:{270:100,352:133}},
    {n:"藍 Blue F4611", p:{270:100,352:133}},
    {n:"棕 Brown F4612", p:{270:100}},
    {n:"白 White F4600", p:{90:19,118:40,148:45,216:70,270:90,352:123,446:157}}
  ],
  "美國高級皇冠純棉紙": [
    {n:"米 Beige 822", p:{120:90,297:280,595:280}},
    {n:"白 White 821", p:{120:90,297:140,595:280}},
    {n:"白 White 820", p:{120:90,297:140,595:280}}
  ],
  "雲斯紙": [
    {n:"02 超白", p:{120:30,170:43,270:70}}
  ],
  "義大利再生東京紙": [
    {n:"黑 Black FTK07", p:{120:65,350:230}},
    {n:"藍 Blue FTK06", p:{120:65,350:230}},
    {n:"棕 Brown/紅 Red FTK05", p:{120:60,350:210}},
    {n:"灰 Gray FTK04", p:{120:60,350:210}},
    {n:"灰 Gray FTK03", p:{120:50,350:200}},
    {n:"米 Beige FTK02", p:{120:50,350:200}},
    {n:"白 White FTK01", p:{120:50,350:200}}
  ],
  "德國環保無漂紙": [
    {n:"牛皮 Khaki FNB", p:{120:38,300:84}},
    {n:"白 White FNC", p:{120:38,300:84}}
  ],
  "凝雪歐采": [
    {n:"藍白", p:{100:11}}
  ],
  "雅紋映畫": [
    {n:"白", p:{120:14,140:16,170:20,200:23,240:28}}
  ],
  "德國生物循環紙": [
    {n:"白 White F8105", p:{300:75}},
    {n:"白 White F8104", p:{300:140,600:370}},
    {n:"米 Beige F8103", p:{300:140,600:370}},
    {n:"米 Beige F8102", p:{300:140,600:370}},
    {n:"綠 Green F8101", p:{300:140,600:370}}
  ],
  "新波光紙": [
    {n:"新波光 冰白", p:{130:65,260:130}}
  ],
  "艾若薇": [
    {n:"超白", p:{105:20,128:24,151:29,186:35,233:44}},
    {n:"純白", p:{105:20,128:24,151:29,186:35,233:44}},
    {n:"白", p:{105:20,128:24,151:29,186:35,233:44}}
  ],
  "德國高級皮紋紙": [
    {n:"米 Beige F7116", p:{100:65,300:162}},
    {n:"橘 Orange/黃 Yellow F7115", p:{100:65,300:162}},
    {n:"綠 Green F7111", p:{100:54,300:162}},
    {n:"米 Beige F7110", p:{100:54,300:162}},
    {n:"藍 Blue F7109", p:{100:54,300:162}},
    {n:"粉紅 Pink/紅 Red F7108", p:{100:54,300:162}},
    {n:"粉紅 Pink F7107", p:{100:54,300:162}},
    {n:"黑 Black F7106", p:{100:54,300:162}},
    {n:"紅 Red F7105", p:{100:54,300:162}},
    {n:"灰 Gray F7104", p:{100:54,300:162}},
    {n:"牛皮 Khaki F7103", p:{100:54,300:162}},
    {n:"白 White F7102", p:{100:54,300:162}},
    {n:"白 White F7101", p:{100:54,300:162}},
    {n:"米 Beige F7118", p:{130:110,310:285}},
    {n:"灰 Gray F7117", p:{110:86,310:285}},
    {n:"綠 Green F7114", p:{120:64,300:162}},
    {n:"灰 Gray/黑 Black F7113", p:{120:64,300:162}},
    {n:"紅 Red F7112", p:{120:64,300:162}}
  ],
  "美國描圖紙": [
    {n:"藍 Blue 2207", p:{64:16}},
    {n:"灰 Gray 2206", p:{64:16}}
  ],
  "美國高級橡木紙": [
    {n:"黑 Black F704", p:{270:94}},
    {n:"灰 Gray F703", p:{270:94}},
    {n:"灰 Gray F702", p:{270:94}},
    {n:"白 White F700", p:{118:28}}
  ],
  "海德堡紙": [
    {n:"01 USED WHITE 再生白", p:{330:185,2:185,530:185}},
    {n:"02 FADED GREY 迷霧灰", p:{330:185,2:185,530:185}},
    {n:"03 SOFT KRAFT 柔軟棕", p:{330:185,2:185,530:185}},
    {n:"04 DULL BLACK 蒼海黑", p:{330:185,2:185,530:185}}
  ],
  "煉金紙": [
    {n:"01 Silver銀", p:{120:90,2:90,300:90}},
    {n:"02 Titanium鈦", p:{120:90,2:90,300:90}},
    {n:"03 Gold金", p:{120:90,2:90,300:90}},
    {n:"04 Copper銅", p:{120:90,2:90,300:90}},
    {n:"05 Platinum鉑", p:{120:90,2:90,300:90}}
  ],
  "義大利環保水果紙": [
    {n:"黑 Black F7712", p:{120:32,350:90}},
    {n:"牛皮 Khaki F7711", p:{120:32,350:90}},
    {n:"棕 Brown F7710", p:{120:32,350:90}},
    {n:"紅 Red F7709", p:{120:32,350:90}},
    {n:"藍 Blue F7708", p:{120:32,350:90}},
    {n:"棕 Brown F7707", p:{120:32,350:90}},
    {n:"粉紅 Pink F7706", p:{120:32,350:90}},
    {n:"綠 Green F7705", p:{120:32,350:90}},
    {n:"綠 Green F7704", p:{120:32,350:90}},
    {n:"牛皮 Khaki F7703", p:{120:32,350:90}},
    {n:"米 Beige F7702", p:{120:32,350:90}},
    {n:"白 White F7701", p:{120:32,350:90}}
  ],
  "細紋映畫": [
    {n:"白", p:{120:14,140:16,170:20,200:23,240:28}}
  ],
  "慕里洛": [
    {n:"白", p:{190:42,260:58,360:85}},
    {n:"米黃", p:{190:42,260:58}},
    {n:"卡其", p:{190:42,260:58}},
    {n:"棕", p:{190:58,260:79}},
    {n:"紅", p:{190:58,260:79}},
    {n:"綠", p:{190:58,260:79}},
    {n:"深藍", p:{190:58,260:79}},
    {n:"咖啡", p:{190:58,260:79}},
    {n:"黑", p:{190:58,260:79}}
  ],
  "德國925環保銀貂紙": [
    {n:"灰 Gray FG908", p:{310:275}},
    {n:"灰 Gray FG906", p:{310:275}},
    {n:"灰 Gray/白 White FG904", p:{310:275}},
    {n:"棕 Brown/灰 Gray FG907", p:{210:200,310:275}},
    {n:"灰 Gray FG905", p:{145:230}},
    {n:"灰 Gray/黑 Black FG903", p:{290:275}},
    {n:"藍 Blue FG902", p:{290:275}},
    {n:"灰 Gray FG901", p:{290:275}}
  ],
  "德國環保砂岩紙": [
    {n:"灰 Gray F6308", p:{120:85,300:170}},
    {n:"紅 Red F6307", p:{120:85,300:170}},
    {n:"綠 Green F6306", p:{120:85,300:170}},
    {n:"灰 Gray F6305", p:{120:75,300:170}},
    {n:"白 White F6304", p:{120:75,300:170}},
    {n:"黑 Black F6303", p:{100:75,300:170}},
    {n:"棕 Brown F6302", p:{100:75,300:170}},
    {n:"藍 Blue F6301", p:{100:75,300:170}}
  ],
  "新浪潮V系列": [
    {n:"純白", p:{122:25,151:31,227:49,273:60,320:75}},
    {n:"自然白", p:{122:26,151:32,175:39,227:51}}
  ],
  "新浪潮G系列": [
    {n:"超白", p:{151:31,175:36,227:49}}
  ],
  "義大利環保奇豔紙": [
    {n:"白 White Twill", p:{140:34,220:54,270:65}}
  ],
  "環保再生質樸紙": [
    {n:"01 雪白", p:{120:43,300:103}},
    {n:"02 駝色", p:{120:43,300:103}},
    {n:"03 褐色", p:{120:43,300:103}}
  ],
  "美國環保儷紋紙": [
    {n:"白 White F168", p:{90:17}},
    {n:"白 White F118", p:{90:17,111:35}},
    {n:"白 White/米 Beige F101", p:{90:17,111:35}},
    {n:"米 Beige F104", p:{90:17,111:35,176:48}},
    {n:"灰 Gray F103", p:{90:17,111:35,176:48}},
    {n:"白 White F100", p:{90:20,111:30,216:69}}
  ],
  "晨紙": [
    {n:"黑 Refined Black", p:{90:21,115:26,225:52,350:80,425:100}},
    {n:"熔岩紅 Lava", p:{115:29,225:56,350:86}},
    {n:"紅 True Red", p:{115:29,225:56,350:86}},
    {n:"石榴紅 Garnet", p:{115:29,225:56,350:86}}
  ],
  "雪韻": [
    {n:"超白", p:{120:12,150:15,180:18,210:21,250:25}}
  ],
  "德國環保新奇美": [
    {n:"白 White FN", p:{120:15,190:25,250:33}}
  ],
  "德國環保冰湖紙": [
    {n:"白 White FXL04", p:{200:68,250:84,300:102,350:138}},
    {n:"白 White FXL03", p:{115:30,135:35,200:54,250:66,300:78,350:108}},
    {n:"白 White FXL02", p:{115:30,200:54,250:66,300:78,350:108}},
    {n:"白 White FXL01", p:{90:18,100:20,115:24,135:28,160:32,200:44,250:54,300:68,350:94}}
  ],
  "韓國環保卡": [
    {n:"白 White FIW01", p:{300:51,350:60,400:68}}
  ],
  "亮面頂級卡": [
    {n:"白", p:{250:11,350:17}}
  ],
  "義大利新環保粉面彩柔紙": [
    {n:"白 White Recycled", p:{300:56,360:67,450:101}},
    {n:"米 Beige FCF02", p:{120:23,200:39,250:47,300:56,360:67,450:84}},
    {n:"白 White FCF01", p:{120:23,200:39,250:47,300:56,360:67,450:84}}
  ],
  "MATTER": [
    {n:"01 白色", p:{125:65,135:70,270:135,380:190}},
    {n:"03 米色", p:{125:65,135:70,270:135,380:190}},
    {n:"04 橘紅", p:{125:65,135:70,270:135,380:190}},
    {n:"05 淺灰", p:{125:65,135:70,270:135,380:190}},
    {n:"06 藍色", p:{125:65,135:70,270:135,380:190}},
    {n:"07 黑色", p:{125:65,135:70,270:135,380:190}}
  ],
  "米色映畫": [
    {n:"淺米", p:{120:11.2,140:13.4,200:19.2,240:23.2}}
  ],
  "義大利環保絲棉紙": [
    {n:"黑 Black FSF02", p:{120:200,300:230}},
    {n:"白 White FSF01", p:{120:200,300:230}}
  ],
  "德國再生環保紙": [
    {n:"黑 Black F6211", p:{120:62}},
    {n:"藍 Blue F6210", p:{120:62,300:165}},
    {n:"綠 Green F6209", p:{120:62,300:165}},
    {n:"灰 Gray F6203", p:{120:62,300:165}},
    {n:"紅 Red F6208", p:{120:58,300:157}},
    {n:"粉紅 Pink F6207", p:{120:58,300:157}},
    {n:"棕 Brown F6206", p:{300:165}},
    {n:"棕 Brown/牛皮 Khaki F6205", p:{300:157}},
    {n:"米 Beige F6204", p:{120:47,300:130}},
    {n:"灰 Gray F6202", p:{120:47,300:130}},
    {n:"白 White F6201", p:{120:47,300:130}}
  ],
  "芬蘭安索白卡": [
    {n:"白", p:{230:15.5,300:13.5,350:22.5}}
  ],
  "日本AP中性紙": [
    {n:"白", p:{80:11,120:17,157:22}},
    {n:"藍", p:{80:16,120:24}},
    {n:"粉", p:{80:16,120:24,157:31}},
    {n:"米", p:{80:16,120:17,157:22}},
    {n:"黃", p:{80:16,120:17,157:31}},
    {n:"超白", p:{120:17,157:22,186:27}}
  ],
  "麗斯格紋紙": [
    {n:"02 超白", p:{120:45,170:70,250:125,350:140}},
    {n:"03 米白", p:{120:45,170:70,250:125,350:140}}
  ],
  "肯特紙": [
    {n:"超白", p:{115:18,200:21,250:27,300:34,350:41,400:62}},
    {n:"暖白", p:{250:27,350:52}}
  ],
  "德國環保大麻紙": [
    {n:"白 White 德國環保大麻紙 Gmund Hanf F8202 10%", p:{120:48,320:116}},
    {n:"白 White/米 Beige 德國環保大麻紙 Gmund Hanf F8202 50%", p:{120:70,320:178}},
    {n:"白 White/米 Beige 德國環保大麻紙 Gmund Hanf F8201 100%", p:{120:84,320:210}}
  ],
  "日本王子美樂紙": [
    {n:"白", p:{105:15,128:18,157:23,209:30,233:35,262:40}}
  ],
  "超滑面剛古紙": [
    {n:"02 超白", p:{90:15,100:17,160:72,220:105,300:140,400:185}}
  ],
  "德國環保無透紙": [
    {n:"白 White 270", p:{80:25,100:30,135:40,270:80}}
  ],
  "德國清凝/杉形紙": [
    {n:"黑 Black FUB04", p:{310:275}},
    {n:"灰 Gray FUB03", p:{310:275}},
    {n:"米 Beige FUB02", p:{250:220}},
    {n:"白 White FUB01", p:{250:220}},
    {n:"黑 Black FUC04", p:{110:150,310:275}},
    {n:"灰 Gray FUC03", p:{110:150,310:275}},
    {n:"米 Beige FUC02", p:{130:130,250:220}},
    {n:"灰 Gray/白 White FUC01", p:{130:130,250:220}}
  ],
  "韻久日本灰卡": [
    {n:"灰", p:{350:30,400:34,450:38}}
  ],
  "韓國環保再生奇艷紙 30%": [
    {n:"白 White FEC01", p:{112:19,122:21,145:25,174:30,203:34,222:38,251:43}}
  ],
  "人文紙": [
    {n:"圓融紙", p:{120:31,170:44,250:65,350:91}},
    {n:"人文紙", p:{120:31,170:44,250:65,350:91}},
    {n:"心光紙", p:{120:31,170:44,250:65,350:91}}
  ],
  "黎石紙": [
    {n:"石膏白 Gesso", p:{120:20,180:28,250:38}},
    {n:"石灰白 Limestone", p:{120:20,180:28,250:38}},
    {n:"黏土灰 Clay", p:{120:23,180:34,250:46}},
    {n:"石英 Quartz", p:{120:23,180:34,250:46}},
    {n:"生棕 Raw Umber", p:{120:23,180:34,250:46}},
    {n:"銅綠 Verdigris", p:{120:23,180:34,250:46}},
    {n:"板岩灰 Ardesia", p:{120:25,180:37,250:50}},
    {n:"赭黃 Terra Gialla", p:{120:25,180:37,250:50}},
    {n:"褐煤 Lignite", p:{120:25,180:37,250:50}},
    {n:"鈷藍 Cobalt", p:{120:25,180:37,250:50}},
    {n:"霧藍 Azure", p:{120:25,180:37,250:50}},
    {n:"鏽棕 Rust", p:{120:25,180:37,250:50}},
    {n:"紅土 Terra Rossa", p:{120:25,180:37,250:50}},
    {n:"赤陶 Terracotta", p:{120:25,180:37,250:50}}
  ],
  "單面壹級卡": [
    {n:"白", p:{220:700,240:7,280:8,300:9,330:9,380:11}}
  ],
  "美國環保水洗牛皮紙": [
    {n:"紅 Red 5205", p:{303:275}},
    {n:"藍 Blue 5204", p:{303:275}},
    {n:"黑 Black 5203", p:{303:275}},
    {n:"棕 Brown 5202", p:{303:275}},
    {n:"白 White 5201", p:{303:275}}
  ],
  "義大利再生皮紋紙": [
    {n:"黑 Black F6606", p:{250:73}},
    {n:"棕 Brown F6605", p:{250:73}},
    {n:"綠 Green F6604", p:{250:60}},
    {n:"灰 Gray F6603", p:{250:60}},
    {n:"牛皮 Khaki/米 Beige F6602", p:{250:54}},
    {n:"米 Beige F6601", p:{250:54}}
  ],
  "麗奇映畫": [
    {n:"白", p:{120:14,140:16,170:20,200:23,240:28}}
  ],
  "奧地利鸚鵡螺再生環保紙": [
    {n:"白 White FMN", p:{80:16,90:18,100:20,120:24,160:32,200:44,250:56,300:67,350:78}}
  ],
  "環保芬蘭紙 (Tringa) Paptic Tringa": [
    {n:"白 White PT", p:{60:40,80:52,110:60,125:76,140:84,200:132}}
  ],
  "德國新雅柔卡": [
    {n:"白 White FAD", p:{270:43,300:49,350:54,400:64}}
  ],
  "炫光紙": [
    {n:"01 銀白 Lustre", p:{120:65,2:130,250:100,300:200}},
    {n:"03 銀灰 Galvanised", p:{120:65,2:130,250:100,300:200}},
    {n:"04 銀碳 Ionised", p:{120:65,2:130,250:100,300:200}},
    {n:"06 冰白 Ice Gold", p:{120:65,2:130,250:100,300:200}},
    {n:"07 白金 White Gold", p:{120:65,2:130,250:100,300:200}},
    {n:"08 米金 Gold leaf", p:{120:65,2:130,250:100,300:200}},
    {n:"19 炫金 Bright Gold", p:{120:65,2:130,250:100,300:200}},
    {n:"20 深紅 Red Lacquer", p:{120:65,2:130,250:100,300:200}},
    {n:"21 巧克力 Chocolate", p:{120:65,2:130,250:100,300:200}},
    {n:"22 皇金 Super Gold", p:{120:65,2:130,250:100,300:200}}
  ],
  "日本雅子": [
    {n:"01 棉白", p:{105:42,140:56,244:104}},
    {n:"02 石灰", p:{105:42,140:56,244:104}},
    {n:"03 自然白", p:{105:42,140:56,244:104}},
    {n:"04 土褐", p:{105:42,140:56,244:104}},
    {n:"05 琥珀紅", p:{105:42,140:56,244:104}},
    {n:"06 陶土黃", p:{105:42,140:56,244:104}},
    {n:"07 可可棕", p:{105:48,140:64,244:122}},
    {n:"08 橄欖綠", p:{105:48,140:64,244:122}},
    {n:"09 紅莓", p:{105:48,140:64,244:122}},
    {n:"10 雅典黑", p:{105:48,140:64,244:122}},
    {n:"11 藍海", p:{105:48,140:64,244:122}},
    {n:"12 紅布朗", p:{105:48,140:64,244:122}},
    {n:"13 森林綠", p:{105:58,140:76,244:148}},
    {n:"14 甜橘", p:{105:58,140:76,244:148}},
    {n:"15 咖啡豆", p:{105:58,140:76,244:148}},
    {n:"16 海軍藍", p:{105:58,140:76,244:148}},
    {n:"17 暮色棕", p:{105:58,140:76,244:148}},
    {n:"18 午夜藍", p:{105:58,140:76,244:148}}
  ],
  "美國皮革紙": [
    {n:"#01 Butterscotch 牛奶糖色", p:{303.4:185,2:220}},
    {n:"#02 Tan 牛皮色", p:{303.4:185,2:220}},
    {n:"#03 Black 黑色", p:{303.4:185,2:220}}
  ],
  "日本環保畫閣卡": [
    {n:"白 White FHG", p:{240:50,288:60}}
  ],
  "德國大地之母": [
    {n:"黑 Black F5309", p:{350:200}},
    {n:"棕 Brown F5308", p:{350:200}},
    {n:"橘 Orange F5307", p:{350:200}},
    {n:"灰 Gray F5306", p:{350:190}},
    {n:"橘 Orange/黃 Yellow F5305", p:{350:190}},
    {n:"綠 Green/黃 Yellow F5304", p:{350:190}},
    {n:"綠 Green F5303", p:{350:170}},
    {n:"米 Beige F5302", p:{350:170}},
    {n:"白 White F5301", p:{350:170}}
  ],
  "中性手感象牙紙": [
    {n:"自然白 White", p:{120:15,180:23,240:30,300:40,350:47}}
  ],
  "酒墊卡": [
    {n:"01 白色", p:{300:55}}
  ],
  "羅紗紙": [
    {n:"無垢", p:{81:18,116:26,151:49,198:45,244:79,320:104}},
    {n:"灰40", p:{116:37,151:49,244:79}},
    {n:"灰50", p:{116:37,151:49,244:79}},
    {n:"灰70", p:{116:37,151:49,244:79}},
    {n:"漆黑", p:{81:23,116:33,151:62,198:57,244:100,320:131}},
    {n:"濃赤", p:{81:23,116:33,151:62,198:57,244:100,320:131}}
  ],
  "美國環保可美紙": [
    {n:"米 Beige F24PT11", p:{346:125}},
    {n:"灰 Gray F24PT10", p:{284:98,406:156}},
    {n:"灰 Gray F24PT09", p:{284:98,406:156}},
    {n:"棕 Brown/牛皮 Khaki F24PT08", p:{284:98,406:156}},
    {n:"黑 Black F24PT07", p:{338:132,487:194}},
    {n:"黑 Black F24PT06", p:{338:110,487:178}},
    {n:"牛皮 Khaki F24PT05", p:{338:110,487:178}},
    {n:"牛皮 Khaki F24PT04", p:{338:110,487:178}},
    {n:"米 Beige F24PT03", p:{338:88,487:144}},
    {n:"白 White F24PT02", p:{338:88,487:144}},
    {n:"白 White F24PT01", p:{338:88,487:144}}
  ],
  "義大利環保奇豔紙/再生雅豔紙": [
    {n:"白 White Recycled", p:{120:19,270:38,320:44}},
    {n:"白 White Primsa", p:{140:44,250:76,320:97}}
  ],
  "麗斯毯紋紙": [
    {n:"02 超白", p:{100:32,120:38,170:58,250:85,320:110}},
    {n:"03 米白", p:{100:32,120:38,170:58,250:85,320:110}},
    {n:"16 紅色", p:{100:32,120:38,170:58,250:85,320:110}},
    {n:"17 深藍", p:{100:32,120:38,170:58,250:85,320:110}},
    {n:"18 黑色", p:{100:32,120:38,170:58,250:85,320:110}}
  ],
  "德國馬諦斯": [
    {n:"粉紅 Pink F6169", p:{120:45,300:105}},
    {n:"紫 Purple F6168", p:{120:45,300:105}},
    {n:"粉紅 Pink F6167", p:{120:45,300:105}},
    {n:"藍 Blue F6166", p:{120:45,300:105}},
    {n:"綠 Green F6165", p:{120:45,300:105}},
    {n:"綠 Green F6164", p:{120:45,300:105}},
    {n:"牛皮 Khaki F6148", p:{120:45,300:105}},
    {n:"紅 Red F6140", p:{120:45,300:105}},
    {n:"藍 Blue F6139", p:{120:45,300:105}},
    {n:"白 White F6124", p:{120:45,300:105}},
    {n:"白 White F6199", p:{120:45,300:105}},
    {n:"橘 Orange/黃 Yellow F6194", p:{120:45,300:105}},
    {n:"灰 Gray F6193", p:{120:45,300:105}},
    {n:"綠 Green F6191", p:{120:45,300:105}},
    {n:"藍 Blue/黑 Black F6189", p:{120:45,300:105}},
    {n:"綠 Green/黑 Black F6188", p:{120:45,300:105}},
    {n:"棕 Brown/黑 Black F6187", p:{120:45,300:105}},
    {n:"綠 Green/黃 Yellow F6186", p:{120:45,300:105}},
    {n:"牛皮 Khaki/米 Beige F6185", p:{120:45,300:105}},
    {n:"米 Beige F6184", p:{120:45,300:105}},
    {n:"藍 Blue F6162", p:{120:45,300:105}},
    {n:"紅 Red F6192", p:{120:45,240:90,300:105}},
    {n:"綠 Green F6190", p:{120:45,240:90,300:105}},
    {n:"灰 Gray/白 White F6172", p:{120:45,300:105}},
    {n:"白 White/粉紅 Pink F6171", p:{120:45,300:105}},
    {n:"紫 Purple F6163", p:{100:35,300:105}},
    {n:"綠 Green F6160", p:{100:35,300:105}},
    {n:"灰 Gray F6157", p:{100:35,300:105}},
    {n:"藍 Blue F6155", p:{100:35,300:105}},
    {n:"白 White F6150", p:{100:35,300:105}},
    {n:"白 White F6149", p:{100:35,300:105}},
    {n:"米 Beige F6146", p:{100:35,300:105}},
    {n:"灰 Gray F6145", p:{100:35,300:105}},
    {n:"藍 Blue F6144", p:{100:35,300:105}},
    {n:"棕 Brown F6138", p:{100:35,300:105}},
    {n:"棕 Brown F6137", p:{100:35,300:105}},
    {n:"綠 Green F6132", p:{100:35,300:105}},
    {n:"黃 Yellow F6131", p:{100:35,300:105}},
    {n:"牛皮 Khaki/米 Beige F6127", p:{100:35,300:105}},
    {n:"灰 Gray F6123", p:{100:35,300:105}},
    {n:"灰 Gray F6121", p:{100:35,300:105}},
    {n:"綠 Green F6116", p:{100:35,300:105}},
    {n:"藍 Blue F6114", p:{100:35,300:105}},
    {n:"牛皮 Khaki F6112", p:{100:35,300:105}},
    {n:"粉紅 Pink F6111", p:{100:35,300:105}},
    {n:"米 Beige F6107", p:{100:35,300:105}},
    {n:"牛皮 Khaki F6106", p:{100:35,300:105}},
    {n:"棕 Brown F6104", p:{100:35,300:105}},
    {n:"綠 Green F6103", p:{100:35,300:105}},
    {n:"藍 Blue F6101", p:{100:35,300:105}},
    {n:"藍 Blue F6159", p:{100:35,200:70,300:105}},
    {n:"紅 Red F6154", p:{100:35,200:70,300:105}},
    {n:"粉紅 Pink F6136", p:{100:35,200:70,300:105}},
    {n:"橘 Orange F6135", p:{100:35,200:70,300:105}},
    {n:"藍 Blue F6134", p:{100:35,200:70,300:105}},
    {n:"綠 Green F6128", p:{100:35,200:70,300:105}},
    {n:"灰 Gray F6125", p:{100:35,200:70,300:105}},
    {n:"黑 Black F6110", p:{100:35,200:70,300:105}}
  ],
  "美國高級晶圓紙": [
    {n:"紅 Red F503", p:{270:104}},
    {n:"黑 Black F502", p:{270:104}},
    {n:"藍 Blue F501", p:{270:104}},
    {n:"白 White F500", p:{118:31,216:64,352:116}}
  ],
  "環保芬蘭紙 (Strerna) Paptic Sterna": [
    {n:"白 White PS", p:{85:46,100:51}}
  ],
  "蒝織色紙": [
    {n:"秋香 36", p:{116:42,198:70}},
    {n:"黃綠 20", p:{116:42,198:70}},
    {n:"草綠 28", p:{116:42,198:70}},
    {n:"水藍 55", p:{116:42,198:70}},
    {n:"灰 07", p:{116:42,198:70}},
    {n:"棕 12", p:{116:42,198:70}},
    {n:"土黃 57", p:{116:42,198:70}},
    {n:"米黃 09", p:{116:42,198:70}},
    {n:"米 05", p:{116:42,198:70}},
    {n:"粉橘 15", p:{116:42,198:70}},
    {n:"綠 32", p:{116:50,198:84}},
    {n:"深藍 31", p:{116:50,198:84}},
    {n:"朱 23", p:{116:50,198:84}},
    {n:"深紅 30", p:{116:50,198:84}},
    {n:"黑 04", p:{116:50,198:84}},
    {n:"深綠 42", p:{116:60,198:100}},
    {n:"深紫 41", p:{116:60,198:100}},
    {n:"赤 43", p:{116:60,198:100}},
    {n:"咖啡 40", p:{116:60,198:100}},
    {n:"白 02", p:{198:70,116:42}}
  ],
  "美國環保象牙紙": [
    {n:"紅 Red F462", p:{216:80,270:100,352:140}},
    {n:"藍 Blue F460", p:{216:80,270:100,352:140}},
    {n:"灰 Gray F458", p:{270:81,352:123}},
    {n:"黑 Black F457", p:{118:38,270:100,352:140,446:178}},
    {n:"棕 Brown F456", p:{118:38,270:100}},
    {n:"米 Beige F455", p:{90:16,118:33,270:81}},
    {n:"白 White F451", p:{90:16,118:33,297:89}},
    {n:"灰 Gray/綠 Green F423", p:{118:33,216:69,270:81}},
    {n:"藍 Blue F422", p:{118:33,270:69}},
    {n:"綠 Green F421", p:{118:33,270:69}},
    {n:"紫 Purple F420", p:{216:69}},
    {n:"藍 Blue F419", p:{270:100,352:140}},
    {n:"灰 Gray F418", p:{216:69,352:123}},
    {n:"灰 Gray F417", p:{216:69,270:81}},
    {n:"紅 Red F416", p:{270:100,352:140}},
    {n:"灰 Gray F415", p:{118:28,352:123}},
    {n:"白 White F414", p:{118:28}},
    {n:"灰 Gray/白 White F413", p:{90:16,118:28}},
    {n:"粉紅 Pink F410", p:{75:16}},
    {n:"白 White/米 Beige F405", p:{75:15,118:33,176:70,216:65}},
    {n:"米 Beige F402", p:{90:16,118:33,176:43}},
    {n:"白 White F401", p:{75:15,118:33,216:83}},
    {n:"白 White F400", p:{90:17,118:36,176:70,216:83,297:89,352:118,446:164}}
  ],
  "皮草紙": [
    {n:"01 奶白 Milk", p:{120:115,2:115,300:115}},
    {n:"02 奶黃 Whipped Cream", p:{120:115,2:115,300:115}}
  ],
  "德國再生環保隕紋紙": [
    {n:"黑 Black FBG09", p:{310:190}},
    {n:"棕 Brown FBG04", p:{310:190}},
    {n:"棕 Brown FBG03", p:{310:190}},
    {n:"灰 Gray FBG08", p:{130:100,310:190}},
    {n:"綠 Green FBG07", p:{130:100,310:190}},
    {n:"藍 Blue FBG06", p:{130:100,310:190}},
    {n:"粉紅 Pink FBG05", p:{130:100,310:190}},
    {n:"白 White FBG02", p:{130:100,310:190}},
    {n:"黑 Black FBG01", p:{130:100,310:190}}
  ],
  "日本再生雲灰卡": [
    {n:"灰 Gray TCG03", p:{350:65}},
    {n:"灰 Gray TCG02", p:{350:65}},
    {n:"灰 Gray TCG01", p:{350:65}}
  ],
  "安格映畫": [
    {n:"白", p:{120:14,140:16,170:20,200:23,240:28}}
  ],
  "林感卡": [
    {n:"白", p:{330:22.6}}
  ],
  "冰雪紙": [
    {n:"01 瑜珈澄", p:{120:80,250:165,360:235}},
    {n:"02 熱情紅", p:{120:80,250:165,360:235}},
    {n:"03 魅力棕", p:{120:80,250:165,360:235}},
    {n:"04 知性藍", p:{120:80,250:165,360:235}},
    {n:"05 神秘黑", p:{120:80,250:165,360:235}},
    {n:"01 雪光", p:{115:80,235:160}},
    {n:"02 銀光", p:{115:80,235:160}},
    {n:"03 銅光", p:{115:80,235:160}},
    {n:"01 白色", p:{90:40,230:100}},
    {n:"02 暖色", p:{90:40,230:100}}
  ],
  "日標 HUWA HUWA": [
    {n:"白", p:{75:9.7,80:10.5,85:9.3,105:12}}
  ],
  "絲紋白紙": [
    {n:"白", p:{240:52,300:62,350:75}},
    {n:"米", p:{240:52,300:62,350:75}},
    {n:"黃", p:{120:24,160:31,240:52,300:62}}
  ],
  "德國環保金豔紙": [
    {n:"白 White G04", p:{310:255}},
    {n:"黑 Black G03", p:{310:255}},
    {n:"灰 Gray G02", p:{310:255}},
    {n:"白 White G01", p:{310:255}}
  ],
  "德國環保金碧紙": [
    {n:"米 Beige FT17", p:{310:275}},
    {n:"米 Beige FT14", p:{310:275}},
    {n:"橘 Orange FT13", p:{310:275}},
    {n:"橘 Orange FT12", p:{310:275}},
    {n:"綠 Green/黃 Yellow FT11", p:{310:275}},
    {n:"棕 Brown FT09", p:{310:275}},
    {n:"黃 Yellow FT04", p:{310:275}},
    {n:"黃 Yellow FT03", p:{310:275}},
    {n:"米 Beige FT16", p:{250:220}},
    {n:"米 Beige FT15", p:{250:220}},
    {n:"黃 Yellow FT05", p:{110:160,310:275}},
    {n:"棕 Brown/牛皮 Khaki FT02", p:{110:160,310:275}},
    {n:"白 White FT01", p:{110:160,310:275}}
  ],
  "魁特紙": [
    {n:"01 牛皮", p:{100:50}},
    {n:"01 白色", p:{188:95,227:115}}
  ],
  "凝雪厚卡": [
    {n:"白", p:{330:34,360:38,390:40,470:78}}
  ],
  "WILD": [
    {n:"01 White 大地白", p:{150:75,2:75,300:225,450:75,850:75}},
    {n:"02 Clay 磚土紅", p:{150:75,2:75,300:225,450:75,850:75}},
    {n:"03 Brown 泥土褐", p:{150:75,2:75,300:225,450:75,850:75}},
    {n:"04 Black 礦石黑", p:{150:75,2:75,300:225,450:75,850:75}},
    {n:"05 Green 草原綠", p:{150:75,2:75,300:225,450:75,850:75}}
  ],
  "美國環保萊妮紙/萊麗紙": [
    {n:"黃 Yellow F633", p:{227:109}},
    {n:"米 Beige F632", p:{227:109}},
    {n:"白 White F631", p:{118:50,227:109,311:153}},
    {n:"黑 Black F673", p:{118:45,216:69}},
    {n:"紅 Red F618", p:{216:69}},
    {n:"白 White F615", p:{90:19,216:55}},
    {n:"藍 Blue F605", p:{90:19,216:55}},
    {n:"米 Beige F607", p:{90:19,118:38,216:55}},
    {n:"灰 Gray F604", p:{90:19,118:38,216:55}},
    {n:"白 White/米 Beige F602", p:{90:19,118:38,216:70}},
    {n:"白 White F601", p:{90:32,118:54,176:75,216:90,352:106}},
    {n:"白 White F600", p:{90:19,118:54,216:70}}
  ],
  "雪莎": [
    {n:"自然白", p:{100:9.5,140:13.4,200:19.2,240:23.2}}
  ],
  "彩畫紙": [
    {n:"白", p:{120:20,160:28,220:45,320:56}}
  ],
  "萊卡超白超雪銅": [
    {n:"白 White HM", p:{150:18.7,170:21.1,200:24.8,250:30.9,300:37.3,350:44}}
  ],
  "韓國星艷紙": [
    {n:"白 White FIF01", p:{100:16,130:19,160:23,190:28,210:31,230:35,260:41}}
  ],
  "英國新百代": [
    {n:"01純白", p:{120:55,250:120,300:140,450:210}},
    {n:"02雪白", p:{120:55,250:120,300:140,450:210}},
    {n:"03米白", p:{120:55,250:120,300:140,450:210}},
    {n:"08深紅", p:{120:55,250:120,300:140,450:210}},
    {n:"10深綠", p:{120:55,250:120,300:140,450:210}},
    {n:"13靛藍", p:{120:55,250:120,300:140,450:210}},
    {n:"14深灰", p:{120:55,250:120,300:140,450:210}},
    {n:"15深咖啡", p:{120:55,250:120,300:140,450:210}},
    {n:"21印度黃", p:{120:55,250:120,300:140,450:210}},
    {n:"22奇異果", p:{120:55,250:120,300:140,450:210}},
    {n:"23草綠", p:{120:55,250:120,300:140,450:210}},
    {n:"24杉綠", p:{120:55,250:120,300:140,450:210}},
    {n:"25南瓜橘", p:{120:55,250:120,300:140,450:210}},
    {n:"26辣紅", p:{120:55,250:120,300:140,450:210}},
    {n:"27胭脂紅", p:{120:55,250:120,300:140,450:210}},
    {n:"28粉紅", p:{120:55,250:120,300:140,450:210}},
    {n:"29珊瑚紅", p:{120:55,250:120,300:140,450:210}},
    {n:"30桃紅", p:{120:55,250:120,300:140,450:210}},
    {n:"31葡萄", p:{120:55,250:120,300:140,450:210}},
    {n:"32紫藤花", p:{120:55,250:120,300:140,450:210}},
    {n:"33粉藍", p:{120:55,250:120,300:140,450:210}},
    {n:"34淺藍", p:{120:55,250:120,300:140,450:210}},
    {n:"35天藍", p:{120:55,250:120,300:140,450:210}},
    {n:"36深藍", p:{120:55,250:120,300:140,450:210}},
    {n:"37粉綠", p:{120:55,250:120,300:140,450:210}},
    {n:"38抹茶綠", p:{120:55,250:120,300:140,450:210}},
    {n:"39加勒比藍", p:{120:55,250:120,300:140,450:210}},
    {n:"40珊瑚藍", p:{120:55,250:120,300:140,450:210}},
    {n:"41卡布奇諾", p:{120:55,250:120,300:140,450:210}},
    {n:"42粉紅玫瑰", p:{120:55,250:120,300:140,450:210}},
    {n:"43野玫瑰", p:{120:55,250:120,300:140,450:210}},
    {n:"44黑莓", p:{120:55,250:120,300:140,450:210}},
    {n:"45波特紅", p:{120:55,250:120,300:140,450:210}},
    {n:"46鵝卵石", p:{120:55,250:120,300:140,450:210}},
    {n:"47石灰", p:{120:55,250:120,300:140,450:210}},
    {n:"48玄武岩", p:{120:55,250:120,300:140,450:210}},
    {n:"49粉灰", p:{120:55,250:120,300:140,450:210}},
    {n:"50鋼鐵灰", p:{120:55,250:120,300:140,450:210}},
    {n:"51信天翁", p:{120:55,250:120,300:140,450:210}},
    {n:"52深黑", p:{120:55,250:120,300:140,450:210}}
  ],
  "德國馬諦斯環保棉紙": [
    {n:"紅 Red FCC05", p:{120:58,350:150}},
    {n:"灰 Gray FCC03", p:{120:58,350:150}},
    {n:"黑 Black FCC04", p:{120:70,350:184}},
    {n:"米 Beige FCC02", p:{120:48,350:130}},
    {n:"白 White FCC01", p:{120:48,350:130}}
  ],
  "格蒙德裱紙": [
    {n:"亮白／萊妮紋", p:{120:50}},
    {n:"核桃棕／萊妮紋", p:{120:60}},
    {n:"鴿子灰／萊妮紋", p:{120:60}},
    {n:"海軍藍／萊妮紋", p:{120:70}},
    {n:"原紅／畫布紋", p:{120:60}},
    {n:"沙金／髮絲紋", p:{130:100}},
    {n:"鋁銀／髮絲紋", p:{130:100}}
  ],
  "德國環保金綺紙": [
    {n:"粉紅 Pink/紅 Red FA04", p:{430:470}},
    {n:"黃 Yellow FA02", p:{430:470}},
    {n:"粉紅 Pink FA03", p:{310:255}},
    {n:"綠 Green/黃 Yellow FA01", p:{310:255}},
    {n:"藍 Blue/黑 Black FR13", p:{310:255}},
    {n:"白 White FR09", p:{310:255}},
    {n:"紅 Red FR12", p:{110:150}},
    {n:"灰 Gray/綠 Green FR11", p:{110:150}},
    {n:"紅 Red FR06", p:{110:150}},
    {n:"綠 Green/黑 Black FR10", p:{110:150,310:255}},
    {n:"綠 Green FR08", p:{110:150,310:255}},
    {n:"紅 Red/綠 Green FR07", p:{110:150,310:255}},
    {n:"灰 Gray FR05", p:{110:150,310:255}},
    {n:"灰 Gray/藍 Blue FR04", p:{110:150,310:255}},
    {n:"白 White FR03", p:{110:150,310:255}},
    {n:"藍 Blue FR02", p:{110:150,310:255}},
    {n:"藍 Blue/黑 Black FR01", p:{110:150,310:255}}
  ],
  "六玉映畫": [
    {n:"白", p:{140:16,200:23,240:28}}
  ],
  /* ══ 手工補的色卡（不是 awk 抓的；重抓牌價時這一段要原樣保留）══════════════
     峻揚「晶鑽紙」—— 老闆 2026-12-18：「全客製紅包袋的晶鑽紙有顏色可以選」。
     峻揚牌價表（營運部\紙張牌價-峻揚紙業.md A12）只給代號 02～10、沒有色名，
     代號↔色名取自 HiPAPER 紙海的晶鑽紙牌價頁（代碼 HIPD06，代號跟我們的完全對得起來）。
     ⚠️ 這不是峻揚官方色卡 → 實際色一律以紙樣為準（頁面本來就會這樣寫）。
     ⚠️ 代號 06 不存在（峻揚表與 HiPAPER 都跳過）→ 總共 8 色，不是 9 色。
     p 的價＝我們自己的峻揚牌價（120g 40／160g 60／240g 90）。這款**同克數各色同價**，
     所以選色不會改價，只改預覽紙色與訂單上寫的色名。
     ⚠️ 灰白 03／粉白 05 的 120g 我們的牌價表沒列（只列 160g、240g）→ p 就不給 120，
        選到 120g 會自動退回該克數的 40 元（同價，不會算錯）。要確認 120g 有沒有這兩色請問峻揚。
     紅色排第一＝這是紅包袋站，預設色就給紅的。 */
  "晶鑽紙": [
    {n:"紅色 10", p:{120:40,160:60,240:90}},
    {n:"暗紅 09", p:{120:40,160:60,240:90}},
    {n:"深藍 07", p:{120:40,160:60,240:90}},
    {n:"黑色 08", p:{120:40,160:60,240:90}},
    {n:"米白 02", p:{120:40,160:60,240:90}},
    {n:"灰白 03", p:{160:60,240:90}},
    {n:"綠白 04", p:{120:40,160:60,240:90}},
    {n:"粉白 05", p:{160:60,240:90}}
  ],
};
