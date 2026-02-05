import SuitableJobClient from '@/components/client/viec-lam-phu-hop/client';
import { SearchParams } from '@/types/listing.types';
import { Metadata } from 'next';

interface PageProps {
  searchParams: Promise<SearchParams>;
}

async function getPageData(searchParams: SearchParams) {
  return {};
}

export default async function Page({ searchParams }: PageProps) {
  const query = await searchParams;

  const pageData = await getPageData(query || {});
  return <SuitableJobClient {...pageData} />;
}

// ============= Metadata Generation =============

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Việc làm phù hợp',
    description: 'Tìm việc làm phù hợp'
  };
}
