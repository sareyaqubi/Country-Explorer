'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import CountryCard from '@/components/CountryCard';
import { getAllCountries } from '@/lib/api';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllCountries()
      .then((data) => {
        setCountries(data);
      })
      .catch((err) => {
        console.error('Failed to load countries (search):', err);
      })
      .finally(() => setLoading(false));
  }, []);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return countries.filter(
      (c) =>
        c.name?.common?.toLowerCase().includes(q) ||
        c.name?.official?.toLowerCase().includes(q) ||
        c.capital?.[0]?.toLowerCase().includes(q) ||
        c.region?.toLowerCase().includes(q) ||
        c.subregion?.toLowerCase().includes(q)
    );
  }, [countries, query]);

  const suggestions = useMemo(() => {
    if (!query.trim() || results.length > 0) return [];
    const q = query.toLowerCase();
    return countries
      .filter((c) => c.name?.common?.toLowerCase().startsWith(q))
      .slice(0, 5);
  }, [countries, query, results]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[var(--text)] mb-4">Search Countries</h1>
          <p className="text-lg text-[var(--muted-text)]">
            Find any country instantly
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              placeholder="Type a country name, capital, or region..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--muted-text)] focus:outline-none focus:border-[var(--primary-accent)] text-lg transition-colors"
              aria-label="Search countries"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-[var(--primary-accent)] border-t-transparent" role="status">
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        ) : query.trim() === '' ? (
          <div className="text-center py-16">
            <svg className="w-20 h-20 mx-auto text-[var(--muted-text)] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-lg text-[var(--muted-text)]">
              Start typing to search through {countries.length} countries
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-20 h-20 mx-auto text-[var(--muted-text)] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-xl font-bold text-[var(--text)] mb-2">No results found</h2>
            <p className="text-[var(--muted-text)] mb-4">
              No countries match &quot;{query}&quot;
            </p>
            {suggestions.length > 0 && (
              <div>
                <p className="text-sm text-[var(--muted-text)] mb-3">Did you mean?</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {suggestions.map((c) => (
                    <button
                      key={c.cca2}
                      onClick={() => setQuery(c.name?.common)}
                      className="px-4 py-2 rounded-lg text-sm bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--primary-accent)] transition-colors"
                    >
                      {c.name?.common}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <p className="text-sm text-[var(--muted-text)] mb-6">
              Found {results.length} {results.length === 1 ? 'country' : 'countries'} for &ldquo;{query}&rdquo;
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((country, i) => (
                <CountryCard key={country.cca2 || country.name?.common} country={country} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
