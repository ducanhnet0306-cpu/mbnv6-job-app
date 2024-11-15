import PromoComponent from '@/components/promo';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React from 'react';

const Promo = () => {
  return <PromoComponent />;
};

Promo.config = {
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
    sidebar: false,
    fullWidth: true,
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Promo.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    footer: commonConfig.footer
  };
};

export default Promo;
