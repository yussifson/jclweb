import { AwsClient } from 'aws4fetch';
import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const env = process.env;
const r2 = Boolean(
  env.R2_ACCOUNT_ID ||
  env.R2_BUCKET ||
  env.R2_SECRET_ACCESS_KEY ||
  env.R2_ACCESS_KEY_ID,
);
const missing = [
  'SUPABASE_URL',
  'SUPABASE_PUBLISHABLE_KEY',
  ...(r2
    ? ['R2_ACCOUNT_ID', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET']
    : []),
].filter((key) => !env[key]);
if (missing.length) throw Error('Missing settings: ' + missing.join(', '));
if (
  !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(env.SUPABASE_URL) ||
  !env.SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_')
)
  throw Error('Check the Supabase URL and publishable key.');
if (
  r2 &&
  (!/^[a-f0-9]{32}$/.test(env.R2_ACCOUNT_ID) ||
    !/^[a-z0-9-]{3,63}$/.test(env.R2_BUCKET))
)
  throw Error('Check R2 account ID and bucket.');
const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY);
const { data, error } = await supabase
  .from('tonefo_products')
  .select('id')
  .eq('details->>published', 'false')
  .limit(1);
if (error || data.length)
  throw Error('Check the Supabase migration, public key and draft visibility.');
console.log('Supabase catalogue reachable. No drafts visible anonymously.');
if (!r2) {
  console.log('Supabase Storage mode. Check a private upload in /admin.');
} else {
  const aws = new AwsClient({
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    service: 's3',
    region: 'auto',
  });
  const id = randomUUID();
  const url =
    'https://' +
    env.R2_ACCOUNT_ID +
    '.r2.cloudflarestorage.com/' +
    env.R2_BUCKET +
    '/checks/' +
    id;
  async function request(method, body) {
    const result = await aws.fetch(url, { method, body, redirect: 'error' });
    if (!result.ok)
      throw Error('R2 ' + method + ' failed with status ' + result.status);
    return result;
  }
  await request('PUT', id);
  try {
    if ((await (await request('GET')).text()) !== id)
      throw Error('R2 verification failed');
  } finally {
    await request('DELETE');
  }
  console.log('R2 write, read and cleanup passed.');
}
