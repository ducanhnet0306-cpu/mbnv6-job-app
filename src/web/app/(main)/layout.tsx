import { PropsWithChildren } from 'react';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import LayoutClient from '@/components/layout/layout-client';

// Types cho config structure
interface HeaderConfig {
  main: boolean;
  mobile: boolean;
  showSearch: boolean;
  showLogo?: boolean;
  showBack?: boolean;
  showHamburgerMenu?: boolean;
  showOtherBtn?: boolean;
  isShowManage?: boolean;
  showTool?: boolean;
  layout?: string;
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

// Types cho common config response
interface CommonConfigResponse {
  config?: Record<string, any>;
  footer?: Record<string, any>;
  categories?: Record<string, any>;
  cities?: Record<string, any>;
}

// Types cho page props
interface PageProps {
  config: LayoutConfig;
  menuConfig: Record<string, any>;
  footer: Record<string, any>;
  categoryConfig: Record<string, any>;
  citiesConfig: Record<string, any>;
}

const config: LayoutConfig = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showTool: true
    },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: true,
      showSearch: false,
      showHamburgerMenu: true,
      showOtherBtn: false,
      isShowManage: true,
      layout: Constant.layout.style.common
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

export default async function HomeLayout({ children }: PropsWithChildren) {
  const commonConfig: CommonConfigResponse = await getCommonConfig();

  const pageProps: PageProps = {
    config,
    menuConfig: commonConfig.config || {},
    footer: commonConfig.footer || {},
    categoryConfig: commonConfig.categories || {},
    citiesConfig: commonConfig.cities || {}
  };

  return <LayoutClient {...pageProps}>{children}</LayoutClient>;
}
