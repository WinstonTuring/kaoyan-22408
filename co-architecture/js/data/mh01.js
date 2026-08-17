window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh01"] = Object.assign({
  meta: { title: "第一章 函数、极限与连续", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-func", num:"1.1", title:"函数的概念与性质", kicker:"基础", lead:"函数是高等数学的研究对象，理解函数的基本概念和性质是一切的基础。",
      body: `
<h3 class="sub">一、函数的定义</h3>
<p>设x和y是两个变量，D是一个非空数集。若对D中每个x，按法则f有唯一确定的y与之对应，则称y是x的<strong>函数</strong>，记 y=f(x)，D为<strong>定义域</strong>。</p>
<h3 class="sub">二、函数的性质</h3>
<table class="cmp">
  <tr><th>性质</th><th>定义</th><th>判定方法</th></tr>
  <tr><td>有界性</td><td>|f(x)|≤M对所有x∈D成立</td><td>看值域是否被限定</td></tr>
  <tr><td>单调性</td><td>x₁<x₂→f(x₁)<f(x₂)（增）</td><td>导数符号法或定义法</td></tr>
  <tr><td>奇偶性</td><td>f(-x)=f(x)偶，f(-x)=-f(x)奇</td><td>直接代入-x验证</td></tr>
  <tr><td>周期性</td><td>f(x+T)=f(x)</td><td>找最小正周期T</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">奇偶函数的运算规律（常考）</span>
  <p>奇+奇=奇，偶+偶=偶，奇×奇=偶，偶×偶=偶，奇×偶=奇。奇函数若在x=0有定义则f(0)=0。偶函数图像关于y轴对称。</p>
</div>
<h3 class="sub">三、基本初等函数</h3>
<p>五类：<strong>幂函数、指数函数、对数函数、三角函数、反三角函数</strong>。初等函数由基本初等函数经有限次四则运算和复合而成。</p>
<h3 class="sub">四、复合函数与反函数</h3>
<p><strong>复合函数</strong> y=f(g(x))：内层函数g的值域必须在外层f的定义域内。<br/><strong>反函数</strong>：单调函数必有反函数。f与f⁻¹关于y=x对称。</p>
      `},
    { id:"sec-limit", num:"1.2", title:"极限的概念与计算", kicker:"核心重点", lead:"极限是微积分的基石，掌握各种求极限的方法是考研数学的基本功。",
      body: `
<h3 class="sub">一、极限的定义</h3>
<p><strong>数列极限</strong> lim<sub>n→∞</sub>aₙ=a：对任意ε>0，存在N，当n>N时|aₙ-a|<ε。<br/><strong>函数极限</strong> lim<sub>x→x₀</sub>f(x)=A：对任意ε>0，存在δ>0，当0<|x-x₀|<δ时|f(x)-A|<ε。</p>
<h3 class="sub">二、极限的性质</h3>
<ul class="fancy">
  <li><strong>唯一性</strong>：极限若存在则唯一。</li>
  <li><strong>有界性</strong>：极限存在的函数在去心邻域内有界。</li>
  <li><strong>保号性</strong>：若lim f(x)=A>0，则在x₀附近f(x)>0（反之不严格成立）。</li>
</ul>
<h3 class="sub">三、求极限的方法（重点汇总）</h3>
<table class="cmp">
  <tr><th>方法</th><th>适用场景</th><th>要点</th></tr>
  <tr><td>直接代入</td><td>连续点</td><td>直接把x₀代入</td></tr>
  <tr><td>等价无穷小替换</td><td>乘除法中的无穷小</td><td>x→0时sinx~x, tanx~x, eˣ-1~x, ln(1+x)~x, 1-cosx~x²/2</td></tr>
  <tr><td>洛必达法则</td><td>0/0或∞/∞型</td><td>分子分母分别求导再取极限</td></tr>
  <tr><td>泰勒公式</td><td>洛必达失效或太复杂</td><td>展开到同阶</td></tr>
  <tr><td>夹逼准则</td><td>不易直接求</td><td>g(x)≤f(x)≤h(x)且两端极限相等</td></tr>
  <tr><td>重要极限</td><td>特定形式</td><td>lim(1+1/x)ˣ=e, lim(sinx/x)=1</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">等价无穷小（必背）</span>
  <p>x→0时：<br/>sinx ~ x，tanx ~ x，arcsinx ~ x，arctanx ~ x<br/>eˣ-1 ~ x，aˣ-1 ~ x·lna<br/>ln(1+x) ~ x，(1+x)ᵃ-1 ~ ax<br/>1-cosx ~ x²/2<br/><strong>只能在乘除中替换，加减中不能直接替换！</strong></p>
</div>
<div class="callout warn">
  <span class="callout-title">洛必达法则使用条件</span>
  <p>必须是0/0或∞/∞型才能用。每次用前检查类型。如果求导后极限不存在（振荡），不能说明原极限不存在——需换方法。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">求 lim<sub>x→0</sub> (eˣ-1-sinx)/x²</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">0/0型，用洛必达：= lim (eˣ-cosx)/(2x) → 仍0/0，再洛：= lim (eˣ+sinx)/2 = (1+0)/2 = 1/2<br/>或用泰勒：eˣ=1+x+x²/2+o(x²)，sinx=x-x³/6+o(x³)<br/>分子=(1+x+x²/2)-x+o(x²)=1+x²/2-1=x²/2+o(x²)<br/>lim (x²/2)/x² = 1/2</div></div>
  <div class="answer">极限值为 1/2。</div>
</div>
<h3 class="sub">四、两个重要极限</h3>
<p>① lim<sub>x→0</sub> sinx/x = 1<br/>② lim<sub>x→∞</sub> (1+1/x)ˣ = e （或 lim<sub>x→0</sub>(1+x)^(1/x) = e）</p>
      `},
    { id:"sec-continuous", num:"1.3", title:"函数的连续性与间断点", kicker:"重点", lead:"连续性是函数的重要性质，间断点分类是常考点。",
      body: `
<h3 class="sub">一、连续的定义</h3>
<p>f(x)在x₀连续 ⟺ lim<sub>x→x₀</sub>f(x)=f(x₀) ⟺ 左连续且右连续。</p>
<h3 class="sub">二、间断点分类</h3>
<table class="cmp">
  <tr><th>类型</th><th>条件</th><th>例子</th></tr>
  <tr><td>第一类：可去</td><td>左右极限存在且相等，但不等于f(x₀)或f(x₀)无定义</td><td>sinx/x在x=0</td></tr>
  <tr><td>第一类：跳跃</td><td>左右极限存在但不相等</td><td>符号函数sgn(x)在x=0</td></tr>
  <tr><td>第二类：无穷</td><td>至少一侧极限为∞</td><td>1/x在x=0</td></tr>
  <tr><td>第二类：振荡</td><td>极限不存在且非无穷</td><td>sin(1/x)在x=0</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">间断点判断步骤</span>
  <p>① 找无定义点或分段点；② 求左右极限；③ 左右极限都存在→第一类（相等为可去，不等为跳跃）；④ 至少一个不存在→第二类。</p>
</div>
<h3 class="sub">三、闭区间上连续函数的性质</h3>
<ul class="fancy">
  <li><strong>有界性定理</strong>：闭区间连续函数必有界。</li>
  <li><strong>最值定理</strong>：闭区间连续函数必有最大值和最小值。</li>
  <li><strong>零点定理</strong>：f在[a,b]连续，f(a)·f(b)<0，则∃c∈(a,b)使f(c)=0。</li>
  <li><strong>介值定理</strong>：f在[a,b]连续，f(a)=A, f(b)=B，则对A与B之间任何值C，∃c使f(c)=C。</li>
</ul>
      `},
  ],
  hotspots: [
    { title:"等价无穷小替换", desc:"x→0时sinx~x等7个公式，只用于乘除", lvl:"h" },
    { title:"洛必达法则", desc:"0/0和∞/∞型，每次检查类型", lvl:"h" },
    { title:"间断点分类", desc:"第一类(可去/跳跃)vs第二类(无穷/振荡)", lvl:"h" },
    { title:"两个重要极限", desc:"sinx/x=1和(1+1/x)^x=e", lvl:"h" },
    { title:"闭区间连续函数性质", desc:"有界/最值/零点/介值定理", lvl:"m" },
    { title:"泰勒展开求极限", desc:"展开到同阶，消除不定式", lvl:"m" },
    { title:"奇偶函数运算", desc:"奇+奇=奇,奇×奇=偶", lvl:"m" },
    { title:"夹逼准则", desc:"g≤f≤h且两端极限相等", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"tf", sec:"sec-func", q:"若f(x)为奇函数且在x=0处有定义，则f(0)=0。", answer:0, explain:"正确。由奇函数定义f(-x)=-f(x)，令x=0得f(0)=-f(0)，即2f(0)=0，故f(0)=0。这是奇函数的重要性质，常用于判定或简化计算。注意前提是f(x)在x=0有定义；若x=0不在定义域内则无从谈及f(0)。" },
  { type:"choice", sec:"sec-limit", q:"求极限 lim(x→0) (eˣ-1-sinx)/x² 的值。", options:["0","1/2","1","2"], answer:1, explain:"这是0/0型未定式。方法一（泰勒展开）：eˣ=1+x+x²/2+o(x²)，sinx=x-x³/6+o(x³)，分子=(1+x+x²/2)-1-x+o(x²)=x²/2+o(x²)，故极限=lim (x²/2)/x²=1/2。方法二（洛必达）：lim (eˣ-1-sinx)/x²，0/0型，分子分母求导得lim (eˣ-cosx)/(2x)，仍0/0型，再洛得lim (eˣ+sinx)/2=(1+0)/2=1/2。两种方法结果一致。" },
  { type:"choice", sec:"sec-continuous", q:"函数 f(x)=sinx/x 在 x=0 处的间断点类型是？", options:["跳跃间断点","可去间断点","无穷间断点","振荡间断点"], answer:1, explain:"f(x)在x=0无定义，但lim(x→0) sinx/x=1（第一个重要极限），左右极限都存在且相等。左右极限存在且相等但不等于函数值（或函数值无定义）的间断点属于第一类中的可去间断点。若补充定义f(0)=1，则函数在x=0处连续。区分关键：第一类要求左右极限都存在，可去=左右极限相等，跳跃=左右极限不等。" },
  { type:"choice", sec:"sec-limit", q:"求极限 lim(x→∞) (1+2/x)ˣ 的值。", options:["e","e²","1","∞"], answer:1, explain:"凑第二个重要极限lim(x→∞)(1+1/x)ˣ=e。原式=lim(x→∞) [(1+2/x)^(x/2)]²，令t=x/2，则当x→∞时t→∞，括号内为(1+1/t)^t→e，故整体→e²。一般结论：lim(x→∞)(1+a/x)ˣ=eᵃ。关键技巧是把指数与括号内分母配成倒数关系，再整体取方。" },
  { type:"tf", sec:"sec-continuous", q:"设f(x)在闭区间[a,b]上连续，且f(a)·f(b)<0，则在开区间(a,b)内f(x)至少有一个零点。", answer:0, explain:"正确。这是闭区间上连续函数的零点定理（介值定理的推论）。条件有三：f在闭区间[a,b]连续、f(a)与f(b)异号，结论是至少存在一点c∈(a,b)使f(c)=0。注意三点：①只保证至少一个零点，不保证唯一；②必须是在闭区间上连续，开区间不行；③f(a)·f(b)<0即两端点函数值异号。该定理常用于证明方程根的存在性。" },
  { type:"choice", sec:"sec-func", q:"设f(x)为奇函数，g(x)为偶函数，则下列结论正确的是？", options:["f(x)+g(x)为奇函数","f(x)·g(x)为偶函数","f(x)·g(x)为奇函数","f(x)·f(x)为奇函数"], answer:2, explain:"设F(x)=f(x)g(x)，则F(-x)=f(-x)g(-x)=(-f(x))·g(x)=-f(x)g(x)=-F(x)，故f·g为奇函数，即奇×偶=奇，选C。逐一验证：A，F=f+g，F(-x)=-f+g，一般既不等于F也不等于-F，为非奇非偶；B错误；D，F=f·f，F(-x)=(-f)·(-f)=f·f=F，为偶（奇×奇=偶）。运算规律：奇+奇=奇，偶+偶=偶，奇×奇=偶，偶×偶=偶，奇×偶=奇。" },
  { type:"tf", sec:"sec-limit", q:"在求极限时，等价无穷小可以在加减运算中直接替换。", answer:1, explain:"错误。等价无穷小替换只能用于乘除运算，加减法中直接替换可能出错。原因是相减的两个无穷小可能恰好相消，等价替换会丢失精度。反例：lim(x→0)(tanx-sinx)/x³，若用tanx~x、sinx~x替换分子得0，但正确结果为1/2（用泰勒：tanx=x+x³/3+o(x³)，sinx=x-x³/6+o(x³)，分子=x³/3+x³/6=x³/2，故极限=1/2）。加减中应使用泰勒展开到足够高的同阶。" },
  { type:"choice", sec:"sec-limit", q:"当x→0时，1-cosx与axᵇ等价，则常数a、b的值为？", options:["a=1/2, b=2","a=1, b=2","a=2, b=1","a=1/2, b=1"], answer:0, explain:"必背等价无穷小：x→0时1-cosx ~ x²/2。若1-cosx与axᵇ等价，则lim(x→0)(1-cosx)/(axᵇ)=1，即lim (x²/2)/(axᵇ)=1。要使该极限为非零常数1，须指数相等b=2，且系数比1/(2a)=1即a=1/2，故选A。也可由泰勒公式cosx=1-x²/2+x⁴/24-o(x⁴)得1-cosx=x²/2+o(x²)~x²/2直接得出。此题型考查等价无穷小的定义与阶的比较。" },
  { type:"choice", sec:"sec-continuous", q:"函数 f(x)={x+1, x≤0；x-1, x>0} 在 x=0 处的间断点类型是？", options:["可去间断点","跳跃间断点","无穷间断点","连续点"], answer:1, explain:"求左右极限：左极限lim(x→0⁻)f(x)=lim(x+1)=1，右极限lim(x→0⁺)f(x)=lim(x-1)=-1。左右极限都存在但不相等（1≠-1），属于第一类间断点中的跳跃间断点，跳跃量为|1-(-1)|=2。注意f(0)=1恰好等于左极限，但不等于右极限，函数在x=0不连续。分类原则：左右极限都存在→第一类（相等为可去，不等为跳跃）；至少一个不存在→第二类。" },
  { type:"choice", sec:"sec-limit", q:"极限 lim(x→0) (1/x)·sin(1/x) 的值是？", options:["1","0","e","不存在"], answer:3, explain:"当x→0时1/x→∞，而sin(1/x)在-1与1之间无限振荡，乘积(1/x)sin(1/x)无确定趋势，极限不存在（属第二类振荡/无界型）。严格证明：取子列xₙ=1/(2nπ)，则1/xₙ=2nπ，sin(2nπ)=0，乘积=2nπ·0=0→0；再取子列xₙ=1/(2nπ+π/2)，则sin(1/xₙ)=1，乘积=2nπ+π/2→∞。两个子列趋于不同值，故原极限不存在。注意与lim(x→0)x·sin(1/x)=0区分：后者因|sin(1/x)|≤1且x→0，由夹逼准则得0。" },
] }.questions });
