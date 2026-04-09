import Meta from '@/components/common/seo/meta';
import PromoComponent from '@/components/promo';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const Promo = () => {
  return (
    <>
      <Meta title="Giới thiệu" />
      <PromoComponent />
    </>
  );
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
      mobile: true,
      showSearch: false,
      showLogo: true,
      showHamburgerMenu: true,
      layout: Constant.layout.style.employer
    },
    footer: true,
    onTop: false,
    isListing: true
  },
  isBgr: true
};

Promo.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  const menuConfig = commonConfig.config;
  return {
    footer: commonConfig.footer,
    menuConfig
  };
};

export default Promo;
