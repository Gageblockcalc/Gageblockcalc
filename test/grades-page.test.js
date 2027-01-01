// node test/grades-page.test.js — grades guide jump links and FAQ (v1.0.171). Solver math is not involved.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'guides/gage-block-grades.html'), 'utf8');
let fail = 0;
function bad(m) { fail++; console.error('FAIL', m); }
['grade-names', 'tolerance-chart', 'what-to-buy', 'worked-example', 'faq'].forEach(function (id) {
  if (!html.includes('id="' + id + '"')) bad('missing id ' + id);
  if (!html.includes('href="#' + id + '"')) bad('missing jump link ' + id);
});
const details = (html.match(/<details><summary>([^<]+)<\/summary>/g) || []).map(function (s) { return s.replace(/<[^>]+>/g, ''); });
if (details.length < 5) bad('expected 5 FAQ items, got ' + details.length);
const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faq = ld.find(function (x) { return x['@type'] === 'FAQPage'; });
const names = faq.mainEntity.map(function (q) { return q.name; });
if (names.join('|') !== details.join('|')) bad('FAQPage JSON-LD does not match visible FAQ');
['What are slip gauge grades?', 'What is a grade 3 gage block?'].forEach(function (q) { if (!names.includes(q)) bad('missing FAQ ' + q); });
if (/\$\s*\d/.test(html)) bad('price copy on grades guide');
if (fail) { console.error(fail + ' failure(s)'); process.exit(1); }
console.log('grades-page ok');
