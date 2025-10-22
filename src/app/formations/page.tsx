"use client";
import React from "react";

import Footer from "../footer";
import Header from "../header";

export default function ListePage() {
  const formations = [
    {
      title: "React.js",
      description:
        "Créez des interfaces réactives et modulaires : composants, hooks et écosystème moderne.",
      link: "/formations/react",
    },
    {
      title: "TypeScript",
      description:
        "Apprenez le typage statique pour écrire du code plus sûr et maintenable.",
      link: "/formations/typescript",
    },
    {
      title: "Next.js - fondamentaux",
      description:
        "Maîtrisez le routing, le rendu (SSG/SSR) et les bonnes pratiques pour des apps performantes.",
      link: "/formations/nextjs1",
    },
    {
      title: "Next.js - formation avancée",
      description:
        "Approfondissez les server actions, middleware, Edge Functions et optimisation avancée.",
      link: "/formations/nextjs2",
    },
    {
      title: "MySQL",
      description:
        "Concevez et optimisez des bases de données relationnelles et maîtrisez le SQL avancé.",
      link: "/formations/mysql",
    },
    {
      title: "Tests TDD",
      description:
        "Apprenez à écrire des tests d'abord (unitaires & intégration) pour guider le design du code.",
      link: "/formations/tdd",
    },
    {
      title: "Sécurité des applications web",
      description:
        "Identifiez et corrigez les vulnérabilités courantes (OWASP) et durcissez vos applications.",
      link: "/formations/security",
    },
  ];

  return (
    <div>
      <Header />
      <main className="py-16 px-6 md:px-16">
        <h1 className="text-5xl md:text-5xl font-extrabold text-center mb-12 text-gray-400 dark:text-gray-100">
          NOS FORMATIONS
        </h1>

        <section className="max-w-5xl mx-auto space-y-8">
          {formations.map((f) => (
            <article
              key={f.title}
              className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-3xl p-8 shadow-lg hover:scale-[1.01] transform-gpu transition"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                    {f.title
                      .split(" ")
                      .map((s) => s[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-gray-400 dark:text-gray-50">
                    {f.title}
                  </h2>
                  <p className="mt-3 text-lg md:text-xl text-gray-600 dark:text-gray-300">
                    {f.description}
                  </p>

                  <a
                    href={f.link}
                    className="inline-block mt-5 text-sm font-semibold text-blue-600 dark:text-blue-400"
                  >
                    En savoir plus →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
