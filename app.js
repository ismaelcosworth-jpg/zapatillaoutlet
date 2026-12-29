(function () {
  'use strict';

  const SOCIAL_URLS = {
    facebook: '',
    tiktok: '',
    whatsapp: '',
    youtube: ''
  };

  const SOCIAL_NAMES = {
    facebook: 'Facebook',
    tiktok: 'TikTok',
    whatsapp: 'WhatsApp',
    youtube: 'YouTube'
  };

  const doc = document;
  const root = doc.documentElement;
  root.classList.add('js');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toast = doc.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function setupSocialLinks() {
    doc.querySelectorAll('[data-social]').forEach(function (link) {
      const key = link.getAttribute('data-social');
      const url = SOCIAL_URLS[key];
      const name = SOCIAL_NAMES[key] || 'red social';

      if (url) {
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        return;
      }

      link.addEventListener('click', function (event) {
        event.preventDefault();
        showToast('Añade tu URL de ' + name + ' en SOCIAL_URLS (app.js)');
      });
    });
  }

  function setupHeader() {
    const header = doc.getElementById('siteHeader');
    if (!header) return;

    function updateHeader() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  function setupMobileMenu() {
    const toggle = doc.getElementById('menuToggle');
    const menu = doc.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      menu.hidden = !open;

      if (open) {
        const firstLink = menu.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    }

    toggle.addEventListener('click', function () {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
      }
    });
  }

  function setupReveal() {
    const items = doc.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function setupScrollSpy() {
    const navLinks = Array.from(doc.querySelectorAll('.main-nav a[href^="#"]'));
    if (!navLinks.length) return;

    const sections = navLinks
      .map(function (link) { return doc.querySelector(link.getAttribute('href')); })
      .filter(Boolean);

    if (!sections.length) return;

    let ticking = false;

    function updateActive() {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0];

      sections.forEach(function (section) {
        if (section.offsetTop <= marker) current = section;
      });

      navLinks.forEach(function (link) {
        const active = link.getAttribute('href') === '#' + current.id;
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActive);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateActive();
  }

  function setupHeroTilt() {
    const visual = doc.getElementById('heroVisual');
    const card = doc.getElementById('heroCard');
    if (!visual || !card) return;
    if (prefersReducedMotion || !window.matchMedia('(hover: hover)').matches) return;

    visual.addEventListener('pointermove', function (event) {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', (-y * 6).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-y', (x * 8).toFixed(2) + 'deg');
    });

    visual.addEventListener('pointerleave', function () {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  }

  function setupYear() {
    const year = doc.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  setupSocialLinks();
  setupHeader();
  setupMobileMenu();
  setupReveal();
  setupScrollSpy();
  setupHeroTilt();
  setupYear();
})();
