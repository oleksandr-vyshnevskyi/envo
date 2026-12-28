import { Faq } from '@/components/sections/Faq'
import { SignUp } from '@/components/sections/SignUp'
import { Steps } from '@/components/sections/Steps'
import { getCopy, type Locale } from '@/content'
import { trialMedia } from '@/content/media'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

export const trialMetadata = (locale: Locale) => {
  const { trial } = getCopy(locale)
  return pageMetadata(locale, {
    title: trial.title,
    description: trial.lead,
    path: getRoutes(locale).trial,
  })
}

export const TrialView = ({ locale }: { locale: Locale }) => {
  const { trial } = getCopy(locale)
  const steps = trial.steps.map((step, index) => ({ ...step, ...trialMedia[index] }))

  return (
    <>
      <SignUp locale={locale} isHero />
      <Steps title={trial.stepsTitle} steps={steps} tone="light" />
      <Faq page="lekcja" locale={locale} />
    </>
  )
}
