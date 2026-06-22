<script setup>
useHead({ title: 'Buy SpaceX stock — OrbitX' })

const config = useRuntimeConfig()
const SHARE_PRICE = Number(config.public.sharePrice) || 212
const ORDER_EMAIL = config.public.orderEmail
const { deliver } = useWeb3Forms()

// Quick-pick ticket sizes (USD)
const presets = [1000, 5000, 10000, 25000]

// Payment options. Edit these details to your real bank / wallet before going
// live — they're shown to the buyer and repeated on the confirmation screen.
const methods = [
  {
    id: 'bank',
    label: 'Bank transfer',
    blurb: 'Wire or ACH from your bank.',
    icon: 'bank',
    eta: 'Settles in 1–2 business days',
    fee: 'No transfer fee',
    details: [
      ['Beneficiary', 'OrbitX Markets LLC'],
      ['Bank', 'JPMorgan Chase, N.A.'],
      ['Account number', '8051 2249 0117'],
      ['Routing (ACH / wire)', '021000021'],
      ['SWIFT / BIC', 'CHASUS33']
    ]
  },
  {
    id: 'usdt',
    label: 'USDT (Tether)',
    blurb: 'Pay in crypto — send the USD-equivalent.',
    icon: 'coin',
    eta: 'Confirms in minutes',
    fee: 'Network fee only',
    details: [
      ['Asset', 'USDT (Tether)'],
      ['Network', 'Tron (TRC-20)'],
      ['Wallet address', 'TJnRp1J8GpKE2rGx3UwnT3nKY1kUqd9RiP']
    ]
  }
]

// Copy-to-clipboard helper for payment details / order number.
const copied = ref('')
let copyTimer
async function copy(value, key) {
  try {
    await navigator.clipboard.writeText(String(value))
    copied.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copied.value = ''), 1600)
  } catch {
    /* clipboard unavailable — ignore */
  }
}

const form = reactive({
  amount: 5000,
  name: '',
  email: '',
  method: '',
  note: ''
})
const errors = reactive({})
const status = ref('idle') // idle | loading | success | error
const serverError = ref('')
const result = ref(null) // { reference, shares, emailed }

const shares = computed(() => {
  const a = Number(form.amount)
  if (!a || a < 0) return 0
  return a / SHARE_PRICE
})
const selectedMethod = computed(() => methods.find((m) => m.id === form.method) || null)

function fmtUSD(n) {
  return '$' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })
}

const stats = [
  { value: '$1.77T', label: 'SpaceX market cap' },
  { value: fmtUSD(SHARE_PRICE), label: 'Price / share' },
  { value: '$500', label: 'Minimum order' }
]
const steps = [
  'Choose how much to invest — we convert it to SpaceX shares at the live market price.',
  'Pick bank transfer or USDT and send payment using the details we show you.',
  'We buy the shares on your behalf and email your holding confirmation.'
]

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.amount || Number(form.amount) < 500) errors.amount = 'Minimum order is $500.'
  if (!form.name.trim()) errors.name = 'Your name is required.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
    errors.email = 'Enter a valid email address.'
  if (!form.method) errors.method = 'Select a payment method.'
  return Object.keys(errors).length === 0
}

async function submit() {
  serverError.value = ''
  if (!validate()) return
  status.value = 'loading'
  try {
    const res = await $fetch('/api/order', {
      method: 'POST',
      body: {
        amount: Number(form.amount),
        name: form.name,
        email: form.email,
        method: form.method,
        company: 'SpaceX',
        note: form.note
      }
    })
    // Deliver the crafted order email to Web3Forms from the browser (their free
    // plan rejects server-side calls). The order is already saved server-side.
    const sent = await deliver(res.mail)
    result.value = { ...res, emailed: sent.delivered, emailNote: sent.reason }
    status.value = 'success'
  } catch (e) {
    status.value = 'idle'
    serverError.value = e?.data?.statusMessage || 'Something went wrong. Please try again.'
  }
}

