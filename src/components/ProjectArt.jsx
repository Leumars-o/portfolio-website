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


function Copilot() {
  // Laptop (call + screen) -> encrypted link -> phone with a streaming answer.
  return (
    <svg viewBox="0 0 400 320" className="draw h-full w-full" {...common}>
      {/* laptop */}
      <rect className="draw-in" x="20" y="70" width="210" height="135" rx="8" />
      <path className="draw-in" d="M5 220 H245 l-12 14 H17 Z" />
      {/* call tiles on screen */}
      <rect className="draw-in" x="34" y="84" width="88" height="56" rx="4" />
      <rect className="draw-in" x="128" y="84" width="88" height="56" rx="4" />
      <circle className="draw-in" cx="78" cy="106" r="10" />
      <path className="draw-in" d="M62 136 q16 -16 32 0" />
      <circle className="draw-in" cx="172" cy="106" r="10" />
      <path className="draw-in" d="M156 136 q16 -16 32 0" />
      {/* live transcript waveform */}
      <g transform="translate(36 158)">
        {Array.from({ length: 28 }, (_, i) => (
          <rect key={i} className="wave-bar" x={i * 6.4} y="0" width="2.5" height="26" rx="1.25" fill="currentColor" stroke="none" style={{ animationDelay: `${(i % 9) * -0.12}s` }} />
        ))}
      </g>
      {/* encrypted relay */}
      <path className="flow" d="M245 140 C275 140 278 120 300 120" />
      <g transform="translate(258 110)">
        <rect className="draw-in" x="0" y="6" width="14" height="11" rx="2" />
        <path className="draw-in" d="M3 6 v-3 a4 4 0 0 1 8 0 v3" />
      </g>
      {/* phone */}
      <rect className="draw-in" x="300" y="40" width="84" height="170" rx="14" />
      <line className="draw-in" x1="332" y1="52" x2="352" y2="52" />
      <g fill="currentColor" stroke="none">
        <rect x="312" y="74" width="52" height="5" rx="2.5" opacity="0.9" />
        <rect x="312" y="86" width="60" height="5" rx="2.5" opacity="0.9" />
        <rect x="312" y="98" width="44" height="5" rx="2.5" opacity="0.9" />
        <rect x="312" y="116" width="58" height="5" rx="2.5" opacity="0.5" />
        <rect x="312" y="128" width="36" height="5" rx="2.5" opacity="0.5" />
        <rect className="caret" x="351" y="127" width="2" height="8" />
      </g>
      <g fontFamily="Geist Mono, monospace" fontSize="10" fill="currentColor" stroke="none">
        <text x="20" y="58">LIVE CALL · SCREEN + AUDIO</text>
        <text x="300" y="232">&lt; 1.5 s</text>
        <text x="300" y="246" fontSize="9" opacity="0.6">to first word</text>
      </g>
    </svg>
  );
}

function O2C() {
  // Store -> inbox -> outbox -> ERP / CRM / carrier, with a retry loop and a ledger.
  const box = (x, y, w, label) => (
    <g key={label}>
      <rect className="draw-in" x={x} y={y} width={w} height="38" rx="5" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="11" letterSpacing="1" fill="currentColor" stroke="none">
        {label}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 400 320" className="draw h-full w-full" {...common}>
      {box(16, 40, 80, 'STORE')}
      {box(16, 100, 80, 'STRIPE')}
      {box(140, 70, 90, 'INBOX')}
      {box(140, 160, 90, 'OUTBOX')}
      {box(290, 110, 94, 'ERP')}
      {box(290, 170, 94, 'CRM')}
      {box(290, 230, 94, 'CARRIER')}
      <path className="flow" d="M96 59 C118 59 118 89 140 89" />
      <path className="flow" d="M96 119 C118 119 118 89 140 89" />
      <path className="flow" d="M185 108 V160" />
      <path className="flow" d="M230 179 C262 179 262 129 290 129" />
      <path className="flow" d="M230 179 H290" />
      <path className="flow" d="M230 179 C262 179 262 249 290 249" />
      {/* retry loop */}
      <path className="draw-in" d="M160 198 C150 236 220 236 210 198" />
      <path className="draw-in" d="M206 204 l4 -6 l5 5" />
      <text x="164" y="252" fontFamily="Geist Mono, monospace" fontSize="9.5" fill="currentColor" stroke="none" opacity="0.7">retry · backoff</text>
      {/* append-only ledger */}
      <g transform="translate(16 190)">
        <rect className="draw-in" width="92" height="88" rx="5" />
        {[0, 1, 2, 3].map((r) => (
          <line key={r} className="draw-in" x1="10" y1={34 + r * 14} x2={r === 3 ? 56 : 82} y2={34 + r * 14} />
        ))}
        <text x="10" y="20" fontFamily="Geist Mono, monospace" fontSize="10" fill="currentColor" stroke="none">LEDGER</text>
      </g>
      <g fontFamily="Geist Mono, monospace" fontSize="9.5" fill="currentColor" stroke="none">
        <rect x="290" y="40" width="94" height="22" rx="11" fill="currentColor" />
        <text x="302" y="55" fill="#d4e2ee">RECONCILED</text>
      </g>
    </svg>
  );
}

function Invoice() {
  // Invoice with a partial-payment bar, anchored to a chain of blocks.
  return (
    <svg viewBox="0 0 400 320" className="draw h-full w-full" {...common}>
      <path className="draw-in" d="M110 24 H270 l24 24 V250 H110 Z" />
      <path className="draw-in" d="M270 24 V48 H294" />
      <g fontFamily="Geist Mono, monospace" fill="currentColor" stroke="none">
        <text x="128" y="62" fontSize="13" letterSpacing="1.5">INVOICE #0042</text>
        <text x="128" y="84" fontSize="10" opacity="0.7">type: flexible</text>
        <text x="128" y="186" fontSize="10" opacity="0.7">paid 1,250 / 2,000 STX</text>
        <text x="128" y="232" fontSize="16">2,000 STX</text>
      </g>
      {[106, 124, 142].map((y, i) => (
        <line key={y} className="draw-in" x1="128" y1={y} x2={i === 2 ? 220 : 276} y2={y} />
      ))}
      <rect className="draw-in" x="128" y="196" width="148" height="10" rx="5" />
      <rect x="128" y="196" width="92" height="10" rx="5" fill="currentColor" stroke="none" />
      {/* chain of blocks */}
      {[24, 112, 200, 288].map((x, i) => (
        <g key={x}>
          <rect className="draw-in" x={x} y="270" width="64" height="34" rx="4" fill="currentColor" fillOpacity={i === 2 ? 0.85 : 0.06} />
          {i < 3 && <line className="draw-in" x1={x + 64} y1="287" x2={x + 88} y2="287" />}
        </g>
      ))}
      <path className="flow" d="M202 250 V270" />
    </svg>
  );
}

const ART = {
  trading: Trading,
  pipeline: Pipeline,
  matching: Matching,
  github: GithubArt,
  copilot: Copilot,
  o2c: O2C,
  invoice: Invoice,
};

export default function ProjectArt({ type }) {
  const Art = ART[type];
  return Art ? <Art /> : null;
}
