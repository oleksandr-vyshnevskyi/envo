import { CoursePrice } from '@/components/sections/CoursePrice'
import { PhotoHero } from '@/components/sections/PhotoHero'
import { ReviewGrid } from '@/components/sections/ReviewGrid'
import { Score } from '@/components/sections/Score'
import { SignUp } from '@/components/sections/SignUp'
import { Steps } from '@/components/sections/Steps'
import { TeacherPicker } from '@/components/sections/TeacherPicker'
import { Topics } from '@/components/sections/Topics'
import { getCopy, type CourseKey, type Locale } from '@/content'
import { courseMedia } from '@/content/media'
import { getCourseReviews, getTeachers } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

import styles from './CourseView.module.css'

type Props = { locale: Locale; course: CourseKey }

export const courseMetadata = (locale: Locale, course: CourseKey) => {
  const { title, lead } = getCopy(locale).courses.items[course]
  return pageMetadata(locale, {
    title,
    description: lead,
    path: getRoutes(locale).course(course),
  })
}

export const CourseView = async ({ locale, course }: Props) => {
  const { courses, reviews: reviewCopy } = getCopy(locale)
  const copy = courses.items[course]
  const media = courseMedia[course]
  const steps = copy.steps.map((step, index) => ({ ...step, ...media.steps[index] }))
  const [teachers, reviews] = await Promise.all([
    getTeachers(locale),
    getCourseReviews(course, locale),
  ])
  const suitable = teachers.filter(({ needs }) => needs.includes(course))
  const others = teachers.filter(({ needs }) => !needs.includes(course))

  return (
    <>
      <PhotoHero
        locale={locale}
        title={copy.title}
        lead={copy.lead}
        image={media.image}
        position={media.position}
      />
      {course === 'egzaminy' && <Score locale={locale} />}
      <Topics title={copy.topicsTitle} topics={copy.topics} />
      <Steps title={courses.stepsTitle} steps={steps} tone="petrol" />
      <CoursePrice course={course} locale={locale} />
      {reviews.length > 0 && (
        <section aria-labelledby="recenzje" className={styles.reviews}>
          <h2 id="recenzje" className="title">
            {reviewCopy.title}
          </h2>
          <ReviewGrid reviews={reviews} />
        </section>
      )}
      <TeacherPicker teachers={[...suitable, ...others]} />
      <SignUp locale={locale} course={media.formCourse} />
    </>
  )
}
