import { requireUser } from '~~/server/utils/auth'
import { getStartupById } from '~~/server/utils/startups'
import { readJson } from '~~/server/utils/db'

interface Like {
  userId: string
  startupId: string
  createdAt: string
}
interface Intent {
  id: string
  userId: string
  startupId: string
  amount: number
  status: string
  createdAt: string
}

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Missing startup id.' })

  const startup = await getStartupById(id)
  if (!startup) throw createError({ statusCode: 404, statusMessage: 'Startup not found.' })

  const [likes, intents] = await Promise.all([
    readJson<Like[]>('likes.json', []),
    readJson<Intent[]>('investments.json', [])
  ])

  const liked = likes.some((l) => l.userId === user.id && l.startupId === id)
  const myIntents = intents.filter((i) => i.userId === user.id && i.startupId === id)
  const committedByMe = myIntents.reduce((sum, i) => sum + i.amount, 0)
  const totalLikes = likes.filter((l) => l.startupId === id).length
  const totalInterested = new Set(
    intents.filter((i) => i.startupId === id).map((i) => i.userId)
  ).size

  return {
    ...startup,
    liked,
    committedByMe,
    totals: {
      likes: totalLikes,
      interestedInvestors: totalInterested
    }
  }
})
