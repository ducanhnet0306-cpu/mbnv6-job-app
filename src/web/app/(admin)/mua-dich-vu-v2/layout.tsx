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
  showToManageListing?: boolean;
  showToFindJob?: boolean;
  showTool?: boolean;
}

interface DeviceConfig {
  header: HeaderConfig;
  footer: boolean;
  onTop: boolean;
  sidebar?: boolean;
  fullWidth?: boolean;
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
  footer: Record<string, any>;
}

const config: LayoutConfig = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showToManageListing: true,
      showToFindJob: false,
      showTool: true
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

export default async function BuyServiceLayout({
  children
}: PropsWithChildren) {
  const commonConfig: CommonConfigResponse = await getCommonConfig();

  const pageProps: PageProps = {
    config,
    footer: commonConfig.footer || {}
  };

  return <LayoutClient {...pageProps}>{children}</LayoutClient>;
}
