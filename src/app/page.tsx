"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main
      className="min-h-screen flex flex-col bg-white text-gray-900 
                         dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300"
    >
      {/* Header */}

      <header
        className="flex justify-between items-center p-6 shadow-md
                                               bg-white/80 dark:bg-gray-800/80 backdrop-blur-md
                                               sticky top-0 z-50"
      >
        <div className="text-2x1 fond-bold text-blue-600 dark:text-blue-400">
          WebCraft Learning
        </div>

        {/* Desktop menu */}

        <nav className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-blue-500 font-medium">
            Accueil
          </Link>
          <Link href="/formations" className="hover:text-blue-500 font-medium">
            Formations
          </Link>
          <Link href="/contact" className="hover:text-blue-500 font-medium">
            Contact
          </Link>
        </nav>

        {/* Mobile menu button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 dark:text-gray-200 focus:outline-none"
          area-label="Menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}

      {menuOpen && (
        <nav className="md:hidden bg-white dark:bg-gray-800 shadow-md border-t dark:border-gray-700">
          <ul className="flex flex-col text-center py-4 space-y-4">
            <li>
              <Link href="/" onClick={() => setMenuOpen(false)}>
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/formations" onClick={() => setMenuOpen(false)}>
                Formations
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}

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
            },

            {
              title: "Next.js",
              description:
                "Développez des applications web performances et SEO-friendly.",
            },

            {
              title: "TypeScript",
              description:
                "Maitrisez le typage statiques pour des projets robustes.",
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
                href={`/formation/$ {formation.title.toLowerCase()}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                En savoir plus &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}

      <footer className="mt-auto py-6 text-center text-gray-500 dark:text-gray-400 border-t dark:border-gray-700">
        &reg; WebCraft Learning 2025
      </footer>
    </main>
  );
}
