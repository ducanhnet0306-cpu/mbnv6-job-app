import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ListingBase from '@/components/listing/listing-base';
import { Constant } from '@/resources';
import {
  classifiedServices,
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  seoServices
} from '@/services';
import {
  convertObjectToObjectByID,
  convertFilterValues,
  convertObjectToParam,
  getSeoParamForCandidate
} from '@/utils/common';
import PageWrapper from '@/app/components/layout/wrapper';

// ============= Type Definitions =============

interface HeaderConfig {
  main: boolean;
  mobile: boolean;
  showSearch: boolean;
  showLogo?: boolean;
  showBack?: boolean;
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

interface Filters {
  category_id?: number;
  [key: string]: any;
}

interface FilterValues {
  filters?: Filters;
  redirect?: number;
  url?: string;
  key_query?: string;
  [key: string]: any;
}

interface Classified {
  // Define classified structure based on your API response
  data?: any[];
  total?: number;
  [key: string]: any;
}

interface Quicklink {
  // Define quicklink structure
  [key: string]: any;
}

interface Specials {
  // Define specials structure
  data?: any[];
  [key: string]: any;
}

interface SEO {
  title?: string;
  description?: string;
  keyword?: string;
  canonical?: string;
  [key: string]: any;
}

interface FilterConfig {
  [key: string]: any;
}

interface JobConfig {
  [key: string]: any;
}

interface MenuConfig {
  [key: string]: any;
}

interface Footer {
  [key: string]: any;
}

interface CategoryConfig {
  [key: string]: any;
}

interface CitiesConfig {
  [key: string]: any;
}

interface CommonConfig {
  config: MenuConfig;
  footer: Footer;
  categories: CategoryConfig;
  cities: CitiesConfig;
}

interface ListingConfig {
  id?: string;
  classified?: Classified;
  quicklink?: Quicklink;
  specials?: Specials;
  seo?: SEO;
  filterValues?: FilterValues;
  filterConfig?: FilterConfig;
  jobConfig?: JobConfig;
}

interface PageData extends ListingConfig {
  menuConfig?: MenuConfig;
  footer?: Footer;
  categoryConfig?: CategoryConfig;
  citiesConfig?: CitiesConfig;
  notfound?: boolean;
}

interface SearchParams {
  page?: string;
  job_sort?: string;
  [key: string]: string | string[] | undefined;
}

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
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
      showSearch: true,
      showLogo: false,
      showBack: true,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

// ============= Helper Functions =============

async function getPageData(
  slug: string,
  searchParams: SearchParams
): Promise<PageData> {
  try {
    const commonConfig: CommonConfig = await getCommonConfig();
    const menuConfig = commonConfig.config;

    let filterValues: FilterValues = {};
    const { page, job_sort, ...queryParams } = searchParams;
    const path = `/tag/${slug}`;

    const getFilterValuesResp = await filterServices.getFilterValues({
      path,
      ...queryParams
    });

    if (getFilterValuesResp.success) {
      filterValues = getFilterValuesResp.data || {};
    }

    if (!filterValues.filters) {
      return {
        menuConfig,
        footer: commonConfig.footer,
        notfound: true
      };
    }

    // Check redirect
    if (
      filterValues.redirect &&
      filterValues.redirect > 0 &&
      filterValues.url
    ) {
      if (path !== filterValues.url) {
        redirect(filterValues.url);
      }
    }

    let listingConfig: ListingConfig = {};

    if (filterValues.filters && 'category_id' in filterValues.filters) {
      const filters = filterValues.filters;
      const objFilter = convertObjectToObjectByID(filters);
      const specialFilter = convertFilterValues(filters);

      const quicklinkTask = getApiResp(classifiedServices.getQuickLinks, {
        ...objFilter
      });

      const pageNo = Math.max(1, parseInt(searchParams.page || '1'));
      const offset = Constant.pagination.limit * (pageNo - 1);

      const classifiedTask = getApiResp(classifiedServices.getClassifieds, {
        ...convertObjectToParam(objFilter),
        offset,
        sort: 0,
        job_sort: job_sort || Constant.sort_type_latest,
        limit: Constant.pagination.limit
      });

      const specialTask = getApiResp(classifiedServices.getSpecials, {
        ...specialFilter,
        offset: 0,
        limit: 3,
        job_sort: job_sort || Constant.sort_type_latest
      });

      const seoTask = getApiResp(
        seoServices.getSeo,
        getSeoParamForCandidate(objFilter)
      );

      const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
      const jobConfigTask = getApiResp(commonServices.getJobConfig, null);

      const [classified, quicklink, specials, seo, filterConfig, jobConfig] =
        await Promise.all([
          classifiedTask,
          quicklinkTask,
          specialTask,
          seoTask,
          filterConfigTask,
          jobConfigTask
        ]);

      const id = filterValues.key_query;

      listingConfig = {
        id,
        classified,
        quicklink,
        specials,
        seo,
        filterValues,
        filterConfig,
        jobConfig
      };
    }

    return {
      menuConfig,
      footer: commonConfig.footer,
      categoryConfig: commonConfig.categories,
      citiesConfig: commonConfig.cities,
      ...listingConfig
    };
  } catch (err) {
    console.error(err);
    return { notfound: true };
  }
}

// ============= Page Component =============

export default async function Page({ params, searchParams }: PageProps) {
  const query = await searchParams;
  const { slug } = await params;

  const pageData = await getPageData(slug, query || {});
  const layoutConfig = {
    config,
    ...pageData
  };

  return (
    <PageWrapper layoutConfig={layoutConfig}>
      <ListingBase {...pageData} />
    </PageWrapper>
  );
}

// ============= Metadata Generation =============

export async function generateMetadata({
  params,
  searchParams
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const query = await searchParams;

  const path = `/tag/${slug}`;

  try {
    // Get filter values for SEO
    const getFilterValuesResp = await filterServices.getFilterValues({
      path,
      ...query
    });

    if (!getFilterValuesResp.success || !getFilterValuesResp.data?.filters) {
      return {
        title: 'Tìm việc làm',
        description: 'Tìm việc làm nhanh'
      };
    }

    const filterValues: FilterValues = getFilterValuesResp.data;
    const filters = filterValues.filters;

    if (!filters) {
      return {
        title: 'Tìm việc làm',
        description: 'Tìm việc làm nhanh'
      };
    }

    const objFilter = convertObjectToObjectByID(filters);

    // Get SEO data
    const seo: SEO = await getApiResp(
      seoServices.getSeo,
      getSeoParamForCandidate(objFilter)
    );

    return {
      title: seo?.title || 'Tìm việc làm',
      description: seo?.description || '',
      keywords: seo?.keyword || '',
      openGraph: {
        title: seo?.title || 'Tìm việc làm',
        description: seo?.description || '',
        images: [],
        url: seo?.canonical || ''
      },
      alternates: {
        canonical: seo?.canonical || ''
      },
      robots: {
        index: true,
        follow: true
      }
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Tìm việc làm',
      description: 'Tìm việc làm nhanh'
    };
  }
}
