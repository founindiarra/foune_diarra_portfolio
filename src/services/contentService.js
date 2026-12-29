import { education } from '@/data/education'
import { experiences } from '@/data/experiences'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skillCategories } from '@/data/skills'
import { getJson, isApiConfigured } from './http'

/** Contenu local, affiché tant que l'API n'est pas configurée ou ne répond pas. */
export const localContent = {
  profile,
  skills: skillCategories,
  projects,
  experiences,
  education,
}

/** Les routes (`/profile`, `/projects`…) sont provisoires : à ajuster avec le backend Express. */
export async function fetchContent(name) {
  return isApiConfigured ? getJson(`/${name}`) : localContent[name]
}
