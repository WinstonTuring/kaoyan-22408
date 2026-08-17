window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh04"] = Object.assign({
  meta: { title: "第四章 多元函数微分学", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-partial", num:"4.1", title:"偏导数与全微分", kicker:"基础重点", lead:"偏导数是多元微分的基础，全微分刻画函数的整体变化量。",
      body: `
<h3 class="sub">一、偏导数</h3>
<p>偏导数即“对一个变量求导，其余变量当常数”。设 <code class="inline">z=f(x,y)</code>，对 x 求偏导把 y 钉死：</p>
<code class="inline">f_x=lim(Δx→0)[f(x+Δx,y)-f(x,y)]/Δx</code>
<p>口诀“求谁谁变，其余不变”。偏导连续则 <code class="inline">f_xy=f_yx</code>。</p>
<ol class="fancy"><li>认准目标变量，其余按常数；</li><li>套一元求导法则；</li><li>需要时求高阶偏导，注意顺序。</li></ol>
<div class="solution">
<p><strong>例1</strong> 设 <code class="inline">z=x²y+sin(xy)</code>，求 f_x、f_y。</p>
<div class="step"><div class="step-num">1</div><div class="step-body">视 y 常数：<code class="inline">f_x=2xy+y·cos(xy)</code>。</div></div>
<div class="step"><div class="step-num">2</div><div class="step-body">视 x 常数：<code class="inline">f_y=x²+x·cos(xy)</code>。</div></div>
</div>
<h3 class="sub">二、全微分</h3>
<p>偏导连续即可微：<code class="inline">dz=f_x dx+f_y dy</code>。</p>
<h4 class="sub">可微的判定</h4>
<ul class="fancy"><li>可偏导未必可微；</li><li>偏导连续必可微（充分条件）；</li><li>判据 <code class="inline">lim(ρ→0)[Δz-dz]/ρ=0</code>。</li></ul>
<div class="callout warn"><span class="callout-title">易错</span><p>可偏导 ≠ 可微，偏导存在只保证沿坐标轴方向可导。</p></div>
`},
    { id:"sec-chain", num:"4.2", title:"复合函数与隐函数求导", kicker:"核心重点", lead:"复合函数靠树状图理清路径，隐函数用 F 偏导公式一步到位。",
      body: `
<h3 class="sub">一、复合函数链式法则</h3>
<p>关键是<strong>画树状图</strong>：每条路径求导相乘，各路径相加。设 <code class="inline">z=f(u,v)</code>，<code class="inline">u=u(x,y), v=v(x,y)</code>：</p>
<code class="inline">∂z/∂x=∂z/∂u·∂u/∂x+∂z/∂v·∂v/∂x</code>
<div class="callout key"><span class="callout-title">口诀</span><p>分线相乘，沿线相加。z 到 x 有几条路径就有几项相加。</p></div>
<div class="solution">
<p><strong>例2</strong> <code class="inline">z=e^u·v</code>，<code class="inline">u=x²</code>，<code class="inline">v=xy</code>，求 ∂z/∂x。</p>
<div class="step"><div class="step-num">1</div><div class="step-body">两路径 z→u→x、z→v→x；∂z/∂u=e^u·v，∂u/∂x=2x；∂z/∂v=e^u，∂v/∂x=y。</div></div>
<div class="step"><div class="step-num">2</div><div class="step-body"><code class="inline">∂z/∂x=e^(x²)·y·(2x²+1)</code>。</div></div>
</div>
<h3 class="sub">二、隐函数求导</h3>
<p>由 <code class="inline">F(x,y)=0</code> 定 y(x)：<code class="inline">dy/dx=-F_x/F_y</code>；由 <code class="inline">F(x,y,z)=0</code> 定 z(x,y)：<code class="inline">∂z/∂x=-F_x/F_z</code>，<code class="inline">∂z/∂y=-F_y/F_z</code>。求 F 偏导时 x、y、z 视为<strong>独立</strong>变量，分母取目标变量对应的偏导。</p>
<div class="callout warn"><span class="callout-title">易错</span><p>别把 z 当成 x、y 的函数再代入 F！F 的各偏导中 x、y、z 地位平等。</p></div>
`},
    { id:"sec-extrema", num:"4.3", title:"多元函数的极值", kicker:"核心重点", lead:"驻点加 Hessian 判极值，拉格朗日乘数法搞定条件极值。",
      body: `
<h3 class="sub">一、无条件极值与 Hessian 判别</h3>
<p>先解 <code class="inline">f_x=0, f_y=0</code> 得驻点；再算 <code class="inline">A=f_xx, B=f_xy, C=f_yy</code>，记 <code class="inline">Δ=AC-B²</code>（即 f_xx·f_yy-f_xy²）；查表定论。</p>
<table class="cmp">
<tr><th>Δ=AC-B²</th><th>A</th><th>结论</th></tr>
<tr><td>Δ>0</td><td>A<0</td><td>极大值</td></tr>
<tr><td>Δ>0</td><td>A>0</td><td>极小值</td></tr>
<tr><td>Δ<0</td><td>—</td><td>鞍点</td></tr>
<tr><td>Δ=0</td><td>—</td><td>无法判定</td></tr>
</table>
<div class="callout tip"><span class="callout-title">记忆</span><p>Δ>0 看 A 定极值，Δ<0 鞍点，Δ=0 判不出。</p></div>
<div class="solution">
<p><strong>例4</strong> 求 <code class="inline">f=x³-12xy+8y³</code> 的极值。</p>
<div class="step"><div class="step-num">1</div><div class="step-body">f_x=3x²-12y，f_y=-12x+24y²，令其为 0 得驻点 (0,0)、(2,1)。</div></div>
<div class="step"><div class="step-num">2</div><div class="step-body">A=6x，B=-12，C=48y。(2,1)：Δ=432>0 且 A>0→极小；(0,0)：Δ=-144<0→鞍点。</div></div>
<div class="answer">极小值点 (2,1)，f=-8；(0,0) 非极值。</div>
</div>
<h3 class="sub">二、条件极值：拉格朗日乘数法</h3>
<p>求 <code class="inline">f(x,y)</code> 在约束 <code class="inline">φ(x,y)=0</code> 下的极值，构造 <code class="inline">L=f+λ·φ</code>，解 <code class="inline">L_x=0, L_y=0, L_λ=0</code> 得可疑极值点。λ 把“带约束”化为“无约束”。</p>
<div class="solution">
<p><strong>例5</strong> 求 <code class="inline">f=xy</code> 在 <code class="inline">x+y=4</code> 下的极值。</p>
<div class="step"><div class="step-num">1</div><div class="step-body">L=xy+λ(4-x-y)，由 L_x=y-λ=0、L_y=x-λ=0 得 x=y=λ。</div></div>
<div class="step"><div class="step-num">2</div><div class="step-body">代入 L_λ=4-x-y=0：2x=4→x=y=2，f=4。</div></div>
<div class="answer">极大值 f(2,2)=4。</div>
</div>
`},
  ],
  hotspots: [
    { title:"全微分公式", desc:"dz = f_x dx + f_y dy，偏导连续即可微", lvl:"h" },
    { title:"链式法则", desc:"分线相乘、沿线相加，画树状图", lvl:"h" },
    { title:"隐函数求导", desc:"dy/dx = -F_x/F_y，求 F 偏导时变量独立", lvl:"h" },
    { title:"Hessian 判别", desc:"Δ = f_xx·f_yy - f_xy²，>0看A，<0鞍点", lvl:"h" },
    { title:"拉格朗日乘数法", desc:"L = f + λφ，解 L_x=L_y=L_λ=0", lvl:"h" },
    { title:"偏导数定义", desc:"对其一变量求导，其余视为常数", lvl:"m" },
    { title:"混合偏导相等", desc:"偏导连续时 f_xy = f_yx", lvl:"m" },
    { title:"可微的判定", desc:"lim[Δz-dz]/ρ=0 才可微，可偏导未必可微", lvl:"m" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-partial", q:"设函数 f(x,y) 在点 (0,0) 处的两个偏导数 f_x(0,0) 与 f_y(0,0) 都存在，则下列结论正确的是：", options:["f(x,y) 在 (0,0) 处连续","f(x,y) 在 (0,0) 处可微","f(x,y) 在 (0,0) 处沿任意方向的方向导数都存在","以上结论都不一定成立"], answer:3, explain:"偏导数存在仅保证函数沿坐标轴方向可导，推不出连续（如 f(x,y)=xy/(x²+y²) 在 (0,0) 偏导均为 0 却不连续），也推不出可微，更推不出沿任意方向的方向导数存在。故选 D。考研中这是高频陷阱：偏导存在是最弱的条件。" },
  { type:"choice", sec:"sec-partial", q:"设 z=f(x,y) 在点 (x0,y0) 处可微的充分必要条件是（其中 ρ=√(Δx²+Δy²)）：", options:["f_x、f_y 在该点都存在","f_x、f_y 在该点都连续","lim(ρ→0) [Δz-(f_xΔx+f_yΔy)]/ρ = 0","Δz = f_xΔx + f_yΔy 恒成立"], answer:2, explain:"A 是必要非充分条件；B 偏导连续是可微的充分非必要条件；C 正是可微的定义，即 Δz 等于线性主部 dz=f_xΔx+f_yΔy 再加一个 o(ρ) 的高阶无穷小；D 错在可微时 Δz=f_xΔx+f_yΔy+o(ρ)，并非精确相等。故选 C。" },
  { type:"tf", sec:"sec-partial", q:"若 f_xy 与 f_yx 在区域 D 内都存在，则在 D 内必有 f_xy = f_yx。", options:["正确","错误"], answer:1, explain:"错误。仅两个混合偏导都存在不足以保证相等，必须加上连续条件才行。经典反例：f(x,y)=xy(x²-y²)/(x²+y²)（补充 f(0,0)=0），可算出 f_xy(0,0)=-1 而 f_yx(0,0)=1，两者都存在却不相等。考研要求记住：偏导连续才保证 f_xy=f_yx。" },
  { type:"choice", sec:"sec-chain", q:"设 z=f(u,v)，u=e^x，v=sinx，则 dz/dx = ", options:["f_u·e^x + f_v·cosx","f_u·e^x - f_v·cosx","f_u + f_v","f·(e^x + cosx)"], answer:0, explain:"z 通过 u、v 两条路径依赖 x，按链式法则分线相乘、沿线相加：dz/dx = f_u·du/dx + f_v·dv/dx = f_u·e^x + f_v·cosx。注意这里 z 只有一个自变量 x，所以用全导数记号 dz/dx 而非偏导。故选 A。" },
  { type:"choice", sec:"sec-chain", q:"设方程 sin(x+y)+y-e^x=0 确定 y=y(x)，则 dy/dx = ", options:["(e^x-cos(x+y))/(cos(x+y)+1)","(e^x+cos(x+y))/(cos(x+y)+1)","(cos(x+y)-e^x)/(cos(x+y)+1)","e^x/(cos(x+y)+1)"], answer:0, explain:"令 F(x,y)=sin(x+y)+y-e^x=0。求 F 偏导时把 x、y 视为独立变量：F_x=cos(x+y)-e^x，F_y=cos(x+y)+1。由隐函数公式 dy/dx=-F_x/F_y=-(cos(x+y)-e^x)/(cos(x+y)+1)=(e^x-cos(x+y))/(cos(x+y)+1)。关键：不要把 y 当成 x 的函数代入 F 再求导。故选 A。" },
  { type:"choice", sec:"sec-extrema", q:"函数 f(x,y)=x³+y³-3xy 的极值情况是：", options:["(0,0) 为极小值点","(1,1) 为极小值点","(0,0) 为极大值点","(1,1) 为鞍点"], answer:1, explain:"由 f_x=3x²-3y=0、f_y=3y²-3x=0 解得驻点 (0,0) 与 (1,1)。计算 A=f_xx=6x，B=f_xy=-3，C=f_yy=6y，Δ=AC-B²。在 (1,1)：A=6，C=6，Δ=36-9=27>0 且 A>0，故为极小值点，f(1,1)=-1；在 (0,0)：A=0，C=0，Δ=0-9=-9<0，为鞍点非极值。故选 B。" },
  { type:"choice", sec:"sec-extrema", q:"用拉格朗日乘数法求 f(x,y)=x²+y² 在约束 x+y=1 下的极小值为：", options:["1/4","1/2","1","2"], answer:1, explain:"构造 L=x²+y²+λ(1-x-y)。由 L_x=2x-λ=0、L_y=2y-λ=0 得 x=y=λ/2，再由 L_λ=1-x-y=0 即 x+y=1 得 x=y=1/2。于是 f(1/2,1/2)=1/4+1/4=1/2。该点为目标函数到直线 x+y=1 的最近点，几何意义为原点到该直线的距离平方。故选 B。" },
  { type:"tf", sec:"sec-extrema", q:"若 f(x,y) 在点 (x0,y0) 处取得极值，则在该点必有 f_x=0 且 f_y=0。", options:["正确","错误"], answer:1, explain:"错误。这是费马引理在多元情形的常见误用。极值的必要条件是：若 f 在该点的偏导数存在，则偏导必为零。但偏导可能根本不存在——例如 f(x,y)=|x|+|y| 在 (0,0) 取得极小值 0，却在该点偏导不存在。因此缺了偏导存在这一前提，结论不成立。" },
] }.questions });
