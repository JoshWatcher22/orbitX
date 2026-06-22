<script setup>
useHead({ title: 'OrbitX — Own a piece of SpaceX' })

const paths = [
  {
    head: 'Buy SpaceX stock',
    body: 'Invest any amount from $500. Pay by bank transfer or USDT.',
    to: '/invest'
  },
  {
    head: 'Explore companies',
    body: 'SpaceX plus pre-IPO names like Anduril and Neuralink.',
    to: '/startups'
  }
]
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="container hero__grid">
        <!-- Left column -->
        <div class="hero__copy">
          <div class="hero__label rise" style="animation-delay: .05s">
            <span class="hero__label-text">NASDAQ: SPX</span>
            <span class="hero__label-rule"></span>
            <p class="hero__label-sub">
              <strong>$1.77T</strong> <em>SpaceX market cap</em>
            </p>
          </div>

          <h1 class="hero__title rise" style="animation-delay: .12s">
            SpaceX<span class="hero__dash">—</span>
          </h1>

          <div class="hero__paths rise" style="animation-delay: .22s">
            <div v-for="p in paths" :key="p.head" class="path">
              <h3>{{ p.head }}</h3>
              <p>{{ p.body }}</p>
              <NuxtLink :to="p.to" class="link-arrow">
                Get Started
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2.6" stroke-linecap="round"
                  stroke-linejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Right column -->
        <div class="hero__art">
          <HeroVisual />
        </div>
      </div>
    </section>

    <LogoBar />
  </div>
</template>

<style scoped>
.home {
  overflow-x: clip;
}
.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 30px;
  align-items: center;
  padding: 30px 0 56px;
}

/* ---- left column ---- */
.hero__label {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.hero__label-text {
  font-size: 1.18rem;
  font-weight: 700;
}
.hero__label-rule {
  width: 86px;
  height: 1.5px;
  background: var(--ink);
}
.hero__label-sub {
  font-size: 1.02rem;
}
.hero__label-sub strong {
  font-weight: 700;
}
.hero__label-sub em {
  font-style: italic;
  font-weight: 400;
}

.hero__title {
  font-size: clamp(3.4rem, 11.2vw, 9.4rem);
  font-weight: 800;
  letter-spacing: -0.055em;
  line-height: 0.95;
  margin: 30px 0 46px;
}
.hero__dash {
  font-weight: 700;
}

.hero__paths {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
  max-width: 540px;
}
.path h3 {
  font-size: 1.32rem;
  font-weight: 700;
  margin-bottom: 10px;
}
.path p {
  font-size: 0.96rem;
  color: var(--muted);
  margin-bottom: 18px;
  max-width: 230px;
}

/* ---- right column ---- */
.hero__art {
  width: 100%;
  max-width: 540px;
  margin-left: auto;
}
@media (min-width: 1280px) {
  .hero__art {
    max-width: 580px;
  }
}

/* ---- responsive ---- */
@media (max-width: 960px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 10px;
    padding-top: 14px;
  }
  .hero__title {
    margin: 24px 0 36px;
  }
  .hero__art {
    max-width: 540px;
    margin: 8px auto 0;
    order: 2;
  }
}
@media (max-width: 640px) {
  .hero__grid {
    padding: 20px 0 36px;
    gap: 24px;
  }
  .hero__copy {
    padding-top: 4px;
    padding-left: 1rem;
  }
  .hero__label {
    gap: 8px;
  }
  .hero__label-text {
    font-size: 1rem;
  }
  .hero__label-sub {
    font-size: 0.92rem;
  }
  .hero__title {
    font-size: clamp(2.2rem, 10vw, 3.2rem);
    line-height: 1;
    margin: 14px 0 24px;
  }
  .path h3 {
    font-size: 1.15rem;
  }
  .path p {
    font-size: 0.92rem;
  }
  /* keep the artwork a sensible, centred size on phones */
  .hero__art {
    max-width: 380px;
    margin: 4px auto 0;
  }
}
@media (max-width: 480px) {
  .hero__paths {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .path p {
    max-width: none;
  }
  .hero__art {
    max-width: 320px;
  }
}
</style>
