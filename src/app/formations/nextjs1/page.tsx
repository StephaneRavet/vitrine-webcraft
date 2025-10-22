"use client";

import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationNext1Page(
  {
    // params,
  }: {
    params: { link: string };
  }
) {
  return (
    <div>
      <Header />
      <main className="p-8">
        <article className="mx-auto max-w-4xl px-6 py-12">
          <header className="mb-8">
            <h1 className="text-4xl font-extrabold mb-2">
              🎓 Next.js - fondamentaux et bonnes pratiques
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              🕒 <strong>Durée</strong> : 2 jours —{" "}
              <em>
                Projet fil rouge en TypeScript + Tailwind, avec exercices guidés
                à chaque étape
              </em>
            </p>
            <hr className="my-6" />
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🎯 Objectifs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Comprendre les principes fondamentaux de Next.js</li>
              <li>
                Apprendre à structurer une application avec routing, data
                fetching et gestion d’état
              </li>
              <li>
                Intégrer des outils modernes comme TailwindCSS, Prisma, Zod et
                Zustand
              </li>
              <li>
                Déployer une application Next.js sur différentes plateformes
              </li>
              <li>
                Maîtriser les bonnes pratiques de performance, accessibilité et
                CI/CD
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">👥 Public concerné</h2>
            <p className="mb-2">Ce cours s&apos;adresse à :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Développeurs web familiers avec React souhaitant évoluer vers le
                fullstack avec Next.js
              </li>
              <li>
                Équipes techniques cherchant à adopter une stack moderne pour
                leurs projets web
              </li>
              <li>
                Freelances ou créateurs de projets souhaitant industrialiser
                leur développement
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🧠 Prérequis</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Bonne connaissance de JavaScript/TypeScript et React</li>
              <li>
                Aisance avec le terminal, Git et un éditeur de code moderne
              </li>
              <li>Connaissances basiques en back-end (API, base de données)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🗓️ Avant tout</h2>
            <p className="mb-2">Comparatif des gestionnaires de paquets :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong>npm vs Yarn vs pnpm</strong> — rapidité d’installation,
                gestion des lockfiles, support des workspaces et monorepos.
              </li>
              <li>Intégration CI/CD et choix selon votre workflow d’équipe.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4">🗓️ Jour 1</h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Introduction et setup du projet fil rouge
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Création d’une app Next.js en TypeScript</li>
                <li>Installation et configuration de TailwindCSS</li>
                <li>Intégration de shadcn/ui et Radix UI avec Tailwind</li>
                <li>
                  <strong>Exercice</strong> : initialiser le repo et assembler
                  une page d’accueil simple
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Routing et pages
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>File-based routing, pages statiques vs dynamiques</li>
                <li>Catch-all routes et nested routes</li>
                <li>
                  <strong>Exercice</strong> : ajouter pages statiques, dynamic
                  routes et nested routes
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Data fetching & pré-rendering
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <code>getStaticProps</code>, <code>getServerSideProps</code>,{" "}
                  <code>getStaticPaths</code>
                </li>
                <li>Introduction à l’ISR (Incremental Static Regeneration)</li>
                <li>
                  <strong>Exercice</strong> : implémenter SSG, SSR et ISR sur
                  des pages du fil rouge
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                🔹 State management avec Zustand
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Concepts (slices, persist, selectors)</li>
                <li>
                  <strong>Exercice</strong> : gérer un état global (panier ou
                  préférences utilisateur)
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4">🗓️ Jour 2</h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 API Routes, server actions & middleware
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Création d’API Routes en TypeScript</li>
                <li>Utilisation des server actions (Next.js 14+)</li>
                <li>Middleware Next.js et fonctions Edge</li>
                <li>
                  <strong>Exercice</strong> : ajouter un endpoint CRUD, une
                  server action et un middleware de journalisation
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Base de données & ORM
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Introduction à Prisma (ou alternative comme TypeORM)</li>
                <li>Modélisation du schéma, migrations et client Prisma</li>
                <li>
                  <strong>Exercice</strong> : connecter le fil rouge à une base
                  et réaliser un CRUD complet
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Validation de données avec Zod
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Définition de schémas Zod, intégration dans API Routes et
                  formulaires
                </li>
                <li>
                  <strong>Exercice</strong> : valider les payloads d’API et les
                  formulaires du fil rouge
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Styles, images et assets
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>TailwindCSS (purge, classes utilitaires avancées)</li>
                <li>
                  Optimisation du composant <code>Image</code> et du chargement
                  des scripts (<code>Script</code>)
                </li>
                <li>
                  <strong>Exercice</strong> : styliser les composants clés et
                  optimiser les images/assets
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Performance & bonnes pratiques
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Audit Lighthouse (LCP, CLS), bundle splitting</li>
                <li>Pré-fetching, lazy loading, caching</li>
                <li>
                  <strong>Exercice</strong> : réaliser un audit du fil rouge et
                  corriger les points faibles
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                🔹 Déploiement & CI basique
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Comparatif Vercel, Netlify et serveurs custom (Docker,
                  Node.js)
                </li>
                <li>Configuration minimale et pipeline GitHub Actions</li>
                <li>
                  <strong>Exercice</strong> : déployer le projet fil rouge
                </li>
              </ul>
            </div>
          </section>

          <footer className="mt-12 border-t pt-6">
            <h3 className="text-lg font-semibold mb-2">
              📚 Ressources & suite
            </h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Checklist des bonnes pratiques</li>
              <li>Extensions VS Code, docs officielles</li>
              <li>
                Pistes d’approfondissement personnalisées selon vos objectifs
              </li>
            </ul>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
