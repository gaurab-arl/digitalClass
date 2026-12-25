import { heading, lead, section } from './styles'

const people = ['Student', 'Teacher', 'Head of department', 'Administrator', 'Parent']
const duties: { name: string; cells: string[] }[] = [
  { name: 'Attendance', cells: ['Sees each class and how many more they can miss', 'Takes it from the class list', 'Follows up on low attendance', 'Reports on it', 'Sees it and asks for leave'] },
  { name: 'Coursework', cells: ['Turns it in, sees marks and feedback', 'Sets, collects and grades it', 'Sees results by class', 'Can open any class', 'Sees what is due and what is late'] },
  { name: 'Study', cells: ['Chats with notes, takes quizzes, follows a learning path', 'Makes quizzes and lesson plans from notes', 'Sees which topics are weak', 'Sees students at risk', 'Gets a weekly summary'] },
  { name: 'Timetable', cells: ['Sees their own', 'Sees their own', 'Builds it, with clashes flagged', 'Builds it, with clashes flagged', 'Sees their child’s'] },
  { name: 'Exams', cells: ['Sees routine, room and results', 'Sees the schedule', 'Approves question papers', 'Schedules them', 'Sees routine and results'] },
  { name: 'Fees', cells: ['Sees balance and receipts', '', '', 'Records payments, chases overdue', 'Sees balance and receipts'] },
]

/** What each person can do with each kind of record. Matches the permissions in the app. */
export default function Responsibilities() {
  return (
    <section id="duties" className={`${section} py-24 max-md:py-16`}>
      <h2 className={`${heading} max-w-[24ch]`}>Who does what</h2>
      <p className={lead}>Each role sees and changes only what it’s responsible for. The college decides who holds which role.</p>
      <div className="thin-scroll mt-8 overflow-x-auto max-md:hidden">
        <table className="w-full min-w-230 table-fixed text-left">
          <thead><tr className="border-b-2 border-ink text-ink"><th scope="col" className="w-32 py-2.5"><span className="sr-only">Record</span></th>{people.map(name => <th key={name} scope="col" className="py-2.5 pr-5 align-bottom font-semibold">{name}</th>)}</tr></thead>
          <tbody>{duties.map(duty => <tr key={duty.name} className="border-b border-line align-top"><th scope="row" className="py-3.5 pr-5 font-semibold text-ink">{duty.name}</th>{duty.cells.map((cell, index) => <td key={people[index]} className="py-3.5 pr-5">{cell || <span className="text-muted">No access</span>}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="mt-6 md:hidden">
        {duties.map(duty => (
          <details key={duty.name} className="border-b border-line">
            <summary className="py-3 font-semibold text-ink">{duty.name}</summary>
            <dl className="grid gap-2.5 pb-4">{duty.cells.map((cell, index) => cell && <div key={people[index]}><dt className="text-sm text-muted">{people[index]}</dt><dd className="text-ink">{cell}</dd></div>)}</dl>
          </details>
        ))}
      </div>
    </section>
  )
}
