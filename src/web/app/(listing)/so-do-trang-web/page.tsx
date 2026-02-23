import React from 'react';
import { Metadata } from 'next';
import { commonServices, getApiResp, orgServices } from '@/services';

import { getMetadataSeo } from '@/components/common/seo/meta-data';
import SitemapClient from '@/components/client/so-do-trang-web/sitemap-content';

export default async function SitemapPage() {
  const [sitemapTask, orgTask] = await Promise.all([
    getApiResp(commonServices.getSitemap),
    orgServices.getOrganizationList({
      org_sort: 3003,
      offset: 0,
      limit: 20
    })
  ]);
  const baseSitemapData = sitemapTask ?? [{}];
  const orgItems = orgTask?.data?.items || [];

  const orgSitemapGroup = {
    title: 'Doanh nghiệp nổi bật',
    datas: orgItems.map((org: any) => ({
      name: org.name.toUpperCase(),
      url: `https://vieclam.net/doanh-nghiep/id${org.id}`,
      is_action: false
    })),
    is_org_group: true
  };
  if (orgSitemapGroup.datas.length > 0) {
    orgSitemapGroup.datas.push({
      name: 'Xem tất cả doanh nghiệp',
      url: 'https://vieclam.net/doanh-nghiep',
      is_action: true,
      is_org: true
    } as any);
  }

  const combinedSitemapData = [...baseSitemapData, orgSitemapGroup];

  return <SitemapClient data={combinedSitemapData} />;
}

export async function generateMetadata(): Promise<Metadata> {
  const respSeo = {
    onlyTitle: true,
    title: 'Sơ đồ trang web tuyển dụng việc làm Vieclam.net',
    description:
      'Tìm kiếm thông tin tuyển dụng và việc làm nhanh chóng tại Website. Cập nhật tin đăng tuyển dụng việc làm mới nhất tại Vieclam.net'
  };
  const seo = getMetadataSeo(respSeo);
  return seo;
}

export const revalidate = 3600;
