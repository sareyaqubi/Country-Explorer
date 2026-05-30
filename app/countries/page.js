import { getAllCountries } from '@/lib/api';
import CountriesClient from './CountriesClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'All Countries | World Explorer',
  description: 'Browse all countries of the world. Search, filter by region, and sort by population or name.',
};

export default async function CountriesPage() {
  let countries = [];
  try {
    countries = await getAllCountries();
  } catch (err) {
    console.error('Failed to load countries (countries page):', err);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Unable to load countries</h1>
          <p className="text-[var(--muted-text)]">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[var(--text)] mb-4">All Countries</h1>
          <p className="text-lg text-[var(--muted-text)]">
            Discover {countries.length} countries across the globe
          </p>
        </div>
        <CountriesClient countries={countries} />
      </div>
    </div>
  );
}
