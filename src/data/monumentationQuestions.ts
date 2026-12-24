import { makeQ } from './helpers';
import type { AuthorityId, BrassCap, Difficulty, Question } from '../types';

/**
 * Original questions on 2009 BLM Manual Chapter IV (Monumentation). They sit in Oregon Item 1 and are shared
 * with PS, which also tests the PLSS. `slot` is the bank position of the answer; sessions still shuffle.
 */
function mon(opts: {
  id: string;
  prompt: string;
  correct: string;
  distractors: [string, string, string];
  slot: 0 | 1 | 2 | 3;
  sections: string;
  explanation: string;
  hint: string;
  trap: string;
  problemType: string;
  steps: string[];
  difficulty: Difficulty;
  lookup: AuthorityId;
  cap?: BrassCap;
}): Question {
  const { sections, lookup, ...rest } = opts;
  const citation = `2009 BLM Manual ${sections}`;
  return makeQ({ ...rest, examIds: ['or', 'ps'], topicId: 'or1', authority: citation, citation, lookupAuthorityId: lookup });
}

export const MONUMENTATION_QUESTIONS: Question[] = [
  // ---- Legal significance and field notes
  mon({
    id: 'MON-LEG-01', slot: 1, difficulty: 3, sections: '§4-2', lookup: 'blm-monument',
    prompt: 'A GNSS retracement puts an original, undisturbed quarter-section monument 11.4 ft off the straight line between its section corners. The survey was accepted in 1884 and nobody caught the error. Where is the quarter corner?',
    correct: 'At the monument, because a corner marked in the original survey stays fixed',
    distractors: [
      'At the record midpoint, because the accepted plat outranks the fieldwork',
      'On the straight line opposite the monument, with the offset noted as a blunder',
      'Unsettled until the BLM corrects the error found after acceptance',
    ],
    explanation: 'Corners marked in an original survey remain fixed in position, even when technical errors went undetected before the survey was accepted. Courts give evidence of the original corner position far more weight than the record bearings and lengths (§4-2).',
    hint: 'Weigh what was marked on the ground in 1884 against what the plat says about bearings and lengths.',
    trap: 'Letting better modern measurements “correct” an original corner. Precision shows where the monument is, not where it should have been.',
    problemType: 'Legal significance of an original monument',
    steps: ['Confirm the monument is original and undisturbed.', 'Recall that acceptance does not reopen the corner for technical errors.', 'Hold the monument and report the measured offset.'],
  }),
  mon({
    id: 'MON-LEG-02', slot: 2, difficulty: 3, sections: '§4-2 (18 U.S.C. 1858)', lookup: 'blm-monument',
    prompt: 'A logging contractor knows a scribed pine is a witness tree for a Government section corner and fells it anyway. The brass-capped post is not touched. Under 18 U.S.C. 1858, the contractor:',
    correct: 'Can be fined, imprisoned for up to six months, or both',
    distractors: [
      'Has no exposure, because the corner monument itself is intact',
      'Owes only the civil cost of marking a replacement tree',
      'Must serve at least one year, because the tree was Government property',
    ],
    explanation: 'The statute quoted in §4-2 covers more than corner posts. Willfully cutting down a witness tree, or a tree blazed to mark a Government line, carries a fine, imprisonment of not more than six months, or both.',
    hint: 'Check what the statute protects besides the post, then whether its prison term is a floor or a ceiling.',
    trap: 'Assuming the law protects only the monument. Witness trees and blazed line trees are named in the same sentence.',
    problemType: 'Federal penalty for disturbing survey evidence',
    steps: ['The act was willful.', 'A witness tree is expressly covered.', 'The penalty is a fine, up to six months, or both.'],
  }),
  mon({
    id: 'MON-LEG-03', slot: 0, difficulty: 4, sections: '§4-3, §4-89', lookup: 'blm-monument',
    prompt: 'You recover a weathered but identifiable 1891 marked stone at a section corner and are authorized to replace it with a regulation post. Which procedure protects the evidence?',
    correct: 'Set the post, bury the stone alongside it as a memorial, and record the old stone and every change',
    distractors: [
      'Set the post, send the stone to the BLM office for safekeeping, and record only the new cap marks',
      'Set the post, break up the stone so the two cannot be confused, and describe the stone in the notes',
      'Leave the stone alone, set the post 2 ft north of it, and mark the new cap RM',
    ],
    explanation: 'Reconstruction must not destroy the evidence that identified the original position, and the record must describe the old monument as found plus all alterations and additions (§4-3). When a post replaces a marked stone, the stone is kept as a memorial buried alongside, below the surface if possible (§4-89).',
    hint: 'The old monument is still evidence after the new one is set. Decide where it does the most good.',
    trap: 'Treating the old stone as scrap once a better monument exists. Hauling it away removes physical evidence from the corner.',
    problemType: 'Reconstructing an existing monument',
    steps: ['Describe the old stone exactly as identified.', 'Set the new post at the same position with a memorial beneath it.', 'Bury the old stone alongside and note every alteration and addition.'],
  }),
  mon({
    id: 'MON-NOTE-01', slot: 3, difficulty: 3, sections: '§4-6', lookup: 'blm-monument',
    prompt: 'A draft field note reads: “For the corner of secs. 8, 9, 16 and 17, set a stainless steel post, 28 ins. long, 2½ ins. diam., with brass cap marked as shown. From which a fir, 14 ins. diam., bears N 41° E, 37 lks. dist., marked T6N R4E S9 BT,” with the other three trees described the same way. What required element is missing?',
    correct: 'The depth the post was set in the ground',
    distractors: ['The significance of the monument’s position', 'The type and dimensions of the monument', 'The position and markings of the accessories'],
    explanation: 'A monument description covers five things: (1) the significance of its position, (2) its type and dimensions, (3) the depth set and any additional support, (4) the markings on it, and (5) its accessories, with their character, size, position and markings (§4-6). This note has all but the depth.',
    hint: 'Tick off the five elements of a monument description as you reread the note.',
    trap: 'Reading “28 ins. long” as the setting depth. That is a dimension of the post, not how far it went into the ground.',
    problemType: 'Elements of a monument description',
    steps: ['Significance: the corner of four named sections.', 'Type and dimensions: steel post, 28 by 2½ inches.', 'Markings and accessories: cap and four bearing trees.', 'Depth set and support: not stated.'],
  }),

  // ---- Materials and setting
  mon({
    id: 'MON-MAT-01', slot: 1, difficulty: 3, sections: '§4-8, §4-12', lookup: 'blm-monument',
    prompt: 'A regulation post is cut to 30 inches, and its split base is then flanged to the standard finished length. The digging is easy. How deep is the finished post set?',
    correct: '21 inches',
    distractors: ['14 inches', '22½ inches', '28 inches'],
    explanation: 'A properly flanged post finishes at 28 inches (§4-8). Posts are set three-fourths of their length unless the hole cannot be completed (§4-12): ¾ × 28 = 21 inches in the ground, leaving 7 inches showing.',
    hint: 'Flanging shortens the pipe. Find the finished length before you apply the depth fraction.',
    trap: 'Taking three-fourths of the 30-inch cut length, which gives 22½ inches.',
    problemType: 'Regulation post dimensions and setting depth',
    steps: ['Cut length is 30 inches; flanged length is 28 inches.', 'Setting depth is three-fourths of the length.', '¾ × 28 = 21 inches.'],
  }),
  mon({
    id: 'MON-MAT-02', slot: 3, difficulty: 4, sections: '§4-8', lookup: 'blm-monument',
    prompt: 'A supplier quotes four posts, each 2½ inches in outside diameter with a 3¼-inch cap and a magnet fixed under the cap. Which one is NOT a regulation post described in the 2009 Manual?',
    correct: '6063-T52 aluminum alloy post, silicon bronze cap',
    distractors: ['Type 316 stainless steel post, silicon bronze cap', '6063-T52 aluminum alloy post, aluminum cap', 'Zinc-coated alloyed iron post, silicon bronze cap'],
    explanation: 'The three types are Type 304 or 316 stainless steel with a silicon bronze “brass” cap, 6063-T52 aluminum alloy with an aluminum cap, and zinc-coated alloyed iron with a silicon bronze cap (§4-8). The aluminum post takes an aluminum cap.',
    hint: 'All four post materials are real. Match each one to its cap.',
    trap: 'Assuming every regulation post has a “brass” cap. One of the three types does not.',
    problemType: 'Regulation post materials',
    steps: ['Stainless steel pairs with silicon bronze.', 'Zinc-coated iron pairs with silicon bronze.', 'Aluminum alloy pairs with aluminum, so the mixed pair is the odd one out.'],
  }),
  mon({
    id: 'MON-MAT-03', slot: 2, difficulty: 3, sections: '§4-9, §4-13', lookup: 'blm-monument',
    prompt: 'A section corner falls on bare bedrock on a steep slope where a stone mound would not stay in place. How should the corner point be monumented?',
    correct: 'Drill the rock, recess the top, and cement in a brass tablet marked like a post cap',
    distractors: [
      'Stand a regulation post on the rock and brace it with whatever loose stone is nearby',
      'Cut an “X” in the rock and leave it as the only mark, with no monument noted',
      'Leave the point unmarked and set a post on the nearest soil as the section corner',
    ],
    explanation: 'On outcrops where a stable mound is impracticable, the tablet is used: a 3¼-inch disk with a stem 3½ inches long and 5⁄8 inch in diameter (§4-9), cemented into a drill hole with a recess for the top and marked like a post cap. Where a broad, stable mound can be built, an “X” is cut at the exact point and the post is erected over it inside the mound (§4-13).',
    hint: 'Two methods exist for surface rock. The slope rules out the one that depends on a mound.',
    trap: 'Using the “X” and mound method everywhere there is rock. It needs ground where the mound will be thoroughly stable.',
    problemType: 'Corner point on surface rock',
    steps: ['No excavation is possible, so a post cannot be set normally.', 'The slope rules out a stable stone mound.', 'Use the tablet: drill for the stem, recess the top, cement and seal it.'],
  }),
  mon({
    id: 'MON-MAT-04', slot: 0, difficulty: 4, sections: '§4-10', lookup: 'blm-monument',
    prompt: 'The officer in charge has authorized native stone in place of posts. At a corner in the middle of a talus slope, the crew picks a durable stone measuring 14 × 12 × 6½ inches. Can it be the corner monument?',
    correct: 'No. It is large enough, but stone is not used among loose surface stone or slide rock',
    distractors: [
      'No. Its volume falls short of the 1,000 cubic inch minimum',
      'Yes. It exceeds the minimum volume and the substitution was authorized',
      'Yes, as long as it is marked with an “X” and set three-fourths of its length',
    ],
    explanation: 'The stone holds 14 × 12 × 6½ = 1,092 cubic inches, above the 1,000 minimum. But stone is not used as a corner monument where the position falls among large quantities of loose surface stone or slide rock, where a marked stone is easily lost among its neighbors (§4-10).',
    hint: 'Run the volume, then look again at what surrounds the corner point.',
    trap: 'Stopping once the volume and the authorization check out. The setting can still rule out stone.',
    problemType: 'Native stone substitution',
    steps: ['Authorization: given.', 'Volume: 1,092 cubic inches, which passes.', 'Setting: talus, which fails. Use another monument.'],
  }),
  mon({
    id: 'MON-SET-01', slot: 3, difficulty: 3, sections: '§4-15', lookup: 'blm-monument',
    prompt: 'A section corner falls in the middle of a field that is plowed every spring. Which construction fits the Manual’s guidance?',
    correct: 'Bury a monument at the corner point over an encased magnet and set a stout guard post as a witness',
    distractors: [
      'Set a post at the corner point with 7 inches showing and build a wide stone mound around it',
      'Set the post on the nearest fence line, mark it as the section corner, and note the offset',
      'Leave the point unmarked and rely on record distances from the adjoining quarter corners',
    ],
    explanation: 'In cultivated ground the monument should interfere with farming as little as possible without compromising the survey. Generally a post, a tablet in concrete, a marked stone or similar article is buried at the corner point over a magnet encased in plastic, and witnessed by a substantial guard post, with nearby bearing trees or objects as accessories (§4-15).',
    hint: 'The farmer and the next surveyor both have to live with it. Look for a plan that keeps the true point marked and the plow moving.',
    trap: 'Moving the corner to a convenient fence. The position does not change; only the construction does.',
    problemType: 'Corner in a cultivated field',
    steps: ['Keep the mark at the true corner point.', 'Put it below the plow, over an encased magnet.', 'Witness it with a guard post and accessories within a reasonable distance.'],
  }),
  mon({
    id: 'MON-SET-02', slot: 1, difficulty: 4, sections: '§4-17', lookup: 'blm-monument',
    prompt: 'The true point for a corner falls in the travel lane of a paved county road. The road authority has approved the work, and there are no bearing trees. Which plan follows the Manual?',
    correct: 'Place a drivable monument or tablet at the true point and set two reference monuments in safe ground',
    distractors: [
      'Place a large nail at the true point and rely on the pavement to protect it, with no other ties',
      'Set one witness corner at the right-of-way line and leave the point in the pavement unmarked',
      'Set a regulation post at the true point with one-fourth of its length above the pavement',
    ],
    explanation: 'On a hard surface the true point can be marked with a post, drivable monument, tablet, copper bolt, large nail or “X”. Two reference monuments ordinarily suffice, usually equidistant and in opposite directions, or placed so their lines to the corner are about perpendicular. Four may be used (§4-17).',
    hint: 'This point can be occupied, so ask which special-purpose monument belongs here and how many are ordinarily used.',
    trap: 'Choosing a witness corner. That is for a point that is impracticable to occupy or mark; a point in pavement can be both.',
    problemType: 'Corner in a hard-surfaced road',
    steps: ['Get approval before disturbing the surface.', 'Mark the true point itself.', 'Reference it with two monuments clear of grading, cuts and fills.'],
  }),
  mon({
    id: 'MON-SET-03', slot: 2, difficulty: 3, sections: '§4-12', lookup: 'blm-monument',
    prompt: 'A post can be set to full depth at the edge of a salt-water marsh, but the soil there will corrode it. What added protection does the Manual describe?',
    correct: 'Encase the post in concrete',
    distractors: ['Set the post to its full length', 'Fill a stone mound around it with clay', 'Coat the cap and wrap the post in plastic'],
    explanation: 'Encasement in concrete may be necessary to prevent corrosion in alkaline soils, salts, salt-water marshes and organic-acid swamp water. If the ground cannot support a post, a stainless steel or aluminum sectional rod driven to refusal and capped may be used instead (§4-12).',
    hint: 'Support is not the problem here. Pick the remedy aimed at chemistry.',
    trap: 'Reaching for the clay-filled stone mound. That steadies a post in loose, wind-blown soil and does nothing about corrosion.',
    problemType: 'Corrosive or unstable ground',
    steps: ['Name the hazard: corrosion, not lack of support.', 'Match it to the remedy: concrete encasement.', 'Keep the driven sectional rod for ground that will not hold a post.'],
  }),

  // ---- Special-purpose monuments
  mon({
    id: 'MON-SP-01', slot: 0, difficulty: 4, sections: '§4-16', lookup: 'blm-monument',
    prompt: 'A quarter corner falls on a sheer cliff face where it cannot be occupied or marked. The surveyor sets a cap marked WC on a stable bench nearby. Which statement is correct?',
    correct: 'One witness corner is enough, preferably within 10 chains, and its tie to the true point goes on the plat',
    distractors: [
      'Two witness corners are needed, in opposite directions, and their ties go on the plat',
      'One is enough, but its tie stays in the field notes because it is only an accessory',
      'One is enough, and it becomes the quarter corner because the true point cannot be used',
    ],
    explanation: 'Only one witness corner is established, in a secure location preferably within 10 chains. The course and distance from the true point to it are shown on the plat (§4-16). Placing it on a line leading to the corner is acceptable, but a permanent, occupiable site matters more.',
    hint: 'Sort out which rules belong to a witness corner and which belong to a reference monument.',
    trap: 'Borrowing the reference-monument rules: two of them, opposite each other, and left off the plat.',
    problemType: 'Witness corner',
    steps: ['The point cannot be marked, so a witness corner applies.', 'Set one, as close as practicable.', 'Show the direct tie from the true point on the plat.'],
  }),
  mon({
    id: 'MON-SP-02', slot: 2, difficulty: 4, sections: '§4-16, §4-17, §4-19, §4-20', lookup: 'blm-monument',
    prompt: 'A drafter is plotting special-purpose monuments from the field notes. Which one is described in the notes but not shown on the plat?',
    correct: 'A reference monument set 40 ft from a corner in a road',
    distractors: ['A witness corner tied to a corner on a cliff', 'An angle point on an irregular reservation boundary', 'A location monument for an isolated special survey'],
    explanation: 'Reference monuments are described with the other accessories in the field notes and are not shown on the plat (§4-17). The tie to a witness corner is shown (§4-16), angle points are shown (§4-19), and location monuments should be shown (§4-20).',
    hint: 'One of these is an accessory, in the same family as a bearing tree.',
    trap: 'Treating every capped monument as plat material. What it does for the corner decides, not what it is made of.',
    problemType: 'Which monuments appear on the plat',
    steps: ['Ask whether each monument is an accessory or a point in the survey.', 'Accessories stay in the field notes.', 'A reference monument is an accessory.'],
  }),
  mon({
    id: 'MON-SP-03', slot: 0, difficulty: 3, sections: '§4-18, §4-72', lookup: 'blm-monument',
    prompt: 'While running a section line, a crew sets a capped post on line where it crosses the crest of a ridge, 23 chains from the nearest corner. The line does not bend there, and every regular corner can be occupied. How is the cap marked?',
    correct: 'WP',
    distractors: ['WC', 'AP', 'RM'],
    explanation: 'A witness point is a monumented station on a line of the survey that perpetuates an important location with no special relation to a regular corner, such as the summit of a ridge (§4-18). Its cap carries “WP” at the top and the year at the bottom (§4-72). It may be shown on the plat.',
    hint: 'Ask what this post is tied to: a corner, a bend, or only the line.',
    trap: 'Mixing up WP and WC. A witness corner stands in for a specific corner that cannot be occupied.',
    problemType: 'Witness point versus other special-purpose monuments',
    steps: ['No inaccessible corner nearby, so not WC.', 'No deflection, so not AP.', 'On the line itself rather than beside a corner, so not RM.', 'A station that perpetuates the line is WP.'],
  }),
  mon({
    id: 'MON-SP-04', slot: 3, difficulty: 4, sections: '§4-20, §4-21, §4-22, §4-74', lookup: 'blm-monument',
    prompt: 'A small non-mineral special survey lies deep in the mountains with no existing survey corner to tie to. The crew builds a monument on a prominent knob, visible from every direction, as its reference. Which cap marking fits?',
    correct: 'USLM with the special survey number',
    distractors: ['USMM with the special survey number', 'CP with the coordinates of the knob', 'RM with an arrow toward the survey'],
    explanation: 'A location monument (USLM) gives an isolated special survey a connection when no existing corner will serve (§4-20), and a cross (+) marks the exact reference point (§4-74). A mineral monument (USMM) does the same job for mineral surveys (§4-21). A control point is for a point that does not meet the description of another special-purpose monument (§4-22).',
    hint: 'Two of these monuments do nearly the same job. The type of survey separates them.',
    trap: 'Picking USMM for any monument on a remote peak. Mineral monuments serve mineral surveys.',
    problemType: 'Location, mineral and control monuments',
    steps: ['The need: a tie for an isolated special survey.', 'The survey is not mineral, so USMM is out.', 'A conspicuous reference for a special survey is a location monument, USLM.'],
  }),

  // ---- Reading the cap
  mon({
    id: 'MON-CAP-01', slot: 1, difficulty: 3, sections: '§4-33', lookup: 'blm-marking',
    prompt: 'You brush the dirt off this cap. Which corner have you found?',
    cap: { nw: ['T 22 N', 'S 32'], ne: ['R 14 E', 'S 33'], sw: ['S 5'], se: ['S 4'], south: ['T 21 N'], year: '2011', lines: 'cross' },
    correct: 'A corner of four sections on the line between T 22 N and T 21 N',
    distractors: [
      'A corner of four townships at the southwest corner of T 22 N, R 14 E',
      'A corner of four sections on the line between R 14 E and R 15 E',
      'A standard corner that controls only Sections 32 and 33',
    ],
    explanation: 'On a township line the cap carries the northern township and the shared range on the north half, here T 22 N and R 14 E, and the southern township on the south, here T 21 N (§4-33). Sections 32 and 33 lie on the south edge of one township; 5 and 4 lie on the north edge of the next.',
    hint: 'Find what changes across the cap from top to bottom, and what appears only once.',
    trap: 'Calling it a four-township corner because two townships appear. That cap would also show two ranges and Sections 36, 31, 1 and 6.',
    problemType: 'Reading a cap: township line',
    steps: ['Two townships, one range: the line runs east and west between townships.', 'Four sections, one in each quadrant: common to four sections.', 'No SC or CC, so it is neither a standard nor a closing corner.'],
  }),
  mon({
    id: 'MON-CAP-02', slot: 0, difficulty: 4, sections: '§4-31, §4-33', lookup: 'blm-marking',
    prompt: 'A crew member says this cap must be on a standard parallel because two ranges are stamped on it. What do the marks show?',
    cap: { north: ['T 15 N'], nw: ['R 18 E', 'S 24'], ne: ['R 19 E', 'S 19'], sw: ['S 25'], se: ['S 30'], year: '2010', lines: 'cross' },
    correct: 'A regular corner of four sections on the range line between R 18 E and R 19 E',
    distractors: [
      'A standard corner on a parallel, where the ranges are offset from each other',
      'A closing corner, where the line between Sections 24 and 25 meets the parallel',
      'A regular corner of four sections on the line between T 15 N and T 14 N',
    ],
    explanation: 'One township (T 15 N) with a different range on each side puts the cap on a range line (§4-33). Sections 24 and 25 run down the east edge of R 18 E; 19 and 30 run down the west edge of R 19 E. A corner on a standard parallel would be marked SC, with its own township, range and sections on the north half (§4-31).',
    hint: 'Look for the letters a standard corner must carry, then place Sections 24, 25, 19 and 30 in their townships.',
    trap: 'Reading two ranges as proof of a correction line. Every regular corner on a range line shows two ranges.',
    problemType: 'Reading a cap: range line',
    steps: ['One township, two ranges: the line runs north and south.', 'Sections 24 and 25 match 19 and 30 across a range line.', 'No SC and no CC: a regular corner common to four sections.'],
  }),
  mon({
    id: 'MON-CAP-03', slot: 2, difficulty: 4, sections: '§4-36, §4-102', lookup: 'blm-marking',
    prompt: 'What does this cap mark?',
    cap: { north: ['SC', 'T 13 N R 8 E', '1/4 S 34'], year: '2012', lines: 'eastWest' },
    correct: 'The standard quarter corner on the south line of Section 34, for that section only',
    distractors: [
      'The quarter corner common to Section 34 and the section directly south of it',
      'The south center sixteenth corner of Section 34, on its north–south centerline',
      'The standard quarter corner on the north line of Section 34, for that section only',
    ],
    explanation: 'A standard quarter-section corner is marked “SC”, the township and range, “¼” and the section, all on the north half (§4-36). It controls only the section north of the parallel, so both of its bearing trees also stand north of the parallel (§4-102).',
    hint: 'Read SC as two letters with one meaning, then ask why the south half is blank except for the year.',
    trap: 'Reading SC as “south center.” In the Manual’s index of marks, SC means standard corner.',
    problemType: 'Reading a cap: standard quarter corner',
    steps: ['SC: standard corner, on a standard parallel.', '¼ S 34: quarter corner for Section 34.', 'Marks only on the north half: Section 34 lies north, so this is its south line.'],
  }),
  mon({
    id: 'MON-CAP-04', slot: 3, difficulty: 5, sections: '§4-32, §4-95', lookup: 'blm-marking',
    prompt: 'Which line was being run when this cap was set?',
    cap: { north: ['T 13 N R 8 E', 'S 33'], sw: ['S 4', 'T 12 N'], se: ['S 3', 'R 8 E'], south: ['CC'], year: '2012', lines: 'teeSouth' },
    correct: 'The line between Sections 3 and 4, run north to close on the south line of Section 33',
    distractors: [
      'The line between Sections 33 and 34, run south to close on the north line of Section 4',
      'The south line of Section 33, run west as a standard parallel past Sections 3 and 4',
      'The line between Sections 3 and 4, run south from the standard corner of Section 33',
    ],
    explanation: '“CC” and the township and range go on the half from which the closing line approaches, with the sections in their quadrants and the section closed upon on the other half (§4-32). CC, T 12 N, and R 8 E are on the south half, so the line between Sections 3 and 4 came up from the south. The two bearing trees go in those sections and the stone mound on the closing line (§4-95).',
    hint: 'The half that holds CC tells you which direction the surveyor came from.',
    trap: 'Reading CC as sitting on the side that was closed upon. It sits on the side the closing line came from.',
    problemType: 'Reading a cap: closing corner',
    steps: ['CC: closing corner.', 'CC is on the south half: the line approached from the south.', 'S 4 and S 3 flank that line; S 33 is what it closed against.'],
  }),
  mon({
    id: 'MON-CAP-05', slot: 1, difficulty: 4, sections: '§4-39, §4-45', lookup: 'blm-marking',
    prompt: 'You find this cap above a riverbank. How do you read it?',
    cap: { north: ['T 9 S'], ne: ['S 16'], west: 'MC', se: ['S 21'], south: ['R 3 W'], year: '2013', lines: 'eastWest' },
    correct: 'The line between Sections 16 and 21 meets meanderable water to the west',
    distractors: [
      'The line between Sections 16 and 21 meets meanderable water to the east',
      'A line inside Section 16 meets meanderable water to the west',
      'The line between Sections 16 and 21 reaches a mineral claim to the west',
    ],
    explanation: '“MC” goes on the half toward the meanderable body of water (§4-39), so the water is west. On a latitudinal subdivision line the township is on the north, the range on the south, and the sections on the east half, here S 16 above S 21. A meander corner on a subdivision-of-section line would be marked “SMC” instead (§4-45).',
    hint: 'The position of MC on the cap is part of the message, not only the letters.',
    trap: 'Assuming MC faces the land being surveyed. It faces the water.',
    problemType: 'Reading a cap: meander corner',
    steps: ['MC: meander corner.', 'MC on the west half: water to the west.', 'S 16 north and S 21 south: the section line between them.'],
  }),
  mon({
    id: 'MON-CAP-06', slot: 3, difficulty: 2, sections: '§4-41 and figure 4-2', lookup: 'blm-marking',
    prompt: 'Where in the section does this cap put you?',
    cap: { north: ['T 12 S R 5 W'], center: ['C', '1/4', 'S 9'], year: '2014', lines: 'eastWest' },
    correct: 'Where the two centerlines of Section 9 cross',
    distractors: ['At the midpoint of the north line of Section 9', 'At the center of the northeast quarter of Section 9', 'At a closing corner on the boundary of Section 9'],
    explanation: '“C” means center, so “C ¼ S 9” is the interior, or center, quarter-section corner of Section 9. Figure 4-2 stamps the township and range above that mark, with the year on the south (§4-41). A quarter corner on the section boundary has “¼” without the C, and sixteenth-section corners carry “1/16”.',
    hint: 'A quarter corner on a section line is usually shared by two sections. Count the sections here and see what the extra letter adds.',
    trap: 'Reading a lone C as “closing.” A closing corner takes two letters, CC.',
    problemType: 'Reading a cap: center quarter corner',
    steps: ['C: center.', '¼: quarter-section corner.', 'One section number: the point is inside Section 9, where its centerlines cross.'],
  }),
  mon({
    id: 'MON-CAP-07', slot: 0, difficulty: 3, sections: '§4-17, §4-71', lookup: 'blm-marking',
    prompt: 'This cap is set in the grass beside a county road intersection. Where is the section corner?',
    cap: { north: ['T 6 N R 4 E', 'S 14'], center: ['RM'], year: '2015', arrow: { azimuth: 135, label: '35.2\'' } },
    correct: '35.2 ft southeast of the cap',
    distractors: ['35.2 ft northwest of the cap', '35.2 ft due south of the cap, along the section line', 'At the cap, with a bearing tree 35.2 ft southeast'],
    explanation: '“RM” is a reference monument, an accessory rather than the corner (§4-17). It is marked like a bearing tree in the same position, with “RM” in place of “BT”, the year, and an arrow pointing to the corner. If there is room, the distance to the true corner is stamped beside the arrow (§4-71).',
    hint: 'Decide first whether RM marks the corner or points to it.',
    trap: 'Occupying the RM as if it were the section corner. That puts every tie 35.2 ft out.',
    problemType: 'Reading a cap: reference monument',
    steps: ['RM: an accessory, not the corner.', 'The arrow points southeast, toward the corner.', 'The figure beside the arrow is the distance to the true corner: 35.2 ft.'],
  }),
  mon({
    id: 'MON-CAP-08', slot: 2, difficulty: 4, sections: '§4-16, §4-33, §4-70', lookup: 'blm-marking',
    prompt: 'You find this cap on a rock bench at the edge of a gorge. What does it tell you?',
    cap: { north: ['WC'], nw: ['T 6 S', 'S 10'], ne: ['R 11 W', 'S 11'], sw: ['S 15'], se: ['S 14'], year: '2013', lines: 'cross', arrow: { azimuth: 90 } },
    correct: 'The true corner of Sections 10, 11, 14 and 15 is to the east; this cap witnesses it',
    distractors: [
      'This cap is the corner of Sections 10, 11, 14 and 15; the arrow shows the line run next',
      'This cap is an accessory in Section 11; the corner of the four sections is to the east',
      'This cap marks a point on line at the gorge; it has no special relation to a corner',
    ],
    explanation: 'A witness corner is marked like the regular corner it stands for, plus “WC” on the north and an arrow pointing to the true point (§4-70). A subdivisional section corner carries the township and range on the north half and the sections in the four quadrants (§4-33). It is used where the true point is impracticable to occupy or mark (§4-16). An accessory would read RM, and a station on line would read WP.',
    hint: 'The section numbers describe one point and the arrow describes another. WC tells you which is which.',
    trap: 'Seeing four sections in four quadrants and stopping there. WC and the arrow change what the cap marks.',
    problemType: 'Reading a cap: witness corner',
    steps: ['The quadrants name the corner of Sections 10, 11, 14 and 15.', 'WC: that corner is somewhere else.', 'The arrow points east, to the true point. Get the distance from the plat or notes.'],
  }),

  // ---- Tree monuments, line trees and accessories
  mon({
    id: 'MON-ACC-01', slot: 1, difficulty: 3, sections: '§4-14, §4-52', lookup: 'blm-marking',
    prompt: 'The computed point for a section corner lands inside a sound 40-inch ponderosa pine that is too large to remove. What should the surveyor do?',
    correct: 'Mark the tree itself as the corner monument, noting its species and diameter at breast height',
    distractors: [
      'Fell the tree, set a regulation post in the stump, and note the species and diameter',
      'Scribe the tree BT as the nearest bearing tree and set a post against its south side',
      'Leave the tree unmarked and set a witness corner on the section line within 10 chains',
    ],
    explanation: 'Where the corner point is occupied by a tree too large to remove, the tree is made the monument and marked as one, with a full quota of accessories (§4-14). The notes give its species and diameter at breast height, and the marks go on the trunk immediately above the root crown (§4-52).',
    hint: 'The point can be marked after all. Look at what is already standing on it.',
    trap: 'Marking it BT. A bearing tree points to a corner somewhere else; this tree is at the corner.',
    problemType: 'Tree at the corner point',
    steps: ['The tree occupies the point and cannot reasonably be removed.', 'It becomes the monument and takes the corner marks.', 'Record species and diameter, and take the full set of accessories.'],
  }),
  mon({
    id: 'MON-ACC-02', slot: 3, difficulty: 3, sections: '§4-72, §4-77', lookup: 'blm-marking',
    prompt: 'The line between Sections 20 and 21 runs straight through a fir. How is it marked as a line tree?',
    correct: 'Two hacks at breast height on the north side and two on the south side',
    distractors: [
      'Two hacks at breast height on the east side and two on the west side',
      'An “X” at breast height on the south side, with no other marks',
      'A blaze facing the nearest section corner, scribed LT above the root crown',
    ],
    explanation: 'Section 20 is directly west of Section 21, so the line between them is meridional. On a meridional line the two hacks go on the north and south sides of the tree; on a latitudinal line they go on the east and west (§4-77). A line tree serves the same function as a witness point (§4-72).',
    hint: 'Sketch the section numbering first. Which way does the line between 20 and 21 run?',
    trap: 'Putting the hacks on the sides that face the two sections. They go where the line enters and leaves the tree.',
    problemType: 'Marking a line tree',
    steps: ['Sections 19 to 24 number west to east, so 20 is west of 21.', 'The line between them runs north and south.', 'Hack the north and south sides at breast height.'],
  }),
  mon({
    id: 'MON-ACC-03', slot: 2, difficulty: 4, sections: '§4-90, §4-92, §4-99', lookup: 'blm-accessories',
    prompt: 'Native stone is plentiful at a corner common to four sections. Where does the accessory mound go, and what is its minimum size?',
    correct: 'West of the corner, 3 ft across the base and 1½ ft high',
    distractors: ['South of the corner, 3 ft across the base and 1½ ft high', 'North of the corner, 3 ft across the base and 1½ ft high', 'West of the corner, 1½ ft across the base and 3 ft high'],
    explanation: 'At a corner common to four sections the mound goes west of the corner (§4-99). It needs at least five stones, a base at least 3 ft in diameter and a height of 1½ ft, with its near edge about 6 inches from the monument (§4-90). Pits are poor accessories and are rarely used in modern official surveys (§4-92).',
    hint: 'The direction depends on the type of corner. Four townships, four sections and standard corners do not share one.',
    trap: 'Using south, which is the position for a corner common to four townships (§4-96).',
    problemType: 'Mound of stone as an accessory',
    steps: ['Identify the corner: common to four sections.', 'Mound position for that corner: west.', 'Minimum size: 3 ft base, 1½ ft high, five stones.'],
  }),
  mon({
    id: 'MON-ACC-04', slot: 1, difficulty: 3, sections: '§4-89, §4-93', lookup: 'blm-accessories',
    prompt: 'A crew is setting a post and has no magnet on hand. Which of these is a proper memorial?',
    correct: 'A charred stake placed directly beneath the post',
    distractors: ['Pieces of stoneware placed in a pit 3 ft north of the post', 'A quart of charcoal spread on the surface around the post', 'An unmarked field stone placed against the side of the post'],
    explanation: 'A memorial is a durable article deposited directly beneath the monument so the point can be identified if the monument is destroyed. A magnet encased in plastic is used where practicable (§4-93). Without one, metal, glassware, stoneware, a stone marked “X”, a charred stake or a quart of charcoal will serve, and the notes describe it fully (§4-89).',
    hint: 'Several of these materials qualify. Check where each one is placed.',
    trap: 'Approving the material and overlooking the location. A memorial works because it is under the monument.',
    problemType: 'Buried memorials',
    steps: ['Material: durable and recognizable.', 'Location: directly beneath the monument.', 'Record: described fully in the field notes.'],
  }),
  mon({
    id: 'MON-ACC-05', slot: 0, difficulty: 3, sections: '§4-81, §4-82, §4-83', lookup: 'blm-accessories',
    prompt: 'At a new section corner, four firs stand in the northeast section. Which tree and marking make the best bearing tree?',
    correct: 'A sound 12-inch tree 2 chains away, scribed on the side facing the monument',
    distractors: [
      'A sound 12-inch tree 2 chains away, scribed on the side away from the monument',
      'A 38-inch tree 1 chain away with a rotting base, scribed on the side facing the monument',
      'A sound 4-inch tree 1 chain away, scribed with the full marks facing the monument',
    ],
    explanation: 'Bearing trees are ordinarily within 3 chains (§4-81) and are scribed on the side facing the monument, ending in “BT” about 6 inches above the root crown (§4-82). Sound trees that are not yet mature are preferred. Trees of 5 inches or less are passed over when larger ones are available, and trees showing decay are avoided (§4-83).',
    hint: 'Judge each tree on health, size and distance, then check which way the marks face.',
    trap: 'Taking the biggest or closest tree. Expected life and soundness matter more.',
    problemType: 'Selecting and marking a bearing tree',
    steps: ['Distance: all are within 3 chains.', 'Condition and size: drop the decaying tree and the 4-inch tree.', 'Marks: on the side facing the monument.'],
  }),
];
