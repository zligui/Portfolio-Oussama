/**
 * Main Application Module
 * Core functionality: navigation, mobile menu, smooth scroll, header effects
 */

// Mark document as JS-enabled so scroll-reveal CSS works
document.documentElement.classList.add('js');

const App = (function() {
  'use strict';

  const MOBILE_BREAKPOINT = 1099;
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // DOM Elements
  let header = null;
  let navToggle = null;
  let nav = null;
  let navLinks = null;

  // State
  let isMenuOpen = false;
  let ticking = false;

  /**
   * Initialize core app functionality
   */
  function init() {
    cacheElements();
    bindEvents();
    handleHeaderScroll();
    initSmoothScroll();
    initSkipLink();
    updateToggleLabel();
  }

  /**
   * Cache DOM elements
   */
  function cacheElements() {
    header = document.querySelector('.header');
    navToggle = document.querySelector('.nav-toggle');
    nav = document.querySelector('.nav');
    navLinks = document.querySelectorAll('.nav-link:not([data-lang])');
  }

  /**
   * Bind event listeners
   */
  function bindEvents() {
    // Mobile menu toggle
    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Close menu on nav link click
    navLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        closeMobileMenu();
        navToggle?.focus();
      }
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (isMenuOpen && nav && navToggle &&
          !nav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Header scroll effect
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', debounce(handleResize, 150));

    // Keep the menu button label in sync with the active language
    window.addEventListener('languageChanged', updateToggleLabel);
  }

  /**
   * Update the mobile menu button aria-label for open/close state
   */
  function updateToggleLabel() {
    if (!navToggle) return;
    const content = window.LanguageManager?.getContent?.();
    const label = isMenuOpen
      ? content?.nav?.closeMenu
      : content?.nav?.openMenu;
    if (label) navToggle.setAttribute('aria-label', label);
  }

  /**
   * Toggle mobile menu
   */
  function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    navToggle.classList.toggle('active', isMenuOpen);
    nav.classList.toggle('open', isMenuOpen);
    navToggle.setAttribute('aria-expanded', String(isMenuOpen));
    updateToggleLabel();

    // Prevent body scroll when menu is open
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    // Focus management
    if (isMenuOpen) {
      const firstLink = nav.querySelector('.nav-link');
      firstLink?.focus();
    }
  }

  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    if (!isMenuOpen) return;
    isMenuOpen = false;
    navToggle?.classList.remove('active');
    nav?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    updateToggleLabel();
    document.body.style.overflow = '';
  }

  /**
   * Handle header scroll effect
   */
  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  /**
   * Scroll handler with requestAnimationFrame
   */
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleHeaderScroll();
        ticking = false;
      });
      ticking = true;
    }
  }

  /**
   * Handle window resize
   */
  function handleResize() {
    // Close mobile menu when switching to desktop layout
    if (window.innerWidth > MOBILE_BREAKPOINT && isMenuOpen) {
      closeMobileMenu();
    }
  }

  /**
   * Initialize smooth scroll for in-page anchor links
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#' || href === '#0') return;

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        e.preventDefault();

        if (href === '#top') {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          return;
        }

        const headerHeight = header?.offsetHeight || 72;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });

        // Update URL without jumping
        history.pushState(null, '', href);
      });
    });
  }

  /**
   * Initialize skip link functionality
   */
  function initSkipLink() {
    const skipLink = document.querySelector('.skip-link');
    if (!skipLink) return;

    skipLink.addEventListener('click', function(e) {
      const target = document.getElementById(this.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  /**
   * Debounce utility
   */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Throttle utility
   */
  function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // Public API
  return {
    init,
    closeMobileMenu,
    debounce,
    throttle
  };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}

// Export for global access
window.App = App;
