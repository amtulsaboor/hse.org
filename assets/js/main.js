/* =========================================================
   Unique Institute of Fire & Industrial Safety Engineering
   Main JavaScript
========================================================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* ---------- AOS Animations ---------- */
    if (window.AOS) {
      AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 80
      });
    }

    /* ---------- Sticky Navbar shrink on scroll ---------- */
    var nav = document.getElementById('mainNav');
    var backToTop = document.getElementById('backToTop');

    function onScroll() {
      if (nav) {
        if (window.scrollY > 60) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      }
      if (backToTop) {
        if (window.scrollY > 400) {
          backToTop.classList.add('show');
        } else {
          backToTop.classList.remove('show');
        }
      }
    }
    window.addEventListener('scroll', onScroll);
    onScroll();

    /* ---------- Back to Top ---------- */
    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* ---------- Current Year in Footer ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    /* ---------- Animated Counters ---------- */
    var counters = document.querySelectorAll('.counter');
    var countersStarted = false;

    function animateCounter(el) {
      var target = parseInt(el.getAttribute('data-target'), 10) || 0;
      var duration = 2000;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var value = Math.floor(progress * target);
        el.textContent = value.toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString();
        }
      }
      requestAnimationFrame(step);
    }

    function checkCounters() {
      if (countersStarted || !counters.length) return;
      var statsSection = document.querySelector('.stats-section');
      if (!statsSection) return;
      var rect = statsSection.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100 && rect.bottom > 0) {
        countersStarted = true;
        counters.forEach(animateCounter);
      }
    }

    if ('IntersectionObserver' in window && counters.length) {
      var statsSection = document.querySelector('.stats-section');
      if (statsSection) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !countersStarted) {
              countersStarted = true;
              counters.forEach(animateCounter);
              observer.disconnect();
            }
          });
        }, { threshold: 0.3 });
        observer.observe(statsSection);
      }
    } else {
      window.addEventListener('scroll', checkCounters);
      checkCounters();
    }

    /* ---------- Smooth scroll for in-page anchors ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId.length > 1) {
          var targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            var offset = 80;
            var top = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });
          }
        }
      });
    });

    /* ---------- Gallery Filtering ---------- */
    var filterBtns = document.querySelectorAll('.filter-btn');
    var galleryCells = document.querySelectorAll('.gallery-cell');
    if (filterBtns.length && galleryCells.length) {
      filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterBtns.forEach(function (b) { b.classList.remove('active'); });
          this.classList.add('active');
          var filter = this.getAttribute('data-filter');
          galleryCells.forEach(function (cell) {
            var cat = cell.getAttribute('data-category');
            if (filter === 'all' || cat === filter) {
              cell.classList.remove('hide');
            } else {
              cell.classList.add('hide');
            }
          });
          if (window.AOS) AOS.refresh();
        });
      });
    }

    /* ---------- Form Handling (admission + contact) ---------- */
    function handleForm(formId, msgId, successText) {
      var form = document.getElementById(formId);
      var msg = document.getElementById(msgId);
      if (!form) return;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          if (msg) { msg.className = 'form-feedback error'; msg.textContent = 'Please fill in all required fields correctly.'; }
          return;
        }
        if (msg) { msg.className = 'form-feedback success'; msg.textContent = successText; }
        form.reset();
        form.classList.remove('was-validated');
      });
    }
    handleForm('admissionEnquiryForm', 'admissionFormMsg', 'Thank you! Your admission enquiry has been received. Our team will contact you shortly.');
    handleForm('contactForm', 'contactFormMsg', 'Thank you for reaching out! We will get back to you soon.');

    /* ---------- Auto-close mobile menu on link click ---------- */
    var navLinks = document.querySelectorAll('#mainMenu .nav-link:not(.dropdown-toggle)');
    var menuCollapse = document.getElementById('mainMenu');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (menuCollapse && menuCollapse.classList.contains('show') && window.bootstrap) {
          var bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });

  });
})();