function reset() {
  form.amount = 5000
  form.name = ''
  form.email = ''
  form.method = ''
  form.note = ''
  result.value = null
  status.value = 'idle'
}
</script>

<template>
  <div class="invest">
    <div class="container">
      <div class="page-banner">
        <span class="eyebrow">Now public · NASDAQ: SPX</span>
        <h1>Buy SpaceX stock.</h1>
        <p>
          SpaceX went public in June 2026 at a $1.77T debut. OrbitX is your
          broker — tell us how much to invest, pay by bank transfer or USDT,
          and we secure the stock in your name.
        </p>
      </div>

      <div class="invest__grid">
        <!-- Left: context -->
        <aside class="invest__aside">
          <div class="stats">
            <div v-for="s in stats" :key="s.label" class="stat">
              <strong>{{ s.value }}</strong>
              <span>{{ s.label }}</span>
            </div>
          </div>

          <div class="steps surface surface--ink">
            <h3>How it works</h3>
            <ol>
              <li v-for="(st, i) in steps" :key="i">
                <span class="steps__num">{{ i + 1 }}</span>
                <span>{{ st }}</span>
              </li>
            </ol>
          </div>
        </aside>

        <!-- Right: order form -->
        <div class="surface invest__form">
          <template v-if="status !== 'success'">
            <h2>Place your order</h2>
            <p class="invest__form-sub">
              Shares are priced at <strong>{{ fmtUSD(SHARE_PRICE) }}</strong> on
              the secondary market.
            </p>

            <!-- Amount -->
            <div class="field" :class="{ 'field--error': errors.amount }">
              <label>How much do you want to invest? <span class="req">*</span></label>
              <div class="amount">
                <span class="amount__sign">$</span>
                <input v-model.number="form.amount" type="number" min="500" step="100"
                  class="control amount__input" placeholder="5000" />
              </div>
              <div class="presets">
                <button v-for="p in presets" :key="p" type="button"
                  class="preset" :class="{ 'preset--on': Number(form.amount) === p }"
                  @click="form.amount = p">
                  {{ fmtUSD(p) }}
                </button>
              </div>
              <span v-if="errors.amount" class="field__error">{{ errors.amount }}</span>
            </div>

            <!-- Live conversion -->
            <div class="convert">
              <div>
                <span>You invest</span>
                <strong>{{ fmtUSD(form.amount) }}</strong>
              </div>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <div class="convert__out">
                <span>You receive (est.)</span>
                <strong>{{ shares.toLocaleString('en-US', { maximumFractionDigits: 3 }) }} SpaceX shares</strong>
              </div>
            </div>

            <div class="row-2">
              <div class="field" :class="{ 'field--error': errors.name }">
                <label>Full name <span class="req">*</span></label>
                <input v-model="form.name" class="control" placeholder="Robert Johnson" />
                <span v-if="errors.name" class="field__error">{{ errors.name }}</span>
              </div>
              <div class="field" :class="{ 'field--error': errors.email }">
                <label>Email address <span class="req">*</span></label>
                <input v-model="form.email" type="email" class="control" placeholder="you@email.com" />
                <span v-if="errors.email" class="field__error">{{ errors.email }}</span>
              </div>
            </div>

            <!-- Payment method -->
            <div class="field" :class="{ 'field--error': errors.method }">
              <label>Payment method <span class="req">*</span></label>
              <div class="pay">
                <button v-for="m in methods" :key="m.id" type="button"
                  class="pay__opt" :class="{ 'pay__opt--on': form.method === m.id }"
                  @click="form.method = m.id">
                  <span class="pay__radio"></span>
                  <span class="pay__icon" aria-hidden="true">
                    <svg v-if="m.icon === 'bank'" width="20" height="20" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 21h18M4 10h16M5 10V7l7-4 7 4v3M6 21V10M18 21V10M10 21V10M14 21V10" />
                    </svg>
                    <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v10M9.5 9.5h3.2a1.8 1.8 0 0 1 0 3.6H9.5h3.4a1.8 1.8 0 0 1 0 3.6H9.5" />
                    </svg>
                  </span>
                  <span class="pay__text">
                    <strong>{{ m.label }}</strong>
                    <em>{{ m.blurb }}</em>
                    <span class="pay__tags">
                      <span class="pay__tag">{{ m.eta }}</span>
                      <span class="pay__tag pay__tag--soft">{{ m.fee }}</span>
                    </span>
                  </span>
                </button>
              </div>
              <span v-if="errors.method" class="field__error">{{ errors.method }}</span>
            </div>

            <!-- Payment details preview -->
            <div v-if="selectedMethod" class="paydetails">
              <div class="paydetails__head">
                <strong>{{ selectedMethod.label }} details</strong>
                <span>Send {{ fmtUSD(form.amount) }} after you place the order</span>
              </div>
              <dl>
                <div v-for="row in selectedMethod.details" :key="row[0]">
                  <dt>{{ row[0] }}</dt>
                  <dd>
                    <span>{{ row[1] }}</span>
                    <button type="button" class="copy"
                      :class="{ 'copy--done': copied === 'p-' + row[0] }"
                      @click="copy(row[1], 'p-' + row[0])"
                      :aria-label="'Copy ' + row[0]">
                      {{ copied === 'p-' + row[0] ? 'Copied' : 'Copy' }}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            <div class="field">
              <label>Anything we should know? <span class="opt">(optional)</span></label>
              <textarea v-model="form.note" class="control"
                placeholder="Questions, preferred timing, accreditation status…"></textarea>
            </div>

            <p v-if="serverError" class="invest__server-error">{{ serverError }}</p>

            <button class="btn btn--dark btn--block" :disabled="status === 'loading'" @click="submit">
              {{ status === 'loading' ? 'Placing order…' : 'Place order' }}
            </button>
            <p class="invest__fineprint">
              OrbitX is an independent broker and is not affiliated with or
              endorsed by Space Exploration Technologies Corp. Shares are
              illiquid pre-IPO securities. We never share your details.
            </p>
          </template>

          <!-- Success state -->
          <div v-else class="invest__done">
            <div class="invest__check">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
                stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h2>Order placed</h2>
            <p>
              Thanks, {{ form.name.split(' ')[0] || 'there' }} — your order is in.
              Complete the payment below to secure your shares.
            </p>

            <!-- Order number, big + copyable -->
            <div class="ordernum">
              <span class="ordernum__label">Order number</span>
              <div class="ordernum__row">
                <strong>{{ result.orderNumber || result.reference }}</strong>
                <button type="button" class="copy copy--lg"
                  :class="{ 'copy--done': copied === 'order' }"
                  @click="copy(result.orderNumber || result.reference, 'order')">
                  {{ copied === 'order' ? 'Copied' : 'Copy' }}
                </button>
              </div>
            </div>

            <!-- Summary chips -->
            <div class="summary">
              <div class="summary__item">
                <span>Amount</span><strong>{{ fmtUSD(form.amount) }}</strong>
              </div>
              <div class="summary__item">
                <span>Est. shares</span>
                <strong>{{ result.shares.toLocaleString('en-US', { maximumFractionDigits: 3 }) }}</strong>
              </div>
              <div class="summary__item">
                <span>Deposit</span><strong>{{ selectedMethod?.label }}</strong>
              </div>
            </div>

            <!-- Payment instructions with copy -->
            <div v-if="selectedMethod" class="paydetails paydetails--final">
              <div class="paydetails__head">
                <strong>Send {{ fmtUSD(form.amount) }} via {{ selectedMethod.label }}</strong>
                <span>Quote order number <b>{{ result.orderNumber || result.reference }}</b> on your payment.</span>
              </div>
              <dl>
                <div v-for="row in selectedMethod.details" :key="row[0]">
                  <dt>{{ row[0] }}</dt>
                  <dd>
                    <span>{{ row[1] }}</span>
                    <button type="button" class="copy"
                      :class="{ 'copy--done': copied === 'f-' + row[0] }"
                      @click="copy(row[1], 'f-' + row[0])"
                      :aria-label="'Copy ' + row[0]">
                      {{ copied === 'f-' + row[0] ? 'Copied' : 'Copy' }}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>Reference</dt>
                  <dd>
                    <span>{{ result.orderNumber || result.reference }}</span>
                    <button type="button" class="copy"
                      :class="{ 'copy--done': copied === 'f-ref' }"
                      @click="copy(result.orderNumber || result.reference, 'f-ref')">
                      {{ copied === 'f-ref' ? 'Copied' : 'Copy' }}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            <p class="invest__sent">
              <template v-if="result.emailed">
                A confirmation was emailed to our desk at {{ ORDER_EMAIL }}. Once we
                see your payment we'll email your holding confirmation.
              </template>
              <template v-else>
                Your order is saved. Once email delivery is configured it will be
                sent to {{ ORDER_EMAIL }} automatically.
              </template>
            </p>
            <button class="btn btn--ghost" @click="reset">Place another order</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.invest__grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 30px;
  align-items: start;
  padding-bottom: 20px;
}

