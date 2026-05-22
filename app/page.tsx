'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { products, bestSellers, faqs, testimonials, socialImages, heroHighlights } from '@/lib/data';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="container">
        <div className="hero-grid" style={{ alignItems: 'center', paddingTop: '3rem' }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="badge">Premium Healthy Snacks</div>
            <h1 className="hero-title" style={{ margin: '1.2rem 0' }}>
              TazaTukda—luxury makhana crafted for modern energy.
            </h1>
            <p className="hero-text">
              Discover premium roasted makhana blends with bold spice, clean ingredients, and multiple marketplace purchase options for fast buying.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
              <a href="#shop" className="primary-btn">Shop the collection</a>
              <a href="#story" className="secondary-btn">Brand story</a>
            </div>
            <div style={{ display: 'grid', gap: '0.85rem', marginTop: '2.5rem' }}>
              {heroHighlights.map((item) => (
                <div key={item} className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--gold)' }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="card" style={{ overflow: 'hidden', position: 'relative' }}>
              <div style={{ height: '520px', background: 'linear-gradient(180deg, rgba(245,227,206,.9), #fff)' }}>
                <img src="https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=1200&q=80" alt="TazaTukda makhana" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.8rem' }}>
                <p style={{ color: '#4b5563', marginBottom: '0.8rem' }}>Clean ingredients, premium craft, conscious snacking.</p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div className="badge">Zero preservatives</div>
                  <div className="badge">Gluten-free</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="shop" className="container" style={{ paddingTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div>
            <p className="badge">Featured products</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>Shop premium makhana</h2>
          </div>
          <p style={{ color: '#6b7280', maxWidth: 520 }}>
            Browse curated snack blends made for busy lives, wellness, and the joy of a crunchy, flavorful bite.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(247,242,236,0.95))', borderRadius: '2rem', margin: '3rem auto', padding: '3rem 2rem' }}>
        <div className="feature-grid">
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3>Marketplace-first shopping</h3>
            <p>Each product page includes links to Amazon, Flipkart, Blinkit, Zepto, Swiggy, BigBasket, Jiomart, Meesho and more.</p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3>Premium wellness ingredients</h3>
            <p>Healthy makhana roasted in controlled batches with clean oils, real spices, and zero artificial colors.</p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3>Designed for conversion</h3>
            <p>Fast interactions, clear CTAs, mobile-first layouts, and high-impact visuals to drive marketplace clicks.</p>
          </div>
        </div>
      </section>

      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <div>
            <p className="badge">Why choose us</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2.1rem' }}>Healthy Indian snacks with a modern premium edge.</h2>
          </div>
          <p style={{ color: '#6b7280', maxWidth: 520 }}>
            TazaTukda blends traditional snacking with modern flavor design. Every bite is crisp, vibrant, and built for daily energy.
          </p>
        </div>
        <div className="feature-grid">
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4>Small-batch roast</h4>
            <p>Careful roasting maintains crunch, flavor, and nutrient balance.</p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4>Marketplace reach</h4>
            <p>Multiple purchase paths ensure your customer finds the brand on their trusted platform.</p>
          </div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h4>Modern premium design</h4>
            <p>Minimal, elegant user experiences designed for fast mobile conversion.</p>
          </div>
        </div>
      </section>

      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <div>
            <p className="badge">Best sellers</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>Popular crunchy blends</h2>
          </div>
          <p style={{ color: '#6b7280', maxWidth: 520 }}>
            Shop top-rated snack packs chosen for their flavor, nutrition, and Amazon/Flipkart buy options.
          </p>
        </div>
        <div className="product-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container">
        <div style={{ marginBottom: '2rem' }}>
          <p className="badge">Customer love</p>
          <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>Trusted by healthy snack seekers</h2>
        </div>
        <TestimonialsCarousel testimonials={testimonials} />
      </section>

      <section className="container" style={{ background: 'rgba(255,255,255,0.82)', borderRadius: '2rem', padding: '3rem 2rem' }}>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.2fr 0.8fr' }}>
          <div>
            <p className="badge">Healthy lifestyle</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>Fuel your day with crunchy makhana.</h2>
            <p style={{ color: '#4b5563', lineHeight: 1.9 }}>
              TazaTukda snacks are made for clean energy, mindful indulgence, and premium flavor without compromise.
            </p>
          </div>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <strong>Low calorie</strong>
              <p>Perfect for snacking between meetings, workouts, and travel.</p>
            </div>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <strong>Natural ingredients</strong>
              <p>No artificial flavors, no preservatives, no guilt.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="container">
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1.2fr 0.8fr' }}>
          <div>
            <p className="badge">Our story</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>A premium snack brand rooted in wellness</h2>
            <p style={{ color: '#4b5563', lineHeight: 1.9 }}>
              TazaTukda is inspired by Indian snack heritage and reimagined for modern health-conscious lives. We celebrate crunchy satisfaction with elevated flavors.
            </p>
          </div>
          <div className="card" style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
            <div>
              <strong>Mission</strong>
              <p>To make healthy snacking desirable, convenient, and premium.</p>
            </div>
            <div>
              <strong>Vision</strong>
              <p>To become the trusted makhana brand for every Indian household and wellness seeker.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ marginTop: '3rem' }}>
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {socialImages.map((src, index) => (
            <div key={index} className="card" style={{ minHeight: '260px', overflow: 'hidden' }}>
              <img src={src} alt={`Social feed ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingTop: '2rem' }}>
        <div style={{ display: 'grid', gap: '2rem' }}>
          <div>
            <p className="badge">Frequently asked</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>Common questions answered</h2>
          </div>
          <div className="faq-grid">
            {faqs.map((faq) => (
              <div key={faq.question} className="glass-card" style={{ padding: '1.8rem' }}>
                <h4 style={{ marginBottom: '0.9rem' }}>{faq.question}</h4>
                <p style={{ color: '#4b5563', lineHeight: 1.8 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2.2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', alignItems: 'center' }}>
          <div>
            <p className="badge">Newsletter</p>
            <h2 style={{ margin: '1rem 0', fontSize: '2rem' }}>Stay updated with new flavors & offers</h2>
            <p style={{ color: '#4b5563', maxWidth: 520 }}>Subscribe for product launches, marketplace deals, and premium snack stories.</p>
          </div>
          <form style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <input type="email" placeholder="Your email" style={{ padding: '1rem 1.2rem', borderRadius: '999px', border: '1px solid rgba(15,23,42,0.12)', minWidth: '240px' }} />
            <button className="primary-btn" type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
