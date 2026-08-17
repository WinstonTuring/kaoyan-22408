window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["os01"] = Object.assign({
  meta: { title: "第一章 操作系统概述", subtitle: "操作系统 · 408 考研精讲" },

  sections: [
    /* ============== 1.1 操作系统的基本概念 ============== */
    {
      id: "sec-basic",
      num: "1.1",
      title: "操作系统的基本概念",
      kicker: "章节引入",
      lead: "操作系统是计算机系统的核心系统软件，管理一切软硬件资源。理解它的定义、四大功能、三类接口和四大基本特征，是学习整个操作系统的基石。",
      body: `
<h3 class="sub">一、操作系统的定义与地位</h3>
<p><strong>操作系统（Operating System, OS）</strong>是指控制和管理整个计算机系统的硬件和软件资源，合理地组织调度计算机的工作和资源的分配，进而为用户和其他软件提供方便接口与环境的<strong>程序集合</strong>。</p>

<p>通俗地说，操作系统就是计算机的<strong>大管家</strong>——它替你管着 CPU 给谁用、内存怎么分、磁盘文件怎么存、打印机谁先用。没有操作系统，你面对的就是一堆冰冷的硬件电路，连打字都得自己写二进制指令。</p>

<div class="figure">
  <svg viewBox="0 0 600 200" width="600" height="200" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="140" width="520" height="44" rx="6" fill="#2b3a8c"/>
    <text x="300" y="168" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">硬件（CPU / 内存 / 磁盘 / I/O设备）</text>
    <rect x="40" y="80" width="520" height="44" rx="6" fill="#e8783a"/>
    <text x="300" y="108" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">操作系统（大管家：管理一切资源）</text>
    <rect x="40" y="20" width="240" height="44" rx="6" fill="#1f9d63"/>
    <text x="160" y="48" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">用户 / 应用程序</text>
    <rect x="320" y="20" width="240" height="44" rx="6" fill="#c98a1e"/>
    <text x="440" y="48" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">编译器 / 数据库等系统软件</text>
    <line x1="300" y1="64" x2="300" y2="78" stroke="#8b93a7" stroke-width="2"/>
    <line x1="300" y1="124" x2="300" y2="138" stroke="#8b93a7" stroke-width="2"/>
  </svg>
  <div class="figure-caption">图 1.1.1　操作系统在计算机系统中的地位</div>
</div>

<div class="callout key">
  <span class="callout-title">核心记忆点</span>
  <p>操作系统是<strong>最基本的系统软件</strong>，是<strong>硬件和用户之间的接口</strong>。它直接运行在裸机之上，其他所有软件都运行在操作系统之上。操作系统既是<strong>资源管理者</strong>，又是<strong>用户接口提供者</strong>。</p>
</div>

<h3 class="sub">二、操作系统的功能和基本特征</h3>

<h4 class="sub">1. OS 的四大管理功能</h4>
<p>操作系统作为资源管理者，主要提供以下四方面的功能：</p>
<table class="cmp">
  <tr><th>管理功能</th><th>管理对象</th><th>通俗类比</th><th>核心任务</th></tr>
  <tr><td>处理机管理</td><td>CPU</td><td>排班员——决定谁先用CPU</td><td>进程调度、进程创建/撤销、进程同步与通信</td></tr>
  <tr><td>存储器管理</td><td>内存</td><td>仓库管理员——分配回收内存</td><td>内存分配/回收、虚拟内存、地址变换、内存保护</td></tr>
  <tr><td>设备管理</td><td>I/O设备</td><td>设备调度员——管理打印机、键盘等</td><td>缓冲管理、设备分配、设备驱动、SPOOLing</td></tr>
  <tr><td>文件管理</td><td>文件</td><td>档案管理员——管理文件的存取</td><td>目录管理、文件存储空间管理、文件共享与保护</td></tr>
</table>

<h4 class="sub">2. OS 提供的接口</h4>
<p>操作系统为用户和应用程序提供三类使用接口：</p>
<ul class="fancy">
  <li><strong>命令接口</strong>：用户通过命令直接使用OS。又分两种：
    <ul class="fancy" style="margin-top:6px">
      <li><strong>联机命令接口</strong>（交互式）：用户输入一条命令，OS立即执行并返回结果。如终端命令行。</li>
      <li><strong>脱机命令接口</strong>（批处理）：用户写好一批命令（作业控制语言），OS按顺序批量执行，执行期间用户不能干预。</li>
    </ul>
  </li>
  <li><strong>程序接口（系统调用接口）</strong>：程序在代码中调用OS提供的服务（如 read()、write()、fork()）。这是<strong>用户程序获得OS服务的唯一方式</strong>。</li>
  <li><strong>GUI 图形用户界面</strong>：通过鼠标点击、拖拽等图形方式操作，本质上调用的也是命令接口或程序接口。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">易错辨析：命令接口 vs 程序接口</span>
  <p>命令接口是给<strong>用户</strong>用的（通过键盘输入命令），程序接口是给<strong>程序</strong>用的（通过系统调用）。GUI 不是一种独立的接口类型，它最终也调用命令接口或程序接口。</p>
</div>

<h3 class="sub">三、操作系统的四大基本特征</h3>
<p>这是408高频考点，四个特征之间的关系要理解透彻。</p>

<h4 class="sub">1. 并发（Concurreny）——最重要的特征</h4>
<p><strong>并发</strong>是指两个或多个事件在<strong>同一时间间隔内</strong>发生。在单处理机系统中，多个程序同时运行时，实际上是<strong>宏观上同时运行、微观上交替执行</strong>的——CPU在多个程序间快速切换，让人感觉它们在同时运行。</p>

<p><strong>并行</strong>是指两个或多个事件在<strong>同一时刻</strong>发生，需要多核/多处理机才能真正实现。</p>

<div class="callout key">
  <span class="callout-title">并发 vs 并行（必考辨析）</span>
  <p><strong>并发</strong>：单核CPU也能做到——通过时间片轮转，多个程序在一段时间内交替使用CPU。宏观上"同时"，微观上"交替"。<br/>
  <strong>并行</strong>：必须有多核/多CPU——多个程序在同一时刻真正同时在不同的核上执行。<br/>
  打个比方：并发是一个厨师同时做3道菜（炒一会儿A，再炒一会儿B），并行是3个厨师各做一道菜。</p>
</div>

<p><strong>为什么说并发是最重要的特征？</strong>因为如果没有并发（即同一时刻只有一个程序在运行），就不存在"多个程序共享资源"的问题，也就不需要共享、不会有虚拟和异步。可以说，<strong>并发是其他三个特征的基础</strong>。</p>

<h4 class="sub">2. 共享（Sharing）</h4>
<p><strong>共享</strong>是指系统中的资源可供内存中多个并发执行的进程共同使用。共享分两种方式：</p>
<ul class="fancy">
  <li><strong>互斥共享</strong>：某些资源在一段时间内只允许一个进程访问。如打印机，A在打印时B不能用。这种资源叫<strong>临界资源</strong>。</li>
  <li><strong>同时访问</strong>：某些资源允许多个进程"同时"访问——实际上是交替访问，但每个进程都感觉自己在独占。如磁盘文件，多个进程可以"同时"读取。</li>
</ul>

<h4 class="sub">3. 虚拟（Virtual）</h4>
<p><strong>虚拟</strong>是指把一个物理实体变为若干个逻辑上的对应物。OS的虚拟技术主要有：</p>
<ul class="fancy">
  <li><strong>虚拟处理器</strong>：多道程序并发执行时，每个程序都以为自己独占了CPU——实际上是通过时分复用实现的。</li>
  <li><strong>虚拟内存</strong>：通过请求分页，让程序以为自己有很大的内存——实际上只装入部分页面到物理内存。</li>
  <li><strong>虚拟设备</strong>：通过SPOOLing技术，把一台独占设备（如打印机）虚拟成多台逻辑设备，让多个用户"同时"使用。</li>
</ul>

<h4 class="sub">4. 异步（Asynchrony）</h4>
<p><strong>异步</strong>是指多道程序并发执行时，由于资源竞争和共享，程序的执行是<strong>走走停停</strong>的、以<strong>不可预知的速度</strong>推进。比如程序A正在运行，突然I/O完成中断了它，OS转去执行程序B，A就被暂停了。</p>

<div class="callout key">
  <span class="callout-title">四大特征的关系（重要）</span>
  <p><strong>并发是基础</strong>。有了并发，才需要共享（多个程序共用资源）；有了并发和共享，才能实现虚拟（时分/空分复用）；有了并发，程序才会走走停停，产生异步。如果没有并发（单道程序），就没有共享/虚拟/异步的问题。四个特征中，<strong>并发和共享是最基本的</strong>，虚拟和异步是并发和共享的必然结果。</p>
</div>

<div class="callout warn">
  <span class="callout-title">考试陷阱</span>
  <p>题目常问"以下哪个不是OS的基本特征"，要记住是<strong>并发、共享、虚拟、异步</strong>这四个。不要混淆"并发"与"并行"，不要选"同步"（同步是进程间协调的技术，不是OS特征）。</p>
</div>
      `,
    },

    /* ============== 1.2 操作系统的发展与分类 ============== */
    {
      id: "sec-history",
      num: "1.2",
      title: "操作系统的发展与分类",
      kicker: "发展历程",
      lead: "操作系统从无到有，经历了手工操作、批处理、分时、实时等阶段。理解每个阶段解决了什么问题、又带来了什么新问题，是把握OS发展脉络的关键。",
      body: `
<h3 class="sub">一、操作系统的发展历程</h3>
<p>操作系统的发展是由<strong>矛盾驱动</strong>的——每个阶段的痛点催生了下一阶段的解决方案。</p>

<h4 class="sub">1. 手工操作阶段（1940s~1950s）</h4>
<p>最早的计算机没有操作系统。程序员直接在控制台上用打孔纸带输入程序，运行完毕后取走结果。特点：</p>
<ul class="fancy">
  <li>用户独占全机——资源利用率高（不会争用），但<strong>CPU利用率极低</strong>。</li>
  <li><strong>核心矛盾：人机矛盾</strong>——人工操作（装纸带、按按钮）的时间远大于程序运行时间，CPU大量时间在等人。</li>
</ul>

<h4 class="sub">2. 批处理阶段（1950s~1960s）</h4>
<p>为了解决人机矛盾，引入了<strong>批处理</strong>：把一批作业事先录入磁带，OS自动依次执行，减少人工干预。分两种：</p>

<p><strong>单道批处理</strong>：内存中一次只有一道作业。OS从磁带读一道作业到内存→执行→输出结果→读下一道。</p>
<ul class="fancy">
  <li>解决了人机矛盾（自动执行，不需人等）。</li>
  <li><strong>新矛盾：CPU与I/O速度不匹配</strong>。作业执行I/O时CPU空闲等待，利用率仍低。</li>
</ul>

<p><strong>多道批处理</strong>（关键突破）：内存中同时放入多道程序，当一道程序因I/O等待时，CPU转去执行另一道程序。</p>

<div class="figure">
  <svg viewBox="0 0 600 180" width="600" height="180" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="18" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">单道 vs 多道程序执行对比</text>
    <g font-size="10">
      <text x="20" y="45" fill="#5a6478">单道：</text>
      <rect x="70" y="30" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="110" y="46" text-anchor="middle">A计算</text>
      <rect x="150" y="30" width="80" height="24" fill="#f8f9fc" stroke="#8b93a7"/><text x="190" y="46" text-anchor="middle" fill="#8b93a7">A等待I/O</text>
      <rect x="230" y="30" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="270" y="46" text-anchor="middle">A计算</text>
      <rect x="310" y="30" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="350" y="46" text-anchor="middle">B计算</text>
      <rect x="390" y="30" width="80" height="24" fill="#f8f9fc" stroke="#8b93a7"/><text x="430" y="46" text-anchor="middle" fill="#8b93a7">B等待I/O</text>
      <text x="20" y="95" fill="#5a6478">多道：</text>
      <rect x="70" y="80" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="110" y="96" text-anchor="middle">A计算</text>
      <rect x="150" y="80" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="190" y="96" text-anchor="middle">B计算</text>
      <rect x="230" y="80" width="80" height="24" fill="#fdeee2" stroke="#e8783a"/><text x="270" y="96" text-anchor="middle">A计算</text>
      <rect x="310" y="80" width="80" height="24" fill="#e3f6ec" stroke="#1f9d63"/><text x="350" y="96" text-anchor="middle">B计算</text>
    </g>
    <text x="300" y="140" text-anchor="middle" font-size="11" fill="#d04444" font-weight="700">多道程序：A等待I/O时CPU执行B，CPU利用率大幅提高</text>
    <text x="300" y="160" text-anchor="middle" font-size="10" fill="#8b93a7">但多道批处理无交互能力，用户提交后只能等结果</text>
  </svg>
  <div class="figure-caption">图 1.2.1　单道与多道程序执行对比</div>
</div>

<p><strong>多道程序设计原理</strong>：内存中同时驻留多道程序，它们在CPU上交替运行。当一道程序因I/O请求而阻塞时，OS调度另一道就绪程序占用CPU运行。这样<strong>CPU与I/O可以并行工作</strong>，大大提高了资源利用率。</p>

<div class="callout warn">
  <span class="callout-title">易错：多道 ≠ 并行</span>
  <p>多道程序在单核CPU上是<strong>并发</strong>执行（交替），不是并行。只有多核CPU上才是并行。"多道"指的是内存中有多道程序，不代表它们在同一时刻同时在执行。</p>
</div>

<h4 class="sub">3. 分时系统（1960s）</h4>
<p>多道批处理虽提高了利用率，但用户提交作业后<strong>不能交互</strong>，必须等批处理完成才能看到结果。为此出现了分时系统：</p>
<p><strong>核心思想</strong>：把CPU的时间分成很短的<strong>时间片</strong>，轮流分配给各个联机终端的用户。每个用户通过终端与计算机交互，感觉自己在独占计算机。</p>
<p><strong>四大特征</strong>：</p>
<ul class="fancy">
  <li><strong>同时性</strong>（多路性）：多个用户同时使用同一台计算机。</li>
  <li><strong>交互性</strong>：用户能与程序进行交互（输入命令、看到结果、再输入）。</li>
  <li><strong>独立性</strong>：各用户感觉独占计算机，互不干扰。</li>
  <li><strong>及时性</strong>：系统响应时间较短（通常1~3秒内）。</li>
</ul>

<h4 class="sub">4. 实时系统</h4>
<p><strong>实时系统</strong>要求系统在<strong>严格的时间限制内</strong>响应外部事件，主要用于过程控制、实时数据处理等场景。</p>
<ul class="fancy">
  <li><strong>硬实时</strong>：必须在绝对期限内完成响应，否则会造成灾难性后果（如导弹制导、核反应堆控制）。超时即失败。</li>
  <li><strong>软实时</strong>：偶尔超时可以接受，但会影响质量（如视频流、在线游戏）。</li>
</ul>

<h3 class="sub">二、各种系统的对比</h3>
<table class="cmp">
  <tr><th>系统类型</th><th>交互性</th><th>响应时间</th><th>多用户</th><th>主要目标</th></tr>
  <tr><td>单道批处理</td><td>无</td><td>长（批处理完成才有）</td><td>否</td><td>减少人工干预</td></tr>
  <tr><td>多道批处理</td><td>无</td><td>长</td><td>否</td><td>提高资源利用率</td></tr>
  <tr><td>分时系统</td><td>有</td><td>短（时间片轮转）</td><td>是</td><td>提供交互、公平响应</td></tr>
  <tr><td>实时系统</td><td>有（特定）</td><td>极短（严格期限）</td><td>可多用户</td><td>及时响应、高可靠</td></tr>
</table>

<div class="callout exam">
  <span class="callout-title">考点提示</span>
  <p>常考"分时系统与实时系统的区别"——分时系统追求<strong>公平和交互</strong>（时间片轮转），实时系统追求<strong>及时和可靠</strong>（优先级驱动，不强调公平）。还要记住多道批处理<strong>没有交互性</strong>。</p>
</div>

<h3 class="sub">三、其他操作系统类型</h3>
<ul class="fancy">
  <li><strong>网络操作系统</strong>：管理网络中的计算机，提供网络通信和资源共享（如Windows Server）。</li>
  <li><strong>分布式操作系统</strong>：多台计算机通过网络连接，统一管理，用户感觉像一台计算机。</li>
  <li><strong>个人计算机操作系统</strong>：单用户使用，如Windows、macOS。</li>
  <li><strong>嵌入式操作系统</strong>：运行在嵌入式设备上，资源受限，实时性要求高。</li>
</ul>
      `,
    },

    /* ============== 1.3 操作系统的运行环境 ============== */
    {
      id: "sec-env",
      num: "1.3",
      title: "操作系统的运行环境",
      kicker: "核心概念",
      lead: "内核态与用户态的区分、状态切换机制、系统调用、中断与异常——这些是理解操作系统如何保护自己、如何为用户程序服务的关键概念。",
      body: `
<h3 class="sub">一、内核态与用户态</h3>
<p>为了防止用户程序破坏操作系统和影响其他程序，CPU设置了两种运行状态：</p>
<ul class="fancy">
  <li><strong>内核态（管态、核心态）</strong>：CPU运行操作系统内核代码的状态。此时可以执行所有指令，访问所有硬件资源。</li>
  <li><strong>用户态（目态）</strong>：CPU运行用户程序的状态。此时只能执行非特权指令，不能直接访问硬件和关键资源。</li>
</ul>

<p><strong>特权指令</strong>：只能在内核态执行的指令，如：
  清内存、置时钟、停机、开/关中断、修改PSW、I/O指令、访管指令等。</p>
<p><strong>非特权指令</strong>：用户态可以执行的指令，如普通的算术运算、访存指令等。</p>

<div class="callout key">
  <span class="callout-title">为什么要分两种状态？</span>
  <p>想象一下，如果用户程序能执行特权指令，它可以随意修改操作系统代码、清空别人的内存、直接操控硬件——整个系统会崩溃。所以<strong>内核态/用户态的分离是OS自我保护的机制</strong>。</p>
</div>

<h3 class="sub">二、状态切换机制</h3>
<p>两种状态的切换方向和机制不同，这是高频考点：</p>

<div class="figure">
  <svg viewBox="0 0 600 200" width="600" height="200" xmlns="http://www.w3.org/2000/svg">
    <rect x="60" y="70" width="180" height="60" rx="10" fill="#2b3a8c"/>
    <text x="150" y="95" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">内核态</text>
    <text x="150" y="115" text-anchor="middle" fill="#cfd6f5" font-size="11">运行OS内核</text>
    <rect x="360" y="70" width="180" height="60" rx="10" fill="#1f9d63"/>
    <text x="450" y="95" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">用户态</text>
    <text x="450" y="115" text-anchor="middle" fill="#cfe8da" font-size="11">运行用户程序</text>
    <line x1="240" y1="85" x2="358" y2="85" stroke="#e8783a" stroke-width="2"/>
    <polygon points="358,85 352,81 352,89" fill="#e8783a"/>
    <text x="300" y="78" text-anchor="middle" font-size="11" fill="#e8783a" font-weight="700">执行特权指令修改PSW</text>
    <line x1="358" y1="115" x2="242" y2="115" stroke="#d04444" stroke-width="2"/>
    <polygon points="242,115 248,111 248,119" fill="#d04444"/>
    <text x="300" y="108" text-anchor="middle" font-size="11" fill="#d04444" font-weight="700">中断/异常/系统调用</text>
    <text x="300" y="135" text-anchor="middle" font-size="10" fill="#8b93a7">由硬件完成切换</text>
    <text x="300" y="170" text-anchor="middle" font-size="11" fill="#d04444" font-weight="700">用户态→内核态：硬件自动完成</text>
    <text x="300" y="190" text-anchor="middle" font-size="11" fill="#e8783a" font-weight="700">内核态→用户态：执行特权指令</text>
  </svg>
  <div class="figure-caption">图 1.3.1　内核态与用户态的切换</div>
</div>

<h4 class="sub">1. 用户态 → 内核态（由硬件完成）</h4>
<p>触发方式有三种：</p>
<ul class="fancy">
  <li><strong>系统调用（访管指令/陷入指令）</strong>：用户程序主动请求OS服务。如调用 read() 读文件。</li>
  <li><strong>异常（内部中断）</strong>：程序执行出错，如除零、缺页、地址越界。</li>
  <li><strong>外部中断</strong>：外部设备发出中断信号，如I/O完成、时钟中断。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">为什么用户态→内核态必须由硬件完成？</span>
  <p>如果由软件（用户程序自己）完成切换，那恶意程序可以伪造切换，直接进入内核态为所欲为。所以<strong>状态切换必须由硬件完成，用户程序无法伪造</strong>。这是OS安全性的根本保障。</p>
</div>

<h4 class="sub">2. 内核态 → 用户态（由OS执行特权指令）</h4>
<p>OS在内核态完成服务后，通过执行一条特权指令（如修改PSW/程序状态字）将CPU切换回用户态，恢复用户程序执行。</p>

<h3 class="sub">三、系统调用</h3>
<p><strong>系统调用</strong>是用户程序获得操作系统服务的<strong>唯一方式</strong>。当用户程序需要OS提供服务（如文件操作、进程控制、I/O操作）时，通过执行<strong>访管指令（陷入指令/trap指令）</strong>自愿进入内核态。</p>

<p>系统调用的过程：</p>
<ol class="fancy">
  <li>用户程序执行访管指令，产生<strong>自愿陷入</strong>。</li>
  <li>硬件自动保存用户态现场（PC、PSW入栈），切换到内核态。</li>
  <li>OS根据系统调用号找到对应的服务程序入口。</li>
  <li>执行系统调用服务程序。</li>
  <li>执行完毕后，恢复用户态现场，返回用户程序。</li>
</ol>

<div class="callout warn">
  <span class="callout-title">系统调用 vs 库函数（易混）</span>
  <p><strong>库函数</strong>（如C语言的 printf、malloc）是编译器/语言提供的函数，它<strong>可能</strong>封装了系统调用（printf最终调用write系统调用），也可能不涉及系统调用（如 abs、strlen 是纯计算）。<strong>系统调用是OS提供的</strong>，库函数是语言库提供的。使用系统调用一定会从用户态进入内核态，而库函数不一定。</p>
</div>

<h3 class="sub">四、中断与异常</h3>
<table class="cmp">
  <tr><th>比较项</th><th>中断（外部中断）</th><th>异常（内部中断/例外）</th></tr>
  <tr><td>产生来源</td><td>CPU外部（I/O设备、时钟）</td><td>CPU内部执行指令时</td></tr>
  <tr><td>同步/异步</td><td>异步（与当前指令无关）</td><td>同步（由当前指令引起）</td></tr>
  <tr><td>典型例子</td><td>I/O完成中断、时钟中断</td><td>缺页、除零、地址越界、溢出</td></tr>
  <tr><td>返回行为</td><td>中断处理后返回被中断的下一条指令</td><td>异常处理后可能重新执行当前指令（如缺页）或终止程序（如除零）</td></tr>
</table>

<h3 class="sub">五、中断处理的一般过程</h3>
<ol class="fancy">
  <li><strong>关中断</strong>：进入不可中断状态，保证接下来保存现场的过程不被打断。</li>
  <li><strong>保存断点</strong>：把PC（和PSW）压入栈，记录被中断时的位置。<strong>由硬件完成</strong>。</li>
  <li><strong>引出中断服务程序</strong>：根据中断源找到中断服务程序的入口地址，装入PC。</li>
  <li><strong>保存现场</strong>：保存通用寄存器等内容。<strong>由软件（中断服务程序）完成</strong>。</li>
  <li><strong>开中断</strong>：允许更高级中断嵌套（多重中断时）。</li>
  <li><strong>执行中断服务</strong>：处理中断事件。</li>
  <li><strong>关中断</strong>：准备恢复现场。</li>
  <li><strong>恢复现场</strong>：恢复通用寄存器等内容。</li>
  <li><strong>开中断并中断返回</strong>：执行IRET，从栈弹出PC和PSW，返回被中断的程序。</li>
</ol>

<div class="callout key">
  <span class="callout-title">硬件完成 vs 软件完成（重要区分）</span>
  <p><strong>关中断和保存断点（PC/PSW）是硬件自动完成的</strong>——这一步不能被中断，必须原子完成。<strong>保存通用寄存器等现场是软件完成的</strong>（由中断服务程序完成）。这是高频考点。</p>
</div>

<div class="callout exam">
  <span class="callout-title">考试陷阱</span>
  <p>① 访管指令/陷入指令是<strong>用户态执行的</strong>非特权指令，执行后自愿进入内核态。② 用户态能执行什么：非特权指令、访管指令。③ 内核态能执行什么：所有指令包括特权指令。④ 中断处理时先关中断（保护断点保存不被打断），后开中断（允许嵌套）。</p>
</div>
      `,
    },

    /* ============== 1.4 操作系统体系结构 ============== */
    {
      id: "sec-arch",
      num: "1.4",
      title: "操作系统的体系结构",
      kicker: "体系结构",
      lead: "操作系统的体系结构决定了内核包含哪些功能模块。大内核和微内核是两种主流设计哲学，各有优劣。",
      body: `
<h3 class="sub">一、大内核（宏内核/单内核）</h3>
<p><strong>大内核</strong>将操作系统的所有功能模块（进程管理、内存管理、文件系统、设备驱动、网络协议栈等）<strong>都运行在内核态</strong>。</p>
<ul class="fancy">
  <li><strong>优点</strong>：各模块之间直接函数调用，不需要切换用户态/内核态，<strong>性能高</strong>。</li>
  <li><strong>缺点</strong>：内核庞大复杂，一个模块出错可能导致整个系统崩溃；维护和修改困难。</li>
  <li><strong>典型代表</strong>：Linux。</li>
</ul>

<h3 class="sub">二、微内核</h3>
<p><strong>微内核</strong>只把最基本的功能（进程管理、进程通信、虚拟内存等）留在内核态，其他功能（文件系统、设备驱动、网络等）放到<strong>用户态</strong>作为服务进程运行。</p>
<ul class="fancy">
  <li><strong>优点</strong>：内核小，可靠性高（一个服务崩溃不会拖垮整个系统）；易于扩展和维护。</li>
  <li><strong>缺点</strong>：各服务之间需要通过<strong>消息传递</strong>（进程间通信）来协作，每次都要切换用户态/内核态，<strong>性能低</strong>。</li>
  <li><strong>典型代表</strong>：Windows NT、macOS（Mach微内核）。</li>
</ul>

<div class="callout key">
  <span class="callout-title">为什么微内核性能低？</span>
  <p>在大内核中，文件系统调用内存管理是<strong>直接函数调用</strong>，不需要切换状态。但在微内核中，文件系统在用户态运行，它要请求内核的内存管理服务，必须通过<strong>消息传递</strong>：文件系统发消息→内核转发→内存管理服务处理→内核转发回复。每次消息传递都要经历<strong>用户态↔内核态的切换</strong>，开销很大。所以微内核的<strong>性能低于大内核</strong>。</p>
</div>

<h3 class="sub">三、大内核 vs 微内核对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>大内核</th><th>微内核</th></tr>
  <tr><td>内核大小</td><td>大</td><td>小</td></tr>
  <tr><td>运行状态</td><td>所有模块在内核态</td><td>仅最基本模块在内核态，其余在用户态</td></tr>
  <tr><td>性能</td><td>高（直接函数调用）</td><td>低（频繁消息传递和状态切换）</td></tr>
  <tr><td>可靠性</td><td>低（一处崩溃全盘崩溃）</td><td>高（服务崩溃不影响内核）</td></tr>
  <tr><td>可扩展性</td><td>差</td><td>好</td></tr>
  <tr><td>维护难度</td><td>高</td><td>低</td></tr>
  <tr><td>典型代表</td><td>Linux</td><td>Windows NT</td></tr>
</table>

<h3 class="sub">四、其他体系结构</h3>
<ul class="fancy">
  <li><strong>分层式</strong>：OS分为多层，每层只使用下层提供的服务。优点是结构清晰，缺点是层间调用开销大。</li>
  <li><strong>模块化</strong>：把内核分为若干模块，模块间通过接口通信。介于大内核和微内核之间。</li>
</ul>

<h3 class="sub">五、操作系统的引导过程</h3>
<p>计算机从上电到OS运行，经历以下步骤：</p>
<ol class="fancy">
  <li><strong>上电</strong>：CPU从固定地址（如0xFFFFFFF0）开始执行BIOS（固件）。</li>
  <li><strong>BIOS自检（POST）</strong>：检测硬件是否正常。</li>
  <li><strong>BIOS加载引导程序</strong>：从启动盘的第一扇区（MBR）加载引导程序到内存。</li>
  <li><strong>引导程序加载OS内核</strong>：引导程序从磁盘读取OS内核映像到内存。</li>
  <li><strong>OS内核初始化</strong>：初始化各子系统（进程管理、内存管理、文件系统等）。</li>
  <li><strong>启动系统进程</strong>：创建init进程，启动各种系统服务。</li>
  <li><strong>等待用户登录</strong>：显示登录界面。</li>
</ol>

<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① OS四大特征及其关系（并发是基础）；② 并发≠并行；③ 用户态→内核态由硬件完成，内核态→用户态由特权指令完成；④ 系统调用是用户程序获得OS服务的唯一方式；⑤ 中断（外部异步）vs异常（内部同步）；⑥ 断点保存硬件完成、现场保存软件完成；⑦ 大内核性能高、微内核可靠性强。</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "并发vs并行的区别", desc: "并发单核也能做到(交替)，并行需多核(同时刻)", lvl: "h" },
    { title: "用户态→内核态的切换", desc: "由中断/异常/系统调用触发，硬件完成", lvl: "h" },
    { title: "系统调用与库函数的区别", desc: "系统调用是OS提供、必进内核态；库函数是语言库提供", lvl: "m" },
    { title: "中断vs异常", desc: "外部异步vs内部同步，返回行为不同", lvl: "m" },
    { title: "OS四大特征及关系", desc: "并发是基础，共享/虚拟/异步依赖并发", lvl: "h" },
    { title: "大内核vs微内核", desc: "性能vs可靠性，消息传递开销", lvl: "m" },
    { title: "多道程序设计原理", desc: "多道交替执行提高CPU利用率", lvl: "m" },
    { title: "分时vs实时系统", desc: "公平交互vs及时可靠", lvl: "l" },
    { title: "中断处理过程", desc: "关中断→保存断点(硬件)→引出服务→保存现场(软件)→开中断→服务→关中断→恢复→开中断返回", lvl: "m" },
    { title: "OS引导过程", desc: "BIOS→自检→引导程序→内核→初始化", lvl: "l" },
  ],
  mindmap: "",
}, { quiz: {
  questions: [
    /* ---- 1.1 基本概念 ---- */
    {
      type: "choice", sec: "sec-basic",
      q: "操作系统的基本特征中，最重要的特征是？",
      options: ["共享", "虚拟", "并发", "异步"],
      answer: 2,
      explain: "并发是操作系统最重要的特征。并发与共享是操作系统最基本的两个特征且互为存在条件：没有并发谈不上共享，没有共享也无法真正并发。虚拟和异步建立在并发之上。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "关于并发与并行，下列说法正确的是？",
      options: [
        "并发是指同一时刻真正同时执行，需要多核支持",
        "并行是指同一时间间隔内交替执行，单核即可实现",
        "并发是指宏观上同时、微观上交替执行，单核也可实现",
        "并发和并行含义相同，没有区别"
      ],
      answer: 2,
      explain: "并发：同一时间间隔内发生（宏观同时、微观交替），单核即可实现。并行：同一时刻真正同时发生，需要多个 CPU/多核。操作系统的并发性指并发而非物理并行。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "下列资源中，采用互斥共享方式的是？",
      options: ["磁盘", "可重入代码", "打印机", "主存空间"],
      answer: 2,
      explain: "互斥共享指一段时间内只允许一个进程访问的资源（临界资源），如打印机。磁盘、可重入代码、主存空间可在宏观上被多个进程“同时访问”（微观交替），属同时访问方式。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "操作系统通过 SPOOLing 技术把一台独占设备虚拟为多台逻辑设备，这体现了操作系统的哪个特征？",
      options: ["并发", "共享", "虚拟", "异步"],
      answer: 2,
      explain: "虚拟特征：把一个物理实体变为多个逻辑上的对应物。虚拟设备是典型例子（SPOOLing 把独占的打印机虚拟为多台逻辑打印机）。虚拟处理器（时分）、虚拟内存（空分）也是虚拟的体现。"
    },
    {
      type: "tf", sec: "sec-basic",
      q: "操作系统既是硬件与用户的接口，也是软件与硬件的接口。",
      answer: 0,
      explain: "正确。操作系统向下管理硬件资源（与硬件接口），向上为用户和应用程序提供接口（命令接口、系统调用、GUI），是计算机系统中最基本的系统软件。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "用户程序请求操作系统服务（如读文件）所使用的接口是？",
      options: ["命令接口", "程序接口（系统调用）", "GUI", "设备接口"],
      answer: 1,
      explain: "程序接口即系统调用，是用户程序（应用程序）请求 OS 服务的接口。命令接口面向用户交互（联机/脱机命令），GUI 面向普通用户，都不是用户程序调用的接口。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "操作系统的四大管理功能不包括？",
      options: ["处理机管理", "存储器管理", "数据管理", "设备管理"],
      answer: 2,
      explain: "四大管理功能：处理机管理、存储器管理、设备管理、文件管理。“数据管理”不是标准说法，文件管理（管理外存上的文件数据）才是。"
    },

    /* ---- 1.2 发展分类 ---- */
    {
      type: "choice", sec: "sec-history",
      q: "单道批处理系统的主要缺点是？",
      options: [
        "无自动性，需人工干预",
        "CPU 与 I/O 交替工作，资源利用率低，且无交互能力",
        "及时性差，不适合交互",
        "系统可靠性低"
      ],
      answer: 1,
      explain: "单道批处理实现了自动性（自动、顺序运行），但内存只有一道程序，CPU 等待 I/O 时空闲，利用率低；且作业运行期间无法交互。C 说的是实时/分时角度，不是单道批处理的主要缺点。"
    },
    {
      type: "choice", sec: "sec-history",
      q: "多道批处理系统与单道批处理系统相比，主要优点是？",
      options: [
        "具有交互能力",
        "资源利用率高、系统吞吐量大",
        "响应时间短",
        "实现简单"
      ],
      answer: 1,
      explain: "多道批处理让多道程序交替占用 CPU，CPU 等待 I/O 时切换执行其他程序，资源利用率大幅提高、吞吐量大。但它仍无交互能力，响应时间也不短。"
    },
    {
      type: "choice", sec: "sec-history",
      q: "分时系统的主要特点是？",
      options: [
        "及时响应外部事件，可靠性高",
        "交互性、多路性、独立性、及时性",
        "无交互、吞吐量大",
        "单用户独占"
      ],
      answer: 1,
      explain: "分时系统通过时间片轮转实现多用户交互，四大特点：多路性、交互性、独立性、及时性。A 是实时系统的特点，C 是批处理的特点。"
    },
    {
      type: "tf", sec: "sec-history",
      q: "实时系统要求响应时间比分时系统更严格，且可靠性要求更高。",
      answer: 0,
      explain: "正确。实时系统的核心目标是及时响应（硬实时必须在规定时间内完成）和高可靠性，响应要求比分时系统严格得多，常用于实时控制、导弹制导等场景。"
    },
    {
      type: "choice", sec: "sec-history",
      q: "区分硬实时与软实时系统的依据是？",
      options: [
        "是否支持多用户",
        "是否必须在规定时间内完成任务，超时是否致命",
        "是否使用时间片",
        "是否支持虚拟内存"
      ],
      answer: 1,
      explain: "硬实时：必须在规定时间完成，超时后果严重（导弹控制）。软实时：允许偶尔超时（多媒体）。划分依据是及时性要求的严格程度，与多用户、时间片、虚拟内存无关。"
    },

    /* ---- 1.3 运行环境 ---- */
    {
      type: "choice", sec: "sec-env",
      q: "下列指令中，属于特权指令的是？",
      options: ["加法指令", "I/O 指令", "转移指令", "取数指令"],
      answer: 1,
      explain: "特权指令只能在内核态执行，包括 I/O 指令、停机指令、设置时钟、修改 PSW/中断屏蔽/页表等。加法、转移、取数都是非特权指令，用户态也可执行。"
    },
    {
      type: "tf", sec: "sec-env",
      q: "用户态程序执行特权指令会产生异常（保护性中断/非法指令异常）。",
      answer: 0,
      explain: "正确。用户态下执行特权指令会触发保护性异常（非法指令异常），由 CPU 检测发现，转入内核态处理。这正是 CPU 两种状态存在的意义——保护系统资源。"
    },
    {
      type: "choice", sec: "sec-env",
      q: "用户态切换到内核态的唯一途径是？",
      options: [
        "执行特权指令",
        "中断、异常或陷入（系统调用）",
        "修改 PSW",
        "调用普通函数"
      ],
      answer: 1,
      explain: "用户态→内核态的唯一途径是中断、异常或陷入（访管/系统调用），且切换由硬件中断机构自动完成。内核态→用户态才是由 OS 执行特权指令修改 PSW 完成。"
    },
    {
      type: "choice", sec: "sec-env",
      q: "关于系统调用，下列说法错误的是？",
      options: [
        "系统调用是用户程序与内核交互的入口",
        "系统调用执行过程中会发生用户态到内核态的切换",
        "printf 等库函数本身就是系统调用",
        "系统调用比普通函数调用开销更大"
      ],
      answer: 2,
      explain: "printf 是库函数，其底层会调用系统调用（write），但库函数本身不是系统调用。系统调用在内核态执行、涉及状态切换，开销比普通用户态函数调用大。A、B、D 均正确。"
    },
    {
      type: "choice", sec: "sec-env",
      q: "下列事件中，属于异常（内中断）的是？",
      options: ["I/O 设备发出中断请求", "时钟中断", "除零错误", "键盘输入产生中断"],
      answer: 2,
      explain: "异常是 CPU 内部、与当前指令同步的事件，如除零、缺页、非法指令、越界。I/O 中断、时钟中断、键盘中断都是外部异步事件，属于中断（外中断）。"
    },
    {
      type: "tf", sec: "sec-env",
      q: "中断是异步的、与当前指令无关，异常是同步的、由当前指令引起。",
      answer: 0,
      explain: "正确。外中断来自 CPU 外部（I/O、时钟等），随机异步发生；异常（内中断）由 CPU 内部指令执行引起（缺页、除零、系统调用），与当前指令同步。"
    },
    {
      type: "choice", sec: "sec-env",
      q: "中断处理过程中，“保存断点”（PC 和 PSW 入栈）是由谁完成的？",
      options: [
        "中断服务程序",
        "操作系统内核程序",
        "硬件（中断机构）在响应时自动完成",
        "用户程序"
      ],
      answer: 2,
      explain: "保存断点由硬件在中断响应时自动完成（PC、PSW 入栈），保证中断返回时能恢复现场。保存/恢复现场（通用寄存器等）则由中断服务程序完成。区分“保存断点”（硬件）与“保存现场”（软件）。"
    },
    {
      type: "choice", sec: "sec-env",
      q: "内核态切换到用户态的实现方式是？",
      options: [
        "通过中断机构自动完成",
        "由 OS 执行特权指令修改 PSW 的状态位",
        "由用户程序直接执行",
        "由硬件定时器完成"
      ],
      answer: 1,
      explain: "内核态→用户态由操作系统执行特权指令（如修改 PSW 中的状态位）完成。而用户态→内核态由硬件中断机构自动完成。两者方向相反、机制不同。"
    },

    /* ---- 1.4 体系结构 ---- */
    {
      type: "choice", sec: "sec-arch",
      q: "关于大内核（宏内核），下列说法正确的是？",
      options: [
        "主要功能都在内核中，性能高但可靠性较低",
        "只保留核心功能在内核，性能低但可靠",
        "Linux 采用纯微内核结构",
        "大内核便于模块独立扩展"
      ],
      answer: 0,
      explain: "大内核把进程管理、内存管理、设备管理、文件系统等都放在内核，模块直接调用，性能高；但内核臃肿，一个模块崩溃可能拖垮系统，可靠性低。Linux 是大内核（借鉴微内核思想支持模块化）。"
    },
    {
      type: "choice", sec: "sec-arch",
      q: "微内核的主要缺点是？",
      options: [
        "系统不可靠",
        "用户态与内核态频繁切换、消息传递开销大，性能较低",
        "无法扩展",
        "只适用于单用户系统"
      ],
      answer: 1,
      explain: "微内核把文件系统、设备驱动等放到用户态，服务之间通过消息传递通信，导致频繁的状态切换和 IPC 开销，性能较低。其优点是可靠、易扩展。"
    },
    {
      type: "tf", sec: "sec-arch",
      q: "大内核性能较高但可靠性较低，微内核性能较低但可靠性较高。",
      answer: 0,
      explain: "正确。大内核模块直接调用、无切换开销，性能高，但一个模块故障可能殃及整个内核；微内核内核小、服务独立，可靠性高，但频繁切换和消息传递使性能下降。"
    },
    {
      type: "choice", sec: "sec-arch",
      q: "Windows NT 系列操作系统采用的是？",
      options: ["大内核结构", "微内核结构", "无内核结构", "外核结构"],
      answer: 1,
      explain: "Windows NT 系列采用微内核（混合式，内核只含核心功能，文件系统、驱动等作为服务）。Linux 采用大内核结构。"
    },
    {
      type: "tf", sec: "sec-env",
      q: "系统调用和普通函数调用的区别在于系统调用会从用户态切换到内核态，开销更大。",
      answer: 0,
      explain: "正确。系统调用通过陷入指令触发，从用户态切换到内核态执行，涉及状态切换和中断机制，开销远大于用户态内的普通函数调用。"
    },
  ],
}.questions });