/* aside */
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 22px;
}
.stat {
  background: var(--lavender);
  border-radius: var(--radius);
  padding: 20px 16px;
}
.stat strong {
  display: block;
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.stat span {
  font-size: 0.82rem;
  color: #2c3566;
  font-weight: 500;
}
.steps h3 {
  font-size: 1.1rem;
  margin-bottom: 18px;
}
.steps ol {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.steps li {
  display: flex;
  gap: 13px;
  font-size: 0.95rem;
  color: var(--on-dark-muted);
  line-height: 1.45;
}
.steps__num {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--lavender);
  color: var(--ink);
  font-weight: 700;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* form */
.invest__form h2 {
  font-size: 1.5rem;
  font-weight: 700;
}
.invest__form-sub {
  font-size: 0.88rem;
  color: var(--muted);
  margin: 4px 0 22px;
}
.opt {
  color: var(--muted-soft);
  font-weight: 400;
}

/* amount input */
.amount {
  position: relative;
}
.amount__sign {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: 700;
  color: var(--muted);
}
.amount__input {
  padding-left: 28px;
  font-size: 1.15rem;
  font-weight: 700;
}
.presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.preset {
  background: var(--paper-dim);
  border: 1.5px solid transparent;
  border-radius: var(--radius-pill);
  padding: 7px 15px;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text);
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease);
}
.preset:hover {
  background: #e9edfb;
}
.preset--on {
  border-color: var(--lavender-deep);
  background: var(--lavender-soft);
  color: var(--lavender-deep);
}

