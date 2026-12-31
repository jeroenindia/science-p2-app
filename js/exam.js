/*
 * exam.js — builds and marks the test papers.
 *
 * The structure follows real Pathom 2 science papers (see docs/TEST_DESIGN.md):
 * three-choice questions (ก ข ค) of 1 point, then 2 longer questions of 5
 * points, 30 points in all. The questions are new. The paper number is the
 * random seed, so paper 1 is always the same paper 1.
 */
"use strict";

(function () {
  const { t, rnd, q: Q } = SP;
  const E = {};
  SP.exam = E;

  /** choice: questions per station; written: one question from each group of stations. */
  E.PAPERS = {
    mid: {
      name: t("สอบกลางปี (ปลายภาคเรียนที่ 1)|Mid-year test (end of term 1)"), scope: t("เล่ม 1: นักวิทยาศาสตร์ และวัสดุ|Book 1: working like a scientist, and materials"),
      choice: { observe: 3, classify: 3, inquiry: 3, absorb: 4, mix: 2, choose: 3, reuse: 2 },
      written: [["observe", "classify", "inquiry"], ["absorb", "mix", "choose", "reuse"]],
    },
    end: {
      name: t("สอบปลายปี (ปลายภาคเรียนที่ 2)|End-of-year test (end of term 2)"), scope: t("เล่ม 2: แสง สิ่งมีชีวิต พืช และดิน|Book 2: light, living things, plants and soil"),
      choice: { light: 6, living: 4, plants: 5, soil: 5 },
      written: [["light", "living", "plants"], ["plants", "soil"]],
    },
    year: {
      name: t("สอบปลายปี (เนื้อหาทั้งปี)|End-of-year test (whole year)"), scope: t("เล่ม 1 และเล่ม 2|Books 1 and 2"),
      choice: { observe: 1, classify: 2, inquiry: 2, absorb: 2, mix: 1, choose: 2, reuse: 1, light: 3, living: 2, plants: 2, soil: 2 },
      written: [["classify", "inquiry", "absorb", "choose", "reuse"], ["light", "living", "plants", "soil"]],
    },
  };
  E.SIZES = { full: { choice: 20, written: 2, minutes: 60 }, short: { choice: 10, written: 1, minutes: 30 } };
  E.COUNT = 5; // papers per test

  /** Build a paper: { paper, seed, size } -> { questions, minutes, total } */
  E.build = ({ paper, seed, size }) => rnd.withSeed(seed * 7919 + [...(paper + size)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7), () => {
    const plan = E.PAPERS[paper], S = E.SIZES[size], seen = new Set(), questions = [];
    const add = (station, written) => {
      for (let i = 0; i < 300; i++) {
        const q = Q.make(SP.station(station), written);
        if (seen.has(Q.id(q))) continue;
        seen.add(Q.id(q));
        questions.push({ ...q, station, points: written ? 5 : 1 });
        return;
      }
      throw new Error(`exam: not enough questions in ${station}`);
    };
    // The short paper takes every second question, so all stations still appear.
    let ids = Object.entries(plan.choice).flatMap(([id, n]) => Array(n).fill(id));
    if (size === "short") ids = ids.filter((_, i) => i % 2 === seed % 2);
    ids.forEach((id) => add(id, false));
    const groups = size === "short" ? [plan.written[seed % 2]] : plan.written;
    const used = new Set();
    groups.forEach((g) => { const id = rnd.pick(g.filter((x) => !used.has(x))); used.add(id); add(id, true); });
    return { paper, seed, size, questions, minutes: S.minutes, total: questions.reduce((a, q) => a + q.points, 0) };
  });

  /** Thai school grade from a percentage. */
  E.grade = (pc) => [[80, "4"], [75, "3.5"], [70, "3"], [65, "2.5"], [60, "2"], [55, "1.5"], [50, "1"]].find(([min]) => pc >= min)?.[1] || "0";
})();
