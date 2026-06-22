<script setup>
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Companies — OrbitX' })

const { user } = useAuth()

const { data: startups, refresh } = await useFetch('/api/startups', { key: 'startups-list' })

const sectors = computed(() => {
  const set = new Set((startups.value || []).map((s) => s.sector))
  return ['All sectors', ...Array.from(set)]
})
const stages = ['All stages', 'Pre-IPO', 'Late-stage', 'Growth', 'Series F', 'Series D']

const filter = reactive({
  q: '',
  sector: 'All sectors',
  stage: 'All stages',
  onlyLiked: false
})

const visible = computed(() => {
  return (startups.value || []).filter((s) => {
    if (filter.sector !== 'All sectors' && s.sector !== filter.sector) return false
    if (filter.stage !== 'All stages' && s.stage !== filter.stage) return false
    if (filter.onlyLiked && !s.liked) return false
    if (filter.q) {
      const q = filter.q.toLowerCase()
      if (!s.name.toLowerCase().includes(q) && !s.tagline.toLowerCase().includes(q)) return false
    }
    return true
  })
})

function fmtMoney(n) {
  if (n >= 1_000_000_000) return '$' + (n / 1_000_000_000).toFixed(1) + 'B'
  if (n >= 1_000_000) return '$' + (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return '$' + (n / 1_000).toFixed(0) + 'K'
  return '$' + n
}

async function toggleLike(s) {
  try {
    const res = await $fetch(`/api/startups/${s.id}/like`, { method: 'POST' })
    s.liked = res.liked
  } catch {
    // silent
  }
}
</script>

<template>
  <div class="startups">
    <div class="container">
      <div class="page-banner">
        <span class="eyebrow">Pre-IPO companies</span>
        <h1>Own the future of space.</h1>
        <p>
          SpaceX and the private companies building rockets, satellites and
          frontier tech. Like the ones you're curious about, open any to read
          the full profile, then buy shares when you're ready.
        </p>
      </div>

      <!-- Filters -->
      <div class="filters surface">
        <input v-model="filter.q" class="control filters__search"
          placeholder="Search by name or tagline…" />
        <select v-model="filter.sector" class="control">
          <option v-for="s in sectors" :key="s" :value="s">{{ s }}</option>
        </select>
        <select v-model="filter.stage" class="control">
          <option v-for="s in stages" :key="s" :value="s">{{ s }}</option>
        </select>
        <label class="filters__check">
          <input type="checkbox" v-model="filter.onlyLiked" />
          <span>Liked only</span>
        </label>
      </div>

      <!-- Grid -->
      <div v-if="visible.length" class="grid">
        <article v-for="s in visible" :key="s.id" class="card">
          <header class="card__head">
            <div class="card__logo" :style="{ background: s.accent }">{{ s.logo }}</div>
            <div class="card__title">
              <h3>
                <NuxtLink :to="`/startups/${s.id}`">{{ s.name }}</NuxtLink>
                <span v-if="s.realWorld" class="card__chip" title="Real-world company">Verified</span>
              </h3>
              <p>{{ s.sector }} · {{ s.location }}</p>
            </div>
            <button class="like" :class="{ 'like--on': s.liked }"
              type="button" @click="toggleLike(s)" :aria-label="s.liked ? 'Unlike' : 'Like'">
              <svg width="20" height="20" viewBox="0 0 24 24"
                :fill="s.liked ? '#e0457b' : 'none'"
                stroke="#e0457b" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.65-9.5 9-9.5 9Z" />
              </svg>
            </button>
          </header>

          <p class="card__tag">{{ s.tagline }}</p>

          <div class="card__stats">
            <div>
              <strong>{{ fmtMoney(s.raising) }}</strong>
              <span>raising</span>
            </div>
            <div>
              <strong>{{ fmtMoney(s.valuation) }}</strong>
              <span>valuation</span>
            </div>
            <div>
              <strong>{{ s.stage }}</strong>
              <span>stage</span>
            </div>
          </div>

          <div class="card__bar">
            <div class="card__bar-fill"
              :style="{ width: Math.min(100, (s.raised / s.raising) * 100) + '%' }"></div>
          </div>
          <div class="card__bar-meta">
            <span>{{ fmtMoney(s.raised) }} committed</span>
            <span>min ticket {{ fmtMoney(s.minTicket) }}</span>
          </div>

          <NuxtLink :to="`/startups/${s.id}`" class="btn btn--dark card__cta">
            View company
          </NuxtLink>
        </article>
      </div>

      <div v-else class="empty">
        <p>No companies match your filters.</p>
      </div>

      <p class="startups__foot">
        Logged in as <strong>{{ user?.name }}</strong> ({{ user?.role }}).
      </p>
    </div>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr auto;
  gap: 12px;
  padding: 18px;
  margin-bottom: 26px;
  align-items: center;
}
.filters__check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 500;
  white-space: nowrap;
  padding: 0 8px;
}
.filters__check input {
  width: 16px;
  height: 16px;
}
@media (max-width: 760px) {
  .filters {
    grid-template-columns: 1fr 1fr;
  }
  .filters__search {
    grid-column: 1 / -1;
  }
  .filters__check {
    grid-column: 1 / -1;
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 22px;
}

.card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 22px;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s var(--ease), box-shadow 0.2s var(--ease);
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card);
}
.card__head {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}
.card__logo {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: #fff;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 1.15rem;
}
.card__title {
  flex: 1;
  min-width: 0;
}
.card__title h3 {
  font-size: 1.12rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.card__title h3 a {
  color: inherit;
}
.card__title p {
  font-size: 0.82rem;
  color: var(--muted);
  margin-top: 2px;
}
.card__chip {
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--lavender-deep);
  background: var(--lavender);
  padding: 2px 7px;
  border-radius: var(--radius-pill);
}
.like {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--paper-dim);
  transition: background 0.2s var(--ease), transform 0.2s var(--ease);
}
.like:hover {
  transform: scale(1.08);
}
.like--on {
  background: #fde6ec;
}

.card__tag {
  font-size: 0.92rem;
  color: var(--muted);
  margin-bottom: 16px;
  min-height: 42px;
}
.card__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  margin-bottom: 12px;
}
.card__stats strong {
  display: block;
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.card__stats span {
  font-size: 0.72rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.card__bar {
  width: 100%;
  height: 6px;
  background: var(--paper-dim);
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 6px;
}
.card__bar-fill {
  height: 100%;
  background: var(--lavender-deep);
  border-radius: inherit;
  transition: width 0.4s var(--ease);
}
.card__bar-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.76rem;
  color: var(--muted);
  margin-bottom: 16px;
}
.card__cta {
  margin-top: auto;
  justify-content: center;
}

.empty {
  background: var(--paper-dim);
  border-radius: var(--radius);
  padding: 60px;
  text-align: center;
  color: var(--muted);
}

.startups__foot {
  margin-top: 40px;
  font-size: 0.82rem;
  color: var(--muted-soft);
  text-align: center;
}
</style>
