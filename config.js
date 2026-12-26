/* ==========================================================================
   NIKAH & CELEBRATIONS INVITATION CONFIG
   Update names, parents, times, nasheed audio path, or addresses here.
   ========================================================================== */

window.WeddingApp = window.WeddingApp || {};

window.WeddingApp.config = {
  couple: {
    groomName: 'Hassan Sharafuddin',
    groomParentsLabel: 'Son of',
    groomParents: 'Mr. Thajuddin & Mrs. Shareefa',
    brideName: 'Suhila Banu',
    brideParentsLabel: 'Daughter of',
    brideParents: 'Mr. Abdul Khader & Mrs. Sahida Banu',
    monogram: 'H & S',
  },

  opening: {
    bismillah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    blessing: 'In the name of Allah, the Most Gracious, the Most Merciful',
    tapPrompt: 'Tap to Open',
    dateAndCity: '21 & 22 Aug 2027 • Mangalore',
    doorDurationMs: 1450,
  },

  invitationCard: {
    eyebrow: 'Wedding Invitation',
    title: 'The Wedding of',
    prelude: 'With the blessings of Allah (SWT) and our families, we cordially invite you to the wedding celebration of',
  },

  nikah: {
    eyebrow: 'The Sacred Union',
    title: 'Nikah Ceremony',
    dateLabel: 'Saturday, 21 August 2027',
    dateShort: '21 / 08 / 2027',
    timeLabel: '4:30 PM',
    targetISO: '2027-08-21T16:30:00+05:30',
    completeMessage: 'Mubarak — Today is the Blessed Nikah!',
    venueName: 'Badriya Juma Masjid',
    address: 'Derlakatte, Mangalore, Karnataka',
    city: 'Derlakatte, Mangalore',
    mapsUrl: 'https://maps.app.goo.gl/L5J3s4T1YW5Vbeqq9?g_st=iw',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Badriya%20Juma%20Masjid%20Deralakatte%20Mangalore&t=&z=15&ie=UTF8&iwloc=&output=embed',
    calendar: {
      title: 'Nikah of Hassan Sharafuddin & Suhila Banu',
      location: 'Badriya Juma Masjid, Derlakatte, Mangalore',
      description:
        'Join us with your prayers and blessings for the Nikah of Hassan Sharafuddin & Suhila Banu at 4:30 PM.',
      startUTC: '20270821T110000Z',
      endUTC: '20270821T130000Z',
      filename: 'hassan-suhaila-nikah.ics',
    },
  },

  scratch: {
    title: 'Scratch to Reveal',
    revealedTitle: 'Our Forever Begins',
    subtitle: 'Gently rub the golden heart below to reveal your invitation',
    revealedSubtitle: 'We cannot wait to celebrate this blessed day with you',
    revealHeading: 'You Are Invited',
    revealSubtext: 'Please grace us with your presence and du’a on our Nikah',
    dateText: 'Saturday, 21 August 2027',
    timeText: '4:30 PM',
    venueText: 'Badriya Juma Masjid, Derlakatte',
  },

  reception: {
    eyebrow: 'Walima Celebration',
    title: 'Wedding Reception',
    dateLabel: 'Sunday, 22 August 2027',
    dateShort: '22 / 08 / 2027',
    timeLabel: '12:00 PM Onwards',
    venueName: 'Unity Hall',
    address: 'Kallapu, Mangalore, Karnataka',
    city: 'Kallapu, Mangalore',
    mapsUrl: 'https://maps.app.goo.gl/hNQJtjZB2a9ACcfE8?g_st=ic',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Unity%20Hall%20Kallapu%20Mangalore&t=&z=15&ie=UTF8&iwloc=&output=embed',
    calendar: {
      title: 'Reception of Hassan Sharafuddin & Suhila Banu',
      location: 'Unity Hall, Kallapu, Mangalore',
      description:
        'Join us to celebrate the Wedding Reception of Hassan Sharafuddin & Suhila Banu (12:00 PM Onwards).',
      startUTC: '20270822T063000Z',
      endUTC: '20270822T103000Z',
      filename: 'hassan-suhaila-reception.ics',
    },
  },

  footer: {
    dua: 'May Allah bless this union with love, mercy, and barakah.',
    dateLine: '21 & 22 August 2027 • Mangalore',
  },

  /* Place your Nasheed audio at assets/audio/weddingg.mpeg */
  audio: {
    src: 'assets/audio/weddingg.mpeg',
    targetVolume: 0.65,
    fadeInMs: 400,
  },
};
