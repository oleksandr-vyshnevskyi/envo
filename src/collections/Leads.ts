import type { CollectionConfig } from 'payload'

import { signedIn } from '@/lib/access'
import { t } from '@/lib/labels'

export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: t('Zgłoszenie', 'Заявка'), plural: t('Zgłoszenia', 'Заявки') },
  defaultSort: '-createdAt',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'contact', 'course', 'status', 'createdAt'],
    group: t('Zgłoszenia', 'Заявки'),
  },
  access: { read: signedIn, create: signedIn, update: signedIn, delete: signedIn },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      index: true,
      label: t('Status', 'Статус'),
      options: [
        { value: 'new', label: t('Nowe', 'Нова') },
        { value: 'contacted', label: t('Po kontakcie', "Зв'язались") },
        { value: 'trial', label: t('Lekcja próbna', 'Пробний урок') },
        { value: 'student', label: t('Uczeń', 'Учень') },
        { value: 'closed', label: t('Zamknięte', 'Закрита') },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'notified',
      type: 'checkbox',
      defaultValue: false,
      label: t('Wysłane na Telegram', 'Надіслано в Telegram'),
      admin: { position: 'sidebar', readOnly: true },
    },
    { name: 'name', type: 'text', required: true, maxLength: 80, label: t('Imię', "Ім'я") },
    {
      name: 'contact',
      type: 'text',
      required: true,
      maxLength: 120,
      index: true,
      label: t('Telefon albo Telegram', 'Телефон або Telegram'),
    },
    { name: 'course', type: 'text', label: t('Kurs', 'Курс') },
    { name: 'page', type: 'text', label: t('Strona', 'Сторінка'), admin: { readOnly: true } },
    { name: 'note', type: 'textarea', label: t('Notatka', 'Нотатка') },
  ],
}
