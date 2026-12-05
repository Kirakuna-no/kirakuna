'use strict';
document.querySelectorAll('.timeline').forEach(timeline => {
  const eras = [...timeline.querySelectorAll('.era')];
  const steps = [...timeline.querySelectorAll('[data-step]')];
  const play = timeline.querySelector('.play');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer = null;
  function show(index) {
    current = index;
    eras.forEach((era, i) => { era.hidden = i !== current; });
    steps.forEach((step, i) => step.setAttribute('aria-pressed', String(i === current)));
  }
  function pause() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    play.textContent = timeline.dataset.play;
    play.setAttribute('aria-pressed', 'false');
  }
  function preferences() {
    pause();
    play.disabled = motion.matches;
  }
  steps.forEach((step, i) => step.addEventListener('click', () => { pause(); show(i); }));
  play.addEventListener('click', () => {
    if (timer !== null) { pause(); return; }
    if (motion.matches || document.hidden) return;
    play.textContent = timeline.dataset.pause;
    play.setAttribute('aria-pressed', 'true');
    timer = window.setInterval(() => show((current + 1) % eras.length), 4500);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', pause);
  motion.addEventListener('change', preferences);
  timeline.classList.add('enhanced');
  timeline.querySelector('.timeline-controls').hidden = false;
  show(0);
  preferences();
});
