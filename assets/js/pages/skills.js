/**
 * Skills Page Module
 * Renders skill categories from content data
 */

const SkillsPage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize skills page
   */
  function init(data) {
    content = data;
    renderSkills();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
  }

  /**
   * Render skills categories
   */
  function renderSkills() {
    const container = document.getElementById('skills-categories');
    if (!container || !content?.skills?.categories) return;

    const categories = content.skills.categories;

    container.innerHTML = categories.map((category, index) => `
      <article class="skill-category reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <header class="skill-category-header">
          <div class="skill-category-icon" aria-hidden="true">${category.icon}</div>
          <h3 class="skill-category-title" data-i18n="skills.categories.${index}.name">${escapeHtml(category.name)}</h3>
        </header>
        <div class="skill-tags" role="list" aria-label="${escapeHtml(category.name)} technologies">
          ${category.tags.map((tag, tIndex) => `
            <span class="skill-tag" role="listitem" data-i18n="skills.categories.${index}.tags.${tIndex}">${escapeHtml(tag)}</span>
          `).join('')}
        </div>
      </article>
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
    renderSkills();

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

window.SkillsPage = SkillsPage;