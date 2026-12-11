export const u = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
export const fallback = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/assets/presentation-haitam.jpg' }

export const services = [
  {
    label: 'IA & santé', title: 'IA appliquée à la santé', project: 'projet-0', img: '/assets/services/ai-health-v2.png',
    text: 'De la consultation à la note structurée : je conçois des outils d’IA qui réduisent la charge administrative des praticiens.',
    points: [
      'Transcription audio vers notes cliniques structurées',
      'Modèles speech-to-text et IA générative',
      'Relecture et validation obligatoires par le médecin',
      'Architecture documentée et déployée en production',
    ],
  },
  {
    label: 'Web', title: 'Plateformes web & portails', project: 'projet-1', img: '/assets/caresync/dashboard.jpg',
    text: 'Des interfaces rapides, accessibles et pensées pour le terrain, du portail patient à la gestion hospitalière.',
    points: [
      'Interfaces React / JavaScript responsives',
      'Portails patients et espaces multi-rôles',
      'Triage, stocks et suivi hospitalier',
      'Assistant IA intégré à l’interface',
      'Déploiement et mise en ligne',
    ],
  },
  {
    label: 'Data', title: 'Data science & bases de données', project: 'projet-2', img: u('1551288049-bebda4e38f71'),
    text: 'Je transforme des données brutes en informations exploitables, avec des pipelines propres et reproductibles.',
    points: [
      'Prétraitement et nettoyage sous Python / Pandas',
      'Modélisation relationnelle SQL / MySQL',
      'Traitement du signal et machine learning',
      'Moteurs d’inférence logique en Prolog',
    ],
  },
  {
    label: 'Produit', title: 'Produit digital, UX & vidéo', project: 'projet-3', img: '/assets/services/product-ux.jpg',
    text: 'De l’idée au lancement : identité, expérience utilisateur et contenus vidéo pour faire vivre un produit.',
    points: [
      'Branding et identité visuelle',
      'Web design et e-commerce',
      'Montage vidéo (Premiere Pro, After Effects)',
      'Optimisation des contenus pour chaque plateforme',
    ],
  },
]

// Image découpée en 6 bandes verticales décalées, qui s'assemblent une à une
export const strips = [
  { a: 0.0, h: 0.86 }, { a: 0.14, h: 0.8 }, { a: 0.0, h: 0.92 },
  { a: 0.22, h: 0.7 }, { a: 0.06, h: 0.88 }, { a: 0.3, h: 0.7 },
]
export const order = [0, 3, 1, 5, 2, 4] // ordre d'apparition « aléatoire » mais fixe

export const HR = 0.18 // hauteur du reflet (fraction de la hauteur de l'image)
