import { CastHero } from '@/components/sections/CastHero'
import { SignUp } from '@/components/sections/SignUp'
import { TeacherList } from '@/components/sections/TeacherList'
import { getCopy, type Locale } from '@/content'
import { getTeachers } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

export const teachersMetadata = (locale: Locale) => {
  const { teachers } = getCopy(locale)
  return pageMetadata(locale, {
    title: teachers.metaTitle,
    description: teachers.lead,
    path: getRoutes(locale).teachers,
  })
}

export const TeachersView = async ({ locale }: { locale: Locale }) => {
  const teachers = await getTeachers(locale)

  return (
    <>
      <CastHero teachers={teachers} locale={locale} />
      <TeacherList teachers={teachers} />
      <SignUp locale={locale} />
    </>
  )
}
