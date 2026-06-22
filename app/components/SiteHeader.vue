<script setup>
const open = ref(false)
const userMenu = ref(false)

const links = [
  { label: 'How it works', to: '/about' },
  { label: 'Companies', to: '/startups' },
  { label: 'Pricing', to: '/tiers' },
  { label: 'Contact', to: '/contact' }
]

const route = useRoute()
const router = useRouter()
const { user, fetchMe, logout } = useAuth()

await fetchMe()

watch(
  () => route.fullPath,
  () => {
    open.value = false
    userMenu.value = false
  }
)

async function handleLogout() {
  await logout()
  userMenu.value = false
  await router.push('/')
}

const initials = computed(() =>
  user.value
    ? user.value.name
        .split(/\s+/)
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : ''
)
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <!-- Brand -->
      <NuxtLink to="/" class="brand" aria-label="OrbitX home">
        <BrandMark :size="30" />
        <span class="brand__name">OrbitX</span>
        <span class="brand__slash">/</span>
        <span class="brand__mail">SpaceX shares</span>
      </NuxtLink>

      <!-- Centre nav -->
      <nav class="nav" :class="{ 'nav--open': open }">
        <ul>
          <li v-for="(l, i) in links" :key="l.label">
            <NuxtLink :to="l.to" class="nav__link">{{ l.label }}</NuxtLink>
            <span v-if="i < links.length - 1" class="nav__dot" aria-hidden="true">.</span>
          </li>
        </ul>

        <!-- Auth actions, mobile menu only -->
        <div class="nav__cta">
          <template v-if="!user">
            <NuxtLink to="/login" class="btn btn--ghost btn--block">Login</NuxtLink>
            <NuxtLink to="/signup" class="btn btn--dark btn--block">Get started</NuxtLink>
          </template>
          <template v-else>
            <div class="nav__user">
              <span class="user__av">{{ initials }}</span>
              <span class="nav__user-meta">
                <strong>{{ user.name }}</strong>
                <span>{{ user.email }}</span>
              </span>
            </div>
            <NuxtLink to="/invest" class="btn btn--dark btn--block">Buy SpaceX</NuxtLink>
            <button class="btn btn--ghost btn--block" type="button" @click="handleLogout">
              Log out
            </button>
          </template>
        </div>
      </nav>

      <!-- Actions -->
      <div class="actions">
        <button class="lang" type="button" aria-label="Language: English">
          <span>En</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
          </svg>
        </button>

        <template v-if="!user">
          <NuxtLink to="/login" class="login">Login</NuxtLink>
          <NuxtLink to="/signup" class="btn btn--dark">Get started</NuxtLink>
        </template>

        <template v-else>
          <NuxtLink to="/invest" class="btn btn--dark">Buy SpaceX</NuxtLink>
          <div class="user">
            <button class="user__btn" type="button"
              :aria-expanded="userMenu" @click="userMenu = !userMenu">
              <span class="user__av">{{ initials }}</span>
            </button>
            <div v-if="userMenu" class="user__menu" @click.stop>
              <div class="user__head">
                <strong>{{ user.name }}</strong>
                <span>{{ user.email }}</span>
                <span class="user__role">{{ user.role }}</span>
              </div>
              <NuxtLink to="/startups" class="user__item">Browse companies</NuxtLink>
              <NuxtLink to="/invest" class="user__item">Buy SpaceX</NuxtLink>
              <button class="user__item user__item--btn" type="button" @click="handleLogout">
                Log out
              </button>
            </div>
          </div>
        </template>


        <button
          class="burger"
          type="button"
          :aria-expanded="open"
          aria-label="Toggle menu"
          @click="open = !open"
        >
          <span :class="{ 'burger__x': open }"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid transparent;
}
.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 86px;
  position: relative;
}

/* Brand */
.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  flex-shrink: 0;
}
.brand__name {
  font-size: 1.18rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.brand__slash {
  color: var(--muted-soft);
  font-weight: 300;
  font-size: 1.1rem;
}
.brand__mail {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text);
}

