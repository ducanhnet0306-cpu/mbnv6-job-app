import { SplitLine } from "components/common";
import QuickJob from "@/components/home/quick-job";
import HomeSearch from "@/components/home/search";
import Category from "components/home/category";
import { Constant } from "resources";
import { getCommonConfig } from "services";
import SlickStyle from "@/styles/slick";
import Banner from "@/components/home/banner";

const Home = props => {
  const { quickJobs } = props;

  return (
    <>
      <SlickStyle />

      <HomeSearch
        cover="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/297/a0308993db3f4b9397641f213bc075d7.png"
        coverMobile="https://stagingcdn.muaban.net/banners/thumb-list/2023/07/18/364/410cc3d20c1148238fdd4947db24864a.png"
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <Category />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <QuickJob
        title="Tìm việc nhanh theo ngành nghề"
        items={quickJobs.items || []}
        total={quickJobs.total}
        getMore={() => {}}
      />

      <SplitLine heightMobile={15} heightDesktop={20} />

      <Banner />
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

const getQuickJobs = async () => {
  const items = [];
  const formatter = new Intl.NumberFormat();
  for (let i = 0; i < 10; i++) {
    items.push({
      id: i + 1,
      title: "Việc làm thời vụ",
      jobCount: formatter.format(1000 + i),
      url: "/jobs",
      icon_url:
        "https://stagingcdn.muaban.net/banners/thumb-list/2023/07/20/349/4e1433a547a749a8bbf4be34267ec719.png"
    });
  }
  return { total: 20, items };
};

Home.getInitialProps = async () => {
  const resp = await getCommonConfig();
  const menuConfig = resp.config;
  const quickJobs = await getQuickJobs();
  return { menuConfig, footer: resp.footer, quickJobs };
};

export default Home;
