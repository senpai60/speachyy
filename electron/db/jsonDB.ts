import { app } from "electron";
import fs from "node:fs";
import path from "node:path";

const dbPath = path.join(app.getPath("userData"), "speachyy-db.json");

function createDefaultData(): DBData {
  return {
    week: [],
    geminiKey: "",
  };
}

export function readDB(): DBData {
  try {
    if (!fs.existsSync(dbPath)) {
      const initial = createDefaultData();
      fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }

    const rawData = fs.readFileSync(dbPath, "utf-8");
    const parsed = JSON.parse(rawData) as Partial<DBData>;
    return {
      week: Array.isArray(parsed.week) ? parsed.week : [],
      geminiKey: typeof parsed.geminiKey === "string" ? parsed.geminiKey : "",
    };
  } catch (error) {
    console.error("DB Read Error:", error);
    return createDefaultData();
  }
}

export function writeDB(data: DBData): boolean {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("DB Write Error:", error);
    return false;
  }
}
