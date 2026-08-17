window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mp04"] = Object.assign({
  meta: { title: "第四章 数字特征", subtitle: "概率论 · 考研数学一" },
  sections: [
    {
      id: "sec-main",
      num: "1.1",
      title: "核心知识点",
      kicker: "重点",
      lead: "本章核心内容概要",
      body: `<h3 class="sub">一、期望 E(X)：随机变量的“平均取值”</h3>
<p>期望描述随机变量取值的“中心位置”，通俗讲就是按概率加权的平均数。取值越大、概率越高，期望就越大，它是数字特征中最基础也最常考的概念。</p>
<table class="cmp">
  <thead><tr><th>类型</th><th>定义式</th><th>要点</th></tr></thead>
  <tbody>
    <tr><td>离散型</td><td><code class="inline">E(X) = Σ x_i p_i</code></td><td>对所有可能取值加权求和</td></tr>
    <tr><td>连续型</td><td><code class="inline">E(X) = ∫_{-∞}^{+∞} x f(x) dx</code></td><td>对概率密度函数加权积分</td></tr>
  </tbody>
</table>
<div class="callout key">期望存在的前提：级数或积分必须绝对收敛，即 <code class="inline">Σ|x_i|p_i < ∞</code> 或 <code class="inline">∫|x|f(x)dx < ∞</code>。否则称期望不存在。</div>

<h4 class="sub">例题1：离散型期望与方差</h4>
<div class="solution">
  <p>设 X 的分布律为 P(X=0)=0.2，P(X=1)=0.5，P(X=2)=0.3，求 E(X) 与 D(X)。</p>
  <div class="step"><strong>第1步：</strong>求期望 E(X)=0×0.2+1×0.5+2×0.3=0.5+0.6=1.1。</div>
  <div class="step"><strong>第2步：</strong>求 E(X²)=0²×0.2+1²×0.5+2²×0.3=0+0.5+1.2=1.7。</div>
  <div class="step"><strong>第3步：</strong>由 D(X)=E(X²)-[E(X)]²=1.7-1.21=0.49。</div>
</div>

<h3 class="sub">二、方差 D(X) 与标准差：衡量波动程度</h3>
<p>方差衡量随机变量取值围绕期望的“波动大小”，方差越大越不稳定；标准差与 X 同量纲，比方差更直观。</p>
<ul class="fancy">
  <li>定义：<code class="inline">D(X) = E{[X - E(X)]²}</code></li>
  <li>常用计算公式：<code class="inline">D(X) = E(X²) - [E(X)]²</code></li>
  <li>标准差：<code class="inline">σ(X) = √D(X)</code></li>
</ul>
<div class="callout warn">易错：D(X) 恒非负，即 D(X)≥0；若 D(X)=0，则 X 以概率 1 取常数 E(X)。计算时切勿把 [E(X)]² 写成 E(X²)。</div>

<h3 class="sub">三、协方差与相关系数：刻画线性关系</h3>
<p>协方差刻画两个随机变量“同涨同跌”的趋势；相关系数在协方差基础上做标准化，消去量纲，取值限定在 [-1, 1]。</p>
<ol class="fancy">
  <li>协方差：<code class="inline">Cov(X,Y) = E(XY) - E(X)E(Y)</code></li>
  <li>相关系数：<code class="inline">ρ_{XY} = Cov(X,Y) / (σ_X · σ_Y)</code></li>
</ol>
<div class="callout tip">|ρ|=1 表示完全线性相关；ρ=0 表示不相关（但不一定独立）；|ρ| 越接近 1，线性关系越强。</div>

<h4 class="sub">例题2：协方差与相关系数</h4>
<div class="solution">
  <p>已知 E(X)=1，E(Y)=2，E(XY)=5，D(X)=4，D(Y)=9，求 Cov(X,Y) 与 ρ。</p>
  <div class="step"><strong>第1步：</strong>Cov(X,Y)=E(XY)-E(X)E(Y)=5-1×2=3。</div>
  <div class="step"><strong>第2步：</strong>σ_X=√4=2，σ_Y=√9=3。</div>
  <div class="step"><strong>第3步：</strong>ρ=Cov/(σ_X·σ_Y)=3/(2×3)=0.5。</div>
</div>

<h3 class="sub">四、期望与方差的性质</h3>
<table class="cmp">
  <thead><tr><th>性质</th><th>公式</th></tr></thead>
  <tbody>
    <tr><td>线性变换期望</td><td><code class="inline">E(aX+b) = aE(X) + b</code></td></tr>
    <tr><td>线性变换方差</td><td><code class="inline">D(aX+b) = a²D(X)</code></td></tr>
    <tr><td>和的期望</td><td><code class="inline">E(X+Y) = E(X) + E(Y)</code></td></tr>
    <tr><td>和的方差</td><td><code class="inline">D(X±Y) = D(X)+D(Y)±2Cov(X,Y)</code></td></tr>
  </tbody>
</table>
<div class="callout key">当 X、Y 独立时 Cov(X,Y)=0，此时 D(X+Y)=D(X)+D(Y)；但反之不成立——不相关不一定独立。</div>
<div class="callout warn">易错：D(aX+b) 中常数 b 不影响方差，只有系数 a 平方倍放大；而 E(aX+b) 中常数 b 却直接保留。两者切勿混淆。</div>`
    }
  ],
  hotspots: [
    { title: "期望的绝对收敛性", desc: "E(X) 存在要求 Σ|x|p 或 ∫|x|f(x)dx 绝对收敛，否则期望不存在。", lvl: "h" },
    { title: "方差计算公式", desc: "D(X)=E(X²)-[E(X)]² 是最常用公式，先算 E(X²) 再相减。", lvl: "h" },
    { title: "相关系数范围", desc: "ρ∈[-1,1]，|ρ|=1 完全线性相关，ρ=0 不相关。", lvl: "h" },
    { title: "不相关≠独立", desc: "Cov=0 只说明无线性关系，但变量可能存在非线性相关。", lvl: "h" },
    { title: "线性变换方差", desc: "D(aX+b)=a²D(X)，常数 b 不影响方差，系数 a 平方放大。", lvl: "h" },
    { title: "和的方差公式", desc: "D(X±Y)=D(X)+D(Y)±2Cov(X,Y)，独立时协方差项为 0。", lvl: "h" }
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-main", q:"设随机变量 X 的分布律为 P(X=0)=0.2，P(X=1)=0.5，P(X=2)=0.3，则 E(X) 的值为：", options:["0.8","1.0","1.1","1.3"], answer:2, explain:"按期望定义 E(X)=Σx_i p_i = 0×0.2 + 1×0.5 + 2×0.3 = 0.5 + 0.6 = 1.1。离散型期望是对所有可能取值按概率加权求和，取值越大且概率越高，期望越大。" },
  { type:"choice", sec:"sec-main", q:"接上题分布律，已知 E(X)=1.1，则方差 D(X) 的值为：", options:["0.39","0.49","0.59","0.69"], answer:1, explain:"先求 E(X²)=0²×0.2 + 1²×0.5 + 2²×0.3 = 0 + 0.5 + 1.2 = 1.7；再由常用公式 D(X)=E(X²) - [E(X)]² = 1.7 - 1.21 = 0.49。注意切勿把 [E(X)]² 误写成 E(X²)。" },
  { type:"choice", sec:"sec-main", q:"已知 E(X)=1，E(Y)=2，E(XY)=5，D(X)=4，D(Y)=9，则协方差 Cov(X,Y) 与相关系数 ρ 分别为：", options:["Cov=3，ρ=0.5","Cov=3，ρ=0.6","Cov=2，ρ=0.4","Cov=4，ρ=0.5"], answer:0, explain:"Cov(X,Y)=E(XY)-E(X)E(Y)=5-1×2=3；标准差 σ_X=√4=2，σ_Y=√9=3；故 ρ=Cov(X,Y)/(σ_X·σ_Y)=3/(2×3)=0.5。相关系数经标准化消去量纲，取值限定在 [-1,1]。" },
  { type:"choice", sec:"sec-main", q:"设 E(X)=μ，D(X)=σ²，则 E(2X+3) 与 D(2X+3) 分别为：", options:["E=2μ+3，D=2σ²","E=2μ+3，D=4σ²","E=2μ，D=4σ²","E=2μ，D=2σ²"], answer:1, explain:"由线性变换性质：E(aX+b)=aE(X)+b=2μ+3；D(aX+b)=a²D(X)=4σ²。关键是常数 b 只影响期望、不影响方差，系数 a 对期望线性放大、对方差平方放大，两者切勿混淆。" },
  { type:"choice", sec:"sec-main", q:"设 D(X)=4，D(Y)=9，Cov(X,Y)=3，则 D(X+Y) 与 D(X-Y) 分别为：", options:["D(X+Y)=19，D(X-Y)=7","D(X+Y)=16，D(X-Y)=10","D(X+Y)=19，D(X-Y)=10","D(X+Y)=13，D(X-Y)=7"], answer:0, explain:"和与差的方差公式 D(X±Y)=D(X)+D(Y)±2Cov(X,Y)。故 D(X+Y)=4+9+2×3=19，D(X-Y)=4+9-2×3=7。加减号与协方差项符号一致；当 X、Y 独立时 Cov=0，方差项直接相加。" },
  { type:"choice", sec:"sec-main", q:"关于随机变量的“不相关”与“独立”，下列说法正确的是：", options:["不相关则一定独立","独立则一定不相关","不相关与独立完全等价","独立则一定相关"], answer:1, explain:"独立 ⇒ Cov(X,Y)=0 ⇒ 不相关，但反之不成立：不相关只说明无线性关系，变量仍可能存在非线性关系。仅在二维正态分布情形下，不相关与独立才等价。" },
  { type:"tf", sec:"sec-main", q:"任何随机变量的期望都一定存在。", options:["正确","错误"], answer:1, explain:"错误。期望存在的前提是级数 Σ|x_i|p_i 或积分 ∫|x|f(x)dx 绝对收敛。例如服从柯西分布的随机变量，其密度关于 0 对称但 ∫|x|f(x)dx 发散，期望不存在。" },
  { type:"tf", sec:"sec-main", q:"相关系数 ρ 的取值范围是开区间 (-1, 1)。", options:["正确","错误"], answer:1, explain:"错误。ρ 的取值范围是闭区间 [-1,1]。|ρ|=1 表示完全线性相关（存在线性关系 aX+bY=c），ρ=0 表示不相关。开区间 (-1,1) 错误地排除了完全相关的情形。" },
] }.questions });
