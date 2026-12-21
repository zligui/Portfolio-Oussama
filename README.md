# Portfolio Oussama Zligui

Portfolio professionnel d'Oussama Zligui — Technicien Spécialisé en Infrastructure Digitale, spécialisé en réseaux, systèmes et cybersécurité. Basé à Marrakech, Maroc.

🌐 **Live Demo**: [https://zligui.github.io/Portfolio-Oussama/](https://zligui.github.io/Portfolio-Oussama/)

---

## 📋 À propos

Ce portfolio présente mon parcours académique, mes expériences professionnelles (stages), mes compétences techniques, mes certifications et mes projets en infrastructure IT, réseaux et cybersécurité.

**Profil** : Technicien Spécialisé en Infrastructure Digitale (Option Systèmes et Réseaux) — Actuellement en 3ème année de Cycle Ingénierie Informatique et Réseaux à l'EMSI avec orientation prévue vers la Cybersécurité.

---

## 🎨 Design & Technologies

### Design System — Cyber Blueprint

- **Couleurs** : Fond `#061329`, Surface `#0f2547`, Primaire `#4a9eff`, Accent `#22d3ee`, Succès `#2dd4a8`, Warning `#f5b84b`
- **Typographie** : Space Grotesk (titres) + JetBrains Mono (mono/terminal)
- **Animations** : IntersectionObserver au scroll, respecte `prefers-reduced-motion`
- **Thèmes** : Sombre (défaut), clair, contrasté

### Stack Technique

- **HTML5** : Sémantique, accessible, SEO-ready
- **CSS3** : Custom properties (design tokens), Grid/Flexbox, composants modulaires
- **JavaScript Vanilla** : Modules ES6, IntersectionObserver, i18n côté client — **aucune dépendance**
- **Polices** : Google Fonts (Space Grotesk, JetBrains Mono)

### Fonctionnalités

- ✅ Multi-langue (Français / English) — bascule instantanée sans rechargement
- ✅ Responsive mobile-first
- ✅ Accessible (WCAG 2.1 AA) — skip link, ARIA, focus visible, contraste
- ✅ SEO optimisé — meta tags, Open Graph, Twitter Cards, JSON-LD (Person + Project), sitemap, robots.txt, canonical, hreflang
- ✅ GitHub Pages compatible
- ✅ PWA ready (manifest.json, icônes 192/512/maskable, apple-touch-icon)
- ✅ Déploiement automatique (GitHub Actions)
- ✅ Terminal typé animé sur la page d'accueil

---

## 📁 Structure du projet

```
Portfolio-Oussama/
├── index.html                 # Accueil - Hero, terminal, projets vedettes, compétences, CTA
├── about.html                 # À propos - Profil, qualités, langues, statut
├── education.html             # Formation - Timeline + compétences clés
├── experience.html            # Expérience - Stages, labo académique, tech clés
├── skills.html                # Compétences - 5 catégories + niveaux
├── certifications.html        # Certifications - Cisco Networking Academy
├── contact.html               # Contact - Méthodes, disponibilité, réseaux
├── projects/
│   ├── index.html             # Liste des 3 projets
│   ├── autonomous-soc.html    # Projet 1 - Autonomous SOC (Apex Predator)
│   ├── wireguard-vpn.html     # Projet 2 - WireGuard VPN Monitoring (PFE)
│   └── infraguard.html        # Projet 3 - InfraGuard (Concept)
├── 404.html                   # Page 404 personnalisée (terminal style)
├── assets/
│   ├── css/
│   │   ├── variables.css      # Design tokens (couleurs, espacement, typo)
│   │   ├── base.css           # Reset, typo, utilitaires
│   │   ├── components.css     # Composants réutilisables (icons, header, boutons, etc.)
│   │   ├── layout.css         # Grilles, layouts (two-col, three-col, sidebar)
│   │   ├── themes.css         # Sombre/clair, reduced motion, print
│   │   └── pages/             # Styles spécifiques par page
│   ├── js/
│   │   ├── icons.js           # Bibliothèque d'icônes SVG inline (window.Icons)
│   │   ├── language.js        # i18n FR/EN + méta tags par page (window.LanguageManager)
│   │   ├── main.js            # Navigation, menu mobile, scroll, header (window.App)
│   │   ├── intersection.js    # Animations au scroll + compteurs (window.IntersectionAnimations)
│   │   └── pages/             # Logique par page (home, projects-index, project-detail, etc.)
│   ├── images/
│   │   ├── profile.jpg        # Portrait professionnel
│   │   ├── og-image.png       # Open Graph / Twitter image (1200×630)
│   │   ├── favicon.svg / favicon.ico
│   │   ├── apple-touch-icon.png
│   │   ├── icon-192.png / icon-512.png / icon-maskable-512.png  # PWA
│   │   └── projects/          # SVG des 3 projets (1200×750)
│   └── data/
│       ├── content.fr.json    # Contenu français (défaut)
│       └── content.en.json    # Contenu anglais
├── .nojekyll                  # Désactive Jekyll sur GitHub Pages
├── manifest.json              # PWA manifest
├── robots.txt                 # SEO robots
├── sitemap.xml                # SEO sitemap avec hreflang
├── scripts/
│   └── validate.mjs           # Validation zéro-dépendance (Node.js)
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml         # Déploiement GitHub Pages
│   │   └── ci.yml             # Validation CI
│   └── dependabot.yml         # Mise à jour des actions GitHub
├── .gitignore
├── .gitattributes
├── .editorconfig
├── LICENSE                    # MIT License
└── README.md
```

---

## 🚀 Déploiement

### GitHub Pages (Automatique)

1. Push sur la branche `main`
2. GitHub Actions (`deploy.yml`) build et déploie automatiquement
3. Disponible sur `https://zligui.github.io/Portfolio-Oussama/`

### CI (Validation)

À chaque push/PR, `ci.yml` exécute `node scripts/validate.mjs` qui vérifie :
- Validité JSON des fichiers de contenu
- Parité des clés FR ↔ EN
- Existence des clés `data-i18n*` dans le JSON
- Liens internes et ressources (images, CSS, JS)
- Couverture du sitemap

### Déploiement manuel / test local

```bash
# Python (recommandé)
python -m http.server 8000
# Puis ouvrir http://localhost:8000

# Node.js
npx serve .
# Puis ouvrir l'URL affichée
```

Sur GitHub Pages, le site est servis en sous-chemin (`/Portfolio-Oussama/`). Pour tester localement avec les mêmes chemins, servez depuis la racine du repo.

---

## 🛠️ Développement local

### Prérequis

- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- Node.js v26+ (pour `scripts/validate.mjs`)
- Serveur local (Python `http.server`, VS Code Live Server, `npx serve`)

### Lancer en local

```bash
# Option 1: Python
python -m http.server 8000
# → http://localhost:8000

# Option 2: VS Code Live Server
# Clic droit sur index.html → "Open with Live Server"

# Option 3: Node.js
npx serve .
```

### Valider le code

```bash
node scripts/validate.mjs
```

### Tester les pages

- `index.html` — Page d'accueil (hero, terminal, featured)
- `about.html` — À propos
- `education.html` — Formation
- `experience.html` — Expérience
- `skills.html` — Compétences
- `certifications.html` — Certifications
- `contact.html` — Contact
- `projects/index.html` — Liste des projets
- `projects/autonomous-soc.html` — Détail projet 1
- `projects/wireguard-vpn.html` — Détail projet 2
- `projects/infraguard.html` — Détail projet 3
- `404.html` — Page 404

---

## 📱 Responsive Breakpoints

| Breakpoint | Largeur | Usage |
|------------|---------|-------|
| Mobile | < 640px | Navigation hamburger, grille 1 col |
| Tablet | 640px – 1024px | Grille 2 cols |
| Desktop | > 1024px | Grille 3-4 cols |

---

## ♿ Accessibilité

- HTML sémantique : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Skip link : "Aller au contenu principal"
- ARIA labels sur tous les éléments interactifs
- Focus visible : outline clair sur `:focus-visible`
- Contraste : ratio ≥ 4.5:1 (texte), ≥ 3:1 (UI)
- Reduced motion : respecte `prefers-reduced-motion`
- Langue : `lang="fr"` / `lang="en"` + `hreflang` + `og:locale`

---

## 🔍 SEO

- Meta tags : title, description, keywords par page (via `content.*.json` `meta.*`)
- Open Graph : og:title, og:description, og:image (1200×630), og:url, og:locale, og:site_name
- Twitter Cards : summary_large_image, twitter:title/description/image
- JSON-LD : Person schema (toutes les pages), Project schema (pages de détail)
- Sitemap.xml : 11 URLs avec hreflang (fr/en/x-default), lastmod 2026-12-20
- Robots.txt : User-agent: *, Allow: /, Sitemap
- Canonical URLs : évite le duplicate content
- theme-color, apple-touch-icon, manifest.json

---

## 🌐 Internationalisation (i18n)

### Langues supportées

- **Français** (défaut) — `assets/data/content.fr.json`
- **English** — `assets/data/content.en.json`

### Fonctionnement

- Détection auto : `localStorage` → `navigator.language` → défaut (FR)
- Persistance : `localStorage.setItem('portfolio-lang', lang)`
- Bascule instantanée sans rechargement (CustomEvent `languageChanged`)
- Méta tags mis à jour dynamiquement par page (title, description, OG, Twitter)
- `{year}` interpolé automatiquement (copyright footer, etc.)

### Ajouter une langue

1. Copier `assets/data/content.fr.json` → `assets/data/content.{code}.json`
2. Traduire toutes les valeurs (garder la même structure de clés)
3. Ajouter le bouton dans la nav (HTML) et dans `SUPPORTED_LANGS` (language.js)
4. Mettre à jour le sitemap si nécessaire

---

## 📦 Personnalisation

### Couleurs (assets/css/variables.css)

```css
:root {
  --color-bg: #061329;           /* Fond principal */
  --color-primary: #4a9eff;      /* Primaire (bleu) */
  --color-accent: #22d3ee;       /* Accent (cyan) */
  --color-success: #2dd4a8;      /* Succès (vert) */
  --color-warning: #f5b84b;      /* Warning (ambre) */
  --color-error: #f87171;        /* Erreur (rouge) */
}
```

### Contenu (assets/data/content.fr.json / content.en.json)

Toutes les données textuelles sont dans les fichiers JSON — pas de HTML à modifier pour changer le contenu.

---

## 📄 Licence

[MIT License](LICENSE)

© 2026 Oussama Zligui. Code source sous licence MIT. Le contenu (informations personnelles, détails de projet) reste la propriété de l'auteur.

---

## 🤝 Contact

- **Email** : zliguioussama@gmail.com
- **LinkedIn** : [linkedin.com/in/ousama-zligui](https://linkedin.com/in/ousama-zligui)
- **GitHub** : [github.com/zligui](https://github.com/zligui)
- **Localisation** : Marrakech, Maroc
- **Téléphone** : +212 6 40 75 71 03

---

*Développé avec HTML, CSS & JavaScript vanilla — Sans framework, sans dépendances lourdes.*
