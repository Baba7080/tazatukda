'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/data';

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article whileHover={{ y: -6 }} className="card" style={{ overflow: 'hidden' }}>
      <div style={{ minHeight: 240, background: 'linear-gradient(180deg, #f8f3ec, #fff)', position: 'relative' }}>
        <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <div style={{ padding: '1.4rem 1.4rem 1.6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
          <span className="badge">{product.badge ?? product.category}</span>
          <span style={{ color: '#4b5563', fontSize: '0.9rem' }}>{product.weight}</span>
        </div>
        <Link href={`/product/${product.slug}`} style={{ display: 'block', marginBottom: '0.7rem', fontSize: '1.2rem', fontWeight: 700, color: 'var(--black)' }}>
          {product.name}
        </Link>
        <p style={{ color: '#6b7280', marginBottom: '1.2rem', fontSize: '0.95rem' }}>{product.description}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>₹{product.discountPrice ?? product.price}</span>
          {product.discountPrice ? <span style={{ textDecoration: 'line-through', color: '#9ca3af' }}>₹{product.price}</span> : null}
        </div>
        <Link href={`/product/${product.slug}`} className="secondary-btn" style={{ width: '100%', justifyContent: 'center' }}>
          View marketplace options
        </Link>
      </div>
    </motion.article>
  );
}
