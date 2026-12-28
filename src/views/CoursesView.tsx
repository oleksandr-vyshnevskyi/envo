import { Faq } from '@/components/sections/Faq'
import { Formats } from '@/components/sections/Formats'
import { Goals } from '@/components/sections/Goals'
import { Packages } from '@/components/sections/Packages'
import { PhotoHero } from '@/components/sections/PhotoHero'
import { PriceTable } from '@/components/sections/PriceTable'
import { SignUp } from '@/components/sections/SignUp'
import { JsonLd } from '@/components/ui/JsonLd'
import { getCopy, type CourseKey, type Locale } from '@/content'
import { getFaq, getPrices, getTeachers } from '@/lib/data'
import { formatPrice, getCourseOffers } from '@/lib/prices'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

export const coursesMetadata = (locale: Locale) => {
  const { courses } = getCopy(locale)
  return pageMetadata(locale, {
    title: courses.title,
    description: courses.lead,
    path: getRoutes(locale).courses,
  })
}

export const CoursesView = async ({ locale }: { locale: Locale }) => {
  const { courses, goals, prices: priceCopy } = getCopy(locale)
  const routes = getRoutes(locale)
  const [teachers, prices, faq] = await Promise.all([
    getTeachers(locale),
    getPrices(locale),
    getFaq('kursy', locale),
  ])

  const items = goals.items.map((goal) => {
    const course = goal.course as CourseKey
    const offer = getCourseOffers(course, prices, priceCopy.kinds)[0]
    const people = teachers.filter(({ slug, needs }) =>
      'teachers' in goal && goal.teachers ? goal.teachers.includes(slug) : needs.includes(course),
    )
    return {
      name: goal.name,
      text: goal.text,
      teachers: people.map(({ name }) => name).join(', '),
      price: offer
        ? `${priceCopy.from} ${formatPrice(offer, locale).main} ${priceCopy.per} ${offer.minutes} ${priceCopy.minutes}`
        : '',
      href: routes.course(course),
    }
  })

  return (
    <>
      {faq.length > 0 && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          }}
        />
      )}
      <PhotoHero
        locale={locale}
        title={courses.title}
        lead={courses.lead}
        image="/images/kursy.jpg"
        position="50% 55%"
      />
      <PriceTable locale={locale} />
      <Packages locale={locale} />
      <Formats locale={locale} />
      <Goals
        title={goals.title}
        goals={items}
        labels={{ teachers: goals.teachers, price: goals.price, link: goals.link }}
      />
      <Faq page="kursy" locale={locale} />
      <SignUp locale={locale} />
    </>
  )
}
