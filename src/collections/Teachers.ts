import { contentCollection, courseOptions, visibleField } from '@/lib/content'
import { t } from '@/lib/labels'
import { moneyFields } from '@/lib/money'

export const Teachers = contentCollection({
  slug: 'teachers',
  labels: { singular: t('Nauczyciel', 'Викладач'), plural: t('Nauczyciele', 'Викладачі') },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'focus', 'visible'],
    group: t('Treść', 'Контент'),
  },
  fields: [
    visibleField,
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: t('Adres strony', 'Адреса сторінки'),
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-z0-9-]+$/.test(value)) || 'a-z, 0-9, -',
      admin: { position: 'sidebar', description: t('Na przykład: asya', 'Наприклад: asya') },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, localized: true, label: t('Imię', "Ім'я") },
        {
          name: 'nameWith',
          type: 'text',
          required: true,
          localized: true,
          label: t('Lekcja z kim?', 'Урок з ким?'),
          admin: { placeholder: 'Asyą' },
        },
        {
          name: 'nameWhom',
          type: 'text',
          required: true,
          localized: true,
          label: t('Poznaj kogo?', 'Познайомся з ким?'),
          admin: { placeholder: 'Asyę' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'photo', type: 'upload', relationTo: 'media', label: t('Zdjęcie', 'Фото') },
        {
          name: 'cutout',
          type: 'upload',
          relationTo: 'media',
          label: t('Zdjęcie bez tła do kolumny', 'Фото без фону для колонки'),
          admin: {
            description: t(
              'PNG albo WebP: głowa u góry, ramiona na całą szerokość. Bez niego pokażemy zwykłe zdjęcie.',
              'PNG або WebP: голова зверху, плечі на всю ширину. Без нього покажемо звичайне фото.',
            ),
          },
        },
        {
          name: 'pagePhoto',
          type: 'upload',
          relationTo: 'media',
          label: t('Zdjęcie na stronę nauczyciela', 'Фото для сторінки викладача'),
          admin: {
            description: t(
              'Bez tła, najlepiej po pas, ramiona w całości w kadrze. Bez niego pokażemy zdjęcie z kolumny.',
              'Без фону, найкраще по пояс, плечі повністю в кадрі. Без нього покажемо фото з колонки.',
            ),
          },
        },
      ],
    },
    {
      name: 'quote',
      type: 'text',
      label: t('Zdanie po angielsku', 'Фраза англійською'),
      admin: { description: t('Do 45 znaków', 'До 45 символів') },
      maxLength: 60,
    },
    {
      name: 'focus',
      type: 'text',
      localized: true,
      required: true,
      label: t('Specjalizacja w jednym zdaniu', 'Спеціалізація одним реченням'),
    },
    {
      name: 'summary',
      type: 'textarea',
      localized: true,
      required: true,
      maxLength: 260,
      label: t('Krótki opis', 'Короткий опис'),
    },
    {
      name: 'lead',
      type: 'textarea',
      localized: true,
      label: t('Główna myśl na stronie nauczyciela', 'Головна думка на сторінці викладача'),
    },
    {
      name: 'bio',
      type: 'textarea',
      localized: true,
      label: t('O sobie', 'Про себе'),
      admin: {
        rows: 10,
        description: t('Pusty wiersz zaczyna nowy akapit.', 'Порожній рядок починає новий абзац.'),
      },
    },
    {
      name: 'facts',
      type: 'array',
      localized: true,
      maxRows: 6,
      label: t('Fakty', 'Факти'),
      labels: { singular: t('Fakt', 'Факт'), plural: t('Fakty', 'Факти') },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, label: t('Nazwa', 'Назва') },
            { name: 'value', type: 'text', required: true, label: t('Wartość', 'Значення') },
          ],
        },
      ],
    },
    {
      name: 'certificates',
      type: 'array',
      label: t('Certyfikaty', 'Сертифікати'),
      labels: {
        singular: t('Certyfikat', 'Сертифікат'),
        plural: t('Certyfikaty', 'Сертифікати'),
      },
      admin: {
        initCollapsed: true,
        description: t(
          'Przed dodaniem zakryj numer paszportu, datę urodzenia i numer dokumentu.',
          'Перед додаванням закрий номер паспорта, дату народження та номер документа.',
        ),
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: t('Zdjęcie', 'Фото'),
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: t('Nazwa po angielsku', 'Назва англійською'),
          admin: { placeholder: 'IELTS Academic, C1, 2024' },
        },
      ],
    },
    {
      name: 'offline',
      type: 'group',
      label: t('Lekcja na żywo', 'Офлайн-урок'),
      admin: {
        description: t(
          'Cena pojawi się tylko na stronie tego nauczyciela. Pusta nazwa ukrywa ją.',
          'Ціна з’явиться лише на сторінці цього викладача. Порожня назва її приховує.',
        ),
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              localized: true,
              label: t('Nazwa', 'Назва'),
              admin: { placeholder: 'Офлайн-урок у Варшаві' },
            },
            {
              name: 'minutes',
              type: 'number',
              min: 1,
              label: t('Czas, minuty', 'Час, хвилини'),
            },
          ],
        },
        moneyFields(),
      ],
    },
    {
      name: 'needs',
      type: 'select',
      hasMany: true,
      label: t('Kursy', 'Курси'),
      options: courseOptions,
    },
    {
      name: 'exams',
      type: 'text',
      label: t('Egzaminy, do których przygotowuje', 'Іспити, до яких готує'),
      admin: { placeholder: 'IELTS, NMT' },
    },
  ],
})
