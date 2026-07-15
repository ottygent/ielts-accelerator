export type SkillKey = 'overview' | 'listening' | 'reading' | 'writing' | 'speaking' | 'lexis' | 'review'

export interface ReadingQuestion {
  id: string
  type: 'True / False / Not Given' | 'Multiple choice' | 'Sentence completion'
  prompt: string
  options: string[]
  answer: string
  explanation: string
  trap: string
}

export const readingPassage = {
  title: 'The quiet redesign of urban shade',
  kicker: 'Practice passage · 560 words · Original material',
  paragraphs: [
    `For much of the twentieth century, city planners treated shade as an incidental benefit of street trees rather than as infrastructure. That view is changing as hotter summers expose large differences between neighbourhoods. A shaded pavement can feel markedly cooler than an exposed one, but the benefits are not distributed evenly: districts with fewer mature trees often have less public investment and higher concentrations of heat-vulnerable residents.`,
    `Planting more trees appears to be an obvious response, yet the practical problem is more complex. Young trees provide limited shade, require years of maintenance, and may fail when they are planted in compacted soil with little water. Species that grow quickly can create other costs if their roots damage pavements or if they cannot tolerate future drought. For this reason, some cities are combining long-term canopy plans with immediate structures such as fabric sails, covered bus stops and redesigned building edges.`,
    `Researchers evaluating these interventions distinguish air temperature from human thermal comfort. A narrow canopy may not substantially cool the air measured at a weather station, but it can reduce the solar radiation reaching a person's body. This can make walking safer even when the reported temperature barely changes. The distinction matters because projects judged only by city-wide temperature data may look ineffective despite producing meaningful local benefits.`,
    `There is also a question of behaviour. Shade does not automatically increase walking if routes remain unsafe, disconnected or inconvenient. In one comparative study, residents used shaded routes more frequently only where crossings and destinations were already accessible. The finding suggests that shade works best as part of a network rather than as an isolated object.`,
    `The most durable strategies therefore treat shade as a service with measurable standards. Instead of counting trees planted, planners can track the proportion of key walking routes protected at the hottest time of day, maintenance survival rates and access for vulnerable groups. These measures do not guarantee success, but they move attention from visible activity to experienced outcomes.`,
  ],
}

export const readingQuestions: ReadingQuestion[] = [
  { id: 'r1', type: 'True / False / Not Given', prompt: 'Historically, planners generally regarded shade as a core form of urban infrastructure.', options: ['True', 'False', 'Not Given'], answer: 'False', explanation: 'Paragraph 1 says shade was treated as an incidental benefit, which directly contradicts the statement.', trap: 'The passage says the view is changing now; do not project the present view into the past.' },
  { id: 'r2', type: 'Multiple choice', prompt: 'Why can a shade project help pedestrians without changing the weather-station reading?', options: ['It increases wind speed.', 'It reduces solar radiation on the body.', 'It makes people walk more quickly.', 'It lowers humidity across the city.'], answer: 'It reduces solar radiation on the body.', explanation: 'Paragraph 3 contrasts air temperature with thermal comfort and names reduced solar radiation as the mechanism.', trap: 'Choose the stated mechanism, not a plausible benefit that the passage never mentions.' },
  { id: 'r3', type: 'True / False / Not Given', prompt: 'The comparative study found that every shaded route attracted more pedestrians.', options: ['True', 'False', 'Not Given'], answer: 'False', explanation: 'Paragraph 4 limits the result: use rose only where crossings and destinations were already accessible.', trap: 'Absolute words such as “every” often conflict with a qualification in the passage.' },
  { id: 'r4', type: 'Sentence completion', prompt: 'The author recommends measuring experienced outcomes instead of simply counting ________.', options: ['trees planted', 'weather stations', 'walking speeds', 'bus stops'], answer: 'trees planted', explanation: 'The final paragraph explicitly contrasts route protection and survival measures with counting trees planted.', trap: 'Use words that complete both the meaning and grammar of the sentence.' },
]

