/**
 * Calendar module - iCal feed parser
 * Supports Google Calendar iCal URL
 */
(function () {
  'use strict';

  const config = typeof DASHBOARD_CONFIG !== 'undefined' ? DASHBOARD_CONFIG.calendar : {};
  const icalUrl = config?.icalUrl || '';
  const maxEvents = config?.maxEvents ?? 10;
  const daysAhead = config?.daysAhead ?? 7;

  function parseICal(text) {
    const events = [];
    const lines = text.split(/\r?\n/);
    let current = null;
    let inEvent = false;
    let descBuffer = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const key = line.split(':')[0];
      const value = line.includes(':') ? line.substring(line.indexOf(':') + 1).trim() : '';

      if (line.startsWith('BEGIN:VEVENT')) {
        inEvent = true;
        current = {};
        descBuffer = '';
      } else if (line.startsWith('END:VEVENT')) {
        if (current) {
          current.description = descBuffer.trim();
          events.push(current);
        }
        inEvent = false;
        current = null;
      } else if (inEvent && current) {
        if (key === 'DTSTART') {
          current.start = parseICalDate(value);
        } else if (key === 'DTEND') {
          current.end = parseICalDate(value);
        } else if (key === 'SUMMARY') {
          current.title = unescapeICal(value);
        } else if (key === 'DESCRIPTION') {
          descBuffer = unescapeICal(value);
        } else if (key === 'LOCATION') {
          current.location = unescapeICal(value);
        }
      }
    }

    return events;
  }

  function parseICalDate(str) {
    if (!str) return null;
    const s = str.replace(/\D/g, '');
    if (s.length === 8) {
      return new Date(parseInt(s.slice(0, 4)), parseInt(s.slice(4, 6)) - 1, parseInt(s.slice(6, 8)));
    }
    if (s.length >= 15) {
      return new Date(
        parseInt(s.slice(0, 4)),
        parseInt(s.slice(4, 6)) - 1,
        parseInt(s.slice(6, 8)),
        parseInt(s.slice(9, 11)),
        parseInt(s.slice(11, 13)),
        parseInt(s.slice(13, 15))
      );
    }
    return null;
  }

  function unescapeICal(s) {
    return (s || '')
      .replace(/\\n/g, '\n')
      .replace(/\\,/g, ',')
      .replace(/\\\\/g, '\\');
  }

  function formatTime(date) {
    if (!date || isNaN(date.getTime())) return '';
    const hours = date.getHours();
    const mins = date.getMinutes();
    if (hours === 0 && mins === 0) return 'All day';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function renderEvents(events) {
    const list = document.getElementById('calendarEvents');
    const empty = document.getElementById('calendarEmpty');
    if (!list) return;

    const now = new Date();
    const endDate = new Date(now);
    endDate.setDate(endDate.getDate() + daysAhead);

    const filtered = events
      .filter((e) => e.start && e.start >= now && e.start <= endDate)
      .sort((a, b) => a.start - b.start)
      .slice(0, maxEvents);

    if (filtered.length === 0) {
      list.innerHTML = '';
      if (empty) empty.style.display = 'block';
      return;
    }

    if (empty) empty.style.display = 'none';

    list.innerHTML = filtered.map((e) => `
      <li class="calendar-event">
        <div class="calendar-event-time">${formatTime(e.start)}</div>
        <div class="calendar-event-title">${escapeHtml(e.title || 'Untitled')}</div>
        ${e.location ? `<div class="calendar-event-desc">${escapeHtml(e.location)}</div>` : ''}
      </li>
    `).join('');
  }

  function escapeHtml(s) {
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function renderDemo() {
    const list = document.getElementById('calendarEvents');
    const empty = document.getElementById('calendarEmpty');
    if (!list) return;
    if (empty) empty.style.display = 'none';

    const today = new Date();
    const demos = [
      { start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0), title: 'Morning standup', location: 'Zoom' },
      { start: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 30), title: 'Project review', location: 'Conference room' },
    ];

    list.innerHTML = demos.map((e) => `
      <li class="calendar-event">
        <div class="calendar-event-time">${formatTime(e.start)}</div>
        <div class="calendar-event-title">${escapeHtml(e.title)}</div>
        <div class="calendar-event-desc">${escapeHtml(e.location)}</div>
      </li>
    `).join('');
  }

  async function init() {
    if (!icalUrl) {
      renderDemo();
      return;
    }

    try {
      const res = await fetch(icalUrl);
      if (!res.ok) throw new Error('Calendar fetch failed');
      const text = await res.text();
      const events = parseICal(text);
      renderEvents(events);
    } catch (e) {
      renderDemo();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
