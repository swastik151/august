/* AUGUST — WINTER EDITION */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


// 1. MOBILE NAVIGATION
const menuButton = $('.menu-toggle');
const nav = $('.nav-links');

function closeMenu() {
  nav?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute(
      'aria-label',
      open ? 'Close navigation' : 'Open navigation'
    );

    document.body.classList.toggle('menu-open', open);
  });

  $$('a', nav).forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
}


// 2. SCROLL PROGRESS
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.append(progress);


// 3. BACK TO TOP BUTTON
const backToTop = document.createElement('button');

backToTop.className = 'back-to-top';
backToTop.type = 'button';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.textContent = '↑';

document.body.append(backToTop);

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? 'auto' : 'smooth'
  });
});


// 4. HEADER SCROLL EFFECT
const header = $('.site-header');

function updateScrollUI() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const percent = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progress.style.width = `${percent}%`;

  header?.classList.toggle(
    'scrolled',
    window.scrollY > 20
  );

  backToTop.classList.toggle(
    'visible',
    window.scrollY > 550
  );
}

window.addEventListener('scroll', updateScrollUI, {
  passive: true
});

updateScrollUI();


// 5. SCROLL REVEAL ANIMATIONS
const revealItems = $$('.reveal');

if ('IntersectionObserver' in window && !reducedMotion) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });

    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay =
      `${Math.min(index % 4, 3) * 65}ms`;

    revealObserver.observe(item);
  });

} else {
  revealItems.forEach(item => {
    item.classList.add('visible');
  });
}


// 6. ANIMATED MEMBER COUNTERS
const counters = $$('.count-up');

function formatCounter(value) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(
      value % 1000 === 0 ? 0 : 1
    )}K`;
  }

  return String(value);
}

function runCounter(element) {

  if (element.dataset.started === 'yes') return;

  element.dataset.started = 'yes';

  const target = Number(element.dataset.count || 0);
  const suffix = element.dataset.suffix || '';

  if (reducedMotion) {
    element.textContent =
      `${formatCounter(target)}${suffix}`;
    return;
  }

  const start = performance.now();
  const duration = 1550;

  const frame = now => {

    const progressValue = Math.min(
      (now - start) / duration,
      1
    );

    const eased =
      1 - Math.pow(1 - progressValue, 4);

    const current = Math.round(target * eased);

    element.textContent =
      `${formatCounter(current)}${suffix}`;

    if (progressValue < 1) {
      requestAnimationFrame(frame);
    }
  };

  requestAnimationFrame(frame);
}

const stats = $('.stats-panel');

if (stats && 'IntersectionObserver' in window) {

  const statsObserver = new IntersectionObserver(entries => {

    if (entries.some(entry => entry.isIntersecting)) {

      counters.forEach(runCounter);
      statsObserver.disconnect();

    }

  }, { threshold: 0.35 });

  statsObserver.observe(stats);

} else {
  counters.forEach(runCounter);
}


// 7. WINTER SNOWFALL EFFECT
const snowLayer = $('.snow-layer');

if (snowLayer && !reducedMotion) {

  const flakeCount =
    window.innerWidth < 600 ? 24 : 52;

  const symbols = ['❄', '✧', '·', '❅'];

  for (let i = 0; i < flakeCount; i++) {

    const flake = document.createElement('span');

    flake.className = 'snowflake';
    flake.textContent = symbols[i % symbols.length];

    flake.style.left =
      `${Math.random() * 100}%`;

    flake.style.opacity =
      `${0.25 + Math.random() * 0.7}`;

    flake.style.fontSize =
      `${5 + Math.random() * 12}px`;

    flake.style.animationDuration =
      `${10 + Math.random() * 19}s`;

    flake.style.animationDelay =
      `${-Math.random() * 28}s`;

    snowLayer.append(flake);
  }
}


// 8. ACTIVE NAVIGATION HIGHLIGHT
const sectionLinks = $$(
  '.nav-links a[href^="#"]'
);

const trackedSections = sectionLinks
  .map(link => $(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {

  const sectionObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        sectionLinks.forEach(link => {

          link.classList.toggle(
            'active',
            link.getAttribute('href') ===
              `#${entry.target.id}`
          );

        });

      });

    },
    {
      rootMargin: '-30% 0px -60% 0px'
    }
  );

  trackedSections.forEach(section => {
    sectionObserver.observe(section);
  });
}


// 9. FAQ ACCORDION
const faqItems = $$('.faq-item');

faqItems.forEach(item => {

  item.addEventListener('toggle', () => {

    if (!item.open) return;

    faqItems.forEach(other => {

      if (other !== item) {
        other.open = false;
      }

    });

  });

});


// 10. FROSTED CARD SPOTLIGHT
const glowCards = $$(
  '.experience-card, .announcement-small, .team-card, .event-card'
);

glowCards.forEach(card => {

  card.addEventListener('pointermove', event => {

    const rect = card.getBoundingClientRect();

    card.style.setProperty(
      '--glow-x',
      `${event.clientX - rect.left}px`
    );

    card.style.setProperty(
      '--glow-y',
      `${event.clientY - rect.top}px`
    );

  });

});


// 11. 3D HOVER TILT
if (
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !reducedMotion
) {

  const tiltItems = [
    $('.hero-showcase'),
    ...$$('.team-card, .event-card')
  ].filter(Boolean);

  tiltItems.forEach(item => {

    item.addEventListener('pointermove', event => {

      const rect = item.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      const amount =
        item.classList.contains('hero-showcase') ? 5 : 3;

      item.style.transform =
        `perspective(900px)
        rotateX(${(-y * amount).toFixed(2)}deg)
        rotateY(${(x * amount).toFixed(2)}deg)
        translateY(-3px)`;

    });

    item.addEventListener('pointerleave', () => {
      item.style.transform = '';
    });

  });
}


// 12. BUTTON RIPPLE EFFECT
$$('.button, .nav-cta, .footer-discord').forEach(button => {

  button.addEventListener('click', event => {

    if (reducedMotion) return;

    const rect = button.getBoundingClientRect();

    const size =
      Math.max(rect.width, rect.height) * 1.25;

    const ripple = document.createElement('span');

    ripple.className = 'ripple';

    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;

    ripple.style.left =
      `${event.clientX - rect.left - size / 2}px`;

    ripple.style.top =
      `${event.clientY - rect.top - size / 2}px`;

    button.append(ripple);

    ripple.addEventListener(
      'animationend',
      () => ripple.remove(),
      { once: true }
    );

  });

});


// 13. AUTOMATIC FOOTER YEAR
const year = $('#year');

if (year) {
  year.textContent = String(new Date().getFullYear());
}

console.log('❄ August Winter Edition loaded successfully!');
document.documentElement.classList.add('js-ready');
