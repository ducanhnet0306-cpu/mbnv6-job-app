import { Constant } from '@/resources';
import PageWrapper from '../components/layout/wrapper';
import {
  classifiedServices,
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  seoServices
} from '@/services';
import { redirect } from 'next/navigation';
import {
  convertFilterValues,
  convertObjectToObjectByID,
  convertObjectToParam,
  getSeoParamForCandidate
} from '@/utils/common';
import ListingBase from '@/components/listing/listing-base';

const config = {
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

async function getPageData(cat, searchParams) {
  try {
    const commonConfig = await getCommonConfig();
    const menuConfig = commonConfig.config;

    let filterValues = {};
    const { page, job_sort, ...queryParams } = searchParams;
    const path = `/${cat}`;

    const getFilterValuesResp = await filterServices.getFilterValues({
      path,
      ...queryParams
    });

    if (getFilterValuesResp.success) {
      filterValues = getFilterValuesResp.data || {};
    }

    if (!filterValues.filters) {
      return { menuConfig, footer: commonConfig.footer, notfound: true };
    }

    // Check redirect.
    if (filterValues.redirect > 0 && filterValues.url) {
      if (path !== filterValues.url) {
        redirect(filterValues.url);
      }
    }

    let listingConfig = {};
    if (filterValues.filters && 'category_id' in filterValues.filters) {
      const filters = filterValues.filters;
      const objFilter = convertObjectToObjectByID(filters);
      const specialFilter = convertFilterValues(filters);

      const quicklinkTask = getApiResp(classifiedServices.getQuickLinks, {
        ...objFilter
      });

      const pageNo = Math.max(1, parseInt(searchParams.page || 1));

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

      // if (res) {
      //   res?.setHeader(
      //     'Cache-Control',
      //     process.env.NEXT_PUBLIC_CACHE_LISTING || 'public, max-age=30'
      //   );
      // }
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

export default async function Page({ params, searchParams }) {
  const { cat } = await params;
  console.log('cat >>>', cat);

  const query = await searchParams;

  const pageData = await getPageData(cat, query || {});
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
