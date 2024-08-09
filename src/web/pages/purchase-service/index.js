import PurchaseServiceComponent from '@/components/purchase-service';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React from 'react';

const PurchaseService = () => {
  return <PurchaseServiceComponent />;
};

PurchaseService.config = {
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
    sidebar: false,
    fullWidth: true,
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

PurchaseService.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    footer: commonConfig.footer
  };
};

export default PurchaseService;
