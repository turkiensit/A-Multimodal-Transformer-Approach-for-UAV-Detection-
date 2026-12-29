# Tableau de traçabilité scientifique

Article : *A Multimodal Transformer Approach for UAV Detection and Aerial Object Recognition Using Radar, Audio, and Video Data* — Larrat & Sales, arXiv:2511.15312v1.

Numéros de diapositives = ordre réel dans `index.html` (38 diapositives). Généré par `build/build_deck.py`.

**Légende des statuts** — *Conforme* : contrôle automatique réussi (valeur / équation / image / citation présente). *À vérifier* : contrôle non réussi ou relecture humaine nécessaire. Aucune fidélité totale n'est déclarée : la relecture par un expert du domaine reste recommandée.

## 1. Sections de l'article

| Section de l'article | Diapositives | Statut |
|---|---|---|
| Titre, auteurs, affiliations, résumé (mots-clés) | 1 | Conforme (titre, auteurs, mots-clés) — résumé non reproduit intégralement |
| §1 Introduction (contexte, problème, objectifs, contributions, approche) | 3, 4, 5, 6, 7 | À vérifier (paraphrase fidèle, relecture requise) |
| §2 Related Research | 8, 9, 10 | À vérifier (résumés chiffrés issus des auteurs) |
| §3 Multimodal Datasets | 11, 12, 13 | À vérifier |
| §4 Data Loading & Preprocessing (pipeline, Table 2) | 14, 15, 16, 17 | À vérifier |
| §4.1 Qualitative validation (Fig. 3) | 18 | À vérifier |
| §4.2 Quantitative validation (Éq. 1, Fig. 4, KL) | 19, 20, 21 | À vérifier |
| §4.3 Normalization (Éq. 2) | 22 | À vérifier |
| §5.1 Multimodal Transformer Architecture (Fig. 5) | 23 | À vérifier |
| §5.2 Experimental Setup (Table 3) | 24, 25 | À vérifier |
| §6 Results (Fig. 6, Table 4, Fig. 7) | 26, 27, 28 | À vérifier |
| §7 Discussion | 29, 30 | À vérifier |
| §8 Conclusion & Future work | 31, 32 | À vérifier |
| §9 Limitations of the Study | 33 | Conforme (texte repris et vérifié par mots-clés) |
| References (24) | 34, 35, 36 | Conforme (24 entrées générées depuis references.json) |

## 2. Équations

| N° | Équation | Diapositive | Statut |
|---|---|---|---|
| (1) | D_KL(P∥Q) = Σₓ P(x) log(P(x)/Q(x)) | 19 | Conforme (contrôle LaTeX) |
| (2) | X′ = (X−µ)/σ | 22 | Conforme (contrôle LaTeX) |

## 3. Figures

| Figure | Diapositive | Source | Statut |
|---|---|---|---|
| Figure 1 | 14 | PNG original | Conforme (présence) — relecture visuelle requise |
| Figure 2 (a–d) | 16 | PNG originaux (a–d) | Conforme (présence) — relecture visuelle requise |
| Figure 3 (a–d) | 18 | PNG originaux (a–d) | Conforme (présence) — relecture visuelle requise |
| Figure 4 (a–d) | 20 | PNG originaux (a–d) | Conforme (présence) — relecture visuelle requise |
| Figure 5 | 23 | PNG original | Conforme (présence) — relecture visuelle requise |
| Figure 6 | 26 | PNG original + valeurs ponctuelles ; PAS de courbes reconstruites | Conforme (présence) — relecture visuelle requise |
| Figure 7 | 28 | Reconstruction SVG/CSS à partir des valeurs de l'article (diagonale 20/16/34/55/32 ; erreurs 1 et 2) | Conforme (présence) — relecture visuelle requise |

## 4. Tableaux

| Tableau | Diapositive | Statut |
|---|---|---|
| Tableau 1 | 13 | Conforme (valeurs vérifiées automatiquement) |
| Tableau 2 | 15 | Conforme (valeurs vérifiées automatiquement) |
| Tableau 3 | 25 | Conforme (valeurs vérifiées automatiquement) |
| Tableau 4 | 27 | Conforme (valeurs vérifiées automatiquement) |
| Table 2 (colonnes Radar / RGB) | 15 | Présentée en deux tableaux ; valeurs identiques à l'article |

## 5. Références (24)