export const listeningScript = `Good morning. I'm calling about the weekend photography workshop at the Riverside Arts Centre. The website says it begins at nine, but please note that registration opens at eight forty-five and the first class now starts at nine thirty. We made that change because several participants are travelling by train. You won't need a professional camera; a phone is suitable for the morning session. For the afternoon landscape walk, however, please bring a camera with a charged battery and wear waterproof shoes. Lunch is not included, although tea and fruit will be available. The standard fee is sixty-eight pounds. Students pay fifty-four pounds if they email a valid student card before Thursday. Finally, the meeting point is Studio B, not the main reception desk shown on the old map.`

export const listeningQuestions = [
  { id:'l1', prompt:'What time does the first class start?', options:['8:45','9:00','9:30','10:00'], answer:'9:30', explanation:'The speaker corrects the website information: registration is 8:45, but the class now starts at 9:30.', trap:'The recording gives an old time and a registration time before the final answer.' },
  { id:'l2', prompt:'What is required for the afternoon walk?', options:['A professional camera','A charged camera battery','A printed map','A packed lunch'], answer:'A charged camera battery', explanation:'A phone is enough in the morning, but the afternoon walk requires a camera with a charged battery.', trap:'Keep conditions attached to the correct part of the day.' },
  { id:'l3', prompt:'How much do students pay with valid proof?', options:['£45','£54','£64','£68'], answer:'£54', explanation:'The standard fee is £68; students pay £54 if proof is emailed before Thursday.', trap:'Numbers are classic distractors. Listen for the label attached to each amount.' },
  { id:'l4', prompt:'Where should participants meet?', options:['Main reception','Studio A','Studio B','Riverside station'], answer:'Studio B', explanation:'The speaker explicitly corrects the old map and says Studio B.', trap:'A correction near the end often replaces an earlier or expected location.' },
]

export const writingPrompt = `Some people believe cities should spend more on adapting public spaces to extreme heat, while others believe individuals should be responsible for protecting themselves. Discuss both views and give your own opinion.`

export const speakingPrompts = [
  'Describe a public place that changed the way you think about your city. You should say where it is, what happens there, how you use it, and explain why it changed your view.',
  'Describe a skill you learned faster than expected. You should say what it was, how you learned it, what made the method effective, and explain how you felt about the progress.',
]

export const vocabItems = [
  { sentence: 'The policy could _____ pressure on overcrowded public transport.', options: ['alleviate', 'delete', 'cancel', 'repair'], answer: 'alleviate', note: 'Alleviate pressure is a high-frequency academic collocation meaning reduce its severity.' },
  { sentence: 'The evidence does not _____ the claim that remote work always increases productivity.', options: ['sustain', 'support', 'hold', 'carry'], answer: 'support', note: 'Evidence supports a claim. Prefer the precise conventional collocation over a rare synonym.' },
  { sentence: 'The proposal may be effective in the short term; _____, its maintenance cost remains unclear.', options: ['similarly', 'for example', 'however', 'therefore'], answer: 'however', note: 'The second clause introduces a limitation, so a contrast marker is needed.' },
  { sentence: 'The study draws a useful _____ between access and actual participation.', options: ['distinction', 'difference', 'separation', 'gap'], answer: 'distinction', note: 'Draw a distinction between is the natural academic collocation.' },
]

export function scoreReading(answers: Record<string, string>) {
  const details = readingQuestions.map((question) => ({ question, selected: answers[question.id] ?? '', correct: answers[question.id] === question.answer }))
  return { correct: details.filter((item) => item.correct).length, total: details.length, details }
}

export function createPlan(days: number, weakest: Exclude<SkillKey, 'overview' | 'review'>, targetBand: number) {
  const patterns = [
    { title: 'Diagnostic + error map', minutes: 35, skill: weakest },
    { title: 'Timed micro-drill', minutes: 30, skill: weakest },
    { title: 'Feedback + rewrite', minutes: 35, skill: weakest },
    { title: 'Interleaved accuracy set', minutes: 30, skill: weakest === 'writing' ? 'reading' : 'writing' },
    { title: 'Speaking retrieval sprint', minutes: 25, skill: 'speaking' },
    { title: 'Full-pressure rehearsal', minutes: 60, skill: weakest },
    { title: 'Error-log retest', minutes: 30, skill: 'review' },
  ]
  return Array.from({ length: days }, (_, index) => ({ day: index + 1, ...patterns[index % patterns.length], target: `Band ${targetBand.toFixed(1)} behaviour` }))
}
