import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, Check, ChevronDown, ClipboardCheck, CornerDownLeft, FileText, Lightbulb, Plus, Sparkles, WandSparkles } from 'lucide-react'
import { roleFromString } from '../data/platform'

const tools: Record<string, { title: string; subtitle: string; icon: typeof Sparkles; prompt: string; kind: 'chat' | 'tool' }> = {
  assistant: { title: 'AI academic assistant', subtitle: 'A focused study partner, grounded in your classes.', icon: Sparkles, prompt: 'What would you like to understand today?', kind: 'chat' },
  roadmap: { title: 'Learning roadmap', subtitle: 'Break a bigger learning goal into a sequence of manageable steps.', icon: Lightbulb, prompt: 'Build a roadmap', kind: 'tool' },
  planner: { title: 'Study planner', subtitle: 'Organize your time around classes, deadlines and exam dates.', icon: CalendarDays, prompt: 'Plan a study week', kind: 'tool' },
  'quiz-generator': { title: 'Quiz generator', subtitle: 'Turn what you are learning into targeted practice.', icon: ClipboardCheck, prompt: 'Create a practice quiz', kind: 'tool' },
  'exam-preparation': { title: 'Exam preparation', subtitle: 'Bring revision plans, key topics and practice into one workspace.', icon: BookOpen, prompt: 'Create an exam review plan', kind: 'tool' },
  performance: { title: 'Performance analysis', subtitle: 'Review patterns in your academic progress and decide what to focus on.', icon: FileText, prompt: 'Review my recent progress', kind: 'tool' },
  notes: { title: 'Notes & flashcards', subtitle: 'Create a clear summary and a set of cards from your study notes.', icon: FileText, prompt: 'Summarize my notes', kind: 'tool' },
  tools: { title: 'AI teaching tools', subtitle: 'Prepare lesson outlines and differentiated practice activities.', icon: WandSparkles, prompt: 'Prepare a lesson outline', kind: 'tool' },
  summary: { title: 'AI academic summary', subtitle: 'A plain-language view of the latest academic updates.', icon: FileText, prompt: 'Summarize academic progress', kind: 'tool' },
  management: { title: 'AI management', subtitle: 'Review AI availability, usage and school-level controls.', icon: WandSparkles, prompt: 'Review AI settings', kind: 'tool' },
}

type Message = { role: 'assistant' | 'user'; text: string }

