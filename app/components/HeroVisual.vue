<script setup>
/*
  The hero artwork. Everything inside scales as one unit:
  the container sets font-size from its own width (cqw), and every child
  is positioned + sized in `em`, so the whole composition stays locked
  in proportion at any width.
*/
</script>

<template>
  <div class="hv-wrap" aria-hidden="true">
    <div class="hv">
    <!-- lavender backdrop -->
    <div class="hv__panel"></div>

    <!-- decorative: curved arrow -->
    <svg class="hv__arrow" viewBox="0 0 90 120" fill="none">
      <path
        d="M58 8c14 6 22 18 20 33-2 14-15 22-27 19-9-2-14-11-10-19 3-7 13-8 17-2"
        stroke="#1b1b1b"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M58 8 49 17M58 8l11 2"
        stroke="#1b1b1b"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>

    <!-- decorative: wavy lines -->
    <svg class="hv__waves" viewBox="0 0 70 56" fill="none">
      <path v-for="n in 4" :key="n"
        :d="`M2 ${6 + (n - 1) * 15} q 8 -9 16 0 t 16 0 t 16 0 t 16 0`"
        stroke="#1b1b1b" stroke-width="2" stroke-linecap="round" />
    </svg>

    <!-- Angel Investors card -->
    <div class="hv__angels rise" style="animation-delay: .25s">
      <div class="angels__bar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" stroke-linecap="round" />
        </svg>
        <span>Recent Orders</span>
      </div>
      <div class="angels__body">
        <div class="angels__row">
          <span class="av av--rose">RJ</span>
          <span class="angels__meta">
            <strong>Robert J.</strong>
            <em>Bought . $10,000 SpaceX</em>
          </span>
          <span class="angels__rate">4.9 <i>★</i></span>
        </div>
        <div class="angels__row">
          <span class="av av--amber">JN</span>
          <span class="angels__meta">
            <strong>Jenifer</strong>
            <em>Bought . $15,000 SpaceX</em>
          </span>
          <span class="angels__rate">4.2 <i>★</i></span>
        </div>
      </div>
    </div>

    <!-- Funded by Public -->
    <div class="hv__funded rise" style="animation-delay: .4s">
      <div class="funded__avatars">
        <span class="av av--slate">M</span>
        <span class="av av--amber">A</span>
      </div>
      <span class="funded__label">Bought via OrbitX</span>
    </div>

    <!-- Acorn stamp -->
    <div class="hv__badge">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="badgeArc" d="M60 60 m -44 0 a 44 44 0 1 1 88 0 a 44 44 0 1 1 -88 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#cdb88a" />
        <circle cx="60" cy="60" r="58" fill="none" stroke="#9d8a5f" stroke-width="1.4" />
        <text fill="#3c3320" font-size="11.4" font-weight="700" letter-spacing="2.1">
          <textPath href="#badgeArc" startOffset="0%">
PRE-IPO · SPACEX · SECURE · SHARES ·
          </textPath>
        </text>
        <!-- acorn -->
        <g transform="translate(60 58)">
          <ellipse cx="0" cy="9" rx="12" ry="14" fill="#4a3f28" />
          <path d="M-13 -2c0-5 6-9 13-9s13 4 13 9c0 3-6 5-13 5s-13-2-13-5Z" fill="#6f5d38" />
          <rect x="-1.4" y="-15" width="2.8" height="6" rx="1.4" fill="#6f5d38" />
        </g>
      </svg>
    </div>

    <!-- Phone mockup -->
    <div class="hv__phone rise" style="animation-delay: .15s">
      <div class="phone__top">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#131313" stroke-width="2.4">
          <path d="M14 6l-6 6 6 6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="phone__title">TOP <i>★</i></span>
      </div>

      <div class="phone__orb">
        <svg viewBox="0 0 24 24" fill="#fff">
          <path d="M12 1l2.7 8.3L23 12l-8.3 2.7L12 23l-2.7-8.3L1 12l8.3-2.7L12 1Z" />
        </svg>
      </div>

      <div class="phone__name">SpaceX</div>
      <div class="phone__role">Pre-IPO Shares</div>

      <div class="phone__chips">
        <span class="chip">
          <svg viewBox="0 0 24 24" fill="#fff" width="11" height="11">
            <path d="M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z" />
          </svg>
        </span>
        <span class="chip">···</span>
      </div>

      <div class="phone__hatch"></div>

      <div class="phone__deposit">Order <i>.</i> $10,000 USD</div>

      <button class="phone__cta" type="button">Buy Now</button>
    </div>

    <!-- Public Fund card -->
    <div class="hv__pubfund rise" style="animation-delay: .5s">
      <div class="fund__head">
        <strong>SpaceX Shares</strong>
        <span class="fund__sub">Secondary</span>
      </div>
      <div class="fund__raised">Filled <i>.</i> $450,000 USD</div>
      <div class="fund__avatars">
        <span class="av av--slate">A</span>
        <span class="av av--amber">G</span>
      </div>
    </div>

    <!-- Investor Funds card -->
    <div class="hv__invfund rise" style="animation-delay: .62s">
      <div class="fund__head">
        <strong>Your Order</strong>
        <span class="fund__sub fund__sub--dark">Pending</span>
      </div>
      <div class="fund__raised fund__raised--dark">Sent <i>.</i> $50,000 USD</div>
      <div class="fund__avatars">
        <span class="av av--violet">F</span>
        <span class="av av--amber">I</span>
      </div>
    </div>
    </div>
  </div>
