import { useState } from 'react'
import { Printer } from 'lucide-react'
import { Button, Card, SelectField } from '@/components/ui'
import { useSend } from '@/lib/query'
import type { LessonPlan } from '@/types'
import MaterialField from './MaterialField'

export default function LessonTool({ text, onText }: { text: string; onText: (text: string) => void }) {
  const [minutes, setMinutes] = useState('60')
  const [plan, setPlan] = useState<LessonPlan | null>(null)
  const { send, pending, error } = useSend()
  let clock = 0
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card className="no-print">
        <form className="grid gap-4" onSubmit={async event => { event.preventDefault(); const made = await send<LessonPlan>('POST', '/assistant/lesson-plan/', { text, minutes: Number(minutes) }); if (made) setPlan(made) }}>
          <MaterialField text={text} onText={onText} error={error?.fields.text} />
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SelectField label="Class length" value={minutes} onChange={event => setMinutes(event.target.value)} options={['45', '60', '90'].map(value => ({ value, label: `${value} minutes` }))} />
            <Button type="submit" disabled={pending || !text.trim()}>{pending ? 'Planning' : 'Plan the lesson'}</Button>
          </div>
        </form>
      </Card>
      {!plan ? (
        <div className="rounded-2xl border border-dashed border-line p-6"><h2>Your plan appears here</h2><p className="mt-1 max-w-[52ch] text-muted">Goals, timings and what to do in each part, built from your own material.</p></div>
      ) : (
        <Card title="Lesson plan" action={<Button variant="secondary" size="sm" className="no-print" onClick={() => window.print()}><Printer size={16} /> Print</Button>}>
          <h3 className="text-base">By the end, students can</h3>
          <ul className="mt-1 list-disc pl-5">{plan.goals.map(goal => <li key={goal}>{goal}</li>)}</ul>
          <ol className="mt-5 grid gap-5">
            {plan.blocks.map(block => {
              const from = clock
              clock += block.minutes
              return <li key={block.title} className="grid grid-cols-[84px_1fr] gap-4"><span className="font-medium text-ink tabular-nums">{from} to {clock}<span className="block font-sans text-[13px] font-normal text-muted">minutes</span></span><span><span className="block font-semibold text-ink">{block.title}</span>{block.detail}</span></li>
            })}
          </ol>
        </Card>
      )}
    </div>
  )
}
