/**
 * Intersection Observer Module
 * Handles scroll-triggered animations and reveal effects
 */

const IntersectionAnimations = (function() {
  'use strict';

  // Configuration
  const DEFAULT_OPTIONS = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };

  // Animation classes
  const REVEAL_CLASSES = [
    'reveal',
    'slide-up',
    'slide-down',
    'slide-left',
    'slide-right',
    'fade-in'
  ];

  // Stagger delay for child elements
  const STAGGER_DELAY = 100;

  let observers = [];

  /**
   * Initialize all intersection observers
   */
  function init() {
    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Immediately show all elements
      document.querySelectorAll(REVEAL_CLASSES.map(c => `.${c}`).join(', '))
        .forEach(el => el.classList.add('visible'));
      return;
    }

    initRevealObserver();
    initStaggerObserver();
    initCounterObserver();
    initProgressObserver();
  }

  /**
   * Standard reveal observer
   */
  function initRevealObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after animation to improve performance
          observer.unobserve(entry.target);
        }
      });
    }, DEFAULT_OPTIONS);

    document.querySelectorAll(REVEAL_CLASSES.map(c => `.${c}`).join(', '))
      .forEach(el => observer.observe(el));

    observers.push(observer);
  }

  /**
   * Stagger observer for grouped elements
   */
  function initStaggerObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const container = entry.target;
          const items = container.querySelectorAll('[data-stagger]');

          items.forEach((item, index) => {
            const delay = item.dataset.staggerDelay
              ? parseInt(item.dataset.staggerDelay, 10)
              : index * STAGGER_DELAY;

            setTimeout(() => {
              item.classList.add('visible');
            }, delay);
          });

          observer.unobserve(container);
        }
      });
    }, { ...DEFAULT_OPTIONS, rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('[data-stagger-container]').forEach(el => {
      observer.observe(el);
    });

    observers.push(observer);
  }

  /**
   * Counter animation observer
   */
  function initCounterObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { ...DEFAULT_OPTIONS, threshold: 0.5 });

    document.querySelectorAll('[data-counter]').forEach(el => {
      observer.observe(el);
    });

    observers.push(observer);
  }

  /**
   * Animate numeric counter
   */
  function animateCounter(element) {
    const target = parseFloat(element.dataset.counter);
    const duration = parseInt(element.dataset.counterDuration || '2000', 10);
    const decimals = parseInt(element.dataset.counterDecimals || '0', 10);
    const prefix = element.dataset.counterPrefix || '';
    const suffix = element.dataset.counterSuffix || '';
    const easing = element.dataset.counterEasing || 'easeOutQuart';

    const startTime = performance.now();
    const startValue = 0;

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easingFunctions[easing](progress);
      const currentValue = startValue + (target - startValue) * easedProgress;

      element.textContent = prefix + currentValue.toFixed(decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  /**
   * Easing functions for counters
   */
  const easingFunctions = {
    linear: t => t,
    easeOutQuart: t => 1 - Math.pow(1 - t, 4),
    easeOutCubic: t => 1 - Math.pow(1 - t, 3),
    easeOutExpo: t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
  };

  /**
   * Progress bar observer
   */
  function initProgressObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const progressBar = entry.target.querySelector('.progress-bar');
          const targetWidth = entry.target.dataset.progress || '100%';

          if (progressBar) {
            // Force reflow for animation
            progressBar.style.width = '0%';
            progressBar.offsetHeight; // reflow
            progressBar.style.width = targetWidth;
          }

          observer.unobserve(entry.target);
        }
      });
    }, { ...DEFAULT_OPTIONS, threshold: 0.3 });

    document.querySelectorAll('[data-progress]').forEach(el => {
      observer.observe(el);
    });

    observers.push(observer);
  }

  /**
   * Refresh all observers (useful after dynamic content loading)
   */
  function refresh() {
    observers.forEach(observer => {
      // Get all observed elements and re-observe
      // Note: IntersectionObserver doesn't expose observed elements
      // So we re-initialize
    });
    // Re-init would be better handled by destroying and recreating
    // For now, just re-run init for new elements
    initNewElements();
  }

  /**
   * Initialize animations for newly added elements
   */
  function initNewElements() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll(REVEAL_CLASSES.map(c => `.${c}:not(.visible)`).join(', '))
        .forEach(el => el.classList.add('visible'));
      return;
    }

    // Only observe elements not yet observed
    const revealElements = document.querySelectorAll(
      REVEAL_CLASSES.map(c => `.${c}:not(.visible)`).join(', ')
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, DEFAULT_OPTIONS);

    revealElements.forEach(el => observer.observe(el));
    observers.push(observer);
  }

  /**
   * Destroy all observers
   */
  function destroy() {
    observers.forEach(observer => observer.disconnect());
    observers = [];
  }

  // Public API
  return {
    init,
    refresh,
    initNewElements,
    destroy,
    animateCounter
  };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => IntersectionAnimations.init());
} else {
  IntersectionAnimations.init();
}

// Re-initialize when language changes (new content loaded)
window.addEventListener('languageChanged', () => {
  // Small delay to allow DOM updates
  setTimeout(() => IntersectionAnimations.initNewElements(), 50);
});

// Export
window.IntersectionAnimations = IntersectionAnimations;