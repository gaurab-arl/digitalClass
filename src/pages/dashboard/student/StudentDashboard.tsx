import { Navigate, Route, Routes } from 'react-router-dom'
import {
  AiStudySpaceSection,
  ClassesSubjectsSection,
  CommunityAccountSection,
  OverviewSection,
  ResultsAttendanceExamsSection,
  StudyWorkSection,
} from './sections'
import './student.css'

export default function StudentDashboard() {
  return (
    <div className="student-workspace-container">
      <Routes>
        <Route index element={<OverviewSection />} />
        <Route path="classes" element={<ClassesSubjectsSection mode="classes" />} />
        <Route path="subjects" element={<ClassesSubjectsSection mode="subjects" />} />
        <Route path="notes" element={<StudyWorkSection kind="notes" />} />
        <Route path="assignments" element={<StudyWorkSection kind="assignments" />} />
        <Route path="tests" element={<StudyWorkSection kind="tests" />} />
        <Route path="quizzes" element={<StudyWorkSection kind="quizzes" />} />
        <Route path="back-subjects" element={<StudyWorkSection kind="back-subjects" />} />
        <Route path="results" element={<ResultsAttendanceExamsSection kind="results" />} />
        <Route path="attendance" element={<ResultsAttendanceExamsSection kind="attendance" />} />
        <Route path="examinations" element={<ResultsAttendanceExamsSection kind="examinations" />} />
        <Route path="ai/assistant" element={<AiStudySpaceSection tool="assistant" />} />
        <Route path="ai/roadmap" element={<AiStudySpaceSection tool="roadmap" />} />
        <Route path="ai/planner" element={<AiStudySpaceSection tool="planner" />} />
        <Route path="ai/quiz-generator" element={<AiStudySpaceSection tool="quiz-generator" />} />
        <Route path="ai/exam-preparation" element={<AiStudySpaceSection tool="exam-preparation" />} />
        <Route path="ai/performance" element={<AiStudySpaceSection tool="performance" />} />
        <Route path="ai/notes" element={<AiStudySpaceSection tool="notes" />} />
        <Route path="resources" element={<CommunityAccountSection kind="resources" />} />
        <Route path="complaints" element={<CommunityAccountSection kind="complaints" />} />
        <Route path="feedback" element={<CommunityAccountSection kind="feedback" />} />
        <Route path="notifications" element={<CommunityAccountSection kind="notifications" />} />
        <Route path="profile" element={<CommunityAccountSection kind="profile" />} />
        <Route path="*" element={<Navigate to="/app/student" replace />} />
      </Routes>
    </div>
  )
}
