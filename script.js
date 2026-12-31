const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Cinematic intro: keep the first visit polished without delaying the page.
window.addEventListener('load', () => {
  const loader = document.querySelector('.intro-loader');
  if (!loader) return;
  window.setTimeout(() => loader.classList.add('done'), 650);
  window.setTimeout(() => loader.remove(), 1400);
});

// Reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll('.section-heading, .about-lead, .about-detail, .skill-card, .project-card, .timeline-item, .contact-panel, .footer');
revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  if (element.classList.contains('skill-card')) element.style.transitionDelay = `${(index % 3) * 90}ms`;
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => observer.observe(element));
} else revealTargets.forEach(element => element.classList.add('visible'));

// Soft pointer light on desktop only.
const glow = document.querySelector('.cursor-glow');
if (glow && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}
