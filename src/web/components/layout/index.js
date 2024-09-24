import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import GlobalStyle from 'styles/global-style';
import { Constant, Resources } from 'resources';
import ChatSupport from './footer/chat-support';
import { useAppContext, useSocketContext } from '@/context';
import { commonAction } from '@/context/actions/common-action';
import { storage } from '@/browser/storage';
import { inboxServices, jobseekerServices, userServices } from '@/services';
import { userAction } from '@/context/actions/user-action';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import CommonLayout from './type/common';
import EmployerLayout from './type/employer';

const Toast = dynamic(() => import('components/common/toast.js'), {
  ssr: false
});

export const defaultLayout = {
  auth: false,
  layout: Constant.layout.style.common,
  footer: true,
  isPage: '',
  desktop: {
    header: {
      main: true,
      mobile: false,
      showSearch: false,
      showLogo: true,
      // Employer: Hiển thị button đến quản lý tin.
      showToManageListing: false,
      // Employer: Hiển thị button Switch phiên làm việc jobseeker.
      showToFindJob: true
    },
    sidebar: true,
    footer: true,
    onTop: false
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showHamburgerMenu: false
    },
    footer: false,
    onTop: false
  }
};

const Layout = props => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  const { config } = props;

  const router = useRouter();
  const { socket } = useSocketContext();

  const { key } = router.query;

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
    if (router.isReady) {
      if (key) {
        checkLogin(key);
      } else if (!authorized) {
        validToken();
      }
    }
  }, [config.auth, router.isReady]);

  useEffect(() => {
    // Get the computed styles of the :root element
    const rootStyles = getComputedStyle(document.documentElement);

    // Log the value of --state-white
    console.log(
      '--state-white:',
      rootStyles.getPropertyValue('--state-white').trim()
    );

    // Log all CSS custom properties
    const cssVars = Array.from(rootStyles).filter(prop =>
      prop.startsWith('--')
    );
    cssVars.forEach(prop => {
      console.log(`${prop}:`, rootStyles.getPropertyValue(prop).trim());
    });
  }, []);

  const checkLogin = async tokenKey => {
    const resp = await userServices.getToken({ request_id: tokenKey });
    if (resp.success && resp.data.token) {
      storage.setCache(Constant.storageKey.token, resp.data.token);
      await validToken();

      toast.success('Đã đăng nhập thành công');
    } else {
      toast.error('Đăng nhập không thành công');
    }

    const url = new URL(decodeURIComponent(window.location.href));
    url.searchParams.delete('key');
    router.replace(url.toString());
  };

  const validToken = async () => {
    const resp = await userServices.validToken();
    if (resp && resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });

      actionsAfterLoginSuccess(resp.data);
    } else {
      if (config.auth) {
        const returnUrl = encodeURIComponent(router.asPath);
        router.push(Resources.mbnPages.login(returnUrl));
      } else {
        getUnreadInboxesUnAuthorized();
      }
    }
  };

  const actionsAfterLoginSuccess = self => {
    connectChatSocket(self);
    getJobSeeker();
    getLoginInfo();
    getUnreadInboxesAuthorized();
  };

  const dispatchUnreadInbox = unread => {
    dispatch({ type: userAction.SET_UNREAD_INBOX, payload: { unread } });
  };

  const getUnreadInboxesAuthorized = async () => {
    const resp = await inboxServices.getLatestPrivateInboxes();
    if (resp.success) {
      dispatchUnreadInbox(resp.data.total_unreads);
    }
  };

  const getLoginInfo = async () => {
    const resp = await userServices.getLoginInfo();
    if (resp.success) {
      dispatch({
        type: userAction.SET_LOGIN_INFO,
        payload: { loginInfo: { ...resp.data } }
      });
    }
  };

  const getUnreadInboxesUnAuthorized = async () => {
    const resp = await inboxServices.getLatestPublicInboxes();
    if (resp.success) {
      dispatchUnreadInbox(resp.data.total);
    }
  };

  const connectChatSocket = self => {
    const { user_uid, id } = self;
    socket.emit(Constant.event.join_room, { user_uid, user_id: id });
  };

  const getJobSeeker = async () => {
    const resp = await jobseekerServices.getSelf();
    if (resp.success && resp.data) {
      dispatch({
        type: userAction.SET_JOBSEEKER,
        payload: { data: { ...resp.data } }
      });
    } else {
      dispatch({ type: userAction.GET_JOBSEEKER_ERROR, payload: {} });
    }
  };

  const renderLayout = () => {
    switch (config.layout) {
      case Constant.layout.style.common:
        return <CommonLayout {...props} />;

      case Constant.layout.style.employer:
        return <EmployerLayout {...props} />;

      default:
        return <>{props.children}</>;
    }
  };

  return (
    <>
      <GlobalStyle isBgr={config.isBgr} />

      {renderLayout()}

      <Toast />
      <ChatSupport />
    </>
  );
};
export default Layout;
