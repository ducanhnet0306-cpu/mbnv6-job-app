import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import GlobalStyle from "styles/global-style";
import { storage } from "browser/storage";
import { Resources } from "resources";
import { useAppContext } from "hooks";

const Header = dynamic(() => import("./header"), { ssr: true });
const Footer = dynamic(() => import("./footer"), { ssr: true });
const Toast = dynamic(() => import("components/common/toast.js"), {
  ssr: false
});

const Layout = ({ children, layoutConfig }) => {
  const {
    state: {
      authorize: { authorized },
      common: { footer }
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
    return <Header layoutConfig={layoutConfig} />;
  }, [layoutConfig, authorized]);

  const showFooter = layoutConfig.desktop.footer || layoutConfig.mobile.footer;
  const memoizedFooter = useMemo(() => {
    return <Footer layoutConfig={layoutConfig} />;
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
