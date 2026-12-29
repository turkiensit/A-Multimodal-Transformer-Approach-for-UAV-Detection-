"""Export PDF imprimable : une capture 1280x720 par diapositive (niveaux 1-3 cumulés, tous fragments),
assemblée en PDF (38 pages). Le texte est rendu en image dans ce PDF ; la version web reste la référence."""
import asyncio, os, pymupdf
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'presentation_imprimable.pdf')
TMP = os.path.join(ROOT, 'build', 'pdf_tmp'); os.makedirs(TMP, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width':1280,'height':720}, device_scale_factor=1.5)
        await pg.goto('file://' + os.path.join(ROOT,'index.html'))
        await pg.wait_for_function('window.Reveal && Reveal.isReady && Reveal.isReady()')
        await pg.wait_for_timeout(1200)
        await pg.evaluate("document.body.setAttribute('data-level','3')")
        await pg.add_style_tag(content="#deck-toolbar,#toast,#progress-bar,#toc-overlay,#help-overlay{display:none!important}")
        ids = await pg.evaluate("Array.from(document.querySelectorAll('.slides > section[data-toc]')).map(s=>s.id)")
        files = []
        for n, sid in enumerate(ids, 1):
            await pg.evaluate(f"DeckNav.goToId('{sid}')")
            await pg.wait_for_timeout(700)
            await pg.evaluate("document.querySelectorAll('.reveal .slides section.present .fragment').forEach(f=>f.classList.add('visible'))")
            await pg.wait_for_timeout(1300)  # graphiques animés terminés
            f = os.path.join(TMP, f'{n:02d}.png')
            await pg.screenshot(path=f, clip={'x':0,'y':0,'width':1280,'height':720})
            files.append(f)
        await b.close()
    doc = pymupdf.open()
    for f in files:
        page = doc.new_page(width=960, height=540)
        page.insert_image(page.rect, stream=pymupdf.Pixmap(f).tobytes("jpg", jpg_quality=88))
    doc.save(OUT)
    import shutil; shutil.rmtree(TMP, ignore_errors=True)
    print("pages", len(doc), "slides", len(ids), os.path.getsize(OUT)//1024, "KiB")
asyncio.run(main())
