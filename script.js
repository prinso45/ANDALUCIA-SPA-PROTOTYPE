const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));

window.addEventListener('load', () => setTimeout(() => $('#preloader')?.classList.add('hidden'), 450));

const header = $('#siteHeader');
const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 12);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const menu = $('#mobileMenu');
const menuToggle = $('#menuToggle');
const menuClose = $('#menuClose');

function openMenu(){
  menu?.classList.add('active');
  document.body.classList.add('menu-open');
  menu?.setAttribute('aria-hidden','false');
  menuToggle?.setAttribute('aria-expanded','true');
}
function closeMenu(){
  menu?.classList.remove('active');
  document.body.classList.remove('menu-open');
  menu?.setAttribute('aria-hidden','true');
  menuToggle?.setAttribute('aria-expanded','false');
}
menuToggle?.addEventListener('click', openMenu);
menuClose?.addEventListener('click', closeMenu);
$$('.mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
menu?.addEventListener('click', e => { if(e.target === menu) closeMenu(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12, rootMargin: '0px 0px -35px 0px' });
$$('.reveal').forEach(el => revealObserver.observe(el));

// Service visual switcher
const pills = $$('.service-pill');
const panels = $$('.service-panel');
pills.forEach(pill => {
  pill.addEventListener('click', () => {
    const key = pill.dataset.service;
    pills.forEach(p => p.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    $(`.service-panel[data-panel="${key}"]`)?.classList.add('active');
  });
});

// Auto-rotate services on mobile and desktop, pause when user clicks
let serviceIndex = 0;
let servicePaused = false;
pills.forEach(pill => pill.addEventListener('click', () => { servicePaused = true; }));
setInterval(() => {
  if(servicePaused || !pills.length) return;
  serviceIndex = (serviceIndex + 1) % pills.length;
  pills[serviceIndex].click();
}, 4200);

// Phone gallery auto slideshow
const phoneImages = $$('#phoneScreen img');
let phoneIndex = 0;
function showPhoneImage(index){
  if(!phoneImages.length) return;
  phoneIndex = (index + phoneImages.length) % phoneImages.length;
  phoneImages.forEach((img, i) => img.classList.toggle('active', i === phoneIndex));
}
setInterval(() => showPhoneImage(phoneIndex + 1), 2300);

// Reviews carousel
const reviews = $$('.review-card');
let reviewIndex = 0;
function showReview(index){
  if(!reviews.length) return;
  reviewIndex = (index + reviews.length) % reviews.length;
  reviews.forEach((card, i) => card.classList.toggle('active', i === reviewIndex));
}
$('#reviewPrev')?.addEventListener('click', () => showReview(reviewIndex - 1));
$('#reviewNext')?.addEventListener('click', () => showReview(reviewIndex + 1));
setInterval(() => showReview(reviewIndex + 1), 5200);

// Magnetic CTA
$$('.magnetic').forEach(button => {
  button.addEventListener('mousemove', event => {
    if(window.innerWidth < 980) return;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * .08}px, ${y * .08}px)`;
  });
  button.addEventListener('mouseleave', () => button.style.transform = '');
});

// Missing image fallback
$$('img').forEach(img => {
  img.addEventListener('error', () => {
    const fallback = document.createElement('div');
    fallback.className = 'fallback-image';
    fallback.setAttribute('role', 'img');
    fallback.setAttribute('aria-label', img.alt || 'Andalucia Beauty & Spa');
    img.replaceWith(fallback);
  }, { once: true });
});
