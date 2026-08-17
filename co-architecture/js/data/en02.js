window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["en02"] = Object.assign({
  meta: { title: "第二章 语法与长难句分析", subtitle: "考研英语 · 考研精讲" },

  sections: [
    {
      id: "sec-structure",
      num: "2.1",
      title: "基本句型",
      kicker: "句法基础",
      lead: "一切长难句都由五大基本句型扩展而来。认清主干是拆解长难句的第一步，也是翻译与写作的地基。",
      body: `
<h3 class="sub">一、五大基本句型</h3>
<p>英语句子无论多长，主干必属以下五种之一。掌握它们，就能在任何长难句中迅速锁定<strong>主语—谓语—宾语/表语</strong>的核心骨架：</p>
<table class="cmp">
  <tr><th>句型</th><th>结构</th><th>示例</th></tr>
  <tr><td><strong>SV</strong> 主谓</td><td>主语 + 谓语（不及物）</td><td><code>Time flies.</code> 时光飞逝。</td></tr>
  <tr><td><strong>SVO</strong> 主谓宾</td><td>主语 + 谓语 + 宾语</td><td><code>He reads books.</code> 他读书。</td></tr>
  <tr><td><strong>SVOO</strong> 主谓双宾</td><td>主语 + 谓语 + 间宾 + 直宾</td><td><code>She gave me a book.</code> 她给我一本书。</td></tr>
  <tr><td><strong>SVC</strong> 主谓宾补</td><td>主语 + 谓语 + 宾语 + 宾补</td><td><code>They made him captain.</code> 他们让他当队长。</td></tr>
  <tr><td><strong>SVP</strong> 主系表</td><td>主语 + 系动词 + 表语</td><td><code>She is a doctor.</code> 她是医生。</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">谓语动词决定句型</span>
  <p>判断句型看<strong>谓语动词的类型</strong>：不及物动词→SV；单及物→SVO；双及物→SVOO；复合及物（需补语）→SVC；系动词→SVP。长难句分析时，先找到<strong>真正的谓语动词</strong>，它后面跟什么，就决定了整个主干框架。</p>
</div>
<h3 class="sub">二、There be 句型</h3>
<p><code>There be</code> 表示"存在、有"，be 动词的单复数遵循<strong>就近原则</strong>——与最近的主语一致：</p>
<ul class="fancy">
  <li><code>There <strong>is</strong> a book and two pens.</code> 就近 a book → 用 is</li>
  <li><code>There <strong>are</strong> two pens and a book.</code> 就近 two pens → 用 are</li>
</ul>
<p>There be 句型中 be 可替换为 <code>exist / lie / stand / remain</code> 等表存在状态的动词，考研阅读常见：<code>There remains a question...</code>（仍存在一个问题）。</p>
<h3 class="sub">三、主谓一致三大原则</h3>
<table class="cmp">
  <tr><th>原则</th><th>说明</th><th>示例</th></tr>
  <tr><td>语法一致</td><td>主语单数→谓语单数；复数→复数</td><td><code>The boy plays. / The boys play.</code></td></tr>
  <tr><td>意义一致</td><td>按实际意义定单复数</td><td><code>The family <strong>are</strong> having dinner.</code>（家人各自）<br><code>The family <strong>is</strong> a big one.</code>（整体）</td></tr>
  <tr><td>就近一致</td><td>谓语与最近主语一致</td><td><code>Either you or he <strong>is</strong> right.</code></td></tr>
</table>
<h3 class="sub">四、易错的主谓一致情形</h3>
<ul class="fancy">
  <li><strong>each/every + 单数名词</strong>作主语，谓语用单数：<code>Every student has a book.</code></li>
  <li><strong>A and B</strong>表同一概念时用单数：<code>Bread and butter <strong>is</strong> my breakfast.</code></li>
  <li><strong>The number of + 复数</strong>用单数；<strong>a number of + 复数</strong>用复数：<code>The number of students <strong>is</strong> 50.</code> / <code>A number of students <strong>are</strong> absent.</code></li>
  <li>主语后跟 <code>with/together with/as well as</code> 等时，谓语与<strong>前面主语</strong>一致：<code>The teacher, with his students, <strong>is</strong> here.</code></li>
</ul>
<div class="callout warn">
  <span class="callout-title">主谓一致常见陷阱</span>
  <p>① 误把 <code>together with / as well as</code> 后的名词当并列主语，导致谓语用错；② <code>neither/either</code> 作主语视为单数；③ 不可数名词（information, knowledge, equipment）谓语一律用单数。写作中务必核对谓语与主语的一致性。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">判断句型并改正主谓一致错误：<code>The number of errors, along with the cost, are increasing.</code></div></div>
  <div class="step"><div class="step-num">找主干</div><div class="step-body">主语是 The number of errors（…的数量，单数概念），谓语是 are increasing；along with the cost 是插入成分，不影响主语。</div></div>
  <div class="step"><div class="step-num">定句型</div><div class="step-body">主语(The number) + 谓语 + 状语，属 SV 句型扩展。</div></div>
  <div class="step"><div class="step-num">改错</div><div class="step-body">The number of 是单数主语，谓语应用单数 is；along with 后内容不改变主语单复数。</div></div>
  <div class="answer">改为：<code>The number of errors, along with the cost, <strong>is</strong> increasing.</code></div>
</div>
      `,
    },
    {
      id: "sec-clauses",
      num: "2.2",
      title: "从句",
      kicker: "三大从句",
      lead: "定语从句、状语从句、名词性从句是长难句的主要扩展方式。识别从句类型与引导词，是理解句意与翻译的关键。",
      body: `
<h3 class="sub">一、定语从句</h3>
<p>定语从句修饰名词（先行词），相当于一个长形容词。按是否限定先行词分为两类：</p>
<table class="cmp">
  <tr><th>类型</th><th>特征</th><th>示例</th></tr>
  <tr><td>限制性</td><td>紧跟先行词，无逗号，不可省（删去句意不完整）</td><td><code>The man <strong>who called you</strong> is my teacher.</code></td></tr>
  <tr><td>非限制性</td><td>用逗号隔开，作补充说明，可省</td><td><code>My father, <strong>who is 60</strong>, retired.</code></td></tr>
</table>
<p><strong>关系代词</strong>（who/whom/which/that/whose）在从句中充当主语或宾语；<strong>关系副词</strong>（when/where/why）在从句中充当状语。选择关系词看两点：①先行词指人还是物；②关系词在从句中作什么成分。</p>
<div class="callout key">
  <span class="callout-title">that 与 which 的取舍</span>
  <p>① 非限制性定语从句（有逗号）<strong>只能用 which</strong>，不能用 that；② 限制性从句中，先行词被最高级、序数词或 all/every/no 修饰时，<strong>优先用 that</strong>；③ 介词后只能用 which/whom，不能用 that：<code>the book <strong>in which</strong>... </code>。这是高频考点。</p>
</div>
<h3 class="sub">二、状语从句</h3>
<p>状语从句修饰动词、形容词或全句，表示时间、原因、条件、让步、目的、结果等逻辑关系。引导词决定逻辑类型：</p>
<table class="cmp">
  <tr><th>类型</th><th>常见引导词</th></tr>
  <tr><td>时间</td><td>when, while, as, before, after, since, until, once</td></tr>
  <tr><td>原因</td><td>because, since, as, now that, in that</td></tr>
  <tr><td>条件</td><td>if, unless, provided that, as long as, in case</td></tr>
  <tr><td>让步</td><td>although, though, even though, while, no matter...</td></tr>
  <tr><td>目的</td><td>so that, in order that</td></tr>
  <tr><td>结果</td><td>so...that, such...that</td></tr>
</table>
<p>状语从句是阅读中<strong>把握作者逻辑</strong>的关键：看到 although/while 要预判转折，看到 because/in that 要找原因，看到 so that 要分清是目的还是结果。</p>
<h3 class="sub">三、名词性从句</h3>
<p>名词性从句在句中充当名词成分，分四类，引导词多用 <code>that / whether / if / 疑问词</code>：</p>
<ul class="fancy">
  <li><strong>主语从句</strong>：<code><strong>That he survived</strong> is a miracle.</code>（他幸存是个奇迹）</li>
  <li><strong>宾语从句</strong>：<code>I believe <strong>that he is honest</strong>.</code></li>
  <li><strong>表语从句</strong>：<code>The truth is <strong>that we were wrong</strong>.</code></li>
  <li><strong>同位语从句</strong>：<code>The fact <strong>that he lied</strong> shocked us.</code>（解释 fact 内容）</li>
</ul>
<div class="callout key">
  <span class="callout-title">同位语从句 vs 定语从句</span>
  <p>二者都跟在名词后用 that 引导，极易混淆。区别：① <strong>同位语从句</strong>的 that 是连词，<strong>不充当句子成分</strong>，从句解释名词内容（fact/news/idea/belief 等抽象名词后常见）；② <strong>定语从句</strong>的 that 是关系代词，<strong>必须在从句中作主语或宾语</strong>。检验法：去掉 that 后从句是否完整——完整的是同位语从句，不完整的是定语从句。</p>
</div>
<h3 class="sub">四、从句嵌套</h3>
<p>考研长难句常<strong>多层从句嵌套</strong>：一个主句套定语从句，定语从句中又套状语从句或名词性从句。拆解时自外向内逐层剥离：先找主句主干，再找第一层从句，再看从句内部是否还有从句。</p>
<div class="callout warn">
  <span class="callout-title">从句分析常见错误</span>
  <p>① 把引导词 that 一律当定语从句，忽略同位语从句；② 非限制性定语从句误用 that；③ 误将 while（让步/对比）当时间状语，曲解逻辑；④ that 引导名词性从句时误省略（主语从句 that 不可省）。务必结合从句功能判断。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">分析从句类型：<code>The news that he won the prize made us happy.</code></div></div>
  <div class="step"><div class="step-num">找主干</div><div class="step-body">主干：The news made us happy.（SVOC 句型：主+谓+宾+宾补）</div></div>
  <div class="step"><div class="step-num">判 that 从句</div><div class="step-body">that he won the prize 紧跟 news。检验：去掉 that 后 he won the prize 句子完整（有主谓宾），说明 that 不作成分。</div></div>
  <div class="step"><div class="step-num">定类型</div><div class="step-body">that 不充当成分 + 解释 news 内容 → 同位语从句，非定语从句。</div></div>
  <div class="answer">that he won the prize 是 news 的同位语从句，说明"消息"的内容。全句：他获奖的消息令我们高兴。</div>
</div>
      `,
    },
    {
      id: "sec-special",
      num: "2.3",
      title: "特殊句式",
      kicker: "特殊句式",
      lead: "倒装、强调、虚拟、省略、平行结构是考研长难句的常客，也是写作提分的句式利器。",
      body: `
<h3 class="sub">一、倒装</h3>
<p>倒装把谓语（或助动词）提到主语前，用于强调或满足特定语法要求。分两类：</p>
<table class="cmp">
  <tr><th>类型</th><th>说明</th><th>示例</th></tr>
  <tr><td>完全倒装</td><td>整个谓语提到主语前</td><td><code>On the table <strong>lies a book</strong>.</code> 桌上有一本书。</td></tr>
  <tr><td>部分倒装</td><td>只把助动词/be/情态动词提到主语前</td><td><code><strong>Never have I</strong> seen such a film.</code> 我从未看过这样的电影。</td></tr>
</table>
<p>部分倒装的常见触发条件：① <strong>否定词位于句首</strong>（never, hardly, seldom, not only, little 等）；② <strong>only + 状语位于句首</strong>；③ <strong>so/neither/nor</strong> 表示"也/也不"。</p>
<div class="callout key">
  <span class="callout-title">Hardly...when 与 No sooner...than</span>
  <p>固定倒装结构，表"一…就"：<code><strong>Hardly had I</strong> arrived <strong>when</strong> it rained.</code> / <code><strong>No sooner had I</strong> arrived <strong>than</strong> it rained.</code> 注意：had 提前（部分倒装），搭配词 when/than 不可混用。这是高频语法点。</p>
</div>
<h3 class="sub">二、强调句</h3>
<p>强调句结构 <code>It is/was + 被强调成分 + that/who + 句子剩余部分</code>，可强调主语、宾语、状语。判断方法：<strong>去掉 It is/was 和 that 后，句子仍完整</strong>，则为强调句。</p>
<ul class="fancy">
  <li>原句：I met him in the park yesterday.</li>
  <li>强调主语：<code>It was <strong>I</strong> that/who met him...</code></li>
  <li>强调地点状语：<code>It was <strong>in the park</strong> that I met him.</code></li>
</ul>
<h3 class="sub">三、虚拟语气</h3>
<p>虚拟语气表示假设或非真实情况，动词形式有标志。重点掌握 <code>if</code> 条件句的三种时态与 <code>wish / would rather / suggest</code> 等触发词：</p>
<table class="cmp">
  <tr><th>类型</th><th>从句动词</th><th>主句动词</th><th>示例</th></tr>
  <tr><td>与现在相反</td><td>过去式（be→were）</td><td>would/could + do</td><td><code>If I <strong>were</strong> you, I <strong>would go</strong>.</code></td></tr>
  <tr><td>与过去相反</td><td>had + done</td><td>would/could + have done</td><td><code>If I <strong>had known</strong>, I <strong>would have helped</strong>.</code></td></tr>
  <tr><td>与将来相反</td><td>should do / were to</td><td>would/could + do</td><td><code>If it <strong>should rain</strong>, we <strong>would stay</strong>.</code></td></tr>
</table>
<p><strong>建议/命令类动词</strong>（suggest, demand, insist, propose, require）后的宾语从句用 <code>(should) + 动词原形</code>：<code>He suggested that we <strong>(should) leave</strong> early.</code></p>
<h3 class="sub">四、省略与平行结构</h3>
<p><strong>省略</strong>：为简洁省去可推知的成分，常见于状语从句（<code>While (he was) reading, he fell asleep.</code>）和并列句。<strong>平行结构</strong>：并列成分须用<strong>相同语法形式</strong>，常见 <code>not only...but also / neither...nor / either...or / both...and</code> 连接：</p>
<ul class="fancy">
  <li>正确：<code>She likes <strong>reading, writing, and swimming</strong>.</code>（三个动名词平行）</li>
  <li>错误：<code>She likes <strong>to read, writing, and swim</strong>.</code>（形式不平行）</li>
</ul>
<div class="callout warn">
  <span class="callout-title">虚拟语气易错点</span>
  <p>① <code>suggest</code> 作"暗示、表明"（非"建议"）时，后接从句<strong>不用虚拟</strong>，用陈述语气：<code>The data suggests that he <strong>is</strong> right.</code>；② <code>insist</code> 作"坚持说"也不用虚拟。判断关键看动词是否表"要求/建议/命令"。这是真题高频陷阱。</p>
</div>
<div class="callout exam">
  <span class="callout-title">本节考点总结</span>
  <p>① 部分倒装触发条件（否定词/only/so-neither 句首）；② hardly...when / no sooner...than 倒装搭配；③ 强调句判断法（去 It is...that 仍完整）；④ 虚拟语气三种时态 + suggest 类动词虚拟；⑤ 平行结构形式一致。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">示例</div><div class="step-body">判断是否为强调句并还原：<code>It was not until midnight that he finished his work.</code></div></div>
  <div class="step"><div class="step-num">去框架</div><div class="step-body">去掉 It was 和 that，剩余：not until midnight he finished his work。调整语序为正常句：<code>He did not finish his work until midnight.</code> 句子完整通顺。</div></div>
  <div class="step"><div class="step-num">定类型</div><div class="step-body">去掉框架后句子完整 → 强调句。被强调成分是状语 not until midnight。</div></div>
  <div class="answer">是强调句，强调时间状语。还原为：他直到午夜才完成工作。</div>
</div>
      `,
    },
    {
      id: "sec-analysis",
      num: "2.4",
      title: "长难句分析",
      kicker: "四步拆解",
      lead: "考研阅读与翻译的核心难点是长难句。掌握"找主干—拆从句—理修饰—译全句"四步法，再长的句子也能化繁为简。",
      body: `
<h3 class="sub">一、长难句为何难</h3>
<p>考研长难句通常有三大特征：① <strong>从句嵌套</strong>（多层从句层层套叠）；② <strong>修饰冗长</strong>（定语、状语、插入语拉长句子）；③ <strong>特殊句式</strong>（倒装、强调、省略、分隔）。破解之道不是逐词翻译，而是<strong>先抓主干、再理枝叶</strong>。</p>
<div class="callout key">
  <span class="callout-title">长难句四步分析法</span>
  <p><strong>第一步 找主干</strong>：找出主句的主语和谓语动词（核心骨架），忽略所有从句和修饰语。<br><strong>第二步 拆从句</strong>：标记每个引导词（that/which/who/when/because...），把从句逐一圈出，判断类型。<br><strong>第三步 理修饰</strong>：理清定语修饰谁、状语修饰什么、插入语去掉后句意如何。<br><strong>第四步 译全句</strong>：按中文习惯调整语序，先译主干再补修饰，保证通顺。</p>
</div>
<h3 class="sub">二、找主干的技巧</h3>
<p>主干是句子的"骨架"，找准它长难句就破解了一半。技巧：</p>
<ul class="fancy">
  <li><strong>找谓语动词</strong>：一个句子只有一个主句谓语，其余动词必在从句或非谓语中。先排除从句动词（引导词后的动词）和非谓语（to do / doing / done），剩下的就是主句谓语。</li>
  <li><strong>谓语前是主语，谓语后是宾语/表语</strong>：锁定主句谓语后，往前找主语，往后找宾语或表语。</li>
  <li><strong>逗号间多为插入或非限制性从句</strong>：两个逗号之间的成分常可先跳过，不影响主干理解。</li>
</ul>
<h3 class="sub">三、拆从句与理修饰</h3>
<p>主干确定后，处理从句和修饰语。关键问三个问题：① 这个从句<strong>修饰谁</strong>（定语从句找先行词）；② 这个状语<strong>表什么逻辑</strong>（因果/转折/条件）；③ 插入语<strong>是否影响主干</strong>（多数可先剥离）。理清后用括号标注各成分层次。</p>
<h3 class="sub">四、典型真题长难句示例</h3>
<p>以下为考研风格长难句，演示四步法拆解：<code>The theory, first proposed by a group of scientists who had spent years studying the phenomenon, suggests that the climate change we are witnessing is largely caused by human activities.</code></p>
<div class="callout warn">
  <span class="callout-title">翻译长难句常见错误</span>
  <p>① <strong>逐词对译</strong>，不调整语序，导致中文别扭；② 定语从句一律前置，长定语挤在名词前超长；③ 漏译或重复译修饰成分；④ 被动语态硬译"被"，不符合中文习惯。正确做法：主干优先，修饰后补，灵活调整。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">原句</div><div class="step-body">The theory, first proposed by a group of scientists who had spent years studying the phenomenon, suggests that the climate change we are witnessing is largely caused by human activities.</div></div>
  <div class="step"><div class="step-num">找主干</div><div class="step-body">排除逗号间插入成分，主句谓语是 suggests，其前主语是 The theory，其后宾语是 that 引导的宾语从句。主干：<strong>The theory suggests that...</strong></div></div>
  <div class="step"><div class="step-num">拆从句</div><div class="step-body">① <strong>first proposed by...phenomenon</strong>：过去分词短语作定语，修饰 theory；② <strong>who had spent years studying the phenomenon</strong>：定语从句，修饰 scientists；③ <strong>that the climate change...human activities</strong>：宾语从句，作 suggests 的宾语；④ <strong>we are witnessing</strong>：省略了 that 的定语从句，修饰 climate change。</div></div>
  <div class="step"><div class="step-num">理修饰</div><div class="step-body">theory 的定语较长，可独立成句；宾语从句内部 the climate change (that) we are witnessing is caused by human activities，主干是 the climate change is caused by human activities，we are witnessing 修饰 change。</div></div>
  <div class="step"><div class="step-num">译全句</div><div class="step-body">按中文习惯：先译主干"该理论认为…"，定语独立成句"该理论由一群科学家首次提出，他们花了数年研究这一现象"，宾语从句顺译。</div></div>
  <div class="answer">该理论由一群花费数年研究这一现象的科学家首次提出，它认为我们所见证的气候变化在很大程度上是由人类活动造成的。</div>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "五大基本句型", desc: "SV/SVO/SVOO/SVC/SVP，谓语动词决定句型", lvl: "h" },
    { title: "主谓一致三原则", desc: "语法/意义/就近一致，the number of 等陷阱", lvl: "h" },
    { title: "定语从句引导词", desc: "that vs which，限制性非限制性，关系代词副词", lvl: "h" },
    { title: "同位语vs定语从句", desc: "that 是否作成分是区分关键", lvl: "h" },
    { title: "长难句四步法", desc: "找主干—拆从句—理修饰—译全句", lvl: "h" },
    { title: "虚拟语气", desc: "if 三种时态 + suggest 类动词 (should)+do", lvl: "m" },
    { title: "部分倒装", desc: "否定词/only/so-neither 句首触发", lvl: "m" },
    { title: "强调句判断", desc: "去 It is...that 仍完整即为强调句", lvl: "m" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-structure", q:"句子 \"She gave me a book.\" 属于哪种基本句型？", options:["SV","SVO","SVOO","SVC"], answer:2, explain:"gave 是双宾动词，后接间接宾语 me 和直接宾语 a book，属主谓双宾 SVOO。" },
  { type:"choice", sec:"sec-structure", q:"\"There ______ a book and two pens on the desk.\" 空格应填？", options:["is","are","be","was"], answer:0, explain:"There be 遵循就近原则，最近的主语 a book 是单数，用 is。" },
  { type:"tf", sec:"sec-structure", q:"\"The number of students is 50.\" 中谓语用单数 is 是正确的。", answer:0, explain:"正确。the number of + 复数名词作主语，中心词是 number（单数），谓语用单数。a number of + 复数则用复数。" },
  { type:"choice", sec:"sec-clauses", q:"\"The book in that I found the answer is lost.\" 的错误是？", options:["in that 应改为 in which","in that 应改为 which","应去掉 in","无错误"], answer:0, explain:"介词后只能用 which 不能用 that，应改为 in which。这是高频考点。" },
  { type:"choice", sec:"sec-clauses", q:"\"The news that he won the prize made us happy.\" 中 that 从句是？", options:["定语从句","同位语从句","主语从句","状语从句"], answer:1, explain:"that 在从句中不作成分（he won the prize 完整），且解释 news 内容，是同位语从句。" },
  { type:"tf", sec:"sec-clauses", q:"非限制性定语从句（有逗号隔开）可以使用 that 引导。", answer:1, explain:"错误。非限制性定语从句只能用 which（指物）或 who（指人），不能用 that。" },
  { type:"choice", sec:"sec-special", q:"\"______ had I arrived when it rained.\" 空格应填？", options:["No sooner","Hardly","Scarcely does","Only"], answer:1, explain:"Hardly...when 是固定倒装搭配，表\"一…就\"。No sooner 搭配 than，不搭配 when。" },
  { type:"choice", sec:"sec-special", q:"\"It was in 2010 that he graduated.\" 是什么句式？", options:["主语从句","强调句","定语从句","倒装句"], answer:1, explain:"去掉 It was 和 that 后\"he graduated in 2010\"仍完整，故为强调句，强调时间状语 in 2010。" },
  { type:"tf", sec:"sec-special", q:"\"If I was you, I would go.\" 是正确的虚拟语气。", answer:1, explain:"错误。与现在相反的虚拟，be 动词应用 were：If I were you, I would go。" },
  { type:"choice", sec:"sec-special", q:"\"He suggested that we ______ early.\" 空格应填？", options:["left","leave","had left","would leave"], answer:1, explain:"suggest 表\"建议\"时，宾语从句用 (should)+动词原形，故用 leave。" },
  { type:"choice", sec:"sec-analysis", q:"长难句分析的第一步是？", options:["翻译全句","找主干（主谓宾）","查生词","拆所有从句"], answer:1, explain:"四步法第一步是找主干——锁定主句主语和谓语动词，忽略从句和修饰语，抓住句子骨架。" },
  { type:"tf", sec:"sec-analysis", q:"分析长难句时，两个逗号之间的插入成分通常可以先跳过，不影响主干理解。", answer:0, explain:"正确。逗号间的插入语或非限制性定语从句多作补充说明，先剥离有助于锁定主干。" },
  { type:"choice", sec:"sec-clauses", q:"\"Although it rained heavily, we went out.\" 中 Although 引导的是？", options:["原因状语从句","让步状语从句","条件状语从句","时间状语从句"], answer:1, explain:"although 表\"虽然\"，引导让步状语从句，预判转折逻辑。" },
] }.questions });
