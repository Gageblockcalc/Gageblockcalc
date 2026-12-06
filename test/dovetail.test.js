// node test/dovetail.test.js — dovetail measurement over pins (Machinery's Handbook "Measuring Dovetail Slides").
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0; function bad(m) { fail++; console.error('FAIL', m); }
function near(a, b, t) { return Math.abs(a - b) <= t; }
const m = shop.dovetailPins('male', 60, 0.25, 1.5, 0.375);
if (m.error || !near(m.constant, 0.6830, 5e-5) || !near(m.measurement, 2.1830, 5e-5) || !near(m.topWidth, 1.9330, 5e-5) || !near(m.contactHeight, 0.1875, 1e-9) || !near(m.cornerToContact, 0.2165, 5e-5) || !near(m.maxPin, 0.5, 1e-9) || !m.pinFits) bad('60 male ' + JSON.stringify(m));
const f = shop.dovetailPins('female', 60, 0.25, 1.938, 0.375);
if (f.error || !near(f.measurement, 1.2550, 5e-5) || !near(f.topWidth, 1.5050, 5e-5)) bad('60 female ' + JSON.stringify(f));
const mm = shop.dovetailPins('male', 60, 10, 50);
if (mm.error || !near(mm.measurement, 77.321, 5e-4) || mm.topWidth !== undefined) bad('metric male ' + JSON.stringify(mm));
if (!near(shop.dovetailPins('male', 55, 0.25, 1).constant, 0.7302, 5e-5)) bad('55 constant');
if (shop.dovetailPins('male', 60, 0.6, 1.5, 0.375).pinFits !== false) bad('big pin should not fit');
if (shop.dovetailPins('x', 60, 0.25, 1).error !== 'kind' || shop.dovetailPins('male', 0, 0.25, 1).error !== 'angle' || shop.dovetailPins('male', 90, 0.25, 1).error !== 'angle' || shop.dovetailPins('male', 60, 0, 1).error !== 'pin' || shop.dovetailPins('male', 60, 0.25, 0).error !== 'width' || shop.dovetailPins('female', 60, 0.5, 1).error !== 'fit' || shop.dovetailPins('male', 60, 0.25, 1, -1).error !== 'height' || shop.dovetailPins('female', 60, 0.1, 0.5, 1).error !== 'height') bad('validation');
// Example stacks on the page come from the existing solver.
new Function(fs.readFileSync(path.join(root, 'algorithm.js'), 'utf8'))();
const A = globalThis.GageBlockAlgo; const SETS = A.buildSets();
function solve(id, t) { const set = SETS[id]; const av = A.applyWearAvailability(A.defaultAvailability(set), set, false); return A.findStacks(t, set, av, false, null).stacks[0].map(function (x) { return A.formatSize(x, set); }).join(' + '); }
const page = fs.readFileSync(path.join(root, 'calculators/dovetail-calculator.html'), 'utf8');
[[ 'inch-81', 2.183 ], [ 'inch-81', 1.255 ], [ 'metric-88', 77.321 ]].forEach(function (p) { const s = solve(p[0], p[1]); if (!page.includes('>' + s + '</a>')) bad('page stack ' + p.join(' ') + ' ' + s); });
['X = a + D × (1 + cot(α ÷ 2))', 'Y = b − D × (1 + cot(α ÷ 2))', '0.6830 in', '2.1830 in', '1.2550 in', '77.321 mm', '1.933 in', '0.1875 in', 'Machinery’s Handbook'].forEach(function (s) { if (!page.includes(s)) bad('page missing ' + s); });
if (!/shop-calcs\.js\?v=/.test(page)) bad('shop-calcs.js must be cache-busted with ?v=');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');
const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
if (ld.map(function (n) { return n['@type']; }).join(',') !== 'HowTo,FAQPage,BreadcrumbList') bad('json-ld types');
const faq = ld.find(function (n) { return n['@type'] === 'FAQPage'; });
if (faq.mainEntity.length < 4) bad('faq count');
faq.mainEntity.forEach(function (q) { if (!page.includes('<summary>' + q.name + '</summary>')) bad('faq html missing ' + q.name); });
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/dovetail-calculator.html">')) bad('canonical');
['calculators/index.html', 'index.html', 'sitemap.xml', 'llms.txt', 'calculators/taper-calculator.html', 'calculators/sine-bar-gage-block-stack.html'].forEach(function (f) { if (!fs.readFileSync(path.join(root, f), 'utf8').includes('dovetail-calculator.html')) bad(f + ' missing link'); });
console.log(fail ? fail + ' FAILURES' : 'ALL PASS'); process.exit(fail ? 1 : 0);
