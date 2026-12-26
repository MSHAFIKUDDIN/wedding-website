/* ==========================================================================
   OPENING INVITATION CONTROLLER
   Hydrates cover, invitation card & footer text; opens doors & starts music.
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.opening = (function () {
  let screen = null;
  let stage = null;
  let openBtn = null;
  let sealBtn = null;
  let replayBtn = null;
  let isOpened = false;
  let finishTimer = null;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === 'string') {
      el.textContent = value;
    }
  }

  function hydrateContent() {
    const { couple, opening, invitationCard, footer } = window.WeddingApp.config;

    // Opening Cover
    setText('couple-first', couple.groomName);
    setText('couple-second', couple.brideName);
    setText('opening-monogram', couple.monogram);
    setText('opening-bismillah', opening.bismillah);
    setText('opening-blessing', opening.blessing);
    setText('opening-date-city', opening.dateAndCity);
    setText('open-btn-label', opening.tapPrompt || 'Tap to Open');

    // Invitation Card Slide (Second Page: Wedding Page)
    if (invitationCard) {
      setText('invite-eyebrow', invitationCard.eyebrow);
      setText('invite-title', invitationCard.title);
      setText('invite-prelude', invitationCard.prelude);
    }
    setText('invite-groom-name', couple.groomName);
    setText('invite-groom-parents-label', couple.groomParentsLabel);
    setText('invite-groom-parents', couple.groomParents);
    setText('invite-bride-name', couple.brideName);
    setText('invite-bride-parents-label', couple.brideParentsLabel);
    setText('invite-bride-parents', couple.brideParents);

    // Footer
    if (footer) {
      setText('footer-dua', footer.dua);
      setText('footer-names', `${couple.groomName} & ${couple.brideName}`);
      setText('footer-date', footer.dateLine);
    }

    document.title = `${couple.groomName} & ${couple.brideName} — Nikah & Reception Invitation`;
  }

  function openInvitation() {
    if (isOpened || !screen) return;
    isOpened = true;

    if (window.WeddingApp.particles) {
      window.WeddingApp.particles.burst();
    }

    // Begin Nasheed music immediately upon user tap
    if (window.WeddingApp.audio) {
      window.WeddingApp.audio.play({ userInitiated: false });
    }

    screen.classList.add('is-opening');
    document.body.classList.add('is-stage-active');

    if (stage) {
      stage.classList.add('is-revealed');
      stage.setAttribute('aria-hidden', 'false');
    }

    window.clearTimeout(finishTimer);
    finishTimer = window.setTimeout(() => {
      screen.classList.add('is-opened');
      screen.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-invitation-locked');
    }, 2050);
  }

  function replayOpening() {
    if (!screen) return;
    window.clearTimeout(finishTimer);
    isOpened = false;

    document.body.classList.add('is-invitation-locked');
    document.body.classList.remove('is-stage-active');
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (stage) {
      stage.classList.remove('is-revealed');
      stage.setAttribute('aria-hidden', 'true');
    }

    screen.setAttribute('aria-hidden', 'false');
    screen.classList.remove('is-opened');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        screen.classList.remove('is-opening');
      });
    });
  }

  function init() {
    hydrateContent();

    screen = document.getElementById('opening-screen');
    stage = document.getElementById('invitation-stage');
    openBtn = document.getElementById('open-invitation-btn');
    const skipBtn = document.getElementById('skip-opening-btn');
    replayBtn = document.getElementById('replay-opening-btn');

    if (openBtn) openBtn.addEventListener('click', openInvitation);
    if (skipBtn) skipBtn.addEventListener('click', openInvitation);
    if (replayBtn) replayBtn.addEventListener('click', replayOpening);
  }

  return { init, openInvitation, replayOpening };
})();
