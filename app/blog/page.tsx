import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { blogPosts } from '@/lib/data';

export default function BlogPage() {
  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">Blog</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>Snack stories, premium wellness, and marketplace insights.</h1>
        <p style={{ color: '#4b5563', maxWidth: 640, lineHeight: 1.9 }}>Read about healthy snacking, makhana benefits, and how to build a conversion-first brand.</p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="product-grid">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="card" style={{ padding: '2rem' }}>
              <p className="badge">{post.date}</p>
              <h2 style={{ margin: '1rem 0' }}>{post.title}</h2>
              <p style={{ color: '#4b5563' }}>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
