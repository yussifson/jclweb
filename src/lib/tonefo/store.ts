import { cookies } from 'next/headers';
import type { DatabaseSync } from 'node:sqlite';
import { database, digest } from './database.mjs';
import type { Product } from './model';

export const db = (): DatabaseSync => database();
export async function staff() {
  const token = (await cookies()).get('tonefo_session')?.value;
  if (!token) return null;
  return db()
    .prepare('SELECT staff FROM sessions WHERE token=? AND expires>?')
    .get(digest(token), Date.now())?.staff as string | undefined;
}
export function products(includeDrafts = false): Product[] {
  const filter = includeDrafts
    ? ''
    : "WHERE json_extract(details,'$.published')=1";
  return db()
    .prepare(
      'SELECT id,version,details FROM products ' +
        filter +
        ' ORDER BY updated DESC',
    )
    .all()
    .map((row) => ({
      ...JSON.parse(String(row.details)),
      id: row.id,
      version: row.version,
    }));
}
