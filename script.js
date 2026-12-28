/* =========================================================
   AUGUST — WINTER EDITION INTERACTIONS
   Safe by default: page content remains visible if JS fails.
   ========================================================= */

(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile navigation
  const menuButton = $('.menu-toggle');
  const nav = $('.nav-links');

  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('menu-open', isOpen);
    });

    $$('a', nav).forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  // Scroll progress, compact header and back-to-top control
  const progress = $('.scroll-progress');
  const header = $('.site-header');
  const backToTop = $('.back-to-top');

  function updateScrollUI() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${percent}%`;
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 520);
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Scroll reveal. The .js-ready class is only added after the observer is working.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion && revealItems.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
    document.documentElement.classList.add('js-ready');
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Member count-up animation
  function compactNumber(value) {
    if (value >= 1000) {
      const formatted = (value / 1000).toFixed(value % 1000 === 0 ? 0 : 1);
      return `${formatted}K+`;
    }
    return `${value}+`;
  }

  function animateCounter(element) {
    if (element.dataset.counted === 'true') return;
    element.dataset.counted = 'true';
    const target = Number(element.dataset.count || 0);
    const format = element.dataset.format || 'plain';

    if (reducedMotion) {
      element.textContent = format === 'compact' ? compactNumber(target) : `${target}+`;
      return;
    }

    const duration = 1450;
    const startTime = performance.now();
    function step(now) {
      const progressValue = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 4);
      const current = Math.round(target * eased);
      element.textContent = format === 'compact'
        ? (progressValue === 1 ? compactNumber(target) : `${(current / 1000).toFixed(1)}K+`)
        : `${current}+`;
      if (progressValue < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsPanel = $('.stats-panel');
  const counters = $$('.count-up');
  if (statsPanel && counters.length && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        counters.forEach(animateCounter);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    statsObserver.observe(statsPanel);
  } else {
    counters.forEach(animateCounter);
  }

  // Decorative snowfall
  const snowLayer = $('.snow-layer');
  if (snowLayer && !reducedMotion) {
    const count = window.innerWidth < 600 ? 22 : 42;
    const flakes = ['❄', '✧', '·', '❅'];
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.textContent = flakes[index % flakes.length];
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.opacity = String(0.25 + Math.random() * 0.62);
      flake.style.fontSize = `${6 + Math.random() * 10}px`;
      flake.style.animationDuration = `${11 + Math.random() * 17}s`;
      flake.style.animationDelay = `${-Math.random() * 25}s`;
      fragment.appendChild(flake);
    }
    snowLayer.appendChild(fragment);
  }

  // Highlight the navigation link for the section currently in view
  const navLinks = $$('.nav-link[href^="#"]');
  const sections = navLinks
    .map((link) => $(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Keep one FAQ item open at a time
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Cursor-following icy highlight on cards
  const glowCards = $$('.experience-card, .announcement-card, .team-card, .event-card');
  glowCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
    });
  });

  // Subtle 3D tilt on desktop only
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && !reducedMotion) {
    const tiltCards = [$('.hero-card'), ...$$('.team-card, .event-card')].filter(Boolean);
    tiltCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const amount = card.classList.contains('hero-card') ? 4 : 2.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * amount).toFixed(2)}deg) rotateY(${(x * amount).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  // Small ripple feedback for primary buttons
  $$('.button').forEach((button) => {
    button.addEventListener('click', (event) => {
      if (reducedMotion) return;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  });

  // Current year in footer
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  console.info('August Winter Edition loaded ❄');
})();
