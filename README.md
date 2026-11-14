# Portfolio Oussama Zligui

Portfolio professionnel d'Oussama Zligui — Technicien Spécialisé en Infrastructure Digitale, spécialisé en réseaux, systèmes et cybersécurité.

🌐 **Live Demo**: [https://zligui.github.io/Portfolio-Oussama/](https://zligui.github.io/Portfolio-Oussama/)

---

## 📋 À propos

Ce portfolio présente mon parcours académique, mes expériences professionnelles (stages), mes compétences techniques, mes certifications et mes projets en infrastructure IT, réseaux et cybersécurité.

**Profil** : Technicien Spécialisé en Infrastructure Digitale (Option Systèmes et Réseaux) — Actuellement en 3ème année de Cycle Ingénierie Informatique et Réseaux à l'EMSI avec orientation prévue vers la Cybersécurité.

---

## 🎨 Design & Technologies

### Design System
- **Thème** : Hybrid Cybersecurity + Modern Enterprise
- **Couleurs** : Deep Navy `#0a0f1a`, Electric Cyan `#00d4ff`, Matrix Green `#00ff88`
- **Typographie** : Space Grotesk (headings) + JetBrains Mono (code/terminal)
- **Animations** : Respecte `prefers-reduced-motion`

### Stack Technique
- **HTML5** : Sémantique, accessible, SEO-ready
- **CSS3** : Custom properties, Grid/Flexbox, composants modulaires
- **JavaScript Vanilla** : Modules ES6, IntersectionObserver, i18n
- **Aucune dépendance externe** (hors polices Google Fonts)

### Fonctionnalités
- ✅ Multi-langue (Français / English)
- ✅ Responsive mobile-first
- ✅ Accessible (WCAG 2.1 AA)
- ✅ SEO optimisé (meta tags, JSON-LD, sitemap)
- ✅ GitHub Pages compatible
- ✅ PWA ready (manifest.json)
- ✅ Déploiement automatique (GitHub Actions)

---

## 📁 Structure du projet

```
Portfolio-Oussama/
├── index.html                 # Accueil - Terminal Hero + Sections vedettes
├── about.html                 # À propos - Profil, qualités, langues
├── education.html             # Formation - Timeline BAC → OFPPT → EMSI
├── experience.html            # Expérience - 3 stages + Labo académique
├── skills.html                # Compétences - 5 catégories techniques
├── certifications.html        # Certifications - 4 badges Cisco
├── contact.html               # Contact - Email, LinkedIn, GitHub
├── projects/
│   ├── index.html             # Liste des 3 projets
│   ├── autonomous-soc.html    # Projet 1 - Autonomous SOC (Apex Predator)
│   ├── wireguard-vpn.html     # Projet 2 - WireGuard VPN Monitoring (PFE)
│   └── infraguard.html        # Projet 3 - InfraGuard (Concept)
├── assets/
│   ├── css/
│   │   ├── variables.css      # Design tokens (couleurs, spacing, typo)
│   │   ├── base.css           # Reset, typo, utilitaires
│   │   ├── components.css     # Composants réutilisables
│   │   ├── layout.css         # Grilles, layouts
│   │   ├── themes.css         # Dark/Light, reduced motion
│   │   └── pages/             # Styles spécifiques par page
│   ├── js/
│   │   ├── main.js            # Navigation, menu mobile, scroll
│   │   ├── language.js        # i18n FR/EN
│   │   ├── intersection.js    # Animations au scroll
│   │   └── pages/             # Logique par page
│   ├── images/                # Illustrations SVG, favicons, OG image
│   └── data/
│       ├── content.fr.json    # Contenu français (défaut)
│       └── content.en.json    # Contenu anglais
├── .nojekyll                  # Désactive Jekyll sur GitHub Pages
├── 404.html                   # Page 404 personnalisée
├── manifest.json              # PWA manifest
├── robots.txt                 # SEO robots
├── sitemap.xml                # SEO sitemap
├── .github/workflows/
│   └── deploy.yml             # Auto-déploiement GitHub Pages
└── README.md
```

---

## 🚀 Déploiement

### GitHub Pages (Automatique)
1. Push sur la branche `main`
2. GitHub Actions build et déploie automatiquement
3. Disponible sur `https://zligui.github.io/Portfolio-Oussama/`

### Déploiement manuel
```bash
# Servir localement pour test
npx serve .
# ou
python -m http.server 8000
```

---

## 🛠️ Développement local

### Prérequis
- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- Serveur local (VS Code Live Server, `npx serve`, Python, etc.)

### Lancer en local
```bash
# Option 1: VS Code Live Server (recommandé)
# Clic droit sur index.html → "Open with Live Server"

# Option 2: Python
python -m http.server 8000
# Puis ouvrir http://localhost:8000

# Option 3: Node.js
npx serve .
# Puis ouvrir l'URL affichée
```

### Tester les pages
- `index.html` — Page d'accueil
- `about.html` — À propos
- `education.html` — Formation
- `experience.html` — Expérience
- `skills.html` — Compétences
- `certifications.html` — Certifications
- `projects/index.html` — Projets
- `projects/autonomous-soc.html` — Détail projet 1
- `projects/wireguard-vpn.html` — Détail projet 2
- `projects/infraguard.html` — Détail projet 3
- `contact.html` — Contact
- `404.html` — Page 404 (tester avec une URL invalide)

---

## 📱 Responsive Breakpoints

| Breakpoint | Largeur | Usage |
|------------|---------|-------|
| Mobile | < 640px | Navigation hamburger, grille 1 col |
| Tablet | 640px - 1024px | Grille 2 cols, navigation adaptée |
| Desktop | > 1024px | Grille 3-4 cols, sidebar sticky |

---

## ♿ Accessibilité

- **HTML sémantique** : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Skip link** : "Aller au contenu principal"
- **ARIA labels** : Sur tous les éléments interactifs
- **Focus visible** : Outline clair sur `:focus-visible`
- **Contraste** : Ratio ≥ 4.5:1 (texte), ≥ 3:1 (UI)
- **Reduced motion** : Respecte `prefers-reduced-motion`
- **Langue** : `lang="fr"` / `lang="en"` + `hreflang`

---

## 🔍 SEO

- **Meta tags** : title, description, keywords par page
- **Open Graph** : og:title, og:description, og:image, og:url
- **Twitter Cards** : summary_large_image
- **JSON-LD** : Person schema (home), Project schema (projets)
- **Sitemap.xml** : Toutes les pages avec hreflang
- **Robots.txt** : Configuration crawl
- **Canonical URLs** : Évite le duplicate content

---

## 🌐 Internationalisation (i18n)

### Langues supportées
- **Français** (défaut) — `content.fr.json`
- **English** — `content.en.json`

### Ajouter une langue
1. Copier `assets/data/content.fr.json` → `assets/data/content.{code}.json`
2. Traduire toutes les valeurs
3. Ajouter le bouton dans la nav (HTML)
3. Ajouter le code dans `SUPPORTED_LANGS` (language.js)

### Fonctionnement
- Détection auto : `localStorage` → `navigator.language` → défaut (FR)
- Persistance : `localStorage.setItem('portfolio-lang', 'fr')`
- Bascule instantanée sans rechargement
- SEO : `hreflang` mis à jour dynamiquement

---

## 📦 Personnalisation

### Couleurs (variables.css)
```css
:root {
  --color-primary: #00d4ff;      /* Cyan électrique */
  --color-success: #00ff88;      /* Vert matrix */
  --color-warning: #ffb800;      /* Ambre */
  --color-error: #ff3366;        /* Rouge */
  --color-bg: #0a0f1a;           /* Fond principal */
  --color-surface: #111827;      /* Cartes/surfaces */
}
```

### Contenu (content.fr.json / content.en.json)
Toutes les données textuelles sont dans les fichiers JSON — pas de HTML à modifier pour changer le contenu.

### Polices (base.css)
```css
--font-heading: 'Space Grotesk', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

---

## 📄 Licence

© 2025 Oussama Zligui. Tous droits réservés.

Code source disponible pour référence éducative. Le contenu (CV, projets, informations personnelles) est privé.

---

## 🤝 Contact

- **Email** : zliguioussama@gmail.com
- **LinkedIn** : [linkedin.com/in/ousama-zligui](https://linkedin.com/in/ousama-zligui)
- **GitHub** : [github.com/zligui](https://github.com/zligui)
- **Localisation** : Marrakech, Maroc

---

*Développé avec HTML, CSS & JavaScript vanilla — Sans framework, sans dépendances lourdes.*