/**
 * Length change and inch/mm conversion for the shop guide pages.
 * The stack solver is not used here and is not modified.
 * Steel, tungsten carbide, zirconia, and chrome carbide coefficients are the
 * nominal values in NIST Monograph 180, Table 3.2, at 20 °C.
 * The international inch is exactly 25.4 mm.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.GBCShop = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var STEEL = 11.5e-6;
  var CARBIDE = 4.5e-6;
  var CERAMIC = 9.2e-6;
  var CHROME = 8.4e-6;
  var IN_TO_MM = 25.4;

  function deltaL(length, alphaPerC, temperature, tempUnit) {
    var L = Number(length);
    var a = Number(alphaPerC);
    var t = Number(temperature);
    if (!(L > 0) || !(a >= 0) || !isFinite(L) || !isFinite(a) || !isFinite(t)) return null;
    var dT = tempUnit === 'F' ? (t - 68) * 5 / 9 : (t - 20);
    if (!isFinite(dT)) return null;
    var change = L * a * dT;
    return { dT: dT, dL: change, lengthAtT: L + change };
  }

  function convertLength(value, fromUnit) {
    var v = Number(value);
    if (!(v > 0) || !isFinite(v)) return null;
    if (fromUnit === 'in') return { inches: v, mm: v * IN_TO_MM };
    if (fromUnit === 'mm') return { inches: v / IN_TO_MM, mm: v };
    return null;
  }

  // Decimal the calculator accepts: target= up to 4 digits and 6 decimal places.
  function queryNumber(n) {
    if (!(typeof n === 'number') || !(n > 0) || !isFinite(n)) return null;
    var s = n.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    if (!/^(\d{1,4}(\.\d{1,6})?|\.\d{1,6})$/.test(s)) return null;
    if (!(parseFloat(s) > 0)) return null;
    return s;
  }

  function stackHref(target, setId) {
    var q = queryNumber(target);
    if (!q || !setId) return null;
    return '/?target=' + q + '&set=' + setId + '&wear=0';
  }

  // Length limits in millionths of an inch (±0.000001 in) already published
  // on this site's grades guide (through 1 in) and on AskMachinist's
  // "Gage Block Grades Explained" page (adds over 1 in through 2 in and
  // over 3 in through 4 in), as a summary of ASME B89.1.9-2002 comparison
  // chart values. Over 2 in through 3 in is not listed on either page and
  // is not computed. Grade K and ISO 3650 metric grades are not in this table.
  var CHART_GRADES = ['00', '0', 'AS-1', 'AS-2'];
  var CHART_ROWS = [
    { id: 'le-0.050', label: 'through 0.050 in', lo: 0, hi: 0.050, hiInclusive: true, limits: { '00': 4, '0': 6, 'AS-1': 12, 'AS-2': 24 } },
    { id: 'gt-0.050-le-0.400', label: 'over 0.050 in through 0.400 in', lo: 0.050, hi: 0.400, hiInclusive: true, limits: { '00': 3, '0': 5, 'AS-1': 8, 'AS-2': 18 } },
    { id: 'gt-0.400-le-1.000', label: 'over 0.400 in through 1.000 in', lo: 0.400, hi: 1.000, hiInclusive: true, limits: { '00': 3, '0': 6, 'AS-1': 12, 'AS-2': 24 } },
    { id: 'gt-1-le-2', label: 'over 1 in through 2 in', lo: 1.000, hi: 2.000, hiInclusive: true, limits: { '00': 4, '0': 8, 'AS-1': 16, 'AS-2': 32 } },
    { id: 'gt-3-le-4', label: 'over 3 in through 4 in', lo: 3.000, hi: 4.000, hiInclusive: true, limits: { '00': 6, '0': 12, 'AS-1': 24, 'AS-2': 48 } }
  ];

  function chartRowFor(inches) {
    var L = Number(inches);
    if (!(L > 0) || !isFinite(L)) return null;
    var i;
    for (i = 0; i < CHART_ROWS.length; i++) {
      var r = CHART_ROWS[i];
      if (L > r.lo && (r.hiInclusive ? L <= r.hi : L < r.hi)) return r;
    }
    return null;
  }

  function chartLimit(inches, grade) {
    var g = String(grade || '');
    if (CHART_GRADES.indexOf(g) < 0) return { listed: false, reason: 'grade' };
    var row = chartRowFor(inches);
    if (!row) {
      return { listed: false, reason: 'unlisted', inches: Number(inches) };
    }
    return {
      listed: true,
      inches: Number(inches),
      grade: g,
      row: row.label,
      plusMinusMicroinch: row.limits[g]
    };
  }

  function parseBlockSizes(text) {
    var parts = String(text || '').split(/[^0-9.]+/);
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var n = Number(parts[i]);
      if (!(n > 0) || !isFinite(n)) return { error: 'bad', raw: parts[i] };
      out.push(n);
    }
    return { sizes: out };
  }

  function stackChartEnvelope(sizes, grade) {
    var blocks = [];
    var sum = 0;
    var complete = true;
    var unlisted = [];
    var i;
    if (CHART_GRADES.indexOf(String(grade || '')) < 0) {
      return { error: 'grade', blocks: [], complete: false, sumMicroinch: null, unlisted: [] };
    }
    for (i = 0; i < sizes.length; i++) {
      var item = chartLimit(sizes[i], grade);
      blocks.push(item);
      if (!item.listed) {
        complete = false;
        unlisted.push(sizes[i]);
      } else {
        sum += item.plusMinusMicroinch;
      }
    }
    return {
      blocks: blocks,
      complete: complete && sizes.length > 0,
      sumMicroinch: complete && sizes.length > 0 ? sum : null,
      unlisted: unlisted
    };
  }

  return {
    STEEL: STEEL,
    CARBIDE: CARBIDE,
    CERAMIC: CERAMIC,
    CHROME: CHROME,
    IN_TO_MM: IN_TO_MM,
    CHART_GRADES: CHART_GRADES,
    CHART_ROWS: CHART_ROWS,
    deltaL: deltaL,
    convertLength: convertLength,
    queryNumber: queryNumber,
    stackHref: stackHref,
    chartRowFor: chartRowFor,
    chartLimit: chartLimit,
    parseBlockSizes: parseBlockSizes,
    stackChartEnvelope: stackChartEnvelope
  };
});
