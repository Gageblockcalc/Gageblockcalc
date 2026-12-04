// node test/tap-drill.test.js — tap drill and percent of thread (cut taps, 60° threads) only.
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0; function bad(m) { fail++; console.error('FAIL', m); }
function near(a, b, t) { return Math.abs(a - b) <= t; }
if (!near(shop.K_TAP, 1.299038, 1e-6)) bad('constant');
const a = shop.tapDrill('in', 0.25, 20, 75);
if (a.error || !near(a.drill, 0.2013, 5e-5) || !near(a.basicMinor, 0.19587, 1e-5)) bad('1/4-20 75% ' + JSON.stringify(a));
const b = shop.tapDrill('in', 2, 12, 70);
if (b.error || !near(b.drill, 1.9242, 5e-5)) bad('2-12 70% ' + JSON.stringify(b));
const c = shop.threadPercent('in', 0.25, 20, 0.201);
if (c.error || !near(c.percent, 75.4, 0.05)) bad('#7 drill ' + JSON.stringify(c));
const d = shop.threadPercent('mm', 6, 1, 5);
if (d.error || !near(d.percent, 76.98, 0.005)) bad('M6 D-P ' + JSON.stringify(d));
if (!near(shop.threadPercent('mm', 10, 1.5, 8.5).percent, 76.98, 0.005)) bad('M10 D-P');
const e = shop.tapDrill('mm', 6, 1, 75);
if (e.error || !near(e.drill, 5.026, 5e-4)) bad('M6 75% ' + JSON.stringify(e));
if (!near(shop.threadPercent('mm', 6, 1, e.basicMinor).percent, 83.33, 0.01)) bad('D1 is 83.33%');
if (!near(shop.threadPercent('in', 2, 12, b.drill).percent, 70, 1e-9)) bad('round trip');
if (shop.tapDrill('in', 0, 20, 75).error !== 'major' || shop.tapDrill('in', 0.25, 0, 75).error !== 'pitch' || shop.tapDrill('mm', 1, 1, 75).error !== 'pitch' || shop.tapDrill('in', 0.25, 20, 0).error !== 'percent' || shop.tapDrill('in', 0.25, 20, 101).error !== 'percent') bad('tapDrill validation');
if (shop.threadPercent('in', 0.25, 20, 0.25).error !== 'order' || shop.threadPercent('in', 0.25, 20, 0).error !== 'drill') bad('threadPercent validation');
const page = fs.readFileSync(path.join(root, 'calculators/tap-drill-calculator.html'), 'utf8');
['drill = D − 1.299 × P × % ÷ 100', 'drill = D − 0.01299 × % ÷ TPI', '0.2013 in', '75.4%', '1.9242 in', '5.026 mm', '76.98%', '83.33%'].forEach(function (s) { if (!page.includes(s)) bad('page missing ' + s); });
if (!/shop-calcs\.js\?v=/.test(page)) bad('shop-calcs.js must be cache-busted with ?v=');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');
const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
if (ld.map(function (n) { return n['@type']; }).join(',') !== 'HowTo,FAQPage,BreadcrumbList') bad('json-ld types');
const faq = ld.find(function (n) { return n['@type'] === 'FAQPage'; });
if (faq.mainEntity.length < 4) bad('faq count');
faq.mainEntity.forEach(function (q) { if (!page.includes('<summary>' + q.name + '</summary>')) bad('faq html missing ' + q.name); });
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/tap-drill-calculator.html">')) bad('canonical');
['calculators/index.html', 'index.html', 'sitemap.xml', 'llms.txt', 'calculators/thread-wire-calculator.html'].forEach(function (f) { if (!fs.readFileSync(path.join(root, f), 'utf8').includes('tap-drill-calculator.html')) bad(f + ' missing link'); });
console.log(fail ? fail + ' FAILURES' : 'ALL PASS'); process.exit(fail ? 1 : 0);
