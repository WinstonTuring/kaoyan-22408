window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh05"] = Object.assign({
  meta: { title: "第五章 多元函数积分学", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-double", num:"5.1", title:"二重积分的概念与计算", kicker:"重点",
      lead:"二重积分的几何意义是曲顶柱体体积，核心是“先投影、再累次积分”，直角坐标与极坐标是两大计算工具。",
      body: `
<h3 class="sub">一、二重积分（直角坐标与极坐标）</h3>
<p>二重积分 <code class="inline">∬_D f(x,y) dσ</code> 的几何意义是曲顶柱体体积，核心是"先投影、再累次积分"。</p>
<h4 class="sub">1. 直角坐标</h4>
<p>把 D 表为 X 型区域 <code class="inline">a≤x≤b, φ₁(x)≤y≤φ₂(x)</code>，则</p>
<p><code class="inline">∬_D f dσ = ∫_a^b dx ∫_{φ₁(x)}^{φ₂(x)} f(x,y) dy</code></p>
<p>Y 型类似，先 y 后 x，选哪种看"谁先积谁好积"。</p>
<h4 class="sub">2. 极坐标</h4>
<p>令 <code class="inline">x=r cosθ, y=r sinθ</code>，面积元素 <code class="inline">dσ=r dr dθ</code>（雅可比为 r，千万别漏）：</p>
<p><code class="inline">∬_D f dσ = ∫_α^β dθ ∫_{r₁(θ)}^{r₂(θ)} f(r cosθ,r sinθ)·r dr</code></p>
<div class="callout tip">
  <span class="callout-title">极坐标口诀</span>
  <p>见"圆"想极坐标，见"x²+y²"想极坐标；积分元素务必乘 r。</p>
</div>
`},
    { id:"sec-triple", num:"5.2", title:"三重积分", kicker:"重要",
      lead:"三重积分用于求空间体的质量、体积等，直角、柱坐标、球坐标三种坐标对应三种体积元素。",
      body: `
<h3 class="sub">二、三重积分</h3>
<p><code class="inline">∭_Ω f(x,y,z) dV</code> 用于求空间体的质量、体积等，三种坐标对应三种体积元素：</p>
<ol class="fancy">
  <li><strong>直角坐标</strong>：<code class="inline">dV=dxdydz</code>。"先一后二"先 z 后 xy，"先二后一"先 xy 后 z，适合被积函数只与一个变量有关。</li>
  <li><strong>柱坐标</strong>：<code class="inline">dV=r dr dθ dz</code>，适合 z 轴对称、柱面、锥面。</li>
  <li><strong>球坐标</strong>：<code class="inline">x=ρ sinφ cosθ, y=ρ sinφ sinθ, z=ρ cosφ</code>，<code class="inline">dV=ρ²sinφ dρ dφ dθ</code>，适合球体边界。</li>
</ol>
<div class="callout key">
  <span class="callout-title">体积元素必背</span>
  <p>直角 dV=dxdydz；柱 dV=r dr dθ dz；球 dV=ρ²sinφ dρ dφ dθ。球坐标的 sinφ 最易漏。</p>
</div>
`},
    { id:"sec-curve", num:"5.3", title:"曲线积分与格林公式", kicker:"核心",
      lead:"第一类曲线积分对弧长无向，第二类对坐标有向；格林公式把封闭曲线线积分化为二重积分。",
      body: `
<h3 class="sub">三、第一类曲线积分（对弧长）</h3>
<p><code class="inline">∫_L f(x,y) ds</code> 沿曲线 L 对 f 关于弧长积分，与方向<strong>无关</strong>（无向）。</p>
<p>设 L 的参数方程 <code class="inline">x=x(t), y=y(t), α≤t≤β</code>，则</p>
<p><code class="inline">∫_L f ds = ∫_α^β f(x(t),y(t))·√(x'²+y'²) dt</code></p>
<div class="callout warn">
  <span class="callout-title">易错点</span>
  <p>与方向无关，化为定积分时<strong>下限必须小于上限</strong>（α<β），与参数走向无关。</p>
</div>

<h3 class="sub">四、第二类曲线积分与格林公式</h3>
<p><code class="inline">∫_L Pdx+Qdy</code> 沿有向曲线 L，与方向<strong>有关</strong>（反向变号）。格林公式把封闭曲线线积分化为二重积分：</p>
<p><code class="inline">∮_L Pdx+Qdy = ∬_D (∂Q/∂x−∂P/∂y) dxdy</code></p>
<p>其中 L 是 D 的边界取<strong>正向（逆时针）</strong>，即 ∂Q/∂x−∂P/∂y 的由来。</p>
<div class="callout key">
  <span class="callout-title">使用格林公式三步法</span>
  <p>① 确认 L 封闭且取正向；② 求出 ∂Q/∂x−∂P/∂y；③ 在 D 上算二重积分。不封闭要"补线"，D 内有奇点要"挖洞"。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">计算 <code class="inline">∮_L (x dy−y dx)</code>，L 为圆周 x²+y²=a² 逆时针一周。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">此处 P=−y，Q=x，故 ∂Q/∂x=1，∂P/∂y=−1，于是 ∂Q/∂x−∂P/∂y=1−(−1)=2。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">由格林公式，原式=∬_D 2 dxdy=2×(D 的面积)=2×πa²。</div></div>
  <div class="answer">结果为 2πa²。</div>
</div>
`},
    { id:"sec-surface", num:"5.4", title:"曲面积分与高斯、斯托克斯公式", kicker:"核心",
      lead:"高斯公式连接曲面积分与三重积分（散度），斯托克斯公式连接空间曲线积分与曲面积分（旋度）。",
      body: `
<h3 class="sub">五、曲面积分与高斯公式（散度）</h3>
<p>曲面积分分两类：第一类（对面积）<code class="inline">∬_Σ f dS</code> 无向；第二类（对坐标）<code class="inline">∬_Σ P dydz+Q dzdx+R dxdy</code> 与侧有关。高斯公式连接后者与三重积分：</p>
<p><code class="inline">∯_Σ P dydz+Q dzdx+R dxdy = ∭_Ω (∂P/∂x+∂Q/∂y+∂R/∂z) dV</code></p>
<p>右端即向量场 <code class="inline">F=(P,Q,R)</code> 的<strong>散度</strong> <code class="inline">div F=∂P/∂x+∂Q/∂y+∂R/∂z</code>。Σ 须封闭取<strong>外侧</strong>；不封闭时先补底面再减补面积分。</p>

<h3 class="sub">六、斯托克斯公式</h3>
<p>斯托克斯公式把空间封闭曲线的线积分化为曲面积分，是格林公式在三维的推广：</p>
<p><code class="inline">∮_Γ Pdx+Qdy+Rdz = ∬_Σ (curl F)·dS</code></p>
<p>旋度 <code class="inline">curl F=(∂R/∂y−∂Q/∂z, ∂P/∂z−∂R/∂x, ∂Q/∂x−∂P/∂y)</code>。方向由<strong>右手定则</strong>确定：四指沿 Γ，拇指指 Σ 法向。</p>
<table class="cmp">
  <tr><th>公式</th><th>维度</th><th>左端 → 右端</th><th>方向/侧</th></tr>
  <tr><td>格林公式</td><td>2D</td><td>∮ Pdx+Qdy → ∬(∂Q/∂x−∂P/∂y)dA</td><td>L 取正向（逆时针）</td></tr>
  <tr><td>高斯公式</td><td>3D</td><td>∯ 曲面积分 → ∭ 散度 dV</td><td>Σ 取外侧</td></tr>
  <tr><td>斯托克斯公式</td><td>3D</td><td>∮ 空间线积分 → ∬ 旋度·dS</td><td>右手定则</td></tr>
</table>
<ul class="fancy">
  <li>极坐标/柱坐标漏乘 r，球坐标漏乘 ρ²sinφ。</li>
  <li>格林、高斯要求"封闭+正向/外侧"，不封闭先补再减。</li>
</ul>
<div class="callout tip">
  <span class="callout-title">三大公式统一记忆</span>
  <p>本质都是"边界积分 = 区域内微分算子的积分"：格林管二维边界，高斯管散度，斯托克斯管旋度。</p>
</div>
`},
  ],
  hotspots: [
    { title:"二重积分极坐标计算", desc:"见圆想极坐标，dσ=r dr dθ 别漏 r", lvl:"h" },
    { title:"格林公式", desc:"∮Pdx+Qdy=∬(∂Q/∂x−∂P/∂y)dA，封闭正向", lvl:"h" },
    { title:"高斯公式与散度", desc:"∯=∭(∂P/∂x+∂Q/∂y+∂R/∂z)dV，外侧封闭", lvl:"h" },
    { title:"斯托克斯公式与旋度", desc:"空间曲线积分=∬旋度·dS，右手定则", lvl:"h" },
    { title:"三重积分坐标选择", desc:"柱 dV=r dr dθ dz，球 dV=ρ²sinφ dρ dφ dθ", lvl:"m" },
    { title:"两类曲线积分区别", desc:"第一类对弧长无向，第二类对坐标有向", lvl:"m" },
    { title:"补线补面法", desc:"不封闭时先补后减，注意方向变号", lvl:"m" },
    { title:"对称性化简", desc:"奇偶对称区域可简化二、三重积分", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-double",
    q:"计算二重积分 ∬_D (x²+y²) dσ，其中 D 为区域 x²+y²≤2x，则该积分的值为",
    options:["3π/4","3π/2","π","2π"],
    answer:1,
    explain:"区域 D 是圆心在 (1,0)、半径为 1 的圆。见"圆"想极坐标，令 x=r cosθ，y=r sinθ，面积元素 dσ=r dr dθ（务必乘 r）。边界 x²+y²=2x 化为 r²=2r cosθ，即 r=2cosθ，θ∈[−π/2,π/2]。被积函数 x²+y²=r²。于是原式=∫_{−π/2}^{π/2} dθ ∫_0^{2cosθ} r²·r dr=∫_{−π/2}^{π/2} dθ ∫_0^{2cosθ} r³ dr=∫_{−π/2}^{π/2} [r⁴/4]_0^{2cosθ} dθ=∫_{−π/2}^{π/2} 4cos⁴θ dθ。由偶性=8∫_0^{π/2} cos⁴θ dθ。由华里士公式 ∫_0^{π/2} cos⁴θ dθ=(3/4)(1/2)(π/2)=3π/16，故原式=8×3π/16=3π/2。极坐标漏乘 r 是最常见丢分点。"
  },
  { type:"choice", sec:"sec-curve",
    q:"设 L 为圆周 x²+y²=a² 取逆时针方向，则曲线积分 ∮_L (x dy−y dx) 的值为",
    options:["πa²","0","2πa²","4πa²"],
    answer:2,
    explain:"这是格林公式的典型应用。记 P=−y，Q=x，则 ∂Q/∂x=1，∂P/∂y=−1，于是 ∂Q/∂x−∂P/∂y=1−(−1)=2。由格林公式 ∮_L (P dx+Q dy)=∬_D (∂Q/∂x−∂P/∂y) dxdy，得原式=∬_D 2 dxdy=2×(D 的面积)=2×πa²=2πa²。注意 L 必须取正向（逆时针），若取顺时针则结果变号。此结论 ∮_L (x dy−y dx)=2S（S 为所围面积）是考研常用结论，可由闭曲线快速反求面积。"
  },
  { type:"choice", sec:"sec-surface",
    q:"向量场 F=(x³,y³,z³)，Σ 为球面 x²+y²+z²=R² 取外侧，则曲面积分 ∯_Σ F·dS 的值为",
    options:["4πR⁵/5","12πR³/5","4πR³","12πR⁵/5"],
    answer:3,
    explain:"由高斯公式 ∯_Σ F·dS=∭_Ω div F dV，其中散度 div F=∂P/∂x+∂Q/∂y+∂R/∂z=3x²+3y²+3z²=3(x²+y²+z²)。被积函数含 x²+y²+z² 且边界为球面，用球坐标：令 x=ρ sinφ cosθ，y=ρ sinφ sinθ，z=ρ cosφ，dV=ρ² sinφ dρ dφ dθ（务必乘 ρ²sinφ）。在球面 Ω 内 ρ∈[0,R]，故原式=∭_Ω 3ρ²·ρ² sinφ dρ dφ dθ=3∫_0^{2π} dθ ∫_0^π sinφ dφ ∫_0^R ρ⁴ dρ=3·2π·2·(R⁵/5)=12πR⁵/5。"
  },
  { type:"choice", sec:"sec-surface",
    q:"向量场 F=(y,z,x) 的旋度 curl F 为",
    options:["(1,1,1)","(−1,−1,−1)","(1,−1,1)","(−1,1,−1)"],
    answer:1,
    explain:"记 P=y，Q=z，R=x。旋度公式 curl F=(∂R/∂y−∂Q/∂z, ∂P/∂z−∂R/∂x, ∂Q/∂x−∂P/∂y)。逐项计算：第一分量 ∂R/∂y−∂Q/∂z=∂x/∂y−∂z/∂z=0−1=−1；第二分量 ∂P/∂z−∂R/∂x=∂y/∂z−∂x/∂x=0−1=−1；第三分量 ∂Q/∂x−∂P/∂y=∂z/∂x−∂y/∂y=0−1=−1。故 curl F=(−1,−1,−1)。旋度是斯托克斯公式的核心，其方向由右手定则确定：四指沿积分路径 Γ 弯曲，拇指指向曲面 Σ 的法向。"
  },
  { type:"choice", sec:"sec-triple",
    q:"在球坐标变换 x=ρ sinφ cosθ，y=ρ sinφ sinθ，z=ρ cosφ 下，三重积分的体积元素 dV 为",
    options:["ρ² dρ dφ dθ","ρ sinφ dρ dφ dθ","ρ² sinφ dρ dφ dθ","dρ dφ dθ"],
    answer:2,
    explain:"球坐标变换的雅可比行列式 |J|=ρ² sinφ，因此体积元素 dV=|J| dρ dφ dθ=ρ² sinφ dρ dφ dθ。三种坐标的体积元素必须牢记：直角坐标 dV=dxdydz；柱坐标 dV=r dr dθ dz；球坐标 dV=ρ² sinφ dρ dφ dθ。其中球坐标的 sinφ 最易遗漏，是考研高频失分点。极坐标二重积分则相应漏乘 r，柱坐标漏乘 r，规律一致。"
  },
  { type:"choice", sec:"sec-curve",
    q:"设 L 为抛物线 y=x² 上从点 (0,0) 到点 (1,1) 的一段弧，则第一类曲线积分 ∫_L x ds 的值为",
    options:["(5√5−1)/12","(√2−1)/6","(5√5−1)/6","(5√5+1)/12"],
    answer:0,
    explain:"第一类曲线积分（对弧长）与方向无关，化为定积分时下限必须小于上限。取参数 x=t，y=t²，t∈[0,1]，则弧长元素 ds=√(x'²+y'²) dt=√(1+(2t)²) dt=√(1+4t²) dt。于是 ∫_L x ds=∫_0^1 t√(1+4t²) dt。令 u=1+4t²，则 du=8t dt，t dt=du/8；当 t:0→1 时 u:1→5。原式=∫_1^5 √u·(du/8)=(1/8)·(2/3)u^{3/2}|_1^5=(1/12)(5√5−1)。"
  },
  { type:"tf", sec:"sec-curve",
    q:"使用格林公式 ∮_L Pdx+Qdy=∬_D (∂Q/∂x−∂P/∂y) dxdy 时，要求 L 是封闭曲线且取正向（逆时针方向）；若 L 不封闭，需先补一条辅助线使其封闭，再用格林公式后减去补线上的积分。",
    options:["正确","错误"],
    answer:0,
    explain:"正确。格林公式有两个前提：① L 必须封闭；② L 取正向（沿 L 行走时区域 D 在左侧，对外边界即逆时针）。当 L 不封闭时常用"补线法"：补一条简单线段 L₁ 使 L+L₁ 封闭，先对封闭曲线用格林公式，再减去 ∫_{L₁}，注意补线方向要与封闭曲线的正向一致。若区域 D 内含奇点（如 P、Q 的分母为零处），则需用"挖洞法"在奇点周围做一小闭曲线避开，再由多连通区域的格林公式处理。"
  },
  { type:"tf", sec:"sec-surface",
    q:"第一类曲面积分 ∬_Σ f(x,y,z) dS 与曲面 Σ 所取的侧有关，当曲面换侧（法向反向）时积分值变号。",
    options:["正确","错误"],
    answer:1,
    explain:"错误。第一类曲面积分是对面积的积分，面积元素 dS≥0 与方向无关，因此积分值与曲面所取的侧无关，换侧不变号。与侧有关的是第二类曲面积分 ∬_Σ P dydz+Q dzdx+R dxdy（对坐标的曲面积分），换侧（外侧变内侧）会变号。这正是高斯公式要求 Σ 取外侧、斯托克斯公式用法向方向来确定符号的原因。两类曲面积分通过方向余弦 cosα、cosβ、cosγ 相互联系：dS 与 dydz、dzdx、dxdy 之间由这些余弦衔接。"
  },
] }.questions });
