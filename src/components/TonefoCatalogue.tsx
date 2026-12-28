'use client';
import { useState, useRef } from 'react';
import {
  ArrowUpRight,
  Refrigerator,
  Tv,
  Smartphone,
  Sun,
  ShieldCheck,
  Fan,
  Search,
  X,
} from 'lucide-react';
import {
  Product,
  departments,
  enquire,
  priceLabel,
  photoUrl,
  matches,
} from '@/lib/tonefo/model';
const icons = [Refrigerator, Tv, Smartphone, Sun, ShieldCheck, Fan];

export function ProductView({
  item,
  images,
  preview = false,
}: {
  item: Product;
  images: string[];
  preview?: boolean;
}) {
  const [index, setIndex] = useState(0);
  return (
    <div className="tf-view">
      <div>
        {images.length > 0 ? (
          <>
            <img
              className="tf-cover"
              src={images[index] || images[0]}
              alt={item.name}
            />
            {images.length > 1 && (
              <div className="tf-thumbs">
                {images.map((url, i) => (
                  <button
                    type="button"
                    key={url}
                    aria-pressed={index === i}
                    onClick={() => setIndex(i)}
                  >
                    <img src={url} alt={'View photo ' + (i + 1)} />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <p>Add a photo to preview it here.</p>
        )}
      </div>
      <div>
        <p className="eyebrow">{item.brand || item.category}</p>
        <h2>{item.name || 'Product name'}</h2>
        <b>{priceLabel(item.price)}</b> · {item.stock}
        <p className="tf-copy">{item.description}</p>
        {item.specs && (
          <>
            <h3>Specifications</h3>
            <p className="tf-copy">{item.specs}</p>
          </>
        )}
        {!preview && (
          <a
            className="button"
            target="_blank"
            rel="noopener noreferrer"
            href={enquire(
              item.brand + ' ' + item.name + ' (' + item.category + ')',
            )}
          >
            Ask on WhatsApp <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function TonefoCatalogue({ items }: { items: Product[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [order, setOrder] = useState('');
  const [stock, setStock] = useState(false);
  const [selected, select] = useState<Product>();
  const modal = useRef<HTMLDialogElement>(null);
  const shown = items.filter(
    (p) =>
      matches(p, query) &&
      (!category || p.category === category) &&
      (!stock || p.stock === 'In stock'),
  );
  if (order)
    shown.sort((a, b) =>
      !a.price || !b.price
        ? Number(!a.price) - Number(!b.price)
        : (Number(a.price) - Number(b.price)) * (order === 'asc' ? 1 : -1),
    );
  return (
    <section className="tf tonefo-catalogue">
      <p className="eyebrow">Tonefo catalogue</p>
      <h2>{items.length ? 'Browse products' : category || 'Shop by category'}</h2>
      {items.length ? (
        <>
          <div className="tf-tools">
            <label className="tf-search">
              <Search size={18} />
              <input
                aria-label="Search catalogue"
                type="search"
                placeholder="Search products, brands or categories"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              {departments.map(([title]) => (
                <option key={title}>{title}</option>
              ))}
            </select>
            <select
              aria-label="Sort products"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            >
              <option value="">Recently updated</option>
              <option value="asc">Price · low to high</option>
              <option value="desc">Price · high to low</option>
            </select>
            <label>
              <input
                type="checkbox"
                checked={stock}
                onChange={(e) => setStock(e.target.checked)}
              />{' '}
              In stock only
            </label>
          </div>
          <p role="status">
            {category && !items.some((p) => p.category === category)
              ? 'No products listed in this category yet.'
              : shown.length + (shown.length === 1 ? ' product' : ' products')}{' '}
            {shown.length === 0 && (
              <button
                className="text-link"
                onClick={() => {
                  setQuery('');
                  setCategory('');
                  setStock(false);
                }}
              >
                Clear filters
              </button>
            )}
          </p>
          <div className="tf-grid">
            {shown.map((p) => (
              <button
                className="tf-card"
                key={p.id}
                onClick={() => {
                  select(p);
                  modal.current?.showModal();
                }}
              >
                <img
                  loading="lazy"
                  className="tf-cover"
                  src={photoUrl(p.photos[0])}
                  alt={p.name}
                />
                <small>{p.brand || p.category}</small>
                <strong>{p.name}</strong>
                <span>{priceLabel(p.price)}</span>
                <small>{p.stock} · View details ↗</small>
              </button>
            ))}
          </div>
          <dialog
            ref={modal}
            aria-label="Product details"
            onClose={() => select(undefined)}
          >
            <button
              aria-label="Close details"
              className="tf-close"
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
            {selected && (
              <ProductView
                item={selected}
                images={selected.photos.map(photoUrl)}
              />
            )}
          </dialog>
        </>
      ) : category ? (
        <div className="tf-empty">
          <p role="status">No products listed in {category} yet.</p>
          <button type="button" className="text-link" onClick={() => setCategory('')}>
            ← All categories
          </button>
        </div>
      ) : (
        <>
          <p>Choose a category to browse products.</p>
          <div className="tf-grid">
            {departments.map(([title, examples], i) => {
              const Icon = icons[i];
              return (
                <button
                  type="button"
                  key={title}
                  className="tf-card"
                  onClick={() => setCategory(title)}
                >
                  <Icon size={30} />
                  <strong>{title}</strong>
                  <span>{examples}</span>
                  <small>Browse category →</small>
                </button>
              );
            })}
          </div>
        </>
      )}
      <p className="tonefo-catalogue-note">
        Looking for a specific model?{' '}
        <a
          href={enquire('a specific model')}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Ask Tonefo on WhatsApp
        </a>
      </p>
    </section>
  );
}
