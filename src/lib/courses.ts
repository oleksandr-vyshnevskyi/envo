export const COURSES = [
  'General English',
  'Business English',
  'IELTS / TOEFL',
  'НМТ / ЄВІ',
  'Діти та підлітки',
  'Speaking club',
  'Спеціалізована англійська',
] as const

export type Course = (typeof COURSES)[number]
