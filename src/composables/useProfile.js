import { computed } from 'vue'
import { useContent } from './useContent'

export function useProfile() {
  const profile = useContent('profile')

  /** Coordonnées dans l'ordre d'affichage. `url` vaut null tant que la valeur n'est pas renseignée. */
  const contactLinks = computed(() => {
    const { email, whatsapp, linkedin, github } = profile.value.contact
    return [
      { id: 'email', label: 'E-mail', text: email, url: email && `mailto:${email}` },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        text: whatsapp,
        url: whatsapp && `https://wa.me/${whatsapp.replace(/\D/g, '')}`,
      },
      { id: 'linkedin', label: 'LinkedIn', text: 'Voir mon profil', url: linkedin },
      { id: 'github', label: 'GitHub', text: 'Voir mon profil', url: github },
    ]
  })

  return { profile, contactLinks }
}
