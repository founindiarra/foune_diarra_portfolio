<script setup>
import SectionLink from './SectionLink.vue'

defineProps({
  sectionId: { type: String, required: true },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary'].includes(value),
  },
})

const variants = {
  primary: 'border-action bg-action shadow-lg shadow-action/30 text-white hover:border-action-hover hover:bg-action-hover',
  secondary: 'border-accent text-ink hover:bg-accent/15',
}
</script>

<template>
  <SectionLink
    :section-id="sectionId"
    class="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-7 py-3 font-semibold transition duration-200 hover:-translate-y-0.5"
    :class="variants[variant]"
  >
    <slot />
  </SectionLink>
</template>
