/**
 * Formations. `isDegree` est vrai seulement pour un diplôme confirmé.
 * `school` et `period` peuvent valoir null : la ligne correspondante n'est alors pas affichée.
 */
export const education = [
  {
    id: 'licence-rsi',
    title: 'Licence en Réseaux et Sécurité Informatiques',
    school: null,
    period: 'Obtenue en 2025',
    isDegree: true,
  },
  {
    id: 'wecode-cybersecurite',
    title: 'Formation en cybersécurité',
    school: 'Wecode',
    period: 'De juin à décembre 2025',
    isDegree: false,
  },
  {
    // Titre exact et dates à compléter.
    id: 'digifemme-full-stack',
    title: 'Formation en développement Full Stack',
    school: "Digifemme Côte d'Ivoire",
    period: null,
    isDegree: false,
  },
]