| # | Clé | Diapositives citantes | DOI / URL | Statut |
|---|---|---|---|---|
| 1 | Ahn & Kim, 2021 | 9 | 10.1109/ICAIIC51459.2021.9415272 | Conforme |
| 2 | Barisic et al., 2022 | 8 | 10.1109/SSRR56537.2022.10018733 | Conforme |
| 3 | Elsayed et al., 2021 | 3 | 10.1109/ICICIS52592.2021.9694151 | Conforme |
| 4 | Gao et al., 2023 | 4 | 10.1109/NMITCON58196.2023.10275854 | Conforme |
| 5 | Hussain et al., 2024 | 4 | 10.1109/ACCESS.2024.3508271 | Conforme |
| 6 | Hussein et al., 2020 | 3 | 10.1109/DSD51259.2020.00083 | Conforme |
| 7 | Kalafatidis et al., 2025 | 8 | 10.1109/ICIN64016.2025.10943055 | Conforme |
| 8 | Kang et al., 2024 | 12, 13 | https://dx.doi.org | À vérifier (URL incomplète dans la source) |
| 9 | M. U. Khan et al., 2024 | 4 | 10.1109/TVT.2023.3323313 | Conforme |
| 10 | M. A. Khan et al., 2022 | 3 | 10.1109/JSEN.2022.3171293 | Conforme |
| 11 | Lee et al., 2023 | 8 | 10.1109/ACCESS.2023.3293124 | Conforme |
| 12 | Li, Peng & Yang, 2023 | 9 | 10.1109/ITOEC57671.2023.10291920 | Conforme |
| 13 | McCoy, Rawal & Rawat, 2023 | 9 | 10.1109/IRI58017.2023.00025 | Conforme |
| 14 | McCoy, Rawal, Rawat & Sadler, 2023 | 9 | 10.1109/TITS.2022.3170643 | Conforme |
| 15 | McCoy & Rawat, 2024 | 9 | 10.1109/CogMI62246.2024.00016 | Conforme |
| 16 | Shang et al., 2023 | 3 | 10.1177/17568293231190017 | Conforme |
| 17 | Shukor et al., 2025 | 7 | https://arxiv.org/abs/2504.07951 | Conforme |
| 18 | Sjaardema, Smith & Birch, 2015 | 11 | — | Conforme |
| 19 | Svanström, Alonso-Fernandez & Englund, 2021 | 11 | 10.1016/j.dib.2021.107521 | Conforme |
| 20 | Utebayeva, Ilipbayeva & Matson, 2023 | 3 | 10.3390/drones7010026 | Conforme |
| 21 | Wan et al., 2024 | 3 | 10.1109/WCSP62071.2024.10827393 | Conforme |
| 22 | G. Wang et al., 2025 | 9 | 10.1109/TAES.2024.3446460 | Conforme |
| 23 | P. Wang et al., 2021 | 4 | 10.1109/Radar53847.2021.10028275 | Conforme |
| 24 | Yuan et al., 2024 | 8 | 10.1109/ICRA57147.2024.10610957 | Conforme |

## 6. Contrôles automatiques (détail)

