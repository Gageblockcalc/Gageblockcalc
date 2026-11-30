// node test/stack-tolerance.test.js — published ASME B89.1.9 chart-limit lookup only.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const shop = require('../js/shop-calcs.js');
let fail = 0;
function bad(msg) { fail++; console.error('FAIL', msg); }

// Published figures already on the grades guide (through 1 in) and on
// AskMachinist's "Gage Block Grades Explained" page (over 1 through 2,
// over 3 through 4). Millionths of an inch.
const LIMITS = {
  'le-0.050': { '00': 4, '0': 6, 'AS-1': 12, 'AS-2': 24 },
  'gt-0.050-le-0.400': { '00': 3, '0': 5, 'AS-1': 8, 'AS-2': 18 },
  'gt-0.400-le-1.000': { '00': 3, '0': 6, 'AS-1': 12, 'AS-2': 24 },
  'gt-1-le-2': { '00': 4, '0': 8, 'AS-1': 16, 'AS-2': 32 },
  'gt-3-le-4': { '00': 6, '0': 12, 'AS-1': 24, 'AS-2': 48 }
};

function expectRow(inches, id) {
  const row = shop.chartRowFor(inches);
  if (id === null) {
    if (row) bad(inches + ' should be unlisted, got ' + row.id);
    return;
  }
  if (!row || row.id !== id) bad(inches + ' row ' + (row && row.id) + ' != ' + id);
}

expectRow(0, null);
expectRow(-1, null);
expectRow(0.050, 'le-0.050');
expectRow(0.05, 'le-0.050');
expectRow(0.0501, 'gt-0.050-le-0.400');
expectRow(0.400, 'gt-0.050-le-0.400');
expectRow(0.4001, 'gt-0.400-le-1.000');
expectRow(1, 'gt-0.400-le-1.000');
expectRow(1.000, 'gt-0.400-le-1.000');
expectRow(1.0001, 'gt-1-le-2');
expectRow(2, 'gt-1-le-2');
expectRow(2.0001, null);
expectRow(2.5, null);
expectRow(3, null);
expectRow(3.000, null);
expectRow(3.0001, 'gt-3-le-4');
expectRow(4, 'gt-3-le-4');
expectRow(4.0001, null);

['00', '0', 'AS-1', 'AS-2'].forEach(function (g) {
  const a = shop.chartLimit(0.050, g);
  if (!a.listed || a.plusMinusMicroinch !== LIMITS['le-0.050'][g]) bad('0.050 ' + g);
  const b = shop.chartLimit(0.144, g);
  if (!b.listed || b.plusMinusMicroinch !== LIMITS['gt-0.050-le-0.400'][g]) bad('0.144 ' + g);
  const c = shop.chartLimit(1.000, g);
  if (!c.listed || c.plusMinusMicroinch !== LIMITS['gt-0.400-le-1.000'][g]) bad('1.000 ' + g);
  const d = shop.chartLimit(2, g);
  if (!d.listed || d.plusMinusMicroinch !== LIMITS['gt-1-le-2'][g]) bad('2 ' + g);
  const e = shop.chartLimit(4, g);
  if (!e.listed || e.plusMinusMicroinch !== LIMITS['gt-3-le-4'][g]) bad('4 ' + g);
});

const k = shop.chartLimit(1, 'K');
if (k.listed) bad('grade K must not be computed');
if (shop.chartLimit(1, 'AS-0').listed) bad('unknown grade must not be computed');

const parsed = shop.parseBlockSizes('1.000, 0.144 + 0.1001  0.050');
if (parsed.error || parsed.sizes.join(',') !== '1,0.144,0.1001,0.05') bad('parse default stack ' + JSON.stringify(parsed));
const skipLetters = shop.parseBlockSizes('1.000, foo, 0.144');
if (skipLetters.error || skipLetters.sizes.join(',') !== '1,0.144') bad('parse should skip letter tokens ' + JSON.stringify(skipLetters));
const zero = shop.parseBlockSizes('1.000, 0');
if (!zero.error) bad('parse should reject a zero size');
const dots = shop.parseBlockSizes('1..000');
if (!dots.error) bad('parse should reject a malformed number');

const as2 = shop.stackChartEnvelope([1.000, 0.144, 0.1001, 0.050], 'AS-2');
if (!as2.complete || as2.sumMicroinch !== 84) bad('AS-2 envelope ' + as2.sumMicroinch + ' != 84');
const g00 = shop.stackChartEnvelope([1.000, 0.144, 0.1001, 0.050], '00');
if (!g00.complete || g00.sumMicroinch !== 13) bad('00 envelope ' + g00.sumMicroinch + ' != 13');

const gap = shop.stackChartEnvelope([3], 'AS-2');
if (gap.complete || gap.sumMicroinch !== null) bad('3.000 in must not get an envelope');
const mid = shop.stackChartEnvelope([2.5, 1], 'AS-2');
if (mid.complete || mid.unlisted[0] !== 2.5) bad('2.5 in must stay unlisted');
const over = shop.stackChartEnvelope([4.1], '0');
if (over.complete) bad('over 4 in must be unlisted');
const empty = shop.stackChartEnvelope([], 'AS-2');
if (empty.complete || empty.sumMicroinch !== null) bad('empty stack has no envelope');

const page = fs.readFileSync(path.join(root, 'calculators/gage-block-stack-tolerance.html'), 'utf8');
if (/<form[\s>]/i.test(page)) bad('page has a form');
if (!page.includes('ASME B89.1.9')) bad('missing standard citation');
if (!page.includes('certificate')) bad('missing certificate caveat');
if (!page.includes('chart-limit envelope') && !page.includes('chart-limit envelope'.replace('chart-limit', 'chart limit'))) bad('missing envelope wording');
if (!page.includes('href="/guides/gage-block-grades.html"')) bad('missing grades guide link');
if (!page.includes('https://askmachinist.com/guides/gage-block-grades-explained')) bad('missing hub grades page');
if (!page.includes('/calculators/stacks/1.2941-in-81.html')) bad('missing 1.2941 recipe link');
if (!page.includes('±84')) bad('missing worked AS-2 example');
if (!page.includes('±13')) bad('missing worked grade 00 example');
if (!/over 2 in through 3 in/i.test(page)) bad('missing 2–3 in gap caveat');
if (!page.includes('More from Nick: <a href="https://oppsgo.com">OppsGo</a> free browser games')) bad('footer lock');
if (page.includes('Grade K') === false && !page.includes('Grade K is not')) bad('should say Grade K is not in the table');

console.log(fail ? fail + ' FAILURES' : 'ALL PASS');
process.exit(fail ? 1 : 0);
