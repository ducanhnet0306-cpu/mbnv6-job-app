import LocationSitemapClient from '@/components/client/viec-lam-theo-tinh-thanh/location-sitemap-client';
import { getMetadataSeo } from '@/components/common/seo/meta-data';
import { commonServices, getApiResp } from '@/services';
import { Metadata } from 'next';

export default async function LocationSitemapPage() {
  const [sitemapTask] = await Promise.all([
    getApiResp(commonServices.getSitemap, { type: 'city' })
  ]);
  const baseSitemapData = sitemapTask[0].datas ?? [];

  return <LocationSitemapClient data={baseSitemapData} />;
}

export async function generateMetadata(): Promise<Metadata> {
  const currentMonth = new Date().getMonth() + 1;
  const respSeo = {
    onlyTitle: true,
    title: `Tra cứu tìm việc làm theo tỉnh thành cập nhật T${currentMonth}`,
    description:
      'Tuyển dụng, tìm việc làm theo tỉnh thành với nhiều tin đăng đa dạng, phù hợp các đối tượng tìm việc làm. Tra cứu việc làm theo tỉnh thành tại đây!'
  };
  const seo = getMetadataSeo(respSeo);
  return seo;
}

export const revalidate = 3600;
