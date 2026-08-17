window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["os05"] = Object.assign({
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
}, { quiz: {
  questions: [
    /* ---- 5.1 文件系统基本概念 ---- */
    {
      type: "choice", sec: "sec-file-basic",
      q: "文件系统操作的最大单位是？",
      options: ["数据项", "记录", "文件", "磁盘块"],
      answer: 2,
      explain: "文件系统操作的层次：数据项 → 记录 → 文件。文件是文件系统操作的最大单位，也是按名存取的基本对象。"
    },
    {
      type: "choice", sec: "sec-file-basic",
      q: "下列不属于文件属性的是？",
      options: ["文件名", "文件类型", "磁盘转速", "保护信息"],
      answer: 2,
      explain: "文件属性包括文件名、类型、大小、位置、保护信息、时间信息等。磁盘转速是硬件设备参数，不属于文件属性。"
    },
    {
      type: "tf", sec: "sec-file-basic",
      q: "特殊文件（设备文件）用于访问 I/O 设备，访问它即相当于访问对应设备。",
      answer: 0,
      explain: "正确。特殊文件（字符设备文件、块设备文件）是设备在文件系统中的抽象，对特殊文件的读写操作会被系统转发给对应设备驱动，体现一切皆文件的思想。"
    },

    /* ---- 5.2 文件目录 ---- */
    {
      type: "choice", sec: "sec-directory",
      q: "引入索引节点 inode 的主要目的是？",
      options: [
        "扩大文件的最大长度",
        "把文件名与文件描述信息分离，缩小目录项，提高目录检索效率",
        "加快磁盘读写速度",
        "实现文件加密"
      ],
      answer: 1,
      explain: "传统 FCB 含全部描述信息导致目录项很大；inode 把文件名之外的描述信息单独存放，目录项只含文件名+inode 号，目录检索（按名查找）时只需比较文件名，效率提高。"
    },
    {
      type: "choice", sec: "sec-directory",
      q: "树形目录结构中，相对路径的参照点是？",
      options: ["根目录", "当前目录", "主目录", "系统目录"],
      answer: 1,
      explain: "绝对路径从根目录开始；相对路径从当前目录（工作目录）开始。当前目录用 . 表示，父目录用 .. 表示。"
    },
    {
      type: "tf", sec: "sec-directory",
      q: "单级目录结构中，不同用户可以使用相同文件名的文件。",
      answer: 1,
      explain: "错误。单级目录所有文件在一个目录中，不允许重名，这是它的主要缺点之一。两级目录（每用户一个子目录）才解决重名问题。"
    },
    {
      type: "choice", sec: "sec-directory",
      q: "关于 FCB 与 inode，下列说法正确的是？",
      options: [
        "FCB 中不包含文件名",
        "inode 是 FCB 的改进，目录项中只含文件名和 inode 号",
        "inode 中不包含文件的物理位置",
        "FCB 只存在于磁盘上，从不读入内存"
      ],
      answer: 1,
      explain: "inode 把文件名从描述信息中分离：目录项=文件名+inode号，inode 存其余全部信息（含物理位置）。FCB 包含文件名；FCB/inode 打开文件时要读入内存。故 B 正确。"
    },

    /* ---- 5.3 逻辑结构与物理结构 ---- */
    {
      type: "choice", sec: "sec-file-struct",
      q: "下列物理结构中，支持随机访问且无外部碎片的是？",
      options: ["连续分配", "隐式链接", "索引分配", "隐式链接和连续分配"],
      answer: 2,
      explain: "索引分配：每个文件有索引表（记录全部盘块号），可直接定位任意块，支持随机访问；盘块离散存放，无外部碎片。连续分配支持随机访问但有碎片；隐式链接无碎片但只能顺序访问。"
    },
    {
      type: "choice", sec: "sec-file-struct",
      q: "隐式链接分配方式中，FCB 需要记录？",
      options: [
        "文件的首块号和末块号",
        "仅起始块号",
        "索引表所在块号",
        "文件的起始块号和长度"
      ],
      answer: 0,
      explain: "隐式链接每块末尾存下一块指针，FCB 记录首块号和末块号即可访问全链。仅起始块号是显式链接（FAT）的 FCB；起始块号+长度是连续分配；索引表块号是索引分配。"
    },
    {
      type: "choice", sec: "sec-file-struct",
      q: "磁盘块大小 4KB，索引块每项 4 字节（存块号），单级索引分配下文件最大长度为？",
      options: ["4KB", "1MB", "4MB", "4GB"],
      answer: 2,
      explain: "索引块可存表项数 = 4KB/4B = 1024 项，每项指向一个 4KB 数据块，文件最大 = 1024×4KB = 4MB。二级索引则为 4MB×1024 = 4GB。"
    },
    {
      type: "choice", sec: "sec-file-struct",
      q: "显式链接（FAT 表）与隐式链接相比，主要优点是？",
      options: [
        "支持随机访问",
        "查找下一块时只需访问 FAT（可常驻内存），效率更高",
        "无外部碎片",
        "不需要 FCB"
      ],
      answer: 1,
      explain: "隐式链接找下一块要顺链访盘；显式链接把指针集中到 FAT，查找时访问 FAT 即可（FAT 可常驻内存），无需访盘沿链查找。但两者都只支持顺序访问（FAT 仍需逐项查），故 A 不对。"
    },
    {
      type: "choice", sec: "sec-file-struct",
      q: "下列物理结构中，会产生外部碎片的是？",
      options: ["连续分配", "链接分配", "索引分配", "链接分配和索引分配"],
      answer: 0,
      explain: "连续分配要求文件占连续盘块，随分配/回收会在磁盘上形成零散空闲区（外部碎片）。链接和索引分配的块可离散存放，无外部碎片（但可能有内部碎片）。"
    },
    {
      type: "tf", sec: "sec-file-struct",
      q: "顺序文件的定长记录随机访问速度快，而变长记录难以随机访问。",
      answer: 0,
      explain: "正确。定长记录可由记录号直接算出位置（首地址+记录号×长度），随机访问快；变长记录需顺序查找或借助索引，难以直接定位。"
    },
    {
      type: "tf", sec: "sec-file-struct",
      q: "隐式链接分配支持高效的随机访问。",
      answer: 1,
      explain: "错误。隐式链接每块存下一块指针，访问第 i 块必须从首块沿链顺序找 i 次，只能顺序访问，随机访问效率低。支持随机访问的是连续分配和索引分配。"
    },

    /* ---- 5.4 存储空间管理 ---- */
    {
      type: "choice", sec: "sec-space-mgmt",
      q: "某磁盘有 1MB 空间，盘块 1KB，位示图用 32 位一字表示，问位示图需要多少字？",
      options: ["8 字", "16 字", "32 字", "1024 字"],
      answer: 2,
      explain: "总盘块数 = 1MB/1KB = 1024 块。每字 32 位表示 32 块，字数 = 1024/32 = 32 字。"
    },
    {
      type: "choice", sec: "sec-space-mgmt",
      q: "位示图每行 8 位，行列号从 1 开始，第 3 行第 5 列对应的盘块号是？",
      options: ["13", "19", "21", "29"],
      answer: 2,
      explain: "盘块号 = (i−1)×n + j = (3−1)×8 + 5 = 16 + 5 = 21。注意行列号从 1 开始，公式为 b=(i−1)×n+j。"
    },
    {
      type: "choice", sec: "sec-space-mgmt",
      q: "盘块号 29（行列号从 1 开始，每行 8 位）对应位示图的行列是？",
      options: ["第 3 行第 5 列", "第 4 行第 5 列", "第 4 行第 4 列", "第 3 行第 6 列"],
      answer: 1,
      explain: "行号 i = ⌈29/8⌉ = ⌈3.625⌉ = 4；列号 j = 29 − (4−1)×8 = 29 − 24 = 5。故为第 4 行第 5 列。"
    },
    {
      type: "choice", sec: "sec-space-mgmt",
      q: "空闲表法最适合与哪种物理结构配合使用？",
      options: ["连续分配", "隐式链接", "索引分配", "FAT 分配"],
      answer: 0,
      explain: "空闲表法记录连续空闲区（起始块号+长度），用于为文件分配连续盘块，故适合连续分配方式。链接/索引分配只需离散块，用位示图或链表更合适。"
    },
    {
      type: "choice", sec: "sec-space-mgmt",
      q: "Unix 文件系统采用哪种空闲块管理方式？",
      options: ["空闲表法", "空闲盘块链", "成组链接法", "位示图法"],
      answer: 2,
      explain: "Unix 使用成组链接法：空闲块分组链接，组信息存于组内块，只有第一组信息常驻内存（超级块），适合大规模磁盘、分配回收局部性好。"
    },
    {
      type: "tf", sec: "sec-space-mgmt",
      q: "空闲盘块链方式只能分配单个盘块，不便于分配连续多块。",
      answer: 0,
      explain: "正确。空闲盘块链把每个空闲块链接起来，分配时摘下一块，无法一次分配连续多块；要分配连续区需用空闲盘区链或空闲表。"
    },

    /* ---- 5.5 文件共享与保护 ---- */
    {
      type: "choice", sec: "sec-share-protect",
      q: "关于硬链接与软链接，下列说法正确的是？",
      options: [
        "硬链接的目录项指向链接文件，软链接的目录项指向同一 inode",
        "硬链接不能跨越文件系统，软链接可以跨越文件系统",
        "删除原文件后，硬链接和软链接都失效",
        "软链接的 inode 链接计数随链接数增加"
      ],
      answer: 1,
      explain: "硬链接：多个目录项指向同一 inode（不能跨文件系统，inode 号局部有效）；软链接：链接文件存原文件路径（可跨文件系统）。删除原文件后硬链接仍有效（计数未归零），软链接失效。故 B 正确。"
    },
    {
      type: "choice", sec: "sec-share-protect",
      q: "基于索引节点的文件共享中，删除文件时判断是否真正删除数据的依据是？",
      options: [
        "文件大小是否为 0",
        "inode 的链接计数是否减为 0",
        "文件所有者是否删除",
        "磁盘是否空闲"
      ],
      answer: 1,
      explain: "硬链接共享时 inode 维护链接计数。删除一个目录项，计数减 1；只有当计数减到 0（没有目录项引用）时，才真正释放文件数据块和 inode。"
    },
    {
      type: "choice", sec: "sec-share-protect",
      q: "访问控制表 ACL 与访问权限表的组织方式分别是？",
      options: [
        "ACL 按行（用户）组织，权限表按列（文件）组织",
        "ACL 按列（文件）组织，权限表按行（用户）组织",
        "两者都按文件组织",
        "两者都按用户组织"
      ],
      answer: 1,
      explain: "访问矩阵按列切分得到 ACL（每个文件一张权限表，文件视角）；按行切分得到访问权限表/能力表（每个用户一张，用户视角）。Linux 的权限即简化 ACL。"
    },
    {
      type: "choice", sec: "sec-share-protect",
      q: "下列文件保护机制中，保护粒度最细的是？",
      options: ["口令保护", "加密保护", "访问控制（ACL）", "口令保护和加密保护相同"],
      answer: 2,
      explain: "口令保护只有知/不知两种状态，粒度粗；加密保护对所有人统一加密；ACL 可为每个用户单独设定每个文件的权限（R/W/X 等），粒度最细。"
    },
    {
      type: "tf", sec: "sec-share-protect",
      q: "软链接（符号链）共享中，原文件被删除后，软链接会变成悬空链接而无法访问原文件。",
      answer: 0,
      explain: "正确。软链接文件只存放原文件的路径名，原文件删除后路径解析失败，链接失效（悬空链接）。而硬链接因 inode 计数未归零，删除一个目录项不影响其他链接。"
    },
    {
      type: "tf", sec: "sec-share-protect",
      q: "硬链接不能链接目录，而软链接可以链接目录。",
      answer: 0,
      explain: "正确。硬链接通常不允许链接目录（避免产生环导致目录遍历死循环）；软链接可以链接目录，如 Linux 中 ln -s 创建目录符号链接。"
    },

    /* ---- 综合 ---- */
    {
      type: "choice", sec: "sec-file-struct",
      q: "磁盘块 4KB，每个盘块号 4 字节。采用混合索引：直接索引 10 项 + 一级间址 + 二级间址。该文件最大长度约为？",
      options: ["4MB", "4GB", "4MB + 4GB", "略大于 4GB"],
      answer: 3,
      explain: "每索引块可存 1024 项。直接索引 10×4KB=40KB；一级间址 1024×4KB=4MB；二级间址 1024×1024×4KB=4GB。合计略大于 4GB。这类题需分三级分别计算再相加。"
    },
    {
      type: "choice", sec: "sec-file-struct",
      q: "FAT 显式链接中，若 FAT 表项占 4 字节，FAT 常驻内存，访问文件第 100 块（块号 0 开始）的数据，需要访问磁盘几次？",
      options: ["1 次", "2 次", "100 次", "101 次"],
      answer: 0,
      explain: "FAT 常驻内存，查 FAT 得第 100 块的物理块号只需内存访问（0 次访盘）；读数据块 1 次访盘。故共 1 次访盘。若 FAT 不在内存则需额外读 FAT 盘块。"
    },
    {
      type: "tf", sec: "sec-space-mgmt",
      q: "位示图法既支持分配连续块，也支持分配离散块。",
      answer: 0,
      explain: "正确。位示图按位记录每块使用情况，查找空闲位即可分配，既可连续扫描分配连续块，也可随机分配离散块。空闲表法仅适合连续分配。"
    },
  ],
}.questions });
