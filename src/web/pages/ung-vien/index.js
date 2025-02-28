import CandidatesListing from '@/components/candidates-listing';
import { defaultValueCandidate } from '@/components/candidates-listing/data';
import { Constant } from '@/resources';
import {
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices,
  seoServices
} from '@/services';
import {
  convertObjectToObjectByID,
  getSeoParamForCandidate
} from '@/utils/common';
import React from 'react';

const PageListing = props => {
  return <CandidatesListing {...props} />;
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

PageListing.getInitialProps = async ({ res, query }) => {
  const commonConfigTask = getCommonConfig();
  const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const jobFilterConfigTask = getApiResp(
    commonServices.getCandidateFilter,
    null
  );
  const { page, sort_types, ...queryParams } = query;

  let path = '/ung-vien';

  const [jobFilterConfig, filterConfig, jobConfig, commonConfig] =
    await Promise.all([
      jobFilterConfigTask,
      filterConfigTask,
      jobConfigTask,
      commonConfigTask
    ]);

  const commonData = {
    menuConfig: commonConfig.config,
    jobFilterConfig: jobFilterConfig || {},
    filterConfig: filterConfig,
    jobConfig: jobConfig,
    footer: commonConfig.footer,
    citiesConfig: commonConfig.cities
  };

  const getFilterValuesResp = await filterServices.getFilterCandidatesValues({
    path,
    ...queryParams
  });

  let filterValues = {};

  // seo listing
  if (getFilterValuesResp.success) {
    filterValues = getFilterValuesResp.data || {};
  }

  if (!filterValues.filters) {
    return { ...commonData, notfound: true };
  }

  let listingConfig = {};

  if (Object.keys(filterValues).length > 0) {
    let filters = filterValues.filters;

    if (filters.job_type) {
      filters = {
        ...filters,
        job_types: { ...filters.job_type }
      };
    }

    const objFilter = convertObjectToObjectByID(filters);

    const pageNo = Math.max(1, parseInt(query.page || 1));
    const offset = Constant.pagination.limit * (pageNo - 1);

    const jobSeekersTask = getApiResp(jobseekerServices.getJobSeekers, {
      ...defaultValueCandidate,
      ...objFilter,
      offset,
      limit: Constant.pagination.limit,
      sort_types: sort_types || defaultValueCandidate.sort_types
    });

    const seoTask = getApiResp(
      seoServices.getSeoCandidate,
      getSeoParamForCandidate(objFilter)
    );

    const [seo, jobSeekerList] = await Promise.all([seoTask, jobSeekersTask]);

    listingConfig = {
      seo,
      filterValues,
      jobSeekerList
    };
  }

  return {
    ...commonData,
    ...listingConfig
  };
};

export default PageListing;
