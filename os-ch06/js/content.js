/* =========================================================
   第六章 I/O管理 · 知识讲解内容数据（完善版）
   ========================================================= */

const CHAPTER_DATA = {
  meta: { title: "第六章 I/O管理", subtitle: "操作系统 · 408 考研精讲" },

  sections: [
    {
      id: "sec-io-basic",
      num: "6.1",
      title: "I/O管理的基本概念",
      kicker: "基础概念",
      lead: "I/O设备分类、I/O控制方式、设备控制器和I/O软件层次结构。",
      body: `
<h3 class="sub">一、I/O设备分类</h3>
<ul class="fancy">
  <li><strong>块设备</strong>：以数据块为单位传输，可随机访问。如磁盘。</li>
  <li><strong>字符设备</strong>：以字节为单位传输，不可寻址。如键盘、鼠标。</li>
  <li><strong>网络设备</strong>：以数据包为单位传输。如网卡。</li>
</ul>
<h3 class="sub">二、I/O控制方式（回顾计组第七章）</h3>
<table class="cmp">
  <tr><th>方式</th><th>CPU参与</th><th>传输单位</th><th>适用设备</th></tr>
  <tr><td>程序查询</td><td>全程参与（轮询）</td><td>字</td><td>低速</td></tr>
  <tr><td>程序中断</td><td>中断时介入</td><td>字</td><td>中速</td></tr>
  <tr><td>DMA</td><td>开始和结束时介入</td><td>块</td><td>高速</td></tr>
  <tr><td>通道</td><td>仅启动和完成时介入</td><td>块/多块</td><td>高速批量</td></tr>
</table>
<h3 class="sub">三、I/O软件层次结构</h3>
<p>从高到低：</p>
<ol class="fancy">
  <li><strong>用户层I/O软件</strong>：提供库函数（如printf），发出I/O系统调用。</li>
  <li><strong>设备独立性软件</strong>：提供统一接口，屏蔽设备差异。实现设备名映射、缓冲管理、错误处理。</li>
  <li><strong>设备驱动程序</strong>：具体控制设备，每类设备一个驱动。是最接近硬件的软件。</li>
  <li><strong>中断处理程序</strong>：处理I/O完成中断。</li>
  <li><strong>硬件</strong>：设备控制器和设备本身。</li>
</ol>
<div class="callout key">
  <span class="callout-title">设备独立性</span>
  <p>设备独立性（设备无关性）是指用户程序使用逻辑设备名（如LPT1）而非物理设备名，OS负责映射到实际设备。好处：程序与设备无关，换设备不需改程序。</p>
</div>
      `,
    },
    {
      id: "sec-io-channel",
      num: "6.2",
      title: "通道、SPOOLing与设备分配",
      kicker: "核心机制",
      lead: "SPOOLing技术把独占设备改造为共享设备，是408高频考点。",
      body: `
<h3 class="sub">一、I/O通道</h3>
<p><strong>通道</strong>是专用的I/O处理器，能执行通道程序，独立完成I/O操作。CPU只需启动通道，通道完成后中断通知CPU。</p>
<table class="cmp">
  <tr><th>通道类型</th><th>连接设备</th><th>工作方式</th></tr>
  <tr><td>字节多路通道</td><td>多台低速设备</td><td>分时交替传输字节</td></tr>
  <tr><td>数组多路通道</td><td>多台高速设备</td><td>分时传输数据块</td></tr>
  <tr><td>选择通道</td><td>一台高速设备</td><td>独占式，一次服务一台</td></tr>
</table>
<h3 class="sub">二、SPOOLing技术（重点）</h3>
<p><strong>SPOOLing（假脱机技术）</strong>用软件模拟脱机I/O，把<strong>独占设备改造为共享设备</strong>。</p>
<div class="callout key">
  <span class="callout-title">SPOOLing的组成</span>
  <p>① <strong>输入井/输出井</strong>：在磁盘上模拟脱机I/O的磁盘，存放待处理的输入/输出数据。<br/>
  ② <strong>输入缓冲区/输出缓冲区</strong>：在内存中，暂存输入井↔内存的数据。<br/>
  ③ <strong>输入进程/输出进程</strong>：模拟脱机I/O的外围控制机。</p>
</div>
<div class="callout warn">
  <span class="callout-title">SPOOLing把独占变共享（高频考点）</span>
  <p>打印机本是独占设备（一次只能一个用户用），通过SPOOLing：各用户的打印请求先存入输出井（磁盘），输出进程依次从输出井取数据送打印机。多个用户"同时"提交打印——<strong>独占设备变成了共享设备</strong>。</p>
</div>
<h3 class="sub">三、设备分配</h3>
<p>设备分配的数据结构：</p>
<ul class="fancy">
  <li><strong>SDT系统设备表</strong>：记录系统中所有设备。</li>
  <li><strong>DCT设备控制表</strong>：每个设备一个，记录设备状态和COCT指针。</li>
  <li><strong>COCT控制器控制表</strong>：每个控制器一个，记录CHCT指针。</li>
  <li><strong>CHCT通道控制表</strong>：每个通道一个。</li>
</ul>
<p>分配过程：分配设备→分配控制器→分配通道。必须三者都分配成功才能进行I/O。</p>
      `,
    },
    {
      id: "sec-buffer",
      num: "6.3",
      title: "缓冲区管理",
      kicker: "重点计算",
      lead: "缓冲区的目的是缓和CPU与I/O设备速度不匹配。单缓冲和双缓冲的时间计算是408计算题。",
      body: `
<h3 class="sub">一、为什么需要缓冲</h3>
<ul class="fancy">
  <li>缓和CPU与I/O设备速度不匹配的矛盾。</li>
  <li>减少对CPU的中断频率（一次传一块而非一字）。</li>
  <li>提高CPU与I/O的并行性。</li>
</ul>
<h3 class="sub">二、单缓冲</h3>
<p>一块缓冲区。设备把数据输入缓冲区的同时，CPU从缓冲区取上一块数据处理。处理和传输交替进行。</p>
<div class="callout key">
  <span class="callout-title">单缓冲时间公式（必记）</span>
  <p>设设备输入一块的时间T，CPU处理一块的时间C，缓冲区到工作区的时间M。<br/>
  每处理一块的平均时间 = <strong>max(T, C) + M</strong><br/>
  解释：T和C可以并行（输入下一块时处理当前块），取较大者加上数据从缓冲区搬到工作区的时间M。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">T=100μs，C=50μs，M=5μs。处理10块数据需多少时间？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">每块时间 = max(100,50)+5 = 105μs。但第一块需T+M+C=155μs（先输入再搬再处理），之后每块105μs。<br/>总时间 = 155 + 9×105 = 155+945 = <strong>1100μs</strong>。<br/>（简化公式：n块总时间 = (n-1)×max(T,C) + T + M + C）</div></div>
  <div class="answer">10块处理需1100μs。</div>
</div>
<h3 class="sub">三、双缓冲</h3>
<p>两块缓冲区。设备向缓冲区1输入的同时，CPU从缓冲区2处理上一块。真正实现输入和处理的并行。</p>
<div class="callout key">
  <span class="callout-title">双缓冲时间公式</span>
  <p>每块平均时间 = <strong>max(T, C+M)</strong><br/>
  当T > C+M时（I/O慢），瓶颈是I/O，每块T。<br/>
  当T < C+M时（处理慢），瓶颈是处理，每块C+M。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">T=80μs，C=50μs，M=5μs。双缓冲处理10块需多少时间？</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">每块时间 = max(80, 50+5) = max(80,55) = 80μs。<br/>总时间 = (10-1)×80 + 80 + 5 + 50 = 720+135 = <strong>855μs</strong>。<br/>对比单缓冲1100μs，双缓冲快很多。</div></div>
  <div class="answer">双缓冲10块需855μs（比单缓冲1100μs快）。</div>
</div>
<h3 class="sub">四、循环缓冲与缓冲池</h3>
<p><strong>循环缓冲</strong>：多个缓冲区组成循环队列。<strong>缓冲池</strong>：多个缓冲区公用，有输入队列和输出队列。</p>
      `,
    },
    {
      id: "sec-disk",
      num: "6.4",
      title: "磁盘存储器与磁盘调度算法",
      kicker: "核心重点",
      lead: "磁盘调度算法是408必考计算大题。掌握五种算法的寻道距离计算至关重要。",
      body: `
<h3 class="sub">一、磁盘物理结构</h3>
<p>磁盘由多个<strong>盘面</strong>组成，每个盘面有多个同心圆<strong>磁道</strong>，每个磁道分为若干<strong>扇区</strong>。不同盘面的同一磁道构成<strong>柱面</strong>。</p>
<h3 class="sub">二、磁盘访问时间</h3>
<p style="text-align:center;font-size:16px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">访问时间 = 寻道时间 + 旋转延迟时间 + 传输时间</p>
<ul class="fancy">
  <li><strong>寻道时间</strong>：磁头移动到目标磁道的时间（由调度算法决定，这是可优化的部分）。</li>
  <li><strong>旋转延迟</strong>：盘片旋转使目标扇区转到磁头下的时间（通常取旋转一周的一半）。</li>
  <li><strong>传输时间</strong>：读/写数据的时间（由转速和数据量决定）。</li>
</ul>
<div class="callout key">
  <span class="callout-title">磁盘调度优化的是寻道时间</span>
  <p>五种磁盘调度算法都是优化<strong>寻道时间</strong>——让磁头移动距离最短。旋转延迟和传输时间由硬件决定，算法无法优化。</p>
</div>
<h3 class="sub">三、五种磁盘调度算法</h3>
<h4 class="sub">1. FCFS先来先服务</h4>
<p>按请求到达顺序服务。简单但寻道距离可能很大（来回跑）。</p>
<h4 class="sub">2. SSTF最短寻道优先</h4>
<p>选择离当前磁头最近的请求。优点：平均寻道时间短。缺点：可能<strong>饥饿</strong>（远处的请求总被近处的新请求抢先）。</p>
<h4 class="sub">3. SCAN扫描（电梯算法）</h4>
<p>磁头在当前方向上一直移动到<strong>最远端</strong>，再反向。像电梯——一个方向走到底再回。优点：不会饥饿。缺点：刚反向后近端请求要等很久。</p>
<h4 class="sub">4. C-SCAN循环扫描</h4>
<p>只在一个方向上服务，到端点后<strong>直接跳回起点</strong>（返回途中不服务）。优点：各请求等待时间更均匀。</p>
<h4 class="sub">5. LOOK / C-LOOK</h4>
<p>SCAN/C-SCAN的改进：不走到物理端点，到<strong>最远请求</strong>就返回。减少不必要的空移动。</p>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">磁头在100号磁道，请求序列：55,58,39,18,90,160,150,38,184。磁道范围0~199。求FCFS、SSTF、SCAN（向大方向）的寻道距离。</div></div>
  <div class="step"><div class="step-num">FCFS</div><div class="step-body">按顺序：100→55(45)→58(3)→39(19)→18(21)→90(72)→160(70)→150(10)→38(112)→184(146)。总距离=45+3+19+21+72+70+10+112+146=<strong>498</strong>。</div></div>
  <div class="step"><div class="step-num">SSTF</div><div class="step-body">每次选最近的：100→90(10)→58(32)→55(3)→39(16)→38(1)→18(20)→150(132)→160(10)→184(24)。总距离=10+32+3+16+1+20+132+10+24=<strong>248</strong>。</div></div>
  <div class="step"><div class="step-num">SCAN</div><div class="step-body">向大方向走到底再回来：100→150(50)→160(10)→184(24)→199(15)→反向90(109)→58(32)→55(3)→39(16)→38(1)→18(20)。总距离=50+10+24+15+109+32+3+16+1+20=<strong>280</strong>。</div></div>
  <div class="answer">FCFS=498，SSTF=248，SCAN=280。SSTF最短但可能饥饿，SCAN更公平。</div>
</div>
<h3 class="sub">四、算法对比</h3>
<table class="cmp">
  <tr><th>算法</th><th>策略</th><th>优点</th><th>缺点</th></tr>
  <tr><td>FCFS</td><td>按顺序</td><td>公平简单</td><td>寻道距离大</td></tr>
  <tr><td>SSTF</td><td>选最近</td><td>距离短</td><td>可能饥饿</td></tr>
  <tr><td>SCAN</td><td>电梯式</td><td>不饥饿</td><td>反向后近端等久</td></tr>
  <tr><td>C-SCAN</td><td>单向扫描</td><td>等待均匀</td><td>返回移动不服务</td></tr>
  <tr><td>LOOK</td><td>到最远请求返回</td><td>减少空移动</td><td>略复杂</td></tr>
</table>
      `,
    },
    {
      id: "sec-ssd-raid",
      num: "6.5",
      title: "固态硬盘与磁盘阵列RAID",
      kicker: "扩展",
      lead: "SSD和RAID是现代存储技术的重要组成。",
      body: `
<h3 class="sub">一、固态硬盘SSD</h3>
<ul class="fancy">
  <li>基于<strong>闪存</strong>，无机械结构，随机访问快、抗震省电。</li>
  <li><strong>写放大</strong>：写入数据前需先擦除整个块，导致实际写操作多于逻辑写。</li>
  <li><strong>磨损均衡</strong>：闪存块有擦写次数限制，需均衡使用各块以延长寿命。</li>
  <li><strong>FTL（闪存转换层）</strong>：把逻辑地址映射到物理闪存块，类似磁盘的地址映射。</li>
</ul>
<h3 class="sub">二、磁盘阵列RAID</h3>
<p>RAID用多个磁盘组合提高性能和可靠性。</p>
<table class="cmp">
  <tr><th>级别</th><th>原理</th><th>有效容量</th><th>容错</th></tr>
  <tr><td>RAID0</td><td>条带化（无冗余）</td><td>N倍</td><td>无</td></tr>
  <tr><td>RAID1</td><td>镜像（完全复制）</td><td>N/2倍</td><td>容1盘</td></tr>
  <tr><td>RAID5</td><td>分布式校验</td><td>(N-1)倍</td><td>容1盘</td></tr>
  <tr><td>RAID6</td><td>双校验</td><td>(N-2)倍</td><td>容2盘</td></tr>
  <tr><td>RAID10</td><td>1+0（镜像+条带）</td><td>N/2倍</td><td>容部分盘</td></tr>
</table>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① SPOOLing把独占变共享；② 单缓冲max(T,C)+M / 双缓冲max(T,C+M)时间计算；③ 五种磁盘调度算法寻道距离计算；④ 磁盘访问时间=寻道+旋转+传输；⑤ I/O软件层次结构。</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "磁盘调度算法", desc: "FCFS/SSTF/SCAN/C-SCAN/LOOK寻道距离计算", lvl: "h" },
    { title: "缓冲区时间计算", desc: "单缓冲max(T,C)+M / 双缓冲max(T,C+M)", lvl: "h" },
    { title: "SPOOLing技术", desc: "独占变共享，组成和原理", lvl: "h" },
    { title: "磁盘访问时间", desc: "寻道+旋转延迟+传输，算法优化寻道", lvl: "m" },
    { title: "I/O软件层次", desc: "用户层→设备独立性→驱动→中断处理→硬件", lvl: "m" },
    { title: "设备分配数据结构", desc: "SDT/DCT/COCT/CHCT", lvl: "m" },
    { title: "通道类型", desc: "字节多路/数组多路/选择通道", lvl: "l" },
    { title: "RAID级别", desc: "RAID0/1/5/6/10容量和容错", lvl: "l" },
    { title: "SSD特性", desc: "写放大/磨损均衡/FTL", lvl: "l" },
    { title: "设备独立性", desc: "逻辑设备名映射到物理设备", lvl: "l" },
  ],
  mindmap: "",
};
