import CountryDetailPageClient from './CountryDetailClient';

export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateMetadata({ params }) {
  return {
    title: `Country Details | World Explorer`,
    description: `Explore country details and information.`,
  };
}

export default async function CountryDetailPage({ params }) {
  const { cca2 } = await params;
  return <CountryDetailPageClient cca2={cca2} />;
}
