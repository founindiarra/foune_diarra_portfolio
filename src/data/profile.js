/**
 * Informations personnelles affichées sur le site.
 *
 * Photo : placer le fichier dans `public/images/profile/`, puis remplacer `photo: null` par
 * photo: { src: '/images/profile/foune-diarra.webp', alt: 'Portrait de Foune Diarra' }
 */
export const profile = {
  name: 'Foune Diarra',
  firstName: 'Foune',
  lastName: 'Diarra',
  initials: 'FD',
  title: 'Développeuse Web & Mobile',
  location: "Abidjan, Côte d'Ivoire",
  slogan: 'Concevoir. Développer. Innover.',
  tagline: 'Je donne vie à vos idées grâce au code.',
  shortIntroduction:
    'Je conçois et développe des applications web et mobiles modernes, fonctionnelles et adaptées aux besoins des utilisateurs.',
  /** Un paragraphe par ligne, dans la section « À propos ». */
  presentation: [
    'Je suis Foune Diarra, développeuse Web & Mobile passionnée par la conception et le développement de solutions numériques.',
    "Titulaire d'une Licence en Réseaux et Sécurité Informatiques, j'ai développé mes compétences dans le domaine du développement web et mobile à travers mes formations, mes projets et mes expériences professionnelles.",
    "J'interviens dans la conception et le développement d'applications web et mobiles en utilisant différentes technologies.",
    "J'aime apprendre, relever de nouveaux défis techniques et transformer des idées en solutions fonctionnelles et accessibles. Mon objectif est de continuer à évoluer dans le développement informatique et de contribuer à des projets innovants.",
  ],
  photo: { src: '/images/profile/foune-diarra.webp', alt: 'Portrait de Foune Diarra' },
  /** CV : placer le PDF dans `public/documents/` et indiquer son chemin. Le bouton du menu apparaît alors. */
  cvUrl: null,
  /**
   * Coordonnées : remplacer null par la vraie valeur, entre guillemets.
   * E-mail : adresse seule. WhatsApp : numéro avec l'indicatif du pays.
   * LinkedIn et GitHub : adresse https complète.
   */
  contact: {
    email: null,
    whatsapp: null,
    linkedin: null,
    github: null,
  },
}
