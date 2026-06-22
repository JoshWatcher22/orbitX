<script setup>
definePageMeta({ middleware: 'auth' })

const route = useRoute()
const { user } = useAuth()

const { data: startup, refresh } = await useFetch(`/api/startups/${route.params.id}`, {
  key: `startup-${route.params.id}`
})

if (!startup.value) {
  throw createError({ statusCode: 404, statusMessage: 'Startup not found.' })
}

useHead({ title: `${startup.value.name} — OrbitX` })

const config = useRuntimeConfig()
const SHARE_PRICE = Number(config.public.sharePrice) || 212
const { deliver } = useWeb3Forms()

// Payment options shown in the buy modal (mirror the /invest page).
const payMethods = [
  {
    id: 'bank',
    label: 'Bank transfer',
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
    label: 'USDT (crypto)',
    details: [
      ['Asset', 'USDT (Tether)'],
      ['Network', 'Tron (TRC-20)'],
      ['Wallet address', 'TJnRp1J8GpKE2rGx3UwnT3nKY1kUqd9RiP']
    ]
  }
]
const payMethod = ref('')
const selectedPay = computed(() => payMethods.find((m) => m.id === payMethod.value) || null)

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

function fmtMoney(n) {
  if (n >= 1_000_000_000) return '$' + (n / 1_000_000_000).toFixed(2) + 'B'
  if (n >= 1_000_000) return '$' + (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return '$' + (n / 1_000).toFixed(0) + 'K'
  return '$' + n.toLocaleString()
}

const liking = ref(false)
async function toggleLike() {
  if (liking.value) return
  liking.value = true
  try {
    const res = await $fetch(`/api/startups/${route.params.id}/like`, { method: 'POST' })
    startup.value.liked = res.liked
    startup.value.totals.likes = res.totalLikes
  } finally {
    liking.value = false
  }
}

// invest modal
const showInvest = ref(false)
const investAmount = ref(0)
const investError = ref('')
const investStatus = ref('idle') // idle | loading | success
const investRef = ref('')
const investNext = ref([])

function openInvest() {
  investAmount.value = startup.value.minTicket
  payMethod.value = ''
  investError.value = ''
  investStatus.value = 'idle'
  showInvest.value = true
}

const investShares = computed(() => {
  const a = Number(investAmount.value)
  return a > 0 ? a / SHARE_PRICE : 0
})

async function submitInvest() {
  investError.value = ''
  if (!payMethod.value) {
    investError.value = 'Select a payment method.'
    return
  }
  investStatus.value = 'loading'
  try {
    const res = await $fetch('/api/order', {
      method: 'POST',
      body: {
        amount: Number(investAmount.value),
        name: user.value?.name,
        email: user.value?.email,
        method: payMethod.value,
        company: startup.value.name
      }
    })
    // Web3Forms' free plan only accepts browser-side submissions.
    await deliver(res.mail)
    investRef.value = res.orderNumber || res.reference
    investStatus.value = 'success'
    await refresh()
  } catch (e) {
    investStatus.value = 'idle'
    investError.value = e?.data?.statusMessage || 'Something went wrong.'
  }
}

const progress = computed(() => {
  if (!startup.value) return 0
  return Math.min(100, (startup.value.raised / startup.value.raising) * 100)
})
</script>

<template>
  <div v-if="startup" class="deal">
    <div class="container">
      <NuxtLink to="/startups" class="deal__back">← Back to deals</NuxtLink>

      <div class="deal__grid">
        <!-- Main -->
        <article class="deal__main">
          <header class="deal__head">
            <div class="deal__logo" :style="{ background: startup.accent }">{{ startup.logo }}</div>
            <div class="deal__title">
              <h1>
                {{ startup.name }}
                <span v-if="startup.realWorld" class="chip">Verified</span>
              </h1>
              <p>{{ startup.tagline }}</p>
              <ul class="deal__meta">
                <li>{{ startup.sector }}</li>
                <li>{{ startup.stage }}</li>
                <li>{{ startup.location }}</li>
                <li>Founded {{ startup.founded }}</li>
                <li>{{ startup.team }} on team</li>
              </ul>
            </div>
            <button class="like-lg" :class="{ 'like-lg--on': startup.liked }"
              type="button" @click="toggleLike">
              <svg width="20" height="20" viewBox="0 0 24 24"
                :fill="startup.liked ? '#e0457b' : 'none'"
                stroke="#e0457b" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.65-9.5 9-9.5 9Z" />
              </svg>
              <span>{{ startup.totals.likes }}</span>
            </button>
          </header>

          <section class="block">
            <h2>About</h2>
            <p class="block__body">{{ startup.description }}</p>
          </section>

          <section class="block">
            <h2>Why this round</h2>
            <ul class="hl">
              <li v-for="h in startup.highlights" :key="h">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{{ h }}</span>
              </li>
            </ul>
          </section>

          <section class="block">
            <h2>Traction</h2>
            <div class="metrics">
              <div v-for="m in startup.metrics" :key="m.label" class="metric">
                <strong>{{ m.value }}</strong>
                <span>{{ m.label }}</span>
              </div>
            </div>
          </section>

          <section class="block">
            <h2>Use of funds</h2>
            <div class="uof">
              <div v-for="u in startup.useOfFunds" :key="u.label" class="uof__row">
                <div class="uof__label">
                  <span>{{ u.label }}</span>
                  <strong>{{ u.pct }}%</strong>
                </div>
                <div class="uof__bar"><div class="uof__fill" :style="{ width: u.pct + '%' }"></div></div>
              </div>
            </div>
          </section>

          <section class="block">
            <h2>Founder</h2>
            <div class="founder">
              <div class="founder__av">{{ startup.founder.name.split(' ').map(p => p[0]).slice(0, 2).join('') }}</div>
              <div>
                <strong>{{ startup.founder.name }}</strong>
                <span>{{ startup.founder.role }}</span>
                <p>{{ startup.founder.bio }}</p>
              </div>
            </div>
          </section>
        </article>

        <!-- Sidebar -->
        <aside class="deal__side">
          <div class="surface side__card">
            <div class="side__row">
              <strong>{{ fmtMoney(startup.raising) }}</strong>
              <span>round size</span>
            </div>
            <div class="side__bar">
              <div class="side__bar-fill" :style="{ width: progress + '%' }"></div>
            </div>
            <div class="side__bar-meta">
              <span>{{ fmtMoney(startup.raised) }} committed</span>
              <span>{{ progress.toFixed(0) }}%</span>
            </div>

            <div class="side__split">
              <div>
                <strong>{{ fmtMoney(startup.valuation) }}</strong>
                <span>valuation</span>
              </div>
              <div>
                <strong>{{ fmtMoney(startup.minTicket) }}</strong>
                <span>min ticket</span>
              </div>
            </div>

            <dl class="side__list">
              <div><dt>Instrument</dt><dd>{{ startup.instrument }}</dd></div>
              <div><dt>Closes</dt><dd>{{ new Date(startup.closingDate).toLocaleDateString() }}</dd></div>
              <div><dt>Interested investors</dt><dd>{{ startup.totals.interestedInvestors }}</dd></div>
              <div v-if="startup.committedByMe > 0">
                <dt>Your commitment</dt>
                <dd>{{ fmtMoney(startup.committedByMe) }}</dd>
              </div>
            </dl>

            <button class="btn btn--dark btn--block" @click="openInvest">
              Buy {{ startup.name }} shares
            </button>

            <p class="side__fine">
              OrbitX is an independent broker, not affiliated with {{ startup.name }}.
              We confirm your payment before securing the shares in your name.
            </p>
          </div>
        </aside>
      </div>
    </div>

    <!-- Invest modal -->
    <Teleport to="body">
      <div v-if="showInvest" class="modal" role="dialog" aria-modal="true" @click.self="showInvest = false">
        <div class="modal__card">
          <button class="modal__close" type="button" @click="showInvest = false" aria-label="Close">×</button>

          <template v-if="investStatus !== 'success'">
            <h3>Buy {{ startup.name }} shares</h3>
            <p class="modal__sub">
              Minimum order <strong>{{ fmtMoney(startup.minTicket) }}</strong>.
              Priced at {{ fmtMoney(SHARE_PRICE) }} / share.
            </p>

            <div class="field">
              <label>Amount (USD)</label>
              <input v-model.number="investAmount" type="number"
                :min="startup.minTicket" class="control" />
              <span class="modal__est">
                ≈ {{ investShares.toLocaleString('en-US', { maximumFractionDigits: 3 }) }} shares
              </span>
            </div>

            <div class="field">
              <label>Payment method</label>
              <div class="paypick">
                <button v-for="m in payMethods" :key="m.id" type="button"
                  class="paypick__opt" :class="{ 'paypick__opt--on': payMethod === m.id }"
                  @click="payMethod = m.id">
                  {{ m.label }}
                </button>
              </div>
            </div>

            <div v-if="selectedPay" class="modal__pay">
              <strong>Send {{ fmtMoney(investAmount) }} via {{ selectedPay.label }}</strong>
              <dl>
                <div v-for="row in selectedPay.details" :key="row[0]">
                  <dt>{{ row[0] }}</dt>
                  <dd>
                    <span>{{ row[1] }}</span>
                    <button type="button" class="copy"
                      :class="{ 'copy--done': copied === 'm-' + row[0] }"
                      @click="copy(row[1], 'm-' + row[0])">
                      {{ copied === 'm-' + row[0] ? '✓' : 'Copy' }}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            <p v-if="investError" class="auth__server-error">{{ investError }}</p>

            <button class="btn btn--dark btn--block"
              :disabled="investStatus === 'loading'" @click="submitInvest">
              {{ investStatus === 'loading' ? 'Placing order…' : 'Place order' }}
            </button>
          </template>

          <template v-else>
            <div class="check">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h3>Order placed</h3>
            <p class="modal__sub">
              Order number <strong>{{ investRef }}</strong>. Now send
              <strong>{{ fmtMoney(investAmount) }}</strong> via
              {{ selectedPay?.label }}, quoting your order number.
            </p>
            <div v-if="selectedPay" class="modal__pay modal__pay--final">
              <dl>
                <div v-for="row in selectedPay.details" :key="row[0]">
                  <dt>{{ row[0] }}</dt>
                  <dd>
                    <span>{{ row[1] }}</span>
                    <button type="button" class="copy"
                      :class="{ 'copy--done': copied === 'fm-' + row[0] }"
                      @click="copy(row[1], 'fm-' + row[0])">
                      {{ copied === 'fm-' + row[0] ? '✓' : 'Copy' }}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>Order number</dt>
                  <dd>
                    <span>{{ investRef }}</span>
                    <button type="button" class="copy"
                      :class="{ 'copy--done': copied === 'fm-ref' }"
                      @click="copy(investRef, 'fm-ref')">
                      {{ copied === 'fm-ref' ? '✓' : 'Copy' }}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>
            <button class="btn btn--ghost btn--block" @click="showInvest = false">Close</button>
          </template>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.deal {
  padding: 28px 0 80px;
}
.deal__back {
  display: inline-block;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--muted);
  margin-bottom: 22px;
}
.deal__back:hover {
  color: var(--ink);
}

