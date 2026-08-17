window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ds02"] = Object.assign({
  meta: { title: "第二章 线性表", subtitle: "数据结构 · 408 考研精讲" },
  sections: [
    { id:"sec-def", num:"2.1", title:"线性表的定义", kicker:"基础",
      lead:"线性表是具有相同数据类型的有限序列，元素间一对一关系，是最基本的数据结构。",
      body: `
<h3 class="sub">一、线性表的定义</h3>
<p><strong>线性表</strong>是具有相同数据类型的n(n≥0)个数据元素的有限序列。特点：<strong>一对一</strong>关系，除首元素外每个元素有唯一前驱，除尾元素外每个元素有唯一后继。</p>
`},
    { id:"sec-seqlist", num:"2.2", title:"顺序表", kicker:"重要",
      lead:"顺序表用连续存储实现，支持O(1)随机访问，但插入删除需移动元素。",
      body: `
<h3 class="sub">二、顺序表（顺序存储）</h3>
<p><strong>顺序表</strong>用一组地址连续的存储单元依次存储线性表的元素。元素间逻辑关系由存储位置体现。</p>
<ul class="fancy">
  <li><strong>随机访问</strong>：O(1)访问第i个元素（通过下标直接定位）。</li>
  <li><strong>插入</strong>：平均移动n/2个元素，O(n)。</li>
  <li><strong>删除</strong>：平均移动(n-1)/2个元素，O(n)。</li>
  <li>优点：随机访问快、存储密度高（无额外指针）。缺点：插入删除慢、需预分配连续空间。</li>
</ul>
<div class="callout key">
  <span class="callout-title">顺序表地址计算</span>
  <p>LOC(a_i) = LOC(a_0) + i × sizeof(ElemType)<br/>第i个元素地址 = 首地址 + i × 元素大小</p>
</div>
`},
    { id:"sec-linkedlist", num:"2.3", title:"单链表与操作", kicker:"核心重点",
      lead:"单链表用指针链接各节点，已知前驱时插入删除为O(1)，但不能随机访问。",
      body: `
<h3 class="sub">一、单链表</h3>
<p><strong>单链表</strong>用指针链接各节点，每个节点含<strong>数据域+指针域</strong>。节点在内存中不连续。</p>
<ul class="fancy">
  <li><strong>按序号查找</strong>：从头指针遍历，O(n)（不能随机访问）。</li>
  <li><strong>插入</strong>：已知前驱节点时，O(1)（改两个指针）。</li>
  <li><strong>删除</strong>：已知前驱节点时，O(1)。</li>
  <li>优点：插入删除快（不需移动元素）、不需预分配空间。缺点：不能随机访问、指针占额外空间。</li>
</ul>
<h3 class="sub">二、单链表插入与删除</h3>
<p><strong>插入节点s到p之后</strong>：s->next = p->next; p->next = s;</p>
<p><strong>删除p的后继节点q</strong>：q = p->next; p->next = q->next; free(q);</p>
<div class="callout warn">
  <span class="callout-title">注意指针操作顺序</span>
  <p>插入时必须先s->next = p->next，再p->next = s——如果反过来，p->next先被s覆盖，原p->next就丢了。</p>
</div>
`},
    { id:"sec-doubly", num:"2.4", title:"双链表与循环链表", kicker:"扩展",
      lead:"双链表支持双向遍历，循环链表尾节点指向头节点形成环，各有适用场景。",
      body: `
<h3 class="sub">三、双链表</h3>
<p>每个节点有<strong>前驱指针prior + 数据 + 后继指针next</strong>。可以双向遍历，解决了单链表只能向后找的问题。</p>
<h3 class="sub">四、循环链表</h3>
<p>尾节点的指针指向头节点，形成环。可从任意节点遍历整个链表。</p>
`},
    { id:"sec-compare", num:"2.5", title:"顺序表 vs 链表对比", kicker:"高频对比",
      lead:"顺序表与链表在存储、访问、增删、空间上各有优劣，须据场景选择。",
      body: `
<h3 class="sub">五、顺序表 vs 链表对比</h3>
<table class="cmp">
  <tr><th>比较项</th><th>顺序表</th><th>链表</th></tr>
  <tr><td>存储</td><td>连续</td><td>不连续（指针链接）</td></tr>
  <tr><td>随机访问</td><td>O(1)</td><td>O(n)</td></tr>
  <tr><td>插入删除</td><td>O(n)（移动元素）</td><td>O(1)（已知前驱时）</td></tr>
  <tr><td>空间</td><td>预分配，可能浪费</td><td>按需分配，有指针开销</td></tr>
  <tr><td>适用场景</td><td>频繁查找、少增删</td><td>频繁增删、少查找</td></tr>
</table>
`},
  ],
  hotspots: [
    { title:"顺序表vs链表", desc:"随机访问/插入删除/空间分配对比", lvl:"h" },
    { title:"链表插入删除操作", desc:"指针操作顺序，O(1)条件", lvl:"h" },
    { title:"顺序表插入删除移动次数", desc:"插入平均n/2，删除平均(n-1)/2", lvl:"m" },
    { title:"双链表/循环链表", desc:"双向遍历/环形结构特点", lvl:"m" },
    { title:"地址计算", desc:"LOC(ai)=LOC(a0)+i*sizeof", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-seqlist", q:"长度为 n 的顺序表，要在第 i 个位置（1≤i≤n+1）插入一个新元素，需要向后移动多少个元素？",
    options:["n-i","n-i+1","i","i-1"], answer:1,
    explain:"插入第 i 位置时，原第 i 到第 n 个元素都要后移一位，共移动 n-i+1 个元素。例如 n=5 在第 1 位置插入需移动 5 个，在第 6 位置(i=n+1)插入移动 0 个，代入 n-i+1=5-6+1=0 验证正确。" },
  { type:"tf", sec:"sec-seqlist", q:"长度为 n 的顺序表，删除第 i 个元素的平均移动次数为 n/2。",
    options:["正确","错误"], answer:1,
    explain:"错误。删除第 i 个元素需将第 i+1 到第 n 个元素前移，共 n-i 个。在各位置等概率删除下，平均移动次数为 Σ(i=1..n)(n-i)/n = (n-1)/2，而非 n/2。插入操作的平均移动次数才是 n/2。" },
  { type:"choice", sec:"sec-seqlist", q:"设顺序表首元素 a0 的存储地址为 LOC(a0)，每个元素占 L 个存储单元，则下标从 0 开始时第 i 个元素 ai 的地址为？",
    options:["LOC(a0)+i×L","LOC(a0)+(i-1)×L","LOC(a0)+i×(L+1)","LOC(a0)+(i+1)×L"], answer:0,
    explain:"顺序表采用连续存储，元素地址等差递增。第 i 个元素（下标从 0 计）的地址 = 首地址 LOC(a0) + i × sizeof(ElemType) = LOC(a0)+i×L。若下标从 1 计，则公式为 LOC(a1)+(i-1)×L，故题中下标从 0 开始是关键。" },
  { type:"choice", sec:"sec-def", q:"关于线性表，下列说法错误的是？",
    options:["线性表是数据元素的有限序列","元素之间是一对一的逻辑关系","除首元素外每个元素有且仅有一个直接前驱","线性表中各元素的数据类型可以不同"], answer:3,
    explain:"线性表是具有相同数据类型的 n(n≥0) 个数据元素的有限序列，元素类型必须相同，故选项 D 错误。其余三项均为线性表基本特征：有限性、一对一关系、首元素无前驱且尾元素无后继。" },
  { type:"choice", sec:"sec-linkedlist", q:"在单链表中已知指针 p 指向某节点，要在 p 之后插入新节点 s，正确的指针操作顺序是？",
    options:["s->next=p->next; p->next=s;","p->next=s; s->next=p->next;","p->next=s->next; s->next=p->next;","s->next=p; p->next=s;"], answer:0,
    explain:"必须先保存 p 的原后继：s->next=p->next; 再令 p->next=s。若先执行 p->next=s，则 p 的原后继地址被覆盖丢失，s->next 将无法正确指向原后继，导致链表断裂。这是单链表插入操作最易出错之处。" },
  { type:"tf", sec:"sec-linkedlist", q:"在单链表中，若已给出待删节点的前驱节点指针，则删除该节点的时间复杂度为 O(1)。",
    options:["正确","错误"], answer:0,
    explain:"正确。已知前驱 p 时，删除其后继 q 只需：q=p->next; p->next=q->next; free(q); 仅修改两个指针并释放一个节点，不涉及遍历，故为 O(1)。若不知前驱而需从头查找，则删除整体为 O(n)。" },
  { type:"choice", sec:"sec-doubly", q:"与单链表相比，双链表的主要优点是？",
    options:["每个节点存储空间更小","可以双向遍历，便于访问前驱","插入删除操作更简单","支持随机访问第 i 个元素"], answer:1,
    explain:"双链表每个节点含前驱指针 prior 和后继指针 next，可双向遍历，访问某节点的前驱为 O(1)，弥补了单链表只能向后查找的不足。代价是每节点多一个指针域，空间开销更大；它仍不支持随机访问，且插入删除要同时维护两个指针反而稍复杂，故其余选项均不正确。" },
  { type:"choice", sec:"sec-compare", q:"下列哪种场景更适合采用链表而非顺序表来存储线性表？",
    options:["需要频繁随机访问表中元素","表长变化大且频繁插入删除","元素总数已知且基本不变，主要做查找","要求存储密度高以节省空间"], answer:1,
    explain:"链表在已知前驱时插入删除为 O(1) 且不需移动元素，适合表长频繁变化、增删频繁的场景。顺序表随机访问为 O(1)，适合频繁查找、少增删；其存储密度高无指针开销，元素总数稳定时更省空间。故选项 B 所描述的场景最应选链表。" },
] }.questions });
