/* =========================================================
   第五章 中央处理器 CPU · 主逻辑
   ========================================================= */
(function () {
  'use strict';

  const S_SEEN = 'cpu408_seen';
  const S_QUIZ = 'cpu408_quiz';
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
    { title: '流水线三类冒险及解决', desc: '结构/数据(RAW)/控制冒险的成因、转发/停顿/分支预测', lvl: 'h' },
    { title: '流水线性能指标计算', desc: 'T=(k+n-1)Δt、吞吐率、加速比、效率、瓶颈段', lvl: 'h' },
    { title: 'CPU寄存器归属与可见性', desc: 'PC/IR/MAR/MDR不可见(控制器) vs 通用寄存器/ACC/PSW可见', lvl: 'h' },
    { title: '硬布线 vs 微程序控制器', desc: '速度/修改/适用场景对比，与CISC/RISC呼应', lvl: 'm' },
    { title: '微程序概念层级与字段编码', desc: '微命令→微指令→微程序，水平/垂直型，字段编码留空', lvl: 'm' },
    { title: '数据通路单总线ALU节拍', desc: '单/双/三总线ALU运算3/2/1节拍，Y/Z暂存器', lvl: 'm' },
    { title: '指令周期与数据流', desc: '取指/间址/执行/中断周期，各自数据流动', lvl: 'm' },
    { title: 'Load-Use冒险必停顿', desc: 'LOAD后紧跟立即用，转发来不及需停顿一拍', lvl: 'm' },
    { title: '超标量与超流水线', desc: '空间并行(多部件) vs 时间并行(多段数)', lvl: 'l' },
    { title: '控制方式', desc: '同步/异步/联合控制', lvl: 'l' },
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
      { n: '5.1 CPU 结构', pts: '运算器+控制器 · 寄存器可见性', y: 40, c: '#3a8fd0' },
      { n: '5.2 指令执行过程', pts: '指令周期 · 取指/间址/执行/中断', y: 100, c: '#c98a1e' },
      { n: '5.3 数据通路', pts: '单/双/三总线 · ALU节拍', y: 160, c: '#2b3a8c' },
      { n: '5.4 控制器', pts: '硬布线(快/RISC) vs 微程序(易/CISC)', y: 220, c: '#1f9d63' },
      { n: '5.5 微程序详解', pts: '微命令/微指令/微程序 · 字段编码', y: 280, c: '#1f9d63' },
      { n: '5.6 流水线性能 ★', pts: '时空图 · T/TP/S/E · 瓶颈段', y: 340, c: '#d04444' },
      { n: '5.7 流水线冒险 ★', pts: '结构/数据(RAW)/控制 · 转发/停顿', y: 400, c: '#d04444' },
    ];
    const paths = branches.map(b => `<path d="M170,230 C230,230 240,${b.y} 300,${b.y}" fill="none" stroke="${b.c}" stroke-width="2" opacity="0.5"/>`).join('');
    const nodes = branches.map(b => `
      <rect x="300" y="${b.y - 18}" width="300" height="36" rx="8" fill="${b.c}" opacity="0.10"/>
      <rect x="300" y="${b.y - 18}" width="6" height="36" rx="3" fill="${b.c}"/>
      <text x="318" y="${b.y - 2}" font-size="13" font-weight="700" fill="${b.c}">${b.n}</text>
      <text x="318" y="${b.y + 13}" font-size="11" fill="#5a6478">${b.pts}</text>`).join('');
    return `<svg viewBox="0 0 620 450" width="620" height="450">
      <rect x="20" y="200" width="150" height="60" rx="10" fill="#2b3a8c"/>
      <text x="95" y="225" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">第五章</text>
      <text x="95" y="245" text-anchor="middle" fill="#cfd6f5" font-size="12">中央处理器</text>
      ${paths}${nodes}
      <text x="310" y="438" text-anchor="middle" font-size="11" fill="#8b93a7">★ 指令流水线（性能+冒险）为本章乃至全书重中之重，占分最高</text>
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
