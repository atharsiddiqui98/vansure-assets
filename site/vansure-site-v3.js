/* Vansure site script v3 (Dec 2026). Loaded site-wide from the Webflow head with defer, at a
   pinned commit. Works with site/vansure-site-v3.css.
   1. Contrast safety net: the stylesheet already sets the deeper teal and grey for every
      component found on the site. This catches anything new by adding the classes
      vct / vcg, which the stylesheet colours the same way.
   2. Product pages: adds the quote button under "How Vansure works" and turns the eligibility
      card into the first FAQ. The stylesheet hides the sections this replaces.
   3. Scroll motion on the pages that had none: blocks below the first screen fade up as they
      come into view. The first screen is handled by the stylesheet. */
(function () {
  'use strict';

  /* ---------- 1. Contrast safety net ---------- */
  var TEAL = 'rgb(0, 165, 157)', WHITE = 'rgb(255, 255, 255)';
  var GREYS = ['rgb(111, 122, 140)', 'rgb(102, 118, 138)'];
  var K = [0.2126, 0.7152, 0.0722];

  function lum(c) {
    var m = c.match(/[\d.]+/g);
    if (!m) return 1;
    var s = 0;
    for (var i = 0; i < 3; i++) {
      var v = m[i] / 255;
      s += K[i] * (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    }
    return s;
  }
  /* Luminance of the nearest background behind an element (1 = white). */
  function backLum(e) {
    for (; e && e.nodeType === 1; e = e.parentElement) {
      var c = getComputedStyle(e), g = c.backgroundImage;
      if (g && g !== 'none' && g.indexOf('url(') < 0) {
        var m = g.match(/rgba?\([^)]+\)/g);
        if (m) {
          var t = 0;
          m.forEach(function (x) { t += lum(x); });
          return t / m.length;
        }
      }
      if (g && g.indexOf('url(') >= 0) return 0;
      var b = c.backgroundColor.match(/[\d.]+/g);
      if (b && (b.length < 4 || +b[3] > 0.5)) return lum(c.backgroundColor);
    }
    return 1;
  }
  function hasOwnText(e) {
    for (var n = e.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.textContent.trim()) return true;
    }
    return false;
  }
  function contrast() {
    document.querySelectorAll('body *').forEach(function (e) {
      var c = getComputedStyle(e);
      if (c.backgroundColor === TEAL && c.color === WHITE) return; /* buttons keep brand teal */
      if (!hasOwnText(e) || parseFloat(c.fontSize) >= 24) return;
      if (c.color === TEAL && backLum(e) > 0.6) e.classList.add('vct');
      else if (GREYS.indexOf(c.color) >= 0 && backLum(e) > 0.6) e.classList.add('vcg');
    });
  }

  /* ---------- 2. Product pages ---------- */
  var PRODUCT = /^\/insurance\/(life|term-life|permanent-life|critical-illness|disability|mortgage-protection|travel|visitor-to-canada|super-visa)\/?$/;

  function quoteButton() {
    if (!document.getElementById('vs-home-coverage')) return;
    var how = [].filter.call(document.querySelectorAll('.vs-home-eyebrow'), function (e) {
      return /how it works/i.test(e.textContent);
    })[0];
    if (!how) return;
    how.textContent = 'How Vansure works';
    var q = document.querySelector('.vs-home-hero .vs-home-btn-primary');
    var r = document.createElement('div');
    r.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;margin-top:32px';
    r.innerHTML = '<a class="vs-home-btn" style="background:#00A59D;color:#fff">Start Your Quote</a>' +
      '<a href="/contact" style="color:#007A74;font-weight:600;font-size:15px;text-decoration:none">Talk to a broker &rarr;</a>';
    r.firstChild.href = q ? q.href : 'https://app.vansure.ca/quote';
    how.closest('.vs-home-container').appendChild(r);
  }

  function eligibilityFaq() {
    var c = document.getElementById('vs-home-coverage'), w = c && c.nextElementSibling;
    var l = document.querySelector('.vs-home-faq-list');
    if (!w || !l || !document.querySelector('.vs-home-trust-strip')) return;
    var k = [].filter.call(w.querySelectorAll('.vs-home-eligibility-card'), function (x) {
      var h = x.querySelector('h3');
      return h && /affect/i.test(h.textContent);
    })[0];
    if (!k) return;
    var t = k.querySelector('h3').textContent.trim()
      .replace(/^What may affect /i, 'What may affect my ').replace(/\??$/, '?');
    var p = [].map.call(k.querySelectorAll('li span:last-child'), function (x) { return x.textContent.trim(); });
    var n = k.querySelector('.vs-home-note-box');
    var i = document.createElement('div');
    i.className = 'vs-home-faq-item';
    i.innerHTML = '<button class="vs-home-faq-question" type="button"><span></span><div class="vs-home-faq-icon">+</div></button>' +
      '<div class="vs-home-faq-answer"><p></p></div>';
    i.querySelector('span').textContent = t;
    i.querySelector('p').textContent = p.join('. ') + '.' + (n ? ' ' + n.textContent.trim() : '');
    l.insertBefore(i, l.firstChild);
    var a = i.querySelector('.vs-home-faq-answer');
    i.querySelector('button').addEventListener('click', function () {
      var o = i.classList.contains('is-open');
      [].forEach.call(l.querySelectorAll('.vs-home-faq-item'), function (x) {
        x.classList.remove('is-open');
        var y = x.querySelector('.vs-home-faq-answer');
        if (y) y.style.maxHeight = null;
      });
      if (!o) { i.classList.add('is-open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
    l.addEventListener('click', function (e) {
      if (!i.contains(e.target)) { i.classList.remove('is-open'); a.style.maxHeight = null; }
    });
  }

  /* ---------- 3. Scroll motion for pages without their own ---------- */
  var MOTION_ROOTS = 'main.vlc,.vs-faq-main,.vcl-wrap,.vs-legal-section,.vs-qstart-pills-strip,.vs-qstart-browse';
  var MAX_BLOCK = 520; /* px: taller blocks are split into their children */

  function scrollMotion() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    /* The Insurance hub also has the tools strip under its product list. */
    var roots = document.querySelectorAll(document.querySelector('.vs-qstart-browse') ? MOTION_ROOTS + ',.vtk' : MOTION_ROOTS);
    if (!roots.length) return;
    var vh = window.innerHeight, blocks = [];

    function walk(e) {
      var tag = e.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE') return;
      var c = getComputedStyle(e);
      if (c.display === 'contents') { [].forEach.call(e.children, walk); return; } /* wrapper with no box */
      var r = e.getBoundingClientRect();
      if (r.height < 8 || r.width < 8) return;
      if (c.display === 'none' || c.visibility === 'hidden' || c.position === 'fixed' || c.position === 'sticky') return;
      /* A card (rounded box with its own border, shadow or fill) arrives as one piece. */
      var card = parseFloat(c.borderTopLeftRadius) > 0 && r.height <= Math.max(vh * 1.25, 900) &&
        (c.boxShadow !== 'none' || parseFloat(c.borderTopWidth) > 0 || (c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent'));
      if (!card && r.height > MAX_BLOCK && e.children.length) { [].forEach.call(e.children, walk); return; }
      if (r.top + window.scrollY < vh) return; /* first screen: the stylesheet animates it */
      blocks.push({ el: e, up: c.transform === 'none' && c.display !== 'inline' });
    }
    [].forEach.call(roots, function (root) {
      if (root.closest('.vsa')) return;
      [].forEach.call(root.children, walk);
    });
    if (!blocks.length) return;

    function done(el) { el.classList.remove('vsa', 'vsa-up', 'vsa-in'); }
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        setTimeout(function () {
          el.classList.add('vsa-in');
          setTimeout(function () { done(el); }, 750);
        }, Math.min(n++, 6) * 70);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });

    blocks.forEach(function (b) {
      b.el.classList.add('vsa');
      if (b.up) b.el.classList.add('vsa-up');
      io.observe(b.el);
    });
    /* Safety net: if a waiting block is ever shown some other way (a filter, a tab, a jump
       link), never leave it invisible for long. */
    window.addEventListener('hashchange', function () {
      setTimeout(function () { blocks.forEach(function (b) { if (b.el.classList.contains('vsa') && b.el.getBoundingClientRect().top < window.innerHeight) { b.el.classList.add('vsa-in'); setTimeout(function () { done(b.el); }, 750); } }); }, 400);
    });
  }

  /* 6. Product pages: the hero drawing for this product, and the "Vee explains" box under the FAQ
     heading. Vee explains what the product is in one short sentence and never advises. The drawings
     live in img/product/ next to this file's folder; the stylesheet keeps the old picture hidden
     until the drawing is set. */
  var VEE = {
    'life': 'Life insurance pays a tax-free lump sum to the people you name if you die while covered.',
    'term-life': 'Term life insurance covers you for a set number of years, such as 10, 20 or 30.',
    'permanent-life': 'Permanent life insurance covers you for your whole life, not a set number of years.',
    'critical-illness': 'Critical illness insurance pays a lump sum if you are diagnosed with a covered condition.',
    'disability': 'Disability insurance replaces part of your income if an illness or injury stops you from working.',
    'mortgage-protection': 'Mortgage protection is coverage meant to keep your mortgage paid if you die or cannot work.',
    'travel': 'Travel insurance covers emergency medical costs and trip problems while you\u2019re away.',
    'visitor-to-canada': 'Visitor to Canada insurance covers emergency medical costs for people visiting Canada.',
    'super-visa': 'Super Visa insurance is the medical coverage parents and grandparents need for a Super Visa.'
  };
  function productHero() {
    var m = PRODUCT.exec(location.pathname); if (!m) return;
    var slug = m[1], me = document.querySelector('script[src*="vansure-site-v3.js"]');
    var base = me ? me.src.replace(/site\/vansure-site-v3\.js.*$/, '') : '';
    var img = document.querySelector('.vs-home-hero-card-photo img');
    if (img && base) {
      img.removeAttribute('srcset');
      img.alt = '';
      img.src = base + 'img/product/hero-' + slug + '.svg';
      img.setAttribute('data-vs-art', '');
    } else if (img) { img.setAttribute('data-vs-art', ''); }
    var left = document.querySelector('.vs-home-faq-left');
    if (left && VEE[slug] && !left.querySelector('.vs-vee-explains')) {
      var box = document.createElement('aside');
      box.className = 'vs-vee-explains';
      box.setAttribute('aria-label', 'Vee explains');
      var v = document.createElement('img');
      v.src = base + 'img/learn/teacher-vee-crop-240.webp'; v.alt = ''; v.width = 112; v.height = 112; v.loading = 'lazy';
      var d = document.createElement('div'), e = document.createElement('div'), p = document.createElement('p');
      e.className = 'vs-vee-eye'; e.textContent = 'Vee explains'; p.textContent = VEE[slug];
      d.appendChild(e); d.appendChild(p); box.appendChild(v); box.appendChild(d); left.appendChild(box);
    }
  }

  function ready() {
    if (PRODUCT.test(location.pathname)) { quoteButton(); eligibilityFaq(); productHero(); }
    contrast();
    scrollMotion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  window.addEventListener('load', contrast);
  document.addEventListener('click', function () { setTimeout(contrast, 450); });
})();
