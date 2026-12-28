import { PhotoHero } from '@/components/sections/PhotoHero'
import { ReviewBrowser } from '@/components/sections/ReviewBrowser'
import { Score } from '@/components/sections/Score'
import { SignUp } from '@/components/sections/SignUp'
import { getCopy, type Locale } from '@/content'
import { getReviews } from '@/lib/data'
import { getRoutes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'

export const reviewsMetadata = (locale: Locale) => {
  const { reviews, nav } = getCopy(locale)
  return pageMetadata(locale, {
    title: nav.reviews,
    description: reviews.pageLead,
    path: getRoutes(locale).reviews,
  })
}

export const ReviewsView = async ({ locale }: { locale: Locale }) => {
  const { reviews: copy } = getCopy(locale)
  const reviews = await getReviews(locale)

  return (
    <>
      <PhotoHero
        locale={locale}
        title={copy.title}
        lead={copy.pageLead}
        image="/images/opinie.jpg"
        position="50% 60%"
        hasButton={false}
      />
      <ReviewBrowser reviews={reviews}>
        <Score locale={locale} />
      </ReviewBrowser>
      <SignUp locale={locale} />
    </>
  )
}
