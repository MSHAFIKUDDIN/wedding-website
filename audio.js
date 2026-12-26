/* ==========================================================================
   BACKGROUND MUSIC CONTROLLER
   Autoplay-safe HTML5 audio player with gentle fade-in & graceful fallback.
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.audio = (function () {
  let audioEl = null;
  let toggleBtn = null;
  let toastEl = null;
  let toastTimer = null;
  let fadeTimer = null;
  let isPlaying = false;
  let missingFileNotified = false;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3600);
  }

  function updateUI(playing) {
    isPlaying = playing;
    if (!toggleBtn) return;
    toggleBtn.classList.toggle('is-playing', playing);
    toggleBtn.setAttribute('aria-pressed', String(playing));
    toggleBtn.setAttribute(
      'aria-label',
      playing ? 'Mute background music' : 'Play background music'
    );
  }

  function fadeIn(targetVolume, durationMs) {
    if (!audioEl) return;
    window.clearInterval(fadeTimer);
    audioEl.volume = 0;
    const steps = 24;
    const stepTime = Math.max(durationMs / steps, 25);
    const increment = targetVolume / steps;

    fadeTimer = window.setInterval(() => {
      if (!audioEl || audioEl.paused) {
        window.clearInterval(fadeTimer);
        return;
      }
      const next = Math.min(audioEl.volume + increment, targetVolume);
      audioEl.volume = next;
      if (next >= targetVolume) {
        window.clearInterval(fadeTimer);
      }
    }, stepTime);
  }

  function play(options) {
    const opts = options || {};
    const cfg = window.WeddingApp.config.audio;
    if (!audioEl) return Promise.resolve(false);

    if (!audioEl.getAttribute('src')) {
      audioEl.setAttribute('src', cfg.src);
    }

    audioEl.volume = cfg.targetVolume;

    return audioEl
      .play()
      .then(() => {
        updateUI(true);
        return true;
      })
      .catch(() => {
        updateUI(false);
        if (!missingFileNotified) {
          missingFileNotified = true;
          showToast('Add your Nasheed MP3 at assets/audio/wedding-theme.mp3');
        }
        return false;
      });
  }

  function pause() {
    window.clearInterval(fadeTimer);
    if (audioEl) {
      audioEl.pause();
    }
    updateUI(false);
  }

  function toggle() {
    if (isPlaying) {
      pause();
    } else {
      play({ userInitiated: true });
    }
  }

  function init() {
    audioEl = document.getElementById('bg-music');
    toggleBtn = document.getElementById('audio-toggle-btn');
    toastEl = document.getElementById('app-toast');

    if (!toggleBtn) return;

    // Configure source lazily so initial mobile load stays instant
    const cfg = window.WeddingApp.config.audio;
    if (audioEl && cfg.src) {
      audioEl.setAttribute('src', cfg.src);
    }

    toggleBtn.addEventListener('click', toggle);
  }

  return { init, play, pause, toggle, showToast };
})();
