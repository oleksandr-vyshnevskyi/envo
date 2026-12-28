import type { Lead } from '@/payload-types'

type LeadMessage = Pick<Lead, 'name' | 'contact' | 'course' | 'page'>

const languages: [string, string][] = [
  ['/pl', 'польська'],
  ['/en', 'англійська'],
]

const getLanguage = (page: string) =>
  languages.find(([prefix]) => page === prefix || page.startsWith(`${prefix}/`))?.[1] ??
  'українська'

export const notifyTelegram = async (lead: LeadMessage) => {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return false

  const text = [
    'Нова заявка',
    `Ім’я: ${lead.name}`,
    `Контакт: ${lead.contact}`,
    `Курс: ${lead.course || 'не вибрано'}`,
    `Мова сайту: ${getLanguage(lead.page || '')}`,
    lead.page ? `Сторінка: ${lead.page}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(5000),
    })
    return response.ok
  } catch {
    return false
  }
}
