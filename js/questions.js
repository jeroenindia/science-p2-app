/*
 * questions.js — the five kinds of question: making, marking.
 * The same questions serve practice, tests and the answer key.
 *
 *   choice  pick one (ก ข ค)                 answer state: a number
 *   tick    tick every right one              answer state: [numbers]
 *   sort    put things into groups            answer state: { item: group }
 *   order   put steps in the right order      answer state: [items in the order tapped]
 *   fill    words from a word bank into gaps  answer state: [word per gap]
 *
 * Every question must have `steps`: the explanation shown after an answer.
 */
"use strict";

(function () {
  const { t, rnd } = SP;
  const Q = {};
  SP.q = Q;
  const list = (a) => a.map(t);

  /* ---------- Making questions. extra: { art, exArt, key } ---------- */

  /** options: the RIGHT one first; they are shuffled here. */
  Q.choice = (ask, options, steps, extra = {}) => {
    const order = rnd.shuffle(options.map((_, i) => i));
    return { kind: "choice", ask: t(ask), options: order.map((i) => t(options[i])), answer: order.indexOf(0), steps: list(steps), ...extra };
  };

  Q.tick = (ask, right, wrong, steps, extra = {}) => {
    const all = rnd.shuffle([...right.map((x) => [t(x), 1]), ...wrong.map((x) => [t(x), 0])]);
    return { kind: "tick", ask: t(ask), options: all.map((x) => x[0]), answer: all.flatMap((x, i) => (x[1] ? [i] : [])), steps: list(steps), ...extra };
  };

  /** items: ["ไทย|English|#picture", group number] */
  Q.sort = (ask, groups, items, steps, extra = {}) => {
    const mixed = rnd.shuffle(items);
    return { kind: "sort", ask: t(ask), groups: list(groups), items: mixed.map((x) => t(x[0])), answer: mixed.map((x) => x[1]), steps: list(steps), ...extra };
  };

  /** items in the RIGHT order. */
  Q.order = (ask, items, steps, extra = {}) => {
    let mix = rnd.shuffle(items.map((_, i) => i));
    if (mix.every((v, i) => v === i)) mix = mix.reverse();
    return { kind: "order", ask: t(ask), items: mix.map((i) => t(items[i])), answer: items.map((_, i) => mix.indexOf(i)), steps: list(steps), ...extra };
  };

  /** text with {0} {1} …; words: the right word for each gap; decoys: extra words. */
  Q.fill = (ask, text, words, decoys, steps, extra = {}) => {
    const all = rnd.shuffle([...words.map((w, i) => [w, i]), ...decoys.map((w) => [w, -1])]);
    return { kind: "fill", ask: t(ask), text: t(text), options: all.map((x) => t(x[0])), answer: words.map((_, i) => all.findIndex((x) => x[1] === i)), steps: list(steps), ...extra };
  };

  /** Two questions with the same id count as the same question. */
  Q.id = (q) => q.ask.th + (q.options || q.items).map((o) => o.th).sort().join() + (q.key || "");

  /** One question from a station; written = one of the longer kinds. */
  Q.make = (station, written) => rnd.pick(written ? station.written : station.questions)();

  /* ---------- Answers and marks ---------- */

  Q.empty = (q) => ({ choice: null, tick: [], sort: {}, order: [], fill: q.kind === "fill" ? q.answer.map(() => null) : null }[q.kind]);

  /** Did the child put in anything? */
  Q.started = (q, a) => (a == null ? false : q.kind === "choice" ? true : q.kind === "sort" ? Object.keys(a).length > 0 : a.some((x) => x != null));

  /** Is every part filled in? */
  Q.complete = (q, a) => {
    if (a == null) return false;
    if (q.kind === "choice") return true;
    if (q.kind === "tick") return a.length > 0;
    if (q.kind === "sort") return Object.keys(a).length === q.items.length;
    if (q.kind === "order") return a.length === q.items.length;
    return a.every((x) => x != null);
  };

  /** Part that is right, 0 to 1. A wrong tick cancels a right one, so ticking everything does not pay. */
  Q.score = (q, a) => {
    if (a == null) return 0;
    if (q.kind === "choice") return a === q.answer ? 1 : 0;
    if (q.kind === "tick") {
      const hit = a.filter((i) => q.answer.includes(i)).length;
      return Math.max(0, (hit - (a.length - hit)) / q.answer.length);
    }
    return q.answer.filter((v, i) => a[i] === v).length / q.answer.length;
  };

  /** Marks in a test, in whole or half marks. */
  Q.marks = (q, a, points) => Math.round(Q.score(q, a) * points * 2) / 2;
})();
