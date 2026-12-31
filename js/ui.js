/*
 * ui.js — pieces shared by all screens: words, icons, answer controls for the
 * five kinds of question, the explanation panel, pop-ups, stars and badges.
 */
"use strict";

(function () {
  const { t, L, esc, art: A } = SP;
  const U = {};
  SP.ui = U;

  /** Words used on buttons and headings. */
  const T = {
    app: t("นักสืบวิทย์ ป.2|Science Detectives P2"),
    home: t("หน้าแรก|Home"), lab: t("แล็บ|Lab"), games: t("เกม|Games"), tests: t("ข้อสอบ|Tests"), book: t("สมุดกิจกรรม|Workbook"),
    back: t("กลับ|Back"), next: t("ข้อต่อไป|Next"), finish: t("ดูผล|See result"), again: t("เล่นอีกครั้ง|Play again"), ok: t("ตรวจคำตอบ|Check answer"),
    read: t("ฟังโจทย์|Read aloud"), readEx: t("ฟังคำอธิบาย|Hear it"), why: t("ทำไมจึงเป็นแบบนี้|Why?"), answer: t("คำตอบที่ถูก|Right answer"),
    settings: t("ตั้งค่า|Settings"), close: t("ปิด|Close"), clear: t("เริ่มข้อนี้ใหม่|Clear"),
  };
  U.t = (k) => L(T[k]);
  U.$ = (sel, root = document) => root.querySelector(sel);
  U.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  U.LETTERS = ["ก", "ข", "ค", "ง", "จ", "ฉ", "ช", "ซ"];

  /* ---------- Icons and buttons ---------- */

  const PATHS = {
    home: "M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4z", lab: "M9 3 h6 M10 3 v6 L4.5 19 a1.5 1.5 0 0 0 1.4 2 h12.2 a1.5 1.5 0 0 0 1.4 -2 L14 9 V3 M7.5 15 h9",
    games: "M7 8 h10 a5 5 0 0 1 5 5 v1 a3.5 3.5 0 0 1 -6 2 l-1 -1 h-6 l-1 1 a3.5 3.5 0 0 1 -6 -2 v-1 a5 5 0 0 1 5 -5z M7.5 11 v3.4 M5.8 12.7 h3.4 M16 12.7 h.1 M18 11.6 h.1",
    tests: "M6 3 h9 l4 4 v14 H6z M9 11 l1.5 1.5 3 -3.5 M9 17 h6", book: "M12 6 q-4 -3 -9 -2 v14 q5 -1 9 2 q4 -3 9 -2 V4 q-5 -1 -9 2z M12 6 v14",
    sound: "M4 9 h4 l5 -4 v14 l-5 -4 H4z M16 9 q2.5 3 0 6 M18.5 6.5 q5 5.5 0 11", back: "M14 5 l-7 7 7 7", play: "M7 4 l13 8 -13 8z", pause: "M7 5 v14 M16 5 v14",
    gear: "M12 8.5 a3.5 3.5 0 1 0 .01 0 M12 2.5 v3 M12 18.5 v3 M2.5 12 h3 M18.5 12 h3 M5.3 5.3 l2.1 2.1 M16.6 16.6 l2.1 2.1 M18.7 5.3 l-2.1 2.1 M7.4 16.6 l-2.1 2.1",
    film: "M3 6 h18 v12 H3z M8 6 v12 M16 6 v12 M3 12 h18", replay: "M5 12 a7 7 0 1 0 2.4 -5.3 M5 4 v4.5 h4.5", tick: "M5 12.5 l4.5 4.5 L19 7", cross: "M6 6 l12 12 M18 6 L6 18", print: "M7 9 V4 h10 v5 M7 17 H4 V9 h16 v8 h-3 M7 14 h10 v6 H7z",
  };
  U.icon = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}" fill="${n === "play" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  U.btn = (label, attrs = "", cls = "") => `<button class="btn ${cls}" ${attrs}>${label}</button>`;
  U.stars = (k, of = 3) => `<span class="stars" aria-label="${k}/${of}">${Array.from({ length: of }, (_, i) => `<i class="${i < k ? "on" : ""}">★</i>`).join("")}</span>`;

  /* ---------- Answer controls ---------- */

  const face = (o) => `${o.pic ? A.pic(o.pic) : ""}<span>${esc(L(o))}</span>`;
  const mark = (ok) => `<i class="mark">${U.icon(ok ? "tick" : "cross")}</i>`;

  /**
   * Draw the answer part of a question.
   * review = true: locked, right and wrong are shown.
   */
  U.answer = (q, a, review = false) => {
    a = a == null ? SP.q.empty(q) : a;
    const dis = review ? "disabled" : "";
    if (q.kind === "choice" || q.kind === "tick") {
      const multi = q.kind === "tick", pics = q.options.every((o) => o.pic);
      return `<div class="options ${pics ? "pics" : ""} ${multi ? "multi" : ""}" role="group">${q.options.map((o, i) => {
        const on = multi ? a.includes(i) : a === i, good = multi ? q.answer.includes(i) : q.answer === i;
        const cls = review ? (good ? "right" : on ? "wrong" : "dim") : on ? "on" : "";
        return `<button data-opt="${i}" ${dis} aria-pressed="${on}" class="${cls}"><b class="letter">${multi ? (on ? "✓" : "") : U.LETTERS[i]}</b>${face(o)}${review && (good || on) ? mark(good) : ""}</button>`;
      }).join("")}</div>`;
    }
    if (q.kind === "sort") {
      const at = q.sel != null && a[q.sel] == null ? q.sel : q.items.findIndex((_, i) => a[i] == null);
      const chip = (i, cls = "") => `<button class="chip ${cls}" data-item="${i}" ${dis}>${face(q.items[i])}</button>`;
      const pool = q.items.map((_, i) => i).filter((i) => a[i] == null);
      return `<div class="sorter">
        ${pool.length && !review ? `<div class="pool">${pool.map((i) => chip(i, i === at ? "at" : "")).join("")}</div><p class="tip">${L(t("แตะของ แล้วแตะกล่องที่ถูกต้อง|Tap a thing, then tap the right box"))}</p>` : ""}
        <div class="boxes">${q.groups.map((g, k) => `<div class="box" ${review ? "" : `data-group="${k}" role="button" tabindex="0"`}><b>${esc(L(g))}</b><div>${q.items.map((_, i) => (a[i] === k ? chip(i, review ? (q.answer[i] === k ? "right" : "wrong") : "") : review && q.answer[i] === k ? chip(i, "missed") : "")).join("")}</div></div>`).join("")}</div>
        ${review && q.answer.some((g, i) => a[i] !== g) ? `<p class="tip">${L(t("กรอบประ คือที่ที่ถูกต้อง|A dashed frame shows where it belongs"))}</p>` : ""}</div>`;
    }
    if (q.kind === "order") {
      const left = q.items.map((_, i) => i).filter((i) => !a.includes(i));
      return `<div class="orderer"><ol>${q.items.map((_, k) => { const i = a[k]; return i == null ? `<li class="empty"></li>` : `<li><button class="chip ${review ? (q.answer[k] === i ? "right" : "wrong") : ""}" data-undo="${k}" ${dis}>${face(q.items[i])}</button></li>`; }).join("")}</ol>
        ${review ? (SP.q.score(q, a) < 1 ? `<p class="tip"><b>${U.t("answer")}:</b> ${q.answer.map((i, k) => `${k + 1}. ${esc(L(q.items[i]))}`).join("  ")}</p>` : "") : `<div class="pool">${left.map((i) => `<button class="chip" data-step="${i}">${face(q.items[i])}</button>`).join("")}</div>`}</div>`;
    }
    // fill: the sentence with gaps, and the word bank
    const at = q.sel != null && a[q.sel] == null ? q.sel : a.indexOf(null);
    const text = esc(L(q.text)).replace(/\{(\d)\}/g, (_, k) => { const i = a[k]; const ok = i === q.answer[k]; return `<button class="gap ${i == null ? "" : "full"} ${review ? (ok ? "right" : "wrong") : +k === at ? "at" : ""}" data-gap="${k}" ${dis}>${i == null ? "&nbsp;" : esc(L(q.options[i]))}</button>${review && !ok ? `<ins>${esc(L(q.options[q.answer[k]]))}</ins>` : ""}`; });
    return `<div class="filler"><p>${text}</p>${review ? "" : `<div class="pool">${q.options.map((o, i) => `<button class="chip" data-word="${i}" ${a.includes(i) ? "disabled" : ""}>${esc(L(o))}</button>`).join("")}</div>`}</div>`;
  };

  /** Turn a tap into a new answer. Returns undefined when the tap was elsewhere. */
  U.tap = (q, a, target) => {
    const b = target.closest("[data-opt],[data-item],[data-group],[data-step],[data-undo],[data-gap],[data-word]");
    if (!b || b.disabled) return undefined;
    a = a == null ? SP.q.empty(q) : a;
    const d = b.dataset, has = (k) => d[k] !== undefined;
    if (has("opt")) { const i = +d.opt; return q.kind === "choice" ? i : a.includes(i) ? a.filter((x) => x !== i) : [...a, i]; }
    if (has("item")) { const i = +d.item, n = { ...a }; q.sel = i; delete n[i]; return n; } // choose it, or take it out of a box
    if (has("group")) { const i = q.sel != null && a[q.sel] == null ? q.sel : q.items.findIndex((_, k) => a[k] == null); q.sel = null; return i < 0 ? a : { ...a, [i]: +d.group }; }
    if (has("step")) return [...a, +d.step];
    if (has("undo")) return a.filter((_, k) => k !== +d.undo);
    if (has("gap")) { q.sel = +d.gap; return a.map((x, k) => (k === +d.gap ? null : x)); }
    const g = q.sel != null && a[q.sel] == null ? q.sel : a.indexOf(null);
    q.sel = null;
    return g < 0 ? a : a.map((x, k) => (k === g ? +d.word : x));
  };

  U.ask = (q) => `<p class="ask">${esc(L(q.ask))}</p>${q.art ? `<div class="q-art">${q.art()}</div>` : ""}`;

  /** What the voice reads: the question and its choices. */
  U.sayQuestion = (q) => {
    const part = (l) => [q.ask[l], ...(q.kind === "fill" ? [q.text[l].replace(/\{\d\}/g, "____")] : []), ...(q.kind === "choice" ? q.options.map((o, i) => `${l === "th" ? U.LETTERS[i] + "." : "ABC"[i] + "."} ${o[l]}`) : (q.options || q.items).map((o) => o[l]))].join(". ");
    return SP.say({ th: part("th"), en: part("en") });
  };

  /* ---------- Explanation: shown after EVERY answer ---------- */

  U.explain = (q) => `
    <section class="explain">
      <header><h3>${U.t("why")}</h3>${U.btn(`${U.icon("sound")}<span>${U.t("readEx")}</span>`, "data-say-ex", "small ghost")}</header>
      <div class="explain-body"><ol>${q.steps.map((s) => `<li>${esc(L(s))}</li>`).join("")}</ol>${q.exArt ? `<div class="ex-art">${q.exArt()}</div>` : ""}</div>
    </section>`;
  U.sayExplain = (q) => SP.say({ th: q.steps.map((s) => s.th).join(". "), en: q.steps.map((s) => s.en).join(" ") });

  /* ---------- Pop-ups ---------- */

  U.popup = (html, cls = "") => {
    const layer = U.$("#layer");
    layer.innerHTML = `<div class="veil"><div class="popup ${cls}" role="dialog" aria-modal="true">${html}</div></div>`;
    const close = () => { layer.innerHTML = ""; };
    layer.onclick = (e) => { if (e.target.classList.contains("veil") || e.target.closest("[data-close]")) close(); };
    U.$(".popup button", layer)?.focus();
    return close;
  };
  /** Ask before something that cannot be undone. */
  U.confirm = (text, yes, no, onYes) => {
    const close = U.popup(`<div class="friend big">${A.toto("think")}</div><p class="ask">${L(t(text))}</p><div class="row">${U.btn(L(t(no)), "data-close", "ghost")}${U.btn(L(t(yes)), 'id="popYes"', "go")}</div>`);
    U.$("#popYes").onclick = () => { close(); onYes(); };
  };
  U.confetti = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div");
    box.className = "confetti";
    box.innerHTML = Array.from({ length: 44 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${A.COLORS[i % 6]};animation-delay:${Math.random() * 0.5}s;rotate:${Math.random() * 360}deg"></i>`).join("");
    document.body.append(box);
    setTimeout(() => box.remove(), 3200);
  };

  /* ---------- Stars and badges ---------- */

  SP.BADGES = [["magnifier", "นักส่อง|Lens expert"], ["water", "หยดน้ำ|Water drop"], ["bulb", "นักคิด|Bright idea"], ["butterfly", "ผีเสื้อ|Butterfly"], ["umbrella", "นักกันฝน|Rain beater"], ["mache", "ช่างหน้ากาก|Mask maker"], ["tree", "คนรักต้นไม้|Tree friend"], ["frog", "กบหน้าฝน|Rain frog"], ["sun", "ตะวัน|Sunshine"], ["key", "นักไขปริศนา|Puzzle key"], ["clothbag", "นักใช้ซ้ำ|Reuse hero"], ["mushroom", "เห็ด|Mushroom"], ["statue", "ช่างปั้น|Sculptor"], ["bee", "ผึ้งขยัน|Busy bee"], ["moon", "จันทร์|Moon"], ["elephant", "ช้างน้อย|Little elephant"], ["torch", "ไฟฉาย|Torch bearer"], ["turtle", "เต่าอดทน|Patient turtle"], ["robot", "หุ่นยนต์|Robot"], ["flower", "ชบา|Hibiscus"]].map(([pic, name]) => ({ pic, name: t(name) }));

  /** Give stars; shows a pop-up when a new badge is won. */
  U.reward = (k) => {
    if (!k) return;
    const won = SP.addStars(k), n = Math.floor(SP.state.stars / SP.BADGE_COST);
    SP.app.drawTop();
    if (won && n <= SP.BADGES.length) {
      const b = SP.BADGES[n - 1];
      setTimeout(() => { SP.play("win"); U.confetti(); U.popup(`<div class="badge new">${A.pic(b.pic)}</div><h2>${L(t("ได้เหรียญนักสืบใหม่|New detective badge!"))}</h2><p>${L(b.name)}</p><div class="row">${U.btn(L(t("เย้|Hooray")), "data-close", "go")}</div>`, "center"); }, 700);
    }
  };
})();
