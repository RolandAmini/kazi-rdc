import { openDB } from "idb";

export const initDB = async () => {
  return openDB("kazi-rdc-db", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("reports")) {
        db.createObjectStore("reports", { keyPath: "localId" });
      }
      if (!db.objectStoreNames.contains("queue")) {
        db.createObjectStore("queue", { keyPath: "localId" });
      }
    },
  });
};

export const saveReportOffline = async (report: any) => {
  const db = await initDB();
  await db.put("reports", report);
  await db.put("queue", report);
};
