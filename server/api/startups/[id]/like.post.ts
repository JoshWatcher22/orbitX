import { requireUser } from '~~/server/utils/auth'
import { getStartupById } from '~~/server/utils/startups'
import { readJson, writeJson } from '~~/server/utils/db'

interface Like {
  userId: string
  startupId: string
  createdAt: string
}

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Missing startup id.' })

  const startup = await getStartupById(id)
  if (!startup) throw createError({ statusCode: 404, statusMessage: 'Startup not found.' })

  const likes = await readJson<Like[]>('likes.json', [])
  const idx = likes.findIndex((l) => l.userId === user.id && l.startupId === id)

  if (idx >= 0) {
    likes.splice(idx, 1)
    await writeJson('likes.json', likes)
    return { liked: false, totalLikes: likes.filter((l) => l.startupId === id).length }
  }

  likes.push({ userId: user.id, startupId: id, createdAt: new Date().toISOString() })
  await writeJson('likes.json', likes)
  return { liked: true, totalLikes: likes.filter((l) => l.startupId === id).length }
})
