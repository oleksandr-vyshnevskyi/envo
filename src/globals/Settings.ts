import type { GlobalConfig } from 'payload'

import { signedIn } from '@/lib/access'
import { t } from '@/lib/labels'
import { moneyFields } from '@/lib/money'
import { refreshGlobal } from '@/lib/revalidate'

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: t('Kontakt i oferta', 'Контакти та пропозиція'),
  admin: { group: t('Ustawienia', 'Налаштування') },
  access: { read: () => true, update: signedIn },
  hooks: { afterChange: [refreshGlobal] },
  fields: [
    { name: 'phone', type: 'text', required: true, label: t('Telefon', 'Телефон') },
    {
      name: 'telegram',
      type: 'text',
      required: true,
      label: t('Link do Telegrama', 'Посилання на Telegram'),
    },
    { name: 'instagram', type: 'text', label: t('Link do Instagrama', 'Посилання на Instagram') },
    { name: 'tiktok', type: 'text', label: t('Link do TikToka', 'Посилання на TikTok') },
    {
      name: 'packages',
      type: 'array',
      maxRows: 8,
      label: t('Pakiety lekcji indywidualnych', 'Пакети індивідуальних уроків'),
      labels: { singular: t('Pakiet', 'Пакет'), plural: t('Pakiety', 'Пакети') },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'lessons',
              type: 'number',
              required: true,
              min: 1,
              label: t('Liczba lekcji', 'Кількість уроків'),
            },
            {
              name: 'freeLessons',
              type: 'number',
              min: 0,
              label: t('Lekcje gratis', 'Безкоштовні уроки'),
            },
          ],
        },
        moneyFields(true),
        {
          name: 'firstOnly',
          type: 'checkbox',
          label: t('Cena tylko za pierwszy pakiet', 'Ціна лише на першу покупку'),
        },
        {
          type: 'collapsible',
          label: t('Cena przed zniżką', 'Ціна до знижки'),
          admin: { initCollapsed: true },
          fields: [
            {
              name: 'before',
              type: 'group',
              label: false,
              fields: [moneyFields()],
            },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: t('Dane do polityki prywatności', 'Дані для політики приватності'),
      fields: [
        {
          name: 'company',
          type: 'text',
          label: t('Firma albo imię i nazwisko', "Компанія або ім'я та прізвище"),
        },
        { name: 'companyAddress', type: 'text', label: t('Adres', 'Адреса') },
        {
          name: 'companyNumber',
          type: 'text',
          label: t('Numer rejestrowy', 'Реєстраційний номер'),
        },
        { name: 'email', type: 'email', label: t('E-mail', 'E-mail') },
        {
          name: 'policyDate',
          type: 'date',
          label: t('Polityka obowiązuje od', 'Політика діє з'),
          admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd.MM.yyyy' } },
        },
      ],
    },
    {
      name: 'leadRetentionMonths',
      type: 'number',
      min: 1,
      max: 60,
      label: t('Po ilu miesiącach usuwać zgłoszenia', 'Через скільки місяців видаляти заявки'),
      admin: {
        description: t(
          'Zgłoszenia ze statusem „Uczeń” zostają. Puste pole wyłącza usuwanie.',
          'Заявки зі статусом «Учень» залишаються. Порожнє поле вимикає видалення.',
        ),
      },
    },
  ],
}
