// Release gate (AGENTS.md "Definition of done"): lists TODO(author) content
// that is still empty in data.js. Empty items are hidden on the site, so the
// site works without them, but the assignment brief requires them.
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../htdocs/js/', import.meta.url));
const { profile, about, projects, timeline } = await import(pathToFileURL(join(root, 'data.js')));

const missing = [];
for (const key of ['email', 'telegram', 'github']) if (!profile.contacts[key]) missing.push(`profile.contacts.${key}`);
if (!profile.web3formsKey) missing.push('profile.web3formsKey (contact form cannot send)');
if (about.achievements.length === 0) missing.push('about.achievements');
if (projects.length === 0) missing.push('projects (Projects section is hidden)');
const kbtu = timeline.find((item) => item.id === 'kbtu');
if (!kbtu?.subjects?.length) missing.push('timeline kbtu.subjects (completed subjects — required by the brief)');
if (!timeline.some((item) => item.id === 'school')) missing.push('timeline school (previous high school — required by the brief)');
// periods are optional: reported as a note, not a failure
const noPeriod = timeline.filter((item) => !item.period).map((item) => item.id);

if (noPeriod.length && missing.length) console.log(`note: optional dates not set for: ${noPeriod.join(', ')}`);
if (missing.length) {
  console.error(`Content check: ${missing.length} item(s) still to fill in htdocs/js/data.js:\n- ${missing.join('\n- ')}`);
  process.exit(1);
}
console.log('Content check passed: no required TODO(author) fields left.');
if (noPeriod.length) console.log(`note: optional dates not set for: ${noPeriod.join(', ')}`);
