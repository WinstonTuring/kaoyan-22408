window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh03"] = Object.assign({
  meta: { title: "第三章 一元函数积分学", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-indef", num:"3.1", title:"不定积分", kicker:"基础", lead:"不定积分是求导的逆运算，掌握基本积分公式和换元法、分部积分法是关键。",
      body: `
<h3 class="sub">一、原函数与不定积分</h3>
<p>若F'(x)=f(x)，则F(x)是f(x)的原函数，∫f(x)dx = F(x)+C。</p>
<h3 class="sub">二、基本积分公式（必背）</h3>
<ul class="fancy">
  <li>∫xⁿdx = xⁿ⁺¹/(n+1)+C (n≠-1)</li>
  <li>∫1/x dx = ln|x|+C</li>
  <li>∫eˣdx = eˣ+C</li>
  <li>∫sinx dx = -cosx+C；∫cosx dx = sinx+C</li>
  <li>∫sec²x dx = tanx+C；∫1/(1+x²) dx = arctanx+C</li>
  <li>∫1/√(1-x²) dx = arcsinx+C</li>
</ul>
<h3 class="sub">三、积分方法</h3>
<p><strong>第一换元(凑微分)</strong>：∫f(g(x))g'(x)dx = ∫f(u)du，令u=g(x)。</p>
<p><strong>第二换元</strong>：令x=φ(t)，∫f(x)dx=∫f(φ(t))φ'(t)dt。三角换元用于含√(a²-x²)令x=asint，含√(x²+a²)令x=atant。</p>
<p><strong>分部积分</strong>：∫u dv = uv - ∫v du。选择口诀：反对幂指三（按此顺序选u）。</p>
<div class="callout key">
  <span class="callout-title">分部积分选择u的口诀</span>
  <p>按"<strong>反三角函数→对数→幂函数→三角函数→指数</strong>"的优先级选u，剩下的选dv。这样求导后u变简单。</p>
</div>
      `},
    { id:"sec-def", num:"3.2", title:"定积分与牛顿-莱布尼茨公式", kicker:"核心重点", lead:"定积分是积分学的核心，牛顿-莱布尼茨公式连接了微分与积分。",
      body: `
<h3 class="sub">一、定积分的定义</h3>
<p>∫ₐᵇ f(x)dx = lim<sub>λ→0</sub> Σf(ξᵢ)Δxᵢ，几何意义是曲线下面积的代数和。</p>
<h3 class="sub">二、牛顿-莱布尼茨公式</h3>
<p>若F是f的原函数：∫ₐᵇ f(x)dx = F(b) - F(a)。这是微积分基本定理。</p>
<h3 class="sub">三、定积分的性质</h3>
<ul class="fancy">
  <li>∫ₐᵇ f(x)dx = -∫ᵇₐ f(x)dx（交换上下限变号）</li>
  <li>积分中值定理：∃ξ∈[a,b]使∫ₐᵇf(x)dx = f(ξ)(b-a)</li>
  <li>奇函数在对称区间积分为0；偶函数在对称区间积分为2倍半区间</li>
</ul>
<h3 class="sub">四、变限积分与求导</h3>
<p>F(x) = ∫ₐˣ f(t)dt → F'(x) = f(x)。若上限是φ(x)：F'(x) = f(φ(x))·φ'(x)。</p>
<div class="callout warn">
  <span class="callout-title">变限积分求导（高频考点）</span>
  <p>∫ₐ^{φ(x)} f(t)dt 对x求导 = f(φ(x))·φ'(x)。注意被积函数中不能含x（若含x需先分离或换元）。</p>
</div>
<h3 class="sub">五、反常积分</h3>
<p><strong>无穷限积分</strong>：∫ₐ^∞ f(x)dx = lim<sub>b→∞</sub> ∫ₐᵇ f(x)dx。收敛则极限存在。</p>
<p><strong>无界函数积分</strong>：在瑕点处取极限。如∫₀¹ 1/√x dx在x=0瑕，=lim<sub>ε→0</sub> ∫_ε¹ 1/√x dx = 2。</p>
      `},
    { id:"sec-apply", num:"3.3", title:"定积分的应用", kicker:"应用", lead:"面积、体积、弧长是定积分的几何应用。",
      body: `
<h3 class="sub">一、平面面积</h3>
<p>S = ∫ₐᵇ |f(x)-g(x)| dx（两曲线间面积）</p>
<h3 class="sub">二、旋转体体积</h3>
<p>绕x轴：V = π∫ₐᵇ [f(x)]² dx。绕y轴：V = 2π∫ₐᵇ x|f(x)| dx（柱壳法）。</p>
<h3 class="sub">三、弧长</h3>
<p>直角坐标：s = ∫ₐᵇ √(1+f'(x)²) dx。参数方程：s = ∫√(x'(t)²+y'(t)²) dt。</p>
      `},
  ],
  hotspots: [
    { title:"牛顿-莱布尼茨公式", desc:"∫ₐᵇf(x)dx=F(b)-F(a)", lvl:"h" },
    { title:"变限积分求导", desc:"d/dx∫ₐ^φ(x)f(t)dt=f(φ(x))φ'(x)", lvl:"h" },
    { title:"分部积分法", desc:"∫udv=uv-∫vdu,反对幂指三选u", lvl:"h" },
    { title:"换元积分法", desc:"凑微分/三角换元", lvl:"m" },
    { title:"奇偶函数对称区间积分", desc:"奇函数积分为0,偶函数2倍半区间", lvl:"m" },
    { title:"反常积分收敛性", desc:"无穷限/无界函数,取极限判断", lvl:"m" },
    { title:"旋转体体积", desc:"π∫f²dx或2π∫xf(x)dx", lvl:"m" },
    { title:"积分中值定理", desc:"∫ₐᵇf(x)dx=f(ξ)(b-a)", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-indef", q:"不定积分∫xe^(x²)dx等于", options:["1/2·e^(x²)+C","e^(x²)+C","2e^(x²)+C","-1/2·e^(x²)+C"], answer:0, explain:"用凑微分(第一换元)。令u=x²，则du=2x dx，即x dx=1/2 du。于是∫xe^(x²)dx=1/2∫e^u du=1/2·e^(x²)+C。被积函数中x与e^(x²)配对出现是凑微分的典型信号。" },
  { type:"choice", sec:"sec-indef", q:"不定积分∫xlnx dx等于", options:["(x²/2)lnx - x²/4 + C","(x²/2)lnx + x²/4 + C","(x²/2)lnx - x²/2 + C","xlnx - x + C"], answer:0, explain:"用分部积分。按口诀“反对幂指三”选u=lnx(对数)，dv=x dx，则du=1/x dx，v=x²/2。于是∫xlnx dx=(x²/2)lnx - ∫(x²/2)(1/x)dx=(x²/2)lnx - ∫(x/2)dx=(x²/2)lnx - x²/4 + C。" },
  { type:"choice", sec:"sec-indef", q:"按分部积分口诀“反对幂指三”，对于∫x²sinx dx，应选", options:["u=x²，dv=sinx dx","u=sinx，dv=x² dx","u=x，dv=xsinx dx","不能用分部积分"], answer:0, explain:"口诀“反对幂指三”按反三角→对数→幂→三角→指数的优先级选u。x²是幂函数，sinx是三角函数，幂在三角之前，故选u=x²、dv=sinx dx。这样u求导后降次(x²→2x→2)逐步简化，反复分部即可积出。" },
  { type:"choice", sec:"sec-def", q:"设f(x)在[-1,1]上连续且为奇函数，则∫_{-1}^{1}f(x)dx等于", options:["2∫₀¹f(x)dx","0","∫₀¹f(x)dx","不存在"], answer:1, explain:"奇函数在对称区间上的积分为0。由对称性∫_{-1}^{1}f(x)dx=∫_{-1}^{0}f(x)dx+∫₀¹f(x)dx，作换元x=-t可知∫_{-1}^{0}f(x)dx=-∫₀¹f(t)dt，两段相抵为0。若为偶函数则为2∫₀¹f(x)dx。" },
  { type:"choice", sec:"sec-def", q:"设F(x)=∫₀^{x²}sin(t²)dt，则F'(x)等于", options:["sin(x⁴)·2x","sin(x²)","sin(x⁴)","2x·sin(x²)"], answer:0, explain:"变限积分求导公式：d/dx∫ₐ^{φ(x)}f(t)dt=f(φ(x))·φ'(x)。这里φ(x)=x²、φ'(x)=2x，f(t)=sin(t²)，故f(φ(x))=sin((x²)²)=sin(x⁴)，因此F'(x)=sin(x⁴)·2x。注意被积函数含t不含x才能直接套公式。" },
  { type:"choice", sec:"sec-def", q:"设f(x)在[a,b]上连续，由积分中值定理，存在ξ∈[a,b]使∫ₐᵇf(x)dx等于", options:["f(ξ)","f(ξ)(b-a)","f(ξ)/(b-a)","f(ξ)(b+a)"], answer:1, explain:"积分中值定理：f在[a,b]连续，则∃ξ∈[a,b]使∫ₐᵇf(x)dx=f(ξ)(b-a)。几何意义是存在一个以(b-a)为宽、f(ξ)为高的矩形，其面积等于曲边梯形面积，ξ称为积分中值点。" },
  { type:"choice", sec:"sec-def", q:"反常积分∫₁^{+∞}1/x^p dx收敛的充要条件是", options:["p>1","p≥1","p<1","p≤1"], answer:0, explain:"p-积分结论：∫₁^{+∞}dx/x^p当p>1时收敛(值为1/(p-1))，当p≤1时发散。p=1时为lnx发散到+∞，0<p<1时原函数x^{1-p}/(1-p)趋于无穷，故发散。这是判断无穷限反常积分收敛性的基本尺度。" },
  { type:"tf", sec:"sec-apply", q:"曲线y=f(x)绕x轴旋转一周所得旋转体体积V=π∫ₐᵇ[f(x)]²dx。", answer:0, explain:"正确。绕x轴旋转体体积公式为V=π∫ₐᵇ[f(x)]²dx(圆盘法)，每一薄片面积πf(x)²乘以dx累加。若绕y轴旋转，则可用柱壳法V=2π∫ₐᵇx|f(x)|dx。" },
  { type:"tf", sec:"sec-apply", q:"参数方程x=x(t)、y=y(t)(α≤t≤β)对应的曲线弧长s=∫_α^β√(x'(t)²+y'(t)²)dt。", answer:0, explain:"正确。参数方程弧长公式s=∫_α^β√([x'(t)]²+[y'(t)]²)dt，即微元弧长ds=√(dx²+dy²)。若为直角坐标y=f(x)，则s=∫ₐᵇ√(1+[f'(x)]²)dx。" },
  { type:"tf", sec:"sec-def", q:"交换定积分上下限，积分值不变，即∫ₐᵇf(x)dx=∫ᵇₐf(x)dx。", answer:1, explain:"错误。交换定积分上下限要变号：∫ₐᵇf(x)dx=-∫ᵇₐf(x)dx。这由定义中分割方向决定，也是牛顿-莱布尼茨公式F(b)-F(a)中交换a、b变号的直接体现。原命题漏掉负号，故错误。" },
] }.questions });
