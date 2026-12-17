# Portfolio — Haitam Tedbir (React + Tailwind + Framer Motion)

## Lancer
```
npm install
npm run dev      # développement
npm run build    # production (dossier dist/)
```

## Déployer
Netlify : build `npm run build`, dossier de publication `dist`.

## Structure
- `src/components/` : Hero, About, Experience, Projects, Skills, Statement, Process, Education (formation + certifications), Contact
- `src/lib/data.js` : projets, compétences, contact ; `src/lib/career.js` : expériences, formation, certifications
- `src/lib/projects.js` : contenu des fiches détaillées (modales)
- `public/assets/` : tes images

## Animations
Titres lettre par lettre (flou), hero orchestré avec parallaxe, compteurs, images en clip-path,
filtre de projets animé, modale, section plein écran au scroll, méthodologie en défilement horizontal,
mots géants au scroll, toggle contact animé, curseur personnalisé, défilement fluide (Lenis).
Le mode « réduire les animations » du système est respecté.
