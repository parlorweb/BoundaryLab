import type { Concept, ExamTrack, Question, Resource, Topic, Walkthrough } from '../types';
import legacyTopics from './legacyTopics.json';
import legacyConcepts from './legacyConcepts.json';
import legacyQuestions from './legacyQuestions.json';
import legacyResources from './legacyResources.json';
import { EXTRA_QUESTIONS } from './extraQuestions';

export const EXAMS: ExamTrack[] = [
  { id: 'all', name: 'All', fullName: 'All exam tracks', description: 'FS, PS, and Oregon PLS together', color: '#e07a5f', icon: '◈', format: 'Mixed practice', handbook: 'Use the handbook that matches the question' },
  { id: 'fs', name: 'FS', fullName: 'NCEES Fundamentals of Surveying', description: 'Closed-book · 6 hours · FS Reference Handbook', color: '#3d85c6', icon: '△', format: 'Closed book + NCEES FS Handbook', handbook: 'NCEES FS Reference Handbook' },
  { id: 'ps', name: 'PS', fullName: 'NCEES Principles and Practice of Surveying', description: 'Closed-book · PS Reference Handbook', color: '#8e7cc3', icon: '▭', format: 'Closed book + NCEES PS Handbook', handbook: 'NCEES PS Reference Handbook' },
  { id: 'or', name: 'Oregon', fullName: 'Oregon State-Specific PLS (OSBEELS)', description: 'Open-book · 4 hours · 5 syllabus items, 20% each', color: '#81b29a', icon: '▣', format: 'Open book with fastened binders', handbook: 'ORS / OAR / BLM Manual / OCRS Handbook' },
];

const extraTopics: Topic[] = [
  { id: 't9', slug: 'curves-route', name: 'Curves & Route', description: 'Horizontal and vertical curves, stationing, and route geometry.', sortOrder: 6.5, examIds: ['fs', 'ps'] },
  { id: 't10', slug: 'leveling', name: 'Leveling', description: 'Differential leveling, loop checks, and vertical control.', sortOrder: 6.6, examIds: ['fs'] },
  { id: 't11', slug: 'gis-photo', name: 'GIS & Photogrammetry', description: 'Mapping, GIS overlay, and photogrammetric scale.', sortOrder: 7.5, examIds: ['fs'] },
  { id: 't12', slug: 'ps-legal-alta', name: 'Legal Principles & ALTA', description: 'ALTA/NSPS, title, condominium, and professional standards.', sortOrder: 8.2, examIds: ['ps'] },
  { id: 't13', slug: 'ps-flood-water', name: 'FEMA, Flood & Water Boundaries', description: 'Floodplain, riparian/littoral, accretion and avulsion.', sortOrder: 8.4, examIds: ['ps'] },
];

export const TOPICS: Topic[] = [...(legacyTopics as Topic[]), ...extraTopics].sort((a, b) => a.sortOrder - b.sortOrder);

export const CONCEPTS: Concept[] = legacyConcepts as Concept[];

const TOPIC_TRAPS: Record<string, string> = {
  t1: 'Mixing DMS with decimal degrees, or using the hypotenuse as a leg.',
  t2: 'Swapping sine and cosine, or dropping the quadrant sign on latitude/departure.',
  t3: 'Adding standard deviations instead of combining them in quadrature.',
  t4: 'Letting a later deed or a distance override a found original monument.',
  t5: 'Treating a meander line as the water boundary, or proportioning an obliterated corner.',
  t6: 'Trusting a float GNSS solution or a high PDOP as if it were a fixed survey.',
  t7: 'Mixing NAD 27, NAD 83, and a GNSS ellipsoid height without naming the datum.',
  t8: 'Treating a retracement as a new survey that can ignore original monuments.',
  t9: 'Using Δ instead of Δ/2, or entering a percent grade as a whole number.',
  t10: 'Adding the foresight instead of subtracting it from the HI.',
  t11: 'Confusing photo scale with a GIS overlay operation.',
  t12: 'Treating ALTA Table A items as automatic on every survey.',
  t13: 'Calling a sudden avulsion accretion, or swapping riparian and littoral.',
  or1: 'Proportioning a corner that still has evidence, or using single proportion on an interior section corner.',
  or2: 'Citing the wrong ORS clock — 45-day filing vs 90-day monument replacement.',
  or3: 'Letting acreage or a computed distance beat a monument or a plat call.',
  or4: 'Using generic OCEAN and skipping Oregon’s honest-belief element in ORS 105.620.',
  or5: 'Multiplying by CSF when converting grid to ground, or omitting datum/epoch/zone.',
};

