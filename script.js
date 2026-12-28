// August frontend interactions. Backend/API integration can be added by the buyer later.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal animation, with a graceful fallback for older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Decorative snowfall. Respects reduced-motion preferences.
const snowLayer = document.querySelector('.snow-layer');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (snowLayer && !reduceMotion) {
  for (let i = 0; i < 34; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = i % 4 === 0 ? '✧' : '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.25 + Math.random() * 0.6}`;
    flake.style.fontSize = `${5 + Math.random() * 9}px`;
    flake.style.animationDuration = `${9 + Math.random() * 17}s`;
    flake.style.animationDelay = `${-Math.random() * 24}s`;
    snowLayer.appendChild(flake);
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();

// FAQ uses native <details>, so it works without JavaScript.
