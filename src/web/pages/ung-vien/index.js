import CandidatesListing from '@/components/candidates-listing';
import { defaultValueCandidate } from '@/components/candidates-listing/data';
import { Constant, Resources } from '@/resources';
import {
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices,
  seoServices
} from '@/services';
import { newObjectsFormQueryToParams } from '@/utils/candidate';
import { getSeoParamForCandidate } from '@/utils/common';

const PageListing = props => {
  return <CandidatesListing {...props} setCache={PageListing.setCache} />;
};

PageListing.config = {
  auth: false,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true
    },
    sidebar: true,
    footer: true,
    onTop: true,
    isListing: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

// cache router
PageListing.caches = {};
PageListing.setCache = (key, values) => {
  PageListing.caches[key] = values;
};
PageListing.getCache = key => {
  return PageListing.caches[key] || null;
};

PageListing.getInitialProps = async ({ res, query, asPath }) => {
  const { page, sort_types, ...queryParams } = query;

  const queryParamsRenew = queryParams
    ? newObjectsFormQueryToParams(queryParams)
    : '';

  const path = Resources.pages.candidates;

  let commonData = {};
  let filterValues = {};
  let isServer = !!res;

  if (!res) {
    if (Object.prototype.hasOwnProperty.call(PageListing.caches, asPath)) {
      const cache = PageListing.getCache(asPath);
      return { ...cache, isServer };
    }
  }

  // call api
  // server first load
  if (!!res || Object.keys(commonData).length === 0) {
    const commonConfigTask = getCommonConfig();
    const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
    const jobConfigTask = getApiResp(commonServices.getJobConfig, {});

    const [filterConfig, jobConfig, commonConfig] = await Promise.all([
      filterConfigTask,
      jobConfigTask,
      commonConfigTask
    ]);

    commonData = {
      menuConfig: commonConfig.config,
      filterConfig: filterConfig,
      jobConfig: jobConfig || {},
      footer: commonConfig.footer,
      citiesConfig: commonConfig.cities
    };

    const getFilterValuesResp = await filterServices.getFilterCandidatesValues({
      path,
      ...queryParamsRenew
    });

    // seo listing
    if (getFilterValuesResp.success) {
      filterValues = getFilterValuesResp.data || {};
    }
  }

  if (!filterValues.candidate_filters) {
    return { ...commonData, notfound: true };
  }

  let listingConfig = {};

  if (Object.keys(filterValues).length > 0) {
    const id = filterValues.key_query;
    const params = filterValues.candidate_filters;

    const pageNo = Math.max(1, parseInt(query.page || 1));
    const offset = Constant.pagination.limit * (pageNo - 1);

    const jobSeekersTask = getApiResp(jobseekerServices.getJobSeekers, {
      ...params,
      offset,
      limit: Constant.pagination.limit,
      sort_types: sort_types || defaultValueCandidate.sort_types
    });

    const seoTask = getApiResp(
      seoServices.getSeoCandidate,
      getSeoParamForCandidate(params)
    );

    const [seo, jobSeekerList] = await Promise.all([seoTask, jobSeekersTask]);

    listingConfig = {
      seo,
      filterValues,
      jobSeekerList,
      id
    };
  }

  return {
    ...commonData,
    ...listingConfig,
    isServer
  };
};

export default PageListing;
