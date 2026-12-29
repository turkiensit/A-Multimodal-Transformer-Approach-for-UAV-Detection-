/* ============================================================
   animations.js — Graphiques Chart.js, matrice de confusion,
   diagrammes SVG animés, compteurs.
   Toutes les valeurs affichées proviennent de l'article :
   Tableaux 1–4, Figure 7 et §4–§6. Aucune donnée fabriquée.
   ============================================================ */
(function () {
  'use strict';

  const INK = '#17222e';
  const NAVY = ['#0e2a47', '#1b4d7c', '#3a7ec2', '#6ba3d8', '#b8860b'];
  const charts = {};

  /* -------- plugin maison : étiquettes de valeurs -------- */
  const valueLabels = {
    id: 'valueLabels',
    afterDatasetsDraw(chart) {
      if (chart.options.plugins && chart.options.plugins.valueLabels === false) return;
      const ctx = chart.ctx;
      const horizontal = chart.options.indexAxis === 'y';
      chart.data.datasets.forEach((ds, di) => {
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden) return;
        meta.data.forEach((el, i) => {
          const v = ds.data[i];
          if (v === null || v === undefined) return;
          const txt = (typeof v === 'number') ? (+v.toFixed(4)).toString() : v;
          ctx.save();
          ctx.fillStyle = INK;
          ctx.font = '700 13px "Segoe UI", Arial, sans-serif';
          if (horizontal) {
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillText(txt, el.x + 6, el.y);
          } else {
            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
            ctx.fillText(txt, el.x, el.y - 4);
          }
          ctx.restore();
        });
      });
    }
  };

  function baseOpts(extra) {
    return Object.assign({
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 1100,
        easing: 'easeOutQuart',
        delay: (ctx) => (ctx.dataIndex || 0) * 160 + (ctx.datasetIndex || 0) * 260
      },
      plugins: {
        legend: { labels: { color: INK, font: { size: 13, family: '"Segoe UI", Arial' } } },
        tooltip: { enabled: true }
      }
    }, extra || {});
  }

  function draw(id, cfg) {
    const cv = document.getElementById(id);
    if (!cv || typeof Chart === 'undefined') return;
    if (charts[id]) { charts[id].destroy(); delete charts[id]; }
    Chart.defaults.color = INK;
    Chart.defaults.font.family = '"Segoe UI", Arial, sans-serif';
    charts[id] = new Chart(cv.getContext('2d'), cfg);
  }

  /* ---------------- Tableau 3 : distribution des classes ---------------- */
  function buildDistribution() {
    draw('chart-distribution', {
      type: 'bar',
      data: {
        labels: ['airplane', 'background', 'bird', 'drone', 'helicopter'],
        datasets: [
          { label: 'Entraînement (Total : 440)', data: [55, 44, 97, 156, 88], backgroundColor: '#1b4d7c' },
          { label: 'Validation (Total : 200)',   data: [25, 20, 44, 71, 40],  backgroundColor: '#6ba3d8' },
          { label: 'Test (Total : 160)',         data: [20, 16, 35, 57, 32],  backgroundColor: '#b8860b' }
        ]
      },
      options: baseOpts({
        scales: {
          x: { ticks: { color: INK, font: { size: 12 } }, grid: { display: false } },
          y: {
            beginAtZero: true, max: 170,
            title: { display: true, text: "Nombre d'échantillons", color: INK },
            ticks: { color: INK }, grid: { color: 'rgba(14,42,71,.08)' }
          }
        }
      }),
      plugins: [valueLabels]
    });
  }

  /* ---------------- Tableau 4 : métriques du jeu de test ---------------- */
  function buildMetrics() {
    draw('chart-metrics', {
      type: 'bar',
      data: {
        labels: ['Test Accuracy', 'Test Recall (Macro Avg)', 'Test Precision (Macro Avg)',
                 'Test F1 Score (Macro Avg)', 'Test Specificity (Macro Avg)'],
        datasets: [{
          label: 'Valeur (0–1)',
          data: [0.9812, 0.9873, 0.9787, 0.9826, 0.9954],
          backgroundColor: ['#1b4d7c', '#1b4d7c', '#1b4d7c', '#1b4d7c', '#b8860b']
        }]
      },
      options: baseOpts({
        indexAxis: 'y',
        scales: {
          x: { min: 0, max: 1.05, title: { display: true, text: 'Valeur de la métrique', color: INK }, ticks: { color: INK }, grid: { color: 'rgba(14,42,71,.08)' } },
          y: { ticks: { color: INK, font: { size: 12 } }, grid: { display: false } }
        },
        plugins: { legend: { display: false } }
      }),
      plugins: [valueLabels]
    });
  }

  /* ---------------- §4.2 : divergences de Kullback-Leibler ---------------- */
  function buildKL() {
    const labels = ['Audio', 'Video IR', 'Video RGB', 'Radar'];
    draw('chart-kl-replication', {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'D_KL (Raw vs Raw Replicated)',
          data: [0.0174, 0.0351, 0.0440, 0.0000],
          backgroundColor: '#1e7d4f'
        }]
      },
      options: baseOpts({
        scales: {
          x: { ticks: { color: INK, font: { size: 11 } }, grid: { display: false } },
          y: { beginAtZero: true, max: 0.06, title: { display: true, text: 'D_KL — proche de 0', color: INK }, ticks: { color: INK }, grid: { color: 'rgba(14,42,71,.08)' } }
        },
        plugins: { legend: { display: false } }
      }),
      plugins: [valueLabels]
    });
    draw('chart-kl-processing', {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'D_KL (Raw vs Processed)',
          data: [11.2957, 3.0393, 5.1509, 2.2214],
          backgroundColor: '#b8860b'
        }]
      },
      options: baseOpts({
        scales: {
          x: { ticks: { color: INK, font: { size: 11 } }, grid: { display: false } },
          y: { beginAtZero: true, max: 12.5, title: { display: true, text: 'D_KL — transformation attendue', color: INK }, ticks: { color: INK }, grid: { color: 'rgba(14,42,71,.08)' } }
        },
        plugins: { legend: { display: false } }
      }),
      plugins: [valueLabels]
    });
  }

  /* ---------------- Tableau 2 : réplication cyclique ---------------- */
  function buildReplication() {
    draw('chart-replication', {
      type: 'bar',
      data: {
        labels: ['Audio', 'RGB Video', 'IR Video', 'Radar'],
        datasets: [
          { label: "Échantillons avant réplication", data: [40, 40, 40, 58], backgroundColor: '#6ba3d8' },
          { label: "Après réplication cyclique (cible)", data: [200, 200, 200, 200], backgroundColor: '#b8860b' }
        ]
      },
      options: baseOpts({
        scales: {
          x: { ticks: { color: INK }, grid: { display: false } },
          y: { beginAtZero: true, max: 230, title: { display: true, text: "Nombre d'échantillons", color: INK }, ticks: { color: INK }, grid: { color: 'rgba(14,42,71,.08)' } }
        }
      }),
      plugins: [valueLabels]
    });
  }

  /* ---------------- Figure 7 : matrice de confusion ---------------- */
  /* Valeurs de l'article (Fig. 7 + §6 + §7) :
     diagonale : airplane 20, background 16, bird 34, drone 55, helicopter 32
     erreurs   : 1 bird→airplane ; 2 drone→helicopter. Effectifs réels (Tableau 3, test) :
     20 / 16 / 35 / 57 / 32 — total 157 correctes / 160. */
  const CONF_CLASSES = ['airplane', 'background', 'bird', 'drone', 'helicopter'];
  const CONF_MATRIX = [
    [20, 0, 0, 0, 0],
    [0, 16, 0, 0, 0],
    [1, 0, 34, 0, 0],
    [0, 0, 0, 55, 2],
    [0, 0, 0, 0, 32]
  ];
  function buildConfusion() {
    const wrap = document.getElementById('confusion-grid');
    if (!wrap) return;
    wrap.innerHTML = '';
    const maxV = 55;
    // entêtes
    wrap.appendChild(cell('corner', 'Réelle \\ Prédite'));
    CONF_CLASSES.forEach(c => wrap.appendChild(cell('head', c)));
    CONF_MATRIX.forEach((row, r) => {
      wrap.appendChild(cell('head rowhead', CONF_CLASSES[r]));
      row.forEach((v, c) => {
        const isDiag = r === c;
        const isErr = v > 0 && !isDiag;
        const div = cell('conf-cell' + (isDiag ? ' diag' : isErr ? ' err' : ' zero'), v === 0 && !isDiag ? '' : String(v));
        if (isDiag) div.style.background = 'rgba(14,42,71,' + (0.16 + 0.74 * (v / maxV)).toFixed(3) + ')';
        if (isDiag && v / maxV > 0.6) div.style.color = '#f4f8fc';
        div.dataset.delay = String((r * 5 + c) * 70);
        wrap.appendChild(div);
      });
    });
    // animation d'apparition
    requestAnimationFrame(() => {
      wrap.querySelectorAll('.conf-cell').forEach((el, i) => {
        el.style.transitionDelay = (el.dataset.delay || 0) + 'ms';
        el.classList.add('shown');
      });
    });
    function cell(cls, txt) {
      const d = document.createElement('div');
      d.className = cls;
      d.textContent = txt;
      return d;
    }
  }

  /* ---------------- Figure 1 : pipeline SVG animé ---------------- */
  function buildPipeline() {
    const host = document.getElementById('pipeline-svg');
    if (!host || host.dataset.built === '1') return;
    host.dataset.built = '1';
    const lanes = [
      { name: 'Audio',    load: 'Chargement .wav (pydub)',  rep: '40 → 200',  feat: 'Spectrogramme Mel + échelle dB', color: '#1b4d7c' },
      { name: 'Video IR', load: 'Chargement .mp4 (cv2)',    rep: '40 → 200',  feat: 'Redim. 128 + aplatissement',     color: '#3a7ec2' },
      { name: 'Video RGB',load: 'Chargement .mp4 (cv2)',    rep: '40 → 200',  feat: 'Redim. 128 + aplatissement',     color: '#6ba3d8' },
      { name: 'Radar',    load: 'Chargement .pkl (pickle)', rep: '58 → 200',  feat: 'Magnitude → STFT → dB',          color: '#b8860b' }
    ];
    const W = 1180, laneH = 74, top = 66, left = 10;
    const colX = [left, left + 250, left + 520, left + 800, left + 985];
    let s = '<svg viewBox="0 0 ' + W + ' ' + (top + lanes.length * laneH + 120) + '" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial">';
    // étapes (colonnes)
    const steps = ['1 · Chargement des données', '2 · Réplication cyclique', '3 · Extraction & standardisation (1000 ts × 128 feat.)', '4 · Tenseurs float32 + Z-score + shuffle stratifié', '5 · Concaténation — fusion précoce'];
    steps.forEach((st, i) => {
      s += '<g data-sg="' + i + '" opacity="0" class="sg"><rect x="' + (colX[i] - 6) + '" y="' + (top - 40) + '" width="' + (i === 2 ? 262 : i === 3 ? 172 : 150) + '" height="30" rx="6" fill="#0e2a47"/><text x="' + (colX[i] + (i === 2 ? 125 : i === 3 ? 80 : 69)) + '" y="' + (top - 20) + '" fill="#f4f8fc" font-size="12.5" text-anchor="middle" font-weight="600">' + st + '</text></g>';
    });
    lanes.forEach((ln, r) => {
      const y = top + r * laneH;
      // bande de lane
      s += '<g data-sg="0" class="sg" opacity="0">';
      s += '<rect x="' + colX[0] + '" y="' + y + '" width="196" height="52" rx="8" fill="' + ln.color + '"/>';
      s += '<text x="' + (colX[0] + 98) + '" y="' + (y + 21) + '" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">' + ln.name + '</text>';
      s += '<text x="' + (colX[0] + 98) + '" y="' + (y + 39) + '" fill="#eef3f9" font-size="11" text-anchor="middle">' + ln.load + '</text>';
      s += '</g>';
      // réplication
      s += '<g data-sg="1" class="sg" opacity="0">';
      s += '<line x1="' + (colX[0] + 196) + '" y1="' + (y + 26) + '" x2="' + (colX[1] + 4) + '" y2="' + (y + 26) + '" stroke="#9db1c6" stroke-width="2" marker-end="url(#arr)"/>';
      s += '<rect x="' + colX[1] + '" y="' + y + '" width="120" height="52" rx="8" fill="#f2f6fb" stroke="' + ln.color + '" stroke-width="1.6"/>';
      s += '<text x="' + (colX[1] + 60) + '" y="' + (y + 21) + '" fill="#0e2a47" font-size="13" font-weight="700" text-anchor="middle">Réplication</text>';
      s += '<text x="' + (colX[1] + 60) + '" y="' + (y + 39) + '" fill="#3c4a58" font-size="11.5" text-anchor="middle" font-family="Consolas, monospace">' + ln.rep + '</text>';
      s += '</g>';
      // extraction
      s += '<g data-sg="2" class="sg" opacity="0">';
      s += '<line x1="' + (colX[1] + 120) + '" y1="' + (y + 26) + '" x2="' + (colX[2] + 4) + '" y2="' + (y + 26) + '" stroke="#9db1c6" stroke-width="2" marker-end="url(#arr)"/>';
      s += '<rect x="' + colX[2] + '" y="' + y + '" width="238" height="52" rx="8" fill="#f2f6fb" stroke="' + ln.color + '" stroke-width="1.6"/>';
      s += '<text x="' + (colX[2] + 119) + '" y="' + (y + 21) + '" fill="#0e2a47" font-size="12" font-weight="700" text-anchor="middle">' + ln.feat + '</text>';
      s += '<text x="' + (colX[2] + 119) + '" y="' + (y + 39) + '" fill="#3c4a58" font-size="11.5" text-anchor="middle" font-family="Consolas, monospace">1000 ts × 128 feat.</text>';
      s += '</g>';
      // connecteur vertical vers étape 4
      s += '<g data-sg="3" class="sg" opacity="0">';
      s += '<line x1="' + (colX[2] + 238) + '" y1="' + (y + 26) + '" x2="' + (colX[3] + 2) + '" y2="' + (y + 26) + '" stroke="#9db1c6" stroke-width="2" marker-end="url(#arr)"/>';
      s += '</g>';
    });
    const midY = top + lanes.length * laneH + 8;
    // bloc z-score / float32 / shuffle
    s += '<g data-sg="3" class="sg" opacity="0">';
    s += '<rect x="' + colX[3] + '" y="' + (top - 6) + '" width="152" height="' + (lanes.length * laneH - 8) + '" rx="10" fill="#0e2a47"/>';
    s += '<text x="' + (colX[3] + 76) + '" y="' + (top + 24) + '" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle">Tenseurs float32</text>';
    s += '<text x="' + (colX[3] + 76) + '" y="' + (top + 46) + '" fill="#cfe0f2" font-size="11.5" text-anchor="middle">Z-score (Éq. 2)</text>';
    s += '<text x="' + (colX[3] + 76) + '" y="' + (top + 68) + '" fill="#cfe0f2" font-size="11.5" text-anchor="middle">μ → 0 ; σ → 1</text>';
    s += '<text x="' + (colX[3] + 76) + '" y="' + (top + 92) + '" fill="#cfe0f2" font-size="11.5" text-anchor="middle">Shuffle stratifié</text>';
    s += '</g>';
    // fusion finale
    s += '<g data-sg="4" class="sg" opacity="0">';
    s += '<line x1="' + (colX[3] + 152) + '" y1="' + (top + (lanes.length * laneH - 8) / 2 - 6) + '" x2="' + (colX[4] - 2) + '" y2="' + (top + (lanes.length * laneH - 8) / 2 - 6) + '" stroke="#b8860b" stroke-width="3" marker-end="url(#arrG)"/>';
    s += '<rect x="' + colX[4] + '" y="' + (top + 30) + '" width="180" height="110" rx="12" fill="#b8860b"/>';
    s += '<text x="' + (colX[4] + 90) + '" y="' + (top + 62) + '" fill="#10233c" font-size="13" font-weight="800" text-anchor="middle">Tenseur unifié</text>';
    s += '<text x="' + (colX[4] + 90) + '" y="' + (top + 92) + '" fill="#10233c" font-size="15" font-weight="800" text-anchor="middle" font-family="Consolas, monospace">(800, 1000, 128)</text>';
    s += '<text x="' + (colX[4] + 90) + '" y="' + (top + 116) + '" fill="#3d2f05" font-size="11" text-anchor="middle">modality-agnostic</text>';
    s += '</g>';
    s += '<defs>';
    s += '<marker id="arr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#9db1c6"/></marker>';
    s += '<marker id="arrG" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#b8860b"/></marker>';
    s += '</defs></svg>';
    host.innerHTML = s;
  }

  /* ---------------- Figure 5 : architecture SVG animée ---------------- */
  function buildArchitecture() {
    const host = document.getElementById('archi-svg');
    if (!host || host.dataset.built === '1') return;
    host.dataset.built = '1';
    const W = 560, boxH = 44, gap = 12, top = 8;
    const boxes = [
      { t: 'Entrée unifiée', d: '(batch, 1000, 128) — audio + IR + RGB + radar', c: '#0e2a47' },
      { t: 'Input Projection', d: 'Linear → d_model = 256', c: '#143a5f' },
      { t: 'Positional Encoding', d: 'sinusoïdal · max_len = 1000', c: '#1b4d7c' },
      { t: 'Transformer Encoder × 2', d: 'MHSA 4 têtes · FFN 1024 · GELU · Dropout 0.2', c: '#24619c' },
      { t: 'Agrégation', d: 'mean pooling sur la dimension séquence (dim=1)', c: '#3a7ec2' },
      { t: 'LayerNorm', d: 'stabilisation des activations', c: '#4f8fc7' },
      { t: 'Classifier Head', d: 'Linear 256→512 · GELU · Dropout 0.2 · Linear 512→5', c: '#b8860b' },
      { t: 'Logits → classe prédite', d: 'airplane · background · bird · drone · helicopter', c: '#8a6a08' }
    ];
    let s = '<svg viewBox="0 0 ' + W + ' ' + (top + boxes.length * (boxH + gap) + 8) + '" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial">';
    boxes.forEach((b, i) => {
      const y = top + i * (boxH + gap);
      s += '<g data-sg="' + i + '" class="sg" opacity="0">';
      if (i > 0) s += '<line x1="' + (W / 2) + '" y1="' + (y - gap) + '" x2="' + (W / 2) + '" y2="' + y + '" stroke="#9db1c6" stroke-width="2" marker-end="url(#arrA)"/>';
      s += '<rect x="30" y="' + y + '" width="' + (W - 60) + '" height="' + boxH + '" rx="9" fill="' + b.c + '"/>';
      s += '<text x="' + (W / 2) + '" y="' + (y + 18) + '" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">' + b.t + '</text>';
      s += '<text x="' + (W / 2) + '" y="' + (y + 34) + '" fill="' + (i === 6 || i === 7 ? '#4a3a05' : '#d7e4f2') + '" font-size="11.5" text-anchor="middle">' + b.d + '</text>';
      s += '</g>';
    });
    s += '<defs><marker id="arrA" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#9db1c6"/></marker></defs>';
    s += '</svg>';
    host.innerHTML = s;
  }

  /* ---------------- pilotage des étapes via fragments ---------------- */
  function activateSteps(slideEl, n) {
    slideEl.querySelectorAll('[data-sg]').forEach(g => {
      const idx = parseInt(g.getAttribute('data-sg'), 10);
      if (idx <= n) {
        g.style.opacity = '1';
        g.style.transition = 'opacity .45s ease';
      }
    });
  }
  function resetSteps(slideEl) {
    slideEl.querySelectorAll('[data-sg]').forEach(g => { g.style.opacity = '0'; });
  }

  /* ---------------- compteurs ---------------- */
  function runCounters(slideEl) {
    slideEl.querySelectorAll('.counter').forEach(elc => {
      if (elc.dataset.done === '1') return;
      elc.dataset.done = '1';
      const target = parseFloat(elc.dataset.target);
      const dec = parseInt(elc.dataset.decimals || '2', 10);
      const dur = parseInt(elc.dataset.dur || '1500', 10);
      const t0 = performance.now();
      function tick(t) {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        elc.textContent = (target * e).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
        else elc.textContent = target.toFixed(dec);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------------- pilotage par diapositive ---------------- */
  function onSlideChanged(slideEl) {
    if (!slideEl) return;
    const id = slideEl.id || '';
    if (id === 'table3') buildDistribution();
    if (id === 'results-test') buildMetrics();
    if (id === 'klval' || id === 'klproc') buildKL();
    if (id === 'table2') buildReplication();
    if (id === 'confusion') buildConfusion();
    if (id === 'fusion') buildPipeline();
    if (id === 'architecture') buildArchitecture();
    runCounters(slideEl);
  }

  function replaySlide() {
    const slideEl = Reveal.getCurrentSlide();
    if (!slideEl) return;
    // réinitialiser les fragments de la diapositive (f = -1 → tous masqués)
    const idx = Reveal.getIndices();
    Reveal.slide(idx.h, idx.v, -1);
    resetSteps(slideEl);
    // reconstruire les visuels de la diapositive
    const id = slideEl.id || '';
    const chartIds = { table3: 'chart-distribution', 'results-test': 'chart-metrics', klval: ['chart-kl-replication', 'chart-kl-processing'], klproc: ['chart-kl-replication', 'chart-kl-processing'] };
    if (chartIds[id]) {
      const ids = Array.isArray(chartIds[id]) ? chartIds[id] : [chartIds[id]];
      ids.forEach(cid => { if (charts[cid]) { charts[cid].destroy(); delete charts[cid]; } });
    }
    if (id === 'confusion') document.getElementById('confusion-grid').innerHTML = '';
    if (id === 'fusion' || id === 'architecture') {
      const host = slideEl.querySelector('#pipeline-svg, #archi-svg');
      if (host) { host.dataset.built = '0'; host.innerHTML = ''; }
    }
    slideEl.querySelectorAll('.counter').forEach(c => { c.dataset.done = '0'; c.textContent = (0).toFixed(parseInt(c.dataset.decimals || '2', 10)); });
    setTimeout(() => onSlideChanged(slideEl), 80);
  }

  window.DeckAnim = { onSlideChanged, replaySlide, resetSteps, activateSteps };
})();
