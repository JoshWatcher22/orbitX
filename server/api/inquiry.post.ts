/*
 * POST /api/inquiry
 * Receives investment inquiries from /invest.
 * Right now it validates and logs. To go live, replace the "persist" block
 * with your real integration (database insert, email via Resend/SendGrid,
 * CRM webhook, etc.).
 */
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, investorType, amount, message } = body || {}

  if (!name || !email || !investorType || !amount) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please complete all required fields.'
    })
  }

  // --- persist ---------------------------------------------------------
  // TODO: send to a database / email service / CRM here.
  console.log('[inquiry]', {
    name,
    email,
    investorType,
    amount,
    message,
    receivedAt: new Date().toISOString()
  })
  // ---------------------------------------------------------------------

  const reference = 'INV-' + Date.now().toString(36).toUpperCase()
  return {
    ok: true,
    reference,
    message: 'Your investment inquiry was received.'
  }
})
