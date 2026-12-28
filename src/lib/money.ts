import type { Field } from 'payload'

import { t } from './labels'

const amount = (name: string, currency: string, required = false): Field => ({
  name,
  type: 'number',
  min: 0,
  required,
  label: t(`Kwota, ${currency}`, `Сума, ${currency}`),
})

export const moneyFields = (required = false): Field => ({
  type: 'row',
  fields: [
    amount('amountUah', 'грн', required),
    amount('amount', 'zł', required),
    amount('amountUsd', '$'),
    amount('amountEur', '€'),
  ],
})
