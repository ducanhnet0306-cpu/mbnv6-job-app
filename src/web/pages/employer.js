import EmployerHome from '@/components/employer-home';
import { Constant } from '@/resources';
import { getInitCommonConfig } from '@/services';

const Employer = props => {
  return <EmployerHome {...props} />;
};

Employer.config = {
  auth: false,
  layout: Constant.layout.style.employer,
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
      showSearch: false,
      showLogo: false
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

Employer.getInitialProps = async () => {
  const commonConfig = await getInitCommonConfig();
  const menuConfig = commonConfig.config;

  return {
    menuConfig: menuConfig,
    footer: commonConfig.footer
  };
};

export default Employer;
