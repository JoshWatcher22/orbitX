/*
 * POST /api/order
 * Receives a SpaceX share purchase order from /invest (and the deal modal),
 * crafts a human-readable message, and emails it to the OrbitX inbox via
 * Web3Forms. The buyer then sends payment (bank transfer or USDT) using the
 * details shown in the UI, quoting the returned reference.
 */
import { buildMail } from '~~/server/utils/notify'

const METHODS: Record<string, string> = {
  bank: 'Bank transfer',
  usdt: 'USDT (crypto)'
}

function money(n: number) {
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 })
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const sharePrice = Number(config.public.sharePrice) || 212

  const body = await readBody(event)
  const name = String(body?.name || '').trim()
  const email = String(body?.email || '').trim()
  const company = String(body?.company || 'SpaceX').trim()
  const method = String(body?.method || '')
  const amount = Number(body?.amount)
  const note = String(body?.note || '').trim()

  // --- validation ------------------------------------------------------
  if (!name || !email) {
    throw createError({ statusCode: 400, statusMessage: 'Please enter your name and email.' })
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid email address.' })
  }
  if (!METHODS[method]) {
    throw createError({ statusCode: 400, statusMessage: 'Choose a payment method.' })
  }
  if (!amount || isNaN(amount) || amount < 500) {
    throw createError({ statusCode: 400, statusMessage: 'Minimum order is $500.' })
  }

  const shares = +(amount / sharePrice).toFixed(4)
  const orderNumber = 'OX-' + Date.now().toString(36).toUpperCase()

  // Craft the email payload. Web3Forms' free plan only accepts browser-side
  // submissions, so the page delivers this via useWeb3Forms() after we return it.
  const mail = buildMail({
    subject: `New ${company} order ${orderNumber} — ${money(amount)} via ${METHODS[method]}`,
    fromName: 'OrbitX Orders',
    replyTo: email,
    fields: {
      'Order number': orderNumber,
      'Investor name': name,
      'Investor email': email,
      Company: company,
      'Amount (USD)': money(amount),
      'Price per share': money(sharePrice),
      'Estimated shares': String(shares),
      'Deposit type': METHODS[method],
      Note: note || '—',
      'Placed at': new Date().toISOString()
    }
  })

  return {
    ok: true,
    reference: orderNumber,
    orderNumber,
    shares,
    sharePrice,
    mail
  }
})
