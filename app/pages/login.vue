<script setup>
useHead({ title: 'Log in — OrbitX' })

const { login } = useAuth()
const route = useRoute()
const router = useRouter()

const form = reactive({ email: '', password: '' })
const errors = reactive({})
const status = ref('idle')
const serverError = ref('')

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
    errors.email = 'Enter a valid email address.'
  if (!form.password) errors.password = 'Enter your password.'
  return Object.keys(errors).length === 0
}

async function submit() {
  serverError.value = ''
  if (!validate()) return
  status.value = 'loading'
  try {
    await login(form.email, form.password)
    const next = typeof route.query.next === 'string' ? route.query.next : '/invest'
    await router.push(next)
  } catch (e) {
    status.value = 'error'
    serverError.value = e?.data?.statusMessage || 'Could not log you in.'
  }
}
</script>

<template>
  <div class="auth">
    <div class="container auth__wrap">
      <div class="surface auth__card">
        <span class="eyebrow">Welcome back</span>
        <h1>Log in.</h1>
        <p class="auth__sub">Pick up where you left off.</p>

        <div class="field" :class="{ 'field--error': errors.email }">
          <label>Email</label>
          <input v-model="form.email" type="email" class="control"
            placeholder="you@company.com" autocomplete="email" @keyup.enter="submit" />
          <span v-if="errors.email" class="field__error">{{ errors.email }}</span>
        </div>

        <div class="field" :class="{ 'field--error': errors.password }">
          <label>Password</label>
          <input v-model="form.password" type="password" class="control"
            placeholder="Your password" autocomplete="current-password" @keyup.enter="submit" />
          <span v-if="errors.password" class="field__error">{{ errors.password }}</span>
        </div>

        <p v-if="serverError" class="auth__server-error">{{ serverError }}</p>

        <button class="btn btn--dark btn--block"
          :disabled="status === 'loading'" @click="submit">
          {{ status === 'loading' ? 'Logging in…' : 'Log in' }}
        </button>

        <p class="auth__alt">
          New here?
          <NuxtLink to="/signup" class="auth__link">Create an account</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth__wrap {
  padding: 56px 0 80px;
  display: flex;
  justify-content: center;
}
.auth__card {
  width: 100%;
  max-width: 460px;
}
.auth__card h1 {
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-top: 14px;
}
.auth__sub {
  color: var(--muted);
  margin: 10px 0 26px;
}
.auth__server-error {
  background: #fcf2f2;
  color: #c9504f;
  font-size: 0.88rem;
  font-weight: 500;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 14px;
}
.auth__alt {
  font-size: 0.9rem;
  color: var(--muted);
  text-align: center;
  margin-top: 18px;
}
.auth__link {
  font-weight: 600;
  color: var(--ink);
  border-bottom: 1.5px solid var(--ink);
}
.btn--dark:disabled {
  opacity: 0.6;
  cursor: progress;
}
</style>
