import CandidatesListing from '@/components/candidates-listing';
import { defaultValueCandidate } from '@/components/candidates-listing/data';
import { FILTER_DATA } from '@/components/dashboard/candidate-listing/data';
import { SEODATA } from '@/components/dashboard/candidate-listing/seo-data';
import { Constant } from '@/resources';
import {
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  jobseekerServices,
  seoServices
} from '@/services';
import { objectToParams } from '@/utils/common';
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
  const { page, ...queryParams } = query;
  let filterValues = {};

  let params = { ...defaultValueCandidate, ...query };
  const path = `/`;

  const getFilterValuesResp = await filterServices.getFilterValuesCandidates({
    path,
    ...queryParams
  });

  if (getFilterValuesResp.success) {
    console.log('getFilterValuesResp >>>', getFilterValuesResp);
    filterValues = getFilterValuesResp.data || {};
  }

  if (Object.keys(filterValues).length > 0) {
    const filters = filterValues.filters;

    params = {
      ...params,
      ...filters
    };
  }

  const pageNo = Math.max(1, parseInt(query.page || 1));
  const offset = Constant.pagination.limit * (pageNo - 1);

  const objFilter = objectToParams({ ...params });
  console.log('objFilter >>>', objFilter);

  const jobSeekersTask = getApiResp(jobseekerServices.getJobSeekers, {
    ...objFilter,
    offset
  });

  const seoTask = getApiResp(seoServices.getSeo, filterValues);

  const [
    jobFilterConfig,
    commonConfig,
    filterConfig,
    jobConfig,
    seo,
    jobSeekerList
  ] = await Promise.all([
    jobFilterConfigTask,
    commonConfigTask,
    filterConfigTask,
    jobConfigTask,
    seoTask,
    jobSeekersTask
  ]);

  return {
    menuConfig: commonConfig.config,
    jobFilterConfig: jobFilterConfig || {},
    filterConfig: filterConfig,
    jobConfig: jobConfig,
    footer: commonConfig.footer,
    seo: SEODATA,
    filterValues: FILTER_DATA,
    citiesConfig: commonConfig.cities,
    jobSeekerList
  };
};

export default PageListing;
