"use client";

import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationTestsTDDPage(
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
              🎓 Formation : Tests & TDD (Test-Driven Development)
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              🕒 <strong>Durée</strong> : 2 jours — 🎯 <strong>Niveau</strong> :
              Intermédiaire à avancé
            </p>
            <hr className="my-6" />
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🎯 Objectifs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Comprendre les enjeux de la qualité logicielle et du testing
                automatisé
              </li>
              <li>Découvrir et maîtriser la pratique du TDD</li>
              <li>
                Savoir rédiger des tests unitaires, d’intégration et end-to-end
              </li>
              <li>Structurer le code pour le rendre testable et maintenable</li>
              <li>Intégrer les tests dans le cycle CI/CD</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">👥 Public concerné</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Développeurs frontend ou backend</li>
              <li>Tech leads et architectes souhaitant intégrer TDD</li>
              <li>
                Équipes agiles cherchant à adopter une démarche pilotée par les
                tests
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🧠 Prérequis</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Connaissance d’un langage web : JavaScript/TypeScript, PHP,
                Python ou Java
              </li>
              <li>Notions de HTML et fonctionnement du web (HTTP)</li>
              <li>Avoir déjà développé une petite application</li>
              <li>Connaissance de base de Git</li>
            </ul>
            <p className="mt-2 text-sm text-gray-600">
              Une mise à niveau express peut être proposée si nécessaire.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Jour 1 — Fondamentaux & découverte du TDD
            </h2>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Introduction aux tests automatisés
              </h3>
              <ul className="list-disc list-inside">
                <li>
                  Intérêt des tests : qualité, stabilité, documentation vivante
                </li>
                <li>Typologie : unitaires, intégration, end-to-end</li>
                <li>
                  Présentation des outils : Vitest, Jest, Testing Library,
                  Cypress
                </li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Bonnes pratiques de tests
              </h3>
              <ul className="list-disc list-inside">
                <li>Tests isolés et déterministes</li>
                <li>Mocks, fakes, stubs, spies</li>
                <li>Structuration du code de test et assertions claires</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Introduction au TDD
              </h3>
              <p className="text-sm text-gray-600">
                Cycle Red → Green → Refactor, principes et différences avec les
                approches classiques.
              </p>
            </div>

            <div className="mt-3 text-sm">
              <strong>Atelier :</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Mise en place d’un projet de test</li>
                <li>Écriture des premiers tests unitaires</li>
                <li>Développement TDD d’une petite fonctionnalité</li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Jour 2 — TDD appliqué & tests avancés
            </h2>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 TDD sur une base de code métier
              </h3>
              <ul className="list-disc list-inside">
                <li>Structuration du code pour être testable</li>
                <li>TDD & principes SOLID</li>
                <li>Inversion de contrôle et gestion des dépendances</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Tests d’intégration & E2E
              </h3>
              <ul className="list-disc list-inside">
                <li>Tests multi-couches (API + DB)</li>
                <li>Setup & teardown, environnements de test</li>
                <li>Scénarios E2E avec Cypress ou Playwright</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Intégration dans le workflow
              </h3>
              <p className="text-sm text-gray-600">
                TDD en équipe, CI/CD, exécution automatique des tests et suivi
                de la couverture.
              </p>
            </div>

            <div className="mt-3 text-sm">
              <strong>Atelier pratique :</strong>
              <ul className="list-disc list-inside ml-4">
                <li>Écrire des tests d’intégration pour une API</li>
                <li>Scénario E2E simulant un parcours utilisateur</li>
              </ul>
            </div>
          </section>

          <footer className="mt-12 border-t pt-6">
            <h3 className="text-lg font-semibold mb-2">
              📦 Conclusion & ressources
            </h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Synthèse des apprentissages</li>
              <li>Retours d’expérience et quand éviter TDD</li>
              <li>Ressources : livres, katas, blogs et outils</li>
            </ul>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
