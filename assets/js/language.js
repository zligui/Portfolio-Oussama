/**
 * Language Management Module
 * Handles i18n switching between French (default) and English.
 *
 * Responsibilities:
 * - Load content.{lang}.json from the site root (works from nested pages)
 * - Translate static markup through data-i18n* attributes
 * - Update page title, meta description and social meta tags per page
 * - Persist the user's language preference
 */

const LanguageManager = (function() {
  'use strict';

  // Configuration
  const SUPPORTED_LANGS = ['fr', 'en'];
  const DEFAULT_LANG = 'fr';
  const STORAGE_KEY = 'portfolio-lang';
  const LOCALES = { fr: 'fr_FR', en: 'en_US' };

  // Fallback map used when <body data-page> is missing
  const META_BY_PATH = {
    '': 'home',
    'index.html': 'home',
    'about.html': 'about',
    'education.html': 'education',
    'experience.html': 'experience',
    'skills.html': 'skills',
    'certifications.html': 'certifications',
    'contact.html': 'contact',
    'projects/': 'projects',
    'projects/index.html': 'projects',
    'projects/autonomous-soc.html': 'project-autonomous-soc',
    'projects/wireguard-vpn.html': 'project-wireguard-vpn',
    'projects/infraguard.html': 'project-infraguard',
    '404.html': 'notFound'
  };

  // Resolve the site root from this script's own URL (supports any page depth / subpath)
  const BASE_URL = (function() {
    try {
      const script = document.currentScript || document.querySelector('script[src$="language.js"]');
      if (script && script.src) {
        return new URL('../../', script.src).href;
      }
    } catch (_) {
      // Fall through to page-relative resolution
    }
    return new URL('./', window.location.href).href;
  })();

  // State
  let currentLang = DEFAULT_LANG;
  let contentCache = {};
  let isInitialized = false;

  // DOM Elements
  const langToggleFr = document.getElementById('lang-fr');
  const langToggleEn = document.getElementById('lang-en');

  /**
   * Load content for a specific language
   */
  async function loadContent(lang) {
    if (contentCache[lang]) {
      return contentCache[lang];
    }

    try {
      const url = new URL(`assets/data/content.${lang}.json`, BASE_URL);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to load ${lang} content (HTTP ${response.status})`);
      }
      const data = await response.json();
      contentCache[lang] = data;
      return data;
    } catch (error) {
      console.error(`Error loading ${lang} content:`, error);
      throw error;
    }
  }

  /**
   * Get nested value by dot-notation path (supports array indexes)
   */
  function getNestedValue(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  /**
   * Replace simple placeholders such as {year}
   */
  function interpolate(value) {
    return value.replace(/\{year\}/g, String(new Date().getFullYear()));
  }

  /**
   * Escape HTML entities
   */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Convert plain text with blank lines into paragraphs
   */
  function formatRichText(value) {
    return value
      .split(/\n{2,}/)
      .map(paragraph => `<p>${escapeHtml(paragraph.trim()).replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  /**
   * Set (or create) a meta tag by attribute
   */
  function setMeta(attr, key, value) {
    if (!value) return;
    let meta = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute(attr, key);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', value);
  }

  /**
   * Resolve the current page key
   */
  function getPageKey() {
    const bodyPage = document.body?.dataset?.page;
    if (bodyPage) return bodyPage;

    let path = window.location.pathname;
    const marker = '/Portfolio-Oussama/';
    const markerIndex = path.indexOf(marker);
    if (markerIndex !== -1) {
      path = path.slice(markerIndex + marker.length);
    } else {
      path = path.replace(/^\/+/, '');
    }

    if (META_BY_PATH[path]) return META_BY_PATH[path];
    if (path.startsWith('projects/')) return 'projects';
    return 'home';
  }

  /**
   * Update document title, description and social meta tags for the current page
   */
  function applyPageMeta(data) {
    const pageKey = getPageKey();
    const meta = data.meta?.[pageKey] || data.meta?.home;
    const fallbackTitle = data.site?.title ? `${data.site.name} | ${data.site.title}` : data.site?.name || '';
    const title = meta?.title || fallbackTitle;
    const description = meta?.description || data.site?.description || '';
    const locale = LOCALES[currentLang] || LOCALES[DEFAULT_LANG];
    const alternateLocale = currentLang === 'fr' ? LOCALES.en : LOCALES.fr;

    if (title) document.title = title;

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:locale', locale);
    setMeta('property', 'og:locale:alternate', alternateLocale);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical?.href) {
      setMeta('property', 'og:url', canonical.href);
    }
  }

  /**
   * Apply translations to the DOM
   */
  function applyTranslations(data) {
    // Text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = getNestedValue(data, el.getAttribute('data-i18n'));
      if (typeof value !== 'string') return;
      const text = interpolate(value);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.textContent = text;
      }
    });

    // Rich text (paragraphs)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const value = getNestedValue(data, el.getAttribute('data-i18n-html'));
      if (typeof value !== 'string') return;
      el.innerHTML = formatRichText(value);
    });

    // Accessibility labels and alternative texts
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      const value = getNestedValue(data, el.getAttribute('data-i18n-aria-label'));
      if (typeof value === 'string') el.setAttribute('aria-label', interpolate(value));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const value = getNestedValue(data, el.getAttribute('data-i18n-alt'));
      if (typeof value === 'string') el.setAttribute('alt', interpolate(value));
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const value = getNestedValue(data, el.getAttribute('data-i18n-title'));
      if (typeof value === 'string') el.setAttribute('title', interpolate(value));
    });

    // Document metadata
    document.documentElement.lang = currentLang;
    document.documentElement.dir = 'ltr';
    applyPageMeta(data);
  }

  /**
   * Update language toggle UI
   */
  function updateToggleUI() {
    if (!langToggleFr || !langToggleEn) return;
    langToggleFr.classList.toggle('active', currentLang === 'fr');
    langToggleEn.classList.toggle('active', currentLang === 'en');
    langToggleFr.setAttribute('aria-pressed', String(currentLang === 'fr'));
    langToggleEn.setAttribute('aria-pressed', String(currentLang === 'en'));
  }

  /**
   * Switch language
   */
  async function switchLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) {
      return;
    }

    try {
      document.body.classList.add('lang-switching');

      const data = await loadContent(lang);
      currentLang = lang;

      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {
        // Storage can be unavailable (private mode); ignore
      }

      applyTranslations(data);
      updateToggleUI();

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
    if (isInitialized) return { lang: currentLang, data: contentCache[currentLang] };

    let savedLang = null;
    try {
      savedLang = localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      // Ignore storage errors
    }

    const browserLang = (navigator.language || DEFAULT_LANG).split('-')[0].toLowerCase();
    const initialLang = SUPPORTED_LANGS.includes(savedLang)
      ? savedLang
      : (SUPPORTED_LANGS.includes(browserLang) ? browserLang : DEFAULT_LANG);

    let data;
    let resolvedLang = initialLang;
    try {
      data = await loadContent(initialLang);
    } catch (error) {
      if (initialLang !== DEFAULT_LANG) {
        try {
          data = await loadContent(DEFAULT_LANG);
          resolvedLang = DEFAULT_LANG;
        } catch (fallbackError) {
          console.error('Unable to load any language content:', fallbackError);
          return null;
        }
      } else {
        return null;
      }
    }

    currentLang = resolvedLang;

    applyTranslations(data);
    updateToggleUI();

    if (langToggleFr) {
      langToggleFr.addEventListener('click', () => switchLanguage('fr'));
    }
    if (langToggleEn) {
      langToggleEn.addEventListener('click', () => switchLanguage('en'));
    }

    // Keep tabs in sync
    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY && SUPPORTED_LANGS.includes(event.newValue) && event.newValue !== currentLang) {
        switchLanguage(event.newValue);
      }
    });

    isInitialized = true;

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
    getSupportedLangs: () => [...SUPPORTED_LANGS],
    getBaseUrl: () => BASE_URL
  };
})();

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => LanguageManager.init());
} else {
  LanguageManager.init();
}

// Export for global access
window.LanguageManager = LanguageManager;
