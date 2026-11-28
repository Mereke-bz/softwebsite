// FR-8: contact form with client-side validation, inline errors and a real
// delivery through Web3Forms (T3 decision D3). Nothing is stored on the site.
import { profile } from './data.js';
import { t } from './i18n.js';
import { el } from './utils.js';

const ENDPOINT = 'https://api.web3forms.com/submit';
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const FIELDS = ['name', 'email', 'type', 'message'];

const field = (name) => document.getElementById(`cf-${name}`);

/** Returns { fieldName: errorKey } for every invalid field. */
function validate(values) {
  const errors = {};
  const name = values.name.trim();
  if (!name) errors.name = 'err.nameRequired';
  else if (/[<>]/.test(name)) errors.name = 'err.nameChars';
  else if (name.length < 2 || name.length > 60) errors.name = 'err.nameLength';

  const email = values.email.trim();
  if (!email) errors.email = 'err.emailRequired';
  else if (!EMAIL_RE.test(email) || email.length > 120) errors.email = 'err.emailInvalid';

  if (!['recruiting', 'tutoring', 'collaboration'].includes(values.type)) errors.type = 'err.typeRequired';

  const message = values.message.trim();
  if (!message) errors.message = 'err.messageRequired';
  else if (message.length < 10 || message.length > 2000) errors.message = 'err.messageLength';
  return errors;
}

// Error keys are remembered so they can be re-translated on language change.
let shownErrors = {};
let statusKey = null;
let statusTone = '';
let sending = false;

function paint() {
  for (const name of FIELDS) {
    const key = shownErrors[name];
    field(name).setAttribute('aria-invalid', String(Boolean(key)));
    document.getElementById(`cf-${name}-err`).textContent = key ? t(key) : '';
  }
  const status = document.getElementById('form-status');
  status.textContent = statusKey ? t(statusKey) : '';
  status.className = statusKey ? `rounded-lg border px-4 py-3 text-sm ${statusTone}` : '';
  // T3 D3: when sending is impossible, offer the work email instead (review R8)
  const { email } = profile.contacts;
  if (email && (statusKey === 'contact.error' || statusKey === 'contact.unavailable')) {
    status.append(' ', t('contact.writeDirectly'), ' ', el('a', { class: 'link', href: `mailto:${email}`, text: email }));
  }
  // keep the button label right if the language changes while sending (review R10)
  document.querySelector('#cf-submit [data-i18n]').textContent = t(sending ? 'contact.sending' : 'contact.submit');
}

function setStatus(key, tone) {
  statusKey = key;
  statusTone = tone === 'ok' ? 'border-ok text-ok' : 'border-danger text-danger';
  paint();
}

async function onSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(FIELDS.map((n) => [n, field(n).value]));

  shownErrors = validate(values);
  const invalid = FIELDS.filter((n) => shownErrors[n]);
  if (invalid.length > 0) {
    setStatus('contact.hasErrors', 'error');
    field(invalid[0]).focus();
    return;
  }
  // bots tick the hidden honeypot; pretend success and send nothing
  if (document.getElementById('cf-botcheck').checked) {
    form.reset();
    setStatus('contact.success', 'ok');
    return;
  }
  if (!profile.web3formsKey) {
    setStatus('contact.unavailable', 'error');
    return;
  }

  const button = document.getElementById('cf-submit');
  button.disabled = true;
  sending = true;
  paint();
  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      // values are sent as plain text and never rendered back into the page
      body: JSON.stringify({
        access_key: profile.web3formsKey,
        subject: `Website: ${values.type}`,
        from_name: values.name.trim(),
        name: values.name.trim(),
        email: values.email.trim(),
        topic: values.type,
        message: values.message.trim(),
      }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || response.statusText);
    form.reset();
    setStatus('contact.success', 'ok');
  } catch (error) {
    console.warn('[contact] send failed:', error.message);
    setStatus('contact.error', 'error'); // the typed text is kept so nothing is lost
  } finally {
    button.disabled = false;
    sending = false;
    paint();
  }
}

export function initContact() {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', onSubmit);
  // clear a field's error as soon as the user edits it
  for (const name of FIELDS) {
    field(name).addEventListener('input', () => {
      if (!shownErrors[name]) return;
      delete shownErrors[name];
      paint();
    });
  }
  // "Request a lesson" pre-selects the tutoring topic
  for (const link of document.querySelectorAll('[data-contact-type]')) {
    link.addEventListener('click', () => {
      field('type').value = link.dataset.contactType;
    });
  }
  document.addEventListener('langchange', paint);
}
