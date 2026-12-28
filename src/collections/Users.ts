import { Forbidden, type CollectionConfig } from 'payload'

import { signedIn } from '@/lib/access'
import { t } from '@/lib/labels'

const isLive = (process.env.NEXT_PUBLIC_SITE_URL || '').startsWith('https://')

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: t('Użytkownik', 'Користувач'), plural: t('Użytkownicy', 'Користувачі') },
  admin: { useAsTitle: 'email', group: t('Ustawienia', 'Налаштування') },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    cookies: { secure: isLive },
  },
  hooks: {
    beforeOperation: [
      ({ args, operation, req }) => {
        if (isLive && operation === 'create' && !req.user) throw new Forbidden(req.t)
        return args
      },
    ],
  },
  access: { read: signedIn, create: signedIn, update: signedIn, delete: signedIn },
  fields: [{ name: 'name', type: 'text', label: t('Imię', "Ім'я") }],
}
