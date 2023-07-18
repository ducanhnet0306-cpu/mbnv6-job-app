import { Constant } from "resources";

const Home = () => {
  return <></>;
};

Home.layoutConfig = {
  auth: false,
  layout: Constant.layout.style.common,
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
  isBgr: true
};

export default Home;
