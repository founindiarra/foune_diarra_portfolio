<script setup>
/** Vague avec liseré violet. La couleur de remplissage vient de la classe `text-…` du parent. */
</script>

<template>
  <svg
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
    class="block h-14 w-full sm:h-20 lg:h-[clamp(5rem,16svh,10rem)]"
  >
    <path
      d="M0 12C240 104 560 118 860 84S1300 26 1440 48V121H0Z"
      fill="currentColor"
    />
    <path
      d="M0 12C240 104 560 118 860 84S1300 26 1440 48"
      stroke="var(--action)"
      stroke-width="4"
      vector-effect="non-scaling-stroke"
      class="rim"
    />
  </svg>
</template>

<style scoped>
.rim {
  animation: draw-rim 1.6s ease-in-out 0.3s both;
}

@keyframes draw-rim {
  from {
    clip-path: inset(-50% 100% -50% 0);
  }
  to {
    clip-path: inset(-50% 0 -50% 0);
  }
}
</style>
