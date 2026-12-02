// node test/speeds-feeds.test.js — RPM and feed arithmetic only; no material table.
const fs = require('fs'); const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0; function bad(m) { fail++; console.error('FAIL', m); }
function near(a, b, t) { return Math.abs(a - b) <= t; }
// Values published on AskMachinist's speeds and feeds calculator.
const a = shop.speedsFeeds('in', 0.5, 100, 4, 0.002);
if (a.error || Math.round(a.rpm) !== 764 || !near(a.feed, 6.11, 0.005)) bad('1/2 in ' + JSON.stringify(a));
if (Math.round(shop.speedsFeeds('in', 1, 100).rpm) !== 382) bad('1 in cutter 382 RPM');
const m = shop.speedsFeeds('mm', 10, 100, 2, 0.1);
if (m.error || Math.round(m.rpm) !== 3183 || Math.round(m.feed) !== 637) bad('10 mm ' + JSON.stringify(m));
if (!near(a.rpm, 3.8197 * 100 / 0.5, 0.01)) bad('3.82 SFM / D form');
if (shop.speedsFeeds('in', 0.5, 100).feed !== undefined) bad('no feed without flutes/chip load');
if (shop.speedsFeeds('in', 0.5, 100, 2.5, 0.002).feed !== undefined) bad('fractional flutes');
if (shop.speedsFeeds('in', 0, 100).error !== 'diameter' || shop.speedsFeeds('in', 1, 0).error !== 'speed') bad('validation');
const s = shop.surfaceSpeedFromRpm('in', 0.5, a.rpm);
if (s.error || !near(s.speed, 100, 1e-9)) bad('surface speed round trip');
if (!near(shop.surfaceSpeedFromRpm('mm', 10, m.rpm).speed, 100, 1e-9)) bad('metric round trip');
const page = fs.readFileSync(path.join(root, 'calculators/speeds-and-feeds-calculator.html'), 'utf8');
['RPM = 12 × SFM ÷ (π × D)', 'RPM = 1000 × Vc ÷ (π × D)', '764 RPM', '6.11 in/min', '3183 RPM', '637 mm/min', 'https://askmachinist.com/tools/speeds-and-feeds-calculator', 'does not carry a material table'].forEach(function (x) { if (!page.includes(x)) bad('page missing ' + x); });
if (/\b(aluminum|stainless|titanium|brass|cast iron)\b[^<]{0,40}\b\d+\s*(SFM|sfm)/.test(page)) bad('page must not carry a material SFM table');
if (!/shop-calcs\.js\?v=/.test(page)) bad('shop-calcs.js must be cache-busted with ?v=');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');
const ld = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
if (ld.map(function (n) { return n['@type']; }).join(',') !== 'HowTo,FAQPage,BreadcrumbList') bad('json-ld types');
const faq = ld.find(function (n) { return n['@type'] === 'FAQPage'; });
if (faq.mainEntity.length < 4) bad('faq count');
faq.mainEntity.forEach(function (q) { if (!page.includes('<summary>' + q.name + '</summary>')) bad('faq html missing ' + q.name); });
if (!page.includes('<link rel="canonical" href="https://gageblockcalc.com/calculators/speeds-and-feeds-calculator.html">')) bad('canonical');
['calculators/index.html', 'index.html', 'sitemap.xml', 'llms.txt'].forEach(function (f) { if (!fs.readFileSync(path.join(root, f), 'utf8').includes('speeds-and-feeds-calculator.html')) bad(f + ' missing link'); });
console.log(fail ? fail + ' FAILURES' : 'ALL PASS'); process.exit(fail ? 1 : 0);