.deal__grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 36px;
  align-items: start;
}
@media (max-width: 960px) {
  .deal__grid {
    grid-template-columns: 1fr;
  }
}

/* main column */
.deal__head {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 28px;
}
.deal__logo {
  width: 64px;
  height: 64px;
  border-radius: 18px;
  color: #fff;
  font-weight: 800;
  font-size: 1.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.deal__title {
  flex: 1;
  min-width: 0;
}
.deal__title h1 {
  font-size: clamp(1.8rem, 3.4vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.deal__title > p {
  font-size: 1.05rem;
  color: var(--muted);
  margin-top: 6px;
}
.chip {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lavender-deep);
  background: var(--lavender);
  padding: 4px 10px;
  border-radius: var(--radius-pill);
}
.deal__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 22px;
  margin-top: 14px;
  font-size: 0.86rem;
  color: var(--muted);
}
.deal__meta li {
  position: relative;
}
.deal__meta li + li::before {
  content: '·';
  position: absolute;
  left: -14px;
  color: var(--muted-soft);
}

.like-lg {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--paper-dim);
  border-radius: var(--radius-pill);
  padding: 10px 16px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ink);
  flex-shrink: 0;
}
.like-lg:hover {
  background: #ecebf4;
}
.like-lg--on {
  background: #fde6ec;
}

