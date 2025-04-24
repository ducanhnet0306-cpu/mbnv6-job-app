import SuggestSuitableJobs from '@/components/suitable-jobs';
import { Constant } from '@/resources';
import { getInitCommonConfig } from '@/services';
import React from 'react';

const SuitableJobs = () => {
  return <SuggestSuitableJobs />;
};

SuitableJobs.config = {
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
