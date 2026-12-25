/**
 * A stand-in for the Django API, used only when VITE_USE_MOCKS=true.
 *
 * It answers the paths in docs/api-contract.md from data kept in localStorage,
 * including role checks and validation errors, so screens can be built and
 * tested before the backend exists. Not shipped logic: Django replaces it.
 */
import { ApiError, type Method } from '@/lib/api'
import { isoDay, toMinutes } from '@/lib/format'
import type * as T from '@/types'
import { DB_VERSION, createDb, type Db } from './seed'
import { registerStudy } from './study'

const DB_KEY = 'dc-demo-db'
const SESSION_KEY = 'dc-demo-user'
export const DEMO_PASSWORD = 'demo1234'

let db = load()
function load(): Db {
  try {
    const saved = JSON.parse(localStorage.getItem(DB_KEY) ?? 'null') as Db | null
    if (saved?.version === DB_VERSION) return saved
  } catch { /* unreadable: start fresh */ }
  return createDb()
}
function save() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)) } catch { /* storage full or blocked: keep going in memory */ }
}
export function resetDemo() {
  db = createDb()
  save()
}

/* ---------- Helpers ---------- */
type Body = Record<string, unknown>
type Context = { params: string[]; query: URLSearchParams; body: Body; me: T.User }
export type Handler = (context: Context) => unknown

