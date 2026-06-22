import { requireUser } from '~~/server/utils/auth'
import { getStartupById } from '~~/server/utils/startups'
import { readJson, writeJson } from '~~/server/utils/db'

interface Intent {
  id: string
  userId: string
  startupId: string
  amount: number
  status: 'expressed' | 'reviewing' | 'committed' | 'funded'
  createdAt: string
}

export default defineEventHandler(async (event) => {
  const user = await requireUser(event)
  if (user.role !== 'investor') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Only investor accounts can express interest. Switch accounts to continue.'
    })
  }

  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Missing startup id.' })

  const startup = await getStartupById(id)
  if (!startup) throw createError({ statusCode: 404, statusMessage: 'Startup not found.' })

  const body = await readBody(event)
  const amount = Number(body?.amount)

  if (!amount || isNaN(amount)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid amount.' })
  }
  if (amount < startup.minTicket) {
    throw createError({
      statusCode: 400,
      statusMessage: `Minimum ticket for this round is $${startup.minTicket.toLocaleString()}.`
    })
  }
  if (amount > startup.raising) {
    throw createError({ statusCode: 400, statusMessage: 'Amount exceeds the round size.' })
  }

  const intents = await readJson<Intent[]>('investments.json', [])
  const intent: Intent = {
    id: 'int_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    userId: user.id,
    startupId: id,
    amount,
    status: 'expressed',
    createdAt: new Date().toISOString()
  }
  intents.push(intent)
  await writeJson('investments.json', intents)

  return {
    ok: true,
    reference: 'INT-' + intent.id.slice(4).toUpperCase(),
    nextSteps: [
      'A Raise analyst will verify your accreditation within 48 hours.',
      'You will receive the data room + investment docs (SAFE or equity).',
      'Funds wire into the round escrow once docs are signed.'
    ]
  }
})
