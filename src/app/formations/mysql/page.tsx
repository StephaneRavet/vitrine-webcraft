"use client";

import Footer from "@/app/footer";
import Header from "@/app/header";

export default function FormationMysqlPage(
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
              🎓 Formation : MySQL Avancée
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
                Approfondir les connaissances en administration et optimisation
                de MySQL
              </li>
              <li>
                Maîtriser procédures stockées, vues, triggers, transactions et
                isolation
              </li>
              <li>Comprendre et appliquer l’optimisation des performances</li>
              <li>Apprendre à sécuriser MySQL en production</li>
              <li>Gérer sauvegardes, restaurations et migrations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">👥 Public concerné</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Développeurs backend avec des bases solides en SQL/MySQL</li>
              <li>Administrateurs de bases de données (DBA)</li>
              <li>
                Tech leads et architectes souhaitant perfectionner la gestion et
                l’optimisation
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-3">🧠 Prérequis</h2>
            <p>Pour profiter pleinement de la formation :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Bonne maîtrise du langage SQL (jointures, sous-requêtes)</li>
              <li>
                Expérience préalable avec MySQL (installation, requêtes
                basiques)
              </li>
              <li>
                Notions d’administration Linux (permissions, ligne de commande)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Jour 1 — Requêtes avancées & Programmation MySQL
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Rappels et bonnes pratiques
              </h3>
              <ul className="list-disc list-inside">
                <li>Requêtes imbriquées et sous-requêtes corrélées</li>
                <li>Jointures avancées (LEFT/RIGHT/OUTER/CROSS)</li>
                <li>Gestion des doublons et optimisation de requêtes</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Programmation SQL
              </h3>
              <ul className="list-disc list-inside">
                <li>Variables utilisateur et locales</li>
                <li>
                  Structures conditionnelles et boucles (IF, CASE, LOOP, WHILE)
                </li>
                <li>
                  Fonctions utilisateurs (UDF), transactions et gestion
                  d’erreurs
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Procédures stockées & triggers
              </h3>
              <p className="text-sm text-gray-600">
                Automatisation, intégrité métier et gestion transactionnelle
              </p>
              <p className="mt-2">
                <strong>Atelier :</strong> développement d’une procédure stockée
                complexe et implémentation de triggers
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">
              🗓️ Jour 2 — Optimisation, Sécurité et Administration avancée
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Optimisation des performances
              </h3>
              <ul className="list-disc list-inside">
                <li>Analyse : EXPLAIN, slow queries, profiling</li>
                <li>Optimisation des index (simples, composites, full-text)</li>
                <li>Choix du moteur (InnoDB vs MyISAM), partitionnement</li>
              </ul>
              <p className="mt-2 text-sm">
                <strong>Atelier :</strong> optimisation de requêtes lentes sur
                une base réelle
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Sécurisation avancée
              </h3>
              <ul className="list-disc list-inside">
                <li>Gestion fine des utilisateurs et privilèges</li>
                <li>Sécurité des connexions (SSL/TLS)</li>
                <li>Prévention des injections SQL et audit</li>
              </ul>
              <p className="mt-2 text-sm">
                <strong>Atelier :</strong> audit de sécurité simulé
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">
                🔹 Haute disponibilité & administration
              </h3>
              <ul className="list-disc list-inside">
                <li>
                  Sauvegardes/restaurations (mysqldump, binlogs, snapshots)
                </li>
                <li>Réplication Master-Slave / Master-Master</li>
                <li>Introduction aux clusters (Galera, InnoDB Cluster)</li>
                <li>
                  Monitoring et alertes (Percona Toolkit, MySQL Workbench)
                </li>
              </ul>
            </div>
          </section>

          <footer className="mt-12 border-t pt-6">
            <h3 className="text-lg font-semibold mb-2">
              📦 Conclusion & ressources
            </h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Synthèse des acquis et bonnes pratiques</li>
              <li>
                Ressources complémentaires : documentation et outils spécialisés
              </li>
              <li>Questions/Réponses et partage d’expérience</li>
            </ul>
          </footer>
        </article>
      </main>
      <Footer />
    </div>
  );
}
