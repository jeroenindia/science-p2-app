/*
 * app.js — start-up, moving between screens, the top bar with the Thai /
 * English switch, and the home, station, badge and settings screens.
 */
"use strict";

(function () {
  const { t, L, ui: U, art: A } = SP;
  const el = document.getElementById("view");
  let route = "home";

  /** A page inside claude.ai cannot print; the button is hidden there. */
  const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  SP.app = { canPrint: () => !framed, go(r) { if (location.hash.slice(1) === r) open(r); else location.hash = r; }, redraw: () => draw(), drawTop };

  /* ---------- Moving between screens ---------- */

  const split = (r) => { const i = r.indexOf("-"); return i < 0 ? [r, ""] : [r.slice(0, i), r.slice(i + 1)]; };

  function open(r) {
    SP.hush();
    SP.cartoon.leave(); SP.examView.leave(); SP.gameView.leave(); SP.labView.leave();
    const [name, arg] = split(r), st = SP.station(arg);
    if (name === "practice" && st) SP.practice.start(arg);
    else if (name === "video" && st && st.video.length) SP.cartoon.open(arg);
    else if (name === "st" && st) { /* known station */ }
    else if (name === "game" && SP.gameList.some((g) => g.id === arg)) SP.gameView.open(arg);
    else if (name === "lab" && SP.labList.some((g) => g.id === arg)) SP.labView.open(arg);
    else if (name === "exam" && SP.examView.ready()) { /* running test */ }
    else if (name === "result" && SP.resultView.ready()) { /* finished test */ }
    else if (arg || !["lab", "games", "tests", "book", "badges"].includes(name)) r = "home";
    route = r;
    draw();
    scrollTo(0, 0);
  }

  function draw() {
    const [name, arg] = split(route);
    document.documentElement.lang = SP.state.lang;
    document.body.dataset.page = name;
    ({
      home, st: () => station(SP.station(arg)), badges, video: () => SP.cartoon.render(el), practice: () => SP.practice.render(el),
      games: () => SP.games.render(el), game: () => SP.gameView.render(el), lab: () => (arg ? SP.labView : SP.lab).render(el), book: () => SP.workbook.render(el),
      tests: () => SP.tests.render(el), exam: () => SP.examView.render(el), result: () => SP.resultView.render(el),
    })[name]();
    drawTop();
  }

  /** Screen the back button leads to. */
  const parent = () => { const [name, arg] = split(route); return { video: `st-${arg}`, practice: `st-${arg}`, game: "games", exam: "tests", result: "tests", lab: arg ? "lab" : "home" }[name] || "home"; };

  function drawTop() {
    const s = SP.state, name = split(route)[0], tab = { st: "home", video: "home", practice: "home", badges: "home", game: "games", exam: "tests", result: "tests" }[name] || name;
    U.$("#top").innerHTML = `
      ${route === "home" ? "" : `<button class="round" data-go="${parent()}" aria-label="${U.t("back")}">${U.icon("back")}</button>`}
      <button class="brand" data-go="home">${U.t("app")}</button>
      <div class="lang" role="group" aria-label="ภาษา / Language"><button data-lang="th" aria-pressed="${s.lang === "th"}">ไทย</button><button data-lang="en" aria-pressed="${s.lang === "en"}">EN</button></div>
      <button class="starcount" data-go="badges" aria-label="${L(t("ดาวและเหรียญของฉัน|My stars and badges"))}">★ ${s.stars}</button>
      <button class="round" id="gear" aria-label="${U.t("settings")}">${U.icon("gear")}</button>`;
    U.$("#gear").onclick = settings;
    U.$("#tabs").innerHTML = ["home", "lab", "games", "tests", "book"].map((k) => `<button data-go="${k}" ${tab === k ? 'aria-current="page"' : ""}>${U.icon(k)}<span>${U.t(k)}</span></button>`).join("");
  }

  /* ---------- Home ---------- */

  const tile = (s) => `<button class="tile" data-go="st-${s.id}" style="--c:${s.color}">${A.pic(s.icon)}<b>${L(s.name)}</b>${s.ready ? U.stars(SP.state.practice[s.id] || 0) : `<em>${L(t("ตัวอย่าง|Preview"))}</em>`}</button>`;

  function home() {
    const s = SP.state, next = SP.stations.find((x) => x.ready && !s.practice[x.id]) || SP.stations[0];
    el.innerHTML = `
      <section class="hero">${A.garden()}<div class="hello"><div class="actor">${A.toto("happy")}</div><div class="bubble"><h1>${L(t("ฝนตกก็สนุกได้ มาไขปริศนากัน|A rainy day is perfect for solving mysteries!"))}</h1></div></div></section>
      <div class="quick">
        <button data-go="st-${next.id}" class="q1">${U.icon("play")}<span><b>${L(t("เรียนต่อ|Keep learning"))}</b><small>${L(next.name)}</small></span></button>
        <button data-go="lab" class="q2">${U.icon("lab")}<span><b>${L(t("ทดลองในแล็บ|Go to the lab"))}</b><small>${L(t("จุ่ม ผสม ส่อง|Dip, mix, look"))}</small></span></button>
        <button data-go="tests" class="q3">${U.icon("tests")}<span><b>${L(t("ลองทำข้อสอบ|Take a test"))}</b><small>${L(t("กลางปี ปลายปี|Mid-year, end of year"))}</small></span></button>
        <button data-go="book" class="q4">${U.icon("book")}<span><b>${L(t("ช่วยทำสมุดกิจกรรม|Workbook helper"))}</b><small>${L(t("คำใบ้และคำตอบทุกหน้า|Hints and answers by page"))}</small></span></button>
      </div>
      ${SP.books.map((b) => `<section class="bookpart ${b.ready ? "" : "soon"}"><h2>${L(b.name)}</h2>${b.ready ? "" : `<p class="note">${L(t("ยังไม่มีหนังสือเล่ม 2 ตอนนี้ฝึกทำโจทย์และดูวิดีโอครูได้ก่อน การ์ตูนและเกมจะตามมา|Book 2 is not here yet. You can already practise and watch the teacher videos. Cartoons and games come later"))}</p>`}
        ${Object.entries(b.units).map(([n, name]) => `<h3>${L(name)}</h3><div class="tiles">${b.stations.filter((x) => x.unit === +n).map(tile).join("")}</div>`).join("")}</section>`).join("")}`;
  }

  /* ---------- One station ---------- */

  function station(s) {
    const book = SP.books.find((b) => b.no === s.book), games = SP.gameList.filter((g) => g.station === s.id), labs = SP.labList.filter((g) => g.station === s.id), pages = book.workbook.filter((p) => p.station === s.id);
    const who = ["toto", "hing", "tui"][SP.stations.indexOf(s) % 3], st = SP.state;
    el.innerHTML = `
      <div class="station" style="--c:${s.color}">
        <header class="banner"><div><small>${L(book.units[s.unit])}</small><h1>${L(s.name)}</h1><p>${L(s.goal)}</p></div>${A.pic(s.icon)}</header>
        <div class="steps">
          ${s.video.length ? `<button data-go="video-${s.id}"><span class="mini">${A.friend(who, "happy")}</span><span><b>${L(t("ดูการ์ตูน|Watch the cartoon"))}</b><small>${L({ th: `${s.video.length} ฉาก มีเสียงเล่า`, en: `${s.video.length} scenes, read aloud` })}${st.watched[s.id] ? " ✓" : ""}</small></span>${U.icon("play")}</button>` : ""}
          <button data-go="practice-${s.id}"><span class="mini">${A.pic("book")}</span><span><b>${L(t("ฝึกทำโจทย์|Practise"))}</b><small>${L(t("10 ข้อ เปลี่ยนใหม่ทุกครั้ง มีคำอธิบายทุกข้อ|10 questions, new every time, each one explained"))}</small></span>${U.stars(st.practice[s.id] || 0)}</button>
        </div>
        ${labs.length + games.length ? `<h2>${L(t("ทดลองและเล่นเกม|Try it and play"))}</h2><div class="game-grid">${labs.map((g) => `<button class="game-card" data-go="lab-${g.id}" style="--c:${g.color}">${A.pic(g.icon)}<b>${L(g.name)}</b><small>${L(g.how)}</small></button>`).join("")}${games.map(SP.games.card).join("")}</div>` : ""}
        <h2>${L(t("วิดีโอครูจาก สสวท.|IPST teacher videos (in Thai)"))}</h2>
        <div class="ipst">${s.ipst.map((n, i) => `<a href="${book.video(n)}" target="_blank" rel="noopener">${U.icon("film")}<span>${L({ th: `วิดีโอ ${i + 1}`, en: `Video ${i + 1}` })}</span></a>`).join("")}</div>
        ${pages.length ? `<h2>${L(t("หน้าในสมุดกิจกรรม|Workbook pages"))}</h2><div class="chips">${pages.map((p) => `<button class="chip" data-go="book"><b>${L(t("หน้า|p."))} ${p.page}</b> <span>${L(p.title)}</span></button>`).join("")}</div>` : ""}
      </div>`;
  }

  /* ---------- Badges and settings ---------- */

  function badges() {
    const s = SP.state.stars, won = Math.floor(s / SP.BADGE_COST), left = SP.BADGE_COST - (s % SP.BADGE_COST);
    el.innerHTML = `<h1>${L(t("เหรียญนักสืบของฉัน|My detective badges"))}</h1><p class="lead">${L({ th: `มีดาว ${s} ดวง เก็บอีก ${left} ดวงจะได้เหรียญต่อไป`, en: `You have ${s} stars. ${left} more for the next badge` })}</p>
      <div class="badges">${SP.BADGES.map((b, i) => `<div class="${i < won ? "won" : ""}"><span class="badge">${i < won ? A.pic(b.pic) : "?"}</span><small>${i < won ? L(b.name) : `★ ${(i + 1) * SP.BADGE_COST}`}</small></div>`).join("")}</div>`;
  }

  function settings() {
    const s = SP.state, tick = (k, text) => `<label class="tick"><input type="checkbox" id="set-${k}" data-set="${k}" ${s[k] ? "checked" : ""}> ${L(t(text))}</label>`;
    const close = U.popup(`<h2>${U.t("settings")}</h2>
      ${tick("sound", "เปิดเสียง|Sound on")}${tick("autoRead", "อ่านโจทย์ให้ฟังทุกข้อ|Read every question aloud")}
      <label class="tick">${L(t("ความเร็วเสียงอ่าน|Reading speed"))} <input type="range" id="rate" min="0.6" max="1.2" step="0.1" value="${s.rate}"></label>
      ${SP.hasVoice() ? U.btn(L(t("ลองฟังเสียง|Try the voice")), 'id="tryV"', "small") : `<p class="warn">${L(t("เครื่องนี้ยังไม่มีเสียงภาษาไทย ติดตั้งได้ในตั้งค่าของเครื่อง หัวข้อแปลงข้อความเป็นเสียง|This device has no English voice. You can add one in the device settings under text-to-speech"))}</p>`}
      <hr>${U.btn(L(t("ลบดาวและคะแนนทั้งหมด|Erase all stars and scores")), 'id="wipe"', "small ghost")}<div class="row">${U.btn(U.t("close"), "data-close", "go")}</div>`);
    U.$$("[data-set]").forEach((x) => (x.onchange = () => { s[x.dataset.set] = x.checked; SP.save(); if (!s.sound) SP.hush(); }));
    U.$("#rate").onchange = (e) => { s.rate = +e.target.value; SP.save(); };
    const tv = U.$("#tryV"); if (tv) tv.onclick = () => SP.say(t("สวัสดี มาเป็นนักสืบวิทย์กัน|Hello! Let's be science detectives"));
    U.$("#wipe").onclick = () => { close(); U.confirm("ลบดาว เหรียญ และผลสอบทั้งหมด เอาคืนไม่ได้นะ|Erase all stars, badges and test results? This cannot be undone", "ลบทั้งหมด|Erase", "เก็บไว้|Keep them", () => { SP.reset(); SP.app.go("home"); }); };
  }

  /* ---------- Start ---------- */

  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]"), l = e.target.closest("[data-lang]");
    if (g) SP.app.go(g.dataset.go);
    if (l && l.dataset.lang !== SP.state.lang) { SP.hush(); SP.state.lang = l.dataset.lang; SP.save(); draw(); } // the same question stays, in the other language
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") U.$("#layer").innerHTML = "";
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-group]")) { e.preventDefault(); e.target.click(); }
  });
  window.addEventListener("hashchange", () => open(location.hash.slice(1) || "home"));

  SP.load();
  open(location.hash.slice(1) || "home");
})();
