import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.1fr 0.9fr' }}>
          <div>
            <p className="badge">Contact</p>
            <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Let’s connect about premium munchies and marketplace strategy.</h1>
            <p style={{ color: '#4b5563', lineHeight: 1.9 }}>
              Have a question about orders, partnerships, or product launches? Send us a message and we’ll respond within one business day.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3>Contact details</h3>
            <p style={{ marginTop: '1rem' }}>hello@tazatukda.com</p>
            <p>+91 98765 43210</p>
            <p>Mumbai, India</p>
          </div>
        </div>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem', display: 'grid', gap: '1.5rem', maxWidth: 780, margin: '0 auto' }}>
          <form style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <label>Name</label>
              <input type="text" placeholder="Your name" style={{ borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '1rem' }} />
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <label>Email</label>
              <input type="email" placeholder="you@example.com" style={{ borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '1rem' }} />
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <label>Message</label>
              <textarea placeholder="Tell us how we can help" rows={6} style={{ borderRadius: '1rem', border: '1px solid rgba(15,23,42,0.12)', padding: '1rem' }} />
            </div>
            <button type="submit" className="primary-btn">Send inquiry</button>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
