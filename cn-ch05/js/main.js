(function () {
  'use strict';
  const S_SEEN='cn_ch05_seen',S_QUIZ='cn_ch05_quiz';
  const sections=CHAPTER_DATA.sections;const secNumMap={};sections.forEach(s=>secNumMap[s.id]=s.num);
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  let seen,quizState;
  function loadSeen(){try{return new Set(JSON.parse(localStorage.getItem(S_SEEN)||'[]'))}catch(e){return new Set()}}
  function saveSeen(){try{localStorage.setItem(S_SEEN,JSON.stringify([...seen]))}catch(e){}}
  function loadQuiz(){try{return JSON.parse(localStorage.getItem(S_QUIZ)||'{}')}catch(e){return{}}}
  function saveQuiz(){try{localStorage.setItem(S_QUIZ,JSON.stringify(quizState))}catch(e){}}
  const tocEl=$('#toc');
  function renderToc(){tocEl.innerHTML=sections.map(s=>`<button class="toc-item ${seen.has(s.id)?'done':''}" data-id="${s.id}"><span class="toc-num">${s.num}</span><span>${s.title}</span><span class="toc-check">✓</span></button>`).join('')}
  function markSeen(id){seen.add(id);saveSeen();$$('.toc-item').forEach(b=>b.classList.toggle('done',seen.has(b.dataset.id)));$$('.mark-btn').forEach(b=>b.textContent=seen.has(b.dataset.id)?'✓ 已标记掌握':'标记本节已掌握');updateProgress()}
  const learnEl=$('#view-learn');
  function renderLearn(){learnEl.innerHTML=sections.map(s=>`<article class="section-card" id="${s.id}"><div class="section-head"><span class="section-kicker">${s.kicker}</span><h2>${s.num}　${s.title}</h2><p class="lead">${s.lead}</p></div><div class="section-body">${s.body}</div><div style="margin-top:28px;padding-top:18px;border-top:1px dashed var(--c-line-strong)"><button class="btn mark-btn" data-id="${s.id}">${seen.has(s.id)?'✓ 已标记掌握':'标记本节已掌握'}</button></div></article>`).join('')}
  const views={learn:$('#view-learn'),quiz:$('#view-quiz'),summary:$('#view-summary')};let cur='learn';
  function switchView(v){if(v===cur)return;Object.keys(views).forEach(k=>views[k].classList.toggle('hidden',k!==v));$$('.topnav-btn').forEach(b=>b.classList.toggle('active',b.dataset.view===v));cur=v;if(v==='quiz')renderQuiz();if(v==='summary')renderSummary();window.scrollTo({top:0,behavior:'smooth'})}
  $$('.topnav-btn').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));
  const quizListEl=$('#quizList'),quizStatsEl=$('#quizStats');
  function renderQuiz(){const qs=QUIZ_DATA.questions,letters=['A','B','C','D'];
    quizListEl.innerHTML=qs.map((q,i)=>{const opts=q.type==='tf'?['正确','错误']:q.options;const chosen=quizState[i];const chosenIdx=chosen?chosen.startsWith('wrong:')?+chosen.split(':')[1]:q.answer:null;const answered=!!chosen;const isCorrect=chosen==='correct';
    const optsHtml=opts.map((o,oi)=>{let cls='quiz-opt';if(answered){if(oi===q.answer)cls+=' correct';else if(oi===chosenIdx)cls+=' wrong'}return `<div class="${cls}" data-i="${i}" data-oi="${oi}"><span class="opt-letter">${letters[oi]}</span><span>${o}</span></div>`}).join('');
    const resHtml=answered?`<div class="quiz-result ${isCorrect?'correct':'wrong'} show"><div class="res-label">${isCorrect?'✓ 回答正确':'✗ 回答错误'}</div><div class="res-explain">${q.explain}</div></div>`:'';
    const secTag=secNumMap[q.sec]?`<span style="font-size:11px;color:var(--c-ink-faint);margin-left:8px;font-weight:400">[知识点 ${secNumMap[q.sec]}]</span>`:'';
    return `<div class="quiz-card"><div class="quiz-q"><span class="q-tag ${q.type==='tf'?'tf':''}">${q.type==='tf'?'判断':'选择'}</span><span class="q-text"><span class="q-num">${i+1}.</span>${q.q}${secTag}</span></div><div class="quiz-options">${optsHtml}</div>${resHtml}</div>`}).join('');
    const answered=Object.keys(quizState).length,correct=Object.values(quizState).filter(x=>x==='correct').length;
    quizStatsEl.textContent=`共 ${qs.length} 题 · 已答 ${answered} · 正确 ${correct} · 正确率 ${answered?Math.round(correct/answered*100):0}%`}
  quizListEl.addEventListener('click',e=>{const opt=e.target.closest('.quiz-opt');if(!opt)return;const i=+opt.dataset.i,oi=+opt.dataset.oi;if(quizState[i])return;const q=QUIZ_DATA.questions[i];quizState[i]=oi===q.answer?'correct':'wrong:'+oi;saveQuiz();renderQuiz()});
  $('#quizReset').addEventListener('click',()=>{if(!confirm('确定清空本章答题记录？'))return;quizState={};saveQuiz();renderQuiz()});
  const summaryEl=$('#summaryBody');
  function renderSummary(){const hot=CHAPTER_DATA.hotspots||[];const lvlTag={h:{cls:'h',txt:'高频'},m:{cls:'m',txt:'中频'},l:{cls:'l',txt:'低频'}};
    const hotHtml=hot.map(h=>`<div class="hot-item lvl-${h.lvl}"><span class="hot-tag ${lvlTag[h.lvl].cls}">${lvlTag[h.lvl].txt}</span><div class="hot-title">${h.title}</div><div class="hot-desc">${h.desc}</div></div>`).join('');
    summaryEl.innerHTML=`<p style="color:var(--c-ink-soft);margin-bottom:18px">本章高频考点清单：</p><div class="hot-list">${hotHtml}</div>`}
  const badge=$('#progressBadge');
  function updateProgress(){const p=Math.round(seen.size/sections.length*100);badge.textContent=p+'%';badge.title=`已掌握 ${seen.size}/${sections.length} 小节`}
  tocEl.addEventListener('click',e=>{const item=e.target.closest('.toc-item');if(!item)return;const id=item.dataset.id;if(cur!=='learn')switchView('learn');const el=document.getElementById(id);if(el)setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'start'}),60);markSeen(id)});
  learnEl.addEventListener('click',e=>{const btn=e.target.closest('.mark-btn');if(!btn)return;markSeen(btn.dataset.id)});
  function onScroll(){$('#backToTop').classList.toggle('show',window.scrollY>500);if(cur!=='learn')return;let curId=sections[0].id;for(const s of sections){const el=document.getElementById(s.id);if(el&&el.getBoundingClientRect().top<150)curId=s.id}$$('.toc-item').forEach(b=>b.classList.toggle('active',b.dataset.id===curId))}
  window.addEventListener('scroll',onScroll,{passive:true});$('#backToTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  seen=loadSeen();quizState=loadQuiz();renderToc();renderLearn();updateProgress();onScroll();
})();