function defaultWalkthrough(q: Question): Walkthrough {
  const topic = TOPICS.find((t) => t.id === q.topicId);
  const realCitation = q.citation && q.citation !== q.source ? q.citation : null;
  return {
    problemType: topic?.name || 'Surveying problem',
    governing: realCitation || q.hint || 'Apply the governing formula or statute.',
    steps: [q.explanation].filter(Boolean),
    trap: q.trap || TOPIC_TRAPS[q.topicId] || 'Check units, signs, and whether a monument or statute controls.',
    sanityCheck: q.hint || 'Re-read the ask. Check units, signs, and whether a monument or statute controls.',
  };
}

function inferLookup(q: Question): string | undefined {
  if (q.lookupAuthority) return q.lookupAuthority;
  const c = (q.citation || '').toLowerCase();
  if (c.includes('105.620')) return 'ors-105-620';
  if (c.includes('93.310')) return 'ors-93-310';
  if (c.includes('93.312')) return 'ors-93-312';
  if (c.includes('209.250')) return 'ors-209-250';
  if (c.includes('92.050')) return 'ors-92-050';
  if (c.includes('92.010')) return 'ors-92-010';
  if (c.includes('672')) return 'ors-672-025';
  if (c.includes('368')) return 'ors-368-201';
  if (c.includes('blm') || c.includes('manual')) return 'blm-ch7';
  if (c.includes('ocrs')) return 'ocrs';
  if (c.includes('oar 820')) return 'oar-820';
  return undefined;
}

function normalizeLegacy(raw: Question): Question {
  const examIds = raw.examIds?.length ? raw.examIds : raw.topicId.startsWith('or') ? (['or'] as const) : (['fs', 'ps'] as const);
  const prompt = raw.prompt.startsWith('Same curve as above')
    ? 'Vertical curve: g₁=+2.4%, g₂=−1.6%, L=400 ft, PVI at Sta. 60+00, Elev. PVI=512.00 ft. Elevation at Sta. 61+00 is most nearly:'
    : raw.prompt;
  const q: Question = {
    ...raw,
    prompt,
    examIds: [...examIds],
    citation: raw.citation ?? null,
    conceptIds: raw.conceptIds || [],
    hint: raw.hint || '',
    explanation: raw.explanation || '',
  };
  q.walkthrough = q.walkthrough || defaultWalkthrough(q);
  q.trap = q.trap || q.walkthrough.trap;
  q.lookupAuthority = inferLookup(q);
  return q;
}

const merged = [...(legacyQuestions as Question[]).map(normalizeLegacy), ...EXTRA_QUESTIONS.map(normalizeLegacy)];
const seen = new Set<string>();
export const QUESTIONS: Question[] = merged.filter((q) => {
  if (seen.has(q.id)) return false;
  seen.add(q.id);
  return true;
});

export const RESOURCES: Resource[] = legacyResources as Resource[];

export const TIPS = [
  { category: 'Strategy', text: 'Read the ask first. Many misses come from answering a nearby question.', examIds: ['fs', 'ps', 'or'] },
  { category: 'Math', text: 'Check chains vs feet, and DMS vs decimal degrees, before you compute.', examIds: ['fs', 'ps'] },
  { category: 'PLSS', text: 'Obliterated corners are restored from evidence. Lost corners are proportioned.', examIds: ['fs', 'ps', 'or'] },
  { category: 'Oregon', text: 'On the Oregon exam, lookup speed beats memory. Know which binder tab holds ORS 92, 209, and 105.620.', examIds: ['or'] },
  { category: 'Law', text: 'Oregon adverse possession needs honest belief under ORS 105.620, not just OCEAN.', examIds: ['or', 'ps'] },
  { category: 'GNSS', text: 'Ground = Grid / CSF. Write the datum, epoch, and zone on every coordinate description.', examIds: ['or', 'fs', 'ps'] },
];
