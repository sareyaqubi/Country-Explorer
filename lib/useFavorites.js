'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'world-explorer-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setFavorites(JSON.parse(stored));
    } catch {}
  }, []);

  const saveFavorites = useCallback((items) => {
    setFavorites(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, []);

  const isFavorite = useCallback((id) => {
    return favorites.some((f) => (f.cca2 || f.name?.common) === id);
  }, [favorites]);

  const toggleFavorite = useCallback((country) => {
    const id = country.cca2 || country.name?.common;
    setFavorites((prev) => {
      const exists = prev.some((f) => (f.cca2 || f.name?.common) === id);
      const updated = exists ? prev.filter((f) => (f.cca2 || f.name?.common) !== id) : [...prev, country];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const updated = prev.filter((f) => (f.cca2 || f.name?.common) !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { favorites, isFavorite, toggleFavorite, removeFavorite };
}
