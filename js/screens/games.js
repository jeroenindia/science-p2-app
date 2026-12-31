/*
 * games.js — six games. Five of them are "round games": a picture, some
 * buttons, and a reason after every answer. The sixth is a memory game.
 */
"use strict";

(function () {
  const { t, L, esc, rnd, ui: U, art: A } = SP;
  SP.gameList = [];
  let G = null; // the running game: { id, round, score, now, picked, … }

  /** Add a round game. make(G) returns { show(), choices:[{html, cls}], answer, why, sub }. */
  const roundGame = (id, station, color, icon, name, how, rounds, make) => SP.gameList.push({ id, station, color, icon, name: t(name), how: t(how), rounds, make });

  /* ---------- 1. Rain rescue: does it soak up water? ---------- */
  roundGame("soak", "absorb", "#0f9fb0", "sponge", "ฝนตก ใครเปียก|Rain check", "ของชิ้นนี้ดูดซับน้ำไหม ตอบให้ทันก่อนฝนมา|Does this thing soak up water? Answer before the rain!", 10, () => {
    const wet = rnd.pick([true, false]), x = rnd.pick(wet ? SP.wetThings : SP.dryThings);
    return {
      show: () => `<div class="rainbox">${A.pic(x.pic)}<b>${esc(L(x.name))}</b></div>`,
      choices: [{ html: `${A.pic("water")}<span>${L(t("ดูดซับน้ำ|Soaks up water"))}</span>` }, { html: `${A.pic("umbrella")}<span>${L(t("ไม่ดูดซับน้ำ|Does not"))}</span>` }], answer: wet ? 0 : 1,
      why: wet ? { th: `${x.name.th}ทำจาก${x.mat.th} มีรูพรุน น้ำจึงซึมเข้าไป`, en: `The ${x.name.en} is made of ${x.mat.en}. It has tiny holes, so water soaks in.` } : { th: `${x.name.th}ทำจาก${x.mat.th} น้ำซึมเข้าไปไม่ได้`, en: `The ${x.name.en} is made of ${x.mat.en}. Water cannot soak in.` },
    };
  });

  /* ---------- 2. Detective: clues lead to the suspect ---------- */
  const SUSPECTS = [
    ["cat", "แมว|cat", "fur", "paw", "เสียงร้องเหมียว|a miaow"], ["dog", "สุนัข|dog", "fur", "paw", "เสียงเห่าโฮ่ง|a bark"], ["monkey", "ลิง|monkey", "fur", "hand", "เสียงร้องเจี๊ยก|a chattering scream"],
    ["hen", "ไก่|hen", "feather", "bird", "เสียงร้องกุ๊ก ๆ|a cluck"], ["bird", "นก|bird", "feather", "bird", "เสียงร้องจิ๊บ ๆ|a chirp"], ["lizard", "ตัวเงินตัวทอง|monitor lizard", "scale", "drag", "เสียงขู่ฟ่อ|a hiss"],
  ].map(([pic, name, cover, feet, sound]) => ({ pic, name: t(name), cover, feet, sound: t(sound) }));
  const LEFT = { fur: t("เส้นขนนุ่ม ๆ|some soft fur"), feather: t("ขนนก 1 เส้น|one feather"), scale: t("เกล็ดแห้ง ๆ|a few dry scales") };
  const FEET = { paw: t("รอยอุ้งเท้ากลม|round paw prints"), hand: t("รอยนิ้วยาวเหมือนมือ|prints with long fingers"), bird: t("รอยนิ้วเรียว 3 นิ้ว|prints with three thin toes"), drag: t("รอยหางลากยาว|a long tail track") };
  const LOOT = [["bone", "ปลาย่าง|grilled fish"], ["bananas", "กล้วย|bananas"], ["rice", "ข้าวสวย|rice"], ["corn", "ข้าวโพด|corn"]];
  roundGame("detective", "inquiry", "#7b57c4", "magnifier", "คดีของกินหาย|The missing snack", "อ่านเบาะแสแล้วจับตัวให้ถูก ใช้เบาะแสน้อยได้ดาวมาก|Read the clues and find who did it. Fewer clues, more points", 5, (g) => {
    const who = rnd.pick(SUSPECTS), like = SUSPECTS.filter((s) => s !== who && s.cover === who.cover), rest = SUSPECTS.filter((s) => s !== who && s.cover !== who.cover);
    const line = rnd.shuffle([who, ...rnd.sample(like, 2), ...rest].slice(0, 5)), loot = rnd.pick(LOOT);
    g.clues = 1;
    const clue = [() => `${L(t("พบ|We found"))} ${L(LEFT[who.cover])}`, () => `${L(FEET[who.feet])}${A.feet(who.feet)}`, () => `${L(t("เพื่อนบ้านได้ยิน|A neighbour heard"))} ${L(who.sound)}`];
    return {
      show: () => `<div class="case"><p class="loot">${A.pic(loot[0])} <b>${L({ th: `${t(loot[1]).th}หายไป ใครเอาไป`, en: `The ${t(loot[1]).en} ${t(loot[1]).en.endsWith("bananas") ? "are" : "is"} gone! Who took ${t(loot[1]).en.endsWith("bananas") ? "them" : "it"}?` })}</b></p><ol class="clues">${clue.slice(0, g.picked != null ? 3 : g.clues).map((c) => `<li>${c()}</li>`).join("")}</ol>${g.picked == null && g.clues < 3 ? U.btn(L(t("ขอเบาะแสเพิ่ม|One more clue")), 'id="moreClue"', "small") : ""}</div>`,
      choices: line.map((s) => ({ html: `${A.pic(s.pic)}<span>${esc(L(s.name))}</span>` })), answer: line.indexOf(who), points: () => 4 - g.clues, max: 3,
      why: { th: `${LEFT[who.cover].th} ${FEET[who.feet].th} และ${who.sound.th} หลักฐานทั้งสามตรงกับ${who.name.th}`, en: `${LEFT[who.cover].en}, ${FEET[who.feet].en} and ${who.sound.en}: all three clues fit the ${who.name.en}.` },
    };
  });

  /* ---------- 3. Guess the rule ---------- */
  roundGame("rule", "classify", "#2f80d0", "cardbox", "ทายเกณฑ์ลับ|Secret rule", "ของสองกลุ่มนี้แบ่งด้วยเกณฑ์อะไร|Which secret rule made these two groups?", 6, (g) => {
    g.pool = g.pool && g.pool.length ? g.pool : rnd.shuffle(SP.RULES);
    const r = g.pool.pop(), swap = rnd.pick([true, false]), c = rnd.shuffle([r.rule, ...r.wrong]);
    return { show: () => A.groups([["กลุ่มที่ 1|Group 1", swap ? r.g2 : r.g1], ["กลุ่มที่ 2|Group 2", swap ? r.g1 : r.g2]]), choices: c.map((x) => ({ html: `<span>${esc(L(x))}</span>` })), answer: c.indexOf(r.rule), why: swap ? { th: `ใช้${r.rule.th}เป็นเกณฑ์ ของในกลุ่มเดียวกันจึงเหมือนกันในเรื่องนี้`, en: `The rule is ${r.rule.en}. Things in one group are alike in this way.` } : r.why };
  });

  /* ---------- 4. The workshop: pick a material ---------- */
  roundGame("workshop", "choose", "#c4306e", "chair", "ช่างวัสดุ|The workshop", "ลูกค้าสั่งของ เลือกวัสดุให้เหมาะ|A customer orders something. Pick the right material", 8, (g) => {
    g.pool = g.pool && g.pool.length ? g.pool : rnd.shuffle(SP.JOBS);
    const j = g.pool.pop(), c = rnd.shuffle([j.right, ...j.wrong]);
    return { show: () => `<div class="order"><div class="friend">${A.friend(["toto", "tui", "hing"][g.round % 3], g.picked == null ? "ok" : "happy")}</div><p class="bubble">${L({ th: `ช่วย${j.job.th}ให้หน่อย`, en: `Please ${j.job.en}.` })}</p></div>${g.picked == null ? "" : `<div class="pop">${A.pic(j.pic)}</div>`}`, choices: c.map((x) => ({ html: `<span>${esc(L(x))}</span>` })), answer: c.indexOf(j.right), why: j.why };
  });

  /* ---------- 5. Waste heroes ---------- */
  roundGame("bins", "reuse", "#3f9f45", "can", "ฮีโร่แยกขยะ|Waste heroes", "ขยะชิ้นนี้ลงถังสีอะไร|Which bin does this go into?", 10, (g) => {
    g.pool = g.pool && g.pool.length ? g.pool : rnd.shuffle(SP.WASTE);
    const w = g.pool.pop();
    return { show: () => `<div class="wasteitem">${A.pic(w.pic)}<b>${esc(L(w.name))}</b></div>`, choices: SP.BIN_KEYS.map((k) => ({ html: `${A.bin(k)}<span>${esc(L(SP.BINS[k]).split(":")[1])}</span>` })), answer: SP.BIN_KEYS.indexOf(w.bin), why: { th: `${w.why.th} (${SP.BINS[w.bin].th})`, en: `${w.why.en} (${SP.BINS[w.bin].en})` } };
  });

  /* ---------- 6. Memory: a thing and its material ---------- */
  SP.gameList.push({
    id: "memory", station: "absorb", color: "#c2571a", icon: "key", name: t("จับคู่ของกับวัสดุ|What is it made of?"), how: t("เปิดการ์ดหาคู่ สิ่งของกับวัสดุที่ใช้ทำ|Turn over cards to match each thing with its material"),
    start: (g) => {
      const mats = {};
      rnd.shuffle(SP.THINGS).forEach((x) => { mats[x.mat.th] = mats[x.mat.th] || x; });
      const six = rnd.sample(Object.values(mats).filter((x) => x.pic !== "sponge"), 6);
      g.cards = rnd.shuffle(six.flatMap((x, k) => [{ k, pic: x.pic, label: x.name }, { k, label: x.mat }]));
      g.six = six; g.up = []; g.done = []; g.tries = 0;
    },
    render: (g, el, frame) => {
      el.innerHTML = frame(`<div class="cards">${g.cards.map((c, i) => { const open = g.up.includes(i) || g.done.includes(c.k); return `<button class="mcard ${open ? "up" : ""} ${g.done.includes(c.k) ? "matched" : ""}" data-card="${i}" aria-label="${open ? esc(L(c.label)) : i + 1}">${open ? `${c.pic ? A.pic(c.pic) : ""}<span>${esc(L(c.label))}</span>` : A.pic("magnifier")}</button>`; }).join("")}</div>${g.last ? why(true, g.last) : ""}`, `${g.done.length}/6`);
      U.$$("[data-card]", el).forEach((b) => (b.onclick = () => {
        const i = +b.dataset.card, c = g.cards[i];
        if (g.up.length === 2 || g.up.includes(i) || g.done.includes(c.k)) return;
        g.up.push(i); SP.play("tap");
        if (g.up.length === 2) {
          g.tries++;
          const [x, y] = g.up.map((k) => g.cards[k]);
          if (x.k === y.k) { const s = g.six[x.k]; g.done.push(x.k); g.up = []; g.last = { th: `${s.name.th}ทำจาก${s.mat.th} ${s.wet ? "ดูดซับน้ำ" : "ไม่ดูดซับน้ำ"}`, en: `The ${s.name.en} is made of ${s.mat.en}. It ${s.wet ? "soaks" : "does not soak"} up water.` }; SP.play("good"); }
          else setTimeout(() => { if (G === g) { g.up = []; SP.app.redraw(); } }, 1100);
        }
        SP.app.redraw();
        if (g.done.length === 6) setTimeout(() => { if (G === g) over(g, g.tries <= 9 ? 3 : g.tries <= 14 ? 2 : 1, { th: `เปิดคู่ทั้งหมด ${g.tries} ครั้ง`, en: `${g.tries} tries` }); }, 1500);
      }));
    },
  });

  /* ---------- The frame around every game ---------- */

  const def = () => SP.gameList.find((x) => x.id === G.id);
  const why = (good, text) => `<div class="why ${good ? "good" : "oops"}" role="status"><div class="friend">${A.friend(good ? "toto" : "hing", good ? "happy" : "think")}</div><p>${esc(L(text))}</p></div>`;

  SP.games = {
    render(el) {
      el.innerHTML = `<div class="page-head"><div class="friend big">${A.tui("happy")}</div><div><h1>${L(t("ลานเกม|Game yard"))}</h1><p class="lead">${L(t("เล่นไป เรียนไป ทุกข้อมีเหตุผลบอก|Play and learn. Every answer comes with a reason"))}</p></div></div><div class="game-grid">${SP.gameList.map(SP.games.card).join("")}</div>`;
    },
    card: (g) => `<button class="game-card" data-go="game-${g.id}" style="--c:${g.color}">${A.pic(g.icon)}<b>${L(g.name)}</b><small>${L(g.how)}</small>${SP.state.games[g.id] ? U.stars(SP.state.games[g.id]) : ""}</button>`,
  };

  SP.gameView = {
    open(id) { G = { id, round: 0, score: 0, max: 0, picked: null }; const d = def(); if (d.start) d.start(G); else G.now = d.make(G); },
    leave() { G = null; },
    render(el) {
      const d = def();
      const frame = (inner, count) => `<div class="game" style="--c:${d.color}"><div class="game-top"><h1>${L(d.name)}</h1><b>${count}</b></div><p>${L(d.how)}</p><div class="arena">${inner}</div></div>`;
      if (G.over) {
        el.innerHTML = frame(`<div class="end"><div class="friend big">${A.toto("happy")}</div><h2>${L(G.over.text)}</h2>${U.stars(G.over.stars)}<div class="row">${U.btn(U.t("again"), 'id="again"', "go")}${U.btn(L(t("เกมอื่น|Other games")), 'data-go="games"')}</div></div>`, "");
        U.$("#again").onclick = () => { SP.gameView.open(G.id); SP.app.redraw(); };
        return;
      }
      if (d.render) return d.render(G, el, frame);
      const r = G.now, done = G.picked != null;
      el.innerHTML = frame(`${r.show()}<div class="choices ${r.choices.length > 3 ? "many" : ""} ${r.choices.length === 4 ? "four" : ""}">${r.choices.map((c, i) => `<button data-pick="${i}" ${done ? "disabled" : ""} class="${done ? (i === r.answer ? "right" : i === G.picked ? "wrong" : "dim") : ""}">${c.html}</button>`).join("")}</div>
        ${done ? why(G.picked === r.answer, r.why) + `<div class="row">${U.btn(G.round + 1 < d.rounds ? U.t("next") : U.t("finish"), 'id="nextR"', "go")}</div>` : ""}`, `${G.round + 1}/${d.rounds}`);
      U.$$("[data-pick]", el).forEach((b) => (b.onclick = () => {
        G.picked = +b.dataset.pick;
        const good = G.picked === r.answer;
        G.score += good ? (r.points ? r.points() : 1) : 0; G.max += r.max || 1;
        SP.play(good ? "good" : "bad"); SP.app.redraw();
        U.$("#nextR").scrollIntoView({ block: "nearest", behavior: "smooth" });
      }));
      const more = U.$("#moreClue"); if (more) more.onclick = () => { G.clues++; SP.app.redraw(); };
      const nx = U.$("#nextR");
      if (nx) nx.onclick = () => {
        if (G.round + 1 < d.rounds) { G.round++; G.picked = null; G.now = d.make(G); SP.app.redraw(); return; }
        const pc = G.score / G.max;
        over(G, pc >= 0.85 ? 3 : pc >= 0.6 ? 2 : 1, { th: `ได้ ${G.score} จาก ${G.max} คะแนน`, en: `${G.score} out of ${G.max} points` });
      };
    },
  };

  function over(g, stars, text) {
    g.over = { stars, text };
    SP.state.games[g.id] = Math.max(SP.state.games[g.id] || 0, stars); SP.save();
    SP.play("win"); U.reward(stars); if (stars === 3) U.confetti();
    SP.app.redraw();
  }
})();
