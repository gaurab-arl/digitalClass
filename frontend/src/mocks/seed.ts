/** Demo data. Every date is relative to today, so the demo never looks stale. */
import { addDays, isoDay } from '@/lib/format'
import type * as T from '@/types'
import { noteSeeds } from './notes'

/** Same numbers every time, so screens don't shuffle between resets. */
function randomizer(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}

export type Session = { id: string; classId: string; date: string; marks: Record<string, T.Mark> }
export type DbAccount = T.Account & { user: T.User | null }
export type Db = {
  version: number
  accounts: DbAccount[]
  students: T.Student[]
  teachers: T.Teacher[]
  guardians: T.Guardian[]
  departments: T.Department[]
  subjects: T.Subject[]
  terms: T.Term[]
  programs: T.Program[]
  loads: T.FacultyLoad[]
  classes: T.Classroom[]
  enrolments: Record<string, string[]>
  posts: T.Post[]
  classwork: T.Classwork[]
  submissions: T.Submission[]
  topics: T.SyllabusTopic[]
  approvedPapers: string[]
  notifiedConcerns: string[]
  sessions: Session[]
  slots: T.Slot[]
  exams: T.Exam[]
  results: T.Result[]
  fees: T.Fee[]
  admissions: T.Admission[]
  notices: T.Notice[]
  alerts: (T.Alert & { userId: string })[]
  tickets: (T.Ticket & { userId: string })[]
  leaves: T.Leave[]
  auditLogs: T.AuditLog[]
  roles: T.RolePermission[]
  settings: T.CollegeSettings
  studySessions: (T.StudySession & { userId: string })[]
  flashcards: (T.Flashcard & { userId: string })[]
  notes: (T.Note & { userId: string | null })[]
  chats: Record<string, T.ChatMessage[]>
  practices: (T.Practice & { userId: string; topicId: string | null })[]
  /** How well a student knows a topic, 0 to 100, keyed by student:topic. */
  mastery: Record<string, number>
}

export const DB_VERSION = 10

const on = (offset: number) => isoDay(addDays(new Date(), offset))
const at = (offset: number, clock = '09:00') => new Date(`${on(offset)}T${clock}:00`).toISOString()

const teacher = (id: string, employeeId: string, fullName: string, department: string, designation: string, office: string, officeHours: string, extra: Partial<T.Teacher> = {}): T.Teacher => ({
  id, employeeId, fullName, department, designation, office, officeHours,
  email: `${fullName.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s/, '').toLowerCase().replace(' ', '.')}@college.edu.np`,
  phone: `98510${employeeId.slice(-3)}22`, employment: 'full_time', status: 'active', ...extra,
})

const teachers: T.Teacher[] = [
  teacher('t-1', 'FAC-014', 'Dr. Maya Shrestha', 'Computer Science', 'Associate Professor', 'Block A, Room 214', 'Mon and Wed, 1 to 2 PM'),
  teacher('t-2', 'FAC-021', 'Prof. Arjun Rai', 'Computer Science', 'Professor and Head', 'Block B, Room 402', 'Sun to Thu, 10 AM to 12 PM'),
  teacher('t-3', 'FAC-033', 'Ms. Rojina Tamang', 'Computer Science', 'Senior Lecturer', 'Lab Block, Room 104', 'Fri, 1 to 3 PM'),
  teacher('t-4', 'FAC-037', 'Mr. Binod Dahal', 'Computer Science', 'Lecturer', 'Block A, Room 216', 'Tue, 2 to 4 PM'),
  teacher('t-5', 'FAC-042', 'Mrs. Sarita Joshi', 'Applied Sciences', 'Lecturer', 'Block C, Room 110', 'Thu, 11 AM to 1 PM', { employment: 'part_time' }),
  teacher('t-6', 'FAC-051', 'Dr. Kiran Adhikari', 'Civil Engineering', 'Professor and Head', 'Civil Block, Room 302', 'Mon and Thu, 3 to 4 PM'),
  teacher('t-7', 'FAC-058', 'Ms. Sita Thapa', 'Civil Engineering', 'Lecturer', 'Civil Block, Room 207', 'Wed, 1 to 3 PM', { status: 'on_leave' }),
  teacher('t-8', 'FAC-063', 'Prof. Sunita Maharjan', 'Business Administration', 'Professor and Head', 'Block D, Room 301', 'Sun and Tue, 12 to 1 PM'),
]

const names: Record<string, string[]> = {
  'VI A': ['Gaurab Aryal', 'Anisha Paudel', 'Bibek Tamang', 'Deepa Gurung', 'Ishan Maharjan', 'Kritika Bhandari', 'Manish Chaudhary', 'Nirmala Rai', 'Prakash Oli', 'Rohan Shrestha', 'Sabina Lama', 'Sujan Thapa', 'Trishna KC', 'Yogesh Basnet'],
  'VI B': ['Aayush Karki', 'Binita Magar', 'Dipesh Limbu', 'Elina Shakya', 'Hari Neupane', 'Jenisha Dangol', 'Milan Ghimire', 'Pooja Adhikari', 'Rabin Khadka', 'Sneha Joshi'],
  'II B': ['Alina Sherpa', 'Bikash Yadav', 'Chandra Bista', 'Dikshya Pandey', 'Kabir Hamal', 'Nisha Pun', 'Prabin Giri', 'Reema Subedi', 'Sagar Bohara', 'Usha Regmi'],
  'CE II A': ['Pranav Aryal', 'Puja Lama', 'Samir Karki', 'Asmita Koirala', 'Gopal Thakuri', 'Mina Tharu', 'Rajesh Mahato', 'Sarala Bhatta'],
}

