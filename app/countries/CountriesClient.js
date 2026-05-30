'use client';

import { useState, useMemo } from 'react';
import CountryCard from '@/components/CountryCard';

const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
const SORT_OPTIONS = [
  { value: 'pop-desc', label: 'Population: High to Low' },
  { value: 'pop-asc', label: 'Population: Low to High' },
  { value: 'name-asc', label: 'Name: A-Z' },
  { value: 'name-desc', label: 'Name: Z-A' },
];

export default function CountriesClient({ countries }) {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All');
  const [sort, setSort] = useState('pop-desc');

  const filtered = useMemo(() => {
    let result = [...countries];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.name?.common?.toLowerCase().includes(q) ||
          c.capital?.[0]?.toLowerCase().includes(q) ||
          c.region?.toLowerCase().includes(q)
      );
    }

    if (region !== 'All') {
      result = result.filter((c) => c.region === region);
    }

    switch (sort) {
      case 'pop-desc':
        result.sort((a, b) => (b.population || 0) - (a.population || 0));
        break;
      case 'pop-asc':
        result.sort((a, b) => (a.population || 0) - (b.population || 0));
        break;
      case 'name-asc':
        result.sort((a, b) => (a.name?.common || '').localeCompare(b.name?.common || ''));
        break;
      case 'name-desc':
        result.sort((a, b) => (b.name?.common || '').localeCompare(a.name?.common || ''));
        break;
    }

    return result;
  }, [countries, search, region, sort]);

  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted-text)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Search countries, capitals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] placeholder-[var(--muted-text)] focus:outline-none focus:border-[var(--primary-accent)] transition-colors"
            aria-label="Search countries"
          />
        </div>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] focus:outline-none focus:border-[var(--primary-accent)] transition-colors"
          aria-label="Filter by region"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r === 'All' ? 'All Regions' : r}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] focus:outline-none focus:border-[var(--primary-accent)] transition-colors"
          aria-label="Sort countries"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-16 h-16 mx-auto text-[var(--muted-text)] mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-lg text-[var(--muted-text)]">No countries found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((country, i) => (
            <CountryCard key={country.cca2 || country.name?.common} country={country} index={i} />
          ))}
        </div>
      )}

      <div className="text-center mt-8 text-sm text-[var(--muted-text)]">
        Showing {filtered.length} of {countries.length} countries
      </div>
    </>
  );
}
