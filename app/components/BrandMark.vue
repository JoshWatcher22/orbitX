<script setup>
defineProps({
  size: { type: [Number, String], default: 30 },
  color: { type: String, default: '#131313' }
})
</script>

<template>
  <svg
    class="brand-mark"
    :width="size"
    :height="size"
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
  >
    <g :stroke="color" stroke-width="3.6" stroke-linecap="round">
      <line x1="16" y1="2.5" x2="16" y2="29.5" />
      <line x1="2.5" y1="16" x2="29.5" y2="16" />
      <line x1="6.45" y1="6.45" x2="25.55" y2="25.55" />
      <line x1="25.55" y1="6.45" x2="6.45" y2="25.55" />
    </g>
  </svg>
</template>
