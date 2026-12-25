/**
 * A small study engine that works from the words of a note alone: no AI model.
 *
 * Demo mode and the landing page use it so notes, quizzes and chat really work
 * before the backend has a model. In production Django answers these requests.
 */
import type { Question } from '@/types'

const STOP = new Set('a an and are as at be been being but by can could did do does for from had has have how i if in into is it its may more most must no not of on or our should so than that the their them then there these they this to was we were what when where which while who why will with would you your about each every also only same use used using between because after before over under give explain tell me my show'.split(' '))

export const sentencesOf = (text: string) => text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+/g)?.map(item => item.trim()).filter(item => item.length > 20) ?? []

/** heaps → heap, balancing → balanc. Rough, but enough to match a question to a sentence. */
const stem = (word: string) => word.replace(/(ing|edly|ed|es|s|ly)$/, '')
const wordsOf = (text: string) => (text.toLowerCase().match(/[a-z0-9*]+/g) ?? []).filter(word => word.length > 1 && !STOP.has(word)).map(stem)

type Definition = { term: string; /** With its article, for use inside a sentence: 'a heap'. */ name: string; plural: boolean; meaning: string; sentence: string }

/** Finds "A heap is ..." and "Semaphores are ..." sentences. */
export function definitionsOf(text: string): Definition[] {
  const found: Definition[] = []
  for (const sentence of sentencesOf(text)) {
    const match = sentence.match(/^(An?\s|The\s)?([A-Za-z0-9][\w*()’'/ -]{1,48}?)\s+(is|are|means|measures|stores|gives|happens when)\s+(.{12,})[.!?]$/)
    if (!match) continue
    const article = (match[1] ?? '').trim().toLowerCase(), term = match[2].trim(), verb = match[3], rest = match[4]
    if (/^(it|this|that|these|they|there|each|both|one|you|we|if|when|return|to|every|most)\b/i.test(term) || /\b(when|if|and|which)\b/i.test(term) || term.split(' ').length > 5) continue
    if (found.some(item => item.term.toLowerCase() === term.toLowerCase())) continue
    found.push({ term: term.charAt(0).toUpperCase() + term.slice(1), name: `${article} ${lower(term)}`.trim(), plural: verb === 'are', meaning: verb === 'is' || verb === 'are' || verb === 'means' ? rest : `${verb} ${rest}`, sentence })
  }
  return found
}

function scores(text: string) {
  const counts = new Map<string, number>()
  for (const word of wordsOf(text)) counts.set(word, (counts.get(word) ?? 0) + 1)
  return (sentence: string) => { const words = wordsOf(sentence); return words.reduce((sum, word) => sum + (counts.get(word) ?? 0), 0) / Math.sqrt(words.length || 1) }
}

export function summarise(text: string) {
  const sentences = sentencesOf(text), score = scores(text)
  const best = [...sentences].sort((a, b) => score(b) - score(a)).slice(0, Math.min(5, Math.ceil(sentences.length / 2)))
  return { points: sentences.filter(item => best.includes(item)), terms: definitionsOf(text).slice(0, 8).map(item => item.term) }
}

export const makeCards = (text: string) => definitionsOf(text).slice(0, 12).map(item => ({ front: `What ${item.plural ? 'are' : 'is'} ${item.name}?`, back: item.sentence }))

/** Rotates by a step that depends on the index, so quizzes are varied but repeatable. */
function place(correct: string, wrong: string[], index: number): { options: string[]; answer: number } {
  const answer = (index * 3 + 1) % (wrong.length + 1)
  return { options: [...wrong.slice(0, answer), correct, ...wrong.slice(answer)], answer }
}

export function makeQuiz(text: string, count = 5): Question[] {
  const definitions = definitionsOf(text)
  if (definitions.length < 4) return []
  return definitions.slice(0, count).map((item, index) => {
    const others = [...definitions.slice(index + 1), ...definitions.slice(0, index)].slice(0, 3)
    const byTerm = index % 2 === 0
    const mine = byTerm ? item.term : sentenceCase(item.meaning)
    return {
      id: `g${index + 1}`,
      prompt: byTerm ? `Which term fits this description: “${item.meaning}”?` : `Which statement describes ${item.name}?`,
      ...place(mine, others.map(other => (byTerm ? other.term : sentenceCase(other.meaning))), index),
    }
  })
}
const sentenceCase = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const lower = (term: string) => (/^[A-Z][a-z]/.test(term) ? term.charAt(0).toLowerCase() + term.slice(1) : term)

export type Source = { id: string; title: string; body: string }

/** Answers from the closest sentences, and says which note each one came from. */
export function answerFrom(question: string, sources: Source[]) {
  const asked = new Set(wordsOf(question))
  if (/\b(summar|main point|key point|overview)/i.test(question) && sources.length === 1) {
    return { text: `The main points of “${sources[0].title}”:`, quotes: summarise(sources[0].body).points.slice(0, 4).map(text => ({ noteId: sources[0].id, noteTitle: sources[0].title, text })) }
  }
  const ranked = sources.flatMap(source => {
    const title = wordsOf(source.title)
    return sentencesOf(source.body).map((text, order) => {
      const words = new Set(wordsOf(text))
      const hits = [...asked].filter(word => words.has(word)).length
      return { source, text, order, score: hits + (hits ? [...asked].filter(word => title.includes(word)).length * 0.5 : 0) - order * 0.001 }
    })
  }).filter(item => item.score >= Math.min(1, asked.size)).sort((a, b) => b.score - a.score)
  if (!asked.size || ranked.length === 0) return { text: 'Your notes don’t cover that yet. Add a note on it, or ask your teacher in the class stream.', quotes: [] }
  const top = ranked.filter(item => item.score >= ranked[0].score * 0.6).slice(0, 3).sort((a, b) => a.order - b.order)
  return { text: 'Here is what your notes say:', quotes: top.map(item => ({ noteId: item.source.id, noteTitle: item.source.title, text: item.text })) }
}

export function lessonPlan(text: string, minutes: number) {
  const { points } = summarise(text)
  const terms = definitionsOf(text).map(item => item.name)
  const share = (part: number) => Math.max(5, Math.round((minutes * part) / 5) * 5)
  const blocks = [
    { title: 'Warm up', minutes: share(0.12), detail: `Ask what students remember about ${terms[0] ?? 'the last class'}. Take two or three answers.` },
    { title: 'Explain', minutes: share(0.38), detail: points.slice(0, 3).join(' ') },
    { title: 'Work an example together', minutes: share(0.25), detail: terms.length > 1 ? `Solve one problem on the board that uses ${terms.slice(1, 3).join(' and ')}.` : 'Solve one problem on the board, step by step.' },
  ]
  const used = blocks.reduce((sum, item) => sum + item.minutes, 0)
  return { goals: terms.slice(0, 4).map(term => `Explain ${term} in their own words`), blocks: [...blocks, { title: 'Check and close', minutes: Math.max(5, minutes - used), detail: 'Give a short quiz from this material and review the question most people missed.' }] }
}
