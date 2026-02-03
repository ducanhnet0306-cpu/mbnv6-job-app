import BuyService from '@/components/buy-service';

export default async function BuyServicePage() {
  return <BuyService />;
}

// ============= Metadata Generation =============

export async function generateMetadata() {
  return {
    title: 'Mua dịch vụ',
    description: 'Mua dịch vụ để đăng tin hiệu quả hơn'
  };
}
