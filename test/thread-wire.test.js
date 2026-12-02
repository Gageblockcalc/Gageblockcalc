// node test/thread-wire.test.js — 60 degree three-wire arithmetic only.
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0; function bad(m) { fail++; console.error('FAIL', m); }
function near(a, b, t) { return Math.abs(a - b) <= t; }
// Values published on AskMachinist's three-wire calculator.
const a = shop.threadWire('in', 0.25, 20);
if (a.error || !near(a.basicPitchDiameter, 0.21752, 5e-6) || !near(a.bestWire, 0.02887, 5e-6) || !near(a.overWires, 0.26083, 5e-6)) bad('1/4-20 ' + JSON.stringify(a));
const b = shop.threadWire('mm', 10, 1.5);
if (b.error || !near(b.basicPitchDiameter, 9.0257, 5e-5) || !near(b.bestWire, 0.8660, 5e-5) || !near(b.overWires, 10.3248, 5e-5)) bad('M10x1.5 ' + JSON.stringify(b));
if (!near(a.bestWire, 0.57735 * 0.05, 1e-7)) bad('best wire formula');
if (!near(a.wireMin, 0.505182 * 0.05, 1e-9) || !near(a.wireMax, 1.010363 * 0.05, 1e-9)) bad('wire range');
const back = shop.pitchDiameterFromOverWires(a.overWires, a.wire, a.pitch);
if (back.error || !near(back.pitchDiameter, a.pitchDiameter, 1e-9)) bad('M back to E');
const custom = shop.threadWire('in', 0.25, 20, 0.2175, 0.0289);
if (!near(custom.overWires, 0.2175 - 0.866025 * 0.05 + 3 * 0.0289, 1e-9)) bad('custom E and W');
if (!shop.threadWire('in', 0, 20).error || !shop.threadWire('in', 0.25, 0).error || !shop.threadWire('mm', 1, 2).error) bad('input validation');
const page = fs.readFileSync(path.join(root, 'calculators/thread-wire-calculator.html'), 'utf8');
['M = E − 0.866025 × P + 3W', '0.57735', '0.26083 in', '10.3248 mm', 'https://askmachinist.com/guides/how-to-measure-threads-with-three-wires', 'https://askmachinist.com/tools/three-wire-thread-measurement'].forEach(function (s) { if (!page.includes(s)) bad('page missing ' + s); });
if (!/shop-calcs\.js\?v=/.test(page)) bad('shop-calcs.js must be cache-busted with ?v=');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');
const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
if (ld.map(function (n) { return n['@type']; }).join(',') !== 'HowTo,FAQPage,BreadcrumbList') bad('json-ld types');
const faq = ld.find(function (n) { return n['@type'] === 'FAQPage'; });
if (faq.mainEntity.length < 4) bad('faq count');
faq.mainEntity.forEach(function (q) { if (!page.includes('<summary>' + q.name + '</summary>')) bad('faq html missing ' + q.name); });
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/thread-wire-calculator.html">')) bad('canonical');
['calculators/index.html', 'index.html', 'sitemap.xml', 'llms.txt'].forEach(function (f) { if (!fs.readFileSync(path.join(root, f), 'utf8').includes('thread-wire-calculator.html')) bad(f + ' missing link'); });
console.log(fail ? fail + ' FAILURES' : 'ALL PASS'); process.exit(fail ? 1 : 0);