const sections = {
  'VI A': { semester: 6, program: 'BSc CSIT', department: 'Computer Science', year: '2080', prefix: 'CS', start: 1 },
  'VI B': { semester: 6, program: 'BSc CSIT', department: 'Computer Science', year: '2080', prefix: 'CS', start: 41 },
  'II B': { semester: 2, program: 'BSc CSIT', department: 'Computer Science', year: '2082', prefix: 'CS', start: 41 },
  'CE II A': { semester: 2, program: 'BE Civil', department: 'Civil Engineering', year: '2082', prefix: 'CE', start: 1 },
}

const meet = (days: number[], start: string, end: string, room: string): T.Meeting[] => days.map(day => ({ day, start, end, room }))
const classroom = (id: string, name: string, subjectCode: string, section: string, semester: number, teacherId: string, room: string, joinCode: string, description: string, meetings: T.Meeting[]): T.Classroom => ({
  id, name, subjectCode, section, semester, teacherId, room, joinCode, description, meetings, archived: false, studentCount: 0,
  teacherName: teachers.find(item => item.id === teacherId)!.fullName,
})

const classes: T.Classroom[] = [
  classroom('ds-6a', 'Data Structures and Algorithms', 'CSC 306', 'VI A', 6, 't-1', 'Room 301', 'dsa7q4', 'Trees, graphs, hashing and the analysis behind them. Lab every Friday.', meet([0, 2, 5], '07:00', '08:30', 'Room 301')),
  classroom('ai-6a', 'Artificial Intelligence', 'CSC 320', 'VI A', 6, 't-2', 'Room 204', 'ai6k2m', 'Search, logic, uncertainty and an introduction to neural networks.', meet([1, 3], '09:00', '10:30', 'Room 204')),
  classroom('web-6a', 'Web Engineering', 'CSC 308', 'VI A', 6, 't-3', 'Lab 2', 'web9x1', 'Build and deploy a full web application across the semester.', meet([0, 3], '11:00', '12:30', 'Lab 2')),
  classroom('os-6a', 'Operating Systems', 'CSC 312', 'VI A', 6, 't-4', 'Room 108', 'os3v8p', 'Processes, memory, file systems and concurrency.', meet([1, 4], '13:30', '15:00', 'Room 108')),
  classroom('nm-6a', 'Numerical Methods', 'MTH 307', 'VI A', 6, 't-5', 'Room 110', 'nm5t6w', 'Root finding, interpolation, integration and error analysis.', meet([2, 5], '16:00', '17:30', 'Room 110')),
  classroom('pf-2b', 'Programming Fundamentals', 'CSC 101', 'II B', 2, 't-1', 'Lab 2', 'pf2c9r', 'First steps in C: variables, control flow, functions and arrays.', meet([1, 3, 5], '11:00', '12:30', 'Lab 2')),
  classroom('algo-6b', 'Design of Algorithms', 'CSC 304', 'VI B', 6, 't-1', 'Room 302', 'alg4h7', 'Divide and conquer, greedy methods and dynamic programming.', meet([0, 4], '16:00', '17:30', 'Room 302')),
  classroom('mech-2a', 'Engineering Mechanics', 'CIV 104', 'CE II A', 2, 't-6', 'Civil 201', 'mec8d3', 'Statics, equilibrium, trusses and friction.', meet([1, 4], '10:00', '11:30', 'Civil 201')),
  classroom('math-2a', 'Engineering Mathematics II', 'MTH 108', 'CE II A', 2, 't-5', 'Civil 204', 'mat2b6', 'Multivariable calculus and differential equations.', meet([0, 3], '13:00', '14:30', 'Civil 204')),
  classroom('ml-6e', 'Machine Learning (elective)', 'CSC 361', 'VI Elective', 6, 't-2', 'Lab 3', 'ml6e24', 'Regression, classification and model evaluation with real datasets.', meet([4], '19:00', '20:30', 'Lab 3')),
]

const topicPlan: Record<string, [done: number, titles: string[]]> = {
  'ds-6a': [6, ['Asymptotic analysis', 'Stacks and queues', 'Linked lists', 'Recursion', 'Binary search trees', 'Heaps', 'Balanced trees', 'Hashing', 'Graph traversal', 'Shortest paths']],
  'ai-6a': [5, ['Agents and environments', 'Uninformed search', 'Heuristic search', 'Adversarial search', 'Propositional logic', 'Bayesian networks', 'Neural networks']],
  'web-6a': [5, ['HTTP and the browser', 'Semantic HTML', 'Component design', 'State and data fetching', 'REST APIs', 'Authentication', 'Testing', 'Deployment']],
  'os-6a': [4, ['Processes', 'Threads', 'Scheduling', 'Synchronisation', 'Paging', 'Virtual memory', 'File systems']],
  'nm-6a': [5, ['Error analysis', 'Bisection', 'Newton-Raphson', 'Interpolation', 'Numerical integration', 'ODE solvers']],
  'pf-2b': [4, ['Variables and types', 'Conditionals', 'Loops', 'Functions', 'Arrays', 'Pointers', 'Files']],
  'algo-6b': [3, ['Divide and conquer', 'Greedy methods', 'Dynamic programming', 'Network flow', 'NP-completeness']],
  'mech-2a': [3, ['Force systems', 'Equilibrium', 'Trusses', 'Friction', 'Centroids']],
  'math-2a': [3, ['Partial derivatives', 'Multiple integrals', 'First-order ODEs', 'Laplace transforms']],
  'ml-6e': [1, ['Linear regression', 'Classification', 'Evaluation', 'Clustering']],
}

