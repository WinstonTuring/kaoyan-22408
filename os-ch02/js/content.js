/* =========================================================
   第二章 进程与线程 · 知识讲解内容数据（完善版）
   ========================================================= */

const CHAPTER_DATA = {
  meta: { title: "第二章 进程与线程", subtitle: "操作系统 · 408 考研精讲" },

  sections: [
    /* ============== 2.1 进程的概念与描述 ============== */
    {
      id: "sec-process-concept",
      num: "2.1",
      title: "进程的概念与描述",
      kicker: "核心基础",
      lead: "进程是操作系统中最核心的概念之一。理解进程与程序的区别、PCB的作用以及进程的组成，是学习进程管理的基础。",
      body: `
<h3 class="sub">一、为什么引入进程</h3>
<p>在多道程序环境下，多个程序并发执行，它们共享CPU和内存资源。如果只用"程序"这个概念，会遇到问题：</p>
<ul class="fancy">
  <li><strong>程序是静态的</strong>——它只是一段代码和数据，无法描述"正在执行"这个动态过程。</li>
  <li>同一个程序可以同时被多个用户执行（如多个用户同时运行编译器），每个执行是独立的，需要不同的数据、不同的进度。光靠"程序"无法区分它们。</li>
</ul>
<p>因此引入<strong>进程</strong>：进程是程序在某个数据集合上的一次执行过程，是<strong>系统资源分配和调度的基本单位</strong>。</p>

<div class="callout key">
  <span class="callout-title">进程的本质</span>
  <p>进程 = 程序 + 数据 + 执行过程。它是<strong>动态的</strong>（有创建有消亡），而程序是<strong>静态的</strong>（永久存在于磁盘上）。一个程序可以对应多个进程（多用户同时运行同一程序），但一个进程只对应一个程序。</p>
</div>

<h3 class="sub">二、进程与程序的区别</h3>
<table class="cmp">
  <tr><th>比较项</th><th>程序</th><th>进程</th></tr>
  <tr><td>性质</td><td>静态的（代码+数据的集合）</td><td>动态的（程序的执行过程）</td></tr>
  <tr><td>生命期</td><td>永久的（长期存在）</td><td>暂时的（有创建有消亡）</td></tr>
  <tr><td>对应关系</td><td>一个程序可对应多个进程</td><td>一个进程只对应一个程序</td></tr>
  <tr><td>资源</td><td>不分配资源</td><td>是资源分配的基本单位</td></tr>
  <tr><td>结构</td><td>程序段+数据段</td><td>PCB+程序段+数据段</td></tr>
</table>

<h3 class="sub">三、进程控制块 PCB</h3>
<p><strong>PCB（Process Control Block）</strong>是进程存在的<strong>唯一标志</strong>。系统通过PCB来管理进程——创建进程时创建PCB，撤销进程时回收PCB。没有PCB，进程就无法被系统感知和管理。</p>

<p>PCB包含四大类信息：</p>
<table class="cmp">
  <tr><th>类别</th><th>包含内容</th><th>通俗解释</th></tr>
  <tr><td>进程标识信息</td><td>进程ID(PID)、父进程ID、用户ID</td><td>进程的身份证号</td></tr>
  <tr><td>处理机状态（现场信息）</td><td>通用寄存器、PC、PSW、栈指针</td><td>进程被暂停时的CPU快照</td></tr>
  <tr><td>进程调度信息</td><td>进程状态、优先级、等待事件、调度策略</td><td>排班员需要的信息</td></tr>
  <tr><td>进程控制信息</td><td>代码/数据地址、资源清单、信号量、队列指针</td><td>进程的家当清单</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">易错点</span>
  <p>PCB是<strong>进程存在的唯一标志</strong>——不是程序段，不是数据段，而是PCB。创建进程首先就是创建PCB。进程的<strong>程序段和数据段可以共享</strong>（如多个进程共享同一段代码），但<strong>PCB不能共享</strong>（每个进程有自己独立的PCB）。</p>
</div>

<h3 class="sub">四、进程的组成与组织方式</h3>
<p>一个进程由三部分组成：<strong>PCB + 程序段 + 数据段</strong>。程序段是执行的代码，数据段是处理的数据，PCB是管理信息。</p>
<p>系统中有大量进程，需要用合适的方式组织它们的PCB：</p>
<ul class="fancy">
  <li><strong>链接方式</strong>：按进程状态将PCB链接成不同的队列——就绪队列、各种阻塞队列等。调度时从就绪队列选一个。</li>
  <li><strong>索引方式</strong>：建立索引表（就绪表、阻塞表等），通过索引号查找PCB。</li>
</ul>
      `,
    },

    /* ============== 2.2 进程的状态与转换 ============== */
    {
      id: "sec-process-state",
      num: "2.2",
      title: "进程的状态与转换",
      kicker: "高频考点",
      lead: "进程在其生命期内经历不同的状态。理解五状态模型及各状态间的转换条件，是掌握进程调度的基础。",
      body: `
<h3 class="sub">一、三种基本状态</h3>
<p>进程在其生命期内有三种基本状态：</p>
<ul class="fancy">
  <li><strong>就绪态（Ready）</strong>：进程已获得除CPU以外的所有资源，万事俱备只欠CPU。一旦获得CPU就可以立即执行。</li>
  <li><strong>运行态（Running）</strong>：进程正在CPU上执行。单核系统中只有一个进程处于运行态。</li>
  <li><strong>阻塞态（Blocked/Wait）</strong>：进程因等待某事件（如I/O完成、信号量）而暂停执行。即使给它CPU也无法执行。</li>
</ul>

<h3 class="sub">二、五状态模型</h3>
<p>在三种基本状态基础上增加<strong>创建态</strong>和<strong>终止态</strong>，形成五状态模型：</p>

<div class="figure">
  <svg viewBox="0 0 600 280" width="600" height="280" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="80" cy="140" rx="55" ry="30" fill="#c98a1e" opacity="0.3" stroke="#c98a1e"/>
    <text x="80" y="135" text-anchor="middle" font-size="12" fill="#ae7612" font-weight="700">创建态</text>
    <text x="80" y="150" text-anchor="middle" font-size="9" fill="#ae7612">申请PCB</text>
    <ellipse cx="230" cy="80" rx="55" ry="30" fill="#1f9d63" opacity="0.3" stroke="#1f9d63"/>
    <text x="230" y="75" text-anchor="middle" font-size="12" fill="#155a36" font-weight="700">就绪态</text>
    <text x="230" y="90" text-anchor="middle" font-size="9" fill="#155a36">等待CPU</text>
    <ellipse cx="380" cy="80" rx="55" ry="30" fill="#2b3a8c" opacity="0.3" stroke="#2b3a8c"/>
    <text x="380" y="75" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">运行态</text>
    <text x="380" y="90" text-anchor="middle" font-size="9" fill="#1d2a6b">占有CPU</text>
    <ellipse cx="380" cy="200" rx="55" ry="30" fill="#d04444" opacity="0.3" stroke="#d04444"/>
    <text x="380" y="195" text-anchor="middle" font-size="12" fill="#b83333" font-weight="700">阻塞态</text>
    <text x="380" y="210" text-anchor="middle" font-size="9" fill="#b83333">等待事件</text>
    <ellipse cx="530" cy="140" rx="55" ry="30" fill="#8b93a7" opacity="0.3" stroke="#8b93a7"/>
    <text x="530" y="135" text-anchor="middle" font-size="12" fill="#5a6478" font-weight="700">终止态</text>
    <text x="530" y="150" text-anchor="middle" font-size="9" fill="#5a6478">回收资源</text>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="130" y1="130" x2="180" y2="85"/><polygon points="180,85 172,86 175,94" fill="#5a6478"/>
      <line x1="285" y1="75" x2="325" y2="75"/><polygon points="325,75 319,71 319,79" fill="#5a6478"/>
      <line x1="325" y1="85" x2="285" y2="85"/><polygon points="285,85 291,81 291,89" fill="#5a6478"/>
      <line x1="380" y1="110" x2="380" y2="170"/><polygon points="380,170 376,164 384,164" fill="#5a6478"/>
      <line x1="325" y1="195" x2="285" y2="95"/><polygon points="285,95 287,103 295,100" fill="#5a6478"/>
      <line x1="435" y1="75" x2="490" y2="125"/><polygon points="490,125 487,117 479,121" fill="#5a6478"/>
    </g>
    <text x="305" y="68" text-anchor="middle" font-size="9" fill="#1f9d63">调度</text>
    <text x="305" y="98" text-anchor="middle" font-size="9" fill="#e8783a">时间片到/抢占</text>
    <text x="400" y="145" text-anchor="middle" font-size="9" fill="#d04444">等待I/O(主动)</text>
    <text x="280" y="160" text-anchor="middle" font-size="9" fill="#1f9d63">事件完成(被动)</text>
    <text x="475" y="95" text-anchor="middle" font-size="9" fill="#5a6478">执行完</text>
    <text x="155" y="115" text-anchor="middle" font-size="9" fill="#5a6478">提交</text>
  </svg>
  <div class="figure-caption">图 2.2.1　进程五状态转换图</div>
</div>

<h3 class="sub">三、状态转换详解</h3>
<table class="cmp">
  <tr><th>转换</th><th>触发条件</th><th>主动/被动</th><th>说明</th></tr>
  <tr><td>就绪→运行</td><td>调度程序选中该进程</td><td>被动（被调度）</td><td>获得CPU，开始执行</td></tr>
  <tr><td>运行→就绪</td><td>时间片用完 / 被高优先级抢占</td><td>被动（被剥夺CPU）</td><td>CPU被抢走，等待下次调度</td></tr>
  <tr><td>运行→阻塞</td><td>进程执行了阻塞操作（如请求I/O）</td><td><strong>主动</strong>（自己请求阻塞）</td><td>进程自己调用阻塞原语</td></tr>
  <tr><td>阻塞→就绪</td><td>等待的事件完成（如I/O完成）</td><td><strong>被动</strong>（被其他进程/OS唤醒）</td><td>由OS或其他进程调用唤醒原语</td></tr>
  <tr><td>运行→终止</td><td>执行完毕 / 出错 / 被杀死</td><td>—</td><td>进程结束</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">最重要的易错点</span>
  <p><strong>阻塞→运行不能直接转换！</strong>进程从阻塞态恢复后，必须先回到就绪态，等调度程序选中后才能运行。这是因为可能有更高优先级的进程在就绪队列等待。<br/>
  <strong>运行→阻塞是进程主动的</strong>（自己请求I/O等阻塞操作），<strong>阻塞→就绪是被动的</strong>（事件完成了被唤醒）。进程不能自己唤醒自己，必须由OS或其他进程调用唤醒原语。</p>
</div>

<h3 class="sub">四、七状态模型（含挂起）</h3>
<p>当内存不够时，OS可以把部分进程<strong>挂起</strong>——把它们换出到磁盘，释放内存。增加<strong>就绪挂起</strong>和<strong>阻塞挂起</strong>两个状态：</p>
<ul class="fancy">
  <li><strong>就绪挂起</strong>：进程在就绪态被换出到磁盘，等内存有空时再换回就绪态。</li>
  <li><strong>阻塞挂起</strong>：进程在阻塞态被换出到磁盘。事件完成后转为就绪挂起。</li>
</ul>
<p>挂起的目的是<strong>腾出内存空间</strong>给更需要的进程使用。</p>
      `,
    },

    /* ============== 2.3 进程控制 ============== */
    {
      id: "sec-process-control",
      num: "2.3",
      title: "进程控制",
      kicker: "原语操作",
      lead: "进程控制是OS对进程生命期的管理——创建、撤销、阻塞、唤醒。这些操作通过原语实现，保证原子性。",
      body: `
<h3 class="sub">一、原语的概念</h3>
<p>进程控制操作由<strong>原语（Primitive）</strong>实现。原语是<strong>不可中断的原子操作</strong>——执行过程中不允许被中断打断。</p>
<p>原语如何实现不可中断？通过<strong>关中断</strong>实现——执行原语前先关中断，执行完再开中断。这样在原语执行期间，任何中断都不会被响应，保证了操作的原子性。</p>

<div class="callout key">
  <span class="callout-title">为什么进程控制必须用原语？</span>
  <p>进程控制涉及修改PCB、更新队列等关键操作。如果这些操作被中断打断，可能导致PCB处于不一致状态（如进程既在就绪队列又在阻塞队列），造成系统错误。所以必须原子完成。</p>
</div>

<h3 class="sub">二、四种进程控制原语</h3>

<h4 class="sub">1. 创建原语</h4>
<ol class="fancy">
  <li>申请空白PCB。</li>
  <li>为新进程分配资源（内存、文件等）。</li>
  <li>初始化PCB（标识信息、状态=就绪、优先级等）。</li>
  <li>将PCB插入就绪队列。</li>
</ol>

<h4 class="sub">2. 撤销原语</h4>
<ol class="fancy">
  <li>根据被终止进程的标识符，从队列中检索出该进程的PCB。</li>
  <li>若该进程有子进程，递归撤销所有子进程。</li>
  <li>将该进程拥有的资源归还给父进程或系统。</li>
  <li>将该进程的PCB从所在队列移出，回收PCB。</li>
</ol>

<h4 class="sub">3. 阻塞原语</h4>
<ol class="fancy">
  <li>找到被阻塞进程的PCB。</li>
  <li>保护CPU现场到PCB中。</li>
  <li>将进程状态改为"阻塞"。</li>
  <li>将PCB插入相应事件的阻塞队列。</li>
  <li>转调度程序，选择新的进程运行。</li>
</ol>

<h4 class="sub">4. 唤醒原语</h4>
<ol class="fancy">
  <li>从阻塞队列中找到待唤醒进程的PCB。</li>
  <li>将PCB从阻塞队列移出。</li>
  <li>将进程状态改为"就绪"。</li>
  <li>将PCB插入就绪队列。</li>
</ol>

<div class="callout warn">
  <span class="callout-title">阻塞是主动的，唤醒是被动的</span>
  <p><strong>阻塞原语由进程自己调用</strong>——当进程执行到需要等待I/O等操作时，主动调用block原语把自己阻塞。<br/>
  <strong>唤醒原语由其他进程（或OS）调用</strong>——当等待的事件完成时，由发现事件完成的进程调用wakeup原语唤醒等待进程。<br/>
  进程不能自己唤醒自己——被阻塞的进程没有CPU，不可能执行任何代码。</p>
</div>

<h3 class="sub">三、进程切换 vs 模式切换</h3>
<table class="cmp">
  <tr><th>比较项</th><th>进程切换</th><th>模式切换</th></tr>
  <tr><td>含义</td><td>从一个进程切换到另一个进程</td><td>用户态↔内核态的切换</td></tr>
  <tr><td>操作</td><td>保存当前进程现场、恢复新进程现场、更新PCB和队列</td><td>修改PSW中的状态位</td></tr>
  <tr><td>开销</td><td>大（涉及完整的上下文切换）</td><td>小（只是状态位改变）</td></tr>
  <tr><td>关系</td><td>进程切换必然伴随模式切换</td><td>模式切换不一定伴随进程切换</td></tr>
</table>
      `,
    },

    /* ============== 2.4 进程通信 ============== */
    {
      id: "sec-ipc",
      num: "2.4",
      title: "进程通信",
      kicker: "IPC",
      lead: "进程之间内存空间是独立的，不能直接访问对方的内存。进程通信（IPC）提供了进程间交换信息的机制。",
      body: `
<h3 class="sub">一、为什么需要进程通信</h3>
<p>每个进程有自己独立的地址空间，<strong>不能直接访问其他进程的内存</strong>。但进程之间经常需要协作——如生产者要把数据传给消费者、父进程要给子进程发消息。这就需要OS提供进程通信机制。</p>

<h3 class="sub">二、三种进程通信方式</h3>

<h4 class="sub">1. 共享存储（Shared Memory）</h4>
<p>OS在内存中划出一块共享区域，多个进程都可以读写这块区域。进程通过读写共享区域来交换信息。</p>
<ul class="fancy">
  <li><strong>基于共享数据结构</strong>（低级通信）：共享少量数据（如一个变量、一个缓冲区），需要进程自己用同步互斥机制保护。</li>
  <li><strong>基于共享存储区</strong>（高级通信）：共享一大片内存区域，进程像使用自己的内存一样使用它。速度快，但需同步互斥。</li>
</ul>
<p><strong>注意</strong>：共享存储不是"自动共享"——进程必须显式地映射共享区域到自己的地址空间，并自己处理同步互斥问题。</p>

<h4 class="sub">2. 消息传递（Message Passing）</h4>
<p>进程通过发送和接收消息来交换信息，由OS提供 send/receive 原语。不需要共享内存。</p>
<ul class="fancy">
  <li><strong>直接通信</strong>：发送方直接指定接收方。send(P, msg)发给进程P，receive(Q, msg)从进程Q接收。</li>
  <li><strong>间接通信（信箱/消息队列）</strong>：通过中间实体（信箱）通信。send(A, msg)发到信箱A，receive(A, msg)从信箱A取。发送方和接收方不需要知道对方是谁。</li>
</ul>
<p>消息格式：消息头（发送者、接收者、类型、长度）+ 消息体（实际数据）。</p>

<h4 class="sub">3. 管道通信（Pipe）</h4>
<p>管道是一种特殊的共享文件，本质是一个<strong>固定大小的缓冲区</strong>。一个进程向管道写数据，另一个进程从管道读数据。</p>
<ul class="fancy">
  <li><strong>半双工</strong>：数据只能单向流动。要双向通信需要建立两个管道。</li>
  <li><strong>容量有限</strong>：管道有固定大小，写满后写进程阻塞，读空后读进程阻塞。</li>
  <li><strong>需要同步互斥</strong>：读写进程要协调速度，不能同时读写（管道不是随机访问的）。</li>
  <li>管道本质上是<strong>共享文件</strong>的通信方式。</li>
</ul>

<div class="callout warn">
  <span class="callout-title">管道的易错点</span>
  <p>管道是<strong>半双工</strong>（不是全双工），如果要双向通信需要两个管道。管道有<strong>容量限制</strong>，满了写者阻塞，空了读者阻塞。管道通信需要进程间有<strong>同步互斥</strong>机制。</p>
</div>

<h3 class="sub">三、三种通信方式对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>共享存储</th><th>消息传递</th><th>管道</th></tr>
  <tr><td>原理</td><td>共享内存区域</td><td>发送/接收消息</td><td>共享文件/缓冲区</td></tr>
  <tr><td>是否需共享内存</td><td>是</td><td>否</td><td>否</td></tr>
  <tr><td>同步互斥</td><td>需自己处理</td><td>OS自动处理</td><td>OS自动处理</td></tr>
  <tr><td>速度</td><td>快（直接读写内存）</td><td>较慢（需系统调用）</td><td>中等</td></tr>
  <tr><td>适用场景</td><td>大量数据交换</td><td>少量数据/分布式</td><td>父子进程间</td></tr>
</table>
      `,
    },

    /* ============== 2.5 线程 ============== */
    {
      id: "sec-thread",
      num: "2.5",
      title: "线程的概念与多线程模型",
      kicker: "重点",
      lead: "线程是比进程更小的执行单位。引入线程是为了减少并发执行的系统开销，提高并发性能。",
      body: `
<h3 class="sub">一、为什么引入线程</h3>
<p>进程有两个角色：<strong>资源分配的单位</strong>（拥有内存、文件等资源）和<strong>调度的单位</strong>（被CPU调度执行）。</p>
<p>进程切换的开销很大——要切换地址空间（页表）、切换PCB、切换文件表等。为了减小并发开销，引入<strong>线程</strong>：把"调度单位"从进程中剥离出来。</p>
<ul class="fancy">
  <li><strong>进程</strong>仍然是资源分配的单位（拥有地址空间和资源）。</li>
  <li><strong>线程</strong>成为CPU调度的基本单位（只切寄存器和栈，不切地址空间）。</li>
</ul>

<p>通俗理解：进程像工厂，线程像工厂里的工人。同一工厂的工人共享工厂的资源（机器、仓库），切换工人只需交接工作（换寄存器和栈），不需要搬工厂（换地址空间）。</p>

<h3 class="sub">二、线程的属性</h3>
<ul class="fancy">
  <li>线程是<strong>CPU调度的基本单位</strong>。</li>
  <li>线程<strong>不拥有资源</strong>——它共享所属进程的代码、数据、文件等资源。</li>
  <li>每个线程有自己独立的<strong>线程ID、PC、寄存器、栈</strong>——这些是线程私有的。</li>
  <li>同一进程的线程间切换不需要切换地址空间，开销很小。</li>
  <li>不同进程的线程间切换需要切换地址空间，开销大（相当于进程切换）。</li>
</ul>

<h3 class="sub">三、线程与进程的对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>进程</th><th>线程</th></tr>
  <tr><td>资源分配</td><td>进程是资源分配的基本单位</td><td>线程不拥有资源，共享进程资源</td></tr>
  <tr><td>调度</td><td>传统系统中进程也是调度单位</td><td>线程是调度的基本单位</td></tr>
  <tr><td>切换开销</td><td>大（切换地址空间）</td><td>小（只切寄存器和栈）</td></tr>
  <tr><td>并发性</td><td>进程间并发</td><td>同进程内线程间也可并发</td></tr>
  <tr><td>系统开销</td><td>创建/撤销开销大</td><td>创建/撤销开销小</td></tr>
  <tr><td>地址空间</td><td>每个进程独立</td><td>同进程线程共享</td></tr>
</table>

<h3 class="sub">四、用户级线程与内核级线程</h3>
<table class="cmp">
  <tr><th>比较项</th><th>用户级线程</th><th>内核级线程</th></tr>
  <tr><td>管理者</td><td>应用程序通过线程库管理</td><td>内核管理</td></tr>
  <tr><td>内核是否感知</td><td>否（内核不知道线程存在）</td><td>是</td></tr>
  <tr><td>切换开销</td><td>小（不需要进内核态）</td><td>大（需要进内核态）</td></tr>
  <tr><td>一个线程阻塞</td><td>整个进程阻塞（内核不知道其他线程）</td><td>只阻塞该线程，其他线程不受影响</td></tr>
  <tr><td>能否利用多核</td><td>不能（内核只看到进程，一个进程一个核）</td><td>能（不同线程可在不同核上并行）</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">用户级线程的核心缺点</span>
  <p>用户级线程对内核不可见，内核以为进程只有一个执行流。因此<strong>一个用户级线程阻塞（如I/O），整个进程都被阻塞</strong>——因为内核把整个进程挂起了，不知道还有其他线程可以运行。而内核级线程不受此影响。</p>
</div>

<h3 class="sub">五、多线程模型</h3>
<p>用户级线程和内核级线程之间有三种映射关系：</p>
<ul class="fancy">
  <li><strong>一对一模型</strong>：每个用户线程对应一个内核线程。优点：一个线程阻塞不影响其他线程，能利用多核。缺点：创建线程需进内核态，开销大。</li>
  <li><strong>多对一模型</strong>：多个用户线程映射到一个内核线程。优点：切换快（不进内核）。缺点：一个线程阻塞全进程阻塞，不能利用多核。</li>
  <li><strong>多对多模型</strong>：n个用户线程映射到m个内核线程（m≤n）。综合两者优点：既能利用多核，又不会因为一个线程阻塞导致全阻塞。但实现复杂。</li>
</ul>

<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① PCB是进程存在的唯一标志；② 五状态转换：阻塞→运行不能直接转换，阻塞主动唤醒被动；③ 进程切换vs模式切换；④ 三种IPC方式及管道半双工；⑤ 线程是调度单位、进程是资源分配单位；⑥ 用户级线程一个阻塞全阻塞；⑦ 三种多线程模型特点。</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "进程五状态转换", desc: "阻塞→运行不能直接，阻塞主动唤醒被动", lvl: "h" },
    { title: "PCB是进程唯一标志", desc: "PCB四大类信息，不共享", lvl: "h" },
    { title: "线程vs进程对比", desc: "调度单位vs资源分配单位，切换开销", lvl: "h" },
    { title: "用户级vs内核级线程", desc: "一个阻塞全阻塞vs不受影响", lvl: "m" },
    { title: "三种多线程模型", desc: "一对一/多对一/多对多特点", lvl: "m" },
    { title: "管道通信", desc: "半双工，容量有限，需同步互斥", lvl: "m" },
    { title: "三种IPC方式对比", desc: "共享存储/消息传递/管道", lvl: "m" },
    { title: "进程控制原语", desc: "创建/撤销/阻塞(主动)/唤醒(被动)", lvl: "m" },
    { title: "进程vs程序区别", desc: "动态vs静态，PCB", lvl: "l" },
    { title: "进程切换vs模式切换", desc: "进程切换必然伴随模式切换，反之不然", lvl: "l" },
  ],
  mindmap: "",
};
