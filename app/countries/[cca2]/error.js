'use client';

import Link from 'next/link';

export default function CountryDetailError({ error, reset }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-lg mx-auto px-4">
        <div className="mb-8">
          <svg className="w-24 h-24 mx-auto text-[var(--primary-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-[var(--text)] mb-3">Failed to load country</h2>
        <p className="text-[var(--muted-text)] mb-8">{error?.message || 'Could not fetch country data. Please check your connection.'}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button onClick={reset} className="px-6 py-3 rounded-xl text-sm font-semibold btn-primary">
            Try Again
          </button>
          <Link href="/countries" className="px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--primary-accent)] transition-all">
            Back to Countries
          </Link>
        </div>
      </div>
    </div>
  );
}
