import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'
import { revalidatePath } from 'next/cache'

const refresh = (context: Record<string, unknown>) => {
  if (context.skipRevalidate) return
  revalidatePath('/', 'layout')
}

export const refreshAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  refresh(req.context)
  return doc
}

export const refreshAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  refresh(req.context)
  return doc
}

export const refreshGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  refresh(req.context)
  return doc
}
