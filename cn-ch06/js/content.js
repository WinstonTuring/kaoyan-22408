const CHAPTER_DATA = {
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
};
