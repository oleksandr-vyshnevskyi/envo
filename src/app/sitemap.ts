import type { MetadataRoute } from 'next'

import { defaultLocale, locales, type CourseKey } from '@/content'
import { getTeachers } from '@/lib/data'
import { courseSlugs, getAlternates, getRoutes } from '@/lib/routes'
import { siteUrl } from '@/lib/seo'

const absolute = (path: string) => new URL(path, siteUrl).href

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const teachers = await getTeachers(defaultLocale)

  return locales.flatMap((locale) => {
    const routes = getRoutes(locale)
    const paths = [
      routes.home,
      routes.courses,
      ...(Object.keys(courseSlugs[locale]) as CourseKey[]).map(routes.course),
      routes.teachers,
      ...teachers.map(({ slug }) => routes.teacher(slug)),
      routes.about,
      routes.reviews,
      routes.trial,
      routes.policy,
    ]
    return paths.map((path) => ({
      url: absolute(path),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(getAlternates(path, locale)).map(([key, href]) => [key, absolute(href)]),
        ),
      },
    }))
  })
}
