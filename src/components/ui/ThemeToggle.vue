<script setup>
import { Moon, Sun } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    class="grid size-11 cursor-pointer place-items-center text-muted transition-colors hover:text-accent"
    :aria-label="isDark ? 'Passer à la version claire' : 'Passer à la version sombre'"
    @click="toggleTheme"
  >
    <component :is="isDark ? Sun : Moon" :size="20" aria-hidden="true" />
  </button>
</template>
