window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["cn05"] = Object.assign({
  meta: { title: "第五章 传输层", subtitle: "计算机网络 · 408 考研精讲" },
  sections: [
    { id:"sec-transport-basic", num:"5.1", title:"传输层基本概念", kicker:"基础", lead:"传输层提供端到端的进程间通信，是网络层之上的可靠传输保障。",
      body: `
<h3 class="sub">一、传输层的功能</h3>
<p>网络层提供主机到主机的通信，但一台主机上可能有多个进程同时通信。<strong>传输层</strong>提供<strong>端到端的进程间通信</strong>——用<strong>端口号</strong>区分不同进程。</p>
<div class="callout key">
  <span class="callout-title">网络层 vs 传输层</span>
  <p>网络层(IP)：主机到主机(用IP地址)。<br/>传输层(TCP/UDP)：进程到进程(用端口号)。<br/>网络层是"信送到家"，传输层是"信交给具体的人"。</p>
</div>
<h3 class="sub">二、端口</h3>
<p><strong>端口号</strong>16位，范围0~65535。分三类：</p>
<ul class="fancy">
  <li><strong>熟知端口(0~1023)</strong>：HTTP(80)、HTTPS(443)、FTP(21)、SMTP(25)、DNS(53)。</li>
  <li><strong>登记端口(1024~49151)</strong>：应用注册的端口。</li>
  <li><strong>客户端端口(49152~65535)</strong>：客户端临时使用的随机端口。</li>
</ul>
<h3 class="sub">三、TCP vs UDP</h3>
<table class="cmp">
  <tr><th>比较项</th><th>TCP</th><th>UDP</th></tr>
  <tr><td>连接</td><td>面向连接(三次握手)</td><td>无连接</td></tr>
  <tr><td>可靠性</td><td>可靠(确认重传排序)</td><td>不可靠</td></tr>
  <tr><td>首部</td><td>20~60B</td><td>8B</td></tr>
  <tr><td>传输</td><td>字节流</td><td>报文(数据报)</td></tr>
  <tr><td>拥塞/流量控制</td><td>有</td><td>无</td></tr>
  <tr><td>适用</td><td>文件传输/网页</td><td>视频/DNS/VoIP</td></tr>
</table>
      `},
    { id:"sec-udp", num:"5.2", title:"UDP协议", kicker:"无连接", lead:"UDP简单高效，首部仅8字节，适合实时应用。",
      body: `
<h3 class="sub">一、UDP的特点</h3>
<ul class="fancy">
  <li><strong>无连接</strong>：发送前不需要建立连接。</li>
  <li><strong>不可靠</strong>：不保证交付，不确认不重传。</li>
  <li><strong>面向报文</strong>：一次发送一个完整报文，不拆分不合并。</li>
  <li><strong>首部8B</strong>：源端口(2B)+目的端口(2B)+长度(2B)+校验和(2B)。</li>
  <li><strong>支持一对多</strong>：可多播和广播。</li>
</ul>
<h3 class="sub">二、UDP校验和</h3>
<p>UDP校验和覆盖<strong>伪首部+UDP首部+数据</strong>。伪首部包含源IP、目的IP、协议号(17)和UDP长度——这样校验和既检查数据又检查IP地址是否正确。</p>
<div class="callout warn">
  <span class="callout-title">伪首部只在计算校验和时临时构造</span>
  <p>伪首部不真正发送，只在计算校验和时临时构造。它使UDP的校验和能检测到IP地址错误。</p>
</div>
      `},
    { id:"sec-tcp", num:"5.3", title:"TCP协议与连接管理", kicker:"核心重点", lead:"TCP三次握手和四次挥手是408网络必考点，必须理解每一步的作用。",
      body: `
<h3 class="sub">一、TCP的特点</h3>
<ul class="fancy">
  <li><strong>面向连接</strong>：通信前三次握手建立连接。</li>
  <li><strong>可靠传输</strong>：确认、重传、序号、校验。</li>
  <li><strong>面向字节流</strong>：数据作为字节流传输，无报文边界。</li>
  <li><strong>全双工</strong>：双方可同时发送和接收。</li>
  <li><strong>流量控制和拥塞控制</strong>。</li>
</ul>
<h3 class="sub">二、TCP首部格式</h3>
<p>关键字段：源端口(16b)、目的端口(16b)、序号seq(32b)、确认号ack(32b)、数据偏移(4b)、标志位(SYN/ACK/FIN/RST/PSH/URG)、窗口大小(16b)、校验和(16b)。</p>
<h3 class="sub">三、TCP三次握手（必考）</h3>
<div class="figure">
  <svg viewBox="0 0 600 220" width="600" height="220" xmlns="http://www.w3.org/2000/svg">
    <line x1="100" y1="20" x2="100" y2="210" stroke="#2b3a8c" stroke-width="2"/>
    <line x1="500" y1="20" x2="500" y2="210" stroke="#2b3a8c" stroke-width="2"/>
    <text x="100" y="15" text-anchor="middle" font-size="12" fill="#2b3a8c" font-weight="700">客户端</text>
    <text x="500" y="15" text-anchor="middle" font-size="12" fill="#2b3a8c" font-weight="700">服务器</text>
    <line x1="100" y1="50" x2="490" y2="70" stroke="#d04444" stroke-width="2"/><polygon points="490,70 482,66 484,74" fill="#d04444"/>
    <text x="300" y="48" text-anchor="middle" font-size="11" fill="#d04444" font-weight="700">① SYN, seq=x</text>
    <line x1="490" y1="110" x2="110" y2="130" stroke="#1f9d63" stroke-width="2"/><polygon points="110,130 118,126 116,134" fill="#1f9d63"/>
    <text x="300" y="108" text-anchor="middle" font-size="11" fill="#1f9d63" font-weight="700">② SYN+ACK, seq=y, ack=x+1</text>
    <line x1="100" y1="170" x2="490" y2="190" stroke="#e8783a" stroke-width="2"/><polygon points="490,190 482,186 484,194" fill="#e8783a"/>
    <text x="300" y="168" text-anchor="middle" font-size="11" fill="#e8783a" font-weight="700">③ ACK, ack=y+1</text>
  </svg>
  <div class="figure-caption">图 5.3.1　TCP三次握手</div>
</div>
<ol class="fancy">
  <li><strong>客户端→服务器：SYN, seq=x</strong>。客户端进入SYN_SENT。表示"我想建立连接，我的初始序号是x"。</li>
  <li><strong>服务器→客户端：SYN+ACK, seq=y, ack=x+1</strong>。服务器进入SYN_RCVD。表示"同意连接，我的初始序号是y，确认收到你的x"。</li>
  <li><strong>客户端→服务器：ACK, ack=y+1</strong>。双方进入ESTABLISHED。表示"确认收到你的y"。</li>
</ol>
<div class="callout key">
  <span class="callout-title">为什么是三次不是两次？（必考问答）</span>
  <p>如果只有两次握手，服务器发出SYN+ACK后认为连接已建立。但如果这个SYN+ACK丢失了，客户端不知道连接建立，服务器却一直等待——<strong>服务器资源浪费</strong>。三次握手确保双方都确认了对方的初始序号。另外，防止旧的SYN延迟到达导致服务器误建连接。</p>
</div>
<h3 class="sub">四、TCP四次挥手（必考）</h3>
<ol class="fancy">
  <li><strong>客户端→服务器：FIN, seq=u</strong>。客户端进入FIN_WAIT_1，表示"我没有数据要发了"。</li>
  <li><strong>服务器→客户端：ACK, ack=u+1</strong>。服务器进入CLOSE_WAIT。客户端进入FIN_WAIT_2。服务器可能还有数据要发。</li>
  <li><strong>服务器→客户端：FIN, seq=v</strong>。服务器进入LAST_ACK，表示"我也没有数据要发了"。</li>
  <li><strong>客户端→服务器：ACK, ack=v+1</strong>。客户端进入TIME_WAIT，等待2MSL后关闭。服务器收到后关闭。</li>
</ol>
<div class="callout warn">
  <span class="callout-title">为什么TIME_WAIT要等2MSL？</span>
  <p>① 保证最后一个ACK能到达服务器（如果丢失，服务器会重发FIN，客户端还在TIME_WAIT可以重发ACK）；② 让本次连接的所有报文段从网络中消失，防止干扰新连接。</p>
</div>
      `},
    { id:"sec-tcp-control", num:"5.4", title:"TCP可靠传输与流量/拥塞控制", kicker:"核心", lead:"TCP的确认重传、滑动窗口流量控制和拥塞控制是核心机制。",
      body: `
<h3 class="sub">一、TCP可靠传输</h3>
<p>TCP通过以下机制保证可靠：</p>
<ul class="fancy">
  <li><strong>序号</strong>：每个字节都有序号，接收方按序号重排。</li>
  <li><strong>确认</strong>：收到数据后回确认号(累积确认)。</li>
  <li><strong>重传</strong>：超时未确认则重传(超时重传)。</li>
</ul>
<h3 class="sub">二、流量控制（滑动窗口）</h3>
<p><strong>流量控制</strong>是接收方告诉发送方"我还能接收多少数据"——通过TCP首部的<strong>窗口大小</strong>字段。接收方根据缓冲区剩余空间调整窗口。</p>
<div class="callout key">
  <span class="callout-title">流量控制 vs 拥塞控制</span>
  <p><strong>流量控制</strong>：接收方控制发送方速度，防止接收方来不及处理（端到端）。<br/><strong>拥塞控制</strong>：发送方根据网络拥塞程度调整速度，防止网络过载（全局性）。</p>
</div>
<h3 class="sub">三、拥塞控制</h3>
<p>TCP拥塞控制四个算法：</p>
<ol class="fancy">
  <li><strong>慢开始</strong>：cwnd从1开始，每RTT翻倍(指数增长)。不是"慢"，而是从小到大快速增长。</li>
  <li><strong>拥塞避免</strong>：cwnd达到ssthresh后，每RTT加1(线性增长)。</li>
  <li><strong>快重传</strong>：收到3个重复ACK立即重传丢失段，不等超时。</li>
  <li><strong>快恢复</strong>：快重传后ssthresh=cwnd/2，cwnd=ssthresh(不回到1)，进入拥塞避免。</li>
</ol>
<div class="callout warn">
  <span class="callout-title">超时 vs 3个重复ACK的处理不同</span>
  <p><strong>超时</strong>：ssthresh=cwnd/2，cwnd=1，重新慢开始。<br/><strong>3个重复ACK(快重传)</strong>：ssthresh=cwnd/2，cwnd=ssthresh，快恢复(不回1)。<br/>区别：超时说明拥塞严重(cwnd回1)，3个重复ACK说明只是个别丢包(cwnd减半不回1)。</p>
</div>
      `},
  ],
  hotspots: [
    { title:"TCP三次握手", desc:"SYN/SYN+ACK/ACK，为什么三次不是两次", lvl:"h" },
    { title:"TCP四次挥手", desc:"FIN/ACK/FIN/ACK，TIME_WAIT等2MSL原因", lvl:"h" },
    { title:"流量控制vs拥塞控制", desc:"端到端窗口vs全局拥塞", lvl:"h" },
    { title:"拥塞控制四算法", desc:"慢开始/拥塞避免/快重传/快恢复", lvl:"h" },
    { title:"TCP vs UDP", desc:"连接/可靠/首部/流vs报文", lvl:"m" },
    { title:"端口号", desc:"熟知端口0-1023,常用端口号", lvl:"m" },
    { title:"TCP首部", desc:"序号/确认号/窗口/标志位", lvl:"m" },
    { title:"UDP特点", desc:"无连接/不可靠/8B首部/伪首部校验", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  // ===== sec-transport-basic (5.1 传输层基本概念) =====
  { type:"choice", sec:"sec-transport-basic", q:"端口号长度为16位，范围0~65535。下列端口号中，属于客户端临时端口(动态端口)范围的是？",
    options:["80","1024","49152","53"], answer:2,
    explain:"端口号分三类：熟知端口0~1023（HTTP 80、DNS 53等）；登记端口1024~49151（应用注册）；客户端临时端口49152~65535（客户端随机使用）。80和53属熟知端口，1024是登记端口起点，只有49152属于客户端临时端口范围。" },

  { type:"choice", sec:"sec-transport-basic", q:"关于传输层与网络层在通信范围上的区别，下列说法正确的是？",
    options:["传输层提供主机到主机通信，网络层提供进程到进程通信","传输层提供进程到进程通信，网络层提供主机到主机通信","两者都提供进程到进程通信","两者都提供主机到主机通信"],
    answer:1,
    explain:"网络层(IP)用IP地址提供主机到主机的通信；传输层(TCP/UDP)用端口号区分同一主机上的不同进程，提供端到端的进程到进程通信。可类比为：网络层是\"信送到家\"，传输层是\"信交给具体的人\"。" },

  { type:"tf", sec:"sec-transport-basic", q:"TCP首部长度可变，范围为20~60字节；UDP首部固定为8字节。",
    answer:0,
    explain:"正确。TCP首部最小20字节(固定部分)，加上选项后最大60字节(数据偏移字段4位，最大15，以4字节为单位即15×4=60)。UDP首部固定8字节：源端口2B+目的端口2B+长度2B+校验和2B。" },

  // ===== sec-udp (5.2 UDP协议) =====
  { type:"choice", sec:"sec-udp", q:"关于UDP伪首部，下列说法正确的是？",
    options:["伪首部是UDP报文的一部分，会被真正发送到接收方","伪首部只在计算校验和时临时构造，不真正发送","伪首部只包含源IP和目的IP两个字段","伪首部中的协议号为6"],
    answer:1,
    explain:"UDP伪首部只在计算校验和时临时构造，并不真正发送。它包含源IP、目的IP、协议号(17)和UDP长度四个字段，使校验和既能检查数据正确性，又能检查IP地址是否正确。协议号17对应UDP，6对应TCP，故D错。" },

  { type:"choice", sec:"sec-udp", q:"UDP校验和的计算覆盖范围是？",
    options:["仅UDP首部","仅UDP数据","UDP首部+UDP数据","伪首部+UDP首部+UDP数据"],
    answer:3,
    explain:"UDP校验和覆盖伪首部+UDP首部+数据三部分。由于伪首部包含源/目的IP，校验和能同时检测数据错误和IP地址错误。若仅覆盖首部+数据则无法发现IP地址被错误投递的情况。" },

  { type:"tf", sec:"sec-udp", q:"UDP是无连接的，既不保证可靠交付，也不进行流量控制和拥塞控制，但支持多播和广播通信。",
    answer:0,
    explain:"正确。UDP无连接、不可靠(不确认不重传)、无流量/拥塞控制，但支持一对多通信(多播和广播)，面向报文(不拆分不合并)，首部仅8B，适合视频、DNS、VoIP等实时应用。" },

  // ===== sec-tcp (5.3 TCP连接管理) =====
  { type:"choice", sec:"sec-tcp", q:"TCP三次握手中，第二次握手报文(SYN+ACK)的序号seq和确认号ack分别是？(客户端初始序号为x，服务器初始序号为y)",
    options:["seq=y，ack=x","seq=y，ack=x+1","seq=x+1，ack=y","seq=x，ack=y+1"],
    answer:1,
    explain:"第二次握手是服务器→客户端的SYN+ACK报文：seq为服务器自己的初始序号y；ack为对客户端序号x的确认，确认号是期望收到的下一个字节序号，即x+1。故seq=y，ack=x+1。" },

  { type:"choice", sec:"sec-tcp", q:"TCP四次挥手中，主动关闭方发送最后一个ACK后进入TIME_WAIT状态，需等待2MSL才真正关闭。等待2MSL的主要目的是？",
    options:["确保主动关闭方之前发送的数据全部到达对端","保证最后一个ACK能到达对端，并让本次连接的所有报文段从网络中消失","防止新的连接被旧的SYN报文干扰建立","让被动关闭方有足够时间处理缓冲区中剩余数据"],
    answer:1,
    explain:"TIME_WAIT等2MSL有两个目的：①保证最后一个ACK能到达服务器——若该ACK丢失，服务器会重发FIN，客户端仍在TIME_WAIT可重发ACK；②让本次连接的所有报文段从网络中消失，防止干扰新连接。防止旧SYN干扰是三次握手要解决的问题，故C错。" },

  { type:"choice", sec:"sec-tcp", q:"TCP首部中\"数据偏移\"字段占4位，其作用是？",
    options:["指示数据的起始序号","指示TCP首部长度，以4字节为单位","指示数据在报文中的偏移量，以字节为单位","指示接收窗口大小"],
    answer:1,
    explain:"数据偏移字段占4位，表示TCP首部长度，以4字节为单位。4位最大值为15，故首部长度最大15×4=60字节；最小值为5，即5×4=20字节(固定部分)。它与序号、窗口大小均无关。" },

  { type:"tf", sec:"sec-tcp", q:"若TCP仅采用两次握手，当服务器发出的SYN+ACK丢失时，服务器会误以为连接已建立而一直等待，造成资源浪费；此外两次握手也无法防止旧的延迟SYN导致服务器误建连接。",
    answer:0,
    explain:"正确。这正是\"为什么三次而非两次\"的核心原因。两次握手下服务器发出SYN+ACK后即认为连接建立，若该报文丢失则客户端不知连接建立、服务器却一直等待，浪费资源；且无法防止旧SYN延迟到达导致服务器误建连接。三次握手确保双方都确认了对方的初始序号。" },

  // ===== sec-tcp-control (5.4 可靠传输与流量/拥塞控制) =====
  { type:"choice", sec:"sec-tcp-control", q:"TCP连接建立时cwnd=1(MSS)，ssthresh=16(MSS)。假设无丢包，慢开始阶段每RTT翻倍、达到ssthresh后转入拥塞避免每RTT加1，经过5个RTT后cwnd为多少？",
    options:["16","17","19","32"], answer:1,
    explain:"慢开始阶段cwnd每RTT翻倍：起始1→第1个RTT后2→第2个RTT后4→第3个RTT后8→第4个RTT后16。第4个RTT后cwnd=16已达到ssthresh，转入拥塞避免阶段(每RTT线性加1)，故第5个RTT后cwnd=16+1=17。" },

  { type:"choice", sec:"sec-tcp-control", q:"某TCP连接处于拥塞避免阶段，cwnd=40(MSS)，ssthresh=16(MSS)。此时收到3个重复ACK触发快重传，执行快恢复后新的ssthresh和cwnd分别是多少？",
    options:["ssthresh=16，cwnd=1","ssthresh=20，cwnd=20","ssthresh=20，cwnd=1","ssthresh=16，cwnd=20"],
    answer:1,
    explain:"收到3个重复ACK触发快重传与快恢复：新ssthresh=cwnd/2=40/2=20；新cwnd=ssthresh=20(不回到1)，随后进入拥塞避免线性增长。注意与超时不同——超时时cwnd回1重新慢开始，而3个重复ACK只表示个别丢包，cwnd减半不回1。故ssthresh=20，cwnd=20。" },

  { type:"choice", sec:"sec-tcp-control", q:"某TCP连接处于拥塞避免阶段，cwnd=20(MSS)，ssthresh=8(MSS)。若发生超时(未收到确认)，则新的ssthresh和cwnd分别是多少？",
    options:["ssthresh=10，cwnd=10","ssthresh=10，cwnd=1","ssthresh=8，cwnd=1","ssthresh=8，cwnd=8"],
    answer:1,
    explain:"超时表示网络拥塞严重：新ssthresh=cwnd/2=20/2=10；cwnd=1(回到1重新开始慢开始)。这与3个重复ACK的处理不同——后者cwnd只减半为ssthresh而不回1。故ssthresh=10，cwnd=1。" },

  { type:"tf", sec:"sec-tcp-control", q:"流量控制是接收方通过TCP首部窗口大小字段控制发送方发送速度，属于端到端控制；拥塞控制是发送方根据网络拥塞程度调整拥塞窗口cwnd，属于全局性控制。",
    answer:0,
    explain:"正确。流量控制由接收方根据自身接收缓冲区剩余空间通告窗口大小，防止接收方来不及处理，是端到端的；拥塞控制由发送方根据网络拥塞程度调整cwnd(慢开始/拥塞避免/快重传/快恢复)，防止网络过载，是全局性的。" },

  { type:"tf", sec:"sec-tcp-control", q:"TCP采用累积确认机制，确认号ack表示接收方已正确收到ack号之前的所有字节，并期望收到序号等于ack的字节。",
    answer:0,
    explain:"正确。TCP累积确认：确认号ack表示\"序号小于ack的所有字节均已正确收到，期望下一个收到序号为ack的字节\"。若ack之前的某段丢失，接收方收到的后续乱序段不会使确认号前进，发送方据此触发重传。" },
] }.questions });
