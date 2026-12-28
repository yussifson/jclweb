'use client';
import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Plus,
  Search,
  Package,
  LogOut,
  Upload,
} from 'lucide-react';
import {
  Product,
  blank,
  availability,
  departments,
  photoUrl,
  priceLabel,
  matches,
} from '@/lib/tonefo/model';
import { ProductView } from '@/components/TonefoCatalogue';
import StaffManagement from './StaffManagement';

type Photo = { url: string; data: string | File };
// Keep the whole multipart request below the default Vercel Function limit.
async function shrink(photo: File) {
  if (photo.size <= 760000) return photo;
  const bitmap = await createImageBitmap(photo);
  try {
    const canvas = document.createElement('canvas');
    for (const edge of [1400, 1100, 820]) {
      const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) break;
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const compressed = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/webp', 0.84),
      );
      if (compressed && compressed.size <= 760000)
        return new File([compressed], 'photo.webp', { type: compressed.type });
    }
    throw Error('Please choose a smaller photo.');
  } finally {
    bitmap.close();
  }
}
async function send(action: string, body: FormData) {
  if (action === 'save') {
    const photos = body.getAll('photos');
    body.delete('photos');
    for (const file of photos)
      body.append(
        'photos',
        typeof file === 'string' ? file : await shrink(file),
      );
  }
  const response = await fetch('/api/tonefo?action=' + action, {
    method: 'POST',
    body,
    headers: { 'x-tonefo': '1' },
  });
  if (!response.headers.get('content-type')?.includes('application/json'))
    throw Error('Could not save. Check your connection and upload size.');
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data.products as Product[];
}
export default function Admin({
  user,
  initial,
  configured,
  cloud = false,
  superAdmin = false,
}: {
  user: string;
  initial: Product[];
  configured: boolean;
  cloud?: boolean;
  superAdmin?: boolean;
}) {
  const [items, setItems] = useState(initial);
  const [item, edit] = useState<Product>();
  const [images, setImages] = useState<Photo[]>([]);
  const [query, search] = useState('');
  const [status, filter] = useState('All');
  const [busy, setBusy] = useState(false);
  const [message, notice] = useState('');
  const [error, fail] = useState('');
  const [preview, toggle] = useState(false);
  const urls = useRef(new Set<string>());
  function release() {
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current.clear();
  }
  useEffect(() => release, []);
  function open(p?: Product) {
    release();
    edit(p);
    setImages(p ? p.photos.map((data) => ({ data, url: photoUrl(data) })) : []);
    notice('');
    fail('');
    toggle(false);
    window.scrollTo(0, 0);
  }
  async function run(action: string, body: FormData) {
    setBusy(true);
    fail('');
    notice('');
    try {
      const list = await send(action, body);
      if (!list) {
        location.replace('/admin');
        return;
      }
      setItems(list);
      open();
      search('');
      filter('All');
      notice(
        action === 'delete'
          ? 'Product deleted.'
          : body.get('published') === 'true'
            ? 'Published to Tonefo.'
            : 'Saved as a private draft.',
      );
    } catch (e) {
      fail(e instanceof Error ? e.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  }
  const feedback = (
    <>
      {error && <p role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
    </>
  );
  if (!user)
    return (
      <main className="tf tf-login">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run('login', new FormData(e.currentTarget));
          }}
        >
          <p className="eyebrow">JCL Royal Group · Staff</p>
          <h1>Tonefo</h1>
          {configured ? (
            <>
              {cloud && (
                <label>
                  Staff email
                  <input
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                  />
                </label>
              )}
              <label>
                {cloud ? 'Password' : 'Staff sign-in key'}
                <input
                  autoComplete="current-password"
                  name="key"
                  type="password"
                  required
                />
              </label>
              {feedback}
              <button disabled={busy} className="button">
                Sign in
              </button>
            </>
          ) : (
            <p>
              Staff access hasn’t been set up yet. Ask the site owner for a
              sign-in key.
            </p>
          )}
          <a href="/tonefo">Return to Tonefo ↗</a>
        </form>
      </main>
    );
  const count = items.filter((i) => i.published).length;
  const rows = items.filter(
    (i) =>
      matches(i, query) &&
      (status === 'All' || (i.published ? 'Published' : 'Drafts') === status),
  );
  function save(published: boolean) {
    if (!item) return;
    if (
      !published &&
      item.published &&
      !confirm(
        'Remove this product from the public catalogue and save as a draft?',
      )
    )
      return;
    const data = new FormData();
    for (const [key, value] of Object.entries({ ...item, published }))
      if (key !== 'photos') data.set(key, String(value));
    images.forEach((photo) => data.append('photos', photo.data));
    run('save', data);
  }
  function remove(p: Product) {
    if (!confirm('Permanently delete ' + p.name + '?')) return;
    const data = new FormData();
    data.set('id', p.id);
    data.set('version', String(p.version));
    run('delete', data);
  }
  return (
    <main className="tf tf-admin">
      <header>
        <b>
          Tonefo <span>/ {superAdmin ? 'Super Admin' : 'Staff'}</span>
        </b>
        <a href="/tonefo" target="_blank" rel="noopener noreferrer">
          View store <ArrowUpRight size={16} />
        </a>
        <button
          disabled={busy}
          onClick={() => {
            const data = new FormData();
            data.set('staff', user);
            run('logout', data);
          }}
        >
          <LogOut size={16} /> Sign out
        </button>
      </header>
      <div className="tf-inner">
        {!item ? (
          <>
            <div className="tf-title">
              <div>
                <p className="eyebrow">JCL Royal Group · {user}</p>
                <h1>Products</h1>
              </div>
              <button
                disabled={busy}
                className="button"
                onClick={() => open(blank)}
              >
                <Plus size={18} /> Add product
              </button>
            </div>
            {feedback}
            {superAdmin && <StaffManagement />}
            <div className="tf-panel">
              <div className="tf-tools">
                {['All', 'Published', 'Drafts'].map((title, i) => (
                  <button
                    key={title}
                    aria-pressed={status === title}
                    onClick={() => filter(title)}
                  >
                    {title} · {[items.length, count, items.length - count][i]}
                  </button>
                ))}
                <label className="tf-search">
                  <Search size={18} />
                  <input
                    type="search"
                    placeholder="Search products"
                    aria-label="Search products"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                </label>
              </div>
              {!rows.length && (
                <div className="tf-empty">
                  <Package size={42} />
                  <h2>
                    {items.length
                      ? 'No matching products'
                      : 'Add your first product'}
                  </h2>
                  <p>
                    {items.length
                      ? 'Try another search or filter.'
                      : 'Start with a name. Add photos and details when you’re ready to publish.'}
                  </p>
                </div>
              )}
              {rows.map((p) => (
                <article key={p.id} className="tf-row">
                  {p.photos.length ? (
                    <img alt="" src={photoUrl(p.photos[0])} />
                  ) : (
                    <Package />
                  )}
                  <div>
                    <b>{p.name}</b>
                    <small>
                      {p.category} · {priceLabel(p.price)} · {p.stock}
                    </small>
                  </div>
                  <span className={p.published ? 'tf-live' : ''}>
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                  <button onClick={() => open(p)}>Edit</button>
                  <button
                    onClick={() =>
                      open({
                        ...p,
                        id: '',
                        version: 0,
                        name: p.name + ' (copy)',
                        published: false,
                      })
                    }
                  >
                    Duplicate
                  </button>
                </article>
              ))}
            </div>
          </>
        ) : (
          <>
            <button disabled={busy} onClick={() => open()}>
              ← Products
            </button>
            <div className="tf-title">
              <h1>{item.id ? 'Edit product' : 'Add product'}</h1>
              <button onClick={() => toggle(!preview)}>
                {preview ? 'Back to editor' : 'Preview product'}
              </button>
            </div>
            {preview ? (
              <section className="tf-panel">
                <ProductView
                  item={item}
                  images={images.map((i) => i.url)}
                  preview
                />
              </section>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  save(true);
                }}
              >
                <fieldset disabled={busy} className="tf-edit">
                  <div className="tf-panel">
                    <h2>Product details</h2>
                    <label>
                      Product name
                      <input
                        required
                        maxLength={120}
                        placeholder="e.g. 43-inch smart TV"
                        value={item.name}
                        onChange={(e) =>
                          edit({ ...item, name: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Brand
                      <input
                        maxLength={80}
                        value={item.brand}
                        onChange={(e) =>
                          edit({ ...item, brand: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Description
                      <textarea
                        rows={4}
                        maxLength={3000}
                        required
                        value={item.description}
                        onChange={(e) =>
                          edit({ ...item, description: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Specifications
                      <textarea
                        rows={4}
                        maxLength={2000}
                        placeholder="One feature per line"
                        value={item.specs}
                        onChange={(e) =>
                          edit({ ...item, specs: e.target.value })
                        }
                      />
                    </label>
                  </div>
                  <div className="tf-panel">
                    <h2>Sales & availability</h2>
                    <label>
                      Category
                      <select
                        value={item.category}
                        onChange={(e) =>
                          edit({ ...item, category: e.target.value })
                        }
                      >
                        {departments.map(([name]) => (
                          <option key={name}>{name}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Price in GHS
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="Leave blank for enquiries"
                        value={item.price}
                        onChange={(e) =>
                          edit({ ...item, price: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Availability
                      <select
                        value={item.stock}
                        onChange={(e) =>
                          edit({ ...item, stock: e.target.value })
                        }
                      >
                        {availability.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <Upload size={16} /> Product photos
                      <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          e.target.value = '';
                          if (
                            files.length + images.length > 5 ||
                            files.some((f) => f.size > 8388608)
                          )
                            return fail(
                              'Choose up to five images, each under 8 MB.',
                            );
                          fail('');
                          setImages([
                            ...images,
                            ...files.map((data) => {
                              const url = URL.createObjectURL(data);
                              urls.current.add(url);
                              return { data, url };
                            }),
                          ]);
                        }}
                      />
                    </label>
                    <small>
                      Up to 5 photos · 8 MB each · compressed for upload. First
                      photo is the cover.
                    </small>
                    <div className="tf-thumbs">
                      {images.map((photo, i) => (
                        <div key={photo.url}>
                          <img src={photo.url} alt={'Product ' + (i + 1)} />
                          {i > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setImages([
                                  photo,
                                  ...images.filter((p) => p !== photo),
                                ])
                              }
                            >
                              Use cover
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              if (typeof photo.data !== 'string')
                                URL.revokeObjectURL(photo.url);
                              setImages(images.filter((p) => p !== photo));
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </fieldset>
                {feedback}
                <div className="tf-actions">
                  {item.id && (!cloud || superAdmin) && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => remove(item)}
                    >
                      Delete
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => save(false)}
                  >
                    {item.published ? 'Unpublish' : 'Save draft'}
                  </button>
                  <button className="button" disabled={busy}>
                    {busy
                      ? 'Saving…'
                      : item.published
                        ? 'Publish changes'
                        : 'Publish'}
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </main>
  );
}