/* Centre nav */
.nav ul {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav li {
  display: flex;
  align-items: center;
}
.nav__link {
  font-size: 0.93rem;
  font-weight: 500;
  padding: 6px 8px;
  border-radius: 8px;
  transition: color 0.2s var(--ease), background 0.2s var(--ease);
}
.nav__link:hover,
.nav__link.router-link-active {
  color: var(--lavender-deep);
}
.nav__dot {
  color: var(--muted-soft);
  margin: 0 4px;
  font-weight: 700;
}
/* Auth actions live in the mobile menu only */
.nav__cta {
  display: none;
}
.nav__user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0 12px;
  border-bottom: 1px solid var(--line);
}
.nav__user-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.nav__user-meta strong {
  font-size: 0.95rem;
  font-weight: 700;
}
.nav__user-meta span {
  font-size: 0.8rem;
  color: var(--muted);
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Actions */
.actions {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-shrink: 0;
}
.lang {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text);
}
.lang:hover {
  color: var(--lavender-deep);
}
.login {
  font-size: 0.93rem;
  font-weight: 600;
}
.login:hover {
  color: var(--lavender-deep);
}

/* user menu */
.user {
  position: relative;
}
.user__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
}
.user__av {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--ink);
  color: #fff;
  font-weight: 700;
  font-size: 0.82rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.user__menu {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 240px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  z-index: 60;
}
.user__head {
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.user__head strong {
  font-size: 0.95rem;
  font-weight: 700;
}
.user__head span {
  font-size: 0.78rem;
  color: var(--muted);
}
.user__role {
  margin-top: 4px !important;
  font-size: 0.66rem !important;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lavender-deep) !important;
}
.user__item {
  display: block;
  width: 100%;
  text-align: left;
  padding: 11px 16px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text);
  transition: background 0.15s var(--ease);
}
.user__item:hover {
  background: var(--paper-dim);
}
.user__item--btn {
  border-top: 1px solid var(--line);
  color: #c9504f;
}

/* Burger (mobile only) */
.burger {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--ink);
  position: relative;
}
.burger span,
.burger span::before,
.burger span::after {
  content: '';
  position: absolute;
  left: 50%;
  width: 17px;
  height: 2px;
  background: #fff;
  transform: translateX(-50%);
  transition: transform 0.25s var(--ease), opacity 0.2s var(--ease);
}
.burger span {
  top: 50%;
  margin-top: -1px;
}
.burger span::before {
  top: -6px;
}
.burger span::after {
  top: 6px;
}
.burger__x {
  background: transparent !important;
}
.burger__x::before {
  transform: translateX(-50%) rotate(45deg);
  top: 0 !important;
}
.burger__x::after {
  transform: translateX(-50%) rotate(-45deg);
  top: 0 !important;
}

/* Tablet / mobile */
@media (max-width: 1080px) {
  .header__inner {
    height: 72px;
  }
  .brand__mail {
    display: none;
  }
  .brand__slash {
    display: none;
  }
  .burger {
    display: block;
  }
  /* Desktop-only actions: hidden on mobile, moved into the menu */
  .lang,
  .login,
  .actions .btn--dark,
  .user {
    display: none;
  }
  .actions {
    gap: 12px;
  }
  .nav {
    position: absolute;
    top: calc(100% + 1px);
    left: 0;
    right: 0;
    background: #fff;
    border-bottom: 1px solid var(--line);
    padding: 14px var(--gutter) 24px;
    transform: translateY(-8px);
    opacity: 0;
    pointer-events: none;
    max-height: calc(100vh - 72px);
    overflow-y: auto;
    transition: opacity 0.2s var(--ease), transform 0.2s var(--ease);
  }
  .nav--open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: auto;
  }
  .nav ul {
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
  }
  .nav li {
    display: block;
    border-bottom: 1px solid var(--line);
  }
  .nav__dot {
    display: none;
  }
  .nav__link {
    display: block;
    font-size: 1.1rem;
    padding: 14px 2px;
  }
  .nav__cta {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 18px;
  }
}
</style>
