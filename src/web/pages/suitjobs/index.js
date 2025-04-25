import SuggestSuitableJobs from '@/components/suitable-jobs';
import { JOBDATA } from '@/components/suitable-jobs/data';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { getInitCommonConfig, jobseekerServices } from '@/services';

import React, { useEffect, useState } from 'react';
export const typeList = {
  jobMatchings: 'matching_items',
  jobInterests: 'similar_items'
};
const SuitableJobs = props => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const [listJos, setListJos] = useState({
    [typeList.jobMatchings]: [],
    [typeList.jobInterests]: [],
    msg: '',
    redirect_url: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authorized) {
      getList();
    }
  }, [authorized, self]);

  const getList = async () => {
    const resp = await jobseekerServices.getJobsMatching();
    if (resp.success) {
      setListJos(resp.data);
    } else {
      // window.location.href = Resources.pages.listing;
    }
    setListJos(JOBDATA);
  };

  return (
    <SuggestSuitableJobs
      {...props}
      loading={loading}
      listJos={listJos}
      setLoading={setLoading}
    />
  );
};

SuitableJobs.config = {
  auth: true,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: true,
      showToFindJob: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showBack: false,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

SuitableJobs.getInitialProps = async () => {
  const commonConfig = await getInitCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default SuitableJobs;
