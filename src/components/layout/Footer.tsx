import Link from 'next/link'

import { Logo } from '@/components/ui/Logo'
import { getCopy, type Locale } from '@/content'
import { getSettings, getTeachers } from '@/lib/data'
import { getRoutes } from '@/lib/routes'

import { CurrentYear } from './CurrentYear'
import styles from './Footer.module.css'

export const Footer = async ({ locale }: { locale: Locale }) => {
  const { nav, site, about } = getCopy(locale)
  const routes = getRoutes(locale)
  const [settings, teachers] = await Promise.all([getSettings(), getTeachers(locale)])
  const team = teachers.filter(({ slug }) => slug !== about.founder).map(({ name }) => name)

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link href={routes.home} aria-label={site.home} className={styles.logo}>
            <Logo size={96} />
            <span>
              English
              <br />
              Academy
            </span>
          </Link>
          <p>{site.tagline}</p>
        </div>
        <div className={styles.columns}>
          <nav aria-label={nav.footer} className={styles.column}>
            <span>{nav.footer}</span>
            <Link href={routes.courses}>{nav.courses}</Link>
            <Link href={routes.teachers}>{nav.teachers}</Link>
            <Link href={routes.about}>{nav.about}</Link>
            <Link href={routes.reviews}>{nav.reviews}</Link>
            <Link href={routes.trial}>{nav.trial}</Link>
          </nav>
          <div className={styles.column}>
            <span>{nav.contact}</span>
            {settings.phone && (
              <a
                href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                aria-label={`${nav.phone}: ${settings.phone}`}
                data-umami-event="Телефон"
              >
                {settings.phone}
              </a>
            )}
            {settings.telegram && (
              <a href={settings.telegram} data-umami-event="Telegram">
                Telegram
              </a>
            )}
            {settings.instagram && <a href={settings.instagram}>Instagram</a>}
            {settings.tiktok && <a href={settings.tiktok}>TikTok</a>}
          </div>
          <dl className={styles.credits}>
            <dt>{nav.founder}</dt>
            <dd>{nav.founderName}</dd>
            {team.length > 0 && (
              <>
                <dt>{nav.team}</dt>
                <dd>{team.join(', ')}</dd>
              </>
            )}
            <dt>{nav.place}</dt>
            <dd>{nav.placeValue}</dd>
          </dl>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>
          © <CurrentYear built={new Date().getFullYear()} /> {site.name}
        </p>
        <Link href={routes.policy}>{nav.policy}</Link>
        <a href="https://vyshnevsky.com/" target="_blank" rel="noopener" lang="en">
          Created by vyshnevsky
        </a>
      </div>
    </footer>
  )
}
