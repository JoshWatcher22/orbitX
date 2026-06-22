import {
  createSession,
  findUserByEmail,
  setSessionCookie,
  toPublic,
  verifyPassword
} from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email = (body?.email ?? '').trim().toLowerCase()
  const password = body?.password ?? ''

  if (!email || !password) {
    throw createError({ statusCode: 400, statusMessage: 'Email and password are required.' })
  }

  const user = await findUserByEmail(email)
  if (!user || !verifyPassword(password, user.passwordHash)) {
    // Same message either way — don't leak whether the email exists.
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password.' })
  }

  const session = await createSession(user.id)
  setSessionCookie(event, session.token)

  return toPublic(user)
})
