window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mp02"] = Object.assign({
  meta: { title: "第二章 随机变量及其分布", subtitle: "概率论 · 考研数学一" },
  sections: [
    {
      id: "sec-main",
      num: "1.1",
      title: "核心知识点",
      kicker: "重点",
      lead: "本章核心内容概要",
      body: `<h3 class="sub">一、分布函数 F(x)</h3>
<p><code class="inline">F(x)=P(X≤x)</code> 把概率“累积”成函数，<strong>离散型与连续型通用</strong>。性质：</p>
<ul class="fancy">
  <li>单调不减、右连续：<code class="inline">x₁＜x₂⇒F(x₁)≤F(x₂)</code></li>
  <li>边界 <code class="inline">F(−∞)=0,F(+∞)=1</code></li>
  <li>区间概率 <code class="inline">P(a＜X≤b)=F(b)−F(a)</code></li>
</ul>
<p>离散型 F 为阶梯函数（跃度即概率），连续型 F 可导且 <code class="inline">F'(x)=f(x)</code>。</p>

<h3 class="sub">二、离散型随机变量</h3>
<p>分布律 <code class="inline">P(X=xₖ)=pₖ</code>，需 pₖ≥0 且 Σpₖ=1。三种常见分布：</p>
<h4 class="sub">三种常见离散分布</h4>
<table class="cmp">
  <tr><th>分布</th><th>分布律</th><th>E / D</th><th>场景</th></tr>
  <tr><td>0-1 分布 B(1,p)</td><td><code class="inline">P(X=k)=pᵏ(1−p)¹⁻ᵏ,k=0,1</code></td><td>p / p(1−p)</td><td>一次成败</td></tr>
  <tr><td>二项分布 B(n,p)</td><td><code class="inline">P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ</code></td><td>np / np(1−p)</td><td>n 次成功数</td></tr>
  <tr><td>泊松分布 P(λ)</td><td><code class="inline">P(X=k)=λᵏe^(−λ)/k!</code></td><td>λ / λ</td><td>稀有事件</td></tr>
</table>
<div class="callout warn"><span class="callout-title">泊松近似（常考）</span><p>n 大 p 小且 np 适中时 <code class="inline">B(n,p)≈P(np)</code>，即 <code class="inline">C(n,k)pᵏ(1−p)ⁿ⁻ᵏ≈(np)ᵏe^(−np)/k!</code>。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">不合格率 0.01，任取 100 件，求至少 2 件不合格的概率。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">X~B(100,0.01)，np=1，用泊松近似 X~P(1)。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">P(X≥2)=1−P(0)−P(1)=1−e⁻¹−e⁻¹=1−2e⁻¹。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">代入 e⁻¹≈0.3679，得 <strong>≈0.2642</strong>。</div></div>
</div>

<h3 class="sub">三、连续型随机变量</h3>
<p>存在密度 f(x) 使 <code class="inline">F(x)=∫<sub>−∞</sub><sup>x</sup>f(t)dt</code>。性质：f≥0、<code class="inline">∫<sub>−∞</sub><sup>+∞</sup>f(x)dx=1</code>，<code class="inline">P(a＜X＜b)=∫<sub>a</sub><sup>b</sup>f(x)dx</code>，且 P(X=x)=0。</p>
<h4 class="sub">三种常见连续分布</h4>
<table class="cmp">
  <tr><th>分布</th><th>概率密度 f(x)</th><th>E / D</th><th>场景</th></tr>
  <tr><td>均匀 U(a,b)</td><td><code class="inline">1/(b−a),x∈[a,b]</code></td><td>(a+b)/2 / (b−a)²/12</td><td>区间等可能</td></tr>
  <tr><td>指数 Exp(λ)</td><td><code class="inline">λe^(−λx),x≥0</code></td><td>1/λ / 1/λ²</td><td>寿命/等待</td></tr>
  <tr><td>正态 N(μ,σ²)</td><td><code class="inline">(1/(σ√(2π)))e^(−(x−μ)²/(2σ²))</code></td><td>μ / σ²</td><td>测量误差</td></tr>
</table>
<h4 class="sub">正态分布标准化</h4>
<div class="callout key"><span class="callout-title">标准化</span><p><code class="inline">X~N(μ,σ²)⇒(X−μ)/σ~N(0,1)</code>，故 <code class="inline">P(X≤x)=Φ((x−μ)/σ)</code> 查表。3σ：|X−μ|＜σ、2σ、3σ 概率约 0.683、0.954、0.997。</p></div>
<div class="callout tip"><span class="callout-title">指数无记忆性</span><p><code class="inline">P(X＞s+t|X＞s)=P(X＞t)</code>，“已工作 s 后再活 t”与全新无异，寿命题常考。</p></div>

<h3 class="sub">四、随机变量函数的分布</h3>
<p>求 <code class="inline">Y=g(X)</code> 的分布：</p>
<ol class="fancy">
  <li><strong>离散型</strong>：直接映射 <code class="inline">P(Y=g(xₖ))=pₖ</code>，同值概率相加。</li>
  <li><strong>连续型·分布函数法</strong>（通用）：先求 <code class="inline">F_Y(y)=P(g(X)≤y)</code> 再求导 <code class="inline">f_Y=F_Y'</code>。</li>
  <li><strong>连续型·公式法</strong>：g 单调可导、反函数 h，则 <code class="inline">f_Y(y)=f_X(h(y))·|h'(y)|</code>。</li>
</ol>
<div class="callout warn"><span class="callout-title">公式法前提</span><p>g 须严格单调；不单调（如 <code class="inline">Y=X²</code>）须分段用分布函数法，<strong>不可</strong>套公式。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">X~U(0,2)，求 Y=X² 的密度。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">X∈(0,2)⇒Y∈(0,4)。y＜0 时 F_Y=0，y＞4 时 F_Y=1。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">0≤y≤4：F_Y(y)=P(X²≤y)=P(0＜X≤√y)=F_X(√y)=√y/2。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">求导 f_Y(y)=1/(4√y)，y∈(0,4)；其余为 0。</div></div>
</div>`
    }
  ],
  hotspots: [
    { title: "分布函数 F(x)=P(X≤x)", desc: "单调不减、F(−∞)=0、F(+∞)=1、右连续，求概率的万能工具", lvl: "h" },
    { title: "二项分布 B(n,p)", desc: "P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ，期望 np、方差 np(1−p)", lvl: "h" },
    { title: "泊松分布与泊松近似", desc: "P(X=k)=λᵏe^(−λ)/k!，n 大 p 小时用 P(np) 近似二项", lvl: "h" },
    { title: "正态分布标准化", desc: "(X−μ)/σ~N(0,1)，查 Φ 表，3σ 原则", lvl: "h" },
    { title: "随机变量函数的分布", desc: "分布函数法先求 F_Y 再求导；公式法需 g 严格单调", lvl: "h" },
    { title: "指数分布无记忆性", desc: "P(X＞s+t|X＞s)=P(X＞t)，寿命题高频考点", lvl: "m" },
    { title: "概率密度性质", desc: "f≥0、积分为 1、F′=f、P(a＜X＜b) 为区间积分", lvl: "m" }
  ],
  mindmap: "",
}, { quiz: { questions: [
  {
    type: "choice",
    sec: "sec-main",
    q: "设随机变量 X 的分布函数为 F(x)，则下列命题中正确的是？",
    options: [
      "F(x) 必为连续函数",
      "P(a＜X≤b)＝F(b)−F(a)",
      "F(x) 是左连续的",
      "F(−∞)＝1，F(+∞)＝0"
    ],
    answer: 1,
    explain: "分布函数 F(x)＝P(X≤x) 的基本性质：单调不减、右连续（而非左连续），F(−∞)＝0、F(+∞)＝1，且对任意 a＜b 有 P(a＜X≤b)＝F(b)−F(a)。F(x) 不一定连续——离散型随机变量的 F(x) 为阶梯函数，仅在取值点处有跃度。故仅选项 B 正确。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 X~B(n,p)，已知 E(X)＝6，D(X)＝3，则 n 与 p 的值为？",
    options: [
      "n＝12，p＝1/2",
      "n＝9，p＝2/3",
      "n＝18，p＝1/3",
      "n＝6，p＝1"
    ],
    answer: 0,
    explain: "二项分布 X~B(n,p) 的期望 E(X)＝np，方差 D(X)＝np(1−p)。由 np＝6 与 np(1−p)＝3 两式相除，得 1−p＝3/6＝1/2，即 p＝1/2；代入 np＝6 解得 n＝12。故选 A。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "某厂产品不合格率为 0.01，现任取 100 件，其中至少有 2 件不合格的概率近似值为（取 e^(−1)≈0.3679）：",
    options: [
      "0.1839",
      "0.2642",
      "0.3679",
      "0.6321"
    ],
    answer: 1,
    explain: "n＝100 较大、p＝0.01 较小且 np＝1 适中，适用泊松近似：X~B(100,0.01)≈P(1)，即 P(X=k)＝e^(−1)/k!。所求 P(X≥2)＝1−P(X=0)−P(X=1)＝1−e^(−1)−e^(−1)＝1−2e^(−1)≈1−2×0.3679＝0.2642。故选 B。"
  },
  {
    type: "tf",
    sec: "sec-main",
    q: "若 X 服从参数为 λ 的泊松分布，则 E(X)＝D(X)＝λ。",
    options: ["正确", "错误"],
    answer: 0,
    explain: "泊松分布 P(λ) 的分布律为 P(X=k)＝λ^k·e^(−λ)/k! (k＝0,1,2,…)。利用母函数或级数求和可证 E(X)＝λ，D(X)＝λ，即期望与方差相等且都等于参数 λ，这是泊松分布区别于二项、几何等分布的重要特征。故命题正确。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 X~N(2,4)，则 P(X＜4) 的值为（设 Φ(1)＝0.8413）：",
    options: [
      "0.1587",
      "0.8413",
      "0.9772",
      "0.0228"
    ],
    answer: 1,
    explain: "X~N(2,4) 表示 μ＝2、σ²＝4，故 σ＝2。标准化得 Z＝(X−μ)/σ＝(X−2)/2 ~ N(0,1)。于是 P(X＜4)＝P((X−2)/2＜(4−2)/2)＝P(Z＜1)＝Φ(1)＝0.8413。故选 B。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设某电子元件寿命 X（小时）服从参数 λ＝0.01 的指数分布，则其平均寿命与 P(X＞100) 分别为：",
    options: [
      "100 小时，e^(−1)",
      "100 小时，1−e^(−1)",
      "200 小时，e^(−2)",
      "50 小时，e^(−0.5)"
    ],
    answer: 0,
    explain: "指数分布 Exp(λ) 的期望 E(X)＝1/λ＝1/0.01＝100，即平均寿命为 100 小时。其分布函数 F(x)＝1−e^(−λx) (x≥0)，故 P(X＞100)＝1−F(100)＝e^(−0.01×100)＝e^(−1)。故选 A。"
  },
  {
    type: "tf",
    sec: "sec-main",
    q: "若 X 为连续型随机变量，则 P(X＝x₀)＝0，但事件 {X＝x₀} 并非不可能事件。",
    options: ["正确", "错误"],
    answer: 0,
    explain: "连续型随机变量存在概率密度 f(x)，在单点 x₀ 处 P(X＝x₀)＝∫_{x₀}^{x₀} f(x)dx＝0。然而 {X＝x₀} 仍可能发生，例如均匀分布 U(a,b) 取到区间内任一指定点的概率为 0，但该点并非取不到。这体现了概率论中“概率为 0 的事件不等于不可能事件”这一重要概念。故命题正确。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 X~U(0,2)，令 Y＝X²，则 Y 的概率密度 f_Y(y) 为：",
    options: [
      "f_Y(y)＝1/(2√y)，0＜y＜4",
      "f_Y(y)＝1/(4√y)，0＜y＜4",
      "f_Y(y)＝1/4，0＜y＜4",
      "f_Y(y)＝√y/2，0＜y＜4"
    ],
    answer: 1,
    explain: "X~U(0,2)，故 f_X(x)＝1/2 (0＜x＜2)，且 Y＝X² 的取值范围为 (0,4)。用分布函数法：当 0≤y≤4 时 F_Y(y)＝P(X²≤y)＝P(0＜X≤√y)＝F_X(√y)＝√y/2；对其求导得 f_Y(y)＝d(√y/2)/dy＝1/(4√y) (0＜y＜4)，其余处为 0。注：g(x)＝x² 在 (0,2) 单调递增，亦可套公式法 f_Y(y)＝f_X(√y)·|(√y)'|＝(1/2)·(1/(2√y))＝1/(4√y)，结果一致。故选 B。"
  }
] }.questions });
