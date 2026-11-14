/**
 * Main Application Module
 * Core functionality: navigation, mobile menu, smooth scroll, header effects
 */

const App = (function() {
  'use strict';

  // DOM Elements
  let header = null;
  let navToggle = null;
  let nav = null;
  let navLinks = null;

  // State
  let isMenuOpen = false;
  let lastScrollY = 0;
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
    initActiveNavHighlight();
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
  }

  /**
   * Toggle mobile menu
   */
  function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    navToggle.classList.toggle('active', isMenuOpen);
    nav.classList.toggle('open', isMenuOpen);
    navToggle.setAttribute('aria-expanded', isMenuOpen);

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
    navToggle.classList.remove('active');
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /**
   * Handle header scroll effect
   */
  function handleHeaderScroll() {
    if (!header) return;
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 20);
  }

  /**
   * Scroll handler with requestAnimationFrame
   */
  function onScroll() {
    lastScrollY = window.scrollY;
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
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && isMenuOpen) {
      closeMobileMenu();
    }
  }

  /**
   * Initialize smooth scroll for anchor links
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#0') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerHeight = header?.offsetHeight || 72;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Update URL without scrolling
          history.pushState(null, '', href);
        }
      });
    });
  }

  /**
   * Initialize skip link functionality
   */
  function initSkipLink() {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
      skipLink.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  /**
   * Highlight active nav link based on scroll position
   */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return;

    const observerOptions = {
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          updateActiveNavLink(id);
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }

  /**
   * Update active nav link
   */
  function updateActiveNavLink(activeId) {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === `#${activeId}`;
      link.classList.toggle('active', isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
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