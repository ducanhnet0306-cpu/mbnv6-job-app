import Meta from '@/components/common/seo/meta';
import PostingLayout from '@/components/posting';
import { Constant } from '@/resources';
import { getCommonConfig } from '@/services';
import { postingServices } from '@/services/posting-service';

const Posting = props => {
  return (
    <>
      <Meta title="Đăng tin" />
      <PostingLayout {...props} />
    </>
  );
};

Posting.config = {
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
      showSearch: false,
      showBack: true
    },
    footer: false,
    onTop: false
  },
  isBgr: true
};

Posting.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();

  return {
    menuConfig: commonConfig.config,
    cities: commonConfig.cities,
    footer: commonConfig.footer
  };
};
export default Posting;
