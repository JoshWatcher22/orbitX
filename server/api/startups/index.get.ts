import { requireUser } from '~~/server/utils/auth'
import { getStartups } from '~~/server/utils/startups'
import { readJson } from '~~/server/utils/db'

interface Like {
  userId: string
  startupId: string
  createdAt: string
}

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const startups = await getStartups()
  const likes = await readJson<Like[]>('likes.json', [])
  const liked = new Set(
    likes.filter((l) => l.userId === user.id).map((l) => l.startupId)
  )
  return startups.map((s) => ({
    id: s.id,
    name: s.name,
    logo: s.logo,
    accent: s.accent,
    tagline: s.tagline,
    sector: s.sector,
    stage: s.stage,
    location: s.location,
    raising: s.raising,
    raised: s.raised,
    minTicket: s.minTicket,
    valuation: s.valuation,
    realWorld: s.realWorld,
    liked: liked.has(s.id)
  }))
})
