const CHAPTER_DATA = {
  meta: { title: "第二章 物理层", subtitle: "计算机网络 · 408 考研精讲" },
  sections: [
    { id:"sec-basic", num:"2.1", title:"物理层基本概念", kicker:"基础", lead:"物理层负责在物理介质上传输比特流，是网络的最底层。",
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
<h3 class="sub">四、编码与调制</h3>
<p><strong>编码</strong>（数字数据→数字信号）：不归零NRZ、曼彻斯特编码（每比特中间跳变，自带时钟）、差分曼彻斯特编码。</p>
<p><strong>调制</strong>（数字数据→模拟信号）：ASK幅移键控、FSK频移键控、PSK相移键控、QAM正交振幅调制。</p>
<h3 class="sub">五、信道复用技术</h3>
<ul class="fancy">
  <li><strong>频分复用FDM</strong>：不同用户用不同频段。</li>
  <li><strong>时分复用TDM</strong>：不同用户用不同时隙。</li>
  <li><strong>波分复用WDM</strong>：光纤中不同波长（光的频分复用）。</li>
  <li><strong>码分复用CDMA</strong>：不同用户用不同码片，可同时同频传输。</li>
</ul>
      `},
    { id:"sec-media", num:"2.2", title:"物理传输介质", kicker:"介质", lead:"有线介质(双绞线/光纤)和无线介质的特性。",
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
};
