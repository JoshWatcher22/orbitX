<script setup>
useHead({ title: 'Sign up — OrbitX' })

const { signup } = useAuth()
const route = useRoute()
const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  password: '',
  role: 'investor'
})
const errors = reactive({})
const status = ref('idle')
const serverError = ref('')

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Your name is required.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
    errors.email = 'Enter a valid email address.'
  if (form.password.length < 8)
    errors.password = 'At least 8 characters.'
  return Object.keys(errors).length === 0
}

async function submit() {
  serverError.value = ''
  if (!validate()) return
  status.value = 'loading'
  try {
    await signup({ ...form })
    const next = typeof route.query.next === 'string' ? route.query.next : '/invest'
    await router.push(next)
  } catch (e) {
    status.value = 'error'
    serverError.value = e?.data?.statusMessage || 'Could not create your account.'
  }
}
</script>

<template>
  <div class="auth">
    <div class="container auth__wrap">
      <div class="surface auth__card">
        <span class="eyebrow">Create account</span>
        <h1>Join OrbitX.</h1>
        <p class="auth__sub">
          One account to buy SpaceX stock and track your orders.
        </p>

        <div class="field" :class="{ 'field--error': errors.name }">
          <label>Full name <span class="req">*</span></label>
          <input v-model="form.name" class="control" placeholder="Jane Doe" autocomplete="name" />
          <span v-if="errors.name" class="field__error">{{ errors.name }}</span>
        </div>

        <div class="field" :class="{ 'field--error': errors.email }">
          <label>Email <span class="req">*</span></label>
          <input v-model="form.email" type="email" class="control"
            placeholder="you@company.com" autocomplete="email" />
          <span v-if="errors.email" class="field__error">{{ errors.email }}</span>
        </div>

        <div class="field" :class="{ 'field--error': errors.password }">
          <label>Password <span class="req">*</span></label>
          <input v-model="form.password" type="password" class="control"
            placeholder="At least 8 characters" autocomplete="new-password" />
          <span v-if="errors.password" class="field__error">{{ errors.password }}</span>
        </div>

        <p v-if="serverError" class="auth__server-error">{{ serverError }}</p>

        <button class="btn btn--dark btn--block"
          :disabled="status === 'loading'" @click="submit">
          {{ status === 'loading' ? 'Creating account…' : 'Create account' }}
        </button>

        <p class="auth__alt">
          Already have an account?
          <NuxtLink to="/login" class="auth__link">Log in</NuxtLink>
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
  max-width: 480px;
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

/* role toggle */
.role-toggle {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 22px;
}
.role {
  text-align: left;
  border: 1.5px solid var(--line);
  border-radius: var(--radius);
  padding: 14px 14px;
  background: #fff;
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease);
}
.role strong {
  display: block;
  font-size: 0.98rem;
  font-weight: 700;
  margin-bottom: 4px;
}
.role span {
  font-size: 0.78rem;
  color: var(--muted);
  line-height: 1.35;
}
.role--active {
  border-color: var(--ink);
  background: var(--paper-dim);
}
@media (max-width: 480px) {
  .role-toggle {
    grid-template-columns: 1fr;
  }
}
</style>
