import { useEffect } from 'react';
import dynamic from 'next/dynamic';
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
      showToFindJob: true,
      hiddenRightIcon: false
    },
    sidebar: true,
    footer: true,
    onTop: false,
    // Employer: listing
    isListing: false
  },
  mobile: {
    header: {
      main: false,
      mobile: false,
      showSearch: false,
      showLogo: true,
      showHamburgerMenu: false,
      iconSearch: false
    },
    footer: false,
    onTop: false,
    // Employer: listing
    isListing: false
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

  const { key, return_from } = router.query;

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
      dispatch({ type: userAction.SET_LOADING_AUTHORIZED, payload: {} });
      if (key) {
        checkLogin(key);
      } else if (!authorized) {
        const token = storage.getCache(Constant.storageKey.token);
        if (token) {
          validToken();
        } else {
          actionsIfNotLogin();
        }
      }
      dispatch({ type: userAction.SET_LOADED_AUTHORIZED, payload: {} });
    }
  }, [config.auth, router.isReady]);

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
    url.searchParams.delete('return_from');
    router.replace(url.toString());
  };

  const validToken = async () => {
    const resp = await userServices.validToken();
    if (resp && resp.success) {
      dispatch({
        type: userAction.LOGIN,
        payload: { self: { ...resp.data } }
      });
      // Gửi sự kiện đăng ký tài khoản.
      if (return_from) {
        dataLayer.push({
          event: 'userRegister',
          userId: resp.data.id ?? null,
          userType: 'New User',
          siteName: 'vieclam.net'
        });
      }
      actionsAfterLoginSuccess(resp.data);
    } else {
      actionsIfNotLogin();
    }
  };

  const actionsIfNotLogin = () => {
    if (config.auth) {
      const returnUrl = router.asPath;
      window.location.href = Resources.mbnPages.login(returnUrl);
    } else {
      getUnreadInboxesUnAuthorized();
      // Set jobseeker = null và loadingJobseeker = false.
      dispatch({ type: userAction.SET_JOBSEEKER, payload: { data: null } });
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

      actionUpdateInbox(resp.data);
      dispatchSetInboxes(resp.data);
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
      const hasNew = resp?.data?.has_new || false;
      dispatch({
        type: userAction.SET_HAS_NEW_INBOX,
        payload: { hasNewInbox: hasNew }
      });
      dispatchSetInboxes(resp.data);
    }
  };

  const actionUpdateInbox = items => {
    const { candidate, common } = items;
    const hasNew = common?.has_new || candidate?.has_new || false;
    dispatch({
      type: userAction.SET_HAS_NEW_INBOX,
      payload: { hasNewInbox: hasNew }
    });
  };

  const connectChatSocket = self => {
    const { user_uid, id } = self;
    socket.emit(Constant.event.join_room, { user_uid, user_id: id });
  };

  const getJobSeeker = async () => {
    dispatch({ type: userAction.SET_LOADING_JOBSEEKER, payload: {} });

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

  const dispatchSetInboxes = data => {
    dispatch({ type: userAction.SET_INBOXES, payload: data });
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
      {renderLayout()}

      <Toast />
      <ChatSupport />
    </>
  );
};
export default Layout;
