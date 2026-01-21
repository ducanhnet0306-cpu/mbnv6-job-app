import { Metadata } from 'next';
import { redirect, notFound } from 'next/navigation';
import {
  classifiedServices,
  commonServices,
  getCommonConfig
} from '@/services';
import DetailClient from './detail-client';
import { getClassifiedProperties } from '@/utils/common';
import PageWrapper from '@/app/components/layout/wrapper';
import { Constant, Resources } from '@/resources';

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

// ============= Configuration =============

const config: LayoutConfig = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showBack: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

// ============= Helper Functions =============

const getClassifiedId = (id: string): number => {
  const m = id.match(/\d+$/);
  return m ? Number(m[0]) : 0;
};

// ============= Page Configuration =============

export const dynamic = 'force-dynamic';

// ============= Page Component =============

export default async function Page({ params }: PageProps) {
  const { cat, id } = await params;
  const classifiedId = getClassifiedId(id);

  if (!classifiedId) notFound();

  // Fetch detail
  const resp: ApiResponse<ClassifiedDetail> = await classifiedServices.getDetail({ 
    id: classifiedId 
  });

  if (!resp.success) {
    if (resp?.error?.url) redirect(resp.error.url);
    notFound();
  }

  const detail = resp.data;

  if (!detail) notFound();

  const currentUrl = `/${cat}/${id}`;
  if (currentUrl !== detail.url) {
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
    
  const menuConfig = commonConfig.config;

  return (
    <PageWrapper
      layoutConfig={{
        config,
        menuConfig,
        footer: commonConfig.footer,
        categoryConfig: commonConfig.categories,
        citiesConfig: commonConfig.cities
      }}
    >
      <DetailClient
        detail={detail}
        similar={similar}
        menuConfig={commonConfig.config}
        footer={commonConfig.footer}
        categoryConfig={commonConfig.categories}
        citiesConfig={commonConfig.cities}
        jobConfig={jobConfigResp?.data || {}}
      />
    </PageWrapper>
  );
}

// ============= Metadata Generation =============

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const classifiedId = getClassifiedId(id);

  try {
    if (!classifiedId) notFound();

    // Fetch detail
    const resp: ApiResponse<ClassifiedDetail> = await classifiedServices.getDetail({ 
      id: classifiedId 
    });
    
    const detail = resp.data || {} as ClassifiedDetail;

    const canonical = detail.url 
      ? Resources.url.rootUrl + detail.url 
      : '';

    return {
      title: detail?.title || 'Chi tiết việc làm',
      description: detail?.summary || '',
      keywords: '',
      openGraph: {
        title: detail?.title || 'Chi tiết việc làm',
        description: detail?.summary || '',
        images: [],
        url: canonical || ''
      },
      alternates: {
        canonical: canonical || ''
      },
      robots: {
        index: true,
        follow: true
      }
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Chi tiết việc làm',
      description: 'Chi tiết việc làm'
    };
  }
}