import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const ManageListing = () => {
  return <>Manage listing</>;
};

ManageListing.config = {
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
      mobile: true,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

ManageListing.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config
  };
};

export default ManageListing;
