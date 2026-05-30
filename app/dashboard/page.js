import { getAllCountries } from '@/lib/api';
import DashboardClient from './DashboardClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Dashboard | World Explorer',
  description: 'World statistics dashboard showing total countries, largest country, most populated country, and region distribution.',
};

export default async function DashboardPage() {
  let countries = [];
  try {
    countries = await getAllCountries();
  } catch (err) {
    console.error('Failed to load countries (dashboard):', err);
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Unable to load dashboard</h1>
          <p className="text-[var(--muted-text)]">Please try again later.</p>
        </div>
      </div>
    );
  }

  const totalCountries = countries.length;
  const largest = [...countries].sort((a, b) => (b.area || 0) - (a.area || 0))[0];
  const smallest = [...countries].filter((c) => c.area > 0).sort((a, b) => (a.area || 0) - (b.area || 0))[0];
  const mostPopulated = [...countries].sort((a, b) => (b.population || 0) - (a.population || 0))[0];

  const regionCounts = {};
  countries.forEach((c) => {
    regionCounts[c.region] = (regionCounts[c.region] || 0) + 1;
  });

  const stats = { totalCountries, largest, smallest, mostPopulated, regionCounts };

  return <DashboardClient stats={stats} />;
}
