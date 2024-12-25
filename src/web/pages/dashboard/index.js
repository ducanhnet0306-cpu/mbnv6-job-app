import { Container } from '@/components/common';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import React from 'react';

const Dashboard = () => {
  return <Container>Dashboard</Container>;
};

Dashboard.config = {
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
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true
};

Dashboard.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default Dashboard;
