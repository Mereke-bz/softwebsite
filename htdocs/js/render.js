// Section renderers: build DOM from data.js (NFR-7). Re-run on every
// language change. Empty data hides its block instead of showing filler text.
import { profile, now, about, skills, projects, timeline } from './data.js';
import { t, pick } from './i18n.js';
import { el, icon, toast } from './utils.js';

const slot = (name) => document.querySelector(`[data-render="${name}"]`);

/** External link that cannot reach back into this page (NFR-5). */
function externalLink(href, label, className = 'link') {
  return el('a', { href, class: `${className} inline-flex items-center gap-1`, target: '_blank', rel: 'noopener noreferrer' }, [
    label,
    icon('external-link', 'size-4'),
  ]);
}

// ---------- Hero links + direct contacts (FR-2, FR-10) ----------
function renderProfileLinks() {
  const { github, linkedin, telegram } = profile.contacts;
  const items = [
    github && el('li', {}, [externalLink(github, 'GitHub')]),
    telegram && el('li', {}, [externalLink(`https://t.me/${telegram}`, 'Telegram')]),
    linkedin && el('li', {}, [externalLink(linkedin, 'LinkedIn')]),
  ].filter(Boolean);
  slot('profile-links').replaceChildren(...items);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast(t('toast.copied'));
  } catch {
    toast(t('toast.copyFailed'));
  }
}

function contactItem(iconName, value, labelKey) {
  return el('li', { class: 'flex items-center gap-2' }, [
    icon(iconName, 'text-muted'),
    el('span', { class: 'font-mono text-sm', text: value }),
    (() => {
      const btn = el('button', { type: 'button', class: 'inline-flex size-11 items-center justify-center rounded-md hover:bg-line', 'aria-label': t(labelKey) }, [icon('copy')]);
      btn.addEventListener('click', () => copyText(value));
      return btn;
    })(),
  ]);
}

function renderContacts() {
  const { email, telegram } = profile.contacts;
  const items = [
    email && contactItem('mail', email, 'contact.copyEmail'),
    telegram && contactItem('send', `@${telegram}`, 'contact.copyTelegram'),
  ].filter(Boolean);
  slot('contacts').replaceChildren(...items);
  document.getElementById('direct-contacts').hidden = items.length === 0;
}

// ---------- About (FR-12) ----------
function renderAbout() {
  slot('now').replaceChildren(
    ...now.map((item) => el('li', { class: 'flex gap-3' }, [el('span', { class: 'font-mono text-accent', 'aria-hidden': 'true', text: '→' }), pick(item)])),
  );
  const groups = [
    ['about.interests', about.interests],
    ['about.achievements', about.achievements],
    ['about.activities', about.activities],
    ['about.plans', about.plans],
  ].filter(([, list]) => list.length > 0);
  slot('about').replaceChildren(
    ...groups.map(([key, list]) =>
      el('div', {}, [
        el('h3', { class: 'mb-2 font-semibold', text: t(key) }),
        el('ul', { class: 'list-disc space-y-1 pl-5 text-muted' }, list.map((item) => el('li', { text: pick(item) }))),
      ]),
    ),
  );
}

// ---------- Filter chips shared by skills and projects (FR-3, FR-5) ----------
// Chips are created once and then only updated, so the focused chip stays
// in the DOM and keyboard focus is not lost (review finding R1).
function renderFilters(container, categories, active, labelPrefix, allKey, onChange) {
  const values = ['all', ...categories];
  if (container.children.length !== values.length) {
    container.replaceChildren(
      ...values.map((value) => {
        const btn = el('button', { type: 'button', class: 'chip', 'data-value': value });
        btn.addEventListener('click', () => onChange(value));
        return btn;
      }),
    );
  }
  for (const btn of container.children) {
    const value = btn.dataset.value;
    btn.textContent = value === 'all' ? t(allKey) : t(`${labelPrefix}${value}`);
    btn.setAttribute('aria-pressed', String(value === active));
  }
}

const uniqueCats = (list) => [...new Set(list.map((item) => item.cat))];

