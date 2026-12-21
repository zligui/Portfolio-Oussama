/**
 * Project Detail Page Module
 * Renders individual project case study from content data
 * Determines which project based on URL
 */

const ProjectDetailPage = (function() {
  'use strict';

  let content = null;
  let currentProject = null;
  let projectIndex = 0;

  /**
   * Initialize project detail page
   */
  function init(data) {
    content = data;
    determineProjectFromURL();
    renderProject();

    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
  }

  /**
   * Determine which project from URL
   */
  function determineProjectFromURL() {
    const path = window.location.pathname;
    const projectId = path.split('/').pop().replace('.html', '');

    if (!content?.projects?.items) return;

    const index = content.projects.items.findIndex(p => p.id === projectId);
    if (index !== -1) {
      projectIndex = index;
      currentProject = content.projects.items[index];
    } else {
      // Default to first project
      currentProject = content.projects.items[0];
      projectIndex = 0;
    }
  }

  /**
   * Render project detail
   */
  function renderProject() {
    if (!currentProject) return;

    document.getElementById('project-title').textContent = currentProject.title;
    document.getElementById('project-title-breadcrumb').textContent = currentProject.title;
    document.getElementById('project-tagline').textContent = currentProject.tagline;

    // Render hero image
    renderHeroImage();

    // Render tech tags
    renderTechTags();

    // Update navigation
    updateNavigation();
  }

  /**
   * Render hero image
   */
  function renderHeroImage() {
    const container = document.getElementById('project-hero');
    if (!container) return;

    container.innerHTML = `
      <img src="../assets/images/projects/${currentProject.id}.svg"
           alt="${escapeHtml(currentProject.title)} — ${escapeHtml(currentProject.tagline)}"
           width="1200" height="750" loading="lazy">
    `;
  }

  /**
   * Render tech tags
   */
  function renderTechTags() {
    const container = document.getElementById('project-tech');
    if (!container || !currentProject?.tech) return;

    container.innerHTML = currentProject.tech.map(tech => `
      <span class="tech-tag" role="listitem">${escapeHtml(tech)}</span>
    `).join('');
  }

  /**
   * Update navigation buttons
   */
  function updateNavigation() {
    const prevBtn = document.querySelector('[data-i18n="common.prevProject"]');
    const nextBtn = document.querySelector('[data-i18n="common.nextProject"]');
    const backBtn = document.querySelector('[data-i18n="common.backToProjects"]');

    const projects = content?.projects?.items || [];
    const total = projects.length;

    if (prevBtn) {
      if (projectIndex > 0) {
        prevBtn.href = `${projects[projectIndex - 1].id}.html`;
        prevBtn.style.display = 'inline-flex';
      } else {
        prevBtn.style.display = 'none';
      }
    }

    if (nextBtn) {
      if (projectIndex < total - 1) {
        nextBtn.href = `${projects[projectIndex + 1].id}.html`;
        nextBtn.style.display = 'inline-flex';
      } else {
        nextBtn.style.display = 'none';
      }
    }

    if (backBtn) {
      backBtn.href = '../projects/';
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

  // Listen for language changes
  window.addEventListener('languageChanged', (e) => {
    content = e.detail.data;
    determineProjectFromURL();
    renderProject();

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

window.ProjectDetailPage = ProjectDetailPage;
