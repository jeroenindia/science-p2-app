/*
 * practice.js — ten questions from one station. After every answer, right or
 * wrong, the explanation appears.
 */
"use strict";

(function () {
  const { t, L, ui: U, art: A, q: Q } = SP;
  const LENGTH = 10;
  let P = null; // { id, list, i, answers, checked, marks }

  /** Seven choice questions and three longer ones, all different. */
  function makeList(id) {
    const s = SP.station(id), seen = new Set(), list = [];
    const add = (written, n) => { for (let k = 0; k < 300 && n > 0; k++) { const q = Q.make(s, written); if (!seen.has(Q.id(q))) { seen.add(Q.id(q)); list.push(q); n--; } } };
    const longer = Math.min(3, new Set(s.written).size);
    add(false, LENGTH - longer);
    add(true, longer);
    // Longer questions at places 4, 7 and 10, so the round has a rhythm.
    const long = list.splice(LENGTH - longer);
    long.forEach((q, k) => list.splice(3 + k * 3, 0, q));
    return list;
  }

  SP.practice = {
    start(id) { P = { id, list: makeList(id), i: 0, a: null, checked: false, marks: [] }; },
    current: () => P && P.id,
    render(el) {
      const s = SP.station(P.id);
      if (P.i >= P.list.length) return end(el, s);
      const q = P.list[P.i];
      el.innerHTML = `
        <div class="quiz" style="--c:${s.color}">
          <h1 class="quiz-title">${L(s.name)}</h1>
          <div class="lamps" aria-label="${P.i + 1}/${P.list.length}">${P.list.map((_, i) => `<i class="${i < P.marks.length ? (P.marks[i] ? "yes" : "no") : i === P.i ? "now" : ""}"></i>`).join("")}</div>
          <section class="card">${U.btn(`${U.icon("sound")}<span>${U.t("read")}</span>`, "id='sayQ'", "small ghost read")}${U.ask(q)}<div id="ans">${U.answer(q, P.a, P.checked)}</div>
            ${!P.checked && q.kind !== "choice" ? `<div class="row">${U.btn(U.t("ok"), `id="okBtn" ${Q.complete(q, P.a) ? "" : "disabled"}`, "go")}</div>` : ""}</section>
          ${P.checked ? verdict(q) + U.explain(q) + `<div class="row sticky">${U.btn(P.i + 1 < P.list.length ? U.t("next") : U.t("finish"), 'id="nextBtn"', "go big")}</div>` : ""}
        </div>`;
      U.$("#sayQ").onclick = () => U.sayQuestion(q);
      if (P.checked) {
        U.$("[data-say-ex]").onclick = () => U.sayExplain(q);
        U.$("#nextBtn").onclick = () => { P.i++; P.a = null; P.checked = false; SP.hush(); SP.app.redraw(); scrollTo(0, 0); if (SP.state.autoRead && P.list[P.i]) U.sayQuestion(P.list[P.i]); };
        return;
      }
      U.$("#ans").onclick = (e) => {
        const a = U.tap(q, P.a, e.target);
        if (a === undefined) return;
        P.a = a; SP.play("tap");
        if (q.kind === "choice") check(q); else SP.app.redraw();
      };
      const ok = U.$("#okBtn");
      if (ok) ok.onclick = () => check(q);
    },
  };

  function check(q) {
    const good = Q.score(q, P.a) === 1;
    P.checked = true; P.marks[P.i] = good;
    SP.hush(); SP.play(good ? "good" : "bad");
    SP.app.redraw();
    U.$(".verdict").scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function verdict(q) {
    const sc = Q.score(q, P.a), good = sc === 1;
    const head = good ? ["ถูกต้อง เก่งมาก|Right! Well done", "ใช่เลย นักสืบตัวจริง|Yes! A real detective", "ถูกเผงเลย|Spot on!"][P.i % 3] : sc >= 0.5 ? "เกือบถูกแล้ว|Nearly there" : "ยังไม่ใช่ มาดูเหตุผลกัน|Not yet. Let's see why";
    const right = q.kind === "choice" && !good ? `<p>${U.t("answer")}: <b>${U.LETTERS[q.answer]}. ${SP.esc(L(q.options[q.answer]))}</b></p>` : "";
    return `<div class="verdict ${good ? "good" : "oops"}" role="status"><div class="friend">${A.friend(["toto", "tui", "hing"][P.i % 3], good ? "happy" : "think")}</div><div><h2>${L(t(head))}</h2>${right}</div></div>`;
  }

  function end(el, s) {
    const n = P.marks.filter(Boolean).length, stars = n >= 9 ? 3 : n >= 7 ? 2 : n >= 4 ? 1 : 0;
    if (!P.done) {
      P.done = true;
      SP.state.practice[P.id] = Math.max(SP.state.practice[P.id] || 0, stars);
      SP.save(); SP.play("win"); U.reward(stars + 1);
      if (stars === 3) U.confetti();
    }
    el.innerHTML = `<div class="quiz end card" style="--c:${s.color}"><div class="friend big">${A.toto(stars ? "happy" : "ok")}</div><h1>${L({ th: `ถูก ${n} จาก ${P.list.length} ข้อ`, en: `${n} out of ${P.list.length} right` })}</h1>${U.stars(stars)}
      <p>${L(stars === 3 ? t("ยอดเยี่ยม พร้อมไปด่านต่อไปแล้ว|Excellent! You are ready for the next station") : t("ลองอีกรอบได้นะ โจทย์จะเปลี่ยนไป|Try again if you like. The questions will change"))}</p>
      <div class="row">${U.btn(L(t("ฝึกอีกรอบ|Practise again")), 'id="again"')}${U.btn(L(t("กลับไปที่ด่าน|Back to the station")), `data-go="st-${P.id}"`, "go")}</div></div>`;
    U.$("#again").onclick = () => { SP.practice.start(P.id); SP.app.redraw(); scrollTo(0, 0); };
  }
})();
