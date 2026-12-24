import type { BrassCap as Cap } from '../types';

const C = 150;
const LEADING = 25;
/** Advance of one 17px JetBrains Mono character. */
const CHAR = 10.2;
const COMPASS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];

interface Mark { text: string; x: number; y: number }

function layout(cap: Cap): Mark[] {
  const down = (lines: string[] | undefined, x: number, top: number) => (lines ?? []).map((text, i) => ({ text, x, y: top + i * LEADING }));
  const up = (lines: string[] | undefined, x: number, bottom: number) => down(lines, x, bottom - ((lines?.length ?? 1) - 1) * LEADING);
  return [
    ...down(cap.north, C, 44),
    ...up(cap.nw, 92, 118),
    ...up(cap.ne, 208, 118),
    ...(cap.west ? [{ text: cap.west, x: 58, y: C }] : []),
    ...up(cap.center, C, C + (((cap.center?.length ?? 1) - 1) * LEADING) / 2),
    ...(cap.east ? [{ text: cap.east, x: 236, y: C }] : []),
    ...down(cap.sw, 92, 182),
    ...down(cap.se, 208, 182),
    ...(cap.sw || cap.se ? up(cap.south, C, 234) : down(cap.south, C, 194)),
    { text: cap.year, x: C, y: 262 },
  ];
}

/** SVG collapses repeated spaces, so township and range are parted with hard ones. */
const spaced = (text: string) => text.replace(/([NS]) R /, '$1\u00a0\u00a0R ');

/** The marks and where they sit, never what they mean. */
function describe(cap: Cap): string {
  const places: [string, string[] | undefined][] = [
    ['North', cap.north], ['northwest', cap.nw], ['northeast', cap.ne], ['west', cap.west ? [cap.west] : undefined], ['center', cap.center],
    ['east', cap.east ? [cap.east] : undefined], ['southwest', cap.sw], ['southeast', cap.se], ['south', [...(cap.south ?? []), cap.year]],
  ];
  const marks = places.filter(([, lines]) => lines?.length).map(([place, lines]) => `${place}: ${lines!.join(', ')}`);
  if (cap.arrow) marks.push(`arrow pointing ${COMPASS[Math.round(cap.arrow.azimuth / 45) % 8]}${cap.arrow.label ? `, stamped ${cap.arrow.label}` : ''}`);
  return `Survey cap. ${marks.join('; ')}.`;
}

export function BrassCap({ cap }: { cap: Cap }) {
  return (
    <figure className="cap">
      <svg viewBox="0 0 300 300" role="img" aria-label={describe(cap)}>
        <circle className="cap-rim" cx={C} cy={C} r="148" />
        <circle className="cap-face" cx={C} cy={C} r="138" />
        {cap.lines && <path className="cap-line" d="M24 150H276" />}
        {cap.lines === 'cross' && <path className="cap-line" d={`M150 ${cap.north && cap.north.length > 1 ? 86 : 62}V216`} />}
        {cap.lines === 'teeSouth' && <path className="cap-line" d="M150 150V194" />}
        {layout(cap).filter((mark) => mark.y === C).map(({ text, x }) => {
          const width = text.length * CHAR + 12;
          return <rect key={x} className="cap-gap" x={x - width / 2} y={C - 12} width={width} height="24" />;
        })}
        {layout(cap).map((mark) => <text key={`${mark.x}-${mark.y}`} x={mark.x} y={mark.y}>{spaced(mark.text)}</text>)}
        {cap.arrow && <Arrow {...cap.arrow} />}
      </svg>
      <figcaption>Read from the south side, north at the top.</figcaption>
    </figure>
  );
}

function Arrow({ azimuth, label }: { azimuth: number; label?: string }) {
  const rad = (azimuth * Math.PI) / 180;
  return (
    <>
      <path className="cap-arrow" d="M0 -26V-104M-9 -92L0 -104L9 -92" transform={`translate(${C} ${C}) rotate(${azimuth})`} />
      {label && <text x={C + 66 * Math.sin(rad) - 44 * Math.abs(Math.cos(rad))} y={C - 66 * Math.cos(rad) + 14 * Math.abs(Math.sin(rad))}>{label}</text>}
    </>
  );
}
