/**
 * Home Page Module
 * Dynamically renders featured projects, skills and the hero terminal from content data
 */

const HomePage = (function() {
  'use strict';

  let content = null;
  let terminalTimeout = null;

  /**
   * Initialize home page
   */
  function init(data) {
    content = data;

    renderFeaturedProjects();
    renderFeaturedSkills();
    renderHeroTerminal();

    // Re-initialize intersection animations for new elements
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
   * Render featured projects (max 3)
   */
  function renderFeaturedProjects() {
    const container = document.getElementById('featured-projects');
    if (!container || !content?.projects?.items) return;

    const projects = content.projects.items.slice(0, 3);

    container.innerHTML = projects.map((project, index) => `
      <article class="project-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="project-card-image">
          <img src="./assets/images/projects/${project.id}.svg"
               alt="${escapeHtml(project.title)} — ${escapeHtml(project.tagline)}"
               loading="lazy" width="1200" height="750">
          <div class="project-card-badges">
            ${project.badge ? `<span class="badge badge-concept">${escapeHtml(project.badge)}</span>` : ''}
          </div>
        </div>
        <div class="project-card-content">
          <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
          <p class="project-card-description">${escapeHtml(project.tagline)}</p>
          <div class="project-card-tech" role="list" data-i18n-aria-label="common.technologiesUsed">
            ${project.tech.slice(0, 5).map(tech => `
              <span class="tech-tag" role="listitem">${escapeHtml(tech)}</span>
            `).join('')}
            ${project.tech.length > 5 ? `<span class="tech-tag skill-tag--more">${escapeHtml(content.common.more)}</span>` : ''}
          </div>
          <div class="project-card-footer">
            <a href="./projects/${project.id}.html" class="project-card-link" data-i18n="common.viewProject">
              ${escapeHtml(content.common.viewProject)}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  /**
   * Render featured skills (max 3 categories)
   */
  function renderFeaturedSkills() {
    const container = document.getElementById('featured-skills');
    if (!container || !content?.skills?.categories) return;

    const skills = content.skills.categories.slice(0, 3);

    container.innerHTML = skills.map((category, index) => `
      <article class="skill-category reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <header class="skill-category-header">
          <div class="skill-category-icon">${Icons.render(category.icon)}</div>
          <h3 class="skill-category-title" data-i18n="skills.categories.${index}.name">${escapeHtml(category.name)}</h3>
        </header>
        <div class="skill-tags" role="list" data-i18n-aria-label="skills.categories.${index}.name">
          ${category.tags.slice(0, 6).map(tag => `
            <span class="skill-tag" role="listitem">${escapeHtml(tag)}</span>
          `).join('')}
          ${category.tags.length > 6 ? `<span class="skill-tag skill-tag--more">${escapeHtml(content.common.more)}</span>` : ''}
        </div>
      </article>
    `).join('');
  }

  /**
   * Render the hero terminal from content.hero.terminal
   */
  function renderHeroTerminal() {
    const container = document.querySelector('.hero-terminal');
    if (!container || !content?.hero?.terminal) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Cancel any in-progress typing
    if (terminalTimeout) {
      clearTimeout(terminalTimeout);
      terminalTimeout = null;
    }

    const lines = content.hero.terminal.map((line, lineIndex) => `
      <div class="terminal-line" data-line-index="${lineIndex}">
        <span class="terminal-prompt">$</span>
        <span class="terminal-output tone-${line.tone || 'default'}">
          <span class="terminal-text">${escapeHtml(line.output)}</span>
          ${lineIndex === content.hero.terminal.length - 1 && !prefersReducedMotion
            ? '<span class="terminal-cursor" aria-hidden="true"></span>'
            : ''}
        </span>
      </div>
    `).join('');

    const html = `
      <div class="terminal-header">
        <div class="terminal-dots">
          <span></span><span></span><span></span>
        </div>
        <span class="terminal-title">${escapeHtml(content.hero.terminalTitle)}</span>
      </div>
      <div class="terminal-body">
        ${lines}
      </div>
    `;

    container.innerHTML = html;

    if (prefersReducedMotion) {
      // Show everything immediately, no typing animation
      const texts = container.querySelectorAll('.terminal-text');
      texts.forEach((el, i) => {
        el.textContent = content.hero.terminal[i].output;
      });
      return;
    }

    // Progressive typing effect
    container.querySelectorAll('.terminal-text').forEach(el => {
      el.textContent = '';
      el.classList.add('is-typing');
    });

    let charIndex = 0;
    let lineIndex = 0;
    const allTexts = content.hero.terminal.map(l => l.output);
    const currentText = allTexts[lineIndex] || '';
    const textEl = container.querySelectorAll('.terminal-text')[lineIndex];

    function typeNextChar() {
      if (lineIndex >= allTexts.length) return;

      const text = allTexts[lineIndex];
      const el = container.querySelectorAll('.terminal-text')[lineIndex];

      if (charIndex <= text.length) {
        el.textContent = text.slice(0, charIndex);
        charIndex++;
        terminalTimeout = setTimeout(typeNextChar, 30);
      } else {
        // Move to next line
        lineIndex++;
        charIndex = 0;
        if (lineIndex < allTexts.length) {
          terminalTimeout = setTimeout(typeNextChar, 300);
        }
      }
    }

    // Start typing after a short delay
    terminalTimeout = setTimeout(typeNextChar, 400);
  }

  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    content = e.detail.data;
    renderFeaturedProjects();
    renderFeaturedSkills();
    renderHeroTerminal();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
  });

  // Listen for language ready (initial load)
  window.addEventListener('languageReady', (e) => {
    init(e.detail.data);
  });

  // Public API
  return {
    init
  };
})();

// Export
window.HomePage = HomePage;
