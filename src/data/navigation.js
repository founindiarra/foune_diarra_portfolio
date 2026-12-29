import {
  BriefcaseBusiness,
  CodeXml,
  FolderKanban,
  GraduationCap,
  House,
  Mail,
  UserRound,
} from 'lucide-vue-next'

/** Sections du site, dans l'ordre d'affichage. `id` sert d'ancre dans la page. */
export const sections = [
  { id: 'accueil', label: 'Accueil', icon: House },
  { id: 'a-propos', label: 'À propos', icon: UserRound },
  { id: 'competences', label: 'Compétences', icon: CodeXml },
  { id: 'projets', label: 'Projets', icon: FolderKanban },
  { id: 'experiences', label: 'Expériences', icon: BriefcaseBusiness },
  { id: 'formations', label: 'Formations', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
]