const uid = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`
const now = () => new Date().toISOString()
const missing = (): never => { throw new ApiError(404, 'We couldn’t find that. It may have been deleted.') }
const find = <V extends { id: string }>(list: V[], id: string): V => list.find(item => item.id === id) ?? missing()
const allow = (me: T.User, ...roles: T.Role[]) => { if (!roles.includes(me.role)) throw new ApiError(403, 'Your account doesn’t have access to that.') }
const invalid = (fields: Record<string, string>): never => { throw new ApiError(400, Object.values(fields)[0], fields) }

function page<V>(list: V[], query: URLSearchParams): T.Page<V> {
  const size = Number(query.get('page_size') ?? 20), number = Number(query.get('page') ?? 1)
  const more = list.length > size * number
  return { count: list.length, next: more ? String(number + 1) : null, previous: number > 1 ? String(number - 1) : null, results: list.slice(size * (number - 1), size * number) }
}

const RESERVED = ['page', 'page_size', 'search']
function filter<V extends object>(list: V[], query: URLSearchParams, searchable: (keyof V)[]) {
  const words = (query.get('search') ?? '').trim().toLowerCase()
  return list.filter(item => {
    for (const [key, value] of query) {
      if (RESERVED.includes(key)) continue
      const field = key.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase())
      if (field in item && String(item[field as keyof V]) !== value) return false
    }
    return !words || searchable.some(key => String(item[key]).toLowerCase().includes(words))
  })
}

const log = (me: T.User, action: string, target: string) => db.auditLogs.unshift({ id: uid('au'), actor: me.fullName, action, target, createdAt: now() })
const notify = (profileIds: string[], title: string, body: string, link: string) => {
  for (const account of db.accounts) {
    const user = account.user
    if (user && (profileIds.includes(user.profileId ?? '') || user.children.some(child => profileIds.includes(child.id)))) db.alerts.unshift({ id: uid('al'), userId: user.id, title, body, link, read: false, createdAt: now() })
  }
}

/* ---------- Who can see what ---------- */
const teaches = (me: T.User, room: T.Classroom) => room.teacherId === me.profileId && (me.role === 'teacher' || me.role === 'hod')
const canManage = (me: T.User, room: T.Classroom) => me.role === 'admin' || teaches(me, room)

function myClasses(me: T.User) {
  if (me.role === 'admin') return db.classes
  if (me.role === 'hod') return db.classes.filter(room => !room.section.startsWith('CE'))
  if (me.role === 'teacher') return db.classes.filter(room => teaches(me, room))
  const ids = me.role === 'student' ? [me.profileId!] : me.children.map(child => child.id)
  return db.classes.filter(room => db.enrolments[room.id]?.some(id => ids.includes(id)))
}
function classFor(me: T.User, id: string, manage = false) {
  const room = myClasses(me).find(item => item.id === id) ?? missing()
  if (manage && !canManage(me, room)) throw new ApiError(403, 'Only the class teacher can do that.')
  return room
}
function studentFor(me: T.User, id: string) {
  const mine = me.role === 'student' ? me.profileId === id : me.role === 'parent' ? me.children.some(child => child.id === id) : true
  return mine ? find(db.students, id) : missing()
}
const showClass = (me: T.User, room: T.Classroom): T.Classroom => ({ ...room, joinCode: canManage(me, room) ? room.joinCode : null })

function showWork(me: T.User, work: T.Classwork): T.Classwork {
  const all = db.submissions.filter(item => item.classworkId === work.id)
  const mine = all.find(item => item.studentId === me.profileId)
  const reveal = me.role !== 'student' || mine?.status === 'returned'
  return {
    ...work,
    questions: work.questions.map(question => (reveal ? question : { ...question, answer: null })),
    turnedInCount: all.filter(item => item.status === 'turned_in' || item.status === 'returned').length,
    assignedCount: all.length,
  }
}
/** Work that passes its due date without being turned in counts as missing. */
function showSubmission(item: T.Submission): T.Submission {
  const work = db.classwork.find(entry => entry.id === item.classworkId)
  return { ...item, status: item.status === 'assigned' && work?.dueAt && work.dueAt < now() ? 'missing' : item.status }
}
function blankSubmission(work: T.Classwork, studentId: string): T.Submission {
  return { id: uid('sub'), classworkId: work.id, classworkTitle: work.title, classId: work.classId, className: work.className, points: work.points, studentId, studentName: find(db.students, studentId).fullName, status: 'assigned', late: false, text: '', files: [], answers: {}, submittedAt: null, score: null, feedback: '' }
}

function rateFor(studentId: string, classId?: string) {
  const marks = db.sessions.filter(item => (!classId || item.classId === classId) && item.marks[studentId]).map(item => item.marks[studentId])
  const attended = marks.filter(mark => mark !== 'absent').length
  return { held: marks.length, attended, rate: marks.length ? Math.round((attended / marks.length) * 100) : 100 }
}

const overlaps = (a: { day: number; start: string; end: string }, b: { day: number; start: string; end: string }) => a.day === b.day && toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end)
function clashKind(a: T.Slot, b: T.Slot): [T.Clash['kind'], string] | null {
  if (!overlaps(a, b)) return null
  if (a.room.toLowerCase() === b.room.toLowerCase()) return ['room', `${a.room} is booked twice`]
  if (a.teacherName === b.teacherName) return ['teacher', `${a.teacherName} has two classes`]
  if (a.section === b.section) return ['section', `Section ${a.section} has two classes`]
  return null
}
const syncMeetings = (classId: string) => {
  const room = db.classes.find(item => item.id === classId)
  if (room) room.meetings = db.slots.filter(slot => slot.classId === classId).map(({ day, start, end, room: place }) => ({ day, start, end, room: place }))
}

const feeStatus = (fee: T.Fee): T.Fee['status'] => (fee.paid >= fee.amount ? 'paid' : fee.dueOn < isoDay() ? 'overdue' : fee.paid > 0 ? 'partial' : 'due')
const audienceFor: Record<T.Role, T.Notice['audience'][]> = { student: ['everyone', 'students'], teacher: ['everyone', 'teachers'], parent: ['everyone', 'parents'], hod: ['everyone', 'students', 'teachers', 'parents'], admin: ['everyone', 'students', 'teachers', 'parents'] }

/* ---------- Routes ---------- */
const routes: [Method, RegExp, Handler][] = []
const route = (method: Method, path: string, handler: Handler) => routes.push([method, new RegExp(`^${path.replaceAll(':id', '([^/]+)')}$`), handler])

/** List, create, read, update and delete for a plain collection. */
function collection<K extends keyof Db>(path: string, key: K, options: { search: string[]; label: (item: never) => string; read?: T.Role[]; defaults?: () => Body; check?: (body: Body, id?: string) => void }) {
  type Item = { id: string }
  const read = options.read ?? ['admin']
  const list = () => db[key] as unknown as Item[]
  const label = options.label as unknown as (item: Item) => string
  route('GET', path, ({ query, me }) => { allow(me, ...read); return page(filter(list(), query, options.search as (keyof Item)[]), query) })
  route('POST', path, ({ body, me }) => {
    allow(me, 'admin'); options.check?.(body)
    const item = { ...options.defaults?.(), ...body, id: uid('x') } as Item
    list().unshift(item); log(me, 'Added', label(item)); return item
  })
  route('GET', `${path}:id/`, ({ params, me }) => { allow(me, ...read); return find(list(), params[0]) })
  route('PATCH', `${path}:id/`, ({ params, body, me }) => {
    allow(me, 'admin'); options.check?.(body, params[0])
    const item = Object.assign(find(list(), params[0]), body); log(me, 'Updated', label(item)); return item
  })
  route('DELETE', `${path}:id/`, ({ params, me }) => {
    allow(me, 'admin'); const item = find(list(), params[0])
    list().splice(list().indexOf(item), 1); log(me, 'Deleted', label(item)); return null
  })
}

const uniqueEmail = (key: 'students' | 'teachers' | 'guardians') => (body: Body, id?: string) => {
  if (body.email && db[key].some(item => item.email === body.email && item.id !== id)) invalid({ email: 'This email is already in use.' })
}
collection('/students/', 'students', { read: ['admin', 'hod', 'teacher'], search: ['fullName', 'rollNo', 'email'], label: (item: T.Student) => item.fullName, defaults: () => ({ attendanceRate: 100, gpa: 0, feeBalance: 0, guardianPhone: '' }), check: uniqueEmail('students') })
collection('/teachers/', 'teachers', { read: ['admin', 'hod', 'teacher', 'student', 'parent'], search: ['fullName', 'employeeId', 'email'], label: (item: T.Teacher) => item.fullName, check: uniqueEmail('teachers') })
collection('/guardians/', 'guardians', { search: ['fullName', 'email', 'studentNames'], label: (item: T.Guardian) => item.fullName, check: uniqueEmail('guardians') })
collection('/departments/', 'departments', { read: ['admin', 'hod'], search: ['name', 'code', 'hodName'], label: (item: T.Department) => item.name, defaults: () => ({ teacherCount: 0, studentCount: 0 }) })
collection('/subjects/', 'subjects', { read: ['admin', 'hod'], search: ['title', 'code', 'teacherName'], label: (item: T.Subject) => item.title })
collection('/terms/', 'terms', { read: ['admin', 'hod'], search: ['name'], label: (item: T.Term) => item.name, check: body => { if (body.startsOn && body.endsOn && String(body.endsOn) <= String(body.startsOn)) invalid({ endsOn: 'The end date must be after the start date.' }) } })
collection('/programs/', 'programs', { read: ['admin', 'hod'], search: ['name', 'department'], label: (item: T.Program) => item.name })
collection('/admissions/', 'admissions', { search: ['fullName', 'email', 'program'], label: (item: T.Admission) => item.fullName, defaults: () => ({ appliedOn: isoDay(), status: 'review' }), check: body => { if (Number(body.score) > 100) invalid({ score: 'The score can’t be above 100.' }) } })
collection('/accounts/', 'accounts', { search: ['fullName', 'email'], label: (item: T.Account) => item.fullName, defaults: () => ({ lastActive: null, user: null, status: 'active' }) })
collection('/audit-logs/', 'auditLogs', { search: ['actor', 'action', 'target'], label: (item: T.AuditLog) => item.action })

/* Session */
route('PATCH', '/auth/me/', ({ me, body }) => Object.assign(me, body))
route('POST', '/auth/password/change/', ({ body }) => { if (body.current !== DEMO_PASSWORD) invalid({ current: 'That isn’t your current password.' }); return null })
route('POST', '/files/', ({ body }) => { const file = (body as unknown as FormData).get('file') as File; return { id: uid('f'), name: file.name, size: file.size, url: '' } })

/* Classes */
route('GET', '/classes/', ({ me, query }) => page(filter(myClasses(me), query, ['name', 'subjectCode', 'section']).map(room => showClass(me, room)), query))
route('POST', '/classes/', ({ me, body }) => {
  allow(me, 'teacher', 'hod', 'admin')
  const owner = me.role === 'admin' ? find(db.teachers, String(body.teacherId)) : find(db.teachers, me.profileId!)
  const room = { description: '', ...body, id: uid('class'), semester: Number(body.semester), teacherId: owner.id, teacherName: owner.fullName, studentCount: 0, joinCode: Math.random().toString(36).slice(2, 8), meetings: [], archived: false } as unknown as T.Classroom
  db.classes.push(room); db.enrolments[room.id] = []; log(me, 'Created class', room.name)
  return room
})
route('POST', '/classes/join/', ({ me, body }) => {
  allow(me, 'student')
  const room = db.classes.find(item => item.joinCode === String(body.code).trim().toLowerCase() && !item.archived)
  if (!room) return invalid({ code: 'No class uses that code. Check it with your teacher.' })
  if (db.enrolments[room.id].includes(me.profileId!)) return invalid({ code: `You’re already in ${room.name}.` })
  db.enrolments[room.id].push(me.profileId!); room.studentCount++
  for (const work of db.classwork) if (work.classId === room.id && work.type !== 'material') db.submissions.push(blankSubmission(work, me.profileId!))
  return showClass(me, room)
})
route('GET', '/classes/:id/', ({ me, params }) => showClass(me, classFor(me, params[0])))
route('PATCH', '/classes/:id/', ({ me, params, body }) => Object.assign(classFor(me, params[0], true), body))
route('GET', '/classes/:id/people/', ({ me, params }) => {
  const room = classFor(me, params[0]), staff = me.role !== 'student' && me.role !== 'parent'
  return {
    teacher: find(db.teachers, room.teacherId),
    // Classmates see names only. Contact and attendance details are for staff.
    students: db.enrolments[room.id].map(id => find(db.students, id)).map(item => (staff ? { id: item.id, fullName: item.fullName, rollNo: item.rollNo, email: item.email, attendanceRate: rateFor(item.id, room.id).rate } : { id: item.id, fullName: item.fullName, rollNo: null, email: null, attendanceRate: null })),
  }
})
route('DELETE', '/classes/:id/people/:id/', ({ me, params }) => {
  const room = classFor(me, params[0], true)
  db.enrolments[room.id] = db.enrolments[room.id].filter(id => id !== params[1]); room.studentCount = db.enrolments[room.id].length
  db.submissions = db.submissions.filter(item => !(item.classId === room.id && item.studentId === params[1]))
  return null
})

/* Stream */
route('GET', '/classes/:id/posts/', ({ me, params, query }) => page(db.posts.filter(item => item.classId === classFor(me, params[0]).id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)), query))
route('POST', '/classes/:id/posts/', ({ me, params, body }) => {
  const room = classFor(me, params[0]); allow(me, 'student', 'teacher', 'hod', 'admin')
  const post: T.Post = { id: uid('po'), classId: room.id, authorId: me.profileId ?? me.id, authorName: me.fullName, body: String(body.body), files: (body.files as T.FileRef[]) ?? [], createdAt: now(), comments: [] }
  db.posts.unshift(post)
  if (canManage(me, room)) notify(db.enrolments[room.id], `New post in ${room.name}`, post.body.slice(0, 90), `/app/classes/${room.id}`)
  return post
})
route('DELETE', '/posts/:id/', ({ me, params }) => {
  const post = find(db.posts, params[0]), room = classFor(me, post.classId)
  if (post.authorId !== (me.profileId ?? me.id) && !canManage(me, room)) allow(me)
  db.posts.splice(db.posts.indexOf(post), 1); return null
})
route('POST', '/posts/:id/comments/', ({ me, params, body }) => { const post = find(db.posts, params[0]); classFor(me, post.classId); const item = { id: uid('c'), authorName: me.fullName, body: String(body.body), createdAt: now() }; post.comments.push(item); return item })

/* Classwork */
route('GET', '/classes/:id/classwork/', ({ me, params, query }) => page(db.classwork.filter(item => item.classId === classFor(me, params[0]).id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(item => showWork(me, item)), query))
route('POST', '/classes/:id/classwork/', ({ me, params, body }) => {
  const room = classFor(me, params[0], true)
  const work = { files: [], questions: [], dueAt: null, points: null, topic: '', instructions: '', ...body, id: uid('w'), classId: room.id, className: room.name, createdAt: now(), turnedInCount: 0, assignedCount: 0 } as unknown as T.Classwork
  if (work.type === 'quiz') { if (!work.questions.length) invalid({ questions: 'Add at least one question.' }); work.points = work.questions.length }
  db.classwork.unshift(work)
  if (work.type !== 'material') for (const id of db.enrolments[room.id]) db.submissions.push(blankSubmission(work, id))
  notify(db.enrolments[room.id], `New ${work.type} in ${room.name}`, work.title, `/app/classes/${room.id}/work/${work.id}`)
  return work
})
const workFor = (me: T.User, id: string, manage = false) => { const work = find(db.classwork, id); classFor(me, work.classId, manage); return work }
route('GET', '/classwork/:id/', ({ me, params }) => showWork(me, workFor(me, params[0])))
route('PATCH', '/classwork/:id/', ({ me, params, body }) => {
  const work = Object.assign(workFor(me, params[0], true), body)
  for (const item of db.submissions) if (item.classworkId === work.id) Object.assign(item, { classworkTitle: work.title, points: work.points })
  return showWork(me, work)
})
route('DELETE', '/classwork/:id/', ({ me, params }) => {
  const work = workFor(me, params[0], true)
  db.classwork.splice(db.classwork.indexOf(work), 1); db.submissions = db.submissions.filter(item => item.classworkId !== work.id); return null
})
route('GET', '/classwork/:id/submissions/', ({ me, params, query }) => page(db.submissions.filter(item => item.classworkId === workFor(me, params[0], true).id).map(showSubmission).sort((a, b) => a.studentName.localeCompare(b.studentName)), query))

const mySubmission = (me: T.User, workId: string) => { allow(me, 'student'); workFor(me, workId); return db.submissions.find(item => item.classworkId === workId && item.studentId === me.profileId) ?? missing() }
route('GET', '/classwork/:id/submission/', ({ me, params }) => showSubmission(mySubmission(me, params[0])))
route('POST', '/classwork/:id/submission/', ({ me, params, body }) => {
  const item = mySubmission(me, params[0]), work = find(db.classwork, params[0])
  if (item.status === 'turned_in' || item.status === 'returned') throw new ApiError(409, 'You’ve already turned this in.')
  Object.assign(item, body, { status: 'turned_in', submittedAt: now(), late: Boolean(work.dueAt && work.dueAt < now()) })
  if (work.type === 'quiz') Object.assign(item, { status: 'returned', score: work.questions.filter(question => item.answers[question.id] === question.answer).length })
  const room = find(db.classes, work.classId)
  notify([room.teacherId], `${me.fullName} turned in work`, work.title, `/app/classes/${work.classId}/work/${work.id}`)
  return item
})
route('DELETE', '/classwork/:id/submission/', ({ me, params }) => {
  const item = mySubmission(me, params[0])
  if (item.status !== 'turned_in') throw new ApiError(409, 'This has already been graded, so it can’t be taken back.')
  Object.assign(item, { status: 'assigned', submittedAt: null, late: false }); return null
})
route('PATCH', '/submissions/:id/', ({ me, params, body }) => {
  const item = find(db.submissions, params[0]); workFor(me, item.classworkId, true)
  const score = body.score as number | null
  if (score === null || score < 0 || score > (item.points ?? 100)) invalid({ score: `Enter a mark from 0 to ${item.points ?? 100}.` })
  Object.assign(item, body, { status: 'returned' })
  notify([item.studentId], `${item.classworkTitle} was graded`, `${score} out of ${item.points}`, `/app/classes/${item.classId}/work/${item.classworkId}`)
  return item
})
route('GET', '/submissions/', ({ me, query }) => {
  allow(me, 'teacher', 'hod', 'admin')
  const ids = myClasses(me).filter(room => canManage(me, room)).map(room => room.id)
  return page(filter(db.submissions.filter(item => ids.includes(item.classId)).map(showSubmission), query, ['studentName', 'classworkTitle']).sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? '')), query)
})
route('GET', '/classes/:id/marks/', ({ me, params }): T.MarkSheet => {
  const room = classFor(me, params[0], true)
  const work = db.classwork.filter(item => item.classId === room.id && item.type !== 'material').sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  return { work, rows: db.enrolments[room.id].map(id => ({ studentId: id, studentName: find(db.students, id).fullName, scores: Object.fromEntries(work.map(item => [item.id, db.submissions.find(sub => sub.classworkId === item.id && sub.studentId === id)?.score ?? null])) })) }
})

/* Syllabus topics */
route('GET', '/classes/:id/topics/', ({ me, params, query }) => page(db.topics.filter(item => item.classId === classFor(me, params[0]).id), query))
route('POST', '/classes/:id/topics/', ({ me, params, body }) => { const item = { id: uid('tp'), classId: classFor(me, params[0], true).id, title: String(body.title), done: false }; db.topics.push(item); return item })
route('PATCH', '/topics/:id/', ({ me, params, body }) => { const item = find(db.topics, params[0]); classFor(me, item.classId, true); return Object.assign(item, body) })
route('DELETE', '/topics/:id/', ({ me, params }) => { const item = find(db.topics, params[0]); classFor(me, item.classId, true); db.topics.splice(db.topics.indexOf(item), 1); return null })

/* Attendance */
route('GET', '/classes/:id/attendance/', ({ me, params, query }): T.Register => {
  const room = classFor(me, params[0], true), date = query.get('date') ?? isoDay()
  const session = db.sessions.find(item => item.classId === room.id && item.date === date)
  return { date, saved: Boolean(session), records: db.enrolments[room.id].map(id => { const student = find(db.students, id); return { studentId: id, studentName: student.fullName, rollNo: student.rollNo, mark: session?.marks[id] ?? 'present' } }) }
})
route('PUT', '/classes/:id/attendance/', ({ me, params, body }) => {
  const room = classFor(me, params[0], true), date = String(body.date)
  if (date > isoDay()) invalid({ date: 'You can’t take attendance for a future date.' })
  const marks = Object.fromEntries((body.records as { studentId: string; mark: T.Mark }[]).map(item => [item.studentId, item.mark]))
  const session = db.sessions.find(item => item.classId === room.id && item.date === date)
  if (session) session.marks = marks
  else db.sessions.push({ id: `${room.id}-${date}`, classId: room.id, date, marks })
  for (const id of Object.keys(marks)) find(db.students, id).attendanceRate = rateFor(id).rate
  return null
})
route('GET', '/students/:id/attendance/', ({ me, params }): T.AttendanceSummary => {
  const student = studentFor(me, params[0])
  const rooms = db.classes.filter(room => db.enrolments[room.id].includes(student.id))
  return {
    overall: rateFor(student.id).rate, required: db.settings.attendanceMinimum,
    subjects: rooms.map(room => ({ classId: room.id, subject: room.name, ...rateFor(student.id, room.id) })),
    log: db.sessions.filter(item => item.marks[student.id]).sort((a, b) => b.date.localeCompare(a.date)).map(item => ({ id: item.id, date: item.date, subject: find(db.classes, item.classId).name, mark: item.marks[student.id] })),
  }
})
route('GET', '/attendance/concerns/', ({ me, query }) => {
  allow(me, 'hod', 'admin')
  const rows: T.AttendanceConcern[] = myClasses(me).flatMap(room => db.enrolments[room.id].map(id => ({ studentId: id, studentName: find(db.students, id).fullName, section: room.section, classId: room.id, subject: room.name, rate: rateFor(id, room.id).rate, teacherName: room.teacherName, notified: db.notifiedConcerns.includes(`${room.id}:${id}`) }))).filter(item => item.rate < db.settings.attendanceMinimum)
  return page(rows.sort((a, b) => a.rate - b.rate), query)
})
route('POST', '/attendance/concerns/notify/', ({ me, body }) => {
  allow(me, 'hod', 'admin'); db.notifiedConcerns.push(`${body.classId}:${body.studentId}`)
  const room = find(db.classes, String(body.classId))
  notify([String(body.studentId)], `Attendance is low in ${room.name}`, `The minimum is ${db.settings.attendanceMinimum}%.`, '/app/attendance'); return null
})

/* Leave */
route('GET', '/leaves/', ({ me, query }) => {
  const mine = me.role === 'student' ? [me.profileId] : me.children.map(child => child.id)
  const sections = myClasses(me).map(room => room.section)
  return page(filter(db.leaves.filter(item => (me.role === 'student' || me.role === 'parent' ? mine.includes(item.studentId) : sections.includes(find(db.students, item.studentId).section))), query, ['studentName']), query)
})
route('POST', '/leaves/', ({ me, body }) => {
  const student = studentFor(me, String(body.studentId))
  if (String(body.endsOn) < String(body.startsOn)) invalid({ endsOn: 'The last day can’t be before the first day.' })
  const item = { ...body, id: uid('lv'), studentName: student.fullName, status: 'pending' } as T.Leave
  db.leaves.unshift(item); return item
})
route('PATCH', '/leaves/:id/', ({ me, params, body }) => { allow(me, 'teacher', 'hod', 'admin'); const item = Object.assign(find(db.leaves, params[0]), body); notify([item.studentId], `Leave request ${item.status}`, item.reason, '/app/attendance'); return item })

/* Student records */
route('GET', '/students/:id/todo/', ({ me, params, query }) => {
  const student = studentFor(me, params[0])
  return page(db.submissions.filter(item => item.studentId === student.id && db.classwork.some(work => work.id === item.classworkId)).map(item => ({ work: showWork(me, find(db.classwork, item.classworkId)), submission: showSubmission(item) })).sort((a, b) => (a.work.dueAt ?? '9').localeCompare(b.work.dueAt ?? '9')), query)
})
route('GET', '/students/:id/results/', ({ me, params, query }) => page(db.results.filter(item => item.studentId === studentFor(me, params[0]).id), query))
route('GET', '/students/:id/fees/', ({ me, params, query }) => page(db.fees.filter(item => item.studentId === studentFor(me, params[0]).id), query))
route('GET', '/students/:id/exams/', ({ me, params, query }) => { const student = studentFor(me, params[0]); return page(db.exams.filter(item => item.section === student.section && item.status !== 'draft').sort((a, b) => a.date.localeCompare(b.date)), query) })
route('GET', '/students/:id/teachers/', ({ me, params, query }) => { const id = studentFor(me, params[0]).id; return page(db.classes.filter(room => db.enrolments[room.id].includes(id)).map(room => ({ ...find(db.teachers, room.teacherId), id: room.id, subject: room.name })), query) })
route('GET', '/students/:id/profile/', ({ me, params }) => studentFor(me, params[0]))

/* Timetable */
route('GET', '/timetable/', ({ me, query }) => {
  const student = query.get('student'), rooms = student ? db.classes.filter(room => db.enrolments[room.id].includes(studentFor(me, student).id)) : myClasses(me)
  query.delete('student')
  return page(filter(db.slots.filter(slot => rooms.some(room => room.id === slot.classId)), query, ['subject']).sort((a, b) => a.day - b.day || a.start.localeCompare(b.start)), query)
})
route('POST', '/timetable/', ({ me, body }) => {
  allow(me, 'admin', 'hod')
  const room = find(db.classes, String(body.classId))
  const slot = { id: uid('slot'), classId: room.id, subject: room.name, section: room.section, teacherName: room.teacherName, day: Number(body.day), start: String(body.start), end: String(body.end), room: String(body.room) }
  if (slot.end <= slot.start) invalid({ end: 'The end time must be after the start time.' })
  for (const other of db.slots) { const clash = clashKind(slot, other); if (clash) invalid({ [clash[0] === 'room' ? 'room' : 'start']: `${clash[1]}: ${other.subject}, ${other.section}.` }) }
  db.slots.push(slot); syncMeetings(room.id); return slot
})
route('PATCH', '/timetable/:id/', ({ me, params, body }) => {
  allow(me, 'admin', 'hod')
  const current = find(db.slots, params[0]), next = { ...current, ...body, day: Number(body.day ?? current.day) } as T.Slot
  if (next.end <= next.start) invalid({ end: 'The end time must be after the start time.' })
  for (const other of db.slots) { if (other.id === next.id) continue; const clash = clashKind(next, other); if (clash) invalid({ [clash[0] === 'room' ? 'room' : 'start']: `${clash[1]}: ${other.subject}, ${other.section}.` }) }
  Object.assign(current, next); syncMeetings(current.classId); return current
})
route('DELETE', '/timetable/:id/', ({ me, params }) => { allow(me, 'admin', 'hod'); const slot = find(db.slots, params[0]); db.slots.splice(db.slots.indexOf(slot), 1); syncMeetings(slot.classId); return null })
route('GET', '/timetable/clashes/', ({ me, query }) => {
  allow(me, 'admin', 'hod')
  const list: T.Clash[] = []
  db.slots.forEach((a, index) => db.slots.slice(index + 1).forEach(b => { const clash = clashKind(a, b); if (clash) list.push({ id: `${a.id}:${b.id}`, day: a.day, start: a.start > b.start ? a.start : b.start, end: a.end < b.end ? a.end : b.end, kind: clash[0], detail: clash[1], slots: [a, b] }) }))
  return page(list, query)
})

/* Exams */
collection('/exams/', 'exams', { read: ['admin', 'hod', 'teacher'], search: ['title', 'subject', 'section'], label: (item: T.Exam) => `${item.title}, ${item.subject}`, check: body => { if (body.end && String(body.end) <= String(body.start)) invalid({ end: 'The end time must be after the start time.' }) } })

/* Fees */
route('GET', '/fees/', ({ me, query }) => { allow(me, 'admin'); return page(filter(db.fees.map(item => ({ ...item, status: feeStatus(item) })), query, ['studentName', 'title']), query) })
route('POST', '/fees/:id/payments/', ({ me, params, body }) => {
  allow(me, 'admin')
  const fee = find(db.fees, params[0]), amount = Number(body.amount), left = fee.amount - fee.paid
  if (!(amount > 0) || amount > left) invalid({ amount: `Enter an amount up to ${left.toLocaleString('en-IN')}.` })
  fee.paid += amount; fee.payments.unshift({ id: uid('pay'), amount, method: String(body.method), paidOn: isoDay(), receiptNo: `RC-${3000 + db.auditLogs.length}` }); fee.status = feeStatus(fee)
  find(db.students, fee.studentId).feeBalance = fee.amount - fee.paid
  notify([fee.studentId], 'Payment received', `Rs ${amount.toLocaleString('en-IN')} for ${fee.title}`, '/app/fees'); log(me, 'Recorded payment', fee.studentName); return fee
})

/* Notices, notifications, help desk */
route('GET', '/notices/', ({ me, query }) => {
  const staff = me.role === 'admin' || me.role === 'hod'
  return page(filter(db.notices.filter(item => audienceFor[me.role].includes(item.audience) && (staff || item.status === 'published')), query, ['title', 'body']).sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.publishedAt.localeCompare(a.publishedAt)), query)
})
route('POST', '/notices/', ({ me, body }) => { allow(me, 'admin', 'hod'); const item = { ...body, id: uid('n'), authorName: me.fullName, publishedAt: now() } as T.Notice; db.notices.unshift(item); log(me, item.status === 'draft' ? 'Drafted notice' : 'Published notice', item.title); return item })
route('PATCH', '/notices/:id/', ({ me, params, body }) => { allow(me, 'admin', 'hod'); return Object.assign(find(db.notices, params[0]), body) })
route('DELETE', '/notices/:id/', ({ me, params }) => { allow(me, 'admin', 'hod'); db.notices = db.notices.filter(item => item.id !== params[0]); return null })
route('GET', '/notifications/', ({ me, query }) => page(db.alerts.filter(item => item.userId === me.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)), query))
route('PATCH', '/notifications/:id/', ({ params, body }) => Object.assign(find(db.alerts, params[0]), body))
route('POST', '/notifications/read-all/', ({ me }) => { for (const item of db.alerts) if (item.userId === me.id) item.read = true; return null })
route('GET', '/tickets/', ({ me, query }) => page(filter(db.tickets.filter(item => me.role === 'admin' || item.userId === me.id), query, ['subject', 'raisedBy']), query))
route('POST', '/tickets/', ({ me, body }) => { const item = { ...body, id: uid('tk'), userId: me.id, raisedBy: me.fullName, status: 'open', createdAt: now(), replies: [] } as unknown as Db['tickets'][number]; db.tickets.unshift(item); return item })
route('PATCH', '/tickets/:id/', ({ me, params, body }) => { allow(me, 'admin'); return Object.assign(find(db.tickets, params[0]), body) })
route('POST', '/tickets/:id/replies/', ({ me, params, body }) => { const ticket = find(db.tickets, params[0]); if (ticket.userId !== me.id) allow(me, 'admin'); const item = { id: uid('rp'), authorName: me.fullName, body: String(body.body), createdAt: now() }; ticket.replies.push(item); return item })

/* Department */
route('GET', '/faculty-loads/', ({ me, query }) => { allow(me, 'hod', 'admin'); return page(db.loads, query) })
route('PATCH', '/faculty-loads/:id/', ({ me, params, body }) => { allow(me, 'hod', 'admin'); return Object.assign(find(db.loads, params[0]), body) })
route('GET', '/syllabus/', ({ me, query }) => {
  allow(me, 'hod', 'admin')
  return page(myClasses(me).map((room): T.SyllabusItem => { const topics = db.topics.filter(item => item.classId === room.id); return { id: room.id, classId: room.id, subject: room.name, section: room.section, teacherName: room.teacherName, topicsDone: topics.filter(item => item.done).length, topicsTotal: topics.length, paperApproved: db.approvedPapers.includes(room.id) } }), query)
})
route('POST', '/syllabus/:id/approve-paper/', ({ me, params }) => { allow(me, 'hod', 'admin'); db.approvedPapers.push(params[0]); log(me, 'Approved exam paper', find(db.classes, params[0]).name); return null })

/* Administration */
route('GET', '/settings/', () => db.settings)
route('PATCH', '/settings/', ({ me, body }) => { allow(me, 'admin'); log(me, 'Changed settings', db.settings.collegeName); return Object.assign(db.settings, body) })
route('GET', '/roles/', ({ me, query }) => { allow(me, 'admin'); return page(db.roles, query) })
route('PUT', '/roles/:id/', ({ me, params, body }) => { allow(me, 'admin'); const item = db.roles.find(entry => entry.role === params[0]) ?? missing(); item.permissions = body.permissions as Record<string, boolean>; log(me, 'Changed permissions', item.label); return item })
route('GET', '/reports/summary/', ({ me }): T.CollegeSummary => {
  allow(me, 'admin', 'hod')
  const rate = (sessions: Db['sessions']) => { const marks = sessions.flatMap(item => Object.values(item.marks)); return marks.length ? Math.round((100 * marks.filter(mark => mark !== 'absent').length) / marks.length) : 0 }
  const dates = [...new Set(db.sessions.map(item => item.date))].sort().slice(-7)
  const attendanceWeek = dates.map(date => ({ date, rate: rate(db.sessions.filter(item => item.date === date)) }))
  return {
    students: db.departments.reduce((sum, item) => sum + item.studentCount, 0), teachers: db.departments.reduce((sum, item) => sum + item.teacherCount, 0), classes: db.classes.length, attendanceToday: attendanceWeek.at(-1)?.rate ?? 0,
    feesBilled: db.fees.reduce((sum, item) => sum + item.amount, 0), feesCollected: db.fees.reduce((sum, item) => sum + item.paid, 0),
    pendingAdmissions: db.admissions.filter(item => item.status === 'review').length, openTickets: db.tickets.filter(item => item.status !== 'resolved').length,
    departments: db.departments.map(item => ({ name: item.name, students: item.studentCount, attendance: { CS: 91, CE: 84, BBA: 88, ASC: 90 }[item.code] ?? 0 })), attendanceWeek,
  }
})

/* Study space */
for (const [path, key] of [['/study/sessions/', 'studySessions'], ['/study/flashcards/', 'flashcards']] as const) {
  const mine = (me: T.User) => (db[key] as { id: string; userId: string }[]).filter(item => item.userId === me.id)
  route('GET', path, ({ me, query }) => page(mine(me), query))
  route('POST', path, ({ me, body }) => { const item = { done: false, known: false, noteId: null, ...body, id: uid('st'), userId: me.id }; (db[key] as unknown[]).push(item); return item })
  route('PATCH', `${path}:id/`, ({ me, params, body }) => Object.assign(find(mine(me), params[0]), body))
  route('DELETE', `${path}:id/`, ({ me, params }) => { const list = db[key] as { id: string }[]; list.splice(list.indexOf(find(mine(me), params[0])), 1); return null })
}
registerStudy({ route, page, find, missing, invalid, allow, uid, now, rateFor, studentFor, myClasses, canManage, showSubmission, db: () => db })

/* ---------- Entry point ---------- */
const currentUser = () => db.accounts.find(account => account.id === localStorage.getItem(SESSION_KEY))?.user ?? null

function publicRoute(method: Method, path: string, body: Body): { value: unknown } | null {
  const key = `${method} ${path}`
  if (key === 'POST /auth/login/') {
    const account = db.accounts.find(item => item.email === String(body.email).trim().toLowerCase())
    if (account?.status === 'pending') throw new ApiError(403, 'Your account is waiting for approval from the college.')
    if (!account?.user || body.password !== DEMO_PASSWORD) throw new ApiError(400, 'That email and password don’t match. Check both and try again.')
    localStorage.setItem(SESSION_KEY, account.id)
    account.lastActive = now()
    return { value: account.user }
  }
  if (key === 'POST /auth/register/') {
    if (!db.settings.allowSignup) throw new ApiError(403, 'Sign-up is closed. Ask the college office for an account.')
    if (db.accounts.some(item => item.email === body.email)) invalid({ email: 'An account with this email already exists.' })
    db.accounts.unshift({ id: uid('u'), fullName: String(body.fullName), email: String(body.email), role: body.role as T.Role, status: 'pending', lastActive: null, user: null })
    return { value: null }
  }
  if (key === 'POST /auth/logout/') { localStorage.removeItem(SESSION_KEY); return { value: null } }
  if (key === 'POST /auth/password/reset/' || key === 'POST /contact/') return { value: null }
  return null
}

export async function handle(method: Method, url: string, body: unknown): Promise<unknown> {
  await new Promise(resolve => setTimeout(resolve, 140))
  const [path, search = ''] = url.split('?')
  const input = body instanceof FormData ? (body as unknown as Body) : (structuredClone(body ?? {}) as Body)

  const open = publicRoute(method, path, input)
  if (open) { save(); return structuredClone(open.value) }

  const me = currentUser()
  if (!me) throw new ApiError(401, 'Sign in to continue.')
  if (method === 'GET' && path === '/auth/me/') return structuredClone(me)

  for (const [verb, pattern, handler] of routes) {
    const match = verb === method && path.match(pattern)
    if (!match) continue
    const result = handler({ params: match.slice(1), query: new URLSearchParams(search), body: input, me })
    if (method !== 'GET') save()
    return structuredClone(result)
  }
  throw new ApiError(404, `The demo API has no ${method} ${path}`)
}
