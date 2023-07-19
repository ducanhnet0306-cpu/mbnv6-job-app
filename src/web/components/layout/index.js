import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import GlobalStyle from "styles/global-style";
import { storage } from "browser/storage";
import { Constant, Resources } from "resources";
import { useAppContext } from "hooks";

const Header = dynamic(() => import("./header"), { ssr: true });
const Footer = dynamic(() => import("./footer"), { ssr: true });
const Toast = dynamic(() => import("components/common/toast.js"), {
  ssr: false
});

export const defaultLayout = {
  auth: false,
  layout: Constant.layout.style.account,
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

const Layout = ({ children }) => {
  const {
    state: {
      authorize: { authorized },
      common: { footer },
      layoutConfig
    }
  } = useAppContext();

  let token = storage.getCache("token");
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    if (authorized && !logged) {
      setLogged(true);
    }
    if (layoutConfig.auth) {
      setTimeout(() => {
        token = storage.getCache("token");
        if (!token && !authorized) {
          window.location.href = `${Resources.pages.login}?returnUrl=${window.location.href}`;
        }
      }, 100);
    } else {
      if (logged && !authorized) {
        location.reload();
      }
    }
  }, [token, authorized]);

  const memoizedHeader = useMemo(() => {
    return <Header />;
  }, [layoutConfig, authorized]);

  const showFooter = layoutConfig.desktop.footer || layoutConfig.mobile.footer;
  const memoizedFooter = useMemo(() => {
    return <Footer />;
  }, [layoutConfig, footer]);

  return (
    <>
      <GlobalStyle isBgr={layoutConfig.isBgr} />
      {memoizedHeader}
      {children}
      {showFooter ? memoizedFooter : null}
      <Toast />
    </>
  );
};
export default Layout;
