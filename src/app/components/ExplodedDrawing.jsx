import React from 'react';

// Plate side tints exist only inside this drawing; every other colour is a token.
const SIDE_LIGHT = '#C9D2F2';
const SIDE_DARK = '#96A6E0';
const LIT_SIDE_LIGHT = '#EBC200';
const LIT_SIDE_DARK = '#BD9C00';

// A flattened isometric plate, so each face stays readable between its
// neighbours. Width W runs down-right, depth D runs down-left.
const W = 250;
const D = 148;
const OX = 168;
const SX = 0.93;
const SY = 0.36;
const iso = (x, y) => [OX + (x - y) * SX, (x + y) * SY];
const points = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const drop = ([x, y], t) => [x, y + t];
const BACK = iso(0, 0);
const RIGHT = iso(W, 0);
const FRONT = iso(W, D);
const LEFT = iso(0, D);
// Plate content is designed on a 250 x 170 sheet, then projected onto the face.
const FLAT = `matrix(${SX} ${SY} ${-SX} ${SY} ${OX} 0) scale(1 ${D / 170})`;

export const PARTS = [
  { name: 'The screen', note: 'French, English, Arabic' },
  { name: 'The API', note: 'FastAPI' },
  { name: 'The database', note: 'MongoDB' },
  { name: 'The scrapers', note: 'Scheduled, with retries' },
  { name: 'The sources', note: '14 banks, BCT, La Poste' },
  { name: 'The server', note: 'OVH VPS, Docker' },
];

export const Balloon = ({ n }) => (
  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-signal text-sm font-extrabold text-ink">
    {n}
  </span>
);

// Small screens have no printed labels on the drawing, so it gets a key.
export const PartsKey = ({ className = '' }) => (
  <ol
    className={`grid grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))] gap-x-4 gap-y-3 text-sm lg:hidden ${className}`}
    aria-label="Parts of Fig. 1">
    {PARTS.map((part, i) => (
      <li key={part.name} className="flex items-start gap-2">
        <Balloon n={i + 1} />
        <span>
          <span className="block font-bold">{part.name}</span>
          {part.note}
        </span>
      </li>
    ))}
  </ol>
);

export const Caption = ({ className = '' }) => (
  <figcaption className={`text-sm ${className}`}>
    <strong className="font-extrabold">Fig. 1</strong> Sarrafli, a system of mine, taken apart. It is live at{' '}
    <a href="https://sarrafli.net/" target="_blank" rel="noopener" className="font-bold underline">
      sarrafli.net
    </a>
    .
  </figcaption>
);

// Distance between layers: apart, closed on the cover, and on small screens.
const OPEN = 118;
const SHUT = 84;
const COMPACT = 66;

const line = { className: 'fill-none stroke-ink', strokeWidth: 3, strokeLinecap: 'round' };

const Api = () => (
  <g {...line}>
    {[45, 85, 125].map((y) => (
      <g key={y}>
        <path d={`M45 ${y}H190`} />
        <path d={`M178 ${y - 9}l14 9-14 9`} />
        <circle cx="38" cy={y} r="7" className="fill-cobalt" />
      </g>
    ))}
  </g>
);

const Database = () => (
  <g {...line}>
    {[55, 125, 195].map((x) =>
      [52, 118].map((y) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="26" />
          <circle cx={x} cy={y} r="9" className="fill-cobalt" />
        </g>
      ))
    )}
  </g>
);

const Scrapers = ({ retrying }) => (
  <g {...line}>
    <circle cx="82" cy="85" r="48" />
    <path d="M82 55v30l22 14" />
    <g className={retrying ? 'spin-retry' : undefined}>
      <path d="M154 85a30 30 0 0 1 52-20" strokeWidth="7" />
      <path d="M214 85a30 30 0 0 1-52 20" strokeWidth="7" />
      <path d="M212 50v20h-20M156 120v-20h20" strokeWidth="5" />
    </g>
  </g>
);

// Sixteen sources: 14 banks, then the two institutions (BCT, La Poste) filled in.
const Sources = ({ broken }) => (
  <g>
    {Array.from({ length: 16 }, (_, i) => {
      const x = 35 + (i % 4) * 50;
      const y = 13 + Math.floor(i / 4) * 38;
      const isBroken = broken && i === 12; // front row, never hidden by the layer above
      return (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width="30"
            height="30"
            className={`stroke-ink ${isBroken ? 'fill-signal' : i >= 14 ? 'fill-cobalt' : 'fill-paper'}`}
            strokeWidth="2.5"
          />
          {isBroken && <path d={`M${x + 7} ${y + 7}l16 16M${x + 23} ${y + 7}l-16 16`} {...line} strokeWidth="4" />}
        </g>
      );
    })}
  </g>
);

const Server = () => (
  <g {...line}>
    <rect x="28" y="28" width="194" height="114" />
    {[52, 70, 88, 106].map((y) => (
      <path key={y} d={`M46 ${y}h92`} />
    ))}
    <circle cx="190" cy="118" r="9" className="fill-cobalt" />
  </g>
);

