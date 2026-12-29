<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'
import SectionLink from '@/components/ui/SectionLink.vue'

const isVisible = ref(false)

function onScroll() {
  isVisible.value = window.scrollY > window.innerHeight * 0.6
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-200"
    leave-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
  >
    <SectionLink
      v-if="isVisible"
      section-id="accueil"
      aria-label="Retour en haut de la page"
      class="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-action text-white transition-colors hover:bg-action-hover"
    >
      <ArrowUp :size="20" aria-hidden="true" />
    </SectionLink>
  </Transition>
</template>
