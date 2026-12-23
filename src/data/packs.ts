import type { Concept, ExamPack, Topic } from '../types';

export const EXAM_PACKS: ExamPack[] = [
  {
    id: 'fs',
    name: 'FS',
    fullName: 'NCEES Fundamentals of Surveying',
    description: 'Closed-book CBT + FS Reference Handbook. Math, COGO, leveling, geodesy/GNSS, PLSS, boundary basics, GIS, statistics.',
    durationMin: 360,
    questionCount: 110,
    openBook: false,
    color: '#3d85c6',
  },
  {
    id: 'ps',
    name: 'PS',
    fullName: 'NCEES Principles and Practice of Surveying',
    description: 'Closed-book CBT + PS Reference Handbook. Boundary law, ALTA/NSPS, FEMA, riparian rights, ethics, condos and subdivisions.',
    durationMin: 420,
    questionCount: 100,
    openBook: false,
    color: '#8e7cc3',
  },
  {
    id: 'or',
    name: 'Oregon PLS',
    fullName: 'Oregon State-Specific PLS Exam',
    description: 'OSBEELS 4-hour open-book exam. Five syllabus items, 20% each: PLSS/DLC, statutes, descriptions, unwritten transfers, datums/OCRS.',
    durationMin: 240,
    questionCount: 0,
    openBook: true,
    color: '#81b29a',
  },
];

export const TOPICS: Topic[] = [
  { id: 'fs-math', examId: 'fs', slug: 'math', name: 'Math, Trig & Statistics', description: 'Algebra, trig, geometry, error theory, and adjustments.', sortOrder: 1 },
  { id: 'fs-cogo', examId: 'fs', slug: 'cogo', name: 'COGO, Traverse & Curves', description: 'Bearings, inverses, closure, compass rule, horizontal and vertical curves.', sortOrder: 2 },
  { id: 'fs-level', examId: 'fs', slug: 'leveling', name: 'Leveling & Field Methods', description: 'Differential leveling, curvature/refraction, instrumentation.', sortOrder: 3 },
  { id: 'fs-geo', examId: 'fs', slug: 'geodesy', name: 'Geodesy, GNSS & Mapping', description: 'Datums, SPCS, GNSS, GIS, photogrammetry.', sortOrder: 4 },
  { id: 'fs-bound', examId: 'fs', slug: 'boundary', name: 'PLSS & Boundary Basics', description: 'PLSS layout, descriptions, controlling calls, water boundaries.', sortOrder: 5 },
  { id: 'ps-law', examId: 'ps', slug: 'law', name: 'Legal Principles & Boundary Law', description: 'Evidence, unwritten rights, easements, sequential conveyances.', sortOrder: 1 },
  { id: 'ps-alta', examId: 'ps', slug: 'alta', name: 'ALTA/NSPS, FEMA & Water', description: 'Land title surveys, flood zones, riparian and littoral boundaries.', sortOrder: 2 },
  { id: 'ps-prac', examId: 'ps', slug: 'practice', name: 'Practice, Standards & Ethics', description: 'Professional practice, condominiums, subdivisions, liability.', sortOrder: 3 },
  { id: 'or1', examId: 'or', slug: 'or-plss', name: 'Item 1: PLSS & DLCs', description: '2009 BLM Manual, lost vs obliterated, proportioning, meanders, Oregon DLCs.', weight: 20, sortOrder: 1 },
  { id: 'or2', examId: 'or', slug: 'or-statutes', name: 'Item 2: Oregon Statutes & Rules', description: 'ORS 92, 93, 209, 368, 672 and OAR 820.', weight: 20, sortOrder: 2 },
  { id: 'or3', examId: 'or', slug: 'or-desc', name: 'Item 3: Property Descriptions', description: 'Metes and bounds, aliquot parts, strip/centerline, hierarchy of calls, Wattles, ORS 93.', weight: 20, sortOrder: 3 },
  { id: 'or4', examId: 'or', slug: 'or-unwritten', name: 'Item 4: Unwritten Transfers & Roads', description: 'Adverse possession, prescription, acquiescence, estoppel, county roads.', weight: 20, sortOrder: 4 },
  { id: 'or5', examId: 'or', slug: 'or-ocrs', name: 'Item 5: Datums, OCRS & GNSS', description: 'ITRF/NAD83, OCRS low-distortion projections, CSF, GNSS/RTK.', weight: 20, sortOrder: 5 },
];

export const CONCEPTS: Concept[] = [
  { id: 'c-latdep', topicId: 'fs-cogo', name: 'Latitude & Departure', summary: 'Polar to rectangular conversion.', formula: 'Lat = D cos(Az); Dep = D sin(Az)' },
  { id: 'c-curve', topicId: 'fs-cogo', name: 'Horizontal Curve', summary: 'T, L, LC, M, E from R and Δ.', formula: 'T = R tan(Δ/2); L = R Δ rad' },
  { id: 'c-csf', topicId: 'or5', name: 'Combined Scale Factor', summary: 'Grid/ground conversion.', formula: 'CSF = grid SF × R/(R+h)' },
  { id: 'c-lost', topicId: 'or1', name: 'Lost vs Obliterated', summary: 'Evidence first; proportion only if lost.' },
  { id: 'c-ors92', topicId: 'or2', name: 'ORS 92', summary: 'Partitions, subdivisions, plats, monumentation.' },
  { id: 'c-ap', topicId: 'or4', name: 'Adverse Possession', summary: 'ORS 105.620 — 10 years plus honest belief.' },
];

export function topicsForExam(examId: ExamIdOrAll): Topic[] {
  if (examId === 'all') return TOPICS;
  return TOPICS.filter((t) => t.examId === examId);
}

export type ExamIdOrAll = 'fs' | 'ps' | 'or' | 'all';
