<script setup>
import { GraduationCap } from 'lucide-vue-next'
import PageSection from '@/components/ui/PageSection.vue'
import { useContent } from '@/composables/useContent'

const education = useContent('education')
</script>

<template>
  <PageSection id="formations" :icon="GraduationCap" title="Mes" accent="formations">
    <ul class="ml-2 max-w-3xl lg:max-w-none">
      <li
        v-for="item in education"
        :key="item.id"
        v-reveal
        class="group relative border-l-2 border-transparent pb-12 pl-8 last:pb-0 sm:pl-12 lg:pb-[clamp(2.5rem,8svh,5rem)] lg:pl-16"
      >
        <span
          class="draw-line absolute inset-y-0 -left-0.5 w-0.5 bg-action group-last:hidden"
          aria-hidden="true"
        ></span>
        <span
          class="pop absolute top-0 -left-[0.6875rem] size-5 lg:-left-[0.9375rem] lg:size-7 rounded-full border-4 border-page bg-action"
          aria-hidden="true"
        ></span>
        <p class="text-sm font-semibold text-accent lg:text-lg">{{ item.isDegree ? 'Diplôme' : 'Formation' }}</p>
        <h3 class="mt-1 text-xl font-bold text-pretty sm:text-2xl lg:text-4xl">{{ item.title }}</h3>
        <p v-if="item.school" class="mt-2 text-lg lg:text-2xl">{{ item.school }}</p>
        <p v-if="item.period" class="mt-1 text-muted lg:text-xl">{{ item.period }}</p>
      </li>
    </ul>
  </PageSection>
</template>
