window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["cn01"] = Object.assign({
  meta: { title: "第一章 计算机网络体系结构", subtitle: "计算机网络 · 408 考研精讲" },

  sections: [
    {
      id: "sec-overview",
      num: "1.1",
      title: "计算机网络概述",
      kicker: "章节引入",
      lead: "计算机网络是自治的、互联的计算机集合。理解其功能、分类和发展历程是基础。",
      body: `
<h3 class="sub">一、计算机网络的定义</h3>
<p><strong>计算机网络</strong>是一些<strong>自治的、互联的</strong>计算机的集合。自治意味着每台计算机是独立的（不是主从关系），互联意味着它们能互相通信。</p>
<h3 class="sub">二、计算机网络的功能</h3>
<ul class="fancy">
  <li><strong>数据通信</strong>：最基本的功能，传输数据。</li>
  <li><strong>资源共享</strong>：共享硬件、软件、数据。</li>
  <li><strong>分布式处理</strong>：多台计算机协同完成大任务。</li>
  <li><strong>提高可靠性</strong>：一台机器坏了，其他机器可以替代。</li>
</ul>
<h3 class="sub">三、计算机网络的分类</h3>
<table class="cmp">
  <tr><th>分类维度</th><th>类型</th></tr>
  <tr><td>按覆盖范围</td><td>LAN局域网(几十m~几km)、MAN城域网(几~几十km)、WAN广域网(几十~几千km)、PAN个人区域网(10m内)</td></tr>
  <tr><td>按拓扑结构</td><td>总线型、星型、环型、网状型</td></tr>
  <tr><td>按传输技术</td><td>广播式网络(共享信道)、点对点网络(独占信道)</td></tr>
  <tr><td>按使用者</td><td>公用网、专用网</td></tr>
</table>
<h3 class="sub">四、互联网的组成</h3>
<ul class="fancy">
  <li><strong>边缘部分</strong>：用户主机和应用程序（客户机/服务器模式、P2P模式）。</li>
  <li><strong>核心部分</strong>：路由器和网络，负责数据转发（电路交换、分组交换、报文交换）。</li>
</ul>
<h3 class="sub">五、三种交换方式</h3>
<table class="cmp">
  <tr><th>方式</th><th>原理</th><th>优缺点</th></tr>
  <tr><td>电路交换</td><td>建立连接→传输→释放连接，独占线路</td><td>实时性好，但线路利用率低</td></tr>
  <tr><td>报文交换</td><td>整个报文存储转发</td><td>线路利用率高，但延迟大（整个报文存）</td></tr>
  <tr><td>分组交换</td><td>报文分为小分组，各分组独立存储转发</td><td>高效灵活，但需排队延迟和额外头部开销</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">分组交换是互联网的核心</span>
  <p>互联网采用<strong>分组交换</strong>——把数据分成小的分组(如1500B)，每个分组独立路由转发。优点：高效(共享链路)、灵活(各分组可走不同路径)、可靠(某链路断了可绕行)。缺点：有排队延迟和头部开销。</p>
</div>
      `,
    },
    {
      id: "sec-arch",
      num: "1.2",
      title: "体系结构与参考模型",
      kicker: "核心重点",
      lead: "OSI七层模型和TCP/IP四层模型是计算机网络的核心框架，理解每一层的功能和数据单位至关重要。",
      body: `
<h3 class="sub">一、为什么要分层</h3>
<p>网络通信是一个极其复杂的过程，分层可以把复杂问题<strong>分解</strong>为若干较小的、可管理的子问题。每层只负责自己的功能，通过接口与相邻层交互。</p>
<p>通俗类比：邮政系统——写信人(应用层)→邮局收集(传输层)→分拣投递(网络层)→运输(物理层)，每层各司其职。</p>
<h3 class="sub">二、OSI七层模型</h3>
<table class="cmp">
  <tr><th>层次</th><th>功能</th><th>数据单位</th><th>典型协议</th></tr>
  <tr><td>7 应用层</td><td>用户接口，提供网络服务</td><td>报文</td><td>HTTP, FTP, SMTP, DNS</td></tr>
  <tr><td>6 表示层</td><td>数据格式转换、加密压缩</td><td>报文</td><td>JPEG, ASCII, SSL</td></tr>
  <tr><td>5 会话层</td><td>建立/管理/终止会话</td><td>报文</td><td>RPC, SQL</td></tr>
  <tr><td>4 传输层</td><td>端到端进程间通信，可靠传输</td><td>报文段</td><td>TCP, UDP</td></tr>
  <tr><td>3 网络层</td><td>端到端数据传输，路由选择</td><td>分组/数据报</td><td>IP, ICMP, OSPF</td></tr>
  <tr><td>2 数据链路层</td><td>相邻节点间帧传输，差错控制</td><td>帧</td><td>以太网, PPP, HDLC</td></tr>
  <tr><td>1 物理层</td><td>比特传输，物理介质规范</td><td>比特</td><td>RJ45, 光纤, WiFi物理层</td></tr>
</table>
<h3 class="sub">三、TCP/IP四层模型</h3>
<table class="cmp">
  <tr><th>层次</th><th>对应OSI</th><th>功能</th></tr>
  <tr><td>应用层</td><td>应用+表示+会话</td><td>用户应用</td></tr>
  <tr><td>传输层</td><td>传输层</td><td>端到端通信</td></tr>
  <tr><td>网际层(网络层)</td><td>网络层</td><td>路由转发</td></tr>
  <tr><td>网络接口层</td><td>数据链路+物理</td><td>相邻节点传输</td></tr>
</table>
<h3 class="sub">四、五层协议体系结构（教学用）</h3>
<p>综合OSI和TCP/IP，教学上常用五层模型：<strong>物理层→数据链路层→网络层→传输层→应用层</strong>。</p>
<h3 class="sub">五、封装与解封装</h3>
<p>发送方从上到下逐层加首部（封装），接收方从下到上逐层去首部（解封装）：</p>
<ul class="fancy">
  <li>应用层：数据→加应用层首部→报文</li>
  <li>传输层：报文→加TCP/UDP首部→报文段</li>
  <li>网络层：报文段→加IP首部→IP数据报/分组</li>
  <li>链路层：分组→加帧首部+帧尾部→帧</li>
  <li>物理层：帧→比特流→物理介质传输</li>
</ul>
<div class="figure">
  <svg viewBox="0 0 600 300" width="600" height="300" xmlns="http://www.w3.org/2000/svg">
    <g font-size="11">
      <rect x="50" y="20" width="500" height="28" fill="#fbe6e6" stroke="#d04444" rx="4"/><text x="300" y="38" text-anchor="middle" fill="#d04444" font-weight="700">应用层：[应用首部] + 数据 = 报文</text>
      <rect x="50" y="56" width="500" height="28" fill="#fbf2dc" stroke="#c98a1e" rx="4"/><text x="300" y="74" text-anchor="middle" fill="#c98a1e" font-weight="700">传输层：[TCP首部] + 报文 = 报文段</text>
      <rect x="50" y="92" width="500" height="28" fill="#e9ecfb" stroke="#2b3a8c" rx="4"/><text x="300" y="110" text-anchor="middle" fill="#1d2a6b" font-weight="700">网络层：[IP首部] + 报文段 = IP数据报</text>
      <rect x="50" y="128" width="500" height="28" fill="#e3f6ec" stroke="#1f9d63" rx="4"/><text x="300" y="146" text-anchor="middle" fill="#1f9d63" font-weight="700">链路层：[帧首部] + IP数据报 + [帧尾部] = 帧</text>
      <rect x="50" y="164" width="500" height="28" fill="#fdeee2" stroke="#e8783a" rx="4"/><text x="300" y="182" text-anchor="middle" fill="#cf6428" font-weight="700">物理层：帧 → 比特流 → 传输</text>
      <text x="300" y="220" text-anchor="middle" font-size="12" fill="#1f9d63" font-weight="700">↓ 发送方：逐层封装（加首部）</text>
      <text x="300" y="250" text-anchor="middle" font-size="12" fill="#d04444" font-weight="700">↑ 接收方：逐层解封装（去首部）</text>
    </g>
  </svg>
  <div class="figure-caption">图 1.2.1　封装与解封装过程</div>
</div>
<div class="callout warn">
  <span class="callout-title">OSI vs TCP/IP关键区别</span>
  <p>① OSI有7层，TCP/IP有4层；② OSI网络层支持无连接和面向连接，TCP/IP网络层只有无连接(IP)；③ OSI传输层只有面向连接，TCP/IP传输层有TCP(连接)和UDP(无连接)；④ OSI是理论模型，TCP/IP是实际使用的标准。</p>
</div>
      `,
    },
    {
      id: "sec-performance",
      num: "1.3",
      title: "计算机网络性能指标",
      kicker: "计算重点",
      lead: "时延是408网络部分最重要的计算概念，四种时延的计算和区别是必考点。",
      body: `
<h3 class="sub">一、速率与带宽</h3>
<p><strong>速率</strong>：单位时间传输的比特数，单位bit/s(bps)、Kbps、Mbps、Gbps。</p>
<p><strong>带宽</strong>：有两种含义——① 频域：信号频带宽度(Hz)；② 数字网络：最高数据率(bit/s)。网络中的带宽通常指第二种。</p>
<h3 class="sub">二、时延（重点计算）</h3>
<p>时延由四部分组成：</p>
<table class="cmp">
  <tr><th>类型</th><th>含义</th><th>计算</th><th>发生在哪</th></tr>
  <tr><td><strong>处理时延</strong></td><td>路由器处理分组（分析首部、查路由表、差错检测）</td><td>与设备性能有关</td><td>路由器/交换机内部</td></tr>
  <tr><td><strong>排队时延</strong></td><td>分组在路由器队列中等待转发</td><td>与网络拥塞程度有关</td><td>路由器队列</td></tr>
  <tr><td><strong>传输时延(发送时延)</strong></td><td>把分组所有比特发送到链路上</td><td><strong>分组长度 / 链路带宽</strong></td><td>网卡/接口</td></tr>
  <tr><td><strong>传播时延</strong></td><td>比特在物理介质中传播的时间</td><td><strong>链路长度 / 电磁波传播速度</strong></td><td>物理链路</td></tr>
</table>
<p><strong>总时延 = 处理时延 + 排队时延 + 传输时延 + 传播时延</strong></p>
<div class="callout key">
  <span class="callout-title">传输时延 vs 传播时延（必考辨析）</span>
  <p><strong>传输时延(发送时延)</strong>：把数据"推"到链路上的时间 = 数据长度÷带宽。带宽越大越快。<br/>
  <strong>传播时延</strong>：信号在介质中"跑"的时间 = 距离÷光速(约2×10⁸m/s)。与带宽无关，只与距离有关。<br/>
  类比：传输时延=把水灌进水管的时间（水龙头大小决定），传播时延=水从一端流到另一端的时间（管子长度决定）。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">分组长度1000B，链路带宽1Mbps，链路长度1000km，电磁波速度2×10⁸m/s。求传输时延和传播时延。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">传输时延 = 1000×8bit / 1×10⁶bps = 8000/10⁶ = <strong>8ms</strong><br/>传播时延 = 1000×10³m / 2×10⁸m/s = 10⁶/2×10⁸ = <strong>5ms</strong></div></div>
  <div class="answer">传输时延8ms，传播时延5ms，总时延=8+5=13ms（不考虑处理和排队）。</div>
</div>
<h3 class="sub">三、时延带宽积</h3>
<p><strong>时延带宽积 = 带宽 × 传播时延</strong>。表示链路上"在途"的比特数——链路像管道，时延带宽积是管道容量。</p>
<h3 class="sub">四、往返时间RTT</h3>
<p><strong>RTT(Round-Trip Time)</strong>：从发送方发出数据到收到确认的往返时间。RTT = 2×传播时延 + 处理时延 + 排队时延。</p>
<h3 class="sub">五、吞吐量与利用率</h3>
<p><strong>吞吐量</strong>：单位时间内通过某网络的数据量。<strong>利用率</strong>：信道利用率 = 有数据通过的时间 / 总时间。</p>
<div class="callout warn">
  <span class="callout-title">时延与利用率的关系</span>
  <p>网络利用率越高，时延越大（排队时延增加）。当利用率接近100%时，时延趋于无穷大（就像高速公路堵车）。D = D₀ / (1 - U)，D₀为空闲时延，U为利用率。</p>
</div>
      `,
    },
    {
      id: "sec-protocol-service",
      num: "1.4",
      title: "协议与服务的概念",
      kicker: "重要概念",
      lead: "协议是“怎么通信”的规则，服务是“能做什么”的承诺。",
      body: `
<h3 class="sub">一、协议的三要素</h3>
<ul class="fancy">
  <li><strong>语法</strong>：数据格式、编码方式（"怎么说"）。</li>
  <li><strong>语义</strong>：各字段的含义、要做什么操作（"什么意思"）。</li>
  <li><strong>同步(时序)</strong>：事件发生的顺序、速度匹配（"什么时候说"）。</li>
</ul>
<h3 class="sub">二、服务与协议的区别</h3>
<p><strong>服务</strong>是<strong>层间接口</strong>——下层向上层提供的能力。服务是<strong>垂直的</strong>（相邻层之间）。</p>
<p><strong>协议</strong>是<strong>同层规则</strong>——通信双方同层的约定。协议是<strong>水平的</strong>（对等层之间）。</p>
<div class="callout key">
  <span class="callout-title">协议 vs 服务（高频辨析）</span>
  <p>服务是"能看到什么功能"（垂直，下层给上层的），协议是"怎么实现这些功能"（水平，同层之间的约定）。<strong>服务是上层可以看到的，协议是上层看不到的</strong>（对上层透明）。</p>
</div>
<h3 class="sub">三、SAP服务访问点</h3>
<p><strong>SAP（Service Access Point）</strong>是层间接口的地址——上层通过SAP访问下层服务。如传输层的端口号就是一种SAP。</p>
<h3 class="sub">四、面向连接 vs 无连接服务</h3>
<table class="cmp">
  <tr><th>类型</th><th>特点</th><th>典型例子</th></tr>
  <tr><td>面向连接</td><td>通信前建立连接，通信后释放，保证可靠</td><td>TCP、电话</td></tr>
  <tr><td>无连接</td><td>不建立连接，直接发送，不保证可靠</td><td>UDP、IP、寄信</td></tr>
</table>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① OSI七层每层功能与数据单位；② OSI vs TCP/IP区别；③ 封装解封装过程；④ 四种时延的计算与区别（传输vs传播）；⑤ 协议三要素；⑥ 协议vs服务（水平vs垂直）。</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "四种时延计算", desc: "处理/排队/传输/传播时延，传输vs传播辨析", lvl: "h" },
    { title: "OSI七层模型", desc: "每层功能、数据单位、典型协议", lvl: "h" },
    { title: "封装与解封装", desc: "逐层加/去首部，数据单位变化", lvl: "h" },
    { title: "协议vs服务", desc: "协议是水平同层规则，服务是垂直层间接口", lvl: "m" },
    { title: "OSI vs TCP/IP", desc: "7层vs4层，连接方式差异", lvl: "m" },
    { title: "三种交换方式", desc: "电路/报文/分组交换原理与对比", lvl: "m" },
    { title: "时延带宽积与RTT", desc: "带宽×传播时延，往返时间", lvl: "m" },
    { title: "协议三要素", desc: "语法/语义/同步", lvl: "l" },
    { title: "网络分类", desc: "LAN/MAN/WAN/PAN，拓扑结构", lvl: "l" },
    { title: "面向连接vs无连接", desc: "TCP vs UDP，建立连接与否", lvl: "l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-arch", q:"OSI参考模型中，传输层的数据单位是？", options:["比特","帧","分组","报文段"], answer:3, explain:"传输层数据单位是报文段(TCP)或用户数据报(UDP)。物理层=比特，链路层=帧，网络层=分组/数据报。" },
  { type:"choice", sec:"sec-arch", q:"在OSI七层模型中，负责路由选择的是哪一层？", options:["物理层","数据链路层","网络层","传输层"], answer:2, explain:"网络层负责路由选择和数据转发，是端到端数据传输的核心层。链路层负责相邻节点间帧传输。" },
  { type:"choice", sec:"sec-performance", q:"分组长度2000B，链路带宽10Mbps，传输时延为？", options:["0.2ms","1.6ms","2ms","16ms"], answer:1, explain:"传输时延=分组长度/带宽=2000×8bit/10×10⁶bps=16000/10⁷=1.6×10⁻³s=1.6ms。" },
  { type:"choice", sec:"sec-performance", q:"以下哪种时延与网络带宽无关？", options:["传输时延","传播时延","排队时延","处理时延"], answer:1, explain:"传播时延=链路长度/电磁波速度，只与距离和介质有关，与带宽无关。传输时延=数据长度/带宽，与带宽有关。" },
  { type:"tf", sec:"sec-arch", q:"TCP/IP模型网络层只支持无连接服务。", answer:0, explain:"正确。TCP/IP网络层(IP)只有无连接的数据报服务，而OSI网络层支持无连接和面向连接两种。" },
  { type:"choice", sec:"sec-protocol-service", q:"关于协议和服务的区别，正确的是？", options:["协议是垂直的，服务是水平的","协议是水平的，服务是垂直的","协议和服务是同一概念","服务是同层之间的约定"], answer:1, explain:"协议是水平(同层之间)的规则，服务是垂直(层间)的接口。服务是上层能看到的功能，协议对上层透明。" },
  { type:"choice", sec:"sec-overview", q:"互联网核心部分采用的交换方式是？", options:["电路交换","报文交换","分组交换","信元交换"], answer:2, explain:"互联网核心采用分组交换——数据分为小分组独立路由转发，高效灵活可靠。" },
  { type:"tf", sec:"sec-arch", q:"在封装过程中，网络层给传输层报文段加上IP首部形成IP数据报。", answer:0, explain:"正确。封装过程：应用层数据→传输层加TCP首部→报文段→网络层加IP首部→IP数据报→链路层加帧首尾→帧。" },
  { type:"choice", sec:"sec-performance", q:"链路长度2000km，电磁波速度2×10⁸m/s，传播时延为？", options:["1ms","5ms","10ms","20ms"], answer:2, explain:"传播时延=2×10⁶m/(2×10⁸m/s)=10⁻²s=10ms。" },
  { type:"choice", sec:"sec-protocol-service", q:"协议的三要素是？", options:["语法、语义、同步","格式、编码、传输","数据、地址、控制","发送、接收、确认"], answer:0, explain:"协议三要素：语法(数据格式)、语义(字段含义和操作)、同步(事件顺序和时序)。" },
  { type:"tf", sec:"sec-overview", q:"电路交换在数据传输前需要建立连接。", answer:0, explain:"正确。电路交换三阶段：建立连接→数据传输→释放连接，传输期间独占线路。" },
  { type:"choice", sec:"sec-arch", q:"五层协议体系结构从下到上依次是？", options:["物理→链路→网络→传输→应用","应用→传输→网络→链路→物理","物理→网络→链路→传输→应用","链路→物理→网络→应用→传输"], answer:0, explain:"五层模型从下到上：物理层→数据链路层→网络层→传输层→应用层。" },
  { type:"choice", sec:"sec-performance", q:"网络利用率越高，网络时延会？", options:["越小","不变","越大","先大后小"], answer:2, explain:"利用率越高，排队时延越大，总时延越大。D=D₀/(1-U)，利用率接近100%时延趋于无穷。" },
  { type:"tf", sec:"sec-arch", q:"OSI模型中，表示层负责数据格式转换和加密。", answer:0, explain:"正确。表示层处理数据格式转换、数据加密解密、数据压缩解压。" },
] }.questions });
