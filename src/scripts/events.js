import { isUpcoming, pacificToday } from '../lib/events.js';

// Static builds provide the initial state. Refresh in the browser as dates pass
// so an event cannot remain advertised until the next site deployment.
export function refreshEvents(root = document, now = new Date()) {
  const today = pacificToday(now);
  root.querySelectorAll('[data-event-date]').forEach((card) => {
    const upcoming = isUpcoming(card.dataset.eventDate, today);
    card.hidden = card.dataset.eventStatus === 'past' ? upcoming : !upcoming;
    if (card.dataset.eventAnchor) {
      if (card.hidden) card.removeAttribute('id');
      else card.id = card.dataset.eventAnchor;
    }
  });
  root.querySelectorAll('[data-event-section]').forEach((section) => {
    section.hidden = !section.querySelector('[data-event-date]:not([hidden])');
  });
  const hasUpcoming = !!root.querySelector('[data-event-status="upcoming"]:not([hidden])');
  root.querySelectorAll('[data-event-empty]').forEach((note) => {
    note.hidden = hasUpcoming;
  });
  root.querySelectorAll('[data-event-upcoming-only]').forEach((link) => {
    link.hidden = !hasUpcoming;
  });
}

if (typeof document !== 'undefined') {
  const update = () => {
    refreshEvents();
    window.dispatchEvent(new Event('events:updated'));
  };
  update();
  window.setInterval(update, 60_000);
  document.addEventListener('visibilitychange', update);
}
