import type { CalcDrill } from '../types';
import {
  bearingToAzimuth,
  combinedScaleFactor,
  dmsToDd,
  gridToGround,
  horizontalCurve,
  inverse,
  latDep,
  linearClosure,
  singleProportionDistance,
  verticalCurveElevation,
  verticalCurveTurningPoint,
} from '../lib/math';

const curve = horizontalCurve(800, 28);
const inv = inverse(5000, 10000, 5340, 9780);
const courseAzimuth = bearingToAzimuth('S', 40, 'W');
const ld = latDep(courseAzimuth, 250);
const csf = combinedScaleFactor(0.99992, 20_906_000 * (1 / 0.99986 - 1));

export const CALC_DRILLS: CalcDrill[] = [
  { id: 'cd-dms', problem: { kind: 'dms', deg: 47, min: 15, sec: 30 }, title: 'DMS → DD', prompt: 'Convert 47°15\'30" to decimal degrees.', answer: dmsToDd(47, 15, 30), unit: '°', tolerance: 0.00001, explanation: '47 + 15/60 + 30/3600 = 47.258333°.', examIds: ['fs', 'ps', 'or'] },
  { id: 'cd-lat', problem: { kind: 'latdep', azimuth: courseAzimuth, distance: 250 }, title: 'Bearing → Lat/Dep', prompt: 'S 40°00\' W, 250.00 ft. What is the latitude?', answer: ld.lat, unit: 'ft', tolerance: 0.02, explanation: 'SW latitude is negative: −250 cos 40°.', examIds: ['fs', 'ps'] },
  { id: 'cd-inv', problem: { kind: 'inverse', from: { n: 5000, e: 10000 }, to: { n: 5340, e: 9780 } }, title: 'Coordinate inverse', prompt: 'From N 5000 E 10000 to N 5340 E 9780. Distance?', answer: inv.distance, unit: 'ft', tolerance: 0.02, explanation: '√(340² + 220²) = 404.97 ft.', examIds: ['fs', 'ps'] },
  { id: 'cd-sp', problem: { kind: 'proportion', recordNear: 20, recordTotal: 40, measuredTotal: 40.12 }, title: 'Single proportion', prompt: 'Record 20.00 ch of 40.00 ch; measured total 40.12 ch. New distance from the near corner?', answer: singleProportionDistance(20, 20, 40.12), unit: 'ch', tolerance: 0.001, explanation: '20 × 40.12 / 40 = 20.06 ch.', examIds: ['or', 'fs', 'ps'] },
  { id: 'cd-dp', problem: { kind: 'proportion', recordNear: 20, recordTotal: 40, measuredTotal: 40.20 }, title: 'Double proportion N-S', prompt: 'Record south 20.00 ch, north 20.00 ch; measured N-S total 40.20 ch. Distance from south control?', answer: singleProportionDistance(20, 20, 40.20), unit: 'ch', tolerance: 0.001, explanation: 'Each axis of double proportion is a single proportion: 20 × 40.20 / 40 = 20.10 ch.', examIds: ['or'] },
  { id: 'cd-t', problem: { kind: 'curve', radius: 800, delta: 28 }, title: 'Horizontal curve T', prompt: 'R = 800 ft, Δ = 28°. Tangent T?', answer: curve.tangent, unit: 'ft', tolerance: 0.02, explanation: 'T = 800 tan(14°).', examIds: ['fs', 'ps'] },
  { id: 'cd-l', problem: { kind: 'curve', radius: 800, delta: 28 }, title: 'Horizontal curve L', prompt: 'R = 800 ft, Δ = 28°. Arc length L?', answer: curve.length, unit: 'ft', tolerance: 0.02, explanation: 'L = R Δ in radians.', examIds: ['fs', 'ps'] },
  { id: 'cd-lc', problem: { kind: 'curve', radius: 800, delta: 28 }, title: 'Horizontal curve LC', prompt: 'R = 800 ft, Δ = 28°. Long chord LC?', answer: curve.longChord, unit: 'ft', tolerance: 0.02, explanation: 'LC = 2 R sin(Δ/2).', examIds: ['fs', 'ps'] },
  { id: 'cd-vc', problem: { kind: 'vcurve', solve: 'elevation', pvcElev: 210, g1: 0.02, g2: -0.03, length: 400, x: 150 }, title: 'Vertical curve elevation', prompt: 'PVC elev 210.00, g1 +2%, g2 −3%, L 400 ft, x = 150 ft. Elevation?', answer: verticalCurveElevation({ pvcElev: 210, g1: 0.02, g2: -0.03, length: 400, x: 150 }), unit: 'ft', tolerance: 0.02, explanation: 'E = 210 + 0.02(150) + (−0.05)(150²)/(800).', examIds: ['fs'] },
  { id: 'cd-hp', problem: { kind: 'vcurve', solve: 'turning-point', g1: 0.02, g2: -0.03, length: 400 }, title: 'Vertical curve high point', prompt: 'g1 +2%, g2 −3%, L 400 ft. Distance from PVC to high point?', answer: verticalCurveTurningPoint(0.02, -0.03, 400), unit: 'ft', tolerance: 0.05, explanation: 'x = −g1 L / A = 160 ft.', examIds: ['fs'] },
  { id: 'cd-csf', problem: { kind: 'csf', solve: 'factor', gridScale: 0.99992, elevationFactor: 0.99986 }, title: 'Combined scale factor', prompt: 'Grid SF 0.99992, elevation factor 0.99986. CSF?', answer: 0.99992 * 0.99986, unit: '', tolerance: 0.000001, explanation: 'CSF = grid SF × elevation factor.', examIds: ['or', 'fs'] },
  { id: 'cd-gg', problem: { kind: 'csf', solve: 'ground', gridDistance: 1000, csf: 0.99978 }, title: 'Grid to ground', prompt: 'Grid distance 1000.000 ft, CSF 0.999780. Ground distance?', answer: gridToGround(1000, 0.99978), unit: 'ft', tolerance: 0.002, explanation: 'Ground = grid / CSF.', examIds: ['or', 'fs'] },
  { id: 'cd-lec', problem: { kind: 'closure', sumLat: 0.36, sumDep: -0.48 }, title: 'Traverse closure', prompt: 'ΣLat +0.36 ft, ΣDep −0.48 ft. Linear closure?', answer: linearClosure(0.36, -0.48), unit: 'ft', tolerance: 0.001, explanation: '√(0.36²+0.48²) = 0.60 ft.', examIds: ['fs', 'ps'] },
  { id: 'cd-lvl', problem: { kind: 'level', solve: 'misclosure', sumBacksights: 42.186, sumForesights: 42.214 }, title: 'Level loop', prompt: 'ΣBS 42.186, ΣFS 42.214. Misclosure?', answer: 42.186 - 42.214, unit: 'ft', tolerance: 0.0005, explanation: 'ΣBS − ΣFS = −0.028 ft.', examIds: ['fs'] },
];

void csf;
