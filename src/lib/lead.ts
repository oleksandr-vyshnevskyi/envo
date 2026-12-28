import { COURSES } from './courses'

export type LeadErrors = { name?: 'name'; contact?: 'contactEmpty' | 'contactWrong' }

const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''

const isContact = (value: string) => {
  const digits = value.replace(/\D/g, '').length
  if (/^[+\d\s().-]+$/.test(value)) return digits >= 7 && digits <= 15
  return /^(@|https?:\/\/t\.me\/|t\.me\/)?[a-z][a-z0-9_]{3,31}$/i.test(value)
}

export const parseLead = (form: FormData) => {
  const name = clean(form.get('name'), 80)
  const contact = clean(form.get('contact'), 120)
  const course = clean(form.get('course'), 60)
  const page = clean(form.get('page'), 120)

  const errors: LeadErrors = {}
  if (!name) errors.name = 'name'
  if (!contact) errors.contact = 'contactEmpty'
  else if (!isContact(contact)) errors.contact = 'contactWrong'

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    data: {
      name,
      contact,
      course: COURSES.some((item) => item === course) ? course : '',
      page: page.startsWith('/') ? page : '',
    },
  }
}
