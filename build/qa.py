"""QA navigateur : erreurs JS, MathJax, graphiques, navigation, captures."""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
URL = 'file://' + os.path.join(ROOT, 'index.html')
SHOTS = [1, 3, 14, 17, 19, 23, 25, 26, 28, 33, 35, 37]

async def main():
    errors, warnings = [], []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        pg.on('console', lambda m: (errors if m.type == 'error' else warnings).append(m.text) if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: errors.append('PAGEERROR ' + str(e)))
        failed = []
        pg.on('requestfailed', lambda r: failed.append(r.url))
        await pg.goto(URL)
        await pg.wait_for_function('window.Reveal && Reveal.isReady && Reveal.isReady()', timeout=20000)
        await pg.wait_for_timeout(1500)
        total = await pg.evaluate('Reveal.getTotalSlides()')
        toc = await pg.evaluate("document.querySelectorAll('#toc-grid .toc-item').length")
        mj = await pg.evaluate("(() => { const n = document.querySelectorAll('mjx-container').length; return n; })()")
        mj_err = await pg.evaluate("document.querySelectorAll('mjx-merror, .MathJax_Error').length")
        charts = await pg.evaluate("typeof Chart !== 'undefined' ? Object.keys(Chart.instances||{}).length : -1")
        print('slides', total, '| toc items', toc, '| mathjax containers', mj, '| math errors', mj_err, '| chart instances', charts)
        print('requests failed', failed[:5])
        # navigation par id
        for sid in ['klval', 'confusion', 'trace', 'refs2']:
            await pg.evaluate(f"DeckNav.goToId('{sid}')")
            await pg.wait_for_timeout(350)
            cur = await pg.evaluate("Reveal.getCurrentSlide().id")
            print('navigateById', sid, '->', cur)
        # fragments & lecture auto
        await pg.evaluate("Reveal.slide(2)")
        await pg.wait_for_timeout(300)
        n_frag = await pg.evaluate("document.querySelectorAll('.reveal .slides section.present .fragment').length")
        await pg.evaluate("Reveal.nextFragment()")
        vis = await pg.evaluate("document.querySelectorAll('.reveal .slides section.present .fragment.visible').length")
        print('fragments on slide 3:', n_frag, 'visible after 1 step:', vis)
        # niveaux : levels visibility
        for lv in ['1', '2', '3']:
            await pg.evaluate(f"document.body.setAttribute('data-level','{lv}')")
            await pg.wait_for_timeout(100)
            vis2 = await pg.evaluate("[...document.querySelectorAll('.lvl2-panel')].filter(e=>getComputedStyle(e).display!=='none').length")
            vis3 = await pg.evaluate("[...document.querySelectorAll('.lvl3-panel')].filter(e=>getComputedStyle(e).display!=='none').length")
            print('level', lv, 'visible lvl2', vis2, 'lvl3', vis3)
        await pg.evaluate("document.body.setAttribute('data-level','1')")
        # captures
        os.makedirs(os.path.join(ROOT, 'build/qa'), exist_ok=True)
        for i in SHOTS:
            await pg.evaluate(f"Reveal.slide({i-1})")
            await pg.wait_for_timeout(1900)
            # afficher tous les fragments pour la capture
            await pg.evaluate("document.querySelectorAll('.reveal .slides section.present .fragment').forEach(f=>f.classList.add('visible'))")
            await pg.wait_for_timeout(900)
            await pg.screenshot(path=os.path.join(ROOT, f'build/qa/slide_{i:02d}.png'))
        print('ERRORS:', json.dumps(errors[:20], ensure_ascii=False))
        print('WARNINGS:', len(warnings), json.dumps(warnings[:5], ensure_ascii=False))
        await b.close()
asyncio.run(main())
