import { initDB } from "./db";

export const trySync = async () => {
  if (!navigator.onLine) return;

  const db = await initDB();
  const queue = await db.getAll("queue");

  for (const report of queue) {
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });

      if (res.ok) {
        await db.delete("queue", report.localId);
      } else {
        console.warn("Sync failed:", res.status);
      }
    } catch (err) {
      console.error("Network error during sync", err);
      return;
    }
  }
};

window.addEventListener("online", () => {
  trySync();
});
