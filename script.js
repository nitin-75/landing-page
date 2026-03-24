(function () {
  'use strict';

  // ----- Intersection Observer: scroll-triggered animations -----
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: unobserve after visible so we don't keep toggling
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  function observeElements() {
    document.querySelectorAll('[data-animate]').forEach(function (el) {
      observer.observe(el);
    });
  }

  // ----- Hero entrance: run on load -----
  function initHero() {
    var titleLines = document.querySelectorAll('.hero-title .line');
    var subtitle = document.querySelector('.hero-subtitle');
    var cta = document.querySelector('.hero-cta');
    var stats = document.querySelector('.hero-stats');

    function showHero() {
      titleLines.forEach(function (line, i) {
        setTimeout(function () {
          line.classList.add('visible');
        }, 100 + i * 120);
      });
      if (subtitle) setTimeout(function () { subtitle.classList.add('visible'); }, 380);
      if (cta) setTimeout(function () { cta.classList.add('visible'); }, 520);
      if (stats) setTimeout(function () { stats.classList.add('visible'); }, 640);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showHero);
    } else {
      showHero();
    }
  }

  // ----- Counter animation for "50000+ Reports" -----
  function animateCounter(el, target, duration) {
    if (!el || !target) return;
    var start = 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var easeOut = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(start + (target - start) * easeOut);
      el.textContent = current.toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = (target).toLocaleString('en-IN') + '+';
    }

    requestAnimationFrame(step);
  }

  function initCounter() {
    var statNum = document.querySelector('.stat-num[data-count]');
    if (!statNum) return;
    var target = parseInt(statNum.getAttribute('data-count'), 10) || 50000;

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(statNum, target, 1800);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counterObserver.observe(statNum);
  }

  // ----- Buy button: smooth scroll + ripple -----
  function createRipple(e, btn) {
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    var x = e.clientX - rect.left - size / 2;
    var y = e.clientY - rect.top - size / 2;
    var ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    btn.appendChild(ripple);
    setTimeout(function () { ripple.remove(); }, 600);
  }

  function initBuyButtons() {
    document.querySelectorAll('a[href="#buy"], #buy-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var target = document.getElementById('buy');
        if (target) {
          e.preventDefault();
          createRipple(e, btn);
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.classList.add('visible');
        }
      });
    });
  }

  // ----- Ripple on all .btn-ripple -----
  document.querySelectorAll('.btn-ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (!btn.href || btn.getAttribute('href') === '#') createRipple(e, btn);
    });
  });

  // ----- Parallax: orb wrappers move slightly on scroll -----
  var wraps = document.querySelectorAll('.parallax-orb-wrap');
  function parallaxOrbs() {
    var scrollY = window.scrollY || window.pageYOffset;
    var r = 0.06;
    if (wraps[0]) wraps[0].style.transform = 'translateY(' + scrollY * -r + 'px)';
    if (wraps[1]) wraps[1].style.transform = 'translateY(' + scrollY * r + 'px)';
    if (wraps[2]) wraps[2].style.transform = 'translate(-50%, calc(-50% + ' + scrollY * r * 0.5 + 'px))';
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(parallaxOrbs); }, { passive: true });

  // ----- Hero: subtle tilt toward mouse -----
  var hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      var tiltX = y * 4;
      var tiltY = -x * 4;
      hero.style.transform = 'perspective(800px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)';
    });
    hero.addEventListener('mouseleave', function () {
      hero.style.transform = '';
    });
  }

  // ----- CTA box: subtle tilt toward mouse -----
  var ctaBox = document.querySelector('.cta-box-tilt');
  if (ctaBox) {
    ctaBox.addEventListener('mousemove', function (e) {
      var rect = ctaBox.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      var tiltX = y * 5;
      var tiltY = -x * 5;
      ctaBox.style.transform = 'perspective(1000px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) translateZ(0) scale(1)';
    });
    ctaBox.addEventListener('mouseleave', function () {
      ctaBox.style.transform = '';
    });
  }

  // ----- Header: add .scrolled on scroll -----
  var header = document.querySelector('.header');
  if (header) {
    function toggleHeaderScroll() {
      if (window.scrollY > 60) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
    window.addEventListener('scroll', toggleHeaderScroll, { passive: true });
    toggleHeaderScroll();
  }

  // ----- FAQ accordion -----
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('is-open'); });
      document.querySelectorAll('.faq-question').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ----- Hero countdown (Hr : Min : Sec) -----
  var ch = document.getElementById('ch');
  var cm = document.getElementById('cm');
  var cs = document.getElementById('cs');
  if (ch && cm && cs) {
    var heroH = 1, heroM = 24, heroS = 36;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function heroTick() {
      if (heroS === 0 && heroM === 0 && heroH === 0) return;
      if (heroS === 0) { heroS = 59; if (heroM === 0) { heroM = 59; heroH--; } else heroM--; }
      else heroS--;
      ch.textContent = pad(heroH);
      cm.textContent = pad(heroM);
      cs.textContent = pad(heroS);
    }
    setInterval(heroTick, 1000);
  }

  // ----- CTA countdown (Min : Sec) -----
  var countdownEl = document.getElementById('countdown');
  if (countdownEl) {
    var mins = 14;
    var secs = 59;
    function tick() {
      if (secs === 0 && mins === 0) return;
      if (secs === 0) { mins--; secs = 59; }
      else secs--;
      countdownEl.textContent = (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
    }
    setInterval(tick, 1000);
  }

  // ----- Testimonials carousel: auto-slide every 3 seconds -----
  function initTestimonialsCarousel() {
    var slidesWrap = document.getElementById('testimonials-slides');
    var dotsWrap = document.getElementById('testimonials-dots');
    if (!slidesWrap || !dotsWrap) return;

    var slides = slidesWrap.querySelectorAll('.testimonial-slide');
    var dots = dotsWrap.querySelectorAll('.testimonials-dot');
    if (!slides.length || !dots.length) return;

    var idx = 0;
    var timer = null;

    function goTo(i) {
      idx = (i + slides.length) % slides.length;
      slidesWrap.style.transform = 'translateX(-' + (idx * 100) + '%)';
      dots.forEach(function (dot, dotIdx) {
        dot.classList.toggle('is-active', dotIdx === idx);
      });
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(function () {
        goTo(idx + 1);
      }, 3000);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    dots.forEach(function (dot, dotIdx) {
      dot.addEventListener('click', function () {
        goTo(dotIdx);
        startAuto();
      });
    });

    slidesWrap.addEventListener('mouseenter', stopAuto);
    slidesWrap.addEventListener('mouseleave', startAuto);

    goTo(0);
    startAuto();
  }

  // ----- Run all -----
  initHero();
  observeElements();
  initCounter();
  initBuyButtons();
  initTestimonialsCarousel();
})();
