/* 溯音 — 正文内容 */
window.FEATURED = ["日", "五", "魚", "白", "飛", "茶", "心", "國", "家", "人", "月", "學", "江", "我"];

window.TEASERS = [
  { r: "qingchun", h: "“飞”为什么在闽南语里念 pue？", p: "清代钱大昕翻古书发现：上古没有 f 这个音。闽南人嘴里的“飞、肥、房、蜂”至今还是 p、ph 开头——那是两千年前的读法。" },
  { r: "rusheng", h: "“十”字后面那个 p 去哪了？", p: "唐朝的“十”念 dʑip。粤语 sap⁶、闽南语 tsa̍p 把 -p 留到了今天，上海话缩成一个喉塞音，普通话干脆什么都没剩。" },
  { r: "cognate", h: "“五”与藏语 lnga、缅语 ṅāḥ", p: "一二三四五，汉语和藏语、缅语数起数来几乎一模一样。这是汉藏语同出一源最硬的证据。" },
];

window.POEM_LANG_NOTE = {
  oc: "郑张尚芳拟音，机器合成示意", mc: "郑张尚芳《切韵》拟音，机器合成示意", cmn: "汉语拼音", db: "辽宁口音，注汉语拼音",
  yue: "粤拼", nan: "台罗拼音，用读书音", wuu: "国际音标，用读书音", xa: "陕西口音，标国际音标", cd: "成都口音神经语音，标国际音标", hak: "白话字，四县腔",
};

/* ------------------------------------------------------------------ 谱系树 */
window.TREE = {
  W: 1500, H: 640,
  axis: [
    { y: 44, t: "约 6000 年前" }, { y: 140, t: "商周 · 前 1000 年" }, { y: 250, t: "汉—南北朝" },
    { y: 350, t: "隋唐 · 600 年" }, { y: 455, t: "宋元 · 1300 年" }, { y: 590, t: "今天" },
  ],
  nodes: [
    { id: "pst", lang: "pst", label: "原始汉藏语", x: 560, y: 44, w: 130 },
    { id: "tb", label: "藏缅语族", x: 215, y: 140, w: 100, minor: 1 },
    { id: "tib", lang: "tib", label: "藏语", x: 165, y: 250, w: 70 },
    { id: "bur", lang: "bur", label: "缅语", x: 265, y: 250, w: 70 },
    { id: "oc", lang: "oc", label: "上古汉语", x: 800, y: 140, w: 110 },
    { id: "min", label: "早期闽语", x: 445, y: 250, w: 96, minor: 1 },
    { id: "mc", lang: "mc", label: "中古汉语", x: 930, y: 350, w: 110 },
    { id: "kegan", label: "客赣", x: 665, y: 455, w: 64, minor: 1 },
    { id: "wu", label: "早期吴语", x: 925, y: 455, w: 96, minor: 1 },
    { id: "guan", lang: "cmn", label: "近代官话", x: 1260, y: 455, w: 100 },
    { id: "fz", lang: "fz", label: "福州话", x: 360, y: 590, w: 76 },
    { id: "tc", lang: "tc", label: "潮州话", x: 445, y: 590, w: 76 },
    { id: "nan", lang: "nan", label: "闽南语", x: 530, y: 590, w: 76 },
    { id: "hak", lang: "hak", label: "客家话", x: 620, y: 590, w: 76 },
    { id: "nc", lang: "nc", label: "南昌话", x: 705, y: 590, w: 76 },
    { id: "cs", lang: "cs", label: "长沙话", x: 790, y: 590, w: 76 },
    { id: "yue", lang: "yue", label: "粤语", x: 870, y: 590, w: 66 },
    { id: "wuu", lang: "wuu", label: "沪语", x: 945, y: 590, w: 66 },
    { id: "ty", lang: "ty", label: "太原话", x: 1025, y: 590, w: 76 },
    { id: "nj", lang: "nj", label: "南京话", x: 1110, y: 590, w: 76 },
    { id: "cd", lang: "cd", label: "成都话", x: 1195, y: 590, w: 76 },
    { id: "xa", lang: "xa", label: "西安话", x: 1280, y: 590, w: 76 },
    { id: "cmn", lang: "cmn", label: "普通话", x: 1365, y: 590, w: 76 },
    { id: "db", lang: "db", label: "东北话", x: 1450, y: 590, w: 76 },
  ],
  links: [["pst", "tb"], ["tb", "tib"], ["tb", "bur"], ["pst", "oc"], ["oc", "min"], ["min", "fz"], ["min", "tc"], ["min", "nan"], ["oc", "mc"],
    ["mc", "kegan"], ["kegan", "hak"], ["kegan", "nc"], ["mc", "cs"], ["mc", "yue"], ["mc", "wu"], ["wu", "wuu"], ["mc", "ty"],
    ["mc", "guan"], ["guan", "nj"], ["guan", "cd"], ["guan", "xa"], ["guan", "cmn"], ["guan", "db"]],
};

