import { shallowRef } from 'vue'
import { fetchContent, localContent } from '@/services/contentService'

const cache = new Map()

/**
 * Contenu partagé entre les composants. Les données locales s'affichent tout de suite,
 * puis sont remplacées par celles de l'API quand elle est configurée.
 */
export function useContent(name) {
  if (!cache.has(name)) {
    const content = shallowRef(localContent[name])
    cache.set(name, content)
    fetchContent(name)
      .then((data) => {
        content.value = data
      })
      .catch((error) => {
        console.error(`Contenu « ${name} » indisponible, données locales conservées.`, error)
      })
  }
  return cache.get(name)
}
