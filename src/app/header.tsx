"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <header
        className="flex justify-between items-center p-6 shadow-md
                                               bg-white/80 dark:bg-gray-800/80 backdrop-blur-md
                                               sticky top-0 z-50"
      >
        <div className="text-2x1 fond-bold text-blue-600 dark:text-blue-400">
          <Link href="/" className="hover:text-blue-500 font-medium">
            WebCraft Learning
          </Link>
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
    </div>
  );
}
