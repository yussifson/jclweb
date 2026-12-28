import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

export const digest = (value) =>
  createHash('sha256').update(value).digest('hex');
let connection;
export function database() {
  if (connection) return connection;
  const directory =
    process.env.TONEFO_DATA_DIR || join(process.cwd(), '.tonefo');
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
  const db = new DatabaseSync(join(directory, 'catalogue.sqlite'));
  db.exec(`
 PRAGMA busy_timeout=5000;
 PRAGMA foreign_keys=ON;
 CREATE TABLE IF NOT EXISTS staff(name TEXT PRIMARY KEY,access TEXT UNIQUE NOT NULL);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,staff TEXT REFERENCES staff(name) ON DELETE CASCADE,expires INTEGER);
 CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,version INTEGER NOT NULL,updated INTEGER NOT NULL,details TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY,image BLOB NOT NULL);
 `);
  connection = db;
  return db;
}
