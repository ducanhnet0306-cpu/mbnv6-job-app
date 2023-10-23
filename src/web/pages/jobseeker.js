import Jobseeker from '@/components/common/jobseeker';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const JobseekerPage = props => {
  return <Jobseeker {...props} />;
};

JobseekerPage.config = {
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
  isBgr: true,
  test: true
};

JobseekerPage.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  return {
    menuConfig,
    footer: commonConfig.footer,
    categoryConfig: commonConfig.categories,
    citiesConfig: commonConfig.cities
  };
};

export default JobseekerPage;
