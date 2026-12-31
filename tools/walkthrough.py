"""
walkthrough.py - uses the app like a child would, in a real browser: sits
tests, practises every station, plays every game and cartoon, does the labs,
switches language, and checks that nothing is wider than a phone screen.

Needs:  pip install playwright, and Google Chrome.
Run:    python3 tools/walkthrough.py [chrome-path]
"""
import asyncio
import functools
import http.server
import pathlib
import sys
import threading
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = sys.argv[1] if len(sys.argv) > 1 else "/usr/bin/google-chrome"
errors = []


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# A small web server: saved progress is more reliable over http than from file://.
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
APP = f"http://127.0.0.1:{server.server_port}/index.html"

# Helpers that run inside the page. solve() taps the right answer of any kind of question.
HELP = """
window.$1 = (s) => document.querySelector(s);
window.wide = () => document.documentElement.scrollWidth - innerWidth;
window.solve = (q) => {
  const tap = (s) => $1('#ans ' + s).click();
  if (q.kind === 'choice') tap(`[data-opt="${q.answer}"]`);
  if (q.kind === 'tick') q.answer.forEach((i) => tap(`[data-opt="${i}"]`));
  if (q.kind === 'sort') q.answer.forEach((g, i) => { tap(`[data-item="${i}"]`); tap(`[data-group="${g}"]`); });
  if (q.kind === 'order') q.answer.forEach((i) => tap(`[data-step="${i}"]`));
  if (q.kind === 'fill') q.answer.forEach((i) => tap(`[data-word="${i}"]`));
};
0;
"""


def check(ok, text):
    print("ok  " if ok else "FAIL", text)
    if not ok:
        errors.append(text)


async def open_app(browser, route, lang="th"):
    page = await browser.new_page(viewport={"width": 390, "height": 844})
    page.on("pageerror", lambda e: errors.append(f"{route}: {e}"))
    await page.add_init_script(f"if(!localStorage['science-p2.v1'])localStorage['science-p2.v1']=JSON.stringify({{lang:'{lang}',sound:false}})")
    await page.goto(f"{APP}#{route}")
    await page.evaluate(HELP)
    return page


async def sit_test(browser, paper, seed, size, wrong):
    """Do a whole paper; the first `wrong` choice questions are answered wrongly."""
    page = await open_app(browser, "tests")
    await page.click(f'[data-size="{size}"]')
    await page.click(f'[data-paper="{paper}"][data-seed="{seed}"]')
    await page.click("#startP")
    await page.wait_for_selector(".sheet #ans")
    n = await page.evaluate(f"(window.P = SP.exam.build({{paper:'{paper}',seed:{seed},size:'{size}'}})).questions.length")
    for i in range(n):
        if i < wrong:
            await page.evaluate(f"document.querySelector('#ans [data-opt=\"' + (P.questions[{i}].answer + 1) % 3 + '\"]').click()")
        else:
            await page.evaluate(f"solve(P.questions[{i}])")
        if await page.evaluate("wide()") > 0:
            errors.append(f"{paper} question {i + 1} is too wide")
        if i == 4:
            await page.click('[data-lang="en"]')
            check(await page.locator('#ans [aria-pressed="true"]').count() == 1, f"{paper}: answer is kept after changing language")
            await page.reload()  # close and open the app again
            await page.evaluate(HELP)
            await page.evaluate(f"window.P = SP.exam.build({{paper:'{paper}',seed:{seed},size:'{size}'}})")
            check(await page.locator(".sheet").count() == 1, f"{paper}: test goes on after a reload")
        if i < n - 1:
            await page.click("#nq")
    await page.click(".sheet [data-send]")
    await page.click("#popYes")
    await page.wait_for_selector("details.review")
    r = await page.evaluate("SP.state.exams[0]")
    check(r["score"] == r["total"] - wrong, f"{paper} {size}, paper {seed}: {r['score']}/{r['total']}, expected {r['total'] - wrong}")
    check(await page.locator("details.review .explain li").count() >= n, f"{paper}: all {n} questions are explained")
    check(await page.evaluate("wide()") <= 0, f"{paper}: result fits a phone")
    await page.close()


async def practise(browser):
    """Every station: wrong and right answers must both be explained."""
    page = await open_app(browser, "home")
    for k, sid in enumerate(await page.evaluate("SP.stations.map(s=>s.id)")):
        await page.evaluate(f"SP.app.go('practice-{sid}')")
        await page.wait_for_selector("#ans")
        for i in range(10):
            bad = await page.evaluate("""(n) => {
              const out = [], get = (s) => document.querySelector('#ans ' + s);
              if (get('[data-opt]')) get('[data-opt]').click();
              else if (get('[data-item]')) { let c = 0; while (get('.pool [data-item]') && c++ < 20) { get('.pool [data-item]').click(); const g = document.querySelectorAll('#ans [data-group]'); g[c % g.length].click(); } }
              else if (get('[data-step]')) { while (get('[data-step]')) get('[data-step]').click(); }
              else { let c = 0; while (document.querySelector('#okBtn').disabled && c++ < 9) get('[data-word]:enabled').click(); }
              if (n % 3 === 0) document.querySelector('[data-lang][aria-pressed=false]').click();
              if ($1('#okBtn')) $1('#okBtn').click();
              if (!$1('.explain li')) out.push('no explanation');
              if (!$1('.verdict')) out.push('no verdict');
              if (wide() > 0) out.push('too wide');
              $1('#nextBtn').click();
              return out;
            }""", i + k)
            if bad:
                errors.append(f"{sid} question {i + 1}: {bad}")
        if await page.locator(".quiz.end").count() == 0:
            errors.append(f"{sid}: no end screen")
        await page.wait_for_timeout(750)
        await page.keyboard.press("Escape")
        await page.evaluate("SP.app.go('home')")
    check(True, "practice: every station played to the end")
    await page.close()


