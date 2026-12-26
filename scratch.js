/* ==========================================================================
   HEART-SHAPED SCRATCH TO REVEAL MODULE
   Interactive gold-foil heart canvas; transitions title to "Our Forever Begins"
   once scratched open.
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.scratch = (function () {
  let canvas = null;
  let ctx = null;
  let isDrawing = false;
  let isCleared = false;
  let strokeCount = 0;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === 'string') {
      el.textContent = value;
    }
  }

  function paintGoldFoil() {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(rect.width, 280);
    const h = Math.max(rect.height, 260);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#a67c22');
    grad.addColorStop(0.28, '#e3c05c');
    grad.addColorStop(0.52, '#f9ebb9');
    grad.addColorStop(0.76, '#cfa537');
    grad.addColorStop(1, '#98701c');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic diagonal sheen lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    for (let i = -h; i < w + h; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h * 0.65, h);
      ctx.stroke();
    }

    // Foil prompt text centered inside the heart
    ctx.fillStyle = '#06241b';
    ctx.textAlign = 'center';
    ctx.font = '600 13px Cinzel, Georgia, serif';
    ctx.fillText('SCRATCH HERE', w / 2, h * 0.46);

    ctx.font = 'italic 13px Lora, Georgia, serif';
    ctx.fillStyle = 'rgba(6, 36, 27, 0.8)';
    ctx.fillText('Rub gently to reveal', w / 2, h * 0.54);

    isCleared = false;
    strokeCount = 0;
    canvas.classList.remove('is-cleared');
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const point = e.touches && e.touches[0] ? e.touches[0] : e;
    return {
      x: point.clientX - rect.left,
      y: point.clientY - rect.top,
    };
  }

  function eraseAt(pos) {
    if (!ctx || isCleared) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 26, 0, Math.PI * 2);
    ctx.fill();
    strokeCount += 1;

    if (strokeCount % 10 === 0) {
      checkClearedRatio();
    }
  }

  function checkClearedRatio() {
    if (!canvas || !ctx || isCleared) return;
    try {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      const step = 32;
      let total = 0;
      for (let i = 3; i < pixels.length; i += 4 * step) {
        total += 1;
        if (pixels[i] < 40) transparent += 1;
      }
      // Heart fills ~60% of bounding box; 28% transparent pixels means ~46% of heart scratched
      if (total > 0 && transparent / total > 0.28) {
        revealAll();
      }
    } catch (_) {
      /* ignore */
    }
  }

  function revealAll() {
    if (isCleared || !canvas) return;
    isCleared = true;
    canvas.classList.add('is-cleared');

    const cfg = window.WeddingApp.config.scratch;
    if (cfg) {
      setText('scratch-title', cfg.revealedTitle || 'Our Forever Begins');
      if (cfg.revealedSubtitle) {
        setText('scratch-subtitle', cfg.revealedSubtitle);
      }
    }

    if (window.WeddingApp.particles) {
      window.WeddingApp.particles.burst();
    }

    if (window.WeddingApp.audio && window.WeddingApp.audio.showToast) {
      window.WeddingApp.audio.showToast('Our Forever Begins — 21 Aug 2027 • 4:30 PM');
    }
  }

  function bindEvents() {
    if (!canvas) return;

    const start = (e) => {
      isDrawing = true;
      eraseAt(getPos(e));
    };

    const move = (e) => {
      if (!isDrawing) return;
      if (e.cancelable) e.preventDefault();
      eraseAt(getPos(e));
    };

    const end = () => {
      if (!isDrawing) return;
      isDrawing = false;
      checkClearedRatio();
    };

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);

    canvas.addEventListener('touchstart', start, { passive: true });
    canvas.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
  }

  function init() {
    const cfg = window.WeddingApp.config.scratch;
    if (cfg) {
      setText('scratch-title', cfg.title);
      setText('scratch-subtitle', cfg.subtitle);
      setText('scratch-reveal-heading', cfg.revealHeading);
      setText('scratch-reveal-subtext', cfg.revealSubtext);
      setText('scratch-reveal-date', cfg.dateText);
      setText('scratch-reveal-time', cfg.timeText);
      setText('scratch-reveal-venue', cfg.venueText);
    }

    canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d', { willReadFrequently: true });

    paintGoldFoil();
    bindEvents();
  }

  return { init };
})();
