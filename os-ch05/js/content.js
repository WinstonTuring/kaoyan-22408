/* =========================================================
   第五章 文件管理 · 知识讲解内容数据（完善版）
   ========================================================= */

const CHAPTER_DATA = {
  meta: { title: "第五章 文件管理", subtitle: "操作系统 · 408 考研精讲" },

  sections: [
    {
      id: "sec-file-basic",
      num: "5.1",
      title: "文件系统基本概念",
      kicker: "基础概念",
      lead: "文件是信息的管理单位，文件系统负责文件的创建、删除、读写和检索。",
      body: `
<h3 class="sub">一、文件的概念</h3>
<p><strong>文件</strong>是具有文件名的一组相关元素的集合，是文件系统管理的最大单位。</p>
<p>文件的属性：类型、大小、创建时间、修改时间、创建者、保护信息（读写执行权限）。</p>
<h3 class="sub">二、文件分类</h3>
<ul class="fancy">
  <li><strong>普通文件</strong>：用户的数据和程序。</li>
  <li><strong>目录文件</strong>：记录文件目录信息的文件。</li>
  <li><strong>特殊文件</strong>：把I/O设备抽象为文件（如/dev/printer）。</li>
</ul>
<h3 class="sub">三、文件逻辑结构</h3>
<ul class="fancy">
  <li><strong>有结构文件（记录式文件）</strong>：由若干记录组成。分顺序文件、索引文件、索引顺序文件。</li>
  <li><strong>无结构文件（流式文件）</strong>：连续的字符流，如文本文件。</li>
</ul>
<p>顺序文件查找效率低但简单；索引文件查找快但有索引开销；索引顺序文件折中。</p>
<h3 class="sub">四、文件系统功能</h3>
<p>文件创建/删除、读写、检索、共享、保护。</p>
      `,
    },
    {
      id: "sec-directory",
      num: "5.2",
      title: "文件目录",
      kicker: "目录管理",
      lead: "文件目录实现了按名存取。FCB和inode是目录管理的核心数据结构。",
      body: `
<h3 class="sub">一、文件控制块FCB</h3>
<p><strong>FCB（File Control Block）</strong>：文件的管理信息，包含文件名、物理位置、属性、创建时间等。FCB实现了<strong>按名存取</strong>——用户给出文件名，系统通过目录找到FCB，再找到物理位置。</p>
<h3 class="sub">二、索引节点inode</h3>
<p>FCB放在目录项中，如果文件很多目录项很大，查找慢。<strong>inode</strong>把文件名和文件描述信息分离——目录项只存<strong>文件名+inode号</strong>，详细描述信息放在inode中。</p>
<div class="callout key">
  <span class="callout-title">为什么用inode？</span>
  <p>分离后目录项变小，一个磁盘块能存更多目录项，减少访盘次数。例如目录块4KB，FCB 64B存64个，inode号+文件名 16B可存256个——<strong>查找效率提高4倍</strong>。</p>
</div>
<h3 class="sub">三、目录结构</h3>
<table class="cmp">
  <tr><th>结构</th><th>特点</th><th>优缺点</th></tr>
  <tr><td>单级目录</td><td>所有文件在同一目录</td><td>简单但文件不能重名</td></tr>
  <tr><td>两级目录</td><td>主目录+用户目录</td><td>解决重名但不方便</td></tr>
  <tr><td>树形目录</td><td>多级层次结构</td><td>方便管理，路径分绝对/相对</td></tr>
  <tr><td>无环图目录</td><td>树形+共享链接</td><td>支持文件共享但复杂</td></tr>
</table>
<h3 class="sub">四、绝对路径与相对路径</h3>
<p><strong>绝对路径</strong>：从根目录开始的完整路径。<strong>相对路径</strong>：从当前目录开始的路径。</p>
      `,
    },
    {
      id: "sec-file-struct",
      num: "5.3",
      title: "文件的逻辑结构与物理结构",
      kicker: "存储结构",
      lead: "物理结构决定文件在磁盘上的存储方式，直接影响访问速度和空间利用率。",
      body: `
<h3 class="sub">一、三种物理结构</h3>
<h4 class="sub">1. 连续分配</h4>
<p>文件占据磁盘上连续的块。FCB中记录<strong>起始块号+长度</strong>。</p>
<ul class="fancy">
  <li>优点：随机访问快（直接算出第i块位置），顺序访问也快。</li>
  <li>缺点：<strong>外部碎片</strong>大（文件删除后留下不连续的空闲块），文件难以增长。</li>
</ul>
<h4 class="sub">2. 链接分配</h4>
<p>文件的各块用指针链接。分两种：</p>
<ul class="fancy">
  <li><strong>隐式链接</strong>：每个磁盘块的末尾存下一块的指针。FCB存首块号和末块号。<strong>缺点：随机访问慢</strong>（要从头遍历），指针占空间。</li>
  <li><strong>显式链接</strong>：把所有块的链接指针集中存放在<strong>FAT（文件分配表）</strong>中，FAT常驻内存。随机访问快（在内存中跟指针链），但FAT占内存。</li>
</ul>
<h4 class="sub">3. 索引分配</h4>
<p>为每个文件建立<strong>索引表</strong>，记录所有盘块号。索引表存放在专用索引块中。</p>
<ul class="fancy">
  <li><strong>单级索引</strong>：一个索引块存放所有盘块号。若盘块4B、索引块4KB，则可存1024个块号，支持最大4MB文件。</li>
  <li><strong>多级索引</strong>：索引块指向下一级索引块。</li>
  <li><strong>混合索引（Unix inode）</strong>：12个直接块指针+1个一级间接+1个二级间接+1个三级间接。兼顾小文件速度和大文件容量。</li>
</ul>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">盘块4KB，盘块号4B。Unix混合索引：12直接+1一级间接+1二级间接+1三级间接。求最大文件大小。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">一个索引块4KB/4B=1024个块号。<br/>直接：12×4KB=48KB<br/>一级间接：1024×4KB=4MB<br/>二级间接：1024×1024×4KB=4GB<br/>三级间接：1024³×4KB=4TB<br/>总计≈48KB+4MB+4GB+4TB≈4TB</div></div>
  <div class="answer">最大文件约4TB。</div>
</div>
<h3 class="sub">二、三种物理结构对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>连续</th><th>链接</th><th>索引</th></tr>
  <tr><td>随机访问</td><td>快</td><td>慢（隐式）/快（显式）</td><td>快</td></tr>
  <tr><td>碎片</td><td>外部碎片</td><td>无外部碎片</td><td>无外部碎片（索引块开销）</td></tr>
  <tr><td>文件增长</td><td>困难</td><td>容易</td><td>容易</td></tr>
  <tr><td>额外开销</td><td>无</td><td>指针空间</td><td>索引表空间</td></tr>
</table>
      `,
    },
    {
      id: "sec-space-mgmt",
      num: "5.4",
      title: "文件存储空间管理",
      kicker: "重点计算",
      lead: "位示图法是408常考的计算题，掌握行列号与盘块号的换算是关键。",
      body: `
<h3 class="sub">一、空闲表法</h3>
<p>记录每个连续空闲区的起始块号和长度。适合连续分配。</p>
<h3 class="sub">二、空闲链表法</h3>
<p>空闲盘块链/空闲区链。每个空闲块指向下一个空闲块。</p>
<h3 class="sub">三、位示图法（重点计算）</h3>
<p>用每一位表示一个盘块是否空闲：0=空闲，1=已分配。位示图本身占磁盘空间但很小。</p>
<div class="callout key">
  <span class="callout-title">位示图行列号与盘块号的换算公式（必记）</span>
  <p>设位示图从0开始编号，第i行第j列对应的盘块号：<br/>
  <strong>b = i × 字长 + j</strong>（若按字为单位）<br/>
  或 <strong>b = i × 每行位数 + j</strong><br/>
  反之，盘块号b对应的行号：<strong>i = b ÷ 每行位数</strong>，列号：<strong>j = b mod 每行位数</strong></p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">磁盘有4096个盘块，位示图每字32位。盘块号从0开始。求盘块号100对应的位示图位置，及位示图占多少字。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">行号 = 100 ÷ 32 = 3（第3行），列号 = 100 mod 32 = 4（第4位）。<br/>位示图字数 = 4096 ÷ 32 = 128个字 = 128 × 4B = 512B。</div></div>
  <div class="answer">盘块号100在位示图第3行第4位。位示图占128字(512B)。</div>
</div>
<h3 class="sub">四、成组链接法（Unix）</h3>
<p>空闲盘块分组，每组第一个块记录本组所有空闲块号和下一组起始块号。适用于大型文件系统。</p>
      `,
    },
    {
      id: "sec-share-protect",
      num: "5.5",
      title: "文件共享与文件保护",
      kicker: "安全",
      lead: "硬链接和软链接是408常考辨析点，文件保护涉及访问控制。",
      body: `
<h3 class="sub">一、文件共享</h3>
<h4 class="sub">1. 硬链接（基于索引节点共享）</h4>
<p>多个目录项指向<strong>同一个inode</strong>，inode中有<strong>链接计数</strong>记录有多少目录项指向它。删除一个目录项只是计数减1，只有计数归零才真正删除文件。</p>
<h4 class="sub">2. 软链接（符号链接）</h4>
<p>创建一个新文件（链接文件），内容是<strong>原文件的路径名</strong>。访问链接文件时，OS读取路径名再找到原文件。</p>
<table class="cmp">
  <tr><th>比较项</th><th>硬链接</th><th>软链接</th></tr>
  <tr><td>实现</td><td>多个目录项指向同一inode</td><td>新建文件存原文件路径</td></tr>
  <tr><td>原文件删除</td><td>不受影响（计数减1）</td><td>失效（找不到原文件）</td></tr>
  <tr><td>跨文件系统</td><td>不能（inode是局部的）</td><td>能（路径可以跨文件系统）</td></tr>
  <tr><td>额外开销</td><td>小（共享inode）</td><td>大（需读路径再访问）</td></tr>
</table>
<div class="callout warn">
  <span class="callout-title">硬链接 vs 软链接（高频考点）</span>
  <p>硬链接删原文件不受影响（共享inode），软链接删原文件就失效。硬链接不能跨文件系统，软链接可以。</p>
</div>
<h3 class="sub">二、文件保护</h3>
<ul class="fancy">
  <li><strong>访问类型</strong>：读(R)、写(W)、执行(X)、删除(D)、创建(C)。</li>
  <li><strong>访问控制矩阵ACL</strong>：每个文件记录哪些用户有什么权限。</li>
  <li><strong>口令/密码</strong>：简单的保护方式。</li>
</ul>
<div class="callout exam">
  <span class="callout-title">本章考点总结</span>
  <p>① inode为什么分离文件名和描述信息（目录项变小）；② 三种物理结构对比+索引计算；③ 位示图行列号换算；④ 硬链接vs软链接；⑤ 混合索引最大文件大小计算。</p>
</div>
      `,
    },
  ],

  hotspots: [
    { title: "位示图计算", desc: "行列号与盘块号换算公式", lvl: "h" },
    { title: "硬链接vs软链接", desc: "共享inode vs 存路径，删原文件影响", lvl: "h" },
    { title: "混合索引文件大小", desc: "直接+一级+二级+三级间接计算", lvl: "h" },
    { title: "三种物理结构对比", desc: "连续/链接/索引的随机访问/碎片/增长", lvl: "m" },
    { title: "inode优势", desc: "目录项变小，查找效率提高", lvl: "m" },
    { title: "FAT显式链接", desc: "指针集中存FAT常驻内存", lvl: "m" },
    { title: "树形目录", desc: "绝对路径vs相对路径", lvl: "l" },
    { title: "文件保护ACL", desc: "访问控制矩阵", lvl: "l" },
    { title: "成组链接法", desc: "Unix空闲盘块管理", lvl: "l" },
    { title: "文件逻辑结构", desc: "顺序/索引/索引顺序文件", lvl: "l" },
  ],
  mindmap: "",
};
