'use client';

import { useEffect, useMemo, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Product, marketplaceNames, products as initialProducts } from '@/lib/data';

const authKey = 'tazatukda-admin-token';
const marketplaceKeys = Object.keys(marketplaceNames) as Array<keyof typeof marketplaceNames>;

function generateToken() {
  return Math.random().toString(36).slice(2);
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  useEffect(() => {
    const token = window.localStorage.getItem(authKey);
    if (token) setIsAuthenticated(true);
    const stored = window.localStorage.getItem('tazatukda-products');
    if (stored) {
      try {
        setProducts(JSON.parse(stored));
      } catch {
        setProducts(initialProducts);
      }
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      window.localStorage.setItem('tazatukda-products', JSON.stringify(products));
    }
  }, [products, isAuthenticated]);

  const productMetrics = useMemo(() => {
    const lowStock = products.filter((product) => product.stock > 0 && product.stock <= 10).length;
    const totalLinks = products.reduce((sum, product) => sum + Object.values(product.marketplace).filter(Boolean).length, 0);
    const clicks = 1200 + totalLinks * 12;
    return { lowStock, totalLinks, clicks };
  }, [products]);

  const topProducts = useMemo(() => products.slice(0, 3), [products]);

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();
    if (email === 'admin@tazatukda.com' && password === 'tazatukda123') {
      window.localStorage.setItem(authKey, generateToken());
      setIsAuthenticated(true);
    } else {
      alert('Invalid credentials. Use admin@tazatukda.com / tazatukda123');
    }
  };

  const beginEdit = (product: Product) => {
    setEditingId(product.id);
    setEditProduct(JSON.parse(JSON.stringify(product)) as Product);
  };

  // Handle image upload (local file to base64)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    if (!editProduct) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result as string;
      setEditProduct({
        ...editProduct,
        images: editProduct.images.map((img, i) => (i === idx ? url : img)),
      });
    };
    reader.readAsDataURL(file);
  };

  // Add new image slot
  const addImageSlot = () => {
    if (!editProduct) return;
    setEditProduct({ ...editProduct, images: [...editProduct.images, ''] });
  };

  // Remove image slot
  const removeImageSlot = (idx: number) => {
    if (!editProduct) return;
    setEditProduct({ ...editProduct, images: editProduct.images.filter((_, i) => i !== idx) });
  };

  // Update image by URL
  const updateImageUrl = (idx: number, url: string) => {
    if (!editProduct) return;
    setEditProduct({ ...editProduct, images: editProduct.images.map((img, i) => (i === idx ? url : img)) });
  };

  const updateField = (field: keyof Product, value: string) => {
    if (!editProduct) return;
    const numericFields: Array<keyof Product> = ['price', 'discountPrice', 'stock', 'rating'];
    setEditProduct({
      ...editProduct,
      [field]: numericFields.includes(field) ? Number(value) : value,
    } as Product);
  };

  const updateMarketplace = (market: keyof Product['marketplace'], value: string) => {
    if (!editProduct) return;
    setEditProduct({
      ...editProduct,
      marketplace: {
        ...editProduct.marketplace,
        [market]: value,
      },
    });
  };

  const saveProduct = () => {
    if (!editProduct) return;
    setProducts((prev) => prev.map((product) => (product.id === editProduct.id ? editProduct : product)));
    setEditingId(null);
    setEditProduct(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditProduct(null);
  };

  const deleteProduct = (id: string) => {
    if (!window.confirm('Delete this product?')) return;
    setProducts((prev) => prev.filter((product) => product.id !== id));
    if (editingId === id) cancelEdit();
  };

  const toggleProduct = (id: string) => {
    setProducts((prev) => prev.map((product) => product.id === id ? { ...product, stock: product.stock > 0 ? 0 : 15 } : product));
  };

  if (!isAuthenticated) {
    return (
      <main>
        <Navbar />
        <section className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="glass-card" style={{ maxWidth: 560, margin: '0 auto', padding: '2.5rem' }}>
            <h1 style={{ marginBottom: '1.5rem' }}>Admin login</h1>
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1rem' }}>
              <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="admin@tazatukda.com" style={{ borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '1rem' }} />
              <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" style={{ borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '1rem' }} />
              <button type="submit" className="primary-btn">Log in</button>
            </form>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <p className="badge">Admin dashboard</p>
        <h1 style={{ margin: '1rem 0', fontSize: '2.8rem' }}>TazaTukda analytics & product controls.</h1>
        <div className="stats-grid" style={{ marginTop: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.8rem' }}>
            <p style={{ color: '#6b7280' }}>Total products</p>
            <h2 style={{ marginTop: '1rem' }}>{products.length}</h2>
          </div>
          <div className="glass-card" style={{ padding: '1.8rem' }}>
            <p style={{ color: '#6b7280' }}>Marketplace clicks</p>
            <h2 style={{ marginTop: '1rem' }}>{productMetrics.clicks}</h2>
          </div>
          <div className="glass-card" style={{ padding: '1.8rem' }}>
            <p style={{ color: '#6b7280' }}>Inventory alerts</p>
            <h2 style={{ marginTop: '1rem' }}>{productMetrics.lowStock}</h2>
          </div>
          <div className="glass-card" style={{ padding: '1.8rem' }}>
            <p style={{ color: '#6b7280' }}>Total marketplace links</p>
            <h2 style={{ marginTop: '1rem' }}>{productMetrics.totalLinks}</h2>
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2>Product management</h2>
          <div style={{ overflowX: 'auto', marginTop: '1.5rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(15,23,42,0.12)' }}>
                  <th style={{ padding: '1rem 0.75rem' }}>Product</th>
                  <th style={{ padding: '1rem 0.75rem' }}>Stock</th>
                  <th style={{ padding: '1rem 0.75rem' }}>Marketplace links</th>
                  <th style={{ padding: '1rem 0.75rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} style={{ borderBottom: '1px solid rgba(15,23,42,0.08)' }}>
                    <td style={{ padding: '1rem 0.75rem' }}>{product.name}</td>
                    <td style={{ padding: '1rem 0.75rem' }}>{product.stock > 0 ? `${product.stock}` : 'Disabled'}</td>
                    <td style={{ padding: '1rem 0.75rem' }}>{Object.values(product.marketplace).filter(Boolean).length}</td>
                    <td style={{ padding: '1rem 0.75rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <button onClick={() => beginEdit(product)} className="secondary-btn" style={{ minWidth: 110 }}>
                        Edit
                      </button>
                      <button onClick={() => toggleProduct(product.id)} className="secondary-btn" style={{ minWidth: 110 }}>
                        {product.stock > 0 ? 'Disable' : 'Enable'}
                      </button>
                      <button onClick={() => deleteProduct(product.id)} className="secondary-btn" style={{ minWidth: 110 }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {editProduct ? (
          <div className="glass-card" style={{ padding: '2rem', marginTop: '2rem' }}>
            <h2>Edit {editProduct.name}</h2>
            <div style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
              <div style={{ display: 'grid', gap: '0.8rem' }}>
                <label>Product name</label>
                <input value={editProduct.name} onChange={(event) => updateField('name', event.target.value)} style={{ borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '1rem' }} />
              </div>
              <div style={{ display: 'grid', gap: '0.8rem', gridTemplateColumns: '1fr 1fr 1fr' }}>
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  <label>Price</label>
                  <input type="number" value={editProduct.price} onChange={(event) => updateField('price', event.target.value)} style={{ borderRadius: '1rem', border: '1px solid #e0e7ef', padding: '1rem', background: '#f8fafc' }} />
                </div>
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  <label>Discount price</label>
                  <input type="number" value={editProduct.discountPrice ?? ''} onChange={(event) => updateField('discountPrice', event.target.value)} style={{ borderRadius: '1rem', border: '1px solid #e0e7ef', padding: '1rem', background: '#f8fafc' }} />
                </div>
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  <label>Stock</label>
                  <input type="number" value={editProduct.stock} onChange={(event) => updateField('stock', event.target.value)} style={{ borderRadius: '1rem', border: '1px solid #e0e7ef', padding: '1rem', background: '#f8fafc' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gap: '0.8rem' }}>
                <label>Description</label>
                <textarea value={editProduct.description} onChange={(event) => updateField('description', event.target.value)} rows={4} style={{ borderRadius: '1rem', border: '1px solid #e0e7ef', padding: '1rem', background: '#f8fafc' }} />
              </div>

              <div style={{ display: 'grid', gap: '0.8rem' }}>
                <label>Product images</label>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                  {editProduct.images.map((img, idx) => (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 120 }}>
                      <div style={{ width: 100, height: 100, borderRadius: 16, background: '#f3f4f6', border: '1.5px solid #e0e7ef', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: 6 }}>
                        {img ? <img src={img} alt="Product" style={{ maxWidth: '100%', maxHeight: '100%' }} /> : <span style={{ color: '#b0b8c9' }}>No image</span>}
                      </div>
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, idx)} style={{ fontSize: 12 }} />
                      <input type="text" value={img} onChange={(e) => updateImageUrl(idx, e.target.value)} placeholder="Paste image URL" style={{ borderRadius: 8, border: '1px solid #e0e7ef', padding: '0.5rem', fontSize: 12, width: 100 }} />
                      <button type="button" onClick={() => removeImageSlot(idx)} style={{ color: '#e11d48', background: 'none', border: 'none', fontSize: 12, cursor: 'pointer', marginTop: 2 }}>Remove</button>
                    </div>
                  ))}
                  <button type="button" onClick={addImageSlot} style={{ borderRadius: 12, border: '1.5px dashed #a5b4fc', background: '#f8fafc', color: '#6366f1', padding: '0.5rem 1.2rem', fontWeight: 700, fontSize: 16, height: 48, marginBottom: 8, cursor: 'pointer' }}>+ Add</button>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '0.8rem' }}>
                <label>Marketplace links</label>
                <div style={{ display: 'grid', gap: '0.85rem' }}>
                  {marketplaceKeys.map((market) => (
                    <div key={market} style={{ display: 'grid', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 700 }}>{marketplaceNames[market].label}</span>
                      <input
                        value={editProduct.marketplace[market] ?? ''}
                        onChange={(event) => updateMarketplace(market, event.target.value)}
                        placeholder={`Paste ${marketplaceNames[market].label} URL or leave blank`}
                        style={{ borderRadius: '1rem', border: '1px solid #e0e7ef', padding: '1rem', background: '#f8fafc' }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <button onClick={saveProduct} className="primary-btn">Save product</button>
                <button onClick={cancelEdit} className="secondary-btn">Cancel</button>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2>Analytics snapshot</h2>
          <div className="stats-grid" style={{ marginTop: '1.5rem' }}>
            {topProducts.map((item) => (
              <div key={item.id} className="glass-card" style={{ padding: '1.25rem' }}>
                <h3 style={{ marginBottom: '0.8rem' }}>{item.name}</h3>
                <p style={{ color: '#6b7280' }}>Marketplace links: {Object.values(item.marketplace).filter(Boolean).length}</p>
                <p style={{ marginTop: '0.6rem' }}>Stock: {item.stock}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
