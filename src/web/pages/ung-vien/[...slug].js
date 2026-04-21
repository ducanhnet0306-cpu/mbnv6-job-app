import CandidatesListing from '@/components/candidates-listing';
import { Constant, Resources } from '@/resources';
import {
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices,
  seoServices
} from '@/services';
import {
  getSortValues,
  modifySeoCandidateListing,
  newObjectsFormQueryToParams
} from '@/utils/candidate';
import { getSeoParamForCandidate } from '@/utils/common';

const CandidateSlugPage = props => {
  return (
    <CandidatesListing
      {...props}
      setCache={CandidateSlugPage.setCache}
      onFilterChanged={CandidateSlugPage.onFilterChanged}
    />
  );
};

CandidateSlugPage.config = {
  auth: false,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showTool: true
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
CandidateSlugPage.caches = {};
CandidateSlugPage.setCache = (key, values) => {
  CandidateSlugPage.caches[key] = values;
};
CandidateSlugPage.getCache = key => {
  return CandidateSlugPage.caches[key] || null;
};

// save filter
CandidateSlugPage.record = {};
CandidateSlugPage.onFilterChanged = async (props, filterResult) => {
  CandidateSlugPage.record = { props, filterResult };
};

CandidateSlugPage.getInitialProps = async ({ res, query, asPath }) => {
  const { slug, page, sort, ...queryParams } = query;

  const queryParamsRenew = queryParams
    ? newObjectsFormQueryToParams(queryParams)
    : '';

  const pathCurrent = slug.join('/');
  const path = `${Resources.pages.candidates}/${pathCurrent}`;

  let commonData = {};
  let filterValues = {};
  const isServer = !!res;

  if (!isServer) {
    if (
      Object.prototype.hasOwnProperty.call(CandidateSlugPage.caches, asPath)
    ) {
      const cache = CandidateSlugPage.getCache(asPath);

      CandidateSlugPage.caches[asPath] = null;
      return { ...cache, isServer };
    } else {
      if (
        Object.prototype.hasOwnProperty.call(
          CandidateSlugPage.record,
          'filterResult'
        )
      ) {
        const { props, filterResult } = CandidateSlugPage.record;

        if (filterResult?.url == path) {
          CandidateSlugPage.record = {};
          filterValues = filterResult;
          commonData = {
            menuConfig: props.menuConfig,
            filterConfig: props.filterConfig,
            jobConfig: props.jobConfig,
            footer: props.footer,
            citiesConfig: props.citiesConfig
          };
        }
      }
    }
  }

  if (isServer || Object.keys(commonData).length === 0) {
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

  let listingConfig = {};

  if (!filterValues?.candidate_filters) {
    return { ...commonData, notfound: true };
  }

  if (Object.keys(filterValues).length > 0) {
    const params = filterValues.candidate_filters;
    const id = filterValues.key_query;
    const pageNo = Math.max(1, parseInt(query.page || 1));
    const offset = Constant.pagination.limit * (pageNo - 1);

    const jobSeekersTask = getApiResp(jobseekerServices.getJobSeekers, {
      ...params,
      offset,
      limit: Constant.pagination.limit,
      sort_types: getSortValues(sort)
    });

    const seoTask = getApiResp(
      seoServices.getSeoCandidate,
      getSeoParamForCandidate(params)
    );

    const [seo, jobSeekerList] = await Promise.all([seoTask, jobSeekersTask]);

    const seoCustom = modifySeoCandidateListing(
      seo,
      commonData?.jobConfig?.job_types,
      commonData?.citiesConfig,
      params
    );

    listingConfig = {
      seo: seoCustom,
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

export default CandidateSlugPage;
