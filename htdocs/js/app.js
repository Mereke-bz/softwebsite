// Entry point: wires theme, navigation, i18n and every section (T3 §4).
import { initLanguage, t } from './i18n.js';
import { initSections } from './render.js';
import { initQuiz } from './quiz.js';
import { initContact } from './contact.js';
import { storage } from './utils.js';

// ---------- Theme (FR-9). The initial value is set by theme-init.js. ----------
function initTheme() {
  const button = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const paint = () => {
    const dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
    button.querySelector('use').setAttribute('href', `icons/sprite.svg#i-${dark ? 'sun' : 'moon'}`);
  };
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    storage.set('theme', root.dataset.theme);
    paint();
  });
  document.addEventListener('langchange', paint);
  paint();
}

// ---------- Mobile menu (FR-1) ----------
function initMenu() {
  const button = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const setOpen = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.dataset.i18nAttr = `aria-label:${open ? 'nav.menuClose' : 'nav.menuOpen'}`;
    button.setAttribute('aria-label', t(open ? 'nav.menuClose' : 'nav.menuOpen'));
    button.querySelector('use').setAttribute('href', `icons/sprite.svg#i-${open ? 'x' : 'menu'}`);
  };
  button.addEventListener('click', () => setOpen(menu.hidden));
  // After a link click the drawer closes; focus moves to the target heading so
  // keyboard and screen-reader users continue from there (review R5).
  menu.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const section = document.querySelector(link.getAttribute('href'));
    const heading = section?.querySelector('h2');
    setOpen(false);
    if (!heading) return;
    // the browser's own fragment jump would reset focus to <body>, so scroll and focus here
    e.preventDefault();
    history.pushState(null, '', link.getAttribute('href'));
    section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  // close when the window grows past the mobile breakpoint
  matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

// ---------- Current section in the desktop menu (FR-1) ----------
function initScrollSpy() {
  const links = [...document.querySelectorAll('.nav-link')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          link.setAttribute('aria-current', String(link.getAttribute('href') === `#${entry.target.id}`));
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  for (const section of document.querySelectorAll('main section[id]')) observer.observe(section);
}

// ---------- Reveal-on-scroll animation (skipped for reduced motion) ----------
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 },
  );
  items.forEach((item) => observer.observe(item));
}

// ---------- Profile photo fallback: "MB" initials if assets/profile.jpg is missing ----------
function initAvatar() {
  const img = document.getElementById('avatar-img');
  const showInitials = () => {
    img.hidden = true;
    document.getElementById('avatar-fallback').hidden = false;
  };
  img.addEventListener('error', showInitials);
  // the error may have fired before this module ran
  if (img.complete && img.naturalWidth === 0) showInitials();
}

initLanguage();
initAvatar();
initTheme();
initMenu();
initScrollSpy();
initSections();
initQuiz();
initContact();
initReveal();
document.getElementById('print-cv').addEventListener('click', () => window.print());
