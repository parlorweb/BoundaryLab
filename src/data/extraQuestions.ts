import { horizontalCurve, inverse, polarToRect, round, singleProportion, verticalCurveElevation, verticalCurveHighLowX } from '../lib/math';
import { fillQ, mcq, walk } from './helpers';
import type { Question } from '../types';

const c = horizontalCurve(500, 40);
const inv = inverse(5000, 10000, 4780, 10340);
const latdep = polarToRect(28, 356.2);
const prop = singleProportion(1320, 5280, 5291.42);
const vc = { g1: 0.024, g2: -0.016, L: 400, elevPvc: 507.2 };
const vcElev = verticalCurveElevation(vc, 300);
const vcX = verticalCurveHighLowX(vc)!;

export const EXTRA_QUESTIONS: Question[] = [
  // ── FS math / COGO / curves / leveling ──
  mcq('FSX-001', 't1', ['fs'], 3, 'Convert 47°15\'30" to decimal degrees.',
    '47.25833°',
    ['47.1530°', '47.2550°', '47.3050°'],
    '15/60 = 0.25; 30/3600 = 0.008333; 47.25833°.',
    { calcKind: 'dms', walkthrough: walk('DMS conversion', 'DD = D + M/60 + S/3600', ['15/60 = 0.25', '30/3600 = 0.008333', '47 + 0.25 + 0.008333 = 47.25833'], 'Entering 47.1530 as decimal degrees is the packed DMS form, not decimal degrees.', 'Packed 47.1530 →HR should match.') }),

  mcq('FSX-002', 't2', ['fs', 'ps'], 3, 'A line is N 28°00\' E, 356.20 ft. ΔN and ΔE are most nearly:',
    `ΔN = +${round(latdep.dN, 1)}, ΔE = +${round(latdep.dE, 1)}`,
    [`ΔN = +${round(latdep.dE, 1)}, ΔE = +${round(latdep.dN, 1)}`, `ΔN = −${round(latdep.dN, 1)}, ΔE = +${round(latdep.dE, 1)}`, `ΔN = +${round(latdep.dN, 1)}, ΔE = −${round(latdep.dE, 1)}`],
    `ΔN = 356.2 cos 28° = ${round(latdep.dN, 2)}; ΔE = 356.2 sin 28° = ${round(latdep.dE, 2)}.`,
    { calcKind: 'latdep', mathCheck: { kind: 'latdep', expected: round(latdep.dN, 2), inputs: { az: 28, dist: 356.2 } }, walkthrough: walk('Latitude & departure', 'ΔN = D cos(Az); ΔE = D sin(Az)', ['Azimuth of N 28° E is 28°', `ΔN = 356.2 × cos 28° = ${round(latdep.dN, 2)}`, `ΔE = 356.2 × sin 28° = ${round(latdep.dE, 2)}`], 'Swapping sine and cosine is the classic trap.', 'Hypotenuse check: √(ΔN²+ΔE²) ≈ 356.2') }),

  mcq('FSX-003', 't2', ['fs', 'ps'], 4, 'From P (N 5000.00, E 10000.00) to Q (N 4780.00, E 10340.00), distance and bearing are most nearly:',
    `${round(inv.distance, 2)} ft, S 57°06' E`,
    [`${round(inv.distance, 2)} ft, N 57°06' E`, `276.59 ft, S 32°54' E`, `${round(inv.distance, 2)} ft, S 32°54' E`],
    `ΔN = −220, ΔE = +340. Dist = ${round(inv.distance, 2)} ft. θ = atan(340/220) ≈ 57°06'. SE quadrant → S 57°06' E.`,
    { calcKind: 'inverse', walkthrough: walk('Coordinate inverse', 'Dist = √(ΔN²+ΔE²); quadrant from signs', ['ΔN = 4780 − 5000 = −220', 'ΔE = 10340 − 10000 = +340', `Dist = ${round(inv.distance, 2)} ft`, 'atan(340/220) ≈ 57°06′; south and east → S 57°06′ E'], 'Using atan(ΔN/ΔE) without the quadrant, or swapping N and E.', 'Distance must be longer than either component.') }),

  mcq('FSX-004', 't9', ['fs', 'ps'], 3, `A circular curve has R = 500 ft and Δ = 40°. The tangent distance T is most nearly:`,
    `${round(c.T, 2)} ft`,
    [`${round(c.L, 2)} ft`, `${round(c.LC, 2)} ft`, `${round(c.E, 2)} ft`],
    `T = R tan(Δ/2) = 500 tan 20° = ${round(c.T, 2)} ft.`,
    { calcKind: 'curve', mathCheck: { kind: 'curve', expected: round(c.T, 2), inputs: { R: 500, delta: 40 } }, walkthrough: walk('Horizontal curve', 'T = R tan(Δ/2)', ['Δ/2 = 20°', 'tan 20° ≈ 0.36397', `T = 500 × 0.36397 = ${round(c.T, 2)}`], 'Using Δ instead of Δ/2 roughly doubles T.', 'T should be a bit more than LC/2 and less than L/2.') }),

  mcq('FSX-005', 't9', ['fs'], 3, 'Arc definition: degree of curve for R = 1,000 ft is most nearly:',
    '5.73°',
    ['5.00°', '11.46°', '1.00°'],
    'D = 5729.578 / R = 5.73°.',
    { citation: 'NCEES FS Handbook — horizontal curves', walkthrough: walk('Degree of curve', 'Arc definition D = 5729.578 / R', ['R = 1000', 'D = 5.73°'], 'Railroad chord definition uses 2 arcsin(50/R), not 5729.58/R.') }),

  mcq('FSX-006', 't9', ['fs', 'ps'], 4, `Vertical curve: g1=+2.4%, g2=−1.6%, L=400 ft, PVC elev=507.20. Elevation at 300 ft from PVC is most nearly:`,
    `${round(vcElev, 2)} ft`,
    ['510.70 ft', '511.70 ft', '512.00 ft'],
    `A = −0.040. E = 507.20 + 0.024(300) + (−0.040)(300²)/(800) = ${round(vcElev, 2)} ft.`,
    { calcKind: 'vcurve', mathCheck: { kind: 'vcurve', expected: round(vcElev, 2) }, walkthrough: walk('Vertical curve elevation', 'E(x) = E_PVC + g1 x + A x² / (2L)', ['A = g2 − g1 = −0.040', 'x = 300', `E = ${round(vcElev, 2)}`], 'Using percent grades as whole numbers (2.4 instead of 0.024) wrecks the elevation.', 'Crest curve: elevation should be below the g1 tangent projection.') }),

  mcq('FSX-007', 't9', ['fs'], 4, 'Same crest curve (g1=+2.4%, g2=−1.6%, L=400 ft). Distance from PVC to the high point is most nearly:',
    `${round(vcX, 1)} ft`,
    ['200.0 ft', '160.0 ft', '400.0 ft'],
    `x = −g1 L / A = −0.024×400 / −0.040 = ${round(vcX, 1)} ft.`,
    { calcKind: 'vcurve', walkthrough: walk('High/low point', 'x = −g1 L / (g2 − g1)', ['A = −0.040', `x = ${round(vcX, 1)} ft`], 'The high point is not automatically at mid-curve unless |g1| = |g2|.') }),

  mcq('FSX-008', 't10', ['fs'], 3, 'Differential leveling: BS 4.82, FS 6.15, BM elev 412.30. Elevation of the foresight point is:',
    '410.97 ft',
    ['413.63 ft', '401.33 ft', '423.27 ft'],
    'HI = 412.30 + 4.82 = 417.12; Elev = 417.12 − 6.15 = 410.97.',
    { calcKind: 'level', walkthrough: walk('Differential leveling', 'HI = Elev + BS; Elev = HI − FS', ['HI = 417.12', 'New elev = 410.97'], 'Adding the foresight instead of subtracting it.', 'If FS > BS, the new point is lower than the BM.') }),

  mcq('FSX-009', 't10', ['fs'], 3, 'A level loop of 2.25 miles has allowable misclosure 0.05√M feet. Allowable misclosure is most nearly:',
    '0.075 ft',
    ['0.113 ft', '0.050 ft', '0.025 ft'],
    '0.05 × √2.25 = 0.05 × 1.5 = 0.075 ft.',
    { calcKind: 'level', mathCheck: { kind: 'level', expected: 0.075 }, walkthrough: walk('Level loop tolerance', 'Allowable = k √M, M in miles', ['√2.25 = 1.5', '0.05 × 1.5 = 0.075'], 'Using miles as feet, or forgetting the square root.') }),

  mcq('FSX-010', 't3', ['fs'], 3, 'Three independent measurements have σ = 0.02, 0.03, and 0.06 ft. Combined standard error is most nearly:',
    '0.07 ft',
    ['0.11 ft', '0.04 ft', '0.06 ft'],
    '√(0.02²+0.03²+0.06²) = √0.0049 = 0.07.',
    { walkthrough: walk('Error propagation', 'σ = √(Σσᵢ²) for independent sums', ['0.0004+0.0009+0.0036 = 0.0049', '√0.0049 = 0.07'], 'Adding the standard deviations linearly (0.11) overstates the error.') }),

  mcq('FSX-011', 't6', ['fs'], 3, 'GNSS PDOP of 8.5 most nearly indicates:',
    'Poor satellite geometry; positions are less reliable',
    ['Excellent geometry', 'The receiver is in RTK fixed', 'The geoid model is NAVD 88'],
    'Lower PDOP is better. Values above ~6–7 generally mean weak geometry.',
    { walkthrough: walk('GNSS quality', 'PDOP measures satellite geometry', ['PDOP < 4 is typically good', '8.5 is poor'], 'PDOP is not a substitute for a fixed RTK solution or a datum tag.') }),

  mcq('FSX-012', 't6', ['fs'], 3, 'In RTK GNSS, a “fixed” solution means:',
    'Carrier-phase integer ambiguities have been resolved',
    ['The rover is occupying a published NGS monument', 'Only code pseudoranges are used', 'The base is disconnected'],
    'Fixed RTK means integer ambiguities are resolved, typically giving centimeter-level results.',
    { walkthrough: walk('RTK status', 'Fixed = integers resolved', ['Float means ambiguities not yet resolved', 'Fixed is the survey-grade state'], 'A float solution can look stable and still be decimeters off.') }),

  mcq('FSX-013', 't11', ['fs'], 2, 'Photogrammetric mapping scale is primarily controlled by:',
    'Flying height and camera focal length',
    ['Only the plotter brand', 'The magnetic declination', 'The geoid undulation'],
    'Scale ≈ f / H, where f is focal length and H is flying height above terrain.',
    { walkthrough: walk('Photogrammetry scale', 'Scale = f / H', ['Higher flight → smaller scale', 'Longer focal length → larger scale'], 'Confusing map scale with ground sample distance without stating the photo scale.') }),

  mcq('FSX-014', 't11', ['fs'], 3, 'A GIS polygon overlay that keeps only the overlapping area of two layers is a:',
    'Intersect / clip-style overlay',
    ['Buffer', 'Dissolve', 'Geocode'],
    'Intersection keeps the overlapping geometry and attributes.',
    { walkthrough: walk('GIS overlay', 'Intersect keeps overlap', ['Union keeps everything', 'Clip uses a cookie-cutter boundary'], 'Buffer creates distance zones; it is not an overlay of two polygon layers.') }),

  mcq('FSX-015', 't7', ['fs', 'ps'], 3, 'The relationship among ellipsoid height h, orthometric height H, and geoid undulation N is:',
    'H = h − N',
    ['H = h + N always, with N positive in Oregon', 'h = H − N', 'H = N − h'],
    'h = H + N, so H = h − N. In Oregon N is negative, so H is greater than h.',
    { walkthrough: walk('Heights', 'h = H + N', ['GNSS gives h', 'Levels/geoid give H', 'Oregon N ≈ −23 m'], 'Sign of N: in the western US N is negative, so subtracting N increases H.') }),

  mcq('FSX-016', 't1', ['fs'], 3, 'A 3-4-5 triangle has area:',
    '6',
    ['7.5', '12', '10'],
    'Right triangle: ½ × 3 × 4 = 6. Heron gives the same.',
    { walkthrough: walk('Triangle area', '½bh for a right triangle', ['Legs 3 and 4', 'Area = 6'], 'Using ½ × 5 × 4 treats the hypotenuse as a leg.') }),

  mcq('FSX-017', 't2', ['fs'], 4, 'Compass rule: course 420 ft of 2,100 ft total, ΣLat error +0.50 ft. Latitude correction is:',
    '−0.10 ft',
    ['+0.10 ft', '−0.25 ft', '+0.50 ft'],
    'C = −(+0.50) × (420/2100) = −0.10 ft.',
    { calcKind: 'closure', walkthrough: walk('Compass rule', 'C = −(total error) × (course/perimeter)', ['420/2100 = 0.20', '−0.50 × 0.20 = −0.10'], 'Forgetting the minus sign leaves the traverse unclosed.') }),

  mcq('FSX-018', 't5', ['fs', 'ps'], 3, 'Meander lines in the PLSS are:',
    'Survey lines approximating the OHWM; they are not the legal water boundary',
    ['The legal boundary of the upland parcel', 'County road centerlines', 'OCRS zone boundaries'],
    'The water boundary is the OHWM (or applicable water line). Meander lines are for acreage/plotting.',
    { citation: 'BLM Manual 2009', walkthrough: walk('Water boundaries', 'Meander line ≠ property line', ['Meander the water', 'Title follows the water line'], 'Treating the meander line as the deed boundary.') }),

  mcq('FSX-019', 't4', ['fs', 'ps'], 3, 'In the hierarchy of calls, which generally controls over a conflicting distance?',
    'A found original monument',
    ['The area stated as “more or less”', 'The tax lot acreage', 'A computed GIS area'],
    'Monuments control over courses, distances, and area.',
    { walkthrough: walk('Hierarchy of calls', 'Monuments > adjoiners > courses/distances > area', ['Look for original monuments first'], 'Letting a computed distance override a found original corner.') }),

  mcq('FSX-020', 't1', ['fs'], 2, '1 chain equals:',
    '66 feet',
    ['100 feet', '16.5 feet', '33 feet'],
    'Gunter’s chain = 66 ft = 100 links.',
    { walkthrough: walk('Units', '1 chain = 66 ft', ['1 mile = 80 chains'], 'Using the engineer’s chain of 100 ft.') }),

  // ── PS ──
  mcq('PSX-001', 't12', ['ps'], 3, 'An ALTA/NSPS Land Title Survey is primarily intended to:',
    'Meet the current ALTA/NSPS standards for title insurance and land-title purposes',
    ['Replace a FEMA elevation certificate', 'Set PLSS corners by proportion only', 'Design a vertical curve'],
    'ALTA/NSPS surveys follow the published Minimum Standard Detail Requirements, including Table A optional items.',
    { citation: 'ALTA/NSPS Land Title Survey Standards', walkthrough: walk('ALTA/NSPS', 'Current ALTA/NSPS standards + Table A', ['Confirm the year of the standards in the contract'], 'Assuming a mortgage inspection sketch is an ALTA survey.') }),

  mcq('PSX-002', 't12', ['ps'], 3, 'On an ALTA/NSPS survey, Table A items are:',
    'Optional negotiated items in addition to the mandatory requirements',
    ['Always required on every ALTA survey', 'Only for condominium plats', 'A substitute for the title commitment'],
    'Table A lists optional items the client/lender may request.',
    { walkthrough: walk('ALTA Table A', 'Table A = optional', ['Mandatory items still apply'], 'Treating Table A as automatic.') }),

  mcq('PSX-003', 't13', ['ps'], 3, 'A FEMA floodplain determination for a structure is typically based on:',
    'The effective FIRM / FIS and the building’s elevation relative to BFE',
    ['The county tax map only', 'Magnetic declination', 'The PLSS section number'],
    'Flood zones come from FEMA maps; elevation certificates compare lowest-floor data to BFE.',
    { walkthrough: walk('FEMA', 'FIRM + BFE + elevation certificate', ['Identify the zone', 'Compare elevations'], 'Using a meander line as the SFHA boundary.') }),

  mcq('PSX-004', 't13', ['ps', 'or'], 3, 'Riparian rights generally attach to land that:',
    'Abuts a river or stream',
    ['Abuts a lake or ocean only', 'Is any PLSS aliquot part', 'Has an OCRS coordinate'],
    'Riparian = river/stream; littoral = lake/sea.',
    { walkthrough: walk('Water rights vocabulary', 'Riparian vs littoral', ['Stream → riparian', 'Lake/ocean → littoral'], 'Swapping the two terms.') }),

  mcq('PSX-005', 't8', ['ps'], 3, 'A professional surveyor’s first duty in a boundary retracement is to:',
    'Follow the footsteps of the original surveyor and recover original evidence',
    ['Stake the deed distances even if monuments are found', 'Average all fence lines', 'Use only GNSS autonomous positions'],
    'Retracement follows the original survey. Original monuments control.',
    { walkthrough: walk('Retracement', 'Footsteps of the original survey', ['Search for original monuments and accessories'], 'Treating a retracement as a new subdivision of the deed math.') }),

  mcq('PSX-006', 't8', ['ps'], 3, 'NCEES Model Rules / typical ethics canons require a surveyor to:',
    'Practice only in areas of competence and hold paramount the public welfare',
    ['Guarantee title', 'Ignore conflicts of interest if the fee is paid', 'Seal work supervised by an unlicensed person with no responsible charge'],
    'Competence, public welfare, and responsible charge are core professional-practice duties.',
    { walkthrough: walk('Ethics', 'Competence + public welfare + responsible charge', ['Do not seal work you did not control'], 'Sealing a crew’s work you never reviewed.') }),

  mcq('PSX-007', 't12', ['ps', 'or'], 3, 'A condominium plat typically creates:',
    'Units, common elements, and limited common elements in a three-dimensional estate',
    ['Only aliquot PLSS parts', 'A county road legalization', 'A GNSS control network'],
    'Condominiums divide airspace/units and define common elements, usually under a state condominium statute (Oregon: ORS 100).',
    { citation: 'ORS 100 (Oregon); state condo acts generally', walkthrough: walk('Condominium', 'Units + common elements', ['Read the declaration and plat together'], 'Treating a condo unit as a lot created only by ORS 92.') }),

  mcq('PSX-008', 't8', ['ps'], 3, 'A subdivision plat shortage is usually:',
    'Prorated among the lots along the affected line, unless monuments control',
    ['Always given entirely to the last lot sold', 'Ignored if less than 1 acre', 'Assigned to the county'],
    'In simultaneous conveyances (plats), excess/deficiency is generally apportioned. Senior/junior applies to sequential deeds.',
    { walkthrough: walk('Excess/deficiency', 'Plat = prorate; sequential deeds = senior rights', ['Ask whether conveyances were simultaneous'], 'Applying senior rights inside a single recorded plat.') }),

  mcq('PSX-009', 't13', ['ps'], 3, 'Accretion differs from avulsion because accretion is:',
    'Gradual and imperceptible, so the boundary generally moves with the water line',
    ['Sudden, so the boundary stays put', 'Always caused by a survey error', 'Limited to PLSS meander corners'],
    'Gradual accretion moves the boundary; sudden avulsion does not.',
    { walkthrough: walk('Accretion vs avulsion', 'Gradual moves; sudden stays', ['Identify the speed of the change'], 'Calling a flood avulsion “accretion.”') }),

  mcq('PSX-010', 't12', ['ps'], 2, 'A record document that is first in time from a common grantor generally has:',
    'Senior rights',
    ['Junior rights', 'No effect', 'Priority only if it is an ALTA survey'],
    'First in time, first in right, unless a recording act or simultaneous conveyance changes the analysis.',
    { walkthrough: walk('Senior/junior', 'First in time is senior', ['Check recording and possession exceptions'], 'Assuming the latest deed always wins.') }),

  mcq('PSX-011', 't8', ['ps'], 3, 'Construction staking is primarily:',
    'Layout of designed positions, grades, and alignments',
    ['A retracement of original PLSS corners only', 'A FEMA map revision', 'A condominium declaration'],
    'Construction surveys place design points on the ground; they do not create title boundaries.',
    { walkthrough: walk('Construction survey', 'Layout from the design', ['Check units, stations, and control'], 'Treating a grade stake as a property corner.') }),

  mcq('PSX-012', 't7', ['ps', 'fs'], 3, 'State Plane grid distance is converted to ground distance by:',
    'Dividing by the combined scale factor',
    ['Multiplying by the combined scale factor', 'Adding the geoid undulation', 'Multiplying by PDOP'],
    'Ground = Grid / CSF. Grid = Ground × CSF.',
    { calcKind: 'csf', walkthrough: walk('Grid ↔ ground', 'Ground = Grid / CSF', ['CSF = grid scale × elevation factor'], 'Multiplying when you should divide.') }),

  // ── Oregon Item 1 PLSS / DLC ──
  mcq('ORX-101', 'or1', ['or'], 4, `Lost quarter corner: record 1,320.00 ft of 5,280.00 ft; measured controlling distance 5,291.42 ft. Single-proportion restored distance from the nearer section corner is most nearly:`,
    `${round(prop, 2)} ft`,
    ['1,320.00 ft', '1,328.40 ft', '1,317.15 ft'],
    `1,320 × (5,291.42 / 5,280) = ${round(prop, 2)} ft.`,
    { citation: 'BLM Manual 2009 Ch. VII', calcKind: 'proportion', mathCheck: { kind: 'proportion', expected: round(prop, 2) }, lookupAuthority: 'blm-ch7', walkthrough: walk('Single proportion', 'New = record × (measured total / record total)', ['Ratio = 5291.42/5280', `1320 × ratio = ${round(prop, 2)}`], 'Using the record distance without proportioning a lost corner.', 'Restored distance should be slightly longer if the measured line is long.') }),

  mcq('ORX-102', 'or1', ['or'], 3, 'An obliterated corner is one that:',
    'Has no visible monument, but whose position can be recovered from traces, accessories, or acceptable testimony',
    ['Has no remaining evidence of any kind', 'Must always be restored by double proportion', 'Is any DLC corner'],
    'Obliterated ≠ lost. If evidence remains, restore the evidence; do not proportion.',
    { citation: 'BLM Manual 2009 §§ 6-16 to 6-18 / Ch. VII', lookupAuthority: 'blm-lost', walkthrough: walk('Lost vs obliterated', 'Obliterated = evidence remains; lost = no evidence', ['Search accessories and testimony first'], 'Proportioning an obliterated corner because the pipe is gone.') }),

  mcq('ORX-103', 'or1', ['or'], 3, 'Double proportionate measurement is the usual method for a lost:',
    'Interior section corner controlled in four directions',
    ['Quarter-section corner on a true line', 'Meander corner', 'Found original stone'],
    'Interior section corners are restored by double proportion from controlling corners N-S and E-W.',
    { citation: 'BLM Manual 2009 Ch. VII', lookupAuthority: 'blm-double', walkthrough: walk('Lost corner method', 'On a line → single; intersection → double', ['Confirm the corner is lost, not obliterated'], 'Using single proportion for a lost interior section corner.') }),

  mcq('ORX-104', 'or1', ['or'], 3, 'Oregon Donation Land Claims are significant because they:',
    'Often predate or interrupt the PLSS and must be retraced from the DLC survey, not assumed to be aliquot parts',
    ['Are identical to homestead patents after 1900', 'Replace the Willamette Meridian', 'Are only tax lots'],
    'DLCs are independent federal surveys. PLSS lines close on DLC boundaries.',
    { citation: 'BLM Manual 2009; Oregon DLC surveys', lookupAuthority: 'dlc', walkthrough: walk('DLC retracement', 'DLC is its own survey', ['Find DLC corners and notes', 'Do not force aliquot math onto a DLC'], 'Describing a DLC as “the NE¼” without checking the DLC plat.') }),

  mcq('ORX-105', 'or1', ['or'], 3, 'The Willamette Meridian initial point is:',
    'The Willamette Stone in the Portland area',
    ['Salem', 'The Columbia River mouth', 'Crater Lake'],
    'Oregon and Washington PLSS surveys are referenced to the Willamette Meridian / Willamette Stone.',
    { lookupAuthority: 'wm', walkthrough: walk('PLSS origin', 'Willamette Stone', ['Townships N/S of the baseline', 'Ranges E/W of the meridian'], 'Using a county courthouse as the initial point.') }),

  mcq('ORX-106', 'or1', ['or'], 4, 'To subdivide a section into quarter-quarters, the BLM method first:',
    'Sets the quarter-section corners, then the center quarter, then the sixteenth corners',
    ['Splits the section by deed acreage', 'Uses OCRS coordinates only', 'Sets sixteenth corners before quarter corners'],
    'Section subdivision follows the Manual: midpoints on the exteriors, then center, then sixteenths.',
    { citation: 'BLM Manual 2009 Ch. III / subdivision of sections', lookupAuthority: 'blm-subdiv', walkthrough: walk('Subdivision of sections', 'Quarters first, then sixteenths', ['Opposite quarter corners control the centerlines'], 'Setting a sixteenth at a deed distance instead of the Manual midpoint/proportion.') }),

  mcq('ORX-107', 'or1', ['or'], 3, 'A closing corner is established where:',
    'A surveyed line intersects a previously established line and a monument is set at the intersection',
    ['Two new lines cross in the interior of a section', 'A GNSS base is set', 'A tax lot is created'],
    'Closing corners mark intersections with existing lines (standard parallels, grant boundaries, etc.).',
    { citation: 'BLM Manual 2009', walkthrough: walk('Corner types', 'Closing vs standard vs section', ['Read the plat for CC / SC labels'], 'Treating a closing corner as a standard corner for proportioning.') }),

  mcq('ORX-108', 'or1', ['or'], 3, 'County surveyors making surveys of legal subdivisions in Oregon must refer to:',
    'The current United States Manual of Surveying Instructions',
    ['Only the county assessor map', 'The IBC', 'NAVD 29'],
    'ORS 209.070(4) requires legal-subdivision surveys to reference the current Manual.',
    { citation: 'ORS 209.070(4)', lookupAuthority: 'ors-209-070', walkthrough: walk('Oregon PLSS duty', 'ORS 209.070(4) → current Manual', ['Open ORS 209.070'], 'Using a superseded Manual edition without checking.') }),

  // ── Oregon Item 2 statutes ──
  mcq('ORX-201', 'or2', ['or'], 3, 'ORS 92.010 defines subdividing land as creating:',
    'Four or more lots within a calendar year',
    ['Not more than three parcels', 'Any tax lot split', 'Only condominium units'],
    'Subdivision = four or more lots in a calendar year. Partition = not more than three parcels.',
    { citation: 'ORS 92.010(16)', lookupAuthority: 'ors-92-010', walkthrough: walk('Partition vs subdivision', 'ORS 92.010 definitions', ['Count lots/parcels in the calendar year'], 'Calling a 3-parcel split a subdivision.') }),

  mcq('ORX-202', 'or2', ['or'], 3, 'ORS 92.050(2) requires subdivision/partition measurements between monuments to be within:',
    'One-tenth of a foot or 1/10,000 of the distance, whichever is greater',
    ['1 foot or 1/1,000', '0.01 ft always', 'No statutory accuracy'],
    'The plat survey accuracy standard is in ORS 92.050(2).',
    { citation: 'ORS 92.050(2)', lookupAuthority: 'ors-92-050', walkthrough: walk('Plat accuracy', 'ORS 92.050(2)', ['Greater of 0.10 ft or 1:10,000'], 'Using only the relative part and ignoring 0.10 ft.') }),

  mcq('ORX-203', 'or2', ['or'], 3, 'ORS 92.050(8) requires which curve data on a subdivision or partition plat?',
    'Arc length, chord length, chord bearing, radius, and central angle',
    ['Radius only', 'Delta only', 'No curve data'],
    'ORS 92.050(8) lists those five curve elements.',
    { citation: 'ORS 92.050(8)', lookupAuthority: 'ors-92-050', walkthrough: walk('Plat curves', 'ORS 92.050(8)', ['Bearings DMS, distances hundredths, plus curve table'], 'Omitting chord bearing.') }),

  mcq('ORX-204', 'or2', ['or'], 3, 'ORS 209.250 requires a survey map to be filed within:',
    '45 days after establishing or reestablishing a boundary monument',
    ['90 days', '10 days', '1 year'],
    'The filing clock in ORS 209.250(1) is 45 days, with a notice-of-delay provision.',
    { citation: 'ORS 209.250(1)', lookupAuthority: 'ors-209-250', walkthrough: walk('Survey filing', 'ORS 209.250 — 45 days', ['Trigger is establishing/reestablishing a boundary monument'], 'Using the 90-day monument-replacement period in ORS 209.150.') }),

  mcq('ORX-205', 'or2', ['or'], 3, 'ORS 209.150 generally requires a disturbed monument of record to be referenced and replaced within:',
    '90 days',
    ['45 days', '10 days', '2 years'],
    'ORS 209.150: replace within 90 days; notify the county surveyor within two business days.',
    { citation: 'ORS 209.150', lookupAuthority: 'ors-209-150', walkthrough: walk('Monument replacement', 'ORS 209.150 — 90 days', ['Different from the 45-day filing rule'], 'Mixing 209.150 with 209.250.') }),

  mcq('ORX-206', 'or2', ['or'], 2, 'Practicing land surveying in Oregon without registration is prohibited by:',
    'ORS 672.025',
    ['ORS 92.010', 'ORS 368.016', 'ORS 12.050'],
    'ORS 672.025 requires registration and a seal for land surveying.',
    { citation: 'ORS 672.025', lookupAuthority: 'ors-672-025', walkthrough: walk('Licensure', 'ORS 672.025', ['Definition of practice is ORS 672.005'], 'Looking only in ORS 92.') }),

  mcq('ORX-207', 'or2', ['or'], 3, 'A registered professional engineer who is not a PLS may not:',
    'Establish, reestablish, or restore boundaries between lands not in common ownership',
    ['Compute a traverse closure', 'Use a total station', 'Read a plat'],
    'ORS 672.025(3) bars PE-only practice from boundary establishment between lands not held in common.',
    { citation: 'ORS 672.025(3)', lookupAuthority: 'ors-672-025', walkthrough: walk('PE vs PLS', 'ORS 672.025(3)', ['Construction layout can be engineering; boundaries are surveying'], 'Assuming any PE can monument a property line.') }),

  mcq('ORX-208', 'or2', ['or'], 3, 'ORS 93.310(2) provides that when monuments conflict with measurements:',
    'The boundaries or monuments are paramount',
    ['The distances always control', 'Area controls', 'The latest GIS parcel controls'],
    'ORS 93.310 is Oregon’s statutory construction rule for descriptions: monuments beat measurements.',
    { citation: 'ORS 93.310(2)', lookupAuthority: 'ors-93-310', walkthrough: walk('Construction of descriptions', 'ORS 93.310', ['Monuments paramount to lines/angles/surfaces'], 'Letting a deed distance override a called monument.') }),

  mcq('ORX-209', 'or2', ['or'], 3, 'ORS 93.310(3) ranks inconsistent measurements as:',
    'Angles paramount to surfaces; lines paramount to both',
    ['Area paramount to lines', 'Surfaces paramount to angles', 'All equal'],
    'Lines > angles > surfaces (area).',
    { citation: 'ORS 93.310(3)', lookupAuthority: 'ors-93-310', walkthrough: walk('Measurement hierarchy', 'ORS 93.310(3)', ['Lines beat angles beat area'], 'Letting acreage control a conflicting distance.') }),

  mcq('ORX-210', 'or2', ['or'], 3, 'A description using Oregon Coordinate System coordinates must, under ORS 93.312:',
    'Use one specified zone and system, and include datum with epoch and zone designation',
    ['Use any GNSS autonomous lat/long', 'Omit the datum', 'Use two zones in one description'],
    'ORS 93.312 sets the rules for coordinate descriptions.',
    { citation: 'ORS 93.312', lookupAuthority: 'ors-93-312', walkthrough: walk('Coordinate descriptions', 'ORS 93.312', ['Oregon Coordinate System includes SPCS 27, SPCS 83, and OCRS'], 'Publishing raw WGS 84 lat/long as the boundary description.') }),

  mcq('ORX-211', 'or2', ['or'], 2, 'OAR chapter 820 contains:',
    'OSBEELS administrative rules for engineering and land surveying practice',
    ['The BLM Manual', 'FEMA floodplain rules', 'County road widths only'],
    'OAR 820 is the Board’s rule chapter.',
    { citation: 'OAR 820', lookupAuthority: 'oar-820', walkthrough: walk('Rules vs statutes', 'OAR 820 = Board rules', ['ORS 672 is the statute'], 'Citing OAR 672.') }),

  mcq('ORX-212', 'or2', ['or'], 3, 'ORS 368.201 allows a county to legalize a road when, among other grounds:',
    'The traveled road used for 10 years or more does not match the county record location',
    ['Any driveway exists', 'A surveyor requests it', 'The road is a state highway'],
    'ORS 368.201 lists the bases for legalization, including 10-year traveled location vs records.',
    { citation: 'ORS 368.201', lookupAuthority: 'ors-368-201', walkthrough: walk('County roads', 'ORS 368.201 legalization', ['Legalization is a county process, not a private survey shortcut'], 'Assuming 10 years of travel automatically moves the deed line.') }),

  mcq('ORX-213', 'or2', ['or'], 2, 'After August 2, 1951, a newly designated county road is generally:',
    '50 feet wide, or a greater width the county establishes',
    ['Always 20 feet', 'Always 80 feet', 'Unspecified'],
    'ORS 368.041 sets the 50-foot default width.',
    { citation: 'ORS 368.041', lookupAuthority: 'ors-368-041', walkthrough: walk('Road width', 'ORS 368.041', ['Check the establishing order for a greater width'], 'Assuming every old road is 50 feet.') }),

  mcq('ORX-214', 'or2', ['or'], 3, 'ORS 209.155 addresses:',
    'Monuments disturbed by public road construction, including when replacement may be waived if a survey map delineates the ROW',
    ['Adverse possession', 'OCRS zone names', 'FS exam calculators'],
    '209.155 is the road-construction monument statute, not the general survey-filing statute.',
    { citation: 'ORS 209.155', lookupAuthority: 'ors-209-155', walkthrough: walk('Road monuments', 'ORS 209.155', ['Do not confuse with 209.250 filing'], 'Citing 209.155 for the 45-day filing rule.') }),

  // ── Oregon Item 3 descriptions ──
  mcq('ORX-301', 'or3', ['or'], 3, 'ORS 93.310 is most useful on the Oregon exam when:',
    'A description is doubtful and calls conflict',
    ['Computing a vertical curve', 'Choosing a calculator', 'Setting PDOP'],
    'ORS 93.310 is the statutory construction ladder for descriptions.',
    { citation: 'ORS 93.310', lookupAuthority: 'ors-93-310', walkthrough: walk('Description construction', 'ORS 93.310', ['Apply the statute when particulars conflict'], 'Using Wattles only and ignoring the Oregon statute.') }),

  mcq('ORX-302', 'or3', ['or'], 3, 'A strip description “the west 30 feet of Lot 4” is controlled primarily by:',
    'The west line of Lot 4 and a 30-foot offset',
    ['The area of Lot 4', 'The tax account number', 'OCRS northing'],
    'Strip/parallel descriptions follow the controlling sideline at the stated width.',
    { walkthrough: walk('Strip description', 'Sideline + width', ['Identify the controlling line'], 'Measuring 30 feet from a fence that is not the lot line.') }),

  mcq('ORX-303', 'or3', ['or'], 3, 'A centerline description of a road typically conveys:',
    'To the described width, often half on each side of the centerline, unless the deed says otherwise',
    ['Only the asphalt surface', 'The entire section', 'Nothing until a plat is recorded'],
    'Read the deed: centerline + width, or a sideline call.',
    { walkthrough: walk('Centerline description', 'Centerline and width', ['Check whether it is an easement or fee'], 'Assuming every centerline call is a 60-foot fee strip.') }),

  mcq('ORX-304', 'or3', ['or'], 2, 'Wattles’ hierarchy of conflicting calls generally places natural monuments:',
    'Above artificial monuments, adjoiners, courses/distances, and area',
    ['Below area', 'Below distances', 'Equal to tax maps'],
    'Natural monuments rank highest among conflicting calls.',
    { citation: 'Wattles; ORS 93.310', walkthrough: walk('Hierarchy', 'Natural > artificial > adjoiners > B&D > area', ['Oregon also has ORS 93.310'], 'Letting acreage win.') }),

  mcq('ORX-305', 'or3', ['or'], 3, 'An aliquot description “SW¼ of the NE¼ of Section 22” contains:',
    '40 acres, more or less, in a regular section',
    ['80 acres', '160 acres', '10 acres'],
    '¼ of ¼ of 640 = 40 acres.',
    { walkthrough: walk('Aliquot parts', '640 / 16 = 40', ['Read aliquot parts from the end backward'], 'Stopping at the NE¼ and answering 160.') }),

  mcq('ORX-306', 'or3', ['or'], 3, 'When a deed calls to a recorded plat, and the call is inconsistent with other particulars:',
    'The map controls if the parties acted with reference to the map (ORS 93.310(6))',
    ['The map never controls', 'Area always controls', 'GNSS coordinates always control'],
    'ORS 93.310(6) is the map-reference rule.',
    { citation: 'ORS 93.310(6)', lookupAuthority: 'ors-93-310', walkthrough: walk('Map call', 'ORS 93.310(6)', ['Ask whether the parties acted with reference to the map'], 'Ignoring a plat call because a distance is easier to compute.') }),

  // ── Oregon Item 4 unwritten / roads ──
  mcq('ORX-401', 'or4', ['or'], 3, 'ORS 105.620 requires adverse possession for:',
    '10 years of actual, open, notorious, exclusive, hostile, and continuous possession, plus honest belief',
    ['5 years with a fence', '20 years without belief', 'Any period if taxes are paid'],
    'ORS 105.620 lists the elements, the 10-year period, honest belief, and clear-and-convincing proof.',
    { citation: 'ORS 105.620', lookupAuthority: 'ors-105-620', walkthrough: walk('Adverse possession', 'ORS 105.620', ['10 years', 'Honest belief with objective basis', 'Clear and convincing'], 'Using the generic OCEAN acronym and skipping Oregon’s honest-belief element.') }),

  mcq('ORX-402', 'or4', ['or'], 3, 'ORS 12.050 is important to adverse possession because it:',
    'Sets a 10-year limitation for actions to recover real property',
    ['Defines county roads', 'Creates OCRS', 'Requires a 45-day filing'],
    'The recovery limitation in ORS 12.050 is the companion to the 10-year possession period.',
    { citation: 'ORS 12.050', lookupAuthority: 'ors-12-050', walkthrough: walk('Limitations', 'ORS 12.050 — 10 years', ['Pair with ORS 105.620'], 'Looking only in ORS 105.') }),

  mcq('ORX-403', 'or4', ['or'], 3, 'Prescriptive easement differs from adverse possession mainly because prescription:',
    'Creates a use right, not fee title, and does not require exclusivity',
    ['Requires a recorded deed', 'Has a 2-year period', 'Applies only to PLSS corners'],
    'Prescription is about use; adverse possession is about title and exclusivity.',
    { walkthrough: walk('Prescription vs AP', 'Use vs title', ['Prescription: open, notorious, continuous, adverse use'], 'Requiring exclusivity for a driveway easement.') }),

  mcq('ORX-404', 'or4', ['or'], 3, 'Under ORS 105.620(2)(a), hostile possession means possession:',
    'Under claim of right or with color of title',
    ['With the record owner’s written lease', 'By occasional hunting', 'Only with a survey'],
    'The statute defines hostile possession.',
    { citation: 'ORS 105.620(2)(a)', lookupAuthority: 'ors-105-620', walkthrough: walk('Hostility', 'Claim of right or color of title', ['Color of title needs a written conveyance'], 'Treating a neighbor’s permission as hostile.') }),

  mcq('ORX-405', 'or4', ['or'], 3, 'Grazing livestock, without more, is:',
    'Insufficient for adverse possession under ORS 105.620(2)(b)',
    ['Always sufficient', 'The same as a fence', 'Required for prescription'],
    'The statute says grazing alone is not enough.',
    { citation: 'ORS 105.620(2)(b)', lookupAuthority: 'ors-105-620', walkthrough: walk('Grazing', 'ORS 105.620(2)(b)', ['Need additional supporting facts'], 'Assuming cattle on open range prove AP.') }),

  mcq('ORX-406', 'or4', ['or'], 3, 'Boundary by agreement generally requires:',
    'Uncertainty, an agreement (express or implied), and subsequent recognition of the line',
    ['A new ALTA survey only', '10 years of adverse possession only', 'An OCRS coordinate'],
    'Oregon agreed-boundary doctrine is case law: uncertainty + agreement + acquiescence.',
    { walkthrough: walk('Agreed boundary', 'Uncertainty + agreement + recognition', ['A fence alone is not always enough'], 'Calling every old fence an agreed boundary.') }),

  mcq('ORX-407', 'or4', ['or'], 3, 'If a county road has been traveled in a location different from the record for 10+ years:',
    'ORS 368.201 may allow the county to initiate legalization proceedings',
    ['The deed line automatically moves', 'The PLS can vacate the road', 'ORS 92 converts it to a lot'],
    'Legalization is a county process under ORS 368.201–368.221.',
    { citation: 'ORS 368.201(3)', lookupAuthority: 'ors-368-201', walkthrough: walk('Traveled road', 'ORS 368.201(3)', ['Survey the traveled location if legalization proceeds (ORS 368.206)'], 'Moving the right-of-way on a private survey without county action.') }),

  mcq('ORX-408', 'or4', ['or'], 2, 'Railroad property generally:',
    'Cannot be acquired by adverse possession under ORS 105.618',
    ['Is always lost after 10 years', 'Is a DLC', 'Is an OCRS zone'],
    'ORS 105.618 bars adverse possession of railroad property.',
    { citation: 'ORS 105.618', lookupAuthority: 'ors-105-618', walkthrough: walk('Railroad AP', 'ORS 105.618', ['Check ownership before applying 105.620'], 'Applying ordinary AP to an operating railroad corridor.') }),

  // ── Oregon Item 5 datums / OCRS / GNSS ──
  mcq('ORX-501', 'or5', ['or'], 3, 'OCRS was designed so that:',
    'Grid distances closely match ground distances in each low-distortion zone',
    ['One statewide zone replaces all datums', 'GNSS is unnecessary', 'NAD 27 is restored'],
    'Low-distortion projections keep scale error small for local surveys.',
    { citation: 'OCRS Handbook; ORS 93.312', lookupAuthority: 'ocrs', walkthrough: walk('OCRS purpose', 'Low distortion / grid≈ground', ['Pick the zone that covers the project'], 'Using Oregon North SPCS and expecting OCRS-level scale.') }),

  mcq('ORX-502', 'or5', ['or'], 3, 'The Oregon Coordinate System, as defined in ORS 93.312, includes:',
    'SPCS 27, SPCS 83, and OCRS',
    ['Only UTM', 'Only WGS 84 geographic', 'Only NAVD 88'],
    'ORS 93.312 lists those three mapping systems.',
    { citation: 'ORS 93.312(1)', lookupAuthority: 'ors-93-312', walkthrough: walk('Oregon Coordinate System', 'ORS 93.312', ['Name the system, datum/epoch, and zone'], 'Calling any lat/long an Oregon Coordinate System coordinate.') }),

  mcq('ORX-503', 'or5', ['or'], 4, 'Grid distance 1,000.00 ft, CSF = 0.99980. Ground distance is most nearly:',
    `${round(1000 / 0.9998, 2)} ft`,
    ['999.80 ft', '1,000.20 ft', '1,000.00 ft'],
    'Ground = Grid / CSF = 1000 / 0.99980 ≈ 1000.20 ft.',
    { calcKind: 'csf', mathCheck: { kind: 'csf', expected: round(1000 / 0.9998, 2) }, walkthrough: walk('Grid to ground', 'Ground = Grid / CSF', ['CSF < 1 means ground is longer than grid here'], 'Multiplying 1000 × 0.99980.') }),

  mcq('ORX-504', 'or5', ['or'], 3, 'NAD 83 is preferred over NAD 27 for GNSS work because NAD 83:',
    'Is earth-centered and compatible with GNSS datums',
    ['Is a vertical datum', 'Has no epoch', 'Is identical to NGVD 29'],
    'NAD 83 uses GRS 80 and is the modern horizontal datum family.',
    { walkthrough: walk('Datums', 'NAD 83 / GRS 80', ['Always state the realization/epoch'], 'Treating NAD 83(1986) and NAD 83(2011) as the same coordinate.') }),

  mcq('ORX-505', 'or5', ['or'], 3, 'ITRF coordinates differ from NAD 83 because:',
    'They are in a global, time-dependent frame; North America moves relative to ITRF',
    ['ITRF is a vertical datum', 'ITRF ignores plate motion', 'ITRF is only used for leveling'],
    'GNSS orbits are in an ITRF-like frame; project coordinates are usually NAD 83 after transformation.',
    { walkthrough: walk('ITRF vs NAD 83', 'Global frame vs North American plate-fixed', ['Apply the correct transformation and epoch'], 'Publishing ITRF coordinates as NAD 83.') }),

  mcq('ORX-506', 'or5', ['or'], 3, 'A GNSS baseline is:',
    'The 3-D vector between two simultaneous GNSS occupations',
    ['A taped slope distance', 'A level loop', 'A deed call'],
    'Baselines come from carrier-phase processing between stations.',
    { walkthrough: walk('GNSS baseline', 'Vector between two receivers', ['Check residuals, PDOP, and independence'], 'Treating a single autonomous position as a baseline.') }),

  mcq('ORX-507', 'or5', ['or'], 3, 'Oregon Lambert (statewide GIS) uses:',
    'Lambert Conformal Conic',
    ['Transverse Mercator only', 'Oblique Mercator only', 'No projection'],
    'The statewide Oregon Lambert system is LCC. OCRS zones may use LCC, TM, or OM depending on the zone.',
    { lookupAuthority: 'ocrs', walkthrough: walk('Projections', 'LCC vs TM vs OM', ['OCRS zone type is in the handbook'], 'Assuming every Oregon zone is TM.') }),

  mcq('ORX-508', 'or5', ['or'], 3, 'Combined scale factor is:',
    'Grid scale factor × elevation (ellipsoid) factor',
    ['PDOP × HDOP', 'Geoid undulation only', 'Convergence angle only'],
    'CSF combines projection scale and height reduction.',
    { calcKind: 'csf', walkthrough: walk('CSF', 'CSF = grid scale × elevation factor', ['Elevation factor ≈ R/(R+h)'], 'Using orthometric height without converting to ellipsoid height when required.') }),

  // fill / calc drills
  fillQ('CALC-001', 't2', ['fs', 'ps'], 3, 'N 30° E, 500 ft. Latitude (ft, 2 decimals)?',
    '433.01',
    '500 × cos 30° = 433.0127 → 433.01 ft.',
    { calcKind: 'latdep', mathCheck: { kind: 'latdep', expected: 433.01, tolerance: 0.02 } }),

  fillQ('CALC-002', 't9', ['fs'], 3, 'R=500 ft, Δ=40°. Arc length L (ft, 2 decimals)?',
    round(c.L, 2).toFixed(2),
    `L = R Δ π/180 = ${round(c.L, 2)} ft.`,
    { calcKind: 'curve', mathCheck: { kind: 'curve', expected: round(c.L, 2), tolerance: 0.05 } }),

  fillQ('CALC-003', 'or1', ['or'], 4, 'Single proportion: record 1320 of 5280; measured total 5291.42. Restored distance (ft, 2 decimals)?',
    round(prop, 2).toFixed(2),
    `${round(prop, 2)} ft.`,
    { calcKind: 'proportion', mathCheck: { kind: 'proportion', expected: round(prop, 2), tolerance: 0.05 } }),
];
