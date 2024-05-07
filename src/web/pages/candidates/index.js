import CandidatesListing from '@/components/candidates-listing';
import { Constant } from '@/resources';
import {
  commonServices,
  filterServices,
  getApiResp,
  getCommonConfig
} from '@/services';
import React from 'react';

const Candidates = props => {
  return <CandidatesListing {...props} />;
};

Candidates.config = {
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
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false,
      showLogo: false,
      showBack: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Candidates.getInitialProps = async () => {
  const jobFilterConfigTask = getApiResp(
    commonServices.getCandidateFilter,
    null
  );
  const commonConfigTask = getCommonConfig();
  const filterConfigTask = getApiResp(filterServices.getFilterConfig, null);
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});

  const [jobFilterConfig, commonConfig, filterConfig, jobConfig] =
    await Promise.all([
      jobFilterConfigTask,
      commonConfigTask,
      filterConfigTask,
      jobConfigTask
    ]);
  return {
    menuConfig: commonConfig.config,
    jobFilterConfig: jobFilterConfig || {},
    citiesConfig: commonConfig.cities,
    filterConfig: filterConfig,
    jobConfig: jobConfig,
    footer: commonConfig.footer
  };
};

export default Candidates;
