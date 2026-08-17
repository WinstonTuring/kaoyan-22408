window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mp01"] = Object.assign({
  meta: { title: "第一章 随机事件与概率", subtitle: "概率论 · 考研数学一" },
  sections: [
    {
      id: "sec-main",
      num: "1.1",
      title: "核心知识点",
      kicker: "重点",
      lead: "本章核心内容概要",
      body: `<h3 class="sub">一、样本空间与事件</h3>
<p>随机试验的每个可能结果称为<strong>样本点</strong>，记作 <code class="inline">ω</code>；全体样本点构成<strong>样本空间</strong> <code class="inline">Ω</code>。Ω 的子集称为<strong>随机事件</strong>，Ω 为必然事件，∅ 为不可能事件。</p>
<h4 class="sub">事件的关系与运算</h4>
<table class="cmp">
<thead><tr><th>关系/运算</th><th>符号</th><th>含义</th></tr></thead>
<tbody>
<tr><td>包含</td><td>A⊂B</td><td>A 发生必导致 B 发生</td></tr>
<tr><td>并（和）</td><td>A∪B</td><td>A、B 至少一个发生</td></tr>
<tr><td>交（积）</td><td>AB</td><td>A、B 同时发生</td></tr>
<tr><td>差</td><td>A−B</td><td>A 发生而 B 不发生</td></tr>
<tr><td>对立（逆）</td><td>Ā</td><td>A 不发生</td></tr>
</tbody>
</table>
<div class="callout key">
<span class="callout-title">对立事件三性质</span>
<p>A∪Ā=Ω，AĀ=∅，P(A)+P(Ā)=1。差事件恒等式：<code class="inline">A−B=AB̄=A−AB</code>。</p>
</div>
<h3 class="sub">二、概率公理与性质</h3>
<p>概率的<strong>三公理</strong>（柯尔莫哥洛夫）：</p>
<ol class="fancy">
<li><strong>非负性：</strong><code class="inline">P(A)≥0</code></li>
<li><strong>规范性：</strong><code class="inline">P(Ω)=1</code></li>
<li><strong>可列可加性：</strong>Aᵢ 两两互斥则 <code class="inline">P(∪Aᵢ)=ΣP(Aᵢ)</code></li>
</ol>
<ul class="fancy">
<li>加法公式：<code class="inline">P(A∪B)=P(A)+P(B)−P(AB)</code></li>
<li>单调性：A⊂B 则 <code class="inline">P(A)≤P(B)</code></li>
<li>互斥可加：A、B 互斥时 <code class="inline">P(A∪B)=P(A)+P(B)</code></li>
</ul>
<div class="callout warn">
<span class="callout-title">易错：差事件概率</span>
<p><code class="inline">P(A−B)=P(A)−P(B)</code> 仅当 B⊂A 成立！一般恒有 <code class="inline">P(A−B)=P(A)−P(AB)</code>。</p>
</div>
<h3 class="sub">三、条件概率</h3>
<p>设 <code class="inline">P(B)>0</code>，在 B 已发生条件下 A 发生的概率为<strong>条件概率</strong>：<code class="inline">P(A|B)=P(AB)/P(B)</code></p>
<div class="callout tip">
<p>P(·|B) 满足概率全部公理与性质，可理解为“样本空间缩小到 B 后”的概率。</p>
</div>
<h3 class="sub">四、乘法公式</h3>
<p>由条件概率变形得<strong>乘法公式</strong>：<code class="inline">P(AB)=P(B)·P(A|B)=P(A)·P(B|A)</code></p>
<p>推广（<code class="inline">P(A₁…Aₙ₋₁)>0</code>）：<code class="inline">P(A₁…Aₙ)=P(A₁)·P(A₂|A₁)…P(Aₙ|A₁…Aₙ₋₁)</code></p>
<h3 class="sub">五、全概率公式与贝叶斯公式</h3>
<p>设 <code class="inline">B₁,…,Bₙ</code> 为 Ω 的划分（完备事件组，两两互斥且并集为 Ω，<code class="inline">P(Bᵢ)>0</code>）。</p>
<table class="cmp">
<thead><tr><th>公式</th><th>表达式</th><th>用途</th></tr></thead>
<tbody>
<tr><td>全概率公式</td><td>P(A)=ΣP(Bᵢ)P(A|Bᵢ)</td><td>由因推果</td></tr>
<tr><td>贝叶斯公式</td><td>P(Bₖ|A)=P(Bₖ)P(A|Bₖ)/ΣP(Bᵢ)P(A|Bᵢ)</td><td>由果溯因</td></tr>
</tbody>
</table>
<div class="callout key">
<p>贝叶斯分子即全概率第 k 项，分母即全概率结果。本质是“先验 P(Bₖ) 经证据 A 修正为后验 P(Bₖ|A)”。</p>
</div>
<div class="solution">
<div class="step"><div class="step-num">题</div><div class="step-body">甲箱 3 红 2 白，乙箱 2 红 3 白，任选一箱取一球得红球，求来自甲箱的概率。</div></div>
<div class="step"><div class="step-num">1</div><div class="step-body">设 B₁=选甲箱，B₂=选乙箱，A=取红球，P(B₁)=P(B₂)=1/2，P(A|B₁)=3/5，P(A|B₂)=2/5。</div></div>
<div class="step"><div class="step-num">2</div><div class="step-body">全概率：P(A)=1/2×3/5+1/2×2/5=1/2。</div></div>
<div class="step"><div class="step-num">3</div><div class="step-body">贝叶斯：P(B₁|A)=(1/2×3/5)/(1/2)=3/5。</div></div>
<div class="answer">来自甲箱的概率为 3/5。</div>
</div>
<h3 class="sub">六、事件独立性</h3>
<p>若 <code class="inline">P(AB)=P(A)P(B)</code>，称 A 与 B <strong>相互独立</strong>，即“一个事件发生与否不影响另一个”。</p>
<ul class="fancy">
<li>A、B 独立则 A 与 B̄、Ā 与 B、Ā 与 B̄ 也独立</li>
<li>独立≠互斥：互斥指 AB=∅，独立指 P(AB)=P(A)P(B)，P(A)P(B)>0 时二者不能同时成立</li>
<li>两两独立≠相互独立，相互独立要求任意子集“积等于概率之积”</li>
</ul>
<div class="callout warn">
<span class="callout-title">易错辨析</span>
<p>互斥是“不能同时发生”，独立是“互不影响”，切勿混淆。</p>
</div>
<div class="solution">
<div class="step"><div class="step-num">题</div><div class="step-body">甲乙独立射击同一目标，命中率 0.6 和 0.8，求目标被命中的概率。</div></div>
<div class="step"><div class="step-num">1</div><div class="step-body">设 A=甲命中，B=乙命中，独立性 P(AB)=0.6×0.8=0.48。</div></div>
<div class="step"><div class="step-num">2</div><div class="step-body">加法公式：P(A∪B)=0.6+0.8−0.48=0.92；或对立事件：1−P(Ā)P(B̄)=1−0.4×0.2=0.92。</div></div>
<div class="answer">目标被命中的概率为 0.92。</div>
</div>
<div class="callout tip">
<p>多个独立事件“至少一个发生”用对立事件转化：<code class="inline">P(∪Aᵢ)=1−∏(1−P(Aᵢ))</code>。</p>
</div>`
    }
  ],
  hotspots: [
    { title: "条件概率定义", desc: "P(A|B)=P(AB)/P(B)，前提 P(B)>0", lvl: "h" },
    { title: "全概率与贝叶斯公式", desc: "完备事件组划分，由因推果与由果溯因", lvl: "h" },
    { title: "事件独立性", desc: "P(AB)=P(A)P(B)，独立与互斥的区别", lvl: "h" },
    { title: "加法公式", desc: "P(A∪B)=P(A)+P(B)−P(AB)", lvl: "h" },
    { title: "差事件概率", desc: "P(A−B)=P(A)−P(AB)，而非 P(A)−P(B)", lvl: "m" },
    { title: "乘法公式推广", desc: "n 个事件的链式条件概率乘积", lvl: "m" },
    { title: "对立事件性质", desc: "P(A)+P(Ā)=1 的灵活运用", lvl: "m" },
    { title: "概率公理三性质", desc: "非负性、规范性、可列可加性", lvl: "l" }
  ],
  mindmap: ""
}, { quiz: { questions: [
  {
    type: "choice",
    sec: "sec-main",
    q: "设 A、B 为两个随机事件，且 P(A)=0.6，P(B)=0.4，P(AB)=0.2，则 P(A−B) 等于",
    options: ["0.4", "0.2", "0.6", "0.8"],
    answer: 0,
    explain: "差事件恒等式 P(A−B)=P(A)−P(AB)，代入得 0.6−0.2=0.4。注意 P(A)−P(B) 仅在 B⊂A 时才成立，一般情形必须用 P(A)−P(AB)，否则可能出现负值。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 P(A)=0.7，P(B)=0.5，P(A∪B)=0.8，则 P(AB) 等于",
    options: ["0.2", "0.3", "0.4", "0.5"],
    answer: 2,
    explain: "由加法公式 P(A∪B)=P(A)+P(B)−P(AB) 变形得 P(AB)=P(A)+P(B)−P(A∪B)=0.7+0.5−0.8=0.4。加法公式是概率公理体系下最常用的运算性质，务必记住其变形。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 P(A)=0.6，P(B)=0.5，P(AB)=0.3，则 P(A|B) 等于",
    options: ["0.5", "0.3", "0.8", "0.6"],
    answer: 3,
    explain: "条件概率定义 P(A|B)=P(AB)/P(B)（要求 P(B)>0），代入得 0.3/0.5=0.6。可理解为“样本空间缩小到 B 后”A 发生的概率，且 P(·|B) 满足概率的全部公理与性质。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "一批产品共 10 件，其中 3 件次品。无放回地依次取 2 件，则两件都是次品的概率为",
    options: ["1/30", "1/10", "1/15", "6/100"],
    answer: 2,
    explain: "设 A₁=第 1 件为次品，A₂=第 2 件为次品。乘法公式 P(A₁A₂)=P(A₁)P(A₂|A₁)=(3/10)×(2/9)=6/90=1/15。无放回抽取时第 2 次的概率随第 1 次结果而变化，须用条件概率而非简单乘积。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "甲、乙两箱同型号零件数量相同，甲箱次品率 10%，乙箱次品率 20%。随机取一箱再取一件，已知取到次品，求该件来自甲箱的概率",
    options: ["1/4", "1/3", "1/2", "2/3"],
    answer: 1,
    explain: "设 B₁=取甲箱，B₂=取乙箱，A=取到次品。P(B₁)=P(B₂)=1/2，P(A|B₁)=0.1，P(A|B₂)=0.2。全概率公式 P(A)=1/2×0.1+1/2×0.2=0.15；贝叶斯公式 P(B₁|A)=P(B₁)P(A|B₁)/P(A)=(1/2×0.1)/0.15=1/3。分子即全概率第 1 项，分母即全概率结果，由果溯因。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 A、B 相互独立，P(A)=0.6，P(B)=0.4，则 P(A∪B) 等于",
    options: ["0.24", "0.80", "0.76", "1.00"],
    answer: 2,
    explain: "独立时 P(AB)=P(A)P(B)=0.6×0.4=0.24，由加法公式 P(A∪B)=0.6+0.4−0.24=0.76。也可用对立事件转化：1−P(Ā)P(B̄)=1−0.4×0.6=0.76，这正是“多个独立事件至少一个发生”的常用技巧。"
  },
  {
    type: "tf",
    sec: "sec-main",
    q: "若事件 A、B 互斥，且 P(A)>0、P(B)>0，则 A 与 B 相互独立。",
    options: ["正确", "错误"],
    answer: 1,
    explain: "错误。互斥指 AB=∅，即“不能同时发生”，故 P(AB)=0；而独立要求 P(AB)=P(A)P(B)。当 P(A)>0 且 P(B)>0 时 P(A)P(B)>0≠0，二者矛盾。因此在正概率前提下，互斥必不独立，独立必不互斥，切勿将两个概念混淆。"
  },
  {
    type: "tf",
    sec: "sec-main",
    q: "对任意事件 A、B，恒有 P(A−B)=P(A)−P(B)。",
    options: ["正确", "错误"],
    answer: 1,
    explain: "错误。该等式仅在 B⊂A 时成立。一般恒等式为 P(A−B)=P(A)−P(AB)。例如 P(A)=0.6、P(B)=0.7、P(AB)=0.3 时，P(A−B)=0.6−0.3=0.3，而 P(A)−P(B)=−0.1 不可能是概率，可见原式并非恒等。"
  },
] }.questions });
