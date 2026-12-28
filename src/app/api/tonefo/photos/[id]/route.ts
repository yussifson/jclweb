import {
  client,
  hostedWithoutCatalogue,
  usingCloud,
  object,
  uuid,
} from '@/lib/tonefo/cloud';
import { db, staff } from '@/lib/tonefo/store';
export const dynamic = 'force-dynamic';
export async function GET(
  _: Request,
  context: { params: Promise<{ id: string }> },
) {
  const params = await context.params;
  if (!uuid.test(params.id)) return new Response(null, { status: 404 });
  if (hostedWithoutCatalogue()) return new Response(null, { status: 404 });
  if (usingCloud()) {
    const api = await client();
    const { data, error } = await api
      .from('tonefo_products')
      .select('id')
      .contains('details', { photos: [params.id] })
      .limit(1);
    if (error || !data?.length) return new Response(null, { status: 404 });
    const image = await object(api,params.id, 'GET');
    return new Response(image.body, {
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }
  const row = db()
    .prepare(
      `SELECT image FROM photos WHERE id=? AND (? OR EXISTS (
 SELECT 1 FROM products,json_each(details,'$.photos') AS entry
 WHERE entry.value=photos.id AND json_extract(details,'$.published')=1))`,
    )
    .get(params.id, (await staff()) ? 1 : 0);
  if (!row) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(row.image as Uint8Array), {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
