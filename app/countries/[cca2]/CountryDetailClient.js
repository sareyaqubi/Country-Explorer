'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useFavorites } from '@/lib/useFavorites';

export default function CountryDetailPageClient({ cca2 }) {
  const [country, setCountry] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`https://restcountries.com/v3.1/alpha/${cca2}`);
        if (!res.ok) throw new Error('Not found');
        const data = await res.json();
        const countryData = data[0];

        const allRes = await fetch(`https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,cca2,subregion,languages`);
        const allCountries = await allRes.json();
        const relatedData = allCountries.filter((c) => c.region === countryData.region && c.cca2 !== cca2).slice(0, 4);

        setCountry(countryData);
        setRelated(relatedData);

        const stored = JSON.parse(localStorage.getItem('world-explorer-recent') || '[]');
        const updated = [
          { name: countryData.name?.common, cca2: countryData.cca2, flag: countryData.flags?.svg || countryData.flags?.png, region: countryData.region },
          ...stored.filter((c) => c.cca2 !== cca2),
        ].slice(0, 10);
        localStorage.setItem('world-explorer-recent', JSON.stringify(updated));
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [cca2]);

  if (loading) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-[var(--primary-accent)] border-t-transparent" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[var(--text)] mb-4">Country Not Found</h1>
          <Link href="/countries" className="btn-primary px-6 py-3 rounded-xl inline-block">
            Back to Countries
          </Link>
        </div>
      </div>
    );
  }

  const fav = isFavorite(country.cca2);
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const currencies = country.currencies ? Object.values(country.currencies).map((c) => `${c.name || ''}${c.symbol ? ' (' + c.symbol + ')' : ''}`).join(', ') : 'N/A';
  const timezones = country.timezones?.join(', ') || 'N/A';
  const area = country.area?.toLocaleString() || 'N/A';
  const population = country.population?.toLocaleString() || 'N/A';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <Link
            href="/countries"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[var(--card-bg)] border border-[var(--border)] text-[var(--muted-text)] hover:text-[var(--primary-accent)] hover:border-[var(--primary-accent)] transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </Link>
          <button
            onClick={() => toggleFavorite(country)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              fav
                ? 'bg-red-500/10 border-red-500/30 text-red-500'
                : 'bg-[var(--card-bg)] border-[var(--border)] text-[var(--muted-text)] hover:text-[var(--primary-accent)]'
            }`}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg
              className="w-4 h-4"
              fill={fav ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {fav ? 'Favorited' : 'Favorite'}
          </button>
        </div>

        <div className="card-glow rounded-2xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] mb-8">
          <div className="grid md:grid-cols-2">
            <div className="bg-[var(--secondary-bg)]">
              <img
                src={country.flags?.svg || country.flags?.png}
                alt={`Flag of ${country.name?.common}`}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <h1 className="text-3xl md:text-4xl font-extrabold text-[var(--text)] mb-1">
                {country.name?.common}
              </h1>
              <p className="text-lg text-[var(--muted-text)] mb-6">{country.name?.official}</p>

              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Capital" value={country.capital?.[0] || 'N/A'} />
                <DetailItem label="Region" value={country.region} />
                <DetailItem label="Subregion" value={country.subregion || 'N/A'} />
                <DetailItem label="Population" value={population} />
                <DetailItem label="Area (km²)" value={area} />
                <DetailItem label="Languages" value={languages} />
              </div>
            </div>
          </div>
        </div>

        <div className="card-glow rounded-2xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] mb-8">
          <div className="p-8 md:p-10">
            <h2 className="text-xl font-bold text-[var(--text)] mb-6">Additional Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-text)] mb-1">Currencies</p>
                <p className="text-sm text-[var(--text)]">{currencies}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-text)] mb-1">Timezones</p>
                <p className="text-sm text-[var(--text)]">{timezones}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-text)] mb-1">Maps</p>
                {country.maps?.googleMaps ? (
                  <a
                    href={country.maps.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--primary-accent)] hover:underline inline-flex items-center gap-1"
                  >
                    View on Google Maps
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ) : (
                  <span className="text-sm text-[var(--muted-text)]">N/A</span>
                )}
              </div>
            </div>
            {country.coatOfArms?.svg && (
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-text)] mb-3">Coat of Arms</p>
                <img
                  src={country.coatOfArms.svg}
                  alt={`Coat of arms of ${country.name?.common}`}
                  className="h-24 object-contain"
                />
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-[var(--text)] mb-6">
              More from {country.region}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((c) => (
                <Link
                  key={c.cca2}
                  href={`/countries/${c.cca2}`}
                  className="card-glow rounded-xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] group"
                >
                  <div className="h-24 bg-[var(--secondary-bg)]">
                    <img src={c.flags?.svg || c.flags?.png} alt={c.name?.common} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-[var(--text)] truncate">{c.name?.common}</p>
                    <p className="text-xs text-[var(--muted-text)]">{c.capital?.[0] || 'N/A'}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-text)] mb-1">{label}</p>
      <p className="text-sm font-medium text-[var(--text)]">{value}</p>
    </div>
  );
}
