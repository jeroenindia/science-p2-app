/*
 * check_questions.js — makes thousands of questions and every test paper, and
 * fails when an answer, a language, a picture or an explanation is missing.
 *
 * Run:  node tools/check_questions.js
 */
"use strict";
const path = require("path"), fs = require("fs");
const js = (f) => path.join(__dirname, "..", "js", f + ".js");
["core", "art", "questions", "books/book1-facts", "books/book1-unit1", "books/book1-unit2", "books/book1", "books/book2", "exam"].forEach((f) => require(js(f)));

const problems = new Set(), Q = SP.q;
const THAI = /[\u0E00-\u0E7F]/, bad = (where, what) => problems.add(`${where}: ${what}`);

/** Both languages present, English without Thai letters. */
function text(where, x) {
  if (!x || !x.th || !x.en) return bad(where, `a language is missing: ${JSON.stringify(x)}`);
  if (THAI.test(x.en) && !/^[\s\dก-ค]+$/.test(x.en)) bad(where, `Thai in the English text: ${x.en}`);
  if (/undefined|NaN|\|/.test(x.th + x.en)) bad(where, `broken text: ${x.th} / ${x.en}`);
  if (x.pic && !SP.art.hasPic(x.pic)) bad(where, `no picture called ${x.pic}`);
}

/** The answer state that gets full marks. */
const perfect = (q) => (q.kind === "sort" ? Object.fromEntries(q.answer.map((g, i) => [i, g])) : q.answer);

function question(where, q) {
  text(where, q.ask);
  if (!q.steps.length) bad(where, "no explanation");
  q.steps.forEach((s) => text(where, s));
  const parts = q.options || q.items;
  parts.forEach((o) => text(where, o));
  ["th", "en"].forEach((l) => { if (new Set(parts.map((o) => o[l])).size !== parts.length) bad(where, `two options are the same (${l}): ${q.ask.en} ${parts.map((o) => o[l])}`); });
  if (q.kind === "choice" && q.options.length !== 3) bad(where, "a choice question needs 3 options");
  if (q.kind === "fill") ["th", "en"].forEach((l) => q.answer.forEach((_, i) => { if (!q.text[l].includes(`{${i}}`)) bad(where, `gap ${i} missing (${l})`); }));
  if (q.groups) { q.groups.forEach((g) => text(where, g)); if (new Set(q.answer).size !== q.groups.length) bad(where, "an empty group"); }
  if (Q.score(q, perfect(q)) !== 1) bad(where, `the right answer does not get full marks: ${q.ask.en}`);
  if (Q.score(q, Q.empty(q)) !== 0) bad(where, "no answer still scores");
  for (const l of ["th", "en"]) { SP.state.lang = l; for (const f of ["art", "exArt"]) if (q[f] && /undefined|NaN/.test(q[f]())) bad(where, `broken picture: ${q.ask.en}`); }
}

let n = 0;
for (const s of SP.stations) {
  text(s.id, s.name); text(s.id, s.goal);
  s.video.forEach((v) => { text(`${s.id} cartoon`, v.say); if (/undefined|NaN/.test(v.art()) || !v.art()) bad(`${s.id} cartoon`, v.say.en); });
  for (const make of [...s.questions, ...s.written]) for (let i = 0; i < 200; i++, n++) question(s.id, make());
}
SP.books.forEach((b) => b.workbook.forEach((p) => { [p.title, p.about, p.hint, p.why, ...p.answers].forEach((x) => { if (!x.th || !x.en) bad(p.key, "a language is missing"); }); if (!SP.station(p.station)) bad(p.key, "unknown station"); }));

const papers = {};
for (const paper of Object.keys(SP.exam.PAPERS)) for (const size of ["full", "short"]) for (let seed = 1; seed <= SP.exam.COUNT; seed++) {
  const p = SP.exam.build({ paper, seed, size }), again = SP.exam.build({ paper, seed, size });
  if (JSON.stringify(p) !== JSON.stringify(again)) bad(paper, "the same paper number gives another paper");
  if (p.total !== (size === "full" ? 30 : 15)) bad(paper, `total is ${p.total}`);
  if (new Set(p.questions.map(Q.id)).size !== p.questions.length) bad(paper, "a question appears twice");
  p.questions.forEach((q) => question(paper, q));
  if (size === "full") (papers[paper] = papers[paper] || []).push(...p.questions.map(Q.id));
}
Object.entries(papers).forEach(([k, ids]) => console.log(`${k}: ${ids.length} questions in 5 papers, ${new Set(ids).size} different`));
console.log(`${n} practice questions checked`);
if (problems.size) { console.log([...problems].join("\n")); process.exit(1); }
console.log("Everything is fine");
