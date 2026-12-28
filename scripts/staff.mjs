import { database, digest } from '../src/lib/tonefo/database.mjs';
import { randomBytes } from 'node:crypto';
const [action, name] = process.argv.slice(2);
if (
  !['add', 'remove'].includes(action) ||
  !/^[a-zA-Z0-9._-]{1,48}$/.test(name || '')
) {
  console.error('Usage: npm run staff -- add|remove staff-name');
  process.exit(1);
}
const db = database();
if (action === 'remove') {
  console.log(
    db.prepare('DELETE FROM staff WHERE name=?').run(name).changes
      ? 'Access revoked.'
      : 'No such staff member.',
  );
} else {
  const key = randomBytes(24).toString('base64url');
  if (
    !db
      .prepare('INSERT OR IGNORE INTO staff VALUES (?,?)')
      .run(name, digest(key)).changes
  )
    throw Error(
      'Name already registered. Remove the old key first to rotate access.',
    );
  console.log(
    'Save this private sign-in key for ' +
      name +
      ' in a password manager. It is shown once.',
  );
  console.log(key);
}
