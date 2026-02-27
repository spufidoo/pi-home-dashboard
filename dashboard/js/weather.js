/**
 * Weather module - Open-Meteo API (free, no key required)
 */
(function () {
  'use strict';

  const config = typeof DASHBOARD_CONFIG !== 'undefined' ? DASHBOARD_CONFIG.weather : {};
  const lat = config.latitude ?? 51.5074;
  const lon = config.longitude ?? -0.1278;
  const tz = config.timezone ?? 'Europe/London';

  const WEATHER_CODES = {
    0: '☀️ Clear',
    1: '🌤️ Mainly clear',
    2: '⛅ Partly cloudy',
    3: '☁️ Overcast',
    45: '🌫️ Foggy',
    48: '🌫️ Fog',
    51: '🌧️ Drizzle',
    53: '🌧️ Drizzle',
    55: '🌧️ Drizzle',
    61: '🌧️ Rain',
    63: '🌧️ Rain',
    65: '🌧️ Heavy rain',
    71: '❄️ Snow',
    73: '❄️ Snow',
    75: '❄️ Snow',
    77: '❄️ Snow',
    80: '🌦️ Showers',
    81: '🌦️ Showers',
    82: '🌦️ Showers',
    85: '🌨️ Snow showers',
    86: '🌨️ Snow showers',
    95: '⛈️ Thunderstorm',
    96: '⛈️ Thunderstorm',
    99: '⛈️ Thunderstorm',
  };

  function getWeatherEmoji(code) {
    return WEATHER_CODES[code] || '🌡️';
  }

  async function fetchWeather() {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=${encodeURIComponent(tz)}&forecast_days=7`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather fetch failed');
    return res.json();
  }

  function renderCurrent(data) {
    const cur = data.current;
    document.getElementById('weatherTemp').textContent = `${Math.round(cur.temperature_2m)}°`;
    document.getElementById('weatherDesc').textContent = getWeatherEmoji(cur.weather_code);
    document.getElementById('weatherHumidity').textContent = `${cur.relative_humidity_2m}%`;
    document.getElementById('weatherWind').textContent = `${Math.round(cur.wind_speed_10m)} km/h`;
  }

  function renderForecast(data) {
    const grid = document.getElementById('forecastGrid');
    if (!grid) return;

    const days = data.daily;
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    grid.innerHTML = days.time.map((dateStr, i) => {
      const date = new Date(dateStr);
      const dayName = dayNames[date.getDay()];
      const max = Math.round(days.temperature_2m_max[i]);
      const min = Math.round(days.temperature_2m_min[i]);
      const icon = getWeatherEmoji(days.weather_code[i]);
      return `
        <div class="forecast-day">
          <div class="forecast-day-name">${dayName}</div>
          <div class="forecast-day-icon">${icon}</div>
          <div class="forecast-day-temp">${max}° / ${min}°</div>
        </div>
      `;
    }).join('');
  }

  async function init() {
    try {
      const data = await fetchWeather();
      renderCurrent(data);
      renderForecast(data);
    } catch (e) {
      document.getElementById('weatherDesc').textContent = 'Unable to load weather';
      document.getElementById('weatherTemp').textContent = '--°';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
