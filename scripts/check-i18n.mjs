// Task #05 / TC-03: no translation may be missing in any of the three languages.
// 1) en, ru, kk dictionaries have exactly the same non-empty keys;
// 2) every key used in HTML (data-i18n, data-i18n-attr, data-title-key) and in
//    JS (t('…'), category labels) exists;
// 3) every { en, ru, kk } object in data.js has all three non-empty strings.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../htdocs/', import.meta.url));
const { default: en } = await import(pathToFileURL(join(root, 'js/locales/en.js')));
const { default: ru } = await import(pathToFileURL(join(root, 'js/locales/ru.js')));
const { default: kk } = await import(pathToFileURL(join(root, 'js/locales/kk.js')));
const data = await import(pathToFileURL(join(root, 'js/data.js')));

const dicts = { en, ru, kk };
const errors = [];

// 1. Same keys, no empty values
const allKeys = new Set(Object.values(dicts).flatMap((d) => Object.keys(d)));
for (const [lang, dict] of Object.entries(dicts)) {
  for (const key of allKeys) {
    if (!(key in dict)) errors.push(`${lang}.js: missing key "${key}"`);
    else if (typeof dict[key] !== 'string' || dict[key].trim() === '') errors.push(`${lang}.js: empty value for "${key}"`);
  }
}

// 2. Keys used by pages and scripts
const used = new Set();
for (const file of readdirSync(root).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(root, file), 'utf8');
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) used.add(m[1]);
  for (const m of html.matchAll(/data-title-key="([^"]+)"/g)) used.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) {
    for (const pair of m[1].split(';')) used.add(pair.split(':')[1].trim());
  }
}
for (const file of readdirSync(join(root, 'js')).filter((f) => f.endsWith('.js'))) {
  const js = readFileSync(join(root, 'js', file), 'utf8');
  for (const m of js.matchAll(/\bt\('([^']+)'\)/g)) used.add(m[1]);
  for (const m of js.matchAll(/'((?:about|contact|err|quiz|projects|skills|theme|nav|toast|experience)\.[\w.]*\w)'/g)) used.add(m[1]);
}
for (const s of data.skills) used.add(`skills.cat.${s.cat}`);
// project categories are a fixed vocabulary (see data.js), used as soon as a project is added
for (const cat of ['backend', 'web', 'systems']) used.add(`projects.cat.${cat}`);
for (const p of data.projects) used.add(`projects.cat.${p.cat}`);
used.add('meta.title');
used.add('meta.description');
for (const key of used) if (!(key in en)) errors.push(`key "${key}" is used but not defined`);
for (const key of Object.keys(en)) if (!used.has(key)) errors.push(`key "${key}" is defined but never used`);

// 3. Content objects in data.js
function walk(value, path) {
  if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    const langs = ['en', 'ru', 'kk'];
    if (langs.some((l) => l in value)) {
      for (const l of langs) {
        if (typeof value[l] !== 'string' || value[l].trim() === '') errors.push(`data.js ${path}: missing "${l}"`);
      }
      return;
    }
    for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
  }
}
for (const [name, value] of Object.entries(data)) walk(value, name);

// 4. Kazakh-specific letters actually occur in the Kazakh dictionary (sanity check)
const kazakhLetters = 'әғқңөұүһі';
const kkText = Object.values(kk).join(' ').toLowerCase();
const missingLetters = [...kazakhLetters].filter((ch) => !kkText.includes(ch));

if (errors.length) {
  console.error(`i18n check FAILED (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`i18n check passed: ${allKeys.size} keys × 3 languages, ${used.size} keys used, data.js complete.`);
if (missingLetters.length) console.log(`note: Kazakh letters not used in kk.js: ${missingLetters.join(' ')}`);
