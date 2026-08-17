window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["os03"] = Object.assign({
  meta: { title: "第三章 同步、互斥与死锁", subtitle: "操作系统 · 408 考研精讲" },

  sections: [
    /* ============== 3.1 基本概念 ============== */
    {
      id: "sec-basic",
      num: "3.1",
      title: "同步与互斥的基本概念",
      kicker: "核心基础",
      lead: "临界资源、临界区、同步与互斥——这些是理解PV操作和死锁的基础概念。",
      body: `
<h3 class="sub">一、临界资源与临界区</h3>
<p><strong>临界资源（Critical Resource）</strong>：一次只允许一个进程使用的资源。如打印机（两个进程同时打印会混乱）、共享变量（两个进程同时修改会出错）。</p>
<p><strong>临界区（Critical Section）</strong>：进程中访问临界资源的那段代码。</p>
<div class="callout key">
  <span class="callout-title">通俗理解</span>
  <p>临界资源就像只有一把钥匙的房间——同一时间只能一个人进去。临界区就是开门进去使用房间再出来这段代码。</p>
</div>
<h3 class="sub">二、临界区管理的四条准则</h3>
<table class="cmp">
  <tr><th>准则</th><th>含义</th><th>为什么需要</th></tr>
  <tr><td><strong>空闲让进</strong></td><td>临界区空闲时，应允许一个进程进入</td><td>不浪费时间</td></tr>
  <tr><td><strong>忙则等待</strong></td><td>临界区已有进程时，其他进程必须等待</td><td>防止同时访问导致错误</td></tr>
  <tr><td><strong>有限等待</strong></td><td>等待进程不能无限等待</td><td>防止饥饿</td></tr>
  <tr><td><strong>让权等待</strong></td><td>等待进程应释放CPU，不要忙等</td><td>提高CPU利用率</td></tr>
</table>
<h3 class="sub">三、同步与互斥</h3>
<p><strong>互斥</strong>：多个进程不能同时访问临界资源——关注排他性。<br/><strong>同步</strong>：多个进程需按一定顺序协调执行——关注先后顺序。</p>
<div class="callout key">
  <span class="callout-title">同步 vs 互斥</span>
  <p>互斥：你不来我才能来。同步：你做完了轮到我做。实际中往往既有同步又有互斥。</p>
</div>
      `,
    },
    /* ============== 3.2 软件与硬件实现 ============== */
    {
      id: "sec-sw-hw",
      num: "3.2",
      title: "互斥的软件与硬件实现方法",
      kicker: "经典算法",
      lead: "从软件算法到硬件指令，有多种实现互斥的方法。理解每种方法的原理和缺陷，有助于理解信号量机制的必要性。",
      body: `
<h3 class="sub">一、软件实现方法</h3>
<h4 class="sub">1. 单标志法</h4>
<p>设共享变量turn表示轮到谁。进程0用完设turn=1，进程1用完设turn=0。</p>
<p><strong>违反空闲让进</strong>——轮到进程1但进程1不想进，进程0也进不去。</p>
<h4 class="sub">2. 双标志法先检查</h4>
<p>先检查对方flag再设自己flag。<strong>违反忙则等待</strong>——可能同时检查通过后同时进入。</p>
<h4 class="sub">3. 双标志法先上锁</h4>
<p>先设自己flag再检查对方。<strong>违反有限等待</strong>——可能互相等待死锁。</p>
<h4 class="sub">4. Peterson算法（正确）</h4>
<p>结合单标志和双标志：flag[i]=true, turn=j，然后检查。满足四准则但仍是忙等。</p>
<div class="callout warn">
  <span class="callout-title">软件方法共同缺点</span>
  <p>都是忙等——等待时循环检查，占用CPU空转，违反让权等待。</p>
</div>
<h3 class="sub">二、硬件实现方法</h3>
<h4 class="sub">1. 中断屏蔽法</h4>
<p>关中断进临界区，开中断出。缺点：用户不能用特权指令，多核只关当前CPU。</p>
<h4 class="sub">2. TestAndSet指令</h4>
<p>原子读取并置true。读到false则进，读到true则重试。<strong>缺点：忙等</strong>。</p>
<h4 class="sub">3. Swap指令</h4>
<p>原子交换两变量。原理类似TS，同样忙等。</p>
      `,
    },
    /* ============== 3.3 信号量与PV操作 ============== */
    {
      id: "sec-semaphore",
      num: "3.3",
      title: "信号量机制与PV操作",
      kicker: "全书最重要考点",
      lead: "PV操作是408操作系统必考大题。理解信号量的原理、掌握互斥与同步的实现、熟练四个经典问题的伪代码，是拿分关键。",
      body: `
<h3 class="sub">一、信号量的基本概念</h3>
<p><strong>信号量（Semaphore）</strong>由Dijkstra提出，本质是一个整型变量S，表示<strong>可用资源数量</strong>。通俗理解：像停车场剩余车位显示牌——S=3还有3个空位，S=-2有2辆车在排队。</p>
<h3 class="sub">二、整型与记录型信号量</h3>
<p><strong>P操作（wait/down）</strong>：S=S-1，若S<0则阻塞等待（申请资源）。<br/>
<strong>V操作（signal/up）</strong>：S=S+1，若S&le;0则唤醒一个等待进程（释放资源）。</p>
<p>整型信号量P操作忙等（违反让权等待）；记录型信号量有等待队列，阻塞而非忙等（满足让权等待）。</p>
<div class="callout key">
  <span class="callout-title">P/V物理含义（必记）</span>
  <p>P=申请资源（S--，S<0阻塞）；V=释放资源（S++，S&le;0唤醒）。S>0剩余资源数，S=0刚好用完，S<0时|S|个进程在等待。</p>
</div>
<h3 class="sub">三、用信号量实现互斥</h3>
<p>设mutex初值<strong>1</strong>（资源最初空闲）：P(mutex)进临界区，V(mutex)出临界区。</p>
<h3 class="sub">四、用信号量实现同步（前趋关系）</h3>
<p>设同步信号量s初值<strong>0</strong>：前趋操作完成后V(s)，后继操作前P(s)。保证B在A之后执行。</p>
<div class="callout warn">
  <span class="callout-title">同步初值为什么是0？</span>
  <p>初值0表示尚无前趋完成。后继P(s)时S=0-1=-1阻塞；前趋V(s)使S=0唤醒后继。</p>
</div>
<h3 class="sub">五、经典问题一：生产者-消费者</h3>
<div class="solution">
  <div class="step"><div class="step-num">信号量</div><div class="step-body">empty=N（空位数）、full=0（产品数）、mutex=1（互斥锁）</div></div>
  <div class="step"><div class="step-num">生产者</div><div class="step-body"><code>P(empty); P(mutex); 放产品; V(mutex); V(full);</code></div></div>
  <div class="step"><div class="step-num">消费者</div><div class="step-body"><code>P(full); P(mutex); 取产品; V(mutex); V(empty);</code></div></div>
  <div class="step"><div class="step-num">陷阱</div><div class="step-body"><strong>P顺序不能错！</strong>必须先P(empty/full)再P(mutex)，否则缓冲区满时生产者拿到mutex后阻塞在P(empty)，消费者也阻塞在P(mutex)——死锁！</div></div>
  <div class="answer">规则：先同步后互斥。V操作顺序无严格要求。</div>
</div>
<h3 class="sub">六、经典问题二：读者-写者</h3>
<p>读读共享、读写互斥、写写互斥。用readcount计数读者数，第一个读者P(rw)锁写者，最后一个读者V(rw)解锁。读者优先方案中写者可能饥饿。</p>
<h3 class="sub">七、经典问题三：哲学家进餐</h3>
<p>5人5筷，同时拿左筷会导致循环等待死锁。解法：限制最多4人同时拿筷，或奇偶号不同取筷顺序打破循环。</p>
<h3 class="sub">八、经典问题四：苹果-橘子</h3>
<p>父放苹果母放橘子，儿子吃橘子女儿吃苹果。empty=N、apple=0、orange=0、mutex=1。各自先P同步后P互斥。</p>
      `,
    },
    /* ============== 3.4 管程 ============== */
    {
      id: "sec-monitor",
      num: "3.4",
      title: "管程",
      kicker: "高级同步",
      lead: "管程是比信号量更高级的同步机制，把共享数据和操作封装在一起，减少了编程出错的可能。",
      body: `
<h3 class="sub">一、管程的定义</h3>
<p><strong>管程（Monitor）</strong>把共享数据结构及操作过程<strong>封装</strong>在一起，自动保证互斥——同一时刻只有一个进程在管程内执行。进程不需要自己加锁解锁。</p>
<h3 class="sub">二、管程的组成</h3>
<ul class="fancy">
  <li>共享数据结构、操作过程、条件变量（wait/signal）、初始化代码</li>
</ul>
<h3 class="sub">三、条件变量</h3>
<p>进程条件不满足时调用wait(x)阻塞自己并<strong>释放管程互斥权</strong>；条件满足时其他进程调用signal(x)唤醒等待者。</p>
<div class="callout warn">
  <span class="callout-title">管程wait vs 信号量P</span>
  <p>管程wait释放互斥权（让出管程），信号量P只阻塞不释放锁。关键区别。</p>
</div>
<h3 class="sub">四、管程vs信号量</h3>
<p>管程自动互斥不易出错，信号量需手动P/V容易出错（忘记V、顺序错）。管程封装性好，信号量更灵活。</p>
      `,
    },
    /* ============== 3.5 死锁 ============== */
    {
      id: "sec-deadlock",
      num: "3.5",
      title: "死锁",
      kicker: "高频重点",
      lead: "死锁是进程因竞争资源而互相等待的状态。理解死锁的条件、预防、避免和检测，尤其银行家算法是408计算大题。",
      body: `
<h3 class="sub">一、死锁的基本概念</h3>
<p><strong>死锁</strong>：多个进程因竞争资源造成僵局，无外力干预将永远无法继续。</p>
<table class="cmp">
  <tr><th>概念</th><th>定义</th><th>CPU状态</th></tr>
  <tr><td>死锁</td><td>多进程互相等待，全部阻塞</td><td>全部阻塞</td></tr>
  <tr><td>饥饿</td><td>某进程长期得不到资源</td><td>该进程等待，其他可能运行</td></tr>
  <tr><td>死循环</td><td>某进程循环执行不阻塞</td><td>占CPU运行</td></tr>
</table>
<h3 class="sub">二、死锁四个必要条件</h3>
<p>必须<strong>同时满足</strong>（缺一不可）：</p>
<table class="cmp">
  <tr><th>条件</th><th>含义</th><th>通俗解释</th></tr>
  <tr><td><strong>互斥</strong></td><td>资源一次只能一个进程用</td><td>资源不能共享</td></tr>
  <tr><td><strong>请求并保持</strong></td><td>持资源时又请求新资源，阻塞时不释放已有的</td><td>拿着旧的要新的，要不到也不放</td></tr>
  <tr><td><strong>不可剥夺</strong></td><td>资源不能被强行夺走</td><td>资源不能抢</td></tr>
  <tr><td><strong>循环等待</strong></td><td>存在进程-资源循环等待链</td><td>你等我我等你转圈等</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">记忆口诀</span>
  <p>互斥、请求并保持、不可剥夺、循环等待——"互请不循"。破坏任何一个就能预防。</p>
</div>
<h3 class="sub">三、死锁预防</h3>
<table class="cmp">
  <tr><th>破坏条件</th><th>方法</th><th>优缺点</th></tr>
  <tr><td>互斥</td><td>SPOOLing把互斥变共享</td><td>有些资源本质互斥不可改</td></tr>
  <tr><td>请求并保持</td><td>预先静态分配（一次申请全部）</td><td>无死锁但利用率低</td></tr>
  <tr><td>不可剥夺</td><td>得不到就释放已有资源</td><td>不适合所有资源</td></tr>
  <tr><td>循环等待</td><td>顺序资源分配（编号按序申请）</td><td>有效但编号困难</td></tr>
</table>
<h3 class="sub">四、死锁避免：银行家算法</h3>
<p>分配前检查是否安全——分配后仍安全则分配，否则不分配。</p>
<h4 class="sub">数据结构</h4>
<ul class="fancy">
  <li><strong>Available</strong>：系统当前可用资源数</li>
  <li><strong>Max</strong>：每个进程最大需求</li>
  <li><strong>Allocation</strong>：已分配资源</li>
  <li><strong>Need = Max - Allocation</strong>：还需资源</li>
</ul>
<h4 class="sub">安全性检查算法</h4>
<ol class="fancy">
  <li>Work = Available（工作向量副本）</li>
  <li>找Need &le; Work的进程，假设它完成，Work += Allocation[i]</li>
  <li>重复直到所有进程完成（安全）或找不到（不安全）</li>
</ol>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">资源A/B/C数量10/5/7。4进程：<br/>Allocation: P0(0,1,0) P1(2,0,0) P2(3,0,2) P3(2,1,1)<br/>Max: P0(7,5,3) P1(3,2,2) P2(9,0,2) P3(2,2,2)<br/>判断是否安全。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">Need = Max-Allocation: P0(7,4,3) P1(1,2,2) P2(6,0,0) P3(0,1,1)<br/>Available = (10,5,7)-(7,2,3) = (3,3,4)</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">Work=(3,3,4): P1的Need(1,2,2)&le;(3,3,4)完成→Work=(5,3,4)<br/>P3的Need(0,1,1)&le;(5,3,4)完成→Work=(7,4,5)<br/>P0的Need(7,4,3)&le;(7,4,5)完成→Work=(7,5,5)<br/>P2的Need(6,0,0)&le;(7,5,5)完成→Work=(10,5,7)</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">全部完成，安全。安全序列：P1→P3→P0→P2。</div></div>
  <div class="answer">系统安全，安全序列P1→P3→P0→P2（不唯一）。</div>
</div>
<h3 class="sub">五、死锁检测与解除</h3>
<p>检测：用资源分配图分析是否存在循环等待。解除：剥夺资源、撤销进程、回退。</p>
<h3 class="sub">六、死锁策略对比</h3>
<table class="cmp">
  <tr><th>策略</th><th>时机</th><th>特点</th></tr>
  <tr><td>预防</td><td>事前破坏条件</td><td>严格限制，利用率低</td></tr>
  <tr><td>避免</td><td>分配时检查安全</td><td>灵活但开销大</td></tr>
  <tr><td>检测与解除</td><td>事后处理</td><td>不影响正常操作但损失大</td></tr>
</table>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① 四准则；② 互斥初值1/同步初值0；③ 生产者消费者P顺序（先同步后互斥否则死锁）；④ 银行家安全序列手算；⑤ 死锁四条件（互请不循）；⑥ 预防vs避免vs检测。PV操作大题必考！</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "PV操作经典问题", desc: "生产者-消费者/读者-写者/哲学家，P操作顺序导致死锁", lvl: "h" },
    { title: "银行家算法", desc: "Available/Max/Allocation/Need矩阵，安全序列求法", lvl: "h" },
    { title: "死锁四必要条件", desc: "互斥/请求并保持/不可剥夺/循环等待", lvl: "h" },
    { title: "信号量初值", desc: "互斥初值1，同步初值0", lvl: "h" },
    { title: "P操作顺序", desc: "先P同步后P互斥，否则死锁", lvl: "h" },
    { title: "死锁预防四方法", desc: "破坏四条件之一", lvl: "m" },
    { title: "死锁vs饥饿vs死循环", desc: "全阻塞/单等待/占CPU运行", lvl: "m" },
    { title: "管程vs信号量", desc: "自动互斥vs手动P/V", lvl: "m" },
    { title: "临界区四准则", desc: "空闲让进/忙则等待/有限等待/让权等待", lvl: "m" },
    { title: "死锁检测与解除", desc: "资源分配图，剥夺/撤销/回退", lvl: "l" },
  ],
  mindmap: "",
}, { quiz: {
  questions: [
    /* ---- 3.1 基本概念 ---- */
    {
      type: "choice", sec: "sec-basic",
      q: "临界区是指？",
      options: [
        "访问临界资源的那段代码",
        "存放临界资源的存储区域",
        "进程进入临界资源前的等待区",
        "操作系统内核中的代码段"
      ],
      answer: 0,
      explain: "临界区是进程中访问临界资源的那段代码。进入区（检查可否进入）和退出区（释放资源）围绕临界区。存放资源的区域是临界资源本身而非临界区。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "下列准则中，不属于临界区管理准则的是？",
      options: ["空闲让进", "忙则等待", "有限等待", "让权等待与忙等"],
      answer: 3,
      explain: "临界区管理四准则：空闲让进、忙则等待、有限等待、让权等待。“让权等待”要求进程等待时放弃CPU（阻塞），与“忙等”（自旋占用CPU）是矛盾的——让权等待正是要避免忙等。故 D 不属于准则。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "进程 P1 需要 P2 产生的数据后才能继续执行，这种关系属于？",
      options: ["互斥", "同步", "死锁", "饥饿"],
      answer: 1,
      explain: "同步是多个进程按一定顺序协调执行（直接制约关系）：P1 依赖 P2 先产生数据，是典型的同步（前趋关系）。互斥是同一资源的互斥访问（间接制约关系）。"
    },
    {
      type: "tf", sec: "sec-basic",
      q: "互斥是同步的一种特殊情况。",
      answer: 0,
      explain: "正确。互斥是“不允许同时访问同一临界资源”（同一资源的排他访问），可看作同步的特例（要求严格串行）。同步更广义，包括各种顺序协调关系。"
    },
    {
      type: "choice", sec: "sec-basic",
      q: "两个进程并发执行，一个在临界区内时，另一个进程应？",
      options: [
        "立即强行进入临界区",
        "在进入区等待，不能进入临界区",
        "直接放弃本进程",
        "修改临界资源"
      ],
      answer: 1,
      explain: "依据“忙则等待”准则：有进程在临界区时，其他进程必须在进入区等待，不能进入临界区。强行进入或修改资源都会破坏互斥。"
    },

    /* ---- 3.2 软硬件实现 ---- */
    {
      type: "choice", sec: "sec-sw-hw",
      q: "单标志法（turn 变量）实现互斥的主要缺陷是？",
      options: [
        "可能两个进程同时进入临界区",
        "违背“空闲让进”：若某进程不使用临界区，另一进程永远无法进入",
        "可能产生饥饿",
        "需要硬件支持"
      ],
      answer: 1,
      explain: "单标志法强制两进程轮流进入（turn 交替），若 P0 不访问临界区，P1 将一直等待 turn=1 而无法进入 → 违背“空闲让进”。它不会同时进入（turn 保证互斥），也不涉及饥饿。"
    },
    {
      type: "choice", sec: "sec-sw-hw",
      q: "双标志先检查后上锁法的主要缺陷是？",
      options: [
        "违背“空闲让进”",
        "检查与上锁不是原子操作，可能两个进程同时进入临界区",
        "只适用于单处理机",
        "会产生饥饿"
      ],
      answer: 1,
      explain: "双标志先检查后上锁：进程先检查对方标志再置自己的标志。“检查”和“上锁”两条指令间可能被中断——两进程都检查完（对方标志为假）后都上锁，同时进入临界区 → 违背“忙则等待”。这是软件方法的经典缺陷。"
    },
    {
      type: "choice", sec: "sec-sw-hw",
      q: "Peterson 算法（结合单、双标志）满足以下哪些准则？",
      options: [
        "空闲让进、忙则等待、有限等待",
        "空闲让进、忙则等待、让权等待",
        "忙则等待、有限等待、让权等待",
        "全部四条准则"
      ],
      answer: 0,
      explain: "Peterson 算法满足空闲让进、忙则等待、有限等待，但进程在进入区是忙等（自旋），不满足“让权等待”。它只适用于两个进程。"
    },
    {
      type: "choice", sec: "sec-sw-hw",
      q: "TestAndSet（TS）指令实现互斥时，进程在进入区采用的等待方式是？",
      options: ["阻塞等待（让权）", "忙等（自旋）", "睡眠等待", "轮流调度"],
      answer: 1,
      explain: "TS 指令用 while(TS(&lock)) 忙等：进程反复执行 TS 指令自旋，直到 lock 为 false。这是忙等，浪费 CPU，不满足“让权等待”。但其优点是可用于多处理机（TS 是原子操作）。"
    },
    {
      type: "tf", sec: "sec-sw-hw",
      q: "中断屏蔽法实现互斥只适用于单处理机系统。",
      answer: 0,
      explain: "正确。中断屏蔽法通过关中断（cli）/开中断（sti）实现互斥，但只对当前处理机有效——在多处理机中，其他处理机仍可能同时访问临界区，故只适用于单处理机。"
    },

    /* ---- 3.3 信号量与PV ---- */
    {
      type: "choice", sec: "sec-semaphore",
      q: "记录型信号量 S 的值为 -3 时，表示？",
      options: [
        "有 3 个可用资源",
        "有 3 个进程正在等待该资源",
        "资源数减为 3",
        "系统发生错误"
      ],
      answer: 1,
      explain: "信号量值为负时，其绝对值 |S| 表示因等待该资源而阻塞的进程数。S=-3 表示有 3 个进程阻塞在等待队列中。S>0 表示可用资源数，S=0 表示资源刚好用完。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "用信号量实现互斥时，互斥信号量 mutex 的初值应为？",
      options: ["0", "1", "N（资源数）", "由进程数决定"],
      answer: 1,
      explain: "互斥信号量初值为 1：第一个进程 P(mutex) 后变为 0 进入临界区，第二个进程 P(mutex) 后变为 -1 阻塞等待，实现互斥。初值 0 会导致第一个进程就阻塞。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "用信号量实现同步（前趋关系）时，同步信号量的初值通常为？",
      options: ["0", "1", "N", "由资源数决定"],
      answer: 0,
      explain: "同步信号量初值为 0：前趋操作完成后 V(s)（变 1），后继操作执行前 P(s)（变 0 后继续）。初值 0 保证“先 V 后 P”的顺序，即后继必须等前趋完成。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "生产者-消费者问题中，若先 P(mutex) 再 P(empty)，当缓冲区为空时可能发生？",
      options: [
        "正常运行",
        "生产者与消费者同时进入缓冲区",
        "死锁：生产者占着 mutex 等 empty，消费者无法 P(mutex)",
        "数据丢失"
      ],
      answer: 2,
      explain: "若生产者先 P(mutex)（占着缓冲区）再 P(empty)，而缓冲区为空（empty=0）则生产者阻塞，但 mutex 仍被其持有；消费者要 P(mutex) 却无法获得 → 互相等待，死锁。正确顺序：先 P(empty)/P(full)（同步）再 P(mutex)（互斥）。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "读者-写者问题中，读者用 count 计数的目的是？",
      options: [
        "限制读者数量",
        "实现“第一个读者加写锁、最后一个读者释放写锁”，使多个读者可同时读",
        "实现写者优先",
        "防止写者饥饿"
      ],
      answer: 1,
      explain: "count 记录当前读者数：第一个读者（count==1）执行 P(rw) 加写锁，最后一个读者（count==0）执行 V(rw) 释放写锁。这样多个读者只需一次加锁，可同时读。写者始终要与 rw 互斥。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "哲学家进餐问题中，5 个哲学家各持一根筷子等另一根筷子会导致？",
      options: ["正常就餐", "饥饿", "死锁", "活锁"],
      answer: 2,
      explain: "5 个哲学家同时拿起左筷子，各自等右筷子（被邻座持有），形成循环等待 → 死锁。防死锁策略：最多 4 人就餐、左右筷同时拿（原子）、奇偶号拿筷顺序不同（破坏循环等待）。"
    },
    {
      type: "tf", sec: "sec-semaphore",
      q: "记录型信号量的 P 操作会让进程阻塞并让出 CPU，满足“让权等待”。",
      answer: 0,
      explain: "正确。记录型信号量的 P 操作中，若 value<0 则把进程插入等待队列并阻塞（让出 CPU），满足“让权等待”。而整型信号量和 TS 指令是忙等，不满足。"
    },
    {
      type: "tf", sec: "sec-semaphore",
      q: "在 PV 操作中，V 操作的顺序通常可以交换，而 P 操作的顺序不能随意颠倒。",
      answer: 0,
      explain: "正确。P 操作顺序不能颠倒：先 P(同步)再 P(互斥)，否则可能死锁（占着互斥资源等同步资源）。V 操作顺序一般可交换（释放操作没有死锁风险）。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "苹果-橘子问题中，盘子容量为 1，父子之间的同步应使用？",
      options: [
        "一个互斥信号量 mutex",
        "一个同步信号量 plate 即可（容量1天然互斥，plate 的 P/V 保证）",
        "必须用两个互斥信号量",
        "不需要同步"
      ],
      answer: 1,
      explain: "盘子容量为 1 时，plate 信号量（初值1）的 P/V 既保证同步（放之前 P(plate) 申请空位）也天然实现互斥（一次只能一个生产者放入）。苹果/橘子用各自的同步信号量（apple/orange）与儿子/女儿同步。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "以下哪组信号量初值设置正确（缓冲区容量 N=10）？",
      options: [
        "mutex=1, empty=0, full=10",
        "mutex=1, empty=10, full=0",
        "mutex=10, empty=1, full=0",
        "mutex=0, empty=10, full=0"
      ],
      answer: 1,
      explain: "互斥 mutex=1；空位 empty=N=10（生产者能放的空位数）；产品 full=0（消费者可取的初始产品数为0）。A 把 empty/full 弄反，C 的 mutex 应为1，D 的 mutex 初值0会死锁。"
    },

    /* ---- 3.4 管程 ---- */
    {
      type: "choice", sec: "sec-monitor",
      q: "关于管程，下列说法错误的是？",
      options: [
        "管程把共享数据和对其操作的过程封装起来",
        "任一时刻只有一个进程能在管程内活动",
        "管程外的进程可以直接访问管程内数据",
        "条件变量的 wait 会释放管程的互斥权"
      ],
      answer: 2,
      explain: "管程的互斥性和封装性：管程外的进程不能直接访问管程内数据，只能通过调用管程中的过程。故 C 错误。A、B、D 均为管程的正确特性。"
    },
    {
      type: "choice", sec: "sec-monitor",
      q: "管程中条件变量与信号量相比，下列说法正确的是？",
      options: [
        "条件变量有初值，可以计数",
        "条件变量的 wait 操作会释放管程的互斥权",
        "信号量 signal 无人等待时信号丢失",
        "条件变量可以用 P/V 操作"
      ],
      answer: 1,
      explain: "条件变量没有初值、不能计数，只有 wait/signal 操作；wait 会释放管程互斥权让其他进程进入。信号量 signal 无人等待时值仍+1（不丢失），而条件变量 signal 无人等待时信号丢失。"
    },
    {
      type: "tf", sec: "sec-monitor",
      q: "管程的互斥性由编译器保证，进程无需显式编写加锁解锁代码。",
      answer: 0,
      explain: "正确。管程是高级同步机制，其“一次只允许一个进程在管程内活动”的互斥性由编译器（语言机制）自动保证，程序员无需像信号量那样手动设置互斥信号量。"
    },

    /* ---- 3.5 死锁 ---- */
    {
      type: "choice", sec: "sec-deadlock",
      q: "产生死锁的四个必要条件不包括？",
      options: ["互斥条件", "请求并保持条件", "不可剥夺条件", "进程并发执行"],
      answer: 3,
      explain: "死锁四条件：互斥、请求并保持、不可剥夺、循环等待，缺一不可。“进程并发执行”是操作系统的一般情况，不是死锁的必要条件。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "死锁与饥饿的区别是？",
      options: [
        "两者完全相同",
        "死锁是多个进程互相等待都不能推进；饥饿是单个进程长期得不到资源，但其他进程可推进",
        "饥饿是程序逻辑错误",
        "死锁是单个进程的问题"
      ],
      answer: 1,
      explain: "死锁：≥2 个进程互相等待，谁都推进不了（系统级）。饥饿：单个进程长期得不到资源无法推进，但其他进程正常推进。死循环是程序自身逻辑问题，与系统无关。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "破坏“循环等待”条件的死锁预防方法是？",
      options: [
        "SPOOLing 技术使资源可共享",
        "静态分配（一次申请全部资源）",
        "顺序资源分配法（按编号递增申请）",
        "剥夺式调度"
      ],
      answer: 2,
      explain: "顺序资源分配法给资源编号，进程必须按编号递增顺序申请资源，从而破坏循环等待链。SPOOLing 破坏互斥；静态分配破坏请求并保持；剥夺式调度破坏不可剥夺。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "银行家算法属于死锁的哪种处理策略？",
      options: ["预防", "避免", "检测", "解除"],
      answer: 1,
      explain: "银行家算法在资源分配前动态检查分配后系统是否安全，属于死锁避免（Dijkstra 提出）。死锁预防是破坏四条件之一（静态），检测与解除是允许死锁发生后再处理。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "关于安全状态，下列说法正确的是？",
      options: [
        "安全状态也可能发生死锁",
        "不安全状态一定会发生死锁",
        "安全状态一定不会发生死锁",
        "安全状态与死锁无关"
      ],
      answer: 2,
      explain: "安全状态存在安全序列，系统一定能按该序列完成所有进程，故一定不会死锁。不安全状态只是“可能”死锁（取决于后续请求），不是一定死锁。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "资源分配图中存在环，但某类资源有多个实例。此时系统？",
      options: ["必定死锁", "必定不死锁", "可能死锁，需用消除法进一步判断", "与死锁无关"],
      answer: 2,
      explain: "死锁判定：图中无环必不死锁；有环时若每类资源都只有单实例则必定死锁，若某类资源有多个实例则可能死锁，需用“消除法”（消去能完成的进程再看剩余图）判断。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "下列死锁解除方法中，需要系统记录历史状态的是？",
      options: ["资源剥夺法", "撤销进程法", "进程回退法", "重启系统"],
      answer: 2,
      explain: "进程回退法让死锁进程回退到不死锁的某历史状态，需要系统保存/记录进程的历史现场，开销最大。剥夺法剥夺资源，撤销法撤销进程。"
    },
    {
      type: "tf", sec: "sec-deadlock",
      q: "死锁的四个必要条件缺一不可，破坏其中任何一个即可预防死锁。",
      answer: 0,
      explain: "正确。死锁预防就是通过破坏四个必要条件之一来实现：破坏互斥（SPOOLing）、破坏请求并保持（静态分配）、破坏不可剥夺（剥夺式）、破坏循环等待（顺序分配）。"
    },
    {
      type: "tf", sec: "sec-deadlock",
      q: "银行家算法中，若系统处于不安全状态，则系统当前一定已经发生死锁。",
      answer: 1,
      explain: "错误。不安全状态只是“有可能”发生死锁，取决于后续进程的资源请求顺序。只有实际形成循环等待时才会死锁。银行家算法宁可拒绝可能不安全的请求，也不冒险。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "某系统有 5 个进程、3 类资源，银行家算法安全检查中某步 Work=(2,2,0)，某进程 Need=(1,1,1)。该进程？",
      options: [
        "可以分配并完成",
        "不能分配（Need 有分量大于 Work）",
        "系统死锁",
        "与安全检查无关"
      ],
      answer: 1,
      explain: "安全性检查要求进程的 Need 的每个分量 ≤ Work 对应分量（进程才能获得全部所需资源并完成）。Need=(1,1,1) 中第三分量 1 > Work 第三分量 0，故该进程当前不能完成，需找其他进程先完成。"
    },
    {
      type: "choice", sec: "sec-deadlock",
      q: "SPOOLing 技术能把独享设备改造成共享设备，它破坏的是死锁的哪个条件？",
      options: ["互斥条件", "请求并保持", "不可剥夺", "循环等待"],
      answer: 0,
      explain: "SPOOLing 通过磁盘缓冲把打印机等独享设备虚拟化为“可共享”的逻辑设备，多个进程可同时“使用”，破坏了资源的互斥条件（这是死锁预防中破坏互斥的典型手段）。"
    },

    /* ---- 综合 ---- */
    {
      type: "choice", sec: "sec-semaphore",
      q: "设同步信号量 S 初值为 0，某进程先执行 V(S) 再执行 P(S)，关于该进程的行为正确的是？",
      options: [
        "P(S) 时 S=0，进程继续执行不阻塞",
        "P(S) 时 S=0，进程阻塞",
        "P(S) 时 S=1，进程继续执行不阻塞",
        "会发生死锁"
      ],
      answer: 2,
      explain: "先 V(S)：S 0→1；再 P(S)：S 1→0，不阻塞，继续执行。这正是“前 V 后 P”的同步实现：自己先完成某操作，再等另一同步条件。若先 P 后 V 且无 V 来源，则会阻塞。"
    },
    {
      type: "choice", sec: "sec-semaphore",
      q: "哲学家进餐问题中，采用“奇号先拿左筷、偶号先拿右筷”策略破坏的是？",
      options: ["互斥条件", "请求并保持", "不可剥夺", "循环等待"],
      answer: 3,
      explain: "奇数号先左后右、偶数号先右后左，使得不可能所有哲学家同时握住同一方向的筷子形成闭环 → 破坏循环等待条件，从而避免死锁。这是哲学家问题的经典解法之一。"
    },
  ],
}.questions });
