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
   * Render education timeline
   */
  function renderTimeline() {
    const container = document.getElementById('education-timeline');
    if (!container || !content?.education?.items) return;

    const items = content.education.items;

    container.innerHTML = items.map((item, index) => `
      <article class="timeline-item reveal" style="animation-delay: ${index * 150}ms" role="listitem">
        <div class="timeline-marker ${item.status === 'En cours' || item.status === 'In progress' ? 'current' : ''}" aria-hidden="true"></div>
        <time class="timeline-date" datetime="${getDateTime(item.period)}" data-i18n="education.items.${index}.period">${escapeHtml(item.period)}</time>
        <h3 class="timeline-title" data-i18n="education.items.${index}.title">${escapeHtml(item.title)}</h3>
        ${item.subtitle ? `<p class="timeline-subtitle" data-i18n="education.items.${index}.subtitle">${escapeHtml(item.subtitle)}</p>` : ''}
        <div class="timeline-institution">
          <span data-i18n="education.items.${index}.institution">${escapeHtml(item.institution)}</span>
          <span class="divider" aria-hidden="true"></span>
          <span data-i18n="education.items.${index}.location">${escapeHtml(item.location)}</span>
        </div>
        <span class="timeline-status ${getStatusClass(item.status)}" data-i18n="education.items.${index}.status">${escapeHtml(item.status)}</span>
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
    if (!container || !content?.education?.items) return;

    // Extract unique learnings from all education items
    const learnings = [
      {
        icon: '🌐',
        title: content.education.items[0]?.details?.slice(0, 3).join(', ') || 'Réseaux & Infrastructure',
        items: content.education.items[0]?.details || []
      },
      {
        icon: '🖥️',
        title: content.education.items[1]?.details?.slice(0, 3).join(', ') || 'Ingénierie & Systèmes',
        items: content.education.items[1]?.details || []
      },
      {
        icon: '📚',
        title: content.education.items[2]?.details?.slice(0, 3).join(', ') || 'Fondamentaux Scientifiques',
        items: content.education.items[2]?.details || []
      }
    ];

    container.innerHTML = learnings.map((learning, index) => `
      <article class="learning-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="learning-icon" aria-hidden="true">${learning.icon}</div>
        <h3 class="learning-title">${escapeHtml(learning.title.split(',')[0])}</h3>
        <ul class="learning-items" role="list">
          ${learning.items.slice(0, 4).map(item => `
            <li role="listitem">${escapeHtml(item)}</li>
          `).join('')}
        </ul>
      </article>
    `).join('');
  }

  /**
   * Get status CSS class
   */
  function getStatusClass(status) {
    const statusMap = {
      'Terminé': 'completed',
      'Completed': 'completed',
      'En cours': 'in-progress',
      'In progress': 'in-progress',
      'Obtenu': 'obtained',
      'Obtained': 'obtained'
    };
    return statusMap[status] || 'completed';
  }

  /**
   * Extract datetime from period string for time element
   */
  function getDateTime(period) {
    // Try to extract year from period like "2025–2026" or "2024"
    const match = period.match(/(\d{4})/);
    return match ? match[1] : new Date().getFullYear().toString();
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