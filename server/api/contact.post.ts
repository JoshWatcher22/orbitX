/*
 * POST /api/contact
 * Validates a contact message and crafts the Web3Forms payload. Web3Forms' free
 * plan only accepts browser-side submissions, so the page delivers the returned
 * `mail` via useWeb3Forms().
 */
import { buildMail } from '~~/server/utils/notify'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, topic, message } = body || {}

  if (!name || !email || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please complete all required fields.'
    })
  }

  const mail = buildMail({
    subject: `OrbitX contact — ${topic || 'General inquiry'}`,
    fromName: 'OrbitX Contact',
    replyTo: email,
    fields: {
      Name: name,
      Email: email,
      Topic: topic || 'General inquiry',
      Message: message,
      'Submitted at': new Date().toISOString()
    }
  })

  return {
    ok: true,
    mail,
    message: 'Thanks — your message reached the OrbitX team.'
  }
})
