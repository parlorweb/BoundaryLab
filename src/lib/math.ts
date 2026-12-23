/** Surveying math helpers used by the quiz bank, calculator lab, and tests. */

export const DEG = Math.PI / 180;

export function round(n: number, digits = 4): number {
  const f = 10 ** digits;
  return Math.round((n + Number.EPSILON) * f) / f;
}

export function nearlyEqual(a: number, b: number, tol = 1e-6): boolean {
  return Math.abs(a - b) <= tol;
}

/** Convert packed DMS (D.MMSS) or {d,m,s} to decimal degrees. */
export function dmsToDd(d: number, m = 0, s = 0): number {
  const sign = d < 0 || Object.is(d, -0) ? -1 : 1;
  return sign * (Math.abs(d) + m / 60 + s / 3600);
}

export function packedDmsToDd(packed: number): number {
  const sign = packed < 0 ? -1 : 1;
  const abs = Math.abs(packed);
  const d = Math.floor(abs);
  const mmss = (abs - d) * 100;
  const m = Math.floor(mmss + 1e-10);
  const s = (mmss - m) * 100;
  return sign * dmsToDd(d, m, s);
}

export function ddToDms(dd: number): { d: number; m: number; s: number; packed: number } {
  const sign = dd < 0 ? -1 : 1;
  let abs = Math.abs(dd);
  let d = Math.floor(abs);
  let mFloat = (abs - d) * 60;
  let m = Math.floor(mFloat + 1e-10);
  let s = (mFloat - m) * 60;
  if (s >= 59.9995) {
    s = 0;
    m += 1;
  }
  if (m >= 60) {
    m = 0;
    d += 1;
  }
  const packed = sign * (d + m / 100 + s / 10000);
  return { d: sign * d, m, s: round(s, 4), packed };
}

export function normalizeAzimuth(az: number): number {
  let a = az % 360;
  if (a < 0) a += 360;
  return a;
}

export function bearingToAzimuth(ns: 'N' | 'S', angleDeg: number, ew: 'E' | 'W'): number {
  if (ns === 'N' && ew === 'E') return normalizeAzimuth(angleDeg);
  if (ns === 'S' && ew === 'E') return normalizeAzimuth(180 - angleDeg);
  if (ns === 'S' && ew === 'W') return normalizeAzimuth(180 + angleDeg);
  return normalizeAzimuth(360 - angleDeg);
}

export function azimuthToBearing(az: number): { ns: 'N' | 'S'; angle: number; ew: 'E' | 'W' } {
  const a = normalizeAzimuth(az);
  if (a <= 90) return { ns: 'N', angle: a, ew: 'E' };
  if (a <= 180) return { ns: 'S', angle: 180 - a, ew: 'E' };
  if (a <= 270) return { ns: 'S', angle: a - 180, ew: 'W' };
  return { ns: 'N', angle: 360 - a, ew: 'W' };
}

/** Surveyor's Rec: azimuth (clockwise from north) + distance → ΔN, ΔE. */
export function polarToRect(azimuthDeg: number, distance: number): { dN: number; dE: number } {
  const az = azimuthDeg * DEG;
  return { dN: distance * Math.cos(az), dE: distance * Math.sin(az) };
}

export function latDepFromBearing(ns: 'N' | 'S', angleDeg: number, ew: 'E' | 'W', distance: number) {
  return polarToRect(bearingToAzimuth(ns, angleDeg, ew), distance);
}

/** Surveyor's Pol: ΔN, ΔE → azimuth + distance. */
export function rectToPolar(dN: number, dE: number): { azimuth: number; distance: number } {
  const distance = Math.hypot(dN, dE);
  const azimuth = normalizeAzimuth(Math.atan2(dE, dN) / DEG);
  return { azimuth, distance };
}

export function inverse(n1: number, e1: number, n2: number, e2: number) {
  const dN = n2 - n1;
  const dE = e2 - e1;
  const polar = rectToPolar(dN, dE);
  return { dN, dE, ...polar, bearing: azimuthToBearing(polar.azimuth) };
}

export function linearClosure(sumLat: number, sumDep: number): number {
  return Math.hypot(sumLat, sumDep);
}

export function relativePrecision(perimeter: number, closure: number): number {
  if (closure === 0) return Infinity;
  return perimeter / closure;
}

export function compassRuleCorrection(totalError: number, courseLength: number, perimeter: number): number {
  return -(totalError * courseLength) / perimeter;
}

