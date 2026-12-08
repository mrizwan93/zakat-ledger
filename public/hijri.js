// Tabular (arithmetic) Islamic calendar, no dependencies.
// Converts between ISO Gregorian dates ('YYYY-MM-DD') and Hijri dates.
// The tabular calendar can differ from local moon sighting (and from
// Umm al-Qura) by about a day, so callers treat computed dates as
// editable defaults, never as authority.

const div = (a, b) => Math.floor(a / b);

// Julian Day Number (integer, noon-based) from a Gregorian date.
function gregorianToJdn(gy, gm, gd) {
  const a = div(14 - gm, 12), y = gy + 4800 - a, m = gm + 12 * a - 3;
  return gd + div(153 * m + 2, 5) + 365 * y + div(y, 4) - div(y, 100) + div(y, 400) - 32045;
}

// Gregorian date from a Julian Day Number.
function jdnToGregorian(j) {
  const a = j + 32044, b = div(4 * a + 3, 146097), c = a - div(146097 * b, 4);
  const d = div(4 * c + 3, 1461), e = c - div(1461 * d, 4), m = div(5 * e + 2, 153);
  return { gy: 100 * b + d - 4800 + div(m, 10), gm: m + 3 - 12 * div(m, 10), gd: e - div(153 * m + 2, 5) + 1 };
}

// JDN from a tabular Hijri date (standard civil Islamic epoch).
const hijriToJdn = (hy, hm, hd) => div(11 * hy + 3, 30) + 354 * hy + 30 * hm - div(hm - 1, 2) + hd + 1948440 - 385;

// Hijri date from a JDN (Kuwaiti algorithm — inverse of hijriToJdn).
function jdnToHijri(jdn) {
  let l = jdn - 1948440 + 10632;
  const n = div(l - 1, 10631);
  l = l - 10631 * n + 354;
  const j = div(10985 - l, 5316) * div(50 * l, 17719) + div(l, 5670) * div(43 * l, 15238);
  l = l - div(30 - j, 15) * div(17719 * j, 50) - div(j, 16) * div(15238 * j, 43) + 29;
  const hm = div(24 * l, 709), hd = l - div(709 * hm, 24);
  return { hy: 30 * n + j - 30, hm, hd };
}

const iso = ({ gy, gm, gd }) => `${String(gy).padStart(4, '0')}-${String(gm).padStart(2, '0')}-${String(gd).padStart(2, '0')}`;
const parts = isoDate => { const [gy, gm, gd] = isoDate.split('-').map(Number); return { gy, gm, gd }; };

export const hijriToIso = (hy, hm, hd) => iso(jdnToGregorian(hijriToJdn(hy, hm, hd)));
export const isoToHijri = isoDate => jdnToHijri(gregorianToJdn(...Object.values(parts(isoDate))));

/** ISO date of 1 Muharram of Hijri year `hy` (tabular default; editable for sighting). */
export const muharramFirstIso = hy => hijriToIso(hy, 1, 1);

/** Hijri year containing Gregorian date `isoDate`. */
export const hijriYearOf = isoDate => isoToHijri(isoDate).hy;

/** `n` days after/before an ISO date, as an ISO date. */
export function addDaysIso(isoDate, n) {
  const { gy, gm, gd } = parts(isoDate);
  return iso(jdnToGregorian(gregorianToJdn(gy, gm, gd) + n));
}

/** Days from `a` to `b` (b − a); both ISO dates. */
export const daysBetween = (a, b) => {
  const pa = parts(a), pb = parts(b);
  return gregorianToJdn(pb.gy, pb.gm, pb.gd) - gregorianToJdn(pa.gy, pa.gm, pa.gd);
};
