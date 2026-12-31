# นักสืบวิทย์ ป.2 – Science Detectives P2

A science learning app for children in Thai Pathom 2, in **Thai and English**. It follows the IPST (สสวท.) course
*วิทยาศาสตร์และเทคโนโลยี ป.2*. **Book 1 is complete. Book 2 is a preview** until the book is added. It runs in any web
browser on a phone, tablet or computer, works offline, and needs no server or installation.

## What it does

| Need | Where in the app |
|---|---|
| Thai ⇄ English | **ไทย / EN** at the top of every screen. The same question stays on screen in the other language, also in the middle of a test. |
| Learn | 7 stations for book 1, each with a **cartoon** (Tok-To the gecko, Tui the buffalo calf, Hing-Hing the firefly) with narration and subtitles, and links to the official **IPST teacher videos** for the same lesson (Thai, internet needed). |
| Practise | 10 questions a round, new every time: choose, tick, sort, put in order, fill gaps from a word bank. |
| Explanations | After **every** answer, right or wrong, in practice, tests, games and labs. They can be read aloud. |
| Lab | Soaking test, mixing bowl, lens hunt, and 3 experiments to do at home with a grown-up. |
| Games | Rain check, The missing snack (detective), Secret rule, The workshop, Waste heroes, What is it made of? |
| Tests | **Mid-year** (book 1) and **end-of-year** (book 2, or the whole year), 5 papers each, full or short. Timer, marks, Thai grade, points per topic, full explained answer key, printing. See [docs/TEST_DESIGN.md](docs/TEST_DESIGN.md). |
| Workbook helper | For the pages of the activity workbook: a hint, a model answer and the reason. |
| Rewards | Stars and 20 detective badges. |

## Run it

- **Computer:** open `index.html`.
- **Phone or tablet:** publish the folder with GitHub Pages (Settings → Pages → branch `main`, folder `/`), open the link and choose *Add to Home screen*.
- **One file:** `dist/science-p2.html` holds the whole app.

Reading aloud uses the voices of the device. If Thai is silent, install a Thai voice in the device settings
(text-to-speech / spoken content). Without a voice the cartoons still play with subtitles.
Progress is kept in the browser of that device.

## Project layout

```
index.html                    page shell; loads the files below in order
css/app.css                   all styling, including print
fonts/                        Mali typeface (open font licence, OFL.txt)
js/core.js                    bilingual text, seeded random, book registry, saved progress
js/art.js                     every picture: friends, objects, beakers, plants, footprints, bins
js/questions.js               the five kinds of question, and how they are marked
js/books/book1-facts.js       facts about materials and waste, and question makers that use them
js/books/book1-unit1.js       unit 1: cartoons and questions
js/books/book1-unit2.js       unit 2: cartoons and questions
js/books/book1.js             registers book 1; workbook helper
js/books/book2.js             book 2 PREVIEW: chapters, IPST videos, questions
js/exam.js                    test blueprints and building papers
js/sound.js                   reading aloud and sound effects
js/ui.js                      buttons, answer controls, explanation panel, badges
js/screens/                   cartoon, practice, tests, workbook, games, lab
js/app.js                     start-up, navigation, home and station pages
tools/                        checks and the single-file builder
docs/                         test design, adding book 2, bug list
```

## Checking and building

```
node tools/check_questions.js       makes about 37,000 questions and all 30 papers; checks answers, pictures, both languages
python3 tools/walkthrough.py        sits tests, plays all stations, cartoons, games and labs in Chrome on a phone screen
python3 tools/build_single_file.py  rebuilds dist/science-p2.html
```

The scanned book is not part of this project: it is copyrighted by IPST, and a child's name is on it. All questions,
drawings and cartoons here are original.
