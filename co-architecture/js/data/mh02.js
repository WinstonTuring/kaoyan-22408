window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh02"] = Object.assign({
  meta: { title: "一元函数微分学", subtitle: "考研数学 · 高等数学 · 考研精讲" },
  sections: [
    { id:"sec-derivative", num:"2.1", title:"导数与微分概念", kicker:"核心", lead:"导数刻画函数的变化率，微分刻画函数的局部线性近似，二者是微分学的基石。", body: `
<h3 class="sub">一、导数的定义</h3>
<p>设函数 y=f(x) 在 x<sub>0</sub> 的某邻域有定义，若极限</p>
<p style="text-align:center;"><strong>f'(x<sub>0</sub>) = lim<sub>Δx→0</sub> [f(x<sub>0</sub>+Δx) − f(x<sub>0</sub>)] / Δx = lim<sub>x→x₀</sub> [f(x)−f(x<sub>0</sub>)] / (x−x<sub>0</sub>)</strong></p>
<p>存在，则称 f 在 x<sub>0</sub> 处<strong>可导</strong>，该极限值为 x<sub>0</sub> 处的<strong>导数</strong>。</p>
<p><strong>左导数</strong> f'<sub>−</sub>(x<sub>0</sub>) = lim<sub>Δx→0⁻</sub> Δy/Δx；<strong>右导数</strong> f'<sub>+</sub>(x<sub>0</sub>) = lim<sub>Δx→0⁺</sub> Δy/Δx。</p>
<div class="callout key">
<span class="callout-title">可导的充要条件</span>
<p>f(x) 在 x<sub>0</sub> 可导 ⟺ <strong>左导数与右导数都存在且相等</strong>：f'<sub>−</sub>(x<sub>0</sub>) = f'<sub>+</sub>(x<sub>0</sub>)。分段函数在分界点的可导性必须用此判断。</p>
</div>

<h3 class="sub">二、可导与连续的关系</h3>
<div class="callout key">
<span class="callout-title">核心关系</span>
<p><strong>可导必连续，连续不一定可导</strong>。即 f 在 x<sub>0</sub> 可导 ⟹ f 在 x<sub>0</sub> 连续；但反之不成立。经典反例：f(x)=|x| 在 x=0 连续但不可导（左导=−1，右导=1）。</p>
</div>
<table class="cmp">
<tr><th>关系</th><th>结论</th><th>典型反例</th></tr>
<tr><td>可导 ⟹ 连续</td><td>成立</td><td>—</td></tr>
<tr><td>连续 ⟹ 可导</td><td>不成立</td><td>|x| 在 x=0</td></tr>
<tr><td>不连续 ⟹ 不可导</td><td>成立（逆否命题）</td><td>—</td></tr>
<tr><td>不可导 ⟹ 不连续</td><td>不成立</td><td>|x| 在 x=0</td></tr>
</table>

<h3 class="sub">三、导数的几何意义</h3>
<p>f'(x<sub>0</sub>) 是曲线 y=f(x) 在点 (x<sub>0</sub>, f(x<sub>0</sub>)) 处<strong>切线的斜率</strong>。</p>
<p><strong>切线方程</strong>：y − f(x<sub>0</sub>) = f'(x<sub>0</sub>)(x − x<sub>0</sub>)</p>
<p><strong>法线方程</strong>：y − f(x<sub>0</sub>) = −1/f'(x<sub>0</sub>) · (x − x<sub>0</sub>)（当 f'(x<sub>0</sub>)≠0）</p>
<div class="figure">
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;">
  <line x1="20" y1="160" x2="300" y2="160" stroke="#888" stroke-width="1"/>
  <line x1="40" y1="15" x2="40" y2="170" stroke="#888" stroke-width="1"/>
  <path d="M 40 140 Q 130 30 290 60" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <line x1="80" y1="120" x2="260" y2="40" stroke="#ef4444" stroke-width="2"/>
  <line x1="120" y1="170" x2="220" y2="20" stroke="#22c55e" stroke-width="2" stroke-dasharray="5,3"/>
  <circle cx="170" cy="75" r="4" fill="#333"/>
  <text x="250" y="35" font-size="12" fill="#ef4444">切线</text>
  <text x="225" y="22" font-size="12" fill="#22c55e">法线</text>
  <text x="175" y="72" font-size="11" fill="#333">P</text>
</svg>
<div class="figure-caption">切线斜率=f'(x₀)，法线斜率=−1/f'(x₀)</div>
</div>

<h3 class="sub">四、微分的概念</h3>
<p>若 Δy = f(x+Δx) − f(x) 可表示为 A·Δx + o(Δx)，其中 A 与 Δx 无关，则称 f 在 x 处<strong>可微</strong>，A·Δx 称为<strong>微分</strong>，记 dy = A·Δx。</p>
<div class="callout key">
<span class="callout-title">可微与可导等价</span>
<p>一元函数中，<strong>可微 ⟺ 可导</strong>，且 dy = f'(x)dx。微分是函数增量 Δy 的<strong>线性主部</strong>，当 |Δx| 很小时可用 dy 近似 Δy。</p>
</div>

<div class="solution">
<div class="step"><div class="step-num">例1</div><div class="step-body">
<p>设 f(x) = x|x|，求 f'(0)。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>这是分段函数：x≥0 时 f(x)=x²，x<0 时 f(x)=−x²。</p>
<p>f'<sub>+</sub>(0) = lim<sub>x→0⁺</sub> (x²−0)/x = lim<sub>x→0⁺</sub> x = 0</p>
<p>f'<sub>−</sub>(0) = lim<sub>x→0⁻</sub> (−x²−0)/x = lim<sub>x→0⁻</sub> (−x) = 0</p>
<p>左导=右导=0，故 f'(0)=0。f 在 x=0 可导。</p>
</div></div>
<div class="answer">f'(0) = 0</div>
</div>

<div class="solution">
<div class="step"><div class="step-num">例2</div><div class="step-body">
<p>求曲线 y = x³ 在点 (1,1) 处的切线方程与法线方程。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>y' = 3x²，在 x=1 处斜率 k = y'(1) = 3。</p>
<p>切线方程：y − 1 = 3(x − 1)，即 <strong>3x − y − 2 = 0</strong>。</p>
<p>法线斜率 = −1/3，法线方程：y − 1 = −1/3·(x − 1)，即 <strong>x + 3y − 4 = 0</strong>。</p>
</div></div>
<div class="answer">切线 3x−y−2=0，法线 x+3y−4=0</div>
</div>
` },

    { id:"sec-rules", num:"2.2", title:"求导法则", kicker:"计算", lead:"熟练掌握各类求导法则是微分学的基本功，是后续一切计算的基础。", body: `
<h3 class="sub">一、四则运算法则</h3>
<p>设 u=u(x)，v=v(x) 可导：</p>
<ul class="fancy">
<li>(u ± v)' = u' ± v'</li>
<li>(u·v)' = u'v + uv'；特别 (cu)' = cu'（c 为常数）</li>
<li>(u/v)' = (u'v − uv') / v²（v≠0）</li>
</ul>

<h3 class="sub">二、复合函数求导（链式法则）</h3>
<div class="callout key">
<span class="callout-title">链式法则</span>
<p>若 y=f(u)，u=g(x) 都可导，则复合函数 y=f(g(x)) 的导数为：<strong>[f(g(x))]' = f'(u)·g'(x)</strong>，即 dy/dx = (dy/du)·(du/dx)。多层复合逐层求导，由外向内。</p>
</div>

<h3 class="sub">三、反函数求导</h3>
<p>若 y=f(x) 严格单调可导且 f'(x)≠0，则反函数 x=f⁻¹(y) 的导数为：<strong>(f⁻¹)'(y) = 1/f'(x)</strong>，即 dx/dy = 1/(dy/dx)。</p>

<h3 class="sub">四、隐函数求导</h3>
<p>对方程 F(x,y)=0 两端同时对 x 求导（注意 y 是 x 的函数，遇到 y 用链式法则），然后解出 dy/dx。</p>

<h3 class="sub">五、参数方程求导</h3>
<p>若 x=x(t)，y=y(t) 可导且 x'(t)≠0，则 <strong>dy/dx = y'(t)/x'(t)</strong>。二阶导数 d²y/dx² = d/dx(dy/dx) = [y''(t)x'(t) − y'(t)x''(t)] / [x'(t)]³。</p>
<div class="callout warn">
<span class="callout-title">参数方程二阶导易错</span>
<p>求 d²y/dx² 时不能简单地写成 y''(t)/x''(t)。正确做法是对 dy/dx = y'(t)/x'(t) 再对 x 求导，需通过 t 为中间变量用链式法则：d²y/dx² = (d/dt)(dy/dx) / (dx/dt)。</p>
</div>

<h3 class="sub">六、对数求导法</h3>
<p>对 y=f(x) 两边取对数再求导，适用于：<strong>幂指函数</strong> y=u(x)<sup>v(x)</sup> 和<strong>连乘连除</strong>形式。</p>

<h3 class="sub">七、高阶导数</h3>
<p>对导函数再求导得二阶导数 (f')'=f''，依此类推。常用高阶导数公式：</p>
<ul class="fancy">
<li>(sin x)<sup>(n)</sup> = sin(x + nπ/2)</li>
<li>(cos x)<sup>(n)</sup> = cos(x + nπ/2)</li>
<li>(e<sup>x</sup>)<sup>(n)</sup> = e<sup>x</sup>；(a<sup>x</sup>)<sup>(n)</sup> = a<sup>x</sup>(ln a)<sup>n</sup></li>
<li>(1/(1+x))<sup>(n)</sup> = (−1)<sup>n</sup>·n!/(1+x)<sup>n+1</sup></li>
<li>(ln(1+x))<sup>(n)</sup> = (−1)<sup>n−1</sup>·(n−1)!/(1+x)<sup>n</sup></li>
</ul>

<div class="solution">
<div class="step"><div class="step-num">例1</div><div class="step-body">
<p>设 y = x<sup>sin x</sup>（x>0），求 y'。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>幂指函数用<strong>对数求导法</strong>。两边取对数：ln y = sin x · ln x。</p>
<p>两边对 x 求导：y'/y = cos x · ln x + sin x · (1/x)。</p>
<p>y' = y · [cos x · ln x + sin x / x] = x<sup>sin x</sup> · [cos x · ln x + sin x / x]。</p>
</div></div>
<div class="answer">y' = x^sin x · (cos x · ln x + sin x/x)</div>
</div>

<div class="solution">
<div class="step"><div class="step-num">例2</div><div class="step-body">
<p>设 x = t²，y = t³，求 d²y/dx²。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>dy/dx = y'(t)/x'(t) = 3t²/2t = 3t/2。</p>
<p>d²y/dx² = (d/dt)(3t/2) / (dx/dt) = (3/2) / (2t) = 3/(4t)。</p>
</div></div>
<div class="answer">d²y/dx² = 3/(4t)</div>
</div>
` },

    { id:"sec-mvt", num:"2.3", title:"微分中值定理", kicker:"理论", lead:"罗尔、拉格朗日、柯西三大中值定理是微分学的理论核心，是证明题的利器。", body: `
<h3 class="sub">一、罗尔定理</h3>
<div class="callout key">
<span class="callout-title">罗尔定理</span>
<p>若 f(x) 满足：① 在 [a,b] 上连续 ② 在 (a,b) 内可导 ③ f(a)=f(b)，则在 (a,b) 内<strong>至少存在一点 ξ</strong>，使 f'(ξ)=0。</p>
</div>
<p>几何意义：在两个等高端点之间的连续可导曲线上，至少有一处的切线是水平的。</p>

<h3 class="sub">二、拉格朗日中值定理</h3>
<div class="callout key">
<span class="callout-title">拉格朗日中值定理</span>
<p>若 f(x) 满足：① 在 [a,b] 上连续 ② 在 (a,b) 内可导，则在 (a,b) 内<strong>至少存在一点 ξ</strong>，使 <strong>f'(ξ) = [f(b)−f(a)] / (b−a)</strong>。</p>
</div>
<p>几何意义：连续可导曲线弧上至少有一点的切线平行于两端点连线。<strong>罗尔定理是拉格朗日定理 f(a)=f(b) 的特例。</strong></p>
<div class="figure">
<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;">
  <line x1="20" y1="150" x2="300" y2="150" stroke="#888" stroke-width="1"/>
  <line x1="40" y1="15" x2="40" y2="160" stroke="#888" stroke-width="1"/>
  <path d="M 50 130 Q 120 20 180 90 Q 230 130 290 40" fill="none" stroke="#3b82f6" stroke-width="2.5"/>
  <line x1="55" y1="128" x2="285" y2="42" stroke="#999" stroke-width="1.5" stroke-dasharray="6,3"/>
  <line x1="130" y1="60" x2="230" y2="105" stroke="#ef4444" stroke-width="2"/>
  <circle cx="50" cy="130" r="3" fill="#333"/>
  <circle cx="290" cy="40" r="3" fill="#333"/>
  <circle cx="178" cy="88" r="4" fill="#22c55e"/>
  <text x="185" y="85" font-size="12" fill="#22c55e">ξ</text>
</svg>
<div class="figure-caption">拉格朗日中值定理：ξ 处切线平行于弦 AB</div>
</div>

<h3 class="sub">三、柯西中值定理</h3>
<div class="callout key">
<span class="callout-title">柯西中值定理</span>
<p>若 f(x)、g(x) 满足：① 在 [a,b] 上连续 ② 在 (a,b) 内可导 ③ g'(x)≠0（∀x∈(a,b)），则在 (a,b) 内<strong>至少存在一点 ξ</strong>，使 <strong>[f(b)−f(a)] / [g(b)−g(a)] = f'(ξ) / g'(ξ)</strong>。</p>
</div>

<h3 class="sub">四、三定理的关系与应用</h3>
<table class="cmp">
<tr><th>定理</th><th>结论</th><th>关系</th></tr>
<tr><td>罗尔</td><td>f'(ξ)=0</td><td>拉格朗日 f(a)=f(b) 的特例</td></tr>
<tr><td>拉格朗日</td><td>f'(ξ)=[f(b)−f(a)]/(b−a)</td><td>柯西 g(x)=x 的特例</td></tr>
<tr><td>柯西</td><td>[f(b)−f(a)]/[g(b)−g(a)]=f'(ξ)/g'(ξ)</td><td>最一般形式</td></tr>
</table>
<div class="callout warn">
<span class="callout-title">证明题构造辅助函数技巧</span>
<p>证明含 ξ 的等式时，常通过<strong>构造辅助函数</strong>用罗尔定理。关键是将等式变形为 F'(ξ)=0 的形式，反推 F(x)。如证 f'(ξ)+f(ξ)=0，令 F(x)=e<sup>x</sup>f(x)，则 F'(x)=e<sup>x</sup>[f'(x)+f(x)]，用罗尔定理即可。</p>
</div>

<div class="solution">
<div class="step"><div class="step-num">例</div><div class="step-body">
<p>证明：当 x>0 时，x/(1+x) < ln(1+x) < x。</p>
</div></div>
<div class="step"><div class="step-num">证</div><div class="step-body">
<p>令 f(t) = ln(1+t)，f 在 [0, x] 上连续可导，由<strong>拉格朗日中值定理</strong>，∃ξ∈(0,x) 使：</p>
<p>ln(1+x) − ln1 = f'(ξ)·x = x/(1+ξ)。</p>
<p>因 0<ξ<x，故 1/(1+x) < 1/(1+ξ) < 1，两边乘 x（x>0）：</p>
<p>x/(1+x) < x/(1+ξ) < x，即 x/(1+x) < ln(1+x) < x。证毕。</p>
</div></div>
<div class="answer">证毕</div>
</div>
` },

    { id:"sec-taylor", num:"2.4", title:"洛必达法则与泰勒公式", kicker:"计算", lead:"洛必达法则与泰勒公式是处理未定式极限的两大武器，相辅相成。", body: `
<h3 class="sub">一、洛必达法则</h3>
<div class="callout key">
<span class="callout-title">洛必达法则</span>
<p>设 f、g 在 x<sub>0</sub> 的某去心邻域可导，g'(x)≠0，且 lim<sub>x→x₀</sub> f(x)/g(x) 为 <strong>0/0 型或 ∞/∞ 型</strong>未定式。若 lim<sub>x→x₀</sub> f'(x)/g'(x) 存在或为 ∞，则 <strong>lim f(x)/g(x) = lim f'(x)/g'(x)</strong>。</p>
</div>
<div class="callout warn">
<span class="callout-title">使用注意</span>
<p>① 必须先验证是 0/0 或 ∞/∞ 型才能用；② 若 lim f'/g' 不存在也非 ∞，不能断言原极限不存在（法则失效，须换方法）；③ 可连续使用，每次使用前须重新验证类型；④ 与等价无穷小结合使用更高效——能等价替换的先替换以简化求导。</p>
</div>

<h3 class="sub">二、泰勒公式</h3>
<p><strong>带拉格朗日余项的泰勒公式</strong>：若 f(x) 在 x<sub>0</sub> 的某邻域内有 n+1 阶导数，则</p>
<p>f(x) = f(x<sub>0</sub>) + f'(x<sub>0</sub>)(x−x<sub>0</sub>) + f''(x<sub>0</sub>)/2!·(x−x<sub>0</sub>)² + … + f<sup>(n)</sup>(x<sub>0</sub>)/n!·(x−x<sub>0</sub>)<sup>n</sup> + R<sub>n</sub>(x)</p>
<p>其中拉格朗日余项 R<sub>n</sub>(x) = f<sup>(n+1)</sup>(ξ)/(n+1)!·(x−x<sub>0</sub>)<sup>n+1</sup>，ξ 介于 x 与 x<sub>0</sub> 之间。</p>
<p><strong>皮亚诺余项</strong>：R<sub>n</sub>(x) = o((x−x<sub>0</sub>)<sup>n</sup>)，只需 f 有 n 阶导数，用于求极限。</p>

<h3 class="sub">三、常用麦克劳林展开（x₀=0）★必背</h3>
<table class="cmp">
<tr><th>函数</th><th>展开式（至 x⁴ 或更高）</th></tr>
<tr><td><strong>e<sup>x</sup></strong></td><td>1 + x + x²/2! + x³/3! + x⁴/4! + …</td></tr>
<tr><td><strong>sin x</strong></td><td>x − x³/3! + x⁵/5! − …</td></tr>
<tr><td><strong>cos x</strong></td><td>1 − x²/2! + x⁴/4! − …</td></tr>
<tr><td><strong>ln(1+x)</strong></td><td>x − x²/2 + x³/3 − x⁴/4 + …</td></tr>
<tr><td><strong>(1+x)<sup>α</sup></strong></td><td>1 + αx + α(α−1)/2!·x² + α(α−1)(α−2)/3!·x³ + …</td></tr>
<tr><td><strong>1/(1−x)</strong></td><td>1 + x + x² + x³ + …</td></tr>
</table>
<div class="callout key">
<span class="callout-title">泰勒公式求极限策略</span>
<p>当等价无穷小和洛必达都不便使用（特别是<strong>加减抵消</strong>导致等价替换失效、或洛必达求导繁琐）时，用泰勒展开<strong>展开到分子分母同阶</strong>的最低次项，是最高效准确的方法。</p>
</div>

<div class="solution">
<div class="step"><div class="step-num">例1</div><div class="step-body">
<p>求 lim<sub>x→0</sub> (x − sin x) / x³。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>用<strong>泰勒展开</strong>：sin x = x − x³/6 + o(x³)，故 x − sin x = x³/6 + o(x³)。</p>
<p>原式 = lim<sub>x→0</sub> (x³/6 + o(x³)) / x³ = 1/6。</p>
<p>（若用洛必达需连续求导三次：0/0→(1−cos x)/3x²→sin x/6x→1/6，亦可得同样结果。）</p>
</div></div>
<div class="answer">极限值为 1/6</div>
</div>

<div class="solution">
<div class="step"><div class="step-num">例2</div><div class="step-body">
<p>求 lim<sub>x→0</sub> [e<sup>x</sup> − 1 − x − x²/2] / x³。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>用<strong>泰勒展开</strong>：e<sup>x</sup> = 1 + x + x²/2 + x³/6 + o(x³)。</p>
<p>分子 = (1 + x + x²/2 + x³/6 + o(x³)) − 1 − x − x²/2 = x³/6 + o(x³)。</p>
<p>原式 = lim<sub>x→0</sub> (x³/6 + o(x³)) / x³ = 1/6。</p>
</div></div>
<div class="answer">极限值为 1/6</div>
</div>
` },

    { id:"sec-application", num:"2.5", title:"导数应用", kicker:"应用", lead:"利用导数研究函数的单调性、极值、凹凸性、渐近线等整体性态，是考研的必考内容。", body: `
<h3 class="sub">一、单调性</h3>
<p>设 f(x) 在 [a,b] 上连续，(a,b) 内可导：</p>
<ul class="fancy">
<li>若 f'(x)>0（∀x∈(a,b)），则 f 在 [a,b] 上<strong>单调增加</strong></li>
<li>若 f'(x)<0（∀x∈(a,b)），则 f 在 [a,b] 上<strong>单调减少</strong></li>
</ul>
<div class="callout warn">
<span class="callout-title">单调性注意</span>
<p>若 f'(x)≥0 且 f'(x)=0 的点不构成区间（即只在离散点取零），则 f 仍单调增加。如 f(x)=x³，f'(0)=0 但 f 在 ℝ 上单调增。</p>
</div>

<h3 class="sub">二、极值及其判别</h3>
<p><strong>极值必要条件</strong>：若 f 在 x<sub>0</sub> 取得极值且可导，则 f'(x<sub>0</sub>)=0（费马定理）。极值点只能是<strong>驻点</strong>（f'=0）或<strong>不可导点</strong>。</p>
<table class="cmp">
<tr><th>判别法</th><th>条件</th><th>结论</th></tr>
<tr><td><strong>一阶判别法</strong></td><td>x 过 x₀ 时 f' 由正变负</td><td>x₀ 为极大值点</td></tr>
<tr><td></td><td>x 过 x₀ 时 f' 由负变正</td><td>x₀ 为极小值点</td></tr>
<tr><td></td><td>f' 不变号</td><td>x₀ 不是极值点</td></tr>
<tr><td><strong>二阶判别法</strong></td><td>f'(x₀)=0 且 f''(x₀)<0</td><td>x₀ 为极大值点</td></tr>
<tr><td></td><td>f'(x₀)=0 且 f''(x₀)>0</td><td>x₀ 为极小值点</td></tr>
</table>

<h3 class="sub">三、最值</h3>
<p>求 f 在 [a,b] 上最值的方法：求出所有<strong>驻点</strong>和<strong>不可导点</strong>的函数值，与<strong>端点值</strong> f(a)、f(b) 比较，最大者为最大值，最小者为最小值。</p>

<h3 class="sub">四、凹凸性与拐点</h3>
<p>设 f(x) 在 (a,b) 内二阶可导：</p>
<ul class="fancy">
<li>f''(x)>0 ⟹ 曲线<strong>凹</strong>（凹向上 / 下凸）</li>
<li>f''(x)<0 ⟹ 曲线<strong>凸</strong>（凹向下 / 上凸）</li>
<li><strong>拐点</strong>：凹凸性改变的点，是曲线上坐标点 (x₀, f(x₀))</li>
</ul>
<div class="callout warn">
<span class="callout-title">极值点与拐点的区别</span>
<p>极值点是 x 轴上的点（横坐标），拐点是曲线上的点（坐标点对）。f''(x₀)=0 是拐点的<strong>必要条件</strong>（若 f'' 连续），还需 f'' 在 x₀ 两侧变号才确认是拐点。</p>
</div>

<h3 class="sub">五、渐近线</h3>
<ul class="fancy">
<li><strong>水平渐近线</strong>：若 lim<sub>x→∞</sub> f(x)=A，则 y=A 为水平渐近线</li>
<li><strong>垂直渐近线</strong>：若 lim<sub>x→x₀</sub> f(x)=∞，则 x=x₀ 为垂直渐近线</li>
<li><strong>斜渐近线</strong>：若 k=lim<sub>x→∞</sub> f(x)/x 存在且≠0，b=lim<sub>x→∞</sub> [f(x)−kx] 存在，则 y=kx+b 为斜渐近线</li>
</ul>

<h3 class="sub">六、曲率</h3>
<p>曲线 y=f(x) 在点 (x,y) 处的<strong>曲率</strong> K = |y''| / (1 + y'²)<sup>3/2</sup>，曲率半径 R = 1/K。</p>

<div class="solution">
<div class="step"><div class="step-num">例1</div><div class="step-body">
<p>求 f(x) = x³ − 3x + 1 的极值。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>f'(x) = 3x² − 3 = 3(x²−1)，令 f'(x)=0 得 x=±1（驻点）。</p>
<p>f''(x) = 6x。f''(1)=6>0 ⟹ x=1 为<strong>极小值点</strong>，f(1)=1−3+1=−1。</p>
<p>f''(−1)=−6<0 ⟹ x=−1 为<strong>极大值点</strong>，f(−1)=−1+3+1=3。</p>
</div></div>
<div class="answer">极大值 f(−1)=3，极小值 f(1)=−1</div>
</div>

<div class="solution">
<div class="step"><div class="step-num">例2</div><div class="step-body">
<p>求 y = (x²+1)/x 的渐近线。</p>
</div></div>
<div class="step"><div class="step-num">解</div><div class="step-body">
<p>y = x + 1/x。</p>
<p><strong>垂直渐近线</strong>：x→0 时 y→∞，故 x=0。</p>
<p><strong>斜渐近线</strong>：k=lim<sub>x→∞</sub> y/x = lim (1 + 1/x²) = 1；b=lim<sub>x→∞</sub> (y−x) = lim (1/x) = 0。故 y=x。</p>
</div></div>
<div class="answer">垂直渐近线 x=0，斜渐近线 y=x</div>
</div>

<div class="callout exam">
<span class="callout-title">章末总结</span>
<p>本章核心：① 导数定义（分段点用左右导）② 求导法则（链式+对数+参数+隐函数）③ 三大中值定理（构造辅助函数证明）④ 洛必达+泰勒求极限 ⑤ 导数应用（单调极值凹凸渐近线综合分析函数性态）。泰勒展开是高精度求极限的首选。</p>
</div>
` },
  ],
  hotspots: [
    { title:"导数定义", desc:"增量比极限，分段点用左右导判断可导性", lvl:"h" },
    { title:"可导与连续关系", desc:"可导必连续，连续不一定可导", lvl:"h" },
    { title:"拉格朗日中值定理", desc:"证明不等式与等式的核心工具", lvl:"h" },
    { title:"洛必达法则", desc:"0/0和∞/∞型，注意使用前提", lvl:"h" },
    { title:"泰勒公式求极限", desc:"展开到同阶最低次项，加减抵消时首选", lvl:"h" },
    { title:"单调性与极值判别", desc:"一阶二阶判别法，驻点与不可导点", lvl:"h" },
    { title:"链式法则", desc:"复合函数逐层求导，由外向内", lvl:"m" },
    { title:"渐近线", desc:"水平/垂直/斜三类渐近线的求法", lvl:"m" },
    { title:"凹凸性与拐点", desc:"二阶导符号判凹凸，拐点是坐标点", lvl:"m" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-derivative", q:"函数 f(x) = |x| 在 x=0 处？", options:["可导且连续","连续但不可导","可导但不连续","不连续且不可导"], answer:1, explain:"f(0)=0 连续。f'₊(0)=lim(x→0⁺)|x|/x=1，f'₋(0)=lim(x→0⁻)|x|/x=−1，左导≠右导，故不可导。" },
  { type:"choice", sec:"sec-derivative", q:"设 f(x) 在 x₀ 可导，则 lim(Δx→0) [f(x₀+2Δx)−f(x₀)]/Δx = ?", options:["f'(x₀)","2f'(x₀)","f'(x₀)/2","不存在"], answer:1, explain:"令 h=2Δx，则 Δx=h/2，原式=lim(h→0) 2[f(x₀+h)−f(x₀)]/h = 2f'(x₀)。" },
  { type:"tf", sec:"sec-derivative", q:"一元函数可微与可导互为充要条件。", answer:1, explain:"正确。一元函数中可微⟺可导，且 dy=f'(x)dx。" },
  { type:"choice", sec:"sec-rules", q:"设 y = e^(sin x)，则 dy/dx = ?", options:["e^(sin x)","e^(sin x)·cos x","e^(sin x)·sin x","cos x"], answer:1, explain:"链式法则：dy/dx = e^(sin x)·(sin x)' = e^(sin x)·cos x。" },
  { type:"choice", sec:"sec-rules", q:"设 y = x^x（x>0），则 y' = ?", options:["x·x^(x−1)","x^x·ln x","x^x·(ln x+1)","x^x"], answer:2, explain:"对数求导：ln y = x ln x，y'/y = ln x + 1，y' = x^x(ln x + 1)。" },
  { type:"tf", sec:"sec-rules", q:"参数方程 x=x(t), y=y(t) 的二阶导数 d²y/dx² = y''(t)/x''(t)。", answer:0, explain:"错误。d²y/dx² = (d/dt)(dy/dx)/(dx/dt)，不能简单写成 y''(t)/x''(t)。" },
  { type:"choice", sec:"sec-mvt", q:"罗尔定理是拉格朗日中值定理在什么条件下的特例？", options:["f(a)=f(b)","f'(a)=0","f(a)=0","g(x)=x"], answer:0, explain:"拉格朗日定理中当 f(a)=f(b) 时，f'(ξ)=[f(b)−f(a)]/(b−a)=0，即罗尔定理。" },
  { type:"choice", sec:"sec-mvt", q:"在 [a,b] 上连续可导的函数，f(b)−f(a) = ?", options:["f'(a)(b−a)","f'(b)(b−a)","f'(ξ)(b−a)，ξ∈(a,b)","f'(ξ)(b+a)"], answer:2, explain:"拉格朗日中值定理：f(b)−f(a)=f'(ξ)(b−a)，ξ∈(a,b)。" },
  { type:"tf", sec:"sec-mvt", q:"拉格朗日中值定理要求函数在闭区间连续且开区间可导。", answer:1, explain:"正确。两个条件：[a,b]连续、(a,b)可导，缺一不可。" },
  { type:"choice", sec:"sec-taylor", q:"sin x 的麦克劳林展开式（前三项）为？", options:["1−x²/2+x⁴/4!","x−x³/3!+x⁵/5!","x+x³/3!−x⁵/5!","1+x−x²/2"], answer:1, explain:"sin x = x − x³/3! + x⁵/5! − …，是奇函数，展开只含奇次项。" },
  { type:"choice", sec:"sec-taylor", q:"lim(x→0) (x−sin x)/x³ = ?", options:["0","1/6","1/2","1"], answer:1, explain:"sin x = x − x³/6 + o(x³)，x−sin x = x³/6 + o(x³)，除以 x³ 得 1/6。" },
  { type:"tf", sec:"sec-taylor", q:"使用洛必达法则前必须验证是 0/0 或 ∞/∞ 型未定式。", answer:1, explain:"正确。不是未定式不能用洛必达，否则会得到错误结果。" },
  { type:"choice", sec:"sec-application", q:"f'(x₀)=0 且 f''(x₀)<0 是 f 在 x₀ 取极大值的什么条件？", options:["充要条件","充分条件","必要条件","既非充分也非必要"], answer:1, explain:"二阶判别法：f'(x₀)=0 且 f''(x₀)<0 ⟹ 极大值，是充分条件。但极大值点处 f'' 可能为 0（如 x⁴ 在 0 取极小但 f''(0)=0），故非必要。" },
  { type:"choice", sec:"sec-application", q:"函数 y = 1/(x−1) 的垂直渐近线是？", options:["y=0","x=0","x=1","y=1"], answer:2, explain:"x→1 时 y→∞，故 x=1 为垂直渐近线。x→∞ 时 y→0，y=0 为水平渐近线。" },
  { type:"tf", sec:"sec-application", q:"拐点是函数图像上的一个点，用坐标 (x₀, f(x₀)) 表示。", answer:1, explain:"正确。拐点是凹凸性改变处曲线上的点，是坐标点对，与极值点（仅横坐标）不同。" },
] }.questions });