const Envelope = () => (
  <g className="pop-in">
    <rect x="-6" y="0" width="96" height="62" className="fill-paper stroke-ink" strokeWidth="2.5" />
    <path d="M-6 0l48 34L90 0" {...line} strokeWidth="2.5" />
    <path d="M90-26l24 42H66Z" className="fill-signal stroke-ink" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M90-10v11m0 7v.5" {...line} />
  </g>
);

/**
 * Fig. 1: Sarrafli taken apart.
 * `lit` lists the part indexes being explained; `fault` is the failure
 * walkthrough stage (-1 at rest). `compact` is the pinned small-screen cut,
 * with bigger balloons and no printed labels.
 */
const ExplodedDrawing = ({ open, compact = false, lit = [], fault = -1, className = '' }) => {
  const full = compact ? COMPACT : OPEN;
  const gap = compact ? COMPACT : open ? OPEN : SHUT;
  const base = 6 + (5 * (full - gap)) / 2;
  const height = 6 + (W + D) * SY + 28 + 5 * full + 8;
  const radius = compact ? 30 : 16;

  return (
    <svg
      viewBox={`0 0 ${compact ? 504 : 470} ${Math.round(height)}`}
      overflow="visible"
      role="img"
      aria-label={`Exploded drawing of Sarrafli in six layers: ${PARTS.map((p) => `${p.name}, ${p.note}`).join('; ')}`}
      className={className}>
      {PARTS.map((_, n) => {
        const i = PARTS.length - 1 - n; // paint from the bottom up
        const part = PARTS[i];
        const thickness = i === 5 ? 28 : 12;
        const isLit = lit.includes(i);
        return (
          <g
            key={part.name}
            className="layer"
            style={{
              transform: `translateY(${base + i * gap}px)`,
              // Where the cover's entrance starts: half closed, the server already in place.
              '--from': `translateY(${base + i * gap + ((5 - i) * gap) / 2}px)`,
            }}>
            {/* Assembly lines: where this layer's outer corners drop onto the next. */}
            {i < 5 &&
              [LEFT, RIGHT].map(([x, y]) => {
                const d = `M${x.toFixed(1)} ${y.toFixed(1)}v${gap}`;
                return (
                  <path key={x} d={d} className="guide stroke-paper" style={{ d: `path('${d}')` }} strokeWidth="1.5" strokeDasharray="5 5" />
                );
              })}
            <g className="stroke-ink" strokeWidth="2" strokeLinejoin="round">
              <polygon className="layer-face" points={points([LEFT, FRONT, drop(FRONT, thickness), drop(LEFT, thickness)])} fill={isLit ? LIT_SIDE_LIGHT : SIDE_LIGHT} />
              <polygon className="layer-face" points={points([FRONT, RIGHT, drop(RIGHT, thickness), drop(FRONT, thickness)])} fill={isLit ? LIT_SIDE_DARK : SIDE_DARK} />
              <polygon className={`layer-face ${isLit ? 'fill-signal' : 'fill-paper'}`} points={points([BACK, RIGHT, FRONT, LEFT])} />
            </g>
            <g transform={FLAT}>
              {i === 0 && (
                <image
                  // The same optimized file the Fig. 2 card loads, not the full screenshot.
                  href="/_next/image?url=%2Fimages%2Fprojects%2F3.png&w=750&q=75"
                  x="10"
                  y="10"
                  width="230"
                  height="150"
                  preserveAspectRatio="xMidYMin slice"
                />
              )}
              {i === 1 && <Api />}
              {i === 2 && <Database />}
              {i === 3 && <Scrapers retrying={fault === 2} />}
              {i === 4 && <Sources broken={fault >= 0} />}
              {i === 5 && <Server />}
            </g>

            {/* Callout: leader line, numbered balloon, label */}
            <g className="callout">
              <path d={`M${RIGHT[0] + 4} ${RIGHT[1]}H440`} className="stroke-paper" strokeWidth="1.5" />
              <circle cx={RIGHT[0] + 4} cy={RIGHT[1]} r="3.5" className="fill-paper" />
              <circle cx={440 + radius} cy={RIGHT[1]} r={radius} className="fill-signal stroke-ink" strokeWidth="2" />
              <text
                x={440 + radius}
                y={RIGHT[1] + radius * 0.38}
                textAnchor="middle"
                fontSize={radius * 1.12}
                fontWeight="800"
                className="fill-ink">
                {i + 1}
              </text>
              {!compact && (
                <g className="fill-paper">
                  <text x="482" y={RIGHT[1] - 3} fontSize="22" fontWeight="750" className="fig-name">
                    {part.name}
                  </text>
                  <text x="482" y={RIGHT[1] + 20} fontSize="18" className="fig-note">
                    {part.note}
                  </text>
                </g>
              )}
            </g>
          </g>
        );
      })}

      {fault >= 3 && (
        <g transform={`translate(-30 ${base + 3 * gap + 96}) scale(0.9)`}>
          <Envelope />
        </g>
      )}
    </svg>
  );
};

export default ExplodedDrawing;
