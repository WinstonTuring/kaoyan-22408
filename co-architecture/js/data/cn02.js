window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["cn02"] = Object.assign({
  meta: { title: "第二章 物理层", subtitle: "计算机网络 · 408 考研精讲" },
  sections: [
    { id:"sec-function", num:"2.1", title:"物理层功能与数据通信基础", kicker:"基础",
      lead:"物理层负责在物理介质上传输比特流，是网络的最底层；数据通信基础术语是后续计算的前提。",
      body: `
<h3 class="sub">一、物理层的功能</h3>
<p><strong>物理层</strong>负责在物理介质上传输原始比特流。它关心的是：<strong>用什么信号表示0和1、信号传输多远、物理接口规范</strong>。物理层不关心数据的内容和含义。</p>
<h3 class="sub">二、数据通信基础</h3>
<table class="cmp">
  <tr><th>术语</th><th>含义</th></tr>
  <tr><td>数据</td><td>传递信息的实体，分模拟数据(连续)和数字数据(离散)</td></tr>
  <tr><td>信号</td><td>数据的物理表示，分模拟信号(连续)和数字信号(离散)</td></tr>
  <tr><td>码元</td><td>一个固定时隙的信号，代表一个或多个比特</td></tr>
  <tr><td>波特率</td><td>每秒传输的码元数(Baud)</td></tr>
  <tr><td>比特率</td><td>每秒传输的比特数(bit/s)</td></tr>
</table>
<div class="callout key">
  <span class="callout-title">比特率与波特率的关系（必考）</span>
  <p><strong>比特率 = 波特率 × log₂N</strong>，N为每个码元能表示的离散状态数。<br/>
  如4相位PSK，N=4，比特率=波特率×2。16QAM，N=16，比特率=波特率×4。</p>
</div>
`},
    { id:"sec-nyquist-shannon", num:"2.2", title:"奈氏准则与香农定理", kicker:"重点计算",
      lead:"奈氏准则给出无噪声信道极限码元速率，香农定理给出有噪声信道极限数据率，是物理层最重要的计算考点。",
      body: `
<h3 class="sub">三、奈氏准则与香农定理（重点计算）</h3>
<h4 class="sub">1. 奈氏准则（无噪声信道）</h4>
<p><strong>理想低通信道最高码元传输速率 = 2W (Baud)</strong>，W为信道带宽(Hz)。<br/>
<strong>最大数据率 = 2W × log₂N (bit/s)</strong></p>
<h4 class="sub">2. 香农定理（有噪声信道）</h4>
<p><strong>信道极限数据率 = W × log₂(1 + S/N) (bit/s)</strong>，S/N为信噪比。<br/>
信噪比(dB) = 10 × log₁₀(S/N)</p>
<div class="solution">
  <div class="step"><div class="step-num">例题</div><div class="step-body">信道带宽4000Hz，信噪比30dB。求香农极限数据率。</div></div>
  <div class="step"><div class="step-num">解</div><div class="step-body">30dB → S/N=10^(30/10)=1000。C=4000×log₂(1+1000)=4000×log₂(1001)≈4000×9.97≈<strong>39.86kbps</strong>。</div></div>
  <div class="answer">香农极限约39.86kbps。</div>
</div>
<div class="callout warn">
  <span class="callout-title">奈氏 vs 香农</span>
  <p>奈氏准则：无噪声，限制码元速率。香农定理：有噪声，限制数据率。实际系统受两者共同约束，取较小者。</p>
</div>
`},
    { id:"sec-coding", num:"2.3", title:"编码与调制", kicker:"重要",
      lead:"编码将数字数据转为数字信号，调制将数字数据转为模拟信号，二者是物理层信号转换的核心。",
      body: `
<h3 class="sub">四、编码与调制</h3>
<p><strong>编码</strong>（数字数据→数字信号）：不归零NRZ、曼彻斯特编码（每比特中间跳变，自带时钟）、差分曼彻斯特编码。</p>
<p><strong>调制</strong>（数字数据→模拟信号）：ASK幅移键控、FSK频移键控、PSK相移键控、QAM正交振幅调制。</p>
`},
    { id:"sec-multiplex", num:"2.4", title:"信道复用技术", kicker:"重要",
      lead:"FDM/TDM/WDM/CDMA 四种复用技术让多用户共享信道，是物理层共享介质的关键。",
      body: `
<h3 class="sub">五、信道复用技术</h3>
<ul class="fancy">
  <li><strong>频分复用FDM</strong>：不同用户用不同频段。</li>
  <li><strong>时分复用TDM</strong>：不同用户用不同时隙。</li>
  <li><strong>波分复用WDM</strong>：光纤中不同波长（光的频分复用）。</li>
  <li><strong>码分复用CDMA</strong>：不同用户用不同码片，可同时同频传输。</li>
</ul>
`},
    { id:"sec-media", num:"2.5", title:"物理传输介质", kicker:"介质",
      lead:"有线介质(双绞线/同轴电缆/光纤)和无线介质的特性与适用场景。",
      body: `
<h3 class="sub">一、有线介质</h3>
<ul class="fancy">
  <li><strong>双绞线</strong>：两根绝缘铜线绞合，抗干扰。分非屏蔽UTP和屏蔽STP。最常用(网线)。</li>
  <li><strong>同轴电缆</strong>：内导体+外屏蔽层，抗干扰好于双绞线。</li>
  <li><strong>光纤</strong>：用光的全反射传输，带宽极大、抗干扰极强、重量轻。分单模(一根光线,长距离)和多模(多根光线,短距离)。</li>
</ul>
<h3 class="sub">二、无线介质</h3>
<p>无线电波、微波、红外线等。无需物理线缆但易受干扰。</p>
`},
  ],
  hotspots: [
    { title:"奈氏准则与香农定理", desc:"信道极限数据率计算", lvl:"h" },
    { title:"比特率与波特率关系", desc:"比特率=波特率×log₂N", lvl:"h" },
    { title:"编码方式", desc:"曼彻斯特/差分曼彻斯特编码特点", lvl:"m" },
    { title:"信道复用", desc:"FDM/TDM/WDM/CDMA", lvl:"m" },
    { title:"物理层功能", desc:"传输比特流，接口规范", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-nyquist-shannon", q:"信道带宽3000Hz，信噪比20dB，香农极限数据率为？", options:["约20kbps","约30kbps","约10kbps","约40kbps"], answer:0, explain:"20dB→S/N=10^(20/10)=100。C=W×log₂(1+S/N)=3000×log₂(101)≈3000×6.66≈19975bps≈20kbps。" },
  { type:"choice", sec:"sec-nyquist-shannon", q:"某信道带宽4kHz，采用8相位PSK调制，奈氏最大数据率为？", options:["8kbps","12kbps","24kbps","48kbps"], answer:2, explain:"8相位PSK，N=8，log₂8=3。最大数据率=2W×log₂N=2×4000×3=24000bps=24kbps。" },
  { type:"tf", sec:"sec-coding", q:"曼彻斯特编码每个比特中间都有跳变，自带时钟同步。", answer:0, explain:"正确。曼彻斯特编码每比特中间跳变，既表示数据又提供时钟同步，但带宽利用率低(每比特需2个信号电平)。" },
  { type:"choice", sec:"sec-multiplex", q:"CDMA中不同用户区分的方式是？", options:["不同频率","不同时隙","不同码片","不同波长"], answer:2, explain:"CDMA(码分复用)用不同的码片序列区分用户，各用户可同时同频传输。不同频率是FDM，不同时隙是TDM，不同波长是WDM。" },
  { type:"tf", sec:"sec-nyquist-shannon", q:"奈氏准则给出了有噪声信道的极限数据率。", answer:1, explain:"错误。奈氏准则针对的是理想无噪声信道，限制码元传输速率(2W Baud)；给出有噪声信道极限数据率的是香农定理。" },
  { type:"choice", sec:"sec-nyquist-shannon", q:"某信道带宽4kHz，采用16QAM调制，码元速率达到奈氏极限时最大数据率为？", options:["16kbps","32kbps","64kbps","8kbps"], answer:1, explain:"16QAM，N=16，log₂16=4。最大数据率=2W×log₂N=2×4000×4=32000bps=32kbps。" },
  { type:"choice", sec:"sec-function", q:"若波特率为1200 Baud，每个码元携带4 bit，则比特率为？", options:["1200 bps","2400 bps","4800 bps","9600 bps"], answer:2, explain:"比特率=波特率×log₂N。每个码元携带4 bit即N=16(log₂16=4)，比特率=1200×4=4800bps。" },
  { type:"choice", sec:"sec-nyquist-shannon", q:"信噪比30dB对应的S/N值为？", options:["30","100","300","1000"], answer:3, explain:"信噪比(dB)=10×log₁₀(S/N)，故S/N=10^(30/10)=10³=1000。" },
  { type:"tf", sec:"sec-nyquist-shannon", q:"实际通信系统的最大数据率应取奈氏准则和香农定理计算结果中的较小者。", answer:0, explain:"正确。奈氏准则限制码元速率(无噪声)，香农定理限制数据率(有噪声)，实际系统受两者共同约束，取较小者。" },
  { type:"choice", sec:"sec-coding", q:"关于差分曼彻斯特编码，下列说法正确的是？", options:["每比特中间无跳变，无法自同步","比特值由比特开始处是否跳变决定，中间跳变用于同步","不需要时钟同步信息","带宽利用率高于NRZ编码"], answer:1, explain:"差分曼彻斯特编码每比特中间都有跳变(用于时钟同步)，比特的值由比特开始处是否有跳变决定：有跳变表示0，无跳变表示1。其带宽利用率与曼彻斯特编码相同，均低于NRZ。" },
  { type:"choice", sec:"sec-media", q:"关于单模光纤和多模光纤，下列说法正确的是？", options:["单模光纤传输距离更远，多模光纤用于短距离","单模光纤用于短距离，多模光纤用于长距离","两者传输距离和用途完全相同","多模光纤带宽远大于单模光纤"], answer:0, explain:"单模光纤只传输一种模式(一根光线)，色散小，适合长距离高速传输；多模光纤传输多种模式(多根光线)，色散较大，用于短距离。单模光纤带宽通常大于多模光纤。" },
  { type:"choice", sec:"sec-media", q:"双绞线把两根绝缘铜线绞合的主要目的是？", options:["增加机械强度","提高数据传输速率","减少电磁干扰","降低线缆成本"], answer:2, explain:"两根铜线绞合可使两线接收到的外部电磁干扰大致抵消，从而减少串扰和电磁干扰。绞合密度越高抗干扰能力越强，但并非直接提高速率或强度。" },
  { type:"tf", sec:"sec-media", q:"同轴电缆的抗干扰能力强于双绞线。", answer:0, explain:"正确。同轴电缆由内导体和外屏蔽层组成，外屏蔽层能有效屏蔽外界电磁干扰，抗干扰能力优于双绞线，常用于有线电视和早期局域网。" },
  { type:"choice", sec:"sec-multiplex", q:"波分复用WDM本质上相当于光纤中的？", options:["时分复用TDM","频分复用FDM","码分复用CDMA","空分复用SDM"], answer:1, explain:"WDM利用光纤中不同波长(即不同频率的光)同时传输多路信号，本质上是光的频分复用FDM。TDM分时隙，CDMA分码片，与WDM不同。" },
] }.questions });
