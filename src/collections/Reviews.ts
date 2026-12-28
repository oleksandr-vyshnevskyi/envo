import { contentCollection, courseOptions, visibleField } from '@/lib/content'
import { t } from '@/lib/labels'

export const Reviews = contentCollection({
  slug: 'reviews',
  labels: { singular: t('Opinia', 'Відгук'), plural: t('Opinie', 'Відгуки') },
  admin: {
    useAsTitle: 'text',
    defaultColumns: ['text', 'author', 'teacher', 'onHome', 'visible'],
    group: t('Treść', 'Контент'),
  },
  fields: [
    visibleField,
    {
      name: 'onHome',
      type: 'checkbox',
      defaultValue: false,
      label: t('Pokaż na stronie głównej', 'Показати на головній'),
      admin: { position: 'sidebar' },
    },
    {
      name: 'language',
      type: 'select',
      localized: true,
      defaultValue: ({ locale }) => locale || 'uk',
      required: true,
      label: t('Język opinii', 'Мова відгуку'),
      options: [
        { value: 'pl', label: 'Polski' },
        { value: 'uk', label: 'Українська' },
        { value: 'en', label: 'English' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'text',
      type: 'textarea',
      required: true,
      localized: true,
      label: t('Treść', 'Текст'),
    },
    {
      type: 'row',
      fields: [
        {
          name: 'author',
          type: 'text',
          required: true,
          localized: true,
          label: t('Kto napisał', 'Хто написав'),
        },
        { name: 'course', type: 'text', localized: true, label: t('Kurs', 'Курс') },
      ],
    },
    {
      name: 'teacher',
      type: 'relationship',
      relationTo: 'teachers',
      label: t('Nauczyciel', 'Викладач'),
    },
    {
      name: 'courses',
      type: 'select',
      hasMany: true,
      label: t('Pokaż na stronie kursu', 'Показати на сторінці курсу'),
      options: courseOptions,
    },
  ],
})
