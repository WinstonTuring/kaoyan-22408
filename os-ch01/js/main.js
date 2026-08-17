/* =========================================================
   操作系统 · 第一章 操作系统概述 · 主逻辑
   ========================================================= */
(function () {
  'use strict';

  const S_SEEN = 'os_ch01_seen';
  const S_QUIZ = 'os_ch01_quiz';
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
        <span class="toc-num">${s.num}</span>
        <span>${s.title}</span>
        <span class="toc-check">✓</span>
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
        if (answered) { if (oi === q.answer) cls += ' correct'; else if (oi === chosenIdx) cls += ' wrong'; }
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
    { title: '并发 vs 并行', desc: '并发=时间间隔内交替(单核可)，并行=同时(需多核)', lvl: 'h' },
    { title: '四大特征：并发/共享/虚拟/异步', desc: '并发与共享互为条件，虚拟的三种体现(处理器/内存/设备)', lvl: 'h' },
    { title: '内核态与用户态切换', desc: '用户态→内核态靠中断/异常/系统调用(硬件完成)，反向靠特权指令改PSW', lvl: 'h' },
    { title: '特权指令 vs 非特权指令', desc: 'I/O/停机/改PSW等只能在核心态执行，用户态执行产生异常', lvl: 'h' },
    { title: '中断 vs 异常', desc: '外中断异步可屏蔽；异常同步(缺页/除零/系统调用)', lvl: 'm' },
    { title: '系统调用', desc: '用户程序进入内核的唯一入口，比普通函数调用开销大', lvl: 'm' },
    { title: '批处理/分时/实时对比', desc: '效率高无交互 / 交互强 / 及时性可靠性最高', lvl: 'm' },
    { title: '大内核 vs 微内核', desc: '大内快而脆(Linux)，微核慢而稳(Windows NT)', lvl: 'm' },
    { title: '四大管理功能', desc: '处理机/存储器/设备/文件管理', lvl: 'l' },
    { title: '系统接口', desc: '命令接口(联机/脱机)、程序接口(系统调用)、GUI', lvl: 'l' },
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
      { n: '1.1 基本概念', pts: '定义 · 四大管理 · 接口 · 四大特征', y: 40, c: '#3a8fd0' },
      { n: '1.2 发展与分类', pts: '批处理 · 分时 · 实时 · 网络/分布式', y: 100, c: '#c98a1e' },
      { n: '1.3 运行环境 ★', pts: '内核态/用户态 · 特权指令 · 系统调用 · 中断异常', y: 160, c: '#d04444' },
      { n: '1.4 体系结构', pts: '大内核(Linux) vs 微内核(Windows NT)', y: 220, c: '#1f9d63' },
    ];
    const paths = branches.map(b => `<path d="M170,140 C230,140 240,${b.y} 300,${b.y}" fill="none" stroke="${b.c}" stroke-width="2" opacity="0.5"/>`).join('');
    const nodes = branches.map(b => `
      <rect x="300" y="${b.y - 18}" width="300" height="36" rx="8" fill="${b.c}" opacity="0.10"/>
      <rect x="300" y="${b.y - 18}" width="6" height="36" rx="3" fill="${b.c}"/>
      <text x="318" y="${b.y - 2}" font-size="13" font-weight="700" fill="${b.c}">${b.n}</text>
      <text x="318" y="${b.y + 13}" font-size="11" fill="#5a6478">${b.pts}</text>`).join('');
    return `<svg viewBox="0 0 620 280" width="620" height="280">
      <rect x="20" y="110" width="150" height="60" rx="10" fill="#2b3a8c"/>
      <text x="95" y="135" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">第一章</text>
      <text x="95" y="155" text-anchor="middle" fill="#cfd6f5" font-size="12">操作系统概述</text>
      ${paths}${nodes}
      <text x="310" y="265" text-anchor="middle" font-size="11" fill="#8b93a7">★ 运行环境（状态切换/系统调用/中断异常）为本章重点，也是全书基础</text>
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
