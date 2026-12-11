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
console.log(fail ? fail + ' FAILURES' : 'ALL PASS');
process.exit(fail ? 1 : 0);
