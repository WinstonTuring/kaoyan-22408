window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mh07"] = Object.assign({
  meta: { title: "第七章 常微分方程", subtitle: "高等数学 · 考研数学一" },
  sections: [
    { id:"sec-basic", num:"1.1", title:"基本概念与可分离变量方程", kicker:"基础",
      lead:"微分方程的阶、通解与特解是基本概念；可分离变量方程是最基础的可解类型。",
      body: `
<h3 class="sub">一、基本概念</h3>
<p>含未知函数 y 及其导数的方程称为<strong>微分方程</strong>，最高阶导数的阶数为方程的<em>阶</em>。含独立任意常数个数等于阶数的解为<strong>通解</strong>，由初始条件定常数后得<strong>特解</strong>。</p>
<h3 class="sub">二、可分离变量方程</h3>
<p>形如 <code class="inline">g(y)dy = f(x)dx</code>，将 y 与 x 分置两边分别积分：<code class="inline">∫g(y)dy = ∫f(x)dx + C</code>。</p>
<div class="callout tip">
  <span class="callout-title">解题口诀</span>
  <p>先分离、后积分；无法直接分离时，考虑换元（如齐次方程）化为可分离形式。</p>
</div>
`},
    { id:"sec-homogeneous", num:"1.2", title:"齐次方程", kicker:"换元法",
      lead:"齐次方程 y'=φ(y/x) 通过令 u=y/x 化为可分离变量方程求解。",
      body: `
<h3 class="sub">三、齐次方程</h3>
<p>形如 <code class="inline">y' = φ(y/x)</code>。令 <code class="inline">u = y/x</code>（即 y=ux），则 y' = u + xu'，代入得可分离方程 <code class="inline">x·du/dx = φ(u) - u</code>，积分求 u(x) 后回代即得通解。</p>
`},
    { id:"sec-linear", num:"1.3", title:"一阶线性方程与伯努利方程", kicker:"核心重点",
      lead:"一阶线性方程套通解公式，伯努利方程通过换元化为一阶线性方程。",
      body: `
<h3 class="sub">四、一阶线性方程</h3>
<p>标准形 <code class="inline">y' + P(x)y = Q(x)</code>，通解公式为：</p>
<p style="text-align:center"><code class="inline">y = e^(-∫P(x)dx) · [ ∫ Q(x)·e^(∫P(x)dx) dx + C ]</code></p>
<div class="callout key">
  <span class="callout-title">公式要点（必背）</span>
  <p>积分因子 <code class="inline">μ(x) = e^(∫P(x)dx)</code>。方括号内先乘积分因子再积 Q，每个不定积分只取一个原函数，任意常数 C 单独写在最后。</p>
</div>
<h3 class="sub">五、伯努利方程</h3>
<p>形如 <code class="inline">y' + P(x)y = Q(x)·y^n</code>（n≠0,1）。两边除以 y^n，令 <code class="inline">z = y^(1-n)</code>，方程化为关于 z 的一阶线性方程 <code class="inline">z' + (1-n)P(x)z = (1-n)Q(x)</code>，求 z 后回代得 y。</p>
<h4 class="sub">一阶方程判别要点</h4>
<ul class="fancy">
  <li>能分离成 g(y)dy=f(x)dx → <strong>可分离变量</strong></li>
  <li>可写成 y'=φ(y/x) → <strong>齐次方程</strong>，令 u=y/x</li>
  <li>标准形 y'+P(x)y=Q(x) → <strong>一阶线性</strong>，套公式</li>
  <li>含 y^n (n≠0,1) → <strong>伯努利</strong>，令 z=y^(1-n)</li>
</ul>
`},
    { id:"sec-second-h", num:"1.4", title:"二阶常系数齐次方程", kicker:"核心",
      lead:"通过特征方程 r²+pr+q=0 按判别式 Δ 的三种情形写出通解。",
      body: `
<h3 class="sub">六、二阶常系数齐次方程</h3>
<p>形如 <code class="inline">y'' + py' + qy = 0</code>。设 y=e^(rx) 代入得<strong>特征方程</strong> <code class="inline">r² + pr + q = 0</code>，按 Δ=p²-4q 分三种情形：</p>
<table class="cmp">
  <tr><th>判别式</th><th>特征根</th><th>通解形式</th></tr>
  <tr><td>Δ>0</td><td>r₁≠r₂ 实根</td><td>y = C₁e^(r₁x) + C₂e^(r₂x)</td></tr>
  <tr><td>Δ=0</td><td>r₁=r₂ 重根</td><td>y = (C₁ + C₂x)·e^(r₁x)</td></tr>
  <tr><td>Δ<0</td><td>α±βi</td><td>y = e^(αx)(C₁cosβx + C₂sinβx)</td></tr>
</table>
<div class="callout warn">
  <span class="callout-title">易错提醒</span>
  <p>重根时第二个解要乘 x，写成 x·e^(rx)；复根时务必出现 cosβx 与 sinβx 的组合，β 取虚部绝对值。</p>
</div>
`},
    { id:"sec-second-nh", num:"1.5", title:"二阶常系数非齐次方程", kicker:"核心",
      lead:"通解=齐次通解+特解，特解用待定系数法按 f(x) 形式设定。",
      body: `
<h3 class="sub">七、二阶常系数非齐次方程（待定系数法）</h3>
<p>形如 <code class="inline">y'' + py' + qy = f(x)</code>，通解 = 齐次通解 Y + 特解 y*。特解按 f(x) 形式设定待定形式，代入原方程定系数。</p>
<ol class="fancy">
  <li>求对应齐次方程通解 Y（解特征方程）</li>
  <li>按 f(x) 形式设 y*，由特征根定 x^k 中 k 的值</li>
  <li>将 y* 代入原方程比较系数定出待定常数</li>
  <li>通解 y = Y + y*，再由初始条件定 C₁、C₂</li>
</ol>
<h4 class="sub">特解设法对照</h4>
<table class="cmp">
  <tr><th>f(x) 形式</th><th>特解 y* 设法</th><th>k 的取值</th></tr>
  <tr><td>e^(λx)·P_m(x)</td><td>x^k·e^(λx)·Q_m(x)</td><td>λ 为特征根重数（0/1/2）</td></tr>
  <tr><td>e^(λx)[P_l cosμx + P_n sinμx]</td><td>x^k·e^(λx)[Q_m cosμx + R_m sinμx]，m=max(l,n)</td><td>λ±μi 为特征根重数（0/1）</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">设特解三步法</span>
  <p>① 看 f(x) 定形式；② 对照特征根定 k（非根 0、单根 1、重根 2）；③ 多项式 Q 从零次到 m 次设足系数，代入比较定值。</p>
</div>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">求 y'' + y = sinx 的通解。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">齐次特征方程 r²+1=0 → r=±i，故 Y = C₁cosx + C₂sinx。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">f(x)=sinx，λ=0,μ=1，λ±μi=±i 恰为特征单根，故 k=1，设 y* = x(A cosx + B sinx)。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">求导代入：y*''+y* = -2A sinx + 2B cosx = sinx，比较得 A=-1/2，B=0。</div></div>
  <div class="answer">通解为 y = C₁cosx + C₂sinx - (1/2)·x·cosx。</div>
</div>
`},
  ],
  hotspots: [
    { title: "一阶线性通解公式", desc: "y'+P(x)y=Q(x) 套积分因子公式", lvl: "h" },
    { title: "二阶齐次特征方程三种情况", desc: "按 Δ>0/Δ=0/Δ<0 写通解", lvl: "h" },
    { title: "非齐次特解设法", desc: "按 f(x) 形式设 y*，定 k 值", lvl: "h" },
    { title: "特解中 x^k 的 k 取值", desc: "非根 k=0、单根 k=1、重根 k=2", lvl: "h" },
    { title: "伯努利方程换元", desc: "令 z=y^(1-n) 化为一阶线性", lvl: "m" },
    { title: "齐次方程 y'=φ(y/x)", desc: "令 u=y/x 化可分离变量", lvl: "m" },
    { title: "可分离变量方程", desc: "g(y)dy=f(x)dx 两边积分", lvl: "m" },
    { title: "自由项含三角函数", desc: "λ±μi 为特征根时 k=1", lvl: "l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-linear", q:"微分方程 y' + (1/x)y = sinx/x（x>0）的通解为：", options:["y = (C - cosx)/x","y = (C + cosx)/x","y = (C - sinx)/x","y = C - cosx/x"], answer:0, explain:"这是标准一阶线性方程 y' + P(x)y = Q(x)，其中 P(x)=1/x，Q(x)=sinx/x。积分因子 μ(x)=e^(∫P(x)dx)=e^(lnx)=x。代入通解公式 y = e^(-∫P(x)dx)·[∫Q(x)·e^(∫P(x)dx)dx + C] = (1/x)·[∫(sinx/x)·x dx + C] = (1/x)·[∫sinx dx + C] = (1/x)·(C - cosx) = (C - cosx)/x。故选 A。检验：把 y=(C-cosx)/x 代入，y'+y/x = (x sinx - C + cosx)/x² + (C-cosx)/x² = x sinx/x² = sinx/x，符合。B 把 cosx 符号弄反；C 误将 ∫sinx dx 当成 sinx；D 常数 C 未随分母 x 而除。" },
  { type:"choice", sec:"sec-second-h", q:"微分方程 y'' - 2y' + 5y = 0 的通解为：", options:["y = e^x(C₁ cos2x + C₂ sin2x)","y = e^(2x)(C₁ cosx + C₂ sinx)","y = C₁ cos2x + C₂ sin2x","y = e^x(C₁ cosx + C₂ sinx)"], answer:0, explain:"二阶常系数齐次方程，特征方程 r² - 2r + 5 = 0，判别式 Δ=(-2)²-4·1·5=4-20=-16<0，特征根 r=(2±√(-16))/2=1±2i，即 α=1，β=2。复根（Δ<0）情形通解为 y=e^(αx)(C₁ cosβx + C₂ sinβx)=e^x(C₁ cos2x + C₂ sin2x)。故选 A。B 把 α、β 弄反；C 漏掉指数因子 e^(αx)；D 误将 β 取为 1。" },
  { type:"choice", sec:"sec-second-nh", q:"微分方程 y'' + 4y' + 4y = e^(-2x) 的特解 y* 可设为（A 为待定常数）：", options:["y* = A x² e^(-2x)","y* = A x e^(-2x)","y* = A e^(-2x)","y* = (A x² + B x) e^(-2x)"], answer:0, explain:"先求对应齐次方程的特征方程 r²+4r+4=0，即 (r+2)²=0，r=-2 为二重根。自由项 f(x)=e^(-2x)·1，其中 λ=-2 恰为特征方程的二重根，故按特解形式 x^k·e^(λx)·Q_m(x) 设定时 k 取特征根重数 2；又 P_m(x)=1 为零次多项式（m=0），故 Q_m(x) 只需设为常数 A。于是 y*=x²·e^(-2x)·A = A x² e^(-2x)。故选 A。B、C 的 k 分别误取 1、0（非根 k=0、单根 k=1、重根 k=2）；D 中 Q 多设了 x 一次项，m=0 时不应含 x 项。" },
  { type:"choice", sec:"sec-homogeneous", q:"微分方程 dy/dx = y/x + x/y 的通解为：", options:["y² = x²(2 ln|x| + C)","y² = x²(ln|x| + C)","y = x(ln|x| + C)","y² = 2 x² ln|x| + C"], answer:0, explain:"方程右端写成 (y/x)+(x/y)=φ(y/x)，符合齐次方程形式，故为齐次方程。令 u=y/x，即 y=ux，则 y'=u+xu'。代入得 u+xu'=u+1/u，化简为 xu'=1/u，即 u du = dx/x。两边积分：(1/2)u² = ln|x| + C₁，故 u² = 2 ln|x| + C。回代 u=y/x 得 y²/x² = 2 ln|x| + C，即 y² = x²(2 ln|x| + C)。故选 A。B 积分时漏乘 2；C 错把 y 写成显式线性形式；D 常数 C 未随 x² 一起提出（应为 Cx² 而非孤立 C）。" },
  { type:"choice", sec:"sec-linear", q:"求解伯努利方程 y' + y = y² e^x，作变换 z = 1/y 后，z 满足的方程为：", options:["z' - z = -e^x","z' + z = e^x","z' - z = e^x","z' + z = -e^x"], answer:0, explain:"方程 y'+y=y² e^x 是 n=2 的伯努利方程 y'+P(x)y=Q(x)y^n（此处 P(x)=1，Q(x)=e^x）。两边除以 y² 得 y^(-2)y' + y^(-1) = e^x。令 z=y^(1-n)=y^(-1)=1/y，则 z' = -y^(-2)y'，即 y^(-2)y' = -z'。代入得 -z' + z = e^x，整理为 z' - z = -e^x。故选 A。这已是关于 z 的一阶线性方程，可再用公式求出 z=(C-x)e^x，回代 y=1/z 得 y=e^(-x)/(C-x)。B、D 变换后符号弄反；C 右端符号错。" },
  { type:"choice", sec:"sec-basic", q:"微分方程 dy/dx = (1+y²)/(1+x²) 的通解为：", options:["arctan y = arctan x + C","arcsin y = arcsin x + C","ln(1+y²) = ln(1+x²) + C","y = x + C"], answer:0, explain:"方程可分离变量：dy/(1+y²) = dx/(1+x²)。两边分别积分，左端 ∫dy/(1+y²)=arctan y，右端 ∫dx/(1+x²)=arctan x，故 arctan y = arctan x + C。故选 A。B 误用反正弦函数；C 误以为 1/(1+y²) 的原函数是对数形式（其实 ∫2y/(1+y²)dy 才得 ln(1+y²)）；D 误将两端约去 1+y²、1+x² 直接得 y=x。通解也可写成 y=tan(arctan x + C)。" },
  { type:"tf", sec:"sec-basic", q:"微分方程通解中所含独立任意常数的个数等于该微分方程的阶数。", options:["正确","错误"], answer:0, explain:"正确。这正是通解的定义：n 阶微分方程的通解中必须含有 n 个相互独立的任意常数。例如二阶方程的通解应含两个独立常数 C₁、C₂；若常数个数不足或彼此不独立（如 C₁+C₂ 实际只相当于一个常数），则不构成通解。再由初始条件把这些常数逐一确定，便得到满足该初值问题的特解。" },
  { type:"tf", sec:"sec-second-h", q:"对于微分方程 y'' + 2y' + y = 0，其特征根为重根 r=-1，故通解为 y = C₁ e^(-x) + C₂ e^(-x)。", options:["正确","错误"], answer:1, explain:"错误。特征方程 r²+2r+1=(r+1)²=0，r=-1 确为二重实根。但重根（Δ=0）情形的通解应为 y=(C₁+C₂x)e^(rx)=(C₁+C₂x)e^(-x)，即第二个线性无关解必须乘 x，写作 x·e^(rx)。题中所写 C₁ e^(-x)+C₂ e^(-x)=(C₁+C₂)e^(-x) 实际只含一个独立常数，两个解线性相关，不构成通解。故判断为错误。" },
] }.questions });
