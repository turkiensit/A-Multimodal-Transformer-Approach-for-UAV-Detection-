/* ============================================================
   presentation.js — Initialisation de Reveal.js, moteur de
   lecture automatique (fragments + diapositives), niveaux.
   Présentation académique — arXiv:2511.15312 [cs.CV]
   ============================================================ */
(function () {
  'use strict';

  /* ---------- moteur de lecture automatique ---------- */
  const Player = {
    playing: false,
    timer: null,
    fragDelay: 1600,   // délai entre fragments (ms)
    dwell: 3200,       // délai sur diapositive sans fragment restant (ms)

    _clear() { if (this.timer) { clearTimeout(this.timer); this.timer = null; } },

    _schedule(fn, ms) { this.timer = setTimeout(() => { if (this.playing) fn.call(this); }, ms); },

    step() {
      if (!this.playing) return;
      const cur = Reveal.getCurrentSlide();
      const frags = cur ? Array.from(cur.querySelectorAll('.fragment')) : [];
      const anyHidden = frags.some(f => !f.classList.contains('visible'));
      if (anyHidden) {
        Reveal.nextFragment ? Reveal.nextFragment() : Reveal.next();
        this._schedule(this.step, this._fragDelay());
      } else {
        this._schedule(this.advance, this._dwell());
      }
    },

    _fragDelay() {
      const s = Reveal.getCurrentSlide();
      return s && s.hasAttribute('data-frag-delay') ? parseInt(s.getAttribute('data-frag-delay'), 10) : this.fragDelay;
    },
    _dwell() {
      const s = Reveal.getCurrentSlide();
      return s && s.hasAttribute('data-dwell') ? parseInt(s.getAttribute('data-dwell'), 10) : this.dwell;
    },

    advance() {
      if (!this.playing) return;
      if (Reveal.isLastSlide()) { this.stop(); if (window.DeckNav) DeckNav.toast('Fin de la présentation'); return; }
      Reveal.next();
      this._schedule(this.step, 700);
    },

    start() {
      if (this.playing) return;
      this.playing = true;
      document.getElementById('btn-play').classList.add('active');
      document.getElementById('btn-play').textContent = '⏸';
      if (window.DeckNav) DeckNav.toast('▶ Lecture automatique (P pour pause)');
      this._schedule(this.step, 500);
    },

    stop() {
      this.playing = false;
      this._clear();
      const b = document.getElementById('btn-play');
      if (b) { b.classList.remove('active'); b.textContent = '▶'; }
    },

    toggle() { this.playing ? (this.stop(), window.DeckNav && DeckNav.toast('⏸ Pause')) : this.start(); },

    replaySlide() {
      const wasPlaying = this.playing;
      this.stop();
      if (window.DeckAnim) DeckAnim.replaySlide();
      if (window.DeckNav) DeckNav.toast('↻ Animation relancée');
      if (wasPlaying) this._schedule(() => { this.step(); }, 1200);
    }
  };

  /* pause propre quand l'utilisateur navigue manuellement */
  window.DeckUserPause = function () {
    if (Player.playing) { Player.stop(); if (window.DeckNav) DeckNav.toast('⏸ Lecture automatique en pause'); }
  };

  window.DeckPlayer = Player;

  /* ---------- configuration Reveal ---------- */
  function start() {
    Reveal.initialize({
      hash: true,
      hashOneBasedIndex: true,
      respondToHashChanges: true,
      controls: false,
      progress: false,
      slideNumber: false,
      history: true,
      keyboard: true,
      overview: true,
      touch: true,
      center: false,
      loop: false,
      embedded: false,
      help: false,
      showNotes: false,
      autoAnimate: true,
      autoAnimateDuration: 0.6,
      transition: 'fade',
      transitionSpeed: 'default',
      backgroundTransition: 'fade',
      fragments: true,
      fragmentInURL: true,
      width: 1280,
      height: 720,
      margin: 0.035,
      minScale: 0.2,
      maxScale: 2.0,
      viewDistance: 3,
      mobileViewDistance: 2
    }).then(() => {
      if (window.DeckNav) DeckNav.init();

      Reveal.addEventListener('slidechanged', (ev) => {
        if (window.DeckAnim) DeckAnim.onSlideChanged(ev.currentSlide);
        if (window.DeckNav) { /* compteur mis à jour par DeckNav */ }
      });

      // activation des étapes SVG pilotées par fragments
      Reveal.addEventListener('fragmentshown', (ev) => {
        const slide = Reveal.getCurrentSlide();
        const stepEl = ev.fragment && ev.fragment.closest ? ev.fragment.closest('[data-step]') : null;
        if (slide && stepEl && window.DeckAnim) {
          const n = parseInt(stepEl.getAttribute('data-step'), 10);
          DeckAnim.activateSteps(slide, isNaN(n) ? 0 : n);
        }
      });
      Reveal.addEventListener('fragmenthidden', (ev) => {
        const slide = Reveal.getCurrentSlide();
        const stepEl = ev.fragment && ev.fragment.closest ? ev.fragment.closest('[data-step]') : null;
        if (slide && stepEl && window.DeckAnim) {
          const n = parseInt(stepEl.getAttribute('data-step'), 10);
          if (!isNaN(n)) DeckAnim.resetSteps(slide);
        }
      });

      // première diapositive
      if (window.DeckAnim) DeckAnim.onSlideChanged(Reveal.getCurrentSlide());

      // recalage du rendu après MathJax
      if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
        MathJax.startup.promise.then(() => { try { Reveal.layout(); } catch (e) {} });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
