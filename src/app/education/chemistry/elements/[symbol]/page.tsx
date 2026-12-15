import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ElementExplorer from '@/components/chemistry/ElementExplorer';
import { getElementBySymbol, getAllElements } from '@/lib/chemistry-db';

interface PageProps {
  params: Promise<{ symbol: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { symbol } = await params;
  const element = getElementBySymbol(symbol);
  if (!element) return { title: 'Element Not Found | Mosh Books' };

  return {
    title: `${element.name} (${element.symbol}) - Element Explorer | Mosh Books Chemistry`,
    description: `Detailed chemical properties, atomic structure, electron configuration, uses and safety information for ${element.name}.`,
  };
}

export async function generateStaticParams() {
  const elements = getAllElements();
  return elements.map(e => ({ symbol: e.symbol }));
}

export default async function ElementDetailPage({ params }: PageProps) {
  const { symbol } = await params;
  const element = getElementBySymbol(symbol);

  if (!element) {
    notFound();
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <ElementExplorer element={element} />
    </div>
  );
}
