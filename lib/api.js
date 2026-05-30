const BASE_URL = 'https://restcountries.com/v3.1';
const LIST_FIELDS = 'name,capital,region,population,flags,cca2,subregion,languages';

export async function getAllCountries() {
  const res = await fetch(`${BASE_URL}/all?fields=${LIST_FIELDS}`);
  if (!res.ok) throw new Error('Failed to fetch countries');
  return res.json();
}

export async function getCountryByCode(code) {
  const res = await fetch(`${BASE_URL}/alpha/${code}`);
  if (!res.ok) throw new Error('Country not found');
  const data = await res.json();
  return data[0];
}

export async function getCountryByName(name) {
  const res = await fetch(`${BASE_URL}/name/${encodeURIComponent(name)}?fullText=true`);
  if (!res.ok) throw new Error('Country not found');
  const data = await res.json();
  return data[0];
}

export async function getCountriesByRegion(region) {
  const res = await fetch(`${BASE_URL}/region/${region}?fields=${LIST_FIELDS}`);
  if (!res.ok) throw new Error('Region not found');
  return res.json();
}
