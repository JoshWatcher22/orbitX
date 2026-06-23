/*
 * Recover from "Importing a module script failed" / "Failed to fetch
 * dynamically imported module" errors.
 *
 * These happen when the browser is holding a cached page from a PREVIOUS
 * deploy and then tries to lazy-load a route chunk whose hashed filename
 * changed in the NEW deploy (the old file 404s). The fix is simply to reload
 * so the browser fetches the fresh HTML + matching chunk hashes.
 *
 * A sessionStorage guard prevents an infinite reload loop if the chunk is
 * genuinely missing rather than just stale.
 */
const GUARD = 'orbitx:chunk-reloaded'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:chunkError', () => {
    if (sessionStorage.getItem(GUARD)) return
    sessionStorage.setItem(GUARD, '1')
    window.location.reload()
  })

  // A clean mount means the reload worked — clear the guard for next time.
  nuxtApp.hook('app:mounted', () => {
    sessionStorage.removeItem(GUARD)
  })
})
