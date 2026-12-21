/**
 * Education Page Module
 * Renders education timeline and key learnings from content data
 */

const EducationPage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize education page
   */
  function init(data) {
    content = data;
    renderTimeline();
    renderKeyLearnings();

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
   * Render education timeline
   */
  function renderTimeline() {
    const container = document.getElementById('education-timeline');
    if (!container || !content?.education?.items) return;

    const items = content.education.items;

    container.innerHTML = items.map((item, index) => `
      <article class="timeline-item reveal" style="animation-delay: ${index * 150}ms" role="listitem">
        <div class="timeline-marker ${getMarkerClass(item)}" aria-hidden="true"></div>
        <time class="timeline-date" datetime="${getDateTime(item.period)}" data-i18n="education.items.${index}.period">${escapeHtml(item.period)}</time>
        <h3 class="timeline-title" data-i18n="education.items.${index}.title">${escapeHtml(item.title)}</h3>
        ${item.subtitle ? `<p class="timeline-subtitle" data-i18n="education.items.${index}.subtitle">${escapeHtml(item.subtitle)}</p>` : ''}
        <div class="timeline-institution">
          <span data-i18n="education.items.${index}.institution">${escapeHtml(item.institution)}</span>
          <span class="divider" aria-hidden="true"></span>
          <span data-i18n="education.items.${index}.location">${escapeHtml(item.location)}</span>
        </div>
        <span class="timeline-status ${getStatusClass(item.statusType)}" data-i18n="education.items.${index}.status">${escapeHtml(item.status)}</span>
        <ul class="timeline-details" role="list">
          ${item.details.map((detail, dIndex) => `
            <li role="listitem" data-i18n="education.items.${index}.details.${dIndex}">${escapeHtml(detail)}</li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  /**
   * Render key learnings summary
   */
  function renderKeyLearnings() {
    const container = document.getElementById('key-learnings');
    if (!container || !content?.education?.learnings) return;

    const learnings = content.education.learnings;

    container.innerHTML = learnings.map((learning, index) => `
      <article class="learning-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="learning-icon">${Icons.render(learning.icon)}</div>
        <h3 class="learning-title" data-i18n="education.learnings.${index}.title">${escapeHtml(learning.title)}</h3>
        <ul class="learning-items" role="list">
          ${learning.items.map((item, iIndex) => `
            <li role="listitem" data-i18n="education.learnings.${index}.items.${iIndex}">${escapeHtml(item)}</li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  /**
   * Get marker CSS class based on item status
   */
  function getMarkerClass(item) {
    if (item.current) return 'current';
    if (item.statusType === 'completed') return 'completed';
    if (item.statusType === 'in-progress') return 'in-progress';
    if (item.statusType === 'obtained') return 'obtained';
    return 'completed';
  }

  /**
   * Get status CSS class
   */
  function getStatusClass(statusType) {
    const map = {
      completed: 'completed',
      'in-progress': 'in-progress',
      obtained: 'obtained'
    };
    return map[statusType] || 'completed';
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
    renderTimeline();
    renderKeyLearnings();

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

window.EducationPage = EducationPage;
