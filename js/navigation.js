/* ============================================================
   navigation.js — Commandes, sommaire interactif, plein écran,
   niveaux de lecture, raccourcis clavier.
   Présentation académique — arXiv:2511.15312 [cs.CV]
   ============================================================ */
(function () {
  'use strict';

  // Sommaire construit depuis le DOM : chaque <section> porte data-toc="Libellé".
  let TOC = [];

  const LEVELS = ['N1 · Fidèle', 'N2 · Explication', 'N3 · Interprétation'];
  let level = 1;

  function el(id) { return document.getElementById(id); }

  /* navigation directe vers une diapositive par son identifiant (Reveal 4.6 n'a pas navigateById) */
  function goToId(id) {
    const slides = Reveal.getSlides();
    const idx = slides.findIndex(s => s.id === id);
    if (idx >= 0) {
      const h = Reveal.getIndices(slides[idx]);
      Reveal.slide(h.h, h.v || 0, 0);
    }
  }

  /* ---------- toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    const t = el('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- niveaux de lecture ---------- */
  function setLevel(n) {
    level = n;
    document.body.setAttribute('data-level', String(n));
    el('level-indicator').textContent = LEVELS[n - 1];
    toast('Niveau de lecture : ' + LEVELS[n - 1]);
    try { Reveal.layout(); } catch (e) { /* no-op */ }
  }
  function cycleLevel() { setLevel(level === 3 ? 1 : level + 1); }

  /* ---------- sommaire ---------- */
  function buildToc() {
    const grid = el('toc-grid');
    grid.innerHTML = '';
    TOC = Array.from(document.querySelectorAll('.slides > section[data-toc]')).map((sec, i) => ({
      n: i + 1, t: sec.getAttribute('data-toc'), s: sec.id
    }));
    TOC.forEach(item => {
      const div = document.createElement('div');
      div.className = 'toc-item';
      div.innerHTML = '<span class="n">' + String(item.n).padStart(2, '0') + '</span><span class="t">' + item.t + '</span>';
      div.addEventListener('click', () => {
        closeToc();
        goToId(item.s);
      });
      grid.appendChild(div);
    });
  }
  function openToc() { el('toc-overlay').classList.add('open'); }
  function closeToc() { el('toc-overlay').classList.remove('open'); }

  /* ---------- aide ---------- */
  function toggleHelp() { el('help-overlay').classList.toggle('open'); }
  function closeHelp() { el('help-overlay').classList.remove('open'); }

  /* ---------- plein écran ---------- */
  function toggleFullscreen() {
    const d = document.documentElement;
    if (!document.fullscreenElement) {
      (d.requestFullscreen || d.webkitRequestFullscreen || function () {}).call(d);
    } else {
      (document.exitFullscreen || document.webkitExitFullscreen || function () {}).call(document);
    }
  }

  /* ---------- compteur ---------- */
  function updateCounter() {
    const total = Reveal.getTotalSlides();
    const cur = Reveal.getIndices().h + (Reveal.isVerticalSlide() ? Reveal.getIndices().v + 1 : 1) + 1;
    // comptage linéaire simple : position horizontale + fragments ignorés
    const flat = Reveal.getSlidePastCount() + 1;
    el('slide-counter').textContent = 'Diapositive ' + Math.min(flat, total) + ' / ' + total;
  }

  /* ---------- raccourcis clavier ---------- */
  function bindKeys() {
    Reveal.addKeyBinding({ keyCode: 84, key: 'T', description: 'Sommaire interactif' }, openToc);
    Reveal.addKeyBinding({ keyCode: 76, key: 'L', description: 'Changer le niveau de lecture' }, cycleLevel);
    Reveal.addKeyBinding({ keyCode: 80, key: 'P', description: 'Lecture automatique / pause' }, () => window.DeckPlayer && window.DeckPlayer.toggle());
    Reveal.addKeyBinding({ keyCode: 82, key: 'R', description: "Rejouer l'animation de la diapositive" }, () => window.DeckPlayer && window.DeckPlayer.replaySlide());
    Reveal.addKeyBinding({ keyCode: 70, key: 'F', description: 'Plein écran' }, toggleFullscreen);
    Reveal.addKeyBinding({ keyCode: 72, key: 'H', description: 'Aide / raccourcis' }, toggleHelp);
  }

  /* ---------- initialisation ---------- */
  function init() {
    buildToc();

    el('btn-prev').addEventListener('click', () => { window.DeckPlayer && window.DeckUserPause(); Reveal.prev(); });
    el('btn-next').addEventListener('click', () => { window.DeckUserPause && window.DeckUserPause(); Reveal.next(); });
    el('btn-play').addEventListener('click', () => window.DeckPlayer && window.DeckPlayer.toggle());
    el('btn-replay').addEventListener('click', () => window.DeckPlayer && window.DeckPlayer.replaySlide());
    el('btn-fullscreen').addEventListener('click', toggleFullscreen);
    el('btn-toc').addEventListener('click', () => el('toc-overlay').classList.contains('open') ? closeToc() : openToc());
    el('btn-help').addEventListener('click', toggleHelp);
    el('btn-level').addEventListener('click', cycleLevel);
    el('toc-close').addEventListener('click', closeToc);
    el('help-close').addEventListener('click', closeHelp);

    el('toc-overlay').addEventListener('click', (e) => { if (e.target.id === 'toc-overlay') closeToc(); });
    el('help-overlay').addEventListener('click', (e) => { if (e.target.id === 'help-overlay') closeHelp(); });

    bindKeys();
    setLevel(1);
    Reveal.addEventListener('slidechanged', updateCounter);
    Reveal.addEventListener('ready', updateCounter);
    updateCounter();
  }

  window.DeckNav = {
    init, goToId, toast, openToc, closeToc, toggleHelp, setLevel, cycleLevel,
    toggleFullscreen
  };
})();
