<script setup>
import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-vue-next'
import PageSection from '@/components/ui/PageSection.vue'
import { useContent } from '@/composables/useContent'

const experiences = useContent('experiences')
</script>

<template>
  <PageSection id="experiences" :icon="BriefcaseBusiness" title="Mon" accent="expérience">
    <ul class="space-y-6">
      <li
        v-for="experience in experiences"
        :key="experience.id"
        v-reveal
        class="grid gap-8 rounded-2xl border border-line/60 bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:px-14 lg:py-[clamp(3rem,9svh,6rem)]"
      >
        <div>
          <h3 class="text-2xl font-extrabold tracking-tight lg:text-5xl">{{ experience.company }}</h3>
          <p class="mt-2 text-lg font-semibold text-pretty text-accent lg:mt-4 lg:text-2xl">{{ experience.role }}</p>
          <ul class="mt-6 space-y-3 text-muted lg:mt-8 lg:space-y-4 lg:text-xl">
            <li class="flex gap-3">
              <CalendarDays :size="20" class="pop mt-0.5 shrink-0 text-accent lg:size-6" aria-hidden="true" />
              {{ experience.period }}
            </li>
            <li class="flex gap-3">
              <MapPin :size="20" class="pop mt-0.5 shrink-0 text-accent lg:size-6" aria-hidden="true" />
              {{ experience.location }}
            </li>
          </ul>
        </div>
        <p v-reveal="200" class="text-lg leading-relaxed text-pretty text-muted lg:self-center lg:text-2xl lg:leading-relaxed">
          {{ experience.description }}
        </p>
      </li>
    </ul>
  </PageSection>
</template>
