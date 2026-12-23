const DEG = Math.PI / 180;

export function dmsToDd(deg: number, min: number, sec: number): number {
  const sign = deg < 0 || Object.is(deg, -0) ? -1 : 1;
  return sign * (Math.abs(deg) + min / 60 + sec / 3600);
}

export function ddToDms(dd: number): { deg: number; min: number; sec: number } {
  const sign = dd < 0 ? -1 : 1;
  const abs = Math.abs(dd);
  let deg = Math.floor(abs);
  const minFloat = (abs - deg) * 60;
  let min = Math.floor(minFloat);
  let sec = (minFloat - min) * 60;
  if (sec >= 59.9995) {
    sec = 0;
    min += 1;
  }
  if (min >= 60) {
    min = 0;
    deg += 1;
  }
  return { deg: sign * deg, min, sec: Number(sec.toFixed(4)) };
}

export function formatDms(dd: number, digits = 0): string {
  const { deg, min, sec } = ddToDms(dd);
  const secText = digits === 0 ? String(Math.round(sec)).padStart(2, '0') : sec.toFixed(digits).padStart(digits + 3, '0');
  return `${deg}°${String(min).padStart(2, '0')}'${secText}"`;
}

export function bearingToAzimuth(ns: 'N' | 'S', angleDeg: number, ew: 'E' | 'W'): number {
  if (ns === 'N' && ew === 'E') return angleDeg;
  if (ns === 'S' && ew === 'E') return 180 - angleDeg;
  if (ns === 'S' && ew === 'W') return 180 + angleDeg;
  return 360 - angleDeg;
}

export function azimuthToBearing(az: number): { ns: 'N' | 'S'; angle: number; ew: 'E' | 'W' } {
  const a = ((az % 360) + 360) % 360;
  if (a <= 90) return { ns: 'N', angle: a, ew: 'E' };
  if (a <= 180) return { ns: 'S', angle: 180 - a, ew: 'E' };
  if (a <= 270) return { ns: 'S', angle: a - 180, ew: 'W' };
  return { ns: 'N', angle: 360 - a, ew: 'W' };
}

export function latDep(azimuthDeg: number, distance: number): { lat: number; dep: number } {
  const az = azimuthDeg * DEG;
  return { lat: distance * Math.cos(az), dep: distance * Math.sin(az) };
}

export function inverse(n1: number, e1: number, n2: number, e2: number): { distance: number; azimuth: number } {
  const dN = n2 - n1;
  const dE = e2 - e1;
  const distance = Math.hypot(dN, dE);
  let azimuth = Math.atan2(dE, dN) / DEG;
  if (azimuth < 0) azimuth += 360;
  return { distance, azimuth };
}

export function linearClosure(sumLat: number, sumDep: number): number {
  return Math.hypot(sumLat, sumDep);
}

export function relativePrecision(perimeter: number, closure: number): number {
  if (closure === 0) return Infinity;
  return perimeter / closure;
}

export function compassCorrection(totalError: number, courseLength: number, perimeter: number): number {
  return -(totalError * courseLength) / perimeter;
}

/** Restore a lost corner on a line: newDistFromNear = origNear * (measTotal / origTotal). */
export function singleProportionDistance(origNear: number, origFar: number, measuredTotal: number): number {
  const origTotal = origNear + origFar;
  return origNear * (measuredTotal / origTotal);
}

export function doubleProportion(args: {
  origNorth: number;
  origSouth: number;
  measNorth: number;
  measSouth: number;
  origEast: number;
  origWest: number;
  measEast: number;
  measWest: number;
}): { northingRatio: number; eastingRatio: number } {
  return {
    northingRatio: (args.origSouth / (args.origNorth + args.origSouth)) * (args.measNorth + args.measSouth),
    eastingRatio: (args.origWest / (args.origEast + args.origWest)) * (args.measEast + args.measWest),
  };
}

export function horizontalCurve(radius: number, deltaDeg: number) {
  const delta = deltaDeg * DEG;
  const half = delta / 2;
  return {
    tangent: radius * Math.tan(half),
    length: radius * delta,
    longChord: 2 * radius * Math.sin(half),
    midOrdinate: radius * (1 - Math.cos(half)),
    external: radius * (1 / Math.cos(half) - 1),
    degreeArc: 5729.577951308232 / radius,
  };
}

export function verticalCurveElevation(args: {
  pvcElev: number;
  g1: number;
  g2: number;
  length: number;
  x: number;
}): number {
  const A = args.g2 - args.g1;
  return args.pvcElev + args.g1 * args.x + (A * args.x * args.x) / (2 * args.length);
}

export function verticalCurveTurningPoint(g1: number, g2: number, length: number): number {
  const A = g2 - g1;
  if (A === 0) return 0;
  return (-g1 * length) / A;
}

export function elevationFactor(height: number, radius = 20_906_000): number {
  return radius / (radius + height);
}

export function combinedScaleFactor(gridScale: number, height: number, radius = 20_906_000): number {
  return gridScale * elevationFactor(height, radius);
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

export function nearlyEqual(a: number, b: number, tol: number): boolean {
  return Math.abs(a - b) <= tol;
}

export function lawOfCosinesSide(a: number, b: number, angleCdeg: number): number {
  return Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(angleCdeg * DEG));
}

export function triangleArea(base: number, height: number): number {
  return 0.5 * base * height;
}