| Élément | Section | Diapositive | Contrôle | Résultat |
|---|---|---|---|---|
| Équation (1) D_KL | §4.2 | 19 | notation D_KL(P∥Q) = Σ P(x) log(P(x)/Q(x)) | OK |
| Équation (2) z-score | §4.3 | 22 | X′ = (X−µ)/σ | OK |
| Tenseur unifié | §4 | 17,22 | torch.Size([800, 1000, 128]) | OK |
| Figure 1 | §4–§6 | 14 | image originale (ou reconstruction SVG) présente + légende | OK |
| Figure 2 (a–d) | §4–§6 | 16 | image originale (ou reconstruction SVG) présente + légende | OK |
| Figure 3 (a–d) | §4–§6 | 18 | image originale (ou reconstruction SVG) présente + légende | OK |
| Figure 4 (a–d) | §4–§6 | 20 | image originale (ou reconstruction SVG) présente + légende | OK |
| Figure 5 | §4–§6 | 23 | image originale (ou reconstruction SVG) présente + légende | OK |
| Figure 6 | §4–§6 | 26 | image originale (ou reconstruction SVG) présente + légende | OK |
| Figure 7 | §4–§6 | 28 | image originale (ou reconstruction SVG) présente + légende | OK |
| Tableau 1 | §3 | 13 | effectifs des 4 modalités (11 valeurs) | OK |
| Tableau 2 | §4 | 15 | formes et réplication (valeurs article) | OK |
| Tableau 3 | §5.2 | 25 | répartition train/val/test | OK |
| Tableau 4 | §6 | 27 | métriques test & coût | OK |
| Résultats d'entraînement | §6 | 26 | époque 37, loss 0.0307, acc 0.9886, best val 0.9600 | OK |
| Matrice de confusion (Fig. 7) | §6 | 28 | matrice 5×5 : diagonale 20/16/34/55/32 ; erreurs 1 (bird→airplane) et 2 (drone→helicopter) | OK |
| Divergence KL (§4.2) | §4.2 | 19,21 | valeurs replication & processed | OK |
| Hyperparamètres (§5.2) | §5.2 | 24 | AdamW 1e−4, wd 1e−2, patience 5/20, 60/20/20, 100 époques | OK |
| Architecture (§5.1) | §5.1 | 23 | d_model 256, 2 couches, 4 têtes, FFN 1024, dropout 0.2, 512 → classes | OK |
| Limitations (§9) | §9 | 33 | texte des limites (brouillard, pluie, clutter, bruit) | OK |
| Perspectives (§8) | §8 | 32 | quatre axes futurs | OK |
| Références (24) | Réf. | 34–36 | les 24 entrées rendues avec DOI/URL | OK |
| Réf. [1] Ahn & Kim, 2021 | Réf. | 9 | citation présente sur les diapositives | OK |
| Réf. [2] Barisic et al., 2022 | Réf. | 8 | citation présente sur les diapositives | OK |
| Réf. [3] Elsayed et al., 2021 | Réf. | 3 | citation présente sur les diapositives | OK |
| Réf. [4] Gao et al., 2023 | Réf. | 4 | citation présente sur les diapositives | OK |
| Réf. [5] Hussain et al., 2024 | Réf. | 4 | citation présente sur les diapositives | OK |
| Réf. [6] Hussein et al., 2020 | Réf. | 3 | citation présente sur les diapositives | OK |
| Réf. [7] Kalafatidis et al., 2025 | Réf. | 8 | citation présente sur les diapositives | OK |
| Réf. [8] Kang et al., 2024 | Réf. | 12, 13 | citation présente sur les diapositives — URL incomplète dans la source (« https://dx.doi.org ») | À vérifier |
| Réf. [9] M. U. Khan et al., 2024 | Réf. | 4 | citation présente sur les diapositives | OK |
| Réf. [10] M. A. Khan et al., 2022 | Réf. | 3 | citation présente sur les diapositives | OK |
| Réf. [11] Lee et al., 2023 | Réf. | 8 | citation présente sur les diapositives | OK |
| Réf. [12] Li, Peng & Yang, 2023 | Réf. | 9 | citation présente sur les diapositives | OK |
| Réf. [13] McCoy, Rawal & Rawat, 2023 | Réf. | 9 | citation présente sur les diapositives | OK |
| Réf. [14] McCoy, Rawal, Rawat & Sadler, 2023 | Réf. | 9 | citation présente sur les diapositives | OK |
| Réf. [15] McCoy & Rawat, 2024 | Réf. | 9 | citation présente sur les diapositives | OK |
| Réf. [16] Shang et al., 2023 | Réf. | 3 | citation présente sur les diapositives | OK |
| Réf. [17] Shukor et al., 2025 | Réf. | 7 | citation présente sur les diapositives | OK |
| Réf. [18] Sjaardema, Smith & Birch, 2015 | Réf. | 11 | citation présente sur les diapositives | OK |
| Réf. [19] Svanström, Alonso-Fernandez & Englund, 2021 | Réf. | 11 | citation présente sur les diapositives | OK |
| Réf. [20] Utebayeva, Ilipbayeva & Matson, 2023 | Réf. | 3 | citation présente sur les diapositives | OK |
| Réf. [21] Wan et al., 2024 | Réf. | 3 | citation présente sur les diapositives | OK |
| Réf. [22] G. Wang et al., 2025 | Réf. | 9 | citation présente sur les diapositives | OK |
| Réf. [23] P. Wang et al., 2021 | Réf. | 4 | citation présente sur les diapositives | OK |
| Réf. [24] Yuan et al., 2024 | Réf. | 8 | citation présente sur les diapositives | OK |

## 7. Points signalés à l'attention du lecteur

- La Figure 6 est reproduite telle quelle ; aucune courbe d'entraînement n'a été reconstruite (seules les valeurs ponctuelles rapportées sont affichées).
- La Figure 7 est reconstruite en SVG à partir des valeurs de l'article (Tableau 3 et §6) : l'image originale reste disponible dans `assets/figures/figure7_confusion_matrix.png`.
- L'article affirme une divergence KL « proche de zéro » ; ceci concerne la comparaison brut/réplique. Les valeurs brut/traité (11.2957 à 2.2214) sont présentées séparément, avec ce commentaire.
- L'URL de la référence Kang et al. (2024) est incomplète dans l'article (« https://dx.doi.org »), reproduite telle quelle.
- Les blocs « Niveau 2 » et « Niveau 3 » sont des ajouts pédagogiques, signalés par le badge « ajout pédagogique ».
- Les schémas animés (pipeline Fig. 1 et tenseur unifié) sont des représentations pédagogiques des étapes décrites dans l'article.
