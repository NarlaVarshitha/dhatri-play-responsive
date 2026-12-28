/* Dhatri Play — Interactive Motion & Micro-Interaction Engine */
(function () {
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Top Scroll Progress Bar
  var progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  var ticking = false;
  function updateProgress() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
  updateProgress();

  if (prefersReduced) return;

  // 2. Hero Entrance Choreography (above-the-fold first section)
  var firstSection = document.querySelector('main > section:first-of-type');
  if (firstSection) {
    var heroTargets = firstSection.querySelectorAll('h1, h2, p, .play-btn, img');
    heroTargets.forEach(function (el, idx) {
      if (idx < 6) {
        el.classList.add('hero-enter');
        if (idx > 0 && idx <= 4) {
          el.classList.add('hero-enter-delay-' + idx);
        }
      }
    });
  }

  // 3. Canvas-Safe Scroll-Triggered Staggered Spring Reveals (activated on scroll)
  var scrollArmed = false;
  var revealCandidates = Array.prototype.slice.call(
    document.querySelectorAll('.play-card, main section h2, main blockquote, main aside')
  );

  function armScrollReveal() {
    if (scrollArmed) return;
    scrollArmed = true;
    if (!('IntersectionObserver' in window)) return;

    var vh = window.innerHeight || 800;
    var io = new IntersectionObserver(function (entries) {
      var batchIdx = 0;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var target = entry.target;
          var delay = Math.min(batchIdx * 55, 275);
          target.style.animationDelay = delay + 'ms';
          target.classList.add('animate-scroll-spring');
          io.unobserve(target);
          batchIdx++;
        }
      });
    }, { threshold: 0.08 });

    revealCandidates.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > vh * 0.85) {
        io.observe(el);
      }
    });
  }

  window.addEventListener('scroll', armScrollReveal, { once: true, passive: true });
  window.addEventListener('wheel', armScrollReveal, { once: true, passive: true });
  window.addEventListener('touchmove', armScrollReveal, { once: true, passive: true });

  // 4. Interactive 3D Perspective Tilt & Cursor Spotlight on Cards (pointer devices)
  var hasHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  if (hasHover) {
    var cards = document.querySelectorAll('.play-card');
    cards.forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var px = (x / rect.width) * 100;
        var py = (y / rect.height) * 100;
        card.style.setProperty('--mouse-x', px.toFixed(1) + '%');
        card.style.setProperty('--mouse-y', py.toFixed(1) + '%');

        var rotY = ((x / rect.width) - 0.5) * 6;
        var rotX = ((y / rect.height) - 0.5) * -6;
        card.style.transform =
          'perspective(900px) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) translateY(-8px) scale(1.012)';
      });

      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  // 5. Tactile Ripple Effect on Playful Buttons
  document.addEventListener('pointerdown', function (e) {
    var btn = e.target.closest && e.target.closest('.play-btn');
    if (!btn) return;
    var rect = btn.getBoundingClientRect();
    var ripple = document.createElement('span');
    ripple.className = 'play-ripple';
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    btn.appendChild(ripple);
    setTimeout(function () {
      if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
    }, 550);
  });

  // 6. Spring Pop-In on Filter / Tab Changes
  function triggerCardPop() {
    var visibleCards = document.querySelectorAll('.eq-card:not(.hidden), .prod-card:not(.hidden), .gallery-card:not(.hidden)');
    visibleCards.forEach(function (card, idx) {
      card.classList.remove('animate-card-pop');
      void card.offsetWidth;
      card.style.animationDelay = Math.min(idx * 45, 240) + 'ms';
      card.classList.add('animate-card-pop');
    });
  }

  document.addEventListener('change', function (e) {
    if (e.target.matches && e.target.matches('.eq-filter, .prod-filter')) {
      setTimeout(triggerCardPop, 10);
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.proj-tab, #reset-filters-btn, #empty-reset-btn')) {
      setTimeout(triggerCardPop, 10);
    }
  });
})();
