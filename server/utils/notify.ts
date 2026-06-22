/*
 * Web3Forms email payload builder (server side).
 *
 * Web3Forms' FREE plan only accepts submissions from the BROWSER — server-side
 * POSTs return "403 This method is not allowed … (Pro plan is required)". So the
 * server no longer sends the email itself. Instead it crafts the exact payload
 * here (and logs it for visibility), returns it to the page, and the browser
 * delivers it to Web3Forms via `useWeb3Forms()` (the access key is public-safe).
 *
 * The returned object is ready to POST to https://api.web3forms.com/submit once
 * the client adds its `access_key`.
 */

export interface MailPayload {
  subject: string
  from_name: string
  replyto?: string
  message: string
  [field: string]: string | number | undefined
}

export function buildMail(opts: {
  subject: string
  fromName?: string
  replyTo?: string
  fields: Record<string, string | number | undefined>
}): MailPayload {
  // Build a readable plain-text body from the fields.
  const message = Object.entries(opts.fields)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')

  // Log server-side so there's always a record, even before the client delivers.
  console.log(`\n[order] ${opts.subject}\n${message}\n`)

  return {
    subject: opts.subject,
    from_name: opts.fromName || 'OrbitX',
    replyto: opts.replyTo,
    // Web3Forms emails every extra key as a labelled field.
    ...opts.fields,
    message
  }
}
