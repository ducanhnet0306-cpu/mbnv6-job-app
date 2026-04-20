import LayoutClient from '@/components/layout/layout-client';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import { PropsWithChildren } from 'react';

interface HeaderConfig {
  main: boolean;
  mobile: boolean;
  showSearch?: boolean;
  showLogo?: boolean;
  showBack?: boolean;
  showHamburgerMenu?: boolean;
  showOtherBtn?: boolean;
  isShowManage?: boolean;
  showTool?: boolean;
}

interface DeviceConfig {
  header: HeaderConfig;
  footer: boolean;
  onTop: boolean;
}

interface LayoutConfig {
  auth: boolean;
  layout: string;
  footer: boolean;
  desktop: DeviceConfig;
  mobile: DeviceConfig;
  isBgr: boolean;
}

interface CommonConfigResponse {
  config?: Record<string, any>;
  footer?: Record<string, any>;
}

interface PageProps {
  config: LayoutConfig;
  menuConfig: Record<string, any>;
  footer: Record<string, any>;
}

const config: LayoutConfig = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: { main: true, mobile: false, showTool: true },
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
      showHamburgerMenu: true,
      isShowManage: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

export default async function LocationSitemapLayout({
  children
}: PropsWithChildren) {
  const commonConfig: CommonConfigResponse = await getCommonConfig();

  const pageProps: PageProps = {
    config,
    menuConfig: commonConfig.config || {},
    footer: commonConfig.footer || {}
  };

  return <LayoutClient {...pageProps}>{children}</LayoutClient>;
}
