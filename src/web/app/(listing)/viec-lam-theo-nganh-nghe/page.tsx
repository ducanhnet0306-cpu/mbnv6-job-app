import JobTypeSitemapClient from '@/components/client/viec-lam-theo-nganh-nghe/job-type-sitemap-client';
import { getMetadataSeo } from '@/components/common/seo/meta-data';
import { commonServices, getApiResp } from '@/services';
import { Metadata } from 'next';

export default async function JobTypeSitemapPage() {
  const [sitemapTask] = await Promise.all([
    getApiResp(commonServices.getSitemap, { type: 'jobtype' })
  ]);
  const baseSitemapData = sitemapTask[0].datas ?? [];

  return <JobTypeSitemapClient data={baseSitemapData} />;
}

export async function generateMetadata(): Promise<Metadata> {
  const currentMonth = new Date().getMonth() + 1;
  const respSeo = {
    onlyTitle: true,
    title: `Tra cứu tìm việc làm theo ngành nghề cập nhật T${currentMonth}`,
    description:
      'Tuyển dụng, tìm việc làm theo từng ngành nghề lương cao, phù hợp các đối tượng tìm việc làm. Tra cứu việc làm theo ngành nghề tại đây!'
  };
  const seo = getMetadataSeo(respSeo);
  return seo;
}

export const revalidate = 3600;
