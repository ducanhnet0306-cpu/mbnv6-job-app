import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const Employer = () => {
  return <>Employer</>;
};

Employer.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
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

Employer.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  const menuConfig = commonConfig.config;

  return {
    menuConfig,
    footer: commonConfig.footer,
    citiesConfig: commonConfig.cities,
    categoryConfig: commonConfig.categories
  };
};

export default Employer;
