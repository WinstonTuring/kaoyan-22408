window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["ds05"] = Object.assign({
  meta: { title: "第五章 图", subtitle: "数据结构 · 408 考研精讲" },
  sections: [
    { id:"sec-graph-basic", num:"5.1", title:"图的基本概念与存储", kicker:"基础", lead:"图的邻接矩阵和邻接表存储是图算法的基础。",
      body: `
<h3 class="sub">一、图的基本概念</h3>
<p><strong>图</strong>G=(V,E)由顶点集V和边集E组成。</p>
<ul class="fancy">
  <li><strong>有向图/无向图</strong>：边有方向/无方向。</li>
  <li><strong>完全图</strong>：无向完全图n(n-1)/2条边，有向完全图n(n-1)条边。</li>
  <li><strong>度</strong>：与顶点关联的边数。有向图分入度和出度。</li>
  <li><strong>连通图</strong>：无向图中任意两顶点间有路径。连通分量是极大连通子图。</li>
  <li><strong>强连通图</strong>：有向图中任意两顶点互相可达。</li>
</ul>
<h3 class="sub">二、图的存储</h3>
<table class="cmp">
  <tr><th>存储方式</th><th>原理</th><th>空间</th><th>适用</th></tr>
  <tr><td>邻接矩阵</td><td>A[i][j]=1表示有边</td><td>O(n²)</td><td>稠密图</td></tr>
  <tr><td>邻接表</td><td>每个顶点链表存邻接点</td><td>O(n+e)</td><td>稀疏图</td></tr>
  <tr><td>十字链表</td><td>有向图专用</td><td>O(n+e)</td><td>有向图</td></tr>
  <tr><td>邻接多重表</td><td>无向图专用</td><td>O(n+e)</td><td>无向图</td></tr>
</table>
      `},
    { id:"sec-traversal", num:"5.2", title:"图的遍历", kicker:"核心", lead:"BFS和DFS是图算法的基础，对应队列和栈。",
      body: `
<h3 class="sub">一、广度优先搜索BFS</h3>
<p>用<strong>队列</strong>实现。从起点出发，先访问所有邻接点，再逐层扩展。</p>
<ul class="fancy">
  <li>时间复杂度：邻接矩阵O(n²)，邻接表O(n+e)。</li>
  <li>BFS可求无权图最短路径。</li>
  <li>需要visited数组防止重复访问。</li>
</ul>
<h3 class="sub">二、深度优先搜索DFS</h3>
<p>用<strong>栈(递归)</strong>实现。沿一条路走到底，回退再走另一条。</p>
<ul class="fancy">
  <li>时间复杂度：邻接矩阵O(n²)，邻接表O(n+e)。</li>
  <li>DFS用递归(系统栈)或显式栈实现。</li>
</ul>
      `},
    { id:"sec-mst", num:"5.3", title:"最小生成树", kicker:"重点", lead:"Prim和Kruskal算法求最小生成树是408常考题。",
      body: `
<h3 class="sub">一、最小生成树(MST)概念</h3>
<p>连通图的<strong>生成树</strong>是包含所有顶点的极小连通子图（n个顶点n-1条边）。<strong>最小生成树</strong>是边权值之和最小的生成树。</p>
<h3 class="sub">二、Prim算法</h3>
<p>从一个顶点开始，每次选一条连接已选顶点集合和未选顶点集合的<strong>最小权边</strong>，加入MST。</p>
<ul class="fancy">
  <li>时间复杂度：O(n²)，适合稠密图。</li>
  <li>思想：贪心，每次选最近的未选顶点。</li>
</ul>
<h3 class="sub">三、Kruskal算法</h3>
<p>将所有边按权值排序，依次选最小边加入MST，但不能形成环（用并查集检测）。</p>
<ul class="fancy">
  <li>时间复杂度：O(e log e)，适合稀疏图。</li>
  <li>思想：贪心，按边权从小到大选。</li>
</ul>
      `},
    { id:"sec-shortest", num:"5.4", title:"最短路径", kicker:"核心重点", lead:"Dijkstra、Floyd和拓扑排序是408重点算法。",
      body: `
<h3 class="sub">一、Dijkstra算法（单源最短路径）</h3>
<p>从一个源点出发，逐步扩展最短路径。每次选距离源点最近的未确定顶点，更新其邻接点的距离。</p>
<ul class="fancy">
  <li>时间复杂度：O(n²)。</li>
  <li><strong>不能处理负权边</strong>（贪心假设已确定的最短路径不会更短，负权可能推翻）。</li>
</ul>
<h3 class="sub">二、Floyd算法（所有点对最短路径）</h3>
<p>动态规划：对每对顶点(i,j)，检查是否经过中间点k能更短：dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j])。</p>
<ul class="fancy">
  <li>时间复杂度：O(n³)。</li>
  <li><strong>可以处理负权边</strong>（但不能有负权回路）。</li>
</ul>
<h3 class="sub">三、拓扑排序（DAG）</h3>
<p><strong>拓扑排序</strong>对有向无环图(DAG)的顶点排序，使每条边(u,v)中u排在v前。</p>
<ol class="fancy">
  <li>选一个入度为0的顶点输出。</li>
  <li>删除该顶点及其所有出边。</li>
  <li>重复直到所有顶点输出（如果还有顶点但无入度0→有环）。</li>
</ol>
<div class="callout key">
  <span class="callout-title">拓扑排序判断</span>
  <p>① 拓扑排序不唯一（入度0的顶点可任选）；② <strong>有环的图不能拓扑排序</strong>（永远找不到入度0的顶点）；③ 用入度数组+队列实现。</p>
</div>
<h3 class="sub">四、关键路径</h3>
<p>AOE网中，<strong>关键路径</strong>是从源点到汇点路径长度最长的路径。关键路径上的活动是关键活动，不能延迟。关键活动 = 最早开始时间==最迟开始时间的活动。</p>
      `},
  ],
  hotspots: [
    { title:"Dijkstra最短路径", desc:"单源最短路径，不能处理负权", lvl:"h" },
    { title:"Prim vs Kruskal", desc:"O(n²)稠密图 vs O(eloge)稀疏图", lvl:"h" },
    { title:"拓扑排序", desc:"入度0优先,有环不能拓扑排序", lvl:"h" },
    { title:"BFS vs DFS", desc:"队列层序 vs 栈深度,时间复杂度", lvl:"h" },
    { title:"关键路径", desc:"最长路径,关键活动不能延迟", lvl:"m" },
    { title:"Floyd算法", desc:"所有点对最短,可处理负权,O(n³)", lvl:"m" },
    { title:"邻接矩阵vs邻接表", desc:"O(n²)vs O(n+e),稠密vs稀疏", lvl:"m" },
    { title:"图的连通性", desc:"连通图/强连通/连通分量", lvl:"l" },
  ],
  mindmap: "",
}, { quiz: { questions: [
  { type:"choice", sec:"sec-graph-basic", q:"n个顶点的无向完全图共有多少条边？", options:["n(n-1)/2","n(n-1)","n²","n(n+1)/2"], answer:0, explain:"无向完全图中任意两顶点之间都恰好有一条边，边数为组合数C(n,2)=n(n-1)/2。有向完全图由于每对顶点之间有两条方向相反的边，故为n(n-1)条边。这是图的边数上界，常用于估算邻接矩阵与邻接表的空间差异。" },
  { type:"choice", sec:"sec-graph-basic", q:"对于一个有n个顶点、e条边的稀疏图，下列哪种存储方式更节省空间？", options:["邻接矩阵","邻接表","十字链表","邻接多重表"], answer:1, explain:"邻接矩阵空间为O(n²)，与边数无关；邻接表空间为O(n+e)，每个顶点存一个链表只列其邻接点。对稀疏图(e远小于n²)，邻接表更节省空间；稠密图则邻接矩阵更合适。十字链表专用于有向图，邻接多重表专用于无向图，二者空间均为O(n+e)。" },
  { type:"tf", sec:"sec-graph-basic", q:"有向图中任意两个顶点之间互相可达，则称该图为强连通图。", options:["正确","错误"], answer:0, explain:"正确。强连通图定义是有向图中任意一对顶点vi、vj都存在vi到vj和vj到vi的路径，即互相可达。强连通是针对有向图的概念，无向图对应的是连通图；有向图的极大连通子图称为强连通分量。" },
  { type:"choice", sec:"sec-traversal", q:"在无权图中求单源最短路径（路径上边数最少），应采用哪种遍历？", options:["DFS","BFS","拓扑排序","Dijkstra"], answer:1, explain:"BFS按层扩展，先被访问到的顶点其层次即为最短边数，因此可直接求无权图（所有边权值相等）的单源最短路径。DFS沿一条路走到底不保证最短；Dijkstra用于带权图最短路径；拓扑排序用于有向无环图的顶点排序。" },
  { type:"choice", sec:"sec-traversal", q:"采用邻接表存储的有向图，对其进行DFS遍历的时间复杂度为？", options:["O(n)","O(n²)","O(n+e)","O(e log n)"], answer:2, explain:"邻接表存储下，DFS访问每个顶点一次(O(n))，并遍历每个顶点的边链表，所有边链表合计e条边(O(e))，故总时间为O(n+e)。若用邻接矩阵存储，需检查每对顶点是否相邻，时间复杂度为O(n²)，与边数无关。" },
  { type:"tf", sec:"sec-traversal", q:"BFS和DFS遍历图时都需要设置visited数组来防止顶点被重复访问。", options:["正确","错误"], answer:0, explain:"正确。由于图中存在环或多个顶点指向同一顶点，遍历过程必须用visited数组标记已访问顶点，否则会重复访问甚至陷入死循环。无论BFS还是DFS，visited数组都不可或缺，这也是图遍历与树遍历的关键区别。" },
  { type:"choice", sec:"sec-mst", q:"关于Prim和Kruskal算法，下列说法正确的是？", options:["Prim适合稀疏图，Kruskal适合稠密图","Prim时间复杂度为O(n²)，适合稠密图","Kruskal时间复杂度为O(n²)","两者时间复杂度相同"], answer:1, explain:"Prim算法从一个顶点出发每次选连接已选集与未选集的最小权边，时间复杂度为O(n²)，与边数无关，适合稠密图。Kruskal算法将所有边排序后依次选最小边并用并查集判环，时间复杂度为O(e log e)，主要取决于边数，适合稀疏图。两者均基于贪心思想求最小生成树。" },
  { type:"choice", sec:"sec-mst", q:"Kruskal算法在选边构造最小生成树时，判断所选边是否会形成环通常借助什么数据结构？", options:["栈","队列","并查集","哈希表"], answer:2, explain:"Kruskal按边权从小到大依次选边，每次加入前需判断该边两端点是否已属同一集合：若已属同一集合则加入会成环。并查集支持高效的查找与合并操作，是Kruskal判环的标准数据结构，配合路径压缩与按秩合并可近线性完成判环。" },
  { type:"tf", sec:"sec-mst", q:"连通图G有n个顶点，其任意一棵生成树都恰好包含n-1条边。", options:["正确","错误"], answer:0, explain:"正确。生成树是包含图中全部n个顶点的极小连通子图，连接n个顶点至少需要n-1条边，故生成树恰有n-1条边且无环。最小生成树是所有生成树中边权值之和最小者，但边数仍为n-1。" },
  { type:"choice", sec:"sec-shortest", q:"Dijkstra算法不能用于求解带负权边的图的最短路径，其根本原因是？", options:["算法只支持无向图","贪心策略假设已确定的最短路径不会被后续路径推翻","算法要求图必须连通","算法的时间复杂度不允许"], answer:1, explain:"Dijkstra基于贪心，每次将当前距离最小的顶点锁定为最终最短路径。若存在负权边，后续经过该负权边可能使已锁定顶点的距离变得更小，从而推翻贪心假设，导致结果错误。这是其不能处理负权边的根本原因。Floyd算法基于动态规划可处理负权边，但不能含负权回路。" },
  { type:"choice", sec:"sec-shortest", q:"Floyd算法用于求图中所有顶点对之间的最短路径，其时间复杂度为？", options:["O(n²)","O(n² log n)","O(n³)","O(n²·e)"], answer:2, explain:"Floyd算法采用动态规划思想，通过三重循环对每对顶点(i,j)考察是否经中间点k更短，状态转移为dist[i][j]=min(dist[i][j], dist[i][k]+dist[k][j])，时间复杂度为O(n³)。它能处理负权边但不能处理负权回路，适合稠密图的多源最短路径求解。" },
  { type:"tf", sec:"sec-shortest", q:"在AOE网中，关键活动的最早开始时间等于最迟开始时间，缩短关键活动可以缩短整个工程的工期。", options:["正确","错误"], answer:0, explain:"正确。关键路径是AOE网中从源点到汇点最长的路径，其上的活动为关键活动，最早开始时间与最迟开始时间相等（松弛时间为0）。缩短关键活动可缩短工期，但当存在多条关键路径时，需同时缩短所有关键路径上的公共关键活动才能真正缩短整个工期。" },
] }.questions });
