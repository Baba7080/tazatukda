import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ShippingPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">Shipping policy</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Marketplace-based delivery for quick convenience.</h1>
        <p style={{ color: '#4b5563', lineHeight: 1.9, maxWidth: 720 }}>
          TazaTukda product pages send you directly to your chosen marketplace, where shipping and delivery are handled by the partner platform.
        </p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2>Delivery details</h2>
          <p>Shipping timelines and charges depend on the marketplace you select and your delivery location.</p>
          <h2 style={{ marginTop: '1.5rem' }}>Order tracking</h2>
          <p>Track your order directly within the marketplace app or website you purchased from.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
