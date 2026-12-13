const nav = document.querySelector('nav');
function syncSectionOffset() {
 const bottom = Math.ceil(nav.getBoundingClientRect().bottom + 16);
 document.documentElement.style.setProperty('--section-nav-offset', bottom + 'px');
}
new ResizeObserver(syncSectionOffset).observe(nav);
syncSectionOffset();
