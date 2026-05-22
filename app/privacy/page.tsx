import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">Privacy policy</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Your privacy is important to TazaTukda.</h1>
        <p style={{ color: '#4b5563', lineHeight: 1.9, maxWidth: 720 }}>
          We collect only the information needed to provide a premium user experience, manage marketplace analytics, and communicate product updates.
        </p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2>Information collection</h2>
          <p>We may collect email addresses and inquiry details when you subscribe or contact us.</p>
          <h2 style={{ marginTop: '1.5rem' }}>Use of data</h2>
          <p>Data is used to respond to inquiries, improve user experiences, and support marketing communication.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
