<script setup>
/** Cadre commun des sections : ancre, espacement et titre bicolore avec icône. */
defineProps({
  id: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  /** Début du titre, dans la couleur du texte. */
  title: { type: String, required: true },
  /** Fin du titre, en violet. */
  accent: { type: String, required: true },
  /** Panneau lavande, identique dans les deux thèmes. */
  panel: { type: Boolean, default: false },
})
</script>

<template>
  <section
    :id="id"
    tabindex="-1"
    :data-theme="panel ? 'light' : undefined"
    :aria-labelledby="`${id}-titre`"
    class="flex section-screen items-center text-ink"
    :class="panel ? 'bg-panel' : 'border-b border-line/60'"
  >
    <div class="container-page">
      <h2 :id="`${id}-titre`" v-reveal class="flex items-center gap-4 text-3xl sm:text-4xl lg:text-5xl">
        <component :is="icon" :size="34" class="pop shrink-0 text-accent lg:size-11" aria-hidden="true" />
        <span>{{ title }} <span class="text-accent">{{ accent }}</span></span>
      </h2>
      <div class="mt-10 sm:mt-12 short:mt-6"><slot /></div>
    </div>
  </section>
</template>
