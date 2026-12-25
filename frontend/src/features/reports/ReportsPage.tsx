import { useState } from 'react'
import { Download } from 'lucide-react'
import { Bar, Button, Card, Figures, Load, PageHeader, useToast } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { fetchAll } from '@/lib/api'
import { downloadCsv, heading, isoDay, money } from '@/lib/format'
import { useGet } from '@/lib/query'
import type { CollegeSummary } from '@/types'
import WeekChart from './WeekChart'

const reports = [
  { title: 'Student list', about: 'Contact details, section, GPA and attendance.', path: '/students/', columns: ['rollNo', 'fullName', 'email', 'program', 'section', 'attendanceRate', 'gpa', 'status'] },
  { title: 'Low attendance', about: 'Every student below the minimum, by class.', path: '/attendance/concerns/', columns: ['studentName', 'section', 'subject', 'rate', 'teacherName'] },
  { title: 'Exam routine', about: 'All exams with dates and halls.', path: '/exams/', columns: ['title', 'subject', 'section', 'date', 'start', 'end', 'room'] },
  { title: 'Syllabus coverage', about: 'Topics taught and papers approved.', path: '/syllabus/', columns: ['subject', 'section', 'teacherName', 'topicsDone', 'topicsTotal', 'paperApproved'] },
  { title: 'Fee collection', about: 'Billed, paid and due for each student.', path: '/fees/', columns: ['studentName', 'title', 'amount', 'paid', 'dueOn', 'status'], adminOnly: true },
]

export default function ReportsPage() {
  const { user } = useAuth()
  const query = useGet<CollegeSummary>('/reports/summary/')
  const [busy, setBusy] = useState('')
  const toast = useToast()

  async function download(report: (typeof reports)[number]) {
    setBusy(report.path)
    try {
      const rows = await fetchAll<Record<string, unknown>>(report.path)
      downloadCsv(`${report.title.toLowerCase().replaceAll(' ', '-')}-${isoDay()}.csv`, [report.columns.map(heading), ...rows.map(row => report.columns.map(key => String(row[key] ?? '')))])
    } catch {
      toast('The report didn’t download. Try again.', 'bad')
    } finally {
      setBusy('')
    }
  }

  return (
    <>
      <PageHeader title="Reports" />
      <Load query={query}>
        {data => {
          const largest = Math.max(...data.departments.map(item => item.students))
          return (
            <div className="grid gap-5">
              <Figures items={[
                { label: 'Students', value: data.students.toLocaleString() },
                { label: 'Active classes', value: String(data.classes) },
                { label: 'Attendance', value: `${data.attendanceToday}%`, note: 'Latest teaching day' },
                { label: 'Fees outstanding', value: money(data.feesBilled - data.feesCollected) },
              ]} />
              <div className="grid gap-6 lg:grid-cols-2">
                <Card title="Attendance, last 7 teaching days"><WeekChart data={data.attendanceWeek} /></Card>
                <Card title="Students by department">
                  <ul className="grid gap-4">
                    {data.departments.map(item => <li key={item.name}><div className="mb-1.5 flex justify-between"><span className="font-semibold text-ink">{item.name}</span><span>{item.students}</span></div><Bar value={(100 * item.students) / largest} label={item.name} /></li>)}
                  </ul>
                </Card>
              </div>
              <Card title="Download" flush>
                <ul className="divide-y divide-line border-t border-line">
                  {reports.filter(report => !report.adminOnly || user!.role === 'admin').map(report => (
                    <li key={report.path} className="flex items-center justify-between gap-4 px-4 py-3.5">
                      <span><span className="block font-semibold text-ink">{report.title}</span><span className="text-sm">{report.about}</span></span>
                      <Button variant="secondary" size="sm" disabled={busy === report.path} onClick={() => void download(report)}><Download size={16} /> CSV</Button>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )
        }}
      </Load>
    </>
  )
}
