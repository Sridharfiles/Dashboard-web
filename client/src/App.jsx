import { useEffect, useState } from 'react';
import './App.css';

// ── Theme Toggle ─────────────────────────────────────────────────────────────
function ThemeToggle({ dark, onToggle }) {
  return (
    <button className={`theme-toggle ${dark ? 'dark' : 'light'}`} onClick={onToggle} aria-label="Toggle theme">
      <span className="toggle-track">
        <span className="toggle-thumb">
          <span className="toggle-icon">{dark ? '🌙' : '☀️'}</span>
        </span>
      </span>
      <span className="toggle-label">{dark ? 'Dark' : 'Light'}</span>
    </button>
  );
}

// ── TICKETS ──────────────────────────────────────────────────────────────────
const BLUE_SHADES = [
  '#1e40af','#1d4ed8','#2563eb','#3b82f6','#60a5fa',
  '#93c5fd','#1a6ef5','#0ea5e9','#0284c7','#0369a1',
];

function TicketStepFill({ data, dark }) {
  if (data.length < 2) return null;
  const W = 520, H = 200, PL = 50, PR = 14, PT = 14, PB = 32;
  const cw = W - PL - PR, ch = H - PT - PB, baseline = PT + ch;
  const maxV = Math.max(...data.map(d => d.cost));
  const yScale = v => PT + ch - (v / (maxV || 1)) * ch;
  const n = data.length, GAP = 4, blockW = cw / n;
  const gc = dark ? '#ffffff14' : '#e2e8f0';
  const ac = dark ? '#ffffff20' : '#cbd5e1';
  const lc = dark ? '#64748b'   : '#94a3b8';
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => maxV * t);

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <defs>
        {BLUE_SHADES.map((c, i) => (
          <linearGradient key={i} id={`tg${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={c} stopOpacity="0.9" />
            <stop offset="100%" stopColor={c} stopOpacity="0.15" />
          </linearGradient>
        ))}
      </defs>
      {yTicks.map((v, i) => (
        <g key={i}>
          <line x1={PL} x2={W-PR} y1={yScale(v)} y2={yScale(v)} stroke={gc} strokeWidth="1" strokeDasharray="3 4" />
          <text x={PL-7} y={yScale(v)+4} textAnchor="end" fontSize="9" fill={lc}>{Math.round(v)}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const x = PL + i * blockW + GAP / 2;
        const w = blockW - GAP;
        const y = yScale(d.cost);
        const h = baseline - y;
        const c = BLUE_SHADES[i % BLUE_SHADES.length];
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill={`url(#tg${i % BLUE_SHADES.length})`} rx="3" />
            <rect x={x} y={y} width={w} height={2.5} fill={c} rx="2" />
          </g>
        );
      })}
      {data.map((d, i) => {
        if (i % Math.ceil(n / 7) !== 0) return null;
        return <text key={i} x={PL + i * blockW + blockW / 2} y={H - 5} textAnchor="middle" fontSize="8.5" fill={lc}>{d.due_date}</text>;
      })}
      <line x1={PL} x2={PL}   y1={PT}       y2={baseline} stroke={ac} />
      <line x1={PL} x2={W-PR} y1={baseline} y2={baseline} stroke={ac} />
    </svg>
  );
}

function Tickets({ dark, data }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Cost by Due Date</h2>
        <span className="badge badge-blue">{data.length} entries</span>
      </div>
      <TicketStepFill data={data} dark={dark} />
    </div>
  );
}

// ── PIPELINE ─────────────────────────────────────────────────────────────────
const C_RECV = '#3b82f6';
const C_PROC = '#f97316';