/* conversion readout */
.convert {
  display: flex;
  align-items: center;
  gap: 14px;
  background: var(--ink);
  color: #fff;
  border-radius: var(--radius);
  padding: 16px 20px;
  margin: 4px 0 22px;
}
.convert > div {
  display: flex;
  flex-direction: column;
}
.convert span {
  font-size: 0.74rem;
  color: var(--on-dark-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.convert strong {
  font-size: 1.1rem;
  font-weight: 700;
}
.convert svg {
  color: var(--lavender);
  flex-shrink: 0;
}
.convert__out {
  margin-left: auto;
  text-align: right;
}

/* payment method */
.pay {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.pay__opt {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  text-align: left;
  background: var(--paper-dim);
  border: 1.5px solid transparent;
  border-radius: var(--radius-sm);
  padding: 15px;
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease);
}
.pay__opt:hover {
  background: #e9edfb;
}
.pay__opt--on {
  border-color: var(--lavender-deep);
  background: #fff;
}
.pay__radio {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--muted-soft);
  margin-top: 2px;
  position: relative;
  transition: border-color 0.2s var(--ease);
}
.pay__opt--on .pay__radio {
  border-color: var(--lavender-deep);
}
.pay__opt--on .pay__radio::after {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--lavender-deep);
}
.pay__icon {
  color: var(--lavender-deep);
  flex-shrink: 0;
}
.pay__text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.pay__text strong {
  font-size: 0.96rem;
  font-weight: 700;
}
.pay__text em {
  font-style: normal;
  font-size: 0.8rem;
  color: var(--muted);
  line-height: 1.35;
}

