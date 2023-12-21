import { Container } from '@/components/common';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const ManageListing = () => {
  return <Container>Manage listing</Container>;
};

ManageListing.config = {
  auth: false,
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
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default ManageListing;
