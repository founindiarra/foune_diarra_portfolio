<script setup>
import { FolderKanban } from 'lucide-vue-next'
import PageSection from '@/components/ui/PageSection.vue'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import { useContent } from '@/composables/useContent'

const projects = useContent('projects')
</script>

<template>
  <PageSection id="projets" :icon="FolderKanban" title="Mes" accent="projets">
    <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <li v-for="(project, index) in projects" :key="project.id" v-reveal="index * 120">
        <ProjectCard :project="project" />
      </li>
    </ul>
  </PageSection>
</template>
