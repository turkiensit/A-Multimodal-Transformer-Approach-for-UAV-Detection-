import asyncio, os
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width':1280,'height':720})
        await pg.goto('file://' + os.path.join(ROOT,'index.html'))
        await pg.wait_for_function('window.Reveal && Reveal.isReady && Reveal.isReady()')
        await pg.wait_for_timeout(800)
        q = "[document.querySelectorAll('.reveal .slides section.present .fragment').length, document.querySelectorAll('.reveal .slides section.present .fragment.visible').length]"
        print('start slide', await pg.evaluate("Reveal.getCurrentSlide().id"), await pg.evaluate(q))
        await pg.evaluate("Reveal.slide(2)"); await pg.wait_for_timeout(500)
        print('slide3', await pg.evaluate(q))
        await pg.evaluate("Reveal.nextFragment()"); await pg.wait_for_timeout(300)
        print('after next', await pg.evaluate(q))
        await pg.evaluate("Reveal.nextFragment()"); await pg.wait_for_timeout(300)
        print('after next2', await pg.evaluate(q))
        print('lvl2 visible at L1:', await pg.evaluate("(document.body.setAttribute('data-level','1'), [...document.querySelectorAll('.lvl2-panel')].filter(e=>getComputedStyle(e).display!=='none').length)"))
        print('lvl2 visible at L2:', await pg.evaluate("(document.body.setAttribute('data-level','2'), [...document.querySelectorAll('.lvl2-panel')].filter(e=>getComputedStyle(e).display!=='none').length)"))
        print('lvl3 visible at L2:', await pg.evaluate("[...document.querySelectorAll('.lvl3-panel')].filter(e=>getComputedStyle(e).display!=='none').length"))
        # graphiques : visite de chaque slide avec graphique
        for sid in ['table3','results-test','klval','klproc','confusion','fusion','table2']:
            await pg.evaluate(f"DeckNav.goToId('{sid}')"); await pg.wait_for_timeout(400)
        await pg.wait_for_timeout(1800)
        print('chart instances', await pg.evaluate("Chart.getChart ? ['chart-distribution','chart-metrics','chart-kl-replication','chart-kl-processing'].map(id=>!!Chart.getChart(id)) : 'no'"))
        print('confusion cells', await pg.evaluate("document.querySelectorAll('#confusion-grid .conf-cell').length"))
        print('svg pipeline', await pg.evaluate("document.querySelectorAll('#pipeline-svg svg').length"))
        await b.close()
asyncio.run(main())
