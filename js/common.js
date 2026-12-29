/* ==========================================================================
   Motion Atelier — Shared Navigation, Accessibility & Touch Helpers
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('.site-nav');
    const burger = document.getElementById('navBurger');
    const drawer = document.getElementById('mobileDrawer');
    const motionBtn = document.getElementById('motionToggle');

    // 1. Sticky translucent nav elevation on scroll
    if (nav) {
      const onScroll = () => {
        nav.classList.toggle('is-scrolled', window.scrollY > 8);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // 2. Mobile drawer toggle
    if (burger && drawer) {
      const setOpen = (open) => {
        drawer.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        drawer.setAttribute('aria-hidden', String(!open));
      };

      burger.addEventListener('click', function () {
        setOpen(!drawer.classList.contains('is-open'));
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setOpen(false);
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setOpen(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 900 && drawer.classList.contains('is-open')) {
          setOpen(false);
        }
      });
    }

    // 3. Reduced-motion accessibility toggle (persisted in sessionStorage)
    if (motionBtn) {
      const stored = sessionStorage.getItem('atelier-reduce-motion');
      const applyReduced = (reduced) => {
        document.body.classList.toggle('reduce-motion', reduced);
        motionBtn.setAttribute('aria-pressed', String(reduced));
        const label = motionBtn.querySelector('span');
        if (label) {
          label.textContent = reduced ? '减弱动效：开' : '减弱动效';
        }
      };

      if (stored === '1') {
        applyReduced(true);
      }

      motionBtn.addEventListener('click', function () {
        const next = !document.body.classList.contains('reduce-motion');
        applyReduced(next);
        sessionStorage.setItem('atelier-reduce-motion', next ? '1' : '0');
      });
    }
  });
})();
