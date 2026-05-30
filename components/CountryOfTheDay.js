import Link from 'next/link';
import { getAllCountries } from '@/lib/api';

export default async function CountryOfTheDay() {
  const countries = await getAllCountries();
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const index = seed % countries.length;
  const country = countries[index];

  if (!country) return null;

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary-accent)]">
            Country of the Day
          </span>
          <h2 className="text-3xl font-bold text-[var(--text)] mt-2">
            {country.name?.common}
          </h2>
        </div>
        <div className="card-glow rounded-2xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)] max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-full bg-[var(--secondary-bg)]">
              <img
                src={country.flags?.svg || country.flags?.png}
                alt={`Flag of ${country.name?.common}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[var(--text)] mb-2">{country.name?.common}</h3>
              <p className="text-sm text-[var(--muted-text)] mb-4">{country.capital?.[0] || 'N/A'}</p>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--muted-text)]">Region</span>
                  <span className="text-[var(--text)] font-medium">{country.region}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--muted-text)]">Population</span>
                  <span className="text-[var(--text)] font-medium">{country.population?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--muted-text)]">Subregion</span>
                  <span className="text-[var(--text)] font-medium">{country.subregion || 'N/A'}</span>
                </div>
              </div>
              <Link
                href={`/countries/${country.cca2}`}
                className="inline-block text-center py-2.5 px-6 rounded-lg text-sm font-medium btn-primary"
              >
                Explore {country.name?.common}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
