"use client";

import { useState } from "react";
import { saveReportOffline } from "@/utils/db";

export default function NewReport() {
  const [title, setTitle] = useState("");

  const submit = async () => {
    const report = {
      localId: crypto.randomUUID(),
      title,
      createdAt: new Date().toISOString(),
      priority: "normal",
    };

    await saveReportOffline(report);
    alert("Rapport sauvegardé (même sans connexion)");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Nouveau rapport</h1>

      <input
        className="border p-2 mt-4 w-full"
        placeholder="Titre du rapport"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        onClick={submit}
      >
        Enregistrer
      </button>
    </div>
  );
}
