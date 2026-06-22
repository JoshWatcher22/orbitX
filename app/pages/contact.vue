<script setup>
const config = useRuntimeConfig()
useHead({ title: 'Contact — OrbitX' })
const { deliver } = useWeb3Forms()

const topics = [
  'General inquiry',
  'Buying SpaceX shares',
  'Payment / bank transfer',
  'Large / syndicate order',
  'Press & media'
]

const form = reactive({ name: '', email: '', topic: 'General inquiry', message: '' })
const errors = reactive({})
const status = ref('idle')
const serverError = ref('')

const channels = [
  {
    label: 'Email the desk',
    value: config.public.orderEmail,
    sub: 'We reply within one business day.'
  },
  {
    label: 'Ready to buy?',
    value: 'Place an order',
    sub: 'Skip the form — go straight to checkout.'
  }
]

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Your name is required.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
    errors.email = 'Enter a valid email address.'
  if (form.message.trim().length < 10)
    errors.message = 'Tell us a little more (10+ characters).'
  return Object.keys(errors).length === 0
}

async function submit() {
  serverError.value = ''
  if (!validate()) return
  status.value = 'loading'
  try {
    const res = await $fetch('/api/contact', { method: 'POST', body: { ...form } })
    // Web3Forms' free plan only accepts browser-side submissions.
    await deliver(res.mail)
    status.value = 'success'
  } catch (e) {
    status.value = 'error'
    serverError.value = e?.data?.statusMessage || 'Something went wrong. Please try again.'
  }
}

function reset() {
  form.name = ''
  form.email = ''
  form.topic = 'General inquiry'
  form.message = ''
  status.value = 'idle'
}
</script>

<template>
  <div class="contact">
    <div class="container">
      <div class="page-banner">
        <span class="eyebrow">Get in touch</span>
        <h1>Let’s talk SpaceX.</h1>
        <p>
          Questions about buying SpaceX shares, payments, or a large order?
          Our desk is one message away.
        </p>
      </div>

      <div class="contact__grid">
        <!-- Left: channels -->
        <aside class="contact__aside">
          <div v-for="c in channels" :key="c.label" class="channel">
            <span class="channel__label">{{ c.label }}</span>
            <strong class="channel__value">{{ c.value }}</strong>
            <span class="channel__sub">{{ c.sub }}</span>
          </div>

          <div class="contact__cta surface surface--ink">
            <h3>Ready to buy?</h3>
            <p>Skip the form and place your SpaceX order directly.</p>
            <NuxtLink to="/invest" class="btn btn--lavender">Buy SpaceX</NuxtLink>
          </div>
        </aside>

        <!-- Right: form -->
        <div class="surface contact__form">
          <template v-if="status !== 'success'">
            <h2>Send a message</h2>
            <p class="contact__form-sub">
              Fields marked <span class="req">*</span> are required.
            </p>

            <div class="row-2">
              <div class="field" :class="{ 'field--error': errors.name }">
                <label>Name <span class="req">*</span></label>
                <input v-model="form.name" class="control" placeholder="Jane Doe" />
                <span v-if="errors.name" class="field__error">{{ errors.name }}</span>
              </div>
              <div class="field" :class="{ 'field--error': errors.email }">
                <label>Email <span class="req">*</span></label>
                <input v-model="form.email" type="email" class="control" placeholder="you@email.com" />
                <span v-if="errors.email" class="field__error">{{ errors.email }}</span>
              </div>
            </div>

            <div class="field">
              <label>What’s this about?</label>
              <select v-model="form.topic" class="control">
                <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>

            <div class="field" :class="{ 'field--error': errors.message }">
              <label>Message <span class="req">*</span></label>
              <textarea v-model="form.message" class="control"
                placeholder="Tell us how we can help…"></textarea>
              <span v-if="errors.message" class="field__error">{{ errors.message }}</span>
            </div>

            <p v-if="serverError" class="contact__server-error">{{ serverError }}</p>

            <button class="btn btn--dark btn--block" :disabled="status === 'loading'" @click="submit">
              {{ status === 'loading' ? 'Sending…' : 'Send message' }}
            </button>
          </template>

          <div v-else class="contact__done">
            <div class="contact__check">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
                stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h2>Message sent</h2>
            <p>
              Thanks, {{ form.name.split(' ')[0] || 'there' }}. We’ll get back to
              you within one business day.
            </p>
            <button class="btn btn--ghost" @click="reset">Send another</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact__grid {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 30px;
  align-items: start;
  padding-bottom: 20px;
}

/* channels */
.channel {
  display: flex;
  flex-direction: column;
  padding: 20px 0;
  border-bottom: 1px solid var(--line);
}
.channel:first-child {
  padding-top: 0;
}
.channel__label {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lavender-deep);
}
.channel__value {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 6px 0 4px;
  letter-spacing: -0.01em;
}
.channel__sub {
  font-size: 0.88rem;
  color: var(--muted);
}
.contact__cta {
  margin-top: 24px;
  padding: 26px;
}
.contact__cta h3 {
  font-size: 1.2rem;
}
.contact__cta p {
  color: var(--on-dark-muted);
  font-size: 0.92rem;
  margin: 8px 0 18px;
}

/* form */
.contact__form h2 {
  font-size: 1.5rem;
  font-weight: 700;
}
.contact__form-sub {
  font-size: 0.88rem;
  color: var(--muted);
  margin: 4px 0 22px;
}
.contact__server-error {
  background: #fcf2f2;
  color: #c9504f;
  font-size: 0.88rem;
  font-weight: 500;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 14px;
}
.btn--dark:disabled {
  opacity: 0.6;
  cursor: progress;
}
.contact__done {
  text-align: center;
  padding: 26px 6px;
}
.contact__check {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}
.contact__done h2 {
  font-size: 1.5rem;
}
.contact__done p {
  color: var(--muted);
  margin: 8px auto 22px;
  max-width: 340px;
}

@media (max-width: 900px) {
  .contact__grid {
    grid-template-columns: 1fr;
  }
}
</style>
