<script setup>
import { computed } from 'vue'
import { Heart } from 'lucide-vue-next'
import SectionLink from '@/components/ui/SectionLink.vue'
import { useProfile } from '@/composables/useProfile'
import { sections } from '@/data/navigation'

const { profile, contactLinks } = useProfile()
const availableLinks = computed(() => contactLinks.value.filter((link) => link.url))
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line/60 bg-surface/50">
    <div v-reveal class="container-page pt-16 pb-24 lg:pb-12">
      <div class="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p class="text-2xl font-extrabold">
            {{ profile.firstName }} <span class="text-accent">{{ profile.lastName }}</span>
          </p>
          <p class="mt-2 text-muted">{{ profile.title }}</p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <ul class="grid grid-cols-2 gap-x-8 sm:flex sm:flex-wrap sm:gap-x-6">
            <li v-for="section in sections" :key="section.id">
              <SectionLink
                :section-id="section.id"
                class="inline-flex min-h-11 items-center text-muted transition-colors hover:text-accent"
              >
                {{ section.label }}
              </SectionLink>
            </li>
          </ul>
        </nav>
      </div>

      <ul v-if="availableLinks.length" class="mt-8 flex flex-wrap gap-x-6">
        <li v-for="link in availableLinks" :key="link.id">
          <a
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center font-medium transition-colors hover:text-accent"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="mt-10 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:justify-between lg:pr-16">
        <p class="flex items-center gap-2">
          <Heart :size="16" class="fill-accent text-accent" aria-hidden="true" />
          Merci de visiter mon portfolio&nbsp;!
        </p>
        <p>© {{ year }} {{ profile.name }}. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
</template>
