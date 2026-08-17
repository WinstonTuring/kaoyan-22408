/* =========================================================
   第三章 同步、互斥与死锁 · 知识讲解内容数据（完善版）
   ========================================================= */

const CHAPTER_DATA = {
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
};
