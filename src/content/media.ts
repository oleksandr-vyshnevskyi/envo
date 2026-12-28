import type { CourseKey } from '.'
import type { Course } from '@/lib/courses'

type Media = { image: string; position: string }

type CourseMedia = Media & { steps: Media[]; formCourse?: Course }

export const courseMedia: Record<CourseKey, CourseMedia> = {
  rozmowa: {
    image: '/images/kurs-rozmowa.jpg',
    position: '40% 50%',
    steps: [
      { image: '/images/krok-rozmowa-1.jpg', position: '22% 50%' },
      { image: '/images/krok-rozmowa-2.jpg', position: '30% 50%' },
      { image: '/images/krok-rozmowa-3.jpg', position: '46% 50%' },
      { image: '/images/krok-rozmowa-4.jpg', position: '70% 50%' },
    ],
    formCourse: 'General English',
  },
  biznes: {
    image: '/images/kurs-biznes.jpg',
    position: '30% 50%',
    steps: [
      { image: '/images/krok-biznes-1.jpg', position: '55% 50%' },
      { image: '/images/krok-biznes-2.jpg', position: '62% 50%' },
      { image: '/images/krok-biznes-3.jpg', position: '34% 50%' },
      { image: '/images/krok-biznes-4.jpg', position: '6% 50%' },
    ],
    formCourse: 'Business English',
  },
  egzaminy: {
    image: '/images/kurs-egzaminy.jpg',
    position: '50% 40%',
    steps: [
      { image: '/images/krok-egzaminy-1.jpg', position: '45% 50%' },
      { image: '/images/krok-egzaminy-2.jpg', position: '45% 50%' },
      { image: '/images/krok-egzaminy-3.jpg', position: '28% 50%' },
      { image: '/images/krok-egzaminy-4.jpg', position: '88% 50%' },
    ],
  },
  dzieci: {
    image: '/images/kurs-dzieci.jpg',
    position: '70% 40%',
    steps: [
      { image: '/images/krok-dzieci-1.jpg', position: '50% 50%' },
      { image: '/images/krok-dzieci-2.jpg', position: '53% 50%' },
      { image: '/images/krok-dzieci-3.jpg', position: '68% 50%' },
      { image: '/images/krok-dzieci-4.jpg', position: '26% 50%' },
    ],
    formCourse: 'Діти та підлітки',
  },
}

export const trialMedia: Media[] = [
  { image: '/images/krok-lekcja-1.jpg', position: '62% 50%' },
  { image: '/images/krok-lekcja-2.jpg', position: '74% 50%' },
  { image: '/images/krok-lekcja-3.jpg', position: '78% 50%' },
]

export const levelMedia: (Media & { english: string })[] = [
  {
    image: '/images/poziom-a1.jpg',
    position: '50% 50%',
    english: 'Can I have a coffee, please?',
  },
  {
    image: '/images/poziom-a2.jpg',
    position: '38% 50%',
    english: 'Excuse me, does this bus go to Camden?',
  },
  {
    image: '/images/poziom-b1.jpg',
    position: '45% 50%',
    english: 'We got lost, but it was the best day of the trip.',
  },
  {
    image: '/images/poziom-b2.jpg',
    position: '40% 50%',
    english: 'If I’d known you were coming, I would’ve saved you a seat.',
  },
  {
    image: '/images/poziom-c1.jpg',
    position: '25% 50%',
    english: 'Let me put it another way, because this is where it gets interesting.',
  },
]
