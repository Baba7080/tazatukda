'use client';

import { motion } from 'framer-motion';

type Testimonial = {
  name: string;
  text: string;
};

export function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <div className="product-grid">
      {testimonials.map((testimonial, index) => (
        <motion.div key={index} className="glass-card" whileHover={{ y: -6 }}>
          <div style={{ padding: '2rem' }}>
            <p style={{ fontSize: '1rem', lineHeight: 1.9, color: '#334155' }}>&ldquo;{testimonial.text}&rdquo;</p>
            <p style={{ marginTop: '1.5rem', fontWeight: 700, color: '#0f172a' }}>{testimonial.name}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
