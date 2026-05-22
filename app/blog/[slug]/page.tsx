import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { blogPosts } from '@/lib/data';

type Props = { params: { slug: string } };

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <main>
      <Navbar />
      <section className="container" style={{ paddingTop: '4rem' }}>
        <p className="badge">Blog</p>
        <h1 style={{ margin: '1rem 0', fontSize: '3rem' }}>{post.title}</h1>
        <p style={{ color: '#6b7280' }}>{post.date}</p>
      </section>
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="glass-card" style={{ padding: '2rem', lineHeight: 1.9, color: '#334155' }}>
          <p>{post.excerpt}</p>
          <p style={{ marginTop: '1.5rem' }}>This article introduces premium snacking ideas and explains why marketplace-first purchase flows are ideal for a brand like TazaTukda.</p>
          <Link href="/blog" className="secondary-btn" style={{ marginTop: '1.8rem' }}>Back to blog</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
