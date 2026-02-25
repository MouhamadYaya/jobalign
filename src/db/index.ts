import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.resolve('pronto.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

export function initDb() {
  const schema = fs.readFileSync(path.resolve('src/db/schema.sql'), 'utf-8');
  db.exec(schema);
  console.log('Database initialized');
}

export default db;
