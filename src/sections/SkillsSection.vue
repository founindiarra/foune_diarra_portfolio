<script setup>
import { CodeXml } from 'lucide-vue-next'
import PageSection from '@/components/ui/PageSection.vue'
import TechIcon from '@/components/ui/TechIcon.vue'
import { useContent } from '@/composables/useContent'

const categories = useContent('skills')

// Sur grand écran, une colonne par technologie : toutes les tuiles ont la même largeur.
function columnSpan(count) {
  if (count > 2) return 'sm:col-span-2 lg:col-span-6'
  return count === 2 ? 'lg:col-span-2' : 'lg:col-span-1'
}
</script>

<template>
  <PageSection id="competences" :icon="CodeXml" title="Mes" accent="compétences">
    <div class="grid items-end gap-x-4 gap-y-12 short:gap-y-8 sm:grid-cols-2 lg:gap-x-5 lg:grid-cols-6">
      <div
        v-for="category in categories"
        :key="category.name"
        :class="columnSpan(category.skills.length)"
      >
        <h3 v-reveal class="font-bold lg:text-[1.0625rem]">{{ category.name }}</h3>
        <ul
          class="mt-4 grid gap-4 lg:gap-5"
          :class="{
            'grid-cols-2': category.skills.length > 1,
            'sm:grid-cols-3 lg:grid-cols-6': category.skills.length > 2,
          }"
        >
          <li
            v-for="(skill, index) in category.skills"
            :key="skill.name"
            v-reveal="index * 90"
          >
            <div
              class="group flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-line/60 bg-surface px-4 py-7 text-center font-medium lg:gap-4 lg:py-[clamp(1.5rem,4.8svh,3.5rem)] lg:text-xl transition duration-200 hover:-translate-y-1 hover:border-accent"
            >
              <TechIcon
                :name="skill.icon"
                class="logo transition-[scale] lg:size-[clamp(3.25rem,8.5svh,5.5rem)] duration-200 group-hover:scale-120"
                :class="{ 'logo-atom': skill.icon === 'react' }"
              />
              {{ skill.name }}
            </div>
          </li>
        </ul>
      </div>
    </div>
  </PageSection>
</template>

<style scoped>
/* Le logo apparaît, puis flotte doucement. L'atome de React tourne sur lui-même. */
.is-revealed .logo {
  animation:
    pop 0.6s cubic-bezier(0.3, 1.5, 0.5, 1) calc(var(--delay, 0s) + 0.15s) backwards,
    logo-float 4s ease-in-out calc(var(--delay, 0s) + 0.8s) infinite;
}

.is-revealed .logo-atom {
  animation:
    pop 0.6s cubic-bezier(0.3, 1.5, 0.5, 1) calc(var(--delay, 0s) + 0.15s) backwards,
    logo-turn 14s linear infinite;
}

@keyframes logo-float {
  50% {
    translate: 0 -5px;
  }
}

@keyframes logo-turn {
  to {
    rotate: 1turn;
  }
}
</style>
