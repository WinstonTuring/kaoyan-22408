window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch01"] = Object.assign({
  meta: { title: "第一章 计算机系统概论", subtitle: "计算机组成原理 · 408 考研精讲" },

  sections: [
    /* ============== 1.1 计算机发展历程 ============== */
    {
      id: "sec-history",
      num: "1.1",
      title: "计算机发展历程",
      kicker: "章节引入",
      lead: "计算机如何从几十吨重的庞然大物走到今天的手机芯片？理解四代发展、摩尔定律与微处理器演进，你就掌握了理解现代计算机体系结构的历史坐标。本章以记忆性考点为主，占比不高但偶有选择题，属于“性价比”很高的一节。",
      body: `
<h3 class="sub">一、计算机的四代发展</h3>
<p>计算机按其核心元件的<strong>电子器件</strong>发展，可分为四代。划代的标志是<strong>电子器件</strong>，不是年代本身——因为器件换代才带来速度、体积、功耗的质变。</p>
<table class="cmp">
  <tr><th>代别</th><th>时期</th><th>主要电子器件</th><th>运算速度（量级）</th><th>代表机型</th><th>特点</th></tr>
  <tr><td>第一代</td><td>1946~1957</td><td>电子管</td><td>每秒几千~几万次</td><td>ENIAC、EDVAC、EDSAC</td><td>速度慢、功耗大、体积大、价格昂贵；用机器语言/汇编语言编程；以科学计算为主；没有操作系统</td></tr>
  <tr><td>第二代</td><td>1958~1964</td><td>晶体管</td><td>每秒几十万次</td><td>IBM 7090 等</td><td>体积、功耗大幅下降，速度提高；出现了高级语言（FORTRAN、ALGOL 等）、操作系统的雏形（管理程序）</td></tr>
  <tr><td>第三代</td><td>1965~1971</td><td>中小规模集成电路</td><td>每秒几百万次</td><td>IBM System/360 等</td><td>集成度提高，把多个晶体管做在一块硅片上；出现了小型机、操作系统普及（分时操作系统）</td></tr>
  <tr><td>第四代</td><td>1972 至今</td><td>大规模/超大规模集成电路</td><td>每秒几亿次以上</td><td>IBM PC、各类现代计算机</td><td>集成度极高，出现了<strong>微处理器</strong>，进而产生微型计算机、个人计算机，计算机进入千家万户</td></tr>
</table>

<div class="callout tip">
  <span class="callout-title">为什么划代看"器件"而不是"时间"？</span>
  <p>因为<strong>器件的换代是根源</strong>：电子管→晶体管→集成电路→大规模集成电路，每一次器件进步都带来速度的指数级提升和体积、功耗、价格的骤降。时间只是结果，器件才是原因。考试若问"划分计算机发展阶段的标志是什么"，答案是<strong>电子元器件</strong>。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 620 190" width="620" height="190" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">计算机四代发展的关键指标变化（示意）</text>
    <g font-size="11">
      <rect x="40" y="40" width="120" height="44" rx="5" fill="#fbe6e6" stroke="#d04444"/>
      <text x="100" y="60" text-anchor="middle" fill="#d04444" font-weight="700">第一代 电子管</text>
      <text x="100" y="76" text-anchor="middle" font-size="9" fill="#5a6478">ENIAC 1946</text>
      <rect x="180" y="40" width="120" height="44" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="240" y="60" text-anchor="middle" fill="#cf6428" font-weight="700">第二代 晶体管</text>
      <text x="240" y="76" text-anchor="middle" font-size="9" fill="#5a6478">高级语言出现</text>
      <rect x="320" y="40" width="120" height="44" rx="5" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="380" y="60" text-anchor="middle" fill="#c98a1e" font-weight="700">第三代 集成电路</text>
      <text x="380" y="76" text-anchor="middle" font-size="9" fill="#5a6478">小型机、OS 普及</text>
      <rect x="460" y="40" width="120" height="44" rx="5" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="520" y="60" text-anchor="middle" fill="#1f9d63" font-weight="700">第四代 大规模IC</text>
      <text x="520" y="76" text-anchor="middle" font-size="9" fill="#5a6478">微处理器出现</text>
    </g>
    <!-- 性能随代递增的箭头 -->
    <text x="310" y="115" text-anchor="middle" font-size="11" fill="#8b93a7">速度/集成度：递增 ⟶  体积/功耗/价格：递减 ⟶</text>
    <text x="310" y="140" text-anchor="middle" font-size="10" fill="#8b93a7">关键规律：器件换代 → 性能跃升 → 应用扩展（科学计算 → 事务处理 → 个人计算 → 移动互联）</text>
    <text x="310" y="168" text-anchor="middle" font-size="10" fill="#c98a1e">每代约 7~10 年，性能约提升一个数量级</text>
  </svg>
  <div class="figure-caption">图 1.1.1　计算机四代发展示意</div>
</div>

<h3 class="sub">二、摩尔定律</h3>
<p><strong>摩尔定律</strong>：当价格不变时，集成电路上<strong>可容纳的晶体管数目</strong>约每隔 <strong>18~24 个月</strong>便会增加一倍，性能也将提升一倍。这是 1965 年 Intel 创始人戈登·摩尔提出的<strong>经验观察</strong>，不是物理定律。</p>
<ul class="fancy">
  <li><strong>为什么有这么大的影响？</strong>晶体管越多，一块芯片能装下越复杂的电路（更多缓存、更多核心、更宽的数据通路），性能随之指数增长，而成本基本不变。这直接催生了"每两年手机翻倍"的体验。</li>
  <li><strong>为什么近年放缓？</strong>晶体管尺寸已逼近<strong>原子尺度</strong>（几纳米），再变小会遇到量子效应（电子泄漏）、散热极限、光刻精度三大瓶颈。"摩尔定律的失效"本质是<strong>物理极限</strong>，不是工程师不努力。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">考试陷阱</span>
  <p>① 摩尔定律是<strong>经验规律/预测</strong>，不是数学定律或物理定律，选"物理定律"的选项必错。<br/>② 内容是"晶体管数目约 18~24 个月翻倍"，不要记成"主频翻倍"或"价格每两年减半"。</p>
</div>

<h3 class="sub">三、微处理器的发展</h3>
<p><strong>微处理器（MPU，Micro Processor Unit）</strong>是把 CPU 的核心（运算器+控制器）集成到<strong>一片</strong>大规模集成电路上。它的出现是第四代的标志性事件。</p>
<table class="cmp">
  <tr><th>年份</th><th>处理器</th><th>字长</th><th>意义</th></tr>
  <tr><td>1971</td><td>Intel 4004</td><td>4 位</td><td>世界第一个微处理器，用于计算器</td></tr>
  <tr><td>1974</td><td>Intel 8080</td><td>8 位</td><td>第一代通用微处理器</td></tr>
  <tr><td>1978</td><td>Intel 8086</td><td>16 位</td><td>开启 x86 指令集架构，成为 PC 标准</td></tr>
  <tr><td>1985</td><td>Intel 80386</td><td>32 位</td><td>支持多任务、内存保护</td></tr>
  <tr><td>1993 起</td><td>Pentium 系列</td><td>32 位</td><td>引入超标量、流水线等复杂技术</td></tr>
  <tr><td>2000 年代后</td><td>Core 系列等</td><td>64 位</td><td>多核心、超线程、集成 GPU，性能持续跃升</td></tr>
</table>
<p>发展主线：<strong>字长 4→8→16→32→64 位</strong>逐步提升；主频从 kHz 级升到 GHz 级；从单核走向<strong>多核</strong>（因为单核主频受功耗墙限制，只能靠加核提升性能）。指令集从早期 CISC（复杂指令）逐步引入 RISC 思想，详见第四章。</p>

<h3 class="sub">四、计算机的分类</h3>
<p>按<strong>性能、规模、用途</strong>分类：</p>
<table class="cmp">
  <tr><th>类别</th><th>特点</th><th>典型用途</th></tr>
  <tr><td>巨型机（超级计算机）</td><td>运算速度极快、存储容量极大、价格昂贵，代表国家科技水平</td><td>科学计算、天气预报、核模拟、人工智能训练</td></tr>
  <tr><td>大型机</td><td>处理能力强、可靠性高，面向大型事务处理</td><td>银行、航空订票、大型企业数据中心</td></tr>
  <tr><td>小型机</td><td>介于大型机与微型机之间，多用于部门级应用</td><td>中小型服务器、工业控制</td></tr>
  <tr><td>微型机（个人计算机）</td><td>以微处理器为核心，体积小、价格低、普及面广</td><td>个人办公、娱乐、家用</td></tr>
  <tr><td>嵌入式计算机</td><td>嵌入到特定设备中，专用性强、体积功耗受限、可靠性要求高</td><td>家电、汽车、手机、路由器</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">一句话记忆</span>
  <p>巨型机算得快（超算）、大型机管得稳（银行）、小型机居其中（服务器）、微型机用得多（PC）、嵌入式藏得深（家电汽车）。分类标准是<strong>性能规模和用途</strong>，考研选择题偶尔涉及。</p>
</div>

<div class="callout key">
  <span class="callout-title">本节考点小结</span>
  <p>① 划代标志 = 电子器件；② 摩尔定律 = 晶体管数约 18~24 个月翻倍（经验规律）；③ 第一个微处理器 = Intel 4004（4 位，1971）；④ 字长演进 4→8→16→32→64；⑤ 计算机按性能规模分为巨型/大型/小型/微型/嵌入式。</p>
</div>
      `,
    },

    /* ============== 1.2 计算机系统层次结构 ============== */
    {
      id: "sec-hierarchy",
      num: "1.2",
      title: "计算机系统层次结构",
      kicker: "核心概念",
      lead: "这一节是整本书最重要的大框架：硬件与软件的关系、冯·诺依曼结构的五大部件与存储程序思想、从微程序到高级语言的层次结构。把这些“为什么”想明白，后续所有章节都有了全局坐标。",
      body: `
<h3 class="sub">一、计算机系统 = 硬件 + 软件</h3>
<p><strong>计算机系统</strong>由<strong>硬件</strong>和<strong>软件</strong>两大部分组成。</p>
<ul class="fancy">
  <li><strong>硬件</strong>：计算机的物理实体，看得见摸得着的部件（CPU、内存、硬盘、键盘、显示器）。</li>
  <li><strong>软件</strong>：程序和数据的总称，是"无形"的指令集合。</li>
</ul>
<p>二者关系可以打一个比方：<strong>硬件是人的身体，软件是人的知识和思想</strong>。只有身体没有思想，只是一具空壳；只有思想没有身体，也无从行动。计算机系统必须软硬件结合才能工作。</p>
<p>更准确地说：<strong>硬件是软件运行的物质基础</strong>（没有 CPU 程序无法执行），<strong>软件是发挥硬件功能的灵魂</strong>（没有软件硬件只是废铁）。二者<strong>相互依存、缺一不可</strong>。</p>
<div class="figure">
  <svg viewBox="0 0 600 150" width="600" height="150" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="20" width="520" height="110" rx="10" fill="#f8f9fc" stroke="#2b3a8c" stroke-width="2"/>
    <text x="300" y="42" text-anchor="middle" font-size="14" fill="#1d2a6b" font-weight="700">计算机系统</text>
    <rect x="70" y="55" width="220" height="60" rx="8" fill="#fbe6e6" stroke="#d04444"/>
    <text x="180" y="80" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">硬件系统（身体）</text>
    <text x="180" y="100" text-anchor="middle" font-size="10" fill="#5a6478">运算器·控制器·存储器·输入/输出设备</text>
    <rect x="310" y="55" width="220" height="60" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="420" y="80" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">软件系统（灵魂）</text>
    <text x="420" y="100" text-anchor="middle" font-size="10" fill="#5a6478">系统软件·应用软件</text>
  </svg>
  <div class="figure-caption">图 1.2.1　计算机系统的组成（软硬件相辅相成）</div>
</div>

<h3 class="sub">二、冯·诺依曼结构：为什么它是革命性的？</h3>
<p>在冯·诺依曼之前，计算机"编程"是极其痛苦的：人要<strong>手动改变接线</strong>（插拔插线板、设置开关）来告诉机器做什么。改一次程序等于重新"接线"，所以早期计算机是<strong>专用于特定任务</strong>的，换个任务就要大动干戈。</p>
<p>冯·诺依曼在 1945 年提出一个天才思想——<strong>存储程序（Stored Program）</strong>：</p>
<div class="callout key">
  <span class="callout-title">存储程序思想（划时代）</span>
  <p><strong>把程序（指令序列）和数据一样，以二进制形式预先存放在存储器中，计算机自动地逐条取出并执行。</strong></p>
  <p>这个想法为什么革命？打比方：之前改程序就像"每换一次菜谱就要重新装修厨房"；存储程序之后，改程序只需<strong>换一张存好的"菜谱"（换一段程序）</strong>，厨房（硬件）完全不用动。于是计算机从"专用工具"变成了"通用机器"——同一台机器，装财务软件就是财务计算机，装游戏就是游戏机。<strong>通用性是现代计算机的根本特征，全部源于存储程序思想。</strong></p>
</div>

<p>冯·诺依曼结构的核心特点（考试高频）：</p>
<ol class="fancy">
  <li><strong>存储程序</strong>：程序和数据都以二进制形式预先存放在存储器中，计算机自动逐条执行——"存储程序、程序控制"。</li>
  <li><strong>程序和数据同等对待</strong>：都以二进制代码存放在存储器中，形式上没有区别，都由 CPU 按地址访问。这意味着<strong>程序也可以被当作数据处理</strong>（如编译器就是"处理程序"的程序）。</li>
  <li><strong>五大部件</strong>：运算器、控制器、存储器、输入设备、输出设备。</li>
  <li><strong>指令按地址顺序执行</strong>：指令在存储器中按顺序存放，由程序计数器 PC 指明下一条要执行的指令地址。</li>
  <li><strong>以运算器为中心</strong>（早期结构；现代计算机已改为以<strong>存储器</strong>为中心）。</li>
</ol>

<h3 class="sub">三、五大部件：各司其职</h3>
<p>用"餐厅"类比：<strong>CPU 是厨师（运算器负责"炒"，控制器负责"看菜谱指挥"），存储器是仓库/冰箱（存食材和菜谱），输入设备是采购员（进货），输出设备是服务员（上菜）</strong>，而连接它们的总线是"走廊"。</p>
<table class="cmp">
  <tr><th>部件</th><th>功能</th><th>餐厅类比</th></tr>
  <tr><td>运算器</td><td>完成算术运算（加减乘除）和逻辑运算（与或非），由 ALU、累加器、寄存器组构成</td><td>厨师的手和锅——真正"干活"</td></tr>
  <tr><td>控制器</td><td>指挥协调各部件工作：取指令、译码、发出控制信号。由 PC、IR、CU 构成</td><td>厨师的大脑——看菜谱下命令</td></tr>
  <tr><td>存储器</td><td>存放程序和数据（主存），是计算机的"记忆仓库"</td><td>冰箱和货架——存食材和菜谱</td></tr>
  <tr><td>输入设备</td><td>把外部信息（程序、数据）送入计算机</td><td>采购员——进货</td></tr>
  <tr><td>输出设备</td><td>把计算机的处理结果送出去</td><td>服务员——上菜</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 620 260" width="620" height="260" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">冯·诺依曼结构五大部件</text>
    <rect x="60" y="90" width="120" height="60" rx="8" fill="#fbe6e6" stroke="#d04444"/>
    <text x="120" y="115" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">运算器</text>
    <text x="120" y="135" text-anchor="middle" font-size="10" fill="#5a6478">ALU、ACC、寄存器</text>
    <rect x="60" y="160" width="120" height="60" rx="8" fill="#fbe6e6" stroke="#d04444"/>
    <text x="120" y="185" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">控制器</text>
    <text x="120" y="205" text-anchor="middle" font-size="10" fill="#5a6478">PC、IR、CU</text>
    <rect x="250" y="110" width="130" height="90" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="315" y="140" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">存储器</text>
    <text x="315" y="162" text-anchor="middle" font-size="10" fill="#5a6478">主存(程序+数据)</text>
    <text x="315" y="180" text-anchor="middle" font-size="10" fill="#5a6478">MAR、MDR</text>
    <rect x="440" y="60" width="140" height="55" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="510" y="85" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">输入设备</text>
    <text x="510" y="103" text-anchor="middle" font-size="9" fill="#5a6478">键盘、鼠标</text>
    <rect x="440" y="150" width="140" height="55" rx="8" fill="#fdeee2" stroke="#e8783a"/>
    <text x="510" y="175" text-anchor="middle" font-size="12" fill="#cf6428" font-weight="700">输出设备</text>
    <text x="510" y="193" text-anchor="middle" font-size="9" fill="#5a6478">显示器、打印机</text>
    <g stroke="#5a6478" stroke-width="1.8" fill="none">
      <line x1="180" y1="120" x2="248" y2="140"/>
      <line x1="180" y1="190" x2="248" y2="170"/>
      <line x1="380" y1="130" x2="438" y2="90"/>
      <line x1="380" y1="150" x2="438" y2="175"/>
    </g>
    <g stroke="#5a6478" stroke-width="1.2" stroke-dasharray="4 3" fill="none">
      <path d="M140,90 C140,40 510,30 510,58"/>
      <path d="M510,115 C510,245 140,235 120,160"/>
    </g>
    <text x="120" y="70" text-anchor="middle" font-size="10" fill="#5a6478">CPU</text>
    <text x="330" y="245" text-anchor="middle" font-size="10" fill="#8b93a7">数据/指令经总线在五部件间传送；现代结构以存储器为中心，CPU 通过总线访问主存</text>
  </svg>
  <div class="figure-caption">图 1.2.2　冯·诺依曼结构五大部件</div>
</div>

<h3 class="sub">四、"以运算器为中心" vs "以存储器为中心"</h3>
<p>这是考试最爱辨析的一点，理解它要回到历史：</p>
<ul class="fancy">
  <li><strong>早期（冯·诺依曼原始设计）以运算器为中心</strong>：运算器直接与输入输出设备打交道，数据要"流经"运算器才能进存储器。缺点很明显：<strong>运算器成了所有数据流动的必经之路</strong>，既要算数又要当"中转站"，忙不过来——I/O 设备一多，运算器就被 I/O 挤占，计算性能大打折扣。</li>
  <li><strong>现代计算机以存储器为中心</strong>：I/O 设备和 CPU 都<strong>直接与存储器打交道</strong>，运算器只需专心算数。打个比方：早期餐厅里所有食材必须先经过"大厨的手"才能进冰箱（大厨被累死）；现代餐厅采购直接入库（进冰箱），大厨只管炒菜。<strong>I/O 设备与主存之间的数据交换不再经过 CPU 运算器，这也是 DMA 技术的思想源头（见第七章）。</strong></li>
</ul>
<div class="callout warn">
  <span class="callout-title">考试陷阱</span>
  <p>题干若说"冯·诺依曼计算机以存储器为中心"——<strong>错误</strong>。冯·诺依曼<strong>原始</strong>结构是以<strong>运算器</strong>为中心；以存储器为中心是<strong>现代</strong>改进。注意"冯·诺依曼提出时"与"现代计算机"是两个不同的答案。</p>
</div>

<h3 class="sub">五、冯·诺依曼结构的局限性</h3>
<ul class="fancy">
  <li><strong>访存瓶颈（Von Neumann 瓶颈）</strong>：指令和数据共用一条总线、共用同一存储器，CPU 取指令和取数据不能同时进行，存储器带宽成为系统性能的瓶颈。现代计算机用<strong>缓存（Cache）、多级存储、指令/数据分离的哈佛结构</strong>来缓解。</li>
  <li><strong>串行执行</strong>：指令按顺序逐条执行，难以充分并行。现代用流水线、超标量技术弥补（见第五章）。</li>
  <li><strong>集中式控制</strong>：所有操作由中央控制器统一指挥，控制复杂。</li>
</ul>

<div class="callout key">
  <span class="callout-title">核心考点：冯·诺依曼特点</span>
  <p>① <strong>存储程序</strong>（程序和数据都存内存，自动执行）；② <strong>程序与数据同等对待</strong>（都按二进制存放、按地址访问）；③ 五大部件；④ 指令按地址顺序执行；⑤ 以运算器为中心（原始）。常考判断"程序和数据在存储器中无本质区别"——<strong>正确</strong>。</p>
</div>

<h3 class="sub">六、软件系统：系统软件 vs 应用软件</h3>
<p>打个比方：<strong>系统软件是"物业公司"</strong>——管理整栋楼的公共设施（硬件资源），服务所有住户；<strong>应用软件是"住户的装修"</strong>——每户按自己的需求布置。系统软件为应用软件提供运行平台和公共服务。</p>
<table class="cmp">
  <tr><th>类型</th><th>含义</th><th>举例</th></tr>
  <tr><td>系统软件</td><td>管理、维护、控制计算机资源的软件，为应用软件提供支撑，与具体应用无关</td><td>操作系统（OS）、编译器、汇编程序、链接程序、数据库管理系统（DBMS）、诊断程序</td></tr>
  <tr><td>应用软件</td><td>为解决特定问题、面向特定应用而编写的软件</td><td>办公软件（Word）、浏览器、游戏、图像处理、微信</td></tr>
</table>

<div class="callout tip">
  <span class="callout-title">操作系统在软硬件中的位置</span>
  <p>操作系统是<strong>最核心的系统软件</strong>，它直接管理硬件（处理器、内存、设备、文件），并为上层软件提供"系统调用"接口。可以说 OS 是<strong>软硬件之间的桥梁</strong>——这正是"操作系统"这门课（408 另一门）要讲的内容。</p>
</div>

<h3 class="sub">七、翻译程序：编译器、解释器、汇编程序</h3>
<p>高级语言程序要让机器执行，必须翻译成机器语言。翻译程序分三种，考试常辨析：</p>
<table class="cmp">
  <tr><th>翻译程序</th><th>翻译对象</th><th>执行方式</th><th>特点</th></tr>
  <tr><td>编译器（Compiler）</td><td>高级语言 → 汇编语言/机器语言</td><td>先翻译后整体执行（一次翻译，多次执行）</td><td>执行快，适合长期运行的程序，如 GCC</td></tr>
  <tr><td>解释器（Interpreter）</td><td>高级语言 → 机器语言</td><td>边翻译边执行（逐句翻译执行）</td><td>灵活、可交互，但执行慢（每次运行都重新翻译），如早期 BASIC</td></tr>
  <tr><td>汇编程序（Assembler）</td><td>汇编语言 → 机器语言</td><td>汇编语言与机器语言几乎一一对应，翻译简单</td><td>汇编语言比机器语言可读，比高级语言接近硬件</td></tr>
</table>
<div class="callout warn">
  <span class="callout-title">易错辨析</span>
  <p>① <strong>编译 vs 解释</strong>：编译是一次翻译成目标代码后执行（"先译后演"），解释是边译边执行（"边译边演"）。C 语言是编译型，Python/早期 BASIC 常为解释型。<br/>② <strong>汇编程序不是"程序"而是"翻译程序"</strong>——它把汇编语言翻译成机器语言，属于系统软件。<br/>③ 编译器和解释器都属于<strong>系统软件</strong>，不要误归为应用软件。</p>
</div>

<h3 class="sub">八、计算机系统的多层次结构</h3>
<p>从用户到硬件，计算机系统可看作多个层次的虚拟机器，<strong>下层是上层的实现基础</strong>。每一层只"认识"自己的语言，通过翻译/解释与上下层沟通。</p>
<div class="figure">
  <svg viewBox="0 0 560 300" width="560" height="300" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">计算机系统多层次结构（自下而上）</text>
    <g font-size="11">
      <rect x="150" y="30" width="260" height="32" rx="5" fill="#fbe6e6" stroke="#d04444"/>
      <text x="280" y="51" text-anchor="middle" fill="#d04444" font-weight="700">高级语言级（用户）</text>
      <rect x="120" y="66" width="320" height="32" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="280" y="87" text-anchor="middle" fill="#cf6428" font-weight="700">汇编语言级（软件）</text>
      <rect x="90" y="102" width="380" height="32" rx="5" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="280" y="123" text-anchor="middle" fill="#c98a1e" font-weight="700">操作系统级（软件/混合）</text>
      <rect x="60" y="138" width="440" height="32" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="280" y="159" text-anchor="middle" fill="#1d2a6b" font-weight="700">机器语言级（硬件）</text>
      <rect x="30" y="174" width="500" height="32" rx="5" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="280" y="195" text-anchor="middle" fill="#1f9d63" font-weight="700">微程序级（硬件直接实现）</text>
    </g>
    <g stroke="#8b93a7" stroke-width="1.2" fill="none">
      <line x1="20" y1="206" x2="20" y2="222"/><polygon points="20,228 15,218 25,218" fill="#8b93a7"/>
    </g>
    <text x="280" y="255" text-anchor="middle" font-size="10" fill="#8b93a7">上层语言经翻译/解释为下层语言；除机器语言级外，其余各层都是"虚拟机器"</text>
    <text x="280" y="275" text-anchor="middle" font-size="10" fill="#8b93a7">下层到上层：抽象程度递增、越接近用户；实现手段：硬件 / 固件 / 软件</text>
  </svg>
  <div class="figure-caption">图 1.2.3　计算机系统的多层次结构</div>
</div>
<p>从下往上，每一层的"翻译关系"：</p>
<ul class="fancy">
  <li><strong>微程序级</strong>：机器指令被翻译成更底层的微指令（微操作）来执行，这是硬件的直接实现（详见第五章微程序控制器）。</li>
  <li><strong>机器语言级</strong>：由硬件直接执行的指令集合——<strong>唯一真正由硬件执行的层</strong>，其余层都是"虚拟机器"。</li>
  <li><strong>操作系统级</strong>：提供系统调用、进程管理等"软件指令"，由操作系统解释执行，混合了软件和硬件。</li>
  <li><strong>汇编语言级</strong>：汇编指令由汇编程序翻译成机器指令，面向程序员但对机器细节敏感。</li>
  <li><strong>高级语言级</strong>：高级语言语句由编译器/解释器翻译成下层语言，面向用户，屏蔽机器细节。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">易错：软件与硬件的逻辑等价</span>
  <p>软件和硬件在<strong>逻辑功能上等价</strong>——一个功能既可以用硬件实现（速度快）也可以用软件实现（灵活）。但实际系统选择软硬件结合：追求速度用硬件，追求灵活用软件。考研常考"任何操作既可用硬件实现也可用软件实现"——<strong>逻辑上正确</strong>，但物理上受成本/速度权衡制约。</p>
</div>

<div class="callout key">
  <span class="callout-title">本节考点小结</span>
  <p>① 计算机系统 = 硬件 + 软件；② 冯·诺依曼五特点（存储程序、软硬等价、五部件、顺序执行、运算器为中心）；③ 现代以存储器为中心的原因（I/O 不再经过运算器）；④ 系统软件 vs 应用软件；⑤ 编译器/解释器/汇编程序的辨析；⑥ 五层结构自下而上：微程序→机器→OS→汇编→高级。</p>
</div>
      `,
    },

    /* ============== 1.3 计算机性能指标 ============== */
    {
      id: "sec-perf",
      num: "1.3",
      title: "计算机性能指标",
      kicker: "重点计算",
      lead: "机器字长、主频、CPI、MIPS、CPU执行时间是本章核心计算考点。这里的每一个公式、每一次单位换算，都可能在408选择题或大题里出现，务必做到闭卷能推导、能换算。",
      body: `
<h3 class="sub">一、机器字长</h3>
<p><strong>机器字长</strong>指 CPU <strong>一次能处理的二进制数据的位数</strong>，即 <strong>ALU 的宽度</strong>和<strong>通用寄存器的宽度</strong>。它直接决定：</p>
<ul class="fancy">
  <li><strong>运算精度</strong>：字长越长，一次能表示的数越大、越精确（32 位一次处理 32 位二进制，64 位一次 64 位）。</li>
  <li><strong>处理能力</strong>：64 位 CPU 一次能处理的地址空间可达 2⁶⁴，远超 32 位 CPU 的 2³²（约 4GB）——这就是为什么内存要超过 4GB 就必须上 64 位系统。</li>
</ul>
<p>常见字长：8 位、16 位、32 位、64 位。字长越长，精度越高、能力越强，但硬件也更贵。</p>
<div class="callout tip">
  <span class="callout-title">字长相关概念辨析（高频易错）</span>
  <p>① <strong>机器字长</strong>：CPU 一次处理的位数（ALU/寄存器宽度），决定运算精度。<br/>② <strong>存储字长</strong>：一个存储单元存放的位数（由存储器设计决定）。<br/>③ <strong>指令字长</strong>：一条指令的位数（由指令系统设计决定）。<br/>④ <strong>数据通路带宽</strong>：数据总线一次并行传送的位数（见 1.4 节）。<br/>四者<strong>可能相同也可能不同</strong>，考试常设陷阱。例如：32 位 CPU（机器字长 32）完全可以配 64 位数据总线（数据通路带宽 64）。</p>
</div>

<h3 class="sub">二、主频与时钟周期</h3>
<p><strong>时钟周期</strong>是 CPU 最基本的、最小的时间单位（一个"节拍"）。<strong>主频</strong>（时钟频率）是时钟周期的倒数：</p>
<p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">主频 = 1 / 时钟周期　⇔　时钟周期 = 1 / 主频</p>
<p>打个比方：主频就像<strong>人的心跳频率</strong>——心跳越快，单位时间内能完成的动作就越多。2GHz 表示每秒"心跳"20 亿次（20 亿个时钟周期），每个周期 0.5ns。</p>
<div class="callout warn">
  <span class="callout-title">易错：主频高 ≠ 性能一定高</span>
  <p>主频只是"节拍快慢"，真正决定性能的是<strong>指令条数 × 每条指令的周期数 × 时钟周期</strong>三者的乘积。打个比方：心跳快的人（主频高）不一定跑得快——还要看他每一步迈多大（CPI）、要走多远（指令条数）。所以<strong>不同架构的 CPU 不能只比主频</strong>，这就是为什么 3GHz 的 Intel 和 3GHz 的 AMD 性能不同，ARM 手机处理器主频低但能效高。</p>
</div>

<h3 class="sub">三、CPI：每条指令平均时钟周期数</h3>
<p><strong>CPI（Cycles Per Instruction）</strong>是执行<strong>一条指令所需的平均时钟周期数</strong>。注意是"平均"——因为不同指令耗时不同：</p>
<ul class="fancy">
  <li>简单指令（如寄存器加 ADD）可能只要 <strong>1 个时钟周期</strong>。</li>
  <li>复杂指令（如乘法、访存 LOAD、函数调用 CALL）可能需要 <strong>5~20 个时钟周期</strong>（甚至更多）。</li>
</ul>
<p>所以程序的<strong>平均 CPI</strong> 是各类指令 CPI 的<strong>加权平均</strong>（权重 = 该类指令在程序中的占比）：</p>
<p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">平均 CPI = Σ (各类指令 CPIᵢ × 该类指令占比 Pᵢ)</p>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">某程序：加法类占 50%（CPI=1）、访存类占 30%（CPI=3）、乘法类占 20%（CPI=10）。求平均 CPI。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">加权平均：平均 CPI = 0.5×1 + 0.3×3 + 0.2×10 = 0.5 + 0.9 + 2.0 = <strong>3.4</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">含义：平均每执行一条指令需 3.4 个时钟周期。注意<strong>占比用小数</strong>（50% → 0.5），且各占比之和为 1。</div></div>
  <div class="answer">平均 CPI = 3.4。</div>
</div>

<h3 class="sub">四、CPU 执行时间（核心公式）</h3>
<div class="callout key">
  <span class="callout-title">核心公式（必背，三个等价形式）</span>
  <p>设：N = 指令条数，CPI = 平均每条指令时钟周期数，f = 主频（Hz），T_c = 时钟周期（s）。</p>
  <p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">CPU 执行时间 = N × CPI × T_c</p>
  <p style="text-align:center;font-size:15px;color:var(--c-primary-ink);font-weight:600;margin:6px 0;">= N × CPI ÷ f　（因为 T_c = 1/f）</p>
  <p>推导思路：总时钟周期数 = 指令条数 × 平均 CPI（每条指令 N 条、平均每条 CPI 个周期，乘起来就是全部周期数）；每个时钟周期耗时 T_c，故总时间 = 总周期数 × T_c。三变量 N、CPI、f 中任意知道两个关系，就能算第三个——这是本节的"万能钥匙"。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 620 190" width="620" height="190" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">性能指标关系图</text>
    <g font-size="11">
      <rect x="40" y="45" width="130" height="50" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="105" y="65" text-anchor="middle" fill="#1d2a6b" font-weight="700">指令条数 N</text>
      <text x="105" y="83" text-anchor="middle" font-size="9" fill="#5a6478">程序+编译器决定</text>
      <rect x="240" y="45" width="130" height="50" rx="6" fill="#fdeee2" stroke="#e8783a"/>
      <text x="305" y="65" text-anchor="middle" fill="#cf6428" font-weight="700">平均 CPI</text>
      <text x="305" y="83" text-anchor="middle" font-size="9" fill="#5a6478">指令类型加权</text>
      <rect x="445" y="45" width="140" height="50" rx="6" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="515" y="65" text-anchor="middle" fill="#c98a1e" font-weight="700">主频 f = 1/T_c</text>
      <text x="515" y="83" text-anchor="middle" font-size="9" fill="#5a6478">硬件决定</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="170" y1="70" x2="238" y2="70"/><polygon points="238,70 232,66 232,74" fill="#5a6478"/>
      <line x1="370" y1="70" x2="443" y2="70"/><polygon points="443,70 437,66 437,74" fill="#5a6478"/>
    </g>
    <text x="310" y="125" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">CPU执行时间 = N × CPI × T_c = N × CPI / f</text>
    <text x="310" y="152" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">MIPS = f / (CPI × 10⁶) = N / (CPU时间 × 10⁶)</text>
    <text x="310" y="176" text-anchor="middle" font-size="10" fill="#8b93a7">三个量中知道两个的"关系"，即可求第三个；性能优化的核心就是降低 N、CPI 或 T_c</text>
  </svg>
  <div class="figure-caption">图 1.3.1　性能指标关系</div>
</div>

<h3 class="sub">五、MIPS 与 FLOPS</h3>
<table class="cmp">
  <tr><th>指标</th><th>含义</th><th>公式</th><th>适用场景</th></tr>
  <tr><td>MIPS</td><td>每秒执行多少<strong>百万条</strong>指令</td><td>MIPS = 主频 / (CPI × 10⁶) = 指令条数 / (执行时间 × 10⁶)</td><td>通用程序速度</td></tr>
  <tr><td>FLOPS</td><td>每秒执行多少次<strong>浮点运算</strong></td><td>由浮点运算部件吞吐率决定</td><td>科学计算、超算排名（Top500）</td></tr>
</table>
<p><strong>MIPS 公式的推导</strong>（弄懂它就不会忘）：</p>
<div class="solution">
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒能执行的总指令条数 = 每秒时钟周期数 ÷ 每条指令周期数 = <strong>f / CPI</strong>（条/秒）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">MIPS 是"百万条每秒"，所以再除以 10⁶：MIPS = f / (CPI × 10⁶)。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">等价形式：MIPS = N / (执行时间 × 10⁶)。例：主频 1GHz=10⁹，CPI=2，则 MIPS = 10⁹/(2×10⁶) = 500。</div></div>
  <div class="answer">记住口诀："每秒条数 = 主频÷CPI，再除百万得 MIPS"。</div>
</div>
<div class="callout warn">
  <span class="callout-title">易错：MIPS 的三大局限</span>
  <p>① MIPS 只反映<strong>指令执行速度</strong>，与指令的"含金量"无关——不同机器一条指令做的事不一样，MIPS 高的机器不一定更快（跨机器比较无意义）。<br/>② MIPS 不反映<strong>浮点运算能力</strong>，科学计算要用 FLOPS。<br/>③ MIPS 是"平均每秒条数"，不能反映程序中的最坏情况或实时性。</p>
</div>

<h3 class="sub">六、基准程序与等效指令速度</h3>
<ul class="fancy">
  <li><strong>基准程序（Benchmark）</strong>：为比较不同计算机性能而专门设计的标准测试程序集合。它比单个 MIPS 指标更接近真实应用（因为真实程序里指令类型千差万别）。代表作：SPEC 测试集。</li>
  <li><strong>等效指令速度（吉普森混合法 Gibson）</strong>：按各类指令在<strong>典型程序中的出现频率（混合比例）</strong>加权计算出"平均每条指令执行时间"，再取倒数得到等效 MIPS。本质就是加权平均思想的工程化应用。</li>
</ul>
<p>等效执行时间 = Σ (各类指令执行时间 × 占比)，等效 MIPS = 1 / 等效执行时间（单位换算成百万分之一秒）。</p>

<h3 class="sub">七、Amdahl 定律：加速比的秘密</h3>
<p>优化一个系统时，整体性能能提升多少？Amdahl 定律给出答案：<strong>加速比取决于可改进部分的比例和它被改进的程度</strong>。</p>
<div class="callout key">
  <span class="callout-title">Amdahl 定律公式（必背）</span>
  <p>设某部分在原系统中耗时占比为 <strong>F</strong>（可改进比例，0≤F≤1），该部分改进后的加速倍数为 <strong>S</strong>，则整体加速比：</p>
  <p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">加速比 = 1 / [ (1 − F) + F / S ]</p>
  <p>直觉：<strong>不可改进的部分 (1−F) 永远存在</strong>，它构成了加速的"天花板"。即使 S→∞（可改进部分被改到零时间），整体加速比最多 = 1/(1−F)。所以——优化的第一原则是<strong>优先优化耗时占比大的部分（大 F）</strong>。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某程序的浮点运算占运行时间的 60%（F=0.6），若把浮点运算速度提高 4 倍（S=4），整体加速比是多少？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">代入公式：加速比 = 1 / [(1−0.6) + 0.6/4] = 1 / [0.4 + 0.15] = 1 / 0.55 ≈ <strong>1.82</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">直观理解：原来 100 单位时间中，60 用于浮点、40 用于其他。浮点快 4 倍后浮点只用 15，总时间 = 40 + 15 = 55，加速比 = 100/55 ≈ 1.82。</div></div>
  <div class="answer">整体加速比约 1.82 倍（远小于 4 倍，因为不可改进的 40% 拖了后腿）。</div>
</div>
<div class="callout warn">
  <span class="callout-title">考试陷阱</span>
  <p>① 常把"可改进比例"说成"占用时间的百分比"，要<strong>先除以总时间得 F</strong>再代入。<br/>② "提高 4 倍"的 S=4 是"变成原来的 4 倍快"（时间变为 1/4），不是"节省 4 倍时间"。<br/>③ 若题目给的是"时间缩短百分比"，需先换算出 S 和 F。</p>
</div>

<h3 class="sub">八、其他指标</h3>
<table class="cmp">
  <tr><th>指标</th><th>含义</th><th>说明</th></tr>
  <tr><td>主存容量</td><td>主存可存放的二进制信息量</td><td>主存容量 = 存储单元数 × 存储字长（如 2³⁰ × 32 位 = 4GB）</td></tr>
  <tr><td>吞吐量</td><td>单位时间内系统处理的信息量</td><td>反映系统整体处理能力</td></tr>
  <tr><td>响应时间</td><td>从提交任务到得到结果的时间</td><td>含等待、排队、处理全过程</td></tr>
  <tr><td>CPU 时间</td><td>CPU 真正用于程序执行的时间</td><td>不含等待 I/O、其他进程的时间</td></tr>
</table>

<h3 class="sub">九、典型例题（必练）</h3>
<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">某 CPU 主频 2GHz，某程序含指令 10⁶ 条，平均 CPI=2。求 CPU 执行时间。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">方法一（用时钟周期）：时钟周期 T_c = 1/f = 1/(2×10⁹) = 0.5ns；总周期数 = N×CPI = 10⁶×2 = 2×10⁶；时间 = 2×10⁶ × 0.5ns = <strong>1ms</strong>。<br/>方法二（直接套公式）：时间 = N×CPI/f = 10⁶×2/(2×10⁹) s = 10⁻³ s = <strong>1ms</strong>。两种方法答案一致，考试任选。</div></div>
  <div class="answer">CPU 执行时间 = 1ms。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">某程序共 2×10⁵ 条指令：加法占 60%（CPI=1）、乘法占 20%（CPI=5）、其余占 20%（CPI=2）。主频 1GHz。求平均 CPI、CPU 执行时间、MIPS。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">平均 CPI = 0.6×1 + 0.2×5 + 0.2×2 = 0.6 + 1.0 + 0.4 = <strong>2.0</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">CPU 执行时间 = N×CPI/f = 2×10⁵×2 / 10⁹ = 4×10⁵/10⁹ s = 4×10⁻⁴ s = <strong>0.4ms</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">MIPS = f/(CPI×10⁶) = 10⁹/(2×10⁶) = <strong>500</strong>。</div></div>
  <div class="answer">平均 CPI=2.0，CPU 执行时间=0.4ms，MIPS=500。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">某 CPU 主频 800MHz，执行一个程序用时 2ms，共执行 4×10⁵ 条指令。求平均 CPI 和 MIPS。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">总时钟周期数 = 执行时间 × 主频 = 2×10⁻³ × 800×10⁶ = 1.6×10⁶ 个周期。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">平均 CPI = 总周期数 / 指令条数 = 1.6×10⁶ / 4×10⁵ = <strong>4</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">MIPS = 指令条数/(执行时间×10⁶) = 4×10⁵/(2×10⁻³×10⁶) = 4×10⁵/2000 = <strong>200</strong>。或 MIPS = f/(CPI×10⁶) = 800×10⁶/(4×10⁶) = 200 ✓</div></div>
  <div class="answer">平均 CPI=4，MIPS=200。（两种 MIPS 算法结果一致，用于互相验证）</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题4</div><div class="step-body">某程序含 10⁷ 条指令，其中 LOAD/STORE 占 40%（CPI=5），其余占 60%（CPI=1.5）。目标是在 0.1s 内跑完，问主频至少多少 GHz？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">平均 CPI = 0.4×5 + 0.6×1.5 = 2.0 + 0.9 = <strong>2.9</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">由 CPU时间 = N×CPI/f 得 f = N×CPI/时间 = 10⁷×2.9 / 0.1 = 2.9×10⁸ Hz = <strong>0.29GHz</strong>。</div></div>
  <div class="answer">主频至少 0.29GHz（即 290MHz 即可达标）。注意 10⁷×2.9 = 2.9×10⁷ 个周期，除以 0.1s 得 2.9×10⁸ Hz。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题5</div><div class="step-body">某机原执行时间 100s，其中 80s 花在浮点运算上。若浮点运算部件提速到 5 倍，整体加速比是多少？若想让整体加速比达到 4，浮点部分需提速多少倍？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">第一问：F = 80/100 = 0.8，S = 5。加速比 = 1/[(1−0.8)+0.8/5] = 1/(0.2+0.16) = 1/0.36 ≈ <strong>2.78</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">第二问：目标加速比 4 = 1/[(1−0.8)+0.8/S]，解得 0.2 + 0.8/S = 0.25，0.8/S = 0.05，S = 16。即浮点部分需提速 <strong>16 倍</strong>。</div></div>
  <div class="answer">第一问加速比≈2.78；第二问需提速 16 倍。可见 F 固定时，想突破 (1−F) 的天花板代价极大——这也解释了为什么 Amdahl 定律强调"先优化大比例部分"。</div>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示（必记）</span>
  <p>① 单位换算：1GHz=10⁹Hz，1MHz=10⁶Hz；1s=10³ms=10⁶µs=10⁹ns。<br/>② 核心公式链：T_c=1/f；总周期数=N×CPI；CPU时间=N×CPI×T_c=N×CPI/f；MIPS=f/(CPI×10⁶)。<br/>③ 加权 CPI 用"占比×CPI"求和，占比用小数且和为 1。<br/>④ Amdahl 定律：加速比=1/[(1−F)+F/S]，F 是可改进部分占比。<br/>⑤ 遇到"提速几倍"要理解成"时间变为 1/S"。<br/>⑥ 考试常把主频、CPI、指令条数三变量互换出题，本质都是公式变形——先列出已知量，再选公式，不要跳步。</p>
</div>
      `,
    },

    /* ============== 1.4 硬件主要技术指标 ============== */
    {
      id: "sec-hw-spec",
      num: "1.4",
      title: "计算机硬件的主要技术指标",
      kicker: "补充",
      lead: "数据通路带宽、数据传输率、可靠性指标等衡量机器性能的不同侧面。这一节概念多、计算少，但“带宽”是第六章总线的基础，可靠性指标也偶有选择题。",
      body: `
<h3 class="sub">一、数据通路带宽</h3>
<p><strong>数据通路带宽</strong>指<strong>数据总线一次能并行传送的位数</strong>。它决定 CPU 与主存、外设之间<strong>一次数据交换的字节数</strong>：</p>
<ul class="fancy">
  <li>32 位数据总线：一次并行传 32 位 = 4 字节。</li>
  <li>64 位数据总线：一次并行传 64 位 = 8 字节。</li>
</ul>
<p>打个比方：数据总线像"走廊宽度"，带宽越宽，一次能并排搬运的"货物"越多。走廊越宽（数据线越多），每次能同时传的位越多。</p>
<div class="callout warn">
  <span class="callout-title">易错：数据通路带宽 ≠ 机器字长</span>
  <p><strong>机器字长</strong>是 CPU <strong>内部</strong>一次处理的位数（ALU/寄存器宽度）；<strong>数据通路带宽</strong>是 CPU 与外部（主存）之间数据总线一次传送的位数。<strong>两者可以不同</strong>：例如 32 位 CPU 配 64 位数据总线（一次能取回 8 字节数据供内部两次处理），或 64 位 CPU 配 32 位数据总线（受外部带宽限制）。考试常设"32 位 CPU 的数据总线一定是 32 位吗"——<strong>不一定</strong>。</p>
</div>

<h3 class="sub">二、数据传输率（总线带宽）</h3>
<p><strong>数据传输率</strong>（又称<strong>总线带宽</strong>）指<strong>单位时间内总线上传送的数据量</strong>。它是"走廊宽度 × 每秒搬几次"：</p>
<p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">总线带宽 = 数据通路宽度 × 总线时钟频率</p>
<div class="callout key">
  <span class="callout-title">带宽计算三步法（必会）</span>
  <p>① 先把数据通路宽度换算成<strong>字节</strong>：32 位 → 4B，64 位 → 8B。<br/>② 乘上每秒传送次数（一般就是总线频率，注意题目可能说"每个时钟周期传送一次"或"每两个周期一次"）。<br/>③ 单位统一：频率 66MHz → 66×10⁶ 次/秒，带宽 = 4B × 66×10⁶/s = <strong>264 MB/s</strong>。<br/>若每个时钟周期传送 2 次（DDR 双沿采样），则再 ×2。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某总线数据线 64 根，时钟频率 100MHz，每个时钟周期传送一次数据。求总线带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">数据通路宽度 = 64 位 = 64/8 = <strong>8 字节</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每秒传送次数 = 100×10⁶ 次。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">带宽 = 8B × 100×10⁶ = 8×10⁸ B/s = <strong>800 MB/s</strong>（约 0.8 GB/s）。</div></div>
  <div class="answer">总线带宽 = 800MB/s。</div>
</div>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某总线宽度 32 位，工作频率 133MHz，采用 DDR 技术（每个时钟周期传送 2 次数据）。求总线带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">宽度 = 32 位 = 4 字节。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每秒传送次数 = 133×10⁶ × 2 = 266×10⁶ 次（DDR 双沿采样翻倍）。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">带宽 = 4B × 266×10⁶ = 1064×10⁶ B/s ≈ <strong>1.06 GB/s</strong>。</div></div>
  <div class="answer">带宽约 1.06GB/s。注意 DDR（双倍数据率）让频率"等效翻倍"，是常见陷阱。</div>
</div>

<h3 class="sub">三、可靠性指标</h3>
<p>可靠性衡量系统"不出故障"的能力，考研偶有概念题：</p>
<table class="cmp">
  <tr><th>指标</th><th>含义</th><th>公式/单位</th></tr>
  <tr><td>MTBF（平均无故障时间）</td><td>系统两次故障之间的平均正常运行时间，反映<strong>可靠性</strong></td><td>单位：小时（h）</td></tr>
  <tr><td>MTTR（平均修复时间）</td><td>系统发生故障后平均修复所需时间，反映<strong>可维护性</strong></td><td>单位：小时（h）</td></tr>
  <tr><td>可用性</td><td>系统处于可正常工作状态的时间比例</td><td>可用性 = MTBF / (MTBF + MTTR)</td></tr>
</table>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">某系统 MTBF = 4900 小时，MTTR = 100 小时，求可用性。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">可用性 = MTBF/(MTBF+MTTR) = 4900/(4900+100) = 4900/5000 = <strong>98%</strong>。</div></div>
  <div class="answer">可用性 98%，即平均每年约 7 天处于故障/修复状态。可维护性（MTTR 短）和可靠性（MTBF 长）共同决定可用性。</div>
</div>
<div class="callout warn">
  <span class="callout-title">易错：MTBF 与 MTTR 的归属</span>
  <p><strong>MTBF 对应可靠性</strong>（多久坏一次），<strong>MTTR 对应可维护性</strong>（坏了多久修好），<strong>可用性 = MTBF/(MTBF+MTTR)</strong> 综合两者。选择题若说"MTTR 反映可靠性"——<strong>错误</strong>，MTTR 反映的是可维护性。</p>
</div>

<h3 class="sub">四、其他指标汇总</h3>
<table class="cmp">
  <tr><th>指标</th><th>含义</th></tr>
  <tr><td>主存容量</td><td>主存可存储的字节数或字数（如 4GB），= 存储单元数 × 存储字长</td></tr>
  <tr><td>吞吐量</td><td>单位时间内系统处理的信息量（衡量整体处理能力）</td></tr>
  <tr><td>响应时间</td><td>从请求发出到结果返回的时间（含等待）</td></tr>
  <tr><td>时钟周期</td><td>CPU 的最小时间单位，= 1/主频</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">本节与后续章节的衔接</span>
  <p>总线带宽是第六章"总线"的核心计算；MTBF/MTTR 与操作系统"可靠性"相关；数据通路带宽与第五章"数据通路"呼应。本节先把概念建立起来，后续章节会反复用到。</p>
</div>
      `,
    },

    /* ============== 1.5 计算机的工作过程 ============== */
    {
      id: "sec-workflow",
      num: "1.5",
      title: "计算机的工作过程",
      kicker: "承上启下",
      lead: "一个 .c 文件如何变成屏幕上跳动的程序？从源程序到执行要经过哪些翻译步骤？CPU 又是如何逐条执行指令的？这一节把“程序的旅程”讲清楚，为第五、六章铺路。",
      body: `
<h3 class="sub">一、从源程序到可执行文件：程序的"变身之旅"</h3>
<p>高级语言程序（如 C 语言）必须翻译成机器能识别的机器语言，才能被执行。整个过程像<strong>把一份中文菜谱逐步翻译成厨师能直接照做的"动作清单"</strong>：</p>
<ol class="fancy">
  <li><strong>预处理</strong>：处理宏、头文件包含、条件编译（#include、#define 等），生成"展开后"的源文件（.i）。输入是 .c，输出是 .i。</li>
  <li><strong>编译</strong>：编译器把高级语言整个翻译成<strong>汇编语言程序</strong>（.s）。这是最关键的一步，完成词法/语法/语义分析、优化、生成汇编代码。</li>
  <li><strong>汇编</strong>：汇编器把汇编语言翻译成<strong>机器语言目标文件</strong>（.o，可重定位的机器码）。汇编语言与机器语言基本一一对应，翻译相对机械。</li>
  <li><strong>链接</strong>：链接器把多个目标文件（.o）与库文件链接，解决符号引用（比如你的 main 调用 printf，需要把 printf 的实现连进来），生成<strong>可执行文件</strong>。</li>
  <li><strong>加载（装入）</strong>：操作系统把可执行文件<strong>装入主存</strong>（此时程序变成"进程"），PC 指向程序入口地址，CPU 开始执行。</li>
</ol>

<div class="figure">
  <svg viewBox="0 0 620 230" width="620" height="230" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">从源程序到可执行文件的完整转换流程</text>
    <g font-size="10">
      <rect x="10" y="40" width="105" height="52" rx="6" fill="#fbe6e6" stroke="#d04444"/>
      <text x="62" y="60" text-anchor="middle" fill="#d04444" font-weight="700">源程序 .c</text>
      <text x="62" y="76" text-anchor="middle" fill="#5a6478">预处理(宏展开)</text>
      <rect x="135" y="40" width="105" height="52" rx="6" fill="#fdeee2" stroke="#e8783a"/>
      <text x="187" y="60" text-anchor="middle" fill="#cf6428" font-weight="700">.i 展开源</text>
      <text x="187" y="76" text-anchor="middle" fill="#5a6478">编译(编译器)</text>
      <rect x="260" y="40" width="105" height="52" rx="6" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="312" y="60" text-anchor="middle" fill="#c98a1e" font-weight="700">汇编 .s</text>
      <text x="312" y="76" text-anchor="middle" fill="#5a6478">汇编器</text>
      <rect x="385" y="40" width="105" height="52" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="437" y="60" text-anchor="middle" fill="#1d2a6b" font-weight="700">目标 .o</text>
      <text x="437" y="76" text-anchor="middle" fill="#5a6478">链接器(链接库)</text>
      <rect x="510" y="40" width="100" height="52" rx="6" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="560" y="60" text-anchor="middle" fill="#1f9d63" font-weight="700">可执行文件</text>
      <text x="560" y="76" text-anchor="middle" fill="#5a6478">装载器(加载)</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="115" y1="66" x2="133" y2="66"/><polygon points="133,66 127,62 127,70" fill="#5a6478"/>
      <line x1="240" y1="66" x2="258" y2="66"/><polygon points="258,66 252,62 252,70" fill="#5a6478"/>
      <line x1="365" y1="66" x2="383" y2="66"/><polygon points="383,66 377,62 377,70" fill="#5a6478"/>
      <line x1="490" y1="66" x2="508" y2="66"/><polygon points="508,66 502,62 502,70" fill="#5a6478"/>
    </g>
    <rect x="80" y="120" width="460" height="60" rx="8" fill="#f8f9fc" stroke="#8b93a7"/>
    <text x="310" y="143" text-anchor="middle" font-size="12" fill="#1f2430" font-weight="700">操作系统把可执行文件装入主存（加载/装入）</text>
    <text x="310" y="163" text-anchor="middle" font-size="10" fill="#5a6478">程序 → 进程；PC ← 程序入口地址；CPU 开始逐条取指-译码-执行</text>
    <text x="310" y="205" text-anchor="middle" font-size="10" fill="#8b93a7">预处理→编译→汇编→链接：这四个步骤可合称"翻译阶段"；加载后才真正进入"执行阶段"</text>
  </svg>
  <div class="figure-caption">图 1.5.1　从源程序到执行的完整流程</div>
</div>

<h3 class="sub">二、链接：静态链接 vs 动态链接</h3>
<p>链接是把多个目标文件"粘"成可执行文件、解决符号引用的过程，有两种方式：</p>
<table class="cmp">
  <tr><th>方式</th><th>做法</th><th>优点</th><th>缺点</th></tr>
  <tr><td>静态链接</td><td>在<strong>链接时</strong>把库代码<strong>复制进</strong>可执行文件</td><td>运行时不依赖库文件，可独立运行</td><td>文件大、浪费磁盘/内存（每个程序都带一份 printf）</td></tr>
  <tr><td>动态链接</td><td>可执行文件中只记录<strong>引用</strong>，运行时由操作系统<strong>按需加载</strong>共享库</td><td>文件小、多个程序共享一份库（省内存）</td><td>运行依赖库文件存在，首次加载略慢</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">日常联想</span>
  <p>静态链接像"出门自带工具箱"（工具都带着，重但可靠）；动态链接像"用小区公共工具房"（轻便、大家共享，但工具房得开着）。Windows 的 .dll、Linux 的 .so 都是<strong>动态链接库</strong>。</p>
</div>

<h3 class="sub">三、解释 vs 编译（回顾）</h3>
<div class="callout key">
  <span class="callout-title">编译与解释的本质区别</span>
  <p><strong>编译（Compile）</strong>：先把整个源程序翻译成目标代码（机器语言），之后执行目标代码。翻译一次、执行多次，执行快。<strong>解释（Interpret）</strong>：不生成目标代码，<strong>边翻译边执行</strong>，每次运行都要重新翻译，执行慢但灵活。早期 BASIC、Shell 脚本多为解释型；C、C++ 是编译型。JAVA 是先编译成字节码（.class），再在运行时由 JVM 解释/即时编译执行——属于"编译+解释"混合。</p>
</div>

<h3 class="sub">四、指令执行过程：CPU 的"取指-译码-执行"循环</h3>
<p>程序装入主存后，CPU 就开始了一个永不停歇的循环——<strong>取指 → 译码 → 执行</strong>，直到遇到停机指令。这就像厨师按菜谱一道菜一道菜做：<strong>看菜谱（取指）→ 理解做法（译码）→ 动手做（执行）</strong>。</p>
<ol class="fancy">
  <li><strong>取指（Fetch）</strong>：按<strong>PC（程序计数器）</strong>指示的地址，从主存取出指令，送入 <strong>IR（指令寄存器）</strong>，随后 <strong>PC 自动加 1</strong>（加一个指令字长），指向下一条指令。</li>
  <li><strong>译码（Decode）</strong>：控制器分析 IR 中的<strong>操作码</strong>，确定要执行什么操作、操作数从哪里来（哪个寄存器/内存地址）、结果送到哪。</li>
  <li><strong>执行（Execute）</strong>：控制各部件完成运算、传送或跳转；若需要操作数在内存，还要<strong>访存取数</strong>；结果写回寄存器或内存。</li>
  <li>回到第 1 步，直到执行到<strong>停机指令</strong>（程序结束）。</li>
</ol>

<div class="figure">
  <svg viewBox="0 0 480 240" width="480" height="240" xmlns="http://www.w3.org/2000/svg">
    <text x="240" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">指令执行的基本流程</text>
    <g font-size="12">
      <circle cx="240" cy="58" r="26" fill="#fbe6e6" stroke="#d04444"/>
      <text x="240" y="56" text-anchor="middle" fill="#d04444" font-weight="700">开始</text>
      <text x="240" y="71" text-anchor="middle" font-size="9" fill="#d04444">程序装入</text>
      <line x1="240" y1="84" x2="240" y2="110" stroke="#5a6478" stroke-width="1.5"/>
      <polygon points="240,110 235,102 245,102" fill="#5a6478"/>
      <rect x="135" y="110" width="210" height="38" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="240" y="126" text-anchor="middle" fill="#1d2a6b" font-weight="700">取指：PC→主存→IR，PC+1</text>
      <text x="240" y="141" text-anchor="middle" font-size="9" fill="#5a6478">从主存取指令，PC 自动指向下一条</text>
      <line x1="240" y1="148" x2="240" y2="174" stroke="#5a6478" stroke-width="1.5"/>
      <polygon points="240,174 235,166 245,166" fill="#5a6478"/>
      <rect x="135" y="174" width="210" height="38" rx="8" fill="#fdeee2" stroke="#e8783a"/>
      <text x="240" y="190" text-anchor="middle" fill="#cf6428" font-weight="700">译码+执行（含访存）</text>
      <text x="240" y="205" text-anchor="middle" font-size="9" fill="#5a6478">分析操作码，完成运算/传送/跳转</text>
    </g>
    <line x1="345" y1="193" x2="410" y2="193" stroke="#5a6478" stroke-width="1.5"/>
    <text x="430" y="170" font-size="10" fill="#8b93a7">停机?</text>
    <line x1="430" y1="175" x2="430" y2="145" stroke="#8b93a7" stroke-width="1.2" stroke-dasharray="3 3"/>
    <polygon points="430,143 425,151 435,151" fill="#8b93a7"/>
    <text x="415" y="130" font-size="10" fill="#8b93a7">否→循环</text>
  </svg>
  <div class="figure-caption">图 1.5.2　指令执行基本流程</div>
</div>

<h3 class="sub">五、用一个具体例子走一遍数据流</h3>
<p>设内存中有一条加法指令 <code class="inline">ADD R1, R2</code>（表示把 R1 和 R2 的内容相加，结果存入 R1），存放在地址 100。让我们从头到尾走一遍：</p>
<div class="solution">
  <div class="step"><div class="step-num">1</div><div class="step-body"><strong>取指</strong>：PC 当前 = 100。把 100 送 <strong>MAR</strong>（地址寄存器）→ 主存按地址 100 读出指令 <code class="inline">ADD R1,R2</code> → 经 <strong>MDR</strong>（数据寄存器）→ 送入 <strong>IR</strong>。同时 <strong>PC+1 → PC = 101</strong>（已准备好取下一条）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body"><strong>译码</strong>：控制器读 IR 中的操作码"ADD"，明白这是加法；读地址码字段，知道操作数在寄存器 R1 和 R2 中（<strong>寄存器寻址，无需访存</strong>）。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body"><strong>执行</strong>：控制信号把 R1、R2 的内容送入 <strong>ALU</strong>，ALU 执行加法，结果经总线写回 <strong>R1</strong>。本条指令结束。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">回到取指：按 PC=101 取下一条指令……如此循环，直到取到"停机指令"。若某条指令要访存（如 <code class="inline">LOAD R1, [200]</code>），执行阶段就要先按地址 200 访存取数，再送 ALU/寄存器。</div></div>
  <div class="answer">全过程：PC→MAR→主存→MDR→IR（取指），译码分析，ALU 运算写回（执行），PC 已指向下一条。这就是第五章"指令周期"的雏形。</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：PC 到底加多少？</span>
  <p>取指后 <strong>PC 加 1</strong>，这个"1"表示<strong>一条指令的长度</strong>（一个指令字长），不是字面意义的 1。若按字节编址且指令占 4 字节，则 PC 实际 <strong>+4</strong>；若指令占 2 字节则 +2。第五章会详细展开，这里先建立"PC 指向下一条指令"的直觉。</p>
</div>

<h3 class="sub">六、本节与全书的关系：全局坐标</h3>
<div class="callout key">
  <span class="callout-title">第一章是全书的"地图"</span>
  <p>① "存储程序"思想 → 第三章存储系统（程序和数据都存内存）；<br/>② 五大部件 → 第五章 CPU（运算器+控制器）、第六章总线（部件间通信）、第七章 I/O（输入输出设备）；<br/>③ 指令执行过程（取指-译码-执行）→ 第五章指令周期与流水线；<br/>④ 性能指标（CPI、MIPS、带宽、Amdahl）→ 贯穿后续各章的计算题；<br/>⑤ 编译/汇编/链接/加载 → 操作系统课程中的"进程与程序"。<br/><strong>先把本章框架建立好，后续章节学习就有了全局坐标，遇到细节能迅速定位"这在整机中扮演什么角色"。</strong></p>
</div>

<div class="callout exam">
  <span class="callout-title">本章总结</span>
  <p>第一章虽然内容"概念化"，但它是 408 计组的<strong>总纲</strong>：① 划代与摩尔定律（1.1 记忆题）；② 冯·诺依曼结构与层次结构（1.2 辨析题大户）；③ 性能指标计算（1.3 必考计算，重点！）；④ 硬件指标与带宽（1.4 概念+小计算）；⑤ 程序执行过程（1.5 流程理解）。把 1.3 的计算题练熟、1.2 的辨析弄懂，这一章就能稳定拿分。</p>
</div>
      `,
    },

  ],
}, { quiz: {
  questions: [
    /* ---- 1.1 发展历程 ---- */
    {
      type: "choice", sec: "sec-history",
      q: "计算机四代划分的主要标志是？",
      options: ["软件", "电子器件", "体积", "主频"],
      answer: 1,
      explain: "计算机四代划分以电子器件为标志：电子管→晶体管→中小规模集成电路→大规模/超大规模集成电路。软件、体积、主频都不是划分标志。"
    },
    {
      type: "choice", sec: "sec-history",
      q: "世界第一台电子数字计算机 ENIAC 诞生于？它属于哪一代？",
      options: ["1946 年，第一代（电子管）", "1958 年，第二代", "1965 年，第三代", "1972 年，第四代"],
      answer: 0,
      explain: "ENIAC 于 1946 年诞生，采用电子管，属第一代计算机。它最初用于弹道计算等科学计算。"
    },
    {
      type: "tf", sec: "sec-history",
      q: "摩尔定律是物理定律，描述了集成电路技术的发展规律。",
      answer: 1,
      explain: "错误。摩尔定律是经验观察/预测，不是物理定律。它指出集成电路上可容纳的晶体管数约每 18~24 个月翻一倍。近年受物理极限影响增速放缓。"
    },
    {
      type: "choice", sec: "sec-history",
      q: "摩尔定律的内容是：当价格不变时，集成电路上可容纳的晶体管数目约每隔多久增加一倍？",
      options: ["6 个月", "18~24 个月", "5 年", "10 年"],
      answer: 1,
      explain: "摩尔定律：集成电路上可容纳的晶体管数目约每隔 18~24 个月增加一倍，性能也随之提升。这是经验规律。"
    },

    /* ---- 1.2 层次结构 ---- */
    {
      type: "choice", sec: "sec-hierarchy",
      q: "冯·诺依曼计算机的五大部件不包括？",
      options: ["运算器", "控制器", "存储器", "电源"],
      answer: 3,
      explain: "冯·诺依曼五大部件：运算器、控制器、存储器、输入设备、输出设备。电源不是五大部件之一。"
    },
    {
      type: "choice", sec: "sec-hierarchy",
      q: "冯·诺依曼计算机的核心思想是？",
      options: ["并行计算", "存储程序", "虚拟存储", "分布式处理"],
      answer: 1,
      explain: "冯·诺依曼思想的核心是\"存储程序\"：把程序和数据以二进制形式预先存放在存储器中，计算机自动逐条执行（存储程序、程序控制）。"
    },
    {
      type: "choice", sec: "sec-hierarchy",
      q: "下列关于冯·诺依曼结构的说法，错误的是？",
      options: [
        "程序和数据都以二进制形式存放在存储器中",
        "指令在存储器中按地址顺序存放",
        "程序和数据在存储器中形式上没有区别，同等对待",
        "以存储器为中心，CPU 直接访问存储器"
      ],
      answer: 3,
      explain: "早期冯·诺依曼结构以运算器为中心；现代计算机才改为以存储器为中心。A、B、C 都是冯·诺依曼特点。题干问错误的是，选 D。"
    },
    {
      type: "choice", sec: "sec-hierarchy",
      q: "下列软件中，属于系统软件的是？",
      options: ["办公软件", "浏览器", "操作系统", "游戏"],
      answer: 2,
      explain: "系统软件包括操作系统、编译器、汇编程序、数据库管理系统、诊断程序等；办公软件、浏览器、游戏属于应用软件。"
    },
    {
      type: "choice", sec: "sec-hierarchy",
      q: "计算机系统的多层次结构中，由微指令解释执行、最接近硬件的层次是？",
      options: ["高级语言级", "汇编语言级", "机器语言级", "微程序级"],
      answer: 3,
      explain: "从下到上：微程序级（硬件直接实现）→机器语言级→操作系统级→汇编语言级→高级语言级。微程序级最接近硬件，由微指令解释机器指令。"
    },
    {
      type: "tf", sec: "sec-hierarchy",
      q: "软件和硬件在逻辑功能上是等价的，任何功能既可用硬件实现也可用软件实现。",
      answer: 0,
      explain: "正确。软件和硬件在逻辑功能上等价，一个功能既可以用硬件（速度快）也可以用软件（灵活）实现。但实际设计要在速度、成本、灵活性之间权衡。"
    },

    /* ---- 1.3 性能指标 ---- */
    {
      type: "choice", sec: "sec-perf",
      q: "机器字长指的是？",
      options: [
        "一条指令的长度",
        "CPU 一次能处理的二进制数据的位数",
        "一个存储单元存放的位数",
        "数据总线的宽度"
      ],
      answer: 1,
      explain: "机器字长是 CPU 一次能处理的二进制数据位数（ALU/寄存器宽度）。指令字长是一条指令的长度，存储字长是一个存储单元的位数，数据通路宽度是总线位数，三者不同。"
    },
    {
      type: "choice", sec: "sec-perf",
      q: "某 CPU 主频为 2GHz，则其时钟周期为？",
      options: ["0.5ns", "2ns", "0.5µs", "2µs"],
      answer: 0,
      explain: "时钟周期 = 1/主频 = 1/(2×10⁹) s = 0.5×10⁻⁹ s = 0.5ns。注意单位换算：1GHz=10⁹Hz。"
    },
    {
      type: "choice", sec: "sec-perf",
      q: "某程序含 10⁶ 条指令，平均 CPI=4，主频 1GHz。CPU 执行时间为？",
      options: ["1ms", "2ms", "4ms", "40ms"],
      answer: 2,
      explain: "CPU 执行时间 = 指令条数 × CPI / 主频 = 10⁶ × 4 / 10⁹ = 4×10⁻³ s = 4ms。也可算总周期数 4×10⁶，乘以时钟周期 1ns = 4ms。"
    },
    {
      type: "choice", sec: "sec-perf",
      q: "某 CPU 主频 500MHz，平均 CPI=2，则其 MIPS 为？",
      options: ["100", "250", "500", "1000"],
      answer: 1,
      explain: "MIPS = 主频 / (CPI × 10⁶) = 500×10⁶ / (2×10⁶) = 250。即每秒执行 250 百万条指令。"
    },
    {
      type: "choice", sec: "sec-perf",
      q: "某程序指令中，加法类占 50%（CPI=1）、乘法类占 30%（CPI=3）、其他占 20%（CPI=2）。该程序的平均 CPI 为？",
      options: ["1.5", "1.8", "2.0", "2.2"],
      answer: 1,
      explain: "平均 CPI = Σ(占比×CPI) = 0.5×1 + 0.3×3 + 0.2×2 = 0.5 + 0.9 + 0.4 = 1.8。注意用占比（小数）加权。"
    },
    {
      type: "tf", sec: "sec-perf",
      q: "MIPS 指标可以跨不同指令系统的机器直接比较性能。",
      answer: 1,
      explain: "错误。不同机器的指令功能不同（一条指令完成的工作量不同），且 MIPS 不反映浮点运算能力，因此不能跨机器直接比较。科学计算更常用 FLOPS。"
    },
    {
      type: "choice", sec: "sec-perf",
      q: "CPU 执行时间的正确表达式是？",
      options: [
        "指令条数 × CPI × 时钟周期",
        "指令条数 × 主频 × CPI",
        "指令条数 / (CPI × 时钟周期)",
        "CPI / (指令条数 × 时钟周期)"
      ],
      answer: 0,
      explain: "CPU 执行时间 = 指令条数 × CPI × 时钟周期 = 指令条数 × CPI / 主频。因为时钟周期 = 1/主频。"
    },
    {
      type: "choice", sec: "sec-perf",
      q: "某程序执行时间为 2ms，共执行 4×10⁶ 条指令，则 MIPS 为？",
      options: ["2000", "200", "20000", "20"],
      answer: 0,
      explain: "MIPS = 指令条数 / (执行时间 × 10⁶) = 4×10⁶ / (2×10⁻³ × 10⁶) = 4×10⁶ / 2×10³ = 2000。即每秒执行 2000 百万条指令。"
    },

    /* ---- 1.4 硬件技术指标 ---- */
    {
      type: "choice", sec: "sec-hw-spec",
      q: "某总线数据线 64 根，时钟频率 125MHz，每周期传送一次数据。总线带宽为？",
      options: ["1000 MB/s", "500 MB/s", "8000 MB/s", "250 MB/s"],
      answer: 0,
      explain: "数据通路宽度 = 64 位 = 8 字节；带宽 = 8B × 125×10⁶ /s = 1000 MB/s = 1GB/s。注意 64 位要换算成 8 字节。"
    },
    {
      type: "tf", sec: "sec-hw-spec",
      q: "机器字长与数据通路带宽总是相等的。",
      answer: 1,
      explain: "错误。机器字长是 CPU 内部一次处理的位数（ALU/寄存器），数据通路带宽是外部数据总线一次传送的位数。两者可以不同，如 32 位 CPU 配 64 位数据总线。"
    },
    {
      type: "choice", sec: "sec-hw-spec",
      q: "下列关于吞吐量和响应时间的说法，正确的是？",
      options: [
        "吞吐量指单位时间内系统处理的信息量",
        "响应时间就是 CPU 执行时间",
        "吞吐量越大，响应时间一定越长",
        "响应时间不含等待时间"
      ],
      answer: 0,
      explain: "吞吐量是单位时间内处理的信息量；响应时间是从提交任务到得到结果的总时间（含等待、传输等），不等于 CPU 执行时间。吞吐量与响应时间不一定线性相关。"
    },

    /* ---- 1.5 工作过程 ---- */
    {
      type: "choice", sec: "sec-workflow",
      q: "高级语言源程序到可执行文件的正确转换顺序是？",
      options: [
        "编译 → 汇编 → 链接 → 加载",
        "汇编 → 编译 → 链接 → 加载",
        "编译 → 链接 → 汇编 → 加载",
        "加载 → 编译 → 汇编 → 链接"
      ],
      answer: 0,
      explain: "顺序为：编译器把源程序(.c)翻译成汇编程序(.s)，汇编器翻译成目标代码(.o)，链接器链接成可执行文件，操作系统加载到主存执行。"
    },
    {
      type: "choice", sec: "sec-workflow",
      q: "在指令执行过程中，取指阶段完成后 PC 的值？",
      options: ["保持不变", "自动加 1（指向下条指令）", "清零", "指向程序入口"],
      answer: 1,
      explain: "取指阶段按 PC 取出指令送入 IR 后，PC 自动加 1（加一个指令字长）指向下条指令，实现顺序执行。转移指令在执行阶段会修改 PC。"
    },
    {
      type: "tf", sec: "sec-workflow",
      q: "解释执行是先把整个源程序翻译成目标代码再运行，而编译执行是边翻译边执行。",
      answer: 1,
      explain: "说反了。编译是先把整个源程序翻译成目标代码再整体执行；解释是边翻译边执行（如脚本语言）。编译型程序执行快，解释型程序灵活。"
    },
    {
      type: "choice", sec: "sec-workflow",
      q: "把多个目标文件与库文件合并、解决符号引用、生成可执行文件的程序是？",
      options: ["编译器", "汇编器", "链接器", "加载器"],
      answer: 2,
      explain: "链接器负责把多个目标文件和库文件链接，解决符号引用，生成可执行文件。加载器（OS 的一部分）负责把可执行文件装入主存。"
    },

    /* ---- 综合 ---- */
    {
      type: "choice", sec: "sec-perf",
      q: "某 CPU 主频 1GHz，程序含指令 5×10⁵ 条，其中 20% 是访存指令（CPI=4），其余（CPI=2）。CPU 执行时间为？",
      options: ["1ms", "1.2ms", "2ms", "2.4ms"],
      answer: 1,
      explain: "平均 CPI = 0.2×4 + 0.8×2 = 0.8 + 1.6 = 2.4。CPU 执行时间 = 5×10⁵ × 2.4 / 10⁹ = 1.2×10⁻³ s = 1.2ms。"
    },
    {
      type: "tf", sec: "sec-perf",
      q: "主频越高，CPU 性能一定越好。",
      answer: 1,
      explain: "错误。CPU 性能由指令条数、CPI、主频共同决定（执行时间 = N×CPI/主频）。主频高但 CPI 大或指令条数多，性能未必好；且不同架构间主频不可直接比较。"
    },
    {
      type: "choice", sec: "sec-hierarchy",
      q: "下列哪种说法符合\"存储程序\"思想的本质？",
      options: [
        "程序存放在外存中，运行时逐条调入",
        "程序和数据预先以二进制形式存放在存储器中，由 CPU 自动逐条执行",
        "程序只存放在寄存器中",
        "程序由人手工逐条输入执行"
      ],
      answer: 1,
      explain: "\"存储程序\"指程序和数据预先存放在存储器中，机器自动逐条取出执行，无需人工干预。这是冯·诺依曼结构区别于早期插线式计算机的根本。"
    },
  ],
}.questions }, { hotspots: [
  { title:'计算机性能指标计算', desc:'CPI、MIPS、主频、时钟周期的换算与CPU执行时间', lvl:'h' },
  { title:'冯·诺依曼架构', desc:'存储程序、五大部件、指令执行流程', lvl:'h' },
  { title:'MIPS与CPU时间', desc:'MIPS=主频/(CPI×10⁶)，CPU时间=指令数×CPI/主频', lvl:'h' },
  { title:'计算机系统层次结构', desc:'微程序级→机器级→操作系统级→汇编级→高级语言级', lvl:'m' },
  { title:'存储器层次结构', desc:'寄存器→Cache→主存→辅存，速度递减容量递增', lvl:'m' },
  { title:'计算机发展历程', desc:'四代计算机(电子管/晶体管/集成电路/大规模集成电路)', lvl:'l' },
  { title:'摩尔定律', desc:'集成度每18-24个月翻一番', lvl:'l' },
  { title:'基准程序测试', desc:'用基准程序衡量性能，注意不同基准程序结果不同', lvl:'l' },
] });
