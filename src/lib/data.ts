import 'server-only'

import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { defaultLocale, type CourseKey, type Locale } from '@/content'
import type { Media, Price, Review, Teacher } from '@/payload-types'

export type Picture = {
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  position: string
}

export type ReviewView = {
  id: number
  text: string
  author: string
  course: string
  language: string
  teacher: { slug: string; name: string } | null
}

export type TeacherView = {
  slug: string
  name: string
  nameWith: string
  nameWhom: string
  photo: Picture | null
  cutout: Picture | null
  pagePhoto: Picture | null
  quote: string
  focus: string
  summary: string
  needs: string[]
  review: ReviewView | null
}

export type Money = {
  amount?: number | null
  amountUah?: number | null
  amountUsd?: number | null
  amountEur?: number | null
}

export type Rate = Money & { minutes: number }

export type PackageView = {
  lessons: number
  freeLessons: number
  firstOnly: boolean
  price: Money
  before: Money | null
}

const toMoney = ({ amount, amountUah, amountUsd, amountEur }: Money): Money => ({
  amount,
  amountUah,
  amountUsd,
  amountEur,
})

const relative = (url: string) => url.replace(process.env.NEXT_PUBLIC_SITE_URL || '\0', '')

const toPicture = (media: number | Media | null | undefined): Picture | null => {
  if (!media || typeof media === 'number' || !media.url || !media.width || !media.height)
    return null

  const sizes = [media.sizes?.small, media.sizes?.medium, media.sizes?.large, media]
  const sources = new Map<number, string>()
  for (const size of sizes) {
    if (size?.url && size.width) sources.set(size.width, relative(size.url))
  }

  return {
    src: relative(media.sizes?.medium?.url || media.url),
    srcSet: [...sources].map(([width, url]) => `${url} ${width}w`).join(', '),
    width: media.width,
    height: media.height,
    alt: media.alt || '',
    position: `${media.focalX ?? 50}% ${media.focalY ?? 50}%`,
  }
}

const toReview = (review: Review): ReviewView => ({
  id: review.id,
  text: review.text,
  author: review.author,
  course: review.course || '',
  language: review.language,
  teacher:
    review.teacher && typeof review.teacher === 'object' && review.teacher.visible
      ? { slug: review.teacher.slug, name: review.teacher.name }
      : null,
})

const load = async (locale: Locale) => {
  const payload = await getPayload({ config })
  return {
    payload,
    query: { locale, limit: 200, pagination: false, overrideAccess: false } as const,
  }
}

export const getSettings = cache(async () => {
  const { payload } = await load(defaultLocale)
  return payload.findGlobal({ slug: 'settings' })
})

export const getPackages = async (): Promise<PackageView[]> =>
  ((await getSettings()).packages ?? []).map(
    ({ lessons, freeLessons, firstOnly, before, ...price }) => ({
      lessons,
      freeLessons: freeLessons ?? 0,
      firstOnly: Boolean(firstOnly),
      price: toMoney(price),
      before: before && Object.values(toMoney(before)).some(Boolean) ? toMoney(before) : null,
    }),
  )

const getReviewDocs = cache(async (locale: Locale) => {
  const { payload, query } = await load(locale)
  const { docs } = await payload.find({ collection: 'reviews', depth: 1, ...query })
  return docs.filter(({ teacher }) => !teacher || (typeof teacher === 'object' && teacher.visible))
})

export const getReviews = cache(async (locale: Locale) =>
  (await getReviewDocs(locale)).map(toReview),
)

export const getHomeReviews = async (locale: Locale) =>
  (await getReviewDocs(locale)).filter((review) => review.onHome).map(toReview)

export const getCourseReviews = async (course: CourseKey, locale: Locale) =>
  (await getReviewDocs(locale)).filter((review) => review.courses?.includes(course)).map(toReview)

const getTeacherDocs = cache(async (locale: Locale) => {
  const { payload, query } = await load(locale)
  const { docs } = await payload.find({ collection: 'teachers', depth: 1, ...query })
  return docs
})

const toTeacher = (teacher: Teacher, reviews: Review[]): TeacherView => {
  const own = reviews.filter(
    ({ teacher: author }) => (typeof author === 'object' ? author?.id : author) === teacher.id,
  )
  const review = own.find((item) => item.onHome) ?? own[0]

  return {
    slug: teacher.slug,
    name: teacher.name,
    nameWith: teacher.nameWith,
    nameWhom: teacher.nameWhom,
    photo: toPicture(teacher.photo),
    cutout: toPicture(teacher.cutout),
    pagePhoto: toPicture(teacher.pagePhoto),
    quote: teacher.quote || '',
    focus: teacher.focus,
    summary: teacher.summary,
    needs: teacher.needs ?? [],
    review: review ? toReview(review) : null,
  }
}

export const getTeachers = cache(async (locale: Locale) => {
  const [teachers, reviews] = await Promise.all([getTeacherDocs(locale), getReviewDocs(locale)])
  return teachers.map((teacher) => toTeacher(teacher, reviews))
})

export const getTeacher = cache(async (slug: string, locale: Locale) => {
  const [docs, views, reviews] = await Promise.all([
    getTeacherDocs(locale),
    getTeachers(locale),
    getReviews(locale),
  ])
  const index = docs.findIndex((teacher) => teacher.slug === slug)
  if (index < 0) return null

  const { lead, bio, facts, certificates, offline } = docs[index]
  return {
    ...views[index],
    lead: lead || '',
    paragraphs: (bio || '')
      .split(/\n\s*\n/)
      .map((text) => text.trim())
      .filter(Boolean),
    facts: facts ?? [],
    certificates: (certificates ?? []).flatMap(({ image, title }) => {
      const picture = toPicture(image)
      return picture ? [{ title, picture }] : []
    }),
    offline:
      offline?.title && offline.minutes
        ? { title: offline.title, minutes: offline.minutes, ...toMoney(offline) }
        : null,
    reviews: reviews.filter((review) => review.teacher?.slug === slug),
    others: views.filter((teacher) => teacher.slug !== slug),
  }
})

export type PriceView = {
  id: number
  kind: Price['kind']
  name: string
  description: string
  popular: boolean
  onHome: boolean
  rates: Rate[]
  photo: Picture | null
}

export const getPrices = cache(async (locale: Locale): Promise<PriceView[]> => {
  const { payload, query } = await load(locale)
  const { docs } = await payload.find({ collection: 'prices', depth: 1, ...query })
  return docs.map((price) => ({
    id: price.id,
    kind: price.kind,
    name: price.name,
    description: price.description,
    popular: Boolean(price.popular),
    onHome: Boolean(price.onHome),
    rates: price.rates.map((rate) => ({ minutes: rate.minutes, ...toMoney(rate) })),
    photo: toPicture(price.photo),
  }))
})

export const getFaq = cache(async (page: 'kursy' | 'lekcja', locale: Locale) => {
  const { payload, query } = await load(locale)
  const { docs } = await payload.find({
    collection: 'faq',
    where: { pages: { contains: page } },
    ...query,
  })
  return docs.flatMap(({ id, question, answer }) => (answer ? [{ id, question, answer }] : []))
})
