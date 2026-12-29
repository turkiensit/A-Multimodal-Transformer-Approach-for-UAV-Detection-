# Présentation interactive — arXiv:2511.15312

**« A Multimodal Transformer Approach for UAV Detection and Aerial Object Recognition Using Radar, Audio, and Video Data »**
Mauro Larrat & Claudomiro Sales — Federal University of Pará, Brazil — 22 novembre 2025.

Présentation académique (38 diapositives, 16:9, français) qui reprend la structure de l'article. Elle fonctionne hors ligne : toutes les dépendances sont dans `vendor/`.

## Lancer la présentation

Aucun serveur n'est nécessaire : ouvrir **`index.html`** dans un navigateur récent (Chrome, Edge, Firefox).
Pour un serveur local optionnel : `python3 -m http.server 8000` puis ouvrir http://localhost:8000.

## Commandes

| Touche / bouton | Action |
|---|---|
| ← / → | Diapositive précédente / suivante (les fragments se révèlent pas à pas) |
| P / ▶ | Lecture automatique · pause |
| R / ↻ | Recommencer l'animation de la diapositive |
| T / ☰ | Sommaire interactif (clic = navigation directe) |
| L / « Niveau » | Niveau de lecture : 1 (article seul) → 2 (explication) → 3 (interprétation) |
| F / ⛶ | Plein écran |
| H / ? | Aide et raccourcis |

## Niveaux de lecture

- **NIVEAU 1** : contenu de l'article (auteurs). Toujours visible.
- **NIVEAU 2** et **NIVEAU 3** : explications et interprétations **ajoutées** pour la pédagogie. Chaque bloc porte le badge « ajout pédagogique ».

## Arborescence

```
index.html                 présentation (38 diapositives, générée par build/build_deck.py)
css/style.css              thème académique, niveaux, impression
js/presentation.js         Reveal.js : initialisation, lecture automatique
js/navigation.js           commandes, sommaire (généré depuis les diapositives), niveaux, plein écran
js/animations.js           graphiques Chart.js, matrice de confusion SVG, schéma pipeline animé
assets/figures/            figures originales de l'article (PNG extraits du PDF)
assets/images/             images brutes extraites
data/references.json       24 références + métadonnées ; cited_on_slides recalculé au build
build/template.html        gabarit source de index.html (placeholders des références et de la traçabilité)
build/build_deck.py        génération de index.html, des références, de TRACEABILITY.md et des contrôles
build/qa.py, qa_frag.py, qa_layout.py   contrôles navigateur (erreurs JS, MathJax, navigation, fragments)
build/export_pdf.py        export du PDF
presentation_imprimable.pdf  version imprimable (38 pages, niveaux 1-3 cumulés)
TRACEABILITY.md            tableau de traçabilité scientifique complet
vendor/                    Reveal.js 4.6.1, Chart.js 4.4.1, MathJax 3.2.2 (hors ligne)
```

## Reconstruire

```bash
cd scientific_presentation
python3 build/build_deck.py      # régénère index.html, data/references.json, TRACEABILITY.md
python3 build/export_pdf.py      # régénère presentation_imprimable.pdf (nécessite playwright + chromium, pymupdf)
```

Modifier le contenu dans `build/template.html`, pas dans `index.html` (écrasé au build).

## Fidélité et limites

- Les équations (1) et (2), les tableaux 1 à 4, la matrice de confusion et les valeurs numériques ont été vérifiés automatiquement contre leurs valeurs de l'article.
- **Figure 6** : seule l'image originale est reproduite, avec les valeurs ponctuelles rapportées par l'article (époque 37). Aucune courbe n'a été reconstruite.
- **Figure 7** : reconstruction SVG à partir des valeurs de l'article ; l'image originale reste dans `assets/figures/`.
- **Figures 1 à 5** : images originales de l'article. Les schémas animés (pipeline, tenseur unifié) sont des représentations pédagogiques.
- Le tableau de traçabilité indique « Conforme » uniquement pour les contrôles automatiques réussis. Une relecture humaine par un expert du domaine reste nécessaire avant toute diffusion.
- L'URL de la référence Kang et al. (2024) est incomplète dans l'article source (« https://dx.doi.org ») ; elle est reproduite telle quelle et signalée.
- Le PDF est une succession de captures d'écran 1280×720 : son texte n'est pas sélectionnable. La version web reste la référence.
