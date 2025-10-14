"use client";

import Footer from "../footer";
import Header from "../header";

export default function FormationsPage() {
  return (
    <div>
      <Header />
      <main className="py-16 px-6 md:px-16">
        <h1 className="text-3x1 font-semibold text-center mb-10 text-gray-800 dark:text-gray-100">
          NOS FORMATIONS
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6x1 mx-auto">
          {[
            {
              title: "REACT",
              description:
                "Apprenez à créer des interfaces modernes et dynamiques.",
            },
            {
              title: "NEXT.JS",
              description:
                "Développez des applications web performances et SEO-friendly.",
            },
            {
              title: "TYPESCRIPT",
              description:
                "Maitrisez le typage statiques pour des projets robustes.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white dark:bg-gray-700 p-6 rounded-2x1 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-2x1 font-bold mb-4 text-blue-600 dark:text-blue-400">
                {f.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
