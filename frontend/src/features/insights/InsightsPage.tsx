import { Link } from 'react-router-dom'
import { Badge, Bar, Card, Empty, Load, PageHeader, Person } from '@/components/ui'
import { Scatter } from '@/components/charts/Scatter'
import { Spread } from '@/components/charts/Bars'
import { useAll, useGet } from '@/lib/query'
import type { AtRisk, ClassInsight, CollegeSettings, StudentPoint } from '@/types'

export default function InsightsPage() {
  const risks = useAll<AtRisk>('/insights/at-risk/')
  const points = useAll<StudentPoint>('/insights/students/')
  const classes = useAll<ClassInsight>('/insights/classes/')
  const settings = useGet<CollegeSettings>('/settings/')
  return (
    <>
      <PageHeader title="Student insights" description="Who may need help, and which topics a class found hard. These are signals to start a conversation, not a judgement." />
      <div className="grid gap-5">
        <div className="grid items-start gap-6 xl:grid-cols-[1.45fr_1fr]">
          <Card title="Attendance and marks"><Load query={points}>{() => <Scatter points={points.items} minimum={settings.data?.attendanceMinimum} />}</Load></Card>
          <Card title="Students to check on">
            <Load query={risks}>
              {() => risks.items.length === 0 ? <Empty title="No one needs attention right now" /> : (
                <ul className="thin-scroll -mr-2 grid max-h-100 gap-4 overflow-y-auto pr-2">
                  {risks.items.map(item => (
                    <li key={item.studentId}>
                      <div className="flex items-center justify-between gap-3"><Link to={`/app/students/${item.studentId}`} className="min-w-0 hover:underline"><Person name={item.name} detail={item.section} /></Link><Badge tone={item.level === 'high' ? 'bad' : 'neutral'}>{item.level === 'high' ? 'Talk this week' : 'Keep an eye on'}</Badge></div>
                      <p className="mt-1 pl-11 text-sm">{item.reasons.join(', ')}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Load>
          </Card>
        </div>
        <section>
          <h2 className="mb-3 text-base">Topics by class</h2>
          <Load query={classes}>
            {() => (
              <ul className="grid gap-5 lg:grid-cols-2">
                {classes.items.filter(item => item.topics.length).map(item => (
                  <li key={item.classId} className="rounded-2xl border border-line bg-surface p-5">
                    <div className="mb-4 flex items-baseline justify-between gap-3"><Link to={`/app/classes/${item.classId}`} className="text-lg font-semibold text-ink hover:underline">{item.name}, {item.section}</Link><span className="whitespace-nowrap">Average {item.average}%</span></div>
                    <div className="grid items-end gap-6 sm:grid-cols-2">
                      <Spread counts={item.spread} />
                      <ul className="grid gap-3">{[...item.topics].sort((a, b) => a.average - b.average).slice(0, 4).map(topic => <li key={topic.title}><div className="mb-1 flex justify-between gap-2 text-sm"><span className="text-ink">{topic.title}</span><span>{topic.average}%</span></div><Bar value={topic.average} tone={topic.average < 65 ? 'warn' : 'accent'} label={topic.title} /></li>)}</ul>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Load>
        </section>
      </div>
    </>
  )
}
