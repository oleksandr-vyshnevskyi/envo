import type { CollectionConfig } from 'payload'

import { signedIn } from '@/lib/access'
import { t } from '@/lib/labels'
import { refreshAfterChange } from '@/lib/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: t('Zdjęcie', 'Фото'), plural: t('Zdjęcia', 'Фото') },
  admin: { group: t('Treść', 'Контент') },
  access: { read: () => true, create: signedIn, update: signedIn, delete: signedIn },
  hooks: { afterChange: [refreshAfterChange] },
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800')
      headers.set('Netlify-CDN-Cache-Control', 'public, durable, max-age=604800')
      return headers
    },
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true },
    adminThumbnail: 'small',
    imageSizes: [
      { name: 'small', width: 480, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'medium', width: 960, formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'large', width: 1600, formatOptions: { format: 'webp', options: { quality: 78 } } },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      localized: true,
      label: t('Opis zdjęcia', 'Опис фото'),
      admin: {
        description: t(
          'Jedno zdanie dla osób, które nie widzą zdjęcia, i dla Google.',
          'Одне речення для людей, які не бачать фото, і для Google.',
        ),
      },
    },
  ],
}
