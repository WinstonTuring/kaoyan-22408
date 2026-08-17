window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ds07"] = Object.assign({
  meta: { title: "第七章 排序", subtitle: "数据结构 · 408 考研精讲" },
  sections: [
    { id:"sec-insert", num:"7.1", title:"插入排序", kicker:"基础", lead:"直接插入排序和折半插入排序是基础排序算法。",
      body: `
<h3 class="sub">一、直接插入排序</h3>
<p>将待排序元素插入到已排序序列的正确位置。从第2个元素开始，向前找插入位置。</p>
<ul class="fancy">
  <li>时间：最好O(n)（已有序），最坏O(n²)（逆序），平均O(n²)。</li>
  <li>空间：O(1)。</li>
  <li><strong>稳定</strong>排序。</li>
  <li>适合基本有序或数据量小的情况。</li>
</ul>
<h3 class="sub">二、折半插入排序</h3>
<p>用折半查找确定插入位置（而非顺序查找），减少比较次数。但移动次数不变。</p>
<ul class="fancy">
  <li>比较次数O(n log n)，但移动次数仍O(n²)，总时间仍O(n²)。</li>
  <li>稳定排序。</li>
</ul>
<h3 class="sub">三、希尔排序</h3>
<p>分组插入排序：按增量d分组，对各组插入排序，逐步缩小d直到d=1。</p>
<ul class="fancy">
  <li>时间：约O(n^1.3)（取决于增量序列）。</li>
  <li><strong>不稳定</strong>排序（分组可能改变相对顺序）。</li>
</ul>
      `},
    { id:"sec-exchange", num:"7.2", title:"交换排序：冒泡与快速排序", kicker:"核心重点", lead:"快速排序是408最重要的排序算法，平均O(nlogn)且实践中最快。",
      body: `
<h3 class="sub">一、冒泡排序</h3>
<p>相邻元素比较交换，每趟把最大元素"冒泡"到末尾。</p>
<ul class="fancy">
  <li>时间：最好O(n)（已有序+优化），最坏O(n²)，平均O(n²)。</li>
  <li>空间：O(1)。</li>
  <li><strong>稳定</strong>排序。</li>
  <li>每趟至少一个元素就位，n-1趟完成。</li>
</ul>
<h3 class="sub">二、快速排序（重点）</h3>
<p>选一个<strong>枢轴(pivot)</strong>，把比pivot小的放左边、大的放右边，对左右两部分递归。</p>
<ol class="fancy">
  <li>选pivot（通常取第一个元素）。</li>
  <li>分区(partition)：从两端向中间扫描，交换使左边<pivot<右边。</li>
  <li>对左右子序列递归快排。</li>
</ol>
<ul class="fancy">
  <li>时间：最好O(n log n)（每次均匀分），最坏O(n²)（已有序时每次只分出一个），平均O(n log n)。</li>
  <li>空间：最好O(log n)（递归栈），最坏O(n)。</li>
  <li><strong>不稳定</strong>排序。</li>
  <li>是<strong>内部排序中平均最快</strong>的算法。</li>
</ul>
<div class="callout key">
  <span class="callout-title">快排最坏情况（常考）</span>
  <p>当序列<strong>已有序（正序或逆序）</strong>时，快排每次分区只分出一个元素，退化为O(n²)。这是因为pivot总是最大或最小值，分区极不均匀。解决：随机选pivot或三数取中法。</p>
</div>
      `},
    { id:"sec-select", num:"7.3", title:"选择排序与堆排序", kicker:"重点", lead:"堆排序利用堆的性质，时间O(nlogn)且空间O(1)。",
      body: `
<h3 class="sub">一、简单选择排序</h3>
<p>每趟选最小元素放到前面。</p>
<ul class="fancy">
  <li>时间：始终O(n²)（无论是否有序，都要比较）。</li>
  <li>空间：O(1)。</li>
  <li><strong>不稳定</strong>排序。</li>
</ul>
<h3 class="sub">二、堆排序（重点）</h3>
<p><strong>堆</strong>是完全二叉树：大根堆（父≥子），小根堆（父≤子）。</p>
<p>堆排序步骤：</p>
<ol class="fancy">
  <li><strong>建堆</strong>：从最后一个非叶子节点开始，自底向上调整。O(n)。</li>
  <li><strong>排序</strong>：堆顶(最大值)与末尾交换→缩小堆→调整堆顶→重复。每次调整O(log n)，共n-1次。</li>
</ol>
<ul class="fancy">
  <li>时间：建堆O(n)+排序O(n log n)=<strong>O(n log n)</strong>。</li>
  <li>空间：O(1)。</li>
  <li><strong>不稳定</strong>排序。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">堆的调整（常考）</span>
  <p><strong>向下调整</strong>（建堆/删除堆顶）：父节点与较大的子节点比较，如果父<子则交换，向下继续。<br/>
  <strong>向上调整</strong>（插入）：新节点放末尾，与父比较，如果子>父则交换，向上继续。</p>
</div>
      `},
    { id:"sec-merge-radix", num:"7.4", title:"归并排序与基数排序", kicker:"重点", lead:"归并排序稳定且O(nlogn)，基数排序适合多关键字。",
      body: `
<h3 class="sub">一、归并排序</h3>
<p><strong>二路归并</strong>：把序列分成两半，各自排序，再合并。递归分治。</p>
<ul class="fancy">
  <li>时间：O(n log n)（始终如此，无论好坏情况）。</li>
  <li>空间：O(n)（需要辅助数组）。</li>
  <li><strong>稳定</strong>排序。</li>
</ul>
<h3 class="sub">二、基数排序</h3>
<p>按关键字各位分别排序（从低位到高位），用分配和收集实现。</p>
<ul class="fancy">
  <li>时间：O(d(n+r))，d为位数，r为基数。与n无关，与位数有关。</li>
  <li>空间：O(r)（r个队列）。</li>
  <li><strong>稳定</strong>排序。</li>
  <li>适合关键字位数少、范围大的情况。</li>
</ul>
      `},
    { id:"sec-summary", num:"7.5", title:"排序算法总结与比较", kicker:"总结", lead:"各排序算法的时间、空间、稳定性对比是408必考。",
      body: `
<h3 class="sub">一、排序算法总比较表</h3>
<table class="cmp">
  <tr><th>算法</th><th>最好</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th></tr>
  <tr><td>直接插入</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td></tr>
  <tr><td>折半插入</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td></tr>
  <tr><td>希尔排序</td><td>—</td><td>O(n^1.3)</td><td>—</td><td>O(1)</td><td>不稳定</td></tr>
  <tr><td>冒泡排序</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td></tr>
  <tr><td>快速排序</td><td>O(nlogn)</td><td>O(nlogn)</td><td>O(n²)</td><td>O(logn)</td><td>不稳定</td></tr>
  <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td></tr>
  <tr><td>堆排序</td><td>O(nlogn)</td><td>O(nlogn)</td><td>O(nlogn)</td><td>O(1)</td><td>不稳定</td></tr>
  <tr><td>归并排序</td><td>O(nlogn)</td><td>O(nlogn)</td><td>O(nlogn)</td><td>O(n)</td><td>稳定</td></tr>
  <tr><td>基数排序</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(r)</td><td>稳定</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">稳定性记忆口诀</span>
  <p><strong>稳定</strong>：插入排序、冒泡排序、归并排序、基数排序（"插冒归基"）。<br/>
  <strong>不稳定</strong>：希尔排序、快速排序、选择排序、堆排序（"希快选堆"）。</p>
</div>
<div class="callout exam">
  <span class="callout-title">排序考点总结</span>
  <p>① 各算法时间/空间/稳定性（比较表必背）；② 快排partition过程+最坏情况O(n²)；③ 堆的建堆和调整；④ 归并的合并过程；⑤ 稳定性判断和口诀；⑥ 快排平均最快、堆排空间最优、归并始终O(nlogn)。</p>
</div>
      `},
  ],
  hotspots: [
    { title:"排序算法比较表", desc:"时间/空间/稳定性,全部9种算法", lvl:"h" },
    { title:"快速排序", desc:"partition过程,最坏O(n²),平均最快", lvl:"h" },
    { title:"堆排序", desc:"建堆O(n)+调整O(logn),大根堆小根堆", lvl:"h" },
    { title:"排序稳定性", desc:"插冒归基稳定,希快选堆不稳定", lvl:"h" },
    { title:"归并排序", desc:"O(nlogn)始终,稳定,需O(n)辅助空间", lvl:"m" },
    { title:"基数排序", desc:"O(d(n+r)),按位分配收集,稳定", lvl:"m" },
    { title:"直接插入排序", desc:"最好O(n)已有序,稳定", lvl:"m" },
    { title:"希尔排序", desc:"分组增量,O(n^1.3),不稳定", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  // ===== 7.1 插入排序 =====
  { type:"choice", sec:"sec-insert", q:"下列关于直接插入排序的说法，正确的是？",
    options:["最好时间复杂度为O(n)，发生在序列已有序时","平均时间复杂度为O(n log n)","是一种不稳定的排序算法","空间复杂度为O(n)"],
    answer:0, explain:"直接插入排序在最好情况（序列已有序）下，每趟只需一次比较即可确定位置，时间复杂度为O(n)；平均和最坏情况均为O(n²)；空间复杂度为O(1)，且是稳定排序。故选A。" },

  { type:"tf", sec:"sec-insert", q:"希尔排序是一种稳定的排序算法。",
    answer:1, explain:"错误。希尔排序按增量d对序列分组进行插入排序，由于分组的存在，关键字相同的元素可能被分到不同的组中，各组的插入排序独立进行，相对顺序可能被改变，因此希尔排序是不稳定排序。" },

  { type:"choice", sec:"sec-insert", q:"折半插入排序相比直接插入排序，下列说法正确的是？",
    options:["比较次数和移动次数都减少","比较次数减少，但移动次数不变","比较次数不变，移动次数减少","比较次数和移动次数都增加"],
    answer:1, explain:"折半插入排序用折半查找确定插入位置，使确定位置阶段的比较次数由O(n)降为O(n log n)；但元素仍然需要逐个后移以腾出插入位置，移动次数不变，仍为O(n²)，因此总时间复杂度仍为O(n²)。它依然是稳定排序。故选B。" },

  // ===== 7.2 交换排序 =====
  { type:"choice", sec:"sec-exchange", q:"快速排序在最坏情况下的时间复杂度为O(n²)，该最坏情况通常发生在？",
    options:["序列元素全部相同","序列已有序（正序或逆序）","序列元素完全随机分布","序列长度为偶数"],
    answer:1, explain:"当序列已有序（正序或逆序）时，若每次取第一个元素作为枢轴，则枢轴总是当前子序列的最大或最小值，每次分区只能分出一个元素，分区极不均匀，递归深度达到n，时间退化为O(n²)。常用的改进方法有随机选择枢轴或三数取中法。故选B。" },

  { type:"choice", sec:"sec-exchange", q:"对n个元素的序列进行快速排序，其在最好和最坏情况下的空间复杂度分别为？",
    options:["O(n) 和 O(n)","O(log n) 和 O(n)","O(n log n) 和 O(n)","O(log n) 和 O(log n)"],
    answer:1, explain:"快速排序的空间开销主要来自递归调用栈。最好情况下每次分区都很均匀，递归树深度为O(log n)，空间为O(log n)；最坏情况下每次只能分出一个元素，递归树退化为单链，深度为n，空间为O(n)。故选B。" },

  { type:"tf", sec:"sec-exchange", q:"冒泡排序是一种稳定的排序算法。",
    answer:0, explain:"正确。冒泡排序通过比较相邻元素并在逆序时交换来排序，只要在实现时控制为仅当后一个元素严格小于前一个元素时才交换（即相等时不交换），就能保证关键字相等的元素相对顺序不变，因此是稳定排序。" },

  // ===== 7.3 选择排序与堆排序 =====
  { type:"choice", sec:"sec-select", q:"对n个元素建立初始堆的时间复杂度为？",
    options:["O(n)","O(n log n)","O(n²)","O(log n)"],
    answer:0, explain:"建堆从最后一个非叶子节点开始，自底向上进行向下调整。虽然单次向下调整的时间与节点高度成正比为O(log n)，但高度较大的节点数量很少，通过严格的数学推导可证明建堆的总时间为O(n)。注意区分：建堆阶段是O(n)，而排序阶段进行n-1次堆顶调整，每次O(log n)，共O(n log n)。故选A。" },

  { type:"choice", sec:"sec-select", q:"关于简单选择排序，下列说法正确的是？",
    options:["时间复杂度与初始序列是否有序有关","是一种稳定的排序算法","无论初始序列如何，时间复杂度始终为O(n²)","空间复杂度为O(n)"],
    answer:2, explain:"简单选择排序每趟都要在未排序部分完整遍历比较以找出最小元素，比较次数与初始序列是否有序无关，始终为O(n²)，时间复杂度恒为O(n²)；空间复杂度为O(1)；它是不稳定排序，例如对序列（5a，5b，2）选最小元素2与5a交换后变为（2，5b，5a），两个5的相对顺序被改变。故选C。" },

  // ===== 7.4 归并排序与基数排序 =====
  { type:"choice", sec:"sec-merge-radix", q:"二路归并排序的时间复杂度和空间复杂度分别为？",
    options:["O(n log n) 和 O(1)","O(n log n) 和 O(n)","O(n²) 和 O(n)","O(n log n) 和 O(log n)"],
    answer:1, explain:"二路归并排序无论最好、最坏情况，时间复杂度始终为O(n log n)（共log n趟归并，每趟合并需O(n)）；但合并过程需要一个长度为n的辅助数组来暂存元素，空间复杂度为O(n)。此外，归并排序是稳定排序，这也是它常用于外部排序的原因。故选B。" },

  { type:"tf", sec:"sec-merge-radix", q:"基数排序的时间复杂度与待排序元素的个数n无关。",
    answer:1, explain:"错误。基数排序的时间复杂度为O(d(n+r))，其中d为关键字的最大位数、r为基数。它既与位数d和基数r有关，也与元素个数n有关（每一趟都要对n个元素进行分配和收集）。基数排序的特点是不通过关键字比较来排序，但不能说它与n无关。" },

  // ===== 7.5 排序算法总结与比较 =====
  { type:"choice", sec:"sec-summary", q:"下列排序算法中，全部属于不稳定排序的一组是？",
    options:["快速排序、堆排序、归并排序","希尔排序、快速排序、简单选择排序、堆排序","直接插入排序、冒泡排序、归并排序","冒泡排序、基数排序、归并排序"],
    answer:1, explain:"稳定性口诀：稳定的一组是插冒归基（直接插入排序、冒泡排序、归并排序、基数排序），不稳定的一组是希快选堆（希尔排序、快速排序、简单选择排序、堆排序）。A中归并排序是稳定的，C、D两组全部为稳定排序。故选B。" },

  { type:"choice", sec:"sec-summary", q:"在待排序序列基本有序且数据量较小的情况下，下列排序算法中最适合选用的是？",
    options:["快速排序","直接插入排序","简单选择排序","堆排序"],
    answer:1, explain:"直接插入排序在序列基本有序时，每趟只需少量比较和少量移动，时间复杂度接近O(n)，且实现简单、常数因子小，最适合基本有序或数据量小的情况。快速排序在基本有序时反而会退化为O(n²)，是最不利的情形；简单选择排序无论是否有序都为O(n²)；堆排序需要先建堆，开销较大，对小规模数据不划算。故选B。" },
] }.questions });
