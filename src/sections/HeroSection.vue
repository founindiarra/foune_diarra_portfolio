<script setup>
import { Mail, Rocket } from 'lucide-vue-next'
import ButtonLink from '@/components/ui/ButtonLink.vue'
import ProfilePortrait from '@/components/ui/ProfilePortrait.vue'
import WaveDivider from '@/components/ui/WaveDivider.vue'
import { useProfile } from '@/composables/useProfile'

const { profile } = useProfile()
</script>

<template>
  <section
    id="accueil"
    tabindex="-1"
    aria-labelledby="accueil-titre"
    class="hero relative flex min-h-[calc(100svh-clamp(3rem,10svh,6.5rem))] flex-col overflow-hidden pt-18"
  >
    <div
      class="container-page grid flex-1 content-evenly items-center gap-11 py-6 sm:gap-16 sm:py-10 short:gap-10 short:py-5 desktop:grid-cols-[1.12fr_1fr] desktop:content-center desktop:gap-14"
    >
      <!-- En haut sur mobile et tablette, à gauche sur ordinateur. -->
      <ProfilePortrait
        :photo="profile.photo"
        :initials="profile.initials"
        :slogan="profile.slogan"
      />

      <div>
        <h1 id="accueil-titre" class="animate-rise text-[clamp(2.875rem,6.2vw,6rem)] handheld:lg:text-6xl handheld:lg:leading-none leading-[1.05]">
          {{ profile.firstName }} <span class="text-accent">{{ profile.lastName }}</span>
        </h1>
        <p class="animate-rise mt-2 text-2xl font-bold [--delay:0.12s] sm:text-3xl desktop:text-4xl">{{ profile.title }}</p>
        <span class="underline-draw mt-3 sm:mt-5 block h-1 w-24 rounded-full bg-action" aria-hidden="true"></span>
        <p class="animate-rise mt-3 max-w-[32rem] text-[1.0625rem] leading-normal sm:mt-6 sm:text-lg sm:leading-relaxed desktop:max-w-[35rem] desktop:text-xl desktop:leading-relaxed text-pretty text-muted [--delay:0.28s]">
          {{ profile.shortIntroduction }}
        </p>
        <div class="animate-rise mt-5 flex flex-col gap-3 sm:mt-9 sm:gap-4 handheld:lg:landscape:mt-6 [--delay:0.4s] sm:flex-row">
          <ButtonLink section-id="projets">
            <Rocket
              :size="18"
              aria-hidden="true"
              class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-1"
            />
            Découvrir mes projets
          </ButtonLink>
          <ButtonLink section-id="contact" variant="secondary">
            <Mail
              :size="18"
              aria-hidden="true"
              class="transition-transform duration-300 group-hover:-rotate-12"
            />
            Me contacter
          </ButtonLink>
        </div>
      </div>
    </div>

    <!-- La vague prend la couleur du panneau lavande « À propos » qui suit. -->
    <WaveDivider class="text-panel" />
  </section>
</template>

<style scoped>
.hero {
  background:
    radial-gradient(44rem 40rem at 26% 42%, var(--glow), transparent 70%),
    radial-gradient(28rem 24rem at 100% 90%, var(--glow), transparent 70%);
}

.underline-draw {
  transform-origin: left;
  animation: draw-line 0.6s ease-out 0.35s both;
}

@keyframes draw-line {
  from {
    transform: scaleX(0);
  }
}
</style>
