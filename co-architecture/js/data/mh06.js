window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh06"] = Object.assign({
  meta: { title: "第六章 无穷级数", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-series", num:"6.1", title:"常数项级数及其收敛判别", kicker:"核心重点", lead:"级数收敛判别是无穷级数的基础，掌握各类判别法并区分绝对与条件收敛是考研核心。",
      body: `
<h3 class="sub">一、级数收敛的定义</h3>
<p>级数 Σaₙ 的部分和 Sₙ=a₁+…+aₙ。若 lim<sub>n→∞</sub>Sₙ=S 存在则<strong>收敛</strong>，否则<strong>发散</strong>。收敛必要条件是 <code class="inline">lim<sub>n→∞</sub>aₙ=0</code>（反之不真，如 Σ1/n）。</p>
<h3 class="sub">二、正项级数判别法</h3>
<table class="cmp">
  <tr><th>判别法</th><th>判据</th></tr>
  <tr><td>比较法</td><td>0≤aₙ≤bₙ，Σbₙ收敛→Σaₙ收敛</td></tr>
  <tr><td>比较极限法</td><td>lim aₙ/bₙ=c>0 → 同敛散</td></tr>
  <tr><td>比值法</td><td>lim aₙ₊₁/aₙ=ρ，ρ<1收敛ρ>1发散</td></tr>
  <tr><td>根值法</td><td>lim ⁿ√aₙ=ρ，ρ<1收敛ρ>1发散</td></tr>
</table>
<div class="callout key"><span class="callout-title">常用基准</span><p>p级数 Σ1/nᵖ：p>1收敛p≤1发散；几何级数 Σqⁿ：|q|<1收敛。比值、根值法 ρ=1 时失效。</p></div>
<h4 class="sub">判别流程</h4>
<ol class="fancy">
  <li>看 lim aₙ=0，不满足则发散。</li>
  <li>正项级数优先比值/根值法，失效用比较法。</li>
  <li>交错级数用莱布尼茨判别法。</li>
  <li>一般级数先判绝对收敛，再判条件收敛。</li>
</ol>
<h3 class="sub">三、莱布尼茨判别法</h3>
<p>交错级数 Σ(-1)ⁿ⁻¹uₙ (uₙ>0)，若 ①uₙ单调递减 ②lim uₙ=0，则收敛，余项 |rₙ|≤uₙ₊₁。</p>
<h3 class="sub">四、绝对收敛与条件收敛</h3>
<p>Σ|aₙ|收敛称<strong>绝对收敛</strong>（必收敛）；Σaₙ收敛而Σ|aₙ|发散称<strong>条件收敛</strong>。</p>
<div class="callout warn"><span class="callout-title">易错点</span><p>绝对收敛⇒收敛，反之不然。如 Σ(-1)ⁿ/n 收敛但 Σ1/n 发散，为条件收敛。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">判断 Σ n!/nⁿ 的收敛性。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">比值法：lim aₙ₊₁/aₙ=lim[n/(n+1)]ⁿ=1/e<1，故收敛。</div></div>
  <div class="answer">级数收敛。</div>
</div>
      `},
    { id:"sec-power", num:"6.2", title:"幂级数与收敛半径", kicker:"核心重点", lead:"幂级数是函数项级数的核心，收敛半径与收敛域的求法是必考内容。",
      body: `
<h3 class="sub">一、收敛半径</h3>
<p>幂级数 Σaₙxⁿ 的收敛半径 <code class="inline">R=lim<sub>n→∞</sub>|aₙ/aₙ₊₁|</code>（缺项级数直接用比值法）。收敛区间为开区间(-R,R)，端点单独判断。</p>
<table class="cmp">
  <tr><th>R</th><th>收敛情况</th></tr>
  <tr><td>0<R<∞</td><td>(-R,R)收敛，端点单独判断</td></tr>
  <tr><td>R=0</td><td>仅x=0收敛</td></tr>
  <tr><td>R=+∞</td><td>全实轴收敛</td></tr>
</table>
<div class="callout tip"><span class="callout-title">端点必查</span><p>收敛域需把 x=±R 代入原级数逐个判断。</p></div>
<h3 class="sub">二、幂级数的性质</h3>
<ul class="fancy">
  <li><strong>逐项求导</strong>：(Σaₙxⁿ)'=Σn·aₙxⁿ⁻¹，R不变。</li>
  <li><strong>逐项积分</strong>：∫₀ˣΣaₙtⁿdt=Σaₙxⁿ⁺¹/(n+1)，R不变。</li>
</ul>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">求 Σ xⁿ/n 的收敛域。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">R=lim|aₙ/aₙ₊₁|=lim(n+1)/n=1。x=1时Σ1/n发散；x=-1时Σ(-1)ⁿ/n由莱布尼茨判别收敛。故收敛域[-1,1)。</div></div>
  <div class="answer">R=1，收敛域[-1,1)。</div>
</div>
      `},
    { id:"sec-taylor", num:"6.3", title:"泰勒级数与函数展开", kicker:"重点", lead:"将函数展开为幂级数是级数部分重点，熟记基本展开式并掌握间接法是关键。",
      body: `
<h3 class="sub">一、泰勒级数</h3>
<p>f(x)=Σ f⁽ⁿ⁾(x₀)/n!·(x-x₀)ⁿ，当余项Rₙ(x)→0时收敛于f(x)。x₀=0时为麦克劳林级数。</p>
<h3 class="sub">二、常用麦克劳林展开（必背）</h3>
<table class="cmp">
  <tr><th>函数</th><th>展开式</th><th>收敛域</th></tr>
  <tr><td>eˣ</td><td>Σ xⁿ/n!</td><td>全体实数</td></tr>
  <tr><td>sinx</td><td>Σ(-1)ⁿx^(2n+1)/(2n+1)!</td><td>全体实数</td></tr>
  <tr><td>cosx</td><td>Σ(-1)ⁿx^(2n)/(2n)!</td><td>全体实数</td></tr>
  <tr><td>ln(1+x)</td><td>Σ(-1)^(n-1)xⁿ/n</td><td>(-1,1]</td></tr>
  <tr><td>(1+x)ᵃ</td><td>1+Σ a(a-1)…(a-n+1)/n!·xⁿ</td><td>依a而定</td></tr>
</table>
<div class="callout key"><span class="callout-title">间接展开法</span><p>利用已知“基本展开式”，经变量代换、逐项求导积分求新展开式，避免直接求高阶导。</p></div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">将 f(x)=x·ln(1+x) 展开为麦克劳林级数。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">ln(1+x)=Σ(-1)^(n-1)xⁿ/n，故 f(x)=Σ(-1)^(n-1)x^(n+1)/n=x²-x³/2+x⁴/3-…，收敛域(-1,1]。</div></div>
  <div class="answer">f(x)=Σ(-1)^(n-1)x^(n+1)/n，x∈(-1,1]。</div>
</div>
      `},
    { id:"sec-fourier", num:"6.4", title:"傅里叶级数", kicker:"数一特有", lead:"傅里叶级数是数学一特有内容，狄利克雷收敛定理与和函数求法是常考点。",
      body: `
<h3 class="sub">一、傅里叶级数</h3>
<p>设 f(x) 以2π为周期，傅里叶级数 <code class="inline">f(x)~a₀/2+Σ(aₙcos nx+bₙsin nx)</code>，其中 aₙ=1/π∫₋π^πf(x)cos nx dx，bₙ=1/π∫₋π^πf(x)sin nx dx。</p>
<h4 class="sub">狄利克雷收敛定理</h4>
<p>若 f(x) 一周期内分段单调且间断点有限，则级数处处收敛：连续点收敛于f(x)，间断点收敛于<strong>左右极限平均值</strong>[f(x₀⁻)+f(x₀⁺)]/2。</p>
<div class="callout key"><span class="callout-title">间断点的和函数</span><p>在间断点级数收敛于左右极限之半，是最常考的考点。</p></div>
<h3 class="sub">二、奇偶延拓</h3>
<ul class="fancy">
  <li><strong>奇延拓</strong>：延拓为奇函数→得<strong>正弦级数</strong>。</li>
  <li><strong>偶延拓</strong>：延拓为偶函数→得<strong>余弦级数</strong>。</li>
  <li>周期为2l时，x换为πx/l，π换为l，区间取[-l,l]。</li>
</ul>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">f(x)=x (x∈[-π,π))延拓为2π周期函数，求级数在x=π处的和。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">f(x)=x为奇函数，aₙ=0，bₙ=2(-1)^(n+1)/n。x=π为间断点，和为[π+(-π)]/2=0。</div></div>
  <div class="answer">在x=π处收敛于0。</div>
</div>
      `},
  ],
  hotspots: [
    { title:"正项级数判别法", desc:"比较/比值/根值，ρ<1收敛ρ>1发散ρ=1失效", lvl:"h" },
    { title:"莱布尼茨判别法", desc:"交错级数uₙ单调趋于0则收敛，余项|rn|≤uₙ₊₁", lvl:"h" },
    { title:"绝对收敛与条件收敛", desc:"Σ|aₙ|收敛⇒收敛；否则可能条件收敛", lvl:"h" },
    { title:"幂级数收敛半径", desc:"R=lim|aₙ/aₙ₊₁|，端点单独判断", lvl:"h" },
    { title:"常用泰勒展开", desc:"eˣ/sinx/cosx/ln(1+x)/(1+x)ᵃ 间接展开", lvl:"h" },
    { title:"狄利克雷收敛定理", desc:"连续点收敛于f，间断点收敛于左右均值", lvl:"h" },
    { title:"间接展开法", desc:"变量代换、逐项求导积分求展开式", lvl:"m" },
    { title:"奇偶延拓", desc:"奇延拓得正弦级数，偶延拓得余弦级数", lvl:"m" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  {
    type:"choice",
    sec:"sec-series",
    q:"级数 Σ n!/nⁿ 的收敛性为：",
    options:["收敛","发散","条件收敛","无法判断"],
    answer:0,
    explain:"用比值判别法：aₙ₊₁/aₙ = [(n+1)!/(n+1)ⁿ⁺¹]·[nⁿ/n!] = nⁿ/(n+1)ⁿ = 1/(1+1/n)ⁿ → 1/e ≈ 0.368 < 1。由于极限严格小于1，故该正项级数收敛。"
  },
  {
    type:"choice",
    sec:"sec-series",
    q:"关于交错级数 Σ(-1)ⁿ⁻¹/n，下列结论正确的是：",
    options:["发散","绝对收敛","条件收敛","收敛但既非绝对也非条件收敛"],
    answer:2,
    explain:"uₙ=1/n 单调递减且 lim uₙ=0，由莱布尼茨判别法知原级数收敛；但 Σ|(-1)ⁿ⁻¹/n| = Σ1/n 为调和级数（p级数 p=1）发散，故原级数收敛但不绝对收敛，属于条件收敛。"
  },
  {
    type:"tf",
    sec:"sec-series",
    q:"若 lim(n→∞) aₙ = 0，则级数 Σaₙ 必收敛。",
    options:["正确","错误"],
    answer:1,
    explain:"lim aₙ = 0 只是级数收敛的必要条件而非充分条件。反例：调和级数 Σ1/n 满足 lim 1/n = 0，却发散（p级数在 p=1 时发散）。只有当部分和极限存在时级数才收敛。"
  },
  {
    type:"choice",
    sec:"sec-power",
    q:"幂级数 Σ xⁿ/n 的收敛域为：",
    options:["(-1,1)","[-1,1)","(-1,1]","[-1,1]"],
    answer:1,
    explain:"收敛半径 R = lim|aₙ/aₙ₊₁| = lim(n+1)/n = 1，收敛区间为 (-1,1)。端点单独判断：x=1 时 Σ1/n 为调和级数发散；x=-1 时 Σ(-1)ⁿ/n 由莱布尼茨判别法收敛。故收敛域为 [-1,1)。"
  },
  {
    type:"choice",
    sec:"sec-power",
    q:"幂级数 Σ x^(2n)/(2n+1)! 的收敛半径 R = ",
    options:["0","1","e","+∞"],
    answer:3,
    explain:"该级数缺项（缺 x 的奇次幂），不能直接用 |aₙ/aₙ₊₁|，需用比值法：|uₙ₊₁/uₙ| = |x|²/[(2n+3)(2n+2)] → 0 < 1，对任意实数 x 都成立，故对一切 x 级数收敛，R = +∞。该级数即 (sinh x)/x 的展开，全实轴收敛。"
  },
  {
    type:"choice",
    sec:"sec-taylor",
    q:"函数 f(x) = eˣ 的麦克劳林级数展开为：",
    options:["Σ xⁿ/n!","Σ(-1)ⁿxⁿ/n!","Σ x^(n+1)/(n+1)!","Σ xⁿ/n"],
    answer:0,
    explain:"eˣ 在 x=0 处各阶导数均为1，故 f⁽ⁿ⁾(0)/n! = 1/n!，麦克劳林展开为 eˣ = Σ(n=0,∞) xⁿ/n!，收敛域为全体实数。选项B为 e⁻ˣ，C为 eˣ-1，D与 -ln(1-x) 相关，均为干扰项。"
  },
  {
    type:"tf",
    sec:"sec-taylor",
    q:"对 ln(1+x) 的幂级数逐项求导，可得到 1/(1+x) 的幂级数展开。",
    options:["正确","错误"],
    answer:0,
    explain:"已知 ln(1+x) = Σ(n=1,∞)(-1)^(n-1)xⁿ/n，收敛域 (-1,1]。在收敛区间内逐项求导得 [ln(1+x)]' = 1/(1+x) = Σ(n=1,∞)(-1)^(n-1)·n·x^(n-1)/n = Σ(n=0,∞)(-1)ⁿxⁿ，收敛域收缩为 (-1,1)。这正是间接展开法（逐项求导）由已知展开求新展开的典型应用。"
  },
  {
    type:"choice",
    sec:"sec-fourier",
    q:"设 f(x) = x（x∈[-π,π)）延拓为以 2π 为周期的函数，其傅里叶级数在 x = π 处收敛于：",
    options:["π","-π","0","2π"],
    answer:2,
    explain:"f(x)=x 为奇函数，傅里叶级数仅含正弦项（aₙ=0，bₙ=2(-1)^(n+1)/n）。延拓为 2π 周期函数后，x=π 为第一类间断点，由狄利克雷收敛定理，级数在间断点收敛于左右极限平均值：[f(π⁻)+f(π⁺)]/2 = [π + (-π)]/2 = 0，其中 f(π⁺) 由周期性等于 f(-π⁺) = -π。"
  },
] }.questions });