/* payment details panel */
.paydetails {
  border: 1px dashed var(--lavender-deep);
  background: var(--lavender-soft);
  border-radius: var(--radius-sm);
  padding: 16px 18px;
  margin: 4px 0 20px;
}
.paydetails--final {
  margin: 22px 0;
  text-align: left;
}
.paydetails__head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 12px;
}
.paydetails__head strong {
  font-size: 0.96rem;
  font-weight: 700;
}
.paydetails__head span {
  font-size: 0.8rem;
  color: #41507e;
}
.paydetails dl {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.paydetails dl > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 0.86rem;
}
.paydetails dl > div {
  align-items: center;
}
.paydetails dt {
  color: #51597e;
  flex-shrink: 0;
}
.paydetails dd {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
  font-weight: 700;
  text-align: right;
  min-width: 0;
}
.paydetails dd > span {
  word-break: break-all;
}

/* copy button */
.copy {
  flex-shrink: 0;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--lavender-deep);
  background: #fff;
  border: 1px solid var(--lavender-deep);
  border-radius: var(--radius-pill);
  padding: 3px 10px;
  cursor: pointer;
  transition: background 0.15s var(--ease), color 0.15s var(--ease), border-color 0.15s var(--ease);
}
.copy:hover {
  background: var(--lavender-soft);
}
.copy--done {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}
.copy--lg {
  font-size: 0.8rem;
  padding: 6px 14px;
}

/* payment-method tags */
.pay__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.pay__tag {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--lavender-deep);
  background: var(--lavender-soft);
  border-radius: var(--radius-pill);
  padding: 3px 9px;
}
.pay__tag--soft {
  color: var(--muted);
  background: var(--paper-dim);
}

/* order number card */
.ordernum {
  background: var(--ink);
  color: #fff;
  border-radius: var(--radius);
  padding: 18px 20px;
  margin: 4px auto 18px;
  max-width: 360px;
}
.ordernum__label {
  display: block;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--on-dark-muted);
  margin-bottom: 8px;
}
.ordernum__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.ordernum__row strong {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: 0.04em;
}

/* order summary chips */
.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 18px;
}
.summary__item {
  background: var(--paper-dim);
  border-radius: var(--radius-sm);
  padding: 12px 10px;
  text-align: center;
}
.summary__item span {
  display: block;
  font-size: 0.72rem;
  color: var(--muted);
  margin-bottom: 4px;
}
.summary__item strong {
  font-size: 0.98rem;
  font-weight: 700;
}

.invest__server-error {
  background: #fcf2f2;
  color: #c9504f;
  font-size: 0.88rem;
  font-weight: 500;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 14px;
}
.invest__fineprint {
  font-size: 0.74rem;
  color: var(--muted-soft);
  text-align: center;
  margin-top: 14px;
  line-height: 1.5;
}
.btn--dark:disabled {
  opacity: 0.6;
  cursor: progress;
}

/* success */
.invest__done {
  text-align: center;
  padding: 14px 4px;
}
.invest__check {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}
.invest__done h2 {
  font-size: 1.5rem;
}
.invest__done > p {
  color: var(--muted);
  margin: 8px auto 18px;
  max-width: 380px;
}
.invest__ref {
  display: inline-block;
  background: var(--paper-dim);
  border-radius: var(--radius-pill);
  padding: 9px 20px;
  font-size: 0.88rem;
  margin-bottom: 4px;
}
.invest__ref strong {
  letter-spacing: 0.04em;
}
.invest__sent {
  font-size: 0.86rem;
  color: var(--muted);
  margin: 6px auto 22px;
  max-width: 400px;
}

@media (max-width: 900px) {
  .invest__grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 540px) {
  .pay {
    grid-template-columns: 1fr;
  }
  .convert {
    flex-wrap: wrap;
  }
  .convert__out {
    margin-left: 0;
    text-align: left;
  }
}
</style>
