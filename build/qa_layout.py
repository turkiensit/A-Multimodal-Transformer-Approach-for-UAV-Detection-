import asyncio, os
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width':1280,'height':720})
        await pg.goto('file://' + os.path.join(ROOT,'index.html'))
        await pg.wait_for_function('window.Reveal && Reveal.isReady && Reveal.isReady()')
        await pg.wait_for_timeout(800)
        await pg.evaluate("DeckNav.goToId('fusion')"); await pg.wait_for_timeout(4000)
        info = await pg.evaluate("""(() => { const s=document.querySelector('.reveal .slides section.present'); const r=s.getBoundingClientRect();
          const f=s.querySelector('.frame'); const fr=f.getBoundingClientRect(); const t=s.querySelector('.slide-title').getBoundingClientRect(); const bd=s.querySelector('.body').getBoundingClientRect();
          return {id:s.id, sec:[r.x,r.y,r.width,r.height], frame:[fr.x,fr.y,fr.width,fr.height], title:[t.y,t.height], body:[bd.y,bd.height], cls:s.className, op:getComputedStyle(s).opacity}; })()""")
        print(info)
        await pg.screenshot(path='build/qa/layout_fusion.png')
        await b.close()
asyncio.run(main())
