/**
 * Certifications Page Module
 * Renders certification cards from content data
 */

const CertificationsPage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize certifications page
   */
  function init(data) {
    content = data;
    renderCertifications();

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
   * Render certifications
   */
  function renderCertifications() {
    const container = document.getElementById('certifications-grid');
    if (!container || !content?.certifications?.items) return;

    const items = content.certifications.items;

    container.innerHTML = items.map((cert, index) => `
      <article class="cert-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="cert-icon">${Icons.render(cert.icon)}</div>
        <h3 class="cert-title" data-i18n="certifications.items.${index}.name">${escapeHtml(cert.name)}</h3>
        <p class="cert-issuer" data-i18n="certifications.items.${index}.issuer">${escapeHtml(cert.issuer)}</p>
        <p class="cert-year" data-i18n="certifications.items.${index}.program">${escapeHtml(cert.program)}</p>
      </article>
    `).join('');
  }

  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    content = e.detail.data;
    renderCertifications();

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

window.CertificationsPage = CertificationsPage;
