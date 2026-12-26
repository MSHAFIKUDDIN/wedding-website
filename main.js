/* ==========================================================================
   APP BOOTSTRAPPER
   Initializes all active Nikah invitation modules once DOM is ready.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  if (window.WeddingApp.particles) {
    window.WeddingApp.particles.init();
  }

  if (window.WeddingApp.audio) {
    window.WeddingApp.audio.init();
  }

  if (window.WeddingApp.opening) {
    window.WeddingApp.opening.init();
  }

  if (window.WeddingApp.scratch) {
    window.WeddingApp.scratch.init();
  }

  if (window.WeddingApp.countdown) {
    window.WeddingApp.countdown.init();
  }

  if (window.WeddingApp.venue) {
    window.WeddingApp.venue.init();
  }
});
