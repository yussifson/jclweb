import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { AwsClient } from 'aws4fetch';
import type { Product } from './model';

export function hostedWithoutCatalogue() {
  return Boolean(process.env.VERCEL || process.env.VERCEL_ENV) &&
    (!process.env.SUPABASE_URL || !process.env.SUPABASE_PUBLISHABLE_KEY);
}
export function usingCloud() {
  const base = [process.env.SUPABASE_URL, process.env.SUPABASE_PUBLISHABLE_KEY];
  const keys = [
    process.env.R2_ACCOUNT_ID,
    process.env.R2_ACCESS_KEY_ID,
    process.env.R2_SECRET_ACCESS_KEY,
    process.env.R2_BUCKET,
  ];
  if (base.every(Boolean) && (!keys.some(Boolean) || keys.every(Boolean)))
    return true;
  if (process.env.VERCEL || base.some(Boolean) || keys.some(Boolean))
    throw new Error(
      'Set both Supabase values and either all or none of the R2 settings.',
    );
  return false;
}
export async function client(writable = false) {
  const jar = await cookies();
  return createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    {
      cookieOptions: {
        httpOnly: true,
        sameSite: 'lax',
        secure: !!process.env.VERCEL || process.env.NODE_ENV === 'production',
      },
      cookies: {
        getAll: () => jar.getAll(),
        setAll(values) {
          if (writable)
            for (const { name, value, options } of values)
              jar.set(name, value, options);
        },
      },
      global: {
        fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
      },
    },
  );
}
type Client = Awaited<ReturnType<typeof client>>;
export async function cloudStaff(api: Client) {
  const {
    data: { user },
  } = await api.auth.getUser();
  if (!user) return null;
  const { data, error } = await api
    .from('tonefo_staff')
    .select('user_id,role')
    .eq('user_id', user.id)
    .maybeSingle();
  if (error) throw error;
  return data && user.email
    ? { email: user.email, superAdmin: data.role === 'super_admin' }
    : null;
}
export async function cloudProducts(
  api: Client,
  includeDrafts = false,
): Promise<Product[]> {
  const items: Product[] = [];
  for (let offset = 0; ; offset += 200) {
    let query = api
      .from('tonefo_products')
      .select('id,version,details')
      .order('updated_at', { ascending: false })
      .order('id')
      .range(offset, offset + 199);
    if (!includeDrafts) query = query.eq('details->>published', 'true');
    const { data, error } = await query;
    if (error) throw error;
    items.push(
      ...data.map((row) => ({
        ...row.details,
        id: row.id,
        version: row.version,
      })),
    );
    if (data.length < 200) return items;
  }
}
export const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export async function object(
  api: Client,
  id: string,
  method: 'GET' | 'PUT' | 'DELETE',
  image?: Buffer,
) {
  if (!uuid.test(id)) throw Error('Invalid object key');
  if (!process.env.R2_ACCOUNT_ID) {
    const bucket = api.storage.from('tonefo-photos');
    const name = id + '.webp';
    if (method === 'GET') {
      const { data, error } = await bucket.download(name);
      if (error) throw error;
      return new Response(data);
    }
    const result =
      method === 'PUT'
        ? await bucket.upload(name, new Uint8Array(image!), {
            contentType: 'image/webp',
            cacheControl: '0',
          })
        : await bucket.remove([name]);
    if (result.error) throw result.error;
    return new Response(null);
  }
  const aws = new AwsClient({
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
    region: 'auto',
    service: 's3',
    retries: 1,
  });
  const url =
    'https://' +
    process.env.R2_ACCOUNT_ID +
    '.r2.cloudflarestorage.com/' +
    process.env.R2_BUCKET +
    '/tonefo/' +
    id +
    '.webp';
  const response = await aws.fetch(url, {
    method,
    headers: image ? { 'Content-Type': 'image/webp' } : {},
    body: image ? new Uint8Array(image) : undefined,
    redirect: 'error',
    cache: 'no-store',
  });
  if (!response.ok)
    throw Error('R2 operation failed (' + response.status + ')');
  return response;
}
export async function mutate(
  api: Client,
  id: string,
  version: number,
  details: Omit<Product, 'id' | 'version'> | null,
  uploads: Map<string, Buffer>,
) {
  const added = [...uploads.keys()];
  const cleanup = async (keys: string[]) => {
    for (const key of keys)
      await object(api, key, 'DELETE').catch(() =>
        console.warn('Photo cleanup pending', key),
      );
  };
  try {
    for (const [key, bytes] of uploads) await object(api, key, 'PUT', bytes);
  } catch (e) {
    await cleanup(added);
    throw e;
  }
  const { data, error } = await api.rpc('tonefo_save', {
    product_id: id,
    expected_version: version,
    payload: details,
    added,
  });
  if (error) {
    // A network failure may have occurred after the database committed.
    if (error.code === '40001') {
      await cleanup(added);
      return false;
    }
    throw error;
  }
  await cleanup(data);
  return true;
}
