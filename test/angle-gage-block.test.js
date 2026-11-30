// node test/angle-gage-block.test.js — angle combination arithmetic only.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0;
function bad(msg) { fail++; console.error('FAIL', msg); }

function almost(a, b) {
  return Math.abs(a - b) <= 1e-10;
}

const p15 = shop.parseAngle('15°30′0″');
if (p15.error || !almost(p15.degrees, 15.5)) bad('parse 15°30′0″ ' + JSON.stringify(p15));
const pcolon = shop.parseAngle('15:30:00');
if (pcolon.error || !almost(pcolon.degrees, 15.5)) bad('parse 15:30:00');
const pdec = shop.parseAngle('23');
if (pdec.error || pdec.degrees !== 23) bad('parse 23');
const pws = shop.parseAngle('15 30 0');
if (pws.error || !almost(pws.degrees, 15.5)) bad('parse 15 30 0');
if (!shop.parseAngle('').error) bad('empty angle should error');
if (!shop.parseAngle('abc').error) bad('bad angle should error');

const list = shop.parseAngleList('1, 3, 5, 15, 30');
if (list.error || list.angles.join(',') !== '1,3,5,15,30') bad('parse list commas');
const listPlus = shop.parseAngleList('1 + 3 + 5');
if (listPlus.error || listPlus.angles.join(',') !== '1,3,5') bad('parse list plus');
const listSpace = shop.parseAngleList('1 3 5 15 30');
if (listSpace.error || listSpace.angles.join(',') !== '1,3,5,15,30') bad('parse list spaces ' + JSON.stringify(listSpace));
if (shop.parseAngleList('1, 0, 3').error !== 'bad') bad('zero block should be rejected');
if (!shop.parseAngleList('1, -3').error) bad('negative block should be rejected');

const add = shop.combineAngleBlocks([1, 3, 5, 15, 30], 23, { allowSubtract: false });
if (add.error) bad('23° add error ' + add.error);
if (!add.exact || add.sum !== 23 || add.usedCount !== 3 || add.subtractCount !== 0) bad('23° add result ' + JSON.stringify(add));
const usedAdd = add.terms.map(t => t.degrees).sort((a,b)=>a-b).join('+');
if (usedAdd !== '3+5+15') bad('23° add terms ' + usedAdd);

const sub = shop.combineAngleBlocks([1, 3, 5, 15, 30], 23, { allowSubtract: true });
if (!sub.exact || sub.usedCount !== 3 || sub.subtractCount !== 0) bad('23° with subtract still prefers add ' + JSON.stringify(sub));

const onlySub = shop.combineAngleBlocks([30, 5, 2], 23, { allowSubtract: true });
if (!onlySub.exact || onlySub.subtractCount < 1) bad('30-5-2 should subtract ' + JSON.stringify(onlySub));
const signs = onlySub.terms.map(t => (t.sign < 0 ? '-' : '+') + t.degrees).sort().join('');
if (!onlySub.terms.some(t => t.degrees === 30 && t.sign === 1) || !onlySub.terms.some(t => t.sign === -1)) {
  bad('30-5-2 terms ' + JSON.stringify(onlySub.terms));
}

const close = shop.combineAngleBlocks([5, 10], 16, { allowSubtract: false });
if (close.exact || !almost(close.sum, 15) || !almost(close.residual, -1)) bad('closest 15 for target 16 ' + JSON.stringify(close));

const empty = shop.combineAngleBlocks([], 23, {});
if (empty.error !== 'empty') bad('empty blocks');
const tooMany = shop.combineAngleBlocks(new Array(shop.ANGLE_BLOCK_MAX + 1).fill(1), 1, {});
if (tooMany.error !== 'too-many') bad('too many blocks');
if (!shop.combineAngleBlocks([1, 2], 'x', {}).error) bad('bad target');

if (shop.formatDMS(23) !== '23°0′0″') bad('format 23 ' + shop.formatDMS(23));
if (shop.formatDMS(15.5) !== '15°30′0″') bad('format 15.5 ' + shop.formatDMS(15.5));
if (shop.formatDMS(-5) !== '-5°0′0″') bad('format -5 ' + shop.formatDMS(-5));

const page = fs.readFileSync(path.join(root, 'calculators/angle-gage-block-calculator.html'), 'utf8');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('15 + 5 + 3 = 23')) bad('missing additive worked example');
if (!page.includes('30 − 5 − 3 + 1 = 23') && !page.includes('30 - 5 - 3 + 1 = 23')) bad('missing subtract worked example');
if (!page.includes('not a published catalog set') && !page.includes('not a published catalog')) bad('must not present default numbers as a catalog set');
if (!page.includes('certificate')) bad('missing certificate caveat');
if (!page.includes('/calculators/sine-bar-gage-block-stack.html')) bad('missing sine bar link');
if (!page.includes('/calculators/sine-bar-angle-table.html')) bad('missing sine table link');
if (!page.includes('https://askmachinist.com/guides/how-to-use-a-sine-bar-with-gage-blocks')) bad('missing hub sine bar guide');
if (!page.includes('https://askmachinist.com/tools/sine-bar-calculator')) bad('missing hub sine calculator');

if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (!page.includes('H = L × sin(angle)')) bad('missing sine formula distinction');
if (page.includes('gageblockcalc-20') || /amzn\.to|amazon\.com/i.test(page)) bad('no affiliate links on this ship');

const index = fs.readFileSync(path.join(root, 'calculators/index.html'), 'utf8');
if (!index.includes('/calculators/angle-gage-block-calculator.html')) bad('index missing new calculator');

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
if (!sitemap.includes('https://gageblockcalc.com/calculators/angle-gage-block-calculator.html')) bad('sitemap missing new calculator');

const llms = fs.readFileSync(path.join(root, 'llms.txt'), 'utf8');
if (!llms.includes('https://gageblockcalc.com/calculators/angle-gage-block-calculator.html')) bad('llms missing new calculator');

console.log(fail ? fail + ' FAILURES' : 'ALL PASS');
process.exit(fail ? 1 : 0);
