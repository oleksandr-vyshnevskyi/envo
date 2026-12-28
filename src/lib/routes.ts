import type { CourseKey } from '@/content'
import { defaultLocale, locales, type Locale } from '@/content/locales'

const slugs = {
  pl: {
    courses: 'kursy',
    teachers: 'nauczyciele',
    about: 'o-szkole',
    reviews: 'opinie',
    trial: 'lekcja-probna',
    policy: 'polityka-prywatnosci',
  },
  uk: {
    courses: 'courses',
    teachers: 'teachers',
    about: 'about',
    reviews: 'reviews',
    trial: 'trial-lesson',
    policy: 'privacy-policy',
  },
  en: {
    courses: 'courses',
    teachers: 'teachers',
    about: 'about',
    reviews: 'reviews',
    trial: 'trial-lesson',
    policy: 'privacy-policy',
  },
}

export const courseSlugs: Record<Locale, Record<CourseKey, string>> = {
  pl: { rozmowa: 'rozmowa', biznes: 'biznes', egzaminy: 'egzaminy', dzieci: 'dzieci' },
  uk: { rozmowa: 'conversation', biznes: 'business', egzaminy: 'exams', dzieci: 'kids' },
  en: { rozmowa: 'conversation', biznes: 'business', egzaminy: 'exams', dzieci: 'kids' },
}

type PageKey = keyof (typeof slugs)['pl']

const prefixOf = (locale: Locale) => (locale === defaultLocale ? '' : `/${locale}`)

export const getRoutes = (locale: Locale) => {
  const prefix = prefixOf(locale)
  const page = (key: PageKey) => `${prefix}/${slugs[locale][key]}`

  return {
    home: prefix || '/',
    courses: page('courses'),
    course: (key: CourseKey) => `${page('courses')}/${courseSlugs[locale][key]}`,
    teachers: page('teachers'),
    teacher: (slug: string) => `${page('teachers')}/${slug}`,
    about: page('about'),
    reviews: page('reviews'),
    trial: page('trial'),
    policy: page('policy'),
    form: '#signup',
  }
}

const findKey = <Key extends string>(map: Record<Key, string>, value: string) =>
  (Object.keys(map) as Key[]).find((key) => map[key] === value)

export const getCourseKey = (locale: Locale, slug: string) => findKey(courseSlugs[locale], slug)

export const translatePath = (path: string, from: Locale, to: Locale) => {
  const routes = getRoutes(to)
  const [section, item] = path.slice(prefixOf(from).length).split('/').filter(Boolean)
  const key = section ? findKey(slugs[from], section) : undefined

  if (!key) return routes.home
  if (!item) return routes[key]
  if (key === 'teachers') return routes.teacher(item)

  const course = key === 'courses' ? getCourseKey(from, item) : undefined
  return course ? routes.course(course) : routes[key]
}

export const getAlternates = (path: string, from: Locale) => ({
  ...Object.fromEntries(locales.map((locale) => [locale, translatePath(path, from, locale)])),
  'x-default': translatePath(path, from, defaultLocale),
})