function PipelineStepFill({ rows, dark }) {
  if (!rows.length) return null;
  const groups = [];
  for (let i = 0; i < rows.length; i += 2) groups.push({ a: rows[i], b: rows[i + 1] });

  const maxV = Math.max(...rows.map(r => Number(r.count)));
  const W = 380, H = 200, PL = 44, PR = 12, PT = 14, PB = 42;
  const cw = W - PL - PR, ch = H - PT - PB, baseline = PT + ch;
  const yScale = v => PT + ch - (v / (maxV || 1)) * ch;
  const GG = 18, PG = 3;
  const gW = (cw - (groups.length - 1) * GG) / groups.length;
  const bW = (gW - PG) / 2;
  const gc = dark ? '#ffffff14' : '#e2e8f0';
  const ac = dark ? '#ffffff20' : '#cbd5e1';
  const lc = dark ? '#64748b'   : '#94a3b8';
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => maxV * t);

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="pgR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={C_RECV} stopOpacity="0.9" />
          <stop offset="100%" stopColor={C_RECV} stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="pgP" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={C_PROC} stopOpacity="0.9" />
          <stop offset="100%" stopColor={C_PROC} stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {yTicks.map((v, i) => (
        <g key={i}>
          <line x1={PL} x2={W-PR} y1={yScale(v)} y2={yScale(v)} stroke={gc} strokeWidth="1" strokeDasharray="3 4" />
          <text x={PL-7} y={yScale(v)+4} textAnchor="end" fontSize="9" fill={lc}>{Math.round(v)}</text>
        </g>
      ))}
      {groups.map((g, gi) => {
        const gx = PL + gi * (gW + GG);
        const aC = Number(g.a?.count || 0), bC = Number(g.b?.count || 0);
        return (
          <g key={gi}>
            <rect x={gx}        y={yScale(aC)} width={bW} height={baseline - yScale(aC)} fill="url(#pgR)" rx="3" />
            <rect x={gx}        y={yScale(aC)} width={bW} height={2.5}                   fill={C_RECV}     rx="2" />
            {g.b && <>
              <rect x={gx+bW+PG} y={yScale(bC)} width={bW} height={baseline - yScale(bC)} fill="url(#pgP)" rx="3" />
              <rect x={gx+bW+PG} y={yScale(bC)} width={bW} height={2.5}                   fill={C_PROC}     rx="2" />
            </>}
            <text x={gx + bW/2}       y={baseline+11} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={C_RECV}>R</text>
            {g.b && <text x={gx+bW+PG+bW/2} y={baseline+11} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={C_PROC}>P</text>}
            <text x={gx + gW/2} y={H-3} textAnchor="middle" fontSize="7.5" fill={lc}>S{gi+1}</text>
          </g>
        );
      })}
      <line x1={PL} x2={PL}   y1={PT}       y2={baseline} stroke={ac} />
      <line x1={PL} x2={W-PR} y1={baseline} y2={baseline} stroke={ac} />
    </svg>
  );
}

function Pipeline({ dark, rows }) {
  const total = rows.reduce((s, r) => s + Number(r.count), 0);
  return (
    <div className="card">
      <div className="card-header">
        <h2>Pipeline</h2>
        <span className="badge badge-orange">{total} total</span>
      </div>
      <div className="pipe-legend">
        <span className="pipe-leg-item"><span className="pipe-leg-dot" style={{ background: C_RECV }} />Received</span>
        <span className="pipe-leg-item"><span className="pipe-leg-dot" style={{ background: C_PROC }} />Processed</span>
      </div>
      <PipelineStepFill rows={rows} dark={dark} />
    </div>
  );
}

// ── QUOTES ────────────────────────────────────────────────────────────────────
const SEG_COLORS = [
  '#3b82f6','#f97316','#22c55e','#a855f7',
  '#ef4444','#06b6d4','#eab308','#ec4899',
];

