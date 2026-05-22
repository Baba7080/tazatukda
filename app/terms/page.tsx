import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">Terms & Conditions</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Terms for using TazaTukda digital brand experiences.</h1>
        <p style={{ color: '#4b5563', lineHeight: 1.9, maxWidth: 720 }}>
          These terms govern your access to product information, marketplace links, and digital content provided by TazaTukda.
        </p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2>Service usage</h2>
          <p>We provide product listings, purchase pathways, and information for educational and marketing purposes.</p>
          <h2 style={{ marginTop: '1.5rem' }}>Marketplace purchases</h2>
          <p>All purchases are completed on third-party marketplaces. TazaTukda is not responsible for order fulfillment by external platforms.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
