import {
  createSession,
  findUserByEmail,
  getUsers,
  hashPassword,
  saveUsers,
  setSessionCookie,
  toPublic,
  type Role,
  type User
} from '~~/server/utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const name = (body?.name ?? '').trim()
  const email = (body?.email ?? '').trim().toLowerCase()
  const password = body?.password ?? ''
  const role = body?.role as Role

  if (!name || !email || !password || !role) {
    throw createError({ statusCode: 400, statusMessage: 'All fields are required.' })
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid email address.' })
  }
  if (password.length < 8) {
    throw createError({ statusCode: 400, statusMessage: 'Password must be at least 8 characters.' })
  }
  if (role !== 'investor' && role !== 'founder') {
    throw createError({ statusCode: 400, statusMessage: 'Pick an account type.' })
  }

  if (await findUserByEmail(email)) {
    throw createError({ statusCode: 409, statusMessage: 'An account with that email already exists.' })
  }

  const users = await getUsers()
  const user: User = {
    id: 'usr_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    email,
    name,
    role,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  }
  users.push(user)
  await saveUsers(users)

  const session = await createSession(user.id)
  setSessionCookie(event, session.token)

  return toPublic(user)
})
