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

    // Update page title
    document.title = `${currentProject.title} | Oussama Zligui`;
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

    const images = {
      'autonomous-soc': `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="socBgDetail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0d1320"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="gridLineDetail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style="stop-color:#00d4ff;stop-opacity:0.08"/>
              <stop offset="100%" style="stop-color:#00d4ff;stop-opacity:0"/>
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#socBgDetail)"/>
          <g stroke="url(#gridLineDetail)" stroke-width="1">
            <line x1="0" y1="75" x2="800" y2="75"/>
            <line x1="0" y1="150" x2="800" y2="150"/>
            <line x1="0" y1="225" x2="800" y2="225"/>
            <line x1="0" y1="300" x2="800" y2="300"/>
            <line x1="0" y1="375" x2="800" y2="375"/>
            <line x1="100" y1="0" x2="100" y2="450"/>
            <line x1="200" y1="0" x2="200" y2="450"/>
            <line x1="300" y1="0" x2="300" y2="450"/>
            <line x1="400" y1="0" x2="400" y2="450"/>
            <line x1="500" y1="0" x2="500" y2="450"/>
            <line x1="600" y1="0" x2="600" y2="450"/>
            <line x1="700" y1="0" x2="700" y2="450"/>
          </g>
          <!-- Internet -->
          <circle cx="700" cy="50" r="30" fill="#ff3366" opacity="0.2" stroke="#ff3366" stroke-width="2"/>
          <text x="700" y="55" text-anchor="middle" fill="#ff3366" font-family="monospace" font-size="11" font-weight="bold">Internet</text>

          <!-- pfSense Firewall -->
          <rect x="520" y="20" width="160" height="100" rx="12" fill="#00d4ff" opacity="0.15" stroke="#00d4ff" stroke-width="2"/>
          <text x="600" y="55" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="12" font-weight="bold">pfSense</text>
          <text x="600" y="75" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="10">Firewall / VPN</text>
          <text x="600" y="95" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">NAT / DNS / DHCP</text>

          <!-- DMZ Zone -->
          <g transform="translate(300, 20)">
            <rect x="0" y="0" width="200" height="220" rx="8" fill="#00ff88" opacity="0.05" stroke="#00ff88" stroke-width="1.5" stroke-dasharray="8,4"/>
            <text x="100" y="25" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="11" font-weight="bold">DMZ / SERVEURS</text>

            <!-- Wazuh Manager -->
            <rect x="20" y="40" width="160" height="50" rx="8" fill="#00ff88" opacity="0.15" stroke="#00ff88" stroke-width="2"/>
            <text x="100" y="65" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="11" font-weight="bold">Wazuh Manager</text>
            <text x="100" y="80" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="9">SIEM / Correlation</text>

            <!-- MISP -->
            <rect x="20" y="100" width="160" height="50" rx="8" fill="#ffb800" opacity="0.15" stroke="#ffb800" stroke-width="2"/>
            <text x="100" y="125" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="11" font-weight="bold">MISP</text>
            <text x="100" y="140" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="9">Threat Intel</text>

            <!-- Elasticsearch/Kibana -->
            <rect x="20" y="160" width="160" height="50" rx="8" fill="#00d4ff" opacity="0.15" stroke="#00d4ff" stroke-width="2"/>
            <text x="100" y="185" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="11" font-weight="bold">Elasticsearch</text>
            <text x="100" y="200" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">+ Kibana Dashboard</text>
          </g>

          <!-- Internal Network -->
          <g transform="translate(50, 20)">
            <rect x="0" y="0" width="220" height="300" rx="8" fill="#00d4ff" opacity="0.05" stroke="#00d4ff" stroke-width="1.5" stroke-dasharray="8,4"/>
            <text x="110" y="25" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="11" font-weight="bold">RÉSEAU INTERNE</text>

            <!-- Suricata IDS -->
            <rect x="20" y="40" width="180" height="50" rx="8" fill="#ff3366" opacity="0.15" stroke="#ff3366" stroke-width="2"/>
            <text x="110" y="65" text-anchor="middle" fill="#ff3366" font-family="monospace" font-size="11" font-weight="bold">Suricata IDS/IPS</text>
            <text x="110" y="80" text-anchor="middle" fill="#ff3366" font-family="monospace" font-size="9">Network Monitoring</text>

            <!-- Workstations -->
            <g fill="#00d4ff" opacity="0.4">
              <rect x="30" y="110" width="50" height="50" rx="8"/>
              <text x="55" y="170" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">Workstation</text>
              <rect x="140" y="110" width="50" height="50" rx="8"/>
              <text x="165" y="170" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">Server</text>
              <rect x="30" y="190" width="50" height="50" rx="8"/>
              <text x="55" y="250" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">Linux Agent</text>
              <rect x="140" y="190" width="50" height="50" rx="8"/>
              <text x="165" y="250" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">Windows Agent</text>
            </g>

            <!-- Python Automation -->
            <rect x="20" y="260" width="180" height="50" rx="8" fill="#ffb800" opacity="0.15" stroke="#ffb800" stroke-width="2" stroke-dasharray="6,4"/>
            <text x="110" y="285" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="10" font-weight="bold">Python Automation</text>
            <text x="110" y="300" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="8">Response / Enrichment</text>
          </g>

          <!-- Connection arrows -->
          <g stroke="#00d4ff" stroke-width="2" opacity="0.6" fill="none">
            <path d="M680 70 L680 130" marker-end="url(#arrowDetail)"/>
            <path d="M520 70 L500 100" marker-end="url(#arrowDetail)"/>
            <path d="M500 130 L400 100" marker-end="url(#arrowDetail)"/>
            <path d="M300 100 L280 100" marker-end="url(#arrowDetail)"/>
            <path d="M300 180 L280 180" marker-end="url(#arrowDetail)"/>
            <path d="M160 150 L160 100" marker-end="url(#arrowDetail)"/>
          </g>

          <defs>
            <marker id="arrowDetail" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#00d4ff"/>
            </marker>
          </defs>
        </svg>
      `,
      'wireguard-vpn': `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="vpnBgDetail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0d1320"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="azureGradDetail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0078d4"/>
              <stop offset="100%" style="stop-color:#00bcf2"/>
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#vpnBgDetail)"/>

          <!-- Azure Cloud -->
          <g transform="translate(550, 30)">
            <rect x="0" y="0" width="220" height="180" rx="16" fill="url(#azureGradDetail)" opacity="0.15" stroke="#00bcf2" stroke-width="2"/>
            <text x="110" y="35" text-anchor="middle" fill="#00bcf2" font-family="monospace" font-size="14" font-weight="bold">Microsoft Azure</text>
            <text x="110" y="55" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="10">☁️ Cloud Platform</text>

            <!-- WireGuard Container -->
            <rect x="30" y="70" width="160" height="90" rx="12" fill="#00ff88" opacity="0.15" stroke="#00ff88" stroke-width="2"/>
            <text x="110" y="100" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="12" font-weight="bold">WireGuard VPN</text>
            <text x="110" y="120" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">Docker Container</text>
            <text x="110" y="140" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">UDP/51820</text>

            <!-- Prometheus -->
            <rect x="120" y="180" width="90" height="40" rx="8" fill="#ffb800" opacity="0.15" stroke="#ffb800" stroke-width="1.5"/>
            <text x="165" y="205" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="9" font-weight="bold">Prometheus</text>

            <!-- Grafana -->
            <rect x="30" y="180" width="90" height="40" rx="8" fill="#ff6b35" opacity="0.15" stroke="#ff6b35" stroke-width="1.5"/>
            <text x="75" y="205" text-anchor="middle" fill="#ff6b35" font-family="monospace" font-size="9" font-weight="bold">Grafana</text>
          </g>

          <!-- VPN Tunnel -->
          <g stroke="#00d4ff" stroke-width="3" opacity="0.5" stroke-dasharray="12,6" fill="none">
            <path d="M550 120 Q400 120 300 120" marker-end="url(#arrowVPN)"/>
            <path d="M550 180 Q400 180 300 180" marker-end="url(#arrowVPN)"/>
          </g>

          <defs>
            <marker id="arrowVPN" markerWidth="12" markerHeight="12" refX="10" refY="4" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,8 L12,4 z" fill="#00d4ff"/>
            </marker>
          </defs>

          <!-- On-Premise / Client Network -->
          <g transform="translate(30, 30)">
            <rect x="0" y="0" width="240" height="380" rx="12" fill="#00d4ff" opacity="0.05" stroke="#00d4ff" stroke-width="1.5" stroke-dasharray="8,4"/>
            <text x="120" y="30" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="12" font-weight="bold">CLIENTS VPN</text>

            <!-- Remote Users -->
            <g fill="#00d4ff" opacity="0.4">
              <circle cx="60" cy="80" r="25" stroke="#00d4ff" stroke-width="2"/>
              <text x="60" y="85" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">👤 User 1</text>

              <circle cx="180" cy="80" r="25" stroke="#00d4ff" stroke-width="2"/>
              <text x="180" y="85" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">👤 User 2</text>

              <circle cx="60" cy="150" r="25" stroke="#00d4ff" stroke-width="2"/>
              <text x="60" y="155" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">📱 Mobile</text>

              <circle cx="180" cy="150" r="25" stroke="#00d4ff" stroke-width="2"/>
              <text x="180" y="155" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="9">💻 Laptop</text>
            </g>

            <!-- WireGuard Config -->
            <rect x="30" y="200" width="180" height="60" rx="8" fill="#00ff88" opacity="0.1" stroke="#00ff88" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="120" y="225" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="10" font-weight="bold">WireGuard Config</text>
            <text x="120" y="245" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="8">Private Key / Endpoint / AllowedIPs</text>

            <!-- Metrics Export -->
            <rect x="30" y="280" width="180" height="60" rx="8" fill="#ffb800" opacity="0.1" stroke="#ffb800" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="120" y="305" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="10" font-weight="bold">Metrics Export</text>
            <text x="120" y="325" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="8">/metrics → Prometheus</text>

            <!-- Grafana Dashboards -->
            <rect x="30" y="360" width="180" height="40" rx="8" fill="#ff6b35" opacity="0.1" stroke="#ff6b35" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="120" y="385" text-anchor="middle" fill="#ff6b35" font-family="monospace" font-size="9" font-weight="bold">Grafana Dashboards</text>
          </g>

          <!-- Legend -->
          <g transform="translate(550, 250)">
            <text x="0" y="0" fill="#00d4ff" font-family="monospace" font-size="11" font-weight="bold">FLUX</text>
            <g stroke="#00d4ff" stroke-width="2" opacity="0.5">
              <line x1="0" y1="20" x2="80" y2="20" marker-end="url(#arrowVPN)"/>
              <text x="90" y="25" fill="#00d4ff" font-family="monospace" font-size="9">VPN Tunnel (Encrypted)</text>
            </g>
            <g stroke="#00ff88" stroke-width="2" opacity="0.5" stroke-dasharray="6,4">
              <line x1="0" y1="50" x2="80" y2="50"/>
              <text x="90" y="55" fill="#00ff88" font-family="monospace" font-size="9">Metrics / Health</text>
            </g>
            <g stroke="#ffb800" stroke-width="2" opacity="0.5" stroke-dasharray="6,4">
              <line x1="0" y1="80" x2="80" y2="80"/>
              <text x="90" y="85" fill="#ffb800" font-family="monospace" font-size="9">Alerting / Visualization</text>
            </g>
          </g>
        </svg>
      `,
      'infraguard': `
        <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="igBgDetail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#0d1320"/>
              <stop offset="100%" style="stop-color:#111827"/>
            </linearGradient>
            <linearGradient id="warnGradDetail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ffb800"/>
              <stop offset="100%" style="stop-color:#ff8c00"/>
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#igBgDetail)"/>

          <!-- Concept Badge -->
          <g transform="translate(400, 30)">
            <rect x="-80" y="-20" width="160" height="40" rx="20" fill="url(#warnGradDetail)" opacity="0.2" stroke="#ffb800" stroke-width="2"/>
            <text x="0" y="6" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="12" font-weight="bold">CONCEPT / EN DÉVELOPPEMENT</text>
          </g>

          <!-- Dashboard Panels Grid -->
          <g fill="none" stroke="#00d4ff" stroke-width="1.5" opacity="0.4">
            <!-- Row 1: Overview Cards -->
            <g transform="translate(50, 100)">
              <!-- Network Health -->
              <rect x="0" y="0" width="170" height="100" rx="12" fill="#00d4ff" opacity="0.08" stroke="#00d4ff" stroke-width="2"/>
              <text x="85" y="25" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="11" font-weight="bold">NETWORK HEALTH</text>
              <g transform="translate(85, 65)">
                <circle cx="0" cy="0" r="30" fill="none" stroke="#00d4ff" stroke-width="4" stroke-dasharray="188" stroke-dashoffset="20"/>
                <text x="0" y="5" text-anchor="middle" fill="#00d4ff" font-family="monospace" font-size="16" font-weight="bold">99.2%</text>
              </g>
            </g>

            <g transform="translate(240, 100)">
              <!-- Server Status -->
              <rect x="0" y="0" width="170" height="100" rx="12" fill="#00ff88" opacity="0.08" stroke="#00ff88" stroke-width="2"/>
              <text x="85" y="25" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="11" font-weight="bold">SERVER STATUS</text>
              <g transform="translate(85, 65)">
                <rect x="-30" y="-20" width="60" height="40" rx="6" fill="#00ff88" opacity="0.3"/>
                <text x="0" y="5" text-anchor="middle" fill="#00ff88" font-family="monospace" font-size="14" font-weight="bold">8/8</text>
              </g>
            </g>

            <g transform="translate(430, 100)">
              <!-- Services Up -->
              <rect x="0" y="0" width="170" height="100" rx="12" fill="#ffb800" opacity="0.08" stroke="#ffb800" stroke-width="2"/>
              <text x="85" y="25" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="11" font-weight="bold">SERVICES UP</text>
              <g transform="translate(85, 65)">
                <circle cx="0" cy="0" r="30" fill="none" stroke="#ffb800" stroke-width="4" stroke-dasharray="188" stroke-dashoffset="40"/>
                <text x="0" y="5" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="16" font-weight="bold">24/26</text>
              </g>
            </g>

            <g transform="translate(620, 100)">
              <!-- Security Score -->
              <rect x="0" y="0" width="170" height="100" rx="12" fill="#ff3366" opacity="0.08" stroke="#ff3366" stroke-width="2"/>
              <text x="85" y="25" text-anchor="middle" fill="#ff3366" font-family="monospace" font-size="11" font-weight="bold">SECURITY SCORE</text>
              <g transform="translate(85, 65)">
                <circle cx="0" cy="0" r="30" fill="none" stroke="#ff3366" stroke-width="4" stroke-dasharray="188" stroke-dashoffset="60"/>
                <text x="0" y="5" text-anchor="middle" fill="#ff3366" font-family="monospace" font-size="16" font-weight="bold">78%</text>
              </g>
            </g>

            <!-- Row 2: Detailed Panels -->
            <g transform="translate(50, 230)">
              <!-- Bandwidth -->
              <rect x="0" y="0" width="360" height="180" rx="12" fill="#00d4ff" opacity="0.05" stroke="#00d4ff" stroke-width="1.5"/>
              <text x="20" y="25" fill="#00d4ff" font-family="monospace" font-size="11" font-weight="bold">BANDWIDTH UTILIZATION (24h)</text>
              <g transform="translate(20, 40)" fill="#00d4ff" opacity="0.6">
                <rect x="0" y="120" width="25" height="-80" rx="3"/>
                <rect x="35" y="120" width="25" height="-100" rx="3"/>
                <rect x="70" y="120" width="25" height="-60" rx="3"/>
                <rect x="105" y="120" width="25" height="-110" rx="3"/>
                <rect x="140" y="120" width="25" height="-90" rx="3"/>
                <rect x="175" y="120" width="25" height="-70" rx="3"/>
                <rect x="210" y="120" width="25" height="-120" rx="3"/>
                <rect x="245" y="120" width="25" height="-50" rx="3"/>
                <rect x="280" y="120" width="25" height="-95" rx="3"/>
                <rect x="315" y="120" width="25" height="-40" rx="3"/>
              </g>
            </g>

            <g transform="translate(430, 230)">
              <!-- Alerts Timeline -->
              <rect x="0" y="0" width="360" height="180" rx="12" fill="#ff3366" opacity="0.05" stroke="#ff3366" stroke-width="1.5"/>
              <text x="20" y="25" fill="#ff3366" font-family="monospace" font-size="11" font-weight="bold">ALERTS TIMELINE (24h)</text>
              <g transform="translate(20, 40)">
                <rect x="0" y="110" width="8" height="-90" rx="2" fill="#ff3366" opacity="0.8"/>
                <rect x="40" y="110" width="8" height="-45" rx="2" fill="#ffb800" opacity="0.8"/>
                <rect x="80" y="110" width="8" height="-60" rx="2" fill="#ff3366" opacity="0.8"/>
                <rect x="120" y="110" width="8" height="-30" rx="2" fill="#ffb800" opacity="0.8"/>
                <rect x="160" y="110" width="8" height="-75" rx="2" fill="#ff3366" opacity="0.8"/>
                <rect x="200" y="110" width="8" height="-20" rx="2" fill="#ffb800" opacity="0.8"/>
                <rect x="240" y="110" width="8" height="-50" rx="2" fill="#ff3366" opacity="0.8"/>
                <rect x="280" y="110" width="8" height="-35" rx="2" fill="#ffb800" opacity="0.8"/>
                <rect x="320" y="110" width="8" height="-10" rx="2" fill="#00ff88" opacity="0.8"/>
              </g>
            </g>

            <!-- Row 3: Architecture Overview -->
            <g transform="translate(50, 30)" fill="none" stroke="#00d4ff" stroke-width="1.5" opacity="0.3" font-family="monospace" font-size="9">
              <!-- Agent Layer -->
              <rect x="50" y="100" width="150" height="60" rx="8" fill="#00d4ff" opacity="0.1" stroke="#00d4ff" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="125" y="130" text-anchor="middle" fill="#00d4ff">Agents (Telegraf/Node Exporter)</text>
              <text x="125" y="145" text-anchor="middle" fill="#00d4ff" font-size="8">Linux / Windows / Network</text>

              <!-- Collector Layer -->
              <rect x="325" y="100" width="150" height="60" rx="8" fill="#00ff88" opacity="0.1" stroke="#00ff88" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="400" y="130" text-anchor="middle" fill="#00ff88">Collectors (Prometheus)</text>
              <text x="400" y="145" text-anchor="middle" fill="#00ff88" font-size="8">Scraping / Service Discovery</text>

              <!-- Storage Layer -->
              <rect x="600" y="100" width="150" height="60" rx="8" fill="#ffb800" opacity="0.1" stroke="#ffb800" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="675" y="130" text-anchor="middle" fill="#ffb800">Storage (VictoriaMetrics)</text>
              <text x="675" y="145" text-anchor="middle" fill="#ffb800" font-size="8">Long-term / Compression</text>

              <!-- Visualization Layer -->
              <rect x="50" y="190" width="150" height="60" rx="8" fill="#ff6b35" opacity="0.1" stroke="#ff6b35" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="125" y="220" text-anchor="middle" fill="#ff6b35">Visualization (Grafana)</text>
              <text x="125" y="235" text-anchor="middle" fill="#ff6b35" font-size="8">Dashboards / Alerting</text>

              <!-- Notification Layer -->
              <rect x="325" y="190" width="150" height="60" rx="8" fill="#ff3366" opacity="0.1" stroke="#ff3366" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="400" y="220" text-anchor="middle" fill="#ff3366">Notifications</text>
              <text x="400" y="235" text-anchor="middle" fill="#ff3366" font-size="8">Email / Slack / Webhook / SMS</text>

              <!-- Automation Layer -->
              <rect x="600" y="190" width="150" height="60" rx="8" fill="#00d4ff" opacity="0.1" stroke="#00d4ff" stroke-width="1.5" stroke-dasharray="6,4"/>
              <text x="675" y="220" text-anchor="middle" fill="#00d4ff">Automation</text>
              <text x="675" y="235" text-anchor="middle" fill="#00d4ff" font-size="8">Ansible / Scripts / API</text>

              <!-- Arrows between layers -->
              <g stroke="#00d4ff" stroke-width="2" opacity="0.4">
                <path d="M200 130 L275 130" marker-end="url(#arrowIG)"/>
                <path d="M475 130 L550 130" marker-end="url(#arrowIG)"/>
                <path d="M125 160 L125 190" marker-end="url(#arrowIG)"/>
                <path d="M400 160 L400 190" marker-end="url(#arrowIG)"/>
                <path d="M675 160 L675 190" marker-end="url(#arrowIG)"/>
              </g>

              <defs>
                <marker id="arrowIG" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L0,6 L8,3 z" fill="#00d4ff"/>
                </marker>
              </defs>
            </g>
          </g>

          <!-- Morocco Map Outline -->
          <g transform="translate(680, 20) scale(0.6)" fill="none" stroke="#ffb800" stroke-width="1.5" opacity="0.4">
            <path d="M 50 100 Q 80 80 120 90 Q 150 100 140 130 Q 130 160 100 170 Q 70 180 50 150 Q 30 120 50 100"/>
            <text x="95" y="200" text-anchor="middle" fill="#ffb800" font-family="monospace" font-size="10">Maroc</text>
          </g>
        </svg>
      `
    };

    container.innerHTML = images[currentProject.id] || images['autonomous-soc'];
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