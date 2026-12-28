export const levels = [
  {
    id: 'A1',
    subtitle: 'Czy mogę prosić kawę?',
    hidden: [] as number[],
    skills: [
      'Przedstawisz się i opowiesz o rodzinie',
      'Zamówisz jedzenie i zapytasz o drogę',
      'Napiszesz krótką wiadomość',
    ],
    work: 'Podstawowe czasy, pytania, słowa na co dzień i wymowa od pierwszej lekcji.',
    choice: 'Lekcje indywidualne albo w parze.',
  },
  {
    id: 'A2',
    subtitle: 'Przepraszam, czy ten autobus jedzie do Camden?',
    hidden: [0, 5, 6],
    skills: [
      'Opowiesz o swoim dniu i planach na weekend',
      'Załatwisz sprawy w sklepie, hotelu i u lekarza',
      'Zrozumiesz proste rozmowy',
    ],
    work: 'Czas przeszły i przyszły, opisywanie ludzi i miejsc, słownictwo podróży.',
    choice: 'Lekcje w parze albo w grupie.',
  },
  {
    id: 'B1',
    subtitle: 'Zgubiliśmy się, ale to był najlepszy dzień wyjazdu.',
    hidden: [1, 2, 3, 4, 5, 6],
    skills: [
      'Opowiesz historię i uzasadnisz swoje zdanie',
      'Poradzisz sobie w podróży bez tłumacza',
      'Zrozumiesz główne wątki serialu',
    ],
    work: 'Łączenie czasów, phrasal verbs i dłuższe wypowiedzi bez przerw na szukanie słów.',
    choice: 'Grupa i speaking club, żeby jak najwięcej mówić.',
  },
  {
    id: 'B2',
    subtitle: 'Gdybym wiedział, że przyjdziesz, zająłbym ci miejsce.',
    hidden: [0, 1, 2, 3, 5, 6],
    skills: [
      'Porozmawiasz swobodnie w pracy i na spotkaniach',
      'Obronisz swoje zdanie w dyskusji',
      'Obejrzysz film z angielskimi napisami',
    ],
    work: 'Tryby warunkowe, strona bierna i precyzyjne słownictwo.',
    choice: 'Speaking club albo przygotowanie do FCE i IELTS.',
  },
  {
    id: 'C1',
    subtitle: '',
    hidden: [] as number[],
    skills: [
      'Poprowadzisz prezentację i negocjacje',
      'Zrozumiesz żarty, ironię i niuanse',
      'Obejrzysz film bez napisów',
    ],
    work: 'Styl, idiomy, płynność i świadomy dobór słów.',
    choice: 'Lekcje indywidualne albo przygotowanie do CAE i IELTS.',
  },
]
