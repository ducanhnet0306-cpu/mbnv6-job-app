import { Container } from '@/components/common';
import ManageListingClassified from '@/components/common/manage-listing';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import { manageServices } from '@/services/manage-services';

const ManageListing = ({ filters }) => {
  return <ManageListingClassified filters={filters} />;
};

ManageListing.config = {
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
  const filters = await manageServices.getClassifiedFilters();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer,
    filters: filters
  };
};

export default ManageListing;