window.STAGES = {
  pst: {
    lang: "pst", title: "原始汉藏语", era: "约 6000–4000 年前 · 没有文字，全靠比较构拟",
    html: `<p>汉语和藏语、缅语、彝语、羌语、景颇语等四百多种语言，被认为出自同一个祖先。近年用词汇做的谱系测年（Sagart 等 2019、张梦翰等 2019）把它的分化定在大约 5900–7200 年前，地点多半在黄河中上游种粟的人群里。</p>
    <p>它没有留下一个字。学者把各语言里意思相同、语音成套对应的词摆在一起——汉语的“五”<span class="ipa">*ŋaːʔ</span>、藏文 <span class="ipa">lnga</span>、缅文 <span class="ipa">ṅāḥ</span>——反推它们共同的出发点，前面加星号 <span class="ipa">*</span> 表示“这是推出来的”。</p>
    <p>推出来的原始语有这些脾气：<b>没有声调</b>；音节开头可以堆好几个辅音；有一批<b>前缀</b>，比如 <span class="ipa">*s-</span> 表示“使……”，<span class="ipa">*g-、*b-、*d-</span> 常挂在数词前面（藏文 <span class="ipa">gsum</span> 三、<span class="ipa">bzhi</span> 四、<span class="ipa">drug</span> 六至今还写着）。</p>
    <div class="callout">这一层最不确定。本站列的“汉藏”形式主要取自马提索夫（J. Matisoff）《原始藏缅语手册》（2003）的构拟，学界常拿它近似整个语系的祖语；谱系怎么分、哪些词真同源，仍有争论。</div>`,
    samples: ["五", "三", "目", "魚", "死", "我", "名"],
    more: `<a href="#/rules/cognate">→ 看汉、藏、缅数词和基本词的对照表</a>`,
  },
  tib: {
    lang: "tib", title: "藏语", era: "藏文创制于 7 世纪 · 今天约 600 万人使用",
    html: `<p>公元 7 世纪，吐蕃大臣吞弥·桑布扎仿照印度字母创制了藏文。它是拼音文字，而且此后一千三百年<b>拼写基本没改</b>——所以藏文就像一张老照片，把当时的发音原样留了下来：<span class="ipa">gsum</span> 三、<span class="ipa">brgyad</span> 八、<span class="ipa">dgu</span> 九，前缀、复辅音、韵尾一个不少。汉语没有这样的照片，只能靠推；藏文因此成了构拟上古汉语最重要的参照。</p>
    <p>口语却一直在变，而且变法和汉语<b>如出一辙</b>。今天的拉萨话：</p>
    <ul><li><b>前缀和复辅音全部脱落</b>：<span class="ipa">gsum → sum</span>，<span class="ipa">brgyad → cɛʔ</span>，<span class="ipa">dgu → ku</span>。</li>
    <li><b>浊音清化，声调诞生</b>：原来的清声母字读高调，浊声母字读低调——和汉语“平分阴阳”的道理完全一样。</li>
    <li><b>韵尾脱落</b>：<span class="ipa">-s、-d</span> 消失并改变了元音，<span class="ipa">-g、-b</span> 弱化成喉塞。</li></ul>
    <p>而青海、甘南的<b>安多藏语</b>至今没有声调，复辅音大半还在——好比藏语里的“闽语”。</p>
    <div class="callout">每个词有两个播放键：<b>古</b>＝按藏文拼写逐个字母读出来（接近 7 世纪的读法）；<b>今</b>＝现代拉萨话。两种都是按国际音标机器合成的示意音。</div>`,
    samples: ["三", "五", "六", "八", "九", "目", "日", "魚", "名", "死"],
    more: `<a href="#/rules/cognate">→ 汉、藏、缅同源词对照表</a>　<a href="#/rules/tonogenesis">→ 汉语的声调也是这样长出来的</a>`,
  },
  bur: {
    lang: "bur", title: "缅语", era: "缅文始见于 1112 年的妙齐提碑 · 今天约 3300 万人为母语",
    html: `<p>缅语和彝语、哈尼语、拉祜语、纳西语等同属藏缅语族的<b>缅彝语支</b>。缅文是 11–12 世纪借孟文字母创制的，拼写同样保守，学者通常用它的碑铭转写（如 <span class="ipa">ṅāḥ</span> 五、<span class="ipa">khrok</span> 六）来和汉语、藏语比较。</p>
    <p>现代仰光话和文字之间的距离也已经很大：</p>
    <ul><li><span class="ipa">r</span> 并入 <span class="ipa">j</span>：<span class="ipa">rā → jà</span>“百”；<span class="ipa">kr、khr</span> 腭化：<span class="ipa">khrok → tɕʰaʊʔ</span>“六”。</li>
    <li><span class="ipa">s → θ</span>，<span class="ipa">c → s</span>：<span class="ipa">sumḥ → θóʊɴ</span>“三”，<span class="ipa">sat → θaʔ</span>“杀”。</li>
    <li>塞音韵尾 <span class="ipa">-p -t -k -c</span> 全部并成喉塞 <span class="ipa">-ʔ</span>（和上海话一样），鼻音韵尾并成一个鼻化成分。</li>
    <li>清鼻音还在：<span class="ipa">n̥ɪʔ</span>“二”、<span class="ipa">m̥ɪ̀ɴ</span>“墨”——上古汉语“黑” <span class="ipa">*m̥-</span> 就是这种音。</li></ul>
    <div class="callout"><b>古</b>＝按缅文转写读（机器合成示意）；<b>今</b>＝现代缅甸语，用的是微软的缅语神经语音。</div>`,
    samples: ["二", "三", "五", "六", "八", "目", "魚", "犬", "死", "黑"],
    more: `<a href="#/rules/cognate">→ 汉、藏、缅同源词对照表</a>`,
  },
  oc: {
    lang: "oc", title: "上古汉语", era: "西周到汉代 · 《诗经》《楚辞》和先秦诸子的语言",
    html: `<p>甲骨文、金文记录的就是这一阶段。汉字不表音，所以上古音得靠四条线索拼出来：<b>《诗经》的押韵</b>（哪些字能押，韵母就相近）、<b>谐声字</b>（“各”能做“洛、路、客”的声旁，说明它们声母有关联）、<b>从中古音往上倒推</b>，以及<b>亲属语言和古代译名</b>。</p>
    <p>拼出来的上古汉语和今天任何方言都差得很远：</p>
    <ul><li><b>没有声调。</b>后来的上声来自喉塞尾 <span class="ipa">*-ʔ</span>，去声来自 <span class="ipa">*-s</span>。</li>
    <li><b>有复辅音。</b>“江”<span class="ipa">*kroːŋ</span>、“蓝”<span class="ipa">*ɡ·raːm</span>、“黑”<span class="ipa">*hmlɯːɡ</span>。</li>
    <li><b>没有 f，没有卷舌音，没有 j q x。</b></li>
    <li><b>元音少而整齐</b>，主流意见是六个：<span class="ipa">i ɯ u e a o</span>。</li>
    <li><b>有词缀。</b>“好”读上声是形容词，读去声（加 <span class="ipa">*-s</span>）成了动词“喜好”。</li></ul>
    <p>本站并列两家拟音：<b>郑张尚芳</b>（2003，覆盖字最全，国内爱好者最常用）和<b>白一平–沙加尔</b>（Baxter & Sagart 2014，国际上引用最多）。两家大框架一致，细节各有主张——比如白-沙认为有咽化辅音（写作 <span class="ipa">ˤ</span>），郑张用长短元音来表示同一个对立。</p>`,
    samples: ["日", "月", "水", "火", "人", "江", "家", "黑"],
    more: `<a href="#/rules/tonogenesis">→ 声调是怎么长出来的</a>　<a href="#/rules/clusters">→ 复辅音</a>　<a href="#/poems">→ 用上古音读《诗经》</a>`,
  },
  mc: {
    lang: "mc", title: "中古汉语", era: "南北朝到唐宋 · 以《切韵》（601 年）为代表",
    html: `<p>隋朝陆法言和八位朋友“论南北是非，古今通塞”，编出韵书《切韵》，宋代增订为《广韵》。它用<b>反切</b>给每个字注音（“东，德红切”：取“德”的声母、“红”的韵母和声调），再加上唐宋的<b>韵图</b>把声母排成“三十六字母”、把韵母分成四个“等”，我们因此能把这套音系的<b>类别</b>分得一清二楚——哪些字同音、哪些不同音，几乎没有争议；有争议的只是每一类具体怎么念。</p>
    <ul><li><b>四声：平、上、去、入。</b>入声字以 <span class="ipa">-p -t -k</span> 收尾。</li>
    <li><b>塞音三分：</b>不送气清音、送气清音、浊音（<span class="ipa">p pʰ b</span>）。今天只有吴语、老湘语还三分。</li>
    <li><b>鼻音尾三分：</b><span class="ipa">-m -n -ŋ</span>。</li>
    <li><b>轻唇音、舌上音刚刚分出来</b>：《切韵》时代“飞”还是 <span class="ipa">p-</span>，到晚唐才变 <span class="ipa">f-</span>。</li></ul>
    <p>除了闽语的口语层，现代各大方言基本都能从这套系统按规律推出来，所以它是整个汉语方言学的“公分母”。本站中古音的国际音标用郑张尚芳拟音，同时给出白一平的拉丁转写（<span class="ipa">X</span> 表上声、<span class="ipa">H</span> 表去声）和《广韵》的音韵地位。</p>`,
    samples: ["日", "月", "白", "十", "國", "學", "心", "飛"],
    more: `<a href="#/rules/rusheng">→ 入声的命运</a>　<a href="#/rules/devoice">→ 浊音清化</a>　<a href="#/rules/tones">→ 四声怎样变成八调</a>`,
  },
  nan: {
    lang: "nan", title: "闽南语", era: "厦门、漳州、泉州、台湾、潮汕及东南亚 · 约 5000 万人",
    html: `<p>闽语是汉语方言里<b>最早分家</b>的一支：汉末到六朝，北方移民分批入闽，他们带来的口语没有赶上后来中原发生的许多变化。所以闽南语的口语音（白读）里留着比《切韵》还老的东西——<b>没有 f</b>（飞 pue、房 pâng）、<b>没有卷舌和舌上音</b>（茶 tê、竹 tik、猪 ti），等于给钱大昕的“古无轻唇音、古无舌上音”做了活证。</p>
    <p>唐宋以后，读书人又把一整套接近《切韵》的读书音（文读）带进来，于是几乎每个常用字都有两个读法：三 <span class="ipa">sam / sann</span>、学 <span class="ipa">ha̍k / o̍h</span>、大 <span class="ipa">tāi / tuā</span>。</p>
    <ul><li>入声 <span class="ipa">-p -t -k</span> 俱全，白读还多出一个喉塞尾 <span class="ipa">-h</span>。</li><li><span class="ipa">-m -n -ng</span> 三个鼻尾俱全，另有鼻化韵（写作 <span class="ipa">-nn</span>）。</li>
    <li>古鼻音声母部分变成浊塞音：母 <span class="ipa">bó</span>、我 <span class="ipa">guá</span>、日 <span class="ipa">ji̍t</span>。</li><li>七个声调，连读时前字几乎都要变调。</li></ul>
    <p>本站闽南语用<b>台罗拼音</b>标注，发音为台湾优势腔（与厦门、漳州音很接近）。</p>`,
    samples: ["飛", "茶", "竹", "三", "日", "學", "我", "十"],
    more: `<a href="#/rules/qingchun">→ 古无轻唇音</a>　<a href="#/rules/sheshang">→ 古无舌上音</a>　<a href="#/rules/wenbai">→ 文白异读</a>`,
  },
  wuu: {
    lang: "wuu", title: "沪语（上海话）", era: "吴语太湖片 · 上海市区",
    html: `<p>吴语最出名的是<b>把中古的浊音原样留了下来</b>：“平、同、大、白”在上海话里声母是 <span class="ipa">b d d b</span>，和“兵、东、带、百”的 <span class="ipa">p t t p</span>、“拼、通、太、拍”的 <span class="ipa">pʰ tʰ tʰ pʰ</span> 三套分明——这正是《切韵》的格局，官话、粤语、闽语都已经丢了。</p>
    <ul><li><b>入声并成一个喉塞音</b> <span class="ipa">-ʔ</span>：十 <span class="ipa">zəʔ</span>、六 <span class="ipa">loʔ</span>、八 <span class="ipa">paʔ</span>，短促但分不出 p/t/k。</li>
    <li><b>鼻音尾大量弱化</b>：三 <span class="ipa">sᴇ</span>、南 <span class="ipa">nø</span> 干脆没有鼻音，“江” <span class="ipa">kɑ̃</span> 只剩鼻化。</li>
    <li><b>声调只剩五个</b>，而且清声母字调子高、浊声母字调子低（“阴高阳低”）。连读时整个词的调子由第一个字决定。</li>
    <li>也有文白异读：人 <span class="ipa">ȵin</span>（白）/ <span class="ipa">zən</span>（文），家 <span class="ipa">ka</span>（白）/ <span class="ipa">tɕia</span>（文）。</li></ul>
    <p>今天的上海话是 1843 年开埠后，松江本地话与苏州、宁波等地移民的口音融合出来的，历史不到两百年，但它继承的吴语底子很老。</p>`,
    samples: ["白", "大", "同", "日", "學", "十", "家", "三"],
    more: `<a href="#/rules/devoice">→ 浊音清化（以及吴语为什么没清化）</a>`,
  },
  yue: {
    lang: "yue", title: "粤语", era: "广州、香港、澳门及海外 · 约 8000 万人",
    html: `<p>粤语的韵尾是各大方言里<b>保存得最完整</b>的：<span class="ipa">-p -t -k</span> 和 <span class="ipa">-m -n -ng</span> 六个一个不少，和《切韵》一一对应。用粤语读唐诗，入声韵脚依然短促有力。</p>
    <ul><li><b>九声六调。</b>平上去入各分阴阳，阴入又按元音长短分成两个（北 bak¹ / 百 baak³）。</li>
    <li><b>没有腭化。</b>“见、金、江”还是 <span class="ipa">k-</span>（gin³、gam¹、gong¹），“精、小”还是 <span class="ipa">ts- s-</span>。</li>
    <li><b>微母还念 m-</b>：文 man⁴、晚 maan⁵、味 mei⁶。</li>
    <li>浊音已经清化（平声、上声送气，去声、入声不送气）。</li><li>长短 a 对立：三 saam¹ ≠ 心 sam¹。</li></ul>
    <p>粤语大体是唐宋时期南下的中原汉语的后代，叠加了岭南原住民语言（古越语）的底层。本站用<b>粤拼</b>（Jyutping）标注。</p>`,
    samples: ["十", "六", "白", "心", "三", "家", "見", "文"],
    more: `<a href="#/rules/rusheng">→ 入声</a>　<a href="#/rules/mcoda">→ -m 韵尾</a>　<a href="#/rules/tones">→ 九声六调怎么来的</a>`,
  },
  guan: {
    lang: "cmn", title: "近代官话", era: "元明清 · 以《中原音韵》（1324 年）为起点",
    html: `<p>元代周德清为写北曲的人编了《中原音韵》，记录的是大都（北京）一带的实际口语。和《切韵》比，北方话已经面目全非：</p>
    <ul><li><b>“平分阴阳”</b>：平声按声母清浊分成阴平、阳平两个调。</li><li><b>“入派三声”</b>：入声字的塞音尾脱落，分别并进平、上、去。</li>
    <li><b>浊音清化</b>完成：<span class="ipa">b d g</span> 一律变成 <span class="ipa">p t k</span> 或 <span class="ipa">pʰ tʰ kʰ</span>。</li></ul>
    <p>但它还有 <span class="ipa">-m</span> 尾（“侵寻、监咸、廉纤”三个闭口韵），“见”和“箭”也还不同音。<span class="ipa">-m</span> 并入 <span class="ipa">-n</span> 是明代的事；<span class="ipa">k-</span> 和 <span class="ipa">ts-</span> 在 i、ü 前合并成 j q x（尖团合流）更晚，到清代中叶才完成——所以“北京”的旧拼法是 Peking，“天津”是 Tientsin。</p>`,
    samples: [],
    more: `<a href="#/rules/palatal">→ 尖团合流</a>　<a href="#/rules/rusheng">→ 入派三声</a>`,
  },
  xa: {
    lang: "xa", title: "西安话", era: "中原官话 · 关中片 · 陕西中部",
    html: `<p>西安是周、秦、汉、唐的都城，但今天的西安话并不是“唐朝话”——它和北京话一样是近代官话的后代，入声、浊音、<span class="ipa">-m</span> 尾都没有了。它代表的<b>中原官话</b>从关中一直铺到河南、鲁南、皖北，使用人口近两亿。</p>
    <ul><li><b>四个声调，调值和普通话几乎相反</b>：阴平低降（21），阳平升（24），上声高降（53），去声高平（44 或 55）。所以西安人说“陕西”，在北京人听来像“闪戏”。</li>
    <li><b>入声字按声母清浊分派</b>：清声母和鼻音、边音声母的归阴平（八 <span class="ipa">pa²¹</span>、六 <span class="ipa">liɤu²¹</span>、日 <span class="ipa">əɻ²¹</span>），全浊声母的归阳平（白 <span class="ipa">pei²⁴</span>、十 <span class="ipa">ʂʅ²⁴</span>）——比北京话规整得多。</li>
    <li><b>疑母、影母开口字保留 ŋ-</b>：我 <span class="ipa">ŋɤ⁵³</span>、爱、安、额。</li>
    <li>鼻音韵尾弱化成鼻化元音：三 <span class="ipa">sã</span>、心 <span class="ipa">ɕiẽ</span>。</li>
    <li>老派把“猪、出、书、水”念成 <span class="ipa">pf-、pfʰ-、f-</span>（书 fu、水 fei）。</li></ul>
    <div class="callout">西安话的发音用的是微软的陕西口音神经语音，它读的是通行读法，个别字和这里标的音标（老派、白读）对不上；一个字有两个读音时，第二个用音标合成。</div>`,
    samples: ["白", "十", "八", "六", "日", "我", "三", "心", "大"],
  },
  cd: {
    lang: "cd", title: "成都话", era: "西南官话 · 四川、重庆、云南、贵州、湖北、广西北部",
    html: `<p>西南官话是汉语里<b>使用人口最多的次方言</b>，两亿七千万人，从武汉到昆明都能通话。它很年轻：明初和清初两次“湖广填四川”，移民把湖北一带的官话带进了西南。</p>
    <ul><li><b>入声整个归阳平</b>——这是西南官话的身份证。白 <span class="ipa">pɛ²¹</span>、十 <span class="ipa">sɿ²¹</span>、八 <span class="ipa">pa²¹</span>、日 <span class="ipa">zɿ²¹</span>、六 <span class="ipa">nu²¹</span>，一律低降调。</li>
    <li><b>不分平翘舌</b>（知、资同音），<b>不分 n 和 l</b>，<b>不分前后鼻音</b>（心＝星，根＝庚）。</li>
    <li><b>二等字没有腭化</b>：街 <span class="ipa">kai</span>、鞋 <span class="ipa">xai</span>、咸 <span class="ipa">xan</span>、巷、敲——停在了北京话几百年前的样子。</li>
    <li>疑母、影母开口字读 ŋ-：我 <span class="ipa">ŋo⁵³</span>、安、爱、硬。</li>
    <li>四个声调：阴平 55、阳平 21、上声 53、去声 213。</li></ul>
    <div class="callout">成都话的发音来自通义千问开源的 Qwen3-TTS 模型里的成都口音音色（“程川”），在本地显卡上合成。它是照着汉字用四川话念的，个别字的读法可能和这里标的音标（老派、白读）不完全一致；一个字有两个读音时，第二个仍是按音标合成的。</div>`,
    samples: ["白", "十", "八", "六", "日", "街", "鞋", "我", "國"],
  },
  nj: {
    lang: "nj", title: "南京话", era: "江淮官话 · 江苏、安徽中部",
    html: `<p>江淮官话夹在官话和吴语之间。六朝时南京说的是吴语，永嘉南渡以后北方话一层层盖上来，到明代，南京话成了全国官话的标准——郑和下西洋、利玛窦学汉语、早期西方人拼写的 Nanking、Peking，记的都是这种口音。普通话里许多读书音（如“色 sè、白 bó、学 xué”）也来自南京官话。</p>
    <ul><li><b>还保留入声</b>，是官话里的异类：所有入声字并成一个短促的高调，带喉塞尾。白 <span class="ipa">pəʔ⁵</span>、十 <span class="ipa">ʂʅʔ⁵</span>、八 <span class="ipa">paʔ⁵</span>、六 <span class="ipa">luʔ⁵</span>。</li>
    <li><b>老派分尖团</b>：心 <span class="ipa">sĩ</span>（尖）和“欣”不同音。</li>
    <li>n、l 不分；鼻尾弱化成鼻化元音：三 <span class="ipa">sã</span>。</li>
    <li>五个声调：阴平 31、阳平 24、上声 11（212）、去声 44、入声 5。</li></ul>
    <div class="callout">南京话的发音是按国际音标机器合成的示意音。</div>`,
    samples: ["白", "十", "八", "六", "日", "三", "心", "大"],
  },
  ty: {
    lang: "ty", title: "太原话", era: "晋语 · 山西及陕北、内蒙古中西部、豫北、冀西",
    html: `<p>晋语原先算作官话的一支，1985 年李荣主张把它独立出来，理由只有一条：<b>“山西省以及毗连地区有入声的方言。”</b>太行山和黄河把这片地方围成了一个语音上的保守区，周围的官话都丢了入声，这里没丢。</p>
    <ul><li><b>入声带喉塞尾，分阴阳两调</b>：八 <span class="ipa">paʔ²</span>、日 <span class="ipa">ɻəʔ²</span>（阴入，低）；白 <span class="ipa">piəʔ⁵⁴</span>、十 <span class="ipa">səʔ⁵⁴</span>（阳入，高）。</li>
    <li><b>平声不分阴阳</b>（太原）：天、田同调，都是 11。这在汉语方言里很少见。</li>
    <li><b>文白异读多</b>：白，文读 <span class="ipa">pai¹¹</span>，白读 <span class="ipa">piəʔ⁵⁴</span>；六，文读 <span class="ipa">liəu⁴⁵</span>，白读 <span class="ipa">luəʔ²</span>。</li>
    <li>鼻尾合并、弱化：三 <span class="ipa">sæ̃</span>，前后鼻音不分（心 <span class="ipa">ɕiŋ</span>）。</li>
    <li>有一批“圪”头词（圪蹴、圪台、圪洞）和分音词（“摆”说成“薄来”），被认为和上古复辅音有关。</li></ul>
    <div class="callout">太原话的发音来自阿里开源的 Fun-CosyVoice 3 模型，在本地显卡上合成，用的是它的“山西话”指令。它是照着汉字读的，不是按音标拼的：音色是一位普通话女声，读法是模型学到的山西话口音，个别字可能和这里标的太原音标不一致。一个字有两个读音时，第二个仍是按音标合成的示意音。</div>`,
    samples: ["白", "十", "八", "六", "日", "三", "心", "大"],
  },
  cs: {
    lang: "cs", title: "长沙话", era: "湘语 · 湖南",
    html: `<p>湘语分新老两派。<b>老湘语</b>（双峰、娄底）和吴语一样保留着浊音 b d g，所以早年有学者把吴、湘合称“吴楚”一系；<b>新湘语</b>以长沙为代表，受西南官话冲刷，浊音已经清化。</p>
    <ul><li><b>古浊音不论平仄，一律变成不送气清音</b>：同 <span class="ipa">tən¹³</span>、白 <span class="ipa">pɤ²⁴</span>、大 <span class="ipa">tai²¹</span>、坐 <span class="ipa">tso²¹</span>。这是湘语最要紧的特征——官话是“平送仄不送”，客赣是“全送”，湘语是“全不送”。</li>
    <li><b>入声没有塞音尾，但自成一个声调</b>（24）：白、十、八、六、日都是这个调。</li>
    <li>六个声调：阴平 33、阳平 13、上声 41、阴去 45、阳去 21、入声 24——去声分阴阳。</li>
    <li>日母白读保留鼻音：日 <span class="ipa">ȵi²⁴</span>、人、热；疑母读 ŋ-：我 <span class="ipa">ŋo⁴¹</span>。</li>
    <li>n、l 不分，f、h 相混（“湖南”听起来像“扶兰”）。</li></ul>
    <div class="callout">长沙话的发音来自阿里开源的 Fun-CosyVoice 3 模型，在本地显卡上合成，用的是它的“湖南话”指令。它是照着汉字读的，不是按音标拼的：音色是一位普通话女声，读法是模型学到的湖南话口音，个别字可能和这里标的长沙音标不一致。一个字有两个读音时，第二个仍是按音标合成的示意音。</div>`,
    samples: ["同", "白", "大", "坐", "十", "八", "日", "我", "三"],
  },
  nc: {
    lang: "nc", title: "南昌话", era: "赣语 · 江西中北部及湘东、鄂东南、皖西南",
    html: `<p>江西自古是“吴头楚尾”，又是历次北人南迁的通道。赣语和客家话关系最近，很多学者把两者合称<b>客赣方言</b>。</p>
    <ul><li><b>古浊音不论平仄，一律变成送气清音</b>：白 <span class="ipa">pʰaʔ²</span>、大 <span class="ipa">tʰai¹¹</span>、坐 <span class="ipa">tsʰo¹¹</span>、同 <span class="ipa">tʰuŋ²⁴</span>。普通话里“白、大、坐”都不送气，南昌话全送气——这是客赣方言的共同标志。</li>
    <li><b>保留入声</b>，收 <span class="ipa">-t</span> 和 <span class="ipa">-ʔ</span>（来自 -k），<span class="ipa">-p</span> 已并入 <span class="ipa">-t</span>：十 <span class="ipa">sɨt²</span>、八 <span class="ipa">pat⁵</span>、日 <span class="ipa">ȵit⁵</span>、白 <span class="ipa">pʰaʔ²</span>、六 <span class="ipa">liuʔ⁵</span>。</li>
    <li>七个声调，入声分阴阳，去声也分阴阳。</li>
    <li>日母读鼻音：日 <span class="ipa">ȵit</span>、人、热；疑母读 ŋ-：我 <span class="ipa">ŋo²¹³</span>。</li>
    <li><span class="ipa">-m</span> 尾已并入 <span class="ipa">-n</span>：三 <span class="ipa">san</span>、心 <span class="ipa">ɕin</span>。</li></ul>
    <div class="callout">南昌话的发音来自阿里开源的 Fun-CosyVoice 3 模型，在本地显卡上合成，用的是它的“江西话”指令。它是照着汉字读的，不是按音标拼的：音色是一位普通话女声，读法是模型学到的江西话口音，个别字可能和这里标的南昌音标不一致。一个字有两个读音时，第二个仍是按音标合成的示意音。</div>`,
    samples: ["白", "大", "坐", "同", "十", "八", "日", "我", "三"],
  },
  hak: {
    lang: "hak", title: "客家话", era: "梅县、惠州、赣南、闽西、台湾及海外 · 约 4400 万人",
    html: `<p>“客家”是相对于“土著”说的：唐末到宋元，中原和江淮的移民一批批翻过南岭，住进了粤东、闽西、赣南的山区。他们的话以广东梅县为标准，台湾的四县腔和它几乎一样。</p>
    <ul><li><b>古浊音一律送气</b>，和赣语相同：白 <span class="ipa">pha̍k</span>、大 <span class="ipa">thai</span>、坐 <span class="ipa">chhô</span>、同 <span class="ipa">thùng</span>。</li>
    <li><b>韵尾和粤语一样齐全</b>：<span class="ipa">-p -t -k</span> 和 <span class="ipa">-m -n -ng</span>。十 <span class="ipa">sṳ̍p</span>、八 <span class="ipa">pat</span>、六 <span class="ipa">liuk</span>、三 <span class="ipa">sâm</span>、心 <span class="ipa">sîm</span>。</li>
    <li><b>一部分古上声字读阴平</b>，这是客家话独有的：坐 <span class="ipa">chhô</span>、我 <span class="ipa">ngô</span>、马 <span class="ipa">mâ</span>、冷 <span class="ipa">lâng</span>。</li>
    <li>留着一些重唇音：飞 <span class="ipa">pî</span>、肥 <span class="ipa">phì</span>、分 <span class="ipa">pûn</span>；日母、疑母读 ng-：日 <span class="ipa">ngit</span>、人 <span class="ipa">ngìn</span>。</li>
    <li>六个声调；没有撮口呼（没有 ü）。</li></ul>
    <p>本站客家话用教会罗马字<b>白话字</b>（Pha̍k-fa-sṳ）标注，发音是台湾四县腔。</p>
    <div class="callout">客家话的发音来自 Meta 的 MMS 客家话神经语音模型，直接输入白话字合成。</div>`,
    samples: ["白", "大", "坐", "同", "十", "八", "六", "日", "三", "心", "飛"],
  },
  tc: {
    lang: "tc", title: "潮州话", era: "闽语 · 潮汕地区及泰国、柬埔寨等海外潮人社区",
    html: `<p>潮汕话在分类上属于闽南语的一个片，是宋元以后莆田、泉州、漳州一带的移民带到粤东的。但它独立发展了七八百年，和厦门话已经不能顺畅通话。</p>
    <ul><li><b>八个声调齐全</b>：平上去入各分阴阳，是汉语方言里少有的“标准八调”。</li>
    <li><b>韵尾重新洗牌</b>：<span class="ipa">-n、-t</span> 没有了，分别并入 <span class="ipa">-ŋ、-k</span>；<span class="ipa">-m、-p</span> 还在。十 <span class="ipa">tsap⁴</span>、日 <span class="ipa">dzik⁴</span>（厦门是 ji̍t）、心 <span class="ipa">sim³³</span>。</li>
    <li>和闽南语一样<b>没有轻唇音、舌上音</b>：飞 <span class="ipa">pue³³</span>、茶 <span class="ipa">te⁵⁵</span>、竹 <span class="ipa">tek²</span>。</li>
    <li>文白异读多，鼻化韵多：三，白读 <span class="ipa">sã³³</span>，文读 <span class="ipa">sam³³</span>；我 <span class="ipa">ua⁵²</span>。</li></ul>
    <div class="callout">潮州话的发音是按国际音标机器合成的示意音，鼻化韵没有合成出来。</div>`,
    samples: ["十", "日", "八", "六", "三", "心", "飛", "茶", "我"],
  },
  fz: {
    lang: "fz", title: "福州话", era: "闽语 · 闽东 · 福州、宁德及马祖",
    html: `<p>福州话代表闽东方言，和闽南语同属闽语，但彼此完全听不懂。它在闽语里以<b>音变花样多</b>出名。</p>
    <ul><li><b>韵尾高度合并</b>：鼻音只剩 <span class="ipa">-ŋ</span>（三 <span class="ipa">saŋ⁵⁵</span>、心 <span class="ipa">siŋ⁵⁵</span>），塞音只剩喉塞 <span class="ipa">-ʔ</span>（十 <span class="ipa">sɛiʔ⁵</span>、八 <span class="ipa">paiʔ²⁴</span>、日 <span class="ipa">niʔ⁵</span>）。</li>
    <li><b>“变韵”</b>：同一个韵母在不同声调里元音不一样（紧音、松音）；<b>“声母类化”</b>：连读时后一个字的声母会被前字韵尾同化。</li>
    <li>七个声调。</li>
    <li>和闽南语一样没有 f，知组读 t：飞 <span class="ipa">pui⁵⁵</span>（白）/ <span class="ipa">hi⁵⁵</span>（文）；日母白读是 n-：日 <span class="ipa">niʔ</span>。</li>
    <li>文白异读成系统：白，白读 <span class="ipa">paʔ⁵</span>，文读 <span class="ipa">pɛiʔ⁵</span>。</li></ul>
    <div class="callout">福州话的发音是按国际音标机器合成的示意音。</div>`,
    samples: ["十", "八", "六", "日", "三", "心", "飛", "白", "我"],
  },
  cmn: {
    lang: "cmn", title: "普通话", era: "以北京语音为标准音 · 官话方言",
    html: `<p>官话是变得<b>最快、最简</b>的一支：声调只剩四个，韵尾只剩 <span class="ipa">-n -ng</span> 两个，入声、浊塞音、<span class="ipa">-m</span> 尾全部消失。同音字因此暴增——“十、石、食、识、实、拾”在唐朝是六个不同的音，现在一律 shí——汉语于是大量改用双音节词来区分意思。</p>
    <p>它也有自己的<b>创新</b>：卷舌音 zh ch sh r、腭化出来的 j q x、儿化韵、轻声，都是中古没有的东西。</p>
    <p>听上去最“标准”的普通话，在汉语的家谱里其实是最年轻、离祖宗最远的一个。</p>`,
    samples: ["日", "月", "白", "十", "國", "學", "家", "飛"],
  },
  db: {
    lang: "db", title: "东北话", era: "东北官话 · 黑龙江、吉林、辽宁大部及内蒙古东部",
    html: `<p>东北话非常年轻：清末解除封禁以后，山东、河北的农民“闯关东”，两三代人就磨合出了这种口音。它和北京话同出一源，互相听懂毫无困难，所以也有学者把两者合称“北京–东北官话”。</p>
    <p>差别主要在这几处：</p>
    <ul><li><b>调子平。</b>阴平不到 55，只有 44 甚至 33；去声也降不到底——“东北味儿”主要就来自调值。</li>
    <li><b>入声字归调更“乱”</b>，归上声的尤其多：国 guǒ、福 fǔ、节 jiě、职 zhǐ。</li>
    <li><b>口语里留着一批白读</b>：街 gāi、客 qiě、学 xiáo、角 jiǎo、色 shǎi、取 qiǔ、耕 jīng。</li>
    <li><b>部分地区日母读成零声母</b>：人 yín、肉 yòu、热 yè、日头 yì tou——这是胶东移民带来的。</li>
    <li>开口呼零声母字前加 n：爱 nài、饿 nè、鹅 né。平舌、翘舌常常自由变读。</li></ul>
    <p>本站东北话的发音用辽宁口音；有口语特殊读法的字另外标出。</p>`,
    samples: ["人", "肉", "國", "街", "學", "客", "色", "愛"],
    more: `<a href="#/rules/dongbei">→ 东北话专题</a>`,
  },
};

