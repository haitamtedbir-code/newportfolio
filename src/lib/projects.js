export const projects = [
  {
    index: '/01 · HEALTHTECH & IA',
    title: 'MediNOTE AI',
    subtitle: 'Plateforme intelligente de transcription médicale et de génération de notes cliniques.',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    desc: 'MediNOTE AI automatise la rédaction des comptes rendus médicaux à partir d’enregistrements vocaux de consultation, permettant aux médecins de gagner du temps et d’améliorer la traçabilité clinique.',
    points: [
      'Pipeline de traitement audio vers texte médical structuré (anamnèse, diagnostic, prescription).',
      'Interface web et mobile épurée pensée pour une utilisation rapide en cabinet.',
      'Documentation technique complète et déploiement continu sur Netlify.'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Speech-to-Text IA', 'HealthTech', 'Netlify'],
    link: 'https://medinoteai.netlify.app/'
  },
  {
    index: '/02 · PORTAIL HOSPITALIER',
    title: 'CareSync Portal',
    subtitle: 'Système intégré de gestion patient, triage hospitalier et stock pharmaceutique.',
    img: '/assets/caresync/dashboard.jpg',
    desc: 'CareSync fluidifie le parcours patient entre l’accueil, le secrétariat médical, les praticiens et la pharmacie hospitalière grâce à une architecture multi-rôles.',
    points: [
      'Portail externe patient permettant la soumission de demandes de triage et la prise de rendez-vous.',
      'Assignation intelligente des dossiers aux médecins par le secrétariat.',
      'Module de gestion de stock intégrant le référentiel des médicaments au Maroc et widget assistant patient.'
    ],
    tags: ['Full-Stack Web', 'JavaScript', 'Assistant IA', 'Gestion Hospitalière', 'UX Santé'],
    link: null
  },
  {
    index: '/03 · IMAGERIE MÉDICALE & IA',
    title: 'Segmentation IRM cérébrale',
    subtitle: 'Segmentation des tissus cérébraux sur une IRM T1 : LCR, substance grise et substance blanche.',
    img: '/projects/segmentation-irm/assets/img/carte.png',
    desc: 'Projet de traitement d’images médicales consacré à la segmentation d’une IRM cérébrale T1 (volume MRHead.nrrd de 256 × 256 × 130 voxels). Le pipeline isole le cerveau, analyse son histogramme puis compare le seuillage, Otsu multiple et les k-moyennes pour distinguer le liquide céphalo-rachidien (LCR), la substance grise (SG) et la substance blanche (SB).',
    points: [
      'Construction d’un réseau de traitement dans MeVisLab : masque cérébral, histogramme et classification des tissus.',
      'Comparaison de trois approches : seuils d’intensité, Otsu multiple (3 seuils) et k-moyennes.',
      'Évaluation par coefficient Dice face à une segmentation manuelle sur la coupe 65.',
      'Visualisation des masques, cartes colorées et volumes estimés pour les trois tissus.'
    ],
    tags: ['Imagerie médicale', 'IRM T1', 'MeVisLab', 'Segmentation', 'Otsu', 'K-means', 'Coefficient Dice'],
    link: 'https://irm-brain-tissue.netlify.app/#1',
    presentationLink: '/projects/segmentation-irm/index.html'
  },
  {
    index: '/04 · PRODUIT & ENTREPRENEURIAT',
    title: 'DarLunch',
    subtitle: 'Service de livraison de repas faits maison pour étudiants à 39 DH.',
    img: '/assets/darlunch/menu.jpg',
    desc: 'DarLunch apporte le goût du fait maison aux étudiants et aux actifs de Casablanca et Mohammedia, avec un plat différent chaque jour, livré frais le midi.',
    points: [
      'Conception de l’identité visuelle, du logo et du site web responsive.',
      'Création d’un menu hebdomadaire inspiré de la cuisine marocaine, proposé à 39 DH par repas.',
      'Production du film de marque et de supports visuels cohérents avec l’identité DarLunch.',
      'Site officiel et commande directe par WhatsApp.'
    ],
    tags: ['Branding', 'Web Design', 'HTML/CSS/JS', 'Food', 'Produit'],
    link: 'https://darlunch.ma'
  }
];