.block {
  margin-bottom: 36px;
}
.block h2 {
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 14px;
}
.block__body {
  font-size: 1.02rem;
  line-height: 1.6;
}

.hl {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.hl li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 1rem;
}
.hl svg {
  color: var(--lavender-deep);
  flex-shrink: 0;
  margin-top: 4px;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.metric {
  background: var(--paper-dim);
  border-radius: var(--radius);
  padding: 20px;
}
.metric strong {
  display: block;
  font-size: 1.55rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.metric span {
  font-size: 0.8rem;
  color: var(--muted);
}
@media (max-width: 600px) {
  .metrics {
    grid-template-columns: 1fr 1fr;
  }
}

/* use of funds */
.uof {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.uof__label {
  display: flex;
  justify-content: space-between;
  font-size: 0.92rem;
  margin-bottom: 6px;
}
.uof__label strong {
  font-weight: 700;
}
.uof__bar {
  width: 100%;
  height: 8px;
  background: var(--paper-dim);
  border-radius: 999px;
  overflow: hidden;
}
.uof__fill {
  height: 100%;
  background: var(--ink);
  border-radius: inherit;
}

/* founder */
.founder {
  display: flex;
  gap: 16px;
  background: var(--paper-dim);
  border-radius: var(--radius);
  padding: 20px;
}
.founder__av {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--ink);
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.founder strong {
  display: block;
  font-size: 1.02rem;
  font-weight: 700;
}
.founder span {
  font-size: 0.82rem;
  color: var(--muted);
}
.founder p {
  margin-top: 8px;
  font-size: 0.94rem;
  color: var(--text);
}

/* sidebar */
.side__card {
  position: sticky;
  top: 100px;
  padding: 26px;
}
.side__row strong {
  display: block;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.side__row span {
  font-size: 0.82rem;
  color: var(--muted);
}
.side__bar {
  width: 100%;
  height: 8px;
  background: var(--paper-dim);
  border-radius: 999px;
  overflow: hidden;
  margin: 14px 0 6px;
}
.side__bar-fill {
  height: 100%;
  background: var(--lavender-deep);
}
.side__bar-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 18px;
}
.side__split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  margin-bottom: 16px;
}
.side__split strong {
  display: block;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.side__split span {
  font-size: 0.76rem;
  color: var(--muted);
}
.side__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}
.side__list > div {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
}
.side__list dt {
  color: var(--muted);
}
.side__list dd {
  font-weight: 600;
  text-align: right;
}
.side__note {
  background: var(--paper-dim);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
  font-size: 0.85rem;
  color: var(--muted);
  text-align: center;
}
.side__fine {
  font-size: 0.72rem;
  color: var(--muted-soft);
  margin-top: 12px;
  text-align: center;
  line-height: 1.5;
}

/* modal */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(20, 18, 36, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 22px;
  z-index: 100;
  backdrop-filter: blur(4px);
}
.modal__card {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 32px;
  width: 100%;
  max-width: 440px;
  max-height: calc(100vh - 44px);
  overflow-y: auto;
  position: relative;
  text-align: center;
}
@media (max-width: 480px) {
  .modal {
    padding: 12px;
    align-items: flex-end;
  }
  .modal__card {
    padding: 24px 20px;
    max-height: calc(100vh - 24px);
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }
}
.modal__close {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 1.6rem;
  color: var(--muted);
  line-height: 1;
}
.modal__card h3 {
  font-size: 1.4rem;
  font-weight: 700;
}
.modal__sub {
  color: var(--muted);
  margin: 10px 0 18px;
}
.modal__sub strong {
  color: var(--ink);
}
.check {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 18px;
}
.next {
  text-align: left;
  list-style: decimal inside;
  font-size: 0.92rem;
  color: var(--text);
  line-height: 1.6;
  margin: 0 0 22px;
  background: var(--paper-dim);
  padding: 16px 18px;
  border-radius: var(--radius-sm);
}
.next li + li {
  margin-top: 8px;
}
.auth__server-error {
  background: #fcf2f2;
  color: #c9504f;
  font-size: 0.88rem;
  font-weight: 500;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  margin-bottom: 14px;
  text-align: left;
}
.field {
  text-align: left;
}
.btn--dark:disabled {
  opacity: 0.6;
  cursor: progress;
}

/* buy modal: amount estimate */
.modal__est {
  display: inline-block;
  margin-top: 6px;
  font-size: 0.82rem;
  color: var(--muted);
}

/* buy modal: payment method picker */
.paypick {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.paypick__opt {
  border: 1.5px solid var(--line);
  background: #fff;
  border-radius: var(--radius-sm);
  padding: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
  cursor: pointer;
  transition: border-color 0.2s var(--ease), background 0.2s var(--ease);
}
.paypick__opt:hover {
  background: var(--paper-dim);
}
.paypick__opt--on {
  border-color: var(--ink);
  background: var(--paper-dim);
}

/* buy modal: payment details */
.modal__pay {
  text-align: left;
  border: 1px dashed var(--lavender-deep);
  background: var(--lavender-soft);
  border-radius: var(--radius-sm);
  padding: 14px 16px;
  margin: 16px 0;
}
.modal__pay > strong {
  display: block;
  font-size: 0.92rem;
  margin-bottom: 10px;
}
.modal__pay dl {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.modal__pay dl > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.84rem;
}
.modal__pay dt {
  color: #51597e;
  flex-shrink: 0;
}
.modal__pay dd {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
  font-weight: 700;
  min-width: 0;
}
.modal__pay dd > span {
  word-break: break-all;
}

/* copy button */
.copy {
  flex-shrink: 0;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--lavender-deep);
  background: #fff;
  border: 1px solid var(--lavender-deep);
  border-radius: var(--radius-pill);
  padding: 2px 9px;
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
</style>
