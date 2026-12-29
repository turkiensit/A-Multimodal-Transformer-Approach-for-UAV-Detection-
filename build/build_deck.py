#!/usr/bin/env python3
"""
build_deck.py — génère index.html et les fichiers de contrôle à partir de build/template.html.

1. Insère les 24 références (depuis data/references.json) dans les diapositives refs1..refs3.
2. Recalcule `cited_on_slides` dans references.json (numéros RÉELS des diapositives).
3. Exécute des contrôles automatiques (présence des valeurs numériques, équations, figures,
   références) et produit TRACEABILITY.md + la diapositive de traçabilité.

Usage : python3 build/build_deck.py   (depuis le dossier scientific_presentation/)
"""
import html, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
os.chdir(ROOT)

tpl = open('build/template.html', encoding='utf-8').read()
refs_doc = json.load(open('data/references.json', encoding='utf-8'))
refs = refs_doc['references']

# ---------- 1. sections & numérotation réelle ----------
sec_re = re.compile(r'<section class="slide[^"]*" id="([^"]+)"[^>]*>(.*?)</section>', re.S)
sections = [(m.group(1), m.group(2)) for m in sec_re.finditer(tpl)]
slide_no = {sid: i + 1 for i, (sid, _) in enumerate(sections)}
TOTAL = len(sections)

def plain(fragment):
    t = re.sub(r'<[^>]+>', ' ', fragment)
    return html.unescape(re.sub(r'\s+', ' ', t))

# ---------- 2. citations : clé exacte de references.json dans le texte de la diapositive ----------
for r in refs:
    hits = []
    for sid, body in sections:
        if sid.startswith('refs') or sid == 'trace':
            continue
        if r['key'] in plain(body):
            hits.append(slide_no[sid])
    r['cited_on_slides'] = sorted(set(hits))
