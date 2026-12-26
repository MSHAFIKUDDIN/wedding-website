/* ==========================================================================
   ISLAMIC GEOMETRIC HALO & GOLDEN STARDUST PARTICLES
   Generates an 8-point geometric star halo + DPR-aware golden dust canvas.
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.particles = (function () {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let dust = [];
  let bursts = [];

  const GOLD_PALETTE = [
    'rgba(249, 236, 192, ',
    'rgba(212, 175, 55, ',
    'rgba(235, 202, 118, ',
    'rgba(255, 248, 224, ',
  ];

  function populateGeometricHalo() {
    const svg = document.getElementById('mandala-halo');
    if (!svg) return;

    const ns = 'http://www.w3.org/2000/svg';
    const group = document.createElementNS(ns, 'g');

    // Classic Rub el Hizb inspired layered rotated squares (8-point Islamic star)
    const radii = [168, 134];
    radii.forEach((r, idx) => {
      const size = r * Math.SQRT2;
      const offset = 200 - size / 2;

      [0, 45].forEach((rot) => {
        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', String(offset));
        rect.setAttribute('y', String(offset));
        rect.setAttribute('width', String(size));
        rect.setAttribute('height', String(size));
        rect.setAttribute('transform', `rotate(${rot} 200 200)`);
        rect.setAttribute('stroke', 'currentColor');
        rect.setAttribute('stroke-width', idx === 0 ? '0.95' : '0.7');
        rect.setAttribute('fill', 'none');
        group.appendChild(rect);
      });
    });

    // 16 subtle geometric ray markers around outer ring
    for (let i = 0; i < 16; i++) {
      const angle = (360 / 16) * i;
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('transform', `rotate(${angle} 200 200)`);

      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', '200');
      dot.setAttribute('cy', '14');
      dot.setAttribute('r', i % 2 === 0 ? '2.4' : '1.4');
      dot.setAttribute('fill', 'currentColor');
      g.appendChild(dot);

      const arch = document.createElementNS(ns, 'path');
      arch.setAttribute(
        'd',
        'M200 22 L207 40 L200 50 L193 40 Z'
      );
      arch.setAttribute('stroke', 'currentColor');
      arch.setAttribute('stroke-width', '0.7');
      arch.setAttribute('fill', 'currentColor');
      arch.setAttribute('fill-opacity', '0.08');
      g.appendChild(arch);

      group.appendChild(g);
    }

    svg.appendChild(group);
  }

  function resize() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createDustParticle(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 40,
      radius: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.34 + 0.12),
      alpha: Math.random() * 0.55 + 0.18,
      twinkleSpeed: Math.random() * 0.024 + 0.008,
      phase: Math.random() * Math.PI * 2,
      color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
    };
  }

  function seedDust() {
    const count = Math.min(Math.max(Math.floor((width * height) / 22000), 28), 64);
    dust = [];
    for (let i = 0; i < count; i++) {
      dust.push(createDustParticle(true));
    }
  }

  function burst() {
    if (!canvas || prefersReducedMotion) return;
    const originX = width / 2;
    const originY = height / 2;
    const count = width < 640 ? 48 : 74;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.8;
      const isDiamond = i % 3 === 0;
      bursts.push({
        x: originX + (Math.random() - 0.5) * 36,
        y: originY + (Math.random() - 0.5) * 36,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        gravity: isDiamond ? 0.05 : 0.07,
        drag: 0.982,
        size: isDiamond ? Math.random() * 4 + 3.2 : Math.random() * 2.6 + 1.2,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.1,
        alpha: 1,
        decay: Math.random() * 0.008 + 0.009,
        isDiamond,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
      });
    }
  }

  function render() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < dust.length; i++) {
      const p = dust[i];
      p.x += p.vx;
      p.y += p.vy;
      p.phase += p.twinkleSpeed;

      if (p.y < -20 || p.x < -20 || p.x > width + 20) {
        dust[i] = createDustParticle(false);
        continue;
      }

      const currentAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color}${currentAlpha.toFixed(3)})`;
      ctx.fill();
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.vx *= b.drag;
      b.vy *= b.drag;
      b.vy += b.gravity;
      b.x += b.vx;
      b.y += b.vy;
      b.rotation += b.spin;
      b.alpha -= b.decay;

      if (b.alpha <= 0.01) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rotation);
      ctx.fillStyle = `${b.color}${b.alpha.toFixed(3)})`;

      if (b.isDiamond) {
        ctx.beginPath();
        ctx.moveTo(0, -b.size);
        ctx.lineTo(b.size * 0.65, 0);
        ctx.lineTo(0, b.size);
        ctx.lineTo(-b.size * 0.65, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, b.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    window.requestAnimationFrame(render);
  }

  function init() {
    populateGeometricHalo();
    canvas = document.getElementById('particles-canvas');
    if (!canvas || prefersReducedMotion) return;

    ctx = canvas.getContext('2d');
    if (!ctx) return;

    resize();
    seedDust();
    render();

    window.addEventListener('resize', () => {
      resize();
      seedDust();
    });
  }

  return { init, burst };
})();
