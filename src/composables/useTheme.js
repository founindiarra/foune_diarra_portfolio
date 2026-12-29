import { computed, ref, watchEffect } from 'vue'

const PAGE_COLORS = { dark: '#0b0722', light: '#fcfaff' }

// Le thème initial est posé par le script de index.html.
const theme = ref(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', PAGE_COLORS[theme.value])
})

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  function toggleTheme() {
    theme.value = isDark.value ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', theme.value)
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la visite en cours.
    }
  }

  return { isDark, toggleTheme }
}
