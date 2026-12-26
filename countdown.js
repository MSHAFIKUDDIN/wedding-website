/* ==========================================================================
   COUNTDOWN & SAVE THE DATE MODULE
   Live second-by-second countdown to the Nikah (21 Aug 2027, 4:30 PM).
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.countdown = (function () {
  let timerId = null;

  function pad(value) {
    return String(Math.max(0, value)).padStart(2, '0');
  }

  function escapeICS(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function downloadICS(calendarCfg) {
    if (!calendarCfg) return;
    const { title, location, description, startUTC, endUTC, filename } =
      calendarCfg;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Digital Nikah Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@nikah-invite`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${startUTC}`,
      `DTEND:${endUTC}`,
      `SUMMARY:${escapeICS(title)}`,
      `LOCATION:${escapeICS(location)}`,
      `DESCRIPTION:${escapeICS(description)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], {
      type: 'text/calendar;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || 'nikah.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (window.WeddingApp.audio && window.WeddingApp.audio.showToast) {
      window.WeddingApp.audio.showToast(`Saved ${title} to calendar`);
    }
  }

  function init() {
    const { nikah, reception } = window.WeddingApp.config;
    if (!nikah) return;

    const targetTime = new Date(nikah.targetISO).getTime();
    const grid = document.getElementById('nikah-cd-grid');
    const completeMsg = document.getElementById('nikah-cd-complete');
    const dEl = document.getElementById('nikah-cd-days');
    const hEl = document.getElementById('nikah-cd-hours');
    const mEl = document.getElementById('nikah-cd-minutes');
    const sEl = document.getElementById('nikah-cd-seconds');

    function tick() {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        if (grid) grid.classList.add('is-hidden');
        if (completeMsg) {
          completeMsg.textContent = nikah.completeMessage;
          completeMsg.classList.add('is-visible');
        }
        window.clearInterval(timerId);
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      if (dEl) dEl.textContent = String(Math.floor(totalSeconds / 86400)).padStart(2, '0');
      if (hEl) hEl.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
      if (mEl) mEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
      if (sEl) sEl.textContent = pad(totalSeconds % 60);
    }

    if (!Number.isNaN(targetTime)) {
      tick();
      timerId = window.setInterval(tick, 1000);
    }

    const nikahCalBtn = document.getElementById('nikah-calendar-btn');
    if (nikahCalBtn && nikah.calendar) {
      nikahCalBtn.addEventListener('click', () => downloadICS(nikah.calendar));
    }

    const recCalBtn = document.getElementById('reception-calendar-btn');
    if (recCalBtn && reception && reception.calendar) {
      recCalBtn.addEventListener('click', () => downloadICS(reception.calendar));
    }
  }

  return { init };
})();
