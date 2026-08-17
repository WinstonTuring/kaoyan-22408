const CHAPTER_DATA = {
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
};
