import { Metadata } from 'next';
import { redirect, notFound } from 'next/navigation';
import {
  classifiedServices,
  commonServices,
  getCommonConfig
} from '@/services';
import { getClassifiedProperties } from '@/utils/common';
import { Constant, Resources } from '@/resources';
import DetailClient from './detail-client';
import { getMetadataSeo } from '@/app/components/seo/meta-data';

// ============= Type Definitions =============

interface HeaderConfig {
  main: boolean;
  mobile: boolean;
  showSearch: boolean;
  showBack?: boolean;
  showLogo?: boolean;
  showHamburgerMenu?: boolean;
}

interface DeviceConfig {
  header: HeaderConfig;
  footer: boolean;
  onTop: boolean;
}

interface LayoutConfig {
  auth: boolean;
  layout: string;
  footer: boolean;
  desktop: DeviceConfig;
  mobile: DeviceConfig;
  isBgr: boolean;
}

interface ClassifiedDetail {
  id: number;
  title: string;
  summary?: string;
  url: string;
  [key: string]: any;
}

interface SimilarItem {
  id: number;
  [key: string]: any;
}

interface SimilarData {
  items: SimilarItem[];
  [key: string]: any;
}

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    url?: string;
    message?: string;
  };
}

interface PageParams {
  cat: string;
  id: string;
}

interface PageProps {
  params: Promise<PageParams>;
}

// ============= Helper Functions =============

const getClassifiedId = (id: string): number => {
  const m = id.match(/\d+$/);
  return m ? Number(m[0]) : 0;
};

// ============= Page Component =============

export default async function Page({ params }: PageProps) {
  const { cat, id } = await params;
  const classifiedId = getClassifiedId(id);
  const listingPage = `${Resources.pages.listing}`;
  // Fetch detail
  const resp: ApiResponse<ClassifiedDetail> =
    await classifiedServices.getDetail({
      id: classifiedId
    });

  if (!resp.success) {
    if (resp?.error?.url) {
      redirect(resp.error.url);
    } else {
      redirect(listingPage);
    }
  }
  const detail = resp.data || { url: '' };
  // Nếu url từ browser khác detail.url -> redirect đến detail.url.
  const currentUrl = `/${cat}/${id}`;
  if (currentUrl !== detail?.url) {
    redirect(detail.url);
  }

  const [commonConfig, similarResp, jobConfigResp] = await Promise.all([
    getCommonConfig(),
    classifiedServices.getSimilars(getClassifiedProperties(detail, [])),
    commonServices.getJobConfig()
  ]);

  let similar: SimilarData = similarResp?.success
    ? (similarResp.data as SimilarData)
    : { items: [] };

  similar.items = similar.items
    .filter((i: SimilarItem) => i.id !== classifiedId)
    .slice(0, 9);

  return (
    <DetailClient
      detail={detail}
      similar={similar}
      menuConfig={commonConfig.config}
      footer={commonConfig.footer}
      categoryConfig={commonConfig.categories}
      citiesConfig={commonConfig.cities}
      jobConfig={jobConfigResp?.data || {}}
    />
  );
}

// ============= Metadata Generation =============

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const classifiedId = getClassifiedId(id);

  try {
    if (!classifiedId) notFound();

    // Fetch detail
    const resp: ApiResponse<ClassifiedDetail> =
      await classifiedServices.getDetail({
        id: classifiedId
      });

    const detail = resp.data || ({} as ClassifiedDetail);

    const canonical = detail.url ? Resources.url.rootUrl + detail.url : '';

    const dataSeo = {
      title: detail?.title || 'Chi tiết việc làm',
      description: detail?.title || '',
      canonical: canonical
    };

    return getMetadataSeo(dataSeo);
  } catch (error) {
    console.error('Error generating metadata:', error);
    return getMetadataSeo({
      title: 'Chi tiết việc làm',
      description: 'Chi tiết việc làm'
    });
  }
}
