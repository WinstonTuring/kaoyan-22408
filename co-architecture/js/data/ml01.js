window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ml01"] = Object.assign({
  meta: { title: "第一章 行列式", subtitle: "线性代数 · 考研数学一" },
  sections: [
    {
      id: "sec-def",
      num: "1.1",
      title: "行列式的定义",
      kicker: "基础",
      lead: "n 阶行列式是取自不同行、不同列元素乘积的代数和，共 n! 项，是后续性质与展开定理的起点。",
      body: `<h3 class="sub">1.1.1 行列式的定义</h3>
<p>n 阶行列式是取自不同行、不同列的 n 个元素乘积的代数和，共 <code class="inline">n!</code> 项。一般项为 <code class="inline">(-1)^t · a_{1,j_1}·a_{2,j_2}·…·a_{n,j_n}</code>，其中 t 是列下标排列 (j_1, j_2, …, j_n) 的逆序数。</p>
<div class="callout key">
<strong>记忆口诀：</strong>"不同行不同列，符号看逆序"，每项恰好取每行每列各一个元素。
</div>
<h4 class="sub">低阶速算对照</h4>
<table class="cmp">
<caption>低阶行列式速算</caption>
<thead><tr><th>阶数</th><th>方法</th><th>项数</th></tr></thead>
<tbody>
<tr><td>二阶</td><td>主对角线积减副对角线积，即 ad−bc</td><td>2</td></tr>
<tr><td>三阶</td><td>沙漏法则：三条主对角线之和减三条副对角线之和</td><td>6</td></tr>
<tr><td>四阶及以上</td><td>不再适用对角线法则，须用性质化简或展开定理</td><td>n!</td></tr>
</tbody>
</table>`
    },
    {
      id: "sec-prop",
      num: "1.2",
      title: "行列式的性质",
      kicker: "重点",
      lead: "熟练运用行列式性质可把复杂行列式化为三角形式，是大规模化简计算的核心工具。",
      body: `<h3 class="sub">1.1.2 行列式的性质</h3>
<p>熟练运用性质可大幅简化计算：</p>
<ol class="fancy">
<li><strong>转置不变：</strong><code class="inline">|A^T| = |A|</code>，故对行成立的性质对列同样成立。</li>
<li><strong>行变换：</strong>对换两行(列)行列式变号；某行(列)乘以 k，行列式也乘以 k。</li>
<li><strong>提取公因子：</strong>某行(列)所有元素含公因子 k，可提到行列式外。</li>
<li><strong>倍加不变：</strong>某行(列)加上另一行(列)的 k 倍，行列式值不变。</li>
<li><strong>两行成比例：</strong>行列式为 0。</li>
</ol>
<div class="callout warn">
<strong>易错点：</strong>对换一次只变一次号；提取公因子时 k 须乘到该行"每个"元素上，而非只乘其中一个。
</div>`
    },
    {
      id: "sec-expand",
      num: "1.3",
      title: "展开定理",
      kicker: "重点",
      lead: "行列式等于任一行(列)元素与其代数余子式乘积之和，是高阶行列式降阶的核心手段。",
      body: `<h3 class="sub">1.1.3 展开定理</h3>
<p>行列式等于任一行(列)各元素与其对应代数余子式乘积之和：</p>
<p><code class="inline">|A| = a_{i1}A_{i1} + a_{i2}A_{i2} + … + a_{in}A_{in}</code>（按第 i 行展开）</p>
<p>其中 <code class="inline">A_{ij} = (-1)^{i+j} M_{ij}</code>，M_{ij} 为余子式（划去第 i 行第 j 列后所得）。</p>
<div class="callout tip">
<strong>技巧：</strong>展开前先用倍加变换把某行(列)化为只剩一个非零元，再按该行(列)展开，可避免高阶运算。
</div>
<div class="solution">
<div class="q">设 D = |1 2 0 0; 3 4 1 0; 0 1 2 0; 0 0 1 3|，求 D。</div>
<ol>
<li><span class="step">第一步：</span>第 1 行乘 −3 加到第 2 行，得 |1 2 0 0; 0 −2 1 0; 0 1 2 0; 0 0 1 3|。</li>
<li><span class="step">第二步：</span>按第 1 列展开，降为三阶 |−2 1 0; 1 2 0; 0 1 3|。</li>
<li><span class="step">第三步：</span>按第 3 列展开，得 3·((−2)·2 − 1·1) = 3·(−5) = −15，故 D = −15。</li>
</ol>
</div>`
    },
    {
      id: "sec-cramer",
      num: "1.4",
      title: "克莱姆法则",
      kicker: "理论",
      lead: "克莱姆法则用行列式之商给出线性方程组唯一解，是连接行列式与方程组的桥梁。",
      body: `<h3 class="sub">1.1.4 克莱姆法则</h3>
<p>对于 n 个方程 n 个未知量的线性方程组 Ax = b，若 <code class="inline">|A| ≠ 0</code>，则存在唯一解 <code class="inline">x_j = D_j / D</code>，其中 D = |A|，D_j 为把 A 的第 j 列换成常数列 b 后所得行列式。</p>
<ul class="fancy">
<li>齐次方程组 Ax = 0 有非零解 ⟺ <code class="inline">|A| = 0</code>。</li>
<li><code class="inline">|A| ≠ 0</code> 时，齐次方程组只有零解。</li>
</ul>
<div class="callout warn">
<strong>局限：</strong>克莱姆法则需计算 n+1 个行列式，计算量大，主要用于理论推导，实际求解多用初等变换。
</div>`
    },
    {
      id: "sec-special",
      num: "1.5",
      title: "特殊行列式计算",
      kicker: "提高",
      lead: "箭形、分块、范德蒙等特殊结构行列式有固定套路，是考试中的高频计算题型。",
      body: `<h3 class="sub">1.1.5 特殊行列式计算</h3>
<table class="cmp">
<thead><tr><th>类型</th><th>特征</th><th>解法</th></tr></thead>
<tbody>
<tr><td>箭形(爪形)</td><td>首行首列非零，其余仅主对角线非零</td><td>用第 1 列消去首行后按行展开</td></tr>
<tr><td>分块行列式</td><td>形如对角块或上(下)三角块</td><td><code class="inline">|A 0; 0 C| = |A|·|C|</code></td></tr>
<tr><td>范德蒙行列式</td><td>第 i 行元素为 x_i 的升幂</td><td><code class="inline">∏(x_i − x_j)，i>j</code></td></tr>
</tbody>
</table>
<div class="callout key">
<strong>范德蒙公式：</strong>V_n = (x_2−x_1)(x_3−x_1)…(x_n−x_1)(x_3−x_2)…(x_n−x_{n-1})，即所有"后项减前项"的连乘积。
</div>`
    }
  ],
  hotspots: [
    { title: "n! 项的符号判定", desc: "每项符号由列排列逆序数的奇偶性决定，牢记 (-1)^t。", lvl: "h" },
    { title: "转置性质", desc: "|A^T| = |A|，行的性质对列同样适用，行列可灵活转换。", lvl: "h" },
    { title: "展开定理与代数余子式", desc: "按零最多的行(列)展开，注意 A_{ij} 的符号 (-1)^{i+j}。", lvl: "h" },
    { title: "克莱姆法则适用条件", desc: "前提 |A|≠0；齐次有非零解 ⟺ |A|=0。", lvl: "h" },
    { title: "范德蒙行列式", desc: "结果为所有 x_i−x_j (i>j) 的连乘积，是高频考点。", lvl: "h" },
    { title: "分块行列式乘法", desc: "块对角或块三角行列式等于各对角块行列式之积。", lvl: "h" },
    { title: "箭形行列式化简", desc: "利用首列(行)消去第一行(列)的非零元，再降阶展开。", lvl: "h" }
  ],
  mindmap: ""
}, { quiz: { questions: [
  { type:"choice", sec:"sec-def", q:"4 阶行列式展开式中，项 a14·a23·a32·a41 的符号是？",
    options:["正号","负号","由行排列决定","无法确定"], answer:0,
    explain:"n 阶行列式一般项为 (-1)^t·a1j1·a2j2·…·anjn，其中 t 是列下标排列 (j1,j2,…,jn) 的逆序数。本题列排列为 (4,3,2,1)，其逆序数 t=3+2+1=6 为偶数，故 (-1)^6=+1，符号为正。注意在行下标按自然顺序排列时，符号仅由列排列的逆序数决定。" },
  { type:"choice", sec:"sec-prop", q:"设 A 为 3 阶矩阵且 |A|=2，将 A 的每一行都乘以 2 得到矩阵 B，则 |B| 等于？",
    options:["4","8","16","32"], answer:2,
    explain:"行列式性质：某一行(列)乘以常数 k，行列式值也乘以 k。3 阶行列式有 3 行，每行都乘以 2，共提取因子 2 的 3 次方等于 8，故 |B|=2^3·|A|=8×2=16。易错点：是每行分别乘以 k（共乘 n 次得 k 的 n 次方），而非整体只乘一次。" },
  { type:"choice", sec:"sec-expand", q:"设 D=|aij| 为 4 阶行列式，Aij 为元素 aij 的代数余子式，下列等式正确的是？",
    options:["ai1·Aj1+ai2·Aj2+ai3·Aj3+ai4·Aj4=D（i≠j）","a1j·A1j+a2j·A2j+a3j·A3j+a4j·A4j=D","ai1·Ai1+ai2·Ai2+ai3·Ai3+ai4·Ai4=0","a1j·A1j+a2j·A2j+a3j·A3j+a4j·A4j=0"], answer:1,
    explain:"展开定理：行列式等于任一行(列)各元素与其自身代数余子式乘积之和，即按第 i 行或第 j 列展开都等于 D。选项 B 正是按第 j 列展开，等于 D，正确。当 i≠j 时，ai1·Aj1+…+ain·Ajn=0（异行代数余子式之和为零），故 A 错；按自身行展开应等于 D 而非 0，故 C、D 错。" },
  { type:"choice", sec:"sec-cramer", q:"设 A 为 n 阶矩阵，齐次线性方程组 Ax=0 有非零解的充分必要条件是？",
    options:["|A|≠0","|A|=0","A=O（零矩阵）","n=1"], answer:1,
    explain:"由克莱姆法则，齐次方程组 Ax=0 当 |A|≠0 时只有唯一零解；反之，有非零解当且仅当 |A|=0，即系数矩阵奇异(不可逆)。这是行列式应用于方程组解判定的核心结论，注意 |A|=0 是非零解存在的充要条件，而非仅仅是 A 为零矩阵。" },
  { type:"choice", sec:"sec-special", q:"3 阶范德蒙行列式 V=|1 1 1; x1 x2 x3; x1^2 x2^2 x3^2| 的值等于？",
    options:["(x1-x2)(x1-x3)(x2-x3)","(x2-x1)(x3-x1)(x3-x2)","(x1-x2)(x3-x2)(x3-x1)","(x2-x1)(x1-x3)(x3-x2)"], answer:1,
    explain:"n 阶范德蒙行列式 Vn=连乘积((xi-xj)，其中 i>j)，即所有下标大者减下标小者的连乘积。3 阶时 (i,j) 取 (2,1)、(3,1)、(3,2)，得 V=(x2-x1)(x3-x1)(x3-x2)，故选 B。记忆口诀：后项减前项的连乘积，下标顺序统一为 i>j。" },
  { type:"choice", sec:"sec-special", q:"设 A、B 分别为 m 阶、n 阶矩阵，分块对角行列式 |A 0; 0 B| 等于？",
    options:["|A|+|B|","|A|-|B|","|A|·|B|","|A|/|B|"], answer:2,
    explain:"分块对角(或块上、下三角)行列式等于各对角块行列式之积：|A 0; 0 B|=|A|·|B|，同理 |A C; 0 B|=|A|·|B|、|A 0; D B|=|A|·|B|。只有非对角块不全为零(如 |A C; D B|)时才不能简单拆分。这是特殊行列式计算的高频公式。" },
  { type:"tf", sec:"sec-prop", q:"若行列式中有两行(列)的对应元素成比例，则该行列式等于 0。", options:["正确","错误"], answer:0,
    explain:"正确。这是行列式的重要性质。若两行成比例，可提取比例因子后两行完全相同；而两行相同的行列式必为 0（对换这两行，一方面行列式变号，另一方面又因两行相同而值不变，故 D=-D，得 D=0）。推论：两行相同、两行成比例、某行全为零时，行列式均为 0。" },
  { type:"tf", sec:"sec-prop", q:"将行列式某一行(列)乘以非零常数 k 后加到另一行(列)上，行列式的值不变。", options:["正确","错误"], answer:0,
    explain:"正确。这是行列式的倍加不变性质。由可加性(某行可拆为两行之和)结合两行成比例行列式为 0 可证：把第 j 行的 k 倍加到第 i 行，新增部分是两行成比例的行列式，值为 0，故原行列式不变。这是化简行列式(造零元、化为三角)最常用的操作。注意是加到另一行，原行不变；若误为某行直接乘 k，则行列式会乘 k。" },
] }.questions });
