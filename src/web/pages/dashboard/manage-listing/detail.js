import ManageListingDetail from '@/components/common/manage-listing/detail';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React from 'react';

const ManageListingDetailPage = () => {
  return <ManageListingDetail />;
};

ManageListingDetailPage.config = {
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

ManageListingDetailPage.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default ManageListingDetailPage;
