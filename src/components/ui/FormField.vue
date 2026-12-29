<script setup>
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })

defineProps({
  label: { type: String, required: true },
  error: { type: String, default: '' },
  multiline: { type: Boolean, default: false },
  /** Occupe toute la largeur du formulaire. */
  wide: { type: Boolean, default: false },
})

const model = defineModel({ type: String, required: true })
const id = useId()
</script>

<template>
  <div :class="{ 'sm:col-span-2': wide }">
    <label :for="id" class="font-medium">{{ label }}</label>
    <component
      :is="multiline ? 'textarea' : 'input'"
      :id="id"
      v-bind="$attrs"
      :value="model"
      :rows="multiline ? 6 : undefined"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-erreur` : undefined"
      class="mt-2 block min-h-12 scroll-mt-32 w-full rounded-xl border bg-page px-4 py-3 transition-colors hover:border-accent"
      :class="[error ? 'border-danger' : 'border-line', { 'short:h-32 tall:h-48': multiline }]"
      @input="model = $event.target.value"
    />
    <p v-if="error" :id="`${id}-erreur`" class="mt-2 text-sm text-danger">{{ error }}</p>
  </div>
</template>
