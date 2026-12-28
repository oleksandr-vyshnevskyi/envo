import { contentCollection, visibleField } from '@/lib/content'
import { t } from '@/lib/labels'
import { moneyFields } from '@/lib/money'

export const Prices = contentCollection({
  slug: 'prices',
  labels: { singular: t('Cena', 'Ціна'), plural: t('Cennik', 'Ціни') },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'rates', 'popular', 'visible'],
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
      name: 'popular',
      type: 'checkbox',
      defaultValue: false,
      label: t('Najczęściej wybierane', 'Найчастіше обирають'),
      admin: { position: 'sidebar' },
    },
    {
      name: 'kind',
      type: 'select',
      unique: true,
      label: t('Format', 'Формат'),
      options: [
        { value: 'individual', label: t('Indywidualnie', 'Індивідуально') },
        { value: 'pair', label: t('W parze', 'У парі') },
        { value: 'group', label: t('W grupie', 'У групі') },
        { value: 'club', label: t('Speaking club', 'Speaking club') },
        { value: 'special', label: t('Specjalistyczny', 'Спеціалізований') },
        { value: 'exams', label: t('Egzaminy międzynarodowe', 'Міжнародні іспити') },
        { value: 'nmt', label: t('NMT i EVI', 'НМТ і ЄВІ') },
      ],
      admin: {
        position: 'sidebar',
        description: t(
          'Według tego pola cena trafia na strony kursów.',
          'За цим полем ціна потрапляє на сторінки курсів.',
        ),
      },
    },
    { name: 'name', type: 'text', required: true, localized: true, label: t('Nazwa', 'Назва') },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      localized: true,
      maxLength: 160,
      label: t('Opis', 'Опис'),
    },
    {
      name: 'rates',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 2,
      label: t('Ceny', 'Ціни'),
      labels: { singular: t('Cena', 'Ціна'), plural: t('Ceny', 'Ціни') },
      fields: [
        {
          name: 'minutes',
          type: 'number',
          required: true,
          min: 1,
          label: t('Czas, minuty', 'Час, хвилини'),
        },
        moneyFields(true),
      ],
    },
    { name: 'photo', type: 'upload', relationTo: 'media', label: t('Zdjęcie', 'Фото') },
  ],
})
