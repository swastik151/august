/* August frontend interactions.
   Backend handoff notes:
   - Replace preview stats in index.html with API-fed values when the buyer adds the backend.
   - Replace all https://discord.com/ links with the official August invite URL.
   - Announcements, team members and event cards are currently static frontend content.
*/

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('menu-open');
    });
  });
}

// Reveal page sections as they enter the viewport.
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

// Count up preview statistics when the stats panel becomes visible.
const countElements = document.querySelectorAll('.count-up');
const formatCount = (number) => number >= 1000
  ? `${(number / 1000).toFixed(number % 1000 === 0 ? 0 : 1)}K`
  : String(number);

function animateCount(element) {
  if (element.dataset.animated === 'true') return;
  element.dataset.animated = 'true';
  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || '';
  const duration = 1300;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    element.textContent = `${formatCount(current)}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsPanel = document.querySelector('.stats-panel');
if (statsPanel && 'IntersectionObserver' in window) {
  const statsObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      countElements.forEach(animateCount);
      observer.disconnect();
    }
  }, { threshold: 0.35 });
  statsObserver.observe(statsPanel);
} else {
  countElements.forEach(animateCount);
}

// Decorative snowfall. Disabled for visitors who prefer reduced motion.
const snowLayer = document.querySelector('.snow-layer');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (snowLayer && !prefersReducedMotion) {
  const flakeCount = window.innerWidth < 600 ? 18 : 34;
  for (let i = 0; i < flakeCount; i += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = i % 5 === 0 ? '✧' : '·';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = String(0.2 + Math.random() * 0.55);
    flake.style.fontSize = `${7 + Math.random() * 8}px`;
    flake.style.animationDuration = `${11 + Math.random() * 18}s`;
    flake.style.animationDelay = `${-Math.random() * 24}s`;
    snowLayer.appendChild(flake);
  }
}

// Current year in the footer.
const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

// FAQ uses native <details> elements, so it remains functional without JavaScript.
