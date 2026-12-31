# Adding book 2

Book 2 already has its place: `js/books/book2.js` holds the official chapter list, the IPST video links, 4 stations
and enough questions for the end-of-year tests. To finish it when the book is here:

1. **Compare** each station's questions with the book. Correct words and answers that the book teaches differently.
2. **Split stations** if a lesson needs its own (as in book 1: one station per lesson or activity).
3. **Cartoons:** add `video: [[who, mood, "ไทย|English", () => picture], …]` to each station. `who` is `toto`, `tui` or `hing`; `mood` is `ok`, `happy` or `think`.
4. **Workbook helper:** fill `workbook` with one entry per page, in the format of `book1.js`.
5. **Games and labs:** add them in `js/screens/games.js` and `js/screens/lab.js` with the station's id; they then appear on the station page. Ideas: light maze with mirrors, grow-a-plant lab, soil drainage lab.
6. **Tests:** if station ids change, update `PAPERS` in `js/exam.js`. Adding questions changes what is inside a paper number, so do it between tests.
7. Set `ready: true` in `SP.addBook`. The "Preview" labels disappear. Then remove the preview note in `js/screens/tests.js`.
8. Run the three commands under *Checking and building* in the README.

## Writing questions

Texts are `"ไทย|English"`, options may add a picture: `"แมว|cat|#cat"` (names are in `js/art.js`).

- `C(ask, [right, wrong, wrong], [explanations], { art, exArt })` — the right one comes first; the app shuffles.
- `tick(ask, [right…], [wrong…], …)`, `sort(ask, [groups], [[item, group number]…], …)`, `order(ask, [steps in order], …)`, `fill(ask, "text with {0}", [words], [extra words], …)`

Every question must have an explanation; `check_questions.js` fails without one.
