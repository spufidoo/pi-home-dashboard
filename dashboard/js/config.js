/**
 * Dashboard Configuration
 * Add or remove modules here - they appear in the carousel automatically.
 */
const DASHBOARD_CONFIG = {
  // Weather API - Open-Meteo (free, no API key required)
  weather: {
    latitude: 51.5074,   // London - change to your coordinates
    longitude: -0.1278,
    timezone: 'Europe/London',
  },

  // Calendar - iCal URL (Google Calendar: Share → Get link → iCal format)
  // Leave empty to hide calendar or use demo mode
  calendar: {
    icalUrl: '',  // e.g. 'https://calendar.google.com/calendar/ical/.../basic.ics'
    maxEvents: 10,
    daysAhead: 7,
  },

  // Module definitions - order determines carousel order
  modules: [
    {
      id: 'clock',
      name: 'Clock',
      description: 'Date & time',
      icon: '🕐',
      view: 'views/clock.html',
    },
    {
      id: 'weather',
      name: 'Weather',
      description: 'Local forecast',
      icon: '🌤️',
      view: 'views/weather.html',
    },
    {
      id: 'calendar',
      name: 'Calendar',
      description: 'Today\'s events',
      icon: '📅',
      view: 'views/calendar.html',
    },
    // Add more modules here - example:
    // {
    //   id: 'notes',
    //   name: 'Notes',
    //   description: 'Quick notes',
    //   icon: '📝',
    //   view: 'views/notes.html',
    // },
  ],
};
