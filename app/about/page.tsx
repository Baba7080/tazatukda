import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.2fr 0.8fr' }}>
          <div>
            <p className="badge">About us</p>
            <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>A premium makhana brand built for health-conscious living.</h1>
            <p style={{ color: '#4b5563', lineHeight: 1.9 }}>
              TazaTukda started with a simple belief: healthy snacks should feel luxurious, delightful, and easy to buy. We craft every pack with premium ingredients, artisan roasting, and marketplace-friendly purchase experiences.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3>Our promise</h3>
            <p>Quality ingredients, clean production, and vibrant flavors in every crunchy bite.</p>
            <h3 style={{ marginTop: '1.5rem' }}>Our values</h3>
            <ul style={{ marginTop: '0.75rem', display: 'grid', gap: '0.75rem' }}>
              <li>Premium sourcing</li>
              <li>Wellness-driven recipes</li>
              <li>Modern brand design</li>
              <li>Marketplace convenience</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="container" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '2rem', padding: '3rem 2rem', margin: '3rem auto' }}>
        <div className="feature-grid">
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4>Premium ingredients</h4>
            <p>Only the best fox nuts, spices, oils, and herbs are selected for every recipe.</p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4>Crafted in India</h4>
            <p>Inspired by Indian flavors and crafted for international standards.</p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4>Built for conversion</h4>
            <p>Every page, CTA, and product card is designed to drive marketplace clicks and growth.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
