'use strict';
// Playback is always visitor-initiated; returning to the page never resumes it.
document.querySelectorAll('#history video').forEach(video => {
  const pause = () => video.pause();
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', pause);
});
