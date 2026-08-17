window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch05"] = Object.assign({
  meta: { title: "第五章 中央处理器 CPU", subtitle: "计算机组成原理 · 408 考研精讲" },

  sections: [
    /* ============== 5.1 CPU的功能和基本结构 ============== */
    {
      id: "sec-cpu-struct",
      num: "5.1",
      title: "CPU 的功能和基本结构",
      kicker: "章节引入",
      lead: "CPU 是计算机的“大脑”，负责取指、译码、执行、写回等控制与运算。理解 CPU 的组成（运算器+控制器）及各类寄存器的可见性与位数关系，是学习本章所有内容（数据通路、控制器、流水线）的地基。",
      body: `
<h3 class="sub">一、CPU 的功能</h3>
<p>计算机对信息进行处理是通过<strong>执行程序</strong>实现的，而程序是一系列有序的指令。CPU 作为计算机的核心，其任务归根结底是<strong>"把指令一条条正确地执行下去"</strong>。围绕这个目标，CPU 具有以下四方面功能：</p>

<h4 class="sub">1. 指令控制 —— 控制程序执行的顺序</h4>
<p>指令在内存中是有序存放的，正常情况下按地址顺序逐条执行；遇到转移指令时按转移条件改变顺序。CPU 必须<strong>保证指令按正确顺序执行</strong>，这是 CPU 最基本的功能，也是"程序"二字能够成立的前提——如果指令乱序执行，程序就失去了意义。</p>
<div class="callout tip">
  <span class="callout-title">类比：旅行行程单</span>
  <p>指令控制就像旅行中按行程单逐项游玩：正常情况下按序号走，遇到"改行程"（转移指令）就跳到新地点继续。CPU 中的 <strong>PC（程序计数器）</strong>就是这张"行程单"，它总是指着"下一站"。</p>
</div>

<h4 class="sub">2. 操作控制 —— 产生控制信号指挥各部件</h4>
<p>一条指令（比如"加法"）要真正执行，需要<strong>许多部件协同动作</strong>：内存送出操作数、寄存器打开输出门、ALU 完成加法、结果写回寄存器……每个动作都需要一个对应的<strong>控制信号</strong>。CPU 必须为指令的每个步骤产生正确的控制信号，指挥各部件"各就各位、各司其职"。</p>
<div class="callout tip">
  <span class="callout-title">类比：乐队指挥</span>
  <p>操作控制就像乐队指挥：指挥（控制器）知道乐谱（指令）的每一小节要谁（哪个部件）出声、什么时候出声，于是他逐个给出手势（控制信号），让每个乐手（部件）在正确时机演奏，最终合奏出完整乐章（执行完指令）。</p>
</div>

<h4 class="sub">3. 时间控制 —— 规定操作在何时进行</h4>
<p>计算机中各种操作必须<strong>严格按照时间顺序</strong>进行：必须先取指令，才能译码；必须先译码，才能执行；先算完，才能写回。CPU 内部有<strong>时钟（节拍发生器）</strong>提供时间基准，把每个操作安排到特定的时刻。</p>
<div class="callout tip">
  <span class="callout-title">类比：食堂打饭的顺序</span>
  <p>时间控制就像食堂的排队规则：必须先刷卡（取指令）才能打菜（译码），打完菜（执行）才能入座吃（写回）。如果大家都同时做任何事，秩序就乱了。时钟就是那个"规定谁先谁后"的规则。</p>
</div>

<h4 class="sub">4. 数据加工 —— 完成算术与逻辑运算</h4>
<p>指令最终要对数据进行"加工"，比如加法、比较、移位、与或非等。这部分由<strong>ALU（算术逻辑单元）</strong>完成，它是 CPU 中真正"动手算"的部件。</p>

<p>此外，CPU 还要负责<strong>异常和中断处理</strong>——当程序执行中出现异常（如除零）或外部设备发出中断请求时，CPU 要暂停当前程序、转去处理紧急事件、处理完再回来继续执行。</p>

<h3 class="sub">二、CPU 的基本结构</h3>
<p>从功能上看，CPU 由<strong>运算器（ALU 部分）</strong>和<strong>控制器（CU 部分）</strong>两大部件组成。可以这样理解分工：<strong>控制器负责"想"（决定做什么、何时做），运算器负责"做"（实际完成运算）</strong>。</p>

<div class="figure">
  <svg viewBox="0 0 620 320" width="620" height="320" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="580" height="290" rx="10" fill="#f8f9fc" stroke="#2b3a8c" stroke-width="2"/>
    <text x="310" y="42" text-anchor="middle" font-size="14" fill="#1d2a6b" font-weight="700">CPU</text>
    <!-- 控制器 -->
    <rect x="40" y="55" width="240" height="235" rx="8" fill="#fbe6e6" stroke="#d04444"/>
    <text x="160" y="76" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">控制器 CU（负责"想"）</text>
    <g font-size="11" fill="#1f2430">
      <rect x="55" y="90" width="100" height="34" rx="4" fill="#fff" stroke="#d04444"/><text x="105" y="111" text-anchor="middle">PC</text>
      <rect x="165" y="90" width="100" height="34" rx="4" fill="#fff" stroke="#d04444"/><text x="215" y="111" text-anchor="middle">IR</text>
      <rect x="55" y="132" width="100" height="34" rx="4" fill="#fff" stroke="#d04444"/><text x="105" y="153" text-anchor="middle">MAR</text>
      <rect x="165" y="132" width="100" height="34" rx="4" fill="#fff" stroke="#d04444"/><text x="215" y="153" text-anchor="middle">MDR</text>
      <rect x="55" y="174" width="210" height="34" rx="4" fill="#fff" stroke="#d04444"/><text x="160" y="195" text-anchor="middle">指令译码器 + 操作控制器</text>
      <rect x="55" y="216" width="210" height="34" rx="4" fill="#fff" stroke="#d04444"/><text x="160" y="237" text-anchor="middle">时序发生器（节拍）</text>
      <text x="160" y="270" text-anchor="middle" font-size="10" fill="#8b93a7">取指、译码、产生控制信号</text>
    </g>
    <!-- 运算器 -->
    <rect x="320" y="55" width="260" height="235" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="450" y="76" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">运算器（负责"做"）</text>
    <g font-size="11" fill="#1f2430">
      <rect x="335" y="90" width="110" height="34" rx="4" fill="#fff" stroke="#1f9d63"/><text x="390" y="111" text-anchor="middle">ALU 算术逻辑单元</text>
      <rect x="455" y="90" width="110" height="34" rx="4" fill="#fff" stroke="#1f9d63"/><text x="510" y="111" text-anchor="middle">ACC 累加器</text>
      <rect x="335" y="132" width="110" height="34" rx="4" fill="#fff" stroke="#1f9d63"/><text x="390" y="153" text-anchor="middle">通用寄存器组</text>
      <rect x="455" y="132" width="110" height="34" rx="4" fill="#fff" stroke="#1f9d63"/><text x="510" y="153" text-anchor="middle">暂存器</text>
      <rect x="335" y="174" width="110" height="34" rx="4" fill="#fff" stroke="#1f9d63"/><text x="390" y="195" text-anchor="middle">PSW 状态寄存器</text>
      <rect x="455" y="174" width="110" height="34" rx="4" fill="#fff" stroke="#1f9d63"/><text x="510" y="195" text-anchor="middle">移位器</text>
      <text x="450" y="245" text-anchor="middle" font-size="10" fill="#8b93a7">数据加工：算术/逻辑运算</text>
    </g>
    <line x1="280" y1="160" x2="320" y2="160" stroke="#2b3a8c" stroke-width="2"/>
    <text x="300" y="153" text-anchor="middle" font-size="9" fill="#2b3a8c">控制信号</text>
  </svg>
  <div class="figure-caption">图 5.1.1　CPU 的基本结构（控制器"想" + 运算器"做"）</div>
</div>

<h3 class="sub">三、CPU 中的寄存器（本章最重要基础之一）</h3>
<p>寄存器是 CPU 内部最快的存储元件（一个时钟周期即可读写）。CPU 中的寄存器按<strong>程序员是否可见</strong>分为两大类——这个分类是高频考点，因为它决定了"程序员能不能直接用指令访问某个寄存器"。</p>

<h4 class="sub">1. 用户可见寄存器（程序员可编程访问）</h4>
<p>这类寄存器可以用<strong>机器指令直接读写</strong>（如 <code class="inline">MOV AX, 5</code>），程序员编程时必须了解它们的存在和用途。</p>

<h5>① 通用寄存器组</h5>
<p>通用寄存器用于<strong>存放操作数、地址或中间结果</strong>，是最灵活的一类。x86 中常见的通用寄存器各有"约定俗成"的用途（注意只是习惯约定，不是硬件强制）：</p>
<table class="cmp">
  <tr><th>寄存器</th><th>别名</th><th>约定用途</th></tr>
  <tr><td>AX / RAX</td><td>累加器</td><td>存放运算结果，乘除法、I/O 指令默认用它</td></tr>
  <tr><td>BX / RBX</td><td>基址寄存器</td><td>常作基址指针（如数组首地址）</td></tr>
  <tr><td>CX / RCX</td><td>计数器</td><td>循环计数、串操作计数</td></tr>
  <tr><td>DX / RDX</td><td>数据寄存器</td><td>乘除法的高位、I/O 端口地址</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">记忆技巧</span>
  <p>AX 的 A = Accumulator（累加器，出结果）；BX 的 B = Base（基址）；CX 的 C = Count（计数，循环）；DX 的 D = Data（数据，辅助）。首字母正好对应其用途。</p>
</div>

<h5>② 累加器 ACC</h5>
<p>累加器是<strong>专门存放运算中间结果的寄存器</strong>。在单累加器结构的机器中，很多算术指令（如"内存单元加到累加器"）隐含使用 ACC，指令中不必显式写出它——这也是一地址指令能省地址码的原因之一。</p>

<h5>③ 程序状态字 PSW（状态寄存器/标志寄存器）</h5>
<p>PSW 存放程序运行过程中的<strong>状态标志</strong>，记录了最近一次运算的结果特征，供条件转移指令判断。最重要的四个标志位：</p>
<table class="cmp">
  <tr><th>标志位</th><th>名称</th><th>置位规则（何时为 1）</th><th>典型用途</th></tr>
  <tr><td><strong>CF</strong></td><td>进位/借位标志</td><td>无符号运算结果最高位有<strong>进位</strong>（加法）或<strong>借位</strong>（减法）时置 1</td><td>判断无符号数溢出、多字节运算</td></tr>
  <tr><td><strong>ZF</strong></td><td>零标志</td><td>运算<strong>结果为 0</strong> 时置 1</td><td>判断相等（比较后 ZF=1 则相等）</td></tr>
  <tr><td><strong>SF</strong></td><td>符号标志</td><td>运算结果的<strong>最高位为 1</strong>（即结果为负）时置 1</td><td>判断有符号数正负</td></tr>
  <tr><td><strong>OF</strong></td><td>溢出标志</td><td><strong>有符号数</strong>运算结果超出表示范围时置 1</td><td>判断有符号数溢出（与 CF 区分）</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错：CF 与 OF 的区别（每年必考）</span>
  <p><strong>CF（进位/借位）针对无符号数</strong>：表示最高位是否向更高位进位/借位。<br/><strong>OF（溢出）针对有符号数</strong>：表示结果是否超出符号数的表示范围。<br/>
  两者<strong>独立设置、互不影响</strong>！例如：8 位加法 <code class="inline">0xFF + 0x01</code>：<br/>
  看作无符号数：255 + 1 = 256，超出 0~255 → <strong>CF=1</strong>；<br/>
  看作有符号数：(-1) + (+1) = 0，结果在 -128~127 内 → <strong>OF=0</strong>。<br/>
  同一个运算，CF 和 OF 可以一个为 1 一个为 0，务必区分看待。</p>
</div>

<h4 class="sub">2. 用户不可见寄存器（对程序员透明）</h4>
<p>这类寄存器<strong>不能直接用指令读写</strong>，由 CPU 硬件自动使用，程序员感知不到它们的存在（对程序员"透明"）。</p>
<table class="cmp">
  <tr><th>寄存器</th><th>全称</th><th>作用</th><th>为什么用户不可见</th></tr>
  <tr><td>PC</td><td>程序计数器</td><td>存放<strong>下一条要执行指令的地址</strong></td><td>它的变化由硬件自动控制（取指后自动+1），程序员若擅自修改会破坏程序执行顺序，因此不开放</td></tr>
  <tr><td>IR</td><td>指令寄存器</td><td>存放<strong>当前正在执行的指令</strong>（取指后送入）</td><td>只是执行过程的"中间工作台"，译码完就没用了，无需程序员干预</td></tr>
  <tr><td>MAR</td><td>地址寄存器</td><td>存放<strong>要访问的内存地址</strong>，接地址总线</td><td>只是 CPU 与主存之间的"传话人"，由硬件填写</td></tr>
  <tr><td>MDR</td><td>数据寄存器</td><td>存放<strong>从内存读出/写入内存的数据</strong>，接数据总线</td><td>同上，是 CPU 与主存间的数据"中转站"</td></tr>
  <tr><td>暂存器</td><td>—</td><td>暂存 ALU 运算中的中间数据（如 Y、Z 寄存器）</td><td>纯硬件内部工作单元，程序员完全不需要知道</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">寄存器位数关系（高频计算考点）</span>
  <p>每个寄存器的位数由其"管什么"决定：</p>
  <p>① <strong>PC 位数 = 地址线位数</strong>。因为 PC 要装得下内存中任意指令的地址，其位数必须足以寻址整个主存。<br/>
  ② <strong>IR 位数 = 指令字长</strong>。因为 IR 要装得下一条完整指令。<br/>
  ③ <strong>MAR 位数 = 地址线位数 = ⌈log₂(存储单元数)⌉</strong>。MAR 决定可直接寻址的空间：20 位 MAR → 2²⁰ = 1MB（按字节编址）。<br/>
  ④ <strong>MDR 位数 = 数据线位数 = 存储字长</strong>。MDR 一次要装下一个存储字。<br/>
  ⑤ 注意：<strong>MAR 和 MDR 位数可以不同</strong>（一个管地址、一个管数据），不要混淆。</p>
</div>

<h4 class="sub">3. 寄存器归属与可见性完整对比表</h4>
<table class="cmp">
  <tr><th>寄存器</th><th>归属（控制器/运算器）</th><th>用户可见？</th><th>位数</th></tr>
  <tr><td>PC</td><td>控制器</td><td>✗ 不可见</td><td>地址线位数</td></tr>
  <tr><td>IR</td><td>控制器</td><td>✗ 不可见</td><td>指令字长</td></tr>
  <tr><td>MAR</td><td>控制器</td><td>✗ 不可见</td><td>地址线位数</td></tr>
  <tr><td>MDR</td><td>控制器</td><td>✗ 不可见</td><td>数据线位数 = 存储字长</td></tr>
  <tr><td>通用寄存器</td><td>运算器</td><td>✓ 可见</td><td>机器字长</td></tr>
  <tr><td>ACC</td><td>运算器</td><td>✓ 可见</td><td>机器字长</td></tr>
  <tr><td>PSW</td><td>运算器</td><td>✓ 可见</td><td>若干标志位</td></tr>
  <tr><td>暂存器（Y/Z）</td><td>运算器</td><td>✗ 不可见</td><td>机器字长</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错点（选择题高频陷阱）</span>
  <p>① PC、IR、MAR、MDR 是<strong>控制器</strong>的组成，不是运算器。<br/>② ACC、ALU、通用寄存器、PSW、暂存器属<strong>运算器</strong>。<br/>③ 有一个例外要特别注意：<strong>PSW 虽属运算器，但它用户可见</strong>（程序员要读标志位来判断条件转移）。<br/>④ 暂存器（Y/Z）虽在运算器中，但<strong>用户不可见</strong>（纯硬件工作单元）。<br/>⑤ <strong>"可见/不可见"与"属控制器/运算器"是两对独立的概念</strong>，不能混为一谈。</p>
</div>

<div class="callout exam">
  <span class="callout-title">综合例题</span>
  <p>某机按字节编址，主存容量 1GB，指令字长 32 位。则 PC、IR、MAR、MDR 至少各为多少位？</p>
  <p><strong>解</strong>：主存 1GB = 2³⁰ 字节 → 地址 30 位。<br/>① PC 位数 = 地址线位数 = <strong>30 位</strong>（要能装下任意指令地址）。<br/>② MAR 位数 = 地址线位数 = <strong>30 位</strong>（2³⁰ = 1GB 单元）。<br/>③ IR 位数 = 指令字长 = <strong>32 位</strong>（装得下一条指令）。<br/>④ MDR 位数 = 存储字长 = <strong>8 位</strong>（按字节编址，一个存储字 = 1 字节 = 8 位）。</p>
</div>
      `,
    },

    /* ============== 5.2 指令执行过程 ============== */
    {
      id: "sec-execute",
      num: "5.2",
      title: "指令执行过程",
      kicker: "核心概念",
      lead: "一条指令从内存中被取出到执行完毕，要经历取指、间址、执行、中断等周期。理解每个周期中数据如何流动（谁把地址送谁、数据从哪里到哪），是理解 CPU 工作的关键，也是学习数据通路和流水线的前提。",
      body: `
<h3 class="sub">一、指令周期的概念</h3>
<p>CPU 每取出并执行一条指令所需的时间，称为一个<strong>指令周期</strong>。理解指令周期的关键是建立<strong>三个层次的周期嵌套关系</strong>：</p>

<div class="figure">
  <svg viewBox="0 0 620 130" width="620" height="130" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">指令周期 = 若干机器周期 = 若干时钟周期（周期嵌套）</text>
    <g font-size="11">
      <rect x="20" y="35" width="200" height="36" rx="6" fill="#fbe6e6" stroke="#d04444"/><text x="120" y="58" text-anchor="middle" fill="#d04444" font-weight="700">指令周期（最大）</text>
      <rect x="240" y="35" width="200" height="36" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/><text x="340" y="58" text-anchor="middle" fill="#1d2a6b" font-weight="700">机器周期（中间）</text>
      <rect x="460" y="35" width="140" height="36" rx="6" fill="#e3f6ec" stroke="#1f9d63"/><text x="530" y="58" text-anchor="middle" fill="#1f9d63" font-weight="700">时钟周期（最小）</text>
    </g>
    <text x="310" y="105" text-anchor="middle" font-size="10" fill="#8b93a7">1 指令周期 = 若干个机器周期（如取指/执行各一个机器周期）→ 每个机器周期 = 若干个时钟周期（节拍）</text>
  </svg>
  <div class="figure-caption">图 5.2.0　三种周期的嵌套关系</div>
</div>

<ul class="fancy">
  <li><strong>指令周期</strong>：从取一条指令到执行完它所需的总时间。</li>
  <li><strong>机器周期（CPU 周期）</strong>：CPU 完成一个基本操作（如取指、访存、运算）所需的时间，通常等于<strong>一次访存所需的时间</strong>（以访问主存为基准）。一个指令周期通常包含 1~4 个机器周期。</li>
  <li><strong>时钟周期（节拍/T）</strong>：CPU 工作的最基本时间单位，是时钟脉冲的周期，等于主频的倒数。一个机器周期包含<strong>整数个</strong>时钟周期（如 4 个节拍）。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">易错：主频与周期</span>
  <p>主频 = 时钟频率，时钟周期 = 1/主频。例如主频 2GHz → 时钟周期 = 0.5ns。<strong>机器周期一般取存取周期（访存时间）</strong>，因为访存是最慢的基本操作，CPU 其他操作都"迁就"它。一个机器周期含几个时钟周期视机器而定（常见 3~4 个）。</p>
</div>

<p>一个指令周期由哪些机器周期组成？最常见的组成如下：</p>
<div class="figure">
  <svg viewBox="0 0 600 90" width="600" height="90" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="15" width="580" height="40" rx="5" fill="#f8f9fc" stroke="#8b93a7"/>
    <g font-size="11">
      <rect x="10" y="15" width="130" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="75" y="40" text-anchor="middle" fill="#d04444" font-weight="700">取指周期</text>
      <rect x="140" y="15" width="130" height="40" fill="#fbf2dc" stroke="#c98a1e"/><text x="205" y="40" text-anchor="middle" fill="#c98a1e" font-weight="700">间址周期</text>
      <rect x="270" y="15" width="130" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="335" y="40" text-anchor="middle" fill="#1f9d63" font-weight="700">执行周期</text>
      <rect x="400" y="15" width="130" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="465" y="40" text-anchor="middle" fill="#1d2a6b" font-weight="700">中断周期</text>
    </g>
    <text x="300" y="75" text-anchor="middle" font-size="10" fill="#8b93a7">一个指令周期 = 取指 + [间址] + 执行 + [中断]（间址、中断按需出现）</text>
  </svg>
  <div class="figure-caption">图 5.2.1　指令周期的组成</div>
</div>

<table class="cmp">
  <tr><th>周期</th><th>主要操作</th><th>是否必有？</th></tr>
  <tr><td>取指周期</td><td>从内存取指令到 IR，PC 自动加 1</td><td>必有（任何指令都要先取出来）</td></tr>
  <tr><td>间址周期</td><td>若操作数为间接寻址，先取操作数的有效地址</td><td>按需（只有间接寻址指令才有）</td></tr>
  <tr><td>执行周期</td><td>完成指令规定的操作（运算、传送、跳转等）</td><td>必有（指令总要被执行）</td></tr>
  <tr><td>中断周期</td><td>响应中断，保存断点、设置新 PC</td><td>按需（只有 CPU 响应中断请求时才有）</td></tr>
</table>

<div class="callout tip">
  <span class="callout-title">记忆口诀</span>
  <p>"<strong>取指执行必有，间址中断看情况</strong>"——间址周期跟着"间接寻址"走，中断周期跟着"中断请求"走。</p>
</div>

<h3 class="sub">二、各周期的数据流（必须逐字吃透）</h3>

<h4 class="sub">1. 取指周期数据流</h4>
<p>取指周期的作用是<strong>把当前要执行的指令从内存搬到 IR</strong>。为什么数据要绕这么大一圈（PC→MAR→主存→MDR→IR）？因为 CPU 内部寄存器和主存之间隔着两条"路"：<strong>地址线（单向，CPU→主存）</strong>和<strong>数据线（双向）</strong>。MAR 是地址的"出发口"，MDR 是数据的"中转站"。</p>

<div class="figure">
  <svg viewBox="0 0 600 130" width="600" height="130" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11">
      <rect x="20" y="40" width="80" height="36" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="60" y="62" text-anchor="middle" fill="#d04444" font-weight="700">PC</text>
      <rect x="140" y="40" width="80" height="36" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="180" y="62" text-anchor="middle" fill="#d04444" font-weight="700">MAR</text>
      <rect x="280" y="40" width="100" height="36" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="330" y="62" text-anchor="middle" fill="#cf6428" font-weight="700">主存</text>
      <rect x="420" y="40" width="80" height="36" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="460" y="62" text-anchor="middle" fill="#d04444" font-weight="700">MDR</text>
      <rect x="520" y="40" width="60" height="36" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="550" y="62" text-anchor="middle" fill="#d04444" font-weight="700">IR</text>
    </g>
    <g stroke="#1f9d63" stroke-width="1.5" fill="none">
      <line x1="100" y1="58" x2="138" y2="58"/><polygon points="138,58 132,54 132,62" fill="#1f9d63"/>
      <line x1="220" y1="58" x2="278" y2="58"/><polygon points="278,58 272,54 272,62" fill="#1f9d63"/>
      <line x1="380" y1="58" x2="418" y2="58"/><polygon points="418,58 412,54 412,62" fill="#1f9d63"/>
      <line x1="500" y1="58" x2="518" y2="58"/><polygon points="518,58 512,54 512,62" fill="#1f9d63"/>
    </g>
    <text x="310" y="108" text-anchor="middle" font-size="10" fill="#8b93a7">PC→MAR→主存→MDR→IR，同时 PC+1→PC</text>
  </svg>
  <div class="figure-caption">图 5.2.2　取指周期数据流</div>
</div>

<ol class="fancy">
  <li><code class="inline">PC → MAR</code>：把 PC 中的指令地址送入 MAR。<strong>为什么</strong>？MAR 连接地址总线，地址必须经它才能"送上路"发给主存。</li>
  <li><code class="inline">MAR → 主存</code> + 发读命令：主存收到地址和读命令，把该单元内容（一条指令）读到数据总线上。</li>
  <li>主存内容 <code class="inline">→ MDR → IR</code>：数据总线上的指令先经 MDR 暂存，再送入 IR。<strong>为什么</strong>？数据总线上数据停留时间很短，需要 MDR 这个"缓冲"抓住它，再稳稳地传给 IR。</li>
  <li><code class="inline">PC + 1 → PC</code>：PC 自动指向下一条指令。<strong>为什么</strong>？因为正常情况下指令是顺序存放、顺序执行的，取完当前这条，就该准备取下一条了。</li>
</ol>

<div class="callout key">
  <span class="callout-title">取指周期的要点</span>
  <p>① 指令的地址来自 <strong>PC</strong>（不是 IR、不是 MAR 自己造）；<br/>② 取回的指令最终放进 <strong>IR</strong>（指令寄存器）；<br/>③ <strong>PC 自动 +1</strong>（加一个指令字长）指向下条；<br/>④ 取指周期对<strong>所有指令完全一样</strong>，这是它的特点——不管是什么指令，先取出来再说。<br/>⑤ 若指令是多字节/多字的，取指周期可能要多访存几次。</p>
</div>

<h4 class="sub">2. 间址周期数据流（仅间接寻址）</h4>
<p>间接寻址中，指令的形式地址 A 指向的内存单元里存放的是<strong>操作数的地址（有效地址 EA）</strong>，而不是操作数本身。所以执行前必须先"再访存一次"把 EA 取出来，这就是间址周期存在的意义。</p>
<ol class="fancy">
  <li>指令中形式地址 <code class="inline">Ad(IR) → MAR</code>（把 A 送 MAR）。</li>
  <li>主存读出该单元内容（即 EA）<code class="inline">→ MDR</code>。</li>
  <li><code class="inline">MDR → MAR</code>（EA 变成真正要访问的地址，供执行周期使用）。</li>
</ol>
<div class="callout warn">
  <span class="callout-title">易错：间址周期的代价</span>
  <p>间接寻址<strong>每次多访存一次</strong>（取 EA 的那次），所以比直接寻址慢，但换来更大的寻址范围。若多次间接寻址（EA 里还是地址），则间址周期重复多次。执行阶段访存次数：直接寻址 1 次，一次间址 2 次，n 次间址 n+1 次。</p>
</div>

<h4 class="sub">3. 执行周期数据流（随指令而异）</h4>
<p>执行周期因指令而异，没有统一数据流——这正是控制器要"具体问题具体分析"的原因。给三种典型指令的执行数据流：</p>

<div class="solution">
  <div class="step"><div class="step-num">①</div><div class="step-body"><strong>ADD R1, R2</strong>（(R1)+(R2)→R1，寄存器加法）：<br/>R1、R2 内容同时送 ALU 的两个输入端 → ALU 相加 → 结果写回 R1。执行阶段<strong>不访存</strong>（操作数都在寄存器里）。</div></div>
  <div class="step"><div class="step-num">②</div><div class="step-body"><strong>LOAD R1, addr</strong>（把内存 addr 单元的数据装入 R1）：<br/>addr → MAR → 主存读 → MDR → R1。执行阶段<strong>访存 1 次</strong>。</div></div>
  <div class="step"><div class="step-num">③</div><div class="step-body"><strong>JMP X</strong>（无条件跳转到 X）：<br/>X → PC。执行阶段<strong>不访存</strong>，只是把 PC 改成 X，改变下条指令来源。</div></div>
</div>

<h4 class="sub">4. 中断周期数据流</h4>
<p>当 CPU 收到中断请求并决定响应时，必须"暂停当前工作，去处理紧急事件，之后还能回来继续"。为了保证"能回来"，必须<strong>保存断点（当前 PC 值，即返回地址）</strong>，然后才跳去执行中断服务程序。</p>
<ol class="fancy">
  <li><strong>保存断点</strong>：把 PC（返回地址）<code class="inline">→ MDR → 内存</code>（通常是压入栈或存入约定单元）。<strong>为什么</strong>？中断处理完要用它恢复原程序的执行位置，不保存就"迷路"了。</li>
  <li><strong>设置新 PC</strong>：把中断服务程序的入口地址 <code class="inline">→ PC</code>，CPU 转而执行中断服务程序。</li>
  <li>中断返回时，由中断返回指令（如 IRET）从栈中弹出断点 <code class="inline">→ PC</code>，恢复原程序继续执行。</li>
</ol>

<h3 class="sub">三、一条指令的完整执行示例（串起来看）</h3>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">执行指令 <strong>ADD R1, (addr)</strong>（把内存 addr 单元的内容加到 R1，间接寻址）——完整走过所有相关周期。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body"><strong>取指周期</strong>：PC→MAR→主存（读出指令）→MDR→IR；PC+1→PC。指令"ADD R1, (addr)"被装入 IR。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body"><strong>间址周期</strong>（因为用间接寻址）：Ad(IR)=addr →MAR→主存→MDR→MAR（此时 MAR 中是真正的操作数地址 EA）。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body"><strong>执行周期</strong>：MAR（EA）→主存，读出操作数→MDR；MDR 与 R1 送 ALU 相加→结果写回 R1。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body"><strong>中断周期</strong>：若此刻有更高优先级中断请求且满足响应条件，则保存断点（PC 入栈）、置新 PC 转入中断服务程序；否则此步不发生。</div></div>
  <div class="answer">本条指令共访存：取指 1 次 + 间址 1 次 + 执行取操作数 1 次 = 3 次访存。这正是"地址个数 + 寻址方式"决定访存次数的体现。</div>
</div>

<h3 class="sub">四、CPU 的控制方式</h3>
<p>不同指令的复杂程度不同，执行所需的时间也不同。CPU 如何"控制"每条指令的执行时间？有三种控制方式：</p>
<table class="cmp">
  <tr><th>控制方式</th><th>含义</th><th>优点</th><th>缺点</th></tr>
  <tr><td>同步控制</td><td>所有指令采用<strong>统一的固定节拍数</strong>的机器周期</td><td>控制简单、时序规整</td><td>浪费时间（简单指令也得等满整个周期）</td></tr>
  <tr><td>异步控制</td><td>无固定节拍，靠<strong>应答（握手）</strong>方式：前一操作完成发"就绪"信号，才启动下一操作</td><td>灵活高效，各取所需时间</td><td>控制复杂，需要应答电路</td></tr>
  <tr><td>联合控制</td><td>大部分操作用同步，特殊（慢速）操作用异步</td><td>兼顾两者优点</td><td>—</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">类比：开会安排</span>
  <p>同步控制就像"所有议题都预留 1 小时"——简单议题也占满 1 小时，省事但浪费。<br/>异步控制就像"谁讲完谁散会、按需续约"——灵活但会议组织复杂。<br/>联合控制就像"常规议题固定时间、重大议题随时加时"——实际工程中最多采用。</p>
</div>
      `,
    },

    /* ============== 5.3 数据通路 ============== */
    {
      id: "sec-datapath",
      num: "5.3",
      title: "数据通路的功能和基本结构",
      kicker: "重点",
      lead: "数据通路回答“数据在 CPU 内部怎么走”这个问题。单总线数据通路是最常考的结构——它用一条总线连接所有部件，代价是 ALU 运算要分 3 步完成。掌握各类指令在数据通路上的执行步骤，是分析 CPU 的核心能力。",
      body: `
<h3 class="sub">一、数据通路的概念</h3>
<p><strong>数据通路</strong>就是<strong>数据在功能部件之间传送的路径</strong>。它由两部分组成：<strong>数据通路部件</strong>（ALU、寄存器、多路选择器 MUX 等）和<strong>它们之间的连接</strong>（总线、三态门等）。</p>
<div class="callout tip">
  <span class="callout-title">类比：快递物流系统</span>
  <p>数据通路就像快递物流系统：<strong>部件是仓库和分拣中心</strong>（寄存器是仓库、ALU 是加工厂），<strong>总线是高速公路</strong>，<strong>控制信号是交通指挥</strong>（哪个仓库的货什么时候装车、往哪开）。数据通路的硬件是"路"，控制器是"交管"。两者配合，数据才能按指令的要求正确送达。</p>
</div>
<ul class="fancy">
  <li>数据通路描述<strong>数据如何流动</strong>；控制器描述<strong>何时发出控制信号</strong>让数据流动。</li>
  <li>操作控制器根据<strong>指令、时序、状态</strong>产生各控制信号，指挥数据通路工作。</li>
</ul>

<h3 class="sub">二、单总线数据通路</h3>
<p>单总线结构把<strong>所有部件都挂到一条内部总线</strong>上。它的特点（也是最大约束）是：<strong>任何一个时刻，只允许一个部件向总线发送数据</strong>——就像一条单车道，同时只能有一辆车在跑。因此必须由控制信号"分时"开放各部件的输出门。</p>

<div class="figure">
  <svg viewBox="0 0 600 320" width="600" height="320" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">单总线数据通路</text>
    <!-- 总线 -->
    <line x1="80" y1="160" x2="540" y2="160" stroke="#2b3a8c" stroke-width="3"/>
    <text x="545" y="164" font-size="11" fill="#2b3a8c" font-weight="700">内总线（单车道）</text>
    <!-- 寄存器 -->
    <g font-size="10">
      <rect x="95" y="60" width="50" height="34" rx="4" fill="#fbe6e6" stroke="#d04444"/><text x="120" y="81" text-anchor="middle" fill="#d04444" font-weight="700">PC</text>
      <rect x="165" y="60" width="50" height="34" rx="4" fill="#fbe6e6" stroke="#d04444"/><text x="190" y="81" text-anchor="middle" fill="#d04444" font-weight="700">IR</text>
      <rect x="235" y="60" width="50" height="34" rx="4" fill="#fbe6e6" stroke="#d04444"/><text x="260" y="81" text-anchor="middle" fill="#d04444" font-weight="700">MAR</text>
      <rect x="305" y="60" width="50" height="34" rx="4" fill="#fbe6e6" stroke="#d04444"/><text x="330" y="81" text-anchor="middle" fill="#d04444" font-weight="700">MDR</text>
      <rect x="375" y="60" width="50" height="34" rx="4" fill="#e3f6ec" stroke="#1f9d63"/><text x="400" y="81" text-anchor="middle" fill="#1f9d63" font-weight="700">R0</text>
      <rect x="445" y="60" width="50" height="34" rx="4" fill="#e3f6ec" stroke="#1f9d63"/><text x="470" y="81" text-anchor="middle" fill="#1f9d63" font-weight="700">R1</text>
      <line x1="120" y1="94" x2="120" y2="160" stroke="#8b93a7"/>
      <line x1="190" y1="94" x2="190" y2="160" stroke="#8b93a7"/>
      <line x1="260" y1="94" x2="260" y2="160" stroke="#8b93a7"/>
      <line x1="330" y1="94" x2="330" y2="160" stroke="#8b93a7"/>
      <line x1="400" y1="94" x2="400" y2="160" stroke="#8b93a7"/>
      <line x1="470" y1="94" x2="470" y2="160" stroke="#8b93a7"/>
    </g>
    <!-- ALU -->
    <g font-size="11">
      <rect x="200" y="200" width="200" height="70" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="300" y="225" text-anchor="middle" fill="#1d2a6b" font-weight="700">ALU</text>
      <text x="300" y="245" text-anchor="middle" font-size="10" fill="#5a6478">Y(输入) ← 总线 ; Z ← ALU结果</text>
      <text x="300" y="262" text-anchor="middle" font-size="10" fill="#5a6478">Z → 总线</text>
    </g>
    <line x1="240" y1="200" x2="240" y2="160" stroke="#8b93a7"/>
    <line x1="360" y1="200" x2="360" y2="160" stroke="#8b93a7"/>
    <!-- 主存 -->
    <rect x="95" y="200" width="70" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/>
    <text x="130" y="225" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">主存</text>
    <line x1="130" y1="200" x2="130" y2="160" stroke="#8b93a7"/>
    <text x="300" y="300" text-anchor="middle" font-size="10" fill="#8b93a7">所有部件挂在一条内总线上，分时使用；ALU 输入端设暂存器 Y，输出端设暂存器 Z</text>
  </svg>
  <div class="figure-caption">图 5.3.1　单总线数据通路结构</div>
</div>

<div class="callout key">
  <span class="callout-title">为什么 ALU 必须配 Y、Z 暂存器？（高频考点）</span>
  <p>ALU 是<strong>组合逻辑电路</strong>，它没有"记忆"能力——输入一变，输出立刻跟着变，而且<strong>不能主动把结果放到总线上</strong>。单总线又规定"同一时刻只能有一个部件占用总线"。于是：</p>
  <p>① 运算的第一个操作数必须先从总线锁存进 <strong>Y 寄存器</strong>（Y 有记忆能力，能"抓住"这个数）；<br/>② 然后第二个操作数再上总线，与 Y 中的数一起进 ALU 运算；<br/>③ 运算结果必须先存入 <strong>Z 寄存器</strong>，再由 Z 输出到总线。<br/>因此<strong>单总线结构下一次 ALU 运算至少要 3 个节拍</strong>：送 Y → 运算存 Z → Z 写回。</p>
</div>

<h3 class="sub">三、典型指令在单总线数据通路上的执行（必考大题）</h3>
<p>这是考试最喜欢的题型：<strong>给出指令，写出它在单总线数据通路上的执行步骤</strong>。关键规则：每一步只做一件"总线能同时完成"的事（一次一个源→一个目标）；ALU 运算必须经过 Y、Z。</p>

<h4 class="sub">1. 寄存器加法 ADD R0, R1（(R0)+(R1)→R0）</h4>
<div class="solution">
  <div class="step"><div class="step-num">1</div><div class="step-body"><strong>取指周期（4 步）</strong>：<br/>① PC → MAR<br/>② 读主存，M[MAR] → MDR<br/>③ MDR → IR<br/>④ PC + 1 → PC</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body"><strong>执行周期（3 步，加法）</strong>：<br/>① R1 → Y（第一个操作数锁进 Y）<br/>② R0 + Y → Z（第二个操作数上总线，与 Y 在 ALU 相加，结果存 Z）<br/>③ Z → R0（结果经总线写回 R0）</div></div>
  <div class="answer">单总线 ADD 执行阶段需要 3 个节拍（送Y→运算存Z→写回），原因是 ALU 不能直接读写总线、且总线单车道。</div>
</div>

<h4 class="sub">2. 取数指令 LOAD R1, addr（M[addr] → R1，直接寻址）</h4>
<div class="solution">
  <div class="step"><div class="step-num">1</div><div class="step-body"><strong>取指周期（同 ADD，4 步）</strong>：PC→MAR→MDR→IR，PC+1。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body"><strong>执行周期（3 步，访存）</strong>：<br/>① Ad(IR) → MAR（把指令中的地址字段送 MAR）<br/>② 读主存：M[MAR] → MDR<br/>③ MDR → R1</div></div>
  <div class="answer">LOAD 执行阶段 3 步，其中访存 1 次。注意：地址来自 IR 的形式地址字段，不是 PC。</div>
</div>

<h4 class="sub">3. 存数指令 STORE R1, addr（R1 → M[addr]）</h4>
<div class="solution">
  <div class="step"><div class="step-num">1</div><div class="step-body"><strong>取指周期</strong>：同前。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body"><strong>执行周期（3 步，写主存）</strong>：<br/>① Ad(IR) → MAR（地址送 MAR）<br/>② R1 → MDR（数据送 MDR）<br/>③ 写主存：MDR → M[MAR]</div></div>
  <div class="answer">STORE 执行阶段 3 步，访存 1 次。注意第②③步不能合并——MDR 要先"抓住"数据才能写主存。</div>
</div>

<h4 class="sub">4. 无条件转移 JMP X（X → PC）</h4>
<div class="solution">
  <div class="step"><div class="step-num">1</div><div class="step-body"><strong>取指周期</strong>：同前。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body"><strong>执行周期（2 步）</strong>：<br/>① Ad(IR) → MAR（目标地址 X 先送 MAR 中转）<br/>② MAR → PC（X 装入 PC，下条指令从 X 开始取）</div></div>
  <div class="answer">JMP 执行阶段 2 步，不访存（操作数就是地址本身）。转移的本质就是改 PC。</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：取指周期算不算"访存次数"？</span>
  <p>题目若问"执行该指令访存几次"，通常指<strong>执行阶段</strong>的访存：LOAD/STORE 为 1 次，ADD/JMP 为 0 次。<br/>题目若问"该指令整个执行过程访存几次"或"访问存储器几次"，则<strong>要加上取指的那 1 次</strong>：LOAD 共 2 次，ADD 共 1 次。<strong>看清题干口径再答</strong>，这是最经典的陷阱。</p>
</div>

<h4 class="sub">5. 数据通路综合分析题（4 道）</h4>
<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">单总线结构执行 <strong>SUB R2, R3</strong>（(R2)−(R3)→R2），写出执行阶段步骤。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① R3 → Y；② R2 − Y → Z；③ Z → R2。共 3 拍，与加法对称（只是 ALU 做减法）。</div></div>
  <div class="step"><div class="step-num">题2</div><div class="step-body">单总线执行 <strong>ADD R1, (addr)</strong>（直接寻址，M[addr]+R1→R1），执行阶段几步、访存几次？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① Ad(IR)→MAR；② 读主存 M[MAR]→MDR；③ MDR→Y；④ R1 + Y → Z；⑤ Z → R1。共 5 步，访存 1 次。访存指令的地址要先取，故比纯寄存器加法多 2 步。</div></div>
  <div class="step"><div class="step-num">题3</div><div class="step-body">单总线执行 <strong>LOAD R0, (R1)</strong>（寄存器间接，M[(R1)]→R0），执行阶段步骤？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① R1 → MAR；② 读主存 M[MAR] → MDR；③ MDR → R0。共 3 步，访存 1 次。注意地址来自 R1（寄存器间接），故第一步是 R1→MAR 而非 Ad(IR)→MAR。</div></div>
  <div class="step"><div class="step-num">题4</div><div class="step-body">单总线执行 <strong>AND R4, R5</strong>，若不考虑取指，执行阶段最短几步？若题目要求写出含取指的完整流程共多少步？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">执行阶段 3 步（R5→Y；R4∧Y→Z；Z→R4）。完整流程 = 取指 4 步 + 执行 3 步 = 7 步。</div></div>
</div>

<h3 class="sub">四、双总线、三总线数据通路</h3>
<p>单总线最慢的原因是"单车道"：ALU 的两个输入和输出都要排队用一条路。多总线就是"多车道"，让操作数并行到达。</p>

<div class="figure">
  <svg viewBox="0 0 620 240" width="620" height="240" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">双总线与三总线数据通路对比</text>
    <!-- 双总线 -->
    <g font-size="11">
      <rect x="20" y="40" width="260" height="170" rx="8" fill="#f8f9fc" stroke="#8b93a7"/>
      <text x="150" y="60" text-anchor="middle" fill="#1d2a6b" font-weight="700">双总线（ALU 2 拍）</text>
      <line x1="40" y1="130" x2="260" y2="130" stroke="#2b3a8c" stroke-width="2.5"/><text x="270" y="134" font-size="9" fill="#2b3a8c">总线1</text>
      <line x1="40" y1="160" x2="260" y2="160" stroke="#e8783a" stroke-width="2.5"/><text x="270" y="164" font-size="9" fill="#e8783a">总线2</text>
      <rect x="90" y="70" width="70" height="34" fill="#e3f6ec" stroke="#1f9d63"/><text x="125" y="91" text-anchor="middle">寄存器组</text>
      <rect x="90" y="180" width="70" height="26" fill="#e9ecfb" stroke="#2b3a8c"/><text x="125" y="197" text-anchor="middle">ALU</text>
      <text x="150" y="205" font-size="10" fill="#5a6478">两操作数同时经两总线送ALU，结果存Z再送总线</text>
    </g>
    <!-- 三总线 -->
    <g font-size="11">
      <rect x="310" y="40" width="290" height="170" rx="8" fill="#f8f9fc" stroke="#8b93a7"/>
      <text x="455" y="60" text-anchor="middle" fill="#1d2a6b" font-weight="700">三总线（ALU 1 拍）</text>
      <line x1="330" y1="110" x2="570" y2="110" stroke="#2b3a8c" stroke-width="2.5"/><text x="580" y="114" font-size="9" fill="#2b3a8c">总线1</text>
      <line x1="330" y1="140" x2="570" y2="140" stroke="#e8783a" stroke-width="2.5"/><text x="580" y="144" font-size="9" fill="#e8783a">总线2</text>
      <line x1="330" y1="170" x2="570" y2="170" stroke="#1f9d63" stroke-width="2.5"/><text x="580" y="174" font-size="9" fill="#1f9d63">总线3</text>
      <rect x="380" y="70" width="70" height="34" fill="#e3f6ec" stroke="#1f9d63"/><text x="415" y="91" text-anchor="middle">寄存器组</text>
      <rect x="480" y="80" width="70" height="30" fill="#e9ecfb" stroke="#2b3a8c"/><text x="515" y="99" text-anchor="middle">ALU</text>
      <text x="455" y="200" font-size="10" fill="#5a6478">两输入总线+一输出总线，结果直接回写</text>
    </g>
  </svg>
  <div class="figure-caption">图 5.3.2　双总线与三总线结构</div>
</div>

<table class="cmp">
  <tr><th>结构</th><th>总线数</th><th>ALU 运算节拍</th><th>原因</th><th>代价</th></tr>
  <tr><td>单总线</td><td>1</td><td><strong>3</strong></td><td>送Y、运算存Z、Z写回都要排队用一条总线</td><td>最省硬件，最慢</td></tr>
  <tr><td>双总线</td><td>2</td><td><strong>2</strong></td><td>两操作数可同时经两总线进 ALU，结果先存 Z 再经总线写回</td><td>较快，需更多接口</td></tr>
  <tr><td>三总线</td><td>3</td><td><strong>1</strong></td><td>两输入总线 + 一输出总线，运算结果直接送出，一步完成</td><td>最快，硬件最复杂</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">核心结论（必记）</span>
  <p><strong>总线越多 → ALU 运算节拍越少 → 速度越快，但硬件越复杂、成本越高</strong>。单 3 / 双 2 / 三 1 这个对应关系是高频记忆点。实际机器常用双总线或三总线，用硬件复杂度换速度。</p>
</div>
      `,
    },

    /* ============== 5.4 控制器 ============== */
    {
      id: "sec-control",
      num: "5.4",
      title: "控制器：硬布线控制器与微程序控制器",
      kicker: "重点对比",
      lead: "控制器是 CPU 的“指挥中心”，负责产生所有控制信号。它有两种实现方式：硬布线（用电路直接算）和微程序（把信号编成程序存起来）。两者“一个快一个灵活”，对比是高频考点。",
      body: `
<h3 class="sub">一、控制器的基本功能</h3>
<p><strong>控制器</strong>是 CPU 的神经中枢，基本功能是<strong>协调和指挥整个计算机系统的操作</strong>——它决定"每一步该做什么"。具体职责有四：</p>
<ol class="fancy">
  <li><strong>取指令</strong>：发出取指控制信号，把指令从内存取到 IR。</li>
  <li><strong>分析指令</strong>：对 IR 中的指令译码，确定"是什么操作"和"操作数地址怎么形成"。</li>
  <li><strong>执行指令</strong>：按时间顺序产生一系列控制信号，指挥各部件完成指令规定的操作。</li>
  <li><strong>控制 I/O 与中断</strong>：响应中断请求、协调主机与 I/O 设备的操作。</li>
</ol>
<div class="callout tip">
  <span class="callout-title">类比：乐队指挥</span>
  <p>控制器就是乐队的指挥：他看乐谱（指令），知道哪个乐手（部件）在哪个小节（节拍）演奏什么音符（微操作），然后给出手势（控制信号）。乐手们不会自己决定何时演奏——全靠指挥发令。</p>
</div>

<h3 class="sub">二、控制器的组成</h3>
<ul class="fancy">
  <li><strong>程序计数器 PC</strong>、<strong>指令寄存器 IR</strong>、<strong>指令译码器 ID</strong>：负责取指令和分析指令。</li>
  <li><strong>时序发生器</strong>：产生节拍脉冲、机器周期等时序信号，提供"什么时候做"的时间基准。</li>
  <li><strong>操作控制器</strong>：根据指令、时序、状态产生控制信号——这是控制器的核心，分<strong>硬布线（组合逻辑）</strong>和<strong>微程序（存储逻辑）</strong>两种实现。</li>
  <li><strong>中断控制逻辑</strong>：处理中断请求。</li>
</ul>

<h3 class="sub">三、硬布线控制器（组合逻辑控制器）</h3>
<p><strong>硬布线控制器</strong>用<strong>组合逻辑电路（门电路）</strong>直接"算出"控制信号。它的核心思想是：<strong>每一个控制信号都可以看作指令、时序、状态这三类输入的逻辑函数</strong>，用一堆与门、或门、非门搭出来。</p>
<p style="text-align:center;font-size:16px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">控制信号 = f(指令操作码, 时序信号, 状态条件)</p>

<div class="figure">
  <svg viewBox="0 0 600 160" width="600" height="160" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="120" height="36" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="80" y="42" text-anchor="middle" font-size="11" fill="#d04444">指令操作码</text>
    <rect x="20" y="62" width="120" height="36" rx="5" fill="#fbf2dc" stroke="#c98a1e"/><text x="80" y="84" text-anchor="middle" font-size="11" fill="#c98a1e">时序信号</text>
    <rect x="20" y="104" width="120" height="36" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="80" y="126" text-anchor="middle" font-size="11" fill="#1f9d63">状态条件</text>
    <rect x="200" y="50" width="160" height="60" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="280" y="78" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">组合逻辑电路</text>
    <text x="280" y="96" text-anchor="middle" font-size="10" fill="#5a6478">(门电路阵列)</text>
    <rect x="420" y="50" width="150" height="60" rx="6" fill="#fdeee2" stroke="#e8783a"/>
    <text x="495" y="78" text-anchor="middle" font-size="12" fill="#cf6428" font-weight="700">控制信号输出</text>
    <text x="495" y="96" text-anchor="middle" font-size="10" fill="#5a6478">送各部件</text>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="140" y1="38" x2="198" y2="68"/><line x1="140" y1="80" x2="198" y2="80"/><line x1="140" y1="122" x2="198" y2="92"/>
      <line x1="360" y1="80" x2="418" y2="80"/>
    </g>
    <polygon points="418,80 412,76 412,84" fill="#5a6478"/>
  </svg>
  <div class="figure-caption">图 5.4.1　硬布线控制器原理</div>
</div>

<h4 class="sub">硬布线的设计步骤（理解"为什么修改难"）</h4>
<ol class="fancy">
  <li><strong>列出所有需要的控制信号</strong>：一条指令要什么信号、在哪个节拍发，全部罗列成一张"控制信号表"。</li>
  <li><strong>写逻辑表达式</strong>：把每个控制信号的产生条件写成布尔表达式，例如"信号 X = ADD指令 ∧ 节拍T2 ∨ LOAD指令 ∧ 节拍T3"。</li>
  <li><strong>实现电路</strong>：用门电路实现这些表达式，搭出组合逻辑网络。</li>
</ol>
<div class="callout warn">
  <span class="callout-title">为什么硬布线"修改难"？</span>
  <p>因为控制逻辑<strong>直接焊在电路里</strong>。如果以后想增加一条指令，就要重新设计逻辑表达式、重新布线——相当于给已经盖好的楼重新改承重墙。这也是它"规整性差、调试难"的根源。</p>
</div>

<p><strong>特点</strong>：</p>
<ul class="fancy">
  <li><strong>优点</strong>：纯硬件实现，<strong>速度快</strong>（信号由门电路直接产生，无需访存取微指令），适合 RISC。</li>
  <li><strong>缺点</strong>：设计复杂、<strong>修改扩充困难</strong>、规整性差、调试难。</li>
  <li>常用于<strong>指令系统简单、规整</strong>的机器（RISC）。</li>
</ul>

<h3 class="sub">四、微程序控制器</h3>
<p><strong>微程序控制器</strong>换了个思路——<strong>存储逻辑</strong>：既然控制信号很难用电路算，不如<strong>把"控制信号的集合"事先编成程序存起来</strong>，执行指令时一条条取出来用。</p>
<div class="callout tip">
  <span class="callout-title">类比：菜谱 vs 现场发挥</span>
  <p>硬布线像大厨现场凭经验决定每一步放什么调料（电路算）；微程序像照着菜谱做菜（微程序存在控存里，一步步照做）。菜谱的好处是：想加一道新菜，只需写一张新菜谱（改控存内容），不用重新装修厨房（不用改电路）。</p>
</div>

<p>基本做法：把每条机器指令的执行分解为若干<strong>微操作</strong>，每个时钟周期执行的一组微操作编码成一条<strong>微指令</strong>，一条机器指令对应一段<strong>微程序</strong>，所有微程序存放在<strong>控制存储器（控存 CM）</strong>中。执行机器指令时，从 CM 中逐条取出微指令执行。</p>

<div class="figure">
  <svg viewBox="0 0 620 200" width="620" height="200" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">微程序控制器结构</text>
    <rect x="20" y="45" width="90" height="40" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="65" y="69" text-anchor="middle" font-size="11" fill="#d04444" font-weight="700">IR(操作码)</text>
    <rect x="140" y="45" width="110" height="40" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="195" y="69" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">微地址形成部件</text>
    <rect x="140" y="110" width="110" height="40" rx="5" fill="#fbf2dc" stroke="#c98a1e"/><text x="195" y="134" text-anchor="middle" font-size="11" fill="#c98a1e" font-weight="700">顺序逻辑</text>
    <rect x="290" y="75" width="100" height="50" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="340" y="96" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">μAR</text><text x="340" y="113" text-anchor="middle" font-size="9" fill="#1f9d63">微地址寄存器</text>
    <rect x="420" y="75" width="100" height="50" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="470" y="96" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">控存 CM</text><text x="470" y="113" text-anchor="middle" font-size="9" fill="#cf6428">存微程序</text>
    <rect x="290" y="145" width="100" height="36" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="340" y="168" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">μIR</text>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="110" y1="65" x2="138" y2="65"/>
      <line x1="250" y1="65" x2="280" y2="95"/>
      <line x1="250" y1="130" x2="280" y2="110"/>
      <line x1="390" y1="100" x2="418" y2="100"/>
      <line x1="470" y1="125" x2="470" y2="163"/><line x1="470" y1="163" x2="392" y2="163"/>
      <line x1="340" y1="125" x2="340" y2="143"/>
    </g>
    <text x="470" y="195" text-anchor="middle" font-size="9" fill="#8b93a7">μIR 的微指令 → 译码 → 控制信号</text>
  </svg>
  <div class="figure-caption">图 5.4.2　微程序控制器基本结构</div>
</div>

<h4 class="sub">微程序控制器的工作流程（逐步）</h4>
<ol class="fancy">
  <li><strong>取机器指令</strong>：与一般 CPU 一样，先从主存取指令到 IR。</li>
  <li><strong>形成微地址</strong>：IR 中的操作码经<strong>微地址形成部件</strong>变换，得到该指令对应的微程序在控存中的<strong>入口微地址</strong>，送入 <strong>μAR（微地址寄存器）</strong>。</li>
  <li><strong>取微指令</strong>：按 μAR 中的地址从 <strong>控存 CM</strong> 读出微指令，送入 <strong>μIR（微指令寄存器）</strong>。</li>
  <li><strong>执行微指令</strong>：μIR 中的操作控制字段经译码产生<strong>控制信号</strong>，指挥各部件完成这组微操作。</li>
  <li><strong>确定下址</strong>：μIR 中的顺序控制字段（下址）或经顺序逻辑，确定下一条微指令的微地址 → 送回 μAR。</li>
  <li>重复步骤 3~5，直到这段微程序执行完，再取下一条机器指令。</li>
</ol>

<p><strong>特点</strong>：</p>
<ul class="fancy">
  <li><strong>优点</strong>：规整，<strong>修改扩充容易</strong>（新增指令只需在控存里加一段微程序），灵活性高，适合 CISC。</li>
  <li><strong>缺点</strong>：每条机器指令要<strong>访控存取微指令</strong>，<strong>速度较慢</strong>。</li>
  <li>控存 CM 一般用 <strong>ROM</strong>（只读，存放固定微程序），属于 <strong>CPU 内部</strong>存储器。</li>
</ul>

<h3 class="sub">五、硬布线与微程序控制器完整对比（8 项）</h3>
<table class="cmp">
  <tr><th>比较项</th><th>硬布线控制器</th><th>微程序控制器</th></tr>
  <tr><td>实现原理</td><td>组合逻辑电路（门电路）</td><td>存储逻辑（控存存微程序）</td></tr>
  <tr><td>控制信号来源</td><td>电路直接"算"出来</td><td>从控存"读"微指令再译码</td></tr>
  <tr><td>速度</td><td>快（无访控存开销）</td><td>慢（每条微指令要访控存）</td></tr>
  <tr><td>规整性</td><td>差，电路杂乱</td><td>好，规整清晰</td></tr>
  <tr><td>扩充/修改指令</td><td>困难（改电路布线）</td><td>容易（改控存内容）</td></tr>
  <tr><td>灵活性</td><td>低</td><td>高</td></tr>
  <tr><td>成本</td><td>硬件成本高、开发周期长</td><td>控存成本、开发周期短</td></tr>
  <tr><td>适用</td><td>RISC（指令简单规整）</td><td>CISC（指令复杂多样）</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">核心对比记忆</span>
  <p><strong>硬布线 = 速度快 + 修改难 + 适合 RISC</strong>；<strong>微程序 = 速度慢 + 修改易 + 适合 CISC</strong>。这与第四章 CISC/RISC 的联系点完全呼应：RISC 指令简单规整→硬布线；CISC 指令复杂→微程序。</p>
</div>

<div class="callout warn">
  <span class="callout-title">易错：控存 CM 的归属</span>
  <p>控存 CM 在 <strong>CPU 内部</strong>，存放<strong>微程序</strong>，属于 CPU 的组成部分，<strong>不是主存也不是 Cache</strong>。CM 一般用 ROM 实现（静态微程序），少数可改写的用 EPROM（动态微程序）。CM 容量 = 微指令条数 × 微指令字长。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>选择题常考：① 哪种控制器适合 RISC/CISC；② 哪种速度快/修改易；③ 控存在哪、用什么实现；④ 控制信号是不是"指令+时序+状态"的函数（硬布线是，微程序不是——微程序靠存储内容）。</p>
</div>
      `,
    },

    /* ============== 5.5 微程序控制器详解 ============== */
    {
      id: "sec-microprogram",
      num: "5.5",
      title: "微程序控制器：微指令格式与编码方式",
      kicker: "重点概念",
      lead: "微命令、微操作、微指令、微程序是层层嵌套的概念；水平型与垂直型微指令、直接编码与字段编码方式是常考辨析点。理解“一个微命令对应一个最小动作、一组微命令合成微指令”的层级关系是解题关键。",
      body: `
<h3 class="sub">一、基本概念（层层嵌套）</h3>
<p>微程序设计的核心是一组层层嵌套的概念。理解的关键是记住它们的<strong>包含关系</strong>：微命令是最小单位，若干个微命令组成微指令，若干个微指令组成微程序，一段微程序对应一条机器指令。</p>
<table class="cmp">
  <tr><th>概念</th><th>含义</th><th>通俗理解</th></tr>
  <tr><td>微命令</td><td>控制部件向执行部件发出的各种控制命令（最基本、不可再分）</td><td>一个"动作指令"，如"打开寄存器输出门"</td></tr>
  <tr><td>微操作</td><td>执行部件接受微命令后所执行的最基本操作</td><td>微命令的"执行结果"，与微命令一一对应</td></tr>
  <tr><td>微指令</td><td>一个微指令周期中同时发出的所有微命令的集合</td><td>一"批"同时做的动作，= 操作控制字段 + 顺序控制字段</td></tr>
  <tr><td>微程序</td><td>一系列微指令的有序集合</td><td>完成一条机器指令的"动作剧本"</td></tr>
  <tr><td>微地址</td><td>微指令在控存中的存放地址</td><td>微指令在"剧本库"中的位置</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 600 110" width="600" height="110" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">概念层级关系</text>
    <g font-size="11">
      <rect x="20" y="35" width="90" height="30" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="65" y="54" text-anchor="middle" fill="#d04444" font-weight="700">微命令</text>
      <rect x="135" y="35" width="90" height="30" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="180" y="54" text-anchor="middle" fill="#cf6428" font-weight="700">微指令</text>
      <rect x="255" y="35" width="90" height="30" rx="5" fill="#fbf2dc" stroke="#c98a1e"/><text x="300" y="54" text-anchor="middle" fill="#c98a1e" font-weight="700">微程序</text>
      <rect x="375" y="35" width="90" height="30" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="420" y="54" text-anchor="middle" fill="#1d2a6b" font-weight="700">机器指令</text>
      <rect x="495" y="35" width="90" height="30" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="540" y="54" text-anchor="middle" fill="#1f9d63" font-weight="700">指令系统</text>
    </g>
    <text x="300" y="90" text-anchor="middle" font-size="10" fill="#8b93a7">多个微命令→1条微指令；多条微指令→1段微程序→对应1条机器指令；多段微程序→指令系统</text>
  </svg>
  <div class="figure-caption">图 5.5.1　微程序设计的概念层级</div>
</div>

<div class="callout tip">
  <span class="callout-title">类比：剧本与演员</span>
  <p>微命令是"演员的一个动作"（抬左手）；微指令是"一个镜头里所有演员同时做的动作"；微程序是"一场戏的全部镜头"；机器指令是"整场演出"。演出（机器指令）由多场戏（微程序）构成，每场戏又由一个个镜头（微指令）构成。</p>
</div>

<h3 class="sub">二、微指令的格式</h3>
<p>一条微指令由两部分组成：</p>
<div class="figure" style="padding:14px;text-align:center">
  <svg viewBox="0 0 560 60" width="560" height="60" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="360" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="190" y="35" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">操作控制字段（微命令编码）</text>
    <rect x="370" y="10" width="180" height="40" fill="#fdeee2" stroke="#e8783a"/><text x="460" y="35" text-anchor="middle" font-size="13" fill="#cf6428" font-weight="700">顺序控制字段（下址）</text>
  </svg>
  <div class="figure-caption" style="margin-top:8px">图 5.5.2　微指令的基本格式</div>
</div>
<p><strong>操作控制字段</strong>指出本微指令要发出哪些微命令（"做什么"）；<strong>顺序控制字段</strong>指出下一条微指令的地址怎么来（"下一步去哪"）。</p>

<h3 class="sub">三、水平型与垂直型微指令</h3>
<table class="cmp">
  <tr><th>类型</th><th>编码方式</th><th>微指令字长</th><th>并行度</th><th>速度</th><th>微程序长度</th></tr>
  <tr><td>水平型</td><td>操作控制字段每位代表一个微命令（或分字段），一条微指令可同时定义多个并行微操作</td><td><strong>长</strong></td><td><strong>高</strong>（一次多个微操作并行）</td><td><strong>快</strong></td><td><strong>短</strong></td></tr>
  <tr><td>垂直型</td><td>类似机器指令，有微操作码字段，一条微指令只定义一种微操作</td><td><strong>短</strong></td><td><strong>低</strong>（一次一个微操作）</td><td><strong>慢</strong></td><td><strong>长</strong></td></tr>
</table>

<div class="callout key">
  <span class="callout-title">水平型 vs 垂直型（对比记忆）</span>
  <p><strong>水平型</strong>：字长、并行高、速度快、微程序短——像"一张纸写满多条命令"，一次执行多件事。<br/><strong>垂直型</strong>：字短、并行低、速度慢、微程序长——像"一行只写一条命令"，一次只做一件事。<br/>口诀：<strong>"水平长快短程序，垂直短慢长程序"</strong>。</p>
</div>

<h3 class="sub">四、微命令的编码方式（三种都考）</h3>

<h4 class="sub">1. 直接编码（直接控制）</h4>
<p>操作控制字段<strong>每一位直接对应一个微命令</strong>：该位为 1 就发出对应微命令，为 0 就不发。n 个微命令需要 n 位。</p>
<ul class="fancy">
  <li><strong>优点</strong>：简单直观、并行性最强（任何位组合都能同时发出多个微命令）。</li>
  <li><strong>缺点</strong>：微指令字太长——微命令一多，微指令就非常宽。</li>
</ul>

<h4 class="sub">2. 字段直接编码</h4>
<p>把<strong>互斥的微命令</strong>（永远不会同时发出的，如"寄存器左移"和"寄存器右移"）分在同一字段，每个字段经<strong>译码</strong>后产生一个微命令。这样 n 个互斥微命令只需 ⌈log₂(n+1)⌉ 位。</p>

<div class="figure">
  <svg viewBox="0 0 600 150" width="600" height="150" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">字段直接编码示例</text>
    <g font-size="11">
      <rect x="40" y="40" width="80" height="30" fill="#fbe6e6" stroke="#d04444"/><text x="80" y="59" text-anchor="middle" fill="#d04444">字段A(3位)</text>
      <rect x="140" y="40" width="80" height="30" fill="#fdeee2" stroke="#e8783a"/><text x="180" y="59" text-anchor="middle" fill="#cf6428">字段B(3位)</text>
      <rect x="240" y="40" width="80" height="30" fill="#fbf2dc" stroke="#c98a1e"/><text x="280" y="59" text-anchor="middle" fill="#c98a1e">字段C(2位)</text>
      <text x="350" y="59" font-size="10" fill="#5a6478">各字段分别译码</text>
      <text x="80" y="95" text-anchor="middle" font-size="10" fill="#d04444">000 空 / 001..111 微命令</text>
      <text x="180" y="95" text-anchor="middle" font-size="10" fill="#cf6428">互斥微命令同字段</text>
      <text x="280" y="95" text-anchor="middle" font-size="10" fill="#c98a1e">每段留1个空操作</text>
    </g>
    <text x="300" y="125" text-anchor="middle" font-size="10" fill="#8b93a7">字段直接编码：互斥微命令合段，节省位数；每个字段译码后只产生1个微命令</text>
  </svg>
  <div class="figure-caption">图 5.5.3　字段直接编码方式</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：字段编码的"留空"（必考计算）</span>
  <p>字段直接编码中，一个 k 位字段有 2ᵏ 个编码，但<strong>必须留一个编码表示"本字段不发出任何微命令"</strong>（NOP，空操作），所以一个 k 位字段最多表示 <strong>2ᵏ − 1</strong> 个互斥微命令。<br/><strong>反推公式</strong>：要表示 n 个互斥微命令，字段位数 k 需满足 2ᵏ − 1 ≥ n，即 k = ⌈log₂(n+1)⌉。漏掉"+1 留空"是最常见的错误。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">某字段要表示 5 个互斥微命令，需要几位？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">需留 1 个空操作，共需 2ᵏ − 1 ≥ 5 → 2ᵏ ≥ 6 → k = 3 位（2³=8 个编码，7 个微命令+1 空，够用）。<strong>注意不是 ⌈log₂5⌉=3 的巧合，而是 ⌈log₂(5+1)⌉=3</strong>；若问 4 个微命令，⌈log₂(4+1)⌉=3 位（而非 ⌈log₂4⌉=2 位！2 位只有 2²−1=3 个，不够）。</div></div>
  <div class="step"><div class="step-num">例2</div><div class="step-body">某机有 3 组互斥微命令，分别有 5、8、12 个微命令，各字段至少几位？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① 5 个 → ⌈log₂6⌉ = 3 位；② 8 个 → ⌈log₂9⌉ = 4 位；③ 12 个 → ⌈log₂13⌉ = 4 位。三段共 3+4+4 = 11 位（若直接编码要 5+8+12 = 25 位，字段编码省了近一半）。</div></div>
</div>

<h4 class="sub">3. 字段间接编码</h4>
<p>一个字段的微命令还<strong>需要另一字段的取值来解释</strong>。比如字段 A 是"操作类型"，字段 B 是"具体对象"，B 的含义随 A 变化。这样能进一步缩短字长，但解释复杂、译码速度下降、并行度也降低。</p>
<div class="callout tip">
  <span class="callout-title">三种编码方式对比</span>
  <p><strong>直接编码</strong>：每位一个命令，最宽、最快、并行最强。<br/><strong>字段直接编码</strong>：互斥合段，变窄、稍慢。<br/><strong>字段间接编码</strong>：借字段互释，更窄、更慢。<br/>发展趋势：<strong>越来越省位数，但越来越复杂、越来越慢</strong>。</p>
</div>

<h3 class="sub">五、微地址的形成方式（至少 5 种）</h3>
<p>下一条微指令的地址（微地址）如何确定？有这几种形成方式：</p>
<ol class="fancy">
  <li><strong>由机器指令操作码形成</strong>：取指后，根据 IR 中操作码经微地址形成部件产生该指令微程序的<strong>入口地址</strong>（每条机器指令对应一段微程序，入口固定）。</li>
  <li><strong>增量计数器法（顺序执行）</strong>：μAR + 1，类似 PC 自动加 1，顺序执行下一条微指令。最简单常用。</li>
  <li><strong>下址字段法（显式给出）</strong>：微指令的顺序控制字段直接存放<strong>下一条微指令的地址</strong>，灵活但占位多。</li>
  <li><strong>分支转移</strong>：由转移条件（如状态标志）修改部分微地址位，实现微指令的条件转移（类似机器指令的条件转移）。</li>
  <li><strong>测试网络</strong>：由硬件状态（测试源）决定分支去向，常用于多路分支。</li>
  <li><strong>微程序入口/子程序返回</strong>：微程序也可有"子程序"（如公共取指微程序），用 μPC 压栈/弹栈实现微调用与返回。</li>
</ol>

<h3 class="sub">六、微指令的执行方式</h3>
<table class="cmp">
  <tr><th>方式</th><th>含义</th><th>特点</th></tr>
  <tr><td>串行执行</td><td>一条微指令执行完，才取下一条（取微指令与执行微指令不重叠）</td><td>控制简单，速度慢</td></tr>
  <tr><td>并行执行（重叠）</td><td>取第 i+1 条微指令与执行第 i 条微指令同时进行（流水）</td><td>速度快，需判断分支是否影响已取的微指令</td></tr>
</table>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>微程序考点集中在：① 概念层级（微命令→微指令→微程序）；② 水平/垂直型对比；③ 字段编码位数计算（<strong>留空操作</strong>）；④ 微指令字长计算；⑤ 微地址形成方式。务必记住"字段编码留空"和"水平型字长长微程序短"。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某微程序控制器，微命令总数 80 个，其中互斥微命令分 4 组（各 12、15、18、35 个），采用字段直接编码；微程序共 200 条微指令，控存按字编址。求操作控制字段、顺序控制字段（用下址法）各多少位？微指令字长多少？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">操作控制字段：各组取 ⌈log₂(n+1)⌉。12个→4位；15个→4位；18个→5位；35个→6位。合计 4+4+5+6 = <strong>19 位</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">顺序控制字段（下址法）：要能寻址 200 条微指令，需 ⌈log₂200⌉ = <strong>8 位</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">微指令字长 = 操作控制字段 + 顺序控制字段 = 19 + 8 = <strong>27 位</strong>。控存容量 = 200 × 27 位。</div></div>
  <div class="answer">操作控制字段 19 位、下址 8 位、微指令字长 27 位。若用直接编码，操作控制字段要 80 位——字段编码显著节省。</div>
</div>
      `,
    },

    /* ============== 5.6 指令流水线 ============== */
    {
      id: "sec-pipeline",
      num: "5.6",
      title: "指令流水线（一）：基本原理与性能指标",
      kicker: "全书重中之重",
      lead: "指令流水线是第五章乃至全书占分最高的部分。它的思想、时空图、以及吞吐率/加速比/效率的计算是必考内容。本节先从“为什么能加速”讲起，再逐步推导全部性能公式并配例题。",
      body: `
<h3 class="sub">一、流水线的基本概念——为什么能加速？</h3>
<p><strong>指令流水线</strong>是把一条指令的执行过程分成若干个子过程（段），每个子过程由<strong>独立的功能部件</strong>完成，让<strong>多条指令在不同段中重叠（并行）执行</strong>。</p>
<div class="callout tip">
  <span class="callout-title">类比：工厂流水线（为什么重叠能加速）</span>
  <p>想象组装一辆汽车：若不流水线，一辆车要依次经过所有工位装完再装下一辆，装配线大部分时间在"空等"。流水线的做法是<strong>每个工位同时工作</strong>——工位1在装A车的发动机时，工位2同时在装A车的轮胎，工位3在装B车的发动机……<strong>每个工位每时每刻都在干活，没有人闲着</strong>。<br/>指令流水线同理：CPU 有取指、译码、执行等专用部件，理想情况下<strong>每个时钟周期所有部件都在处理不同指令</strong>，CPU 的利用率翻倍，吞吐率（单位时间完成的指令数）大幅提高。<br/>这就是<strong>时间并行性</strong>：不是"一条指令变快了"，而是"同时有很多条指令在推进"。单条指令的延迟没变（甚至略增），但<strong>吞吐量</strong>大大增加。</p>
</div>

<p>注意区分两个概念：<strong>延迟（latency）</strong>是一条指令从取指到完成的时间；<strong>吞吐率（throughput）</strong>是单位时间完成的指令数。流水线牺牲不了延迟（甚至因分段略有增加），但能成倍提高吞吐率——这正是流水线的价值。</p>

<h3 class="sub">二、五级流水线的五个阶段</h3>
<p>典型的五级流水线把指令执行分为 5 个段，每段由独立部件完成：</p>
<table class="cmp">
  <tr><th>段</th><th>名称</th><th>做什么</th></tr>
  <tr><td><strong>IF</strong></td><td>取指（Instruction Fetch）</td><td>按 PC 从指令存储器取指令到 IR；PC 加 1</td></tr>
  <tr><td><strong>ID</strong></td><td>译码（Instruction Decode）</td><td>译码指令；<strong>读寄存器文件</strong>（取操作数）；算立即数扩展</td></tr>
  <tr><td><strong>EX</strong></td><td>执行（Execute）</td><td>ALU 完成<strong>运算</strong>（加减逻辑）或<strong>计算访存地址</strong>（LOAD/STORE 用）</td></tr>
  <tr><td><strong>MEM</strong></td><td>访存（Memory）</td><td>访问数据存储器——<strong>只有 LOAD/STORE 真正访存</strong>，其他指令此段空闲</td></tr>
  <tr><td><strong>WB</strong></td><td>写回（Write Back）</td><td>把结果<strong>写回寄存器文件</strong></td></tr>
</table>
<div class="callout key">
  <span class="callout-title">关键认识：不是每条指令都用满 5 个段</span>
  <p>① ADD 类运算指令：IF→ID→EX→WB（MEM 段空转，因为不访存）。<br/>② LOAD 指令：IF→ID→EX(算地址)→MEM(访存)→WB（全 5 段）。<br/>③ STORE 指令：IF→ID→EX(算地址)→MEM(访存)（不写回寄存器，WB 段空转）。<br/>④ 即便如此，在流水线中每条指令仍占用 5 个时钟周期的时间槽——空闲的段就"空转"，这就是效率损失的一种来源。</p>
</div>

<h3 class="sub">三、时空图：流水线到底怎么跑</h3>
<div class="figure">
  <svg viewBox="0 0 620 240" width="620" height="240" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">五级流水线时空图（理想情况）</text>
    <g font-size="10" fill="#5a6478">
      <rect x="40" y="30" width="60" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="70" y="46" text-anchor="middle">指令</text>
      <rect x="100" y="30" width="80" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="140" y="46" text-anchor="middle">T1</text>
      <rect x="180" y="30" width="80" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="220" y="46" text-anchor="middle">T2</text>
      <rect x="260" y="30" width="80" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="300" y="46" text-anchor="middle">T3</text>
      <rect x="340" y="30" width="80" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="380" y="46" text-anchor="middle">T4</text>
      <rect x="420" y="30" width="80" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="460" y="46" text-anchor="middle">T5</text>
      <rect x="500" y="30" width="80" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="540" y="46" text-anchor="middle">T6</text>
    </g>
    <g font-size="10">
      <rect x="40" y="54" width="60" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="70" y="70" text-anchor="middle">I1</text>
      <rect x="100" y="54" width="80" height="24" fill="#fbe6e6" stroke="#d04444"/><text x="140" y="70" text-anchor="middle" fill="#d04444" font-weight="700">IF</text>
      <rect x="180" y="54" width="80" height="24" fill="#fbf2dc" stroke="#c98a1e"/><text x="220" y="70" text-anchor="middle" fill="#c98a1e" font-weight="700">ID</text>
      <rect x="260" y="54" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="300" y="70" text-anchor="middle" fill="#1f9d63" font-weight="700">EX</text>
      <rect x="340" y="54" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="380" y="70" text-anchor="middle" fill="#cf6428" font-weight="700">MEM</text>
      <rect x="420" y="54" width="80" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="460" y="70" text-anchor="middle" fill="#1d2a6b" font-weight="700">WB</text>
    </g>
    <g font-size="10">
      <rect x="40" y="78" width="60" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="70" y="94" text-anchor="middle">I2</text>
      <rect x="180" y="78" width="80" height="24" fill="#fbe6e6" stroke="#d04444"/><text x="220" y="94" text-anchor="middle" fill="#d04444" font-weight="700">IF</text>
      <rect x="260" y="78" width="80" height="24" fill="#fbf2dc" stroke="#c98a1e"/><text x="300" y="94" text-anchor="middle" fill="#c98a1e" font-weight="700">ID</text>
      <rect x="340" y="78" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="380" y="94" text-anchor="middle" fill="#1f9d63" font-weight="700">EX</text>
      <rect x="420" y="78" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="460" y="94" text-anchor="middle" fill="#cf6428" font-weight="700">MEM</text>
      <rect x="500" y="78" width="80" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="540" y="94" text-anchor="middle" fill="#1d2a6b" font-weight="700">WB</text>
    </g>
    <g font-size="10">
      <rect x="40" y="102" width="60" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="70" y="118" text-anchor="middle">I3</text>
      <rect x="260" y="102" width="80" height="24" fill="#fbe6e6" stroke="#d04444"/><text x="300" y="118" text-anchor="middle" fill="#d04444" font-weight="700">IF</text>
      <rect x="340" y="102" width="80" height="24" fill="#fbf2dc" stroke="#c98a1e"/><text x="380" y="118" text-anchor="middle" fill="#c98a1e" font-weight="700">ID</text>
      <rect x="420" y="102" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="460" y="118" text-anchor="middle" fill="#1f9d63" font-weight="700">EX</text>
      <rect x="500" y="102" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="540" y="118" text-anchor="middle" fill="#cf6428" font-weight="700">MEM</text>
    </g>
    <g font-size="10">
      <rect x="40" y="126" width="60" height="24" fill="#f8f9fc" stroke="#d2d6e3"/><text x="70" y="142" text-anchor="middle">I4</text>
      <rect x="340" y="126" width="80" height="24" fill="#fbe6e6" stroke="#d04444"/><text x="380" y="142" text-anchor="middle" fill="#d04444" font-weight="700">IF</text>
      <rect x="420" y="126" width="80" height="24" fill="#fbf2dc" stroke="#c98a1e"/><text x="460" y="142" text-anchor="middle" fill="#c98a1e" font-weight="700">ID</text>
      <rect x="500" y="126" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="540" y="142" text-anchor="middle" fill="#1f9d63" font-weight="700">EX</text>
    </g>
    <text x="310" y="180" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">流水线装满后，每个时钟周期完成一条指令（每周期产出一条）</text>
    <text x="310" y="205" text-anchor="middle" font-size="10" fill="#8b93a7">前 4 个周期（T1~T4）为装填过程；从 T5 起每周期完成一条指令</text>
    <text x="310" y="225" text-anchor="middle" font-size="10" fill="#8b93a7">n 条指令、k 段流水线，总时间 = (k + n − 1) × Δt</text>
  </svg>
  <div class="figure-caption">图 5.6.1　五级流水线时空图</div>
</div>

<div class="callout key">
  <span class="callout-title">读时空图的方法</span>
  <p>① 横向看时间（T1、T2…），纵向看指令（I1、I2…）。<br/>② 每个格子表示"某条指令在某时刻处于某段"。<br/>③ 理想情况下，每过一个时钟周期，所有指令都<strong>同时推进一段</strong>（整体向右下方移动一格）。<br/>④ T1~T4 是"装填期"（流水线逐步被填满），从 T5 起每周期出一条指令——<strong>装填时间 = (k−1)Δt</strong>。</p>
</div>

<h3 class="sub">四、性能指标公式的逐步推导（务必会推）</h3>
<p>设流水线段数 <code class="inline">k</code>，每段时间 <code class="inline">Δt</code>，执行 <code class="inline">n</code> 条指令。</p>

<h4 class="sub">1. 总时间 T = (k + n − 1) × Δt —— 为什么是 k+n−1？</h4>
<p><strong>推导</strong>：<br/>① 第一条指令要<strong>走完所有 k 段</strong>才完成，需要 k 个 Δt；<br/>② 此后流水线已经装满，<strong>每过一个 Δt 就完成一条</strong>指令；<br/>③ 剩下 n−1 条指令，每条再花 1 个 Δt，共 (n−1) 个 Δt。<br/>④ 总时间 = k·Δt + (n−1)·Δt = <strong>(k + n − 1) × Δt</strong>。<br/><strong>直观理解</strong>：前 k 个 Δt 是"装填"，之后每周期出一条。可以数时空图验证：n=4、k=5 时 T = (5+4−1) = 8 个时钟。</p>

<h4 class="sub">2. 吞吐率 TP = n / T</h4>
<p><strong>吞吐率</strong> = 单位时间完成的指令数 = 指令总数 ÷ 总时间。<br/>TP = n / T = n / [(k + n − 1)·Δt]。<br/><strong>当 n 很大</strong>（趋近无穷）时，装填时间 (k−1)Δt 相对总时间可以忽略，TP 趋近 <strong>TP_max = 1/Δt</strong>——即每 Δt 出一条，这是流水线的极限吞吐率。这个结论也说明：<strong>指令数越多，流水线越"划算"</strong>（装填成本摊薄）。</p>

<h4 class="sub">3. 加速比 S = (n·k·Δt) / T = nk / (k+n−1)</h4>
<p><strong>推导</strong>：<br/>① 不流水时，每条指令要 k 个 Δt（串行走完 k 段），n 条共 <strong>n·k·Δt</strong>；<br/>② 流水后总时间为 T = (k+n−1)·Δt；<br/>③ 加速比 = 不流水时间 / 流水时间 = n·k·Δt / [(k+n−1)·Δt] = <strong>nk/(k+n−1)</strong>。<br/><strong>极限</strong>：n→∞ 时 S → k。也就是说，理想情况下流水线的加速比最多等于段数 k（理论极限）。</p>

<h4 class="sub">4. 效率 E = S / k = n / (k+n−1)</h4>
<p><strong>效率（设备利用率）</strong> = 各部件实际工作时间 ÷ 总时间。<br/><strong>推导</strong>：时空图中，n 条指令共占 <strong>n·k</strong> 个格子（每段每个 Δt 一个格子），总时空区为 <strong>k × T/Δt</strong> 个格子。<br/>E = n·k / (k·T/Δt) = n·k / [k·(k+n−1)] = <strong>n/(k+n−1)</strong> = S/k。<br/><strong>意义</strong>：n→∞ 时 E → 1，说明流水线越长运行越"满负荷"；指令数少时效率低（大量时间在装填）。</p>

<div class="callout key">
  <span class="callout-title">四个公式汇总（必背）</span>
  <p>① 总时间：<strong>T = (k + n − 1)·Δt</strong><br/>② 吞吐率：<strong>TP = n/T</strong>；最大吞吐率 <strong>TP_max = 1/Δt</strong>（瓶颈段倒数）<br/>③ 加速比：<strong>S = nk/(k+n−1)</strong>；理论极限 S → k<br/>④ 效率：<strong>E = n/(k+n−1) = S/k</strong>；理论极限 E → 1</p>
</div>

<h3 class="sub">五、典型计算例题（6 道）</h3>

<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">5 段流水线，每段时间 Δt=1ns，执行 100 条指令。求总时间、吞吐率、加速比、效率。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① T = (k+n−1)·Δt = (5+100−1)×1 = <strong>104 ns</strong>。<br/>② TP = n/T = 100/104 ≈ <strong>0.962 条/ns</strong>；TP_max = 1/1 = 1 条/ns。<br/>③ 不流水时间 = 100×5×1 = 500ns；S = 500/104 ≈ <strong>4.81</strong>（接近理论极限 5）。<br/>④ E = n/(k+n−1) = 100/104 ≈ <strong>96.2%</strong>（也等于 S/k = 4.81/5）。</div></div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">4 段流水线执行 10 条指令，总时间 52ns。求每段时间 Δt。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">T = (k+n−1)·Δt → 52 = (4+10−1)·Δt = 13·Δt → <strong>Δt = 4ns</strong>。</div></div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">某 5 段流水线，已知其加速比为 4.5，问执行了多少条指令（设各段时间相等）？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">S = nk/(k+n−1) = 5n/(n+4) = 4.5 → 5n = 4.5n + 18 → 0.5n = 18 → <strong>n = 36 条</strong>。</div></div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例4</div><div class="step-body">5 段流水线每段 1ns，问至少执行多少条指令，吞吐率才能达到最大吞吐率的 90%？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">TP = n/[(n+4)·1]，TP_max = 1。要求 n/(n+4) ≥ 0.9 → n ≥ 0.9n + 3.6 → 0.1n ≥ 3.6 → <strong>n ≥ 36 条</strong>。</div></div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例5</div><div class="step-body">6 段流水线，执行 200 条指令，每段时间 2ns。求效率 E。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">E = n/(k+n−1) = 200/(6+200−1) = 200/205 ≈ <strong>97.6%</strong>。（时间无关，效率只取决于 n 与 k 的比值）</div></div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例6</div><div class="step-body">不流水机器执行某程序需 200ns（每条指令 5 段各 1ns 串行共 5ns×40 条）。改用 5 段流水线后执行同样 40 条指令，总时间、加速比、吞吐率各多少？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① T = (5+40−1)×1 = <strong>44ns</strong>。<br/>② S = 200/44 ≈ <strong>4.55</strong>。<br/>③ TP = 40/44 ≈ <strong>0.909 条/ns</strong>。</div></div>
</div>

<h3 class="sub">六、瓶颈段及其处理</h3>
<p>前面假设各段时间相等。实际中<strong>各段速度往往不同</strong>，此时<strong>最长的段（瓶颈段）决定整个流水线的节拍</strong>：所有段都按瓶颈段的时间"走一步"，短段做完后只能空等。</p>
<div class="callout warn">
  <span class="callout-title">易错：总时间用哪个 Δt？</span>
  <p>各段时间不等时，<strong>流水周期取最长段的时间（瓶颈时间 Δt_b）</strong>，总时间 T = (k + n − 1)·Δt_b，最大吞吐率 TP_max = 1/Δt_b。<strong>绝不能用平均时间或最短时间</strong>——短段必须等长段，这是流水线同步的本质。</p>
</div>

<h4 class="sub">解决瓶颈的两种方法</h4>
<ol class="fancy">
  <li><strong>细分瓶颈段</strong>：把最长的段再拆成几个更小的段（增加段数），让各段时间接近。代价是段数增加、流水寄存器增多、控制更复杂。</li>
  <li><strong>重复设置瓶颈段部件</strong>：把瓶颈段的功能部件复制几份（如设 2 个访存部件），让多个请求并行处理。代价是硬件加倍。</li>
</ol>

<div class="solution">
  <div class="step"><div class="step-num">例7</div><div class="step-body">4 段流水线，各段时间 2ns、2ns、3ns、2ns。求瓶颈段、最大吞吐率、10 条指令总时间。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① 瓶颈段 = 最长的第 3 段 = <strong>3ns</strong>。<br/>② TP_max = 1/3 ≈ <strong>0.333 条/ns</strong>（不是 1/2）。<br/>③ T = (4+10−1)×3 = 13×3 = <strong>39ns</strong>。</div></div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例8</div><div class="step-body">5 段流水线各段时间 3ns、3ns、3ns、5ns、3ns，执行 50 条指令。若把第 4 段（5ns）细分为 3ns+2ns 两段（总段数变 6），加速比变化多少？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">细分前：T₁ = (5+50−1)×5 = 270ns。<br/>细分后：T₂ = (6+50−1)×5… 等等，细分后最长段仍可能是 3ns 或 2ns，瓶颈取 3ns：T₂ = (6+50−1)×3 = 165ns。<br/>加速比提升 = 270/165 ≈ <strong>1.64 倍</strong>。可见细分瓶颈段收益显著。</div></div>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>性能计算是流水线第一类高频题。牢记四个公式，尤其<strong>T = (k+n−1)Δt</strong> 和<strong>最大吞吐率 = 1/瓶颈段</strong>。n 较大时装填时间 (k−1)Δt 占比小，吞吐率接近最大值、加速比接近 k、效率接近 1。</p>
</div>
      `,
    },

    /* ============== 5.7 流水线冒险 ============== */
    {
      id: "sec-hazard",
      num: "5.7",
      title: "指令流水线（二）：流水线冒险及其处理",
      kicker: "全书重中之重",
      lead: "流水线并非总能理想运行——结构、数据、控制三类冒险会迫使流水线停顿，损失性能。理解每类冒险的成因与解决办法（转发、停顿、分支预测）是考试核心难点，也是每年必考的大题来源。",
      body: `
<h3 class="sub">一、流水线冒险概述</h3>
<p><strong>冒险（hazard，又称冲突）</strong>是流水线中阻碍"下一条指令在下一时钟周期正常执行"的情况。一旦发生冒险，流水线只能<strong>停顿（stall，插入气泡 bubble）</strong>，空转一个或多个周期，吞吐率下降。</p>
<div class="callout tip">
  <span class="callout-title">类比：装配线缺零件</span>
  <p>流水线冒险就像工厂装配线"卡壳"：工位3需要工位2刚加工完的零件，但零件还没送到（数据冒险）；或者两条装配线同时要用电焊机而只有一台（结构冒险）；或者图纸临时改了工艺顺序（控制冒险）。卡壳时整条线只能停下来等。</p>
</div>
<p>冒险有三种：</p>
<ul class="fancy">
  <li><strong>结构冒险（Structural Hazard）</strong>：硬件资源冲突——部件不够用。</li>
  <li><strong>数据冒险（Data Hazard）</strong>：数据依赖冲突——结果还没算出来。</li>
  <li><strong>控制冒险（Control Hazard）</strong>：转移指令改变执行顺序——取错指令。</li>
</ul>

<h3 class="sub">二、结构冒险（资源冲突）</h3>
<p>多条指令在同一时钟周期<strong>争用同一个硬件部件</strong>时发生结构冒险。</p>
<p><strong>典型场景</strong>：若<strong>指令和数据共用一个存储器</strong>（冯·诺依曼结构），则某条指令的 <strong>MEM 段</strong>（访存取数据）和另一条指令的 <strong>IF 段</strong>（访存取指令）可能在同一周期都要访存——而存储器一次只能服务一个请求，冲突！</p>

<div class="figure">
  <svg viewBox="0 0 580 170" width="580" height="170" xmlns="http://www.w3.org/2000/svg">
    <text x="290" y="20" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">结构冒险示例：IF 与 MEM 争用同一存储器</text>
    <g font-size="10">
      <rect x="40" y="35" width="40" height="22" fill="#f8f9fc" stroke="#d2d6e3"/><text x="60" y="50" text-anchor="middle">I1</text>
      <rect x="80" y="35" width="60" height="22" fill="#fbe6e6" stroke="#d04444"/><text x="110" y="50" text-anchor="middle">IF</text>
      <rect x="140" y="35" width="60" height="22" fill="#fbf2dc" stroke="#c98a1e"/><text x="170" y="50" text-anchor="middle">ID</text>
      <rect x="200" y="35" width="60" height="22" fill="#e3f6ec" stroke="#1f9d63"/><text x="230" y="50" text-anchor="middle">EX</text>
      <rect x="260" y="35" width="60" height="22" fill="#fdeee2" stroke="#e8783a"/><text x="290" y="50" text-anchor="middle">MEM</text>
      <rect x="320" y="35" width="60" height="22" fill="#e9ecfb" stroke="#2b3a8c"/><text x="350" y="50" text-anchor="middle">WB</text>
      <rect x="40" y="62" width="40" height="22" fill="#f8f9fc" stroke="#d2d6e3"/><text x="60" y="77" text-anchor="middle">I4</text>
      <rect x="260" y="62" width="60" height="22" fill="#fbe6e6" stroke="#d04444"/><text x="290" y="77" text-anchor="middle">IF</text>
    </g>
    <circle cx="290" cy="43" r="14" fill="none" stroke="#d04444" stroke-width="2"/>
    <text x="400" y="47" font-size="11" fill="#d04444" font-weight="700">冲突！</text>
    <text x="400" y="77" font-size="10" fill="#d04444">I4 取指 与 I1 访存 争用存储器</text>
    <text x="290" y="120" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">解决办法：指令与数据分离（哈佛结构）/ 资源重复设置</text>
    <text x="290" y="145" text-anchor="middle" font-size="10" fill="#8b93a7">或让后一条指令停顿一拍，错开访存时间</text>
  </svg>
  <div class="figure-caption">图 5.7.1　结构冒险及处理</div>
</div>

<p><strong>解决办法</strong>：</p>
<ol class="fancy">
  <li><strong>资源重复</strong>：把指令存储器和数据存储器分开（<strong>哈佛结构</strong>），IF 和 MEM 各用各的，彻底消除冲突。现代 CPU 普遍采用指令 Cache + 数据 Cache 分离。</li>
  <li><strong>停顿</strong>：让后一条指令（IF 段）<strong>停顿一拍</strong>，等前一条的 MEM 访存完成再取指。代价是损失一个周期。</li>
</ol>

<h3 class="sub">三、数据冒险（数据依赖）</h3>
<p>后一条指令需要前一条指令的运算结果，而结果<strong>还没写回寄存器</strong>时发生数据冒险。</p>
<table class="cmp">
  <tr><th>类型</th><th>含义</th><th>符号</th><th>顺序流水线中？</th></tr>
  <tr><td>写后读 (RAW)</td><td>后指令读前指令要写的结果（真数据依赖）</td><td>RAW</td><td><strong>发生</strong>（最常见）</td></tr>
  <tr><td>读后写 (WAR)</td><td>后指令写前指令要读的单元（反相关）</td><td>WAR</td><td>不发生</td></tr>
  <tr><td>写后写 (WAW)</td><td>两条指令写同一单元，顺序错乱（输出相关）</td><td>WAW</td><td>不发生</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">为什么顺序流水线只有 RAW？</span>
  <p>顺序流水线中，指令<strong>按顺序发射、按顺序完成</strong>：<br/>① 每条指令的<strong>读寄存器</strong>都在 ID 段、按指令顺序进行——先执行的指令先读，后执行的后读，读的顺序不会乱，所以<strong>不会出现 WAR</strong>（后指令不可能比前指令先读）。<br/>② 每条指令的<strong>写寄存器</strong>都在 WB 段、也按顺序进行——先执行的先写，<strong>不会出现 WAW</strong>。<br/>③ 唯一的问题是 RAW：前指令<strong>写得太晚</strong>（WB 段），后指令<strong>读得太早</strong>（ID 段），结果还没写回就要读。<br/>因此考试默认讨论 <strong>RAW</strong>。WAR、WAW 只在<strong>乱序执行</strong>的超标量流水线中才出现。</p>
</div>

<h4 class="sub">RAW 冒险的时空图</h4>
<div class="figure">
  <svg viewBox="0 0 600 200" width="600" height="200" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">RAW 数据冒险：I2 需要 I1 的 R1 结果</text>
    <g font-size="10">
      <text x="20" y="45" font-size="10" fill="#1f2430">I1: ADD R1,R2,R3</text>
      <rect x="180" y="30" width="60" height="22" fill="#fbe6e6" stroke="#d04444"/><text x="210" y="45" text-anchor="middle">IF</text>
      <rect x="240" y="30" width="60" height="22" fill="#fbf2dc" stroke="#c98a1e"/><text x="270" y="45" text-anchor="middle">ID</text>
      <rect x="300" y="30" width="60" height="22" fill="#e3f6ec" stroke="#1f9d63"/><text x="330" y="45" text-anchor="middle">EX</text>
      <rect x="360" y="30" width="60" height="22" fill="#fdeee2" stroke="#e8783a"/><text x="390" y="45" text-anchor="middle">MEM</text>
      <rect x="420" y="30" width="60" height="22" fill="#e9ecfb" stroke="#2b3a8c"/><text x="450" y="45" text-anchor="middle" font-weight="700">WB(写R1)</text>
      <text x="20" y="85" font-size="10" fill="#1f2430">I2: SUB R4,R1,R5</text>
      <rect x="240" y="70" width="60" height="22" fill="#fbe6e6" stroke="#d04444"/><text x="270" y="85" text-anchor="middle">IF</text>
      <rect x="300" y="70" width="60" height="22" fill="#fbf2dc" stroke="#c98a1e"/><text x="330" y="85" text-anchor="middle" font-weight="700">ID(读R1)</text>
      <rect x="360" y="70" width="60" height="22" fill="#e3f6ec" stroke="#1f9d63"/><text x="390" y="85" text-anchor="middle">EX</text>
    </g>
    <circle cx="330" cy="81" r="14" fill="none" stroke="#d04444" stroke-width="2"/>
    <line x1="450" y1="52" x2="330" y2="80" stroke="#d04444" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="500" y="65" font-size="10" fill="#d04444">I2 在ID读R1，</text>
    <text x="500" y="80" font-size="10" fill="#d04444">但I1的WB还没写</text>
    <text x="300" y="125" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">解决：①数据旁路/转发  ②停顿（插入气泡）</text>
    <text x="300" y="150" text-anchor="middle" font-size="10" fill="#8b93a7">转发：I1 的 EX 段结果直接送 I2 的 EX 段，不等 WB 写回寄存器</text>
    <text x="300" y="175" text-anchor="middle" font-size="10" fill="#8b93a7">停顿：让 I2 在 ID 段等待，直到 I1 写回 R1 再读</text>
  </svg>
  <div class="figure-caption">图 5.7.2　RAW 数据冒险与解决</div>
</div>

<h4 class="sub">解决数据冒险的方法</h4>

<h5>① 数据旁路/转发（forwarding/bypassing）——优先方案</h5>
<p><strong>原理</strong>：I1 的结果在 <strong>EX 段末</strong>就由 ALU 算出来了，只是要等到 <strong>WB 段</strong>才写回寄存器。转发就是在 ALU 输出处加一条<strong>专用旁路</strong>，把结果<strong>直接送给需要它的后续指令</strong>，不必等写回寄存器再从寄存器读。</p>
<p><strong>能解决什么</strong>：相邻指令间的大部分 RAW 冒险——只要产生结果的时刻不晚于使用结果的时刻，转发就能"抢"到数据。</p>
<p><strong>代价</strong>：硬件增加（旁路网络 + 多路选择器），但<strong>不损失性能</strong>，因此是首选。</p>

<div class="callout warn">
  <span class="callout-title">Load-Use 冒险：转发也救不了，必须停顿（必考）</span>
  <p>若 I1 是 <strong>LOAD</strong> 指令，数据要等 <strong>MEM 段末</strong>才从内存读出；而紧跟的 I2 若<strong>立即</strong>需要这个数据（比如 I2 用 LOAD 的结果做加法），I2 的 EX 段和 I1 的 MEM 段<strong>同一周期</strong>——此时数据还没从内存出来，<strong>转发也来不及</strong>！<br/>这种 <strong>Load-Use 冒险</strong>必须<strong>停顿一拍</strong>（I2 在 ID 段多等一个周期）。<br/><strong>判断口诀</strong>：LOAD 之后紧跟"用其结果"的指令 → 必然停顿 1 拍。</p>
</div>

<h5>② 停顿（stall / 气泡 bubble）——兜底方案</h5>
<p>当转发无法解决（如 Load-Use）时，插入<strong>空操作周期（气泡）</strong>，让后指令等待。代价是<strong>损失性能</strong>（浪费一个或多个时钟周期）。</p>

<h5>③ 编译器优化（指令调度/重排）</h5>
<p>编译器<strong>调整指令顺序</strong>，把有依赖的指令尽量拉开距离，中间插入无依赖的指令，从根源上避免冒险。零硬件成本，是最"便宜"的优化。</p>

<h4 class="sub">数据冒险分析题（3 道）</h4>
<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">五级流水线，指令序列：<strong>I1: ADD R1,R2,R3　I2: SUB R4,R1,R5</strong>。I2 是否与 I1 有数据冒险？如何解决？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">I2 的 ID 段读 R1 时，I1 的结果在 EX 段末才出来、WB 段才写回，属于 <strong>RAW 冒险</strong>。但因 I1 是 ALU 运算指令（EX 段出结果），可用<strong>转发</strong>把 I1 的 EX 结果直接送给 I2 的 EX 段——<strong>无需停顿</strong>。</div></div>
  <div class="step"><div class="step-num">题2</div><div class="step-body">指令序列：<strong>I1: LOAD R1, [addr]　I2: ADD R2, R1, R3</strong>。是否有冒险？需要停顿几拍？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">这是典型 <strong>Load-Use 冒险</strong>：I1 的数据在 MEM 段末才出，I2 的 EX 段就要用，转发来不及。<strong>必须停顿 1 拍</strong>。</div></div>
  <div class="step"><div class="step-num">题3</div><div class="step-body">指令序列：<strong>I1: LOAD R1,[a]　I2: STORE R1,[b]　I3: ADD R2,R1,R3</strong>。分析各条指令间的冒险。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">I1→I2：LOAD 结果送 STORE，STORE 不需要"读寄存器运算"，它在 MEM 段直接存数据——I1 的 MEM 段和 I2 的 MEM 段错开，<strong>无冒险</strong>。<br/>I1→I3：LOAD 后两条指令才用（中间隔了 I2），I1 的 WB 已写完，<strong>无冒险</strong>。结论：只要"用数据"的指令不紧贴 LOAD，通常可避免 Load-Use 停顿。</div></div>
</div>

<h3 class="sub">四、控制冒险（转移冒险）</h3>
<p>遇到<strong>转移/跳转指令</strong>时，下一条指令的地址取决于转移结果，而转移结果要到<strong>执行阶段</strong>才确定。此时流水线已经<strong>预取了几条"错误路径"上的指令</strong>，必须作废，造成流水线断流。</p>
<div class="callout tip">
  <span class="callout-title">类比：走岔路口</span>
  <p>控制冒险就像开车到一个路口，导航（转移指令）要等车开到路口（EX 段）才知道往哪拐。但在到达之前，乘客（流水线）已经按"直行"猜着往前开了几步——发现要拐弯时，走错的路必须倒回来，白白耽误时间。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 600 170" width="600" height="170" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">控制冒险：转移指令使后续已取指令作废</text>
    <g font-size="10">
      <text x="20" y="45" fill="#1f2430">I1: JMP X</text>
      <rect x="100" y="30" width="50" height="22" fill="#fbe6e6" stroke="#d04444"/><text x="125" y="45" text-anchor="middle">IF</text>
      <rect x="150" y="30" width="50" height="22" fill="#fbf2dc" stroke="#c98a1e"/><text x="175" y="45" text-anchor="middle">ID</text>
      <rect x="200" y="30" width="50" height="22" fill="#e3f6ec" stroke="#1f9d63"/><text x="225" y="45" text-anchor="middle" font-weight="700">EX(决定目标)</text>
      <text x="20" y="75" fill="#8b93a7">I2(错)</text>
      <rect x="150" y="60" width="50" height="22" fill="#fbe6e6" stroke="#d04444" opacity="0.4"/><text x="175" y="75" text-anchor="middle" fill="#8b93a7">IF</text>
      <rect x="200" y="60" width="50" height="22" fill="#fbe6e6" stroke="#d04444" opacity="0.4"/><text x="225" y="75" text-anchor="middle" fill="#8b93a7">作废</text>
      <text x="20" y="105" fill="#8b93a7">I3(错)</text>
      <rect x="200" y="90" width="50" height="22" fill="#fbe6e6" stroke="#d04444" opacity="0.4"/><text x="225" y="105" text-anchor="middle" fill="#8b93a7">作废</text>
    </g>
    <text x="400" y="70" font-size="11" fill="#d04444" font-weight="700">I2、I3 已被取入流水线</text>
    <text x="400" y="90" font-size="11" fill="#d04444" font-weight="700">但 JMP 决定跳转 → 必须作废！</text>
    <text x="300" y="140" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">解决：①尽早判断转移 ②分支预测 ③延迟分支</text>
  </svg>
  <div class="figure-caption">图 5.7.3　控制冒险</div>
</div>

<h4 class="sub">解决控制冒险的四种方法</h4>

<h5>① 尽早判断转移（缩短冒险窗口）</h5>
<p>把转移条件判断和<strong>目标地址计算提前到 ID 段</strong>（甚至更早），这样错误预取的指令就少。例如五级流水线中，若转移在 EX 段才判断，会作废 2 条指令；提前到 ID 段判断，只作废 1 条。硬件上需要专门的比较器和加法器，代价是硬件增加。</p>

<h5>② 分支预测</h5>
<p>在转移指令还没确定结果前，<strong>预测是否跳转、跳到哪里</strong>，先按预测路径取指令。预测对则无损失，预测错则作废（代价是预测错时比不预测还糟一点——多取了错误指令）。</p>
<ul class="fancy">
  <li><strong>静态预测</strong>：固定规则，如"总是预测不跳转"、"向后转移预测跳转、向前转移预测不跳转"（循环通常向后跳）。实现简单，准确率一般。</li>
  <li><strong>动态预测</strong>：用<strong>分支历史表 BHT</strong>记录每条转移指令最近几次是否跳转，据此预测。还可结合"两位饱和计数器"提高准确率。现代 CPU 普遍采用，准确率可达 90%+。</li>
</ul>

<h5>③ 延迟转移（延迟槽）</h5>
<p>在转移指令后面安排<strong>1 个（或几个）延迟槽</strong>，延迟槽中的指令<strong>无论转移是否发生都会先执行完</strong>。编译器把"与转移无关的有用指令"填入延迟槽，把原本浪费的周期利用起来。</p>
<div class="callout tip">
  <span class="callout-title">延迟槽的三种填法（编译器优化）</span>
  <p>① 填入<strong>转移前的独立指令</strong>（最常用，无副作用）；② 从转移目标处<strong>复制</strong>一条指令（可能违反语义，需谨慎）；③ 从转移不发生时取一条（较少用）。<br/>注意：<strong>延迟槽指令必须无条件执行</strong>——这是延迟转移的前提。</p>
</div>

<h5>④ 预取目标</h5>
<p>在取转移指令的同时，<strong>并行预取转移目标处的指令</strong>（猜一个目标，通常是"顺序+跳转目标"两条都取）。若猜中目标则无缝衔接，猜错则丢弃。</p>

<div class="callout key">
  <span class="callout-title">三类冒险总结（必记）</span>
  <p>① <strong>结构冒险</strong>：资源争用 → 资源重复/停顿。<br/>② <strong>数据冒险（RAW）</strong>：数据依赖 → 转发/停顿/编译调度（<strong>Load-Use 必停顿</strong>）。<br/>③ <strong>控制冒险</strong>：转移指令 → 分支预测/延迟转移/尽早判断/预取目标。</p>
</div>

<h3 class="sub">五、含冒险停顿的性能计算（3 道）</h3>
<p>含冒险的流水线总时间 = <strong>理想时间 (k+n−1)Δt + 所有停顿拍数之和</strong>。</p>
<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">5 级流水线执行 10 条指令，其中 1 次 Load-Use 冒险（停顿 1 拍）、1 次转移（作废 2 拍）。求总时间。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">理想时间 = (5+10−1) = 14 拍；停顿 = 1 + 2 = 3 拍；总时间 = <strong>17 拍</strong>。</div></div>
</div>
<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">5 级流水线执行 100 条指令，其中 10 条是转移指令，每条转移在 EX 段判断、作废 2 条指令。求实际总时间与吞吐率。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">理想 = (5+100−1) = 104 拍；每条转移作废 2 拍 → 10×2 = 20 拍停顿；实际 = 104+20 = <strong>124 拍</strong>；TP = 100/124 ≈ 0.806 条/拍。</div></div>
</div>
<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">5 级流水线，40% 指令是转移指令，转移判断在 ID 段（作废 1 条），预测准确率 80%。求每执行 100 条指令的平均停顿拍数。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">转移指令 40 条；预测对（80%）= 32 条无停顿；预测错（20%）= 8 条 × 作废 1 拍 = 8 拍。平均停顿 = <strong>8 拍/100 条指令</strong>。</div></div>
</div>

<h3 class="sub">六、超标量与超流水线</h3>
<p>为了进一步提升性能，在基本流水线之上还有两种"升级"：</p>
<table class="cmp">
  <tr><th>技术</th><th>含义</th><th>并行类型</th><th>每周期出指令数</th><th>代价</th></tr>
  <tr><td>超标量（Superscalar）</td><td>配置<strong>多个功能部件</strong>（多个 ALU/访存部件），每周期<strong>同时发射/执行多条指令</strong></td><td><strong>空间并行</strong></td><td>2 条或更多（IPC>1）</td><td>需处理更多数据冒险（WAR/WAW 也会出现），硬件复杂</td></tr>
  <tr><td>超流水线（Superpipeline）</td><td>流水线<strong>分段更细</strong>（段数更多），提高主频，每周期仍出 1 条</td><td><strong>时间并行</strong></td><td>1 条（但时钟更快）</td><td>段间寄存器开销大，对冒险更敏感</td></tr>
  <tr><td>超标量超流水线</td><td>两者结合</td><td>时间+空间</td><td>每周期多条</td><td>最复杂</td></tr>
</table>

<div class="callout exam">
  <span class="callout-title">本章最高频考点</span>
  <p>流水线冒险是整章乃至全书占分最高的考点。务必掌握：① 三类冒险的<strong>成因与区别</strong>；② 数据冒险的<strong>转发 vs 停顿</strong>及 <strong>Load-Use 必停顿</strong>；③ 控制冒险的<strong>分支预测与延迟转移</strong>；④ 含停顿的<strong>流水线时间计算</strong>；⑤ 超标量（空间并行）与超流水线（时间并行）的区别。这些几乎每年必考。</p>
</div>

<div class="callout tip">
  <span class="callout-title">本章与全书的联系</span>
  <p>流水线"每段一个独立部件"的思想，正是第三章 Cache 与第五章数据通路的延伸：IF/MEM 段访存能否并行，取决于指令/数据存储器是否分离（对应结构冒险）；WB 写回时机与 ID 读寄存器时机的错位，是数据冒险的根源。把本章与数据通路、Cache 的知识串起来，才能从整体上理解 CPU 为什么这样设计。</p>
</div>
      `,
    },

  ],
}, { quiz: {
  questions: [
    /* ---- 5.1 CPU结构 ---- */
    {
      type: "choice", sec: "sec-cpu-struct",
      q: "下列寄存器中，对程序员可见的是？",
      options: ["PC", "IR", "通用寄存器", "MAR"],
      answer: 2,
      explain: "通用寄存器、ACC、PSW 是用户可见（编程可访问）的；PC、IR、MAR、MDR、暂存器是用户不可见的（对程序员透明）。注意 PSW 虽属运算器但可见。"
    },
    {
      type: "choice", sec: "sec-cpu-struct",
      q: "MAR 和 MDR 分别连接哪种总线？",
      options: [
        "MAR 连数据总线，MDR 连地址总线",
        "MAR 连地址总线，MDR 连数据总线",
        "两者都连地址总线",
        "两者都连数据总线"
      ],
      answer: 1,
      explain: "MAR（地址寄存器）连接地址总线，单向送地址给主存；MDR（数据寄存器）连接数据总线，双向读写主存数据。MAR 位数=地址线位数（决定寻址空间），MDR 位数=数据线位数=存储字长。"
    },
    {
      type: "tf", sec: "sec-cpu-struct",
      q: "PC、IR、MAR、MDR 都属于控制器，ALU、ACC、通用寄存器、PSW、暂存器都属于运算器。",
      answer: 0,
      explain: "正确。控制器由 PC、IR、MAR、MDR、指令译码器、时序发生器、操作控制器等组成；运算器由 ALU、ACC、通用寄存器、暂存器、PSW、移位器等组成。注意 PSW 属运算器但用户可见。"
    },
    {
      type: "choice", sec: "sec-cpu-struct",
      q: "CPU 的功能中，最基本的功能是？",
      options: ["数据加工", "指令控制", "时间控制", "操作控制"],
      answer: 1,
      explain: "指令控制（控制指令执行顺序）是 CPU 最基本的功能，保证程序按顺序执行。数据加工由 ALU 完成，操作控制产生控制信号，时间控制按时序发信号，但指令控制是 CPU 区别于其他部件的根本。"
    },

    /* ---- 5.2 指令执行 ---- */
    {
      type: "choice", sec: "sec-execute",
      q: "关于指令周期，下列说法正确的是？",
      options: [
        "所有指令都一定有取指、间址、执行、中断四个周期",
        "取指周期和执行周期是所有指令都有的",
        "间址周期对所有指令都存在",
        "中断周期是每条指令执行后必经的周期"
      ],
      answer: 1,
      explain: "取指周期和执行周期是所有指令必有的；间址周期只在操作数为间接寻址时才有；中断周期只在 CPU 响应中断时才有（不是每条指令都有）。"
    },
    {
      type: "tf", sec: "sec-execute",
      q: "取指周期结束后，PC 的内容自动加 1，指向下一条指令。",
      answer: 0,
      explain: "正确。取指周期把指令从主存取到 IR，同时 PC 自动加 1（加一个指令字长）指向下条指令，形成下条指令地址。这是顺序寻址的基础。"
    },
    {
      type: "choice", sec: "sec-execute",
      q: "某指令采用直接寻址，则该指令的指令周期包含？",
      options: [
        "取指周期 + 间址周期 + 执行周期",
        "取指周期 + 执行周期",
        "取指周期 + 执行周期 + 中断周期",
        "只有执行周期"
      ],
      answer: 1,
      explain: "直接寻址不需要间址周期（间址周期只在间接寻址时才有，用于取有效地址）。若无中断请求，则该指令周期 = 取指 + 执行。间址周期与间接寻址绑定。"
    },
    {
      type: "choice", sec: "sec-execute",
      q: "中断周期的主要操作是？",
      options: [
        "从主存取指令到 IR",
        "完成指令规定的运算",
        "保存断点（返回地址），设置中断服务程序入口地址到 PC",
        "取操作数有效地址"
      ],
      answer: 2,
      explain: "中断周期保存断点（把 PC 即返回地址写入内存/栈），再把中断服务程序入口地址送入 PC，转去执行中断服务程序。取指→取指周期，运算→执行周期，取有效地址→间址周期。"
    },

    /* ---- 5.3 数据通路 ---- */
    {
      type: "choice", sec: "sec-datapath",
      q: "单总线数据通路中，ALU 运算（如 ADD R0,R1）在执行阶段至少需要几个节拍？",
      options: ["1 个", "2 个", "3 个", "4 个"],
      answer: 2,
      explain: "单总线中 ALU 不能直接读写总线：①R1→Y（送暂存器）②R0+Y→Z（运算存Z）③Z→R0（结果写回），共 3 节拍。双总线需 2 节拍，三总线需 1 节拍。"
    },
    {
      type: "tf", sec: "sec-datapath",
      q: "数据通路中的 ALU 是组合逻辑电路，因此其输入输出端需要配暂存器。",
      answer: 0,
      explain: "正确。ALU 无寄存功能，输入端配 Y 暂存器存一个操作数，输出端配 Z 暂存器存结果。单总线中必须如此中转，否则数据无法稳定地经总线进出 ALU。"
    },
    {
      type: "choice", sec: "sec-datapath",
      q: "关于单总线、双总线、三总线数据通路，下列说法正确的是？",
      options: [
        "总线越多，ALU 运算所需节拍越多",
        "总线越多，速度越快但硬件越复杂",
        "三总线结构最简单",
        "单总线结构 ALU 运算只需 1 个节拍"
      ],
      answer: 1,
      explain: "总线越多，操作数可同时经多总线送 ALU，运算节拍越少（单3/双2/三1），速度越快，但硬件（总线、多路选择器）越复杂。三总线最快但最复杂，单总线最简单但最慢。"
    },

    /* ---- 5.4 控制器 ---- */
    {
      type: "choice", sec: "sec-control",
      q: "硬布线控制器和微程序控制器的主要区别在于？",
      options: [
        "硬布线用组合逻辑电路产生控制信号，微程序用存储逻辑（控存存微程序）",
        "硬布线速度慢，微程序速度快",
        "硬布线适合 CISC，微程序适合 RISC",
        "硬布线修改容易，微程序修改困难"
      ],
      answer: 0,
      explain: "硬布线用门电路（组合逻辑）直接产生控制信号，速度快但修改难，适合 RISC；微程序用控存存放微程序，速度慢但修改易，适合 CISC。B、C、D 都说反了。"
    },
    {
      type: "tf", sec: "sec-control",
      q: "控制存储器 CM 属于 CPU 内部，一般用 ROM 实现。",
      answer: 0,
      explain: "正确。控存 CM 在 CPU 内部，存放微程序，属于 CPU 组成部分（非主存非 Cache）。一般用 ROM（静态微程序，不可改）；少数可用 EPROM（动态微程序，可改）。CM 容量=微指令条数×微指令字长。"
    },
    {
      type: "choice", sec: "sec-control",
      q: "下列关于硬布线控制器的说法，错误的是？",
      options: [
        "控制信号是指令码、时序信号、状态条件的逻辑函数",
        "速度快，因为无需访存取微指令",
        "扩充修改指令系统容易",
        "适合指令系统简单规整的 RISC 机器"
      ],
      answer: 2,
      explain: "硬布线控制器的缺点正是修改扩充困难（改指令须改硬件电路）。其优点是速度快、适合 RISC。控制信号 = f(指令码, 时序, 状态) 是其原理。故 C 错误。"
    },

    /* ---- 5.5 微程序 ---- */
    {
      type: "choice", sec: "sec-microprogram",
      q: "关于微命令、微指令、微程序的关系，下列正确的是？",
      options: [
        "一条微指令对应一条机器指令",
        "一个微命令包含多条微指令",
        "一条机器指令对应一段微程序，微程序由若干微指令组成",
        "微程序和机器指令一一对应且等长"
      ],
      answer: 2,
      explain: "层级关系：多个微命令组成一条微指令，多条微指令组成一段微程序，一段微程序对应一条机器指令。故 C 对。A 错（微指令≠机器指令），B 错（微命令是最小单位，不含微指令）。"
    },
    {
      type: "choice", sec: "sec-microprogram",
      q: "水平型微指令与垂直型微指令相比，下列说法正确的是？",
      options: [
        "水平型微指令字较短，微程序较长",
        "水平型微指令字较长，微程序较短，并行度高速度快",
        "垂直型微指令并行度高于水平型",
        "两者无本质区别"
      ],
      answer: 1,
      explain: "水平型微指令一次定义多个并行微操作，字长长、微程序短、速度快；垂直型微指令一次只定义一个微操作，字长短、微程序长、速度慢。口诀“水平长快短程序”。"
    },
    {
      type: "choice", sec: "sec-microprogram",
      q: "采用字段直接编码，某字段需表示 5 个互斥的微命令，该字段至少需要几位？",
      options: ["2 位", "3 位", "4 位", "5 位"],
      answer: 1,
      explain: "字段直接编码需留一个编码作“不操作”（NOP），所以 k 位字段最多表示 2ᵏ−1 个微命令。5 个微命令需 2ᵏ−1≥5，即 2ᵏ≥6，k≥3，故需 3 位（2³=8 编码，7 个微命令+1空，够用）。"
    },
    {
      type: "tf", sec: "sec-microprogram",
      q: "微指令由操作控制字段和顺序控制字段两部分组成。",
      answer: 0,
      explain: "正确。操作控制字段指出本微指令要发出的微命令（微命令编码），顺序控制字段指出下一条微指令的地址（下址/微地址形成方式）。两者共同构成一条微指令。"
    },

    /* ---- 5.6 流水线性能 ---- */
    {
      type: "choice", sec: "sec-pipeline",
      q: "5 级流水线，每段时间 1ns，执行 10 条指令，总执行时间为？",
      options: ["10ns", "14ns", "15ns", "50ns"],
      answer: 1,
      explain: "T = (k + n − 1)×Δt = (5 + 10 − 1)×1 = 14ns。第一条指令走完全程 5 拍，之后每拍出一条，剩 9 条再 9 拍，共 14 拍。"
    },
    {
      type: "choice", sec: "sec-pipeline",
      q: "4 段流水线，各段时间为 1ns、2ns、1ns、2ns。该流水线的最大吞吐率为？",
      options: ["1 条/ns", "0.5 条/ns", "0.25 条/ns", "2 条/ns"],
      answer: 1,
      explain: "瓶颈段为最长段 2ns。最大吞吐率 = 1/瓶颈段时间 = 1/2ns = 0.5 条/ns。注意不是各段时间的倒数，而是最长（瓶颈）段的倒数。"
    },
    {
      type: "choice", sec: "sec-pipeline",
      q: "k 段流水线执行 n 条指令，加速比 S 的表达式为？",
      options: [
        "S = n / (k + n − 1)",
        "S = (n × k) / (k + n − 1)",
        "S = (k + n − 1) / n",
        "S = (k + n − 1) / (n × k)"
      ],
      answer: 1,
      explain: "不流水时间 = n×k×Δt，流水时间 = (k+n−1)×Δt，加速比 S = 不流水/流水 = (n×k)/(k+n−1)。当 n 很大时 S 趋近 k（理论最大加速比=段数）。"
    },
    {
      type: "tf", sec: "sec-pipeline",
      q: "流水线的效率 E = 加速比 S / 段数 k。",
      answer: 0,
      explain: "正确。E = (n×k×Δt)/(k×T) = (n×k×Δt)/(k×(k+n−1)Δt) = n/(k+n−1) = S/k。效率即设备利用率，等于加速比除以段数。n 很大时 E 趋近 1。"
    },

    /* ---- 5.7 流水线冒险 ---- */
    {
      type: "choice", sec: "sec-hazard",
      q: "在顺序流水线中，会发生的数据冒险类型是？",
      options: ["写后写 WAW", "读后写 WAR", "写后读 RAW", "三者都会发生"],
      answer: 2,
      explain: "顺序发射、顺序完成的单流水线中，只有写后读 RAW 会发生（后指令需要前指令还没写回的结果）。WAR、WAW 只在乱序执行的超标量流水线才出现。考试默认讨论 RAW。"
    },
    {
      type: "choice", sec: "sec-hazard",
      q: "解决数据冒险（RAW）最有效、不损失性能的方法是？",
      options: ["停顿（插入气泡）", "数据旁路/转发", "增加流水线段数", "降低时钟频率"],
      answer: 1,
      explain: "转发（旁路）把 ALU 结果直接经专用通路送给后续指令，不必等写回寄存器，不损失性能即可解决大部分 RAW 冒险。停顿会损失性能，是转发无法解决时的最后手段（如 Load-Use）。"
    },
    {
      type: "tf", sec: "sec-hazard",
      q: "Load-Use 数据冒险（LOAD 后紧跟立即使用其结果）即使采用转发也必须停顿一拍。",
      answer: 0,
      explain: "正确。LOAD 的数据在 MEM 段末才从内存读出，而后续指令在 EX 段就需要，即使转发也来不及（MEM 结果比 EX 需求晚）。故 Load-Use 必须停顿一拍，这是常考场景。"
    },
    {
      type: "choice", sec: "sec-hazard",
      q: "下列方法中，用于解决控制冒险（转移冒险）的是？",
      options: ["数据旁路/转发", "资源重复设置", "分支预测与延迟转移", "字段直接编码"],
      answer: 2,
      explain: "控制冒险由转移指令引起，解决方法包括：尽早判断转移、分支预测（静态/动态）、延迟转移（延迟槽）、预取目标。转发解决数据冒险，资源重复解决结构冒险，字段编码是微指令设计。"
    },
    {
      type: "choice", sec: "sec-hazard",
      q: "结构冒险（资源冲突）的典型原因是？",
      options: [
        "后指令需要前指令的结果",
        "转移指令改变执行顺序",
        "多条指令同一周期争用同一硬件部件",
        "指令系统过于复杂"
      ],
      answer: 2,
      explain: "结构冒险是硬件资源争用，如 IF 段取指令与 MEM 段取数据同周期争用同一存储器。解决：资源重复（指令/数据分离的哈佛结构）或停顿。A 是数据冒险，B 是控制冒险。"
    },
    {
      type: "choice", sec: "sec-hazard",
      q: "5 级流水线执行 20 条指令，理想情况下需 24 拍。若其中有 2 次 Load-Use 停顿（各 1 拍）和 1 次控制冒险停顿（2 拍），实际总时间为？",
      options: ["24 拍", "27 拍", "28 拍", "29 拍"],
      answer: 2,
      explain: "实际时间 = 理想时间 + 各类停顿之和 = 24 + (2×1) + (1×2) = 24 + 2 + 2 = 28 拍。流水线停顿造成的额外时间直接累加到理想时间上。"
    },
    {
      type: "tf", sec: "sec-hazard",
      q: "延迟转移技术中，延迟槽内的指令无论转移是否发生都会执行。",
      answer: 0,
      explain: "正确。延迟转移在转移指令后设延迟槽，延迟槽中的指令总是执行（不论转移与否），由编译器填入有用指令以利用原本会停顿的周期，从而消除控制冒险的停顿。"
    },

    /* ---- 综合 ---- */
    {
      type: "choice", sec: "sec-pipeline",
      q: "超标量流水线的特点是？",
      options: [
        "每个时钟周期只发射一条指令",
        "每个时钟周期同时发射/执行多条指令（配置多个功能部件）",
        "流水线分段更细以提高主频",
        "通过增加段数提高吞吐率"
      ],
      answer: 1,
      explain: "超标量配置多个功能部件，每周期同时发射执行多条指令，是空间并行技术。C、D 描述的是超流水线（时间并行，段数更多）。超标量需处理更多数据冒险。"
    },
    {
      type: "choice", sec: "sec-cpu-struct",
      q: "若某机存储器按字节编址，地址线 32 位，则 MAR 至少几位？MDR 位数与什么相等？",
      options: [
        "MAR 32 位，MDR = 存储字长 = 数据线位数",
        "MAR 16 位，MDR = 32 位",
        "MAR 32 位，MDR = 32 位（固定）",
        "MAR 由指令字长决定，MDR = 地址线位数"
      ],
      answer: 0,
      explain: "MAR 位数 = 地址线位数 = 32 位（决定可寻址空间 4GB）。MDR 位数 = 数据线位数 = 存储字长（取决于机器，不一定是 32，由数据线宽度决定）。两者位数不一定相同。"
    },
    {
      type: "tf", sec: "sec-control",
      q: "硬布线控制器的控制信号是由指令操作码、时序信号和状态条件共同决定的逻辑函数。",
      answer: 0,
      explain: "正确。硬布线控制器的核心原理：控制信号 = f(指令操作码, 时序信号, 状态反馈)。它用组合逻辑电路根据这三个输入直接产生各控制信号，速度快但修改难。"
    },
  ],
}.questions }, { hotspots: [
  { title:'流水线冒险', desc:'结构/数据/控制冒险的成因与处理(转发/停顿/预测)', lvl:'h' },
  { title:'流水线性能计算', desc:'吞吐率、加速比、效率公式与含停顿的时间计算', lvl:'h' },
  { title:'数据通路(单总线)', desc:'ALU运算3拍(送Y→运算存Z→写回)，单总线分时使用', lvl:'h' },
  { title:'硬布线vs微程序', desc:'速度/灵活性/修改难度/CPI对比，控制信号产生原理', lvl:'h' },
  { title:'CPU寄存器', desc:'PC/IR/MAR/MDR/PSW的归属、可见性、位数关系', lvl:'h' },
  { title:'指令周期', desc:'取指/间址/执行/中断四周期及各周期数据流', lvl:'m' },
  { title:'微指令格式', desc:'水平型(长指令多并行)vs垂直型(短指令少并行)微指令', lvl:'m' },
  { title:'超标量与超流水线', desc:'超标量=空间并行(IPC>1)、超流水线=时间并行(分段更细)', lvl:'m' },
  { title:'微命令编码', desc:'直接控制/字段直接/字段间接编码方式及互斥性', lvl:'l' },
  { title:'Load-Use冒险', desc:'Load指令后紧跟使用需额外停顿一拍(必考)', lvl:'h' },
] });
