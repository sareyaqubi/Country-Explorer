import Link from 'next/link';
import { getAllCountries } from '@/lib/api';
import CountryOfTheDay from '@/components/CountryOfTheDay';
import RecentlyViewed from '@/components/RecentlyViewed';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let countries = [];
  try {
    countries = await getAllCountries();
  } catch (err) {
    console.error('Failed to load countries (home):', err);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Unable to load data</h1>
          <p className="text-[var(--muted-text)]">Please try again later.</p>
        </div>
      </div>
    );
  }

  const totalCountries = countries.length;
  const regions = new Set(countries.map((c) => c.region)).size;
  const languages = new Set(countries.flatMap((c) => c.languages ? Object.values(c.languages) : [])).size;

  const randomCountry = countries[Math.floor(Math.random() * countries.length)];

  return (
    <>
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--secondary-bg)] via-transparent to-[var(--background)] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--primary-accent)] opacity-[0.03] blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[var(--neon-glow,var(--primary-accent))] opacity-[0.03] blur-3xl animate-pulse-glow" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8 animate-float">
            <svg className="w-24 h-24 mx-auto text-[var(--primary-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-[var(--text)] mb-6 leading-tight neon-glow">
            Explore Every Country
            <br />
            <span className="bg-gradient-to-r from-[var(--primary-accent)] to-[var(--neon-glow,var(--primary-accent))] bg-clip-text text-transparent">
              on Earth
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--muted-text)] max-w-2xl mx-auto mb-10">
            Your ultimate guide to all 195 countries. Discover flags, capitals, populations, languages, currencies, and fascinating facts from every corner of the world.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Link
              href="/countries"
              className="px-8 py-3.5 rounded-xl text-base font-semibold btn-primary inline-flex items-center gap-2"
            >
              Explore Countries
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href={`/countries/${randomCountry.cca2}`}
              className="px-8 py-3.5 rounded-xl text-base font-semibold bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--primary-accent)] hover:text-[var(--primary-accent)] transition-all inline-flex items-center gap-2"
            >
              Random Country
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="card-glow rounded-xl p-6 bg-[var(--card-bg)] border border-[var(--border)]">
              <div className="text-3xl font-bold text-[var(--primary-accent)] mb-1">{totalCountries}</div>
              <div className="text-sm text-[var(--muted-text)]">Total Countries</div>
            </div>
            <div className="card-glow rounded-xl p-6 bg-[var(--card-bg)] border border-[var(--border)]">
              <div className="text-3xl font-bold text-[var(--primary-accent)] mb-1">{regions}</div>
              <div className="text-sm text-[var(--muted-text)]">Regions</div>
            </div>
            <div className="card-glow rounded-xl p-6 bg-[var(--card-bg)] border border-[var(--border)]">
              <div className="text-3xl font-bold text-[var(--primary-accent)] mb-1">{languages.toLocaleString()}</div>
              <div className="text-sm text-[var(--muted-text)]">Languages</div>
            </div>
          </div>
        </div>
      </section>

      <CountryOfTheDay />
      <RecentlyViewed />
    </>
  );
}
