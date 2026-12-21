#!/usr/bin/env node
/**
 * Portfolio validation script — zero dependencies, Node built-ins only.
 *
 * Validates:
 *  1. JSON validity of content.fr.json / content.en.json
 *  2. FR/EN key parity (same structure, same keys)
 *  3. All data-i18n* keys exist in the corresponding language JSON
 *  4. Internal links point to existing files
 *  5. Referenced assets (images, CSS, JS) exist
 *  6. Sitemap covers all HTML pages
 *
 * Usage: node scripts/validate.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const scriptUrl = import.meta.url;
let scriptPath;
if (scriptUrl.startsWith('file://')) {
  scriptPath = decodeURIComponent(new URL(scriptUrl).pathname);
  // Windows: /C:/Users/... -> C:/Users/...
  if (/^\/[a-zA-Z]:/.test(scriptPath)) {
    scriptPath = scriptPath.slice(1);
  }
} else {
  scriptPath = scriptUrl;
}
// scripts/validate.mjs -> scripts -> repo root = parent of scripts/
const scriptsDir = path.dirname(scriptPath);
const ROOT = path.dirname(scriptsDir).replace(/\\/g, '/');
const ERRORS = [];
let WARNINGS = 0;

function error(msg) {
  ERRORS.push(msg);
  console.error(`❌ ${msg}`);
}

function warn(msg) {
  WARNINGS++;
  console.warn(`⚠️  ${msg}`);
}

function ok(msg) {
  console.log(`✅ ${msg}`);
}

/* ---------------------------------------------------------------- helpers */

function readJson(rel) {
  const full = path.join(ROOT, rel);
  try {
    const raw = fs.readFileSync(full, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    error(`JSON invalide : ${rel} — ${err.message}`);
    return null;
  }
}

function fileExists(rel) {
  const full = path.join(ROOT, rel);
  return fs.existsSync(full);
}

/* ---------------------------------------------------------------- 1. JSON validity */

const contentFr = readJson('assets/data/content.fr.json');
const contentEn = readJson('assets/data/content.en.json');

if (contentFr && contentEn) {
  ok('content.fr.json et content.en.json sont du JSON valide');
}

/* ---------------------------------------------------------------- 2. FR/EN key parity */

function compareKeys(fr, en, prefix = '') {
  // Leaf values (primitives) — nothing to compare
  if (typeof fr !== 'object' || fr === null || typeof en !== 'object' || en === null) {
    return;
  }

  const frKeys = new Set(Object.keys(fr));
  const enKeys = new Set(Object.keys(en));

  for (const k of frKeys) {
    if (!enKeys.has(k)) {
      error(`Clé manquante en EN : ${prefix}${k}`);
    } else {
      const frV = fr[k];
      const enV = en[k];
      if (typeof frV === 'object' && frV !== null && !Array.isArray(frV) &&
          typeof enV === 'object' && enV !== null && !Array.isArray(enV)) {
        compareKeys(frV, enV, `${prefix}${k}.`);
      } else if (Array.isArray(frV) && Array.isArray(enV)) {
        if (frV.length !== enV.length) {
          error(`Tableau de longueur différente : ${prefix}${k} (FR=${frV.length}, EN=${enV.length})`);
        } else {
          for (let i = 0; i < frV.length; i++) {
            compareKeys(frV[i], enV[i], `${prefix}${k}[${i}].`);
          }
        }
      }
    }
  }
  for (const k of enKeys) {
    if (!frKeys.has(k)) {
      error(`Clé supplémentaire en EN (absente de FR) : ${prefix}${k}`);
    }
  }
}

if (contentFr && contentEn) {
  compareKeys(contentFr, contentEn);
  ok('Parité des clés FR ↔ EN vérifiée');
}

/* ---------------------------------------------------------------- 3. data-i18n* keys exist in JSON */

function getNested(obj, dotPath) {
  return dotPath.split('.').reduce((acc, key) => (acc && acc[key] !== undefined) ? acc[key] : undefined, obj);
}

function collectI18nKeys(html) {
  const keys = new Set();
  const re = /data-i18n(?:-html|-aria-label|-alt|-title)?="([^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    keys.add(m[1]);
  }
  return keys;
}

function checkI18nKeys(htmlRel, data) {
  const html = fs.readFileSync(path.join(ROOT, htmlRel), 'utf8');
  const keys = collectI18nKeys(html);
  for (const key of keys) {
    const value = getNested(data, key);
    if (value === undefined) {
      error(`data-i18n* clé introuvable dans le JSON : "${key}" (fichier ${htmlRel})`);
    }
  }
  if (keys.size > 0) {
    ok(`${htmlRel}: ${keys.size} clé(s) data-i18n* vérifiée(s)`);
  }
}

const htmlFiles = [];
function walkHtml(dir) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full.replace(/\\/g, '/'));
  }
}
walkHtml('.');

if (contentFr) {
  for (const htmlRel of htmlFiles) {
    checkI18nKeys(htmlRel, contentFr);
  }
}

/* ---------------------------------------------------------------- 4. Internal links + assets exist */

const linkRe = /(?:href|src)="([^"]+)"/g;
const assetExtensions = new Set(['.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.svg', '.ico', '.webp', '.json', '.xml', '.txt']);

for (const htmlRel of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, htmlRel), 'utf8');
  let m;
  while ((m = linkRe.exec(html)) !== null) {
    let href = m[1];
    // Skip external URLs, mailto, tel, anchors, data-uri
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') ||
        href.startsWith('#') || href.startsWith('data:')) continue;

    // Resolve relative to the HTML file's directory
    const htmlDir = path.dirname(htmlRel);
    let resolved = path.normalize(path.join(htmlDir, href)).replace(/\\/g, '/');
    // Strip query strings
    resolved = resolved.split('?')[0];

    if (!fileExists(resolved)) {
      error(`Lien/ressource introuvable : "${href}" (depuis ${htmlRel}) → résolu : ${resolved}`);
    }
  }
}
ok('Liens internes et ressources vérifiés');

/* ---------------------------------------------------------------- 5. Sitemap coverage */

const sitemapXml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');

const sitemapUrls = [];
const locRe = /<loc>([^<]+)<\/loc>/g;
let locMatch;
while ((locMatch = locRe.exec(sitemapXml)) !== null) {
  sitemapUrls.push(locMatch[1]);
}

const siteBase = 'https://zligui.github.io/Portfolio-Oussama';
const expectedUrls = [];
for (const htmlRel of htmlFiles) {
  if (htmlRel === '404.html') continue;
  // Normalize index.html to directory URL
  let urlPath = htmlRel === 'index.html' ? '/' : '/' + htmlRel.replace(/\/index\.html$/, '/');
  expectedUrls.push(siteBase + urlPath);
}

for (const expected of expectedUrls) {
  if (!sitemapUrls.includes(expected)) {
    error(`URL absente du sitemap : ${expected}`);
  }
}
ok(`Sitemap couvre ${sitemapUrls.length} URL(s)`);

/* ---------------------------------------------------------------- Summary */

console.log('\n' + '='.repeat(60));
if (ERRORS.length === 0) {
  console.log(`✅ VALIDATION RÉUSSIE — 0 erreur, ${WARNINGS} avertissement(s)`);
  process.exit(0);
} else {
  console.log(`❌ VALIDATION ÉCHOUÉE — ${ERRORS.length} erreur(s), ${WARNINGS} avertissement(s)`);
  process.exit(1);
}
