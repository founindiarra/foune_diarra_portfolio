<script setup>
import { nextTick } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { scrollBehaviorPreference } from '@/utils/motion'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  sectionId: { type: String, required: true },
})

const route = useRoute()

async function goToSection(event, navigate) {
  const isSameHash = route.hash === `#${props.sectionId}`
  await navigate(event)
  // Clic avec Ctrl, Maj, etc. : le navigateur ouvre le lien ailleurs, rien à faire ici.
  if (!event.defaultPrevented) return

  await nextTick()
  const section = document.getElementById(props.sectionId)
  if (isSameHash) section?.scrollIntoView({ behavior: scrollBehaviorPreference() })
  section?.focus({ preventScroll: true })
}
</script>

<template>
  <RouterLink v-slot="{ href, navigate }" :to="{ name: 'home', hash: `#${sectionId}` }" custom>
    <a v-bind="$attrs" :href="href" @click="goToSection($event, navigate)"><slot /></a>
  </RouterLink>
</template>
