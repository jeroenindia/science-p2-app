/*
 * core.js — shared helpers for the whole app.
 *
 * Everything hangs on one global object, SP ("Science P2"):
 *   SP.t("ไทย|English")   a bilingual text { th, en }
 *   SP.L(text)            that text in the language chosen now
 *   SP.rnd                random helpers; seeded, so a test paper can repeat
 *   SP.state              saved progress (localStorage)
 */
"use strict";

globalThis.SP = globalThis.SP || {};

(function () {
  /* ---------- Bilingual text ---------- */

  /** "ไทย|English" -> { th, en }. A third part "|#key" names a picture from art.js. */
  SP.t = (s) => {
    if (typeof s !== "string") return s;
    const [th, en, pic] = s.split("|");
    return { th, en: en === undefined ? th : en, ...(pic ? { pic: pic.replace("#", "") } : {}) };
  };

  SP.L = (x) => (x == null ? "" : typeof x === "object" ? x[SP.state.lang] : String(x));
  SP.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Random numbers (seedable) ---------- */

  let next = Math.random;

  /** Small seeded generator (mulberry32). */
  function seeded(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const rnd = {
    /** Whole number from lo to hi, both included. */
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (list) => list[Math.floor(next() * list.length)],
    shuffle: (list) => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    },
    sample: (list, k) => rnd.shuffle(list).slice(0, k),
    /** Run fn with a fixed seed: the same seed gives the same questions. */
    withSeed: (seed, fn) => {
      const before = next;
      next = seeded(seed);
      try { return fn(); } finally { next = before; }
    },
  };
  SP.rnd = rnd;

  /* ---------- Books, chapters (stations) and games register themselves ---------- */

  SP.books = [];
  SP.stations = [];
  /** Add a textbook. See docs/ADDING_BOOK_2.md. */
  SP.addBook = (book) => {
    SP.books.push(book);
    book.stations.forEach((s) => SP.stations.push(Object.assign(s, { book: book.no, ready: book.ready })));
  };
  /** Turn the "ไทย|English" texts of stations into bilingual texts. */
  SP.prepare = (stations) => stations.map((s) => ({
    ...s, name: SP.t(s.name), goal: SP.t(s.goal),
    video: (s.video || []).map(([who, mood, say, art]) => ({ who, mood, say: SP.t(say), art })),
  }));
  SP.station = (id) => SP.stations.find((s) => s.id === id);

  /* ---------- Saved progress ---------- */

  const KEY = "science-p2.v1";
  const FRESH = {
    lang: "th", sound: true, autoRead: false, rate: 0.9,
    stars: 0,
    practice: {},   // stationId -> best stars (1-3)
    watched: {},    // stationId -> true
    games: {},      // gameId -> best score
    pages: {},      // workbook page key -> true when marked as done
    exams: [],      // finished tests, newest first
    running: null,  // a test that was not handed in yet
  };
  const fresh = () => JSON.parse(JSON.stringify(FRESH));
  SP.state = fresh();

  SP.load = () => { try { Object.assign(SP.state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* private mode: keep defaults */ } };
  SP.save = () => { try { localStorage.setItem(KEY, JSON.stringify(SP.state)); } catch (e) { /* storage blocked: progress lasts until the page closes */ } };
  SP.reset = () => { SP.state = { ...fresh(), lang: SP.state.lang }; SP.save(); };

  /** Add stars. Returns true when a new badge is won (one for every 8 stars). */
  SP.BADGE_COST = 8;
  SP.addStars = (n) => {
    const before = Math.floor(SP.state.stars / SP.BADGE_COST);
    SP.state.stars += n;
    SP.save();
    return Math.floor(SP.state.stars / SP.BADGE_COST) > before;
  };
})();