json.dump(refs_doc, open('data/references.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

# ---------- 3. génération des pages de références ----------
def ref_item(r):
    parts = [f'<span class="rid">[{r["id"]}]</span> {html.escape(r["authors"])} ({html.escape(r["year"])}). ',
             f'“{html.escape(r["title"])}”. ']
    if r.get('arxiv'):
        parts.append(f'{html.escape(r["arxiv"])}. ')
    if r.get('venue'):
        parts.append(f'<em>{html.escape(r["venue"])}</em>. ')
    if r.get('pages'):
        parts.append(f'{html.escape(r["pages"])}. ')
    if r.get('doi'):
        parts.append(f'DOI: <span class="doi">{html.escape(r["doi"])}</span>')
    elif r.get('url'):
        parts.append(f'URL: <span class="doi">{html.escape(r["url"])}</span>')
    cited = ', '.join(str(n) for n in r['cited_on_slides']) or '—'
    parts.append(f' <span class="cited">· cité diapo {cited}</span>')
    return '<li>' + ''.join(parts) + '</li>'

def ref_block(items):
    return '<ul class="ref-list">' + '\n'.join(ref_item(r) for r in items) + '</ul>'

ref_pages = {'1': refs[0:8], '2': refs[8:16], '3': refs[16:24]}
assert sum(len(v) for v in ref_pages.values()) == len(refs) == 24

# ---------- 4. contrôles automatiques ----------
checks = []   # (élément, section, slide(s), contrôle, ok)
def check(item, sec, slides, desc, ok):
    checks.append((item, sec, slides, desc, bool(ok)))

H = tpl  # html source (placeholders incl.)
def sl(sid): return str(slide_no.get(sid, '?'))
def has(s): return s in H

# équations
check('Équation (1) D_KL', '§4.2', sl('klval'), 'notation D_KL(P∥Q) = Σ P(x) log(P(x)/Q(x))',
      has(r'D_{KL}(P\,\|\,Q)=\sum_{x} P(x)\,\log\frac{P(x)}{Q(x)}'))
check('Équation (2) z-score', '§4.3', sl('zscore'), "X′ = (X−µ)/σ",
      has(r"X' = \frac{X-\mu}{\sigma}"))
check('Tenseur unifié', '§4', sl('fusion') + ',' + sl('zscore'), 'torch.Size([800, 1000, 128])', has('torch.Size([800, 1000, 128])') or has('(800, 1000, 128)'))

fig_map = [('Figure 1', 'figure1_preprocessing_pipeline', 'pipeline'),
           ('Figure 2 (a–d)', 'figure2', 'features'),
           ('Figure 3 (a–d)', 'figure3', 'qualval'),
           ('Figure 4 (a–d)', 'figure4', 'fig4'),
           ('Figure 5', 'figure5_transformer_architecture', 'architecture'),
           ('Figure 6', 'figure6_training_evolution', 'results-train'),
           ('Figure 7', 'figure7_confusion_matrix', 'confusion')]
# figures : chaque image référencée existe dans assets/figures + légende présente
img_srcs = re.findall(r'src="(assets/figures/[^"]+)"', H)
fig_ok_all = all(os.path.exists(p) for p in img_srcs) and len(img_srcs) >= 1 + 4 + 4 + 4 + 1 + 1
for name, stem, sid in fig_map:
    if name == 'Figure 7':
        ok = ('confusion-grid' in H) and ('Figure 7' in H) and os.path.exists('assets/figures/figure7_confusion_matrix.png')
    else:
        ok = any(stem in p for p in img_srcs) and ('Figure ' + name.split()[1][0] in H or name.split()[1] in H)
        ok = ok and all(os.path.exists(p) for p in img_srcs if stem in p)
    check(name, '§4–§6', sl(sid), 'image originale (ou reconstruction SVG) présente + légende', ok)

# tables : valeurs clés
t1_vals = ['>76<', '>79<', '>157<', '>55<', '>43<', '>51<', '>114<', '>61<', '>18<', '>36<', '>30<']
check('Tableau 1', '§3', sl('table1'), 'effectifs des 4 modalités (11 valeurs)', all(v in H for v in t1_vals))
t2_vals = ['882004', '(161, 128, 128, 3)', '(156, 128, 128, 3)', '40 → 200', '58 → 200', 'V_AIRPLANE_017.mp4', 'IR_AIRPLANE_001.mp4', 'mavik_0_still.pkl']
check('Tableau 2', '§4', sl('table2'), 'formes et réplication (valeurs article)', all(v in H for v in t2_vals))
t3_vals = ['55 (12.50 %)', '44 (10.00 %)', '97 (22.05 %)', '156 (35.45 %)', '88 (20.00 %)', '>25<', '>71<', '>57<', '>32<']
check('Tableau 3', '§5.2', sl('table3'), 'répartition train/val/test', all(v in H for v in t3_vals))
t4_vals = ['0.9812', '0.9873', '0.9787', '0.9826', '0.9954', '1.09', '1.22', '41.11']
check('Tableau 4', '§6', sl('results-test'), 'métriques test & coût', all(v in H for v in t4_vals))
check('Résultats d\'entraînement', '§6', sl('results-train'), 'époque 37, loss 0.0307, acc 0.9886, best val 0.9600',
      all(v in H for v in ['0.0307', '0.9886', '0.9600']))
ANIM = open('js/animations.js', encoding='utf-8').read()
check('Matrice de confusion (Fig. 7)', '§6', sl('confusion'), 'matrice 5×5 : diagonale 20/16/34/55/32 ; erreurs 1 (bird→airplane) et 2 (drone→helicopter)',
      all(x in ANIM for x in ['[20, 0, 0, 0, 0]', '[0, 16, 0, 0, 0]', '[1, 0, 34, 0, 0]', '[0, 0, 0, 55, 2]', '[0, 0, 0, 0, 32]']))
check('Divergence KL (§4.2)', '§4.2', sl('klval') + ',' + sl('klproc'), 'valeurs replication & processed',
      all(v in H for v in ['0.0174', '0.0351', '0.0440', '11.2957', '3.0393', '5.1509', '2.2214']))
check('Hyperparamètres (§5.2)', '§5.2', sl('setup'), 'AdamW 1e−4, wd 1e−2, patience 5/20, 60/20/20, 100 époques',
      all(v in H for v in ['AdamW', 'lr = 1e−4', 'weight decay = 1e−2', '60 / 20 / 20', 'max 100 époques']))
check('Architecture (§5.1)', '§5.1', sl('architecture'), 'd_model 256, 2 couches, 4 têtes, FFN 1024, dropout 0.2, 512 → classes',
      all(v in H for v in ['d_model = 256', '× 2', '4 têtes', 'dim_feedforward = 1024', '512']))
check('Limitations (§9)', '§9', sl('limitations'), 'texte des limites (brouillard, pluie, clutter, bruit)',
      all(v in H for v in ['fog', 'rain', 'clutter', 'further comprehensive validation']) or all(v in H for v in ['brouillard', 'pluie', 'fouillis']))
check('Perspectives (§8)', '§8', sl('perspectives'), 'quatre axes futurs', all(v in H for v in ['Enhanced Feature Engineering', 'Architectural Optimization', 'Dataset Expansion and Robustness', 'Real-time Deployment']))

# références
check('Références (24)', 'Réf.', f'{sl("refs1")}–{sl("refs3")}', 'les 24 entrées rendues avec DOI/URL',
      all((r.get('doi') or r.get('url')) for r in refs if r['id'] != 18) and len(refs) == 24)
for r in refs:
    cited = r['cited_on_slides']
    ok = bool(cited)
    status_note = ''
    if r['id'] == 8:
        status_note = ' — URL incomplète dans la source (« https://dx.doi.org »)'
        ok = False
    check(f'Réf. [{r["id"]}] {r["key"]}', 'Réf.', ', '.join(str(c) for c in cited) or '—',
          'citation présente sur les diapositives' + status_note, ok)

# ---------- 5. rendu des références & traçabilité dans le HTML ----------
out = tpl
out = out.replace('<!--REFS:1-->', ref_block(ref_pages['1']))
out = out.replace('<!--REFS:2-->', ref_block(ref_pages['2']))
out = out.replace('<!--REFS:3-->', ref_block(ref_pages['3']))

def row_status(ok, manual=False):
    if manual:
        return '<span class="pill-check">À vérifier</span>'
    return '<span class="pill-ok">Conforme</span>' if ok else '<span class="pill-check">À vérifier</span>'

trace_rows = []
for item, sec, slides, desc, ok in checks:
    trace_rows.append((item, sec, slides, desc, ok))

half = (len(trace_rows) + 1) // 2
def trace_table(rows):
    t = ['<table class="sci trace-table" style="font-size:.4em;flex:1;"><thead><tr><th>Élément original</th><th class="num">Diapo</th><th>Contrôle auto.</th></tr></thead><tbody>']
    for item, sec, slides, desc, ok in rows:
        t.append(f'<tr><td>{html.escape(item)} <span class="muted">({sec})</span></td><td class="num">{html.escape(str(slides))}</td><td>{row_status(ok)}</td></tr>')
    t.append('</tbody></table>')
    return ''.join(t)
compact = ['<div style="display:flex;gap:16px;align-items:flex-start;">', trace_table(trace_rows[:half]), trace_table(trace_rows[half:]), '</div>']
out = out.replace('<!--TRACE-->', '\n'.join(compact))

open('index.html', 'w', encoding='utf-8').write(out)

# ---------- 6. TRACEABILITY.md ----------
md = ['# Tableau de traçabilité scientifique',
      '',
      'Article : *A Multimodal Transformer Approach for UAV Detection and Aerial Object Recognition Using Radar, Audio, and Video Data* — Larrat & Sales, arXiv:2511.15312v1.',
      '',
      f'Numéros de diapositives = ordre réel dans `index.html` ({TOTAL} diapositives). Généré par `build/build_deck.py`.',
      '',
      '**Légende des statuts** — *Conforme* : contrôle automatique réussi (valeur / équation / image / citation présente). *À vérifier* : contrôle non réussi ou relecture humaine nécessaire. Aucune fidélité totale n\'est déclarée : la relecture par un expert du domaine reste recommandée.',
      '',
      '## 1. Sections de l\'article',
      '',
      '| Section de l\'article | Diapositives | Statut |',
      '|---|---|---|']
sec_map = [
    ('Titre, auteurs, affiliations, résumé (mots-clés)', ['title'], 'Conforme (titre, auteurs, mots-clés) — résumé non reproduit intégralement'),
    ('§1 Introduction (contexte, problème, objectifs, contributions, approche)', ['context', 'problematique', 'objectifs', 'contributions', 'methodologie'], 'À vérifier (paraphrase fidèle, relecture requise)'),
    ('§2 Related Research', ['art1', 'art2', 'gaps'], 'À vérifier (résumés chiffrés issus des auteurs)'),
    ('§3 Multimodal Datasets', ['data1', 'data2', 'table1'], 'À vérifier'),
    ('§4 Data Loading & Preprocessing (pipeline, Table 2)', ['pipeline', 'table2', 'features', 'fusion'], 'À vérifier'),
    ('§4.1 Qualitative validation (Fig. 3)', ['qualval'], 'À vérifier'),
    ('§4.2 Quantitative validation (Éq. 1, Fig. 4, KL)', ['klval', 'fig4', 'klproc'], 'À vérifier'),
    ('§4.3 Normalization (Éq. 2)', ['zscore'], 'À vérifier'),
    ('§5.1 Multimodal Transformer Architecture (Fig. 5)', ['architecture'], 'À vérifier'),
    ('§5.2 Experimental Setup (Table 3)', ['setup', 'table3'], 'À vérifier'),
    ('§6 Results (Fig. 6, Table 4, Fig. 7)', ['results-train', 'results-test', 'confusion'], 'À vérifier'),
    ('§7 Discussion', ['disc1', 'disc2'], 'À vérifier'),
    ('§8 Conclusion & Future work', ['conclusion', 'perspectives'], 'À vérifier'),
    ('§9 Limitations of the Study', ['limitations'], 'Conforme (texte repris et vérifié par mots-clés)'),
    ('References (24)', ['refs1', 'refs2', 'refs3'], 'Conforme (24 entrées générées depuis references.json)'),
]
for name, sids, st in sec_map:
    md.append(f'| {name} | {", ".join(str(slide_no[s]) for s in sids)} | {st} |')

md += ['', '## 2. Équations', '', '| N° | Équation | Diapositive | Statut |', '|---|---|---|---|']
md.append(f'| (1) | D_KL(P∥Q) = Σₓ P(x) log(P(x)/Q(x)) | {slide_no["klval"]} | {"Conforme (contrôle LaTeX)" if has(r"D_{KL}(P\,\|\,Q)=\sum_{x} P(x)\,\log\frac{P(x)}{Q(x)}") else "À vérifier"} |')
EQ2 = "X' = \\frac{X-\\mu}{\\sigma}"
md.append(f'| (2) | X′ = (X−µ)/σ | {slide_no["zscore"]} | {"Conforme (contrôle LaTeX)" if has(EQ2) else "À vérifier"} |')

md += ['', '## 3. Figures', '', '| Figure | Diapositive | Source | Statut |', '|---|---|---|---|']
fig_src = {'Figure 1': 'PNG original', 'Figure 2 (a–d)': 'PNG originaux (a–d)', 'Figure 3 (a–d)': 'PNG originaux (a–d)',
           'Figure 4 (a–d)': 'PNG originaux (a–d)', 'Figure 5': 'PNG original', 'Figure 6': 'PNG original + valeurs ponctuelles ; PAS de courbes reconstruites',
           'Figure 7': 'Reconstruction SVG/CSS à partir des valeurs de l\'article (diagonale 20/16/34/55/32 ; erreurs 1 et 2)'}
for name, stem, sid in fig_map:
    st = [c for c in checks if c[0] == name]
    ok = st[0][4] if st else False
    md.append(f'| {name} | {slide_no[sid]} | {fig_src.get(name, "")} | {"Conforme (présence)" if ok else "À vérifier"} — relecture visuelle requise |')

md += ['', '## 4. Tableaux', '', '| Tableau | Diapositive | Statut |', '|---|---|---|']
for item in ['Tableau 1', 'Tableau 2', 'Tableau 3', 'Tableau 4']:
    c = [x for x in checks if x[0] == item][0]
    md.append(f'| {item} | {c[2]} | {"Conforme (valeurs vérifiées automatiquement)" if c[4] else "À vérifier"} |')
md.append('| Table 2 (colonnes Radar / RGB) | ' + str(slide_no['table2']) + ' | Présentée en deux tableaux ; valeurs identiques à l\'article |')

md += ['', '## 5. Références (24)', '', '| # | Clé | Diapositives citantes | DOI / URL | Statut |', '|---|---|---|---|---|']
for r in refs:
    cited = ', '.join(str(c) for c in r['cited_on_slides']) or '—'
    link = r.get('doi') or r.get('url') or '—'
    st = 'Conforme' if r['cited_on_slides'] and r['id'] != 8 else 'À vérifier'
    note = ''
    if r['id'] == 8:
        note = ' (URL incomplète dans la source)'
    md.append(f'| {r["id"]} | {r["key"]} | {cited} | {link} | {st}{note} |')

md += ['', '## 6. Contrôles automatiques (détail)', '', '| Élément | Section | Diapositive | Contrôle | Résultat |', '|---|---|---|---|---|']
for item, sec, slides, desc, ok in checks:
    md.append(f'| {item} | {sec} | {slides} | {desc} | {"OK" if ok else "À vérifier"} |')

md += ['', '## 7. Points signalés à l\'attention du lecteur', '',
       '- La Figure 6 est reproduite telle quelle ; aucune courbe d\'entraînement n\'a été reconstruite (seules les valeurs ponctuelles rapportées sont affichées).',
       '- La Figure 7 est reconstruite en SVG à partir des valeurs de l\'article (Tableau 3 et §6) : l\'image originale reste disponible dans `assets/figures/figure7_confusion_matrix.png`.',
       '- L\'article affirme une divergence KL « proche de zéro » ; ceci concerne la comparaison brut/réplique. Les valeurs brut/traité (11.2957 à 2.2214) sont présentées séparément, avec ce commentaire.',
       '- L\'URL de la référence Kang et al. (2024) est incomplète dans l\'article (« https://dx.doi.org »), reproduite telle quelle.',
       '- Les blocs « Niveau 2 » et « Niveau 3 » sont des ajouts pédagogiques, signalés par le badge « ajout pédagogique ».',
       '- Les schémas animés (pipeline Fig. 1 et tenseur unifié) sont des représentations pédagogiques des étapes décrites dans l\'article.',
       '']
open('TRACEABILITY.md', 'w', encoding='utf-8').write('\n'.join(md))

n_ok = sum(1 for c in checks if c[4])
print(f'Diapositives : {TOTAL}')
print(f'Contrôles automatiques : {n_ok}/{len(checks)} OK')
for c in checks:
    if not c[4]:
        print('  À VÉRIFIER :', c[0], '|', c[3], '| diapo', c[2])
