/**
 * Experience Page Module
 * Renders company internships, academic lab, and key technologies from content data
 */

const ExperiencePage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize experience page
   */
  function init(data) {
    content = data;
    renderInternships();
    renderAcademicLab();
    renderKeyTechnologies();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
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

  /**
   * Render company internships
   */
  function renderInternships() {
    const container = document.getElementById('internships-timeline');
    if (!container || !content?.experience?.companyInternships?.items) return;

    const items = content.experience.companyInternships.items;

    container.innerHTML = items.map((item, index) => `
      <article class="timeline-item reveal" style="animation-delay: ${index * 150}ms" role="listitem">
        <div class="timeline-marker" aria-hidden="true"></div>
        <time class="timeline-date" datetime="${getDateTime(item.period)}" data-i18n="experience.companyInternships.items.${index}.period">${escapeHtml(item.period)}</time>
        <h3 class="timeline-title" data-i18n="experience.companyInternships.items.${index}.title">${escapeHtml(item.title)}</h3>
        <p class="timeline-institution">
          <strong data-i18n="experience.companyInternships.items.${index}.company">${escapeHtml(item.company)}</strong>
          <span class="divider" aria-hidden="true"></span>
          <span data-i18n="experience.companyInternships.items.${index}.location">${escapeHtml(item.location)}</span>
        </p>
        <ul class="timeline-details" role="list">
          ${item.details.map((detail, dIndex) => `
            <li role="listitem" data-i18n="experience.companyInternships.items.${index}.details.${dIndex}">${escapeHtml(detail)}</li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  /**
   * Render academic laboratory
   */
  function renderAcademicLab() {
    const container = document.getElementById('lab-timeline');
    if (!container || !content?.experience?.academicLab?.items) return;

    const items = content.experience.academicLab.items;

    container.innerHTML = items.map((item, index) => `
      <article class="timeline-item reveal" style="animation-delay: ${index * 150}ms" role="listitem">
        <div class="timeline-marker marker-accent" aria-hidden="true"></div>
        <time class="timeline-date" datetime="${getDateTime(item.period)}" data-i18n="experience.academicLab.items.${index}.period">${escapeHtml(item.period)}</time>
        <h3 class="timeline-title" data-i18n="experience.academicLab.items.${index}.title">${escapeHtml(item.title)}</h3>
        <p class="timeline-institution">
          <strong data-i18n="experience.academicLab.items.${index}.company">${escapeHtml(item.company)}</strong>
          <span class="divider" aria-hidden="true"></span>
          <span data-i18n="experience.academicLab.items.${index}.location">${escapeHtml(item.location)}</span>
        </p>
        <ul class="timeline-details" role="list">
          ${item.details.map((detail, dIndex) => `
            <li role="listitem" data-i18n="experience.academicLab.items.${index}.details.${dIndex}">${escapeHtml(detail)}</li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  /**
   * Render key technologies used across experience
   */
  function renderKeyTechnologies() {
    const container = document.getElementById('experience-tech');
    if (!container || !content?.experience?.techCategories) return;

    const techCategories = content.experience.techCategories;

    container.innerHTML = techCategories.map((cat, index) => `
      <article class="experience-tech-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="experience-tech-icon">${Icons.render(cat.icon)}</div>
        <h3 class="experience-tech-title" data-i18n="experience.techCategories.${index}.title">${escapeHtml(cat.title)}</h3>
        <div class="experience-tech-tags" role="list" data-i18n-aria-label="experience.techCategories.${index}.title">
          ${cat.tags.map((tag, tIndex) => `
            <span class="tech-tag" role="listitem" data-i18n="experience.techCategories.${index}.tags.${tIndex}">${escapeHtml(tag)}</span>
          `).join('')}
        </div>
      </article>
    `).join('');
  }

  /**
   * Extract datetime from period string for time element
   */
  function getDateTime(period) {
    const match = period.match(/(\d{4})/);
    return match ? match[1] : new Date().getFullYear().toString();
  }

  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    content = e.detail.data;
    renderInternships();
    renderAcademicLab();
    renderKeyTechnologies();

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

window.ExperiencePage = ExperiencePage;
