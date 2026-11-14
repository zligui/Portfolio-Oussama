/**
 * Home Page Module
 * Dynamically renders featured projects and skills from content data
 */

const HomePage = (function() {
  'use strict';

  let content = null;
  let currentLang = 'fr';

  /**
   * Initialize home page
   */
  function init(data) {
    content = data;
    currentLang = window.LanguageManager?.getCurrentLang() || 'fr';

    renderFeaturedProjects();
    renderFeaturedSkills();

    // Re-initialize intersection animations for new elements
    if (window.IntersectionAnimations) {
      setTimeout(() => window.IntersectionAnimations.initNewElements(), 50);
    }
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
          ${renderProjectImage(project.id)}
          <div class="project-card-badges">
            ${project.badge ? `<span class="badge badge-concept">${escapeHtml(project.badge)}</span>` : ''}
          </div>
        </div>
        <div class="project-card-content">
          <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
          <p class="project-card-description">${escapeHtml(project.tagline)}</p>
          <div class="project-card-tech" role="list" aria-label="Technologies utilisées">
            ${project.tech.slice(0, 5).map(tech => `
              <span class="tech-tag" role="listitem">${escapeHtml(tech)}</span>
            `).join('')}
            ${project.tech.length > 5 ? `<span class="tech-tag">+${project.tech.length - 5} more</span>` : ''}
          </div>
          <div class="project-card-footer">
            <a href="./projects/${project.id}.html" class="project-card-link" data-i18n="common.viewProject">
              Voir le projet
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
   * Render project placeholder image (SVG)
   */
  function renderProjectImage(projectId) {
    const images = {
      'autonomous-soc': `
        <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="socBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0d1320"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="gridLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#00d4ff;stop-opacity:0.1"/>
              <stop offset="100%" style="stop-color:#00d4ff;stop-opacity:0"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#socBg)"/>
          <!-- Grid pattern -->
          <g stroke="url(#gridLine)" stroke-width="1">
            <line x1="0" y1="50" x2="400" y2="50"/>
            <line x1="0" y1="100" x2="400" y2="100"/>
            <line x1="0" y1="150" x2="400" y2="150"/>
            <line x1="0" y1="200" x2="400" y2="200"/>
            <line x1="50" y1="0" x2="50" y2="250"/>
            <line x1="100" y1="0" x2="100" y2="250"/>
            <line x1="150" y1="0" x2="150" y2="250"/>
            <line x1="200" y1="0" x2="200" y2="250"/>
            <line x1="250" y1="0" x2="250" y2="250"/>
            <line x1="300" y1="0" x2="300" y2="250"/>
            <line x1="350" y1="0" x2="350" y2="250"/>
          </g>
          <!-- Nodes -->
          <circle cx="80" cy="80" r="24" fill="#00d4ff" opacity="0.2" stroke="#00d4ff" stroke-width="2"/>
          <text x="80" y="85" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="10" font-weight="bold">pfSense</text>

          <circle cx="200" cy="80" r="24" fill="#00ff88" opacity="0.2" stroke="#00ff88" stroke-width="2"/>
          <text x="200" y="85" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="10" font-weight="bold">Wazuh</text>

          <circle cx="320" cy="80" r="24" fill="#ffb800" opacity="0.2" stroke="#ffb800" stroke-width="2"/>
          <text x="320" y="85" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="10" font-weight="bold">MISP</text>

          <circle cx="140" cy="170" r="20" fill="#00d4ff" opacity="0.15" stroke="#00d4ff" stroke-width="1.5" stroke-dasharray="4,4"/>
          <text x="140" y="175" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">Suricata</text>

          <circle cx="260" cy="170" r="20" fill="#00ff88" opacity="0.15" stroke="#00ff88" stroke-width="1.5" stroke-dasharray="4,4"/>
          <text x="260" y="175" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="9">Kibana</text>

          <!-- Connection lines -->
          <g stroke="#00d4ff" stroke-width="1.5" opacity="0.4">
            <path d="M104 80 Q140 60 176 80" fill="none"/>
            <path d="M224 80 Q260 60 296 80" fill="none"/>
            <path d="M104 80 Q120 125 120 150" fill="none"/>
            <path d="M224 80 Q260 125 240 150" fill="none"/>
          </g>
        </svg>
      `,
      'wireguard-vpn': `
        <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="vpnBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0d1320"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="azureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0078d4"/>
              <stop offset="100%" style="stop-color:#00bcf2"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#vpnBg)"/>

          <!-- Azure Cloud -->
          <g transform="translate(280, 40)">
            <rect x="0" y="0" width="80" height="80" rx="12" fill="url(#azureGrad)" opacity="0.2" stroke="#00bcf2" stroke-width="2"/>
            <text x="40" y="35" text-anchor="middle" fill="#00bcf2" font-family="monospace" font-size="11" font-weight="bold">Azure</text>
            <text x="40" y="55" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">☁️</text>
          </g>

          <!-- WireGuard Server -->
          <circle cx="140" cy="125" r="35" fill="#00ff88" opacity="0.15" stroke="#00ff88" stroke-width="2"/>
          <text x="140" y="120" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="10" font-weight="bold">WireGuard</text>
          <text x="140" y="138" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">VPN Server</text>

          <!-- Docker Container -->
          <g transform="translate(140, 125)">
            <rect x="-25" y="50" width="50" height="30" rx="4" fill="#00d4ff" opacity="0.15" stroke="#00d4ff" stroke-width="1.5" stroke-dasharray="3,3"/>
            <text x="0" y="72" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="8">Docker</text>
          </g>

          <!-- Prometheus -->
          <circle cx="30" cy="125" r="25" fill="#ffb800" opacity="0.15" stroke="#ffb800" stroke-width="2"/>
          <text x="30" y="125" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="9" font-weight="bold">Prometheus</text>

          <!-- Grafana -->
          <circle cx="250" cy="125" r="25" fill="#ff6b35" opacity="0.15" stroke="#ff6b35" stroke-width="2"/>
          <text x="250" y="125" text-anchor="middle" fill="#ff6b35" font-family="monospace" font-size="9" font-weight="bold">Grafana</text>

          <!-- Connection lines -->
          <g stroke="#00d4ff" stroke-width="2" opacity="0.5" stroke-dasharray="8,4">
            <path d="M175 125 Q200 100 240 60" fill="none" marker-end="url(#arrow)"/>
            <path d="M115 125 Q80 125 55 125" fill="none" marker-end="url(#arrow)"/>
          </g>

          <defs>
            <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#00d4ff"/>
            </marker>
          </defs>

          <!-- Client devices -->
          <g fill="#00d4ff" opacity="0.4">
            <rect x="20" y="200" width="16" height="16" rx="3"/>
            <rect x="45" y="200" width="16" height="16" rx="3"/>
            <rect x="70" y="200" width="16" height="16" rx="3"/>
            <text x="45" y="225" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="8">Clients</text>
          </g>
        </svg>
      `,
      'infraguard': `
        <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="igBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0d1320"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="warnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffb800"/>
              <stop offset="100%" style="stop-color:#ff8c00"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#igBg)"/>

          <!-- Concept Badge -->
          <g transform="translate(200, 20)">
            <rect x="-50" y="-15" width="100" height="30" rx="15" fill="url(#warnGrad)" opacity="0.2" stroke="#ffb800" stroke-width="2"/>
            <text x="0" y="5" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="10" font-weight="bold">CONCEPT</text>
          </g>

          <!-- Dashboard Panels -->
          <g fill="none" stroke="#00d4ff" stroke-width="1.5" opacity="0.3">
            <!-- Panel 1: Network -->
            <rect x="30" y="70" width="100" height="80" rx="8" fill="#00d4ff" opacity="0.05"/>
            <text x="80" y="90" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="10" font-weight="bold">Network</text>
            <g transform="translate(50, 110)">
              <circle cx="0" cy="0" r="25" fill="none" stroke="#00d4ff" stroke-width="3" stroke-dasharray="157" stroke-dashoffset="50"/>
              <text x="0" y="5" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="14" font-weight="bold">98%</text>
            </g>

            <!-- Panel 2: Servers -->
            <rect x="150" y="70" width="100" height="80" rx="8" fill="#00ff88" opacity="0.05"/>
            <text x="200" y="90" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="10" font-weight="bold">Servers</text>
            <g transform="translate(170, 110)">
              <rect x="-20" y="-15" width="40" height="30" rx="3" fill="#00ff88" opacity="0.3"/>
              <text x="0" y="0" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="9">4/4</text>
            </g>

            <!-- Panel 3: Services -->
            <rect x="270" y="70" width="100" height="80" rx="8" fill="#ffb800" opacity="0.05"/>
            <text x="320" y="90" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="10" font-weight="bold">Services</text>
            <g transform="translate(290, 110)">
              <circle cx="0" cy="0" r="20" fill="none" stroke="#ffb800" stroke-width="2" stroke-dasharray="125" stroke-dashoffset="20"/>
              <text x="0" y="5" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="12">12</text>
            </g>

            <!-- Panel 4: Alerts -->
            <rect x="30" y="170" width="160" height="60" rx="8" fill="#ff3366" opacity="0.05"/>
            <text x="110" y="190" text-anchor="middle" fill="#ff3366" font-family="monospace" font-size="10" font-weight="bold">Alerts (24h)</text>
            <g transform="translate(110, 210)">
              <rect x="-40" y="-10" width="25" height="20" fill="#ff3366" opacity="0.5" rx="2"/>
              <rect x="-10" y="-10" width="25" height="12" fill="#ffb800" opacity="0.5" rx="2"/>
              <rect x="20" y="-10" width="25" height="5" fill="#00ff88" opacity="0.5" rx="2"/>
            </g>

            <!-- Panel 5: Logs -->
            <rect x="210" y="170" width="160" height="60" rx="8" fill="#00d4ff" opacity="0.05"/>
            <text x="290" y="190" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="10" font-weight="bold">Log Volume</text>
            <g transform="translate(290, 210)">
              <rect x="-40" y="0" width="12" height="-10" fill="#00d4ff" opacity="0.6" rx="1"/>
              <rect x="-22" y="0" width="12" height="-18" fill="#00d4ff" opacity="0.6" rx="1"/>
              <rect x="-4" y="0" width="12" height="-14" fill="#00d4ff" opacity="0.6" rx="1"/>
              <rect x="14" y="0" width="12" height="-22" fill="#00d4ff" opacity="0.6" rx="1"/>
              <rect x="32" y="0" width="12" height="-8" fill="#00d4ff" opacity="0.6" rx="1"/>
            </g>
          </g>

          <!-- Morocco Map Outline (simplified) -->
          <g transform="translate(320, 30) scale(0.4)" fill="none" stroke="#ffb800" stroke-width="1" opacity="0.3">
            <path d="M 50 100 Q 80 80 120 90 Q 150 100 140 130 Q 130 160 100 170 Q 70 180 50 150 Q 30 120 50 100"/>
          </g>
        </svg>
      `
    };

    return images[projectId] || images['autonomous-soc'];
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
          <div class="skill-category-icon" aria-hidden="true">${category.icon}</div>
          <h3 class="skill-category-title" data-i18n="skills.categories.${index}.name">${escapeHtml(category.name)}</h3>
        </header>
        <div class="skill-tags" role="list" aria-label="${escapeHtml(category.name)} technologies">
          ${category.tags.slice(0, 6).map(tag => `
            <span class="skill-tag" role="listitem">${escapeHtml(tag)}</span>
          `).join('')}
          ${category.tags.length > 6 ? `<span class="skill-tag">+${category.tags.length - 6} more</span>` : ''}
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
    currentLang = e.detail.lang;
    content = e.detail.data;
    renderFeaturedProjects();
    renderFeaturedSkills();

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