type WorkSeed = Partial<T.Classwork> & Pick<T.Classwork, 'id' | 'classId' | 'type' | 'title' | 'instructions' | 'topic'>
const file = (id: string, name: string, kb: number): T.FileRef => ({ id, name, size: kb * 1024, url: '' })
const question = (id: string, prompt: string, options: string[], answer: number): T.Question => ({ id, prompt, options, answer })

const workSeeds: WorkSeed[] = [
  { id: 'w-1', classId: 'ds-6a', type: 'assignment', title: 'Balanced tree lab report', topic: 'Balanced trees', instructions: 'Implement insertion and deletion for an AVL tree in a language of your choice.\n\nSubmit your source file and a one-page report covering the rotations you used and the measured height for 100, 1,000 and 10,000 random keys.', dueAt: at(1, '10:00'), points: 20, files: [file('f-1', 'lab-04-brief.pdf', 240)], createdAt: at(-5) },
  { id: 'w-2', classId: 'ds-6a', type: 'quiz', title: 'Trees and heaps quiz', topic: 'Heaps', instructions: 'Five questions on the last two weeks. You can submit once.', dueAt: at(2, '20:00'), points: 5, createdAt: at(-2), questions: [
    question('q1', 'What is the height of a balanced binary search tree with n nodes?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1),
    question('q2', 'Which traversal of a binary search tree visits keys in sorted order?', ['Pre-order', 'Post-order', 'In-order', 'Level-order'], 2),
    question('q3', 'In a max-heap stored as an array from index 0, where is the left child of index i?', ['2i', '2i + 1', '2i + 2', 'i / 2'], 1),
    question('q4', 'What does building a heap from an unsorted array cost?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 0),
    question('q5', 'Which case needs a double rotation in an AVL tree?', ['Left-left', 'Right-right', 'Left-right', 'None of these'], 2),
  ] },
  { id: 'w-3', classId: 'ds-6a', type: 'assignment', title: 'Linked list exercises', topic: 'Linked lists', instructions: 'Complete exercises 3.1 to 3.8. Show the pointer changes for each step.', dueAt: at(-9, '23:59'), points: 20, createdAt: at(-18) },
  { id: 'w-4', classId: 'ds-6a', type: 'material', title: 'Heap visualisation notes', topic: 'Heaps', instructions: 'Slides and worked examples from Tuesday. Read these before the quiz.', files: [file('f-2', 'heaps-slides.pdf', 1840), file('f-3', 'worked-examples.pdf', 410)], createdAt: at(-4) },
  { id: 'w-5', classId: 'ai-6a', type: 'assignment', title: 'A* heuristic analysis', topic: 'Heuristic search', instructions: 'Compare Manhattan and Euclidean distance on the grid provided. Report the nodes expanded by each and explain the difference.', dueAt: at(-6, '23:59'), points: 20, files: [file('f-4', 'grid-maze.csv', 12)], createdAt: at(-16) },
  { id: 'w-6', classId: 'ai-6a', type: 'assignment', title: 'Logic puzzle encoding', topic: 'Propositional logic', instructions: 'Encode the four-house puzzle in propositional logic and show the resolution steps.', dueAt: at(4, '23:59'), points: 15, createdAt: at(-1) },
  { id: 'w-7', classId: 'web-6a', type: 'assignment', title: 'REST API with authentication', topic: 'REST APIs', instructions: 'Build three protected endpoints and document them. Include the repository link in your answer.', dueAt: at(-2, '23:59'), points: 25, createdAt: at(-12) },
  { id: 'w-8', classId: 'web-6a', type: 'assignment', title: 'Project milestone two', topic: 'State and data fetching', instructions: 'Your project should load real data from your own API. Submit a short screen recording and the link.', dueAt: at(9, '23:59'), points: 30, createdAt: at(-3) },
  { id: 'w-9', classId: 'os-6a', type: 'assignment', title: 'Scheduling simulation', topic: 'Scheduling', instructions: 'Simulate round robin and shortest job first for the given workload. Compare the average waiting times.', dueAt: at(6, '17:00'), points: 20, createdAt: at(-1) },
  { id: 'w-10', classId: 'os-6a', type: 'material', title: 'Semaphores reading', topic: 'Synchronisation', instructions: 'Chapter 5, sections 5.1 to 5.6.', files: [file('f-5', 'chapter-5.pdf', 960)], createdAt: at(-7) },
  { id: 'w-11', classId: 'nm-6a', type: 'assignment', title: 'Newton-Raphson worksheet', topic: 'Newton-Raphson', instructions: 'Find the roots to four decimal places and tabulate each iteration.', dueAt: at(-11, '23:59'), points: 10, createdAt: at(-19) },
  { id: 'w-12', classId: 'pf-2b', type: 'assignment', title: 'Array statistics program', topic: 'Arrays', instructions: 'Read ten integers, then print the mean, minimum, maximum and median.', dueAt: at(-1, '23:59'), points: 10, createdAt: at(-8) },
  { id: 'w-13', classId: 'pf-2b', type: 'assignment', title: 'Function practice set', topic: 'Functions', instructions: 'Write and test the six functions in the handout.', dueAt: at(5, '23:59'), points: 10, createdAt: at(-1) },
  { id: 'w-14', classId: 'algo-6b', type: 'assignment', title: 'Closest pair write-up', topic: 'Divide and conquer', instructions: 'Prove the running time and implement the algorithm.', dueAt: at(-3, '23:59'), points: 20, createdAt: at(-13) },
  { id: 'w-15', classId: 'mech-2a', type: 'assignment', title: 'Truss load problem set', topic: 'Trusses', instructions: 'Solve problems 1 to 6 with the method of joints.', dueAt: at(3, '23:59'), points: 20, createdAt: at(-4) },
  { id: 'w-16', classId: 'mech-2a', type: 'assignment', title: 'Equilibrium exercises', topic: 'Equilibrium', instructions: 'Draw a free-body diagram for each problem.', dueAt: at(-8, '23:59'), points: 20, createdAt: at(-17) },
]

/** Weekly exercises already marked, one for each of the first topics taught in a class. */
const pastWork: WorkSeed[] = Object.entries(topicPlan).filter(([classId]) => classId !== 'ml-6e').flatMap(([classId, [done, titles]]) => titles.slice(0, Math.min(4, done)).map((topic, index): WorkSeed => ({
  id: `x-${classId}-${index}`, classId, type: 'assignment', title: `${topic} homework`, topic, instructions: 'Answer all questions and show your working.', points: 20, dueAt: at(-62 + index * 11 + classId.length, '23:59'), createdAt: at(-70 + index * 11 + classId.length),
})))

const user = (id: string, role: T.Role, fullName: string, email: string, title: string, profileId: string | null, department: string, children: T.User['children'] = []): T.User => ({
  id, role, fullName, email, title, profileId, department, children, phone: '9841009988', notifyEmail: true, notifyApp: true,
})

/** Some topics are harder for everyone, so class averages differ by topic. */
const difficulty = (topic: string) => ([...topic].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 7) * 0.045

/** A day before the due date, or the morning after when late. Work still open was turned in last night. */
function submittedAt(work: T.Classwork, late: boolean) {
  const dueTime = new Date(work.dueAt!).getTime(), hour = 3_600_000
  return new Date(Math.min(dueTime + (late ? 8 : -26) * hour, Date.now() - 9 * hour)).toISOString()
}

export function createDb(): Db {
  const random = randomizer(42)
  const pick = <V,>(list: V[]) => list[Math.floor(random() * list.length)]

  let n = 0
  const students: T.Student[] = Object.entries(names).flatMap(([section, list]) => {
    const info = sections[section as keyof typeof sections]
    return list.map((fullName, index) => ({
      id: `s-${++n}`, rollNo: `${info.prefix}-${info.year}-${String(info.start + index).padStart(3, '0')}`, fullName,
      email: `${fullName.toLowerCase().replaceAll(' ', '.')}@college.edu.np`, phone: `98410${String(10000 + n * 137).slice(0, 5)}`,
      program: info.program, department: info.department, semester: info.semester, section, status: 'active' as const,
      attendanceRate: 0, gpa: Math.round((2.7 + random() * 1.2) * 100) / 100, feeBalance: 0,
      guardianName: `${pick(['Ramesh', 'Sunita', 'Bikram', 'Kamala', 'Hari', 'Gita'])} ${fullName.split(' ').at(-1)}`, guardianPhone: `98010${String(20000 + n * 211).slice(0, 5)}`,
    }))
  })
  const byName = (name: string) => students.find(student => student.fullName === name)!
  const gaurab = byName('Gaurab Aryal'), pranav = byName('Pranav Aryal')
  Object.assign(gaurab, { gpa: 3.68, guardianName: 'Samira Aryal', guardianPhone: '9841009988' })
  Object.assign(pranav, { gpa: 3.12, guardianName: 'Samira Aryal', guardianPhone: '9841009988', status: 'probation' })

  const enrolments = Object.fromEntries(classes.map(item => [item.id, students.filter(student => student.section === item.section).map(student => student.id)]))
  enrolments['ml-6e'] = students.filter(student => student.semester === 6 && student.id !== gaurab.id).slice(0, 9).map(student => student.id)

  /* Attendance: one register for every class meeting in the last six weeks. */
  const weak: Record<string, number> = { [pranav.id]: 0.7, [byName('Rohan Shrestha').id]: 0.62, [byName('Puja Lama').id]: 0.72, [byName('Kabir Hamal').id]: 0.7 }
  const sessions: Session[] = []
  for (const item of classes) {
    let held = 0
    for (let offset = -42; offset < 0; offset++) {
      const date = addDays(new Date(), offset)
      if (!item.meetings.some(meeting => meeting.day === date.getDay())) continue
      held++
      sessions.push({
        id: `${item.id}-${on(offset)}`, classId: item.id, date: on(offset),
        marks: Object.fromEntries(enrolments[item.id].map(id => {
          const roll = random(), rate = weak[id]
          // Struggling students miss class at an exact rate, so their warnings always show.
          if (rate) return [id, Math.floor(held * rate) > Math.floor((held - 1) * rate) ? 'present' : 'absent']
          return [id, roll < 0.93 ? (random() < 0.05 ? 'late' : 'present') : random() < 0.2 ? 'excused' : 'absent']
        })),
      })
    }
  }
  for (const student of students) {
    const marks = sessions.map(session => session.marks[student.id]).filter(Boolean)
    student.attendanceRate = Math.round((100 * marks.filter(mark => mark !== 'absent').length) / (marks.length || 1))
  }

  const nameOf = (id: string) => classes.find(item => item.id === id)!.name
  const classwork: T.Classwork[] = [...workSeeds, ...pastWork].map(seed => ({ dueAt: null, points: null, files: [], questions: [], createdAt: at(-1), turnedInCount: 0, assignedCount: 0, className: nameOf(seed.classId), ...seed }))

  const submissions: T.Submission[] = classwork.filter(work => work.type !== 'material').flatMap(work => enrolments[work.classId].map(studentId => {
    const student = students.find(item => item.id === studentId)!
    const past = work.dueAt! < new Date().toISOString()
    const old = work.dueAt! < at(-5)
    const isDemo = studentId === gaurab.id
    const done = isDemo ? past && work.id !== 'w-7' : random() < (old ? 0.96 : past ? 0.88 : 0.35)
    const graded = done && old
    const late = done && past && random() < 0.12 && !isDemo
    return {
      id: `sub-${work.id}-${studentId}`, classworkId: work.id, classworkTitle: work.title, classId: work.classId, className: work.className, points: work.points,
      studentId, studentName: student.fullName, status: graded ? 'returned' : done ? 'turned_in' : past ? 'missing' : 'assigned', late,
      text: done && work.type === 'assignment' ? pick(['Report and source attached. The timing table is on page two.', 'My answers are in the attached file.', 'Finished all parts. I was unsure about the last question.']) : '',
      files: done && work.type === 'assignment' ? [file(`f-${work.id}-${studentId}`, `${student.fullName.split(' ')[0].toLowerCase()}-${work.id}.pdf`, 180 + Math.round(random() * 700))] : [],
      answers: done && work.type === 'quiz' ? Object.fromEntries(work.questions.map(item => [item.id, random() < 0.75 ? item.answer! : 0])) : {},
      submittedAt: done ? submittedAt(work, late) : null,
      score: graded ? Math.round(work.points! * (weak[studentId] ? 0.38 + random() * 0.18 : Math.min(0.98, 0.94 - difficulty(work.topic) + random() * 0.14 - (Number(studentId.slice(2)) % 5) * 0.045))) : null,
      feedback: graded ? pick(['Clear reasoning. Watch the edge cases.', 'Good work. Label your axes next time.', 'Well structured, and the comparison is convincing.']) : '',
    } satisfies T.Submission
  }))

  const slots: T.Slot[] = classes.flatMap(item => item.meetings.map((meeting, index) => ({ id: `slot-${item.id}-${index}`, classId: item.id, subject: item.name, section: item.section, teacherName: item.teacherName, ...meeting })))

  /* Results for the semesters already finished. */
  const past: Record<string, [number, string, string, number][]> = {
    [gaurab.id]: [[5, 'CSC 301', 'Theory of Computation', 3], [5, 'CSC 303', 'Database Management Systems', 4], [5, 'CSC 305', 'Computer Networks', 3], [5, 'CSC 309', 'Software Engineering', 3], [4, 'CSC 252', 'Computer Architecture', 3], [4, 'CSC 254', 'Object-Oriented Programming', 4], [4, 'MTH 204', 'Probability and Statistics', 3]],
    [pranav.id]: [[1, 'MTH 101', 'Engineering Mathematics I', 4], [1, 'CIV 101', 'Engineering Drawing', 3], [1, 'PHY 101', 'Engineering Physics', 3]],
  }
  const scale: [number, string, number][] = [[90, 'A', 4], [80, 'A-', 3.7], [75, 'B+', 3.3], [65, 'B', 3], [55, 'B-', 2.7], [45, 'C', 2.3], [0, 'F', 0]]
  const results: T.Result[] = Object.entries(past).flatMap(([studentId, rows]) => rows.map(([semester, subjectCode, subject, credits], index) => {
    const base = studentId === gaurab.id ? 0.86 : 0.7
    const internal = Math.round(25 * (base + random() * 0.1)), external = Math.round(75 * (base - 0.05 + random() * 0.12))
    const [, grade, gradePoint] = scale.find(([floor]) => internal + external >= floor)!
    return { id: `r-${studentId}-${index}`, studentId, semester, subjectCode, subject, credits, internal, external, grade, gradePoint }
  }))

  const exam = (id: string, title: string, classId: string, offset: number, start: string, end: string, room: string, maxMarks: number, status: T.Exam['status']): T.Exam => {
    const item = classes.find(entry => entry.id === classId)!
    return { id, title, subject: item.name, semester: item.semester, section: item.section, date: on(offset), start, end, room, maxMarks, status }
  }

  const fees: T.Fee[] = students.map((student, index) => {
    const amount = student.program === 'BE Civil' ? 110000 : 95000
    const ratio = student.id === gaurab.id ? 0.874 : student.id === pranav.id ? 1 : pick([1, 1, 1, 0.6, 0.5, 0])
    const paid = Math.round((amount * ratio) / 1000) * 1000
    const dueOn = on(index % 5 === 4 ? -10 : 14)
    student.feeBalance = amount - paid
    return {
      id: `fee-${student.id}`, studentId: student.id, studentName: student.fullName, title: `Semester ${student.semester} tuition`, amount, paid, dueOn,
      status: paid >= amount ? 'paid' : dueOn < on(0) ? 'overdue' : paid > 0 ? 'partial' : 'due',
      payments: paid > 0 ? [{ id: `pay-${student.id}`, amount: paid, method: pick(['Bank transfer', 'Cash', 'eSewa']), paidOn: on(-40 + (index % 20)), receiptNo: `RC-${2400 + index}` }] : [],
    }
  })

  const maya = user('u-teacher', 'teacher', 'Dr. Maya Shrestha', 'teacher@demo.college', 'Associate Professor', 't-1', 'Computer Science')
  const users: T.User[] = [
    user('u-student', 'student', 'Gaurab Aryal', 'student@demo.college', 'BSc CSIT, Semester 6', gaurab.id, 'Computer Science'),
    maya,
    user('u-hod', 'hod', 'Prof. Arjun Rai', 'hod@demo.college', 'Head of Computer Science', 't-2', 'Computer Science'),
    user('u-parent', 'parent', 'Samira Aryal', 'parent@demo.college', 'Parent', null, '', [gaurab, pranav].map(({ id, fullName, program, section }) => ({ id, fullName, program, section }))),
    user('u-admin', 'admin', 'Nisha Karki', 'admin@demo.college', 'College administrator', null, 'Administration'),
  ]

  const post = (id: string, classId: string, body: string, offset: number, comments: T.Comment[] = []): T.Post => {
    const item = classes.find(entry => entry.id === classId)!
    return { id, classId, authorId: item.teacherId, authorName: item.teacherName, body, files: [], createdAt: at(offset, '08:40'), comments }
  }
  const alert = (userId: string, id: string, title: string, body: string, link: string, offset: number, read = false) => ({ userId, id, title, body, link, read, createdAt: at(offset, '08:15') })
  const load = (id: string, weeklyHours: number, targetHours: number, confirmed: boolean): T.FacultyLoad => {
    const item = teachers.find(entry => entry.id === id)!
    return { id: `load-${id}`, teacherName: item.fullName, employeeId: item.employeeId, classes: classes.filter(entry => entry.teacherId === id).map(entry => `${entry.name}, ${entry.section}`), weeklyHours, targetHours, confirmed }
  }
  const permissions = (list: string) => Object.fromEntries(['managePeople', 'manageAcademics', 'manageFees', 'publishNotices', 'viewReports', 'changeSettings'].map((name, index) => [name, list[index] === '1']))

  const known: Record<string, number[]> = { 'ds-6a': [92, 88, 85, 81, 74, 45], 'ai-6a': [90, 84, 78, 58], 'os-6a': [86, 82, 52], 'nm-6a': [88, 83, 69], 'web-6a': [95, 91, 84, 72] }

  return {
    version: DB_VERSION,
    notes: noteSeeds.map(([id, classId, topic, title, body, source, offset]) => {
      const room = classes.find(item => item.id === classId)!
      return { id, title, body, classId, className: room.name, topicId: `tp-${classId}-${topic}`, source, authorName: source === 'class' ? room.teacherName : gaurab.fullName, updatedAt: at(offset, '19:10'), cardCount: 0, bestScore: null, userId: source === 'class' ? null : 'u-student' }
    }),
    chats: {},
    practices: [],
    mastery: Object.fromEntries(Object.entries(known).flatMap(([classId, list]) => list.map((value, index) => [`${gaurab.id}:tp-${classId}-${index}`, value]))),
    accounts: [
      ...users.map((item, index) => ({ id: item.id, fullName: item.fullName, email: item.email, role: item.role, status: 'active' as const, lastActive: at(-index, '08:00'), user: item })),
      { id: 'u-6', fullName: 'Rojina Tamang', email: 'rojina.tamang@college.edu.np', role: 'teacher', status: 'active', lastActive: at(-1), user: null },
      { id: 'u-7', fullName: 'Sneha Joshi', email: 'sneha.joshi@college.edu.np', role: 'student', status: 'pending', lastActive: null, user: null },
      { id: 'u-8', fullName: 'Kamala Rai', email: 'kamala.rai@example.com', role: 'parent', status: 'pending', lastActive: null, user: null },
    ],
    students, teachers, enrolments, classwork, submissions, sessions, slots, results, fees,
    classes: classes.map(item => ({ ...item, studentCount: enrolments[item.id].length })),
    guardians: [
      { id: 'g-1', fullName: 'Samira Aryal', relation: 'Mother', email: 'samira.aryal@example.com', phone: '9841009988', studentNames: 'Gaurab Aryal, Pranav Aryal', status: 'active' },
      { id: 'g-2', fullName: 'Ramesh Paudel', relation: 'Father', email: 'ramesh.paudel@example.com', phone: '9841007766', studentNames: 'Anisha Paudel', status: 'active' },
      { id: 'g-3', fullName: 'Kamala Rai', relation: 'Mother', email: 'kamala.rai@example.com', phone: '9841006655', studentNames: 'Nirmala Rai', status: 'invited' },
      { id: 'g-4', fullName: 'Bikram Karki', relation: 'Guardian', email: 'bikram.karki@example.com', phone: '9841008877', studentNames: 'Samir Karki', status: 'invited' },
    ],
    departments: [
      { id: 'd-1', code: 'CS', name: 'Computer Science', hodName: 'Prof. Arjun Rai', teacherCount: 38, studentCount: 680, status: 'active' },
      { id: 'd-2', code: 'CE', name: 'Civil Engineering', hodName: 'Dr. Kiran Adhikari', teacherCount: 29, studentCount: 540, status: 'active' },
      { id: 'd-3', code: 'BBA', name: 'Business Administration', hodName: 'Prof. Sunita Maharjan', teacherCount: 24, studentCount: 450, status: 'active' },
      { id: 'd-4', code: 'ASC', name: 'Applied Sciences', hodName: 'Mrs. Sarita Joshi', teacherCount: 24, studentCount: 350, status: 'active' },
    ],
    subjects: classes.map((item, index) => ({ id: `sb-${index}`, code: item.subjectCode, title: item.name, department: item.section.startsWith('CE') ? 'Civil Engineering' : 'Computer Science', semester: item.semester, credits: item.id === 'ds-6a' ? 4 : 3, teacherName: item.teacherName })),
    terms: [
      { id: 'tm-1', name: 'Fall 2026', startsOn: on(-90), endsOn: on(50), status: 'current' },
      { id: 'tm-2', name: 'Spring 2027', startsOn: on(75), endsOn: on(215), status: 'upcoming' },
      { id: 'tm-3', name: 'Spring 2026', startsOn: on(-250), endsOn: on(-110), status: 'closed' },
    ],
    programs: [
      { id: 'p-1', name: 'BSc CSIT', department: 'Computer Science', semesters: 8, sections: 'A, B', intake: 96 },
      { id: 'p-2', name: 'BE Civil', department: 'Civil Engineering', semesters: 8, sections: 'A', intake: 48 },
      { id: 'p-3', name: 'BBA', department: 'Business Administration', semesters: 8, sections: 'A, B, C', intake: 120 },
    ],
    loads: [load('t-1', 14, 16, true), load('t-2', 18, 16, false), load('t-3', 10, 14, false), load('t-4', 12, 14, true)],
    topics: Object.entries(topicPlan).flatMap(([classId, [done, titles]]) => titles.map((title, index) => ({ id: `tp-${classId}-${index}`, classId, title, done: index < done }))),
    approvedPapers: ['ai-6a'],
    notifiedConcerns: [],
    posts: [
      post('po-1', 'ds-6a', 'Friday’s lab is in Room 301 as usual. Bring the AVL code you started this week, because we will profile it together.', -1, [{ id: 'c-1', authorName: 'Anisha Paudel', body: 'Can we use Python for the profiling part?', createdAt: at(-1, '09:10') }, { id: 'c-2', authorName: 'Dr. Maya Shrestha', body: 'Yes, any language you can time reliably.', createdAt: at(-1, '09:32') }]),
      post('po-2', 'ds-6a', 'The quiz covers heaps and binary search trees only. Graphs will come later.', -2),
      post('po-3', 'ai-6a', 'Marks for the A* analysis are returned. Most of you explained admissibility well.', -1),
      post('po-4', 'web-6a', 'Project teams are final. Tell me by Sunday if yours is missing someone.', -3),
      post('po-5', 'pf-2b', 'If your program prints the wrong median, check that you sort the array first.', -1),
      post('po-6', 'mech-2a', 'Extra problem session this Thursday at 3 PM in Civil 201.', -2),
    ],
    exams: [
      exam('e-1', 'Final examination', 'ds-6a', 24, '10:00', '13:00', 'Main Hall A', 75, 'scheduled'),
      exam('e-2', 'Final examination', 'ai-6a', 27, '10:00', '13:00', 'Main Hall A', 75, 'scheduled'),
      exam('e-3', 'Final examination', 'web-6a', 30, '10:00', '13:00', 'Block B, Hall 2', 75, 'scheduled'),
      exam('e-4', 'Final examination', 'os-6a', 33, '10:00', '13:00', 'Main Hall A', 75, 'draft'),
      exam('e-5', 'Unit test 2', 'nm-6a', 7, '16:00', '17:00', 'Room 110', 25, 'scheduled'),
      exam('e-6', 'Mid-term examination', 'ds-6a', -20, '10:00', '12:00', 'Main Hall A', 50, 'published'),
      exam('e-7', 'Final examination', 'mech-2a', 25, '13:30', '16:30', 'Civil Hall 1', 75, 'scheduled'),
      exam('e-8', 'Final examination', 'algo-6b', 26, '10:00', '13:00', 'Main Hall B', 75, 'scheduled'),
    ],
    admissions: [
      { id: 'ad-1', fullName: 'Pratiksha Gurung', email: 'pratiksha.g@example.com', program: 'BSc CSIT', appliedOn: on(-3), score: 82, status: 'review' },
      { id: 'ad-2', fullName: 'Dipesh Magar', email: 'dipesh.m@example.com', program: 'BE Civil', appliedOn: on(-5), score: 77, status: 'approved' },
      { id: 'ad-3', fullName: 'Shristi Khanal', email: 'shristi.k@example.com', program: 'BBA', appliedOn: on(-1), score: 69, status: 'review' },
      { id: 'ad-4', fullName: 'Nabin Bhattarai', email: 'nabin.b@example.com', program: 'BSc CSIT', appliedOn: on(-2), score: 74, status: 'review' },
      { id: 'ad-5', fullName: 'Roshani Sapkota', email: 'roshani.s@example.com', program: 'BE Civil', appliedOn: on(-12), score: 48, status: 'rejected' },
    ],
    notices: [
      { id: 'n-1', title: 'Final examination routine published', body: 'The routine for the Fall 2026 final examinations is now available under Exams. Check your hall and bring your college ID card.', audience: 'everyone', authorName: 'Nisha Karki', publishedAt: at(-1), status: 'published', pinned: true },
      { id: 'n-2', title: 'Library open late during exam month', body: 'The library stays open until 9 PM from Sunday to Friday, starting this week.', audience: 'students', authorName: 'Nisha Karki', publishedAt: at(-3), status: 'published', pinned: false },
      { id: 'n-3', title: 'Submit internal marks by the end of next week', body: 'Teachers should return all graded coursework and confirm internal marks before the examination cell locks the sheet.', audience: 'teachers', authorName: 'Prof. Arjun Rai', publishedAt: at(-2), status: 'published', pinned: false },
      { id: 'n-4', title: 'Parent and teacher meeting', body: 'Meetings are held in the main hall. Class advisors will share a time slot with each family.', audience: 'parents', authorName: 'Nisha Karki', publishedAt: at(-4), status: 'published', pinned: false },
      { id: 'n-5', title: 'Scholarship document check', body: 'Bring original documents to the accounts desk.', audience: 'students', authorName: 'Nisha Karki', publishedAt: at(0), status: 'draft', pinned: false },
    ],
    alerts: [
      alert('u-student', 'al-1', 'New quiz in Data Structures', 'Trees and heaps quiz is open now.', '/app/classes/ds-6a/work/w-2', -1),
      alert('u-student', 'al-2', 'A* heuristic analysis was graded', 'Prof. Arjun Rai returned your work.', '/app/classes/ai-6a/work/w-5', -1),
      alert('u-student', 'al-3', 'Exam routine published', 'See your dates and halls.', '/app/exams', -2, true),
      alert('u-teacher', 'al-4', 'New submissions to grade', 'Students turned in the array statistics program.', '/app/to-grade', -1),
      alert('u-teacher', 'al-5', 'Internal marks due next week', 'The examination cell needs your marks.', '/app/notices', -2, true),
      alert('u-hod', 'al-6', 'Room clash on Wednesday', 'Lab 2 is booked for two classes at 11 AM.', '/app/timetable', -1),
      alert('u-hod', 'al-7', 'Four papers need sign-off', 'Review syllabus coverage first.', '/app/syllabus', -2),
      alert('u-parent', 'al-8', 'Pranav’s attendance is below 75%', 'He needs 75% to sit the final examination.', '/app/attendance', -1),
      alert('u-parent', 'al-9', 'Tuition balance due', 'Gaurab has a balance of Rs 12,000.', '/app/fees', -2),
      alert('u-admin', 'al-10', 'Three applications to review', 'Applications are waiting in Admissions.', '/app/admissions', -1),
      alert('u-admin', 'al-11', 'Two accounts need approval', 'Check the new sign-ups under Accounts.', '/app/accounts', -1),
    ],
    tickets: [
      { id: 'tk-1', userId: 'u-student', subject: 'Projector in Room 301 won’t connect', category: 'facilities', body: 'The HDMI port stopped working during Tuesday’s class.', raisedBy: 'Gaurab Aryal', status: 'in_progress', createdAt: at(-3), replies: [{ id: 'rp-1', authorName: 'Nisha Karki', body: 'A technician will check it tomorrow morning.', createdAt: at(-2) }] },
      { id: 'tk-2', userId: 'u-teacher', subject: 'More lab time for Semester 2', category: 'feedback', body: 'Several students asked for an open lab hour on Fridays.', raisedBy: 'Dr. Maya Shrestha', status: 'open', createdAt: at(-1), replies: [] },
      { id: 'tk-3', userId: 'u-parent', subject: 'Receipt missing for the first installment', category: 'accounts', body: 'I paid by bank transfer but the receipt isn’t listed.', raisedBy: 'Samira Aryal', status: 'resolved', createdAt: at(-9), replies: [{ id: 'rp-2', authorName: 'Nisha Karki', body: 'It is listed under Fees now.', createdAt: at(-8) }] },
    ],
    leaves: [{ id: 'lv-1', studentId: gaurab.id, studentName: gaurab.fullName, startsOn: on(-15), endsOn: on(-15), reason: 'Dental appointment', status: 'approved' }, { id: 'lv-2', studentId: gaurab.id, studentName: gaurab.fullName, startsOn: on(4), endsOn: on(5), reason: 'Family event outside the city', status: 'pending' }],
    auditLogs: [
      { id: 'au-1', actor: 'Nisha Karki', action: 'Published notice', target: 'Final examination routine published', createdAt: at(-1, '10:12') },
      { id: 'au-2', actor: 'Prof. Arjun Rai', action: 'Approved exam paper', target: 'Artificial Intelligence, VI A', createdAt: at(-2, '15:40') },
      { id: 'au-3', actor: 'Nisha Karki', action: 'Recorded payment', target: 'Gaurab Aryal', createdAt: at(-4, '11:05') },
      { id: 'au-4', actor: 'Dr. Maya Shrestha', action: 'Returned coursework', target: 'Linked list exercises', createdAt: at(-6, '17:22') },
    ],
    roles: [
      { role: 'admin', label: 'Administrator', permissions: permissions('111111') },
      { role: 'hod', label: 'Head of department', permissions: permissions('010110') },
      { role: 'teacher', label: 'Teacher', permissions: permissions('000010') },
      { role: 'student', label: 'Student', permissions: permissions('000000') },
      { role: 'parent', label: 'Parent', permissions: permissions('000000') },
    ],
    settings: { collegeName: 'Himalayan Valley College', shortCode: 'HVC', address: 'Lazimpat, Kathmandu', attendanceMinimum: 75, passMark: 40, gradingScale: '4.0 GPA', allowSignup: true, aiStudyHelp: true },
    studySessions: [
      { id: 'ss-1', userId: 'u-student', subject: 'Data Structures and Algorithms', topic: 'AVL rotations', date: on(0), minutes: 45, done: false },
      { id: 'ss-2', userId: 'u-student', subject: 'Artificial Intelligence', topic: 'Resolution practice', date: on(1), minutes: 30, done: false },
      { id: 'ss-3', userId: 'u-student', subject: 'Numerical Methods', topic: 'Interpolation formulas', date: on(-1), minutes: 40, done: true },
    ],
    flashcards: [
      { id: 'fc-1', userId: 'u-student', noteId: null, subject: 'Data Structures and Algorithms', front: 'What property must every node in a max-heap satisfy?', back: 'Its key is greater than or equal to the keys of both children.', known: false },
      { id: 'fc-2', userId: 'u-student', noteId: null, subject: 'Data Structures and Algorithms', front: 'What is the balance factor in an AVL tree?', back: 'The height of the left subtree minus the height of the right. It must stay between -1 and 1.', known: false },
      { id: 'fc-3', userId: 'u-student', noteId: null, subject: 'Artificial Intelligence', front: 'When is a heuristic admissible?', back: 'When it never overestimates the true cost to the goal.', known: true },
      { id: 'fc-4', userId: 'u-student', noteId: null, subject: 'Operating Systems', front: 'What are the four conditions for deadlock?', back: 'Mutual exclusion, hold and wait, no preemption, and circular wait.', known: false },
    ],
  }
}
