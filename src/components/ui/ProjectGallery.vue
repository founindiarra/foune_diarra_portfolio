<script setup>
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { Image, Monitor, Pause, Play, Smartphone, Tablet } from 'lucide-vue-next'
import DeviceFrame from './DeviceFrame.vue'
import { scrollBehaviorPreference } from '@/utils/motion'

const DISPLAY_TIME = 3500

const props = defineProps({
  /** [{ src, alt, device }] ; `device` vaut 'desktop', 'tablet' ou 'phone'. */
  images: { type: Array, default: () => [] },
  projectName: { type: String, required: true },
})

const devices = {
  desktop: { label: 'ordinateur', icon: Monitor },
  tablet: { label: 'tablette', icon: Tablet },
  phone: { label: 'téléphone', icon: Smartphone },
}

const root = useTemplateRef('root')
const currentIndex = ref(0)
// Pas de défilement automatique si le visiteur a réduit les animations sur son appareil.
const isPaused = ref(scrollBehaviorPreference() === 'auto')
const isHovered = ref(false)
const isOnScreen = ref(false)
const wasSeen = ref(false)

const isPlaying = computed(
  () => props.images.length > 1 && isOnScreen.value && !isPaused.value && !isHovered.value,
)

let timer = null
let observer = null

watch(isPlaying, (playing) => {
  clearInterval(timer)
  if (playing) {
    timer = setInterval(() => {
      currentIndex.value = (currentIndex.value + 1) % props.images.length
    }, DISPLAY_TIME)
  }
})

function show(index) {
  currentIndex.value = index
  isPaused.value = true
}

function onPointerenter(event) {
  // Au doigt, le survol resterait actif après le toucher.
  if (event.pointerType === 'mouse') isHovered.value = true
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      isOnScreen.value = entry.isIntersecting
      if (entry.isIntersecting) wasSeen.value = true
    },
    { threshold: 0.5 },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
})
</script>

<template>
  <div
    ref="root"
    class="frame relative aspect-[8/5] lg:aspect-[2/1] overflow-hidden"
    @pointerenter="onPointerenter"
    @pointerleave="isHovered = false"
  >
    <template v-if="images.length">
      <div class="stage absolute inset-y-[6%] left-[4%]" :class="images.length > 1 ? 'right-14' : 'right-[4%]'">
        <Transition v-for="(image, index) in images" :key="image.src" name="slide">
          <div v-show="index === currentIndex" class="absolute inset-0 grid place-items-center">
            <DeviceFrame :image="image" :eager="wasSeen" />
          </div>
        </Transition>
      </div>

      <div
        v-if="images.length > 1"
        role="group"
        :aria-label="`Captures de ${projectName}`"
        class="absolute top-1/2 right-2 flex -translate-y-1/2 flex-col rounded-full bg-black/75 p-1 text-white"
      >
        <button
          v-for="(image, index) in images"
          :key="image.src"
          type="button"
          class="grid size-9 cursor-pointer place-items-center rounded-full transition-colors"
          :class="index === currentIndex ? 'bg-action' : 'hover:bg-white/20'"
          :aria-pressed="index === currentIndex"
          :aria-label="`Voir la version ${devices[image.device].label}`"
          @click="show(index)"
        >
          <component :is="devices[image.device].icon" :size="17" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="grid size-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-white/20"
          :aria-label="isPaused ? 'Lancer le défilement' : 'Mettre le défilement en pause'"
          @click="isPaused = !isPaused"
        >
          <component :is="isPaused ? Play : Pause" :size="15" aria-hidden="true" />
        </button>
      </div>
    </template>

    <div v-else class="flex size-full flex-col items-center justify-center gap-2 text-sm">
      <Image :size="28" aria-hidden="true" />
      Image à venir
    </div>
  </div>
</template>

<style scoped>
.frame {
  background: linear-gradient(145deg, var(--portrait-from), var(--portrait-to));
}

.stage {
  container-type: size;
}

/* L'appareil suivant arrive par la droite pendant que le précédent sort par la gauche. */
.slide-enter-active,
.slide-leave-active {
  transition:
    opacity 0.55s ease,
    transform 0.7s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(55%) scale(0.85);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-55%) scale(0.85);
}
</style>
