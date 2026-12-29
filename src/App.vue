<script setup>
import { RouterView } from 'vue-router'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import BackToTop from '@/components/layout/BackToTop.vue'
</script>

<template>
  <a
    href="#contenu"
    class="sr-only z-60 rounded-full bg-action px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    @click.prevent="$refs.main.focus()"
  >
    Aller au contenu
  </a>
  <AppHeader />
  <main id="contenu" ref="main" tabindex="-1" class="outline-none">
    <RouterView />
  </main>
  <AppFooter />
  <BackToTop />
</template>
