/** Demo versions of the AI study, insight and assistant endpoints. See docs/api-contract.md. */
import { answerFrom, lessonPlan, makeCards, makeQuiz, summarise } from '@/features/notes/engine'
import { ApiError, type Method } from '@/lib/api'
import { due, isoDay, plural } from '@/lib/format'
import type * as T from '@/types'
import type { Db } from './seed'
import type { Handler } from './server'

type Tools = {
  route: (method: Method, path: string, handler: Handler) => void
  page: <V>(list: V[], query: URLSearchParams) => T.Page<V>
  find: <V extends { id: string }>(list: V[], id: string) => V
  missing: () => never
  invalid: (fields: Record<string, string>) => never
  allow: (me: T.User, ...roles: T.Role[]) => void
  uid: (prefix: string) => string
  now: () => string
  rateFor: (studentId: string, classId?: string) => { held: number; attended: number; rate: number }
  studentFor: (me: T.User, id: string) => T.Student
  myClasses: (me: T.User) => T.Classroom[]
  canManage: (me: T.User, room: T.Classroom) => boolean
  showSubmission: (item: T.Submission) => T.Submission
  db: () => Db
}

const mean = (list: number[]) => (list.length ? Math.round(list.reduce((sum, value) => sum + value, 0) / list.length) : null)
const percent = (item: T.Submission) => (100 * item.score!) / (item.points || 1)

