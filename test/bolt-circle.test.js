// node test/bolt-circle.test.js — bolt-circle coordinates and chord only.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0;
function bad(msg) { fail++; console.error('FAIL', msg); }
function near(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-9 : tol); }

const r = shop.boltCircle(100, 6, 0, 0, 0);
if (r.error) bad('100/6 error ' + r.error);
if (!near(r.chord, 50, 1e-9)) bad('chord ' + r.chord);
if (!near(r.holes[0].x, 50) || !near(r.holes[0].y, 0) || r.holes[0].hole !== 1) bad('hole 1 ' + JSON.stringify(r.holes[0]));
if (!near(r.holes[1].x, 25) || !near(r.holes[1].y, 25 * Math.sqrt(3), 1e-9) && !near(r.holes[1].y, 43.3013, 5e-5)) {
  if (!near(r.holes[1].x, 25) || !near(r.holes[1].y, 50 * Math.sin(Math.PI / 3), 1e-9)) bad('hole 2 ' + JSON.stringify(r.holes[1]));
}
if (!near(r.holes[3].x, -50) || !near(r.holes[3].y, 0)) bad('hole 4 ' + JSON.stringify(r.holes[3]));
const inch = shop.boltCircle(4, 4, 0, 0, 0);
if (!near(inch.holes[0].x, 2) || !near(inch.holes[1].x, 0) || !near(inch.holes[1].y, 2) || !near(inch.holes[2].x, -2) || !near(inch.holes[3].y, -2)) bad('4 in square ' + JSON.stringify(inch.holes));
if (!near(inch.chord, 4 * Math.sin(Math.PI / 4), 1e-9)) bad('inch chord');
const off = shop.boltCircle(100, 6, 0, 10, 20);
if (!near(off.holes[0].x, 60) || !near(off.holes[0].y, 20)) bad('center offset');
if (shop.boltCircle(0, 6, 0).error !== 'diameter') bad('zero D');
if (shop.boltCircle(100, 1, 0).error !== 'count') bad('one hole');
if (shop.boltCircle(100, 6.5, 0).error !== 'count') bad('fractional n');
if (shop.boltCircle(100, shop.BOLT_CIRCLE_MAX + 1, 0).error !== 'too-many') bad('too many');

const page = fs.readFileSync(path.join(root, 'calculators/bolt-circle-calculator.html'), 'utf8');
if (/<form[\s>]/i.test(page)) bad('page has a form');
['100 · sin 30° = 50 mm', '(50, 0)', '(25, 43.3013)', '(−50, 0)', 'D · sin(180° / n)', 'https://askmachinist.com/tools/bolt-circle-calculator'].forEach(function (s) {
  if (!page.includes(s)) bad('page missing ' + s);
});
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');
const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
const types = ld.map(function (n) { return n['@type']; }).join(',');
if (types !== 'HowTo,FAQPage,BreadcrumbList') bad('json-ld types ' + types);
const faq = ld.find(function (n) { return n['@type'] === 'FAQPage'; });
if (faq.mainEntity.length < 4) bad('faq count');
faq.mainEntity.forEach(function (q) { if (!page.includes('<summary>' + q.name + '</summary>')) bad('faq html missing ' + q.name); });
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/bolt-circle-calculator.html">')) bad('canonical');
if (!/shop-calcs\.js\?v=/.test(page)) bad('shop-calcs.js must be cache-busted with ?v=');
['calculators/index.html', 'index.html', 'sitemap.xml', 'llms.txt'].forEach(function (f) {
  if (!fs.readFileSync(path.join(root, f), 'utf8').includes('/calculators/bolt-circle-calculator.html') && !fs.readFileSync(path.join(root, f), 'utf8').includes('https://gageblockcalc.com/calculators/bolt-circle-calculator.html')) bad(f + ' missing link');
});
console.log(fail ? fail + ' FAILURES' : 'ALL PASS');
process.exit(fail ? 1 : 0);
