import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

/** Suit la section visible au milieu de l'écran, pour la signaler dans le menu. */
export function useActiveSection(ids) {
  const router = useRouter()
  const activeId = ref(ids[0])
  let observer = null

  onMounted(async () => {
    // Les sections n'existent dans la page qu'une fois la route initiale affichée.
    await router.isReady()
    await nextTick()

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) activeId.value = visible.target.id
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { activeId }
}
