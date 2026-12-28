import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { s3Storage } from '@payloadcms/storage-s3'
import { pl } from '@payloadcms/translations/languages/pl'
import { uk } from '@payloadcms/translations/languages/uk'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Faq } from './collections/Faq'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { Prices } from './collections/Prices'
import { Reviews } from './collections/Reviews'
import { Teachers } from './collections/Teachers'
import { Users } from './collections/Users'
import { Settings } from './globals/Settings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

if (!process.env.PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET is missing')
if (!process.env.DATABASE_URL && process.env.NETLIFY) throw new Error('DATABASE_URL is missing')

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

const db = process.env.DATABASE_URL
  ? postgresAdapter({
      pool: { connectionString: process.env.DATABASE_URL, max: 5 },
      migrationDir: path.resolve(dirname, 'migrations'),
      push: false,
    })
  : sqliteAdapter({
      client: { url: pathToFileURL(path.resolve(dirname, '../local.db')).href },
      push: true,
    })

export default buildConfig({
  serverURL: siteUrl,
  csrf: siteUrl ? [siteUrl] : [],
  admin: {
    user: Users.slug,
    avatar: 'default',
    meta: { titleSuffix: ' | ENVO' },
    importMap: { baseDir: dirname },
  },
  i18n: { supportedLanguages: { uk, pl }, fallbackLanguage: 'uk' },
  localization: {
    locales: [
      { code: 'uk', label: 'Українська', fallbackLocale: ['pl', 'en'] },
      { code: 'pl', label: 'Polski', fallbackLocale: ['uk', 'en'] },
      { code: 'en', label: 'English', fallbackLocale: ['uk', 'pl'] },
    ],
    defaultLocale: 'uk',
    fallback: true,
  },
  collections: [Leads, Teachers, Prices, Reviews, Faq, Media, Users],
  globals: [Settings],
  graphQL: { disable: true },
  secret: process.env.PAYLOAD_SECRET,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db,
  upload: { limits: { fileSize: 4_000_000 }, abortOnLimit: true },
  sharp,
  plugins: [
    s3Storage({
      enabled: Boolean(process.env.S3_BUCKET),
      collections: { media: true },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION || 'auto',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
