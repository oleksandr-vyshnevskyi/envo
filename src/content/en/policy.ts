import type { Copy } from '../pl'

export const getPolicy: Copy['policy'] = (settings) => {
  const { company, companyAddress, companyNumber, email, leadRetentionMonths, policyDate } =
    settings
  const administrator = [company || 'ENVO English Academy', companyAddress, companyNumber]
    .filter(Boolean)
    .join(', ')
  const contact = email ? `write to ${email}` : `call ${settings.phone} or message us on Telegram`

  return {
    date: policyDate
      ? `Effective from ${new Date(policyDate).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'Europe/Warsaw' })}`
      : '',
    sections: [
      {
        title: 'Who is responsible for your data',
        text: `The data controller is ${administrator}. For questions about your data, ${contact}.`,
      },
      {
        title: 'What data we collect',
        text: 'Your name, your phone number or Telegram username, and the course you choose in the form. We also save which page the request was sent from.',
      },
      {
        title: 'Why we process it',
        text: 'To answer your request, arrange a trial lesson and run your lessons. The legal basis is taking steps before entering into a contract and performing that contract.',
      },
      {
        title: 'How long we keep it',
        text: `${
          leadRetentionMonths
            ? `Requests that do not lead to lessons are deleted after ${leadRetentionMonths} ${leadRetentionMonths === 1 ? 'month' : 'months'}.`
            : 'Requests that do not lead to lessons are deleted when we no longer need them to contact you.'
        } Student data is kept for as long as you study with us and for the period required by law.`,
      },
      {
        title: 'Who we share it with',
        text: 'The teacher who runs your lessons, and the service providers we use: Netlify (hosting), Neon (database) and Telegram (notifications about requests).',
      },
      {
        title: 'Your rights',
        text: 'You can ask for access to your data, for it to be corrected or deleted, or for its processing to be restricted, and you can object to the processing. You also have the right to complain to a supervisory authority; in Poland this is the Personal Data Protection Office (UODO).',
      },
      {
        title: 'Cookies',
        text: 'We do not use cookies for tracking. Visit statistics are collected with Umami, without cookies and without data that could identify you.',
      },
    ],
  }
}
