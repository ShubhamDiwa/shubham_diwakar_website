const desk = document.getElementById('interactiveDesk');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
desk.addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType !== 'mouse') return;
  const rect = desk.getBoundingClientRect();
  desk.style.setProperty('--desk-x', `${(event.clientX - rect.left - rect.width / 2) / rect.width * 5}deg`);
  desk.style.setProperty('--desk-y', `${-(event.clientY - rect.top - rect.height / 2) / rect.height * 3}deg`);
});
desk.addEventListener('pointerleave', () => {
  desk.style.setProperty('--desk-x', '0deg');
  desk.style.setProperty('--desk-y', '0deg');
});
const clock = new Intl.DateTimeFormat('en-IN', {timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
function updateDesk() {
  document.getElementById('deskLiveClock').textContent = clock.format(new Date())+' IST';
  document.getElementById('deskRole').textContent = document.getElementById('introTeam').value || 'Your workspace';
  const task = document.querySelector('#studyTasks li label');
  document.getElementById('deskTask').textContent = task?.textContent.trim() || 'One task. A little progress.';
}
window.addEventListener('office-punch-in', updateDesk);
document.getElementById('introTeam').addEventListener('change', updateDesk);
new MutationObserver(updateDesk).observe(document.getElementById('studyTasks'), {childList:true,subtree:true});
updateDesk();
setInterval(updateDesk, 60000);
