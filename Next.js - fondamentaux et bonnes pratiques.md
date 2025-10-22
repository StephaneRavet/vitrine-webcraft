# 🎓 Next.js - fondamentaux et bonnes pratiques

🕒 **Durée** : 2 jours  
💻 *Projet fil rouge en TypeScript + Tailwind, avec exercices guidés à chaque étape*

---

## 🎯 Objectifs

- Comprendre les principes fondamentaux de Next.js
- Apprendre à structurer une application avec routing, data fetching et gestion d’état
- Intégrer des outils modernes comme TailwindCSS, Prisma, Zod et Zustand
- Déployer une application Next.js sur différentes plateformes
- Maîtriser les bonnes pratiques de performance, accessibilité et CI/CD

---

## 👥 Public concerné

- Développeurs web familiers avec React souhaitant évoluer vers le fullstack avec Next.js
- Équipes techniques cherchant à adopter une stack moderne pour leurs projets web
- Freelances ou créateurs de projets souhaitant industrialiser leur développement

---

## 🧠 Prérequis

- Bonne connaissance de JavaScript/TypeScript et React
- Aisance avec le terminal, Git et un éditeur de code moderne
- Connaissances basiques en back-end (API, base de données)

---

## 🗓️ Avant tout

- Comparatif des gestionnaires de paquets : **npm vs Yarn vs pnpm**
  - Rapidité d’installation, gestion des lockfiles, support des workspaces et monorepos
  - Intégration CI/CD

---

## 🗓️ Jour 1

### 🔹 Introduction et setup du projet fil rouge

- Création d’une app Next.js en TypeScript  
- Installation et configuration de TailwindCSS  
- Intégration de shadcn/ui et Radix UI avec Tailwind  
- **Exercice** : initialiser le repo et assembler une page d’accueil simple

### 🔹 Routing et pages

- File-based routing, pages statiques vs dynamiques  
- Catch-all routes et nested routes  
- **Exercice** : ajouter pages statiques, dynamic routes et nested routes

### 🔹 Data fetching & pré-rendering

- `getStaticProps`, `getServerSideProps`, `getStaticPaths`  
- Introduction à l’ISR (Incremental Static Regeneration)  
- **Exercice** : implémenter SSG, SSR et ISR sur des pages du fil rouge

### 🔹 State management avec Zustand

- Concepts (slices, persist, selectors)  
- **Exercice** : gérer un état global (panier ou préférences utilisateur)

---

## 🗓️ Jour 2

### 🔹 API Routes, server actions & middleware

- Création d’API Routes en TypeScript  
- Utilisation des server actions (Next.js 14+)  
- Middleware Next.js et fonctions Edge  
- **Exercice** : ajouter un endpoint CRUD, une server action et un middleware de journalisation

### 🔹 Base de données & ORM

- Introduction à Prisma (ou alternative populaire comme TypeORM)  
- Modélisation du schéma, migrations et client Prisma  
- **Exercice** : connecter le fil rouge à une base et réaliser un CRUD complet

### 🔹 Validation de données avec Zod

- Définition de schémas Zod, intégration dans API Routes et formulaires  
- **Exercice** : valider les payloads d’API et les formulaires du fil rouge

### 🔹 Styles, images et assets

- TailwindCSS (purge, classes utilitaires avancées)  
- Optimisation du composant `Image` et du chargement des scripts (`Script`)  
- **Exercice** : styliser les composants clés et optimiser les images/assets

### 🔹 Performance & bonnes pratiques

- Audit Lighthouse (LCP, CLS), bundle splitting  
- Pré-fetching, lazy loading, caching  
- **Exercice** : réaliser un audit du fil rouge et corriger les points faibles

### 🔹 Déploiement & CI basique

- Comparatif Vercel, Netlify et serveurs custom (Docker, Node.js)  
- Configuration minimale et pipeline GitHub Actions  
- **Exercice** : déployer le projet fil rouge

---

## 📚 Ressources & suite

- Checklist des bonnes pratiques  
- Extensions VS Code, docs officielles  
- Pistes d’approfondissement personnalisées selon vos objectifs