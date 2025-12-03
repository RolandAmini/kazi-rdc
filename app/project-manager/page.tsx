"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart3, Users, CheckSquare, MessageSquare, Plus, TrendingUp, Clock, AlertCircle } from "lucide-react";

export default function ProjectManagerHome() {
  const [stats] = useState({
    rapportsEnAttente: 12,
    agentsActifs: 8,
    tachesEnCours: 15,
    messagesNonLus: 5
  });

  const recentActivities = [
    { id: 1, agent: "Jean Doe", action: "a soumis un rapport", time: "Il y a 5 min", type: "report" },
    { id: 2, agent: "Marie Smith", action: "a complété une tâche", time: "Il y a 15 min", type: "task" },
    { id: 3, agent: "Paul Martin", action: "a envoyé un message", time: "Il y a 30 min", type: "message" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-gray-800">
            Tableau de bord Project Manager
          </h1>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md">
            <Plus size={20} />
            Nouvelle tâche
          </button>
        </div>
        <p className="text-gray-600">
          Bienvenue ! Gérez vos équipes et projets efficacement.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-500 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Rapports en attente</p>
              <p className="text-3xl font-bold text-gray-800">{stats.rapportsEnAttente}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <BarChart3 className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-green-500 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Agents actifs</p>
              <p className="text-3xl font-bold text-gray-800">{stats.agentsActifs}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Users className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-purple-500 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Tâches en cours</p>
              <p className="text-3xl font-bold text-gray-800">{stats.tachesEnCours}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <CheckSquare className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-orange-500 hover:shadow-lg transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Messages non lus</p>
              <p className="text-3xl font-bold text-gray-800">{stats.messagesNonLus}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <MessageSquare className="text-orange-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Cards */}
        <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
          {/* Rapports */}
          <Link href="/project-manager/reports">
            <div className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <BarChart3 className="text-blue-600" size={28} />
                </div>
                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {stats.rapportsEnAttente} nouveaux
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">Rapports des agents</h2>
              <p className="text-gray-600 text-sm mb-4">
                Consultez, filtrez et validez les rapports quotidiens de vos agents sur le terrain.
              </p>
              <div className="flex items-center text-indigo-600 font-medium text-sm">
                Voir les rapports
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Agents */}
          <Link href="/project-manager/agents">
            <div className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Users className="text-green-600" size={28} />
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {stats.agentsActifs} actifs
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">Agents sur terrain</h2>
              <p className="text-gray-600 text-sm mb-4">
                Gérez votre équipe, suivez leur activité et consultez leurs performances.
              </p>
              <div className="flex items-center text-indigo-600 font-medium text-sm">
                Gérer les agents
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Tâches */}
          <Link href="/project-manager/tasks">
            <div className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <CheckSquare className="text-purple-600" size={28} />
                </div>
                <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {stats.tachesEnCours} en cours
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">Tâches & Projets</h2>
              <p className="text-gray-600 text-sm mb-4">
                Créez, attribuez et suivez l'avancement des tâches et projets en temps réel.
              </p>
              <div className="flex items-center text-indigo-600 font-medium text-sm">
                Voir les tâches
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Messages */}
          <Link href="/project-manager/messages">
            <div className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <MessageSquare className="text-orange-600" size={28} />
                </div>
                <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {stats.messagesNonLus} non lus
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">Communication</h2>
              <p className="text-gray-600 text-sm mb-4">
                Messagerie instantanée avec vos agents pour une collaboration efficace.
              </p>
              <div className="flex items-center text-indigo-600 font-medium text-sm">
                Ouvrir la messagerie
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* Sidebar - Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Clock size={20} className="text-indigo-600" />
            Activité récente
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'report' ? 'bg-blue-100' :
                  activity.type === 'task' ? 'bg-green-100' : 'bg-orange-100'
                }`}>
                  {activity.type === 'report' && <BarChart3 size={16} className="text-blue-600" />}
                  {activity.type === 'task' && <CheckSquare size={16} className="text-green-600" />}
                  {activity.type === 'message' && <MessageSquare size={16} className="text-orange-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">{activity.agent}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-center text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            Voir toute l'activité →
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Actions rapides</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <button className="bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 rounded-lg p-4 transition text-left">
            <TrendingUp size={24} className="mb-2" />
            <p className="font-semibold">Générer rapport</p>
            <p className="text-sm opacity-90">Rapport de performance</p>
          </button>
          <button className="bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 rounded-lg p-4 transition text-left">
            <AlertCircle size={24} className="mb-2" />
            <p className="font-semibold">Alertes urgentes</p>
            <p className="text-sm opacity-90">Tâches prioritaires</p>
          </button>
          <button className="bg-white bg-opacity-20 backdrop-blur-sm hover:bg-opacity-30 rounded-lg p-4 transition text-left">
            <Users size={24} className="mb-2" />
            <p className="font-semibold">Réunion d'équipe</p>
            <p className="text-sm opacity-90">Planifier une réunion</p>
          </button>
        </div>
      </div>
    </div>
  );
}