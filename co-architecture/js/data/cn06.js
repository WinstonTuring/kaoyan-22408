window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["cn06"] = Object.assign({
  meta: { title: "第六章 应用层", subtitle: "计算机网络 · 408 考研精讲" },
  sections: [
    { id:"sec-app-basic", num:"6.1", title:"应用层基本概念", kicker:"基础", lead:"应用层为用户提供网络服务，是网络协议栈的最高层。",
      body: `
<h3 class="sub">一、应用层功能</h3>
<p>应用层为用户提供各种网络应用服务，是<strong>用户与网络的接口</strong>。常见应用包括：WWW(HTTP)、电子邮件(SMTP/POP3/IMAP)、文件传输(FTP)、域名系统(DNS)等。</p>
<h3 class="sub">二、网络应用模型</h3>
<table class="cmp">
  <tr><th>模型</th><th>特点</th><th>典型应用</th></tr>
  <tr><td>客户/服务器(C/S)</td><td>服务器固定地址、始终在线；客户主动请求</td><td>HTTP、FTP、SMTP</td></tr>
  <tr><td>P2P(对等)</td><td>每个节点既是客户又是服务器，可扩展性好</td><td>BitTorrent、Skype</td></tr>
</table>
      `},
    { id:"sec-dns", num:"6.2", title:"域名系统DNS", kicker:"核心", lead:"DNS把域名解析为IP地址，是互联网的基础服务。",
      body: `
<h3 class="sub">一、DNS的功能</h3>
<p><strong>DNS(Domain Name System)</strong>把人类易记的域名(如www.example.com)解析为机器使用的IP地址(如93.184.216.34)。</p>
<p>DNS使用<strong>UDP</strong>，端口<strong>53</strong>。</p>
<h3 class="sub">二、DNS层次结构</h3>
<ul class="fancy">
  <li><strong>根域名服务器</strong>：最高层，知道所有顶级域名服务器的地址。全球13组。</li>
  <li><strong>顶级域名服务器(TLD)</strong>：管理.com、.org、.cn等顶级域名。</li>
  <li><strong>权威域名服务器</strong>：管理具体组织(如example.com)的域名。</li>
  <li><strong>本地域名服务器</strong>：ISP提供的，代理用户查询。</li>
</ul>
<h3 class="sub">三、DNS查询过程</h3>
<p>用户查询www.example.com的过程：</p>
<ol class="fancy">
  <li>主机先查<strong>本地DNS缓存</strong>，有则直接返回。</li>
  <li>向<strong>本地域名服务器</strong>发查询请求。</li>
  <li>本地域名服务器查缓存，没有则向<strong>根域名服务器</strong>查询。</li>
  <li>根服务器返回<strong>.com顶级域名服务器</strong>的地址。</li>
  <li>本地服务器向顶级服务器查询，返回<strong>example.com权威服务器</strong>地址。</li>
  <li>本地服务器向权威服务器查询，返回www.example.com的IP。</li>
  <li>本地服务器把结果返回给主机并缓存。</li>
</ol>
<div class="callout key">
  <span class="callout-title">递归查询 vs 迭代查询</span>
  <p><strong>主机→本地域名服务器</strong>：递归查询（本地服务器替你查到底）。<br/><strong>本地域名服务器→根/顶级/权威</strong>：迭代查询（本地服务器依次向各级查询）。<br/>递归是"你帮我查"，迭代是"告诉我下一步找谁"。</p>
</div>
      `},
    { id:"sec-http", num:"6.3", title:"HTTP协议", kicker:"核心", lead:"HTTP是万维网的核心协议，基于TCP的请求-响应模型。",
      body: `
<h3 class="sub">一、HTTP概述</h3>
<p><strong>HTTP(HyperText Transfer Protocol)</strong>是万维网的应用层协议，使用<strong>TCP</strong>端口<strong>80</strong>。HTTP是<strong>无状态</strong>协议（服务器不记录客户端状态），用Cookie维持状态。</p>
<h3 class="sub">二、HTTP请求与响应</h3>
<p><strong>请求报文</strong>：请求行(GET /index.html HTTP/1.1) + 首部 + 空行 + 数据。</p>
<p><strong>响应报文</strong>：状态行(HTTP/1.1 200 OK) + 首部 + 空行 + 数据。</p>
<p>常见状态码：</p>
<ul class="fancy">
  <li><strong>200 OK</strong>：成功。</li>
  <li><strong>301 Moved</strong>：永久重定向。</li>
  <li><strong>302 Found</strong>：临时重定向。</li>
  <li><strong>404 Not Found</strong>：资源不存在。</li>
  <li><strong>500 Internal Error</strong>：服务器内部错误。</li>
</ul>
<h3 class="sub">三、HTTP vs HTTPS</h3>
<table class="cmp">
  <tr><th>比较项</th><th>HTTP</th><th>HTTPS</th></tr>
  <tr><td>端口</td><td>80</td><td>443</td></tr>
  <tr><td>加密</td><td>无</td><td>SSL/TLS加密</td></tr>
  <tr><td>证书</td><td>不需要</td><td>需要CA证书</td></tr>
  <tr><td>安全性</td><td>明文传输</td><td>加密传输</td></tr>
</table>
<h3 class="sub">四、HTTP/1.0 vs HTTP/1.1 vs HTTP/2</h3>
<ul class="fancy">
  <li><strong>HTTP/1.0</strong>：每次请求建立新TCP连接（短连接）。</li>
  <li><strong>HTTP/1.1</strong>：默认持久连接(keep-alive)，可流水线。</li>
  <li><strong>HTTP/2</strong>：多路复用、二进制分帧、头部压缩。</li>
</ul>
      `},
    { id:"sec-email", num:"6.4", title:"电子邮件协议", kicker:"核心", lead:"SMTP发送、POP3/IMAP接收，电子邮件系统使用多种协议协作。",
      body: `
<h3 class="sub">一、电子邮件系统组成</h3>
<p>三个部分：用户代理(Outlook等)、邮件服务器、协议(SMTP/POP3/IMAP)。</p>
<h3 class="sub">二、SMTP协议</h3>
<p><strong>SMTP(Simple Mail Transfer Protocol)</strong>用于<strong>发送</strong>邮件，使用<strong>TCP</strong>端口<strong>25</strong>。</p>
<p>发送过程：发送方UA→发送方邮件服务器→接收方邮件服务器→接收方UA。</p>
<div class="callout warn">
  <span class="callout-title">SMTP只用TCP不用UDP</span>
  <p>SMTP需要可靠传输邮件，使用TCP。SMTP是"推"协议——发送方主动把邮件推给接收方服务器。</p>
</div>
<h3 class="sub">三、POP3和IMAP</h3>
<p><strong>POP3(Post Office Protocol v3)</strong>用于<strong>接收</strong>邮件，TCP端口110。POP3是"拉"协议——用户从服务器拉取邮件。POP3下载后默认从服务器删除。</p>
<p><strong>IMAP(Internet Mail Access Protocol)</strong>也是接收协议，但比POP3更强大：可以在服务器上管理邮件（文件夹、搜索），不下载到本地也能查看。</p>
<div class="callout key">
  <span class="callout-title">SMTP推 vs POP3/IMAP拉</span>
  <p>SMTP：发送方主动推送邮件到服务器(推)。<br/>POP3/IMAP：接收方主动从服务器拉取邮件(拉)。<br/>发送用SMTP(推)，接收用POP3/IMAP(拉)。</p>
</div>
      `},
    { id:"sec-ftp", num:"6.5", title:"FTP及其他应用", kicker:"扩展", lead:"FTP文件传输协议和其他常见网络应用。",
      body: `
<h3 class="sub">一、FTP协议</h3>
<p><strong>FTP(File Transfer Protocol)</strong>使用<strong>两个TCP连接</strong>：</p>
<ul class="fancy">
  <li><strong>控制连接(端口21)</strong>：传输命令(用户名、密码、操作命令)，贯穿整个会话。</li>
  <li><strong>数据连接(端口20)</strong>：传输文件数据，每次传输文件时建立。</li>
</ul>
<p>FTP两种模式：<strong>主动模式</strong>(服务器主动连接客户端)和<strong>被动模式</strong>(客户端主动连接服务器)。</p>
<h3 class="sub">二、其他应用</h3>
<ul class="fancy">
  <li><strong>Telnet(端口23)</strong>：远程终端登录，明文传输不安全。</li>
  <li><strong>SSH(端口22)</strong>：安全远程登录，加密传输。</li>
  <li><strong>DHCP(端口67/68)</strong>：动态分配IP地址。</li>
  <li><strong>NTP</strong>：网络时间同步。</li>
</ul>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① DNS层次结构+递归/迭代查询；② HTTP无状态+Cookie+状态码+HTTPS；③ SMTP推/POP3拉；④ FTP双连接(控制21+数据20)；⑤ C/S vs P2P；⑥ 各协议端口号(HTTP80/HTTPS443/DNS53/SMTP25/POP3110/FTP21/22/Telnet23)。</p>
</div>
      `},
  ],
  hotspots: [
    { title:"DNS查询过程", desc:"递归(主机→本地)+迭代(本地→各级),UDP端口53", lvl:"h" },
    { title:"HTTP协议", desc:"无状态/TCP端口80/状态码/HTTPS", lvl:"h" },
    { title:"SMTP vs POP3/IMAP", desc:"SMTP推(发送)/POP3拉(接收),端口25/110", lvl:"h" },
    { title:"FTP双连接", desc:"控制连接(21)+数据连接(20)", lvl:"m" },
    { title:"C/S vs P2P", desc:"服务器集中式vs对等分布式", lvl:"m" },
    { title:"各协议端口号", desc:"HTTP80/HTTPS443/DNS53/SMTP25/FTP21", lvl:"m" },
    { title:"HTTP版本", desc:"1.0短连接/1.1持久连接/2多路复用", lvl:"m" },
    { title:"DHCP", desc:"动态分配IP,端口67/68", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-app-basic", q:"关于客户/服务器(C/S)模型和对等(P2P)模型，下列说法正确的是？",
    options:["C/S模型中，服务器和客户端角色可以随时互换","P2P模型中，每个节点既是客户又是服务器，可扩展性好","P2P模型中必须有始终在线的固定服务器","C/S模型的可扩展性优于P2P模型"],
    answer:1, explain:"P2P模型中每个节点既是客户又是服务器，可扩展性好（B对）。C/S模型中服务器与客户端角色固定、不可互换（A错）；C/S模型才需要服务器固定地址、始终在线（C错）；P2P的可扩展性优于C/S（D错）。" },

  { type:"tf", sec:"sec-app-basic", q:"在客户/服务器(C/S)模型中，服务器通常具有固定IP地址且始终在线，客户端IP可变并主动向服务器发起请求。",
    answer:0, explain:"C/S模型的核心特征：服务器固定地址、始终在线，客户主动请求（题干正确，answer:0）。这正是C/S与P2P的根本区别——P2P中节点角色可互换、无固定服务器。" },

  { type:"choice", sec:"sec-dns", q:"DNS采用层次化域名结构，下列说法错误的是？",
    options:["根域名服务器全球共13组，知道所有顶级域名服务器的地址","顶级域名服务器(TLD)负责管理.com、.org、.cn等顶级域名","权威域名服务器管理具体组织(如example.com)的域名","本地域名服务器就是权威域名服务器的一种"],
    answer:3, explain:"本地域名服务器由ISP提供，代理用户查询，与权威域名服务器属于不同层次（D错，符合题意）。A、B、C均正确：根服务器全球13组、TLD管理顶级域名、权威服务器管理具体组织域名。" },

  { type:"choice", sec:"sec-dns", q:"用户主机查询域名www.example.com时，关于递归查询和迭代查询，下列说法正确的是？",
    options:["主机到本地域名服务器之间通常采用迭代查询","本地域名服务器到根/顶级/权威服务器之间通常采用递归查询","主机到本地域名服务器之间通常采用递归查询","整个查询过程各环节都采用同一种查询方式"],
    answer:2, explain:"DNS查询中，主机→本地域名服务器通常为递归查询（本地服务器替你查到底）；本地域名服务器→根/顶级/权威为迭代查询（本地服务器依次向各级查询，每级告诉它下一步找谁）。故C对，A、B、D错。递归是\"你帮我查\"，迭代是\"告诉我下一步找谁\"。" },

  { type:"choice", sec:"sec-dns", q:"某主机首次查询域名www.abc.com，本地域名服务器中无任何相关缓存。若主机到本地域名服务器采用递归查询，本地域名服务器到根、顶级(.com)、权威(abc.com)服务器均采用迭代查询，则从主机发出查询到最终获得IP地址，整个过程中DNS报文(查询请求+响应)的总数为？",
    options:["4个","6个","8个","10个"],
    answer:2, explain:"计算过程：①主机→本地域名服务器：1个查询请求(递归)；②本地→根服务器1查询、根→本地1响应(迭代)；③本地→.com顶级服务器1查询、返回1响应；④本地→abc.com权威服务器1查询、返回1响应；⑤本地→主机返回1个最终响应。逐段统计：主机↔本地2个、本地↔根2个、本地↔顶级2个、本地↔权威2个，共2+2+2+2=8个DNS报文。故选C。若问主机自身发出/收到的报文数则为2(1查1答)。" },

  { type:"tf", sec:"sec-dns", q:"DNS协议传输层使用UDP，端口号为53，因为DNS查询报文通常较小且要求快速响应，不必建立连接。",
    answer:0, explain:"DNS使用UDP、端口53（题干正确，answer:0）。DNS查询/响应通常较小且要求低时延，UDP无连接、开销小、响应快，故DNS默认用UDP；但进行区域传送(数据量大)时会改用TCP，这是常考易混点。" },

  { type:"choice", sec:"sec-http", q:"关于HTTP协议，下列说法错误的是？",
    options:["HTTP是无状态协议，服务器不记录客户端的状态","HTTP使用Cookie来跟踪用户、维持状态","HTTP基于TCP，默认端口为80","HTTP是无状态协议，因此无法实现购物车等需要状态的功能"],
    answer:3, explain:"HTTP本身无状态（A对），但可通过Cookie机制维持状态、实现购物车等（B对，D错，符合题意）。HTTP基于TCP、端口80（C对）。无状态不等于不能维持状态，Cookie正是补充手段。" },

  { type:"choice", sec:"sec-http", q:"当用户请求的网页已被永久迁移到新地址时，服务器应返回的状态码是？",
    options:["200 OK","301 Moved Permanently","302 Found","404 Not Found"],
    answer:1, explain:"301 Moved Permanently表示永久重定向，资源已永久迁移到新地址（B对）。200 OK表示成功；302 Found表示临时重定向；404 Not Found表示资源不存在。注意区分301(永久)与302(临时)。" },

  { type:"tf", sec:"sec-http", q:"HTTPS在HTTP基础上加入SSL/TLS加密层，使用端口443，需要CA证书，能保证传输数据的机密性。",
    answer:0, explain:"HTTPS=HTTP+SSL/TLS，端口443(HTTP为80)，需CA证书，加密传输可保证机密性（题干正确，answer:0）。这是HTTP与HTTPS的主要区别：HTTP明文传输、端口80、无需证书。" },

  { type:"choice", sec:"sec-http", q:"关于HTTP各版本，下列说法正确的是？",
    options:["HTTP/1.0默认使用持久连接(keep-alive)","HTTP/1.1默认每次请求都建立新的TCP连接","HTTP/2支持多路复用、二进制分帧和头部压缩","HTTP/2采用纯文本格式传输报文"],
    answer:2, explain:"HTTP/2支持多路复用、二进制分帧、头部压缩（C对）。HTTP/1.0每次请求建立新TCP连接(短连接，A错)；HTTP/1.1默认持久连接keep-alive、可流水线(B错)；HTTP/2采用二进制分帧而非纯文本(D错)。" },

  { type:"choice", sec:"sec-email", q:"关于电子邮件系统的协议，下列说法正确的是？",
    options:["SMTP用于接收邮件，使用UDP端口110","POP3用于发送邮件，使用TCP端口25","SMTP是\"推\"协议，发送方主动把邮件推给接收方邮件服务器","POP3下载邮件后在服务器上保留副本"],
    answer:2, explain:"SMTP用于发送邮件、TCP端口25，是\"推\"协议，发送方主动推送（C对）。POP3用于接收邮件、TCP端口110，是\"拉\"协议（A、B错）。POP3下载后默认从服务器删除，不保留副本（D错，若需在服务器管理邮件应使用IMAP）。" },

  { type:"tf", sec:"sec-email", q:"电子邮件系统中，发送方用户代理(UA)到发送方邮件服务器、再到接收方邮件服务器均使用SMTP协议推送邮件，而接收方用户代理从服务器获取邮件则使用POP3或IMAP协议拉取。",
    answer:0, explain:"邮件发送路径(UA→发送方服务器→接收方服务器)全程用SMTP推送；接收方UA从服务器取邮件用POP3/IMAP拉取（题干正确，answer:0）。原因：SMTP是\"推\"，POP3/IMAP是\"拉\"，且邮件服务器不能主动推给用户UA(用户可能不在线)。" },

  { type:"tf", sec:"sec-email", q:"IMAP协议与POP3一样用于接收邮件，但IMAP允许用户在邮件服务器上直接管理邮件(如分文件夹、搜索)，不必把邮件下载到本地即可查看。",
    answer:0, explain:"IMAP是接收协议，比POP3更强大：可在服务器上管理邮件(文件夹、搜索)，不下载到本地也能查看（题干正确，answer:0）。POP3则需下载到本地、下载后默认从服务器删除。" },

  { type:"choice", sec:"sec-ftp", q:"FTP协议在工作时使用的TCP连接及其端口，下列说法正确的是？",
    options:["只使用一个TCP连接，端口21","使用控制连接(端口21)和数据连接(端口20)两个TCP连接","控制连接和数据连接都使用端口20","控制连接在每次文件传输时建立、传输完即释放"],
    answer:1, explain:"FTP使用两个TCP连接：控制连接(端口21)传输命令，贯穿整个会话；数据连接(端口20)传输文件数据，每次传输时建立（B对）。A错，FTP有两个连接；C错，控制连接是21；D错，控制连接贯穿整个会话，数据连接才是每次传输建立。" },

  { type:"choice", sec:"sec-ftp", q:"关于DHCP、Telnet、SSH等应用协议，下列说法错误的是？",
    options:["DHCP动态分配IP地址，使用端口67/68","Telnet使用端口23，明文传输，不安全","SSH使用端口22，加密传输，比Telnet安全","SSH和Telnet使用相同的端口号，区别仅在于是否加密"],
    answer:3, explain:"SSH端口22、Telnet端口23，端口号不同（D错，符合题意）。A、B、C均正确：DHCP动态分配IP、端口67/68；Telnet端口23明文不安全；SSH端口22加密安全。" },
] }.questions });
