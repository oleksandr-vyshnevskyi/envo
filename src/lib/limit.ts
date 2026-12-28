const WINDOW = 10 * 60 * 1000
const MAX_PER_VISITOR = 5

const visits = new Map<string, number[]>()

export const isOverLimit = (visitor: string | null) => {
  if (!visitor) return false

  const now = Date.now()
  for (const [key, times] of visits) {
    if (now - times[times.length - 1] > WINDOW) visits.delete(key)
  }

  const recent = (visits.get(visitor) ?? []).filter((time) => now - time < WINDOW)
  if (recent.length >= MAX_PER_VISITOR) return true

  visits.set(visitor, [...recent, now])
  return false
}
