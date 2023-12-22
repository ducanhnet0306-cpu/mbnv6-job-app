import { Container } from '@/components/common';
import ManageListingClassified from '@/components/common/manage-listing';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const ManageListing = () => {
  return <ManageListingClassified />;
};

ManageListing.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: true,
    sidebar: true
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

ManageListing.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default ManageListing;
