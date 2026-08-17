/* =========================================================
   操作系统 · 第三章 同步、互斥与死锁 · 主逻辑
   ========================================================= */
(function () {
  'use strict';

  const S_SEEN = 'os_ch03_seen';
  const S_QUIZ = 'os_ch03_quiz';
  const sections = CHAPTER_DATA.sections;
  const secNumMap = {};
  sections.forEach(s => (secNumMap[s.id] = s.num));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let seen, quizState;
  function loadSeen() { try { return new Set(JSON.parse(localStorage.getItem(S_SEEN) || '[]')); } catch (e) { return new Set(); } }
  function saveSeen() { try { localStorage.setItem(S_SEEN, JSON.stringify([...seen])); } catch (e) {} }
  function loadQuiz() { try { return JSON.parse(localStorage.getItem(S_QUIZ) || '{}'); } catch (e) { return {}; } }
  function saveQuiz() { try { localStorage.setItem(S_QUIZ, JSON.stringify(quizState)); } catch (e) {} }

  const tocEl = $('#toc');
  function renderToc() {
    tocEl.innerHTML = sections.map(s => `
      <button class="toc-item ${seen.has(s.id) ? 'done' : ''}" data-id="${s.id}">
        <span class="toc-num">${s.num}</span><span>${s.title}</span><span class="toc-check">✓</span>
      </button>`).join('');
  }
  function markSeen(id) {
    seen.add(id); saveSeen();
    $$('.toc-item').forEach(b => b.classList.toggle('done', seen.has(b.dataset.id)));
    $$('.mark-btn').forEach(b => b.textContent = seen.has(b.dataset.id) ? '✓ 已标记掌握' : '标记本节已掌握');
    updateProgress();
  }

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
        return `<div class="${cls}" data-i="${i}" data-oi="${oi}"><span class="opt-letter">${letters[oi]}</span><span>${o}</span></div>`;
      }).join('');
      const resHtml = answered ? `
        <div class="quiz-result ${isCorrect ? 'correct' : 'wrong'} show">
          <div class="res-label">${isCorrect ? '✓ 回答正确' : '✗ 回答错误'}</div>
          <div class="res-explain">${q.explain}</div>
        </div>` : '';
      const secTag = secNumMap[q.sec] ? `<span style="font-size:11px;color:var(--c-ink-faint);margin-left:8px;font-weight:400">[知识点 ${secNumMap[q.sec]}]</span>` : '';
      return `<div class="quiz-card">
        <div class="quiz-q"><span class="q-tag ${q.type === 'tf' ? 'tf' : ''}">${q.type === 'tf' ? '判断' : '选择'}</span>
        <span class="q-text"><span class="q-num">${i + 1}.</span>${q.q}${secTag}</span></div>
        <div class="quiz-options">${optsHtml}</div>${resHtml}</div>`;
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
    saveQuiz(); renderQuiz();
  });
  $('#quizReset').addEventListener('click', () => {
    if (!confirm('确定要清空本次答题记录吗？（讲解内容不受影响）')) return;
    quizState = {}; saveQuiz(); renderQuiz();
  });

  const summaryEl = $('#summaryBody');
  const hotspots = [
    { title: 'PV 操作大题（生产者-消费者等）', desc: '信号量实现互斥+同步，P前V后、P顺序不能颠倒，必考大题', lvl: 'h' },
    { title: '银行家算法计算', desc: 'Need=Max-Allocation、找安全序列、请求可否满足', lvl: 'h' },
    { title: '死锁四条件与预防', desc: '互斥/请求并保持/不可剥夺/循环等待，破坏其一即预防', lvl: 'h' },
    { title: '读者-写者问题', desc: 'count计数实现读读共享、写写/读写互斥', lvl: 'h' },
    { title: '哲学家进餐防死锁', desc: '最多4人/双筷同拿/奇偶顺序', lvl: 'm' },
    { title: '临界区管理四准则', desc: '空闲让进、忙则等待、有限等待、让权等待', lvl: 'm' },
    { title: '信号量物理含义', desc: 'S>0资源数，S<0时|S|个等待进程', lvl: 'm' },
    { title: '死锁检测与资源分配图', desc: '有环判定、消除法、多实例情况', lvl: 'm' },
    { title: '管程与条件变量', desc: '封装、互斥性、wait释放互斥权', lvl: 'l' },
    { title: '软件/硬件互斥方法', desc: 'Peterson算法、TS指令忙等', lvl: 'l' },
  ];
  const lvlTag = { h: { cls: 'h', txt: '高频' }, m: { cls: 'm', txt: '中频' }, l: { cls: 'l', txt: '低频' } };
  function renderSummary() {
    const hot = hotspots.map(h => `
      <div class="hot-item lvl-${h.lvl}">
        <span class="hot-tag ${lvlTag[h.lvl].cls}">${lvlTag[h.lvl].txt}</span>
        <div class="hot-title">${h.title}</div><div class="hot-desc">${h.desc}</div>
      </div>`).join('');
    summaryEl.innerHTML = `
      <p style="color:var(--c-ink-soft);margin-bottom:18px">下图为本章知识脉络总览，右侧为本章高频考点清单（按考试出现频率标注），可作为冲刺复习提纲。</p>
      <div class="mindmap-wrap">${mindmapSVG()}</div>
      <h3 class="sub" style="margin-top:30px">本章高频考点清单</h3>
      <div class="hot-list">${hot}</div>`;
  }
  function mindmapSVG() {
    const branches = [
      { n: '3.1 基本概念', pts: '临界资源/临界区 · 四准则 · 同步与互斥', y: 40, c: '#3a8fd0' },
      { n: '3.2 软件与硬件实现', pts: 'Peterson · TS/Swap · 忙等', y: 100, c: '#c98a1e' },
      { n: '3.3 信号量与PV ★', pts: 'P/V原理 · 互斥同步 · 四大经典问题', y: 160, c: '#d04444' },
      { n: '3.3 经典PV问题 ★', pts: '生产者消费者 · 读者写者 · 哲学家 · 苹果橘子', y: 220, c: '#d04444' },
      { n: '3.4 管程', pts: '封装 · 条件变量 · 互斥性', y: 280, c: '#1f9d63' },
      { n: '3.5 死锁 ★', pts: '四条件 · 预防 · 银行家算法 · 检测解除', y: 340, c: '#e8783a' },
      { n: '3.5 银行家算法 ★', pts: '安全序列 · 试探分配 · 安全/不安全状态', y: 400, c: '#e8783a' },
    ];
    const paths = branches.map(b => `<path d="M170,230 C230,230 240,${b.y} 300,${b.y}" fill="none" stroke="${b.c}" stroke-width="2" opacity="0.5"/>`).join('');
    const nodes = branches.map(b => `
      <rect x="300" y="${b.y - 18}" width="300" height="36" rx="8" fill="${b.c}" opacity="0.10"/>
      <rect x="300" y="${b.y - 18}" width="6" height="36" rx="3" fill="${b.c}"/>
      <text x="318" y="${b.y - 2}" font-size="13" font-weight="700" fill="${b.c}">${b.n}</text>
      <text x="318" y="${b.y + 13}" font-size="11" fill="#5a6478">${b.pts}</text>`).join('');
    return `<svg viewBox="0 0 620 450" width="620" height="450">
      <rect x="20" y="200" width="150" height="60" rx="10" fill="#2b3a8c"/>
      <text x="95" y="225" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">第三章</text>
      <text x="95" y="245" text-anchor="middle" fill="#cfd6f5" font-size="12">同步·互斥·死锁</text>
      ${paths}${nodes}
      <text x="310" y="438" text-anchor="middle" font-size="11" fill="#8b93a7">★ PV操作大题与银行家算法为本操作系统必考，占分最高</text>
    </svg>`;
  }

  const badge = $('#progressBadge');
  function updateProgress() {
    const p = Math.round(seen.size / sections.length * 100);
    badge.textContent = p + '%';
    badge.title = `已掌握 ${seen.size}/${sections.length} 小节`;
  }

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

  seen = loadSeen(); quizState = loadQuiz();
  renderToc(); renderLearn(); updateProgress(); onScroll();
})();
