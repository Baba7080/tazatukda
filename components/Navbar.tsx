'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const navItems = [
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Marketplaces', href: '/marketplaces' },
];

export function Navbar() {
  return (
    <header className="sticky-header">
      <div className="container navbar">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          </Link>
        </motion.div>

        <nav className="nav-links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
          <Link href="/admin" className="nav-link">
            Admin
          </Link>
        </nav>

        <Link href="/shop" className="primary-btn">
          <ShoppingBag size={16} />
          <span style={{ marginLeft: 8 }}>Shop</span>
        </Link>
      </div>
    </header>
  );
}
