<script setup>
useHead({ title: 'Pricing — OrbitX' })

const tiers = [
  {
    name: 'Starter',
    min: '$500',
    note: 'minimum order',
    tagline: 'For first-timers buying their first SpaceX shares.',
    featured: false,
    perks: [
      'Buy SpaceX from $500',
      'Bank transfer or USDT',
      'Holding confirmation by email',
      '2.5% brokerage fee'
    ]
  },
  {
    name: 'Investor',
    min: '$10,000',
    note: 'minimum order',
    tagline: 'For investors building a real pre-IPO position.',
    featured: true,
    perks: [
      'Everything in Starter',
      'Priority share allocation',
      'Dedicated account manager',
      'Access to other pre-IPO names',
      '1.5% brokerage fee'
    ]
  },
  {
    name: 'Syndicate',
    min: '$100,000',
    note: 'minimum order',
    tagline: 'For funds and family offices deploying at scale.',
    featured: false,
    perks: [
      'Everything in Investor',
      'Negotiated secondary pricing',
      'SPV / nominee structuring',
      'Priority settlement & wire support',
      '0.9% brokerage fee'
    ]
  }
]
</script>

<template>
  <div class="tiers">
    <div class="container">
      <div class="page-banner page-banner--center">
        <span class="eyebrow">Pricing</span>
        <h1>Choose how you buy in.</h1>
        <p>
          Every tier buys the same real SpaceX shares — the difference is
          allocation priority, brokerage fee, and the support you get.
        </p>
      </div>

      <div class="tiers__grid">
        <div
          v-for="t in tiers"
          :key="t.name"
          class="tier"
          :class="{ 'tier--featured': t.featured }"
        >
          <span v-if="t.featured" class="tier__badge">Most popular</span>
          <h3 class="tier__name">{{ t.name }}</h3>
          <p class="tier__tagline">{{ t.tagline }}</p>
          <div class="tier__price">
            <strong>{{ t.min }}</strong>
            <span>{{ t.note }}</span>
          </div>
          <ul class="tier__perks">
            <li v-for="p in t.perks" :key="p">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {{ p }}
            </li>
          </ul>
          <NuxtLink
            to="/invest"
            class="btn btn--block"
            :class="t.featured ? 'btn--lavender' : 'btn--ghost'"
          >
            Start with {{ t.name }}
          </NuxtLink>
        </div>
      </div>

      <div class="tiers__note">
        Not sure which fits?
        <NuxtLink to="/contact" class="link-arrow">
          Talk to our team
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-banner--center {
  text-align: center;
}
.page-banner--center .eyebrow {
  justify-content: center;
}
.page-banner--center p {
  margin-left: auto;
  margin-right: auto;
}

.tiers__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  align-items: stretch;
  padding-top: 14px;
}

.tier {
  position: relative;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
}
.tier--featured {
  background: var(--ink);
  color: var(--on-dark);
  border-color: var(--ink);
  transform: translateY(-12px);
  box-shadow: var(--shadow-float);
}
.tier__badge {
  position: absolute;
  top: -13px;
  left: 28px;
  background: var(--lavender);
  color: var(--ink);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 6px 13px;
  border-radius: var(--radius-pill);
}
.tier__name {
  font-size: 1.4rem;
  font-weight: 700;
}
.tier__tagline {
  font-size: 0.92rem;
  color: var(--muted);
  margin: 8px 0 20px;
  min-height: 42px;
}
.tier--featured .tier__tagline {
  color: var(--on-dark-muted);
}
.tier__price {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding-bottom: 22px;
  margin-bottom: 22px;
  border-bottom: 1px solid var(--line);
}
.tier--featured .tier__price {
  border-color: #2c2c2c;
}
.tier__price strong {
  font-size: 2.3rem;
  font-weight: 800;
  letter-spacing: -0.04em;
}
.tier__price span {
  font-size: 0.85rem;
  color: var(--muted);
}
.tier--featured .tier__price span {
  color: var(--on-dark-muted);
}
.tier__perks {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 26px;
  flex: 1;
}
.tier__perks li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.93rem;
}
.tier__perks svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--lavender-deep);
}
.tier--featured .tier__perks svg {
  color: var(--lavender);
}

.tiers__note {
  text-align: center;
  margin-top: 40px;
  font-size: 1.02rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 900px) {
  .tiers__grid {
    grid-template-columns: 1fr;
    max-width: 460px;
    margin: 0 auto;
  }
  .tier--featured {
    transform: none;
  }
}
</style>
