/*
 * cartoon.js — plays the cartoon lessons: scenes with talking friends,
 * pictures, subtitles and narration in Thai or English.
 */
"use strict";

(function () {
  const { t, L, ui: U, art: A } = SP;
  let P = null; // { id, i, playing, ended, run, timer }
  const scenes = () => SP.station(P.id).video;

  SP.cartoon = {
    open(id) { P = { id, i: 0, playing: false, run: 0 }; },
    leave() { if (P) { clearTimeout(P.timer); P.run++; P.playing = false; } },
    render(el) {
      const s = SP.station(P.id);
      el.innerHTML = `
        <div class="cinema" style="--c:${s.color}">
          <h1>${L(s.name)}</h1>
          <div class="stage" id="stage"></div>
          <div class="controls">
            <button class="round" id="prevS" aria-label="${L(t("ฉากก่อน|Previous scene"))}">${U.icon("back")}</button>
            <button class="round big" id="playS"></button>
            <button class="round flip" id="nextS" aria-label="${L(t("ฉากต่อไป|Next scene"))}">${U.icon("back")}</button>
            <div class="track">${scenes().map((_, i) => `<button data-s="${i}" aria-label="${i + 1}"></button>`).join("")}</div>
          </div>
          <div class="row">${U.btn(L(t("ไปฝึกทำโจทย์|Go and practise")), `data-go="practice-${P.id}"`, "go")}</div>
        </div>`;
      U.$("#prevS").onclick = () => jump(Math.max(0, P.i - 1));
      U.$("#nextS").onclick = () => jump(Math.min(scenes().length - 1, P.i + 1));
      U.$("#playS").onclick = () => (P.playing ? pause() : play());
      U.$$("[data-s]", el).forEach((x) => (x.onclick = () => jump(+x.dataset.s)));
      if (P.playing) run(); else draw(false);
    },
  };

  function draw(talking) {
    const s = scenes()[P.i], stage = U.$("#stage");
    if (!stage) return;
    stage.innerHTML = `
      <div class="scene-art">${s.art()}</div>
      <div class="talk ${P.i % 2 ? "flipped" : ""} ${talking ? "talking" : ""}"><div class="actor">${A.friend(s.who, s.mood)}</div><p class="bubble">${SP.esc(L(s.say))}</p></div>
      ${!P.playing && !P.started ? `<button class="bigplay" id="bigplay" aria-label="${L(t("เล่น|Play"))}">${U.icon("play")}</button>` : ""}`;
    const bp = U.$("#bigplay");
    if (bp) bp.onclick = play;
    U.$$("[data-s]").forEach((x, i) => { x.className = i < P.i ? "past" : i === P.i ? "now" : ""; });
    const btn = U.$("#playS");
    btn.innerHTML = U.icon(P.playing ? "pause" : "play");
    btn.setAttribute("aria-label", L(P.playing ? t("หยุด|Pause") : t("เล่น|Play")));
  }

  function play() {
    if (P.ended) P.i = 0;
    P.started = P.playing = true; P.ended = false;
    run();
  }
  function pause() { P.playing = false; P.run++; clearTimeout(P.timer); SP.hush(); draw(false); }
  function jump(i) { P.i = i; P.started = true; P.ended = false; if (P.playing) run(); else { SP.hush(); draw(false); } }

  /** Show the scene, speak it (or wait for reading time) and go on. */
  function run() {
    const mine = ++P.run, s = scenes()[P.i];
    clearTimeout(P.timer);
    draw(true);
    const after = () => {
      if (mine !== P.run || !P.playing) return;
      if (P.i < scenes().length - 1) { P.i++; run(); return; }
      P.playing = false; P.ended = true;
      draw(false);
      SP.play("win");
      if (!SP.state.watched[P.id]) { SP.state.watched[P.id] = true; U.reward(2); }
    };
    if (SP.state.sound && SP.hasVoice()) SP.say(s.say).then(() => { if (mine === P.run) P.timer = setTimeout(after, 700); });
    else P.timer = setTimeout(after, 2200 + L(s.say).length * 75);
  }
})();
