window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["en03"] = Object.assign({
  meta: { title: "第三章 阅读理解技巧", subtitle: "考研英语 · 考研精讲" },

  sections: [
    {
      id: "sec-types",
      num: "3.1",
      title: "题型分类",
      kicker: "六大题型",
      lead: "考研阅读Part A共四篇20题，分六大题型。识别题型即可调用对应解法，是提分的第一步。",
      body: `
<h3 class="sub">一、阅读题型总览</h3>
<p>考研英语一阅读理解 Part A 每篇约 400 词，设 5 题，四篇共 20 题、40 分，是<strong>分值最高</strong>的部分。题目按考查能力分为六大类型，每类有标志词与固定解法：</p>
<table class="cmp">
  <tr><th>题型</th><th>标志词</th><th>考查重点</th></tr>
  <tr><td><strong>细节题</strong></td><td>According to / Which of the following / 具体事实</td><td>原文定位信息比对</td></tr>
  <tr><td><strong>推理题</strong></td><td>It can be inferred / imply / suggest</td><td>基于原文合理推断</td></tr>
  <tr><td><strong>主旨题</strong></td><td>The passage is mainly about / best title</td><td>全文中心思想</td></tr>
  <tr><td><strong>态度题</strong></td><td>attitude / tone / the author seems</td><td>作者或人物的态度倾向</td></tr>
  <tr><td><strong>词义题</strong></td><td>The word \"...\" most probably means</td><td>上下文推测词义</td></tr>
  <tr><td><strong>例证题</strong></td><td>The example of...is used to / mention...to</td><td>例子所支撑的观点</td></tr>
</table>
<h3 class="sub">二、各题型特点</h3>
<ul class="fancy">
  <li><strong>细节题</strong>：考查最频繁（约占50%），答案基本<strong>对应原文某一句或某几句</strong>，关键是精准定位 + 同义替换。</li>
  <li><strong>推理题</strong>：答案不能照搬原文，但必须<strong>基于原文合理推断</strong>，不能过度引申。常考段落推理或全文推理。</li>
  <li><strong>主旨题</strong>：考查对全文中心把握，常出现在最后一题。需综合首段、各段首句、反复出现的主题词。</li>
  <li><strong>态度题</strong>：分作者态度与文中人物态度，需区分"作者怎么看"与"文中某人说"。</li>
  <li><strong>词义题</strong>：所考词常为超纲词或熟词生义，需靠<strong>上下文逻辑（并列、转折、解释、举例）</strong>推测。</li>
  <li><strong>例证题</strong>：例子本身是论据，答案在例子<strong>所证明的观点</strong>（常在例子前后句），而非例子细节。</li>
</ul>
<div class="callout key">
  <span class="callout-title">先判题型，再选解法</span>
  <p>拿到题目先看题干标志词判题型：<strong>细节题</strong>→回文定位比对；<strong>推理题</strong>→就近原则适度推断；<strong>主旨题</strong>→找主题句；<strong>态度题</strong>→分人分态度；<strong>词义题</strong>→上下文逻辑；<strong>例证题</strong>→找论点不看例子细节。题型识别正确，解法就对了一半。</p>
</div>
<h3 class="sub">三、题目与原文的顺序关系</h3>
<p>考研阅读题目的顺序通常与<strong>文章段落顺序一致</strong>：第1题对应前段，第2题对应后段……最后的主旨题/态度题对应全文。利用这一规律可<strong>缩小定位范围</strong>：第3题答案大概率在第2题和第4题定位点之间。</p>
<h3 class="sub">四、选项设置规律</h3>
<p>正确选项多为原文的<strong>同义替换</strong>（换词、换句式但保义），干扰项则有典型套路：① 偷换概念（张冠李戴）；② 过于绝对（only/must/never）；③ 以偏概全（局部当全局）；④ 无中生有（原文未提）；⑤ 正反混淆（与原文相反）。</p>
<div class="callout warn">
  <span class="callout-title">常见失分误区</span>
  <p>① 不判题型，所有题都用"找原文"一种方法，推理题和主旨题易错；② 主观臆断，凭常识或个人观点选答案，脱离原文；③ 被选项中的原文词汇迷惑——含原文原词的反而常是干扰项（正确选项多已同义替换）。务必以原文为唯一依据。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">判断题型并定策略：<code>What can be inferred about the new policy from Paragraph 3?</code></div></div>
  <div class="step"><div class="step-num">判题型</div><div class="step-body">标志词 can be inferred → 推理题；定位到 Paragraph 3。</div></div>
  <div class="step"><div class="step-num">定策略</div><div class="step-body">推理题用就近原则：答案基于第3段内容合理推断，不照搬原文原句，但也不能超出段落范围过度引申。</div></div>
  <div class="answer">推理题。策略：精读第3段，找原文隐含信息，排除过度引申与无中生有的选项，选最贴近段意的合理推断。</div>
</div>
      `,
    },
    {
      id: "sec-detail",
      num: "3.2",
      title: "细节题与推理题",
      kicker: "定位推理",
      lead: "细节题和推理题合计约占阅读60%，是拿分主力。核心是精准定位、同义替换、合理推断、排除干扰。",
      body: `
<h3 class="sub">一、细节题：定位法</h3>
<p>细节题的答案几乎都<strong>对应原文具体语句</strong>，解法核心是"回文定位 + 比对替换"。三步定位法：</p>
<ul class="fancy">
  <li><strong>提关键词</strong>：从题干提取人名、地名、数字、专有名词、特殊名词等易定位词。</li>
  <li><strong>回文定位</strong>：用关键词在原文找到对应句（通常唯一或集中在一两句话）。</li>
  <li><strong>比对替换</strong>：将定位句与选项比对，正确选项是定位句的<strong>同义替换</strong>，干扰项则歪曲或拼凑。</li>
</ul>
<div class="callout key">
  <span class="callout-title">同义替换是正确选项的标志</span>
  <p>正确选项几乎不会照抄原文原句，而是<strong>换词、换句式、换结构</strong>但保留语义。例如原文 <code>caused serious damage</code>，选项写成 <code>led to severe harm</code>。反之，选项若<strong>大量照搬原文原词</strong>，反而要警惕——可能是拼凑原文词的干扰项。看懂"换皮不换骨"是选对的关键。</p>
</div>
<h3 class="sub">二、定位关键词的选择</h3>
<p>关键词选得好，定位又快又准。优先级：</p>
<table class="cmp">
  <tr><th>优先级</th><th>关键词类型</th><th>说明</th></tr>
  <tr><td>高</td><td>人名、地名、数字、年代</td><td>原文唯一性强，定位精准</td></tr>
  <tr><td>高</td><td>专有名词、大写词</td><td>显眼易找</td></tr>
  <tr><td>中</td><td>特殊名词、核心动词</td><td>需结合题干限定缩小范围</td></tr>
  <tr><td>低</td><td>常见词（the/and/is）</td><td>出现太多，无法定位，不选</td></tr>
</table>
<h3 class="sub">三、推理题：就近原则</h3>
<p>推理题答案虽不照搬原文，但必须<strong>基于原文合理推断</strong>，核心是"就近原则"——推理所依据的信息<strong>离所考对象最近</strong>：</p>
<ul class="fancy">
  <li><strong>段落推理题</strong>：答案依据就在该段，不跨段引申。</li>
  <li><strong>细节推理题</strong>：答案紧挨定位句的前后一两句。</li>
  <li><strong>全文推理题</strong>：综合各段中心，但仍是原文已暗示的内容。</li>
</ul>
<p>推理题只做<strong>一步推理</strong>：原文已明示或强烈暗示的，才可选；需要多步跳跃或加入主观判断的，必错。</p>
<h3 class="sub">四、排除法技巧</h3>
<p>当两个选项难以取舍时，用排除法逐项排查干扰项特征：</p>
<table class="cmp">
  <tr><th>干扰类型</th><th>表现</th><th>排除依据</th></tr>
  <tr><td>偷换概念</td><td>把原文甲的特点安到乙上</td><td>核对主语/对象是否一致</td></tr>
  <tr><td>过于绝对</td><td>含 only/all/must/never/always</td><td>原文多为相对表述</td></tr>
  <tr><td>以偏概全</td><td>把局部现象说成普遍规律</td><td>看原文是否有范围限定</td></tr>
  <tr><td>无中生有</td><td>原文完全未提及</td><td>找不到定位依据即排除</td></tr>
  <tr><td>正反混淆</td><td>与原文意思相反</td><td>比对正负面表述</td></tr>
</table>
<div class="callout warn">
  <span class="callout-title">细节题/推理题高频错误</span>
  <p>① 定位不准，用模糊印象选答案；② 误把推理题当细节题，找不到"原句"就慌，或误把细节题当推理题过度引申；③ 被"看起来合理"的常识性选项迷惑——选项是否对取决于<strong>原文是否说了</strong>，而非是否符合常识；④ 忽视题干的 NOT/EXCEPT 等否定词，选反了。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">题干：<code>According to the author, the decline of reading is mainly caused by ____.</code> 原文相关句：<code>The decline of reading, the author argues, stems largely from the rise of digital entertainment.</code> 选项：A. poor education / B. digital entertainment / C. economic pressure / D. busy lifestyles</div></div>
  <div class="step"><div class="step-num">定位</div><div class="step-body">关键词 the decline of reading 回文定位到原句。</div></div>
  <div class="step"><div class="step-num">比对</div><div class="step-body">原文 stems largely from the rise of digital entertainment = mainly caused by digital entertainment，B 项同义替换（stems from≈caused by，the rise of≈digital entertainment）。</div></div>
  <div class="step"><div class="step-num">排除</div><div class="step-body">A/C/D 原文未提（无中生有），排除。</div></div>
  <div class="answer">选 B。考点：定位 + 同义替换（stems largely from → mainly caused by）。</div>
</div>
      `,
    },
    {
      id: "sec-main",
      num: "3.3",
      title: "主旨题与态度题",
      kicker: "主旨态度",
      lead: "主旨题考查全文中心，态度题考查作者倾向。二者都需宏观把握，但有明确的定位技巧与词库支撑。",
      body: `
<h3 class="sub">一、主旨题：主题句定位</h3>
<p>主旨题问全文中心或最佳标题，答案应<strong>覆盖全文</strong>而非某段。定位主题句的三处黄金位置：</p>
<ul class="fancy">
  <li><strong>首段末句</strong>：英语文章常在引子后于首段末句点题，这是最常见的主旨句位置。</li>
  <li><strong>各段首句</strong>：每段首句多为该段主题句，综合各段首句常能拼出全文中心。</li>
  <li><strong>尾段总结句</strong>：部分文章在结尾归纳升华，尾段首句或末句点明主旨。</li>
</ul>
<p>此外，<strong>反复出现的主题词</strong>（贯穿多段的高频词）是主旨的核心载体，正确标题必含主题词。</p>
<div class="callout key">
  <span class="callout-title">主旨题选项判断法</span>
  <p>正确主旨选项须满足：① <strong>覆盖全文</strong>（不局限于某段某例）；② 包含<strong>核心主题词</strong>；③ 表述<strong>恰如其分</strong>（不过宽不过窄）。干扰项常见问题：a) <strong>以偏概全</strong>（只讲某段或某例）；b) <strong>范围过大</strong>（超出文章讨论范围）；c) <strong>无中生有</strong>（文章未涉及的角度）。</p>
</div>
<h3 class="sub">二、态度题：态度词分类</h3>
<p>态度题问作者（或文中人物）对某事的态度，解题关键是<strong>识别态度词</strong>并归类。态度词按感情色彩分四类：</p>
<table class="cmp">
  <tr><th>类别</th><th>典型态度词</th></tr>
  <tr><td><strong>积极正面</strong></td><td>positive, supportive, optimistic, favorable, appreciative, approving, enthusiastic</td></tr>
  <tr><td><strong>消极负面</strong></td><td>negative, critical, pessimistic, doubtful, skeptical, opposed, disapproving, contemptuous</td></tr>
  <tr><td><strong>中立客观</strong></td><td>objective, neutral, impartial, factual, detached, descriptive</td></tr>
  <tr><td><strong>复杂/其他</strong></td><td>ambiguous, cautious, tolerant, concerned, subjective, biased</td></tr>
</table>
<h3 class="sub">三、作者态度 vs 文中人物态度</h3>
<p>态度题最易混<strong>作者态度</strong>与<strong>文中人物态度</strong>。务必看清题干问的是谁：</p>
<ul class="fancy">
  <li><strong>作者态度</strong>：找作者直接表态的词（常在首段、尾段或转折后），注意作者引用他人观点时，那未必是作者本人态度。</li>
  <li><strong>文中人物态度</strong>：找该人物相关句中的态度词，如 <code>Smith argues that...</code> / <code>According to Jones...</code>，态度属于 Smith/Jones 而非作者。</li>
</ul>
<div class="callout key">
  <span class="callout-title">态度题定位技巧</span>
  <p>① 找<strong>评价性形容词/副词</strong>（important, unfortunately, surprisingly, merely）；② 找<strong>转折处</strong>（but, however, yet 后常是作者真实态度）；③ 找<strong>情态动词</strong>（should, must 常表作者主张）；④ 警惕<strong>"让步后转折"</strong>：although 引导的让步内容是作者<strong>要反驳</strong>的，转折后才是作者立场。考研作者态度<strong>极少极端</strong>，过于绝对的态度词多为干扰。</p>
</div>
<h3 class="sub">四、态度题常见干扰</h3>
<p>① 把文中某人的态度当作者态度；② 把文中<strong>描述的现象</strong>当作者态度（如文中说"公众担忧"，不等于作者担忧）；③ 选了原文未体现的态度（无中生有）；④ 混淆近义态度词（skeptical 怀疑的 vs doubtful 怀疑的 vs questionable 可疑的，程度有别）。做题时务必回到原文找态度依据。</p>
<div class="callout warn">
  <span class="callout-title">主旨/态度题易错提醒</span>
  <p>① 主旨题被某个生动的例子带偏，选了只反映例子的选项；② 态度题把作者让步句当成作者立场（although 后的内容是作者要否定的）；③ 忽视题干"the author's attitude toward X"中的对象 X，答成了对 Y 的态度。务必对准对象、分清立场。</p>
</div>
<div class="callout exam">
  <span class="callout-title">本节考点总结</span>
  <p>① 主旨题三处定位（首段末句/各段首句/尾段总结）+ 主题词；② 主旨选项判断（覆盖全文、含主题词、范围恰当）；③ 态度词四分类（积极/消极/中立/复杂）；④ 作者态度 vs 文中人物态度区分；⑤ 态度题定位（转折后、情态动词、让步反转）。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">原文末段：<code>Although some praise the new technology, the author ultimately warns that its risks outweigh the benefits.</code> 题：<code>The author's attitude toward the new technology is ____.</code></div></div>
  <div class="step"><div class="step-num">分立场</div><div class="step-body">题干问 author's attitude（作者态度），非"一些人(some)"的态度。some praise 是他人观点。</div></div>
  <div class="step"><div class="step-num">找依据</div><div class="step-body">Although 让步"some praise"是作者要弱化的，转折后 ultimately warns that risks outweigh the benefits 才是作者立场。</div></div>
  <div class="step"><div class="step-num">判态度</div><div class="step-body">warns + risks outweigh benefits → 作者认为风险大于收益，持负面/批评态度。</div></div>
  <div class="answer">作者态度为 critical/negative（批判的/负面的）。关键：让步句非作者立场，转折后才是。</div>
</div>
      `,
    },
    {
      id: "sec-skills",
      num: "3.4",
      title: "阅读策略",
      kicker: "阅读策略",
      lead: "阅读是时间紧、信息量大的战场。合理的略读寻读、时间分配与选项分析，决定了能否在有限时间稳拿分数。",
      body: `
<h3 class="sub">一、略读与寻读</h3>
<p>考研阅读不需要逐字精读，而要<strong>略读(skimming)抓框架 + 寻读(scanning)找细节</strong>结合：</p>
<table class="cmp">
  <tr><th>技能</th><th>目的</th><th>方法</th></tr>
  <tr><td><strong>略读 skimming</strong></td><td>抓全文主旨与结构</td><td>快读首尾段、各段首句，抓主题词与转折，不纠缠细节</td></tr>
  <tr><td><strong>寻读 scanning</strong></td><td>定位具体信息</td><td>用题干关键词在文中快速扫读定位，精读定位句</td></tr>
</table>
<p>实战中通常是<strong>先略读建立框架，再按题目寻读定位</strong>，对定位处精读、对非定位处略读，实现"精略结合"。</p>
<h3 class="sub">二、时间分配</h3>
<p>阅读 Part A 四篇建议<strong>每篇 15–18 分钟</strong>，总计约 60–70 分钟，占考试总时间(180分钟)的合理比例。单篇超 20 分钟会挤压其他题型。分配建议：</p>
<ul class="fancy">
  <li><strong>通读抓框架</strong>：约 3–4 分钟（略读首尾段+各段首句）。</li>
  <li><strong>做题定位精读</strong>：约 10–12 分钟（逐题寻读定位+比对选项）。</li>
  <li><strong>检查难题</strong>：约 1–2 分钟（回看犹豫题）。</li>
</ul>
<div class="callout key">
  <span class="callout-title">先题后文 vs 先文后题</span>
  <p>两种策略各有优劣，建议<strong>先题后文为主</strong>：① 先读题干（不读选项），划出关键词、判题型；② 带着问题略读文章抓框架；③ 逐题寻读定位精读作答。好处是带着目的读，效率高、定位准。先文后题适合主旨题居多的篇章，但耗时且易忘题。多数考生先题后文更稳。</p>
</div>
<h3 class="sub">三、选项分析的排除维度</h3>
<p>纠结时逐维度排除干扰项，比正面确认正确项更高效：</p>
<ul class="fancy">
  <li><strong>过于绝对</strong>：含 only, all, entirely, must, never, always 等的选项，原文多为相对表述，慎选。</li>
  <li><strong>偷换概念</strong>：主语、对象、范围与原文不符，"张冠李戴"。</li>
  <li><strong>以偏概全</strong>：把原文的局部、个例说成普遍、全部。</li>
  <li><strong>无中生有</strong>：原文找不到任何依据，纯凭常识或主观编造。</li>
  <li><strong>正反混淆</strong>：意思与原文相反（如原文说 increase，选项说 decrease）。</li>
  <li><strong>拼凑原文</strong>：用原文的词拼出原文没说的意思，看似眼熟实则错。</li>
</ul>
<h3 class="sub">四、答题顺序与心态</h3>
<p>四篇文章难度不均，建议<strong>先易后难</strong>：先做自己擅长话题或结构清晰的篇章，把难题留到最后用剩余时间攻坚。遇到读不懂的句子不要慌，<strong>跳过细节抓主旨</strong>，多数题仍可凭框架和定位作答。不确定的题先标记，做完其他题再回看，避免在一题上耗死。</p>
<div class="callout warn">
  <span class="callout-title">时间管理常见问题</span>
  <p>① 某一篇卡住就死磕，导致后续时间不足；② 逐字精读全篇，做不完题；③ 不读题干直接读文章，读完忘题又重读；④ 检查时随意改答案——<strong>没有明确依据不要改</strong>，第一直觉往往更可靠。合理用时、稳住节奏是阅读高分的前提。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">选项分析：原文 <code>The reform improved efficiency in most departments.</code> 选项：<code>The reform solved all problems in every department.</code> 是否正确？</div></div>
  <div class="step"><div class="step-num">比对</div><div class="step-body">原文 most departments（多数部门）、improved efficiency（提高效率）；选项 all problems（所有问题）、every department（每个部门）。</div></div>
  <div class="step"><div class="step-num">判干扰</div><div class="step-body">选项含 all/every 过于绝对，且把 improved efficiency（仅效率一个方面）夸大为 solved all problems（所有问题），属过于绝对 + 以偏概全 + 夸大范围。</div></div>
  <div class="answer">错误，应排除。典型"过于绝对"干扰项，原文的 most/单一方面被夸大为 all/所有问题。</div>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "六大题型识别", desc: "细节/推理/主旨/态度/词义/例证，标志词判题型", lvl: "h" },
    { title: "细节题定位法", desc: "提关键词—回文定位—同义替换比对", lvl: "h" },
    { title: "同义替换", desc: "正确选项换词换句式保义，照搬原词反是干扰", lvl: "h" },
    { title: "主旨题三处定位", desc: "首段末句/各段首句/尾段总结+主题词", lvl: "h" },
    { title: "态度词四分类", desc: "积极/消极/中立/复杂，作者vs人物态度", lvl: "h" },
    { title: "推理题就近原则", desc: "基于最近原文一步推断，不过度引申", lvl: "m" },
    { title: "排除法六维度", desc: "过于绝对/偷换/以偏概全/无中生有/正反/拼凑", lvl: "m" },
    { title: "时间与策略", desc: "每篇15-18分钟，先题后文，精略结合", lvl: "m" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-types", q:"题干 \"It can be inferred from the passage that...\" 属于哪种题型？", options:["细节题","推理题","主旨题","词义题"], answer:1, explain:"标志词 can be inferred/infer/ imply/suggest 提示推理题，需基于原文合理推断。" },
  { type:"choice", sec:"sec-types", q:"题干 \"The word 'xenophobia' most probably means ____\" 属于？", options:["态度题","词义题","例证题","主旨题"], answer:1, explain:"标志词 the word...means 提示词义题，靠上下文逻辑推测超纲词或熟词生义。" },
  { type:"tf", sec:"sec-types", q:"考研阅读题目的顺序通常与文章段落顺序一致，可用于缩小定位范围。", answer:0, explain:"正确。题目顺序一般与段落顺序一致，第3题答案多在第2题与第4题定位点之间。" },
  { type:"choice", sec:"sec-detail", q:"细节题解法的核心步骤顺序是？", options:["读全文—选答案","提关键词—回文定位—同义替换比对","查词典—翻译—选","看选项—猜答案"], answer:1, explain:"细节题三步：从题干提关键词回文定位，再将定位句与选项同义替换比对。" },
  { type:"choice", sec:"sec-detail", q:"原文 \"stems largely from digital entertainment\"，选项写为 \"is mainly caused by digital entertainment\"，这种关系是？", options:["无中生有","正反混淆","同义替换","以偏概全"], answer:2, explain:"stems largely from≈mainly caused by，换词换结构保义，属同义替换，是正确选项特征。" },
  { type:"tf", sec:"sec-detail", q:"推理题的答案应当基于原文进行多步跳跃式推断，越远越好。", answer:1, explain:"错误。推理题遵循就近原则，只做基于最近原文的一步合理推断，不可过度引申或多步跳跃。" },
  { type:"choice", sec:"sec-main", q:"主旨题定位主题句最常用的位置是？", options:["文章第一句","首段末句/各段首句/尾段总结句","文章中间任意句","每个例子内部"], answer:1, explain:"主题句常在首段末句、各段首句或尾段总结句，综合这些位置可把握全文中心。" },
  { type:"choice", sec:"sec-main", q:"以下哪个词属于\"消极负面\"态度词？", options:["optimistic","objective","skeptical","supportive"], answer:2, explain:"skeptical（怀疑的）属消极负面。optimistic/supportive 积极，objective 中立。" },
  { type:"tf", sec:"sec-main", q:"题干问 author's attitude 时，文中\"some people praise...\"中的 praise 反映的是作者态度。", answer:1, explain:"错误。some people praise 是文中人物观点，非作者态度。作者态度常在转折后或直接表态处。" },
  { type:"choice", sec:"sec-skills", q:"考研阅读 Part A 每篇建议用时约？", options:["5-8分钟","10分钟以内","15-18分钟","25分钟以上"], answer:2, explain:"每篇约15-18分钟，四篇合计60-70分钟，为考试总时间的合理比例，超时会挤压其他题型。" },
  { type:"choice", sec:"sec-skills", q:"选项含 only/all/must/never 等词，原文却是相对表述，该选项最可能是？", options:["正确选项","过于绝对的干扰项","同义替换","主题句"], answer:1, explain:"过于绝对的选项与原文相对表述不符，多为干扰项，慎选。" },
  { type:"tf", sec:"sec-skills", q:"\"先题后文\"策略指先读题干（不读选项）划关键词判题型，再带着问题读文章定位。", answer:0, explain:"正确。先题后文带着目的读，定位准、效率高，是多数考生更稳的策略。" },
  { type:"choice", sec:"sec-main", q:"\"Although some praise the policy, the author warns its risks outweigh benefits.\" 作者态度是？", options:["supportive","critical/negative","neutral","ambiguous"], answer:1, explain:"Although 让步句非作者立场，转折后 warns risks outweigh benefits 才是作者立场，持批判/负面态度。" },
] }.questions });
