<div align="center">

# ENVO English Academy

Website and content management for an online English school.
Three languages, an admin panel the owner runs herself, and leads delivered to Telegram.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Payload CMS](https://img.shields.io/badge/Payload_CMS_3-000000?style=for-the-badge&logo=payloadcms&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=gsap&logoColor=black)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

</div>

![Home page](docs/images/home.webp)

## Screens

| Teachers | Teacher page |
| --- | --- |
| ![Teachers page](docs/images/teachers.webp) | ![Teacher page](docs/images/teacher.webp) |

| Lesson packages | Admin panel |
| --- | --- |
| ![Lesson packages](docs/images/prices.webp) | ![Admin panel](docs/images/admin.webp) |

![Mobile screens in three languages](docs/images/mobile.webp)

## Features

- **Three languages.** Ukrainian at `/`, Polish at `/pl`, English at `/en`, each with its own addresses, metadata and `hreflang`.
- **Content without a developer.** Teachers, certificates, prices, lesson packages, reviews, FAQ and contacts are edited in the admin panel.
- **Layouts that adapt to content.** The team section arranges any number of teachers, and names of any length scale to fit.
- **Prices in four currencies.** UAH, PLN, USD and EUR, with the main one chosen by language.
- **Lead form.** Validation, duplicate and spam protection, storage in the admin panel and Telegram notifications.
- **Accessibility and speed.** Keyboard navigation, reduced motion support, self-hosted and preloaded fonts, responsive images.

## Stack

| Part | Tools |
| --- | --- |
| Front end | Next.js 16 App Router, React 19, TypeScript, CSS Modules, GSAP |
| Content | Payload CMS 3 with localized fields |
| Data | PostgreSQL and S3-compatible storage on Neon |
| Services | Netlify, Telegram Bot API, Umami |

## Quick start

Requires Node.js 22.23.5 or newer in the 22 branch, or 24. A database is not needed locally: with an empty `DATABASE_URL` the data is kept in a file.

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

Before running the seed, set `PAYLOAD_SECRET` to a long random string and `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000` in `.env`.

The site opens at `http://localhost:3000`, the admin panel at `http://localhost:3000/admin`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site for production |
| `npm run lint` | Checks the code |
| `npm run migrate` | Applies database migrations |
| `npm run seed` | Fills an empty database with the initial content |

Deployment and maintenance are described in [docs/setup.md](docs/setup.md) (in Russian).

## Structure

```text
src/
├── app/          routes for each language and the admin panel
├── views/        pages shared by all languages
├── components/   header, footer, sections and small elements
├── content/      interface texts in three languages
├── collections/  content types in the admin panel
├── globals/      contacts and lesson packages
├── lib/          data, routes, prices, form and Telegram
├── migrations/   database migrations
└── seed/         initial content
```

## Author

Design and development by [Oleksandr Vyshnevskyi](https://vyshnevsky.com/).

The code, texts and photos belong to their owners and may not be reused without permission.
