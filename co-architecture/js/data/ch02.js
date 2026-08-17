window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ch02"] = Object.assign({
  meta: { title: "第二章 数据的表示和运算", subtitle: "计算机组成原理 · 408 考研精讲" },

  sections: [
    /* ============== 2.1 数制与编码 ============== */
    {
      id: "sec-numcode",
      num: "2.1",
      title: "数制与编码",
      kicker: "基础奠基",
      lead: "计算机只认识0和1，但人类习惯十进制。数制转换是人和机器对话的翻译过程；编码则是把数字、字符、校验信息变成二进制的方法。本节把每个转换步骤拆开讲透。",
      body: `
<h3 class="sub">一、进位计数制：为什么计算机用二进制</h3>
<p>日常生活中我们用<strong>十进制</strong>，逢十进一。计算机内部用<strong>二进制</strong>，逢二进一——因为电子元件只有两个稳定状态（高电平/低电平、通/断），用0和1表示最可靠，抗干扰能力强，实现电路最简单。</p>
<p>任意进位计数制中，每个数位都有一个<strong>位权</strong>（该位在数中的权重）。例如十进制 235 = 2×10² + 3×10¹ + 5×10⁰，位权是10的幂。二进制 1011 = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 11（十进制）。</p>

<div class="callout key">
  <span class="callout-title">核心公式</span>
  <p>一个 r 进制数 K = Kₙ₋₁Kₙ₋₂…K₁K₀·K₋₁K₋₂…（Kᵢ 是各位数字），其十进制值为：</p>
  <p style="text-align:center;font-size:16px;color:var(--c-primary-ink);font-weight:700;margin:8px 0;">K = Σ Kᵢ × rⁱ</p>
  <p>i 是位序号，小数点左边的位从0开始，右边的位从−1开始。这就是<strong>按权展开法</strong>，是任何进制转十进制的万能公式。</p>
</div>

<h3 class="sub">二、十进制 → 二进制（整数部分：除2取余法）</h3>
<p><strong>原理</strong>：整数每次除以2，余数就是最低位；商继续除以2，余数是次低位……直到商为0。余数<strong>从下往上</strong>排列（先除出的余数是低位）。</p>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">把十进制 29 转换为二进制。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">29 ÷ 2 = 14 余 <strong>1</strong>（最低位）<br/>14 ÷ 2 = 7 余 <strong>0</strong><br/>7 ÷ 2 = 3 余 <strong>1</strong><br/>3 ÷ 2 = 1 余 <strong>1</strong><br/>1 ÷ 2 = 0 余 <strong>1</strong>（最高位）</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">从下往上读余数：<strong>11101</strong>。验证：1×16+1×8+1×4+0×2+1×1 = 29 ✓</div></div>
  <div class="answer">29（十进制）= 11101（二进制）</div>
</div>

<h3 class="sub">三、十进制 → 二进制（小数部分：乘2取整法）</h3>
<p><strong>原理</strong>：小数每次乘2，乘积的<strong>整数部分</strong>就是这一位的二进制数字；取走整数部分后继续乘2……直到小数部分为0或达到精度要求。<strong>从上往下</strong>读（先乘出的整数部分是最高位）。</p>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">把十进制 0.625 转换为二进制。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">0.625 × 2 = 1.25 → 取整数 <strong>1</strong>（最高位），剩 0.25<br/>0.25 × 2 = 0.5 → 取整数 <strong>0</strong>，剩 0.5<br/>0.5 × 2 = 1.0 → 取整数 <strong>1</strong>，小数部分为0，结束</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">从上往下读：<strong>0.101</strong>。验证：1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 0.5 + 0.125 = 0.625 ✓</div></div>
  <div class="answer">0.625（十进制）= 0.101（二进制）</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错陷阱</span>
  <p>① 整数转换余数<strong>从下往上读</strong>，小数转换整数位<strong>从上往下读</strong>，方向相反，常考常错。<br/>② 很多十进制小数（如0.1）<strong>无法精确转换为有限位二进制小数</strong>（会无限循环），只能取近似值——这是后面浮点数精度问题的根源。</p>
</div>

<h3 class="sub">四、八进制与十六进制</h3>
<p>8 = 2³，16 = 2⁴，所以<strong>一位八进制数对应3位二进制数，一位十六进制数对应4位二进制数</strong>。这让二↔八↔十六转换变成简单的"分组替换"，不需要经过十进制。</p>

<div class="callout warn">
  <span class="callout-title">分组方向是高频易错点</span>
  <p>二进制 <code class="inline">1011110</code>（7位）转八进制：<strong>从右往左</strong>每3位一组：<code class="inline">1 | 011 | 110</code>，最左边不足3位前面补0成 <code class="inline">001 | 011 | 110</code> → 对应 <strong>1 3 6</strong>，即 (136)₈。<br/>转十六进制：从右往左每4位一组：<code class="inline">101 | 1110</code>，补0成 <code class="inline">0101 | 1110</code> → <strong>5E</strong>（十六进制，E=14）。<br/><strong>整数部分从右往左分组，小数部分从左往右分组</strong>，方向不要弄反。十六进制数字：A=10, B=11, C=12, D=13, E=14, F=15。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 560 120" width="560" height="120" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">常用进制间的关系（n位二进制可表示的范围）</text>
    <g font-size="12">
      <rect x="60" y="40" width="130" height="50" rx="6" fill="#fbe6e6" stroke="#d04444"/><text x="125" y="62" text-anchor="middle" fill="#d04444" font-weight="700">二进制 n位</text><text x="125" y="80" text-anchor="middle" font-size="10" fill="#5a6478">0 ~ 2ⁿ−1</text>
      <rect x="215" y="40" width="130" height="50" rx="6" fill="#fdeee2" stroke="#e8783a"/><text x="280" y="62" text-anchor="middle" fill="#cf6428" font-weight="700">八进制 ⌈n/3⌉位</text><text x="280" y="80" text-anchor="middle" font-size="10" fill="#5a6478">3位二进制=1位八进制</text>
      <rect x="370" y="40" width="130" height="50" rx="6" fill="#e3f6ec" stroke="#1f9d63"/><text x="435" y="62" text-anchor="middle" fill="#1f9d63" font-weight="700">十六进制 ⌈n/4⌉位</text><text x="435" y="80" text-anchor="middle" font-size="10" fill="#5a6478">4位二进制=1位十六进制</text>
    </g>
    <text x="280" y="110" text-anchor="middle" font-size="10" fill="#8b93a7">例：1字节=8位二进制 = 2位十六进制（如 0x3F = 0011 1111）</text>
  </svg>
  <div class="figure-caption">图 2.1.1　进制对应关系</div>
</div>

<h3 class="sub">五、BCD码：二进制和十进制的桥梁</h3>
<p>计算机内部是二进制，但用户希望直接输入输出十进制。于是有了<strong>BCD码（二-十进制编码）</strong>：用若干位二进制编码表示一位十进制数字，常见的是<strong>8421 BCD码</strong>。</p>
<table class="cmp">
  <tr><th>十进制</th><th>8421 BCD</th><th>十进制</th><th>8421 BCD</th></tr>
  <tr><td>0</td><td>0000</td><td>5</td><td>0101</td></tr>
  <tr><td>1</td><td>0001</td><td>6</td><td>0110</td></tr>
  <tr><td>2</td><td>0010</td><td>7</td><td>0111</td></tr>
  <tr><td>3</td><td>0011</td><td>8</td><td>1000</td></tr>
  <tr><td>4</td><td>0100</td><td>9</td><td>1001</td></tr>
</table>
<p>8421中8、4、2、1就是4个位的权值。每个十进制数字用4位BCD表示，如 <code class="inline">(135)₁₀ = 0001 0011 0101 (BCD)</code>。</p>
<div class="callout key">
  <span class="callout-title">BCD码运算的修正（考点）</span>
  <p>BCD码<strong>不是二进制数</strong>，直接用二进制加法会出错。例如 5+4：0101+0100=1001=9，正确；但 8+5：1000+0101=1101=13，而BCD中1101是非法的（1010~1111是非法码），所以<strong>结果≥10或产生进位时要加6修正</strong>：1101+0110=10011 → 得1和0011，即13 ✓。<br/><strong>规则：两个BCD数相加，若某组结果>9或产生进位，则该组加0110(6)修正。</strong></p>
</div>

<h3 class="sub">六、字符编码：ASCII码与汉字编码</h3>
<p><strong>ASCII码</strong>用7位二进制（扩展后8位）表示128个字符：包括33个<strong>控制字符</strong>（如 NUL=0、LF=10、CR=13、DEL=127）和95个<strong>可打印字符</strong>（数字0~9对应48~57，大写A~Z对应65~90，小写a~z对应97~122）。</p>
<div class="callout key">
  <span class="callout-title">必记ASCII值</span>
  <p><code class="inline">'0'=48(0x30)</code>、<code class="inline">'A'=65(0x41)</code>、<code class="inline">'a'=97(0x61)</code>。大小写字母相差32。<strong>数字字符的ASCII值 = 数字本身 + 48</strong>，如 '7' = 55。</p>
</div>
<p><strong>汉字编码</strong>比ASCII复杂（汉字数量多），分三个层次：</p>
<ul class="fancy">
  <li><strong>输入码</strong>：用户输入的编码，如拼音码、五笔字型码——方便人输入。</li>
  <li><strong>机内码</strong>：汉字在计算机内存中存储的编码，用2字节表示（GB2312等），最高位为1以区别于ASCII。</li>
  <li><strong>字形码（字模）</strong>：汉字的点阵图形，用于显示/打印，如16×16点阵需要 16×16/8 = 32 字节。</li>
</ul>

<h3 class="sub">七、校验码：让数据在传输中"自报错误"</h3>
<p>数据在传输或存储中可能出错（某位0变1）。<strong>校验码</strong>在原始数据后附加冗余位，让接收方能发现（检错）甚至纠正（纠错）错误。距离概念是基础：</p>
<div class="callout key">
  <span class="callout-title">海明距离（码距）</span>
  <p>两个等长码字<strong>对应位不同的个数</strong>称为它们之间的海明距离。一组码字的<strong>最小海明距离</strong>（任意两个合法码字之间距离的最小值）决定了检错纠错能力：<br/>• 要检测 d 位错误，需最小码距 ≥ <strong>d+1</strong><br/>• 要纠正 t 位错误，需最小码距 ≥ <strong>2t+1</strong><br/>比如奇偶校验，合法码字之间最小距离为2，所以只能检1位错（2≥1+1），不能纠错。</p>
</div>

<h4 class="sub">1. 奇偶校验码：最简单的检错码</h4>
<p>在数据后附加1位<strong>校验位</strong>，使整个码字中1的个数为<strong>奇数（奇校验）</strong>或<strong>偶数（偶校验）</strong>。接收方统计1的个数判断是否出错。</p>
<ul class="fancy">
  <li><strong>优点</strong>：实现极其简单，只需要异或电路。</li>
  <li><strong>缺点</strong>：只能检<strong>奇数个</strong>错误；若发生2位（偶数个）错误，1的个数奇偶性不变，<strong>检测不出来</strong>；且无法知道哪一位错了，<strong>不能纠错</strong>。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">为什么奇偶校验只能检错不能纠错？</span>
  <p>因为"哪个位错了"有 n 种可能，而校验位只提供1位信息（0/1），信息量不够。要能定位错误位置，需要<strong>提供 log₂(n+1) 位以上</strong>的校验信息——这正是海明码的设计思路：用多个校验位形成"分组报告"，每组报告这一组内是否有错，综合各组的报告就能<strong>定位</strong>出错位置。</p>
</div>

<h4 class="sub">2. 海明码（汉明码）：能纠错的校验码（重点）</h4>
<p>海明码的思想：给数据位分组，每组配1位校验位，组与组之间<strong>交错重叠</strong>，使得每个数据位恰好属于若干组。出错时，某些组报告"出错"，某些组报告"正常"，综合各组报告就能<strong>唯一确定出错的是哪一位</strong>。</p>

<div class="figure">
  <svg viewBox="0 0 620 190" width="620" height="190" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">海明码分组校验思想（4个数据位 + 3个校验位）</text>
    <g font-size="12">
      <circle cx="100" cy="95" r="52" fill="#fbe6e6" stroke="#d04444" opacity="0.45"/>
      <circle cx="200" cy="95" r="52" fill="#fdeee2" stroke="#e8783a" opacity="0.45"/>
      <circle cx="150" cy="50" r="52" fill="#e3f6ec" stroke="#1f9d63" opacity="0.45"/>
    </g>
    <g font-size="12" text-anchor="middle">
      <text x="100" y="100" fill="#d04444" font-weight="700">P2组</text>
      <text x="200" y="100" fill="#cf6428" font-weight="700">P1组</text>
      <text x="150" y="52" fill="#1f9d63" font-weight="700">P0组</text>
    </g>
    <text x="340" y="70" font-size="11" fill="#1f2430">每个数据位被"若干组"监督，</text>
    <text x="340" y="92" font-size="11" fill="#1f2430">出错时"哪些组报警"的组合</text>
    <text x="340" y="114" font-size="11" fill="#1f2430">唯一对应出错位的编号！</text>
    <text x="340" y="140" font-size="10" fill="#8b93a7">例：P0P1组报警而P2不报警 →</text>
    <text x="340" y="156" font-size="10" fill="#8b93a7">S=011=3 → 第3位出错</text>
  </svg>
  <div class="figure-caption">图 2.1.2　海明码分组校验的思想（集合交叉示意）</div>
</div>

<p><strong>校验位位数 r 的确定</strong>：设数据位 k 位，校验位 r 位，总码长 n = k + r。校验位能报告 2ʳ 种情况（每种校验位的取值组合对应"哪些组出错"），这些情况要能区分：</p>
<ul class="fancy">
  <li>1 种情况：无错误</li>
  <li>n 种情况：第1位、第2位、…、第 n 位分别出错（n个位置）</li>
</ul>
<p>所以需要 <strong>2ʳ ≥ n + 1 = k + r + 1</strong>。这就是著名的海明码不等式。</p>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">信息位 k=4，需要几个校验位？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">试 r=2：2²=4，k+r+1=4+2+1=7，4&lt;7 不够。<br/>试 r=3：2³=8，k+r+1=4+3+1=8，8≥8 刚好够。</div></div>
  <div class="answer">k=4 需要 r=3 个校验位，总码长 n=7 位。</div>
</div>

<p><strong>校验位的摆放位置</strong>：校验位 Pᵢ 放在<strong>2ⁱ 位置</strong>（第1、2、4、8…位，从1开始编号），其余位置放数据位。<strong>校验位 Pᵢ 负责监督"编号的二进制表示中第 i 位为1"的所有位</strong>（包括自己）。例如 P₀ 在位置1（二进制001），监督位置1、3、5、7…（编号二进制最低位为1的位）。</p>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">信息位 1011（D3D2D1D0 = 1 0 1 1），采用偶校验，求海明码。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">k=4 → r=3，码长7。位置：P1放位1，P2放位2，P3放位4；D0~D3放位3、5、6、7。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">布局（位7到位1）：D3 D2 D1 P3 D0 P2 P1 = 1 0 1 ? 1 ? ?</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">计算各校验位（偶校验：组内1的个数为偶数）：<br/>P1(位1) 监督位1,3,5,7 → 位3=1,位5=1,位7=1，1的个数3（奇）→ P1=1 使总数4（偶）<br/>P2(位2) 监督位2,3,6,7 → 位3=1,位6=1,位7=1，个数3 → P2=1<br/>P3(位4) 监督位4,5,6,7 → 位5=1,位6=1,位7=1，个数3 → P3=1</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">海明码：位7~位1 = 1 0 1 <strong>1</strong> 1 <strong>1</strong> <strong>1</strong>，即 <strong>1011111</strong>。</div></div>
  <div class="answer">1011 的偶校验海明码为 1011111。</div>
</div>

<p><strong>检错与纠错</strong>：接收时重新计算各组校验，若第 i 组出错（偶校验下1的个数为奇），记<strong>报错组 Sᵢ=1</strong>。由 S₂S₁S₀ 组成的二进制数<strong>直接给出出错位的位置编号</strong>。例如 S₂S₁S₀ = 101（二进制5），说明第5位出错，把它取反即可纠错。</p>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">收到海明码 1001111（发送的是1011111），假设只有1位错，求正确数据。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">重新计算三组偶校验：<br/>P1 组(位1,3,5,7)：1,0,1,1 → 3个1，奇 → S₁=1<br/>P2 组(位2,3,6,7)：1,0,1,1 → 3个1，奇 → S₂=1<br/>P3 组(位4,5,6,7)：1,1,1,1 → 4个1，偶 → S₃=0</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">S₃S₂S₁ = 011 = 3，说明<strong>第3位出错</strong>。第3位是数据位D0，取反：D0: 0→1。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">恢复码字 1011111，去掉校验位（位1,2,4）得数据位（位3,5,6,7）= <strong>1011</strong>。</div></div>
  <div class="answer">纠错后数据为 1011。若 S₃S₂S₁=000 则无错误；若 S 的值对应校验位位置，说明校验位本身出错，数据仍正确。</div>
</div>

<div class="callout warn">
  <span class="callout-title">海明码考点总结</span>
  <p>① 不等式 <strong>2ʳ ≥ k + r + 1</strong> 必须背熟，常考"k位数据需几位校验"。<br/>② 校验位放<strong>2ⁱ 位置</strong>；Pᵢ 监督<strong>编号第i位为1</strong>的所有位。<br/>③ 纠错时 <strong>Sᵢ 组合成的二进制数 = 出错位置编号</strong>（如011=第3位），这是海明码最巧妙之处。<br/>④ 海明码能<strong>纠1位错</strong>；若要"纠1检2"（纠正1位错误同时发现2位错误），需在码字末尾再加1位全校验位，使最小码距达到4。</p>
</div>

<h4 class="sub">3. CRC循环冗余校验码（重点）</h4>
<p>CRC的核心是<strong>模2除法</strong>。模2运算就是<strong>异或(XOR)</strong>运算：1+1=0（不进位），1-1=0（不借位），即同0异1。模2除法与普通除法的区别：每一步相减都用<strong>异或</strong>代替普通减法，且只要被除数最高位是1就商1。</p>

<div class="figure">
  <svg viewBox="0 0 560 170" width="560" height="170" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">CRC编码过程（发送端）</text>
    <g font-size="12">
      <rect x="30" y="40" width="140" height="40" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/>
      <text x="100" y="58" text-anchor="middle" fill="#1d2a6b">数据M（k位）</text>
      <text x="100" y="72" text-anchor="middle" font-size="10" fill="#5a6478">末尾补r个0（左移r位）</text>
      <rect x="200" y="40" width="140" height="40" rx="6" fill="#fdeee2" stroke="#e8783a"/>
      <text x="270" y="58" text-anchor="middle" fill="#cf6428">M·2ʳ</text>
      <text x="270" y="72" text-anchor="middle" font-size="10" fill="#5a6478">÷ 生成多项式G（r+1位）</text>
      <rect x="370" y="40" width="140" height="40" rx="6" fill="#e3f6ec" stroke="#1f9d63"/>
      <text x="440" y="58" text-anchor="middle" fill="#1f9d63">余数R（r位）</text>
      <text x="440" y="72" text-anchor="middle" font-size="10" fill="#5a6478">R即为CRC校验位</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="170" y1="60" x2="198" y2="60"/><polygon points="198,60 192,56 192,64" fill="#5a6478"/>
      <line x1="340" y1="60" x2="368" y2="60"/><polygon points="368,60 362,56 362,64" fill="#5a6478"/>
    </g>
    <text x="280" y="130" text-anchor="middle" font-size="11" fill="#1d2a6b" font-weight="700">发送码字 = M 拼接 R（共 k+r 位）</text>
    <text x="280" y="155" text-anchor="middle" font-size="10" fill="#8b93a7">接收端用同一 G 去除收到的码字，余数为0→无错；余数非0→出错</text>
  </svg>
  <div class="figure-caption">图 2.1.3　CRC编码与检错过程</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">数据 M = 101001，生成多项式 G = 1101（r=3位校验），求CRC码字。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">G=1101 是 r+1=4 位，所以 r=3。M 左移3位（补3个0）：<strong>101001000</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">模2除法（逐步异或）：<br/>1101）101001000<br/>　　1101<br/>　　————<br/>　　0111 → 落下1位 → 01110<br/>　　　1101（异或）<br/>　　　————<br/>　　　0011 → 落下1位 → 00110（最高位0，商0，继续落下）<br/>　　　　1101<br/>　　　　————<br/>　　　　110 0（1100异或1101? 逐步：00110落0→001100，最高位0商0，再落→0011000，最高位1商1，异或1101→000101...）</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">完整算（可自行用异或逐位验证）：101001000 ÷ 1101 得商 110101，余数 R = <strong>001</strong>。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">发送码字 = 数据M + 余数R = 101001 <strong>001</strong>。</div></div>
  <div class="answer">CRC码字为 101001001。接收端用1101去除，余数0则无错。</div>
</div>

<div class="callout key">
  <span class="callout-title">CRC要点</span>
  <p>① <strong>生成多项式 G 是 r+1 位</strong>，校验位是 r 位；数据左移 r 位后做模2除法。<br/>② 模2除法每步用<strong>异或</strong>代替减法，不进位不借位。<br/>③ 接收端余数为0判定无错（实际中余数为0也可能有极少数错误组合，但概率极低）。<br/>④ CRC能检出<strong>奇数位错、双位错、以及长度≤r位的突发错误</strong>；只检错不纠错。<br/>⑤ 生成多项式要选好：如 G=1011（CRC-3）、G=11000000000000101（CRC-16）等。</p>
</div>
      `,
    },

    /* ============== 2.2 定点数的表示 ============== */
    {
      id: "sec-fixed-rep",
      num: "2.2",
      title: "定点数的表示",
      kicker: "核心重点",
      lead: "真值是数学意义上的数，机器数是计算机里存的那个二进制。原码、反码、补码、移码是四种“翻译”方式，补码是最重要的一种——本节用时钟类比讲透补码的数学本质。",
      body: `
<h3 class="sub">一、真值与机器数</h3>
<p>我们在纸上写"-5"，计算机里没有负号，只能用0/1表示。<strong>真值</strong>是带正负号的真实数值（如 -5、+1011）；<strong>机器数</strong>是把符号也数字化后的二进制表示（如 11011，最高位1表示负）。</p>
<p>机器数 = <strong>符号位</strong>（最高位，0正1负）+ <strong>数值部分</strong>（尾数）。n位机器数中，1位符号 + (n−1)位数值。</p>

<h3 class="sub">二、原码：最直观，但有"两个零"</h3>
<p><strong>原码</strong>：符号位 + 真值的绝对值。例如 8位：+5 = 00000101，−5 = 10000101。<br/><strong>优点</strong>：直观，与真值对应关系最清楚，乘除法方便（符号位单独处理，数值位直接乘除）。<br/><strong>缺点</strong>：加减法麻烦（要先比较绝对值大小，由符号位决定是加还是减）；且有<strong>两个0</strong>：+0 = 00000000，−0 = 10000000，浪费一个编码。</p>

<h3 class="sub">三、反码：补码的"过渡站"</h3>
<p><strong>反码</strong>：正数的反码 = 原码；负数的反码 = 原码<strong>符号位不变</strong>，其余各位<strong>按位取反</strong>。例如 8位：+5 = 00000101，−5 = 11111010。<br/>反码同样有<strong>两个0</strong>（00000000 和 11111111）。反码本身用得少，主要是推导补码的桥梁：<strong>补码 = 反码 + 1</strong>。</p>

<h3 class="sub">四、补码：重中之重（时钟类比讲透）</h3>
<p>先想一个问题：<strong>为什么补码能把减法变成加法？</strong></p>

<div class="callout tip">
  <span class="callout-title">时钟类比（一定要懂）</span>
  <p>时钟只有12个小时刻度。问：现在是3点，怎么拨到9点？<br/>方法一：<strong>顺时针拨6小时</strong>：3 + 6 = 9。<br/>方法二：<strong>逆时针拨6小时</strong>：3 − 6 = 9。<br/>两个方法结果一样！因为在"模12"的钟面上，<strong>逆时针6小时 ≡ 顺时针6小时</strong>：−6 ≡ +6 (mod 12)？注意 −6 mod 12 = 6，所以 −6 ≡ +6 (mod 12) 是成立的。</p>
  <p>更一般地：3 − 6 = 3 + 12 − 6 = 3 + 6 (mod 12) = 9。<strong>减去一个数 ≡ 加上它的"补数"（模 − 它）</strong>。这里 −6 的补数 = 12 − 6 = 6。</p>
  <p>所以只要把"减6"换成"加(12−6)=加6"，减法就变成了加法！<strong>补码的本质就是"模运算下的补数"</strong>。n位二进制的模是 2ⁿ，所以负数的补码 = 2ⁿ − |x|。</p>
</div>

<p><strong>补码的正式定义</strong>：n位二进制数（含符号位），模 M = 2ⁿ。<br/>• 正数的补码 = 它本身。<br/>• 负数的补码 = M − |x| = 2ⁿ − |x|，等价于<strong>符号位不变，数值位取反加1</strong>。</p>

<div class="figure">
  <svg viewBox="0 0 600 190" width="600" height="190" xmlns="http://www.w3.org/2000/svg">
    <circle cx="300" cy="100" r="75" fill="#f8f9fc" stroke="#2b3a8c" stroke-width="2"/>
    <g font-size="11" fill="#1f2430">
      <text x="300" y="26" text-anchor="middle" font-weight="700" fill="#1d2a6b">补码的"时钟"模型（n=4，一圈=16）</text>
      <text x="300" y="88" text-anchor="middle">0000 = 0</text>
      <text x="358" y="58" text-anchor="middle">0001 = +1</text>
      <text x="228" y="58" text-anchor="middle">1111 = −1</text>
      <text x="380" y="105" text-anchor="middle">0010 = +2</text>
      <text x="210" y="105" text-anchor="middle">1110 = −2</text>
      <text x="370" y="155" text-anchor="middle">0111 = +7</text>
      <text x="220" y="155" text-anchor="middle">1000 = −8</text>
    </g>
    <line x1="300" y1="100" x2="300" y2="48" stroke="#d04444" stroke-width="2.5"/>
    <line x1="300" y1="100" x2="352" y2="128" stroke="#1f9d63" stroke-width="2"/>
    <text x="310" y="175" text-anchor="middle" font-size="9" fill="#8b93a7">减X ≡ 加(16−X)：−1的补码=16−1=15=1111；−8的补码=16−8=8=1000</text>
  </svg>
  <div class="figure-caption">图 2.2.1　4位补码的"时钟"模型</div>
</div>

<div class="callout key">
  <span class="callout-title">为什么补码没有"双零"问题？</span>
  <p>原码中 +0=0000、−0=1000 是两个不同编码。补码中：+0 = 0000；−0 的补码 = 2⁴ − 0 = 16 = 10000，超出4位，<strong>丢掉最高位的进位后仍是 0000</strong>！所以补码中 +0 和 −0 是<strong>同一个编码 0000</strong>，双零问题消失，多出来的那个编码 1000 就被用来表示 −8 了。</p>
</div>

<h4 class="sub">为什么补码范围比原码多一个负数？</h4>
<p>8位原码/反码：−127 ~ +127（−0占了一个编码）。8位补码：−128 ~ +127。多出来的 −128 哪来的？</p>
<p>因为 −0 的编码被"让"出来了：<code class="inline">10000000</code> 在补码中不再表示 −0，而表示 <strong>−128</strong>。<br/>验证：−128 的补码 = 2⁸ − 128 = 256 − 128 = 128 = <strong>10000000</strong> ✓。而且 (10000000)补 的补码还是它自己（取反01111111+1=10000000），所以 −128 的补码是自对称的。</p>
<p><strong>n位补码表示范围：−2ⁿ⁻¹ ~ +(2ⁿ⁻¹ − 1)</strong>，比原码/反码（−(2ⁿ⁻¹−1) ~ +(2ⁿ⁻¹−1)）在负数方向多一个 −2ⁿ⁻¹。</p>

<h4 class="sub">补码的对称性</h4>
<p>除最小负数外，补码是"轴对称"的：+x 和 −x 的补码互为取反加1。例如 8位：+5=00000101，−5=11111011（00000101取反11111010加1得11111011）✓。最小负数 −128 的补码 10000000 取反加1还是 10000000，是对称轴上的特殊点。</p>

<h4 class="sub">真值 ↔ 补码的快速转换</h4>
<ul class="fancy">
  <li><strong>正数</strong>：补码 = 原码 = 二进制本身。如 +45 = 00101101。</li>
  <li><strong>负数</strong>：先写出绝对值的二进制，<strong>从右往左找到第一个1，这个1及其右边的0保持不变，左边的所有位（包括符号位）取反</strong>。如 −45：|−45|=45=00101101，从右往左第一个1在最低位，它左边 0010110 取反得 1101001，加上右边不变的1 → <strong>11010011</strong>。这就是"取反加1"的口算版。</li>
</ul>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">8位补码 11101100，求真值。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">符号位1 → 负数。求它的相反数：取反加1 → 00010011+1 = 00010100 = 20。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">所以原数是 −20。验证：−20 → |−20|=20=00010100 → 取反加1 = 11101011+1 = 11101100 ✓</div></div>
  <div class="answer">11101100 表示 −20。技巧：负补码的"真值 = −(取反加1后的值)"。</div>
</div>

<h4 class="sub">补码的符号扩展</h4>
<p>把一个n位补码扩展到n+1位（如8位→16位）：<strong>正数高位补0，负数高位补1</strong>（补符号位）。例如 8位的 +5=00000101 → 16位 0000000000000101；−5=11111011 → 16位 1111111111111011。<br/><strong>为什么负数补1？</strong>因为补码的符号位参与数值计算，扩展必须保持数值不变。用模的观点：8位−5的补码=256−5=251，16位要表示同样的值：65536−5=65531=1111111111111011，正好是把符号位1向高位延伸的结果。</p>

<h3 class="sub">五、移码：浮点数的"好帮手"</h3>
<p><strong>移码</strong>（偏置码）：<code class="inline">[x]移 = 2ⁿ⁻¹ + x</code>（n位），等价于补码符号位取反。例如8位：+5的移码 = 128+5 = 10000101；−5的移码 = 128−5 = 01111011。</p>
<div class="callout tip">
  <span class="callout-title">为什么需要移码？</span>
  <p>移码最大的优点：<strong>大小顺序和真值完全一致</strong>！移码越大真值越大（整体加了128，是单调平移）。浮点数比较大小、指数运算时，直接用移码按无符号数比较即可，不需要判断符号。IEEE 754 的阶码就用移码（偏置127）。另外：<strong>移码与补码的区别只在符号位相反</strong>，[x]移 = [x]补 的符号位取反。</p>
</div>

<h3 class="sub">六、四种编码对比总结</h3>
<table class="cmp">
  <tr><th>编码</th><th>正数</th><th>负数求法</th><th>0的表示</th><th>n位范围</th></tr>
  <tr><td>原码</td><td>符号位0+绝对值</td><td>符号位1+绝对值</td><td>+0、−0 两个</td><td>−(2ⁿ⁻¹−1) ~ +(2ⁿ⁻¹−1)</td></tr>
  <tr><td>反码</td><td>同原码</td><td>符号位不变，数值取反</td><td>+0、−0 两个</td><td>−(2ⁿ⁻¹−1) ~ +(2ⁿ⁻¹−1)</td></tr>
  <tr><td>补码</td><td>同原码</td><td>取反加1</td><td>唯一（000…0）</td><td><strong>−2ⁿ⁻¹ ~ +(2ⁿ⁻¹−1)</strong></td></tr>
  <tr><td>移码</td><td>补码符号位取反</td><td>同补码符号位取反</td><td>唯一（100…0）</td><td>−2ⁿ⁻¹ ~ +(2ⁿ⁻¹−1)</td></tr>
</table>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">求8位整数 −0 的原码、反码、补码、移码。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">原码：10000000；反码：11111111（符号位不变取反）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">补码：反码+1 = 11111111+1 = 1 00000000，8位下丢弃进位 → <strong>00000000</strong>（和+0相同！）</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">移码：补码符号位取反 → <strong>10000000</strong>。</div></div>
  <div class="answer">−0：原码10000000、反码11111111、补码00000000、移码10000000。注意补码中 −0≡+0。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">8位补码的十进制范围是多少？16位补码呢？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">n位补码范围 [−2ⁿ⁻¹, 2ⁿ⁻¹−1]。8位：−2⁷ ~ 2⁷−1 = <strong>−128 ~ 127</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">16位：−2¹⁵ ~ 2¹⁵−1 = <strong>−32768 ~ 32767</strong>。</div></div>
  <div class="answer">−128~127；−32768~32767。考场上最常见的坑是漏掉最小负数 −2ⁿ⁻¹。</div>
</div>

<div class="callout warn">
  <span class="callout-title">考试陷阱汇总</span>
  <p>① <strong>最小负数的补码取反加1还是自己</strong>：如 8位 −128=10000000，别算成 01111111+1=10000000 后怀疑自己。<br/>② <strong>补码的符号位参与运算</strong>：补码加减时符号位一起算，进位自然丢弃（模运算）。<br/>③ <strong>移码的0是1000…0</strong>，不是0000…0，和补码的0正好相反。<br/>④ 判断题常考"原码和反码都有两个0，补码和移码只有一个0"，务必记牢。</p>
</div>

<h3 class="sub">七、补码加法为什么永远正确？（数学证明）</h3>
<p>我们已经知道"补码 = 模 − 绝对值"，现在严格证明 <strong>[x+y]补 = [x]补 + [y]补 (mod 2ⁿ)</strong>。设模 M = 2ⁿ：</p>
<ul class="fancy">
  <li>若 x、y 都是正数：补码即本身，直接相加，无符号问题。</li>
  <li>若 x 正、y 负：[y]补 = M − |y|，则 [x]补+[y]补 = x + M − |y| = M + (x − |y|) = M + (x + y)（因为 y 是负数，|y|=−y）。若 x+y≥0，则 M+(x+y) 丢掉最高位进位后等于 x+y，正好是 [x+y]补；若 x+y<0，则 M+(x+y) 正好是负数 x+y 的补码定义 ✓</li>
  <li>两个负数：同理可证。</li>
</ul>
<p>关键在于：<strong>补码相加时，符号位产生的进位等价于"加上模M"，而模M在n位机器上自动消失（丢弃），剩下的正好是正确结果的补码</strong>。这就是补码运算"不需要区分正负、一律相加"的数学依据——硬件因此只需要一个加法器。</p>

<h4 class="sub">补码的另一个视角：循环数轴</h4>
<p>把 2ⁿ 个补码看成首尾相接的<strong>循环数轴</strong>：000…0（0）、000…1（+1）、…、011…1（+最大值）、100…0（−2ⁿ⁻¹）、100…1（−2ⁿ⁻¹+1）、…、111…1（−1）、又回到 000…0。<br/>加法就是在环上<strong>顺时针走</strong>（加正数）或<strong>逆时针走</strong>（加负数，即加补数），走过一圈（溢出进位）自然回到环上继续——这就是为什么丢弃进位后结果仍然正确。这个"环"的图景能帮你直观理解溢出：<strong>跨过 +最大值 和 −最小值 之间的"裂缝"就是溢出</strong>（从011…1走到100…0 或反向）。</p>

<div class="solution">
  <div class="step"><div class="step-num">综合例</div><div class="step-body">用8位补码验证：x = 100，y = −120，求 x − y 和 x + y，并判断是否溢出。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">[100]补 = 01100100；[−120]补：120=01111000，取反10000111+1 = 10001000。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">x − y = x + (−y)：先求 [−y]补 = [120]补 = 01111000。01100100 + 01111000 = 11011100。<br/>符号位0+0=0？错——两个正数相加得符号位1，Cn=0、Cn-1=1，Cn≠Cn-1 → <strong>溢出</strong>（100+120=220>127）！</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">x + y：01100100 + 10001000 = 11101100。符号位0+1=1（有进位Cn=1），数值位进位Cn-1=1？01100100+10001000，最高数值位：0+0+进位0=0，无进位Cn-1=0？需仔细算：<br/>0100+1000低位：100+1000…逐位：0110 0100 + 1000 1000 = 1110 1100。最高位0+1=1产生进位（Cn=1）；次高位1+0+进1=0产生进位（Cn-1=1）。Cn=Cn-1=1 → <strong>无溢出</strong>。结果11101100=真值−20 ✓（100−120=−20）</div></div>
  <div class="answer">x−y 溢出（220超127），x+y = −20 正确。判断溢出必须看 Cn 与 Cn-1 是否相等，与"有没有进位"无关。</div>
</div>

<h4 class="sub">定点小数的补码</h4>
<p>以上讨论的是定点整数。若定点<strong>小数</strong>（小数点固定在符号位后，即纯小数），n位补码表示范围是 <strong>−1 ~ (1−2⁻⁽ⁿ⁻¹⁾)</strong>：最小负数 −1（编码 1.00…0），最大正数 0.111…1。<br/>补码−1的由来：−1 的补码 = 2 − 1 = 1 = 1.000…0（纯小数模为2）。这又是"比原码多一个负数"（原码小数范围 −(1−2⁻⁽ⁿ⁻¹⁾) ~ +(1−2⁻⁽ⁿ⁻¹⁾)）。考试中"定点小数补码最小负数为−1"是常考判断题。</p>
      `,
    },

    /* ============== 2.3 定点运算（一） ============== */
    {
      id: "sec-fixed-op1",
      num: "2.3",
      title: "定点数运算（一）：移位、加减法与溢出判断",
      kicker: "核心重点",
      lead: "移位是乘除法的基石；补码加减法让CPU只需要一个加法器；溢出判断是考试陷阱重灾区。本节逐步推导、逐个击破。",
      body: `
<h3 class="sub">一、移位运算：乘2除2的"快捷键"</h3>
<p>十进制中 235 向左移一位变 2350（×10），向右移一位变 23.5（÷10）。二进制同理：<strong>左移一位相当于×2，右移一位相当于÷2</strong>。移位比乘除法快得多，所以CPU用移位实现快速乘除。</p>
<p>但移位时要处理符号位和空出的位，不同编码规则不同：</p>

<table class="cmp">
  <tr><th>移位类型</th><th>左移（低位补）</th><th>右移（高位补）</th></tr>
  <tr><td>原码算术移位</td><td>补0</td><td>补0（符号位不动）</td></tr>
  <tr><td>反码算术移位</td><td>补0</td><td>补1（符号位不动）</td></tr>
  <tr><td>补码算术移位</td><td>补0</td><td><strong>补符号位</strong>（符号位不动）</td></tr>
  <tr><td>逻辑移位</td><td>补0</td><td>补0（无符号，所有位一起移）</td></tr>
  <tr><td>循环移位</td><td colspan="2">移出的位补到另一端（可带进位标志CF参与）</td></tr>
</table>

<div class="callout warn">
  <span class="callout-title">为什么补码右移要补符号位？</span>
  <p>右移要保证数值÷2后<strong>符号不变、数值正确</strong>。负数补码右移时，若高位补0，符号位被破坏（变正数了）；补符号位（负数补1）才能保持负号。例如 −5（8位补码 11111011）右移1位：补符号位得 <strong>11111101 = −3</strong>（−5÷2=−2.5，向下取整−3）✓；若补0得 01111101=+125，完全错了。<br/>记忆口诀："<strong>原码右移补0，补码右移补符号，反码右移补1</strong>"。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">8位补码 11111100（真值−4），左移1位和右移1位各得多少？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">左移1位：低位补0 → 11111000（丢掉最高位）→ 真值 −8 ✓（−4×2=−8）</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">右移1位：高位补符号位1 → 11111110 → 真值 −2 ✓（−4÷2=−2）</div></div>
  <div class="answer">左移得 −8，右移得 −2。注意左移后符号位若变化则<strong>溢出</strong>（下面讲）。</div>
</div>

<h3 class="sub">二、补码加减法：减法就是加法</h3>
<p>核心定理：<strong>[x±y]补 = [x]补 + [±y]补</strong>。也就是说：</p>
<ul class="fancy">
  <li>加法：两个数的补码直接相加（符号位一起加，进位丢弃）。</li>
  <li>减法：<strong>先求[y]补的相反数 [−y]补（对[y]补取反加1），再相加</strong>。这样减法器被省掉了！</li>
</ul>

<div class="callout tip">
  <span class="callout-title">为什么减法能变成加法？（模运算视角）</span>
  <p>回顾时钟类比：模 M=2ⁿ 下，减去 y 等价于加上 M−y。而 <strong>M−y 的二进制正好就是 −y 的补码</strong>。所以 x − y = x + (−y)，在补码世界里就是 [x]补 + [−y]补，硬件只需一个加法器。这就是补码最重要的工程意义。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例1</div><div class="step-body">8位补码计算 15 + 7。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">[15]补=00001111，[7]补=00000111。直接相加：</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">00001111 + 00000111 = <strong>00010110</strong> = 22 ✓（结果符号位0，正确）</div></div>
  <div class="answer">15+7=22，补码运算得 00010110。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例2</div><div class="step-body">8位补码计算 15 − 7（即 15 + (−7)）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">[15]补=00001111；[−7]补 = [7]补取反加1 = 00000111取反11111000+1 = 11111001。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">相加：00001111 + 11111001 = 1 00001000，丢弃最高位进位 → <strong>00001000</strong> = 8 ✓</div></div>
  <div class="answer">15−7=8，补码把减法变成加法，进位自然丢弃。</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例3</div><div class="step-body">8位补码计算 −15 − 7（负数减正数）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">[−15]补=11110001，[−7]补=11111001。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">相加：11110001 + 11111001 = 1 11101010，丢弃进位 → <strong>11101010</strong>。符号位1为负，取反加1得 00010110=22 → 真值 −22 ✓</div></div>
  <div class="answer">−15−7=−22。负数相加符号位也参与运算，再次体现补码"符号参与计算"。</div>
</div>

<h3 class="sub">三、溢出判断（必考重点）</h3>
<p><strong>什么是溢出</strong>：运算结果超出了该编码能表示的范围。8位补码范围 −128~127，若算 100+50=150>127，装不下，就叫<strong>上溢（正溢出）</strong>；算 (−100)+(−50)=−150<−128，叫<strong>下溢（负溢出）</strong>。<strong>溢出只发生在同号相加（或异号相减）时</strong>——因为异号相加结果必然变小，不会超出范围。</p>

<div class="callout tip">
  <span class="callout-title">为什么会溢出？（通俗解释）</span>
  <p>就像温度计只有0~100℃的刻度，你去量120℃的水，读数会乱跳——不是温度错了，是<strong>量程不够</strong>。溢出的本质是"装不下了"：结果需要更多的二进制位，而符号位被"借用"来存数值，导致符号位显示错误。判断溢出的三种方法就是在检测"符号位有没有被数值'侵占'"。</p>
</div>

<h4 class="sub">方法一：进位判断法（看符号位的两个进位）</h4>
<p>把符号位单独看：若<strong>符号位（最高位）的进位 和 最高数值位的进位 不同</strong>，则溢出。</p>
<div class="figure">
  <svg viewBox="0 0 580 120" width="580" height="120" xmlns="http://www.w3.org/2000/svg">
    <text x="290" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">进位判断法</text>
    <g font-size="12">
      <text x="40" y="55">符号位：</text>
      <rect x="130" y="40" width="120" height="30" fill="#fbe6e6" stroke="#d04444"/><text x="190" y="60" text-anchor="middle" fill="#d04444" font-weight="700">Cn（进位出）</text>
      <text x="40" y="90">数值位：</text>
      <rect x="130" y="75" width="120" height="30" fill="#e3f6ec" stroke="#1f9d63"/><text x="190" y="95" text-anchor="middle" fill="#1f9d63" font-weight="700">Cn-1（进位入）</text>
      <text x="290" y="78" font-size="13" fill="#1f2430">Cn ≠ Cn-1 → 溢出</text>
    </g>
    <text x="290" y="110" text-anchor="middle" font-size="10" fill="#8b93a7">例：01111111 + 00000001，数值位进位1而符号位进位0 → 溢出（127+1=128超范围）</text>
  </svg>
  <div class="figure-caption">图 2.3.1　进位判断法判断溢出</div>
</div>

<h4 class="sub">方法二：变形补码（双符号位）法</h4>
<p>用两个符号位：<strong>00 表示正，11 表示负</strong>，01 表示上溢，10 表示下溢。运算时两个符号位都参与，结果的两个符号位<strong>不同则溢出</strong>。<br/>例：8位变形补码算 100+50：00 1100100 + 00 0110010 = <strong>01</strong> 0010110，双符号位为01 → 上溢 ✓（128>127）。</p>

<h4 class="sub">方法三：符号位法（操作数符号判断）</h4>
<p>看操作数和结果：<strong>两个操作数符号相同，而结果符号与之相反 → 溢出</strong>。<br/>例：(−100)+(−50)：两操作数符号都为1（负），结果 01001010 符号位为0（正）→ 溢出（−150<−128）。</p>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">8位补码计算 100 + 50，用三种方法判断是否溢出。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">[100]补=01100100，[50]补=00110010。相加：01100100+00110010=<strong>10010110</strong>（符号位0+0得0，数值位进位1）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">①进位法：最高数值位有进位(Cn-1=1)，符号位无进位(Cn=0)，Cn≠Cn-1 → <strong>溢出</strong>。<br/>②变形补码：00 1100100 + 00 0110010 = 01 0010110，双符号位01 → <strong>上溢</strong>。<br/>③符号位法：两操作数符号同为正(0)，结果符号位为1(负)，相反 → <strong>溢出</strong>。</div></div>
  <div class="answer">100+50=150 超出 8 位补码范围（−128~127），三种方法都判定溢出。结果 10010110 若当作补码是 −106，是"错误答案"——溢出时必须报错而不是用这个错误结果。</div>
</div>

<div class="callout warn">
  <span class="callout-title">易错辨析：进位 ≠ 溢出</span>
  <p><strong>进位不一定溢出，溢出不一定有进位</strong>！<br/>• 两个负数相加：符号位有进位（Cn=1），但结果仍可能是正确的（如 −5−3，符号位进位Cn=1、数值位进位Cn-1=1，Cn=Cn-1 → 无溢出）——进位被自然丢弃，正确。<br/>• 两个正数相加：符号位无进位（Cn=0），数值位有进位（Cn-1=1）→ 溢出。<br/>判断溢出只看 <strong>Cn 和 Cn-1 是否相等</strong>，不是看"有没有进位"。这是最常考的陷阱。</p>
</div>

<h3 class="sub">四、移位运算的应用场景（理解为什么重要）</h3>
<ul class="fancy">
  <li><strong>快速乘除2的幂</strong>：左移 k 位 = ×2ᵏ，右移 k 位 = ÷2ᵏ。比如 x&lt;&lt;3 就是 x×8，比乘法指令快得多。编译器会把"×8"自动优化成"左移3位"。</li>
  <li><strong>位提取与位拼接</strong>：逻辑右移可以把某个字节"滑"到低位取出；左移+或运算可以拼接两个字节。</li>
  <li><strong>浮点数操作</strong>：浮点数的阶码加减常通过移位配合；对阶操作的本质也是移位。</li>
  <li><strong>循环移位用于密码学/哈希</strong>：循环移位不丢失任何位，常用于循环冗余、加密算法中打乱位序。</li>
</ul>
<p>注意：<strong>算术移位保留符号位含义</strong>（数值÷2），<strong>逻辑移位把数当无符号</strong>（只是搬位），<strong>循环移位完全打圈</strong>（不丢位）。三种移位的选择由指令语义决定：有符号数用算术移位，无符号数/位操作用逻辑移位。</p>

<div class="solution">
  <div class="step"><div class="step-num">综合例</div><div class="step-body">8位补码 11001010 分别做：逻辑右移1位、算术右移1位、算术左移1位，各得什么真值？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">原数真值：11001010 → 取反加1 = 00110110 = 54 → 真值 −54。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">逻辑右移1位（补0）：01100101 = 101（无符号看待，但按补码真值是+101）。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">算术右移1位（补符号位1）：11100101 → 取反加1 = 00011011 = 27 → 真值 <strong>−27</strong> ✓（−54÷2=−27）。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">算术左移1位（补0，丢最高位）：10010100 → 取反加1 = 01101100 = 108 → 真值 <strong>−108</strong> ✓（−54×2=−108）。</div></div>
  <div class="answer">算术右移 −27（÷2），算术左移 −108（×2）。注意逻辑右移把负数变成了正数（101），所以有符号运算必须用算术移位。</div>
</div>
      `,
    },

    /* ============== 2.4 定点运算（二） ============== */
    {
      id: "sec-fixed-op2",
      num: "2.4",
      title: "定点数运算（二）：乘除法",
      kicker: "核心重点",
      lead: "乘除法比加减法复杂得多。原码一位乘法直观易懂，Booth算法是补码乘法的标准做法，除法的恢复余数与加减交替法是考试大题。本节每个算法都完整手算一遍。",
      body: `
<h3 class="sub">一、为什么乘法比加法难</h3>
<p>加法只需一个加法器。乘法相当于<strong>多次加法 + 移位</strong>：从最低位开始，看乘数的每一位是1还是0，是1就把被乘数（左移对齐）加进来，是0就跳过，最后全部加起来。硬件实现就是"累加—移位"的循环，每次循环处理乘数的一位。</p>

<h3 class="sub">二、原码一位乘法（重点）</h3>
<p><strong>核心思想</strong>：符号位单独处理（异或得符号），数值部分按绝对值相乘。运算规则：</p>
<ol class="fancy">
  <li>乘数最低位为<strong>1</strong>：部分积加被乘数；为<strong>0</strong>：部分积加0。</li>
  <li>部分积和乘数<strong>联合右移一位</strong>（部分积最低位移入乘数最高位）。</li>
  <li>重复 n 次（n为数值位数），乘积 = 符号位异或结果 + 部分积与乘数合并的数值。</li>
</ol>
<div class="figure">
  <svg viewBox="0 0 560 150" width="560" height="150" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">原码一位乘法流程</text>
    <g font-size="12">
      <rect x="40" y="40" width="200" height="36" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/><text x="140" y="63" text-anchor="middle" fill="#1d2a6b">看乘数最低位</text>
      <rect x="290" y="40" width="90" height="36" rx="6" fill="#fbe6e6" stroke="#d04444"/><text x="335" y="63" text-anchor="middle" fill="#d04444">=1？</text>
      <rect x="430" y="40" width="110" height="36" rx="6" fill="#e3f6ec" stroke="#1f9d63"/><text x="485" y="63" text-anchor="middle" fill="#1f9d63">加被乘数</text>
      <rect x="40" y="100" width="240" height="36" rx="6" fill="#fbf2dc" stroke="#c98a1e"/><text x="160" y="123" text-anchor="middle" fill="#c98a1e">部分积+乘数 联合右移1位</text>
      <rect x="310" y="100" width="90" height="36" rx="6" fill="#f8f9fc" stroke="#8b93a7"/><text x="355" y="123" text-anchor="middle" fill="#5a6478">计数-1</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="240" y1="58" x2="288" y2="58"/><line x1="380" y1="58" x2="428" y2="58"/>
      <line x1="485" y1="76" x2="485" y2="118" stroke="#e8783a" stroke-dasharray="3 3"/>
      <line x1="280" y1="118" x2="308" y2="118"/>
    </g>
    <text x="450" y="130" font-size="10" fill="#8b93a7">计数=0则结束</text>
  </svg>
  <div class="figure-caption">图 2.4.1　原码一位乘法流程</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">原码一位乘法：x = +0.1101，y = +0.1011，求 x×y（数值位4位）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">符号位：0⊕0=0（正）。数值部分：|x|=0.1101，|y|=0.1011。设部分积A=0.0000，乘数B=0.1011。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">第1步（乘数最低位1）：A+x = 0.0000+0.1101=0.1101，右移 → 0.0110 | 1 1011<br/>第2步（最低位1）：A+x = 0.0110+0.1101=1.0011，右移 → 0.1001 | 1 1101<br/>第3步（最低位0）：A+0 = 0.1001，右移 → 0.0100 | 1 1110<br/>第4步（最低位1）：A+x = 0.0100+0.1101=1.0001，右移 → 0.1000 | 1 1111</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">结果：A=0.1000，B=1111 → 乘积数值 = 0.10001111。符号为正 → <strong>+0.10001111</strong>。</div></div>
  <div class="answer">0.1101 × 0.1011 = 0.10001111。验证：0.8125×0.6875=0.5586 ≈ 0.10001111₂=0.5586 ✓</div>
</div>

<h3 class="sub">三、补码一位乘法：Booth算法（重点）</h3>
<p>原码乘法要先算绝对值再处理符号，但补码直接相乘更自然。<strong>Booth算法</strong>通过观察乘数的<strong>相邻两位</strong>决定加/减被乘数，把符号问题融入运算过程。</p>
<p>规则：在乘数最低位<strong>后面补一个辅助位 Q-1（初值0）</strong>，每次看<strong>乘数最低位和辅助位</strong>这对组合：</p>
<table class="cmp">
  <tr><th>Qi Q(i-1)</th><th>操作</th></tr>
  <tr><td>0 0</td><td>不操作，右移</td></tr>
  <tr><td>0 1</td><td>部分积 <strong>加</strong> 被乘数[x]补，右移</td></tr>
  <tr><td>1 0</td><td>部分积 <strong>减</strong> 被乘数[x]补，右移</td></tr>
  <tr><td>1 1</td><td>不操作，右移</td></tr>
</table>

<div class="callout tip">
  <span class="callout-title">Booth算法的通俗理解</span>
  <p>把乘法看成"扫描乘数中的0-1跳变"：当乘数从0变1（01）时开始"加"，从1变0（10）时"减"，中间连续的一段1只需一次加一次减，减少了运算次数。比如 0.0111（7个1）用Booth只需 加+减 两次运算（7=8−1）。这就是"观察相邻位"的本质：检测连续1段的起点和终点。</p>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">Booth算法：x = +0.1101，y = −0.1011，求 x×y（4位小数）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">[x]补=0.1101，[−x]补=1.0011；[y]补=1.0101。部分积A=0.0000，乘数B=1.0101，辅助位Q-1=0。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">第1步：QiQ-1=10 → A−x：0.0000+1.0011=1.0011，右移 → 1.1001 | 1 1010 | 1<br/>第2步：QiQ-1=01 → A+x：1.1001+0.1101=0.0110，右移 → 0.0011 | 0 1101 | 0<br/>第3步：QiQ-1=10 → A−x：0.0011+1.0011=1.0110，右移 → 1.1011 | 0 0110 | 1<br/>第4步：QiQ-1=01 → A+x：1.1011+0.1101=0.1000，右移 → 0.0100 | 0 0011 | 0<br/>第5步（最后不右移，只算一次修正？Booth共4位乘数做4次移位，最后A即为结果）</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">最终 A=0.0100 0011 → 乘积补码 = 0.01000011（正）→ <strong>+0.01000011</strong>。</div></div>
  <div class="answer">0.1101 × (−0.1011) = −0.01000111。提示：Booth算法步骤多，务必每一步标注"操作+移位"并保留辅助位；考试画表格列清楚更稳。</div>
</div>

<div class="callout warn">
  <span class="callout-title">Booth易错点</span>
  <p>① 判断条件是看<strong>Qi 和 Q(i-1)</strong>，其中 Q(i-1) 是上一步移出的位（辅助位），不是乘数的原位置。<br/>② 右移时<strong>符号位不动、部分积最高位保持符号</strong>（算术右移）。<br/>③ 运算次数 = 数值位数（4位小数做4次"操作+右移"）。<br/>④ 原码一位乘法 vs Booth：原码要单独处理符号、先算绝对值；Booth直接对补码运算，符号融入过程中，不需最后调符号。</p>
</div>

<h3 class="sub">四、定点除法</h3>
<p>除法 = 反复"试商、减除数、移位"。难点是<strong>余数可能为负</strong>，需要恢复或调整。</p>

<h4 class="sub">1. 原码恢复余数法</h4>
<ol class="fancy">
  <li>余数 = 被除数 − 除数。</li>
  <li>若余数≥0：商上1，余数左移一位，继续减除数。</li>
  <li>若余数<0：商上0，<strong>把余数恢复</strong>（加上除数）回去，再左移一位，继续。</li>
</ol>
<p>缺点：余数为负时要"恢复"（加回除数），多一次加法，效率低。</p>

<h4 class="sub">2. 原码加减交替法（不恢复余数法）——改进版</h4>
<p>思想：<strong>余数为负时，下一步直接用"左移后加除数"代替"恢复+左移+减"</strong>，省掉恢复步骤。规则：</p>
<ul class="fancy">
  <li>余数为正：商上1，余数左移一位，<strong>减</strong>除数。</li>
  <li>余数为负：商上0，余数左移一位，<strong>加</strong>除数。</li>
  <li>最后一步不左移，若余数为负再加一次除数修正。</li>
</ul>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">加减交替法：x=+0.1011，y=+0.1101，求 x÷y（数值4位，约定被除数绝对值&lt;除数避免商溢出）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">|x|=0.1011，|y|=0.1101，[−y]=1.0011（补码）。余数R初值=0.1011。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">R−y = 0.1011+1.0011=1.1110（负）→ 商0，R左移=1.1100，+y：1.1100+0.1101=0.1001（正）→ 商1，左移=1.0010，−y：1.0010+1.0011=0.0101（正）→ 商1，左移=0.1010，−y：0.1010+1.0011=1.1101（负）→ 商0，左移=1.1010，+y：1.1010+0.1101=0.0111（正）→ 商1</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">商依次得：0 1 1 0 1 → 商=0.1101，余数修正（负则加y）：余数0.0111为正。符号位：0⊕0=0。</div></div>
  <div class="answer">x÷y ≈ 0.1101（余数0.0111×2⁻⁴）。验证：0.1011÷0.1101=0.8125÷0.8125=1≈0.1101=0.8125？本题数值取巧（被除数和除数接近），商≈1，0.1101=0.8125接近。实际考试用表格逐步写清楚。</div>
</div>

<div class="callout key">
  <span class="callout-title">除法考点总结</span>
  <p>① 恢复余数法：余数为负要"恢复"；加减交替法：余数为负"左移加除数"、为正"左移减除数"——<strong>省恢复</strong>。<br/>② 除法要防止<strong>商溢出</strong>：要求 |被除数| &lt; |除数|，否则商超过1位小数范围。<br/>③ 符号位单独异或处理（原码除法）。<br/>④ 阵列乘法器/除法器：用并行硬件加速，多位同时运算，速度远快于逐位算法。</p>
</div>

<h4 class="sub">恢复余数法 vs 加减交替法：差在哪一步？</h4>
<p>两者的<strong>区别只在于"余数为负时"的处理方式</strong>：</p>
<table class="cmp">
  <tr><th>步骤</th><th>恢复余数法</th><th>加减交替法（不恢复）</th></tr>
  <tr><td>余数≥0</td><td>商1，左移，减除数</td><td>商1，左移，减除数</td></tr>
  <tr><td>余数&lt;0</td><td>商0，<strong>先恢复</strong>（+除数）再左移再减除数</td><td>商0，<strong>直接</strong>左移再加除数</td></tr>
  <tr><td>加减次数</td><td>最坏是交替法的约2倍</td><td>每步固定一次加减</td></tr>
</table>
<p>为什么"余数负时左移加除数"等价于"恢复后左移减除数"？数学推导：设余数为负 R&lt;0。<br/>恢复法：R' = (R + D)·2 − D = 2R + 2D − D = 2R + D<br/>交替法：R'' = 2R + D<br/>两者结果完全相同！所以交替法直接用 2R+D 一步到位，省掉了"先加D恢复、再左移、再减D"中的冗余步骤。这就是"不恢复余数法"的精髓——不是不处理负余数，而是<strong>把它融合进下一步的加法里</strong>。</p>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">用恢复余数法重做：x=+0.1011，y=+0.1101，求商（对比两种算法步数）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">R=0.1011，[−y]补=1.0011。<br/>R−y = 0.1011+1.0011=1.1110（负）→ 商0，<strong>恢复</strong>：R=1.1110+0.1101=0.1011，左移=1.0110，−y：1.0110+1.0011=0.1001（正）→ 商1，左移=1.0010，−y：1.0010+1.0011=0.0101（正）→ 商1，左移=0.1010，−y：0.1010+1.0011=1.1101（负）→ 商0，恢复：R=1.1101+0.1101=0.1010，左移=1.0100，−y：1.0100+1.0011=0.0111（正）→ 商1</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">商 = 0.1101（4位），共5次减法+2次恢复加法 = 7次运算。加减交替法只需5次加减（每步一次）。</div></div>
  <div class="answer">恢复余数法比加减交替法多了"恢复"步骤（本例多2次加法），位数越多浪费越大——所以实际硬件用加减交替法。</div>
</div>

<h4 class="sub">阵列乘法器：用空间换时间</h4>
<p>逐位乘法（原码一位乘法）做 n 位乘法要 n 次累加-移位，很慢。<strong>阵列乘法器</strong>把 n×n 个"与门+加法器"排成二维阵列，<strong>所有部分积同时形成、同时累加</strong>，只需约 log 级（或常数级）延迟。代价是电路面积随 n² 增长。现代CPU的乘法器都是阵列结构（或改进的Wallace树）。</p>
      `,
    },

    /* ============== 2.5 浮点数 ============== */
    {
      id: "sec-float",
      num: "2.5",
      title: "浮点数的表示与运算",
      kicker: "核心重点",
      lead: "定点数的范围太小（8位只能到±128），无法表示天文数字和微观数值。浮点数用“科学计数法”的思路，用指数撑大范围。IEEE 754是必须拿下的硬考点。",
      body: `
<h3 class="sub">一、为什么需要浮点数</h3>
<p>定点数小数点的位置固定，位数固定，表示范围就被锁死了（如8位定点最大±128）。但现实中的数有 6.02×10²³ 这样的天文数字，也有 1.6×10⁻¹⁹ 这样的微观数值。<strong>浮点数</strong>把数表示成"尾数×基数^阶码"（类似科学计数法），用<strong>阶码</strong>控制小数点的浮动，从而用有限的位数覆盖极大的范围。</p>

<div class="callout key">
  <span class="callout-title">浮点数的格式（通俗类比）</span>
  <p>浮点数 = <strong>尾数 × 基数^阶码</strong>，就像科学计数法 6.02×10²³：<strong>6.02</strong>是尾数（有效数字），<strong>10</strong>是基数（计算机用2），<strong>23</strong>是阶码（指数）。<br/>• <strong>阶码</strong>（指数部分）：决定数的<strong>范围</strong>（小数点浮动多少位）。<br/>• <strong>尾数</strong>：决定数的<strong>精度</strong>（有多少位有效数字）。</p>
</div>

<div class="figure">
  <svg viewBox="0 0 580 100" width="580" height="100" xmlns="http://www.w3.org/2000/svg">
    <text x="290" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">浮点数一般格式</text>
    <g font-size="12">
      <rect x="30" y="35" width="120" height="40" fill="#fbe6e6" stroke="#d04444"/><text x="90" y="60" text-anchor="middle" fill="#d04444" font-weight="700">阶符</text>
      <rect x="150" y="35" width="150" height="40" fill="#fdeee2" stroke="#e8783a"/><text x="225" y="60" text-anchor="middle" fill="#cf6428" font-weight="700">阶码（指数）</text>
      <rect x="300" y="35" width="120" height="40" fill="#e3f6ec" stroke="#1f9d63"/><text x="360" y="60" text-anchor="middle" fill="#1f9d63" font-weight="700">数符</text>
      <rect x="420" y="35" width="130" height="40" fill="#e9ecfb" stroke="#2b3a8c"/><text x="485" y="60" text-anchor="middle" fill="#1d2a6b" font-weight="700">尾数（数值）</text>
    </g>
    <text x="290" y="90" text-anchor="middle" font-size="10" fill="#8b93a7">数 = (−1)^数符 × 尾数 × 2^阶码</text>
  </svg>
  <div class="figure-caption">图 2.5.1　浮点数一般格式</div>
</div>

<h3 class="sub">二、IEEE 754 标准（必考）</h3>
<p>IEEE 754 是最通用的浮点标准，定义了几种格式。考研必考<strong>单精度（float，32位）</strong>和<strong>双精度（double，64位）</strong>。</p>

<table class="cmp">
  <tr><th>格式</th><th>总位数</th><th>符号位S</th><th>阶码E</th><th>尾数M（含隐藏位）</th><th>偏置值</th></tr>
  <tr><td>单精度 float</td><td>32</td><td>1</td><td>8</td><td>23（实际24位精度）</td><td>127</td></tr>
  <tr><td>双精度 double</td><td>64</td><td>1</td><td>11</td><td>52（实际53位精度）</td><td>1023</td></tr>
</table>

<div class="figure">
  <svg viewBox="0 0 620 110" width="620" height="110" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">IEEE 754 单精度浮点数格式（32位）</text>
    <g font-size="12">
      <rect x="30" y="35" width="60" height="44" fill="#fbe6e6" stroke="#d04444"/><text x="60" y="58" text-anchor="middle" fill="#d04444" font-weight="700">S</text><text x="60" y="72" text-anchor="middle" font-size="9" fill="#5a6478">符号1位</text>
      <rect x="90" y="35" width="150" height="44" fill="#fdeee2" stroke="#e8783a"/><text x="165" y="58" text-anchor="middle" fill="#cf6428" font-weight="700">阶码 E</text><text x="165" y="72" text-anchor="middle" font-size="9" fill="#5a6478">8位，移码(偏置127)</text>
      <rect x="240" y="35" width="350" height="44" fill="#e9ecfb" stroke="#2b3a8c"/><text x="415" y="58" text-anchor="middle" fill="#1d2a6b" font-weight="700">尾数 M（23位，隐含最高位1）</text><text x="415" y="72" text-anchor="middle" font-size="9" fill="#5a6478">实际精度24位</text>
    </g>
    <text x="310" y="100" text-anchor="middle" font-size="10" fill="#8b93a7">真值 = (−1)^S × (1.M) × 2^(E−127)</text>
  </svg>
  <div class="figure-caption">图 2.5.2　IEEE 754 单精度格式</div>
</div>

<h4 class="sub">1. 为什么阶码用偏置127而不是128？</h4>
<p>阶码 E 用<strong>移码</strong>表示，真值阶 = E − 偏置。8位阶码范围 0~255，若偏置128，则真值阶范围 −128~127；若偏置127，真值阶范围 −127~128。<strong>但 8 位全0（E=0）和全1（E=255）被保留用于表示特殊值</strong>（0、∞、NaN），所以规格化数的阶码范围是 1~254，真值阶 = E−127 ∈ [−126, 127]。这正是选择127的原因——让规格化数的阶码覆盖最对称的范围，同时把边界的特殊值留给全0/全1。</p>

<h4 class="sub">2. 为什么尾数可以隐藏最高位1？</h4>
<p>规格化要求尾数最高位为1（即 1.M 形式），比如 1.0101×2³。<strong>最高位的1是必然存在的，不用存</strong>——省下1位提高精度！这就是"隐藏位"技巧：23位尾数字段实际表示24位精度。<br/>只有<strong>非规格化数</strong>（阶码全0，表示接近0的极小值）才没有这个隐含的1，此时尾数表示 0.M。</p>

<h4 class="sub">3. 规格化数的表示范围（单精度）</h4>
<ul class="fancy">
  <li>最小正规格化数：E=1，M全0 → 1.0 × 2^(1−127) = <strong>2⁻¹²⁶</strong> ≈ 1.18×10⁻³⁸。</li>
  <li>最大正规格化数：E=254，M全1 → (1.111…1)×2^(254−127) ≈ (2−2⁻²³)×2¹²⁷ ≈ <strong>3.4×10³⁸</strong>。</li>
</ul>

<h4 class="sub">4. 特殊值（必考）</h4>
<table class="cmp">
  <tr><th>情况</th><th>含义</th></tr>
  <tr><td>E=0，M=0</td><td>±0（符号位区分正负零）</td></tr>
  <tr><td>E=255，M=0</td><td>±∞（无穷大，溢出结果）</td></tr>
  <tr><td>E=255，M≠0</td><td>NaN（非数，如0/0、√负数的结果）</td></tr>
  <tr><td>E=0，M≠0</td><td>非规格化数（次正规数），表示接近0的极小值</td></tr>
</table>

<h4 class="sub">5. 十进制 → IEEE 754 单精度（完整例题）</h4>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">把十进制数 −8.25 转换为 IEEE 754 单精度浮点数（十六进制表示）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">符号位：负数 → S = <strong>1</strong>。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">转二进制：8 = 1000₂，0.25 = 0.01₂（0.25×2=0.5取0，0.5×2=1.0取1）。所以 8.25 = <strong>1000.01₂</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">规格化：1000.01 = <strong>1.00001 × 2³</strong>（小数点左移3位）。尾数（去掉隐含1）：00001。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">阶码：真值阶=3，E = 3 + 127 = <strong>130</strong> = 10000010₂。</div></div>
  <div class="step"><div class="step-num">5</div><div class="step-body">拼装：S(1) E(8) M(23) = 1 10000010 00001000000000000000000</div></div>
  <div class="step"><div class="step-num">6</div><div class="step-body">按4位分组转十六进制：1100 0001 0000 0100 0000 0000 0000 0000 = <strong>0xC1040000</strong></div></div>
  <div class="answer">−8.25 的 IEEE 754 单精度为 0xC1040000。</div>
</div>

<h4 class="sub">6. IEEE 754 → 十进制（完整例题）</h4>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">IEEE 754 单精度数 0x3F800000 表示的十进制数是多少？</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">0x3F800000 = 0011 1111 1000 0000 0000 0000 0000 0000<br/>S=0（正），E=01111111=127，M=000…0（23位全0）。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">真值 = (−1)⁰ × (1.M) × 2^(E−127) = 1 × 1.0 × 2⁰ = <strong>1.0</strong>。</div></div>
  <div class="answer">0x3F800000 就是 1.0（float中1.0的标准编码，可当记忆锚点）。</div>
</div>

<h3 class="sub">三、浮点数加减法：五步走（必考大题）</h3>
<p>浮点数不能直接按位加减（阶码不同，尾数不能直接运算），必须五步：</p>
<ol class="fancy">
  <li><strong>对阶</strong>：<strong>小阶向大阶看齐</strong>，阶码小的尾数右移（位数差），直到两数阶码相等。为什么不能大向小？因为<strong>大阶尾数左移会丢掉高位有效数字</strong>，误差更大；小阶右移丢的是低位，损失小。</li>
  <li><strong>尾数求和/差</strong>：尾数按定点补码加减。</li>
  <li><strong>规格化</strong>：结果若非规格化（尾数最高位不为1），左规（尾数左移、阶码减）或右规（尾数右移、阶码加，当尾数溢出时）。</li>
  <li><strong>舍入</strong>：右移丢弃的位要处理：0舍1入法（丢的最高位为1则尾数加1）、就近偶数舍入（IEEE默认）。</li>
  <li><strong>溢出判断</strong>：<strong>阶码</strong>溢出才叫浮点溢出（上溢→∞、下溢→0），尾数溢出不算（通过右规解决）。</li>
</ol>

<div class="figure">
  <svg viewBox="0 0 560 200" width="560" height="200" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="22" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">浮点数加减五步流程</text>
    <g font-size="12">
      <rect x="30" y="40" width="100" height="34" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/><text x="80" y="61" text-anchor="middle" fill="#1d2a6b">① 对阶</text>
      <rect x="160" y="40" width="100" height="34" rx="6" fill="#fdeee2" stroke="#e8783a"/><text x="210" y="61" text-anchor="middle" fill="#cf6428">② 尾数加减</text>
      <rect x="290" y="40" width="100" height="34" rx="6" fill="#e3f6ec" stroke="#1f9d63"/><text x="340" y="61" text-anchor="middle" fill="#1f9d63">③ 规格化</text>
      <rect x="420" y="40" width="100" height="34" rx="6" fill="#fbf2dc" stroke="#c98a1e"/><text x="470" y="61" text-anchor="middle" fill="#c98a1e">④ 舍入</text>
      <rect x="400" y="100" width="130" height="34" rx="6" fill="#fbe6e6" stroke="#d04444"/><text x="465" y="121" text-anchor="middle" fill="#d04444">⑤ 溢出判断</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5" fill="none">
      <line x1="130" y1="57" x2="158" y2="57"/><line x1="260" y1="57" x2="288" y2="57"/><line x1="390" y1="57" x2="418" y2="57"/>
      <path d="M470,74 C470,90 465,98 465,98"/>
    </g>
    <text x="280" y="160" text-anchor="middle" font-size="10" fill="#8b93a7">小阶向大阶看齐：阶差n → 小阶尾数右移n位</text>
    <text x="280" y="185" text-anchor="middle" font-size="10" fill="#8b93a7">溢出看阶码：阶码上溢→±∞，阶码下溢→±0</text>
  </svg>
  <div class="figure-caption">图 2.5.3　浮点数加减法五步流程</div>
</div>

<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">浮点数加法：x = 0.1101×2⁰¹，y = 0.1011×2¹¹（阶码2位、尾数4位补码，均规格化），求 x+y。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">对阶：阶码差 = 3−1 = 2，小阶（x）尾数右移2位：x = 0.0011 01（丢低位）→ 0.0011×2¹¹。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">尾数相加：0.0011 + 0.1011 = <strong>0.1110</strong>。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">规格化：0.1110 最高位已是1（规格化要求尾数在 [0.5,1) 或补码为 0.1…），无需调整。若得 0.0111 则左规一位（尾数左移、阶码减1）。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">舍入与溢出：本例无舍入、阶码未溢出。</div></div>
  <div class="answer">x+y = 0.1110×2¹¹。验证：0.8125×2 + 0.6875×8 = 1.625+5.5 = 7.125 = 0.1110×8 = 7.0？0.1110×8=7.0，对阶时x右移丢了低位（0.1101×2→0.001101×8，取4位0.0011→0.0011×8=0.875×8=7）与精确7.125有误差——这正是"对阶丢精度"的体现，考试按给定位数算即可。</div>
</div>

<h3 class="sub">四、浮点数的精度问题：为什么 0.1 + 0.2 ≠ 0.3</h3>
<p>0.1 和 0.2 在二进制中都是<strong>无限循环小数</strong>（无法精确表示），只能近似存储；两个近似值相加，误差累积，得到的近似结果与 0.3 的近似值不相等。所以编程中判断浮点数相等要用"误差范围"而不是"=="。这是 IEEE 754 的固有局限，也是"计算机组成原理"与"程序设计"的衔接考点。</p>

<div class="callout warn">
  <span class="callout-title">浮点考点陷阱</span>
  <p>① 对阶必须<strong>小阶向大阶看齐</strong>，方向反了就是错的。<br/>② 规格化后要检查尾数溢出：尾数溢出（如 1.1111+0.0001=10.0000）要<strong>右规</strong>（右移1位、阶码+1），不是直接报错。<br/>③ <strong>浮点溢出看阶码</strong>：阶码超出范围才溢出；尾数溢出通过右规解决。<br/>④ 舍入的"0舍1入"与 IEEE 默认的"就近偶数舍入"规则不同，看清题目要求。<br/>⑤ 偏置值127别记成128；隐含的1别忘（1.M）。</p>
</div>

<h3 class="sub">五、双精度转换完整例题</h3>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">把十进制数 3.5 转换为 IEEE 754 双精度（十六进制表示）。</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">S=0（正）。3 = 11₂，0.5 = 0.1₂，所以 3.5 = 11.1₂。</div></div>
  <div class="step"><div class="step-num">2</div><div class="step-body">规格化：11.1 = <strong>1.11 × 2¹</strong>，尾数字段 = 11 后补0到52位。</div></div>
  <div class="step"><div class="step-num">3</div><div class="step-body">阶码：真值阶=1，E = 1 + 1023 = <strong>1024</strong> = 10000000000₂（11位）。</div></div>
  <div class="step"><div class="step-num">4</div><div class="step-body">拼装：S(1) + E(11) + M(52) = 0 10000000000 1100…0（共64位）<br/>按16位一组转十六进制：0100 0000 0000 1100 0000 0000 0000 0000 0000… = <strong>0x400C000000000000</strong>。</div></div>
  <div class="answer">3.5 的双精度 IEEE 754 为 0x400C000000000000（双精度偏置1023、尾数52位，注意与单精度格式不同）。</div>
</div>

<h3 class="sub">六、非规格化数（次正规数）：为什么需要它？</h3>
<p>规格化数的最小值是 2⁻¹²⁶（单精度），比它更小的数（如 10⁻⁴⁵）怎么办？若直接下溢为0，会丢失精度。<strong>非规格化数</strong>（E=0，M≠0）去掉了隐含的1，表示 <strong>0.M × 2⁻¹²⁶</strong>（固定最小阶），能表示 2⁻¹⁴⁹ 这么小的数，把"下溢的悬崖"变成了"逐渐变稀疏的斜坡"，保证精度平滑过渡。<br/>代价：非规格化数的运算更慢（硬件处理特殊路径），且精度较低（有效位数随M变小而减少）。</p>

<h3 class="sub">七、浮点数的精度与误差（必懂概念）</h3>
<ul class="fancy">
  <li><strong>精度由尾数位数决定</strong>：单精度约7位十进制有效数字，双精度约15~16位。</li>
  <li><strong>相对误差</strong>：浮点数相邻两个可表示数之间的间隔，随数的大小变化（大数的间隔大）——所以大数+小数可能"加不动"（小数的变化被舍入吞掉），这就是"大数吃小数"现象。</li>
  <li><strong>为什么 0.1+0.2≠0.3</strong>：0.1、0.2、0.3 在二进制都是无限循环小数，存储即近似；0.1+0.2 的近似结果与 0.3 的近似值不同。编程中判断浮点相等应比较 |a−b| &lt; ε（误差容限）。</li>
</ul>
<div class="callout key">
  <span class="callout-title">浮点 vs 定点一句话总结</span>
  <p><strong>定点数</strong>：范围小、精度均匀、运算简单（加减乘除规则统一）。<br/><strong>浮点数</strong>：范围大、精度不匀（大数间隔大）、运算复杂（对阶/规格化/舍入）。<br/>考试常问"某数用定点还是浮点好"：范围需求大→浮点；范围小但要求运算快且均匀精度→定点。</p>
</div>
      `,
    },

    /* ============== 2.6 算术逻辑单元ALU ============== */
    {
      id: "sec-alu",
      num: "2.6",
      title: "算术逻辑单元 ALU",
      kicker: "硬件基础",
      lead: "ALU是CPU中干“算数活”的部件。从半加器到全加器再到先行进位加法器，一路解决“进位慢”的问题——这是理解CPU速度的钥匙。",
      body: `
<h3 class="sub">一、半加器：只会算"一位加法"</h3>
<p><strong>半加器</strong>只能做两个一位二进制数的相加，<strong>不考虑低位来的进位</strong>。输入 A、B，输出和 S 与进位 C：</p>
<div class="figure">
  <svg viewBox="0 0 560 130" width="560" height="130" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">半加器：S = A⊕B，C = A·B</text>
    <g font-size="12">
      <rect x="220" y="45" width="90" height="50" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/><text x="265" y="75" text-anchor="middle" fill="#1d2a6b" font-weight="700">HA</text>
      <text x="190" y="75" text-anchor="middle" fill="#d04444">A</text>
      <text x="190" y="92" text-anchor="middle" fill="#d04444">B</text>
      <text x="345" y="65" text-anchor="middle" fill="#1f9d63">S</text>
      <text x="345" y="92" text-anchor="middle" fill="#e8783a">C</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5">
      <line x1="205" y1="70" x2="218" y2="65"/><line x1="205" y1="87" x2="218" y2="85"/>
      <line x1="310" y1="62" x2="330" y2="62"/><line x1="310" y1="82" x2="330" y2="88"/>
    </g>
    <text x="60" y="60" font-size="11" fill="#1f2430">真值表：<br/>0+0→S0 C0<br/>0+1→S1 C0<br/>1+0→S1 C0<br/>1+1→S0 C1</text>
  </svg>
  <div class="figure-caption">图 2.6.1　半加器</div>
</div>
<p>逻辑表达式：<strong>S = A⊕B</strong>（异或：相异为1），<strong>C = A·B</strong>（与：全1才1）。用异或门和与门即可实现。</p>

<h3 class="sub">二、全加器：考虑低位进位的"完整加法"</h3>
<p>多位加法时，每一位的运算都要考虑<strong>低一位传来的进位 Cin</strong>，所以真正的加法单元是<strong>全加器</strong>。输入 A、B、Cin，输出 S、Cout：</p>
<div class="figure">
  <svg viewBox="0 0 560 150" width="560" height="150" xmlns="http://www.w3.org/2000/svg">
    <text x="280" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">全加器：考虑低位进位Cin</text>
    <g font-size="12">
      <rect x="220" y="45" width="90" height="55" rx="8" fill="#e9ecfb" stroke="#2b3a8c"/><text x="265" y="78" text-anchor="middle" fill="#1d2a6b" font-weight="700">FA</text>
      <text x="180" y="60" text-anchor="middle" fill="#d04444">A</text>
      <text x="180" y="80" text-anchor="middle" fill="#d04444">B</text>
      <text x="180" y="100" text-anchor="middle" fill="#c98a1e">Cin</text>
      <text x="350" y="65" text-anchor="middle" fill="#1f9d63">S</text>
      <text x="350" y="95" text-anchor="middle" fill="#e8783a">Cout</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5">
      <line x1="195" y1="55" x2="218" y2="60"/><line x1="195" y1="75" x2="218" y2="75"/><line x1="195" y1="95" x2="218" y2="92"/>
      <line x1="310" y1="62" x2="335" y2="62"/><line x1="310" y1="90" x2="335" y2="90"/>
    </g>
    <text x="60" y="60" font-size="11" fill="#1f2430">逻辑表达式：<br/>S = A⊕B⊕Cin<br/>Cout = AB + (A⊕B)Cin</text>
  </svg>
  <div class="figure-caption">图 2.6.2　全加器</div>
</div>

<h3 class="sub">三、串行进位加法器：简单但慢</h3>
<p>把 n 个全加器<strong>串联</strong>，低位全加器的进位 Cout 作为高位全加器的 Cin：这就是<strong>串行进位（行波进位）加法器</strong>。</p>
<div class="figure">
  <svg viewBox="0 0 600 90" width="600" height="90" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="12" fill="#1d2a6b" font-weight="700">串行进位：进位逐级"传播"，最慢要等 n 级</text>
    <g font-size="11">
      <rect x="50" y="35" width="70" height="36" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="85" y="58" text-anchor="middle" fill="#1d2a6b">FA₀</text>
      <rect x="150" y="35" width="70" height="36" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="185" y="58" text-anchor="middle" fill="#1d2a6b">FA₁</text>
      <rect x="250" y="35" width="70" height="36" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="285" y="58" text-anchor="middle" fill="#1d2a6b">FA₂</text>
      <rect x="350" y="35" width="70" height="36" rx="5" fill="#f8f9fc" stroke="#8b93a7"/><text x="385" y="58" text-anchor="middle" fill="#5a6478">…</text>
      <rect x="450" y="35" width="70" height="36" rx="5" fill="#e9ecfb" stroke="#2b3a8c"/><text x="485" y="58" text-anchor="middle" fill="#1d2a6b">FAₙ₋₁</text>
    </g>
    <g stroke="#d04444" stroke-width="2" fill="none">
      <line x1="120" y1="53" x2="148" y2="53"/><polygon points="148,53 142,49 142,57" fill="#d04444"/>
      <line x1="220" y1="53" x2="248" y2="53"/><polygon points="248,53 242,49 242,57" fill="#d04444"/>
      <line x1="320" y1="53" x2="348" y2="53"/><polygon points="348,53 342,49 342,57" fill="#d04444"/>
      <line x1="420" y1="53" x2="448" y2="53"/><polygon points="448,53 442,49 442,57" fill="#d04444"/>
    </g>
    <text x="300" y="80" text-anchor="middle" font-size="10" fill="#d04444">进位链：C0→C1→…→Cn，总延迟 = n × 单级进位延迟</text>
  </svg>
  <div class="figure-caption">图 2.6.3　串行进位加法器</div>
</div>
<p><strong>致命缺点</strong>：高位的运算必须等低位的进位算出来，进位像水波一样<strong>逐级传播</strong>。n 位加法最坏要等 n 级进位延迟，位数越多越慢。32位加法器若每位进位延迟 2 个门延迟，总共 64 个门延迟——太慢了。</p>

<h3 class="sub">四、先行进位（超前进位）加法器：并行算出所有进位</h3>
<p>思路：<strong>不等待低位的进位"传上来"，而是根据 A、B 直接预测每一位的进位</strong>。定义两个信号：</p>
<div class="callout key">
  <span class="callout-title">两个核心信号</span>
  <p><strong>进位生成信号 Gᵢ = Aᵢ·Bᵢ</strong>：这一位自身"必产生进位"（A、B都是1）。<br/><strong>进位传播信号 Pᵢ = Aᵢ⊕Bᵢ</strong>：这一位能把低位进位"传过去"（A、B有一个是1，来的进位继续前进）。<br/>第 i 位的进位：<strong>Cᵢ = Gᵢ + Pᵢ·Cᵢ₋₁</strong>（要么自己产生，要么把低位进位传过来）。</p>
</div>
<p>把 Cᵢ₋₁ 递推展开，就能<strong>只用 A、B（和最低进位C₀）直接算出所有进位</strong>，完全不需要等待低位：</p>
<div class="solution">
  <div class="step"><div class="step-num">推导</div><div class="step-body">C₁ = G₁ + P₁·C₀<br/>C₂ = G₂ + P₂·C₁ = G₂ + P₂G₁ + P₂P₁C₀<br/>C₃ = G₃ + P₃G₂ + P₃P₂G₁ + P₃P₂P₁C₀<br/>C₄ = G₄ + P₄G₃ + P₄P₃G₂ + P₄P₃P₂G₁ + P₄P₃P₂P₁C₀</div></div>
  <div class="step"><div class="step-num">1</div><div class="step-body">每个进位都是"若干个与门 + 一个或门"的组合逻辑，<strong>所有进位同时算出来</strong>，只需固定的两三级门延迟，与位数 n 无关！</div></div>
  <div class="answer">先行进位把 n 级串行进位延迟变成固定延迟，速度大幅提升——但电路复杂度和门数量随位数急剧增长。</div>
</div>

<div class="figure">
  <svg viewBox="0 0 600 140" width="600" height="140" xmlns="http://www.w3.org/2000/svg">
    <text x="300" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">先行进位：进位并行产生，与位数无关</text>
    <g font-size="11">
      <rect x="40" y="40" width="120" height="40" rx="6" fill="#e9ecfb" stroke="#2b3a8c"/><text x="100" y="60" text-anchor="middle" fill="#1d2a6b">G₀P₀</text><text x="100" y="74" text-anchor="middle" font-size="9" fill="#5a6478">由 A₀B₀ 生成</text>
      <rect x="40" y="90" width="120" height="36" rx="6" fill="#f8f9fc" stroke="#8b93a7"/><text x="100" y="113" text-anchor="middle" fill="#5a6478">先行进位网络</text>
      <rect x="230" y="55" width="90" height="40" rx="6" fill="#e3f6ec" stroke="#1f9d63"/><text x="275" y="80" text-anchor="middle" fill="#1f9d63">C₁C₂C₃…</text>
      <rect x="360" y="40" width="110" height="40" rx="6" fill="#fdeee2" stroke="#e8783a"/><text x="415" y="60" text-anchor="middle" fill="#cf6428">同时产生</text><text x="415" y="74" text-anchor="middle" font-size="9" fill="#5a6478">所有进位</text>
    </g>
    <g stroke="#5a6478" stroke-width="1.5">
      <line x1="160" y1="60" x2="215" y2="70"/><line x1="160" y1="105" x2="215" y2="90"/>
      <line x1="320" y1="75" x2="358" y2="68"/>
    </g>
  </svg>
  <div class="figure-caption">图 2.6.4　先行进位加法器结构</div>
</div>

<p>位数很大时（如32位），一次展开电路爆炸，所以采用<strong>分组先行进位</strong>：把加法器分成若干组，组内先行进位，组间串行（单级）或组间也先行进位（多级）。这是现代CPU加法器的基本结构。</p>

<h3 class="sub">五、ALU 的组成</h3>
<p><strong>ALU（算术逻辑单元）</strong> = 运算部件（加法器、移位器等）+ <strong>多路选择器</strong>（选哪个操作数/哪条运算通路）+ 标志位产生电路（CF、ZF、SF、OF）。它通过<strong>控制信号（操作码）</strong>选择执行哪种运算（加、减、与、或、非、异或、移位…）。</p>
<ul class="fancy">
  <li><strong>CF（进位/借位标志）</strong>：无符号数运算的进位/借位。</li>
  <li><strong>ZF（零标志）</strong>：结果是否为0。</li>
  <li><strong>SF（符号标志）</strong>：结果符号位。</li>
  <li><strong>OF（溢出标志）</strong>：有符号数是否溢出（Cₙ⊕Cₙ₋₁）。</li>
</ul>
<div class="callout warn">
  <span class="callout-title">ALU 是组合逻辑，不能存数据</span>
  <p>ALU 本身<strong>没有存储能力</strong>（输出随输入立即变化），所以运算器的输入输出端都要配<strong>暂存器</strong>（如Y、Z），由时钟控制何时锁存结果。这也是下一节"总线结构决定运算节拍"的原因。</p>
</div>
      `,
    },

    /* ============== 2.7 运算器组织 ============== */
    {
      id: "sec-datapath-op",
      num: "2.7",
      title: "运算器组织与数据通路",
      kicker: "承上启下",
      lead: "运算器内部数据怎么流动，取决于总线结构。单总线、双总线、三总线决定了ALU做一次运算要几拍——这和第五章CPU数据通路一脉相承。",
      body: `
<h3 class="sub">一、运算器的组成</h3>
<p>运算器由 <strong>ALU + 通用寄存器组 + 暂存器（Y、Z等）+ 移位器 + 标志寄存器PSW</strong> 组成。数据在 ALU 和寄存器之间流动，由总线连接。</p>

<h3 class="sub">二、单总线结构：简单但慢（ALU运算需3拍）</h3>
<p>所有部件连在<strong>一条内部总线</strong>上，任一时刻只有一个部件能向总线输出。ALU 不能直接连总线（无存储），所以：</p>
<ol class="fancy">
  <li>拍1：操作数1 → <strong>Y暂存器</strong>（如 R1→Y）。</li>
  <li>拍2：操作数2上总线，ALU 运算 → <strong>Z暂存器</strong>（如 Y+R2→Z）。</li>
  <li>拍3：Z → 目标寄存器（如 Z→R3）。</li>
</ol>
<p>为什么不能省？单总线上同一时刻只能有一个数据流动，R1 和 R2 无法同时送上总线，必须先暂存一个。所以<strong>单总线 ALU 运算固定3拍</strong>。</p>

<h3 class="sub">三、双总线结构：2拍</h3>
<p>有<strong>两条总线</strong>，两个操作数可以<strong>同时</strong>分别从两条总线进入 ALU，运算结果经暂存器再送总线：<br/>拍1：R1、R2 分别经总线1、总线2 → ALU 运算 → Z暂存器。<br/>拍2：Z → 总线 → 目标寄存器。<br/>只需 <strong>2拍</strong>（结果仍需 Z 暂存，因为 ALU 输出要稳定后才能上总线）。</p>

<h3 class="sub">四、三总线结构：1拍（最快）</h3>
<p>两条输入总线 + 一条输出总线：<br/>拍1：R1→总线A、R2→总线B 同时进 ALU，结果经<strong>输出总线</strong>直接送目标寄存器（或经Z暂存）。<br/>只需 <strong>1拍</strong>。</p>

<div class="figure">
  <svg viewBox="0 0 620 190" width="620" height="190" xmlns="http://www.w3.org/2000/svg">
    <text x="310" y="20" text-anchor="middle" font-size="13" fill="#1d2a6b" font-weight="700">单/双/三总线结构与ALU运算节拍对比</text>
    <g font-size="11">
      <!-- 单总线 -->
      <text x="110" y="48" text-anchor="middle" fill="#d04444" font-weight="700">单总线</text>
      <line x1="40" y1="95" x2="180" y2="95" stroke="#2b3a8c" stroke-width="3"/>
      <rect x="45" y="60" width="35" height="26" fill="#e9ecfb" stroke="#2b3a8c"/><text x="62" y="77" text-anchor="middle">R1</text>
      <rect x="90" y="60" width="35" height="26" fill="#e9ecfb" stroke="#2b3a8c"/><text x="107" y="77" text-anchor="middle">R2</text>
      <rect x="60" y="110" width="60" height="26" fill="#e3f6ec" stroke="#1f9d63"/><text x="90" y="127" text-anchor="middle">ALU+Y/Z</text>
      <text x="110" y="160" text-anchor="middle" fill="#d04444" font-weight="700">3拍</text>
      <!-- 双总线 -->
      <text x="310" y="48" text-anchor="middle" fill="#cf6428" font-weight="700">双总线</text>
      <line x1="240" y1="80" x2="380" y2="80" stroke="#2b3a8c" stroke-width="3"/>
      <line x1="240" y1="95" x2="380" y2="95" stroke="#e8783a" stroke-width="3"/>
      <rect x="245" y="52" width="35" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="262" y="68" text-anchor="middle">R1</text>
      <rect x="290" y="52" width="35" height="24" fill="#e9ecfb" stroke="#2b3a8c"/><text x="307" y="68" text-anchor="middle">R2</text>
      <rect x="260" y="110" width="60" height="26" fill="#e3f6ec" stroke="#1f9d63"/><text x="290" y="127" text-anchor="middle">ALU+Z</text>
      <text x="310" y="160" text-anchor="middle" fill="#cf6428" font-weight="700">2拍</text>
      <!-- 三总线 -->
      <text x="510" y="48" text-anchor="middle" fill="#1f9d63" font-weight="700">三总线</text>
      <line x1="440" y1="70" x2="580" y2="70" stroke="#2b3a8c" stroke-width="3"/>
      <line x1="440" y1="85" x2="580" y2="85" stroke="#e8783a" stroke-width="3"/>
      <line x1="440" y1="100" x2="580" y2="100" stroke="#1f9d63" stroke-width="3"/>
      <rect x="445" y="45" width="35" height="22" fill="#e9ecfb" stroke="#2b3a8c"/><text x="462" y="60" text-anchor="middle">R1</text>
      <rect x="490" y="45" width="35" height="22" fill="#e9ecfb" stroke="#2b3a8c"/><text x="507" y="60" text-anchor="middle">R2</text>
      <rect x="460" y="112" width="60" height="26" fill="#e3f6ec" stroke="#1f9d63"/><text x="490" y="129" text-anchor="middle">ALU</text>
      <text x="510" y="160" text-anchor="middle" fill="#1f9d63" font-weight="700">1拍</text>
    </g>
  </svg>
  <div class="figure-caption">图 2.7.1　单/双/三总线结构与节拍对比</div>
</div>

<table class="cmp">
  <tr><th>结构</th><th>总线数</th><th>ALU运算节拍</th><th>特点</th></tr>
  <tr><td>单总线</td><td>1</td><td>3拍</td><td>最简单，部件少，最慢</td></tr>
  <tr><td>双总线</td><td>2</td><td>2拍</td><td>较复杂，较快</td></tr>
  <tr><td>三总线</td><td>3</td><td>1拍</td><td>最复杂，最快</td></tr>
</table>

<div class="callout key">
  <span class="callout-title">本章与第五章的衔接</span>
  <p>本章的运算器数据通路就是<strong>第五章CPU数据通路</strong>的运算器部分。第五章会讲整个CPU（含控制器）如何取指、译码、执行，届时"ADD R0,R1"在单总线数据通路上要3个执行节拍的例子会再次出现。<strong>先吃透本章的3/2/1拍，第五章的指令执行流程就顺理成章。</strong></p>
</div>

<div class="callout exam">
  <span class="callout-title">本章复习脉络</span>
  <p>第二章是一条主线：<strong>数怎么表示（2.1编码、2.2定点、2.5浮点）→ 数怎么运算（2.3加减、2.4乘除）→ 用什么电路算（2.6 ALU）→ 数据怎么流动（2.7数据通路）</strong>。补码是核心中的核心，浮点IEEE 754和Booth算法是两大难点，务必结合例题反复练习。</p>
</div>
      `,
    },
  ],
}, { quiz: {
  questions: [
    /* ---- 2.1 数制与编码 ---- */
    {
      type: "choice", sec: "sec-numcode",
      q: "十进制数 45.75 转换为二进制数为？",
      options: ["101101.11", "101101.011", "101101.001", "110101.11"],
      answer: 0,
      explain: "整数 45：除2取余得 101101。小数 0.75：乘2取整 0.75×2=1.5取1，0.5×2=1.0取1 → .11。故 45.75 = (101101.11)₂。"
    },
    {
      type: "choice", sec: "sec-numcode",
      q: "ASCII 码中，数字字符'0'的编码是？",
      options: ["0x00", "0x30 (48)", "0x41 (65)", "0x61 (97)"],
      answer: 1,
      explain: "'0'~'9' 为 48~57（0x30~0x39），'A'~'Z' 为 65~90（0x41~0x5A），'a'~'z' 为 97~122（0x61~0x7A）。数字 0 的 ASCII 码是 0x30 = 48。"
    },
    {
      type: "choice", sec: "sec-numcode",
      q: "采用偶校验，数据 1011 的校验位应为？",
      options: ["0", "1", "取决于校验方式", "无法确定"],
      answer: 1,
      explain: "数据 1011 中有 3 个 1（奇数）。偶校验要求整个码字（数据+校验位）中 1 的个数为偶数，故校验位必须为 1，使总数变为 4（偶数）。奇校验则校验位为 0（3 个 1 已是奇数）。"
    },
    {
      type: "choice", sec: "sec-numcode",
      q: "8 位信息需要多少位海明码校验位才能纠正 1 位错？",
      options: ["3 位", "4 位", "5 位", "8 位"],
      answer: 1,
      explain: "需满足 2^r − 1 ≥ k + r：k=8。r=3：2³−1=7 < 11 不行；r=4：2⁴−1=15 ≥ 12 ✓。故需 4 位校验位（码字共 12 位）。"
    },
    {
      type: "choice", sec: "sec-numcode",
      q: "CRC 校验码生成过程中，信息码 1101、生成多项式 1011（4位），需在信息码后补几个 0？",
      options: ["1 个", "2 个", "3 个", "4 个"],
      answer: 2,
      explain: "补 0 个数 = 生成多项式位数 − 1 = 4 − 1 = 3 个。信息码后补 3 个 0 得到 1101000，再用生成多项式做模 2 除法得 3 位余数作为校验位。"
    },
    {
      type: "tf", sec: "sec-numcode",
      q: "海明码不仅能检错，还能纠错 1 位错。",
      answer: 0,
      explain: "正确。海明码通过多个校验组交叉监督，出错时各组校验结果的二进制组合即为出错位号，能定位并纠正 1 位错误。奇偶校验只能检错不能纠错，CRC 检错强但一般不纠错。"
    },

    /* ---- 2.2 定点数表示 ---- */
    {
      type: "choice", sec: "sec-fixed-rep",
      q: "8 位补码能表示的整数范围是？",
      options: ["−127 ~ +127", "−128 ~ +127", "−128 ~ +128", "0 ~ 255"],
      answer: 1,
      explain: "补码比原码/反码多表示一个最小负数 −2⁷ = −128（编码 10000000），最大正数 +127。故 8 位补码整数范围为 −128 ~ +127。0 的补码唯一。"
    },
    {
      type: "choice", sec: "sec-fixed-rep",
      q: "8 位补码数 11100011 的真值是？",
      options: ["−29", "−93", "227", "−35"],
      answer: 0,
      explain: "符号位 1 为负。求真值：11100011 减 1 得 11100010，取反得 00011101 = 29，故真值为 −29。也可用公式：真值 = −2⁷ + (1100011)₂ = −128 + 99 = −29。"
    },
    {
      type: "choice", sec: "sec-fixed-rep",
      q: "下列关于移码的说法，正确的是？",
      options: [
        "移码 = 原码符号位取反",
        "移码 = 补码符号位取反，其余位相同，编码大小与真值大小顺序一致",
        "移码中 0 有两种表示",
        "移码常用于定点整数运算"
      ],
      answer: 1,
      explain: "移码 [x]移 = 2^(n−1) + x，其编码随真值单调递增（便于比较大小），常用于浮点数阶码。移码与补码关系：符号位取反、其余位相同。移码中 0 唯一（真值 0 的移码 = 1000…0）。"
    },
    {
      type: "choice", sec: "sec-fixed-rep",
      q: "求 −6 的 8 位补码。",
      options: ["10000110", "11111001", "11111010", "11111011"],
      answer: 2,
      explain: "+6 = 00000110，连同符号位取反得 11111001，加 1 得 11111010 = [−6]补。注意 11111001 是 [−6]反（取反未加1），11111011 是 [−5]补，勿混淆。"
    },
    {
      type: "tf", sec: "sec-fixed-rep",
      q: "8 位原码和补码中，0 的表示都唯一。",
      answer: 1,
      explain: "错误。原码中 0 有两种表示（+0=00000000、−0=10000000），反码同样两种。只有补码（和移码）中 0 唯一（00000000）。这正是补码能多表示一个最小负数的原因。"
    },

    /* ---- 2.3 定点数运算（一） ---- */
    {
      type: "choice", sec: "sec-fixed-op1",
      q: "8 位补码 11000000 算术右移一位的结果是？",
      options: ["01100000", "11100000", "10100000", "00100000"],
      answer: 1,
      explain: "补码算术右移补符号位（最高位）。11000000 的符号位是 1，右移后最高位补 1：11100000。这相当于除以 2（−64 ÷ 2 = −32 = 11100000补 ✓）。"
    },
    {
      type: "choice", sec: "sec-fixed-op1",
      q: "8 位补码计算：25 + (−18) = ？",
      options: ["00000111 (+7)", "11111001 (−7)", "00001001 (+9)", "溢出"],
      answer: 0,
      explain: "[25]补=00011001，[−18]补=11101110，相加：00011001+11101110 = 1 00000111，最高位进位丢弃，得 00000111 = +7 ✓。异号相加不会溢出。"
    },
    {
      type: "choice", sec: "sec-fixed-op1",
      q: "8 位补码计算 100 + 60，结果溢出，原因是？",
      options: [
        "符号位进位与数值位进位不同",
        "两个负数相加结果为正",
        "产生了最高位进位",
        "没有溢出"
      ],
      answer: 0,
      explain: "100+60=160 > 127，超出 8 位补码范围。100 的补码 01100100，60 的补码 00111100，相加得 10100000，符号位 0→1。溢出判断：符号位进位 Cₙ=0、最高数值位进位 Cₙ₋₁=1，两者不同 → 溢出。注意“有进位≠溢出”，进位法看的是两个进位是否相同。"
    },
    {
      type: "choice", sec: "sec-fixed-op1",
      q: "用变形补码（双符号位）做加法，结果两个符号位为 01，表示？",
      options: ["无溢出，结果为负", "正溢出", "负溢出", "无溢出，结果为正"],
      answer: 1,
      explain: "变形补码符号位 01 = 正溢出（正数相加太大，结果应为正但超出范围）；10 = 负溢出；00 = 无溢出正；11 = 无溢出负。真实符号位取最高位。"
    },
    {
      type: "tf", sec: "sec-fixed-op1",
      q: "补码加减运算中，符号位必须参与运算。",
      answer: 0,
      explain: "正确。补码运算 [x±y]补 = [x]补 + [±y]补，连同符号位一起按二进制加法运算，最高位进位自然丢弃。这正是补码能把减法变加法的关键。"
    },

    /* ---- 2.4 定点数运算（二） ---- */
    {
      type: "choice", sec: "sec-fixed-op2",
      q: "原码一位乘法中，乘积的符号位如何确定？",
      options: [
        "两数符号位相或",
        "两数符号位异或",
        "乘积符号位恒为正",
        "取被乘数的符号位"
      ],
      answer: 1,
      explain: "原码乘法符号位单独处理：乘积符号 = 被乘数符号 ⊕ 乘数符号（异或）。数值部分按绝对值做无符号乘法（加法+右移迭代 n 次）。"
    },
    {
      type: "choice", sec: "sec-fixed-op2",
      q: "Booth 算法（补码一位乘法）中，乘数最低两位为 10 时，应执行的操作是？",
      options: ["加被乘数", "减被乘数（加[−x]补）", "不加不减", "右移两次"],
      answer: 1,
      explain: "Booth 规则：00/11 不加不减；01（0→1）加被乘数 +x；10（1→0）减被乘数 −x（即加 [−x]补）。每步加（减）后算术右移一位，共 n+1 次，最后一次不右移。"
    },
    {
      type: "choice", sec: "sec-fixed-op2",
      q: "原码加减交替法（不恢复余数法）相比恢复余数法，主要优势是？",
      options: [
        "不需要恢复余数，速度快",
        "商更准确",
        "支持浮点数",
        "符号位自动处理"
      ],
      answer: 0,
      explain: "加减交替法在余数为负时商 0 并左移加除数，无需像恢复余数法那样先加回除数（恢复余数）再减，省去恢复步骤，速度更快，是常用方法。"
    },
    {
      type: "tf", sec: "sec-fixed-op2",
      q: "Booth 算法中，符号位参与运算，乘数和被乘数都用补码表示。",
      answer: 0,
      explain: "正确。Booth 算法直接对补码相乘，符号位参与运算，无需单独处理符号，结果直接是补码形式的乘积。附加位初始为 0，每次观察乘数最低两位决定 +x/−x/+0，算术右移 n+1 次（末次不移）。"
    },

    /* ---- 2.5 浮点数 ---- */
    {
      type: "choice", sec: "sec-float",
      q: "IEEE 754 单精度浮点数的阶码偏置值是？",
      options: ["127", "128", "1023", "255"],
      answer: 0,
      explain: "单精度阶码 8 位，偏置值 = 2⁷−1 = 127；双精度阶码 11 位，偏置值 = 2¹⁰−1 = 1023。存储阶码 = 真值 + 偏置值。"
    },
    {
      type: "choice", sec: "sec-float",
      q: "IEEE 754 单精度数 0xC1CC0000 表示的十进制数是？",
      options: ["−25.5", "25.5", "−12.75", "−25.25"],
      answer: 0,
      explain: "0xC1CC0000 = 1100 0001 1100 1100 0000…，S=1，E=10000011=131，阶码真值=131−127=4，M=1001100…，1.M=1.10011=1.59375。N = −1.59375×2⁴ = −25.5 ✓（2.5节例题）。"
    },
    {
      type: "choice", sec: "sec-float",
      q: "浮点数加减运算中，对阶的原则是？",
      options: [
        "大阶向小阶看齐",
        "小阶向大阶看齐（小阶尾数右移）",
        "两数阶码不变",
        "随机选择"
      ],
      answer: 1,
      explain: "对阶原则：小阶向大阶看齐。阶码小的数尾数右移（差值位），虽然可能丢失低位（舍入误差），但比大阶左移导致高位溢出损失小。对阶后才能做尾数加减。"
    },
    {
      type: "choice", sec: "sec-float",
      q: "IEEE 754 单精度中，阶码全 1、尾数全 0 表示？",
      options: ["非规格化数", "±∞（无穷大）", "NaN", "±0"],
      answer: 1,
      explain: "阶码全 1、尾数全 0 → ±∞；阶码全 1、尾数非 0 → NaN；阶码全 0、尾数全 0 → ±0；阶码全 0、尾数非 0 → 非规格化数。"
    },
    {
      type: "tf", sec: "sec-float",
      q: "IEEE 754 规格化浮点数中，尾数的最高位 1 是隐含的，不显式存储。",
      answer: 0,
      explain: "正确。规格化后尾数满足 1 ≤ |M| < 2，最高位恒为 1，故 IEEE 754 将其隐藏（节省 1 位精度），存储时只存小数部分 23/52 位，计算时恢复为 1.M。"
    },

    /* ---- 2.6 ALU ---- */
    {
      type: "choice", sec: "sec-alu",
      q: "串行进位加法器的主要缺点是？",
      options: [
        "进位逐级传递，速度随位数增加而变慢",
        "不能实现加法",
        "只能做一位加法",
        "硬件太复杂"
      ],
      answer: 0,
      explain: "串行进位（行波进位）加法器中，低位进位 Cᵢ 必须逐级传到高位，总延迟 = n × 单级进位延迟，位数越多越慢。先行进位加法器通过 G、P 函数同时产生各位进位来解决。"
    },
    {
      type: "choice", sec: "sec-alu",
      q: "先行进位加法器中，生成函数 Gᵢ 和传递函数 Pᵢ 的定义是？",
      options: [
        "Gᵢ=AᵢBᵢ（产生进位），Pᵢ=Aᵢ⊕Bᵢ（传递进位）",
        "Gᵢ=Aᵢ⊕Bᵢ，Pᵢ=AᵢBᵢ",
        "Gᵢ=Aᵢ+Bᵢ，Pᵢ=AᵢBᵢ",
        "两者都等于 AᵢBᵢ"
      ],
      answer: 0,
      explain: "Gᵢ=AᵢBᵢ 表示本位两加数都为 1 必产生进位；Pᵢ=Aᵢ⊕Bᵢ 表示本位两数不同，进位由低位传递。进位公式 Cᵢ₊₁ = Gᵢ + PᵢCᵢ 展开后各位进位可并行产生。"
    },
    {
      type: "tf", sec: "sec-alu",
      q: "ALU 是时序逻辑电路，能保存运算结果。",
      answer: 1,
      explain: "错误。ALU 是组合逻辑电路，本身不能保存数据。运算结果必须通过寄存器（如 Z 暂存器）或直接写回目标寄存器保存。ALU 的输入也需暂存器（如 Y）稳定提供。"
    },

    /* ---- 2.7 运算器与数据通路 ---- */
    {
      type: "choice", sec: "sec-datapath-op",
      q: "单总线运算器执行 ADD R0,R1（R0+R1→R0）需几个节拍？",
      options: ["1 拍", "2 拍", "3 拍", "4 拍"],
      answer: 2,
      explain: "单总线中 ALU 运算需 3 拍：① R1→Y（送输入暂存器）② R0+Y→Z（运算存 Z）③ Z→R0（写回）。双总线 2 拍、三总线 1 拍。"
    },
    {
      type: "choice", sec: "sec-datapath-op",
      q: "运算器中的 Y、Z 暂存器对程序员是否可见？",
      options: ["可见", "不可见", "部分可见", "视机器而定"],
      answer: 1,
      explain: "Y、Z 暂存器是 ALU 的输入输出缓冲，属于用户不可见寄存器（对程序员透明），由硬件自动管理。这与第五章数据通路中 ALU 配 Y/Z 暂存器的原理一致。"
    },
    {
      type: "tf", sec: "sec-datapath-op",
      q: "三总线运算器比单总线快，但硬件更复杂。",
      answer: 0,
      explain: "正确。三总线有两输入总线+一输出总线，两操作数可同时送 ALU、结果经专用总线输出，运算 1 拍完成；单总线所有部件共享一条总线，运算需 3 拍。总线越多速度越快但硬件越复杂。"
    },

    /* ---- 综合 ---- */
    {
      type: "choice", sec: "sec-fixed-rep",
      q: "8 位补码 10000000 的真值是？",
      options: ["−127", "−128", "−0", "128"],
      answer: 1,
      explain: "10000000 是补码特有的最小负数表示：真值 = −2⁷ = −128。原码和反码都无法表示 −128（原码 10000000 是 −0）。这是补码比原码多表示一个数的体现。"
    },
    {
      type: "choice", sec: "sec-numcode",
      q: "8421 BCD 码做加法时，若结果大于 1001 或产生进位，需要做什么修正？",
      options: ["减 6", "加 6", "加 3", "减 3"],
      answer: 1,
      explain: "8421 BCD 码逢十进一，但 4 位二进制逢十六进一。当结果 >1001（9）或产生进位时，需加 6（0110）修正，把多余的 6 个编码跳过去。这是 BCD 加法的特有修正。"
    },
    {
      type: "tf", sec: "sec-float",
      q: "浮点数中，阶码决定数值范围，尾数决定数值精度。",
      answer: 0,
      explain: "正确。浮点数 N = M × R^E，阶码 E 决定小数点位置（数值范围），尾数 M 决定有效数字位数（精度）。阶码位数越多范围越大，尾数位数越多精度越高。"
    },
  ],
}.questions }, { hotspots: [
  { title:'补码的表示与运算', desc:'补码求法、范围−2ⁿ⁻¹~2ⁿ⁻¹−1、减法转加法', lvl:'h' },
  { title:'IEEE 754浮点数', desc:'单/双精度格式、偏置127/1023、隐藏位、特殊值', lvl:'h' },
  { title:'溢出判断', desc:'进位判断、双符号位变形补码、符号位法', lvl:'h' },
  { title:'海明码与CRC校验', desc:'2ʳ≥k+r+1、S值定位、模2除法', lvl:'h' },
  { title:'Booth补码乘法', desc:'观察Qi Q(i-1)、01加/10减、算术右移', lvl:'m' },
  { title:'浮点加减五步', desc:'对阶→尾数加减→规格化→舍入→溢出判断', lvl:'m' },
  { title:'移位运算规则', desc:'原码右移补0、补码右移补符号、算术vs逻辑移位', lvl:'m' },
  { title:'先行进位加法器', desc:'Gi=AiBi、Pi=Ai⊕Bi、并行进位链', lvl:'m' },
  { title:'除法(加减交替法)', desc:'余正商1左移减、余负商0左移加', lvl:'l' },
  { title:'ALU组成', desc:'算术运算+逻辑运算，由加法器+函数发生器构成', lvl:'l' },
] });
