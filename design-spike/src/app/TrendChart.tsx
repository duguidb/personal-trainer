import { useState } from 'react'

// One series, weekly points. Line in the library's accent colour; text in text colours.
// Invented data.
const points = [
  { week: 'W39', v: 83.1 },
  { week: 'W40', v: 83.0 },
  { week: 'W41', v: 82.7 },
  { week: 'W42', v: 82.8 },
  { week: 'W43', v: 82.4 },
  { week: 'W44', v: 82.5 },
  { week: 'W45', v: 82.1 },
  { week: 'W46', v: 82.2 },
  { week: 'W47', v: 81.9 },
  { week: 'W48', v: 81.8 },
  { week: 'W49', v: 81.7 },
  { week: 'W50', v: 81.4 },
]

const W = 326
const H = 190
const pad = { l: 30, r: 40, t: 22, b: 22 }
const lo = 81
const hi = 83.5
const ticks = [81, 82, 83]

const x = (i: number) => pad.l + (i * (W - pad.l - pad.r)) / (points.length - 1)
const y = (v: number) => pad.t + ((hi - v) * (H - pad.t - pad.b)) / (hi - lo)

export function TrendChart() {
  const [hover, setHover] = useState<number | null>(null)
  const last = points.length - 1
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ')

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - box.left) / box.width) * W
    const i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * last)
    setHover(Math.max(0, Math.min(last, i)))
  }

  return (
    <div className="lb-chart">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Weight, weekly average in kilograms, weeks 39 to 50"
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setHover(null)}
        style={{ touchAction: 'pan-y' }}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--lb-border)" strokeWidth={1} />
            <text x={pad.l - 6} y={y(t) + 4} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {[0, 4, 8, last].map((i) => (
          <text key={i} x={x(i)} y={H - 4} textAnchor="middle">
            {points[i].week}
          </text>
        ))}
        {hover !== null && (
          <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="var(--lb-muted)" strokeWidth={1} />
        )}
        <path d={path} fill="none" stroke="var(--lb-text)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={x(last)} cy={y(points[last].v)} r={4.5} fill="var(--lb-accent)" stroke="var(--lb-text)" strokeWidth={2} />
        <text className="lb-chart-value" x={x(last) + 8} y={y(points[last].v) + 4}>
          {points[last].v}
        </text>
        {hover !== null && hover !== last && (
          <circle cx={x(hover)} cy={y(points[hover].v)} r={4.5} fill="var(--lb-accent)" stroke="var(--lb-text)" strokeWidth={2} />
        )}
      </svg>
      {hover !== null && (
        <div className="lb-tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          {points[hover].week} · {points[hover].v} kg
        </div>
      )}
    </div>
  )
}
