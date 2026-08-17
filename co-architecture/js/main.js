/* =========================================================
   408考研 · 计算机组成原理 & 操作系统 · 全章整合网站 · 主逻辑
   数据来源：js/data/chXX.js(计组7章) + js/data/osXX.js(操作6章)
   功能：课程切换 + 各课程内章节切换 + 三视图 + 进度
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 章节定义（按课程分组） ---------- */
  const COURSES = {
    co: {
      name: '计算机组成原理',
      chapters: [
        { key: 'ch01', short: '概论',   full: '第一章 计算机系统概论' },
        { key: 'ch02', short: '数据运算', full: '第二章 数据的表示和运算' },
        { key: 'ch03', short: '存储系统', full: '第三章 存储系统' },
        { key: 'ch04', short: '指令系统', full: '第四章 指令系统' },
        { key: 'ch05', short: 'CPU',    full: '第五章 中央处理器' },
        { key: 'ch06', short: '总线',    full: '第六章 总线' },
        { key: 'ch07', short: 'I/O系统', full: '第七章 输入输出系统' },
      ],
    },
    os: {
      name: '操作系统',
      chapters: [
        { key: 'os01', short: '概述',     full: '第一章 操作系统概述' },
        { key: 'os02', short: '进程线程',  full: '第二章 进程与线程' },
        { key: 'os03', short: '同步死锁',  full: '第三章 同步、互斥与死锁' },
        { key: 'os04', short: '内存管理',  full: '第四章 内存管理' },
        { key: 'os05', short: '文件管理',  full: '第五章 文件管理' },
        { key: 'os06', short: 'I/O管理',   full: '第六章 I/O管理' },
      ],
    },
    net: {
      name: '计算机网络',
      chapters: [
        { key: 'cn01', short: '体系结构',  full: '第一章 计算机网络体系结构' },
        { key: 'cn02', short: '物理层',    full: '第二章 物理层' },
        { key: 'cn03', short: '链路层',    full: '第三章 数据链路层' },
        { key: 'cn04', short: '网络层',    full: '第四章 网络层' },
        { key: 'cn05', short: '传输层',    full: '第五章 传输层' },
        { key: 'cn06', short: '应用层',    full: '第六章 应用层' },
      ],
    },
    ds: {
      name: '数据结构',
      chapters: [
        { key: 'ds01', short: '绪论',     full: '第一章 绪论' },
        { key: 'ds02', short: '线性表',    full: '第二章 线性表' },
        { key: 'ds03', short: '栈队列',    full: '第三章 栈和队列' },
        { key: 'ds04', short: '树',       full: '第四章 树' },
        { key: 'ds05', short: '图',       full: '第五章 图' },
        { key: 'ds06', short: '查找',     full: '第六章 查找' },
        { key: 'ds07', short: '排序',     full: '第七章 排序' },
      ],
    },
    math: {
      name: '考研数学',
      chapters: [
        { key: 'mh01', short: '极限连续', full: '高数·第一章 函数、极限与连续' },
        { key: 'mh02', short: '一元微分', full: '高数·第二章 一元函数微分学' },
        { key: 'mh03', short: '一元积分', full: '高数·第三章 一元函数积分学' },
        { key: 'mh04', short: '多元微分', full: '高数·第四章 多元函数微分学' },
        { key: 'mh05', short: '二重积分', full: '高数·第五章 二重积分' },
        { key: 'mh07', short: '微分方程', full: '高数·第六章 常微分方程' },
        { key: 'ml01', short: '行列式', full: '线代·第一章 行列式' },
        { key: 'ml02', short: '矩阵',   full: '线代·第二章 矩阵' },
        { key: 'ml03', short: '向量方程组', full: '线代·第三章 向量与线性方程组' },
        { key: 'ml04', short: '特征值', full: '线代·第四章 特征值与二次型' },
      ],
    },
    en: {
      name: '考研英语',
      chapters: [
        { key: 'en01', short: '词汇',     full: '英语·第一章 核心词汇与词根词缀' },
        { key: 'en02', short: '语法长难句', full: '英语·第二章 语法与长难句分析' },
        { key: 'en03', short: '阅读理解',  full: '英语·第三章 阅读理解技巧' },
        { key: 'en04', short: '新题型',    full: '英语·第四章 新题型解题策略' },
        { key: 'en05', short: '翻译',     full: '英语·第五章 英译汉翻译技巧' },
        { key: 'en06', short: '写作',     full: '英语·第六章 写作(应用文与图画作文)' },
      ],
    },
    pol: {
      name: '考研政治',
      chapters: [
        { key: 'pm01', short: '哲学基础', full: '马原·第一章 马克思主义哲学基础' },
        { key: 'pm02', short: '认识论',   full: '马原·第二章 认识论' },
        { key: 'pm03', short: '唯物史观', full: '马原·第三章 唯物史观' },
        { key: 'pm04', short: '政经',     full: '马原·第四章 资本主义经济原理' },
        { key: 'pm05', short: '科社',     full: '马原·第五章 科学社会主义' },
        { key: 'ps01', short: '毛泽东思想', full: '毛中特·第一章 毛泽东思想' },
        { key: 'ps02', short: '社会主义改造', full: '毛中特·第二章 社会主义改造理论' },
        { key: 'ps03', short: '习思想',   full: '毛中特·第三章 习近平新时代中国特色社会主义思想' },
        { key: 'ps04', short: '五位一体', full: '毛中特·第四章 五位一体总体布局' },
        { key: 'ps05', short: '四个全面', full: '毛中特·第五章 四个全面与党的建设' },
        { key: 'ph01', short: '史纲',     full: '史纲·中国近现代史纲要' },
        { key: 'pt01', short: '思修法基', full: '思修法基·思想道德与法治' },
        { key: 'pf01', short: '形政当代', full: '形政·形势与政策及当代世界' },
      ],
    },
  };

  const S_SEEN = 'co_os_all_seen';
  const S_QUIZ = 'co_os_all_quiz';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- 数据获取 ---------- */
  function getChapterData(chKey) { return window.ALL_DATA && window.ALL_DATA[chKey]; }
  function getTitle(d) { return (d.meta && d.meta.title) ? d.meta.title : (d.title || ''); }
  function getSubtitle(d) { return (d.meta && d.meta.subtitle) ? d.meta.subtitle : (d.subtitle || ''); }
  function getHotspots(d) { return d.hotspots || []; }

  /* ---------- 存储读写 ---------- */
  let seenData, quizData;
  function loadSeen() { try { return JSON.parse(localStorage.getItem(S_SEEN) || '{}'); } catch (e) { return {}; } }
  function saveSeen() { try { localStorage.setItem(S_SEEN, JSON.stringify(seenData)); } catch (e) {} }
  function loadQuiz() { try { return JSON.parse(localStorage.getItem(S_QUIZ) || '{}'); } catch (e) { return {}; } }
  function saveQuiz() { try { localStorage.setItem(S_QUIZ, JSON.stringify(quizData)); } catch (e) {} }
  function getSeenSet(chKey) { return new Set(seenData[chKey] || []); }
  function markSeen(chKey, secId) { if (!seenData[chKey]) seenData[chKey] = []; if (!seenData[chKey].includes(secId)) seenData[chKey].push(secId); saveSeen(); }
  function getQuizState(chKey) { return quizData[chKey] || {}; }
  function setQuizState(chKey, idx, val) { if (!quizData[chKey]) quizData[chKey] = {}; quizData[chKey][idx] = val; saveQuiz(); }
  function resetQuizState(chKey) { quizData[chKey] = {}; saveQuiz(); }

  /* ---------- 状态 ---------- */
  let curCourse = 'co';
  let curChapter = 'ch01';
  let curView = 'learn';
  const views = { learn: $('#view-learn'), quiz: $('#view-quiz'), summary: $('#view-summary') };

  function getCurChapters() { return COURSES[curCourse].chapters; }
  function findChapter(chKey) {
    for (const c of Object.values(COURSES))
      for (const ch of c.chapters) if (ch.key === chKey) return ch;
    return null;
  }

  /* ---------- 课程切换 ---------- */
  function switchCourse(course) {
    if (course === curCourse) return;
    curCourse = course;
    curChapter = COURSES[course].chapters[0].key;
    $$('.course-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.course === course);
      t.classList.toggle('os-active', course === 'os' && t.dataset.course === 'os');
      t.classList.toggle('net-active', course === 'net' && t.dataset.course === 'net');
    });
    document.body.classList.toggle('course-os', course === 'os');
    document.body.classList.toggle('course-net', course === 'net');
    renderChapterBar();
    renderSidebar();
    renderContent();
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.course-tab').forEach(t => t.addEventListener('click', () => switchCourse(t.dataset.course)));

  /* ---------- 章节切换条 ---------- */
  const chapterBar = $('#chapterBar');
  function renderChapterBar() {
    const chs = getCurChapters();
    chapterBar.innerHTML = chs.map(c => {
      const d = getChapterData(c.key);
      const total = d ? d.sections.length : 0;
      const done = getSeenSet(c.key).size;
      const full = total > 0 && done === total;
      return `<button class="chapter-btn ${c.key === curChapter ? 'active' : ''}" data-ch="${c.key}">
        <span class="ch-num">${c.key.replace(/^[a-z]+/, '')}</span>
        <span>${c.short}</span>
        ${full ? '<span class="ch-progress">✓</span>' : ''}
      </button>`;
    }).join('');
  }
  chapterBar.addEventListener('click', e => {
    const btn = e.target.closest('.chapter-btn');
    if (!btn) return;
    curChapter = btn.dataset.ch;
    $$('.chapter-btn').forEach(b => b.classList.toggle('active', b.dataset.ch === curChapter));
    renderSidebar();
    renderContent();
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 侧边目录 ---------- */
  const tocEl = $('#toc');
  function renderSidebar() {
    const d = getChapterData(curChapter);
    if (!d) { tocEl.innerHTML = '<p style="color:#8b93a7;font-size:13px;padding:8px">数据加载中...</p>'; return; }
    const seen = getSeenSet(curChapter);
    const chInfo = findChapter(curChapter);
    $('#sidebarTitle').textContent = chInfo.short + ' · 目录';
    tocEl.innerHTML = d.sections.map(s => `
      <button class="toc-item ${seen.has(s.id) ? 'done' : ''}" data-id="${s.id}">
        <span class="toc-num">${s.num}</span><span>${s.title}</span><span class="toc-check">✓</span>
      </button>`).join('');
  }

  /* ---------- 内容渲染 ---------- */
  function renderContent() {
    const d = getChapterData(curChapter);
    if (!d) return;
    if (curView === 'learn') renderLearn(d);
    if (curView === 'quiz') renderQuizView(d);
    if (curView === 'summary') renderSummaryView(d);
  }

  const learnEl = $('#view-learn');
  function renderLearn(d) {
    const seen = getSeenSet(curChapter);
    const chInfo = findChapter(curChapter);
    learnEl.innerHTML = `
      <div class="chapter-header">
        <h2>${chInfo.full}</h2>
        <p>${getSubtitle(d)} · 共 ${d.sections.length} 小节</p>
      </div>` + d.sections.map(s => `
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
    updateMarkButtons();
  }
  function updateMarkButtons() {
    const seen = getSeenSet(curChapter);
    $$('.mark-btn').forEach(b => b.textContent = seen.has(b.dataset.id) ? '✓ 已标记掌握' : '标记本节已掌握');
  }

  /* ---------- 题目视图 ---------- */
  const quizListEl = $('#quizList');
  const quizStatsEl = $('#quizStats');
  function renderQuizView(d) {
    const qs = d.quiz || [];
    const chInfo = findChapter(curChapter);
    $('#quizTitle').textContent = chInfo.full + ' · 练习';
    if (!qs.length) { quizListEl.innerHTML = '<p style="color:#8b93a7">本章暂无题目</p>'; quizStatsEl.textContent = '共 0 题'; return; }
    const state = getQuizState(curChapter);
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const secMap = {}; d.sections.forEach(s => secMap[s.id] = s.num);
    quizListEl.innerHTML = qs.map((q, i) => {
      const opts = q.type === 'tf' ? ['正确', '错误'] : q.options;
      const chosen = state[i];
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
      const secTag = secMap[q.sec] ? `<span style="font-size:11px;color:var(--c-ink-faint);margin-left:8px;font-weight:400">[知识点 ${secMap[q.sec]}]</span>` : '';
      return `<div class="quiz-card">
        <div class="quiz-q"><span class="q-tag ${q.type === 'tf' ? 'tf' : ''}">${q.type === 'tf' ? '判断' : '选择'}</span>
        <span class="q-text"><span class="q-num">${i + 1}.</span>${q.q}${secTag}</span></div>
        <div class="quiz-options">${optsHtml}</div>${resHtml}</div>`;
    }).join('');
    const answered = Object.keys(state).length;
    const correct = Object.values(state).filter(x => x === 'correct').length;
    quizStatsEl.textContent = `共 ${qs.length} 题 · 已答 ${answered} · 正确 ${correct} · 正确率 ${answered ? Math.round(correct / answered * 100) : 0}%`;
  }
  quizListEl.addEventListener('click', e => {
    const opt = e.target.closest('.quiz-opt');
    if (!opt) return;
    const i = +opt.dataset.i, oi = +opt.dataset.oi;
    const state = getQuizState(curChapter);
    if (state[i]) return;
    const d = getChapterData(curChapter);
    const q = d.quiz[i];
    setQuizState(curChapter, i, oi === q.answer ? 'correct' : 'wrong:' + oi);
    renderQuizView(d);
    updateProgress();
  });
  $('#quizReset').addEventListener('click', () => {
    if (!confirm('确定要清空本章答题记录吗？')) return;
    resetQuizState(curChapter);
    renderQuizView(getChapterData(curChapter));
    updateProgress();
  });

  /* ---------- 知识图谱视图 ---------- */
  function renderSummaryView(d) {
    const chInfo = findChapter(curChapter);
    $('#summaryTitle').textContent = chInfo.short + ' · 知识图谱与考点速览';
    const hot = getHotspots(d);
    const lvlTag = { h: { cls: 'h', txt: '高频' }, m: { cls: 'm', txt: '中频' }, l: { cls: 'l', txt: '低频' } };
    const hotHtml = hot.map(h => `
      <div class="hot-item lvl-${h.lvl}">
        <span class="hot-tag ${lvlTag[h.lvl].cls}">${lvlTag[h.lvl].txt}</span>
        <div class="hot-title">${h.title}</div><div class="hot-desc">${h.desc}</div>
      </div>`).join('');
    $('#summaryBody').innerHTML = `
      <p style="color:var(--c-ink-soft);margin-bottom:18px">下图为本章知识脉络总览，右侧为本章高频考点清单，可作为冲刺复习提纲。</p>
      <div class="mindmap-wrap">${d.mindmap || mindmapDefault(d)}</div>
      <h3 class="sub" style="margin-top:30px">本章高频考点清单</h3>
      <div class="hot-list">${hotHtml || '<p style="color:#8b93a7">暂无考点数据</p>'}</div>`;
  }
  function mindmapDefault(d) {
    const branches = d.sections.map((s, i) => ({
      n: s.num + ' ' + s.title, pts: s.kicker, y: 40 + i * 60,
      c: ['#3a8fd0','#d04444','#1f9d63','#e8783a','#c98a1e','#2b3a8c'][i % 6],
    }));
    const paths = branches.map(b => `<path d="M170,${20+branches.length*30} C230,${20+branches.length*30} 240,${b.y} 300,${b.y}" fill="none" stroke="${b.c}" stroke-width="2" opacity="0.5"/>`).join('');
    const nodes = branches.map(b => `
      <rect x="300" y="${b.y - 18}" width="320" height="36" rx="8" fill="${b.c}" opacity="0.10"/>
      <rect x="300" y="${b.y - 18}" width="6" height="36" rx="3" fill="${b.c}"/>
      <text x="318" y="${b.y - 2}" font-size="13" font-weight="700" fill="${b.c}">${b.n}</text>
      <text x="318" y="${b.y + 13}" font-size="11" fill="#5a6478">${b.pts}</text>`).join('');
    const h = 40 + branches.length * 60 + 40;
    return `<svg viewBox="0 0 640 ${h}" width="640" height="${h}">
      <rect x="20" y="${20+branches.length*30-30}" width="150" height="60" rx="10" fill="#2b3a8c"/>
      <text x="95" y="${20+branches.length*30-5}" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">本章</text>
      <text x="95" y="${20+branches.length*30+15}" text-anchor="middle" fill="#cfd6f5" font-size="12">知识脉络</text>
      ${paths}${nodes}</svg>`;
  }

  /* ---------- 视图切换 ---------- */
  $$('.topnav-btn').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.view;
    if (v === curView) return;
    Object.keys(views).forEach(k => views[k].classList.toggle('hidden', k !== v));
    $$('.topnav-btn').forEach(b2 => b2.classList.toggle('active', b2.dataset.view === v));
    curView = v;
    renderContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));

  /* ---------- 目录/标记交互 ---------- */
  tocEl.addEventListener('click', e => {
    const item = e.target.closest('.toc-item');
    if (!item) return;
    const id = item.dataset.id;
    if (curView !== 'learn') {
      $$('.topnav-btn').forEach(b2 => b2.classList.toggle('active', b2.dataset.view === 'learn'));
      Object.keys(views).forEach(k => views[k].classList.toggle('hidden', k !== 'learn'));
      curView = 'learn';
      renderContent();
    }
    const el = document.getElementById(id);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    markSeen(curChapter, id);
    $$('.toc-item').forEach(b => b.classList.toggle('done', getSeenSet(curChapter).has(b.dataset.id)));
    updateMarkButtons();
    updateProgress();
  });
  learnEl.addEventListener('click', e => {
    const btn = e.target.closest('.mark-btn');
    if (!btn) return;
    markSeen(curChapter, btn.dataset.id);
    updateMarkButtons();
    $$('.toc-item').forEach(b => b.classList.toggle('done', getSeenSet(curChapter).has(b.dataset.id)));
    updateProgress();
  });

  /* ---------- 进度 ---------- */
  const badge = $('#progressBadge');
  function updateProgress() {
    let totalSec = 0, totalDone = 0;
    for (const course of Object.values(COURSES)) {
      for (const c of course.chapters) {
        const d = getChapterData(c.key);
        if (!d) continue;
        totalSec += d.sections.length;
        totalDone += getSeenSet(c.key).size;
      }
    }
    const pct = totalSec ? Math.round(totalDone / totalSec * 100) : 0;
    badge.textContent = pct + '%';
    badge.title = `全局进度：已掌握 ${totalDone}/${totalSec} 小节（计组+操作系统）`;
    $$('.chapter-btn').forEach(b => {
      const d = getChapterData(b.dataset.ch);
      if (!d) return;
      const done = getSeenSet(b.dataset.ch).size;
      const full = done === d.sections.length && d.sections.length > 0;
      const existing = b.querySelector('.ch-progress');
      if (full && !existing) b.insertAdjacentHTML('beforeend', '<span class="ch-progress">✓</span>');
      else if (!full && existing) existing.remove();
    });
  }

  /* ---------- 滚动高亮 ---------- */
  function onScroll() {
    $('#backToTop').classList.toggle('show', window.scrollY > 500);
    if (curView !== 'learn') return;
    const d = getChapterData(curChapter);
    if (!d) return;
    let curId = d.sections[0].id;
    for (const s of d.sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top < 150) curId = s.id;
    }
    $$('.toc-item').forEach(b => b.classList.toggle('active', b.dataset.id === curId));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  $('#backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 初始化 ---------- */
  function init() {
    seenData = loadSeen();
    quizData = loadQuiz();
    renderChapterBar();
    renderSidebar();
    renderContent();
    updateProgress();
    onScroll();
  }
  if (window.ALL_DATA) init();
  else window.addEventListener('load', init);
})();