export function registerStudy(tools: Tools) {
  const { route, page, find, missing, invalid, allow, uid, now, rateFor, studentFor, myClasses, canManage, showSubmission, db } = tools

  /* ---------- Shared calculations ---------- */
  const submissionsOf = (studentId: string) => db().submissions.filter(item => item.studentId === studentId).map(showSubmission)
  const averageOf = (list: T.Submission[]) => mean(list.filter(item => item.score !== null && item.points).map(percent))
  const roomsOf = (studentId: string) => db().classes.filter(room => !room.archived && db().enrolments[room.id].includes(studentId))
  const topicsOf = (classId: string) => db().topics.filter(topic => topic.classId === classId)

  const visibleNotes = (me: T.User) => {
    const rooms = (me.role === 'student' ? roomsOf(me.profileId ?? '') : db().classes.filter(room => room.teacherId === me.profileId)).map(room => room.id)
    return db().notes.filter(note => note.userId === me.id || (note.source === 'class' && rooms.includes(note.classId ?? '')))
  }
  const showNote = (me: T.User, { userId: _owner, ...note }: Db['notes'][number]): T.Note => {
    const best = db().practices.filter(item => item.noteId === note.id && item.userId === me.id && item.score !== null).map(item => Math.round((100 * item.score!) / item.questions.length))
    return { ...note, cardCount: db().flashcards.filter(card => card.userId === me.id && card.noteId === note.id).length, bestScore: best.length ? Math.max(...best) : null }
  }
  const noteFor = (me: T.User, id: string) => visibleNotes(me).find(note => note.id === id) ?? missing()

  function pathFor(studentId: string, room: T.Classroom): T.LearningPath {
    const exam = db().exams.filter(item => item.subject === room.name && item.section === room.section && item.date >= isoDay() && item.status !== 'draft').sort((a, b) => a.date.localeCompare(b.date))[0]
    let foundNext = false
    return {
      classId: room.id, className: room.name, examOn: exam?.date ?? null,
      steps: topicsOf(room.id).map(topic => {
        const mastery = db().mastery[`${studentId}:${topic.id}`] ?? null
        const ready = topic.done || mastery !== null
        const state = (mastery ?? 0) >= 80 ? 'mastered' : !ready ? 'later' : foundNext ? 'open' : 'next'
        if (state === 'next') foundNext = true
        return { topicId: topic.id, title: topic.title, state, mastery, noteId: db().notes.find(note => note.topicId === topic.id && (note.source === 'class' || note.userId === `u-student`))?.id ?? null }
      }),
    }
  }

  /* ---------- Notes ---------- */
  const className = (id: unknown) => db().classes.find(room => room.id === id)?.name ?? ''
  route('GET', '/study/notes/', ({ me, query }) => {
    const words = (query.get('search') ?? '').toLowerCase()
    return page(visibleNotes(me).filter(note => `${note.title} ${note.body}`.toLowerCase().includes(words)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map(note => showNote(me, note)), query)
  })
  route('POST', '/study/notes/', ({ me, body }) => {
    const note = { id: uid('note'), title: String(body.title), body: String(body.body ?? ''), classId: (body.classId as string) || null, className: className(body.classId), topicId: (body.topicId as string) || null, source: 'mine' as const, authorName: me.fullName, updatedAt: now(), cardCount: 0, bestScore: null, userId: me.id }
    db().notes.unshift(note); return showNote(me, note)
  })
  route('POST', '/study/notes/from-file/', () => { throw new ApiError(400, 'The demo reads .txt and .md files only. PDF and Word files need the backend.') })
  route('GET', '/study/notes/:id/', ({ me, params }) => showNote(me, noteFor(me, params[0])))
  route('PATCH', '/study/notes/:id/', ({ me, params, body }) => {
    const note = noteFor(me, params[0]); if (note.userId !== me.id) throw new ApiError(403, 'Your teacher shared this note, so only they can change it.')
    Object.assign(note, body, { updatedAt: now(), ...('classId' in body && { className: className(body.classId) }) }); return showNote(me, note)
  })
  route('DELETE', '/study/notes/:id/', ({ me, params }) => { const note = noteFor(me, params[0]); if (note.userId !== me.id) allow(me); db().notes = db().notes.filter(item => item !== note); return null })

  /* ---------- AI on a note ---------- */
  const requireAi = () => { if (!db().settings.aiStudyHelp) throw new ApiError(403, 'Your college has turned off AI study help.') }
  const short = 'This note is too short to work with. Add a few full sentences that define its key terms.'
  route('POST', '/study/notes/:id/summary/', ({ me, params }): T.NoteSummary => { requireAi(); const result = summarise(noteFor(me, params[0]).body); if (!result.points.length) throw new ApiError(400, short); return result })
  route('GET', '/study/notes/:id/chat/', ({ me, params, query }) => page(db().chats[`${me.id}:${params[0]}`] ?? [], query))
  route('POST', '/study/notes/:id/chat/', ({ me, params, body }) => {
    requireAi()
    const note = noteFor(me, params[0]), reply = answerFrom(String(body.question), [note])
    const list = (db().chats[`${me.id}:${note.id}`] ??= [])
    list.push({ id: uid('m'), from: 'student', text: String(body.question), quotes: [] }, { id: uid('m'), from: 'assistant', ...reply })
    return list.at(-1)
  })
  route('DELETE', '/study/notes/:id/chat/', ({ me, params }) => { delete db().chats[`${me.id}:${params[0]}`]; return null })
  route('POST', '/study/notes/:id/cards/', ({ me, params }) => {
    requireAi()
    const note = noteFor(me, params[0]), cards = makeCards(note.body)
    if (!cards.length) throw new ApiError(400, short)
    db().flashcards = db().flashcards.filter(card => !(card.userId === me.id && card.noteId === note.id))
    db().flashcards.push(...cards.map(card => ({ ...card, id: uid('fc'), userId: me.id, noteId: note.id, subject: note.className || 'My notes', known: false })))
    return { created: cards.length }
  })
  route('POST', '/study/notes/:id/quiz/', ({ me, params }) => {
    requireAi()
    const note = noteFor(me, params[0]), questions = makeQuiz(note.body, 5)
    if (!questions.length) throw new ApiError(400, short)
    const practice = { id: uid('pr'), noteId: note.id, topicId: note.topicId, title: note.title, questions, answers: {}, score: null, masteryBefore: null, masteryAfter: null, takenAt: null, userId: me.id }
    db().practices.push(practice)
    return { ...practice, questions: questions.map(item => ({ ...item, answer: null })) }
  })
  route('POST', '/study/practice/:id/submit/', ({ me, params, body }) => {
    const practice = find(db().practices, params[0]); if (practice.userId !== me.id) missing()
    practice.answers = body.answers as Record<string, number>
    practice.score = practice.questions.filter(item => practice.answers[item.id] === item.answer).length
    practice.takenAt = now()
    if (practice.topicId) {
      const key = `${me.profileId}:${practice.topicId}`, before = db().mastery[key] ?? null, got = Math.round((100 * practice.score) / practice.questions.length)
      practice.masteryBefore = before
      practice.masteryAfter = db().mastery[key] = before === null ? got : Math.round(before * 0.4 + got * 0.6)
    }
    return practice
  })
  route('POST', '/study/ask/', ({ me, body }) => { requireAi(); return { id: uid('m'), from: 'assistant', ...answerFrom(String(body.question), visibleNotes(me)) } })

  /* ---------- Learning path, progress, recommendations ---------- */
  route('GET', '/students/:id/learning-path/', ({ me, params, query }) => { const student = studentFor(me, params[0]); return page(roomsOf(student.id).map(room => pathFor(student.id, room)).filter(path => path.steps.length), query) })
  route('GET', '/students/:id/progress/', ({ me, params }): T.Progress => {
    const student = studentFor(me, params[0]), rooms = roomsOf(student.id), topics = rooms.flatMap(room => topicsOf(room.id))
    const graded = submissionsOf(student.id).filter(item => item.score !== null).sort((a, b) => (a.submittedAt ?? '').localeCompare(b.submittedAt ?? ''))
    const levels = topics.filter(topic => topic.done).map(topic => db().mastery[`${student.id}:${topic.id}`]).filter(value => value !== undefined)
    return { coursework: averageOf(graded) ?? 0, mastery: mean(levels) ?? 0, attendance: rateFor(student.id).rate, syllabus: topics.length ? Math.round((100 * topics.filter(topic => topic.done).length) / topics.length) : 0, trend: graded.map(item => ({ label: item.classworkTitle, score: Math.round(percent(item)) })) }
  })
  route('GET', '/students/:id/recommendations/', ({ me, params, query }) => {
    const student = studentFor(me, params[0]), list: T.Recommendation[] = [], soon = new Date(Date.now() + 4 * 86_400_000).toISOString()
    const work = submissionsOf(student.id).map(item => ({ item, work: find(db().classwork, item.classworkId) }))
    for (const entry of work.filter(entry => entry.item.status === 'missing')) {
      list.push({ id: `work-${entry.work.id}`, kind: 'work', title: `Turn in ${entry.work.title}`, reason: `It was ${due(entry.work.dueAt).replace('Due ', 'due ')} and is worth ${entry.work.points} points. Late work still counts.`, minutes: 60, link: `/app/classes/${entry.work.classId}/work/${entry.work.id}`, action: 'Open work' })
    }
    const paths = roomsOf(student.id).map(room => pathFor(student.id, room))
    for (const entry of work.filter(entry => entry.work.type === 'quiz' && entry.item.status === 'assigned' && entry.work.dueAt! < soon)) {
      const step = paths.flatMap(path => path.steps).find(item => item.title === entry.work.topic)
      if (step?.noteId && (step.mastery ?? 0) < 80) list.push({ id: `quiz-${entry.work.id}`, kind: 'revise', title: `Practise ${step.title} before your quiz`, reason: `${entry.work.title} is ${due(entry.work.dueAt).replace('Due ', 'due ')}, and you know this topic at ${step.mastery ?? 0}%.`, minutes: 15, link: `/app/notes/${step.noteId}?tool=quiz`, action: 'Practise now' })
    }
    const weak = paths.flatMap(path => path.steps.filter(step => step.noteId && step.mastery !== null && step.mastery < 80).map(step => ({ path, step }))).sort((a, b) => a.step.mastery! - b.step.mastery!).filter(entry => !list.some(item => item.link.includes(entry.step.noteId!)))
    for (const { path, step } of weak.slice(0, 2)) list.push({ id: `weak-${step.topicId}`, kind: 'revise', title: `Go over ${step.title} again`, reason: `You know it at ${step.mastery}%, one of your lowest in ${path.className}.`, minutes: 20, link: `/app/notes/${step.noteId}?tool=quiz`, action: 'Practise now' })
    for (const room of roomsOf(student.id)) { const { rate } = rateFor(student.id, room.id); if (rate < db().settings.attendanceMinimum + 5) list.push({ id: `att-${room.id}`, kind: 'attendance', title: `Don’t miss the next ${room.name} class`, reason: `Your attendance there is ${rate}%, and the minimum is ${db().settings.attendanceMinimum}%.`, minutes: 0, link: '/app/attendance', action: 'See attendance' }) }
    const cards = db().flashcards.filter(card => card.userId === me.id && !card.known).length
    if (cards) list.push({ id: 'cards', kind: 'cards', title: `Review ${plural(cards, 'flashcard')}`, reason: 'These are the ones you marked as still learning.', minutes: Math.max(5, cards), link: '/app/flashcards', action: 'Start review' })
    return page(list, query)
  })
  route('POST', '/study/sessions/plan/', ({ me }) => {
    allow(me, 'student')
    const steps = roomsOf(me.profileId!).flatMap(room => pathFor(me.profileId!, room).steps.filter(step => step.state === 'next' || step.state === 'open').map(step => ({ room, step }))).sort((a, b) => (a.step.mastery ?? 0) - (b.step.mastery ?? 0)).slice(0, 5)
    const made = steps.map(({ room, step }, index) => ({ id: uid('st'), userId: me.id, subject: room.name, topic: step.title, date: isoDay(new Date(Date.now() + (index + 1) * 86_400_000)), minutes: (step.mastery ?? 0) < 60 ? 45 : 30, done: false })).filter(item => !db().studySessions.some(old => old.topic === item.topic && !old.done))
    db().studySessions.push(...made); return { created: made.length }
  })
  route('GET', '/students/:id/weekly-summary/', ({ me, params }): T.WeeklySummary => {
    const student = studentFor(me, params[0]), first = student.fullName.split(' ')[0], work = submissionsOf(student.id), rate = rateFor(student.id).rate, minimum = db().settings.attendanceMinimum
    const best = work.filter(item => item.score !== null).sort((a, b) => percent(b) - percent(a))[0], late = work.filter(item => item.status === 'missing'), average = averageOf(work)
    const low = roomsOf(student.id).map(room => ({ room, rate: rateFor(student.id, room.id).rate })).filter(item => item.rate < minimum)
    const good = [best && `Scored ${best.score} of ${best.points} on ${best.classworkTitle}.`, rate >= 85 && `Attended ${rate}% of classes this term.`, average !== null && average >= 70 && `Is averaging ${average}% on returned work.`].filter(Boolean) as string[]
    const watch = [...low.map(item => `Attendance in ${item.room.name} is ${item.rate}%. The minimum is ${minimum}%.`), ...late.map(item => `${item.classworkTitle} was not turned in.`), student.feeBalance > 0 && `Rs ${student.feeBalance.toLocaleString('en-IN')} in fees is still due.`].filter(Boolean) as string[]
    return { headline: low.length ? `${first} needs some help with attendance` : late.length ? `${first} is doing well, with one thing to catch up on` : `${first} is having a good term`, good, watch }
  })

  /* ---------- Insights for staff ---------- */
  function insight(room: T.Classroom): T.ClassInsight {
    const ids = db().enrolments[room.id], all = db().submissions.filter(item => item.classId === room.id).map(showSubmission), spread = [0, 0, 0, 0, 0]
    for (const id of ids) { const average = averageOf(all.filter(item => item.studentId === id)); if (average !== null) spread[average < 40 ? 0 : average < 60 ? 1 : average < 75 ? 2 : average < 90 ? 3 : 4]++ }
    const topics = [...new Set(db().classwork.filter(item => item.classId === room.id).map(item => item.topic))].flatMap(title => { const average = averageOf(all.filter(item => db().classwork.find(work => work.id === item.classworkId)?.topic === title)); return average === null ? [] : [{ title, average }] })
    const sessions = db().sessions.filter(item => item.classId === room.id).sort((a, b) => a.date.localeCompare(b.date)).slice(-10)
    const rate = (marks: T.Mark[]) => Math.round((100 * marks.filter(mark => mark !== 'absent').length) / (marks.length || 1))
    return { classId: room.id, name: room.name, section: room.section, meetings: room.meetings, students: ids.length, average: averageOf(all), attendance: rate(db().sessions.filter(item => item.classId === room.id).flatMap(item => Object.values(item.marks))), toGrade: all.filter(item => item.status === 'turned_in').length, missing: all.filter(item => item.status === 'missing').length, spread, topics, attendanceTrend: sessions.map(item => rate(Object.values(item.marks))) }
  }
  const staffRooms = (me: T.User) => { allow(me, 'teacher', 'hod', 'admin'); return myClasses(me).filter(room => !room.archived) }
  route('GET', '/insights/classes/', ({ me, query }) => page(staffRooms(me).map(insight).filter(item => item.students), query))
  const points = (me: T.User) => {
    const rooms = staffRooms(me).map(room => room.id)
    return db().students.filter(student => rooms.some(id => db().enrolments[id].includes(student.id))).map(student => {
      const work = submissionsOf(student.id).filter(item => rooms.includes(item.classId))
      return { student, attendance: rateFor(student.id).rate, average: averageOf(work), missing: work.filter(item => item.status === 'missing').length }
    })
  }
  route('GET', '/insights/students/', ({ me, query }) => page(points(me).filter(item => item.average !== null).map(({ student, attendance, average }): T.StudentPoint => ({ studentId: student.id, name: student.fullName, attendance, average: average! })), query))
  route('GET', '/insights/at-risk/', ({ me, query }) => {
    const minimum = db().settings.attendanceMinimum
    const rows = points(me).flatMap(({ student, attendance, average, missing: gone }): T.AtRisk[] => {
      const reasons = [attendance < minimum && `Attendance ${attendance}%`, average !== null && average < 60 && `Average ${average}%`, gone >= 2 && `${gone} pieces of work missing`].filter(Boolean) as string[]
      return reasons.length ? [{ studentId: student.id, name: student.fullName, section: student.section, attendance, average, missing: gone, level: reasons.length > 1 || attendance < minimum - 10 ? 'high' : 'medium', reasons }] : []
    })
    return page(rows.sort((a, b) => b.reasons.length - a.reasons.length || a.attendance - b.attendance), query)
  })

  /* ---------- Assistant for teachers ---------- */
  route('POST', '/assistant/quiz/', ({ me, body }) => {
    allow(me, 'teacher', 'hod', 'admin')
    const questions = makeQuiz(String(body.text), Number(body.count ?? 5))
    if (!questions.length) invalid({ text: 'Paste more material. It should define at least four terms, such as “A heap is …”.' })
    return { questions }
  })
  route('POST', '/assistant/lesson-plan/', ({ me, body }) => {
    allow(me, 'teacher', 'hod', 'admin')
    if (String(body.text).length < 120) invalid({ text: 'Paste at least a paragraph of the material you will teach.' })
    return lessonPlan(String(body.text), Number(body.minutes ?? 60))
  })
  route('POST', '/submissions/:id/suggest-feedback/', ({ me, params, body }) => {
    const item = find(db().submissions, params[0]), work = find(db().classwork, item.classworkId)
    if (!canManage(me, find(db().classes, item.classId))) allow(me)
    const share = (100 * Number(body.score ?? 0)) / (item.points || 1), topic = work.topic.toLowerCase() || 'this topic', first = item.studentName.split(' ')[0]
    const text = share >= 85 ? `Excellent work, ${first}. You clearly understand ${topic}. To go further, explain why your approach works, not only how.` : share >= 65 ? `Good effort, ${first}. The main idea of ${topic} is right. Check the steps where you lost marks and rework one example.` : `${first}, some of ${topic} still needs attention. Read the class note again, then come to office hours with the question you found hardest.`
    return { feedback: `${text}${item.late ? ' Please turn in on time next week.' : ''}` }
  })
}
