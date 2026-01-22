import { Constant } from '@/resources';
import LayoutClient from './layout-client';
import { getCommonConfig } from '@/services';
const config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: { main: true, mobile: false, showSearch: true },
    footer: true,
    onTop: true
  },
  mobile: {
    header: {
      main: true,
      mobile: false,
      showSearch: true,
      showLogo: false,
      showBack: true,
      showHamburgerMenu: true
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};
export default async function CategoryLayout({ children }) {
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config || {};
  const pageProps = {
    config,
    menuConfig,
    footer: commonConfig.footer || {},
    categoryConfig: commonConfig.categories || {},
    citiesConfig: commonConfig.cities || {}
  };
  return <LayoutClient {...pageProps}>{children}</LayoutClient>;
}
