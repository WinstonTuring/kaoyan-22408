/* =========================================================
   第七章 输入输出系统 · 主逻辑
   负责：目录渲染、学习内容渲染、视图切换、题目判分、
        知识图谱渲染、学习进度(localStorage)、滚动定位
   ========================================================= */
(function () {
  'use strict';

  const S_SEEN = 'io408_seen';
  const S_QUIZ = 'io408_quiz';
  const sections = CHAPTER_DATA.sections;
  const secNumMap = {};
  sections.forEach(s => (secNumMap[s.id] = s.num));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- 存储读写 ---------- */
  let seen, quizState;
  function loadSeen() { try { return new Set(JSON.parse(localStorage.getItem(S_SEEN) || '[]')); } catch (e) { return new Set(); } }
  function saveSeen() { try { localStorage.setItem(S_SEEN, JSON.stringify([...seen])); } catch (e) {} }
  function loadQuiz() { try { return JSON.parse(localStorage.getItem(S_QUIZ) || '{}'); } catch (e) { return {}; } }
  function saveQuiz() { try { localStorage.setItem(S_QUIZ, JSON.stringify(quizState)); } catch (e) {} }

  /* ---------- 目录 ---------- */
  const tocEl = $('#toc');
  function renderToc() {
    tocEl.innerHTML = sections.map(s => `
      <button class="toc-item ${seen.has(s.id) ? 'done' : ''}" data-id="${s.id}">
        <span class="toc-num">${s.num}</span>
        <span>${s.title}</span>
        <span class="toc-check">✓</span>
      </button>`).join('');
  }
  function markSeen(id) {
    seen.add(id);
    saveSeen();
    $$('.toc-item').forEach(b => b.classList.toggle('done', seen.has(b.dataset.id)));
    $$('.mark-btn').forEach(b => b.textContent = seen.has(b.dataset.id) ? '✓ 已标记掌握' : '标记本节已掌握');
    updateProgress();
  }

  /* ---------- 学习内容 ---------- */
  const learnEl = $('#view-learn');
  function renderLearn() {
    learnEl.innerHTML = sections.map(s => `
      <article class="section-card" id="${s.id}">
        <div class="section-head">
          <span class="section-kicker">${s.kicker}</span>
          <h2>${s.num}　${s.title}</h2>
          <p class="lead">${s.lead}</p>
        </div>
        <div class="section-body">${s.body}</div>
        <div style="margin-top:28px;padding-top:18px;border-top:1px dashed var(--c-line-strong)">
          <button class="btn mark-btn" data-id="${s.id}">${seen.has(s.id) ? '✓ 已标记掌握' : '标记本节已掌握'}</button>
        </div>
      </article>`).join('');
  }

  /* ---------- 视图切换 ---------- */
  const views = { learn: $('#view-learn'), quiz: $('#view-quiz'), summary: $('#view-summary') };
  let cur = 'learn';
  function switchView(v) {
    if (v === cur) return;
    Object.keys(views).forEach(k => views[k].classList.toggle('hidden', k !== v));
    $$('.topnav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === v));
    cur = v;
    if (v === 'quiz') renderQuiz();
    if (v === 'summary') renderSummary();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.topnav-btn').forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));

  /* ---------- 题目 ---------- */
  const quizListEl = $('#quizList');
  const quizStatsEl = $('#quizStats');
  function renderQuiz() {
    const qs = QUIZ_DATA.questions;
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    quizListEl.innerHTML = qs.map((q, i) => {
      const opts = q.type === 'tf' ? ['正确', '错误'] : q.options;
      const chosen = quizState[i];
      const chosenIdx = chosen ? (chosen.startsWith('wrong:') ? +chosen.split(':')[1] : q.answer) : null;
      const answered = !!chosen;
      const isCorrect = chosen === 'correct';
      const optsHtml = opts.map((o, oi) => {
        let cls = 'quiz-opt';
        if (answered) {
          if (oi === q.answer) cls += ' correct';
          else if (oi === chosenIdx) cls += ' wrong';
        }
        return `<div class="${cls}" data-i="${i}" data-oi="${oi}">
          <span class="opt-letter">${letters[oi]}</span><span>${o}</span>
        </div>`;
      }).join('');
      const resHtml = answered ? `
        <div class="quiz-result ${isCorrect ? 'correct' : 'wrong'} show">
          <div class="res-label">${isCorrect ? '✓ 回答正确' : '✗ 回答错误'}</div>
          <div class="res-explain">${q.explain}</div>
        </div>` : '';
      const secTag = secNumMap[q.sec] ? `<span style="font-size:11px;color:var(--c-ink-faint);margin-left:8px;font-weight:400">[知识点 ${secNumMap[q.sec]}]</span>` : '';
      return `<div class="quiz-card">
        <div class="quiz-q">
          <span class="q-tag ${q.type === 'tf' ? 'tf' : ''}">${q.type === 'tf' ? '判断' : '选择'}</span>
          <span class="q-text"><span class="q-num">${i + 1}.</span>${q.q}${secTag}</span>
        </div>
        <div class="quiz-options">${optsHtml}</div>
        ${resHtml}
      </div>`;
    }).join('');
    const answered = Object.keys(quizState).length;
    const correct = Object.values(quizState).filter(x => x === 'correct').length;
    quizStatsEl.textContent = `共 ${qs.length} 题 · 已答 ${answered} · 正确 ${correct} · 正确率 ${answered ? Math.round(correct / answered * 100) : 0}%`;
  }
  quizListEl.addEventListener('click', e => {
    const opt = e.target.closest('.quiz-opt');
    if (!opt) return;
    const i = +opt.dataset.i, oi = +opt.dataset.oi;
    if (quizState[i]) return;
    const q = QUIZ_DATA.questions[i];
    quizState[i] = oi === q.answer ? 'correct' : 'wrong:' + oi;
    saveQuiz();
    renderQuiz();
  });
  $('#quizReset').addEventListener('click', () => {
    if (!confirm('确定要清空本次答题记录吗？（讲解内容不受影响）')) return;
    quizState = {};
    saveQuiz();
    renderQuiz();
  });

  /* ---------- 知识图谱 ---------- */
  const summaryEl = $('#summaryBody');
  const hotspots = [
    { title: '中断处理过程与响应条件', desc: '五阶段、保存断点(PC/PSW)、关中断时机、响应四条件', lvl: 'h' },
    { title: 'DMA 与程序中断的对比', desc: '传送单位/CPU介入/响应时机(指令完 vs 存储周期结束)/优先级', lvl: 'h' },
    { title: 'DMA 传送方式与三阶段', desc: '停止访存/周期挪用/交替访问，预处理→传送→后处理', lvl: 'h' },
    { title: '中断优先级与多重中断', desc: 'NMI>内部异常>外部可屏蔽，DMA>普通中断，嵌套开中断时机', lvl: 'h' },
    { title: '统一编址 vs 独立编址', desc: '访存指令 vs 专用I/O指令，地址空间是否共用', lvl: 'm' },
    { title: 'I/O 控制器端口', desc: '数据(双向)/状态(只读)/控制(只写)端口', lvl: 'm' },
    { title: '程序查询方式特点', desc: 'CPU全程参与、串行工作、硬件简单效率低', lvl: 'm' },
    { title: '中断向量与中断向量表', desc: '向量地址→向量表→入口地址装入PC', lvl: 'm' },
    { title: '三种 I/O 方式对比', desc: 'CPU参与度、传送单位、适用场景（查询<中断<DMA）', lvl: 'm' },
    { title: '通道方式与类型', desc: '字节多路(低速字节)/数组多路(高速块)/选择(独占)', lvl: 'l' },
  ];
  const lvlTag = { h: { cls: 'h', txt: '高频' }, m: { cls: 'm', txt: '中频' }, l: { cls: 'l', txt: '低频' } };
  function renderSummary() {
    const hot = hotspots.map(h => `
      <div class="hot-item lvl-${h.lvl}">
        <span class="hot-tag ${lvlTag[h.lvl].cls}">${lvlTag[h.lvl].txt}</span>
        <div class="hot-title">${h.title}</div>
        <div class="hot-desc">${h.desc}</div>
      </div>`).join('');
    summaryEl.innerHTML = `
      <p style="color:var(--c-ink-soft);margin-bottom:18px">下图为本章知识脉络总览，右侧为本章高频考点清单（按考试出现频率标注），可作为冲刺复习提纲。</p>
      <div class="mindmap-wrap">${mindmapSVG()}</div>
      <h3 class="sub" style="margin-top:30px">本章高频考点清单</h3>
      <div class="hot-list">${hot}</div>`;
  }
  function mindmapSVG() {
    const branches = [
      { n: '7.1 I/O 系统概念', pts: '组成 · 连接方式 · 统一/独立编址', y: 40, c: '#3a8fd0' },
      { n: '7.2 I/O 控制器', pts: '数据/状态/控制端口 · 缓冲/译码', y: 100, c: '#2b3a8c' },
      { n: '7.3 程序查询方式', pts: 'CPU全程参与 · 串行 · 效率低', y: 160, c: '#c98a1e' },
      { n: '7.4 程序中断方式 ★', pts: '五阶段 · 判优 · 多重中断 · 向量表', y: 220, c: '#d04444' },
      { n: '7.5 DMA 方式 ★', pts: '成块直接传送 · 周期挪用 · 三阶段', y: 280, c: '#d04444' },
      { n: '7.6 对比与通道', pts: '查询<中断<DMA · 字节/数组/选择通道', y: 340, c: '#1f9d63' },
    ];
    const paths = branches.map(b => `<path d="M170,210 C230,210 240,${b.y} 300,${b.y}" fill="none" stroke="${b.c}" stroke-width="2" opacity="0.5"/>`).join('');
    const nodes = branches.map(b => `
      <rect x="300" y="${b.y - 18}" width="300" height="36" rx="8" fill="${b.c}" opacity="0.10"/>
      <rect x="300" y="${b.y - 18}" width="6" height="36" rx="3" fill="${b.c}"/>
      <text x="318" y="${b.y - 2}" font-size="13" font-weight="700" fill="${b.c}">${b.n}</text>
      <text x="318" y="${b.y + 13}" font-size="11" fill="#5a6478">${b.pts}</text>`).join('');
    return `<svg viewBox="0 0 620 400" width="620" height="400">
      <rect x="20" y="180" width="150" height="60" rx="10" fill="#2b3a8c"/>
      <text x="95" y="205" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">第七章</text>
      <text x="95" y="225" text-anchor="middle" fill="#cfd6f5" font-size="12">输入输出系统</text>
      ${paths}${nodes}
      <text x="310" y="388" text-anchor="middle" font-size="11" fill="#8b93a7">★ 程序中断与 DMA 为本章两大重点，占分最高</text>
    </svg>`;
  }

  /* ---------- 进度 ---------- */
  const badge = $('#progressBadge');
  function updateProgress() {
    const p = Math.round(seen.size / sections.length * 100);
    badge.textContent = p + '%';
    badge.title = `已掌握 ${seen.size}/${sections.length} 小节`;
  }

  /* ---------- 交互：目录跳转 / 标记 / 滚动 ---------- */
  tocEl.addEventListener('click', e => {
    const item = e.target.closest('.toc-item');
    if (!item) return;
    const id = item.dataset.id;
    switchView('learn');
    const el = document.getElementById(id);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    markSeen(id);
  });
  learnEl.addEventListener('click', e => {
    const btn = e.target.closest('.mark-btn');
    if (!btn) return;
    markSeen(btn.dataset.id);
  });

  function onScroll() {
    $('#backToTop').classList.toggle('show', window.scrollY > 500);
    if (cur !== 'learn') return;
    let curId = sections[0].id;
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top < 150) curId = s.id;
    }
    $$('.toc-item').forEach(b => b.classList.toggle('active', b.dataset.id === curId));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  $('#backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 初始化 ---------- */
  seen = loadSeen();
  quizState = loadQuiz();
  renderToc();
  renderLearn();
  updateProgress();
  onScroll();
})();
