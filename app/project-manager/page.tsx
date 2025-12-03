"use client";

import Link from "next/link";

export default function ProjectManagerHome() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Tableau de bord – Project Manager</h1>

      <p className="text-gray-600">
        Bienvenue ! Choisissez une section pour gérer votre équipe et les projets.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Rapports */}
        <Link href="/project-manager/reports">
          <div className="p-6 bg-white shadow rounded-lg cursor-pointer hover:bg-green-50 transition">
            <h2 className="text-xl font-semibold">📄 Rapports des agents</h2>
            <p className="text-gray-500 mt-2">Voir, filtrer, valider les rapports.</p>
          </div>
        </Link>

        {/* Agents */}
        <Link href="/project-manager/agents">
          <div className="p-6 bg-white shadow rounded-lg cursor-pointer hover:bg-green-50 transition">
            <h2 className="text-xl font-semibold">👥 Agents sur terrain</h2>
            <p className="text-gray-500 mt-2">Liste des agents et leur activité.</p>
          </div>
        </Link>

        {/* Tâches */}
        <Link href="/project-manager/tasks">
          <div className="p-6 bg-white shadow rounded-lg cursor-pointer hover:bg-green-50 transition">
            <h2 className="text-xl font-semibold">📝 Tâches & Projets</h2>
            <p className="text-gray-500 mt-2">Créer et attribuer des tâches.</p>
          </div>
        </Link>

        {/* Messages */}
        <Link href="/project-manager/messages">
          <div className="p-6 bg-white shadow rounded-lg cursor-pointer hover:bg-green-50 transition">
            <h2 className="text-xl font-semibold">💬 Communication</h2>
            <p className="text-gray-500 mt-2">Chat interne avec les agents.</p>
          </div>
        </Link>
        
      </div>
    </div>
  );
}
