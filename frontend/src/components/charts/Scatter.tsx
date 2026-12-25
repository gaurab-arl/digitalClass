import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { StudentPoint } from '@/types'

const W = 620, H = 300, L = 42, B = 40

/** Attendance against marks. Students low on either one stand out in the shaded area. */
export function Scatter({ points, minimum = 75, passing = 60 }: { points: StudentPoint[]; minimum?: number; passing?: number }) {
  const [active, setActive] = useState<StudentPoint | null>(null)
  const navigate = useNavigate()
  const x = (value: number) => L + ((Math.max(50, value) - 50) / 50) * (W - L - 22)
  const y = (value: number) => H - B - ((Math.max(30, value) - 30) / 70) * (H - B - 12)
  const low = (point: StudentPoint) => point.attendance < minimum || point.average < passing
  return (
    <figure>
      <div className="relative mx-auto max-w-3xl">
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-3xl" role="img" aria-label={`Attendance and average mark for ${points.length} students. ${points.filter(low).length} are low on one or both.`}>
          <rect x={L} y={12} width={x(minimum) - L} height={H - B - 12} fill="var(--c2)" opacity="0.09" />
          <rect x={x(minimum)} y={y(passing)} width={W - 12 - x(minimum)} height={H - B - y(passing)} fill="var(--c2)" opacity="0.09" />
          {[50, 60, 70, 80, 90, 100].map(value => <text key={value} x={x(value)} y={H - B + 18} textAnchor="middle" className="fill-muted text-[12px]">{value}%</text>)}
          {[40, 60, 80, 100].map(value => <g key={value}><line x1={L} x2={W - 12} y1={y(value)} y2={y(value)} className="stroke-line" /><text x={L - 8} y={y(value) + 4} textAnchor="end" className="fill-muted text-[12px]">{value}</text></g>)}
          <text x={(W + L) / 2} y={H - 4} textAnchor="middle" className="fill-body text-[13px] font-semibold">Attendance</text>
          <text x={L + 6} y={26} className="fill-body text-[13px] font-semibold">Average mark</text>
          {points.map(point => (
            <g key={point.studentId} className="cursor-pointer" onPointerEnter={() => setActive(point)} onPointerLeave={() => setActive(null)} onClick={() => navigate(`/app/students/${point.studentId}`)}>
              <circle cx={x(point.attendance)} cy={y(point.average)} r="14" fill="transparent" />
              <circle cx={x(point.attendance)} cy={y(point.average)} r={active === point ? 8 : 5.5} fill={low(point) ? 'var(--c2)' : 'var(--c1)'} className="stroke-surface" strokeWidth="2" />
            </g>
          ))}
        </svg>
        {active && <p className="pointer-events-none absolute rounded-xl bg-night px-3 py-2 text-sm whitespace-nowrap text-white" style={{ left: `${(x(active.attendance) / W) * 100}%`, top: `${(y(active.average) / H) * 100}%`, transform: `translate(${active.attendance > 80 ? '-105%' : '12px'}, -50%)` }}><b>{active.name}</b><br />{active.attendance}% present, {active.average}% average</p>}
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 text-sm"><span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-c1" /> On track</span><span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-c2" /> Below {minimum}% attendance or {passing}% marks</span></figcaption>
    </figure>
  )
}
