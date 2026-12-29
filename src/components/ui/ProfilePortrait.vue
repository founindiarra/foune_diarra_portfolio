<script setup>
import { Camera, CodeXml } from 'lucide-vue-next'

defineProps({
  /** { src, alt } ou null tant que la photo n'est pas fournie. */
  photo: { type: Object, default: null },
  initials: { type: String, required: true },
  slogan: { type: String, required: true },
})
</script>

<template>
  <div class="mx-auto flex w-full max-w-2xl items-center justify-center sm:handheld:mx-0 sm:handheld:justify-start gap-9 sm:gap-14 desktop:gap-8">
    <div class="flex flex-col items-start gap-2 sm:gap-6 short:handheld:gap-3">
      <CodeXml
        :size="64"
        :stroke-width="1.5"
        class="animate-rise size-9 -rotate-6 text-accent [--delay:0.6s] sm:size-16 short:handheld:size-11"
        aria-hidden="true"
      />
      <p class="font-script -rotate-6 text-[1.625rem] leading-tight sm:text-4xl short:handheld:text-[1.75rem] desktop:text-[2.75rem]">
        <span v-for="(word, index) in slogan.split(' ')"
          :key="word"
          class="word block"
          :style="{ '--delay': `${0.8 + index * 0.45}s` }">
          {{ word }}
        </span>
      </p>
    </div>

    <div class="float relative aspect-square w-[min(40vw,clamp(8.5rem,22svh,11.5rem))] shrink-0 sm:w-[clamp(11rem,34svh,26rem)] sm:landscape:w-[clamp(11rem,26svh,26rem)] short:handheld:w-44 desktop:w-[clamp(15rem,48svh,24rem)] desktop:min-[87.5rem]:w-[clamp(15rem,48svh,26rem)]">
      <span class="dots absolute -bottom-3 -left-4 h-20 sm:h-28 desktop:-left-8 w-40" aria-hidden="true"></span>

      <span class="halo absolute inset-0 rounded-full" aria-hidden="true"></span>
      <div class="circle relative size-full overflow-hidden rounded-full">
        <img
          v-if="photo"
          :src="photo.src"
          :alt="photo.alt"
          width="800"
          height="800"
          fetchpriority="high"
          class="size-full object-cover"
        />
        <div v-else class="flex size-full flex-col items-center justify-center gap-3 text-ink">
          <span class="text-5xl leading-none font-extrabold sm:text-7xl desktop:text-8xl" aria-hidden="true">
            {{ initials }}
          </span>
          <span class="flex items-center gap-2 text-sm">
            <Camera :size="16" aria-hidden="true" />
            Photo à venir
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.circle {
  background: linear-gradient(145deg, var(--portrait-from), var(--portrait-to));
  border: 3px solid var(--accent);
  animation: appear 0.7s ease-out both;
}

/* Seule l'opacité du halo varie : pas de recalcul de l'ombre à chaque image. */
.halo {
  box-shadow: 0 0 5rem 0.5rem var(--glow);
  animation: breathe 5s ease-in-out infinite alternate;
}

.float {
  animation: float 6s ease-in-out 0.8s infinite alternate;
}

.word {
  animation: write 0.5s ease-out var(--delay) both;
}

.dots {
  background: radial-gradient(circle, var(--accent) 1.5px, transparent 2px) 0 0 / 0.875rem 0.875rem;
  opacity: 0.7;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: scale(0.94);
  }
}

@keyframes breathe {
  from {
    opacity: 0.55;
  }
}

@keyframes float {
  to {
    transform: translateY(-0.75rem);
  }
}

/* Marge négative : les lettres manuscrites débordent un peu de leur boîte. */
@keyframes write {
  from {
    clip-path: inset(-20% 100% -20% -10%);
  }
  to {
    clip-path: inset(-20% -10% -20% -10%);
  }
}
</style>
