/**
 * Projets présentés sur le site.
 *
 * Images : placer les captures dans `public/images/projects/`, puis les ajouter à `images` :
 * { src: '/images/projects/beaute-halal.webp', alt: 'Description de la capture', device: 'desktop' }
 * `device` vaut 'desktop', 'tablet' ou 'phone'. La première image s'affiche en premier.
 * `demoUrl` et `githubUrl` : adresse https complète. Le lien n'apparaît que s'il est renseigné.
 */
export const projects = [
  {
    id: 'beaute-halal',
    name: 'Beauté Halal',
    type: 'Application web',
    description:
      "Projet réalisé en entreprise. Conception complète et participation au développement d'une application web destinée à un salon spécialisé dans les locks.",
    technologies: ['Vue.js', 'Node.js', 'MySQL'],
    images: [
      {
        src: '/images/projects/beaute-halal-ordinateur.webp',
        alt: "Page d'accueil de Beauté Halal sur ordinateur",
        device: 'desktop',
      },
      {
        src: '/images/projects/beaute-halal-tablette.webp',
        alt: "Page d'accueil de Beauté Halal sur tablette",
        device: 'tablet',
      },
      {
        src: '/images/projects/beaute-halal-telephone.webp',
        alt: "Page d'accueil de Beauté Halal sur téléphone",
        device: 'phone',
      },
    ],
    demoUrl: 'https://beautehalal.com/',
    githubUrl: null,
  },
  {
    id: 'gestion-digitale',
    name: 'Gestion Digitale',
    type: 'Application web',
    description:
      "Projet réalisé en entreprise. Conception complète et participation au développement d'une application web de gestion.",
    technologies: ['Vue.js', 'PHP', 'MySQL'],
    images: [
      {
        src: '/images/projects/gestion-digitale-ordinateur.webp',
        alt: 'Tableau de bord de Gestion Digitale sur ordinateur',
        device: 'desktop',
      },
      {
        src: '/images/projects/gestion-digitale-tablette.webp',
        alt: 'Tableau de bord de Gestion Digitale sur tablette',
        device: 'tablet',
      },
      {
        src: '/images/projects/gestion-digitale-telephone.webp',
        alt: 'Tableau de bord de Gestion Digitale sur téléphone',
        device: 'phone',
      },
    ],
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 'cargo-star',
    name: 'Cargo Star',
    type: 'Application mobile',
    description:
      "Projet réalisé en entreprise. Conception complète et participation au développement d'une application mobile.",
    technologies: ['React Native', 'PHP', 'MySQL'],
    images: [],
    demoUrl: null,
    githubUrl: null,
  },
]