function Quotes({ dark, data }) {
  const [hovered, setHovered] = useState(null);

  const total = data.reduce((s, q) => s + parseFloat(q.quote_amount), 0);

  // SVG pie dimensions
  const SIZE = 560, cx = SIZE / 2, cy = SIZE / 2, R = 250, rInner = 95;
  const GAP  = 0.018; // radians gap between segments
  let cum = -Math.PI / 2;

  const segments = data.map((q, i) => {
    const pct   = total > 0 ? parseFloat(q.quote_amount) / total : 0;
    const angle = pct * 2 * Math.PI - GAP;
    const sA = cum + GAP / 2;
    const eA = sA + angle;
    cum += pct * 2 * Math.PI;

    const large = angle > Math.PI ? 1 : 0;
    const color = SEG_COLORS[i % SEG_COLORS.length];

    // outer arc path
    const x1o = cx + R * Math.cos(sA),  y1o = cy + R * Math.sin(sA);
    const x2o = cx + R * Math.cos(eA),  y2o = cy + R * Math.sin(eA);
    const x1i = cx + rInner * Math.cos(eA), y1i = cy + rInner * Math.sin(eA);
    const x2i = cx + rInner * Math.cos(sA), y2i = cy + rInner * Math.sin(sA);
    const d = [
      `M${x1o} ${y1o}`,
      `A${R} ${R} 0 ${large} 1 ${x2o} ${y2o}`,
      `L${x1i} ${y1i}`,
      `A${rInner} ${rInner} 0 ${large} 0 ${x2i} ${y2i}`,
      'Z',
    ].join(' ');

    // text anchor: mid-angle, halfway between inner and outer radius
    const mid  = sA + angle / 2;
    const rMid = (R + rInner) / 2;
    const tx   = cx + rMid * Math.cos(mid);
    const ty   = cy + rMid * Math.sin(mid);

    return { d, color, tx, ty, pct: Math.round(pct * 100), q, mid };
  });

  const centerText  = dark ? '#f0f4f9' : '#0f172a';
  const centerSub   = '#94a3b8';
  const strokeColor = dark ? '#111c2e' : '#ffffff';

  return (
    <div className="card quotes-card">
      <div className="card-header">
        <h2>Quotes by Country</h2>
        <span className="badge badge-green">{data.length} countries</span>
      </div>
      <div className="pie-wrap">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ display: 'block', maxWidth: '100%' }}>
          <defs>
            {segments.map((s, i) => (
              <radialGradient key={i} id={`sg${i}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor={s.color} stopOpacity="1" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.75" />
              </radialGradient>
            ))}
          </defs>

          {/* segments */}
          {segments.map((s, i) => (
            <path
              key={i} d={s.d}
              fill={`url(#sg${i})`}
              stroke={strokeColor}
              strokeWidth="2"
              opacity={hovered === null || hovered === i ? 1 : 0.45}
              style={{ cursor: 'pointer', transition: 'opacity 0.2s, transform 0.2s', transformOrigin: `${cx}px ${cy}px` }}
              transform={hovered === i ? `scale(1.03)` : 'scale(1)'}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}

          {/* text labels inside each segment */}
          {segments.map((s, i) => {
            if (s.pct < 5) return null; // skip tiny segments
            return (
              <g key={i} style={{ pointerEvents: 'none' }}>
                <text
                  x={s.tx} y={s.ty - 7}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#fff"
                  style={{ textShadow: '0 1px 3px #0005' }}
                >
                  {s.q.country}
                </text>
                <text
                  x={s.tx} y={s.ty + 8}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#ffffffcc"
                >
                  {Number(s.q.quote_amount).toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* centre hole text */}
          <circle cx={cx} cy={cy} r={rInner} fill={dark ? '#111c2e' : '#ffffff'} />
          <text x={cx} y={cy - 10} textAnchor="middle" fontSize="11" fill={centerSub} fontWeight="500">
            {hovered !== null ? segments[hovered]?.q.country : 'Total'}
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" fontSize="15" fontWeight="800" fill={centerText}>
            {hovered !== null
              ? `${segments[hovered]?.pct}%`
              : Number(total).toLocaleString()}
          </text>
        </svg>
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark]         = useState(false);
  const [tickets, setTickets]   = useState([]);
  const [pipeline, setPipeline] = useState([]);
  const [quotes, setQuotes]     = useState([]);

  // Single SSE connection — server pushes on every DB change
  useEffect(() => {
    const es = new EventSource('/api/events');

    es.addEventListener('tickets', e => {
      const raw = JSON.parse(e.data);
      setTickets(raw.map(t => ({
        due_date: new Date(t.due_date).toLocaleDateString(),
        cost: parseFloat(t.cost),
      })));
    });

    es.addEventListener('pipeline', e => setPipeline(JSON.parse(e.data)));
    es.addEventListener('quotes',   e => setQuotes(JSON.parse(e.data)));

    es.onerror = () => es.close();
    return () => es.close();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="brand-dot" />
          <span className="brand-name">Analytics Dashboard</span>
        </div>
        <ThemeToggle dark={dark} onToggle={() => setDark(d => !d)} />
      </header>
      <main>
        <div className="top-row">
          <Tickets dark={dark} data={tickets} />
          <Pipeline dark={dark} rows={pipeline} />
        </div>
        <div className="bottom-row">
          <Quotes dark={dark} data={quotes} />
        </div>
      </main>
    </div>
  );
}
