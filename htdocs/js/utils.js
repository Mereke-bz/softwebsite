// Small shared helpers. User or data text is only ever written with
// textContent, never innerHTML (NFR-5: XSS protection).

/**
 * Create an element safely.
 * @param {string} tag
 * @param {Record<string, string|boolean|null|undefined>} attrs  attributes; `text` sets textContent
 * @param {(Node|string|null|false)[]} children
 */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'text') node.textContent = String(value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children) {
    if (child === null || child === false) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

/** <svg><use href="icons/sprite.svg#i-name"></svg>, decorative. */
export function icon(name, extraClass = '') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', `icon ${extraClass}`.trim());
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', `icons/sprite.svg#i-${name}`);
  svg.append(use);
  return svg;
}

/** localStorage wrapped in try/catch: it throws in some private modes. */
export const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* not critical: the preference simply is not remembered */
    }
  },
};

let toastTimer;
/** Short status message, announced by the aria-live region #toast (FR-10). */
export function toast(message) {
  const region = document.getElementById('toast');
  region.replaceChildren(
    el('p', { class: 'rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-bg shadow-lg', text: message }),
  );
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => region.replaceChildren(), 2500);
}

/** Replace {name} placeholders in a translated string. */
export function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in values ? String(values[k]) : `{${k}}`));
}
