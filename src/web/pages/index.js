import { SplitLine } from "components/common";
import Banner from "components/home/banner";
import Category from "components/home/category";
import { Constant } from "resources";
import { getCommonConfig } from "services";

const Home = props => {
  return (
    <>
      <Banner
        cover="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/297/a0308993db3f4b9397641f213bc075d7.png"
        coverMobile="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/364/410cc3d20c1148238fdd4947db24864a.png"
      />

      <SplitLine heightMobile={8} heightDesktop={20} />

      <Category />
    </>
  );
};

Home.config = {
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
      main: true,
      mobile: true,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  isBgr: true,
  test: true
};

Home.getInitialProps = async () => {
  const commonConfig = await getCommonConfig();
  const menuConfig = commonConfig.config;

  return { menuConfig, footer: commonConfig.footer };
};

export default Home;
