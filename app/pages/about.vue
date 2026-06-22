<script setup>
useHead({ title: 'How it works — OrbitX' })

const metrics = [
  { value: '$240M+', label: 'Shares facilitated' },
  { value: '4,200+', label: 'Investors onboard' },
  { value: '$1.77T', label: 'SpaceX market cap' },
  { value: '48h', label: 'Avg. settlement' }
]

const problemSolution = [
  {
    tag: 'The problem',
    title: 'Buying in still isn’t simple.',
    body:
      'SpaceX is public after its June 2026 IPO, but its private peers — Anduril, Neuralink, Blue Origin — still trade behind brokers, SPVs and accreditation gates. Coordinating it yourself is slow and opaque.'
  },
  {
    tag: 'Our solution',
    title: 'OrbitX buys the shares on your behalf.',
    body:
      'Pick an amount, pay by bank transfer or USDT, and we secure SpaceX stock on the open market — or source private names through our desk — and hold it in your name. No minimums in the millions.'
  }
]

const raiseHighlights = [
  'SpaceX on the open market; private names via vetted SPVs',
  'Bank transfer or USDT — settle in as little as 48 hours',
  'Holding confirmation emailed for every order',
  'Independent broker — not affiliated with SpaceX'
]
</script>

<template>
  <div class="about">
    <div class="container">
      <!-- Banner -->
      <div class="page-banner">
        <span class="eyebrow">About OrbitX</span>
        <h1>We get you into SpaceX — and what comes next.</h1>
        <p>
          OrbitX is a broker for SpaceX stock and its private peers. We exist so
          ordinary investors can own a piece of the space economy — without the
          millions, the gatekeepers, or the paperwork maze.
        </p>
      </div>

      <!-- Mission -->
      <section class="about__mission">
        <p>
          SpaceX just proved the upside is real — a $1.77T public debut.
          <strong>We think owning the next ones should be a checkout, not a
          privilege.</strong> So we built a desk that buys SpaceX on the open
          market and sources private names, holding both in your name.
        </p>
      </section>

      <!-- Problem / Solution -->
      <section class="about__ps">
        <div v-for="item in problemSolution" :key="item.tag" class="ps-card">
          <span class="ps-card__tag">{{ item.tag }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.body }}</p>
        </div>
      </section>

      <!-- Metrics -->
      <section class="about__metrics">
        <div v-for="m in metrics" :key="m.label" class="metric">
          <strong>{{ m.value }}</strong>
          <span>{{ m.label }}</span>
        </div>
      </section>

      <!-- The raise -->
      <section class="about__raise surface surface--ink">
        <div class="raise__left">
          <span class="eyebrow eyebrow--light">The OrbitX desk</span>
          <h2>Own SpaceX from $500.</h2>
          <p>
            Place an order in minutes, pay by bank transfer or USDT, and we
            secure the shares in your name. Holding confirmation by email.
          </p>
          <div class="raise__cta">
            <NuxtLink to="/invest" class="btn btn--lavender">Buy SpaceX</NuxtLink>
            <NuxtLink to="/contact" class="btn btn--ghost btn--ghost-light">Talk to the desk</NuxtLink>
          </div>
        </div>
        <ul class="raise__list">
          <li v-for="h in raiseHighlights" :key="h">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            {{ h }}
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about__mission {
  padding: 18px 0 56px;
  border-bottom: 1px solid var(--line);
}
.about__mission p {
  font-size: clamp(1.4rem, 3vw, 2.1rem);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.02em;
  max-width: 880px;
}
.about__mission strong {
  font-weight: 700;
  background: linear-gradient(transparent 62%, var(--lavender) 62%);
}

/* problem / solution */
.about__ps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
  padding: 56px 0;
}
.ps-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 32px;
}
.ps-card:nth-child(2) {
  background: var(--lavender);
  border-color: var(--lavender);
}
.ps-card__tag {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lavender-deep);
}
.ps-card:nth-child(2) .ps-card__tag {
  color: #4a3f7a;
}
.ps-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 14px 0 12px;
  letter-spacing: -0.02em;
}
.ps-card p {
  color: var(--muted);
  font-size: 1rem;
}
.ps-card:nth-child(2) p {
  color: #3a3458;
}

/* metrics */
.about__metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  background: var(--ink);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.metric {
  padding: 38px 26px;
  text-align: center;
  border-right: 1px solid #272727;
  color: #fff;
}
.metric:last-child {
  border-right: none;
}
.metric strong {
  display: block;
  font-size: 2.4rem;
  font-weight: 800;
  letter-spacing: -0.04em;
}
.metric span {
  font-size: 0.86rem;
  color: var(--on-dark-muted);
}

/* the raise */
.about__raise {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 44px;
  margin-top: 56px;
  padding: 48px;
  align-items: center;
}
.eyebrow--light {
  color: var(--lavender-soft);
}
.eyebrow--light::before {
  background: var(--lavender-soft);
}
.raise__left h2 {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 14px 0 14px;
}
.raise__left p {
  color: var(--on-dark-muted);
  max-width: 420px;
  margin-bottom: 26px;
}
.raise__cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.btn--ghost-light {
  border-color: #3a3a3a;
  color: #fff;
}
.btn--ghost-light:hover {
  border-color: #fff;
}
.raise__list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.raise__list li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 1rem;
  color: #ededed;
}
.raise__list svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--lavender);
}

@media (max-width: 880px) {
  .about__ps,
  .about__raise {
    grid-template-columns: 1fr;
  }
  .about__metrics {
    grid-template-columns: 1fr 1fr;
  }
  .metric:nth-child(2) {
    border-right: none;
  }
  .metric:nth-child(1),
  .metric:nth-child(2) {
    border-bottom: 1px solid #272727;
  }
  .about__raise {
    padding: 34px;
  }
}
@media (max-width: 480px) {
  .about__metrics {
    grid-template-columns: 1fr;
  }
  .metric {
    border-right: none;
    border-bottom: 1px solid #272727;
  }
  .metric:last-child {
    border-bottom: none;
  }
}
</style>
