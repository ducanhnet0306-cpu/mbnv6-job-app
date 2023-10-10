import CandidatesListing from '@/components/candidates-listing';
import { Constant } from '@/resources';
import { commonServices, getApiResp } from '@/services';
import React from 'react';

const Candidates = props => {
  return <CandidatesListing {...props} />;
};

Candidates.config = {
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
      mobile: true,
      showSearch: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Candidates.getInitialProps = async () => {
  const jobConfigTask = getApiResp(commonServices.getCandidateFilter, null);

  const [jobConfig] = await Promise.all([jobConfigTask]);
  return {
    jobConfig: jobConfig
  };
};

export default Candidates;
