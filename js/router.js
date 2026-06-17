/* ============================================================
   LBH Nubis Jaya Justitie — Router & Interactions
   ============================================================ */

(function () {
  'use strict';

  /* ---------- DOM References ---------- */
  const pages       = document.querySelectorAll('.page');
  const navLinks    = document.querySelectorAll('.navbar__link');
  const navbar      = document.querySelector('.navbar');
  const toggle      = document.querySelector('.navbar__toggle');
  const navMenu     = document.querySelector('.navbar__links');
  const transition  = document.querySelector('.page-transition');
  const contactForm = document.getElementById('contactForm');

  const DEFAULT_ROUTE = 'beranda';

  /* ---------- Router ---------- */
  function getRoute() {
    const hash = window.location.hash.replace('#', '').trim();
    return hash || DEFAULT_ROUTE;
  }

  function navigateTo(route) {
    // Hide all pages
    pages.forEach(function (page) {
      page.classList.remove('active');
    });

    // Show target page
    const target = document.getElementById('page-' + route);
    if (target) {
      target.classList.add('active');
      // Force reflow then trigger entrance
      void target.offsetWidth;
      target.style.opacity = '1';
      target.style.transform = 'translateY(0)';

      // Trigger reveal animations inside this page
      requestAnimationFrame(function () {
        triggerReveals(target);
      });
    }

    // Update nav active state
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('data-route') === route) {
        link.classList.add('active');
      }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Close mobile menu if open
    if (navMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  }

  function handleRouteChange() {
    const route = getRoute();
    navigateTo(route);
  }

  /* ---------- Page Transition ---------- */
  function hideTransition() {
    if (transition) {
      transition.classList.add('hidden');
      setTimeout(function () {
        transition.style.display = 'none';
      }, 500);
    }
  }

  /* ---------- Reveal on Scroll ---------- */
  function triggerReveals(container) {
    const reveals = container.querySelectorAll('.reveal');
    reveals.forEach(function (el, index) {
      setTimeout(function () {
        el.classList.add('visible');
      }, 120 * index);
    });
  }

  /* ---------- Scroll Observer for reveals ---------- */
  function initScrollObserver() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Navbar Scroll Effect ---------- */
  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* ---------- Mobile Menu ---------- */
  function closeMobileMenu() {
    toggle.classList.remove('open');
    navMenu.classList.remove('open');
  }

  function toggleMobileMenu() {
    toggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  }

  /* ---------- Contact Form ---------- */
  function handleFormSubmit(e) {
    e.preventDefault();

    var nama  = document.getElementById('formNama').value.trim();
    var email = document.getElementById('formEmail').value.trim();
    var pesan = document.getElementById('formPesan').value.trim();

    if (!nama || !email || !pesan) {
      showFormMessage('Mohon lengkapi semua kolom.', 'error');
      return;
    }

    // Simulate submission
    var btn = contactForm.querySelector('.btn-submit');
    var originalText = btn.innerHTML;
    btn.innerHTML = '<span>Mengirim...</span>';
    btn.disabled = true;

    setTimeout(function () {
      showFormMessage('Pesan Anda telah berhasil dikirim. Kami akan segera menghubungi Anda.', 'success');
      contactForm.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 1200);
  }

  function showFormMessage(message, type) {
    var existing = document.querySelector('.form-message');
    if (existing) existing.remove();

    var div = document.createElement('div');
    div.className = 'form-message';
    div.style.cssText =
      'padding: 1rem; margin-top: 1rem; font-size: .85rem; font-family: Inter, sans-serif; border: 1px solid;' +
      (type === 'success'
        ? 'color: #0F1A2C; background: rgba(184,150,90,.12); border-color: #B8965A;'
        : 'color: #8B0000; background: rgba(139,0,0,.08); border-color: rgba(139,0,0,.2);');

    div.textContent = message;
    contactForm.appendChild(div);

    setTimeout(function () {
      if (div.parentNode) div.remove();
    }, 5000);
  }

  /* ---------- Nav Link Clicks ---------- */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var route = this.getAttribute('data-route');
      window.location.hash = route;
    });
  });

  /* ---------- Init ---------- */
  window.addEventListener('hashchange', handleRouteChange);
  window.addEventListener('scroll', handleScroll, { passive: true });

  if (toggle) {
    toggle.addEventListener('click', toggleMobileMenu);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }

  // Handle clicks on CTA buttons that route
  document.addEventListener('click', function (e) {
    var routeBtn = e.target.closest('[data-navigate]');
    if (routeBtn) {
      e.preventDefault();
      window.location.hash = routeBtn.getAttribute('data-navigate');
    }
  });

  // Initial load
  document.addEventListener('DOMContentLoaded', function () {
    handleRouteChange();
    handleScroll();
    initScrollObserver();

    // Remove page transition after initial load
    setTimeout(hideTransition, 600);
  });

  // If DOM already loaded (script at bottom)
  if (document.readyState !== 'loading') {
    handleRouteChange();
    handleScroll();
    initScrollObserver();
    setTimeout(hideTransition, 600);
  }
})();
