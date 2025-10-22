"use client";

import React from "react";
import Link from "next/link";
import Footer from "./footer";
import Header from "./header";

export default function HomePage() {
  return (
    <main
      className="min-h-screen flex flex-col bg-white text-gray-900 
                         dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300"
    >
      <Header />

      {/* Hero Section */}

      <section
        className="flex flex-col items-center justify-center text-center
                    py-24 px-4 bg-gradient-to-b from-blue-50 to-white dark:from-gray-800
                    dark:to-gray-900"
      >
        <h1 className="text-4x1 md:text-5x1 font-extrabold mb-6  text-gray-800 dark:text-gray-100">
          Formez-vous aux technologies Web
        </h1>
        <Link
          href="/formations"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl text-lg font-medium hover:bg-blue-700 dark:bg-blue-500
                     dark:hover:bg-blue-600 transition"
        >
          Voir nos formations
        </Link>
      </section>

      {/* Section Formations*/}
      <section className="py-16 px-6 bg-gray-50 dark:bg-gray-800">
        <h2 className="text-3x1 font-semibold text-center mb-10 text-gray-800 dark:text-gray-100">
          Nos Formations
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8
                                                                                           max-w-6x1 mx-auto"
        >
          {[
            {
              title: "React",
              description:
                "Apprenez à créer des interfaces moderne et dynamiques.",
              link: "/formations/react",
            },

            {
              title: "Next.js",
              description:
                "Développez des applications web performances et SEO-friendly.",
              link: "/formations/nextjs1",
            },

            {
              title: "TypeScript",
              description:
                "Maitrisez le typage statiques pour des projets robustes.",
              link: "/formations/typescript",
            },
          ].map((formation) => (
            <div
              key={formation.title}
              className="bg-white dark:bg-gray-700  shadow-md rounded 2x1 p-6 hover:shadow-lg transition"
            >
              <h3 className="text-2x1 font-bold mb-4 text-blue-600 dark:text-blue-400">
                {formation.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {formation.description}
              </p>
              <Link
                href={formation.link}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                En savoir plus &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
