<script setup>
import { Mail } from 'lucide-vue-next'
import ContactForm from '@/components/ui/ContactForm.vue'
import PageSection from '@/components/ui/PageSection.vue'
import TechIcon from '@/components/ui/TechIcon.vue'
import { useProfile } from '@/composables/useProfile'

const { contactLinks } = useProfile()
</script>

<template>
  <PageSection id="contact" :icon="Mail" title="Me" accent="contacter">
    <div class="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
      <div v-reveal>
        <p class="max-w-[28rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed text-pretty text-muted">
          Vous avez un projet ou une opportunité à me proposer&nbsp;? Écrivez-moi, je serai ravie d'en
          discuter avec vous.
        </p>

        <ul class="mt-8 space-y-5 lg:text-lg short:mt-6 short:space-y-4 tall:space-y-7">
          <li
            v-for="(link, index) in contactLinks"
            :key="link.id"
            v-reveal="index * 100"
            class="flex items-center gap-4"
          >
            <span
              class="pop grid size-12 tall:size-14 shrink-0 place-items-center rounded-full bg-action text-white"
              aria-hidden="true"
            >
              <Mail v-if="link.id === 'email'" :size="20" />
              <span v-else-if="link.id === 'linkedin'" class="text-lg leading-none font-extrabold">
                in
              </span>
              <TechIcon v-else :name="link.id" :size="20" plain />
            </span>
            <div class="min-w-0">
              <p class="font-bold">{{ link.label }}</p>
              <a
                v-if="link.url"
                :href="link.url"
                :target="link.id === 'email' ? undefined : '_blank'"
                rel="noopener noreferrer"
                class="break-words text-muted underline underline-offset-4 transition-colors hover:text-accent"
              >
                {{ link.text }}
              </a>
              <p v-else class="text-muted">Bientôt disponible</p>
            </div>
          </li>
        </ul>

        <p class="mt-10 font-script text-3xl leading-tight sm:-rotate-3 sm:text-4xl short:mt-7">
          Ensemble, réalisons vos projets&nbsp;!
        </p>
      </div>

      <ContactForm v-reveal="150" />
    </div>
  </PageSection>
</template>
