window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["cn03"] = Object.assign({
  meta: { title: "第三章 数据链路层", subtitle: "计算机网络 · 408 考研精讲" },
  sections: [
    { id:"sec-basic", num:"3.1", title:"数据链路层基本概念", kicker:"基础", lead:"数据链路层负责相邻节点之间的帧传输，提供封装成帧、透明传输和差错检测功能。",
      body: `
<h3 class="sub">一、链路与数据链路</h3>
<p><strong>链路(Link)</strong>：一条无源的点到点的物理线路段。<br/><strong>数据链路(Data Link)</strong>：链路+实现通信协议的硬件和软件。数据链路层在链路上增加协议控制，使链路能可靠传输数据。</p>
<h3 class="sub">二、数据链路层的功能</h3>
<ul class="fancy">
  <li><strong>封装成帧</strong>：给网络层数据加帧首部和帧尾部，标识帧的开始和结束。</li>
  <li><strong>透明传输</strong>：不管数据中出现什么比特组合，都能正确传输（不会误判为帧边界）。</li>
  <li><strong>差错检测</strong>：检测传输中的错误（CRC循环冗余校验）。</li>
</ul>
<h3 class="sub">三、封装成帧</h3>
<p>帧 = 帧首部 + 数据 + 帧尾部。帧定界用特殊比特模式标识帧的开始和结束（如HDLC用01111110）。</p>
<p><strong>透明传输</strong>的实现：</p>
<ul class="fancy">
  <li><strong>字符填充</strong>：数据中出现帧定界符时，插入转义字符。</li>
  <li><strong>比特填充</strong>：数据中连续出现5个1就插入1个0，防止与帧定界符01111110混淆。</li>
</ul>
<h3 class="sub">四、差错检测CRC</h3>
<p>发送方用<strong>生成多项式G(x)</strong>对数据进行<strong>模2除法</strong>，得到余数作为FCS附加在数据后。接收方用同一多项式检验，余数为0则无错。</p>
<div class="callout key">
  <span class="callout-title">CRC只能检错不能纠错</span>
  <p>CRC能检测出所有奇数个错、双比特错、长度≤r的突发错(r是G(x)的阶)。但CRC只能发现错误，不能定位和纠正错误——出错就丢弃帧。</p>
</div>
      `},
    { id:"sec-flow", num:"3.2", title:"流量控制与可靠传输", kicker:"核心机制", lead:"停止-等待、后退N帧、选择重传三种协议的原理和窗口大小计算。",
      body: `
<h3 class="sub">一、停止-等待协议(SW)</h3>
<p>发送方发一帧后必须等待确认(ACK)才能发下一帧。如果超时未收到ACK则重传。</p>
<ul class="fancy">
  <li>发送窗口=1，接收窗口=1。</li>
  <li>信道利用率低（大部分时间在等确认）。</li>
  <li>利用率U = t_f / (t_f + RTT + t_r)，t_f为发送时延。</li>
</ul>
<h3 class="sub">二、后退N帧协议(GBN)</h3>
<p>发送方可连续发送多个帧(发送窗口W>1)，但某帧出错时，<strong>从出错帧起全部重传</strong>（后退N帧）。</p>
<ul class="ffancy">
  <li>发送窗口 W &le; 2^n - 1（n为序号位数）。</li>
  <li>接收窗口=1（只按序接收）。</li>
  <li>缺点：一个错帧导致后续正确帧全部重传，效率低。</li>
</ul>
<h3 class="sub">三、选择重传协议(SR)</h3>
<p>只重传出错的帧，正确帧缓存不丢。<strong>发送窗口+接收窗口 &le; 2^n</strong>。</p>
<div class="callout key">
  <span class="callout-title">窗口大小公式（必记）</span>
  <p>SW：W=1<br/>GBN：W &le; 2^n - 1<br/>SR：W_s + W_r &le; 2^n<br/>n为帧序号位数。为什么GBN有-1？因为接收窗口=1，如果W=2^n，新旧序号会重叠导致无法区分新帧还是旧帧重传。</p>
</div>
      `},
    { id:"sec-mac", num:"3.3", title:"介质访问控制MAC", kicker:"重点", lead:"CSMA/CD和CSMA/CA是局域网和WiFi的核心协议，最小帧长计算是常考点。",
      body: `
<h3 class="sub">一、信道划分介质访问控制</h3>
<ul class="fancy">
  <li><strong>FDM频分复用</strong>：不同用户用不同频段，同时传输。</li>
  <li><strong>TDM时分复用</strong>：不同用户用不同时隙，轮流传输。</li>
  <li><strong>WDM波分复用</strong>：光纤中用不同波长，光的FDM。</li>
  <li><strong>CDMA码分复用</strong>：不同用户用不同码片，同时同频传输。</li>
</ul>
<h3 class="sub">二、CSMA/CD（以太网用）</h3>
<p><strong>载波监听多路访问/碰撞检测</strong>，用于有线以太网。工作原理：</p>
<ol class="fancy">
  <li><strong>先听后发</strong>：发送前先监听信道，空闲才发送。</li>
  <li><strong>边听边发</strong>：发送时继续监听，检测是否发生碰撞。</li>
  <li><strong>冲突停发</strong>：检测到碰撞立即停止发送，发送拥塞信号。</li>
  <li><strong>随机重发</strong>：等待随机时间后重新尝试（二进制指数退避）。</li>
</ol>
<div class="callout key">
  <span class="callout-title">最小帧长（必考计算）</span>
  <p>为了能在发送完一帧之前检测到碰撞，帧的发送时间必须<strong>≥ 2倍传播时延(争用期)</strong>：<br/>
  <strong>最小帧长 = 2 × 带宽 × 传播时延 = 2 × 带宽 × 距离 / 光速</strong><br/>
  以太网争用期51.2μs，10Mbps以太网最小帧长64B（10Mbps × 51.2μs = 512bit = 64B）。</p>
</div>
<h3 class="sub">三、CSMA/CA（WiFi用）</h3>
<p><strong>载波监听多路访问/碰撞避免</strong>，用于无线网络。</p>
<div class="callout warn">
  <span class="callout-title">为什么WiFi用CA不用CD？</span>
  <p>无线网络中：<strong>信号强度衰减快</strong>，无法可靠检测碰撞；且存在<strong>隐藏站问题</strong>（A和C都听不到对方，但都向B发送导致碰撞）。所以WiFi只能"避免"碰撞(CA)，不能"检测"碰撞(CD)。CA用RTS/CTS握手预约信道。</p>
</div>
      `},
    { id:"sec-lan", num:"3.4", title:"局域网与以太网", kicker:"以太网", lead:"以太网帧格式、MAC地址和交换机自学习是局域网的核心。",
      body: `
<h3 class="sub">一、以太网帧格式</h3>
<table class="cmp">
  <tr><th>字段</th><th>长度</th><th>说明</th></tr>
  <tr><td>前导码</td><td>7B</td><td>时钟同步</td></tr>
  <tr><td>帧起始定界符</td><td>1B</td><td>标识帧开始</td></tr>
  <tr><td>目的MAC地址</td><td>6B</td><td>接收方MAC</td></tr>
  <tr><td>源MAC地址</td><td>6B</td><td>发送方MAC</td></tr>
  <tr><td>类型</td><td>2B</td><td>上层协议类型(如0x0800=IP)</td></tr>
  <tr><td>数据</td><td>46~1500B</td><td>上层报文(MTU=1500B)</td></tr>
  <tr><td>FCS</td><td>4B</td><td>CRC校验</td></tr>
</table>
<div class="callout warn">
  <span class="callout-title">MTU和最小数据长度</span>
  <p>以太网MTU=1500B（数据字段最大）。数据字段最小46B——因为最小帧长64B减去首部14B和FCS 4B = 46B。不足46B需填充。</p>
</div>
<h3 class="sub">二、MAC地址</h3>
<p><strong>MAC地址</strong>48位(6字节)，前24位是OUI(厂商标识)，后24位是序列号。MAC地址是<strong>物理地址</strong>，固化在网卡中，理论上全球唯一。</p>
<h3 class="sub">三、交换机</h3>
<p><strong>交换机</strong>工作在链路层，通过<strong>自学习</strong>建立MAC地址表：</p>
<ol class="fancy">
  <li>收到帧时，记录源MAC和入接口到地址表。</li>
  <li>查目的MAC：如果在表中，只从对应接口转发（过滤）。</li>
  <li>如果不在表中，向所有其他接口泛洪（广播）。</li>
</ol>
<h3 class="sub">四、VLAN</h3>
<p><strong>虚拟局域网(VLAN)</strong>用VLAN标签(802.1Q)把一个物理局域网划分为多个逻辑广播域。VLAN标签4B加在帧的源MAC和类型之间。</p>
      `},
    { id:"sec-ppp", num:"3.5", title:"广域网与PPP协议", kicker:"扩展", lead:"PPP协议是广域网点对点链路的标准协议。",
      body: `
<h3 class="sub">一、PPP协议</h3>
<p><strong>PPP(Point-to-Point Protocol)</strong>是面向字节的数据链路层协议，用于点对点链路（如拨号上网、路由器间串行链路）。</p>
<p>PPP帧格式类似HDLC：标志(7E) + 地址(FF) + 控制(03) + 协议(2B) + 数据 + FCS(2~4B) + 标志(7E)。</p>
<p>PPP的三个组成部分：</p>
<ul class="fancy">
  <li><strong>LCP(链路控制协议)</strong>：建立、配置、测试数据链路。</li>
  <li><strong>NCP(网络控制协议)</strong>：配置网络层协议（如分配IP）。</li>
  <li><strong>封装方式</strong>：把网络层数据封装到PPP帧中。</li>
</ul>
<p>PPP<strong>不提供</strong>流量控制、差错控制（只检错不纠错，出错丢弃）、序号。PPP是<strong>面向字节</strong>的。</p>
      `},
  ],
  hotspots: [
    { title:"CSMA/CD最小帧长", desc:"最小帧长=2×带宽×传播时延", lvl:"h" },
    { title:"窗口大小公式", desc:"SW=1/GBN≤2^n-1/SR发送+接收≤2^n", lvl:"h" },
    { title:"以太网帧格式", desc:"MAC 6B×2+类型2B+数据46~1500+FCS4B", lvl:"h" },
    { title:"CSMA/CD vs CSMA/CA", desc:"有线检测碰撞/无线避免碰撞,隐藏站问题", lvl:"m" },
    { title:"交换机自学习", desc:"源MAC入表,目的MAC查表转发/泛洪", lvl:"m" },
    { title:"CRC差错检测", desc:"模2除法,只能检错不能纠错", lvl:"m" },
    { title:"VLAN", desc:"802.1Q标签划分广播域", lvl:"m" },
    { title:"PPP协议", desc:"LCP/NCP,面向字节,无流量控制", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-mac", q:"10Mbps以太网争用期51.2us，最小帧长为？", options:["32B","64B","128B","512B"], answer:1, explain:"最小帧长=带宽x争用期=10x10^6x51.2x10^-6=512bit=64B。" },
  { type:"choice", sec:"sec-flow", q:"GBN协议帧序号3位，发送窗口最大为？", options:["4","7","8","6"], answer:1, explain:"GBN发送窗口W<=2^n-1=2^3-1=7。" },
  { type:"tf", sec:"sec-mac", q:"WiFi用CSMA/CA而非CSMA/CD，因为无线无法可靠检测碰撞。", answer:0, explain:"正确。无线信号衰减快且有隐藏站问题，无法可靠检测碰撞，只能用CA避免碰撞。" },
  { type:"choice", sec:"sec-lan", q:"以太网帧数据字段最小长度为？", options:["46B","64B","1500B","48B"], answer:0, explain:"最小帧长64B-首部14B-FCS4B=46B。" },
  { type:"choice", sec:"sec-flow", q:"SR协议帧序号3位，发送窗口和接收窗口之和最大为？", options:["7","8","6","4"], answer:1, explain:"SR: W_s+W_r<=2^n=2^3=8。" },
  { type:"tf", sec:"sec-basic", q:"CRC只能检错不能纠错。", answer:0, explain:"正确。CRC只能检错，发现错误丢弃帧，不能定位纠正。" },
  { type:"choice", sec:"sec-basic", q:"CRC生成多项式G(x)=x^3+x^2+1（对应二进制1101），待发送数据为101001，则附加FCS后的发送比特序列为？", options:["101001001","101001100","101001011","101001110"], answer:1, explain:"G(x)阶r=3，数据后补3个0得101001000，对1101做模2除法：①1010⊕1101=0111，落下一位(0)→1110；②1110⊕1101=0011，落下一位(1)→0111；③最高位0不商，落下一位(0)→1110；④1110⊕1101=0011，落下一位(0)→0110；⑤最高位0不商，落下一位(0)→1100。取低3位余数=100，故FCS=100，发送序列=101001100。" },
  { type:"choice", sec:"sec-basic", q:"HDLC协议采用比特填充实现透明传输，发送端在数据中检测到哪种情况时插入一个\"0\"？", options:["连续出现4个1","连续出现5个1","连续出现6个1","出现01111110"], answer:1, explain:"HDLC帧定界符为01111110（含连续6个1）。为防止数据中误出现定界符，发送端每检测到连续5个\"1\"就插入1个\"0\"（比特填充），接收端每检测到连续5个\"1\"后的\"0\"即删除。选B。" },
  { type:"choice", sec:"sec-flow", q:"停止等待协议中，发送一帧的发送时延t_f=1ms，往返时延RTT=20ms，确认帧发送时延t_r可忽略，信道利用率为？", options:["1/20","1/21","1/22","1/11"], answer:1, explain:"停止等待协议信道利用率U=t_f/(t_f+RTT+t_r)=1/(1+20+0)=1/21≈4.76%。选B。可见停等协议在长时延链路上利用率极低。" },
  { type:"tf", sec:"sec-flow", q:"GBN协议中发送窗口=4、序号3位，某帧出错时接收方会丢弃出错帧及其后到达的所有正确帧。", answer:0, explain:"正确。GBN接收窗口=1，只按序接收；一旦某帧出错，其后到达的帧即使正确也被丢弃，发送方超时后从出错帧起全部重传（后退N帧）。注意W=4≤2^3-1=7，窗口合法。" },
  { type:"choice", sec:"sec-mac", q:"以太网二进制指数退避算法中，一个帧已连续碰撞2次，准备第2次重传时随机数r的取值范围是？", options:["[0,1]","[0,3]","[0,7]","[0,15]"], answer:1, explain:"r从{0,1,…,2^k-1}随机选取，k=Min(重传次数,10)。第2次重传对应重传次数k=2，故r∈[0,2^2-1]=[0,3]，等待r个争用期。第1次重传r∈[0,1]，第3次r∈[0,7]，k超过10后固定为10。选B。" },
  { type:"choice", sec:"sec-lan", q:"交换机地址表初始为空，主机A(端口1)先向主机B(端口2)发一帧，B收到后向A回复一帧。两次收发后交换机地址表中共记录几条MAC-端口映射？", options:["仅A，1条","仅B，1条","A和B，共2条","0条"], answer:2, explain:"①A→B：交换机记录源MAC(A)在端口1，目的MAC(B)不在表中，向其他所有端口泛洪；②B→A：记录源MAC(B)在端口2，目的MAC(A)已在表(端口1)，仅从端口1转发。最终表中有A→1、B→2共2条。选C。" },
  { type:"tf", sec:"sec-lan", q:"IEEE 802.1Q的VLAN标签(4B)插入在以太网帧的目的MAC地址和源MAC地址之间。", answer:1, explain:"错误。802.1Q标签(4B)插入在源MAC地址和类型字段之间，而非目的MAC与源MAC之间。标签含2B的TPID(0x8100)和2B标签控制信息(其中12位为VLAN ID)。" },
  { type:"choice", sec:"sec-ppp", q:"以下哪项不属于PPP协议的组成部分？", options:["LCP链路控制协议","NCP网络控制协议","网络层数据的封装方式","MAC介质访问控制协议"], answer:3, explain:"PPP三个组成部分：①LCP建立、配置、测试数据链路；②NCP配置网络层协议(如分配IP)；③将网络层数据封装到PPP帧。PPP用于点对点链路，无需竞争信道的MAC介质访问控制协议。选D。" },
  { type:"tf", sec:"sec-ppp", q:"PPP协议只检错不纠错(出错丢弃帧)，且不提供流量控制和帧序号机制。", answer:0, explain:"正确。PPP不提供流量控制、差错控制(只检错，出错丢弃)和序号机制，通常用于可靠度较高的点对点链路，可靠传输交给上层(如TCP)。PPP是面向字节的协议。" },
] }.questions });