window.TIMELINE = `
<p><b>约公元前 1250 年</b>　殷墟甲骨文，汉语最早的成系统文字记录。</p>
<p><b>公元前 11–前 6 世纪</b>　《诗经》三百零五篇陆续成篇。它的押韵是构拟上古韵母最重要的材料。</p>
<p><b>公元 100 年</b>　许慎《说文解字》，系统分析了“形声”——八成以上的汉字带声旁，等于给上古声母留了线索。</p>
<p><b>3–6 世纪</b>　佛经大量翻译。梵文是拼音文字，“佛陀＝Buddha”“南无＝namo”这类对音成了测定古音的标尺。反切注音法也在这时成熟。</p>
<p><b>601 年</b>　陆法言《切韵》成书，中古音的标准坐标。1008 年增订为《广韵》。</p>
<p><b>8–9 世纪</b>　轻唇音（f）从重唇音（p）里分出来；日本遣唐使带回“汉音”，朝鲜、越南也系统借入汉字读音。</p>
<p><b>1324 年</b>　周德清《中原音韵》：北方话入声消失、浊音清化，近代官话成形。</p>
<p><b>18 世纪</b>　清代古音学全盛。顾炎武、江永、段玉裁、钱大昕、王念孙把上古韵部和声母的大类分了出来。1743 年《圆音正考》教旗人分辨尖团音——说明当时北京话已经分不清了。</p>
<p><b>1915–1926 年</b>　瑞典人高本汉（B. Karlgren）第一次用历史比较法和国际音标给中古、上古汉语拟音，把“类”变成了能念出来的“音”。</p>
<p><b>1954 年至今</b>　奥德里古尔提出声调起源于韵尾，雅洪托夫、蒲立本、李方桂、郑张尚芳、白一平、沙加尔等相继修订，上古音的面貌越来越清楚，也越来越不像“汉语”。</p>`;

