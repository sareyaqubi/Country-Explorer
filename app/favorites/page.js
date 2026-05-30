'use client';

import { motion } from 'framer-motion';
import CountryCard from '@/components/CountryCard';
import { useFavorites } from '@/lib/useFavorites';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[var(--text)] mb-4">Favorite Countries</h1>
          <p className="text-lg text-[var(--muted-text)]">
            Your collection of favorite countries
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-[var(--muted-text)] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-[var(--text)] mb-2">No favorites yet</h2>
            <p className="text-[var(--muted-text)] mb-8">
              Start exploring countries and add your favorites!
            </p>
            <a
              href="/countries"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold btn-primary"
            >
              Explore Countries
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((country, i) => (
              <CountryCard key={country.cca2 || country.name?.common} country={country} index={i} />
            ))}
          </div>
        )}

        {favorites.length > 0 && (
          <div className="text-center mt-8 text-sm text-[var(--muted-text)]">
            {favorites.length} {favorites.length === 1 ? 'country' : 'countries'} in your favorites
          </div>
        )}
      </div>
    </motion.div>
  );
}
