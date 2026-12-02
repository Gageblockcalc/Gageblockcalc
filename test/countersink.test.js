// node test/countersink.test.js — countersink and drill point cone geometry only.
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0; function bad(m) { fail++; console.error('FAIL', m); }
function near(a, b, t) { return Math.abs(a - b) <= t; }
const a = shop.countersinkDepth(0.5, 82);
if (a.error || !near(a.depth, 0.2876, 5e-5) || a.depth !== a.sharpDepth) bad('82 deg 0.500 in ' + JSON.stringify(a));
const b = shop.countersinkDepth(10, 90, 5.5);
if (b.error || !near(b.depth, 2.25, 1e-9) || !near(b.sharpDepth, 5, 1e-9)) bad('90 deg 10 mm over 5.5 ' + JSON.stringify(b));
const back = shop.countersinkDiameter(a.depth, 82);
if (back.error || !near(back.diameter, 0.5, 1e-12)) bad('depth back to diameter');
const back2 = shop.countersinkDiameter(2.25, 90, 5.5);
if (back2.error || !near(back2.diameter, 10, 1e-9)) bad('depth back to diameter with t');
const d = shop.drillPointLength(0.25, 118);
if (d.error || !near(d.length, 0.0751, 5e-5) || !near(d.factor, 0.3004, 5e-5)) bad('118 drill ' + JSON.stringify(d));
const m = shop.drillPointLength(10, 135);
if (m.error || !near(m.length, 2.071, 5e-4)) bad('135 drill ' + JSON.stringify(m));
if (!near(shop.drillPointLength(1, 60).factor, 0.8660, 5e-5) || !near(shop.drillPointLength(1, 100).factor, 0.4195, 5e-5)) bad('factor table');
if (!shop.countersinkDepth(0, 82).error || shop.countersinkDepth(1, 0).error !== 'angle' || shop.countersinkDepth(1, 180).error !== 'angle' || shop.countersinkDepth(1, 90, 1).error !== 'order' || !shop.countersinkDepth(1, 90, -1).error) bad('countersink validation');
if (!shop.countersinkDiameter(0, 90).error || !shop.drillPointLength(0, 118).error || shop.drillPointLength(1, 200).error !== 'angle') bad('other validation');
const page = fs.readFileSync(path.join(root, 'calculators/countersink-depth-calculator.html'), 'utf8');
['depth = (C − t) ÷ 2 ÷ tan(θ ÷ 2)', 'C = t + 2 × depth × tan(θ ÷ 2)', '0.2876 in', '2.250 mm', '0.0751 in', '3.004 mm', '2.071 mm'].forEach(function (s) { if (!page.includes(s)) bad('page missing ' + s); });
if (!/shop-calcs\.js\?v=/.test(page)) bad('shop-calcs.js must be cache-busted with ?v=');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');
const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
if (ld.map(function (n) { return n['@type']; }).join(',') !== 'HowTo,FAQPage,BreadcrumbList') bad('json-ld types');
const faq = ld.find(function (n) { return n['@type'] === 'FAQPage'; });
if (faq.mainEntity.length < 4) bad('faq count');
faq.mainEntity.forEach(function (q) { if (!page.includes('<summary>' + q.name + '</summary>')) bad('faq html missing ' + q.name); });
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/countersink-depth-calculator.html">')) bad('canonical');
['calculators/index.html', 'index.html', 'sitemap.xml', 'llms.txt'].forEach(function (f) { if (!fs.readFileSync(path.join(root, f), 'utf8').includes('countersink-depth-calculator.html')) bad(f + ' missing link'); });
console.log(fail ? fail + ' FAILURES' : 'ALL PASS'); process.exit(fail ? 1 : 0);