/* ------------------------------------------------------------------ 音变规律 */
const G0 = "汉藏语 → 上古", G1 = "上古 → 中古", G2 = "中古 → 现代方言", G3 = "方言专题";
window.RULES = [
  {
    id: "cognate", group: G0, short: "汉藏同源", when: "六千年前的共同词汇", title: "汉藏同源：一二三四五，数给你听",
    one: "汉语、藏语、缅语的数词、代词和身体词，是成套对应的。",
    html: `<p>判断两种语言是不是亲戚，不能看几个词像不像，要看最不容易借的基本词——数词、人称、身体部位、日月水火——是不是<b>成批地、有规律地</b>对应。汉语和藏缅语正是这样。</p>
    <p>看“五”：上古汉语 <span class="ipa">*ŋaːʔ</span>，藏文 <span class="ipa">lnga</span>，缅文 <span class="ipa">ṅāḥ</span>；再看“我”：<span class="ipa">*ŋaːlʔ</span>（吾 <span class="ipa">*ŋaː</span>）、藏文 <span class="ipa">nga</span>、缅文 <span class="ipa">ṅā</span>；“鱼”：<span class="ipa">*ŋa</span>、藏文 <span class="ipa">nya</span>、缅文 <span class="ipa">ṅāḥ</span>。三个词都是 ŋ- 加 a，对应得整整齐齐。今天粤语的“五”ng⁵、“我”ngo⁵，上海话的“五”“鱼”都念 <span class="ipa">ŋ̍</span>，还带着那个六千年前的鼻音。</p>
    <p>藏文是 7 世纪创制的拼音文字，拼写凝固了当时的发音，所以前缀都还写着：<span class="ipa">g-sum</span> 三、<span class="ipa">b-zhi</span> 四、<span class="ipa">d-rug</span> 六、<span class="ipa">b-rgyad</span> 八、<span class="ipa">d-gu</span> 九。汉语很早就把这些前缀磨掉了，只在少数字里留下痕迹——“八” <span class="ipa">*preːd</span> 的 p- 和 r、“百” <span class="ipa">*praːɡ</span>，对的正是藏文 <span class="ipa">brgyad</span>、<span class="ipa">brgya</span>。</p>`,
    tables: [
      { cap: "数词", chars: ["二", "三", "四", "五", "六", "八", "九", "百"], cols: ["pst", "tib", "bur", "oc", "mc", "cmn", "yue"], hl: ["pst", "oc"] },
      { cap: "基本词", chars: ["我", "汝", "目", "耳", "日", "魚", "犬", "馬", "死", "殺", "名", "心", "年", "黑", "苦", "無", "飛", "毒", "織", "節", "薪", "蝨"], cols: ["pst", "tib", "bur", "oc", "mc", "cmn", "nan"], hl: ["pst", "oc"] },
    ],
    after: `<p>注意几个有意思的地方：汉语口语早就改说“眼、狗”，而同源的是文言里的“目、犬”；藏语的“木头” <span class="ipa">shing</span> 对应的不是“木”而是“薪”（柴火）；“七”和“十”藏语用了别的词根（<span class="ipa">bdun、bcu</span>），而缅语的“七” <span class="ipa">khu-nac</span> 里那个 <span class="ipa">nac</span>，和“二” <span class="ipa">nhac</span> 是同一个词根——五加二。</p>`,
  },
  {
    id: "tonogenesis", group: G1, short: "声调起源", when: "上古晚期到南北朝", title: "声调是长出来的：韵尾 -ʔ 和 -s",
    one: "上古汉语没有声调。上声来自喉塞尾，去声来自 -s 尾。",
    html: `<p>1954 年，法国学者奥德里古尔（A.-G. Haudricourt）研究越南语时发现：越南语的声调不是自古就有的，“问声、跌声”对应亲属语言里的喉塞尾，“锐声、重声”对应 <span class="ipa">-s / -h</span> 尾。韵尾丢了，原本由它带出来的音高差别留了下来，就成了声调。他随即指出，汉语的<b>上声和去声是同一个来历</b>。</p>
    <p>证据来自好几个方向：</p>
    <ul><li><b>古代译名。</b>《三国志》把日本的 Tsushima 写作“对马”。“对”是去声字，上古音 <span class="ipa">*tuːbs</span>，那个 -s 正好对上 tsu-<b>s</b>-。</li>
    <li><b>“四声别义”。</b>“好”读上声是形容词，读去声是动词；“王”读平声是名词，读去声是“称王”；“衣”平声是衣服，去声是“穿”。这不是凭空变调，而是加了一个派生后缀 <span class="ipa">*-s</span>——和藏文的 <span class="ipa">-s</span> 后缀用法相似。</li>
    <li><b>押韵。</b>《诗经》里去声字常和入声字押韵（<span class="ipa">-ks、-ts</span> 和 <span class="ipa">-k、-t</span> 只差一个 s），平上去之间却不大分。</li></ul>
    <p>于是四声的来历是：<b>平声</b>＝不带这两种尾巴的音节；<b>上声</b>＝<span class="ipa">*-ʔ</span>；<b>去声</b>＝<span class="ipa">*-s</span>；<b>入声</b>＝<span class="ipa">*-p -t -k</span>。在下表的上古音里找找那个 ʔ 和 s。</p>`,
    tables: [
      { cap: "上声字：上古带喉塞尾 -ʔ", chars: ["子", "女", "五", "耳", "馬", "雨", "母", "火", "九", "水", "手", "口"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc"], bothOC: true },
      { cap: "去声字：上古带 -s 尾", chars: ["二", "四", "大", "地", "去", "見", "病", "味", "問", "萬"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc"], bothOC: true },
    ],
    after: `<div class="callout">听的时候请注意：上古音没有声调，所以合成音一律平着念；中古音的四声具体调值今天已无法确知，本站按通行的示意读法处理——平声平、上声升、去声降、入声短。</div>`,
  },
  {
    id: "clusters", group: G1, short: "复辅音", when: "上古 → 汉代", title: "复辅音：“各”和“洛”为什么共用一个声旁",
    one: "上古汉语有 kr-、pr-、ɡl- 这样的辅音丛，汉代以后才简化掉。",
    html: `<p>造形声字的人挑声旁，总是挑读音相近的。可是“各”<span class="ipa">k-</span> 做了“洛、路、落” <span class="ipa">l-</span> 的声旁，“监” <span class="ipa">k-</span> 做了“蓝、览” <span class="ipa">l-</span> 的声旁，“京” <span class="ipa">k-</span> 做了“凉、谅” <span class="ipa">l-</span> 的声旁——k 和 l 明明不像。最顺的解释是：造字的时候，这些字的声母是 <span class="ipa">kr- / ɡr-</span> 一类的<b>复辅音</b>，后来有的丢了 r 剩下 k，有的丢了 k，r 再变成 l。</p>
    <p>旁证不少。《尔雅》郭璞注说“蜀人呼笔为不律”——“笔” <span class="ipa">*prud</span> 被拉长念成两个音节。泰语的“靛青”是 <span class="ipa">khraam</span>，正对汉语的“蓝” <span class="ipa">*ɡ·raːm</span>；藏文“冷”是 <span class="ipa">grang</span>，对“凉” <span class="ipa">*ɡ·raŋ</span>。</p>
    <p>苏联学者雅洪托夫 1960 年进一步发现：中古的<b>二等字</b>几乎都和来母字谐声，所以二等字上古都带一个 <span class="ipa">-r-</span> 介音：江 <span class="ipa">*kroːŋ</span>、家 <span class="ipa">*kraː</span>、角 <span class="ipa">*kroːɡ</span>、八 <span class="ipa">*preːd</span>、百 <span class="ipa">*praːɡ</span>、马 <span class="ipa">*mraːʔ</span>。这个 r 后来消失了，但它把前面的舌尖音染成了卷舌，又在官话里催生出一个 i 介音（见<a href="#/rules/erdeng">二等字</a>）。“江”的 <span class="ipa">*kroːŋ</span> 还对得上南亚语里的“河”（孟语 <span class="ipa">krung</span>）——长江的“江”很可能本来就是南方民族语言里的词。</p>`,
    tables: [
      { cap: "谐声成对的字", chars: ["各", "洛", "監", "藍", "京", "涼"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc"], bothOC: true },
      { cap: "带 -r- 的二等字和其他复辅音", chars: ["江", "家", "角", "間", "八", "百", "馬", "六", "蝨", "黑"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc"], bothOC: true },
    ],
  },
  {
    id: "liquids", group: G1, short: "r 变 l", when: "上古 → 中古", title: "流音大挪移：r 变成 l，l 变成 y 和 d",
    one: "中古的来母 l- 上古是 *r-；上古真正的 *l- 变成了以母 y- 和定母 d-。",
    html: `<p>中古汉语只有一个流音 <span class="ipa">l</span>（来母）。但汉代人翻译外国地名，凡是原文有 r 的地方，用的都是来母字：Alexandria 译“乌弋山<b>离</b>”，Kroraina 译“<b>楼兰</b>”。亲属语言也一样：“六”藏文 <span class="ipa">drug</span>，“凉”藏文 <span class="ipa">grang</span>，“蓝”泰语 <span class="ipa">khraam</span>。所以来母上古是 <span class="ipa">*r-</span>。</p>
    <p>那上古的 <span class="ipa">*l-</span> 去哪了？蒲立本和雅洪托夫发现它藏在<b>以母</b>（中古 <span class="ipa">j-</span>，普通话 y-）和一部分<b>定母</b>（<span class="ipa">d-</span>）里：“叶” <span class="ipa">*leb</span> 对藏文 <span class="ipa">lo-ma</span>、原始藏缅语 <span class="ipa">*lap</span>；“羊” <span class="ipa">*laŋ</span>；“道、读、地、茶”这些今天 d-、ch- 开头的字，谐声系列都指向 <span class="ipa">*l-</span>——“余”<span class="ipa">j-</span> 做了“途、除、茶（荼）”的声旁，“兆”做了“桃、逃”的声旁，“也”做了“地、他”的声旁。</p>
    <p>于是出现了一次小小的链式移动：<span class="ipa">*l-</span> 先挪走（变 <span class="ipa">j-</span> 或 <span class="ipa">d-</span>），空出来的位置由 <span class="ipa">*r-</span> 补上。</p>`,
    tables: [
      { cap: "上古 *r- → 中古 l-（来母）", chars: ["來", "六", "林", "龍", "涼", "洛", "藍"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc", "mc"], bothOC: true },
      { cap: "上古 *l- → 中古 j-（以母）或 d-（定、澄母）", chars: ["羊", "葉", "藥", "道", "讀", "地", "茶"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc", "mc"], bothOC: true },
    ],
  },
  {
    id: "hm", group: G1, short: "清鼻音", when: "上古 → 中古", title: "清鼻音：“黑”和“墨”原来只差一口气",
    one: "上古有不带声的鼻音 *m̥、*n̥、*ŋ̊，后来变成了 h- 或送气塞音。",
    html: `<p>“墨”是黑色的，“黑”字和“墨”字读音却一个 h- 一个 m-；“每”做了“悔、海”的声旁；“勿”做了“忽”的声旁。1944 年董同龢提出：这些 h- 开头的字上古是<b>清鼻音</b> <span class="ipa">*m̥-</span>——嘴形和 m 一样，只是声带不振动，听起来像“呣”前面先呼一口气（今天的苗语、缅语、彝语里还有这种音）。</p>
    <p>后来清鼻音站不住，鼻音成分脱落，只剩那口气，就成了中古的晓母 <span class="ipa">x-</span>。按白一平–沙加尔的拟音（略去咽化符号），“黑” <span class="ipa">*m̥ək → xək</span>，“墨” <span class="ipa">*mək → mək</span>，本来是同一个词根的两个形式；郑张尚芳把“黑”写作 <span class="ipa">*hmlɯːɡ</span>，意思一样。原始藏缅语“墨、黑”正是 <span class="ipa">*s-mak</span>：<span class="ipa">s-</span> 前缀把后面的 m 清化了。</p>
    <p>“火”也是一例。汉语另有一个“燬”字（《诗经》“王室如燬”），郑张拟作 <span class="ipa">*hmralʔ</span>，也是清鼻音声母，对的是藏文 <span class="ipa">me</span>、缅文 <span class="ipa">mīḥ</span>“火”。</p>`,
    tables: [{ chars: ["黑", "墨", "海", "每", "燬", "火"], cols: ["pst", "oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc"], bothOC: true }],
    after: `<div class="callout">合成器发不出真正的清鼻音，这里用“h + 鼻音”近似，听个大意。</div>`,
  },
  {
    id: "vowelshift", group: G1, short: "鱼歌古读", when: "汉代 → 唐代", title: "元音高化：“鱼”原来念 nga，“我”原来念 ngai",
    one: "上古的 *a 一路往后往高走：a → ɔ → o → u；歌部的 *-aj 丢掉 -j 补上了 a 的空位。",
    html: `<p>1923 年，汪荣宝发表《歌戈鱼虞模古读考》，引发了近代中国第一场古音大辩论。他的办法很简单：看佛经怎么译音。梵语 Buddha，东汉译“<b>浮屠</b>”“浮图”；“屠、图”是鱼部字，今天念 tú，可它们对的是 <span class="ipa">-dha</span>。可见<b>汉代的鱼部字韵母是 a</b>。到了唐代，同一个音节改用歌部字“陀”来译（佛陀、阿弥陀）——说明那时“屠”已经不念 a 了，而“陀”念 a。</p>
    <p>所以这是一条传送带：</p>
    <ul><li><b>鱼部</b> <span class="ipa">*-a</span>：鱼 <span class="ipa">*ŋa</span>、五 <span class="ipa">*ŋaːʔ</span>、吾 <span class="ipa">*ŋaː</span>、无 <span class="ipa">*ma</span>、苦 <span class="ipa">*kʰaːʔ</span>、土 <span class="ipa">*l̥ʰaːʔ</span> —— 中古升到 <span class="ipa">o / u</span>，普通话再升到 u、ü。</li>
    <li><b>歌部</b> <span class="ipa">*-aj</span>：我 <span class="ipa">*ŋaːlʔ</span>、歌 <span class="ipa">*kaːl</span>、河 <span class="ipa">*ɡaːl</span> —— 中古丢了韵尾变成 <span class="ipa">ɑ</span>，普通话再变 o、e、uo。</li></ul>
    <p>这也是藏语 <span class="ipa">nga</span>“我”、<span class="ipa">nya</span>“鱼”、<span class="ipa">ma</span>“不”、<span class="ipa">kha</span>“苦”看上去和汉语不像的原因：是汉语的元音跑了，藏语反而更接近原样。“无”字最典型——上古 <span class="ipa">*ma</span>，今天的“吗、嘛、没”其实都是它在口语里没跟着变的残留。闽南语“无” <span class="ipa">bô</span>、粤语“冇” mou⁵ 也是它。</p>
    <p>二等的鱼部字因为带 <span class="ipa">-r-</span>，没有高化而是留在了 a：家 <span class="ipa">*kraː</span> → 中古 <span class="ipa">kˠa</span>，马 <span class="ipa">*mraːʔ</span> → <span class="ipa">mˠa</span>。</p>`,
    tables: [
      { cap: "鱼部：*a → 中古 o/u（二等留在 a）", chars: ["魚", "吾", "五", "無", "苦", "土", "虎", "女", "書", "父", "雨", "家", "馬"], cols: ["pst", "oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc", "mc", "cmn"] },
      { cap: "歌部：*-aj/-al → 中古 a", chars: ["我", "歌", "多", "河"], cols: ["oc", "mc", "cmn", "yue", "nan", "wuu"], hl: ["oc", "mc", "cmn"] },
    ],
  },
  {
    id: "qingchun", group: G2, short: "古无轻唇音", when: "晚唐（8–9 世纪）", title: "古无轻唇音：f 是从 p 变来的",
    one: "上古和中古前期没有 f、v。帮滂並明四母在合口三等韵前变成了非敷奉微。",
    html: `<p>清代钱大昕（1728–1804）在《十驾斋养新录》里写下一条著名论断：“凡轻唇之音，古读皆为重唇。”他的证据全是古书里的异文和注音：“匍匐”又写作“扶服”，“伏羲”又写作“庖牺”，“汶山”就是“岷山”，“文王”有人读如“岷王”。</p>
    <p>两百年后回头看，证据多得多了：</p>
    <ul><li><b>佛经译音：</b>Buddha 译“<b>佛</b>陀”，“佛”字当时是 <span class="ipa">but</span>；namo 译“南<b>无</b>”，“无”字当时是 <span class="ipa">mo</span>。</li>
    <li><b>闽南语白读</b>直接保留 p、ph：飞 <span class="ipa">pue</span>、肥 <span class="ipa">pûi</span>、分 <span class="ipa">pun</span>、房 <span class="ipa">pâng</span>、蜂 <span class="ipa">phang</span>、浮 <span class="ipa">phû</span>、妇 <span class="ipa">pū</span>。它的文读才用 h-（闽南语没有 f，借读书音时拿 h 顶替）。</li>
    <li><b>粤语的微母</b>还是 m-：文 man⁴、晚 maan⁵、味 mei⁶、无 mou⁴、问 man⁶、物 mat⁶、网 mong⁵。“番禺”的“番”念 pun¹，也是重唇。</li>
    <li><b>上海话白读</b>：问 <span class="ipa">mən</span>、味 <span class="ipa">mi</span>、网 <span class="ipa">mɑ̃</span>、“肥皂”的肥 <span class="ipa">bi</span>。</li>
    <li>日语、韩语、越南语借去的汉字音：佛 butsu / 불 bul / phật，万 man / 만 man / vạn。</li></ul>
    <p>变化的条件很严格：只有后面跟着<b>合口三等韵</b>（大致是 <span class="ipa">-ju-、-jw-</span>）的唇音才变。嘴唇先被 u 带圆，再被 j 拉紧，双唇音滑成了唇齿音：<span class="ipa">p → pf → f</span>，<span class="ipa">m → ɱ → v → w</span>。所以“飞、分、房、风、文、万”变了，“比、平、白、马、明”没变。</p>`,
    tables: [
      { cap: "非敷奉母：p / pʰ / b → f", chars: ["飛", "肥", "分", "蜂", "房", "浮", "婦", "佛", "父", "風", "法", "福"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "nan"] },
      { cap: "微母：m → w", chars: ["文", "晚", "萬", "味", "無", "問", "物", "網", "亡"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan", "wuu"] },
    ],
  },
  {
    id: "sheshang", group: G2, short: "古无舌上音", when: "南北朝前后", title: "古无舌上音：“茶”和 tea 是同一个字",
    one: "知彻澄三母（今天的 zh、ch）上古是 t、tʰ、d，和端透定不分。",
    html: `<p>钱大昕的另一条发现：“古无舌头舌上之分。知彻澄三母，以今音读之，与照穿床无别也；求之古音，则与端透定无异。”翻译一下——今天念 zh ch 的那批字，有一半上古念 t d。他的例子：“冲”读如“动”，“竹”读如“笃”，“陈”读如“田”，“追琢”就是“雕琢”。</p>
    <p>今天的活证据还是在闽语里。闽南语：知 <span class="ipa">ti</span>、中 <span class="ipa">tiong</span>、猪 <span class="ipa">ti</span>、竹 <span class="ipa">tik</span>、直 <span class="ipa">ti̍t</span>、张 <span class="ipa">tiunn</span>、重 <span class="ipa">tāng</span>、长 <span class="ipa">tn̂g</span>、茶 <span class="ipa">tê</span>——清一色的 t。</p>
    <p>“<b>茶</b>”字最有名。17 世纪荷兰东印度公司从厦门、台湾买茶，学的是闽南话的 <span class="ipa">tê</span>，于是有了荷兰语 thee、英语 tea、法语 thé、德语 Tee。走陆路和从广东、澳门出去的茶，带的是 <span class="ipa">cha</span>（粤语 caa⁴、官话 chá），于是有了葡萄牙语 chá、俄语 чай、波斯语 chāy、印地语 chāy、日语 cha。<b>全世界对茶的两种叫法，分界线就是“古无舌上音”这条音变。</b></p>
    <p>音变的原因仍然是那个 <span class="ipa">-r-</span>：上古 <span class="ipa">*tr-、*dr-</span>（以及三等 <span class="ipa">*tj-</span> 的一部分）里的 t 被 r 染成卷舌的 <span class="ipa">ʈ</span>（知母），再到近代官话塞擦化成 zh。</p>`,
    tables: [{ chars: ["知", "中", "豬", "茶", "竹", "直", "張", "重", "長"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["oc", "nan"], bothOC: true }],
    after: `<div class="callout">中古的知母是卷舌塞音 <span class="ipa">ʈ</span>，合成器发不出，听起来和 t 一样；看音标时留意区别。</div>`,
  },
  {
    id: "devoice", group: G2, short: "浊音清化", when: "唐末到元代（北方）", title: "浊音清化：b d g 的消失，和吴语的坚守",
    one: "中古的全浊声母在多数方言里变成了清音；送不送气，各方言规矩不同。吴语没变。",
    html: `<p>中古汉语的塞音、塞擦音有三套：全清（<span class="ipa">p t k ts</span>）、次清（<span class="ipa">pʰ tʰ kʰ tsʰ</span>）、<b>全浊</b>（<span class="ipa">b d ɡ dz</span>）。汉语拼音的 b d g 其实是不送气<b>清</b>音，不是真正的浊音——真正的浊音要声带振动，像英语 bad、法语 bon 的 b。</p>
    <p>从晚唐开始，北方话的全浊声母逐渐清化，到《中原音韵》已经一个不剩。变的时候各方言各有章法：</p>
    <ul><li><b>官话（普通话、东北话）：“平送仄不送”。</b>平声变送气（平 píng、同 tóng、茶 chá、桥 qiáo），上去入声变不送气（白 bái、大 dà、病 bìng、直 zhí）。</li>
    <li><b>粤语：平声、上声送气，去声、入声不送气。</b>平 ping⁴、同 tung⁴；坐 co⁵、近 kan⁵、重 cung⁵（上声，送气）；大 daai⁶、白 baak⁶。</li>
    <li><b>闽南语：多数不送气，少数送气，没有条件可循</b>——平 <span class="ipa">pîng</span>、同 <span class="ipa">tông</span>、茶 <span class="ipa">tê</span> 不送气，头 <span class="ipa">thâu</span>、读 <span class="ipa">tha̍k</span> 却送气。这种“没规律”本身说明闽语清化得早、层次多。</li>
    <li><b>吴语：不变。</b>上海话平 <span class="ipa">bin</span>、同 <span class="ipa">doŋ</span>、大 <span class="ipa">du</span>、白 <span class="ipa">baʔ</span>、坐 <span class="ipa">zu</span>、近 <span class="ipa">dʑin</span>，浊音原封不动。</li></ul>
    <p>清化之前，浊音先在声调上留了印记：浊声母音节起调低，于是每个声调都裂成高低两半（见<a href="#/rules/tones">四声八调</a>）。这就是为什么普通话里“平、同、茶”都是第二声——<b>阳平调就是浊音的遗产</b>。</p>
    <p>还有一条附带规律叫<b>“浊上归去”</b>：全浊声母的上声字，在官话里并入了去声。坐、是、近、道、重、妇、父——《切韵》里全是上声，普通话全读第四声。粤语有些还留在阳上（坐 co⁵、近 kan⁵、重 cung⁵）。</p>`,
    tables: [
      { cap: "平声：官话、粤语变送气", chars: ["平", "同", "頭", "茶", "橋", "房", "時", "龍"], cols: ["mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "wuu"], mcMeta: true },
      { cap: "仄声：官话变不送气；上声字多“浊上归去”", chars: ["坐", "是", "近", "道", "重", "婦", "大", "地", "病", "舊", "事", "白", "直", "毒", "讀", "十", "食", "石"], cols: ["mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "wuu"], mcMeta: true },
    ],
  },
  {
    id: "rusheng", group: G2, short: "入声", when: "宋元（北方）", title: "入声的命运：-p -t -k 去哪了",
    one: "粤语三个全留，闽南语留三个还多一个，上海话并成一个喉塞，官话全丢。",
    html: `<p>入声不是一种“调子”，而是一种<b>音节结构</b>：以 <span class="ipa">-p、-t、-k</span> 收尾，发到一半被堵住，所以听起来短促。中古汉语大约五分之一的字是入声。</p>
    <ul><li><b>粤语</b>：<span class="ipa">-p -t -k</span> 一个不少，和中古完全对应。十 sap⁶、七 cat¹、六 luk⁶。</li>
    <li><b>闽南语</b>：文读 <span class="ipa">-p -t -k</span> 俱全；白读里一部分弱化成喉塞音，台罗写作 <span class="ipa">-h</span>：白 <span class="ipa">pe̍h</span>、百 <span class="ipa">pah</span>、铁 <span class="ipa">thih</span>、月 <span class="ipa">gue̍h</span>、石 <span class="ipa">tsio̍h</span>。</li>
    <li><b>沪语</b>：三个尾巴合并成一个喉塞音 <span class="ipa">-ʔ</span>。十 <span class="ipa">zəʔ</span>、七 <span class="ipa">tɕʰiɪʔ</span>、六 <span class="ipa">loʔ</span>——还短促，但分不出原来是哪个。</li>
    <li><b>官话</b>：尾巴彻底脱落，音节拉长，并进别的声调，这叫<b>“入派三声”</b>。</li></ul>
    <p>普通话里入声字归哪个调，要看中古声母：</p>
    <ul><li><b>全浊</b>声母 → 阳平（第二声）：白、十、学、食、石、毒、读、直、舌、合。</li>
    <li><b>次浊</b>声母（鼻音、边音）→ 去声（第四声）：日、月、六、入、热、叶、肉、物、药、木、目。</li>
    <li><b>清</b>声母 → 四个声调都有，没有规律：一、七、八、出、说、黑（阴平）；国、德、福、节、竹、急（阳平）；北、百、铁、雪、血、骨、法、角（上声）；客、色（去声）。</li></ul>
    <p>这最后一类“没有规律”，正是北京话和东北话的主要分歧所在——东北话把更多的清入字归进了上声（见<a href="#/rules/dongbei">东北话</a>）。</p>
    <p>想快速判断一个字是不是入声？普通话里 b d g j zh z 声母读第二声的（白、读、国、急、直、杂），基本全是入声字——因为按“平送仄不送”，浊平字应该送气，不送气又读阳平的只能是入声来的。</p>`,
    tables: [
      { cap: "收 -p 的字", chars: ["十", "入", "合", "葉", "急", "法"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan", "wuu"] },
      { cap: "收 -t 的字", chars: ["一", "七", "八", "日", "月", "出", "熱", "鐵", "雪", "節", "血", "骨", "佛", "物", "殺", "說", "舌"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan", "wuu"] },
      { cap: "收 -k 的字", chars: ["六", "百", "白", "北", "竹", "國", "學", "食", "石", "德", "黑", "肉", "木", "目", "足", "角", "客", "色", "福", "藥", "腳", "讀", "毒", "織"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan", "wuu"] },
    ],
  },
  {
    id: "mcoda", group: G2, short: "-m 韵尾", when: "明代（北方）", title: "-m 韵尾：“心”和“新”原本不同音",
    one: "中古有 -m -n -ŋ 三个鼻音尾。官话和吴语把 -m 并进了 -n，粤语、闽南语没并。",
    html: `<p>普通话“心＝新”“金＝斤”“南＝难”“三＝山”。在中古和今天的粤语、闽南语、客家话里，每一对的前一个字都收 <span class="ipa">-m</span>——闭着嘴结束。</p>
    <p>《中原音韵》（1324）还专门留着“侵寻、监咸、廉纤”三个闭口韵部，说明元代北京话还有 -m。到 16 世纪的韵书里它们就并进 -n 了。最早变的是唇音声母字（“凡、品、犯”）：声母和韵尾都要闭嘴，太费劲，于是韵尾先让步——这叫<b>异化</b>。粤语里也只有这几个字变了（凡 faan⁴、品 ban²）。</p>
    <p>借到邻国的汉字音同样留着 -m：“三”韩语 sam、越南语 tam；“心”韩语 sim、越南语 tâm；“金”韩语 gim/geum、越南语 kim；“南”韩语 nam、越南语 nam。“金”姓拼成 Kim，“林”姓在闽粤拼成 Lim / Lam，都是这个 -m。</p>
    <p>上海话走得更远：不光 -m 没了，连 -n 也大半脱落或变成鼻化。三 <span class="ipa">sᴇ</span>、南 <span class="ipa">nø</span> 已经是纯元音。</p>`,
    tables: [{ chars: ["三", "心", "金", "今", "林", "南", "男", "甘", "深", "飲", "鹹", "監", "藍", "音"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan"] }],
  },
  {
    id: "palatal", group: G2, short: "尖团合流", when: "清代中叶（18 世纪）", title: "尖团合流：Peking 怎么变成了 Beijing",
    one: "k 组和 ts 组在 i、ü 前都变成了 j q x，“见＝箭”“经＝精”。",
    html: `<p>普通话的 j q x 有两个来历：</p>
    <ul><li><b>团音</b>：中古见组 <span class="ipa">k kʰ ɡ x</span>。经、见、九、去、桥、晓、牵。</li>
    <li><b>尖音</b>：中古精组 <span class="ipa">ts tsʰ dz s</span>。精、箭、酒、趣、小、千。</li></ul>
    <p>在细音（i、ü）前面，舌根音往前挪、舌尖音往后挪，最后撞在一起，都成了舌面音 <span class="ipa">tɕ tɕʰ ɕ</span>。北京话大约在 18 世纪完成这一步。乾隆八年（1743）有人专门编了本《圆音正考》教人分辨——需要教，就说明口语里已经分不清了。京剧讲究“分尖团”，是把老读法当作舞台规矩保存了下来。</p>
    <p>邮政式旧拼法定型的时候，官话的南京音还分尖团，所以：<b>北京 Peking</b>（京，见母，k）、<b>南京 Nanking</b>、<b>天津 Tientsin</b>（津，精母，ts）、<b>青岛 Tsingtao</b>（青，清母，tsʰ）、<b>重庆 Chungking</b>、<b>清华 Tsinghua</b>。</p>
    <p>粤语、闽南语完全没有参与这场变化：经 ging¹ ≠ 精 zing¹，晓 hiu² ≠ 小 siu²，牵 hin¹ ≠ 千 cin¹。上海话老派还分尖团，现在的市区话也合流了。</p>`,
    tables: [
      { cap: "团音：中古见组 k- 类", chars: ["經", "京", "見", "九", "家", "江", "金", "今", "急", "去", "橋", "近", "舊", "牽", "曉", "學"], cols: ["mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan"] },
      { cap: "尖音：中古精组 ts- 类", chars: ["精", "節", "千", "七", "小", "西", "心", "新", "雪", "取", "削"], cols: ["mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan"] },
    ],
  },
  {
    id: "erdeng", group: G2, short: "二等介音", when: "宋元（北方）", title: "二等字的 i：“家”怎么从 ka 变成 jia",
    one: "中古二等开口的 k 类字，官话里长出了一个 i 介音，然后跟着腭化。",
    html: `<p>“家、江、街、鞋、间、角、敲、学、咸”——这批字在粤语、闽南语、上海话白读里声母都是 <span class="ipa">k / h</span>，后面直接跟 a 类元音：家 gaa¹ / ke / <span class="ipa">ka</span>。普通话却是 jia、jiang、jie、xie……多了一个 i，声母也腭化了。</p>
    <p>它们都是中古的<b>二等</b>字。前面说过，二等来自上古的 <span class="ipa">*-r-</span> 介音（家 <span class="ipa">*kraː</span>、江 <span class="ipa">*kroːŋ</span>）。r 消失后给元音留下了一种特别的音色，郑张尚芳在拟音里用一个小小的 <span class="ipa">ˠ</span> 来标它（家 <span class="ipa">kˠa</span>）。在北方话里，这个音色到宋元之际在舌根音后面发展成了真正的 <span class="ipa">i</span> 介音：<span class="ipa">ka → kia</span>；到清代再腭化：<span class="ipa">kia → tɕia</span>。</p>
    <p>整个过程在各方言里留下了不同阶段的“化石”：</p>
    <ul><li>粤语、闽南语：停在第一步之前，没有 i。</li>
    <li>上海话：白读没有 i（家 <span class="ipa">ka</span>、街 <span class="ipa">ka</span>、鞋 <span class="ipa">ɦa</span>、间 <span class="ipa">kᴇ</span>、敲 <span class="ipa">kʰɔ</span>），文读从官话借来了带 i 的（家 <span class="ipa">tɕia</span>）。</li>
    <li>东北话和老北京话：个别字漏网，没长出 i——街 gāi、“解开”的解 gǎi；反过来，“客”字在这里走完了全程，白读 qiě，而普通话的 kè 是没变的文读。</li></ul>`,
    tables: [{ chars: ["家", "江", "街", "鞋", "間", "鹹", "角", "敲", "學", "客", "監", "耕"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "cmn", "wuu"] }],
  },
  {
    id: "rimu", group: G2, short: "日母", when: "唐代至今", title: "日母：一个字出了七种声母",
    one: "中古的 ȵ-（日母）是各方言分歧最大的声母：r、零声母、j、l、n、ȵ、z 都有。",
    html: `<p>“日、人、二、耳、肉、热、儿、然、入、如、汝”——中古同属<b>日母</b>，拟音是舌面鼻音 <span class="ipa">ȵ</span>（像“你”的声母再靠后一点）。章太炎说“娘日二纽归泥”：再往上，它就是普通的 <span class="ipa">n</span>。“汝、尔、若、而”这些第二人称代词，和“你”本来是同一个词。</p>
    <p>这个音很不稳定。唐代长安话里它先带上了摩擦（<span class="ipa">ȵʑ</span>），之后各走各路：</p>
    <ul><li><b>普通话</b>：鼻音成分丢掉，剩下卷舌的 <span class="ipa">ʐ/ɻ</span>，就是 r。“儿、二、耳”更进一步变成了卷舌元音 er。</li>
    <li><b>东北话（部分地区）</b>：连摩擦也丢了，变零声母。人 yín、肉 yòu、热 yè、日头 yì tou。</li>
    <li><b>粤语</b>：变成 <span class="ipa">j</span>。日 jat⁶、人 jan⁴、二 ji⁶、肉 juk⁶、热 jit⁶。</li>
    <li><b>闽南语</b>：文读 <span class="ipa">j-</span>（漳州、台湾，实际是 <span class="ipa">dz</span>）或 <span class="ipa">l-</span>（泉州、厦门）；白读还有更老的 <span class="ipa">n-、h-</span>：耳 <span class="ipa">hīnn</span>、染 <span class="ipa">ní</span>。</li>
    <li><b>沪语</b>：白读保持鼻音 <span class="ipa">ȵ</span>——人 <span class="ipa">ȵin</span>、日 <span class="ipa">ȵiɪʔ</span>、热 <span class="ipa">ȵiɪʔ</span>、肉 <span class="ipa">ȵioʔ</span>、耳 <span class="ipa">ȵi</span>；文读学官话，用 <span class="ipa">z</span>——人民 <span class="ipa">zən-min</span>、日本 <span class="ipa">zəʔ-pən</span>。</li></ul>
    <p>“日本”两个字因此走出了一串名字：日语自己读 <b>Nippon / Nihon</b>（吴音，保留 n）；马可·波罗听到的是元代官话 <span class="ipa">ʒit-pən-kuo</span>“日本国”，记作 <b>Cipangu</b>，后来成了 <b>Japan</b>；粤语 Jat⁶-bun²，闽南语 <span class="ipa">Ji̍t-pún</span>，上海话 <span class="ipa">zəʔ-pən</span>。</p>`,
    tables: [{ chars: ["日", "人", "二", "耳", "肉", "熱", "兒", "然", "入", "如", "汝"], cols: ["oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "cmn", "db", "yue", "nan", "wuu"] }],
  },
  {
    id: "yimu", group: G2, short: "疑母", when: "元代（北方）", title: "疑母：消失的 ng- 声母",
    one: "中古的 ŋ- 在普通话里全部脱落，粤语、吴语留着，闽南语把它变成了 g-。",
    html: `<p>“我、五、鱼、牛、月、眼、牙”中古都以舌根鼻音 <span class="ipa">ŋ</span>（就是 -ng 那个音）开头。这也是汉藏语最古老的一层：藏文“我” <span class="ipa">nga</span>、“五” <span class="ipa">lnga</span>、“鱼” <span class="ipa">nya</span>。</p>
    <ul><li><b>普通话</b>：<span class="ipa">ŋ-</span> 全部脱落成零声母（我 wǒ、五 wǔ、鱼 yú、月 yuè、眼 yǎn、牙 yá）；只有个别字在 i 前变成了 n（牛 niú、逆 nì）。</li>
    <li><b>粤语</b>：洪音前保留 ng-（我 ngo⁵、牛 ngau⁴、眼 ngaan⁵、牙 ngaa⁴），细音前脱落（鱼 jyu⁴、月 jyut⁶）；“五、吾”干脆只剩一个自成音节的 ng。</li>
    <li><b>沪语</b>：洪音 <span class="ipa">ŋ</span>（我 <span class="ipa">ŋu</span>、眼 <span class="ipa">ŋᴇ</span>、牙 <span class="ipa">ŋa</span>），细音腭化成 <span class="ipa">ȵ</span>（牛 <span class="ipa">ȵiɤ</span>）；“五、鱼”白读都是自成音节的 <span class="ipa">ŋ̍</span>。</li>
    <li><b>闽南语</b>：鼻音“去鼻化”变成浊塞音 <span class="ipa">g-</span>——我 <span class="ipa">guá</span>、牛 <span class="ipa">gû</span>、月 <span class="ipa">gue̍h</span>、眼 <span class="ipa">gán</span>、牙 <span class="ipa">gê</span>；只在鼻化韵前保持 ng-（五 <span class="ipa">ngóo</span> 文读）。同样的变化还有 <span class="ipa">m → b</span>（母 <span class="ipa">bó</span>、无 <span class="ipa">bô</span>）、<span class="ipa">n → l</span>。</li>
    <li><b>东北话</b>：反过来，给原本没有声母的开口字加上 n-：鹅 né、饿 nè、爱 nài、矮 nǎi。这是 <span class="ipa">ŋ-</span> 脱落之前先变成 n- 的痕迹。</li></ul>`,
    tables: [{ chars: ["我", "吾", "五", "魚", "牛", "月", "眼", "牙", "鵝"], cols: ["pst", "oc", "mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue", "nan", "wuu"] }],
  },
  {
    id: "tones", group: G2, short: "四声八调", when: "唐代至今", title: "四声八调：声调是怎么越变越多、又越变越少的",
    one: "中古四个声调各按声母清浊一分为二，成了八个；之后各方言再合并。",
    html: `<p>中古汉语有平、上、去、入四声。大约在唐代，声母的清浊开始影响音高：<b>清声母的音节调子高，浊声母的音节调子低</b>（声带要先振动，起音就低）。等到浊音清化，原来靠声母区分的字只能靠这个高低来区分——每个声调于是裂成“阴”（清）“阳”（浊）两个，四声变八调。</p>
    <p>各方言在八调的基础上各自合并：</p>
    <div class="tblwrap"><table class="cmp"><thead><tr><th>中古</th><th>声母</th><th class="l-cmn">普通话</th><th class="l-db">东北话</th><th class="l-yue">粤语</th><th class="l-nan">闽南语</th><th class="l-wuu">沪语</th></tr></thead><tbody>
    <tr><td rowspan="2">平</td><td>清</td><td>阴平 55</td><td>阴平 44</td><td>阴平 55 ①</td><td>阴平 44 ①</td><td>阴平 53</td></tr>
    <tr><td>浊</td><td>阳平 35</td><td>阳平 24</td><td>阳平 21 ④</td><td>阳平 24 ⑤</td><td>阳去 23</td></tr>
    <tr><td rowspan="2">上</td><td>清</td><td>上声 214</td><td>上声 213</td><td>阴上 35 ②</td><td>上声 53 ②</td><td>阴去 34</td></tr>
    <tr><td>浊</td><td>去声 51（全浊）</td><td>去声 52</td><td>阳上 13 ⑤</td><td>阳去 22 ⑦</td><td>阳去 23</td></tr>
    <tr><td rowspan="2">去</td><td>清</td><td>去声 51</td><td>去声 52</td><td>阴去 33 ③</td><td>阴去 21 ③</td><td>阴去 34</td></tr>
    <tr><td>浊</td><td>去声 51</td><td>去声 52</td><td>阳去 22 ⑥</td><td>阳去 22 ⑦</td><td>阳去 23</td></tr>
    <tr><td rowspan="2">入</td><td>清</td><td>散入四声</td><td>散入四声</td><td>上阴入 5 ① / 下阴入 3 ③</td><td>阴入 32 ④</td><td>阴入 55</td></tr>
    <tr><td>浊</td><td>阳平 / 去声</td><td>阳平 / 去声</td><td>阳入 2 ⑥</td><td>阳入 4 ⑧</td><td>阳入 12</td></tr>
    </tbody></table></div>
    <p class="tbl-cap">数字是五度标调（5 最高、1 最低）；圈码是该方言拼音方案里的调号。</p>
    <p>所以：<b>粤语</b>八调俱全，阴入还按元音长短再分一次，共九声；<b>闽南语</b>（厦门、台湾）把阳上并进阳去，剩七调；<b>沪语</b>合并得最厉害，舒声只剩三个调，但清浊声母还在，等于把区别“还”给了声母；<b>普通话</b>只把平声分了阴阳，上去不分，入声取消，剩四调。</p>
    <p>下面这八个字，中古声韵几乎一样，只差声调和声母清浊——传统上就用它们代表八个调类。</p>`,
    tables: [
      { cap: "诗 时 使 是 试 事 识 食", chars: ["詩", "時", "使", "是", "試", "事", "識", "食"], cols: ["mc", "cmn", "db", "yue", "nan", "wuu"], hl: ["mc", "yue"], mcMeta: true },
    ],
  },
  {
    id: "overview", group: G3, short: "十四种口音", when: "横向对比", title: "十四种口音一张表：谁保留了什么",
    one: "官话、晋、吴、湘、赣、客、粤、闽——每一支都是中古汉语的一种“简化方案”，只是各自简化的地方不同。",
    html: `<p>汉语方言通常分成十个大区：<b>官话、晋语、吴语、徽语、湘语、赣语、客家话、粤语、闽语、平话</b>。本站收了其中八个区的十四个点（徽语和平话的材料太少，暂缺）。把前面各条规律横过来看，就是下面这张表。</p>
    <div class="tblwrap"><table class="cmp feat"><thead><tr><th>方言</th><th>属于</th><th>古浊音 b d g</th><th>入声</th><th>-m 尾</th><th>声调数</th><th>k 在 i 前腭化</th></tr></thead><tbody>
    <tr><td>普通话</td><td>官话</td><td>清化：平送仄不送</td><td>消失，散入四声</td><td>无</td><td>4</td><td>是</td></tr>
    <tr><td>东北话</td><td>官话</td><td>同上</td><td>消失，清入多归上声</td><td>无</td><td>4</td><td>是</td></tr>
    <tr><td>西安话</td><td>官话（中原）</td><td>同上</td><td>消失，清入归阴平</td><td>无</td><td>4</td><td>是</td></tr>
    <tr><td>成都话</td><td>官话（西南）</td><td>同上</td><td>消失，全归阳平</td><td>无</td><td>4</td><td>是（二等除外）</td></tr>
    <tr><td>南京话</td><td>官话（江淮）</td><td>同上</td><td><b>保留</b>，喉塞，一个调</td><td>无</td><td>5</td><td>是</td></tr>
    <tr><td>太原话</td><td>晋语</td><td>同上</td><td><b>保留</b>，喉塞，两个调</td><td>无</td><td>5</td><td>是</td></tr>
    <tr><td>沪语</td><td>吴语</td><td><b>保留浊音</b></td><td><b>保留</b>，喉塞，两个调</td><td>无</td><td>5</td><td>是</td></tr>
    <tr><td>长沙话</td><td>湘语</td><td>清化：全不送气</td><td>无塞尾，但自成一调</td><td>无</td><td>6</td><td>是</td></tr>
    <tr><td>南昌话</td><td>赣语</td><td>清化：全送气</td><td><b>保留</b> -t、-ʔ</td><td>无</td><td>7</td><td>是</td></tr>
    <tr><td>客家话</td><td>客家话</td><td>清化：全送气</td><td><b>保留</b> -p -t -k</td><td><b>有</b></td><td>6</td><td><b>否</b></td></tr>
    <tr><td>粤语</td><td>粤语</td><td>清化：平上送，去入不送</td><td><b>保留</b> -p -t -k</td><td><b>有</b></td><td>9</td><td><b>否</b></td></tr>
    <tr><td>闽南语</td><td>闽语</td><td>清化：多数不送，无规律</td><td><b>保留</b> -p -t -k -ʔ</td><td><b>有</b></td><td>7</td><td><b>否</b></td></tr>
    <tr><td>潮州话</td><td>闽语</td><td>同上</td><td><b>保留</b> -p -k -ʔ</td><td><b>有</b></td><td>8</td><td><b>否</b></td></tr>
    <tr><td>福州话</td><td>闽语</td><td>同上</td><td><b>保留</b>，只剩 -ʔ</td><td>无</td><td>7</td><td><b>否</b></td></tr>
    </tbody></table></div>
    <p>几条看得见的地理规律：<b>越往东南，保留得越多</b>——入声的塞音尾，北方全丢，长江一线剩喉塞，过了南岭三个俱全。<b>浊音怎么清化，是分区的第一标准</b>：同一个“白”字，官话不送气（bái），客赣送气（pʰ-），湘语不送气，吴语干脆不清化。<b>闽语自成一系</b>，因为它分家最早，许多特征（没有 f、知组读 t）根本不是从《切韵》变来的。</p>
    <p>下面几组字各验证一条规律，十四种口音全部列出，横着点一遍就能听出差别。</p>`,
    tables: [
      { cap: "古浊音字：白、大、坐、同、茶、病——听声母送不送气、浊不浊", chars: ["白", "大", "坐", "同", "茶", "病"], cols: ["mc"], all: true },
      { cap: "入声字：十（-p）、八（-t）、六（-k）、日（-t）、國（-k）、學（-k）——听尾巴", chars: ["十", "八", "六", "日", "國", "學"], cols: ["mc"], all: true },
      { cap: "收 -m 的字：三、心、南、金", chars: ["三", "心", "南", "金"], cols: ["mc"], all: true },
      { cap: "见组字：家、街、九、見、江——听是 k 还是 j", chars: ["家", "街", "九", "見", "江"], cols: ["mc"], all: true },
      { cap: "日母、疑母、唇音、舌音：人、我、五、飛、文、竹", chars: ["人", "我", "五", "飛", "文", "竹"], cols: ["mc"], all: true },
    ],
  },
  {
    id: "wenbai", group: G3, short: "文白异读", when: "层层叠加", title: "文白异读：一个字，两个时代的读法",
    one: "读书音来自后来的标准语，口语音是本地更老的层次。闽南语几乎字字两读。",
    html: `<p>方言不是从一个时间点直线传下来的。每一次北方的标准音随着科举、官府、移民南下，都会在南方方言上盖一层新读音；旧读音并不消失，而是退到日常口语里。于是同一个字有了<b>文读</b>（读书、新词）和<b>白读</b>（口语、老词）两套。</p>
    <p><b>闽南语</b>的文白差距最大，因为它的底子（白读）是汉魏六朝的，文读是唐宋的，中间隔了几百年：</p>
    <ul><li>三：文 <span class="ipa">sam</span>（三国 Sam-kok）／白 <span class="ipa">sann</span>（三个 sann ê）</li>
    <li>学：文 <span class="ipa">ha̍k</span>（学生 ha̍k-sing）／白 <span class="ipa">o̍h</span>（学话 o̍h-uē）</li>
    <li>大：文 <span class="ipa">tāi</span>（大学 tāi-ha̍k）／白 <span class="ipa">tuā</span>（大人 tuā-lâng）</li>
    <li>飞：文 <span class="ipa">hui</span>（飞机 hui-ki）／白 <span class="ipa">pue</span>（鸟仔飞 pue）</li>
    <li>雨：文 <span class="ipa">ú</span> ／白 <span class="ipa">hōo</span>（落雨 lo̍h-hōo）</li></ul>
    <p>白读的特征恰好都是“更古”的：重唇（飞 p-）、舌头（知 t-）、歌部读 <span class="ipa">-ua</span>（大 tuā、我 guá，对上古 <span class="ipa">*-al</span>）、鼻尾变鼻化（三 sann、山 suann）、入声尾弱化成 -h（学 o̍h、白 pe̍h）。</p>
    <p><b>上海话</b>的文白是另一种情况：白读是本地吴语，文读是从官话借的。人 <span class="ipa">ȵin</span>（白，“大人”）／<span class="ipa">zən</span>（文，“人民”）；大 <span class="ipa">du</span>（白）／<span class="ipa">da</span>（文，“大学”）；家 <span class="ipa">ka</span>／<span class="ipa">tɕia</span>；问 <span class="ipa">mən</span>／<span class="ipa">vən</span>；生 <span class="ipa">sã</span>／<span class="ipa">sən</span>。</p>
    <p><b>普通话</b>也有：“薄”báo／bó、“剥”bāo／bō、“色”shǎi／sè、“血”xiě／xuè、“熟”shóu／shú、“给”gěi／jǐ——前一个是北京本地口语，后一个是读书音，多半来自南京官话。</p>`,
    tables: [{ chars: ["三", "山", "學", "白", "石", "大", "生", "名", "行", "雨", "飛", "耳", "長", "東", "人", "日", "家", "問", "味", "月"], cols: ["mc", "cmn", "yue", "nan", "wuu"], hl: ["nan", "wuu"] }],
  },
  {
    id: "dongbei", group: G3, short: "东北话", when: "19–20 世纪", title: "东北话：最年轻的官话，藏着最土的老读法",
    one: "入声字爱读上声，“人”念 yín，“街”念 gāi——每一条都能在音变史里找到来历。",
    html: `<p>东北话常被当成“带口音的普通话”，但它的几处“土音”恰恰比普通话更合规律。</p>
    <h3>一、清入字多归上声</h3>
    <p>上面说过，中古清声母的入声字在北京话里四个调都有，没有规律。那是因为北京话几百年来不断从南方读书音借字，把本地的规律冲乱了。东北话受的干扰少，本地规律更清楚：<b>清入归上声</b>。国 guǒ、福 fǔ、德 dě、节 jiě、职 zhǐ、革 gě、得 děi——《中原音韵》里它们正是归在上声。</p>
    <h3>二、入声字的白读韵母</h3>
    <p>收 <span class="ipa">-k</span> 的入声字，尾巴脱落时在北方口语里变成了 -i、-u 韵尾，所以有 -ai、-ei、-ao、-ou 这样的读法；读书音则没有这个尾巴。普通话两种都收了一些（白 bái、北 běi、药 yào、肉 ròu 是白读；“学、觉、乐”用了文读），东北话口语里白读更多：学 xiáo、角 jiǎo、削 xiāo、约 yāo、色 shǎi、客 qiě、雀 qiǎo。</p>
    <h3>三、日母读零声母</h3>
    <p>人 yín、肉 yòu、热 yè、日头 yì tou、如 yú。这是胶东话的特征，随闯关东的山东人带到辽东和黑龙江一带。从 <span class="ipa">ȵ</span> 到零声母，比普通话的 r 多走了一步。</p>
    <h3>四、漏网的二等字和别的白读</h3>
    <p>街 gāi、解 gǎi 没有长出 i 介音；耕 jīng、更 jīng（“打更”）反而比普通话多腭化了一步；取 qiǔ（“取东西”）保留了老的韵母。</p>
    <h3>五、加 n- 和调值</h3>
    <p>爱 nài、饿 nè、鹅 né、矮 nǎi、安 nān。阴平读 44 或 33，比北京的 55 低一截，听感上“平”而“沉”。</p>`,
    tables: [{ chars: ["國", "福", "德", "節", "學", "角", "腳", "藥", "削", "約", "色", "客", "街", "耕", "取", "人", "肉", "熱", "日", "如", "鵝", "愛"], cols: ["mc", "cmn", "db", "yue", "wuu"], hl: ["db"], mcMeta: true }],
    after: `<div class="callout">东北话“口语”一栏的读音是用同音字请辽宁口音的语音读出来的；这些读法各地不完全一致，年轻人也说得越来越少。</div>`,
  },
];

window.ABOUT = `
<h3>先说最要紧的：拟音不是录音</h3>
<p>中古以前的汉语没有留下任何声音。本站的上古音、中古音、原始汉藏语，都是语言学家根据韵书、押韵、谐声字、方言和亲属语言<b>推出来的假说</b>，所以前面带星号 *。不同学者的方案不一样，同一位学者前后也会修改。它们的价值不在于“当时一定这么念”，而在于能把后来所有方言的读音<b>解释得通</b>。</p>
<h3>数据来源</h3>
<ul>
<li><b>上古音</b>：郑张尚芳《上古音系》（2003）；白一平、沙加尔 <i>Old Chinese: A New Reconstruction</i>（2014）。《诗经》朗读统一用郑张拟音，因为它覆盖了全部用字。</li>
<li><b>中古音</b>：《广韵》的音韵地位（声母、韵、等、开合、声调）和反切；国际音标用郑张尚芳拟音；拉丁转写用白一平（1992）方案。</li>
<li><b>原始汉藏语</b>：主要依据 J. Matisoff《原始藏缅语手册》（2003）及 STEDT 数据库；藏文用威利转写，缅文用通行的碑铭转写。</li>
<li><b>各方言字音</b>：普通话（汉语拼音）、粤语（粤拼）、闽南语（台罗）、上海话（吴语学堂拼音转国际音标）、客家话（白话字），以及成都、西安、南京、太原、长沙、南昌、潮州、福州的国际音标，整理自维基词典（Wiktionary）汇集的字音，并参考《汉语方音字汇》。同一个字列出两个读音时，通常前一个是口语音或老派读法。</li>
</ul>
<h3>声音是怎么来的</h3>
<ul>
<li><b>普通话、东北话、粤语</b>：微软 Edge 的神经网络语音（东北话用的是辽宁口音“晓北”）。</li>
<li><b>闽南语</b>：意传科技的台语语音合成，输入台罗拼音，口音是台湾优势腔。</li>
<li><b>沪语</b>：CjangCjengh 训练的上海话 VITS 模型，输入国际音标。</li>
<li><b>客家话</b>：Meta 的 MMS 客家话神经语音模型，输入白话字，口音是台湾四县腔。</li>
<li><b>西安话</b>：微软 Edge 的陕西口音神经语音（“晓妮”）；它读的是通行读法，和标注的老派音标偶有出入。</li>
<li><b>成都话</b>：通义千问开源的 Qwen3-TTS 模型自带的成都口音音色（“程川”），在本地合成；它照着汉字用四川话读，个别字和标注的音标有出入。</li>
<li><b>太原话、长沙话、南昌话</b>：阿里开源的 Fun-CosyVoice 3 模型，在本地合成，分别用它的“山西话”“湖南话”“江西话”指令。它照着汉字读，音色是同一位普通话女声；每个字合成几遍，用音素识别模型挑出最接近所标音标的一遍，但个别字仍会和标注有出入。这个模型的方言指令是按省份笼统分的，不专指太原、长沙、南昌城里话。</li>
<li><b>南京话、潮州话、福州话</b>：没有找到可用的语音模型（上面两个模型都没有这三种方言），用 eSpeak NG 按国际音标合成，声调取最接近的调型，鼻化元音合成不出来——只能当<b>示意</b>听。</li>
<li><b>藏语、缅语</b>：每个同源词有“古”“今”两个读法。“古”是按藏文、缅文的拼写逐字母读（合成）；藏语的“今”是按拉萨话音标合成，缅语的“今”是微软的缅语神经语音。</li>
<li><b>上古音、中古音、汉藏语</b>：用开源合成器 eSpeak NG 按国际音标逐个音素拼出来。它是机器腔，只能算<b>示意</b>。</li>
</ul>
<h3>合成示意音的已知偏差</h3>
<ul>
<li>上古没有声调，所以一律平读；句末略降只是为了听起来像一句话。</li>
<li>中古四声的实际调值不可考，这里用常见的示意调型：<b>平声平、上声升、去声降、入声短</b>。</li>
<li>合成器发不出的音用近似音代替：咽化（<span class="ipa">ˤ</span>）不发；卷舌塞音 <span class="ipa">ʈ ɖ</span> 读成 <span class="ipa">t d</span>；清鼻音读成“h＋鼻音”；小舌浊塞音 <span class="ipa">ɢ</span> 读成 <span class="ipa">g</span>；<span class="ipa">ɯ</span> 读得接近 <span class="ipa">ɤ</span>；郑张中古拟音里二等的 <span class="ipa">ɣ</span> 介音不发。</li>
<li>白-沙拟音里的方括号（不确定）、圆括号（可能有）、前置的 C.、N. 等，合成时按最简单的形式读。</li>
<li>神经语音读单字时，遇到多音字会自己挑一个读法，偶尔和标注的拼音对不上，以标注为准。</li>
</ul>
<h3>符号怎么看</h3>
<dl class="kv">
<dt><span class="ipa">*njiɡ</span></dt><dd>星号＝构拟形式。</dd>
<dt><span class="ipa">ː</span></dt><dd>长元音（郑张上古拟音用它表示后来的一、二、四等）。</dd>
<dt><span class="ipa">ʔ</span></dt><dd>喉塞音，像“啊哦”中间那一下停顿。</dd>
<dt><span class="ipa">ŋ ȵ</span></dt><dd>舌根鼻音（ng）、舌面鼻音（像“年”的声母）。</dd>
<dt><span class="ipa">X　H</span></dt><dd>白一平转写里的上声、去声记号，不发音。如 <span class="ipa">nguX</span>“五”、<span class="ipa">nyijH</span>“二”。</dd>
<dt><span class="ipa">ŋuoˣ　ȵiɪᴴ</span></dt><dd>中古拟音右上角的小 <span class="ipa">ˣ</span> 表示上声，小 <span class="ipa">ᴴ</span> 表示去声；什么都不带的是平声，以 <span class="ipa">p̚ t̚ k̚</span> 收尾的是入声。</dd>
<dt>jat⁶</dt><dd>粤拼，数字是调号（1–6）。</dd>
<dt><span class="ipa">ji̍t</span></dt><dd>台罗，字母上的符号是声调；<span class="ipa">-nn</span> 表示鼻化，<span class="ipa">-h</span> 表示喉塞尾。</dd>
<dt><span class="ipa">ȵiɪʔ¹²</span></dt><dd>沪语国际音标，右上角是五度调值。</dd>
</dl>
<h3>想继续读</h3>
<ul>
<li>王力《汉语语音史》——一个朝代一个朝代讲下来，最好入门。</li>
<li>郑张尚芳《上古音系》；潘悟云《汉语历史音韵学》。</li>
<li>W. Baxter & L. Sagart, <i>Old Chinese: A New Reconstruction</i>。</li>
<li>袁家骅《汉语方言概要》；北京大学《汉语方音字汇》。</li>
<li>工具：韵典网、汉字古今音资料库、维基词典、STEDT 汉藏语词源库。</li>
</ul>`;

window.ABOUT += `
<h3>配图</h3>
<p>源流、音变和诗经各页的图片都取自维基共享资源（Wikimedia Commons），多数是文物、古籍书影和实地照片。每张图下面标了作者和授权方式，点那行小字可以看到原图和完整的授权说明；点图片本身可以放大。</p>`;
