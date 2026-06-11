/* ─────────────────────────────────────────
   REPUBLICANOS CAFÉ — script.js
   ───────────────────────────────────────── */

   (function () {
    'use strict';
  
    /* ── NAV SCROLL STATE ── */
    const navbar = document.getElementById('navbar');
  
    function updateNav() {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  
    /* ── MOBILE HAMBURGER ── */
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('nav-links');
  
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
  
    // Close on link tap
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  
    /* ── HERO ZOOM-IN ON LOAD ── */
    const hero = document.querySelector('.hero');
    window.addEventListener('load', () => {
      setTimeout(() => hero && hero.classList.add('loaded'), 80);
    });
  
    /* ── INTERSECTION OBSERVER: SCROLL REVEALS ── */
    const revealEls = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-up'
    );
  
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
  
      revealEls.forEach(el => io.observe(el));
    } else {
      // Fallback: show all
      revealEls.forEach(el => el.classList.add('visible'));
    }
  
    /* ── PARALLAX (feature sections) ── */
    const parallaxWraps = document.querySelectorAll('.parallax-wrap');
  
    function doParallax() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  
      parallaxWraps.forEach(wrap => {
        const rect   = wrap.closest('.feature-media, .story-visual').getBoundingClientRect();
        const vh     = window.innerHeight;
        const center = rect.top + rect.height / 2 - vh / 2;
        const pct    = center / vh;           // -1 … 1
        const shift  = pct * 42;              // ±42px travel
        wrap.style.transform = `translateY(${shift}px)`;
      });
    }
  
    window.addEventListener('scroll', doParallax, { passive: true });
    doParallax();
  
    /* ── SMOOTH ACTIVE NAV HIGHLIGHT ── */
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
  
    function updateActiveLink() {
      let current = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 100;
        if (window.scrollY >= top) current = sec.getAttribute('id');
      });
  
      navAnchors.forEach(a => {
        const href = a.getAttribute('href').replace('#', '');
        a.style.color = href === current ? 'var(--gold)' : '';
      });
    }
  
    window.addEventListener('scroll', updateActiveLink, { passive: true });
  
    /* ── CARD TILT EFFECT (desktop only) ── */
    if (!('ontouchstart' in window)) {
      document.querySelectorAll('.menu-card').forEach(card => {
        card.addEventListener('mousemove', e => {
          const r   = card.getBoundingClientRect();
          const cx  = r.left + r.width  / 2;
          const cy  = r.top  + r.height / 2;
          const dx  = (e.clientX - cx) / (r.width  / 2);
          const dy  = (e.clientY - cy) / (r.height / 2);
          card.style.transform =
            `translateY(-8px) scale(1.01) rotateY(${dx * 3}deg) rotateX(${-dy * 3}deg)`;
        });
  
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
          card.style.transition = 'transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.38s';
        });
  
        card.addEventListener('mouseenter', () => {
          card.style.transition = 'transform 0.15s ease, box-shadow 0.38s';
        });
      });
    }
  
    /* ── HERO SCROLL FADE ── */
    const heroContent = document.querySelector('.hero-content');
  
    function heroFade() {
      if (!heroContent) return;
      const vy = window.scrollY / window.innerHeight;
      heroContent.style.opacity  = Math.max(0, 1 - vy * 2.2);
      heroContent.style.transform = `translateY(${vy * 40}px)`;
    }
  
    window.addEventListener('scroll', heroFade, { passive: true });
  
  })();