import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import { Container } from '@/components/common';

const SavedSearch = () => {
  return <Container>Tìm kiếm đã lưu</Container>;
};

SavedSearch.config = {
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

SavedSearch.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default SavedSearch;
