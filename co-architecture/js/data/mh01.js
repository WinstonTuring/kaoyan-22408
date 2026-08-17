window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh01"] = Object.assign({
  meta: { title: "函数、极限与连续", subtitle: "考研数学 · 高等数学 · 考研精讲" },
  sections: [
    { id:"sec-function", num:"1.1", title:"函数概念与性质", kicker:"基础", lead:"函数是高等数学的研究对象，掌握函数的定义、性质与运算是一切微积分的起点。", body: `
<h3 class="sub">一、函数的定义</h3>
<p>设 <strong>x</strong> 和 <strong>y</strong> 是两个变量，<strong>D</strong> 是一个给定的非空数集。若对 D 中每个数 x，按照某对应法则 <strong>f</strong>，都有唯一确定的数 y 与之对应，则称 <strong>y 是 x 的函数</strong>，记作 y = f(x)，x∈D。其中 D 称为<strong>定义域</strong>，所有函数值构成的集合称为<strong>值域</strong> R<sub>f</sub> = {f(x) | x∈D}。</p>
<p>两个函数<strong>相同</strong>的充要条件是<strong>定义域</strong>与<strong>对应法则</strong>都相同，与变量所用字母无关。</p>

<h3 class="sub">二、函数的四大性质</h3>
<table class="cmp">
<tr><th>性质</th><th>定义（设 f 在 D 上有定义）</th><th>判定要点</th></tr>
<tr><td><strong>有界性</strong></td><td>∃M>0，∀x∈D，|f(x)|≤M</td><td>有界 ⇔ 既有上界又有下界</td></tr>
<tr><td><strong>单调性</strong></td><td>x<sub>1</sub><x<sub>2</sub> ⇒ f(x<sub>1</sub>)<f(x<sub>2</sub>)（增）</td><td>可按定义或求导判断</td></tr>
<tr><td><strong>奇偶性</strong></td><td>f(-x)=f(x) 偶；f(-x)=-f(x) 奇</td><td>定义域须关于原点对称</td></tr>
<tr><td><strong>周期性</strong></td><td>∃T>0，f(x+T)=f(x)</td><td>最小正周期不一定存在</td></tr>
</table>
<div class="callout key">
<span class="callout-title">奇偶函数的运算规律</span>
<p>奇±奇=奇，偶±偶=偶，奇×奇=偶，偶×偶=偶，奇×偶=奇；奇函数若在 x=0 有定义则 f(0)=0；奇函数图像关于原点对称，偶函数图像关于 y 轴对称。</p>
</div>

<h3 class="sub">三、复合函数与反函数</h3>
<p><strong>复合函数</strong>：设 y=f(u)，u=g(x)，当 g 的值域含于 f 的定义域时，y=f(g(x)) 称为复合函数。复合的条件是 <strong>内层函数的值域 ∩ 外层函数的定义域 ≠ ∅</strong>。</p>
<p><strong>反函数</strong>：若函数 y=f(x) 在 D 上<strong>一一对应</strong>（严格单调即可保证），则存在反函数 x=f⁻¹(y)，习惯记 y=f⁻¹(x)。原函数与反函数图像关于直线 y=x 对称。</p>

<h3 class="sub">四、基本初等函数与初等函数</h3>
<ul class="fancy">
<li><strong>幂函数</strong> y = x<sup>α</sup>（α 为常数）</li>
<li><strong>指数函数</strong> y = a<sup>x</sup>（a>0, a≠1），特别 y = e<sup>x</sup></li>
<li><strong>对数函数</strong> y = log<sub>a</sub>x（a>0, a≠1），特别 y = ln x</li>
<li><strong>三角函数</strong> sin x, cos x, tan x, cot x</li>
<li><strong>反三角函数</strong> arcsin x, arccos x, arctan x, arccot x</li>
</ul>
<p>以上五类统称<strong>基本初等函数</strong>。由基本初等函数经过<strong>有限次四则运算</strong>和<strong>有限次复合步骤</strong>所构成的、可用一个式子表示的函数，称为<strong>初等函数</strong>。</p>
<div class="callout warn">
<span class="callout-title">易错提醒</span>
<p>分段函数不一定是非初等函数（绝对值函数 |x| 是初等函数）；定义域要取各部分的交集（复合时）或并集（分段时）；求复合函数定义域须逐层向外推进。</p>
</div>
` },

    { id:"sec-limit", num:"1.2", title:"极限概念与性质", kicker:"核心", lead:"极限是微积分的理论基石，理解数列与函数极限的严格定义及其基本性质是后续一切分析的根基。", body: `
<h3 class="sub">一、数列极限</h3>
<p>设数列 {a<sub>n</sub>}，若存在常数 A，对 ∀ε>0，∃N∈ℕ，当 n>N 时，恒有 |a<sub>n</sub>−A|<ε，则称数列<strong>收敛</strong>于 A，记 lim<sub>n→∞</sub> a<sub>n</sub> = A。否则称数列<strong>发散</strong>。</p>
<p><strong>几何意义</strong>：当 n 充分大时，a<sub>n</sub> 全部落入 A 的 ε 邻域 (A−ε, A+ε) 内。</p>

<h3 class="sub">二、函数极限</h3>
<p><strong>自变量趋于有限值</strong> x→x<sub>0</sub>：对 ∀ε>0，∃δ>0，当 0<|x−x<sub>0</sub>|<δ 时，|f(x)−A|<ε，记 lim<sub>x→x₀</sub> f(x) = A。</p>
<p><strong>自变量趋于无穷</strong> x→∞：对 ∀ε>0，∃X>0，当 |x|>X 时，|f(x)−A|<ε，记 lim<sub>x→∞</sub> f(x) = A。</p>
<div class="callout key">
<span class="callout-title">极限存在的充要条件</span>
<p>lim<sub>x→x₀</sub> f(x) = A ⟺ <strong>左极限</strong> lim<sub>x→x₀⁻</sub> f(x) 与<strong>右极限</strong> lim<sub>x→x₀⁺</sub> f(x) 都存在且相等。这是判断分段函数在分界点处极限是否存在的基本方法。</p>
</div>

<h3 class="sub">三、极限的基本性质</h3>
<table class="cmp">
<tr><th>性质</th><th>内容</th><th>适用条件</th></tr>
<tr><td><strong>唯一性</strong></td><td>若极限存在则唯一</td><td>收敛数列或函数极限</td></tr>
<tr><td><strong>有界性</strong></td><td>收敛数列必有界；若 lim f(x)=A 则 f 在 x₀ 去心邻域有界</td><td>极限存在</td></tr>
<tr><td><strong>保号性</strong></td><td>若 lim f(x)=A>0，则存在去心邻域使 f(x)>0</td><td>A≠0</td></tr>
<tr><td><strong>保序性</strong></td><td>若 f(x)≥g(x) 且极限都存在，则 lim f ≥ lim g</td><td>极限存在</td></tr>
</table>
<div class="callout warn">
<span class="callout-title">保号性的逆否命题</span>
<p>若 lim f(x)=A 且在 x₀ 某去心邻域 f(x)≥0，则 A≥0（注意是 ≥ 不是 >）。常见陷阱：由 f(x)>0 只能推出 A≥0，不能推出 A>0。</p>
</div>

<h3 class="sub">四、无穷小与无穷大</h3>
<p><strong>无穷小</strong>：极限为 0 的变量。lim f(x)=A ⟺ f(x)=A+α(x)，其中 α(x) 为无穷小。</p>
<p><strong>无穷大</strong>：|f(x)| 无限增大的变量。无穷大与无穷小互为<strong>倒数关系</strong>（在极限过程中）：f(x) 为无穷大 ⟺ 1/f(x) 为无穷小。</p>
<p><strong>无穷小的比较</strong>（设 α、β 为同一极限过程中的无穷小）：</p>
<ul class="fancy">
<li>若 lim β/α=0，称 β 是比 α <strong>高阶</strong>的无穷小，记 β=o(α)</li>
<li>若 lim β/α=∞，称 β 是比 α <strong>低阶</strong>的无穷小</li>
<li>若 lim β/α=c≠0，称 β 与 α <strong>同阶</strong>无穷小；c=1 时称<strong>等价</strong>，记 α~β</li>
</ul>
` },

    { id:"sec-compute", num:"1.3", title:"极限计算", kicker:"计算", lead:"极限计算是考研必考的核心技能，掌握各类方法与未定式的处理是得分关键。", body: `
<h3 class="sub">一、极限的四则运算法则</h3>
<p>若 lim f(x)=A，lim g(x)=B 都存在，则：</p>
<ul class="fancy">
<li>lim [f(x)±g(x)] = A±B</li>
<li>lim [f(x)·g(x)] = A·B</li>
<li>当 B≠0 时，lim [f(x)/g(x)] = A/B</li>
</ul>
<div class="callout warn">
<span class="callout-title">运算法则使用前提</span>
<p>必须<strong>各自极限都存在</strong>才能拆开。常见错误：lim (sin x / x) = (lim sin x)/(lim x) = 0/0 —— 分母极限为 0，不能用商的法则。</p>
</div>

<h3 class="sub">二、两个重要极限</h3>
<table class="cmp">
<tr><th>极限</th><th>形式</th><th>推广</th></tr>
<tr><td><strong>第一个重要极限</strong></td><td>lim<sub>x→0</sub> sin x / x = 1</td><td>lim □→0 sin□ / □ = 1</td></tr>
<tr><td><strong>第二个重要极限</strong></td><td>lim<sub>x→∞</sub> (1+1/x)<sup>x</sup> = e</td><td>lim (1+□)<sup>1/□</sup> = e（□→0）</td></tr>
</table>

<h3 class="sub">三、等价无穷小替换</h3>
<p>当 x→0 时，常用等价无穷小（★必背）：</p>
<ul class="fancy">
<li>sin x ~ tan x ~ arcsin x ~ arctan x ~ x</li>
<li>1 − cos x ~ x²/2</li>
<li>ln(1+x) ~ x</li>
<li>e<sup>x</sup>−1 ~ x；a<sup>x</sup>−1 ~ x·ln a</li>
<li>(1+x)<sup>α</sup>−1 ~ αx</li>
<li>x − sin x ~ x³/6；x − ln(1+x) ~ x²/2；tan x − x ~ x³/3</li>
</ul>
<div class="callout key">
<span class="callout-title">等价替换原则</span>
<p>等价无穷小只能对<strong>乘除因子</strong>进行整体替换，<strong>加减项</strong>一般不能单独替换（除非是整体替换）。原因是替换改变的是无穷小的阶，加减中低阶项的精度不能随意丢弃。</p>
</div>

<h3 class="sub">四、极限存在的两个准则</h3>
<p><strong>夹逼准则</strong>：若 g(x)≤f(x)≤h(x) 且 lim g(x)=lim h(x)=A，则 lim f(x)=A。适用于<strong>放缩后两端极限相等</strong>的情形，常用于求 n 项和或含 sin、cos 的不等式。</p>
<p><strong>单调有界准则</strong>：单调有界数列（函数）必有极限。适用于<strong>递推数列</strong>求极限。</p>

<h3 class="sub">五、洛必达法则（预备）</h3>
<p>用于求 0/0 或 ∞/∞ 型未定式：若 lim f(x)/g(x) 为 0/0 或 ∞/∞ 型，且 lim f'(x)/g'(x) 存在或为 ∞，则 lim f(x)/g(x) = lim f'(x)/g'(x)。详细应用见第 2 章。</p>

<h3 class="sub">六、七种未定式</h3>
<p>七种基本未定式：<strong>0/0、∞/∞、0·∞、∞−∞、1<sup>∞</sup>、0<sup>0</sup>、∞<sup>0</sup></strong>。其中 0/0 和 ∞/∞ 是基本型，其余须先转化：</p>
<ul class="fancy">
<li>0·∞ → 取倒数化为 0/0 或 ∞/∞</li>
<li>∞−∞ → 通分或有理化化为 0/0</li>
<li>1<sup>∞</sup>、0<sup>0</sup>、∞<sup>0</sup> → 取对数化为 0·∞，再转化</li>
</ul>

<div class="solution">
<div class="step"><div class="step-num">例1</div><div class="step-body">
<p>求 lim<sub>x→0</sub> (e<sup>x</sup>−1−x) / x²。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>当 x→0 时，e<sup>x</sup>−1 ~ x，但分子 e<sup>x</sup>−1−x 中若直接用 e<sup>x</sup>−1~x 替换得 (x−x)/x²=0，这是<strong>错误</strong>的，因为加减项不能单独替换。应使用泰勒展开（或洛必达）：</p>
<p>e<sup>x</sup> = 1 + x + x²/2 + o(x²)，故 e<sup>x</sup>−1−x = x²/2 + o(x²)。</p>
<p>原式 = lim<sub>x→0</sub> (x²/2 + o(x²)) / x² = 1/2。</p>
</div></div>
<div class="answer">极限值为 1/2</div>
</div>

<div class="solution">
<div class="step"><div class="step-num">例2</div><div class="step-body">
<p>求 lim<sub>x→∞</sub> (1 + 3/x)<sup>x</sup>。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>这是 1<sup>∞</sup> 型，用第二个重要极限。令 t = x/3，则 x = 3t，x→∞ 时 t→∞。</p>
<p>原式 = lim<sub>t→∞</sub> (1 + 1/t)<sup>3t</sup> = [lim<sub>t→∞</sub> (1+1/t)<sup>t</sup>]<sup>3</sup> = e<sup>3</sup>。</p>
</div></div>
<div class="answer">极限值为 e³</div>
</div>

<div class="solution">
<div class="step"><div class="step-num">例3</div><div class="step-body">
<p>求 lim<sub>n→∞</sub> (1/√(n²+1) + 1/√(n²+2) + … + 1/√(n²+n))。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>用<strong>夹逼准则</strong>。每项满足：1/√(n²+n) ≤ 1/√(n²+k) ≤ 1/√(n²+1)，k=1,…,n。共 n 项：</p>
<p>n/√(n²+n) ≤ S<sub>n</sub> ≤ n/√(n²+1)</p>
<p>lim<sub>n→∞</sub> n/√(n²+n) = lim 1/√(1+1/n) = 1，lim<sub>n→∞</sub> n/√(n²+1) = lim 1/√(1+1/n²) = 1。</p>
<p>由夹逼准则，原极限 = 1。</p>
</div></div>
<div class="answer">极限值为 1</div>
</div>
` },

    { id:"sec-continuous", num:"1.4", title:"连续性", kicker:"核心", lead:"连续性刻画函数不断裂的特征，间断点分类与连续运算是高频考点。", body: `
<h3 class="sub">一、连续的定义</h3>
<p>设函数 f(x) 在 x<sub>0</sub> 的某邻域有定义，若 lim<sub>x→x₀</sub> f(x) = f(x<sub>0</sub>)，则称 f 在 x<sub>0</sub> 处<strong>连续</strong>。</p>
<p>等价定义：lim<sub>x→x₀</sub> [f(x)−f(x<sub>0</sub>)] = 0，即当 Δx→0 时 Δy→0。用 ε-δ 语言：∀ε>0，∃δ>0，当 |x−x<sub>0</sub>|<δ 时 |f(x)−f(x<sub>0</sub>)|<ε。</p>
<div class="callout key">
<span class="callout-title">连续的三条件</span>
<p>f(x) 在 x<sub>0</sub> 连续 ⟺ ① f(x<sub>0</sub>) 有定义 ② lim<sub>x→x₀</sub> f(x) 存在 ③ 极限值等于函数值。三者缺一则不连续。</p>
</div>
<p><strong>左连续</strong>：lim<sub>x→x₀⁻</sub> f(x) = f(x<sub>0</sub>)；<strong>右连续</strong>：lim<sub>x→x₀⁺</sub> f(x) = f(x<sub>0</sub>)。f 在 x<sub>0</sub> 连续 ⟺ 左连续且右连续。</p>

<h3 class="sub">二、间断点及其分类</h3>
<p>若 f(x) 在 x<sub>0</sub> 不连续，则 x<sub>0</sub> 称为<strong>间断点</strong>。按左右极限是否存在分类：</p>
<table class="cmp">
<tr><th>类型</th><th>特征</th><th>子类</th><th>典型例子</th></tr>
<tr><td rowspan="2"><strong>第一类</strong></td><td rowspan="2">左右极限都存在</td><td>可去：左=右≠f(x₀)</td><td>sin x / x 在 x=0</td></tr>
<tr><td>跳跃：左≠右</td><td>sgn(x) 在 x=0</td></tr>
<tr><td rowspan="2"><strong>第二类</strong></td><td rowspan="2">左右极限至少一个不存在</td><td>无穷型</td><td>1/x 在 x=0</td></tr>
<tr><td>振荡型</td><td>sin(1/x) 在 x=0</td></tr>
</table>
<div class="callout warn">
<span class="callout-title">分类判别步骤</span>
<p>先求左右极限 lim<sub>x→x₀⁻</sub> f(x) 和 lim<sub>x→x₀⁺</sub> f(x)：① 若都存在且相等但不等于 f(x₀)（或 f(x₀) 无定义）→ 可去间断点；② 都存在但不等 → 跳跃间断点；③ 至少一个不存在（无穷或振荡）→ 第二类间断点。</p>
</div>

<h3 class="sub">三、连续函数的运算</h3>
<p><strong>四则运算</strong>：若 f、g 在 x<sub>0</sub> 连续，则 f±g、f·g 在 x<sub>0</sub> 连续；当 g(x<sub>0</sub>)≠0 时 f/g 也连续。</p>
<p><strong>复合函数</strong>：若 g 在 x<sub>0</sub> 连续，f 在 g(x<sub>0</sub>) 连续，则 f(g(x)) 在 x<sub>0</sub> 连续。</p>
<p><strong>反函数</strong>：严格单调连续函数的反函数仍连续。</p>
<div class="callout key">
<span class="callout-title">初等函数的连续性</span>
<p>基本初等函数在其定义域内连续；<strong>初等函数在其定义区间内连续</strong>。这是求初等函数极限的重要依据：若 x<sub>0</sub> 在定义区间内，则 lim<sub>x→x₀</sub> f(x) = f(x<sub>0</sub>)，即直接代入。</p>
</div>

<div class="solution">
<div class="step"><div class="step-num">例</div><div class="step-body">
<p>讨论 f(x) = (x²−1)/(x−1) 在 x=1 处的间断点类型。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>f(1) 无定义，故 x=1 是间断点。</p>
<p>lim<sub>x→1</sub> (x²−1)/(x−1) = lim<sub>x→1</sub> (x+1) = 2，左右极限都存在且相等。</p>
<p>左右极限存在 → 第一类；左=右=2≠f(1)（无定义）→ <strong>可去间断点</strong>。补充定义 f(1)=2 即可使其连续。</p>
</div></div>
<div class="answer">x=1 为可去间断点（第一类）</div>
</div>
` },

    { id:"sec-closed", num:"1.5", title:"闭区间上连续函数的性质", kicker:"理论", lead:"闭区间上连续函数具有最值、有界、零点、介值四大性质，是证明题的理论工具。", body: `
<h3 class="sub">一、最值定理</h3>
<p>若 f(x) 在<strong>闭区间 [a, b]</strong> 上连续，则 f 在 [a, b] 上必能取得<strong>最大值</strong>和<strong>最小值</strong>。</p>
<p>即存在 ξ<sub>1</sub>, ξ<sub>2</sub>∈[a, b]，使 f(ξ<sub>1</sub>) = max，f(ξ<sub>2</sub>) = min，且对一切 x∈[a,b] 有 m ≤ f(x) ≤ M。</p>

<h3 class="sub">二、有界性定理</h3>
<p>若 f(x) 在闭区间 [a, b] 上连续，则 f 在 [a, b] 上<strong>有界</strong>。这是最值定理的直接推论。</p>

<h3 class="sub">三、零点定理（根的存在性定理）</h3>
<div class="callout key">
<span class="callout-title">零点定理</span>
<p>若 f(x) 在 [a, b] 上连续，且 f(a)·f(b) < 0（端点值异号），则在 (a, b) 内<strong>至少存在一点 ξ</strong>，使 f(ξ) = 0。</p>
</div>
<div class="figure">
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;">
  <line x1="30" y1="150" x2="300" y2="150" stroke="#888" stroke-width="1.5"/>
  <line x1="30" y1="20" x2="30" y2="160" stroke="#888" stroke-width="1.5"/>
  <path d="M 50 50 Q 120 170 180 150 T 290 80" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <circle cx="55" cy="55" r="4" fill="#ef4444"/>
  <circle cx="285" cy="85" r="4" fill="#ef4444"/>
  <circle cx="160" cy="150" r="5" fill="#22c55e"/>
  <text x="42" y="45" font-size="13" fill="#ef4444">f(a)</text>
  <text x="275" y="78" font-size="13" fill="#ef4444">f(b)</text>
  <text x="150" y="172" font-size="13" fill="#22c55e">ξ</text>
  <text x="48" y="170" font-size="12" fill="#888">a</text>
  <text x="280" y="170" font-size="12" fill="#888">b</text>
</svg>
<div class="figure-caption">零点定理图示：连续曲线从负到正必穿过 x 轴</div>
</div>

<h3 class="sub">四、介值定理</h3>
<div class="callout key">
<span class="callout-title">介值定理</span>
<p>设 f(x) 在 [a, b] 上连续，m、M 分别为最小值和最大值，则对任意满足 m ≤ μ ≤ M 的实数 μ，至少存在一点 ξ∈[a, b]，使 f(ξ) = μ。</p>
</div>
<p><strong>推论</strong>：若 f 在 [a,b] 连续，f(a)≠f(b)，则对 f(a) 与 f(b) 之间的任一值 C，至少存在 ξ∈(a,b) 使 f(ξ)=C。零点定理是其 μ=0 的特例。</p>

<div class="callout warn">
<span class="callout-title">四大定理的共同前提</span>
<p>最值、有界、零点、介值定理都要求<strong>闭区间</strong>和<strong>连续</strong>两个条件同时成立。开区间或不连续函数不一定满足——例如 f(x)=1/x 在 (0,1] 连续但无界，f(x)=x 在 (0,1) 连续但取不到最值。</p>
</div>

<div class="solution">
<div class="step"><div class="step-num">例</div><div class="step-body">
<p>证明方程 x³ − 4x² + 1 = 0 在 (0, 1) 内至少有一个实根。</p>
</div></div>
<div class="step"><div class="step-num">证</div><div class="step-body">
<p>令 f(x) = x³ − 4x² + 1，f(x) 是多项式，在闭区间 [0, 1] 上连续。</p>
<p>f(0) = 0 − 0 + 1 = 1 > 0，f(1) = 1 − 4 + 1 = −2 < 0。</p>
<p>f(0)·f(1) = 1×(−2) = −2 < 0，端点值异号。</p>
<p>由<strong>零点定理</strong>，∃ξ∈(0, 1) 使 f(ξ) = 0，即方程在 (0,1) 内至少有一个实根。</p>
</div></div>
<div class="answer">证毕：方程在 (0,1) 内至少有一实根</div>
</div>

<div class="callout exam">
<span class="callout-title">章末总结</span>
<p>本章核心：① 函数性质判别 ② 极限计算（等价替换+洛必达+泰勒+夹逼+单调有界）③ 间断点分类 ④ 闭区间连续函数四大定理的应用证明。计算题注意未定式类型转化，证明题善用零点定理构造辅助函数。</p>
</div>
` },
  ],
  hotspots: [
    { title:"等价无穷小替换", desc:"只能替换乘除因子，加减项慎用", lvl:"h" },
    { title:"两个重要极限", desc:"sinx/x=1 与 (1+1/x)^x=e 的推广形式", lvl:"h" },
    { title:"间断点分类", desc:"可去/跳跃/第二类的判别，分段函数分界点", lvl:"h" },
    { title:"零点定理应用", desc:"证明方程根的存在性，构造辅助函数", lvl:"h" },
    { title:"夹逼准则", desc:"n 项和、含三角函数的放缩求极限", lvl:"m" },
    { title:"单调有界准则", desc:"递推数列求极限，先证有界再证单调", lvl:"m" },
    { title:"1^∞型极限", desc:"取对数或用第二个重要极限", lvl:"m" },
    { title:"保号性", desc:"极限符号与函数符号的关系及逆否命题", lvl:"m" },
    { title:"函数奇偶性与周期性", desc:"定义域对称条件及运算规律", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-function", q:"函数 f(x) = ln(x²−1) 的定义域是？", options:["(−1,1)","(−∞,−1)∪(1,+∞)","[−1,1]","(−∞,+∞)"], answer:1, explain:"x²−1>0 ⟹ x>1 或 x<−1，定义域为 (−∞,−1)∪(1,+∞)。" },
  { type:"choice", sec:"sec-function", q:"下列函数中为偶函数的是？", options:["f(x)=x³","f(x)=x²+sin x","f(x)=cos x+x²","f(x)=ln(x+√(1+x²))"], answer:2, explain:"cos(−x)=cos x，(−x)²=x²，故 cos x+x² 为偶函数。A奇，B非奇非偶，D为奇函数（反双曲正弦的变形）。" },
  { type:"tf", sec:"sec-function", q:"若 f(x) 与 g(x) 都是奇函数，则 f(x)·g(x) 是偶函数。", answer:1, explain:"f(−x)g(−x)=(−f(x))(−g(x))=f(x)g(x)，故乘积为偶函数，命题正确。" },
  { type:"choice", sec:"sec-limit", q:"lim(x→0) (x·sin(1/x)) 的值为？", options:["1","0","∞","不存在"], answer:1, explain:"|sin(1/x)|≤1，故 |x·sin(1/x)|≤|x|→0，由夹逼准则极限为 0。无穷小×有界量=无穷小。" },
  { type:"choice", sec:"sec-limit", q:"设 lim(x→x₀) f(x)=A>0，则在 x₀ 的某去心邻域内？", options:["f(x)>0","f(x)≥0","f(x)=A","f(x)<0"], answer:0, explain:"由保号性，A>0 时存在去心邻域使 f(x)>0（取 ε=A/2 即可证 f(x)>A/2>0）。注意是严格大于。" },
  { type:"tf", sec:"sec-limit", q:"若 f(x) 在 x₀ 去心邻域内 f(x)>0 且 lim f(x)=A，则 A>0。", answer:0, explain:"保号性的逆否只能得 A≥0。反例：f(x)=x²>0（x≠0）但 lim(x→0) x²=0，命题错误。" },
  { type:"choice", sec:"sec-compute", q:"lim(x→0) (1−cos x)/(x²) = ?", options:["1","1/2","0","2"], answer:1, explain:"1−cos x ~ x²/2，故 (1−cos x)/x² ~ (x²/2)/x² = 1/2。" },
  { type:"choice", sec:"sec-compute", q:"lim(x→0) (e^x−1−x)/x² = ?", options:["1/2","1/6","1","0"], answer:0, explain:"e^x=1+x+x²/2+o(x²)，e^x−1−x=x²/2+o(x²)，除以 x² 得 1/2。加减项不能用 e^x−1~x 单独替换。" },
  { type:"tf", sec:"sec-compute", q:"等价无穷小替换可以对加减项中的各项分别替换。", answer:0, explain:"错误。等价无穷小只能替换乘除因子，加减项分别替换可能改变精度导致错误，如 (tan x−sin x)/x³ 中分别替换会得 0，实际为 1/2。" },
  { type:"choice", sec:"sec-compute", q:"lim(x→∞) (1+2/x)^x = ?", options:["e","e²","e^(1/2)","1"], answer:1, explain:"令 t=x/2，(1+1/t)^(2t)=[(1+1/t)^t]²→e²。" },
  { type:"tf", sec:"sec-continuous", q:"初等函数在其定义域内处处连续。", answer:1, explain:"正确。初等函数在其定义区间内连续（定义域内每个点都在某定义区间内，故连续）。" },
  { type:"choice", sec:"sec-continuous", q:"函数 f(x)=x·sin(1/x)（x≠0），f(0)=1，则 x=0 是？", options:["连续点","可去间断点","跳跃间断点","第二类间断点"], answer:1, explain:"lim(x→0) x·sin(1/x)=0（无穷小×有界），f(0)=1，极限存在但不等于函数值，故为可去间断点。" },
  { type:"tf", sec:"sec-closed", q:"f(x) 在 (a,b) 上连续，则 f 在 (a,b) 上必有界。", answer:0, explain:"错误。反例 f(x)=1/x 在 (0,1) 连续但无界。闭区间+连续才有界。" },
  { type:"choice", sec:"sec-closed", q:"证明方程 x⁵−3x=1 在 (1,2) 内至少有一个根，需要用？", options:["拉格朗日中值定理","零点定理","罗尔定理","介值定理"], answer:1, explain:"f(x)=x⁵−3x−1 连续，f(1)=1−3−1=−3<0，f(2)=32−6−1=25>0，端点异号，用零点定理。" },
] }.questions });
