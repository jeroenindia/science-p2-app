# How the tests are designed

The papers copy the **structure** of real Pathom 2 science tests. The questions are new, because the real papers are
copyrighted.

## Real papers used

| Paper | What could be read | What was taken from it |
|---|---|---|
| IPST activity workbook, book 1, pages 62–65 (แบบทดสอบท้ายเล่ม) | All 15 questions | Three choices ก ข ค; item types: lens, sorting table, "which is NOT", beaker levels, choosing a material, reuse, waste sorting |
| [Ban Sam Sak school, final test term 1](http://bansamsak.ac.th/_files_school/84102469/data/84102469_1_20210926-134848.pdf) | Front page and several questions (search extract only; the site could not be opened) | 30 points; part 1 choice (ก ข ค), part 2 with 2 longer questions; indicator codes ว 2.1 ป.2/1–4 |
| [Term 2 final, ป.2 เล่ม 2, set 3](https://fliphtml5.com/jzqtt/txir/) and [ป.2 เล่ม 1, set 1](https://fliphtml5.com/jzqtt/nfot/) | Front page and question 1 | 20 choice questions, 20 points; light-path pictures |
| [ป.2 final test, term 2, 2566](https://www.scribd.com/document/708468590/) | Front page and first question (search extract only) | 30 points, 45 minutes; a term 2 paper that also asks about materials, hence the whole-year paper |
| [ป.2 science test, 20 items](https://www.scribd.com/document/856395235/) | Instructions (search extract only) | Choice, short answer and open answer with part marks |

## Blueprints (`js/exam.js`)

| Test | Choice questions (1 point) | Longer questions (5 points) |
|---|---|---|
| Mid-year, end of term 1 | Observe 3, sort 3, inquiry 3, water 4, mixing 2, choosing 3, reuse 2 | one from unit 1, one from unit 2 |
| End of year, end of term 2 | Light 6, living things 4, plants 5, soil 5 | one from light / living / plants, one from plants / soil |
| End of year, whole year | 11 from book 1, 9 from book 2 | one from each book |

Our choices: 60 minutes for the full paper (the real ones range from 45 to 90), and longer questions that a screen can
mark (tick, sort, order, gaps) in place of free writing. The short size has half of everything in 30 minutes.

**The book 2 part is provisional.** It follows the national indicators (ฉบับปรับปรุง พ.ศ. 2560: ว 1.2, ว 1.3, ว 2.3,
ว 3.2) and IPST's published contents of book 2, not the book itself.

Part marks: each right part counts; in "choose more than one" a wrong tick cancels a right one.
Grades: 80% = 4, 75% = 3.5, 70% = 3, 65% = 2.5, 60% = 2, 55% = 1.5, 50% = 1.
The paper number is the random seed: paper 1 is the same for everyone. Papers share some questions.
Schools differ, so ask the teacher what will be tested.
