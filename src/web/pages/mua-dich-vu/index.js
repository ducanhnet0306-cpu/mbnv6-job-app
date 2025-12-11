import BuyService from '@/components/buy-service';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';

const BuyServicePage = props => {
  return <BuyService {...props} />;
};

BuyServicePage.config = {
  auth: true,
  layout: Constant.layout.style.employer,
  footer: false,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showToManageListing: true,
      showToFindJob: false
    },
    sidebar: false,
    fullWidth: true,
    footer: false,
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
  isBgr: true
};

BuyServicePage.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    footer: commonConfig.footer,
    categoryConfig: commonConfig.categories
  };
};

export default BuyServicePage;
