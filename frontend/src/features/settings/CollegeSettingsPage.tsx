import { Button, Card, Load, PageHeader, SelectField, Switch, TextField } from '@/components/ui'
import { useGet, useSend } from '@/lib/query'
import type { CollegeSettings } from '@/types'

const scales = ['4.0 GPA', 'Percentage', 'Letter grades'].map(value => ({ value, label: value }))

export default function CollegeSettingsPage() {
  const query = useGet<CollegeSettings>('/settings/')
  const { send, pending, error } = useSend()
  const save = (values: Partial<CollegeSettings>) => void send('PATCH', '/settings/', values, 'Settings saved')
  return (
    <>
      <PageHeader title="College settings" />
      <Load query={query}>
        {data => (
          <div className="grid max-w-3xl gap-5">
            <Card title="College">
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={event => {
                event.preventDefault()
                const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
                save({ ...values, attendanceMinimum: Number(values.attendanceMinimum), passMark: Number(values.passMark) })
              }}>
                <TextField label="College name" name="collegeName" required defaultValue={data.collegeName} className="sm:col-span-2" error={error?.fields.collegeName} />
                <TextField label="Short code" name="shortCode" required defaultValue={data.shortCode} />
                <TextField label="Address" name="address" defaultValue={data.address} />
                <TextField label="Minimum attendance (%)" name="attendanceMinimum" type="number" min={0} max={99} required defaultValue={data.attendanceMinimum} hint="Below this, a student can’t sit the final exam." />
                <TextField label="Pass mark (%)" name="passMark" type="number" min={0} max={100} required defaultValue={data.passMark} />
                <SelectField label="Grading scale" name="gradingScale" defaultValue={data.gradingScale} options={scales} />
                <Button type="submit" disabled={pending} className="justify-self-start sm:col-span-2">Save settings</Button>
              </form>
            </Card>
            <Card title="Access">
              <div className="divide-y divide-line">
                <Switch label="Allow sign-up" hint="New accounts still need your approval." checked={data.allowSignup} onChange={allowSignup => save({ allowSignup })} />
                <Switch label="AI study help for students" hint="Chat, quizzes, flashcards and summaries made from notes. Notes and the learning path stay on." checked={data.aiStudyHelp} onChange={aiStudyHelp => save({ aiStudyHelp })} />
              </div>
            </Card>
          </div>
        )}
      </Load>
    </>
  )
}
