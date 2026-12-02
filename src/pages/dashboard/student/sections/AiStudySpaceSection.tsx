import { useState } from 'react'
import { StudentSectionHeader } from '../components'

export type AiToolKind =
  | 'assistant'
  | 'roadmap'
  | 'planner'
  | 'quiz-generator'
  | 'exam-preparation'
  | 'performance'
  | 'notes'

const TOOL_COPY: Record<AiToolKind, { title: string; subtitle: string; defaultPrompt: string }> = {
  assistant: {
    title: 'AI study assistant',
    subtitle: 'Draft study prompts or break down tricky topics locally (connect your AI endpoint later).',
    defaultPrompt: 'Explain tree traversal order with a small example.',
  },
  roadmap: {
    title: 'Learning roadmap',
    subtitle: 'Outline weekly milestones for your semester subjects.',
    defaultPrompt: 'Build a 4-week revision plan for Data Structures.',
  },
  planner: {
    title: 'Study planner',
    subtitle: 'Organize focused study blocks around upcoming deadlines.',
    defaultPrompt: 'Plan two 45-minute study sessions for today.',
  },
  'quiz-generator': {
    title: 'Quiz generator',
    subtitle: 'Prepare practice questions from a topic outline.',
    defaultPrompt: 'Create 5 short review questions on graph algorithms.',
  },
  'exam-preparation': {
    title: 'Exam preparation',
    subtitle: 'Summarize high-priority topics before exams.',
    defaultPrompt: 'List core topics to revise for mid-term exams.',
  },
  performance: {
    title: 'Performance analysis',
    subtitle: 'Reflect on recent scores and identify areas to practice.',
    defaultPrompt: 'Summarize my strengths and weak spots across recent quizzes.',
  },
  notes: {
    title: 'Notes & flashcards',
    subtitle: 'Turn key concepts into concise revision prompts.',
    defaultPrompt: 'Turn key definitions into quick Q&A flashcards.',
  },
}

export default function AiStudySpaceSection({ tool }: { tool: AiToolKind }) {
  const meta = TOOL_COPY[tool]
  const [prompt, setPrompt] = useState(meta.defaultPrompt)
  const [savedBriefs, setSavedBriefs] = useState<string[]>([
    `${meta.defaultPrompt} (Local study note)`,
  ])

  function handleSaveBrief(e: React.FormEvent) {
    e.preventDefault()
    if (!prompt.trim()) return
    setSavedBriefs(prev => [prompt.trim(), ...prev])
  }

  return (
    <section className="page-stack">
      <StudentSectionHeader title={meta.title} subtitle={meta.subtitle} />

      <form className="surface-card student-form-stack" onSubmit={handleSaveBrief}>
        <label>
          Study prompt / plan note
          <textarea
            rows={3}
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
          />
        </label>
        <div className="student-section-actions">
          <button type="submit" className="primary-button">Save to study list</button>
          <span className="demo-data-note">Frontend-only workspace · No external AI backend connected yet.</span>
        </div>
      </form>

      <div className="surface-card">
        <h3>Saved study prompts</h3>
        <ul className="student-list">
          {savedBriefs.map((entry, idx) => (
            <li key={`${idx}-${entry.slice(0, 16)}`} className="student-list-row">
              <span>{entry}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
