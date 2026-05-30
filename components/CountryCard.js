'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useFavorites } from '@/lib/useFavorites';

export default function CountryCard({ country, index = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(country.cca2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="card-glow rounded-xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] group"
    >
      <div className="relative h-48 overflow-hidden bg-[var(--secondary-bg)]">
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={`Flag of ${country.name?.common}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <button
          onClick={() => toggleFavorite(country)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-all z-10"
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg
            className={`w-5 h-5 transition-colors ${fav ? 'text-red-500 fill-red-500' : 'text-white'}`}
            fill={fav ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-[var(--text)] mb-1">{country.name?.common}</h3>
        <p className="text-sm text-[var(--muted-text)] mb-3">{country.capital?.[0] || 'N/A'}</p>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--secondary-bg)] text-[var(--muted-text)] border border-[var(--border)]">
            {country.region}
          </span>
          <span className="text-xs text-[var(--muted-text)]">
            {country.population?.toLocaleString() || 'N/A'}
          </span>
        </div>
        <Link
          href={`/countries/${country.cca2}`}
          className="block w-full text-center py-2.5 rounded-lg text-sm font-medium btn-primary"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
