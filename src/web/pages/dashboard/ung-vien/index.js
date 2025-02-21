import CandidatesListing from '@/components/candidates-listing';
import {
  FILTER_DATA,
  MenusUtilitiesEmployer
} from '@/components/dashboard/candidate-listing/data';
import { SEODATA } from '@/components/dashboard/candidate-listing/seo-data';
import { Constant } from '@/resources';
import {
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig,
  seoServices
} from '@/services';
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
      showLogo: false,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

PageListing.getInitialProps = async ({ res, query }) => {
  const jobFilterConfigTask = getApiResp(
    commonServices.getCandidateFilter,
    null
  );

  const commonConfigTask = getCommonConfig();
  const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});

  const objFilter = {
    city_id: 0,
    district_id: 0
  };

  const seoTask = getApiResp(seoServices.getSeo, objFilter);

  const [jobFilterConfig, commonConfig, filterConfig, jobConfig] =
    await Promise.all([
      jobFilterConfigTask,
      commonConfigTask,
      filterConfigTask,
      jobConfigTask,
      seoTask
    ]);

  let menuConfig = {
    ...commonConfig.config,
    utilities_employer: MenusUtilitiesEmployer
  };

  return {
    menuConfig: menuConfig,
    jobFilterConfig: jobFilterConfig || {},
    filterConfig: filterConfig,
    jobConfig: jobConfig,
    footer: commonConfig.footer,
    seo: SEODATA,
    filterValues: FILTER_DATA,
    citiesConfig: commonConfig.cities
  };
};

export default PageListing;
