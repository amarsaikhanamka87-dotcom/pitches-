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
  },
  // Views per platform, given by the team on 2026-12-23. Views are not people: never call the total an audience.
  social: { instagram: 20000, facebook: 1500, tiktok: 500, total: 22000 },
};
