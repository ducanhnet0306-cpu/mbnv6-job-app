import BuyServiceClient from '@/components/client/buy-service/client';

export default async function BuyServicePage() {
  return <BuyServiceClient />;
}

// ============= Metadata Generation =============

export async function generateMetadata() {
  return {
    title: 'Mua dịch vụ',
    description: 'Mua dịch vụ để đăng tin hiệu quả hơn'
  };
}

export const revalidate = 3600;
