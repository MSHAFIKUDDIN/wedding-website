/* ==========================================================================
   VENUE & CELEBRATIONS LOCATION MODULE
   Hydrates Nikah & Reception addresses, copy buttons, and lazy map embeds.
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.venue = (function () {
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === 'string') {
      el.textContent = value;
    }
  }

  function copyAddress(text) {
    if (!text) return;

    const notify = () => {
      if (window.WeddingApp.audio && window.WeddingApp.audio.showToast) {
        window.WeddingApp.audio.showToast('Venue address copied to clipboard');
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(notify).catch(notify);
      return;
    }

    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'absolute';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      notify();
    } catch (_) {
      /* ignore */
    }
    document.body.removeChild(temp);
  }

  function setupSection(prefix, cfg) {
    if (!cfg) return;

    setText(`${prefix}-eyebrow`, cfg.eyebrow);
    setText(`${prefix}-title`, cfg.title);
    setText(`${prefix}-date`, cfg.dateLabel);
    setText(`${prefix}-time`, cfg.timeLabel);
    setText(`${prefix}-date-short`, cfg.dateShort);
    setText(`${prefix}-venue-name`, cfg.venueName);
    setText(`${prefix}-address`, cfg.address);
    setText(`${prefix}-map-title`, cfg.venueName);
    setText(`${prefix}-map-city`, cfg.city);

    const dirBtn = document.getElementById(`${prefix}-directions-btn`);
    if (dirBtn && cfg.mapsUrl) dirBtn.href = cfg.mapsUrl;

    const copyBtn = document.getElementById(`${prefix}-copy-btn`);
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        copyAddress(`${cfg.venueName}, ${cfg.address}`);
      });
    }

    const iframe = document.getElementById(`${prefix}-map-iframe`);
    const loadBtn = document.getElementById(`${prefix}-load-map-btn`);
    if (loadBtn && iframe && cfg.mapEmbedUrl) {
      loadBtn.addEventListener('click', () => {
        iframe.src = cfg.mapEmbedUrl;
        iframe.classList.add('is-ready');
      });
    }

    // Celebrations summary card bindings
    setText(`celeb-${prefix}-date`, cfg.dateLabel);
    setText(`celeb-${prefix}-time`, cfg.timeLabel);
    setText(`celeb-${prefix}-venue`, `${cfg.venueName}, ${cfg.city}`);
    const celebDir = document.getElementById(`celeb-${prefix}-dir`);
    if (celebDir && cfg.mapsUrl) celebDir.href = cfg.mapsUrl;
  }

  function init() {
    const cfg = window.WeddingApp.config;
    setupSection('nikah', cfg.nikah);
    setupSection('reception', cfg.reception);
  }

  return { init };
})();
