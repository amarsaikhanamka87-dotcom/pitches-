// The deck's evidence, in one place. Fill each value from its real source; null shows [DATA REQUIRED] on the slide.
// Never type an estimate here: the slides draw their charts straight from these numbers.
window.PITCH_DATA = {
  // From my-studio-amra.onrender.com/admin (signed in as admin). Counts are people, not percentages.
  dashboard: {
    period: null, // e.g. '2026.12.18 – 12.29'
    registered: null, // "Нийт хэрэглэгч"
    activeMonth: null, // active in the last 30 days
    generatedUsers: null, // funnel: generation_success
    abandonedUsers: null, // started (photo, measurements or generation) but never got a pattern
    // "What best describes you?" Asked only since 2026-12-21, so the base is the people who answered.
    rolesAnswered: null,
    roles: { designer: null, tailor: null, student: null, hobbyist: null, other: null },
    // People who reached each step at least once.
    funnel: { registration: null, photo_upload: null, measurements_submit: null, generation_success: null, preview_3d: null, pattern_download: null },
    // "How did you first hear about Uran Studio?"
    sources: { instagram: null, facebook: null, tiktok: null, friend: null, school: null, other: null },
  },
  // From each platform's own insights screen. Views, reach and engagement are different measures: never add them up.
  social: {
    instagram: {
      period: 'Эхнээс 2026.12.08', // team's progress notes of 8 Dec
      paid: null, // true / false
      views: 2000, // team-reported: 1 reel passed 2,000 views. Replace with the Insights figure and set checked: true
      viewsNote: '1 reel',
      checked: false,
      posts: '2 пост · 1 reel',
      reach: null, engagement: null, followers: null, profileVisits: null,
    },
    facebook: { period: null, paid: null, views: null, viewsNote: '', checked: false, posts: null, reach: null, engagement: null, followers: null, profileVisits: null },
    tiktok: { period: null, paid: null, views: null, viewsNote: '', checked: false, posts: null, reach: null, engagement: null, followers: null, profileVisits: null },
  },
};
