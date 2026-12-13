const nav = document.querySelector('nav');
function syncSectionOffset() {
 const bottom = Math.ceil(nav.getBoundingClientRect().bottom + 16);
 document.documentElement.style.setProperty('--section-nav-offset', bottom + 'px');
}
new ResizeObserver(syncSectionOffset).observe(nav);
syncSectionOffset();
const badge = document.querySelector('.employee-profile');
const badgeReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
badge.addEventListener('pointermove', event => {
 if (event.pointerType !== 'mouse' || badgeReducedMotion.matches || document.documentElement.classList.contains('office-reduced')) return;
 const rect = badge.getBoundingClientRect();
 badge.style.setProperty('--badge-x', (event.clientX - rect.left) + 'px');
 badge.style.setProperty('--badge-y', (event.clientY - rect.top) + 'px');
});
badge.addEventListener('pointerleave', () => {
 badge.style.removeProperty('--badge-x');
 badge.style.removeProperty('--badge-y');
});

const trademark=document.getElementById('ownerTrademark');
const openOwner=()=>location.assign('/owner.html');
trademark.addEventListener('dblclick',event=>{event.preventDefault();openOwner();});
trademark.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openOwner();}});
let trademarkTap;
trademark.addEventListener('pointerup',event=>{
 if(event.pointerType==='mouse')return;
 const now=performance.now();
 if(trademarkTap&&now-trademarkTap.at<450&&Math.hypot(event.clientX-trademarkTap.x,event.clientY-trademarkTap.y)<18){trademarkTap=null;openOwner();}
 else trademarkTap={at:now,x:event.clientX,y:event.clientY};
});
