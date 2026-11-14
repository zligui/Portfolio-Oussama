/**
 * About Page Module
 * Renders qualities and languages from content data
 */

const AboutPage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize about page
   */
  function init(data) {
    content = data;
    renderQualities();
    renderLanguages();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
  }

  /**
   * Render professional qualities
   */
  function renderQualities() {
    const container = document.getElementById('qualities-grid');
    if (!container || !content?.about?.qualities?.items) return;

    const qualities = content.about.qualities.items;
    const icons = ['🔍', '📋', '🚀', '🤝', '💡'];

    container.innerHTML = qualities.map((quality, index) => `
      <article class="quality-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="quality-icon" aria-hidden="true">${icons[index] || '⭐'}</div>
        <h3 class="quality-name" data-i18n="about.qualities.items.${index}.name">${escapeHtml(quality.name)}</h3>
        <p class="quality-description" data-i18n="about.qualities.items.${index}.description">${escapeHtml(quality.description)}</p>
      </article>
    `).join('');
  }

  /**
   * Render languages
   */
  function renderLanguages() {
    const container = document.getElementById('languages-list');
    if (!container || !content?.about?.languages?.items) return;

    const languages = content.about.languages.items;
    const flags = { 'Français': '🇫🇷', 'French': '🇫🇷', 'Arabe': '🇲🇦', 'Arabic': '🇲🇦', 'English': '🇬🇧', 'Anglais': '🇬🇧' };

    container.innerHTML = languages.map((lang, index) => `
      <div class="language-item reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="language-flag" aria-hidden="true">${flags[lang.name] || '🌐'}</div>
        <div class="language-info">
          <div class="language-name" data-i18n="about.languages.items.${index}.name">${escapeHtml(lang.name)}</div>
          <div class="language-level" data-i18n="about.languages.items.${index}.level">${escapeHtml(lang.level)}</div>
        </div>
      </div>
    `).join('');
  }

  /**
   * Escape HTML to prevent XSS
   */
  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    content = e.detail.data;
    renderQualities();
    renderLanguages();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
  });

  // Listen for language ready (initial load)
  window.addEventListener('languageReady', (e) => {
    init(e.detail.data);
  });

  return { init };
})();

window.AboutPage = AboutPage;