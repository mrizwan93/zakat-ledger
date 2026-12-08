import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hijriToIso, isoToHijri, muharramFirstIso, hijriYearOf, addDaysIso, daysBetween } from './public/hijri.js';

test('hijri <-> gregorian roundtrips over a wide range', () => {
  for (let hy = 1400; hy <= 1500; hy++) for (let d = 0; d < 354; d += 17) {
    const g = addDaysIso(hijriToIso(hy, 1, 1), d);
    const r = isoToHijri(g);
    assert.equal(hijriToIso(r.hy, r.hm, r.hd), g, `${g} roundtrip`);
  }
});

test('every tabular Hijri year is 354 or 355 days', () => {
  for (let hy = 1400; hy <= 1500; hy++) {
    const len = daysBetween(muharramFirstIso(hy), muharramFirstIso(hy + 1));
    assert.ok(len === 354 || len === 355, `year ${hy} length ${len}`);
  }
});

test('known anchors (tabular calendar)', () => {
  assert.equal(muharramFirstIso(1447), '2025-06-27');
  assert.equal(muharramFirstIso(1448), '2026-06-17');
  assert.deepEqual(isoToHijri('2026-12-08'), { hy: 1448, hm: 6, hd: 27 });
  assert.equal(hijriYearOf('2026-01-01'), 1447);
  assert.equal(hijriYearOf('2026-06-17'), 1448);
});

test('date arithmetic', () => {
  assert.equal(addDaysIso('2026-12-08', -1), '2026-12-07');
  assert.equal(addDaysIso('2026-12-31', 1), '2027-01-01');
  assert.equal(daysBetween('2026-12-08', '2026-12-18'), 10);
  assert.equal(daysBetween('2026-12-18', '2026-12-08'), -10);
});
