window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch06"] = Object.assign({
  meta: {
    title: "第六章 总线",
    subtitle: "计算机组成原理 · 408 考研精讲",
  },

  sections: [
    /* ============== 6.1 总线概述 ============== */
    {
      id: "sec-overview",
      num: "6.1",
      title: "总线概述",
      kicker: "章节引入",
      lead: "总线是连接各部件的一组共享传输线。本节讲清：为什么要用总线（对比分散连接）、总线的分类、系统总线的三线结构，以及单/双/三总线结构各自的优劣与适用场景。",
      body: `
<h3 class="sub">一、为什么需要总线（通俗理解）</h3>
<p>设想一下：如果不用总线，计算机的每个部件之间都要<strong>两两直接连线</strong>（这种连接方式叫<strong>分散连接</strong>）。假设有 n 个部件，每个部件都要和其余 n−1 个部件相连，需要的连线数量大约是 n(n−1)/2 组——部件一多，连线数量呈平方级爆炸式增长，机箱里根本放不下，而且线路之间互相干扰、难以维护。</p>
<p>解决思路就是：让所有部件<strong>共享一组公共的传输线</strong>，谁要传数据谁就用这组线。这组公共传输线就是<strong>总线（Bus）</strong>。</p>
<div class="callout tip">
  <span class="callout-title">生活类比：会议室</span>
  <p>把总线想象成<strong>会议室</strong>：所有部门（CPU、内存、硬盘……）要交流都到会议室来。会议室只有一间，所以<strong>同一时刻只能有一个人发言</strong>（发送方唯一），但<strong>所有人都能听</strong>（接收方可以多个）。谁发言、按什么顺序发言，需要有人协调——这就引出了后面的"总线仲裁"。</p>
</div>

<h3 class="sub">二、总线的基本概念与特点</h3>
<p><strong>总线</strong>是连接计算机各部件（CPU、主存、I/O 接口等）的<strong>一组公共信息传输线</strong>，是部件之间传输信息的公共通道。总线有两个基本特点：</p>
<ul class="fancy">
  <li><strong>共享</strong>：同一组总线可被多个部件使用（大家共用一条通道）。</li>
  <li><strong>分时</strong>：任一时刻只允许<strong>一个部件</strong>向总线发送信息（发言权轮流），但可多个部件同时<strong>接收</strong>（旁听不限人数）。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">关键理解："发送唯一，接收不限"</span>
  <p>如果同一时刻有<strong>两个设备同时向数据总线发送数据</strong>，数据就会"打架"（一位上同时出现 0 和 1，互相覆盖），造成传输错误。所以发送必须分时；但接收是"广播"性质，一个设备发，挂在总线上的所有设备都能收到，由地址译码决定谁"接下话茬"。</p>
</div>

<h3 class="sub">三、总线的分类</h3>
<p>总线的分类可以从两个维度看：<strong>按位置/层次分</strong>、<strong>按传输信息的功能分</strong>。这两套分类是独立的，考题常把二者混在一起考，务必分清。</p>

<h4 class="sub">1. 按位置 / 层次分类</h4>
<table class="cmp">
  <tr><th>类型</th><th>位置</th><th>作用</th><th>例子</th></tr>
  <tr><td>内部总线</td><td>CPU 内部</td><td>连接 CPU 内部各部件（寄存器、ALU、控制器）</td><td>ALU 与寄存器之间的数据通路（第五章讲过）</td></tr>
  <tr><td>局部总线</td><td>CPU 芯片内部引脚附近</td><td>CPU 与局部部件（如 Cache 控制器）之间的高速连接</td><td>CPU 与片内 Cache 之间的总线</td></tr>
  <tr><td>系统总线</td><td>计算机各部件之间（板级）</td><td>连接 CPU、主存、I/O 接口</td><td>地址总线、数据总线、控制总线</td></tr>
  <tr><td>通信总线（I/O 总线）</td><td>计算机系统之间</td><td>计算机与外部设备/另一台计算机之间的通信</td><td>USB、网络接口、串口、并口</td></tr>
</table>
<div class="callout warn">
  <span class="callout-title">易混：系统总线 vs 通信总线</span>
  <p>系统总线把<strong>机箱内</strong>的部件（CPU、主存、I/O 接口）连起来；通信总线把计算机与<strong>机箱外</strong>的设备或其他计算机连起来。408 真题中"系统总线"专指 CPU—主存—I/O 接口之间的三类总线（地址/数据/控制）。<strong>注意 I/O 接口本身在机箱内、连系统总线；键盘鼠标打印机等在机箱外、走通信总线。</strong></p>
</div>

<h4 class="sub">2. 按传输信息的功能分类（系统总线的三线结构）</h4>
<table class="cmp">
  <tr><th>总线</th><th>传输内容</th><th>方向</th><th>位数含义</th></tr>
  <tr><td>地址总线 (AB)</td><td>内存单元/端口地址</td><td><strong>单向</strong>（仅 CPU 输出）</td><td>n 位可寻址 2ⁿ 个存储单元（按字节编址则为 2ⁿ B）</td></tr>
  <tr><td>数据总线 (DB)</td><td>数据信息</td><td><strong>双向</strong>（可读可写）</td><td>位数决定一次并行传输的数据量（常与机器字长/存储字长相关）</td></tr>
  <tr><td>控制总线 (CB)</td><td>控制信号与状态信号</td><td><strong>双向</strong>（各信号方向不同）</td><td>一根线对应一个控制/状态信号（读、写、中断请求、时钟、复位等），无统一"位数"概念</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">三线核心考点（必记）</span>
  <p>① <strong>地址总线单向</strong>：地址只能由 CPU（或主设备）发出，n 根地址线 → 可寻址 <strong>2ⁿ</strong> 个存储单元。② <strong>数据总线双向</strong>：宽度决定带宽与一次访存能传多少数据。③ <strong>控制总线双向</strong>：其中 CPU 发出的叫控制信号（如读写命令），从设备回送的叫状态信号（如中断请求 INTR、总线请求）。<br/><strong>判断题高频陷阱</strong>："地址总线是双向的"——错误！地址总线一定是单向的。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 620 300" width="620" height="300" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="24" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">系统总线结构：CPU、主存、I/O 接口通过三类总线连接</text>
    <rect x="30" y="60" width="120" height="80" rx="8" fill="#2b3a8c"/>
    <text x="90" y="100" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">CPU</text>
    <text x="90" y="118" text-anchor="middle" fill="#cfd6f5" font-size="10">（主设备）</text>
    <rect x="330" y="40" width="130" height="70" rx="8" fill="#fdeee2" stroke="#e8783a"/>
    <text x="395" y="72" text-anchor="middle" fill="#cf6428" font-size="13" font-weight="700">主存</text>
    <text x="395" y="90" text-anchor="middle" fill="#5a6478" font-size="10">（从设备）</text>
    <rect x="330" y="140" width="130" height="70" rx="8" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="395" y="172" text-anchor="middle" fill="#1f9d63" font-size="13" font-weight="700">I/O 接口</text>
    <text x="395" y="190" text-anchor="middle" fill="#5a6478" font-size="10">（连接外设）</text>
    <line x1="40" y1="250" x2="560" y2="250" stroke="#d04444" stroke-width="3"/>
    <line x1="40" y1="268" x2="560" y2="268" stroke="#3a8fd0" stroke-width="3"/>
    <line x1="40" y1="286" x2="560" y2="286" stroke="#c98a1e" stroke-width="3"/>
    <text x="578" y="254" font-size="11" fill="#d04444" font-weight="700">地址总线（单向，CPU→）</text>
    <text x="578" y="272" font-size="11" fill="#3a8fd0" font-weight="700">数据总线（双向）</text>
    <text x="578" y="290" font-size="11" fill="#c98a1e" font-weight="700">控制总线（双向）</text>
    <line x1="90" y1="140" x2="90" y2="250" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="90" y1="250" x2="90" y2="268" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="90" y1="268" x2="90" y2="286" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="395" y1="110" x2="395" y2="250" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="395" y1="250" x2="395" y2="268" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="395" y1="268" x2="395" y2="286" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="395" y1="210" x2="395" y2="250" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="395" y1="250" x2="395" y2="268" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="395" y1="268" x2="395" y2="286" stroke="#8b93a7" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="310" y="246" text-anchor="middle" font-size="10" fill="#8b93a7">任一时刻只有一个主设备发送，所有从设备可同时接收</text>
  </svg>
  <div class="figure-caption">图 6.1.1　系统总线的三类总线连接示意图</div>
</div>

<h3 class="sub">四、总线的结构（单 / 双 / 三总线）</h3>
<p>按有多少组总线、部件如何组织连接，常见三种结构。总线越多，各部件越能<strong>并行</strong>工作、速度越快，但成本与复杂度越高——这是理解一切总线结构的总原则。</p>

<table class="cmp">
  <tr><th>结构</th><th>组成</th><th>优点</th><th>缺点</th><th>适用</th></tr>
  <tr><td>单总线结构</td><td>CPU、主存、I/O 都挂在<strong>一条</strong>系统总线上</td><td>结构简单、成本低、易扩展（加设备只需挂总线）</td><td>总线成为瓶颈，所有传输<strong>串行</strong>，任一时刻只有一对设备在传数据，速度慢</td><td>小型/早期计算机</td></tr>
  <tr><td>双总线（面向 CPU）</td><td><strong>主存总线</strong>（CPU—主存）+ <strong>I/O 总线</strong>（CPU—I/O 接口）</td><td>主存与 I/O 分离，CPU 访存不再被 I/O 拖慢</td><td>CPU 是两总线中枢，I/O 与主存通信必须<strong>经过 CPU</strong>（占 CPU 时间）</td><td>中低档微机</td></tr>
  <tr><td>双总线（面向存储器）</td><td><strong>主存总线</strong>（CPU—主存）+ <strong>I/O 总线</strong>（I/O—主存），I/O 可经 DMA 直接访问主存</td><td>I/O 与主存可<strong>高速直接交换</strong>（DMA），减轻 CPU 负担</td><td>需额外 DMA 控制逻辑；I/O 总线访问主存时与 CPU 争用主存总线</td><td>中等性能系统</td></tr>
  <tr><td>三总线结构</td><td><strong>主存总线</strong> + <strong>I/O 总线</strong> + <strong>DMA 总线</strong></td><td>高速外设经 DMA 总线<strong>直通主存</strong>，与 CPU 访存互不干扰，可并行</td><td>结构复杂、成本最高</td><td>高性能系统（服务器）</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 620 320" width="620" height="320" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11" fill="#1f2430">
      <text x="20" y="22" font-size="12" fill="#1d2a6b" font-weight="700">① 单总线结构</text>
      <rect x="20" y="35" width="70" height="34" rx="5" fill="#2b3a8c"/><text x="55" y="56" text-anchor="middle" fill="#fff">CPU</text>
      <rect x="20" y="85" width="70" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="55" y="106" text-anchor="middle" fill="#cf6428">主存</text>
      <rect x="20" y="135" width="70" height="34" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="55" y="156" text-anchor="middle" fill="#1f9d63">I/O</text>
      <line x1="110" y1="52" x2="200" y2="52" stroke="#3a8fd0" stroke-width="2"/>
      <line x1="110" y1="102" x2="200" y2="102" stroke="#3a8fd0" stroke-width="2"/>
      <line x1="110" y1="152" x2="200" y2="152" stroke="#3a8fd0" stroke-width="2"/>
      <line x1="200" y1="52" x2="200" y2="152" stroke="#3a8fd0" stroke-width="2"/>
      <text x="155" y="180" text-anchor="middle" fill="#3a8fd0">一条系统总线（全串行）</text>
      <text x="250" y="22" font-size="12" fill="#1d2a6b" font-weight="700">② 双总线（面向 CPU）</text>
      <rect x="250" y="35" width="70" height="34" rx="5" fill="#2b3a8c"/><text x="285" y="56" text-anchor="middle" fill="#fff">CPU</text>
      <rect x="370" y="30" width="70" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="405" y="51" text-anchor="middle" fill="#cf6428">主存</text>
      <rect x="370" y="95" width="70" height="34" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="405" y="116" text-anchor="middle" fill="#1f9d63">I/O</text>
      <line x1="320" y1="52" x2="368" y2="52" stroke="#d04444" stroke-width="2"/>
      <line x1="320" y1="52" x2="368" y2="105" stroke="#c98a1e" stroke-width="2"/>
      <text x="344" y="70" text-anchor="middle" fill="#d04444" font-size="9">主存总线</text>
      <text x="344" y="92" text-anchor="middle" fill="#c98a1e" font-size="9">I/O 总线</text>
      <text x="480" y="22" font-size="12" fill="#1d2a6b" font-weight="700">③ 三总线结构</text>
      <rect x="480" y="35" width="70" height="34" rx="5" fill="#2b3a8c"/><text x="515" y="56" text-anchor="middle" fill="#fff">CPU</text>
      <rect x="600" y="30" width="70" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="635" y="51" text-anchor="middle" fill="#cf6428">主存</text>
      <rect x="600" y="95" width="70" height="34" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="635" y="116" text-anchor="middle" fill="#1f9d63">I/O</text>
      <rect x="600" y="160" width="70" height="34" rx="5" fill="#f8f9fc" stroke="#5a6478"/><text x="635" y="181" text-anchor="middle">高速外设</text>
      <line x1="550" y1="52" x2="598" y2="52" stroke="#d04444" stroke-width="2"/>
      <line x1="550" y1="52" x2="598" y2="105" stroke="#c98a1e" stroke-width="2"/>
      <line x1="550" y1="52" x2="598" y2="177" stroke="#1f9d63" stroke-width="2"/>
      <text x="574" y="68" text-anchor="middle" fill="#d04444" font-size="9">主存总线</text>
      <text x="574" y="92" text-anchor="middle" fill="#c98a1e" font-size="9">I/O 总线</text>
      <text x="574" y="118" text-anchor="middle" fill="#1f9d63" font-size="9">DMA 总线</text>
    </g>
    <text x="310" y="240" text-anchor="middle" font-size="11" fill="#8b93a7">总线数越多，各部件可并行工作，速度越快，但成本与复杂度越高</text>
    <text x="310" y="270" text-anchor="middle" font-size="10" fill="#8b93a7">单总线：全串行，最慢；双总线：主存与 I/O 分离；三总线：DMA 直通主存，CPU 与 I/O 可并行</text>
  </svg>
  <div class="figure-caption">图 6.1.2　单 / 双 / 三总线结构对比</div>
</div>

<div class="callout warn">
  <span class="callout-title">考试陷阱：单总线"串行"的本质</span>
  <p>单总线结构虽然连接简单，但<strong>任意两个部件之间的通信都要占用同一条总线</strong>，所以同一时刻只能有一对部件在传输（CPU 访存时 I/O 就不能传数据，反之亦然）。考题常问"单总线结构的最大缺点是什么"——答案是<strong>总线成为系统瓶颈、传输速率受限于总线速度</strong>，而不是"连接复杂"（连接简单才对）。</p>
</div>

<h3 class="sub">五、总线性能指标</h3>
<table class="cmp">
  <tr><th>指标</th><th>含义</th><th>备注</th></tr>
  <tr><td>总线宽度</td><td>数据总线的根数，即一次并行传输的二进制位数</td><td>8、16、32、64 位等；宽度越宽一次传的数据越多</td></tr>
  <tr><td>总线时钟频率</td><td>总线工作时钟频率</td><td>单位 MHz / GHz；频率越高单位时间节拍越多</td></tr>
  <tr><td>总线带宽</td><td>单位时间传输的数据量</td><td>带宽 = 宽度 × 频率（每秒位数），除以 8 得字节/秒</td></tr>
  <tr><td>总线复用</td><td>一条线分时传送两种信息</td><td>如地址/数据复用（分时用同一组线），可减少引脚数</td></tr>
  <tr><td>总线事务</td><td>一次总线操作（申请→寻址→传数→释放）</td><td>一个总线周期可完成一个或多个总线事务</td></tr>
  <tr><td>负载能力</td><td>总线能连接的最多部件数/设备数</td><td>受总线驱动器的驱动能力限制，挂太多设备信号会衰减</td></tr>
  <tr><td>总线控制方式</td><td>仲裁方式（同步/异步、集中/分布）</td><td>决定多个设备如何分时使用总线</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">带宽公式（必背，含 DDR 倍率）</span>
  <p><strong>总线带宽 = 总线宽度（位）× 总线频率（Hz）</strong>，结果单位是 <strong>bit/s</strong>，除以 8 得 <strong>B/s</strong>（字节/秒）。</p>
  <p>若每个时钟周期能传输 <strong>k 次</strong>数据（如 DDR 技术双沿触发 k=2、QDR 四沿 k=4），则：<strong>带宽 = 宽度 × 频率 × k</strong>。</p>
  <p>更严谨地说，带宽 = 宽度 × 每秒传输次数，而"每秒传输次数 = 频率 × 每周期传输次数"。<strong>记"每秒传输次数"而不是"频率"</strong>，就能自然包含 DDR 的情况，不会漏乘 k。</p>
</div>

<h3 class="sub">六、总线带宽计算例题（逐步推导）</h3>

<div class="solution">
  <div class="step"><div class="step-num">题1</div><div class="step-body">数据总线 32 位，总线频率 100MHz，每个时钟周期传输一次数据，求总线带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 = 频率 = 100×10⁶ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每次传输数据量 = 宽度 = 32 位。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">带宽 = 32 × 100×10⁶ = 3.2×10⁹ bit/s = <strong>400 MB/s</strong>（3.2×10⁹ ÷ 8 = 4×10⁸ B/s）。</div></div>
  <div class="answer">带宽 = 400 MB/s。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题2</div><div class="step-body">数据总线 64 位，总线频率 133MHz，求总线带宽（每周期传一次）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 = 133×10⁶ 次/秒，每次 64 位。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = 64 × 133×10⁶ = 8.512×10⁹ bit/s。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">÷8 得 1.064×10⁹ B/s = <strong>1.064 GB/s</strong>（约 1.06 GB/s）。</div></div>
  <div class="answer">带宽 ≈ 1.06 GB/s。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题3</div><div class="step-body">某总线采用 <strong>DDR（双沿）</strong>技术，数据线 16 位，总线频率 200MHz（每个时钟周期传 2 次数据），求带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 = 频率 × 每周期次数 = 200×10⁶ × 2 = 4×10⁸ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = 宽度 × 每秒传输次数 = 16 × 4×10⁸ = 6.4×10⁹ bit/s。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">÷8 = 8×10⁸ B/s = <strong>800 MB/s</strong>。若漏乘 k=2 会错算成 400MB/s。</div></div>
  <div class="answer">带宽 = 800 MB/s（务必记得 DDR 每周期传 2 次）。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">题4</div><div class="step-body">32 位数据总线，总线周期为 100ns（含等待时间），一个总线周期传输 4 字节。求总线带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">注意此题给出的是<strong>总线周期</strong>而不是频率：每秒传输次数 = 1 / 周期 = 1 / 100ns = 1×10⁷ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = 每次传输字节数 × 每秒次数 = 4 B × 10⁷ = <strong>40 MB/s</strong>。</div></div>
  <div class="answer">带宽 = 40 MB/s。（这类题先算"每秒传输次数 = 1/总线周期"，再乘每次字节数。）</div>
</div>

<div class="callout warn">
  <span class="callout-title">带宽计算的三个常见陷阱</span>
  <p>① <strong>单位陷阱</strong>：bit 与 byte 相差 8 倍，算完一定要 ÷8 换回字节，或用"字节数 = 宽度÷8 × 每秒次数"一步到位。<br/>② <strong>DDR 陷阱</strong>：题目说"每时钟周期传 2 次/双沿"时，每秒次数 = 频率×2，别漏乘。<br/>③ <strong>周期 vs 频率</strong>：题目给"总线周期 100ns"时要先算频率 = 1/周期，别把周期当频率直接用。<br/>④ <strong>只传数据不算地址</strong>：带宽只统计<strong>数据</strong>传输量，地址/控制信号不算。</p>
</div>
      `,
    },

    /* ============== 6.2 总线仲裁 ============== */
    {
      id: "sec-arbitration",
      num: "6.2",
      title: "总线仲裁",
      kicker: "重点",
      lead: "多个主设备同时申请总线，必须由仲裁逻辑决定谁先用。集中式仲裁的三种方式（链式查询、计数器定时查询、独立请求）是必考点，务必掌握连线数、优先级与优缺点，并会对比。",
      body: `
<h3 class="sub">一、为什么需要总线仲裁（通俗理解）</h3>
<p>回到"会议室"类比：会议室同一时刻只能有一个人发言，但如果<strong>好几个人同时举手要发言</strong>，怎么办？总得有个规则决定"谁先讲"。如果谁也不让谁，大家同时开口，声音互相干扰，谁都听不清——这就好比总线上多个设备同时发送数据，信号互相覆盖，<strong>传输全部出错</strong>。</p>
<p>所以必须有一个<strong>仲裁机制</strong>：在多个主设备竞争总线时，<strong>决定唯一的总线使用权归属</strong>。这个过程就叫<strong>总线仲裁（总线判优）</strong>。注意：<strong>仲裁只发生在"发送"方向</strong>——因为接收是广播式的，谁都能听，不存在争用。</p>

<div class="callout key">
  <span class="callout-title">主设备 vs 从设备（必记）</span>
  <p><strong>主设备</strong>：能够<strong>主动</strong>向总线发出请求、控制总线传输的设备（如 CPU、DMA 控制器、协处理器）。<strong>从设备</strong>：只能<strong>被动响应</strong>主设备命令、不能主动占用总线的设备（如主存、普通 I/O 接口）。<br/>一句话：<strong>主设备"发号施令"，从设备"听命行事"</strong>。一台设备在不同场景角色可互换（如 DMA 工作时，磁盘接口是主设备，主存是从设备）。</p>
</div>

<h3 class="sub">二、集中式仲裁概述</h3>
<p><strong>集中式仲裁</strong>：由<strong>总线控制器（仲裁器）</strong>这个"总裁判"统一管理总线使用权。所有请求都上报给控制器，由它裁决。按"怎么裁决"的不同，分三种方式。与之相对的是<strong>分布式仲裁</strong>（没有总裁判，各设备自己协商），后面单独讲。</p>

<h4 class="sub">1. 链式查询（菊花链，Daisy Chain）</h4>
<p><strong>连线最少</strong>的一种方式。总线控制器与所有设备之间只有<strong>三根线</strong>：</p>
<ul class="fancy">
  <li><strong>BR</strong>（Bus Request 总线请求）：各设备<strong>并联</strong>到控制器，任一设备请求时置 BR=1。</li>
  <li><strong>BS</strong>（Bus Busy 总线忙）：各设备并联，总线被占用时 BS=1。</li>
  <li><strong>BG</strong>（Bus Grant 总线授权）：控制器发出后<strong>串联穿过所有设备</strong>，像一根"接力棒"依次传给设备 0→1→2→…。</li>
</ul>
<p><strong>工作过程</strong>：</p>
<ol class="fancy">
  <li>某设备要使用总线 → 置 <strong>BR=1</strong>（请求信号并联传到控制器）。</li>
  <li>控制器检测到 BR 且总线空闲（BS=0）→ 发出 <strong>BG</strong> 授权信号。</li>
  <li>BG 从设备 0 开始<strong>沿链路依次传递</strong>：每个设备收到 BG 时先检查"我是否提出了请求"——<strong>第一个提出请求的设备截获 BG</strong>，置 BS=1（占用总线），开始传输；没有请求的设备把 BG 继续往下传。</li>
</ol>

<div class="figure">
  <svg viewBox="0 0 620 200" width="620" height="200" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">链式查询：BG 授权线串行穿过设备，BR/BS 共用</text>
    <rect x="20" y="60" width="100" height="50" rx="6" fill="#2b3a8c"/>
    <text x="70" y="82" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">总线控制器</text>
    <text x="70" y="98" text-anchor="middle" fill="#cfd6f5" font-size="9">优先权高</text>
    <g font-size="11">
      <rect x="200" y="70" width="70" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="235" y="92" text-anchor="middle" fill="#cf6428">设备0</text>
      <rect x="300" y="70" width="70" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="335" y="92" text-anchor="middle" fill="#cf6428">设备1</text>
      <rect x="400" y="70" width="70" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="435" y="92" text-anchor="middle" fill="#cf6428">设备2</text>
      <rect x="500" y="70" width="70" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="535" y="92" text-anchor="middle" fill="#cf6428">设备3</text>
    </g>
    <line x1="120" y1="70" x2="198" y2="85" stroke="#d04444" stroke-width="2"/>
    <line x1="270" y1="85" x2="298" y2="85" stroke="#d04444" stroke-width="2"/>
    <line x1="370" y1="85" x2="398" y2="85" stroke="#d04444" stroke-width="2"/>
    <line x1="470" y1="85" x2="498" y2="85" stroke="#d04444" stroke-width="2"/>
    <text x="160" y="62" text-anchor="middle" font-size="10" fill="#d04444" font-weight="700">BG 授权（串行）</text>
    <line x1="120" y1="120" x2="540" y2="120" stroke="#3a8fd0" stroke-width="1.5"/>
    <line x1="235" y1="110" x2="235" y2="120" stroke="#3a8fd0"/>
    <line x1="335" y1="110" x2="335" y2="120" stroke="#3a8fd0"/>
    <line x1="435" y1="110" x2="435" y2="120" stroke="#3a8fd0"/>
    <line x1="535" y1="110" x2="535" y2="120" stroke="#3a8fd0"/>
    <text x="310" y="140" text-anchor="middle" font-size="10" fill="#3a8fd0">BR 请求 / BS 忙：各设备并联到控制器</text>
    <text x="310" y="162" text-anchor="middle" font-size="10" fill="#8b93a7">优先级：设备0 > 设备1 > 设备2 > 设备3（离控制器越近越高）</text>
    <text x="310" y="182" text-anchor="middle" font-size="10" fill="#d04444" font-weight="700">若设备2故障，其后面的设备3永远收不到 BG——"一处断链，全军覆没"</text>
  </svg>
  <div class="figure-caption">图 6.2.1　链式查询仲裁</div>
</div>

<p><strong>优缺点</strong>：</p>
<ul class="fancy">
  <li><strong>优点</strong>：连线最少（只需 3 根），结构简单，<strong>易于扩充</strong>（新设备直接接在链尾即可）。</li>
  <li><strong>缺点</strong>：① <strong>优先级固定</strong>（离控制器越近越高），无法改变，对后面的设备不公平；② <strong>对电路故障敏感</strong>——BG 链是串行的，链上任何一个设备（或其连接）故障，授权信号就无法传到后面的设备，后面设备全部失效；③ 授权信号串行传递，<strong>响应速度慢</strong>（n 个设备最坏要传 n 次）。</li>
</ul>

<h4 class="sub">2. 计数器定时查询</h4>
<p>控制器内设一个<strong>计数器</strong>。收到请求后，控制器<strong>不沿 BG 链逐个查询</strong>，而是把计数器的值（对应设备地址）通过<strong>设备地址线</strong>广播出去：<strong>地址与计数器值相同的设备</strong>若正提出请求，就获得总线使用权。</p>
<ul class="fancy">
  <li><strong>连线</strong>：设备地址线（<strong>⌈log₂n⌉ 根</strong>）+ BR（请求）+ BS（忙）。比链式多，但比独立请求少。</li>
  <li><strong>优先级可编程</strong>，这是它比链式查询最大的优点：
    <ul class="fancy" style="margin-top:6px">
      <li>计数器<strong>每次从 0 开始计数</strong> → 优先级固定，设备 0 最高（类似链式）。</li>
      <li>计数器<strong>从上次终止值开始计数</strong> → 循环优先级，各设备机会均等（"转圈发"）。</li>
      <li>计数器<strong>初值由程序设定</strong> → 灵活控制优先级。</li>
    </ul>
  </li>
  <li><strong>可靠性高</strong>：不依赖串行链路，单个设备故障不影响其他设备。</li>
  <li><strong>缺点</strong>：连线比链式多；控制器需计数器硬件；若计数从 0 开始且每次都要完整轮询，最坏情况查询次数多。</li>
</ul>

<h4 class="sub">3. 独立请求方式</h4>
<p>每个设备有<strong>独立的两根线</strong>：自己的请求线 <code class="inline">BRᵢ</code> 和自己的授权线 <code class="inline">BGᵢ</code>，所有设备共用一根 <strong>BS 忙线</strong>。控制器内部有<strong>排队器（优先权裁决电路）</strong>。</p>
<ul class="fancy">
  <li><strong>连线数 = 2n + 1</strong>（n 个请求线 + n 个授权线 + 1 条忙线）。</li>
  <li><strong>响应速度最快</strong>：各设备的请求直接、并行地送到排队器，排队器<strong>直接选中</strong>当前优先级最高的请求者，单独发回授权，<strong>无需串行传递</strong>，一个节拍即可完成仲裁。</li>
  <li><strong>优先级灵活</strong>：排队器可以用硬件固定，也可以用<strong>程序（软件）动态改变</strong>优先权，甚至实现"先来先服务"。</li>
  <li><strong>缺点</strong>：连线最多（每设备两根专属线），成本最高，控制器内部排队电路复杂。</li>
</ul>

<div class="figure">
  <svg viewBox="0 0 620 230" width="620" height="230" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">计数器定时查询 与 独立请求 仲裁对比</text>
    <g font-size="11">
      <text x="155" y="48" text-anchor="middle" font-size="12" fill="#c98a1e" font-weight="700">② 计数器定时查询</text>
      <rect x="60" y="60" width="90" height="46" rx="6" fill="#2b3a8c"/><text x="105" y="82" text-anchor="middle" fill="#fff">控制器</text><text x="105" y="97" text-anchor="middle" fill="#cfd6f5" font-size="9">计数器</text>
      <rect x="200" y="70" width="60" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="230" y="91" text-anchor="middle" fill="#cf6428">设备0</text>
      <rect x="280" y="70" width="60" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="310" y="91" text-anchor="middle" fill="#cf6428">设备1</text>
      <rect x="360" y="70" width="60" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="390" y="91" text-anchor="middle" fill="#cf6428">设备2</text>
      <line x1="150" y1="80" x2="198" y2="85" stroke="#c98a1e" stroke-width="2"/>
      <line x1="260" y1="85" x2="278" y2="85" stroke="#c98a1e" stroke-width="2"/>
      <line x1="340" y1="85" x2="358" y2="85" stroke="#c98a1e" stroke-width="2"/>
      <line x1="150" y1="115" x2="390" y2="115" stroke="#3a8fd0" stroke-width="1.5"/>
      <line x1="230" y1="104" x2="230" y2="115" stroke="#3a8fd0"/><line x1="310" y1="104" x2="310" y2="115" stroke="#3a8fd0"/><line x1="390" y1="104" x2="390" y2="115" stroke="#3a8fd0"/>
      <text x="200" y="132" text-anchor="middle" font-size="9" fill="#c98a1e">设备地址线(控制器→)</text>
      <text x="200" y="146" text-anchor="middle" font-size="9" fill="#3a8fd0">BR/BS 并联</text>
      <text x="155" y="168" text-anchor="middle" font-size="9" fill="#8b93a7">优先级可编程（计数初值可设）</text>
      <text x="155" y="185" text-anchor="middle" font-size="9" fill="#8b93a7">连线 = log₂n + 2</text>
    </g>
    <g font-size="11">
      <text x="475" y="48" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">③ 独立请求</text>
      <rect x="400" y="60" width="90" height="46" rx="6" fill="#2b3a8c"/><text x="445" y="82" text-anchor="middle" fill="#fff">控制器</text><text x="445" y="97" text-anchor="middle" fill="#cfd6f5" font-size="9">排队器</text>
      <rect x="530" y="60" width="60" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="560" y="81" text-anchor="middle" fill="#cf6428">设备0</text>
      <rect x="530" y="100" width="60" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="560" y="121" text-anchor="middle" fill="#cf6428">设备1</text>
      <rect x="530" y="140" width="60" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="560" y="161" text-anchor="middle" fill="#cf6428">设备2</text>
      <line x1="490" y1="77" x2="528" y2="77" stroke="#d04444" stroke-width="1.5"/><polygon points="528,77 522,74 522,80" fill="#d04444"/>
      <line x1="490" y1="117" x2="528" y2="117" stroke="#d04444" stroke-width="1.5"/><polygon points="528,117 522,114 522,120" fill="#d04444"/>
      <line x1="490" y1="157" x2="528" y2="157" stroke="#d04444" stroke-width="1.5"/><polygon points="528,157 522,154 522,160" fill="#d04444"/>
      <line x1="528" y1="77" x2="490" y2="97" stroke="#3a8fd0" stroke-width="1.5"/><polygon points="490,97 495,95 494,102" fill="#3a8fd0"/>
      <line x1="528" y1="117" x2="490" y2="117" stroke="#3a8fd0" stroke-width="1.5"/><polygon points="490,117 496,114 495,121" fill="#3a8fd0"/>
      <line x1="528" y1="157" x2="490" y2="137" stroke="#3a8fd0" stroke-width="1.5"/><polygon points="490,137 495,139 494,132" fill="#3a8fd0"/>
      <text x="509" y="190" text-anchor="middle" font-size="9" fill="#d04444">BRi 请求（独立）</text>
      <text x="509" y="202" text-anchor="middle" font-size="9" fill="#3a8fd0">BGi 授权（独立）</text>
      <text x="475" y="220" text-anchor="middle" font-size="9" fill="#8b93a7">连线 = 2n+1，响应最快</text>
    </g>
  </svg>
  <div class="figure-caption">图 6.2.2　计数器定时查询与独立请求仲裁</div>
</div>

<h3 class="sub">三、三种集中式仲裁对比（必背）</h3>
<table class="cmp">
  <tr><th>比较项</th><th>链式查询</th><th>计数器定时查询</th><th>独立请求</th></tr>
  <tr><td>连线数</td><td><strong>3 条</strong>（BR/BS/BG）</td><td><strong>⌈log₂n⌉ + 2</strong>（设备地址线+BR+BS）</td><td><strong>2n + 1</strong>（n 请求 + n 授权 + 1 忙）</td></tr>
  <tr><td>优先级</td><td>固定（离控制器近者高）</td><td><strong>可编程</strong>（计数初值可设）</td><td><strong>可编程</strong>（排队器可软硬结合）</td></tr>
  <tr><td>响应速度</td><td>慢（BG 串行传递）</td><td>较快（地址查询）</td><td><strong>最快</strong>（并行直接选中）</td></tr>
  <tr><td>对故障敏感</td><td><strong>极敏感</strong>（一处断链全失效）</td><td>不敏感</td><td>不敏感</td></tr>
  <tr><td>控制器复杂度</td><td>最简单</td><td>较复杂（需计数器）</td><td>最复杂（需排队器）</td></tr>
  <tr><td>可扩充性</td><td>好（链尾加设备）</td><td>好（加设备地址线）</td><td>差（每设备加两根线）</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">高频陷阱："链式查询 vs 独立请求"的连线数</span>
  <p>考题常给"n 个主设备"问各方式连线数：链式恒为 <strong>3</strong>（与 n 无关，这是它连线最少的根本原因）；计数器定时查询 = <strong>⌈log₂n⌉ + 2</strong>（地址线对数取上整）；独立请求 = <strong>2n + 1</strong>（随 n 线性增长）。<strong>注意计数器方式的地址线是 log₂n 取上整</strong>——比如 6 个设备需要 ⌈log₂6⌉ = 3 根地址线，不是 2 根。</p>
</div>

<h3 class="sub">四、分布式仲裁简介</h3>
<p><strong>分布式仲裁</strong>没有集中的总线控制器，各主设备<strong>自己参与仲裁</strong>：</p>
<ul class="fancy">
  <li>每个设备把自己的<strong>优先权代码</strong>放到<strong>共享的仲裁线</strong>上（大家同时放）。</li>
  <li>各设备<strong>同时把自己放的代码与线上最终的代码比较</strong>：若自己的代码"获胜"（如数值最大者获胜），则获得总线；否则退出，让获胜者使用。</li>
  <li>由于所有设备并行比较，<strong>一次仲裁即可完成</strong>，速度快、可靠性高，但仲裁逻辑分布在各设备中，实现较复杂。</li>
</ul>
<p>典型例子：以太网的 <strong>CSMA/CD</strong>（载波监听多路访问/冲突检测）——先听后发，发现冲突就退避一段时间重发；还有 PCI 总线的某些仲裁实现。</p>
<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>408 常考：① 三种方式连线数比较（3 vs ⌈log₂n⌉+2 vs 2n+1）；② 优先级能否改变（链式固定、计数器可编程、独立请求可编程）；③ 链式查询"对电路故障敏感"的原因（BG 串联，一处断链后面全部失效）；④ "响应最快"的是独立请求（无需串行传递）。<strong>分布式仲裁考概念：无中心、各设备自比较、一次完成</strong>。</p>
</div>
      `,
    },

    /* ============== 6.3 总线操作和定时 ============== */
    {
      id: "sec-timing",
      num: "6.3",
      title: "总线操作和定时",
      kicker: "重点",
      lead: "一次总线传输分四个阶段；主从设备的协调靠定时——同步定时简单但迁就最慢设备，异步定时用握手适应速度差异大的设备，三种互锁关系是考点。",
      body: `
<h3 class="sub">一、总线传输的四个阶段</h3>
<p>一次完整的总线操作（主设备到从设备的一次数据交换）分为四个阶段，理解这四个阶段就能串起 6.2 仲裁与本节定时：</p>
<ol class="fancy">
  <li><strong>申请分配阶段</strong>：主设备提出总线申请，经<strong>仲裁</strong>获得总线使用权（就是 6.2 节讲的内容）。</li>
  <li><strong>寻址阶段</strong>：主设备向总线发出<strong>地址</strong>和相应的<strong>命令</strong>（读/写信号），各从设备译码地址，识别出"这信息是给我的"。</li>
  <li><strong>数据传输阶段</strong>：主从设备之间传输<strong>数据</strong>（读操作：从设备→主设备；写操作：主设备→从设备）。</li>
  <li><strong>结束（释放）阶段</strong>：主设备撤销请求信号，释放总线，供其他设备使用。</li>
</ol>
<div class="callout tip">
  <span class="callout-title">记忆口诀</span>
  <p>"<strong>申请—寻址—传数—释放</strong>"四个阶段。其中第一阶段（仲裁）在 6.2 讲过；本节的<strong>定时</strong>就是规定后三个阶段"每个动作在什么时间发生、持续多久、如何同步"。</p>
</div>

<h3 class="sub">二、同步定时</h3>
<p><strong>同步定时</strong>：总线上的所有设备共用一个<strong>统一的时钟信号</strong>（总线时钟），所有传输动作在<strong>固定的时钟节拍</strong>内完成，大家"踩着同一个鼓点"行动。</p>
<div class="figure">
  <svg viewBox="0 0 620 230" width="620" height="230" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">同步定时（读操作）时序图</text>
    <g font-size="11" fill="#1f2430">
      <text x="30" y="45" font-size="11" fill="#d04444" font-weight="700">时钟 CLK</text>
      <line x1="90" y1="55" x2="580" y2="55" stroke="#d04444" stroke-width="1.5"/>
      <g stroke="#d04444" stroke-width="2">
        <line x1="110" y1="55" x2="110" y2="35"/><line x1="160" y1="55" x2="160" y2="35"/>
        <line x1="210" y1="55" x2="210" y2="35"/><line x1="260" y1="55" x2="260" y2="35"/>
        <line x1="310" y1="55" x2="310" y2="35"/><line x1="360" y1="55" x2="360" y2="35"/>
        <line x1="410" y1="55" x2="410" y2="35"/><line x1="460" y1="55" x2="460" y2="35"/>
      </g>
      <text x="110" y="72" text-anchor="middle">T1</text><text x="210" y="72" text-anchor="middle">T2</text>
      <text x="310" y="72" text-anchor="middle">T3</text><text x="410" y="72" text-anchor="middle">T4</text>
      <text x="30" y="95" font-size="11" fill="#3a8fd0" font-weight="700">地址线</text>
      <rect x="90" y="85" width="200" height="20" fill="#3a8fd0" opacity="0.25"/><text x="190" y="99" text-anchor="middle" fill="#3a8fd0">地址有效</text>
      <text x="30" y="125" font-size="11" fill="#1f9d63" font-weight="700">命令线(读)</text>
      <rect x="200" y="115" width="210" height="20" fill="#1f9d63" opacity="0.25"/><text x="305" y="129" text-anchor="middle" fill="#1f9d63">读命令有效</text>
      <text x="30" y="155" font-size="11" fill="#c98a1e" font-weight="700">数据线</text>
      <rect x="310" y="145" width="150" height="20" fill="#c98a1e" opacity="0.25"/><text x="385" y="159" text-anchor="middle" fill="#c98a1e">数据有效</text>
      <text x="30" y="185" font-size="11" fill="#5a6478">T1发地址 T2发读命令 T3数据返回 T4释放总线</text>
      <text x="310" y="210" text-anchor="middle" font-size="10" fill="#8b93a7">总线周期 = 4 个时钟周期（固定不变，所有设备都按此节拍）</text>
    </g>
  </svg>
  <div class="figure-caption">图 6.3.1　同步定时（读操作）时序图</div>
</div>
<p><strong>关键特点</strong>：</p>
<ul class="fancy">
  <li>总线周期由<strong>固定的时钟周期数</strong>组成（如上图读周期占 4 拍：T1 发地址、T2 发命令、T3 传数据、T4 结束）。</li>
  <li><strong>优点</strong>：控制简单、实现容易、无需应答线、可靠性高。</li>
  <li><strong>缺点</strong>：总线周期必须<strong>按最慢设备的存取时间</strong>来设定——因为所有设备共用同一节拍，快的设备也得迁就慢的，导致总线周期被拉长、效率降低。</li>
  <li>适用于<strong>速度相近</strong>的设备（如 CPU 与 Cache、CPU 与主存之间），它们存取时间差别不大，同步定时最合适。</li>
</ul>
<div class="callout tip">
  <span class="callout-title">生活类比：同步定时像"统一作息"</span>
  <p>同步定时就像公司规定"每天 9 点开工、12 点午休"——大家步调完全一致，管理简单。但问题是<strong>所有人都必须按最慢的同事的节奏来</strong>：张三干活要 8 小时，李四 2 小时就能干完，但都得等到 9 点才能进入下一个环节，李四的能力被浪费了。设备速度差异越大，同步定时的浪费越严重。</p>
</div>

<h3 class="sub">三、异步定时（握手方式）</h3>
<p><strong>异步定时</strong>：没有统一时钟，主从设备通过<strong>"请求—应答"握手信号</strong>协调动作：主设备发出"请求"信号，从设备完成操作后回送"应答"信号，主设备收到应答再继续。双方"你问我答、答完再问"，自然解决了速度差异问题。</p>

<div class="callout key">
  <span class="callout-title">握手的基本过程（写操作为例）</span>
  <p>① 主设备把<strong>地址和数据</strong>放到总线上，然后发出<strong>"写请求"</strong>信号。<br/>② 从设备接收数据，完成后回送<strong>"应答"</strong>信号。<br/>③ 主设备收到应答，撤销写请求与总线信号，传输结束。<br/>双方速度差异多大都没关系——从设备多快准备好，就多快应答；主设备永远"等应答再继续"。</p>
</div>

<p>根据"请求与应答之间是否互相等待"，异步定时分三种<strong>互锁</strong>方式（重点）：</p>

<h4 class="sub">1. 不互锁（非互锁）</h4>
<p>主设备发出请求后，<strong>不管从设备是否应答</strong>，经过一段固定时间就自动撤销请求并开始/结束传输。</p>
<ul class="fancy">
  <li>从设备若没来得及完成操作，数据就可能<strong>丢失</strong>——"我发我的，你不理我我也当你收到了"。</li>
  <li>最不安全，几乎没有实用价值，主要用于理解概念。</li>
</ul>

<h4 class="sub">2. 半互锁</h4>
<p>主设备发出请求后<strong>必须等从设备应答</strong>才撤销请求（请求受应答约束）；但从设备发出应答后，<strong>不等主设备撤销请求</strong>就自己撤销应答（应答不受请求撤销约束）。</p>
<ul class="fancy">
  <li>比不互锁可靠：主设备不会在从设备没准备好时就继续。</li>
  <li>但仍有一点隐患：从设备若"提前"撤销应答，主设备可能误判——严格说并不完全安全，故称"半"互锁。</li>
</ul>

<h4 class="sub">3. 全互锁</h4>
<p><strong>请求要等应答才撤销，应答要等请求撤销才撤销</strong>——双方完全互相制约。</p>
<ul class="fancy">
  <li>主设备：发出请求 → 等从设备应答 → 收到应答后撤销请求。</li>
  <li>从设备：收到请求 → 完成操作发出应答 → 等主设备撤销请求 → 确认后撤销应答。</li>
  <li><strong>最可靠</strong>：任何一方都能确认对方确实收到了自己的信号，数据不会丢失，握手最严谨。</li>
</ul>

<div class="figure">
  <svg viewBox="0 0 620 260" width="620" height="260" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">异步定时三种互锁方式的握手时序对比</text>
    <!-- 不互锁 -->
    <g font-size="10">
      <text x="30" y="55" font-size="11" fill="#d04444" font-weight="700">① 不互锁</text>
      <rect x="30" y="65" width="240" height="55" rx="4" fill="#fbe6e6" stroke="#d04444" opacity="0.35"/>
      <text x="45" y="80" fill="#1f2430">请求  ████████▌</text>
      <text x="45" y="98" fill="#1f2430">应答  ██▌</text>
      <text x="150" y="135" text-anchor="middle" font-size="9" fill="#d04444">请求不等应答就撤销 → 数据可能丢</text>
    </g>
    <!-- 半互锁 -->
    <g font-size="10">
      <text x="330" y="55" font-size="11" fill="#c98a1e" font-weight="700">② 半互锁</text>
      <rect x="330" y="65" width="240" height="55" rx="4" fill="#fbf2dc" stroke="#c98a1e" opacity="0.35"/>
      <text x="345" y="80" fill="#1f2430">请求  ██████████▌</text>
      <text x="345" y="98" fill="#1f2430">应答  ███████▌</text>
      <text x="450" y="135" text-anchor="middle" font-size="9" fill="#c98a1e">请求等应答；应答不等请求撤销</text>
    </g>
    <!-- 全互锁 -->
    <g font-size="10">
      <text x="160" y="160" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">③ 全互锁</text>
      <rect x="60" y="170" width="500" height="60" rx="4" fill="#e3f6ec" stroke="#1f9d63" opacity="0.35"/>
      <text x="75" y="188" fill="#1f2430">请求  ████████████████▌</text>
      <text x="75" y="206" fill="#1f2430">应答  ██████████████▌</text>
      <text x="310" y="248" text-anchor="middle" font-size="9" fill="#1f9d63">请求等应答才撤，应答等请求撤才撤 —— 双向制约，最可靠</text>
    </g>
  </svg>
  <div class="figure-caption">图 6.3.2　异步定时三种互锁方式对比</div>
</div>

<div class="callout warn">
  <span class="callout-title">三种互锁的记忆与陷阱</span>
  <p>记忆口诀："<strong>不互锁-半途丢，半互锁-单向等，全互锁-互相等</strong>"。<br/>① 可靠性排序：全互锁 > 半互锁 > 不互锁。<br/>② 握手数：半互锁"两个握手"（请求-应答），全互锁"四个握手"（请求-应答-请求撤销-应答撤销）。<br/>③ <strong>陷阱</strong>：异步定时并不总是慢于同步——对速度差异大的设备，异步（按需等待）反而更高效；同步定时对速度相近的设备才高效。<strong>"异步定时一定比同步慢"是错误说法。</strong></p>
</div>

<h3 class="sub">四、同步定时 vs 异步定时对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>同步定时</th><th>异步定时</th></tr>
  <tr><td>时钟</td><td>有统一总线时钟</td><td>无统一时钟，靠握手信号</td></tr>
  <tr><td>周期</td><td>固定时钟周期数</td><td>可变（由应答时间决定）</td></tr>
  <tr><td>总线周期长度</td><td>按最慢设备设定（偏长）</td><td>按实际设备速度（自适应）</td></tr>
  <tr><td>控制复杂度</td><td>简单</td><td>较复杂（需握手逻辑）</td></tr>
  <tr><td>适用设备</td><td>速度相近（CPU-Cache/主存）</td><td>速度差异大（I/O 设备）</td></tr>
  <tr><td>可靠性</td><td>高（固定节拍不易出错）</td><td>取决于互锁程度，全互锁最可靠</td></tr>
</table>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>常考：① 同步定时"为什么要迁就最慢设备"（所有设备共用节拍，周期=最慢时间）；② 异步三种互锁的<strong>可靠性排序</strong>与<strong>握手数</strong>；③ 给出时序图判断是哪种互锁（看请求/应答撤销的先后关系）；④ 判断"异步定时效率总低于同步"为错误——对速度差异大的设备异步更优。</p>
</div>
      `,
    },

    /* ============== 6.4 总线标准 ============== */
    {
      id: "sec-standard",
      num: "6.4",
      title: "总线标准",
      kicker: "扩展知识",
      lead: "总线标准让不同厂商的设备能互相连接。ISA、PCI、PCIe、USB、AGP、SCSI 等常见标准的特点与应用是选择题考点。",
      body: `
<h3 class="sub">一、为什么需要总线标准（通俗理解）</h3>
<p>想一想：为什么你的 U 盘插到任何一台电脑上都能用？因为 USB 是一个<strong>公开的总线标准</strong>——接口的物理尺寸、引脚定义、电气特性、通信协议都是公开统一的。任何一个厂商按这个标准造设备，任何一个厂商按这个标准造主机，两者就能直接互连。</p>
<p><strong>总线标准</strong>就是关于总线系统的<strong>统一规定</strong>，包括：物理层（引线数目、形状、尺寸）、电气层（电平、时序）、逻辑层（协议、命令格式）。有了标准，不同厂商的设备才能"即插即用、互相兼容"，这是计算机产业分工协作的基础。</p>

<div class="callout tip">
  <span class="callout-title">标准的意义</span>
  <p>① <strong>互连互操作</strong>：不同厂商设备可直接连接使用；② <strong>降低开发成本</strong>：厂商只需按标准设计；③ <strong>便于扩展升级</strong>：按同一标准可不断加设备。<strong>没有标准，就像每个插座都有自己的形状，每家电器都得配专用插座——荒谬且无法发展。</strong></p>
</div>

<h3 class="sub">二、常见总线标准详解</h3>

<h4 class="sub">1. ISA 总线（工业标准体系结构）</h4>
<p>早期 PC 的标准总线，诞生于 IBM PC/AT 时代。</p>
<ul class="fancy">
  <li>数据宽度：8 位（PC/XT）→ <strong>16 位</strong>（PC/AT，即 ISA）。</li>
  <li>工作频率低（约 8.33MHz），带宽小（16 位 × 8.33MHz ≈ 16.7MB/s）。</li>
  <li>特点：并行传输、无即插即用（需手动设置跳线/中断），已被淘汰。</li>
  <li>意义：确立了 PC 总线的雏形，后续 EISA 是它的 32 位扩展。</li>
</ul>

<h4 class="sub">2. PCI 总线（外设部件互连）</h4>
<p>上世纪 90 年代至 2010 年代 PC 的主流总线，由 Intel 提出。</p>
<ul class="fancy">
  <li>数据宽度：<strong>32 位或 64 位</strong>，支持多个主设备。</li>
  <li>频率：33MHz / 66MHz，带宽可达 133MB/s（32 位 33MHz）~ 528MB/s（64 位 66MHz）。</li>
  <li><strong>支持即插即用（PnP）</strong>：系统自动分配资源（中断号、I/O 地址、DMA 通道），无需手动设置。</li>
  <li>采用<strong>共享并行总线</strong>结构，所有设备共享带宽——这是它的性能瓶颈，后被 PCIe 取代。</li>
</ul>

<h4 class="sub">3. PCI Express（PCIe，高速串行）</h4>
<p>当前的主流高速总线，取代 PCI 的并行结构，改用<strong>串行点对点</strong>。</p>
<ul class="fancy">
  <li><strong>点对点连接</strong>：每个设备与根控制器有独立的专用通道（链路），<strong>设备间不再共享带宽</strong>——这是与 PCI 最本质的区别。</li>
  <li>串行差分信号，每条通道（lane）双向各 1 对差分线；带宽按通道数倍增：×1、×4、×8、×16。</li>
  <li>每通道速率逐代翻倍：PCIe 1.0 每通道 2.5GT/s（约 250MB/s/方向），2.0 翻倍，3.0 再翻倍（每通道约 985MB/s），4.0/5.0 继续翻倍。</li>
  <li>广泛用于显卡（×16）、SSD（NVMe 走 PCIe）、网卡等高速设备。</li>
</ul>

<h4 class="sub">4. USB（通用串行总线）</h4>
<p>连接外设的通用串行总线，是<strong>通信总线（机箱外）</strong>的代表。</p>
<ul class="fancy">
  <li><strong>串行传输</strong>、<strong>热插拔</strong>（带电插拔不会损坏设备）、<strong>即插即用</strong>。</li>
  <li>主从结构：一个 USB 主机（控制器）连接多个设备（集线器可扩展，最多 127 个设备）。</li>
  <li>速率演进：USB 1.0（1.5Mbps）→ 2.0（480Mbps）→ 3.0（5Gbps）→ 3.1/3.2（10/20Gbps）→ USB4（40Gbps）。</li>
  <li>为设备供电（+5V，最大 500mA~3A），应用极广（键盘、鼠标、U 盘、手机、外接硬盘等）。</li>
</ul>

<h4 class="sub">5. AGP（加速图形端口）</h4>
<p>专为<strong>显卡</strong>设计的高速并行端口，连接显卡与主存。</p>
<ul class="fancy">
  <li>32 位并行，频率 66MHz 起步，采用<strong>倍速传输</strong>（AGP 1×/2×/4×/8×，每个时钟周期传 1/2/4/8 次数据）。</li>
  <li>显卡可直接访问主存（DIME 直接内存执行），缓解显存不足。</li>
  <li>已被 PCIe ×16 取代（AGP 是 2.x GB/s 级别，PCIe ×16 是 8~32GB/s 级别）。</li>
</ul>

<h4 class="sub">6. SCSI（小型计算机系统接口）</h4>
<p>用于连接<strong>高速外设</strong>（硬盘、磁带机、扫描仪等）的并行接口。</p>
<ul class="fancy">
  <li>支持<strong>多设备级联</strong>（最多 7/15 个设备）、支持多种设备类型。</li>
  <li>可<strong>并发操作</strong>（总线上的设备可同时进行多任务），智能化程度高。</li>
  <li>常见于服务器和工作站；个人电脑中已被 SATA/NVMe 取代。</li>
</ul>

<table class="cmp">
  <tr><th>标准</th><th>类型</th><th>位置</th><th>宽度/速率</th><th>主要应用</th></tr>
  <tr><td>ISA</td><td>并行</td><td>系统总线</td><td>16 位，~16.7MB/s</td><td>早期 PC 扩展卡（已淘汰）</td></tr>
  <tr><td>PCI</td><td>并行（共享）</td><td>系统总线</td><td>32/64 位，133~528MB/s</td><td>网卡、声卡、显卡（旧）</td></tr>
  <tr><td>PCIe</td><td><strong>串行（点对点）</strong></td><td>系统总线</td><td>每通道 250MB/s~2GB/s+</td><td>显卡、NVMe SSD、高速网卡</td></tr>
  <tr><td>USB</td><td>串行</td><td>通信总线</td><td>1.5Mbps~40Gbps</td><td>外设（键鼠/U盘/手机）</td></tr>
  <tr><td>AGP</td><td>并行（倍速）</td><td>系统总线</td><td>32 位，最高 2.1GB/s</td><td>显卡（已淘汰）</td></tr>
  <tr><td>SCSI</td><td>并行</td><td>通信总线</td><td>多档，最高数百 MB/s</td><td>服务器高速外设</td></tr>
</table>

<h3 class="sub">三、即插即用（Plug and Play, PnP）</h3>
<p><strong>即插即用</strong>指设备接入总线后，系统<strong>自动识别设备、自动分配资源</strong>（I/O 地址、中断号、DMA 通道等），无需用户手动配置即可使用。实现 PnP 需要：</p>
<ul class="fancy">
  <li>设备端：设备必须能向系统报告自己的<strong>标识和资源需求</strong>（即设备识别 ID）。</li>
  <li>系统端：操作系统（如 Windows、Linux）提供资源分配与冲突解决机制。</li>
  <li>总线端：总线标准需支持<strong>设备识别与资源重分配</strong>协议（PCI/PCIe/USB 都支持，老 ISA 不支持）。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">易错辨析</span>
  <p>① <strong>即插即用 ≠ 热插拔</strong>：即插即用指"装上就能用"（开机后装设备、自动配置）；热插拔指"带电状态下直接插拔设备而不损坏"（如 USB 可热插拔，PCI 卡一般不支持热插拔）。两者是不同概念。<br/>② ISA 总线<strong>不支持</strong>即插即用（需手动跳线设置），PCI/PCIe/USB <strong>支持</strong>。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>常考：① PCIe 与 PCI 的本质区别（<strong>串行点对点 vs 并行共享</strong>，PCIe 设备间不共享带宽）；② USB 的特征（串行、热插拔、即插即用、主从结构）；③ AGP 专用于<strong>显卡</strong>；④ SCSI 用于<strong>高速外设级联</strong>；⑤ "即插即用"与"热插拔"的区分。</p>
</div>
      `,
    },

    /* ============== 6.5 总线性能指标与带宽计算 ============== */
    {
      id: "sec-performance",
      num: "6.5",
      title: "总线性能指标与带宽计算",
      kicker: "重点计算",
      lead: "总线带宽是本章最常考的计算题。掌握带宽公式的推导、DDR 倍率、总线周期与频率的换算，并警惕单位陷阱。",
      body: `
<h3 class="sub">一、总线性能指标体系</h3>
<p>衡量总线性能的核心指标有三个，它们的关系是理解一切计算的钥匙：</p>
<table class="cmp">
  <tr><th>指标</th><th>定义</th><th>说明</th></tr>
  <tr><td>总线宽度 W</td><td>数据总线的根数（位）</td><td>决定"每次能并行传多少数据"</td></tr>
  <tr><td>总线频率 f</td><td>总线时钟频率（Hz）</td><td>决定"每秒钟有多少个时钟周期"</td></tr>
  <tr><td>每周期传输次数 k</td><td>每个时钟周期内传输数据的次数</td><td>普通 1，DDR（双沿）2，QDR（四沿）4</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">带宽核心公式（必背）</span>
  <p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:10px 0;">带宽 = 总线宽度 × 每秒传输次数 = W × f × k</p>
  <p>其中"每秒传输次数 = f × k"。结果单位：<strong>bit/s</strong>（宽度单位是"位"）；要换字节/秒（B/s）就<strong>除以 8</strong>。</p>
  <p>若题目给的是<strong>总线周期 T</strong>（而不是频率），则频率 f = 1/T，带宽 = W × (1/T) × k。</p>
</div>

<div class="callout tip">
  <span class="callout-title">为什么带宽 = 宽度 × 次数，而不是"宽度×频率"？</span>
  <p>带宽的物理含义是"单位时间内总线搬走多少数据"。单位时间搬的数据 = <strong>每次搬的位数 × 单位时间搬的次数</strong>。单位时间搬的次数就是"每秒传输次数"（= 频率 × 每周期次数）。记这个推导，DDR 题就不会漏乘 k：<strong>每周期传 2 次，每秒次数就是 2f</strong>。</p>
</div>

<h3 class="sub">二、基础计算例题（逐步推导）</h3>

<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">数据总线 32 位，总线频率 100MHz，每周期传一次。求带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 = f × k = 100×10⁶ × 1 = 10⁸ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = W × 次数 = 32 × 10⁸ = 3.2×10⁹ bit/s。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">换字节：3.2×10⁹ ÷ 8 = 4×10⁸ B/s = <strong>400 MB/s</strong>。</div></div>
  <div class="answer">答案：400 MB/s。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">数据总线 64 位，总线频率 133MHz，每周期传一次。求带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 = 133×10⁶。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = 64 × 133×10⁶ = 8.512×10⁹ bit/s。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">÷8 = 1.064×10⁹ B/s = <strong>1.064 GB/s</strong>（约 1.06 GB/s）。</div></div>
  <div class="answer">答案：约 1.06 GB/s。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">数据总线 16 位，总线频率 200MHz，采用 <strong>DDR 双沿传输（每周期 2 次）</strong>。求带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 = f × k = 200×10⁶ × 2 = 4×10⁸ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = 16 × 4×10⁸ = 6.4×10⁹ bit/s。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">÷8 = 8×10⁸ B/s = <strong>800 MB/s</strong>。若忘了 k=2 会错算成 400MB/s。</div></div>
  <div class="answer">答案：800 MB/s。</div>
</div>

<h3 class="sub">三、综合计算例题</h3>

<div class="solution">
  <div class="step"><div class="step-num">例4</div><div class="step-body">某同步总线采用 64 位数据线，时钟频率 200MHz。每个总线周期占用 4 个时钟周期，且每总线周期传输 8 字节。求总线带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">先求每秒总线周期数：总线周期 = 4 个时钟周期 = 4 × (1/200MHz) = 20ns。每秒总线周期数 = 1/20ns = 5×10⁷ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每总线周期传输 8 字节（注意此处直接给字节数，不必用 64 位换算——64 位=8 字节，吻合）。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">带宽 = 8 B × 5×10⁷ = 4×10⁸ B/s = <strong>400 MB/s</strong>。</div></div>
  <div class="answer">答案：400 MB/s。关键：总线周期占 4 个时钟，先算周期时间再算每秒周期数。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例5</div><div class="step-body">某总线一个总线周期内传送 4 次 32 位数据，总线周期为 40ns。求总线带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒总线周期数 = 1/40ns = 2.5×10⁷ 次/秒。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每个周期传 4 次 × 32 位 = 128 位 = 16 字节。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">带宽 = 16 B × 2.5×10⁷ = 4×10⁸ B/s = <strong>400 MB/s</strong>。</div></div>
  <div class="answer">答案：400 MB/s。（也可按位算：32×4×2.5×10⁷ = 3.2×10⁹ bit/s ÷8 = 400MB/s，结果一致。）</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例6</div><div class="step-body">CPU 主频 1GHz，与主存之间通过 32 位数据总线相连。若每个时钟周期传输一次数据，求每秒最多能传输多少字节（带宽）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">总线频率与 CPU 主频相同 = 1GHz（题意隐含总线时钟与 CPU 同步，若未说明则不能默认，此处题目给出"每时钟周期传一次"即暗示同频）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">带宽 = 32 位 × 10⁹ 次/秒 = 3.2×10¹⁰ bit/s。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">÷8 = 4×10⁹ B/s = <strong>4 GB/s</strong>。</div></div>
  <div class="answer">答案：4 GB/s。（注意审题：只有明确说明总线与 CPU 同频才能用主频；否则总线频率另给。）</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例7</div><div class="step-body">某总线数据线 32 位，总线带宽要求不低于 1GB/s，总线频率为 250MHz。问每个时钟周期至少需要传输多少次数据？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每秒传输次数 × 每次字节数 = 带宽。每次传输 32 位 = 4 字节。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">所需每秒传输次数 = 1GB/s ÷ 4B = 2.5×10⁸ 次/秒。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">每周期次数 k = 每秒次数 ÷ 频率 = 2.5×10⁸ ÷ 250×10⁶ = 1。所以每周期传 1 次即可，刚好满足（等于 1GB/s）。</div></div>
  <div class="answer">答案：每时钟周期至少传 1 次（带宽恰好 1GB/s）。若要求"不低于"则 k≥1 即可。</div>
</div>

<h3 class="sub">四、带宽计算常见陷阱汇总（必看）</h3>
<div class="callout warn">
  <span class="callout-title">四大陷阱</span>
  <p>① <strong>位/字节陷阱</strong>：宽度是"位"，结果要先算 bit/s，再 ÷8 得 B/s。一步到位用"字节 = (宽度÷8) × 每秒次数"。</p>
  <p>② <strong>DDR/倍速陷阱</strong>：题目出现"每时钟周期传 2 次 / 双沿 / 1×/2×/4×"时，每秒传输次数 = 频率 × 倍率，千万别漏乘。</p>
  <p>③ <strong>周期与频率陷阱</strong>：给"总线周期 40ns"要先算频率 = 1/周期，或直接"每秒周期数 = 1/周期"。</p>
  <p>④ <strong>只算数据不算地址</strong>：带宽只统计数据线上的数据量，地址/控制信号不计入。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>408 总线计算题套路：① 直接给宽度+频率求带宽（基础）；② 给总线周期（占多个时钟）求带宽（综合）；③ DDR/多沿传输（倍率陷阱）；④ 反推（给带宽求频率/宽度/次数）。<strong>做题步骤固定：先定"每秒传输次数"，再乘"每次传输位数（字节数）"</strong>，稳拿分。</p>
</div>
      `,
    },

    /* ============== 6.6 串行总线与并行总线 ============== */
    {
      id: "sec-serial-parallel",
      num: "6.6",
      title: "串行总线与并行总线",
      kicker: "扩展知识",
      lead: "为什么现代高速总线（PCIe、USB）都转向串行？并行总线在高频率下的信号同步与串扰问题，正是串行总线胜出的原因。",
      body: `
<h3 class="sub">一、并行总线的原理与问题</h3>
<p><strong>并行总线</strong>：用多根线<strong>同时</strong>传输多位数据（如 32 根线同时传 32 位）。看起来"一次传多位、效率高"，但实际存在两个致命问题：</p>
<ul class="fancy">
  <li><strong>信号同步困难</strong>：多根线并行传输，要求<strong>所有线到达接收端的时间一致</strong>（布线长度相等、传播时延相同）。频率越高，一位数据的持续时间越短，各线到达时间的微小差异（<strong>偏斜 skew</strong>）就越致命——高频率下根本没法保证"同拍到达"，数据就乱了。</li>
  <li><strong>线间串扰</strong>：并行线之间距离近，一根线上的信号变化会<strong>感应到相邻线上</strong>（电磁耦合）。线越多、频率越高，串扰越严重，信号质量越差。</li>
</ul>
<p>所以并行总线的频率<strong>难以提高</strong>（PCI 停在 33/66MHz 就是这个原因）。要提高带宽只能加宽（64 位、128 位），但加宽又加剧同步与串扰问题——<strong>进入死胡同</strong>。</p>

<div class="callout tip">
  <span class="callout-title">生活类比：并行像"多人抬长木板"</span>
  <p>并行传输就像很多人并排抬一根长木板过窄门：<strong>人越多（线越多），越难保证所有人步调一致（同步困难）</strong>，而且人挤人互相绊脚（串扰）。走得越快（频率越高）越容易乱。所以要么慢点走，要么干脆换方式。</p>
</div>

<h3 class="sub">二、串行总线的优势</h3>
<p><strong>串行总线</strong>：用<strong>一对</strong>差分线（或少数几对）逐位传输数据。一次只传 1 位，看似"慢"，实则不然：</p>
<ul class="fancy">
  <li><strong>没有多线同步问题</strong>：只有一对线，接收端只需对齐这一对信号，<strong>频率可以提得很高</strong>（GHz 级）。一次传 1 位 × 超高频率 = 总带宽反而更大。</li>
  <li><strong>抗串扰强</strong>：线少、用<strong>差分信号</strong>（一对线互为反相信号，接收端相减取差），对外界干扰有很好的抑制能力。</li>
  <li><strong>布线简单</strong>：线数少，引脚少，板卡更小、更省电、成本更低。</li>
  <li><strong>点对点</strong>：串行总线多为点对点（如 PCIe 每设备独立链路），不共享带宽，扩展性好。</li>
</ul>
<p>一句话：<strong>并行是"低频率×多线"，串行是"高频率×少线"</strong>——在高频时代，串行以频率优势反超并行。</p>

<div class="figure">
  <svg viewBox="0 0 620 240" width="620" height="240" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">并行 vs 串行传输对比</text>
    <!-- 并行 -->
    <g font-size="10">
      <text x="155" y="55" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">并行总线（低频率×多线）</text>
      <g stroke="#d04444" stroke-width="2">
        <line x1="80" y1="70" x2="240" y2="70"/><line x1="80" y1="85" x2="240" y2="85"/>
        <line x1="80" y1="100" x2="240" y2="100"/><line x1="80" y1="115" x2="240" y2="115"/>
        <line x1="80" y1="130" x2="240" y2="130"/><line x1="80" y1="145" x2="240" y2="145"/>
      </g>
      <text x="160" y="165" text-anchor="middle" font-size="9" fill="#8b93a7">8 根线同时传 8 位，但频率上不去（同步难、串扰）</text>
      <text x="160" y="182" text-anchor="middle" font-size="9" fill="#8b93a7">例：PCI 33/66MHz 并行，133~528MB/s</text>
    </g>
    <!-- 串行 -->
    <g font-size="10">
      <text x="465" y="55" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">串行总线（高频率×少线）</text>
      <line x1="370" y1="95" x2="560" y2="95" stroke="#1f9d63" stroke-width="3"/>
      <line x1="370" y1="118" x2="560" y2="118" stroke="#1f9d63" stroke-width="3" stroke-dasharray="4 4"/>
      <text x="465" y="85" text-anchor="middle" font-size="9" fill="#1f9d63">差分对（一根传数据，一根反相）</text>
      <text x="465" y="145" text-anchor="middle" font-size="9" fill="#8b93a7">一对线逐位传，但频率可达 GHz 级</text>
      <text x="465" y="162" text-anchor="middle" font-size="9" fill="#8b93a7">例：PCIe 点对点，每通道 250MB/s~2GB/s+</text>
    </g>
    <text x="310" y="205" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">串行频率高 → 带宽反而更大；且布线少、抗干扰强</text>
    <text x="310" y="228" text-anchor="middle" font-size="10" fill="#8b93a7">这就是 PCIe 取代 PCI、USB 取代并口的原因</text>
  </svg>
  <div class="figure-caption">图 6.6.1　并行总线与串行总线对比</div>
</div>

<h3 class="sub">三、为什么现代高速总线趋向串行</h3>
<ol class="fancy">
  <li><strong>频率极限</strong>：并行总线频率受同步/串扰限制难以突破百 MHz 级；串行一对线可轻松到 GHz 级，总带宽反超。</li>
  <li><strong>点对点不共享</strong>：PCIe 每个设备独立链路，带宽独享；PCI 共享带宽，一个慢设备拖累全体。</li>
  <li><strong>可扩展性</strong>：串行通过"加通道"线性扩展带宽（PCIe ×1→×16），并行加宽会遇到物理极限。</li>
  <li><strong>成本与功耗</strong>：串行线少、引脚少、板卡小、省电。</li>
</ol>
<p><strong>实例演进</strong>：PCI → PCIe（系统总线）；ATA/并口 → USB、SATA、NVMe（存储与外设总线）；并口打印机 → USB。这些都印证了"高速时代走向串行"的趋势。</p>

<table class="cmp">
  <tr><th>比较项</th><th>并行总线</th><th>串行总线</th></tr>
  <tr><td>传输方式</td><td>多根线同时传多位</td><td>一对线逐位传</td></tr>
  <tr><td>频率</td><td>低（受同步/串扰限制）</td><td>高（可达 GHz 级）</td></tr>
  <tr><td>线数/引脚</td><td>多</td><td>少</td></tr>
  <tr><td>抗干扰</td><td>差（线间串扰）</td><td>好（差分信号）</td></tr>
  <tr><td>带宽扩展</td><td>加宽（受物理限制）</td><td>加通道（线性扩展）</td></tr>
  <tr><td>代表</td><td>ISA、PCI、AGP、SCSI</td><td>PCIe、USB、SATA、NVMe</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错辨析</span>
  <p>① <strong>"并行一定比串行快"——错误</strong>：并行只是"单次传得多"，串行靠高频率在单位时间内传的总数据量反而更多。<br/>② <strong>"串行是新技术、并行已淘汰"——不准确</strong>：并行在低频短距离场景（如芯片内部总线、早期设备）仍有优势；只是<strong>高速板级/外部总线</strong>全面转向串行。<br/>③ 注意：串行总线的"带宽"按每通道计算（如 PCIe ×16 = 16 通道并行工作），不要误以为串行总线只有 1 位带宽。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>常考：① 并行总线高频率下的两大问题（<strong>信号同步/偏斜、线间串扰</strong>）；② 串行总线的优势（<strong>频率高、抗干扰、线少、点对点</strong>）；③ "PCIe 取代 PCI 的原因"；④ 判断"串行总线带宽一定小于并行"为错误。<strong>记住结论：高速时代串行胜出，靠的是频率优势。</strong></p>
</div>

<div class="callout key">
  <span class="callout-title">第六章总结（必读）</span>
  <p>本章脉络：<strong>总线是什么（共享分时）→ 系统总线三线（地址单向/数据双向/控制双向）→ 结构（单/双/三总线）→ 性能（带宽=宽度×每秒次数）→ 仲裁（链式/计数/独立请求）→ 定时（同步/异步三互锁）→ 标准（ISA/PCI/PCIe/USB）→ 发展趋势（串行取代并行）</strong>。<br/>必背公式：<strong>带宽 = 总线宽度 × 频率 × 每周期次数</strong>；必背对比：三种仲裁的连线数（3 / ⌈log₂n⌉+2 / 2n+1）；必背结论：地址总线单向、全互锁最可靠、串行靠频率胜出。</p>
</div>
      `,
    },

  ],
}, { quiz: {
  questions: [
    /* ---- 6.1 总线概述 ---- */
    {
      type: "choice", sec: "sec-overview",
      q: "总线的两个基本特点是？",
      options: [
        "共享与分时",
        "串行与并行",
        "单向与双向",
        "同步与异步"
      ],
      answer: 0,
      explain: "总线是连接各部件的一组公共传输线，其基本特点是共享（多部件共用）和分时（任一时刻只允许一个部件发送信息，但可多个部件同时接收）。串行/并行是传输方式，单向/双向是总线方向，同步/异步是定时方式。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "按层次分类，连接 CPU 内部各部件（寄存器、ALU、控制器）的总线是？",
      options: ["系统总线", "内部总线", "通信总线", "数据总线"],
      answer: 1,
      explain: "内部总线位于 CPU 内部，连接寄存器、ALU、控制器等；系统总线连接 CPU、主存、I/O 接口；通信总线连接计算机系统之间或计算机与外部设备。数据总线是按传输信息分类的系统总线之一。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "某系统地址总线为 20 位，按字节编址，则 CPU 可直接寻址的存储空间为？",
      options: ["64KB", "1MB", "2MB", "4GB"],
      answer: 1,
      explain: "地址总线 n 位可寻址 2ⁿ 个存储单元，按字节编址即 2ⁿ 字节。2²⁰ = 1MB。地址总线位数决定寻址空间，与数据总线位数无关。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "关于系统总线的三类总线，下列说法正确的是？",
      options: [
        "地址总线是双向的，数据总线是单向的",
        "数据总线是双向的，其位数决定一次并行传输的数据量",
        "控制总线是单向的，只能由 CPU 发出控制信号",
        "地址总线的位数决定一次传输的数据量"
      ],
      answer: 1,
      explain: "地址总线单向（CPU 输出），位数决定可寻址空间；数据总线双向，位数决定一次并行传输的数据量（常与字长相关）；控制总线双向（各类控制/状态信号方向不同）。故 B 对。"
    },
    {
      type: "tf", sec: "sec-overview",
      q: "控制总线的位数决定了一次能并行传输多少个控制信号。",
      answer: 1,
      explain: "错误。控制总线上一根线传输一个控制/状态信号，各信号含义不同、方向不同，没有统一的位数概念。决定传输位数的概念只适用于数据总线（数据线根数）。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "单总线结构最主要的缺点是？",
      options: [
        "结构复杂、成本高",
        "总线成为瓶颈，所有部件传输串行，速度慢",
        "无法连接 I/O 设备",
        "不支持 DMA 方式"
      ],
      answer: 1,
      explain: "单总线结构把所有部件挂在一条总线上，结构简单、成本低，但任一时刻只能有一对部件通过总线传输，总线成为系统瓶颈，整体速度慢。DMA 在单总线结构下仍可实现，只是需要仲裁。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "三总线结构中的第三条总线（除主存总线、I/O 总线外）是？",
      options: ["地址总线", "DMA 总线", "数据总线", "控制总线"],
      answer: 1,
      explain: "三总线结构 = 主存总线 + I/O 总线 + DMA 总线。DMA 总线用于高速外设与主存之间直接交换数据，不经过 CPU，从而提高系统效率。"
    },

    /* ---- 6.2 总线仲裁 ---- */
    {
      type: "choice", sec: "sec-arbitration",
      q: "链式查询方式中，总线控制器与各设备之间只需要几条线？",
      options: ["2 条", "3 条", "n+1 条", "2n+1 条"],
      answer: 1,
      explain: "链式查询只需 3 条线：BR（总线请求）、BS（总线忙）、BG（总线授权）。其中 BG 授权信号串行穿过各设备（菊花链），BR 和 BS 各设备并联。连线最少是它的突出优点。"
    },
    {
      type: "choice", sec: "sec-arbitration",
      q: "链式查询仲裁中，设备的优先级取决于？",
      options: [
        "设备的速度",
        "设备离总线控制器的距离（近者优先）",
        "设备申请总线的先后顺序",
        "设备编号的大小"
      ],
      answer: 1,
      explain: "链式查询中 BG 授权信号从控制器开始依次穿过设备，离控制器最近的设备优先截获授权，故优先级固定且离控制器越近越高。这也导致远离控制器的设备可能长期得不到总线。"
    },
    {
      type: "choice", sec: "sec-arbitration",
      q: "链式查询方式的一个明显缺点是？",
      options: [
        "连线太多，成本高",
        "优先级固定，且对电路故障敏感（BG 链上一处故障使后面设备失效）",
        "响应速度最慢且无法修改优先级",
        "设备地址线太多"
      ],
      answer: 1,
      explain: "链式查询连线最少（3 条），但 BG 授权信号串联，链上某设备故障会导致其后所有设备无法获得授权；同时优先级固定不可改。响应慢是它的另一缺点，但“连线太多”错误（它连线最少）。"
    },
    {
      type: "choice", sec: "sec-arbitration",
      q: "计数器定时查询方式中，各设备的优先级如何？",
      options: [
        "固定不变，离控制器近者高",
        "可编程（通过设置计数初值，如固定优先级或循环优先级）",
        "由设备自己决定",
        "随机分配"
      ],
      answer: 1,
      explain: "计数器定时查询通过设备地址线把计数值发给各设备，计数初值可编程：设 0 则设备 0 优先级最高（固定优先级），设上次终止值则循环计数（各设备机会均等）。故优先级灵活可编程。"
    },
    {
      type: "choice", sec: "sec-arbitration",
      q: "独立请求方式中，n 个设备需要的连线数为？响应速度如何？",
      options: [
        "2n+1 条，响应最快",
        "n 条，响应最慢",
        "3 条，响应最快",
        "n+1 条，响应最慢"
      ],
      answer: 0,
      explain: "独立请求方式中每个设备有独立请求线 BRᵢ 和授权线 BGᵢ，再加一条公共忙线 BS，共 2n+1 条。控制器内排队器直接选择最优先设备并单独授权，无需串行传递，响应最快，但连线最多、成本最高。"
    },
    {
      type: "tf", sec: "sec-arbitration",
      q: "分布式仲裁没有集中的总线控制器，各主设备通过竞争（如比较优先权代码）自行决定总线使用权。",
      answer: 0,
      explain: "正确。分布式仲裁中每个设备把优先权代码放到共享仲裁线上互相比较，获胜者获得总线，无需集中控制器。典型例子是以太网的 CSMA/CD（先听后发、冲突检测）。"
    },

    /* ---- 6.3 总线操作和定时 ---- */
    {
      type: "choice", sec: "sec-timing",
      q: "一次总线传输的四个阶段，正确的顺序是？",
      options: [
        "寻址 → 申请分配 → 数据传输 → 结束",
        "申请分配 → 寻址 → 数据传输 → 结束（释放）",
        "数据传输 → 寻址 → 申请分配 → 结束",
        "申请分配 → 数据传输 → 寻址 → 结束"
      ],
      answer: 1,
      explain: "四阶段：①申请分配（仲裁获得总线）→ ②寻址（发地址和命令）→ ③数据传输 → ④结束（释放总线）。口诀“申请—寻址—传数—释放”。"
    },
    {
      type: "choice", sec: "sec-timing",
      q: "同步定时方式的总线周期必须按什么设定？",
      options: [
        "最快设备的速度",
        "最慢设备的速度（存取时间最长的设备）",
        "总线控制器的速度",
        "CPU 的速度"
      ],
      answer: 1,
      explain: "同步定时用统一时钟，所有设备必须在固定的时钟节拍内完成动作，因此总线周期必须迁就最慢的设备，否则慢设备来不及完成传输。这使快的设备也变慢，是同步定时的主要缺点。"
    },
    {
      type: "choice", sec: "sec-timing",
      q: "异步定时（应答式）适用于什么场合？",
      options: [
        "速度相近的设备之间",
        "速度差异较大的设备之间",
        "只有 CPU 和主存之间",
        "任何场合都不适用"
      ],
      answer: 1,
      explain: "异步定时无统一时钟，靠请求—应答握手协调，传输时间随实际设备速度变化，快慢设备都能充分发挥，因此适用于速度差异大的设备（如 CPU 与慢速外设）。速度相近设备间常用同步定时。"
    },
    {
      type: "choice", sec: "sec-timing",
      q: "异步定时的三种互锁方式中，可靠性最高、速度最慢的是？",
      options: ["不互锁", "半互锁", "全互锁", "三者一样"],
      answer: 2,
      explain: "全互锁中请求信号保持到收到应答、应答信号保持到收到请求撤销，双方完全互锁，不会丢失握手信息，可靠性最高，但等待时间最长、速度最慢。不互锁最简单但可能丢信号。"
    },
    {
      type: "tf", sec: "sec-timing",
      q: "半互锁方式中，请求信号保持到收到应答才撤销，但应答信号固定脉宽、发出后自动撤销。",
      answer: 0,
      explain: "正确。半互锁即“请求与应答部分互锁”：请求信号等待应答（请求看到应答才撤销），应答信号不等待请求（固定脉宽自动撤销）。全互锁则两者互相等待，完全互锁。"
    },

    /* ---- 6.4 总线标准 ---- */
    {
      type: "choice", sec: "sec-standard",
      q: "下列总线标准中，属于串行总线的是？",
      options: ["PCI", "AGP", "PCI Express (PCIe)", "SCSI"],
      answer: 2,
      explain: "PCIe 是串行点对点总线（差分信号、按 Lane 扩展），取代了并行的 PCI 和 AGP。PCI、AGP、SCSI、ISA 都是并行总线。USB、SATA、PCIe 是常见的串行总线。"
    },
    {
      type: "choice", sec: "sec-standard",
      q: "关于 PCI Express（PCIe），下列说法正确的是？",
      options: [
        "是共享式并行总线，多个设备共用带宽",
        "是点对点串行总线，按 Lane（通道）扩展，每条链路独享带宽",
        "主要用于连接硬盘的并行接口",
        "只能连接显卡，不能连接其他设备"
      ],
      answer: 1,
      explain: "PCIe 采用点对点串行互连，通过交换器连接各设备，每条链路独享带宽、全双工，可按 ×1/×4/×8/×16 扩展 Lane 数。它不共享带宽，也不限于显卡（SSD、网卡等都可连接）。"
    },
    {
      type: "tf", sec: "sec-standard",
      q: "USB 总线支持热插拔，采用主从结构。",
      answer: 0,
      explain: "正确。USB（通用串行总线）是串行总线，采用主从（host-device）结构，主机控制器管理所有传输，支持热插拔，USB2.0 速率 480Mbps、USB3.x 达 5/10Gbps。"
    },
    {
      type: "choice", sec: "sec-standard",
      q: "早期 PC 使用的、速度较慢且已被淘汰的并行总线标准是？",
      options: ["ISA", "PCIe", "USB", "SATA"],
      answer: 0,
      explain: "ISA（工业标准结构）是早期 PC 的 8/16 位并行总线，速度慢，已被淘汰。PCIe 是串行现代总线，USB/SATA 是串行外设总线，均非早期并行标准。"
    },

    /* ---- 6.5 性能指标与带宽 ---- */
    {
      type: "choice", sec: "sec-performance",
      q: "某总线数据线 32 位，时钟频率 100MHz，每个时钟周期传输一次数据。总线带宽为？",
      options: ["320MB/s", "400MB/s", "800MB/s", "3.2GB/s"],
      answer: 1,
      explain: "带宽 = 宽度 × 频率 ÷ 8 = 32 × 100×10⁶ ÷ 8 = 4×10⁸ B/s = 400MB/s。注意除以 8 把 bit 换算成字节。"
    },
    {
      type: "choice", sec: "sec-performance",
      q: "某总线宽度 64 位，频率 200MHz，采用 DDR 技术每个时钟周期传输 2 次数据。总线带宽为？",
      options: ["1.6GB/s", "3.2GB/s", "6.4GB/s", "12.8GB/s"],
      answer: 1,
      explain: "每秒有效传输次数 = 200×10⁶ × 2 = 4×10⁸；带宽 = 64 × 4×10⁸ ÷ 8 = 3.2×10⁹ B/s = 3.2GB/s。DDR 每周期传 2 次，必须乘 2，否则漏算得 1.6GB/s。"
    },
    {
      type: "tf", sec: "sec-performance",
      q: "总线带宽的单位为字节每秒时，带宽 = 总线宽度（位）× 总线频率 ÷ 8。",
      answer: 0,
      explain: "正确。宽度×频率得到 bit/s，除以 8 得到 B/s。若每个时钟周期传输多次（如 DDR 每周期 2 次），还需乘以每周期传输次数。"
    },
    {
      type: "choice", sec: "sec-performance",
      q: "若某总线一个总线周期为 100ns，每个周期传输 4 字节数据，则带宽为？",
      options: ["4MB/s", "10MB/s", "40MB/s", "400MB/s"],
      answer: 2,
      explain: "带宽 = 每周期字节数 ÷ 周期时间 = 4B ÷ 100ns = 4 ÷ (100×10⁻⁹) = 4×10⁷ B/s = 40MB/s。此类题核心是“单位时间传多少字节”。"
    },

    /* ---- 6.6 串行 vs 并行 ---- */
    {
      type: "choice", sec: "sec-serial-parallel",
      q: "并行总线频率难以大幅提高的根本原因是？",
      options: [
        "并行总线带宽公式中位数太多",
        "高速下各线间传播延迟差异（skew）与串扰（crosstalk）严重，同步困难",
        "并行总线只能单向传输",
        "并行总线的设备数太少"
      ],
      answer: 1,
      explain: "并行总线靠多根线同时传输，频率提高后线间串扰和信号到达时间差异（skew）急剧增大，难以保证所有线同步，因此频率受限。这正是串行总线（差分信号、少线高频）取代并行总线的根本原因。"
    },
    {
      type: "choice", sec: "sec-serial-parallel",
      q: "串行总线实现高带宽的主要途径是？",
      options: [
        "加宽数据线位数",
        "提高工作频率（差分信号）并增加通道（Lane）数",
        "增大总线宽度和电压",
        "减少传输距离"
      ],
      answer: 1,
      explain: "串行总线以“少线数 × 高频率”取胜：差分信号抗干扰使其可工作在极高频率，同时用多通道（如 PCIe ×16）并行扩展总带宽。加宽位数是并行总线的思路。"
    },
    {
      type: "tf", sec: "sec-serial-parallel",
      q: "串行总线通常采用点对点连接，每条链路独享带宽；并行总线多为共享式，多个设备争用同一总线。",
      answer: 0,
      explain: "正确。串行总线（如 PCIe、SATA）采用点对点连接，链路带宽独立；并行总线（如 PCI、ISA）多为共享总线，需要仲裁来分配使用权。"
    },

    /* ---- 综合 ---- */
    {
      type: "choice", sec: "sec-arbitration",
      q: "三个主设备同时请求总线，采用独立请求方式仲裁，获得总线的设备由谁决定？",
      options: [
        "各设备按菊花链顺序自行截获",
        "总线控制器内的排队器按优先权算法选择并单独授权",
        "设备自己发出授权信号",
        "按请求时间先后自动排队"
      ],
      answer: 1,
      explain: "独立请求方式中，所有请求线 BRᵢ 都直接接到总线控制器，控制器内的排队器（优先权编码/比较电路）根据预设优先权算法选中最优先设备，并只向该设备发出授权 BGᵢ。响应最快且优先级可编程。"
    },
    {
      type: "tf", sec: "sec-timing",
      q: "同步定时方式控制简单、可靠性高，但必须以最慢设备的速度为准；异步定时方式以握手方式传输，快慢设备都能发挥各自速度。",
      answer: 0,
      explain: "正确。这是同步与异步定时的核心区别：同步有统一时钟、按最慢设备定周期，简单可靠但效率受限；异步靠请求—应答握手，传输时间随设备实际速度变化，适用于速度差异大的设备。"
    },
  ],
}.questions }, { hotspots: [
  { title:'总线仲裁', desc:'链式查询/计数器定时查询/独立请求方式的原理与优先级', lvl:'h' },
  { title:'总线带宽计算', desc:'带宽=总线宽度×总线频率，复用时需考虑复用系数', lvl:'h' },
  { title:'总线定时方式', desc:'同步定时(统一时钟)vs异步定时(握手应答)的优缺点', lvl:'m' },
  { title:'总线分类', desc:'数据总线/地址总线/控制总线，单向vs双向', lvl:'m' },
  { title:'总线复用', desc:'地址/数据线复用需额外周期，影响带宽', lvl:'m' },
  { title:'总线标准', desc:'ISA/PCI/PCI-Express/USB等标准的特点', lvl:'l' },
  { title:'串行vs并行总线', desc:'串行高频抗干扰、并行同步困难', lvl:'l' },
  { title:'总线事务', desc:'请求→仲裁→寻址→数据传输→释放的完整过程', lvl:'l' },
] });
