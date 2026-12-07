// ===== Edit this file to set up the team-member evaluation =====
window.TEAM_CONFIG = {
  title: "Team Member Evaluation",
  course: "SGMT 3000 F – Strategic Management",

  // Paste the Google Apps Script web-app URL here (see README.md).
  // Leave empty to run in demo mode with a made-up team (nothing is saved).
  backendUrl: "https://script.google.com/macros/s/AKfycbzJGzn-bCZfURnMsOmG_Is6vzuDHV_O7wcX_FoLQqClarzXwJTuqiyKQ5_DKViDXp6qUw/exec",

  // Optional: after this moment the form stops accepting answers (also set DEADLINE in Code.gs).
  // Example: "2026-12-12T23:59:00-05:00" (-05:00 = Eastern Standard Time). "" = no deadline.
  deadline: "2026-12-15T23:59:00-05:00",

  scaleLow: "Very poor performance",
  scaleHigh: "Extraordinary performance",

  criteria: [
    { id: "participation",  label: "Participation",  hint: "Did they show up?" },
    { id: "contribution",   label: "Contribution",   hint: "Did they add value?" },
    { id: "innovation",     label: "Innovation",     hint: "Did they add new ideas?" },
    { id: "spirit",         label: "Spirit",         hint: "Did they add motivation and enthusiasm?" },
    { id: "proactiveness",  label: "Proactiveness",  hint: "Were they a self-starter?" }
  ]
};
