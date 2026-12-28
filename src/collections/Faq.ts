import { contentCollection, visibleField } from '@/lib/content'
import { t } from '@/lib/labels'

export const Faq = contentCollection({
  slug: 'faq',
  labels: { singular: t('Pytanie', 'Питання'), plural: t('Pytania', 'Питання') },
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'visible'],
    group: t('Treść', 'Контент'),
  },
  fields: [
    visibleField,
    {
      name: 'pages',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['kursy'],
      label: t('Na jakiej stronie', 'На якій сторінці'),
      options: [
        { value: 'kursy', label: t('Kursy i cennik', 'Курси та ціни') },
        { value: 'lekcja', label: t('Lekcja próbna', 'Пробний урок') },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'question',
      type: 'text',
      required: true,
      localized: true,
      label: t('Pytanie', 'Питання'),
    },
    {
      name: 'answer',
      type: 'textarea',
      localized: true,
      label: t('Odpowiedź', 'Відповідь'),
      validate: (value: unknown, { siblingData }: { siblingData: { visible?: boolean } }) =>
        Boolean(value) || !siblingData.visible || 'Dodaj odpowiedź albo ukryj pytanie',
    },
  ],
})
