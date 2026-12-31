/*
 * lab.js — the virtual lab: soaking test, mixing bowl and lens hunt,
 * plus experiments to do at home with a grown-up.
 */
"use strict";

(function () {
  const { t, L, esc, ui: U, art: A } = SP;
  const LABS = [
    ["soak", "absorb", "#0f9fb0", "water", "ทดลองดูดซับน้ำ|Soaking test", "จุ่มวัสดุแล้วดูว่าน้ำลดลงเท่าไร|Dip materials and see how far the water drops"],
    ["mix", "mix", "#c2571a", "mache", "ชามผสมวัสดุ|Mixing bowl", "ผสมวัสดุ แล้วดูว่าได้อะไรใหม่|Mix materials and see what you make"],
    ["lens", "observe", "#e8492f", "magnifier", "ส่องหาตัวจิ๋ว|Lens hunt", "เลื่อนแว่นขยาย หาสัตว์ตัวเล็ก 6 ตัว|Move the lens and find six tiny animals"],
  ].map(([id, station, color, icon, name, how]) => ({ id, station, color, icon, name: t(name), how: t(how) }));
  SP.labList = LABS;

  const HOME = [
    ["towel", "ใครซับน้ำเก่งที่สุดในบ้าน|Who soaks up the most at home?", ["ตัดผ้าเก่า กระดาษเยื่อ และถุงพลาสติก ให้ขนาดเท่ากัน|Cut an old cloth, tissue and a plastic bag to the same size", "ใส่น้ำเท่ากันในแก้ว 3 ใบ ขีดเส้นระดับน้ำ|Put the same water in 3 glasses and mark the level", "จุ่ม 10 วินาที ยกขึ้นรอจนหยุดหยด แล้วเทียบระดับน้ำ|Dip for 10 seconds, lift, wait for the drips, compare the level"], "ใช้กรรไกรกับผู้ใหญ่|Use scissors with a grown-up"],
    ["magnifier", "เก็บลายนิ้วมือ|Collect fingerprints", ["ใช้ดินสอถูกระดาษให้ดำ|Rub pencil on paper until it is dark", "แตะปลายนิ้วบนรอยดินสอ แล้วติดเทปใสที่ปลายนิ้ว|Press a fingertip on it, then stick clear tape on the fingertip", "ลอกเทปแปะกระดาษขาว ใช้แว่นขยายส่องดูลาย|Put the tape on white paper and look with a lens"], "ล้างมือหลังทดลอง|Wash your hands after"],
    ["mache", "ชามเปเปอร์มาเช่|Papier-mâché bowl", ["ฉีกหนังสือพิมพ์เป็นเส้น|Tear newspaper into strips", "จุ่มกาวผสมน้ำ แปะรอบลูกโป่งครึ่งใบ 3 ชั้น|Dip in glue and water, cover half a balloon with 3 layers", "ทิ้งไว้ 2 วันให้แห้ง แล้วลองบีบ แข็งกว่ากระดาษไหม|Let it dry for 2 days. Press it. Is it harder than paper?"], "ปูหนังสือพิมพ์กันเลอะก่อน|Cover the table first"],
  ].map(([pic, name, steps, note]) => ({ pic, name: t(name), steps: steps.map(t), note: t(note) }));

  let S = null; // state of the open lab

  SP.lab = {
    render(el) {
      el.innerHTML = `<div class="page-head"><div class="friend big">${A.toto("happy")}</div><div><h1>${L(t("ห้องแล็บ|The lab"))}</h1><p class="lead">${L(t("ทดลองในจอก่อน แล้วลองของจริงกับผู้ใหญ่|Try it on screen first, then for real with a grown-up"))}</p></div></div>
        <div class="game-grid">${LABS.map((x) => `<button class="game-card" data-go="lab-${x.id}" style="--c:${x.color}">${A.pic(x.icon)}<b>${L(x.name)}</b><small>${L(x.how)}</small></button>`).join("")}</div>
        <h2>${L(t("ทดลองที่บ้านกับผู้ใหญ่|At home, with a grown-up"))}</h2>
        <div class="homelab">${HOME.map((h) => `<article>${A.pic(h.pic)}<h3>${L(h.name)}</h3><ol>${h.steps.map((s) => `<li>${esc(L(s))}</li>`).join("")}</ol><p class="care">${esc(L(h.note))}</p></article>`).join("")}</div>`;
    },
  };

  const frame = (x, inner) => `<div class="game" style="--c:${x.color}"><div class="game-top"><h1>${L(x.name)}</h1></div><p>${L(x.how)}</p><div class="arena">${inner}</div></div>`;
  const say = (good, who, text) => `<div class="why ${good ? "good" : "oops"}" role="status"><div class="friend">${A.friend(who, good ? "happy" : "think")}</div><p>${esc(L(t(text)))}</p></div>`;

  /* ---------- Soaking test: water starts at level 8 ---------- */
  const SHEETS = [["bag", "พลาสติก|plastic", 8], ["cloth", "ผ้าฝ้าย|cotton", 3], ["tissue", "กระดาษเยื่อ|tissue", 5], ["foil", "อะลูมิเนียม|foil", 8], ["towel", "ผ้าขนหนู|towel", 2], ["glove", "ยาง|rubber", 8]];

  function soak(el, x) {
    const now = S.dip != null ? SHEETS[S.dip] : null, n = Object.keys(S.res).length;
    const best = SHEETS.filter((_, i) => S.res[i]).sort((a, b) => a[2] - b[2])[0];
    el.innerHTML = frame(x, `
      <div class="bench"><div class="dipper ${S.phase || ""}">${now ? A.pic(now[0]) : ""}<svg viewBox="0 0 80 112" class="beaker">${A.beakerG(now && S.phase !== "down" ? now[2] : 8, 8)}</svg></div>
        <div class="results">${n ? SHEETS.map((s, i) => (S.res[i] ? `<div><span>${esc(L(t(s[1])))}</span><i><u style="width:${((8 - s[2]) / 6) * 100}%"></u></i><b>${8 - s[2] ? L({ th: `ลด ${8 - s[2]}`, en: `down ${8 - s[2]}` }) : L(t("ไม่ลด|no change"))}</b></div>` : "")).join("") : `<p>${L(t("แก้วทุกใบมีน้ำเท่ากัน วัสดุทุกชิ้นขนาดเท่ากัน จุ่มนานเท่ากัน แตะวัสดุเพื่อเริ่ม|Same water, same size, same time. Tap a material to start"))}</p>`}</div></div>
      <div class="choices many">${SHEETS.map((s, i) => `<button data-dip="${i}" ${S.phase === "down" || S.res[i] ? "disabled" : ""} class="${S.res[i] ? "dim" : ""}">${A.pic(s[0])}<span>${esc(L(t(s[1])))}</span></button>`).join("")}</div>
      ${now && S.phase === "up" ? say(true, now[2] < 8 ? "toto" : "hing", now[2] < 8 ? "น้ำในแก้วลดลง เพราะน้ำซึมเข้าไปในรูพรุนของวัสดุ|The water went down because it soaked into the tiny holes." : "น้ำเท่าเดิม วัสดุนี้ไม่มีรูพรุน น้ำจึงซึมเข้าไปไม่ได้|The water stayed the same. This material has no tiny holes, so water cannot get in.") : ""}
      ${n === SHEETS.length ? `<h3>${L(t("ครบแล้ว วัสดุใดดูดซับน้ำได้มากที่สุดในแล็บนี้|All done. Which soaked up the most in this lab?"))}</h3><div class="choices many">${SHEETS.filter((s) => s[2] < 8).map((s) => `<button data-best="${s[0]}" ${S.said ? "disabled" : ""} class="${S.said ? (s === best ? "right" : S.said === s[0] ? "wrong" : "dim") : ""}"><span>${esc(L(t(s[1])))}</span></button>`).join("")}</div>${S.said ? say(S.said === best[0], "tui", "ผ้าขนหนูทำให้น้ำลดมากที่สุด จึงดูดซับน้ำได้มากที่สุด ถ้าทดลองจริง ผลขึ้นอยู่กับความหนาของวัสดุด้วย|The towel made the water drop the most, so it soaked up the most. In real life it also depends on how thick the material is.") + `<div class="row">${U.btn(L(t("ทดลองใหม่|Start again")), 'id="reset"')}${U.btn(L(t("ฝึกทำโจทย์|Practise")), 'data-go="practice-absorb"', "go")}</div>` : ""}` : ""}`);
    U.$$("[data-dip]", el).forEach((b) => (b.onclick = () => {
      const st = S; st.dip = +b.dataset.dip; st.phase = "down"; SP.play("tap"); SP.app.redraw();
      setTimeout(() => { if (S !== st) return; st.phase = "up"; st.res[st.dip] = true; SP.play("good"); SP.app.redraw(); }, 1500);
    }));
    U.$$("[data-best]", el).forEach((b) => (b.onclick = () => { S.said = b.dataset.best; const ok = S.said === best[0]; SP.play(ok ? "win" : "bad"); U.reward(ok ? 2 : 1); SP.app.redraw(); }));
    const r = U.$("#reset"); if (r) r.onclick = () => { S = { id: "soak", res: {} }; SP.app.redraw(); };
  }

  /* ---------- Mixing bowl ---------- */
  const STUFF = [["paper", "กระดาษ|paper"], ["glue", "กาว|glue"], ["flour", "แป้งสาลี|flour"], ["water", "น้ำ|water"], ["plaster", "ปูนปลาสเตอร์|plaster"], ["sand", "ทราย|sand"], ["clay", "ดินเหนียว|clay"]];
  /** ingredients (sorted) -> [picture, result, before, after, counts as a find?] */
  const RECIPES = {
    "glue+paper": ["mache", "หน้ากากเปเปอร์มาเช่|a papier-mâché mask", "กระดาษฉีกง่าย|paper tears easily", "แข็งและฉีกยาก|hard and difficult to tear", 1],
    "flour+water": ["dough", "ก้อนแป้ง|dough", "แป้งเป็นผง|flour is a powder", "นุ่ม เหนียว ปั้นได้|soft, sticky, can be shaped", 1],
    "plaster+water": ["statue", "ตุ๊กตาปูน|a plaster doll", "ปูนเป็นผง|plaster is a powder", "แห้งแล้วแข็ง|dries hard", 1],
    "clay+water": ["clayrat", "ตุ๊กตาดิน|a clay animal", "ดินแห้งแข็งและร่วน|dry clay is hard and crumbles", "นุ่ม ปั้นเป็นรูปได้|soft, can be shaped", 1],
    "clay+sand+water": ["clayrat", "ตุ๊กตาดินที่แตกยากขึ้น|a clay animal that cracks less", "ดินแห้งแล้วแตกง่าย|clay cracks as it dries", "ปั้นได้ แห้งแล้วแตกน้อยลง|can be shaped, cracks less", 1],
    "sand+water": ["sand", "ทรายเปียก|wet sand", "ทรายร่วน|sand is loose", "จับตัวตอนเปียก แห้งแล้วพัง|holds while wet, falls apart when dry", 0],
    "paper+water": ["news", "กระดาษเปื่อย|soggy paper", "กระดาษแห้ง|dry paper", "เปื่อยและขาดง่าย|soft and tears easily", 0],
  };
  const GOAL = 4;

  function mix(el, x) {
    const r = S.result, found = new Set(S.found);
    el.innerHTML = frame(x, `
      <p class="game-ask">${L({ th: `หาสูตรที่ใช้ได้ ${found.size}/${GOAL}`, en: `Useful mixtures found: ${found.size}/${GOAL}` })}</p>
      <div class="bowl"><div class="inside">${r ? `<div class="pop">${A.pic(r[0])}</div>` : S.in.length ? S.in.map(A.pic).join("") : `<span>${L(t("เลือกวัสดุ 2 หรือ 3 อย่าง|Choose 2 or 3 materials"))}</span>`}</div></div>
      ${r ? `<h3>${L({ th: `ได้${t(r[1]).th}`, en: `You made ${t(r[1]).en}!` })}</h3>${A.table(["ก่อนผสม|Before", "หลังผสม|After"], [[r[2], r[3]]])}${say(true, "toto", r[4] ? "สมบัติเปลี่ยนไปจากเดิม จึงนำไปใช้ทำของใหม่ได้|The properties changed, so we can make something new with it." : "ผสมได้ แต่ยังไม่แข็งแรงพอจะใช้ทำของ ลองสูตรอื่นดู|It mixes, but it is not strong enough to make things. Try another mixture.")}` : S.fail ? say(false, "tui", "คู่นี้ยังไม่อยู่ในสมุดสูตรของแล็บเรา ลองเติมน้ำหรือกาวดู|This one is not in our lab book. Try adding water or glue.") : ""}
      <div class="choices many">${STUFF.map(([k, n]) => `<button data-put="${k}" aria-pressed="${S.in.includes(k)}" class="${S.in.includes(k) ? "on" : ""}">${A.pic(k)}<span>${esc(L(t(n)))}</span></button>`).join("")}</div>
      <div class="row">${U.btn(L(t("ล้างชาม|Empty the bowl")), `id="empty" ${S.in.length ? "" : "disabled"}`)}${U.btn(L(t("คนให้เข้ากัน|Stir!")), `id="stir" ${S.in.length > 1 && !r ? "" : "disabled"}`, "go")}</div>
      ${found.size >= GOAL ? say(true, "hing", "หาได้ครบแล้ว วัสดุผสมกันแล้วมีสมบัติต่างจากเดิม|You found enough! Mixed materials have different properties from before.") : ""}`);
    U.$$("[data-put]", el).forEach((b) => (b.onclick = () => {
      const k = b.dataset.put;
      if (S.result || S.fail) { S.in = []; S.result = null; S.fail = false; }
      S.in = S.in.includes(k) ? S.in.filter((y) => y !== k) : S.in.length < 3 ? [...S.in, k] : S.in;
      SP.play("tap"); SP.app.redraw();
    }));
    U.$("#empty").onclick = () => { S.in = []; S.result = null; S.fail = false; SP.app.redraw(); };
    U.$("#stir").onclick = () => {
      const key = [...S.in].sort().join("+"), hit = RECIPES[key];
      S.result = hit || null; S.fail = !hit;
      SP.play(hit ? "good" : "bad");
      if (hit && hit[4] && !S.found.includes(key)) { S.found.push(key); if (S.found.length === GOAL) U.reward(3); }
      SP.app.redraw();
    };
  }

  /* ---------- Lens hunt ---------- */
  const TINY = [
    ["🐜", 152, 402, "มด: มี 6 ขา และหนวด 1 คู่|Ant: 6 legs and one pair of feelers"], ["🐞", 330, 196, "เต่าทอง: ปีกแข็งมีจุด|Ladybird: hard wings with spots"], ["🐛", 604, 152, "หนอน: ตัวเป็นปล้อง ๆ|Caterpillar: its body has rings"],
    ["🐌", 486, 424, "หอยทาก: เปลือกวนเป็นวง|Snail: its shell winds round"], ["🕷️", 716, 288, "แมงมุม: มี 8 ขา ไม่ใช่แมลง|Spider: 8 legs, so it is not an insect"], ["🐝", 92, 142, "ผึ้ง: มีขนเล็ก ๆ ทั่วตัว|Bee: tiny hairs all over its body"],
  ];
  const leaf = (x, y, s, r, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 Q40 -46 104 0 Q40 46 0 0z" fill="${c}"/><path d="M0 0 H100 M26 0 l14 -16 M26 0 l14 16 M52 0 l14 -14 M52 0 l14 14" stroke="#2f7d25" stroke-width="2.4" fill="none"/>HAIR</g>`;
  const scene = (detail) => {
    const hairs = detail ? Array.from({ length: 26 }, (_, i) => `<path d="M${10 + (i * 37) % 84} ${-14 + (i * 13) % 28} l1.4 -4" stroke="#e9ffd8" stroke-width=".7"/>`).join("") : "";
    return `<rect width="800" height="500" fill="#bfe9f7"/><path d="M0 330 Q400 280 800 330 V500 H0z" fill="#a5714a"/><path d="M0 330 Q400 280 800 330 V346 Q400 298 0 346z" fill="#5fb548"/>
      <path d="M250 330 Q240 180 330 60 M560 330 Q600 200 560 70 M90 340 Q70 220 120 110" stroke="#3f8f2e" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${[[250, 214, 1.5, -16, "#5fb548"], [262, 176, 1.2, 196, "#6cc255"], [300, 100, 1.1, -30, "#7ccc63"], [578, 186, 1.5, -28, "#5fb548"], [586, 216, 1.3, 200, "#6cc255"], [88, 176, 1.2, -36, "#7ccc63"], [84, 230, 1.1, 206, "#5fb548"]].map((a) => leaf(...a).replace("HAIR", hairs)).join("")}
      ${[[330, 56], [560, 66], [120, 106]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((r) => `<ellipse cy="-24" rx="14" ry="22" fill="${["#e8492f", "#ff9ec1", "#ffd23b"][i]}" transform="rotate(${r})"/>`).join("")}<circle r="10" fill="#fff3b8"/></g>`).join("")}
      ${[[210, 420, 34], [420, 450, 26], [640, 410, 40], [740, 300, 22]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="#98a4a9"/>`).join("")}`;
  };

  function lens(el, x) {
    const Z = 3.6, R = 88;
    el.innerHTML = frame(x, `<p class="game-ask">${L({ th: `เจอแล้ว ${S.got.length}/${TINY.length}`, en: `Found ${S.got.length}/${TINY.length}` })}</p>
      <svg id="lensS" class="lens" viewBox="0 0 800 500" tabindex="0" role="application" aria-label="${L(t("เลื่อนแว่นด้วยนิ้วหรือลูกศร กด Enter เพื่อจับ|Move the lens by finger or arrow keys, press Enter to catch"))}">
        <defs><clipPath id="lc"><circle id="lcc" r="${R}"/></clipPath></defs>${scene(false)}${TINY.map(([, a, b], i) => `<circle cx="${a}" cy="${b}" r="3" fill="${S.got.includes(i) ? "#fff" : "#4a2a16"}"/>`).join("")}
        <g clip-path="url(#lc)"><g id="big">${scene(true)}${TINY.map(([e, a, b], i) => `<text x="${a}" y="${b + 6}" font-size="17" text-anchor="middle" opacity="${S.got.includes(i) ? 0.35 : 1}">${e}</text>`).join("")}</g></g>
        <g id="ring"><path d="M62 62 L128 128" stroke="#8a4b2a" stroke-width="24" stroke-linecap="round"/><circle r="${R}" fill="none" stroke="#17323b" stroke-width="13"/><path d="M-62 -14 Q-54 -54 -16 -64" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/></g></svg>
      <p class="tip">${L(t("ลากแว่นไปบนใบไม้และพื้นดิน เจอตัวจิ๋วแล้วแตะที่ตัวมัน|Drag the lens over the leaves and the ground. When you see a tiny animal, tap it"))}</p>
      ${S.last != null ? say(true, "toto", TINY[S.last][3]) : ""}${S.got.length === TINY.length ? say(true, "hing", "ครบแล้ว ถ้าไม่มีแว่นขยาย เราจะเห็นเป็นแค่จุดเล็ก ๆ|All found! Without the lens they are only tiny dots.") + `<div class="row">${U.btn(U.t("again"), 'id="reset"', "go")}</div>` : ""}`);
    const s = U.$("#lensS");
    const put = () => { U.$("#lcc").setAttribute("cx", S.x); U.$("#lcc").setAttribute("cy", S.y); U.$("#big").setAttribute("transform", `translate(${S.x * (1 - Z)} ${S.y * (1 - Z)}) scale(${Z})`); U.$("#ring").setAttribute("transform", `translate(${S.x} ${S.y})`); };
    const at = (e) => { const b = s.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 800, ((e.clientY - b.top) / b.height) * 500]; };
    const move = (px, py) => { S.x = Math.max(20, Math.min(780, px)); S.y = Math.max(20, Math.min(480, py)); put(); };
    const grab = (px, py) => { // the point under the finger, seen through the lens
      const i = TINY.findIndex(([, a, b], k) => !S.got.includes(k) && Math.hypot(S.x + (a - S.x) * Z - px, S.y + (b - S.y) * Z - py) < 46 && Math.hypot(a - S.x, b - S.y) * Z < R + 10);
      if (i < 0) return;
      S.got.push(i); S.last = i; SP.play("good"); if (S.got.length === TINY.length) { SP.play("win"); U.reward(3); }
      SP.app.redraw();
    };
    put();
    let from = null;
    s.onpointerdown = (e) => { from = at(e); s.setPointerCapture(e.pointerId); };
    s.onpointermove = (e) => { const [px, py] = at(e); if (e.pointerType === "mouse" && !from) return move(px, py); if (!from) return; move(S.x + px - from[0], S.y + py - from[1]); S.moved = (S.moved || 0) + Math.abs(px - from[0]) + Math.abs(py - from[1]); from = [px, py]; };
    s.onpointerup = (e) => { const p = at(e), still = (S.moved || 0) < 8; from = null; S.moved = 0; if (!still) return; if (Math.hypot(p[0] - S.x, p[1] - S.y) > R) move(...p); else grab(...p); };
    s.onkeydown = (e) => { const d = { ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] }[e.key]; if (d) { e.preventDefault(); move(S.x + d[0], S.y + d[1]); } if (e.key === "Enter") grab(S.x, S.y); };
    const r = U.$("#reset"); if (r) r.onclick = () => { SP.labView.open("lens"); SP.app.redraw(); };
  }

  SP.labView = {
    open(id) { S = { id, res: {}, in: [], found: [], got: [], x: 400, y: 250 }; },
    leave() { S = null; },
    render(el) { const x = LABS.find((y) => y.id === S.id); ({ soak, mix, lens })[S.id](el, x); },
  };
})();
