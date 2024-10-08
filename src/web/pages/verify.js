import VerifyOrg from '@/components/verify-org';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React from 'react';

const Verify = () => {
  return <VerifyOrg />;
};

Verify.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true
    },
    sidebar: true,
    footer: false,
    onTop: true
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

Verify.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    citiesConfig: commonConfig.cities
  };
};

export default Verify;
