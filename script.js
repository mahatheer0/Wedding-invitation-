const openButton = document.getElementById('openInvite');
const envelope = document.getElementById('envelope');
const invitation = document.getElementById('invitation');
openButton.addEventListener('click', () => {
  envelope.classList.add('open');
  openButton.disabled = true;
  openButton.textContent = 'Opening your invitation…';
  window.setTimeout(() => {
    invitation.classList.add('visible');
    invitation.scrollIntoView({ behavior: 'smooth', block: 'start' });
    openButton.textContent = 'Invitation opened';
  }, 850);
});

// Wedding date: 31 December 2026, 7:30 PM Bangladesh Standard Time (UTC+6).
const weddingDate = new Date('2026-12-31T19:30:00+06:00').getTime();
const fields = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};
const caption = document.getElementById('countdownCaption');
function updateCountdown() {
  const distance = weddingDate - Date.now();
  if (distance <= 0) {
    Object.values(fields).forEach((field) => field.textContent = '0');
    caption.textContent = 'Today is the celebration day';
    return;
  }
  fields.days.textContent = Math.floor(distance / 86400000);
  fields.hours.textContent = Math.floor((distance % 86400000) / 3600000);
  fields.minutes.textContent = Math.floor((distance % 3600000) / 60000);
  fields.seconds.textContent = Math.floor((distance % 60000) / 1000);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);
