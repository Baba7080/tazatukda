import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MarketplaceButtons } from '@/components/MarketplaceButtons';
import { products, getProductBySlug } from '@/lib/data';

type Props = {
  params: { slug: string };
};

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3);

  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '3rem' }}>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.2fr 0.8fr' }}>
          <div>
            <div style={{ borderRadius: '2rem', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
              <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '520px', objectFit: 'cover' }} />
            </div>
          </div>
          <aside className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <span className="badge">{product.badge ?? product.category}</span>
              <span style={{ color: '#4b5563' }}>{product.flavor}</span>
            </div>
            <h1 style={{ margin: '1rem 0', fontSize: '2.5rem' }}>{product.name}</h1>
            <p style={{ color: '#4b5563', lineHeight: 1.8 }}>{product.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700 }}>₹{product.discountPrice ?? product.price}</span>
              {product.discountPrice ? <span style={{ textDecoration: 'line-through', color: '#9ca3af' }}>₹{product.price}</span> : null}
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Stock:</strong> {product.stock > 0 ? `${product.stock} packs available` : 'Out of stock'}
            </div>
            <MarketplaceButtons marketplace={product.marketplace} />
          </aside>
        </div>

        <section style={{ marginTop: '3rem' }}>
          <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1.3fr 0.9fr' }}>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h2>Nutrition & ingredients</h2>
              <div style={{ display: 'grid', gap: '0.9rem', marginTop: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {Object.entries(product.nutrition).map(([key, value]) => (
                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(15,23,42,0.08)', paddingBottom: '0.85rem' }}>
                      <span>{key}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: '1.8rem' }}>
                <h3>Ingredients</h3>
                <ul style={{ display: 'grid', gap: '0.55rem', marginTop: '0.8rem', color: '#475569' }}>
                  {product.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3>Product details</h3>
              <ul style={{ marginTop: '1rem', display: 'grid', gap: '0.85rem', color: '#475569' }}>
                <li><strong>Category:</strong> {product.category}</li>
                <li><strong>Flavor Profile:</strong> {product.flavor}</li>
                <li><strong>Weight:</strong> {product.weight}</li>
                <li><strong>Rating:</strong> {product.rating} / 5</li>
                <li><strong>Tags:</strong> {product.tags.join(', ')}</li>
              </ul>
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section style={{ marginTop: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <p className="badge">Related</p>
                <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>More from this collection</h2>
              </div>
              <Link href="/shop" className="secondary-btn">View all snacks</Link>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <div key={item.id} className="card" style={{ overflow: 'hidden' }}>
                  <img src={item.images[0]} alt={item.name} style={{ width: '100%', height: 220, objectFit: 'cover' }} />
                  <div style={{ padding: '1.4rem' }}>
                    <Link href={`/product/${item.slug}`} style={{ display: 'block', fontWeight: 700, marginBottom: '0.65rem' }}>{item.name}</Link>
                    <p style={{ color: '#6b7280', marginBottom: '1rem' }}>{item.flavor}</p>
                    <span style={{ fontWeight: 700 }}>₹{item.discountPrice ?? item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </section>
      <Footer />
    </main>
  );
}
