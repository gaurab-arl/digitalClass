import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Pencil, Trash2 } from 'lucide-react'
import { Badge, Button, Card, Confirm, FileList, Load } from '@/components/ui'
import { useActiveStudent } from '@/features/auth/ActiveStudent'
import { useAuth } from '@/features/auth/AuthProvider'
import { cn, day, due } from '@/lib/format'
import { useAll, useGet, useSend } from '@/lib/query'
import type { Classroom, Classwork, Submission, TodoItem } from '@/types'
import { useCanManage } from './ClassPage'
import ClassworkForm from './ClassworkForm'
import Grading from './Grading'
import { ReturnedWork, StudentWork } from './StudentWork'

export default function ClassworkPage() {
  const { classId, workId } = useParams()
  const { user } = useAuth()
  const room = useGet<Classroom>(`/classes/${classId}/`)
  const query = useGet<Classwork>(`/classwork/${workId}/`)
  const canManage = useCanManage(room.data)
  const [dialog, setDialog] = useState<'edit' | 'delete' | null>(null)
  const { send, pending } = useSend()
  const navigate = useNavigate()
  const hasSidePanel = query.data?.type !== 'material' && (user!.role === 'student' || user!.role === 'parent')

  return (
    <Load query={query}>
      {work => (
        <>
          <Link to={`/app/classes/${classId}/classwork`} className="mb-4 inline-flex items-center gap-1 font-semibold text-accent hover:underline"><ChevronLeft size={18} /> {work.className}</Link>
          <div className={cn('grid items-start gap-6', hasSidePanel && 'lg:grid-cols-[1fr_340px]')}>
            <div className="grid min-w-0 gap-5">
              <Card>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h1 className="text-2xl">{work.title}</h1>
                  {canManage && (
                    <span className="flex gap-2">
                      <Button variant="secondary" size="sm" onClick={() => setDialog('edit')}><Pencil size={15} /> Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => setDialog('delete')}><Trash2 size={15} /> Delete</Button>
                    </span>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {work.type !== 'material' && <Badge tone="accent">{due(work.dueAt)}</Badge>}
                  {work.points !== null && <Badge>{work.points} points</Badge>}
                  <span className="text-sm text-muted">Posted {day(work.createdAt)}</span>
                </div>
                {work.instructions && <p className="mt-5 max-w-[70ch] whitespace-pre-line text-ink">{work.instructions}</p>}
                {work.files.length > 0 && <div className="mt-5"><FileList files={work.files} /></div>}
              </Card>
              {canManage && work.type !== 'material' && <Grading work={work} />}
            </div>
            {hasSidePanel && (user!.role === 'student' ? <StudentPanel work={work} /> : <ParentPanel work={work} />)}
          </div>
          {dialog === 'edit' && <ClassworkForm classId={work.classId} type={work.type} work={work} onClose={() => setDialog(null)} />}
          {dialog === 'delete' && (
            <Confirm title={`Delete ${work.title}?`} message="This also deletes everything students turned in and their marks. It can’t be undone." action={`Delete ${work.type}`} pending={pending} onClose={() => setDialog(null)} onConfirm={async () => {
              if ((await send('DELETE', `/classwork/${work.id}/`, undefined, 'Deleted')) !== undefined) navigate(`/app/classes/${classId}/classwork`)
            }} />
          )}
        </>
      )}
    </Load>
  )
}

function StudentPanel({ work }: { work: Classwork }) {
  const query = useGet<Submission>(`/classwork/${work.id}/submission/`)
  return <Load query={query} rows={2}>{submission => <StudentWork key={submission.status} work={work} submission={submission} />}</Load>
}

function ParentPanel({ work }: { work: Classwork }) {
  const { studentId, name } = useActiveStudent()
  const query = useAll<TodoItem>(`/students/${studentId}/todo/`)
  const item = query.items.find(entry => entry.work.id === work.id)
  if (!item) return null
  return <Card title={`${name}’s work`}><ReturnedWork submission={item.submission} /></Card>
}
