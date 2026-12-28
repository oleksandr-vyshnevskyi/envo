import type { Copy } from '../pl'

import { levels as ukrainian } from '../uk/levels'

const texts = [
  {
    skills: [
      'Introduce yourself and talk about your family',
      'Order food and ask for directions',
      'Write a short message',
    ],
    work: 'Basic tenses, questions, everyday words and pronunciation from the first lesson.',
    choice: 'One-to-one lessons or lessons in a pair.',
  },
  {
    skills: [
      'Talk about your day and weekend plans',
      'Sort things out in a shop, at a hotel or at the doctor’s',
      'Understand simple conversations',
    ],
    work: 'Past and future tenses, describing people and places, travel vocabulary.',
    choice: 'Lessons in a pair or in a group.',
  },
  {
    skills: [
      'Tell a story and explain your opinion',
      'Travel without an interpreter',
      'Follow the main plot of a series',
    ],
    work: 'Combining tenses, phrasal verbs and speaking for longer without stopping to find words.',
    choice: 'A group and the speaking club, to speak as much as possible.',
  },
  {
    skills: [
      'Speak freely at work and in meetings',
      'Defend your opinion in a discussion',
      'Watch a film with English subtitles',
    ],
    work: 'Conditionals, the passive and precise vocabulary.',
    choice: 'The speaking club, or preparation for FCE and IELTS.',
  },
  {
    skills: [
      'Lead presentations and negotiations',
      'Understand jokes, irony and nuance',
      'Watch a film without subtitles',
    ],
    work: 'Style, idioms, fluency and choosing words on purpose.',
    choice: 'One-to-one lessons, or preparation for CAE and IELTS.',
  },
]

export const levels: Copy['levels']['items'] = ukrainian.map((level, index) => ({
  ...level,
  ...texts[index],
}))
