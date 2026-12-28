import { NextRequest, NextResponse } from 'next/server';
import { randomBytes, randomUUID } from 'node:crypto';
import {
  client,
  cloudStaff,
  hostedWithoutCatalogue,
  usingCloud,
  cloudProducts,
  mutate,
  uuid,
} from '@/lib/tonefo/cloud';
import sharp from 'sharp';
import { db, products, staff } from '@/lib/tonefo/store';
import { digest } from '@/lib/tonefo/database.mjs';
import { departments, availability } from '@/lib/tonefo/model';

const error = (message: string, status = 400) =>
  NextResponse.json({ error: message }, { status });
const limit = 24 * 1024 * 1024;
export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (
    !origin ||
    origin === 'null' ||
    new URL(origin).host !== request.headers.get('host') ||
    request.headers.get('x-tonefo') !== '1'
  )
    return error('Please use the JCL staff page.', 403);
  const size = Number(request.headers.get('content-length'));
  if (!size || size > limit) return error('Keep the upload below 24 MB.', 413);
  const action = request.nextUrl.searchParams.get('action');
  if (hostedWithoutCatalogue())
    return error('Staff access is not configured.', 503);
  const api = usingCloud() ? await client(true) : null;
  if (api && action === 'login') {
    if (size > 2048) return error('Check your sign-in details.', 401);
    const fields = await request.formData();
    const { error: failure } = await api.auth.signInWithPassword({
      email: String(fields.get('email') || '').trim(),
      password: String(fields.get('key') || ''),
    });
    if (failure) {
      if (failure.status === 429)
        return error(
          'Too many attempts. Please wait before trying again.',
          429,
        );
      if (!failure.status || failure.status >= 500)
        return error(
          'Sign-in is temporarily unavailable. Please try again shortly.',
          503,
        );
      return error('Check your email and Tonefo password.', 401);
    }
    if (!(await cloudStaff(api))) {
      await api.auth.signOut({ scope: 'local' });
      return error(
        'Your password was accepted, but this account needs Tonefo staff access. Contact the site owner.',
        403,
      );
    }
    return NextResponse.json({});
  }
  if (api && action === 'logout') {
    await api.auth.signOut({ scope: 'local' });
    return NextResponse.json({});
  }
  if (!api) {
    const sql = db();
    if (action === 'logout') {
      sql
        .prepare('DELETE FROM sessions WHERE token=?')
        .run(digest(request.cookies.get('tonefo_session')?.value || ''));
      const response = NextResponse.json({});
      response.cookies.delete('tonefo_session');
      return response;
    }
    if (action === 'login') {
      if (size > 2048) return error('Invalid sign-in key.', 401);
      const key = String((await request.formData()).get('key') || '').trim();
      const name = sql
        .prepare('SELECT name FROM staff WHERE access=?')
        .get(digest(key))?.name;
      if (!name) return error('Check your staff key and try again.', 401);
      const token = randomBytes(32).toString('hex');
      sql.prepare('DELETE FROM sessions WHERE expires<=?').run(Date.now());
      sql
        .prepare('INSERT INTO sessions VALUES(?,?,?)')
        .run(digest(token), name, Date.now() + 28800000);
      const response = NextResponse.json({});
      response.cookies.set('tonefo_session', token, {
        httpOnly: true,
        sameSite: 'strict',
        secure: origin.startsWith('https:'),
        maxAge: 28800,
        path: '/',
      });
      return response;
    }
  }
  const member = api ? await cloudStaff(api) : null;
  if (!(api ? member : await staff()))
    return error('Sign in again to continue.', 401);
  if (action === 'staff') {
    if (!api || !member?.superAdmin)
      return error('Super admin access required.', 403);
    if (size > 4096) return error('Invalid staff request.');
    const fields = await request.formData();
    const operation = String(fields.get('operation'));
    const target = String(fields.get('target') || '').trim();
    if (
      !['list', 'grant', 'revoke'].includes(operation) ||
      (operation === 'revoke' && !uuid.test(target)) ||
      (operation === 'grant' && !target.includes('@'))
    )
      return error('Check the staff details.');
    const { data, error: failure } = await api.rpc('tonefo_manage', {
      operation,
      target,
    });
    if (failure) {
      if (failure.code === 'P0002')
        return error('No confirmed account found for that email.');
      return error(
        'Unable to manage staff. Refresh and check your access.',
        403,
      );
    }
    return NextResponse.json({ members: data });
  }
  if (api && action === 'delete' && !member?.superAdmin)
    return error('Only a super admin can delete products.', 403);
  if (action !== 'save' && action !== 'delete')
    return error('Unknown operation.');
  const form = await request.formData();
  const field = (key: string) => String(form.get(key) ?? '').trim();
  const id = field('id') || randomUUID();
  const version = Number(field('version'));
  const uploads = new Map<string, Buffer>();
  const photos: string[] = [];
  const product = {
    name: field('name'),
    brand: field('brand'),
    category: field('category'),
    stock: field('stock'),
    price: field('price'),
    description: field('description'),
    specs: field('specs'),
    published: field('published') === 'true',
    photos,
  };
  if (action === 'save') {
    const { name, category, stock, price, brand, description, specs } = product;
    if (
      !name ||
      name.length > 120 ||
      brand.length > 80 ||
      description.length > 3000 ||
      specs.length > 2000 ||
      !departments.some(([title]) => title === category) ||
      !availability.includes(stock)
    )
      return error('Check the product name, category and details.');
    if (price && (!/^\d{1,9}(\.\d{1,2})?$/.test(price) || Number(price) <= 0))
      return error('Enter a positive price in cedis or leave it blank.');
    const files = form.getAll('photos');
    if (files.length > 5) return error('Choose up to five photos.');
    for (const file of files) {
      if (typeof file === 'string') {
        if (
          !uuid.test(file) ||
          (!api && !db().prepare('SELECT 1 FROM photos WHERE id=?').get(file))
        )
          return error('A photo is no longer available. Reload the listing.');
        photos.push(file);
      } else {
        if (!file.size || file.size > 8 * 1024 * 1024)
          return error('Each photo must be under 8 MB.');
        try {
          const image = sharp(Buffer.from(await file.arrayBuffer()), {
            limitInputPixels: 30000000,
          });
          if (
            !['jpeg', 'png', 'webp'].includes(
              (await image.metadata()).format || '',
            )
          )
            throw Error();
          const key = randomUUID();
          uploads.set(
            key,
            await image
              .rotate()
              .resize(1400, 1400, { fit: 'inside', withoutEnlargement: true })
              .webp({ quality: 84 })
              .toBuffer(),
          );
          photos.push(key);
        } catch {
          return error(
            'Choose a valid JPG, PNG or WebP photo up to 30 megapixels.',
          );
        }
      }
    }
    if (product.published && (!photos.length || !description))
      return error(
        'Add a description and at least one photo before publishing.',
      );
  }
  if (api) {
    if (
      !uuid.test(id) ||
      !Number.isSafeInteger(version) ||
      version < 0 ||
      (field('id') && version === 0)
    )
      return error('Invalid product identifier.');
    const ok = await mutate(
      api,
      id,
      field('id') ? version : 0,
      action === 'delete' ? null : product,
      uploads,
    );
    if (!ok) return error('Listing changed. Reload and try again.', 409);
    return NextResponse.json({ products: await cloudProducts(api, true) });
  }
  const sql = db();
  sql.exec('BEGIN IMMEDIATE');
  try {
    const current = sql
      .prepare('SELECT version FROM products WHERE id=?')
      .get(id);
    if (
      (field('id') && current?.version !== version) ||
      (!field('id') && action === 'delete') ||
      photos.some(
        (key) =>
          !uploads.has(key) &&
          !sql.prepare('SELECT 1 FROM photos WHERE id=?').get(key),
      )
    ) {
      sql.exec('ROLLBACK');
      return error('This listing changed. Refresh before editing again.', 409);
    }
    if (action === 'delete')
      sql.prepare('DELETE FROM products WHERE id=?').run(id);
    else {
      for (const [key, bytes] of uploads)
        sql.prepare('INSERT INTO photos VALUES(?,?)').run(key, bytes);
      sql
        .prepare('INSERT OR REPLACE INTO products VALUES(?,?,?,?)')
        .run(
          id,
          Number(current?.version || 0) + 1,
          Date.now(),
          JSON.stringify(product),
        );
    }
    sql.exec(
      "DELETE FROM photos WHERE id NOT IN (SELECT value FROM products,json_each(details,'$.photos'))",
    );
    sql.exec('COMMIT');
  } catch (e) {
    sql.exec('ROLLBACK');
    throw e;
  }
  return NextResponse.json({ products: products(true) });
}
