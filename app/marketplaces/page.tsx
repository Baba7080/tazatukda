import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { marketplaceNames } from '@/lib/data';

const sellerPlatforms = [
  { key: 'amazon', description: 'Shop on Amazon with trusted checkout.' },
  { key: 'flipkart', description: 'Buy from Flipkart for quick delivery.' },
  { key: 'blinkit', description: 'Get instant grocery-style delivery.' },
  { key: 'swiggy', description: 'Order via Swiggy Instamart for fast service.' },
  { key: 'bigbasket', description: 'Shop healthy snacks on BigBasket.' },
  { key: 'jiomart', description: 'Buy from JioMart with easy checkout.' },
  { key: 'meesho', description: 'Discover deals on Meesho.' },
];

export default function MarketplacesPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">Seller marketplace</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Purchase TazaTukda on your favorite marketplace.</h1>
        <p style={{ color: '#4b5563', maxWidth: 640, lineHeight: 1.9 }}>We support the leading Indian eCommerce apps with marketplace-tailored buttons and direct product links.</p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="product-grid">
          {sellerPlatforms.map((platform) => {
            const info = marketplaceNames[platform.key];
            return (
              <div key={platform.key} className="card" style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
                <div>
                  <div className="badge">{info.label}</div>
                  <h2 style={{ margin: '1rem 0' }}>{info.label}</h2>
                </div>
                <p style={{ color: '#4b5563' }}>{platform.description}</p>
                <a href="#" className="secondary-btn" style={{ width: 'fit-content' }}>View products</a>
              </div>
            );
          })}
        </div>
      </section>
      <Footer />
    </main>
  );
}
