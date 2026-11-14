/**
 * Language Management Module
 * Handles i18n switching between French (default) and English
 */

const LanguageManager = (function() {
  'use strict';

  // State
  let currentLang = 'fr';
  let contentCache = {};
  let isInitialized = false;

  // DOM Elements
  const langToggleFr = document.getElementById('lang-fr');
  const langToggleEn = document.getElementById('lang-en');

  // Supported languages
  const SUPPORTED_LANGS = ['fr', 'en'];
  const DEFAULT_LANG = 'fr';
  const STORAGE_KEY = 'portfolio-lang';

  /**
   * Load content for a specific language
   */
  async function loadContent(lang) {
    if (contentCache[lang]) {
      return contentCache[lang];
    }

    try {
      const response = await fetch(`./assets/data/content.${lang}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load ${lang} content`);
      }
      const data = await response.json();
      contentCache[lang] = data;
      return data;
    } catch (error) {
      console.error(`Error loading ${lang} content:`, error);
      // Fallback to French if English fails
      if (lang !== 'fr' && contentCache.fr) {
        return contentCache.fr;
      }
      throw error;
    }
  }

  /**
   * Apply translations to the DOM
   */
  function applyTranslations(data) {
    // Elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(data, key);
      if (value !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = value;
        } else {
          el.textContent = value;
        }
      }
    });

    // Elements with data-i18n-html attribute (for HTML content)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const value = getNestedValue(data, key);
      if (value !== undefined) {
        el.innerHTML = value;
      }
    });

    // Update document title
    if (data.site?.title) {
      document.title = `${data.site.name} | ${data.site.title}`;
    }

    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.site?.description) {
      metaDesc.setAttribute('content', data.site.description);
    }

    // Update html lang attribute
    document.documentElement.lang = currentLang;

    // Update hreflang links
    updateHreflangLinks();
  }

  /**
   * Get nested object value by dot notation path
   */
  function getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  /**
   * Update hreflang alternate links for SEO
   */
  function updateHreflangLinks() {
    const baseUrl = window.location.origin + window.location.pathname;

    SUPPORTED_LANGS.forEach(lang => {
      let href = baseUrl;
      // For non-default languages, we could add a lang prefix if using subdirectories
      // For now, same URL with different lang parameter handled by JS

      let link = document.querySelector(`link[hreflang="${lang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = lang;
        document.head.appendChild(link);
      }
      link.href = href;
    });

    // x-default
    let defaultLink = document.querySelector('link[hreflang="x-default"]');
    if (!defaultLink) {
      defaultLink = document.createElement('link');
      defaultLink.rel = 'alternate';
      defaultLink.hreflang = 'x-default';
      document.head.appendChild(defaultLink);
    }
    defaultLink.href = baseUrl;
  }

  /**
   * Update language toggle UI
   */
  function updateToggleUI() {
    if (langToggleFr && langToggleEn) {
      langToggleFr.classList.toggle('active', currentLang === 'fr');
      langToggleEn.classList.toggle('active', currentLang === 'en');
      langToggleFr.setAttribute('aria-pressed', currentLang === 'fr');
      langToggleEn.setAttribute('aria-pressed', currentLang === 'en');
    }
  }

  /**
   * Switch language
   */
  async function switchLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) {
      return;
    }

    try {
      // Show loading state
      document.body.classList.add('lang-switching');

      const data = await loadContent(lang);
      currentLang = lang;

      // Persist preference
      localStorage.setItem(STORAGE_KEY, lang);

      // Apply translations
      applyTranslations(data);
      updateToggleUI();

      // Re-initialize any page-specific dynamic content
      if (window.reinitializePage) {
        window.reinitializePage(data);
      }

      // Dispatch custom event for other modules
      window.dispatchEvent(new CustomEvent('languageChanged', {
        detail: { lang: currentLang, data }
      }));

    } catch (error) {
      console.error('Language switch failed:', error);
    } finally {
      document.body.classList.remove('lang-switching');
    }
  }

  /**
   * Initialize language manager
   */
  async function init() {
    if (isInitialized) return;

    // Load saved preference or use default
    const savedLang = localStorage.getItem(STORAGE_KEY);
    const browserLang = navigator.language.split('-')[0];
    const initialLang = savedLang || (SUPPORTED_LANGS.includes(browserLang) ? browserLang : DEFAULT_LANG);

    // Load initial content
    const data = await loadContent(initialLang);
    currentLang = initialLang;

    applyTranslations(data);
    updateToggleUI();

    // Event listeners for language toggle buttons
    if (langToggleFr) {
      langToggleFr.addEventListener('click', () => switchLanguage('fr'));
    }
    if (langToggleEn) {
      langToggleEn.addEventListener('click', () => switchLanguage('en'));
    }

    // Keyboard support for toggle
    [langToggleFr, langToggleEn].forEach(btn => {
      if (btn) {
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
          }
        });
      }
    });

    isInitialized = true;

    // Dispatch ready event
    window.dispatchEvent(new CustomEvent('languageReady', {
      detail: { lang: currentLang, data }
    }));

    return { lang: currentLang, data };
  }

  // Public API
  return {
    init,
    switchLanguage,
    getCurrentLang: () => currentLang,
    getContent: () => contentCache[currentLang],
    getSupportedLangs: () => [...SUPPORTED_LANGS]
  };
})();

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => LanguageManager.init());
} else {
  LanguageManager.init();
}

// Export for module usage
window.LanguageManager = LanguageManager;