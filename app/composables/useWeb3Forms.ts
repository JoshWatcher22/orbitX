/*
 * Delivers a crafted mail payload to Web3Forms FROM THE BROWSER.
 *
 * Web3Forms' free plan rejects server-side submissions (403), so the Nuxt server
 * only builds the payload (see server/utils/notify.ts) and the page calls this to
 * actually send it. The access key is public-safe and read from runtime config.
 */
export interface DeliverResult {
  delivered: boolean
  reason?: string
}

export function useWeb3Forms() {
  const config = useRuntimeConfig()
  const key = config.public.web3formsKey as string

  async function deliver(payload: Record<string, unknown>): Promise<DeliverResult> {
    if (!key) {
      return { delivered: false, reason: 'WEB3FORMS_ACCESS_KEY is not set.' }
    }
    try {
      const res = await $fetch<{ success: boolean; message?: string }>(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: { access_key: key, ...payload }
        }
      )
      if (!res?.success) {
        return { delivered: false, reason: res?.message || 'Web3Forms rejected the request.' }
      }
      return { delivered: true }
    } catch (e: any) {
      return { delivered: false, reason: e?.data?.message || 'Email service is unreachable right now.' }
    }
  }

  return { deliver, enabled: !!key }
}
