import PromoComponent from '@/components/promo';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React from 'react';

const Promo = () => {
  return <PromoComponent />;
};

Promo.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: true,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Promo.getInitialProps = async () => {
  const commonConfigTask = getCommonConfig();

  const [commonConfig] = await Promise.all([commonConfigTask]);

  return {
    footer: commonConfig.footer
  };
};

export default Promo;
