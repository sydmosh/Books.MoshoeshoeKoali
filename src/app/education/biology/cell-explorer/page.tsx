import { Metadata } from 'next';
import CellExplorer from '@/components/biology/CellExplorer';

export const metadata: Metadata = {
  title: 'Cell Explorer | Mosh Books Biology Lab',
  description: 'Interactive cell organelle explorer - visualise plant and animal cell structures with detailed function descriptions.',
};

export default function CellExplorerPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <CellExplorer />
    </div>
  );
}