'use server'

import config from '@payload-config'
import { headers } from 'next/headers'
import { after } from 'next/server'
import { getPayload } from 'payload'

import { isOverLimit } from '@/lib/limit'
import { parseLead, type LeadErrors } from '@/lib/lead'
import { notifyTelegram } from '@/lib/telegram'

export type LeadResult = { status: 'sent' | 'failed' | 'invalid'; errors?: LeadErrors }

const WINDOW = 10 * 60 * 1000
const MAX_LEADS = 40

const removeOldLeads = async () => {
  const payload = await getPayload({ config })
  const { leadRetentionMonths } = await payload.findGlobal({ slug: 'settings' })
  if (!leadRetentionMonths) return

  const limit = new Date()
  limit.setMonth(limit.getMonth() - leadRetentionMonths)

  await payload.delete({
    collection: 'leads',
    where: {
      and: [
        { createdAt: { less_than: limit.toISOString() } },
        { status: { not_equals: 'student' } },
      ],
    },
  })
}

export const sendLead = async (form: FormData): Promise<LeadResult> => {
  if (form.get('website')) return { status: 'sent' }

  const { data, errors, isValid } = parseLead(form)
  if (!isValid) return { status: 'invalid', errors }

  const visitor = (await headers()).get('x-nf-client-connection-ip')
  if (isOverLimit(visitor)) return { status: 'failed' }

  try {
    const payload = await getPayload({ config })
    const since = { createdAt: { greater_than: new Date(Date.now() - WINDOW).toISOString() } }

    const { totalDocs } = await payload.count({
      collection: 'leads',
      where: {
        and: [
          { contact: { equals: data.contact } },
          { course: data.course ? { equals: data.course } : { exists: false } },
          since,
        ],
      },
    })
    if (totalDocs > 0) return { status: 'sent' }

    const recent = await payload.count({ collection: 'leads', where: since })
    if (recent.totalDocs >= MAX_LEADS) return { status: 'failed' }

    const lead = await payload.create({
      collection: 'leads',
      data: { ...data, course: data.course || null, status: 'new' },
    })

    after(async () => {
      try {
        if (await notifyTelegram(lead)) {
          await payload.update({ collection: 'leads', id: lead.id, data: { notified: true } })
        }
        await removeOldLeads()
      } catch (error) {
        payload.logger.error({ err: error, msg: 'Lead follow-up failed' })
      }
    })

    return { status: 'sent' }
  } catch (error) {
    console.error('Lead was not saved', error)
    return { status: 'failed' }
  }
}