export interface CurveElements {
  R: number;
  deltaDeg: number;
  T: number;
  L: number;
  LC: number;
  M: number;
  E: number;
}

export function horizontalCurve(R: number, deltaDeg: number): CurveElements {
  const half = (deltaDeg / 2) * DEG;
  const T = R * Math.tan(half);
  const L = R * deltaDeg * DEG;
  const LC = 2 * R * Math.sin(half);
  const M = R * (1 - Math.cos(half));
  const E = R * (1 / Math.cos(half) - 1);
  return { R, deltaDeg, T, L, LC, M, E };
}

export function degreeOfCurveArc(R: number): number {
  return 5729.577951308232 / R;
}

export interface VerticalCurveInput {
  g1: number; // decimal, e.g. 0.024
  g2: number;
  L: number;
  elevPvc: number;
}

export function verticalCurveElevation(input: VerticalCurveInput, x: number): number {
  const A = input.g2 - input.g1;
  return input.elevPvc + input.g1 * x + (A * x * x) / (2 * input.L);
}

export function verticalCurveHighLowX(input: VerticalCurveInput): number | null {
  const A = input.g2 - input.g1;
  if (A === 0) return null;
  const x = (-input.g1 * input.L) / A;
  if (x < 0 || x > input.L) return null;
  return x;
}

export function pvcPvtStations(pviStation: number, L: number): { pvc: number; pvt: number } {
  return { pvc: pviStation - L / 2, pvt: pviStation + L / 2 };
}

/** Single proportionate measurement along one line. */
export function singleProportion(origThis: number, origTotal: number, measTotal: number): number {
  return origThis * (measTotal / origTotal);
}

/**
 * Double proportionate measurement.
 * Latitudes restored N-S, departures E-W, then intersect.
 */
export function doubleProportion(opts: {
  origNorth: number;
  origSouth: number;
  measNorth: number;
  measSouth: number;
  origEast: number;
  origWest: number;
  measEast: number;
  measWest: number;
}): { latFromSouth: number; depFromWest: number } {
  const latFromSouth = singleProportion(opts.origSouth, opts.origSouth + opts.origNorth, opts.measSouth + opts.measNorth);
  const depFromWest = singleProportion(opts.origWest, opts.origWest + opts.origEast, opts.measWest + opts.measEast);
  return { latFromSouth, depFromWest };
}

export function elevationFactor(height: number, earthRadius = 20906000): number {
  return earthRadius / (earthRadius + height);
}

export function combinedScaleFactor(gridScale: number, elevFactor: number): number {
  return gridScale * elevFactor;
}

export function gridToGround(gridDistance: number, csf: number): number {
  return gridDistance / csf;
}

export function groundToGrid(groundDistance: number, csf: number): number {
  return groundDistance * csf;
}

export function levelLoopMisclosure(backsights: number[], foresights: number[]): number {
  const sumBs = backsights.reduce((a, b) => a + b, 0);
  const sumFs = foresights.reduce((a, b) => a + b, 0);
  return sumBs - sumFs;
}

export function allowableLevelMisclosure(k: number, miles: number): number {
  return k * Math.sqrt(miles);
}

export function shoelace(points: Array<{ x: number; y: number }>): number {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const j = (i + 1) % points.length;
    sum += points[i].x * points[j].y - points[j].x * points[i].y;
  }
  return Math.abs(sum) / 2;
}

export function acresFromSqFt(sqft: number): number {
  return sqft / 43560;
}

export function heron(a: number, b: number, c: number): number {
  const s = (a + b + c) / 2;
  return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

export function lawOfCosinesSide(a: number, b: number, Cdeg: number): number {
  return Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(Cdeg * DEG));
}

export function lawOfSinesAngle(a: number, Adeg: number, b: number): number {
  return Math.asin((b * Math.sin(Adeg * DEG)) / a) / DEG;
}

export function formatFt(n: number, digits = 2): string {
  return `${round(n, digits).toLocaleString(undefined, { minimumFractionDigits: digits, maximumFractionDigits: digits })} ft`;
}

export function formatDms(dd: number): string {
  const { d, m, s } = ddToDms(dd);
  const sign = d < 0 ? '-' : '';
  return `${sign}${Math.abs(d)}°${String(m).padStart(2, '0')}'${s.toFixed(0).padStart(2, '0')}"`;
}
