import { heading, section } from './styles'

const steps = [
  ['The office sets up the college', 'Departments, programs, subjects, terms and the attendance rule.'],
  ['People request accounts', 'They sign up with their roll number or employee ID.'],
  ['The office approves them', 'Nobody gets in, and no role is given, without this check.'],
  ['Teachers open classes', 'Students join with a six-letter code. Notes, coursework and attendance start from there.'],
]

export default function Setup() {
  return (
    <section id="setup" className="border-t border-line">
      <div className={`${section} grid gap-8 py-24 max-md:py-16 lg:grid-cols-[1fr_1.2fr]`}>
        <h2 className={`${heading} max-w-[14ch]`}>How a college gets started</h2>
        <ol className="border-t border-line">
          {steps.map(([title, text], index) => (
            <li key={title} className="grid grid-cols-[32px_minmax(0,1fr)] border-b border-line py-4 text-[17px]">
              <span className="text-muted tabular-nums">{index + 1}</span>
              <span><span className="block font-semibold text-ink">{title}</span><span>{text}</span></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
