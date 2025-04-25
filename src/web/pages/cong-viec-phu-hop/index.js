import SuggestSuitableJobs from '@/components/suitable-jobs';
import { useAppContext } from '@/context';
import { Constant } from '@/resources';
import { getInitCommonConfig, jobseekerServices } from '@/services';

import React, { useEffect, useState } from 'react';
export const typeList = {
  jobMatchings: 'matching_items',
  jobSimilars: 'similar_items'
};
const SuitableJobs = props => {
  const {
    state: {
      user: { authorized, self }
    }
  } = useAppContext();

  const [listJos, setListJos] = useState({
    [typeList.jobMatchings]: [],
    [typeList.jobSimilars]: [],
    msg: '',
    redirect_url: ''
  });

  useEffect(() => {
    if (authorized) {
      getList();
    }
  }, [authorized, self]);

  const getList = async () => {
    const resp = await jobseekerServices.getJobsMatching();
    if (resp.success) {
      let data = resp.data;
      if (data?.msg) {
        data = {
          ...data,
          [typeList.jobMatchings]: [],
          [typeList.jobSimilars]: []
        };
      }

      setListJos(data);
    } else {
      window.location.href = Resources.pages.listing;
    }
  };

  return <SuggestSuitableJobs {...props} listJos={listJos} />;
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
      showToFindJob: true,
      hiddenRightIcon: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: true,
      showLogo: true,
      showBack: false,
      showHamburgerMenu: true,
      iconSearch: true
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
