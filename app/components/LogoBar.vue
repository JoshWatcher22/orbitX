<script setup>
/*
  Placeholder partner wordmarks rendered as lightweight SVG/text so the
  template ships clean. Swap these for real partner logos (drop SVGs into
  /public and reference them) when you brand the site.
*/
</script>

<template>
  <section class="logos">
    <div class="container logos__row">
      <!-- Lattice -->
      <div class="logo">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c1 3 2 4 5 5-3 1-4 2-5 5-1-3-2-4-5-5 3-1 4-2 5-5Z" />
          <path d="M19 11c.6 1.6 1.2 2.2 2.8 2.8-1.6.6-2.2 1.2-2.8 2.8-.6-1.6-1.2-2.2-2.8-2.8 1.6-.6 2.2-1.2 2.8-2.8Z" />
          <path d="M6 12c.7 1.8 1.3 2.4 3 3-1.7.6-2.3 1.2-3 3-.7-1.8-1.3-2.4-3-3 1.7-.6 2.3-1.2 3-3Z" />
        </svg>
        <span class="logo__name">Bloomberg</span>
      </div>

      <!-- Pacific Funds -->
      <div class="logo">
        <svg width="30" height="20" viewBox="0 0 36 22" fill="currentColor">
          <path d="M2 14c5-6 11-9 16-9 6 0 11 3 16 9-6-2-11-3-16-3S8 12 2 14Z" />
          <path d="M10 16c3-3 6-4 8-4s5 1 8 4c-3-1-6-1.5-8-1.5S13 15 10 16Z" />
        </svg>
        <span class="logo__name logo__name--serif">REUTERS</span>
      </div>

      <!-- Discord -->
      <div class="logo">
        <svg width="26" height="20" viewBox="0 0 28 22" fill="currentColor">
          <path d="M23 3.5A21 21 0 0 0 18 2l-.6 1.2a16 16 0 0 0-6.8 0L10 2a21 21 0 0 0-5 1.5C1.4 9 .5 14.3 1 19.5A21 21 0 0 0 7.3 22l1.3-2.1c-.7-.3-1.4-.6-2-1l.5-.4a15 15 0 0 0 13.8 0l.5.4c-.6.4-1.3.7-2 1L20.7 22A21 21 0 0 0 27 19.5c.6-6-.8-11.3-4-16ZM9.6 15.6c-1.3 0-2.4-1.2-2.4-2.7s1-2.7 2.4-2.7c1.3 0 2.4 1.2 2.4 2.7s-1 2.7-2.4 2.7Zm8.8 0c-1.3 0-2.4-1.2-2.4-2.7s1-2.7 2.4-2.7c1.3 0 2.4 1.2 2.4 2.7s-1 2.7-2.4 2.7Z" />
        </svg>
        <span class="logo__name">CNBC</span>
      </div>

      <!-- Atlassian -->
      <div class="logo">
        <svg width="22" height="20" viewBox="0 0 24 22" fill="currentColor">
          <path d="M7.4 9.2c-.3-.4-.9-.3-1 .2L.1 21.2a.6.6 0 0 0 .5.9h8.7c.3 0 .5-.2.6-.4 1.9-3.8 1-9.6-2.5-12.5Z" />
          <path d="M11.3.4c-3.6 5.7-3.4 12 .1 18.9.2.4.4.5.7.5h8.7c.4 0 .7-.4.5-.8C18.4 14 14.3 6.2 12.4.4c-.2-.5-.9-.5-1.1 0Z" />
        </svg>
        <span class="logo__name logo__name--wide">TECHCRUNCH</span>
      </div>

      <!-- Walmart -->
      <div class="logo">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <g>
            <rect x="11" y="0" width="2" height="8" rx="1" />
            <rect x="11" y="16" width="2" height="8" rx="1" />
            <rect x="0" y="11" width="8" height="2" rx="1" />
            <rect x="16" y="11" width="8" height="2" rx="1" />
            <rect x="3.5" y="3.5" width="2" height="8" rx="1" transform="rotate(45 4.5 7.5)" />
            <rect x="18.5" y="12.5" width="2" height="8" rx="1" transform="rotate(45 19.5 16.5)" />
            <rect x="18.5" y="3.5" width="2" height="8" rx="1" transform="rotate(-45 19.5 7.5)" />
            <rect x="3.5" y="12.5" width="2" height="8" rx="1" transform="rotate(-45 4.5 16.5)" />
          </g>
        </svg>
        <span class="logo__name logo__name--semi">Forbes</span>
      </div>

      <!-- Amazon -->
      <div class="logo logo--amazon">
        <span class="logo__name logo__name--lower">wired</span>
        <svg width="44" height="12" viewBox="0 0 48 14" fill="none">
          <path
            d="M2 4c8 7 36 7 44 0"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          />
          <path d="M40 6.5c2 1.5 4 1.5 6 0" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
.logos {
  border-top: 1px solid var(--line);
}
.logos__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 42px 0;
  flex-wrap: wrap;
}
.logo {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #1c1c1c;
  opacity: 0.78;
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease);
}
.logo:hover {
  opacity: 1;
  transform: translateY(-2px);
}
.logo__name {
  font-size: 1.32rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.logo__name--serif {
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.logo__name--wide {
  font-size: 1.18rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}
.logo__name--semi {
  font-weight: 800;
}
.logo__name--lower {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.logo--amazon {
  flex-direction: column;
  gap: 1px;
  align-items: flex-start;
}
.logo--amazon svg {
  margin-left: 4px;
}

@media (max-width: 880px) {
  .logos__row {
    justify-content: center;
    gap: 30px 38px;
    padding: 34px 0;
  }
}
</style>
