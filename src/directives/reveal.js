let observer = null

function getObserver() {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  return observer
}

/**
 * `v-reveal` : fait apparaître l'élément en douceur la première fois qu'il entre à l'écran.
 * `v-reveal="150"` : même effet, avec 150 ms de décalage.
 */
export const reveal = {
  mounted(element, { value }) {
    if (value) element.style.setProperty('--delay', `${value}ms`)
    element.classList.add('reveal')
    getObserver().observe(element)
  },
  unmounted(element) {
    getObserver().unobserve(element)
  },
}
