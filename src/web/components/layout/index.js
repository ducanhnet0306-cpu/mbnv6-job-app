import { useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import GlobalStyle from 'styles/global-style';
import { Constant } from 'resources';
import Header from './header';
import ChatSupport from './footer/chat-support';
import { useAppContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { storage } from '@/browser/storage';
import { userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';

const Footer = dynamic(() => import('./footer'), { ssr: true });
const Toast = dynamic(() => import('components/common/toast.js'), {
  ssr: false
});

export const defaultLayout = {
  auth: false,
  layout: Constant.layout.style.account,
  footer: true,
  isPage: '',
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

const Layout = ({ children, config, footer, menuConfig, filterValues }) => {
  const { dispatch } = useAppContext();

  function handleResize() {
    const size = { width: window.innerWidth, height: window.innerHeight };
    const isMobile = size.width < Constant.layout.width.lg;
    setIsMobile(isMobile);
  }

  const setIsMobile = isMobile =>
    dispatch({ type: commonAction.RESIZE, payload: { isMobile } });

  useEffect(() => {
    const isMobile = window.innerWidth < Constant.layout.width.lg;
    setIsMobile(isMobile);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (dispatch) {
      userServices.validToken().then(async resp => {
        if (resp && resp.success) {
          dispatch({
            type: userAction.LOGIN,
            payload: { self: { ...resp.data } }
          });
        } else {
          storage.removeCache(Constant.storageKey.token);
        }
      });
    }
  }, []);

  const memoizedFooter = useMemo(() => {
    return <Footer config={config} data={footer} />;
  }, [config, footer]);

  return (
    <>
      <GlobalStyle isBgr={config.isBgr} />
      <Header
        config={config}
        menuConfig={menuConfig}
        filterValues={filterValues}
      />
      {children}
      {config.footer ? memoizedFooter : null}
      <Toast />
      <ChatSupport />
    </>
  );
};
export default Layout;
