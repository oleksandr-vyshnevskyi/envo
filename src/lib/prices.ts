import type { Copy, CourseKey, Locale } from '@/content'

import type { Money, PriceView, Rate } from './data'

type Kind = NonNullable<PriceView['kind']>

type Offer = Rate & { label: string }

const offers: Record<CourseKey, { kind: Kind; rate: number }[]> = {
  rozmowa: [
    { kind: 'individual', rate: 0 },
    { kind: 'group', rate: 0 },
  ],
  biznes: [
    { kind: 'special', rate: 0 },
    { kind: 'special', rate: 1 },
  ],
  egzaminy: [
    { kind: 'nmt', rate: 0 },
    { kind: 'exams', rate: 0 },
  ],
  dzieci: [
    { kind: 'individual', rate: 0 },
    { kind: 'pair', rate: 0 },
  ],
}

const currencies = {
  uah: (value: number, locale: Locale) =>
    `${value.toLocaleString('uk-UA')} ${locale === 'uk' ? 'грн' : 'UAH'}`,
  pln: (value: number) => `${value.toLocaleString('pl-PL')} zł`,
  usd: (value: number) => `$${value.toLocaleString('en-GB')}`,
  eur: (value: number) => `€${value.toLocaleString('en-GB')}`,
}

type Currency = keyof typeof currencies

const order: Record<Locale, Currency[]> = {
  uk: ['uah', 'pln', 'usd', 'eur'],
  pl: ['pln', 'uah', 'usd', 'eur'],
  en: ['eur', 'usd', 'pln', 'uah'],
}

export const formatPrice = (money: Money, locale: Locale) => {
  const values: Record<Currency, number | null | undefined> = {
    uah: money.amountUah,
    pln: money.amount,
    usd: money.amountUsd,
    eur: money.amountEur,
  }
  const [main = '', ...others] = order[locale].flatMap((currency) => {
    const value = values[currency]
    return value ? [currencies[currency](value, locale).replace(' ', '\u00a0')] : []
  })
  return { main, second: others.join(' / ') }
}

export const getCourseOffers = (
  course: CourseKey,
  prices: PriceView[],
  labels: Copy['prices']['kinds'],
): Offer[] =>
  offers[course].flatMap(({ kind, rate }) => {
    const value = prices.find((price) => price.kind === kind)?.rates[rate]
    return value ? [{ ...value, label: labels[kind] }] : []
  })
