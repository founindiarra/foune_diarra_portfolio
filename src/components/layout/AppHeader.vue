<script setup>
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { CodeXml, Download, Menu, X } from 'lucide-vue-next'
import SectionLink from '@/components/ui/SectionLink.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import { useActiveSection } from '@/composables/useActiveSection'
import { useProfile } from '@/composables/useProfile'
import { sections } from '@/data/navigation'

const { profile } = useProfile()
const { activeId } = useActiveSection(sections.map((section) => section.id))

const isMenuOpen = ref(false)
const header = useTemplateRef('header')
const menuButton = useTemplateRef('menuButton')

function closeMenu() {
  isMenuOpen.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

function onPointerdown(event) {
  if (!header.value?.contains(event.target)) closeMenu()
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerdown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerdown)
})
</script>

<template>
  <header ref="header" class="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-page/90 backdrop-blur-md">
    <div class="container-page flex h-18 items-center justify-between gap-6">
      <SectionLink
        section-id="accueil"
        class="flex min-h-11 items-center gap-3 text-lg font-bold whitespace-nowrap"
        @click="closeMenu"
      >
        <CodeXml :size="28" class="text-accent" aria-hidden="true" />
        <span>{{ profile.firstName }} <span class="text-accent">{{ profile.lastName }}</span></span>
      </SectionLink>

      <div class="flex items-center gap-2">
        <nav class="hidden xl:block" aria-label="Navigation principale">
          <ul class="flex items-center gap-1">
            <li v-for="section in sections" :key="section.id">
              <SectionLink
                :section-id="section.id"
                class="nav-link flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors"
                :class="activeId === section.id ? 'bg-action text-white' : 'text-muted hover:bg-action/15 hover:text-ink'"
                :aria-current="activeId === section.id ? 'location' : undefined"
              >
                <component :is="section.icon" :size="16" aria-hidden="true" />
                {{ section.label }}
              </SectionLink>
            </li>
          </ul>
        </nav>

        <a
          v-if="profile.cvUrl"
          :href="profile.cvUrl"
          download
          class="hidden h-10 items-center gap-2 rounded-full border border-accent px-4 text-sm font-medium whitespace-nowrap transition-colors hover:bg-accent/15 sm:flex"
        >
          Télécharger mon CV
          <Download :size="16" aria-hidden="true" />
        </a>

        <ThemeToggle />

        <button
          ref="menuButton"
          type="button"
          class="-mr-2.5 grid size-11 cursor-pointer place-items-center transition-colors hover:text-accent xl:hidden"
          aria-controls="menu-mobile"
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <component :is="isMenuOpen ? X : Menu" :size="24" aria-hidden="true" />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <nav
        v-show="isMenuOpen"
        id="menu-mobile"
        class="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line/60 bg-page xl:hidden"
        aria-label="Menu mobile"
      >
        <ul class="container-page py-3">
          <li v-for="section in sections" :key="section.id">
            <SectionLink
              :section-id="section.id"
              class="flex min-h-12 items-center gap-4 text-lg transition-colors hover:text-accent"
              :class="activeId === section.id ? 'font-semibold text-accent' : 'text-ink'"
              :aria-current="activeId === section.id ? 'location' : undefined"
              @click="closeMenu"
            >
              <component :is="section.icon" :size="20" class="text-accent" aria-hidden="true" />
              {{ section.label }}
            </SectionLink>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}
</style>
