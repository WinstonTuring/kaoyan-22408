window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch07"] = Object.assign({
  meta: {
    title: "第七章 输入输出系统",
    subtitle: "计算机组成原理 · 408 考研精讲",
  },

  sections: [
    /* ============== 7.1 I/O系统基本概念 ============== */
    {
      id: "sec-io-overview",
      num: "7.1",
      title: "I/O 系统基本概念",
      kicker: "章节引入",
      lead: "输入输出系统负责 CPU 与外部世界之间的数据交换。先搞清楚它由什么组成、设备怎么连、端口怎么编址，后面的三种 I/O 控制方式才有讨论基础。",
      body: `
<h3 class="sub">一、为什么要单独研究 I/O 系统</h3>
<p>先问一个问题：<strong>为什么计算机不能只靠 CPU 和内存工作？</strong>因为计算机要与人、与外部世界打交道——键盘要输入，屏幕要输出，磁盘要存数据。这些"外部世界"就是 <strong>I/O 设备（输入输出设备）</strong>。</p>
<p>I/O 系统之所以值得单独研究，是因为它面临一个根本矛盾：<strong>CPU 快到纳秒级，而外设慢到毫秒甚至秒级</strong>，两者速度差几个数量级。键盘敲一下要 100 毫秒，而 CPU 一纳秒能做一次运算——让 CPU 等着键盘，是对 CPU 的巨大浪费。整个第七章，其实都在围绕"<strong>如何让慢速外设和快速 CPU 高效协作</strong>"展开。</p>

<h3 class="sub">二、I/O 系统的组成</h3>
<p>I/O 系统由<strong>I/O 软件</strong>和<strong>I/O 硬件</strong>两大部分组成：</p>
<table class="cmp">
  <tr><th>部分</th><th>组成</th><th>作用</th></tr>
  <tr><td>I/O 软件</td><td>驱动程序、I/O 管理程序、中断处理程序等</td><td>向用户提供友好的 I/O 接口，屏蔽硬件细节，管理 I/O 调度</td></tr>
  <tr><td>I/O 硬件</td><td><strong>I/O 设备</strong>（键盘、磁盘等）+ <strong>I/O 接口（控制器）</strong> + 相关总线与逻辑</td><td>完成具体的数据输入输出、控制与状态交换</td></tr>
</table>

<div class="callout tip">
  <span class="callout-title">为什么必须"软件+硬件"配合</span>
  <p>硬件负责"能做什么"（寄存器、总线、中断逻辑），软件负责"怎么用"（驱动、调度、错误处理）。比如磁盘驱动器中，硬件控制磁头寻道，而驱动程序决定何时发读命令、读到数据放哪——两者缺一不可。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 600 240" width="600" height="240" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="90" width="110" height="60" rx="8" fill="#2b3a8c"/>
    <text x="75" y="115" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">CPU</text>
    <text x="75" y="135" text-anchor="middle" fill="#cfd6f5" font-size="10">主存</text>
    <line x1="130" y1="120" x2="190" y2="120" stroke="#1f2430" stroke-width="2"/><polygon points="190,120 184,116 184,124" fill="#1f2430"/>
    <text x="160" y="112" text-anchor="middle" font-size="10" fill="#5a6478">系统总线</text>
    <!-- 三个接口 -->
    <rect x="195" y="80" width="110" height="50" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="250" y="100" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">I/O接口1</text>
    <text x="250" y="116" text-anchor="middle" font-size="9" fill="#5a6478">控制器</text>
    <rect x="195" y="135" width="110" height="50" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="250" y="155" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">I/O接口2</text>
    <text x="250" y="171" text-anchor="middle" font-size="9" fill="#5a6478">控制器</text>
    <rect x="195" y="190" width="110" height="40" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="250" y="215" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">I/O接口3</text>
    <!-- 设备 -->
    <rect x="420" y="80" width="140" height="50" rx="6" fill="#fdeee2" stroke="#e8783a"/>
    <text x="490" y="100" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">设备A（键盘等）</text>
    <rect x="420" y="135" width="140" height="50" rx="6" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="490" y="155" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">设备B（磁盘等）</text>
    <rect x="420" y="190" width="140" height="40" rx="6" fill="#fbf2dc" stroke="#c98a1e"/>
    <text x="490" y="215" text-anchor="middle" font-size="11" fill="#ae7612" font-weight="700">设备C（打印机等）</text>
    <!-- 连接 -->
    <line x1="305" y1="105" x2="418" y2="105" stroke="#1f9d63" stroke-width="1.5"/><polygon points="418,105 412,101 412,109" fill="#1f9d63"/>
    <line x1="305" y1="160" x2="418" y2="160" stroke="#1f9d63" stroke-width="1.5"/><polygon points="418,160 412,156 412,164" fill="#1f9d63"/>
    <line x1="305" y1="210" x2="418" y2="210" stroke="#1f9d63" stroke-width="1.5"/><polygon points="418,210 412,206 412,214" fill="#1f9d63"/>
    <line x1="250" y1="130" x2="250" y2="135" stroke="#8b93a7"/>
    <text x="300" y="235" text-anchor="middle" font-size="10" fill="#8b93a7">每个 I/O 设备经自己的接口（控制器）挂到系统总线上</text>
  </svg>
  <div class="figure-caption">图 7.1.1　I/O 系统总体结构</div>
</div>

<h3 class="sub">三、I/O 设备与主机的连接方式</h3>
<p>外设和主机之间怎么连？历史上走过两条路：</p>
<table class="cmp">
  <tr><th>方式</th><th>说明</th><th>特点</th></tr>
  <tr><td>分散连接</td><td>各设备通过<strong>专用线路</strong>分别与主机相连（早期计算机）</td><td>设备少时简单；设备一多，线路杂乱、布线困难、难以扩充，现基本不用</td></tr>
  <tr><td>总线连接</td><td>所有设备通过<strong>系统总线</strong>与主机相连（现代计算机）</td><td>结构清晰、易于扩展、可共享总线，但多个设备争用总线时需要<strong>总线仲裁</strong></td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错：连接方式与编址方式不是一回事</span>
  <p>很多同学把"分散连接/总线连接"（设备怎么连到主机）和"统一编址/独立编址"（端口地址怎么分配）混为一谈。前者是<strong>物理连接</strong>问题，后者是<strong>地址分配</strong>问题——总线连接的主机同样可以选择统一编址或独立编址。两者是正交的两个概念。</p>
</div>

<h3 class="sub">四、I/O 端口的编址方式（重点）</h3>
<p>CPU 访问 I/O 接口时，要访问的是接口里的<strong>寄存器</strong>（如数据寄存器、状态寄存器），这些寄存器统称 <strong>I/O 端口</strong>。问题是：<strong>端口地址放在哪里、用什么指令访问？</strong>这就是编址方式要回答的问题，共有两种：</p>

<h4 class="sub">1. 统一编址（存储器映射 I/O，Memory-Mapped I/O）</h4>
<p>把 I/O 端口当作主存单元的一部分，<strong>与主存共用同一个地址空间</strong>。比如主存地址 0~1023 是内存，1024~1035 划给 I/O 端口。CPU 访问 I/O 端口时，<strong>直接用访存指令（LOAD/STORE）</strong>，就像访问普通内存一样。</p>
<ul class="fancy">
  <li><strong>优点</strong>：① 不需要专门的 I/O 指令，指令集更简单；② 访存指令种类丰富（带各种寻址方式），编程灵活；③ 地址译码电路可以共用主存译码，硬件简单。</li>
  <li><strong>缺点</strong>：I/O 端口<strong>占用了主存地址空间</strong>，减少了程序可用的内存容量；且 CPU 无法从指令形式上区分访问的是内存还是端口。</li>
  <li><strong>典型使用</strong>：ARM、MIPS 等嵌入式处理器常用。</li>
</ul>

<h4 class="sub">2. 独立编址（端口独立编址，Isolated I/O）</h4>
<p>I/O 端口有<strong>自己独立的地址空间</strong>，与主存地址完全分开。CPU 必须用<strong>专门的 I/O 指令</strong>（如 x86 的 <code class="inline">IN</code> / <code class="inline">OUT</code>）来访问端口。</p>
<ul class="fancy">
  <li><strong>优点</strong>：① 不占用主存地址空间；② I/O 指令短（端口数量少，地址位数少）；③ 程序可读性高，一看指令就知道在访问 I/O。</li>
  <li><strong>缺点</strong>：需要专门的 I/O 指令，指令种类和寻址方式受限；需要单独的地址译码电路。</li>
  <li><strong>典型使用</strong>：x86 系列（IN/OUT 指令）。</li>
</ul>

<table class="cmp">
  <tr><th>比较项</th><th>统一编址（存储器映射 I/O）</th><th>独立编址（I/O 端口独立编址）</th></tr>
  <tr><td>地址空间</td><td>I/O 端口与主存<strong>共用同一地址空间</strong>，端口占用主存地址的一部分</td><td>I/O 端口有<strong>独立的地址空间</strong>，与主存地址无关</td></tr>
  <tr><td>访问指令</td><td>用<strong>访存指令</strong>（LOAD/STORE）访问 I/O 端口</td><td>用<strong>专用 I/O 指令</strong>（如 IN/OUT）访问</td></tr>
  <tr><td>地址译码</td><td>译码电路简单，共用主存译码</td><td>需单独译码，但地址线少（端口数少）</td></tr>
  <tr><td>优点</td><td>指令丰富、无需专门 I/O 指令、易于编程序</td><td>不占主存空间、I/O 指令短、便于区分</td></tr>
  <tr><td>缺点</td><td>占用主存地址空间，减少主存可用容量</td><td>需专门指令，指令种类受限</td></tr>
  <tr><td>如何区分主存与 I/O</td><td><strong>靠地址</strong>区分（无法从指令形式区分）</td><td><strong>靠指令</strong>区分（访存指令 vs I/O 指令）</td></tr>
  <tr><td>典型使用</td><td>ARM、MIPS 等（嵌入式常用）</td><td>x86 系列（IN/OUT 指令）</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 600 240" width="600" height="240" xmlns="http://www.w3.org/2000/svg">
    <!-- 统一编址 -->
    <text x="150" y="24" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">统一编址：一个地址空间</text>
    <rect x="30" y="40" width="240" height="160" fill="#f8f9fc" stroke="#d2d6e3" rx="8"/>
    <rect x="45" y="55" width="210" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="150" y="71" text-anchor="middle" font-size="10" fill="#1f9d63">主存单元区（地址 0 ~ N）</text>
    <rect x="45" y="120" width="210" height="60" fill="#fdeee2" stroke="#e8783a"/>
    <text x="150" y="142" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">I/O 端口区（占用部分主存地址）</text>
    <text x="150" y="162" text-anchor="middle" font-size="10" fill="#5a6478">访存指令即可访问 I/O</text>
    <!-- 独立编址 -->
    <text x="450" y="24" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">独立编址：两个地址空间</text>
    <rect x="330" y="40" width="240" height="70" fill="#f8f9fc" stroke="#d2d6d3" rx="8"/>
    <text x="450" y="68" text-anchor="middle" font-size="11" fill="#1f2430" font-weight="700">主存地址空间</text>
    <text x="450" y="92" text-anchor="middle" font-size="10" fill="#5a6478">访存指令访问</text>
    <rect x="330" y="130" width="240" height="70" fill="#fdeee2" stroke="#e8783a" rx="8"/>
    <text x="450" y="158" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">I/O 端口地址空间</text>
    <text x="450" y="182" text-anchor="middle" font-size="10" fill="#5a6478">专用 I/O 指令（IN/OUT）访问</text>
    <text x="300" y="228" text-anchor="middle" font-size="10" fill="#8b93a7">统一编址不区分，独立编址靠指令区分访问对象</text>
  </svg>
  <div class="figure-caption">图 7.1.2　统一编址与独立编址对比</div>
</div>

<div class="callout key">
  <span class="callout-title">记忆要点</span>
  <p>① <strong>统一编址 = 存储器映射 I/O</strong>：I/O 端口当作主存单元，访存指令搞定一切，但"挤占"主存地址空间。<br/>② <strong>独立编址</strong>：端口有自己独立地址空间，需要专门的 I/O 指令，x86 的 <code class="inline">IN/OUT</code> 就是典型。<br/>③ 一句话区分：<strong>统一编址"用访存指令访 I/O"，独立编址"用 I/O 指令访 I/O"</strong>。</p>
</div>

<div class="callout warn">
  <span class="callout-title">易错辨析（高频）</span>
  <p>统一编址方式下，CPU<strong>无法从指令形式上区分</strong>访问的是主存单元还是 I/O 端口（都靠地址区分）；独立编址方式下，<strong>靠指令类型区分</strong>。考试常问"某机采用统一编址，访问 I/O 端口用什么指令"——答案是<strong>访存指令</strong>；若问"如何区分内存和端口"——统一编址靠地址、独立编址靠指令。这两个问题的答案极易混淆，务必分清问的是"指令"还是"区分方式"。</p>
</div>
      `,
    },

    /* ============== 7.2 I/O控制器 ============== */
    {
      id: "sec-controller",
      num: "7.2",
      title: "I/O 控制器（接口）",
      kicker: "基础",
      lead: "I/O 接口（控制器）是外设与主机之间的桥梁：完成地址译码、数据缓冲、状态/控制传递与电平转换。它的端口结构是后续三种 I/O 方式讨论的基础。",
      body: `
<h3 class="sub">一、为什么需要 I/O 控制器</h3>
<p>先做个类比：<strong>外设就像一个"说外语的外国人"，CPU 就像"说中文的本地人"，I/O 控制器就是"翻译官"</strong>。外设和主机之间在以下四个方面差异巨大，无法直接相连：</p>
<ul class="fancy">
  <li><strong>速度不匹配</strong>：外设速度远低于 CPU/总线（键盘毫秒级、CPU 纳秒级），需要<strong>数据缓冲</strong>——数据先放到缓冲区里，CPU 有空再来取，谁也不等谁。</li>
  <li><strong>数据格式不同</strong>：外设可能按位、按字节传输（如串口鼠标一位一位传），主机按字处理，需要<strong>串并转换</strong>等格式转换。</li>
  <li><strong>信号电平不同</strong>：外设信号电平（如 5V/12V）与主机逻辑电平（如 3.3V）不同，需要<strong>电平转换</strong>，否则直接连会烧坏电路。</li>
  <li><strong>设备众多</strong>：一台主机挂几十个设备，需要<strong>地址译码</strong>来区分"这条命令是给哪个设备的哪个端口的"。</li>
</ul>
<p>正是因为有这些差异，每个外设都必须通过自己的 <strong>I/O 接口（I/O 控制器）</strong>才能与主机交换信息。</p>

<h3 class="sub">二、I/O 控制器的功能</h3>
<table class="cmp">
  <tr><th>功能</th><th>说明</th><th>通俗理解</th></tr>
  <tr><td>地址译码与设备选择</td><td>识别 CPU 发来的端口地址，选中本接口及对应端口</td><td>翻译官听懂"叫的是谁"，只让该设备应答</td></tr>
  <tr><td>数据缓冲</td><td>数据缓冲寄存器暂存数据，缓解速度不匹配</td><td>把快慢两端"接上"，先存起来再转交</td></tr>
  <tr><td>数据格式转换</td><td>串行↔并行、位↔字节等格式转换</td><td>把外设的"外语格式"翻译成主机的"普通话格式"</td></tr>
  <tr><td>状态与命令传递</td><td>向 CPU 报告设备状态（就绪/忙/故障），接收 CPU 命令（启动/停止）</td><td>及时向主机汇报"我准备好了没有"</td></tr>
  <tr><td>电平转换</td><td>主机信号与外设信号电平互相转换</td><td>电压不同的两个电路之间"安全对接"</td></tr>
  <tr><td>时序与中断/DMA 控制</td><td>协调时序，发出中断请求、DMA 请求等</td><td>数据到了，主动"举手"通知 CPU</td></tr>
</table>

<h3 class="sub">三、I/O 控制器的组成</h3>
<p>一个典型的 I/O 控制器包含<strong>三组端口寄存器</strong>和<strong>控制逻辑</strong>。这三组端口正是后面三种 I/O 方式打交道最多的"前台窗口"：</p>

<div class="figure">
  <svg viewBox="0 0 620 260" width="620" height="260" xmlns="http://www.w3.org/2000/svg">
    <!-- CPU侧 -->
    <rect x="20" y="100" width="90" height="60" rx="8" fill="#2b3a8c"/>
    <text x="65" y="125" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">CPU</text>
    <text x="65" y="143" text-anchor="middle" fill="#cfd6f5" font-size="9">系统总线</text>
    <!-- 接口框 -->
    <rect x="170" y="30" width="240" height="200" rx="10" fill="#f8f9fc" stroke="#2b3a8c" stroke-width="1.5"/>
    <text x="290" y="52" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">I/O 控制器（接口）</text>
    <!-- 三端口 -->
    <rect x="190" y="65" width="200" height="42" fill="#fdeee2" stroke="#e8783a" rx="5"/>
    <text x="290" y="84" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">数据端口（数据缓冲寄存器）</text>
    <text x="290" y="100" text-anchor="middle" font-size="9" fill="#5a6478">暂存数据，串并转换</text>
    <rect x="190" y="112" width="200" height="42" fill="#e9ecfb" stroke="#2b3a8c" rx="5"/>
    <text x="290" y="131" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">状态端口（状态寄存器）</text>
    <text x="290" y="147" text-anchor="middle" font-size="9" fill="#5a6478">就绪/忙/故障标志</text>
    <rect x="190" y="159" width="200" height="42" fill="#e3f6ec" stroke="#1f9d63" rx="5"/>
    <text x="290" y="178" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">控制端口（控制寄存器）</text>
    <text x="290" y="194" text-anchor="middle" font-size="9" fill="#5a6478">接收启动/停止命令</text>
    <!-- 控制逻辑 -->
    <rect x="190" y="206" width="200" height="18" fill="#fbf2dc" stroke="#c98a1e" rx="4"/>
    <text x="290" y="219" text-anchor="middle" font-size="9" fill="#ae7612">控制逻辑（译码、中断/DMA请求、时序）</text>
    <!-- 设备侧 -->
    <rect x="470" y="100" width="130" height="60" rx="8" fill="#fdeee2" stroke="#e8783a"/>
    <text x="535" y="125" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">I/O 设备</text>
    <text x="535" y="143" text-anchor="middle" font-size="9" fill="#5a6478">键盘/磁盘/打印机…</text>
    <!-- 连线 -->
    <line x1="110" y1="130" x2="168" y2="130" stroke="#1f2430" stroke-width="1.5"/><polygon points="168,130 162,126 162,134" fill="#1f2430"/>
    <text x="139" y="122" text-anchor="middle" font-size="9" fill="#5a6478">地址/数据/命令</text>
    <line x1="410" y1="130" x2="468" y2="130" stroke="#1f9d63" stroke-width="1.5"/><polygon points="468,130 462,126 462,134" fill="#1f9d63"/>
    <text x="439" y="122" text-anchor="middle" font-size="9" fill="#1f9d63">设备连线</text>
    <text x="290" y="255" text-anchor="middle" font-size="10" fill="#8b93a7">CPU 经数据/状态/控制三个端口与设备交互：写控制、读状态、传数据</text>
  </svg>
  <div class="figure-caption">图 7.2.1　I/O 控制器的内部组成</div>
</div>

<h3 class="sub">四、I/O 端口（详细解释）</h3>
<p>接口中的寄存器称为<strong>端口</strong>。可以把三个端口理解成"三个窗口"：<strong>数据窗口</strong>（递数据）、<strong>状态窗口</strong>（看设备准备好了没）、<strong>命令窗口</strong>（发指令给设备）。按用途分三类：</p>
<table class="cmp">
  <tr><th>端口</th><th>寄存器</th><th>方向</th><th>作用</th><th>通俗理解</th></tr>
  <tr><td>数据端口</td><td>数据缓冲寄存器（DBR）</td><td>双向</td><td>暂存 CPU 与设备交换的数据</td><td>"递东西的窗口"，CPU 往这放要输出的数据，或从这里取输入的数据</td></tr>
  <tr><td>状态端口</td><td>状态寄存器（SR）</td><td>只读（CPU 读）</td><td>记录设备状态：就绪位、忙位、故障位等</td><td>"查看窗口"，CPU 只往里看设备状态（Ready=1 说明数据已就绪）</td></tr>
  <tr><td>控制端口</td><td>控制寄存器（CR）</td><td>只写（CPU 写）</td><td>接收 CPU 的启动、停止、中断屏蔽等命令</td><td>"下命令的窗口"，CPU 只往里写命令让设备启动/停止</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">端口与接口的关系（必考细节）</span>
  <p>一个接口通常有多个端口，<strong>端口是逻辑概念（寄存器），接口是物理部件（控制器）</strong>。程序查询方式下 CPU 反复"读状态端口→判就绪→经数据端口传数据"；中断方式下接口还负责发出中断请求。<strong>注意方向性：状态端口只读、控制端口只写、数据端口可读可写</strong>——这是常考的选择题陷阱。</p>
</div>

<div class="callout tip">
  <span class="callout-title">为什么要状态/数据分离</span>
  <p>如果数据端口与状态端口共用一个地址，CPU 就无法区分读到的究竟是"数据"还是"状态"。所以状态端口<strong>只读</strong>、控制端口<strong>只写</strong>、数据端口<strong>读写均可</strong>——这是 408 的常考细节。举个小例子：程序查询时 CPU 读到状态端口的值是 1（就绪），如果再读一次可能还是 1，但数据端口读一次就少一个数据——两者绝不能混用地址。</p>
</div>

<div class="callout warn">
  <span class="callout-title">易错：端口地址与主存地址</span>
  <p>① 统一编址下，端口地址就是主存地址的一部分，端口与主存单元<strong>地址不能冲突</strong>；② 独立编址下，端口地址与主存地址<strong>可以相同</strong>（不同地址空间），靠指令区分，例如 x86 中主存地址 100 和端口地址 100 可以并存而不冲突。这个"地址相同但不冲突"的结论，很多同学第一次接触会觉得不可思议，想明白"地址空间独立"就通了。</p>
</div>
      `,
    },

    /* ============== 7.3 程序查询方式 ============== */
    {
      id: "sec-polling",
      num: "7.3",
      title: "程序查询方式",
      kicker: "I/O方式一",
      lead: "程序查询（轮询）方式是最简单的 I/O 控制方式：CPU 不断查询外设状态，就绪后才传送一个数据。硬件简单但 CPU 效率极低，用起来像“一直打电话问快递到了没”。",
      body: `
<h3 class="sub">一、基本思想（先讲"为什么"）</h3>
<p>先打个比方：<strong>程序查询方式就像网购后不停打电话问快递员"我的快递到了吗？"</strong>——你放下手头所有事情，一遍遍地打电话确认，直到快递送到才去签收，签收完继续等下一个包裹。整个过程你的时间几乎全被"询问"占满了。</p>
<p>程序查询方式下，CPU 与 I/O 设备<strong>串行工作</strong>。CPU 反复执行查询程序：不断读取外设的<strong>状态寄存器</strong>，检查"就绪"标志位，<strong>未就绪就一直查询等待</strong>，就绪后才执行数据传送指令，传完一个数据再继续查询下一个。</p>
<p>为什么要这样做？因为它<strong>实现最简单</strong>：只需要一个状态端口和一个数据端口，不需要任何额外的中断或 DMA 硬件。对于设备很少、速度很低、对效率要求不高的场合，这是最省事的方案。</p>

<div class="figure">
  <svg viewBox="0 0 460 380" width="460" height="380" xmlns="http://www.w3.org/2000/svg">
    <rect x="160" y="20" width="140" height="36" rx="8" fill="#2b3a8c"/>
    <text x="230" y="43" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">启动 I/O 设备</text>
    <line x1="230" y1="56" x2="230" y2="78" stroke="#5a6478" stroke-width="1.5"/><polygon points="230,78 226,72 234,72" fill="#5a6478"/>
    <rect x="150" y="80" width="160" height="36" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="230" y="103" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">读状态端口</text>
    <line x1="230" y1="116" x2="230" y2="140" stroke="#5a6478" stroke-width="1.5"/><polygon points="230,140 226,134 234,134" fill="#5a6478"/>
    <!-- 判断菱形 -->
    <polygon points="230,142 300,185 230,228 160,185" fill="#fbf2dc" stroke="#c98a1e"/>
    <text x="230" y="180" text-anchor="middle" font-size="12" fill="#ae7612" font-weight="700">就绪？</text>
    <text x="230" y="196" text-anchor="middle" font-size="9" fill="#ae7612">Ready=1?</text>
    <!-- 否分支（回到读状态） -->
    <path d="M160,185 C90,185 90,98 148,98" fill="none" stroke="#d04444" stroke-width="1.5"/>
    <polygon points="150,98 142,102 144,94" fill="#d04444"/>
    <text x="88" y="150" text-anchor="middle" font-size="10" fill="#d04444">否（等待）</text>
    <!-- 是分支 -->
    <line x1="300" y1="185" x2="350" y2="185" stroke="#1f9d63" stroke-width="1.5"/>
    <polygon points="350,185 344,181 344,189" fill="#1f9d63"/>
    <text x="325" y="177" text-anchor="middle" font-size="10" fill="#1f9d63">是</text>
    <rect x="352" y="160" width="90" height="50" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="397" y="183" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">经数据端口</text>
    <text x="397" y="198" text-anchor="middle" font-size="10" fill="#1f9d63">传送一个数据</text>
    <line x1="397" y1="210" x2="397" y2="290" stroke="#5a6478" stroke-width="1.5"/><polygon points="397,290 393,284 401,284" fill="#5a6478"/>
    <polygon points="397,292 330,325 397,358 464,325" fill="#f8f9fc" stroke="#5a6478"/>
    <text x="397" y="320" text-anchor="middle" font-size="11" fill="#1f2430" font-weight="700">传完？</text>
    <text x="397" y="336" text-anchor="middle" font-size="9" fill="#5a6478">数据块结束？</text>
    <path d="M330,325 C280,325 280,260 352,260" fill="none" stroke="#d04444" stroke-width="1.5"/>
    <text x="290" y="300" text-anchor="middle" font-size="10" fill="#d04444">否（继续下一数据）</text>
    <line x1="464" y1="325" x2="500" y2="325" stroke="#1f9d63" stroke-width="1.5"/><polygon points="500,325 494,321 494,329" fill="#1f9d63"/>
    <text x="482" y="317" text-anchor="middle" font-size="10" fill="#1f9d63">是</text>
    <rect x="30" y="300" width="150" height="42" rx="8" fill="#fdeee2" stroke="#e8783a"/>
    <text x="105" y="325" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">结束处理</text>
    <line x1="180" y1="321" x2="328" y2="321" stroke="#5a6478" stroke-width="1.5" stroke-dasharray="4 3"/>
  </svg>
  <div class="figure-caption">图 7.3.1　程序查询方式的流程</div>
</div>

<h3 class="sub">二、CPU 利用率问题（为什么查询方式效率低）</h3>
<p>程序查询的核心问题在于：<strong>CPU 把大把时间花在了"查询等待"上</strong>。设备每准备一个数据需要很长时间（比如 1000 个时钟周期），而这 1000 个周期里 CPU 什么都不干，就一遍遍读状态寄存器——这就是纯粹的浪费。类比一下：你问快递"到了吗"问了 100 次，快递才到——这 100 次询问的时间全是浪费。</p>
<p>CPU 利用率的定义：<strong>CPU 真正用于"有效工作"（这里是数据传送）的时间 ÷ 总时间</strong>。查询方式下总时间 = 查询等待时间 + 数据传送时间，查询等待占了绝大部分，所以利用率极低。</p>

<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">某外设每次数据传送需 CPU 执行 100 条指令，其中查询等待占 80 条。若设备每 1000 个时钟周期就绪一次、每次传送一个字节，CPU 主频 100MHz，则查询方式的 CPU 利用率约为多少？</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">先明确"一段时间"的口径：以设备就绪周期为统计窗口，即每 1000 个时钟周期，设备就绪一次，可传送 1 字节。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">每传送一个字节，CPU 要花 100 条指令 ≈ 100 个时钟周期（按每指令 1 周期估算）。其中真正"有效传送"只占 100−80 = 20 条 ≈ 20 周期，其余 80 周期全在查询空转。</div></div>
  <div class="step"><div class="step-num">分3</div><div class="step-body">但注意：<strong>查询空转也是 CPU 时间</strong>（CPU 一直在跑查询程序）。设备每 1000 周期就绪一次，期间 CPU 一直在查询等待（占用 CPU），就绪后再花 100 周期传送。所以传送 1 字节共耗 CPU 时间 = 1000（等待查询）+ 100（传送）= 1100 周期。</div></div>
  <div class="step"><div class="step-num">分4</div><div class="step-body">若以"CPU 是否被占用"衡量：这 1100 周期 CPU 全被占用，其中真正干"传送"活的只有 100 周期（含 20 周期有效数据 + 80 周期传送程序自身开销）。利用率 = 100/1100 ≈ <strong>9%</strong>。</div></div>
  <div class="answer">答：程序查询方式 CPU 利用率很低（本例约 9%），大量周期浪费在查询等待上。这也解释了为什么查询方式只适合极低速设备。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">某主机 CPU 主频 500MHz，外设每 5μs 就绪一个 8 位数据。查询一次状态需要 10 个时钟周期，传送一个数据需要 20 个时钟周期。求：① CPU 为传送该数据付出的总时间占比；② 若换成中断方式（每次中断开销 200 个时钟周期），CPU 开销占比又是多少？</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">先统一单位：5μs = 5000ns。主频 500MHz → 时钟周期 = 1/500MHz = 2ns。所以 5μs = 5000ns / 2ns = <strong>2500 个时钟周期</strong>。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">查询方式：CPU 在 2500 周期内不停查询。每查询一次 10 周期，设备就绪前要查多少次？在 5μs 内 CPU 一直查询——实际上查询是"空闲期一直在查"，直到就绪。传送一个数据再花 20 周期。<strong>总 CPU 时间 = 2500（查询等待，CPU 被占用）+ 20（传送）= 2520 周期</strong>。占用比 = 2520/2520 ≈ <strong>100%</strong>（CPU 几乎全程被占用）。</div></div>
  <div class="step"><div class="step-num">分3</div><div class="step-body">中断方式：设备就绪后发中断，CPU 响应中断花 200 周期，传送数据 20 周期（中断服务程序中传送）。等待期间 CPU 完全空闲去执行别的程序。<strong>CPU 开销 = 200 + 20 = 220 周期</strong>，占比 = 220/2500 ≈ <strong>8.8%</strong>。</div></div>
  <div class="answer">答：查询方式 CPU 几乎 100% 被占用，中断方式仅约 8.8%——中断把 CPU 从"傻等"中解放出来，这就是中断方式相对查询方式的本质优势。</div>
</div>

<h3 class="sub">三、优缺点详细分析</h3>
<table class="cmp">
  <tr><th>优点</th><th>缺点</th></tr>
  <tr><td>硬件简单（只需状态端口）</td><td>CPU 利用率极低（大量时间花在查询等待上）</td></tr>
  <tr><td>控制逻辑简单，无需额外硬件（无中断/DMA控制器）</td><td>CPU 与外设只能<strong>串行工作</strong>，外设工作期间 CPU 无法做别的事</td></tr>
  <tr><td>程序容易实现、易于调试</td><td>一台 CPU 同一时刻只能与一台外设交换信息，<strong>不适合多设备</strong>（多设备需逐个轮流查询）</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">核心特征</span>
  <p>程序查询方式下，<strong>CPU 完全主导</strong>：每个数据的传送都要 CPU"查询→等待→传送"三步。数据传送的单位是一个<strong>字/字节</strong>，传送过程中 CPU 被完全占用。硬件最省，但效率最低——<strong>"省钱"（硬件）和"省时"（CPU）不可兼得</strong>，这是本章贯穿始终的权衡思路。</p>
</div>

<div class="callout warn">
  <span class="callout-title">易错：查询等待算不算 CPU 占用</span>
  <p>题目问"CPU 利用率"时，<strong>查询等待期间 CPU 是被占用的</strong>（它一直在执行查询指令），所以查询方式的 CPU 占用率往往接近 100%。但如果题目问的是"CPU 有效利用率"（只算数据传送），那要剔除查询开销。做题时务必看清题目口径：是"CPU 被占用时间比"还是"CPU 有效工作时间比"。</p>
</div>
      `,
    },

    /* ============== 7.4 程序中断方式 ============== */
    {
      id: "sec-interrupt",
      num: "7.4",
      title: "程序中断方式",
      kicker: "重点",
      lead: "中断方式让 CPU 不再被动查询：外设就绪时主动发中断请求，CPU 暂停当前程序转去处理，处理完返回断点。中断的处理过程、判优与多重中断是本章最重要的考点。",
      body: `
<h3 class="sub">一、为什么需要中断（先讲"为什么"）</h3>
<p>程序查询方式有个致命缺点：<strong>CPU 被"傻等"绑架了</strong>。外设每准备一个数据要几千个周期，而 CPU 就一遍遍查询等待，什么正事都干不了——这就像老板让你"盯着快递，到了马上告诉我"，你只能站着干等，其他工作全停摆。</p>
<p>中断方式换了个思路：<strong>快递到了，快递员主动给你打电话</strong>。你平时该干嘛干嘛（CPU 执行正常程序），快递一到，手机一响（外设发中断请求），你再放下手头的事去签收（执行中断服务程序），签完继续干活（返回断点）。这样 CPU 只在"快递真正到了"的那一刻被打断，其余时间全部用来工作。</p>
<p>因此，<strong>中断方式的本质是"主动通知"而非"被动轮询"</strong>，它让 CPU 与外设可以<strong>并行工作</strong>，CPU 利用率大幅提升。</p>

<div class="callout tip">
  <span class="callout-title">中断 vs 查询：本质区别</span>
  <p>查询方式：CPU"主动查"，外设被查询，CPU 全程被占用。<br/>中断方式：外设"主动报"，CPU 被打断，CPU 只在数据就绪那一刻参与。<br/>一句话：<strong>查询是"CPU 找外设"，中断是"外设找 CPU"</strong>。</p>
</div>

<h3 class="sub">二、中断的基本概念</h3>
<p><strong>中断</strong>：CPU 在执行程序过程中，遇到<strong>内、外部事件</strong>请求（如外设就绪、除零、非法指令），<strong>暂停当前正在执行的程序</strong>，转去执行<strong>中断服务程序</strong>处理该事件，处理完毕再<strong>返回原程序的断点处</strong>继续执行。</p>
<ul class="fancy">
  <li><strong>中断源</strong>：发出中断请求的事件或设备。
    <ul class="fancy" style="margin-top:6px">
      <li><strong>内部中断（异常）</strong>：CPU 内部产生的，如除零、溢出、缺页、非法指令、自陷（系统调用）等。<strong>与当前指令相关，同步产生</strong>。</li>
      <li><strong>外部中断</strong>：外设、时钟等发出的。可再分<strong>可屏蔽中断（INTR）</strong>和<strong>不可屏蔽中断（NMI，如电源故障）</strong>。<strong>与当前指令无关，异步产生</strong>。</li>
    </ul>
  </li>
  <li><strong>中断请求（INTR）</strong>：中断源向 CPU 发出的请求信号；<strong>中断响应（INTA）</strong>：CPU 同意处理该中断。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">易错：内部异常 vs 外部中断（408 高频）</span>
  <p>① <strong>内部中断（异常）是同步的</strong>：由正在执行的指令引发（除零、缺页），与指令同步；<strong>外部中断是异步的</strong>：由外部事件引发（设备就绪、时钟），与当前指令无关。<br/>② 异常处理时，CPU 通常<strong>不能简单地"返回断点继续执行"</strong>（比如除零，那条指令执行不下去），而外部中断处理后可以回到断点。<br/>③ 不可屏蔽中断（NMI）<strong>不能被屏蔽</strong>，响应优先级最高（如电源掉电必须立即响应）。</p>
</div>

<h3 class="sub">三、中断处理过程（五阶段，极其详细）</h3>
<p>一次完整的中断处理分为五个阶段：<strong>中断请求 → 中断响应 → 保护现场 → 中断服务 → 恢复现场并返回</strong>。</p>

<div class="figure">
  <svg viewBox="0 0 620 420" width="620" height="420" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11">
      <!-- ① 中断请求 -->
      <rect x="40" y="20" width="520" height="52" rx="8" fill="#fdeee2" stroke="#e8783a"/>
      <text x="300" y="42" text-anchor="middle" font-size="13" fill="#cf6428" font-weight="700">① 中断请求</text>
      <text x="300" y="60" text-anchor="middle" font-size="10" fill="#5a6478">中断源发出请求（设备就绪、时钟、故障…），置中断请求标志</text>
      <line x1="300" y1="72" x2="300" y2="92" stroke="#5a6478" stroke-width="1.5"/><polygon points="300,92 296,86 304,86" fill="#5a6478"/>
      <!-- ② 中断响应 -->
      <rect x="40" y="94" width="520" height="52" rx="8" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="300" y="116" text-anchor="middle" font-size="13" fill="#ae7612" font-weight="700">② 中断响应（当前指令执行完后）</text>
      <text x="300" y="134" text-anchor="middle" font-size="10" fill="#5a6478">满足响应条件：开中断、优先级足够 → 关中断、保存断点(PC/PSW入栈)、形成入口地址</text>
      <line x1="300" y1="146" x2="300" y2="166" stroke="#5a6478" stroke-width="1.5"/><polygon points="300,166 296,160 304,160" fill="#5a6478"/>
      <!-- ③ 保护现场 -->
      <rect x="40" y="168" width="520" height="52" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="300" y="190" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">③ 保护现场</text>
      <text x="300" y="208" text-anchor="middle" font-size="10" fill="#5a6478">保存通用寄存器等内容入栈（PSW、断点已在响应时保存）</text>
      <line x1="300" y1="220" x2="300" y2="240" stroke="#5a6478" stroke-width="1.5"/><polygon points="300,240 296,234 304,234" fill="#5a6478"/>
      <!-- ④ 中断服务 -->
      <rect x="40" y="242" width="520" height="52" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="300" y="264" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">④ 中断服务（执行中断服务程序）</text>
      <text x="300" y="282" text-anchor="middle" font-size="10" fill="#5a6478">处理事件：与设备交换数据等（多重中断时可在此被更高优先级打断）</text>
      <line x1="300" y1="294" x2="300" y2="314" stroke="#5a6478" stroke-width="1.5"/><polygon points="300,314 296,308 304,308" fill="#5a6478"/>
      <!-- ⑤ 恢复现场并返回 -->
      <rect x="40" y="316" width="520" height="52" rx="8" fill="#fbe6e6" stroke="#d04444"/>
      <text x="300" y="338" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">⑤ 恢复现场并中断返回</text>
      <text x="300" y="356" text-anchor="middle" font-size="10" fill="#5a6478">恢复寄存器 → 开中断 → 中断返回 IRET（弹出 PC、PSW 回断点）</text>
      <line x1="300" y1="368" x2="300" y2="388" stroke="#5a6478" stroke-width="1.5"/><polygon points="300,388 296,382 304,382" fill="#5a6478"/>
      <text x="300" y="408" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">返回断点继续执行原程序</text>
    </g>
  </svg>
  <div class="figure-caption">图 7.4.1　中断处理五阶段</div>
</div>

<h4 class="sub">① 中断请求</h4>
<p>中断源发出请求后，需要把它"记住"——用<strong>中断请求触发器（INTR 触发器）</strong>置 1 保存该请求，直到 CPU 响应后才清除。多个中断源同时请求时，还要经过<strong>中断请求排队（判优）</strong>选出最优先的一个（详见"五、中断判优"）。</p>

<h4 class="sub">② 中断响应（重点中的重点）</h4>
<div class="callout key">
  <span class="callout-title">CPU 响应中断的条件（四个，缺一不可）</span>
  <p>① 中断源有<strong>中断请求</strong>（INTR 触发器=1）；② CPU<strong>开中断</strong>（IF=1，未屏蔽）；③ 该中断<strong>优先级足够高</strong>（经判优被选中）；④ CPU 正在执行的<strong>当前指令执行完毕</strong>（不在指令执行中间响应，这是与 DMA 的最大区别——DMA 在存储周期边界响应）。</p>
</div>
<p>响应时 CPU 自动完成三个动作（<strong>这三个动作全由硬件完成，不需要程序员/OS 参与</strong>）：</p>
<ol class="fancy">
  <li><strong>关中断</strong>：把中断允许标志 IF 清 0，屏蔽新的中断请求。<strong>为什么必须立刻关中断？</strong>因为接下来要保存断点、准备服务程序入口，这个过程一旦被新的中断打断，断点信息就可能丢失或错乱——就像你正要写下"当前页码"时电话又响了，你很容易记混。所以先把"免打扰"打开，保存完现场再放行。</li>
  <li><strong>保存断点</strong>：把 PC（断点地址）和 PSW（程序状态字）<strong>压栈</strong>。断点是"现在执行到哪了"，PSW 是"当前程序的状态（标志位等）"，两者都必须保存，否则中断返回后无法继续原程序。</li>
  <li><strong>形成中断服务程序入口地址</strong>：通过中断向量（向量地址）查中断向量表得到入口，装入 PC，转入执行。</li>
</ol>

<div class="callout warn">
  <span class="callout-title">易错：保存断点是硬件做的，保存现场是软件做的</span>
  <p>这是 408 的高频辨析点：<strong>保存断点（PC、PSW 入栈）在中断响应阶段由硬件自动完成</strong>；<strong>保护现场（通用寄存器等）在中断服务程序开头由软件（程序指令）完成</strong>。为什么这样分工？因为响应阶段 CPU 还没有"程序"可执行（服务程序入口还没进去），只能靠硬件；而保护现场发生在服务程序内部，自然由程序完成。很多同学把两者混为一谈，务必分清。</p>
</div>

<h4 class="sub">③ 保护现场</h4>
<p>中断服务程序也要用通用寄存器（比如用某个寄存器存数据），如果直接用，会把原程序留在寄存器里的值覆盖掉，返回后原程序就"失忆"了。所以进入服务程序后，<strong>第一步先把通用寄存器等现场信息压栈保存</strong>，这就是保护现场。<strong>它是软件完成的</strong>（由中断服务程序开头的几条压栈指令完成）。</p>

<h4 class="sub">④ 中断服务（中断处理）</h4>
<p>执行中断服务程序的本体：根据中断类型做对应处理，比如从设备取一个数据到内存（I/O 中断）、保存现场到磁盘（电源故障）等。这部分由程序员编写。<strong>如果系统允许多重中断，此时要执行"开中断"指令</strong>，允许更高优先级的中断打断当前服务（详见"六、多重中断"）。</p>

<h4 class="sub">⑤ 恢复现场并中断返回</h4>
<ol class="fancy">
  <li><strong>恢复现场</strong>：把之前压栈的寄存器值弹出还原（软件完成）。</li>
  <li><strong>关中断</strong>：恢复现场前要关中断，防止恢复过程中被打断导致现场还原错乱。</li>
  <li><strong>中断返回</strong>：执行中断返回指令（如 x86 的 <code class="inline">IRET</code>），把栈中保存的 PC 和 PSW 弹出，<strong>CPU 自动开中断</strong>，回到断点继续执行原程序。</li>
</ol>

<h3 class="sub">四、中断向量与中断向量表</h3>
<ul class="fancy">
  <li><strong>中断向量</strong>：中断服务程序的入口地址（服务程序第一条指令的地址）。</li>
  <li><strong>中断向量表</strong>：存放各中断向量的一张表，位于主存固定区域，每个表项对应一种中断类型。</li>
  <li>CPU 响应时先得到<strong>向量地址</strong>（中断类型号 × 每个表项大小，或硬件直接提供），再到向量表中读出中断向量（服务程序入口），装入 PC。</li>
  <li><strong>向量中断 vs 非向量中断</strong>：向量中断靠"向量地址→查表"得到入口（x86、ARM 通用）；非向量中断没有向量表，入口地址固定（早期机器用），或由软件查询决定。</li>
</ul>
<div class="figure">
  <svg viewBox="0 0 560 220" width="560" height="220" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="60" width="140" height="40" rx="6" fill="#fdeee2" stroke="#e8783a"/>
    <text x="100" y="84" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">中断类型号 n</text>
    <text x="100" y="118" text-anchor="middle" font-size="9" fill="#5a6478">(向量地址)</text>
    <line x1="170" y1="80" x2="230" y2="80" stroke="#1f9d63" stroke-width="2"/><polygon points="230,80 224,76 224,84" fill="#1f9d63"/>
    <rect x="230" y="30" width="170" height="150" fill="#f8f9fc" stroke="#5a6478" rx="8"/>
    <text x="315" y="52" text-anchor="middle" font-size="11" fill="#1f2430" font-weight="700">中断向量表</text>
    <g font-size="9" fill="#5a6478">
      <rect x="240" y="62" width="150" height="22" fill="#e3f6ec" stroke="#1f9d63"/><text x="315" y="77" text-anchor="middle">类型0 → 服务程序0入口</text>
      <rect x="240" y="88" width="150" height="22" fill="#f8f9fc" stroke="#d2d6e3"/><text x="315" y="103" text-anchor="middle">类型1 → …</text>
      <rect x="240" y="114" width="150" height="22" fill="#fdeee2" stroke="#e8783a"/><text x="315" y="129" text-anchor="middle">类型n → 服务程序n入口</text>
      <rect x="240" y="140" width="150" height="22" fill="#f8f9fc" stroke="#d2d6e3"/><text x="315" y="155" text-anchor="middle">…</text>
    </g>
    <line x1="400" y1="125" x2="460" y2="125" stroke="#1f9d63" stroke-width="2"/><polygon points="460,125 454,121 454,129" fill="#1f9d63"/>
    <rect x="462" y="100" width="80" height="50" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="502" y="124" text-anchor="middle" font-size="10" fill="#1d2a6b" font-weight="700">装入PC</text>
    <text x="315" y="200" text-anchor="middle" font-size="10" fill="#8b93a7">向量地址 → 查向量表 → 得到服务程序入口地址 → 装入 PC</text>
  </svg>
  <div class="figure-caption">图 7.4.2　中断向量表</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：中断向量 vs 向量地址</span>
  <p><strong>中断向量 = 中断服务程序的入口地址</strong>（一条指令的地址，占一个表项）；<strong>向量地址 = 中断向量在向量表中的存放地址</strong>（即"第几号表项"，由中断类型号换算）。CPU 先拿到向量地址，再读出中断向量。两者一"内容"一"位置"，考试常抠这个区别。例如中断类型号 n，每个表项 4 字节，则向量地址 = n × 4。</p>
</div>

<h3 class="sub">五、中断判优（优先级）</h3>
<p>多个中断源同时请求时，CPU 只能响应一个，需要<strong>中断判优</strong>：优先级高的先响应。<strong>判优的目的</strong>：让紧急的事件（如掉电、高速设备数据）优先处理，避免丢失。</p>
<p>判优的实现方式有两种：</p>
<ul class="fancy">
  <li><strong>硬件排队器</strong>：用电路按优先级固定排队，速度快、电路固定、优先级不可改变。</li>
  <li><strong>软件查询</strong>：CPU 按查询程序顺序检查各中断源，优先级由查询顺序决定，灵活（可改程序），但速度慢。</li>
</ul>
<div class="callout key">
  <span class="callout-title">优先级排序（由高到低，必背）</span>
  <p><strong>不可屏蔽中断（NMI）</strong> &gt; <strong>内部中断（异常：除零、溢出、缺页等）</strong> &gt; <strong>外部可屏蔽中断</strong>；在外部中断中，<strong>DMA 请求 &gt; 普通 I/O 中断</strong>（DMA 面向高速设备，不及时响应会丢数据）。同一类型内按设备重要性排队。</p>
  <p style="margin-top:6px">为什么这样排？① NMI（如掉电）若不立即处理会造成不可挽回的损失；② 内部异常与当前指令直接相关，不处理指令无法继续；③ DMA 服务于磁盘/网卡这类高速设备，数据来得又快又猛，缓冲区小、等不起——不及时响应就丢数据；而普通 I/O 中断（键盘等）等一等没关系。</p>
</div>

<h3 class="sub">六、多重中断（中断嵌套）</h3>
<p>在执行中断服务程序时，若又有<strong>更高优先级</strong>的中断请求到达，且 CPU 处于<strong>开中断</strong>状态，则允许<strong>打断当前中断服务程序</strong>，转去处理更紧急的中断，处理完再返回——这就是<strong>多重中断（中断嵌套）</strong>。</p>
<ul class="fancy">
  <li><strong>单重中断</strong>：响应中断后一直<strong>关中断</strong>，服务程序结束前不响应任何新中断。处理简单，但紧急中断可能被长时间延迟。</li>
  <li><strong>多重中断</strong>：服务程序中<strong>保护现场之后开中断</strong>，允许更高优先级打断。处理复杂，但及时性好。</li>
</ul>

<div class="callout key">
  <span class="callout-title">关中断/开中断的完整时机（必考）</span>
  <p>① <strong>响应阶段自动关中断</strong>：防止保存断点（PC/PSW 压栈）时被再次打断而丢失信息——这是"必须关"的原因。<br/>② <strong>保护现场之后开中断</strong>：若允许多重中断，在保护现场完成后执行开中断指令，此后更高优先级请求才能打断——现场已保存，再被打断也不怕。<br/>③ <strong>恢复现场前再关中断</strong>：防止恢复现场（弹栈还原）时被打断导致还原错乱。<br/>④ <strong>中断返回（IRET）后自动开中断</strong>：回到原程序后恢复可响应状态。<br/>一句话总结：<strong>"响应时关、现场后开、恢复前关、返回时开"</strong>。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 620 300" width="620" height="300" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">多重中断（嵌套）：高优先级可打断低优先级</text>
    <!-- 主程序 -->
    <rect x="30" y="120" width="80" height="120" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/>
    <text x="70" y="185" text-anchor="middle" font-size="10" fill="#1d2a6b" transform="rotate(-90 70 185)">主程序</text>
    <!-- 一级中断 -->
    <rect x="150" y="140" width="90" height="80" fill="#fdeee2" stroke="#e8783a" rx="4"/>
    <text x="195" y="175" text-anchor="middle" font-size="10" fill="#cf6428">中断服务1</text>
    <text x="195" y="190" text-anchor="middle" font-size="9" fill="#5a6478">(低优先级)</text>
    <!-- 二级中断 -->
    <rect x="280" y="90" width="90" height="180" fill="#fbe6e6" stroke="#d04444" rx="4"/>
    <text x="325" y="170" text-anchor="middle" font-size="10" fill="#d04444" font-weight="700">中断服务2</text>
    <text x="325" y="185" text-anchor="middle" font-size="9" fill="#5a6478">(高优先级)</text>
    <text x="325" y="200" text-anchor="middle" font-size="9" fill="#5a6478">打断服务1</text>
    <text x="325" y="215" text-anchor="middle" font-size="9" fill="#5a6478">先执行</text>
    <!-- 三级 -->
    <rect x="410" y="140" width="90" height="80" fill="#e3f6ec" stroke="#1f9d63" rx="4"/>
    <text x="455" y="175" text-anchor="middle" font-size="10" fill="#1f9d63">中断服务3</text>
    <text x="455" y="190" text-anchor="middle" font-size="9" fill="#5a6478">(高优先级)</text>
    <text x="455" y="205" text-anchor="middle" font-size="9" fill="#5a6478">又打断服务2</text>
    <rect x="530" y="120" width="60" height="120" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/>
    <text x="560" y="185" text-anchor="middle" font-size="10" fill="#1d2a6b" transform="rotate(-90 560 185)">回主程序</text>
    <!-- 时间线 -->
    <line x1="30" y1="275" x2="590" y2="275" stroke="#8b93a7" stroke-width="1.5"/>
    <text x="30" y="292" font-size="10" fill="#8b93a7">t→</text>
    <text x="310" y="60" text-anchor="middle" font-size="11" fill="#5a6478">执行顺序：主程序 → 服务1 → 被服务2打断 → 被服务3打断 → 依次返回</text>
  </svg>
  <div class="figure-caption">图 7.4.3　多重中断嵌套示意</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：多重中断的嵌套规则</span>
  <p>① 只有<strong>更高优先级</strong>的中断才能打断当前中断服务程序；<strong>同级或低优先级不能打断</strong>（否则会无限嵌套）。<br/>② 单重中断（不嵌套）时，服务期间一直关中断，新请求只能排队等。<br/>③ 中断嵌套的深度受<strong>堆栈容量</strong>限制（每层嵌套都要压栈保存断点和现场）。考试常给"优先级序列 + 请求顺序"让你判断最终执行顺序——按"高者优先、低者让路"的规则推即可。</p>
</div>

<h3 class="sub">七、中断相关计算例题</h3>
<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">某机采用中断方式与外设交换数据，每次中断处理（含响应、保护现场、服务、恢复现场）共需 200 个时钟周期。外设每 2μs 就绪一个 8 位数据，CPU 主频 100MHz。求 CPU 用于 I/O 的时间占比。</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">主频 100MHz → 时钟周期 = 10ns。外设周期 2μs = 2000ns = <strong>200 个时钟周期</strong>。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">每 200 周期就绪一次数据，CPU 每次处理花 200 周期。时间占比 = 200/200 = <strong>100%</strong>？——不对！注意：中断开销 200 周期已经是题设的全部开销（含服务），而设备周期正好也是 200 周期，说明 CPU 几乎全被占用。这提醒我们：<strong>设备越快、中断越频繁，中断开销占比越高，中断方式就越不划算</strong>——这正是 DMA 登场的时机。</div></div>
  <div class="answer">答：当设备速率高到"就绪周期 ≈ 中断开销周期"时，中断方式已无优势，应改用 DMA。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">某机外设每 10μs 就绪一个字节，中断处理每次需 100 个时钟周期（主频 50MHz）。求 CPU 处理 I/O 的时间占比；若改用 DMA 成块传送（每块 100 字节，块传送期间 CPU 仅需 200 周期做前后处理），占比又是多少？</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">主频 50MHz → 周期 = 20ns。10μs = 10000ns = <strong>500 个时钟周期</strong>。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">中断方式：每 500 周期处理一次，开销 100 周期。占比 = 100/500 = <strong>20%</strong>。</div></div>
  <div class="step"><div class="step-num">分3</div><div class="step-body">DMA 方式：100 字节分 100 次就绪？不——DMA 按块：设备准备好 100 字节（需要 100 × 10μs = 1000μs = 50000 周期），期间 CPU 只花 200 周期做预处理+后处理。占比 = 200/50000 = <strong>0.4%</strong>。</div></div>
  <div class="answer">答：中断方式占 20%，DMA 方式仅 0.4%——成块传送把 CPU 开销降低约 50 倍。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">某机中断向量表从地址 0000H 开始，每个中断向量占 4 字节。中断类型号 5 的中断服务程序入口地址存于向量表何处？若该表项内容为 2000H，说明什么？</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">向量地址 = 向量表基址 + 类型号 × 每项字节数 = 0000H + 5 × 4 = 0000H + 14H = <strong>0014H</strong>。即类型 5 的向量存在地址 0014H。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">该表项内容 2000H 表示：类型 5 对应的<strong>中断服务程序入口地址 = 2000H</strong>（中断向量本身）。CPU 响应类型 5 中断时，把 2000H 装入 PC，从 2000H 开始执行服务程序。</div></div>
  <div class="answer">答：向量地址 0014H；表项内容即中断向量（服务程序入口）2000H。注意区分"向量地址 0014H"与"中断向量 2000H"。</div>
</div>

<div class="callout tip">
  <span class="callout-title">中断方式的优点与代价</span>
  <p>优点：CPU 与外设<strong>并行工作</strong>，CPU 利用率显著高于程序查询；缺点：每传送一个数据都要<strong>中断一次</strong>（保护/恢复现场、保存断点），中断开销大，不适合高速成块传送——这正是 DMA 出场的原因。类比：中断像"每个包裹都打电话叫你签收"，包裹少还行，包裹一多（高速设备），电话费（开销）就吃不消了。</p>
</div>
      `,
    },

    /* ============== 7.5 DMA方式 ============== */
    {
      id: "sec-dma",
      num: "7.5",
      title: "DMA 方式",
      kicker: "重点",
      lead: "DMA（直接存储器存取）让高速外设与主存之间直接成块交换数据，不经 CPU，由 DMA 控制器管理。DMA 与中断的区别、传送方式与传送过程是本章第二大重点。",
      body: `
<h3 class="sub">一、为什么需要 DMA（先讲"为什么"）</h3>
<p>中断方式解决了"CPU 傻等"的问题，但还有个新问题：<strong>每传一个数据就要中断一次</strong>。对于键盘这种慢速设备，一次中断的开销无所谓；但对于磁盘、网卡这种高速设备，数据以"块"为单位、以极快的速率到达，如果每传一个数据都中断一次 CPU，<strong>CPU 几乎全在应付中断，而且可能来不及响应导致丢数据</strong>。</p>
<p>打个比方：<strong>中断方式像"每个包裹都打电话叫你签收"</strong>——包裹少的时候没问题，可要是快递员一次送来一整车货（高速设备成块数据），你一个个签收，光签收就累死了，还容易漏签。<strong>DMA 方式则像"整批货物直接进仓库"</strong>——DMA 控制器就是"仓库管理员"，你自己（CPU）只需要提前交代"这批货放哪个库位、一共多少件"（预处理），然后管理员自己完成全部搬运（数据传送），搬完了再通知你一声（后处理中断）。</p>
<p>因此，<strong>DMA（Direct Memory Access，直接存储器存取）</strong>的核心思想是：主存与 I/O 设备之间<strong>直接进行数据块传送</strong>，<strong>不经过 CPU</strong>，由<strong>DMA 控制器（DMAC）</strong>控制整个传送过程。CPU 只在<strong>传送开始前（预处理）</strong>和<strong>传送结束后（后处理）</strong>介入。</p>

<div class="figure">
  <svg viewBox="0 0 600 230" width="600" height="230" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="80" width="100" height="60" rx="8" fill="#2b3a8c"/>
    <text x="70" y="105" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">CPU</text>
    <text x="70" y="123" text-anchor="middle" fill="#cfd6f5" font-size="9">主存</text>
    <rect x="420" y="80" width="120" height="60" rx="8" fill="#fdeee2" stroke="#e8783a"/>
    <text x="480" y="105" text-anchor="middle" font-size="11" fill="#cf6428" font-weight="700">I/O 设备</text>
    <text x="480" y="123" text-anchor="middle" font-size="9" fill="#5a6478">磁盘/网卡等</text>
    <rect x="180" y="70" width="180" height="80" rx="10" fill="#e3f6ec" stroke="#1f9d63" stroke-width="1.5"/>
    <text x="270" y="95" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">DMA 控制器</text>
    <text x="270" y="112" text-anchor="middle" font-size="9" fill="#5a6478">AR主存地址  WC字数计数</text>
    <text x="270" y="126" text-anchor="middle" font-size="9" fill="#5a6478">BR数据缓冲  控制逻辑</text>
    <text x="270" y="140" text-anchor="middle" font-size="9" fill="#5a6478">中断机构</text>
    <!-- 主存直接数据通路 -->
    <path d="M120,110 C220,160 380,160 420,110" fill="none" stroke="#d04444" stroke-width="2.5" stroke-dasharray="6 4"/>
    <polygon points="420,110 416,118 424,118" fill="#d04444"/>
    <text x="270" y="180" text-anchor="middle" font-size="10" fill="#d04444" font-weight="700">数据直接传送（不经 CPU）</text>
    <!-- DMA与CPU连接 -->
    <line x1="120" y1="110" x2="178" y2="110" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="150" y="102" text-anchor="middle" font-size="9" fill="#8b93a7">总线申请/释放</text>
    <line x1="360" y1="110" x2="418" y2="110" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="388" y="102" text-anchor="middle" font-size="9" fill="#8b93a7">设备数据</text>
    <text x="300" y="215" text-anchor="middle" font-size="10" fill="#8b93a7">CPU 与主存之间的普通数据通路仍存在，但 DMA 传送期间数据走虚线通道</text>
  </svg>
  <div class="figure-caption">图 7.5.1　DMA 工作原理</div>
</div>

<h3 class="sub">二、DMA 与程序中断的区别（高频对比，务必熟记）</h3>
<table class="cmp">
  <tr><th>比较项</th><th>程序中断方式</th><th>DMA 方式</th></tr>
  <tr><td>数据传送控制者</td><td>CPU（中断服务程序中传送）</td><td>DMA 控制器</td></tr>
  <tr><td>CPU 介入程度</td><td>每传<strong>一个数据</strong>中断一次，CPU 都介入</td><td>只在<strong>开始（预处理）和结束（后处理）</strong>介入，传送过程 CPU 不介入</td></tr>
  <tr><td>数据传送单位</td><td>字节/字</td><td><strong>数据块</strong></td></tr>
  <tr><td>CPU 响应时机</td><td><strong>当前指令执行完</strong>才响应</td><td>每个<strong>存储周期结束</strong>（总线周期边界）即可响应，不等待指令结束</td></tr>
  <tr><td>请求信号优先级</td><td>普通中断请求</td><td><strong>高于中断请求</strong></td></tr>
  <tr><td>数据流向</td><td>外设 → CPU → 主存（<strong>经过 CPU</strong>，CPU 中转）</td><td>外设 → 主存（<strong>不经过 CPU</strong>，直接传送）</td></tr>
  <tr><td>适用设备</td><td>中低速设备（键盘、打印机）</td><td><strong>高速设备</strong>（磁盘、网卡）</td></tr>
  <tr><td>CPU 与外设工作</td><td>传送时并行，但每次传送要中断开销</td><td>传送期间<strong>完全并行</strong>，CPU 可执行其他程序</td></tr>
  <tr><td>硬件需求</td><td>只需中断机构</td><td>需专门的 DMA 控制器</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">一句话记忆</span>
  <p>中断是"每传一个数据让 CPU 停一下"；DMA 是"开始前麻烦 CPU 一次，结束后再麻烦一次，中间全程不用 CPU"。<strong>单位（字 vs 块）、介入程度、响应时机（指令完 vs 周期完）、优先级（DMA 高）、数据是否经过 CPU</strong> 是五个核心对比维度。</p>
</div>

<h3 class="sub">三、DMA 控制器的组成（详细）</h3>
<p>DMA 控制器是"仓库管理员"，它要完成整个传送，必须知道"货从哪来、到哪去、有多少、怎么搬"。因此它包含以下部件：</p>
<table class="cmp">
  <tr><th>部件</th><th>作用</th><th>通俗理解</th></tr>
  <tr><td>主存地址寄存器（AR）</td><td>存放交换数据的主存<strong>首地址</strong>，每传一个数据自动 +1</td><td>"库位地址本"——记录这批货放到主存的哪个位置，放一个划一个</td></tr>
  <tr><td>数据字计数器（WC）</td><td>记录待传送的<strong>字数</strong>，每传一个数据 −1，减到 0 表示传送完</td><td>"计数器"——还剩多少件没搬完，数到 0 就完工</td></tr>
  <tr><td>数据缓冲寄存器（BR）</td><td>暂存从设备读入/写给设备的数据，作速度缓冲</td><td>"中转台"——设备来的数据先放这里，再写入主存（反之亦然）</td></tr>
  <tr><td>DMA 控制逻辑</td><td>管理 DMA 请求/响应、总线申请/释放、传送方向等</td><td>"调度大脑"——决定什么时候申请总线、往哪个方向搬</td></tr>
  <tr><td>中断机构</td><td>传送完成后向 CPU 发中断，请 CPU 做后处理</td><td>"完工铃"——搬完了按铃通知 CPU</td></tr>
  <tr><td>设备地址寄存器（DAR）</td><td>存放所服务的 I/O 设备地址/编号</td><td>"仓库编号"——知道在为哪台设备服务</td></tr>
</table>

<h3 class="sub">四、DMA 的传送方式（数据交换/总线占用方式，三种都详细讲）</h3>
<p>DMA 传送时要占用系统总线，可 CPU 也要用总线访存，两者<strong>争用总线</strong>。怎么协调？有三种方式：</p>

<h4 class="sub">1. 停止 CPU 访存（成块传送）</h4>
<p>DMA 传送期间，CPU <strong>完全停止访存</strong>（CPU 进入保持状态，通过 HOLD/HLDA 信号），把总线整个让给 DMA，直到整块数据传送完成。就像"仓库管理员搬货时，把走廊整段封锁，员工全等搬完再走"。</p>
<ul class="fancy">
  <li><strong>优点</strong>：控制简单，一次申请一次释放，DMA 效率高。</li>
  <li><strong>缺点</strong>：CPU 大段时间无法访存（包括取指！），CPU 利用率低——只适合传输时间短的高速大批量设备。</li>
</ul>

<h4 class="sub">2. 周期挪用（周期窃取）</h4>
<p>DMA 每次只<strong>挪用 1~几个存储周期</strong>传送一个数据，其余时间总线归还 CPU 正常使用。这是最常用的方式。</p>
<ul class="fancy">
  <li>CPU 与 DMA <strong>争用总线</strong>：若 DMA 请求时总线空闲（CPU 刚好不用），直接使用；若总线正被 CPU 用，<strong>DMA 优先</strong>，CPU 暂停一个存储周期（插入一个"等待周期"）让出总线。</li>
  <li><strong>优点</strong>：CPU 整体停顿很短，利用率高；<strong>缺点</strong>：DMA 每传一个数据要申请一次总线，控制略复杂。</li>
</ul>

<h4 class="sub">3. 交替访问（透明 DMA）</h4>
<p>把每个存储周期<strong>一分为二</strong>：前半给 CPU 用，后半给 DMA 用（或反之），双方<strong>轮流使用总线，无需总线仲裁</strong>。</p>
<ul class="fancy">
  <li><strong>优点</strong>：CPU 完全不被打断（对 CPU 透明），速度不受影响。</li>
  <li><strong>缺点</strong>：硬件最复杂；且双方都只能用一半时间，<strong>总线带宽被折半</strong>（实际 DMA 未必有那么多数据要传，浪费了另一半）。</li>
</ul>

<table class="cmp">
  <tr><th>方式</th><th>总线占用</th><th>CPU 影响</th><th>硬件</th><th>适用</th></tr>
  <tr><td>停止 CPU 访存</td><td>整块传送期间独占</td><td>完全停止访存，效率低</td><td>简单</td><td>高速大批量、传输时间短</td></tr>
  <tr><td>周期挪用</td><td>每数据挪 1~几个周期</td><td>仅暂停 1 个存储周期，影响小</td><td>较复杂（需仲裁）</td><td><strong>最常用</strong>，中高速设备</td></tr>
  <tr><td>交替访问</td><td>CPU 与 DMA 各半周期</td><td>完全无影响（透明）</td><td>最复杂</td><td>高速设备且总线带宽富余</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错：周期挪用与总线仲裁（高频）</span>
  <p>周期挪用（周期窃取）方式下，DMA 和 CPU <strong>共享总线</strong>，存在<strong>总线冲突</strong>：DMA 的存储周期请求<strong>优先于 CPU</strong>（因为 DMA 服务于高速设备，不及时响应会丢失数据）。CPU 在 DMA 挪用期间等待一个存储周期，但整体停顿很短。<strong>注意"挪用"是偷 CPU 的存储周期，不是 CPU 偷 DMA 的——主动权在 DMA 手里</strong>。</p>
</div>

<h3 class="sub">五、DMA 的传送过程（三阶段，详细）</h3>
<div class="figure">
  <svg viewBox="0 0 620 180" width="620" height="180" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="55" width="170" height="60" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="115" y="80" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">① 预处理</text>
    <text x="115" y="98" text-anchor="middle" font-size="9" fill="#5a6478">CPU 初始化 DMA：设主存首地址、</text>
    <text x="115" y="110" text-anchor="middle" font-size="9" fill="#5a6478">字数、方向，启动设备</text>
    <line x1="200" y1="85" x2="250" y2="85" stroke="#5a6478" stroke-width="1.5"/><polygon points="250,85 244,81 244,89" fill="#5a6478"/>
    <rect x="255" y="30" width="190" height="90" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="350" y="55" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">② 数据传送</text>
    <text x="350" y="72" text-anchor="middle" font-size="9" fill="#5a6478">DMA 控制：设备↔主存直接传，</text>
    <text x="350" y="84" text-anchor="middle" font-size="9" fill="#5a6478">AR 自动 +1，WC 自动 −1，</text>
    <text x="350" y="96" text-anchor="middle" font-size="9" fill="#5a6478">直至 WC=0（块传送完）</text>
    <text x="350" y="112" text-anchor="middle" font-size="9" fill="#1f9d63" font-weight="700">CPU 全程不介入，可执行其他程序</text>
    <line x1="445" y1="85" x2="495" y2="85" stroke="#5a6478" stroke-width="1.5"/><polygon points="495,85 489,81 489,89" fill="#5a6478"/>
    <rect x="500" y="55" width="100" height="60" rx="8" fill="#fdeee2" stroke="#e8783a"/>
    <text x="550" y="80" text-anchor="middle" font-size="12" fill="#cf6428" font-weight="700">③ 后处理</text>
    <text x="550" y="98" text-anchor="middle" font-size="9" fill="#5a6478">DMA 发中断，</text>
    <text x="550" y="110" text-anchor="middle" font-size="9" fill="#5a6478">CPU 做结束处理</text>
    <text x="350" y="165" text-anchor="middle" font-size="10" fill="#8b93a7">预处理由 CPU 做；数据传送由 DMA 做；后处理由 CPU 做（收到 DMA 中断后）</text>
  </svg>
  <div class="figure-caption">图 7.5.2　DMA 传送过程三阶段</div>
</div>

<ol class="fancy">
  <li><strong>预处理（CPU 做）</strong>：CPU 向 DMA 控制器写入<strong>主存首地址（AR）</strong>、<strong>传送字数（WC）</strong>、<strong>传送方向</strong>（设备→主存 或 主存→设备），并启动设备。之后 CPU 就去执行自己的程序——<strong>剩下的事全部交给 DMA</strong>。</li>
  <li><strong>数据传送（DMA 做）</strong>：DMA 控制器逐字控制主存与设备间传送。每传一个数据：AR 加 1（指向下一个主存单元）、WC 减 1（还差一个没传完），重复直至 <strong>WC=0</strong>。期间 CPU 完全不知道传送细节，可并行执行程序。<strong>注意：这一阶段 CPU 完全不参与，是 DMA 最核心的价值。</strong></li>
  <li><strong>后处理（CPU 做）</strong>：WC=0 时 DMA 控制器向 CPU 发出<strong>中断请求</strong>，CPU 响应后做结束处理（数据校验、统计、恢复现场等）。<strong>注意：DMA 只在传完一整块后才发一次中断</strong>，而不是每传一个字都中断。</li>
</ol>

<div class="callout key">
  <span class="callout-title">为什么 DMA 优先级高于中断</span>
  <p>DMA 服务于<strong>高速设备</strong>（磁盘、网卡等），数据以块为单位高速到达。若 DMA 请求不及时响应（被 CPU 占用总线而延迟），设备侧缓冲区可能<strong>溢出丢数据</strong>，且无法挽回——数据丢了就是丢了，重传成本极高甚至不可能。而普通中断（键盘等）晚响应一会儿没关系。因此总线仲裁时 <strong>DMA 请求优先于 CPU</strong>，DMA 的优先级也高于普通 I/O 中断。这就是"<strong>越等不起的越优先</strong>"原则。</p>
</div>

<h3 class="sub">六、DMA 计算例题</h3>
<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">某磁盘采用 DMA 方式向主存传送 4KB 数据（每次传送一个 16 位字），DMA 控制器初始化需要 CPU 执行 100 条指令，传送完成后中断处理需 200 条指令。相比程序查询（每字需 50 条指令），DMA 方式 CPU 的额外开销约为查询方式的多少分之一？</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">DMA 方式：CPU 开销 = 预处理 100 条 + 后处理 200 条 = <strong>300 条指令</strong>（数据传送 CPU 不参与）。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">4KB = 4096 字节 = <strong>2048 个 16 位字</strong>。程序查询方式：每字 50 条指令 → 2048 × 50 = <strong>102400 条指令</strong>。</div></div>
  <div class="step"><div class="step-num">分3</div><div class="step-body">开销比 = 102400 / 300 ≈ <strong>341 倍</strong>。即 DMA 的 CPU 开销仅是查询方式的约 1/341。</div></div>
  <div class="answer">答：DMA 方式 CPU 额外开销约为程序查询方式的 1/341，成块传送优势巨大。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">某机采用周期挪用方式，CPU 主频 100MHz，DMA 每传送一个字（16 位）需挪用 1 个存储周期（存储周期 100ns）。磁盘以 5MB/s 的速率向主存传送数据，求 DMA 挪用总线造成的 CPU 时间损失占比。</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">统一单位：5MB/s = 5 × 10⁶ 字节/秒。每秒传送字数 = 5×10⁶ / 2 = <strong>2.5 × 10⁶ 字/秒</strong>（每字 2 字节）。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">每字挪用 1 个存储周期 = 100ns。每秒被挪用的时间 = 2.5×10⁶ × 100ns = 2.5×10⁶ × 10⁻⁷ s = <strong>0.25 秒</strong>。</div></div>
  <div class="step"><div class="step-num">分3</div><div class="step-body">CPU 时间损失占比 = 被挪用时间 / 总时间 = 0.25 / 1 = <strong>25%</strong>。即 DMA 传送期间，CPU 约 25% 的存储周期被挪走。</div></div>
  <div class="answer">答：CPU 时间损失约 25%。周期挪用对 CPU 影响与设备速率成正比——设备越快，挪用越频繁，CPU 损失越大。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">某机用 DMA 从磁盘读入 64KB 数据到主存，数据通路宽度 16 位，DMA 每传送一个 16 位字需 1 个存储周期（200ns）。求：① DMA 完成该块传送所需时间；② 若磁盘数据传输率为 10MB/s，传送期间 DMA 占用的总线时间占比。</div></div>
  <div class="step"><div class="step-num">分1</div><div class="step-body">64KB = 65536 字节 = 65536/2 = <strong>32768 个 16 位字</strong>。</div></div>
  <div class="step"><div class="step-num">分2</div><div class="step-body">DMA 占用总时间 = 32768 × 200ns = <strong>6.5536 ms</strong>（这是 DMA 需要占用总线传送的时间，无论用哪种传送方式，总线上的传送时间一样）。</div></div>
  <div class="step"><div class="step-num">分3</div><div class="step-body">磁盘传完整块所需时间 = 64KB / 10MB/s = 65536B / (10×10⁶ B/s) = <strong>6.5536 ms</strong>。恰好等于 DMA 占用时间？——注意这是巧合：磁盘以 10MB/s 出数据，DMA 以 1/200ns = 5MB/s×2字节... 让我们精确算：DMA 每 200ns 传 2 字节，速率 = 2/200ns = 10MB/s，正好与磁盘速率相同，所以 DMA 恰好满负荷工作，总线占用占比 = 100%（此例恰好满载）。</div></div>
  <div class="answer">答：DMA 传送需 6.5536ms；本例磁盘速率与 DMA 速率相同，总线 100% 被 DMA 占用（极端情况）。若磁盘速率低于 DMA 速率，占用占比 = 磁盘速率/总线速率。</div>
</div>

<div class="callout tip">
  <span class="callout-title">DMA 时间计算的一般思路</span>
  <p>DMA 时间计算三步走：① 先算总字数（注意字节与字的换算）；② 总线占用时间 = 字数 × 每字存储周期；③ 占比 = 占用时间 / 磁盘传送总时间。核心是<strong>"设备出数据的速率"与"DMA 传数据的速率"谁快谁慢</strong>——DMA 速率若高于设备速率，DMA 有"喘息"机会，占用占比 = 设备速率/DMA 速率。</p>
</div>
      `,
    },

    /* ============== 7.6 I/O方式对比与通道 ============== */
    {
      id: "sec-compare-channel",
      num: "7.6",
      title: "I/O 方式对比与通道方式",
      kicker: "总结",
      lead: "把三种基本 I/O 方式横向对比，再认识更高级的通道方式：由专用 I/O 处理器执行通道程序，进一步把 CPU 从 I/O 管理中解放出来。",
      body: `
<h3 class="sub">一、三种 I/O 方式完整对比</h3>
<p>回顾本章主线：从程序查询到中断到 DMA，其实是一个<strong>"CPU 逐步放手"</strong>的过程——CPU 从"全程参与"到"每次参与"再到"首尾参与"。下表把三种方式放在一起全面对比：</p>
<table class="cmp">
  <tr><th>比较项</th><th>程序查询</th><th>程序中断</th><th>DMA</th></tr>
  <tr><td>CPU 参与度</td><td>全程参与（查询+传送）</td><td>每传一个数据中断一次</td><td>仅预处理与后处理参与</td></tr>
  <tr><td>数据传输单位</td><td>字/字节</td><td>字/字节</td><td><strong>块</strong></td></tr>
  <tr><td>数据是否经 CPU</td><td>经 CPU</td><td>经 CPU（CPU 中转）</td><td><strong>不经 CPU</strong>（直接到主存）</td></tr>
  <tr><td>CPU 与外设关系</td><td>串行</td><td>并行（有中断开销）</td><td>并行（传送中完全释放）</td></tr>
  <tr><td>响应时机</td><td>—（一直查询）</td><td>当前指令执行完</td><td>存储周期边界</td></tr>
  <tr><td>硬件复杂度</td><td>最简单</td><td>较简单（需中断机构）</td><td>复杂（需 DMA 控制器）</td></tr>
  <tr><td>适用场景</td><td>设备少、速度低、对效率要求不高的场合</td><td>中低速、突发性设备</td><td><strong>高速成块</strong>设备（磁盘、网卡）</td></tr>
  <tr><td>CPU 效率</td><td>最低</td><td>中</td><td>最高</td></tr>
  <tr><td>优先级</td><td>—</td><td>低于 DMA</td><td><strong>最高</strong>（高于中断）</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 620 260" width="620" height="260" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="24" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">三种 I/O 方式中 CPU 的参与程度（时间轴）</text>
    <!-- 程序查询 -->
    <text x="30" y="70" font-size="11" fill="#1f2430" font-weight="700">程序查询</text>
    <rect x="110" y="55" width="460" height="24" fill="#fbe6e6" stroke="#d04444"/>
    <text x="340" y="72" text-anchor="middle" font-size="10" fill="#d04444">CPU 全程占用（查询+传送），几乎无空闲</text>
    <!-- 程序中断 -->
    <text x="30" y="120" font-size="11" fill="#1f2430" font-weight="700">程序中断</text>
    <g>
      <rect x="110" y="105" width="70" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="145" y="122" text-anchor="middle" font-size="9" fill="#1d2a6b">中断1</text>
      <rect x="200" y="105" width="130" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="265" y="122" text-anchor="middle" font-size="9" fill="#1f9d63">CPU 执行主程序</text>
      <rect x="350" y="105" width="70" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="385" y="122" text-anchor="middle" font-size="9" fill="#1d2a6b">中断2</text>
      <rect x="440" y="105" width="130" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="505" y="122" text-anchor="middle" font-size="9" fill="#1f9d63">CPU 执行主程序</text>
    </g>
    <!-- DMA -->
    <text x="30" y="170" font-size="11" fill="#1f2430" font-weight="700">DMA</text>
    <g>
      <rect x="110" y="155" width="40" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="130" y="172" text-anchor="middle" font-size="9" fill="#1d2a6b">预处理</text>
      <rect x="150" y="155" width="380" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="340" y="172" text-anchor="middle" font-size="10" fill="#1f9d63">DMA 控制器传送数据块，CPU 完全空闲执行其他程序</text>
      <rect x="530" y="155" width="40" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="550" y="172" text-anchor="middle" font-size="9" fill="#cf6428">后处理</text>
    </g>
    <text x="310" y="205" text-anchor="middle" font-size="10" fill="#8b93a7">深色块 = CPU 投入的时间：程序查询投入最多，中断次之，DMA 最少</text>
    <text x="310" y="240" text-anchor="middle" font-size="10" fill="#8b93a7">DMA 传送期间（绿色大块）CPU 可完全执行别的程序，效率最高</text>
  </svg>
  <div class="figure-caption">图 7.6.1　三种 I/O 方式的 CPU 参与程度对比</div>
</div>

<div class="callout key">
  <span class="callout-title">选型口诀</span>
  <p>① <strong>低速单设备、硬件最省</strong> → 程序查询；② <strong>中低速突发性</strong> → 程序中断；③ <strong>高速成块</strong> → DMA；④ 多台设备、复杂管理 → 通道。<strong>CPU 效率与硬件复杂度成正比</strong>：想省 CPU（效率高）就得加硬件，想省硬件就得费 CPU。</p>
</div>

<h3 class="sub">二、通道方式（进一步解放 CPU）</h3>
<p>DMA 已经很自主了，但它还有局限：<strong>DMA 是"死脑筋"</strong>——它只会按固定的地址和字数机械搬运，不会"思考"（不能选择性地处理数据、不能根据条件改变传送方向）。而且一台 DMA 控制器同一时刻只能服务一台设备。</p>
<p><strong>通道</strong>就是为解决这些问题诞生的：它是专门负责 I/O 控制的<strong>专用 I/O 处理器</strong>，能<strong>执行通道程序</strong>（一组通道指令），独立管理多台外设的 I/O 操作。CPU 只需发一条 I/O 指令<strong>启动通道</strong>，通道就自己执行通道程序完成全部 I/O，完成后<strong>中断 CPU</strong>。</p>
<ul class="fancy">
  <li>通道与 CPU <strong>并行工作</strong>，进一步解放 CPU（比 DMA 更自主：DMA 只能固定传送，通道能执行程序、灵活控制、管理多设备）。</li>
  <li>CPU 只负责"启动通道"和"处理通道中断"，大批量、多设备的 I/O 由通道管理。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">易错：通道 vs DMA 的本质区别</span>
  <p>① <strong>DMA 由硬件电路控制</strong>：DMA 控制器按预定地址和字数机械传送，功能固定、不能编程；<strong>通道由程序控制</strong>：通道执行存储在内存中的通道程序，可以灵活变换传送对象、方向、方式。<br/>② <strong>一台 DMA 对应一台设备</strong>；<strong>一个通道可管理多台设备</strong>。<br/>③ 可以说：<strong>通道 ≈ 能执行程序的 DMA + 设备管理能力</strong>，它是"微型 I/O 处理器"。</p>
</div>

<h3 class="sub">三、通道的类型（三种都详细讲）</h3>
<p>通道按工作方式分三种，核心区别在于<strong>连接什么速度的设备、以什么单位分时</strong>：</p>

<h4 class="sub">1. 字节多路通道</h4>
<p>连接多台<strong>低速</strong>设备（键盘、打印机、终端），以<strong>字节</strong>为单位分时交叉传送。多台设备轮流使用通道，每台设备传一个字节就让位给下一台。就像"多个人轮流到窗口办事，每人办一小件就让下一个"。<strong>适合大量低速设备，利用率高。</strong></p>

<h4 class="sub">2. 数组多路通道</h4>
<p>连接多台<strong>高速</strong>设备（磁盘、磁带），以<strong>数据块</strong>为单位分时传送。设备"寻址定位"（磁头移动）与"数据传送"交替进行，一台设备在寻址时，通道可为另一台设备传送数据——把设备的机械等待时间利用起来。<strong>适合多台高速设备，利用率较高。</strong></p>

<h4 class="sub">3. 选择通道</h4>
<p>连接<strong>一台高速</strong>设备（独占），一次只为一台设备服务，整块连续传送直到完成。虽然效率"浪费"（其余设备只能等），但适合<strong>数据量极大、要求连续传输</strong>的单设备场景（如大型磁盘阵列）。</p>

<table class="cmp">
  <tr><th>类型</th><th>连接设备</th><th>传送单位</th><th>分时方式</th><th>特点</th></tr>
  <tr><td>字节多路通道</td><td>多台<strong>低速</strong>设备（键盘、打印机、终端）</td><td><strong>字节</strong></td><td>按字节分时交叉</td><td>设备多、每台传少量数据，通道利用率高</td></tr>
  <tr><td>数组多路通道</td><td>多台<strong>高速</strong>设备（磁盘、磁带）</td><td><strong>数据块</strong></td><td>按块分时（寻址与传送交替）</td><td>利用设备寻址时间，多台高速设备共享</td></tr>
  <tr><td>选择通道</td><td>一台<strong>高速</strong>设备（独占）</td><td>整块（连续）</td><td>独占，不分时</td><td>一次服务一台，适合大批量连续传输</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">通道类型的记忆</span>
  <p>"<strong>字节多路</strong>"＝低速设备按字节分时；"<strong>数组多路</strong>"＝高速设备按块分时（多台轮流但每次整块）；"<strong>选择</strong>"＝一台高速设备独占整块。字节/数组多路都是<strong>多路分时</strong>，区别在传送单位是字节还是块；选择通道则是"独占不共享"。记忆锚点：<strong>字节→低速，数组→高速多台，选择→高速单台</strong>。</p>
</div>

<div class="callout tip">
  <span class="callout-title">I/O 控制方式的发展脉络（本章主线）</span>
  <p>程序查询（CPU 全程参与）→ 程序中断（每数据打断一次）→ DMA（成块传送、CPU 只在首尾参与）→ 通道（专用 I/O 处理器执行程序，CPU 只启动与收尾）。每前进一步，<strong>CPU 的负担越小、I/O 系统的自主性越强</strong>。同时硬件也越来越复杂——这就是"用硬件换效率"的工程权衡，是本章贯穿始终的思想。</p>
</div>

<div class="callout exam">
  <span class="callout-title">本章考点串联（冲刺提纲）</span>
  <p>① 编址方式（统一/独立，用什么指令、如何区分）——7.1；② 接口端口（数据/状态/控制，方向性）——7.2；③ 查询的 CPU 利用率计算、中断的处理流程与响应四条件——7.3、7.4；④ 中断 vs DMA 五维对比（单位/介入/响应时机/优先级/数据是否经 CPU）——7.4、7.5；⑤ DMA 三种传送方式（停止/挪用/交替）与三阶段、周期挪用总线仲裁——7.5；⑥ 三种方式 CPU 参与度与选型、通道三类型——7.6。把这六条线理清，配合计算题的"三步走"（统一单位→算字数→算占比），本章即可拿满分。</p>
</div>

<div class="callout key">
  <span class="callout-title">与第五章（计组）的联系</span>
  <p>本章的 I/O 控制方式与第五章 CPU 的中断处理、总线章节的总线仲裁是同一体系：中断响应由 CPU 的中断机构完成；DMA 总线申请依赖总线仲裁逻辑；通道执行通道程序类似 CPU 执行指令。复习时把"CPU（中断机构）→总线（仲裁）→I/O（控制器/通道）"串成一条线，知识就活了。</p>
</div>
      `,
    },

  ],
}, { quiz: {
  questions: [
    /* ---- 7.1 I/O系统基本概念 ---- */
    {
      type: "choice", sec: "sec-io-overview",
      q: "采用统一编址（存储器映射 I/O）方式时，CPU 访问 I/O 端口使用？",
      options: ["专门的 I/O 指令（如 IN/OUT）", "访存指令（如 LOAD/STORE）", "中断指令", "通道指令"],
      answer: 1,
      explain: "统一编址下，I/O 端口与主存共用同一地址空间，端口被当作主存单元，用访存指令即可访问。使用专门 I/O 指令的是独立编址方式（x86 的 IN/OUT）。"
    },
    {
      type: "choice", sec: "sec-io-overview",
      q: "关于统一编址与独立编址，下列说法正确的是？",
      options: [
        "统一编址方式下 I/O 端口不占用主存地址空间",
        "独立编址方式下 I/O 端口有独立的地址空间，需专门的 I/O 指令",
        "统一编址方式需要专门的 IN/OUT 指令",
        "独立编址的地址译码与主存共用同一套译码电路"
      ],
      answer: 1,
      explain: "独立编址的端口有独立地址空间，必须用专门 I/O 指令访问。统一编址才占主存地址空间（A 错）、用访存指令（C 错）。独立编址需单独译码（D 错）。"
    },
    {
      type: "choice", sec: "sec-io-overview",
      q: "I/O 系统的硬件部分包括？",
      options: ["只有 I/O 设备", "I/O 设备 和 I/O 接口（控制器）", "只有 I/O 接口", "I/O 软件和驱动程序"],
      answer: 1,
      explain: "I/O 硬件 = I/O 设备 + I/O 接口（控制器）+ 相关总线与逻辑；I/O 软件 = 驱动程序、I/O 管理程序。I/O 系统由软硬件两部分组成。"
    },
    {
      type: "tf", sec: "sec-io-overview",
      q: "统一编址方式下，I/O 端口地址与主存单元地址属于同一个地址空间。",
      answer: 0,
      explain: "正确。统一编址（存储器映射 I/O）把 I/O 端口编入主存地址空间，端口占用一部分主存地址，CPU 无法从地址上区分端口与主存单元，只能从地址值上区分。"
    },

    /* ---- 7.2 I/O控制器 ---- */
    {
      type: "choice", sec: "sec-controller",
      q: "关于 I/O 控制器的状态端口，下列说法正确的是？",
      options: [
        "CPU 可读可写",
        "CPU 只读，用于获取设备状态（就绪/忙/故障）",
        "CPU 只写，用于下发命令",
        "状态端口不存在"
      ],
      answer: 1,
      explain: "状态端口（状态寄存器）记录设备状态，CPU 只读。控制端口（控制寄存器）接收 CPU 命令、只写。数据端口双向。三者方向不同，是常考细节。"
    },
    {
      type: "choice", sec: "sec-controller",
      q: "I/O 控制器中数据缓冲寄存器的主要作用是？",
      options: [
        "保存断点地址",
        "暂存数据，缓解 CPU/总线与外设之间的速度差异",
        "记录设备状态",
        "进行地址译码"
      ],
      answer: 1,
      explain: "数据缓冲寄存器暂存交换的数据，做速度缓冲与格式转换，解决主机与外设速度不匹配的问题。保存断点是中断方式的事，状态记录是状态端口的事，地址译码是控制逻辑的功能。"
    },
    {
      type: "tf", sec: "sec-controller",
      q: "一个 I/O 接口中通常只包含一个端口。",
      answer: 1,
      explain: "错误。一个接口通常包含多个端口：数据端口、状态端口、控制端口。端口是接口中的寄存器，按功能分组编址。"
    },

    /* ---- 7.3 程序查询方式 ---- */
    {
      type: "choice", sec: "sec-polling",
      q: "程序查询方式最主要的缺点是？",
      options: [
        "硬件实现复杂",
        "CPU 利用率低，大量时间浪费在查询等待上",
        "无法控制外设",
        "数据传送单位太大"
      ],
      answer: 1,
      explain: "程序查询方式 CPU 反复读状态、等就绪，绝大部分时间空转等待，CPU 利用率极低。它的优点是硬件简单，缺点正是效率低。"
    },
    {
      type: "choice", sec: "sec-polling",
      q: "程序查询方式下，CPU 与外设的工作关系是？",
      options: ["串行工作", "并行工作", "完全无关", "交替工作且互不影响"],
      answer: 0,
      explain: "程序查询方式 CPU 与外设串行工作：CPU 查询等待期间外设准备数据，两者不能同时工作，且一台 CPU 同时只能与一台外设交换信息。"
    },
    {
      type: "tf", sec: "sec-polling",
      q: "程序查询方式下，CPU 与外设可以并行工作。",
      answer: 1,
      explain: "错误。程序查询方式 CPU 与外设串行工作，CPU 必须不断查询外设状态直到就绪。能实现并行工作的是程序中断方式（外设就绪后主动发中断，CPU 先干别的）和 DMA 方式。"
    },

    /* ---- 7.4 程序中断方式（重点） ---- */
    {
      type: "choice", sec: "sec-interrupt",
      q: "下列各项中，不是 CPU 响应中断的条件的是？",
      options: [
        "中断源有中断请求",
        "CPU 处于开中断状态",
        "当前指令执行完毕",
        "CPU 当前没有执行任何程序"
      ],
      answer: 3,
      explain: "响应中断的条件：①有中断请求 ②CPU 开中断（未屏蔽）③优先级足够高 ④当前指令执行完毕。CPU 正在执行程序才能被中断打断，“CPU 空闲”不是响应条件，恰恰是中断请求在 CPU 忙碌时也能打断（只要满足条件）。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "中断响应时，CPU 自动保存的“断点”是指？",
      options: [
        "中断服务程序的入口地址",
        "断点处的 PC 和 PSW（程序状态字）",
        "所有通用寄存器的内容",
        "主存的首地址"
      ],
      answer: 1,
      explain: "响应中断时 CPU 自动把 PC（断点地址）和 PSW 压栈保存，以便返回。通用寄存器的内容属于“现场”，由中断服务程序在保护现场阶段保存，不是响应时自动保存的。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "中断向量表中存放的是？",
      options: [
        "各中断服务程序的入口地址（中断向量）",
        "中断类型号",
        "设备物理地址",
        "通道程序"
      ],
      answer: 0,
      explain: "中断向量表是存放中断向量的表，每个表项（中断向量）就是对应中断服务程序的入口地址。CPU 响应时由向量地址查表得到入口地址装入 PC。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "下列关于中断优先级排序，正确的是？",
      options: [
        "不可屏蔽中断 > 内部中断（异常） > 外部可屏蔽中断",
        "外部可屏蔽中断 > 不可屏蔽中断",
        "普通 I/O 中断 > DMA 请求",
        "内部中断低于一切外部中断"
      ],
      answer: 0,
      explain: "优先级由高到低：不可屏蔽中断（NMI）> 内部中断（除零、缺页等异常）> 外部可屏蔽中断；外部中断中 DMA 请求 > 普通 I/O 中断。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "多重中断（中断嵌套）允许更高优先级中断打断当前中断服务程序的时机是？",
      options: [
        "CPU 响应中断的瞬间",
        "保护现场之后、恢复现场之前（此期间 CPU 已开中断）",
        "恢复现场之后",
        "中断返回之后"
      ],
      answer: 1,
      explain: "响应中断时 CPU 关中断，保护断点和现场；若允许多重中断，则在保护现场之后执行开中断指令，此后更高优先级请求才能打断。恢复现场前须再关中断，防止现场被破坏。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "程序中断方式中，每个数据的传送由谁完成？",
      options: [
        "CPU 执行中断服务程序完成",
        "DMA 控制器独立完成",
        "通道独立完成",
        "外设自己完成"
      ],
      answer: 0,
      explain: "程序中断方式中数据传送发生在中断服务程序里，由 CPU 执行指令完成（每传一个数据中断一次）。DMA/通道方式才由硬件独立完成传送。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "设中断处理（含保护/恢复现场）每传送一个字节需 CPU 执行 200 条指令，设备每 100μs 就绪一次，CPU 主频 100MHz（每条指令约 1 个时钟周期）。CPU 用于该设备的时间占比约为？",
      options: ["2%", "20%", "0.2%", "50%"],
      answer: 0,
      explain: "200 条指令 ≈ 200 个时钟周期 = 200×(1/100MHz) = 2μs。设备每 100μs 就绪一次，即每 100μs 需 2μs 处理 → 占比 2/100 = 2%。中断方式的 CPU 开销主要来自频繁的中断处理。"
    },
    {
      type: "tf", sec: "sec-interrupt",
      q: "CPU 响应中断后应立即开中断，以便响应更高优先级的中断请求。",
      answer: 1,
      explain: "错误。响应中断后 CPU 先关中断，目的是保护断点和现场时不被打断。开中断是在保护现场之后执行的（且仅当允许多重中断时），恢复现场前还要再关中断。"
    },

    /* ---- 7.5 DMA方式（重点） ---- */
    {
      type: "choice", sec: "sec-dma",
      q: "关于 DMA 方式，下列说法正确的是？",
      options: [
        "数据传送要经过 CPU 中转",
        "主存与 I/O 设备之间直接成块传送数据，不经 CPU，由 DMA 控制器控制",
        "每传送一个字节 CPU 都要中断一次",
        "DMA 传送期间 CPU 必须停止执行所有指令"
      ],
      answer: 1,
      explain: "DMA 在主存与设备间直接传送数据块，不经 CPU，由 DMA 控制器控制。CPU 只在预处理和后处理时介入。C 是中断方式的特点；D 错——传送期间 CPU 可执行其他程序（仅总线被挪用时才短暂等待）。"
    },
    {
      type: "choice", sec: "sec-dma",
      q: "下列关于 DMA 与程序中断方式的区别，错误的是？",
      options: [
        "DMA 以数据块为单位传送，中断以字节/字为单位",
        "DMA 只在传送开始和结束时占用 CPU，中断每传一个数据都要 CPU 介入",
        "DMA 的请求在 CPU 当前指令执行完后才被响应",
        "DMA 请求的优先级高于中断请求"
      ],
      answer: 2,
      explain: "DMA 请求在每一个存储周期结束（总线周期边界）即可被响应，不必等到 CPU 当前指令执行完——这是 DMA 与中断的重要区别。中断请求才是在当前指令执行完后响应。"
    },
    {
      type: "choice", sec: "sec-dma",
      q: "DMA 的周期挪用（周期窃取）方式的特点是？",
      options: [
        "DMA 传送期间 CPU 完全停止访存",
        "DMA 每次挪用一至几个存储周期，与 CPU 争用总线，且 DMA 请求优先",
        "CPU 与 DMA 各占半个周期交替访问，互不干扰",
        "DMA 不占用任何总线周期"
      ],
      answer: 1,
      explain: "周期挪用（周期窃取）指 DMA 挪用 1~几个存储周期来传送一个数据，其余时间 CPU 正常访存。期间 DMA 与 CPU 争用总线，DMA 优先。A 是停止 CPU 访存方式，C 是交替访问方式。"
    },
    {
      type: "choice", sec: "sec-dma",
      q: "DMA 每传送一个数据，主存地址寄存器 AR 与数据字计数器 WC 的变化是？",
      options: [
        "AR 加 1，WC 减 1",
        "AR 减 1，WC 加 1",
        "AR 不变，WC 减 1",
        "AR 加 1，WC 不变"
      ],
      answer: 0,
      explain: "AR（主存地址寄存器）指向本次数据的主存地址，传完自动加 1 指向下一单元；WC（数据字计数器）记录剩余字数，每传一个减 1，减到 0 表示整块传送完毕。"
    },
    {
      type: "choice", sec: "sec-dma",
      q: "DMA 方式的数据传送过程，正确的三阶段顺序是？",
      options: [
        "预处理 → 数据传送 → 后处理",
        "查询 → 传送 → 中断",
        "请求 → 响应 → 服务",
        "初始化 → 校验 → 传送"
      ],
      answer: 0,
      explain: "DMA 传送分三阶段：①预处理（CPU 初始化 DMA：设主存首地址、字数、方向，启动设备）→ ②数据传送（DMA 控制器控制，AR+1、WC−1 直至 WC=0，CPU 不介入）→ ③后处理（DMA 向 CPU 发中断，CPU 做结束处理）。"
    },
    {
      type: "choice", sec: "sec-dma",
      q: "DMA 请求的优先级高于普通中断请求，主要原因是？",
      options: [
        "DMA 设备传送速度慢，可以慢慢等",
        "DMA 服务于高速设备，不及时响应可能导致数据丢失且无法恢复",
        "DMA 控制器硬件简单",
        "中断请求不重要"
      ],
      answer: 1,
      explain: "DMA 面向磁盘、网卡等高速设备，数据块高速到达，若 DMA 请求不及时响应（被 CPU 占用总线而延迟），设备侧缓冲区可能溢出导致数据丢失，且这种丢失不可恢复。故总线仲裁时 DMA 优先。"
    },
    {
      type: "tf", sec: "sec-dma",
      q: "DMA 方式传送数据时，数据要经过 CPU 中的寄存器中转。",
      answer: 1,
      explain: "错误。DMA 的数据在主存与 I/O 设备之间直接传送（经 DMA 控制器的数据缓冲寄存器），不经过 CPU 及其内部寄存器，也不需要 CPU 执行数据传送指令。"
    },
    {
      type: "tf", sec: "sec-dma",
      q: "DMA 方式下，数据传送结束后由 DMA 控制器向 CPU 发出中断请求，请 CPU 做后处理。",
      answer: 0,
      explain: "正确。WC=0 表示块传送完毕，DMA 控制器通过中断机构向 CPU 发中断，CPU 响应后做结束处理（校验、统计等）。这体现了 DMA 只在开始和结束时占用 CPU。"
    },

    /* ---- 7.6 对比与通道 ---- */
    {
      type: "choice", sec: "sec-compare-channel",
      q: "程序查询、程序中断、DMA 三种方式中，CPU 利用率从低到高的正确排列是？",
      options: [
        "程序查询 < 程序中断 < DMA",
        "程序中断 < 程序查询 < DMA",
        "DMA < 程序查询 < 程序中断",
        "程序查询 < DMA < 程序中断"
      ],
      answer: 0,
      explain: "程序查询 CPU 全程参与查询等待，利用率最低；程序中断每传一个数据中断一次，有中断开销，利用率居中；DMA 只在开始和结束介入，传送过程 CPU 完全空闲执行其他程序，利用率最高。"
    },
    {
      type: "choice", sec: "sec-compare-channel",
      q: "字节多路通道的适用场景是？",
      options: [
        "连接多台低速设备，按字节分时交叉传送",
        "连接一台高速设备独占传送",
        "连接多台高速设备按块分时传送",
        "只用于连接 CPU 与主存"
      ],
      answer: 0,
      explain: "字节多路通道连接多台低速设备（键盘、打印机等），分时复用，按字节交叉传送。选择通道才是一台高速设备独占；数组多路通道是多台高速设备按块分时。"
    },
    {
      type: "choice", sec: "sec-compare-channel",
      q: "选择通道的特点是？",
      options: [
        "连接多台低速设备分时工作",
        "一次只为一台高速设备服务，以数据块为单位独占传送直至完成",
        "多台设备轮流传送一个字节",
        "与 CPU 共用一套数据通路"
      ],
      answer: 1,
      explain: "选择通道每次只为一台高速设备服务，独占整个数据块传送时间，完成后才为下一台设备服务。适合要求高、数量少的高速设备。"
    },
    {
      type: "tf", sec: "sec-compare-channel",
      q: "通道是专用的 I/O 处理器，能执行通道程序，CPU 只需启动通道并处理通道中断。",
      answer: 0,
      explain: "正确。通道能执行通道程序独立管理 I/O，CPU 发一条 I/O 指令启动通道即可，通道完成后中断 CPU。这是比 DMA 更自主的 I/O 控制方式。"
    },

    /* ---- 综合提升 ---- */
    {
      type: "choice", sec: "sec-dma",
      q: "某磁盘采用 DMA 方式向主存传送 4KB 数据（每字 16 位），DMA 预处理与后处理共需 CPU 执行 200 条指令；若改用程序查询方式，每传送一个 16 位字需 50 条指令。则程序查询方式的 CPU 开销约为 DMA 方式的多少倍？",
      options: ["约 5 倍", "约 512 倍", "约 2048 倍", "约 5000 倍"],
      answer: 1,
      explain: "4KB = 4096B = 2048 个 16 位字。程序查询开销 = 2048 × 50 = 102400 条指令；DMA 开销 = 200 条指令。102400 ÷ 200 = 512 倍。可见 DMA 成块传送时 CPU 开销远小于程序查询。"
    },
    {
      type: "choice", sec: "sec-interrupt",
      q: "某机用程序中断方式接收外设数据，每接收一个字节需中断处理 100 条指令（约 100 个时钟周期），CPU 主频 100MHz。若外设数据率为 100KB/s（每 10μs 产生一个字节），则 CPU 用于该设备的占比约为？",
      options: ["1%", "10%", "50%", "100%"],
      answer: 1,
      explain: "100 个时钟周期 = 100 × (1/100MHz) = 100 × 10ns = 1μs。设备每 10μs 产生一个字节，每 10μs 需 CPU 花 1μs 处理 → 占比 = 1/10 = 10%。中断方式每次传送的中断处理开销显著，数据率越高 CPU 负担越重。"
    },
  ],
}.questions }, { hotspots: [
  { title:'中断方式', desc:'中断请求→响应→保护断点→中断服务→恢复→返回的完整过程', lvl:'h' },
  { title:'DMA方式', desc:'DMA初始化→请求→总线占用→数据传输→结束中断的过程', lvl:'h' },
  { title:'I/O控制方式对比', desc:'程序查询/程序中断/DMA的速度、CPU利用率、数据传输单位对比', lvl:'h' },
  { title:'中断优先级与嵌套', desc:'多重中断(开中断)、优先级屏蔽字、不可屏蔽中断', lvl:'m' },
  { title:'DMA与中断区别', desc:'DMA不破坏CPU现场、成块传输、总线请求vs中断请求', lvl:'m' },
  { title:'中断隐指令', desc:'关中断→保存PC→引出中断服务程序入口(硬件自动完成)', lvl:'m' },
  { title:'I/O控制器', desc:'接口功能、数据缓冲、状态控制、地址译码', lvl:'l' },
  { title:'通道方式', desc:'通道指令、通道程序、比DMA更独立的I/O处理器', lvl:'l' },
] });
