window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ml03"] = Object.assign({
  meta: { title: "第三章 向量与线性方程组", subtitle: "线性代数 · 考研数学一" },
  sections: [
    {
      id: "sec-rel",
      num: "1.1",
      title: "线性相关与线性无关",
      kicker: "重点",
      lead: "向量组线性相关性的定义与秩判定法",
      body: `<h3 class="sub">一、定义</h3>
<p>设 <code class="inline">α₁, α₂, …, αₘ</code> 为 <code class="inline">n</code> 维向量组，若存在<strong>不全为零</strong>的数 <code class="inline">k₁, k₂, …, kₘ</code> 使</p>
<p class="center"><code class="inline">k₁α₁ + k₂α₂ + … + kₘαₘ = 0</code></p>
<p>成立，则称该向量组<strong>线性相关</strong>；若仅当 <code class="inline">k₁ = k₂ = … = kₘ = 0</code> 时上式才成立，则称其<strong>线性无关</strong>。</p>

<h4 class="sub">直观理解</h4>
<ul class="fancy">
  <li>线性相关：至少有一个向量能被其余向量"凑"出来，存在"多余"的向量。</li>
  <li>线性无关：每个向量都"不可替代"，谁也代替不了谁。</li>
  <li>单个非零向量线性无关；含零向量的向量组必线性相关。</li>
  <li>部分相关 ⇒ 整体相关；整体无关 ⇒ 部分无关。</li>
</ul>

<h3 class="sub">二、秩判定法</h3>
<p>把向量按列排成矩阵 <code class="inline">A = (α₁, α₂, …, αₘ)</code>，做初等行变换化为阶梯形，非零行数即 <code class="inline">r(A)</code>。</p>
<table class="cmp">
  <tr><th>判定条件</th><th>结论</th><th>说明</th></tr>
  <tr><td><code class="inline">r(A) = m</code>（向量个数）</td><td>线性无关</td><td>满列秩</td></tr>
  <tr><td><code class="inline">r(A) < m</code></td><td>线性相关</td><td>有自由变量</td></tr>
  <tr><td><code class="inline">m > n</code>（个数＞维数）</td><td>必线性相关</td><td>快速判断</td></tr>
  <tr><td><code class="inline">m = n</code> 且 <code class="inline">|A| ≠ 0</code></td><td>线性无关</td><td>方阵满秩</td></tr>
</table>

<div class="callout key">等价命题：向量组线性相关 ⇔ 至少一个向量可由其余向量线性表出；线性无关 ⇔ 任一向量都不能由其余向量表出。</div>

<div class="callout warn">易错点：<code class="inline">m > n</code> 时向量个数超过维数，由"方程个数少于未知量个数必有非零解"知必线性相关，这是常考的快速判定技巧，不必再算秩。</div>

<h3 class="sub">三、例题</h3>
<div class="solution">
  <p class="q">判断 <code class="inline">α₁ = (1,1,1)ᵀ, α₂ = (1,2,3)ᵀ, α₃ = (1,3,6)ᵀ</code> 的线性相关性。</p>
  <div class="step"><span class="n">步骤1</span>按列排成矩阵 <code class="inline">A = (α₁, α₂, α₃)</code>，做初等行变换化为阶梯形。</div>
  <div class="step"><span class="n">步骤2</span>阶梯形有 3 个非零行，得 <code class="inline">r(A) = 3 = m</code>（向量个数）。</div>
  <div class="step"><span class="n">步骤3</span>秩等于向量个数，每个向量都"独立"。</div>
  <div class="step"><span class="n">结论</span>该向量组<strong>线性无关</strong>。</div>
</div>

<div class="callout tip">技巧：当 <code class="inline">m = n</code> 时，直接算行列式最快捷——非零则无关，为零则相关。</div>`
    },
    {
      id: "sec-rank",
      num: "1.2",
      title: "极大线性无关组与秩",
      kicker: "核心",
      lead: "极大无关组的定义、向量组秩及其求法",
      body: `<h3 class="sub">一、极大线性无关组</h3>
<p>设向量组 <code class="inline">T</code> 中有 <code class="inline">r</code> 个向量 <code class="inline">α₁, α₂, …, αᵣ</code> 满足：</p>
<ol class="fancy">
  <li>这 <code class="inline">r</code> 个向量本身<strong>线性无关</strong>；</li>
  <li><code class="inline">T</code> 中任一向量都可由这 <code class="inline">r</code> 个向量<strong>线性表出</strong>。</li>
</ol>
<p>则称这 <code class="inline">r</code> 个向量为 <code class="inline">T</code> 的一个<strong>极大线性无关组</strong>，<code class="inline">r</code> 称为向量组 <code class="inline">T</code> 的<strong>秩</strong>，记 <code class="inline">r(T)</code>。</p>

<div class="callout key">核心思想：极大无关组是向量组中"最精简的代表队"——既能保持无关，又能表出全部成员。极大无关组一般不唯一，但所含向量个数（即秩）唯一。</div>

<h4 class="sub">向量组秩与矩阵秩的关系</h4>
<table class="cmp">
  <tr><th>概念</th><th>含义</th><th>记号</th></tr>
  <tr><td>向量组秩</td><td>极大无关组含向量个数</td><td><code class="inline">r(α₁,…,αₘ)</code></td></tr>
  <tr><td>矩阵的秩</td><td>非零子式最高阶数 / 阶梯形非零行数</td><td><code class="inline">r(A)</code></td></tr>
  <tr><td>关系</td><td colspan="2">矩阵 <code class="inline">A</code> 的列向量组秩 = 行向量组秩 = <code class="inline">r(A)</code></td></tr>
</table>

<h3 class="sub">二、求极大无关组的方法</h3>
<p>对列向量组排成的矩阵 <code class="inline">A</code> 做初等<strong>行</strong>变换（切勿做列变换）化为阶梯形：</p>
<ul class="fancy">
  <li>主元所在列对应的<strong>原向量</strong>即构成一个极大无关组；</li>
  <li>非主元列可由主元列线性表出，表出系数直接从阶梯形中读出。</li>
</ul>

<div class="callout warn">易错点：行变换不改变列向量间的线性关系，所以求列向量组的秩与极大无关组只能用行变换。若误用列变换，列的位置被打乱，对应关系就错了。</div>

<h3 class="sub">三、例题</h3>
<div class="solution">
  <p class="q">求 <code class="inline">α₁=(1,1,1), α₂=(1,2,3), α₃=(2,3,4), α₄=(1,3,5)</code> 的极大无关组与秩。</p>
  <div class="step"><span class="n">步骤1</span>令 <code class="inline">A = (α₁,α₂,α₃,α₄)</code>，做初等行变换化为阶梯形。</div>
  <div class="step"><span class="n">步骤2</span>阶梯形主元在第 1、2 列，故 <code class="inline">r(A) = 2</code>，极大无关组取 <code class="inline">{α₁, α₂}</code>。</div>
  <div class="step"><span class="n">步骤3</span>由阶梯形读出 <code class="inline">α₃ = α₁ + α₂</code>，<code class="inline">α₄</code> 亦可由 <code class="inline">α₁, α₂</code> 表出。</div>
  <div class="step"><span class="n">结论</span>秩为 2，极大无关组为 <code class="inline">{α₁, α₂}</code>（也可选其它两个主元列对应的原向量）。</div>
</div>

<div class="callout tip">记忆：极大无关组"无关且能表出全部"，秩就是"最少需要几个代表"。求法口诀——"列向量，行变换，主元列即代表"。</div>`
    },
    {
      id: "sec-judge",
      num: "1.3",
      title: "线性方程组解的判定",
      kicker: "重点",
      lead: "用 r(A)、r(A|b) 与 n 判定解的存在性与个数",
      body: `<h3 class="sub">一、三大秩的对比</h3>
<p>对线性方程组 <code class="inline">Ax = b</code>（<code class="inline">A</code> 为 <code class="inline">m×n</code> 矩阵，<code class="inline">n</code> 为未知量个数），记 <code class="inline">r = r(A)</code>，<code class="inline">r̄ = r(A|b)</code> 为增广矩阵的秩。</p>
<table class="cmp">
  <tr><th>条件</th><th>解的情况</th><th>解的个数</th></tr>
  <tr><td><code class="inline">r(A) ≠ r(A|b)</code>，即 <code class="inline">r̄ = r + 1</code></td><td>无解</td><td>0 个</td></tr>
  <tr><td><code class="inline">r(A) = r(A|b) = n</code></td><td>唯一解</td><td>1 个</td></tr>
  <tr><td><code class="inline">r(A) = r(A|b) < n</code></td><td>无穷多解</td><td>∞（含 <code class="inline">n - r</code> 个自由变量）</td></tr>
</table>

<div class="callout key">齐次情形 <code class="inline">Ax = 0</code> 必有 <code class="inline">r(A) = r(A|0)</code>，所以总有零解。当 <code class="inline">r(A) < n</code> 时才有非零解（无穷多解）；<code class="inline">r(A) = n</code> 时只有零解。</div>

<h4 class="sub">判定流程</h4>
<ol class="fancy">
  <li>写出系数矩阵 <code class="inline">A</code> 与增广矩阵 <code class="inline">(A|b)</code>；</li>
  <li>对增广矩阵做初等行变换，同时读出 <code class="inline">r(A)</code> 与 <code class="inline">r(A|b)</code>；</li>
  <li>比较两个秩与 <code class="inline">n</code>，按上表下结论。</li>
</ol>

<div class="callout warn">易错点：务必先比 <code class="inline">r(A)</code> 与 <code class="inline">r(A|b)</code> 是否相等，再比与 <code class="inline">n</code> 的关系。若 <code class="inline">r(A) < r(A|b)</code>，直接判无解，不要再讨论唯一或无穷解。</div>

<h3 class="sub">二、例题</h3>
<div class="solution">
  <p class="q">讨论 <code class="inline">x₁ + x₂ + x₃ = 1, x₁ + 2x₂ + 3x₃ = a</code> 中参数 <code class="inline">a</code> 取何值时有解。</p>
  <div class="step"><span class="n">步骤1</span>写出增广矩阵 <code class="inline">(A|b)</code>，做行变换。</div>
  <div class="step"><span class="n">步骤2</span>化得 <code class="inline">r(A) = 2</code>；当 <code class="inline">a = 2</code> 时 <code class="inline">r(A|b) = 2</code>，否则 <code class="inline">r(A|b) = 3</code>。</div>
  <div class="step"><span class="n">步骤3</span><code class="inline">a = 2</code> 时 <code class="inline">r(A) = r(A|b) = 2 < 3 = n</code>，有无穷多解；<code class="inline">a ≠ 2</code> 时 <code class="inline">r(A) ≠ r(A|b)</code>，无解。</div>
  <div class="step"><span class="n">结论</span>当且仅当 <code class="inline">a = 2</code> 时方程组有解（无穷多解）。</div>
</div>

<div class="callout tip">含参方程组先化增广矩阵阶梯形，让参数出现在最后一行，"秩是否相等"往往取决于该行是否全为零。</div>`
    },
    {
      id: "sec-homo",
      num: "1.4",
      title: "齐次方程组 Ax=0 解的结构",
      kicker: "核心",
      lead: "基础解系的概念与通解 n−r(A) 个解向量",
      body: `<h3 class="sub">一、解的性质</h3>
<p>设 <code class="inline">Ax = 0</code>，<code class="inline">A</code> 为 <code class="inline">m×n</code> 矩阵，<code class="inline">r(A) = r</code>。</p>
<ul class="fancy">
  <li>解的线性组合仍是解（解空间对加法、数乘封闭）；</li>
  <li>零解 <code class="inline">x = 0</code> 恒为解；</li>
  <li>有非零解 ⇔ <code class="inline">r(A) < n</code>。</li>
</ul>

<h3 class="sub">二、基础解系</h3>
<p>设 <code class="inline">η₁, η₂, …, ηₜ</code> 是 <code class="inline">Ax = 0</code> 的一组解，若满足：</p>
<ol class="fancy">
  <li><code class="inline">η₁, η₂, …, ηₜ</code> 线性无关；</li>
  <li><code class="inline">Ax = 0</code> 的任一解都可由它们线性表出。</li>
</ol>
<p>则称其为 <code class="inline">Ax = 0</code> 的一个<strong>基础解系</strong>。基础解系就是解空间的极大线性无关组。</p>

<div class="callout key">核心公式：基础解系所含解向量个数为 <code class="inline">t = n − r(A)</code>。即"未知量个数减去系数矩阵的秩"。当 <code class="inline">r(A) = n</code> 时只有零解，基础解系不存在（或说含 0 个向量）。</div>

<table class="cmp">
  <tr><th>情形</th><th><code class="inline">r(A)</code> 与 <code class="inline">n</code></th><th>基础解系个数</th><th>解的情况</th></tr>
  <tr><td>只有零解</td><td><code class="inline">r(A) = n</code></td><td>0</td><td>唯一零解</td></tr>
  <tr><td>有非零解</td><td><code class="inline">r(A) < n</code></td><td><code class="inline">n − r(A)</code></td><td>无穷多解</td></tr>
</table>

<h3 class="sub">三、通解形式</h3>
<p class="center"><code class="inline">x = k₁η₁ + k₂η₂ + … + kₜηₜ</code>，其中 <code class="inline">k₁, …, kₜ</code> 为任意常数，<code class="inline">t = n − r(A)</code>。</p>

<h3 class="sub">四、求基础解系的步骤</h3>
<ol class="fancy">
  <li>对 <code class="inline">A</code> 做初等行变换化为行最简形；</li>
  <li>确定主元变量与 <code class="inline">n − r</code> 个自由变量；</li>
  <li>依次令一个自由变量为 1、其余为 0，回代求出对应解向量；</li>
  <li>得到的 <code class="inline">n − r</code> 个解向量即为基础解系。</li>
</ol>

<h3 class="sub">五、例题</h3>
<div class="solution">
  <p class="q">求 <code class="inline">x₁ + x₂ − x₃ = 0, x₁ − x₂ + x₃ = 0</code> 的基础解系与通解。</p>
  <div class="step"><span class="n">步骤1</span>系数矩阵 <code class="inline">A</code> 化行最简形，<code class="inline">r(A) = 2</code>，<code class="inline">n = 3</code>，自由变量 <code class="inline">n − r = 1</code> 个，取 <code class="inline">x₃</code> 自由。</div>
  <div class="step"><span class="n">步骤2</span>令 <code class="inline">x₃ = 1</code>，解得 <code class="inline">x₁ = 0, x₂ = 1</code>，得 <code class="inline">η₁ = (0, 1, 1)ᵀ</code>。</div>
  <div class="step"><span class="n">步骤3</span>基础解系含 1 个向量 <code class="inline">{η₁}</code>，线性无关且能表出全部解。</div>
  <div class="step"><span class="n">结论</span>通解 <code class="inline">x = k(0, 1, 1)ᵀ</code>，<code class="inline">k</code> 为任意常数。</div>
</div>

<div class="callout warn">易错点：基础解系必须"线性无关"。若令自由变量取相同值会得到线性相关的解，故一般让自由变量取"单位向量"形式以保证无关。</div>

<div class="callout tip">记忆口诀："齐次解空间，基础解系撑；个数 <code class="inline">n − r</code> 定，通解线性组合成。"</div>`
    },
    {
      id: "sec-nonhomo",
      num: "1.5",
      title: "非齐次方程组 Ax=b 解的结构",
      kicker: "核心",
      lead: "特解加基础解系的通解结构",
      body: `<h3 class="sub">一、解的结构定理</h3>
<p>设 <code class="inline">Ax = b</code> 有解，<code class="inline">η*</code> 为其一个<strong>特解</strong>，<code class="inline">η₁, η₂, …, ηₜ</code> 为对应齐次方程组 <code class="inline">Ax = 0</code> 的基础解系（<code class="inline">t = n − r(A)</code>），则 <code class="inline">Ax = b</code> 的<strong>通解</strong>为：</p>
<p class="center"><code class="inline">x = η* + k₁η₁ + k₂η₂ + … + kₜηₜ</code></p>
<p>即 <strong>非齐次通解 = 非齐次特解 + 齐次基础解系的线性组合</strong>。</p>

<div class="callout key">本质理解：非齐次方程的解集不是一个空间（不经过原点），而是把齐次解空间整体"平移"一个特解 <code class="inline">η*</code> 所得到的一个"仿射空间"。</div>

<h4 class="sub">解的几条重要性质</h4>
<ul class="fancy">
  <li>若 <code class="inline">η₁, η₂</code> 都是 <code class="inline">Ax = b</code> 的解，则 <code class="inline">η₁ − η₂</code> 是 <code class="inline">Ax = 0</code> 的解。</li>
  <li>若 <code class="inline">η*</code> 是 <code class="inline">Ax = b</code> 的解，<code class="inline">ξ</code> 是 <code class="inline">Ax = 0</code> 的解，则 <code class="inline">η* + ξ</code> 是 <code class="inline">Ax = b</code> 的解。</li>
  <li>非齐次解的线性组合一般不再是解，除非系数之和为 1。</li>
</ul>

<table class="cmp">
  <tr><th>对比项</th><th>齐次 <code class="inline">Ax = 0</code></th><th>非齐次 <code class="inline">Ax = b</code></th></tr>
  <tr><td>总有解？</td><td>是（零解恒在）</td><td>否，需 <code class="inline">r(A)=r(A|b)</code></td></tr>
  <tr><td>解集结构</td><td>解空间（过原点）</td><td>特解 + 解空间（不过原点）</td></tr>
  <tr><td>自由参数个数</td><td><code class="inline">n − r(A)</code></td><td><code class="inline">n − r(A)</code>（有解时）</td></tr>
  <tr><td>通解形式</td><td><code class="inline">Σkᵢηᵢ</code></td><td><code class="inline">η* + Σkᵢηᵢ</code></td></tr>
</table>

<h3 class="sub">二、求解步骤</h3>
<ol class="fancy">
  <li>对增广矩阵 <code class="inline">(A|b)</code> 做初等行变换化为行最简形，先判断是否有解；</li>
  <li>令自由变量全为 0，求出一个特解 <code class="inline">η*</code>；</li>
  <li>求对应齐次方程 <code class="inline">Ax = 0</code> 的基础解系 <code class="inline">η₁, …, ηₜ</code>；</li>
  <li>写出通解 <code class="inline">x = η* + k₁η₁ + … + kₜηₜ</code>。</li>
</ol>

<div class="callout warn">易错点：求特解时令自由变量全为 0；求基础解系时令自由变量取单位向量。两步用的是同一个行最简形，但自由变量的取值方式不同，切勿混淆。</div>

<h3 class="sub">三、例题</h3>
<div class="solution">
  <p class="q">求 <code class="inline">x₁ + x₂ + x₃ = 1, x₁ − x₂ + x₃ = 3</code> 的通解。</p>
  <div class="step"><span class="n">步骤1</span>对增广矩阵做行变换，<code class="inline">r(A) = r(A|b) = 2 < 3 = n</code>，有无穷多解，自由变量取 <code class="inline">x₃</code>。</div>
  <div class="step"><span class="n">步骤2</span>令 <code class="inline">x₃ = 0</code>，解得 <code class="inline">x₁ = 2, x₂ = −1</code>，特解 <code class="inline">η* = (2, −1, 0)ᵀ</code>。</div>
  <div class="step"><span class="n">步骤3</span>对应齐次方程令 <code class="inline">x₃ = 1</code>，得基础解系 <code class="inline">η₁ = (−1, 0, 1)ᵀ</code>。</div>
  <div class="step"><span class="n">结论</span>通解 <code class="inline">x = (2, −1, 0)ᵀ + k(−1, 0, 1)ᵀ</code>，<code class="inline">k</code> 为任意常数。</div>
</div>

<div class="callout tip">记忆：非齐次通解 = "一个具体解（特解）" + "齐次那套基础解系的任意组合"。求特解归零自由量，求基础解系取单位向量。</div>`
    }
  ],
  hotspots: [
    { title: "线性相关性的秩判定", desc: "列排矩阵求秩，r(A)=m 无关、r(A)<m 相关；m>n 必相关", lvl: "h" },
    { title: "极大无关组的求法", desc: "对列向量组只做行变换，主元列对应原向量即极大无关组", lvl: "h" },
    { title: "向量组秩=矩阵秩", desc: "矩阵列向量组秩与行向量组秩都等于 r(A)，沟通两个概念", lvl: "h" },
    { title: "解的判定三秩比较", desc: "r(A) 与 r(A|b) 是否相等决定有无解，再与 n 比较决定唯一或无穷", lvl: "h" },
    { title: "基础解系个数 n−r(A)", desc: "齐次 Ax=0 的基础解系恰含 n−r(A) 个线性无关解向量", lvl: "h" },
    { title: "非齐次解的结构", desc: "通解=特解+齐次基础解系线性组合，η* 加 kᵢηᵢ", lvl: "h" },
    { title: "解的差是齐次解", desc: "两个非齐次解之差 η₁−η₂ 必为 Ax=0 的解，常用于抽象题", lvl: "h" }
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-rel", q:"下列关于向量组线性相关性的说法，正确的是：", options:["若向量组所含向量个数大于其维数，则该向量组线性无关","任何含零向量的向量组都线性相关","线性相关的向量组中每一向量都能由其余向量线性表出","单个零向量线性无关"], answer:1, explain:"线性相关等价于至少有一个向量可由其余向量线性表出，而非每一个向量都能被表出。当向量个数 m 大于维数 n 时，齐次方程 x₁α₁+…+xₘαₘ=0 的方程数（等于维数 n）少于未知量个数 m，必有非零解，故向量组必线性相关。单个非零向量线性无关，但单个零向量线性相关。含零向量的向量组只需取该零向量系数为1、其余系数为0，便得一组不全为零的组合等于零向量，故必线性相关。" },
  { type:"tf", sec:"sec-rel", q:"若向量组 α₁,α₂,…,αₘ 中向量个数 m 大于其维数 n，则该向量组必线性相关。", options:["正确","错误"], answer:0, explain:"当 m>n 时，齐次方程组 x₁α₁+x₂α₂+…+xₘαₘ=0 的方程个数（等于维数 n）少于未知量个数 m，必有非零解，从而向量组线性相关。这是常考的快速判定技巧，无需再做初等行变换求秩。" },
  { type:"choice", sec:"sec-rank", q:"求列向量组的极大线性无关组时，正确的做法是：", options:["对列向量组排成的矩阵做初等列变换","对列向量组排成的矩阵做初等行变换","对行向量组排成的矩阵做初等行变换后读主元列","对列向量组排成的矩阵做行、列变换均可"], answer:1, explain:"行变换不改变列向量之间的线性关系，故求列向量组的秩与极大无关组只能用初等行变换。将矩阵化为阶梯形后，主元所在列对应的原向量即构成一个极大无关组，非主元列可由主元列线性表出，且表出系数可从阶梯形中直接读出。若误用列变换，列的位置被打乱，向量与列的对应关系就被破坏。" },
  { type:"choice", sec:"sec-rank", q:"设 A 为 m×n 矩阵，下列关于秩的说法正确的是：", options:["A 的列向量组秩与行向量组秩一般不相等","A 的列向量组秩等于行向量组秩，且都等于 r(A)","A 的列向量组秩恒大于行向量组秩","极大无关组所含向量的个数不唯一"], answer:1, explain:"矩阵 A 的列向量组秩、行向量组秩与矩阵的秩三者相等，即 r(列向量组)=r(行向量组)=r(A)，这是沟通向量组秩与矩阵秩的核心结论。极大无关组一般不唯一，但其所含向量的个数（即秩）是唯一确定的。" },
  { type:"choice", sec:"sec-judge", q:"设 A 为 3×4 矩阵，对线性方程组 Ax=b，若 r(A)=2 且 r(A|b)=3，则该方程组：", options:["有唯一解","有无穷多解","无解","只有零解"], answer:2, explain:"解的判定应先比较 r(A) 与 r(A|b)：若 r(A) 不等于 r(A|b) 则无解；若相等再与未知量个数 n 比较，等于 n 则唯一解，小于 n 则无穷多解。本题 r(A)=2 不等于 3=r(A|b)，直接判无解，无需再讨论 n。注意只有齐次方程才谈零解，非齐次方程组不存在所谓只有零解的情形。" },
  { type:"tf", sec:"sec-judge", q:"齐次线性方程组 Ax=0 总有解（至少有零解）。", options:["正确","错误"], answer:0, explain:"齐次方程组 Ax=0 的增广矩阵 (A|0) 最后一列为零，必有 r(A)=r(A|0)，因此总有解，且零解 x=0 恒为解。当 r(A)<n 时存在非零解（且有无穷多解）；当 r(A)=n 时只有零解，基础解系不存在（含 0 个向量）。" },
  { type:"choice", sec:"sec-homo", q:"设 A 为 4×5 矩阵且 r(A)=3，则齐次方程组 Ax=0 的基础解系所含解向量个数为：", options:["1","2","3","5"], answer:1, explain:"基础解系所含解向量个数 t = n − r(A)，其中 n 为未知量个数。本题 n=5、r(A)=3，故 t = 5 − 3 = 2，通解形如 x = k₁η₁ + k₂η₂，其中 η₁,η₂ 线性无关且能表出 Ax=0 的任一解。基础解系就是解空间的极大线性无关组。" },
  { type:"choice", sec:"sec-homo", q:"求齐次方程组 Ax=0 的基础解系时，对 n−r(A) 个自由变量通常的取值方式是：", options:["全部取 0","全部取 1","依次取单位向量形式（一个为1、其余为0）","随意取值即可"], answer:2, explain:"为保证所得解向量线性无关，通常令自由变量依次取单位向量形式：第 i 个自由变量取1、其余取0，回代求出对应解向量，这样得到的 n−r(A) 个解向量即构成一个基础解系。若令自由变量取相同值会得到线性相关的解，故不可随意取值，更不能全取0（那样只得到零解，无法构成基础解系）。" },
  { type:"tf", sec:"sec-nonhomo", q:"若 η₁,η₂ 都是非齐次方程组 Ax=b 的解，则 η₁−η₂ 是对应齐次方程组 Ax=0 的解。", options:["正确","错误"], answer:0, explain:"由 Aη₁=b、Aη₂=b 得 A(η₁−η₂)=Aη₁−Aη₂=b−b=0，故 η₁−η₂ 是 Ax=0 的解。这是非齐次解的重要性质，常用于抽象题中由若干特解构造基础解系：两个非齐次解之差给出齐次解，进而可拼出非齐次通解 η* 加 kᵢηᵢ。" },
  { type:"choice", sec:"sec-nonhomo", q:"设非齐次方程组 Ax=b 有无穷多解，η* 为其一个特解，η₁,η₂ 为对应齐次方程 Ax=0 的基础解系，则 Ax=b 的通解为：", options:["x = k₁η₁ + k₂η₂","x = η* + k₁η₁ + k₂η₂","x = η*","x = kη*"], answer:1, explain:"非齐次通解 = 非齐次特解 + 齐次基础解系的线性组合，即 x = η* + k₁η₁ + k₂η₂。本质上是把齐次解空间整体平移一个特解 η* 得到的仿射空间。注意非齐次解的线性组合一般不再是解，除非组合系数之和为1。求特解时令自由变量全为0，求基础解系时令自由变量取单位向量，两步用同一个行最简形但取值方式不同。" },
] }.questions });
