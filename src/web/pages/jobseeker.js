import Jobseeker from '@/components/common/jobseeker';
import Meta from '@/components/common/seo/meta';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const JobseekerPage = props => {
  return (
    <>
      <Meta title="Hồ sơ của tôi" />
      <Jobseeker {...props} />
    </>
  );
};

JobseekerPage.config = {
  auth: true,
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
    footer: false,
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