async def cartoons(browser):
    for lang in ("th", "en"):
        page = await open_app(browser, "home", lang)
        for sid in await page.evaluate("SP.stations.filter(s=>s.video.length).map(s=>s.id)"):
            await page.evaluate(f"SP.app.go('video-{sid}')")
            await page.wait_for_selector("#playS")
            for s in range(await page.locator("[data-s]").count()):
                await page.locator("[data-s]").nth(s).click()
                if await page.evaluate("(()=>{const a=document.querySelector('.scene-art');return a.scrollWidth-a.clientWidth>2||wide()>0})()"):
                    errors.append(f"cartoon {sid} scene {s + 1} ({lang}) does not fit")
        await page.close()
    check(True, "cartoons: every scene opened in both languages")


async def games(browser):
    page = await open_app(browser, "home")
    for gid in await page.evaluate("SP.gameList.filter(g=>g.rounds).map(g=>g.id)"):
        await page.evaluate(f"SP.app.go('game-{gid}')")
        for r in range(await page.evaluate(f"SP.gameList.find(g=>g.id==='{gid}').rounds")):
            await page.wait_for_selector("[data-pick]:enabled")
            await page.locator("[data-pick]").nth(r % 2).click()
            if await page.locator(".why p").count() != 1 or await page.evaluate("wide()") > 0:
                errors.append(f"game {gid} round {r + 1}: no reason, or too wide")
            await page.evaluate("$1('#nextR').click()")
        check(await page.locator(".end .stars").count() == 1, f"game {gid} ends with stars")
        await page.wait_for_timeout(800)
        await page.keyboard.press("Escape")
    # Memory: match by the hidden pair number is not possible from outside, so try pairs.
    await page.evaluate("SP.app.go('game-memory')")
    await page.wait_for_selector("[data-card]")
    known = await page.evaluate("""async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) {
        const c = (i) => document.querySelector(`[data-card="${i}"]`);
        if (!c(a)) return true;
        if (c(a).classList.contains('matched') || c(b).classList.contains('matched')) continue;
        c(a).click(); c(b).click();
        if (!c(b).classList.contains('matched')) await wait(1150);
      }
      await wait(1700); return !!document.querySelector('.end .stars');
    }""")
    check(known, "game memory ends with stars")
    await page.close()


async def labs(browser):
    page = await open_app(browser, "lab-soak", "en")
    for i in range(6):
        await page.click(f'[data-dip="{i}"]')
        await page.wait_for_timeout(1650)
    await page.click('[data-best="towel"]')
    check(await page.locator(".right[data-best]").count() == 1, "lab: soaking test finds the best material")
    await page.evaluate("SP.app.go('lab-mix')")
    await page.wait_for_selector("#stir")
    for mix in (["paper", "glue"], ["flour", "water"], ["plaster", "water"], ["clay", "water"], ["glue", "sand"]):
        for k in mix:
            await page.evaluate(f"$1('[data-put={k}]').click()")
        await page.evaluate("$1('#stir').click()")
    check("4/4" in await page.inner_text(".game-ask"), "lab: mixing bowl finds 4 mixtures")
    await page.wait_for_timeout(800)
    await page.keyboard.press("Escape")
    await page.evaluate("SP.app.go('lab-lens')")
    await page.wait_for_selector("#lensS")
    box = await page.locator("#lensS").bounding_box()
    for x, y in ((152, 402), (330, 196), (604, 152), (486, 424), (716, 288), (92, 142)):
        px, py = box["x"] + x / 800 * box["width"], box["y"] + y / 500 * box["height"]
        await page.mouse.move(px, py)
        await page.mouse.click(px, py)
        await page.wait_for_timeout(60)
        box = await page.locator("#lensS").bounding_box()
    check("6/6" in await page.inner_text(".game-ask"), "lab: lens hunt finds all six animals")
    await page.close()


async def pages(browser):
    page = await open_app(browser, "home", "en")
    for r in ["home", "lab", "games", "tests", "book", "badges"] + await page.evaluate("SP.stations.map(s=>'st-'+s.id)"):
        await page.evaluate(f"SP.app.go('{r}')")
        await page.wait_for_timeout(40)
        if await page.evaluate("wide()") > 0:
            errors.append(f"{r} is wider than a phone")
    await page.evaluate("SP.app.go('book')")
    await page.wait_for_selector("[data-step-open]")
    while await page.locator("[data-step-open]").count():
        await page.evaluate("$1('[data-step-open]').click()")
    check(await page.locator(".wb-ans").count() == await page.evaluate("SP.books[0].workbook.length"), "workbook: hint and answer open for every page")
    check(await page.evaluate("wide()") <= 0, "workbook fits a phone")
    await page.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        await sit_test(browser, "mid", 1, "full", 0)
        await sit_test(browser, "end", 2, "full", 5)
        await sit_test(browser, "year", 3, "full", 2)
        await sit_test(browser, "mid", 4, "short", 3)
        await pages(browser)
        await practise(browser)
        await cartoons(browser)
        await games(browser)
        await labs(browser)
        await browser.close()
    print("\n".join(["", *errors]) if errors else "\nEverything works")
    raise SystemExit(bool(errors))


asyncio.run(main())
