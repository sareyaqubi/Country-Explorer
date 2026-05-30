'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllCountries } from '@/lib/api';

export default function ComparePage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [country1, setCountry1] = useState('');
  const [country2, setCountry2] = useState('');
  const [data1, setData1] = useState(null);
  const [data2, setData2] = useState(null);

  useEffect(() => {
    getAllCountries()
      .then((data) => {
        setCountries(data.sort((a, b) => a.name?.common?.localeCompare(b.name?.common)));
      })
      .catch((err) => {
        console.error('Failed to load countries (compare):', err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleCompare = () => {
    const c1 = countries.find((c) => c.name?.common === country1);
    const c2 = countries.find((c) => c.name?.common === country2);
    setData1(c1);
    setData2(c2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-[var(--text)] mb-4">Compare Countries</h1>
          <p className="text-lg text-[var(--muted-text)]">
            Select two countries to compare their statistics side by side
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-end justify-center mb-12">
          <div className="flex-1 max-w-xs">
            <label className="block text-sm font-medium text-[var(--muted-text)] mb-2">Country 1</label>
            <select
              value={country1}
              onChange={(e) => { setCountry1(e.target.value); setData1(null); }}
              className="w-full px-4 py-3 rounded-xl bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] focus:outline-none focus:border-[var(--primary-accent)]"
              aria-label="Select first country"
            >
              <option value="">Select a country</option>
              {countries.map((c) => (
                <option key={c.cca2} value={c.name?.common}>{c.name?.common}</option>
              ))}
            </select>
          </div>
          <div className="text-[var(--muted-text)] text-2xl font-bold pb-2">VS</div>
          <div className="flex-1 max-w-xs">
            <label className="block text-sm font-medium text-[var(--muted-text)] mb-2">Country 2</label>
            <select
              value={country2}
              onChange={(e) => { setCountry2(e.target.value); setData2(null); }}
              className="w-full px-4 py-3 rounded-xl bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text)] focus:outline-none focus:border-[var(--primary-accent)]"
              aria-label="Select second country"
            >
              <option value="">Select a country</option>
              {countries.map((c) => (
                <option key={c.cca2} value={c.name?.common}>{c.name?.common}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleCompare}
            disabled={!country1 || !country2}
            className="px-6 py-3 rounded-xl text-sm font-semibold btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Compare
          </button>
        </div>

        {data1 && data2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-glow rounded-2xl overflow-hidden bg-[var(--card-bg)] border border-[var(--border)]"
          >
            <div className="grid md:grid-cols-3">
              <CompareColumn country={data1} highlight={true} />
              <div className="p-6 md:p-8 flex flex-col justify-center bg-[var(--secondary-bg)] text-center">
                <span className="text-lg font-bold text-[var(--primary-accent)]">Comparison</span>
              </div>
              <CompareColumn country={data2} highlight={true} />
            </div>
            <div className="p-8">
              <table className="w-full">
                <tbody>
                  <CompareRow label="Population" v1={data1.population} v2={data2.population} format={true} />
                  <CompareRow label="Area (km²)" v1={data1.area} v2={data2.area} format={true} />
                  <CompareRow label="Region" v1={data1.region} v2={data2.region} />
                  <CompareRow label="Subregion" v1={data1.subregion || 'N/A'} v2={data2.subregion || 'N/A'} />
                  <CompareRow label="Capital" v1={data1.capital?.[0] || 'N/A'} v2={data2.capital?.[0] || 'N/A'} />
                  <CompareRow label="Languages" v1={data1.languages ? Object.values(data1.languages).join(', ') : 'N/A'} v2={data2.languages ? Object.values(data2.languages).join(', ') : 'N/A'} />
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {!data1 && !data2 && (
          <div className="text-center py-16">
            <svg className="w-20 h-20 mx-auto text-[var(--muted-text)] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-lg text-[var(--muted-text)]">Select two countries to start comparing</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function CompareColumn({ country, highlight }) {
  return (
    <div className={`p-6 md:p-8 text-center ${highlight ? 'bg-[var(--card-bg)]' : ''}`}>
      <div className="h-32 mb-4 bg-[var(--secondary-bg)] rounded-xl overflow-hidden">
        <img src={country.flags?.svg || country.flags?.png} alt={country.name?.common} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-xl font-bold text-[var(--text)]">{country.name?.common}</h3>
      <p className="text-sm text-[var(--muted-text)]">{country.name?.official}</p>
    </div>
  );
}

function CompareRow({ label, v1, v2, format }) {
  const val1 = format ? v1?.toLocaleString() : v1;
  const val2 = format ? v2?.toLocaleString() : v2;

  return (
    <tr className="border-b border-[var(--border)]">
      <td className="py-4 px-2 text-sm font-medium text-[var(--muted-text)] w-1/4">{label}</td>
      <td className="py-4 px-2 text-sm text-[var(--text)] text-center w-1/4">{val1 || 'N/A'}</td>
      <td className="py-4 px-2 text-sm text-[var(--text)] text-center w-1/4">{val2 || 'N/A'}</td>
    </tr>
  );
}
