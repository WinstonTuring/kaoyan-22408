window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ds03"] = Object.assign({
  meta: { title: "第三章 栈和队列", subtitle: "数据结构 · 408 考研精讲" },
  sections: [
    { id:"sec-stack", num:"3.1", title:"栈", kicker:"核心", lead:"栈是后进先出(LIFO)的线性表，是408高频考点。",
      body: `
<h3 class="sub">一、栈的定义</h3>
<p><strong>栈</strong>是只允许在一端（栈顶）进行插入和删除的线性表。<strong>后进先出(LIFO)</strong>。</p>
<ul class="fancy">
  <li><strong>入栈(Push)</strong>：在栈顶插入元素。</li>
  <li><strong>出栈(Pop)</strong>：删除栈顶元素。</li>
  <li><strong>栈空</strong>：栈中没有元素（top=-1或top==base）。</li>
  <li><strong>栈满</strong>：top == MaxSize-1（顺序栈）。</li>
</ul>
<h3 class="sub">二、栈的应用</h3>
<ul class="fancy">
  <li><strong>括号匹配</strong>：左括号入栈，右括号弹栈匹配。</li>
  <li><strong>表达式求值</strong>：中缀转后缀、后缀求值。</li>
  <li><strong>递归</strong>：函数调用用栈保存返回地址和局部变量。</li>
  <li><strong>回溯法</strong>：DFS用栈保存路径。</li>
</ul>
<h3 class="sub">三、栈的出栈序列合法性（常考）</h3>
<p>入栈序列1,2,...,n，合法出栈序列数 = <strong>卡特兰数 C(n) = C(2n,n)/(n+1)</strong>。</p>
<div class="callout key">
  <span class="callout-title">判断出栈序列合法性</span>
  <p>模拟入栈出栈过程：依次扫描出栈序列，用一个栈模拟。若某元素要出栈但它不在栈顶，需先把比它小的未入栈元素都入栈——如果该元素已入过且不在栈顶则非法。</p>
</div>
<h3 class="sub">四、特殊栈</h3>
<ul class="fancy">
  <li><strong>共享栈</strong>：两个栈共享一片空间，栈底分别在两端，栈顶向中间生长。节省空间。</li>
  <li><strong>链栈</strong>：用链表实现的栈，不存在栈满问题。</li>
</ul>
      `},
    { id:"sec-queue", num:"3.2", title:"队列", kicker:"核心", lead:"队列是先进先出(FIFO)的线性表，循环队列是重点计算题。",
      body: `
<h3 class="sub">一、队列的定义</h3>
<p><strong>队列</strong>只允许在一端（队尾rear）插入、另一端（队头front）删除。<strong>先进先出(FIFO)</strong>。</p>
<h3 class="sub">二、循环队列（重点计算）</h3>
<p>把队列的存储空间想象成环形，front和rear在数组中循环移动。</p>
<div class="callout key">
  <span class="callout-title">循环队列公式（必记）</span>
  <p>设队列大小MaxSize：<br/>
  <strong>队空</strong>：front == rear<br/>
  <strong>队满</strong>：(rear+1) % MaxSize == front<br/>
  <strong>队长</strong>：(rear - front + MaxSize) % MaxSize<br/>
  入队：rear = (rear+1) % MaxSize<br/>
  出队：front = (front+1) % MaxSize</p>
</div>
<div class="callout warn">
  <span class="callout-title">为什么队满条件要浪费一个空间？</span>
  <p>如果不用"(rear+1)%MaxSize==front"而是"rear==front"判断队满，就和队空条件冲突了。所以牺牲一个单元来区分队空和队满。实际可用空间为MaxSize-1。</p>
</div>
<h3 class="sub">三、双端队列</h3>
<p>两端都可以入队和出队的队列。分为<strong>输入受限双端队列</strong>（一端只能出）和<strong>输出受限双端队列</strong>（一端只能入）。</p>
<h3 class="sub">四、队列的应用</h3>
<ul class="fancy">
  <li><strong>层序遍历</strong>：BFS广度优先搜索用队列。</li>
  <li><strong>操作系统</strong>：就绪队列、缓冲区。</li>
</ul>
      `},
    { id:"sec-apply", num:"3.3", title:"栈和队列的应用", kicker:"应用", lead:"中缀转后缀表达式是408经典考点。",
      body: `
<h3 class="sub">一、中缀表达式转后缀表达式</h3>
<p>算法步骤（用一个运算符栈）：</p>
<ol class="fancy">
  <li>遇到操作数：直接输出。</li>
  <li>遇到左括号"("：入栈。</li>
  <li>遇到右括号")"：弹栈输出直到遇到"("。</li>
  <li>遇到运算符：比较栈顶运算符优先级——栈顶优先级≥当前则弹栈输出，否则当前入栈。</li>
  <li>扫描完毕：弹栈输出所有剩余运算符。</li>
</ol>
<div class="solution">
  <div class="step"><div class="step-num">例</div><div class="step-body">A+B*(C-D)-E/F 转后缀</div></div>
  <div class="step"><div class="step-num">过程</div><div class="step-body">A→输出A；+入栈；B→输出B；*入栈；(入栈；C→输出C；-入栈；D→输出D；)→弹-输出、弹(丢弃；此时栈[+,*]，*比-优先级高，弹*输出；+≥-，弹+输出，-入栈；E→输出E；/入栈(比-高)；F→输出F；结束弹/输出，弹-输出。</div></div>
  <div class="step"><div class="step-num">结果</div><div class="step-body"><strong>ABCD-*+EF/-</strong></div></div>
</div>
<h3 class="sub">二、后缀表达式求值</h3>
<p>用一个操作数栈：遇操作数入栈，遇运算符弹两个操作数计算后结果入栈。</p>
      `},
  ],
  hotspots: [
    { title:"循环队列计算", desc:"队空/队满/队长公式，rear和front循环移动", lvl:"h" },
    { title:"出栈序列合法性", desc:"卡特兰数，模拟判断", lvl:"h" },
    { title:"中缀转后缀", desc:"运算符栈，优先级比较", lvl:"h" },
    { title:"栈LIFO/队列FIFO", desc:"栈后进先出，队列先进先出", lvl:"m" },
    { title:"栈的应用", desc:"括号匹配/递归/DFS", lvl:"m" },
    { title:"队列应用", desc:"BFS层序遍历/就绪队列", lvl:"m" },
    { title:"双端队列", desc:"两端均可出入", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-stack", q:"入栈序列为1,2,3,4,5，以下哪个不是合法的出栈序列？", options:["5,4,3,2,1","4,3,5,1,2","2,3,1,4,5","1,2,3,4,5"], answer:1, explain:"逐个模拟：要输出4，需先将1,2,3,4入栈再弹出4，栈中剩[1,2,3]；输出3，弹出3，栈中剩[1,2]；输出5，将5入栈再弹出，栈中仍剩[1,2]；接下来要输出1，但栈顶是2，1不在栈顶，故该序列非法。其余三个序列均可用栈模拟得到。" },
  { type:"choice", sec:"sec-stack", q:"设入栈序列为1,2,3,4，则合法的出栈序列共有多少种？", options:["4","14","24","10"], answer:1, explain:"n个元素合法出栈序列数为卡特兰数C(n)=C(2n,n)/(n+1)。当n=4时，C(4)=C(8,4)/(4+1)=70/5=14种，注意这与全排列的4!=24种不同，出栈受栈LIFO约束限制。" },
  { type:"tf", sec:"sec-stack", q:"共享栈中两个栈的栈底分别位于共享空间的两个端点，栈顶向中间生长。", options:["正确","错误"], answer:0, explain:"共享栈让两个栈共享一片连续空间，栈底分别设在数组两端，栈顶向中间延伸，这样可以更充分利用存储空间，只有当两栈顶相遇时才判栈满，相比两个独立顺序栈更节省空间。" },
  { type:"tf", sec:"sec-stack", q:"链栈在逻辑上不存在栈满问题（不考虑内存耗尽）。", options:["正确","错误"], answer:0, explain:"链栈用链表实现，每个结点动态分配，只要内存允许即可一直入栈，不需要像顺序栈那样预先规定MaxSize，因此不存在栈满问题；其入栈出栈操作都在链表头部进行，时间复杂度均为O(1)。" },
  { type:"choice", sec:"sec-stack", q:"函数递归调用时，系统借助栈保存的主要是？", options:["返回地址和局部变量","全局变量","静态常量","堆区对象"], answer:0, explain:"每进入一层递归，系统会在栈上压入一个栈帧，保存本层的返回地址、实参和局部变量等信息；递归返回时依次弹栈恢复现场，因此递归深度过大会导致栈溢出。全局变量和堆区对象并不随递归层次在栈上分配。" },
  { type:"choice", sec:"sec-queue", q:"循环队列存储在数组A[0..M-1]中，判断队空的条件是？", options:["front==rear","(rear+1)%M==front","rear==front+1","(front+1)%M==rear"], answer:0, explain:"循环队列约定：队空时front==rear；为区分队空与队满，队满条件用(rear+1)%M==front，即牺牲一个单元。队长公式为(rear-front+M)%M，入队rear=(rear+1)%M，出队front=(front+1)%M。" },
  { type:"choice", sec:"sec-queue", q:"循环队列中front指向队头元素、rear指向队尾元素的下一位置，则队列中元素个数为？", options:["(rear-front+M)%M","(rear-front)%M","rear-front","(front-rear+M)%M"], answer:0, explain:"由于rear可能小于front（已绕回一圈），需先加M再取模以消除负数，故队长=(rear-front+M)%M，结果落在[0,M-1]区间。注意不同教材对front、rear指向的约定不同时公式会略有差异，但思路一致。" },
  { type:"tf", sec:"sec-queue", q:"在循环队列中，为区分队空和队满需要牺牲一个存储单元，因此容量为M的数组最多只能存放M-1个元素。", options:["正确","错误"], answer:0, explain:"若直接用rear==front判队满，则与队空条件完全相同而无法区分。常见做法是保留一个空闲单元，用(rear+1)%M==front判队满，故容量为M的循环队列实际最多容纳M-1个元素。" },
  { type:"choice", sec:"sec-apply", q:"中缀表达式 A+B*(C-D)-E/F 对应的后缀表达式是？", options:["ABCD-*+EF/-","ABCD-*EF/-+","AB+CD-*EF/-","ABCD-+*EF/-"], answer:0, explain:"用运算符栈转换：A输出，+入栈，B输出，*入栈，(入栈，C输出，-入栈，D输出，遇)弹出-和丢弃(，栈顶*优先级高于-故弹*，+不小于-弹+再压-，E输出，/优先级高于-入栈，F输出，最后依次弹/和-。最终结果为ABCD-*+EF/-。" },
  { type:"choice", sec:"sec-apply", q:"后缀表达式 3 4 + 5 * 2 - 的求值结果是？", options:["33","25","35","21"], answer:0, explain:"用操作数栈从左到右扫描：压3、压4，遇+弹出4和3得7压回；压5，遇*弹出5和7得35压回；压2，遇-弹出2和35得33压回，最终栈中只剩33，即为该后缀表达式的值。" },
] }.questions });
