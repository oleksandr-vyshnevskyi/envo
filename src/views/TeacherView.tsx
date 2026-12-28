import { notFound } from 'next/navigation'

import { Certificates } from '@/components/sections/Certificates'
import { OtherTeachers } from '@/components/sections/OtherTeachers'
import { ReviewGrid } from '@/components/sections/ReviewGrid'
import { Score } from '@/components/sections/Score'
import { SignUp } from '@/components/sections/SignUp'
import { TeacherHero } from '@/components/sections/TeacherHero'
import { TeacherProfile } from '@/components/sections/TeacherProfile'
import { getCopy, type Locale } from '@/content'
import { getTeacher } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

import styles from './TeacherView.module.css'

type Props = { locale: Locale; slug: string }

export const teacherMetadata = async (locale: Locale, slug: string) => {
  const teacher = await getTeacher(slug, locale)
  if (!teacher) return {}
  return pageMetadata(locale, {
    title: teacher.name,
    description: `${teacher.focus}. ${teacher.summary}`,
    path: getRoutes(locale).teacher(slug),
  })
}

export const TeacherView = async ({ locale, slug }: Props) => {
  const teacher = await getTeacher(slug, locale)
  if (!teacher) notFound()

  const { reviews: copy, score } = getCopy(locale)

  return (
    <>
      <TeacherHero teacher={teacher} locale={locale} />
      <TeacherProfile
        locale={locale}
        nameWith={teacher.nameWith}
        lead={teacher.lead}
        paragraphs={teacher.paragraphs}
        facts={teacher.facts}
        offline={teacher.offline}
      />
      {teacher.certificates.length > 0 && <Certificates items={teacher.certificates} />}
      {score.teacher === slug && <Score locale={locale} />}
      {teacher.reviews.length > 0 && (
        <section
          aria-labelledby="recenzje"
          className={styles.reviews}
          data-after-score={score.teacher === slug}
        >
          <h2 id="recenzje" className="title">
            {copy.own}
          </h2>
          <ReviewGrid reviews={teacher.reviews} showTeacher={false} />
        </section>
      )}
      <OtherTeachers teachers={teacher.others} locale={locale} />
      <SignUp locale={locale} />
    </>
  )
}
