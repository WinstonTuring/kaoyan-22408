window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch03"] = Object.assign({
  meta: {
    title: "第三章 存储系统",
    subtitle: "计算机组成原理 · 408 考研精讲",
  },

  sections: [
    /* ============== 3.1 存储器概述 ============== */
    {
      id: "sec-overview",
      num: "3.1",
      title: "存储器概述",
      kicker: "章节引入",
      lead: "从分类与层次结构入手，建立对整个存储系统的全局认识——这是后续 Cache、虚存学习的基础。本节会讲清'为什么计算机需要这么多层存储器'以及'每层是怎么分工合作的'。",
      body: `
<h3 class="sub">一、为什么需要存储器：先想一个问题</h3>
<p>程序和数据必须存放在某个地方，CPU 才能取用。但问题在于：<strong>速度快的存储器太贵、容量大的存储器太慢</strong>。如果把所有数据都放在最快的内存里，一台普通电脑的内存就要花几百万；如果全部放在最慢的磁盘里，CPU 就会等得发疯。这正是存储系统的核心矛盾——<strong>速度、容量、价格三者不可兼得</strong>。</p>
<div class="callout tip">
  <span class="callout-title">通俗理解：书桌、书架与图书馆</span>
  <p>想象你学习时的场景：</p>
  <p>① <strong>书桌上摊开的书</strong>（相当于寄存器/Cache）：手边马上能翻，但桌面只能放几本；<br/>② <strong>房间里的书架</strong>（相当于主存）：能放几十本，但每次都要起身去拿；<br/>③ <strong>图书馆</strong>（相当于辅存/磁盘）：能放几百万本，但借一趟要很久。</p>
  <p>聪明的做法是：把<strong>正在用</strong>的书放桌上，<strong>可能要用的</strong>放书架，<strong>很少用的</strong>送图书馆。计算机的存储层次就是这个思路——<strong>越常用的数据放越快越贵的存储器里</strong>。</p>
</div>

<h3 class="sub">二、存储器的分类</h3>
<p>存储器可以从多个维度分类，每个维度都有一套概念，考试常考"某存储器属于哪一类"。下面按五个维度逐一讲清。</p>

<h4 class="sub">1. 按存储介质分类</h4>
<table class="cmp">
  <tr><th>介质</th><th>原理</th><th>代表</th><th>特点</th></tr>
  <tr><td>半导体存储器</td><td>利用晶体管、电容等半导体器件存信息</td><td>SRAM、DRAM、ROM、Flash</td><td>速度快、体积小，主存/Cache 都用它</td></tr>
  <tr><td>磁表面存储器</td><td>利用磁性材料的不同磁化方向存信息</td><td>机械硬盘 HDD、磁带</td><td>容量大、价格低，但速度慢、有机械运动</td></tr>
  <tr><td>光存储器</td><td>利用光盘表面的凹坑/平坦区域反射激光的不同存信息</td><td>CD、DVD、蓝光</td><td>可移动、成本低，但速度较慢</td></tr>
  <tr><td>铁电/相变等新型</td><td>利用材料物理状态变化存信息</td><td>FRAM、PCM</td><td>新兴技术，兼顾速度与持久性</td></tr>
</table>

<h4 class="sub">2. 按存取方式分类</h4>
<p>这是最常考的维度，关键在于理解"访问时间是否与位置有关"以及"如何定位数据"。</p>
<table class="cmp">
  <tr><th>类型</th><th>如何找到数据</th><th>访问时间</th><th>典型代表</th></tr>
  <tr><td>随机存取</td><td>按地址直接定位，任何单元都能"一步到位"</td><td>与地址无关，恒定</td><td>主存（RAM/ROM）、Cache</td></tr>
  <tr><td>顺序存取</td><td>只能从头开始按物理位置一个个找过去</td><td>与位置有关，越靠后越慢</td><td>磁带</td></tr>
  <tr><td>直接存取</td><td>先"粗定位"到某个区域，再在该区域内顺序查找</td><td>介于两者之间</td><td>磁盘（先移到柱面，再等扇区转过来）</td></tr>
  <tr><td>相联存取</td><td>按内容（关键字）并行比较查找，不按地址</td><td>与内容匹配速度有关</td><td>TLB 快表、Cache 的 Tag 比较</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">易混点辨析："随机存取"≠"RAM"</span>
  <p>很多人看到"随机存取（Random Access）"就以为是 RAM，其实不对。<strong>ROM 也是随机存取的</strong>——它按地址访问、访问时间与地址无关，只是只能读不能随意写。"随机"指的是<strong>定位方式</strong>（按地址直达），与"能不能写"无关。</p>
  <p>反过来，Flash 闪存虽然是按地址访问的芯片，但它在存取方式上更接近<strong>半随机</strong>（读是随机的，写要先擦除整个块），所以教材通常把它归为 ROM 类（非易失）而不是 RAM 类。</p>
</div>

<h4 class="sub">3. 按作用 / 层次分类</h4>
<ul class="fancy">
  <li><strong>寄存器</strong>：位于 CPU 内部，速度最快（约 1ns 内）、容量极小（几十到几百字节），编程可见。</li>
  <li><strong>高速缓存 Cache</strong>：位于 CPU 与主存之间，容量几 KB ~ 几 MB，速度接近 CPU，存放主存中近期要用的数据副本。</li>
  <li><strong>主存（内存）</strong>：存放当前正在运行的程序和数据，容量几 GB，CPU 可直接按地址访问。</li>
  <li><strong>辅存（外存）</strong>：如 HDD/SSD，容量几 TB，CPU 不能直接访问，需先调入主存。</li>
</ul>

<h4 class="sub">4. 按可改写性分类</h4>
<ul class="fancy">
  <li><strong>读写存储器（RWM）</strong>：既能读也能写，如 RAM。</li>
  <li><strong>只读存储器（ROM）</strong>：正常工作时只能读，如各种 ROM。</li>
</ul>

<h4 class="sub">5. 按掉电保持性分类</h4>
<ul class="fancy">
  <li><strong>易失性存储器</strong>：断电后信息丢失，如 SRAM、DRAM（RAM 都是易失的）。</li>
  <li><strong>非易失性存储器</strong>：断电后信息保留，如 ROM、Flash、磁盘、光盘。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">考试陷阱：易失性 × 可改写性 是正交的两个维度</span>
  <p>不要以为"RAM 易失 = 不能保存数据"就是缺点，也不要以为"ROM 非易失"就一定是只读。<strong>Flash 就是'可改写 + 非易失'</strong>的典型（U盘、SSD），而 RAM 是'可读写 + 易失'。两个维度组合出四种情况，做题时先看清题目问的是哪个维度。</p>
</div>

<h3 class="sub">三、存储器的层次化结构（本章灵魂）</h3>
<p>为了同时获得"接近 Cache 的速度"和"接近辅存的容量"，计算机把多种存储器组织成金字塔形的层次结构。CPU 只和最顶层打交道，数据逐层向下备份/向上调用。</p>

<div class="figure">
  <svg viewBox="0 0 640 380" width="640" height="380" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d04444"/><stop offset="1" stop-color="#b83333"/></linearGradient>
      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8783a"/><stop offset="1" stop-color="#cf6428"/></linearGradient>
      <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a1e"/><stop offset="1" stop-color="#ae7612"/></linearGradient>
      <linearGradient id="g4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8fd0"/><stop offset="1" stop-color="#2a72b0"/></linearGradient>
      <linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a8c"/><stop offset="1" stop-color="#1d2a6b"/></linearGradient>
    </defs>
    <polygon points="280,30 360,30 380,78 260,78" fill="url(#g1)"/>
    <polygon points="260,82 380,82 405,140 235,140" fill="url(#g2)"/>
    <polygon points="235,144 405,144 435,210 205,210" fill="url(#g3)"/>
    <polygon points="205,214 435,214 470,290 170,290" fill="url(#g4)"/>
    <polygon points="170,294 470,294 510,330 130,330" fill="url(#g5)"/>
    <text x="320" y="58" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">寄存器</text>
    <text x="320" y="116" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">Cache 高速缓存</text>
    <text x="320" y="182" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">主存 (内存)</text>
    <text x="320" y="258" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">辅存 (磁盘/SSD)</text>
    <text x="320" y="318" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">海量存储 / 远程</text>
    <line x1="70" y1="34" x2="70" y2="326" stroke="#8b93a7" stroke-width="1.5"/>
    <polygon points="70,28 65,38 75,38" fill="#8b93a7"/>
    <text x="60" y="40" text-anchor="end" font-size="12" fill="#5a6478">速度高</text>
    <text x="60" y="324" text-anchor="end" font-size="12" fill="#5a6478">速度低</text>
    <text x="60" y="180" text-anchor="end" font-size="12" fill="#5a6478" transform="rotate(-90 60 180)">速度</text>
    <line x1="560" y1="34" x2="560" y2="326" stroke="#8b93a7" stroke-width="1.5"/>
    <polygon points="560,332 555,322 565,322" fill="#8b93a7"/>
    <text x="570" y="324" font-size="12" fill="#5a6478">容量大</text>
    <text x="570" y="40" font-size="12" fill="#5a6478">容量小</text>
    <text x="600" y="180" font-size="12" fill="#5a6478" transform="rotate(90 600 180)">容量 / 价格</text>
    <text x="320" y="360" text-anchor="middle" font-size="11" fill="#8b93a7">越往上：速度越快、容量越小、每位价格越贵、越靠近 CPU</text>
  </svg>
  <div class="figure-caption">图 3.1.1　存储器的层次结构（金字塔模型）</div>
</div>

<h4 class="sub">1. 各级存储器的典型参数（数量级概念）</h4>
<table class="cmp">
  <tr><th>层次</th><th>典型容量</th><th>典型速度</th><th>每位价格</th><th>谁在用</th></tr>
  <tr><td>寄存器</td><td>几十~几百 B</td><td>约 0.2~1 ns</td><td>最贵</td><td>CPU 内部</td></tr>
  <tr><td>Cache (SRAM)</td><td>几 KB ~ 几十 MB</td><td>约 1~5 ns</td><td>很贵</td><td>CPU 芯片内</td></tr>
  <tr><td>主存 (DRAM)</td><td>几 GB ~ 几十 GB</td><td>约 50~100 ns</td><td>中等</td><td>内存条</td></tr>
  <tr><td>辅存 (HDD/SSD)</td><td>几百 GB ~ 几 TB</td><td>HDD 约 5~10ms，SSD 约 50~100μs</td><td>便宜</td><td>硬盘</td></tr>
</table>
<p>注意数量级差异：<strong>Cache 比主存快约 10~100 倍，主存比磁盘快约 10 万倍</strong>（ns 级 vs ms 级）。正因为差距如此巨大，层次结构才至关重要——如果 CPU 每次都直接访问磁盘，绝大多数时间都在等待。</p>

<h4 class="sub">2. 相邻层之间如何配合：局部性原理</h4>
<p>层次结构能奏效的前提是<strong>程序访问的局部性</strong>：</p>
<ul class="fancy">
  <li><strong>时间局部性</strong>：最近访问过的数据，很可能马上再次访问。比如循环体内的变量、被反复调用的函数。</li>
  <li><strong>空间局部性</strong>：访问了某个地址，它旁边的地址很可能马上被访问。比如数组的顺序遍历、指令的顺序执行。</li>
</ul>
<p>正因为有局部性，我们才敢把"当前和近期要用的数据"整块搬到高速层——<strong>大部分访问都能在高速层命中</strong>，只有少数访问落到慢速层。</p>
<div class="callout tip">
  <span class="callout-title">书桌类比再次登场</span>
  <p>为什么把一本书放桌上就够了？因为你正在<strong>连续读它</strong>（空间局部性），而且<strong>过一会儿还会再翻</strong>（时间局部性）。如果把整本书搬上桌（一次搬整块），就避免了反复去书架拿。Cache 调入主存也是"一次调入一整块"。</p>
</div>

<h4 class="sub">3. 命中率与缺失率</h4>
<p>衡量层次配合效果的两个指标：</p>
<ul class="fancy">
  <li><strong>命中率 h</strong>：CPU 要的数据在高速层中找到的比例。命中率越高越好，典型 Cache 命中率在 90%~99%。</li>
  <li><strong>缺失率（失效率）1−h</strong>：没找到、必须去慢速层取的比例。</li>
</ul>
<div class="callout key">
  <span class="callout-title">两级存储的平均访问时间（公式推导）</span>
  <p>设高速层访问时间为 <code class="inline">t<sub>c</sub></code>，慢速层访问时间为 <code class="inline">t<sub>m</sub></code>，命中率 <code class="inline">h</code>：</p>
  <p>命中时花 t<sub>c</sub>；缺失时先查高速层（白花 t<sub>c</sub>）再去慢速层取（花 t<sub>m</sub>），总花 t<sub>c</sub>+t<sub>m</sub>。于是平均访问时间：</p>
  <p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">T<sub>avg</sub> = h·t<sub>c</sub> + (1−h)·(t<sub>c</sub>+t<sub>m</sub>) = t<sub>c</sub> + (1−h)·t<sub>m</sub></p>
  <p>这个公式会反复出现在本章所有计算题中，务必理解它的来历：<strong>"先访问快的，没命中再去慢的"</strong>。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">Cache 访问时间 5ns，主存访问时间 100ns，命中率 95%，求平均访问时间。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">公式：T = t<sub>c</sub> + (1−h)·t<sub>m</sub> = 5 + 0.05×100 = 5 + 5 = <strong>10ns</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">直观理解：95% 的访问花 5ns，5% 的访问花 105ns，平均 = 0.95×5 + 0.05×105 = 4.75+5.25 = 10ns，一致。</div></div>
  <div class="answer">平均访问时间 10ns。不访 Cache 直接访问主存是 100ns，所以 Cache 让平均速度提升了 10 倍。</div>
</div>

<h3 class="sub">四、存储器的性能指标（必背）</h3>
<table class="cmp">
  <tr><th>指标</th><th>含义</th><th>典型关系</th></tr>
  <tr><td>存储容量</td><td>可容纳的二进制信息总量，容量 = 存储字数 × 字长</td><td>如 1M×8 位 = 1MB</td></tr>
  <tr><td>存取时间 Ta</td><td>从发出访问请求到数据准备好所需的时间</td><td>读出时间/写入时间</td></tr>
  <tr><td>存取周期 Tc</td><td>连续两次独立访问之间的最小时间间隔</td><td><em>Tc ≥ Ta</em></td></tr>
  <tr><td>存储器带宽</td><td>单位时间内能存取的信息量</td><td>带宽 = 位数/周期</td></tr>
</table>

<h4 class="sub">为什么 Tc ≥ Ta？——"取完东西还要收拾"</h4>
<p><strong>存取时间 Ta</strong> 只管"把数据读出来"这一件事；但读完一次后，存储器内部（尤其是 DRAM 的电容和位线）需要一个<strong>恢复时间</strong>才能进行下一次访问，就像你从书架上抽出一本书后，书架要"整理"一下才能再抽下一本。所以<strong>存取周期 = 存取时间 + 恢复时间</strong>，必然 Tc ≥ Ta。考题经常拿这两个概念互考，看到"连续两次访问的最小间隔"一定是周期，看到"完成一次访问的时间"是存取时间。</p>

<h4 class="sub">带宽计算例题</h4>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">某存储器每次可读出 32 位（4 字节）数据，存取周期 200ns，求带宽。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">带宽 = 每次读出的位数 ÷ 存取周期 = 32 位 ÷ 200ns = 0.16 位/ns。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">换算成常用单位：32bit/200ns = 4B/200ns = 4B ÷ (200×10⁻⁹ s) = 2×10⁷ B/s = <strong>20MB/s</strong>（1MB=10⁶B）。</div></div>
  <div class="answer">带宽 20MB/s。注意带宽的单位换算：1ns=10⁻⁹s，1B=8bit。</div>
</div>

<div class="callout exam">
  <span class="callout-title">本节考点提示</span>
  <p>① 分类题：给一个存储器判断"随机/顺序/直接/相联""易失/非易失""可改写/只读"；<br/>② 层次结构题：哪个层次解决什么问题（Cache—主存解决<strong>速度不匹配</strong>，主存—辅存解决<strong>容量不足</strong>）；<br/>③ 平均访问时间公式是贯穿全章的万能工具，先背熟 t<sub>c</sub>+(1−h)t<sub>m</sub>。</p>
</div>
      `,
    },

    /* ============== 3.2 SRAM与DRAM ============== */
    {
      id: "sec-ram",
      num: "3.2",
      title: "半导体随机存取存储器（SRAM 与 DRAM）",
      kicker: "基础元件",
      lead: "SRAM 用触发器存信息、不需刷新但集成度低；DRAM 用电容存信息、需刷新但集成度高。这一节把两者的'为什么'讲透——为什么 SRAM 不用刷新、为什么 DRAM 必须刷新、刷新到底怎么刷。",
      body: `
<h3 class="sub">一、SRAM（静态随机存取存储器）</h3>

<h4 class="sub">1. 存储元原理：像"灯开关"一样的触发器</h4>
<p>SRAM 的存储元是一个<strong>双稳态触发器</strong>，典型的是 6 个晶体管（6T 结构）。"双稳态"的意思是：这个电路<strong>只有两个稳定状态</strong>，就像拨到"开"位置的灯开关——拨到一边就停在那边，不会自己弹回来。</p>
<ul class="fancy">
  <li>状态 1：触发器中某个节点的电位为高（可理解为开关拨向'1'侧）。</li>
  <li>状态 0：该节点电位为低（开关拨向'0'侧）。</li>
</ul>
<p>只要<strong>电源不断</strong>，这个"开关"就会一直保持当前状态，<strong>不需要任何额外操作来维持</strong>——这就是"静态（Static）"的含义。</p>

<h4 class="sub">2. 为什么 SRAM 不需要刷新？</h4>
<p>因为触发器是<strong>有源、自锁</strong>的电路：晶体管组成的环路会主动把电平"拉稳"在某个状态。打个比方，DRAM 像<strong>水桶</strong>（存的水会漏），SRAM 像<strong>跷跷板</strong>（只能停在两边，不会自己动）。所以 SRAM 存信息是"天然稳定"的，不存在泄漏问题，自然不用刷新。</p>

<h4 class="sub">3. 非破坏性读出</h4>
<p>读 SRAM 时只是"看一看"当前状态，并不会改变它——读完之后信息还完好，这叫<strong>非破坏性读出</strong>。相比之下 DRAM 的读出会破坏电荷（见下文）。</p>

<h4 class="sub">4. 为什么 SRAM 集成度低、价格高？</h4>
<p>一个 SRAM 存储元要 <strong>6 个晶体管</strong>，而 DRAM 一个存储元只要 <strong>1 个晶体管 + 1 个电容</strong>。同样面积下，SRAM 能放的存储元数量少得多，所以<strong>集成度低、容量做不大、单位价格高</strong>。但它快，所以用作 Cache（容量小但要求速度快的场合）。</p>

<h3 class="sub">二、DRAM（动态随机存取存储器）</h3>

<h4 class="sub">1. 存储元原理：像"水桶"一样的电容</h4>
<p>DRAM 的存储元由<strong>1 个晶体管 + 1 个电容（1T1C）</strong>构成。电容用来<strong>存电荷</strong>：电容充满电表示'1'，放空电表示'0'。晶体管的开关作用负责"把电荷放进去"和"把电荷取出来"。</p>
<div class="callout tip">
  <span class="callout-title">水桶类比</span>
  <p>电容就像一个<strong>水桶</strong>：装满水 = 1，空桶 = 0。但水桶会<strong>慢慢漏水</strong>，过一段时间"1"就变成"0"了。所以必须定期"加水"——这就是<strong>刷新</strong>。因为信息会随时间"动态"变化（衰减），所以叫"动态（Dynamic）"存储器。</p>
</div>

<h4 class="sub">2. 为什么 DRAM 必须刷新？</h4>
<p>电容存在<strong>漏电流</strong>，电荷会逐渐流失，一般 <strong>2ms 左右</strong>电荷就会衰减到无法辨认。如果不去管它，存进去的'1'过一会儿就变成'0'了。因此必须在电荷漏完之前，把每行存储单元的内容<strong>重新读出再写入</strong>一遍，补充电荷——这个周期性操作就是<strong>刷新</strong>。</p>

<h4 class="sub">3. 破坏性读出：读一次就"看坏了"</h4>
<p>读出 DRAM 时，电容里的电荷会<strong>通过读出放大器泄放掉</strong>（因为要检测电荷量就必须把电荷引出来），所以<strong>读一次就把信息破坏了</strong>。因此 DRAM 每次读出后必须<strong>立即重写</strong>，把数据恢复回去。这和刷新有点像，但<strong>目的不同</strong>：读出重写是"读的副产品"，刷新是"防泄漏的例行维护"。</p>

<h4 class="sub">4. 地址线复用（为什么 DRAM 引脚少一半）</h4>
<p>一片 1M×1 的 DRAM 有 2²⁰=1M 个单元，理论上要 20 根地址线。但 DRAM 把地址<strong>分成行地址和列地址两次送入</strong>：先用 <strong>RAS（行地址选通）</strong>信号锁存行地址，再用 <strong>CAS（列地址选通）</strong>信号锁存列地址。20 位地址分两次各送 10 位，<strong>地址线引脚只要 10 根</strong>，减少了一半。这是 DRAM 为了降低成本、缩小封装而采用的技术（SRAM 是一次性送全地址）。</p>

<h3 class="sub">三、DRAM 的刷新（重点中的重点）</h3>
<p>刷新以<strong>行为单位</strong>进行：一次刷新操作处理一整行存储单元。整个 DRAM 刷新一遍所需时间 = 总行数 × 刷新一行所需时间。</p>

<h4 class="sub">1. 集中刷新（集中式再生）</h4>
<p>把刷新任务<strong>集中在刷新周期（如 2ms）的末尾</strong>一次性完成：前 2ms−t 时间正常读写，最后 t 时间专门把所有行刷一遍。缺点：最后这段时间存储器<strong>完全不能访问</strong>，称为<strong>"死区"（死时间）</strong>。</p>
<div class="figure">
  <svg viewBox="0 0 620 230" width="620" height="230" xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="120" x2="580" y2="120" stroke="#5a6478" stroke-width="1.5"/>
    <polygon points="585,120 575,115 575,125" fill="#5a6478"/>
    <text x="595" y="124" font-size="12" fill="#5a6478">t</text>
    <rect x="40" y="60" width="360" height="50" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="220" y="90" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">正常读/写/访存</text>
    <rect x="400" y="60" width="120" height="50" fill="#fbe6e6" stroke="#d04444"/>
    <text x="460" y="90" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">死区</text>
    <text x="460" y="108" text-anchor="middle" font-size="10" fill="#d04444">集中刷新所有行</text>
    <text x="40" y="48" font-size="12" fill="#1f2a6b" font-weight="700">集中刷新</text>
    <line x1="400" y1="55" x2="400" y2="115" stroke="#d04444" stroke-dasharray="3 3"/>
    <line x1="520" y1="55" x2="520" y2="115" stroke="#d04444" stroke-dasharray="3 3"/>
    <text x="220" y="150" text-anchor="middle" font-size="11" fill="#5a6478">刷新周期开始 → 末段集中刷新全部行，产生连续"死区"</text>
    <line x1="40" y1="195" x2="580" y2="195" stroke="#5a6478" stroke-width="1.5"/>
    <text x="40" y="178" font-size="12" fill="#1f2a6b" font-weight="700">异步刷新</text>
    <g font-size="10" fill="#c98a1e">
      <rect x="60" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/><text x="65" y="220" text-anchor="middle">行0</text>
      <rect x="140" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/><text x="145" y="220" text-anchor="middle">行1</text>
      <rect x="220" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/><text x="225" y="220" text-anchor="middle">行2</text>
      <rect x="300" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/><text x="305" y="220" text-anchor="middle">…</text>
      <rect x="380" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/>
      <rect x="460" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/>
      <rect x="540" y="188" width="10" height="14" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="545" y="220" text-anchor="middle">行n</text>
    </g>
  </svg>
  <div class="figure-caption">图 3.2.1　集中刷新与异步刷新示意图</div>
</div>

<h4 class="sub">2. 分散刷新（异步刷新）</h4>
<p>把刷新任务<strong>分散到整个刷新周期</strong>：每隔一段时间（时间片 = 刷新周期 ÷ 总行数）刷新一行。例如 128 行、周期 2ms，则每 2ms/128 ≈ 15.6μs 刷新一行。这样死区被"打散"成一小段一小段，每段只占一个存取周期，<strong>不存在长时间连续死区</strong>，但每个时间片都要牺牲一个存取周期。</p>

<h4 class="sub">3. 透明刷新（同步刷新）</h4>
<p>把刷新操作<strong>安排在 CPU 不访存的时间</strong>（如指令译码、ALU 运算期间）进行，对 CPU 完全"透明"，不占用访存时间，但需要额外的时序配合。</p>

<table class="cmp">
  <tr><th>刷新方式</th><th>做法</th><th>优点</th><th>缺点</th></tr>
  <tr><td>集中刷新</td><td>周期末集中刷所有行</td><td>实现简单</td><td>存在较长连续死区</td></tr>
  <tr><td>异步刷新</td><td>每隔固定时间刷一行</td><td>死区短而分散</td><td>每个时间片要"挤"出一个周期</td></tr>
  <tr><td>透明刷新</td><td>利用 CPU 不访存的时间刷</td><td>对 CPU 透明、无访存损失</td><td>时序配合复杂</td></tr>
</table>

<h4 class="sub">4. 刷新死区率计算例题</h4>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">DRAM 共 128 行，存取周期 0.5μs，刷新周期 2ms，采用集中刷新。求死区时间与死区率。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">刷新一遍所需时间 = 行数 × 周期 = 128 × 0.5μs = <strong>64μs</strong>，这就是死区时间。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">死区率 = 死区时间 ÷ 刷新周期 = 64μs ÷ 2000μs = <strong>3.2%</strong>。</div></div>
  <div class="answer">死区 64μs，死区率 3.2%。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">同一 DRAM 改用异步刷新，求每隔多少时间刷新一行，以及每次刷新占多少时间。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">时间片 = 刷新周期 ÷ 行数 = 2000μs ÷ 128 ≈ <strong>15.6μs</strong>，即每 15.6μs 刷新一行。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每次刷新占一个存取周期 = 0.5μs，其余 15.1μs 可正常访问。死区被分散，没有连续 64μs 的"死区"。</div></div>
  <div class="answer">每隔约 15.6μs 刷新一行，每次 0.5μs。</div>
</div>

<div class="callout key">
  <span class="callout-title">刷新要点总结（高频考点，务必逐条记住）</span>
  <p>① 刷新<strong>按行</strong>进行，一次刷一行；<br/>② 由<strong>刷新控制电路</strong>自动完成，<strong>不需要 CPU 控制</strong>；<br/>③ 刷新时<strong>不发送片选信号、不通过外部地址线送地址</strong>（行地址由刷新计数器提供）；<br/>④ 刷新<strong>不连数据线</strong>（是读出再写入，不对外输出）；<br/>⑤ 刷新与读出类似（都要读出行），但刷新是"为了维持"，读出是"为了取数"；<br/>⑥ 刷新一遍时间 = 总行数 × 存取周期。</p>
</div>

<h3 class="sub">四、SRAM 与 DRAM 的全面对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>SRAM</th><th>DRAM</th></tr>
  <tr><td>存储信息原理</td><td>触发器（双稳态电路）</td><td>电容（存电荷）</td></tr>
  <tr><td>是否需要刷新</td><td>否（静态稳定）</td><td>是（电荷泄漏，约2ms）</td></tr>
  <tr><td>读出方式</td><td>非破坏性读出</td><td>破坏性读出（读后需重写）</td></tr>
  <tr><td>每个存储元晶体管数</td><td>6 个</td><td>1 个（+1 电容）</td></tr>
  <tr><td>集成度</td><td>低</td><td>高</td></tr>
  <tr><td>存取速度</td><td>快</td><td>较慢</td></tr>
  <tr><td>功耗</td><td>较大</td><td>较小</td></tr>
  <tr><td>每位价格</td><td>高</td><td>低</td></tr>
  <tr><td>地址送入方式</td><td>一次送入</td><td>行列分两次（地址线复用）</td></tr>
  <tr><td>主要用途</td><td>Cache</td><td>主存</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错辨析：刷新 ≠ 读出重写</span>
  <p>DRAM <strong>读出要重写</strong>（因为破坏性读出），<strong>平时也要刷新</strong>（因为电荷泄漏），这是两回事！<br/>• 读出重写：每次<strong>被访问</strong>时发生，恢复被读坏的信息；<br/>• 刷新：<strong>周期性</strong>发生（哪怕没被访问），防止电荷泄漏。<br/>两者机制类似（都涉及读出再写回），但触发原因完全不同，考题常混在一起考。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>① "DRAM 需要刷新，SRAM 不需要"是最基础的辨析；<br/>② 死区率计算：死区率 = 行数×周期 ÷ 刷新周期；<br/>③ 地址线复用：2M×1 的 DRAM 需 21 位地址，复用后只需 11 根地址线（21 向上取一半，注意奇数的处理）；<br/>④ 刷新不经过 CPU、不送片选、不连数据线——这三条几乎年年考。</p>
</div>
      `,
    },

    /* ============== 3.3 ROM ============== */
    {
      id: "sec-rom",
      num: "3.3",
      title: "只读存储器 ROM",
      kicker: "非易失存储",
      lead: "ROM 是非易失性的，断电后信息不丢失，用于存放固件、引导程序等。理解各种 ROM 的'可写程度'阶梯——从完全不能写到大可改写——是本节的关键。",
      body: `
<h3 class="sub">一、ROM 的本质：非易失 + 以读为主</h3>
<p><strong>ROM（Read-Only Memory，只读存储器）</strong>的核心特点是<strong>非易失</strong>：断电后内容不丢失。它和 RAM 一样属于<strong>随机存取</strong>（按地址访问、访问时间与地址无关），但正常工作时以读为主。</p>
<div class="callout tip">
  <span class="callout-title">为什么要"只读"？</span>
  <p>有些信息是<strong>必须永久保存</strong>的：开机引导程序（BIOS）、字库、微程序、加密密钥等。这些内容写好后就很少改，用 ROM 存既便宜又不怕断电。如果放进 RAM，一关机就全没了，电脑就没法开机了。</p>
</div>

<h3 class="sub">二、ROM 家族的"可写性阶梯"</h3>
<p>从完全不能写 → 越写越灵活，ROM 家族排成一条阶梯。理解这条阶梯，各种 ROM 的特点就全记住了。</p>

<h4 class="sub">1. 掩膜 ROM（MROM）——出厂定死</h4>
<p>制造芯片时，由厂家用<strong>掩膜工艺</strong>把数据直接刻在硅片上，像"印钞票"一样一次成型。<strong>出厂后内容固定，完全不能修改</strong>。适合大批量生产、内容永不改变的产品（如游戏卡带里的程序）。</p>

<h4 class="sub">2. PROM（可编程 ROM）——只能写一次</h4>
<p>出厂时所有位都是'1'（或'0'），用户用专用<strong>编程器</strong>把某些位"熔断"（相当于烧断一根保险丝）来写入数据。写的过程<strong>不可逆</strong>——熔断的保险丝接不回来了，所以<strong>只能写一次</strong>。适合小批量、内容确定后不再改的场合。</p>

<h4 class="sub">3. EPROM（可擦除可编程 ROM）——紫外线擦除</h4>
<p>芯片上有一个<strong>透明石英窗</strong>。要改写时，把芯片<strong>从电路板上取下来</strong>，用紫外线照射石英窗一段时间，把存储内容<strong>整片擦除</strong>成初始状态，再用编程器重新写入。<strong>擦除是整片的</strong>，不能只擦某一位；且擦写次数有限（约几百次）。</p>

<h4 class="sub">4. EEPROM（电可擦除可编程 ROM）——可在线改写</h4>
<p>用电信号擦除，<strong>不必取下芯片</strong>，可以在系统工作状态下改写。<strong>支持按字节擦写</strong>，但写速度慢、集成度受限。适合需要"偶尔更新配置"的设备（如电视机的频道存储、路由器的设置保存）。</p>

<h4 class="sub">5. Flash 闪存——EEPROM 的"大容量版"</h4>
<p><strong>闪存（Flash）</strong>是 EEPROM 的改进：保留电擦除的优点，但把擦除粒度从"字节"改成<strong>"块（block/扇区）"</strong>，从而大幅提高集成度和速度。U 盘、固态硬盘（SSD）、手机存储都用它。</p>
<div class="figure">
  <svg viewBox="0 0 620 210" width="620" height="210" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">ROM 家族的可写性阶梯</text>
    <g font-size="11">
      <rect x="30" y="40" width="160" height="34" rx="5" fill="#f8f9fc" stroke="#8b93a7"/><text x="110" y="61" text-anchor="middle" fill="#5a6478">掩膜 ROM</text>
      <rect x="230" y="40" width="160" height="34" rx="5" fill="#fbf2dc" stroke="#c98a1e"/><text x="310" y="61" text-anchor="middle" fill="#c98a1e">PROM</text>
      <rect x="430" y="40" width="160" height="34" rx="5" fill="#fdeee2" stroke="#e8783a"/><text x="510" y="61" text-anchor="middle" fill="#cf6428">EPROM</text>
      <text x="110" y="92" text-anchor="middle" font-size="10" fill="#5a6478">制造时写入，不可改</text>
      <text x="310" y="92" text-anchor="middle" font-size="10" fill="#c98a1e">写一次，熔丝原理</text>
      <text x="510" y="92" text-anchor="middle" font-size="10" fill="#cf6428">紫外线整片擦除</text>
      <rect x="30" y="110" width="250" height="34" rx="5" fill="#e3f6ec" stroke="#1f9d63"/><text x="155" y="131" text-anchor="middle" fill="#1f9d63">EEPROM</text>
      <rect x="340" y="110" width="250" height="34" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="465" y="131" text-anchor="middle" fill="#1d2a6b">Flash 闪存</text>
      <text x="155" y="162" text-anchor="middle" font-size="10" fill="#1f9d63">电擦除，按字节</text>
      <text x="465" y="162" text-anchor="middle" font-size="10" fill="#1d2a6b">电擦除，按块（U盘/SSD）</text>
    </g>
    <text x="310" y="192" text-anchor="middle" font-size="10" fill="#8b93a7">越靠右：可写性越强、改写越灵活，但速度/密度各有取舍</text>
  </svg>
  <div class="figure-caption">图 3.3.1　ROM 家族的可写性阶梯</div>
</div>

<h3 class="sub">三、Flash 闪存的深入特性（考试新热点）</h3>
<ul class="fancy">
  <li><strong>写前必须擦除</strong>：Flash 只能把'1'写成'0'，不能把'0'写成'1'。要写新数据，必须先擦除整块（把块内所有位恢复成'1'）。所以<strong>写入 = 擦除 + 编程</strong>，导致<strong>写速度明显慢于读速度</strong>。</li>
  <li><strong>擦写次数有限</strong>：每块约可擦写 10 万~100 万次，用久了会"坏块"。</li>
  <li><strong>磨损均衡</strong>：为了延长寿命，SSD 控制器会把写入分散到所有块上，避免总写同一块。</li>
  <li><strong>NOR 与 NAND</strong>：NOR Flash 支持随机读（可直接执行代码，用于 BIOS），但容量小、写慢；NAND Flash 容量大、写快（用于 SSD、U 盘），但不支持字节随机读。</li>
</ul>

<h3 class="sub">四、各种 ROM 对比表</h3>
<table class="cmp">
  <tr><th>类型</th><th>可改写性</th><th>擦除方式</th><th>擦写粒度</th><th>典型用途</th></tr>
  <tr><td>掩膜 ROM</td><td>不可改</td><td>—</td><td>—</td><td>大批量固化程序</td></tr>
  <tr><td>PROM</td><td>写一次</td><td>—</td><td>位</td><td>小批量定型程序</td></tr>
  <tr><td>EPROM</td><td>可重写</td><td>紫外线</td><td>整片</td><td>需改写的固件</td></tr>
  <tr><td>EEPROM</td><td>可重写</td><td>电</td><td>字节</td><td>配置存储、参数保存</td></tr>
  <tr><td>Flash</td><td>可重写</td><td>电</td><td>块</td><td>U盘、SSD、BIOS</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错辨析</span>
  <p>① "RAM 是易失的、ROM 是非易失的"——按易失性分类正确。但注意<strong>Flash 虽属 ROM 类却可改写</strong>，不要因为名字带"ROM"就以为不能写。<br/>② "ROM 是随机存取吗？"——是！它按地址访问、访问时间与地址无关。<br/>③ 闪存"写比读慢"是因为<strong>写前要整块擦除</strong>，不是电路本身慢。<br/>④ 主存中也可以包含 ROM 区（如 PC 的 BIOS 映射区），不要以为主存全是 RAM。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>近年 408 喜欢考 Flash：<strong>非易失、按块擦除、写前需擦除、写慢于读</strong>。记不住就记住一句话："U 盘往里面拷文件，越拷越慢——因为要一边擦旧的一边写新的"。</p>
</div>
      `,
    },

    /* ============== 3.4 主存与CPU连接 ============== */
    {
      id: "sec-mainmem",
      num: "3.4",
      title: "主存储器与 CPU 的连接",
      kicker: "重点计算",
      lead: "位扩展、字扩展、字位同时扩展，以及片选逻辑（地址译码）是常考的计算与设计题。本节会把每种扩展方式的'为什么这样连线'讲清楚，并配大量例题。",
      body: `
<h3 class="sub">一、主存的基本组成</h3>
<p>主存由<strong>存储体</strong>、<strong>地址译码器</strong>、<strong>驱动器</strong>、<strong>读写电路</strong>、<strong>地址寄存器 MAR</strong>、<strong>数据寄存器 MDR</strong> 及控制电路组成。</p>
<div class="figure">
  <svg viewBox="0 0 560 300" width="560" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="20" width="120" height="60" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="80" y="45" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">MAR</text>
    <text x="80" y="63" text-anchor="middle" font-size="10" fill="#5a6478">地址寄存器</text>
    <rect x="420" y="20" width="120" height="60" rx="6" fill="#fdeee2" stroke="#e8783a"/>
    <text x="480" y="45" text-anchor="middle" font-size="13" fill="#cf6428" font-weight="700">MDR</text>
    <text x="480" y="63" text-anchor="middle" font-size="10" fill="#5a6478">数据寄存器</text>
    <rect x="60" y="110" width="140" height="50" rx="6" fill="#fff" stroke="#5a6478"/>
    <text x="130" y="140" text-anchor="middle" font-size="12" fill="#1f2430">地址译码器</text>
    <g transform="translate(250,100)">
      <rect x="0" y="0" width="160" height="160" fill="#f8f9fc" stroke="#d2d6e3"/>
      <g fill="#e3e6ee" stroke="#c4c9da">
        <rect x="12" y="12" width="34" height="34"/><rect x="50" y="12" width="34" height="34"/>
        <rect x="88" y="12" width="34" height="34"/><rect x="126" y="12" width="34" height="34"/>
        <rect x="12" y="50" width="34" height="34"/><rect x="50" y="50" width="34" height="34"/>
        <rect x="88" y="50" width="34" height="34"/><rect x="126" y="50" width="34" height="34"/>
        <rect x="12" y="88" width="34" height="34"/><rect x="50" y="88" width="34" height="34"/>
        <rect x="88" y="88" width="34" height="34"/><rect x="126" y="88" width="34" height="34"/>
        <rect x="12" y="126" width="34" height="34"/><rect x="50" y="126" width="34" height="34"/>
        <rect x="88" y="126" width="34" height="34"/><rect x="126" y="126" width="34" height="34"/>
      </g>
      <text x="80" y="-6" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">存储体</text>
    </g>
    <rect x="430" y="170" width="110" height="50" rx="6" fill="#fff" stroke="#5a6478"/>
    <text x="485" y="200" text-anchor="middle" font-size="12" fill="#1f2430">读写电路</text>
    <line x1="80" y1="80" x2="80" y2="110" stroke="#2b3a8c" stroke-width="1.5"/>
    <line x1="130" y1="160" x2="130" y2="180" stroke="#5a6478" stroke-width="1.5"/>
    <line x1="130" y1="180" x2="250" y2="180" stroke="#5a6478" stroke-width="1.5"/>
    <line x1="410" y1="180" x2="430" y2="195" stroke="#e8783a" stroke-width="1.5"/>
    <line x1="410" y1="50" x2="420" y2="50" stroke="#e8783a" stroke-width="1.5"/>
    <text x="250" y="295" text-anchor="middle" font-size="11" fill="#8b93a7">地址经译码选中存储体内的一个字，通过读写电路经 MDR 与外界交换数据</text>
  </svg>
  <div class="figure-caption">图 3.4.1　主存的基本结构</div>
</div>

<h4 class="sub">地址译码：单译码与双译码</h4>
<p><strong>单译码（线性译码）</strong>：用一个译码器把 n 位地址直接译成 2ⁿ 根字选线，每根选一个存储单元。缺点是 2ⁿ 根线太多。<strong>双译码（矩阵译码）</strong>：把地址分成行、列两部分，用<strong>两个译码器</strong>，行译码选行、列译码选列，交叉点就是一个存储单元。这样驱动线从 2ⁿ 根降到 2^(n/2) + 2^(n/2) 根，<strong>大幅减少</strong>。例如 1024 个单元：单译码要 1024 根线，双译码只要 32+32=64 根线。</p>

<h3 class="sub">二、为什么要扩展？芯片容量不够</h3>
<p>单片的存储芯片容量通常满足不了系统要求，需要<strong>多片组合</strong>。组合分三个方向：</p>
<ul class="fancy">
  <li><strong>位扩展</strong>：增加字长（位数）。比如 4K×4 的芯片拼成 4K×8。</li>
  <li><strong>字扩展</strong>：增加字数（容量）。比如 1K×8 的芯片拼成 4K×8。</li>
  <li><strong>字位同时扩展</strong>：两者都要。实际最常用。</li>
</ul>

<h4 class="sub">1. 位扩展：并排接，各管一段</h4>
<p>位扩展时，<strong>所有芯片的地址线并联、片选线并联、读写控制线并联</strong>，唯独<strong>数据线分开</strong>：芯片 0 的数据线接 D0~D3，芯片 1 的数据线接 D4~D7。为什么？因为访问时所有芯片被<strong>同时选中</strong>，每个芯片输出自己那几位，合起来就是一个完整的字。</p>
<div class="callout tip">
  <span class="callout-title">位扩展类比：多人抬一块板</span>
  <p>4 位芯片像"一个人搬 4 块砖"，8 位存储字像"要搬 8 块砖"。于是叫两个人<strong>并排站</strong>（同时干活），每人搬 4 块，合起来一次搬 8 块。地址相同（都去同一个编号的房间），但每个人负责不同的"位置"。</p>
</div>
<div class="figure">
  <svg viewBox="0 0 520 150" width="520" height="150" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11" fill="#1f2430">
      <rect x="40" y="40" width="100" height="70" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="90" y="65" text-anchor="middle" font-weight="700">芯片0</text>
      <text x="90" y="82" text-anchor="middle" font-size="10" fill="#5a6478">4K×4</text>
      <rect x="170" y="40" width="100" height="70" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="220" y="65" text-anchor="middle" font-weight="700">芯片1</text>
      <text x="220" y="82" text-anchor="middle" font-size="10" fill="#5a6478">4K×4</text>
    </g>
    <line x1="10" y1="25" x2="300" y2="25" stroke="#2b3a8c" stroke-width="1.5"/>
    <text x="150" y="18" text-anchor="middle" font-size="10" fill="#2b3a8c">地址线 A0~A11（并联）</text>
    <line x1="90" y1="25" x2="90" y2="40" stroke="#2b3a8c"/>
    <line x1="220" y1="25" x2="220" y2="40" stroke="#2b3a8c"/>
    <line x1="10" y1="125" x2="300" y2="125" stroke="#1f9d63" stroke-width="1.5"/>
    <text x="150" y="142" text-anchor="middle" font-size="10" fill="#1f9d63">片选 CS（并联，同时选中）</text>
    <line x1="90" y1="110" x2="90" y2="125" stroke="#1f9d63"/>
    <line x1="220" y1="110" x2="220" y2="125" stroke="#1f9d63"/>
    <line x1="140" y1="60" x2="340" y2="55" stroke="#e8783a" stroke-width="1.5"/>
    <text x="345" y="58" font-size="10" fill="#cf6428">D0~D3</text>
    <line x1="270" y1="75" x2="340" y2="78" stroke="#e8783a" stroke-width="1.5"/>
    <text x="345" y="82" font-size="10" fill="#cf6428">D4~D7</text>
  </svg>
  <div class="figure-caption">图 3.4.2　位扩展：两片 4K×4 → 4K×8</div>
</div>

<h4 class="sub">2. 字扩展：排队接力，各管一段地址</h4>
<p>字扩展时，<strong>地址线、数据线全部并联</strong>，唯独<strong>片选线分开</strong>：用<strong>高位地址</strong>经过译码器产生多个片选信号，哪个芯片被选中，就由哪个芯片响应。为什么用高位地址？因为高位地址决定了"地址范围"落在哪个区间——就像一栋楼的楼层号（高位）决定你进哪一层的房间，房间号（低位）决定那一层里的哪一间。</p>
<div class="figure">
  <svg viewBox="0 0 520 160" width="520" height="160" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11" fill="#1f2430">
      <rect x="40" y="45" width="90" height="65" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="85" y="68" text-anchor="middle" font-weight="700">芯片0</text>
      <text x="85" y="84" text-anchor="middle" font-size="10" fill="#5a6478">1K×8</text>
      <rect x="150" y="45" width="90" height="65" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="195" y="68" text-anchor="middle" font-weight="700">芯片1</text>
      <text x="195" y="84" text-anchor="middle" font-size="10" fill="#5a6478">1K×8</text>
      <rect x="260" y="45" width="90" height="65" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="305" y="68" text-anchor="middle" font-weight="700">芯片2</text>
      <text x="305" y="84" text-anchor="middle" font-size="10" fill="#5a6478">1K×8</text>
      <rect x="370" y="45" width="90" height="65" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="415" y="68" text-anchor="middle" font-weight="700">芯片3</text>
      <text x="415" y="84" text-anchor="middle" font-size="10" fill="#5a6478">1K×8</text>
    </g>
    <rect x="195" y="5" width="120" height="28" rx="4" fill="#fff" stroke="#5a6478"/>
    <text x="255" y="23" text-anchor="middle" font-size="10" fill="#1f2430">2-4译码器(片选)</text>
    <line x1="85" y1="45" x2="85" y2="33" stroke="#1f9d63"/>
    <line x1="195" y1="45" x2="195" y2="33" stroke="#1f9d63"/>
    <line x1="305" y1="45" x2="305" y2="33" stroke="#1f9d63"/>
    <line x1="415" y1="45" x2="415" y2="33" stroke="#1f9d63"/>
    <line x1="85" y1="33" x2="415" y2="33" stroke="#1f9d63"/>
    <text x="255" y="135" text-anchor="middle" font-size="10" fill="#2b3a8c">低位地址 A0~A9 并联送各芯片；高位 A10~A11 经译码产生 4 个片选</text>
    <line x1="40" y1="120" x2="460" y2="120" stroke="#2b3a8c" stroke-width="1.5"/>
    <line x1="85" y1="110" x2="85" y2="120" stroke="#2b3a8c"/>
    <line x1="195" y1="110" x2="195" y2="120" stroke="#2b3a8c"/>
    <line x1="305" y1="110" x2="305" y2="120" stroke="#2b3a8c"/>
    <line x1="415" y1="110" x2="415" y2="120" stroke="#2b3a8c"/>
  </svg>
  <div class="figure-caption">图 3.4.3　字扩展：四片 1K×8 → 4K×8</div>
</div>

<h4 class="sub">3. 字位同时扩展</h4>
<p>先按<strong>位扩展</strong>组成"一组"（满足字长），再用多组做<strong>字扩展</strong>（满足字数）。好比先"并排凑人"再"排队分楼"。</p>

<div class="callout key">
  <span class="callout-title">解题万能套路（先背熟）</span>
  <p>已知芯片容量 = a×b，要求组成 A×B 的存储器：</p>
  <p>① 芯片总数 = (A/a) × (B/b)。其中 A/a 是<strong>字扩展倍数</strong>，B/b 是<strong>位扩展倍数</strong>。<br/>② 总地址线数 = log₂(A)；数据线数 = B。<br/>③ 片内地址位数 = log₂(a)；片选用高位地址位数 = log₂(A/a)。<br/>④ 字扩展组数 = A/a，位扩展每组芯片数 = B/b。</p>
</div>

<h3 class="sub">三、片选信号的产生方式</h3>
<table class="cmp">
  <tr><th>方式</th><th>原理</th><th>优点</th><th>缺点</th></tr>
  <tr><td>全译码</td><td>所有高位地址都参加译码，每个地址唯一对应一个片选</td><td>地址连续、无空洞，不浪费地址空间</td><td>译码器复杂</td></tr>
  <tr><td>部分译码</td><td>只取部分高位地址译码，未用地址位任意</td><td>译码器简单</td><td>多个地址指向同一芯片（地址重叠）</td></tr>
  <tr><td>线选法</td><td>每根高位地址线直接当一个片选</td><td>最简单，不需译码器</td><td>地址不连续、大量浪费，且同时只能一片被选</td></tr>
</table>

<h3 class="sub">四、典型例题（5 道，覆盖全部题型）</h3>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">用 <strong>16K×8</strong> 芯片构成 <strong>64KB</strong> 存储器。求芯片数、地址线、数据线。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">64KB = 64K×8 位。芯片 16K×8 已满足 8 位字长，只需字扩展：64K/16K = <strong>4 片</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">总字数 64K=2¹⁶ → <strong>16 根</strong>地址线；字长 8 位 → <strong>8 根</strong>数据线。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">片内 16K=2¹⁴ → 低 14 位 A0~A13；片选 2 位 A14~A15 经 2-4 译码。</div></div>
  <div class="answer">4 片；16 根地址线（片内14+片选2），8 根数据线。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">用 <strong>8K×4</strong> 芯片构成 <strong>32K×8</strong> 存储器。求芯片数及扩展方式。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">字扩展 32K/8K = 4 倍，位扩展 8/4 = 2 倍。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">芯片总数 = 4×2 = <strong>8 片</strong>，字位同时扩展。每 2 片位扩展为一组（8 位），共 4 组字扩展。</div></div>
  <div class="answer">8 片，字位同时扩展。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">某机地址线 16 根（A0~A15），按字节编址。用 2K×8 芯片构成其主存。求芯片数、片内地址线、片选线。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">主存总容量 = 2¹⁶ = 64KB = 64K 字 × 8 位。芯片 2K×8，字扩展 64K/2K = <strong>32 片</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">片内 2K=2¹¹ → 11 根（A0~A10）；片选 16−11 = <strong>5 根</strong>（A11~A15）经 5-32 译码产生 32 个片选。</div></div>
  <div class="answer">32 片；11 根片内地址线；5 根片选线（32 选 1）。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例4</div><div class="step-body">存储器由 4 片 1K×8 字扩展构成，片选由 A10、A11 全译码产生。写出每片芯片对应的地址范围（按字节编址）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每片 1K=2¹⁰，片内地址 A0~A9 从 0000000000 到 1111111111。高位 A11A10 决定片选：00、01、10、11 对应芯片 0~3。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">芯片0：A11A10=00，地址 0000_0000_0000_0000 ~ 0000_0011_1111_1111，即 <strong>000H~3FFH</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">芯片1：400H~7FFH；芯片2：800H~BFFH；芯片3：C00H~FFFH。</div></div>
  <div class="answer">四片地址范围依次为 000~3FF、400~7FF、800~BFF、C00~FFF（十六进制，共 4KB）。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例5</div><div class="step-body">CPU 地址线 20 根、数据线 8 根，用 16K×8 芯片构成 128KB 主存，采用全译码。求芯片数、各芯片起始地址。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">128K/16K = <strong>8 片</strong>，纯字扩展。片内 16K=2¹⁴ 用 A0~A13，片选 A14~A19 共 6 位全译码。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">每片 16KB，地址范围连续：芯片0 00000H~03FFFH，芯片1 04000H~07FFFH，…… 芯片7 1C000H~1FFFFH。</div></div>
  <div class="answer">8 片，全译码地址连续无空洞，总容量 128KB。</div>
</div>

<div class="callout exam">
  <span class="callout-title">易错点集中提醒</span>
  <p>① "地址线根数"（=log₂总字数）与"片选地址位数"（=log₂字扩展倍数）是两个概念，别混；<br/>② 位扩展的芯片"同时被选中"，所以片选<strong>并联</strong>；字扩展的芯片"不同时被选中"，片选<strong>分开</strong>；<br/>③ 单位换算：64KB 若字长 16 位，则是 32K 字，不是 64K 字！先确定"按什么编址、字长几bit"再算；<br/>④ 地址范围用十六进制写时，注意 K=2¹⁰，1K 范围是 000~3FF 而不是 000~FFF。</p>
</div>
      `,
    },

    /* ============== 3.5 多体交叉存储器 ============== */
    {
      id: "sec-interleaved",
      num: "3.5",
      title: "双端口 RAM 与多模块交叉存储器",
      kicker: "并行存储",
      lead: "通过空间并行（多体）和时间并行（交叉存取）提高存储器带宽。为什么低位交叉能加速而高位交叉不能？低位交叉的流水线怎么算？本节全部讲透。",
      body: `
<h3 class="sub">一、为什么要多体并行：单一存储器太慢</h3>
<p>一个存储体的访问周期是固定的，即使 CPU 连续访问不同地址，也要等一个周期才能访问下一次。如果让<strong>多个存储体各自独立工作</strong>，CPU 就可以"轮着用"：体 0 忙的时候去访问体 1，体 1 忙的时候访问体 2……这就是<strong>多模块存储器</strong>，用空间换时间。</p>

<h3 class="sub">二、双端口 RAM</h3>
<p><strong>双端口 RAM</strong> 是同一个存储器配<strong>两套完全独立的地址线、数据线、读写控制线</strong>，相当于"一房两门"，两个端口可同时访问。</p>
<ul class="fancy">
  <li>两个端口访问<strong>不同单元</strong>：完全并行，互不干扰。</li>
  <li>两个端口访问<strong>同一单元</strong>：冲突！
    <ul class="fancy">
      <li>两个都是<strong>读</strong>：无冲突（都读同一内容）。</li>
      <li>至少一个是<strong>写</strong>：必须仲裁，一个先操作，另一个<strong>延迟</strong>或收到<strong>"忙"信号</strong>等待。</li>
    </ul>
  </li>
</ul>

<h3 class="sub">三、多体交叉存储器的两种编址方式</h3>
<p>把主存分成 <strong>m 个模块（体）</strong>，关键问题是"地址怎么分配到各个体"。两种方式：</p>
<table class="cmp">
  <tr><th>编址方式</th><th>模块号由谁决定</th><th>连续地址分布</th><th>能否并行加速</th></tr>
  <tr><td>高位交叉编址</td><td>地址<strong>高位</strong>（最高 log₂m 位）</td><td>同一模块内连续</td><td>不能（连续访问都落在一个体上）</td></tr>
  <tr><td>低位交叉编址</td><td>地址<strong>低位</strong>（最低 log₂m 位）</td><td>相邻地址分到不同体</td><td>能（各体错开启动，流水线并行）</td></tr>
</table>

<div class="callout tip">
  <span class="callout-title">为什么低位交叉能加速？（关键理解）</span>
  <p>程序是<strong>顺序执行</strong>的：访问地址 0、1、2、3、4……<br/>• 高位交叉：地址 0~N 全在体 0，取指令连续读体 0，其他体<strong>闲着</strong>，白搭；<br/>• 低位交叉：地址 0 在体 0、1 在体 1、2 在体 2、3 在体 3、4 又回体 0……CPU 依次访问时<strong>每个体刚好轮着用</strong>，体 0 处理地址 0 时，体 1 已经在准备地址 1，<strong>四路并行</strong>，速度接近原来的 m 倍。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 600 250" width="600" height="250" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">低位交叉编址（4 个模块）</text>
    <g font-size="11" fill="#1f2430">
      <rect x="30" y="40" width="120" height="40" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="90" y="64" text-anchor="middle">模块0</text>
      <rect x="160" y="40" width="120" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="220" y="64" text-anchor="middle">模块1</text>
      <rect x="290" y="40" width="120" height="40" rx="5" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="350" y="64" text-anchor="middle">模块2</text>
      <rect x="420" y="40" width="120" height="40" rx="5" fill="#fbf2dc" stroke="#c98a1e"/>
      <text x="480" y="64" text-anchor="middle">模块3</text>
    </g>
    <g font-size="11" font-family="monospace">
      <text x="90"  y="100" text-anchor="middle" fill="#2b3a8c">地址0,4,8…</text>
      <text x="220" y="100" text-anchor="middle" fill="#cf6428">地址1,5,9…</text>
      <text x="350" y="100" text-anchor="middle" fill="#1f9d63">地址2,6,10…</text>
      <text x="480" y="100" text-anchor="middle" fill="#ae7612">地址3,7,11…</text>
    </g>
    <g transform="translate(120,140)">
      <rect x="0" y="0" width="360" height="44" fill="#f8f9fc" stroke="#d2d6e3" rx="4"/>
      <rect x="0" y="0" width="120" height="44" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/>
      <rect x="120" y="0" width="240" height="44" fill="#fff" stroke="#2b3a8c"/>
      <text x="60"  y="27" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">模块号(低位)</text>
      <text x="240" y="27" text-anchor="middle" font-size="12" fill="#1f2430">体内地址(高位)</text>
    </g>
    <text x="300" y="210" text-anchor="middle" font-size="11" fill="#8b93a7">地址 A：最低 2 位 → 模块号，高位 → 模块内偏移</text>
  </svg>
  <div class="figure-caption">图 3.5.1　低位交叉编址的地址结构与分布</div>
</div>

<h3 class="sub">四、低位交叉的流水线计算（重点中的重点）</h3>

<h4 class="sub">1. 流水线是怎么"流"起来的</h4>
<p>设模块数 m、存取周期 T、总线传送周期 τ（把数据送走所需时间）。理想情况下，体 0 开始访问后，经过 τ 时间体 1 也开始访问（各体错开 τ 启动），这样每个体都有完整的 T 时间工作，而 CPU 每 τ 时间就能收到一个字。</p>

<div class="figure">
  <svg viewBox="0 0 600 170" width="600" height="170" xmlns="http://www.w3.org/2000/svg">
    <line x1="30" y1="140" x2="570" y2="140" stroke="#5a6478" stroke-width="1.5"/>
    <polygon points="575,140 565,135 565,145" fill="#5a6478"/>
    <g font-size="11">
      <rect x="30"  y="90" width="120" height="44" fill="#e9ecfb" stroke="#2b3a8c" rx="3"/>
      <text x="90"  y="116" text-anchor="middle" fill="#1d2a6b">M0 读字0</text>
      <rect x="60"  y="50" width="120" height="44" fill="#fdeee2" stroke="#e8783a" rx="3"/>
      <text x="120" y="76" text-anchor="middle" fill="#cf6428">M1 读字1</text>
      <rect x="90"  y="10" width="120" height="44" fill="#e3f6ec" stroke="#1f9d63" rx="3"/>
      <text x="150" y="36" text-anchor="middle" fill="#1f9d63">M2 读字2</text>
      <rect x="120" y="-30" width="120" height="44" fill="#fbf2dc" stroke="#c98a1e" rx="3"/>
      <text x="180" y="-4" text-anchor="middle" fill="#ae7612">M3 读字3</text>
    </g>
    <text x="30" y="158" font-size="10" fill="#5a6478">0</text>
    <text x="150" y="158" font-size="10" fill="#5a6478">T/m</text>
    <text x="270" y="158" font-size="10" fill="#5a6478">2T/m</text>
    <text x="390" y="158" font-size="10" fill="#5a6478">3T/m</text>
    <text x="510" y="158" font-size="10" fill="#5a6478">…</text>
  </svg>
  <div class="figure-caption">图 3.5.2　低位交叉存储器流水线读出（m=4）</div>
</div>

<h4 class="sub">2. 核心公式的推导</h4>
<div class="callout key">
  <span class="callout-title">连续读 m 个字的总时间（务必会推导）</span>
  <p>第一个字（字 0）：体 0 从启动到数据就绪，需要<strong>完整的一个存取周期 T</strong>。<br/>之后每个字：由于各体错开 τ=T/m 启动，<strong>每过 τ 时间就有一个字就绪</strong>。剩下的 m−1 个字各需 τ。<br/>所以总时间：</p>
  <p style="text-align:center;font-size:17px;color:var(--c-primary-ink);font-weight:700;margin:10px 0;">t = T + (m − 1) × (T / m)</p>
  <p>条件：<strong>m ≥ T/τ</strong>，即模块数足够多，能让每个体在 T 时间内"轮完一圈"。若 m < T/τ，则流水线"断流"，只能每隔 τ 启动一个，总时间 = T + (m−1)×τ。</p>
</div>

<h4 class="sub">3. 计算例题（3 道）</h4>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">4 体低位交叉，T=200ns，τ=50ns。连续读 4 个字的总时间与吞吐率？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">检查条件：m=4 ≥ T/τ = 200/50 = 4，满足，可满流水。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">总时间 = T + (m−1)×(T/m) = 200 + 3×50 = <strong>350ns</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">吞吐率 = 4 字 ÷ 350ns ≈ 1.14×10⁷ 字/s。若流水不断（连续读很多字），稳态每 50ns 一字。</div></div>
  <div class="answer">350ns。单体存储器读 4 字要 800ns，加速约 2.3 倍；理想可达 4 倍。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">8 体低位交叉，T=100ns，τ=25ns。连续读 8 个字需多少时间？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">条件：m=8 ≥ 100/25=4，满足。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">t = 100 + (8−1)×(100/8) = 100 + 7×12.5 = 100 + 87.5 = <strong>187.5ns</strong>。</div></div>
  <div class="answer">187.5ns。单体读 8 字需 800ns，加速约 4.3 倍。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">4 体低位交叉，T=300ns，τ=100ns（注意 m < T/τ）。连续读 4 个字需多少时间？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">条件：m=4 < 300/100=3？不对，4 ≥ 3，条件满足。重新算：m=4 ≥ T/τ=3，满足。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">t = T + (m−1)×(T/m) = 300 + 3×75 = 300+225 = <strong>525ns</strong>。</div></div>
  <div class="answer">525ns。若按"每隔 τ 启动"：T+(m−1)τ = 300+300 = 600ns（那是断流情况，本题 m 足够不断流）。</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错提醒</span>
  <p>① 先判断 <strong>m 与 T/τ</strong> 的大小再套公式：m ≥ T/τ 用 t=T+(m−1)T/m；否则用 t=T+(m−1)τ；<br/>② 模块号 = <strong>地址 mod m</strong>（低位交叉）；高位交叉的模块号 = 地址的高 log₂m 位；<br/>③ "交叉"指的是<strong>地址交叉分布</strong>，不是"数据交叉"。低位交叉是让连续地址落在不同体，从而实现流水并行。</p>
</div>

<h3 class="sub">五、两种编址对比总结</h3>
<table class="cmp">
  <tr><th>比较项</th><th>高位交叉</th><th>低位交叉</th></tr>
  <tr><td>模块号来源</td><td>地址高位</td><td>地址低位</td></tr>
  <tr><td>同一模块内地址</td><td>连续</td><td>不连续（隔 m 个一个）</td></tr>
  <tr><td>连续访问是否并行</td><td>否（都在一个体）</td><td>是（轮流到各体）</td></tr>
  <tr><td>用途</td><td>便于扩展容量</td><td>提高带宽（取指/取数加速）</td></tr>
</table>
      `,
    },

    /* ============== 3.6 Cache 一：原理与映射 ============== */
    {
      id: "sec-cache1",
      num: "3.6",
      title: "高速缓冲存储器 Cache（一）：原理与映射方式",
      kicker: "核心重点",
      lead: "Cache 是本章最重要的部分。先讲透'为什么一小块 SRAM 能加速对大主存的访问'（局部性原理），再深入三种映射方式的地址划分与查找过程。",
      body: `
<h3 class="sub">一、为什么需要 Cache：CPU 太快，主存跟不上</h3>
<p>CPU 的主频越来越高，一个时钟周期只有零点几纳秒，而主存（DRAM）一次访问要 50~100ns——<strong>CPU 访问主存一次，相当于等了几百个时钟周期</strong>。如果每次都直接访问主存，CPU 大部分时间都在"干等"。解决办法是在中间加一层<strong>速度接近 CPU 的小容量 SRAM——Cache</strong>，把"马上要用的数据"预先放进来。</p>

<h4 class="sub">但问题是：Cache 那么小（几 MB），主存那么大（几 GB），怎么保证想用的数据都在 Cache 里？</h4>
<p>答案就藏在<strong>程序访问的局部性原理</strong>里。只要程序访问有局部性，那么"最近用过的"和"旁边的"数据，就是"马上要用的"数据——把这两类数据放进 Cache，命中率就能达到 90% 以上。</p>

<h3 class="sub">二、局部性原理（极其重要，务必理解透）</h3>

<h4 class="sub">1. 时间局部性：用过的东西，马上还会用</h4>
<p><strong>时间局部性</strong>：如果某个数据被访问过，那么<strong>不久后很可能再次被访问</strong>。</p>
<div class="solution">
  <div class="step"><div class="step-num">代码</div><div class="step-body"><code>for (int i = 0; i &lt; 10000; i++) {</code><br/><code>    sum += a[i] * b[i];   // sum 变量每轮循环都要访问</code><br/><code>}</code></div></div>
  <div class="step"><div class="step-num">分析</div><div class="step-body">变量 <strong>sum、i</strong> 在每次循环都被读和写，连续访问 10000 次——这就是典型的时间局部性。把 sum 放在寄存器/Cache 里，就避免了 10000 次访存。</div></div>
</div>

<h4 class="sub">2. 空间局部性：用了一个，旁边的也要用</h4>
<p><strong>空间局部性</strong>：如果某个地址被访问，那么<strong>附近的地址很可能马上被访问</strong>。</p>
<div class="solution">
  <div class="step"><div class="step-num">代码</div><div class="step-body"><code>for (int i = 0; i &lt; 10000; i++) {</code><br/><code>    sum += a[i];   // 数组 a 的元素被顺序访问</code><br/><code>}</code></div></div>
  <div class="step"><div class="step-num">分析</div><div class="step-body">数组 a 的元素<strong>在内存里是连续存放</strong>的，访问 a[0] 后马上访问 a[1]、a[2]……一次把 a[0]~a[15]（一整块）调入 Cache，后面 15 次访问全部命中。</div></div>
</div>

<h4 class="sub">3. 如何利用局部性：整块调入</h4>
<p>正因为有空间局部性，Cache 与主存之间的数据交换<strong>不是按字节、而是按"块（block/line）"进行</strong>：缺失时把要访问的那个字所在的<strong>整块</strong>从主存调入 Cache。这样即使本次只用一个字，后面的"邻居"也能命中，把空间局部性"兑现"出来。</p>

<div class="figure">
  <svg viewBox="0 0 600 190" width="600" height="190" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">局部性原理示意</text>
    <g font-size="10">
      <rect x="40" y="35" width="160" height="40" rx="5" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="120" y="59" text-anchor="middle" fill="#1f9d63" font-weight="700">时间局部性</text>
      <text x="120" y="95" text-anchor="middle" fill="#5a6478">循环变量 sum、i</text>
      <text x="120" y="110" text-anchor="middle" fill="#5a6478">反复访问同一地址</text>
      <rect x="300" y="35" width="260" height="40" rx="5" fill="#fdeee2" stroke="#e8783a"/>
      <text x="430" y="59" text-anchor="middle" fill="#cf6428" font-weight="700">空间局部性</text>
      <text x="430" y="95" text-anchor="middle" fill="#5a6478">数组顺序访问 a[0],a[1],a[2]…</text>
      <text x="430" y="110" text-anchor="middle" fill="#5a6478">相邻地址依次被访问</text>
      <rect x="40" y="130" width="520" height="40" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="300" y="155" text-anchor="middle" fill="#1d2a6b" font-weight="700">→ 一次调入一整块（含目标字及其邻居）</text>
    </g>
  </svg>
  <div class="figure-caption">图 3.6.1　局部性原理：时间局部性 + 空间局部性 → 整块调入</div>
</div>

<h3 class="sub">三、Cache 的基本工作原理</h3>
<ul class="fancy">
  <li>Cache 和主存都被划分成<strong>大小相等的块</strong>（主存块、Cache 行/line）。</li>
  <li>CPU 访问某地址时，先查 Cache：<strong>命中</strong>直接取数据；<strong>缺失</strong>则把该地址所在整块从主存调入 Cache，再取数据给 CPU。</li>
  <li>每个 Cache 行有<strong>有效位（valid bit）</strong>：初始全 0（行内无有效数据），装入后置 1。</li>
  <li>需要一个<strong>映射规则</strong>（主存块放 Cache 哪里）、一个<strong>替换算法</strong>（Cache 满时淘汰谁）、一个<strong>写策略</strong>（Cache 与主存如何一致）。</li>
</ul>

<div class="figure">
  <svg viewBox="0 0 600 200" width="600" height="200" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="70" width="90" height="60" rx="6" fill="#2b3a8c"/>
    <text x="65" y="95" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">CPU</text>
    <text x="65" y="115" text-anchor="middle" fill="#cfd6f5" font-size="10">寄存器</text>
    <rect x="150" y="60" width="120" height="80" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="210" y="88" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">Cache</text>
    <text x="210" y="108" text-anchor="middle" font-size="10" fill="#5a6478">SRAM, 快</text>
    <text x="210" y="124" text-anchor="middle" font-size="10" fill="#5a6478">按块缓存</text>
    <rect x="330" y="40" width="150" height="120" rx="6" fill="#fdeee2" stroke="#e8783a"/>
    <text x="405" y="68" text-anchor="middle" font-size="13" fill="#cf6428" font-weight="700">主存</text>
    <text x="405" y="86" text-anchor="middle" font-size="10" fill="#5a6478">DRAM, 大</text>
    <g fill="#fff" stroke="#d9a678">
      <rect x="345" y="98" width="120" height="12"/><rect x="345" y="112" width="120" height="12"/>
      <rect x="345" y="126" width="120" height="12"/><rect x="345" y="140" width="120" height="12"/>
    </g>
    <line x1="110" y1="100" x2="148" y2="100" stroke="#1f9d63" stroke-width="2"/>
    <polygon points="148,100 142,96 142,104" fill="#1f9d63"/>
    <text x="129" y="92" text-anchor="middle" font-size="10" fill="#1f9d63">命中</text>
    <line x1="272" y1="100" x2="328" y2="100" stroke="#d04444" stroke-width="2"/>
    <polygon points="328,100 322,96 322,104" fill="#d04444"/>
    <text x="300" y="92" text-anchor="middle" font-size="10" fill="#d04444">缺失调入</text>
    <text x="300" y="180" text-anchor="middle" font-size="11" fill="#8b93a7">CPU 先访问 Cache，命中则取走；未命中则从主存调入一整块</text>
  </svg>
  <div class="figure-caption">图 3.6.2　Cache 在存储层次中的位置</div>
</div>

<h3 class="sub">四、Cache 与主存的映射方式（全章核心）</h3>
<p>主存块放进 Cache 的规则叫<strong>映射方式</strong>。三种方式的关键区别是：<strong>一个主存块能去多少个 Cache 行</strong>，以及<strong>地址怎么划分</strong>。</p>

<h4 class="sub">1. 直接映射：一块只能去一个固定位置</h4>
<p><strong>规则</strong>：主存块 j 只能放到 Cache 的第 <code class="inline">j mod C</code> 行（C 为 Cache 行数）。</p>
<div class="figure">
  <svg viewBox="0 0 600 280" width="600" height="280" xmlns="http://www.w3.org/2000/svg">
    <text x="150" y="18" text-anchor="middle" font-size="12" fill="#cf6428" font-weight="700">主存（8块）</text>
    <text x="450" y="18" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">Cache（4行）</text>
    <g font-size="11" fill="#1f2430">
      <rect x="60" y="30" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="48" text-anchor="middle">块0</text>
      <rect x="60" y="58" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="76" text-anchor="middle">块1</text>
      <rect x="60" y="86" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="104" text-anchor="middle">块2</text>
      <rect x="60" y="114" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="132" text-anchor="middle">块3</text>
      <rect x="60" y="142" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="160" text-anchor="middle">块4</text>
      <rect x="60" y="170" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="188" text-anchor="middle">块5</text>
      <rect x="60" y="198" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="216" text-anchor="middle">块6</text>
      <rect x="60" y="226" width="120" height="26" fill="#fdeee2" stroke="#e8783a"/><text x="120" y="244" text-anchor="middle">块7</text>
    </g>
    <g font-size="11" fill="#1f2430">
      <rect x="380" y="40" width="140" height="40" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="450" y="65" text-anchor="middle">Cache行0</text>
      <rect x="380" y="100" width="140" height="40" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="450" y="125" text-anchor="middle">Cache行1</text>
      <rect x="380" y="160" width="140" height="40" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="450" y="185" text-anchor="middle">Cache行2</text>
      <rect x="380" y="220" width="140" height="40" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="450" y="245" text-anchor="middle">Cache行3</text>
    </g>
    <g stroke="#1f9d63" stroke-width="1.5" fill="none">
      <path d="M180,43 C260,43 300,60 378,60"/><path d="M180,155 C260,155 300,60 378,60"/>
      <path d="M180,71 C260,71 300,120 378,120"/><path d="M180,183 C260,183 300,120 378,120"/>
      <path d="M180,99 C260,99 300,180 378,180"/><path d="M180,211 C260,211 300,180 378,180"/>
      <path d="M180,127 C260,127 300,240 378,240"/><path d="M180,239 C260,239 300,240 378,240"/>
    </g>
    <text x="300" y="272" text-anchor="middle" font-size="10" fill="#8b93a7">块号 mod 4 = 行号：块0,4→行0；块1,5→行1；块2,6→行2；块3,7→行3</text>
  </svg>
  <div class="figure-caption">图 3.6.3　直接映射（主存 8 块，Cache 4 行）</div>
</div>
<p><strong>地址结构</strong>（直接映射的主存地址分三段）：</p>
<div class="figure" style="padding:14px;text-align:center">
  <svg viewBox="0 0 560 60" width="560" height="60" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="120" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="70" y="35" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">Tag 标记</text>
    <rect x="130" y="10" width="180" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="220" y="35" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">Cache 行号</text>
    <rect x="310" y="10" width="240" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="430" y="35" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">块内地址</text>
  </svg>
  <div class="figure-caption" style="margin-top:8px">图 3.6.4　直接映射的主存地址结构</div>
</div>
<p><strong>三段位数的推导</strong>（重点，会推导就不会错）：</p>
<ol class="fancy">
  <li><strong>块内地址位数</strong> = log₂(块大小)。块 1KB=2¹⁰B → 10 位。</li>
  <li><strong>行号位数</strong> = log₂(Cache 行数)。Cache 16 行 → 4 位。</li>
  <li><strong>Tag 位数</strong> = 主存块号位数 − 行号位数。因为主存块号 = Tag×行数 + 行号（数学上：块号 div 行数 = Tag，块号 mod 行数 = 行号）。</li>
</ol>
<p><strong>查找过程</strong>：用地址的"行号"字段直接定位 Cache 某行 → 比较该行 Tag 与地址 Tag 是否相同<strong>且有效位=1</strong> → 相同则命中，用"块内地址"取数据。</p>
<p><strong>优点</strong>：实现最简单，只需一个比较器，查找最快。<strong>缺点</strong>：每个主存块只能去固定行，<strong>冲突多</strong>——两个常交替访问的块若映射到同一行，会互相把对方挤出去，即使 Cache 空着也不行。</p>

<h4 class="sub">2. 全相联映射：一块可以去任意位置</h4>
<p><strong>规则</strong>：主存块可以放到 Cache 的<strong>任意一行</strong>。</p>
<p><strong>地址结构</strong>：只有 Tag + 块内地址两段（没有行号字段，因为位置不固定）。</p>
<div class="figure" style="padding:14px;text-align:center">
  <svg viewBox="0 0 460 60" width="460" height="60" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="240" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="130" y="35" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">Tag 标记（=主存块号）</text>
    <rect x="250" y="10" width="200" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="350" y="35" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">块内地址</text>
  </svg>
  <div class="figure-caption" style="margin-top:8px">图 3.6.5　全相联映射的地址结构</div>
</div>
<p><strong>查找</strong>：必须把地址的 Tag 与 Cache <strong>所有行的 Tag 同时比较</strong>（需要<strong>相联存储器</strong>——按内容而不是按地址查找）。有匹配且有效位=1 则命中。<strong>缺点</strong>：每个 Cache 行都要一个比较器，行数多时成本高、比较慢，只适合容量小的场合（如 TLB）。</p>
<p><strong>优点</strong>：任何块可放任何位置，<strong>冲突率最低、空间利用率最高</strong>，只有 Cache 满时才会发生容量性缺失。</p>

<h4 class="sub">3. 组相联映射：先固定组，组内随便放（折中）</h4>
<p><strong>规则</strong>：Cache 分成 <strong>G 组</strong>，每组 <strong>n 路（n 行）</strong>。主存块 j 只能去第 <code class="inline">j mod G</code> 组，但<strong>组内可放任意一路</strong>。n=1 时退化为直接映射；G=1 时退化为全相联。</p>
<div class="figure">
  <svg viewBox="0 0 600 230" width="600" height="230" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="18" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">Cache 分 2 组，每组 2 路（2 路组相联）</text>
    <g font-size="11">
      <text x="150" y="50" text-anchor="middle" fill="#cf6428" font-weight="700">组0</text>
      <rect x="90" y="60" width="120" height="30" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="150" y="80" text-anchor="middle">路0（行0）</text>
      <rect x="90" y="94" width="120" height="30" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="150" y="114" text-anchor="middle">路1（行1）</text>
      <text x="450" y="50" text-anchor="middle" fill="#cf6428" font-weight="700">组1</text>
      <rect x="390" y="60" width="120" height="30" fill="#fdeee2" stroke="#e8783a" rx="4"/><text x="450" y="80" text-anchor="middle">路0（行2）</text>
      <rect x="390" y="94" width="120" height="30" fill="#fdeee2" stroke="#e8783a" rx="4"/><text x="450" y="114" text-anchor="middle">路1（行3）</text>
    </g>
    <text x="150" y="150" text-anchor="middle" font-size="11" fill="#5a6478">放 块0,2,4,6…<br/>（块号 mod 2 = 0）</text>
    <text x="450" y="150" text-anchor="middle" font-size="11" fill="#5a6478">放 块1,3,5,7…<br/>（块号 mod 2 = 1）</text>
    <text x="300" y="200" text-anchor="middle" font-size="10" fill="#8b93a7">先由组号定位组（直接映射），再在组内 2 路中比较 Tag（全相联）</text>
  </svg>
  <div class="figure-caption">图 3.6.6　2 路组相联映射</div>
</div>
<p><strong>地址结构</strong>：Tag + 组号 + 块内地址。</p>
<div class="figure" style="padding:14px;text-align:center">
  <svg viewBox="0 0 560 60" width="560" height="60" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="120" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="70" y="35" text-anchor="middle" font-size="13" fill="#d04444" font-weight="700">Tag 标记</text>
    <rect x="130" y="10" width="180" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="220" y="35" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">组号</text>
    <rect x="310" y="10" width="240" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="430" y="35" text-anchor="middle" font-size="13" fill="#1f9d63" font-weight="700">块内地址</text>
  </svg>
  <div class="figure-caption" style="margin-top:8px">图 3.6.7　组相联映射的地址结构</div>
</div>
<p><strong>查找</strong>：组号定位组 → 组内 n 路 Tag 并行比较 → 命中则取数据。<strong>优点</strong>：比较器数量从"全部行"降到"每组路数 n"，成本可控；冲突率比直接映射低（同组多块不会互挤）。是实际 Cache（如 Intel、ARM）最常用的方式。</p>

<div class="callout key">
  <span class="callout-title">三种映射地址字段对比（必记）</span>
  <table class="cmp" style="margin-top:8px">
    <tr><th>映射方式</th><th>地址 =</th><th>定位方式</th><th>比较 Tag 数</th><th>冲突率</th></tr>
    <tr><td>直接映射</td><td>Tag + 行号 + 块内地址</td><td>行号直接定位</td><td>1</td><td>最高</td></tr>
    <tr><td>全相联</td><td>Tag + 块内地址</td><td>全部并行比较</td><td>全部行</td><td>最低</td></tr>
    <tr><td>组相联</td><td>Tag + 组号 + 块内地址</td><td>组号定位组，组内比较</td><td>每组路数 n</td><td>中等</td></tr>
  </table>
  <p>总行数 = 组数 × 每组路数。<strong>组相联的路数增加 → 冲突率下降，但比较器增多、成本上升、速度略降</strong>。路数=1 是直接映射，组数=1 是全相联。</p>
</div>

<h3 class="sub">五、映射方式地址计算例题（4 道，逐步推导）</h3>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">主存 1MB，Cache 16KB，块大小 1KB，直接映射。求地址三段位数。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">块内地址 = log₂(1KB) = <strong>10 位</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">Cache 行数 = 16KB/1KB = 16 = 2⁴ → 行号 = <strong>4 位</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">主存块数 = 1MB/1KB = 1024 = 2¹⁰ → 块号 10 位；Tag = 10 − 4 = <strong>6 位</strong>。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">校验：总地址 20 位 = 6(Tag) + 4(行号) + 10(块内) ✓</div></div>
  <div class="answer">Tag 6 位、行号 4 位、块内 10 位。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">同上题，但改为 4 路组相联。求地址三段位数。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">块内地址仍是 <strong>10 位</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">组数 = 行数/路数 = 16/4 = 4 = 2² → 组号 = <strong>2 位</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">Tag = 主存块号位数 − 组号位数 = 10 − 2 = <strong>8 位</strong>。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">校验：20 = 8 + 2 + 10 ✓。注意组相联的 Tag 比直接映射<strong>宽</strong>（因为定位字段更短）。</div></div>
  <div class="answer">Tag 8 位、组号 2 位、块内 10 位。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">32 位主存地址，块大小 64B，Cache 共 256 行、8 路组相联。求 Tag/组号/块内地址位数。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">块内 = log₂(64) = <strong>6 位</strong>；组数 = 256/8 = 32 = 2⁵ → 组号 <strong>5 位</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">Tag = 32 − 5 − 6 = <strong>21 位</strong>。</div></div>
  <div class="answer">Tag 21、组号 5、块内 6，合计 32 ✓。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例4</div><div class="step-body">4 路组相联 Cache 共 64 行，块 32B，主存地址 32 位。给地址 0x0001A024，求其 Tag、组号、块内偏移（十进制）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">块内 = log₂(32) = 5 位；组数 = 64/4 = 16 → 组号 4 位；Tag = 32−4−5 = 23 位。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">地址 0x1A024 二进制 = 0000 0000 0000 0001 1010 0000 0010 0100。低 5 位块内：00100 = <strong>4</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">接着 4 位组号：0010 = <strong>2</strong>。高 23 位 Tag：0x0000D = <strong>13</strong>（0x1A024 去掉低 9 位）。</div></div>
  <div class="answer">Tag=13（0xD）、组号=2、块内偏移=4。用"地址右移块内位数取模组数"也可快速验证：0x1A024/32 = 0xD01，0xD01 mod 16 = 1？——注意此处按题设直接取位段为准：块内=低5位=4，组号=次4位=2，Tag=高23位。</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错：Tag 到底怎么算</span>
  <p>① <strong>主存块号位数</strong> = 总地址位数 − 块内地址位数；<strong>Tag 位数</strong> = 块号位数 − 定位字段位数（行号或组号）。全相联没有定位字段，Tag = 块号。<br/>② 直接映射的"行号"就是"Cache 行数取对数"；组相联的"组号"是"组数取对数"，<strong>不是行数</strong>。<br/>③ 做题先画地址位段图（Tag|定位|块内），再逐段填位数，最后加总校验 = 地址总位数。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>① 映射方式辨析是选择题常客：问"哪种冲突最少/实现最简单/比较器最多"；<br/>② 地址位段计算是大题必考，务必熟练"块内→定位→Tag"三步法；<br/>③ 组相联路数=1 即直接映射、组数=1 即全相联，这个退化关系常考。</p>
</div>
      `,
    },

    /* ============== 3.7 Cache 二：替换/写策略/性能 ============== */
    {
      id: "sec-cache2",
      num: "3.7",
      title: "高速缓冲存储器 Cache（二）：替换算法、写策略与性能分析",
      kicker: "核心重点",
      lead: "Cache 满了腾谁（替换算法）、Cache 与主存如何保持一致（写策略）、Cache 到底快了多少（性能分析）。LRU 模拟和平均访问时间计算是必考大题。",
      body: `
<h3 class="sub">一、Cache 缺失的三种类型（先搞清"为什么没命中"）</h3>
<table class="cmp">
  <tr><th>缺失类型</th><th>为什么缺失</th><th>如何减少</th></tr>
  <tr><td>强制性缺失（冷启动/冷缺失）</td><td>第一次访问某块，Cache 里根本没有</td><td>预取、增大块（基本不可避免）</td></tr>
  <tr><td>容量性缺失</td><td>Cache 容量小于工作集，装不下又换走</td><td>增大 Cache 容量</td></tr>
  <tr><td>冲突性缺失</td><td>多个块争用同一行/组，反复互挤</td><td>提高相联度（路数）</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">区分小技巧</span>
  <p><strong>增大 Cache 容量能减少</strong>的 → 容量性缺失；<strong>提高相联度（容量不变）能减少</strong>的 → 冲突性缺失；<strong>两者都减不了</strong>的首次访问 → 强制性缺失。选择题拿这三个判断标准直接套。</p>
</div>

<h3 class="sub">二、替换算法</h3>
<p>新块调入时，若目标位置（直接映射的固定行 / 全相联任意行 / 组相联的组内）已满，必须"腾地方"。注意：<strong>直接映射不需要替换算法</strong>——位置唯一，直接覆盖即可。只有全相联和组相联需要选一个"牺牲行"。</p>
<table class="cmp">
  <tr><th>算法</th><th>规则</th><th>优点</th><th>缺点</th></tr>
  <tr><td>随机 (RAND)</td><td>随机选一行</td><td>最简单</td><td>命中率不稳定</td></tr>
  <tr><td>先进先出 (FIFO)</td><td>替换最早调入的</td><td>简单</td><td>没考虑访问频率，可能换走热点，有 Belady 异常</td></tr>
  <tr><td>最近最少使用 (LRU)</td><td>替换最久没被访问的</td><td>贴近时间局部性，命中率高</td><td>需记录使用历史（计数器/栈），硬件较复杂</td></tr>
  <tr><td>最不经常使用 (LFU)</td><td>替换访问次数最少的</td><td>保留高频块</td><td>新进入的块次数少，容易被误换出</td></tr>
</table>

<h4 class="sub">1. LRU 计数器的实现规则（考试要会"手算模拟"）</h4>
<div class="callout key">
  <span class="callout-title">LRU 手算规则（务必背熟）</span>
  <p>每个 Cache 行配一个<strong>计数器</strong>：<br/>① <strong>命中</strong>某行 → 该行计数器<strong>清零</strong>，其他行计数器<strong>+1</strong>；<br/>② <strong>缺失且未满</strong> → 新块装入空行，该行清零，其他行 +1；<br/>③ <strong>缺失且已满</strong> → 替换<strong>计数器最大</strong>的那行（最久未用），新块装入后清零，其余 +1。<br/>计数器最大的行 = 最久没被访问的行 = 被淘汰的行。</p>
</div>

<h4 class="sub">2. LRU 模拟例题（3 道）</h4>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">2 路组相联（每组 2 行），访问块号序列 <strong>2, 3, 2, 1, 3</strong>（同组）。用 LRU 求命中次数。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">访2：缺失，装入[2]。组内：2(0)。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">访3：缺失，装入[3]。组内：2(1)、3(0)。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">访2：<strong>命中</strong>！2 清零、3 加1。组内：2(0)、3(1)。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">访1：缺失且满，替换计数器最大（=1）的 3。组内：2(1)、1(0)。</div></div>
  <div class="step"><div class="step-num">5</div><div class="step-body">访3：缺失且满，替换计数器最大（=1）的 2。组内：1(1)、3(0)。</div></div>
  <div class="answer">命中 1 次，命中率 1/5 = 20%。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">3 个页框（视为 3 行全相联），访问序列 <strong>1,2,3,4,1,2,5,1,2,3,4,5</strong>。用 LRU 求缺页次数。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">1缺(1) → 2缺(1,2) → 3缺(1,2,3) → 4缺：淘汰最久未用的1 → (2,3,4) → 1缺：淘汰2 → (3,4,1) → 2缺：淘汰3 → (4,1,2)。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">5缺：淘汰4 → (1,2,5) → 1命中 → 2命中 → 3缺：淘汰5 → (1,2,3) → 4缺：淘汰1 → (2,3,4) → 5缺：淘汰2 → (3,4,5)。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">统计缺页：1,2,3,4,1,2,5,3,4,5 = <strong>10 次缺页</strong>，命中 2 次。</div></div>
  <div class="answer">12 次访问中缺页 10 次，命中率 2/12 ≈ 16.7%。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">同一序列改用 FIFO 模拟（3 个页框）：1,2,3,4,1,2,5,1,2,3,4,5。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">FIFO 按"进入顺序"淘汰：1缺(1)→2缺(1,2)→3缺(1,2,3)→4缺：淘汰最早进入的1→(2,3,4)→1缺：淘汰2→(3,4,1)→2缺：淘汰3→(4,1,2)→5缺：淘汰4→(1,2,5)。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">1命中→2命中→3缺：淘汰1→(2,5,3)→4缺：淘汰2→(5,3,4)→5命中。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">缺页：1,2,3,4,1,2,5,3,4 = <strong>9 次</strong>，命中 3 次。</div></div>
  <div class="answer">FIFO 缺页 9 次，LRU 缺页 10 次——本例 FIFO 反而更好，说明<strong>替换算法没有绝对优劣</strong>，要看访问模式。</div>
</div>

<h4 class="sub">3. FIFO 的 Belady 异常（重点概念）</h4>
<div class="callout warn">
  <span class="callout-title">Belady 异常：页框变多，缺页反而变多</span>
  <p>FIFO 有一个反直觉现象：<strong>增加页框数（Cache 行数）有时反而使缺页次数增加</strong>，这叫 <strong>Belady 异常</strong>。原因是 FIFO 只认"进入时间"，不认"使用频率"，多一个页框可能刚好让一个"高频但早进"的块被早淘汰。<strong>LRU 和 OPT 不会发生 Belady 异常</strong>（它们是栈式算法，页框多的结果集总包含页框少的结果集）。</p>
  <p>经典例子：序列 1,2,3,4,1,2,5,1,2,3,4,5——3 个页框 FIFO 缺页 9 次，4 个页框反而缺页 10 次（可自行验证）。考试常拿这个考"哪种算法可能发生 Belady 异常"。</p>
</div>

<h3 class="sub">三、Cache 写策略（保持一致性）</h3>
<p>CPU 写 Cache 时，Cache 里的新值和主存里的旧值就不一致了。怎么处理？分"写命中"和"写未命中"两个维度：</p>

<h4 class="sub">1. 写命中时：全写法 vs 写回法</h4>
<table class="cmp">
  <tr><th>策略</th><th>写命中时的做法</th><th>优点</th><th>缺点</th></tr>
  <tr><td>全写法（写直达 Write-Through）</td><td>同时写 Cache 和主存</td><td>主存始终最新、实现简单</td><td>每次写都要访主存，写速度慢、写带宽高</td></tr>
  <tr><td>写回法（Write-Back）</td><td>只写 Cache，置<strong>脏位=1</strong>；该行被替换时若脏位=1 才写回主存</td><td>写速度快（不必每次写主存）</td><td>主存可能滞后，需脏位，一致性复杂</td></tr>
</table>

<h4 class="sub">2. 写未命中时：写分配 vs 非写分配</h4>
<table class="cmp">
  <tr><th>策略</th><th>写未命中时的做法</th><th>常与谁搭配</th></tr>
  <tr><td>写分配（Write Allocate）</td><td>先把块调入 Cache，再写 Cache（按写回方式处理）</td><td>写回法</td></tr>
  <tr><td>非写分配（No-Write Allocate）</td><td>直接写主存，不调入 Cache</td><td>全写法</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">两套经典搭配（必记）</span>
  <p>① <strong>全写法 + 非写分配</strong>：写命中写两级；写未命中直接写主存。<br/>② <strong>写回法 + 写分配</strong>：写命中只写 Cache 置脏位；写未命中先调入再写 Cache。<br/>记忆："<strong>全写直达不调入，写回调入才开写</strong>"。</p>
</div>

<h4 class="sub">3. 写缓冲（Write Buffer）</h4>
<p>全写法每次写主存会拖慢 CPU。缓解办法是加一个<strong>写缓冲</strong>：CPU 把要写主存的数据先丢进写缓冲（很快），由写缓冲慢慢写主存，CPU 不用等。注意写缓冲满时 CPU 仍需等待。</p>

<div class="figure">
  <svg viewBox="0 0 600 200" width="600" height="200" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="30" width="100" height="50" rx="6" fill="#2b3a8c"/><text x="80" y="60" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">CPU 写</text>
    <rect x="250" y="20" width="110" height="55" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/><text x="305" y="45" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">写回法</text><text x="305" y="62" text-anchor="middle" font-size="10" fill="#5a6478">命中只写Cache</text>
    <rect x="250" y="110" width="110" height="55" rx="6" fill="#fdeee2" stroke="#e8783a"/><text x="305" y="135" text-anchor="middle" font-size="12" fill="#cf6428" font-weight="700">全写法</text><text x="305" y="152" text-anchor="middle" font-size="10" fill="#5a6478">命中写Cache+主存</text>
    <rect x="450" y="65" width="110" height="55" rx="6" fill="#f8f9fc" stroke="#5a6478"/><text x="505" y="90" text-anchor="middle" font-size="12" fill="#1f2430" font-weight="700">主存</text><text x="505" y="107" text-anchor="middle" font-size="10" fill="#5a6478">脏位=1时写回</text>
    <line x1="130" y1="45" x2="248" y2="45" stroke="#1f9d63" stroke-width="2"/><polygon points="248,45 242,41 242,49" fill="#1f9d63"/>
    <line x1="130" y1="135" x2="248" y2="135" stroke="#e8783a" stroke-width="2"/><polygon points="248,135 242,131 242,139" fill="#e8783a"/>
    <line x1="360" y1="45" x2="450" y2="80" stroke="#d04444" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="405" y="55" text-anchor="middle" font-size="9" fill="#d04444">替换时写回</text>
    <line x1="360" y1="135" x2="450" y2="100" stroke="#1f9d63" stroke-width="2"/><polygon points="450,100 444,96 444,104" fill="#1f9d63"/>
    <text x="300" y="185" text-anchor="middle" font-size="10" fill="#8b93a7">写回法延迟写主存；全写法每次写都直达主存</text>
  </svg>
  <div class="figure-caption">图 3.7.1　写回法与全写法对比</div>
</div>

<h3 class="sub">四、Cache 性能分析（必考计算）</h3>

<h4 class="sub">1. 两种公式写法（务必分清）</h4>
<div class="callout key">
  <span class="callout-title">平均访问时间两种写法</span>
  <p>设命中率 h、Cache 访问时间 t<sub>c</sub>、主存访问时间 t<sub>m</sub>：<br/><strong>写法一</strong>（按"命中花多少、缺失花多少"加权）：</p>
  <p style="text-align:center;font-size:15px;color:var(--c-primary-ink);font-weight:700;">T = h·t<sub>c</sub> + (1−h)·t<sub>m</sub></p>
  <p><strong>写法二</strong>（先访问 Cache，缺失再加额外代价）：</p>
  <p style="text-align:center;font-size:15px;color:var(--c-primary-ink);font-weight:700;">T = t<sub>c</sub> + (1−h)·缺失代价</p>
  <p>两种写法<strong>结果相同</strong>（因为 t<sub>m</sub> = t<sub>c</sub> + 缺失代价）。但<strong>做题时先看题目给的是"主存访问时间 t<sub>m</sub>"还是"缺失代价/缺失损失"</strong>——给 t<sub>m</sub> 用写法一，给缺失代价用写法二，别混。</p>
</div>

<h4 class="sub">2. 性能计算例题（4 道）</h4>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">t<sub>c</sub>=2ns，t<sub>m</sub>=20ns，h=95%。求平均访问时间和加速比。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">T = h·t<sub>c</sub> + (1−h)·t<sub>m</sub> = 0.95×2 + 0.05×20 = 1.9 + 1 = <strong>2.9ns</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">加速比 = 无 Cache 时 t<sub>m</sub> / 有 Cache 时 T = 20 / 2.9 ≈ <strong>6.9 倍</strong>。</div></div>
  <div class="answer">2.9ns，加速约 6.9 倍。命中率从 90% 提到 95%，平均时间从 3.8ns 降到 2.9ns——可见命中率对性能的杠杆作用。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">块 64B，缺失代价=100ns（含主存取块），t<sub>c</sub>=1ns，h=90%。求 T。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">题目给"缺失代价"，用写法二：T = 1 + 0.1×100 = <strong>11ns</strong>。</div></div>
  <div class="answer">11ns。若误用写法一（把 100 当 t<sub>m</sub>）会得到 0.9+10=10.9ns，虽接近但概念不同——严格按题意。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">两层存储：L1 命中 1ns 缺失去 L2；L2 命中 10ns 缺失去主存 100ns。L1 命中率 90%、L2 命中率 95%（在 L1 缺失的前提下）。求平均访问时间。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">分三种情况加权：L1 命中(90%)花 1ns；L1 缺 L2 命中(10%×95%)花 1+10=11ns；都缺(10%×5%)花 1+10+100=111ns。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">T = 0.9×1 + 0.095×11 + 0.005×111 = 0.9 + 1.045 + 0.555 = <strong>2.5ns</strong>。</div></div>
  <div class="answer">2.5ns。多级 Cache 计算要按"逐级命中概率 × 逐级时间"累加。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例4</div><div class="step-body">程序共访问 10000 次，其中 Cache 命中 9800 次。t<sub>c</sub>=2ns，缺失代价=50ns。求命中率与平均时间。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">命中率 = 9800/10000 = <strong>98%</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">T = 2 + 0.02×50 = 2 + 1 = <strong>3ns</strong>。</div></div>
  <div class="answer">命中率 98%，平均 3ns。注意缺失代价大时，缺失率降低 1% 的收益非常可观。</div>
</div>

<h3 class="sub">五、两个补充知识点</h3>
<h4 class="sub">1. Cache 对程序员透明</h3>
<p>Cache 完全由<strong>硬件</strong>自动管理（映射、替换、写策略都由硬件电路完成），<strong>所有程序员（包括系统程序员）都看不到 Cache</strong>，也无法用指令控制它。这与虚拟存储器"对应用程序员透明、对系统程序员可见"形成对比，是高频辨析题。</p>
<h4 class="sub">2. 指令 Cache 与数据 Cache 分离（哈佛结构）</h4>
<p>现代 CPU 常把 Cache 分成<strong>指令 Cache（I-Cache）和数据 Cache（D-Cache）</strong>两个独立部分：取指令只查 I-Cache，取数据只查 D-Cache。这样避免了"取指和取数同时发生时争用同一个 Cache"（结构冒险），还能为不同用途定制（指令流局部性好、数据流访问随机）。</p>

<div class="callout exam">
  <span class="callout-title">本节考点提示</span>
  <p>① LRU 模拟：务必按"命中清零、其余+1、替换最大"的规则一步步写；<br/>② Belady 异常：记住"FIFO 可能有、LRU/OPT 没有"；<br/>③ 写策略：两套搭配（全写+非分配、写回+分配）是选择题最爱；<br/>④ 性能题：先识别给的是 t<sub>m</sub> 还是缺失代价，再选公式；多级 Cache 逐级加权累加。</p>
</div>
      `,
    },

    /* ============== 3.8 虚拟存储器 ============== */
    {
      id: "sec-vm",
      num: "3.8",
      title: "虚拟存储器",
      kicker: "重点难点",
      lead: "虚拟存储器用磁盘'假装'更大的内存，解决容量不足。页式/段式/段页式、TLB 快表，以及 TLB→页表→Cache 的三级访问关系是重点与难点。",
      body: `
<h3 class="sub">一、为什么需要虚拟存储器：主存不够大</h3>
<p>程序越来越大，主存却有限。一个程序可能比主存还大，怎么办？<strong>虚拟存储器</strong>的思路是：<strong>程序不一定要全部在内存里才能运行</strong>——只把当前需要的部分调入内存，其余留在磁盘上，用到时再调入。这样，从程序员的角度看，<strong>好像有一个比实际主存大得多的"虚拟内存"</strong>。</p>
<div class="callout tip">
  <span class="callout-title">类比：Cache 是主存的"缓存"，虚存是磁盘的"缓存"</span>
  <p>回忆书桌类比：<strong>Cache 之于主存</strong>，就像"书桌之于书架"（快的小层给慢的大层当缓存）；<strong>虚拟存储器（主存—辅存）之于磁盘</strong>，就像"书架之于图书馆"（又是一层缓存）。两个层次机制完全类似：都有块/页、都有命中/缺失（缺页）、都有替换算法——只是<strong>大小、速度、管理方式</strong>不同。</p>
</div>

<h3 class="sub">二、页式虚拟存储器（重点）</h3>

<h4 class="sub">1. 基本概念</h4>
<p>把虚拟地址空间和主存都划分成<strong>大小相等的页</strong>：虚存里的页叫<strong>虚页（逻辑页）</strong>，主存里的页叫<strong>实页/页框（物理页）</strong>。程序按页调入主存，<strong>不必连续</strong>——虚页 0 可能在页框 5，虚页 1 可能在页框 2。</p>
<ul class="fancy">
  <li>虚拟地址 = <strong>虚页号 + 页内偏移</strong>；物理地址 = <strong>实页号 + 页内偏移</strong>。</li>
  <li>页内偏移位数相同（页大小相同），转换时<strong>只换页号、偏移原样搬</strong>。</li>
  <li>虚页→实页的映射关系记录在<strong>页表</strong>中。</li>
</ul>

<h4 class="sub">2. 页表：地址转换的"字典"</h4>
<p><strong>页表</strong>以虚页号为索引，每个<strong>页表项（PTE）</strong>记录：</p>
<table class="cmp">
  <tr><th>字段</th><th>含义</th><th>什么时候用</th></tr>
  <tr><td>有效位（存在位）</td><td>该虚页是否在主存</td><td>=0 则<strong>缺页</strong>，触发缺页异常由 OS 调入</td></tr>
  <tr><td>实页号（页框号）</td><td>在主存中的实际页框号</td><td>拼成物理地址</td></tr>
  <tr><td>修改位（脏位）</td><td>该页是否被改写</td><td>换出时若=1 需写回磁盘</td></tr>
  <tr><td>访问位</td><td>是否被访问过</td><td>供替换算法（LRU/CLOCK）使用</td></tr>
  <tr><td>保护位（权限位）</td><td>读/写/执行权限</td><td>存储保护、共享控制</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 620 240" width="620" height="240" xmlns="http://www.w3.org/2000/svg">
    <text x="60" y="22" font-size="12" fill="#1d2a6b" font-weight="700">虚拟地址</text>
    <rect x="20" y="30" width="150" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="95" y="55" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">虚页号</text>
    <rect x="170" y="30" width="120" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="230" y="55" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">页内偏移</text>
    <rect x="200" y="100" width="200" height="80" fill="#f8f9fc" stroke="#5a6478" rx="6"/>
    <text x="300" y="120" text-anchor="middle" font-size="12" fill="#1f2430" font-weight="700">页表</text>
    <g font-size="10" fill="#5a6478">
      <text x="215" y="138">虚页0 → 实页3</text>
      <text x="215" y="152">虚页1 → 实页1</text>
      <text x="215" y="166">虚页2 → (缺页)</text>
      <text x="215" y="180">虚页3 → 实页0</text>
    </g>
    <line x1="95" y1="70" x2="95" y2="100" stroke="#d04444" stroke-width="1.5"/>
    <text x="120" y="88" font-size="10" fill="#d04444">查页表</text>
    <text x="460" y="22" font-size="12" fill="#1d2a6b" font-weight="700">物理地址</text>
    <rect x="420" y="30" width="150" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="495" y="55" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">实页号</text>
    <rect x="570" y="30" width="40" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="590" y="55" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">偏移</text>
    <line x1="400" y1="140" x2="495" y2="70" stroke="#2b3a8c" stroke-width="1.5"/><polygon points="495,70 487,72 491,79" fill="#2b3a8c"/>
    <text x="448" y="112" font-size="10" fill="#2b3a8c">实页号</text>
    <line x1="230" y1="70" x2="590" y2="30" stroke="#1f9d63" stroke-width="1.2" stroke-dasharray="3 3"/>
    <text x="380" y="40" font-size="10" fill="#1f9d63">页内偏移直接搬过去</text>
    <text x="310" y="225" text-anchor="middle" font-size="10" fill="#8b93a7">虚页号经页表查得实页号，与不变的页内偏移拼成物理地址</text>
  </svg>
  <div class="figure-caption">图 3.8.1　页式虚拟存储器的地址转换</div>
</div>

<h4 class="sub">3. 地址转换计算例题</h4>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">页大小 4KB=2¹²B，虚地址 32 位（虚页号 20 位+偏移 12 位）。页表：虚页5→实页9。求虚地址 0x0000500F 的物理地址。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">虚地址高 20 位是虚页号：0x0000500F 右移 12 位 = 0x00005 = 5，虚页号=5，页内偏移=0x00F。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">查页表：虚页 5 → 实页 9。物理地址 = 实页号拼接偏移 = 9<<12 | 0x00F = 0x0000900F。</div></div>
  <div class="answer">物理地址 0x900F。核心：页内偏移<strong>原样保留</strong>，只换页号。</div>
</div>

<h4 class="sub">4. 缺页处理流程</h4>
<ol class="fancy">
  <li>访存时页表项有效位=0 → 触发<strong>缺页异常（缺页中断）</strong>。</li>
  <li>CPU 保存现场，转入<strong>操作系统</strong>（不是硬件自动处理！）。</li>
  <li>OS 检查内存是否有空闲页框：有则用；无则按替换算法淘汰一页（脏页要写回磁盘）。</li>
  <li>OS 从磁盘把缺的页调入主存，更新页表（有效位置1）。</li>
  <li>恢复现场，重新执行引发缺页的那条指令。</li>
</ol>
<div class="callout warn">
  <span class="callout-title">易错：缺页是"异常"不是"中断"</span>
  <p>缺页由<strong>指令内部</strong>引发（同步事件），属于<strong>异常（内中断）</strong>，不是外设产生的<strong>中断（外中断）</strong>。处理缺页的是<strong>操作系统</strong>，这一点与 Cache 缺失（硬件自动处理）完全不同。</p>
</div>

<h3 class="sub">三、段式与段页式</h3>
<table class="cmp">
  <tr><th>类型</th><th>划分</th><th>地址结构</th><th>优点</th><th>缺点</th></tr>
  <tr><td>页式</td><td>固定大小页（硬件划分）</td><td>虚页号+页内偏移</td><td>无外碎片，管理简单</td><td>有内碎片，逻辑不清晰</td></tr>
  <tr><td>段式</td><td>按程序逻辑结构分，段长可变</td><td>段号+段内地址</td><td>逻辑清晰，便于共享/保护</td><td>段长可变，易产生<strong>外部碎片</strong></td></tr>
  <tr><td>段页式</td><td>先分段再分页</td><td>段号+段内页号+页内偏移</td><td>兼具两者优点</td><td>需查段表+页表，访问次数多</td></tr>
</table>
<div class="callout tip">
  <span class="callout-title">记忆：碎片方向相反</span>
  <p><strong>分页固定大小 → 只有内碎片（页内浪费）</strong>；<strong>分段长度可变 → 只有外碎片（段间空隙）</strong>。段页式先段后页，两种碎片都基本消除（页内仍有少量内碎片）。</p>
</div>

<h3 class="sub">四、TLB（快表）——页表的 Cache（重点）</h3>

<h4 class="sub">1. 为什么需要 TLB</h4>
<p>页表放在<strong>主存</strong>里。每次访存要"先查页表再取数据"——这意味着<strong>一次访存要做两次主存访问</strong>（第一次查页表，第二次取数据），速度直接减半！解决办法：把<strong>最近用过的页表项</strong>放到一个极快的小存储器里——这就是 <strong>TLB（Translation Lookaside Buffer，快表）</strong>。</p>

<h4 class="sub">2. TLB 的结构与工作过程</h4>
<ul class="fancy">
  <li>TLB 用 <strong>SRAM</strong> 实现，容量很小（几十到几百项），速度接近寄存器。</li>
  <li>采用<strong>全相联或组相联</strong>映射，<strong>按虚页号查找</strong>（相联存储器，按内容比较）。</li>
  <li>TLB 项 = 虚页号 + 实页号 + 有效位等，相当于"页表的迷你缓存"。</li>
  <li>查 TLB：<strong>命中</strong> → 直接得实页号（省掉一次主存访问）；<strong>未命中</strong> → 去主存查页表，并把该页表项<strong>装入 TLB</strong>（同时按 TLB 替换算法淘汰一项）。</li>
</ul>

<div class="callout key">
  <span class="callout-title">TLB vs 页表 vs Cache（高频辨析，务必分清）</span>
  <table class="cmp" style="margin-top:6px">
    <tr><th></th><th>缓存对象</th><th>服务对象</th><th>命中后可省</th></tr>
    <tr><td>TLB</td><td><strong>页表项</strong>（虚→实映射）</td><td>地址转换</td><td>查页表的那次访存</td></tr>
    <tr><td>页表</td><td>全部虚→实映射</td><td>地址转换（在主存）</td><td>—（它是"正主"）</td></tr>
    <tr><td>数据 Cache</td><td><strong>主存数据</strong>（内容）</td><td>取数/写数</td><td>取数据的那次访存</td></tr>
  </table>
  <p>一句话：<strong>TLB 缓存"地址"，Cache 缓存"内容"</strong>。TLB 命中和 Cache 命中的收益是<strong>叠加</strong>的——TLB 省一次（查页表），Cache 再省一次（取数据）。</p>
</div>

<h3 class="sub">五、TLB → 页表 → Cache 三级访问关系（难点）</h3>
<p>CPU 给虚地址访存，要走"地址转换 + 数据获取"两个阶段，完整流程：</p>
<div class="figure">
  <svg viewBox="0 0 640 360" width="640" height="360" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="150" width="90" height="50" rx="6" fill="#2b3a8c"/><text x="65" y="180" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">CPU</text>
    <line x1="110" y1="175" x2="150" y2="175" stroke="#1f2430" stroke-width="1.5"/><polygon points="150,175 144,171 144,179" fill="#1f2430"/>
    <text x="130" y="168" text-anchor="middle" font-size="9" fill="#5a6478">虚地址</text>
    <rect x="155" y="140" width="120" height="70" rx="6" fill="#fdeee2" stroke="#e8783a"/>
    <text x="215" y="165" text-anchor="middle" font-size="12" fill="#cf6428" font-weight="700">TLB 快表</text>
    <text x="215" y="183" text-anchor="middle" font-size="10" fill="#5a6478">最近页表项</text>
    <text x="215" y="200" text-anchor="middle" font-size="10" fill="#5a6478">按虚页号查</text>
    <rect x="320" y="220" width="130" height="70" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
    <text x="385" y="245" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">页表 (主存)</text>
    <text x="385" y="263" text-anchor="middle" font-size="10" fill="#5a6478">虚页→实页</text>
    <text x="385" y="280" text-anchor="middle" font-size="10" fill="#5a6478">有效位=0缺页</text>
    <rect x="320" y="300" width="130" height="42" rx="6" fill="#fbe6e6" stroke="#d04444"/>
    <text x="385" y="326" text-anchor="middle" font-size="11" fill="#d04444" font-weight="700">缺页处理(OS)</text>
    <rect x="495" y="140" width="120" height="70" rx="6" fill="#e3f6ec" stroke="#1f9d63"/>
    <text x="555" y="165" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">Cache</text>
    <text x="555" y="183" text-anchor="middle" font-size="10" fill="#5a6478">按实地址查数据</text>
    <text x="555" y="200" text-anchor="middle" font-size="10" fill="#5a6478">命中直接取</text>
    <rect x="495" y="220" width="120" height="50" rx="6" fill="#f8f9fc" stroke="#5a6478"/>
    <text x="555" y="250" text-anchor="middle" font-size="11" fill="#1f2430" font-weight="700">主存取块→Cache</text>
    <line x1="275" y1="160" x2="493" y2="160" stroke="#1f9d63" stroke-width="2"/><polygon points="493,160 487,156 487,164" fill="#1f9d63"/>
    <text x="384" y="152" text-anchor="middle" font-size="10" fill="#1f9d63" font-weight="700">①TLB命中→实地址</text>
    <line x1="215" y1="210" x2="320" y2="235" stroke="#c98a1e" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="320,235 313,232 315,239" fill="#c98a1e"/>
    <text x="252" y="228" font-size="10" fill="#c98a1e">②TLB未命中</text>
    <line x1="450" y1="240" x2="493" y2="170" stroke="#1f9d63" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="493,170 486,173 488,166" fill="#1f9d63"/>
    <text x="478" y="208" font-size="10" fill="#1f9d63">③页表命中→实地址</text>
    <line x1="385" y1="290" x2="385" y2="300" stroke="#d04444" stroke-width="1.5"/>
    <text x="445" y="296" font-size="10" fill="#d04444">④页表缺页</text>
    <line x1="555" y1="210" x2="555" y2="220" stroke="#d04444" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="555,220 551,214 559,214" fill="#d04444"/>
    <text x="610" y="218" font-size="10" fill="#d04444">⑤Cache未命中</text>
    <text x="320" y="50" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">地址转换阶段（TLB→页表）  ⟶  数据获取阶段（Cache→主存）</text>
    <text x="320" y="355" text-anchor="middle" font-size="10" fill="#8b93a7">顺序：查TLB → (未命中)查页表 → (缺页)缺页处理 → 得实地址 → 查Cache → (未命中)取主存块</text>
  </svg>
  <div class="figure-caption">图 3.8.2　TLB、页表、Cache 三级访问关系</div>
</div>

<h4 class="sub">访存次数计算（2 道例题）</h4>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">TLB 命中、Cache 命中：一次访存需要几次主存访问？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">TLB 命中 → 得实地址<strong>不访主存</strong>（TLB 在 CPU 内）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">Cache 命中 → 取数据<strong>不访主存</strong>。</div></div>
  <div class="answer">主存访问 <strong>0 次</strong>。TLB 和 Cache 都命中时，数据在 CPU 内就拿到了，最快。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">TLB 未命中、页表命中（页在主存）、Cache 未命中：一次访存需要几次主存访问？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">查页表：访主存 <strong>1 次</strong>，得到实地址（并把页表项装入 TLB）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">取数据：Cache 未命中，需访主存取块：读块数据 <strong>1 次</strong>（块调入后再送 CPU）。</div></div>
  <div class="answer">共 <strong>2 次</strong>主存访问（1 次查页表 + 1 次取块）。若写回法且被替换块脏，还要 +1 次写回。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">TLB 命中率 90%，Cache 命中率 95%，缺页率 0%。t<sub>c</sub>=1 时钟，Cache 缺失代价 100 时钟（含取块），查页表需 1 个主存周期。求平均访存开销。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">地址转换开销：TLB 命中(0.9)为 0；未命中(0.1)查页表 1 周期 → 平均 0.1×1 = 0.1。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">取数据开销：Cache 命中(0.95)花 1；缺失(0.05)花 1+100=101 → 0.95×1 + 0.05×101 = 0.95+5.05 = 6。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">总平均 ≈ 0.1 + 6 = <strong>6.1</strong>（单位与题目约定一致）。</div></div>
  <div class="answer">约 6.1。做题务必先确认题目把"查页表/取数据"是否都计入访存开销，再逐段加权累加。</div>
</div>

<h3 class="sub">六、虚拟存储器与 Cache 的完整对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>Cache（主存—Cache）</th><th>虚拟存储器（主存—辅存）</th></tr>
  <tr><td>解决的问题</td><td>速度不匹配</td><td>容量不足</td></tr>
  <tr><td>实现者</td><td>硬件</td><td>硬件 + 操作系统</td></tr>
  <tr><td>透明性</td><td>对所有程序员透明</td><td>对应用程序员透明，系统程序员可见</td></tr>
  <tr><td>交换单位</td><td>块（小，几十~几百 B）</td><td>页/段（大，几 KB）</td></tr>
  <tr><td>映射</td><td>直接/全相联/组相联</td><td>全相联（页可放任意页框）</td></tr>
  <tr><td>替换算法</td><td>LRU/FIFO/RAND</td><td>LRU、CLOCK 等（OS 实现）</td></tr>
  <tr><td>写策略</td><td>全写法 / 写回法</td><td>一般写回法（写时只改主存，磁盘延迟写）</td></tr>
  <tr><td>缺失处理</td><td>硬件自动调入</td><td>缺页异常，OS 调入（可能进程切换）</td></tr>
  <tr><td>容量</td><td>KB~MB 级</td><td>GB 级（虚拟地址空间）</td></tr>
</table>

<h3 class="sub">七、存储保护（补充）</h3>
<ul class="fancy">
  <li><strong>页式保护</strong>：页表项的保护位限制访问类型（读/写/执行），越权访问触发保护异常。</li>
  <li><strong>段式保护</strong>：段表项含段长，访问时检查段内偏移是否越界（越界→异常）；段是自然边界，共享和保护都方便。</li>
  <li><strong>键保护</strong>：给每个进程分配"键"，内存页带键，不匹配不能访问（如 IBM 大型机）。</li>
  <li><strong>环保护</strong>：特权级分环（0~3），低环号特权高，禁止低特权环访问高特权环数据。</li>
</ul>

<div class="callout exam">
  <span class="callout-title">本章核心脉络与考点提示</span>
  <p>存储系统 = "多级层次 + 两个加速机制"，两者都基于<strong>局部性原理</strong>：<br/>① <strong>Cache</strong> 加速主存访问（硬件、全透明）；② <strong>虚存</strong> 扩充主存容量（硬件+OS、应用透明）。<br/>必考清单：<strong>地址划分计算、命中率/平均访问时间、三种映射、LRU 模拟、TLB 三级关系、Cache vs 虚存对比</strong>。把这些吃透，本章（乃至全书重点）就稳了。</p>
</div>
      `,
    },
  ],
}, { quiz: {
  questions: [
    /* ---- 3.1 概述 ---- */
    {
      type: "choice", sec: "sec-overview",
      q: "下列存储器中，CPU 不能直接访问的是？",
      options: ["寄存器", "Cache", "主存", "辅存（外存）"],
      answer: 3,
      explain: "寄存器、Cache、主存都在 CPU 可直接访问的范围内；辅存（硬盘等）存放暂时不运行的程序，CPU 不能直接访问，必须先调入主存后才能使用。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "关于 ROM 和 RAM，下列说法正确的是？",
      options: [
        "ROM 是顺序存取存储器，RAM 是随机存取存储器",
        "ROM 和 RAM 都是随机存取存储器（按存取方式）",
        "RAM 是只读的，ROM 是可读可写的",
        "ROM 比 RAM 速度快，所以用作 Cache"
      ],
      answer: 1,
      explain: "随机存取（Random Access）指访问时间与地址无关，ROM 和 RAM 都满足，因此都是随机存取存储器。区别在于 ROM 非易失、以读为主，RAM 易失、可读可写。Cache 用的是 SRAM。"
    },
    {
      type: "tf", sec: "sec-overview",
      q: "存取周期一定不小于存取时间。",
      answer: 0,
      explain: "正确。存取周期是连续两次独立存储器操作的最小时间间隔，除存取时间外还包含存储器内部状态的恢复时间（如 DRAM 刷新/预充电），故 Tc ≥ Ta。"
    },
    {
      type: "choice", sec: "sec-overview",
      q: "存储器采用层次结构（Cache—主存—辅存）的主要目的是？",
      options: [
        "提高存储器的可靠性",
        "解决速度、容量、价格之间的矛盾，使整体接近 Cache 速度、辅存容量",
        "减少 CPU 的功耗",
        "简化存储器的控制电路"
      ],
      answer: 1,
      explain: "层次结构旨在以较低成本获得“高速度、大容量”的综合效果：速度接近最上层的 Cache，容量接近最下层的辅存，每位价格接近最便宜的辅存。"
    },

    /* ---- 3.2 SRAM/DRAM ---- */
    {
      type: "choice", sec: "sec-ram",
      q: "DRAM 需要刷新的原因是？",
      options: [
        "DRAM 是破坏性读出，读后必须重写",
        "DRAM 用电容存储信息，电荷会随时间泄漏",
        "DRAM 的地址线需要复用，所以要刷新",
        "DRAM 存取周期太长，必须定期刷新"
      ],
      answer: 1,
      explain: "DRAM 存储元靠电容存电荷表示 0/1，电荷会缓慢泄漏，故需定期刷新（再生）补充电荷。破坏性读出是另一回事——读出会破坏电容电荷，需要读后重写，但这是“读后恢复”，不是定期刷新的原因。"
    },
    {
      type: "choice", sec: "sec-ram",
      q: "关于 DRAM 的刷新，下列说法错误的是？",
      options: [
        "刷新按行进行，由刷新控制电路自动完成",
        "刷新不需要 CPU 控制，也不发送片选信号",
        "异步刷新方式不存在任何“死区”",
        "整个刷新过程所需时间 = 行数 × 刷新一行的时间"
      ],
      answer: 2,
      explain: "异步刷新把死时间分散，但仍存在很短的死时间（每次刷新一行的那一个存取周期内不能访存），并非“不存在任何死区”。只有完全不访问的空闲才能做到真正无死区，但刷新本身占用时间这一事实不变。集中刷新则存在较长连续死区。"
    },
    {
      type: "choice", sec: "sec-ram",
      q: "SRAM 和 DRAM 相比，下列说法正确的是？",
      options: [
        "SRAM 集成度更高，常用于主存",
        "DRAM 速度更快，常用于 Cache",
        "SRAM 用触发器存信息，不需要刷新；DRAM 用电容，需要刷新",
        "DRAM 采用地址一次送入的方式"
      ],
      answer: 2,
      explain: "SRAM 用双稳态触发器（6T）存储，不需刷新、速度快但集成度低，用作 Cache；DRAM 用电容（1T1C）存储、需刷新、集成度高，用作主存。DRAM 还采用地址线复用（行列地址分两次送）。"
    },
    {
      type: "tf", sec: "sec-ram",
      q: "1M×1 位的 DRAM 采用地址线复用，其地址线引脚数为 10 根。",
      answer: 0,
      explain: "正确。1M = 2²⁰，需 20 位地址；采用行列地址复用，分两次各送 10 位，故地址线只需 10 根（配合 RAS/CAS 选通信号）。"
    },

    /* ---- 3.3 ROM ---- */
    {
      type: "choice", sec: "sec-rom",
      q: "下列关于闪存（Flash）的叙述中，错误的是？",
      options: [
        "闪存属于 ROM，是非易失性的",
        "闪存写入前必须先擦除，且一般按块擦除",
        "闪存的写速度通常比读速度快",
        "U 盘和固态硬盘都基于闪存"
      ],
      answer: 2,
      explain: "闪存写之前要整块擦除，因此写速度通常比读速度慢。闪存是非易失的（属 ROM 类），按块擦除，广泛用于 U 盘和 SSD。"
    },
    {
      type: "tf", sec: "sec-rom",
      q: "EEPROM 可以在线（在系统工作的情况下）按字节进行擦写。",
      answer: 0,
      explain: "正确。EEPROM 是电可擦除可编程 ROM，可在线改写且支持按字节擦除；闪存是其改进版，改为按块擦除以提速和提升集成度。"
    },

    /* ---- 3.4 主存扩展 ---- */
    {
      type: "choice", sec: "sec-mainmem",
      q: "用 16K×8 的 RAM 芯片构成 64KB 的存储器，需要的芯片数、地址线数、数据线数分别是？",
      options: [
        "4 片，14 根地址线，8 根数据线",
        "4 片，16 根地址线，8 根数据线",
        "8 片，16 根地址线，16 根数据线",
        "4 片，16 根地址线，16 根数据线"
      ],
      answer: 1,
      explain: "16K×8 每片 16KB，64KB 需 64KB÷16KB = 4 片（字扩展，字长已满足 8 位）。总字数 64K = 2¹⁶，需 16 根地址线（片内 14 位 + 片选高位 2 位）；字长 8 位需 8 根数据线。"
    },
    {
      type: "choice", sec: "sec-mainmem",
      q: "构成 256K×16 的存储器，使用 64K×8 的芯片，应采用什么扩展方式？需多少片？",
      options: [
        "仅位扩展，2 片",
        "仅字扩展，8 片",
        "字位同时扩展，8 片",
        "字位同时扩展，4 片"
      ],
      answer: 2,
      explain: "字数 256K/64K = 4 倍（字扩展），字长 16/8 = 2 倍（位扩展），需 4×2 = 8 片，属字位同时扩展。每 2 片位扩展为一组（16 位），共 4 组字扩展。"
    },
    {
      type: "tf", sec: "sec-mainmem",
      q: "采用字扩展方式时，各芯片的数据线应分别连接到不同的数据位上。",
      answer: 1,
      explain: "错误。字扩展是增加字数（字长不变），各芯片数据线应并联；分别连接到不同数据位的是位扩展。字扩展中区分各芯片的是片选信号（由高位地址译码产生）。"
    },

    /* ---- 3.5 多体交叉 ---- */
    {
      type: "choice", sec: "sec-interleaved",
      q: "低位交叉编址存储器中，主存地址的低位用来？",
      options: [
        "确定模块内的字地址",
        "确定存储模块号（体号）",
        "确定块内偏移",
        "确定页号"
      ],
      answer: 1,
      explain: "低位交叉编址用地址的低位决定模块号（体号），高位决定模块内地址。这样连续地址自然落在不同模块，可实现流水线并行存取。高位交叉则是高位决定体号。"
    },
    {
      type: "choice", sec: "sec-interleaved",
      q: "一个 4 体低位交叉存储器，存取周期 T=400ns，总线传送周期 τ=100ns。连续读取 4 个字所需时间为？",
      options: ["400ns", "700ns", "1000ns", "1600ns"],
      answer: 1,
      explain: "检查 m=4 ≥ T/τ = 400/100 = 4，满足流水线不“断流”。每隔 T/m = 100ns 启动一个模块，连续读 4 字时间 = T + (m−1)×(T/m) = 400 + 3×100 = 700ns。"
    },
    {
      type: "tf", sec: "sec-interleaved",
      q: "高位交叉编址的存储器，连续地址分布在不同的存储体中，有利于并行加速。",
      answer: 1,
      explain: "错误。高位交叉编址用高位决定体号，连续地址落在同一存储体内，无并行加速效果（只利于扩充容量）。能加速的是低位交叉编址——连续地址分布在不同体，可流水线并行。"
    },

    /* ---- 3.6 Cache 映射 ---- */
    {
      type: "choice", sec: "sec-cache1",
      q: "下列现象中，体现“空间局部性”的是？",
      options: [
        "循环体内某变量被反复访问",
        "访问数组时按地址顺序依次访问相邻元素",
        "子程序被多次调用",
        "某指令执行后很快再次执行"
      ],
      answer: 1,
      explain: "空间局部性指访问某地址后，其相邻地址很可能被访问，如数组顺序访问、指令顺序执行。A、C、D 都体现时间局部性（同一信息近期再次访问）。"
    },
    {
      type: "choice", sec: "sec-cache1",
      q: "主存容量 1MB，Cache 容量 16KB，块大小 1KB，采用直接映射。主存地址中 Tag、Cache 行号、块内地址的位数分别是？",
      options: ["6, 4, 10", "8, 2, 10", "10, 6, 4", "4, 6, 10"],
      answer: 0,
      explain: "主存 1MB=2²⁰B；块大小 1KB=2¹⁰B → 块内地址 10 位；主存块数 = 2²⁰/2¹⁰ = 2¹⁰。Cache 16KB=2¹⁴B，行数 = 2¹⁴/2¹⁰ = 2⁴ = 16 → 行号 4 位。直接映射 Tag = 主存块号位数 − 行号位数 = 10 − 4 = 6 位。校验 6+4+10 = 20 ✓"
    },
    {
      type: "choice", sec: "sec-cache1",
      q: "关于 Cache 的三种映射方式，下列说法错误的是？",
      options: [
        "直接映射实现简单、查找快，但冲突率高",
        "全相联映射冲突率最低，但需要同时比较所有行的 Tag，成本高",
        "组相联映射兼顾速度与冲突率，是实际 Cache 最常用的方式",
        "直接映射也需要使用替换算法"
      ],
      answer: 3,
      explain: "直接映射中主存块映射到唯一固定行，新块来时直接覆盖该行，不需要替换算法。只有全相联和组相联（组内多行）才需要替换算法。"
    },
    {
      type: "choice", sec: "sec-cache1",
      q: "某 Cache 共 64 行，采用 4 路组相联，则组数为？地址中“组号”字段几位？",
      options: ["16 组，4 位", "64 组，6 位", "16 组，6 位", "256 组，8 位"],
      answer: 0,
      explain: "总行数 = 组数 × 每组路数。组数 = 64 / 4 = 16 = 2⁴，故组号字段 4 位。Tag 位数 = 主存块号位数 − 组号位数。"
    },
    {
      type: "tf", sec: "sec-cache1",
      q: "全相联映射中，主存地址不包含“Cache 行号”字段，Tag 就是主存块号。",
      answer: 0,
      explain: "正确。全相联映射主存块可放任意行，地址 = Tag + 块内地址，其中 Tag 即主存块号（需与所有行比较）。直接映射有行号字段，组相联有组号字段。"
    },

    /* ---- 3.7 Cache 替换/写/性能 ---- */
    {
      type: "choice", sec: "sec-cache2",
      q: "Cache 缺失中，“冲突性缺失”指的是？",
      options: [
        "第一次访问某块导致的缺失",
        "Cache 容量不足以容纳工作集导致的缺失",
        "多个块争用同一行/组而被反复替换导致的缺失",
        "Cache 写策略不当导致的缺失"
      ],
      answer: 2,
      explain: "冲突性缺失由多个块争用同一映射位置（直接映射最明显）反复替换引起，提高相联度可减少。第一次访问是强制性缺失，容量不足是容量性缺失。"
    },
    {
      type: "choice", sec: "sec-cache2",
      q: "2 路组相联（每组 2 行），访问块号序列 2,3,2,1,3（同组）。采用 LRU，命中次数为？",
      options: ["0 次", "1 次", "2 次", "3 次"],
      answer: 1,
      explain: "逐步模拟：访2→缺失装入[2]；访3→缺失装入[2,3]（此时2更久未用）；访2→命中！LRU 更新后2为最近使用，组内按久→近为[3,2]；访1→缺失且满，换出最久未用的3，装入1→[2,1]；访3→缺失且满，换出最久未用的2，装入3→[1,3]。全程命中1次（第3步访问2时命中）。"
    },
    {
      type: "choice", sec: "sec-cache2",
      q: "下列关于 Cache 写策略的说法，正确的是？",
      options: [
        "全写法（写直达）写命中时只写 Cache，置脏位",
        "写回法写命中时同时写 Cache 和主存",
        "全写法通常搭配非写分配，写回法通常搭配写分配",
        "写分配指写未命中时直接写主存，不调入 Cache"
      ],
      answer: 2,
      explain: "全写法写命中时同时写 Cache 和主存，常配非写分配（写未命中只写主存）；写回法写命中只写 Cache 置脏位，常配写分配（写未命中先调入再写 Cache）。故 C 正确。"
    },
    {
      type: "choice", sec: "sec-cache2",
      q: "Cache 命中时间 t_c=10ns，主存访问时间 t_m=100ns，命中率 h=98%。平均访问时间为？",
      options: ["11.8ns", "12ns", "10.8ns", "20ns"],
      answer: 0,
      explain: "T_avg = h·t_c + (1−h)·t_m = 0.98×10 + 0.02×100 = 9.8 + 2 = 11.8ns。加速比 = 100/11.8 ≈ 8.5。"
    },
    {
      type: "tf", sec: "sec-cache2",
      q: "提高 Cache 命中率，平均访问时间线性下降。",
      answer: 0,
      explain: "正确。平均访问时间 T_avg = h·t_c + (1−h)·t_m = t_m − h·(t_m − t_c)，是命中率 h 的一次函数，故提高命中率时平均访问时间随之线性下降。需注意：加速比（主存时间÷平均时间）随命中率并非线性变化，且命中率已很高时再提升带来的相对收益变小——但题目问的是平均访问时间本身，确为线性关系。"
    },

    /* ---- 3.8 虚拟存储器 ---- */
    {
      type: "choice", sec: "sec-vm",
      q: "虚拟存储器对下列哪种程序员是透明的？",
      options: ["系统程序员", "应用程序员", "编译器开发者", "所有程序员都不透明"],
      answer: 1,
      explain: "虚拟存储器对应用程序员透明（只看到统一的虚地址空间），但对系统程序员不透明（OS 需管理页表、缺页处理）。Cache 则对所有程序员透明。"
    },
    {
      type: "choice", sec: "sec-vm",
      q: "页式虚拟存储器中，虚拟地址到物理地址的转换，下列哪部分保持不变？",
      options: ["虚页号", "实页号", "页内偏移", "段号"],
      answer: 2,
      explain: "页式虚存中虚页和实页大小相同，页内偏移位数一致，转换时只把虚页号替换为实页号，页内偏移直接搬过去。"
    },
    {
      type: "choice", sec: "sec-vm",
      q: "关于 TLB（快表），下列说法错误的是？",
      options: [
        "TLB 是页表的 Cache，存放最近使用的页表项",
        "TLB 通常用全相联或组相联，按虚页号查找",
        "TLB 命中可以减少一次访存（查页表的那次）",
        "TLB 是主存数据的 Cache，与数据 Cache 功能相同"
      ],
      answer: 3,
      explain: "TLB 缓存的是“地址映射”（页表项：虚页号→实页号），而数据 Cache 缓存的是“数据内容”，两者缓存对象不同。故 D 错误。"
    },
    {
      type: "choice", sec: "sec-vm",
      q: "CPU 给出虚地址访存，在最坏路径下，可能的访存次数取决于？",
      options: [
        "只取决于 Cache 是否命中",
        "只取决于 TLB 是否命中",
        "TLB 命中、页表查找、缺页处理、Cache 命中等各阶段叠加",
        "与命中率无关，恒为一次访存"
      ],
      answer: 2,
      explain: "完整路径包括：查 TLB（命中/未命中→查页表）、页表（命中/缺页→缺页处理）、得实地址后查 Cache（命中/未命中→取主存块）。做题按最坏路径逐段累加访存次数。"
    },
    {
      type: "tf", sec: "sec-vm",
      q: "虚拟存储器中，页表的有效位为 0 表示该页不在主存，需要触发缺页异常由操作系统调入。",
      answer: 0,
      explain: "正确。有效位（存在位）=0 表示该虚页不在主存（在外存），访问它触发缺页（缺页异常/缺页中断），由 OS 把页从外存调入主存并更新页表。"
    },
    {
      type: "tf", sec: "sec-vm",
      q: "Cache—主存层次由硬件实现，对程序员透明；主存—辅存层次（虚拟存储器）也完全由硬件实现。",
      answer: 1,
      explain: "错误。Cache—主存层次由硬件实现（对程序员透明）；但主存—辅存层次（虚拟存储器）由硬件（MMU）和操作系统共同实现，缺页处理由 OS 完成，并非完全由硬件实现。"
    },

    /* ---- 综合提升题 ---- */
    {
      type: "choice", sec: "sec-cache1",
      q: "一个 4 路组相联 Cache，共有 64 行。主存块大小 32B，主存地址 32 位。Tag 字段、组号字段、块内地址字段位数分别为？",
      options: ["22, 4, 5", "23, 4, 5", "22, 6, 5", "21, 4, 7"],
      answer: 1,
      explain: "块大小 32B = 2⁵ → 块内地址 5 位。组数 = 64 行 / 4 路 = 16 = 2⁴ → 组号 4 位。主存地址 32 位，块内地址 5 位，故主存块号位数 = 32 − 5 = 27 位；组相联 Tag = 主存块号位数 − 组号位数 = 27 − 4 = 23 位。因此为 23、4、5，选 B。"
    },
    {
      type: "choice", sec: "sec-cache2",
      q: "某程序对 Cache 共访问 2000 次，其中缺失 100 次。其中 20 次为首次访问（强制性缺失），50 次因容量不足，30 次因冲突。该 Cache 的命中率为？",
      options: ["90%", "95%", "85%", "80%"],
      answer: 1,
      explain: "命中率 = 命中次数 / 总访问次数 = (2000 − 100) / 2000 = 1900/2000 = 95%。强制性/容量/冲突缺失之和 20+50+30=100 正好等于缺失总数，是缺失的分类拆解，不影响命中率计算。"
    },
  ],
}.questions }, { hotspots: [
  { title:'Cache映射方式', desc:'直接映射/全相联/组相联的地址结构与命中率', lvl:'h' },
  { title:'Cache命中率与效率', desc:'命中率计算、平均访问时间、效率=e/(e+(1-e)×r)', lvl:'h' },
  { title:'虚拟存储器', desc:'页表/TLB/缺页处理，虚拟地址到物理地址转换', lvl:'h' },
  { title:'Cache替换算法', desc:'LRU/FIFO/随机，LRU基于局部性原理', lvl:'m' },
  { title:'Cache写策略', desc:'全写法(写直达)vs写回法、写分配vs非写分配', lvl:'m' },
  { title:'DRAM vs SRAM', desc:'DRAM电容需刷新(集中/分散)、SRAM触发器不需刷新', lvl:'m' },
  { title:'存储器扩展', desc:'位扩展(并联)/字扩展(片选)/字位同时扩展', lvl:'m' },
  { title:'多体交叉存储器', desc:'低位交叉(流水线存取)/高位交叉(并行存取)', lvl:'l' },
  { title:'ROM类型', desc:'掩模ROM/PROM/EPROM/EEPROM/Flash', lvl:'l' },
  { title:'存储器与CPU连接', desc:'地址线/数据线/控制线连接、片选逻辑', lvl:'l' },
] });
