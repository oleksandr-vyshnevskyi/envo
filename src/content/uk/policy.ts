import type { Copy } from '../pl'

const months = (count: number) =>
  count % 10 === 1 && count % 100 !== 11
    ? `${count} місяць`
    : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14)
      ? `${count} місяці`
      : `${count} місяців`

export const getPolicy: Copy['policy'] = (settings) => {
  const { company, companyAddress, companyNumber, email, leadRetentionMonths, policyDate } =
    settings
  const administrator = [company || 'ENVO English Academy', companyAddress, companyNumber]
    .filter(Boolean)
    .join(', ')
  const contact = email
    ? `пиши на ${email}`
    : `телефонуй за номером ${settings.phone} або напиши нам у Telegram`

  return {
    date: policyDate
      ? `Діє з ${new Date(policyDate).toLocaleDateString('uk-UA', { dateStyle: 'long', timeZone: 'Europe/Warsaw' })}`
      : '',
    sections: [
      {
        title: 'Хто відповідає за дані',
        text: `Адміністратор даних: ${administrator}. З питань щодо даних ${contact}.`,
      },
      {
        title: 'Які дані ми збираємо',
        text: 'Ім’я, номер телефону або нік у Telegram, а також курс, який ти вкажеш у формі. Ще зберігаємо, з якої сторінки надіслано заявку.',
      },
      {
        title: 'Навіщо ми їх обробляємо',
        text: 'Щоб відповісти на заявку, домовитися про пробний урок і проводити заняття. Підстава: дії перед укладенням договору та його виконання.',
      },
      {
        title: 'Як довго ми їх зберігаємо',
        text: `${
          leadRetentionMonths
            ? `Заявки, які не переросли в навчання, видаляємо через ${months(leadRetentionMonths)}.`
            : 'Заявки, які не переросли в навчання, видаляємо, коли вони вже не потрібні для зв’язку.'
        } Дані учнів зберігаємо протягом навчання та строку, якого вимагає закон.`,
      },
      {
        title: 'Кому ми їх передаємо',
        text: 'Викладачеві, який веде твої заняття, і сервісам, якими ми користуємося: Netlify (хостинг), Neon (база даних) і Telegram (сповіщення про заявки).',
      },
      {
        title: 'Твої права',
        text: 'Ти можеш попросити доступ до даних, їх виправлення, видалення чи обмеження обробки, а також заперечити проти неї. Також маєш право подати скаргу до наглядового органу, у Польщі це Управління захисту персональних даних (UODO).',
      },
      {
        title: 'Файли cookie',
        text: 'Ми не використовуємо cookie для відстеження. Статистику відвідувань збираємо в сервісі Umami, без cookie та без даних, за якими тебе можна впізнати.',
      },
    ],
  }
}
