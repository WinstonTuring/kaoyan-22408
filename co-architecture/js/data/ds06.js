window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ds06"] = Object.assign({
  meta: { title: "第六章 查找", subtitle: "数据结构 · 408 考研精讲" },
  sections: [
    { id:"sec-basic", num:"6.1", title:"查找基本概念与顺序查找", kicker:"基础", lead:"查找是数据结构的基本操作，ASL(平均查找长度)是衡量查找效率的指标。",
      body: `
<h3 class="sub">一、基本概念</h3>
<ul class="fancy">
  <li><strong>查找表</strong>：由同一类型数据元素组成的集合。</li>
  <li><strong>关键字</strong>：可标识数据元素的数据项。</li>
  <li><strong>ASL(平均查找长度)</strong>：Σ(查找概率×比较次数)，是衡量查找效率的核心指标。</li>
</ul>
<h3 class="sub">二、顺序查找</h3>
<p>从头到尾逐个比较。ASL = (n+1)/2（等概率）。时间O(n)。</p>
      `},
    { id:"sec-binary", num:"6.2", title:"折半查找(二分查找)", kicker:"核心重点", lead:"折半查找要求有序表，ASL≈log₂n，是408必考计算题。",
      body: `
<h3 class="sub">一、折半查找原理</h3>
<p><strong>折半查找</strong>要求表<strong>有序且顺序存储</strong>。每次与中间元素比较，缩小一半范围。</p>
<ol class="fancy">
  <li>low=0, high=n-1。</li>
  <li>mid = (low+high)/2。</li>
  <li>若key==A[mid]找到；key<A[mid]则high=mid-1；key>A[mid]则low=mid+1。</li>
  <li>重复直到low>high（未找到）。</li>
</ol>
<div class="callout key">
  <span class="callout-title">折半查找ASL与判定树</span>
  <p>折半查找可用<strong>判定树(二叉搜索树)</strong>分析。n个元素的判定树高度=⌊log₂n⌋+1。<br/>ASL ≈ log₂(n+1)-1。时间复杂度O(log n)。</p>
</div>
<div class="callout warn">
  <span class="callout-title">折半查找的三个条件</span>
  <p>① <strong>有序</strong>（必须排好序）；② <strong>顺序存储</strong>（链表不行，因为不能随机访问中间元素）；③ 适合<strong>静态查找表</strong>（不频繁插入删除，否则维护有序代价大）。</p>
</div>
      `},
    { id:"sec-bst-search", num:"6.3", title:"二叉排序树与B树查找", kicker:"重点", lead:"BST和B树适合动态查找表，支持高效插入删除。",
      body: `
<h3 class="sub">一、BST查找</h3>
<p>从根开始比较：等于根则找到，小于根走左子树，大于根走右子树。查找效率O(h)，h为树高。平衡BST为O(log n)，最坏(退化成链)为O(n)。</p>
<h3 class="sub">二、B树查找</h3>
<p>B树查找：从根开始，在节点内用顺序或折半查找定位关键字区间，再进入对应子树。适合磁盘等外存查找（每个节点一次I/O）。</p>
      `},
    { id:"sec-hash", num:"6.4", title:"散列表(哈希表)", kicker:"核心重点", lead:"散列表理论上O(1)查找，冲突处理是关键考点。",
      body: `
<h3 class="sub">一、散列表概念</h3>
<p><strong>散列表(哈希表)</strong>：用散列函数把关键字直接映射到存储位置，理想情况下查找O(1)。</p>
<p><strong>冲突</strong>：不同关键字映射到同一地址。冲突不可避免（除非完美哈希），但可以用好的函数减少。</p>
<h3 class="sub">二、散列函数构造方法</h3>
<ul class="fancy">
  <li><strong>直接定址法</strong>：H(key)=a×key+b。不产生冲突但适用范围窄。</li>
  <li><strong>除留余数法</strong>：H(key)=key mod p。最常用，p选不大于表长的最大质数。</li>
  <li><strong>数字分析法</strong>：取关键字中分布均匀的几位。</li>
</ul>
<h3 class="sub">三、冲突解决方法</h3>
<h4 class="sub">1. 开放定址法</h4>
<p>冲突时找下一个空闲位置：</p>
<ul class="fancy">
  <li><strong>线性探测法</strong>：H_i=(H(key)+i) mod m，i=1,2,...。简单但易产生<strong>聚集</strong>。</li>
  <li><strong>平方探测法</strong>：H_i=(H(key)+i²) mod m。减少聚集但不能探测所有位置。</li>
  <li><strong>双散列法</strong>：H_i=(H(key)+i×H₂(key)) mod m。</li>
</ul>
<h4 class="sub">2. 拉链法(链地址法)</h4>
<p>相同哈希值的元素用链表连接。无聚集问题，删除方便，但指针占空间。</p>
<h3 class="sub">四、散列表ASL计算（常考）</h3>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">散列表长11，H(key)=key mod 11。关键字{1,13,12,34,38,33,27,22}。用线性探测法，求查找成功和失败的ASL。</div></div>
  <div class="step"><div class="step-num">过程</div><div class="step-body">1→1(1次)；13→2(2次,1冲突)；12→1冲突→2冲突→3(3次)；34→1(1次)；38→5(1次)；33→0(1次)；27→5冲突→6(2次)；22→0冲突→1...→7(6次)。<br/>成功ASL=(1+2+3+1+1+1+2+6)/8=17/8≈2.125<br/>失败ASL需统计每个位置探测到空的比较次数。</div></div>
  <div class="answer">成功ASL≈2.125，失败ASL需逐位置计算。</div>
</div>
      `},
  ],
  hotspots: [
    { title:"散列表冲突处理", desc:"线性探测/平方探测/双散列/拉链法", lvl:"h" },
    { title:"散列表ASL计算", desc:"成功/失败ASL逐步计算", lvl:"h" },
    { title:"折半查找", desc:"有序+顺序存储,ASL≈log₂n,判定树", lvl:"h" },
    { title:"除留余数法", desc:"H(key)=key mod p,p选质数", lvl:"m" },
    { title:"BST查找效率", desc:"O(h),平衡O(logn),退化O(n)", lvl:"m" },
    { title:"B树查找", desc:"多路查找,适合外存", lvl:"m" },
    { title:"ASL概念", desc:"Σ(概率×比较次数)", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-basic", q:"顺序查找在等概率条件下，查找成功的平均查找长度ASL为？", options:["n/2","(n+1)/2","n","(n-1)/2"], answer:1, explain:"等概率时每个元素查找概率为1/n，查找第i个元素需比较i次，故ASL=(1/n)×(1+2+…+n)=(1/n)×n(n+1)/2=(n+1)/2。顺序查找时间复杂度为O(n)。" },
  { type:"choice", sec:"sec-binary", q:"n个元素的折半查找判定树（比较树）的高度为？", options:["log₂n","⌊log₂n⌋+1","n","⌈log₂n⌉"], answer:1, explain:"折半查找判定树是一棵平衡的二叉搜索树，其高度等于⌊log₂n⌋+1。例如n=7时判定树为高度3的完全二叉树，⌊log₂7⌋+1=2+1=3。对应ASL≈log₂(n+1)-1，时间复杂度O(log n)。" },
  { type:"choice", sec:"sec-binary", q:"关于折半查找的适用条件，下列说法正确的是？", options:["表必须有序且采用链式存储","表必须有序且采用顺序存储","只需有序，存储结构不限","只需顺序存储，有序与否均可"], answer:1, explain:"折半查找须满足三个条件：①表有序（已排序）；②顺序存储（链表无法随机访问中间元素，不能O(1)定位mid）；③适合静态查找表（频繁插入删除维护有序代价大）。故选B。" },
  { type:"choice", sec:"sec-bst-search", q:"含n个结点的二叉排序树BST，查找一个关键字的最坏时间复杂度为？", options:["O(1)","O(log n)","O(n)","O(n log n)"], answer:2, explain:"BST查找效率取决于树高h，为O(h)。当BST退化为单支树（链）时h=n，最坏O(n)。平衡BST（如AVL树）高度为⌊log₂n⌋+1，查找为O(log n)。" },
  { type:"choice", sec:"sec-bst-search", q:"下列关于B树查找的叙述，错误的是？", options:["B树是平衡的多路查找树","每个结点可含多个关键字","查找需在结点内顺序或折半定位区间","B树仅适合内存查找，不适合外存"], answer:3, explain:"B树是平衡的多路查找树，每个结点含多个关键字，查找时在结点内用顺序或折半查找定位区间再进入对应子树。B树每个结点一次I/O，特别适合磁盘等外存查找，故D项错误。" },
  { type:"choice", sec:"sec-hash", q:"采用除留余数法H(key)=key mod p构造散列函数，为减少冲突，p通常选？", options:["不大于表长的最大质数","表长本身","任意偶数","任意整数"], answer:0, explain:"除留余数法最常用，p应选不大于散列表长m的最大质数。选质数可使关键字映射更均匀以减少冲突；若p含较多因子则不同关键字取余后更易撞到同一地址，冲突概率增大。" },
  { type:"choice", sec:"sec-hash", q:"散列表长11，H(key)=key mod 11，用线性探测法处理冲突。依次插入关键字1和12，关键字12最终存放的位置和查找成功时的比较次数是？", options:["位置2，比较2次","位置1，比较1次","位置3，比较3次","位置12，比较1次"], answer:0, explain:"H(1)=1，位置1空闲存入。H(12)=12 mod 11=1，位置1已被1占用发生冲突；线性探测H₁=(1+1) mod 11=2，位置2空闲存入。查找12时需比较位置1（冲突）和位置2（命中），共2次比较。" },
  { type:"tf", sec:"sec-hash", q:"线性探测法比平方探测法更容易产生聚集（堆积）现象。", options:["正确","错误"], answer:0, explain:"线性探测法H_i=(H(key)+i) mod m冲突时依次往后找，易产生“聚集”（又称堆积，primary clustering），即大量关键字连续占据相邻位置，后续探测要走过长串。平方探测法H_i=(H(key)+i²) mod m跳跃式探测，能减少聚集，但可能探测不到所有位置。" },
  { type:"tf", sec:"sec-binary", q:"折半查找适合频繁插入和删除的动态查找表。", options:["正确","错误"], answer:1, explain:"折半查找要求表有序且顺序存储，适合静态查找表。若频繁插入删除，为维护有序性需大量移动元素（顺序存储插入删除为O(n)），代价很大。动态查找表宜用二叉排序树、B树或散列表等结构。" },
  { type:"tf", sec:"sec-hash", q:"散列表在理想情况下（无冲突或冲突极少）查找时间复杂度可达到O(1)。", options:["正确","错误"], answer:0, explain:"散列表通过散列函数将关键字直接映射到存储位置，理想情况下无须比较即可定位，查找为O(1)。但实际存在冲突，需用开放定址法或拉链法处理，冲突增多时ASL增大、效率下降。" },
] }.questions });
