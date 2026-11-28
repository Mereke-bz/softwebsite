// FR-11: EN / RU / KZ switching without reload (T3 §5.3).
// The Kazakh language code is ISO 639-1 "kk" ("kz" is the country code).
import en from './locales/en.js';
import ru from './locales/ru.js';
import kk from './locales/kk.js';
import { storage } from './utils.js';

const LANGS = ['en', 'ru', 'kk'];
const DICTS = { en, ru, kk };
let current = 'en';

/** Order: ?lang= → saved choice → browser languages → English. */
function detectLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(fromUrl)) return fromUrl;
  const saved = storage.get('lang');
  if (LANGS.includes(saved)) return saved;
  for (const tag of navigator.languages || []) {
    const base = tag.toLowerCase().split('-')[0];
    if (LANGS.includes(base)) return base;
  }
  return 'en';
}

/** Translate a UI key. Missing keys fall back to English and warn. */
export function t(key) {
  const value = DICTS[current][key];
  if (value !== undefined) return value;
  console.warn(`[i18n] missing "${key}" in ${current}`);
  return DICTS.en[key] ?? key;
}

/** Pick the current language from a content object { en, ru, kk } or return a plain string. */
export function pick(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  return value[current] ?? value.en ?? '';
}

function setLanguage(lang, { persist = true } = {}) {
  current = LANGS.includes(lang) ? lang : 'en';
  document.documentElement.lang = current;

  for (const node of document.querySelectorAll('[data-i18n]')) {
    node.textContent = t(node.dataset.i18n);
  }
  // data-i18n-attr="aria-label:key;placeholder:key2"
  for (const node of document.querySelectorAll('[data-i18n-attr]')) {
    for (const pair of node.dataset.i18nAttr.split(';')) {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      node.setAttribute(attr, t(key));
    }
  }
  document.title = t(document.body.dataset.titleKey || 'meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  for (const btn of document.querySelectorAll('[data-lang]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === current));
  }
  if (persist) storage.set('lang', current);
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current } }));
}

/** Wire every [data-lang] button on the page. */
export function initLanguage() {
  for (const btn of document.querySelectorAll('[data-lang]')) {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  }
  setLanguage(detectLanguage(), { persist: false });
}
