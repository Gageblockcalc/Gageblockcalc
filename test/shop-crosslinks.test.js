// Every shop calculator links every other shop calculator in its Related nav (v1.0.166).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const slugs = ['tap-drill', 'thread-wire', 'dovetail', 'taper', 'bolt-circle', 'speeds-and-feeds', 'countersink-depth'];
let fail = 0;
function bad(m) { fail++; console.log('FAIL', m); }
for (const s of slugs) {
  const html = fs.readFileSync(path.join(root, 'calculators', s + '-calculator.html'), 'utf8');
  const navs = html.match(/<nav class="rel">[\s\S]*?<\/nav>/g) || [];
  if (!navs.length) { bad(s + ': no related nav'); continue; }
  const nav = navs.join(' ');
  if (!nav.includes('href="/"')) bad(s + ': no link to the gage block calculator');
  for (const o of slugs) {
    if (o === s) continue;
    if (!nav.includes('href="/calculators/' + o + '-calculator.html"')) bad(s + ' does not link ' + o);
  }
  const hrefs = (nav.match(/href="([^"]+)"/g) || []);
  if (new Set(hrefs).size !== hrefs.length) bad(s + ': duplicate related link');
  for (const h of hrefs) {
    const u = h.slice(6, -1);
    if (u.startsWith('/calculators/') && u.endsWith('.html') && !fs.existsSync(path.join(root, u))) bad(s + ': broken ' + u);
  }
}
// v1.0.169: the calculators hub ItemList names every calculator card it links, plus a BreadcrumbList.
{
  const hub = fs.readFileSync(path.join(root, 'calculators/index.html'), 'utf8');
  const m = hub.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let ld = null;
  try { ld = JSON.parse(m[1]); } catch (e) { bad('calculators hub JSON-LD does not parse'); }
  if (ld) {
    const arr = Array.isArray(ld) ? ld : [ld];
    const list = arr.find(function (x) { return x['@type'] === 'ItemList'; });
    const crumbs = arr.find(function (x) { return x['@type'] === 'BreadcrumbList'; });
    if (!crumbs || crumbs.itemListElement.length !== 2) bad('calculators hub BreadcrumbList missing');
    if (!list) bad('calculators hub ItemList missing');
    else {
      const urls = list.itemListElement.map(function (i) { return i.url; });
      list.itemListElement.forEach(function (i, n) { if (i.position !== n + 1) bad('ItemList position ' + i.position); });
      if (new Set(urls).size !== urls.length) bad('ItemList duplicate url');
      for (const u of urls) {
        const rel = u.replace('https://gageblockcalc.com/', '');
        const file = rel.endsWith('/') ? rel + 'index.html' : rel;
        if (!fs.existsSync(path.join(root, file))) bad('ItemList broken ' + u);
      }
      const cards = (hub.match(/<div class="card"><a href="(\/calculators\/[a-z0-9-]+\.html)"/g) || []).map(function (c) { return 'https://gageblockcalc.com' + c.match(/href="([^"]+)"/)[1]; });
      for (const c of cards) if (!urls.includes(c)) bad('ItemList missing calculator card ' + c);
      if (urls.length < 22) bad('ItemList has only ' + urls.length + ' items');
    }
  }
  const d = hub.match(/<meta name="description" content="([^"]+)"/)[1];
  if (d.length > 158) bad('calculators hub description too long');
  if (!hub.includes('<meta property="og:description" content="' + d + '"')) bad('calculators hub og:description mismatch');
}
console.log(fail ? fail + ' FAILURES' : 'ALL PASS');
process.exit(fail ? 1 : 0);
