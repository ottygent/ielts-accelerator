import { describe, expect, it } from 'vitest'
import { createPlan, listeningQuestions, listeningScript, readingQuestions, scoreReading } from './practice'

describe('reading scoring', () => {
  it('scores exact answers and returns explanations', () => {
    const answers = Object.fromEntries(readingQuestions.map((q) => [q.id, q.answer]))
    const result = scoreReading(answers)
    expect(result.correct).toBe(4)
    expect(result.details.every((item) => item.correct)).toBe(true)
    expect(result.details[0].question.explanation.length).toBeGreaterThan(30)
  })

  it('does not reward blank or approximate answers', () => {
    expect(scoreReading({ r1: 'false' }).correct).toBe(0)
  })
})

describe('listening material', () => {
  it('uses original practice material with answer explanations and distractor rules', () => {
    expect(listeningScript.length).toBeGreaterThan(500)
    expect(listeningQuestions).toHaveLength(4)
    expect(listeningQuestions.every((item) => item.options.includes(item.answer))).toBe(true)
    expect(listeningQuestions.every((item) => item.trap.length > 25)).toBe(true)
  })
})

describe('adaptive plan', () => {
  it('creates seven sessions led by the weakest skill', () => {
    const plan = createPlan(7, 'writing', 7)
    expect(plan).toHaveLength(7)
    expect(plan.slice(0, 3).every((item) => item.skill === 'writing')).toBe(true)
    expect(plan[0].target).toBe('Band 7.0 behaviour')
  })
})
