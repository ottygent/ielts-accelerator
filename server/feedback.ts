export type Skill = 'writing' | 'speaking'

export interface FeedbackRequest {
  skill: Skill
  prompt: string
  response: string
  targetBand: number
  taskType?: 'task1' | 'task2' | 'part2'
}

export interface Criterion {
  name: string
  band: number
  evidence: string
  nextMove: string
}

export interface CoachFeedback {
  estimatedBand: number
  disclaimer: string
  headline: string
  strengths: string[]
  priorityFixes: string[]
  criteria: Criterion[]
  corrections: Array<{ original: string; improved: string; why: string }>
  betterPlan: string[]
  modelExcerpt: string
  nextDrill: string
}

const clampBand = (value: number) => Math.max(4, Math.min(9, Math.round(value * 2) / 2))
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean)

export function validateFeedbackRequest(input: unknown): FeedbackRequest {
  if (!input || typeof input !== 'object') throw new Error('Invalid request')
  const value = input as Record<string, unknown>
  const skill = value.skill
  const prompt = String(value.prompt ?? '').trim()
  const response = String(value.response ?? '').trim()
  const targetBand = Number(value.targetBand)
  if (skill !== 'writing' && skill !== 'speaking') throw new Error('Skill must be writing or speaking')
  if (prompt.length < 10) throw new Error('Prompt is required')
  if (response.length < 40) throw new Error('Write at least 40 characters for useful feedback')
  if (!Number.isFinite(targetBand) || targetBand < 4 || targetBand > 9) throw new Error('Target band must be between 4 and 9')
  return { skill, prompt, response, targetBand, taskType: value.taskType as FeedbackRequest['taskType'] }
}

export function demoFeedback(input: FeedbackRequest): CoachFeedback {
  const count = words(input.response).length
  const paragraphs = input.response.split(/\n\s*\n/).filter((p) => p.trim()).length
  const linkers = (input.response.match(/\b(however|therefore|although|while|because|consequently|for example|in contrast)\b/gi) ?? []).length
  const base = input.skill === 'writing'
    ? 5.5 + (count >= 180 ? 0.5 : 0) + (count >= 250 ? 0.5 : 0) + (paragraphs >= 4 ? 0.5 : 0) + (linkers >= 3 ? 0.5 : 0)
    : 5.5 + (count >= 80 ? 0.5 : 0) + (count >= 140 ? 0.5 : 0) + (linkers >= 2 ? 0.5 : 0)
  const estimatedBand = clampBand(base)
  const names = input.skill === 'writing'
    ? ['Task response', 'Coherence & cohesion', 'Lexical resource', 'Grammar range & accuracy']
    : ['Fluency & coherence', 'Lexical resource', 'Grammar range & accuracy', 'Pronunciation']
  const criteria = names.map((name, index) => ({
    name,
    band: clampBand(estimatedBand + (index === 0 ? 0 : index === 3 ? -0.5 : 0)),
    evidence: index === 0 ? 'The response addresses the central issue and maintains a recognizable position.' : index === 1 ? `The response uses ${linkers} explicit linking signals; paragraph or idea progression is partly visible.` : index === 2 ? 'Vocabulary communicates the argument, but several terms remain general rather than precise.' : input.skill === 'speaking' ? 'Pronunciation cannot be judged from a transcript; review the recording for stress, chunking and intelligibility.' : 'Sentence forms show some range, but accuracy should be checked clause by clause.',
    nextMove: index === 0 ? 'State the thesis early and make every main idea answer the exact task.' : index === 1 ? 'Use one controlling idea per paragraph and link logic, not just sentences.' : index === 2 ? 'Replace vague words with topic-specific collocations you can use accurately.' : input.skill === 'speaking' ? 'Shadow one model sentence, then re-record with clear thought groups.' : 'Edit in passes: sentence boundaries, verbs, articles, then punctuation.',
  }))
  return {
    estimatedBand,
    disclaimer: 'Practice estimate only — not an official IELTS score. A transcript cannot measure pronunciation, and automated feedback can be wrong.',
    headline: estimatedBand >= input.targetBand ? 'You are showing target-band features; make them more consistent.' : 'Your fastest gain is to improve task control before adding advanced vocabulary.',
    strengths: ['A clear attempt to answer the task rather than list memorized phrases.', 'Ideas are understandable and include at least one line of explanation.'],
    priorityFixes: count < (input.skill === 'writing' ? 220 : 100) ? ['Develop each claim with a mechanism or concrete example.', 'Make the position explicit and consistent.', 'Use fewer memorized linkers; show the logical relationship directly.'] : ['Make examples prove the claim rather than decorate it.', 'Tighten vague nouns and repeated verbs.', 'Reserve two minutes for a targeted accuracy pass.'],
    criteria,
    corrections: [{ original: 'People have different opinions about this issue.', improved: 'The debate turns on whether short-term convenience justifies the long-term social cost.', why: 'The revision names the actual tension instead of using an empty opening.' }],
    betterPlan: ['Answer the precise question in one sentence.', 'Choose two distinct reasons, not two versions of the same reason.', 'For each reason: claim → mechanism → example → link back.', 'Add one qualification or counterpoint.', 'Finish by restating the judgment, not the topic.'],
    modelExcerpt: 'A stronger response would establish a qualified position immediately, then explain why the effect occurs. For example, instead of claiming that a policy is “beneficial,” identify who benefits, through what mechanism, and under which conditions the benefit may disappear.',
    nextDrill: 'Rewrite only your weakest paragraph in 8 minutes. Keep one claim, add one mechanism and one specific example, then compare it with the original.',
  }
}

export function feedbackSystemPrompt(): string {
  return `You are a careful IELTS practice coach. Evaluate using the public IELTS criteria, but never claim to be an official examiner. Give a conservative estimated practice band in 0.5 steps. Quote evidence from the learner response, distinguish high-impact problems from minor edits, explain exactly how to improve, and return JSON only. For speaking transcripts, do not score pronunciation; explicitly say audio is required.`
}

export function feedbackUserPrompt(input: FeedbackRequest): string {
  return `Skill: ${input.skill}\nTarget band: ${input.targetBand}\nTask: ${input.prompt}\nLearner response:\n${input.response}\n\nReturn this schema: {"estimatedBand":6.5,"disclaimer":"...","headline":"...","strengths":["..."],"priorityFixes":["..."],"criteria":[{"name":"...","band":6.5,"evidence":"...","nextMove":"..."}],"corrections":[{"original":"...","improved":"...","why":"..."}],"betterPlan":["..."],"modelExcerpt":"...","nextDrill":"..."}. Writing must have exactly four official criteria. Speaking must have exactly four official criteria, but pronunciation must be marked not assessable from transcript unless audio was analyzed.`
}
