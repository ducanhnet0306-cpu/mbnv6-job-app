import LayoutClient from '@/components/layout/layout-client';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React, { FC, ReactNode } from 'react';

const config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true
    },
    footer: true,
    onTop: true,
    sidebar: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false,
    isListing: true
  },
  isBgr: true
};

type Props = {
  children: ReactNode;
};
const LayoutDashboard: FC<Props> = async ({ children }) => {
  const commonConfig = await getCommonConfig();
  const pageProps = {
    config,
    menuConfig: commonConfig.config || {},
    footer: commonConfig.footer || {}
  };
  return <LayoutClient {...pageProps}>{children}</LayoutClient>;
};

export default LayoutDashboard;
