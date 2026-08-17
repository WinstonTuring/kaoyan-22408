window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh02"] = Object.assign({
  meta: { title: "第二章 一元函数微分学", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-derivative", num:"2.1", title:"导数与微分", kicker:"核心基础", lead:"导数是变化率的精确描述，是微分学的基础。",
      body: `
<h3 class="sub">一、导数的定义</h3>
<p>f'(x₀) = lim<sub>Δx→0</sub> [f(x₀+Δx)-f(x₀)] / Δx = lim<sub>x→x₀</sub> [f(x)-f(x₀)] / (x-x₀)</p>
<p>几何意义：导数是切线斜率。物理意义：瞬时变化率。</p>
<h3 class="sub">二、求导法则</h3>
<ul class="fancy">
  <li><strong>四则运算</strong>：(u±v)'=u'±v'，(uv)'=u'v+uv'，(u/v)'=(u'v-uv')/v²</li>
  <li><strong>链式法则</strong>：[f(g(x))]' = f'(g(x))·g'(x)</li>
  <li><strong>隐函数求导</strong>：对方程两边求导，解出dy/dx</li>
  <li><strong>参数方程求导</strong>：dy/dx = (dy/dt)/(dx/dt)</li>
  <li><strong>对数求导法</strong>：取对数后求导，适合幂指函数u(x)^v(x)</li>
</ul>
<h3 class="sub">三、高阶导数</h3>
<p>常见函数的n阶导数：eˣ的n阶导=eˣ，sinx的n阶导=sin(x+nπ/2)，cosx的n阶导=cos(x+nπ/2)，1/(1-x)的n阶导=n!/(1-x)^(n+1)。</p>
<h3 class="sub">四、微分</h3>
<p>dy = f'(x)dx。微分是函数增量的线性主部。Δy ≈ dy = f'(x)Δx。</p>
      `},
    { id:"sec-theorems", num:"2.2", title:"微分中值定理", kicker:"核心重点", lead:"罗尔、拉格朗日、柯西三大中值定理是证明题的核心工具。",
      body: `
<h3 class="sub">一、罗尔定理</h3>
<p>f在[a,b]连续，(a,b)可导，f(a)=f(b)，则∃ξ∈(a,b)使f'(ξ)=0。</p>
<h3 class="sub">二、拉格朗日中值定理</h3>
<p>f在[a,b]连续，(a,b)可导，则∃ξ∈(a,b)使 f'(ξ) = [f(b)-f(a)]/(b-a)。</p>
<div class="callout key">
  <span class="callout-title">拉格朗日是罗尔的推广</span>
  <p>当f(a)=f(b)时，拉格朗日退化为罗尔（f'(ξ)=0）。拉格朗日中值定理建立了函数值变化与导数之间的桥梁，是微分学最重要的定理。</p>
</div>
<h3 class="sub">三、柯西中值定理</h3>
<p>f,g在[a,b]连续，(a,b)可导，g'(x)≠0，则∃ξ使 [f(b)-f(a)]/[g(b)-g(a)] = f'(ξ)/g'(ξ)。</p>
<h3 class="sub">四、泰勒公式</h3>
<p>f(x) = f(x₀) + f'(x₀)(x-x₀) + f''(x₀)/2!·(x-x₀)² + ... + f⁽ⁿ⁾(x₀)/n!·(x-x₀)ⁿ + Rₙ(x)</p>
<p>麦克劳林公式（x₀=0）：常用展开：</p>
<ul class="fancy">
  <li>eˣ = 1 + x + x²/2! + x³/3! + ... + xⁿ/n! + o(xⁿ)</li>
  <li>sinx = x - x³/3! + x⁵/5! - ... + (-1)ᵏx^(2k+1)/(2k+1)! + o(x^(2k+1))</li>
  <li>cosx = 1 - x²/2! + x⁴/4! - ...</li>
  <li>ln(1+x) = x - x²/2 + x³/3 - ... + (-1)^(n-1)xⁿ/n + o(xⁿ)</li>
  <li>(1+x)ᵃ = 1 + ax + a(a-1)/2!·x² + ...</li>
</ul>
      `},
    { id:"sec-monotone", num:"2.3", title:"单调性、极值与最值", kicker:"重点", lead:"利用导数研究函数的性态是考研核心考点。",
      body: `
<h3 class="sub">一、单调性判定</h3>
<p>f'(x)>0 → 单调递增；f'(x)<0 → 单调递减。f'(x)=0的点是可能的极值点。</p>
<h3 class="sub">二、极值判定</h3>
<ol class="fancy">
  <li><strong>必要条件</strong>：f'(x₀)=0（驻点）或f'(x₀)不存在。</li>
  <li><strong>第一充分条件</strong>：f'在x₀左右变号——左增右减→极大值，左减右增→极小值。</li>
  <li><strong>第二充分条件</strong>：f'(x₀)=0且f''(x₀)<0→极大值，f''(x₀)>0→极小值。</li>
</ol>
<h3 class="sub">三、最值</h3>
<p>闭区间连续函数最值在端点或极值点处取得。比较所有驻点、不可导点和端点的函数值。</p>
      `},
    { id:"sec-convex", num:"2.4", title:"凹凸性与拐点", kicker:"重点", lead:"二阶导数判定函数的凹凸性。",
      body: `
<h3 class="sub">一、凹凸性判定</h3>
<p>f''(x)>0 → 凹函数（开口向上）；f''(x)<0 → 凸函数（开口向下）。</p>
<h3 class="sub">二、拐点</h3>
<p>凹凸性改变的点。f''(x₀)=0或不存在，且f''在x₀左右变号→拐点。</p>
<div class="callout key">
  <span class="callout-title">极值点 vs 拐点</span>
  <p>极值点看一阶导数变号（f'变号），拐点看二阶导数变号（f''变号）。极值点处f'=0，拐点处f''=0。但f''=0不一定是拐点（需f''变号确认）。</p>
</div>
      `},
  ],
  hotspots: [
    { title:"拉格朗日中值定理", desc:"f'(ξ)=[f(b)-f(a)]/(b-a),证明题核心", lvl:"h" },
    { title:"泰勒/麦克劳林公式", desc:"e^x/sinx/cosx/ln(1+x)展开式", lvl:"h" },
    { title:"极值判定", desc:"第一充分(变号)/第二充分(f''符号)", lvl:"h" },
    { title:"导数定义", desc:"极限形式,切线斜率", lvl:"m" },
    { title:"链式法则", desc:"复合函数求导f'(g(x))g'(x)", lvl:"m" },
    { title:"凹凸性与拐点", desc:"f''>0凹,f''变号拐点", lvl:"m" },
    { title:"罗尔定理", desc:"f(a)=f(b)则f'(ξ)=0", lvl:"m" },
    { title:"参数方程求导", desc:"dy/dx=(dy/dt)/(dx/dt)", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  // 1. 导数定义 · sec-derivative · 选择
  { type:"choice", sec:"sec-derivative", q:"设 f'(x₀)=2，则 lim(h→0) [f(x₀+h)-f(x₀-h)]/h 等于", options:["1","2","3","4"], answer:3, explain:"这是导数定义的对称差形式。将分子拆为 [f(x₀+h)-f(x₀)] + [f(x₀)-f(x₀-h)]，则原极限等于 lim[f(x₀+h)-f(x₀)]/h 加上 lim[f(x₀)-f(x₀-h)]/h。前者按导数定义为 f'(x₀)=2；后者令 t=-h 可化为 lim[f(x₀+t)-f(x₀)]/t=f'(x₀)=2。故总和为 2f'(x₀)=2×2=4。" },
  // 2. 链式法则 · sec-derivative · 选择
  { type:"choice", sec:"sec-derivative", q:"设 y=e^(sin(2x))，则 dy/dx 等于", options:["e^(sin(2x))·cos(2x)","2e^(sin(2x))·cos(2x)","e^(sin(2x))","2cos(2x)"], answer:1, explain:"复合函数求导用链式法则。设 y=e^u，u=sin v，v=2x，则 dy/dx=e^u·cos v·2=2e^(sin(2x))·cos(2x)。常见错误是漏乘最内层 2x 的导数 2，从而误选 A。" },
  // 3. 高阶导数 · sec-derivative · 判断
  { type:"tf", sec:"sec-derivative", options:["正确","错误"], q:"函数 sin x 的 n 阶导数 (sin x)^(n)=sin(x+nπ/2)。", answer:0, explain:"正确。由归纳法可证 (sin x)^(n)=sin(x+nπ/2)。验证：一阶导 cos x=sin(x+π/2)，二阶导 -sin x=sin(x+π)，均符合。同理 (cos x)^(n)=cos(x+nπ/2)。" },
  // 4. 罗尔定理 · sec-theorems · 选择
  { type:"choice", sec:"sec-theorems", q:"下列函数中，在区间 [-1,1] 上满足罗尔定理全部条件的是", options:["f(x)=1/x²","f(x)=|x|","f(x)=1-x²","f(x)=x"], answer:2, explain:"罗尔定理要求：①在闭区间 [a,b] 上连续；②在开区间 (a,b) 内可导；③f(a)=f(b)。A 在 x=0 无定义，不连续；B 在 x=0 不可导；D 虽连续可导但 f(-1)=-1≠1=f(1)；只有 C 三条全满足，且 f(-1)=f(1)=0，存在 ξ=0∈(-1,1) 使 f'(ξ)=-2ξ=0。" },
  // 5. 拉格朗日中值定理 · sec-theorems · 选择
  { type:"choice", sec:"sec-theorems", q:"函数 f(x)=x³ 在区间 [0,1] 上，拉格朗日中值定理中的 ξ 等于", options:["1/3","√3/3","2/3","1/2"], answer:1, explain:"拉格朗日中值定理保证存在 ξ∈(0,1) 使 f'(ξ)=[f(1)-f(0)]/(1-0)。f(1)=1，f(0)=0，故 f'(ξ)=3ξ²=1，解得 ξ²=1/3，即 ξ=√3/3≈0.577，确实落在 (0,1) 内。" },
  // 6. 柯西中值定理 · sec-theorems · 判断
  { type:"tf", sec:"sec-theorems", options:["正确","错误"], q:"柯西中值定理中要求 g'(x)≠0 在 (a,b) 内恒成立，其主要目的是保证 g(b)≠g(a)，从而使公式分母不为零。", answer:0, explain:"正确。若 g'(x) 在 (a,b) 内恒不为零，由拉格朗日中值定理有 g(b)-g(a)=g'(η)(b-a)≠0，故 g(b)≠g(a)，柯西公式 [f(b)-f(a)]/[g(b)-g(a)]=f'(ξ)/g'(ξ) 的分母不为零。这正是该条件的作用。" },
  // 7. 麦克劳林公式 · sec-theorems · 选择
  { type:"choice", sec:"sec-theorems", q:"函数 f(x)=eˣ 的带皮亚诺余项的麦克劳林公式是", options:["eˣ=1+x+x²/2+x³/6+…+xⁿ/n+o(xⁿ)","eˣ=1+x+x²/2!+x³/3!+…+xⁿ/n!+o(xⁿ)","eˣ=x+x²/2!+…+xⁿ/n!+o(xⁿ)","eˣ=1+x+x³/3!+x⁵/5!+…+o(xⁿ)"], answer:1, explain:"eˣ 各阶导数仍为 eˣ，故 f^(k)(0)=1，麦克劳林系数 f^(k)(0)/k!=1/k!，展开为 eˣ=1+x+x²/2!+x³/3!+…+xⁿ/n!+o(xⁿ)。A 的通项写成 xⁿ/n 缺阶乘；C 漏掉常数项 1；D 只含奇次项，那是 sin x 的形式。" },
  // 8. 单调性与极值 · sec-monotone · 选择
  { type:"choice", sec:"sec-monotone", q:"设 f(x)=x³-3x，则 f(x) 的极值情况是", options:["x=1 取极大值 2，x=-1 取极小值 -2","x=-1 取极大值 2，x=1 取极小值 -2","x=1 取极大值，x=-1 取极小值","无极值"], answer:1, explain:"f'(x)=3x²-3=3(x-1)(x+1)，令 f'(x)=0 得驻点 x=±1。用第二充分条件：f''(x)=6x，f''(-1)=-6 为负，故 x=-1 为极大值点，极大值 f(-1)=(-1)³-3(-1)=2；f''(1)=6 为正，故 x=1 为极小值点，极小值 f(1)=1-3=-2。" },
  // 9. 极值判定 · sec-monotone · 判断
  { type:"tf", sec:"sec-monotone", options:["正确","错误"], q:"若 f'(x₀)=0 且 f''(x₀)=0，则 x₀ 一定不是 f(x) 的极值点。", answer:1, explain:"错误。当 f'(x₀)=0 且 f''(x₀)=0 时，第二充分条件失效，但 x₀ 仍可能是极值点。反例 f(x)=x⁴：f'(0)=0，f''(0)=0，而 x=0 是极小值点。此时应改用第一充分条件（看 f' 在 x₀ 两侧是否变号）或考察更高阶导数。" },
  // 10. 凹凸性与拐点 · sec-convex · 选择
  { type:"choice", sec:"sec-convex", q:"曲线 y=x⁴-6x²+5 的拐点个数是", options:["0","1","2","3"], answer:2, explain:"y''=12x²-12=12(x²-1)，令 y''=0 得 x=±1。在 (-∞,-1) 内 y'' 为正（凹），在 (-1,1) 内 y'' 为负（凸），在 (1,+∞) 内 y'' 为正（凹）。x=-1 与 x=1 处 y'' 都变号，故有两个拐点，分别为 (-1,0) 与 (1,0)（代入得 y(±1)=1-6+5=0）。" },
] }.questions });
