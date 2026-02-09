import BuyServiceClient from '@/components/client/buy-service/client';
import { Suspense } from 'react';

export default async function BuyServicePage() {
  return (
    <Suspense fallback={null}>
      <BuyServiceClient />
    </Suspense>
  );
}

// ============= Metadata Generation =============

export async function generateMetadata() {
  return {
    title: 'Mua dịch vụ',
    description: 'Mua dịch vụ để đăng tin hiệu quả hơn'
  };
}
