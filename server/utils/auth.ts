import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'
import { getCookie, setCookie, deleteCookie, createError } from 'h3'
import { readJson, writeJson } from './db'

export type Role = 'investor' | 'founder'

export interface User {
  id: string
  email: string
  name: string
  role: Role
  passwordHash: string
  createdAt: string
}

export interface Session {
  token: string
  userId: string
  createdAt: string
  expiresAt: string
}

export interface PublicUser {
  id: string
  email: string
  name: string
  role: Role
}

const SESSION_TTL_DAYS = 30
const COOKIE_NAME = 'raise_session'

/* ---------- password hashing (Node crypto, no deps) ---------- */

export function hashPassword(plain: string): string {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(plain, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

export function verifyPassword(plain: string, stored: string): boolean {
  const [salt, hash] = stored.split(':')
  if (!salt || !hash) return false
  const expected = Buffer.from(hash, 'hex')
  const actual = scryptSync(plain, salt, 64)
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}

/* ---------- users ---------- */

export async function getUsers(): Promise<User[]> {
  return await readJson<User[]>('users.json', [])
}

export async function saveUsers(users: User[]): Promise<void> {
  await writeJson('users.json', users)
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const users = await getUsers()
  const norm = email.trim().toLowerCase()
  return users.find((u) => u.email === norm) ?? null
}

export async function findUserById(id: string): Promise<User | null> {
  const users = await getUsers()
  return users.find((u) => u.id === id) ?? null
}

export function toPublic(user: User): PublicUser {
  return { id: user.id, email: user.email, name: user.name, role: user.role }
}

/* ---------- sessions ---------- */

export async function createSession(userId: string): Promise<Session> {
  const token = randomBytes(32).toString('hex')
  const now = new Date()
  const expires = new Date(now.getTime() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000)
  const session: Session = {
    token,
    userId,
    createdAt: now.toISOString(),
    expiresAt: expires.toISOString()
  }
  const sessions = await readJson<Session[]>('sessions.json', [])
  sessions.push(session)
  await writeJson('sessions.json', sessions)
  return session
}

export async function findSession(token: string): Promise<Session | null> {
  const sessions = await readJson<Session[]>('sessions.json', [])
  const s = sessions.find((s) => s.token === token)
  if (!s) return null
  if (new Date(s.expiresAt).getTime() < Date.now()) return null
  return s
}

export async function deleteSession(token: string): Promise<void> {
  const sessions = await readJson<Session[]>('sessions.json', [])
  await writeJson(
    'sessions.json',
    sessions.filter((s) => s.token !== token)
  )
}

/* ---------- cookie helpers ---------- */

export function setSessionCookie(event: H3Event, token: string) {
  setCookie(event, COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_DAYS * 24 * 60 * 60
  })
}

export function clearSessionCookie(event: H3Event) {
  deleteCookie(event, COOKIE_NAME, { path: '/' })
}

export function getSessionCookie(event: H3Event): string | undefined {
  return getCookie(event, COOKIE_NAME)
}

/* ---------- request helpers ---------- */

export async function getCurrentUser(event: H3Event): Promise<User | null> {
  const token = getSessionCookie(event)
  if (!token) return null
  const session = await findSession(token)
  if (!session) return null
  return await findUserById(session.userId)
}

export async function requireUser(event: H3Event): Promise<User> {
  const user = await getCurrentUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: 'Authentication required.' })
  }
  return user
}
