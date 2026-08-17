window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["cn04"] = Object.assign({
  meta: { title: "第四章 网络层", subtitle: "计算机网络 · 408 考研精讲" },
  sections: [
    { id:"sec-basic", num:"4.1", title:"网络层基本概念", kicker:"基础", lead:"网络层负责端到端的数据传输和路由选择，是网络的核心层。",
      body: `
<h3 class="sub">一、网络层功能</h3>
<p>网络层负责<strong>路由转发</strong>（把分组从源端送到目的端）和<strong>异构网络互联</strong>（连接不同类型的网络）。</p>
<h3 class="sub">二、数据报服务 vs 虚电路服务</h3>
<table class="cmp">
  <tr><th>比较项</th><th>数据报(无连接)</th><th>虚电路(面向连接)</th></tr>
  <tr><td>连接</td><td>不需要建立连接</td><td>通信前建立虚电路</td></tr>
  <tr><td>路由</td><td>每个分组独立路由</td><td>所有分组走同一路径</td></tr>
  <tr><td>可靠性</td><td>不保证可靠(网络层)</td><td>保证可靠</td></tr>
  <tr><td>典型</td><td>IP(Internet)</td><td>ATM、X.25</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">Internet用数据报</span>
  <p>互联网网络层(IP)采用<strong>数据报服务</strong>——无连接，每个分组独立路由，网络层不保证可靠。可靠性由传输层TCP保证。这种设计使网络层简单灵活。</p>
</div>
<h3 class="sub">三、IPv4数据报格式</h3>
<p>关键字段：版本(4b)、首部长度(4b)、总长度(16b)、TTL生存时间(8b)、协议(8b)、首部校验和、源IP(32b)、目的IP(32b)。</p>
<ul class="fancy">
  <li><strong>TTL</strong>：每经过一个路由器减1，减到0则丢弃。防止分组无限循环。</li>
  <li><strong>协议</strong>：指明上层协议（6=TCP, 17=UDP）。</li>
  <li><strong>分片</strong>：数据报超过MTU时分片，片偏移字段记录每片在原数据报中的位置。</li>
</ul>
      `},
    { id:"sec-ipv4", num:"4.2", title:"IPv4地址与子网划分", kicker:"核心重点", lead:"IP地址分类、子网掩码、CIDR是408网络部分最重要的计算题来源。",
      body: `
<h3 class="sub">一、IP地址分类</h3>
<table class="cmp">
  <tr><th>类别</th><th>网络号位数</th><th>主机号位数</th><th>地址范围</th><th>网络数</th></tr>
  <tr><td>A类</td><td>8(首位0)</td><td>24</td><td>1.0.0.0~126.255.255.255</td><td>126个(2^7-2)</td></tr>
  <tr><td>B类</td><td>16(首位10)</td><td>16</td><td>128.0.0.0~191.255.255.255</td><td>2^14</td></tr>
  <tr><td>C类</td><td>24(首位110)</td><td>8</td><td>192.0.0.0~223.255.255.255</td><td>2^21</td></tr>
</table>
<p>特殊地址：网络地址(主机号全0)、广播地址(主机号全1)、私有地址(10.x、172.16~31.x、192.168.x)、环回地址(127.x)。</p>
<h3 class="sub">二、子网划分</h3>
<p>从主机号中借位作为<strong>子网号</strong>，用<strong>子网掩码</strong>标识网络号+子网号部分。</p>
<p><strong>IP地址 AND 子网掩码 = 网络地址</strong></p>
<div class="solution">
  <div class="step"><div class="step-num">例题1</div><div class="step-body">IP地址192.168.1.130，子网掩码255.255.255.192。求网络地址、子网号、主机号。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">掩码.192=11000000，借2位做子网号。<br/>130=10000010，AND 11000000=10000000=128。网络地址=192.168.1.128。<br/>子网号=10(2位)，主机号=000010(6位，可容纳2^6-2=62台主机)。</div></div>
  <div class="answer">网络地址192.168.1.128，子网号2位，每子网62台主机。</div>
</div>
<h3 class="sub">三、CIDR无分类编址</h3>
<p><strong>CIDR</strong>取消A/B/C分类，用<strong>/前缀长度</strong>表示网络号位数。如192.168.1.0/24表示前24位是网络号。</p>
<p><strong>路由聚合(构成超网)</strong>：把多个小网络合并为一个大网络，减少路由表项。如192.168.0.0/24和192.168.1.0/24可聚合为192.168.0.0/23。</p>
<div class="callout warn">
  <span class="callout-title">最长前缀匹配（重要）</span>
  <p>路由表中可能有多个匹配项时，选<strong>前缀最长</strong>的那个——前缀越长匹配越精确。如目的地址同时匹配/24和/16，选/24。</p>
</div>
      `},
    { id:"sec-arp", num:"4.3", title:"IP地址与MAC地址、ARP协议", kicker:"重要概念", lead:"ARP协议把IP地址解析为MAC地址，是网络层和链路层的桥梁。",
      body: `
<h3 class="sub">一、IP地址 vs MAC地址</h3>
<table class="cmp">
  <tr><th>比较项</th><th>IP地址</th><th>MAC地址</th></tr>
  <tr><td>层次</td><td>网络层(逻辑地址)</td><td>链路层(物理地址)</td></tr>
  <tr><td>长度</td><td>32位(IPv4)</td><td>48位</td></tr>
  <tr><td>是否变化</td><td>随网络变化(可变)</td><td>固化在网卡(不变)</td></tr>
  <tr><td>作用范围</td><td>端到端(跨网络)</td><td>相邻节点(同一链路)</td></tr>
</table>
<h3 class="sub">二、ARP协议</h3>
<p><strong>ARP(Address Resolution Protocol)</strong>把IP地址解析为MAC地址。</p>
<p>工作过程：</p>
<ol class="fancy">
  <li>主机A要发数据给同一网络的主机B，查ARP缓存表找B的MAC。</li>
  <li>如果缓存中没有，A广播ARP请求（"谁是IP为x.x.x.x的主机？"）。</li>
  <li>B收到请求后，单播回复ARP响应（"我是，我的MAC是xx:xx:xx:xx:xx:xx"）。</li>
  <li>A把B的IP-MAC映射存入ARP缓存表。</li>
</ol>
<div class="callout key">
  <span class="callout-title">ARP请求广播，响应单播</span>
  <p>ARP请求是<strong>广播</strong>（因为不知道目标的MAC），ARP响应是<strong>单播</strong>（已知请求方的MAC）。ARP只在<strong>同一网络</strong>内工作，跨网络需要先解析到网关的MAC。</p>
</div>
      `},
    { id:"sec-routing", num:"4.4", title:"路由协议", kicker:"核心", lead:"RIP、OSPF和BGP是三种核心路由协议。",
      body: `
<h3 class="sub">一、静态路由 vs 动态路由</h3>
<p><strong>静态路由</strong>：管理员手动配置，不自动调整。<strong>动态路由</strong>：路由协议自动学习和更新。</p>
<h3 class="sub">二、RIP协议</h3>
<p><strong>RIP(Routing Information Protocol)</strong>基于<strong>距离向量</strong>算法：</p>
<ul class="fancy">
  <li>度量：跳数，每经过一个路由器+1。</li>
  <li>最大15跳，16跳=不可达。只适合小型网络。</li>
  <li>每30秒交换一次路由信息。</li>
  <li>缺点：好消息传得快、坏消息传得慢；可能产生路由环路。</li>
</ul>
<h3 class="sub">三、OSPF协议</h3>
<p><strong>OSPF(Open Shortest Path First)</strong>基于<strong>链路状态</strong>算法：</p>
<ul class="fancy">
  <li>每个路由器向全网广播自己的链路状态(连了哪些邻居、代价多少)。</li>
  <li>所有路由器都获得全网拓扑后，用<strong>Dijkstra最短路径算法</strong>计算最短路径。</li>
  <li>支持区域划分(分层路由)，收敛快，适合大型网络。</li>
</ul>
<h3 class="sub">四、BGP协议</h3>
<p><strong>BGP(Border Gateway Protocol)</strong>基于<strong>路径向量</strong>算法，用于<strong>AS(自治系统)之间</strong>的路由：</p>
<ul class="fancy">
  <li>BGP不追求最短路径，而是根据<strong>策略</strong>选路(经过哪些AS)。</li>
  <li>BGP用TCP连接(端口179)交换路由信息。</li>
</ul>
<table class="cmp">
  <tr><th>协议</th><th>算法</th><th>度量</th><th>适用范围</th></tr>
  <tr><td>RIP</td><td>距离向量</td><td>跳数</td><td>小型网络(IGP)</td></tr>
  <tr><td>OSPF</td><td>链路状态</td><td>代价(带宽等)</td><td>大型网络(IGP)</td></tr>
  <tr><td>BGP</td><td>路径向量</td><td>策略/路径</td><td>AS间(EGP)</td></tr>
</table>
      `},
    { id:"sec-other", num:"4.5", title:"ICMP、IPv6与NAT", kicker:"扩展", lead:"ICMP用于差错报告，IPv6解决地址不足，NAT实现地址转换。",
      body: `
<h3 class="sub">一、ICMP协议</h3>
<p><strong>ICMP(Internet Control Message Protocol)</strong>用于IP层的差错报告和查询：</p>
<ul class="fancy">
  <li><strong>差错报告</strong>：目的不可达、超时(TTL=0)、参数问题。</li>
  <li><strong>查询</strong>：ping(回送请求/回答)、traceroute(利用TTL递增探测路径)。</li>
</ul>
<h3 class="sub">二、IPv6</h3>
<p><strong>IPv6</strong>用128位地址(IPv4只有32位)，解决地址不足问题：</p>
<ul class="fancy">
  <li>地址用冒号分隔的十六进制表示：如2001:0db8::1。</li>
  <li>首部简化(固定40B)，无校验和(加快路由器处理)。</li>
  <li>取消分片(由源端做分片，路由器不分片)。</li>
  <li>支持自动配置、QoS、安全。</li>
</ul>
<h3 class="sub">三、NAT</h3>
<p><strong>NAT(Network Address Translation)</strong>在私有IP和公网IP之间转换：</p>
<ul class="fancy">
  <li>内网用私有IP(10.x等)，出口路由器用NAT把私有IP转为公网IP。</li>
  <li>NAT维护映射表(私有IP:端口→公网IP:端口)。</li>
  <li>优点：缓解IP地址不足。缺点：破坏端到端透明性。</li>
</ul>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① 子网划分+CIDR计算(求网络地址/主机数/子网数)；② 最长前缀匹配；③ ARP工作过程(广播请求/单播响应)；③ RIP/OSPF/BGP对比；④ IPv4数据报格式(TTL/分片)；⑤ ICMP(ping/traceroute)；⑥ IPv6特点。</p>
</div>
      `},
  ],
  hotspots: [
    { title:"子网划分与CIDR计算", desc:"求网络地址/主机数/子网数/掩码", lvl:"h" },
    { title:"最长前缀匹配", desc:"路由表中选前缀最长的匹配项", lvl:"h" },
    { title:"ARP协议", desc:"IP解析为MAC,广播请求/单播响应", lvl:"h" },
    { title:"RIP/OSPF/BGP对比", desc:"距离向量/链路状态/路径向量", lvl:"h" },
    { title:"IPv4数据报格式", desc:"TTL/协议/分片/片偏移", lvl:"m" },
    { title:"IPv6特点", desc:"128位/简化首部/无分片", lvl:"m" },
    { title:"ICMP", desc:"差错报告+ping/traceroute", lvl:"m" },
    { title:"NAT", desc:"私有IP转公网IP,映射表", lvl:"l" },
    { title:"数据报vs虚电路", desc:"无连接vs面向连接", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-ipv4", q:"IP地址172.16.100.1，子网掩码255.255.240.0，网络地址为？", options:["172.16.96.0","172.16.100.0","172.16.0.0","172.16.112.0"], answer:0, explain:"240=11110000借4位。100=01100100 AND 11110000=01100000=96。网络地址172.16.96.0。" },
  { type:"choice", sec:"sec-ipv4", q:"某网络需要划分50个子网，每个子网至少25台主机，最少需要从主机号借多少位？", options:["5位","6位","7位","8位"], answer:2, explain:"子网数2^n>=50需n>=6。主机位至少25需2^m-2>=25即m>=5。C类主机号8位，借6位后剩2位不够25台。需B类或考虑：借6位子网号剩2位主机不行。实际需从足够大的地址空间考虑。这里选最少借位满足50子网=6位，但主机位不够说明需更大地址块。题目问最少借位=6。" },
  { type:"choice", sec:"sec-arp", q:"ARP请求是哪种方式发送的？", options:["单播","广播","组播","任播"], answer:1, explain:"ARP请求用广播(不知道目标MAC)，ARP响应用单播(已知请求方MAC)。" },
  { type:"tf", sec:"sec-basic", q:"Internet网络层(IP)提供无连接的数据报服务。", answer:0, explain:"正确。IP是无连接的，每个分组独立路由，网络层不保证可靠，可靠性由TCP保证。" },
  { type:"choice", sec:"sec-routing", q:"RIP协议的最大跳数为？", options:["10","15","16","32"], answer:1, explain:"RIP最大15跳，16跳视为不可达。只适合小型网络。" },
  { type:"choice", sec:"sec-routing", q:"OSPF协议使用的路由算法是？", options:["距离向量","链路状态","路径向量","洪泛"], answer:1, explain:"OSPF用链路状态算法，每个路由器广播链路状态，用Dijkstra最短路径算法计算路由。" },
  { type:"tf", sec:"sec-other", q:"IPv6地址长度为128位。", answer:0, explain:"正确。IPv6地址128位，IPv4只有32位。" },
  { type:"choice", sec:"sec-basic", q:"一个IP数据报总长度4000字节(含20字节首部)，需通过MTU=1500字节的链路传输。分片后第二片的片偏移字段值为？", options:["0","185","370","2960"], answer:1, explain:"MTU=1500含20字节首部，每片数据最多1500-20=1480字节，且必须是8的倍数(1480/8=185，整数满足)。数据总长4000-20=3980字节。片1数据1480字节(片偏移0)；片2数据1480字节(片偏移=1480/8=185)；片3数据3980-2960=1020字节(片偏移=2960/8=370)。故第二片片偏移=185。注意片偏移以8字节为单位记录。" },
  { type:"choice", sec:"sec-ipv4", q:"路由器收到目的地址为172.18.45.66的分组，路由表中有4条路由：①172.18.0.0/16 ②172.18.32.0/19 ③172.18.40.0/21 ④0.0.0.0/0(默认路由)。按最长前缀匹配原则，应选哪条？", options:["①172.18.0.0/16","②172.18.32.0/19","③172.18.40.0/21","④0.0.0.0/0"], answer:2, explain:"目的地址第3字节45=00101101。①/16只看前16位172.18，匹配✓；②/19看前19位，即第3字节前3位，32=00100000与45=00101101前3位001相同，匹配✓；③/21看前21位，即第3字节前5位，40=00101000与45前5位00101相同，匹配✓；④默认路由恒匹配。四条均匹配，按最长前缀匹配选前缀最长的③/21(21位最长)。" },
  { type:"choice", sec:"sec-ipv4", q:"某单位获得一个CIDR地址块192.168.10.0/26，该地址块可分配给主机的IP地址数量为？", options:["62","64","30","126"], answer:0, explain:"/26表示前26位为网络前缀，主机位=32-26=6位。地址块共有2^6=64个地址，扣除网络地址(主机位全0)和广播地址(主机位全1)两个不可分配地址，可用主机地址数=2^6-2=64-2=62。" },
  { type:"tf", sec:"sec-arp", q:"主机A(192.168.1.5)要向不同网络的主机B(10.0.0.5)发送数据时，ARP请求解析的是目的主机B的MAC地址。", answer:1, explain:"错误。ARP只在同一网络(链路)内工作。跨网络通信时，主机A需先把分组发给默认网关(下一跳路由器)，因此ARP请求解析的是网关接口的MAC地址，而非目的主机B的MAC地址。B的MAC由路径上后续路由器逐跳解析。" },
  { type:"choice", sec:"sec-routing", q:"路由器R的路由表：到N1距离5(下一跳N)、到N2距离3(下一跳P)、到N3距离8(下一跳N)。R收到邻居N发来的距离向量：(N1,2)、(N2,4)、(N3,5)、(N4,7)。按RIP算法更新后，R到N3的距离和下一跳为？", options:["距离6，下一跳N","距离8，下一跳N","距离5，下一跳N","距离6，下一跳P"], answer:0, explain:"RIP更新规则：收到邻居N的距离向量后，将各项距离+1并设下一跳为N，再与R原表比较。对N3：收到(N3,5)→(N3,6)via N，R原到N3路由的下一跳正是N(同一下一跳)，必须用新值替换，故更新为距离6、下一跳N。对比：N1收到(N1,2)→(N1,3)via N，原5via N，同一下一跳替换为3；N2收到(N2,4)→(N2,5)via N，原3via P(不同下一跳)，5>3不更新；N4为新网络直接添加为距离8via N。" },
  { type:"tf", sec:"sec-routing", q:"BGP协议使用UDP协议交换路由信息。", answer:1, explain:"错误。BGP使用TCP连接(端口179)交换路由信息，而非UDP，因为AS间需可靠传输大量路由信息。三种协议封装不同：RIP用UDP(端口520)，OSPF直接封装在IP之上(协议号89)，BGP用TCP(端口179)。" },
  { type:"choice", sec:"sec-other", q:"traceroute命令能够探测分组从源到目的所经路径，其工作原理是？", options:["利用ICMP回送请求/回答报文(ping机制)","利用TTL逐次递增和ICMP超时(Time Exceeded)报文","利用ARP广播请求解析沿途各跳MAC","利用TCP三次握手探测各跳"], answer:1, explain:"traceroute源端先发TTL=1的分组，第一跳路由器收到后TTL减为0，丢弃并返回ICMP超时(Time Exceeded)报文，源据此得到第一跳地址；再发TTL=2的分组得到第二跳，TTL逐次递增，直到到达目的主机。利用的是TTL递增+ICMP超时报文。ICMP回送请求/回答是ping的机制。" },
] }.questions });
