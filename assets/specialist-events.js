const specialistEvents = document.getElementById('upcoming-events');
const eventItems = Array.from(specialistEvents.querySelectorAll('[data-event-end]'));
for (const item of eventItems) {
  item.hidden = Date.now() > Date.parse(item.dataset.eventEnd);
}
specialistEvents.querySelector('ul').hidden = eventItems.every(item => item.hidden);
specialistEvents.querySelector('.specialist-events-empty').hidden = eventItems.some(item => !item.hidden);
