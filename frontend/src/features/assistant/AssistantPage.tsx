import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader, Tabs } from '@/components/ui'
import LessonTool from './LessonTool'
import QuizMaker from './QuizMaker'

type Tool = 'quiz' | 'lesson'

export default function AssistantPage() {
  const [params, setParams] = useSearchParams()
  const [text, setText] = useState('')
  const tool: Tool = params.get('tool') === 'lesson' ? 'lesson' : 'quiz'
  return (
    <>
      <PageHeader title="Teaching assistant" description="Paste what you teach from. The assistant drafts, you check and change it, and nothing reaches students until you assign it." />
      <Tabs label="Assistant tools" value={tool} onChange={value => setParams({ tool: value })} items={[{ value: 'quiz', label: 'Make a quiz' }, { value: 'lesson', label: 'Plan a lesson' }]} />
      {tool === 'quiz' ? <QuizMaker text={text} onText={setText} /> : <LessonTool text={text} onText={setText} />}
    </>
  )
}
