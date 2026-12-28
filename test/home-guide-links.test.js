// node test/home-guide-links.test.js — the home page links every on-site guide (v1.0.170).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let fails = 0;
function bad(msg) { fails++; console.error('FAIL ' + msg); }

const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const navMatch = index.match(/<nav class="hub-footer no-print" id="relatedGuides"[\s\S]*?<\/nav>/);
if (!navMatch) bad('home Related guides nav missing');
const nav = navMatch ? navMatch[0] : '';

const guides = fs.readdirSync(path.join(root, 'guides')).filter(f => f.endsWith('.html')).sort();
if (guides.length !== 7) bad('expected 7 on-site guides, found ' + guides.length);
for (const g of guides) {
  const href = 'href="/guides/' + g + '"';
  const n = nav.split(href).length - 1;
  if (n !== 1) bad('Related guides should link /guides/' + g + ' exactly once, found ' + n);
  const page = fs.readFileSync(path.join(root, 'guides', g), 'utf8');
  if (/<meta name="robots" content="[^"]*noindex/.test(page)) bad(g + ' is noindex');
  if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/guides/' + g + '"')) bad(g + ' canonical changed');
}

// Every internal link in the nav resolves to a file in the repo.
for (const m of nav.matchAll(/href="(\/[^"#?]*)"/g)) {
  let t = m[1].slice(1);
  if (t === '' || t.endsWith('/')) t += 'index.html';
  if (!fs.existsSync(path.join(root, t))) bad('broken Related guides link ' + m[1]);
}

// Separators: one between each pair of links, none trailing.
const links = (nav.match(/<a /g) || []).length;
const seps = (nav.match(/class="sep"/g) || []).length;
if (seps !== links - 1) bad('separator count ' + seps + ' for ' + links + ' links');
if (/<\/a>\s*<\/nav>/.test(nav) === false) bad('nav should end on a link');

// Locked footer text stays as it is.
if (!index.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');

// Calculator untouched.
const algo = fs.readFileSync(path.join(root, 'algorithm.js'), 'utf8');
if (algo.length < 100) bad('algorithm.js looks empty');

if (fails) { console.error(fails + ' failure(s)'); process.exit(1); }
console.log('home-guide-links: ok (' + guides.length + ' guides linked from the home Related guides nav)');
