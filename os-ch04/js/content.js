/* =========================================================
   第四章 内存管理 · 知识讲解内容数据（完善版）
   ========================================================= */

const CHAPTER_DATA = {
  meta: { title: "第四章 内存管理", subtitle: "操作系统 · 408 考研精讲" },

  sections: [
    /* ============== 4.1 基本概念 ============== */
    {
      id: "sec-basics",
      num: "4.1",
      title: "内存管理的基本概念",
      kicker: "基础概念",
      lead: "程序的装入和链接、逻辑地址与物理地址——这些是理解分页、分段和虚拟内存的基础。",
      body: `
<h3 class="sub">一、内存管理的功能</h3>
<ul class="fancy">
  <li><strong>内存分配和回收</strong>：为进程分配内存空间，进程结束后回收。</li>
  <li><strong>内存保护</strong>：防止进程访问不属于它的内存区域（越界检查）。</li>
  <li><strong>内存扩充</strong>：通过虚拟内存技术，逻辑上扩充内存容量。</li>
  <li><strong>地址变换</strong>：把逻辑地址转换为物理地址。</li>
</ul>
<h3 class="sub">二、程序的装入</h3>
<p>程序从磁盘加载到内存执行，需要"装入"。装入方式有三种：</p>
<table class="cmp">
  <tr><th>方式</th><th>地址变换时机</th><th>特点</th></tr>
  <tr><td>绝对装入</td><td>编译时</td><td>程序直接使用物理地址，只能放在固定位置，不灵活</td></tr>
  <tr><td>静态重定位（可重定位装入）</td><td>装入时</td><td>装入时一次性把逻辑地址转为物理地址，装入后不能移动</td></tr>
  <tr><td>动态重定位（运行时动态装入）</td><td>运行时</td><td>运行时借助重定位寄存器转换地址，程序可在内存中移动，现代OS用</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">动态重定位为什么能移动？</span>
  <p>动态重定位在每次访存时用<strong>重定位寄存器（基址寄存器）</strong>实时计算：物理地址 = 逻辑地址 + 基址。移动程序只需改基址寄存器的值，不需修改程序中的地址。</p>
</div>
<h3 class="sub">三、程序的链接</h3>
<ul class="fancy">
  <li><strong>静态链接</strong>：运行前把所有目标模块链接成一个完整可执行文件。</li>
  <li><strong>装入时动态链接</strong>：装入内存时链接，便于更新但每次装入都链接。</li>
  <li><strong>运行时动态链接</strong>：运行到某模块时才链接，节省内存和时间。</li>
</ul>
<h3 class="sub">四、逻辑地址与物理地址</h3>
<p><strong>逻辑地址（虚拟地址）</strong>：程序中使用的地址，从0开始。<br/><strong>物理地址</strong>：内存单元的实际地址。<br/>OS通过<strong>地址变换机构</strong>把逻辑地址转为物理地址。</p>
      `,
    },
    /* ============== 4.2 连续分配 ============== */
    {
      id: "sec-contiguous",
      num: "4.2",
      title: "连续分配存储管理",
      kicker: "基础管理",
      lead: "连续分配是最简单的内存管理方式，但存在内部碎片和外部碎片问题。",
      body: `
<h3 class="sub">一、三种连续分配方式</h3>
<table class="cmp">
  <tr><th>方式</th><th>描述</th><th>碎片</th><th>优缺点</th></tr>
  <tr><td>单一连续分配</td><td>内存分系统区和用户区，单道程序用整个用户区</td><td>内部碎片</td><td>简单，但资源利用率低</td></tr>
  <tr><td>固定分区分配</td><td>内存分为固定大小分区，每分区放一个进程</td><td>内部碎片</td><td>分区大小固定，小程序浪费大分区</td></tr>
  <tr><td>动态分区分配</td><td>按进程需求动态划分分区</td><td>外部碎片</td><td>灵活，但外部碎片多</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">内部碎片 vs 外部碎片（必考）</span>
  <p><strong>内部碎片</strong>：分配了但进程没用完的空间——已经分给进程，进程用不满。如固定分区中5KB分区只放3KB程序，浪费2KB。<br/>
  <strong>外部碎片</strong>：太小无法分配的空闲碎片——还没分配出去，但太小没人能用了。如动态分区后内存中散布着很多小空闲块。</p>
</div>
<h3 class="sub">二、动态分区分配算法</h3>
<table class="cmp">
  <tr><th>算法</th><th>策略</th><th>优点</th><th>缺点</th></tr>
  <tr><td>首次适应（First Fit）</td><td>按地址递增，找第一个够大的</td><td>简单高效</td><td>低地址碎片多</td></tr>
  <tr><td>最佳适应（Best Fit）</td><td>按容量递增，找最小的够大的</td><td>大空间保留</td><td>外部碎片多（很多小空闲块）</td></tr>
  <tr><td>最坏适应（Worst Fit）</td><td>按容量递减，找最大的</td><td>减少小碎片</td><td>大空间很快用完</td></tr>
  <tr><td>邻近适应（Next Fit）</td><td>循环首次适应，从上次位置继续找</td><td>均衡使用</td><td>可能使大空间碎片化</td></tr>
</table>
<div class="callout exam">
  <span class="callout-title">考点</span>
  <p>首次适应按地址排序、最佳适应按容量递增排序、最坏适应按容量递减排序。最佳适应产生最多外部碎片（每次找最小刚好够的，剩下一丁点）。</p>
</div>
      `,
    },
    /* ============== 4.3 分页 ============== */
    {
      id: "sec-paging",
      num: "4.3",
      title: "基本分页存储管理",
      kicker: "核心重点",
      lead: "分页解决了外部碎片问题。理解页表、地址变换过程和快表TLB，是408必考的计算题来源。",
      body: `
<h3 class="sub">一、分页的基本思想</h3>
<p>把内存分为固定大小的<strong>页框（物理块/帧）</strong>，把进程的逻辑空间分为同样大小的<strong>页面（页）</strong>。进程的每页可以放在任意空闲页框中，通过<strong>页表</strong>记录映射关系。</p>
<p>页大小通常是2的幂（如4KB），这样地址变换只需<strong>拆分位</strong>不需计算。</p>
<h3 class="sub">二、地址结构</h3>
<p>逻辑地址分为两部分：<strong>页号（高位）+ 页内偏移（低位）</strong>。</p>
<div class="figure" style="padding:14px;text-align:center">
  <svg viewBox="0 0 500 50" width="500" height="50" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="5" width="240" height="38" fill="#e9ecfb" stroke="#2b3a8c"/><text x="130" y="29" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">页号 P（高位）</text>
    <rect x="250" y="5" width="240" height="38" fill="#e3f6ec" stroke="#1f9d63"/><text x="370" y="29" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">页内偏移 W（低位）</text>
  </svg>
  <div class="figure-caption" style="margin-top:6px">图 4.3.1　分页地址结构</div>
</div>
<p>页号位数 = log₂(页数)，偏移位数 = log₂(页大小)。如32位地址、页大小4KB(2¹²)，则偏移12位，页号20位。</p>
<h3 class="sub">三、页表与地址变换</h3>
<p><strong>页表</strong>：每个进程一个页表，页号→页框号的映射。页表存放在内存中。</p>
<p><strong>地址变换过程</strong>：</p>
<ol class="fancy">
  <li>CPU给出逻辑地址，硬件拆分为页号P和偏移W。</li>
  <li>用页号P查页表，得到对应的页框号F。<strong>需要访存1次（读页表）</strong>。</li>
  <li>物理地址 = 页框号F × 页大小 + 偏移W（实际是拼接F和W）。</li>
  <li>用物理地址访问内存取数据。<strong>再访存1次</strong>。</li>
</ol>
<div class="callout key">
  <span class="callout-title">访存次数分析（必考）</span>
  <p>无快表时：每次访存实际要<strong>2次访存</strong>——1次查页表 + 1次取数据。这正是分页的性能瓶颈。</p>
</div>
<h3 class="sub">四、快表TLB</h3>
<p><strong>快表（TLB，Translation Lookaside Buffer）</strong>是页表的高速缓存，存放最近访问的页表项，用SRAM实现。查TLB比查内存页表快得多。</p>
<p>有TLB时的地址变换：</p>
<ol class="fancy">
  <li>先查TLB——如果命中，直接得到页框号，<strong>不访存查页表</strong>。</li>
  <li>如果TLB未命中，查内存页表得到页框号，并更新TLB。</li>
  <li>用物理地址取数据（访存1次）。</li>
</ol>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">TLB命中率98%，查TLB时间10ns，查一次内存100ns。求有效访存时间。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">命中TLB时：10ns(TLB) + 100ns(取数据) = 110ns<br/>未命中时：10ns(TLB) + 100ns(查页表) + 100ns(取数据) = 210ns<br/>有效时间 = 0.98×110 + 0.02×210 = 107.8 + 4.2 = <strong>112ns</strong></div></div>
  <div class="answer">有效访存时间112ns（相比无TLB的200ns快了很多）。</div>
</div>
<h3 class="sub">五、多级页表</h3>
<p>32位系统页表可能很大（2²⁰项×4B=4MB），放不进一个页框。解决：用<strong>多级页表</strong>，把页表再分页。</p>
<ul class="fancy">
  <li><strong>两级页表</strong>：页目录→页表→页框。32位地址=页目录号(10)+页表号(10)+偏移(12)。</li>
  <li><strong>访存次数</strong>：两级页表无TLB时需<strong>3次访存</strong>（查页目录+查页表+取数据）。</li>
</ul>
      `,
    },
    /* ============== 4.4 分段与段页式 ============== */
    {
      id: "sec-segmentation",
      num: "4.4",
      title: "分段与段页式存储管理",
      kicker: "与分页对比",
      lead: "分段按程序的逻辑结构划分，与分页按固定大小划分有本质区别。",
      body: `
<h3 class="sub">一、分段</h3>
<p><strong>分段</strong>按程序的逻辑结构把地址空间分为若干段（如代码段、数据段、栈段），每段有段名和段长，<strong>段长可变</strong>。</p>
<p>地址结构：<strong>段号 + 段内地址</strong>。</p>
<p><strong>段表</strong>：段号→段始址+段长的映射。地址变换时查段表得段始址，加偏移得物理地址，同时检查偏移是否超过段长（<strong>越界检查</strong>）。</p>
<h3 class="sub">二、分页 vs 分段（必考对比）</h3>
<table class="cmp">
  <tr><th>比较项</th><th>分页</th><th>分段</th></tr>
  <tr><td>划分依据</td><td>物理单位，按固定大小</td><td>逻辑单位，按程序结构</td></tr>
  <tr><td>大小</td><td>固定（由系统决定）</td><td>可变（由程序决定）</td></tr>
  <tr><td>对程序员</td><td>透明（硬件实现）</td><td>可见（需要知道段信息）</td></tr>
  <tr><td>碎片</td><td>有内部碎片，无外部碎片</td><td>有外部碎片，无内部碎片</td></tr>
  <tr><td>共享/保护</td><td>困难（页是物理单位）</td><td>容易（段是逻辑单位，可共享整个段）</td></tr>
</table>
<h3 class="sub">三、段页式</h3>
<p>先分段再分页：地址 = 段号 + 段内页号 + 页内偏移。查段表得到页表起始地址，再查页表得到页框号。访存次数（无TLB）：<strong>3次</strong>（查段表+查页表+取数据）。</p>
      `,
    },
    /* ============== 4.5 虚拟内存 ============== */
    {
      id: "sec-virtual",
      num: "4.5",
      title: "虚拟内存与页面置换算法",
      kicker: "核心重点",
      lead: "虚拟内存基于局部性原理，只装入部分页面即可运行。页面置换算法是408必考计算大题。",
      body: `
<h3 class="sub">一、虚拟内存的概念</h3>
<p><strong>虚拟内存</strong>基于局部性原理：程序运行时只装入部分页面到内存，其余留在外存（磁盘）。当访问的页不在内存时，产生<strong>缺页中断</strong>，由OS把该页从外存调入内存。</p>
<p>通俗理解：虚拟内存就像图书馆借书——你不需要把所有书都搬到桌上，只借正在看的书，需要别的书时再去借。</p>
<h3 class="sub">二、请求分页的页表机制</h3>
<p>页表项增加几位：</p>
<ul class="fancy">
  <li><strong>有效位（存在位）</strong>：该页是否在内存中。0=不在（缺页），1=在。</li>
  <li><strong>访问位</strong>：该页最近是否被访问过（供置换算法用）。</li>
  <li><strong>修改位（脏位）</strong>：该页是否被修改过。换出时若脏位=1需写回外存。</li>
  <li><strong>外存地址</strong>：该页在外存中的位置。</li>
</ul>
<h3 class="sub">三、缺页中断</h3>
<p>访问有效位=0的页时产生缺页中断：OS找到空闲页框（若无则置换）→从外存调入该页→更新页表→重新执行被中断的指令。</p>
<div class="callout warn">
  <span class="callout-title">缺页中断是异常不是中断</span>
  <p>缺页中断属于<strong>异常（内部中断）</strong>——由CPU执行指令时发现页面不在内存引起，是同步的。它需要OS处理后<strong>重新执行</strong>产生缺页的那条指令。</p>
</div>
<h3 class="sub">四、页面置换算法（必考计算）</h3>
<h4 class="sub">1. OPT最佳置换</h4>
<p>淘汰未来最长时间不被访问的页。理论最优，但无法实现（无法预知未来），作为评价基准。</p>
<h4 class="sub">2. FIFO先进先出</h4>
<p>淘汰最先进入内存的页。简单但可能有<strong>Belady异常</strong>——页框数增多缺页率反而增高（其他算法不会）。</p>
<h4 class="sub">3. LRU最近最久未使用</h4>
<p>淘汰最久没被访问的页。性能好接近OPT，但实现复杂（需记录访问时间）。</p>
<h4 class="sub">4. CLOCK时钟算法</h4>
<p>所有页组成循环队列，每页有访问位。指针扫描：访问位=0则淘汰，=1则改为0继续扫描。是LRRU的近似。</p>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">访问序列：7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1。3个页框。用FIFO和LRU求缺页率。</div></div>
  <div class="step"><div class="step-num">FIFO</div><div class="step-body">按先进先出，共15次缺页（过程略，需逐步模拟），缺页率=15/20=75%。</div></div>
  <div class="step"><div class="step-num">LRU</div><div class="step-body">淘汰最久未用的，共12次缺页，缺页率=12/20=60%。LRU比FIFO好。</div></div>
  <div class="answer">FIFO缺页15次(75%)，LRU缺页12次(60%)。LRU更优。</div>
</div>
<div class="callout warn">
  <span class="callout-title">Belady异常</span>
  <p>FIFO算法独有：上述序列用3个页框缺页15次，用4个页框缺页反而可能更多——这就是Belady异常。LRU和OPT不会出现。考试常考此现象。</p>
</div>
<h3 class="sub">五、抖动与工作集</h3>
<p><strong>抖动（颠簸）</strong>：进程频繁缺页，页面在内存和外存间频繁交换，CPU大部分时间用于页面调度而非执行。原因是分配的页框太少。<br/>
<strong>工作集</strong>：某段时间内进程访问的页面集合，用于指导分配页框数。</p>
      `,
    },
    /* ============== 4.6 总结 ============== */
    {
      id: "sec-summary",
      num: "4.6",
      title: "内存管理方式总结",
      kicker: "综合",
      lead: "对比四种内存管理方式，以及与计组虚拟存储器的联系。",
      body: `
<h3 class="sub">一、四种内存管理方式对比</h3>
<table class="cmp">
  <tr><th>方式</th><th>碎片</th><th>地址变换</th><th>访存次数</th><th>特点</th></tr>
  <tr><td>连续分配</td><td>内/外碎片</td><td>重定位寄存器</td><td>1</td><td>简单但碎片多</td></tr>
  <tr><td>分页</td><td>内部碎片</td><td>查页表</td><td>2（无TLB）</td><td>无外碎片</td></tr>
  <tr><td>分段</td><td>外部碎片</td><td>查段表</td><td>2</td><td>逻辑清晰易共享</td></tr>
  <tr><td>段页式</td><td>内部碎片</td><td>查段表+页表</td><td>3</td><td>综合优点</td></tr>
</table>
<h3 class="sub">二、与计组第三章的联系</h3>
<p>OS的虚拟内存与计组的虚拟存储器是同一事物的两个视角：OS负责页面管理（页表、置换算法），硬件负责地址变换（MMU、TLB）。两者协作完成<strong>TLB→页表→Cache</strong>的三级访问。</p>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① 内部碎片vs外部碎片；② 分页地址变换+访存次数（含TLB命中率计算）；③ 分页vs分段对比；④ 四种页面置换算法模拟+缺页率计算；⑤ Belady异常（FIFO独有）；⑥ 缺页中断是异常需重新执行指令。</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "分页地址变换+TLB命中率", desc: "访存次数计算，TLB命中/未命中分析", lvl: "h" },
    { title: "页面置换算法", desc: "OPT/FIFO/LRU/CLOCK模拟+缺页率", lvl: "h" },
    { title: "内部碎片vs外部碎片", desc: "分页有内碎片，分段有外碎片", lvl: "h" },
    { title: "Belady异常", desc: "FIFO独有，页框增多缺页反而增多", lvl: "m" },
    { title: "分页vs分段对比", desc: "物理单位vs逻辑单位，固定vs可变", lvl: "m" },
    { title: "缺页中断", desc: "异常非中断，需重新执行指令", lvl: "m" },
    { title: "动态分区分配算法", desc: "首次/最佳/最坏/邻近适应", lvl: "m" },
    { title: "多级页表", desc: "两级页表3次访存", lvl: "m" },
    { title: "段页式", desc: "3次访存（段表+页表+取数据）", lvl: "l" },
    { title: "抖动与工作集", desc: "频繁缺页，分配页框太少", lvl: "l" },
  ],
  mindmap: "",
};
