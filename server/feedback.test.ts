import { describe, expect, it } from 'vitest'
import { demoFeedback, feedbackSystemPrompt, validateFeedbackRequest } from './feedback.js'

describe('feedback input', () => {
  it('rejects short responses and invalid bands', () => {
    expect(() => validateFeedbackRequest({ skill: 'writing', prompt: 'A valid prompt here', response: 'short', targetBand: 7 })).toThrow(/40 characters/)
    expect(() => validateFeedbackRequest({ skill: 'writing', prompt: 'A valid prompt here', response: 'A'.repeat(80), targetBand: 10 })).toThrow(/between 4 and 9/)
  })
})

describe('demo coach', () => {
  it('returns four writing criteria and an unofficial-score warning', () => {
    const feedback = demoFeedback({ skill: 'writing', prompt: 'Discuss both views and give your opinion.', response: ('This paragraph explains a claim because the mechanism matters. However, a qualification is needed. For example, policy effects differ across groups.\n\n').repeat(3), targetBand: 7 })
    expect(feedback.criteria).toHaveLength(4)
    expect(feedback.criteria.map((item) => item.name)).toContain('Task response')
    expect(feedback.disclaimer).toMatch(/not an official/i)
    expect(feedback.betterPlan.length).toBeGreaterThanOrEqual(4)
  })

  it('does not pretend to score pronunciation from a transcript', () => {
    const feedback = demoFeedback({ skill: 'speaking', prompt: 'Describe a skill you learned.', response: 'I learned a technical skill because I practised every day. However, the most useful change was reviewing my mistakes and trying again with a clearer plan.', targetBand: 7 })
    expect(feedback.criteria.find((item) => item.name === 'Pronunciation')?.evidence).toMatch(/cannot be judged/i)
  })

  it('instructs the provider to be conservative', () => {
    expect(feedbackSystemPrompt()).toMatch(/conservative/)
    expect(feedbackSystemPrompt()).toMatch(/never claim to be an official examiner/i)
  })
})
