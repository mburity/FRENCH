// Validates all course content: ids, syllabus coverage, exercise shapes.
// Usage: node tools/check-content.js [LEVEL]
const fs = require('fs');
const path = require('path');
global.window = { COURSE: [] };
global.COURSE = window.COURSE;
const dir = path.join(__dirname, '..', 'app', 'content');
const html = fs.readFileSync(path.join(__dirname, '..', 'app', 'index.html'), 'utf8');
const files = [...html.matchAll(/src="content\/([^"]+)"/g)].map(m => m[1]).filter(f => !['skills.js', 'vocabulary.js', 'extras.js'].includes(f));
for (const f of files) { global.COURSE = window.COURSE; require(path.join(dir, f)); }
const COURSE = window.COURSE, SYL = window.SYLLABUS;
const only = process.argv[2];
const errors = [], warn = [];
const ids = new Map();
for (const l of COURSE) {
  if (ids.has(l.id)) errors.push(`duplicate id ${l.id}`);
  ids.set(l.id, l);
}
const sylIds = SYL.flatMap(w => w.classes.map(c => c[0]));
const { guides, scenes, listening, conversation } = window.FRANCOPHONE;
function checkEx(ex, where) {
  const p = `${where} [${ex.t}] ${String(ex.q || ex.a).replace(/<[^>]+>/g, '').slice(0, 40)}`;
  if (!['mcq', 'fill', 'tr', 'order', 'listen', 'speak'].includes(ex.t)) errors.push(`${p}: unknown type`);
  if (ex.t === 'mcq') {
    if (!Array.isArray(ex.o) || ex.o.length < 2) errors.push(`${p}: needs options`);
    if (!(Number.isInteger(ex.a) && ex.a >= 0 && ex.a < ex.o.length)) errors.push(`${p}: bad answer index`);
    if (new Set(ex.o).size !== ex.o.length) errors.push(`${p}: duplicate options`);
  }
  if (ex.t === 'fill' || ex.t === 'tr') {
    if (!ex.q) errors.push(`${p}: missing q`);
    const a = Array.isArray(ex.a) ? ex.a : [ex.a];
    if (!a.length || a.some(x => !x || typeof x !== 'string')) errors.push(`${p}: bad answers`);
    if (ex.t === 'fill' && !/_{2,}/.test(ex.q)) warn.push(`${p}: fill without ___`);
  }
  if (['order', 'listen', 'speak'].includes(ex.t) && (typeof ex.a !== 'string' || !ex.a.trim())) errors.push(`${p}: needs sentence`);
  if (ex.t === 'order' && ex.a.split(' ').length < 3) warn.push(`${p}: short order`);
}
for (const [id, scene] of Object.entries(scenes)) {
  if (!ids.has(id)) errors.push(`${id}: guide scene has no corresponding class`);
  if (!guides[scene.guide]) errors.push(`${id}: unknown guide ${scene.guide}`);
  if (!scene.title || !scene.line || !scene.translation) errors.push(`${id}: incomplete guide scene`);
  if (!scene.check?.q || !scene.check?.e) errors.push(`${id}: missing guide question or explanation`);
  if (scene.check) checkEx(scene.check, `${id} guide scene`);
}
for (const [key, guide] of Object.entries(guides)) {
  const story = listening.find(item => item.guide === key);
  const dialogue = conversation.find(item => item.guide === key);
  if (!guide.name || !guide.bio || !guide.sources.length) errors.push(`${key}: incomplete guide profile`);
  if (!story?.lines.length || !story?.dictation.length || !story?.questions.length) errors.push(`${key}: incomplete listening story`);
  if (!dialogue?.q || !dialogue?.en || !dialogue?.hints.length || !dialogue?.model) errors.push(`${key}: incomplete speaking activity`);
  story?.questions.forEach((ex, i) => checkEx(ex, `${key} listening question ${i + 1}`));
}
for (const l of COURSE) {
  if (only && l.level !== only) continue;
  for (const k of ['id', 'level', 'title', 'fr', 'minutes', 'tags', 'body', 'vocab', 'practice', 'homework']) if (!l[k]) errors.push(`${l.id}: missing ${k}`);
  if (!sylIds.includes(l.id)) warn.push(`${l.id}: not in syllabus`);
  if (!scenes[l.id]) warn.push(`${l.id}: no guide scene`);
  (l.vocab || []).forEach((v, i) => { if (!Array.isArray(v) || v.length < 2) errors.push(`${l.id}: vocab ${i} malformed`); });
  (l.practice || []).forEach((ex, i) => checkEx(ex, `${l.id} practice ${i + 1}`));
  (l.homework?.exercises || []).forEach((ex, i) => checkEx(ex, `${l.id} hw ${i + 1}`));
  const w = l.homework?.writing;
  if (!w || !w.prompt || !w.min || !Array.isArray(w.checklist) || !w.model) errors.push(`${l.id}: homework.writing incomplete`);
  if ((l.practice || []).length < 6) warn.push(`${l.id}: only ${l.practice.length} practice items`);
}
const levels = only ? [only] : ['A1', 'A2', 'B1', 'B2', 'C1'];
for (const L of levels) {
  const want = SYL.filter(w => w.level === L).flatMap(w => w.classes.map(c => c[0]));
  const have = want.filter(id => ids.has(id));
  console.log(`${L}: ${have.length}/${want.length} classes written${have.length < want.length ? ' — missing: ' + want.filter(id => !ids.has(id)).join(', ') : ''}`);
}
console.log(`\n${errors.length} errors, ${warn.length} warnings`);
errors.forEach(e => console.log('ERROR ' + e));
warn.forEach(w => console.log('warn  ' + w));
process.exit(errors.length ? 1 : 0);
