/*
 * workbook.js — the workbook helper. For each page of the activity workbook:
 * first a hint, then the model answer, then the reason.
 */
"use strict";

(function () {
  const { t, L, esc, ui: U, art: A } = SP;
  const open = {}; // page key -> 1 hint, 2 answer

  SP.workbook = {
    render(el) {
      const st = SP.state;
      el.innerHTML = `
        <div class="page-head"><div class="friend big">${A.tui("ok")}</div><div><h1>${L(t("ช่วยทำสมุดกิจกรรม|Workbook helper"))}</h1><p class="lead">${L(t("เปิดสมุดไปที่หน้าเดียวกัน ลองคิดเองก่อน ถ้าติดค่อยแตะคำใบ้ แล้วจึงดูคำตอบ|Open your workbook at the same page. Think first. If you are stuck, tap the hint, then the answer"))}</p></div></div>
        ${SP.books.map((b) => `<h2>${L(b.name)}</h2>${b.workbook.length ? `<div class="wb">${b.workbook.map((p) => card(p, st)).join("")}</div>` : `<p class="note">${L(t("รอหนังสือเล่ม 2 เมื่อได้หนังสือแล้วจะเพิ่มคำใบ้และคำตอบให้ครบทุกหน้า|Waiting for book 2. Hints and answers for every page will be added when the book is here"))}</p>`}`).join("")}`;
      U.$$("[data-step-open]", el).forEach((x) => (x.onclick = () => { const [k, v] = x.dataset.stepOpen.split("|"); open[k] = +v; SP.app.redraw(); }));
      U.$$("[data-done]", el).forEach((x) => (x.onchange = () => { st.pages[x.dataset.done] = x.checked; SP.save(); if (x.checked) { SP.play("good"); U.reward(1); } SP.app.redraw(); }));
      U.$$("[data-say]", el).forEach((x) => (x.onclick = () => { const p = SP.books.flatMap((b) => b.workbook).find((y) => y.key === x.dataset.say); SP.say({ th: [...p.answers.map((y) => y.th), p.why.th].join(". "), en: [...p.answers.map((y) => y.en), p.why.en].join(" ") }); }));
    },
  };

  function card(p, st) {
    const s = SP.station(p.station), v = open[p.key] || 0;
    return `<article class="${st.pages[p.key] ? "done" : ""}" style="--c:${s.color}">
      <header><span class="pg"><small>${L(t("หน้า|page"))}</small>${p.page}</span><div><h3>${esc(L(p.title))}</h3><p>${esc(L(p.about))}</p></div></header>
      ${v >= 1 ? `<p class="hint"><b>${L(t("คำใบ้|Hint"))}:</b> ${esc(L(p.hint))}</p>` : ""}
      ${v >= 2 ? `<div class="wb-ans"><ul>${p.answers.map((a) => `<li>${esc(L(a))}</li>`).join("")}</ul><p><b>${L(t("เพราะ|Why"))}:</b> ${esc(L(p.why))}</p></div>` : ""}
      <footer>${v < 1 ? U.btn(L(t("ขอคำใบ้|Give me a hint")), `data-step-open="${p.key}|1"`, "small go") : v < 2 ? U.btn(L(t("ดูคำตอบ|Show the answer")), `data-step-open="${p.key}|2"`, "small go") : U.btn(`${U.icon("sound")}<span>${U.t("readEx")}</span>`, `data-say="${p.key}"`, "small ghost")}
        ${U.btn(L(t("ฝึกเรื่องนี้|Practise this")), `data-go="practice-${p.station}"`, "small")}
        <label class="tick"><input type="checkbox" id="done-${p.key}" data-done="${p.key}" ${st.pages[p.key] ? "checked" : ""}> ${L(t("ทำแล้ว|Done"))}</label></footer></article>`;
  }
})();
