window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ml02"] = Object.assign({
  meta: { title: "第二章 矩阵", subtitle: "线性代数 · 考研数学一" },
  sections: [
    {
      id: "sec-basic",
      num: "2.1",
      title: "矩阵的概念与运算",
      kicker: "基础",
      lead: "矩阵的加法、数乘、乘法与转置是矩阵运算的基石，其中乘法的不交换性是高频易错点。",
      body: `
<h3 class="sub">一、矩阵的基本运算</h3>
<p>记 <code class="inline">A=(a<sub>ij</sub>)<sub>m×n</sub></code>，主要运算如下：</p>
<ul class="fancy">
<li><b>加法</b>：同型矩阵对应元素相加，<code class="inline">A+B=(a<sub>ij</sub>+b<sub>ij</sub>)</code>，满足交换、结合律。</li>
<li><b>数乘</b>：<code class="inline">kA=(ka<sub>ij</sub>)</code>。</li>
<li><b>乘法</b>：A 为 m×s、B 为 s×n 时 AB 为 m×n，<code class="inline">(AB)<sub>ij</sub>=Σa<sub>ik</sub>b<sub>kj</sub></code>，口诀“中间相同，首尾定维”。</li>
</ul>
<div class="callout warn"><b>易错</b>：乘法一般<b>不满足交换律</b>，<code class="inline">AB≠BA</code>；由 <code class="inline">AB=0</code> 推不出 <code class="inline">A=0</code> 或 <code class="inline">B=0</code>；消去律不成立。</div>

<h4 class="sub">转置与重要公式</h4>
<p>转置 <code class="inline">A<sup>T</sup></code> 即行列互换（<code class="inline">A<sup>T</sup>=A</code> 对称、<code class="inline">A<sup>T</sup>=-A</code> 反对称）。关键公式：<code class="inline">(A<sup>T</sup>)<sup>T</sup>=A</code>、<code class="inline">(A+B)<sup>T</sup>=A<sup>T</sup>+B<sup>T</sup></code>、<code class="inline">(AB)<sup>T</sup>=B<sup>T</sup>A<sup>T</sup></code>、<code class="inline">(A<sup>-1</sup>)<sup>T</sup>=(A<sup>T</sup>)<sup>-1</sup></code>。</p>
`
    },
    {
      id: "sec-inverse",
      num: "2.2",
      title: "逆矩阵",
      kicker: "重点",
      lead: "逆矩阵通过伴随矩阵法或初等变换法求解，可逆的充要条件为 |A|≠0。",
      body: `
<h3 class="sub">二、逆矩阵及其求法</h3>
<p>对 n 阶方阵 A，若存在 B 使 <code class="inline">AB=BA=E</code>，则 A 可逆且 <code class="inline">B=A<sup>-1</sup></code>；可逆充要条件为 <code class="inline">|A|≠0</code>。</p>
<table class="cmp">
<tr><th>方法</th><th>做法</th><th>适用</th></tr>
<tr><td>伴随矩阵法</td><td>A<sup>-1</sup>=(1/|A|)·A<sup>*</sup></td><td>低阶(≤3)或抽象矩阵</td></tr>
<tr><td>初等变换法</td><td>(A|E) 仅行变换→(E|A<sup>-1</sup>)</td><td>高阶具体矩阵</td></tr>
</table>
<div class="solution">
<p><b>例题</b>：求 A=[[1,2],[3,4]] 的逆。</p>
<div class="step"><b>步骤1</b>：<code class="inline">|A|=1·4-2·3=-2≠0</code>，故可逆。</div>
<div class="step"><b>步骤2</b>：余子式 <code class="inline">A<sub>11</sub>=4,A<sub>12</sub>=-3,A<sub>21</sub>=-2,A<sub>22</sub>=1</code>，转置得 <code class="inline">A<sup>*</sup>=[[4,-2],[-3,1]]</code>。</div>
<div class="step"><b>步骤3</b>：<code class="inline">A<sup>-1</sup>=(-1/2)·A<sup>*</sup>=[[-2,1],[1.5,-0.5]]</code>，可验 <code class="inline">AA<sup>-1</sup>=E</code>。</div>
</div>

<h3 class="sub">三、伴随矩阵的性质</h3>
<p>伴随矩阵 <code class="inline">A<sup>*</sup></code> 由代数余子式按“行变列”转置而成，优先用 <code class="inline">A<sup>*</sup>=|A|·A<sup>-1</sup></code> 转化求解。</p>
<table class="cmp">
<tr><th>性质</th><th>公式</th></tr>
<tr><td>定义式</td><td>AA<sup>*</sup>=A<sup>*</sup>A=|A|E</td></tr>
<tr><td>关键关系</td><td>A<sup>*</sup>=|A|A<sup>-1</sup></td></tr>
<tr><td>行列式</td><td>|A<sup>*</sup>|=|A|<sup>n-1</sup></td></tr>
<tr><td>秩</td><td>r(A<sup>*</sup>)=n,1,0 对应 r(A)=n,n-1,≤n-2</td></tr>
</table>
<div class="callout tip"><b>技巧</b>：遇 <code class="inline">A<sup>*</sup></code> 即用 <code class="inline">A<sup>*</sup>=|A|A<sup>-1</sup></code> 转化，可简化运算。</div>
`
    },
    {
      id: "sec-elementary",
      num: "2.3",
      title: "初等变换与初等矩阵",
      kicker: "重点",
      lead: "初等变换是矩阵求解的通用工具，"左行右列"是连接初等变换与初等矩阵乘法的关键法则。",
      body: `
<h3 class="sub">五、初等矩阵与初等变换</h3>
<p>单位阵 E 经<b>一次</b>初等变换所得矩阵称为初等矩阵，共三类：交换 <code class="inline">E(i,j)</code>、倍乘 <code class="inline">E(i(k))</code>、倍加 <code class="inline">E(ij(k))</code>。</p>
<div class="callout key"><b>核心结论</b>：对 A 作<b>行</b>(列)初等变换等价于左(右)乘相应初等矩阵，口诀“左行右列”。初等矩阵均可逆，其逆仍为同类初等矩阵。</div>
`
    },
    {
      id: "sec-rank",
      num: "2.4",
      title: "矩阵的秩",
      kicker: "重点",
      lead: "矩阵的秩是刻画矩阵非零子式最高阶数的核心指标，初等变换不改变秩。",
      body: `
<h3 class="sub">四、矩阵的秩</h3>
<p>A 中非零子式的最高阶数称为秩 <code class="inline">r(A)</code>。<b>初等变换不改变秩</b>，常用行变换把 A 化为阶梯形，非零行的行数即为秩。</p>
<ul class="fancy">
<li><code class="inline">0≤r(A<sub>m×n</sub>)≤min(m,n)</code>，<code class="inline">r(A<sup>T</sup>)=r(A)</code>，<code class="inline">r(kA)=r(A)</code>(k≠0)</li>
<li><code class="inline">r(A+B)≤r(A)+r(B)</code>，<code class="inline">r(AB)≤min(r(A),r(B))</code></li>
<li><code class="inline">AB=0</code> 时 <code class="inline">r(A)+r(B)≤n</code>（n 为列数）</li>
</ul>
`
    },
    {
      id: "sec-block",
      num: "2.5",
      title: "分块矩阵",
      kicker: "提高",
      lead: "分块矩阵把大矩阵拆成子块运算，分块对角阵的逆与行列式可逐块处理。",
      body: `
<h3 class="sub">六、分块矩阵</h3>
<p>用横竖线把矩阵分为若干子块、以子块为元素即分块矩阵，规则：</p>
<ol class="fancy">
<li><b>加法</b>：同型且同分法，对应子块相加。</li>
<li><b>乘法</b>：要求“中间分块相同”，A 的列分法须与 B 的行分法一致。</li>
<li><b>转置</b>：先转置各子块，再整体转置分块结构。</li>
</ol>
<div class="callout tip"><b>常用结论</b>：分块对角阵的逆为各对角块逆的组合，行列式为各块之积。如 <code class="inline">A=[[P,0],[0,Q]]</code> 则 <code class="inline">|A|=|P||Q|</code>，<code class="inline">A<sup>-1</sup>=[[P<sup>-1</sup>,0],[0,Q<sup>-1</sup>]]</code>。</div>
`
    }
  ],
  hotspots: [
    { title: "伴随矩阵核心公式", desc: "AA*=A*A=|A|E 与 A*=|A|A⁻¹ 是解题钥匙", lvl: "h" },
    { title: "矩阵乘法不交换", desc: "AB≠BA，由 AB=0 推不出 A=0 或 B=0", lvl: "h" },
    { title: "初等变换求逆", desc: "(A|E) 仅行变换化为 (E|A⁻¹)，切勿混用列变换", lvl: "m" },
    { title: "初等矩阵左行右列", desc: "行变换左乘、列变换右乘对应的初等矩阵", lvl: "h" },
    { title: "秩的关键不等式", desc: "AB=0 时 r(A)+r(B)≤n；r(AB)≤min(r(A),r(B))", lvl: "m" },
    { title: "伴随矩阵的秩", desc: "r(A*)=n,1,0 分别对应 r(A)=n,n-1,≤n-2", lvl: "m" },
    { title: "分块对角矩阵", desc: "逆与行列式均可对各子块分别处理", lvl: "l" }
  ],
  mindmap: ""
}, { quiz: { questions: [
  {
    type: "choice",
    sec: "sec-inverse",
    q: "设矩阵 A = [[1,2],[3,4]]，利用伴随矩阵法 A⁻¹ = A*/|A| 求 A⁻¹，正确结果为：",
    options: [
      "[[2,-1],[-3/2,1/2]]",
      "[[4,-2],[-3,1]]",
      "[[-2,1],[3/2,-1/2]]",
      "[[-4,2],[3,-1]]"
    ],
    answer: 2,
    explain: "先求行列式 |A| = 1·4 - 2·3 = -2。对二阶矩阵，伴随矩阵 A* 的法则是主对角元互换、副对角元变号，故 A* = [[4,-2],[-3,1]]。由 A⁻¹ = A*/|A| 得 A⁻¹ = (1/-2)·[[4,-2],[-3,1]] = [[-2,1],[3/2,-1/2]]，可验证 A·A⁻¹ = I。第一个选项漏掉了 |A| 的负号得到 -A⁻¹，第二个选项写成 A* 而未除以 |A|。"
  },
  {
    type: "choice",
    sec: "sec-inverse",
    q: "用初等行变换求可逆矩阵 A 的逆矩阵时，应构造分块矩阵并对其施行初等行变换，使其化为：",
    options: [
      "[A | I] → [I | A⁻¹]",
      "[A | I] → [A⁻¹ | I]",
      "[I | A] → [A⁻¹ | I]",
      "[A | A] → [I | A⁻¹]"
    ],
    answer: 0,
    explain: "初等变换法求逆：构造 n×2n 的分块矩阵 [A | I]，对其仅施行初等行变换，当左半部分 A 化为单位阵 I 时，右半部分 I 同步化为 A⁻¹，即 [A | I] → [I | A⁻¹]。注意此处只能用行变换，若改用列变换则左右两侧同时改变，无法在右半部分得到 A⁻¹。"
  },
  {
    type: "choice",
    sec: "sec-inverse",
    q: "设 A 为 3 阶矩阵且 |A| = 2，则其伴随矩阵的行列式 |A*| = ？",
    options: ["2", "4", "8", "1/2"],
    answer: 1,
    explain: "由伴随矩阵性质 A* = |A|·A⁻¹（A 可逆时成立），取行列式得 |A*| = ||A|·A⁻¹| = |A|^n · |A⁻¹| = |A|^n · (1/|A|) = |A|^(n-1)。这里 n = 3，故 |A*| = |A|² = 2² = 4。"
  },
  {
    type: "tf",
    sec: "sec-inverse",
    q: "对任意 n 阶方阵 A（不要求 A 可逆），均有 A·A* = A*·A = |A|·I 成立。",
    options: ["正确", "错误"],
    answer: 0,
    explain: "这是伴随矩阵最基本的一条性质，对任意 n 阶方阵 A 都成立，并不要求 A 可逆。当 A 可逆时，由 A·A* = |A|·I 两边右乘 A⁻¹ 即得 A* = |A|·A⁻¹；当 A 不可逆时该等式依然成立，只是此时不能用 A⁻¹ 来表达 A*。"
  },
  {
    type: "choice",
    sec: "sec-rank",
    q: "用初等行变换求矩阵 A = [[1,2,3],[2,4,6],[1,1,1]] 的秩，结果为：",
    options: ["1", "2", "3", "0"],
    answer: 1,
    explain: "对 A 施行初等行变换：第二行减去第一行的 2 倍得 [0,0,0]（因第二行恰为第一行的 2 倍）；第三行减去第一行得 [0,-1,-2]。化为 [[1,2,3],[0,-1,-2],[0,0,0]]，非零行数为 2，故秩(A) = 2。"
  },
  {
    type: "choice",
    sec: "sec-elementary",
    q: "设 E 是由单位阵交换第 i、j 两行所得的初等矩阵，A 为 n 阶矩阵，则乘积 E·A 表示对 A 施行了：",
    options: [
      "交换第 i、j 两列",
      "交换第 i、j 两行",
      "将第 i 行加到第 j 行",
      "将第 i 列加到第 j 列"
    ],
    answer: 1,
    explain: "初等矩阵与初等变换的关系是“左行右列”：用一个初等矩阵左乘 A，等价于对 A 施行与该初等矩阵对应的初等行变换；右乘则等价于初等列变换。E 由单位阵交换第 i、j 两行得到，故 E·A 表示对 A 交换第 i、j 两行。"
  },
  {
    type: "tf",
    sec: "sec-elementary",
    q: "对矩阵 A 施行一次初等行变换等价于对 A 左乘一个初等矩阵，施行一次初等列变换也等价于对 A 左乘一个初等矩阵。",
    options: ["正确", "错误"],
    answer: 1,
    explain: "前半句正确，后半句错误。根据“左行右列”法则，初等行变换对应左乘初等矩阵，而初等列变换对应右乘初等矩阵。题中将初等列变换也说成左乘，故该命题错误。"
  },
  {
    type: "choice",
    sec: "sec-block",
    q: "设分块矩阵 M = [[A, O],[C, B]]，其中 A、B 均为方阵，O 为零矩阵，则行列式 |M| = ？",
    options: ["|A|·|B|", "|A|·|B| + |C|", "|A| + |B|", "|A|·|B| - |C|"],
    answer: 0,
    explain: "M 为分块下三角矩阵（右上角分块为零）。分块三角矩阵的行列式等于各对角块行列式之积，与左下角分块 C 无关，故 |M| = |A|·|B|。该结论可由拉普拉斯展开，或对 A、B 分别做行（列）变换将 M 化为准对角形式得出。"
  }
] }.questions });
