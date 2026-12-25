import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Button, Card, Empty, Load, Modal, PageHeader, SelectField, Table, Tabs, TextArea, TextField } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { USE_MOCKS } from '@/lib/api'
import { DAYS, clock } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Classroom, Teacher } from '@/types'

/** Sun 7:00 AM, Tue 7:00 AM */
const times = (room: Classroom) => room.meetings.map(meeting => `${DAYS[meeting.day].slice(0, 3)} ${clock(meeting.start)}`).join(', ') || 'Not set yet'

export default function ClassesPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState<'active' | 'archived'>('active')
  const [params] = useSearchParams()
  const [dialog, setDialog] = useState<'join' | 'create' | null>(params.get('join') && user!.role === 'student' ? 'join' : null)
  const navigate = useNavigate()
  const query = useAll<Classroom>('/classes/')
  const teaches = user!.role !== 'student' && user!.role !== 'parent'
  const shown = query.items.filter(room => room.archived === (tab === 'archived'))

  return (
    <>
      <PageHeader title="Classes">
        {user!.role === 'student' && <Button onClick={() => setDialog('join')}><Plus size={18} /> Join class</Button>}
        {teaches && <Button onClick={() => setDialog('create')}><Plus size={18} /> Create class</Button>}
      </PageHeader>
      <Tabs label="Show classes" value={tab} onChange={setTab} items={[{ value: 'active', label: 'Active' }, { value: 'archived', label: 'Archived' }]} />
      <Load query={query}>
        {() => shown.length === 0
          ? <Empty title={tab === 'active' ? 'No classes yet' : 'Nothing archived'}>{tab === 'archived' ? 'Classes you archive are kept here with all their work.' : user!.role === 'student' ? 'Ask your teacher for a class code, then join with it.' : 'Create a class and share its code with your students.'}</Empty>
          : (
            <Card flush>
              <Table caption="Classes" rows={shown} rowKey={room => room.id} onRowClick={room => navigate(`/app/classes/${room.id}`)} columns={[
                { header: 'Class', cell: room => <><Link to={`/app/classes/${room.id}`} className="font-medium text-ink hover:underline">{room.name}</Link><span className="block text-sm text-muted">{room.subjectCode}, section {room.section}</span></> },
                { header: 'Teacher', wide: true, cell: room => room.teacherName },
                { header: 'Meets', cell: room => times(room) },
                { header: 'Room', wide: true, cell: room => room.room },
                { header: 'Students', align: 'right', wide: true, cell: room => room.studentCount },
              ]} />
            </Card>
          )}
      </Load>
      {dialog === 'join' && <JoinClass onClose={() => setDialog(null)} />}
      {dialog === 'create' && <CreateClass onClose={() => setDialog(null)} />}
    </>
  )
}

function JoinClass({ onClose }: { onClose: () => void }) {
  const { send, pending, error } = useSend()
  const navigate = useNavigate()
  return (
    <Modal title="Join a class" onClose={onClose}>
      <form className="grid gap-5" onSubmit={async event => {
        event.preventDefault()
        const room = await send<Classroom>('POST', '/classes/join/', { code: new FormData(event.currentTarget).get('code') })
        if (room) { onClose(); navigate(`/app/classes/${room.id}`) }
      }}>
        <TextField label="Class code" name="code" required autoFocus autoComplete="off" maxLength={8} error={error?.fields.code} hint={USE_MOCKS ? 'Your teacher shares this. In the demo, try ml6e24.' : 'Six letters and numbers from your teacher.'} />
        <Button type="submit" disabled={pending} className="justify-self-end">Join class</Button>
      </form>
    </Modal>
  )
}

function CreateClass({ onClose }: { onClose: () => void }) {
  const { user } = useAuth()
  const { send, pending, error } = useSend()
  const navigate = useNavigate()
  const isAdmin = user!.role === 'admin'
  const teachers = useAll<Teacher>(isAdmin ? '/teachers/' : null)
  return (
    <Modal title="Create a class" onClose={onClose} wide>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={async event => {
        event.preventDefault()
        const room = await send<Classroom>('POST', '/classes/', Object.fromEntries(new FormData(event.currentTarget)), 'Class created')
        if (room) { onClose(); navigate(`/app/classes/${room.id}`) }
      }}>
        <TextField label="Class name" name="name" required autoFocus className="sm:col-span-2" error={error?.fields.name} />
        <TextField label="Subject code" name="subjectCode" required />
        <TextField label="Section" name="section" required placeholder="VI A" />
        <TextField label="Semester" name="semester" type="number" min={1} max={10} required />
        <TextField label="Room" name="room" />
        {isAdmin && <SelectField label="Teacher" name="teacherId" className="sm:col-span-2" options={teachers.items.map(item => ({ value: item.id, label: `${item.fullName}, ${item.department}` }))} />}
        <TextArea label="Description" name="description" className="sm:col-span-2" />
        <p className="text-sm sm:col-span-2">A class code is created for you. Meeting times are set in the timetable.</p>
        <Button type="submit" disabled={pending} className="justify-self-end sm:col-span-2">Create class</Button>
      </form>
    </Modal>
  )
}
