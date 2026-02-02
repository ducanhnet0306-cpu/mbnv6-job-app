import { Metadata } from 'next';
import { redirect } from 'next/navigation';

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
import { getMetadataSeo } from '@/components/common/seo/meta-data';
import ListingBase from '@/components/listing/listing-base';
import {
  FilterValues,
  ListingBaseProps,
  SearchParams
} from '@/types/listing.types';
import { CommonConfigData } from '@/types/config.types';
import { SEOData } from '@/types/seo.types';

const getSeoParam = (p: Record<string, any>): string => {
  let s = '';
  const arr = ['city_id', 'district_id', 'job_type', 'tag_id'];
  arr.forEach(k => {
    if (p[k]) s += (s === '' ? '' : '&') + `${k}=${p[k]}`;
  });
  return s;
};

export const revalidate = 60;

interface PageData extends ListingBaseProps {}

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}

async function getPageData(
  slug: string,
  searchParams: SearchParams
): Promise<PageData> {
  try {
    const commonConfig: CommonConfigData = await getCommonConfig();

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
        filterValues: {},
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

    let listingConfig: ListingBaseProps = { filterValues: {} };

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
      categoryConfig: commonConfig.categories,
      citiesConfig: commonConfig.cities,
      ...listingConfig
    };
  } catch (err) {
    console.error(err);
    return { notfound: true, filterValues: {} };
  }
}

// ============= Page Component =============

export default async function Page({ params, searchParams }: PageProps) {
  const query = await searchParams;
  const { slug } = await params;

  const pageData = await getPageData(slug, query || {});

  return <ListingBase {...pageData} />;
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
    const respSeo: SEOData = await getApiResp(
      seoServices.getSeo,
      getSeoParam(objFilter)
    );

    const seo = getMetadataSeo(respSeo);

    return seo;
  } catch (error) {
    console.error('Error generating metadata:', error);
    return getMetadataSeo({ canonical: path });
  }
}
