<script setup>
import { computed } from 'vue'
import {
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siNodedotjs,
  siPhp,
  siReact,
  siTailwindcss,
  siVuedotjs,
  siWhatsapp,
} from 'simple-icons'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 36 },
  /** Couleur du texte au lieu de celle de la marque. */
  plain: { type: Boolean, default: false },
})

const icons = {
  css: siCss,
  git: siGit,
  github: siGithub,
  html5: siHtml5,
  javascript: siJavascript,
  mysql: siMysql,
  node: siNodedotjs,
  php: siPhp,
  react: siReact,
  tailwind: siTailwindcss,
  vue: siVuedotjs,
  whatsapp: siWhatsapp,
}

// Logos peu lisibles sur le fond bleu nuit : on prend une couleur du thème.
const themeColors = { css: 'var(--accent)', github: 'var(--ink)', mysql: 'var(--ink)' }

const icon = computed(() => icons[props.name])
const color = computed(() => {
  if (props.plain) return 'currentColor'
  return themeColors[props.name] ?? `#${icon.value.hex}`
})
</script>

<template>
  <svg v-if="icon" viewBox="0 0 24 24" :width="size" :height="size" :fill="color" aria-hidden="true">
    <path :d="icon.path" />
  </svg>
</template>
