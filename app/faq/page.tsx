import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { faqs } from '@/lib/data';

export default function FAQPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">FAQ</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Questions about TazaTukda, marketplaces, and snacks.</h1>
        <p style={{ color: '#4b5563', maxWidth: 640, lineHeight: 1.9 }}>Everything you need to know about our products, shipping, and buy button experience.</p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="faq-grid">
          {faqs.map((faq) => (
            <div key={faq.question} className="glass-card" style={{ padding: '2rem' }}>
              <h2>{faq.question}</h2>
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginTop: '1rem' }}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
