/* =========================================================
   生成器：从各独立章节页 cn-chXX/js/{content,quiz}.js
   派生枢纽页 co-architecture/js/data/cnXX.js (ALL_DATA 格式)
   用法: node co-architecture/tools/sync-cn-data.js
   内容以 cn-chXX/js/content.js 为唯一真相源；改完内容后重跑本脚本即可同步枢纽页。
   ========================================================= */
const fs = require('fs');
const path = require('path');

const BASE = '/Users/winston/code';
const OUT_DIR = path.join(BASE, 'co-architecture/js/data');

const chapters = [
  { key: 'cn02', dir: 'cn-ch02' },
  { key: 'cn03', dir: 'cn-ch03' },
  { key: 'cn04', dir: 'cn-ch04' },
  { key: 'cn05', dir: 'cn-ch05' },
  { key: 'cn06', dir: 'cn-ch06' },
];

function extractObjBody(src, varName) {
  // 从 "const VAR = { ... };" 中提取 "{ ... }" 的原始文本（保留模板字面量格式）
  const m = src.match(new RegExp('const\\s+' + varName + '\\s*=\\s*'));
  if (!m) throw new Error('未找到 const ' + varName);
  let rest = src.slice(m.index + m[0].length);
  rest = rest.replace(/;\s*$/, ''); // 去掉结尾分号
  return rest.trim(); // "{ ... }"
}

function extractQuestionsBody(src) {
  // 从 "const QUIZ_DATA = { questions: [ <qs> ] };" 提取 "<qs>" 原始文本
  const m = src.match(/const\s+QUIZ_DATA\s*=\s*\{\s*questions\s*:\s*\[/);
  if (!m) throw new Error('未找到 QUIZ_DATA.questions');
  const after = src.slice(m.index + m[0].length); // "<qs> ] };"
  const close = src.lastIndexOf(']'); // questions 数组的闭合括号
  return src.slice(m.index + m[0].length, close).trim();
}

for (const ch of chapters) {
  const contentSrc = fs.readFileSync(path.join(BASE, ch.dir, 'js/content.js'), 'utf8');
  const quizSrc = fs.readFileSync(path.join(BASE, ch.dir, 'js/quiz.js'), 'utf8');

  const objBody = extractObjBody(contentSrc, 'CHAPTER_DATA');
  const qsBody = extractQuestionsBody(quizSrc);

  const hub =
`window.ALL_DATA = window.ALL_DATA || {};
window.ALL_DATA["${ch.key}"] = Object.assign(
${objBody},
{ quiz: { questions: [
${qsBody}
] }.questions }
);
`;

  fs.writeFileSync(path.join(OUT_DIR, ch.key + '.js'), hub);
  const secCount = (contentSrc.match(/id:\s*"/g) || []).length;
  const qCount = (quizSrc.match(/type:\s*"/g) || []).length;
  console.log(`${ch.key}.js  ->  sections=${secCount}  quiz=${qCount}`);
}
console.log('done.');
