interface AuthUser {
  id: string
  email: string
  name: string
  role: 'investor' | 'founder'
}

interface SignupPayload {
  name: string
  email: string
  password: string
  role: 'investor' | 'founder'
}

export const useAuth = () => {
  const user = useState<AuthUser | null>('auth.user', () => null)
  const fetched = useState<boolean>('auth.fetched', () => false)

  async function fetchMe(force = false) {
    if (fetched.value && !force) return user.value
    try {
      user.value = await $fetch<AuthUser | null>('/api/auth/me')
    } catch {
      user.value = null
    }
    fetched.value = true
    return user.value
  }

  async function login(email: string, password: string) {
    user.value = await $fetch<AuthUser>('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    })
    fetched.value = true
    return user.value
  }

  async function signup(payload: SignupPayload) {
    user.value = await $fetch<AuthUser>('/api/auth/signup', {
      method: 'POST',
      body: payload
    })
    fetched.value = true
    return user.value
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' })
    user.value = null
    fetched.value = true
  }

  return { user, fetchMe, login, signup, logout }
}
