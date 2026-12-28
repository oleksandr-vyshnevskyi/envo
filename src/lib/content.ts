import type { CollectionConfig, Field } from 'payload'

import { signedIn, visibleOrSignedIn } from './access'
import { t } from './labels'
import { refreshAfterChange, refreshAfterDelete } from './revalidate'

export const courseOptions = [
  { value: 'rozmowa', label: t('Rozmowa', 'Розмова') },
  { value: 'egzaminy', label: t('Egzaminy', 'Іспити') },
  { value: 'biznes', label: t('Biznes', 'Бізнес') },
  { value: 'dzieci', label: t('Dzieci', 'Діти') },
]

export const visibleField: Field = {
  name: 'visible',
  type: 'checkbox',
  defaultValue: true,
  index: true,
  label: t('Widoczne na stronie', 'Показувати на сайті'),
  admin: { position: 'sidebar' },
}

export const contentCollection = (config: CollectionConfig): CollectionConfig => ({
  orderable: true,
  defaultSort: '_order',
  access: {
    read: visibleOrSignedIn,
    create: signedIn,
    update: signedIn,
    delete: signedIn,
  },
  hooks: {
    afterChange: [refreshAfterChange],
    afterDelete: [refreshAfterDelete],
  },
  ...config,
})
