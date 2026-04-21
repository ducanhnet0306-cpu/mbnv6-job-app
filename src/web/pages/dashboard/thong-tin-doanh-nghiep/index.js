import ManageInfoBusiness from '@/components/manage-business';
import { Constant } from '@/resources';
import { commonServices, getApiResp, getCommonConfig } from '@/services';

const ManageBusiness = props => {
  const { jobConfig } = props;
  return <ManageInfoBusiness jobConfig={jobConfig} />;
};

ManageBusiness.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showTool: true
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

ManageBusiness.getInitialProps = async () => {
  const jobConfigTask = getApiResp(commonServices.getJobConfig, {});
  const commonConfigTask = getCommonConfig();

  const [jobConfig, commonConfig] = await Promise.all([
    jobConfigTask,
    commonConfigTask
  ]);

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer,
    jobConfig,
    citiesConfig: commonConfig.cities
  };
};

export default ManageBusiness;
