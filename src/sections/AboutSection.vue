<script setup>
import { BriefcaseBusiness, CodeXml, GraduationCap, MapPin, ShieldCheck, UserRound } from 'lucide-vue-next'
import PageSection from '@/components/ui/PageSection.vue'
import { useProfile } from '@/composables/useProfile'

const { profile } = useProfile()

const milestones = [
  { icon: GraduationCap, title: 'Licence', text: 'Réseaux et Sécurité Informatiques' },
  { icon: ShieldCheck, title: 'Formation Wecode', text: 'Cybersécurité' },
  { icon: CodeXml, title: "Formation Digifemme Côte d'Ivoire", text: 'Développement Full Stack' },
  { icon: BriefcaseBusiness, title: 'Stage chez Altech Sakone', text: 'Développement web et mobile' },
]
</script>

<template>
  <PageSection id="a-propos" :icon="UserRound" title="À propos de" accent="moi" panel>
    <div class="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
      <div v-reveal>
        <p class="font-script text-3xl leading-tight text-balance text-accent sm:text-4xl tall:text-5xl">
          {{ profile.tagline }}
        </p>
        <div class="mt-6 max-w-[42rem] space-y-4 text-lg leading-relaxed lg:max-w-none tall:space-y-6 tall:text-xl tall:leading-relaxed text-pretty text-muted">
          <p v-for="(paragraph, index) in profile.presentation" :key="paragraph" v-reveal="(index + 1) * 120">
            {{ paragraph }}
          </p>
        </div>
        <p class="mt-6 flex items-center gap-2 font-medium lg:text-lg">
          <MapPin :size="20" class="pop text-accent" aria-hidden="true" />
          {{ profile.location }}
        </p>
      </div>

      <ul class="divide-y divide-line border-line lg:self-center lg:border-l lg:pl-10">
        <li
          v-for="(item, index) in milestones"
          :key="item.title"
          v-reveal="index * 150"
          class="flex items-center gap-4 py-6 lg:gap-5 lg:text-lg tall:py-8 tall:text-xl"
        >
          <component :is="item.icon" :size="28" class="pop shrink-0 text-accent lg:size-9 tall:size-11" aria-hidden="true" />
          <div>
            <p class="font-bold">{{ item.title }}</p>
            <p class="text-muted">{{ item.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </PageSection>
</template>
