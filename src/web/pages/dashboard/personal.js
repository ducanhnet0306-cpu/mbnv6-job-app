import { getCommonConfig } from '@/services';
import { Constant } from '@/resources';

function Personal() {
  return <></>;
}

Personal.config = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: false,
  desktop: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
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

Personal.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};

export default Personal;
