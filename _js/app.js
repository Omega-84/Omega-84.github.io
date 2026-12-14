(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function track(name, params) {
    if (typeof window.track === 'function') window.track(name, params);
    else if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }

  function initTheme() {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  function initNav() {
    var nav = document.getElementById('navbar');
    var toggle = document.getElementById('navbar-toggle');
    var menu = document.getElementById('navbar-menu');
    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    var back = document.querySelector('.back-to-top');
    function onScroll() {
      if (nav) nav.classList.toggle('is-scrolled', window.pageYOffset > 12);
      if (back) back.classList.toggle('is-visible', window.pageYOffset > 500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (back) {
      back.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function parseLensData() {
    var el = document.getElementById('lens-data');
    if (!el) return [];
    try { return JSON.parse(el.textContent); } catch (e) { return []; }
  }

  function initLens() {
    var pills = Array.prototype.slice.call(document.querySelectorAll('.lens-pill'));
    var blurb = document.getElementById('lens-blurb');
    var lensData = parseLensData();
    if (!pills.length) return;

    var lensMap = {};
    lensData.forEach(function (item) { lensMap[item.id] = item; });

    function targets() {
      // Experience stays fully readable; lens highlights proof (projects/skills/certs).
      return document.querySelectorAll('[data-lenses]:not(.timeline-item)');
    }

    function apply(role) {
      pills.forEach(function (pill) {
        var on = pill.getAttribute('data-lens') === role;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      if (blurb && lensMap[role]) blurb.textContent = lensMap[role].blurb;

      targets().forEach(function (node) {
        var lenses = (node.getAttribute('data-lenses') || '').split(/\s+/).filter(Boolean);
        var match = role === 'all' || lenses.indexOf('all') !== -1 || lenses.indexOf(role) !== -1;
        node.classList.toggle('is-emphasized', role !== 'all' && match);
        node.classList.toggle('is-dimmed', role !== 'all' && !match);
      });

      try {
        var url = new URL(window.location.href);
        if (role === 'all') url.searchParams.delete('role');
        else url.searchParams.set('role', role);
        history.replaceState({}, '', url.pathname + url.search + url.hash);
      } catch (e) {}
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var role = pill.getAttribute('data-lens') || 'all';
        apply(role);
        track('role_lens', { label: role });
      });
    });

    var initial = 'all';
    try {
      var param = new URLSearchParams(window.location.search).get('role');
      if (param && lensMap[param]) initial = param;
    } catch (e) {}
    apply(initial);
  }

  function initProjectFilters() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.project-filters .filter-btn'));
    var rows = Array.prototype.slice.call(document.querySelectorAll('.project-row'));
    if (!buttons.length) return;

    function apply(filter) {
      buttons.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-filter') === filter);
      });
      rows.forEach(function (row) {
        var cat = row.getAttribute('data-category') || '';
        var demo = row.hasAttribute('data-demo');
        var show =
          filter === 'all' ||
          (filter === 'demo' && demo) ||
          cat === filter;
        row.classList.toggle('is-hidden', !show);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-filter') || 'all');
      });
    });
  }

  function initCopyEmail() {
    document.querySelectorAll('.contact-copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-email') || '';
        var label = btn.querySelector('.contact-copy-label');
        var done = btn.querySelector('.contact-copy-done');
        function flash() {
          if (label) label.hidden = true;
          if (done) done.hidden = false;
          setTimeout(function () {
            if (label) label.hidden = false;
            if (done) done.hidden = true;
          }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(flash).catch(function () {
            window.prompt('Copy email', email);
          });
        } else {
          window.prompt('Copy email', email);
        }
        track('copy_email');
      });
    });
  }

  function initReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-aos], .reveal'));
    if (!nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (n) {
        n.classList.add('is-inview');
        n.classList.add('visible');
      });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('is-inview');
        n.classList.add('visible');
      });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = parseInt(el.dataset.delay || '0', 10);
        setTimeout(function () {
          el.classList.add('is-inview');
          el.classList.add('visible');
        }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.08 });
    nodes.forEach(function (el, _, all) {
      if (!el.dataset.delay && el.parentElement) {
        var siblings = Array.prototype.slice.call(el.parentElement.querySelectorAll('[data-aos], .reveal'));
        var idx = siblings.indexOf(el);
        if (idx > 0) el.dataset.delay = String(idx * 90);
      }
      io.observe(el);
    });
  }

  function initTracking() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-track]');
      if (!el) return;
      track(el.dataset.track, { label: el.dataset.trackLabel || '' });
    });
  }

  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.navbar-menu a[href^="#"]'));
    var map = links.map(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      return section ? { link: link, section: section } : null;
    }).filter(Boolean);
    if (!map.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        map.forEach(function (item) {
          item.link.classList.toggle('is-active', item.section === entry.target);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    map.forEach(function (item) { observer.observe(item.section); });
  }

  ready(function () {
    initTheme();
    initNav();
    initLens();
    initProjectFilters();
    initCopyEmail();
    initReveal();
    initTracking();
    initScrollSpy();
  });
})();
