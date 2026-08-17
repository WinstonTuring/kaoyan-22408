window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mp05"] = Object.assign({
  meta: { title: "第五章 大数定律与中心极限定理", subtitle: "概率论 · 考研数学一" },
  sections: [
    {
      id: "sec-main",
      num: "1.1",
      title: "核心知识点",
      kicker: "重点",
      lead: "本章核心内容概要",
      body: `<h3 class="sub">一、切比雪夫不等式</h3>
<p>设随机变量 X 的期望 <code class="inline">E(X)=μ</code>、方差 <code class="inline">D(X)=σ²</code> 存在，则对任意 <code class="inline">ε>0</code> 有：</p>
<p><code class="inline">P(|X−μ|≥ε)≤σ²/ε²</code>，等价地 <code class="inline">P(|X−μ|＜ε)≥1−σ²/ε²</code>。</p>
<p>其含义是：方差越小，X 取值越集中在均值 μ 附近，偏离 μ 超过 ε 的概率被方差“封顶”。它<strong>不依赖 X 的具体分布</strong>，仅靠均值方差即可估计概率上界。</p>
<div class="callout key"><span class="callout-title">两点提醒</span><p>① 取 <code class="inline">ε=kσ</code> 得 <code class="inline">P(|X−μ|≥kσ)≤1/k²</code>（k=2 时 ≤1/4，k=3 时 ≤1/9）；② 不等式给的是“≤”，真实概率往往远小于此界，仅作粗略估计。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">已知 E(X)=μ，D(X)=σ²，用切比雪夫不等式估计 P(|X−μ|≥3σ) 的上界。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">取 ε=3σ，代入 P(|X−μ|≥ε)≤σ²/ε²。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">得 P(|X−μ|≥3σ)≤σ²/(3σ)²=1/9≈0.111。</div></div>
  <div class="answer">上界为 1/9（对照正态 3σ 实际约 0.003，可见估计很粗糙）。</div>
</div>

<h3 class="sub">二、大数定律</h3>
<p>大数定律刻画“频率稳定于概率”“样本均值稳定于期望”这一客观规律，核心是<strong>依概率收敛</strong>：若 <code class="inline">Yₙ→c</code>，指对任意 ε>0 有 <code class="inline">lim P(|Yₙ−c|＜ε)=1</code>。</p>
<table class="cmp">
  <tr><th>定律</th><th>条件</th><th>结论</th></tr>
  <tr><td>切比雪夫</td><td>X₁,…,Xₙ 相互独立，方差一致有界 <code class="inline">D(Xᵢ)≤C</code></td><td>(1/n)ΣXᵢ 依概率收敛于 (1/n)ΣE(Xᵢ)</td></tr>
  <tr><td>辛钦</td><td>X₁,…,Xₙ 独立同分布，E(Xᵢ)=μ 存在</td><td>(1/n)ΣXᵢ 依概率收敛于 μ</td></tr>
  <tr><td>伯努利</td><td>n 次独立重复试验，成功概率 p，频数 n_A</td><td>n_A/n 依概率收敛于 p</td></tr>
</table>
<div class="callout tip"><span class="callout-title">三层关系</span><p>辛钦是切比雪夫在“独立同分布”下的特例（且<strong>不要求方差存在</strong>）；伯努利是辛钦中 Xᵢ 服从 0-1 分布的特例。三者层层特化，但辛钦条件更弱，仅靠期望即可。</p></div>
<div class="callout warn"><span class="callout-title">易错辨析</span><p>大数定律只保证<strong>依概率收敛</strong>，既非“每个样本序列都收敛”，也说不出“n 多大就一定相等”。它刻画的是“n 足够大时偏离很小的概率趋于 1”。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">设 X₁,…,Xₙ 独立同分布，E(Xᵢ)=μ 存在，证明 (1/n)ΣXᵢ 依概率收敛于 μ。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">满足辛钦大数定律前提，直接得 (1/n)ΣXᵢ 依概率收敛于 μ，且无需方差存在。</div></div>
  <div class="answer">由辛钦大数定律直接给出。</div>
</div>

<h3 class="sub">三、中心极限定理</h3>
<p>中心极限定理说明：无论 Xᵢ 服从何种分布，只要独立同分布且方差有限，大量取值求和后其分布“逼近正态”——这正是一切正态近似的理论根基。</p>
<h4 class="sub">1. 林德伯格-列维定理（独立同分布）</h4>
<p>设 X₁,…,Xₙ 独立同分布，<code class="inline">E(Xᵢ)=μ</code>，<code class="inline">D(Xᵢ)=σ²＞0</code>，则当 n 较大时：</p>
<p><code class="inline">ΣXᵢ 近似 ~ N(nμ, nσ²)</code>，标准化即 <code class="inline">(ΣXᵢ−nμ)/(σ√n) 近似 ~ N(0,1)</code>。</p>
<h4 class="sub">2. 棣莫弗-拉普拉斯定理（二项分布）</h4>
<p>设 <code class="inline">Y~B(n,p)</code>，则 n 较大时 <code class="inline">(Y−np)/√(np(1−p)) 近似 ~ N(0,1)</code>，可用正态近似计算二项概率。</p>
<table class="cmp">
  <tr><th>近似方法</th><th>适用场景</th><th>计算对象</th></tr>
  <tr><td>泊松近似</td><td>n 大 p 小，np 适中</td><td>个别点概率 P(X=k)</td></tr>
  <tr><td>正态近似</td><td>n 大，np、n(1−p) 均不太极端</td><td>区间/求和概率 P(a≤X≤b)</td></tr>
</table>
<div class="callout key"><span class="callout-title">选法</span><p>题目含“≥”“≤”“总和”等批量计算，优先正态近似；只算单个稀有事件点概率，用泊松近似。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">题</div><div class="step-body">某机器每天故障数 Xᵢ 独立同分布，E(Xᵢ)=2，D(Xᵢ)=1.44，求 100 天故障总数超过 220 的概率近似值（Φ(1.67)≈0.9525）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">设 S=ΣXᵢ，则 E(S)=100×2=200，D(S)=100×1.44=144，σ(S)=12。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">由中心极限定理 S 近似 ~ N(200,144)，故 P(S>220)=P((S−200)/12 > 20/12)=P(Z>1.67)。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">=1−Φ(1.67)≈1−0.9525=0.0475。</div></div>
  <div class="answer">100 天故障总数超过 220 的概率约为 0.0475。</div>
</div>
<ol class="fancy"><li>识别“独立同分布求和”场景；</li><li>算 Σ 的均值 nμ、方差 nσ²；</li><li>标准化为 N(0,1)；</li><li>查 Φ 表得概率。</li></ol>`
    }
  ],
  hotspots: [
    { title: "切比雪夫不等式", desc: "P(|X−μ|≥ε)≤σ²/ε²，仅靠均值方差给概率上界", lvl: "h" },
    { title: "辛钦大数定律", desc: "独立同分布且期望存在，样本均值依概率收敛于期望", lvl: "h" },
    { title: "伯努利大数定律", desc: "频率 n_A/n 依概率收敛于概率 p", lvl: "h" },
    { title: "林德伯格-列维定理", desc: "独立同分布求和近似 N(nμ,nσ²)，标准化查 Φ 表", lvl: "h" },
    { title: "棣莫弗-拉普拉斯定理", desc: "二项分布 B(n,p) 标准化后近似 N(0,1)", lvl: "h" },
    { title: "依概率收敛的含义", desc: "lim P(|Yₙ−c|<ε)=1，非逐点收敛", lvl: "m" },
    { title: "泊松近似与正态近似取舍", desc: "点概率用泊松，区间求和用正态", lvl: "m" }
  ],
  mindmap: ""
}, { quiz: { questions: [
  {
    type:"choice",
    sec:"sec-main",
    q:"设随机变量 X 的数学期望 E(X)=μ=2，方差 D(X)=σ²=9，由切比雪夫不等式估计 P(|X-2|≥6) 的上界为",
    options:["A. 1/2","B. 1/3","C. 1/4","D. 1/6"],
    answer:2,
    explain:"切比雪夫不等式 P(|X-μ|≥ε)≤σ²/ε²。此处 μ=2、σ²=9、ε=6，代入得 P(|X-2|≥6)≤9/36=1/4（选项 C）。注意切比雪夫不等式给出的是概率上界而非精确值，当不知具体分布时仍可使用，但估计通常较为粗糙。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设 X1,X2,…,Xn 为独立同分布随机变量序列，E(Xi)=μ，D(Xi)=σ²>0，记 Yn=ΣXi，则当 n 充分大时由中心极限定理 Yn 近似服从",
    options:["A. N(nμ, σ²)","B. N(μ, σ²/n)","C. N(nμ, n²σ²)","D. N(nμ, nσ²)"],
    answer:3,
    explain:"中心极限定理：独立同分布序列的和 ΣXi 当 n 充分大时近似服从正态分布，其均值 E(ΣXi)=nμ，方差 D(ΣXi)=nσ²，故 Yn~N(nμ, nσ²)（选项 D）。选项 B 实为样本均值 X̄ 的分布 N(μ,σ²/n)，选项 C 错把方差写成了 n²σ²，选项 A 漏掉了因子 n。"
  },
  {
    type:"tf",
    sec:"sec-main",
    q:"辛钦大数定律要求随机变量序列独立同分布，且方差存在并一致有界。",
    options:["正确","错误"],
    answer:1,
    explain:"错误。辛钦大数定律只需 Xi 独立同分布且数学期望 E(Xi)=μ 存在，结论为 (1/n)ΣXi 依概率收敛于 μ，并不要求方差存在或一致有界。要求相互独立且方差一致有界的是切比雪夫大数定律，二者条件不同、适用范围也不同。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设 X1,X2,…,X100 独立同分布，E(Xi)=2，D(Xi)=4，利用中心极限定理求 P(ΣXi<210) 的近似值。（已知 Φ(0.5)=0.6915，Φ(1)=0.8413）",
    options:["A. 0.3085","B. 0.8413","C. 0.5","D. 0.6915"],
    answer:3,
    explain:"E(ΣXi)=100×2=200，D(ΣXi)=100×4=400，标准差为 √400=20。标准化得 P(ΣXi<210)=P((ΣXi-200)/20 < (210-200)/20)=P(Z<0.5)=Φ(0.5)=0.6915（选项 D）。其中 0.3085=1-Φ(0.5)，为反向概率的常见干扰项。"
  },
  {
    type:"tf",
    sec:"sec-main",
    q:"伯努利大数定律表明，当独立重复试验次数 n 趋于无穷大时，事件 A 发生的频率依概率收敛于其概率 p。",
    options:["正确","错误"],
    answer:0,
    explain:"正确。伯努利大数定律是切比雪夫大数定律的特例：设 nA 为 n 次独立试验中 A 发生的次数，则对任意 ε>0 有 lim P(|nA/n - p|<ε)=1，即频率 nA/n 依概率收敛于概率 p，为“频率稳定性”提供了理论依据。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设 X1,X2,…,Xn 独立同分布，E(Xi)=μ，D(Xi)=σ²，X̄=(1/n)ΣXi。由切比雪夫不等式，为使 P(|X̄-μ|<ε)≥1-α 成立，n 至少应取",
    options:["A. αε²/σ²","B. σ²/(αε²)","C. σ²ε²/α","D. α/(σ²ε²)"],
    answer:1,
    explain:"因 X1,…,Xn 相互独立，D(X̄)=σ²/n。由切比雪夫不等式 P(|X̄-μ|≥ε)≤D(X̄)/ε²=σ²/(nε²)，故 P(|X̄-μ|<ε)≥1-σ²/(nε²)。要求其不低于 1-α，只需 σ²/(nε²)≤α，解得 n≥σ²/(αε²)（选项 B）。"
  },
] }.questions });
