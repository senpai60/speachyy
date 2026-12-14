import { app } from "electron";
import fs from "node:fs";
import path from "node:path";

const dbPath = path.join(app.getPath("userData"), "speachyy-db.json");

const defaultData = {
  week: [] as Week[],
};

export function readDB(): DBData {
  try {
    if (!fs.existsSync(dbPath)) {
      fs.writeFileSync(dbPath, JSON.stringify(defaultData, null, 2), "utf-8");
      return defaultData;
    }

    const rawData = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(rawData);
  } catch (error) {
    console.error("DB Read Error:", error);
    return defaultData;
  }
}

export function writeDB(data: typeof defaultData): boolean {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("DB Write Error:", error);
    return false;
  }
}
