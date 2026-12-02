import { useMemo, useState } from 'react'
import { INITIAL_COURSES, type AcademicCourseItem } from '../../../../data/dashboardData'
import { StudentEmptyState, StudentSearchFilter, StudentSectionHeader } from '../components'

interface ClassesSubjectsSectionProps {
  mode: 'classes' | 'subjects'
}

export default function ClassesSubjectsSection({ mode }: ClassesSubjectsSectionProps) {
  const [courses] = useState<AcademicCourseItem[]>(INITIAL_COURSES)
  const [query, setQuery] = useState('')
  const [semesterFilter, setSemesterFilter] = useState('ALL')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return courses.filter(c => {
      const matchesSem = semesterFilter === 'ALL' || c.semester === semesterFilter
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.assignedTeacher.toLowerCase().includes(q)
      return matchesSem && matchesQuery
    })
  }, [courses, query, semesterFilter])

  const isClasses = mode === 'classes'

  return (
    <section className="page-stack">
      <StudentSectionHeader
        title={isClasses ? 'My classes' : 'Subjects'}
        subtitle={
          isClasses
            ? 'View active class sections, instructors, and schedules for your enrolled courses.'
            : 'Browse subject codes, credit hours, semester offerings, and assigned faculty.'
        }
      />

      <div className="surface-card">
        <StudentSearchFilter
          query={query}
          onQueryChange={setQuery}
          placeholder={isClasses ? 'Search classes or instructors…' : 'Search by subject code or title…'}
          filterValue={semesterFilter}
          onFilterChange={setSemesterFilter}
          filterOptions={[
            { label: 'All semesters', value: 'ALL' },
            { label: 'Semester VI', value: 'Semester VI' },
          ]}
        />

        {filtered.length === 0 ? (
          <StudentEmptyState
            title={isClasses ? 'No matching classes' : 'No matching subjects'}
            description="Clear your search or select another semester."
          />
        ) : (
          <div className="student-table-wrap">
            <table className="student-table">
              <thead>
                <tr>
                  <th>{isClasses ? 'Class / Code' : 'Code'}</th>
                  <th>{isClasses ? 'Course & Sections' : 'Subject'}</th>
                  <th>Instructor</th>
                  <th>{isClasses ? 'Semester' : 'Credits & Semester'}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(course => (
                  <tr key={course.id}>
                    <td><strong>{course.code}</strong></td>
                    <td>
                      <strong>{course.title}</strong>
                      {isClasses && <div><small>Sections: {course.sections.join(', ')}</small></div>}
                    </td>
                    <td>{course.assignedTeacher}</td>
                    <td>{isClasses ? course.semester : `${course.credits} credits · ${course.semester}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
