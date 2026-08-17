window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ds01"] = Object.assign({
  meta: { title: "第一章 绪论", subtitle: "数据结构 · 408 考研精讲" },
  sections: [
    { id:"sec-concept", num:"1.1", title:"基本概念与术语", kicker:"基础",
      lead:"数据、数据元素、数据项、数据对象等基本概念是学习数据结构的起点。",
      body: `
<h3 class="sub">一、基本概念和术语</h3>
<ul class="fancy">
  <li><strong>数据</strong>：客观事物的符号表示，是计算机程序处理的原料。</li>
  <li><strong>数据元素</strong>：数据的基本单位，由若干<strong>数据项</strong>组成。</li>
  <li><strong>数据项</strong>：数据的最小单位，不可分割。</li>
  <li><strong>数据对象</strong>：性质相同的数据元素的集合，是数据的子集。</li>
  <li><strong>数据结构</strong>：相互之间存在一种或多种特定关系的数据元素的集合。数据结构 = 数据元素 + 关系。</li>
</ul>
<div class="callout key">
  <span class="callout-title">数据结构的三要素</span>
  <p>① <strong>逻辑结构</strong>：数据元素之间的逻辑关系（与存储无关）。<br/>② <strong>存储结构（物理结构）</strong>：数据在计算机中的存储方式。<br/>③ <strong>数据的运算</strong>：对数据施加的操作（插入、删除、查找等）。</p>
</div>
`},
    { id:"sec-logic", num:"1.2", title:"逻辑结构", kicker:"重要",
      lead:"逻辑结构描述数据元素间的逻辑关系，与存储方式无关，分为线性、集合、树形、图状四种。",
      body: `
<h3 class="sub">二、逻辑结构（四种）</h3>
<table class="cmp">
  <tr><th>逻辑结构</th><th>特点</th><th>例子</th></tr>
  <tr><td>线性结构</td><td>一对一关系，有唯一前驱和后继</td><td>线性表、栈、队列</td></tr>
  <tr><td>集合</td><td>元素间无关系（除同属一个集合）</td><td>—</td></tr>
  <tr><td>树形结构</td><td>一对多关系，有层次</td><td>二叉树、B树</td></tr>
  <tr><td>图状结构</td><td>多对多关系</td><td>有向图、无向图</td></tr>
</table>
`},
    { id:"sec-storage", num:"1.3", title:"存储结构", kicker:"重要",
      lead:"存储结构是数据在计算机中的存放方式，分为顺序、链式、索引、散列四种，各有优缺点。",
      body: `
<h3 class="sub">三、存储结构（四种）</h3>
<table class="cmp">
  <tr><th>存储结构</th><th>特点</th><th>优缺点</th></tr>
  <tr><td>顺序存储</td><td>元素存放在连续的存储空间</td><td>随机访问快，但插入删除需移动元素</td></tr>
  <tr><td>链式存储</td><td>元素用指针链接，不要求连续</td><td>插入删除快，但不能随机访问，需额外指针空间</td></tr>
  <tr><td>索引存储</td><td>建立索引表记录元素位置</td><td>查找快，但索引占额外空间</td></tr>
  <tr><td>散列存储</td><td>用哈希函数计算存储位置</td><td>查找极快，但有冲突问题</td></tr>
</table>
`},
    { id:"sec-complexity", num:"1.4", title:"算法分析与复杂度", kicker:"核心重点",
      lead:"时间复杂度和空间复杂度是衡量算法效率的核心指标，是408必考的计算分析题。",
      body: `
<h3 class="sub">一、算法的定义与特性</h3>
<p><strong>算法</strong>是对特定问题求解步骤的一种描述。五个特性：</p>
<ul class="fancy">
  <li><strong>有穷性</strong>：有限步骤后终止。</li>
  <li><strong>确定性</strong>：每步有确切含义，无二义性。</li>
  <li><strong>可行性</strong>：每步可执行。</li>
  <li><strong>输入</strong>：有0个或多个输入。</li>
  <li><strong>输出</strong>：有1个或多个输出。</li>
</ul>
<h3 class="sub">二、时间复杂度（重点）</h3>
<p><strong>时间复杂度</strong>用大O记号表示算法运行时间与输入规模n的增长关系。只看<strong>最高阶项</strong>，忽略常数和低阶项。</p>
<table class="cmp">
  <tr><th>复杂度</th><th>名称</th><th>典型算法</th></tr>
  <tr><td>O(1)</td><td>常数阶</td><td>数组下标访问</td></tr>
  <tr><td>O(log n)</td><td>对数阶</td><td>二分查找</td></tr>
  <tr><td>O(n)</td><td>线性阶</td><td>遍历数组</td></tr>
  <tr><td>O(n log n)</td><td>线性对数阶</td><td>归并排序、快速排序平均</td></tr>
  <tr><td>O(n²)</td><td>平方阶</td><td>冒泡排序、选择排序</td></tr>
  <tr><td>O(n³)</td><td>立方阶</td><td>矩阵乘法</td></tr>
  <tr><td>O(2ⁿ)</td><td>指数阶</td><td>汉诺塔</td></tr>
  <tr><td>O(n!)</td><td>阶乘阶</td><td>全排列</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">常见复杂度比较（必记）</span>
  <p>O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)<br/>
  对数阶的底数不影响大O（O(log₂n) = O(log₁₀n)，因为差一个常数）。</p>
</div>
<h3 class="sub">三、时间复杂度分析例题</h3>
<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body"><code>for(i=1; i<n; i*=2) { ... }</code> 每次i乘2，循环log₂n次 → <strong>O(log n)</strong></div></div>
  <div class="step"><div class="step-num">例2</div><div class="step-body"><code>for(i=0; i<n; i++) for(j=i; j<n; j++) { ... }</code> 内层执行n-i次，总次数n+(n-1)+...+1=n(n+1)/2 → <strong>O(n²)</strong></div></div>
  <div class="step"><div class="step-num">例3</div><div class="step-body"><code>int f(int n){ if(n<=1) return 1; return f(n-1)+f(n-2); }</code> 递归斐波那契，每层分2支，深度n → <strong>O(2ⁿ)</strong></div></div>
</div>
<h3 class="sub">四、空间复杂度</h3>
<p><strong>空间复杂度</strong>衡量算法运行所需的额外存储空间。递归的空间复杂度包含递归调用栈的深度。</p>
<div class="callout warn">
  <span class="callout-title">考试注意</span>
  <p>① 只看最高阶项，忽略系数和低阶项——O(3n²+2n) = O(n²)；② O(log n)的底数不写，因为差常数倍；③ 递归的时间复杂度要看递归树；④ 空间复杂度主要看额外数组/递归栈。</p>
</div>
`},
  ],
  hotspots: [
    { title:"时间复杂度分析", desc:"给定代码求O——循环、递归的复杂度计算", lvl:"h" },
    { title:"逻辑结构vs存储结构", desc:"线性/集合/树/图 vs 顺序/链式/索引/散列", lvl:"h" },
    { title:"复杂度排序", desc:"O(1)<O(logn)<O(n)<O(nlogn)<O(n²)<O(2ⁿ)", lvl:"m" },
    { title:"数据结构三要素", desc:"逻辑结构+存储结构+运算", lvl:"m" },
    { title:"算法五特性", desc:"有穷/确定/可行/输入/输出", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-concept", q:"数据结构的三要素包括以下哪一项？", options:["逻辑结构、存储结构、数据的运算","数据的逻辑结构、存储结构、数据类型","数据元素、数据项、数据对象","集合、线性结构、树形结构"], answer:0, explain:"数据结构的三要素是逻辑结构、存储结构（物理结构）和数据的运算。数据元素、数据项、数据对象是数据相关的基本概念，不属于三要素；集合、线性结构、树形结构只是四种逻辑结构中的三种。" },
  { type:"choice", sec:"sec-storage", q:"下列各项中，属于数据的存储结构（物理结构）的是？", options:["线性结构","树形结构","顺序存储","图状结构"], answer:2, explain:"存储结构有顺序存储、链式存储、索引存储、散列存储四种。线性结构、树形结构、图状结构均属于逻辑结构，与存储方式无关。存储结构关注的是数据元素在计算机中的存放方式及关系的表示。" },
  { type:"tf", sec:"sec-concept", q:"数据元素是数据的最小单位。", options:["正确","错误"], answer:1, explain:"错误。数据项才是数据的最小单位，不可分割；数据元素是数据的基本单位，在程序中作为一个整体处理，一个数据元素可由若干数据项组成。例如一个学生记录是一个数据元素，而学号、姓名等是其中的数据项。" },
  { type:"choice", sec:"sec-complexity", q:"算法的五个特性中，不包括以下哪一项？", options:["有穷性","确定性","健壮性","可行性"], answer:2, explain:"算法的五个特性是有穷性、确定性、可行性、输入和输出。健壮性指算法对非法输入能适当反应或处理，是好的算法设计应追求的目标，但不属于算法必须满足的五个基本特性之一。" },
  { type:"choice", sec:"sec-complexity", q:"下列时间复杂度从小到大排序正确的是？", options:["O(log n) < O(n) < O(n log n) < O(n²)","O(n) < O(log n) < O(n log n) < O(n²)","O(log n) < O(n log n) < O(n) < O(n²)","O(1) < O(n) < O(log n) < O(n²)"], answer:0, explain:"常见复杂度递增顺序为 O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)。B 项 O(n) 应排在 O(log n) 之后；C 项 O(n log n) 应排在 O(n) 之后；D 项 O(log n) 应排在 O(n) 之前，故仅 A 正确。" },
  { type:"choice", sec:"sec-complexity", q:"设 n 为正整数，分析程序段 for(i=1; i<n; i*=2) 中循环体的执行次数，其时间复杂度为？", options:["O(n)","O(log n)","O(n²)","O(n log n)"], answer:1, explain:"循环变量 i 从 1 开始，每次乘以 2，取值依次为 1、2、4、…、2^k，当 2^k ≥ n 时停止，循环次数 k = log₂n，故时间复杂度为 O(log n)。这是典型的对数阶循环结构。" },
  { type:"choice", sec:"sec-complexity", q:"程序段 for(i=0; i<n; i++) for(j=i; j<n; j++) 的总执行次数为 n+(n-1)+…+1，其时间复杂度为？", options:["O(n)","O(n log n)","O(n²)","O(2ⁿ)"], answer:2, explain:"总执行次数 n+(n-1)+…+1 = n(n+1)/2。按大 O 记号只取最高阶项并忽略系数和低阶项，得 O(n²)。嵌套循环中内层循环次数随外层变化时，需先求和再取最高阶项。" },
  { type:"tf", sec:"sec-complexity", q:"O(log₂n) 与 O(log₁₀n) 表示同一个时间复杂度。", options:["正确","错误"], answer:0, explain:"正确。由换底公式 log₂n = log₁₀n / log₁₀2，二者仅相差常数倍 log₁₀2，而大 O 记号忽略常数因子，故 O(log₂n) = O(log₁₀n) = O(log n)。因此通常将底数省略，统一记为 O(log n)。" },
] }.questions });
