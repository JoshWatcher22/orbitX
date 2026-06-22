import { getCurrentUser, toPublic } from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const user = await getCurrentUser(event)
  return user ? toPublic(user) : null
})
