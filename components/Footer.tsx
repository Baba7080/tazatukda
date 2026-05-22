import Link from 'next/link';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="badge">TazaTukda</div>
            <p style={{ marginTop: '0.8rem', maxWidth: 360, lineHeight: 1.8, color: 'rgba(255,255,255,0.76)' }}>
              Premium makhana snacks crafted for healthy Indian living with marketplace buy buttons and elevated flavor.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className="footer-link">
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            <p className="footer-link">hello@tazatukda.com</p>
            <p className="footer-link">+91 98765 43210</p>
            <p className="footer-link">Mumbai, India</p>
          </div>
        </div>
        <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1.5rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
          © 2026 TazaTukda. Crafted for premium healthy snacking.
        </div>
      </div>
    </footer>
  );
}
