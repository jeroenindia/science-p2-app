/*
 * art.js — every picture in the app, drawn as inline SVG so it works offline.
 *   SP.art.friend(who, mood)   the three friends: toto (gecko), tui (buffalo calf), hing (firefly)
 *   SP.art.pic(key)            a small object, for example pic("towel")
 *   SP.art.beaker / plant / rays / soil / print ...   diagrams for questions
 */
"use strict";

(function () {
  const A = {};
  SP.art = A;
  const INK = "#17323b";
  A.COLORS = ["#ff6b4a", "#ffd23b", "#2f9fe0", "#5fb548", "#b46be0", "#ff9ec1"];

  /* ---------- The three friends ---------- */

  const eyes = (x1, x2, y, mood) => mood === "happy"
    ? `<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M${x1 - 9} ${y + 3} q9 -12 18 0"/><path d="M${x2 - 9} ${y + 3} q9 -12 18 0"/></g>`
    : `<g class="blink"><circle cx="${x1}" cy="${y}" r="9" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="9" fill="${INK}"/><circle cx="${x1 + 3}" cy="${y - 3}" r="3" fill="#fff"/><circle cx="${x2 + 3}" cy="${y - 3}" r="3" fill="#fff"/></g>`;
  const mouth = (x, y, mood) => mood === "think"
    ? `<path d="M${x - 9} ${y + 4} q9 -7 18 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`
    : `<path class="mouth" d="M${x - 13} ${y} q13 22 26 0 z" fill="#b5342b" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const actor = (inner, name) => `<svg class="actor-svg" viewBox="0 0 200 210" role="img" aria-label="${name}">${inner}</svg>`;

  /** Tok-To, a tokay gecko in a yellow raincoat, with a magnifying glass. */
  A.toto = (mood = "ok") => actor(`
    <path d="M140 178 q52 14 44 -34 q-3 -18 -18 -12" fill="none" stroke="#5b93b8" stroke-width="15" stroke-linecap="round"/>
    <ellipse cx="78" cy="198" rx="21" ry="10" fill="#e8492f"/><ellipse cx="122" cy="198" rx="21" ry="10" fill="#e8492f"/>
    <path d="M56 192 Q50 118 100 112 Q150 118 144 192 z" fill="#ffd23b"/><path d="M118 116 Q150 126 144 192 h-22 z" fill="#efb400"/>
    <path d="M100 122 V190" stroke="#c98f00" stroke-width="3"/><circle cx="108" cy="146" r="4" fill="${INK}"/><circle cx="108" cy="166" r="4" fill="${INK}"/>
    <path d="M30 78 Q28 14 100 12 Q172 14 170 78 Q168 126 100 126 Q32 126 30 78z" fill="#ffd23b"/><path d="M146 28 Q172 44 170 78 Q168 126 100 126 Q150 112 146 28z" fill="#efb400"/>
    <path d="M44 80 Q44 34 100 34 Q156 34 156 80 Q154 116 100 116 Q46 116 44 80z" fill="#7db4d6"/>
    <g fill="#ff8a3c"><circle cx="100" cy="46" r="6"/><circle cx="80" cy="50" r="4"/><circle cx="121" cy="51" r="4"/><circle cx="57" cy="88" r="4.5"/><circle cx="143" cy="88" r="4.5"/><circle cx="66" cy="102" r="4"/><circle cx="135" cy="102" r="4"/></g>
    ${eyes(74, 126, 72, mood)}${mouth(100, 92, mood)}
    <path d="M58 142 Q34 142 33 122" fill="none" stroke="#efb400" stroke-width="16" stroke-linecap="round"/><circle cx="33" cy="118" r="9" fill="#7db4d6"/>
    <path d="M33 118 L27 100" stroke="#8a4b2a" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="80" r="19" fill="#dff6ff" fill-opacity=".85" stroke="${INK}" stroke-width="6"/><path d="M11 78 q3 -9 11 -10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${mood === "think" ? '<text x="164" y="34" font-size="42" font-weight="700" fill="#e8492f">?</text>' : ""}`, "ต๊กโต Tok-To");

  /** Tui, a water buffalo calf with a pink scarf. */
  A.tui = (mood = "ok") => actor(`
    <ellipse cx="74" cy="196" rx="19" ry="11" fill="#33404c"/><ellipse cx="128" cy="196" rx="19" ry="11" fill="#33404c"/>
    <path d="M50 188 Q44 116 100 114 Q158 116 152 188 Q100 206 50 188z" fill="#71808c"/><path d="M122 116 Q158 124 152 188 Q138 196 122 197z" fill="#5b6975"/>
    <path d="M52 50 Q14 44 14 10 Q36 36 70 34z" fill="#efe3c6" stroke="${INK}" stroke-width="3"/><path d="M148 50 Q186 44 186 10 Q164 36 130 34z" fill="#efe3c6" stroke="${INK}" stroke-width="3"/>
    <path d="M44 70 Q8 62 10 84 Q26 98 48 88z" fill="#71808c"/><path d="M156 70 Q192 62 190 84 Q174 98 152 88z" fill="#5b6975"/><path d="M40 75 Q20 71 20 83 Q30 89 44 84z" fill="#ffb0bd"/><path d="M160 75 Q180 71 180 83 Q170 89 156 84z" fill="#ffb0bd"/>
    <path d="M44 72 Q44 26 100 26 Q156 26 156 72 Q156 124 100 124 Q44 124 44 72z" fill="#82929e"/><path d="M128 32 Q156 42 156 72 Q156 124 100 124 Q142 104 128 32z" fill="#71808c"/>
    <path d="M86 28 q6 -18 14 -5 q7 -15 15 5 q-14 12 -29 0z" fill="#33404c"/>
    <ellipse cx="100" cy="101" rx="37" ry="23" fill="#f3c9b6"/><ellipse cx="86" cy="93" rx="4" ry="5" fill="${INK}"/><ellipse cx="114" cy="93" rx="4" ry="5" fill="${INK}"/>
    ${eyes(74, 126, 68, mood)}${mouth(100, 104, mood)}
    <path d="M58 124 Q100 146 142 124 L146 140 Q100 162 54 140z" fill="#ff5e86"/><path d="M118 146 l20 34 l-22 -2 l-10 -28z" fill="#df3f69"/>
    ${mood === "think" ? '<text x="166" y="30" font-size="42" font-weight="700" fill="#e8492f">?</text>' : ""}`, "ทุย Tui");

  /** Hing, a firefly with a glowing tail. */
  A.hing = (mood = "ok") => actor(`
    <circle class="glow" cx="100" cy="164" r="44" fill="#fff27a" opacity=".55"/><path d="M68 128 Q62 196 100 200 Q138 196 132 128z" fill="#ffe03a"/><path d="M116 128 h16 Q138 196 100 200 Q122 184 116 128z" fill="#f2b90f"/>
    <path d="M69 148 Q100 160 131 148 M71 168 Q100 180 129 168" stroke="#d39400" stroke-width="4" fill="none"/>
    <path class="wing" d="M70 122 Q8 88 8 136 Q12 172 70 142z" fill="#d6f1ff" fill-opacity=".9" stroke="#5b93b8" stroke-width="3"/><path class="wing" d="M130 122 Q192 88 192 136 Q188 172 130 142z" fill="#d6f1ff" fill-opacity=".9" stroke="#5b93b8" stroke-width="3"/>
    <path d="M68 112 h64 v24 q-32 14 -64 0z" fill="#a04a2c"/>
    <path d="M78 26 Q66 2 48 8 M122 26 Q134 2 152 8" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="47" cy="9" r="7" fill="#ffd23b"/><circle cx="153" cy="9" r="7" fill="#ffd23b"/>
    <circle cx="100" cy="72" r="52" fill="#c9603a"/><path d="M124 26 A52 52 0 0 1 100 124 Q146 92 124 26z" fill="#a84a28"/><ellipse cx="100" cy="82" rx="39" ry="33" fill="#ffd9b0"/>
    <circle cx="67" cy="93" r="7" fill="#ff9b8a"/><circle cx="133" cy="93" r="7" fill="#ff9b8a"/>${eyes(82, 118, 74, mood)}${mouth(100, 92, mood)}
    ${mood === "think" ? '<text x="156" y="52" font-size="42" font-weight="700" fill="#e8492f">?</text>' : ""}`, "หิ่งหิ่ง Hing-Hing");

  A.friend = (who, mood) => A[who](mood);

  /* ---------- Small objects ---------- */

  const P = {
    towel: `<rect x="10" y="12" width="44" height="42" rx="5" fill="#ff8fab"/><path d="M10 22 h44 M10 28 h44" stroke="#fff" stroke-width="4"/><path d="M12 54 v5 M19 54 v5 M26 54 v5 M33 54 v5 M40 54 v5 M47 54 v5 M52 54 v5" stroke="#e36b8b" stroke-width="3"/>`,
    cloth: `<path d="M8 14 q12 -6 24 0 t24 0 v36 q-12 6 -24 0 t-24 0z" fill="#fff4e0" stroke="#c9ad83" stroke-width="2.5"/><path d="M14 12 v39 M22 12 v40 M32 14 v36 M42 16 v37 M50 16 v36 M8 24 q12 -6 24 0 t24 0 M8 36 q12 -6 24 0 t24 0" stroke="#dcc49c" stroke-width="1.6" fill="none"/>`,
    shirt: `<path d="M20 10 L6 20 L13 31 L18 28 V56 H46 V28 L51 31 L58 20 L44 10 Q32 20 20 10z" fill="#4fa7e6" stroke="${INK}" stroke-width="2"/><path d="M32 16 V56" stroke="#2c78b0" stroke-width="2"/>`,
    skirt: `<path d="M22 10 H42 L56 52 Q32 60 8 52z" fill="#3b5bb0"/><rect x="21" y="8" width="22" height="7" fill="#26407f"/><path d="M27 16 L20 54 M37 16 L44 54 M32 16 V56" stroke="#26407f" stroke-width="2"/>`,
    clothbag: `<path d="M20 26 Q20 6 32 6 Q44 6 44 26" fill="none" stroke="#c98b4a" stroke-width="5"/><path d="M12 22 H52 L56 58 H8z" fill="#f2d3a2"/><path d="M32 46 l-8 -8 q0 -7 8 -3 q8 -4 8 3z" fill="#e8492f"/>`,
    tissue: `<ellipse cx="30" cy="18" rx="20" ry="9" fill="#fff" stroke="#b9c7cc" stroke-width="2"/><ellipse cx="30" cy="18" rx="7" ry="3.5" fill="#b08a62"/><path d="M10 18 V46 Q30 58 50 46 V18 Q46 28 30 27 Q12 27 10 18z" fill="#fff" stroke="#b9c7cc" stroke-width="2"/><path d="M50 22 q8 4 6 14 v20 h-10 V46" fill="#eef4f6" stroke="#b9c7cc" stroke-width="2"/>`,
    paper: `<path d="M14 6 H42 L52 16 V58 H14z" fill="#fff" stroke="#9fb0b6" stroke-width="2.5"/><path d="M42 6 V16 H52" fill="#dfe8ea" stroke="#9fb0b6" stroke-width="2.5"/><path d="M21 26 h24 M21 34 h24 M21 42 h16" stroke="#8fc7ea" stroke-width="3"/>`,
    book: `<path d="M6 14 Q20 8 32 16 Q44 8 58 14 V52 Q44 46 32 54 Q20 46 6 52z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M32 16 V54" stroke="${INK}" stroke-width="2.5"/><path d="M12 22 q8 -3 14 1 M12 30 q8 -3 14 1 M38 23 q6 -4 14 -1 M38 31 q6 -4 14 -1" stroke="#ff6b4a" stroke-width="2.5" fill="none"/>`,
    cardbox: `<path d="M8 24 L32 14 L56 24 V48 L32 58 L8 48z" fill="#d49c5f"/><path d="M8 24 L32 34 L56 24 L32 14z" fill="#e8bd85"/><path d="M32 34 V58 L56 48 V24z" fill="#b97f42"/><path d="M20 19 L44 29 V37" stroke="#f3e2bd" stroke-width="4" fill="none"/>`,
    news: `<rect x="8" y="10" width="48" height="44" fill="#eceae2" stroke="#8c8c84" stroke-width="2"/><path d="M13 18 h38" stroke="${INK}" stroke-width="5"/><rect x="13" y="26" width="17" height="14" fill="#9aa5a8"/><path d="M34 28 h17 M34 34 h17 M34 40 h17 M13 46 h38" stroke="#8c8c84" stroke-width="2.4"/>`,
    bottle: `<rect x="25" y="4" width="14" height="9" rx="2" fill="#2f7fd0"/><path d="M26 13 h12 v6 q9 4 9 13 V56 q0 4 -4 4 H21 q-4 0 -4 -4 V32 q0 -9 9 -13z" fill="#c9ecfb" stroke="#4d9cc4" stroke-width="2.2"/><path d="M17 34 h30 v12 h-30z" fill="#5cb8e8"/>`,
    bag: `<path d="M14 22 V8 h7 v12 h22 V8 h7 V22 L54 58 H10z" fill="#e6f4fa" fill-opacity=".9" stroke="#6fb2cc" stroke-width="2.4"/><path d="M20 32 l4 20 M44 32 l-4 20" stroke="#a9d6e6" stroke-width="2.4"/>`,
    raincoat: `<path d="M20 20 Q20 6 32 6 Q44 6 44 20 L58 30 L50 40 L46 36 V58 H18 V36 L14 40 L6 30z" fill="#ffd23b" stroke="${INK}" stroke-width="2"/><ellipse cx="32" cy="17" rx="8" ry="7" fill="${INK}"/><path d="M32 26 V58" stroke="#c98f00" stroke-width="2.4"/>`,
    umbrella: `<path d="M32 10 V50 q0 8 8 7 q6 -1 5 -7" fill="none" stroke="#8a4b2a" stroke-width="3.6" stroke-linecap="round"/><path d="M4 32 Q8 8 32 8 Q56 8 60 32 q-7 -6 -14 0 q-7 -6 -14 0 q-7 -6 -14 0 q-7 -6 -14 0z" fill="#e8492f"/><path d="M18 32 Q20 14 32 8 Q44 14 46 32 q-7 -6 -14 0 q-7 -6 -14 0z" fill="#fff"/>`,
    lunchbox: `<rect x="6" y="24" width="52" height="28" rx="7" fill="#bfeadf" stroke="#3b9d84" stroke-width="2.4"/><rect x="3" y="16" width="58" height="12" rx="5" fill="#4cc0a2"/><path d="M14 40 h36" stroke="#8fd6c5" stroke-width="3"/>`,
    ruler: `<g transform="rotate(-28 32 32)"><rect x="2" y="24" width="60" height="16" rx="2" fill="#ffe28a" stroke="#b38512" stroke-width="2"/><path d="M8 24 v8 M14 24 v5 M20 24 v8 M26 24 v5 M32 24 v8 M38 24 v5 M44 24 v8 M50 24 v5 M56 24 v8" stroke="${INK}" stroke-width="1.8"/></g>`,
    foil: `<path d="M8 16 l12 -4 10 5 14 -6 12 6 v32 l-10 5 -14 -4 -12 5 -12 -5z" fill="#cfd8dd" stroke="#8b999f" stroke-width="2"/><path d="M20 12 l4 16 -12 14 M44 11 l-8 20 14 16 M24 28 l12 3 -6 18" stroke="#fff" stroke-width="3" fill="none"/>`,
    spoon: `<g transform="rotate(40 32 32)"><ellipse cx="32" cy="15" rx="10" ry="13" fill="#cdd6db" stroke="#77868d" stroke-width="2"/><rect x="29.5" y="26" width="5" height="34" rx="2.5" fill="#aab6bc" stroke="#77868d" stroke-width="1.6"/><path d="M27 12 q2 -6 6 -6" stroke="#fff" stroke-width="3" fill="none"/></g>`,
    pot: `<rect x="12" y="24" width="40" height="28" rx="6" fill="#b9c5cb" stroke="#6b7a81" stroke-width="2.2"/><rect x="9" y="18" width="46" height="8" rx="3" fill="#8d9ba2"/><circle cx="32" cy="14" r="4" fill="${INK}"/><path d="M12 32 H4 M52 32 H60" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M19 30 v16" stroke="#e6edf0" stroke-width="4" stroke-linecap="round"/>`,
    key: `<circle cx="19" cy="24" r="12" fill="none" stroke="#d6a419" stroke-width="7"/><path d="M28 32 L54 56 M46 48 l6 -6 M39 42 l5 -5" stroke="#d6a419" stroke-width="7"/>`,
    glass: `<path d="M14 8 H50 L45 58 H19z" fill="#dff3fb" fill-opacity=".9" stroke="#6caac4" stroke-width="2.6"/><path d="M16.5 28 H47.5 L45 56 H19z" fill="#7fd0f0"/><path d="M22 14 l2 36" stroke="#fff" stroke-width="3.4"/>`,
    window: `<rect x="8" y="8" width="48" height="48" fill="#c8ecfa" stroke="#8a5a34" stroke-width="6"/><path d="M32 8 V56 M8 32 H56" stroke="#8a5a34" stroke-width="4"/><path d="M14 26 L26 14 M38 50 L50 38" stroke="#fff" stroke-width="3"/>`,
    glove: `<path d="M18 58 V34 L8 24 q-2 -6 4 -6 l9 8 V10 q4 -5 7 0 V8 q4 -5 8 0 v2 q4 -4 7 1 v4 q4 -3 6 2 V38 q0 8 -6 12 v8z" fill="#ff7f50" stroke="#b8431c" stroke-width="2.2"/><path d="M18 50 h25" stroke="#b8431c" stroke-width="3"/>`,
    boots: `<path d="M8 8 h16 v30 q10 2 10 12 v6 H8z" fill="#2fa36b"/><path d="M34 8 h16 v30 q10 2 10 12 v6 H34z" fill="#1f8a57"/><path d="M8 14 h16 M34 14 h16" stroke="#fff" stroke-width="3"/>`,
    canvas: `<path d="M8 28 L22 18 L34 32 Q54 34 58 46 V50 H8z" fill="#5c86d6"/><rect x="6" y="48" width="54" height="8" rx="4" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M24 22 l8 -4 M28 27 l8 -4 M33 31 l7 -4" stroke="#fff" stroke-width="3"/>`,
    tyre: `<circle cx="32" cy="32" r="27" fill="#2f3337"/><circle cx="32" cy="32" r="14" fill="#c4ced3"/><circle cx="32" cy="32" r="4" fill="${INK}"/><path d="M32 5 v7 M32 52 v7 M5 32 h7 M52 32 h7 M13 13 l5 5 M46 46 l5 5 M51 13 l-5 5 M18 46 l-5 5" stroke="#6b7278" stroke-width="4"/>`,
    band: `<ellipse cx="32" cy="32" rx="25" ry="17" fill="none" stroke="#e8492f" stroke-width="6"/><path d="M12 26 q18 -16 40 0" stroke="#ff9a85" stroke-width="2.6" fill="none"/>`,
    chair: `<path d="M16 6 V58 M46 34 V58 M16 36 H48 M16 10 H40 V34 M16 20 H40" stroke="#a5642f" stroke-width="6" fill="none"/>`,
    wood: `<rect x="5" y="18" width="54" height="28" rx="4" fill="#d79a5a" stroke="#8a5527" stroke-width="2.4"/><path d="M9 26 q14 -5 24 1 t24 -1 M9 38 q16 -6 26 0 t22 -2" stroke="#a86a32" stroke-width="2.4" fill="none"/><ellipse cx="40" cy="32" rx="5" ry="3" fill="#a86a32"/>`,
    plate: `<ellipse cx="32" cy="34" rx="28" ry="19" fill="#fff" stroke="#8fa6b0" stroke-width="2.4"/><ellipse cx="32" cy="33" rx="17" ry="10" fill="#eef5f8" stroke="#3d74c9" stroke-width="2.6"/>`,
    sponge: `<rect x="6" y="18" width="52" height="30" rx="7" fill="#ffd84a" stroke="#cf9d00" stroke-width="2.2"/><g fill="#d9a400"><circle cx="16" cy="27" r="3"/><circle cx="28" cy="37" r="4"/><circle cx="41" cy="26" r="3.4"/><circle cx="50" cy="38" r="2.6"/><circle cx="18" cy="41" r="2.4"/><circle cx="33" cy="25" r="2"/></g>`,
    foam: `<rect x="6" y="26" width="52" height="26" rx="5" fill="#fff" stroke="#a9b7bd" stroke-width="2.4"/><path d="M6 28 L14 12 H50 L58 28z" fill="#eef3f5" stroke="#a9b7bd" stroke-width="2.4"/><g fill="#d5dfe3"><circle cx="16" cy="36" r="2"/><circle cx="26" cy="44" r="2"/><circle cx="38" cy="37" r="2"/><circle cx="48" cy="45" r="2"/></g>`,
    banana: `<rect x="10" y="20" width="44" height="26" rx="6" fill="#a9cf72"/><ellipse cx="54" cy="33" rx="6" ry="13" fill="#eef5d2" stroke="#7da447" stroke-width="2"/><ellipse cx="54" cy="33" rx="2.6" ry="6" fill="none" stroke="#7da447" stroke-width="2"/><path d="M14 27 h34 M14 38 h34" stroke="#86b04e" stroke-width="2.4"/>`,
    glue: `<path d="M26 4 h12 l3 14 h-18z" fill="#e8492f"/><path d="M16 22 q0 -4 5 -4 h22 q5 0 5 4 V58 H16z" fill="#fff" stroke="#9fb0b6" stroke-width="2.4"/><rect x="16" y="32" width="32" height="14" fill="#2f9fe0"/>`,
    flour: `<path d="M14 14 H50 L54 58 H10z" fill="#f7ecd4" stroke="#b99a62" stroke-width="2.4"/><path d="M14 14 q18 -12 36 0" fill="#fff" stroke="#b99a62" stroke-width="2.4"/><path d="M32 50 V28 M32 36 l-7 -6 M32 36 l7 -6 M32 43 l-7 -6 M32 43 l7 -6" stroke="#d29a28" stroke-width="3" stroke-linecap="round"/>`,
    plaster: `<path d="M12 20 H52 L56 58 H8z" fill="#dfe6e9" stroke="#84949b" stroke-width="2.4"/><path d="M14 20 q8 -14 18 -8 q12 -6 18 8z" fill="#fff" stroke="#84949b" stroke-width="2.4"/><path d="M18 34 h28 M18 43 h20" stroke="#84949b" stroke-width="3"/>`,
    water: `<path d="M32 6 Q52 32 52 42 a20 18 0 0 1 -40 0 Q12 32 32 6z" fill="#3fa9e8"/><path d="M22 42 q1 9 9 11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    sand: `<path d="M4 54 Q32 2 60 54z" fill="#eccb7d"/><g fill="#b88a34"><circle cx="24" cy="42" r="1.8"/><circle cx="34" cy="32" r="1.8"/><circle cx="42" cy="46" r="1.8"/><circle cx="16" cy="50" r="1.8"/><circle cx="32" cy="48" r="1.8"/></g>`,
    clay: `<path d="M8 50 Q6 26 24 24 Q34 12 46 24 Q62 32 56 50 Q32 60 8 50z" fill="#b56a48"/><path d="M18 34 q8 -7 16 0 M34 42 q8 -7 16 0" stroke="#8d4b2f" stroke-width="3" fill="none"/>`,
    dough: `<path d="M8 46 Q4 24 26 22 Q46 12 56 34 Q62 54 34 54 Q12 56 8 46z" fill="#f8e3bd" stroke="#c79f5e" stroke-width="2.4"/><path d="M22 34 q9 -6 18 0" stroke="#d8b579" stroke-width="3" fill="none"/>`,
    statue: `<path d="M20 58 V46 Q8 40 14 26 Q10 12 20 16 Q32 8 44 16 Q54 12 50 26 Q56 40 44 46 V58z" fill="#f4f7f8" stroke="#84949b" stroke-width="2.4"/><circle cx="25" cy="29" r="2.6" fill="${INK}"/><circle cx="39" cy="29" r="2.6" fill="${INK}"/><path d="M27 37 q5 5 10 0" stroke="${INK}" stroke-width="2.4" fill="none"/>`,
    mache: `<path d="M8 28 Q8 10 32 10 Q56 10 56 28 Q54 56 32 58 Q10 56 8 28z" fill="#ffb03b" stroke="#a8620c" stroke-width="2.4"/><path d="M12 14 L10 4 L24 11 M52 14 L54 4 L40 11" fill="#ffb03b" stroke="#a8620c" stroke-width="2.4"/><circle cx="22" cy="30" r="5" fill="#fff"/><circle cx="42" cy="30" r="5" fill="#fff"/><circle cx="22" cy="30" r="2.4"/><circle cx="42" cy="30" r="2.4"/><path d="M24 44 q8 6 16 0" stroke="${INK}" stroke-width="3" fill="none"/><path d="M32 12 v10 M24 13 v6 M40 13 v6" stroke="#a8620c" stroke-width="3"/>`,
    clayrat: `<path d="M8 44 Q10 22 34 22 Q56 24 58 44 Q34 56 8 44z" fill="#b56a48"/><circle cx="20" cy="22" r="8" fill="#9a5638"/><circle cx="14" cy="38" r="2.4" fill="${INK}"/><path d="M58 42 q8 -10 -2 -18" stroke="#9a5638" stroke-width="4" fill="none"/>`,
    can: `<rect x="16" y="8" width="32" height="50" rx="5" fill="#e8492f"/><rect x="16" y="8" width="32" height="8" rx="3" fill="#cfd8dd"/><rect x="16" y="50" width="32" height="8" rx="3" fill="#cfd8dd"/><path d="M16 38 Q32 22 48 34" stroke="#fff" stroke-width="5" fill="none"/>`,
    battery: `<rect x="18" y="12" width="28" height="46" rx="4" fill="#2f3337"/><rect x="26" y="5" width="12" height="8" fill="#aab6bc"/><rect x="18" y="12" width="28" height="15" fill="#e0a526"/><path d="M32 32 v12 M26 38 h12" stroke="#fff" stroke-width="3.4"/>`,
    peel: `<path d="M30 6 q4 -2 5 3 Q36 26 56 40 q2 10 -10 8 Q34 42 32 34 Q28 46 14 54 q-10 0 -6 -9 Q26 30 30 6z" fill="#ffd23b" stroke="#a8800c" stroke-width="2.4"/>`,
    bone: `<path d="M8 32 L24 20 V44z" fill="#cfd8dd"/><path d="M22 32 H50 M30 24 V40 M37 25 V39 M44 27 V37" stroke="#cfd8dd" stroke-width="4.4" stroke-linecap="round"/><path d="M48 32 L60 20 V44z" fill="#cfd8dd"/><circle cx="17" cy="30" r="2.4" fill="${INK}"/>`,
    spray: `<rect x="18" y="22" width="26" height="36" rx="4" fill="#7b57c4"/><rect x="24" y="12" width="14" height="10" fill="#aab6bc"/><rect x="27" y="6" width="8" height="7" fill="#e8492f"/><path d="M40 9 h14 M42 14 l12 5" stroke="#7fb9d6" stroke-width="2.6"/><path d="M31 32 l8 14 h-16z" fill="#ffd23b"/>`,
    bulb: `<path d="M32 6 a19 19 0 0 1 11 34 q-3 3 -3 8 H24 q0 -5 -3 -8 A19 19 0 0 1 32 6z" fill="#ffe98a" stroke="#b98f00" stroke-width="2.4"/><rect x="24" y="48" width="16" height="10" rx="3" fill="#8d9ba2"/>`,
    wrapper: `<path d="M12 12 l5 4 5 -4 5 4 5 -4 5 4 5 -4 5 4 5 -4 V54 l-5 -4 -5 4 -5 -4 -5 4 -5 -4 -5 4 -5 -4 -5 4z" fill="#ff6b4a"/><circle cx="32" cy="32" r="11" fill="#ffd23b"/>`,
    rice: `<path d="M6 32 H58 Q56 56 32 56 Q8 56 6 32z" fill="#4fa7e6"/><path d="M10 32 Q14 14 32 14 Q50 14 54 32z" fill="#fff" stroke="#b9c7cc" stroke-width="2"/>`,
    magnifier: `<path d="M40 40 L58 58" stroke="#8a4b2a" stroke-width="9" stroke-linecap="round"/><circle cx="26" cy="26" r="20" fill="#dff6ff" stroke="${INK}" stroke-width="6"/><path d="M14 24 q2 -9 11 -11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    sun: `<g stroke="#ff9d1f" stroke-width="5" stroke-linecap="round"><path d="M32 4 v7 M32 53 v7 M4 32 h7 M53 32 h7 M12 12 l5 5 M47 47 l5 5 M52 12 l-5 5 M17 47 l-5 5"/></g><circle cx="32" cy="32" r="16" fill="#ffd23b"/>`,
    torch: `<path d="M4 26 h30 v12 H4z" fill="#3d74c9"/><path d="M34 22 l10 -6 v32 l-10 -6z" fill="#2f3337"/><path d="M46 18 L62 8 V56 L46 46z" fill="#fff27a"/>`,
    candle: `<rect x="24" y="26" width="16" height="32" rx="2" fill="#fff" stroke="#b9c7cc" stroke-width="2"/><path d="M32 4 q10 12 0 20 q-10 -8 0 -20z" fill="#ff9d1f"/><path d="M32 12 q4 6 0 11 q-4 -5 0 -11z" fill="#fff27a"/>`,
    mirror: `<ellipse cx="32" cy="26" rx="19" ry="22" fill="#d6f1ff" stroke="#c98b4a" stroke-width="5"/><path d="M20 30 L36 12 M28 36 L42 20" stroke="#fff" stroke-width="3.4"/><path d="M32 49 V60" stroke="#c98b4a" stroke-width="7"/>`,
    moon: `<path d="M42 8 A26 26 0 1 0 56 44 A22 22 0 0 1 42 8z" fill="#ffe98a" stroke="#cfa63a" stroke-width="2"/>`,
    stone: `<path d="M6 46 Q8 22 28 18 Q50 14 58 42 Q58 54 30 54 Q8 56 6 46z" fill="#98a4a9"/><path d="M20 28 q10 -6 18 -2" stroke="#d2dadd" stroke-width="4" fill="none"/>`,
    robot: `<rect x="14" y="16" width="36" height="26" rx="5" fill="#8fc7ea" stroke="${INK}" stroke-width="2.4"/><circle cx="25" cy="28" r="4" fill="#fff"/><circle cx="39" cy="28" r="4" fill="#fff"/><path d="M26 36 h12 M32 16 V6" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="6" r="3.4" fill="#e8492f"/><rect x="20" y="44" width="24" height="14" fill="#5b93b8"/>`,
    tree: `<rect x="28" y="36" width="9" height="24" fill="#8a5527"/><circle cx="32" cy="24" r="19" fill="#4c9f38"/><circle cx="24" cy="19" r="8" fill="#6fbd52"/>`,
    mushroom: `<path d="M26 32 h13 l3 26 h-19z" fill="#f7ead2"/><path d="M6 34 Q8 8 32 8 Q56 8 58 34z" fill="#e8492f"/><circle cx="22" cy="22" r="5" fill="#fff"/><circle cx="40" cy="18" r="5" fill="#fff"/><circle cx="46" cy="28" r="3" fill="#fff"/>`,
  };
  const EMOJI = { bird: "🐦", hen: "🐔", duck: "🦆", fish: "🐟", elephant: "🐘", snake: "🐍", butterfly: "🦋", cat: "🐈", dog: "🐕", ant: "🐜", rabbit: "🐇", frog: "🐸", buffalo: "🐃", tiger: "🐅", turtle: "🐢", monkey: "🐒", lizard: "🦎", bee: "🐝", apple: "🍎", orange: "🍊", bananas: "🍌", melon: "🍉", chilli: "🌶️", tomato: "🍅", carrot: "🥕", cucumber: "🥒", grape: "🍇", strawberry: "🍓", broccoli: "🥦", corn: "🌽", flower: "🌺", boy: "👦", girl: "👧" };

  /** A small object by name: a drawing, or an emoji for animals, fruit and vegetables. */
  A.pic = (key) => (P[key] ? `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true">${P[key]}</svg>` : EMOJI[key] ? `<span class="pic emoji" aria-hidden="true">${EMOJI[key]}</span>` : "");
  A.hasPic = (key) => !!(P[key] || EMOJI[key]);
  /** Several objects in a row. */
  A.row = (...keys) => `<div class="picrow">${keys.map(A.pic).join("")}</div>`;
  /** A sum of materials: sum("paper","glue","mache") shows paper + glue → mask; the last arrow only for things that are results. */
  const RESULTS = ["dough", "statue", "mache", "clayrat", "tree"];
  A.sum = (...keys) => `<div class="picrow">${keys.map((k, i) => `${i ? `<b class="op">${RESULTS.includes(k) ? "→" : "+"}</b>` : ""}${A.pic(k)}`).join("")}</div>`;
  /** An ant seen from above, with feelers and hairs. */
  A.bug = () => `<svg class="pic" viewBox="0 0 80 64" aria-hidden="true"><g stroke="#5b2a16" stroke-width="3" fill="none" stroke-linecap="round"><path d="M34 26 L24 8 M40 26 L42 6 M46 26 L60 10 M34 38 L24 56 M40 38 L42 58 M46 38 L60 54 M66 28 q8 -4 9 -14 M66 36 q8 4 9 14"/></g><ellipse cx="17" cy="32" rx="15" ry="11" fill="#8c3f20"/><ellipse cx="40" cy="32" rx="10" ry="7" fill="#a04a2c"/><circle cx="61" cy="32" r="9" fill="#8c3f20"/><circle cx="64" cy="28" r="2" fill="#fff"/><circle cx="64" cy="36" r="2" fill="#fff"/><path d="M8 26 q8 -5 16 -1" stroke="#c9774f" stroke-width="2.4" fill="none"/></svg>`;
  /** A bicycle with its materials named. */
  A.bike = () => { const x = (th, en) => SP.L({ th, en }); return `<svg class="dia" style="--w:320px" viewBox="0 0 320 200" role="img"><g fill="none" stroke="#2f3337" stroke-width="9"><circle cx="90" cy="130" r="42"/><circle cx="230" cy="130" r="42"/></g><g stroke="#9fb0b6" stroke-width="2">${[0, 30, 60, 90, 120, 150].map((a) => [90, 230].map((c) => `<path d="M${c} 88 V172" transform="rotate(${a} ${c} 130)"/>`).join("")).join("")}</g><path d="M90 130 L130 74 H206 L230 130 M130 74 L158 130 H90 M158 130 L206 74 L200 50" fill="none" stroke="#e8492f" stroke-width="8" stroke-linejoin="round"/><path d="M130 74 L124 56 M108 54 h34" stroke="#17323b" stroke-width="9" stroke-linecap="round"/><path d="M200 50 q18 -10 24 4" fill="none" stroke="#17323b" stroke-width="9" stroke-linecap="round"/><g font-size="17" font-weight="700" fill="#17323b" text-anchor="middle"><text x="60" y="194">${x("ยาง", "rubber")}</text><text x="168" y="30">${x("โลหะ", "metal")}</text></g></svg>`; };
  /** Objects with their names underneath: named(["towel","ผ้าขนหนู|Towel"], …) */
  A.named = (list) => `<div class="picrow named">${list.map(([k, n]) => `<figure>${A.pic(k)}<figcaption>${SP.esc(SP.L(SP.t(n)))}</figcaption></figure>`).join("")}</div>`;
  /** Two labelled groups of objects, for classifying questions. */
  A.groups = (list) => `<div class="groups">${list.map(([title, items]) => `<div><b>${SP.esc(SP.L(SP.t(title)))}</b><div class="picrow named">${items.map(([k, n]) => `<figure>${A.pic(k)}<figcaption>${SP.esc(SP.L(SP.t(n)))}</figcaption></figure>`).join("")}</div></div>`).join("")}</div>`;

  /* ---------- Diagrams ---------- */

  const svg = (w, h, inner, cls = "") => `<svg class="dia ${cls}" style="--w:${w}px" viewBox="0 0 ${w} ${h}" role="img">${inner}</svg>`;

  /** One beaker with coloured water; level 0-10, start = dotted line for the level before. */
  A.beakerG = (level, start, colour = "#ff5e86") => {
    const y = (v) => 104 - v * 8.4;
    return `<path d="M10 ${y(level)} H70 V98 q0 8 -8 8 H18 q-8 0 -8 -8z" fill="${colour}" opacity=".85"/><ellipse cx="40" cy="${y(level)}" rx="30" ry="5" fill="#ff9db5"/>
      <path d="M8 8 V98 q0 10 10 10 H62 q10 0 10 -10 V8" fill="none" stroke="#5a7f8c" stroke-width="3.4"/><ellipse cx="40" cy="8" rx="32" ry="5" fill="none" stroke="#5a7f8c" stroke-width="3"/>
      ${[2, 4, 6, 8].map((v) => `<path d="M8 ${y(v)} h11" stroke="${INK}" stroke-width="2"/>`).join("")}
      ${start ? `<path d="M10 ${y(start)} H70" stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 4"/>` : ""}`;
  };
  /** Beakers side by side: beakers([{name:"A", level:3}], startLevel) */
  A.beakers = (list, start) => svg(list.length * 104, 142, list.map((b, i) => `<g transform="translate(${i * 104 + 12} 4)">${A.beakerG(b.level, start)}<text x="40" y="132" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}">${SP.esc(SP.L(SP.t(b.name)))}</text></g>`).join(""), "beakers");

  /** Table with bold first column: table(["หัว|Head", …], [["…","…"], …]) */
  A.table = (head, rows) => `<div class="scroll"><table class="data"><tr>${head.map((h) => `<th>${SP.esc(SP.L(SP.t(h)))}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${SP.esc(SP.L(SP.t(c)))}</td>`).join("")}</tr>`).join("")}</table></div>`;

  /** Plant growth stages 0-5: seed, sprout, small plant, flower, fruit, seeds. */
  const leaf = (x, y, s, r) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0 Q12 -14 28 0 Q12 14 0 0z" fill="#5fb548" stroke="#38822a" stroke-width="1.6"/>`;
  const STAGE = [
    `<ellipse cx="40" cy="86" rx="9" ry="6" fill="#8a5527"/>`,
    `<path d="M40 86 q-6 9 -2 20" stroke="#efe0bd" stroke-width="3" fill="none"/><path d="M40 86 V66" stroke="#4c9f38" stroke-width="4"/>${leaf(40, 67, 0.55, -20)}${leaf(40, 67, 0.55, 200)}`,
    `<path d="M40 104 V34" stroke="#4c9f38" stroke-width="5"/>${leaf(40, 66, 1, -20)}${leaf(40, 66, 1, 200)}${leaf(40, 46, 0.8, -25)}${leaf(40, 46, 0.8, 205)}`,
    `<path d="M40 104 V26" stroke="#4c9f38" stroke-width="5"/>${leaf(40, 72, 1, -20)}${leaf(40, 58, 1, 200)}<g fill="#ffd23b">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="40" cy="8" rx="6.4" ry="10" transform="rotate(${a} 40 20)"/>`).join("")}</g><circle cx="40" cy="20" r="7" fill="#c9603a"/>`,
    `<path d="M40 104 V26" stroke="#4c9f38" stroke-width="5"/>${leaf(40, 66, 1, 200)}${leaf(40, 44, 0.9, -25)}<circle cx="56" cy="62" r="10" fill="#e8492f"/><circle cx="26" cy="42" r="10" fill="#e8492f"/><circle cx="46" cy="24" r="9" fill="#e8492f"/>`,
    `<path d="M14 66 a26 26 0 0 1 52 0 a26 26 0 0 1 -52 0z" fill="#e8492f"/><path d="M20 66 a20 20 0 0 1 40 0 a20 20 0 0 1 -40 0z" fill="#ffb3a1"/><g fill="#f3e2bd" stroke="#b08a4a"><ellipse cx="32" cy="60" rx="3" ry="5"/><ellipse cx="47" cy="60" rx="3" ry="5"/><ellipse cx="40" cy="74" rx="3" ry="5"/></g>`,
  ];
  A.plantG = (stage) => (stage < 5 ? `<rect x="2" y="78" width="76" height="34" rx="6" fill="#a5714a"/><path d="M2 84 q19 -8 38 0 t38 0" fill="none" stroke="#7e5031" stroke-width="3"/>` : "") + STAGE[stage];
  A.plant = (stage) => `<svg class="pic plantpic" viewBox="0 0 80 114" aria-hidden="true">${A.plantG(stage)}</svg>`;

  /** Plant experiment: pots with or without water and light. */
  A.pots = (list) => svg(list.length * 130, 172, list.map((p, i) => `<g transform="translate(${i * 130 + 5} 0)"><rect x="0" y="4" width="120" height="136" rx="12" fill="${p.light ? "#fff3b8" : "#3c4a5c"}"/>${p.light ? `<g transform="translate(78 10) scale(.55)">${P.sun}</g>` : `<g transform="translate(80 10) scale(.5)">${P.moon}</g>`}${p.water ? `<g transform="translate(8 14) scale(.5)">${P.water}</g>` : `<g transform="translate(8 14) scale(.5)" opacity=".45">${P.water}</g><path d="M10 48 L38 14" stroke="#e8492f" stroke-width="5"/>`}
      <g transform="translate(22 28) scale(.95)">${p.ok ? A.plantG(2) : `<rect x="2" y="78" width="76" height="34" rx="6" fill="#a5714a"/><path d="M40 84 V62 q0 -14 16 -8" stroke="#a9a04a" stroke-width="4" fill="none"/><path d="M54 52 q14 4 10 18 q-12 -4 -10 -18z" fill="#c9b34f"/>`}</g><text x="60" y="164" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}">${SP.esc(SP.L(SP.t(p.name)))}</text></g>`).join(""), "pots");

  /** Light: a source, an object and an eye. path = which arrows are drawn. */
  const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), k = 11; return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round" class="ray"/><path d="M${x2} ${y2} L${x2 - k * Math.cos(a - 0.5)} ${y2 - k * Math.sin(a - 0.5)} M${x2} ${y2} L${x2 - k * Math.cos(a + 0.5)} ${y2 - k * Math.sin(a + 0.5)}" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round"/>`; };
  const EYE = `<path d="M0 0 Q26 -26 52 0 Q26 26 0 0z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="26" cy="0" r="11" fill="#5b93b8"/><circle cx="26" cy="0" r="5" fill="${INK}"/>`;
  A.rays = (path = "right") => svg(300, 150, `<rect width="300" height="150" rx="14" fill="#e6f6ff"/><g transform="translate(10 6)">${P.sun}</g><g transform="translate(120 74) scale(1)">${P.can}</g><g transform="translate(236 62)">${EYE}</g>
      ${{ right: arrow(72, 54, 120, 92) + arrow(182, 96, 230, 72), source: arrow(78, 36, 232, 54), back: arrow(230, 72, 182, 96), stop: arrow(72, 54, 120, 92) }[path]}`, "rays");
  A.lightLines = () => svg(260, 200, `<rect width="260" height="200" rx="14" fill="#2f4a63"/><g transform="translate(98 68)">${P.bulb}</g>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return arrow(130 + 42 * c, 98 + 42 * s, 130 + 82 * c, 98 + 82 * s); }).join("")}`, "rays");

  /** Three soils. */
  A.soil = (kind) => {
    const S = { loam: ["#5a3b26", 40, 2.6], clay: ["#a65a3a", 12, 1.2], sand: ["#e3bf72", 70, 2.2] }[kind];
    return `<svg class="pic soilpic" viewBox="0 0 90 70" aria-hidden="true"><path d="M4 62 Q12 22 45 16 Q80 22 86 62z" fill="${S[0]}"/>${Array.from({ length: S[1] }, (_, i) => { const x = 14 + ((i * 37) % 62), y = 34 + ((i * 23) % 26); return `<circle cx="${x}" cy="${y}" r="${S[2]}" fill="${i % 2 ? "rgba(0,0,0,.22)" : "rgba(255,255,255,.35)"}"/>`; }).join("")}${kind === "loam" ? `<path d="M30 34 q6 -7 13 -1 M52 44 q8 -4 11 3" stroke="#8fbf57" stroke-width="3" fill="none"/>` : ""}</svg>`;
  };

  /** Footprints for the detective. */
  const pad = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="6" rx="9" ry="7"/><circle cx="-10" cy="-5" r="4"/><circle cx="-3.5" cy="-10" r="4"/><circle cx="3.5" cy="-10" r="4"/><circle cx="10" cy="-5" r="4"/></g>`;
  const FEET = {
    paw: pad(40, 40, 60) + pad(90, 24, 60) + pad(140, 42, 60) + pad(190, 24, 60),
    bird: [[40, 40], [90, 24], [140, 42], [190, 24]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M-13 0 H12 M-2 0 L10 -12 M-2 0 L10 12" stroke="#4a3527" stroke-width="5" stroke-linecap="round" fill="none"/>`).join(""),
    drag: `<path d="M14 34 q22 -16 44 0 t44 0 t44 0 t44 0 t30 0" stroke="#4a3527" stroke-width="6" fill="none"/>` + [[36, 12], [80, 56], [124, 12], [168, 56]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 0 l9 -5 M0 0 l10 0 M0 0 l9 5" stroke="#4a3527" stroke-width="4" stroke-linecap="round"/>`).join(""),
    shoe: [[40, 42], [90, 24], [140, 42], [190, 24]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M-18 -7 q-5 7 0 14 h9 v-14z M-5 -8 q26 -4 26 8 t-26 8z"/>`).join(""),
    hand: [[40, 42], [100, 22], [160, 42]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="10" ry="8"/><path d="M8 -4 l14 -5 M9 0 l16 0 M8 4 l14 5 M-2 -6 l8 -10" stroke="#4a3527" stroke-width="4.6" stroke-linecap="round"/></g>`).join(""),
  };
  A.feet = (kind) => svg(224, 68, `<rect width="224" height="68" rx="12" fill="#efd9ae"/><g fill="#4a3527">${FEET[kind]}</g>`, "feet");

  /** Fingerprints: loop, whorl, arch. */
  A.finger = (kind) => {
    const c = "#8a4b2a", L = { whorl: [4, 10, 16, 22, 28].map((r) => `<ellipse cx="40" cy="48" rx="${r}" ry="${r * 1.35}"/>`), loop: [4, 10, 16, 22, 28].map((r) => `<path d="M${40 - r} 88 V${50} a${r} ${r * 1.2} 0 0 1 ${2 * r} 0 q0 ${10} ${4} 18"/>`), arch: [0, 9, 18, 27, 36, 45].map((d) => `<path d="M10 ${50 + d} Q30 ${48 + d} 40 ${20 + d} Q50 ${48 + d} 70 ${50 + d}"/>`) }[kind];
    return `<svg class="pic fingerpic" viewBox="0 0 80 100" aria-hidden="true"><defs><clipPath id="fp"><ellipse cx="40" cy="50" rx="33" ry="45"/></clipPath></defs><ellipse cx="40" cy="50" rx="35" ry="47" fill="#ffe3cc"/><g clip-path="url(#fp)" fill="none" stroke="${c}" stroke-width="3">${L.join("")}</g></svg>`;
  };

  /** A waste bin in the Thai colours. */
  A.BIN = { green: "#3f9f45", yellow: "#f5c400", blue: "#2f80d0", red: "#d8392b" };
  A.bin = (k) => `<svg class="pic binpic" viewBox="0 0 70 86" aria-hidden="true"><path d="M8 24 H62 L56 82 H14z" fill="${A.BIN[k]}"/><path d="M44 24 H62 L56 82 H42z" fill="#000" opacity=".14"/><path d="M4 24 Q6 8 35 8 Q64 8 66 24z" fill="${A.BIN[k]}" stroke="#fff" stroke-width="2"/><rect x="24" y="14" width="22" height="5" rx="2.5" fill="#17323b"/><circle cx="35" cy="52" r="13" fill="#fff"/><g transform="translate(24 41) scale(.34)">${{ green: P.peel, yellow: P.bottle, blue: P.wrapper, red: P.battery }[k]}</g></svg>`;

  /* ---------- The big picture on the home page: a garden lab in the rainy season ---------- */

  A.garden = () => {
    const drops = Array.from({ length: 34 }, (_, i) => `<path class="drop" style="animation-delay:${-((i * 37) % 20) / 10}s" d="M${(i * 83) % 1200} ${(i * 47) % 250} l-5 17" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>`).join("");
    const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M20 60 a26 26 0 0 1 6 -51 a38 38 0 0 1 70 -4 a30 30 0 0 1 36 28 a16 16 0 0 1 -6 27z" fill="#fff"/>`;
    return `<svg class="garden" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="gs" x2="0" y2="1"><stop offset="0" stop-color="#4aa7dc"/><stop offset="1" stop-color="#bfe9f7"/></linearGradient></defs>
      <rect width="1200" height="420" fill="url(#gs)"/><path d="M0 270 Q180 150 380 250 Q560 130 780 240 Q980 140 1200 250 V420 H0z" fill="#8fcbb4"/>
      ${cloud(110, 34, 1.15)}${cloud(500, 18, 1)}${cloud(890, 44, 1.3)}${drops}
      <path d="M0 316 Q300 268 620 306 Q920 336 1200 288 V420 H0z" fill="#5fb548"/><path d="M0 356 Q360 320 700 354 Q980 374 1200 340 V420 H0z" fill="#469a35"/>
      <g transform="translate(850 118)"><path d="M26 190 V96 M96 190 V96 M190 190 V96 M262 190 V96" stroke="#8a5527" stroke-width="13"/><rect x="8" y="84" width="272" height="66" fill="#c98448"/><path d="M8 100 h272 M8 118 h272 M8 135 h272" stroke="#a5642f" stroke-width="3"/><path d="M-14 88 L56 14 H232 L302 88z" fill="#d6522f"/><path d="M144 14 H232 L302 88 H144z" fill="#b53f20"/><path d="M52 14 l-12 -18 M236 14 l12 -18" stroke="#8a5527" stroke-width="7" stroke-linecap="round"/><rect x="50" y="98" width="48" height="40" fill="#ffe98a" stroke="#8a5527" stroke-width="5"/><rect x="186" y="98" width="48" height="40" fill="#ffe98a" stroke="#8a5527" stroke-width="5"/></g>
      <g transform="translate(560 206)"><rect x="-10" y="104" width="250" height="14" rx="5" fill="#a5642f"/><path d="M12 118 V176 M218 118 V176" stroke="#8a5527" stroke-width="12"/><g transform="translate(0 -4)">${A.beakerG(6, 0, "#ff5e86")}</g><g transform="translate(92 10) scale(.9)">${A.beakerG(4, 0, "#ffd23b")}</g><g transform="translate(176 30) scale(1.15)">${P.magnifier}</g></g>
      <ellipse cx="420" cy="392" rx="170" ry="22" fill="#7fd0f0"/><path d="M300 390 q24 -9 48 0 M430 396 q24 -9 48 0" stroke="#fff" stroke-width="3" fill="none"/><g transform="translate(470 330) scale(.62)">${A.plantG(3).replace(/<rect[^>]*>|<path d="M2 84[^>]*>/g, "")}</g>
    </svg>`;
  };
})();
