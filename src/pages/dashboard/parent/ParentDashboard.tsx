import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { PARENT_CHILDREN } from './data/parentMockData'
import ParentOverviewSection from './sections/ParentOverviewSection'
import StudentDossierSection from './sections/StudentDossierSection'
import ChildSubjectsSection from './sections/ChildSubjectsSection'
import ChildTeachersSection from './sections/ChildTeachersSection'
import ChildAttendanceSection from './sections/ChildAttendanceSection'
import ChildAssignmentsSection from './sections/ChildAssignmentsSection'
import ChildTestsExamsSection from './sections/ChildTestsExamsSection'
import ChildResultsSection from './sections/ChildResultsSection'
import ParentInsightsAndAccountSections from './sections/ParentInsightsAndAccountSections'
import './parent.css'

export default function ParentDashboard() {
  const [selectedChildId, setSelectedChildId] = useState<string>(PARENT_CHILDREN[0].studentId)
  const activeChild =
    PARENT_CHILDREN.find(c => c.studentId === selectedChildId) ?? PARENT_CHILDREN[0]

  return (
    <div className="parent-shell">
      <Routes>
        <Route
          index
          element={
            <ParentOverviewSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="student-overview"
          element={
            <StudentDossierSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="subjects"
          element={
            <ChildSubjectsSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="teachers"
          element={
            <ChildTeachersSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="attendance"
          element={
            <ChildAttendanceSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="assignments"
          element={
            <ChildAssignmentsSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="tests"
          element={
            <ChildTestsExamsSection
              mode="tests"
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="examinations"
          element={
            <ChildTestsExamsSection
              mode="examinations"
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="results"
          element={
            <ChildResultsSection
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="ai/summary"
          element={
            <ParentInsightsAndAccountSections
              kind="summary"
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="notifications"
          element={
            <ParentInsightsAndAccountSections
              kind="notifications"
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route
          path="profile"
          element={
            <ParentInsightsAndAccountSections
              kind="profile"
              childrenList={PARENT_CHILDREN}
              child={activeChild}
              onSelectChild={setSelectedChildId}
            />
          }
        />
        <Route path="*" element={<Navigate to="/app/parent" replace />} />
      </Routes>
    </div>
  )
}
