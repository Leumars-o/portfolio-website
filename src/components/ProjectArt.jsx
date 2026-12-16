import { BrandIcon } from './ui/Icon';

// Line illustrations for each project. Elements with .draw-in are drawn on
// with DrawSVG when the card scrolls in (see Projects.jsx).
const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

// Deterministic candle data: [open, close, high, low] on a 0..100 scale.
const CANDLES = [
  [40, 52, 58, 36], [52, 47, 56, 42], [47, 60, 64, 45], [60, 56, 66, 50],
  [56, 68, 72, 53], [68, 63, 70, 58], [63, 74, 80, 61], [74, 70, 78, 64],
  [70, 82, 86, 68], [82, 78, 88, 74], [78, 90, 94, 76], [90, 86, 95, 82],
];

function Trading() {
  const x0 = 40;
  const step = 26;
  const y = (v) => 270 - v * 2.2;
  const trend = CANDLES.map(([, c], i) => `${x0 + i * step + 7},${y(c) - 18}`).join(' ');
  return (
    <svg viewBox="0 0 400 320" className="draw h-full w-full" {...common}>
      <line className="draw-in" x1="30" y1="285" x2="380" y2="285" />
      <line className="draw-in" x1="30" y1="40" x2="30" y2="285" />
      {CANDLES.map(([o, c, h, l], i) => {
        const x = x0 + i * step;
        const up = c > o;
        return (
          <g key={i}>
            <line className="draw-in" x1={x + 7} y1={y(h)} x2={x + 7} y2={y(l)} />
            <rect
              className="draw-in"
              x={x}
              y={y(Math.max(o, c))}
              width="14"
              height={Math.max(4, Math.abs(c - o) * 2.2)}
              fill={up ? 'currentColor' : 'none'}
              fillOpacity={up ? 0.85 : 0}
            />
          </g>
        );
      })}
      <polyline className="draw-in" points={trend} strokeWidth="2.5" strokeDasharray="0" />
      {/* paper plane (Telegram) */}
      <g transform="translate(300 40)">
        <path className="draw-in" d="M0 22 L56 0 L44 52 L26 36 Z M26 36 L56 0 M26 36 L22 52 L32 40" />
      </g>
      <g fontFamily="Geist Mono, monospace" fontSize="11" fill="currentColor" stroke="none">
        <text x="40" y="34">BTC / USDT · 4H</text>
        <rect x="318" y="218" width="54" height="22" rx="11" fill="currentColor" />
        <text x="332" y="233" fill="#d9e4c3">BUY</text>
      </g>
    </svg>
  );
}

function Pipeline() {
  const boxes = [
    { x: 40, y: 60, label: 'ASR' },
    { x: 230, y: 60, label: 'NLU' },
    { x: 230, y: 190, label: 'DIALOG' },
    { x: 40, y: 190, label: 'TTS' },
  ];
  return (
    <svg viewBox="0 0 400 320" className="draw h-full w-full" {...common}>
      {/* audio in */}
      <g transform="translate(40 18)">
        {Array.from({ length: 22 }, (_, i) => (
          <rect
            key={i}
            className="wave-bar"
            x={i * 6}
            y="0"
            width="2.5"
            height="24"
            rx="1.25"
            fill="currentColor"
            stroke="none"
            style={{ animationDelay: `${(i % 7) * -0.15}s` }}
          />
        ))}
      </g>
      {boxes.map((b) => (
        <g key={b.label}>
          <rect className="draw-in" x={b.x} y={b.y} width="130" height="70" rx="6" />
          <text
            x={b.x + 65}
            y={b.y + 41}
            textAnchor="middle"
            fontFamily="Geist Mono, monospace"
            fontSize="13"
            letterSpacing="1.5"
            fill="currentColor"
            stroke="none">
            {b.label}
          </text>
        </g>
      ))}
      <path className="flow" d="M170 95 H230" />
      <path className="flow" d="M295 130 V190" />
      <path className="flow" d="M230 225 H170" />
      <path className="flow" d="M105 260 V295 H330" />
      {/* speaker */}
      <path className="draw-in" d="M336 283 h8 l10 -8 v28 l-10 -8 h-8 Z M362 281 q8 8 0 16 M370 275 q16 14 0 28" />
      <g fontFamily="Geist Mono, monospace" fontSize="10" fill="currentColor" stroke="none" opacity="0.7">
        <text x="182" y="88">text</text>
        <text x="302" y="165">intent</text>
        <text x="180" y="218">reply</text>
      </g>
    </svg>
  );
}

function Matching() {
  const people = [50, 105, 160, 215, 270];
  const jobs = [70, 135, 200, 255];
  const links = [
    [0, 1, true], [1, 0, false], [1, 2, true], [2, 0, true], [3, 3, true], [4, 2, false], [4, 3, false],
  ];
  return (
    <svg viewBox="0 0 400 320" className="draw h-full w-full" {...common}>
      {links.map(([p, j, strong], i) => (
        <path
          key={i}
          className={strong ? 'draw-in' : 'flow'}
          d={`M88 ${people[p]} C200 ${people[p]} 200 ${jobs[j]} 300 ${jobs[j]}`}
          strokeWidth={strong ? 2 : 1}
          opacity={strong ? 1 : 0.55}
        />
      ))}
      {people.map((y, i) => (
        <g key={i} transform={`translate(60 ${y})`}>
          <circle className="draw-in" r="22" fill="currentColor" fillOpacity="0.08" />
          <circle className="draw-in" cy="-6" r="6" />
          <path className="draw-in" d="M-11 13 q11 -14 22 0" />
        </g>
      ))}
      {jobs.map((y, i) => (
        <g key={i} transform={`translate(300 ${y - 20})`}>
          <rect className="draw-in" width="70" height="40" rx="6" fill="currentColor" fillOpacity="0.08" />
          <line className="draw-in" x1="12" y1="15" x2="52" y2="15" />
          <line className="draw-in" x1="12" y1="25" x2="38" y2="25" />
        </g>
      ))}
      <g fontFamily="Geist Mono, monospace" fontSize="11" fill="currentColor" stroke="none">
        <rect x="160" y="8" width="84" height="24" rx="12" fill="currentColor" />
        <text x="174" y="24" fill="#cde3d6">MATCH 92%</text>
      </g>
    </svg>
  );
}

function GithubArt() {
  // Contribution-style grid with a fixed pattern.
  const cells = [];
  for (let c = 0; c < 18; c++) {
    for (let r = 0; r < 7; r++) {
      const v = ((c * 7 + r) * 37) % 11;
      cells.push({ c, r, o: v > 7 ? 1 : v > 4 ? 0.55 : v > 2 ? 0.25 : 0.1 });
    }
  }
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-8">
      <BrandIcon name="github" className="h-24 w-24 md:h-32 md:w-32" />
      <svg viewBox="0 0 18 7" className="w-[85%]" aria-hidden="true">
        {cells.map(({ c, r, o }) => (
          <rect key={`${c}-${r}`} x={c + 0.12} y={r + 0.12} width="0.76" height="0.76" rx="0.15" fill="currentColor" opacity={o} />
        ))}
      </svg>
    </div>
  );
}

const ART = { trading: Trading, pipeline: Pipeline, matching: Matching, github: GithubArt };

export default function ProjectArt({ type }) {
  const Art = ART[type];
  return Art ? <Art /> : null;
}
