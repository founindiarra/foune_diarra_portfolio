/**
 * Technologies confirmées, par catégorie. Pas de niveau ni de pourcentage.
 * `icon` correspond à une entrée de `src/components/ui/TechIcon.vue`.
 */
export const skillCategories = [
  {
    name: 'Développement frontend',
    skills: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Vue.js', icon: 'vue' },
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    name: 'Développement backend',
    skills: [
      { name: 'Node.js', icon: 'node' },
      { name: 'PHP', icon: 'php' },
    ],
  },
  { name: 'Développement mobile', skills: [{ name: 'React Native', icon: 'react' }] },
  { name: 'Bases de données', skills: [{ name: 'MySQL', icon: 'mysql' }] },
  {
    name: 'Outils de développement',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
]
