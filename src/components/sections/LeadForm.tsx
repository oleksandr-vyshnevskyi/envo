'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { useCopy } from '@/components/CopyProvider'
import { Reveal } from '@/components/ui/Reveal'
import { sendLead } from '@/lib/actions'
import { track } from '@/lib/analytics'
import { COURSES, type Course } from '@/lib/courses'
import { parseLead, type LeadErrors } from '@/lib/lead'

import styles from './LeadForm.module.css'

type Status = 'idle' | 'sending' | 'failed' | 'sent'

type Props = { telegram: string; course?: Course }

export const LeadForm = ({ telegram, course }: Props) => {
  const { locale, routes, copy: texts } = useCopy()
  const { form: copy, nav } = texts
  const pathname = usePathname()
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<LeadErrors>({})

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  const showErrors = (next: LeadErrors) => {
    setStatus('idle')
    setErrors(next)
    const first = next.name ? 'name' : 'contact'
    formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const data = new FormData(event.currentTarget)
    const parsed = parseLead(data)
    if (!parsed.isValid) {
      showErrors(parsed.errors)
      return
    }

    setErrors({})
    setStatus('sending')

    try {
      const result = await sendLead(data)
      if (result.status === 'invalid') {
        showErrors(result.errors ?? {})
        return
      }
      setStatus(result.status)
      if (result.status === 'sent') {
        track('Заявка', {
          курс: parsed.data.course || 'не вибрано',
          сторінка: pathname,
          мова: locale,
        })
      }
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className={`${styles.card} ${styles.sent}`} role="status">
        <h3 ref={doneRef} tabIndex={-1} className={styles.done}>
          {copy.doneTitle}
        </h3>
        <p>{copy.doneText}</p>
      </div>
    )
  }

  const isSending = status === 'sending'

  return (
    <form ref={formRef} className={styles.card} onSubmit={submit} noValidate>
      <div className={styles.field}>
        <label htmlFor="lead-name">{copy.name}</label>
        <input
          id="lead-name"
          name="name"
          autoComplete="given-name"
          maxLength={80}
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby="lead-name-error"
          onInput={() => errors.name && setErrors({ ...errors, name: undefined })}
        />
        <Reveal isOpen={Boolean(errors.name)}>
          <span id="lead-name-error" className={styles.error}>
            {errors.name && copy.errors[errors.name]}
          </span>
        </Reveal>
      </div>
      <div className={styles.field}>
        <label htmlFor="lead-contact">{copy.contact}</label>
        <input
          id="lead-contact"
          name="contact"
          autoComplete="tel"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={120}
          aria-required="true"
          aria-invalid={Boolean(errors.contact)}
          aria-describedby="lead-contact-error"
          onInput={() => errors.contact && setErrors({ ...errors, contact: undefined })}
        />
        <Reveal isOpen={Boolean(errors.contact)}>
          <span id="lead-contact-error" className={styles.error}>
            {errors.contact && copy.errors[errors.contact]}
          </span>
        </Reveal>
      </div>
      <div className={styles.field}>
        <label htmlFor="lead-course">{copy.course}</label>
        <select id="lead-course" name="course" defaultValue={course ?? ''}>
          <option value="">{copy.chooseCourse}</option>
          {COURSES.map((item) => (
            <option key={item} value={item}>
              {copy.courses[item]}
            </option>
          ))}
        </select>
      </div>
      <input type="hidden" name="page" value={pathname} />
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === 'failed' && (
        <p role="alert" className={styles.alert}>
          <strong>{copy.failedTitle}</strong>
          {copy.failedText} <a href={telegram}>{copy.failedLink}</a>.
        </p>
      )}
      <button type="submit" className={styles.submit} aria-disabled={isSending}>
        {isSending ? copy.sending : copy.submit}
      </button>
      <p className={styles.legal}>
        {copy.legal} <Link href={routes.policy}>{nav.policy}</Link>
      </p>
    </form>
  )
}
