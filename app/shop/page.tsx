'use client';

import { useMemo, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/data';

const sortOptions = [
  { value: 'best', label: 'Featured' },
  { value: 'priceAsc', label: 'Price: Low to High' },
  { value: 'priceDesc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' },
];

export default function ShopPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [price, setPrice] = useState('all');
  const [sort, setSort] = useState('best');

  const categories = ['All', ...Array.from(new Set(products.map((product) => product.category)))];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase()))
      .filter((product) => (category === 'All' ? true : product.category === category))
      .filter((product) => {
        if (price === 'all') return true;
        if (price === 'under400') return (product.discountPrice ?? product.price) <= 400;
        if (price === '400to500') return (product.discountPrice ?? product.price) <= 500;
        return (product.discountPrice ?? product.price) > 500;
      })
      .sort((a, b) => {
        if (sort === 'priceAsc') return (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price);
        if (sort === 'priceDesc') return (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price);
        if (sort === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [query, category, price, sort]);

  return (
    <main>
      <Navbar />
      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginTop: '3rem', marginBottom: '2rem' }}>
          <div>
            <p className="badge">Shop</p>
            <h1 style={{ margin: '1rem 0', fontSize: '2.8rem' }}>Browse premium makhana blends.</h1>
            <p style={{ color: '#4b5563', maxWidth: 540 }}>Search by flavor, filter by category, and compare price and ratings for the healthiest snack selections.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search snacks"
              style={{ borderRadius: '999px', border: '1px solid rgba(15,23,42,0.12)', padding: '0.95rem 1.2rem', minWidth: '220px' }}
            />
            <select value={sort} onChange={(event) => setSort(event.target.value)} style={{ borderRadius: '999px', border: '1px solid rgba(15,23,42,0.12)', padding: '0.95rem 1.2rem' }}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'minmax(220px, 280px) 1fr' }}>
          <aside className="glass-card" style={{ padding: '1.5rem' }}>
            <h3>Filters</h3>
            <div style={{ marginTop: '1.2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.65rem', fontWeight: 600 }}>Category</label>
              <select value={category} onChange={(event) => setCategory(event.target.value)} style={{ width: '100%', borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '0.95rem 1rem' }}>
                {categories.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.65rem', fontWeight: 600 }}>Price range</label>
              <select value={price} onChange={(event) => setPrice(event.target.value)} style={{ width: '100%', borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '0.95rem 1rem' }}>
                <option value="all">All prices</option>
                <option value="under400">Under ₹400</option>
                <option value="400to500">₹400 - ₹500</option>
                <option value="above500">Above ₹500</option>
              </select>
            </div>
          </aside>

          <section>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <p style={{ color: '#6b7280' }}>{filteredProducts.length} products available</p>
              <p style={{ color: '#6b7280' }}>Powered by marketplace-first purchase journeys</p>
            </div>
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
              {filteredProducts.length === 0 ? <p style={{ color: '#4b5563' }}>No products match your filters. Adjust your selections to explore more.</p> : null}
            </div>
          </section>
        </div>
      </section>
      <Footer />
    </main>
  );
}
