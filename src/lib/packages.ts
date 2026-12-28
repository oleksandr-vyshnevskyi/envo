import type { Copy, Locale } from '@/content'

import type { PackageView } from './data'
import { formatPrice } from './prices'

type PackagesCopy = Copy['prices']['packages']

const forms: Partial<Record<Intl.LDMLPluralRule, number>> = { one: 0, few: 1 }

export const countLessons = (count: number, copy: PackagesCopy, locale: Locale) =>
  `${count}\u00a0${copy.lessons[forms[new Intl.PluralRules(locale).select(count)] ?? 2]}`

export const getPromo = (packages: PackageView[], copy: PackagesCopy, locale: Locale) => {
  const offer = packages.find(({ before, firstOnly }) => before && firstOnly)
  if (!offer?.before) return ''
  return copy.promo(
    countLessons(offer.lessons, copy, locale),
    formatPrice(offer.price, locale).main,
    formatPrice(offer.before, locale).main,
  )
}
