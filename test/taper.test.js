// node test/taper.test.js — taper arithmetic only (taper per foot, half/included angle, tailstock offset).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0;
function bad(msg) { fail++; console.error('FAIL', msg); }
function near(a, b, tol) { return Math.abs(a - b) <= tol; }

// Values published on AskMachinist's taper-per-foot-to-angle guide.
[[0.5, 1.193, 2.387], [0.6, 1.432, 2.864], [0.75, 1.790, 3.580], [1.5, 3.576, 7.153]].forEach(function (c) {
  const r = shop.taperFromPerFoot(c[0]);
  if (r.error || !near(r.halfAngle, c[1], 0.0006) || !near(r.includedAngle, c[2], 0.0011)) bad('tpf ' + c[0] + ' ' + JSON.stringify(r));
});
const d = shop.taperFromDiameters(1.000, 0.875, 2.500);
if (d.error || !near(d.perFoot, 0.6, 1e-9) || !near(d.halfAngle, 1.432, 0.0006)) bad('two-diameter example ' + JSON.stringify(d));
if (shop.taperFromDiameters(0.875, 1, 2).error !== 'order') bad('D must exceed d');
if (!shop.taperFromDiameters(1, 0.5, 0).error) bad('zero length');
if (!shop.taperFromDiameters('x', 1, 1).error) bad('non-numeric');
if (!shop.taperFromPerFoot(0).error || !shop.taperFromPerFoot(-1).error) bad('tpf must be positive');
const back = shop.perFootFromHalfAngle(2);
if (back.error || !near(back.perFoot, 0.838, 0.0006)) bad('2 deg half-angle -> 0.838 in/ft ' + JSON.stringify(back));
if (!shop.perFootFromHalfAngle(90).error) bad('90 deg rejected');
const o6 = shop.tailstockOffset(0.6, 6), o12 = shop.tailstockOffset(0.6, 12);
if (o6.error || !near(o6.offset, 0.15, 1e-9) || !near(o12.offset, 0.3, 1e-9)) bad('tailstock offset 0.150 / 0.300');
if (!shop.tailstockOffset(0, 6).error) bad('offset needs taper');

const page = fs.readFileSync(path.join(root, 'calculators/taper-calculator.html'), 'utf8');
if (/<form[\s>]/i.test(page)) bad('page has a form');
['TPF = (D − d) × 12 ÷ L', 'atan(TPF ÷ 24)', '0.600 in/ft', '0.150 in', 'https://askmachinist.com/guides/taper-per-foot-to-angle', '/calculators/sine-bar-gage-block-stack.html'].forEach(function (s) {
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
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/taper-calculator.html">')) bad('canonical');
if (!fs.readFileSync(path.join(root, 'calculators/index.html'), 'utf8').includes('/calculators/taper-calculator.html')) bad('index missing');
if (!fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').includes('https://gageblockcalc.com/calculators/taper-calculator.html')) bad('sitemap missing');
if (!fs.readFileSync(path.join(root, 'llms.txt'), 'utf8').includes('https://gageblockcalc.com/calculators/taper-calculator.html')) bad('llms missing');
if (!fs.readFileSync(path.join(root, 'index.html'), 'utf8').includes('/calculators/taper-calculator.html')) bad('home link missing');
console.log(fail ? fail + ' FAILURES' : 'ALL PASS');
process.exit(fail ? 1 : 0);
