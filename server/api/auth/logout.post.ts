import { clearSessionCookie, deleteSession, getSessionCookie } from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const token = getSessionCookie(event)
  if (token) await deleteSession(token)
  clearSessionCookie(event)
  return { ok: true }
})
