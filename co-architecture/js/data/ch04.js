window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch04"] = Object.assign({
  meta: {
    title: "第四章 指令系统",
    subtitle: "计算机组成原理 · 408 考研精讲",
  },

  sections: [
    /* ============== 4.1 指令系统概述与指令格式 ============== */
    {
      id: "sec-overview",
      num: "4.1",
      title: "指令系统概述与指令格式",
      kicker: "章节引入",
      lead: "指令是机器执行操作的命令，指令系统是 CPU 能执行的全部指令集合。理解指令格式（操作码+地址码）是本章的基础。",
      body: `
<h3 class="sub">一、指令与指令系统</h3>
<p><strong>指令</strong>（又称机器指令）是计算机硬件能识别并直接执行的操作命令，是一串二进制代码。想象你在给一个"只听得懂二进制"的机器下达命令——你每说一句话，机器都要先查"这句话是什么意思"，这个"翻译表"就是指令系统。</p>
<p><strong>指令系统（指令集）</strong>是 CPU 能执行的所有指令的集合，它决定了计算机的基本功能，是<strong>计算机硬件和软件的主要接口</strong>。</p>

<div class="callout tip">
  <span class="callout-title">通俗理解：指令系统为什么是"软硬件接口"？</span>
  <p>程序员（或编译器）用<strong>指令</strong>来描述算法，硬件按<strong>指令</strong>来工作。指令系统就是双方约定的"共同语言"——软件只会说这种语言，硬件只听得懂这种语言。语言定得越丰富，软件写起来越省事，但硬件实现越复杂；语言定得越简单，硬件越轻松，但软件要费更多指令凑功能。这一对矛盾贯穿本章始终。</p>
</div>

<ul class="fancy">
  <li>指令系统是<strong>计算机系统结构</strong>的核心内容之一，体现了程序员可见的机器属性（哪些操作可用、哪些数据可操作）。</li>
  <li>同一系列机器通常有相同或兼容的指令系统（系列机思想），保证软件兼容——这正是"软件向下兼容"的硬件基础。</li>
</ul>

<h3 class="sub">二、指令格式</h3>
<p>一条指令由两部分组成：<strong>操作码（OP）</strong> + <strong>地址码（A）</strong>。打个比方，一条指令就像一张<strong>操作说明书</strong>：操作码是"做什么"，地址码是"对谁做、结果放哪"。</p>

<div class="figure">
  <svg viewBox="0 0 560 90" width="560" height="90" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="180" height="50" fill="#fbe6e6" stroke="#d04444" rx="6"/>
    <text x="110" y="42" text-anchor="middle" font-size="15" fill="#d04444" font-weight="700">操作码 OP</text>
    <text x="110" y="62" text-anchor="middle" font-size="11" fill="#5a6478">"做什么"：加、减、传送、跳转…</text>
    <rect x="210" y="20" width="330" height="50" fill="#e9ecfb" stroke="#2b3a8c" rx="6"/>
    <text x="375" y="42" text-anchor="middle" font-size="15" fill="#1d2a6b" font-weight="700">地址码 A</text>
    <text x="375" y="62" text-anchor="middle" font-size="11" fill="#5a6478">"对谁做"：操作数本身/地址/寄存器号</text>
    <line x1="200" y1="10" x2="200" y2="80" stroke="#8b93a7" stroke-dasharray="3 3"/>
  </svg>
  <div class="figure-caption">图 4.1.1　指令的基本格式（操作说明书）</div>
</div>

<ul class="fancy">
  <li><strong>操作码 OP</strong>：指明指令该执行什么操作（加、减、传送、跳转等）。长度可定长可变长。操作码位数越多，能表示的指令种类越多（n 位操作码最多 2ⁿ 种操作）。</li>
  <li><strong>地址码 A</strong>：给出被操作数的信息，可以是操作数本身（立即数）、寄存器号、内存地址等。地址码的位数直接影响能直接寻址的存储空间大小——这是本章最重要的关联之一。</li>
</ul>

<h3 class="sub">三、地址码位数与寻址空间的关系（重点）</h3>
<p>为什么地址码位数能决定寻址空间？因为地址码要"指向"存储单元——就像门牌号要用足够的位数才能覆盖所有房间。若地址码有 <code class="inline">n</code> 位，则它最多能表示 <code class="inline">2ⁿ</code> 个不同的地址，即最多直接访问 <code class="inline">2ⁿ</code> 个存储单元。</p>

<div class="callout key">
  <span class="callout-title">推导：地址码位数与寻址空间</span>
  <p>设按字节编址，地址码为 <code class="inline">n</code> 位：<br/>
  ① 可表示的地址个数 = 2ⁿ（每个地址对应一个字节单元）<br/>
  ② 可直接寻址空间 = 2ⁿ 字节</p>
  <p>常见对应：<br/>
  · 地址码 16 位 → 2¹⁶ = 64KB<br/>
  · 地址码 20 位 → 2²⁰ = 1MB<br/>
  · 地址码 24 位 → 2²⁴ = 16MB<br/>
  · 地址码 32 位 → 2³² = 4GB</p>
  <p><strong>规律</strong>：每多 1 位地址码，寻址空间翻一倍。代价是指令变长（占用更多存储空间、取指访存时间变长）。所以地址码位数是"寻址能力"与"指令长度"的权衡。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某机按字节编址，指令的地址码字段为 20 位，则该指令可直接寻址的存储空间是多大？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">可直接寻址空间 = 2²⁰ 字节 = 1024 × 1024 B = <strong>1MB</strong>。</div></div>
  <div class="answer">答：1MB。注意单位换算：2²⁰ B = 2¹⁰ × 2¹⁰ B = 1024KB = 1MB。</div>
</div>

<h3 class="sub">四、按地址个数分类的指令格式</h3>
<p>根据指令中<strong>显式给出的操作数地址个数</strong>，可分为四地址、三地址、二地址、一地址、零地址指令。这里的"地址"指指令字中给出的地址字段个数（寄存器号也算一个"地址"字段）。</p>

<table class="cmp">
  <tr><th>类型</th><th>格式</th><th>操作描述</th><th>访存次数(取指+执行)</th></tr>
  <tr><td>四地址</td><td>OP A1 A2 A3 A4</td><td>(A1) OP (A2) → A3，A4 为下条指令地址</td><td>4 + 3 = 7（含取指）</td></tr>
  <tr><td>三地址</td><td>OP A1 A2 A3</td><td>(A1) OP (A2) → A3，下条靠 PC 自增</td><td>4 + 3 = 7</td></tr>
  <tr><td>二地址</td><td>OP A1 A2</td><td>(A1) OP (A2) → A1（或 A2）</td><td>4 + 2~3（看 A1 是否在内存）</td></tr>
  <tr><td>一地址</td><td>OP A1</td><td>(AC) OP (A1) → AC，需隐含累加器 AC</td><td>2 + 2 = 4</td></tr>
  <tr><td>零地址</td><td>OP</td><td>无地址码，操作数隐含在栈顶（堆栈计算机）</td><td>1 + 0~2</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 600 250" width="600" height="250" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11">
      <!-- 三地址 -->
      <rect x="20" y="20" width="60" height="32" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="40" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <rect x="80" y="20" width="130" height="32" fill="#e9ecfb" stroke="#2b3a8c"/><text x="145" y="40" text-anchor="middle" fill="#1d2a6b">A1</text>
      <rect x="210" y="20" width="130" height="32" fill="#e9ecfb" stroke="#2b3a8c"/><text x="275" y="40" text-anchor="middle" fill="#1d2a6b">A2</text>
      <rect x="340" y="20" width="130" height="32" fill="#e9ecfb" stroke="#2b3a8c"/><text x="405" y="40" text-anchor="middle" fill="#1d2a6b">A3</text>
      <text x="490" y="40" font-size="11" fill="#5a6478">三地址指令</text>
      <!-- 二地址 -->
      <rect x="20" y="70" width="60" height="32" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="90" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <rect x="80" y="70" width="195" height="32" fill="#fdeee2" stroke="#e8783a"/><text x="177" y="90" text-anchor="middle" fill="#cf6428">A1</text>
      <rect x="275" y="70" width="195" height="32" fill="#fdeee2" stroke="#e8783a"/><text x="372" y="90" text-anchor="middle" fill="#cf6428">A2</text>
      <text x="490" y="90" font-size="11" fill="#5a6478">二地址指令</text>
      <!-- 一地址 -->
      <rect x="20" y="120" width="60" height="32" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="140" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <rect x="80" y="120" width="390" height="32" fill="#e3f6ec" stroke="#1f9d63"/><text x="275" y="140" text-anchor="middle" fill="#1f9d63">A1</text>
      <text x="490" y="140" font-size="11" fill="#5a6478">一地址指令</text>
      <!-- 零地址 -->
      <rect x="20" y="170" width="60" height="32" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="190" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <text x="100" y="190" font-size="11" fill="#5a6478">零地址指令（如 PUSH/POP/ADD 等堆栈操作）</text>
    </g>
    <text x="300" y="230" text-anchor="middle" font-size="11" fill="#8b93a7">操作码位数固定时，地址码字段越多→单条指令越长，但每条指令功能越强、访存次数越多</text>
  </svg>
  <div class="figure-caption">图 4.1.2　不同地址个数的指令格式</div>
</div>

<h4 class="sub">1. 四地址指令</h4>
<p>格式 <code class="inline">OP A1 A2 A3 A4</code>：<strong>A1、A2</strong> 是两个操作数地址，<strong>A3</strong> 是结果地址，<strong>A4</strong> 是下一条指令的地址。即"取 A1 和 A2 做运算，结果放 A3，下一条去 A4 执行"。</p>
<p>这种指令把"下条指令地址"也显式给出，因此<strong>执行完后不用 PC 自动加 1</strong>。它功能最全但指令字最长、访存最多，现代机器几乎不用。</p>
<p><strong>访存次数</strong>：取指 1 次（取 4 个字的指令，若指令字长=1 存储字则取指 4 次）+ 执行阶段取 A1、A2 各 1 次 + 写 A3 1 次 = <strong>7 次</strong>（按单字长指令算：1+3=4）。</p>

<h4 class="sub">2. 三地址指令</h4>
<p>格式 <code class="inline">OP A1 A2 A3</code>：<strong>A1、A2</strong> 是两个操作数地址，<strong>A3</strong> 是结果地址。<strong>下一条指令地址靠 PC 自动加 1</strong>（顺序执行），所以比四地址少一个字段。</p>
<p><strong>访存次数</strong>（A1、A2、A3 都在内存时）：取指 1 + 取 A1 1 + 取 A2 1 + 写 A3 1 = <strong>4 次</strong>。若某些地址是寄存器（不访存），则对应访存次数减少。</p>

<h4 class="sub">3. 二地址指令</h4>
<p>格式 <code class="inline">OP A1 A2</code>：两个地址中，一个既当源操作数又当结果（<strong>结果覆盖其中一个操作数</strong>），即 <code class="inline">(A1) OP (A2) → A1</code> 或 <code class="inline">(A1) OP (A2) → A2</code>。这样节省了一个结果地址字段，代价是原操作数被覆盖。</p>
<p>二地址指令根据两个操作数所在位置不同，分为几种<strong>类型（考研高频）</strong>：</p>
<table class="cmp">
  <tr><th>类型</th><th>含义</th><th>执行阶段访存次数</th></tr>
  <tr><td>RR 型</td><td>两个操作数都在寄存器</td><td>0 次（全部在寄存器）</td></tr>
  <tr><td>RS 型</td><td>一个在寄存器，一个在内存</td><td>1 次（取内存操作数；结果写回寄存器或内存）</td></tr>
  <tr><td>SS 型</td><td>两个操作数都在内存</td><td>2~3 次（取两个内存操作数，结果写回其中一个）</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">RR/RS/SS 的意义</span>
  <p>这其实就是"访存 vs 寄存器"的权衡：寄存器快但少，内存慢但大。RR 型最快但只能操作寄存器；SS 型最慢但可直接操作内存。现代 RISC 只允许 LOAD/STORE 访存（见 4.6 节），本质是"只用 RR 型算数，访存交给专门指令"。</p>
</div>

<h4 class="sub">4. 一地址指令</h4>
<p>格式 <code class="inline">OP A1</code>：只显式给出一个地址，<strong>另一个操作数和结果都隐含在累加器 AC 中</strong>。即 <code class="inline">(AC) OP (A1) → AC</code>。这就是为什么传统计算机要有累加器——它充当"隐藏的第二操作数和结果存放处"。</p>
<p><strong>访存次数</strong>：取指 1 + 取 A1 1 + 写 AC（不访存，在 CPU 内）= <strong>2 次</strong>（执行阶段 1 次）。</p>

<h4 class="sub">5. 零地址指令</h4>
<p>格式只有 <code class="inline">OP</code>，无地址码。操作数<strong>隐含在堆栈栈顶</strong>（堆栈计算机）。执行如 <code class="inline">ADD</code> 时：自动弹出栈顶两个操作数相加，结果压回栈顶。</p>
<p><strong>访存次数</strong>：取指 1 + 弹两个操作数（若栈在内存则 2 次）≈ 1 + 0~2 次。</p>

<div class="callout exam">
  <span class="callout-title">四/三/二/一/零地址小结（记忆线索）</span>
  <p>从四地址到零地址，指令<strong>越来越短</strong>（字段越来越少）、单条指令功能<strong>越来越弱</strong>（要更多指令凑出相同计算）、每条指令的<strong>访存次数总体减少</strong>。趋势：牺牲"单条指令的功能"换取"指令字长和访存开销的下降"。</p>
</div>

<h3 class="sub">五、访存次数计算例题（重点训练）</h3>

<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">三地址指令 <code class="inline">ADD A1, A2, A3</code>（(A1)+(A2)→A3），A1、A2、A3 均为内存地址，单字长指令。执行该指令（含取指）共访存几次？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① 取指：取指令本身 1 次访存。<br/>② 执行：取 A1（源操作数 1）1 次，取 A2（源操作数 2）1 次，写 A3（结果）1 次。<br/>③ 合计：1 + 3 = <strong>4 次</strong>。</div></div>
  <div class="answer">答：4 次。取指必须算上！</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">一地址指令 <code class="inline">ADD X</code>（(AC)+(X)→AC），X 在内存，单字长指令。含取指共访存几次？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① 取指 1 次。<br/>② 执行：取 X 1 次；AC 在 CPU 内不访存；结果写回 AC 不访存。<br/>③ 合计：1 + 1 = <strong>2 次</strong>。</div></div>
  <div class="answer">答：2 次。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">二地址 RR 型指令 <code class="inline">ADD R1, R2</code>（R1+R2→R1）。含取指共访存几次？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① 取指 1 次。<br/>② 执行：R1、R2 都在寄存器，取数和写回都不访存，执行阶段 0 次。<br/>③ 合计：<strong>1 次</strong>（只有取指访存）。</div></div>
  <div class="answer">答：1 次。寄存器操作不访存——这是 RR 型快的根本原因。</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：访存次数要算"取指"</span>
  <p>计算总访存次数时，<strong>取指令本身就要访存一次</strong>，再加上执行阶段访存（每个内存地址访存一次；寄存器不访存）。很多同学只算执行阶段漏掉取指，或把寄存器当内存算——务必先取指再算执行访存。</p>
</div>

<h3 class="sub">六、指令字长与机器字长</h3>
<table class="cmp">
  <tr><th>概念</th><th>含义</th></tr>
  <tr><td>指令字长</td><td>一条指令所占的二进制位数</td></tr>
  <tr><td>机器字长</td><td>CPU 一次能处理的二进制数据的位数（ALU 位数，如 32 位/64 位）</td></tr>
  <tr><td>存储字长</td><td>一个存储单元存放的二进制位数（常等于机器字长或为其约数）</td></tr>
</table>
<ul class="fancy">
  <li><strong>定长指令</strong>：所有指令字长相等，通常等于机器字长或存储字长的整数倍。优点：取指、译码、地址计算都简单（PC 每次固定加一个指令字长），控制电路简单。缺点：简单指令也占满长度，浪费存储空间。</li>
  <li><strong>变长指令</strong>：指令字长可变（按需设置地址码长度）。优点：节省空间（简单指令短）。缺点：控制复杂，PC 加多少不确定，多字指令需多次访存取指。</li>
  <li>指令字长一般取<strong>存储字长的整数倍</strong>，便于按字取指；若按字节编址则指令字长为字节的整数倍。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">易错：指令字长 ≠ 机器字长</span>
  <p>指令字长是"一条指令有多长"，机器字长是"CPU 一次处理多少位"。两者可以不同。例如 64 位 CPU（机器字长 64）可以用 32 位定长指令。不要把两者混为一谈。考试常问"指令字长与机器字长相等吗"——答案：不一定。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>本节省考：① 地址码位数→寻址空间换算；② 各种地址个数指令的访存次数；③ RR/RS/SS 型区分；④ 指令字长与机器字长辨析。这些都是送分题，务必拿稳。</p>
</div>
      `,
    },

    /* ============== 4.2 操作码扩展与指令格式设计 ============== */
    {
      id: "sec-opcode",
      num: "4.2",
      title: "操作码扩展技术与指令格式设计",
      kicker: "重点计算",
      lead: "定长操作码简单但浪费空间；扩展操作码（哈夫曼思想）让短操作码留给高频指令。地址码与操作码的位数分配、扩展码方案设计是必考计算题。",
      body: `
<h3 class="sub">一、定长操作码：简单但浪费</h3>
<p><strong>定长操作码</strong>：所有指令的操作码字段长度固定（如 8 位，最多 2⁸=256 条指令）。</p>
<ul class="fancy">
  <li><strong>优点</strong>：译码简单（统一位数直接查表）、速度快、控制电路规整。</li>
  <li><strong>缺点</strong>：① 若实际指令数远少于 2ⁿ，操作码字段有冗余（位浪费）；② 未考虑指令使用频率——高频指令和低频指令占同样长度的操作码，违背"常用指令应更短"的直觉。</li>
</ul>
<p>打个比方：定长操作码就像所有快递用同样大小的箱子——无论装小物件还是大物件都占同样体积，简单但不经济。</p>

<h3 class="sub">二、扩展操作码：向哈夫曼借思想</h3>
<p><strong>扩展操作码</strong>是一种<strong>变长操作码</strong>方案：操作码长度不固定，<strong>使用频率高的指令用短操作码，使用频率低的用长操作码</strong>，从而在有限指令字长内表示更多指令、节省空间。</p>

<div class="callout tip">
  <span class="callout-title">哈夫曼思想的通俗解释：像莫尔斯电码</span>
  <p>莫尔斯电码中，最常用的字母 <strong>E</strong> 用最短的码 "."（1 个符号），不常用的字母如 <strong>Z</strong> 用长码 "--.."（4 个符号）。<strong>高频用短码、低频用长码</strong>，整体传送效率最高。扩展操作码正是这个思想：给高频指令（如 MOV、ADD）短操作码，给低频指令（如复杂系统调用）长操作码。</p>
  <p>为什么能省空间？因为指令字长有限，如果所有指令都用长操作码，就没位子放地址码了；让高频指令用短操作码，省下的位子可以让更多指令"挤进"同一长度限制。</p>
</div>

<h3 class="sub">三、扩展操作码的原理："预留扩展窗口"</h3>
<p>其核心思想是<strong>"预留扩展窗口"</strong>：当操作码取某长度时，把其中一部分编码留作"扩展标志"，表示后面还有地址码被"借用"为操作码。</p>
<p>用最经典的例子说明：<strong>指令字长 16 位，地址码 4 位，操作码可以从 4 位扩展到 16 位</strong>。</p>

<div class="figure">
  <svg viewBox="0 0 620 300" width="620" height="300" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">16 位指令字，4 位 OP + 三个 4 位地址字段，扩展方案</text>
    <!-- 三地址 -->
    <g font-size="11">
      <rect x="30" y="40" width="100" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="80" y="62" text-anchor="middle" fill="#d04444" font-weight="700">OP(4位)</text>
      <rect x="130" y="40" width="130" height="36" fill="#e9ecfb" stroke="#2b3a8c"/><text x="195" y="62" text-anchor="middle" fill="#1d2a6b">A1</text>
      <rect x="260" y="40" width="130" height="36" fill="#e9ecfb" stroke="#2b3a8c"/><text x="325" y="62" text-anchor="middle" fill="#1d2a6b">A2</text>
      <rect x="390" y="40" width="130" height="36" fill="#e9ecfb" stroke="#2b3a8c"/><text x="455" y="62" text-anchor="middle" fill="#1d2a6b">A3</text>
      <text x="535" y="62" font-size="11" fill="#1f9d63" font-weight="700">三地址：2⁴−1=15 条</text>
    </g>
    <text x="535" y="76" font-size="10" fill="#1f9d63">(留 1111 作扩展标志)</text>
    <!-- 二地址 -->
    <g font-size="11">
      <rect x="30" y="100" width="230" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="145" y="122" text-anchor="middle" fill="#d04444" font-weight="700">OP(8位) = 1111 xxxx</text>
      <rect x="260" y="100" width="130" height="36" fill="#fdeee2" stroke="#e8783a"/><text x="325" y="122" text-anchor="middle" fill="#cf6428">A1</text>
      <rect x="390" y="100" width="130" height="36" fill="#fdeee2" stroke="#e8783a"/><text x="455" y="122" text-anchor="middle" fill="#cf6428">A2</text>
      <text x="535" y="122" font-size="11" fill="#e8783a" font-weight="700">二地址：2⁴−1=15 条</text>
    </g>
    <text x="535" y="136" font-size="10" fill="#e8783a">(1111 1111 作扩展标志)</text>
    <!-- 一地址 -->
    <g font-size="11">
      <rect x="30" y="160" width="360" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="210" y="182" text-anchor="middle" fill="#d04444" font-weight="700">OP(12位) = 1111 1111 xxxx</text>
      <rect x="390" y="160" width="130" height="36" fill="#e3f6ec" stroke="#1f9d63"/><text x="455" y="182" text-anchor="middle" fill="#1f9d63">A1</text>
      <text x="535" y="182" font-size="11" fill="#c98a1e" font-weight="700">一地址：2⁴−1=15 条</text>
    </g>
    <text x="535" y="196" font-size="10" fill="#c98a1e">(1111 1111 1111 作扩展标志)</text>
    <!-- 零地址 -->
    <g font-size="11">
      <rect x="30" y="220" width="490" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="275" y="242" text-anchor="middle" fill="#d04444" font-weight="700">OP(16位) = 1111 1111 1111 xxxx</text>
      <text x="535" y="242" font-size="11" fill="#d04444" font-weight="700">零地址：2⁴=16 条</text>
    </g>
    <text x="310" y="285" text-anchor="middle" font-size="11" fill="#8b93a7">每扩展一级，"留 1 个全 1 编码作标志"，剩余编码用于下一级，最后一层不用留标志</text>
  </svg>
  <div class="figure-caption">图 4.2.1　16 位指令字的扩展操作码方案</div>
</div>

<h4 class="sub">逐层理解"扩展窗口"</h4>
<ol class="fancy">
  <li><strong>三地址层（OP 4 位）</strong>：4 位操作码共 2⁴=16 个编码。若全部用作三地址指令，则最多 16 条三地址指令，但<strong>无法再向下扩展</strong>（因为 4 位操作码已经用完）。于是我们<strong>留 1 个编码（1111）作为"扩展标志"</strong>：凡是操作码 = 1111 的指令，都不是完整指令，还要"借用"后面第一个地址码的 4 位继续作为操作码。剩下 2⁴−1 = <strong>15 个编码</strong>给三地址指令。</li>
  <li><strong>二地址层（OP 8 位）</strong>：操作码 = 1111 xxxx，其中 xxxx 是"借来的" 4 位，共 2⁴=16 个编码。同样留 1 个（1111 1111）作扩展标志，剩下 2⁴−1 = <strong>15 条</strong>二地址指令。</li>
  <li><strong>一地址层（OP 12 位）</strong>：操作码 = 1111 1111 xxxx，留 1 个（1111 1111 1111）作扩展标志，得 <strong>15 条</strong>一地址指令。</li>
  <li><strong>零地址层（OP 16 位）</strong>：操作码 = 1111 1111 1111 xxxx，<strong>这是最末层，不再向下扩展</strong>，所以不用留标志，取满 2⁴ = <strong>16 条</strong>零地址指令。</li>
</ol>

<div class="callout key">
  <span class="callout-title">口诀："每层减一，末层取满"（推导）</span>
  <p>为什么每层减一？因为<strong>需要留一个编码告诉硬件"我还没结束，还要继续借位"</strong>。这个"扩展标志"占用了 1 个编码，所以该层真正能用的 = 2ⁿ − 1。<br/>
  为什么末层取满？因为<strong>已经借完所有地址码（16 位全是操作码），无处可借，不需要标志了</strong>，所以取满 2ⁿ。</p>
  <p>上例统计：三地址 15 + 二地址 15 + 一地址 15 + 零地址 16 = <strong>61 条指令</strong>。</p>
  <p>对照定长方案：若用定长 8 位操作码，最多 256 条，但每条指令字长要变长或地址码变短；扩展方案在<strong>同样 16 位字长内</strong>兼顾了"指令种类多"与"地址码足够"，这就是它的价值。</p>
</div>

<div class="callout warn">
  <span class="callout-title">易错：不要算成 2ⁿ</span>
  <p>除最末层外，每层都必须<strong>留一个编码作为"继续扩展"的标志</strong>，所以是 <strong>2ⁿ − 1</strong> 而非 2ⁿ。漏掉这个"−1"是这道题最常见的错误。最末层不再扩展，才取满 2ⁿ。</p>
</div>

<h3 class="sub">四、具体编码分配表（画出来才懂）</h3>
<p>下面给出上述方案的完整编码分配，帮助理解"哪些编码属于哪一层"：</p>
<table class="cmp">
  <tr><th>层</th><th>操作码编码（前几位）</th><th>指令数</th><th>说明</th></tr>
  <tr><td>三地址</td><td>0000 ~ 1110（4 位 OP）</td><td>15</td><td>后跟 A1 A2 A3 三个 4 位地址</td></tr>
  <tr><td>扩展标志</td><td>1111（4 位 OP）</td><td>—</td><td>表示要借 A1 的 4 位继续当操作码</td></tr>
  <tr><td>二地址</td><td>1111 0000 ~ 1111 1110（8 位 OP）</td><td>15</td><td>后跟 A1 A2 两个 4 位地址</td></tr>
  <tr><td>扩展标志</td><td>1111 1111（8 位 OP）</td><td>—</td><td>表示要借 A1 的 4 位继续当操作码</td></tr>
  <tr><td>一地址</td><td>1111 1111 0000 ~ 1111 1111 1110（12 位 OP）</td><td>15</td><td>后跟 A1 一个 4 位地址</td></tr>
  <tr><td>扩展标志</td><td>1111 1111 1111（12 位 OP）</td><td>—</td><td>表示要借 A1 的 4 位继续当操作码</td></tr>
  <tr><td>零地址</td><td>1111 1111 1111 0000 ~ 1111 1111 1111 1111（16 位 OP）</td><td>16</td><td>无地址码</td></tr>
</table>
<p>注意规律：<strong>每一层都沿着"全 1 前缀"向下走</strong>，非全 1 的前缀就是本层的指令。这样硬件译码时看到前缀不是全 1 就确定是本层指令，看到全 1 就知道要继续读更多位——这就是扩展的本质。</p>

<h3 class="sub">五、扩展操作码计算例题（四类题型全覆盖）</h3>

<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">某机指令字长 16 位，每个地址码 4 位。采用扩展操作码，设计三地址 15 条、二地址 15 条、一地址 15 条、零地址 16 条，是否可行？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">逐层核算：<br/>三地址：4 位 OP，留 1111 扩展 → 2⁴−1 = 15 条 ✓<br/>二地址：8 位 OP（1111 xxxx），留 1111 1111 扩展 → 2⁴−1 = 15 条 ✓<br/>一地址：12 位 OP（1111 1111 xxxx），留 1111 1111 1111 扩展 → 2⁴−1 = 15 条 ✓<br/>零地址：16 位 OP（1111 1111 1111 xxxx），末层取满 → 2⁴ = 16 条 ✓</div></div>
  <div class="answer">答：可行。共 15+15+15+16 = 61 条指令，恰好充分利用 16 位指令字。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">指令字长 16 位，地址码 4 位，扩展操作码。若要求三地址指令 14 条、二地址指令 14 条，则一地址指令最多多少条？（假设一地址后面还有零地址层）</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">三地址：4 位 OP 用 14 个编码，留 2⁴−14 = 2 个编码作扩展标志（如 1110、1111）。<br/>二地址：每个扩展标志（2 个）后面 4 位，共 2×2⁴ = 32 个 8 位编码可用。用 14 条后，留 <strong>32−14 = 18</strong> 个编码作扩展标志。<br/>一地址：每个 8 位扩展标志后面 4 位，共 18×2⁴ = 288 个 12 位编码。<strong>一地址后面还有零地址层，需留 1 个编码扩展</strong>，所以最多 288−1 = <strong>287 条</strong>。</div></div>
  <div class="answer">答：一地址最多 287 条。注意：当上层预留了多个扩展标志时，下层编码数 = 扩展标志数 × 2⁴，不再是简单的 2⁴−1。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">某机指令字长 16 位，地址码 4 位，采用扩展操作码，要求三地址指令 15 条、二地址指令 15 条、一地址指令 15 条、零地址指令 16 条。若现在要求<strong>三地址指令只有 4 条</strong>，则二地址、一地址、零地址最多各多少条？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">三地址：4 位 OP 用 4 个编码，留 <strong>16−4 = 12</strong> 个扩展标志。<br/>二地址：12×2⁴ = 192 个 8 位编码。若二地址后面还有一地址层，留 1 个扩展标志 → 最多 192−1 = <strong>191 条</strong>。<br/>一地址：1×2⁴ = 16 个 12 位编码，留 1 个 → <strong>15 条</strong>。<br/>零地址：1×2⁴ = <strong>16 条</strong>（末层取满）。</div></div>
  <div class="answer">答：二地址 191、一地址 15、零地址 16。本题展示"三地址少留出更多扩展标志，下层编码暴涨"的规律。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题4</div><div class="step-body">某机要求设计三地址指令 15 条、二地址指令 15 条、一地址指令 15 条、零地址指令 16 条，每个地址码 4 位。求所需的最小指令字长。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">三地址需 4 位 OP + 3×4 位地址 = 16 位（2⁴−1=15 ✓）。<br/>三地址 16 位即满足；但二地址 = OP(≥8) + 2×4 = 至少 16 位；一地址 = OP(≥12) + 4 = 至少 16 位；零地址 = OP(16) = 16 位。<br/>可见各层都 ≤ 16 位，故最小指令字长 = <strong>16 位</strong>（能装下最长的一层）。</div></div>
  <div class="answer">答：16 位。判定方法：看最长的指令（这里是零地址 16 位 OP 或三地址的 4+12=16 位）需要多少位。</div>
</div>

<div class="callout exam">
  <span class="callout-title">题型总结</span>
  <p>扩展操作码四类题型：① 已知层数分布验证可行性（逐层 2ⁿ−1）；② 已知上层条数求下层最多条数（注意扩展标志数累乘）；③ 反向设计（某层条数变化影响下层）；④ 求最小指令字长（看最长那层）。<strong>关键都是先数清"本层有几个扩展标志留给了下层"</strong>。</p>
</div>

<h3 class="sub">六、指令格式设计的完整步骤与原则</h3>
<p>设计指令格式时要综合考虑，核心是在<strong>有限的指令字长内</strong>合理分配操作码与地址码位数，并兼顾寻址需求：</p>
<ol class="fancy">
  <li>确定指令字长（常取机器字长或存储字长的整数倍，便于取指）。</li>
  <li>根据指令条数和扩展需要，确定操作码位数及扩展方案（先估指令条数→定 OP 位数→不够就扩展）。</li>
  <li>根据寻址空间需求确定地址码位数：n 位地址码 → 直接寻址 2ⁿ 单元；不够就用间接/基址/变址扩大寻址范围（见 4.4、4.5）。</li>
  <li>为不同寻址方式预留<strong>寻址特征位</strong>（指明本地址码用何种寻址方式）。</li>
  <li>兼顾指令使用频率：高频指令用短格式，低频指令用长格式（变长操作码）；兼顾指令功能与硬件实现复杂度。</li>
</ol>

<div class="callout tip">
  <span class="callout-title">设计权衡一览</span>
  <p>① 操作码位多 → 指令种类多，但地址码位少 → 寻址范围小。<br/>② 地址码位多 → 寻址范围大，但指令长、占用存储多。<br/>③ 寻址方式多 → 编程灵活，但译码复杂、硬件贵。<br/>指令格式设计就是在这几对矛盾中找平衡点。</p>
</div>
      `,
    },

    /* ============== 4.3 指令寻址方式 ============== */
    {
      id: "sec-ins-addr",
      num: "4.3",
      title: "指令的寻址方式",
      kicker: "基础概念",
      lead: "寻址分为找下条指令的指令寻址和找操作数的数据寻址。本节先讲指令寻址——顺序与跳跃两种方式。",
      body: `
<h3 class="sub">一、寻址方式的概念</h3>
<p><strong>寻址方式</strong>（编址方式）是指确定本条指令的数据地址及下条待执行指令的地址的方法。它分为两大类：</p>
<ul class="fancy">
  <li><strong>指令寻址</strong>：确定下一条将要执行的指令的地址（"下一步执行哪条指令？"）。</li>
  <li><strong>数据寻址</strong>：确定本条指令的操作数地址（即有效地址 EA，"这次操作的数据在哪？"）。</li>
</ul>

<div class="callout tip">
  <span class="callout-title">通俗区分：指令寻址 vs 数据寻址</span>
  <p>指令寻址回答"<strong>下一个要做什么</strong>"，数据寻址回答"<strong>这次操作的对象是谁</strong>"。就像做菜：指令寻址决定"下一道菜做哪道"，数据寻址决定"这道菜用什么食材"。两者都要"找东西"，但找的对象不同（找指令 vs 找数据）。</p>
</div>

<h3 class="sub">二、指令寻址方式：只有两种</h3>
<p>指令寻址只有两种：顺序寻址和跳跃寻址。</p>

<table class="cmp">
  <tr><th>方式</th><th>下条指令地址如何得到</th><th>实现</th></tr>
  <tr><td>顺序寻址</td><td>下条 = 当前指令地址 + 1（按指令字长递增）</td><td>由程序计数器 <strong>PC 自动加 1</strong>（加一个指令字长），不需额外访存</td></tr>
  <tr><td>跳跃寻址</td><td>下条 = 指令中给出的转移地址</td><td>执行转移类指令（JMP/条件转移等）时，<strong>把转移地址装入 PC</strong>，改变执行顺序</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 600 240" width="600" height="240" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">顺序寻址 vs 跳跃寻址</text>
    <!-- 顺序 -->
    <g font-size="11">
      <text x="20" y="60" fill="#1f9d63" font-weight="700">顺序寻址</text>
      <rect x="20" y="70" width="90" height="36" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="65" y="92" text-anchor="middle">指令K</text>
      <rect x="120" y="70" width="90" height="36" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="165" y="92" text-anchor="middle">指令K+1</text>
      <rect x="220" y="70" width="90" height="36" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="265" y="92" text-anchor="middle">指令K+2</text>
      <line x1="110" y1="88" x2="118" y2="88" stroke="#1f9d63" stroke-width="2"/><polygon points="118,88 112,84 112,92" fill="#1f9d63"/>
      <line x1="210" y1="88" x2="218" y2="88" stroke="#1f9d63" stroke-width="2"/><polygon points="218,88 212,84 212,92" fill="#1f9d63"/>
      <text x="165" y="124" text-anchor="middle" font-size="10" fill="#1f9d63">PC 自动 +1</text>
    </g>
    <!-- 跳跃 -->
    <g font-size="11">
      <text x="20" y="160" fill="#d04444" font-weight="700">跳跃寻址</text>
      <rect x="20" y="170" width="90" height="36" rx="5" fill="#fbe6e6" stroke="#d04444"/><text x="65" y="192" text-anchor="middle">指令K</text>
      <rect x="120" y="170" width="90" height="36" rx="5" fill="#f8f9fc" stroke="#8b93a7"/><text x="165" y="192" text-anchor="middle" fill="#8b93a7">指令K+1</text>
      <rect x="220" y="170" width="90" height="36" rx="5" fill="#f8f9fc" stroke="#8b93a7"/><text x="265" y="192" text-anchor="middle" fill="#8b93a7">…</text>
      <rect x="380" y="170" width="90" height="36" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="425" y="192" text-anchor="middle">指令M</text>
      <path d="M110,188 C200,140 320,140 378,184" fill="none" stroke="#d04444" stroke-width="2"/>
      <polygon points="378,184 370,180 372,188" fill="#d04444"/>
      <text x="250" y="150" text-anchor="middle" font-size="10" fill="#d04444">JMP M：把 M 装入 PC，跳过中间指令</text>
      <line x1="110" y1="188" x2="118" y2="188" stroke="#d04444" stroke-width="2" opacity="0.3"/>
    </g>
  </svg>
  <div class="figure-caption">图 4.3.1　指令寻址的两种方式</div>
</div>

<h4 class="sub">1. 顺序寻址：PC 自动加 1</h4>
<p>程序通常是顺序执行的——指令一条接一条地放在内存里。CPU 取完一条指令后，<strong>PC 自动加"一个指令字长"</strong>，指向下一条指令的地址。整个过程由硬件自动完成，程序员无感知。</p>

<div class="callout warn">
  <span class="callout-title">易错：PC 加多少？</span>
  <p>"PC + 1"中的"1"指<strong>一个指令字长</strong>，不是字面意义的 1！<br/>· 按字编址、指令字长 1 字 → PC 加 1<br/>· 按字节编址、指令字长 2 字节 → PC 加 2<br/>· 按字节编址、指令字长 4 字节 → PC 加 4<br/>考试常在此设置陷阱，务必根据<strong>编址单位</strong>和<strong>指令字长</strong>判断。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某机按字节编址，指令字长为 2 字节（定长指令）。当前 PC 的内容为 1000，取完一条指令后 PC 变为多少？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">按字节编址，每个存储单元 1 字节；指令字长 2 字节，占 2 个存储单元。PC 加一个指令字长 = 加 2。<br/>PC = 1000 + 2 = <strong>1002</strong>。</div></div>
  <div class="answer">答：1002。若误答 1001 就错了——PC 加的是"指令字长对应的存储单元数"。</div>
</div>

<h4 class="sub">2. 跳跃寻址：转移指令改 PC</h4>
<p>遇到转移指令（无条件 JMP 或条件转移 JZ/JNZ/JG 等）时，如果转移条件满足，就把<strong>转移目标地址装入 PC</strong>，PC 不再加 1，从而改变执行顺序。跳跃后若没有新的转移，又从新地址开始顺序执行。</p>

<div class="callout key">
  <span class="callout-title">跳跃寻址与数据寻址的关联（重点）</span>
  <p>跳跃寻址中，"转移到哪"（转移目标地址）本身是一个<strong>操作数地址</strong>，它的形成同样要用数据寻址方式——如<strong>相对寻址</strong>（目标 = PC + 偏移，见 4.5）、间接寻址（先取指针）、直接寻址等。所以指令寻址与数据寻址不是孤立的，转移指令把两者连在一起。</p>
</div>

<div class="callout key">
  <span class="callout-title">关键点总结</span>
  <p>① 顺序寻址由 <strong>PC 自动完成</strong>，每取一条指令 PC 加一个指令字长（不是加 1 字节，除非按字节编址且指令 1 字节）。<br/>② 跳跃寻址的本质是<strong>转移指令修改 PC 的内容</strong>。<br/>③ 转移目标地址通过数据寻址方式形成。</p>
</div>

<div class="callout tip">
  <span class="callout-title">为什么需要跳跃寻址？</span>
  <p>只有顺序执行的话，程序只能从头到尾走一遍，无法实现 if/else、循环、函数调用这些最基本的控制结构。跳跃寻址（配合条件转移）是程序实现"分支、循环、调用"的硬件基础——这也是第五章流水线中"控制冒险"问题的根源。</p>
</div>
      `,
    },

    /* ============== 4.4 数据寻址（基本） ============== */
    {
      id: "sec-data-addr1",
      num: "4.4",
      title: "数据寻址方式（一）：基本寻址方式",
      kicker: "核心重点",
      lead: "数据寻址是本章重中之重。本节讲立即、直接、间接、寄存器、寄存器间接五种基本寻址方式，重点是有效地址 EA 的计算与各自的访存次数、优缺点。",
      body: `
<h3 class="sub">一、有效地址 EA 与寻址特征位</h3>
<p>操作数所在的内存单元地址称为<strong>有效地址 EA（Effective Address）</strong>。指令中地址码字段给出的往往不是 EA 本身，而是经某种寻址方式"计算"得到 EA。</p>

<div class="callout tip">
  <span class="callout-title">为什么不能直接写死地址？</span>
  <p>有人会问：直接把操作数的内存地址写进指令不就行了？问题在于：① 地址码位数有限，直接写地址只能访问 2ⁿ 个单元（见 4.1）；② 程序要处理数组、循环等动态数据，地址是运行时才确定的；③ 程序要能在内存中"搬家"（重定位）。所以需要多种寻址方式，让"怎么找操作数"更灵活。</p>
</div>

<p>为区分寻址方式，指令格式中常设一个<strong>寻址特征位（形式地址的解释方式标志）</strong>——就像快递单上的"收货方式"勾选项，告诉硬件这个地址字段该怎么解释。</p>

<div class="figure">
  <svg viewBox="0 0 560 70" width="560" height="70" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="15" width="60" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="40" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">OP</text>
    <rect x="80" y="15" width="100" height="40" fill="#fbf2dc" stroke="#c98a1e"/><text x="130" y="40" text-anchor="middle" font-size="12" fill="#c98a1e" font-weight="700">寻址特征</text>
    <rect x="180" y="15" width="360" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="360" y="40" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">形式地址 A</text>
  </svg>
  <div class="figure-caption">图 4.4.1　带寻址特征位的指令格式</div>
</div>

<h3 class="sub">二、五种基本寻址方式（极其详细）</h3>

<h4 class="sub">1. 立即寻址（Immediate）：操作数就在指令里</h4>
<p>形式地址 A <strong>直接就是操作数本身</strong>，无需访存取操作数。例如 <code class="inline">MOV R1, #100</code> 中，#100 就是立即数——指令执行时直接把 100 送给 R1。</p>
<ul class="fancy">
  <li><strong>EA</strong>：不涉及 EA，A 即操作数（A 直接是"值"而不是"地址"）。</li>
  <li><strong>访存</strong>：执行阶段<strong>0 次</strong>（取指已含）。</li>
  <li><strong>为什么最快</strong>：因为连"去内存找数据"这一步都省了，数据就在指令里，取指时已经拿到。</li>
  <li><strong>限制</strong>：操作数大小受 A 的位数限制（A 是 8 位就只能表示 0~255 的立即数）；且立即数在程序中写死，不能动态改变。</li>
</ul>

<h4 class="sub">2. 直接寻址（Direct）：A 就是地址</h4>
<p>形式地址 A <strong>直接就是有效地址 EA</strong>，即 EA = A，操作数在内存 A 单元。</p>
<div class="figure">
  <svg viewBox="0 0 520 150" width="520" height="150" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="50" width="60" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="74" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">OP</text>
    <rect x="80" y="50" width="100" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="130" y="74" text-anchor="middle" font-size="12" fill="#1d2a6b">A = EA</text>
    <line x1="180" y1="70" x2="300" y2="70" stroke="#1f9d63" stroke-width="2"/>
    <polygon points="300,70 294,66 294,74" fill="#1f9d63"/>
    <text x="240" y="62" text-anchor="middle" font-size="10" fill="#1f9d63">EA=A</text>
    <rect x="300" y="50" width="120" height="40" fill="#fdeee2" stroke="#e8783a"/><text x="360" y="74" text-anchor="middle" font-size="11" fill="#cf6428">主存单元A</text>
    <rect x="300" y="95" width="120" height="30" fill="#e3f6ec" stroke="#1f9d63"/><text x="360" y="114" text-anchor="middle" font-size="11" fill="#1f9d63">操作数</text>
    <line x1="360" y1="90" x2="360" y2="95" stroke="#1f9d63" stroke-width="1.5"/>
    <text x="260" y="140" text-anchor="middle" font-size="10" fill="#8b93a7">一次访存即取得操作数</text>
  </svg>
  <div class="figure-caption">图 4.4.2　直接寻址</div>
</div>
<ul class="fancy">
  <li><strong>EA</strong> = A。<strong>访存</strong>：执行阶段 1 次。</li>
  <li><strong>优点</strong>：简单、访存少。<strong>缺点</strong>：A 位数有限，寻址范围受限（24 位地址码只能访问 16MB）；操作数地址在编译时确定，不够灵活。</li>
</ul>

<h4 class="sub">3. 间接寻址（Indirect）：A 指向"地址的地址"</h4>
<p>形式地址 A 指向的内存单元中存放的不是操作数，而是<strong>操作数的有效地址</strong>，即 EA = (A)。理解：A 是个"指针"，指针指向的单元里存着真正的地址。</p>
<div class="figure">
  <svg viewBox="0 0 560 160" width="560" height="160" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="60" width="60" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="84" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">OP</text>
    <rect x="80" y="60" width="80" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="120" y="84" text-anchor="middle" font-size="12" fill="#1d2a6b">A</text>
    <line x1="160" y1="80" x2="240" y2="80" stroke="#c98a1e" stroke-width="2"/><polygon points="240,80 234,76 234,84" fill="#c98a1e"/>
    <rect x="240" y="60" width="100" height="40" fill="#fdeee2" stroke="#e8783a"/><text x="290" y="84" text-anchor="middle" font-size="11" fill="#cf6428">单元 A</text>
    <text x="290" y="55" text-anchor="middle" font-size="9" fill="#c98a1e">存 EA</text>
    <line x1="340" y1="80" x2="420" y2="80" stroke="#1f9d63" stroke-width="2"/><polygon points="420,80 414,76 414,84" fill="#1f9d63"/>
    <text x="380" y="72" text-anchor="middle" font-size="10" fill="#1f9d63">EA=(A)</text>
    <rect x="420" y="60" width="120" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="480" y="84" text-anchor="middle" font-size="11" fill="#1f9d63">操作数</text>
    <text x="290" y="130" text-anchor="middle" font-size="10" fill="#8b93a7">两次访存：先取 EA，再取操作数（一次间址）</text>
  </svg>
  <div class="figure-caption">图 4.4.3　间接寻址（一次间址）</div>
</div>
<ul class="fancy">
  <li><strong>EA</strong> = (A)。<strong>访存</strong>：一次间址执行阶段 <strong>2 次</strong>（第 1 次取地址，第 2 次取数据），n 次间址 n+1 次。</li>
  <li><strong>为什么能扩大寻址范围</strong>：因为 A 单元里存的是一个<strong>全字长的地址</strong>（32 位就能寻址 4GB），而指令里的 A 字段本身可能只有 16 位。相当于"指令里的短地址 A 指向内存里的长地址"。</li>
  <li><strong>多级间址</strong>：若 A 单元里存的还是"地址的地址"，就需要继续追——这就是二级间址 EA = ((A))，三级间址等。每多一级，多一次访存。</li>
  <li><strong>优点</strong>：扩大寻址范围、便于编程（如子程序返回地址、指针变量）。<strong>缺点</strong>：访存次数多、速度慢。</li>
</ul>

<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某指令采用一次间接寻址，地址码 A = 200，内存 200 号单元内容为 500，500 号单元内容为 1000。则该指令取到的操作数是多少？执行阶段访存几次？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">一次间址 EA = (A) = (200) = 500。<br/>再从 500 号单元取操作数 = (500) = <strong>1000</strong>。<br/>访存：第 1 次访存取地址（读 200 单元得 500），第 2 次访存取数据（读 500 单元得 1000）= <strong>2 次</strong>。</div></div>
  <div class="answer">答：操作数 1000，执行阶段访存 2 次。若问含取指则 1+2=3 次。</div>
</div>

<h4 class="sub">4. 寄存器寻址（Register）：操作数在寄存器里</h4>
<p>形式地址 A 给出的是<strong>寄存器号</strong>，操作数在该寄存器中。例如 <code class="inline">MOV R1, R2</code>：把 R2 的内容送给 R1。</p>
<ul class="fancy">
  <li><strong>EA</strong> = Ri（寄存器），不访存。<strong>访存</strong>：执行阶段 <strong>0 次</strong>。</li>
  <li><strong>为什么快</strong>：寄存器在 CPU 内部，取数不访问内存。</li>
  <li><strong>为什么地址码短</strong>：寄存器数量少（如 16 个寄存器只需 4 位编号），所以地址码字段短，指令可以更短。</li>
  <li><strong>缺点</strong>：寄存器数量有限（一般十几个到几十个），能同时放的操作数少。</li>
</ul>

<h4 class="sub">5. 寄存器间接寻址（Register Indirect）：寄存器里存的是地址</h4>
<p>形式地址 A 给出寄存器号 Ri，该寄存器中存放的是<strong>操作数的有效地址</strong>，即 EA = (Ri)。理解：寄存器充当"指针"。这常用来遍历数组——每次让 Ri 自增，就能依次访问数组元素。</p>
<div class="figure">
  <svg viewBox="0 0 560 160" width="560" height="160" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="60" width="60" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="84" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">OP</text>
    <rect x="80" y="60" width="60" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="110" y="84" text-anchor="middle" font-size="12" fill="#1d2a6b">Ri</text>
    <rect x="160" y="60" width="100" height="40" fill="#f8f9fc" stroke="#5a6478"/><text x="210" y="84" text-anchor="middle" font-size="11" fill="#1f2430">寄存器 Ri</text>
    <text x="210" y="55" text-anchor="middle" font-size="9" fill="#c98a1e">存 EA</text>
    <line x1="260" y1="80" x2="340" y2="80" stroke="#1f9d63" stroke-width="2"/><polygon points="340,80 334,76 334,84" fill="#1f9d63"/>
    <text x="300" y="72" text-anchor="middle" font-size="10" fill="#1f9d63">EA=(Ri)</text>
    <rect x="340" y="60" width="120" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="400" y="84" text-anchor="middle" font-size="11" fill="#1f9d63">操作数</text>
    <text x="280" y="130" text-anchor="middle" font-size="10" fill="#8b93a7">仅 1 次访存（取操作数），EA 来自寄存器，比间址快</text>
  </svg>
  <div class="figure-caption">图 4.4.4　寄存器间接寻址</div>
</div>
<ul class="fancy">
  <li><strong>EA</strong> = (Ri)。<strong>访存</strong>：执行阶段 <strong>1 次</strong>。</li>
  <li><strong>与间接寻址的对比</strong>：间接寻址先访存取 EA（在内存里），再访存取数据（2 次）；寄存器间接直接从寄存器拿 EA，再访存取数据（1 次）。<strong>寄存器间接比间接快一次访存</strong>。</li>
  <li><strong>为什么寻址范围大</strong>：寄存器全字长（32 位）存地址，可寻址整个主存。</li>
  <li><strong>典型用途</strong>：循环遍历数组、指针操作。</li>
</ul>

<h3 class="sub">三、五种基本寻址方式完整对比</h3>
<table class="cmp">
  <tr><th>寻址方式</th><th>有效地址 EA</th><th>执行访存次数</th><th>寻址范围</th><th>速度</th><th>主要缺点</th></tr>
  <tr><td>立即寻址</td><td>无（A 即操作数）</td><td>0</td><td>受 A 位数限制（操作数大小）</td><td>最快</td><td>操作数固定、大小受限</td></tr>
  <tr><td>直接寻址</td><td>EA = A</td><td>1</td><td>受 A 位数限制</td><td>快</td><td>寻址范围小、地址固定</td></tr>
  <tr><td>间接寻址</td><td>EA = (A)</td><td>≥2</td><td>大（全主存）</td><td>慢</td><td>访存次数多</td></tr>
  <tr><td>寄存器寻址</td><td>EA = Ri（不访存）</td><td>0</td><td>寄存器个数</td><td>最快</td><td>寄存器数量有限</td></tr>
  <tr><td>寄存器间接</td><td>EA = (Ri)</td><td>1</td><td>大（全主存）</td><td>较快</td><td>寄存器数量有限</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">记忆线索</span>
  <p>"<strong>直接</strong>"= A 就是地址；"<strong>间接</strong>"= A 指向地址（多一次访存）；"<strong>寄存器</strong>"= A 是寄存器号（不访存）；"<strong>寄存器间接</strong>"= 寄存器里存地址（一次访存）。<strong>凡是"间接"都多一次访存</strong>（先取地址再取数）；<strong>凡是操作数在寄存器/指令中（立即、寄存器）都不访存</strong>。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>常考"某指令用某寻址方式，访存几次/能否访问全主存/寻址范围多大"。务必<strong>分清执行阶段访存与取指访存</strong>——题目问"访存次数"通常指执行阶段，若问"执行该指令共访存几次"则要加上取指 1 次。做题先圈出问的是哪种。</p>
</div>
      `,
    },

    /* ============== 4.5 数据寻址（偏移/堆栈） ============== */
    {
      id: "sec-data-addr2",
      num: "4.5",
      title: "数据寻址方式（二）：偏移寻址与堆栈寻址",
      kicker: "核心重点",
      lead: "基址、变址、相对三种偏移寻址形式相似但用途不同，是高频考点；堆栈寻址用于零地址指令。务必分清三者的 EA 公式与典型应用。",
      body: `
<h3 class="sub">一、偏移寻址概述</h3>
<p><strong>偏移寻址</strong>把直接寻址和寄存器寻址结合：有效地址 = 某个寄存器的内容 + 指令中的形式地址（偏移量）。即：</p>
<p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:10px 0;">EA = (R) + A</p>
<p>根据"寄存器 R 是什么、形式地址 A 是什么"的不同含义，分为<strong>基址寻址、变址寻址、相对寻址</strong>。三者形式相同（都是寄存器+形式地址），但<strong>谁变谁固定</strong>不同，用途也不同。</p>

<div class="figure">
  <svg viewBox="0 0 560 150" width="560" height="150" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="55" width="60" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="50" y="79" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">OP</text>
    <rect x="80" y="55" width="70" height="40" fill="#f8f9fc" stroke="#5a6478"/><text x="115" y="79" text-anchor="middle" font-size="12" fill="#1f2430">R</text>
    <rect x="150" y="55" width="120" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="210" y="79" text-anchor="middle" font-size="12" fill="#1d2a6b">偏移量 A</text>
    <text x="210" y="48" text-anchor="middle" font-size="10" fill="#5a6478">形式地址</text>
    <rect x="290" y="55" width="100" height="40" fill="#fdeee2" stroke="#e8783a"/><text x="340" y="79" text-anchor="middle" font-size="11" fill="#cf6428">寄存器R</text>
    <text x="340" y="48" text-anchor="middle" font-size="10" fill="#cf6428">(R)基地址</text>
    <line x1="270" y1="75" x2="288" y2="75" stroke="#1f9d63" stroke-width="2"/><polygon points="288,75 282,71 282,79" fill="#1f9d63"/>
    <line x1="390" y1="75" x2="430" y2="75" stroke="#1f9d63" stroke-width="2"/>
    <text x="455" y="79" font-size="13" fill="#1f9d63" font-weight="700">EA=(R)+A</text>
    <text x="280" y="125" text-anchor="middle" font-size="10" fill="#8b93a7">寄存器提供基准，形式地址提供偏移；谁固定、谁变化决定属于哪种偏移寻址</text>
  </svg>
  <div class="figure-caption">图 4.5.1　偏移寻址的通用模型</div>
</div>

<div class="callout tip">
  <span class="callout-title">为什么需要偏移寻址？</span>
  <p>直接寻址的地址写死在指令里，程序一"搬家"（加载到不同内存位置）地址就失效；变址、基址把"基准"放在寄存器里，程序浮动时只需改寄存器，指令中的偏移量不用改。而变址解决"如何高效遍历数组"的问题——这正是高级语言数组、指针的硬件基础。</p>
</div>

<h3 class="sub">二、基址寻址（Base Addressing）：面向系统</h3>
<p>基址寻址中，寄存器 R 为<strong>基址寄存器（BR）</strong>，由系统（OS）管理、用户不可见；形式地址 A 是<strong>偏移量</strong>，可由用户程序修改。</p>
<ul class="fancy">
  <li><strong>EA</strong> = (BR) + A。</li>
  <li><strong>面向多道程序设计与程序再定位</strong>：OS 把程序装入某段内存时，把该段起始地址放入 BR；程序内所有地址用"相对段首的偏移 A"表示。程序整体浮动（换一段内存）时，只需 OS 改 BR，指令中的 A 完全不用变。</li>
  <li>偏移量 A 较短；基址寄存器较长，提供大段基地址。</li>
</ul>

<div class="callout tip">
  <span class="callout-title">通俗理解基址寻址</span>
  <p>把内存想象成一栋楼，程序是住客。基址寄存器 BR = "这户人家住在几楼"（由物业/OS 分配），偏移量 A = "在这层楼里走到哪个房间"。程序搬家（换楼层），物业改一下 BR 就行，不用改房间里每个人的"门牌偏移"。这就是<strong>程序再定位</strong>。</p>
</div>

<h3 class="sub">三、变址寻址（Indexed Addressing）：面向用户</h3>
<p>变址寻址中，寄存器 R 为<strong>变址寄存器（IX）</strong>，由用户使用、面向程序员；形式地址 A 是<strong>基准地址</strong>（数组首地址等，一般不变）。</p>
<ul class="fancy">
  <li><strong>EA</strong> = (IX) + A。</li>
  <li><strong>适合处理数组、循环</strong>：A 固定为数组首地址，IX 随循环自增（或由程序修改），即可依次访问各元素。</li>
  <li>变址寄存器面向用户，常是通用寄存器之一。</li>
</ul>

<div class="figure">
  <svg viewBox="0 0 600 200" width="600" height="200" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">变址寻址处理数组遍历（A=数组首址，IX 自增）</text>
    <g font-size="11">
      <rect x="30" y="50" width="100" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="80" y="72" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <rect x="130" y="50" width="80" height="36" fill="#f8f9fc" stroke="#5a6478"/><text x="170" y="72" text-anchor="middle">IX=0</text>
      <rect x="210" y="50" width="120" height="36" fill="#e9ecfb" stroke="#2b3a8c"/><text x="270" y="72" text-anchor="middle" fill="#1d2a6b">A=数组首址</text>
      <text x="350" y="72" font-size="13" fill="#1f9d63" font-weight="700">→ EA=A+0</text>
      <rect x="30" y="100" width="100" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="80" y="122" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <rect x="130" y="100" width="80" height="36" fill="#f8f9fc" stroke="#5a6478"/><text x="170" y="122" text-anchor="middle">IX=1</text>
      <rect x="210" y="100" width="120" height="36" fill="#e9ecfb" stroke="#2b3a8c"/><text x="270" y="122" text-anchor="middle" fill="#1d2a6b">A=数组首址</text>
      <text x="350" y="122" font-size="13" fill="#1f9d63" font-weight="700">→ EA=A+1</text>
      <rect x="30" y="150" width="100" height="36" fill="#fbe6e6" stroke="#d04444"/><text x="80" y="172" text-anchor="middle" fill="#d04444" font-weight="700">OP</text>
      <rect x="130" y="150" width="80" height="36" fill="#f8f9fc" stroke="#5a6478"/><text x="170" y="172" text-anchor="middle">IX=2</text>
      <rect x="210" y="150" width="120" height="36" fill="#e9ecfb" stroke="#2b3a8c"/><text x="270" y="172" text-anchor="middle" fill="#1d2a6b">A=数组首址</text>
      <text x="350" y="172" font-size="13" fill="#1f9d63" font-weight="700">→ EA=A+2</text>
    </g>
    <text x="470" y="110" text-anchor="middle" font-size="11" fill="#8b93a7">IX 自增即可<br/>遍历数组元素</text>
  </svg>
  <div class="figure-caption">图 4.5.2　变址寻址遍历数组</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">数组 a[0..9] 存放在首地址 1000 开始的连续单元，用变址寻址写循环访问 a[i]。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">① 置 IX = 0（初值）<br/>② 访问指令：<code class="inline">LOAD R1, A, (IX)</code>，其中 A = 1000（数组首址），EA = 1000 + IX<br/>③ 每次循环后 <strong>IX ← IX + 1</strong>（变址寄存器自增），即可依次访问 a[0]、a[1]、a[2]…</div></div>
  <div class="answer">核心：指令中的 A（数组首址）不变，只有 IX 在变。这正是 for 循环遍历数组的机器级实现。</div>
</div>

<h3 class="sub">四、相对寻址（Relative Addressing）：与 PC 相关</h3>
<p>相对寻址中，寄存器 R 是<strong>程序计数器 PC</strong>，形式地址 A 是<strong>偏移量</strong>（带符号补码，可正可负）。</p>
<ul class="fancy">
  <li><strong>EA</strong> = (PC) + A。</li>
  <li><strong>广泛用于转移指令</strong>：转移目标 = (PC) + 偏移量，实现相对转移。程序浮动时，转移指令和目标的相对距离不变，所以无需修改指令。</li>
</ul>

<div class="callout key">
  <span class="callout-title">高频易错：PC 取值的时机</span>
  <p>转移目标地址 = (PC) + 偏移量 A。这里的 (PC) 是<strong>取指后 PC 的值</strong>（已指向下一条指令的地址），<strong>不是当前转移指令自身的地址</strong>！因为取指周期结束时 PC 已自动 +1（指向下条指令），执行转移指令时 PC 里存的就是"下条指令的地址"。</p>
  <p>不同教材/题目对 PC 的定义可能不同，做题务必先看清题目说明——多数 408 教材按"取指后 PC"计算。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">某转移指令位于内存地址 2000 处，指令字长 2 字节，按字节编址。取指后 PC = 2002。指令中偏移量 A = +50。求转移目标地址。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">取指后 PC 已指向下条指令 = 2000 + 2 = 2002。<br/>转移目标 = (PC) + A = 2002 + 50 = <strong>2052</strong>。</div></div>
  <div class="answer">答：2052。注意用取指后的 PC（2002），不是 2000——这是最常见的丢分点。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">若题设明确"取指前 PC = 2000，指令字长 2 字节，偏移量 A = −30"，求转移目标（按取指后 PC 计算）。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">取指后 PC = 2000 + 2 = 2002。<br/>转移目标 = 2002 + (−30) = <strong>1972</strong>。A 为负数表示向低地址方向转移（向前跳）。</div></div>
  <div class="answer">答：1972。偏移量是带符号的补码，可为负（向前跳转）或正（向后跳转）。</div>
</div>

<h3 class="sub">五、三种偏移寻址对比（必背）</h3>
<table class="cmp">
  <tr><th>方式</th><th>EA 公式</th><th>寄存器</th><th>形式地址 A</th><th>谁可变</th><th>主要用途</th></tr>
  <tr><td>基址寻址</td><td>(BR)+A</td><td>基址寄存器 BR（系统/OS 管理）</td><td>偏移量（短）</td><td>BR 由 OS 改</td><td>程序再定位、多道程序</td></tr>
  <tr><td>变址寻址</td><td>(IX)+A</td><td>变址寄存器 IX（用户用）</td><td>基准地址（数组首址，固定）</td><td>IX 由用户改</td><td>数组、循环处理</td></tr>
  <tr><td>相对寻址</td><td>(PC)+A</td><td>程序计数器 PC</td><td>偏移量（带符号补码）</td><td>PC 自动变化</td><td>相对转移、程序浮动</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错：基址 vs 变址（最高频辨析）</span>
  <p>两者公式都是"寄存器 + 形式地址"，<strong>区别在于谁当基地址、谁当偏移</strong>，本质是<strong>谁系统管理、谁用户使用</strong>：<br/>• <strong>基址</strong>：BR 是基地址（系统给），A 是偏移（程序内）→ 程序整体浮动用。<br/>• <strong>变址</strong>：A 是基地址（数组首），IX 是偏移（用户改）→ 数组遍历用。<br/>口诀："<strong>基址系统管、变址用户用</strong>"。再记一句：<strong>基址面向"程序搬家"，变址面向"数组遍历"，相对面向"跳转"</strong>。</p>
</div>

<h3 class="sub">六、堆栈寻址</h3>
<p><strong>堆栈寻址</strong>用于<strong>零地址指令</strong>：操作数隐含在堆栈栈顶，不显式给出地址。压栈/出栈由堆栈指针 SP 维护。</p>

<h4 class="sub">1. 硬堆栈 vs 软堆栈</h4>
<table class="cmp">
  <tr><th>类型</th><th>实现</th><th>特点</th></tr>
  <tr><td>硬堆栈</td><td>用寄存器组实现</td><td>速度快、不访存，但容量小（如 16 个字）</td></tr>
  <tr><td>软堆栈</td><td>用内存一段区域实现（SP 指向栈顶）</td><td>容量大（可用整个内存），但压栈/出栈各访存一次</td></tr>
</table>

<h4 class="sub">2. PUSH / POP 的具体步骤（以栈向低地址生长为例）</h4>
<ul class="fancy">
  <li><strong>压栈 PUSH X</strong>：(SP) − 1 → SP（先让 SP 指向新栈顶），然后把 X 写入 (SP) 单元。</li>
  <li><strong>出栈 POP X</strong>：读出 (SP) 单元内容送 X，然后 (SP) + 1 → SP（SP 回退指向原栈顶）。</li>
</ul>

<div class="figure">
  <svg viewBox="0 0 480 220" width="480" height="220" xmlns="http://www.w3.org/2000/svg">
    <text x="240" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">堆栈操作（栈在内存，SP 指向栈顶）</text>
    <g font-size="11">
      <rect x="60" y="40" width="100" height="30" fill="#f8f9fc" stroke="#8b93a7"/><text x="110" y="59" text-anchor="middle" fill="#8b93a7">…</text>
      <rect x="60" y="70" width="100" height="30" fill="#e3f6ec" stroke="#1f9d63"/><text x="110" y="89" text-anchor="middle" fill="#1f9d63">X (栈顶)</text>
      <rect x="60" y="100" width="100" height="30" fill="#fdeee2" stroke="#e8783a"/><text x="110" y="119" text-anchor="middle" fill="#cf6428">Y</text>
      <text x="40" y="89" text-anchor="end" font-size="10" fill="#d04444" font-weight="700">SP→</text>
      <text x="180" y="89" font-size="11" fill="#5a6478">执行前 SP→X</text>
    </g>
    <text x="240" y="100" text-anchor="middle" font-size="16" fill="#1f9d63" font-weight="700">POP X</text>
    <g font-size="11">
      <rect x="310" y="40" width="100" height="30" fill="#f8f9fc" stroke="#8b93a7"/><text x="360" y="59" text-anchor="middle" fill="#8b93a7">…</text>
      <rect x="310" y="70" width="100" height="30" fill="#e3f6ec" stroke="#1f9d63"/><text x="360" y="89" text-anchor="middle" fill="#1f9d63">Y (新栈顶)</text>
      <rect x="310" y="100" width="100" height="30" fill="#f8f9fc" stroke="#8b93a7" stroke-dasharray="3 3"/>
      <text x="290" y="89" text-anchor="end" font-size="10" fill="#d04444" font-weight="700">SP→</text>
      <text x="420" y="89" font-size="11" fill="#5a6478">SP+1，X 出栈</text>
    </g>
    <text x="240" y="160" text-anchor="middle" font-size="11" fill="#8b93a7">栈顶下移（栈底在上，向低地址生长）：POP 时 SP+1，PUSH 时 SP−1</text>
    <text x="240" y="185" text-anchor="middle" font-size="11" fill="#8b93a7">注意：栈生长方向决定 SP 加减——向低地址生长则 PUSH 用 SP−1</text>
  </svg>
  <div class="figure-caption">图 4.5.3　堆栈寻址（出栈操作）</div>
</div>

<h4 class="sub">3. 零地址指令的运算过程（栈运算）</h4>
<p>堆栈计算机执行 <code class="inline">ADD</code>（零地址）：</p>
<ol class="fancy">
  <li>POP 栈顶元素 → 操作数 1（SP+1）</li>
  <li>POP 次栈顶元素 → 操作数 2（SP+1）</li>
  <li>操作数 1 + 操作数 2 → 结果</li>
  <li>结果 PUSH 回栈顶（SP−1 后写入）</li>
</ol>
<p>整个过程指令中<strong>不出现任何地址</strong>，操作数全靠 SP 定位——这就是"零地址"的含义。</p>

<div class="callout warn">
  <span class="callout-title">易错：SP 的变化方向</span>
  <p>SP 加还是减，取决于<strong>堆栈生长方向</strong>。多数机器栈<strong>向低地址生长</strong>（栈底在高地址），故 PUSH 时 SP 先减再写入、POP 时先读出再 SP 加。也有向高地址生长的机器，方向相反。<strong>做题务必看清题目给定的栈生长方向</strong>。另外软堆栈压栈出栈各访存一次，硬堆栈不访存。</p>
</div>

<h3 class="sub">七、十种寻址方式综合对比大表（冲刺必背）</h3>
<table class="cmp">
  <tr><th>寻址方式</th><th>EA / 操作数来源</th><th>执行访存</th><th>寻址范围</th><th>速度</th><th>主要用途</th></tr>
  <tr><td>立即</td><td>A 即操作数</td><td>0</td><td>受 A 位数</td><td>最快</td><td>常量</td></tr>
  <tr><td>直接</td><td>EA = A</td><td>1</td><td>受 A 位数</td><td>快</td><td>全局变量</td></tr>
  <tr><td>间接</td><td>EA = (A)</td><td>≥2</td><td>全主存</td><td>慢</td><td>指针、扩大寻址</td></tr>
  <tr><td>寄存器</td><td>EA = Ri</td><td>0</td><td>寄存器数</td><td>最快</td><td>中间变量</td></tr>
  <tr><td>寄存器间接</td><td>EA = (Ri)</td><td>1</td><td>全主存</td><td>较快</td><td>指针、遍历</td></tr>
  <tr><td>基址</td><td>EA = (BR)+A</td><td>1</td><td>大（BR 决定）</td><td>较快</td><td>程序再定位</td></tr>
  <tr><td>变址</td><td>EA = (IX)+A</td><td>1</td><td>大</td><td>较快</td><td>数组、循环</td></tr>
  <tr><td>相对</td><td>EA = (PC)+A</td><td>1</td><td>PC 附近</td><td>快</td><td>转移指令</td></tr>
  <tr><td>堆栈</td><td>栈顶 (SP)</td><td>0~2</td><td>栈区</td><td>快</td><td>零地址指令</td></tr>
</table>

<div class="callout exam">
  <span class="callout-title">本章核心背诵</span>
  <p>① 三种偏移寻址"<strong>基址系统管、变址用户用、相对靠 PC</strong>"。<br/>② 相对寻址用<strong>取指后 PC</strong> 计算。<br/>③ 间接寻址访存 ≥2 次、寄存器操作不访存。<br/>④ 堆栈 SP 方向由栈生长方向决定。</p>
</div>
      `,
    },

    /* ============== 4.6 CISC 与 RISC ============== */
    {
      id: "sec-cisc-risc",
      num: "4.6",
      title: "CISC 与 RISC",
      kicker: "指令集发展",
      lead: "复杂指令集 CISC 与精简指令集 RISC 是两种指令集设计思想。两者的对比特征、RISC 的核心思想是常考的辨析题。",
      body: `
<h3 class="sub">一、两种设计思想的背景</h3>
<p>随着计算机发展，指令系统不断膨胀——为了支持高级语言、使编译器简单，人们不断增加复杂指令，形成<strong>CISC（复杂指令集计算机）</strong>。但统计发现一个惊人的现象：<strong>80% 的时间里只用到 20% 的简单指令</strong>，那些复杂指令极少被用到，却让硬件设计越来越难、越来越慢。</p>

<div class="callout tip">
  <span class="callout-title">通俗理解：CISC 的困境</span>
  <p>想象一个"什么都想包办的餐厅"：菜单上有 300 道菜（300 条指令），其中 240 道几乎没人点。厨房（硬件）要为这 240 道菜都准备专业设备，结果设备又贵又乱，还拖慢了常点的 60 道菜（高频简单指令）的出餐速度。RISC 的思路：<strong>砍掉没人点的菜，只保留常点的，把复杂的菜拆成几道简单菜的组合</strong>。</p>
</div>

<h3 class="sub">二、CISC 的主要特点</h3>
<ul class="fancy">
  <li>指令系统<strong>庞大、复杂</strong>，指令条数多（通常 100~300 条以上），格式多样，长度可变。</li>
  <li>寻址方式<strong>多</strong>（几十种），各种指令使用频度差别大。</li>
  <li><strong>访存指令不限制</strong>：大多数指令都可访存（如算术指令可直接访问内存操作数）。</li>
  <li>各种指令<strong>执行时间差别大</strong>，有的需多个周期，难以流水线优化。</li>
  <li>硬件实现复杂，微程序控制居多；<strong>优化编译困难</strong>。</li>
  <li>典型代表：x86 系列。</li>
</ul>

<h3 class="sub">三、RISC 的主要特点</h3>
<ul class="fancy">
  <li>指令系统<strong>精简</strong>，只含使用频率高的简单指令，指令条数少、格式规整、长度<strong>固定</strong>（通常 32 位定长）。</li>
  <li>寻址方式少而简单；只有<strong>取数/存数（LOAD/STORE）指令访存</strong>，其余指令操作都在寄存器间进行（<strong>LOAD-STORE 结构</strong>）。</li>
  <li>除 LOAD/STORE 外，<strong>所有指令都在一个时钟周期内完成</strong>，便于流水线。</li>
  <li>通用寄存器数量<strong>多</strong>（如 32 个），减少访存；以<strong>硬布线控制</strong>为主（速度快）。</li>
  <li><strong>优化编译</strong>更有效，重视指令流水线，支持编译优化。</li>
  <li>典型代表：MIPS、ARM、RISC-V。</li>
</ul>

<div class="figure">
  <svg viewBox="0 0 620 230" width="620" height="230" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">CISC 与 RISC 特征对比</text>
    <g font-size="11">
      <rect x="40" y="40" width="240" height="30" fill="#fbe6e6" stroke="#d04444" rx="5"/><text x="160" y="59" text-anchor="middle" fill="#d04444" font-weight="700">CISC 复杂指令集</text>
      <rect x="340" y="40" width="240" height="30" fill="#e3f6ec" stroke="#1f9d63" rx="5"/><text x="460" y="59" text-anchor="middle" fill="#1f9d63" font-weight="700">RISC 精简指令集</text>
      <text x="30" y="95" text-anchor="end" font-size="10" fill="#5a6478">指令条数</text>
      <text x="160" y="95" text-anchor="middle" fill="#5a6478">多（100~300+）</text>
      <text x="460" y="95" text-anchor="middle" fill="#5a6478">少（精选）</text>
      <text x="30" y="120" text-anchor="end" font-size="10" fill="#5a6478">指令长度</text>
      <text x="160" y="120" text-anchor="middle" fill="#5a6478">可变</text>
      <text x="460" y="120" text-anchor="middle" fill="#5a6478">固定</text>
      <text x="30" y="145" text-anchor="end" font-size="10" fill="#5a6478">寻址方式</text>
      <text x="160" y="145" text-anchor="middle" fill="#5a6478">多</text>
      <text x="460" y="145" text-anchor="middle" fill="#5a6478">少</text>
      <text x="30" y="170" text-anchor="end" font-size="10" fill="#5a6478">访存指令</text>
      <text x="160" y="170" text-anchor="middle" fill="#5a6478">大多数指令可访存</text>
      <text x="460" y="170" text-anchor="middle" fill="#5a6478">仅 LOAD/STORE 访存</text>
      <text x="30" y="195" text-anchor="end" font-size="10" fill="#5a6478">寄存器数</text>
      <text x="160" y="195" text-anchor="middle" fill="#5a6478">少</text>
      <text x="460" y="195" text-anchor="middle" fill="#5a6478">多</text>
      <text x="30" y="220" text-anchor="end" font-size="10" fill="#5a6478">控制方式</text>
      <text x="160" y="220" text-anchor="middle" fill="#5a6478">微程序为主</text>
      <text x="460" y="220" text-anchor="middle" fill="#5a6478">硬布线为主</text>
    </g>
    <line x1="290" y1="78" x2="290" y2="222" stroke="#8b93a7" stroke-dasharray="3 3"/>
  </svg>
  <div class="figure-caption">图 4.6.1　CISC 与 RISC 特征对比</div>
</div>

<h3 class="sub">四、两者的对比总结（10 项）</h3>
<table class="cmp">
  <tr><th>比较项</th><th>CISC</th><th>RISC</th></tr>
  <tr><td>设计目标</td><td>增强指令功能，缩小软硬语义差距</td><td>简化指令，提高流水线效率</td></tr>
  <tr><td>指令条数</td><td>多（100~300+）</td><td>少（精选高频指令）</td></tr>
  <tr><td>指令长度/格式</td><td>可变长、格式多样</td><td>定长（常 32 位）、格式规整</td></tr>
  <tr><td>寻址方式</td><td>多（几十种）</td><td>少而简单</td></tr>
  <tr><td>访存指令</td><td>大多数指令可访存</td><td>只有 LOAD/STORE 访存</td></tr>
  <tr><td>指令执行时间</td><td>差异大，多周期</td><td>多数一周期</td></tr>
  <tr><td>通用寄存器数</td><td>少</td><td>多（32 个左右）</td></tr>
  <tr><td>控制方式</td><td>微程序为主</td><td>硬布线为主</td></tr>
  <tr><td>流水线</td><td>难以优化</td><td>易于实现高效流水线</td></tr>
  <tr><td>编译</td><td>编译器简单但优化难</td><td>编译器复杂但优化空间大</td></tr>
  <tr><td>功耗/成本</td><td>高</td><td>低，适合嵌入式/移动</td></tr>
  <tr><td>代表</td><td>x86</td><td>MIPS、ARM、RISC-V</td></tr>
</table>

<h3 class="sub">五、RISC 核心特征深度解析</h3>

<h4 class="sub">1. LOAD-STORE 结构：为什么只有访存指令能访存？</h4>
<p>RISC 把"访问内存"和"算术运算"彻底分开：<strong>LOAD</strong> 把数据从内存搬到寄存器，<strong>STORE</strong> 把数据从寄存器写回内存，<strong>加减乘除等运算只操作寄存器</strong>。</p>
<div class="callout tip">
  <span class="callout-title">这样设计的好处</span>
  <p>① 运算指令格式统一（全是 RR 型），译码简单、单周期执行；② 访存指令只有两种，规则清晰；③ 编译器可自由安排"何时取数据、何时运算"，优化空间大。代价是"算个加法要先 LOAD 再 ADD 再 STORE"，指令条数变多，但每条都很快。</p>
</div>

<h4 class="sub">2. 为什么能单周期执行？</h4>
<p>指令简单、格式规整、操作数都在寄存器——译码和运算都很快，可以做到"每个时钟周期完成一条指令"。这为流水线（第五章内容）创造了最理想的条件：每条指令占的时间一样，流水线不会因长短不一而停顿。</p>

<h4 class="sub">3. 为什么寄存器要多？</h4>
<p>既然运算只在寄存器间进行，寄存器就是"工作台"。工作台越多，数据越少往返内存，程序越快。这也是编译器优化的基础（寄存器分配）。</p>

<h4 class="sub">4. 为什么用硬布线控制？</h4>
<p>指令少而规整 → 控制逻辑可以用组合逻辑电路（硬布线）直接实现，速度快；不需要微程序那种"查控存"的额外开销。与第五章"硬布线适合 RISC、微程序适合 CISC"完全呼应。</p>

<h3 class="sub">六、现代 x86：CISC 外壳 + RISC 内核</h3>
<p>现代 Intel/AMD 的 x86 处理器为了兼容老软件，<strong>对外仍是 CISC 指令集</strong>（指令多、格式杂、可直接访存）；但<strong>内部把 x86 指令翻译成类似 RISC 的微操作（micro-ops）</strong>，再在 RISC 式的执行核心上执行。这样既保住了 CISC 的软件兼容，又获得了 RISC 的高效流水线。</p>
<div class="callout tip">
  <span class="callout-title">前沿延伸</span>
  <p>这个"翻译层"就是处理器内部的<strong>指令译码器 + 微操作调度器</strong>。理解 CISC/RISC 对比，能帮助你理解为什么"一个 x86 指令在内部可能要执行几个微操作"，也解释了下章流水线的复杂性来源之一。</p>
</div>

<div class="callout key">
  <span class="callout-title">核心考点</span>
  <p>RISC 的精髓：<strong>简单、规整、单周期、LOAD-STORE、硬布线、多寄存器、重流水线</strong>。RISC "<strong>只有 LOAD/STORE 访存</strong>"是最常考的特征。注意：RISC 并非单纯"指令少"，而是<strong>设计理念</strong>——通过简化指令让硬件易实现、流水线高效，把复杂性上推给编译器。</p>
</div>

<div class="callout warn">
  <span class="callout-title">易错辨析</span>
  <p>① RISC 的指令条数"<strong>少</strong>"是相对于 CISC 的<strong>精选</strong>，并非越少越好，关键是高频、规整、单周期。<br/>② "<strong>只有 LOAD/STORE 指令访问内存</strong>"是 RISC 特征，CISC 中算术指令也能直接用内存操作数。<br/>③ CISC 用<strong>微程序控制</strong>居多，RISC 用<strong>硬布线控制</strong>居多——与第五章 CPU 联系紧密。<br/>④ RISC 的"单周期"指<strong>除 LOAD/STORE 外</strong>的指令单周期，LOAD/STORE 因访存可能多周期。</p>
</div>
      `,
    },

    /* ============== 4.7 程序的机器级代码 ============== */
    {
      id: "sec-machine-code",
      num: "4.7",
      title: "程序的机器级代码表示",
      kicker: "新增考点",
      lead: "408 新增要求：能用汇编语言分析高级语言程序对应的机器级代码。重点是 x86 常用指令、寄存器、两种汇编语法格式及函数调用栈帧。",
      body: `
<h3 class="sub">一、为什么要学机器级代码</h3>
<p>高级语言程序经<strong>编译</strong>后变成机器级代码（汇编代码 → 机器指令）。408 要求能看懂<strong>x86 汇编</strong>，理解 C 程序（如选择、循环、函数调用）如何映射到机器指令，这是连接"指令系统"与"CPU 数据通路"的桥梁。</p>

<div class="callout tip">
  <span class="callout-title">通俗理解</span>
  <p>高级语言是"高层计划"，汇编是"逐条指令的详细清单"。学这一节就像学会"把中文需求翻译成机器能执行的步骤"。看懂了汇编，你才能真正理解：数组访问为什么能快、函数调用为什么有开销、指针到底是什么。</p>
</div>

<h3 class="sub">二、x86 通用寄存器</h3>
<p>x86-32 有 8 个通用寄存器（x86-64 扩展为 16 个，用 r 前缀如 RAX），各有约定俗成的用途：</p>
<table class="cmp">
  <tr><th>寄存器</th><th>约定用途</th></tr>
  <tr><td>EAX / RAX</td><td>累加器，存<strong>函数返回值</strong>、参与乘除</td></tr>
  <tr><td>EBX / RBX</td><td>基址寄存器</td></tr>
  <tr><td>ECX / RCX</td><td>计数器，循环计数、串操作计数</td></tr>
  <tr><td>EDX / RDX</td><td>数据寄存器，乘除高位、I/O 端口</td></tr>
  <tr><td>ESI / RSI</td><td>源变址（串操作源地址）</td></tr>
  <tr><td>EDI / RDI</td><td>目的变址（串操作目的地址）</td></tr>
  <tr><td>EBP / RBP</td><td>基址指针，指向当前<strong>栈帧底部</strong></td></tr>
  <tr><td>ESP / RSP</td><td>栈指针，指向<strong>栈顶</strong>（随 push/pop 自动变化）</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">最高频考点：返回值在 EAX</span>
  <p>x86 调用约定规定：<strong>函数返回值放在 EAX</strong>。做题时看到函数末尾把某个值 mov 进 eax 再 ret，就知道它是返回值。EBP 管"栈帧底部"、ESP 管"栈顶"——这是栈帧分析的两个坐标。</p>
</div>

<h3 class="sub">三、两种汇编语法格式：AT&T 与 Intel</h3>
<p>x86 汇编有<strong>AT&T 语法</strong>和<strong>Intel 语法</strong>两种，Linux 下 GCC 默认用 AT&T 语法，Windows/教材常用 Intel 语法。408 两种都可能涉及，要能互相转换。</p>

<table class="cmp">
  <tr><th>区别点</th><th>AT&T 语法</th><th>Intel 语法</th></tr>
  <tr><td>源/目的顺序</td><td>源在前，目的在后：<code class="inline">mov src, dst</code></td><td>目的在前，源在后：<code class="inline">mov dst, src</code></td></tr>
  <tr><td>寄存器前缀</td><td>加 <code class="inline">%</code>，如 <code class="inline">%eax</code></td><td>无前缀，如 <code class="inline">eax</code></td></tr>
  <tr><td>立即数前缀</td><td>加 <code class="inline">$</code>，如 <code class="inline">$5</code></td><td>无前缀，如 <code class="inline">5</code></td></tr>
  <tr><td>内存寻址</td><td><code class="inline">disp(base, index, scale)</code></td><td><code class="inline">[base + index*scale + disp]</code></td></tr>
  <tr><td>操作数大小</td><td>指令加后缀 b/w/l/q，如 <code class="inline">movl</code></td><td>用 ptr 说明，如 <code class="inline">mov dword ptr</code></td></tr>
</table>

<div class="callout key">
  <span class="callout-title">最易混淆点：方向！</span>
  <p><strong>AT&T 是"源→目的"（左源右目），Intel 是"目的←源"（左目右源）</strong>。看到 <code class="inline">mov %eax, %ebx</code>（AT&T）等价于 Intel 的 <code class="inline">mov ebx, eax</code>，都是把 eax 的值送给 ebx。考试务必先确认语法格式再看方向——方向搞反，全题皆错。</p>
</div>

<h4 class="sub">两种语法对照示例</h4>
<table class="cmp">
  <tr><th>含义</th><th>AT&T</th><th>Intel</th></tr>
  <tr><td>eax = 5（立即数）</td><td><code class="inline">movl $5, %eax</code></td><td><code class="inline">mov eax, 5</code></td></tr>
  <tr><td>ebx = eax</td><td><code class="inline">movl %eax, %ebx</code></td><td><code class="inline">mov ebx, eax</code></td></tr>
  <tr><td>eax = 内存[ebx+ecx*4+8]</td><td><code class="inline">movl 8(%ebx,%ecx,4), %eax</code></td><td><code class="inline">mov eax, [ebx+ecx*4+8]</code></td></tr>
</table>

<h3 class="sub">四、常用 x86 指令（每条都讲清含义和用法）</h3>
<table class="cmp">
  <tr><th>指令</th><th>含义（以 Intel 语法为例）</th><th>典型用法</th></tr>
  <tr><td><code class="inline">mov dst, src</code></td><td>把 src 送入 dst（数据传送）</td><td>给变量赋值、寄存器间传送</td></tr>
  <tr><td><code class="inline">add dst, src</code></td><td>dst ← dst + src</td><td>累加求和</td></tr>
  <tr><td><code class="inline">sub dst, src</code></td><td>dst ← dst − src</td><td>减法</td></tr>
  <tr><td><code class="inline">imul dst, src</code></td><td>有符号乘法，dst ← dst × src</td><td>乘法</td></tr>
  <tr><td><code class="inline">inc dst</code> / <code class="inline">dec dst</code></td><td>dst ← dst + 1 / dst ← dst − 1</td><td>循环计数 i++ / i--</td></tr>
  <tr><td><code class="inline">cmp a, b</code></td><td>比较 a、b（做 a−b 设标志位，不改 a、b）</td><td>条件判断的前置比较</td></tr>
  <tr><td><code class="inline">jmp label</code></td><td>无条件跳转到 label</td><td>循环、跳过</td></tr>
  <tr><td><code class="inline">je / jne / jg / jl label</code></td><td>条件跳转（相等/不等/大于/小于）</td><td>if、循环条件</td></tr>
  <tr><td><code class="inline">push src</code> / <code class="inline">pop dst</code></td><td>压栈 / 出栈（ESP 自动调整）</td><td>保存现场、传递参数</td></tr>
  <tr><td><code class="inline">call func</code> / <code class="inline">ret</code></td><td>调用函数 / 返回（配合栈）</td><td>函数调用</td></tr>
  <tr><td><code class="inline">lea dst, [mem]</code></td><td>把内存<strong>地址</strong>（不是内容）送入 dst</td><td>算地址、高效加法</td></tr>
</table>

<h4 class="sub">lea 指令的妙用</h4>
<p><code class="inline">lea</code>（load effective address）本意是"取有效地址"，但常被用来<strong>做加法运算</strong>：如 <code class="inline">lea eax, [ebx + ecx*4 + 10]</code> 直接算出 ebx+ecx*4+10 存入 eax，<strong>不访存</strong>。编译器常把它当作"免费"的乘加运算（乘以 2、3、4、5、8 等）。它是"算地址不取数"的高效运算工具。</p>

<h3 class="sub">五、高级语言到机器码的映射（核心技能）</h3>

<h4 class="sub">1. 选择结构 if-else</h4>
<div class="solution">
  <div class="step"><div class="step-num">C</div><div class="step-body"><code class="inline">if (a > b) x = 1; else x = 2;</code></div></div>
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>cmp eax, ebx      ; 比较 a、b（a 在 eax，b 在 ebx）</code><br/><code>jle L_else        ; 若 a≤b 跳到 else（jle=小于等于跳）</code><br/><code>mov ecx, 1        ; x = 1（if 分支）</code><br/><code>jmp L_end</code><br/><code>L_else: mov ecx, 2 ; x = 2（else 分支）</code><br/><code>L_end:</code></div></div>
  <div class="step"><div class="step-num">点</div><div class="step-body"><strong>条件跳转方向与 C 的条件相反</strong>：C 是"满足 a&gt;b 执行 if 体"，汇编翻译成"不满足（a≤b）则跳过 if 体到 else"。这是因为编译器习惯"条件不满足时跳过"——看到 <code class="inline">jle</code> 跳走，就说明 if 条件被取反了。</div></div>
</div>

<h4 class="sub">2. for 循环</h4>
<div class="solution">
  <div class="step"><div class="step-num">C</div><div class="step-body"><code class="inline">for (i=0; i&lt;n; i++) sum += a[i];</code></div></div>
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>mov ecx, 0       ; i = 0（用 ecx 当计数器）</code><br/><code>mov eax, 0       ; sum = 0</code><br/><code>L: cmp ecx, n    ; 比较 i 和 n</code><br/><code>jge L_end        ; i≥n 则结束（条件取反：i&lt;n 才继续）</code><br/><code>add eax, [a + ecx*4] ; sum += a[i]（int 4 字节，i*4 偏移）</code><br/><code>inc ecx          ; i++</code><br/><code>jmp L            ; 回到判断</code><br/><code>L_end:</code></div></div>
  <div class="step"><div class="step-num">点</div><div class="step-body">① 数组访问 <code class="inline">a[i]</code> 用<strong>变址寻址</strong>：<code class="inline">[a + ecx*4]</code>，a 是首地址、ecx 是下标、4 是 int 字节数——这正是 4.5 节变址寻址的真实应用！<br/>② 循环用 <code class="inline">cmp + jge</code> 判断结束，<strong>条件也是取反的</strong>（C 是 i&lt;n 继续，汇编是 i≥n 跳出）。</div></div>
</div>

<h4 class="sub">3. while 循环</h4>
<div class="solution">
  <div class="step"><div class="step-num">C</div><div class="step-body"><code class="inline">while (x &gt; 0) x -= 2;</code></div></div>
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>L: cmp eax, 0     ; 比较 x 和 0</code><br/><code>jle L_end        ; x≤0 则退出（条件取反）</code><br/><code>sub eax, 2       ; x -= 2</code><br/><code>jmp L            ; 回到判断</code><br/><code>L_end:</code></div></div>
  <div class="step"><div class="step-num">点</div><div class="step-body">while 和 for 结构几乎一样（for 就是"初始化 + while 条件 + 步进"）。注意 <code class="inline">cmp</code> 只设标志位不改变操作数。</div></div>
</div>

<h4 class="sub">4. switch-case（跳转表思想）</h4>
<div class="solution">
  <div class="step"><div class="step-num">C</div><div class="step-body"><code class="inline">switch(k) { case 0: a; break; case 1: b; break; default: c; }</code></div></div>
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>cmp eax, 1       ; k 超过最大 case 值？</code><br/><code>jg L_default     ; k&gt;1 去 default</code><br/><code>test eax, eax   ; k&lt;0？</code><br/><code>js L_default    ; k&lt;0 去 default</code><br/><code>jmp [JMPTAB + eax*4] ; 跳转表按 k 跳转！</code><br/><code>JMPTAB: .long L0, L1 ; 跳转表存各 case 的地址</code></div></div>
  <div class="step"><div class="step-num">点</div><div class="step-body"><strong>跳转表</strong>：把各 case 代码的<strong>地址</strong>存在一张表里，用 <code class="inline">[JMPTAB + k*4]</code> 按 k 值直接查表跳到对应 case（又是变址寻址！）。跳转表让 switch 比一连串 if-else 更快。若 case 值不连续，编译器才退化为 if-else 链。</div></div>
</div>

<h4 class="sub">5. 数组与指针</h4>
<div class="solution">
  <div class="step"><div class="step-num">C</div><div class="step-body"><code class="inline">int *p = &amp;a[0]; x = *(p + 3);</code>（取 a[3] 的值）</div></div>
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>lea eax, [a]     ; p = a 的地址（lea 取地址！）</code><br/><code>mov ecx, [eax + 12] ; x = *(p+3) = 内存[a+3*4]</code></div></div>
  <div class="step"><div class="step-num">点</div><div class="step-body"><strong>指针的本质</strong>：指针变量里存的就是地址。<code class="inline">&amp;a[0]</code> 取地址用 lea（算地址），<code class="inline">*(p+3)</code> 解引用用 mov 带偏移（取内容）。指针运算 p+3 实际加的是 3×sizeof(int)=12 字节——这就是"指针加 1 移动一个元素"的硬件原因。</div></div>
</div>

<h4 class="sub">6. 结构体访问</h4>
<div class="solution">
  <div class="step"><div class="step-num">C</div><div class="step-body"><code class="inline">struct S { int a; char b; }; s.a = 5;</code></div></div>
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>mov [s + 0], 5    ; a 在偏移 0 处</code><br/><code>mov [s + 4], 0    ; b 在偏移 4 处（int 4 字节对齐后）</code></div></div>
  <div class="step"><div class="step-num">点</div><div class="step-body">结构体成员按<strong>声明顺序</strong>和<strong>对齐规则</strong>连续存放，每个成员有固定偏移。访问成员 = 结构体首地址 + 成员偏移（又是变址/偏移寻址）。编译时偏移就已确定。</div></div>
</div>

<h3 class="sub">六、函数调用与栈帧（极其详细）</h3>
<p>函数调用通过<strong>栈</strong>传递参数、保存返回地址和局部变量。每个函数在栈上有一段区域称为<strong>栈帧（stack frame）</strong>，由 EBP（帧底）和 ESP（栈顶）界定。</p>

<div class="figure">
  <svg viewBox="0 0 480 320" width="480" height="320" xmlns="http://www.w3.org/2000/svg">
    <text x="240" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">函数调用时的栈帧结构</text>
    <g font-size="11">
      <rect x="120" y="35" width="240" height="32" fill="#fdeee2" stroke="#e8783a"/><text x="240" y="55" text-anchor="middle" fill="#cf6428">调用者的栈帧 …</text>
      <rect x="120" y="67" width="240" height="32" fill="#fbe6e6" stroke="#d04444"/><text x="240" y="87" text-anchor="middle" fill="#d04444">实参 / 参数（压栈）</text>
      <rect x="120" y="99" width="240" height="32" fill="#fbe6e6" stroke="#d04444"/><text x="240" y="119" text-anchor="middle" fill="#d04444">返回地址（call 压入）</text>
      <rect x="120" y="131" width="240" height="32" fill="#e9ecfb" stroke="#2b3a8c"/><text x="240" y="151" text-anchor="middle" fill="#1d2a6b" font-weight="700">保存的 EBP（旧帧底）</text>
      <rect x="120" y="163" width="240" height="32" fill="#e3f6ec" stroke="#1f9d63"/><text x="240" y="183" text-anchor="middle" fill="#1f9d63" font-weight="700">← EBP 当前函数帧底</text>
      <rect x="120" y="195" width="240" height="32" fill="#f8f9fc" stroke="#5a6478"/><text x="240" y="215" text-anchor="middle" fill="#5a6478">局部变量</text>
      <rect x="120" y="227" width="240" height="32" fill="#fbf2dc" stroke="#c98a1e"/><text x="240" y="247" text-anchor="middle" fill="#c98a1e">← ESP 栈顶</text>
    </g>
    <text x="60" y="180" text-anchor="middle" font-size="10" fill="#1d2a6b" font-weight="700">高地址</text>
    <line x1="60" y1="60" x2="60" y2="240" stroke="#8b93a7" stroke-width="1.5"/><polygon points="60,250 55,240 65,240" fill="#8b93a7"/>
    <text x="60" y="270" text-anchor="middle" font-size="10" fill="#1d2a6b" font-weight="700">低地址</text>
    <text x="240" y="290" text-anchor="middle" font-size="10" fill="#8b93a7">函数执行时：push 旧 EBP → mov EBP,ESP → 在 [EBP-...] 放局部变量</text>
    <text x="240" y="308" text-anchor="middle" font-size="10" fill="#8b93a7">返回时：mov ESP,EBP → pop EBP → ret（恢复调用者栈帧）</text>
  </svg>
  <div class="figure-caption">图 4.7.1　函数调用的栈帧结构</div>
</div>

<h4 class="sub">1. 调用者的步骤（caller）</h4>
<ol class="fancy">
  <li>把<strong>实参</strong>压栈（cdecl 约定从右到左压入）。</li>
  <li>执行 <code class="inline">call func</code>：硬件先把<strong>返回地址</strong>（call 下一条指令的地址）压栈，再跳转到 func 入口。此时栈上从高到低是：参数 → 返回地址。</li>
</ol>

<h4 class="sub">2. 被调用者的"序言"（prologue）</h4>
<ol class="fancy">
  <li><code class="inline">push ebp</code>：保存调用者的帧底（旧 EBP）到栈。</li>
  <li><code class="inline">mov ebp, esp</code>：把当前栈顶赋给 EBP，建立<strong>本函数的新帧底</strong>。从此 EBP 固定，用它访问本帧数据。</li>
  <li>分配局部变量空间（<code class="inline">sub esp, N</code> 或直接 <code class="inline">mov [ebp-4], ...</code>）。</li>
</ol>

<h4 class="sub">3. 参数和局部变量的位置（推导！）</h4>
<p>栈帧建立后，从 EBP 出发：</p>
<table class="cmp">
  <tr><th>偏移</th><th>内容</th><th>推导</th></tr>
  <tr><td>[EBP + 8]</td><td>第一个参数</td><td>EBP 之上依次是：旧 EBP(4B) → 返回地址(4B) → 参数区起点。所以第一个参数在 EBP+4+4 = EBP+8</td></tr>
  <tr><td>[EBP + 4]</td><td>返回地址</td><td>紧邻旧 EBP 上方</td></tr>
  <tr><td>[EBP]</td><td>保存的旧 EBP</td><td>帧底</td></tr>
  <tr><td>[EBP − 4]</td><td>第一个局部变量</td><td>帧底下方（低地址）是局部变量区</td></tr>
  <tr><td>[EBP − 8]</td><td>第二个局部变量</td><td>依次向下</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">必记结论</span>
  <p><strong>参数在 [EBP+8] 起（正偏移），局部变量在 [EBP−4] 起（负偏移），[EBP+4] 是返回地址</strong>。看到 <code class="inline">[ebp+8]</code> 就知道在取参数，看到 <code class="inline">[ebp-4]</code> 就知道在操作局部变量。</p>
</div>

<h4 class="sub">4. 被调用者的"尾声"（epilogue）</h4>
<ol class="fancy">
  <li><code class="inline">mov esp, ebp</code>：把 ESP 恢复到帧底（快速释放局部变量空间）。</li>
  <li><code class="inline">pop ebp</code>：恢复调用者的旧帧底。</li>
  <li><code class="inline">ret</code>：弹出返回地址并跳回去（等价于 <code class="inline">pop PC</code>）。</li>
  <li>若参数由调用者压入（cdecl），调用者还需 <code class="inline">add esp, 参数字节数</code> 清理栈。</li>
</ol>

<h4 class="sub">5. 完整例题：由汇编还原 C 函数</h4>
<div class="solution">
  <div class="step"><div class="step-num">汇</div><div class="step-body"><code>func:</code><br/><code>  push ebp            ; 保存旧帧底</code><br/><code>  mov ebp, esp        ; 建新帧底</code><br/><code>  mov eax, [ebp+8]    ; 取第一个参数（int a）</code><br/><code>  mov ecx, [ebp+12]   ; 取第二个参数（int b）</code><br/><code>  add eax, ecx        ; eax = a + b</code><br/><code>  mov [ebp-4], eax    ; 局部变量 sum = a+b</code><br/><code>  mov eax, [ebp-4]    ; 返回值 = sum → eax</code><br/><code>  mov esp, ebp</code><br/><code>  pop ebp</code><br/><code>  ret</code></div></div>
  <div class="step"><div class="step-num">还原</div><div class="step-body">① [ebp+8] 和 [ebp+12] 是两个参数 → <code class="inline">int func(int a, int b)</code><br/>② [ebp-4] 是局部变量 → <code class="inline">int sum = a + b;</code><br/>③ 最后 eax = sum 并 ret → <code class="inline">return sum;</code></div></div>
  <div class="answer">还原结果：<code class="inline">int func(int a, int b) { int sum = a + b; return sum; }</code></div>
</div>

<h3 class="sub">七、常见调用约定（简介）</h3>
<table class="cmp">
  <tr><th>约定</th><th>参数传递</th><th>栈清理</th><th>说明</th></tr>
  <tr><td>cdecl</td><td>从右到左压栈</td><td>调用者清理</td><td>C 语言默认，可变参数函数必须用它</td></tr>
  <tr><td>stdcall</td><td>从右到左压栈</td><td>被调用者清理</td><td>Windows API 常用，不可变参数</td></tr>
  <tr><td>fastcall</td><td>前两个参数用寄存器（ECX/EDX），其余压栈</td><td>被调用者清理</td><td>更快，减少压栈</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">调用约定的意义</span>
  <p>调用约定规定"参数怎么传、谁清理栈、返回值放哪"。408 主要考 cdecl（C 默认）：<strong>参数从右到左压栈、调用者清理、返回值在 EAX</strong>。记住这三条，函数调用相关的题都能分析。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>408 常以"<strong>给一段 C 代码和对应汇编，问某条指令作用/某变量在哪个寄存器或栈中位置</strong>"出题。要点：① 认准语法格式（AT&T/Intel）确定方向；② 看懂 <code class="inline">cmp + 条件跳转</code> 对应的 C 条件（方向相反）；③ 用 <code class="inline">[ebp+8]</code> 找参数、<code class="inline">[ebp-4]</code> 找局部变量；④ 返回值看 EAX；⑤ 数组/指针/结构体访问都是"基址+变址+偏移"寻址的组合应用。</p>
</div>

<div class="callout tip">
  <span class="callout-title">本章与下章的联系</span>
  <p>本章讲了"指令是什么、怎么寻址"，下一章"中央处理器 CPU"将讲"<strong>这些指令在硬件上如何取指、译码、执行</strong>"——即数据通路与控制器。学完第四章，第五章的指令执行流程就有了具体对象。两者一脉相承，建议连起来复习。</p>
</div>
      `,
    },
  ],
}, { quiz: {
  questions: [
    /* ---- 4.1 指令格式 ---- */
    {
      type: "choice", sec: "sec-overview",
      q: "指令系统中，地址码字段的作用是？",
      options: [
        "指明指令执行什么操作",
        "指出操作数的地址或操作数本身",
        "指出下一条指令的地址",
        "指出指令的寻址方式"
      ],
      answer: 1,
      explain: "指令 = 操作码 + 地址码。操作码指明“做什么操作”，地址码指出“操作数的信息”（可以是操作数本身、寄存器号、内存地址等）。下条指令地址由 PC 给出（顺序）或转移指令给出（跳跃），不属于一般地址码的固定作用。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "若机器按字节编址，指令的地址码字段为 20 位，则该指令可直接寻址的存储空间为？",
      options: ["1MB", "2MB", "512KB", "16MB"],
      answer: 0,
      explain: "n 位地址码可直接寻址 2ⁿ 个单元。按字节编址时，20 位 → 2²⁰ 字节 = 1MB。注意单位：2²⁰ B = 1024KB = 1MB。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "三地址指令 OP A1 A2 A3 执行 (A1)+(A2)→A3，若 A1、A2、A3 均为内存地址，则执行该指令（含取指）共访存几次？",
      options: ["3 次", "4 次", "6 次", "7 次"],
      answer: 1,
      explain: "取指 1 次 + 执行阶段访存：读 A1、读 A2、写 A3 各 1 次，共 3 次。总计 1+3 = 4 次。务必把“取指”那一次算上。"
    },
    {
      type: "tf", sec: "sec-overview",
      q: "指令字长一定等于机器字长。",
      answer: 1,
      explain: "错误。指令字长是一条指令所占位数，机器字长是 CPU 一次处理的位数，两者可以不同。定长指令格式的指令字长常取机器字长的整数倍，但变长指令的各条指令长度可不同，与机器字长无固定关系。"
    },

    /* ---- 4.2 操作码扩展 ---- */
    {
      type: "choice", sec: "sec-opcode",
      q: "某机指令字长 16 位，每个地址码 4 位，采用扩展操作码。若设计三地址指令 15 条，则三地址指令的操作码字段为几位？留给下层的扩展标志是？",
      options: [
        "4 位，留 1 个编码（1111）扩展",
        "4 位，留 0 个编码（全用）",
        "8 位，留 1 个编码扩展",
        "3 位，留 1 个编码扩展"
      ],
      answer: 0,
      explain: "三地址指令占用 4 位 OP + 3×4 位地址 = 16 位，OP 为 4 位。要留 1 个编码（1111）作为扩展标志给下层，故可用 2⁴−1 = 15 条。若不留标志则无法向下扩展。"
    },
    {
      type: "choice", sec: "sec-opcode",
      q: "16 位指令字，每地址码 4 位，扩展操作码方案：三地址 15 条、二地址 15 条、一地址 15 条、零地址 16 条，总共可表示多少条指令？",
      options: ["16 条", "46 条", "61 条", "64 条"],
      answer: 2,
      explain: "15 + 15 + 15 + 16 = 61 条。每层（除最末层）留 1 个编码扩展，故各得 2⁴−1=15；最末层不扩展，取满 2⁴=16。"
    },
    {
      type: "tf", sec: "sec-opcode",
      q: "采用扩展操作码时，每一层（含最末层）都必须保留一个编码作为向下扩展的标志。",
      answer: 1,
      explain: "错误。只有需要“继续向下扩展”的层才保留一个标志编码（用 2ⁿ−1 条）；最末一层不再向下扩展，可取满 2ⁿ 条。这正是“每层减一，末层取满”的口诀。"
    },
    {
      type: "choice", sec: "sec-opcode",
      q: "关于扩展操作码与哈夫曼编码，下列说法正确的是？",
      options: [
        "两者无关，是不同概念",
        "扩展操作码借鉴哈夫曼思想，高频指令用短操作码、低频用长操作码",
        "扩展操作码让所有指令操作码等长",
        "哈夫曼编码用于压缩数据，与指令格式无关"
      ],
      answer: 1,
      explain: "扩展操作码的本质是变长操作码，借鉴哈夫曼编码“高频用短码、低频用长码”的思想，在有限指令字长内表示更多指令并节省空间。它不是定长操作码。"
    },

    /* ---- 4.3 指令寻址 ---- */
    {
      type: "choice", sec: "sec-ins-addr",
      q: "关于指令寻址，下列说法正确的是？",
      options: [
        "顺序寻址由 PC 自动完成，每取一条指令 PC 加 1 个字节",
        "跳跃寻址由转移指令修改 PC 实现",
        "跳跃寻址后必须重新顺序寻址才能继续执行",
        "指令寻址和数据寻址是完全独立、互不关联的两个概念"
      ],
      answer: 1,
      explain: "跳跃寻址的本质是转移指令把目标地址装入 PC，改变执行顺序，A 对。顺序寻址中 PC 加的是“一个指令字长”（按字编址加一个字，按字节编址加指令字节数），不一定是 1 字节，A 错。跳跃后若无新转移即继续顺序执行，C 错。跳跃寻址的“目标地址”本身由数据寻址方式形成，二者有关联，D 错。"
    },
    {
      type: "tf", sec: "sec-ins-addr",
      q: "跳跃寻址的下一条指令地址是通过数据寻址方式形成的。",
      answer: 0,
      explain: "正确。转移指令中的目标地址（如 JMP 的目的地址）本身就是操作数地址，需通过某种数据寻址方式（相对、间接、直接等）形成有效地址，再装入 PC。这是指令寻址与数据寻址的关联点。"
    },

    /* ---- 4.4 数据寻址（基本） ---- */
    {
      type: "choice", sec: "sec-data-addr1",
      q: "下列寻址方式中，执行阶段访存次数为 0 的是？",
      options: ["直接寻址", "寄存器间接寻址", "立即寻址和寄存器寻址", "间接寻址"],
      answer: 2,
      explain: "立即寻址操作数就在指令中、寄存器寻址操作数在寄存器中，执行阶段都无需访存（0 次）。直接寻址 1 次、寄存器间接 1 次、间接寻址 ≥2 次。注意：若问“含取指”则都要加 1 次。"
    },
    {
      type: "choice", sec: "sec-data-addr1",
      q: "某指令采用一次间接寻址，地址码 A = 200，内存 200 号单元内容为 500，500 号单元内容为 1000。则该指令取到的操作数是？执行阶段访存几次？",
      options: ["1000，访存 1 次", "500，访存 1 次", "1000，访存 2 次", "500，访存 2 次"],
      answer: 2,
      explain: "一次间址 EA=(A)=(200)=500，再从 500 号单元取操作数 = 1000。执行阶段访存 2 次（先取 EA、再取操作数）。若是二次间址则要再跟一次指针。"
    },
    {
      type: "choice", sec: "sec-data-addr1",
      q: "寄存器间接寻址的有效地址 EA 是？",
      options: ["EA = Ri", "EA = (Ri)", "EA = A", "EA = (A)"],
      answer: 1,
      explain: "寄存器间接寻址中，指令给出寄存器号 Ri，该寄存器内容才是操作数的有效地址，即 EA = (Ri)。寄存器寻址则是 EA = Ri（直接用寄存器内容作操作数，不访存）。"
    },
    {
      type: "choice", sec: "sec-data-addr1",
      q: "为了扩大寻址范围、访问整个主存空间，最适合采用？",
      options: ["直接寻址", "立即寻址", "寄存器寻址", "间接寻址或寄存器间接寻址"],
      answer: 3,
      explain: "直接/立即寻址受地址码位数限制，寻址范围有限；寄存器寻址只能访问寄存器。间接寻址中 A 单元存放的是全字长地址（可寻址整个主存），寄存器间接同理（寄存器全字长存地址），故能扩大寻址范围。代价是多访存。"
    },
    {
      type: "tf", sec: "sec-data-addr1",
      q: "直接寻址中，形式地址 A 就是操作数本身。",
      answer: 1,
      explain: "错误。直接寻址中形式地址 A 是有效地址 EA（A 即内存单元地址），操作数在内存 A 单元里。形式地址 A 是操作数本身的，是立即寻址。"
    },

    /* ---- 4.5 数据寻址（偏移/堆栈） ---- */
    {
      type: "choice", sec: "sec-data-addr2",
      q: "变址寻址中，EA = (IX) + A，其中 A 和 IX 的典型角色是？",
      options: [
        "A 是偏移量，IX 是基地址",
        "A 是基地址（数组首址），IX 是变址量（用户可改）",
        "A 和 IX 都是偏移量",
        "A 是寄存器号，IX 是内存地址"
      ],
      answer: 1,
      explain: "变址寻址中形式地址 A 通常是数组首址等基准地址（固定），变址寄存器 IX 由用户修改（自增遍历）。这与基址寻址相反（基址中 BR 是基地址、A 是偏移）。口诀“基址系统管、变址用户用”。"
    },
    {
      type: "choice", sec: "sec-data-addr2",
      q: "相对寻址常用于转移指令，转移目标地址 = (PC) + 偏移量。此处的 (PC) 是？",
      options: [
        "当前转移指令所在地址",
        "取指后 PC 的值（指向下条指令）",
        "转移目标地址",
        "程序起始地址"
      ],
      answer: 1,
      explain: "多数教材按“取指后 PC”计算，即取完本条指令后 PC 已自动指向下一条指令的地址，相对转移目标 = 取指后的 PC + 偏移量。做题务必看清题目对 PC 的定义——这是相对寻址计算最易错处。"
    },
    {
      type: "choice", sec: "sec-data-addr2",
      q: "下列关于基址寻址和变址寻址的说法，正确的是？",
      options: [
        "两者公式不同，基址是 (BR)+A，变址是 A+(IX) 所以结果不同",
        "基址寻址面向系统（OS 管理基址寄存器），用于程序再定位；变址寻址面向用户，用于数组循环",
        "基址寄存器由用户修改，变址寄存器由系统管理",
        "变址寻址的偏移量由系统给定不可改"
      ],
      answer: 1,
      explain: "公式都是“寄存器+形式地址”，区别在谁系统管谁用户用、谁当基地址谁当偏移。基址：BR 系统管、A 是偏移，用于程序再定位；变址：A 是基地址、IX 用户改，用于数组循环。故 B 对。C、D 与此相反，错误。"
    },
    {
      type: "choice", sec: "sec-data-addr2",
      q: "堆栈寻址中，软堆栈（栈在内存）向低地址生长，执行 PUSH 操作时 SP 的变化是？",
      options: [
        "先 SP+1，再写入 (SP) 单元",
        "先 SP−1，再写入 (SP) 单元",
        "先写入 (SP) 单元，再 SP+1",
        "先写入 (SP) 单元，再 SP−1"
      ],
      answer: 1,
      explain: "栈向低地址生长，PUSH 要让新栈顶在更低地址，故先 SP−1 指向新位置，再写入数据。POP 则相反：先读出 (SP)，再 SP+1。若栈向高地址生长则方向全反——务必看清题目。"
    },
    {
      type: "tf", sec: "sec-data-addr2",
      q: "堆栈寻址只用于零地址指令，操作数隐含在栈顶。",
      answer: 0,
      explain: "正确。堆栈计算机用零地址指令，操作数隐含在栈顶和次栈顶，由 SP 指示，指令中不显式给出地址。运算时弹出栈顶两元素、运算后压回结果。"
    },

    /* ---- 4.6 CISC/RISC ---- */
    {
      type: "choice", sec: "sec-cisc-risc",
      q: "下列特征中，属于 RISC 的是？",
      options: [
        "指令格式多样、长度可变",
        "只有 LOAD/STORE 指令访问内存",
        "指令条数多、功能复杂",
        "以微程序控制为主"
      ],
      answer: 1,
      explain: "RISC 的典型特征是“LOAD-STORE 结构”——只有取数/存数指令访存，其余指令在寄存器间操作。A、C、D 都是 CISC 特征（可变长度、指令多而杂、微程序控制）。RISC 是固定长度、指令精简、硬布线为主。"
    },
    {
      type: "choice", sec: "sec-cisc-risc",
      q: "关于 RISC，下列说法错误的是？",
      options: [
        "通用寄存器数量较多",
        "除 LOAD/STORE 外，指令大多在一个时钟周期内完成",
        "指令系统越简单越好，追求最少指令条数",
        "便于实现高效流水线"
      ],
      answer: 2,
      explain: "RISC 的“精简”是精选高频简单指令，而非一味追求最少条数；关键是规整、单周期、便于流水线，把复杂性上推给编译器。C 表述“越简单越好、最少条数”是对 RISC 的误解。其余三项都是 RISC 正确特征。"
    },
    {
      type: "tf", sec: "sec-cisc-risc",
      q: "CISC 中，算术运算指令可以直接使用内存中的操作数。",
      answer: 0,
      explain: "正确。CISC 不限制访存指令，大多数指令（包括算术指令）都可直接访问内存操作数；而 RISC 限制只有 LOAD/STORE 访存，算术操作须先取到寄存器再运算。这是两者重要区别。"
    },

    /* ---- 4.7 机器级代码 ---- */
    {
      type: "choice", sec: "sec-machine-code",
      q: "AT&T 语法中，指令 mov %eax, %ebx 的含义是？（等价于哪个 Intel 语法）",
      options: [
        "mov eax, ebx（ebx 送入 eax）",
        "mov ebx, eax（eax 送入 ebx）",
        "比较 eax 和 ebx",
        "把 eax 的地址送入 ebx"
      ],
      answer: 1,
      explain: "AT&T 是“源→目的”顺序（左源右目），mov %eax, %ebx 表示把 %eax 的值送给 %ebx。等价于 Intel 的 mov ebx, eax（左目右源）。两者都是 eax→ebx。"
    },
    {
      type: "choice", sec: "sec-machine-code",
      q: "在函数调用的栈帧中，被调用函数访问自己的第一个参数，通常相对于 EBP 的偏移是？",
      options: ["[EBP-4]", "[EBP]", "[EBP+4]", "[EBP+8]"],
      answer: 3,
      explain: "栈帧从高到低为：参数 → 返回地址 → 旧 EBP（EBP 指向它）→ 局部变量。被调用者建立帧后，[EBP] 是旧 EBP，[EBP+4] 是返回地址，[EBP+8] 起才是参数（第一个参数在 [EBP+8]）。局部变量在 [EBP-4] 等负偏移处。"
    },
    {
      type: "choice", sec: "sec-machine-code",
      q: "lea eax, [ebx + ecx*4] 的作用是？",
      options: [
        "从内存地址 ebx+ecx*4 处取数据送入 eax",
        "把地址值 ebx+ecx*4（不访存）送入 eax",
        "比较 eax 与 ebx+ecx*4",
        "把 eax 存入内存 ebx+ecx*4 处"
      ],
      answer: 1,
      explain: "lea（load effective address）取的是“有效地址”本身而非地址内容，不访存。它常被用来高效计算 ebx+ecx*4 这类表达式存入寄存器。要取内存内容应使用 mov eax, [ebx+ecx*4]。"
    },
    {
      type: "tf", sec: "sec-machine-code",
      q: "C 语言的 if (a > b) x=1; else x=2; 编译后，条件跳转通常翻译为“满足 a>b 则跳到 if 体”的形式。",
      answer: 1,
      explain: "错误。编译器常把条件翻译为相反方向跳转：比较 a、b 后，用 jle（小于等于跳）跳到 else 分支，即“不满足条件则跳过 if 体到 else”。这是常见的编译优化模式，做题时要根据跳转指令判断实际条件。"
    },
    {
      type: "choice", sec: "sec-machine-code",
      q: "函数返回时，返回值通常存放在哪个寄存器？",
      options: ["EBX", "EAX", "ESP", "EBP"],
      answer: 1,
      explain: "x86 调用约定中，函数返回值通常放在累加器 EAX（64 位为 RAX）。EBP 是帧底指针、ESP 是栈顶指针、EBX 是基址寄存器，都不用于存返回值。"
    },

    /* ---- 综合提升 ---- */
    {
      type: "choice", sec: "sec-opcode",
      q: "某机采用扩展操作码，指令字长 16 位，每个地址码 4 位。若三地址、二地址、一地址各设计 15 条，零地址设计 16 条，下列说法正确的是？",
      options: [
        "三地址指令操作码 4 位，可用 2⁴ = 16 条",
        "二地址指令需留 1 个编码作扩展标志，该层可用 2⁴−1 = 15 条",
        "零地址指令是末层仍需留标志，可用 2⁴−1 = 15 条",
        "三类各 15 条加零地址 16 条共 61 条，无法在 16 位内实现"
      ],
      answer: 1,
      explain: "口诀“每层减一，末层取满”。三地址 4 位 OP 留 1 标志→15 条，故 A 错（应是 15 非 16）。二地址 8 位 OP（前缀为三地址留的 1111），后 4 位留 1 标志→15 条，B 对。零地址是末层不留标志、取满 2⁴=16 条，C 错。61 条恰好填满 16 位扩展码（4.2 例题已证），D 错。"
    },
    {
      type: "choice", sec: "sec-data-addr2",
      q: "某机指令字长 16 位，操作码占 4 位，采用单字长单地址指令、直接寻址，按字节编址。该指令可直接寻址的存储空间为？",
      options: ["64KB", "16KB", "4KB", "1KB"],
      answer: 2,
      explain: "单字长 16 位，操作码 4 位，故地址码 = 16−4 = 12 位。直接寻址 EA=A，按字节编址可寻址 2¹² = 4096B = 4KB。可见直接寻址范围受地址码位数限制，无法覆盖很大的主存；要扩大范围需用间接/变址/基址等寻址。"
    },
    {
      type: "tf", sec: "sec-data-addr1",
      q: "寄存器寻址和寄存器间接寻址都无需访存即可取得操作数。",
      answer: 1,
      explain: "错误。寄存器寻址操作数在寄存器中、不访存；但寄存器间接寻址中寄存器存的是操作数的内存地址，还需访问该内存单元取操作数，执行阶段访存 1 次。两者都“从寄存器取值”但前者取的是数据、后者取的是地址。"
    },
  ],
}.questions }, { hotspots: [
  { title:'寻址方式', desc:'立即/直接/间接/寄存器/基址/变址/相对寻址的EA计算', lvl:'h' },
  { title:'操作码扩展技术', desc:'固定长度vs可变长度操作码、扩展窗口设计', lvl:'h' },
  { title:'指令格式设计', desc:'地址码个数(零/一/二/三地址)、指令字长与寻址关系', lvl:'h' },
  { title:'基址与变址寻址', desc:'基址面向系统(多道)、变址面向用户(数组循环)', lvl:'m' },
  { title:'CISC vs RISC', desc:'指令复杂度、寄存器数量、流水线支持、Load/Store结构', lvl:'m' },
  { title:'间接寻址', desc:'多次访存扩大寻址范围，EA需额外访存获取', lvl:'m' },
  { title:'堆栈寻址', desc:' Push/Pop隐含使用SP，进栈先减后存/出栈先取后加', lvl:'l' },
  { title:'机器级代码', desc:'汇编与机器码对应、寄存器分配、指令编码', lvl:'l' },
] });
