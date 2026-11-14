/**
 * Contact Page Module
 * Renders contact methods from content data
 */

const ContactPage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize contact page
   */
  function init(data) {
    content = data;
    renderContactMethods();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
  }

  /**
   * Render contact methods
   */
  function renderContactMethods() {
    const container = document.getElementById('contact-methods');
    if (!container || !content?.contact?.methods) return;

    const methods = content.contact.methods;

    container.innerHTML = methods.map((method, index) => `
      <div class="contact-method reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="contact-method-icon" aria-hidden="true">${method.icon}</div>
        <div class="contact-method-details">
          <span class="contact-method-label" data-i18n="contact.methods.${index}.label">${escapeHtml(method.label)}</span>
          ${method.href ? `
            <a href="${escapeHtml(method.href)}" class="contact-method-value" data-i18n="contact.methods.${index}.value">${escapeHtml(method.value)}</a>
          ` : `
            <span class="contact-method-value" data-i18n="contact.methods.${index}.value">${escapeHtml(method.value)}</span>
          `}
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
    renderContactMethods();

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

window.ContactPage = ContactPage;