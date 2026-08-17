window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["mp06"] = Object.assign({
  meta: { title: "第六章 数理统计与参数估计", subtitle: "概率论 · 考研数学一" },
  sections: [
    { id:"sec-main", num:"6.1", title:"核心知识点", kicker:"重点", lead: "统计量、三大抽样分布、矩估计与最大似然估计是数理统计的核心。",
      body: `
<h3 class="sub">一、统计量</h3>
<p>样本X₁,...,Xₙ的不含未知参数的函数称为统计量。</p>
<ul class="fancy">
  <li><strong>样本均值</strong>：X̄ = (1/n)ΣXi</li>
  <li><strong>样本方差</strong>：S² = (1/(n-1))Σ(Xi-X̄)² （注意分母是n-1不是n）</li>
  <li>E(X̄) = μ，D(X̄) = σ²/n，E(S²) = σ²</li>
</ul>
<div class="callout warn">
  <span class="callout-title">样本方差分母是n-1</span>
  <p>样本方差S²的分母是n-1而非n，这样E(S²)=σ²（无偏估计）。如果分母是n则有偏。</p>
</div>
<h3 class="sub">二、三大抽样分布</h3>
<table class="cmp">
  <tr><th>分布</th><th>定义</th><th>性质</th></tr>
  <tr><td>χ²分布</td><td>Z₁²+...+Zₙ², Zi~N(0,1)</td><td>E=n, D=2n, 可加性χ²(m)+χ²(n)=χ²(m+n)</td></tr>
  <tr><td>t分布</td><td>T=Z/√(V/n), Z~N(0,1), V~χ²(n)</td><td>对称, n→∞时→N(0,1)</td></tr>
  <tr><td>F分布</td><td>F=(U/m)/(V/n), U~χ²(m), V~χ²(n)</td><td>1/F~F(n,m)</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">正态总体的抽样分布（必记）</span>
  <p>设X~N(μ,σ²)，样本均值X̄和样本方差S²：<br/>
  ① (n-1)S²/σ² ~ χ²(n-1)<br/>
  ② X̄与S²独立<br/>
  ③ √n(X̄-μ)/S ~ t(n-1)</p>
</div>
<h3 class="sub">三、矩估计法</h3>
<p>用样本矩近似总体矩：令样本k阶矩=总体k阶矩，解出参数估计。</p>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">X~U(0,θ)，求θ的矩估计。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">E(X)=θ/2（均匀分布期望）。令X̄=θ/2，得θ̂=2X̄。</div></div>
  <div class="answer">θ的矩估计为2X̄。</div>
</div>
<h3 class="sub">四、最大似然估计</h3>
<p>构造似然函数L(θ)=∏f(xi;θ)，取对数lnL，对θ求导令其为0，解出θ̂。</p>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">X~Exp(λ)，求λ的最大似然估计。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">L(λ)=∏λe^(-λxi)=λⁿe^(-λΣxi)<br/>lnL = nlnλ - λΣxi<br/>d(lnL)/dλ = n/λ - Σxi = 0<br/>λ̂ = n/Σxi = 1/X̄</div></div>
  <div class="answer">λ的最大似然估计为1/X̄。</div>
</div>
<h3 class="sub">五、估计量的评判标准</h3>
<ul class="fancy">
  <li><strong>无偏性</strong>：E(θ̂)=θ。样本均值X̄是μ的无偏估计，样本方差S²是σ²的无偏估计。</li>
  <li><strong>有效性</strong>：方差小的估计量更有效。在无偏估计中方差最小者最优。</li>
  <li><strong>一致性(相合性)</strong>：n→∞时θ̂依概率收敛于θ。</li>
</ul>
      `},
  ],
  hotspots: [
    { title:"矩估计法", desc:"样本矩=总体矩,解出参数", lvl:"h" },
    { title:"最大似然估计", desc:"构造L(θ),lnL求导=0", lvl:"h" },
    { title:"三大抽样分布", desc:"χ²/t/F分布定义与性质", lvl:"h" },
    { title:"正态总体抽样分布", desc:"(n-1)S²/σ²~χ²,√n(X̄-μ)/S~t", lvl:"h" },
    { title:"无偏性", desc:"E(θ̂)=θ,样本方差分母n-1", lvl:"m" },
    { title:"样本均值方差", desc:"E(X̄)=μ,D(X̄)=σ²/n", lvl:"m" },
    { title:"有效性", desc:"无偏估计中方差最小者", lvl:"l" },
    { title:"一致性", desc:"n→∞时依概率收敛", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  {
    type:"choice",
    sec:"sec-main",
    q:"设总体 X ~ N(μ, σ²)，X₁, X₂, …, Xₙ 为样本，样本方差定义为 S² = (1/(n-1))·Σ(Xᵢ-X̄)²。其分母取 n-1 而非 n 的主要原因是：",
    options:[
      "使 S² 成为 σ² 的无偏估计",
      "使 S² 成为 σ² 的矩估计",
      "使 S² 的方差达到最小",
      "使 S² 直接服从 χ² 分布"
    ],
    answer:0,
    explain:"样本方差分母取 n-1 的核心目的是保证 E[S²] = σ²，即 S² 是 σ² 的无偏估计。若分母取 n，所得样本二阶中心矩 B₂ = (1/n)·Σ(Xᵢ-X̄)² = ((n-1)/n)·S²，其期望 E[B₂] = ((n-1)/n)·σ² ≠ σ²，为有偏估计。按矩估计定义，σ² 的矩估计正是分母为 n 的 B₂，故 B 项错误；C、D 均非取 n-1 的真正原因。故选 A。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设 X₁, X₂, …, Xₙ 是来自标准正态总体 N(0,1) 的简单随机样本。下列统计量中服从 χ²(n) 分布的是：",
    options:[
      "ΣXᵢ",
      "ΣXᵢ²",
      "(ΣXᵢ)²",
      "X̄²"
    ],
    answer:1,
    explain:"χ² 分布的定义为：若 Z₁, …, Zₙ 相互独立且均服从 N(0,1)，则 ΣZᵢ² ~ χ²(n)。此处 Xᵢ 独立同分布于 N(0,1)，故 ΣXᵢ² ~ χ²(n)，B 正确。ΣXᵢ ~ N(0,n) 为正态分布，A 错；(ΣXᵢ)² 中 ΣXᵢ ~ N(0,n)，故 (ΣXᵢ)²/n ~ χ²(1)，即 (ΣXᵢ)² 是 χ²(1) 的 n 倍，并非 χ²(n)，C 错；X̄ ~ N(0,1/n)，n·X̄² ~ χ²(1)，X̄² 亦非 χ²(n)，D 错。故选 B。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设 X ~ N(0,1)，Y ~ χ²(n)，且 X 与 Y 相互独立。下列统计量中服从 t(n) 分布的是：",
    options:[
      "X / √(Y/n)",
      "X / √Y",
      "X·Y / n",
      "√n·X / Y"
    ],
    answer:0,
    explain:"t 分布的定义为：若 X ~ N(0,1)，Y ~ χ²(n) 且相互独立，则 T = X / √(Y/n) ~ t(n)，故 A 正确。B 项 X/√Y = (1/√n)·[X/√(Y/n)] = T/√n，并非 t 分布；C 项是正态变量与 χ² 变量的乘积，不服从 t 分布；D 项分母为 Y（非 √Y）且与 t 分布结构不符。故选 A。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设 U ~ χ²(m)，V ~ χ²(n)，U 与 V 相互独立，记 F = (U/m)/(V/n)。关于 F 分布，下列说法正确的是：",
    options:[
      "F 取正值且其密度曲线关于直线 x=1 对称",
      "若 F ~ F(m,n)，则 1/F ~ F(n,m)",
      "F(m,n) 与 F(n,m) 是完全相同的分布",
      "当 m = n 时 F 分布退化为 t 分布"
    ],
    answer:1,
    explain:"由定义 F = (U/m)/(V/n) ~ F(m,n)，则 1/F = (V/n)/(U/m) ~ F(n,m)，故 B 正确。F 分布取值于 (0,+∞) 但右偏，不关于 x=1 对称，A 错；一般情况下 F(m,n) 与 F(n,m) 并不相同（仅当二者互为倒数时联系），C 错；m=n 时仍为 F 分布，并不退化为 t 分布，D 错。故选 B。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设总体 X ~ N(μ, σ²)，X₁, …, Xₙ 为样本，X̄ 为样本均值，S² = (1/(n-1))·Σ(Xᵢ-X̄)² 为样本方差。下列结论正确的是：",
    options:[
      "(n-1)S²/σ² ~ χ²(n)",
      "(n-1)S²/σ² ~ χ²(n-1)",
      "X̄ 与 S² 相互不独立",
      "√n·(X̄-μ)/S ~ t(n)"
    ],
    answer:1,
    explain:"正态总体抽样分布基本定理：对正态总体，(n-1)S²/σ² ~ χ²(n-1)，且 X̄ 与 S² 相互独立，故 B 正确、A（自由度错为 n）错误、C 错误。又 X̄ ~ N(μ, σ²/n)，故 √n·(X̄-μ)/S = [√n·(X̄-μ)/σ] / √[S²/σ²]，其中分子 ~ N(0,1)，(n-1)S²/σ² ~ χ²(n-1) 且相互独立，因此 √n·(X̄-μ)/S ~ t(n-1) 而非 t(n)，D 错误。故选 B。"
  },
  {
    type:"choice",
    sec:"sec-main",
    q:"设总体 X 服从参数为 λ 的泊松分布 P(λ)，X₁, …, Xₙ 为样本。则 λ 的矩估计与最大似然估计分别为：",
    options:[
      "矩估计为 X̄，最大似然估计为 X̄",
      "矩估计为 X̄，最大似然估计为 S²",
      "矩估计为 S²，最大似然估计为 X̄",
      "矩估计与最大似然估计均为 S²"
    ],
    answer:0,
    explain:"泊松分布 E[X] = λ，由矩估计法用样本均值替代总体均值得 λ̂_矩 = X̄。似然函数 L(λ) = ∏(λ^{xᵢ}e^{-λ}/xᵢ!)，对数似然 ln L = (Σxᵢ)·lnλ - nλ - Σln(xᵢ!)，对 λ 求导令其为 0：(Σxᵢ)/λ - n = 0，解得 λ̂ = (Σxᵢ)/n = X̄。故矩估计与最大似然估计均为 X̄，选 A。"
  },
  {
    type:"tf",
    sec:"sec-main",
    q:"设总体 X 的均值为 μ、方差为 σ²，X̄ 为样本均值，B₂ = (1/n)·Σ(Xᵢ-X̄)² 为样本二阶中心矩。则 X̄ 是 μ 的无偏估计，而 B₂ 不是 σ² 的无偏估计。",
    options:["正确","错误"],
    answer:0,
    explain:"E[X̄] = E[(1/n)ΣXᵢ] = (1/n)·nμ = μ，故 X̄ 是 μ 的无偏估计，前半句正确。又 S² = (1/(n-1))Σ(Xᵢ-X̄)² 满足 E[S²] = σ²，而 B₂ = ((n-1)/n)·S²，故 E[B₂] = ((n-1)/n)·σ² ≠ σ²，即 B₂ 是 σ² 的有偏估计（偏小），后半句亦正确。故该判断题结论为正确。"
  },
  {
    type:"tf",
    sec:"sec-main",
    q:"若随机变量 X ~ t(n)，则 X² ~ F(1,n)。",
    options:["正确","错误"],
    answer:0,
    explain:"由 t 分布定义，X = Z/√(V/n)，其中 Z ~ N(0,1)，V ~ χ²(n) 且相互独立。于是 X² = Z²/(V/n)。因 Z ~ N(0,1)，故 Z² ~ χ²(1)，且 Z² 与 V 仍相互独立。按 F 分布定义，X² = (Z²/1)/(V/n) ~ F(1,n)。故该判断题结论为正确。"
  }
] }.questions });
