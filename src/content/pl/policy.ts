import type { Setting } from '@/payload-types'

const months = (count: number) => {
  if (count === 1) return '1 miesiącu'
  return `${count} miesiącach`
}

export const getPolicy = (settings: Setting) => {
  const { company, companyAddress, companyNumber, email, leadRetentionMonths, policyDate } =
    settings
  const administrator = [company || 'ENVO English Academy', companyAddress, companyNumber]
    .filter(Boolean)
    .join(', ')
  const contact = email
    ? `pisz na ${email}`
    : `dzwoń pod numer ${settings.phone} albo napisz do nas na Telegramie`

  return {
    date: policyDate
      ? `Obowiązuje od ${new Date(policyDate).toLocaleDateString('pl-PL', { dateStyle: 'long', timeZone: 'Europe/Warsaw' })}`
      : '',
    sections: [
      {
        title: 'Kto administruje danymi',
        text: `Administratorem danych jest ${administrator}. W sprawach danych ${contact}.`,
      },
      {
        title: 'Jakie dane zbieramy',
        text: 'Imię, numer telefonu lub nick na Telegramie oraz kurs, który wskażesz w formularzu. Zapisujemy też, z której strony wysłano zgłoszenie.',
      },
      {
        title: 'Po co je przetwarzamy',
        text: 'Żeby odpowiedzieć na zgłoszenie, umówić lekcję próbną i prowadzić zajęcia. Podstawą są działania przed zawarciem umowy i jej wykonanie.',
      },
      {
        title: 'Jak długo je przechowujemy',
        text: `${
          leadRetentionMonths
            ? `Zgłoszenia, które nie zakończą się nauką, usuwamy po ${months(leadRetentionMonths)}.`
            : 'Zgłoszenia, które nie zakończą się nauką, usuwamy, gdy nie są już potrzebne do kontaktu.'
        } Dane uczniów przechowujemy przez czas nauki i okres wymagany przepisami.`,
      },
      {
        title: 'Komu je przekazujemy',
        text: 'Nauczycielowi, który prowadzi Twoje zajęcia, oraz dostawcom usług, z których korzystamy: Netlify (hosting), Neon (baza danych) i Telegram (powiadomienia o zgłoszeniach).',
      },
      {
        title: 'Twoje prawa',
        text: 'Możesz poprosić o dostęp do danych, ich poprawienie, usunięcie lub ograniczenie przetwarzania oraz wnieść sprzeciw. Masz też prawo do skargi do Prezesa Urzędu Ochrony Danych Osobowych.',
      },
      {
        title: 'Pliki cookie',
        text: 'Nie używamy plików cookie do śledzenia. Statystyki odwiedzin zbieramy w usłudze Umami, bez plików cookie i bez danych, po których można Cię rozpoznać.',
      },
    ],
  }
}
