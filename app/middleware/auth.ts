export default defineNuxtRouteMiddleware(async (to) => {
  const { user, fetchMe } = useAuth()
  if (!user.value) await fetchMe()
  if (!user.value) {
    return navigateTo('/login?next=' + encodeURIComponent(to.fullPath))
  }
})
