'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardClient({ stats }) {
  const { totalCountries, largest, smallest, mostPopulated, regionCounts } = stats;

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[var(--text)] mb-4">Statistics Dashboard</h1>
          <p className="text-lg text-[var(--muted-text)]">
            Global country statistics at a glance
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <StatCard
            title="Total Countries"
            value={totalCountries}
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatCard
            title="Largest Country"
            value={largest?.name?.common || 'N/A'}
            subtitle={`${largest?.area?.toLocaleString() || 'N/A'} km²`}
            link={`/countries/${largest?.cca2 || ''}`}
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21l6-6m0 0l3 3m-3-3l3-3m0 0l6-6m-6 6l3 3m-3-3l-6 6" />
              </svg>
            }
          />
          <StatCard
            title="Smallest Country"
            value={smallest?.name?.common || 'N/A'}
            subtitle={`${smallest?.area?.toLocaleString() || 'N/A'} km²`}
            link={`/countries/${smallest?.cca2 || ''}`}
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l6 6m0 0l-3 3m3-3l6-6M5 21l6-6m0 0l-3-3m3 3l6 6" />
              </svg>
            }
          />
          <StatCard
            title="Most Populated"
            value={mostPopulated?.name?.common || 'N/A'}
            subtitle={`${mostPopulated?.population?.toLocaleString() || 'N/A'} people`}
            link={`/countries/${mostPopulated?.cca2 || ''}`}
            icon={
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
          />
        </motion.div>

        <div className="card-glow rounded-2xl bg-[var(--card-bg)] border border-[var(--border)] p-8">
          <h2 className="text-xl font-bold text-[var(--text)] mb-6">Countries by Region</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(regionCounts).map(([region, count]) => (
              <div
                key={region}
                className="flex items-center justify-between p-4 rounded-xl bg-[var(--secondary-bg)] border border-[var(--border)]"
              >
                <span className="text-sm font-medium text-[var(--text)]">{region}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-2 rounded-full bg-[var(--border)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--primary-accent)] to-[var(--neon-glow,var(--primary-accent))]"
                      style={{ width: `${(count / totalCountries) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-[var(--primary-accent)]">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, link, icon }) {
  const content = (
    <motion.div
      variants={item}
      className="card-glow rounded-xl p-6 bg-[var(--card-bg)] border border-[var(--border)]"
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-text)]">{title}</p>
        <div className="text-[var(--primary-accent)] opacity-60">{icon}</div>
      </div>
      <p className="text-2xl font-bold text-[var(--text)] mb-1">{value}</p>
      {subtitle && <p className="text-sm text-[var(--muted-text)]">{subtitle}</p>}
    </motion.div>
  );

  if (link) {
    return <Link href={link}>{content}</Link>;
  }

  return content;
}
