import { marketplaceNames } from '@/lib/data';

type MarketplaceButtonsProps = {
  marketplace: Record<string, string | undefined>;
};

export function MarketplaceButtons({ marketplace }: MarketplaceButtonsProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
      {Object.entries(marketplace).map(([key, url]) => {
        if (!url) return null;
        const info = marketplaceNames[key] ?? { label: key, accent: '#111' };
        return (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.95rem 1rem',
              background: '#fff',
              border: `1px solid ${info.accent}33`,
              color: '#111827',
              fontWeight: 700,
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: info.accent }} />
            {info.label}
          </a>
        );
      })}
    </div>
  );
}
