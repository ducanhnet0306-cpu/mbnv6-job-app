import Meta from '@/components/common/seo/meta';
import PostingLayout from '@/components/posting';
import { Constant } from '@/resources';
import { getInitCommonConfig } from '@/services';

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
  layout: Constant.layout.style.employer,
  footer: true,
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showToManageListing: true,
      showToFindJob: false,
      showTool: true
    },
    footer: true,
    onTop: true,
    fullWidth: true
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
  const commonConfig = await getInitCommonConfig();

  return {
    menuConfig: commonConfig.config,
    footer: commonConfig.footer
  };
};
export default Posting;
