import { readFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

import config from '@payload-config'
import { getPayload } from 'payload'

import content from './content.json'
import en from './content.en.json'
import uk from './content.uk.json'
import type { Faq, Price, Review, Teacher } from '@/payload-types'

const translations = { uk, en }
const languages = ['uk', 'en'] as const

const dirname = path.dirname(fileURLToPath(import.meta.url))
const getContext = () => ({ skipRevalidate: true })
const mime: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

const payload = await getPayload({ config })
const { totalDocs } = await payload.count({ collection: 'teachers' })

if (totalDocs > 0) {
  payload.logger.info('Content already exists, nothing was changed')
  process.exit(0)
}

const upload = async (file: string, alt: string, focal?: number[]) => {
  const data = await readFile(path.join(dirname, 'photos', file))
  const doc = await payload.create({
    collection: 'media',
    locale: 'pl',
    data: { alt, focalX: focal?.[0] ?? 50, focalY: focal?.[1] ?? 50 },
    file: {
      data,
      name: file,
      size: data.length,
      mimetype: mime[path.extname(file).slice(1)],
    },
    context: getContext(),
  })
  return doc.id
}

const teacherIds: Record<string, number> = {}

const teachers = content.teachers as (Omit<
  Teacher,
  'photo' | 'cutout' | 'pagePhoto' | 'certificates'
> & {
  photo: string
  cutout: string
  pagePhoto?: string
  focal: number[]
  certificates: string[][]
})[]

for (const { photo, cutout, pagePhoto, focal, certificates, ...teacher } of teachers) {
  const documents: { image: number; title: string }[] = []
  for (const [file, title] of certificates) {
    documents.push({ title, image: await upload(file, title) })
  }

  const doc = await payload.create({
    collection: 'teachers',
    locale: 'pl',
    data: {
      ...teacher,
      photo: await upload(photo, teacher.name, focal),
      cutout: await upload(cutout, teacher.name),
      pagePhoto: pagePhoto ? await upload(pagePhoto, teacher.name) : null,
      certificates: documents,
      visible: teacher.visible ?? true,
    },
    context: getContext(),
  })
  teacherIds[teacher.slug] = doc.id

  for (const locale of languages) {
    await payload.update({
      collection: 'teachers',
      id: doc.id,
      locale,
      data: translations[locale].teachers[teacher.slug as keyof typeof uk.teachers],
      context: getContext(),
    })
  }
}

for (const [index, { teacher, language, courses, ...review }] of content.reviews.entries()) {
  const { id } = await payload.create({
    collection: 'reviews',
    locale: 'pl',
    data: {
      ...review,
      language: language as Review['language'],
      courses: courses as Review['courses'],
      teacher: teacher ? teacherIds[teacher] : null,
      visible: true,
    },
    context: getContext(),
  })

  for (const locale of languages) {
    const { language: own, ...texts } = translations[locale].reviews[index]
    await payload.update({
      collection: 'reviews',
      id,
      locale,
      data: { ...texts, language: own as Review['language'] },
      context: getContext(),
    })
  }
}

const prices = content.prices as (Omit<Price, 'photo'> & {
  photo?: string
  focal?: number[]
})[]

for (const [index, { photo, focal, ...data }] of prices.entries()) {
  const { id } = await payload.create({
    collection: 'prices',
    locale: 'pl',
    data: { ...data, photo: photo ? await upload(photo, '', focal) : null, visible: true },
    context: getContext(),
  })

  for (const locale of languages) {
    await payload.update({
      collection: 'prices',
      id,
      locale,
      data: translations[locale].prices[index],
      context: getContext(),
    })
  }
}

for (const [index, { pages, ...data }] of content.faq.entries()) {
  const { id } = await payload.create({
    collection: 'faq',
    locale: 'pl',
    data: { ...data, pages: pages as Faq['pages'] },
    context: getContext(),
  })

  for (const locale of languages) {
    await payload.update({
      collection: 'faq',
      id,
      locale,
      data: translations[locale].faq[index],
      context: getContext(),
    })
  }
}

await payload.updateGlobal({ slug: 'settings', data: content.settings, context: getContext() })

payload.logger.info('Content is ready')
process.exit(0)
