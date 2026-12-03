/* Vansure site script v2 (Dec 2026). Loaded site-wide from the Webflow head with defer, at a
   pinned commit. Works with site/vansure-site-v2.css.
   1. Contrast safety net: the stylesheet already sets the deeper teal and grey for every
      component found on the site. This catches anything new by adding the classes
      vct / vcb / vcg, which the stylesheet colours the same way.
   2. Product pages: adds the quote button under "How Vansure works" and turns the eligibility
      card into the first FAQ. The stylesheet hides the sections this replaces. */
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
      if (c.backgroundColor === TEAL && c.color === WHITE) { e.classList.add('vcb'); return; }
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
    r.innerHTML = '<a class="vs-home-btn" style="background:#007A74;color:#fff">Start Your Quote</a>' +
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

  function ready() {
    if (PRODUCT.test(location.pathname)) { quoteButton(); eligibilityFaq(); }
    contrast();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
  window.addEventListener('load', contrast);
  document.addEventListener('click', function () { setTimeout(contrast, 450); });
})();
