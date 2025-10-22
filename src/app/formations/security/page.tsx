"use client";

import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationSecurityPage(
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
              🎓 Formation : Sécurité des applications web
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              🕒 <strong>Durée</strong> : 2 jours
            </p>
            <hr className="my-6" />
          </header>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🎯 Objectifs</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Comprendre les risques et vulnérabilités des applications web
              </li>
              <li>
                Identifier et prévenir XSS, CSRF, injections SQL et autres
                attaques
              </li>
              <li>Appliquer de bonnes pratiques de développement sécurisé</li>
              <li>
                Mettre en place une stratégie de prévention, détection et
                réponse
              </li>
              <li>
                Maîtriser outils de sécurité (pentest, scanners, audits
                automatisés)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">👥 Public concerné</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Développeurs frontend et backend</li>
              <li>Responsables techniques et tech leads</li>
              <li>Chefs de projet et équipes DevOps</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🧠 Prérequis</h2>
            <p>Les participants doivent :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Maîtriser au moins un langage web (JS, PHP, Java, Python…)
              </li>
              <li>
                Connaître les bases du web (HTTP, serveur/client, bases de
                données)
              </li>
              <li>Avoir une expérience basique avec Git</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Jour 1 — Introduction et bonnes pratiques
            </h2>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Comprendre les enjeux
              </h3>
              <p className="text-sm text-gray-600">
                Panorama des risques et conséquences d&apos;une faille,
                importance de la sécurité dans le cycle logiciel.
              </p>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Vulnérabilités courantes
              </h3>
              <ul className="list-disc list-inside">
                <li>
                  OWASP Top 10 — XSS, CSRF, injections SQL, SSRF, Path
                  Traversal…
                </li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Techniques de prévention
              </h3>
              <ul className="list-disc list-inside">
                <li>Validation et assainissement des entrées</li>
                <li>Gestion sécurisée des sessions et authentification</li>
                <li>Chiffrement et stockage sécurisé des données sensibles</li>
              </ul>
              <p className="mt-2 text-sm">
                <strong>Atelier :</strong> identification et correction de
                vulnérabilités sur une app existante
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Jour 2 — Avancé & DevSecOps
            </h2>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Sécurité avancée
              </h3>
              <ul className="list-disc list-inside">
                <li>Contrôle d&apos;accès (RBAC/ABAC), CSP, HSTS, CORS</li>
                <li>Protection contre brute force et DoS</li>
              </ul>
              <p className="mt-2 text-sm">
                <strong>Atelier :</strong> mise en place d&apos;une politique
                CSP
              </p>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">🔹 DevSecOps</h3>
              <ul className="list-disc list-inside">
                <li>Intégration de scanners (ZAP, Burp, Snyk) en CI</li>
                <li>Audit automatisé et monitoring (logs, alertes)</li>
              </ul>
              <p className="mt-2 text-sm">
                <strong>Atelier :</strong> intégrer un scanner dans une pipeline
                CI/CD
              </p>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Ateliers pratiques
              </h3>
              <p className="text-sm text-gray-600">
                Exercices sur prévention des injections SQL, tests de
                pénétration et analyse de logs.
              </p>
            </div>
          </section>

          <footer className="mt-12 border-t pt-6">
            <h3 className="text-lg font-semibold mb-2">
              📦 Conclusion & ressources
            </h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Synthèse et bonnes pratiques</li>
              <li>Ressources complémentaires : OWASP, docs et outils</li>
              <li>Session Q&A et retours d&apos;expérience</li>
            </ul>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