</template>

<style scoped>
/* The whole artwork scales from the wrapper's width.
   The wrapper is the container query container; .hv reads cqw from it
   so 1em = wrapper-width / 60  →  at 600px wide, 1em = 10px.
   (Putting container-type on .hv itself caused cqw to fall back to
   viewport units, since an element can't query itself.) */
.hv-wrap {
  width: 100%;
  container-type: inline-size;
}
.hv {
  position: relative;
  width: 100%;
  aspect-ratio: 600 / 620;
  font-size: 1.6667cqw;
}

.hv__panel {
  position: absolute;
  inset: 2em 0 9em 6em;
  background: var(--lavender);
  border-radius: 3.4em;
}

/* ---- decorative ---- */
.hv__arrow {
  position: absolute;
  top: 5.5em;
  right: 1.5em;
  width: 8em;
  height: 10.6em;
}
.hv__waves {
  position: absolute;
  top: 26em;
  left: 8.4em;
  width: 9.4em;
}

/* ---- shared avatars ---- */
.av {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}
.av--rose {
  background: linear-gradient(140deg, #e9a3b4, #c76d86);
}
.av--amber {
  background: linear-gradient(140deg, #e6c074, #c79338);
}
.av--slate {
  background: linear-gradient(140deg, #8b93ad, #555d76);
}
.av--violet {
  background: linear-gradient(140deg, #b3a5ea, #7c6acb);
}

/* ---- Angel Investors card ---- */
.hv__angels {
  position: absolute;
  top: 7.4em;
  left: 0.6em;
  width: 19.4em;
  border-radius: 1.5em;
  box-shadow: 0 3em 5em -2.4em rgba(20, 18, 40, 0.5);
}
.angels__bar {
  display: flex;
  align-items: center;
  gap: 0.7em;
  background: var(--ink);
  color: #fff;
  border-radius: 1.5em 1.5em 0 0;
  padding: 0.95em 1.2em;
  font-size: 1.1em;
  font-weight: 600;
  white-space: nowrap;
}
.angels__body {
  background: #fff;
  border-radius: 0 0 1.5em 1.5em;
  padding: 0.55em 0.85em 0.85em;
}
.angels__row {
  display: flex;
  align-items: center;
  gap: 0.7em;
  padding: 0.55em 0.35em;
}
.angels__row + .angels__row {
  border-top: 1px solid #efeef5;
}
.av {
  width: 2.5em;
  height: 2.5em;
  font-size: 0.92em;
}
.angels__meta {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  flex: 1;
}
.angels__meta strong {
  font-size: 1.05em;
  font-weight: 700;
}
.angels__meta em {
  font-style: normal;
  font-size: 0.78em;
  color: var(--muted);
}
.angels__rate {
  font-size: 0.82em;
  font-weight: 600;
}
.angels__rate i {
  color: #d8a64a;
  font-style: normal;
}

/* ---- Funded by Public ---- */
.hv__funded {
  position: absolute;
  top: 23.6em;
  left: 41em;
  display: flex;
  flex-direction: column;
  gap: 0.45em;
}
.funded__avatars {
  display: flex;
}
.funded__avatars .av {
  width: 2.7em;
  height: 2.7em;
  border: 0.22em solid #fff;
}
.funded__avatars .av:last-child {
  margin-left: -0.9em;
}
.funded__label {
  font-size: 0.82em;
  font-weight: 600;
  color: #2a2540;
}

/* ---- Acorn badge ---- */
.hv__badge {
  position: absolute;
  top: 21.5em;
  left: 14.4em;
  width: 9.4em;
  height: 9.4em;
  filter: drop-shadow(0 1em 1.6em rgba(0, 0, 0, 0.22));
  animation: spin 26s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ---- Phone ---- */
.hv__phone {
  position: absolute;
  top: 12.6em;
  left: 20.4em;
  width: 19.2em;
  background: #fff;
  border: 0.3em solid #131313;
  border-radius: 3.2em;
  padding: 1.7em 1.5em 2em;
  box-shadow: 0 4em 7em -3em rgba(20, 18, 40, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.phone__top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.phone__title {
  font-size: 0.92em;
  font-weight: 700;
  letter-spacing: 0.05em;
}
.phone__title i {
  font-style: normal;
}
.phone__orb {
  width: 6.6em;
  height: 6.6em;
  border-radius: 50%;
  background: var(--ink);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 1.5em;
}
.phone__orb svg {
  width: 3.1em;
  height: 3.1em;
}
.phone__name {
  font-size: 1.85em;
  font-weight: 700;
  margin-top: 0.5em;
  line-height: 1.1;
}
.phone__role {
  font-size: 0.86em;
  color: var(--muted);
}
.phone__chips {
  display: flex;
  gap: 0.55em;
  margin-top: 0.95em;
}
.chip {
  width: 2.5em;
  height: 2.5em;
  border-radius: 0.8em;
  background: var(--ink);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9em;
  letter-spacing: 0.04em;
}
.phone__hatch {
  width: 78%;
  height: 1.3em;
  margin-top: 1.15em;
  background: repeating-linear-gradient(
    -52deg,
    #1b1b1b 0 0.18em,
    transparent 0.18em 0.78em
  );
}
.phone__deposit {
  font-size: 0.94em;
  font-weight: 600;
  margin-top: 1.1em;
  white-space: nowrap;
}
.phone__deposit i {
  font-style: normal;
  color: var(--muted-soft);
  margin: 0 0.15em;
}
.phone__cta {
  margin-top: 1.05em;
  background: var(--ink);
  color: #fff;
  font-weight: 600;
  font-size: 0.96em;
  border-radius: 999px;
  padding: 0.82em 2.3em;
}

/* ---- Fund cards (shared) ---- */
.hv__pubfund,
.hv__invfund {
  position: absolute;
  width: 18.6em;
  border-radius: 1.5em;
  padding: 1.15em 1.25em;
}
.hv__pubfund {
  top: 33em;
  right: 0.6em;
  background: #fff;
  box-shadow: 0 3em 5em -2.4em rgba(20, 18, 40, 0.45);
}
.hv__invfund {
  top: 44.6em;
  right: 2.4em;
  background: var(--ink-card);
  box-shadow: 0 3em 5.5em -2.2em rgba(20, 18, 40, 0.6);
}
.fund__head {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.fund__head strong {
  font-size: 1.18em;
  font-weight: 700;
}
.hv__invfund .fund__head strong {
  color: #fff;
}
.fund__sub {
  font-size: 0.78em;
  color: var(--muted);
  margin-top: 0.1em;
}
.fund__sub--dark {
  color: #8f8f9c;
}
.fund__raised {
  font-size: 0.9em;
  font-weight: 600;
  margin-top: 0.75em;
}
.fund__raised--dark {
  color: #fff;
}
.fund__raised i {
  font-style: normal;
  color: var(--muted-soft);
  margin: 0 0.15em;
}
.fund__avatars {
  display: flex;
  position: absolute;
  right: 1.25em;
  bottom: 1.15em;
}
.fund__avatars .av {
  width: 2.05em;
  height: 2.05em;
  font-size: 0.78em;
  border: 0.2em solid #fff;
}
.hv__invfund .fund__avatars .av {
  border-color: var(--ink-card);
}
.fund__avatars .av:last-child {
  margin-left: -0.7em;
}
</style>
