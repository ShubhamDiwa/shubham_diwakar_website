
// Calendar-day sign-off follows the site's IST clock, including weekends.
export function nextDayName(now = new Date()) {
 const today = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const part = type => today.find(item => item.type === type).value;
 const tomorrow = new Date(Date.UTC(Number(part('year')), Number(part('month'))-1, Number(part('day'))+1));
 return new Intl.DateTimeFormat('en-US', {weekday:'long',timeZone:'UTC'}).format(tomorrow).toUpperCase();
}
const signoff = document.getElementById('nextOfficeDay');
function updateSignoff(){signoff.textContent=nextDayName();}
updateSignoff();
setInterval(updateSignoff,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateSignoff();});
