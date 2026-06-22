<script setup>
const year = new Date().getFullYear()

const cols = [
  {
    title: 'Invest',
    links: [
      { label: 'Buy SpaceX', to: '/invest' },
      { label: 'Browse companies', to: '/startups' },
      { label: 'Pricing', to: '/tiers' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'How it works', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Log in', to: '/login' }
    ]
  },
  {
    title: 'Get started',
    links: [
      { label: 'Create account', to: '/signup' },
      { label: 'Place an order', to: '/invest' },
      { label: 'Talk to the desk', to: '/contact' }
    ]
  }
]
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <NuxtLink to="/" class="footer__logo">
          <BrandMark :size="28" color="#ffffff" />
          <span>OrbitX</span>
        </NuxtLink>
        <p>
          The simplest way to own pre-IPO SpaceX stock. We act as your broker —
          you pick an amount, we secure the shares in your name.
        </p>
        <NuxtLink to="/invest" class="btn btn--lavender">Buy SpaceX</NuxtLink>
      </div>

      <div class="footer__cols">
        <div v-for="c in cols" :key="c.title" class="footer__col">
          <h4>{{ c.title }}</h4>
          <ul>
            <li v-for="l in c.links" :key="l.label">
              <NuxtLink :to="l.to">{{ l.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="container footer__base">
      <span>© {{ year }} OrbitX — independent broker, not affiliated with SpaceX.</span>
      <span class="footer__legal">
        <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Security</a>
      </span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--ink);
  color: var(--on-dark);
  margin-top: 90px;
}
.footer__inner {
  display: grid;
  grid-template-columns: 1.3fr 2fr;
  gap: 56px;
  padding-top: 72px;
  padding-bottom: 48px;
}
.footer__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.3rem;
  font-weight: 700;
}
.footer__brand p {
  margin: 18px 0 24px;
  color: var(--on-dark-muted);
  font-size: 0.96rem;
  max-width: 320px;
}
.footer__cols {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
.footer__col h4 {
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lavender-soft);
  margin-bottom: 16px;
}
.footer__col li {
  margin-bottom: 11px;
}
.footer__col a {
  color: var(--on-dark-muted);
  font-size: 0.95rem;
  transition: color 0.2s var(--ease);
}
.footer__col a:hover {
  color: #fff;
}
.footer__base {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 26px;
  padding-bottom: 34px;
  border-top: 1px solid #2a2a2a;
  font-size: 0.86rem;
  color: var(--muted-soft);
}
.footer__legal a {
  margin-left: 22px;
  transition: color 0.2s var(--ease);
}
.footer__legal a:hover {
  color: #fff;
}

@media (max-width: 860px) {
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 40px;
    padding-top: 54px;
  }
  .footer__base {
    flex-direction: column;
    gap: 14px;
    text-align: center;
  }
  .footer__legal a:first-child {
    margin-left: 0;
  }
}

@media (max-width: 460px) {
  .footer__cols {
    grid-template-columns: 1fr 1fr;
    gap: 24px 20px;
  }
}
</style>
