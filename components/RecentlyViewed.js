'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function RecentlyViewed() {
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('world-explorer-recent');
      if (stored) setRecent(JSON.parse(stored));
    } catch {}
  }, []);

  if (recent.length === 0) return null;

  return (
    <section className="py-12 bg-[var(--secondary-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--text)] mb-8">Recently Viewed</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
          {recent.slice(0, 6).map((country) => (
            <Link
              key={country.cca2}
              href={`/countries/${country.cca2}`}
              className="flex-shrink-0 card-glow rounded-xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] w-48 group"
            >
              <div className="h-24 bg-[var(--secondary-bg)]">
                <img src={country.flag} alt={country.name} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-[var(--text)] truncate">{country.name}</p>
                <p className="text-xs text-[var(--muted-text)]">{country.region}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
