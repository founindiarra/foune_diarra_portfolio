<script setup>
import { ExternalLink } from 'lucide-vue-next'
import ProjectGallery from './ProjectGallery.vue'
import TechIcon from './TechIcon.vue'

defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article
    class="flex h-full flex-col overflow-hidden rounded-2xl border border-line/60 bg-surface transition duration-200 hover:-translate-y-1 hover:border-accent"
  >
    <ProjectGallery :images="project.images" :project-name="project.name" />

    <div class="flex flex-1 flex-col p-6 short:p-5 tall:p-7">
      <p class="text-sm font-semibold text-accent tall:text-base">{{ project.type }}</p>
      <h3 class="mt-1 text-2xl font-extrabold tracking-tight tall:text-3xl">{{ project.name }}</h3>
      <p class="mt-3 mb-6 leading-relaxed short:mt-2 short:mb-3 short:leading-normal tall:text-lg tall:leading-relaxed text-pretty text-muted">{{ project.description }}</p>

      <ul class="mt-auto flex flex-wrap gap-2" aria-label="Technologies utilisées">
        <li
          v-for="(technology, index) in project.technologies"
          :key="technology"
          class="pop rounded-full border border-accent/50 bg-accent/10 px-3 py-1 text-sm font-medium tall:text-base"
          :style="{ '--delay': `${300 + index * 100}ms` }"
        >
          {{ technology }}
        </li>
      </ul>

      <div v-if="project.demoUrl || project.githubUrl" class="mt-6 flex flex-wrap gap-x-6 short:mt-1 short:-mb-2">
        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Voir le projet ${project.name}`"
          class="inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-accent"
        >
          Voir le projet
          <ExternalLink :size="18" aria-hidden="true" />
        </a>
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`GitHub : code de ${project.name}`"
          class="inline-flex min-h-11 items-center gap-2 font-semibold transition-colors hover:text-accent"
        >
          <TechIcon name="github" :size="18" plain />
          GitHub
        </a>
      </div>
    </div>
  </article>
</template>
