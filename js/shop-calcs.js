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

  var ANGLE_BLOCK_MAX = 14;
  var ANGLE_EPS = 1e-10;

  function dmsToDegrees(sign, d, m, sec) {
    d = Number(d);
    m = Number(m);
    sec = Number(sec);
    if (!isFinite(d) || !isFinite(m) || !isFinite(sec)) return { error: 'bad' };
    if (m < 0 || m >= 60 || sec < 0 || sec >= 60) return { error: 'bad' };
    return { degrees: sign * (d + m / 60 + sec / 3600) };
  }

  function parseAngle(text) {
    var s = String(text || '').trim();
    if (!s) return { error: 'empty' };
    s = s.replace(/[−–]/g, '-');
    var sign = 1;
    if (s.charAt(0) === '-') {
      sign = -1;
      s = s.slice(1).trim();
    } else if (s.charAt(0) === '+') {
      s = s.slice(1).trim();
    }
    if (!s) return { error: 'empty' };
    if (/^\d+(\.\d+)?$/.test(s)) {
      var n = Number(s);
      if (!isFinite(n)) return { error: 'bad' };
      return { degrees: sign * n };
    }
    var colon = s.match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)(?::(\d+(?:\.\d+)?))?$/);
    if (colon) return dmsToDegrees(sign, colon[1], colon[2], colon[3] || 0);
    var sym = s.match(/^(\d+(?:\.\d+)?)\s*(?:°|deg)?(?:\s*(\d+(?:\.\d+)?)\s*(?:'|′|m|min))?(?:\s*(\d+(?:\.\d+)?)\s*(?:"|″|s|sec)?)?\s*$/i);
    if (sym && /[°'′"″]|deg|min|sec/i.test(s)) {
      return dmsToDegrees(sign, sym[1], sym[2] || 0, sym[3] || 0);
    }
    var ws = s.match(/^(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)(?:\s+(\d+(?:\.\d+)?))?$/);
    if (ws) return dmsToDegrees(sign, ws[1], ws[2], ws[3] || 0);
    return { error: 'bad' };
  }

  function parseAngleList(text) {
    var raw = String(text || '').trim();
    if (!raw) return { angles: [] };
    var parts;
    if (/[,+;]/.test(raw)) {
      parts = raw.split(/[,+;]+/);
    } else {
      var whole = parseAngle(raw);
      if (!whole.error) {
        if (!(whole.degrees > 0)) return { error: 'bad', raw: raw };
        return { angles: [whole.degrees] };
      }
      parts = raw.split(/\s+/);
    }
    var out = [];
    var i;
    for (i = 0; i < parts.length; i++) {
      if (!String(parts[i]).trim()) continue;
      var parsed = parseAngle(parts[i]);
      if (parsed.error || !(parsed.degrees > 0)) return { error: 'bad', raw: parts[i] };
      out.push(parsed.degrees);
    }
    return { angles: out };
  }

  function formatDMS(degrees) {
    var x = Number(degrees);
    if (!isFinite(x)) return '';
    var sign = x < 0 ? '-' : '';
    x = Math.abs(x);
    var d = Math.floor(x + ANGLE_EPS);
    var mFloat = (x - d) * 60;
    var m = Math.floor(mFloat + ANGLE_EPS);
    var s = Math.round((mFloat - m) * 60 * 1000) / 1000;
    if (s >= 60 - 1e-12) {
      s = 0;
      m += 1;
    }
    if (m >= 60) {
      m = 0;
      d += 1;
    }
    var sec = s.toFixed(3).replace(/\.?0+$/, '');
    return sign + d + '°' + m + '′' + sec + '″';
  }

  function combineAngleBlocks(blocks, target, opts) {
    opts = opts || {};
    var allowSubtract = !!opts.allowSubtract;
    if (!Array.isArray(blocks) || !blocks.length) return { error: 'empty' };
    var n = blocks.length;
    if (n > ANGLE_BLOCK_MAX) return { error: 'too-many', max: ANGLE_BLOCK_MAX };
    var i;
    for (i = 0; i < n; i++) {
      if (!(Number(blocks[i]) > 0) || !isFinite(Number(blocks[i]))) return { error: 'bad' };
    }
    var tgt = Number(target);
    if (!isFinite(tgt)) return { error: 'target' };
    var signs = allowSubtract ? [-1, 0, 1] : [0, 1];
    var best = null;
    function better(cand) {
      if (!best) return true;
      var ae = Math.abs(best.residual);
      var be = Math.abs(cand.residual);
      if (be + ANGLE_EPS < ae) return true;
      if (ae + ANGLE_EPS < be) return false;
      if (cand.usedCount !== best.usedCount) return cand.usedCount < best.usedCount;
      if (cand.subtractCount !== best.subtractCount) return cand.subtractCount < best.subtractCount;
      return false;
    }
    var assignment = new Array(n);
    function rec(idx, sum, used, sub) {
      if (idx === n) {
        var cand = { residual: sum - tgt, usedCount: used, subtractCount: sub, assignment: assignment.slice(), sum: sum };
        if (better(cand)) best = { residual: cand.residual, usedCount: cand.usedCount, subtractCount: cand.subtractCount, assignment: cand.assignment, sum: cand.sum };
        return;
      }
      var si;
      for (si = 0; si < signs.length; si++) {
        var sign = signs[si];
        assignment[idx] = sign;
        rec(idx + 1, sum + sign * Number(blocks[idx]), used + (sign !== 0 ? 1 : 0), sub + (sign < 0 ? 1 : 0));
      }
    }
    rec(0, 0, 0, 0);
    var terms = [];
    for (i = 0; i < n; i++) {
      if (best.assignment[i] !== 0) {
        terms.push({
          degrees: Number(blocks[i]),
          sign: best.assignment[i]
        });
      }
    }
    return {
      sum: best.sum,
      residual: best.residual,
      exact: Math.abs(best.residual) <= ANGLE_EPS,
      usedCount: best.usedCount,
      subtractCount: best.subtractCount,
      terms: terms,
      assignment: best.assignment
    };
  }

  function toDeg(rad) { return rad * 180 / Math.PI; }

  /* Taper arithmetic. Same length unit for D, d and L. Taper per foot is the
     change in diameter over 12 in, so TPF = (D - d) x 12 / L when L is in inches.
     Half-angle = atan(TPF / 24); included angle = 2 x half-angle. */
  function taperFromDiameters(D, d, L) {
    D = Number(D); d = Number(d); L = Number(L);
    if (!isFinite(D) || !isFinite(d) || !isFinite(L)) return { error: 'bad' };
    if (!(D > 0) || !(d >= 0) || !(L > 0)) return { error: 'bad' };
    if (D <= d) return { error: 'order' };
    var ratio = (D - d) / L;
    var half = toDeg(Math.atan(ratio / 2));
    return { ratio: ratio, perInch: ratio, perFoot: ratio * 12, halfAngle: half, includedAngle: 2 * half };
  }

  function taperFromPerFoot(tpf) {
    tpf = Number(tpf);
    if (!isFinite(tpf) || !(tpf > 0)) return { error: 'bad' };
    var half = toDeg(Math.atan(tpf / 24));
    return { perFoot: tpf, perInch: tpf / 12, ratio: tpf / 12, halfAngle: half, includedAngle: 2 * half };
  }

  function perFootFromHalfAngle(deg) {
    deg = Number(deg);
    if (!isFinite(deg) || !(deg > 0) || !(deg < 90)) return { error: 'bad' };
    return { perFoot: 24 * Math.tan(deg * Math.PI / 180) };
  }

  /* Tailstock offset = TPF x L / 24 for overall work length L between centers. */
  function tailstockOffset(tpf, overallLength) {
    tpf = Number(tpf); overallLength = Number(overallLength);
    if (!isFinite(tpf) || !isFinite(overallLength) || !(tpf > 0) || !(overallLength > 0)) return { error: 'bad' };
    return { offset: tpf * overallLength / 24 };
  }

  /* Evenly spaced holes on a bolt circle. Angles run counter-clockwise from
     the +X axis. Hole k (1-based) sits at start + (k-1) * 360/n degrees.
     X = cx + r * cos(a), Y = cy + r * sin(a). Chord = D * sin(180/n). */
  var BOLT_CIRCLE_MAX = 36;
  function boltCircle(d, n, startDeg, cx, cy) {
    d = Number(d); n = Number(n); startDeg = Number(startDeg);
    if (cx === undefined || cx === '') cx = 0;
    if (cy === undefined || cy === '') cy = 0;
    cx = Number(cx); cy = Number(cy);
    if (!isFinite(d) || !(d > 0)) return { error: 'diameter' };
    if (!isFinite(n) || n < 2 || n !== Math.floor(n)) return { error: 'count' };
    if (n > BOLT_CIRCLE_MAX) return { error: 'too-many', max: BOLT_CIRCLE_MAX };
    if (!isFinite(startDeg) || !isFinite(cx) || !isFinite(cy)) return { error: 'bad' };
    var r = d / 2;
    var holes = [];
    var k;
    for (k = 0; k < n; k++) {
      var a = startDeg + k * 360 / n;
      var rad = a * Math.PI / 180;
      holes.push({ hole: k + 1, angle: a, x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) });
    }
    return { radius: r, chord: d * Math.sin(Math.PI / n), holes: holes };
  }

  /* Three-wire thread measurement, 60 degree threads (Unified and ISO metric).
     Basic pitch diameter E = D - 0.649519 P, best wire W = 0.57735 P,
     measurement over wires M = E - 0.866025 P + 3 W, so E = M - 3 W + 0.866025 P.
     Usable wire range 0.505182 P to 1.010363 P. Same-unit lengths throughout. */
  var WIRE_BEST = 0.57735027;
  var WIRE_MIN = 0.505182;
  var WIRE_MAX = 1.010363;
  var K_PD = 0.649519;
  var K_M = 0.866025;
  function threadWire(units, major, pitchOrTpi, pdOpt, wireOpt) {
    major = Number(major); var v = Number(pitchOrTpi);
    if (!isFinite(major) || !(major > 0)) return { error: 'major' };
    if (!isFinite(v) || !(v > 0)) return { error: 'pitch' };
    var P = units === 'in' ? 1 / v : v;
    if (!(P < major)) return { error: 'pitch' };
    var E = (pdOpt === undefined || pdOpt === null || pdOpt === '' || !isFinite(Number(pdOpt)) || !(Number(pdOpt) > 0)) ? major - K_PD * P : Number(pdOpt);
    var bestW = WIRE_BEST * P;
    var W = (wireOpt === undefined || wireOpt === null || wireOpt === '' || !isFinite(Number(wireOpt)) || !(Number(wireOpt) > 0)) ? bestW : Number(wireOpt);
    return {
      pitch: P, pitchDiameter: E, basicPitchDiameter: major - K_PD * P, bestWire: bestW, wire: W,
      wireMin: WIRE_MIN * P, wireMax: WIRE_MAX * P,
      overWires: E - K_M * P + 3 * W,
      wireInRange: W >= WIRE_MIN * P - 1e-12 && W <= WIRE_MAX * P + 1e-12
    };
  }
  function pitchDiameterFromOverWires(measured, wire, pitch) {
    measured = Number(measured); wire = Number(wire); pitch = Number(pitch);
    if (!isFinite(measured) || !isFinite(wire) || !isFinite(pitch) || !(measured > 0) || !(wire > 0) || !(pitch > 0)) return { error: 'bad' };
    return { pitchDiameter: measured - 3 * wire + K_M * pitch };
  }

  /* Speeds and feeds. User supplies cutting speed and chip load.
     Inch: RPM = 12 x SFM / (pi x D). Metric: RPM = 1000 x Vc / (pi x D).
     Feed = RPM x flutes x chip load per tooth. */
  function speedsFeeds(units, diameter, speed, flutes, chipLoad) {
    diameter = Number(diameter); speed = Number(speed); flutes = Number(flutes); chipLoad = Number(chipLoad);
    if (!isFinite(diameter) || !(diameter > 0)) return { error: 'diameter' };
    if (!isFinite(speed) || !(speed > 0)) return { error: 'speed' };
    var k = units === 'in' ? 12 : 1000;
    var rpm = k * speed / (Math.PI * diameter);
    var out = { rpm: rpm };
    if (isFinite(flutes) && flutes >= 1 && flutes === Math.floor(flutes) && isFinite(chipLoad) && chipLoad > 0) out.feed = rpm * flutes * chipLoad;
    return out;
  }
  function surfaceSpeedFromRpm(units, diameter, rpm) {
    diameter = Number(diameter); rpm = Number(rpm);
    if (!isFinite(diameter) || !(diameter > 0) || !isFinite(rpm) || !(rpm > 0)) return { error: 'bad' };
    var k = units === 'in' ? 12 : 1000;
    return { speed: Math.PI * diameter * rpm / k };
  }

  /* Countersink and drill point geometry. theta is the included angle in degrees.
     Depth from the start diameter t to diameter C: (C - t) / 2 / tan(theta / 2).
     t = 0 for a sharp point; t = the hole or tool tip flat diameter otherwise.
     Drill point length = D / 2 / tan(theta / 2). */
  function halfTan(angle) { return Math.tan(angle * Math.PI / 360); }
  function goodAngle(a) { return isFinite(a) && a > 0 && a < 180; }
  function countersinkDepth(C, angle, t) {
    C = Number(C); angle = Number(angle);
    t = (t === undefined || t === '') ? 0 : Number(t);
    if (!isFinite(C) || !(C > 0) || !isFinite(t) || !(t >= 0)) return { error: 'bad' };
    if (!goodAngle(angle)) return { error: 'angle' };
    if (t >= C) return { error: 'order' };
    return { depth: (C - t) / 2 / halfTan(angle), sharpDepth: C / 2 / halfTan(angle) };
  }
  function countersinkDiameter(depth, angle, t) {
    depth = Number(depth); angle = Number(angle);
    t = (t === undefined || t === '') ? 0 : Number(t);
    if (!isFinite(depth) || !(depth > 0) || !isFinite(t) || !(t >= 0)) return { error: 'bad' };
    if (!goodAngle(angle)) return { error: 'angle' };
    return { diameter: t + 2 * depth * halfTan(angle) };
  }
  function drillPointLength(D, angle) {
    D = Number(D); angle = Number(angle);
    if (!isFinite(D) || !(D > 0)) return { error: 'bad' };
    if (!goodAngle(angle)) return { error: 'angle' };
    return { length: D / 2 / halfTan(angle), factor: 0.5 / halfTan(angle) };
  }

  /* Tap drill and percent of thread for 60 degree threads (Unified inch and ISO metric), cut taps.
     Tap makers' formula: drill = D - 1.299038 x P x % / 100 (inch: D - 0.01299 x % / TPI).
     % = 100 x (D - drill) / (1.299038 x P). 1.299038 = 3 x sqrt(3) / 4 = 1.5 H.
     Basic minor diameter D1 = D - 1.082532 x P (= 83.33%). */
  var K_TAP = 3 * Math.sqrt(3) / 4;
  var K_D1 = 1.082532;
  function tapPitch(units, major, pitchOrTpi) {
    major = Number(major); var v = Number(pitchOrTpi);
    if (!isFinite(major) || !(major > 0)) return { error: 'major' };
    if (!isFinite(v) || !(v > 0)) return { error: 'pitch' };
    var P = units === 'in' ? 1 / v : v;
    if (!(K_TAP * P < major)) return { error: 'pitch' };
    return { major: major, P: P };
  }
  function tapDrill(units, major, pitchOrTpi, percent) {
    var t = tapPitch(units, major, pitchOrTpi); if (t.error) return t;
    percent = Number(percent);
    if (!isFinite(percent) || !(percent > 0) || percent > 100) return { error: 'percent' };
    return { pitch: t.P, drill: t.major - K_TAP * t.P * percent / 100, basicMinor: t.major - K_D1 * t.P, fullDepth: K_TAP * t.P };
  }
  function threadPercent(units, major, pitchOrTpi, drill) {
    var t = tapPitch(units, major, pitchOrTpi); if (t.error) return t;
    drill = Number(drill);
    if (!isFinite(drill) || !(drill > 0)) return { error: 'drill' };
    if (!(drill < t.major)) return { error: 'order' };
    return { pitch: t.P, percent: 100 * (t.major - drill) / (K_TAP * t.P), basicMinor: t.major - K_D1 * t.P };
  }

  /* Dovetail measurement over pins (male) or between pins (female).
     Machinery's Handbook, "Measuring Dovetail Slides": x = a + D(1 + cot(alpha/2)), y = b - D(1 + cot(alpha/2)).
     alpha is the angle between the flank and the base the pins rest on; a / b is the width between the sharp
     base corners. Width at height h changes by 2 h cot(alpha). The pin touches the flank (D/2)(1 + cos alpha)
     above the base, so the pin must stay under 2H / (1 + cos alpha) for a dovetail H tall. */
  function dovetailPins(kind, angle, pin, width, height) {
    angle = Number(angle); pin = Number(pin); width = Number(width);
    if (kind !== 'male' && kind !== 'female') return { error: 'kind' };
    if (!isFinite(angle) || !(angle > 0) || !(angle < 90)) return { error: 'angle' };
    if (!isFinite(pin) || !(pin > 0)) return { error: 'pin' };
    if (!isFinite(width) || !(width > 0)) return { error: 'width' };
    var rad = angle * Math.PI / 180;
    var c = pin * (1 + 1 / halfTan(angle));
    var m = kind === 'male' ? width + c : width - c;
    if (!(m > 0)) return { error: 'fit' };
    var out = { constant: c, measurement: m, contactHeight: pin / 2 * (1 + Math.cos(rad)), cornerToContact: pin / 2 / halfTan(angle) };
    if (height !== undefined && height !== null && String(height).trim() !== '') {
      var H = Number(height);
      if (!isFinite(H) || !(H > 0)) return { error: 'height' };
      var top = kind === 'male' ? width + 2 * H / Math.tan(rad) : width - 2 * H / Math.tan(rad);
      if (!(top > 0)) return { error: 'height' };
      out.height = H; out.topWidth = top; out.maxPin = 2 * H / (1 + Math.cos(rad)); out.pinFits = out.contactHeight < H;
    }
    return out;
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
    stackChartEnvelope: stackChartEnvelope,
    ANGLE_BLOCK_MAX: ANGLE_BLOCK_MAX,
    parseAngle: parseAngle,
    parseAngleList: parseAngleList,
    formatDMS: formatDMS,
    combineAngleBlocks: combineAngleBlocks,
    taperFromDiameters: taperFromDiameters,
    taperFromPerFoot: taperFromPerFoot,
    perFootFromHalfAngle: perFootFromHalfAngle,
    tailstockOffset: tailstockOffset,
    BOLT_CIRCLE_MAX: BOLT_CIRCLE_MAX,
    boltCircle: boltCircle,
    threadWire: threadWire,
    pitchDiameterFromOverWires: pitchDiameterFromOverWires,
    speedsFeeds: speedsFeeds,
    surfaceSpeedFromRpm: surfaceSpeedFromRpm,
    countersinkDepth: countersinkDepth,
    countersinkDiameter: countersinkDiameter,
    drillPointLength: drillPointLength,
    K_TAP: K_TAP,
    tapDrill: tapDrill,
    threadPercent: threadPercent,
    dovetailPins: dovetailPins
  };
});
