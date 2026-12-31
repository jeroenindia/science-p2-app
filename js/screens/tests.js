/*
 * tests.js — the test section: choosing a paper, sitting it with a timer, the
 * result with every answer explained, and printing.
 */
"use strict";

(function () {
  const { t, L, esc, ui: U, art: A, q: Q, exam: E } = SP;
  let size = "full";
  let R = null;        // the paper being sat: { build result, answers, i, left }
  let clock = 0;
  let shown = null;    // the finished record on the result screen

  const title = (r) => `${L(E.PAPERS[r.paper].name)} ${L({ th: `ชุดที่ ${r.seed}`, en: `paper ${r.seed}` })}`;
  const half = (x) => (x % 1 ? `${Math.floor(x) || ""}½` : `${x}`);

  /* ---------- Choosing a paper ---------- */

  SP.tests = {
    render(el) {
      const st = SP.state, best = (p, s) => st.exams.filter((x) => x.paper === p && x.seed === s && x.size === size).reduce((m, x) => Math.max(m, x.score), -1);
      const S = E.SIZES[size];
      el.innerHTML = `
        <div class="page-head"><div class="friend big">${A.hing("happy")}</div><div><h1>${L(t("ห้องสอบ|Test room"))}</h1><p class="lead">${L(t("ข้อสอบวางแบบข้อสอบโรงเรียนจริง มีตัวเลือก ก ข ค และข้อเขียนตอนท้าย ส่งแล้วดูเฉลยพร้อมคำอธิบายได้ทุกข้อ|Set out like real school papers, with choices ก ข ค and longer questions at the end. After you hand it in, every answer is explained"))}</p></div></div>
        ${st.running ? `<section class="card resume"><div><h3>${L(t("ยังทำไม่เสร็จ|Not finished yet"))}</h3><p>${title(st.running)}</p></div>${U.btn(L(t("ทำต่อ|Go on")), 'id="resume"', "go")}</section>` : ""}
        <div class="seg" role="group">${["full", "short"].map((s) => `<button data-size="${s}" aria-pressed="${s === size}">${L(s === "full" ? t("ฉบับเต็ม|Full paper") : t("ฉบับสั้น|Short paper"))}</button>`).join("")}</div>
        <p>${L({ th: `${S.choice} ข้อ ก ข ค และข้อยาว ${S.written} ข้อ รวม ${S.choice + S.written * 5} คะแนน เวลา ${S.minutes} นาที`, en: `${S.choice} choice questions and ${S.written} longer ${S.written > 1 ? "questions" : "question"}. ${S.choice + S.written * 5} points, ${S.minutes} minutes` })}</p>
        <div class="paper-cards">${Object.entries(E.PAPERS).map(([id, p]) => `<section class="paper-card p-${id}"><h2>${L(p.name)}</h2><p>${L(p.scope)}</p>${id === "mid" ? "" : `<p class="small-note">${L(t("ส่วนเล่ม 2 ทำตามตัวชี้วัดของกระทรวง จะปรับให้ตรงหนังสือเมื่อได้เล่ม 2|The book 2 part follows the national indicators. It will be matched to the book when book 2 arrives"))}</p>`}
          <div class="papers">${Array.from({ length: E.COUNT }, (_, i) => { const b = best(id, i + 1); return `<button data-paper="${id}" data-seed="${i + 1}"><small>${L(t("ชุด|paper"))}</small><b>${i + 1}</b><em>${b < 0 ? "" : `${half(b)}/${S.choice + S.written * 5}`}</em></button>`; }).join("")}</div></section>`).join("")}</div>
        ${st.exams.length ? `<h2>${L(t("ผลสอบที่ผ่านมา|Earlier results"))}</h2><div class="history">${st.exams.slice(0, 12).map((x, i) => `<button data-old="${i}"><span>${title(x)}<small>${new Date(x.at).toLocaleDateString(st.lang === "th" ? "th-TH" : "en-GB", { day: "numeric", month: "short", year: "numeric" })}</small></span><b>${half(x.score)}/${x.total}</b></button>`).join("")}</div>` : ""}`;
      U.$$("[data-size]", el).forEach((x) => (x.onclick = () => { size = x.dataset.size; SP.app.redraw(); }));
      U.$$("[data-paper]", el).forEach((x) => (x.onclick = () => cover(x.dataset.paper, +x.dataset.seed)));
      U.$$("[data-old]", el).forEach((x) => (x.onclick = () => { shown = st.exams[+x.dataset.old]; SP.app.go("result"); }));
      const r = U.$("#resume"); if (r) r.onclick = () => SP.app.go("exam");
    },
  };

  /** Front page of a paper. */
  function cover(paper, seed) {
    const S = E.SIZES[size], opts = { paper, seed, size };
    const start = () => { SP.state.running = { ...opts, answers: [], i: 0, left: S.minutes * 60 }; R = null; SP.save(); close(); SP.app.go("exam"); };
    const close = U.popup(`<h2>${title(opts)}</h2><p>${L({ th: `วิชาวิทยาศาสตร์และเทคโนโลยี ชั้น ป.2`, en: "Science and technology, Pathom 2" })}</p>
      <ul><li>${L({ th: `ตอนที่ 1 เลือกคำตอบ ${S.choice} ข้อ ข้อละ 1 คะแนน`, en: `Part 1: ${S.choice} choice questions, 1 point each` })}</li><li>${L({ th: `ตอนที่ 2 ข้อยาว ${S.written} ข้อ ข้อละ 5 คะแนน`, en: `Part 2: ${S.written} longer ${S.written > 1 ? "questions" : "question"}, 5 points each` })}</li><li>${L({ th: `เวลา ${S.minutes} นาที`, en: `${S.minutes} minutes` })}</li></ul>
      <div class="row">${SP.app.canPrint() ? U.btn(`${U.icon("print")}<span>${L(t("พิมพ์|Print"))}</span>`, 'id="printP"', "small ghost") : ""}${U.btn(L(t("ยังก่อน|Not now")), "data-close", "ghost")}${U.btn(L(t("เริ่มสอบ|Start")), 'id="startP"', "go")}</div>`, "wide");
    U.$("#startP").onclick = () => (SP.state.running ? U.confirm("มีข้อสอบที่ยังทำไม่เสร็จ เริ่มชุดใหม่แล้วชุดเก่าจะหายไป|You have an unfinished test. If you start a new one, the old one is lost", "เริ่มชุดใหม่|Start new", "กลับ|Back", start) : start());
    const pr = U.$("#printP"); if (pr) pr.onclick = () => { close(); print(opts); };
  }

  /* ---------- Sitting the test ---------- */

  const keep = () => { SP.state.running = { paper: R.paper, seed: R.seed, size: R.size, answers: R.answers, i: R.i, left: R.left }; SP.save(); };

  SP.examView = {
    ready() {
      const run = SP.state.running;
      if (!run) return false;
      if (!R) R = { ...E.build(run), answers: run.answers, i: run.i, left: run.left };
      clearInterval(clock);
      clock = setInterval(tick, 1000);
      return true;
    },
    leave() { clearInterval(clock); if (R && SP.state.running) keep(); },
    render(el) {
      const q = R.questions[R.i], a = R.answers[R.i], part1 = q.points === 1;
      el.innerHTML = `
        <div class="sheet">
          <div class="sheet-top"><div><b>${title(R)}</b><span>${L({ th: `ข้อ ${R.i + 1} จาก ${R.questions.length}`, en: `Question ${R.i + 1} of ${R.questions.length}` })}</span></div><b class="timer" id="timer"></b></div>
          <p class="part">${L(part1 ? t("ตอนที่ 1 เลือกคำตอบที่ถูกที่สุดเพียงข้อเดียว (ข้อละ 1 คะแนน)|Part 1: choose the one best answer (1 point each)") : t("ตอนที่ 2 ทำให้ครบทุกช่อง (ข้อละ 5 คะแนน)|Part 2: complete every part (5 points each)"))}</p>
          <div class="exam-q"><span class="no">${R.i + 1}.</span><div>${U.ask(q)}<div id="ans">${U.answer(q, a)}</div></div></div>
          <div class="row spread">${U.btn(`${U.icon("back")}`, `id="pq" ${R.i ? "" : "disabled"} aria-label="${L(t("ข้อก่อน|Previous"))}"`)}${U.btn(`${U.icon("sound")}<span>${U.t("read")}</span>`, 'id="sayQ"', "small ghost")}${R.i + 1 < R.questions.length ? U.btn(U.t("next"), 'id="nq"', "go") : U.btn(L(t("ส่งข้อสอบ|Hand in")), "data-send", "go")}</div>
        </div>
        <div class="qmap">${R.questions.map((x, i) => `<button data-q="${i}" class="${Q.started(x, R.answers[i]) ? "done" : ""} ${i === R.i ? "now" : ""}" ${i === R.i ? 'aria-current="true"' : ""}>${i + 1}</button>`).join("")}${U.btn(L(t("ส่งข้อสอบ|Hand in")), "data-send", "small")}</div>`;
      time();
      const go = (i) => { R.i = i; SP.hush(); keep(); SP.app.redraw(); scrollTo(0, 0); };
      U.$("#ans").onclick = (e) => { const n = U.tap(q, a, e.target); if (n === undefined) return; R.answers[R.i] = n; SP.play("tap"); keep(); SP.app.redraw(); };
      U.$("#pq").onclick = () => go(R.i - 1);
      U.$("#sayQ").onclick = () => U.sayQuestion(q);
      const nq = U.$("#nq"); if (nq) nq.onclick = () => go(R.i + 1);
      U.$$("[data-q]", el).forEach((x) => (x.onclick = () => go(+x.dataset.q)));
      U.$$("[data-send]", el).forEach((x) => (x.onclick = () => {
        const open = R.questions.filter((y, i) => !Q.complete(y, R.answers[i])).length;
        U.confirm(open ? `ยังทำไม่ครบ ${open} ข้อ จะส่งเลยไหม|${open} ${open > 1 ? "questions are" : "question is"} not finished. Hand in now?` : "ทำครบทุกข้อแล้ว ส่งเลยไหม|All questions are done. Hand in now?", "ส่งข้อสอบ|Hand in", "ทำต่อ|Go on", finish);
      }));
    },
  };

  function time() {
    const b = U.$("#timer"); if (!b) return;
    const s = Math.max(0, R.left);
    b.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    b.classList.toggle("late", s < 300);
  }
  function tick() {
    if (!R || R.left <= 0) return;
    R.left--;
    time();
    if (R.left % 15 === 0) keep();
    if (R.left === 0) { SP.play("bad"); U.popup(`<div class="friend big">${A.hing("ok")}</div><h2>${L(t("หมดเวลาแล้ว|Time is up"))}</h2><p>${L(t("ส่งข้อสอบได้เลย หรือทำต่อเพื่อฝึกก็ได้|You can hand in now, or go on for practice"))}</p><div class="row">${U.btn(L(t("เข้าใจแล้ว|OK")), "data-close", "go")}</div>`, "center"); }
  }

  function finish() {
    clearInterval(clock);
    const marks = R.questions.map((q, i) => Q.marks(q, R.answers[i], q.points)), score = marks.reduce((x, y) => x + y, 0);
    const rec = { paper: R.paper, seed: R.seed, size: R.size, answers: R.answers, score, total: R.total, used: R.minutes * 60 - R.left, at: Date.now() };
    SP.state.exams = [rec, ...SP.state.exams].slice(0, 40);
    SP.state.running = null; R = null; shown = rec;
    SP.save(); SP.play("win");
    U.reward(score / rec.total >= 0.8 ? 5 : score / rec.total >= 0.5 ? 3 : 1);
    SP.app.go("result");
  }

  /* ---------- Result ---------- */

  SP.resultView = {
    ready: () => !!(shown || (shown = SP.state.exams[0])),
    render(el) {
      const p = E.build(shown), pc = (shown.score / shown.total) * 100;
      const per = {};
      p.questions.forEach((q, i) => { const s = (per[q.station] = per[q.station] || { got: 0, of: 0 }); s.got += Q.marks(q, shown.answers[i], q.points); s.of += q.points; });
      const weak = Object.entries(per).filter(([, s]) => s.got / s.of < 0.6).map(([id]) => SP.station(id));
      el.innerHTML = `
        <section class="card score"><div class="friend big">${A.toto(pc >= 50 ? "happy" : "ok")}</div><div><h1>${L({ th: `ได้ ${half(shown.score)} จาก ${shown.total} คะแนน`, en: `${half(shown.score)} out of ${shown.total} points` })}</h1><p>${title(shown)}</p><p class="grade">${L(t("เกรด|Grade"))} <b>${E.grade(pc)}</b></p><p>${L({ th: `ใช้เวลา ${Math.max(1, Math.round(shown.used / 60))} นาที`, en: `Time: ${Math.max(1, Math.round(shown.used / 60))} min` })}</p></div></section>
        <h2>${L(t("คะแนนแต่ละเรื่อง|Points for each topic"))}</h2>
        <div class="per">${Object.entries(per).map(([id, s]) => `<div><span>${L(SP.station(id).name)}</span><i><u style="width:${(s.got / s.of) * 100}%;background:${SP.station(id).color}"></u></i><b>${half(s.got)}/${s.of}</b></div>`).join("")}</div>
        ${weak.length ? `<h2>${L(t("ฝึกเพิ่มอีกนิด|Practise a little more"))}</h2><div class="chips">${weak.map((s) => `<button class="chip" data-go="practice-${s.id}">${A.pic(s.icon)}<span>${L(s.name)}</span></button>`).join("")}</div>` : ""}
        <h2>${L(t("เฉลยพร้อมคำอธิบาย|Answers, all explained"))}</h2>
        ${p.questions.map((q, i) => { const m = Q.marks(q, shown.answers[i], q.points); return `<details class="review ${m === q.points ? "ok" : "no"}" ${m === q.points ? "" : "open"}><summary><b>${i + 1}.</b> <span>${esc(L(q.ask))}</span><em>${half(m) || 0}/${q.points}</em></summary>${q.art ? `<div class="q-art">${q.art()}</div>` : ""}${Q.started(q, shown.answers[i]) ? "" : `<p class="warn">${L(t("ข้อนี้ไม่ได้ตอบ|You did not answer this one"))}</p>`}${U.answer(q, shown.answers[i], true)}${U.explain(q)}</details>`; }).join("")}
        <div class="row">${U.btn(L(t("กลับไปห้องสอบ|Back to the test room")), 'data-go="tests"', "go")}</div>`;
      U.$$("[data-say-ex]", el).forEach((b, i) => (b.onclick = () => U.sayExplain(p.questions[i])));
    },
  };

  /* ---------- Paper version (only outside claude.ai, where pages may print) ---------- */

  function print(opts) {
    const p = E.build(opts), line = "<span class='line'></span>";
    const body = (q) => q.kind === "choice" ? `<div class="popts">${q.options.map((o, i) => `<span>${U.LETTERS[i]}. ${o.pic ? A.pic(o.pic) : ""} ${esc(L(o))}</span>`).join("")}</div>`
      : q.kind === "tick" ? `<div class="popts">${q.options.map((o) => `<span>☐ ${esc(L(o))}</span>`).join("")}</div>`
      : q.kind === "sort" ? `<p>${q.items.map((o) => esc(L(o))).join("   •   ")}</p>${q.groups.map((g) => `<p>${esc(L(g))}: ${line}</p>`).join("")}`
      : q.kind === "order" ? q.items.map((o) => `<p>(___) ${esc(L(o))}</p>`).join("")
      : `<p>[ ${q.options.map((o) => esc(L(o))).join("   •   ")} ]</p><p>${esc(L(q.text)).replace(/\{\d\}/g, "______________")}</p>`;
    const key = (q) => q.kind === "choice" ? U.LETTERS[q.answer] : q.kind === "tick" ? q.answer.map((i) => esc(L(q.options[i]))).join(", ")
      : q.kind === "sort" ? q.groups.map((g, k) => `${esc(L(g))}: ${q.items.filter((_, i) => q.answer[i] === k).map((o) => esc(L(o))).join(", ")}`).join("; ")
      : q.kind === "order" ? q.answer.map((i, k) => `${k + 1}. ${esc(L(q.items[i]))}`).join("  ") : q.answer.map((i) => esc(L(q.options[i]))).join(" → ");
    let box = U.$("#print");
    if (!box) { box = document.createElement("div"); box.id = "print"; document.body.append(box); }
    box.innerHTML = `<header><h1>${title(opts)}</h1><p>${L({ th: `วิทยาศาสตร์และเทคโนโลยี ป.2    ${p.total} คะแนน    ${p.minutes} นาที`, en: `Science and technology, Pathom 2    ${p.total} points    ${p.minutes} minutes` })}</p><p>${L(t("ชื่อ|Name"))} ______________________________  ${L(t("เลขที่|No."))} ______</p></header>
      ${p.questions.map((q, i) => `<div class="pq"><b>${i + 1}.</b><div><p>${esc(L(q.ask))}</p>${q.art ? q.art() : ""}${body(q)}</div></div>`).join("")}
      <section class="pkey"><h1>${L(t("เฉลย|Answer key"))}</h1>${p.questions.map((q, i) => `<p><b>${i + 1}. ${key(q)}</b> — ${q.steps.map((s) => esc(L(s))).join(" ")}</p>`).join("")}</section>`;
    window.print();
  }
})();
