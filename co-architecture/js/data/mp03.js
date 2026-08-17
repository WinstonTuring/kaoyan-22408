window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mp03"] = Object.assign({
  meta: { title: "第三章 多维随机变量", subtitle: "概率论 · 考研数学一" },
  sections: [
    {
      id: "sec-main",
      num: "1.1",
      title: "核心知识点",
      kicker: "重点",
      lead: "本章核心内容概要",
      body: `<h3 class="sub">一、联合分布</h3>
<p>把多个随机变量放在一起研究整体规律，以二维 (X, Y) 为主，核心是描述它们“一起取值”的概率规律。</p>
<h4 class="sub">1. 离散型：联合分布律</h4>
<p>若 X、Y 都取有限或可列个值，则 (X, Y) 为二维离散型随机变量，其联合分布律为 <code class="inline">P{X=x_i, Y=y_j} = p_ij ≥ 0</code>，且 <code class="inline">Σ_i Σ_j p_ij = 1</code>。</p>
<h4 class="sub">2. 连续型：联合概率密度</h4>
<p>若存在非负函数 f(x, y) 使得 <code class="inline">P{(X,Y)∈D} = ∬_D f(x,y) dxdy</code>，则称 f(x, y) 为联合密度，且 <code class="inline">∫∫ f(x,y) dxdy = 1</code>。</p>
<table class="cmp">
<tr><th>对比项</th><th>离散型</th><th>连续型</th></tr>
<tr><td>描述工具</td><td>分布律 p_ij</td><td>密度 f(x,y)</td></tr>
<tr><td>概率计算</td><td>直接取 p_ij</td><td>区域上二重积分</td></tr>
<tr><td>归一条件</td><td>Σ p_ij = 1</td><td>∫∫ f dxdy = 1</td></tr>
<tr><td>求边缘</td><td>求和</td><td>积分</td></tr>
</table>
<div class="callout key">密度在某点的值不是概率！只有“面积”（积分）才是概率，f(x, y) 可以大于 1。</div>
<h3 class="sub">二、边缘分布</h3>
<p>边缘分布就是“不管另一个变量”，只看单个变量的规律，相当于把联合信息“压缩”到一条轴上：</p>
<ul class="fancy">
<li>离散型——对另一变量求和：<code class="inline">p_i· = Σ_j p_ij，p_·j = Σ_i p_ij</code></li>
<li>连续型——对另一变量积分：<code class="inline">f_X(x) = ∫ f(x,y) dy，f_Y(y) = ∫ f(x,y) dx</code></li>
</ul>
<div class="callout warn">求 f_X(x) 时对 y 积分，积分限取决于联合密度的非零区域，务必画图确定上下限！</div>
<h3 class="sub">三、独立性</h3>
<p>若联合分布等于两个边缘分布的乘积，则 X 与 Y 相互独立：</p>
<p><code class="inline">离散：p_ij = p_i· · p_·j；连续：f(x,y) = f_X(x) · f_Y(y)</code></p>
<div class="callout tip">若联合密度能“拆”成 g(x)·h(y) 的形式，且定义域也是可分离的矩形，则 X、Y 独立。</div>
<h3 class="sub">四、条件分布</h3>
<p>在已知一个变量取某值的条件下，另一个变量的分布：</p>
<ul class="fancy">
<li>离散：<code class="inline">P{X=x_i | Y=y_j} = p_ij / p_·j</code></li>
<li>连续：<code class="inline">f_{X|Y}(x|y) = f(x,y) / f_Y(y)</code>（要求 f_Y(y) > 0）</li>
</ul>
<h3 class="sub">五、二维正态分布</h3>
<p>设 (X, Y) ~ N(μ₁, μ₂, σ₁², σ₂², ρ)，其联合密度较复杂，但性质极佳：</p>
<ol class="fancy">
<li>边缘分布仍为正态：X ~ N(μ₁, σ₁²)，Y ~ N(μ₂, σ₂²)</li>
<li>X 与 Y 独立 ⟺ ρ = 0（相关系数为零）</li>
<li>条件分布也是正态分布</li>
</ol>
<div class="callout key">二维正态中“不相关”与“独立”等价，这是二维正态独有的性质，普通分布一般不成立！</div>
<h3 class="sub">六、函数的分布</h3>
<h4 class="sub">1. 和的分布 Z = X + Y</h4>
<p>连续型用卷积公式（独立时）：<code class="inline">f_Z(z) = ∫ f_X(x) · f_Y(z - x) dx</code></p>
<h4 class="sub">2. 最值分布 M = max(X,Y)，N = min(X,Y)</h4>
<p>设 X、Y 独立，分布函数分别为 F_X、F_Y：</p>
<ul class="fancy">
<li>最大值：<code class="inline">F_M(z) = F_X(z) · F_Y(z)</code></li>
<li>最小值：<code class="inline">F_N(z) = 1 - [1 - F_X(z)] · [1 - F_Y(z)]</code></li>
</ul>
<div class="callout warn">最大值要“全过”才取到（用乘积），最小值“有过”即取到（用对立事件），切勿记反！</div>
<div class="solution">
<p><b>例题</b>：设 X、Y 独立，X ~ U(0,1)，Y ~ U(0,1)，求 Z = X + Y 的概率密度。</p>
<div class="step">由卷积公式 f_Z(z) = ∫ f_X(x)·f_Y(z - x) dx，其中 f_X、f_Y 在 (0,1) 上恒为 1。</div>
<div class="step">需同时满足 0 < x < 1 且 0 < z - x < 1，即 x ∈ (max(0, z-1), min(1, z))。</div>
<div class="step">当 0 < z ≤ 1 时积分区间为 (0, z)，f_Z(z) = z；当 1 < z < 2 时区间为 (z-1, 1)，f_Z(z) = 2 - z。</div>
<div class="step">故 f_Z(z) = z（0 < z ≤ 1），2 - z（1 < z < 2），其余为 0，呈三角形分布。</div>
</div>`
    }
  ],
  hotspots: [
    { title: "联合密度的积分区域", desc: "画图确定非零区域是求边缘、条件密度的前提", lvl: "h" },
    { title: "独立性的判定", desc: "联合能否分离为 g(x)h(y) 且定义域为矩形", lvl: "h" },
    { title: "二维正态 ρ=0", desc: "不相关与独立等价，仅对二维正态成立", lvl: "h" },
    { title: "卷积公式积分限", desc: "Z=X+Y 时须同时满足两个密度的非零区间", lvl: "m" },
    { title: "最值分布公式", desc: "最大用乘积，最小用对立事件，勿记反", lvl: "h" },
    { title: "条件密度分母", desc: "f_{X|Y}=f(x,y)/f_Y(y) 须保证 f_Y(y)>0", lvl: "m" },
    { title: "边缘与联合的关系", desc: "由联合可求边缘，反之一般不可", lvl: "m" }
  ],
  mindmap: ""
}, { quiz: { questions: [
  {
    type: "choice",
    sec: "sec-main",
    q: "设二维随机变量 (X,Y) 的联合密度为 f(x,y)=k(x+y)，其中 0<x<1，0<y<1，其余区域为零。由归一条件 ∫∫f(x,y)dxdy=1 求常数 k。",
    options: ["k=1/2", "k=1", "k=2", "k=3/2"],
    answer: 1,
    explain: "计算 ∫_0^1 ∫_0^1 (x+y) dxdy = ∫_0^1 [x²/2+xy]|_{x=0}^{1} dy = ∫_0^1 (1/2+y) dy = 1/2+1/2 = 1，故 k·1=1，得 k=1。归一条件（联合密度在全平面积分为 1）是确定联合密度中待定常数的基本方法。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 (X,Y) 的联合密度为 f(x,y)=e^{-(x+y)}，x>0，y>0，其余区域为零。关于 X 与 Y 是否独立，下列结论正确的是：",
    options: ["X 与 Y 相互独立", "X 与 Y 不独立", "仅当 x=y 时独立", "无法判断"],
    answer: 0,
    explain: "联合密度可写为 e^{-x}·e^{-y}，即 g(x)·h(y) 的可分离形式，且非零区域 x>0、y>0 是可分离的矩形区域，故 X 与 Y 相互独立。独立性判定要求函数可分离且定义域可分离，二者缺一不可。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 (X,Y)~N(μ₁,μ₂,σ₁²,σ₂²,ρ)，关于 X 与 Y 的独立性与相关性，下列结论正确的是：",
    options: [
      "X 与 Y 独立的充要条件是 ρ=0",
      "X 与 Y 不相关时不一定独立",
      "边缘分布不一定是一维正态",
      "ρ=1 时 X 与 Y 相互独立"
    ],
    answer: 0,
    explain: "二维正态分布具有独特性质：X 与 Y 独立当且仅当 ρ=0，而 X 与 Y 不相关（Cov(X,Y)=0）也当且仅当 ρ=0，因此不相关与独立等价，排除 B；其边缘 X~N(μ₁,σ₁²)、Y~N(μ₂,σ₂²) 必为一维正态，排除 C；ρ=1 表示完全正相关，并非独立，排除 D。故选 A。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 X、Y 相互独立且具有相同的分布函数 F(x)，令 N=min(X,Y)，则 N 的分布函数 F_N(x) 为：",
    options: ["1-[1-F(x)]²", "F(x)²", "F(x)", "1-F(x)²"],
    answer: 0,
    explain: "N>x 当且仅当 X>x 且 Y>x 同时成立，故 P{N>x}=[1-F(x)]²，从而 F_N(x)=P{N≤x}=1-[1-F(x)]²=1-[1-F_X(x)][1-F_Y(x)]。最小值用对立事件（有过即取到），最大值用乘积（全过才取到），切勿记反。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 X、Y 独立，X~U(0,1)，Y~U(0,1)，令 Z=X+Y，由卷积公式 f_Z(z)=∫f_X(x)f_Y(z-x)dx 求 Z 的密度。当 0<z<1 时，f_Z(z) 的值为：",
    options: ["z", "2-z", "1", "2"],
    answer: 0,
    explain: "由卷积公式，须同时满足 0<x<1 且 0<z-x<1，即 x∈(max(0,z-1), min(1,z))。当 0<z<1 时积分区间为 (0,z)，此时 f_X(x)=f_Y(z-x)=1，故 f_Z(z)=∫_0^z 1 dx=z；当 1<z<2 时区间为 (z-1,1)，f_Z(z)=2-z，整体呈三角形分布。"
  },
  {
    type: "choice",
    sec: "sec-main",
    q: "设 (X,Y) 的联合密度为 f(x,y)=2，0<x<1，0<y<x，其余区域为零。则 Y 的边缘密度 f_Y(y)（0<y<1）为：",
    options: ["2(1-y)", "2y", "2", "1"],
    answer: 0,
    explain: "先画非零区域 0<y<x<1：固定 y 后 x 的取值范围是 (y,1)。故 f_Y(y)=∫_{x=y}^{1} 2 dx = 2(1-y)，0<y<1。可验证 ∫_0^1 2(1-y) dy=1。求边缘密度时务必画图确定另一个变量的积分上下限。"
  },
  {
    type: "tf",
    sec: "sec-main",
    q: "由联合分布可以唯一确定边缘分布，但由边缘分布一般不能唯一确定联合分布。",
    options: ["正确", "错误"],
    answer: 0,
    explain: "正确。边缘分布由联合分布经求和（离散型）或积分（连续型）得到，因此联合确定边缘是唯一的。但反过来，不同的联合分布可能具有相同的边缘分布（例如 X、Y 是否独立会改变联合而不改变边缘），所以边缘一般不能确定联合，除非补充独立性等条件。"
  },
  {
    type: "tf",
    sec: "sec-main",
    q: "若联合密度 f(x,y) 的表达式能写成 g(x)·h(y) 的形式，则 X 与 Y 必相互独立。",
    options: ["正确", "错误"],
    answer: 1,
    explain: "错误。独立性不仅要求函数表达式可分离为 g(x)·h(y)，还要求非零区域（支撑集）是可分离的矩形区域。例如 f(x,y)=2，0<y<x<1，函数值为常数看似可分离，但定义域为三角形区域不可分离，此时 X 与 Y 不独立。判定独立性须同时考察函数可分离与定义域可分离。"
  },
] }.questions });
