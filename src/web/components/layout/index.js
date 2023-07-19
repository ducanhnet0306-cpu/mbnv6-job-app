import { useMemo } from "react";
import dynamic from "next/dynamic";
import GlobalStyle from "styles/global-style";
import { Constant } from "resources";
import Header from "./header";
import ChatSupport from "./footer/chat-support";

const Footer = dynamic(() => import("./footer"), { ssr: true });
const Toast = dynamic(() => import("components/common/toast.js"), { ssr: false });

export const defaultLayout = {
  auth: false,
  layout: Constant.layout.style.account,
  footer: true,
  isPage: "",
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false
    },
    footer: true,
    onTop: false
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false
    },
    footer: false,
    onTop: false
  }
};

const Layout = ({ children, config, footer }) => {

  const memoizedFooter = useMemo(() => {
    return <Footer config={config} data={footer} />;
  }, [config, footer]);

  return (
    <>
      <GlobalStyle isBgr={config.isBgr} />
      <Header config={config} />
      {children}
      {config.footer ? memoizedFooter : null}
      <Toast />
      <ChatSupport />
    </>
  );
};
export default Layout;
