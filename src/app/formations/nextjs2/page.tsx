"use client";

import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationNext2Page(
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
              🎓 Next.js - formation avancée
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              🕒 <strong>Durée</strong> : 1 jour supplémentaire —{" "}
              <em>
                Approfondissement des thèmes clés et atelier de spécialisation
              </em>
            </p>
            <hr className="my-6" />
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🎯 Objectifs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Approfondir les concepts avancés de Next.js</li>
              <li>
                Mettre en place des architectures complexes (monorepo,
                micro-frontends)
              </li>
              <li>
                Maîtriser l&apos;authentification, la sécurité et les
                intégrations tierces (GraphQL, Headless CMS)
              </li>
              <li>
                Optimiser le SEO, l&apos;accessibilité, et transformer
                l&apos;application en PWA
              </li>
              <li>Ajouter du monitoring aux pipelines de CI/CD</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">👥 Public concerné</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Développeurs ayant déjà une bonne expérience avec Next.js</li>
              <li>Architectes logiciels et leads techniques</li>
              <li>
                Équipes souhaitant pousser leur utilisation de Next.js au niveau
                supérieur
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🧠 Prérequis</h2>
            <p>
              Il est recommandé d’avoir suivi la formation Next.js fondamentaux
              et bonnes pratiques.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Contenu de la journée
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Révision rapide & feedback
              </h3>
              <p className="text-sm text-gray-600">
                Retour sur le projet fil rouge et points d’amélioration
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 ISR & revalidation avancée
              </h3>
              <p className="text-sm text-gray-600">
                ISR on-demand, revalidation via webhooks et preview mode
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Architecture monorepo & micro-frontends
              </h3>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  Mise en place avec Turborepo ou Nx, caching des workspaces
                </li>
                <li>Module federation et partage de composants</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Authentification & sécurité
              </h3>
              <p className="text-sm text-gray-600">
                NextAuth.js, BetterAuth, JWT et providers OAuth — protection des
                actions serveur et API Routes
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 GraphQL & intégration API tierces
              </h3>
              <p className="text-sm text-gray-600">
                Mise en place d’Apollo Client ou URQL, requêtes SSR/SSG avec
                GraphQL
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Headless CMS & intégrations avancées
              </h3>
              <p className="text-sm text-gray-600">
                Sanity, Strapi ou Contentful : previews, webhooks
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 SEO & métadonnées
              </h3>
              <p className="text-sm text-gray-600">
                Utilisation de &lt;Head&gt; pour title, meta description, Open
                Graph, Twitter Cards
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Internationalisation (i18n)
              </h3>
              <p className="text-sm text-gray-600">
                Configuration du routing multilingue et gestion des traductions
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Configuration & variables d’environnement
              </h3>
              <p className="text-sm text-gray-600">
                Customisation via <code>next.config.js</code> et gestion des
                secrets (.env)
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Accessibilité (a11y)
              </h3>
              <p className="text-sm text-gray-600">
                Audit Lighthouse, bonnes pratiques ARIA, tests automatisés
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Progressive Web App (PWA)
              </h3>
              <p className="text-sm text-gray-600">
                Manifest, service workers et stratégies de caching avancées
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Tests & qualité de code
              </h3>
              <p className="text-sm text-gray-600">
                Jest + React Testing Library, Cypress, et tests d’intégration
                Prisma + Zod
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 CI/CD & monitoring avancés
              </h3>
              <p className="text-sm text-gray-600">
                Pipelines GitHub Actions / GitLab CI et monitoring (Sentry,
                LogRocket)
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                👨‍🔬 Atelier de spécialisation
              </h3>
              <p className="text-sm text-gray-600">
                Choix d’un thème à approfondir et implémentation directe sur le
                projet fil rouge
              </p>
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