export default function AiLearningPage() {
  const { role: roleParam, tool: toolParam = 'assistant' } = useParams()
  const role = roleFromString(roleParam)
  const currentTool = tools[toolParam] ?? tools.assistant
  const ToolIcon = currentTool.icon
  const [subject, setSubject] = useState('Data Structures')
  const [prompt, setPrompt] = useState('')
  const [activeThread, setActiveThread] = useState('Binary trees, explained simply')
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Hi Gaurab. I can help you study Data Structures, review your class notes or plan your next revision session. Where should we begin?' },
  ])
  const [generated, setGenerated] = useState(false)
  const suggestions = useMemo(() => toolParam === 'planner'
    ? ['Make a plan for my quiz', 'Help me fit in 30 minutes a day', 'Plan a balanced revision week']
    : toolParam === 'quiz-generator'
      ? ['Generate 5 practice questions', 'Focus on binary trees', 'Make it a little harder']
      : ['Explain this in simple terms', 'Show me a worked example', 'Help me check my understanding'], [toolParam])

  function sendMessage(text = prompt) {
    const clean = text.trim()
    if (!clean) return
    setMessages(current => [...current,
      { role: 'user', text: clean },
      { role: 'assistant', text: `Here’s a useful way to approach “${clean}”: start by identifying the key idea, then work through one small example from ${subject}. This is a local preview response—not an AI service connection.` },
    ])
    setPrompt('')
  }

  return (
    <div className="page-stack ai-page">
      <div className="breadcrumb"><Link to={`/app/${role}`}>Overview</Link><span>/</span><span>AI study space</span><span>/</span><span>{currentTool.title}</span></div>
      <header className="ai-page-heading">
        <span className="ai-page-icon"><ToolIcon size={20} /></span>
        <div><span className="page-eyebrow">YOUR DIGITALCLASS STUDY SPACE</span><h1>{currentTool.title}</h1><p>{currentTool.subtitle}</p></div>
        <span className="preview-chip"><span /> LOCAL PREVIEW</span>
      </header>
      {currentTool.kind === 'chat' ? (
        <section className="ai-workspace">
          <aside className="ai-history">
            <div className="ai-history-heading"><strong>Recent conversations</strong><button className="icon-button" aria-label="Start a new conversation" onClick={() => { setMessages([]); setActiveThread('New conversation') }}><Plus size={17} /></button></div>
            <button className={`ai-thread ${activeThread.includes('Binary') ? 'ai-thread-active' : ''}`} onClick={() => { setActiveThread('Binary trees, explained simply'); setMessages([{ role: 'assistant', text: 'A binary tree is a structure where each node can have up to two children. Let’s start with how to read one, then compare depth-first and breadth-first traversal.' }]) }}><BookOpen size={15} /><span><strong>Binary trees, explained simply</strong><small>Computer Science · Today</small></span></button>
            <button className={`ai-thread ${activeThread.includes('revision') ? 'ai-thread-active' : ''}`} onClick={() => { setActiveThread('A revision plan for this week'); setMessages([{ role: 'assistant', text: 'A balanced week can start with one focused topic each day, plus a short review at the end of the week. Your Data Structures quiz is the closest deadline.' }]) }}><CalendarDays size={15} /><span><strong>A revision plan for this week</strong><small>Study planning · Yesterday</small></span></button>
            <div className="ai-history-context"><span className="section-kicker">CURRENT CONTEXT</span><strong>{subject}</strong><small>Semester VI · CSC 306</small><span className="context-divider" /><span><Check size={13} /> Syllabus context enabled</span></div>
          </aside>
          <div className="ai-conversation">
            <header className="conversation-header"><div><strong>{activeThread}</strong><span>Study conversation · Local preview</span></div><label className="context-select"><BookOpen size={14} /><select value={subject} onChange={event => setSubject(event.target.value)}><option>Data Structures</option><option>Artificial Intelligence</option><option>Web Development</option></select><ChevronDown size={13} /></label></header>
            <div className="conversation-messages" aria-live="polite">
              {messages.length === 0 && <div className="conversation-empty"><span className="conversation-empty-icon"><Sparkles size={22} /></span><h2>{currentTool.prompt}</h2><p>Choose a study action or type a question below to start.</p></div>}
              {messages.map((message, index) => <article className={`chat-message chat-message-${message.role}`} key={`${message.role}-${index}`}>
                {message.role === 'assistant' && <span className="chat-avatar"><Sparkles size={15} /></span>}
                <p>{message.text}</p>
              </article>)}
            </div>
            <div className="conversation-composer">
              <div className="prompt-suggestions">{suggestions.map(value => <button key={value} onClick={() => sendMessage(value)}>{value}</button>)}</div>
              <form className="chat-input-form" onSubmit={event => { event.preventDefault(); sendMessage() }}>
                <textarea value={prompt} onChange={event => setPrompt(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage() } }} rows={2} aria-label="Write a question" placeholder="Ask a question about your coursework…" />
                <button disabled={!prompt.trim()} aria-label="Send message"><CornerDownLeft size={17} /></button>
              </form>
              <small>Responses are simulated for this frontend preview. Always check AI-generated study material.</small>
            </div>
          </div>
        </section>
      ) : (
        <section className="ai-tool-layout">
          <div className="ai-tool-main">
            <header className="ai-tool-card-heading"><span className="section-kicker">BUILD A PERSONALIZED STUDY ACTIVITY</span><h2>{currentTool.prompt}</h2><p>Choose your class and preferences. Results are generated locally as a UI preview.</p></header>
            <form className="ai-tool-form" onSubmit={event => { event.preventDefault(); setGenerated(true) }}>
              <label>Subject<select value={subject} onChange={event => setSubject(event.target.value)}><option>Data Structures</option><option>Artificial Intelligence</option><option>Web Development</option><option>Database Systems</option></select></label>
              {toolParam === 'planner' ? <><label>Available study time<select><option>30 minutes a day</option><option>1 hour a day</option><option>2 hours a day</option></select></label><label>Next important date<input type="date" defaultValue="2026-11-28" /></label></>
                : toolParam === 'quiz-generator' ? <><label>Number of questions<select><option>5 questions</option><option>10 questions</option><option>15 questions</option></select></label><label>Difficulty<select><option>Balanced</option><option>Foundational</option><option>Advanced</option></select></label></>
                  : <label>What would you like to work on?<textarea rows={4} placeholder="Add a topic, learning goal or a few lines from your notes…" /></label>}
              <button className="primary-button"><Sparkles size={15} /> Create a preview</button>
            </form>
            {generated && <div className="generated-preview" role="status"><span className="generated-check"><Check size={16} /></span><div><strong>Your {currentTool.title.toLowerCase()} preview is ready</strong><p>A local preview for {subject}: start by reviewing the key definitions, work through one example, and finish with a short self-check. No external AI service was contacted.</p><button onClick={() => setGenerated(false)}>Adjust preferences <ArrowRight size={14} /></button></div></div>}
          </div>
          <aside className="ai-tool-aside"><img src={subject === 'Artificial Intelligence' ? 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80' : 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80'} alt="Students working together on a study plan" /><span className="section-kicker">A GOOD PLACE TO START</span><h3>Small, steady steps add up.</h3><p>Pair your study tools with course materials and advice from your teachers.</p><Link to={`/app/${role}/resources`}>Browse learning resources <ArrowRight size={14} /></Link></aside>
        </section>
      )}
      <p className="demo-data-note">DigitalClass AI tools are represented as interactive frontend previews and are not connected to an AI service.</p>
    </div>
  )
}
