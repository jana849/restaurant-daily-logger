import path from "node:path";
import { fileURLToPath } from "node:url";

const { DatabaseSync } = process.getBuiltinModule("node:sqlite");

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createDb(filename = "logger.db") {
  const dbPath = filename === ":memory:" ? ":memory:" : path.join(__dirname, "..", filename);
  const db = new DatabaseSync(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS daily_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL UNIQUE,
      sector TEXT NOT NULL,
      sales REAL NOT NULL,
      customers INTEGER NOT NULL
    )
  `);

  return db;
}
