/**
 * Projects Index Page Module
 * Renders all project cards from content data
 */

const ProjectsIndexPage = (function() {
  'use strict';

  let content = null;

  /**
   * Initialize projects index page
   */
  function init(data) {
    content = data;
    renderProjects();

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
   * Render all projects
   */
  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container || !content?.projects?.items) return;

    const projects = content.projects.items;

    container.innerHTML = projects.map((project, index) => `
      <article class="project-card reveal" style="animation-delay: ${index * 100}ms" role="listitem">
        <div class="project-card-image">
          <img src="../assets/images/projects/${project.id}.svg"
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
            ${project.tech.map(tech => `
              <span class="tech-tag" role="listitem">${escapeHtml(tech)}</span>
            `).join('')}
          </div>
          <div class="project-card-footer">
            <a href="${project.id}.html" class="project-card-link" data-i18n="common.viewProject">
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

  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    content = e.detail.data;
    renderProjects();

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

window.ProjectsIndexPage = ProjectsIndexPage;
