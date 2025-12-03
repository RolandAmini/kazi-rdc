"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">KivuTask</h1>
        <div className="flex space-x-4">
          <Link
            href="/login"
            className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
          >
            Login
          </Link>
       
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center mt-20 px-6">
        <h2 className="text-4xl font-extrabold text-gray-900 max-w-2xl">
          Un outil moderne pour aider les ONG à suivre leurs projets dans l'Est de la RDC
        </h2>
        <p className="text-gray-600 max-w-xl mt-4">
          Planifiez, suivez et collaborez avec vos équipes même dans les zones sans connexion. 
          KivuTask synchronise automatiquement vos données dès que la connexion revient.
        </p>

        <Link
          href="/workspace/create"
          className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Créer un espace ONG
        </Link>
      </header>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6 px-10 mt-24 mb-20">
        <div className="bg-white p-6 shadow-md rounded-xl">
          <h3 className="text-xl font-bold text-gray-800">Travail hors-ligne</h3>
          <p className="text-gray-600 mt-2">
            Continuez à enregistrer les données même sans réseau. Vos équipes restent productives en zone isolée.
          </p>
        </div>

        <div className="bg-white p-6 shadow-md rounded-xl">
          <h3 className="text-xl font-bold text-gray-800">Tableau de bord comme Trello</h3>
          <p className="text-gray-600 mt-2">
            Organisez les tâches, suivez les missions et visualisez l'avancement de tous vos projets.
          </p>
        </div>

        <div className="bg-white p-6 shadow-md rounded-xl">
          <h3 className="text-xl font-bold text-gray-800">Communication assistée par IA</h3>
          <p className="text-gray-600 mt-2">
            L’IA traduit, reformule et aide vos agents à bien communiquer avec les communautés locales.
          </p>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="text-center py-10 bg-white shadow-inner">
        <h3 className="text-2xl font-bold text-gray-800">
          Commencez votre premier projet dès aujourd’hui.
        </h3>
        <Link
          href="/register"
          className="mt-4 inline-block px-6 py-3 bg-green-600 text-white rounded-lg text-lg hover:bg-green-700 transition"
        >
          S’inscrire maintenant
        </Link>
      </footer>
    </div>
  );
}