// ---------- Skills (FR-5) ----------
let skillFilter = 'all';
function renderSkills() {
  renderFilters(slot('skill-filters'), uniqueCats(skills), skillFilter, 'skills.cat.', 'skills.all', (value) => {
    skillFilter = value;
    renderSkills();
  });
  slot('skills').replaceChildren(
    ...skills.map((skill) => {
      const active = skillFilter === 'all' || skill.cat === skillFilter;
      return el('li', {
        class: `rounded-lg border px-3 py-2 font-mono text-sm transition-colors ${active ? 'border-accent text-ink' : 'border-line text-muted'}`,
        text: pick(skill.name),
      });
    }),
  );
}

// ---------- Projects + dialog (FR-3, FR-4) ----------
let projectFilter = 'all';
let lastTrigger = null;

function openProject(project, trigger) {
  const dialog = document.getElementById('project-dialog');
  document.getElementById('pd-title').textContent = pick(project.title);
  const block = (key, content) => el('section', {}, [el('h3', { class: 'mb-1 text-sm font-semibold text-muted', text: t(key) }), content]);
  document.getElementById('pd-body').replaceChildren(
    block('projects.problem', el('p', { text: pick(project.problem) })),
    project.highlights?.length > 0 &&
      block('projects.highlights', el('ul', { class: 'list-disc space-y-1 pl-5' }, project.highlights.map((h) => el('li', { text: pick(h) })))),
    project.stack?.length > 0 &&
      block('projects.stack', el('ul', { class: 'flex flex-wrap gap-2' }, project.stack.map((s) => el('li', { class: 'tag', text: s })))),
    project.github && externalLink(project.github, t('projects.github')),
  );
  lastTrigger = trigger;
  dialog.showModal();
}

function renderProjects() {
  const section = document.getElementById('projects');
  const visible = projects.length > 0;
  section.hidden = !visible;
  for (const li of document.querySelectorAll('[data-nav="projects"]')) li.hidden = !visible;
  if (!visible) return;

  renderFilters(slot('project-filters'), uniqueCats(projects), projectFilter, 'projects.cat.', 'projects.all', (value) => {
    projectFilter = value;
    renderProjects();
  });
  const shown = projects.filter((p) => projectFilter === 'all' || p.cat === projectFilter);
  slot('projects').replaceChildren(
    ...shown.map((project) => {
      const btn = el('button', { type: 'button', class: 'link mt-4 inline-flex items-center gap-1' }, [t('projects.details'), icon('arrow-right', 'size-4')]);
      btn.addEventListener('click', () => openProject(project, btn));
      return el('li', { class: 'card card-hover flex flex-col' }, [
        el('h3', { class: 'font-semibold', text: pick(project.title) }),
        el('p', { class: 'mt-2 text-sm text-muted', text: pick(project.summary) }),
        project.stack?.length > 0 && el('ul', { class: 'mt-3 flex flex-wrap gap-2' }, project.stack.map((s) => el('li', { class: 'tag', text: s }))),
        el('div', { class: 'mt-auto' }, [btn]),
      ]);
    }),
  );
}

function initDialog() {
  const dialog = document.getElementById('project-dialog');
  document.getElementById('pd-close').addEventListener('click', () => dialog.close());
  // click on the backdrop closes the dialog; Esc is handled natively
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => lastTrigger?.focus());
}

// ---------- Timeline (FR-7) ----------
function renderTimeline() {
  slot('timeline').replaceChildren(
    ...timeline.map((item) =>
      el('li', { class: 'relative' }, [
        el('span', { class: 'absolute -left-[1.85rem] top-1.5 size-3 rounded-full border-2 border-accent bg-bg', 'aria-hidden': 'true' }),
        item.period && el('p', { class: 'font-mono text-xs text-muted', text: pick(item.period) }),
        el('h3', { class: 'font-semibold', text: pick(item.title) }),
        item.org && el('p', { class: 'text-muted', text: pick(item.org) }),
        item.subjects?.length > 0 &&
          el('div', { class: 'mt-2' }, [
            el('p', { class: 'text-sm font-semibold', text: t('experience.subjects') }),
            el('ul', { class: 'mt-1 flex flex-wrap gap-2' }, item.subjects.map((s) => el('li', { class: 'tag', text: pick(s) }))),
          ]),
      ]),
    ),
  );
}

function renderAll() {
  renderProfileLinks();
  renderAbout();
  renderSkills();
  renderProjects();
  renderTimeline();
  renderContacts();
}

export function initSections() {
  initDialog();
  renderAll();
  document.addEventListener('langchange', renderAll);
}
