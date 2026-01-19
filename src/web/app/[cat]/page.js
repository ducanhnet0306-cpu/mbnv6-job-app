import ListingBase from '@/components/listing/listing-base';
import PageWrapper from '../components/layout/wrapper';
import { Constant } from '@/resources';
import {
  classifiedServices,
  filterServices,
  getApiResp,
  seoServices
} from '@/services';
import {
  convertFilterValues,
  convertObjectToObjectByID,
  convertObjectToParam,
  getSeoParamForCandidate
} from '@/utils/common';
import { redirect } from 'next/navigation';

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
    let filterValues = {};
    const { page, job_sort, ...queryParams } = searchParams;
    const path = `/${cat}`;

    const getFilterValuesResp = await filterServices.getFilterValues({
      path,
      ...queryParams
    });
    console.log('getFilterValuesResp >>', getFilterValuesResp);

    if (getFilterValuesResp.success) {
      filterValues = getFilterValuesResp.data || {};
    }

    if (!filterValues.filters) {
      return { notfound: true };
    }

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

      const pageNo = Math.max(1, Number(searchParams.page || 1));
      const offset = Constant.pagination.limit * (pageNo - 1);

      const [classified, quicklink, specials, seo, filterConfig] =
        await Promise.all([
          getApiResp(classifiedServices.getClassifieds, {
            ...convertObjectToParam(objFilter),
            offset,
            sort: 0,
            job_sort: job_sort || Constant.sort_type_latest,
            limit: Constant.pagination.limit
          }),
          getApiResp(classifiedServices.getQuickLinks, objFilter),
          getApiResp(classifiedServices.getSpecials, {
            ...specialFilter,
            limit: 3,
            job_sort: job_sort || Constant.sort_type_latest
          }),
          getApiResp(seoServices.getSeo, getSeoParamForCandidate(objFilter)),
          getApiResp(filterServices.getFilterConfig, null)
        ]);

      listingConfig = {
        id: filterValues.key_query,
        classified,
        quicklink,
        specials,
        seo,
        filterValues,
        filterConfig
      };
    }

    return listingConfig;
  } catch (err) {
    console.error(err);
    return { notfound: true };
  }
}

export default async function HomePage({ params, searchParams }) {
  console.log('searchParams >>', searchParams);
  const query = await searchParams;
  console.log('query >>', query);

  const { cat } = await params;
  console.log('cat>>', cat);

  const pageData = await getPageData(cat, query || {});
  console.log('pageData>>', pageData);

  const layoutConfig = {
    config,
    filterValues: pageData.filterValues || {}
  };

  return (
    <PageWrapper layoutConfig={layoutConfig}>
      <ListingBase {...pageData} />
    </PageWrapper>
  );
}

export const revalidate = 30;
